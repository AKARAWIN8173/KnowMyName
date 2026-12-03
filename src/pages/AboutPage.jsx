import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import TornCollage from '../components/TornCollage';
import AlbumDropdown from '../components/AlbumDropdown';
import esport1 from '../assets/esport/esport-1.jpg';
import esport2 from '../assets/esport/esport-2.jpg';
import esport3 from '../assets/esport/esport-3.jpg';
import esport4 from '../assets/esport/esport-4.jpg';
import esport5 from '../assets/esport/esport-5.jpg';
import esport6 from '../assets/esport/esport-6.jpg';
import web1 from '../assets/esport-web/web-1.jpg';
import web2 from '../assets/esport-web/web-2.jpg';
import web3 from '../assets/esport-web/web-3.jpg';
import web4 from '../assets/esport-web/web-4.jpg';
import web5 from '../assets/esport-web/web-5.jpg';
import web6 from '../assets/esport-web/web-6.jpg';
import web7 from '../assets/esport-web/web-7.jpg';
import web8 from '../assets/esport-web/web-8.jpg';
import web9 from '../assets/esport-web/web-9.jpg';
import web10 from '../assets/esport-web/web-10.jpg';
import obs1 from '../assets/esport-obs/obs-1.jpg';
import obs2 from '../assets/esport-obs/obs-2.jpg';
import obs3 from '../assets/esport-obs/obs-3.jpg';
import obs4 from '../assets/esport-obs/obs-4.jpg';
import obs5 from '../assets/esport-obs/obs-5.jpg';
import obs6 from '../assets/esport-obs/obs-6.jpg';
import obs7 from '../assets/esport-obs/obs-7.jpg';
import obs8 from '../assets/esport-obs/obs-8.jpg';
import obs9 from '../assets/esport-obs/obs-9.jpg';
import obs10 from '../assets/esport-obs/obs-10.jpg';
import pp1 from '../assets/pp/pp-1.jpg';
import chessKnight from '../assets/chess/knight.webp';
import chessKing from '../assets/chess/king.webp';
import profile from '../assets/profile.jpg';
import { useLang } from '../i18n/context';
import './AboutPage.css';
import { BASE, url } from '../utils/url';

/*
  ===== หน้า "ทำความรู้จักผม" (about.html) =====
  แก้ข้อมูลทั้งหมดได้ที่ object ด้านล่างนี้
  ข้อความที่ขึ้นต้นด้วย [ ... ] คือช่องที่ยังรอข้อมูลจริง — จะแสดงเป็นสีจาง ๆ มีเส้นประใต้
  ใส่ข้อมูลจริงแทนแล้วลบวงเล็บ [ ] ออก ก็จะแสดงผลตามปกติ
*/
// คำนวณอายุจากวันเกิด — อายุจะเพิ่มเองทุกปี ไม่ต้องมาแก้
const BIRTHDAY = new Date(2006, 9, 8); // 8 ตุลาคม 2006 (เดือนเริ่มนับจาก 0)
const getAge = (birth) => {
  const now = new Date();
  let age = now.getFullYear() - birth.getFullYear();
  const hadBirthday =
    now.getMonth() > birth.getMonth() ||
    (now.getMonth() === birth.getMonth() && now.getDate() >= birth.getDate());
  if (!hadBirthday) age -= 1;
  return age;
};

const L = (en, th) => ({ en, th });

