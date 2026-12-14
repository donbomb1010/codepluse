import fs from 'node:fs';
import path from 'node:path';
import { createServer } from 'vite';

const ROOT_DIR = process.cwd();
const SITE_URL = (process.env.VITE_SITE_URL || 'https://codepluse.vercel.app').replace(/\/+$/, '');
const TODAY = new Date().toISOString().slice(0, 10);
const SITEMAP_ONLY = process.argv.includes('--sitemap-only');

const STATIC_ROUTES = [
  {
    path: '/',
    title: 'CodePulse — Master Programming, DSA & Interactive Code Practice',
    description:
      'Practice 68 complete programming tracks and 1,994 interactive topics: Python, Java, JavaScript, C++, DSA, Flutter, React, SQL, Linux, and Docker.',
    keywords:
      'CodePulse, learn programming online, Data Structures and Algorithms, Python, JavaScript, Flutter, SQL, Docker, interactive coding',
    priority: '1.0',
    changefreq: 'daily'
  },
  {
    path: '/tracks',
    title: 'All 68 Programming Tracks & CS Courses | CodePulse',
    description:
      'Browse 68 structured courses covering 1,994 programming topics, 9,973 quiz MCQs, and 204 real-world coding projects.',
    keywords: 'programming catalog, 68 coding courses, DSA course, Python course, React course, SQL course',
    priority: '0.9',
    changefreq: 'daily'
  },
  {
    path: '/roadmaps',
    title: 'Structured Developer Roadmaps | CodePulse',
    description: 'Step-by-step programming learning paths for DSA, Full-Stack Web, Mobile, Databases, and DevOps.',
    keywords: 'developer roadmaps, DSA in 30 days, full stack roadmap, Python job ready path',
    priority: '0.8',
    changefreq: 'weekly'
  },
  {
    path: '/practice',
    title: 'Interactive Coding Practice & Challenges | CodePulse',
    description: 'Solve topic-by-topic coding exercises with live browser execution, hints, and automated PASS/FAIL checks.',
    keywords: 'coding challenges, DSA practice problems, JavaScript exercises, SQL practice',
    priority: '0.8',
    changefreq: 'weekly'
  },
  {
    path: '/projects',
    title: 'Real-World Guided Programming Projects | CodePulse',
    description: 'Explore 204 practical projects across 68 languages and frameworks from beginner utilities to production systems.',
    keywords: 'programming projects, beginner coding projects, capstone developer portfolio projects',
    priority: '0.8',
    changefreq: 'weekly'
  },
  {
    path: '/community',
    title: 'Developer Discussions & Q&A | CodePulse',
    description: 'Ask coding questions, discuss DSA solutions, and explore topic discussions on CodePulse.',
    keywords: 'programming community, coding discussions, developer Q&A',
    priority: '0.7',
    changefreq: 'weekly'
  },
  {
    path: '/leaderboard',
    title: 'Top Learners Leaderboard | CodePulse',
    description: 'Track coding streaks, XP milestones, and completed topics across the CodePulse community.',
    keywords: 'coding leaderboard, programming XP, learning streak',
    priority: '0.7',
    changefreq: 'daily'
  },
  {
    path: '/verify',
    title: 'Verify Certificate Authenticity | CodePulse',
    description: 'Verify official CodePulse course completion certificates using a verification ID.',
    keywords: 'verify programming certificate, CodePulse certificate verification',
    priority: '0.6',
    changefreq: 'monthly'
  },
  {
    path: '/about',
    title: 'About CodePulse | CodePulse',
    description: 'Learn how CodePulse teaches 68 programming technologies through deliberate Ghost-Code reps and interactive sandboxes.',
    keywords: 'about CodePulse, interactive coding platform',
    priority: '0.6',
    changefreq: 'monthly'
  },
  {
    path: '/faq',
    title: 'Frequently Asked Questions | CodePulse',
    description: 'Answers about 3-rep coding mastery, browser code runners, SQL tables, Flutter previews, and certificates.',
    keywords: 'CodePulse FAQ, interactive programming help',
    priority: '0.7',
    changefreq: 'monthly'
  },
  {
    path: '/help',
    title: 'Help & Shortcuts Guide | CodePulse',
    description: 'Keyboard shortcuts, workspace usage guide, and live preview instructions for CodePulse learners.',
    keywords: 'CodePulse help guide, editor shortcuts',
    priority: '0.6',
    changefreq: 'monthly'
  },
  {
    path: '/contact',
    title: 'Contact CodePulse | CodePulse',
    description: 'Get in touch with the CodePulse team for support, feedback, or curriculum inquiries.',
    keywords: 'contact CodePulse',
    priority: '0.5',
    changefreq: 'monthly'
  },
  {
    path: '/privacy',
    title: 'Privacy Policy | CodePulse',
    description: 'Read how CodePulse handles guest local progress and optional account data.',
    keywords: 'CodePulse privacy policy',
    priority: '0.4',
    changefreq: 'yearly'
  },
  {
    path: '/terms',
    title: 'Terms of Service | CodePulse',
    description: 'Review CodePulse platform usage terms and educational licensing.',
    keywords: 'CodePulse terms of service',
    priority: '0.4',
    changefreq: 'yearly'
  }
];

