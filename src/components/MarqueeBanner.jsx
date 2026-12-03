import { Fragment } from 'react';
import './MarqueeBanner.css';

const items = [
  { text: 'FULLSTACK DEVELOPER', style: 'solid' },
  { text: 'BACKEND DEVELOPER', style: 'outline' },
  { text: 'GRAPHIC DESIGN', style: 'solid' },
  { text: 'AKARAWIN NILAND0RN', style: 'outline' },
];

// ทำซ้ำ 2 ชุด แล้วเลื่อน -50% เพื่อให้วนลูปได้แบบไร้รอยต่อ
const groups = [0, 1];

const MarqueeBanner = () => (
  <div className="marquee" aria-label="FullStack Developer, Backend Developer, Graphic Design">
    <div className="marquee-track">
      {groups.map((g) => (
        <div className="marquee-group" key={g} aria-hidden={g > 0 ? 'true' : undefined}>
          {[...items, ...items].map((item, i) => (
            <Fragment key={`${g}-${i}`}>
              <span className={`marquee-item ${item.style}`}>{item.text}</span>
              <span className="marquee-sep">✦</span>
            </Fragment>
          ))}
        </div>
      ))}
    </div>
  </div>
);

export default MarqueeBanner;
