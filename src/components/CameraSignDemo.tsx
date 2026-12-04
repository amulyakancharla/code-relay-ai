import { useEffect, useRef, useState } from 'react';
import type { Translations } from '../data/translations';
import type {
  Locale,
  SignCameraAdapter,
  SignRecognitionResult,
} from '../types/communication';
import {
  AlertIcon,
  ArrowLeftIcon,
  CameraIcon,
  CardsIcon,
  EditIcon,
  KeyboardIcon,
  RefreshIcon,
  ShieldIcon,
} from './Icons';

interface CameraSignDemoProps {
  locale: Locale;
  t: Translations;
  cameraAdapter: SignCameraAdapter;
  onEditDraft: (text: string, promptId?: string) => void;
  onContinueWithText: () => void;
  onContinueWithPrompts: () => void;
  onBack: () => void;
}

/**
 * Modular Sign Camera Demo component.
 * Accepts a `SignCameraAdapter` so teammates can later plug in live webcam
 * landmarks / ISL inference while keeping this calm, low-confidence fallback UX.
 */
export function CameraSignDemo({
  locale,
  t,
  cameraAdapter,
  onEditDraft,
  onContinueWithText,
  onContinueWithPrompts,
  onBack,
}: CameraSignDemoProps) {
  const [status, setStatus] = useState<'idle' | 'scanning' | 'result'>('idle');
  const [result, setResult] = useState<SignRecognitionResult | null>(null);
  const headingRef = useRef<HTMLHeadingElement>(null);
  const resultRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    headingRef.current?.focus();
  }, []);

  useEffect(() => {
    if (status === 'result') {
      resultRef.current?.focus();
    }
  }, [status]);

  const handleRunDemo = async () => {
    setStatus('scanning');
    const demoResult = await cameraAdapter.captureSignDemo(locale);
    setResult(demoResult);
    setStatus('result');
  };

  return (
    <section
      className="view-stack fade-in"
      aria-labelledby="camera-demo-heading"
    >
      <div className="panel">
        <div className="camera-top-row">
          <button type="button" className="btn btn-ghost btn-sm" onClick={onBack}>
            <ArrowLeftIcon className="icon icon-sm" />
            <span>{t.camera.backButton}</span>
          </button>

          <span className="demo-chip">
            <CameraIcon className="icon icon-sm" />
            <span>{t.camera.demoBadge}</span>
          </span>
        </div>

        <h1
          id="camera-demo-heading"
          ref={headingRef}
          tabIndex={-1}
          className="view-title"
        >
          {t.camera.heading}
        </h1>
        <p className="view-subtitle">{t.camera.subheading}</p>

        {/* Simulated viewfinder */}
        <div
          className={`viewfinder ${status === 'scanning' ? 'is-scanning' : ''} ${status === 'result' ? 'is-uncertain' : ''}`}
          role="region"
          aria-label={t.camera.viewfinderLabel}
        >
          <div className="viewfinder-corner corner-tl" aria-hidden="true" />
          <div className="viewfinder-corner corner-tr" aria-hidden="true" />
          <div className="viewfinder-corner corner-bl" aria-hidden="true" />
          <div className="viewfinder-corner corner-br" aria-hidden="true" />

          <svg
            viewBox="0 0 180 110"
            fill="none"
            aria-hidden="true"
            focusable="false"
            className="viewfinder-graphic"
          >
            {/* Calm silhouette & signing zone */}
            <circle cx="90" cy="34" r="14" fill="#E8E2F8" stroke="#1E2146" strokeWidth="2.2" />
            <path
              d="M62 76c0-14 12.5-24 28-24s28 10 28 24"
              fill="#DDF4EC"
              stroke="#1E2146"
              strokeWidth="2.2"
              strokeLinecap="round"
            />
            <rect
              x="44"
              y="56"
              width="28"
              height="24"
              rx="8"
              fill="#FFFDF9"
              stroke="#5B489E"
              strokeWidth="2"
              strokeDasharray="4 3"
            />
            <rect
              x="108"
              y="56"
              width="28"
              height="24"
              rx="8"
              fill="#FFFDF9"
              stroke="#5B489E"
              strokeWidth="2"
              strokeDasharray="4 3"
            />
          </svg>

          <p className="viewfinder-caption">
            {status === 'scanning'
              ? t.camera.scanningLabel
              : t.camera.viewfinderLabel}
          </p>

          {status === 'idle' && (
            <p className="viewfinder-subcaption">{t.camera.idleHint}</p>
          )}
        </div>

        <div className="action-row">
          <button
            type="button"
            className="btn btn-primary btn-grow"
            disabled={status === 'scanning'}
            onClick={handleRunDemo}
          >
            {status === 'result' ? (
              <RefreshIcon className="icon" />
            ) : (
              <CameraIcon className="icon" />
            )}
            <span>
              {status === 'scanning'
                ? t.camera.scanningLabel
                : status === 'result'
                  ? t.camera.retryDemoButton
                  : t.camera.startDemoButton}
            </span>
          </button>
        </div>
      </div>

      {/* Uncertain result & dignified fallback options */}
      {status === 'result' && result && (
        <div
          ref={resultRef}
          tabIndex={-1}
          className="panel uncertain-panel"
          role="region"
          aria-live="polite"
          aria-labelledby="uncertain-result-title"
        >
          <div className="uncertain-header">
            <span className="uncertain-badge">
              <AlertIcon className="icon icon-sm" />
              <span>{t.camera.confidenceLabel(result.confidencePercent)}</span>
            </span>
            <span className="status-pill status-pill--draft">
              <ShieldIcon className="icon icon-sm" />
              <span>{t.review.notSentBadge}</span>
            </span>
          </div>

          <h2 id="uncertain-result-title" className="uncertain-title">
            {t.camera.uncertainTitle}
          </h2>
          <p className="uncertain-explanation">{result.explanation[locale]}</p>

          <div className="candidates-box">
            <p className="candidates-label">{t.camera.possibleMatchesLabel}</p>
            <div className="candidate-list">
              {result.candidates.map((candidate, index) => (
                <button
                  key={`${candidate.promptId ?? index}`}
                  type="button"
                  className="candidate-btn"
                  onClick={() =>
                    onEditDraft(candidate.label[locale], candidate.promptId)
                  }
                >
                  <span className="candidate-main">
                    <span className="candidate-text">
                      “{candidate.label[locale]}”
                    </span>
                    <span className="candidate-score">
                      ~{candidate.confidence}%
                    </span>
                  </span>
                  <span className="candidate-action">
                    <EditIcon className="icon icon-sm" />
                    <span>{t.camera.useCandidatePrefix}</span>
                  </span>
                </button>
              ))}
            </div>
          </div>

          <p className="fallback-note">{t.camera.nothingSentNote}</p>

          <div className="fallback-actions">
            <button
              type="button"
              className="btn btn-primary"
              onClick={onContinueWithText}
            >
              <KeyboardIcon className="icon" />
              <span>{t.camera.typeOwnButton}</span>
            </button>

            <button
              type="button"
              className="btn btn-lavender"
              onClick={onContinueWithPrompts}
            >
              <CardsIcon className="icon" />
              <span>{t.camera.choosePromptButton}</span>
            </button>

            <button
              type="button"
              className="btn btn-secondary"
              onClick={() =>
                onEditDraft(
                  result.tentativeText[locale],
                  result.candidates[0]?.promptId,
                )
              }
            >
              <EditIcon className="icon" />
              <span>{t.camera.editDraftButton}</span>
            </button>
          </div>
        </div>
      )}
    </section>
  );
}
