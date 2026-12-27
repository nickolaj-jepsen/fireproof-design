import { contract } from "../../contract.ts";

export default contract({
  name: "field",
  title: "Field",
  group: "controls",
  summary: "Gives a control its label, and a hint or an error when it needs one.",
  element: "div, or fieldset around a few controls that answer one question",
  parts: {
    label:
      "The label. A `label` whose `for` is the id of the control, or the `legend` of a fieldset.",
    hint: "What to know before filling it in. Its id is the control's id and `-hint`.",
    error: "What is wrong and how to fix it. Its id is the control's id and `-error`.",
    group:
      "Around fields that belong together. At most 32rem wide, unless the labels stand beside the controls.",
    actions: "The buttons that end the form, the main one first.",
  },
  attributes: {
    "data-layout": {
      prop: "layout",
      values: ["stack", "row"],
      default: "stack",
      about:
        "`row` puts the label beside the control, with a hairline under each field. On the group it is for all that is in it. On a single field it still needs the group around it. Where the group is narrow it goes back to `stack`.",
    },
    "aria-describedby": {
      values: "text",
      about:
        "On the control, or on the fieldset: the ids of the error and the hint, in that order. The components write it.",
    },
    "aria-invalid": {
      values: ["true"],
      about: "On the control, for as long as there is an error.",
    },
  },
  properties: {
    "--fp-field-label": {
      prop: "labelWidth",
      about: "On the group: how wide the label is beside the control. 10rem unless set.",
    },
  },
  react: ["Field", "FieldSet", "FieldGroup", "FieldActions"],
});
