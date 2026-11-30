import type { Lang } from "@/lib/i18n";
import type { Product } from "@/types/product";

/**
 * Marathi and Hindi text for product pages, by product slug. Price, photos and stock always come from
 * /admin (or src/data/products.ts); only the words are swapped here. If you change a product's English
 * text in /admin, update its translation here too. A product without a translation shows in English.
 */
type ProductText = Pick<Product, "name" | "description" | "shortDescription" | "quantity"> &
  Partial<Pick<Product, "eyebrow" | "headline" | "facts" | "label" | "faq">>;

const text: Record<Exclude<Lang, "en">, Record<string, ProductText>> = {
  mr: {
    "spirulina-capsules": {
      name: "स्पिरुलिना कॅप्सूल",
      eyebrow: "राइज · स्पिरुलिना",
      headline: "जिवंत निळा-हिरवा. बाकी काहीच नाही.",
      shortDescription: "रोजच्या वापरासाठी सोप्या कॅप्सूलमध्ये शुद्ध स्पिरुलिना.",
      description: "शुद्ध स्पिरुलिना, निळी-हिरवी सूक्ष्म शैवाल, पाण्यासोबत घेता येतील अशा सोप्या कॅप्सूलमध्ये.",
      quantity: "60 / 120 कॅप्सूल",
      facts: [
        { value: "1", label: "घटक" },
        { value: "2", label: "कॅप्सूल दिवसाला" },
        { value: "0", label: "फिलर्स" },
      ],
      label: {
        usage: "रोज 2 कॅप्सूल पाण्यासोबत घ्या, किंवा आरोग्य तज्ज्ञांच्या सल्ल्यानुसार.",
        ingredients: "स्पिरुलिना (100%)",
        nutritionTitle: "पोषण माहिती, प्रति सर्व्हिंग (अंदाजे)",
        nutrition: [
          { label: "ऊर्जा", value: "10 kcal" },
          { label: "प्रथिने", value: "2 g" },
          { label: "कर्बोदके", value: "0.5 g" },
          { label: "स्निग्ध पदार्थ", value: "0.2 g" },
        ],
        storage: "थंड, कोरड्या जागी ठेवा. घट्ट बंद ठेवा.",
        warnings: ["औषधी वापरासाठी नाही.", "मुलांच्या आवाक्याबाहेर ठेवा.", "गर्भवती किंवा स्तनदा असल्यास डॉक्टरांचा सल्ला घ्या."],
      },
      faq: [
        { q: "कॅप्सूलमध्ये काय आहे?", a: "एकच घटक: स्पिरुलिना (100%), कॅप्सूलमध्ये." },
        { q: "किती घ्याव्यात?", a: "रोज 2 कॅप्सूल पाण्यासोबत घ्या, किंवा आरोग्य तज्ज्ञांच्या सल्ल्यानुसार." },
        { q: "हे औषध आहे का?", a: "नाही. स्पिरुलिना हे अन्न पूरक (फूड सप्लिमेंट) आहे आणि औषधी वापरासाठी नाही. ते वैविध्यपूर्ण आहाराचा पर्याय नाही." },
        {
          q: "गर्भवती असताना किंवा स्तनपान करत असताना घेऊ शकते का?",
          a: "गर्भवती किंवा स्तनदा असल्यास, किंवा कोणतेही औषध घेत असल्यास, कृपया आधी डॉक्टरांचा सल्ला घ्या.",
        },
        { q: "कसे साठवावे?", a: "थंड, कोरड्या जागी, घट्ट बंद करून आणि मुलांच्या आवाक्याबाहेर." },
      ],
    },
  },
  hi: {
    "spirulina-capsules": {
      name: "स्पिरुलिना कैप्सूल",
      eyebrow: "राइज़ · स्पिरुलिना",
      headline: "जीवंत नीला-हरा. और कुछ नहीं.",
      shortDescription: "रोज़ाना के लिए आसान कैप्सूल में शुद्ध स्पिरुलिना.",
      description: "शुद्ध स्पिरुलिना, नीला-हरा सूक्ष्म शैवाल, आसान कैप्सूल में जिन्हें आप पानी के साथ ले सकते हैं.",
      quantity: "60 / 120 कैप्सूल",
      facts: [
        { value: "1", label: "घटक" },
        { value: "2", label: "कैप्सूल रोज़" },
        { value: "0", label: "फिलर्स" },
      ],
      label: {
        usage: "रोज़ 2 कैप्सूल पानी के साथ लें, या स्वास्थ्य विशेषज्ञ की सलाह के अनुसार.",
        ingredients: "स्पिरुलिना (100%)",
        nutritionTitle: "पोषण जानकारी, प्रति सर्विंग (लगभग)",
        nutrition: [
          { label: "ऊर्जा", value: "10 kcal" },
          { label: "प्रोटीन", value: "2 g" },
          { label: "कार्बोहाइड्रेट", value: "0.5 g" },
          { label: "वसा", value: "0.2 g" },
        ],
        storage: "ठंडी, सूखी जगह पर रखें. कसकर बंद रखें.",
        warnings: ["औषधीय उपयोग के लिए नहीं.", "बच्चों की पहुँच से दूर रखें.", "गर्भावस्था या स्तनपान के दौरान डॉक्टर से सलाह लें."],
      },
      faq: [
        { q: "कैप्सूल में क्या है?", a: "एक ही घटक: स्पिरुलिना (100%), कैप्सूल में." },
        { q: "कितने लेने चाहिए?", a: "रोज़ 2 कैप्सूल पानी के साथ लें, या स्वास्थ्य विशेषज्ञ की सलाह के अनुसार." },
        { q: "क्या यह दवा है?", a: "नहीं. स्पिरुलिना एक फ़ूड सप्लीमेंट है और औषधीय उपयोग के लिए नहीं है. यह विविध आहार का विकल्प नहीं है." },
        {
          q: "क्या गर्भावस्था या स्तनपान के दौरान इसे ले सकते हैं?",
          a: "यदि आप गर्भवती हैं या स्तनपान करा रही हैं, या कोई दवा लेते हैं, तो कृपया पहले डॉक्टर से सलाह लें.",
        },
        { q: "इसे कैसे रखें?", a: "ठंडी, सूखी जगह पर, कसकर बंद और बच्चों की पहुँच से दूर." },
      ],
    },
  },
};

/** The product with its words in the given language. Price, photos, stock and the rest stay as they are. */
export function localizeProduct<P extends Product>(product: P, lang: Lang): P {
  if (lang === "en") return product;
  const t = text[lang][product.slug];
  if (!t) return product;
  const images = product.images.map((img, i) => (i === 0 ? { ...img, alt: t.name } : img));
  return { ...product, ...t, images };
}
