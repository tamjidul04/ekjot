// Language switch (English / বাংলা). Shared file: don't edit it on a page branch.
//
// In any page or component:
//   const { t, tf, lang } = useLang();
//   t('Open batches', 'খোলা ব্যাচ')      -> the string for the current language
//   tf(batch, 'crop')                     -> batch.cropBn in Bangla (if present), else batch.crop
// Number helpers in src/lib/format.js (tk, kg, pct, shortDate, num) switch to Bangla digits automatically.
import { createContext, useContext, useEffect, useMemo, useState } from 'react';
import { setFormatLang } from '../lib/format.js';

const STORAGE_KEY = 'ekjot-lang';
const LangContext = createContext(null);

export function LangProvider({ children }) {
  const [lang, setLang] = useState(() => (localStorage.getItem(STORAGE_KEY) === 'bn' ? 'bn' : 'en'));
  setFormatLang(lang); // before children render, so tk()/kg()/shortDate() match the switch

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, lang);
    document.documentElement.lang = lang;
  }, [lang]);

  const value = useMemo(() => ({
    lang,
    setLang,
    t: (en, bn) => (lang === 'bn' && bn != null ? bn : en),
    tf: (obj, field) => {
      if (!obj) return undefined;
      const bn = obj[`${field}Bn`];
      return lang === 'bn' && bn != null ? bn : obj[field];
    },
  }), [lang]);

  return <LangContext.Provider value={value}>{children}</LangContext.Provider>;
}

export function useLang() {
  const ctx = useContext(LangContext);
  if (!ctx) throw new Error('useLang() must be used inside <LangProvider>');
  return ctx;
}
