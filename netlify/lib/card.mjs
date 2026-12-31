// Картка слова: які поля просимо в Claude і в якому вигляді віддаємо застосункові. Поля uk і exUk – переклад мовою людини.
import { z } from 'zod';
import { cut } from './claude.mjs';

export const fields = lang => ({
  art: z.enum(['der', 'die', 'das', '']).describe('Article if the German word is a noun, otherwise empty'),
  de: z.string().describe('German word in dictionary form, without the article'),
  forms: z.string().describe('What a dictionary puts in brackets. For a noun the plural ending: "-en", "¨-e", "-", "¨", "-s", or "Sg." / "Pl." if it exists only in one number. For a verb the perfect: "hat erfunden", "ist gegangen". Otherwise empty'),
  uk: z.string().describe(`${lang} translation`),
  ex: z.string().describe('Short German example sentence'),
  exUk: z.string().describe(`${lang} translation of the example sentence`),
  emoji: z.string().describe('One emoji that pictures the meaning'),
});
export const rules = (lang, hint) => `- Use the dictionary form: singular nouns, infinitive verbs (keep "sich" for reflexive verbs), base-form adjectives. Leave a set phrase as it is. For nouns that exist only in the plural, use "die".
- The ${lang} side has one to three close equivalents, separated by commas. If the German word needs a fixed preposition, add it in brackets with its case, for example "${hint}".`;
export const HINT = { uk: 'залежати (від: von + Dat.)', en: 'to depend (von + Dat.)' };
export const STYLE = { uk: 'Write correct, natural Ukrainian without Russianisms.', en: 'Write correct, natural British English. Start verbs with "to".' };
export const LANG = { uk: 'Ukrainian', en: 'English' };
export const tidy = c => c.de.trim() && c.uk.trim() && !/…|\.\.\./.test(c.de) ? {
  art: c.art, de: cut(c.de, 80).replace(/^(der|die|das) (?=\S+$)/i, ''), uk: cut(c.uk, 120), ex: cut(c.ex, 200), exUk: cut(c.exUk, 200), emo: cut(c.emoji, 16), fm: cut(c.forms, 40).replace(/^\(|\)$/g, ''),
} : null;
