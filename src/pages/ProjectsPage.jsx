import { useEffect, useState } from 'react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import ScrollType from '../components/ScrollType';
import shot1 from '../assets/portfolio/shot-1.jpg';
import web1 from '../assets/esport-web/web-1.jpg';
import './ProjectsPage.css';
import { useLang } from '../i18n/context';
import { BASE, url } from '../utils/url';
import useScrollFade from '../utils/useScrollFade';

/*
  ===== หน้า "ผลงานทั้งหมด" (projects.html) =====
  ดึงรายการ repository จาก GitHub แบบสด ๆ ทุกครั้งที่เปิดหน้า
  สร้าง repo ใหม่บน GitHub (แบบ public) แล้วจะขึ้นที่นี่เอง ไม่ต้องแก้โค้ด

  อยากให้ repo ไหนมีคำอธิบายภาษาไทย รูปปก หรือป้ายเทคโนโลยี ใส่เพิ่มได้ที่ EXTRA
  (ใช้ชื่อ repo เป็น key) — ถ้าไม่ใส่ จะใช้คำอธิบายจาก GitHub แทน
*/
const GITHUB_USER = 'AKARAWIN8173';

// repo ที่ไม่ต้องการให้แสดงในหน้านี้ (ไม่ได้ลบออกจาก GitHub)
const HIDDEN = ['phpoop', 'webjojo', 'iso2025', 'Hic'];

const EXTRA = {
  KnowMyName: {
    title: 'KnowMyName Portfolio',
    description: {
      en: 'A personal portfolio I designed and built with React and Vite — a black, white and gold theme with torn-paper photo albums and a contact popup.',
      th: 'เว็บไซต์แนะนำตัวที่ออกแบบและพัฒนาเอง ด้วย React และ Vite ธีมขาว-ดำ-ทอง มีอัลบั้มรูปแบบกระดาษฉีก และป๊อปอัพช่องทางติดต่อ',
    },
    tags: [
      'React 19',
      'Vite 8',
      'JavaScript (ES2023)',
      'CSS Custom Properties',
      'CSS clip-path',
      'GitHub REST API',
      'ESLint',
    ],
    cover: shot1,
    link: url('project.html?id=knowmyname'),
  },
  EsportKpp: {
    title: 'Esport Academy League 2027',
    description: {
      en: 'A team registration website with an admin back office for managing teams and players, built for the Kamphaeng Phet Provincial Esports Association.',
      th: 'เว็บไซต์รับสมัครทีมนักแข่งพร้อมระบบหลังบ้านจัดการทีมและผู้เล่น ให้สมาคมกีฬาอีสปอร์ตจังหวัดกำแพงเพชร',
    },
    tags: ['Laravel', 'PHP', 'HTML', 'CSS', 'JavaScript'],
    cover: web1,
    link: url('project.html?id=esport'),
  },
  PJPOS: {
    title: 'POS Management System',
    description: {
      en: 'Point-of-sale (POS) management system — in development',
      th: 'ระบบจัดการหน้าร้าน (POS) — กำลังพัฒนา',
    },
    tags: ['Node.js', 'Express.js', 'Sequelize', 'MySQL', 'JWT'],
  },
};

// สีประจำภาษา (ตามที่ GitHub ใช้)
const LANG_COLORS = {
  JavaScript: '#f1e05a',
  TypeScript: '#3178c6',
  PHP: '#4F5D95',
  HTML: '#e34c26',
  CSS: '#563d7c',
  Python: '#3572A5',
  Vue: '#41b883',
};

const CACHE_KEY = `gh-repos-${GITHUB_USER}-${HIDDEN.join(',')}`;
const CACHE_MS = 10 * 60 * 1000; // เก็บไว้ 10 นาที ลดการเรียก API ซ้ำ

const readCache = () => {
  try {
    const raw = sessionStorage.getItem(CACHE_KEY);
    if (!raw) return null;
    const { time, data } = JSON.parse(raw);
    return Date.now() - time < CACHE_MS ? data : null;
  } catch {
    return null;
  }
};

const writeCache = (data) => {
  try {
    sessionStorage.setItem(CACHE_KEY, JSON.stringify({ time: Date.now(), data }));
  } catch {
    /* ไม่เป็นไร */
  }
};

const formatDate = (iso) =>
  new Date(iso).toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' });

