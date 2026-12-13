import "./globals.css";
import siteData from "@/data/siteData";

export const metadata = {
  title: siteData.seo.title,
  description: siteData.seo.description,
  applicationName: "MediLaunch",
  keywords: [
    "Doctor",
    "Medical Clinic",
    "Healthcare",
    siteData.doctor.specialty,
    "Appointments",
  ],
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
