import { useEffect, useRef } from 'react';
import type { Translations } from '../data/translations';
import type { ConversationMessage } from '../types/communication';
import {
  CameraIcon,
  CardsIcon,
  KeyboardIcon,
  RefreshIcon,
  SparkleIcon,
} from './Icons';

interface MessageExchangeProps {
  t: Translations;
  messages: ConversationMessage[];
  isAwaitingReply: boolean;
  onChoosePrompt: () => void;
  onTypeNew: () => void;
  onOpenCameraDemo: () => void;
  onResetSession: () => void;
}

/**
 * Modular conversation exchange view.
 * Renders outgoing visitor messages and clearly tagged simulated support-worker
 * replies. Driven entirely by props so teammates can plug in WebSocket / REST
 * streams from `SupportRelayAdapter` without modifying layout or accessibility.
 */
export function MessageExchange({
  t,
  messages,
  isAwaitingReply,
  onChoosePrompt,
  onTypeNew,
  onOpenCameraDemo,
  onResetSession,
}: MessageExchangeProps) {
  const threadEndRef = useRef<HTMLDivElement>(null);
  const headingRef = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    headingRef.current?.focus();
  }, []);

  useEffect(() => {
    threadEndRef.current?.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
  }, [messages.length, isAwaitingReply]);

  return (
    <section className="view-stack fade-in" aria-labelledby="exchange-heading">
      <div className="panel exchange-header-panel">
        <h1
          id="exchange-heading"
          ref={headingRef}
          tabIndex={-1}
          className="view-title"
        >
          {t.exchange.heading}
        </h1>
        <p className="view-subtitle">{t.exchange.subheading}</p>

        <div className="demo-info-banner" role="note">
          <SparkleIcon className="icon demo-info-icon" />
          <div>
            <p className="demo-info-title">{t.exchange.demoBannerTitle}</p>
            <p className="demo-info-body">{t.exchange.demoBannerBody}</p>
          </div>
        </div>
      </div>

      {/* Message thread */}
      <div
        className="panel thread-panel"
        role="log"
        aria-live="polite"
        aria-relevant="additions"
        aria-label={t.exchange.heading}
      >
        {messages.length === 0 ? (
          <p className="empty-thread">{t.exchange.emptyState}</p>
        ) : (
          <ol className="message-list">
            {messages.map((msg) => {
              const isVisitor = msg.sender === 'visitor';
              return (
                <li
                  key={msg.id}
                  className={`message-item ${isVisitor ? 'message-item--visitor' : 'message-item--worker'}`}
                >
                  <div className="message-meta">
                    <span className="message-sender">
                      {isVisitor ? t.exchange.youLabel : t.exchange.workerLabel}
                    </span>
                    <span className="message-time">{msg.timestamp}</span>
                  </div>

                  <div
                    className={`message-bubble ${isVisitor ? 'bubble--visitor' : 'bubble--worker'}`}
                  >
                    {!isVisitor && msg.isSimulated && (
                      <span className="simulated-tag">
                        <SparkleIcon className="icon icon-xs" />
                        <span>{t.exchange.simulatedBadge}</span>
                      </span>
                    )}

                    <p className="message-text">{msg.text}</p>

                    {isVisitor && msg.source && (
                      <span className="source-tag">
                        {t.exchange.sourceTags[msg.source]}
                      </span>
                    )}
                  </div>
                </li>
              );
            })}
          </ol>
        )}

        {isAwaitingReply && (
          <div className="typing-indicator" role="status">
            <span className="typing-dots" aria-hidden="true">
              <span />
              <span />
              <span />
            </span>
            <span>{t.exchange.typingNotice}</span>
          </div>
        )}

        <div ref={threadEndRef} />
      </div>

      {/* Continue conversation actions */}
      <div className="panel next-actions-panel">
        <div className="next-actions-grid">
          <button
            type="button"
            className="btn btn-primary"
            onClick={onChoosePrompt}
          >
            <CardsIcon className="icon" />
            <span>{t.exchange.nextPromptButton}</span>
          </button>

          <button
            type="button"
            className="btn btn-secondary"
            onClick={onTypeNew}
          >
            <KeyboardIcon className="icon" />
            <span>{t.exchange.typeNextButton}</span>
          </button>

          <button
            type="button"
            className="btn btn-lavender"
            onClick={onOpenCameraDemo}
          >
            <CameraIcon className="icon" />
            <span>{t.exchange.cameraButton}</span>
          </button>
        </div>

        {messages.length > 0 && (
          <div className="session-reset-row">
            <button
              type="button"
              className="btn btn-ghost"
              onClick={onResetSession}
            >
              <RefreshIcon className="icon icon-sm" />
              <span>{t.exchange.clearSessionButton}</span>
            </button>
          </div>
        )}
      </div>
    </section>
  );
}
