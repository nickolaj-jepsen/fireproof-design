/** The Markdown of the package, where the links in llms.txt expect it. */
import { fileText, markdownFiles } from "../../lib/content.ts";

export const getStaticPaths = () => markdownFiles().map((file) => ({ params: { file } }));

export const GET = ({ params }: { params: { file: string } }): Response =>
  new Response(fileText(params.file), {
    headers: { "content-type": "text/markdown; charset=utf-8" },
  });
