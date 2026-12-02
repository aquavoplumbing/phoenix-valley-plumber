import Link from "next/link";
import type { SiteConfig } from "@/lib/config";
import type { ServiceItem } from "@/lib/routes";
import { PhoneIcon, ServiceIcon } from "@/components/icons/Icons";
import { PhoneLink } from "@/components/ui/PhoneLink";
import { ScrollReveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { TiltCard } from "@/components/ui/TiltCard";
import styles from "./ServicesGrid.module.css";

const SERVICE_HOMEPAGE_COPY: Record<
  string,
  { summary: string; situation: string; ctaLabel: string }
> = {
  "emergency-plumber": {
    summary:
      "Fast dispatch coordination for burst pipes, active leaks, overflowing toilets, and main sewer backups.",
    situation: "When water is actively spreading or a primary drain stops working.",
    ctaLabel: "Emergency plumbing details →",
  },
  "water-heater-repair": {
    summary:
      "Diagnostics and repair for gas and electric tank units, faulty thermostats, elements, and relief valves.",
    situation: "Ideal for lukewarm water, pilot issues, or rumbling mineral-scaled tanks.",
    ctaLabel: "Water heater repair →",
  },
  "water-heater-replacement": {
    summary:
      "Code-compliant removal and installation of properly sized residential tank water heaters.",
    situation: "Best when a tank is leaking from the shell, heavily corroded, or past service life.",
    ctaLabel: "Replacement options →",
  },
  "tankless-water-heater-installation": {
    summary:
      "On-demand gas and electric tankless sizing, venting, gas-line checks, and scale protection.",
    situation: "For homeowners upgrading to continuous hot water and compact wall-mounted units.",
    ctaLabel: "Tankless installation →",
  },
  "drain-cleaning": {
    summary:
      "Mechanical snaking and clearing for kitchen sinks, tubs, showers, floor drains, and branch lines.",
    situation: "Solves slow-draining fixtures, standing shower water, and recurring sink clogs.",
    ctaLabel: "Drain cleaning service →",
  },
  "hydro-jetting": {
    summary:
      "High-pressure water jetting that scours grease, soap buildup, mineral scale, and fine roots.",
    situation: "Recommended when standard snaking only provides temporary relief.",
    ctaLabel: "Hydro jetting details →",
  },
  "sewer-line-repair": {
    summary:
      "Spot repairs and trenchless or excavated solutions for cracked, bellied, or root-damaged sewer lines.",
    situation: "Addresses multiple backed-up fixtures, yard odors, and recurring main line clogs.",
    ctaLabel: "Sewer line repair →",
  },
  "sewer-camera-inspection": {
    summary:
      "Fiber-optic video inspection to locate blockages, root intrusion, offsets, and pipe condition.",
    situation: "Helpful before major sewer work or when buying an older Phoenix home.",
    ctaLabel: "Camera inspections →",
  },
  "leak-detection": {
    summary:
      "Non-invasive acoustic and pressure testing to pinpoint hidden wall, ceiling, and under-slab leaks.",
    situation: "Call if you see unexplained water bill spikes, warm floor spots, or damp baseboards.",
    ctaLabel: "Leak & slab leak detection →",
  },
  repiping: {
    summary:
      "Partial or whole-home PEX and copper repiping to replace aging, pinhole-prone water lines.",
    situation: "Solves rusty water, low pressure across fixtures, and repeated pipe leaks.",
    ctaLabel: "Whole-home repiping →",
  },
  "toilet-repair": {
    summary:
      "Repair and replacement for running toilets, weak flushes, wax ring leaks, and new fixture installs.",
    situation: "Stops constant tank refilling, base moisture, and recurring bowl clogs.",
    ctaLabel: "Toilet repair & install →",
  },
  "water-softener-installation": {
    summary:
      "Whole-home water softeners and filtration systems engineered for Phoenix hard-water minerals.",
    situation: "Protects water heaters, faucets, and appliances from calcium and magnesium scale.",
    ctaLabel: "Softeners & filtration →",
  },
};

export function ServicesGrid({
  site,
  services,
}: {
  site: SiteConfig;
  services: ServiceItem[];
}) {
  return (
    <section className={styles.section} aria-labelledby="services-heading">
      <div className="container">
        <SectionHeading
          id="services-heading"
          eyebrow="Complete Valley Plumbing Coverage"
          title="Plumbing Services in Phoenix, AZ"
          subtitle="From urgent pipe repairs and drain clearing to water heaters, slab leak detection, and whole-home repiping, our service network connects Phoenix homeowners with licensed local plumbing contractors."
        />

        <div className={styles.grid}>
          {services.map((service, idx) => {
            const detail = SERVICE_HOMEPAGE_COPY[service.slug];
            return (
              <ScrollReveal key={service.slug} delayMs={(idx % 4) * 55}>
                <TiltCard maxTilt={6} className={styles.cardTilt}>
                  <article className={styles.card}>
                    <div className={styles.iconCircle} aria-hidden="true">
                      <ServiceIcon name={service.icon} size={22} />
                    </div>

                    <h3 className={styles.cardTitle}>
                      <Link href={`/${service.slug}/`} className={styles.stretchedLink}>
                        {service.name}
                      </Link>
                    </h3>

                    <p className={styles.cardDesc}>
                      {detail ? detail.summary : service.description}{" "}
                      {detail ? detail.situation : ""}
                    </p>

                    <div className={styles.cardFooter}>
                      <span className={styles.learnMore} aria-hidden="true">
                        {detail ? detail.ctaLabel : "Learn more →"}
                      </span>
                      <PhoneLink
                        display={site.phone.display}
                        e164={site.phone.e164}
                        location={`services-card-${service.slug}`}
                        className={styles.microCall}
                      >
                        <PhoneIcon size={14} />
                        <span>
                          Call <span data-phone-display="">{site.phone.display}</span>
                        </span>
                      </PhoneLink>
                    </div>
                  </article>
                </TiltCard>
              </ScrollReveal>
            );
          })}
        </div>

        <div className={styles.bottomCta}>
          <Link href="/services/" className="btn-ghost">
            View all plumbing services
          </Link>
          <Link href="/slab-leak-repair/" className="btn-ghost">
            Slab leak repair in Phoenix
          </Link>
        </div>
      </div>
    </section>
  );
}
