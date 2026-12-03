import { useCallback, useEffect, useMemo, useState } from 'react';
import { LangContext } from './context';

const STORAGE_KEY = 'kmn-lang';
const DEFAULT_LANG = 'en';

const readLang = () => {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    return saved === 'th' || saved === 'en' ? saved : DEFAULT_LANG;
  } catch {
    return DEFAULT_LANG;
  }
};

/*
  ครอบทุกหน้า — เก็บภาษาที่เลือกไว้ใน localStorage
  เปลี่ยนหน้าไปไหนก็ยังเป็นภาษาเดิม
  title: { en, th } ชื่อแท็บของหน้านั้น (ไม่ใส่ก็ได้)
*/
const LangProvider = ({ title, children }) => {
  const [lang, setLangState] = useState(readLang);

  const setLang = useCallback((next) => {
    setLangState(next);
    try {
      localStorage.setItem(STORAGE_KEY, next);
    } catch {
      // ignore (private mode)
    }
  }, []);

  const toggle = useCallback(() => setLang(lang === 'en' ? 'th' : 'en'), [lang, setLang]);

  // เปลี่ยนภาษาในแท็บอื่น → แท็บนี้เปลี่ยนตาม
  useEffect(() => {
    const onStorage = (e) => e.key === STORAGE_KEY && setLangState(readLang());
    window.addEventListener('storage', onStorage);
    return () => window.removeEventListener('storage', onStorage);
  }, []);

  useEffect(() => {
    document.documentElement.lang = lang;
    if (title) document.title = title[lang];
  }, [lang, title]);

  const value = useMemo(
    () => ({
      lang,
      setLang,
      toggle,
      t: (s) => (s == null ? '' : typeof s === 'string' ? s : s[lang]),
    }),
    [lang, setLang, toggle],
  );

  return <LangContext.Provider value={value}>{children}</LangContext.Provider>;
};

export default LangProvider;
