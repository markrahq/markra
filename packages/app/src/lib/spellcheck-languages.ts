export const spellcheckLanguageOptions = [
  { code: "en", label: "English (US)" },
  { code: "en-GB", label: "English (UK)" },
  { code: "fr", label: "French" },
  { code: "de", label: "German" },
  { code: "es", label: "Spanish" },
  { code: "pt-BR", label: "Portuguese (Brazil)" },
  { code: "it", label: "Italian" },
  { code: "ru", label: "Russian" }
] as const;

export type SpellcheckLanguage = (typeof spellcheckLanguageOptions)[number]["code"];

export const defaultSpellcheckLanguage: SpellcheckLanguage = "en";

export function isSpellcheckLanguage(value: unknown): value is SpellcheckLanguage {
  return spellcheckLanguageOptions.some((language) => language.code === value);
}
