import type { DtzHubLang } from '../types';
import de from './de.json';
import en from './en.json';
import tr from './tr.json';
import ar from './ar.json';
import ua from './ua.json';
import ru from './ru.json';
import fa from './fa.json';

// The letters are JSON because the PDF generator and the Node 20 postbuild test read them too.
// Every body line of a translation belongs to the German line at the same position.

type TranslatedLang = Exclude<DtzHubLang, 'de'>;
interface Translation { title: string; situation: string; points: string[]; body: string[] }

const translations = { en, tr, ar, ua, ru, fa };
export const letters = de.letters;
export const lettersUi = (lang: DtzHubLang) => (lang === 'de' ? de.ui : translations[lang].ui);

export function letterTranslation(lang: TranslatedLang, letter: (typeof letters)[number]) {
  const { ui, letters: translated } = translations[lang];
  const greeting = ui[letter.greeting as 'sir' | 'frau' | 'herr'].replace('{name}', letter.name ?? '');
  return { ...(translated as Record<string, Translation>)[letter.id], greeting, closing: ui.closing };
}

export function germanGreeting(letter: (typeof letters)[number]): string {
  if (letter.greeting === 'sir') return 'Sehr geehrte Damen und Herren,';
  return `${letter.greeting === 'frau' ? 'Sehr geehrte Frau' : 'Sehr geehrter Herr'} ${letter.name},`;
}
