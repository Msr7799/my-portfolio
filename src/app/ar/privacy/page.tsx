import type { Metadata } from "next";
import PrivacyContent from "@/components/PrivacyContent";

export const metadata: Metadata = {
  title: "سياسة الخصوصية | محمد الرميحي",
  description: "سياسة الخصوصية وملفات تعريف الارتباط والتحليلات في موقع محمد الرميحي.",
  alternates: {
    canonical: "/ar/privacy", languages: {en:"/privacy",ar:"/ar/privacy"},
  },
};

export default function PrivacyPage() {
  return <PrivacyContent />;
}
