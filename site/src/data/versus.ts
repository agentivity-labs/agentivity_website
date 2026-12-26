// The comparison pages (/compare/agentivity-vs-<tool>), one template for all (src/components/VersusPage.astro).
// Each tool has its own file under ./versus, in English and in French.
export type { Mark, VersusCell, VersusPage, VersusPair } from './versus/shared';
import type { VersusPair } from './versus/shared';
import { n8n } from './versus/n8n';
import { make } from './versus/make';
import { dify } from './versus/dify';
import { chatgpt } from './versus/chatgpt';

export const versus: Record<string, VersusPair> = { n8n, make, dify, chatgpt };
