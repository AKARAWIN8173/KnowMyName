import { useState } from 'react';
import TornAlbum from './TornAlbum';
import './AlbumDropdown.css';
import { useLang } from '../i18n/context';

/*
  ปุ่มเลือกอัลบั้มเรียงแนวนอน — กดแล้วอัลบั้มของงานนั้นเลื่อนลงมา
  กดซ้ำเพื่อปิด / กดอีกปุ่มเพื่อสลับอัลบั้ม
  - galleries: [{ title, images: [{ src, alt }] }]
*/
const AlbumDropdown = ({ galleries = [] }) => {
  const [open, setOpen] = useState(null);
  const { t } = useLang();

  if (!galleries.length) return null;

  return (
    <div className="album-dd">
      <div
        className={`album-dd-tabs ${galleries.length >= 3 ? 'is-compact' : ''}`}
        role="tablist"
        style={{ '--n': galleries.length }}
      >
        {galleries.map((g, i) => {
          const isOpen = open === i;
          return (
            <button
              type="button"
              key={i}
              data-scroll-fade
              role="tab"
              aria-selected={isOpen}
              aria-expanded={isOpen}
              className={`album-dd-tab ${isOpen ? 'is-open' : ''}`}
              onClick={() => setOpen(isOpen ? null : i)}
            >
              <span className="album-dd-thumbs" aria-hidden="true">
                {g.images.slice(0, 3).map((img, k) => (
                  <img key={img.src} src={img.src} alt="" loading="lazy" style={{ '--k': k }} />
                ))}
              </span>
              <span className="album-dd-text">
                <b>{t(g.title)}</b>
                <small>
                  {g.images.length} {g.images.length === 1 ? 'photo' : 'photos'}
                </small>
              </span>
              <span className="album-dd-chevron" aria-hidden="true">
                ⌄
              </span>
            </button>
          );
        })}
      </div>

      {galleries.map((g, i) => (
        <div key={i} className={`album-dd-panel ${open === i ? 'is-open' : ''}`} role="tabpanel">
          <div className="album-dd-inner">
            {open === i && <TornAlbum title={g.title} images={g.images} showHead={false} />}
          </div>
        </div>
      ))}
    </div>
  );
};

export default AlbumDropdown;
