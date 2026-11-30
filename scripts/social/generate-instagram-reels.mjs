#!/usr/bin/env node
// Builds a hand-scheduling pack for the Instagram app: copies of the rendered
// Shorts plus a phone-friendly page with the date, time and caption of each one.
// Nothing is published; the Reels are scheduled by hand in the app.
//
//   node scripts/social/generate-instagram-reels.mjs --start 2026-11-04
//   node scripts/social/generate-instagram-reels.mjs --start 2026-11-18 --from 43 --count 42
import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { escapeXml } from './daily-question-core.mjs';
import { reelCalendar, reelCaption } from './instagram-reels-core.mjs';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../..');
const pad3 = n => String(n).padStart(3, '0');

function parseArgs(argv) {
  const args = { start: null, from: 1, count: 42 };
  for (let i = 0; i < argv.length; i++) {
    const a = argv[i];
    if (a === '--start') args.start = argv[++i];
    else if (a === '--from') args.from = Number(argv[++i]);
    else if (a === '--count') args.count = Number(argv[++i]);
    else throw new Error(`Unknown argument: ${a}`);
  }
  return args;
}

const dayLabel = date => new Intl.DateTimeFormat('tr-TR', { timeZone: 'UTC', weekday: 'long', day: 'numeric', month: 'long' }).format(new Date(`${date}T12:00:00Z`));

function reelCard({ question, time, caption }) {
  const id = `frage-${pad3(question.id)}`;
  return `<article class="reel" data-id="${id}">
  <div class="reel-head"><span class="time">${time}</span><span class="file">${id}.mp4</span></div>
  <p class="question">${escapeXml(question.question)}</p>
  <div class="actions">
    <button type="button" class="copy">Metni kopyala</button>
    <label class="done"><input type="checkbox" id="done-${id}"> Planlandı</label>
  </div>
  <details><summary>Metni gör</summary><textarea id="text-${id}" readonly rows="14">${escapeXml(caption)}</textarea></details>
</article>`;
}

