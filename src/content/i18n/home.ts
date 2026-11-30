import type { Lang } from "@/lib/i18n";
import * as en from "@/content/home";

/**
 * Home page text in English (from src/content/home.ts), Marathi and Hindi.
 * Translations say exactly what the English says: no extra claims.
 */
type HomeText = {
  hero: Omit<typeof en.hero, "image"> & { askQuestion: string; imageAlt: string };
  stats: typeof en.stats;
  inside: typeof en.inside;
  faq: typeof en.faq & { allQuestions: string };
  promise: typeof en.promise;
  ritual: typeof en.ritual;
  orderCta: typeof en.orderCta & { waitlist: string };
  reviews: { eyebrow: string; title: string };
  meta: { title: string; description: string };
};

const english: HomeText = {
  hero: { ...en.hero, askQuestion: "Ask a question", imageAlt: en.hero.image.alt },
  stats: en.stats,
  inside: en.inside,
  faq: { ...en.faq, allQuestions: "All questions" },
  promise: en.promise,
  ritual: en.ritual,
  orderCta: { ...en.orderCta, waitlist: "Launching soon · Be the first to know" },
  reviews: { eyebrow: "From our customers", title: "In their words." },
  meta: {
    title: "Matrutva Wellness | Pure Spirulina Capsules, Nothing Else",
    description: "Matrutva Wellness Spirulina Capsules: 100% spirulina, no fillers, two capsules a day. Nourishment with a mother's care.",
  },
};

const marathi: HomeText = {
  hero: {
    eyebrow: "आईच्या मायेने पोषण",
    title: ["शुद्ध वनस्पती", "ऊर्जा."],
    titleAccent: "बाकी काहीच नाही.",
    description: "स्कूप नाही. शेकर नाही. फिलर्स नाहीत. स्पिरुलिनाचे जिवंत सत्त्व, रोजच्या नेमक्या कॅप्सूलमध्ये.",
    primaryCta: { label: "स्पिरुलिना खरेदी करा", href: "/shop/spirulina-capsules" },
    secondaryCta: { label: "WhatsApp वर विचारा" },
    askQuestion: "प्रश्न विचारा",
    imageAlt: "मातृत्व वेलनेस स्पिरुलिना कॅप्सूल, गडद हिरव्या लेबलची पांढरी बाटली, नैसर्गिक दगडाशेजारी",
  },
  stats: [
    { value: "1", label: "घटक: स्पिरुलिना" },
    { value: "60/120", label: "कॅप्सूल प्रति बाटली" },
    { value: "0", label: "कृत्रिम फिलर्स" },
    { value: "2", label: "दिवसाला, बस इतकेच" },
  ],
  inside: {
    eyebrow: "आत काय आहे",
    title: "एकच घटक. लेबल वाचा.",
    description: "आमच्या पॅकवरील सर्व माहिती, सोप्या शब्दांत. काहीही लपवलेले नाही, काहीही मिसळलेले नाही.",
  },
  faq: { eyebrow: "प्रश्न", title: "जाणून घ्या.", allQuestions: "सर्व प्रश्न (इंग्रजीत)" },
  promise: {
    ...en.promise,
    eyebrow: "मातृत्व वचन",
    highlight: "मातृत्व",
    text: " म्हणजे आईची माया — कोणतीही तडजोड न करता दिलेले पोषण. संपूर्ण अन्न, हळुवार वाळवलेले, प्रामाणिकपणे मिळवलेले. हीच आमची संपूर्ण कृती.",
    footer: "नैसर्गिक आरोग्य · विचारपूर्वक जीवन",
  },
  ritual: {
    eyebrow: "रोजचा सुचवलेला वापर",
    title: "छोटी सवय. मोठा प्रवास.",
    steps: [
      { title: "रोज 2 घ्या", text: "पाण्यासोबत, किंवा आरोग्य तज्ज्ञांच्या सल्ल्यानुसार." },
      { title: "नियमित राहा", text: "जिवंत पोषण आठवड्यांमध्ये शांतपणे साठत जाते." },
      { title: "थंड जागी ठेवा", text: "उन्हापासून दूर. झाकण घट्ट बंद ठेवा." },
    ],
  },
  orderCta: {
    title: "नैसर्गिकरीत्या तुमचे.",
    description: "तुम्ही काय शोधत आहात ते आम्हाला सांगा. आम्ही चॅटमध्येच निवड आणि ऑर्डर करण्यास मदत करू.",
    cta: "स्पिरुलिना खरेदी करा",
    waitlist: "लवकरच सुरू · सर्वात आधी जाणून घ्या",
  },
  reviews: { eyebrow: "आमच्या ग्राहकांकडून", title: "त्यांच्या शब्दांत." },
  meta: {
    title: "मातृत्व वेलनेस | शुद्ध स्पिरुलिना कॅप्सूल, बाकी काहीच नाही",
    description: "मातृत्व वेलनेस स्पिरुलिना कॅप्सूल: 100% स्पिरुलिना, फिलर्स नाहीत, दिवसाला दोन कॅप्सूल. आईच्या मायेने पोषण.",
  },
};

