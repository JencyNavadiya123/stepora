import LegalPage from "../components/common/LegalPage";

const SECTIONS = [
  {
    id: "acceptance",
    title: "Acceptance of terms",
    body: [
      "Welcome to STEPORA. By accessing or using our website and services, you agree to be bound by these Terms of Service. If you do not agree, please do not use the site.",
    ],
  },
  {
    id: "use",
    title: "Use of the site",
    body: [
      "You may use STEPORA for lawful, personal and non-commercial purposes only. You agree not to misuse the site, interfere with its operation, or attempt to access it in any unauthorised way.",
    ],
  },
  {
    id: "accounts",
    title: "Accounts",
    body: [
      "When you create an account, you're responsible for keeping your login details secure and for all activity under your account. Let us know immediately if you suspect any unauthorised use.",
    ],
  },
  {
    id: "orders",
    title: "Orders & pricing",
    body: [
      "All orders are subject to acceptance and availability. We make every effort to display accurate prices and product details, but errors may occur.",
      { list: [
        "We reserve the right to refuse or cancel an order, including after it has been placed.",
        "Prices and promotions may change without notice.",
        "Where a pricing error is obvious, we may cancel the order and refund any payment.",
      ] },
    ],
  },
  {
    id: "shipping",
    title: "Shipping & returns",
    body: [
      "Delivery timelines are estimates, not guarantees. Returns and exchanges are handled in line with our Returns & Exchanges policy, which forms part of these terms.",
    ],
  },
  {
    id: "ip",
    title: "Intellectual property",
    body: [
      "All content on this site — including text, graphics, logos and layout — is owned by or licensed to STEPORA and protected by applicable laws. You may not reproduce or reuse it without our written permission.",
    ],
  },
  {
    id: "liability",
    title: "Disclaimers & liability",
    body: [
      "The site is provided \"as is\" without warranties of any kind. To the fullest extent permitted by law, STEPORA is not liable for any indirect or consequential loss arising from your use of the site.",
    ],
  },
  {
    id: "law",
    title: "Governing law",
    body: [
      "These terms are governed by the laws of India, and any disputes will be subject to the exclusive jurisdiction of the courts of Bengaluru.",
    ],
  },
  {
    id: "changes",
    title: "Changes to these terms",
    body: [
      "We may update these terms from time to time. Continued use of the site after changes take effect means you accept the revised terms.",
    ],
  },
];

export default function Terms() {
  return (
    <LegalPage
      eyebrow="Legal"
      title="Terms of Service"
      subtitle="The terms that apply when you use STEPORA and shop with us."
      updated="December 2025"
      sections={SECTIONS}
    />
  );
}
