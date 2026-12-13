/* =========================================
   MEDILAUNCH — SPECIALTY ENGINE
   Change activeSpecialtyKey to customize.
========================================= */

// CHANGE ONLY THIS VALUE FOR A NEW SPECIALTY:
//
// "general"
// "cardiology"
// "dentistry"
// "gastroenterology"
// "dermatology"
// "radiology"

const activeSpecialtyKey = "general";

// =========================================
// SPECIALTY PRESETS
// =========================================

const specialtyPresets = {
  general: {
    specialty: "General Medicine",
    eyebrow: "PERSONALIZED HEALTHCARE",

    heading: "Your Health Deserves",
    highlight: "Exceptional Care.",

    description:
      "Discover a more personal approach to healthcare with professional guidance and patient-focused care.",

    theme: {
      primary: "#123B52",
      secondary: "#16B8A6",
      accent: "#B6F3E9",
      background: "#F8FBFC",
      glow: "#D9F7F1",
    },

    services: [
      {
        number: "01",
        title: "Medical Consultation",
        description:
          "Personalized consultations focused on understanding your health concerns.",
        icon: "consultation",
      },
      {
        number: "02",
        title: "Preventive Healthcare",
        description:
          "Health guidance and preventive care tailored to your needs.",
        icon: "health",
      },
      {
        number: "03",
        title: "Patient Care",
        description:
          "Ongoing support and guidance throughout your healthcare journey.",
        icon: "care",
      },
    ],
  },

  cardiology: {
    specialty: "Cardiology",
    eyebrow: "ADVANCED HEARTCARE",

    heading: "Your Heart Deserves",
    highlight: "Dedicated Care.",

    description:
      "Explore professional cardiovascular consultation and personalized heart health guidance.",

    theme: {
      primary: "#18354D",
      secondary: "#E05B70",
      accent: "#FFE0E5",
      background: "#FCF8F9",
      glow: "#FFE7EC",
    },

    services: [
      {
        number: "01",
        title: "Cardiac Consultation",
        description:
          "Professional consultation for cardiovascular health concerns.",
        icon: "consultation",
      },
      {
        number: "02",
        title: "Heart Health Assessment",
        description:
          "Individualized discussion of cardiovascular health and risk factors.",
        icon: "health",
      },
      {
        number: "03",
        title: "Follow-up Care",
        description:
          "Ongoing consultation and guidance for your heart health journey.",
        icon: "care",
      },
    ],
  },

  dentistry: {
    specialty: "Dentistry",
    eyebrow: "CONFIDENT DENTAL CARE",

    heading: "Your Smile Deserves",
    highlight: "The Best Care.",

    description:
      "Discover personalized dental care with a focus on oral health, comfort and confident smiles.",

    theme: {
      primary: "#16475B",
      secondary: "#1DAE9B",
      accent: "#D5F7ED",
      background: "#F7FCFB",
      glow: "#DDF9F1",
    },

    services: [
      {
        number: "01",
        title: "Dental Consultation",
        description:
          "Discuss your dental concerns and explore suitable care options.",
        icon: "consultation",
      },
      {
        number: "02",
        title: "Oral Healthcare",
        description: "Guidance on maintaining healthy teeth and gums.",
        icon: "health",
      },
      {
        number: "03",
        title: "Restorative Dental Care",
        description:
          "Consultation about available restorative dental care options.",
        icon: "care",
      },
    ],
  },

  gastroenterology: {
    specialty: "Gastroenterology",
    eyebrow: "PERSONALIZED DIGESTIVE CARE",

    heading: "Better Digestive Health",
    highlight: "Starts With Care.",

    description:
      "Professional consultation and personalized guidance for digestive and gastrointestinal health concerns.",

    theme: {
      primary: "#264A47",
      secondary: "#8DAD70",
      accent: "#E5F0D9",
      background: "#FAFCF7",
      glow: "#EAF4DD",
    },

    services: [
      {
        number: "01",
        title: "Digestive Consultation",
        description:
          "Discuss digestive health concerns with a healthcare professional.",
        icon: "consultation",
      },
      {
        number: "02",
        title: "Gastrointestinal Assessment",
        description:
          "Personalized assessment of gastrointestinal health concerns.",
        icon: "health",
      },
      {
        number: "03",
        title: "Follow-up Guidance",
        description: "Ongoing consultation and guidance for digestive health.",
        icon: "care",
      },
    ],
  },

  dermatology: {
    specialty: "Dermatology",
    eyebrow: "PERSONALIZED SKINCARE",

    heading: "Healthy Skin Starts",
    highlight: "With Expert Care.",

    description:
      "Explore professional skin health consultations and personalized dermatological guidance.",

    theme: {
      primary: "#443958",
      secondary: "#AD83C9",
      accent: "#F0E4F7",
      background: "#FCFAFD",
      glow: "#F2E7F8",
    },

    services: [
      {
        number: "01",
        title: "Skin Consultation",
        description: "Discuss skin health concerns and available care options.",
        icon: "consultation",
      },
      {
        number: "02",
        title: "Skin Health Assessment",
        description: "Personalized guidance for common skin health concerns.",
        icon: "health",
      },
      {
        number: "03",
        title: "Dermatology Follow-up",
        description:
          "Continued professional guidance for your skin health journey.",
        icon: "care",
      },
    ],
  },

  radiology: {
    specialty: "Radiology",
    eyebrow: "MODERN DIAGNOSTIC CARE",

    heading: "Clearer Insights",
    highlight: "Through Diagnostics.",

    description:
      "Discover professional diagnostic imaging information and patient-focused support.",

    theme: {
      primary: "#193D63",
      secondary: "#399BD0",
      accent: "#D9EEFC",
      background: "#F7FAFD",
      glow: "#DCEEFF",
    },

    services: [
      {
        number: "01",
        title: "Diagnostic Consultation",
        description:
          "Information and guidance about diagnostic imaging services.",
        icon: "consultation",
      },
      {
        number: "02",
        title: "Imaging Information",
        description:
          "Learn about available diagnostic imaging options at the clinic.",
        icon: "health",
      },
      {
        number: "03",
        title: "Patient Preparation",
        description:
          "Guidance about preparation requirements for diagnostic procedures.",
        icon: "care",
      },
    ],
  },
};

