"use client";

import { motion } from "framer-motion";
import {
  ArrowRight,
  ArrowUpRight,
  Activity,
  HeartPulse,
  Stethoscope,
  CalendarDays,
  Clock3,
  MapPin,
  Phone,
  ShieldCheck,
  Sparkles,
  Menu,
} from "lucide-react";

import siteData from "@/data/siteData";
import styles from "./MedicalLanding.module.css";

const iconMap = {
  consultation: Stethoscope,
  health: HeartPulse,
  care: Activity,
};

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0 },
};

export default function MedicalLanding() {
  const { doctor, clinic, hero, services, theme } = siteData;

  const whatsappLink = `https://wa.me/${clinic.whatsapp}?text=${encodeURIComponent(
    `Assalam-o-Alaikum, I would like to request an appointment with ${doctor.name}.`,
  )}`;

  return (
    <main
      className={styles.page}
      style={{
        "--primary": theme.primary,
        "--secondary": theme.secondary,
        "--accent": theme.accent,
      }}
    >
      {/* NAVIGATION */}
      <header className={styles.navbar}>
        <a href="#home" className={styles.logo}>
          <span className={styles.logoIcon}>
            <HeartPulse size={22} />
          </span>
          {siteData.brandName}
        </a>

        <nav className={styles.navLinks}>
          <a href="#home">Home</a>
          <a href="#about">About</a>
          <a href="#services">Services</a>
          <a href="#contact">Contact</a>
        </nav>

        <a
          href={whatsappLink}
          target="_blank"
          rel="noreferrer"
          className={styles.navButton}
        >
          Book Appointment <ArrowUpRight size={17} />
        </a>

        <a
          href="#contact"
          className={styles.mobileMenu}
          aria-label="Go to contact"
        >
          <Menu size={24} />
        </a>
      </header>

      {/* HERO SECTION */}
      <section className={styles.hero} id="home">
        <div className={styles.heroContent}>
          <motion.div
            initial="hidden"
            animate="visible"
            variants={fadeUp}
            transition={{ duration: 0.7 }}
          >
            <div className={styles.eyebrow}>
              <Sparkles size={15} />
              {hero.eyebrow}
            </div>

            <h1>{hero.heading}</h1>

            <p className={styles.heroDescription}>{hero.description}</p>

            <div className={styles.heroActions}>
              <a
                href={whatsappLink}
                target="_blank"
                rel="noreferrer"
                className={styles.primaryButton}
              >
                {hero.primaryButton}
                <ArrowUpRight size={18} />
              </a>

              <a href="#services" className={styles.secondaryButton}>
                {hero.secondaryButton}
                <ArrowRight size={17} />
              </a>
            </div>

            <div className={styles.trustLine}>
              <ShieldCheck size={19} />
              <span>Professional Care • Patient First</span>
            </div>
          </motion.div>
        </div>

        {/* MEDICAL VISUAL */}
        <motion.div
          className={styles.visualArea}
          initial={{ opacity: 0, scale: 0.85 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, delay: 0.2 }}
        >
          <div className={`${styles.orbit} ${styles.orbitOne}`} />
          <div className={`${styles.orbit} ${styles.orbitTwo}`} />

          <div className={styles.medicalOrb}>
            <div className={styles.orbGlow} />
            <HeartPulse size={100} strokeWidth={1.1} />
          </div>

          <div className={`${styles.floatCard} ${styles.cardTop}`}>
            <span className={styles.floatIcon}>
              <Activity size={19} />
            </span>
            <div>
              <strong>Patient Focused</strong>
              <small>Care comes first</small>
            </div>
          </div>

          <div className={`${styles.floatCard} ${styles.cardBottom}`}>
            <span className={styles.floatIcon}>
              <ShieldCheck size={19} />
            </span>
            <div>
              <strong>Modern Healthcare</strong>
              <small>Personalized approach</small>
            </div>
          </div>

          <div className={styles.visualCaption}>
            <span>01 / HEALTHCARE EXPERIENCE</span>
            <span>DESIGNED AROUND YOU</span>
          </div>
        </motion.div>

        <div className={styles.heroFooter}>
          <span>MEDICAL EXCELLENCE</span>
          <span>TRUST · CARE · WELLNESS</span>
          <span>SCROLL TO EXPLORE ↓</span>
        </div>
      </section>

      {/* ABOUT DOCTOR */}
      <section className={styles.about} id="about">
        <motion.div
          className={styles.aboutHeading}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={fadeUp}
        >
          <span className={styles.sectionLabel}>MEET YOUR DOCTOR</span>

          <h2>
            Healthcare built on
            <span> trust and understanding.</span>
          </h2>
        </motion.div>

        <div className={styles.doctorCard}>
          <div className={styles.doctorVisual}>
            <div className={styles.doctorVisualIcon}>
              <Stethoscope size={70} strokeWidth={1} />
            </div>
            <span>YOUR HEALTHCARE PARTNER</span>
          </div>

          <div className={styles.doctorInfo}>
            <span className={styles.sectionLabel}>PROFESSIONAL PROFILE</span>

            <h3>{doctor.name}</h3>

            <p className={styles.designation}>{doctor.designation}</p>

            <p>{doctor.description}</p>

            <div className={styles.doctorDetails}>
              <span>
                <HeartPulse size={17} />
                {doctor.specialty}
              </span>

              <span>
                <ShieldCheck size={17} />
                Patient-focused care
              </span>
            </div>

            <a href="#contact" className={styles.textLink}>
              Contact the clinic <ArrowRight size={17} />
            </a>
          </div>
        </div>
      </section>

      {/* MEDICAL SERVICES */}
      <section className={styles.services} id="services">
        <div className={styles.sectionHeader}>
          <div>
            <span className={styles.sectionLabel}>WHAT WE OFFER</span>
            <h2>Healthcare services.</h2>
          </div>

          <p>
            Explore the services available at our clinic. Contact us for more
            information.
          </p>
        </div>

        <div className={styles.serviceGrid}>
          {services.map((service, index) => {
            const Icon = iconMap[service.icon] || Stethoscope;

            return (
              <motion.article
                key={service.number}
                className={styles.serviceCard}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                variants={fadeUp}
                transition={{ delay: index * 0.12 }}
              >
                <div className={styles.serviceTop}>
                  <span>{service.number}</span>
                  <Icon size={30} strokeWidth={1.5} />
                </div>

                <h3>{service.title}</h3>

                <p>{service.description}</p>

                <a href="#contact" aria-label={`Ask about ${service.title}`}>
                  <ArrowUpRight size={22} />
                </a>
              </motion.article>
            );
          })}
        </div>
      </section>

      {/* CONTACT SECTION */}
      <section className={styles.contact} id="contact">
        <div className={styles.contactContent}>
          <span className={styles.sectionLabel}>LETs CONNECT</span>

          <h2>
            Your next step towards
            <span> better care.</span>
          </h2>

          <p>Contact our clinic to ask questions or request an appointment.</p>

          <a
            href={whatsappLink}
            target="_blank"
            rel="noreferrer"
            className={styles.primaryButton}
          >
            <CalendarDays size={19} />
            Request an Appointment
            <ArrowUpRight size={18} />
          </a>
        </div>

        <div className={styles.contactDetails}>
          <div>
            <Phone />
            <span>{clinic.phone}</span>
          </div>

          <div>
            <MapPin />
            <span>{clinic.address}</span>
          </div>

          <div>
            <Clock3 />
            <span>{clinic.timings}</span>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className={styles.footer}>
        <a href="#home" className={styles.logo}>
          <span className={styles.logoIcon}>
            <HeartPulse size={21} />
          </span>
          {siteData.brandName}
        </a>

        <p>Healthcare with care, trust and compassion.</p>

        <span>
          Copyright {new Date().getFullYear()} {siteData.brandName}. All rights
          reserved.
        </span>
      </footer>
    </main>
  );
}
