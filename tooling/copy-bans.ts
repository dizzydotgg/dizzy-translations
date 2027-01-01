// Copied from the Dizzy source by the sync. Change it there: an edit here is
// overwritten by the next sync.

// The English-register half of docs/agents/ui-copy.md as patterns, shared by
// the two guards that read English a user will see: check-copy.ts over the
// `.ts`/`.tsx` trees, and scripts/translations/check.ts over the en-GB and
// en-US catalogue files, which are JSON and so invisible to the first.
// docs/agents/no-ai-signifiers.md's list is ai-signifiers.ts beside this
// file; that one crosses the language boundary and these do not.

/** The em-dash. En-dashes stay legal: scores, ranges, the empty-value placeholder. */
export const EM_DASH = "—";

// A whole label, not a word in a sentence: the text must fill its string
// literal or its JSX element. `Show less`, `See Less`, a bare `Less` — nothing
// else. Case-insensitive on the word so a lowercase button label is caught too.
// The first form runs over a raw source line, where the quotes and tags are
// the proof it is a whole label; the second over a catalogue value, which IS
// the whole label.
export const LESS_LABEL = /["'`>]\s*(?:show |see |view )?less\s*["'`<]/i;
export const LESS_LABEL_TEXT = /^\s*(?:show |see |view )?less\s*$/i;

// The words that fill a sentence when nobody knew what the screen does. Whole
// words, so "unlocked" (a Premium style) and "elevated" stay legal, and
// "unlock" is banned only in its slogan. Read over catalogue values alone:
// in a `.ts` string literal "transform" and its kin are CSS.
export const PROMO_VOCABULARY =
  /\b(?:delv(?:e|es|ing)|seamless(?:ly)?|robust|leverag(?:e|es|ing)|elevat(?:e|es|ing)|unlock the power|effortless(?:ly)?|streamlin(?:e|es|ed|ing)|empower(?:s|ed|ing)?|supercharg(?:e|es|ed|ing)|unleash(?:es|ed|ing)?|cutting[- ]edge|next[- ]gen(?:eration)?|intuitive(?:ly)?|game[- ]chang(?:er|ing)|crucial|vital|comprehensive)\b/i;

// A string that opens on "It" leans on a title or a heading for what "it" is,
// and the reader has to look back to find out. Name the thing ("Your place
// goes to…", #4281). Only the opening word: a later sentence's "It" follows
// one that names its noun. An ICU branch's opening counts too: the reader
// meets the branch as the whole string. Case-sensitive, so "Items" passes;
// "It" and "its" anywhere else are IT_WORD's.
export const OPENS_ON_IT = /(?:^|\{)\s*It(?:'s|’s)?\s/;

// "It" or "its" anywhere in a string: the same look back up the page,
// mid-sentence ("including its entrants", "only your staff can see it"). Name
// the noun, or drop the pronoun ("including entrants and results", "only your
// staff can see the event"). Held as a ratchet: scripts/copy-it.json lists the
// keys that said either word when the ban came in, and may only shrink.
export const IT_WORD = /\bits?\b/i;

// A field marked optional in its label or placeholder: "Label (optional)", a
// bare "Optional", "Optional public description". A required field carries
// the asterisk and an optional one carries no mark (docs/agents/ui-copy.md,
// A required field carries the asterisk). Read over a whole string, so
// "a partner is optional" in a sentence stays legal.
export const OPTIONAL_MARK = /\(optional\)\s*[.:]?\s*$|^\s*optional\b/i;

// Files that describe a field in prose rather than label one, which
// OPTIONAL_MARK leaves alone: the legal texts ("your email address, if you
// want a reply (optional, ...)") and the results format's API reference
// ("Optional. The address of ...").
export const NOT_A_FORM =
  /^(apps\/web\/lib\/(terms|privacy-notice(-sections)?)\.ts|packages\/contract\/src\/results-document\.ts)$/;

/** "Scene" for a Community, in any case and either number. */
export const SCENE_WORD = /\bscenes?\b/i;

// A prose chunk that is really an identifier: one lowercase token with no
// spaces. An import specifier (`./scene-frame`, `@/lib/scene-sections`, or
// `@/app/[lang]/dashboard/scene/...` through a dynamic segment or a route
// group), a testid (`game-scene-row`), a panel id (`scenes`), a cache tag.
// The word in a sentence always brings a space or a capital with it, so this
// exemption costs the ban nothing it would otherwise catch.
export const IDENTIFIER_CHUNK = /^[a-z0-9@._/[\]()-]+$/;
