// path หลักของเว็บ — ตอน dev = '/', บน GitHub Pages = '/KnowMyName/' (ตั้งใน vite.config.js)
export const BASE = import.meta.env.BASE_URL;

// สร้างลิงก์ภายในเว็บให้ถูกทั้งตอน dev และบน GitHub Pages เช่น url('about.html')
export const url = (path = '') => BASE + path.replace(/^\//, '');
