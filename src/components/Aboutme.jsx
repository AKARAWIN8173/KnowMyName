import './Aboutme.css';
import me2 from '../assets/me2.jpg';
import TornCollage from './TornCollage';
import ScrollType from './ScrollType';
import ProfileIntro from './ProfileIntro';
import { useLang } from '../i18n/context';
import { url } from '../utils/url';

const facts = [
  { label: { en: 'Name', th: 'ชื่อ' }, value: { en: 'Akarawin Tyesang', th: 'อัครวินท์ ต่ายแสง' } },
  { label: { en: 'Nickname', th: 'ชื่อเล่น' }, value: { en: 'Time / Niland', th: 'ธาม / นิรันด์' } },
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
  const { t } = useLang();
  return (
    <section id="about" className="section container about">
      <header className="about-head">
        <div>
          <span className="section-subtitle" data-scroll-fade>I am Akarawin</span>
          <h2 className="section-title" data-scroll-fade>
            <ScrollType dot>ABOUT ME</ScrollType>
          </h2>
        </div>
        <span className="about-tag" data-scroll-fade>101 — Know my name</span>
      </header>

      <div className="about-grid">
        <figure className="about-photo">
          <TornCollage src={me2} alt={t(facts[0].value)} name="Akarawin Tyesang" />

          <figcaption data-scroll-fade>
            <span>©2026</span>
          </figcaption>
        </figure>

        <div className="about-body">
          <ProfileIntro className="about-lead" />

          <dl className="about-facts">
            {facts.map((fact) => (
              <div key={fact.label.en}>
                <dt data-scroll-fade>{t(fact.label)}</dt>
                <dd data-scroll-fade><ScrollType>{t(fact.value)}</ScrollType></dd>
              </div>
            ))}
          </dl>

          <div className="about-actions">
            <a href={url('about.html')} className="btn btn--solid" data-scroll-fade>
              {t({ en: 'Know me', th: 'ทำความรู้จักผม' })} <span>→</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Aboutme;
