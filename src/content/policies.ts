import type { StoreSettings } from "@/lib/settings";
import { siteConfig } from "@/lib/site";
import { formatPrice } from "@/lib/utils";

/**
 * POLICY PAGES: Privacy, Terms, Shipping, Returns & Refunds.
 * First drafts written for Matrutva Wellness. Have them reviewed (CA / lawyer) before you open for orders.
 * Contact details, shipping charges and cash on delivery come from /admin → Settings, so these pages
 * stay correct when you change them there.
 * Business name, Grievance Officer and the time limits are also set in /admin → Settings → Policies.
 */
export const policiesUpdated = "30 November 2026";

export type PolicySection = { heading: string; body: (string | string[])[] };

const name = (s: StoreSettings) => s.legalName || siteConfig.name;
const officer = (s: StoreSettings) => (s.grievanceOfficer ? `Grievance Officer: ${s.grievanceOfficer}. ` : "");
const hoursText = (h: number) => `${h} hour${h === 1 ? "" : "s"}`;

function contactLines(s: StoreSettings): string[] {
  return [
    `Email: ${s.email}`,
    s.phone ? `Phone: ${s.phone}` : "",
    s.whatsapp ? `WhatsApp: +${s.whatsapp}` : "",
    s.address ? `Address: ${s.address}` : "",
    s.hours ? `Hours: ${s.hours}` : "",
  ].filter(Boolean);
}

function shippingCharge(s: StoreSettings): string {
  if (s.shippingFee === null) return "Shipping charges, if any, are confirmed with you before your order is dispatched. You pay nothing you have not agreed to.";
  const base = s.shippingFee === 0 ? "Shipping is free on all orders." : `Shipping costs ${formatPrice(s.shippingFee)} per order.`;
  const free = s.shippingFee > 0 && s.freeShippingAbove ? ` Orders of ${formatPrice(s.freeShippingAbove)} or more ship free.` : "";
  return `${base}${free} The charge is shown in your cart and at checkout before you place the order.`;
}

export function privacyPolicy(s: StoreSettings): PolicySection[] {
  return [
    {
      heading: "Who we are",
      body: [
        `This website is run by ${name(s)} ("we", "us"). This policy explains what personal information we collect when you use matrutvawellness.com or order from us, why, and what you can ask us to do with it. It is written to follow India's Digital Personal Data Protection Act, 2023 and the Information Technology Act, 2000.`,
      ],
    },
    {
      heading: "What we collect",
      body: [
        "Only what we need to deliver your order and talk to you about it:",
        [
          "Your name, phone number and delivery address.",
          "Your email address, if you give it, to send your order confirmation.",
          "Your GSTIN, if you ask for a GST invoice, and any notes you add to the order.",
          "What you ordered, the amount and how you chose to pay.",
          "Messages you send us by email, phone or WhatsApp.",
        ],
        "We do not collect card or bank details on this website. We do not use advertising or tracking cookies, and we do not run analytics that identify you.",
      ],
    },
    {
      heading: "Information stored on your device",
      body: [
        "Your browser keeps your cart and the delivery details you last typed at checkout, so you don't lose them if you leave the page. This stays on your device and you can clear it at any time from your browser settings.",
      ],
    },
    {
      heading: "Why we use it",
      body: [
        [
          "To confirm, pack, ship and track your order, and to take payment.",
          "To answer your questions and handle returns or complaints.",
          "To keep records that the law requires, such as invoices and tax records.",
          "To tell you about our products, only if you have asked us to (for example with \"Notify me\"). You can ask us to stop at any time.",
        ],
        "We do not sell or rent your personal information to anyone.",
      ],
    },
    {
      heading: "Who we share it with",
      body: [
        "Only with services that help us run the shop, and only what each one needs:",
        [
          "Our database and website hosting providers, which store orders securely.",
          "Our email providers, to send order emails and reply to you.",
          "Courier partners, who receive your name, phone and address to deliver your parcel.",
          "Payment providers, if you pay online, who handle the payment under their own policies.",
          "Government authorities, when the law requires it.",
        ],
        "Some of these providers may store data on servers outside India. We choose providers that protect data with industry-standard security.",
      ],
    },
    {
      heading: "How long we keep it",
      body: [
        "We keep order records for as long as tax and accounting laws require (usually up to 8 years). Other information is deleted when it is no longer needed for the purpose you gave it for.",
      ],
    },
    {
      heading: "Your rights",
      body: [
        "You can ask us to show you the personal information we hold about you, correct it, or delete it (unless the law requires us to keep it, for example on invoices). You can also withdraw consent to marketing at any time. Write to us using the details below and we will reply within 30 days.",
      ],
    },
    {
      heading: "Children",
      body: ["Our website and products are meant for adults. We do not knowingly collect information from children under 18."],
    },
    {
      heading: "Changes and contact",
      body: [
        "If we change this policy, we will update the date at the top of this page.",
        `${officer(s)}For any privacy question or complaint, contact us:`,
        contactLines(s),
      ],
    },
  ];
}

