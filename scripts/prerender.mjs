import fs from 'node:fs/promises';
import { render, business, demo, siteUrl } from '../.ssr/entry-server.js';

const fallback = 'https://sri-vigneshwara-catrings.vercel.app';
const url = new URL(siteUrl || fallback);

if (
  url.protocol !== 'https:' ||
  url.username ||
  url.password ||
  url.pathname !== '/' ||
  url.search ||
  url.hash ||
  /(^|\.)example\.(com|org|net)$/.test(url.hostname)
) {
  throw new Error('VITE_SITE_URL must be a valid HTTPS site origin.');
}

const home = url.origin + '/';
const indexable = !demo;

const title =
  'Sri Vigneswara Catering | Wedding & Event Caterers in Nellore';

const description =
  'Sri Vigneswara Catering (Sri Vigneshwara Catering), Nellore. Wedding, reception, birthday and corporate catering, traditional Andhra menus, live counters and custom menu cards.';

const image =
  home + 'images/sri-vigneswara-catering-nellore-grand-event-food-stations.webp';

const esc = (s) =>
  String(s)
    .replaceAll('&', '&amp;')
    .replaceAll('"', '&quot;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll("'", '&apos;');

// Catering services for local SEO

const services = [
  'Wedding and reception catering',
  'Birthday and family function catering',
  'Corporate event catering',
  'Traditional Andhra and multi-cuisine catering',
  'Live food counters and buffets',
  'Customized menus and personalized menu cards'
];

// Google structured data

const schema = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'WebSite',
      '@id': home + '#website',
      url: home,
      name: business.name,
      alternateName: 'Sri Vigneshwara Catering',
      inLanguage: 'en-IN',
      publisher: {
        '@id': home + '#business'
      }
    },
    {
      '@type': 'FoodEstablishment',
      '@id': home + '#business',
      name: business.name,
      alternateName: 'Sri Vigneshwara Catering',
      url: home,
      description,
      telephone: business.phoneLink,
      image,
      logo: home + 'images/brand-mark.webp',

      address: {
        '@type': 'PostalAddress',
        streetAddress:
          '28/3/54, Mupadu Rd, Kisan Nagar, Zakir Hussain Nagar',
        addressLocality: 'Nellore',
        addressRegion: 'Andhra Pradesh',
        postalCode: '524002',
        addressCountry: 'IN'
      },

      hasMap: business.maps,

      areaServed: {
        '@type': 'City',
        name: 'Nellore'
      },

      servesCuisine: [
        'Andhra',
        'Telugu',
        'South Indian',
        'North Indian',
        'Multi-cuisine'
      ],

      hasOfferCatalog: {
        '@type': 'OfferCatalog',
        name: 'Catering services',

        itemListElement: services.map((name) => ({
          '@type': 'Offer',

          itemOffered: {
            '@type': 'Service',
            name,

            areaServed: {
              '@type': 'City',
              name: 'Nellore'
            }
          }
        }))
      }
    }
  ]
};

// SEO metadata generator

const meta = (name, content, attr = 'name') =>
  `<meta ${attr}="${esc(name)}" content="${esc(content)}">`;

const seo = [
  `<title>${esc(title)}</title>`,

  meta('description', description),

  meta(
    'robots',
    indexable
      ? 'index,follow,max-image-preview:large'
      : 'noindex,follow'
  ),

  `<link rel="canonical" href="${esc(home)}">`,

  // Open Graph SEO

  ...Object.entries({
    'og:type': 'website',
    'og:locale': 'en_IN',
    'og:site_name': business.name,
    'og:title': title,
    'og:description': description,
    'og:url': home,
    'og:image': image,
    'og:image:alt':
      'Sri Vigneswara Catering event food stations in Nellore'
  }).map(([k, v]) => meta(k, v, 'property')),

  // Twitter and social media previews

  ...Object.entries({
    'twitter:card': 'summary_large_image',
    'twitter:title': title,
    'twitter:description': description,
    'twitter:image': image
  }).map(([k, v]) => meta(k, v)),

  // JSON-LD structured data

  `<script type="application/ld+json">${
    JSON.stringify(schema).replaceAll('<', '\\u003c')
  }</script>`
].join('\n    ');

// Read generated HTML

let html = await fs.readFile('dist/index.html', 'utf8');

if (
  !html.includes('<!--APP-->') ||
  !/<\/head\s*>/i.test(html)
) {
  throw new Error(
    'Missing <!--APP--> marker or </head> in index.html.'
  );
}

// Remove duplicate SEO tags.
// Preserve Google verification, favicon and viewport.

html = html.replace(
  /<head\b[^>]*>[\s\S]*?<\/head\s*>/i,
  (head) => {
    head = head
      .replace(
        /<title\b[^>]*>[\s\S]*?<\/title\s*>/gi,
        ''
      )

      .replace(
        /<meta\b[^>]*>/gi,
        (tag) =>
          /\b(?:name|property)\s*=\s*["'](?:description|robots|googlebot|og:[^"']+|twitter:[^"']+)["']/i.test(tag)
            ? ''
            : tag
      )

      .replace(
        /<link\b[^>]*>/gi,
        (tag) =>
          /\brel\s*=\s*["']canonical["']/i.test(tag)
            ? ''
            : tag
      )

      .replace(
        /<script\b[^>]*type\s*=\s*["']application\/ld\+json["'][^>]*>([\s\S]*?)<\/script\s*>/gi,
        (tag, raw) => {
          try {
            const data = JSON.parse(raw);
            const nodes = data['@graph'] || [data];

            return (
              Array.isArray(nodes) &&
              nodes.length &&
              nodes.every(
                (n) =>
                  n.name === business.name &&
                  [
                    'WebSite',
                    'FoodEstablishment',
                    'LocalBusiness'
                  ].includes(n['@type'])
              )
            )
              ? ''
              : tag;
          } catch {
            return tag;
          }
        }
      );

    return head.includes('<!--SEO-->')
      ? head.replace('<!--SEO-->', () => seo)
      : head.replace(
          /<\/head\s*>/i,
          () => `    ${seo}\n</head>`
        );
  }
);

// Server-side prerender React application

html = html.replace('<!--APP-->', () => render());

await fs.writeFile('dist/index.html', html);

// Generate robots.txt

await fs.writeFile(
  'dist/robots.txt',
  `User-agent: *
Allow: /
${indexable ? `Sitemap: ${home}sitemap.xml\n` : ''}`
);

// Generate sitemap.xml

if (indexable) {
  await fs.writeFile(
    'dist/sitemap.xml',
    `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  <url>
    <loc>${esc(home)}</loc>
  </url>
</urlset>
`
  );
} else {
  await fs.rm('dist/sitemap.xml', { force: true });
}

console.log('======================================');
console.log('Prerender complete');
console.log('Google indexing:', indexable);
console.log('Website:', home);
console.log('======================================');