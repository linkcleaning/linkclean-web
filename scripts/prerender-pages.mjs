// 빌드가 끝난 뒤(dist) 페이지별 검색용 HTML을 만듭니다.
//  - dist/index.html, dist/about/index.html, dist/services/index.html ... (src/data/seoPages.json 기준)
//  - 각 페이지에 고유 제목·설명·대표주소(canonical)를 넣고,
//    자바스크립트를 실행하지 않는 검색 로봇도 읽을 수 있게 본문 글을 #root 안에 미리 넣어둡니다.
//    (화면이 뜨면 React가 이 글을 실제 화면으로 바꿉니다)
//  - dist/sitemap.xml(오늘 날짜), dist/404.html 도 같이 만듭니다.
//  - 서비스 상세 페이지(/services/move-in/ 등)는 src/data/initialData.ts 의 서비스 설명으로 본문을 채웁니다.
//    (TS 파일을 읽으므로 tsx 로 실행: npx tsx scripts/prerender-pages.mjs)
import fs from 'node:fs';
import path from 'node:path';
import { SERVICE_DETAILS, INITIAL_REVIEWS } from '../src/data/initialData.ts';
import { HOME_FAQS } from '../src/data/homeFaqs.ts';
import { QNA_SECTIONS, QNA_ALL } from '../src/data/qnaGuide.ts';
import { renderStories } from './render-stories.mjs';
import { renderGuides } from './render-guides.mjs';
import { renderPromise } from './render-promise.mjs';

const DIST = path.resolve('dist');
const { site, pages } = JSON.parse(fs.readFileSync(path.resolve('src/data/seoPages.json'), 'utf8'));
const base = fs.readFileSync(path.join(DIST, 'index.html'), 'utf8');
const today = new Date(Date.now() + 9 * 3600 * 1000).toISOString().slice(0, 10);

const esc = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

const nav = pages
  .filter((p) => p.view !== 'home')
  .map((p) => `<li><a href="${p.path}">${esc(p.h1)}</a></li>`)
  .join('') + '<li><a href="/stories/">제주 청소 현장 기록</a></li><li><a href="/guide/">제주 청소 상식 Q&amp;A</a></li>';

// 서비스 상세 페이지 본문: 추천 대상·작업 범위·진행 순서·자주 묻는 질문
function serviceBody(id) {
  const d = SERVICE_DETAILS[id];
  if (!d) return [];
  return [
    d.tagline,
    d.description,
    '이런 분께 추천합니다: ' + d.recommendedFor.join(' / '),
    ...d.scopeList.map((s) => `${s.title}: ${s.items.join(', ')}`),
    '진행 순서: ' + d.processSteps.map((p) => `${p.step}. ${p.title} - ${p.desc}`).join(' '),
    ...d.faqs.map((f) => `Q. ${f.question} A. ${f.answer}`),
    ...(d.press ? [`언론 보도: ${d.press.outlet} (${d.press.date}) 「${d.press.title}」 — ${d.press.summary} 기사: ${d.press.url}`] : []),
    '서비스 지역: 제주시, 서귀포시 등 제주 전지역. 전화 064-763-4545 (연중무휴 08:30~20:00).',
  ];
}
for (const p of pages) if (p.service && p.body.length === 0) p.body = serviceBody(p.service);

// AI·검색엔진이 그대로 인용하기 좋은 '한눈에 보기' 사실 요약 (홈)
const FACTS = [
  '업체명: 링크클린 (LINKCLEAN) · 제주 청소 전문업체 · 2016년 설립 · 대표 청소 경력 12년',
  '서비스: 입주청소, 이사청소, 거주청소, 준공청소, 상가청소, 사무실청소, 부분청소, 쓰레기집 특수청소, 유품정리·고독사 현장 특수청소, 고소외벽청소, 오존 살균 탈취',
  '언론 보도: 제주의소리 고독사 기획(2025.03.24)에 특수청소 현장 전문가로 참여 — https://www.jejusori.net/news/articleView.html?idxno=434953',
  '자매업체: 서귀포 및 타운하우스 관리는 이케이클린(여성기업)과 함께 운영',
  '서비스 지역: 제주시·서귀포시 등 제주특별자치도 전지역',
  '사업장: 서귀포점 서귀포시 서호호근로 86-6 / 제주시점 제주시 도령북길 2-3 제일상가 2층',
  '특징: 청소관리사 1급 대표 직접 시공, 품질을 위해 하루 2팀만 운영, 청소 전·후 사진 리포트 확인 후 잔금 결제, 사전 협의 없는 당일 추가금 없음, 미흡한 부분 무상 보완',
  '견적: 평수·오염도에 따른 현장 실측·사진 기반 맞춤 견적, 필요 시 무료 방문 견적',
  '연락처: 064-763-4545 (연중무휴 08:30~20:00) · 카카오톡 채널 상담 · 홈페이지 www.linkclean.co.kr 에서 무료 상담 신청',
];

