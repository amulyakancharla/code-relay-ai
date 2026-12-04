import { useCallback, useEffect, useRef, useState } from 'react';
import { CameraSignDemo } from './components/CameraSignDemo';
import { ComposeView, type ComposeMode } from './components/ComposeView';
import { Header, type FlowStep } from './components/Header';
import { MessageExchange } from './components/MessageExchange';
import { ReviewView } from './components/ReviewView';
import { VISUAL_PROMPTS } from './data/prompts';
import { TRANSLATIONS } from './data/translations';
import { mockRelayService } from './services/mockRelayService';
import { mockSignCameraService } from './services/mockSignCameraService';
import type {
  ConversationMessage,
  DraftMessage,
  Locale,
  SignCameraAdapter,
  SupportRelayAdapter,
  VisualPrompt,
} from './types/communication';

interface AppProps {
  relayAdapter?: SupportRelayAdapter;
  cameraAdapter?: SignCameraAdapter;
}

export function App({
  relayAdapter = mockRelayService,
  cameraAdapter = mockSignCameraService,
}: AppProps) {
  const [locale, setLocale] = useState<Locale>('en');
  const [step, setStep] = useState<FlowStep>('compose');
  const [composeMode, setComposeMode] = useState<ComposeMode>('prompts');
  const [typedText, setTypedText] = useState('');
  const [draft, setDraft] = useState<DraftMessage | null>(null);
  const [messages, setMessages] = useState<ConversationMessage[]>([]);
  const [pendingReplyIds, setPendingReplyIds] = useState<string[]>([]);
  const [isSending, setIsSending] = useState(false);
  const [hasSendError, setHasSendError] = useState(false);
  const [focusTarget, setFocusTarget] = useState<
    'none' | 'composer' | 'prompts'
  >('none');

  // Synchronous double-tap lock preventing duplicate sends in the same event turn
  const isSendingRef = useRef(false);
  // Incremented on session reset so late replies or late failures are ignored
  const sessionEpochRef = useRef(0);

  const t = TRANSLATIONS[locale];

  useEffect(() => {
    document.documentElement.lang = locale;
  }, [locale]);

  // Release send lock whenever the user leaves Review (new draft opens cleanly)
  useEffect(() => {
    if (step !== 'review') {
      isSendingRef.current = false;
      setIsSending(false);
      setHasSendError(false);
    }
  }, [step]);

  const handleChangeLocale = useCallback((nextLocale: Locale) => {
    setLocale(nextLocale);

    // Seamlessly translate an unedited visual prompt if switching languages on Review
    setDraft((currentDraft) => {
      if (!currentDraft?.promptId) return currentDraft;
      const matchedPrompt = VISUAL_PROMPTS.find(
        (prompt) => prompt.id === currentDraft.promptId,
      );
      if (!matchedPrompt) return currentDraft;

      const wasUnedited =
        currentDraft.text === matchedPrompt.message.en ||
        currentDraft.text === matchedPrompt.message.hi;

      if (!wasUnedited) return currentDraft;

      const translatedText = matchedPrompt.message[nextLocale];
      return {
        ...currentDraft,
        text: translatedText,
        originalText: translatedText,
      };
    });
  }, []);

  const handleSelectPrompt = useCallback(
    (prompt: VisualPrompt) => {
      const promptText = prompt.message[locale];
      isSendingRef.current = false;
      setIsSending(false);
      setHasSendError(false);
      setDraft({
        text: promptText,
        source: 'prompt',
        promptId: prompt.id,
        originalText: promptText,
      });
      setStep('review');
    },
    [locale],
  );

  const handleReviewTyped = useCallback(() => {
    const cleaned = typedText.trim();
    if (!cleaned) return;
    isSendingRef.current = false;
    setIsSending(false);
    setHasSendError(false);
    setDraft({
      text: cleaned,
      source: 'typed',
    });
    setStep('review');
  }, [typedText]);

  const handleReviewAgain = useCallback((failedMessage: ConversationMessage) => {
    isSendingRef.current = false;
    setIsSending(false);
    setHasSendError(false);
    setDraft({
      text: failedMessage.text,
      source: failedMessage.source ?? 'typed',
      promptId: failedMessage.promptId,
    });
    setStep('review');
  }, []);

  const handleSendDraft = useCallback(() => {
    if (isSendingRef.current || !draft || !draft.text.trim()) return;

    isSendingRef.current = true;
    setIsSending(true);
    setHasSendError(false);

    const currentEpoch = sessionEpochRef.current;

    let outgoing: ConversationMessage;
    let replyPromise: Promise<ConversationMessage>;

    try {
      const result = relayAdapter.sendVisitorMessage({
        text: draft.text,
        locale,
        source: draft.source,
        promptId: draft.promptId,
      });
      outgoing = {
        ...result.outgoing,
        deliveryStatus: 'awaiting-reply',
      };
      replyPromise = result.replyPromise;
    } catch {
      // Immediate send failure: stay on Review, keep the full editable draft, let visitor retry
      isSendingRef.current = false;
      setIsSending(false);
      setHasSendError(true);
      return;
    }

    const outgoingId = outgoing.id;

    setMessages((prev) => [...prev, outgoing]);
    setPendingReplyIds((prev) => [...prev, outgoingId]);
    setDraft(null);
    setTypedText('');
    setStep('exchange');

    replyPromise
      .then((reply) => {
        if (sessionEpochRef.current !== currentEpoch) return;

        setPendingReplyIds((prev) => prev.filter((id) => id !== outgoingId));
        setMessages((prev) => [
          ...prev.map((msg) =>
            msg.id === outgoingId
              ? { ...msg, deliveryStatus: 'replied' as const }
              : msg,
          ),
          reply,
        ]);
      })
      .catch(() => {
        if (sessionEpochRef.current !== currentEpoch) return;

        // Keep outgoing message visible, stop its waiting indicator, and mark delivery unconfirmed
        setPendingReplyIds((prev) => prev.filter((id) => id !== outgoingId));
        setMessages((prev) =>
          prev.map((msg) =>
            msg.id === outgoingId
              ? { ...msg, deliveryStatus: 'reply-failed' as const }
              : msg,
          ),
        );
      });
  }, [draft, locale, relayAdapter]);

  const handleResetSession = useCallback(() => {
    sessionEpochRef.current += 1;
    isSendingRef.current = false;
    setIsSending(false);
    setHasSendError(false);
    setMessages([]);
    setPendingReplyIds([]);
    setDraft(null);
    setTypedText('');
    setComposeMode('prompts');
    setStep('compose');
    setFocusTarget('prompts');
  }, []);

  const handleFocusHandled = useCallback(() => {
    setFocusTarget('none');
  }, []);

  return (
    <div className="app-shell">
      <a className="skip-link" href="#main-content">
        {t.skipToMain}
      </a>

      <div className="app-frame">
        <Header
          locale={locale}
          t={t}
          activeStep={step}
          messageCount={messages.length}
          onChangeLocale={handleChangeLocale}
          onOpenThread={() => setStep('exchange')}
          onGoHome={() => {
            setStep('compose');
            setComposeMode('prompts');
          }}
        />

        <main id="main-content" className="app-main" tabIndex={-1}>
          {step === 'compose' && (
            <ComposeView
              locale={locale}
              t={t}
              composeMode={composeMode}
              typedText={typedText}
              focusTarget={focusTarget}
              onFocusHandled={handleFocusHandled}
              onComposeModeChange={setComposeMode}
              onTypedTextChange={setTypedText}
              onSelectPrompt={handleSelectPrompt}
              onReviewTyped={handleReviewTyped}
              onOpenCameraDemo={() => setStep('camera')}
            />
          )}

          {step === 'review' && draft && (
            <ReviewView
              t={t}
              draft={draft}
              isSending={isSending}
              hasSendError={hasSendError}
              onDraftChange={(nextText) => {
                setDraft((prev) => (prev ? { ...prev, text: nextText } : prev));
              }}
              onBack={() => {
                if (draft.source === 'typed') {
                  setTypedText(draft.text);
                  setComposeMode('type');
                  setStep('compose');
                  setFocusTarget('composer');
                } else {
                  setComposeMode('prompts');
                  setStep('compose');
                  setFocusTarget('prompts');
                }
              }}
              onSend={handleSendDraft}
            />
          )}

          {step === 'exchange' && (
            <MessageExchange
              t={t}
              messages={messages}
              pendingReplyCount={pendingReplyIds.length}
              onReviewAgain={handleReviewAgain}
              onChoosePrompt={() => {
                setComposeMode('prompts');
                setStep('compose');
                setFocusTarget('prompts');
              }}
              onTypeNew={() => {
                setComposeMode('type');
                setStep('compose');
                setFocusTarget('composer');
              }}
              onOpenCameraDemo={() => setStep('camera')}
              onResetSession={handleResetSession}
            />
          )}

          {step === 'camera' && (
            <CameraSignDemo
              locale={locale}
              t={t}
              cameraAdapter={cameraAdapter}
              onContinueWithText={() => {
                setComposeMode('type');
                setStep('compose');
                setFocusTarget('composer');
              }}
              onContinueWithPrompts={() => {
                setComposeMode('prompts');
                setStep('compose');
                setFocusTarget('prompts');
              }}
              onBack={() => setStep('compose')}
            />
          )}
        </main>

        <footer className="app-footer">
          <p>{t.footerNote}</p>
        </footer>
      </div>
    </div>
  );
}

export default App;
