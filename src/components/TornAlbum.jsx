import { useState } from 'react';
import Lightbox from './Lightbox';
import './TornAlbum.css';
import { useLang } from '../i18n/context';

/*
  อัลบั้มรูปแบบกระดาษฉีก (Torn Paper Album) — แบบกองรูปซ้อนกัน
  - ปกติ: รูปทั้งหมดกองซ้อนกันอยู่ตรงกลาง
  - ชี้เมาส์ที่อัลบั้ม: รูปกางออก แต่ยังเหลื่อมกันอยู่
  - ชี้ที่รูปไหน: รูปนั้นลอยขึ้นมาด้านบน
  - คลิก: เปิดดูภาพเต็ม (ใช้ ← → และ Esc ได้)
  บนมือถือ/จอสัมผัส รูปจะกางออกให้เลย แตะเพื่อดูภาพเต็ม

  props
  - title  : หัวข้ออัลบั้ม
  - images : [{ src, alt }]
  - showHead: แสดงหัวอัลบั้มหรือไม่ (ค่าเริ่มต้น true)
  - variant : 'torn' = กระดาษฉีก (ค่าเริ่มต้น), 'clean' = กรอบเรียบ มุมมน
  - itemWidth: กำหนดความกว้างของแต่ละรูปเอง (% ของกล่อง) — ไม่ใส่ = คำนวณจากจำนวนรูป
*/

// สุ่มแบบคงที่ (ได้ค่าเดิมทุกครั้ง) เพื่อให้กองรูปดูเป็นธรรมชาติ
const rand = (seed) => {
  const x = Math.sin(seed * 9301 + 49297) * 10000;
  return x - Math.floor(x);
};

const layout = (count, tilt = 1, itemWidth) => {
  const rows = count > 6 ? 2 : 1;
  const perRow = Math.ceil(count / rows);
  // ความกว้างของแต่ละรูป (% ของกล่อง) — ถ้ามีรูปน้อยให้รูปใหญ่ขึ้น
  const width =
    itemWidth ?? (count === 1 ? 72 : count === 2 ? 58 : count === 3 ? 58 : rows === 2 ? 46 : 42);
  const half = width / 2;

  return Array.from({ length: count }, (_, i) => {
    const row = rows === 2 ? Math.floor(i / perRow) : 0;
    const col = rows === 2 ? i % perRow : i;
    const inRow = rows === 2 && row === 1 ? count - perRow : perRow;
    const t = inRow > 1 ? col / (inRow - 1) : 0.5;

    // ตำแหน่งตอนกางออก (กึ่งกลางของรูป)
    const spreadX = half + 1 + t * (100 - width - 2);
    const baseY = rows === 2 ? (row === 0 ? 34 : 66) : 50;
    const arc = Math.sin(t * Math.PI) * -5; // โค้งขึ้นเล็กน้อยตรงกลาง

    return {
      '--w': `${width}%`,
      '--i': i,
      // กอง
      '--pile-x': `${50 + (rand(i + 1) - 0.5) * 8}%`,
      '--pile-y': `${50 + (rand(i + 11) - 0.5) * 10}%`,
      '--pile-r': `${(rand(i + 21) - 0.5) * 18 * tilt}deg`,
      // กางออก
      '--spread-x': `${spreadX}%`,
      '--spread-y': `${baseY + arc + (rand(i + 31) - 0.5) * 6}%`,
      '--spread-r': `${(rand(i + 41) - 0.5) * 12 * tilt}deg`,
    };
  });
};

const TornAlbum = ({ title = '', images = [], showHead = true, variant = 'torn', itemWidth }) => {
  const [active, setActive] = useState(null);
  const { t } = useLang();

  if (!images.length) return null;

  const positions = layout(images.length, variant === 'clean' ? 0.5 : 1, itemWidth);
  const rows = images.length > 6 ? 2 : 1;

  return (
    <div className={`album album--${variant}`}>
      {showHead && (
        <div className="album-head">
          <span data-scroll-fade>{t(title)}</span>
          <span data-scroll-fade>
            {images.length} {images.length === 1 ? 'photo' : 'photos'} ·{' '}
            {t({ en: 'hover to spread', th: 'ชี้เพื่อกางรูป' })}
          </span>
        </div>
      )}

      <div className={`album-stack rows-${rows}`}>
        {images.map((img, i) => (
          <button
            type="button"
            key={img.src}
            data-scroll-fade
            className="album-item"
            style={positions[i]}
            onClick={() => setActive(i)}
            aria-label={`${t({ en: 'View photo', th: 'ดูรูป' })}: ${t(img.alt)}`}
          >
            <span className="album-paper">
              <span className="album-sheet">
                <img src={img.src} alt={t(img.alt)} loading="lazy" draggable="false" />
              </span>
            </span>
            <span className="album-tape" aria-hidden="true" />
          </button>
        ))}
      </div>

      <Lightbox images={images} index={active} onChange={setActive} />
    </div>
  );
};

export default TornAlbum;
