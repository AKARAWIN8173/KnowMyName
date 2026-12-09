import { useLayoutEffect } from 'react';

const REVEAL_STEP_MS = 60;
const MAX_REVEAL_DELAY_MS = 180;
const ITEM_SELECTOR = '[data-scroll-fade]';

function reveal(items) {
  const step = Math.min(REVEAL_STEP_MS, MAX_REVEAL_DELAY_MS / Math.max(1, items.length - 1));

  items.forEach((item, index) => {
    item.style.setProperty('--scroll-fade-delay', `${index * step}ms`);
    item.classList.add('scroll-fade-in');
  });
}

export default function useScrollFade() {
  useLayoutEffect(() => {
    if (!('IntersectionObserver' in window)) return;

    const pending = new Set();
    const registered = new WeakSet();
    const observer = new IntersectionObserver((entries) => {
      const entering = [];
      for (const entry of entries) {
        if (!entry.isIntersecting || !pending.delete(entry.target)) continue;

        observer.unobserve(entry.target);
        entry.target.classList.remove('scroll-fade-pending');
        entering.push(entry.target);
      }
      reveal(entering);
    }, { rootMargin: '0px 0px 24px 0px' });

    function register(items, revealVisible) {
      const viewportHeight = document.documentElement.clientHeight;
      const belowViewport = [];
      const visible = [];

      for (const item of items) {
        if (registered.has(item) || !item.isConnected) continue;
        registered.add(item);

        const { top, bottom } = item.getBoundingClientRect();
        if (top >= viewportHeight) belowViewport.push(item);
        else if (revealVisible && bottom > 0) visible.push(item);
      }

      for (const item of belowViewport) {
        pending.add(item);
        item.classList.add('scroll-fade-pending');
        observer.observe(item);
      }

      reveal(visible);
    }

    register(document.querySelectorAll(ITEM_SELECTOR), false);

    // Track content inserted after the first render, such as GitHub cards and opened albums.
    const contentObserver = new MutationObserver((changes) => {
      const added = [];
      for (const change of changes) {
        for (const node of change.addedNodes) {
          if (!(node instanceof Element)) continue;
          if (node.matches(ITEM_SELECTOR)) added.push(node);
          added.push(...node.querySelectorAll(ITEM_SELECTOR));
        }
      }

      for (const item of pending) {
        if (item.isConnected) continue;
        observer.unobserve(item);
        pending.delete(item);
        registered.delete(item);
        item.classList.remove('scroll-fade-pending');
      }

      register(added, true);
    });
    contentObserver.observe(document.body, { childList: true, subtree: true });

    return () => {
      contentObserver.disconnect();
      observer.disconnect();
      for (const item of pending) item.classList.remove('scroll-fade-pending');
    };
  }, []);
}
