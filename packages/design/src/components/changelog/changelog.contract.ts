import { contract } from "../../contract.ts";

export default contract({
  name: "changelog",
  title: "Changelog",
  group: "content",
  summary: "Says what changed in each version, the newest first.",
  element: "div, around the versions",
  parts: {
    release: "One version. A `section` with an id, such as `v2.0.0`, for links to it.",
    title: "The heading of a version: its number, and when it came out.",
    version: "The number.",
    date: "When it came out. A `time` with a `datetime`.",
    group:
      "Changes of one kind, in a `ul`. One that the reader has to act on starts with `<strong>Breaking:</strong>`.",
    kind: "What kind: Added, Changed, Fixed or Removed. A heading one level under the version.",
  },
  react: ["Changelog", "Release", "Changes", "Change"],
});
