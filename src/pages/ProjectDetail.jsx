import { useEffect, useState } from 'react';
import Lightbox from '../components/Lightbox';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import TornAlbum from '../components/TornAlbum';
import ScrollType from '../components/ScrollType';
import shot1 from '../assets/portfolio/shot-1.jpg';
import shot2 from '../assets/portfolio/shot-2.jpg';
import shot3 from '../assets/portfolio/shot-3.jpg';
import web1 from '../assets/esport-web/web-1.jpg';
import web2 from '../assets/esport-web/web-2.jpg';
import web4 from '../assets/esport-web/web-4.jpg';
import web5 from '../assets/esport-web/web-5.jpg';
import web7 from '../assets/esport-web/web-7.jpg';
import web10 from '../assets/esport-web/web-10.jpg';
import obs4 from '../assets/esport-obs/obs-4.jpg';
import obs6 from '../assets/esport-obs/obs-6.jpg';
import obs7 from '../assets/esport-obs/obs-7.jpg';
import { useLang } from '../i18n/context';
import './ProjectDetail.css';
import { BASE, url } from '../utils/url';
import useScrollFade from '../utils/useScrollFade';

/*
  ===== หน้ารายละเอียดผลงาน (project.html?id=...) =====
  เพิ่มผลงานใหม่ได้โดยใส่ข้อมูลใน PROJECTS (key = id ที่ใช้ในลิงก์)
  เช่น /project.html?id=knowmyname
*/
const L = (en, th) => ({ en, th });

