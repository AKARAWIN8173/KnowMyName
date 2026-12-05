import { useEffect, useRef, useState } from 'react';
import './ContactModal.css';
import facebook from '../assets/icons/facebook.svg';
import instagram from '../assets/icons/instagram.svg';
import tiktok from '../assets/icons/tiktok.svg';
import { useLang } from '../i18n/context';

const EMAIL = 'tmzolokung@gmail.com';

const GithubIcon = () => (
  <svg viewBox="0 0 24 24" aria-hidden="true">
    <path d="M12 1.5a10.5 10.5 0 0 0-3.3 20.5c.5.1.7-.2.7-.5v-1.8c-2.9.6-3.5-1.4-3.5-1.4-.5-1.2-1.2-1.5-1.2-1.5-.9-.6.1-.6.1-.6 1 .1 1.6 1.1 1.6 1.1.9 1.6 2.4 1.1 3 .9.1-.7.4-1.1.7-1.4-2.3-.3-4.8-1.2-4.8-5.2 0-1.1.4-2.1 1.1-2.8-.1-.3-.5-1.3.1-2.8 0 0 .9-.3 2.9 1.1a10 10 0 0 1 5.3 0c2-1.4 2.9-1.1 2.9-1.1.6 1.5.2 2.5.1 2.8.7.7 1.1 1.7 1.1 2.8 0 4-2.5 4.9-4.8 5.2.4.3.7 1 .7 1.9v2.8c0 .3.2.6.7.5A10.5 10.5 0 0 0 12 1.5z" />
  </svg>
);

const socials = [
  {
    name: 'Facebook',
    handle: 'akane.kung.2025',
    href: 'https://www.facebook.com/akane.kung.2025',
    icon: facebook,
  },
  {
    name: 'Instagram',
    handle: '@e.m.i.t12',
    href: 'https://www.instagram.com/e.m.i.t12/',
    icon: instagram,
  },
  { name: 'TikTok', handle: '@yae_waifu', href: 'https://www.tiktok.com/@yae_waifu', icon: tiktok },
  {
    name: 'GitHub',
    handle: 'AKARAWIN8173',
    href: 'https://github.com/AKARAWIN8173',
    svg: <GithubIcon />,
  },
];

/*
  ป๊อปอัพช่องทางติดต่อ
  - open    : เปิดอยู่หรือไม่
  - onClose : ฟังก์ชันปิด
  ปิดได้ด้วยปุ่ม ✕, คลิกพื้นหลัง หรือกด Esc
*/
const ContactModal = ({ open, onClose }) => {
  const [copied, setCopied] = useState(false);
  const { t } = useLang();
  const closeRef = useRef(null);

  useEffect(() => {
    if (!open) return undefined;
    const onKey = (e) => e.key === 'Escape' && onClose();
    document.addEventListener('keydown', onKey);
    document.body.style.overflow = 'hidden';
    closeRef.current?.focus();
    return () => {
      document.removeEventListener('keydown', onKey);
      document.body.style.overflow = '';
    };
  }, [open, onClose]);

  if (!open) return null;

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(EMAIL);
    } catch {
      const input = document.createElement('input');
      input.value = EMAIL;
      document.body.appendChild(input);
      input.select();
      document.execCommand('copy');
      input.remove();
    }
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="cm-backdrop" onClick={onClose}>
      <div
        className="cm"
        role="dialog"
        aria-modal="true"
        aria-labelledby="cm-title"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          ref={closeRef}
          type="button"
          className="cm-close"
          onClick={onClose}
          aria-label={t({ en: 'Close', th: 'ปิด' })}
        >
          ✕
        </button>

        <span className="cm-sub">Contact</span>
        <h2 id="cm-title" className="cm-title">
          Let&apos;s talk<span>.</span>
        </h2>
        <p className="cm-desc">
          {t({
            en: 'Have a project in mind, want some advice or to talk about working together? Reach me through any channel below.',
            th: 'มีโปรเจกต์ที่สนใจ อยากปรึกษา หรือพูดคุยเรื่องร่วมงาน ติดต่อผมได้ทุกช่องทางครับ',
          })}
        </p>

        <div className="cm-email">
          <span className="cm-label">Direct email</span>
          <div className="cm-email-row">
            <span className="cm-email-text">{EMAIL}</span>
            <button type="button" className={`cm-copy ${copied ? 'is-copied' : ''}`} onClick={copy}>
              {copied ? `✓ ${t({ en: 'Copied', th: 'คัดลอกแล้ว' })}` : t({ en: 'Copy', th: 'คัดลอก' })}
            </button>
          </div>
          <a href={`mailto:${EMAIL}`} className="cm-send">
            {t({ en: 'Send me an email', th: 'ส่งอีเมลหาผม' })} <span>→</span>
          </a>
        </div>

        <span className="cm-label">Social media</span>
        <div className="cm-socials">
          {socials.map((s) => (
            <a
              key={s.name}
              href={s.href}
              target="_blank"
              rel="noopener noreferrer"
              className="cm-social"
            >
              <span className="cm-social-icon">{s.svg ?? <img src={s.icon} alt="" />}</span>
              <span className="cm-social-text">
                <b>{s.name}</b>
                <small>{s.handle}</small>
              </span>
              <span className="cm-arrow" aria-hidden="true">
                ↗
              </span>
            </a>
          ))}
        </div>
      </div>
    </div>
  );
};

export default ContactModal;
