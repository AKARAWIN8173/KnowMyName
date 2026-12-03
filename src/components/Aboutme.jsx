import './Aboutme.css';
import me2 from '../assets/me2.jpg';
import TornCollage from './TornCollage';
import { useLang } from '../i18n/context';
import { url } from '../utils/url';

const facts = [
  { label: { en: 'Name', th: 'ชื่อ' }, value: { en: 'Akarawin Tyesang', th: 'อัครวินท์ ต่ายแสง' } },
  { label: { en: 'Nickname', th: 'ชื่อเล่น' }, value: { en: 'Tham / Nirun', th: 'ธาม / นิรันด์' } },
  {
    label: { en: 'Education', th: 'การศึกษา' },
    value: { en: 'Higher Vocational Diploma in IT', th: 'ปวส. สาขาเทคโนโลยีสารสนเทศ' },
  },
  {
    label: { en: 'Institute', th: 'สถาบัน' },
    value: { en: 'Kamphaeng Phet Technical College', th: 'วิทยาลัยเทคนิคกำแพงเพชร' },
  },
  {
    label: { en: 'Interests', th: 'ความสนใจ' },
    value: { en: 'Frontend & Backend web development', th: 'พัฒนาเว็บไซต์ Frontend & Backend' },
  },
];

const Aboutme = () => {
  const { lang, t } = useLang();
  return (
    <section id="about" className="section container about">
      <header className="about-head">
        <div>
          <span className="section-subtitle">I am Akarawin</span>
          <h2 className="section-title">
            ABOUT ME<span className="dot">.</span>
          </h2>
        </div>
        <span className="about-tag">101 — Know my name</span>
      </header>

      <div className="about-grid">
        <figure className="about-photo">
          <TornCollage src={me2} alt={t(facts[0].value)} name="Akarawin Tyesang" />

          <figcaption>
            <span>©2026</span>
          </figcaption>
        </figure>

        <div className="about-body">
          {lang === 'th' ? (
            <p className="about-lead">
              สวัสดีครับ ผมชื่อ <em>อัครวินท์ ต่ายแสง</em> <span className="nb">ชื่อเล่น</span> <em>ธาม</em>{' '}
              หรือจะเรียก <em>นิรันด์</em> ก็ได้ครับ ปัจจุบันกำลังศึกษาอยู่ระดับ <strong>ปวส.</strong>{' '}
              <strong>สาขาเทคโนโลยีสารสนเทศ</strong> ที่ <strong>วิทยาลัยเทคนิคกำแพงเพชร</strong>
            </p>
          ) : (
            <p className="about-lead">
              Hi, I&apos;m <em>Akarawin Tyesang</em> — you can call me <em>Tham</em> or{' '}
              <em>Nirun</em>. I&apos;m currently studying for a{' '}
              <strong>Higher Vocational Diploma</strong> in <strong>Information Technology</strong>{' '}
              at <strong>Kamphaeng Phet Technical College</strong>.
            </p>
          )}

          <dl className="about-facts">
            {facts.map((fact) => (
              <div key={fact.label.en}>
                <dt>{t(fact.label)}</dt>
                <dd>{t(fact.value)}</dd>
              </div>
            ))}
          </dl>

          <div className="about-actions">
            <a href={url('about.html')} className="btn btn--solid">
              {t({ en: 'Know me', th: 'ทำความรู้จักผม' })} <span>→</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Aboutme;
