import { contract } from "../../contract.ts";

export default contract({
  name: "slider",
  title: "Slider",
  group: "controls",
  summary: "Sets about how much, by dragging.",
  element:
    "span around an input of type range, and an output with aria-live=off when the value matters. Its for is the id of the input",
  attributes: {
    "data-fp-slider": {
      prop: "unit",
      values: "text",
      about:
        'On the `output`: the script writes the value in it, with this unit after it: "%" or " mm". Add `data-fp-script`, because without script the value would stay as it was.',
    },
    "aria-valuetext": {
      values: "text",
      about:
        "On the input: the same words as in the `output`, for a screen reader. The script keeps it up to date where `data-fp-slider` is set.",
    },
  },
  properties: {
    "--fp-slider-output": {
      prop: "outputWidth",
      about: "The width of the longest value, so that the track keeps its length. 4ch unless set.",
    },
  },
  scripts: ["slider"],
  react: ["Slider"],
});
