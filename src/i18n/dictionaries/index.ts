import type { Locale } from "../config";
import { en, type Dictionary } from "./en";
import { tr } from "./tr";
import { ar } from "./ar";

const dictionaries: Record<Locale, Dictionary> = { en, tr, ar };

export const getDictionary = (locale: Locale) => dictionaries[locale];
export type { Dictionary, StatementLine, ContactMessage } from "./en";
