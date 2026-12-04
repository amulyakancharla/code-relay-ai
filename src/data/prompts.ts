import type { VisualPrompt } from '../types/communication';

export const VISUAL_PROMPTS: VisualPrompt[] = [
  {
    id: 'speak-alone',
    illustration: 'speak-alone',
    accent: 'lavender',
    category: {
      en: 'Privacy',
      hi: 'गोपनीयता',
    },
    message: {
      en: 'I’d like to speak with you alone',
      hi: 'मैं आपसे अकेले बात करना चाहता/चाहती हूँ',
    },
    shortHint: {
      en: 'Request a quiet, private space',
      hi: 'शांत और निजी कमरे का अनुरोध करें',
    },
    simulatedReply: {
      en: 'Of course. Let us move to the private room right beside this desk. Take all the time you need — nobody else will join unless you ask.',
      hi: 'बिल्कुल। आइए इस डेस्क के ठीक बगल वाले निजी कमरे में चलते हैं। आप आराम से समय लीजिए — आपके कहे बिना कोई और अंदर नहीं आएगा।',
    },
  },
  {
    id: 'need-interpreter',
    illustration: 'interpreter',
    accent: 'mint',
    category: {
      en: 'Sign language',
      hi: 'सांकेतिक भाषा',
    },
    message: {
      en: 'I need an interpreter.',
      hi: 'मुझे एक दुभाषिए (इंटरप्रेटर) की ज़रूरत है।',
    },
    shortHint: {
      en: 'Ask for an ISL interpreter',
      hi: 'भारतीय सांकेतिक भाषा (ISL) दुभाषिए के लिए कहें',
    },
    simulatedReply: {
      en: 'I have requested an Indian Sign Language (ISL) interpreter for you now. While we wait, please feel comfortable writing or choosing cards here.',
      hi: 'मैंने अभी आपके लिए भारतीय सांकेतिक भाषा (ISL) दुभाषिए का अनुरोध कर दिया है। जब तक वे जुड़ते हैं, आप यहाँ लिखकर या कार्ड चुनकर आराम से बात कर सकते हैं।',
    },
  },
  {
    id: 'write-reply',
    illustration: 'write-reply',
    accent: 'indigo',
    category: {
      en: 'Communication',
      hi: 'संवाद',
    },
    message: {
      en: 'Please write or type your reply slowly.',
      hi: 'कृपया अपना जवाब धीरे-धीरे लिखकर या टाइप करके दें।',
    },
    shortHint: {
      en: 'Ask staff to use written text',
      hi: 'कर्मचारी से लिखित उत्तर देने को कहें',
    },
    simulatedReply: {
      en: 'Yes, I will type everything clearly here so you can read at your own pace. Please let me know if anything is unclear.',
      hi: 'जी हाँ, मैं सब कुछ यहाँ साफ़-साफ़ टाइप करूँगा/करूँगी ताकि आप अपनी गति से पढ़ सकें। अगर कुछ स्पष्ट न हो तो कृपया बताएँ।',
    },
  },
  {
    id: 'form-help',
    illustration: 'form-help',
    accent: 'mint',
    category: {
      en: 'Documents',
      hi: 'दस्तावेज़',
    },
    message: {
      en: 'I need help filling out a form or document.',
      hi: 'मुझे फ़ॉर्म या दस्तावेज़ भरने में मदद चाहिए।',
    },
    shortHint: {
      en: 'Get step-by-step paperwork support',
      hi: 'कागज़ी प्रक्रिया में चरण-दर-चरण मदद लें',
    },
    simulatedReply: {
      en: 'I would be glad to help with your form step by step. You can show me the page whenever you are ready.',
      hi: 'मुझे आपके फ़ॉर्म को चरण-दर-चरण भरने में मदद करके खुशी होगी। जब आप तैयार हों, कृपया कागज़ दिखाएँ।',
    },
  },
  {
    id: 'appointment',
    illustration: 'appointment',
    accent: 'lavender',
    category: {
      en: 'Check-in',
      hi: 'चेक-इन',
    },
    message: {
      en: 'I have an appointment here today.',
      hi: 'आज यहाँ मेरी अपॉइंटमेंट है।',
    },
    shortHint: {
      en: 'Let the front desk know you arrived',
      hi: 'रिसेप्शन को अपने आने की सूचना दें',
    },
    simulatedReply: {
      en: 'Welcome! I have noted your arrival. Please share your name or appointment slip whenever you are ready, and I will check your room.',
      hi: 'स्वागत है! मैंने आपका आगमन दर्ज कर लिया है। जब आप तैयार हों तो कृपया अपना नाम या अपॉइंटमेंट पर्ची दिखाएँ, मैं आपका कमरा देख लेता/लेती हूँ।',
    },
  },
  {
    id: 'need-moment',
    illustration: 'need-moment',
    accent: 'indigo',
    category: {
      en: 'Pause',
      hi: 'विराम',
    },
    message: {
      en: 'Please wait a moment, I need a short break.',
      hi: 'कृपया थोड़ा रुकें, मुझे एक छोटा विराम चाहिए।',
    },
    shortHint: {
      en: 'Ask for calm space with no rush',
      hi: 'बिना जल्दबाज़ी के थोड़ा समय माँगें',
    },
    simulatedReply: {
      en: 'Take all the time you need. There is no rush at all — tap or send a message whenever you feel ready to continue.',
      hi: 'आप पूरा समय लीजिए। कोई जल्दबाज़ी नहीं है — जब आप फिर से बात करने के लिए तैयार हों, तब संदेश भेजें।',
    },
  },
];
