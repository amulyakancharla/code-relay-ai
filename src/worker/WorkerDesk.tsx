import { useEffect, useRef, useState } from 'react';
import { SendIcon, SparkleIcon } from '../components/Icons';
import { BrandMark } from '../components/PromptIllustration';
import type { ConversationMessage } from '../types/communication';
import {
  createInitialWorkerThread,
  createWorkerReplyMessage,
} from './mockWorkerThread';

interface WorkerDeskProps {
  /** Optional hook so backend relay / translation can be connected later. */
  initialMessages?: ConversationMessage[];
  onReplySent?: (message: ConversationMessage) => void;
}

export function WorkerDesk({
  initialMessages,
  onReplySent,
}: WorkerDeskProps) {
  const [messages, setMessages] = useState<ConversationMessage[]>(
    () => initialMessages ?? createInitialWorkerThread(),
  );
  const [replyText, setReplyText] = useState('');
  const threadEndRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLTextAreaElement>(null);

  useEffect(() => {
    document.documentElement.lang = 'en';
    document.title = 'Project Unheard — Support Worker Desk (Demo mode)';
  }, []);

  useEffect(() => {
    threadEndRef.current?.scrollIntoView({
      behavior: 'smooth',
      block: 'nearest',
    });
  }, [messages.length]);

  const canSend = replyText.trim().length > 0;

  const handleSubmit = (event: React.FormEvent) => {
    event.preventDefault();
    if (!canSend) return;

    const replyMessage = createWorkerReplyMessage(replyText);
    setMessages((prev) => [...prev, replyMessage]);
    setReplyText('');
    onReplySent?.(replyMessage);
    inputRef.current?.focus();
  };

  return (
    <div className="app-shell">
      <a className="skip-link" href="#worker-main">
        Skip to main content
      </a>

      <div className="app-frame">
        <header className="app-header">
          <div className="header-top">
            <div className="worker-brand">
              <BrandMark />
              <div className="brand-text">
                <span className="brand-name">Project Unheard</span>
                <span className="brand-subtitle">Support Worker Desk</span>
              </div>
            </div>

            <span className="demo-mode-badge" role="status">
              <SparkleIcon className="icon icon-sm" />
              <span>Demo mode</span>
            </span>
          </div>
        </header>

        <main id="worker-main" className="app-main" tabIndex={-1}>
          <section
            className="view-stack fade-in"
            aria-labelledby="worker-desk-heading"
          >
            {/* Conversation thread */}
            <div className="panel thread-panel">
              <div className="worker-thread-header">
                <h1 id="worker-desk-heading" className="view-title exchange-title">
                  Support Worker Desk
                </h1>
                <p className="view-subtitle">
                  Local mock conversation. Replies stay on this screen in demo mode.
                </p>
              </div>

              <div
                className="thread-log"
                role="log"
                aria-live="polite"
                aria-relevant="additions"
                aria-label="Support worker conversation"
              >
                <ol className="message-list">
                  {messages.map((msg) => {
                    const isWorker = msg.sender === 'support-worker';
                    return (
                      <li
                        key={msg.id}
                        className={`message-item ${isWorker ? 'message-item--visitor' : 'message-item--worker'}`}
                      >
                        <div className="message-meta">
                          <span className="message-sender">
                            {isWorker ? 'You (Support Worker)' : 'Visitor'}
                          </span>
                          <span className="message-time">{msg.timestamp}</span>
                        </div>

                        <div
                          className={`message-bubble ${isWorker ? 'bubble--visitor' : 'bubble--incoming-visitor'}`}
                        >
                          <p className="message-text">{msg.text}</p>
                        </div>
                      </li>
                    );
                  })}
                </ol>
                <div ref={threadEndRef} />
              </div>
            </div>

            {/* Reply composer */}
            <div className="panel">
              <form onSubmit={handleSubmit} className="composer-form">
                <label htmlFor="worker-reply-input" className="field-label">
                  Reply to visitor
                </label>
                <textarea
                  id="worker-reply-input"
                  ref={inputRef}
                  className="text-input worker-reply-input"
                  rows={3}
                  value={replyText}
                  placeholder="Write a clear reply to the visitor…"
                  onChange={(event) => setReplyText(event.target.value)}
                />
                <div className="action-row">
                  <button
                    type="submit"
                    className="btn btn-primary btn-grow"
                    disabled={!canSend}
                  >
                    <SendIcon className="icon" />
                    <span>Send reply</span>
                  </button>
                </div>
              </form>
            </div>
          </section>
        </main>

        <footer className="app-footer">
          <p>Project Unheard · Support Worker Desk · Demo mode</p>
        </footer>
      </div>
    </div>
  );
}
