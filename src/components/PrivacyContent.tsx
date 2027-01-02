"use client";

import Link from "next/link";
import { useApp } from "@/context/AppContext";

const CONTACT_EMAIL = "MMALROMAIHI99@GMAIL.COM";

type Section = {
  title: string;
  body: string[];
  links?: { label: string; href: string }[];
};

type Copy = {
  title: string;
  updated: string;
  intro: string;
  back: string;
  switchLanguage: string;
  sections: Section[];
};

const copy: Record<"en" | "ar", Copy> = {
  en: {
    title: "Privacy Policy",
    updated: "Last updated: 31 December 2026",
    intro:
      "This policy covers the personal portfolio website of Mohamed Saud Alromaihi at portfolio-msr-bh.vercel.app. The website has no accounts and no registration.",
    back: "Back to the home page",
    switchLanguage: "العربية",
    sections: [
      {
        title: "Data stored in your browser",
        body: [
          "The website saves your theme and language choices, and a simple visit counter with the time of your last visit, in your browser's local storage. This data stays on your device and is not sent to us. You can delete it by clearing the site data in your browser.",
        ],
      },
      {
        title: "Analytics and hosting",
        body: [
          "The website is hosted on Vercel, which processes standard request data such as your IP address and browser type to deliver pages.",
          "Vercel Web Analytics is used to measure visits. It does not use cookies and reports aggregated information such as pages viewed, referrer, approximate location, device, and browser type.",
        ],
      },
      {
        title: "Weather widget",
        body: [
          "The header shows the weather in Bahrain. Your browser requests it directly from OpenWeather, which therefore receives your IP address. The website does not ask for your location.",
        ],
        links: [{ label: "OpenWeather privacy policy", href: "https://openweather.co.uk/privacy-policy" }],
      },
      {
        title: "Advertising and cookies",
        body: [
          "This website uses Google AdSense. Third-party vendors, including Google, use cookies to serve ads based on your previous visits to this website or other websites.",
          "Google's use of advertising cookies enables it and its partners to serve ads to you based on your visits to this and other sites on the internet. You can turn off personalised advertising in Google Ads Settings, or opt out of some third-party cookies at aboutads.info. You can also block or delete cookies in your browser settings.",
        ],
        links: [
          { label: "How Google uses data from sites that use its services", href: "https://policies.google.com/technologies/partner-sites" },
          { label: "Google Ads Settings", href: "https://adssettings.google.com" },
          { label: "aboutads.info opt-out", href: "https://www.aboutads.info/choices/" },
        ],
      },
      {
        title: "Contacting me",
        body: [
          "If you contact me by email, phone, or WhatsApp, I use the details you send only to reply to you. The contact form on the home page does not currently send or store what you type, so please use one of those channels.",
        ],
      },
      {
        title: "External links and changes",
        body: [
          "The website links to other projects and services, such as GitHub and WhatsApp, which follow their own privacy policies.",
          "This policy may be updated when the website changes. The date above shows the latest version.",
        ],
      },
    ],
  },
  ar: {
    title: "سياسة الخصوصية",
    updated: "آخر تحديث: 31 ديسمبر 2026",
    intro:
      "تشمل هذه السياسة الموقع الشخصي (البورتفوليو) الخاص بمحمد سعود الرميحي على portfolio-msr-bh.vercel.app. الموقع لا يحتوي على حسابات ولا يتطلب التسجيل.",
    back: "العودة إلى الصفحة الرئيسية",
    switchLanguage: "English",
    sections: [
      {
        title: "البيانات المحفوظة في متصفحك",
        body: [
          "يحفظ الموقع اختيارك للمظهر واللغة، وعدّاد زيارات بسيط مع وقت آخر زيارة، في التخزين المحلي لمتصفحك. تبقى هذه البيانات على جهازك ولا تُرسل إلينا، ويمكنك حذفها بمسح بيانات الموقع من المتصفح.",
        ],
      },
      {
        title: "التحليلات والاستضافة",
        body: [
          "الموقع مستضاف على Vercel، وهي تعالج بيانات الطلب المعتادة مثل عنوان IP ونوع المتصفح لعرض الصفحات.",
          "تُستخدم خدمة Vercel Web Analytics لقياس الزيارات. وهي لا تستخدم ملفات تعريف الارتباط وتعرض معلومات مجمّعة مثل الصفحات التي تمت زيارتها ومصدر الزيارة والموقع التقريبي ونوع الجهاز والمتصفح.",
        ],
      },
      {
        title: "أداة الطقس",
        body: [
          "يعرض رأس الصفحة حالة الطقس في البحرين. يطلبها متصفحك مباشرة من OpenWeather، ولذلك تستلم عنوان IP الخاص بك. الموقع لا يطلب تحديد موقعك.",
        ],
        links: [{ label: "سياسة خصوصية OpenWeather", href: "https://openweather.co.uk/privacy-policy" }],
      },
      {
        title: "الإعلانات وملفات تعريف الارتباط",
        body: [
          "يستخدم هذا الموقع Google AdSense. ويستخدم المورّدون الخارجيون، ومنهم Google، ملفات تعريف الارتباط لعرض الإعلانات بناءً على زياراتك السابقة لهذا الموقع أو لمواقع أخرى.",
          "يتيح استخدام Google لملفات تعريف الارتباط الإعلانية لها ولشركائها عرض الإعلانات لك بناءً على زياراتك لهذا الموقع ولمواقع أخرى على الإنترنت. يمكنك إيقاف الإعلانات المخصّصة من إعدادات إعلانات Google، أو إلغاء الاشتراك في بعض ملفات الأطراف الخارجية عبر aboutads.info، كما يمكنك حظر ملفات تعريف الارتباط أو حذفها من إعدادات متصفحك.",
        ],
        links: [
          { label: "كيف تستخدم Google البيانات من المواقع التي تستعمل خدماتها", href: "https://policies.google.com/technologies/partner-sites" },
          { label: "إعدادات إعلانات Google", href: "https://adssettings.google.com" },
          { label: "إلغاء الاشتراك عبر aboutads.info", href: "https://www.aboutads.info/choices/" },
        ],
      },
      {
        title: "التواصل معي",
        body: [
          "إذا تواصلت معي بالبريد أو الهاتف أو واتساب، أستخدم البيانات التي ترسلها للرد عليك فقط. نموذج التواصل في الصفحة الرئيسية لا يرسل ما تكتبه ولا يحفظه حالياً، لذا يرجى استخدام إحدى تلك الوسائل.",
        ],
      },
      {
        title: "الروابط الخارجية والتغييرات",
        body: [
          "يحتوي الموقع على روابط لمشاريع وخدمات أخرى مثل GitHub وواتساب، ولكل منها سياسة خصوصية خاصة.",
          "قد تُحدّث هذه السياسة عند تغيّر الموقع، ويوضّح التاريخ أعلاه أحدث نسخة.",
        ],
      },
    ],
  },
};