const PROJECTS = {
  knowmyname: {
    title: 'KnowMyName Portfolio',
    overview: L(
      'KnowMyName is my personal portfolio website, introducing who I am, my skills, experience and work. It is designed in a minimal black, white and gold theme with small interactive details — a mouse-following spotlight, torn-paper photos and albums that spread out on hover. Built with React and Vite as a multi-page site that works on both desktop and mobile.',
      'KnowMyName คือเว็บไซต์ Portfolio ส่วนตัวที่ใช้แนะนำตัว ทักษะ ประสบการณ์ และผลงาน ออกแบบในธีมขาว-ดำ-ทองแบบ minimal เน้นรายละเอียดเล็ก ๆ ที่โต้ตอบกับผู้ใช้ เช่น แสงตามเมาส์ รูปกระดาษฉีก และอัลบั้มที่กางออกเมื่อชี้ พัฒนาด้วย React และ Vite แบ่งเป็นหลายหน้า และรองรับทั้งคอมพิวเตอร์และมือถือ',
    ),
    meta: [
      { label: L('Year', 'ปี'), value: '2026' },
      { label: L('Type', 'ประเภท'), value: 'Personal Portfolio' },
      {
        label: L('Role', 'บทบาท'),
        value: L('Personal portfolio to introduce myself', 'Portfolio ส่วนตัวที่ใช้แนะนำตัว'),
      },
      { label: L('Tools', 'เครื่องมือ'), value: 'React 19 · Vite 8' },
    ],
    gallery: [
      { src: shot1, alt: L('Home — Hero with the AKARAWIN name', 'หน้าแรก — Hero และชื่อ AKARAWIN') },
      {
        src: shot2,
        alt: L('About me section with the torn-paper photo', 'ส่วน About me พร้อมรูปแบบกระดาษฉีก'),
      },
      { src: shot3, alt: L('Contact section and footer', 'ส่วนติดต่อและ Footer') },
    ],
    features: [
      {
        title: L('Black, white & gold theme', 'ธีมขาว-ดำ-ทอง'),
        text: L(
          'A minimal design driven by one set of CSS variables for the gold across the whole site — change the tone from a single place.',
          'ออกแบบแบบ minimal ใช้ CSS Variables ชุดเดียวกำหนดสีทองทั้งเว็บ เปลี่ยนโทนได้จากจุดเดียว',
        ),
      },
      {
        title: 'Hero Spotlight',
        text: L(
          'A gold light follows the mouse, and the profile photo turns from black-and-white to full colour on hover — without re-rendering the page.',
          'แสงทองวิ่งตามเมาส์ และรูปโปรไฟล์เปลี่ยนจากขาว-ดำเป็นสีจริงเมื่อชี้ โดยไม่ทำให้หน้าเว็บ re-render',
        ),
      },
      {
        title: 'Torn Paper Collage',
        text: L(
          'Torn-paper frames, tape and notes made entirely with CSS clip-path — no extra image files.',
          'กรอบรูปแบบกระดาษฉีก เทปกาว และโน้ต สร้างด้วย CSS clip-path ทั้งหมด ไม่ใช้ไฟล์รูปเพิ่ม',
        ),
      },
      {
        title: L('Stacked photo albums', 'อัลบั้มรูปแบบกองซ้อน'),
        text: L(
          'Photos sit in a pile, spread out on hover, the hovered photo lifts up, and a click opens it full-screen — with arrow-key and Esc support.',
          'รูปกองซ้อนกัน ชี้เพื่อกางออก รูปที่ชี้ลอยขึ้นมา และคลิกเพื่อดูภาพเต็ม รองรับปุ่มลูกศรและ Esc',
        ),
      },
      {
        title: L('Projects from GitHub', 'ดึงผลงานจาก GitHub'),
        text: L(
          'The All Projects page pulls repositories live from the GitHub API, with caching and language filters.',
          'หน้าผลงานทั้งหมดดึงข้อมูล repository แบบสดจาก GitHub API พร้อมแคชและปุ่มกรองตามภาษา',
        ),
      },
      {
        title: L('Contact popup', 'ป๊อปอัพติดต่อ'),
        text: L(
          'The Contact button opens a popup with all contact channels — copy the email in one click, close with Esc or by clicking the backdrop.',
          'ปุ่ม Contact เปิดป๊อปอัพช่องทางติดต่อ คัดลอกอีเมลได้ในคลิกเดียว ปิดได้ด้วยปุ่ม Esc หรือคลิกพื้นหลัง',
        ),
      },
      {
        title: 'Responsive',
        text: L(
          'The layout adapts to every screen size, with a hamburger menu on mobile.',
          'จัดวางใหม่ให้เหมาะกับทุกขนาดจอ พร้อมเมนู hamburger บนมือถือ',
        ),
      },
      {
        title: L('Multi-page with Vite', 'Multi-page ด้วย Vite'),
        text: L(
          'Split into Home, Know Me, All Projects and project detail pages that share the same components.',
          'แยกเป็นหน้าแรก ทำความรู้จักผม ผลงานทั้งหมด และหน้ารายละเอียดผลงาน โดยใช้ component ร่วมกัน',
        ),
      },
    ],
    stack: [
      'React 19',
      'Vite 8',
      'JavaScript (ES2023)',
      'CSS Custom Properties',
      'CSS clip-path',
      'GitHub REST API',
      'ESLint',
    ],
    pages: [
      {
        name: L('Home', 'หน้าแรก'),
        href: url(''),
        desc: L(
          'Hero, About me, Skills, Projects and Contact',
          'Hero, About me, Skills, Projects และ Contact',
        ),
      },
      {
        name: L('Know Me', 'ทำความรู้จักผม'),
        href: url('about.html'),
        desc: L(
          'Background, education, experience and photo albums',
          'ประวัติ การศึกษา ประสบการณ์ และอัลบั้มผลงาน',
        ),
      },
      {
        name: L('All Projects', 'ผลงานทั้งหมด'),
        href: url('projects.html'),
        desc: L('A list of projects pulled from GitHub', 'รายการผลงานที่ดึงมาจาก GitHub'),
      },
    ],
    repo: 'https://github.com/AKARAWIN8173/KnowMyName',
  },
  esport: {
    title: 'Esport Academy League 2027',
    overview: L(
      'A team registration website for the ACADEMY LEAGUE 2027 tournament, with an admin back office, built for the Kamphaeng Phet Provincial Esports Association.',
      'งานพัฒนาเว็บไซต์รับสมัครทีมการแข่งขัน ACADEMY LEAGUE 2027 พร้อมระบบหลังบ้านสำหรับผู้ดูแลให้สมาคมกีฬาอีสปอร์ตจังหวัดกำแพงเพชร',
    ),
    meta: [
      { label: L('Period', 'ช่วงเวลา'), value: 'Nov 2026 – Feb 2027' },
      {
        label: L('Organization', 'องค์กร'),
        value: L('Kamphaeng Phet Provincial Esports Association', 'สมาคมกีฬาอีสปอร์ตจังหวัดกำแพงเพชร'),
      },
      { label: L('Role', 'บทบาท'), value: L('Tournament team registration', 'รับสมัครทีมการแข่งขัน') },
      { label: L('Tools', 'เครื่องมือ'), value: 'Laravel' },
    ],
    gallery: [
      { src: web1, alt: L('Academy League 2027 home page', 'หน้าแรกเว็บไซต์ Academy League 2027') },
      {
        src: web4,
        alt: L('Sign-up page with 3-step email verification', 'หน้าสมัครสมาชิก ยืนยันอีเมล 3 ขั้นตอน'),
      },
      { src: web5, alt: L('Admin — overview dashboard', 'หลังบ้าน — แดชบอร์ดภาพรวม') },
      {
        src: obs6,
        alt: L('OBS Starting scene with a countdown', 'Scene Starting ใน OBS พร้อมเวลานับถอยหลัง'),
      },
      {
        src: obs7,
        alt: L('VS Result scene showing match scores', 'Scene VS Result แสดงผลคะแนนการแข่งขัน'),
      },
      {
        src: obs4,
        alt: L(
          'Broadcast overlay control — InGame scene',
          'ระบบควบคุม Broadcast Overlay — Scene InGame',
        ),
      },
    ],
    features: [
      {
        title: L('Tournament website', 'เว็บไซต์การแข่งขัน'),
        text: L(
          'A home page introducing ACADEMY LEAGUE 2027 with a tournament overview, schedule and FAQ.',
          'หน้าแรกแนะนำ ACADEMY LEAGUE 2027 พร้อมภาพรวมการแข่งขัน กำหนดการ และคำถามที่พบบ่อย',
        ),
        image: web2,
      },
      {
        title: L('Sign-up + email verification', 'สมัครสมาชิก + ยืนยันอีเมล'),
        text: L(
          'A 3-step sign-up where the system emails a 6-digit code to confirm the user really owns the address.',
          'สมัครสมาชิก 3 ขั้นตอน ระบบส่งรหัส 6 หลักไปที่อีเมลเพื่อยืนยันว่าเป็นเจ้าของอีเมลจริง',
        ),
        image: web4,
      },
      {
        title: L('Team registration', 'ระบบสมัครทีม'),
        text: L(
          'Register a team with its logo, starting players and substitutes, year, department, in-game name and UID.',
          'ลงทะเบียนทีมพร้อมโลโก้ ผู้เล่นตัวจริงและตัวสำรอง ชั้นปี แผนก ชื่อในเกม และ UID',
        ),
        image: web10,
      },
      {
        title: L('Admin dashboard', 'แดชบอร์ดผู้ดูแล'),
        text: L(
          'See totals for teams, players and users, manage the team list, edit details and set user permissions.',
          'ดูสรุปจำนวนทีม ผู้เล่น และผู้ใช้ จัดการรายการทีม แก้ไขข้อมูล และกำหนดสิทธิ์ผู้ใช้',
        ),
        image: web5,
      },
      {
        title: L('Registration status control', 'จัดการสถานะการรับสมัคร'),
        text: L(
          'Switch between Not open / Opening soon / Open, and schedule registration to open automatically.',
          'สลับสถานะ ยังไม่เปิด / กำลังจะเปิด / เปิดรับสมัคร และตั้งเวลาให้เปิดรับสมัครอัตโนมัติ',
        ),
        image: web7,
      },
    ],
    responsibilities: [
      L('Designed and developed the tournament website', 'ออกแบบและพัฒนาหน้าเว็บไซต์การแข่งขัน'),
      L('Built sign-up with email verification', 'ทำระบบสมัครสมาชิกพร้อมยืนยันอีเมล'),
      L('Built the team registration system', 'ทำระบบสมัครทีมนักแข่ง'),
      L(
        'Built the admin back office for managing teams, players and users',
        'ทำระบบหลังบ้านสำหรับจัดการทีม นักแข่ง และผู้ใช้',
      ),
      L('Built registration status management', 'ทำระบบจัดการสถานะการรับสมัคร'),
    ],
    stack: ['Laravel', 'PHP', 'HTML', 'CSS', 'JavaScript'],
    repo: 'https://github.com/AKARAWIN8173/EsportKpp',
  },
};