const data = {
  nameTh: 'อัครวินท์ ต่ายแสง',
  nameEn: 'Akarawin Tyesang',
  nicknames: L('Tham / Nirun', 'ธาม / นิรันด์'),
  roles: ['FullStack Developer', 'BackEnd Developer', 'Graphic Design'],

  facts: [
    { label: L('Name', 'ชื่อ'), value: L('Akarawin Tyesang', 'อัครวินท์ ต่ายแสง') },
    { label: L('Nickname', 'ชื่อเล่น'), value: L('Tham / Nirun', 'ธาม / นิรันด์') },
    { label: L('Birthday', 'วันเกิด'), value: L('8 October 2006', '8 ตุลาคม 2006') },
    { label: L('Age', 'อายุ'), value: L(`${getAge(BIRTHDAY)} years`, `${getAge(BIRTHDAY)} ปี`) },
    { label: L('Province', 'จังหวัด'), value: L('Kamphaeng Phet, Thailand', 'กำแพงเพชร') },
    { label: L('Email', 'อีเมล'), value: 'tmzolokung@gmail.com' },
  ],

  education: [
    {
      period: '2025 – Present',
      title: L('Higher Vocational Diploma in Information Technology', 'ปวส. สาขาเทคโนโลยีสารสนเทศ'),
      place: L('Kamphaeng Phet Technical College', 'วิทยาลัยเทคนิคกำแพงเพชร'),
      note: L(
        'Studying web development on both the Frontend and Backend',
        'ศึกษาการพัฒนาเว็บไซต์ทั้ง Frontend และ Backend',
      ),
    },
    {
      period: '2022',
      title: L('Vocational Certificate in Information Technology', 'ปวช. สาขาเทคโนโลยีสารสนเทศ'),
      place: L('Kamphaeng Phet Technical College', 'วิทยาลัยเทคนิคกำแพงเพชร'),
      note: L('Studied the fundamentals of web development', 'ศึกษาการพัฒนาเว็บไซต์เบื้องต้น'),
    },
    {
      period: '2019',
      title: L('Lower Secondary School', 'มัธยมศึกษาตอนต้น'),
      place: L('Watchara Wittaya School', 'โรงเรียนวัชรวิทยา'),
    },
  ],

  experience: [
    {
      period: '20 Nov 2026 – 20 Feb 2027',
      title: L('Kamphaeng Phet Provincial Esports Association', 'สมาคมอีสปอร์ตจังหวัดกำแพงเพชร'),
      roles: ['Web Developer', 'OBS Manager', L('Caster', 'Caster (นักพากย์)'), 'Graphic Designer'],
      points: [
        L('Designed the tournament broadcast scenes', 'ออกแบบ Scene การแข่งขัน'),
        L(
          'Built a control system for the data shown as overlays in OBS',
          'ทำระบบควบคุมข้อมูลที่นำมาแสดงใน OBS แบบ Overlay',
        ),
        L(
          'Built a team registration website with an admin back office for managing teams and players',
          'ทำเว็บไซต์สมัครทีมนักแข่ง พร้อมระบบหลังบ้านสำหรับจัดการทีมและนักแข่ง',
        ),
        L('Worked on site, setting up the venue for matches', 'ออกงานจัดเตรียมสถานที่สำหรับการแข่งขัน'),
        L('Served as a match caster', 'เป็นนักพากย์การแข่งขัน'),
      ],
      // อัลบั้มรูป — เพิ่มอัลบั้ม/รูปได้โดย import แล้วใส่ใน array นี้
      galleries: [
        {
          title: L('Web development', 'รูปงานทำเว็บ'),
          images: [
            {
              src: web1,
              alt: L('Academy League 2027 home page', 'หน้าแรกเว็บไซต์ Academy League 2027'),
            },
            { src: web2, alt: L('Schedule and FAQ section', 'ส่วนกำหนดการและคำถามที่พบบ่อย') },
            {
              src: web3,
              alt: L(
                'Website footer of the Kamphaeng Phet Provincial Esports Association',
                'Footer เว็บไซต์สมาคมกีฬาอีสปอร์ตจังหวัดกำแพงเพชร',
              ),
            },
            {
              src: web4,
              alt: L(
                'Sign-up page with 3-step email verification',
                'หน้าสมัครสมาชิก ยืนยันอีเมล 3 ขั้นตอน',
              ),
            },
            { src: web5, alt: L('Admin — overview dashboard', 'หลังบ้าน — แดชบอร์ดภาพรวม') },
            { src: web6, alt: L('Admin — user management', 'หลังบ้าน — จัดการผู้ใช้') },
            {
              src: web7,
              alt: L('Admin — registration status management', 'หลังบ้าน — จัดการสถานะการรับสมัคร'),
            },
            { src: web8, alt: L('Admin — editing team details', 'หลังบ้าน — แก้ไขข้อมูลทีม') },
            {
              src: web9,
              alt: L('Admin — editing players and substitutes', 'หลังบ้าน — แก้ไขผู้เล่นและตัวสำรอง'),
            },
            {
              src: web10,
              alt: L('Admin — team and player details', 'หลังบ้าน — รายละเอียดทีมและผู้เล่น'),
            },
          ],
        },
        {
          title: L('OBS work', 'งาน OBS'),
          images: [
            {
              src: obs6,
              alt: L(
                'OBS Starting scene with a countdown',
                'Scene Starting ใน OBS พร้อมเวลานับถอยหลัง',
              ),
            },
            {
              src: obs7,
              alt: L('VS Result scene showing match scores', 'Scene VS Result แสดงผลคะแนนการแข่งขัน'),
            },
            { src: obs8, alt: L('OBS Ending scene', 'Scene Ending ใน OBS') },
            {
              src: obs4,
              alt: L(
                'Broadcast overlay control — InGame scene',
                'ระบบควบคุม Broadcast Overlay — Scene InGame',
              ),
            },
            {
              src: obs3,
              alt: L(
                'Control panel — Starting scene and countdown',
                'ระบบควบคุม — Scene Starting และเวลานับถอยหลัง',
              ),
            },
            {
              src: obs1,
              alt: L(
                'Control panel — team info, logos and scores',
                'ระบบควบคุม — ข้อมูลทีม โลโก้ และคะแนน',
              ),
            },
            { src: obs2, alt: L('Scrolling sponsor logo manager', 'ระบบจัดการโลโก้ผู้สนับสนุนแบบเลื่อน') },
            {
              src: obs5,
              alt: L('Team colours and match round label settings', 'ตั้งค่าสีทีมและป้ายรอบการแข่งขัน'),
            },
            {
              src: obs10,
              alt: L('Winner announcement screen (Match Result)', 'หน้าประกาศผู้ชนะ (Match Result)'),
            },
            { src: obs9, alt: L('Winner announcement prototype', 'ต้นแบบหน้าประกาศผู้ชนะ') },
          ],
        },
        {
          title: L('At the events', 'รูปออกงาน'),
          images: [
            {
              src: esport6,
              alt: L('Street Fighter 6 match on stage', 'การแข่งขัน Street Fighter 6 บนเวที'),
            },
            {
              src: esport2,
              alt: L('ROV teams on the competition stage', 'ทีมนักแข่ง ROV บนเวทีการแข่งขัน'),
            },
            {
              src: esport1,
              alt: L(
                'Kamphaeng Phet Provincial Esports Championship 2026',
                'การแข่งขันกีฬาอีสปอร์ตชิงแชมป์จังหวัดกำแพงเพชร ประจำปี 2569',
              ),
            },
            {
              src: esport5,
              alt: L('ROV stage and live-stream cameras', 'เวทีการแข่งขัน ROV และกล้องถ่ายทอดสด'),
            },
            {
              src: esport4,
              alt: L(
                'Atmosphere in front of the stage during a match',
                'บรรยากาศหน้าเวทีระหว่างการแข่งขัน',
              ),
            },
            { src: esport3, alt: L('Award ceremony for the winners', 'พิธีมอบรางวัลผู้ชนะการแข่งขัน') },
          ],
        },
      ],
    },
    {
      period: '20 May – 20 Sep 2024',
      title: 'PP COLOUR',
      roles: ['Graphic Designer'],
      points: [
        L(
          'Designed graphics for advertising and print media in Adobe Photoshop',
          'ออกแบบกราฟิกสำหรับงานโฆษณาและสื่อสิ่งพิมพ์ด้วยโปรแกรม Adobe Photoshop',
        ),
        L(
          'Installed signs, stickers and other advertising media',
          'ติดตั้งป้าย สติกเกอร์ และสื่อโฆษณาต่าง ๆ',
        ),
        L(
          'Worked with clients to meet their requirements and deliver projects on target',
          'ประสานงานกับลูกค้าเพื่อให้โครงการเป็นไปตามความต้องการ และส่งมอบงานได้ตามเป้าหมาย',
        ),
      ],
      galleries: [
        {
          title: L('Sign design sample', 'ตัวอย่างงานออกแบบป้าย'),
          images: [
            {
              src: pp1,
              alt: L(
                'Grilled squid shop sign designed in Adobe Photoshop',
                'ป้ายร้านหมึกย่าง ออกแบบด้วย Adobe Photoshop',
              ),
            },
          ],
        },
      ],
    },
  ],

  interests: [
    'FullStack Web Development',
    'Graphic Design',
    L('Chess', 'เล่นหมากรุกสากล'),
    L('Game streaming', 'สตรีมเกม'),
  ],

  goal: L(
    'My goal is to become a Full Stack Developer who plans systems carefully, writes code that is easy to read and maintain, and keeps improving step by step until I reach where I want to be — just like chess, where you have to read the whole game before making a move.',
    'เป้าหมายของผมคือการเป็น Full Stack Developer ที่วางแผนระบบอย่างรอบคอบ เขียนโค้ดที่อ่านง่ายและดูแลต่อได้ และพัฒนาตัวเองทีละก้าวจนไปถึงจุดที่ตั้งใจไว้ เหมือนการเล่นหมากรุกที่ต้องมองเกมให้ขาดก่อนเดินหมาก',
  ),
};

