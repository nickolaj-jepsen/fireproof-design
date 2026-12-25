declare module "postcss-modules-local-by-default" {
  import type { PluginCreator } from "postcss";
  const plugin: PluginCreator<{ mode?: "local" | "global" | "pure" }>;
  export default plugin;
}
declare module "postcss-modules-scope" {
  import type { PluginCreator } from "postcss";
  const plugin: PluginCreator<{ generateScopedName?: (local: string, file: string) => string }>;
  export default plugin;
}
