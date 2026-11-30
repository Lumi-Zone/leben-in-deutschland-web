#!/usr/bin/env node
// The queue behind the scheduled Reel run. Instagram's website has no scheduler,
// so each run publishes one Reel in Chrome; this script decides which one, and
// records the intent before "Paylaş" so an unclear result is never posted twice.
//
//   node scripts/social/instagram-reels-queue.mjs next            what to publish now, as JSON
//   node scripts/social/instagram-reels-queue.mjs claim 2         right before pressing Paylaş
//   node scripts/social/instagram-reels-queue.mjs done 2 <url>    after the Reel is live
import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { saveState } from './daily-question-core.mjs';
import { emptyReelState, planNextReel, reelCaption } from './instagram-reels-core.mjs';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../..');
const STATE_PATH = path.join(root, '.daily-instagram', '17841408563989755', 'reels-state-v1.json');
const VIDEOS = path.join(root, 'video-output', 'instagram-reels', 'reels-001-042', 'videos');
const START_DATE = '2026-11-04';
const IDS = Array.from({ length: 42 }, (_, index) => index + 1);

async function readState() {
  try {
    return JSON.parse(await fs.readFile(STATE_PATH, 'utf8'));
  } catch (error) {
    if (error.code !== 'ENOENT') throw error;
    return emptyReelState();
  }
}

async function caption(id) {
  const questions = JSON.parse(await fs.readFile(path.join(root, 'scripts/video/questions.de.json'), 'utf8'));
  const catalogue = JSON.parse(await fs.readFile(path.join(root, 'src/data/questions.json'), 'utf8'));
  const { thema } = catalogue.find(item => Number(item.id) === id && item.type === 'General');
  return reelCaption(questions.find(question => question.id === id), thema);
}

async function main() {
  const [command, rawId, url] = process.argv.slice(2);
  const state = await readState();
  const plan = planNextReel({ state, ids: IDS, startDate: START_DATE });

  if (command === 'next') {
    if (plan.status !== 'ready') { console.log(JSON.stringify(plan)); return; }
    const file = path.join(VIDEOS, `frage-${String(plan.id).padStart(3, '0')}.mp4`);
    await fs.access(file);
    console.log(JSON.stringify({ ...plan, file, caption: await caption(plan.id) }, null, 2));
    return;
  }

  const id = Number(rawId);
  if (command === 'claim') {
    if (plan.status !== 'ready' || plan.id !== id) throw new Error(`Frage ${id} may not be published now: ${JSON.stringify(plan)}`);
    state.inFlight = { id, slot: plan.slot, startedAt: new Date().toISOString() };
    await saveState(STATE_PATH, state);
    console.log(`Frage ${id} claimed for ${plan.slot}.`);
    return;
  }
  if (command === 'done') {
    if (state.inFlight?.id !== id) throw new Error(`Frage ${id} is not the claimed Reel.`);
    if (!/^https:\/\/www\.instagram\.com\/reel\/[\w-]+\/?$/.test(url || '')) throw new Error('A Reel URL is required.');
    state.posts.push({ id, slot: state.inFlight.slot, url, postedAt: new Date().toISOString() });
    state.inFlight = null;
    await saveState(STATE_PATH, state);
    console.log(`Frage ${id} recorded: ${url}`);
    return;
  }
  throw new Error('Use: next, claim <id> or done <id> <url>.');
}

main().catch(error => { console.error(error.message); process.exitCode = 1; });
