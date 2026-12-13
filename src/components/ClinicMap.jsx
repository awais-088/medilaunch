import { MapPin, Navigation, ExternalLink } from "lucide-react";
import styles from "./ClinicMap.module.css";

export default function ClinicMap({ clinic, theme }) {
  const location = clinic.mapQuery || clinic.address || clinic.name;

  const embedUrl =
    clinic.mapEmbedUrl ||
    `https://www.google.com/maps?q=${encodeURIComponent(location)}&output=embed`;

  const directionsUrl =
    clinic.mapUrl ||
    `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(
      location,
    )}`;

  return (
    <section
      className={styles.mapSection}
      id="location"
      style={{
        "--map-primary": theme?.primary || "#123B52",
        "--map-secondary": theme?.secondary || "#3498DB",
      }}
    >
      <div className={styles.mapContainer}>
        <div className={styles.mapHeader}>
          <div>
            <span className={styles.eyebrow}>
              <MapPin size={15} />
              FIND OUR CLINIC
            </span>

            <h2>
              Visit <span>Our Clinic</span>
            </h2>

            <p>Find our location and get directions for your visit.</p>
          </div>

          <a
            href={directionsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className={styles.directionsButton}
          >
            <Navigation size={17} />
            Get Directions
            <ExternalLink size={15} />
          </a>
        </div>

        <div className={styles.mapCard}>
          <div className={styles.mapFrame}>
            <iframe
              title={`Map showing ${clinic.name || "clinic"} location`}
              src={embedUrl}
              width="100%"
              height="100%"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              allowFullScreen
            />
          </div>

          <div className={styles.locationInfo}>
            <div className={styles.locationIcon}>
              <MapPin size={22} />
            </div>

            <div className={styles.locationText}>
              <strong>{clinic.name}</strong>
              <span>{clinic.address}</span>
            </div>

            <a
              href={directionsUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Open clinic directions in Google Maps"
            >
              <ExternalLink size={19} />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
