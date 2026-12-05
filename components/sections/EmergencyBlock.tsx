import fs from "node:fs";
import path from "node:path";
import Image from "next/image";
import Link from "next/link";
import type { SiteConfig } from "@/lib/config";
import { CallButton } from "@/components/ui/CallButton";
import { ScrollReveal } from "@/components/ui/Reveal";
import { TiltCard } from "@/components/ui/TiltCard";
import styles from "./EmergencyBlock.module.css";

function findEmergencyImage(): string | null {
  const candidates = ["emergency-plumbing.avif", "emergency-plumbing.webp", "emergency-plumbing.jpg", "emergency-plumbing.png"];
  for (const name of candidates) {
    if (fs.existsSync(path.join(process.cwd(), "public", "img", name))) {
      return `/img/${name}`;
    }
  }
  return null;
}

export function EmergencyBlock({ site }: { site: SiteConfig }) {
  const emergencyImg = findEmergencyImage();

  return (
    <section className={styles.section} aria-labelledby="emergency-heading">
      <div className="container">
        <ScrollReveal>
          <div className={styles.card}>
            <div className={styles.left}>
              <div className={styles.kickerRow}>
                <span className={styles.urgentDot} aria-hidden="true" />
                <p className={styles.kicker}>Emergency Plumbing Assistance · Phoenix, AZ</p>
              </div>
              <h2 id="emergency-heading" className={styles.title}>
                Burst Pipe, Active Leak, or Sewer Backup? What to Do First.
              </h2>

              <p style={{ margin: "0 0 0.5rem", color: "var(--ink-700)", lineHeight: 1.6 }}>
                Urgent plumbing problems—including burst pipes, active water leaks, leaking water
                heaters, sewage backups, overflowing toilets, and sudden loss of water—can damage
                floors, drywall, and slab foundations quickly. Take these steps before a{" "}
                <Link href="/emergency-plumber/" style={{ color: "var(--water-700)", fontWeight: 600, textDecoration: "underline" }}>
                  Phoenix emergency plumber
                </Link>{" "}
                arrives:
              </p>

              <ol className={styles.steps}>
                <li>
                  <span className={styles.stepNum}>1</span>
                  <span>
                    <strong>Shut off the water supply:</strong> Close your main water shut-off valve
                    for burst pipes or active leaks, or turn the fixture angle stop clockwise for an
                    overflowing toilet.
                  </span>
                </li>
                <li>
                  <span className={styles.stepNum}>2</span>
                  <span>
                    <strong>Protect your water heater and electrical areas:</strong> If your water
                    heater is leaking, turn off its breaker or gas valve and stay clear of standing
                    water near outlets or appliances.
                  </span>
                </li>
                <li>
                  <span className={styles.stepNum}>3</span>
                  <span>
                    <strong>Pause drain use during sewage backups:</strong> Stop running sinks,
                    showers, and washing machines if sewage is backing up or multiple drains gurgle,
                    then call us for dispatch options.
                  </span>
                </li>
              </ol>

              <div className={styles.actionsRow}>
                <CallButton
                  display={site.phone.display}
                  e164={site.phone.e164}
                  location="emergency-block"
                  label="Call for Emergency Help"
                  size="lg"
                  className={styles.callBtn}
                />
                <Link href="/emergency-plumber/" className={styles.guideLink}>
                  Emergency plumber services →
                </Link>
                <Link href="/blog/how-to-shut-off-main-water-valve/" className={styles.guideLink}>
                  Main shut-off valve guide →
                </Link>
              </div>

              {site.claims.expectationNotice ? (
                <p className={styles.expectation}>
                  {/* CLAIM: claims.expectationNotice */}
                  We will tell you what to expect before anyone is sent.
                </p>
              ) : null}
            </div>

            {emergencyImg ? (
              <div className={styles.rightVisual}>
                <TiltCard maxTilt={6} className={styles.visualTilt}>
                  <div className={styles.visualFrame}>
                    <Image
                      src={emergencyImg}
                      alt="3D brass main shut-off valve and copper plumbing fitting"
                      width={1200}
                      height={900}
                      sizes="(max-width: 899px) 100vw, 38vw"
                      className={styles.emergencyImage}
                    />
                    <div className={styles.valvePill}>Shut off main valve first</div>
                  </div>
                </TiltCard>
              </div>
            ) : null}
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
