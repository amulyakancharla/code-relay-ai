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
 * Driven by props so teammates can plug in WebSocket / REST streams via
 * `SupportRelayAdapter` without modifying layout or accessibility.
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
    threadEndRef.current?.scrollIntoView({
      behavior: 'smooth',
      block: 'nearest',
    });
  }, [messages.length, isAwaitingReply]);

  return (
    <section className="view-stack fade-in" aria-labelledby="exchange-heading">
      <div className="panel thread-panel">
        <div className="exchange-top-row">
          <h1
            id="exchange-heading"
            ref={headingRef}
            tabIndex={-1}
            className="view-title exchange-title"
          >
            {t.exchange.heading}
          </h1>

          {messages.length > 0 && (
            <button
              type="button"
              className="btn btn-ghost btn-sm"
              onClick={onResetSession}
            >
              <RefreshIcon className="icon icon-sm" />
              <span>{t.exchange.clearSessionButton}</span>
            </button>
          )}
        </div>

        <div
          className="thread-log"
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
                        {isVisitor
                          ? t.exchange.youLabel
                          : t.exchange.workerLabel}
                      </span>
                      <span className="message-time">{msg.timestamp}</span>
                    </div>

                    <div
                      className={`message-bubble ${isVisitor ? 'bubble--visitor' : 'bubble--worker'}`}
                    >
                      {!isVisitor && msg.isSimulated && (
                        <span className="simulated-tag">
                          <SparkleIcon className="icon icon-xs" />
                          <span>{t.exchange.demoReplyLabel}</span>
                        </span>
                      )}

                      <p className="message-text">{msg.text}</p>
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
      </div>

      {/* Direct continuation options */}
      <div className="panel next-actions-panel">
        <div className="entry-grid">
          <button
            type="button"
            className="btn btn-primary"
            onClick={onChoosePrompt}
          >
            <CardsIcon className="icon" />
            <span>{t.exchange.quickMessagesButton}</span>
          </button>

          <button
            type="button"
            className="btn btn-secondary"
            onClick={onTypeNew}
          >
            <KeyboardIcon className="icon" />
            <span>{t.exchange.typeMessageButton}</span>
          </button>

          <button
            type="button"
            className="btn btn-lavender entry-btn--camera"
            onClick={onOpenCameraDemo}
          >
            <CameraIcon className="icon" />
            <span>{t.exchange.cameraButton}</span>
          </button>
        </div>
      </div>
    </section>
  );
}
