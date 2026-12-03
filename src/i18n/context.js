import { createContext, useContext } from 'react';

export const LangContext = createContext({ lang: 'en', setLang: () => {}, t: (s) => s.en });

/*
  useLang() → { lang, setLang, toggle, t }
  t({ en: '...', th: '...' }) คืนข้อความตามภาษาปัจจุบัน
*/
export const useLang = () => useContext(LangContext);
