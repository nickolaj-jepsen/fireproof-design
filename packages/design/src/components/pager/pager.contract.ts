import { contract } from "../../contract.ts";

export default contract({
  name: "pager",
  title: "Pager",
  group: "page",
  summary: "Leads to the previous and the next page of a series, at the end of a page.",
  element: "nav with aria-label",
  parts: {
    link: "An `a` with `rel=prev` or `rel=next`, which also puts it on its side.",
    label:
      'The word for the direction, with its arrow: an `fp-icon` before "Previous" or after "Next".',
    title: "The title of the page it goes to.",
  },
  uses: ["icon"],
  react: ["Pager", "PagerLink"],
});
