import fs from "node:fs";
import path from "node:path";
import Image from "next/image";
import Link from "next/link";
import { isPlaceholderValue, type SiteConfig } from "@/lib/config";
import { formatHoursSummary, type OpenStatus } from "@/lib/hours";
import { ShieldIcon, StarIcon } from "@/components/icons/Icons";
import { HeroIllustration } from "@/components/icons/HeroIllustration";
import { CallButton } from "@/components/ui/CallButton";
import { TiltCard } from "@/components/ui/TiltCard";
import styles from "./Hero.module.css";

function findHeroImage(): string | null {
  const candidates = [
    "hero-fleet-van.webp",
    "hero-fleet-van.jpg",
    "hero-main.avif",
    "hero-main.webp",
    "hero-main.jpg",
    "hero-main.png",
  ];
  for (const name of candidates) {
    if (fs.existsSync(path.join(process.cwd(), "public", "img", name))) {
      return `/img/${name}`;
    }
  }
  return null;
}

export function Hero({
  site,
  initialStatus,
}: {
  site: SiteConfig;
  initialStatus: OpenStatus;
}) {
  const isDev = process.env.NODE_ENV !== "production";
  const heroImgSrc = findHeroImage();
  const hoursSummary = formatHoursSummary(site.hours);

  const headline = site.claims.sameDayService
    ? "Phoenix Plumber for Same-Day Residential Plumbing Services"
    : "Phoenix Plumber for Residential Plumbing Services";

  const chips: string[] = [];
  if (site.licensee.bonded && site.licensee.insured) {
    chips.push("Licensed, Bonded & Insured");
  } else if (site.licensee.bonded) {
    chips.push("Licensed & Bonded");
  } else if (site.licensee.insured) {
    chips.push("Licensed & Insured");
  }
  if (site.claims.sameDayService) chips.push("Same-Day Service");
  if (site.claims.upfrontPricing) chips.push("Upfront Pricing");

  const hasRating =
    typeof site.rating.value === "number" &&
    typeof site.rating.count === "number" &&
    site.rating.count > 0;

  return (
    <section className={styles.hero} aria-labelledby="hero-heading">
      {/* Background 3D atmospheric lighting, perspective grid & subtle desert contours */}
      <div className={styles.bgEffects} aria-hidden="true">
        <div className={styles.perspectiveGrid} />
        <div className={`${styles.ripple} ${styles.rippleOne}`} />
        <div className={`${styles.ripple} ${styles.rippleTwo}`} />
        <div className={`${styles.ripple} ${styles.rippleThree}`} />
        <svg className={styles.contourSvg} viewBox="0 0 1200 600" preserveAspectRatio="none">
          <path
            d="M0 440 Q 220 380 460 430 T 920 400 T 1200 445"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.5"
          />
          <path
            d="M0 495 Q 260 445 520 490 T 980 465 T 1200 505"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.5"
          />
          <path
            d="M0 545 Q 310 505 600 540 T 1040 520 T 1200 555"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.5"
          />
        </svg>
      </div>

      <div className={`container ${styles.grid}`}>
        <div className={styles.content}>
          <div className={`${styles.eyebrow} ${styles.stagger1}`}>
            <ShieldIcon size={16} />
            <span>
              Licensed Arizona Plumbing Contractor · ROC #{site.licensee.rocNumber}
            </span>
            {isPlaceholderValue(site.licensee.rocNumber) && isDev ? (
              <span className="todo-badge">TODO: ROC</span>
            ) : null}
          </div>

          <h1 id="hero-heading" className={`${styles.title} ${styles.stagger2}`}>
            {headline}
          </h1>

          <p className={`${styles.subhead} ${styles.stagger3}`}>
            Call {site.phone.display} to connect with a licensed local plumber in Phoenix, AZ for
            residential plumbing repairs, water heater service, drain cleaning, slab leak
            detection, and sewer line repair across Phoenix and the surrounding Valley.
            {site.claims.liveAnswer ? " Call and talk to a real person." : ""}
          </p>

          <div className={`${styles.ctaBlock} ${styles.stagger4}`}>
            <div className={styles.pulseWrap}>
              <CallButton
                display={site.phone.display}
                e164={site.phone.e164}
                location="hero"
                size="lg"
                className={styles.heroCallBtn}
              />
            </div>
            <p className={styles.microcopy}>
              Tap to call · {hoursSummary || "Call during posted service hours"}
            </p>
          </div>

          {chips.length > 0 || hasRating ? (
            <div className={`${styles.chipsRow} ${styles.stagger5}`}>
              {chips.map((chip) => (
                <span key={chip} className={styles.chip}>
                  {chip}
                </span>
              ))}
              {hasRating ? (
                <span className={styles.chip}>
                  <StarIcon size={14} className={styles.starIcon} />
                  <span>
                    {site.rating.value?.toFixed(1)} on {site.rating.source} · {site.rating.count} reviews
                  </span>
                </span>
              ) : null}
            </div>
          ) : null}

          <p className={`${styles.contactRow} ${styles.stagger5}`}>
            <Link
              href="/contact/"
              className={styles.contactLink}
              data-track-contact="hero"
            >
              Prefer to write? Go to the contact page →
            </Link>
          </p>
        </div>

        <div className={styles.visualCol}>
          <div className={styles.heroFloat}>
            <TiltCard maxTilt={6} className={styles.visualTilt}>
              <div className={styles.visualFrame}>
                {heroImgSrc ? (
                  <Image
                    src={heroImgSrc}
                    alt="Phoenix Valley Plumber licensed technicians and branded service vehicle in Phoenix, Arizona"
                    width={1600}
                    height={1000}
                    priority
                    sizes="(max-width: 899px) 100vw, 46vw"
                    className={styles.heroImage}
                  />
                ) : (
                  <HeroIllustration />
                )}

                {initialStatus.isOpen ? (
                  <div className={styles.glassCard}>
                    <span className={styles.liveDot} aria-hidden="true" />
                    <span>Technicians available in the Valley today</span>
                  </div>
                ) : null}

                <div className={styles.rocFloatPill}>
                  <ShieldIcon size={15} />
                  <span>ROC #{site.licensee.rocNumber}</span>
                </div>
              </div>
            </TiltCard>
          </div>
        </div>
      </div>
    </section>
  );
}

