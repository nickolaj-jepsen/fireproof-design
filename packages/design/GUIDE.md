# Fireproof on one page

## Principles

1. **Readable at a glance, even over minimal.** One thing in each row and view clearly stands out.
2. **Quiet until it matters, even over lively.** Color means a state, a choice or the main action.
3. **One shared edge, even over saved space.** Things start on the same line. An indent means "inside".
4. **Nothing moves under you, even over richer feedback.** No jumps on load, hover or choice.
5. **Say it once, plainly, even over sounding good.** A label is enough where a label is enough.
6. **The platform first, even over a custom finish.** HTML and CSS before script.

[Why, and what each costs](docs/principles.md)

## The look

- Hairlines and space, not boxes, shadows or gradients. No box in a box.
- Square corners. In [panels](docs/panels.md) they are 8px, and controls 4px.
- An 8px rhythm for lines, rows, controls and space.
- [Serif](docs/type.md) for reading. Mono for what is typed, counted or copied.
- The [accent](docs/color.md) marks what is chosen, and the one main action. Links are text-colored with a gray underline.
- Pictures carry the color.

## Which one

| For                                   | Use                                                                        |
| ------------------------------------- | -------------------------------------------------------------------------- |
| Things of one kind, a line each       | `list`                                                                     |
| Long names, or details that matter    | `item`. As a `card` when each stands alone, on a page without panels       |
| Choosing by looking                   | `grid`                                                                     |
| Comparing numbers                     | `table`                                                                    |
| What a task did, step by step         | `steps`                                                                    |
| The one thing a page is for           | `action`                                                                   |
| The one thing a form or dialog is for | `button` with `primary`                                                    |
| A control in a list row or a notice   | `button` with `underline`                                                  |
| How a thing is                        | `state`. A `tag` beside a title, `tint` when state is what people scan for |
| What to know before going on          | `notice`                                                                   |
| Buttons, states or words side by side | `row`                                                                      |
| Blocks that nothing spaces yet        | `stack`                                                                    |
| Many sections side by side            | `data-surface="panels"`                                                    |
| A tool that people have open all day  | `panels` with `panes`                                                      |
| Scanning for a long time              | `data-density="compact"`                                                   |

[More patterns](docs/patterns.md)

## Words

- Open with what it does, in one sentence. No slogan.
- An error says what happened, then what to do: "Could not save the theme. Your changes are still here. Try again."
- An empty list says what will be here and how to start.
- A button starts with a verb, and repeats it before something is destroyed: "Delete recordings".
- Sentence case. Digits for numbers. No em dashes and no middle dots.

[The whole voice](docs/voice.md)

## Before you're done

1. Is one thing clearly first?
2. Does everything start on a shared edge?
3. Does anything move when it loads, or under the pointer?
4. Is the accent only on what is chosen, and on one action?
5. Is there a box in a box?
6. Can a sentence go?
7. Have you looked at it in both themes, on a phone, and with the keyboard?
