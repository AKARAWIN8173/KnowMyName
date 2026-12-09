import './Skills.css';
import ScrollType from './ScrollType';
import { useLang } from '../i18n/context';

const CDN = 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons';
const icon = (name, variant = 'original') => `${CDN}/${name}/${name}-${variant}.svg`;

const groups = [
  {
    title: 'Frontend',
    desc: { en: 'Beautiful, smooth, easy-to-use interfaces', th: 'หน้าเว็บที่สวย ลื่น ใช้งานง่าย' },
    skills: [
      { name: 'React', icon: icon('react'), core: true },
      { name: 'JavaScript', icon: icon('javascript') },
      { name: 'HTML5', icon: icon('html5') },
      { name: 'CSS3', icon: icon('css3') },
      { name: 'Tailwind CSS', icon: icon('tailwindcss') },
    ],
  },
  {
    title: 'Backend',
    desc: { en: 'APIs and server-side systems', th: 'API และระบบหลังบ้าน' },
    skills: [
      { name: 'Node.js', icon: icon('nodejs'), core: true },
      { name: 'Express.js', icon: icon('express'), invert: true },
      { name: 'Sequelize', icon: icon('sequelize') },
      { name: 'PHP', icon: icon('php') },
      { name: 'Python', icon: icon('python') },
    ],
  },
  {
    title: 'Database & Security',
    desc: { en: 'Data storage and authentication', th: 'จัดเก็บข้อมูลและยืนยันตัวตน' },
    skills: [
      { name: 'MySQL', icon: icon('mysql'), light: true },
      { name: 'JWT', text: 'JWT' },
    ],
  },
  {
    title: 'Tools',
    desc: { en: 'Tools I use every day', th: 'เครื่องมือที่ใช้ทำงานทุกวัน' },
    skills: [
      { name: 'Git', icon: icon('git') },
      { name: 'Postman', icon: icon('postman') },
      { name: 'Docker', icon: icon('docker') },
    ],
  },
];

const total = groups.reduce((sum, g) => sum + g.skills.length, 0);

const Skills = () => {
  const { lang, t } = useLang();
  return (
    <section id="skills" className="section container skills">
      <header className="skills-head">
        <div>
          <span className="section-subtitle" data-scroll-fade>My skills &amp; expertise</span>
          <h2 className="section-title" data-scroll-fade>
            <ScrollType dot>{'TECHNICAL\nPROFICIENCY'}</ScrollType>
          </h2>
        </div>

        <div className="skills-intro">
          {lang === 'th' ? (
            <p data-scroll-fade>
              ผมถนัดพัฒนา <b>Frontend ด้วย React</b> และ <b>Backend ด้วย Node.js</b>{' '}
              ให้ความสำคัญกับโค้ดที่เป็นระเบียบ และระบบที่ตอบโจทย์การใช้งานจริง
            </p>
          ) : (
            <p data-scroll-fade>
              I specialize in <b>Frontend with React</b> and <b>Backend with Node.js</b>, with a
              focus on clean code and systems that solve real-world needs.
            </p>
          )}
          <div className="skills-meta">
            <span data-scroll-fade>
              <b>{total}</b> skills
            </span>
            <span data-scroll-fade>
              <b>{groups.length}</b> categories
            </span>
            <span className="skills-legend" data-scroll-fade>
              <i /> Core stack
            </span>
          </div>
        </div>
      </header>

      <ol className="skills-list">
        {groups.map((group, index) => (
          <li className="skills-row" key={group.title}>
            <span className="skills-num" data-scroll-fade>{String(index + 1).padStart(2, '0')}</span>

            <div className="skills-cat">
              <h3 data-scroll-fade><ScrollType>{group.title}</ScrollType></h3>
              <p data-scroll-fade>{t(group.desc)}</p>
            </div>

            <ul className="skills-chips">
              {group.skills.map((skill) => (
                <li
                  key={skill.name}
                  data-scroll-fade
                  className={`chip ${skill.core ? 'is-core' : ''} ${skill.invert ? 'is-invert' : ''} ${
                    skill.light ? 'is-light' : ''
                  }`}
                >
                  {skill.icon ? (
                    <img src={skill.icon} alt="" loading="lazy" />
                  ) : (
                    <span className="chip-text">{skill.text}</span>
                  )}
                  {skill.name}
                </li>
              ))}
            </ul>
          </li>
        ))}
      </ol>
    </section>
  );
};

export default Skills;
