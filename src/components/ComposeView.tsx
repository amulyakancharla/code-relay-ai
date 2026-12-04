import { useEffect, useRef, useState } from 'react';
import { VISUAL_PROMPTS } from '../data/prompts';
import type { Translations } from '../data/translations';
import type { Locale, VisualPrompt } from '../types/communication';
import {
  ArrowRightIcon,
  CameraIcon,
  CardsIcon,
  ClearIcon,
  EyeCheckIcon,
  KeyboardIcon,
  ShieldIcon,
} from './Icons';
import { PromptIllustration } from './PromptIllustration';

interface ComposeViewProps {
  locale: Locale;
  t: Translations;
  typedText: string;
  focusTarget: 'none' | 'composer' | 'prompts';
  onFocusHandled: () => void;
  onTypedTextChange: (value: string) => void;
  onSelectPrompt: (prompt: VisualPrompt) => void;
  onReviewTyped: () => void;
  onOpenCameraDemo: () => void;
}

export function ComposeView({
  locale,
  t,
  typedText,
  focusTarget,
  onFocusHandled,
  onTypedTextChange,
  onSelectPrompt,
  onReviewTyped,
  onOpenCameraDemo,
}: ComposeViewProps) {
  const [showEmptyWarning, setShowEmptyWarning] = useState(false);
  const textareaRef = useRef<HTMLTextAreaElement>(null);
  const promptsHeadingRef = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    if (focusTarget === 'composer') {
      textareaRef.current?.focus();
      textareaRef.current?.scrollIntoView({ behavior: 'smooth', block: 'center' });
      onFocusHandled();
    } else if (focusTarget === 'prompts') {
      promptsHeadingRef.current?.focus();
      promptsHeadingRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      onFocusHandled();
    }
  }, [focusTarget, onFocusHandled]);

  const handleReviewSubmit = (event: React.FormEvent) => {
    event.preventDefault();
    if (!typedText.trim()) {
      setShowEmptyWarning(true);
      textareaRef.current?.focus();
      return;
    }
    setShowEmptyWarning(false);
    onReviewTyped();
  };

  return (
    <div className="view-stack fade-in">
      {/* Reassuring welcome & privacy notice */}
      <section className="hero-card" aria-labelledby="compose-heading">
        <div className="privacy-pill">
          <ShieldIcon className="icon icon-sm" />
          <span>{t.privacyNotice}</span>
        </div>
        <h1 id="compose-heading" className="view-title">
          {t.compose.heading}
        </h1>
        <p className="view-subtitle">{t.compose.subheading}</p>
      </section>

      {/* Large illustrated visual prompt cards */}
      <section className="panel" aria-labelledby="prompts-section-heading">
        <div className="section-header">
          <div className="section-title-row">
            <CardsIcon className="icon section-icon" />
            <h2
              id="prompts-section-heading"
              ref={promptsHeadingRef}
              tabIndex={-1}
              className="section-title"
            >
              {t.compose.promptsTitle}
            </h2>
          </div>
          <p className="section-hint">{t.compose.promptsHint}</p>
        </div>

        <div className="prompt-grid">
          {VISUAL_PROMPTS.map((prompt) => (
            <button
              key={prompt.id}
              type="button"
              className={`prompt-card prompt-card--${prompt.accent}`}
              onClick={() => onSelectPrompt(prompt)}
            >
              <div className="prompt-card-top">
                <span className={`category-chip category-chip--${prompt.accent}`}>
                  {prompt.category[locale]}
                </span>
              </div>

              <div className="prompt-art-wrap">
                <PromptIllustration id={prompt.illustration} />
              </div>

              <div className="prompt-card-body">
                <span className="prompt-message">{prompt.message[locale]}</span>
                <span className="prompt-hint">{prompt.shortHint[locale]}</span>
              </div>

              <span className="prompt-cta">
                <span>{t.compose.promptCardAction}</span>
                <ArrowRightIcon className="icon icon-sm" />
              </span>
            </button>
          ))}
        </div>
      </section>

      {/* Type your own message */}
      <section className="panel" aria-labelledby="type-section-heading">
        <div className="section-header">
          <div className="section-title-row">
            <KeyboardIcon className="icon section-icon" />
            <h2 id="type-section-heading" className="section-title">
              {t.compose.typeTitle}
            </h2>
          </div>
        </div>

        <form onSubmit={handleReviewSubmit} className="composer-form" noValidate>
          <label htmlFor="visitor-message-input" className="field-label">
            {t.compose.typeLabel}
          </label>
          <textarea
            id="visitor-message-input"
            ref={textareaRef}
            className="text-input"
            rows={4}
            value={typedText}
            placeholder={t.compose.typePlaceholder}
            aria-invalid={showEmptyWarning}
            aria-describedby={showEmptyWarning ? 'composer-empty-error' : undefined}
            onChange={(event) => {
              onTypedTextChange(event.target.value);
              if (showEmptyWarning && event.target.value.trim()) {
                setShowEmptyWarning(false);
              }
            }}
          />

          {showEmptyWarning && (
            <p id="composer-empty-error" className="inline-error" role="alert">
              {t.compose.emptyWarning}
            </p>
          )}

          <div className="action-row">
            {typedText.length > 0 && (
              <button
                type="button"
                className="btn btn-ghost"
                onClick={() => {
                  onTypedTextChange('');
                  setShowEmptyWarning(false);
                  textareaRef.current?.focus();
                }}
              >
                <ClearIcon className="icon" />
                <span>{t.compose.clearText}</span>
              </button>
            )}
            <button type="submit" className="btn btn-primary btn-grow">
              <EyeCheckIcon className="icon" />
              <span>{t.compose.reviewButton}</span>
            </button>
          </div>
        </form>
      </section>

      {/* Sign Camera Demo Card */}
      <section
        className="camera-callout"
        aria-labelledby="camera-callout-heading"
      >
        <div className="camera-callout-content">
          <div className="camera-badge-row">
            <span className="demo-chip">
              <CameraIcon className="icon icon-sm" />
              <span>{t.camera.demoBadge}</span>
            </span>
          </div>
          <h2 id="camera-callout-heading" className="camera-callout-title">
            {t.compose.cameraBannerTitle}
          </h2>
          <p className="camera-callout-desc">{t.compose.cameraBannerDesc}</p>
        </div>
        <button
          type="button"
          className="btn btn-lavender"
          onClick={onOpenCameraDemo}
        >
          <CameraIcon className="icon" />
          <span>{t.compose.cameraBannerButton}</span>
        </button>
      </section>
    </div>
  );
}
