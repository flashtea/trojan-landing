#!/usr/bin/env node
// blick.cjs <ordner> [Schalter]
//
// Ansehen und messen über Playwright, gebaut für viele Agenten gleichzeitig:
// höchstens drei Browser laufen parallel, alle weiteren warten in der Schlange.
// Ohne Grafikkarte rechnet Chromium WebGL auf dem Prozessor — zehn davon
// nebeneinander, und keiner wird fertig.
//
//   --b=1440x900,390x844   Fenster (Standard: beide)
//   --n=6                  gleichmässig verteilte Ansichten
//   --y=0,0.25,1200px      stattdessen genau diese Stellen (Anteil oder px)
//   --warte=900            Ruhezeit je Ansicht in ms
//   --tu='js'              Ausdruck, der vor dem ersten Bild läuft
//   --reduziert            prefers-reduced-motion: reduce
//   --ohnegl               getContext('webgl*') liefert null
//   --ohnejs               JavaScript aus
//   --guete=1              wird als ?guete= angehängt und hält die Auflösung fest
//   --aus=DIR              Zielordner (Standard: ./blick-<ordner>)
//   --einzeln              kein Bogen, nur Einzelbilder
//
// Wartet auf <html data-bereit>, höchstens zwölf Sekunden.
const { chromium } = require('playwright');
const { execFileSync } = require('child_process');
const fs = require('fs'), path = require('path');
const arg = process.argv.slice(2), ordner = arg.find(a => !a.startsWith('--'));
const w = (n, s) => { const a = arg.find(x => x === '--' + n || x.startsWith(`--${n}=`)); return a ? (a.includes('=') ? a.slice(n.length + 3) : true) : s; };
if (!ordner) { console.error('blick.cjs <ordner> [--b= --n= --y= --warte= --tu= --reduziert --ohnegl --ohnejs]'); process.exit(2); }
const aus = path.resolve(w('aus', `blick-${ordner}`)); fs.mkdirSync(aus, { recursive: true });
const S = '/tmp/blick-plaetze'; fs.mkdirSync(S, { recursive: true });
const schlaf = ms => new Promise(r => setTimeout(r, ms));
async function platz() {
  for (;;) {
    for (let i = 0; i < 3; i++) {
      const p = `${S}/${i}`;
      try { fs.writeFileSync(p, String(process.pid), { flag: 'wx' }); return p; } catch {
        try { process.kill(+fs.readFileSync(p, 'utf8'), 0); } catch (e) { if (e.code === 'ESRCH') try { fs.unlinkSync(p); } catch {} }
      }
    }
    await schlaf(400);
  }
}
(async () => {
  const p = await platz(); const weg = () => { try { fs.unlinkSync(p); } catch {} };
  process.on('exit', weg); for (const s of ['SIGINT', 'SIGTERM']) process.on(s, () => process.exit(1));
  const b = await chromium.launch(); let schlecht = 0;
  for (const f of String(w('b', '1440x900,390x844')).split(',')) {
    const [B, H] = f.split('x').map(Number);
    const c = await b.newContext({ viewport: { width: B, height: H }, hasTouch: B < 700, isMobile: B < 700,
      deviceScaleFactor: 1, reducedMotion: w('reduziert') ? 'reduce' : 'no-preference', javaScriptEnabled: !w('ohnejs') });
    if (w('ohnegl')) await c.addInitScript(() => { const g = HTMLCanvasElement.prototype.getContext;
      HTMLCanvasElement.prototype.getContext = function (t, ...r) { return /webgl/.test(t) ? null : g.call(this, t, ...r); }; });
    const s = await c.newPage(); const fehler = [];
    s.on('pageerror', e => fehler.push('AUSNAHME ' + e.message));
    s.on('console', m => { if (['error', 'warning'].includes(m.type()) && !/GPU stall|GL Driver Message.*Performance/.test(m.text())) fehler.push(m.type() + ' ' + m.text().slice(0, 300)); });
    s.on('requestfailed', r => fehler.push('ANFRAGE ' + r.url()));
    s.on('response', r => { if (r.status() >= 400) fehler.push(r.status() + ' ' + r.url()); });
    const fremd = new Set(); s.on('request', r => { const h = new URL(r.url()).host; if (h && !h.startsWith('127.') && h !== 'gymkloud.com') fremd.add(h); });
    const t0 = Date.now();
    await s.goto(`http://127.0.0.1:8099/${ordner}/?guete=${w('guete', 1)}`, { waitUntil: 'load', timeout: 45000 });
    if (!w('ohnejs')) await s.waitForSelector('html[data-bereit]', { state: 'attached', timeout: 12000 }).catch(() => fehler.push('kein <html data-bereit> nach 12 s'));
    const bereit = Date.now() - t0; await s.waitForTimeout(500);
    if (w('tu') && !w('ohnejs')) console.log('tu →', JSON.stringify(await s.evaluate(w('tu'))));
    const hoehe = await s.evaluate(() => document.documentElement.scrollHeight), n = +w('n', 6);
    const stellen = w('y') ? String(w('y')).split(',').map(v => v.endsWith('px') ? parseFloat(v) : v * (hoehe - H))
      : Array.from({ length: n }, (_, i) => n < 2 ? 0 : i * (hoehe - H) / (n - 1));
    const dateien = [];
    for (let i = 0; i < stellen.length; i++) {
      await s.evaluate(y => window.scrollTo({ top: y, behavior: 'instant' }), stellen[i]);
      await s.waitForTimeout(+w('warte', 900));
      const d = path.join(aus, `${B}-${String(i).padStart(2, '0')}.png`); await s.screenshot({ path: d, timeout: 60000 }); dateien.push(d);
    }
    const m = w('ohnejs') ? {} : await s.evaluate(async () => {
      const sicht = e => { const r = e.getBoundingClientRect(), c = getComputedStyle(e); return r.width && r.height && c.visibility !== 'hidden' && c.display !== 'none' ? r : null; };
      const klein = [...document.querySelectorAll('a,button,summary,input,select')].map(e => [e, sicht(e)])
        .filter(([e, r]) => r && !e.closest('p') && (r.width < 43.5 || r.height < 43.5) && r.bottom + scrollY > 0)
        .map(([e, r]) => `${(e.textContent || e.ariaLabel || e.tagName).trim().slice(0, 24)} ${Math.round(r.width)}×${Math.round(r.height)}`);
      let k = 0; const t = performance.now(); await new Promise(ok => { const f = () => { k++; performance.now() - t > 1200 ? ok() : requestAnimationFrame(f); }; requestAnimationFrame(f); });
      return { ueberlauf: document.documentElement.scrollWidth - innerWidth, woerter: document.body.innerText.split(/\s+/).length, klein, fps: Math.round(k / 1.2) };
    });
    if (!w('einzeln')) { const g = B < 700 ? '300x' : '760x', sp = B < 700 ? Math.min(6, dateien.length) : Math.min(2, dateien.length);
      execFileSync('montage', [...dateien, '-tile', `${sp}x`, '-geometry', `${g}+6+6`, '-background', '#777', path.join(aus, `bogen-${B}.jpg`)]); }
    console.log(`${ordner} ${f}: höhe ${hoehe}, überlauf ${m.ueberlauf}, wörter ${m.woerter}, bereit nach ${bereit} ms, ${m.fps} B/s (Software-GL, nur relativ)`);
    if (m.klein?.length) console.log('  Tippflächen < 44:', m.klein.slice(0, 12).join(' · '));
    if (fremd.size) console.log('  FREMDE HOSTS:', [...fremd].join(' '));
    for (const e of [...new Set(fehler)].slice(0, 12)) console.log('  ✗', e);
    if (m.ueberlauf > 0 || fehler.length) schlecht = 1; await c.close();
  }
  await b.close(); console.log('Bilder:', aus); process.exit(schlecht);
})().catch(e => { console.error('ABBRUCH', e.message); process.exit(1); });