export function termsAndConditions(s: StoreSettings): PolicySection[] {
  return [
    {
      heading: "About these terms",
      body: [
        `These terms apply when you use matrutvawellness.com or buy from ${name(s)}. By placing an order, you agree to them. Please also read our Privacy Policy, Shipping Policy and Returns & Refunds policy, which are part of these terms.`,
      ],
    },
    {
      heading: "Our products",
      body: [
        "Our products are food supplements. They are not medicines and are not intended to diagnose, treat, cure or prevent any disease. Please read the label before use and follow the directions on the pack.",
        "Consult a doctor before use if you are pregnant or breastfeeding, have a medical condition, or take any medication. Keep out of reach of children.",
        "Product photos are for illustration. The pack you receive may look slightly different, but its contents will match the label.",
      ],
    },
    {
      heading: "Prices and orders",
      body: [
        "Prices are in Indian Rupees (₹) and include applicable taxes unless stated otherwise. Shipping is shown separately.",
        "When you place an order, we send you an order number. Your order is accepted once we confirm it with you. We may decline or cancel an order, for example if a product is out of stock, the price shown was clearly wrong, or the delivery address cannot be served. If you have already paid, we refund you in full.",
        "We may limit the quantity of a product per order.",
      ],
    },
    {
      heading: "Payment",
      body: [
        s.cod
          ? "You can pay before dispatch (by UPI or bank transfer, using details we send you) or, where offered, by cash on delivery."
          : "You pay before dispatch, by UPI or bank transfer, using details we send you after confirming your order.",
        "If online payment is added to the website, it is processed by a secure payment provider. We never see or store your full card details.",
      ],
    },
    {
      heading: "Delivery, returns and refunds",
      body: ["Delivery is covered by our Shipping Policy, and returns, cancellations and refunds by our Returns & Refunds policy."],
    },
    {
      heading: "Using this website",
      body: [
        "Please don't misuse the website, for example by trying to break its security, place fake orders, or copy its content for commercial use.",
        `All text, photos, logos and designs on this website belong to ${name(s)} or are used with permission.`,
      ],
    },
    {
      heading: "Our responsibility",
      body: [
        "We take care to describe our products accurately. To the extent the law allows, our total responsibility for any claim about an order is limited to the amount you paid for it. Nothing in these terms limits your rights under the Consumer Protection Act, 2019.",
      ],
    },
    {
      heading: "Law and disputes",
      body: [
        "These terms are governed by the laws of India. If you have a complaint, please contact us first and we will try to resolve it quickly.",
        `${officer(s)}We acknowledge complaints within 48 hours and aim to resolve them within one month.`,
        contactLines(s),
      ],
    },
  ];
}