export default function PrivacyContent() {
  const { language, toggleLanguage, isRTL } = useApp();
  const text = copy[language];

  return (
    <main className={`mx-auto w-full max-w-3xl px-6 py-10 sm:px-8 sm:py-16 ${isRTL ? "font-cairo" : ""}`}>
      <div className="mb-10 flex items-center justify-between gap-4 text-sm">
        <Link href={isRTL ? "/ar" : "/"} className="text-[var(--foreground-muted)] underline hover:text-[var(--foreground)]">
          {text.back}
        </Link>
        <button
          type="button"
          onClick={toggleLanguage}
          className="rounded-lg border border-[var(--border-color)] px-3 py-1.5 text-[var(--foreground-muted)] hover:text-[var(--foreground)]"
        >
          {text.switchLanguage}
        </button>
      </div>

      <h1 className="text-3xl font-bold sm:text-4xl">{text.title}</h1>
      <p className="mt-2 text-xs text-[var(--foreground-subtle)]">{text.updated}</p>
      <p className="mt-6 text-[var(--foreground-muted)]">{text.intro}</p>

      {text.sections.map((section) => (
        <section key={section.title} className="mt-8">
          <h2 className="text-xl font-semibold">{section.title}</h2>
          {section.body.map((paragraph) => (
            <p key={paragraph} className="mt-3 text-[var(--foreground-muted)]">
              {paragraph}
            </p>
          ))}
          {section.links && (
            <ul className="mt-3 list-disc ps-6 text-[var(--foreground-muted)]">
              {section.links.map((link) => (
                <li key={link.href}>
                  <a href={link.href} target="_blank" rel="noopener noreferrer" className="underline hover:text-[var(--foreground)]">
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          )}
        </section>
      ))}

      <p className="mt-10 border-t border-[var(--border-color)] pt-6 text-sm text-[var(--foreground-muted)]">
        <a href={`mailto:${CONTACT_EMAIL}`} className="underline hover:text-[var(--foreground)]">
          {CONTACT_EMAIL}
        </a>
      </p>
    </main>
  );
}
