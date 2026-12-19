import type { Locale } from "../config";
import { en, type Dictionary } from "./en";
import { tr } from "./tr";

const dictionaries: Record<Locale, Dictionary> = { en, tr };

export const getDictionary = (locale: Locale) => dictionaries[locale];
export type { Dictionary, StatementLine, ContactMessage } from "./en";
