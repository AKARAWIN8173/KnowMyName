import { useRef } from 'react';
import './Hero.css';
import profile from '../assets/profile.jpg';
import facebook from '../assets/icons/facebook.svg';
import instagram from '../assets/icons/instagram.svg';
import tiktok from '../assets/icons/tiktok.svg';
import MarqueeBanner from './MarqueeBanner';
import ScrollType from './ScrollType';
import chessKing from '../assets/chess/king.webp';
import chessKnight from '../assets/chess/knight.webp';
import { useLang } from '../i18n/context';

const roles = ['FullStack Developer', 'BackEnd Developer', 'Graphic Design'];

const socials = [
  { name: 'Facebook', href: 'https://www.facebook.com/akane.kung.2025', icon: facebook },
  { name: 'Instagram', href: 'https://www.instagram.com/e.m.i.t12/', icon: instagram },
  { name: 'TikTok', href: 'https://www.tiktok.com/@yae_waifu', icon: tiktok },
];

const Hero = () => {
  const heroRef = useRef(null);
  const { lang } = useLang();

  // แสง spotlight ตามเมาส์ — อัปเดต CSS variable ตรง ๆ ไม่ผ่าน state จึงไม่ re-render ทุกครั้งที่ขยับเมาส์
  const handleMouseMove = (e) => {
    const el = heroRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    el.style.setProperty('--spot-x', `${e.clientX - rect.left}px`);
    el.style.setProperty('--spot-y', `${e.clientY - rect.top}px`);
  };

  const handleMouseLeave = () => {
    heroRef.current?.style.removeProperty('--spot-x');
    heroRef.current?.style.removeProperty('--spot-y');
  };

  return (
    <section id="home">
      <div
        ref={heroRef}
        className="hero"
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
      >
        <div className="hero-spot" aria-hidden="true" />

        <ul className="hero-roles">
          {roles.map((role, index) => (
            <li key={role} data-scroll-fade>
              <span>{String(index + 1).padStart(2, '0')}</span>
              {role}
            </li>
          ))}
        </ul>

        <div className="hero-social">
          <p data-scroll-fade>Social media</p>
          <div className="hero-social-icons">
            {socials.map((s) => (
              <a key={s.name} href={s.href} target="_blank" rel="noreferrer" aria-label={s.name} data-scroll-fade>
                <img src={s.icon} alt="" />
              </a>
            ))}
          </div>
        </div>

        <div className="hero-photo">
          {/* ตัวหมากรุกด้านหลังรูป */}
          <img src={chessKing} alt="" className="hero-chess hero-chess--king" aria-hidden="true" />
          <img
            src={chessKnight}
            alt=""
            className="hero-chess hero-chess--knight"
            aria-hidden="true"
          />
          <div className="hero-arch" data-scroll-fade>
            <img
              src={profile}
              alt={lang === 'th' ? 'อัครวินท์ ต่ายแสง' : 'Akarawin Tyesang'}
              className="grayscale"
            />
          </div>
        </div>

        <p className="hero-year" data-scroll-fade>@2026</p>

        <div className="hero-name">
          <h1 data-scroll-fade>
            <ScrollType>AKARAWIN</ScrollType><sup>®</sup>
          </h1>
          <p data-scroll-fade>NiLAND0RN</p>
        </div>

        {lang === 'th' ? (
          <p className="hero-bio" data-scroll-fade>
            สวัสดี! ผมเป็นคนที่ชื่นชอบการเขียนโปรแกรมเว็บไซต์ทั้ง <b>Frontend</b> และ <b>Backend</b>{' '}
            ผมสนุกกับการเปลี่ยนไอเดียให้กลายเป็นจริง
          </p>
        ) : (
          <p className="hero-bio" data-scroll-fade>
            Hi! I love building websites on both the <b>Frontend</b> and the <b>Backend</b>, and I
            enjoy turning ideas into reality.
          </p>
        )}
      </div>
      <MarqueeBanner />
    </section>
  );
};

export default Hero;
