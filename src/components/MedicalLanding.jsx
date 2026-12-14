"use client";

import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";
import AppointmentForm from "./AppointmentForm";
import ClinicMap from "./ClinicMap";
import MedicalScene from "./MedicalScene";
import siteData from "@/data/siteData";
import styles from "./MedicalLanding.module.css";

import {
  Brain,
  Baby,
  Bone,
  Eye,
  Ear,
  Wind,
  Droplets,
  Scan,
  Smile,
  Venus,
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
  Mail,
  Globe,
  CheckCircle2,
} from "lucide-react";

// SERVICE ICONS
const iconMap = {
  consultation: Stethoscope,
  health: HeartPulse,
  care: Activity,
};

// SPECIALTY ICONS
const specialtyIconMap = {
  general: Stethoscope,
  cardiology: HeartPulse,
  dentistry: Smile,
  gastroenterology: Activity,
  dermatology: Sparkles,
  radiology: Scan,
  neurology: Brain,
  pediatrics: Baby,
  orthopedics: Bone,
  gynecology: Venus,
  ophthalmology: Eye,
  ent: Ear,
  pulmonology: Wind,
  urology: Droplets,
  endocrinology: Activity,
  nephrology: Activity,
  oncology: ShieldCheck,
  psychiatry: Brain,
};

// ANIMATION VARIANTS
const createAnimations = (reduceMotion) => ({
  fadeUp: {
    hidden: {
      opacity: 0,
      y: reduceMotion ? 0 : 35,
    },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: reduceMotion ? 0 : 0.75,
        ease: "easeOut",
      },
    },
  },

  fadeLeft: {
    hidden: {
      opacity: 0,
      x: reduceMotion ? 0 : -35,
    },
    visible: {
      opacity: 1,
      x: 0,
      transition: {
        duration: reduceMotion ? 0 : 0.75,
        ease: "easeOut",
      },
    },
  },

  fadeRight: {
    hidden: {
      opacity: 0,
      x: reduceMotion ? 0 : 35,
    },
    visible: {
      opacity: 1,
      x: 0,
      transition: {
        duration: reduceMotion ? 0 : 0.75,
        ease: "easeOut",
      },
    },
  },

  stagger: {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: reduceMotion ? 0 : 0.13,
      },
    },
  },
});