export function shippingPolicy(s: StoreSettings): PolicySection[] {
  return [
    {
      heading: "Where we deliver",
      body: ["We deliver to addresses across India that our courier partners serve. If we can't deliver to your pincode, we will tell you before dispatch and refund anything you have paid."],
    },
    {
      heading: "Shipping charges",
      body: [shippingCharge(s)],
    },
    {
      heading: "When your order ships",
      body: [
        "We confirm every order with you personally, by phone, WhatsApp or email. Once confirmed (and, for prepaid orders, once payment is received), we pack and dispatch it and tell you the expected delivery time for your pincode.",
        "Orders are not dispatched on Sundays and public holidays. Delivery times depend on the courier and your location.",
      ],
    },
    {
      heading: "Tracking your order",
      body: ["You can check your order's status any time on the Track your order page, using your order number and the phone number you ordered with. We add the courier tracking number there once your parcel is shipped."],
    },
    {
      heading: s.cod ? "Cash on delivery" : "Payment before dispatch",
      body: [
        s.cod
          ? "Where cash on delivery is offered, please keep the exact amount ready. Orders refused at the door without a valid reason may not be eligible for cash on delivery in future."
          : "Orders are dispatched after payment is received. We send the payment details when we confirm your order.",
      ],
    },
    {
      heading: "Delivery problems",
      body: [
        `Please check that the parcel is sealed and undamaged when you receive it. If it looks opened or damaged, you can refuse it, or accept it and tell us within ${hoursText(s.damageReportHours)} with photos. See our Returns & Refunds policy.`,
        "If a parcel is returned to us because the address was wrong or nobody was available after repeated attempts, we will contact you to arrange re-delivery. Extra shipping may apply.",
      ],
    },
    {
      heading: "Questions",
      body: ["Contact us and we'll help:", contactLines(s)],
    },
  ];
}

export function refundPolicy(s: StoreSettings): PolicySection[] {
  return [
    {
      heading: "Our promise",
      body: ["If something is wrong with your order, we will make it right. Because our products are food supplements, we cannot take back opened packs for hygiene and safety reasons, but we will always replace or refund an order that reaches you damaged, incorrect or incomplete."],
    },
    {
      heading: "Damaged, wrong or missing items",
      body: [
        `Tell us within ${hoursText(s.damageReportHours)} of delivery, with your order number and clear photos of the parcel, the product and its label (and a short video of opening the parcel, if you have one).`,
        "Once we've checked, we will send a free replacement or give you a full refund for the affected item, as you prefer. You don't need to send the product back unless we ask, and if we do, we arrange and pay for the pickup.",
      ],
    },
    {
      heading: "Returns of unopened products",
      body: [
        s.returnDays > 0
          ? `If you change your mind, you can return an unopened product in its original sealed condition within ${s.returnDays} day${s.returnDays === 1 ? "" : "s"} of delivery. Contact us first. Return shipping is paid by you unless the item was faulty, and we refund the product price once it reaches us in sealed condition.`
          : "Because our products are food supplements, we can't accept returns if you change your mind. Damaged, wrong or missing items are always replaced or refunded, as above.",
      ],
    },
    {
      heading: "What we can't accept",
      body: [
        [
          "Opened or used packs, unless the product was faulty or not as described.",
          "Products damaged after delivery or not stored as shown on the label.",
          "Requests made after the time limits above.",
        ],
      ],
    },
    {
      heading: "Cancelling an order",
      body: ["You can cancel any time before your order is dispatched, by contacting us with your order number, and we refund anything you have paid in full. Once shipped, it can be returned as above."],
    },
    {
      heading: "How refunds are paid",
      body: [
        `Approved refunds are paid to your original payment method, or to your bank account or UPI ID for cash on delivery and bank-transfer orders, within ${s.refundDays} working day${s.refundDays === 1 ? "" : "s"} of approval. Your bank may take a few more days to show it.`,
        "Shipping charges are refunded when the whole order is refunded because of our mistake.",
      ],
    },
    {
      heading: "Contact us",
      body: [`${officer(s)}To start a replacement, return or refund:`, contactLines(s)],
    },
  ];
}
