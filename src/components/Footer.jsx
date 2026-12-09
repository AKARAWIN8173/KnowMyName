import { useState } from 'react';
import './Footer.css';
import { openContact } from '../utils/contact';
import facebook from '../assets/icons/facebook.svg';
import instagram from '../assets/icons/instagram.svg';
import tiktok from '../assets/icons/tiktok.svg';
import { useLang } from '../i18n/context';

const EMAIL = 'tmzolokung@gmail.com';

const navLinks = [
  { label: { en: 'Home', th: 'หน้าแรก' }, to: '#home' },
  { label: { en: 'About', th: 'เกี่ยวกับผม' }, to: '#about' },
  { label: { en: 'Skills', th: 'ทักษะและความสามารถ' }, to: '#skills' },
  { label: { en: 'Projects', th: 'ผลงานโปรเจกต์' }, to: '#project' },
];

const GithubIcon = () => (
  <svg viewBox="0 0 24 24" aria-hidden="true">
    <path d="M12 1.5a10.5 10.5 0 0 0-3.3 20.5c.5.1.7-.2.7-.5v-1.8c-2.9.6-3.5-1.4-3.5-1.4-.5-1.2-1.2-1.5-1.2-1.5-.9-.6.1-.6.1-.6 1 .1 1.6 1.1 1.6 1.1.9 1.6 2.4 1.1 3 .9.1-.7.4-1.1.7-1.4-2.3-.3-4.8-1.2-4.8-5.2 0-1.1.4-2.1 1.1-2.8-.1-.3-.5-1.3.1-2.8 0 0 .9-.3 2.9 1.1a10 10 0 0 1 5.3 0c2-1.4 2.9-1.1 2.9-1.1.6 1.5.2 2.5.1 2.8.7.7 1.1 1.7 1.1 2.8 0 4-2.5 4.9-4.8 5.2.4.3.7 1 .7 1.9v2.8c0 .3.2.6.7.5A10.5 10.5 0 0 0 12 1.5z" />
  </svg>
);

const socials = [
  { name: 'Facebook', href: 'https://www.facebook.com/akane.kung.2025', icon: facebook },
  { name: 'Instagram', href: 'https://www.instagram.com/e.m.i.t12/', icon: instagram },
  { name: 'TikTok', href: 'https://www.tiktok.com/@yae_waifu', icon: tiktok },
  { name: 'GitHub', href: 'https://github.com/AKARAWIN8173', svg: <GithubIcon /> },
];

// base: ใส่ '/' เมื่อใช้ในหน้าอื่น เพื่อให้เมนูลิงก์กลับไปที่หน้าแรก
const Footer = ({ base = '' }) => {
  const [copied, setCopied] = useState(false);
  const { t } = useLang();

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(EMAIL);
    } catch {
      // เบราว์เซอร์ไม่อนุญาต clipboard (เช่น เปิดผ่าน http) — สำรองด้วยวิธีเลือกข้อความ
      const input = document.createElement('input');
      input.value = EMAIL;
      document.body.appendChild(input);
      input.select();
      document.execCommand('copy');
      input.remove();
    }
    setCopied(true);
    setTimeout(() => setCopied(false), 2200);
  };

  return (
    <footer id="contact" className="footer container">
      <div className="footer-glow" aria-hidden="true" />

      <div className="footer-cta">
        <div>
          <h2 data-scroll-fade>
            LET&apos;S CREATE SOMETHING
            <br />
            <span className="outline">EXTRAORDINARY</span> TOGETHER<span className="dot">.</span>
          </h2>
          <p data-scroll-fade>
            {t({
              en: 'Have a project in mind, want some advice, to swap ideas or talk about working together?',
              th: 'หากคุณมีโปรเจกต์ที่สนใจ อยากปรึกษา แลกเปลี่ยนไอเดีย หรือพูดคุยเรื่องการร่วมงาน',
            })}
            <br />
            {t({ en: 'Feel free to reach out to me directly.', th: 'สามารถติดต่อผมได้โดยตรงครับ' })}
          </p>
        </div>

        <div className="email-box">
          <span className="email-label" data-scroll-fade>DIRECT EMAIL</span>
          <div className="email-row">
            <span className="email-text" data-scroll-fade>{EMAIL}</span>
            <button
              type="button"
              className={`btn-copy ${copied ? 'copied' : ''}`}
              data-scroll-fade
              onClick={handleCopy}
            >
              {copied ? (
                <>
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                    <polyline points="20 6 9 17 4 12" />
                  </svg>
                  {t({ en: 'Copied!', th: 'คัดลอกแล้ว!' })}
                </>
              ) : (
                <>
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <rect x="9" y="9" width="13" height="13" rx="2" />
                    <path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1" />
                  </svg>
                  {t({ en: 'Copy email', th: 'คัดลอกอีเมล' })}
                </>
              )}
            </button>
          </div>
          <a href={`mailto:${EMAIL}`} className="btn-send" data-scroll-fade>
            {t({ en: 'Send me an email', th: 'ส่งอีเมลหาผมทันที' })}
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <line x1="22" y1="2" x2="11" y2="13" />
              <polygon points="22 2 15 22 11 13 2 9 22 2" />
            </svg>
          </a>
        </div>
      </div>

      <div className="footer-sep" />

      <div className="footer-grid">
        <div>
          <p className="footer-alias" data-scroll-fade>NiLAND0RN</p>
          <a href={`${base}#home`} className="footer-logo" data-scroll-fade>
            AKARAWIN<sup>®</sup>
          </a>
          <p className="footer-desc" data-scroll-fade>
            {t({
              en: 'Full Stack & Backend Developer from the Information Technology department, Kamphaeng Phet Technical College',
              th: 'Full Stack & Backend Developer จากแผนกเทคโนโลยีสารสนเทศ วิทยาลัยเทคนิคกำแพงเพชร',
            })}
          </p>
          <span className="footer-location" data-scroll-fade>
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
              <circle cx="12" cy="10" r="3" />
            </svg>
            Kamphaeng Phet, Thailand
          </span>
        </div>

        <div>
          <h4 className="footer-title" data-scroll-fade>NAVIGATION</h4>
          <ul className="footer-links">
            {navLinks.map((link) => (
              <li key={link.to}>
                <a href={`${base}${link.to}`} data-scroll-fade>{t(link.label)}</a>
              </li>
            ))}
            <li>
              <button type="button" className="footer-link-btn" onClick={openContact} data-scroll-fade>
                {t({ en: 'Contact me', th: 'ติดต่อผม' })}
              </button>
            </li>
          </ul>
        </div>

        <div>
          <h4 className="footer-title" data-scroll-fade>SOCIAL MEDIA</h4>
          <p className="footer-social-desc" data-scroll-fade>
            {t({ en: 'Follow and connect with me here.', th: 'ติดตามและเชื่อมต่อกับผมผ่านช่องทางต่าง ๆ' })}
          </p>
          <div className="footer-social">
            {socials.map((s) => (
              <a key={s.name} href={s.href} target="_blank" rel="noopener noreferrer" data-scroll-fade>
                {s.svg ?? <img src={s.icon} alt="" />}
                {s.name}
              </a>
            ))}
          </div>
        </div>
      </div>

      <div className="footer-bottom">
        <span data-scroll-fade>© 2026 Akarawin. All rights reserved.</span>
        <a href="#home" data-scroll-fade>↑ {t({ en: 'Back to top', th: 'กลับขึ้นด้านบน' })}</a>
      </div>
    </footer>
  );
};

export default Footer;
