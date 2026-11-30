import fs from 'node:fs';
import path from 'node:path';
import assert from 'node:assert/strict';
import {fileURLToPath} from 'node:url';
const root=path.resolve(path.dirname(fileURLToPath(import.meta.url)),'..');const D=path.join(root,'dist');
const config=JSON.parse(fs.readFileSync(path.join(root,'src/config.json'),'utf8'));
const {services}=JSON.parse(fs.readFileSync(path.join(root,'src/content.json'),'utf8'));
function files(dir){return fs.readdirSync(dir,{withFileTypes:true}).flatMap(e=>e.isDirectory()?files(path.join(dir,e.name)):[path.join(dir,e.name)]);}
const htmlFiles=files(D).filter(p=>p.endsWith('.html'));const titles=new Set();
for(const p of htmlFiles){const html=fs.readFileSync(p,'utf8');const title=html.match(/<title>(.*?)<\/title>/s)?.[1];assert(title&&!titles.has(title),'Missing or duplicate title: '+p);titles.add(title);assert.equal((html.match(/<h1[ >]/g)||[]).length,1,'Exactly one H1: '+p);assert(html.includes('<meta name="description"'),'Description missing: '+p);assert(html.includes('href="'+config.origin),'Production canonical missing: '+p);assert(!html.includes('kastamonuhurdacı.com'),'Old origin remains: '+p);
 for(const match of html.matchAll(/(?:href|src)="(\/[^"?#]*)[^"]*"/g)){const target=path.join(D,match[1]);assert(fs.existsSync(target),'Broken local link: '+match[1]+' on '+p);}
 for(const match of html.matchAll(/<script type="application\/ld\+json">(.*?)<\/script>/gs))JSON.parse(match[1]);
 for(const match of html.matchAll(/href="tel:([^"]+)"/g))assert.equal(match[1],config.phoneInternational,'Incorrect phone on '+p);
 const ids=Array.from(html.matchAll(/\bid="([^"]+)"/g),m=>m[1]);assert.equal(new Set(ids).size,ids.length,'Duplicate IDs: '+p);
}
for(const s of services){const p=path.join(D,'hizmetler',s.slug,'index.html');assert(fs.existsSync(p),'Missing sitelink destination: '+s.slug);assert(fs.readFileSync(p,'utf8').includes('"@type":"Service"'),'Service schema missing: '+s.slug);}
assert(fs.readFileSync(path.join(D,'sitemap.xml'),'utf8').includes(config.origin));assert(fs.readFileSync(path.join(root,'netlify.toml'),'utf8').includes('publish = "dist"'));
console.log(`Verified ${htmlFiles.length} HTML pages: unique titles, headings, local links, JSON-LD, phone numbers and all six ad sitelink destinations.`);