// สร้างรายการหัวข้อตามข้อมูลที่ผลงานนั้นมี (ไม่มีข้อมูล = ไม่แสดงหัวข้อนั้น) แล้วใส่เลขให้อัตโนมัติ
const sections = (project, openFeature, t) =>
  [
    project.overview && {
      key: 'overview',
      title: L('Overview', 'ภาพรวม'),
      body: <p className="pd-overview" data-scroll-fade>{t(project.overview)}</p>,
    },
    project.features && {
      key: 'features',
      title: L('Key features', 'ฟีเจอร์เด่น'),
      body: (
        <ol className="pd-features">
          {project.features.map((f, i) => (
            <li key={i} className={f.image ? 'has-image' : ''}>
              {f.image && (
                <button
                  type="button"
                  className="pd-feature-img"
                  data-scroll-fade
                  onClick={() => openFeature(f.image)}
                  aria-label={`${t(L('View full image', 'ดูรูปเต็ม'))}: ${t(f.title)}`}
                >
                  <img src={f.image} alt={t(f.title)} loading="lazy" />
                  <span className="pd-zoom" aria-hidden="true">
                    ⤢ {t(L('View full image', 'ดูรูปเต็ม'))}
                  </span>
                </button>
              )}
              <div className="pd-feature-body">
                <span className="pd-num" data-scroll-fade>{String(i + 1).padStart(2, '0')}</span>
                <h3 data-scroll-fade><ScrollType>{t(f.title)}</ScrollType></h3>
                <p data-scroll-fade>{t(f.text)}</p>
              </div>
            </li>
          ))}
        </ol>
      ),
    },
    project.responsibilities && {
      key: 'roles',
      title: L('My responsibilities', 'สิ่งที่ผมรับผิดชอบ'),
      body: (
        <ul className="pd-roles">
          {project.responsibilities.map((r, i) => (
            <li key={i} data-scroll-fade>{t(r)}</li>
          ))}
        </ul>
      ),
    },
    project.stack && {
      key: 'stack',
      title: L('Tech stack', 'เทคโนโลยีที่ใช้'),
      body: (
        <ul className="pd-stack">
          {project.stack.map((s) => (
            <li key={s} data-scroll-fade>{s}</li>
          ))}
        </ul>
      ),
    },
    project.pages && {
      key: 'pages',
      title: L('Pages', 'หน้าภายในเว็บ'),
      body: (
        <ul className="pd-pages">
          {project.pages.map((pg) => (
            <li key={pg.href}>
              <a href={pg.href}>
                <b data-scroll-fade>{t(pg.name)}</b>
                <small data-scroll-fade>{t(pg.desc)}</small>
                <span aria-hidden="true" data-scroll-fade>→</span>
              </a>
            </li>
          ))}
        </ul>
      ),
    },
  ].filter(Boolean);

