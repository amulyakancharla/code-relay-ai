import { VISUAL_PROMPTS } from '../data/prompts';
import type {
  ConversationMessage,
  Locale,
  MessageSource,
  SupportRelayAdapter,
} from '../types/communication';

function formatTime(locale: Locale): string {
  return new Intl.DateTimeFormat(locale === 'hi' ? 'hi-IN' : 'en-IN', {
    hour: 'numeric',
    minute: '2-digit',
  }).format(new Date());
}

function generateId(prefix: string): string {
  return `${prefix}-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`;
}

function selectSimulatedReply(
  text: string,
  locale: Locale,
  promptId?: string,
): string {
  // 1. Direct match when visitor chose a known prompt (even if lightly edited)
  if (promptId) {
    const matched = VISUAL_PROMPTS.find((item) => item.id === promptId);
    if (matched) {
      return matched.simulatedReply[locale];
    }
  }

  // 2. Keyword-aware empathetic reply for typed or camera-edited messages
  const normalized = text.toLowerCase();

  if (
    normalized.includes('alone') ||
    normalized.includes('private') ||
    normalized.includes('अकेले') ||
    normalized.includes('निजी') ||
    normalized.includes('गोपनीय')
  ) {
    return VISUAL_PROMPTS[0].simulatedReply[locale];
  }

  if (
    normalized.includes('interpreter') ||
    normalized.includes('isl') ||
    normalized.includes('sign') ||
    normalized.includes('दुभाष') ||
    normalized.includes('इंटरप्रेटर') ||
    normalized.includes('सांकेतिक')
  ) {
    return VISUAL_PROMPTS[1].simulatedReply[locale];
  }

  if (
    normalized.includes('form') ||
    normalized.includes('document') ||
    normalized.includes('paper') ||
    normalized.includes('फ़ॉर्म') ||
    normalized.includes('दस्तावेज़')
  ) {
    return VISUAL_PROMPTS[3].simulatedReply[locale];
  }

  if (
    normalized.includes('appointment') ||
    normalized.includes('अपॉइंटमेंट')
  ) {
    return VISUAL_PROMPTS[4].simulatedReply[locale];
  }

  if (
    normalized.includes('wait') ||
    normalized.includes('break') ||
    normalized.includes('moment') ||
    normalized.includes('रुक') ||
    normalized.includes('विराम')
  ) {
    return VISUAL_PROMPTS[5].simulatedReply[locale];
  }

  // 3. Calm, respectful general support-worker reply
  if (locale === 'hi') {
    return 'धन्यवाद, मैंने आपका संदेश पढ़ लिया है। हम यहीं लिखित रूप में आराम से बात जारी रख सकते हैं — कृपया बताएँ कि मैं अभी आपकी क्या मदद कर सकता/सकती हूँ।';
  }

  return 'Thank you for sharing that. I have read your message carefully. We can continue right here in writing at your pace — please let me know how I can best support you next.';
}

function prefersReducedMotion(): boolean {
  if (typeof window === 'undefined' || !window.matchMedia) return false;
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

/**
 * In-memory mock relay adapter.
 * Teammates can replace this file with an API/WebSocket client implementing
 * `SupportRelayAdapter` to connect the visitor desk to a live staff screen.
 */
export const mockRelayService: SupportRelayAdapter = {
  sendVisitorMessage({
    text,
    locale,
    source,
    promptId,
  }: {
    text: string;
    locale: Locale;
    source: MessageSource;
    promptId?: string;
  }) {
    const outgoing: ConversationMessage = {
      id: generateId('visitor'),
      sender: 'visitor',
      text: text.trim(),
      timestamp: formatTime(locale),
      source,
      promptId,
      isSimulated: false,
      locale,
    };

    const replyPromise = new Promise<ConversationMessage>((resolve) => {
      const delayMs = prefersReducedMotion() ? 180 : 650;
      window.setTimeout(() => {
        resolve({
          id: generateId('worker-demo'),
          sender: 'support-worker',
          text: selectSimulatedReply(text, locale, promptId),
          timestamp: formatTime(locale),
          isSimulated: true,
          locale,
        });
      }, delayMs);
    });

    return { outgoing, replyPromise };
  },
};
