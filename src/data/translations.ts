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
    camera: string;
  };
  viewThreadButton: string;
  privacyNotice: string;
  compose: {
    heading: string;
    subheading: string;
    promptsTitle: string;
    promptsHint: string;
    promptCardAction: string;
    typeTitle: string;
    typeLabel: string;
    typePlaceholder: string;
    clearText: string;
    reviewButton: string;
    emptyWarning: string;
    cameraBannerTitle: string;
    cameraBannerDesc: string;
    cameraBannerButton: string;
  };
  review: {
    heading: string;
    subheading: string;
    sourceBadges: {
      prompt: string;
      typed: string;
      'camera-draft': string;
    };
    cameraCaution: string;
    editorLabel: string;
    editorHint: string;
    charCount: (count: number) => string;
    addPrivacyNote: string;
    privacyAppendText: string;
    resetPrompt: string;
    backButton: string;
    sendButton: string;
    sendingButton: string;
    notSentBadge: string;
  };
  exchange: {
    heading: string;
    subheading: string;
    demoBannerTitle: string;
    demoBannerBody: string;
    youLabel: string;
    workerLabel: string;
    simulatedBadge: string;
    sourceTags: {
      prompt: string;
      typed: string;
      'camera-draft': string;
    };
    typingNotice: string;
    nextPromptButton: string;
    typeNextButton: string;
    cameraButton: string;
    clearSessionButton: string;
    emptyState: string;
  };
  camera: {
    heading: string;
    subheading: string;
    demoBadge: string;
    viewfinderLabel: string;
    idleHint: string;
    scanningLabel: string;
    startDemoButton: string;
    retryDemoButton: string;
    backButton: string;
    uncertainTitle: string;
    confidenceLabel: (pct: number) => string;
    possibleMatchesLabel: string;
    nothingSentNote: string;
    editDraftButton: string;
    typeOwnButton: string;
    choosePromptButton: string;
    useCandidatePrefix: string;
  };
  footerNote: string;
}

