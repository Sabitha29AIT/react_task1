import { en } from './en';
import { ta } from './ta';

const languages = { en, ta };

export const getString = (key, lang = 'en') => {
  const selectedLang = languages[lang] || en;
  return selectedLang[key] || key;
};
