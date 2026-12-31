import type { BlogPostTranslation } from "../types";

const translation: BlogPostTranslation = {
  "title": "Lovable.dev से Next.js रूपांतरण प्रॉम्प्ट",
  "description": "सार्वजनिक प्रीव्यू URL से Lovable.dev→Next.js रूपांतरण प्रॉम्प्ट: AI-रेडी Markdown + वैकल्पिक फुल-पेज स्क्रीनशॉट, फिर Cursor में App Router स्कैफ़ोल्ड।",
  "readingTime": "12 मिनट",
  "sections": [
    {
      "heading": "संक्षिप्त उत्तर: सार्वजनिक URL से Lovable.dev से Next.js रूपांतरण प्रॉम्प्ट",
      "paragraphs": [
        "**संक्षिप्त उत्तर:** **Lovable.dev से Next.js रूपांतरण प्रॉम्प्ट** (**Lovable से Next.js रूपांतरण प्रॉम्प्ट** या Bolt/v0 के लिए भी यही विचार) **डिप्लॉय किए गए सार्वजनिक प्रीव्यू URL** को [LinkToPrompt](https://www.linktoprompt.com/en) (या [/#tool](/#tool)) में चिपकाकर शुरू होता है। आपको दिखाई देने वाले पेज का वर्णन करने वाला AI-तैयार Markdown और **वैकल्पिक पूर्ण-पृष्ठ स्क्रीनशॉट** मिलता है। वह ब्रीफ Cursor, Claude Code या किसी अन्य एजेंट में चिपकाएँ और **Next.js App Router** + Tailwind स्कैफ़ोल्ड माँगें।",
        "यह Lovable/Bolt/v0 सोर्स का एक्सपोर्टर नहीं है। LinkToPrompt **सार्वजनिक HTML** पढ़ता है, संरचित ब्रीफ बनाता है और कोड जनरेशन आपके एजेंट पर छोड़ता है। स्क्रीनशॉट उपलब्ध न हो तो भी **टेक्स्ट प्रॉम्प्ट काम करता है**। Bolt सिबलिंग: [Bolt.new से Next.js](/blog/bolt-to-nextjs-prompt)।",
        "उलट दिशा—प्रतियोगी या मार्केटिंग URL को Lovable/Bolt/v0 में देना—[Website to Lovable, Bolt, or v0 prompt](/blog/website-to-lovable-bolt-v0-prompt) में है। Cursor फ़ाइल आदतों के लिए [Cursor clone prompt](/blog/clone-website-with-cursor)। IDE एजेंट की बजाय Gemini चैट या AI Studio? [Clone a website with Gemini](/blog/clone-website-with-gemini)। एक्सपोर्ट के बाद स्पेक अनुशासन: [Prompt engineering for AI coding tools](/blog/prompt-engineering-ai-coding-tools)। पहले अपनी लाइव साइट आधुनिक बनाएँ? [Redesign your website with AI](/blog/redesign-website-with-ai-prompt)। पुन: उपयोग योग्य ढाँचा: [Web app clone prompt: a copy-paste template](/blog/web-app-clone-prompt-template)।"
      ]
    },
    {
      "heading": "यह वर्कफ़्लो कब मदद करता है",
      "paragraphs": [
        "टीमें अक्सर Lovable, Bolt या v0 में प्रोटोटाइप करती हैं, फिर **अपना रिपॉजिटरी** चाहती हैं: App Router रूट, साझा कंपोनेंट, CI और Vercel आदि पर डिप्लॉय नियंत्रण। एक्सपोर्ट बटन और «कोड डाउनलोड» बिल्डर और प्लान के अनुसार बदलते हैं; जमे हुए **पेज-आकार प्रॉम्प्ट** की मदद तब भी होती है जब कुछ जेनरेटेड फ़ाइलें पहले से हों।",
        "जब **लाइव प्रीव्यू से मेल**—सेक्शन क्रम, लेबल, CTA और लेआउट संकेत—नए या मौजूदा Next.js कोडबेस में मायने रखते हों तो यह रास्ता लें। अगर केवल बिल्डर के अंदर एक बार की डेमो चाहिए तो छोड़ दें।"
      ],
      "bullets": [
        "आपके पास सार्वजनिक Lovable/Bolt/v0 प्रीव्यू URL है",
        "लक्ष्य स्टैक Next.js App Router + Tailwind है",
        "एजेंट से फ़ाइलें लिखवाने से पहले प्रॉम्प्ट संपादित करेंगे",
        "स्वीकार करें कि बैकएंड, auth और छिपा JS लॉजिक स्कोप से बाहर हैं"
      ]
    },
    {
      "heading": "चरण-दर-चरण: डिप्लॉय URL से Next.js स्कैफ़ोल्ड",
      "paragraphs": [
        "**1. प्रीव्यू प्रकाशित या खोलें।** सार्वजनिक http(s) URL जहाँ महत्वपूर्ण कॉपी बिना लॉगिन दिखे। निजी वर्कस्पेस और localhost LinkToPrompt के स्कोप से बाहर।",
        "**2. प्रॉम्प्ट जेनरेट करें।** [/#tool](/#tool) खोलें, URL चिपकाएँ, **Rebuild this web app** चुनें, लक्ष्य टूल **Cursor** (या **generic**) रखें, छवि संलग्न करने की योजना हो तो वैकल्पिक स्क्रीनशॉट चालू रखें। जेनरेट करें, फिर गायब हीरो कॉपी, गलत नेव लेबल या शोर वाले फुटर के लिए markdown देखें।",
        "**3. Next.js के लिए संपादित करें।** छोटा स्टैक ब्लॉक आगे लगाएँ: «Next.js App Router, TypeScript, Tailwind CSS. `app/page.tsx` और `components/` के नीचे केंद्रित कंपोनेंट बनाएँ। केवल mock डेटा; कोई auth नहीं; कोई लाइव API नहीं।» कंपोनेंट नाम कार्यात्मक (`Hero`, `PricingCard`) और गैर-लक्ष्य स्पष्ट लिखें।",
        "**4. एजेंट में स्कैफ़ोल्ड।** Cursor या Claude Code में खाली Next.js App Router रिपो खोलें या बनाएँ। साफ प्रॉम्प्ट चिपकाएँ (टूल छवि स्वीकार करे तो स्क्रीनशॉट संलग्न करें)। पहले योजना माँगें: रूट, कंपोनेंट, mock फिक्सचर—फिर कार्यान्वयन।",
        "**5. डिफ़ से पुनरावृत्ति।** नेव लेबल और CTA क्रियाओं की तुलना प्रॉम्प्ट से करें। «ज़्यादा करीब लाओ» की बजाय चेकलिस्ट असमानता से जवाब दें («फ़ीचर ग्रिड में चार नहीं, तीन कार्ड हैं»)। पहले संरचना; स्क्रीनशॉट के मुकाबले दृश्य पॉलिश बाद में।"
      ],
      "bullets": [
        "पहले पास में एक स्क्रीन या लैंडिंग",
        "रिपो में संपादित markdown (उदा. `reference/lovable-preview.md`)",
        "स्क्रीनशॉट वैकल्पिक; टेक्स्ट प्रॉम्प्ट आवश्यक",
        "पॉलिश पास से पहले स्वीकृति मानदंड"
      ]
    },
    {
      "heading": "उदाहरण प्रॉम्प्ट संरचना (LinkToPrompt के बाद)",
      "paragraphs": [
        "जेनरेट और ट्रिम के बाद ऐसा ब्रीफ लक्ष्य रखें जिसे एजेंट एक फ़ाइल के रूप में @-उल्लेख कर सके। व्यावहारिक आकार:"
      ],
      "bullets": [
        "लक्ष्य: इस सार्वजनिक प्रीव्यू को Next.js App Router + Tailwind के रूप में पुनर्निर्माण; केवल mock डेटा",
        "स्टैक: TypeScript, app/ डायरेक्टरी, डिफ़ॉल्ट server components, जरूरत पर ही client",
        "गैर-लक्ष्य: auth, भुगतान, वास्तविक API, CMS, पिक्सेल-परफ़ेक्ट ऐनिमेशन",
        "संदर्भ: LinkToPrompt rebuild सेक्शन चिपकाएँ (nav, hero, बैंड, CTA, footer)",
        "टोकन: प्राथमिक/द्वितीयक रंग और फ़ॉन्ट परिवार यदि हों; नहीं तो अज्ञात नोट करें",
        "स्वीकृति: सेक्शन क्रम मेल; H1 और प्राथमिक CTA स्ट्रिंग मेल; कोई गढ़ा आँकड़ा नहीं"
      ]
    },
    {
      "heading": "कंपोनेंट और Tailwind को संतुलित रखें",
      "paragraphs": [
        "एक विशाल `page.tsx` डंप करने से पहले एजेंट से **क्षेत्रों को कंपोनेंट में मैप** करने को कहें। Header, hero, फ़ीचर ग्रिड, pricing, FAQ और footer को अलग फ़ाइल मिलनी चाहिए। साझा बटन और कार्ड `components/ui` या इसी तरह में।",
        "दूसरा डिज़ाइन सिस्टम बनाने की बजाय प्रॉम्प्ट और स्क्रीनशॉट की स्पेसिंग संकेतों को दर्शाने वाला **यूटिलिटी Tailwind** पसंद करें। टोकन ध्यान से चाहिए तो उसी URL पर Design मोड चलाएँ और केवल रंग/टाइप ब्लॉक चिपकाएँ—[Copy a website’s design system with AI](/blog/copy-website-design-system-ai) देखें।",
        "बिल्डर ने जेनेरिक कार्ड लेआउट इस्तेमाल किए हों तो संदर्भ स्ट्रिंग से props नाम दें (`title`, `description`, `ctaLabel`) ताकि Tailwind क्लास असली सामग्री से जुड़ी रहें, भूले हुए प्लेसहोल्डर लैटिन से नहीं।"
      ]
    },
    {
      "heading": "स्पष्ट सीमाएँ",
      "paragraphs": [
        "LinkToPrompt **दिखाई देने वाले सार्वजनिक पेज** का वर्णन करता है। यह Lovable/Bolt/v0 प्रोजेक्ट सोर्स, server actions, DB स्कीमा या बिल्डर की मालिकाना कॉन्फ़िग **एक्सपोर्ट नहीं** करता। यह भारी JS शेल **पूरी तरह नहीं चलाता**; SPA पतली निकल सकती हैं—मार्केटिंग या docs URL पसंद करें या खाली क्षेत्र हाथ से जोड़ें।",
        "वैकल्पिक पूर्ण-पृष्ठ स्क्रीनशॉट केवल दृश्य आधार है। स्क्रीनशॉट LinkToPrompt से OpenAI को **नहीं भेजे जाते**; OpenAI टेक्स्ट प्रॉम्प्ट के लिए निकाला HTML प्रोसेस करता है। LinkToPrompt URL, प्रॉम्प्ट या स्क्रीनशॉट सर्वर पर संग्रहीत नहीं करता।",
        "कॉपीराइट, ट्रेडमार्क और trade dress लागू रहते हैं। संदर्भ UI और कॉपी पर अधिकार न हों तो अपनी उत्पाद पहचान से पुनर्निर्माण करें।"
      ]
    },
    {
      "heading": "संबंधित वर्कफ़्लो",
      "paragraphs": [
        "रूपांतरण [होमपेज टूल](/#tool) से शुरू करें। बिल्डर-प्रथम पेस्ट चरण: [Lovable, Bolt & v0 prompt from any website](/blog/website-to-lovable-bolt-v0-prompt)। मल्टी-टूल UI क्लोन: [Web app clone prompt: copy any UI with AI](/blog/clone-web-app-ui-with-ai)।",
        "एजेंट पथ: [Cursor](/blog/clone-website-with-cursor), [GitHub Copilot](/blog/clone-website-with-github-copilot), [Claude Code](/blog/clone-website-with-claude-code)। स्पेक अनुशासन: [Prompt engineering for AI coding tools](/blog/prompt-engineering-ai-coding-tools)। संरचना विश्लेषण: [How to reverse engineer a website with AI](/blog/reverse-engineer-website-with-ai)। [Blog](/blog) देखें।"
      ]
    }
  ],
  "faq": [
    {
      "question": "Lovable.dev से Next.js रूपांतरण प्रॉम्प्ट क्या है?",
      "answer": "यह सार्वजनिक Lovable (या Bolt/v0) प्रीव्यू पेज का AI-तैयार Markdown ब्रीफ है—लाइव URL LinkToPrompt में चिपकाकर जेनरेट—और वैकल्पिक पूर्ण-पृष्ठ स्क्रीनशॉट। आप ब्रीफ Cursor या अन्य एजेंट में चिपकाकर Next.js App Router + Tailwind स्कैफ़ोल्ड माँगते हैं। बिल्डर के निजी सोर्स का डाउनलोड नहीं।"
    },
    {
      "question": "Lovable से Next.js रूपांतरण प्रॉम्प्ट कैसे पाऊँ?",
      "answer": "सार्वजनिक प्रीव्यू URL प्रकाशित या खोलें, LinkToPrompt में Rebuild मोड में चिपकाएँ, Markdown डाउनलोड या कॉपी करें, Next.js App Router + TypeScript + Tailwind स्टैक पंक्ति आगे लगाएँ, Cursor (या Claude Code) में चिपकाएँ और फ़ाइलों से पहले योजना माँगें।"
    },
    {
      "question": "क्या LinkToPrompt मेरा Lovable या Bolt सोर्स कोड एक्सपोर्ट कर सकता है?",
      "answer": "नहीं। यह सार्वजनिक HTML लाता है और AI-तैयार टेक्स्ट प्रॉम्प्ट (और वैकल्पिक पूर्ण-पृष्ठ स्क्रीनशॉट) जेनरेट करता है। आपका कोडिंग एजेंट उस ब्रीफ से Next.js स्कैफ़ोल्ड करता है—बिल्डर की निजी प्रोजेक्ट फ़ाइलें नहीं मिलतीं।"
    },
    {
      "question": "Next.js में बदलने के लिए स्क्रीनशॉट का सफल होना जरूरी है?",
      "answer": "नहीं। टेक्स्ट प्रॉम्प्ट अकेले जेनरेट होता है। स्पेसिंग और दृश्य भार के लिए पूर्ण-पृष्ठ स्क्रीनशॉट उपलब्ध हो तो संलग्न करें; कैप्चर फेल हो तो markdown से आगे बढ़ें और दृश्य अंतर स्वयं नोट करें।"
    },
    {
      "question": "कौन सा LinkToPrompt मोड इस्तेमाल करूँ?",
      "answer": "Next.js की ओर सेक्शन संरचना, CTA और कंपोनेंट क्षेत्रों के लिए Rebuild। जब मुख्यतः रंग, टाइप और स्पेसिंग चाहिए तो Design। कई रूपांतरण पहले Rebuild, फिर टोकन के लिए छोटा Design अंश चिपकाते हैं।"
    },
    {
      "question": "क्या यह Lovable से auth, डेटाबेस या API रूट दोबारा बनाएगा?",
      "answer": "नहीं। प्रॉम्प्ट सार्वजनिक पेज पर दिखाई देने वाला वर्णन करता है। गैर-लक्ष्य लिखें (कोई auth नहीं, केवल mock डेटा) ताकि एजेंट आधा बैकएंड न गढ़े। असली डेटा बाद के पास में जोड़ें।"
    },
    {
      "question": "क्या यह Bolt.new और v0 प्रीव्यू के लिए भी काम करता है?",
      "answer": "हाँ। कोई भी सार्वजनिक प्रीव्यू URL उसी तरह चिपकाया जा सकता है। संपादित प्रॉम्प्ट में लक्ष्य स्टैक Next.js App Router रखें, चाहे प्रीव्यू किस बिल्डर ने होस्ट किया हो।"
    }
  ]
};

export default translation;
