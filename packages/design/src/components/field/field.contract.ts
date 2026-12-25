import { contract } from "../../contract.ts";

export default contract({
  name: "field",
  title: "Field",
  group: "controls",
  summary: "Gives a control its label, and a hint or an error when it needs one.",
  element: "div, or fieldset around several controls",
  parts: {
    label:
      "The label. A `label` whose `for` is the id of the control, or the `legend` of a fieldset.",
    hint: "What to know before filling it in. Its id is the control's id and `-hint`.",
    error: "What is wrong and how to fix it. Its id is the control's id and `-error`.",
    group: "Around fields that belong together.",
  },
  attributes: {
    "data-layout": {
      prop: "layout",
      values: ["stack", "row"],
      default: "stack",
      about:
        "`row` puts the label beside the control, with a hairline under each field. It needs the group around it, and goes back to `stack` where the group is narrow.",
    },
  },
  properties: { "--fp-field-label": "How wide the label is beside the control. 10rem unless set." },
  react: ["Field", "FieldSet", "FieldGroup", "describedBy"],
});
