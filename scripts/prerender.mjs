import fs from 'node:fs/promises';
import {render,business,demo,siteUrl} from '../.ssr/entry-server.js';
const valid = /^https:\/\/[^/]+(?:\/[^?#]*)?$/.test(siteUrl) && !siteUrl.includes('example.com');
const indexable = !demo && valid;
if(!demo && !valid) throw Error('Set VITE_SITE_URL to the real HTTPS website URL before a live build.');
const esc = (s)=>String(s).replaceAll('&','&amp;').replaceAll('"','&quot;').replaceAll('<','&lt;').replaceAll('>','&gt;');
const schema={'@context':'https://schema.org','@type':'FoodEstablishment',name:business.name,description:business.description,telephone:business.phoneLink,address:{'@type':'PostalAddress',streetAddress:'28/3/54, Mupadu Rd, Kisan Nagar, Zakir Hussain Nagar',addressLocality:'Nellore',addressRegion:'Andhra Pradesh',postalCode:'524002',addressCountry:'IN'},hasMap:business.maps,areaServed:{'@type':'City',name:'Nellore'}};
if(valid){schema.url=siteUrl+'/';schema.image=siteUrl+'/images/sri-vigneswara-catering-nellore-grand-event-food-stations.webp';schema['@id']=siteUrl+'/#business';}
let seo=`<meta property="og:type" content="website"><meta property="og:locale" content="en_IN"><meta property="og:title" content="${esc(business.title)}"><meta property="og:description" content="${esc(business.description)}"><meta name="twitter:card" content="summary_large_image">`;
if(valid)seo+=`<link rel="canonical" href="${esc(siteUrl)}/"><meta property="og:url" content="${esc(siteUrl)}/"><meta property="og:image" content="${esc(schema.image)}">`;
seo+=`<script type="application/ld+json">${JSON.stringify(schema).replaceAll('<','\\u003c')}</script>`;
let html=await fs.readFile('dist/index.html','utf8');html=html.replace('<!--APP-->',()=>render()).replace('<!--SEO-->',()=>seo).replace('noindex,follow',indexable?'index,follow':'noindex,follow');await fs.writeFile('dist/index.html',html);
await fs.writeFile('dist/robots.txt',`User-agent: *\nAllow: /\n${valid?`Sitemap: ${siteUrl}/sitemap.xml\n`:''}`);
await fs.writeFile('dist/sitemap.xml',`<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${indexable?`<url><loc>${esc(siteUrl)}/</loc></url>`:''}</urlset>\n`);
console.log('Prerender complete. Indexable:',indexable);
