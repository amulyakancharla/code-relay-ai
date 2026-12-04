import { useEffect, useRef } from 'react';
import type { Translations } from '../data/translations';
import type { DraftMessage } from '../types/communication';
import {
  AlertIcon,
  ArrowLeftIcon,
  EditIcon,
  PlusIcon,
  RefreshIcon,
  SendIcon,
  ShieldIcon,
} from './Icons';

interface ReviewViewProps {
  t: Translations;
  draft: DraftMessage;
  isSending: boolean;
  onDraftChange: (text: string) => void;
  onBack: () => void;
  onSend: () => void;
}

export function ReviewView({
  t,
  draft,
  isSending,
  onDraftChange,
  onBack,
  onSend,
}: ReviewViewProps) {
  const textareaRef = useRef<HTMLTextAreaElement>(null);

  useEffect(() => {
    textareaRef.current?.focus();
    const len = textareaRef.current?.value.length ?? 0;
    textareaRef.current?.setSelectionRange(len, len);
  }, []);

  const trimmedLength = draft.text.trim().length;
  const hasPrivacyNote = draft.text.includes(t.review.privacyAppendText);
  const canResetPrompt =
    Boolean(draft.originalText) && draft.text !== draft.originalText;

  const handleAppendPrivacy = () => {
    if (hasPrivacyNote) return;
    const base = draft.text.trim();
    const next = base ? `${base} ${t.review.privacyAppendText}` : t.review.privacyAppendText;
    onDraftChange(next);
    textareaRef.current?.focus();
  };

  const handleSubmit = (event: React.FormEvent) => {
    event.preventDefault();
    if (!trimmedLength || isSending) return;
    onSend();
  };

  return (
    <section
      className="panel review-panel fade-in"
      aria-labelledby="review-heading"
    >
      <div className="review-top-badges">
        <span className="status-pill status-pill--draft">
          <ShieldIcon className="icon icon-sm" />
          <span>{t.review.notSentBadge}</span>
        </span>
        <span className="status-pill status-pill--source">
          <EditIcon className="icon icon-sm" />
          <span>{t.review.sourceBadges[draft.source]}</span>
        </span>
      </div>

      <h1 id="review-heading" className="view-title">
        {t.review.heading}
      </h1>
      <p className="view-subtitle">{t.review.subheading}</p>

      {draft.source === 'camera-draft' && (
        <div className="caution-box" role="note">
          <AlertIcon className="icon caution-icon" />
          <p>{t.review.cameraCaution}</p>
        </div>
      )}

      <form onSubmit={handleSubmit} className="review-form">
        <div className="field-header">
          <label htmlFor="review-editor" className="field-label">
            {t.review.editorLabel}
          </label>
          <span className="char-counter" aria-live="polite">
            {t.review.charCount(draft.text.length)}
          </span>
        </div>

        <textarea
          id="review-editor"
          ref={textareaRef}
          className="text-input text-input--review"
          rows={5}
          value={draft.text}
          disabled={isSending}
          onChange={(event) => onDraftChange(event.target.value)}
          aria-describedby="review-editor-hint"
        />

        <p id="review-editor-hint" className="field-hint">
          {t.review.editorHint}
        </p>

        <div className="helper-chip-row">
          {!hasPrivacyNote && (
            <button
              type="button"
              className="helper-chip"
              disabled={isSending}
              onClick={handleAppendPrivacy}
            >
              <PlusIcon className="icon icon-sm" />
              <span>{t.review.addPrivacyNote}</span>
            </button>
          )}
          {canResetPrompt && draft.originalText && (
            <button
              type="button"
              className="helper-chip"
              disabled={isSending}
              onClick={() => {
                onDraftChange(draft.originalText ?? '');
                textareaRef.current?.focus();
              }}
            >
              <RefreshIcon className="icon icon-sm" />
              <span>{t.review.resetPrompt}</span>
            </button>
          )}
        </div>

        <div className="action-row action-row--sticky">
          <button
            type="button"
            className="btn btn-secondary"
            disabled={isSending}
            onClick={onBack}
          >
            <ArrowLeftIcon className="icon" />
            <span>{t.review.backButton}</span>
          </button>

          <button
            type="submit"
            className="btn btn-primary btn-grow"
            disabled={!trimmedLength || isSending}
          >
            <SendIcon className="icon" />
            <span>
              {isSending ? t.review.sendingButton : t.review.sendButton}
            </span>
          </button>
        </div>
      </form>
    </section>
  );
}
