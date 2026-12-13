"use client";

import { useState } from "react";
import {
  User,
  Phone,
  MessageSquare,
  ArrowUpRight,
  ShieldCheck,
  CalendarDays,
} from "lucide-react";

import styles from "./AppointmentForm.module.css";

export default function AppointmentForm({ doctor, clinic, theme }) {
  const [form, setForm] = useState({
    patientName: "",
    phone: "",
    message: "",
  });

  const [error, setError] = useState("");

  const updateField = (e) => {
    const { name, value } = e.target;

    setForm((previous) => ({
      ...previous,
      [name]: value,
    }));

    setError("");
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const whatsappNumber = clinic.whatsapp?.replace(/\D/g, "");

    if (!whatsappNumber) {
      setError("The clinic WhatsApp number has not been configured.");
      return;
    }

    if (!form.patientName.trim() || !form.phone.trim()) {
      setError("Please enter your name and phone number.");
      return;
    }

    const whatsappMessage = `
Assalam-o-Alaikum!

I would like to request an appointment.

Doctor: ${doctor.name}
Specialty: ${doctor.specialty}
Clinic: ${clinic.name}
Clinic Address: ${clinic.address}

Patient Name: ${form.patientName.trim()}
Phone Number: ${form.phone.trim()}

Additional Message:
${form.message.trim() || "No additional message."}

Please contact me regarding appointment availability.

Thank you.
    `.trim();

    const whatsappUrl = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(
      whatsappMessage,
    )}`;

    window.open(whatsappUrl, "_blank", "noopener,noreferrer");
  };

  return (
    <section
      className={styles.bookingSection}
      id="appointment"
      style={{
        "--booking-primary": theme?.primary || "#123B52",
        "--booking-secondary": theme?.secondary || "#3498DB",
      }}
    >
      <div className={styles.bookingContainer}>
        {/* LEFT INFORMATION */}
        <div className={styles.bookingInfo}>
          <span className={styles.eyebrow}>
            <CalendarDays size={16} />
            APPOINTMENT REQUEST
          </span>

          <h2>
            Your health journey
            <span> starts here.</span>
          </h2>

          <p>
            Request an appointment with {doctor.name}. Our clinic will help you
            with the next steps.
          </p>

          <div className={styles.bookingFeature}>
            <span>
              <ShieldCheck />
            </span>

            <div>
              <strong>Personalized Care</strong>
              <small>Every patient matters.</small>
            </div>
          </div>

          <div className={styles.bookingFeature}>
            <span>
              <MessageSquare />
            </span>

            <div>
              <strong>Direct WhatsApp Contact</strong>
              <small>Connect with the clinic easily.</small>
            </div>
          </div>
        </div>

        {/* APPOINTMENT FORM */}
        <form className={styles.bookingForm} onSubmit={handleSubmit}>
          <div className={styles.formHeader}>
            <span>BOOK YOUR VISIT</span>
            <h3>Request an appointment</h3>
            <p>Enter your details below.</p>
          </div>

          {/* PATIENT NAME */}
          <div className={styles.formGroup}>
            <label htmlFor="patientName">Patient Name</label>

            <div className={styles.inputWrapper}>
              <User size={18} />

              <input
                id="patientName"
                type="text"
                name="patientName"
                placeholder="Enter your full name"
                value={form.patientName}
                onChange={updateField}
                autoComplete="name"
                required
              />
            </div>
          </div>

          {/* PHONE NUMBER */}
          <div className={styles.formGroup}>
            <label htmlFor="patientPhone">Phone Number</label>

            <div className={styles.inputWrapper}>
              <Phone size={18} />

              <input
                id="patientPhone"
                type="tel"
                name="phone"
                placeholder="+92 3XX XXXXXXX"
                value={form.phone}
                onChange={updateField}
                autoComplete="tel"
                required
              />
            </div>
          </div>

          {/* OPTIONAL MESSAGE */}
          <div className={styles.formGroup}>
            <label htmlFor="patientMessage">
              Additional Message (Optional)
            </label>

            <div className={styles.messageWrapper}>
              <MessageSquare size={18} />

              <textarea
                id="patientMessage"
                name="message"
                placeholder="How can we help you?"
                rows={4}
                value={form.message}
                onChange={updateField}
              />
            </div>
          </div>

          {error && <p className={styles.errorMessage}>{error}</p>}

          <button type="submit" className={styles.submitButton}>
            Send Appointment Request
            <ArrowUpRight size={19} />
          </button>

          <div className={styles.privacyNote}>
            <ShieldCheck size={15} />

            <span>
              Your request will open directly in WhatsApp. Sending it does not
              confirm an appointment.
            </span>
          </div>
        </form>
      </div>
    </section>
  );
}
