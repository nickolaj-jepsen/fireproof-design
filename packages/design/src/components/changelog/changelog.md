Use a changelog at the end of a page about something people install or print again. They come to find out if they should
update, and what they have to do when they do. For news that nobody has to act on, write a post.

## Rules

- **The newest version is first.** Most people read only that one.
- **Say what is different for the reader**, not what was done to the code: "The last slot was 1 mm narrower than the
  rest", not "Fix the slot loop".
- **A breaking change comes first and says what to do.** Set `breaking` on the `Change`, or start it with
  `<strong>Breaking:</strong>`. That is how it stands out, and it works the same in a plain Markdown file.
- **4 kinds are enough:** Added, Changed, Fixed, Removed. Leave the kinds out when a version has 3 changes or fewer.
- **Write dates as `2026-12-12`.** They mean the same everywhere, and they line up.
- **Show the 2 or 3 newest versions open**, and put the older ones in [details](../details/) under them.
- **Leave out a changelog with one version.** The date in the [facts](../facts/) says the same.

## Links to a version

Give each version an id, such as `v2.0.0`, so a message can link straight to it.

## From a Markdown file

Turn the text of each version into HTML and put it in small [prose](../prose/) in place of the groups. Write
`**Breaking:**` in the file.

## Headings

A version is an `h3` and a kind is an `h4`, for a changelog under an `h2`. When the page itself is the changelog, make them
an `h2` and an `h3`: `level={2}` on `Release` and `level={3}` on `Changes`.
