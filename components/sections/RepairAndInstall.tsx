import Link from "next/link";
import type { SiteConfig } from "@/lib/config";
import { CallButton } from "@/components/ui/CallButton";
import { ScrollReveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import styles from "./RepairAndInstall.module.css";

const SERVICE_PATHS = [
  {
    badge: "Repair",
    title: "Targeted Plumbing Repair in Phoenix",
    body: "When an isolated valve, cartridge, toilet seal, garbage disposal, or accessible pipe joint fails, targeted plumbing repair restores function without replacing healthy equipment. A professional plumber inspects the surrounding line to confirm the repair will hold.",
    links: [
      { label: "Pipe Repair", href: "/pipe-repair/" },
      { label: "Toilet Repair", href: "/toilet-repair/" },
      { label: "Garbage Disposal Repair", href: "/garbage-disposal-repair/" },
    ],
  },
  {
    badge: "Replacement",
    title: "Equipment & Pipe Replacement",
    body: "If a water heater tank is leaking from the shell, a cast-iron drain line has collapsed, or copper pipes keep developing pinhole leaks, full replacement is often safer and more cost-effective than repeated spot patches.",
    links: [
      { label: "Water Heater Replacement", href: "/water-heater-replacement/" },
      { label: "Sewer Line Replacement", href: "/sewer-line-replacement/" },
      { label: "Water Line Replacement", href: "/water-line-replacement/" },
    ],
  },
  {
    badge: "Maintenance",
    title: "Preventive Plumbing Maintenance",
    body: "Routine plumbing maintenance—such as water heater flushing, pressure checks, camera inspections, and main drain cleaning—helps Phoenix homeowners catch hard-water scale, root growth, and worn shut-off valves before they cause an emergency.",
    links: [
      { label: "Plumbing Inspection", href: "/plumbing-inspection/" },
      { label: "Water Heater Maintenance", href: "/water-heater-maintenance/" },
      { label: "Sewer Camera Inspection", href: "/sewer-camera-inspection/" },
    ],
  },
  {
    badge: "New Installation",
    title: "Plumbing Installation in Phoenix, AZ",
    body: "Adding a tankless water heater, whole-home water softener, new bathroom fixtures, or dedicated gas and water lines requires proper sizing, shut-off valves, and municipal code compliance for long-term reliability.",
    links: [
      { label: "Water Heater Installation", href: "/water-heater-installation/" },
      { label: "Faucet Installation", href: "/faucet-installation/" },
      { label: "Toilet Installation", href: "/toilet-installation/" },
    ],
  },
];

export function RepairAndInstall({ site }: { site: SiteConfig }) {
  return (
    <section className={styles.section} aria-labelledby="repair-install-heading">
      <div className="container">
        <SectionHeading
          id="repair-install-heading"
          eyebrow="Right Solution for Your Home"
          title="Professional Plumbing Repair, Replacement &amp; Installation"
          subtitle="Practical plumbing solutions for homeowners start with knowing whether your system needs a targeted repair, preventive maintenance, or full replacement and installation."
        />

        <div className={styles.grid}>
          {SERVICE_PATHS.map((item, idx) => (
            <ScrollReveal key={item.badge} delayMs={(idx % 2) * 70}>
              <article className={styles.card}>
                <span className={styles.badge}>{item.badge}</span>
                <h3 className={styles.cardTitle}>{item.title}</h3>
                <p className={styles.cardBody}>{item.body}</p>
                <div className={styles.linksRow}>
                  {item.links.map((link) => (
                    <Link key={link.href} href={link.href} className={styles.link}>
                      {link.label} →
                    </Link>
                  ))}
                </div>
              </article>
            </ScrollReveal>
          ))}
        </div>

        <div className={styles.ctaRow}>
          <CallButton
            display={site.phone.display}
            e164={site.phone.e164}
            location="repair-and-install"
            size="lg"
          />
          <Link href="/services/" className="btn-ghost">
            Browse all plumbing services →
          </Link>
        </div>
      </div>
    </section>
  );
}
