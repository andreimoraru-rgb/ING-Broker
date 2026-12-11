import assert from 'node:assert/strict';
import { articles } from '../src/data/articles';

// Editorial destination links only. Image delivery/CDNs are not citations.
// Moldova's Ministry of Energy is a verified local primary source, not a foreign insurer/broker.
// 11.12.2026: INTACT nu se mai citează și nu se numește în articole (regula proprietarului:
// INTACT nu apare în oferte, comparative sau texte). intact.md a fost scos din lista permisă.
// MDED and ANSA public pages were checked 12.11.2026 as Moldova official
// sources on product safety and public recall notices, not product availability.
// BNAA FAQ and Moldova Naval Agency services were checked 12.11.2026.
// A permitted destination does not certify every statement on that site or product eligibility.
const allowed = new Set(['ingbroker.md', 'easigurari.com', 'bnm.md', 'cnpf.md', 'legis.md', 'moldasig.md', 'moldcargo.md', 'grawe.md', 'asc.gov.md', 'caa.md', 'customs.gov.md', 'stisc.gov.md', 'energie.gov.md', 'mded.gov.md', 'ansa.gov.md', 'bnaa.md', 'anrm.gov.md']);
// Exact Moldova public-source destinations reviewed 15.11.2026 in the
// informational article batch. No wildcard permission or product-eligibility claim.
for (const host of ['cnam.md','donaris.md','rdp.moldelectrica.md','igsu.gov.md','gov.md','ipm.gov.md','amdm.gov.md']) allowed.add(host);
// 20.11.2026: Biroul Național de Statistică (sursă oficială din Moldova) și Acord Grup
// (asigurător local, în lista de parteneri din briefingul V2.0 al lui Andrei Moraru).
for (const host of ['statistica.gov.md','acordgrup.md']) allowed.add(host);
// 20.11.2026: Swiss Re, ghid tehnic CAR (reasigurător, nu asigurător sau broker concurent pe piața din Moldova).
// Aprobat explicit de Andrei Moraru pentru articolul CAR; nu acoperă alte afirmații de pe site.
allowed.add('swissre.com');
// 21.11.2026: textul autentic CMR (UNECE), starea tratatelor (ONU) și traducerea oficială (ANTA, autoritate din Moldova), pentru articolul CMR.
for (const host of ['unece.org','treaties.un.org','anta.gov.md']) allowed.add(host);
// 23.11.2026: Camera Internațională de Comerț, autorul regulilor Incoterms, pentru articolul cargo. Nu este asigurător sau broker.
allowed.add('academy.iccwbo.org');
// 06.12.2026: AIPA (agenție de stat din Moldova, plătește sprijinul la prima de asigurare agricolă) și
// Agroexpert (presă agricolă din Moldova, sursă secundară), pentru articolul despre subvenția AIPA 2027.
for (const host of ['aipa.gov.md','agroexpert.md']) allowed.add(host);
for(const denied of ['intact.md','marsh.com','allianztiriac.ro','energie.gov.md.evil.example','other-broker.md'])assert.equal(allowed.has(denied),false);
const links: {lang:string;slug:string;url:string;host:string}[] = [];
const violations: typeof links = [];
let count = 0;
for (const [lang, list] of Object.entries(articles)) for (const article of list) {
  count++;
  const matches = [...article.content.matchAll(/href\s*=\s*["']([^"']+)["']/gi)];
  for (const match of matches) {
    if (/^(mailto:|tel:|#)/i.test(match[1])) continue;
    const url = new URL(match[1], 'https://www.ingbroker.md');
    const host = url.hostname.replace(/^www\./, '');
    const row = {lang,slug:article.slug,url:url.href,host};
    links.push(row);
    if(!allowed.has(host) && host !== 'rca.bnm.md') violations.push(row);
  }
}
console.log(JSON.stringify({articles:count,byLanguage:Object.fromEntries(Object.entries(articles).map(([k,v])=>[k,v.length])),linkCount:links.length,domains:[...new Set(links.map(x=>x.host))],violations},null,2));
assert.equal(violations.length,0,'Articles must not link to foreign-market or competitor pages');
for(const article of articles.ro.filter(a=>a.reviewStatus==='approved')) assert.doesNotMatch(article.content,/marsh|allianztiriac|Allianz-Țiriac|Documentul românesc|Marsh România/i,article.slug);
// 11.12.2026: niciun articol nu numește INTACT. Excepție temporară: 5 traduceri blocate de amprenta
// din editorial-release-20261126.json; textul corectat așteaptă aprobarea proprietarului.
const intactPendingApproval = new Set(['ru/asigurare-malpraxis-medical','ru/asigurare-eroare-omisiune','en/asigurare-malpraxis-medical','en/asigurare-software-as-a-service','en/asigurare-raspundere-civila-it']);
for (const [lang, list] of Object.entries(articles)) for (const article of list) if (!intactPendingApproval.has(`${lang}/${article.slug}`)) assert.doesNotMatch(article.content, /\bINTACT\b|intact\.md|Intact Asigur/, `${lang}/${article.slug}`);
