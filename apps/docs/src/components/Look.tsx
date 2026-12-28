import { Segmented } from "@fireproofed/design/react";

/** The value that isn't set is what the page has itself. The icons are in docs.css. */
const looks = [
  {
    name: "window",
    label: "Window",
    options: [
      ["", "Desktop", "desktop"],
      ["phone", "Phone", "phone"],
    ],
  },
  {
    name: "theme",
    label: "Theme",
    options: [
      ["", "As the page", "auto"],
      ["light", "Light", "sun"],
      ["dark", "Dark", "moon"],
    ],
  },
  {
    name: "density",
    label: "Density",
    options: [
      ["", "Regular", "regular"],
      ["compact", "Compact", "compact"],
    ],
  },
  {
    name: "surface",
    label: "Surface",
    options: [
      ["", "Plain", "plain"],
      ["panels", "Panels", "panels"],
    ],
  },
] as const;

/**
 * How all the examples of a page are drawn, `without` what each of them says for itself. Look.astro has the script that
 * goes with it.
 */
export const Looks = ({ without = [] }: { without?: string[] }) => (
  <div
    className="docs-look"
    role="group"
    aria-label="How the examples are drawn"
    data-density="compact"
    data-fp-script=""
  >
    {looks
      .filter(({ name }) => !without.includes(name))
      .map(({ name, label, options }) => (
        <Segmented
          key={name}
          name={`look-${name}`}
          label={label}
          data-look={name}
          options={options.map(([value, words, icon]) => ({
            value,
            label: (
              <>
                <span className="fp-icon" data-docs-icon={icon} />
                {words}
              </>
            ),
          }))}
        />
      ))}
  </div>
);
