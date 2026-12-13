const siteData = {
  // BRAND CONFIGURATION
  brandName: "MediCare",

  // DOCTOR INFORMATION
  doctor: {
    name: "Dr. Ayesha Rahman",
    designation: "Consultant Physician",
    specialty: "General Medicine",

    description:
      "Dedicated to providing personalized, compassionate and modern healthcare for every patient.",

    experience: "",
    qualifications: [],
    languages: [],

    // Add the doctor's actual photo inside public/images/
    // Example: /images/doctor.jpg
    image: "/images/doctor.jpg",

    profileLabel: "YOUR HEALTHCARE PARTNER",
  },

  // CLINIC INFORMATION
  clinic: {
    name: "MediCare Clinic",

    address: "Your clinic address, Lahore, Pakistan",

    timings: "Monday - Saturday | 4 PM - 9 PM",

    phone: "+923000000000",

    email: "hello@example.com",

    // International format without + or spaces
    whatsapp: "923000000000",

    // Optional Google Maps URL
    mapUrl: "",
  },

  // HERO SECTION
  hero: {
    eyebrow: "PERSONALIZED HEALTHCARE",

    heading: "Your Health Deserves",

    highlight: "Exceptional Care.",

    description:
      "Discover a more personal approach to healthcare with professional guidance and patient-focused care.",

    primaryButton: "Book an Appointment",

    secondaryButton: "Explore Services",
  },

  // DOCTOR PROFILE SECTION
  profile: {
    eyebrow: "MEET YOUR DOCTOR",

    heading: "Healthcare built on",

    highlight: "trust and understanding.",

    description:
      "Experience professional healthcare with a personalized approach focused on your individual needs.",

    cardLabel: "PROFESSIONAL PROFILE",
  },

  // SERVICES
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

  servicesSection: {
    eyebrow: "WHAT WE OFFER",
    heading: "Healthcare services.",
    description:
      "Explore the services available at our clinic. Contact us for more information.",
  },

  // CONTACT SECTION
  contact: {
    eyebrow: "LET'S CONNECT",

    heading: "Your next step towards",

    highlight: "better care.",

    description:
      "Contact our clinic to ask questions or request an appointment.",

    button: "Request an Appointment",
  },

  // THEME
  theme: {
    primary: "#123B52",
    secondary: "#16B8A6",
    accent: "#B6F3E9",
    background: "#F8FBFC",
  },

  // ANIMATION CONFIGURATION
  animations: {
    enabled: true,

    heroDuration: 0.8,

    revealDuration: 0.7,

    staggerDelay: 0.12,
  },

  // SEO
  seo: {
    title: "Dr. Ayesha Rahman | MediCare",

    description:
      "Discover professional healthcare services and appointment information.",

    keywords: [
      "Doctor",
      "Medical Clinic",
      "Healthcare",
      "General Medicine",
      "Appointments",
    ],
  },
};

export default siteData;
