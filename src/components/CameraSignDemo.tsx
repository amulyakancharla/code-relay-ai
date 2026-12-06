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

export function CameraSignDemo({
  locale,
  t,
  cameraAdapter,
  onContinueWithText,
  onContinueWithPrompts,
  onBack,
}: CameraSignDemoProps) {
  // This status belongs to Shaurya's existing simulated recognition demo.
  const [status, setStatus] = useState<'idle' | 'scanning' | 'uncertain'>(
    'idle',
  );

  // These states manage the real camera preview we're adding.
  const [cameraActive, setCameraActive] = useState(false);
  const [cameraStarting, setCameraStarting] = useState(false);
  const [cameraError, setCameraError] = useState('');

  const videoRef = useRef<HTMLVideoElement>(null);
  const streamRef = useRef<MediaStream | null>(null);
  const requestIdRef = useRef(0);

  const headingRef = useRef<HTMLHeadingElement>(null);
  const resultRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    headingRef.current?.focus();

    // When the user leaves this screen, release the camera.
    return () => {
      requestIdRef.current += 1;
      streamRef.current?.getTracks().forEach((track) => track.stop());
      streamRef.current = null;
    };
  }, []);

  useEffect(() => {
    if (status === 'uncertain') {
      resultRef.current?.focus();
    }
  }, [status]);

  const startCamera = async () => {
    setCameraError('');
    setCameraStarting(true);

    // Helps us discard a camera request if the user leaves the screen
    // before the browser permission prompt is answered.
    const requestId = ++requestIdRef.current;

    try {
      if (!navigator.mediaDevices?.getUserMedia) {
        throw new Error('Camera access is not available in this browser.');
      }

      const stream = await navigator.mediaDevices.getUserMedia({
        video: true,
        audio: false,
      });

      // If the screen was closed while permission was pending,
      // immediately release the camera.
      if (requestId !== requestIdRef.current || !videoRef.current) {
        stream.getTracks().forEach((track) => track.stop());
        return;
      }

      streamRef.current = stream;
      videoRef.current.srcObject = stream;
      setCameraActive(true);
    } catch {
      if (requestId === requestIdRef.current) {
        setCameraError(
          locale === 'hi'
            ? 'कैमरा नहीं खुल सका। कृपया ब्राउज़र की कैमरा अनुमति जाँचें।'
            : 'Could not open the camera. Please check your browser camera permissions.',
        );
      }
    } finally {
      if (requestId === requestIdRef.current) {
        setCameraStarting(false);
      }
    }
  };

  const stopCamera = () => {
    // Also invalidates any camera request still waiting for permission.
    requestIdRef.current += 1;

    streamRef.current?.getTracks().forEach((track) => track.stop());
    streamRef.current = null;

    if (videoRef.current) {
      videoRef.current.srcObject = null;
    }

    setCameraActive(false);
    setCameraStarting(false);
  };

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

        {/* Real webcam preview. This does not recognise signs yet. */}
        <div
          className="viewfinder"
          role="region"
          aria-label={
            locale === 'hi' ? 'कैमरा प्रीव्यू' : 'Camera preview'
          }
        >
          <video
            ref={videoRef}
            autoPlay
            playsInline
            muted
            aria-label={
              locale === 'hi' ? 'लाइव कैमरा वीडियो' : 'Live camera video'
            }
            style={{
              width: '100%',
              maxHeight: '400px',
              objectFit: 'contain',
              borderRadius: '12px',
              display: cameraActive ? 'block' : 'none',
            }}
          />

          {!cameraActive && (
            <p className="viewfinder-caption">
              {locale === 'hi'
                ? 'कैमरा प्रीव्यू शुरू करने के लिए नीचे दिया गया बटन दबाएँ।'
                : 'Press the button below to start the camera preview.'}
            </p>
          )}
        </div>

        {cameraError && <p role="alert">{cameraError}</p>}

        <div className="action-row">
          <button
            type="button"
            className="btn btn-lavender btn-grow"
            disabled={cameraStarting}
            onClick={cameraActive ? stopCamera : startCamera}
          >
            <CameraIcon className="icon" />
            <span>
              {cameraStarting
                ? locale === 'hi'
                  ? 'कैमरा शुरू हो रहा है…'
                  : 'Starting camera…'
                : cameraActive
                  ? locale === 'hi'
                    ? 'कैमरा बंद करें'
                    : 'Stop camera'
                  : locale === 'hi'
                    ? 'कैमरा शुरू करें'
                    : 'Start camera'}
            </span>
          </button>
        </div>

        <p>
          {locale === 'hi'
            ? 'यह केवल कैमरा प्रीव्यू है। अभी साइन पहचान चालू नहीं है।'
            : 'This is only a camera preview. Sign recognition is not active yet.'}
        </p>

        {/* Shaurya's existing simulated recognition flow. */}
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