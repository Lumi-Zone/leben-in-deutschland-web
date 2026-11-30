import { SUPPORTED_LANGUAGES } from './language-values.js';

export { SUPPORTED_LANGUAGES };

export type SupportedLang = (typeof SUPPORTED_LANGUAGES)[number];

export function isSupportedLang(value: string): value is SupportedLang {
    return SUPPORTED_LANGUAGES.includes(value as SupportedLang);
}
