import React from 'react';
import './Skillsbanner.css';

const Skillsbanner = () => {
  const items = [
    "My Skill",
    "My Style",
    "My Dream",
    "I Am Akarawin"
  ];

  return (
    <div className="skills-container">
      <div className="skills-track">
        {/* ใส่ข้อความซ้ำเพื่อการสไลด์เลื่อนวนลูปแบบไร้รอยต่อ */}
        <div className="skills-content">
          {items.map((text, index) => (
            <React.Fragment key={index}>
              <span className="skills-item">{text}</span>
              <span className="dot">•</span>
            </React.Fragment>
          ))}
        </div>
        <div className="skills-content" aria-hidden="true">
          {items.map((text, index) => (
            <React.Fragment key={`dup1-${index}`}>
              <span className="skills-item">{text}</span>
              <span className="dot">•</span>
            </React.Fragment>
          ))}
        </div>
        <div className="skills-content" aria-hidden="true">
          {items.map((text, index) => (
            <React.Fragment key={`dup2-${index}`}>
              <span className="skills-item">{text}</span>
              <span className="dot">•</span>
            </React.Fragment>
          ))}
        </div>
        <div className="skills-content" aria-hidden="true">
          {items.map((text, index) => (
            <React.Fragment key={`dup3-${index}`}>
              <span className="skills-item">{text}</span>
              <span className="dot">•</span>
            </React.Fragment>
          ))}
        </div>
        <div className="skills-content">
          {items.map((text, index) => (
            <React.Fragment key={index}>
              <span className="skills-item">{text}</span>
              <span className="dot">•</span>
            </React.Fragment>
          ))}
        </div>
        <div className="skills-content" aria-hidden="true">
          {items.map((text, index) => (
            <React.Fragment key={`dup1-${index}`}>
              <span className="skills-item">{text}</span>
              <span className="dot">•</span>
            </React.Fragment>
          ))}
        </div>
        <div className="skills-content" aria-hidden="true">
          {items.map((text, index) => (
            <React.Fragment key={`dup2-${index}`}>
              <span className="skills-item">{text}</span>
              <span className="dot">•</span>
            </React.Fragment>
          ))}
        </div>
        <div className="skills-content" aria-hidden="true">
          {items.map((text, index) => (
            <React.Fragment key={`dup3-${index}`}>
              <span className="skills-item">{text}</span>
              <span className="dot">•</span>
            </React.Fragment>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Skillsbanner;