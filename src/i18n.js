import LT from './lt.js';
import RU from './ru.js';

let lang = 'en';
export function setLang(l) { lang = l === 'lt' || l === 'ru' ? l : 'en'; }
export function getLang() { return lang; }
export function t(s) {
  if (lang === 'lt') return LT[s] ?? s;
  if (lang === 'ru') return RU[s] ?? s;
  return s;
}
