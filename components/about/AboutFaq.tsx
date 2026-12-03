import type { SiteConfig } from "@/lib/config";
import styles from "./AboutFaq.module.css";

interface FaqItem {
  id: string;
  q: string;
  a: string;
}

export function getAboutFaqs(site: SiteConfig): FaqItem[] {
  const legalName = site.licensee.legalName;
  const isPartner = site.operatingModel === "partner";

  const whoArrivesAnswer = isPartner
    ? `A licensed, background-checked plumbing technician from an independent partner contractor (${legalName}) will arrive at your home equipped with standard replacement parts and diagnostic tools, and will confirm the scope of work before performing repairs.`
    : `A licensed, background-checked plumbing technician employed directly by ${legalName} will arrive at your property in a service vehicle, verify your plumbing symptoms, and explain repair options before work begins.`;

  return [
    {
      id: "is-licensed",
      q: "Is this plumbing service licensed in Arizona?",
      a: `Yes. Plumbing services arranged through this website are performed by licensed Arizona plumbing contractors. In Arizona, any plumbing project where total labor and materials exceed $1,000 legally requires a licensed contractor.`,
    },
    {
      id: "how-to-verify",
      q: "How do I independently verify a contractor's ROC license?",
      a: `You can verify any Arizona contractor's license status at any time by visiting the official Arizona Registrar of Contractors portal at roc.az.gov and searching by the dispatched contractor's business name or license number before authorizing work.`,
    },
    {
      id: "who-comes-to-home",
      q: "Who will actually arrive at my home for the service appointment?",
      a: whoArrivesAnswer,
    },
    {
      id: "areas-served",
      q: "What cities and areas across the Phoenix Valley do you cover?",
      a: `We service homeowners and commercial properties across the entire Phoenix metropolitan area. Regular service areas include Phoenix, Scottsdale, Mesa, Chandler, Gilbert, Glendale, Peoria, Tempe, Surprise, Goodyear, Avondale, Queen Creek, and Buckeye. Mobile service vehicles dispatch directly to your home.`,
    },
    {
      id: "how-to-give-feedback",
      q: "How do I give feedback or report a concern about a service call?",
      a: `We welcome direct feedback on all service visits. You can speak directly with our dispatch staff by calling ${site.phone.display} during regular business hours, or send written details through our online contact page. If you have questions regarding scope, pricing, or service quality, our management team investigates promptly.`,
    },
  ];
}

export function AboutFaq({ site }: { site: SiteConfig }) {
  const faqs = getAboutFaqs(site);

  return (
    <section className={styles.section} aria-labelledby="about-faq-heading">
      <div className="container">
        <div className={styles.header}>
          <span className={styles.badge}>Clear Answers</span>
          <h2 id="about-faq-heading" className={styles.title}>
            Frequently Asked Questions About Our Service
          </h2>
          <p className={styles.subtitle}>
            Factual disclosures regarding state licensing, technician dispatch, and service guarantees:
          </p>
        </div>

        <div className={styles.faqList}>
          {faqs.map((faq) => (
            <details key={faq.id} className={styles.item} data-faq-id={faq.id}>
              <summary className={styles.question}>
                <span>{faq.q}</span>
                <span className={styles.chevron} aria-hidden="true">▾</span>
              </summary>
              <div className={styles.answer}>
                <p>{faq.a}</p>
              </div>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