export default function MedicalLanding() {
  const reduceMotion = useReducedMotion();

  const {
    doctor,
    clinic,
    hero,
    profile,
    services,
    servicesSection,
    contact,
    theme,
    animations,
  } = siteData;

  const SpecialtyIcon = specialtyIconMap[doctor.specialtyKey] || Stethoscope;

  const animation = createAnimations(reduceMotion);

  const motionEnabled = animations?.enabled !== false && !reduceMotion;

  // WHATSAPP LINK
  const whatsappNumber = clinic.whatsapp?.replace(/\D/g, "");

  const whatsappLink = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(
    `Assalam-o-Alaikum, I would like to request an appointment with ${doctor.name}.`,
  )}`;

  // CONTACT LINKS
  const phoneLink = `tel:${clinic.phone}`;
  const emailLink = `mailto:${clinic.email}`;

  // APPOINTMENT FORM ANCHOR
  const appointmentLink = "#appointment";

  // GOOGLE MAPS DIRECTIONS LINK
  const mapLocation = clinic.mapQuery || clinic.address || clinic.name;

  const mapLink =
    clinic.mapUrl ||
    `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(
      mapLocation,
    )}`;

  // SCROLL ANIMATIONS
  const reveal = {
    initial: motionEnabled ? "hidden" : "visible",
    whileInView: "visible",
    viewport: {
      once: true,
      amount: 0.15,
    },
  };

  return (
    <main
      className={`${styles.page} ${styles.specialtyTheme}`}
      style={{
        "--primary": theme.primary,
        "--secondary": theme.secondary,
        "--accent": theme.accent,
        "--background": theme.background,
        "--specialty-glow": theme.glow,
      }}
    >
      {/* =================================
          NAVIGATION
      ================================= */}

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
          <a href="#location">Location</a>
        </nav>

        {/* NAVIGATION APPOINTMENT BUTTON */}
        <a href={appointmentLink} className={styles.navButton}>
          Book Appointment
          <ArrowUpRight size={17} />
        </a>

        <a
          href="#appointment"
          className={styles.mobileMenu}
          aria-label="Go to appointment form"
        >
          <Menu size={24} />
        </a>
      </header>

      {/* =================================
          HERO SECTION
      ================================= */}

      <section className={styles.hero} id="home">
        <div className={styles.heroContent}>
          <motion.div
            initial={motionEnabled ? "hidden" : "visible"}
            animate="visible"
            variants={animation.stagger}
          >
            <motion.div className={styles.eyebrow} variants={animation.fadeUp}>
              <Sparkles size={15} />
              {hero.eyebrow}
            </motion.div>

            <motion.h1 variants={animation.fadeUp}>
              {hero.heading} <span>{hero.highlight}</span>
            </motion.h1>

            <motion.p
              className={styles.heroDescription}
              variants={animation.fadeUp}
            >
              {hero.description}
            </motion.p>

            <motion.div
              className={styles.heroActions}
              variants={animation.fadeUp}
            >
              {/* HERO BUTTON GOES TO APPOINTMENT FORM */}
              <a href={appointmentLink} className={styles.primaryButton}>
                {hero.primaryButton}
                <ArrowUpRight size={18} />
              </a>

              <a href="#services" className={styles.secondaryButton}>
                {hero.secondaryButton}
                <ArrowRight size={17} />
              </a>
            </motion.div>

            <motion.div
              className={styles.trustLine}
              variants={animation.fadeUp}
            >
              <ShieldCheck size={19} />

              <span>Professional Care • Patient First</span>
            </motion.div>
          </motion.div>
        </div>

        {/* THREE.JS MEDICAL VISUAL */}

        <motion.div
          className={styles.visualArea}
          initial={motionEnabled ? { opacity: 0, scale: 0.85 } : false}
          animate={{ opacity: 1, scale: 1 }}
          transition={{
            duration: 1,
            delay: 0.2,
          }}
        >
          <div
            className={`${styles.threeScene} ${
              doctor.specialtyKey === "dentistry" ? styles.dentalScene : ""
            }`}
          >
            {doctor.specialtyKey === "dentistry" ? (
              <img
                src="/images/dental-hero.png"
                alt="Premium dental illustration featuring a tooth, dental mirror and digital tooth scan"
                className={styles.dentalHeroImage}
              />
            ) : (
              <MedicalScene
                className={styles.threeScene}
                specialty={doctor.specialtyKey}
                color={theme.secondary}
              />
            )}
          </div>

          <motion.div
            className={styles.sceneIcon}
            animate={
              motionEnabled
                ? {
                    y: [0, -9, 0],
                    scale: [1, 1.04, 1],
                  }
                : {}
            }
            transition={{
              duration: 4,
              repeat: Infinity,
              ease: "easeInOut",
            }}
          >
            {doctor.specialtyKey !== "dentistry" && (
              // Keep your existing specialty icon container here
              <SpecialtyIcon size={88} strokeWidth={1.1} />
            )}
          </motion.div>

          {/* FLOATING CARD 1 */}

          <motion.div
            className={`${styles.floatCard} ${styles.cardTop}`}
            animate={motionEnabled ? { y: [0, -10, 0] } : {}}
            transition={{
              duration: 4,
              repeat: Infinity,
              ease: "easeInOut",
            }}
          >
            <span className={styles.floatIcon}>
              <Activity size={19} />
            </span>

            <div>
              <strong>Patient Focused</strong>
              <small>Care comes first</small>
            </div>
          </motion.div>

          {/* FLOATING CARD 2 */}

          <motion.div
            className={`${styles.floatCard} ${styles.cardBottom}`}
            animate={motionEnabled ? { y: [0, 10, 0] } : {}}
            transition={{
              duration: 5,
              repeat: Infinity,
              ease: "easeInOut",
            }}
          >
            <span className={styles.floatIcon}>
              <ShieldCheck size={19} />
            </span>

            <div>
              <strong>Modern Healthcare</strong>
              <small>Personalized approach</small>
            </div>
          </motion.div>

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

      {/* =================================
          DOCTOR PROFILE
      ================================= */}

      <section className={styles.about} id="about">
        <motion.div
          className={styles.aboutHeading}
          {...reveal}
          variants={animation.fadeUp}
        >
          <span className={styles.sectionLabel}>{profile.eyebrow}</span>

          <h2>
            {profile.heading} <span>{profile.highlight}</span>
          </h2>

          <p className={styles.profileIntro}>{profile.description}</p>
        </motion.div>

        <motion.div
          className={styles.doctorCard}
          {...reveal}
          variants={animation.fadeUp}
        >
          {/* DOCTOR PHOTO */}

          <div className={styles.doctorVisual}>
            {doctor.image ? (
              <Image
                src={doctor.image}
                alt={doctor.name}
                fill
                sizes="(max-width: 768px) 90vw, 40vw"
                className={styles.doctorImage}
              />
            ) : (
              <div className={styles.doctorVisualIcon}>
                <Stethoscope size={75} strokeWidth={1} />
              </div>
            )}

            <div className={styles.doctorPhotoLabel}>
              <span>{doctor.profileLabel}</span>
            </div>
          </div>

          {/* DOCTOR DETAILS */}

          <div className={styles.doctorInfo}>
            <span className={styles.sectionLabel}>{profile.cardLabel}</span>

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

            {doctor.experience && (
              <div className={styles.profileExtra}>
                <CheckCircle2 size={17} />
                {doctor.experience}
              </div>
            )}

            {doctor.qualifications?.length > 0 && (
              <div className={styles.profileList}>
                <strong>Qualifications</strong>

                {doctor.qualifications.map((item, index) => (
                  <span key={index}>
                    <CheckCircle2 size={15} />
                    {item}
                  </span>
                ))}
              </div>
            )}

            {doctor.languages?.length > 0 && (
              <div className={styles.profileList}>
                <strong>Languages</strong>

                <span>
                  <Globe size={15} />
                  {doctor.languages.join(" · ")}
                </span>
              </div>
            )}

            {/* DIRECT WHATSAPP CONTACT */}
            <a
              href={whatsappLink}
              target="_blank"
              rel="noopener noreferrer"
              className={styles.textLink}
            >
              Contact the clinic
              <ArrowRight size={17} />
            </a>
          </div>
        </motion.div>
      </section>

      {/* =================================
          MEDICAL SERVICES
      ================================= */}

      <section className={styles.services} id="services">
        <motion.div
          className={styles.sectionHeader}
          {...reveal}
          variants={animation.fadeUp}
        >
          <div>
            <span className={styles.sectionLabel}>
              {servicesSection.eyebrow}
            </span>

            <h2>{servicesSection.heading}</h2>
          </div>

          <p>{servicesSection.description}</p>
        </motion.div>

        <motion.div
          className={styles.serviceGrid}
          initial={motionEnabled ? "hidden" : "visible"}
          whileInView="visible"
          viewport={{
            once: true,
            amount: 0.1,
          }}
          variants={animation.stagger}
        >
          {services.map((service, index) => {
            const Icon = iconMap[service.icon] || Stethoscope;

            return (
              <motion.article
                key={service.number}
                className={styles.serviceCard}
                variants={animation.fadeUp}
                whileHover={
                  motionEnabled
                    ? {
                        y: -10,
                        rotateX: 3,
                        rotateY: -3,
                        scale: 1.02,
                      }
                    : {}
                }
                transition={{
                  duration: 0.3,
                  delay: index * 0.04,
                }}
                style={{
                  transformStyle: "preserve-3d",
                }}
              >
                <div className={styles.serviceTop}>
                  <span>{service.number}</span>

                  <div className={styles.serviceIcon}>
                    <Icon size={30} strokeWidth={1.5} />
                  </div>
                </div>

                <h3>{service.title}</h3>

                <p>{service.description}</p>

                <a
                  href={whatsappLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`Ask about ${service.title}`}
                >
                  <span>Learn more</span>
                  <ArrowUpRight size={21} />
                </a>
              </motion.article>
            );
          })}
        </motion.div>
      </section>

      {/* =================================
          APPOINTMENT BOOKING
      ================================= */}

      <AppointmentForm doctor={doctor} clinic={clinic} theme={theme} />

      {/* =================================
          CONTACT SECTION
      ================================= */}

      <section className={styles.contact} id="contact">
        <motion.div
          className={styles.contactContent}
          {...reveal}
          variants={animation.fadeLeft}
        >
          <span className={styles.sectionLabel}>{contact.eyebrow}</span>

          <h2>
            {contact.heading} <span>{contact.highlight}</span>
          </h2>

          <p>{contact.description}</p>

          {/* CONTACT BUTTON GOES TO APPOINTMENT FORM */}
          <a href={appointmentLink} className={styles.primaryButton}>
            <CalendarDays size={19} />
            {contact.button}
            <ArrowUpRight size={18} />
          </a>
        </motion.div>

        <motion.div
          className={styles.contactDetails}
          {...reveal}
          variants={animation.fadeRight}
        >
          <a href={phoneLink}>
            <Phone />
            <span>{clinic.phone}</span>
          </a>

          <a href={emailLink}>
            <Mail />
            <span>{clinic.email}</span>
          </a>

          <a href={mapLink} target="_blank" rel="noopener noreferrer">
            <MapPin />
            <span>{clinic.address}</span>
          </a>

          <div>
            <Clock3 />
            <span>{clinic.timings}</span>
          </div>
        </motion.div>
      </section>

      {/* =================================
          CLINIC LOCATION MAP
      ================================= */}

      <ClinicMap clinic={clinic} theme={theme} />

      {/* =================================
          FOOTER
      ================================= */}

      <footer className={styles.footer}>
        <a href="#home" className={styles.logo}>
          <span className={styles.logoIcon}>
            <HeartPulse size={21} />
          </span>

          {siteData.brandName}
        </a>

        <p>Healthcare with care, trust and compassion.</p>

        <div className={styles.footerLinks}>
          <a href="#home">Home</a>
          <a href="#about">About</a>
          <a href="#services">Services</a>
          <a href="#appointment">Appointment</a>
          <a href="#location">Location</a>
        </div>

        <span>Copyright 2026 {siteData.brandName}. All rights reserved.</span>
      </footer>
    </main>
  );
}
