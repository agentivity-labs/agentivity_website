// The four short loops filmed in the agl workspace on 2026-12-09 (founder: "plus de vidéos comme The organisation clip,
// pour différents aspects un peu hype"; raw screens, no 3D). Made in _agents_tmp/partners/clips (one scene per clip,
// render.mjs). Shown on /partners/creators, /partners/affiliates (PartnerClips) and offered for download on /press.
export type PartnerClip = { file: string; title: string; seconds: number; alt: string };

export const partnerClips: PartnerClip[] = [
  { file: 'c1-org-chart', title: 'The org chart, in the editor', seconds: 10,
    alt: 'An AI company in the Studio editor: the light runs from the chief executive to its departments, then into one team and its agents' },
  { file: 'c2-map', title: 'Every agent on the map, by folder', seconds: 10.5,
    alt: 'The monitoring map of a workspace grouped by space and folder: the camera passes over each folder and the agents that worked light up' },
  { file: 'c3-execution', title: 'One request, a team at work (sped up)', seconds: 22,
    alt: 'A real execution of a travel team in the Studio, sped up: the manager hands the work to the flight, hotel, activities and insurance specialists while the chat fills in' },
  { file: 'c4-calls', title: 'From the whole workspace to one call', seconds: 11,
    alt: 'The organisation of a workspace, then the trace of one team: every call of its manager to the model and to its tools, then the details of one call' },
];

export const clipSrc = (c: PartnerClip, ext: 'mp4' | 'jpg') => `/media/partners/clips/${c.file}.${ext}`;
