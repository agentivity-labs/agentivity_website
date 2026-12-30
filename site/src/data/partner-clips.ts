// The short loops of the real product (Media Creator, 2026-12-30, 1920x1080, the whole app from start to end, no sound), in place
// of those of 2026-12-09, which showed the old Map and Organization screens. Shown on /partners/creators and /partners/affiliates
// (PartnerClips) and offered for download on /press and /partners/apps.
// c4-calls ("From the whole organization to one call") is out: it shows the old Organization screen and has no new version.
export type PartnerClip = { file: string; title: string; seconds: number; alt: string };

export const partnerClips: PartnerClip[] = [
  { file: 'c1-org-chart', title: 'AI agents teams, in the editor', seconds: 12,
    alt: 'An AI company in the Studio editor: the light goes from the chief executive to the departments, then into the Marketing department and its agents' },
  { file: 'c2-map', title: 'Monitor your whole AI organization', seconds: 12,
    alt: 'The monitoring map: the agents, teams and workflows that ran, grouped by folder, the folders highlighted one after the other; the colour shows the tokens and the size the calls' },
  { file: 'c5-automations', title: 'Automations, connected to your apps', seconds: 13,
    alt: 'An automation in the Studio editor: an AI agent scores a new lead, then HubSpot, Google Sheets, Slack, Notion and Google Calendar take it from there; then the catalog of applications opens beside it' },
  { file: 'c3-team-at-work', title: 'One request, an AI team at work', seconds: 12,
    alt: 'A team in the Execution view of the Studio: the orchestrator hands the launch of a feature to the researcher, the designer, the coder, the reviewer and the publisher, and the chat shows who is working and what is done' },
];

export const clipSrc = (c: PartnerClip, ext: 'mp4' | 'jpg') => `/media/partners/clips/${c.file}.${ext}`;
