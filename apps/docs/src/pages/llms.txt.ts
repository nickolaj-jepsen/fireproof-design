import { agentsText } from "../lib/content.ts";

export const GET = (): Response => new Response(agentsText());
