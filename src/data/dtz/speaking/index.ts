import type { DtzHubLang } from '../types';
import de from './de.json';
import en from './en.json';
import tr from './tr.json';
import ar from './ar.json';
import ua from './ua.json';
import ru from './ru.json';
import fa from './fa.json';

// JSON for the same reason as the letters: the PDF generator and the Node 20 postbuild test read it too.
// Every translated line belongs to the German line at the same position.
// Photos and most topics come from the free sets of the DTZ iOS app; the premium tests stay in the app.

interface PhotoTranslation { title: string; lines: string[]; questions: string[][] }
interface PlanTranslation { title: string; situation: string; notes: string[]; lines: string[] }

const translations = { en, tr, ar, ua, ru, fa };

export function speakingContent(lang: DtzHubLang) {
  const other = lang === 'de' ? undefined : translations[lang];
  const pairs = (german: string[], translated?: string[]) => german.map((text, index) => ({ de: text, other: translated?.[index] }));
  const photoTexts = other?.photos as Record<string, PhotoTranslation> | undefined;
  const planTexts = other?.plans as Record<string, PlanTranslation> | undefined;
  return {
    ui: (other ?? de).ui,
    phrases: { 2: pairs(de.phrases[2], other?.phrases[2]), 3: pairs(de.phrases[3], other?.phrases[3]) },
    topics: { 2: pairs(de.topics[2], other?.topics[2]), 3: pairs(de.topics[3], other?.topics[3]) },
    photos: de.photos.map((photo) => ({ ...photo, image: `/dtz/sprechen/${photo.id}.webp`, translation: photoTexts?.[photo.id] })),
    plans: de.plans.map((plan) => ({ ...plan, translation: planTexts?.[plan.id] })),
  };
}
