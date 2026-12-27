"use client";

import { useEffect, useState } from "react";
import type { ReactNode } from "react";
import { useLanguage } from "@/lib/i18n/LanguageContext";

export function LocaleFade({ children }: { children: ReactNode }) {
  const { locale } = useLanguage();
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    setVisible(false);
    const id = setTimeout(() => setVisible(true), 10);
    return () => clearTimeout(id);
  }, [locale]);

  return (
    <div
      style={{
        opacity: visible ? 1 : 0,
        transition: "opacity 180ms ease-out",
      }}
    >
      {children}
    </div>
  );
}