// 홈: 사실 요약 + 자주 묻는 질문 본문
const homePage = pages.find((p) => p.view === 'home');
if (homePage) {
  homePage.body = [
    ...homePage.body,
    '링크클린 한눈에 보기 — ' + FACTS.join(' | '),
    ...HOME_FAQS.map((f) => `Q. ${f.q} A. ${f.a}`),
  ];
}

// Q&A·비용 안내: 질문·답변 전체를 본문에
const qnaPage = pages.find((p) => p.path === '/qna/');
if (qnaPage) qnaPage.body = QNA_SECTIONS.flatMap((s) => [`[${s.title}]`, ...s.items.map((f) => `Q. ${f.q} A. ${f.a}`)]);

// 후기: 네이버 플레이스·당근 실제 후기 원문을 본문에 (검색 로봇·AI가 읽을 수 있게)
const reviewPage = pages.find((p) => p.path === '/review/');
if (reviewPage) {
  reviewPage.body = [
    ...reviewPage.body,
    ...INITIAL_REVIEWS.filter((r) => r.isVisible).map(
      (r) => `${r.source === 'daangn' ? '당근마켓' : '네이버 플레이스'} 후기 (${r.serviceType}, ★${r.rating}): ${r.content}`
    ),
  ];
}

// 페이지별 구조화데이터(JSON-LD): 이동경로, 서비스, 자주 묻는 질문
const BIZ = { '@id': `${site}/#business` };
const faqLd = (list) => ({
  '@type': 'FAQPage',
  mainEntity: list.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })),
});
function pageJsonLd(page) {
  const url = site + page.path;
  const graph = [];
  if (page.view === 'home') {
    graph.push(faqLd(HOME_FAQS));
  } else {
    graph.push({
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: '링크클린', item: `${site}/` },
        { '@type': 'ListItem', position: 2, name: page.h1, item: url },
      ],
    });
  }
  if (page.path === '/qna/') graph.push(faqLd(QNA_ALL));
  const d = page.service && SERVICE_DETAILS[page.service];
  if (d) {
    graph.push({
      '@type': 'Service',
      '@id': `${url}#service`,
      name: page.h1,
      serviceType: page.h1.replace(/^제주\s*/, ''),
      description: page.description,
      url,
      provider: BIZ,
      areaServed: [{ '@type': 'City', name: '제주시' }, { '@type': 'City', name: '서귀포시' }],
    });
    if (d.faqs?.length) graph.push(faqLd(d.faqs.map((f) => ({ q: f.question, a: f.answer }))));
  }
  if (page.path === '/jeju-si/' || page.path === '/seogwipo/') {
    const city = page.path === '/jeju-si/' ? '제주시' : '서귀포시';
    graph.push({
      '@type': 'Service',
      '@id': `${url}#service`,
      name: page.h1,
      serviceType: '입주청소·이사청소',
      description: page.description,
      url,
      provider: { '@id': `${site}/#${page.path === '/jeju-si/' ? 'jeju-si' : 'seogwipo'}` },
      areaServed: { '@type': 'City', name: city },
    });
  }
  return `<script type="application/ld+json">${JSON.stringify({ '@context': 'https://schema.org', '@graph': graph }).replace(/</g, '\\u003c')}</script>`;
}

