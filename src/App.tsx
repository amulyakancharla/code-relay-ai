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
  const [isAwaitingReply, setIsAwaitingReply] = useState(false);
  const [focusTarget, setFocusTarget] = useState<
    'none' | 'composer' | 'prompts'
  >('none');

  // Prevents stale mock replies from appearing after a session reset
  const sessionEpochRef = useRef(0);

  const t = TRANSLATIONS[locale];

  useEffect(() => {
    document.documentElement.lang = locale;
  }, [locale]);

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
    setDraft({
      text: cleaned,
      source: 'typed',
    });
    setStep('review');
  }, [typedText]);

  const handleSendDraft = useCallback(() => {
    if (!draft || !draft.text.trim()) return;

    const currentEpoch = sessionEpochRef.current;
    const { outgoing, replyPromise } = relayAdapter.sendVisitorMessage({
      text: draft.text,
      locale,
      source: draft.source,
      promptId: draft.promptId,
    });

    setMessages((prev) => [...prev, outgoing]);
    setDraft(null);
    setTypedText('');
    setStep('exchange');
    setIsAwaitingReply(true);

    replyPromise.then((reply) => {
      if (sessionEpochRef.current !== currentEpoch) return;
      setMessages((prev) => [...prev, reply]);
      setIsAwaitingReply(false);
    });
  }, [draft, locale, relayAdapter]);

  const handleResetSession = useCallback(() => {
    sessionEpochRef.current += 1;
    setMessages([]);
    setDraft(null);
    setTypedText('');
    setIsAwaitingReply(false);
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
              onDraftChange={(nextText) =>
                setDraft((prev) => (prev ? { ...prev, text: nextText } : prev))
              }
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
              isAwaitingReply={isAwaitingReply}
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
