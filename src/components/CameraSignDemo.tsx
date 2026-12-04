import { useEffect, useRef, useState } from 'react';
import type { Translations } from '../data/translations';
import type { Locale, SignCameraAdapter } from '../types/communication';
import {
  AlertIcon,
  ArrowLeftIcon,
  CameraIcon,
  CardsIcon,
  KeyboardIcon,
  RefreshIcon,
} from './Icons';

interface CameraSignDemoProps {
  locale: Locale;
  t: Translations;
  cameraAdapter: SignCameraAdapter;
  onContinueWithText: () => void;
  onContinueWithPrompts: () => void;
  onBack: () => void;
}

/**
 * Modular Sign Camera Demo component.
 * Uses `SignCameraAdapter` so teammates can connect live ISL recognition later
 * while preserving this direct, non-speculative fallback when uncertain.
 */
export function CameraSignDemo({
  locale,
  t,
  cameraAdapter,
  onContinueWithText,
  onContinueWithPrompts,
  onBack,
}: CameraSignDemoProps) {
  const [status, setStatus] = useState<'idle' | 'scanning' | 'uncertain'>(
    'idle',
  );
  const headingRef = useRef<HTMLHeadingElement>(null);
  const resultRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    headingRef.current?.focus();
  }, []);

  useEffect(() => {
    if (status === 'uncertain') {
      resultRef.current?.focus();
    }
  }, [status]);

  const handleRunDemo = async () => {
    setStatus('scanning');
    await cameraAdapter.captureSignDemo(locale);
    setStatus('uncertain');
  };

  return (
    <section
      className="view-stack fade-in"
      aria-labelledby="camera-demo-heading"
    >
      <div className="panel">
        <div className="camera-top-row">
          <button
            type="button"
            className="btn btn-ghost btn-sm"
            onClick={onBack}
          >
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

        <div
          className={`viewfinder ${status === 'scanning' ? 'is-scanning' : ''} ${status === 'uncertain' ? 'is-uncertain' : ''}`}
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
            <circle
              cx="90"
              cy="34"
              r="14"
              fill="#E8E2F8"
              stroke="#1E2146"
              strokeWidth="2.2"
            />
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

          {status !== 'uncertain' && (
            <p className="viewfinder-caption">
              {status === 'scanning'
                ? t.camera.scanningLabel
                : t.camera.idleHint}
            </p>
          )}
        </div>

        <div className="action-row">
          <button
            type="button"
            className="btn btn-primary btn-grow"
            disabled={status === 'scanning'}
            onClick={handleRunDemo}
          >
            {status === 'uncertain' ? (
              <RefreshIcon className="icon" />
            ) : (
              <CameraIcon className="icon" />
            )}
            <span>
              {status === 'scanning'
                ? t.camera.scanningLabel
                : status === 'uncertain'
                  ? t.camera.retryDemoButton
                  : t.camera.startDemoButton}
            </span>
          </button>
        </div>
      </div>

      {status === 'uncertain' && (
        <div
          ref={resultRef}
          tabIndex={-1}
          className="panel uncertain-panel"
          role="region"
          aria-live="polite"
          aria-labelledby="uncertain-result-title"
        >
          <div className="uncertain-message-row">
            <AlertIcon className="icon uncertain-icon" />
            <h2 id="uncertain-result-title" className="uncertain-title">
              {t.camera.uncertainMessage}
            </h2>
          </div>

          <div className="fallback-actions">
            <button
              type="button"
              className="btn btn-primary"
              onClick={onContinueWithPrompts}
            >
              <CardsIcon className="icon" />
              <span>{t.camera.choosePromptButton}</span>
            </button>

            <button
              type="button"
              className="btn btn-lavender"
              onClick={onContinueWithText}
            >
              <KeyboardIcon className="icon" />
              <span>{t.camera.typeOwnButton}</span>
            </button>
          </div>
        </div>
      )}
    </section>
  );
}
