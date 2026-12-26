// Generatore del sito Level Up Marketplaces.
// Uso: `node build.mjs`  → crea la cartella dist/ pronta per la pubblicazione.
//      `PREVIEW=1 node build.mjs` → versione con link relativi, apribile anche senza server.
import fs from 'node:fs';
import path from 'node:path';
import matter from 'gray-matter';
import { marked } from 'marked';
import { SITE, LANGS, DEFAULT_LANG, ROUTES, NAV, UI, ACTIVITY, PRINCIPLES, TOPICS, PAGES } from './src/content.mjs';
import { privacy, cookies } from './src/legal.mjs';

const ROOT = path.dirname(new URL(import.meta.url).pathname);
const OUT = path.join(ROOT, 'dist');
const PREVIEW = !!process.env.PREVIEW;
const settings = JSON.parse(fs.readFileSync(path.join(ROOT, 'content/settings.json'), 'utf8'));
const today = new Date().toISOString().slice(0, 10);

const esc = (s = '') => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const abs = (p) => SITE.url + p;
const fmtDate = (d, lang) => new Date(d + 'T12:00:00Z').toLocaleDateString(UI[lang].dateFmt, { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' });
const isoDate = (d) => (d instanceof Date ? d.toISOString().slice(0, 10) : String(d).slice(0, 10));

// ---------- articoli ----------
const articles = {};
for (const lang of LANGS) {
  const dirs = [path.join(ROOT, 'content/articles', lang)];
  if (PREVIEW) dirs.push(path.join(ROOT, 'preview-sample', lang)); // esempio visibile solo nell'anteprima
  const files = dirs.filter((d) => fs.existsSync(d)).flatMap((d) => fs.readdirSync(d).filter((f) => f.endsWith('.md')).map((f) => path.join(d, f)));
  articles[lang] = files.map((file) => {
    const f = path.basename(file);
    const { data, content } = matter(fs.readFileSync(file, 'utf8'));
    const slug = f.replace(/\.md$/, '');
    return {
      slug, lang,
      title: data.title || slug,
      description: data.description || '',
      date: isoDate(data.date || today),
      updated: data.updated ? isoDate(data.updated) : null,
      author: data.author || SITE.founder,
      image: data.image || '',
      imageAlt: data.image_alt || data.title || '',
      draft: !!data.draft,
      html: marked.parse(content),
      url: ROUTES.articles[lang] + slug + '/',
    };
  }).filter((a) => !a.draft && a.date <= today)
    .sort((a, b) => (a.date < b.date ? 1 : -1));
}
const articleAlternates = (slug) => Object.fromEntries(LANGS.filter((l) => articles[l].some((a) => a.slug === slug)).map((l) => [l, ROUTES.articles[l] + slug + '/']));

// ---------- dati strutturati ----------
const ORG_ID = SITE.url + '/#organization', PERSON_ID = SITE.url + '/#founder', WEBSITE_ID = SITE.url + '/#website';
function baseGraph(lang) {
  const org = {
    '@type': 'Organization', '@id': ORG_ID, name: SITE.name, legalName: SITE.legalName, url: SITE.url + '/',
    logo: { '@type': 'ImageObject', url: abs('/images/icon-512.png'), width: 512, height: 512 },
    image: abs('/images/og-image.jpg'), foundingDate: SITE.founded, founder: { '@id': PERSON_ID },
    vatID: SITE.vat, address: { '@type': 'PostalAddress', addressLocality: SITE.city, addressRegion: SITE.region, addressCountry: SITE.country, ...(settings.address ? { streetAddress: settings.address.split(',')[0].trim(), postalCode: (settings.address.match(/\b\d{5}\b/) || [])[0] } : {}) },
    areaServed: 'IT', knowsAbout: ['E-commerce', 'Amazon', 'Fulfillment by Amazon', 'Online marketplaces', 'Inventory management'],
    sameAs: [SITE.links.amazon],
    ...(settings.email ? { email: settings.email } : {}),
  };
  const person = {
    '@type': 'Person', '@id': PERSON_ID, name: SITE.founder, givenName: 'Viacheslav', familyName: 'Sergiienko',
    jobTitle: 'Founder', worksFor: { '@id': ORG_ID }, image: abs('/images/viacheslav-sergiienko.jpg'),
    url: abs(ROUTES.about[lang]), sameAs: [SITE.links.linkedin, SITE.links.youtube],
  };
  const site = { '@type': 'WebSite', '@id': WEBSITE_ID, name: SITE.name, url: SITE.url + '/', publisher: { '@id': ORG_ID }, inLanguage: ['it', 'en', 'uk'] };
  return [org, person, site];
}

// ---------- layout ----------
function layout({ lang, key, url, title, description, alternates, body, extraGraph = [], pageType = 'WebPage', ogType = 'website', ogImage }) {
  const t = UI[lang];
  const alt = alternates || Object.fromEntries(LANGS.map((l) => [l, ROUTES[key][l]]));
  const hreflang = Object.entries(alt).map(([l, u]) => `<link rel="alternate" hreflang="${l}" href="${abs(u)}">`).join('\n')
    + (alt[DEFAULT_LANG] ? `\n<link rel="alternate" hreflang="x-default" href="${abs(alt[DEFAULT_LANG])}">` : '');
  const graph = [...baseGraph(lang), { '@type': pageType, '@id': abs(url) + '#webpage', url: abs(url), name: title, description, inLanguage: lang, isPartOf: { '@id': WEBSITE_ID }, about: { '@id': ORG_ID } }, ...extraGraph];
  const nav = NAV.map((k) => `<a href="${ROUTES[k][lang]}"${k === key ? ' aria-current="page"' : ''}>${t.nav[k]}</a>`).join('');
  const langs = LANGS.map((l) => {
    const href = alt[l] || ROUTES.home[l];
    return `<a href="${href}" hreflang="${l}" lang="${l}" title="${UI[l].langName}"${l === lang ? ' aria-current="true"' : ''}>${UI[l].short}</a>`;
  }).join('');
  const verify = [settings.googleSiteVerification && `<meta name="google-site-verification" content="${esc(settings.googleSiteVerification)}">`, settings.bingSiteVerification && `<meta name="msvalidate.01" content="${esc(settings.bingSiteVerification)}">`].filter(Boolean).join('\n');
  const img = ogImage || abs('/images/og-image.jpg');
  return `<!DOCTYPE html>
<html lang="${lang}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(title)}</title>
<meta name="description" content="${esc(description)}">
<link rel="canonical" href="${abs(url)}">
${hreflang}
<meta property="og:type" content="${ogType}">
<meta property="og:site_name" content="${SITE.name}">
<meta property="og:title" content="${esc(title)}">
<meta property="og:description" content="${esc(description)}">
<meta property="og:url" content="${abs(url)}">
<meta property="og:image" content="${img}">
<meta property="og:locale" content="${t.locale}">
<meta name="twitter:card" content="summary_large_image">
<meta name="theme-color" content="#080B30">
${verify}
<link rel="icon" href="/images/favicon-32.png" sizes="32x32" type="image/png">
<link rel="apple-touch-icon" href="/images/apple-touch-icon.png">
<link rel="alternate" type="application/rss+xml" title="${SITE.name} · ${t.nav.articles}" href="${ROUTES.articles[lang]}feed.xml">
<link rel="preload" href="/fonts/manrope-latin-wght-normal.woff2" as="font" type="font/woff2" crossorigin>
<link rel="stylesheet" href="/style.css">
<script src="/motion.js" defer></script>
<script type="application/ld+json">${JSON.stringify({ '@context': 'https://schema.org', '@graph': graph }).replace(/</g, '\\u003c')}</script>
</head>
<body${ogType === 'article' ? ' class="reading"' : ''}>
<a class="skip" href="#main">${t.skip}</a>
<header class="top" id="top">
<div class="wrap">
<a class="brand" href="${ROUTES.home[lang]}"><img src="/images/logo.png" alt="Level Up Marketplaces" width="900" height="246"></a>
<nav class="nav" id="nav" aria-label="${t.menu}">${nav}</nav>
<span class="langs" aria-label="${t.langLabel}">${langs}</span>
<button class="burger" type="button" aria-expanded="false" aria-controls="nav">${t.menu}</button>
</div>
</header>
<main id="main">
${body}
</main>
<footer class="foot">
<div class="wrap">
<div>
<img src="/images/logo.png" alt="Level Up Marketplaces" width="900" height="246" loading="lazy">
<p>${t.footerNote}<br>${SITE.city}, Italia · ${SITE.founded}</p>
</div>
<div>
<h2>${SITE.name}</h2>
<ul>${NAV.map((k) => `<li><a href="${ROUTES[k][lang]}">${t.nav[k]}</a></li>`).join('')}</ul>
</div>
<div>
<h2>Online</h2>
<ul>
<li><a href="${SITE.links.amazon}" rel="noopener">Amazon.it</a></li>
<li><a href="${SITE.links.linkedin}" rel="noopener me">LinkedIn</a></li>
<li><a href="${SITE.links.youtube}" rel="noopener me">YouTube</a></li>
</ul>
</div>
<p class="legal"><span>© ${new Date().getFullYear()} ${SITE.name} di ${SITE.legalName}</span><span>${t.vatLabel} ${SITE.vat}</span><span>${settings.address ? esc(settings.address) : SITE.city + ', Italia'}</span>${settings.rea ? `<span>REA ${esc(settings.rea)}</span>` : ''}<a href="${ROUTES.privacy[lang]}">${t.nav.privacy}</a><a href="${ROUTES.cookies[lang]}">${t.nav.cookies}</a></p>
</div>
</footer>
<script>{const h=document.getElementById('top'),b=h.querySelector('.burger');b.addEventListener('click',()=>{const o=h.classList.toggle('open');b.setAttribute('aria-expanded',o)})}</script>
</body>
</html>`;
}

// Simbolo del logo in due pezzi (la L e la U), per l'animazione della prima schermata
const MARK = '<svg class="mark" viewBox="0 0 404 400" width="404" height="400" aria-hidden="true" focusable="false"><path d="M2 168H94V320H274V399H2Z"/><path d="M145 86H274V167H227V238H289V1H403V241A61 61 0 0 1 342 302H145Z"/></svg>';
const pagehead = (h1, lead, crumbs = '') => `<section class="pagehead"><div class="wrap">${crumbs}<h1>${h1}</h1>${lead ? `<p class="lead">${lead}</p>` : ''}</div></section>`;
const cards = (items) => `<ol class="grid">${items.map(([h, p], i) => `<li class="card"><span class="n" aria-hidden="true">${i + 1}</span><h3>${h}</h3><p>${p}</p></li>`).join('')}</ol>`;
const factsDl = (facts) => `<dl class="facts">${facts.map(([k, v]) => `<div><dt>${k}</dt><dd>${v}</dd></div>`).join('')}</dl>`;
const postList = (list, lang) => list.length
  ? `<ul class="list">${list.map((a) => `<li><a class="post" href="${a.url}"><time datetime="${a.date}">${fmtDate(a.date, lang)}</time><div><h3>${esc(a.title)}</h3>${a.description ? `<p>${esc(a.description)}</p>` : ''}</div></a></li>`).join('')}</ul>`
  : `<p class="empty">${UI[lang].noArticles}</p>`;

// ---------- pagine ----------
const pages = []; // {url, html, lastmod, alternates}
const add = (url, html, alternates, lastmod = today) => pages.push({ url, html, alternates, lastmod });

for (const lang of LANGS) {
  const t = UI[lang], P = PAGES[lang], R = (k) => ROUTES[k][lang];

  // Home
  {
    const p = P.home;
    const body = `
<section class="hero"><div class="steps" aria-hidden="true">${'<i></i>'.repeat(8)}</div><div class="wrap">
<div><h1>${p.h1}</h1><p class="lead">${p.lead}</p>
<p class="meta"><span>${SITE.name}</span><span>${p.facts[1][1]}</span><span>${p.facts[0][1]}</span></p></div>
${MARK}
</div></section>
<section class="sec"><div class="wrap">
<div class="two"><h2>${p.introTitle}</h2><div><p class="big">${p.intro}</p><a class="more" href="${R('about')}">${t.nav.about}</a></div></div>
<div style="margin-top:48px">${factsDl(p.facts)}</div>
</div></section>
<section class="sec light"><div class="wrap">
<div class="sec-head"><h2>${p.activityTitle}</h2><a class="more" href="${R('activity')}">${t.nav.activity}</a></div>
${cards(ACTIVITY[lang])}
</div></section>
<section class="sec"><div class="wrap">
<div class="sec-head"><h2>${p.visionTitle}</h2></div>
<p class="quote"><mark>${p.visionQuote}</mark></p>
<a class="more" href="${R('vision')}">${t.readMore}</a>
</div></section>
<section class="sec light"><div class="wrap founder">
<img src="/images/viacheslav-sergiienko.jpg" alt="${SITE.founder}" width="800" height="1000" loading="lazy">
<div><h2>${p.founderTitle}</h2><p class="big"><strong>${P.about.founderName}</strong></p><p>${p.founderText}</p><a class="more" href="${R('about')}">${t.nav.about}</a></div>
</div></section>
<section class="sec"><div class="wrap">
<div class="sec-head"><h2>${t.latest}</h2>${articles[lang].length ? `<a class="more" href="${R('articles')}">${t.allArticles}</a>` : ''}</div>
${postList(articles[lang].slice(0, 3), lang)}
</div></section>`;
    add(R('home'), layout({ lang, key: 'home', url: R('home'), title: p.title, description: p.description, body }), null);
  }

  // Chi siamo
  {
    const p = P.about;
    const body = `${pagehead(p.h1, p.lead)}
<section class="sec"><div class="wrap two"><div class="prose big">${p.body}</div>
<div><h2>${p.factsTitle}</h2><dl class="rows">
<div><dt>${PAGES[lang].home.facts[0][0]}</dt><dd>${SITE.founded}</dd></div>
<div><dt>${PAGES[lang].home.facts[1][0]}</dt><dd>${PAGES[lang].home.facts[1][1]}</dd></div>
<div><dt>${PAGES[lang].home.facts[3][0]}</dt><dd>Amazon · FBA</dd></div>
<div><dt>${t.vatLabel}</dt><dd>${SITE.vat}</dd></div>
</dl></div></div></section>
<section class="sec light" id="founder"><div class="wrap founder">
<img src="/images/viacheslav-sergiienko.jpg" alt="${SITE.founder}" width="800" height="1000">
<div><h2>${p.founderTitle}</h2><p class="big"><strong>${p.founderName}</strong></p><p class="role">${p.founderRole}</p><div class="prose">${p.founderText}</div>
<ul class="links" style="max-width:420px"><li><a href="${SITE.links.linkedin}" rel="noopener me">LinkedIn</a></li><li><a href="${SITE.links.youtube}" rel="noopener me">YouTube</a></li></ul></div>
</div></section>`;
    add(R('about'), layout({ lang, key: 'about', url: R('about'), title: p.title, description: p.description, body, pageType: 'AboutPage' }), null);
  }

  // Attività
  {
    const p = P.activity;
    const body = `${pagehead(p.h1, p.lead)}
<section class="sec light"><div class="wrap">${cards(ACTIVITY[lang])}<p class="small" style="margin-top:28px;max-width:46em">${p.note}</p></div></section>`;
    add(R('activity'), layout({ lang, key: 'activity', url: R('activity'), title: p.title, description: p.description, body }), null);
  }

  // Visione
  {
    const p = P.vision;
    const body = `${pagehead(p.h1, p.lead)}
<section class="sec"><div class="wrap"><div class="prose big">${p.body}</div></div></section>
<section class="sec light"><div class="wrap"><div class="sec-head"><h2>${p.principlesTitle}</h2></div>${cards(PRINCIPLES[lang])}</div></section>`;
    add(R('vision'), layout({ lang, key: 'vision', url: R('vision'), title: p.title, description: p.description, body }), null);
  }

  // Approfondimenti (elenco)
  {
    const p = P.articles;
    const body = `${pagehead(p.h1, p.lead)}
<section class="sec"><div class="wrap">${postList(articles[lang], lang)}</div></section>
<section class="sec light"><div class="wrap"><h2>${p.topicsTitle}</h2><ul class="tags">${TOPICS[lang].map((x) => `<li>${x}</li>`).join('')}</ul></div></section>`;
    const graph = articles[lang].length ? [{ '@type': 'ItemList', itemListElement: articles[lang].map((a, i) => ({ '@type': 'ListItem', position: i + 1, url: abs(a.url) })) }] : [];
    add(R('articles'), layout({ lang, key: 'articles', url: R('articles'), title: p.title, description: p.description, body, pageType: 'CollectionPage', extraGraph: graph }), null, articles[lang][0]?.date || today);
  }

  // Articoli
  for (const a of articles[lang]) {
    const alts = articleAlternates(a.slug);
    const crumbs = `<p class="crumbs"><a href="${R('articles')}">← ${t.backToArticles}</a></p>`;
    const meta = `<p class="article-meta"><span>${t.by} ${esc(a.author)}</span><span>${t.published} <time datetime="${a.date}">${fmtDate(a.date, lang)}</time></span>${a.updated ? `<span>${t.updated} <time datetime="${a.updated}">${fmtDate(a.updated, lang)}</time></span>` : ''}</p>`;
    const others = Object.keys(alts).filter((l) => l !== lang);
    const body = `<section class="pagehead"><div class="wrap">${crumbs}<h1 style="max-width:20ch">${esc(a.title)}</h1>${a.description ? `<p class="lead">${esc(a.description)}</p>` : ''}${meta}</div></section>
${a.image ? `<div class="cover"><img src="${esc(a.image)}" alt="${esc(a.imageAlt)}"></div>` : ''}
<article class="sec"><div class="wrap"><div class="prose">${a.html}
${others.length ? `<p class="alt-langs">${t.otherLangs} ${others.map((l) => `<a href="${alts[l]}" hreflang="${l}">${UI[l].langName}</a>`).join('')}</p>` : ''}
</div></div></article>`;
    const art = {
      '@type': 'Article', '@id': abs(a.url) + '#article', headline: a.title, description: a.description, inLanguage: lang,
      datePublished: a.date, dateModified: a.updated || a.date, mainEntityOfPage: { '@id': abs(a.url) + '#webpage' },
      author: a.author === SITE.founder ? { '@id': PERSON_ID } : { '@type': 'Person', name: a.author },
      publisher: { '@id': ORG_ID }, ...(a.image ? { image: a.image.startsWith('http') ? a.image : abs(a.image) } : {}),
    };
    add(a.url, layout({ lang, key: 'articles', url: a.url, title: `${a.title} · ${SITE.name}`, description: a.description || P.articles.description, body, alternates: alts, extraGraph: [art], ogType: 'article', ogImage: a.image ? (a.image.startsWith('http') ? a.image : abs(a.image)) : undefined }), alts, a.updated || a.date);
  }

  // Contatti
  {
    const p = P.contact;
    const email = settings.email ? `<a href="mailto:${esc(settings.email)}">${esc(settings.email)}</a>` : `<mark class="todo">${t.emailSoon}</mark>`;
    const body = `${pagehead(p.h1, p.lead)}
<section class="sec"><div class="wrap contact">
<div><dl class="rows">
<div><dt>${p.emailLabel}</dt><dd>${email}</dd></div>
${settings.pec ? `<div><dt>${p.pecLabel}</dt><dd><a href="mailto:${esc(settings.pec)}">${esc(settings.pec)}</a></dd></div>` : ''}
<div><dt>${p.locationLabel}</dt><dd>${settings.address ? esc(settings.address) : PAGES[lang].home.facts[1][1]}</dd></div>
</dl>
<h2 style="margin-top:44px;font-size:22px">${p.legalTitle}</h2>
<dl class="rows">
<div><dt>${p.legalNameLabel}</dt><dd>${SITE.legalName}</dd></div>
<div><dt>${t.vatLabel}</dt><dd>${SITE.vat}</dd></div>
${settings.rea ? `<div><dt>REA</dt><dd>${esc(settings.rea)}</dd></div>` : ''}
</dl></div>
<div><h2 style="font-size:22px">${p.profilesTitle}</h2><ul class="links">
<li><a href="${SITE.links.amazon}" rel="noopener"><span>Amazon<small>${p.amazon}</small></span></a></li>
<li><a href="${SITE.links.linkedin}" rel="noopener me"><span>LinkedIn<small>${p.linkedin}</small></span></a></li>
<li><a href="${SITE.links.youtube}" rel="noopener me"><span>YouTube<small>${p.youtube}</small></span></a></li>
</ul></div>
</div></section>`;
    add(R('contact'), layout({ lang, key: 'contact', url: R('contact'), title: p.title, description: p.description, body, pageType: 'ContactPage' }), null);
  }

  // Privacy e cookie
  for (const [key, fn] of [['privacy', privacy], ['cookies', cookies]]) {
    const p = fn(lang, settings);
    const body = `${pagehead(p.h1, '')}<section class="sec"><div class="wrap"><div class="prose">${p.body.replace('{{cookies}}', R('cookies')).replace('{{privacy}}', R('privacy'))}</div></div></section>`;
    add(R(key), layout({ lang, key, url: R(key), title: p.title, description: p.description, body }), null, '2026-12-17');
  }
}

// 404
add('/404.html', layout({ lang: 'it', key: 'home', url: '/404.html', title: UI.it.notFound + ' · ' + SITE.name, description: UI.it.notFoundText,
  body: `${pagehead(UI.it.notFound, UI.it.notFoundText)}<section class="sec"><div class="wrap"><p><a class="more" href="/">${UI.it.backHome}</a> · <a href="/en/">English</a> · <a href="/uk/">Українська</a></p></div></section>` }).replace('<meta name="description"', '<meta name="robots" content="noindex">\n<meta name="description"'), null);

// ---------- scrittura ----------
fs.rmSync(OUT, { recursive: true, force: true });
fs.cpSync(path.join(ROOT, 'public'), OUT, { recursive: true });

function relativize(html, from) {
  // Solo per l'anteprima: trasforma i link assoluti "/x/" in relativi "../x/index.html"
  const fromDir = from.endsWith('/') ? from : path.posix.dirname(from) + '/';
  return html.replace(/(href|src)="(\/[^"]*)"/g, (m, attr, target) => {
    if (target.startsWith('//')) return m;
    let [p, hash] = target.split('#');
    if (p.endsWith('/')) p += 'index.html';
    let rel = path.posix.relative(fromDir, p) || 'index.html';
    return `${attr}="${rel}${hash ? '#' + hash : ''}"`;
  });
}

