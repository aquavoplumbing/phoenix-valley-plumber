import Link from "next/link";
import type { SiteConfig } from "@/lib/config";
import { CallButton } from "@/components/ui/CallButton";
import { ScrollReveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import styles from "./ResidentialPlumbing.module.css";

const RESIDENTIAL_NEEDS = [
  {
    title: "Everyday Plumbing Repairs",
    body: "From dripping shut-off valves and noisy supply lines to hidden pipe leaks behind drywall, timely plumbing repairs prevent small drips from turning into structural water damage.",
    href: "/pipe-repair/",
    linkLabel: "Pipe repair services →",
  },
  {
    title: "Plumbing Fixture Installation",
    body: "Upgrade kitchen faucets, bathroom valves, shower cartridges, garbage disposals, and high-efficiency toilets with proper sealing and pressure testing.",
    href: "/faucet-repair/",
    linkLabel: "Faucet & fixture services →",
  },
  {
    title: "Water Supply & Pressure Issues",
    body: "Sudden pressure drops, hammering pipes, or discolored tap water often point to failing pressure-reducing valves, mineral-clogged lines, or corroded supply piping.",
    href: "/water-line-repair/",
    linkLabel: "Water line repair →",
  },
  {
    title: "Household Drainage Problems",
    body: "Slow sinks, backed-up showers, and gurgling floor drains require clearing beyond surface traps so kitchen grease, soap scale, and hair do not cause repeat backups.",
    href: "/drain-cleaning/",
    linkLabel: "Drain cleaning options →",
  },
  {
    title: "Water Heater Maintenance",
    body: "Annual tank flushing, anode rod checks, and tankless descaling help Phoenix homeowners manage hard-water mineral scale and extend equipment reliability.",
    href: "/water-heater-maintenance/",
    linkLabel: "Water heater maintenance →",
  },
  {
    title: "Pipe Replacement & Repiping",
    body: "Older Phoenix homes with aging copper or galvanized lines experiencing recurring pinhole leaks benefit from targeted pipe replacement or whole-home PEX repiping.",
    href: "/repiping/",
    linkLabel: "Whole-home repiping →",
  },
  {
    title: "Sewer & Main Water Line Problems",
    body: "Tree root intrusion, caliche soil movement, and worn main connections can affect every drain or fixture at once. Camera diagnostics identify the exact repair path.",
    href: "/sewer-line-repair/",
    linkLabel: "Sewer line repair →",
  },
];

export function ResidentialPlumbing({ site }: { site: SiteConfig }) {
  return (
    <section className={styles.section} aria-labelledby="residential-plumbing-heading">
      <div className="container">
        <SectionHeading
          id="residential-plumbing-heading"
          eyebrow="Homeowner Plumbing Solutions"
          title="Residential Plumbing Services in Phoenix, AZ"
          subtitle="Working with a residential plumber in Phoenix means addressing the specific layouts, concrete slab foundations, and mineral-heavy water found in Valley homes."
        />

        <p className={styles.lead}>
          Whether you live in an older central Phoenix neighborhood or a newer Valley subdivision,
          our dispatch network connects you with a licensed residential plumber for routine
          maintenance, fixture upgrades, and complex underground line repairs.
        </p>

        <div className={styles.grid}>
          {RESIDENTIAL_NEEDS.map((item, idx) => (
            <ScrollReveal key={item.title} delayMs={(idx % 3) * 55}>
              <article className={styles.card}>
                <h3 className={styles.cardTitle}>{item.title}</h3>
                <p className={styles.cardBody}>{item.body}</p>
                <Link href={item.href} className={styles.cardLink}>
                  {item.linkLabel}
                </Link>
              </article>
            </ScrollReveal>
          ))}
        </div>

        <div className={styles.ctaRow}>
          <CallButton
            display={site.phone.display}
            e164={site.phone.e164}
            location="residential-plumbing"
            size="lg"
          />
          <Link href="/residential-plumbing/" className="btn-ghost">
            Explore residential plumbing →
          </Link>
        </div>
      </div>
    </section>
  );
}
