import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { getSeo } from '../data/seo';

function setTag(selector, create, attr, value) {
  let el = document.head.querySelector(selector);
  if (!value) {
    el?.remove();
    return;
  }
  if (!el) {
    el = document.createElement(create.tag);
    el.setAttribute(create.key, create.val);
    document.head.appendChild(el);
  }
  el.setAttribute(attr, value);
}

// The first load already has the right tags (see scripts/prerender.js).
// This keeps them right when the visitor moves between pages.
export default function Seo() {
  const { pathname } = useLocation();

  useEffect(() => {
    const seo = getSeo(pathname);
    document.title = seo.title;
    setTag('meta[name="description"]', { tag: 'meta', key: 'name', val: 'description' }, 'content', seo.description);
    setTag('meta[name="robots"]', { tag: 'meta', key: 'name', val: 'robots' }, 'content', seo.noindex ? 'noindex' : '');
    setTag('link[rel="canonical"]', { tag: 'link', key: 'rel', val: 'canonical' }, 'href', seo.canonical);
  }, [pathname]);

  return null;
}