function render(page) {
  const url = site + page.path;
  let html = base
    .replace(/<title>[\s\S]*?<\/title>/, `<title>${esc(page.title)}</title>`)
    .replace(/(<meta name="description" content=")[^"]*(")/, `$1${esc(page.description)}$2`)
    .replace(/(<meta property="og:title" content=")[^"]*(")/, `$1${esc(page.title)}$2`)
    .replace(/(<meta property="og:description" content=")[^"]*(")/, `$1${esc(page.description)}$2`)
    .replace(/(<meta property="og:url" content=")[^"]*(")/, `$1${url}$2`)
    .replace(/(<meta name="twitter:title" content=")[^"]*(")/, `$1${esc(page.title)}$2`)
    .replace(/(<meta name="twitter:description" content=")[^"]*(")/, `$1${esc(page.description)}$2`)
    .replace(/(<link rel="canonical" href=")[^"]*(")/, `$1${url}$2`)
    .replace('</head>', () => `    ${pageJsonLd(page)}\n    <style>#boot-cover{position:fixed;inset:0;z-index:2147483000;background:#fff;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:10px;font:800 18px/1 sans-serif;color:#0A1D37;animation:bootOut .3s ease 4s forwards}#boot-cover img{width:72px;height:72px;object-fit:contain}@keyframes bootOut{to{opacity:0;visibility:hidden}}</style>\n    <noscript><style>#boot-cover{display:none}</style></noscript>\n  </head>`);

  // 화면이 뜨기 전 1초쯤 검색용 글이 그대로 보이지 않게, 로고 화면으로 덮어 둔다(대표님 12/19).
  // React가 #root 를 그리면 이 덮개는 저절로 사라진다. 자바스크립트가 안 되는 경우를 위해 4초 뒤에도 스스로 사라짐.
  const content = `
      <div id="boot-cover" aria-hidden="true"><img src="/logo.png" alt="" width="72" height="72" /><span>링크클린</span></div>
      <div id="seo-content" style="max-width:860px;margin:0 auto;padding:24px 16px;font-family:sans-serif;color:#0A1D37">
        <h1>${esc(page.h1)}</h1>
        ${page.body.map((t) => `<p>${esc(t)}</p>`).join('\n        ')}
        <p><a href="/reservation/">무료 상담·견적 받기</a> · <a href="tel:064-763-4545">전화 064-763-4545</a></p>
        <nav aria-label="링크클린 페이지"><ul>${page.view === 'home' ? nav : `<li><a href="/">링크클린 홈</a></li>${nav}`}</ul></nav>
      </div>`;
  html = html.replace('<div id="root"></div>', `<div id="root">${content}\n    </div>`);
  return html;
}

for (const page of pages) {
  const out = page.path === '/' ? path.join(DIST, 'index.html') : path.join(DIST, page.path, 'index.html');
  fs.mkdirSync(path.dirname(out), { recursive: true });
  fs.writeFileSync(out, render(page));
}

// 없는 주소로 들어와도 홈페이지가 뜨도록 (검색엔진에는 404로 알림)
const home = pages.find((p) => p.view === 'home');
fs.writeFileSync(
  path.join(DIST, '404.html'),
  render(home).replace('<meta name="robots" content="index, follow" />', '<meta name="robots" content="noindex" />')
);

// 현장 기록(찰칵 블로그 앱이 올린 글) 페이지
const storyPaths = renderStories({ DIST, site, today });
// 제주 청소 상식 Q&A (AI 검색 인용용)
const guidePaths = renderGuides({ DIST, site, today });
// 링크클린 약속 한 장 (해 드리는 일 / 하지 않는 일)
const promisePaths = renderPromise({ DIST, site });

const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${pages
  .map(
    (p) => `  <url>
    <loc>${site}${p.path}</loc>
    <lastmod>${today}</lastmod>
    <priority>${p.priority}</priority>
  </url>`
  )
  .join('\n')}
${promisePaths.map((p) => `  <url>\n    <loc>${site}${p}</loc>\n    <lastmod>${today}</lastmod>\n    <priority>0.8</priority>\n  </url>`).join('\n')}
${guidePaths.map((p) => `  <url>\n    <loc>${site}${p}</loc>\n    <lastmod>${today}</lastmod>\n    <priority>0.7</priority>\n  </url>`).join('\n')}
${storyPaths.map((p) => `  <url>\n    <loc>${site}${p}</loc>\n    <lastmod>${today}</lastmod>\n    <priority>0.6</priority>\n  </url>`).join('\n')}
</urlset>
`;
fs.writeFileSync(path.join(DIST, 'sitemap.xml'), sitemap);
console.log(`검색용 페이지 ${pages.length}개 + sitemap.xml + 404.html 생성`);
