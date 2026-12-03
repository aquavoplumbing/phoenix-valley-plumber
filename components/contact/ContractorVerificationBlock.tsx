import type { SiteConfig } from "@/lib/config";
import { ShieldIcon } from "@/components/icons/Icons";
import styles from "./ContractorVerificationBlock.module.css";

interface ContractorVerificationBlockProps {
  site: SiteConfig;
}

export function ContractorVerificationBlock({ site }: ContractorVerificationBlockProps) {
  return (
    <div className={styles.wrapper}>
      <div className={styles.header}>
        <div className={styles.shieldIcon} aria-hidden="true">
          <ShieldIcon size={24} />
        </div>
        <div>
          <h3 className={styles.title}>Licensed Arizona Plumbing Contractor</h3>
          <p className={styles.subtitle}>Contractor Information &amp; Service Coverage</p>
        </div>
      </div>

      <div className={styles.detailsGrid}>
        <div className={styles.detailItem}>
          <span className={styles.detailLabel}>Contractor Legal Entity:</span>
          <strong className={styles.detailValue}>{site.licensee.legalName}</strong>
        </div>

        <div className={styles.detailItem}>
          <span className={styles.detailLabel}>Physical Presence:</span>
          <span className={styles.detailValue}>
            {site.address.public && site.address.street
              ? `${site.address.street}, ${site.address.city}, ${site.address.state} ${site.address.zip}`
              : "Mobile Service-Area Contractor · We dispatch directly to your home"}
          </span>
        </div>
      </div>
    </div>
  );
}
