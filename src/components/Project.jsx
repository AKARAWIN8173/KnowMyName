import './Project.css';
import profile from '../assets/profile.jpg';
import web1 from '../assets/esport-web/web-1.jpg';
import web4 from '../assets/esport-web/web-4.jpg';
import web5 from '../assets/esport-web/web-5.jpg';
import obs4 from '../assets/esport-obs/obs-4.jpg';
import obs6 from '../assets/esport-obs/obs-6.jpg';
import obs7 from '../assets/esport-obs/obs-7.jpg';
import shot1 from '../assets/portfolio/shot-1.jpg';
import shot2 from '../assets/portfolio/shot-2.jpg';
import shot3 from '../assets/portfolio/shot-3.jpg';
import TornAlbum from './TornAlbum';
import ScrollType from './ScrollType';
import { useLang } from '../i18n/context';
import { url } from '../utils/url';

/*
  เพิ่ม/แก้ผลงานได้ที่ array นี้
  - image: import รูปภาพหน้าจอผลงานจาก src/assets แล้วใส่ตรงนี้ (ถ้าไม่ใส่ จะแสดงกรอบว่าง)
  - link: ลิงก์ไปหน้าเว็บ / GitHub ของผลงาน
*/
const projects = [
  {
    title: 'KnowMyName Portfolio',
    year: '2026',
    description: {
      en: 'A personal portfolio I designed and built myself with React and Vite — a black, white and gold theme with a mouse-following spotlight, torn-paper photo albums and a contact popup, built for both desktop and mobile.',
      th: 'เว็บไซต์แนะนำตัวที่ออกแบบและพัฒนาเอง ด้วย React และ Vite ธีมขาว-ดำ-ทอง มีเอฟเฟกต์ spotlight ตามเมาส์ อัลบั้มรูปแบบกระดาษฉีก และป๊อปอัพช่องทางติดต่อ รองรับทั้งคอมพิวเตอร์และมือถือ',
    },
    tags: [
      'React 19',
      'Vite 8',
      'JavaScript (ES2023)',
      'CSS Custom Properties',
      'CSS clip-path',
      'GitHub REST API',
      'ESLint',
    ],
    // อัลบั้มภาพหน้าจอ (ชี้เพื่อกาง / คลิกเพื่อดูภาพเต็ม)
    gallery: [
      {
        src: shot1,
        alt: { en: 'Home — Hero with the AKARAWIN name', th: 'หน้าแรก — Hero และชื่อ AKARAWIN' },
      },
      {
        src: shot2,
        alt: {
          en: 'About me section with the torn-paper photo',
          th: 'ส่วน About me พร้อมรูปแบบกระดาษฉีก',
        },
      },
      { src: shot3, alt: { en: 'Contact section and footer', th: 'ส่วนติดต่อและ Footer' } },
    ],
    link: url('project.html?id=knowmyname'),
  },
  {
    title: 'Esport Academy League 2027',
    year: '2026',
    description: {
      en: 'Built for the Kamphaeng Phet Provincial Esports Association — a team registration website with an admin back office for managing teams and players, plus an overlay control system for streaming matches through OBS.',
      th: 'งานให้สมาคมกีฬาอีสปอร์ตจังหวัดกำแพงเพชร — เว็บไซต์รับสมัครทีมนักแข่งพร้อมระบบหลังบ้านจัดการทีมและผู้เล่น และระบบควบคุม Overlay สำหรับถ่ายทอดสดการแข่งขันผ่าน OBS',
    },
    tags: ['Laravel', 'PHP', 'HTML', 'CSS', 'JavaScript'],
    gallery: [
      {
        src: web1,
        alt: { en: 'Academy League 2027 home page', th: 'หน้าแรกเว็บไซต์ Academy League 2027' },
      },
      {
        src: web4,
        alt: {
          en: 'Sign-up page with 3-step email verification',
          th: 'หน้าสมัครสมาชิก ยืนยันอีเมล 3 ขั้นตอน',
        },
      },
      { src: web5, alt: { en: 'Admin — overview dashboard', th: 'หลังบ้าน — แดชบอร์ดภาพรวม' } },
      {
        src: obs6,
        alt: {
          en: 'OBS Starting scene with a countdown',
          th: 'Scene Starting ใน OBS พร้อมเวลานับถอยหลัง',
        },
      },
      {
        src: obs7,
        alt: {
          en: 'VS Result scene showing match scores',
          th: 'Scene VS Result แสดงผลคะแนนการแข่งขัน',
        },
      },
      {
        src: obs4,
        alt: {
          en: 'Broadcast overlay control — InGame scene',
          th: 'ระบบควบคุม Broadcast Overlay — Scene InGame',
        },
      },
    ],
    link: url('project.html?id=esport'),
  },
];

