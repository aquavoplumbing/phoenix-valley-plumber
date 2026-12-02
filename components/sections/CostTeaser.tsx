import Link from "next/link";
import type { SiteConfig } from "@/lib/config";
import type { ServiceItem } from "@/lib/routes";
import { ServiceIcon } from "@/components/icons/Icons";
import { CallButton } from "@/components/ui/CallButton";
import { ScrollReveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { TiltCard } from "@/components/ui/TiltCard";
import styles from "./CostTeaser.module.css";

const COST_FACTORS = [
  "Type of plumbing problem and whether it is urgent or routine",
  "Required parts, valves, fixtures, or pipe materials",
  "Labor time and diagnostic testing needed",
  "Pipe accessibility (open crawlspace, wall, attic, or concrete slab)",
  "Repair versus full equipment or line replacement",
  "Local municipal permit and inspection requirements",
  "Excavation versus trenchless sewer or water line repair",
];

const EXTRA_COST_GUIDES = [
  {
    slug: "water-heater-replacement-cost",
    href: "/cost-guides/water-heater-replacement-cost/",
    title: "Water Heater Replacement Cost",
    description:
      "What shapes tank size, venting, permit, and installation pricing in Phoenix homes.",
    icon: "heater" as const,
  },
  {
    slug: "sewer-line-repair-cost",
    href: "/sewer-line-repair-cost/",
    title: "Sewer Line Repair Cost",
    description:
      "How depth, pipe material, root intrusion, and trenchless vs. excavation methods affect cost.",
    icon: "pipe" as const,
  },
  {
    slug: "slab-leak-repair-cost",
    href: "/cost-guides/slab-leak-repair-cost/",
    title: "Slab Leak Repair Cost",
    description:
      "Cost variables for acoustic leak detection, spot slab access, rerouting, and repiping.",
    icon: "droplet" as const,
  },
  {
    slug: "water-softener-installation-cost",
    href: "/cost-guides/water-softener-installation-cost/",
    title: "Water Softener Installation Cost",
    description:
      "Grain capacity, plumbing loop readiness, and valve setup factors for Phoenix hard water.",
    icon: "filter" as const,
  },
];

export function CostTeaser({
  site,
}: {
  site: SiteConfig;
  costGuides?: ServiceItem[];
}) {
  return (
    <section className={styles.section} aria-labelledby="cost-teaser-heading">
      <div className="container">
        <SectionHeading
          id="cost-teaser-heading"
          eyebrow="Plumbing Cost & Pricing Guidance"
          title="What Affects Plumbing Costs in Phoenix?"
          subtitle="Every home layout and pipe issue is different, so fixed phone quotes without an inspection can be misleading. Understanding these key factors helps you know what drives repair and installation pricing:"
        />

        <div
          style={{
            maxWidth: "820px",
            margin: "0 auto 2.5rem",
            background: "var(--sand-50)",
            border: "1px solid var(--border-subtle)",
            borderRadius: "var(--radius-card)",
            padding: "1.5rem 1.75rem",
          }}
        >
          <ul
            style={{
              margin: 0,
              paddingLeft: "1.25rem",
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))",
              gap: "0.65rem 1.5rem",
              color: "var(--ink-900)",
              fontSize: "0.975rem",
            }}
          >
            {COST_FACTORS.map((factor) => (
              <li key={factor}>{factor}</li>
            ))}
          </ul>
        </div>

        <ScrollReveal>
          <div className={styles.grid}>
            {EXTRA_COST_GUIDES.map((guide) => (
              <TiltCard key={guide.slug} maxTilt={6} className={styles.cardTilt}>
                <article className={styles.card}>
                  <div className={styles.iconWrap} aria-hidden="true">
                    <ServiceIcon name={guide.icon} size={22} />
                  </div>
                  <h3 className={styles.cardTitle}>
                    <Link href={guide.href} className={styles.cardLink}>
                      {guide.title}
                    </Link>
                  </h3>
                  <p className={styles.cardDesc}>{guide.description}</p>
                  <p className={styles.priceFactor}>Read Phoenix cost guide →</p>
                </article>
              </TiltCard>
            ))}
          </div>
        </ScrollReveal>

        <div className={styles.bottomRow}>
          <p className={styles.statement}>
            Call to describe your issue and review what factors apply to your home.
          </p>
          <CallButton
            display={site.phone.display}
            e164={site.phone.e164}
            location="cost-teaser"
            size="lg"
          />
        </div>
      </div>
    </section>
  );
}
