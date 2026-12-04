import type { Locale } from '../types/communication';

export interface Translations {
  skipToMain: string;
  brandName: string;
  brandSubtitle: string;
  languageLabel: string;
  englishLabel: string;
  hindiLabel: string;
  steps: {
    compose: string;
    review: string;
    exchange: string;
  };
  viewThreadButton: string;
  compose: {
    heading: string;
    subline: string;
    entryNavLabel: string;
    quickMessagesTab: string;
    typeMessageTab: string;
    signCameraTab: string;
    featuredHeading: string;
    moreMessagesHeading: string;
    typeLabel: string;
    typePlaceholder: string;
    clearText: string;
    reviewButton: string;
    emptyWarning: string;
  };
  review: {
    heading: string;
    draftStatus: string;
    editorLabel: string;
    resetPrompt: string;
    backButton: string;
    sendButton: string;
  };
  exchange: {
    heading: string;
    youLabel: string;
    workerLabel: string;
    demoReplyLabel: string;
    typingNotice: string;
    quickMessagesButton: string;
    typeMessageButton: string;
    cameraButton: string;
    clearSessionButton: string;
    emptyState: string;
  };
  camera: {
    heading: string;
    demoBadge: string;
    viewfinderLabel: string;
    idleHint: string;
    scanningLabel: string;
    startDemoButton: string;
    retryDemoButton: string;
    backButton: string;
    uncertainMessage: string;
    choosePromptButton: string;
    typeOwnButton: string;
  };
  footerNote: string;
}

export const TRANSLATIONS: Record<Locale, Translations> = {
  en: {
    skipToMain: 'Skip to main content',
    brandName: 'Project Unheard',
    brandSubtitle: 'Visitor Desk',
    languageLabel: 'Interface language',
    englishLabel: 'English',
    hindiLabel: 'हिन्दी',
    steps: {
      compose: '1. Message',
      review: '2. Review',
      exchange: '3. Reply',
    },
    viewThreadButton: 'Conversation',
    compose: {
      heading: 'How can we help you communicate?',
      subline: 'You can review and edit every message before sending.',
      entryNavLabel: 'Choose how to communicate',
      quickMessagesTab: 'Quick messages',
      typeMessageTab: 'Type a message',
      signCameraTab: 'Sign camera · Demo',
      featuredHeading: 'Common requests',
      moreMessagesHeading: 'More messages',
      typeLabel: 'Write your message',
      typePlaceholder: 'Type here in English or Hindi…',
      clearText: 'Clear',
      reviewButton: 'Review message',
      emptyWarning: 'Please enter a message before reviewing.',
    },
    review: {
      heading: 'Review your message',
      draftStatus: 'Draft — not sent yet',
      editorLabel: 'Message to send',
      resetPrompt: 'Reset message',
      backButton: 'Back',
      sendButton: 'Send message',
    },
    exchange: {
      heading: 'Conversation',
      youLabel: 'You',
      workerLabel: 'Support Worker',
      demoReplyLabel: 'Demo reply',
      typingNotice: 'Support worker is replying…',
      quickMessagesButton: 'Quick messages',
      typeMessageButton: 'Type a message',
      cameraButton: 'Sign camera · Demo',
      clearSessionButton: 'Start fresh',
      emptyState: 'No messages yet. Pick a quick message or type one to begin.',
    },
    camera: {
      heading: 'Sign camera · Demo',
      demoBadge: 'Simulated preview',
      viewfinderLabel: 'Simulated signing frame — no live video leaves this device',
      idleHint: 'Test what happens when a sign cannot be recognized clearly.',
      scanningLabel: 'Checking sign…',
      startDemoButton: 'Run camera demo',
      retryDemoButton: 'Try demo again',
      backButton: 'Back',
      uncertainMessage: 'We couldn’t recognize that sign. Nothing was sent.',
      choosePromptButton: 'Choose visual prompts',
      typeOwnButton: 'Type a message',
    },
    footerNote: 'Project Unheard · In-memory session for support centre visitors',
  },
  hi: {
    skipToMain: 'मुख्य सामग्री पर जाएँ',
    brandName: 'प्रोजेक्ट अनहर्ड',
    brandSubtitle: 'आगंतुक डेस्क',
    languageLabel: 'भाषा चुनें',
    englishLabel: 'English',
    hindiLabel: 'हिन्दी',
    steps: {
      compose: '1. संदेश',
      review: '2. जाँचें',
      exchange: '3. उत्तर',
    },
    viewThreadButton: 'बातचीत',
    compose: {
      heading: 'हम आपकी बातचीत में कैसे मदद कर सकते हैं?',
      subline: 'भेजने से पहले आप हर संदेश को जाँच और बदल सकते हैं।',
      entryNavLabel: 'बातचीत का तरीका चुनें',
      quickMessagesTab: 'त्वरित संदेश',
      typeMessageTab: 'संदेश लिखें',
      signCameraTab: 'साइन कैमरा · डेमो',
      featuredHeading: 'मुख्य अनुरोध',
      moreMessagesHeading: 'अन्य संदेश',
      typeLabel: 'अपना संदेश लिखें',
      typePlaceholder: 'हिन्दी या अंग्रेज़ी में यहाँ लिखें…',
      clearText: 'मिटाएँ',
      reviewButton: 'संदेश जाँचें',
      emptyWarning: 'जाँचने से पहले कृपया एक संदेश लिखें।',
    },
    review: {
      heading: 'अपना संदेश जाँचें',
      draftStatus: 'ड्राफ़्ट — अभी भेजा नहीं गया',
      editorLabel: 'भेजने वाला संदेश',
      resetPrompt: 'मूल संदेश वापस लाएँ',
      backButton: 'वापस',
      sendButton: 'संदेश भेजें',
    },
    exchange: {
      heading: 'बातचीत',
      youLabel: 'आप',
      workerLabel: 'सहायता कर्मी',
      demoReplyLabel: 'डेमो उत्तर',
      typingNotice: 'सहायता कर्मी उत्तर लिख रहे हैं…',
      quickMessagesButton: 'त्वरित संदेश',
      typeMessageButton: 'संदेश लिखें',
      cameraButton: 'साइन कैमरा · डेमो',
      clearSessionButton: 'नई शुरुआत',
      emptyState: 'अभी कोई संदेश नहीं है। शुरू करने के लिए त्वरित संदेश चुनें या लिखें।',
    },
    camera: {
      heading: 'साइन कैमरा · डेमो',
      demoBadge: 'सिम्युलेटेड प्रीव्यू',
      viewfinderLabel: 'सिम्युलेटेड साइन फ़्रेम — कोई लाइव वीडियो डिवाइस से बाहर नहीं जाता',
      idleHint: 'देखें कि संकेत स्पष्ट न होने पर क्या होता है।',
      scanningLabel: 'संकेत जाँचा जा रहा है…',
      startDemoButton: 'कैमरा डेमो चलाएँ',
      retryDemoButton: 'फिर से आज़माएँ',
      backButton: 'वापस',
      uncertainMessage: 'हम उस संकेत को पहचान नहीं सके। कुछ भी भेजा नहीं गया।',
      choosePromptButton: 'चित्र संदेश चुनें',
      typeOwnButton: 'संदेश लिखें',
    },
    footerNote: 'प्रोजेक्ट अनहर्ड · सहायता केंद्र आगंतुकों के लिए अस्थायी सत्र',
  },
};
