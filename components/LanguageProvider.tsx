"use client";

import {
  createContext,
  useContext,
  useEffect,
  useState,
  type ReactNode,
} from "react";

export type AppLanguage = "en" | "ur" | "ro" | "ar" | "pa";

export const LANGUAGE_OPTIONS: {
  code: AppLanguage;
  label: string;
  dir: "ltr" | "rtl";
}[] = [
  { code: "en", label: "English", dir: "ltr" },
  { code: "ur", label: "اردو (Urdu)", dir: "rtl" },
  { code: "ro", label: "Roman Urdu", dir: "ltr" },
  { code: "ar", label: "العربية (Arabic)", dir: "rtl" },
  { code: "pa", label: "پنجابی (Punjabi)", dir: "rtl" },
];

export interface UIStrings {
  brandName: string;
  brandTagline: string;
  navHome: string;
  navCalculator: string;
  navLaws: string;
  heroTitle: string;
  heroSubtitle: string;
  heroCtaCalc: string;
  heroCtaLaws: string;
  todaysDate: string;
  quranTitle: string;
  hadithTitle: string;
  anotherReminderBtn: string;
  calcPageTitle: string;
  calcPageSubtitle: string;
}

const TRANSLATIONS: Record<AppLanguage, UIStrings> = {
  en: {
    brandName: "AsanZakat",
    brandTagline: "Pakistan Household Zakat Guide",
    navHome: "Home & Daily Reminder",
    navCalculator: "Zakat Calculator",
    navLaws: "Laws of Zakat",
    heroTitle:
      "Simple, Accurate & Trustworthy Zakat Calculation for Pakistan",
    heroSubtitle:
      "Understand your Zakat obligations in plain language and calculate your yearly Zakat for cash, bank accounts, gold jewelry (18K–24K in tola or grams), silver, committees (BC), prize bonds, business stock, and eligible debts.",
    heroCtaCalc: "Calculate My Zakat",
    heroCtaLaws: "Read Zakat Laws",
    todaysDate: "Today's Date",
    quranTitle: "Quran Verse of the Day",
    hadithTitle: "Hadith of the Day",
    anotherReminderBtn: "Read Another Verse & Hadith",
    calcPageTitle: "Calculate Your Yearly Zakat",
    calcPageSubtitle:
      "Your progress is saved automatically on this device. Switch modes anytime without losing any entries.",
  },
  ur: {
    brandName: "آسان زکوٰۃ",
    brandTagline: "پاکستانی گھرانوں کے لیے زکوٰۃ گائیڈ",
    navHome: "ہوم اور روزانہ یاددہانی",
    navCalculator: "زکوٰۃ کیلکولیٹر",
    navLaws: "زکوٰۃ کے مسائل",
    heroTitle: "پاکستان کے لیے آسان، درست اور مستند زکوٰۃ کیلکولیٹر",
    heroSubtitle:
      "بغیر کسی مشکل حساب کتاب کے اپنی سالانہ زکوٰۃ معلوم کریں — نقد رقم، بینک بیلنس، 18K تا 24K سونا (تولہ یا گرام)، چاندی، کمیٹی (BC)، پرائز بانڈ، کاروباری مال اور واجب الادا قرض۔",
    heroCtaCalc: "میری زکوٰۃ معلوم کریں",
    heroCtaLaws: "زکوٰۃ کے مسائل پڑھیں",
    todaysDate: "آج کی تاریخ",
    quranTitle: "آج کی قرآنی آیت",
    hadithTitle: "آج کی حدیثِ مبارکہ",
    anotherReminderBtn: "ایک اور آیت اور حدیث پڑھیں",
    calcPageTitle: "اپنی سالانہ زکوٰۃ معلوم کریں",
    calcPageSubtitle:
      "آپ کی معلومات آپ کے موبائل یا کمپیوٹر میں خودکار طریقے سے محفوظ رہتی ہیں۔",
  },
  ro: {
    brandName: "AsanZakat",
    brandTagline: "Pakistani Gharon ke liye Zakat Guide",
    navHome: "Home aur Rozana Yaad-dehanni",
    navCalculator: "Zakat Calculator",
    navLaws: "Zakat ke Masail",
    heroTitle:
      "Pakistan ke liye Asan, Sahi aur Bharosaymand Zakat Calculator",
    heroSubtitle:
      "Asan zaban mein apni salana Zakat samjhein aur hisab lagayein — ghar ka cash, bank balance, 18K–24K sona (tola ya gram), chandi, committee (BC), prize bonds, karobar ka maal aur fori qarz.",
    heroCtaCalc: "Meri Zakat Calculate Karein",
    heroCtaLaws: "Zakat ke Masail Parhein",
    todaysDate: "Aaj ki Tareekh",
    quranTitle: "Aaj ki Quran Ayat",
    hadithTitle: "Aaj ki Hadith",
    anotherReminderBtn: "Ek Aur Ayat aur Hadith Parhein",
    calcPageTitle: "Apni Salana Zakat Calculate Karein",
    calcPageSubtitle:
      "Aap ka data khud-ba-khud is device par save ho jata hai. Aap kisi bhi waqt mode badal sakte hain.",
  },
  ar: {
    brandName: "آسان زكاة",
    brandTagline: "دليل حساب الزكاة للأسر في باكستان",
    navHome: "الرئيسية والتذكير اليومي",
    navCalculator: "حاسبة الزكاة",
    navLaws: "أحكام الزكاة",
    heroTitle: "حاسبة زكاة بسيطة ودقيقة وموثوقة للأسر في باكستان",
    heroSubtitle:
      "احسب زكاتك السنوية بوضوح وسهولة: النقود، الحسابات البنكية، الذهب (عيار 18 إلى 24)، الفضة، الجمعيات، سندات الجوائز، عروض التجارة، والديون المستحقة.",
    heroCtaCalc: "احسب زكاتي الآن",
    heroCtaLaws: "اقرأ أحكام الزكاة",
    todaysDate: "تاريخ اليوم",
    quranTitle: "آية اليوم",
    hadithTitle: "حديث اليوم",
    anotherReminderBtn: "اقرأ آية وحديثاً آخر",
    calcPageTitle: "احسب زكاتك السنوية",
    calcPageSubtitle:
      "يتم حفظ بياناتك تلقائياً على جهازك بأمان وخصوصية تامة.",
  },
  pa: {
    brandName: "آسان زکوٰۃ",
    brandTagline: "پاکستانی گھراں لئی زکوٰۃ گائیڈ",
    navHome: "ہوم تے روزانہ دی یاددہانی",
    navCalculator: "زکوٰۃ کیلکولیٹر",
    navLaws: "زکوٰۃ دے مسائل",
    heroTitle: "پاکستان لئی سوکھا، صحیح تے معتبر زکوٰۃ کیلکولیٹر",
    heroSubtitle:
      "سوکھی زبان وچ اپنی سالانہ زکوٰۃ دا حساب لاؤ — نقد پیسے، بینک بیلنس، 18K توں 24K سونا (تولہ یا گرام)، چاندی، کمیٹی (BC)، پرائز بانڈ، کاروباری مال تے قرض۔",
    heroCtaCalc: "میری زکوٰۃ کڈھو",
    heroCtaLaws: "زکوٰۃ دے مسائل پڑھو",
    todaysDate: "اج دی تریخ",
    quranTitle: "اج دی قرآنی آیت",
    hadithTitle: "اج دی حدیثِ مبارکہ",
    anotherReminderBtn: "ہور آیت تے حدیث پڑھو",
    calcPageTitle: "اپنی سالانہ زکوٰۃ کڈھو",
    calcPageSubtitle:
      "تہاڈی معلومات تہاڈے فون یا کمپیوٹر تے اپنے آپ محفوظ رہندی اے۔",
  },
};

