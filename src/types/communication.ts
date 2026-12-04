export type Locale = 'en' | 'hi';

export type MessageSource = 'prompt' | 'typed' | 'camera-draft';

export type MessageDeliveryStatus =
  | 'awaiting-reply'
  | 'replied'
  | 'reply-failed';

export type IllustrationId =
  | 'speak-alone'
  | 'interpreter'
  | 'write-reply'
  | 'form-help'
  | 'appointment'
  | 'need-moment';

export interface LocalizedText {
  en: string;
  hi: string;
}

export interface VisualPrompt {
  id: string;
  illustration: IllustrationId;
  accent: 'lavender' | 'mint' | 'indigo';
  category: LocalizedText;
  message: LocalizedText;
  shortHint: LocalizedText;
  simulatedReply: LocalizedText;
}

export interface DraftMessage {
  text: string;
  source: MessageSource;
  promptId?: string;
  /** Preserves original prompt text so visitors can reset edits if desired. */
  originalText?: string;
}

export interface ConversationMessage {
  id: string;
  sender: 'visitor' | 'support-worker';
  text: string;
  timestamp: string;
  source?: MessageSource;
  promptId?: string;
  /** Clearly marks mock/demo replies so visitors always know when responses are simulated. */
  isSimulated?: boolean;
  /** Tracks per-message waiting/failure state for outgoing visitor messages. */
  deliveryStatus?: MessageDeliveryStatus;
  locale: Locale;
}

export interface SignRecognitionCandidate {
  promptId?: string;
  label: LocalizedText;
  confidence: number;
}

export interface SignRecognitionResult {
  status: 'uncertain' | 'confident';
  confidencePercent: number;
  tentativeText: LocalizedText;
  explanation: LocalizedText;
  candidates: SignRecognitionCandidate[];
  capturedAt: string;
}

/**
 * Contract for connecting a live support-centre desk / relay backend later.
 * Teammates can replace `mockRelayService` with a WebSocket or REST client
 * implementing this interface without touching UI components.
 */
export interface SupportRelayAdapter {
  sendVisitorMessage(params: {
    text: string;
    locale: Locale;
    source: MessageSource;
    promptId?: string;
  }): {
    outgoing: ConversationMessage;
    replyPromise: Promise<ConversationMessage>;
  };
}

/**
 * Contract for connecting a live ISL / sign-language vision model later.
 * Teammates can replace `mockSignCameraService` with MediaPipe / ONNX / backend
 * inference implementing this interface.
 */
export interface SignCameraAdapter {
  captureSignDemo(locale: Locale): Promise<SignRecognitionResult>;
}
