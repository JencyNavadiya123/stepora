import LegalPage from "../components/common/LegalPage";

const SECTIONS = [
  {
    id: "intro",
    title: "Introduction",
    body: [
      "At STEPORA, your privacy matters to us. This policy explains what information we collect when you browse or shop with us, how we use it, and the choices you have.",
      "By using the STEPORA website, you agree to the practices described below.",
    ],
  },
  {
    id: "collect",
    title: "Information we collect",
    body: [
      "We collect information you provide directly and information gathered automatically as you use the site, including:",
      { list: [
        "Contact and account details — name, email, phone and address.",
        "Order information — items purchased, sizes, payment status and delivery details.",
        "Usage data — pages viewed, device and browser type, and approximate location.",
      ] },
    ],
  },
  {
    id: "use",
    title: "How we use your information",
    body: [
      "We use your information to process orders, provide support, personalise your experience and improve our products and services.",
      { list: [
        "Fulfilling and delivering your orders.",
        "Sending order updates and, with your consent, marketing you can opt out of anytime.",
        "Preventing fraud and keeping the platform secure.",
      ] },
    ],
  },
  {
    id: "cookies",
    title: "Cookies & tracking",
    body: [
      "We use cookies and similar technologies to remember your preferences, keep your bag intact and understand how the site is used. You can control cookies through your browser settings, though some features may not work without them.",
    ],
  },
  {
    id: "sharing",
    title: "Sharing your information",
    body: [
      "We never sell your personal data. We share it only with trusted partners who help us operate — such as payment processors, delivery partners and analytics providers — and only to the extent needed to deliver our service.",
    ],
  },
  {
    id: "rights",
    title: "Your rights",
    body: [
      "You have the right to access, correct or delete your personal data, and to object to or restrict certain processing.",
      "To exercise any of these rights, contact us and we'll respond within a reasonable timeframe.",
    ],
  },
  {
    id: "security",
    title: "Data security",
    body: [
      "We use industry-standard safeguards to protect your information. While no system is completely secure, we work continuously to keep your data safe.",
    ],
  },
  {
    id: "changes",
    title: "Changes to this policy",
    body: [
      "We may update this policy from time to time. Material changes will be posted on this page with a new effective date.",
    ],
  },
];

export default function Privacy() {
  return (
    <LegalPage
      eyebrow="Legal"
      title="Privacy Policy"
      subtitle="How STEPORA collects, uses and protects your information."
      updated="December 2025"
      sections={SECTIONS}
    />
  );
}