const ProjectDetail = () => {
  useScrollFade();
  const { t } = useLang();
  const id = new URLSearchParams(window.location.search).get('id');
  const project = PROJECTS[id];
  const [featureIndex, setFeatureIndex] = useState(null);

  // รูปของฟีเจอร์ทั้งหมด สำหรับเลื่อนดูในหน้าดูภาพเต็ม
  const featureImages = (project?.features || [])
    .filter((f) => f.image)
    .map((f) => ({ src: f.image, alt: `${t(f.title)} — ${t(f.text)}` }));
  const openFeature = (src) => setFeatureIndex(featureImages.findIndex((img) => img.src === src));

  useEffect(() => {
    document.title = project
      ? `${project.title} — AKARAWIN`
      : `${t(L('Project not found', 'ไม่พบผลงาน'))} — AKARAWIN`;
  }, [project, t]);

  return (
    <>
      <Navbar base={BASE} />
      <main className="project-detail">
        {!project ? (
          <section id="home" className="container pd-missing">
            <h1 data-scroll-fade><ScrollType>{t(L('Project not found', 'ไม่พบผลงานนี้'))}</ScrollType></h1>
            <a href={url('projects.html')} className="btn" data-scroll-fade>
              ← {t(L('Back to all projects', 'กลับไปหน้าผลงานทั้งหมด'))}
            </a>
          </section>
        ) : (
          <>
            <section id="home" className="container pd-hero">
              <a href={url('projects.html')} className="pd-back" data-scroll-fade>
                ← {t(L('All projects', 'ผลงานทั้งหมด'))}
              </a>
              <span className="section-subtitle" data-scroll-fade>Project</span>
              <h1 className="pd-title" data-scroll-fade>
                <ScrollType dot>{project.title}</ScrollType>
              </h1>
              {project.tagline && <p className="pd-tagline" data-scroll-fade>{t(project.tagline)}</p>}

              <dl className="pd-meta">
                {project.meta.map((m) => (
                  <div key={m.label.en}>
                    <dt data-scroll-fade>{t(m.label)}</dt>
                    <dd data-scroll-fade>{t(m.value)}</dd>
                  </div>
                ))}
              </dl>

              <div className="pd-gallery">
                <TornAlbum
                  title={project.title}
                  images={project.gallery}
                  showHead={false}
                  variant="clean"
                />
              </div>
            </section>

            <div className="container pd-content">
              {sections(project, openFeature, t).map((sec, idx) => (
                <section key={sec.key} className="pd-block">
                  <div className="pd-block-head">
                    <span data-scroll-fade>{String(idx + 1).padStart(2, '0')}</span>
                    <h2 data-scroll-fade><ScrollType>{t(sec.title)}</ScrollType></h2>
                  </div>
                  {sec.body}
                </section>
              ))}

              <div className="pd-actions">
                <a
                  href={project.repo}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn--solid"
                  data-scroll-fade
                >
                  {t(L('View code on GitHub', 'ดูโค้ดบน GitHub'))} <span>↗</span>
                </a>
                {project.links?.map((l) => (
                  <a key={l.href} href={l.href} className="btn" data-scroll-fade>
                    {t(l.label)} <span>→</span>
                  </a>
                ))}
                <a href={url('projects.html')} className="btn" data-scroll-fade>
                  {t(L('All projects', 'ผลงานทั้งหมด'))} <span>→</span>
                </a>
              </div>
            </div>
          </>
        )}
      </main>
      <Lightbox images={featureImages} index={featureIndex} onChange={setFeatureIndex} />
      <Footer base={BASE} />
    </>
  );
};

export default ProjectDetail;