export const TRANSLATIONS: Record<Locale, Translations> = {
  en: {
    skipToMain: 'Skip to main content',
    brandName: 'Project Unheard',
    brandSubtitle: 'Support Centre Visitor Desk',
    languageLabel: 'Interface language',
    englishLabel: 'English',
    hindiLabel: 'हिन्दी',
    steps: {
      compose: '1. Choose or type',
      review: '2. Review',
      exchange: '3. Conversation',
      camera: 'Sign camera',
    },
    viewThreadButton: 'Conversation',
    privacyNotice: 'Your words stay private here. Nothing is sent until you review and press Send.',
    compose: {
      heading: 'How would you like to communicate?',
      subheading: 'Pick a visual card, type in your own words, or try the sign camera demo. You will always review before sending.',
      promptsTitle: 'Visual prompt cards',
      promptsHint: 'Tap any card to open it in the review screen. You can edit it before sending.',
      promptCardAction: 'Review this message',
      typeTitle: 'Type your own message',
      typeLabel: 'Write what you want to share with the support worker',
      typePlaceholder: 'Type here in English or Hindi…',
      clearText: 'Clear text',
      reviewButton: 'Review message',
      emptyWarning: 'Please type a short message or pick a visual prompt card above.',
      cameraBannerTitle: 'Try Sign Camera (Demo)',
      cameraBannerDesc: 'Preview how sign recognition handles uncertain matches safely and lets you switch to text or visual prompts.',
      cameraBannerButton: 'Open camera demo',
    },
    review: {
      heading: 'Review your message',
      subheading: 'Edit any word below. Nothing is sent until you press Send.',
      sourceBadges: {
        prompt: 'From visual prompt',
        typed: 'Typed by you',
        'camera-draft': 'Camera draft — please check',
      },
      cameraCaution: 'This draft came from an uncertain camera demo result. Please check or rewrite it before sending.',
      editorLabel: 'Editable message to send',
      editorHint: 'You are in full control. Press Send only when this says exactly what you want.',
      charCount: (count) => `${count} characters`,
      addPrivacyNote: 'Add “Please keep this private.”',
      privacyAppendText: 'Please keep this private.',
      resetPrompt: 'Reset to original prompt',
      backButton: 'Back to prompts',
      sendButton: 'Send message',
      sendingButton: 'Sending…',
      notSentBadge: 'Draft only — not sent yet',
    },
    exchange: {
      heading: 'Your conversation',
      subheading: 'Messages stay in this browser session only while you are at the desk.',
      demoBannerTitle: 'Simulated support-worker reply mode',
      demoBannerBody: 'Replies shown below are clearly marked demo responses so you can test the visitor flow before staff relay is connected.',
      youLabel: 'You (Visitor)',
      workerLabel: 'Support Worker',
      simulatedBadge: 'Simulated reply · Demo',
      sourceTags: {
        prompt: 'Visual prompt',
        typed: 'Typed',
        'camera-draft': 'Reviewed from camera demo',
      },
      typingNotice: 'Preparing simulated support-worker reply…',
      nextPromptButton: 'Choose visual prompt',
      typeNextButton: 'Type new message',
      cameraButton: 'Sign camera demo',
      clearSessionButton: 'Start fresh session',
      emptyState: 'No messages sent yet. Choose a visual prompt or type a message to begin.',
    },
    camera: {
      heading: 'Sign camera (Demo)',
      subheading: 'Simulated preview showing how Project Unheard handles low-confidence sign recognition without guessing on your behalf.',
      demoBadge: 'Simulated camera preview',
      viewfinderLabel: 'Simulated signing frame — no live video leaves this device',
      idleHint: 'Press “Run camera demo” to preview an uncertain sign recognition result.',
      scanningLabel: 'Checking sign frames (demo)…',
      startDemoButton: 'Run camera demo',
      retryDemoButton: 'Run demo again',
      backButton: 'Back',
      uncertainTitle: 'Result is uncertain — nothing was sent',
      confidenceLabel: (pct) => `Low confidence: ${pct}%`,
      possibleMatchesLabel: 'Uncertain possible phrases (tap one to edit in Review, or choose another option below):',
      nothingSentNote: 'Because confidence is low, Project Unheard will never auto-send. Choose how you would like to continue:',
      editDraftButton: 'Edit tentative draft',
      typeOwnButton: 'Continue by typing',
      choosePromptButton: 'Use visual prompts',
      useCandidatePrefix: 'Edit',
    },
    footerNote: 'Project Unheard · In-memory prototype for Deaf visitor accessibility at support centres',
  },
  hi: {
    skipToMain: 'मुख्य सामग्री पर जाएँ',
    brandName: 'प्रोजेक्ट अनहर्ड',
    brandSubtitle: 'सहायता केंद्र आगंतुक डेस्क',
    languageLabel: 'भाषा चुनें',
    englishLabel: 'English',
    hindiLabel: 'हिन्दी',
    steps: {
      compose: '1. चुनें या लिखें',
      review: '2. जाँचें',
      exchange: '3. बातचीत',
      camera: 'साइन कैमरा',
    },
    viewThreadButton: 'बातचीत',
    privacyNotice: 'आपके शब्द यहाँ सुरक्षित हैं। आपके जाँचने और “भेजें” दबाने से पहले कुछ भी नहीं भेजा जाएगा।',
    compose: {
      heading: 'आप किस तरह बात करना चाहेंगे?',
      subheading: 'चित्र वाला कार्ड चुनें, अपने शब्दों में लिखें, या साइन कैमरा डेमो आज़माएँ। भेजने से पहले आप हमेशा संदेश जाँच सकते हैं।',
      promptsTitle: 'चित्र वाले संदेश कार्ड',
      promptsHint: 'किसी भी कार्ड पर टैप करके उसे समीक्षा स्क्रीन में खोलें। भेजने से पहले आप उसे बदल सकते हैं।',
      promptCardAction: 'संदेश जाँचें',
      typeTitle: 'अपना संदेश लिखें',
      typeLabel: 'आप सहायता कर्मी से जो कहना चाहते हैं, यहाँ लिखें',
      typePlaceholder: 'हिन्दी या अंग्रेज़ी में यहाँ लिखें…',
      clearText: 'लिखा हुआ मिटाएँ',
      reviewButton: 'संदेश जाँचें',
      emptyWarning: 'कृपया छोटा संदेश लिखें या ऊपर से कोई चित्र वाला कार्ड चुनें।',
      cameraBannerTitle: 'साइन कैमरा आज़माएँ (डेमो)',
      cameraBannerDesc: 'देखें कि अनिश्चित परिणाम आने पर सिस्टम बिना भेजे आपको लिखने या कार्ड चुनने का विकल्प कैसे देता है।',
      cameraBannerButton: 'कैमरा डेमो खोलें',
    },
    review: {
      heading: 'अपना संदेश जाँचें',
      subheading: 'नीचे कोई भी शब्द बदलें। “संदेश भेजें” दबाने से पहले कुछ भी नहीं भेजा जाएगा।',
      sourceBadges: {
        prompt: 'चित्र कार्ड से',
        typed: 'आपके द्वारा लिखा गया',
        'camera-draft': 'कैमरा ड्राफ़्ट — कृपया जाँचें',
      },
      cameraCaution: 'यह ड्राफ़्ट अनिश्चित कैमरा डेमो परिणाम से आया है। भेजने से पहले कृपया इसे जाँचें या बदलें।',
      editorLabel: 'भेजने से पहले संपादन योग्य संदेश',
      editorHint: 'पूरा नियंत्रण आपके हाथ में है। जब संदेश बिल्कुल सही लगे, तभी भेजें दबाएँ।',
      charCount: (count) => `${count} अक्षर`,
      addPrivacyNote: 'जोड़ें: “कृपया इसे गोपनीय रखें।”',
      privacyAppendText: 'कृपया इसे गोपनीय रखें।',
      resetPrompt: 'मूल कार्ड संदेश पर लौटें',
      backButton: 'कार्ड पर वापस जाएँ',
      sendButton: 'संदेश भेजें',
      sendingButton: 'भेजा जा रहा है…',
      notSentBadge: 'केवल ड्राफ़्ट — अभी भेजा नहीं गया',
    },
    exchange: {
      heading: 'आपकी बातचीत',
      subheading: 'ये संदेश केवल इस सत्र में अस्थायी रूप से दिखाई देते हैं।',
      demoBannerTitle: 'सिम्युलेटेड सहायता कर्मी उत्तर मोड',
      demoBannerBody: 'नीचे दिखने वाले उत्तर स्पष्ट रूप से चिह्नित डेमो उत्तर हैं, ताकि टीम के बैकएंड जुड़ने से पहले पूरा प्रवाह परखा जा सके।',
      youLabel: 'आप (आगंतुक)',
      workerLabel: 'सहायता कर्मी',
      simulatedBadge: 'सिम्युलेटेड उत्तर · डेमो',
      sourceTags: {
        prompt: 'चित्र कार्ड',
        typed: 'लिखा हुआ',
        'camera-draft': 'कैमरा डेमो से जाँचा गया',
      },
      typingNotice: 'सिम्युलेटेड सहायता कर्मी का उत्तर तैयार हो रहा है…',
      nextPromptButton: 'चित्र कार्ड चुनें',
      typeNextButton: 'नया संदेश लिखें',
      cameraButton: 'साइन कैमरा डेमो',
      clearSessionButton: 'नई बातचीत शुरू करें',
      emptyState: 'अभी कोई संदेश नहीं भेजा गया है। शुरू करने के लिए चित्र कार्ड चुनें या संदेश लिखें।',
    },
    camera: {
      heading: 'साइन कैमरा (डेमो)',
      subheading: 'यह सिम्युलेटेड प्रीव्यू दिखाता है कि कम विश्वसनीयता होने पर प्रोजेक्ट अनहर्ड अपने आप अनुमान लगाकर कुछ नहीं भेजता।',
      demoBadge: 'सिम्युलेटेड कैमरा प्रीव्यू',
      viewfinderLabel: 'सिम्युलेटेड साइन फ़्रेम — कोई भी लाइव वीडियो डिवाइस से बाहर नहीं जाता',
      idleHint: 'अनिश्चित साइन पहचान परिणाम देखने के लिए “कैमरा डेमो चलाएँ” दबाएँ।',
      scanningLabel: 'साइन फ़्रेम जाँचे जा रहे हैं (डेमो)…',
      startDemoButton: 'कैमरा डेमो चलाएँ',
      retryDemoButton: 'डेमो फिर चलाएँ',
      backButton: 'वापस जाएँ',
      uncertainTitle: 'परिणाम अनिश्चित है — कुछ भी भेजा नहीं गया',
      confidenceLabel: (pct) => `कम विश्वसनीयता: ${pct}%`,
      possibleMatchesLabel: 'संभावित अनिश्चित वाक्य (जाँचने के लिए किसी पर टैप करें, या नीचे दूसरा विकल्प चुनें):',
      nothingSentNote: 'विश्वसनीयता कम होने के कारण प्रोजेक्ट अनहर्ड कभी अपने आप संदेश नहीं भेजता। आप आगे कैसे बढ़ना चाहेंगे?',
      editDraftButton: 'अस्थायी ड्राफ़्ट संपादित करें',
      typeOwnButton: 'लिखकर आगे बढ़ें',
      choosePromptButton: 'चित्र कार्ड चुनें',
      useCandidatePrefix: 'संपादित करें',
    },
    footerNote: 'प्रोजेक्ट अनहर्ड · सहायता केंद्रों में बधिर आगंतुकों के लिए सुगम संवाद प्रोटोटाइप',
  },
};
