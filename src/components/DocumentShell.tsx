"use client";
import { usePathname } from "next/navigation";

export default function DocumentShell({children}: {children: React.ReactNode}) {
  const ar = usePathname()?.split("/")[1] === "ar";
  return <html lang={ar ? "ar" : "en"} dir={ar ? "rtl" : "ltr"} className="scroll-smooth" suppressHydrationWarning>{children}</html>;
}