interface LanguageContextValue {
  lang: AppLanguage;
  setLang: (lang: AppLanguage) => void;
  t: UIStrings;
  dir: "ltr" | "rtl";
}

const LanguageContext = createContext<LanguageContextValue>({
  lang: "en",
  setLang: () => {},
  t: TRANSLATIONS.en,
  dir: "ltr",
});

const LANG_STORAGE_KEY = "asanzakat_language_v1";

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [lang, setLangState] = useState<AppLanguage>("en");

  useEffect(() => {
    try {
      const saved = window.localStorage.getItem(LANG_STORAGE_KEY) as AppLanguage | null;
      if (saved && TRANSLATIONS[saved]) {
        setLangState(saved);
      }
    } catch {
      // Ignore storage errors
    }
  }, []);

  const setLang = (next: AppLanguage) => {
    setLangState(next);
    try {
      window.localStorage.setItem(LANG_STORAGE_KEY, next);
    } catch {
      // Ignore storage errors
    }
  };

  const option =
    LANGUAGE_OPTIONS.find((o) => o.code === lang) ?? LANGUAGE_OPTIONS[0];

  return (
    <LanguageContext.Provider
      value={{
        lang,
        setLang,
        t: TRANSLATIONS[lang],
        dir: option.dir,
      }}
    >
      <div
        dir={option.dir}
        lang={lang === "ro" ? "en" : lang}
        className="flex-1 flex flex-col"
      >
        {children}
      </div>
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  return useContext(LanguageContext);
}