for (const pg of pages) {
  const file = pg.url.endsWith('/') ? path.join(OUT, pg.url, 'index.html') : path.join(OUT, pg.url);
  fs.mkdirSync(path.dirname(file), { recursive: true });
  fs.writeFileSync(file, PREVIEW ? relativize(pg.html, pg.url) : pg.html);
}

// sitemap.xml
const seen = new Set();
const urls = pages.filter((p) => p.url !== '/404.html').map((p) => {
  const key = Object.keys(ROUTES).find((k) => LANGS.some((l) => ROUTES[k][l] === p.url));
  const alts = p.alternates || (key ? Object.fromEntries(LANGS.map((l) => [l, ROUTES[key][l]])) : { [DEFAULT_LANG]: p.url });
  const altXml = Object.entries(alts).map(([l, u]) => `<xhtml:link rel="alternate" hreflang="${l}" href="${abs(u)}"/>`).join('')
    + (alts[DEFAULT_LANG] ? `<xhtml:link rel="alternate" hreflang="x-default" href="${abs(alts[DEFAULT_LANG])}"/>` : '');
  return `<url><loc>${abs(p.url)}</loc><lastmod>${p.lastmod}</lastmod>${altXml}</url>`;
});
fs.writeFileSync(path.join(OUT, 'sitemap.xml'), `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">\n${urls.join('\n')}\n</urlset>\n`);
fs.writeFileSync(path.join(OUT, 'robots.txt'), `User-agent: *\nAllow: /\nDisallow: /admin/\n\nSitemap: ${SITE.url}/sitemap.xml\n`);

// RSS per lingua
for (const lang of LANGS) {
  const items = articles[lang].map((a) => `<item><title>${esc(a.title)}</title><link>${abs(a.url)}</link><guid>${abs(a.url)}</guid><pubDate>${new Date(a.date + 'T08:00:00Z').toUTCString()}</pubDate><description>${esc(a.description)}</description></item>`).join('\n');
  const dir = path.join(OUT, ROUTES.articles[lang]);
  fs.mkdirSync(dir, { recursive: true });
  fs.writeFileSync(path.join(dir, 'feed.xml'), `<?xml version="1.0" encoding="UTF-8"?>\n<rss version="2.0"><channel><title>${SITE.name} · ${UI[lang].nav.articles}</title><link>${abs(ROUTES.articles[lang])}</link><description>${esc(PAGES[lang].articles.description)}</description><language>${lang}</language>\n${items}\n</channel></rss>\n`);
}

const missing = ['email', 'address'].filter((k) => !settings[k]);
console.log(`Creato dist/: ${pages.length} pagine, articoli: ${LANGS.map((l) => `${l}=${articles[l].length}`).join(' ')}${PREVIEW ? ' (anteprima)' : ''}`);
if (missing.length) console.log('Dati da completare in content/settings.json:', missing.join(', '));