// แสดงข้อความตามภาษา ถ้าเป็นช่องที่ยังไม่ได้กรอก [ ... ] จะใส่ class ให้ดูจาง
const T = ({ children, as: Tag = 'span', className = '' }) => {
  const { t } = useLang();
  const text = t(children);
  const isPlaceholder = typeof text === 'string' && text.trim().startsWith('[');
  return (
    <Tag className={`${className} ${isPlaceholder ? 'is-placeholder' : ''}`.trim()}>{text}</Tag>
  );
};

const Timeline = ({ items }) => (
  <ol className="ap-timeline">
    {items.map((item, i) => (
      <li key={i}>
        <T className="ap-period">{item.period}</T>
        <div>
          <T as="h3">{item.title}</T>
          {item.place && (
            <T as="p" className="ap-place">
              {item.place}
            </T>
          )}
          {item.note && (
            <T as="p" className="ap-note">
              {item.note}
            </T>
          )}
          {item.roles && (
            <ul className="ap-roles-sm">
              {item.roles.map((r, k) => (
                <T as="li" key={k}>
                  {r}
                </T>
              ))}
            </ul>
          )}
          {item.points && (
            <ul className="ap-points">
              {item.points.map((pt, k) => (
                <T as="li" key={k}>
                  {pt}
                </T>
              ))}
            </ul>
          )}
          {item.galleries && <AlbumDropdown galleries={item.galleries} />}
        </div>
      </li>
    ))}
  </ol>
);

