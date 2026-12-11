// The four short loops filmed in the agl workspace on 2026-12-09 (founder: "plus de vidéos comme The organisation clip,
// pour différents aspects un peu hype"; raw screens, no 3D). Made in _agents_tmp/partners/clips (one scene per clip,
// render.mjs). Since 2026-12-10 (founder: "on doit tout voir") each shows the whole app from start to end, 1600x672, no zoom. The fifth, automations and connections, added the same day at the founder's request. Shown on /partners/creators, /partners/affiliates (PartnerClips) and offered for download on /press.
export type PartnerClip = { file: string; title: string; seconds: number; alt: string };

export const partnerClips: PartnerClip[] = [
  { file: 'c1-org-chart', title: 'AI agents teams, in the editor', seconds: 10,
    alt: 'An AI company in the Studio editor: the light runs from the chief executive to its departments, then into one team and its agents' },
  { file: 'c2-map', title: 'Monitor your whole AI organization', seconds: 10.5,
    alt: 'The monitoring map of a workspace grouped by space and folder: the folders and the agents that worked light up one after the other' },
  { file: 'c5-automations', title: 'Automations, connected to your apps', seconds: 13,
    alt: 'A workflow in the Studio editor: an AI agent scores a new lead, then HubSpot, Google Sheets, Slack, Notion and Google Calendar take it from there; then the catalog of applications open beside it' },
  { file: 'c4-calls', title: 'From the whole organization to one call', seconds: 11,
    alt: 'The organisation of a workspace, then the trace of one team: every call of its manager to the model and to its tools, then the details of one call' },
  { file: 'c3-execution', title: 'One request, an AI team at work (sped up)', seconds: 22,
    alt: 'A real execution of a travel team in the Studio, sped up: the manager hands the work to the flight, hotel, activities and insurance specialists while the chat fills in' },
];

export const clipSrc = (c: PartnerClip, ext: 'mp4' | 'jpg') => `/media/partners/clips/${c.file}.${ext}`;