function planPage(reels) {
  const days = [...new Set(reels.map(reel => reel.date))];
  const sections = days.map(date => `<section><h2>${dayLabel(date)}</h2>${reels.filter(reel => reel.date === date).map(reelCard).join('\n')}</section>`).join('\n');
  return `<title>Frage Reels Takvimi</title>
<meta name="claude:viewport-fit-sides" content="cover">
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Figtree:wght@400;600;800&family=IBM+Plex+Mono:wght@500&display=swap">
<style>
  /* One column for one thumb: each Reel is a row with its time, a copy button and a tick. */
  :root { --bg: #f3f6f1; --surface: #ffffff; --fg: #182d26; --muted: #55695f; --line: #d3ded5; --accent: #297144; --on-accent: #ffffff; --display: "Figtree", "Avenir Next", system-ui, sans-serif; --mono: "IBM Plex Mono", ui-monospace, Menlo, monospace }
  @media (prefers-color-scheme: dark) { :root:not([data-theme="light"]) { --bg: #0c2017; --surface: #15332a; --fg: #eef5ec; --muted: #a9bfb0; --line: #2b4a3d; --accent: #bce675; --on-accent: #10301c; color-scheme: dark } }
  :root[data-theme="dark"] { --bg: #0c2017; --surface: #15332a; --fg: #eef5ec; --muted: #a9bfb0; --line: #2b4a3d; --accent: #bce675; --on-accent: #10301c; color-scheme: dark }
  body { background: var(--bg); color: var(--fg); font-family: var(--display); font-size: 16px; line-height: 1.45 }
  main { max-width: 620px; margin: 0 auto; display: grid; gap: 28px; padding-block: 24px 48px; padding-left: max(16px, env(safe-area-inset-left, 0px)); padding-right: max(16px, env(safe-area-inset-right, 0px)) }
  h1 { font-size: 1.75rem; font-weight: 800; line-height: 1.15; margin: 0; text-wrap: balance }
  h2 { font-size: 1.05rem; font-weight: 800; margin: 0; color: var(--accent) }
  .intro { display: grid; gap: 12px }
  .progress { position: sticky; top: env(safe-area-inset-top, 0px); z-index: 2; background: var(--bg); padding-block: 8px; font-family: var(--mono); font-size: 0.9rem; font-variant-numeric: tabular-nums; border-bottom: 1px solid var(--line) }
  ol.steps { margin: 0; padding-left: 1.3em; display: grid; gap: 6px }
  .note { margin: 0; color: var(--muted); font-size: 0.9rem }
  section { display: grid; gap: 10px }
  .reel { background: var(--surface); border: 1px solid var(--line); border-radius: 12px; padding: 12px 14px; display: grid; gap: 8px; min-width: 0 }
  .reel.is-done { opacity: 0.55 }
  .reel-head { display: flex; justify-content: space-between; gap: 12px; font-family: var(--mono); font-size: 0.85rem; color: var(--muted) }
  .time { font-size: 1.05rem; color: var(--fg) }
  .question { margin: 0; font-weight: 600 }
  .actions { display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 10px }
  button.copy { font: inherit; font-weight: 600; min-height: 44px; padding: 0 18px; border: 0; border-radius: 10px; background: var(--accent); color: var(--on-accent); cursor: pointer }
  .done { display: inline-flex; align-items: center; gap: 8px; min-height: 44px }
  .done input { width: 22px; height: 22px; accent-color: var(--accent) }
  summary { color: var(--muted); font-size: 0.9rem; cursor: pointer }
  textarea { width: 100%; box-sizing: border-box; margin-top: 8px; padding: 10px; font: 0.9rem/1.4 var(--display); color: var(--fg); background: var(--bg); border: 1px solid var(--line); border-radius: 8px; resize: vertical }
  button:focus-visible, input:focus-visible, summary:focus-visible, textarea:focus-visible { outline: 2px solid var(--accent); outline-offset: 2px }
</style>
<main>
  <header class="intro">
    <h1>Frage Reels Takvimi</h1>
    <ol class="steps">
      <li>Videoları AirDrop ile telefona at.</li>
      <li>Instagram'da yeni Reel aç ve sıradaki videoyu seç.</li>
      <li>Burada <b>Metni kopyala</b>'ya bas, açıklamaya yapıştır.</li>
      <li>Kapakta dört şıkkın göründüğü kareyi seç. İlk kare boştur.</li>
      <li>Zamanlama seçeneğinden tarih ve saati gir, sonra <b>Planlandı</b>'yı işaretle.</li>
    </ol>
    <p class="note">Menü adları uygulama sürümüne göre değişebilir. Saatler Almanya saatidir. İşaretler yalnızca bu cihazda kalır.</p>
  </header>
  <div class="progress" id="progress" aria-live="polite">0 / ${reels.length} planlandı</div>
  ${sections}
</main>
<script>
  const cards = [...document.querySelectorAll('.reel')];
  const key = id => 'planned-' + id;
  const read = id => { try { return localStorage.getItem(key(id)) === '1'; } catch { return false; } };
  const write = (id, value) => { try { localStorage.setItem(key(id), value ? '1' : '0'); } catch {} };
  const render = () => {
    const count = cards.filter(card => card.querySelector('input').checked).length;
    document.getElementById('progress').textContent = count + ' / ' + cards.length + ' planlandı';
  };
  cards.forEach(card => {
    const id = card.dataset.id;
    const box = card.querySelector('input');
    const text = card.querySelector('textarea');
    const button = card.querySelector('.copy');
    box.checked = read(id);
    card.classList.toggle('is-done', box.checked);
    box.addEventListener('change', () => { write(id, box.checked); card.classList.toggle('is-done', box.checked); render(); });
    button.addEventListener('click', async () => {
      try {
        await navigator.clipboard.writeText(text.value);
        button.textContent = 'Kopyalandı';
      } catch {
        card.querySelector('details').open = true;
        text.focus();
        text.select();
        button.textContent = 'Metni seçip kopyala';
      }
      setTimeout(() => { button.textContent = 'Metni kopyala'; }, 2000);
    });
  });
  render();
</script>
`;
}

async function main() {
  const args = parseArgs(process.argv.slice(2));
  const questions = JSON.parse(await fs.readFile(path.join(root, 'scripts/video/questions.de.json'), 'utf8'));
  const catalogue = JSON.parse(await fs.readFile(path.join(root, 'src/data/questions.json'), 'utf8'));
  const selected = questions.filter(question => question.id >= args.from && question.id < args.from + args.count);
  if (!selected.length) throw new Error('No questions selected.');
  const reels = reelCalendar(selected, args.start).map(reel => {
    const { thema } = catalogue.find(item => Number(item.id) === reel.question.id && item.type === 'General');
    return { ...reel, caption: reelCaption(reel.question, thema) };
  });

  const out = path.join(root, 'video-output', 'instagram-reels', `reels-${pad3(selected[0].id)}-${pad3(selected.at(-1).id)}`);
  await fs.mkdir(path.join(out, 'videos'), { recursive: true });
  for (const { question } of reels) {
    const file = `frage-${pad3(question.id)}.mp4`;
    await fs.copyFile(path.join(root, 'video-output', 'shorts', file), path.join(out, 'videos', file));
  }
  await fs.writeFile(path.join(out, 'plan.html'), planPage(reels));
  console.log(`${reels.length} Reels, ${reels[0].date} ${reels[0].time} to ${reels.at(-1).date} ${reels.at(-1).time}: ${path.relative(root, out)}`);
}

main().catch(error => { console.error(error.message); process.exitCode = 1; });