const Block = ({ id, num, title, children }) => (
  <section id={id} className="ap-block">
    <div className="ap-block-head">
      <span>{num}</span>
      <T as="h2">{title}</T>
    </div>
    <div className="ap-block-body">{children}</div>
  </section>
);

const AboutPage = () => {
  const { lang, t } = useLang();
  return (
    <>
      <Navbar base={BASE} />
      <main className="about-page">
        {/* ---------- Intro ---------- */}
        <section id="home" className="ap-hero container">
          <a href={url('#about')} className="ap-back">
            ← {t(L('Back to home', 'กลับหน้าหลัก'))}
          </a>

          <div className="ap-hero-grid">
            <div>
              <span className="section-subtitle">Know me</span>
              <h1 className="ap-title">
                {data.nameEn}
                <span className="dot">.</span>
              </h1>
              <p className="ap-name-th">
                {lang === 'th' ? data.nameTh : 'Nickname'} <span>— {t(data.nicknames)}</span>
              </p>

              {lang === 'th' ? (
                <p className="ap-lead">
                  สวัสดีครับ ผมชื่อ <em>อัครวินท์ ต่ายแสง</em> <span className="nb">ชื่อเล่น</span> <em>ธาม</em>{' '}
                  หรือจะเรียก <em>นิรันด์</em> ก็ได้ครับ ปัจจุบันกำลังศึกษาอยู่ระดับ <strong>ปวส.</strong>{' '}
                  <strong>สาขาเทคโนโลยีสารสนเทศ</strong> ที่ <strong>วิทยาลัยเทคนิคกำแพงเพชร</strong>
                </p>
              ) : (
                <p className="ap-lead">
                  Hi, I&apos;m <em>Akarawin Tyesang</em> — you can call me <em>Tham</em> or{' '}
                  <em>Nirun</em>. I&apos;m currently studying for a{' '}
                  <strong>Higher Vocational Diploma</strong> in{' '}
                  <strong>Information Technology</strong> at{' '}
                  <strong>Kamphaeng Phet Technical College</strong>.
                </p>
              )}

              <ul className="ap-roles">
                {data.roles.map((r) => (
                  <li key={r}>{r}</li>
                ))}
              </ul>
            </div>

            <figure className="ap-photo">
              {/* ตัวหมากรุกด้านหลังรูป */}
              <img src={chessKing} alt="" className="ap-chess ap-chess--king" aria-hidden="true" />
              <img
                src={chessKnight}
                alt=""
                className="ap-chess ap-chess--knight"
                aria-hidden="true"
              />
              <TornCollage
                src={profile}
                alt={lang === 'th' ? data.nameTh : data.nameEn}
                label="Know me"
                name={data.nameEn}
                position="55% 30%"
              />
            </figure>
          </div>
        </section>

        <div className="container ap-content">
          <Block num="01" title={L('Personal info', 'ข้อมูลส่วนตัว')}>
            <dl className="ap-facts">
              {data.facts.map((f) => (
                <div key={f.label.en}>
                  <T as="dt">{f.label}</T>
                  <T as="dd">{f.value}</T>
                </div>
              ))}
            </dl>
          </Block>

          <Block num="02" title={L('Education', 'การศึกษา')}>
            <Timeline items={data.education} />
          </Block>

          <Block
            id="experience"
            num="03"
            title={L('Experience & Activities', 'ประสบการณ์ & กิจกรรม')}
          >
            <Timeline items={data.experience} />
          </Block>

          <Block num="04" title={L('Interests', 'ความสนใจ')}>
            <ul className="ap-chips">
              {data.interests.map((it, k) => (
                <T as="li" key={k}>
                  {it}
                </T>
              ))}
            </ul>
          </Block>

          <Block num="05" title={L('Goal', 'เป้าหมาย')}>
            <T as="p" className="ap-goal">
              {data.goal}
            </T>
            <div className="ap-actions">
              <a href={url('#project')} className="btn btn--solid">
                {t(L('See my work', 'ดูผลงานของผม'))} <span>→</span>
              </a>
              <a href={url('#skills')} className="ap-link">
                {t(L('Skills', 'ทักษะและความสามารถ'))}
              </a>
            </div>
          </Block>
        </div>
      </main>
      <Footer base={BASE} />
    </>
  );
};

export default AboutPage;
