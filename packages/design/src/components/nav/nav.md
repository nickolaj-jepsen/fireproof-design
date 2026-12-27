Use a nav in a sidebar for site or section pages when there are too many for the masthead. For headings within one page
use [contents](../contents/); to switch views of one thing in place use [tabs](../tabs/).

- **One current link**, keeping all groups open (group once there are roughly 8 or more links).
- **Icons:** set `icon` (`fp-icon`) on every link in a list or on none so labels keep one edge. Omit icons when every
  row would use the same one (such as all folders), unless tools in the same sidebar also carry icons.
- **Edge alignment and scroll padding:** the current-link fill extends `var(--fp-reach)` past the text on both sides, so
  a scrolling sidebar needs at least that much inline padding. Set `--fp-nav-inset` to the sidebar's padding to bleed to
  the edges (panes in [panels](../panels/) set this automatically unless `reading` is set).
- **On phones:** place a long nav after the main content, or wrap it alone inside [details](../details/) in a
  [PageRail](../page/#a-long-nav) so it folds on narrow screens and opens automatically beside the text on desktop.
- **Animated mark:** the `marks` script slides the fill on client-side route changes; across full page loads it jumps
  immediately.
