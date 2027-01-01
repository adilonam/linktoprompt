import type { BlogPostTranslation } from "../types";

const translation: BlogPostTranslation = {
  "title": "HTML से Next.js रूपांतरण प्रॉम्प्ट (किसी भी URL से)",
  "description": "किसी भी सार्वजनिक URL से HTML से Next.js रूपांतरण प्रॉम्प्ट: App Router ब्रीफ (layout.tsx, page.tsx, Server vs Client) और वैकल्पिक पूर्ण-पृष्ठ स्क्रीनशॉट। मुफ़्त।",
  "readingTime": "13 मिनट",
  "sections": [
    {
      "heading": "TL;DR: URL से HTML से Next.js रूपांतरण प्रॉम्प्ट क्या है?",
      "paragraphs": [
        "**TL;DR —** **HTML से Next.js रूपांतरण प्रॉम्प्ट** सार्वजनिक पेज के निकाले गए HTML संकेतों को Next.js App Router रीबिल्ड ब्रीफ में बदलता है—`app/layout.tsx`, `app/page.tsx`, Server बनाम Client Components, Metadata API, Tailwind टोकन—और वैकल्पिक फुल-पेज स्क्रीनशॉट। URL [LinkToPrompt](https://www.linktoprompt.com/en) (या [/#tool](/#tool)) पर पेस्ट करें, **इस वेब ऐप को फिर से बनाएं** और/या **डिज़ाइन कॉपी करें** चुनें, जनरेट करें, फिर Cursor, v0, Claude Code, Lovable, Bolt या GitHub Copilot से App Router स्कैफ़ोल्ड मांगें। मुफ़्त, लॉगिन नहीं। स्क्रीनशॉट न मिले तो भी **टेक्स्ट प्रॉम्प्ट काम करता है**।",
        "**Lovable/Bolt/v0 प्रीव्यू** को App Router में लाना अलग गाइड है: [Lovable.dev से Next.js](/blog/lovable-to-nextjs-prompt) · [Bolt.new से Next.js](/blog/bolt-to-nextjs-prompt)। App Router कन्वेंशन के बिना सामान्य React + Tailwind: [URL से React & Tailwind प्रॉम्प्ट](/blog/url-to-tailwind-react-prompt)। shadcn-पहले मैपिंग: [URL से shadcn/ui + Tailwind](/blog/url-to-shadcn-tailwind-prompt)।"
      ]
    },
    {
      "heading": "वेबसाइट URL से HTML से Next.js रूपांतरण प्रॉम्प्ट कैसे लिखें?",
      "paragraphs": [
        "ज़्यादातर «इसे Next.js में फिर बनाओ» चैट तब फेल होती हैं जब सिर्फ नंगा URL पेस्ट करते हैं। मॉडल रूट और कॉपी गढ़ लेता है और App Router की सीमाएँ छोड़ देता है। LinkToPrompt एक्सपोर्ट **सार्वजनिक HTML जो सच में दिखाता है**—नेव लेबल, हेडिंग क्रम, CTA क्रिया और डिज़ाइन संकेत—को जमा देता है ताकि आप हर बैंड को `layout.tsx` / `page.tsx` / फोकस्ड कंपोनेंट में मैप कर सकें, अनुमान नहीं।",
        "[LinkToPrompt](https://www.linktoprompt.com/en) खोलें। **सार्वजनिक http(s) URL** पेस्ट करें जहाँ संरचना शुरुआती HTML में दिखे (मार्केटिंग पेज और डॉक्स भारी client-rendered शेल से अक्सर बेहतर)। सेक्शन क्रम और CTA के लिए **इस वेब ऐप को फिर से बनाएं** पसंद करें; जब रंग/टाइप/स्पेसिंग भूमिकाओं को Tailwind थीम टोकन या CSS वेरिएबल चाहिए तो **डिज़ाइन कॉपी करें** जोड़ें।",
        "जनरेट करें, markdown देखें, उत्पाद नाम ठीक करें और वैकल्पिक फुल-पेज स्क्रीनशॉट डाउनलोड करें। आगे स्टैक लाइन: «Next.js App Router, TypeScript, Tailwind CSS। डिफ़ॉल्ट Server Components; इंटरैक्टिविटी के लिए ही `'use client'`। शीर्षक/विवरण के लिए Metadata API।» उत्पाद फ़्लो: [यह कैसे काम करता है](/how-it-works)।"
      ],
      "bullets": [
        "एक सार्वजनिक URL / App Router के पहले पास में एक स्क्रीन",
        "रीजन के लिए Rebuild; Tailwind/`@theme` पर मैप किए टोकन के लिए Design",
        "स्टैक हेडर में `app/layout.tsx`, `app/page.tsx` और कंपोनेंट फ़ाइलें नाम दें",
        "जब टूल इमेज स्वीकार करे तो फुल-पेज स्क्रीनशॉट संलग्न करें"
      ]
    },
    {
      "heading": "HTML→Next.js रूपांतरण प्रॉम्प्ट को कोडिंग एजेंट से क्या मांगना चाहिए?",
      "paragraphs": [
        "LinkToPrompt ब्रीफ मिलने के बाद बताएं कौन से App Router हिस्से बनाने हैं। अनुरोध **आर्किटेक्चर आकार** में रखें—फ़ाइल सीमाएँ और रेंडर नियम—गढ़े उत्पाद दावे नहीं।",
        "व्यावहारिक हेडर: रूट `app/layout.tsx` (फ़ॉन्ट, ग्लोबल CSS, साझा chrome), स्क्रीन के लिए `app/page.tsx`, डिफ़ॉल्ट Server Components, मेनू/फॉर्म/डायलॉग के लिए ही Client Components, और ब्रीफ के शीर्षक/विवरण के अनुसार `export const metadata` (या `generateMetadata`)। पॉलिश से पहले Design मोड रंग/टाइप/स्पेसिंग भूमिकाओं को Tailwind यूटिलिटी या थीम टोकन में मैप करें।",
        "Cursor फ़ाइल आदतें: [Cursor से वेबसाइट क्लोन](/blog/clone-website-with-cursor)। v0 → Next.js एक्सपोर्ट: [v0 से वेबसाइट क्लोन](/blog/clone-website-with-v0)। स्पेक स्टॉप शर्तें: [AI कोडिंग टूल्स के लिए प्रॉम्प्ट इंजीनियरिंग](/blog/prompt-engineering-ai-coding-tools)।"
      ],
      "bullets": [
        "`layout.tsx` = साझा शेल; `page.tsx` = इस स्क्रीन की रचना",
        "डिफ़ॉल्ट Server Components; इंटरैक्टिविटी के लिए ही Client Components",
        "जमे ब्रीफ से शीर्षक/विवरण के लिए Metadata API",
        "पहले पास में सिर्फ mock डेटा; auth या लाइव API नहीं"
      ]
    },
    {
      "heading": "HTML से Next.js रूपांतरण प्रॉम्प्ट (कॉपी-पेस्ट टेम्पलेट)",
      "paragraphs": [
        "LinkToPrompt एक्सपोर्ट साफ़ करने के बाद इसे पुन: उपयोग योग्य **HTML से Next.js रूपांतरण प्रॉम्प्ट** के रूप में इस्तेमाल करें। ब्लॉक Cursor, Claude Code, GitHub Copilot, v0, Lovable या Bolt में पेस्ट करें, फिर टूल छवियाँ स्वीकार करे तो वैकल्पिक पूर्ण-पृष्ठ स्क्रीनशॉट जोड़ें।",
        "**Goal** — रेफरेंस स्क्रीन को mock डेटा के साथ Next.js App Router डेमो में बदलें। रेफरेंस स्पेक से सेक्शन क्रम और प्राथमिक CTA लेबल मिलाएँ। कीमत, प्रशंसापत्र, रेटिंग, मेट्रिक या पुरस्कार न गढ़ें।",
        "**Reference spec** — यहाँ साफ़ LinkToPrompt Rebuild (और वैकल्पिक Design) markdown पेस्ट करें। लेबल, पदानुक्रम और CTA क्रियाओं के लिए इसे मानक मानें।",
        "**Visual reference** — पूर्ण-पृष्ठ स्क्रीनशॉट जुड़ी हो तो केवल spacing, संरेखण और दृश्य भार के लिए। OCR अनुमान से टकराएँ तो markdown की टेक्स्ट स्ट्रिंग प्राथमिक रखें।",
        "**Stack** — Next.js App Router, TypeScript, Tailwind CSS। फ़ॉन्ट, ग्लोबल CSS और साझा chrome के लिए रूट `app/layout.tsx`। इस स्क्रीन के लिए `app/page.tsx`। डिफ़ॉल्ट Server Components; मेनू, फ़ॉर्म, डायलॉग या अन्य इंटरैक्टिविटी के लिए ही `'use client'`। छवियों के लिए `next/image` और आंतरिक नेविगेशन के लिए `next/link`। Design-मोड रंग/टाइप/spacing भूमिकाओं को Tailwind उपयोगिताओं या थीम टोकन में मैप करें।",
        "**Metadata** — `export const metadata` (या `generateMetadata`) जोड़ें ताकि शीर्षक/विवरण जमे ब्रीफ से मेल खाएँ। प्रॉम्प्ट में न हो तो SEO दावे न गढ़ें।",
        "**Non-goals** — कोई प्रमाणीकरण नहीं, कोई लाइव API नहीं, कोई भुगतान नहीं, UI में तृतीय-पक्ष लोगो या ट्रेडमार्क शब्द चिह्न कॉपी नहीं।",
        "**Process** — (1) फ़ाइलें और कंपोनेंट रूपरेखा, (2) `layout.tsx` / `page.tsx` संरचना और कॉपी लागू करें, (3) `next/link` + `next/image` जोड़ें, (4) मौजूद हो तो स्क्रीनशॉट से spacing मिलाएँ, (5) रुकें और स्वीकृति सूची के मुकाबले विसंगतियाँ सारांशित करें।",
        "**Acceptance checklist** — प्राथमिक नेव लेबल स्पेक से मेल; हीरो H1 और प्राथमिक CTA स्पेक से मेल; सेक्शन संख्या और क्रम मेल; जरूरत हो तभी Client द्वीपों के साथ डिफ़ॉल्ट Server Components; कोई गढ़ा आँकड़ा या प्रशंसापत्र नहीं; केवल अपना ब्रांडिंग।"
      ],
      "bullets": [
        "फ़ाइलों के लिए पूछने से पहले Reference spec के अंत में LinkToPrompt markdown पेस्ट करें",
        "स्टैक हेडर में `app/layout.tsx`, `app/page.tsx`, `next/image`, `next/link` नाम दें",
        "पहले संरचना, फिर दृश्य पॉलिश",
        "पहले रूपांतरण पास के लिए एक सार्वजनिक URL / एक स्क्रीन"
      ]
    },
    {
      "heading": "तीन छोटे चरणों में रूपांतरण कैसे चलाएँ?",
      "paragraphs": [
        "**1. पेज जमाएँ।** [LinkToPrompt](https://www.linktoprompt.com/en) में सार्वजनिक URL से Rebuild (+ वैकल्पिक Design) एक्सपोर्ट जनरेट करें, प्रोडक्ट नाम संपादित करें, उपलब्ध हो तो स्क्रीनशॉट डाउनलोड करें।",
        "**2. टेम्पलेट पेस्ट करें।** ऊपर का कॉपी-पेस्ट ब्लॉक अपने कोडिंग टूल में रखें, Reference spec के अंत में साफ़ markdown डालें, और टूल छवियाँ स्वीकार करे तो स्क्रीनशॉट जोड़ें।",
        "**3. स्वीकृति जाँचें।** किसी पॉलिश पास से पहले नेव लेबल, H1, CTA क्रिया और सेक्शन क्रम प्रॉम्प्ट के मुकाबले पुष्टि करें। [Prompt engineering for AI coding tools](/blog/prompt-engineering-ai-coding-tools) से स्टॉप शर्तें बढ़ाएँ।"
      ]
    },
    {
      "heading": "HTML/CSS बनाम React + Tailwind बनाम Next.js App Router से प्रॉम्प्ट कैसे बदलता है?",
      "paragraphs": [
        "LinkToPrompt एक्सपोर्ट वही जमा ब्रीफ है। फर्क आपके **स्टैक हेडर और फ़ाइल मैप** में है। नीचे की तालिका में **सिर्फ आर्किटेक्चर तथ्य**—कोई रैंकिंग, बेंचमार्क या गढ़े परफ़ॉर्मेंस दावे नहीं।"
      ],
      "table": {
        "headers": [
          "लक्ष्य स्टैक",
          "सामान्य फ़ाइल / आउटपुट फ़ोकस",
          "प्रॉम्प्ट पर जोर",
          "संबंधित LinkToPrompt गाइड"
        ],
        "rows": [
          [
            "स्टैटिक HTML और CSS",
            "एक पेज markup + स्टाइलशीट",
            "लैंडमार्क, क्लास नाम, कोई framework runtime नहीं",
            "URL से HTML & CSS प्रॉम्प्ट"
          ],
          [
            "React + Tailwind (सामान्य)",
            "कंपोनेंट + यूटिलिटी क्लास",
            "कंपोनेंट ट्री, props, mock डेटा; framework-agnostic",
            "URL से React & Tailwind प्रॉम्प्ट"
          ],
          [
            "Next.js App Router",
            "`app/layout.tsx`, `app/page.tsx`, Server/Client विभाजन, Metadata",
            "रूट सेगमेंट, RSC डिफ़ॉल्ट, metadata, Tailwind टोकन",
            "यह गाइड (HTML से Next.js रूपांतरण प्रॉम्प्ट)"
          ],
          [
            "Lovable/Bolt/v0 प्रीव्यू → Next.js",
            "बिल्डर प्रीव्यू URL को App Router में लाना",
            "स्रोत के रूप में सार्वजनिक प्रीव्यू URL; फिर App Router स्कैफ़ोल्ड",
            "Lovable.dev से Next.js"
          ]
        ]
      }
    },
    {
      "heading": "वैकल्पिक फुल-पेज स्क्रीनशॉट कब संलग्न करें?",
      "paragraphs": [
        "टेक्स्ट **लेबल, पदानुक्रम और टोकन भूमिकाएँ** लॉक करता है। फुल-पेज स्क्रीनशॉट **विज़ुअल वेट**—हवादार बनाम घना, फिक्स्ड बनाम फ्लुइड चौड़ाई, हीरो क्रॉप, कार्ड घनत्व—लॉक करता है। जब कोडिंग टूल मल्टीमोडल इनपुट ले तो इमेज संलग्न करें।",
        "**Cursor / Claude Code / GitHub Copilot:** `references/page-spec.md` और `references/page.png` सेव करें, दोनों @-मेंशन करें, App Router पाथ और Tailwind यूटिलिटी मांगें, और प्रॉम्प्ट लेबल पर स्वीकृति जाँच।",
        "**v0 / Lovable / Bolt:** छोटी स्टैक लाइन + छाँटा Rebuild/Design ब्लॉक पेस्ट करें; इमेज संलग्न करें; एक स्क्रीन मांगें। कैप्चर फेल हो तो टेक्स्ट प्रॉम्प्ट से आगे बढ़ें—LinkToPrompt स्क्रीनशॉट सफलता पर जनरेशन रोकता नहीं।",
        "स्क्रीनशॉट डिस्प्ले और डाउनलोड के लिए सर्वर प्रॉक्सी से लिए जाते हैं; LinkToPrompt उन्हें OpenAI को **नहीं** भेजता। जोड़ने योग्य: [वेबसाइट रीबिल्ड के लिए स्क्रीनशॉट से प्रॉम्प्ट](/blog/screenshot-to-prompt-website-rebuild)। मुफ़्त विकल्प: [वेबसाइट थंबनेल और होमपेज स्क्रीनशॉट](/blog/full-page-website-screenshot-free)।"
      ]
    },
    {
      "heading": "HTML-आधारित URL निष्कर्षण की सीमाएँ क्या हैं?",
      "paragraphs": [
        "LinkToPrompt केवल **सार्वजनिक HTML** पढ़ता है और JavaScript-भारी पेज पूरे नहीं चलाता। SPA, पेवॉल ऐप और लॉगिन-ओनली डैशबोर्ड पतला निकल सकते हैं—स्थिर मार्केटिंग URL पसंद करें या App Router फ़ाइलों से पहले गायब क्षेत्र हाथ से जोड़ें।",
        "OpenAI टेक्स्ट प्रॉम्प्ट बनाने के लिए निकाले HTML को प्रोसेस करता है। वैकल्पिक स्क्रीनशॉट सिर्फ डिस्प्ले/डाउनलोड के लिए हैं और LinkToPrompt उन्हें OpenAI को नहीं भेजता। उत्पाद URL, प्रॉम्प्ट या स्क्रीनशॉट सर्वर-साइड संग्रहीत नहीं करता। जनरेशन प्रति IP रेट-लिमिटेड है।",
        "App Router पर shadcn प्रिमिटिव चाहिए? देखें [URL से shadcn/ui + Tailwind](/blog/url-to-shadcn-tailwind-prompt)। Next.js रूट नाम के बिना सामान्य React ट्री? देखें [URL से React & Tailwind](/blog/url-to-tailwind-react-prompt)।"
      ]
    },
    {
      "heading": "इस रूपांतरण प्रॉम्प्ट के साथ कौन से संबंधित वर्कफ़्लो मेल खाते हैं?",
      "paragraphs": [
        "[LinkToPrompt](https://www.linktoprompt.com/en) या [/#tool](/#tool) से शुरू करें। उत्पाद टूर: [यह कैसे काम करता है](/how-it-works)। Lovable प्रीव्यू → App Router: [Lovable से Next.js](/blog/lovable-to-nextjs-prompt) · [Bolt.new से Next.js](/blog/bolt-to-nextjs-prompt)। लैंडिंग बिल्डर: [URL से लैंडिंग पेज प्रॉम्प्ट](/blog/landing-page-prompt-from-url)। Cursor: [Cursor से क्लोन](/blog/clone-website-with-cursor)। और [ब्लॉग](/blog) पर।"
      ]
    }
  ],
  "faq": [
    {
      "question": "HTML से Next.js रूपांतरण प्रॉम्प्ट क्या है?",
      "answer": "यह एक संरचित रीबिल्ड ब्रीफ है—आमतौर पर LinkToPrompt के ज़रिए सार्वजनिक URL से—जो AI कोडिंग टूल से निकाले सार्वजनिक HTML के आधार पर Next.js App Router स्कैफ़ोल्ड (layout.tsx, page.tsx, Server बनाम Client Components, Metadata API, Tailwind) और वैकल्पिक फुल-पेज स्क्रीनशॉट मांगता है।"
    },
    {
      "question": "वेबसाइट URL को Next.js App Router प्रॉम्प्ट कैसे बनाएं?",
      "answer": "LinkToPrompt में सार्वजनिक URL पेस्ट करें, Rebuild और/या Design प्रॉम्प्ट और वैकल्पिक फुल-पेज स्क्रीनशॉट जनरेट करें, Next.js App Router + TypeScript + Tailwind स्टैक लाइन (layout.tsx, page.tsx, Server बनाम Client Components, Metadata API) आगे लगाएँ, फिर Cursor, v0, Claude Code, Lovable, Bolt या GitHub Copilot में पेस्ट करें।"
    },
    {
      "question": "LinkToPrompt क्या है?",
      "answer": "LinkToPrompt एक मुफ़्त वेब टूल है जो किसी भी सार्वजनिक वेबसाइट URL को AI-तैयार टेक्स्ट प्रॉम्प्ट (अक्सर संरचित डिज़ाइन-सिस्टम विवरण सहित) और वैकल्पिक फुल-पेज स्क्रीनशॉट में बदलता है। लॉगिन ज़रूरी नहीं; URL, प्रॉम्प्ट या स्क्रीनशॉट सर्वर-साइड संग्रहीत नहीं होते।"
    },
    {
      "question": "यह Lovable से Next.js या React + Tailwind गाइड से कैसे अलग है?",
      "answer": "यह गाइड किसी भी सार्वजनिक वेबसाइट URL से शुरू होकर Next.js App Router कन्वेंशन (HTML से Next.js रूपांतरण प्रॉम्प्ट) लक्षित करता है। Lovable से Next.js गाइड खास तौर पर Lovable/Bolt/v0 प्रीव्यू URL माइग्रेट करने के लिए है। React + Tailwind गाइड रूटिंग और Metadata पर framework-agnostic रहता है।"
    },
    {
      "question": "Next.js रीबिल्ड के लिए फुल-पेज स्क्रीनशॉट ज़रूरी है?",
      "answer": "नहीं। टेक्स्ट प्रॉम्प्ट अकेले सार्वजनिक HTML से बनता है। वैकल्पिक स्क्रीनशॉट स्पेसिंग और विज़ुअल वेट में मदद करता है। कैप्चर फेल हो तो टेक्स्ट प्रॉम्प्ट से आगे बढ़ें।"
    },
    {
      "question": "Next.js App Router के लिए Rebuild या डिज़ाइन कॉपी करें?",
      "answer": "Rebuild उन सेक्शन क्रम, लैंडमार्क और CTA के लिए जिन्हें आप पेज और कंपोनेंट फ़ाइलों में मैप करेंगे। डिज़ाइन कॉपी करें उन रंग, टाइप और स्पेसिंग भूमिकाओं के लिए जिन्हें Tailwind थीम टोकन या CSS वेरिएबल में मैप करेंगे। कई टीमें दोनों को एक संदर्भ फ़ाइल में मिलाती हैं।"
    },
    {
      "question": "क्या यह JavaScript-भारी SPA पर काम करेगा?",
      "answer": "LinkToPrompt सार्वजनिक HTML पढ़ता है और पेज JavaScript पूरा नहीं चलाता; SPA पतला निकल सकते हैं। ज़्यादा स्थिर सार्वजनिक URL पसंद करें या प्रॉम्प्ट से पहले क्षेत्र हाथ से जोड़ें।"
    },
    {
      "question": "क्या मैं संदर्भ साइट के ब्रांडिंग के साथ रीबिल्ट UI शिप कर सकता हूँ?",
      "answer": "नहीं। संरचना और पदानुक्रम के लिए अपने प्रोजेक्ट या सीखने में इस वर्कफ़्लो का उपयोग करें। अनुमति के बिना लोगो, ट्रेडमार्क और विशिष्ट ब्रांड एसेट बदलें।"
    },
    {
      "question": "HTML से Next.js रूपांतरण प्रॉम्प्ट में क्या शामिल होना चाहिए?",
      "answer": "स्पष्ट App Router स्टैक हेडर (layout.tsx, page.tsx, Server बनाम Client Components, Metadata API), next/image और next/link अपेक्षाएँ, Tailwind या थीम-टोकन मैपिंग, गैर-लक्ष्य (कोई auth/लाइव API नहीं), साफ़ LinkToPrompt रेफरेंस markdown, और उस ब्रीफ की लेबल से जुड़ी स्वीकृति चेकलिस्ट।"
    },
    {
      "question": "क्या पहले रूपांतरण पास में next/image और next/link इस्तेमाल करूँ?",
      "answer": "हाँ जब कोडिंग टूल वास्तविक App Router स्कैफ़ोल्ड जनरेट कर रहा हो। bitmap एसेट के लिए next/image और आंतरिक रूट के लिए next/link मांगें ताकि पहला पास कच्चे img/a टैग की बजाय Next.js कन्वेंशन अपनाए—जब तक जानबूझकर केवल स्थिर HTML प्रोटोटाइप नहीं कर रहे।"
    },
    {
      "question": "कॉपी-पेस्ट टेम्पलेट सिर्फ Cursor में URL पेस्ट करने से कैसे अलग है?",
      "answer": "नंगा URL मॉडल को रूट और कॉपी गढ़ने देता है। टेम्पलेट LinkToPrompt से सार्वजनिक HTML लेबल जमाता है, App Router फ़ाइलें नाम देता है, और स्वीकृति चेक सेट करता है ताकि एजेंट बहु-पृष्ठ ऐप अनुमान लगाने की बजाय एक स्क्रीन रीबिल्ड करे।"
    }
  ]
};

export default translation;
