import { useCallback, useEffect, useState } from 'react';
import ContactModal from './ContactModal';
import { CONTACT_EVENT } from '../utils/contact';
import { useLang } from '../i18n/context';
import './Navbar.css';

const menuItems = [
  { label: { en: 'Home', th: 'หน้าแรก' }, to: '#home' },
  { label: { en: 'About', th: 'เกี่ยวกับผม' }, to: '#about' },
  { label: { en: 'Skills', th: 'ทักษะและความสามารถ' }, to: '#skills' },
  { label: { en: 'Projects', th: 'ผลงาน' }, to: '#project' },
];

const GlobeIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true">
    <circle cx="12" cy="12" r="9.5" />
    <path d="M2.5 12h19M12 2.5c2.6 2.8 3.9 6 3.9 9.5s-1.3 6.7-3.9 9.5M12 2.5C9.4 5.3 8.1 8.5 8.1 12s1.3 6.7 3.9 9.5" />
  </svg>
);

// base: ใส่ '/' เมื่อใช้ในหน้าอื่น (เช่น about.html) เพื่อให้ลิงก์กลับไปที่หน้าแรก
const Navbar = ({ base = '' }) => {
  const { lang, toggle, t } = useLang();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState('#home');
  const [contactOpen, setContactOpen] = useState(false);
  const closeContact = useCallback(() => setContactOpen(false), []);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 50);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // ไฮไลต์เมนูตาม section ที่กำลังดูอยู่
  useEffect(() => {
    if (base) return undefined;
    const sections = menuItems.map((item) => document.querySelector(item.to)).filter(Boolean);
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActive(`#${entry.target.id}`);
        });
      },
      { rootMargin: '-45% 0px -50% 0px' },
    );
    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, [base]);

  // ปุ่มติดต่อในส่วนอื่นของเว็บ (About, Footer) ส่ง event มาเปิดป๊อปอัพที่นี่
  useEffect(() => {
    const onOpen = () => {
      setOpen(false);
      setContactOpen(true);
    };
    window.addEventListener(CONTACT_EVENT, onOpen);
    return () => window.removeEventListener(CONTACT_EVENT, onOpen);
  }, []);

  // ล็อกการ scroll ตอนเปิดเมนูมือถือหรือป๊อปอัพติดต่อ
  useEffect(() => {
    document.body.style.overflow = open || contactOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [open, contactOpen]);

  const close = () => setOpen(false);

  return (
    <>
      <nav className={`navbar ${scrolled ? 'scrolled' : ''} ${open ? 'is-open' : ''}`}>
        <div className="navbar-container">
          <a href={`${base}#home`} className="navbar-logo" onClick={close}>
            AKARAWIN<sup>®</sup>
          </a>

          <ul className="navbar-menu">
            {menuItems.map((item) => (
              <li key={item.to}>
                <a
                  href={`${base}${item.to}`}
                  className={!base && active === item.to ? 'active' : ''}
                >
                  {t(item.label)}
                </a>
              </li>
            ))}
          </ul>

          <div className="navbar-actions">
            <button
              type="button"
              className="navbar-lang"
              onClick={toggle}
              aria-label={lang === 'en' ? 'เปลี่ยนเป็นภาษาไทย' : 'Switch to English'}
              title={lang === 'en' ? 'ภาษาไทย' : 'English'}
            >
              <GlobeIcon />
              <span>{lang === 'en' ? 'TH' : 'EN'}</span>
            </button>

            <button type="button" className="navbar-contact" onClick={() => setContactOpen(true)}>
              Contact
            </button>

            <button
              type="button"
              className="navbar-toggle"
              aria-label={
                open ? t({ en: 'Close menu', th: 'ปิดเมนู' }) : t({ en: 'Open menu', th: 'เปิดเมนู' })
              }
              aria-expanded={open}
              onClick={() => setOpen((v) => !v)}
            >
              <span />
              <span />
            </button>
          </div>
        </div>

        <div className="mobile-menu" aria-hidden={!open}>
          <ul>
            {menuItems.map((item, index) => (
              <li key={item.to}>
                <a href={`${base}${item.to}`} onClick={close} tabIndex={open ? 0 : -1}>
                  {t(item.label)}
                  <span>{String(index + 1).padStart(2, '0')}</span>
                </a>
              </li>
            ))}
          </ul>
          <div className="mobile-menu-foot">
            <p>{t({ en: 'Contact', th: 'ติดต่อ' })}</p>
            <button
              type="button"
              className="mobile-contact"
              tabIndex={open ? 0 : -1}
              onClick={() => {
                setOpen(false);
                setContactOpen(true);
              }}
            >
              tmzolokung@gmail.com <span>→</span>
            </button>
          </div>
        </div>
      </nav>
      <ContactModal open={contactOpen} onClose={closeContact} />
    </>
  );
};

export default Navbar;