function escapeXml(str) {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;');
}

function escapeHtml(str) {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function safeJsonLd(payload) {
  return JSON.stringify(payload).replace(/<\/script/gi, '<\\/script');
}

function applyHtmlSeo(template, { title, description, keywords, canonicalUrl, ogType = 'website', jsonLd, noscriptHtml }) {
  let html = template;
  const eTitle = escapeHtml(title);
  const eDesc = escapeHtml(description);
  const eKw = escapeHtml(keywords);
  const eUrl = escapeHtml(canonicalUrl);

  html = html.replace(/<title>[\s\S]*?<\/title>/, `<title>${eTitle}</title>`);
  html = html.replace(
    /<link rel="canonical" href="[^"]*"\s*\/>/,
    `<link rel="canonical" href="${eUrl}" />`
  );
  html = html.replace(
    /<meta\s+name="description"\s+content="[^"]*"\s*\/>/,
    `<meta name="description" content="${eDesc}" />`
  );
  html = html.replace(
    /<meta\s+name="keywords"\s+content="[^"]*"\s*\/>/,
    `<meta name="keywords" content="${eKw}" />`
  );
  html = html.replace(
    /<meta property="og:type" content="[^"]*"\s*\/>/,
    `<meta property="og:type" content="${ogType}" />`
  );
  html = html.replace(
    /<meta property="og:url" content="[^"]*"\s*\/>/,
    `<meta property="og:url" content="${eUrl}" />`
  );
  html = html.replace(
    /<meta property="og:title" content="[^"]*"\s*\/>/,
    `<meta property="og:title" content="${eTitle}" />`
  );
  html = html.replace(
    /<meta\s+property="og:description"\s+content="[^"]*"\s*\/>/,
    `<meta property="og:description" content="${eDesc}" />`
  );
  html = html.replace(
    /<meta name="twitter:title" content="[^"]*"\s*\/>/,
    `<meta name="twitter:title" content="${eTitle}" />`
  );
  html = html.replace(
    /<meta\s+name="twitter:description"\s+content="[^"]*"\s*\/>/,
    `<meta name="twitter:description" content="${eDesc}" />`
  );

  if (jsonLd) {
    html = html.replace(
      /<script type="application\/ld\+json" data-static-seo="true">[\s\S]*?<\/script>/,
      `<script type="application/ld+json" data-static-seo="true">${safeJsonLd(jsonLd)}</script>`
    );
  }

  if (noscriptHtml) {
    html = html.replace('<div id="root"></div>', `<div id="root"><noscript>${noscriptHtml}</noscript></div>`);
  }

  return html;
}

const vite = await createServer({
  root: ROOT_DIR,
  server: { middlewareMode: true },
  appType: 'custom'
});

