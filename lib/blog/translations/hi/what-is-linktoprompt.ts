import type { BlogPostTranslation } from "../types";

const translation: BlogPostTranslation = {
  title: "LinkToPrompt क्या है? मुफ़्त लिंक-टू-प्रॉम्प्ट टूल",
  description:
    "LinkToPrompt (link to prompt)—अक्सर “link my prompt” या LinkMyPrompt खोजा जाता है—किसी भी सार्वजनिक URL को AI प्रॉम्प्ट + वैकल्पिक पूर्ण-पृष्ठ स्क्रीनशॉट में बदलता है। मुफ़्त।",
  readingTime: "9 मिनट",
  sections: [
    {
      heading:
        "TL;DR: LinkToPrompt मुफ़्त लिंक-टू-प्रॉम्प्ट जनरेटर है (URL → AI प्रॉम्प्ट + स्क्रीनशॉट)",
      paragraphs: [
        "**TL;DR —** **LinkToPrompt** (इसे **link to prompt** कहें) [linktoprompt.com](https://www.linktoprompt.com/en) पर एक मुफ़्त वेब टूल है: कोई भी **सार्वजनिक http(s) URL** चिपकाएँ, मोड और लक्ष्य टूल चुनें, और **AI-तैयार टेक्स्ट प्रॉम्प्ट** प्लस **वैकल्पिक पूर्ण-पृष्ठ स्क्रीनशॉट** पाएँ। लॉगिन नहीं। अगर कैप्चर विफल हो, **टेक्स्ट प्रॉम्प्ट फिर भी काम करता है**। कभी-कभी लोग खोज में **“link my prompt”** या **LinkMyPrompt** टाइप करते हैं—यह उत्पाद **LinkToPrompt / link to prompt** है, अलग “link my prompt” ऐप नहीं।",
        "टूल [LinkToPrompt](https://www.linktoprompt.com/en) या [/#tool](/#tool) पर खोलें। उत्पाद टूर: [यह कैसे काम करता है](/how-it-works)। पहला वर्कफ़्लो गाइड: [वेबसाइट को AI प्रॉम्प्ट में बदलें](/blog/turn-website-into-ai-prompt)।",
      ],
    },
    {
      heading: "सरल शब्दों में LinkToPrompt क्या है?",
      paragraphs: [
        "LinkToPrompt एक **सार्वजनिक वेबसाइट लिंक** को दो आउटपुट में बदलता है जिन्हें आप ChatGPT, Claude, Cursor, Gemini, GitHub Copilot, Claude Code, Windsurf, Replit Agent, v0, Lovable, Bolt या समान टूल में ले जा सकते हैं:",
        "1) सार्वजनिक HTML से बना संरचित **टेक्स्ट प्रॉम्प्ट** (अक्सर रंग, टाइप और लेआउट संकेत जैसे design-system सिग्नल जब पृष्ठ पर दिखें), और 2) कैप्चर सफल होने पर प्रॉम्प्ट के बगल में डाउनलोड के लिए दिखाया गया **वैकल्पिक पूर्ण-पृष्ठ स्क्रीनशॉट**।",
        "स्क्रीनशॉट वैकल्पिक है। टेक्स्ट प्रॉम्प्ट की जनरेशन स्क्रीनशॉट की सफलता पर निर्भर नहीं। LinkToPrompt स्क्रीनशॉट OpenAI को **नहीं** भेजता; OpenAI निकाले गए HTML को प्रोसेस करके टेक्स्ट प्रॉम्प्ट आकार देता है।",
      ],
      bullets: [
        "मुफ़्त उपयोग; खाता नहीं चाहिए",
        "मोड: इस वेब ऐप को rebuild करें | डिज़ाइन कॉपी करें | संदर्भ के रूप में पृष्ठ | Custom",
        "लक्ष्य टूल में ChatGPT, Claude, Cursor, v0, Lovable, Bolt और generic शामिल",
        "आउटपुट भाषा साइट UI के 12 लोकेल से मेल खा सकती है",
      ],
    },
    {
      heading: "क्या “link my prompt” या LinkMyPrompt वही उत्पाद है?",
      paragraphs: [
        "**“link my prompt”** और **LinkMyPrompt** जैसी खोजें अक्सर LinkToPrompt के पास पहुँचती हैं क्योंकि ब्रांड बोलते या गलत टाइप करते समय समान लगता है। उत्पाद का नाम **LinkToPrompt** (डोमेन: linktoprompt.com)—शाब्दिक **लिंक → प्रॉम्प्ट**: लिंक चिपकाएँ, प्रॉम्प्ट पाएँ।",
        "“link my prompt” नाम की कोई अलग LinkToPrompt सुविधा नहीं है। अगर आप इसी टूल की बात कर रहे थे, [https://www.linktoprompt.com](https://www.linktoprompt.com/en) उपयोग करें। अगर समान नाम की कुछ और चाहिए थी, URL या API कुंजी कहीं भी चिपकाने से पहले एड्रेस बार में डोमेन जाँचें।",
      ],
    },
    {
      heading: "LinkToPrompt वास्तव में कैसे काम करता है?",
      paragraphs: [
        "आप सार्वजनिक URL चिपकाते हैं। ऐप पृष्ठ लाता है (SSRF सुरक्षा जो निजी, loopback, link-local और metadata पते रोकती है), पार्सर से उपयोगी HTML सिग्नल निकालता है, और OpenAI से आपके चुने मोड और टूल के लिए पॉलिश प्रॉम्प्ट बनवाता है। साथ ही, स्क्रीनशॉट प्रॉक्सी सर्वर-साइड screenshot API से पूर्ण-पृष्ठ छवि कैप्चर कर प्रदर्शन और डाउनलोड के लिए दे सकता है।",
        "स्पष्ट सीमाएँ: LinkToPrompt केवल **सार्वजनिक HTML** पढ़ता है। यह JavaScript-भारी पृष्ठों को पूरे ब्राउज़र सत्र की तरह **पूरी तरह नहीं** चलाता। URL, जनरेट प्रॉम्प्ट या स्क्रीनशॉट सर्वर पर **स्टोर नहीं** करता। जनरेशन और स्क्रीनशॉट प्रति IP रेट-लिमिट (लगभग 10 अनुरोध प्रति 10 मिनट)।",
        "चरण-दर-चरण उत्पाद प्रवाह: [यह कैसे काम करता है](/how-it-works)। FAQ सूची: [FAQ](/faq)।",
      ],
    },
    {
      heading: "LinkToPrompt कब उपयोग करें?",
      paragraphs: [
        "Cursor, Claude Code, Copilot, v0, Lovable या Bolt में संदर्भ स्क्रीन **rebuild** करें—[AI से वेब ऐप UI क्लोन करें](/blog/clone-web-app-ui-with-ai) या [Cursor](/blog/clone-website-with-cursor) जैसी गाइड से शुरू करें।",
        "ChatGPT या Claude में आधारित markdown से पृष्ठ **विश्लेषण** करें—देखें [वेबसाइट से ChatGPT/Claude प्रॉम्प्ट](/blog/website-to-prompt-chatgpt-claude)।",
        "Lovable/Bolt/v0 प्रीव्यू को Next.js App Router में **माइग्रेट** करें—देखें [Lovable.dev से Next.js](/blog/lovable-to-nextjs-prompt)।",
        "प्रॉम्प्ट के साथ मुफ़्त पूर्ण-पृष्ठ स्क्रीनशॉट **कैप्चर** करें—देखें [मुफ़्त पूर्ण-पृष्ठ वेबसाइट स्क्रीनशॉट](/blog/full-page-website-screenshot-free)।",
      ],
    },
    {
      heading: "LinkToPrompt क्या नहीं है",
      paragraphs: [
        "यह पिक्सेल-परफ़ेक्ट स्वचालित साइट क्लोनर नहीं है जो आपके लिए प्रोडक्शन कोड दे। लॉगिन-ओनली डैशबोर्ड या निजी नेटवर्क के लिए क्रॉलर नहीं। यह किसी अन्य कंपनी के ट्रेडमार्क, लोगो या विशिष्ट ब्रांड संपत्ति फिर से उपयोग का अधिकार नहीं देता।",
        "निर्यात को संपादित करने योग्य **जमे हुए ब्रीफ** मानें—उत्पाद नाम सुधारें, शोर काटें, स्टैक और गैर-लक्ष्य जोड़ें—फिर अपने मौजूदा AI टूल में चिपकाएँ। स्पेक अनुशासन: [AI कोडिंग टूल के लिए प्रॉम्प्ट इंजीनियरिंग](/blog/prompt-engineering-ai-coding-tools)।",
      ],
    },
    {
      heading: "संबंधित गाइड",
      paragraphs: [
        "[LinkToPrompt](https://www.linktoprompt.com/en) या [/#tool](/#tool) से शुरू करें। मुख्य वर्कफ़्लो: [वेबसाइट को AI प्रॉम्प्ट में बदलें](/blog/turn-website-into-ai-prompt)। चैट पथ: [ChatGPT/Claude](/blog/website-to-prompt-chatgpt-claude)। UI क्लोन: [कोई भी UI कॉपी करें](/blog/clone-web-app-ui-with-ai)। Next.js App Router: [URL से Next.js प्रॉम्प्ट](/blog/url-to-nextjs-prompt)। और [ब्लॉग](/blog) पर।",
      ],
    },
  ],
  faq: [
    {
      question: "LinkToPrompt क्या है?",
      answer:
        "LinkToPrompt एक मुफ़्त वेब टूल है जो किसी भी सार्वजनिक वेबसाइट URL को AI-तैयार टेक्स्ट प्रॉम्प्ट (अक्सर संरचित design-system विवरण सहित) और वैकल्पिक पूर्ण-पृष्ठ स्क्रीनशॉट में बदलता है। लॉगिन नहीं चाहिए; URL, प्रॉम्प्ट या स्क्रीनशॉट सर्वर पर स्टोर नहीं होते।",
    },
    {
      question: "क्या LinkToPrompt “link my prompt” या LinkMyPrompt के समान है?",
      answer:
        "LinkToPrompt (link to prompt) linktoprompt.com पर उत्पाद है। “link my prompt” या LinkMyPrompt खोज अक्सर समान लिखावट से इसी टूल की ओर इशारा करती है। टूल उपयोग से पहले पुष्टि करें कि आप www.linktoprompt.com पर हैं।",
    },
    {
      question: "क्या LinkToPrompt प्रॉम्प्ट और स्क्रीनशॉट दोनों देता है?",
      answer:
        "हाँ। हर रन सार्वजनिक HTML से AI-तैयार टेक्स्ट प्रॉम्प्ट बनाता है। पूर्ण-पृष्ठ स्क्रीनशॉट वैकल्पिक है और कैप्चर सफल होने पर प्रॉम्प्ट के बगल में दिखता है। स्क्रीनशॉट विफल हो तो टेक्स्ट प्रॉम्प्ट फिर भी काम करता है।",
    },
    {
      question: "क्या LinkToPrompt मुफ़्त है?",
      answer:
        "हाँ। बिना खाता बनाए प्रॉम्प्ट जनरेट कर सकते हैं। जनरेशन और स्क्रीनशॉट के लिए प्रति IP रेट लिमिट लागू है।",
    },
    {
      question: "क्या यह मेरे URL या प्रॉम्प्ट स्टोर करता है?",
      answer:
        "LinkToPrompt इस तरह बनाया गया है कि सबमिट URL, जनरेट प्रॉम्प्ट या स्क्रीनशॉट सर्वर पर स्टोर न हों। OpenAI निकाले HTML से टेक्स्ट प्रॉम्प्ट बनाता है; LinkToPrompt स्क्रीनशॉट OpenAI को नहीं भेजता।",
    },
    {
      question: "क्या JavaScript-भारी ऐप पर काम करेगा?",
      answer:
        "यह सार्वजनिक HTML पढ़ता है और पृष्ठ JavaScript पूरी तरह नहीं चलाता, इसलिए SPA कम निकाल सकते हैं। अधिक स्थिर सार्वजनिक URL पसंद करें या प्रॉम्प्ट से पहले गायब हिस्से मैन्युअल जोड़ें।",
    },
    {
      question: "कहाँ से शुरू करूँ?",
      answer:
        "https://www.linktoprompt.com खोलें, होमपेज टूल में सार्वजनिक URL चिपकाएँ, मोड और लक्ष्य टूल चुनें, जनरेट करें, फिर markdown कॉपी करें (और उपलब्ध हो तो स्क्रीनशॉट डाउनलोड करें)।",
    },
  ],
};

export default translation;