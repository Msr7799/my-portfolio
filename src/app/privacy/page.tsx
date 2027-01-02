import type { Metadata } from "next";
import PrivacyContent from "@/components/PrivacyContent";

export const metadata: Metadata = {
  title: "Privacy Policy | Mohamed Alromaihi",
  description: "How this portfolio website handles visitor data, cookies, analytics, and advertising.",
  alternates: {
    canonical: "/privacy", languages: {en:"/privacy",ar:"/ar/privacy"},
  },
};

export default function PrivacyPage() {
  return <PrivacyContent />;
}