const hindi: HomeText = {
  hero: {
    eyebrow: "माँ की ममता जैसा पोषण",
    title: ["शुद्ध वनस्पति", "ऊर्जा."],
    titleAccent: "और कुछ नहीं.",
    description: "न स्कूप. न शेकर. न फिलर्स. स्पिरुलिना का जीवंत सार, रोज़ के एक सटीक कैप्सूल में.",
    primaryCta: { label: "स्पिरुलिना खरीदें", href: "/shop/spirulina-capsules" },
    secondaryCta: { label: "WhatsApp पर पूछें" },
    askQuestion: "सवाल पूछें",
    imageAlt: "मातृत्व वेलनेस स्पिरुलिना कैप्सूल, गहरे हरे लेबल वाली सफ़ेद बोतल, प्राकृतिक पत्थर के पास",
  },
  stats: [
    { value: "1", label: "घटक: स्पिरुलिना" },
    { value: "60/120", label: "कैप्सूल प्रति बोतल" },
    { value: "0", label: "कृत्रिम फिलर्स" },
    { value: "2", label: "दिन में, बस इतना ही" },
  ],
  inside: {
    eyebrow: "अंदर क्या है",
    title: "एक ही घटक. लेबल पढ़ें.",
    description: "हमारे पैक की हर जानकारी, आसान शब्दों में. कुछ छिपा नहीं, कुछ मिलाया नहीं.",
  },
  faq: { eyebrow: "सवाल", title: "जानने योग्य बातें.", allQuestions: "सभी सवाल (अंग्रेज़ी में)" },
  promise: {
    ...en.promise,
    eyebrow: "मातृत्व का वादा",
    highlight: "मातृत्व",
    text: " का अर्थ है माँ की ममता — बिना किसी समझौते के दिया गया पोषण. संपूर्ण आहार, धीरे से सुखाया गया, ईमानदारी से प्राप्त किया गया. यही हमारी पूरी विधि है.",
    footer: "प्राकृतिक स्वास्थ्य · सोच-समझकर जीवन",
  },
  ritual: {
    eyebrow: "रोज़ाना सुझाया गया उपयोग",
    title: "छोटी आदत. लंबा सफ़र.",
    steps: [
      { title: "रोज़ 2 लें", text: "पानी के साथ, या स्वास्थ्य विशेषज्ञ की सलाह के अनुसार." },
      { title: "नियमित रहें", text: "जीवंत पोषण हफ़्तों में धीरे-धीरे जुड़ता है." },
      { title: "ठंडी जगह रखें", text: "धूप से दूर. ढक्कन कसकर बंद रखें." },
    ],
  },
  orderCta: {
    title: "स्वाभाविक रूप से आपका.",
    description: "बताइए आप क्या ढूँढ रहे हैं. हम चैट में ही चुनने और ऑर्डर करने में मदद करेंगे.",
    cta: "स्पिरुलिना खरीदें",
    waitlist: "जल्द आ रहा है · सबसे पहले जानें",
  },
  reviews: { eyebrow: "हमारे ग्राहकों से", title: "उनके शब्दों में." },
  meta: {
    title: "मातृत्व वेलनेस | शुद्ध स्पिरुलिना कैप्सूल, और कुछ नहीं",
    description: "मातृत्व वेलनेस स्पिरुलिना कैप्सूल: 100% स्पिरुलिना, कोई फिलर नहीं, दिन में दो कैप्सूल. माँ की ममता जैसा पोषण.",
  },
};

export const homeText: Record<Lang, HomeText> = { en: english, mr: marathi, hi: hindi };
