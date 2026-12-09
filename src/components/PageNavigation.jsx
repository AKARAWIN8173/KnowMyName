import { useEffect, useState } from 'react';
import { flushSync } from 'react-dom';
import { useLang } from '../i18n/context';
import { BASE, url } from '../utils/url';

const pages = new Set([BASE, url('index.html'), url('about.html'), url('projects.html'), url('project.html')]);
const LOADER_DURATION_MS = 3000;
const NAME = 'AKARAWIN';

function destinationFor(event) {
  if (event.defaultPrevented || event.button !== 0 || event.ctrlKey || event.metaKey ||
      event.shiftKey || event.altKey || !(event.target instanceof Element)) return;

  const link = event.target.closest('a[href]');
  if (!(link instanceof HTMLAnchorElement) || link.hasAttribute('download') ||
      (link.target && link.target.toLowerCase() !== '_self') || link.hasAttribute('referrerpolicy') ||
      link.hasAttribute('ping') || link.relList.contains('noreferrer')) return;

  const current = window.location;
  if (link.origin !== current.origin || !pages.has(link.pathname)) return;

  const normalize = (path) => path === url('index.html') ? BASE : path;
  if (normalize(link.pathname) === normalize(current.pathname) && link.search === current.search) return;

  return link.href;
}

export default function PageNavigation() {
  const { t } = useLang();
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    let navigating = false;
    let timer;

    function reset() {
      window.clearTimeout(timer);
      navigating = false;
      setLoading(false);
    }

    function onPageShow(event) {
      if (event.persisted) reset();
    }

    function onClick(event) {
      const destination = destinationFor(event);
      if (!destination) return;
      event.preventDefault();
      if (navigating) return;

      navigating = true;
      flushSync(() => setLoading(true));

      timer = window.setTimeout(() => {
        // Recover if the browser cancels or stalls the navigation.
        timer = window.setTimeout(reset, 10000);
        window.location.assign(destination);
      }, LOADER_DURATION_MS);
    }

    document.addEventListener('click', onClick);
    window.addEventListener('pageshow', onPageShow);
    return () => {
      window.clearTimeout(timer);
      document.removeEventListener('click', onClick);
      window.removeEventListener('pageshow', onPageShow);
    };
  }, []);

  return loading && (
    <div className="page-loader page-loader--transition" role="status" style={{ '--loader-letter-count': NAME.length }}>
      <div className="page-loader-intro" aria-hidden="true">
        <span className="page-loader-title">
          {Array.from(NAME, (letter, index) => (
            <span key={index} style={{ '--letter-index': index }}>{letter}</span>
          ))}
        </span>
      </div>
      <div className="page-loader-scene" aria-hidden="true">
        <span className="page-loader-king" />
        <div className="page-loader-name">
          <span className="page-loader-title">{NAME}</span>
          <span className="page-loader-alias">NILAND0RN</span>
        </div>
      </div>
      <span className="page-loader-label">{t({ en: 'Loading page…', th: 'กำลังโหลดหน้า…' })}</span>
    </div>
  );
}
