import { defaultLocale, type Locale } from "../i18n/";
import  LanguageContext  from "./LangaugeContext";
import { useState, useEffect } from "react";
import type { ReactNode } from "react";
import { useLocation, useNavigate } from "react-router-dom";

export function LanguageProvider({ children }: { children: ReactNode }) {
  const navigate = useNavigate();
  const { pathname } = useLocation();

  // Get initial locale from URL if it exists, otherwise check localStorage/fallback
  const getInitialLocale = (): Locale => {
    const pathParts = pathname.split("/");
    const routeLocale = pathParts[1];
    if (routeLocale === "en" || routeLocale === "ar") {
      return routeLocale;
    }
    return (localStorage.getItem("locale") as Locale) || defaultLocale;
  };

  const [locale, setLocaleState] = useState<Locale>(getInitialLocale);
  const isRtl = locale === "ar";

  // Redirect if URL does not start with /en or /ar
  useEffect(() => {
    const pathParts = pathname.split("/");
    const routeLocale = pathParts[1];

    if (routeLocale !== "en" && routeLocale !== "ar") {
      // Prepend locale to pathname
      pathParts.splice(1, 0, locale);
      navigate(pathParts.join("/"), { replace: true });
    } else if (routeLocale !== locale) {
      // Sync local state with URL if it changed via browser nav
      setLocaleState(routeLocale);
    }
  }, [pathname, locale, navigate]);

  // Handle document attributes and localStorage side-effects
  useEffect(() => {
    document.documentElement.lang = locale;
    document.documentElement.dir = isRtl ? "rtl" : "ltr";
    localStorage.setItem("locale", locale);
  }, [locale, isRtl]);

  const setLocale = (newLocale: Locale) => {
    setLocaleState(newLocale);
    const pathParts = pathname.split("/");
    const routeLocale = pathParts[1];

    if (routeLocale === "en" || routeLocale === "ar") {
      pathParts[1] = newLocale;
    } else {
      pathParts.splice(1, 0, newLocale);
    }
    navigate(pathParts.join("/"), { replace: true });
  };

  const toggleLanguage = () => {
    setLocale(locale === 'en' ? 'ar' : 'en');
  };

  return (
    <LanguageContext.Provider value={{ locale, setLocale, isRtl, toggleLanguage }}>
      {children}
    </LanguageContext.Provider>
  );
}