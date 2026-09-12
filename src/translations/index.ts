import { fr } from './fr';
import { en } from './en';
import { Language, TranslationSchema } from './types';

export const translations: Record<Language, TranslationSchema> = {
  fr,
  en,
};

export type { Language, TranslationSchema };