const ProjectsPage = () => {
  const { t } = useLang();
  const cached = readCache();
  const [repos, setRepos] = useState(cached ?? []);
  const [status, setStatus] = useState(cached ? 'done' : 'loading');
  useScrollFade();

  useEffect(() => {
    if (cached) return undefined;
    const controller = new AbortController();
    fetch(`https://api.github.com/users/${GITHUB_USER}/repos?per_page=100&sort=updated`, {
      signal: controller.signal,
      headers: { Accept: 'application/vnd.github+json' },
    })
      .then((res) => {
        if (!res.ok) throw new Error(res.status);
        return res.json();
      })
      .then((data) => {
        const list = data
          .filter((r) => !r.fork && !r.archived && !HIDDEN.includes(r.name))
          .map((r) => ({
            name: r.name,
            description: r.description,
            language: r.language,
            stars: r.stargazers_count,
            updated: r.pushed_at || r.updated_at,
            url: r.html_url,
            homepage: r.homepage,
          }));
        setRepos(list);
        writeCache(list);
        setStatus('done');
      })
      .catch((err) => {
        if (err.name !== 'AbortError') setStatus('error');
      });
    return () => controller.abort();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const shown = repos;

  return (
    <>
      <Navbar base={BASE} />
      <main className="projects-page">
        <section id="home" className="pp-hero container">
          <a href={url('#project')} className="pp-back" data-scroll-fade>
            ← {t({ en: 'Back to home', th: 'กลับหน้าหลัก' })}
          </a>
          <div className="pp-head">
            <div>
              <span className="section-subtitle" data-scroll-fade>All work</span>
              <h1 className="pp-title" data-scroll-fade>
                <ScrollType dot>PROJECTS</ScrollType>
              </h1>
            </div>
            <a
              href={`https://github.com/${GITHUB_USER}`}
              target="_blank"
              rel="noopener noreferrer"
              className="pp-gh"
              data-scroll-fade
            >
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <path d="M12 1.5a10.5 10.5 0 0 0-3.3 20.5c.5.1.7-.2.7-.5v-1.8c-2.9.6-3.5-1.4-3.5-1.4-.5-1.2-1.2-1.5-1.2-1.5-.9-.6.1-.6.1-.6 1 .1 1.6 1.1 1.6 1.1.9 1.6 2.4 1.1 3 .9.1-.7.4-1.1.7-1.4-2.3-.3-4.8-1.2-4.8-5.2 0-1.1.4-2.1 1.1-2.8-.1-.3-.5-1.3.1-2.8 0 0 .9-.3 2.9 1.1a10 10 0 0 1 5.3 0c2-1.4 2.9-1.1 2.9-1.1.6 1.5.2 2.5.1 2.8.7.7 1.1 1.7 1.1 2.8 0 4-2.5 4.9-4.8 5.2.4.3.7 1 .7 1.9v2.8c0 .3.2.6.7.5A10.5 10.5 0 0 0 12 1.5z" />
              </svg>
              <span>
                <b>@{GITHUB_USER}</b>
                <small>{t({ en: 'View on GitHub', th: 'ดูบน GitHub' })} ↗</small>
              </span>
            </a>
          </div>
        </section>

        <section className="container pp-content">
          {status === 'loading' && (
            <div className="pp-grid" aria-busy="true">
              {Array.from({ length: 6 }, (_, i) => (
                <div key={i} className="pp-card is-skeleton" />
              ))}
            </div>
          )}

          {status === 'error' && (
            <div className="pp-error">
              <p data-scroll-fade>
                {t({
                  en: "Couldn't load data from GitHub (too many requests, perhaps). Please try again in a moment.",
                  th: 'โหลดข้อมูลจาก GitHub ไม่สำเร็จ (อาจเรียกข้อมูลบ่อยเกินไป ลองใหม่ในอีกสักครู่)',
                })}
              </p>
              <a
                href={`https://github.com/${GITHUB_USER}?tab=repositories`}
                target="_blank"
                rel="noopener noreferrer"
                className="btn"
                data-scroll-fade
              >
                {t({ en: 'See my work on GitHub', th: 'ดูผลงานบน GitHub' })} <span>↗</span>
              </a>
            </div>
          )}

          {status === 'done' && (
            <div className="pp-grid">
              {shown.map((repo) => {
                const extra = EXTRA[repo.name] || {};
                const description = t(extra.description) || repo.description;
                const tags = extra.tags || [];
                return (
                  <article key={repo.name} className={`pp-card ${extra.cover ? 'has-cover' : ''}`}>
                    {extra.cover && (
                      <div className="pp-cover" data-scroll-fade>
                        <img src={extra.cover} alt={extra.title || repo.name} loading="lazy" />
                      </div>
                    )}
                    <div className="pp-body">
                      <div className="pp-meta">
                        {repo.language && (
                          <span className="pp-lang" data-scroll-fade>
                            <i
                              style={{ background: LANG_COLORS[repo.language] || 'var(--muted)' }}
                            />
                            {repo.language}
                          </span>
                        )}
                        {repo.stars > 0 && <span data-scroll-fade>★ {repo.stars}</span>}
                        <span data-scroll-fade>
                          {t({ en: 'Updated', th: 'อัปเดต' })} {formatDate(repo.updated)}
                        </span>
                      </div>

                      <h2 data-scroll-fade><ScrollType>{extra.title || repo.name}</ScrollType></h2>
                      {extra.title && <p className="pp-repo" data-scroll-fade>{repo.name}</p>}
                      <p className={`pp-text ${description ? '' : 'is-empty'}`} data-scroll-fade>
                        {description || t({ en: 'No description yet', th: 'ยังไม่มีคำอธิบาย' })}
                      </p>

                      {tags.length > 0 && (
                        <div className="pp-tags">
                          {tags.map((tag) => (
                            <span key={tag} data-scroll-fade>{tag}</span>
                          ))}
                        </div>
                      )}

                      <div className="pp-links">
                        <a href={repo.url} target="_blank" rel="noopener noreferrer" data-scroll-fade>
                          GitHub <span>↗</span>
                        </a>
                        {repo.homepage && (
                          <a href={repo.homepage} target="_blank" rel="noopener noreferrer" data-scroll-fade>
                            Live demo <span>↗</span>
                          </a>
                        )}
                        {extra.link && (
                          <a href={extra.link} data-scroll-fade>
                            {t({ en: 'View more', th: 'ดูเพิ่มเติม' })} <span>→</span>
                          </a>
                        )}
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>
          )}
        </section>
      </main>
      <Footer base={BASE} />
    </>
  );
};

export default ProjectsPage;
