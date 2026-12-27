How Fireproof sounds: like someone who made the thing, knows it well, and respects your time. It talks about the thing
and never sells.

## Rules

| Rule                                             | Not                                                              | But                                                 |
| ------------------------------------------------ | ---------------------------------------------------------------- | --------------------------------------------------- |
| Open with what it does. No slogan.               | Reimagine your workspace                                         | Wallpapers made with prompts, free to download      |
| Say it once. If the page shows it, leave it out. | Settings. Here you can change your settings.                     | Settings                                            |
| Use the common word.                             | Several, forward, terminate                                      | A few, next, stop                                   |
| Name the thing, not how you feel about it.       | A powerful, seamless editor                                      | An editor for color themes                          |
| Talk about the thing, not the app's needs.       | I need you!                                                      | Needs review                                        |
| Cut ideas, not words.                            | Exports 3MF, per-part, w/ metadata                               | Exports each part as its own 3MF file               |
| Put facts in a list or a table.                  | It has a width of 180 mm, a depth of 42 mm and a height of 30 mm | Width 180 mm, Depth 42 mm, Height 30 mm, a row each |

Avoid AI filler: generic openers, 3 adjectives in a row, "not just X but Y", rhetorical questions, and summary last
lines. If removing a sentence loses nothing, cut it.

## Interface copy

- **One-line descriptions** (lists, cards, meta descriptions): third-person verb with the thing as subject, 1 sentence,
  at most 100 characters, ending with a period. Example: _"Keeps 6 bags apart on a pegboard."_
- **Errors:** state what happened, what is still safe, and what to do. Drop "sorry", "please", "oops", "invalid", and
  "something went wrong". Example: _"Could not save the theme. Your changes are still here. Try again."_
- **Empty states:** say what will be here and how to start (_"No wallpapers saved yet. Choose Save on any wallpaper to
  keep it here."_). For no search match, repeat the query and offer to clear (_"No wallpapers match “fjord”. Clear the
  search."_). For all done, stop (_"Nothing to review."_).
- **Buttons:** start with a verb, naming the object when unclear ("Save", "Download 4K", "Delete recordings"). Never
  "OK", "Submit", or "Yes".
- **Destructive actions:** if undoable, do it immediately with "Undo". Otherwise confirm with what will be lost and
  repeat the verb on the action button (_"Delete 3 recordings? This cannot be undone."_ → **Delete recordings** / **Keep
  them**).
- **Links:** name the destination ("Read the install steps"), never "click here" or "More".
- **Progress:** name the step and count when known (_"Rendering 4 of 12"_), not "Loading".

## Tone by place

| Where                    | Tone                                                               |
| ------------------------ | ------------------------------------------------------------------ |
| Interface, errors, forms | Shortest and plainest. No jokes.                                   |
| Guides and docs          | "You" for the reader. What to do first, then why. Numbered steps.  |
| Readme                   | What it does, how to get it, its limits. "I" is fine.              |
| About page               | "I" and opinions are fine.                                         |
| Changelog                | What changed for the person using it, not internal code edits.     |
| Names, logos, 404 pages  | May be dry or silly, never between someone and what they came for. |

## Formatting

- **American spelling:** color, gray, license.
- **Sentence case** for headings, buttons and labels (keep proper nouns capitalized).
- **Digits for counted numbers:** 3 files, 12 themes. Keep "one" as a word when not counting ("one at a time").
- **Dates:** "Dec 22, 2026" in text, `2026-12-22` in tables and file names.
- **Units:** space before units (42 mm, 1.2 MB), none before `%` (80%).
- **Punctuation:** no em dashes (use period, comma or colon). No middle dots or slashes between facts (use space or
  rows).
- **Contractions:** fine ("it's", "don't"), except write "cannot" when a mistake is costly ("This cannot be undone.").
- **Code style:** commands, files, keys and values, not product names.
- **One word per concept:** do not switch between "theme" and "palette" across pages.
