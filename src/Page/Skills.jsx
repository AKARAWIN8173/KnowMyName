import { useState } from "react";
import "./Skills.css";

// นำเข้าไอคอนจาก Simple Icons via CDN หรือ React Icons
const skillsCategories = [
  {
    category: "Languages & Core",
    skills: [
      {
        name: "HTML5",
        icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/html5/html5-original.svg",
      },
      {
        name: "CSS3",
        icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/css3/css3-original.svg",
      },
      {
        name: "JavaScript",
        icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/javascript/javascript-original.svg",
      },
      {
        name: "PHP",
        icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/php/php-original.svg",
      },
      {
        name: "Python",
        icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/python/python-original.svg",
      },
    ],
  },
  {
    category: "Frameworks & Libraries",
    skills: [
      {
        name: "React",
        icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg",
      },
      {
        name: "Tailwind CSS",
        icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/tailwindcss/tailwindcss-original.svg",
      },
      {
        name: "Node.js",
        icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nodejs/nodejs-original.svg",
      },
      {
        name: "Express.js",
        icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/express/express-original.svg",
        invert: true,
      },
      {
        name: "Sequelize",
        icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/sequelize/sequelize-original.svg",
      },
    ],
  },
  {
    category: "Databases & Security",
    skills: [
      {
        name: "MySQL",
        icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mysql/mysql-original.svg",
      },
      { name: "JWT", icon: "https://jwt.io/img/pic_logo.svg" },
    ],
  },
  {
    category: "Tools & DevOps",
    skills: [
      {
        name: "Git",
        icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/git/git-original.svg",
      },
      {
        name: "Postman",
        icon: "https://www.vectorlogo.zone/logos/getpostman/getpostman-icon.svg",
      },
      {
        name: "Docker",
        icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/docker/docker-original.svg",
      },
    ],
  },
];

const Skills = () => {
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  const [isHovered, setIsHovered] = useState(false);

  const handleMouseMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    setMousePos({
      x: e.clientX - rect.left,
      y: e.clientY - rect.top,
    });
  };

  return (
    <section
      className={`skills-container ${isHovered ? "is-hovered" : ""}`}
      onMouseMove={handleMouseMove}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      style={{
        "--bg-x": `${mousePos.x}px`,
        "--bg-y": `${mousePos.y}px`,
      }}
    >
      <div className="skills-content">
        {/* ฝั่งซ้าย: ข้อความอธิบาย Skills / Mindset */}
        <div className="skills-left">
          <span className="skills-subtitle">MY SKILLS & EXPERTISE</span>
          <h2 className="skills-title">
            TECHNICAL PROFICIENCY<span className="dot-highlight">.</span>
          </h2>

          <p className="skills-description">
            ผมมุ่งมั่นพัฒนาทักษะในการเขียนโปรแกรมอย่างต่อเนื่อง
            เพื่อหาโซลูชันที่มีประสิทธิภาพและตอบโจทย์ปัญหาในการทำงานจริงอยู่เสมอ
            ให้ความสำคัญกับการเลือกใช้เทคโนโลยีที่เหมาะสมเพื่อให้ระบบมีความเสถียร
            รองรับการขยายตัว และดูแลได้ง่าย
          </p>

          <p className="skills-description">
            สำหรับการพัฒนาเว็บไซต์ ผมเชี่ยวชาญทั้งโครงสร้างฝั่งหน้าบ้าน
            (Frontend UI/UX) และการวางสถาปัตยกรรมระบบฝั่งหลังบ้าน (Backend API &
            Database Management)
            พร้อมทั้งพร้อมที่จะเรียนรู้และเปิดรับเฟรมเวิร์กใหม่ๆ
            เพื่อพัฒนาศักยภาพตนเองตลอดเวลา
          </p>
        </div>

        {/* ฝั่งขวา: Grid ไอคอนเทคโนโลยี */}
        <div className="skills-right">
          {skillsCategories.map((group, groupIdx) => (
            <div key={groupIdx} className="skill-category-block">
              <h4 className="category-title">{group.category}</h4>
              <div className="skills-grid">
                {group.skills.map((skill, index) => (
                  <div className="skill-card" key={index}>
                    <div className="icon-wrapper">
                      <img
                        src={skill.icon}
                        alt={skill.name}
                        className={`skill-icon ${skill.invert ? "invert-icon" : ""}`}
                      />
                    </div>
                    <span className="tooltip">{skill.name}</span>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skills;