// =========================================
// ACTIVE SPECIALTY
// =========================================

const activeSpecialty =
  specialtyPresets[activeSpecialtyKey] || specialtyPresets.general;

// =========================================
// DOCTOR CONFIGURATION
// Edit these details for every new doctor.
// =========================================

const doctor = {
  name: "Dr. Ayesha Rahman",

  designation: "Consultant Physician",

  specialty: activeSpecialty.specialty,

  specialtyKey: activeSpecialtyKey,

  description:
    "Dedicated to providing personalized, compassionate and modern healthcare for every patient.",

  experience: "",

  qualifications: [],

  languages: ["English", "Urdu"],

  image: "",

  profileLabel: "YOUR HEALTHCARE PARTNER",
};

// =========================================
// CLINIC CONFIGURATION
// =========================================

const clinic = {
  name: "MediCare Clinic",

  address: "Your clinic address, Lahore, Pakistan",

  timings: "Monday - Saturday | 4 PM - 9 PM",

  phone: "+923000000000",

  email: "hello@example.com",

  whatsapp: "923000000000",

  mapUrl: "",
};

// =========================================
// WEBSITE CONFIGURATION
// =========================================

const siteData = {
  brandName: "MediCare",

  doctor,

  clinic,

  hero: {
    eyebrow: activeSpecialty.eyebrow,

    heading: activeSpecialty.heading,

    highlight: activeSpecialty.highlight,

    description: activeSpecialty.description,

    primaryButton: "Book an Appointment",

    secondaryButton: "Explore Services",
  },

  profile: {
    eyebrow: "MEET YOUR DOCTOR",

    heading: "Healthcare built on",

    highlight: "trust and understanding.",

    description:
      "Experience professional healthcare with a personalized approach focused on your individual needs.",

    cardLabel: "PROFESSIONAL PROFILE",
  },

  services: activeSpecialty.services,

  servicesSection: {
    eyebrow: "WHAT WE OFFER",

    heading: "Healthcare services.",

    description:
      "Explore the services available at our clinic. Contact us for more information.",
  },

  contact: {
    eyebrow: "LET'S CONNECT",

    heading: "Your next step towards",

    highlight: "better care.",

    description:
      "Contact our clinic to ask questions or request an appointment.",

    button: "Request an Appointment",
  },

  theme: activeSpecialty.theme,

  animations: {
    enabled: true,

    heroDuration: 0.8,

    revealDuration: 0.7,

    staggerDelay: 0.12,
  },

  seo: {
    title: `${doctor.name} | ${activeSpecialty.specialty} | MediCare`,

    description: activeSpecialty.description,

    keywords: [
      doctor.name,
      activeSpecialty.specialty,
      "Doctor",
      "Medical Clinic",
      "Healthcare",
      "Appointments",
    ],
  },
};

export default siteData;
