Use it where a list, a grid or a table would be when there is nothing to show. It starts on the same edge and on the same
line as the first row would, so the page looks the same once there is something.

## Rules

- **Say what isn't here, then how it gets here:** "No wallpapers saved yet. Choose Save on any wallpaper to keep it
  here."
- **One action at most**, in `actions` or `fp-empty-actions`, and only if it can be done from here. With 2 of them people
  have to choose before they know what the page is for.
- **Keep the head above it.** Leave out what has nothing to work on: the filter, the count, "Newest first".
- **No drawing and no box.** They make a small thing look like an event.
- **When everything is done, say so and stop:** "Nothing to review".

## 3 things that are not this

- **Nothing matches a search.** The [filter](../filter/) has its own message, which repeats the search.
- **It could not be loaded.** Use a [notice](../notice/) that says so. "No projects yet" would be wrong, and worrying.
- **It's still loading.** Say "Loading projects", and show this only when you know there are none.

## For screen readers

The title isn't a heading, because the list's own heading stands right above it. When the last thing in a list is removed
while someone is looking, move focus to that heading: the button they pressed is gone.