try {
  const tracksMod = await vite.ssrLoadModule('/src/data/tracks.ts');
  const statsMod = await vite.ssrLoadModule('/src/utils/trackStats.ts');
  const { ALL_TRACKS } = tracksMod;
  const { getTrackMetrics, getCatalogTotals } = statsMod;
  const totals = getCatalogTotals(ALL_TRACKS);

  const sitemapEntries = [];
  for (const r of STATIC_ROUTES) {
    const loc = r.path === '/' ? SITE_URL : `${SITE_URL}${r.path}`;
    sitemapEntries.push({ loc, lastmod: TODAY, changefreq: r.changefreq, priority: r.priority });
  }

  for (const track of ALL_TRACKS) {
    sitemapEntries.push({
      loc: `${SITE_URL}/tracks/${track.id}`,
      lastmod: TODAY,
      changefreq: 'weekly',
      priority: '0.9'
    });
    for (const mod of track.modules || []) {
      for (const lesson of mod.lessons || []) {
        sitemapEntries.push({
          loc: `${SITE_URL}/tracks/${track.id}/${lesson.id}`,
          lastmod: TODAY,
          changefreq: 'weekly',
          priority: '0.8'
        });
      }
    }
  }

  const sitemapXml =
    '<?xml version="1.0" encoding="UTF-8"?>\n' +
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n' +
    sitemapEntries
      .map(
        (u) =>
          `  <url><loc>${escapeXml(u.loc)}</loc><lastmod>${u.lastmod}</lastmod><changefreq>${u.changefreq}</changefreq><priority>${u.priority}</priority></url>`
      )
      .join('\n') +
    '\n</urlset>\n';

  fs.writeFileSync(path.join(ROOT_DIR, 'public', 'sitemap.xml'), sitemapXml, 'utf8');
  console.log(`Generated public/sitemap.xml (${sitemapEntries.length} URLs).`);

  const distDir = path.join(ROOT_DIR, 'dist');
  const distIndexPath = path.join(distDir, 'index.html');

  if (!SITEMAP_ONLY && fs.existsSync(distIndexPath)) {
    fs.writeFileSync(path.join(distDir, 'sitemap.xml'), sitemapXml, 'utf8');
    const baseTemplate = fs.readFileSync(distIndexPath, 'utf8');
    let pagesWritten = 0;

    const writeRouteHtml = (routePath, seoOptions) => {
      const html = applyHtmlSeo(baseTemplate, seoOptions);
      if (routePath === '/') {
        fs.writeFileSync(distIndexPath, html, 'utf8');
      } else {
        const clean = routePath.replace(/^\/+/, '');
        const targetDir = path.join(distDir, clean);
        fs.mkdirSync(targetDir, { recursive: true });
        fs.writeFileSync(path.join(targetDir, 'index.html'), html, 'utf8');
      }
      pagesWritten++;
    };

    for (const r of STATIC_ROUTES) {
      const canonicalUrl = `${SITE_URL}${r.path}`;
      const linksList =
        r.path === '/' || r.path === '/tracks'
          ? ALL_TRACKS.slice(0, 20)
              .map((t) => `<li><a href="/tracks/${escapeHtml(t.id)}">${escapeHtml(t.name)}</a></li>`)
              .join('')
          : '';
      writeRouteHtml(r.path, {
        title: r.title,
        description: r.description,
        keywords: r.keywords,
        canonicalUrl,
        ogType: 'website',
        jsonLd:
          r.path === '/'
            ? {
                '@context': 'https://schema.org',
                '@graph': [
                  {
                    '@type': 'WebSite',
                    name: 'CodePulse',
                    url: `${SITE_URL}/`,
                    potentialAction: {
                      '@type': 'SearchAction',
                      target: `${SITE_URL}/tracks?q={search_term_string}`,
                      'query-input': 'required name=search_term_string'
                    }
                  },
                  {
                    '@type': 'EducationalOrganization',
                    name: 'CodePulse',
                    url: `${SITE_URL}/`,
                    logo: `${SITE_URL}/favicon.svg`,
                    sameAs: ['https://github.com/donbomb1010/codepluse']
                  }
                ]
              }
            : {
                '@context': 'https://schema.org',
                '@type': 'WebPage',
                name: r.title,
                description: r.description,
                url: canonicalUrl
              },
        noscriptHtml: `<main><h1>${escapeHtml(r.title)}</h1><p>${escapeHtml(r.description)}</p><p>${totals.totalTracks} tracks · ${totals.totalTopics} topics · ${totals.totalMcqs} quizzes.</p>${linksList ? `<ul>${linksList}</ul>` : ''}</main>`
      });
    }

    for (const track of ALL_TRACKS) {
      const metrics = getTrackMetrics(track);
      const trackUrl = `${SITE_URL}/tracks/${track.id}`;
      const trackTitle = `${track.courseTitle || track.name} — ${metrics.topicCount} Topics | CodePulse`;
      const trackDesc = `${track.description} Includes ${metrics.moduleCount} modules, ${metrics.topicCount} interactive topics, ${metrics.mcqCount} MCQs, and ${metrics.projectCount} projects.`;
      const lessonLinks = (track.modules || [])
        .flatMap((m) => m.lessons || [])
        .map((l) => `<li><a href="/tracks/${escapeHtml(track.id)}/${escapeHtml(l.id)}">${escapeHtml(l.title)}</a></li>`)
        .join('');

      writeRouteHtml(`/tracks/${track.id}`, {
        title: trackTitle,
        description: trackDesc,
        keywords: `${track.name}, ${track.shortName} tutorial, ${track.name} course, ${track.name} exercises, ${track.name} MCQs, CodePulse`,
        canonicalUrl: trackUrl,
        ogType: 'website',
        jsonLd: {
          '@context': 'https://schema.org',
          '@graph': [
            {
              '@type': 'Course',
              name: track.courseTitle || track.name,
              description: track.description,
              url: trackUrl,
              provider: { '@type': 'Organization', name: 'CodePulse', sameAs: `${SITE_URL}/` },
              educationalLevel: metrics.primaryDifficulty,
              offers: { '@type': 'Offer', category: 'Free', price: '0', priceCurrency: 'USD' }
            },
            {
              '@type': 'BreadcrumbList',
              itemListElement: [
                { '@type': 'ListItem', position: 1, name: 'Home', item: `${SITE_URL}/` },
                { '@type': 'ListItem', position: 2, name: 'Tracks', item: `${SITE_URL}/tracks` },
                { '@type': 'ListItem', position: 3, name: track.name, item: trackUrl }
              ]
            }
          ]
        },
        noscriptHtml: `<main><h1>${escapeHtml(track.name)}</h1><p>${escapeHtml(trackDesc)}</p><ul>${lessonLinks}</ul></main>`
      });

      for (const mod of track.modules || []) {
        for (const lesson of mod.lessons || []) {
          const lessonUrl = `${SITE_URL}/tracks/${track.id}/${lesson.id}`;
          const lessonTitle = `${lesson.title} — ${track.shortName} | CodePulse`;
          const lessonDesc = `${lesson.shortSummary} Practice ${track.shortName} interactively on CodePulse with examples, exercises, and quizzes.`;
          writeRouteHtml(`/tracks/${track.id}/${lesson.id}`, {
            title: lessonTitle,
            description: lessonDesc,
            keywords: `${lesson.title}, ${track.name}, ${track.shortName}, ${(lesson.subtopics || []).slice(0, 4).join(', ')}, CodePulse`,
            canonicalUrl: lessonUrl,
            ogType: 'article',
            jsonLd: {
              '@context': 'https://schema.org',
              '@graph': [
                {
                  '@type': 'LearningResource',
                  name: lesson.title,
                  description: lesson.shortSummary,
                  url: lessonUrl,
                  learningResourceType: 'Interactive Practice Lesson',
                  educationalLevel: lesson.difficulty,
                  isAccessibleForFree: true,
                  timeRequired: `PT${lesson.estimatedMinutes}M`,
                  provider: { '@type': 'Organization', name: 'CodePulse', sameAs: `${SITE_URL}/` }
                },
                {
                  '@type': 'BreadcrumbList',
                  itemListElement: [
                    { '@type': 'ListItem', position: 1, name: 'Home', item: `${SITE_URL}/` },
                    { '@type': 'ListItem', position: 2, name: 'Tracks', item: `${SITE_URL}/tracks` },
                    { '@type': 'ListItem', position: 3, name: track.name, item: trackUrl },
                    { '@type': 'ListItem', position: 4, name: lesson.title, item: lessonUrl }
                  ]
                }
              ]
            },
            noscriptHtml: `<article><h1>${escapeHtml(lesson.title)}</h1><p>${escapeHtml(lesson.shortSummary)}</p><p><a href="/tracks/${escapeHtml(track.id)}">Back to ${escapeHtml(track.name)}</a></p></article>`
          });
        }
      }
    }

    console.log(`Pre-rendered ${pagesWritten} SEO HTML routes under dist/.`);
  }
} finally {
  await vite.close();
}
