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

const activeSpecialtyKey = "dentistry"; // Change this value to switch specialties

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
        title: "General Dentistry",
        description:
          "Dental examinations, consultations, fillings and preventive oral healthcare.",
        icon: "consultation",
      },
      {
        number: "02",
        title: "Braces & Clear Aligners",
        description:
          "Orthodontic care, metal braces and clear aligner treatment options.",
        icon: "health",
      },
      {
        number: "03",
        title: "Dental Implants",
        description:
          "Dental implant consultation and treatment options for missing teeth.",
        icon: "care",
      },
      {
        number: "04",
        title: "Root Canal Treatment",
        description: "Treatment options for damaged or infected dental pulp.",
        icon: "health",
      },
      {
        number: "05",
        title: "Crowns, Bridges & Dentures",
        description: "Restorative options for damaged or missing teeth.",
        icon: "care",
      },
      {
        number: "06",
        title: "Teeth Whitening & Veneers",
        description: "Cosmetic dental treatments designed to enhance smiles.",
        icon: "consultation",
      },
      {
        number: "07",
        title: "Scaling & Polishing",
        description: "Professional dental cleaning and oral hygiene services.",
        icon: "health",
      },
      {
        number: "08",
        title: "Pediatric Dentistry",
        description: "Dental care and treatment options for children.",
        icon: "care",
      },
      {
        number: "09",
        title: "Facial Aesthetics",
        description:
          "Aesthetic services including selected skin and facial treatments.",
        icon: "consultation",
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
    eyebrow: "SKIN, HAIR & NAIL HEALTHCARE",

    heading: "Healthy Skin Starts",
    highlight: "With Expert Care.",

    description:
      "Discover personalized dermatological consultations and professional guidance for skin, hair and nail health.",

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
        description: "Professional consultation for skin health concerns.",
        icon: "consultation",
      },
      {
        number: "02",
        title: "Hair & Scalp Care",
        description: "Consultation about hair and scalp health concerns.",
        icon: "health",
      },
      {
        number: "03",
        title: "Nail Health",
        description: "Professional guidance for common nail health concerns.",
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

  // =========================================
  // NEUROLOGY
  // =========================================

  neurology: {
    specialty: "Neurology",
    eyebrow: "ADVANCED BRAIN & NERVE CARE",
    heading: "Your Brain Deserves",
    highlight: "Specialized Care.",
    description:
      "Explore professional neurological consultations and personalized guidance for brain and nervous system health.",
    theme: {
      primary: "#28365C",
      secondary: "#8589E8",
      accent: "#E4E5FF",
      background: "#F9F9FE",
      glow: "#E8E8FF",
    },
    services: [
      {
        number: "01",
        title: "Neurological Consultation",
        description: "Consultation for neurological health concerns.",
        icon: "consultation",
      },
      {
        number: "02",
        title: "Neurological Assessment",
        description: "Professional assessment of nervous system concerns.",
        icon: "health",
      },
      {
        number: "03",
        title: "Follow-up Care",
        description: "Continued guidance for neurological healthcare.",
        icon: "care",
      },
    ],
  },

  // =========================================
  // PEDIATRICS
  // =========================================

  pediatrics: {
    specialty: "Pediatrics",
    eyebrow: "CARE FOR LITTLE ONES",
    heading: "Growing Healthy",
    highlight: "Starts With Care.",
    description:
      "Patient-focused healthcare and professional guidance for infants, children and growing families.",
    theme: {
      primary: "#24516B",
      secondary: "#E5A64F",
      accent: "#FFF0D5",
      background: "#FFFCF6",
      glow: "#FFF0D9",
    },
    services: [
      {
        number: "01",
        title: "Child Consultation",
        description: "Professional consultation for children's health.",
        icon: "consultation",
      },
      {
        number: "02",
        title: "Child Health Guidance",
        description: "Guidance on children's general health and development.",
        icon: "health",
      },
      {
        number: "03",
        title: "Growth Monitoring",
        description: "Consultation about children's growth and development.",
        icon: "care",
      },
    ],
  },

  // =========================================
  // ORTHOPEDICS
  // =========================================

  orthopedics: {
    specialty: "Orthopedics",
    eyebrow: "BONE & JOINT HEALTH",
    heading: "Move Better",
    highlight: "Live Better.",
    description:
      "Explore professional orthopedic consultation for bone, joint and musculoskeletal concerns.",
    theme: {
      primary: "#354D58",
      secondary: "#D18A48",
      accent: "#F9E5CF",
      background: "#FCFAF7",
      glow: "#FBEAD9",
    },
    services: [
      {
        number: "01",
        title: "Orthopedic Consultation",
        description: "Consultation for bone and joint concerns.",
        icon: "consultation",
      },
      {
        number: "02",
        title: "Joint Health Assessment",
        description: "Professional evaluation of musculoskeletal concerns.",
        icon: "health",
      },
      {
        number: "03",
        title: "Recovery Guidance",
        description: "Guidance about orthopedic recovery and follow-up care.",
        icon: "care",
      },
    ],
  },

  // =========================================
  // GYNECOLOGY
  // =========================================

  gynecology: {
    specialty: "Obstetrics & Gynecology",
    eyebrow: "WOMEN'S HEALTHCARE",
    heading: "Your Wellbeing",
    highlight: "Comes First.",
    description:
      "Personalized women's healthcare consultations with a focus on comfort, understanding and professional care.",
    theme: {
      primary: "#633C57",
      secondary: "#D47DA9",
      accent: "#F9E2EE",
      background: "#FDF9FC",
      glow: "#FBE7F1",
    },
    services: [
      {
        number: "01",
        title: "Women's Health Consultation",
        description: "Professional consultation for women's health concerns.",
        icon: "consultation",
      },
      {
        number: "02",
        title: "Maternal Health Guidance",
        description: "Consultation about pregnancy and maternal healthcare.",
        icon: "health",
      },
      {
        number: "03",
        title: "Preventive Care",
        description: "Personalized preventive women's healthcare guidance.",
        icon: "care",
      },
    ],
  },

  // =========================================
  // OPHTHALMOLOGY
  // =========================================

  ophthalmology: {
    specialty: "Ophthalmology",
    eyebrow: "VISION & EYE CARE",
    heading: "See the World",
    highlight: "With Confidence.",
    description:
      "Explore professional eye consultations and personalized vision healthcare guidance.",
    theme: {
      primary: "#24475D",
      secondary: "#4BA9CE",
      accent: "#DDF3FA",
      background: "#F7FBFD",
      glow: "#DFF4FC",
    },
    services: [
      {
        number: "01",
        title: "Eye Consultation",
        description: "Professional consultation for eye health concerns.",
        icon: "consultation",
      },
      {
        number: "02",
        title: "Vision Assessment",
        description: "Information about available vision assessment services.",
        icon: "health",
      },
      {
        number: "03",
        title: "Eye Health Guidance",
        description: "Guidance on maintaining healthy vision.",
        icon: "care",
      },
    ],
  },

  // =========================================
  // ENT
  // =========================================

  ent: {
    specialty: "ENT Specialist",
    eyebrow: "EAR, NOSE & THROAT CARE",
    heading: "Better Everyday",
    highlight: "Starts With Care.",
    description:
      "Professional ENT consultations and personalized guidance for ear, nose and throat concerns.",
    theme: {
      primary: "#264C57",
      secondary: "#44B7A7",
      accent: "#D9F4EE",
      background: "#F8FCFB",
      glow: "#DDF7F0",
    },
    services: [
      {
        number: "01",
        title: "ENT Consultation",
        description: "Consultation for ear, nose and throat concerns.",
        icon: "consultation",
      },
      {
        number: "02",
        title: "Hearing & Sinus Assessment",
        description: "Information about available ENT assessments.",
        icon: "health",
      },
      {
        number: "03",
        title: "Follow-up Guidance",
        description: "Ongoing guidance for ENT healthcare concerns.",
        icon: "care",
      },
    ],
  },

  // =========================================
  // PULMONOLOGY
  // =========================================

  pulmonology: {
    specialty: "Pulmonology",
    eyebrow: "RESPIRATORY HEALTHCARE",
    heading: "Breathe Easier",
    highlight: "With Expert Care.",
    description:
      "Explore respiratory health consultations and professional guidance for lung-related concerns.",
    theme: {
      primary: "#204B63",
      secondary: "#43AFC6",
      accent: "#D9F2F7",
      background: "#F7FBFD",
      glow: "#DEF4F8",
    },
    services: [
      {
        number: "01",
        title: "Pulmonary Consultation",
        description: "Consultation for respiratory health concerns.",
        icon: "consultation",
      },
      {
        number: "02",
        title: "Respiratory Assessment",
        description: "Professional assessment of respiratory concerns.",
        icon: "health",
      },
      {
        number: "03",
        title: "Lung Health Guidance",
        description: "Personalized respiratory healthcare guidance.",
        icon: "care",
      },
    ],
  },

  // =========================================
  // UROLOGY
  // =========================================

  urology: {
    specialty: "Urology",
    eyebrow: "PERSONALIZED UROLOGICAL CARE",
    heading: "Your Health",
    highlight: "Matters Every Day.",
    description:
      "Professional consultation and guidance for urinary tract and urological health concerns.",
    theme: {
      primary: "#244B61",
      secondary: "#4C9CC4",
      accent: "#DCEFFA",
      background: "#F8FBFD",
      glow: "#E1F2FA",
    },
    services: [
      {
        number: "01",
        title: "Urology Consultation",
        description: "Consultation for urological health concerns.",
        icon: "consultation",
      },
      {
        number: "02",
        title: "Urinary Health Assessment",
        description: "Professional evaluation of urinary health concerns.",
        icon: "health",
      },
      {
        number: "03",
        title: "Follow-up Care",
        description: "Ongoing consultation and healthcare guidance.",
        icon: "care",
      },
    ],
  },

  // =========================================
  // ENDOCRINOLOGY
  // =========================================

  endocrinology: {
    specialty: "Endocrinology",
    eyebrow: "HORMONAL HEALTHCARE",
    heading: "Balance Your Health",
    highlight: "With Expert Care.",
    description:
      "Explore professional consultations for hormonal and endocrine health concerns.",
    theme: {
      primary: "#41406A",
      secondary: "#9183D6",
      accent: "#EAE5FC",
      background: "#FAF9FE",
      glow: "#ECE8FC",
    },
    services: [
      {
        number: "01",
        title: "Endocrine Consultation",
        description: "Consultation for hormonal health concerns.",
        icon: "consultation",
      },
      {
        number: "02",
        title: "Hormonal Health Assessment",
        description: "Professional evaluation of endocrine health concerns.",
        icon: "health",
      },
      {
        number: "03",
        title: "Follow-up Guidance",
        description: "Ongoing endocrine healthcare consultation.",
        icon: "care",
      },
    ],
  },

  // =========================================
  // NEPHROLOGY
  // =========================================

  nephrology: {
    specialty: "Nephrology",
    eyebrow: "KIDNEY HEALTHCARE",
    heading: "Care That Supports",
    highlight: "Your Kidney Health.",
    description:
      "Professional consultation and guidance for kidney and renal health concerns.",
    theme: {
      primary: "#304A62",
      secondary: "#659FC8",
      accent: "#DFEFF9",
      background: "#F8FBFD",
      glow: "#E3F2FA",
    },
    services: [
      {
        number: "01",
        title: "Renal Consultation",
        description: "Consultation for kidney health concerns.",
        icon: "consultation",
      },
      {
        number: "02",
        title: "Kidney Health Assessment",
        description: "Professional evaluation of renal health concerns.",
        icon: "health",
      },
      {
        number: "03",
        title: "Ongoing Care",
        description: "Continued consultation and renal healthcare guidance.",
        icon: "care",
      },
    ],
  },

  // =========================================
  // ONCOLOGY
  // =========================================

  oncology: {
    specialty: "Oncology",
    eyebrow: "COMPASSIONATE CANCER CARE",
    heading: "Care, Support",
    highlight: "And Understanding.",
    description:
      "Explore professional oncology consultation and compassionate support throughout the care journey.",
    theme: {
      primary: "#35465E",
      secondary: "#B57DB8",
      accent: "#F1E3F3",
      background: "#FCF9FC",
      glow: "#F4E8F5",
    },
    services: [
      {
        number: "01",
        title: "Oncology Consultation",
        description: "Professional consultation about cancer care.",
        icon: "consultation",
      },
      {
        number: "02",
        title: "Care Planning",
        description: "Discussion about appropriate care options.",
        icon: "health",
      },
      {
        number: "03",
        title: "Patient Support",
        description: "Compassionate guidance and follow-up support.",
        icon: "care",
      },
    ],
  },

  // =========================================
  // PSYCHIATRY
  // =========================================

  psychiatry: {
    specialty: "Psychiatry",
    eyebrow: "MENTAL WELLBEING MATTERS",
    heading: "Your Wellbeing",
    highlight: "Deserves Attention.",
    description:
      "Explore professional mental healthcare consultations in a respectful and supportive environment.",
    theme: {
      primary: "#344B59",
      secondary: "#6DAD9C",
      accent: "#DDF2EA",
      background: "#F8FCFA",
      glow: "#E1F5EC",
    },
    services: [
      {
        number: "01",
        title: "Psychiatric Consultation",
        description: "Professional consultation for mental health concerns.",
        icon: "consultation",
      },
      {
        number: "02",
        title: "Mental Health Assessment",
        description: "Individualized professional mental health assessment.",
        icon: "health",
      },
      {
        number: "03",
        title: "Ongoing Support",
        description: "Continued professional consultation and support.",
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
  name: "Dr. Saad Naveed",

  designation: "Dentist & Orthodontist",

  specialty: "Dentistry, Orthodontics & Aesthetic Dentistry",

  specialtyKey: activeSpecialtyKey,

  description:
    "Providing patient-focused dental care, orthodontic treatments and smile enhancement services at Dental Works & Aesthetics.",

  experience: "Professional dental care",

  qualifications: [
    "BDS",
    "MCPS – Orthodontics",
    "Certified in Dental Implants",
    "Advanced Aesthetic Dentistry Training",
  ],

  languages: ["English", "Urdu"],

  image: "",

  profileLabel: "DENTAL CARE PROFESSIONAL",
};

// =========================================
// CLINIC CONFIGURATION
// =========================================

const clinic = {
  name: "Dental Works & Aesthetics",

  address:
    "Shop No. 14–15, C Block, Bank Square Market, Model Town, Lahore, 54000, Pakistan",

  timings: "Monday – Saturday | 4:00 PM – 9:00 PM | Sunday Closed",

  // Provisional number from the Google Maps business listing.
  // Confirm with the clinic before publishing.
  phone: "+923249400054",

  email: "dentalworkslahore@gmail.com",

  whatsapp: "923249400054",

  mapQuery:
    "Dental Works & Aesthetics, Shop No. 14–15, C Block, Bank Square Market, Model Town, Lahore, Pakistan",

  mapEmbedUrl: "",

  mapUrl:
    "https://www.google.com/maps/place/Dental+Works+and+Aesthetics/@31.488081,74.2546562,9750m/data=!3m1!1e3!4m9!1m2!2m1!1sdentist+in+lahore!3m5!1s0x391904117f05d647:0xaf432cfdbe369de1!8m2!3d31.4880808!4d74.3267537",
};

// =========================================
// WEBSITE CONFIGURATION
// =========================================

const siteData = {
  brandName: "Dental Works & Aesthetics",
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
    eyebrow: "MEET OUR DENTAL TEAM",

    heading: "Creating healthier",

    highlight: "smiles with confidence.",

    description:
      "Discover personalized dental, orthodontic and aesthetic care in a welcoming environment for patients of all ages.",

    cardLabel: "OUR DENTAL PROFESSIONAL",
  },

  services: activeSpecialty.services,

  servicesSection: {
    eyebrow: "OUR DENTAL & AESTHETIC SERVICES",

    heading: "Complete care for your smile.",

    description:
      "Explore dental, orthodontic, restorative and facial aesthetic services available at our Lahore clinics.",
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
    title: "Dental Works & Aesthetics | Dentist in Lahore",

    description:
      "Explore dental care, braces, clear aligners, implants, cosmetic dentistry and facial aesthetic services at Dental Works & Aesthetics in Lahore.",

    keywords: [
      "Dental Works & Aesthetics",
      "Dentist in Lahore",
      "Dental Clinic Lahore",
      "Orthodontist Lahore",
      "Dental Implants Lahore",
      "Braces Lahore",
      "Teeth Whitening Lahore",
      "Cosmetic Dentistry",
      "Pediatric Dentistry",
    ],
  },
};

export default siteData;
