import { useCallback, useEffect } from 'react';
import './Lightbox.css';
import { useLang } from '../i18n/context';

/*
  ดูภาพเต็มจอ — ใช้ร่วมกันทั้งเว็บ
  - images  : [{ src, alt }]
  - index   : ลำดับรูปที่เปิดอยู่ (null = ปิด)
  - onChange: เรียกพร้อมลำดับใหม่ (null = ปิด)
  ใช้ปุ่ม ← → เลื่อนรูป และ Esc หรือคลิกพื้นหลังเพื่อปิด
*/
const Lightbox = ({ images, index, onChange }) => {
  const { t } = useLang();
  const open = index !== null && index !== undefined;
  const close = useCallback(() => onChange(null), [onChange]);
  const step = useCallback(
    (dir) => onChange((index + dir + images.length) % images.length),
    [index, images.length, onChange],
  );

  useEffect(() => {
    if (!open) return undefined;
    const onKey = (e) => {
      if (e.key === 'Escape') close();
      if (e.key === 'ArrowRight' && images.length > 1) step(1);
      if (e.key === 'ArrowLeft' && images.length > 1) step(-1);
    };
    document.addEventListener('keydown', onKey);
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', onKey);
      document.body.style.overflow = '';
    };
  }, [open, close, step, images.length]);

  if (!open) return null;
  const img = images[index];
  const many = images.length > 1;

  return (
    <div className="lightbox" role="dialog" aria-modal="true" onClick={close}>
      <button
        type="button"
        className="lightbox-close"
        onClick={close}
        aria-label={t({ en: 'Close', th: 'ปิด' })}
      >
        ✕
      </button>
      {many && (
        <button
          type="button"
          className="lightbox-nav prev"
          onClick={(e) => {
            e.stopPropagation();
            step(-1);
          }}
          aria-label={t({ en: 'Previous photo', th: 'รูปก่อนหน้า' })}
        >
          ←
        </button>
      )}
      <figure onClick={(e) => e.stopPropagation()}>
        <img src={img.src} alt={t(img.alt)} />
        <figcaption>
          {t(img.alt)}
          {many && (
            <span>
              {index + 1} / {images.length}
            </span>
          )}
        </figcaption>
      </figure>
      {many && (
        <button
          type="button"
          className="lightbox-nav next"
          onClick={(e) => {
            e.stopPropagation();
            step(1);
          }}
          aria-label={t({ en: 'Next photo', th: 'รูปถัดไป' })}
        >
          →
        </button>
      )}
    </div>
  );
};

export default Lightbox;
