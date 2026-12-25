// The blog article that explains how a solution's team works, linked under the team's lead on its English page. Kept here
// rather than in the solution's texts: a process page's English file comes from the Solutions team (tools/sync-process.mjs)
// and would lose the link at the next sync.
export interface TeamArticle { before: string; label: string; href: string }

export const solutionArticles: Record<string, TeamArticle> = {
  'invoice-clerk': { before: 'Read', label: 'how the invoice agent works', href: '/blog/ai-invoice-processing-one-agent/' },
  'purchase-to-pay': { before: 'Read', label: 'how the invoice agent works', href: '/blog/ai-invoice-processing-one-agent/' },
};
