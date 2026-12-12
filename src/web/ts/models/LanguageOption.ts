import type { UIStringItem } from "./UIStringItem.js";

/**
 * Describes a language choice shown in the language selector.
 */
export interface LanguageOption extends UIStringItem {
  /** Flag displayed alongside the language name. */

  flag: string;

  /** Whether this language is marked as active. */

  active: boolean;
}