const PortfolioPreview = () => (
  <div className="pv-browser">
    <div className="pv-bar">
      <i />
      <i />
      <i />
    </div>
    <div className="pv-body">
      <div className="pv-roles">
        FullStack Developer
        <br />
        BackEnd Developer
        <br />
        Graphic Design
      </div>
      <div className="pv-arch">
        <img src={profile} alt="" className="grayscale" loading="lazy" />
      </div>
      <div className="pv-name">AKARAWIN</div>
      <div className="pv-alias">NiLAND0RN</div>
    </div>
  </div>
);

const Project = () => {
  const { t } = useLang();
  return (
    <section id="project" className="section container">
      <div className="project-head">
        <div>
          <span className="section-subtitle" data-scroll-fade>Selected work</span>
          <h2 className="section-title" data-scroll-fade>
            <ScrollType dot>PROJECTS</ScrollType>
          </h2>
        </div>
        <p data-scroll-fade>
          {t({
            en: 'Work I have built myself — from interface design all the way to the back end.',
            th: 'ผลงานที่ผมลงมือทำ ตั้งแต่ออกแบบหน้าตาไปจนถึงระบบหลังบ้าน',
          })}
        </p>
      </div>

      <div className="project-list">
        {projects.map((project, index) => (
          <article className="project-box" key={`${project.title}-${index}`}>
            {project.gallery ? (
              <div className="project-img project-img--album">
                <TornAlbum
                  title={project.title}
                  images={project.gallery}
                  showHead={false}
                  variant="clean"
                  itemWidth={58}
                />
              </div>
            ) : (
              <div className="project-img" data-scroll-fade>
                {project.image && <img src={project.image} alt={project.title} loading="lazy" />}
                {project.preview === 'portfolio' && <PortfolioPreview />}
                {!project.image && !project.preview && (
                  <div className="project-empty">
                    <div>
                      <b>+ ADD PROJECT IMAGE</b>
                      {t({ en: 'Project screenshot 16:10', th: 'ภาพหน้าจอผลงาน 16:10' })}
                    </div>
                  </div>
                )}
              </div>
            )}

            <div className="project-info">
              <span className="project-num" data-scroll-fade>
                {String(index + 1).padStart(2, '0')}
                {project.year && ` — ${project.year}`}
              </span>
              <h3 className={project.placeholder ? 'is-placeholder' : ''} data-scroll-fade>
                <ScrollType>{project.title}</ScrollType>
              </h3>
              <p data-scroll-fade>{t(project.description)}</p>
              <div className="project-tags">
                {project.tags.map((tag) => (
                  <span key={tag} data-scroll-fade>{tag}</span>
                ))}
              </div>
              <a href={project.link || undefined} className="btn" aria-disabled={!project.link} data-scroll-fade>
                {t({ en: 'View more', th: 'ดูเพิ่มเติม' })} <span>→</span>
              </a>
            </div>
          </article>
        ))}
      </div>

      <div className="project-all">
        <a href={url('projects.html')} className="btn btn--solid" data-scroll-fade>
          {t({ en: 'View all projects', th: 'ดูผลงานทั้งหมด' })} <span>→</span>
        </a>
      </div>
    </section>
  );
};

export default Project;
