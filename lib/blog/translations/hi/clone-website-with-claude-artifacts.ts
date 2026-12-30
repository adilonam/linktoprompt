import type { BlogPostTranslation } from "../types";

const translation: BlogPostTranslation = {
  title: "Claude Artifacts के लिए वेबसाइट क्लोन प्रॉम्प्ट (+ स्क्रीनशॉट)",
  description:
    "Claude Artifacts के लिए website clone prompt / prompt to clone a website: सार्वजनिक URL LinkToPrompt में चिपकाएँ—AI टेक्स्ट और वैकल्पिक पूर्ण-पृष्ठ स्क्रीनशॉट।",
  readingTime: "11 मिनट",
  sections: [
    {
      heading: "संक्षेप में: Claude Artifacts के लिए website clone prompt क्या है?",
      paragraphs: [
        "**संक्षेप —** **Website clone prompt** (या **prompt to clone a website**) एक संरचित ब्रीफ है जो सार्वजनिक पृष्ठ के अनुभाग क्रम, CTA और डिज़ाइन संकेतों को स्थिर करता है ताकि AI टूल **एक स्क्रीन** आपके उत्पाद के लिए फिर से बना सके। **Claude Artifacts** के लिए सार्वजनिक URL [LinkToPrompt](https://www.linktoprompt.com/en) (या [/#tool](/#tool)) में चिपकाएँ, AI-तैयार टेक्स्ट प्रॉम्प्ट और **वैकल्पिक पूर्ण-पृष्ठ स्क्रीनशॉट** जनरेट करें, स्टैक/non-goals संपादित करें, फिर Artifact खोल सकने वाली Claude चैट में चिपकाएँ। मुफ़्त, लॉगिन नहीं। कैप्चर विफल हो तो **टेक्स्ट प्रॉम्प्ट फिर भी काम करता है**।",
        "यह गाइड **URL → Claude Artifacts** हैंडऑफ़ है। रिपो में फ़ाइलें बदलने वाले एजेंट अलग हैं: [Claude Code](/blog/clone-website-with-claude-code), [Cursor](/blog/clone-website-with-cursor)। पुन: उपयोग योग्य भरने वाला स्केलेटन (Artifacts-विशिष्ट नहीं): [वेब ऐप क्लोन प्रॉम्प्ट टेम्पलेट](/blog/web-app-clone-prompt-template)। v0/Lovable/Bolt बिल्डर पेस्ट: [वेबसाइट से Lovable, Bolt या v0 प्रॉम्प्ट](/blog/website-to-lovable-bolt-v0-prompt)।",
      ],
    },
    {
      heading: "Claude में जमे हुए clone prompt «इस वेबसाइट को क्लोन करो» से क्यों बेहतर हैं?",
      paragraphs: [
        "सिर्फ «इस वेबसाइट को क्लोन करो» और URL Claude को लेबल अनुमान लगाने, कार्ड गढ़ने, या ब्राउज़िंग का इंतज़ार करने पर छोड़ देता है जो शायद अपेक्षित HTML न लाए। LinkToPrompt का **clone prompt** **सार्वजनिक HTML** में वास्तव में दिखाई देने वाली चीज़ें स्थिर करता है—नैव लेबल, हेडिंग क्रम, बटन क्रिया—ताकि Artifact सामान्य लैंडिंग गढ़ने के बजाय संरचना मिलाए।",
        "LinkToPrompt सार्वजनिक HTML लाता है (SSRF जाँच), OpenAI से AI-तैयार ब्रीफ बनाता है, और टेक्स्ट के बगल में वैकल्पिक पूर्ण-पृष्ठ स्क्रीनशॉट दिखा सकता है। स्क्रीनशॉट **आपके** लिए है जब चैट छवि स्वीकार करे Claude में जोड़ने के लिए; LinkToPrompt स्क्रीनशॉट OpenAI को **नहीं** भेजता। प्रॉम्प्ट जनरेशन कैप्चर सफलता का इंतज़ार नहीं करती।",
        "ईमानदार सीमाएँ: JavaScript-भारी SPA पतले निकल सकते हैं; login-only और localhost URL स्कोप से बाहर; URL, प्रॉम्प्ट और स्क्रीनशॉट सर्वर पर संग्रहीत नहीं। उत्पाद प्रवाह: [यह कैसे काम करता है](/how-it-works)।",
      ],
      bullets: [
        "संपादित markdown = लेबल और अनुभाग क्रम के लिए सत्य स्रोत",
        "वैकल्पिक पूर्ण-पृष्ठ स्क्रीनशॉट = अंतर और दृश्य भार",
        "पहले Artifact पास में एक सार्वजनिक स्क्रीन",
        "स्क्रीनशॉट विफल हो तो टेक्स्ट प्रॉम्प्ट चलता रहता है",
      ],
    },
    {
      heading: "LinkToPrompt में prompt to clone a website कैसे जनरेट करें?",
      paragraphs: [
        "1. [LinkToPrompt](https://www.linktoprompt.com/en#tool) खोलें—खाता नहीं चाहिए।",
        "2. एक **सार्वजनिक** http(s) URL चिपकाएँ जहाँ संरचना प्रारंभिक HTML में दिखे (मार्केटिंग/डॉक्स पेज अक्सर भारी क्लाइंट शेल से बेहतर)।",
        "3. क्षेत्रों और CTA के लिए **Rebuild this web app** चुनें; रंग/टाइप/स्पेसिंग भूमिकाएँ चाहिए तो **Copy the design** जोड़ें। लक्ष्य **Claude** या **generic**।",
        "4. Claude में छवि जोड़ने की योजना हो तो वैकल्पिक स्क्रीनशॉट चालू रखें।",
        "5. जनरेट के बाद संपादित करें: उत्पाद नाम, प्राथमिक CTA क्रिया, स्टैक («single-file React + Tailwind for an Artifact» या पसंदीदा Artifact स्टैक), non-goals («no auth, mock data only, no invented stats or testimonials»)।",
        "6. साफ़ markdown कॉपी करें। दिखने पर स्क्रीनशॉट डाउनलोड करें।",
      ],
    },
    {
      heading: "Clone prompt Claude Artifacts में कैसे चिपकाएँ?",
      paragraphs: [
        "ऐसी Claude चैट शुरू करें जो **Artifact** (इंटरैक्टिव प्रीव्यू पैनल) बना सके। **निर्देश पहले**, फिर LinkToPrompt markdown स्पष्ट शीर्षक जैसे `## Reference spec` के तहत। **एक स्क्रीन** के लिए एक Artifact खोलने को कहें—पहले पास में बहु-रूट ऐप नहीं।",
        "जब चैट छवि स्वीकार करे, पहले बिल्ड अनुरोध के **उसी टर्न** में पूर्ण-पृष्ठ स्क्रीनशॉट जोड़ें। Claude को बताएँ: स्ट्रिंग और अनुभाग क्रम के लिए markdown जीतता है; स्पेसिंग और दृश्य भार के लिए छवि। छवि न हो तो टेक्स्ट से आगे बढ़ें और दृश्य अज्ञात स्वयं नोट करें।",
        "फ़ॉलो-अप सर्जिकल हों—«spec में H1 स्ट्रिंग मिलाओ», «स्क्रीनशॉट से मेल खाने के लिए hero गैप कसो»—«पूरा पृष्ठ फिर से» नहीं। Artifacts से आगे रिपो चाहिए तो वही ब्रीफ [Cursor](/blog/clone-website-with-cursor) या [Claude Code](/blog/clone-website-with-claude-code) में ले जाएँ।",
      ],
      bullets: [
        "चिपके एक्सपोर्ट के ऊपर निर्देश और non-goals",
        "एक Artifact = एक स्क्रीन (या एक प्राथमिक बैंड)",
        "उपलब्ध हो तो स्क्रीनशॉट जोड़ें; उस पर अटकें नहीं",
        "प्रॉम्प्ट में लेबल से जुड़ी स्वीकृति जाँच",
      ],
    },
    {
      heading: "हर website clone prompt में क्या होना चाहिए (कॉपी-तैयार चेकलिस्ट)?",
      paragraphs: [
        "**लक्ष्य** — एक वाक्य: कौन सी स्क्रीन क्यों फिर बना रहे हैं (उदाहरण: मेरे उत्पाद के लिए सार्वजनिक pricing पेज को mock data के साथ स्थिर Artifact डेमो के रूप में फिर बनाएँ)।",
        "**पृष्ठ / अनुभाग (क्रम में)** — साफ़ LinkToPrompt एक्सपोर्ट से क्रमांकित सूची: header/nav लेबल; hero (headline, subcopy, CTAs); प्रत्येक कंटेंट बैंड; महत्वपूर्ण footer कॉलम।",
        "**लेआउट और स्टैक** — viewport लक्ष्य, कंटेंट चौड़ाई, चाहिए Artifact-अनुकूल स्टैक (उदाहरण Tailwind क्लास वाला एक React कंपोनेंट)। बगल में non-goals।",
        "**डिज़ाइन टोकन** — primary/accent hex भूमिकाएँ, टाइप भूमिकाएँ, Design मोड या ब्रांड से radius नोट—गढ़े बैंगनी डिफ़ॉल्ट नहीं।",
        "**बाधाएँ** — इस ब्रीफ से अनुभाग क्रम और CTA लेबल मिलाएँ; pricing, testimonial, रेटिंग, मेट्रिक्स न गढ़ें; केवल अपना ब्रांडिंग; अंत में तीन से पाँच स्वीकृति चेकबॉक्स।",
        "इंटरैक्शन शीर्षकों वाला लंबा fill-in स्केलेटन? [वेब ऐप क्लोन प्रॉम्प्ट टेम्पलेट](/blog/web-app-clone-prompt-template)। रुकने की शर्तें: [AI कोडिंग टूल्स के लिए प्रॉम्प्ट इंजीनियरिंग](/blog/prompt-engineering-ai-coding-tools)।",
      ],
    },
    {
      heading: "Claude Artifacts की तुलना v0, Lovable, Bolt और Cursor से कैसे?",
      paragraphs: [
        "LinkToPrompt **website clone prompt** साझा है। बदलता है **कहाँ चिपकाएँ और आगे क्या माँगें**। तालिका केवल प्रक्रिया तथ्य—रैंकिंग या गढ़ी सफलता दर नहीं।",
      ],
      table: {
        headers: ["टूल", "पहले क्या चिपकाएँ", "स्क्रीनशॉट आदत", "पहला फ़ॉलो-अप अनुरोध"],
        rows: [
          [
            "Claude Artifacts",
            "स्टैक + non-goals + छँटा Rebuild ब्लॉक; एक Artifact माँगें",
            "चैट छवि सपोर्ट करे तो जोड़ें",
            "एक स्क्रीन; स्कोप बढ़ाने से पहले लेबल पॉलिश",
          ],
          [
            "v0",
            "छोटी स्टैक पंक्ति + छँटे बैंड (hero → proof → CTA)",
            "उपलब्ध हो तो जोड़ें",
            "एक लैंडिंग स्क्रीन; बाद में ऐप में एक्सपोर्ट",
          ],
          [
            "Lovable / Bolt",
            "उत्पाद भाषा + अनुभाग मानचित्र; अप्रयुक्त auth/db टेम्पलेट बंद",
            "उपलब्ध हो तो जोड़ें; सिर्फ़ टेक्स्ट ठीक",
            "एक मार्केटिंग पेज; केवल mock data",
          ],
          [
            "Cursor",
            "`references/page-spec.md` (+ PNG) सहेजें और दोनों @-mention",
            "स्पेसिंग के लिए मानक; स्ट्रिंग के लिए markdown",
            "बैंड को फ़ाइलों में मैप करें; योजना फिर लागू",
          ],
        ],
      },
    },
    {
      heading: "आगे कौन से संबंधित गाइड पढ़ें?",
      paragraphs: [
        "टर्मिनल/रिपो में Claude: [Claude Code से वेबसाइट क्लोन](/blog/clone-website-with-claude-code)। Artifact के बिना चैट विश्लेषण: [ChatGPT और Claude के लिए वेबसाइट से प्रॉम्प्ट](/blog/website-to-prompt-chatgpt-claude)। मल्टी-टूल UI क्लोन: [वेब ऐप क्लोन: AI से कोई भी UI कॉपी](/blog/clone-web-app-ui-with-ai)। सिर्फ़ एक बैंड: [कोई भी UI कॉपी करें](/blog/copy-ui-section-from-website-ai)।",
        "[LinkToPrompt](https://www.linktoprompt.com/en) या [/#tool](/#tool) पर जनरेट शुरू करें। और [ब्लॉग](/blog) पर।",
      ],
    },
  ],
  faq: [
    {
      question: "Website clone prompt (या prompt to clone a website) क्या है?",
      answer:
        "संरचित ब्रीफ—अक्सर LinkToPrompt से सार्वजनिक URL—जो अनुभाग क्रम, CTA और डिज़ाइन संकेत स्थिर करता है ताकि AI आपके उत्पाद के लिए एक स्क्रीन फिर बना सके। Claude Artifacts के लिए वह ब्रीफ Claude चैट में चिपकाएँ और एक Artifact प्रीव्यू माँगें।",
    },
    {
      question: "Claude Artifacts के लिए clone prompt कैसे बनाएँ?",
      answer:
        "सार्वजनिक URL LinkToPrompt में चिपकाएँ, Rebuild (और वैकल्पिक Design) प्रॉम्प्ट और वैकल्पिक पूर्ण-पृष्ठ स्क्रीनशॉट जनरेट करें, स्टैक और non-goals संपादित करें, फिर Artifact खोल सकने वाली Claude चैट में चिपकाएँ। चैट छवि स्वीकार करे तो स्क्रीनशॉट जोड़ें। विफल हो तो टेक्स्ट प्रॉम्प्ट से आगे बढ़ें।",
    },
    {
      question: "क्या यह Claude Code या वेब ऐप क्लोन टेम्पलेट जैसा है?",
      answer:
        "नहीं। यह गाइड URL → Claude Artifacts पेस्ट पथ है। Claude Code रिपो में फ़ाइलें बदलता है। Web app clone prompt template उपकरणों में (Artifacts सहित) पुन: उपयोग योग्य fill-in स्केलेटन है।",
    },
    {
      question: "क्या LinkToPrompt clone prompt और स्क्रीनशॉट दोनों देता है?",
      answer:
        "हाँ। हर रन सार्वजनिक HTML से AI-तैयार टेक्स्ट प्रॉम्प्ट देता है। पूर्ण-पृष्ठ स्क्रीनशॉट वैकल्पिक है और कैप्चर सफल होने पर प्रॉम्प्ट के बगल में दिखता है। स्क्रीनशॉट विफल हो तो टेक्स्ट clone prompt फिर भी काम करता है।",
    },
    {
      question: "क्या वही website clone prompt v0, Lovable, Bolt और Cursor में इस्तेमाल हो सकता है?",
      answer:
        "हाँ। उसी LinkToPrompt एक्सपोर्ट से शुरू करें, फिर पेस्ट तरीका समायोजित करें: Claude के लिए एक Artifact, v0/Lovable/Bolt के लिए छँटे ब्लॉक, Cursor के लिए रिपो markdown @-mention। टूलों में non-goals समान रखें।",
    },
    {
      question: "क्या JavaScript-भारी वेबसाइट पर काम करेगा?",
      answer:
        "LinkToPrompt सार्वजनिक HTML पढ़ता है और पृष्ठ JavaScript पूरी तरह नहीं चलाता, इसलिए SPA पतले निकल सकते हैं। अधिक स्थिर सार्वजनिक URL पसंद करें या Claude Artifacts से पहले लापता लेबल मैन्युअल चिपकाएँ।",
    },
    {
      question: "क्या clone prompt से दूसरी साइट का ब्रांडिंग शिप करना ठीक है?",
      answer:
        "नहीं। अपने प्रोजेक्ट के लिए लेआउट और संरचना फिर बनाने या सीखने के लिए इस वर्कफ़्लो का उपयोग करें। अनुमति के बिना लोगो, ट्रेडमार्क और विशिष्ट ब्रांड संपत्ति बदलें।",
    },
  ],
};

export default translation;