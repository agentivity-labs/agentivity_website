// Badges of the directories and lists that feature Agentivity, shown on /featured and /fr/featured.
// One entry = the snippet the directory gives, kept exactly as given (href, rel, alt): some directories check for their link
// and its target before they list us. Since 2026-12-19 only the img src changes: it points to a copy in
// public/media/badges (Listings downloads each image and sends it), so the page does not depend on their servers.
// Except where an entry says why it keeps their image.
export const featuredBadges: { name: string; html: string }[] = [
  {
    name: 'AI Agents Directory',
    html: `<a href="https://aiagentsdirectory.com/agent/agentivity" target="_blank" rel="noopener" title="Discover Agentivity on AI Agents Directory">
  <img src="/media/badges/aiagentsdirectory-featured.svg" alt="Agentivity - Featured on AI Agents Directory" width="200" height="50" />
</a>`,
  },
  {
    name: 'LaunchNest',
    html: `<a href="https://launchnest.io/p/agentivity" target="_blank">
  <img src="/media/badges/launchnest-agentivity-featured.svg" alt="Agentivity on LaunchNest" width="220" height="56" />
</a>`,
  },
  {
    name: 'Dang.ai',
    html: `<a href="https://dang.ai" target="_blank" rel="dofollow noopener" style="display:inline-block;text-decoration:none;"><img src="/media/badges/dang-verified-dark.png" alt="Verified on DANG!" width="260" height="94" style="display:block;width:260px;max-width:100%;height:auto;border:0;outline:none;text-decoration:none;" /></a>`,
  },
  {
    name: 'tools.cafe',
    html: `<a href="https://tools.cafe/p/agentivity" target="_blank" rel="noopener"><img src="/media/badges/toolscafe-light.svg" alt="Listed on tools.cafe" width="180" height="54" /></a>`,
  },
  {
    name: 'Best-AI.org',
    html: `<a href="https://best-ai.org" target="_blank" rel="noopener">
  <img src="/media/badges/best-ai-org.png"
       srcset="/media/badges/best-ai-org.png 1x, /media/badges/best-ai-org@2x.png 2x"
       alt="Listed on Best-AI.org"
       width="200" height="48" />
</a>`,
  },
  {
    name: 'Turbo0',
    html: `<a href="https://turbo0.com/item/agentivity" target="_blank" rel="noopener noreferrer">
  <img src="/media/badges/turbo0-listed-light.svg" alt="Listed on Turbo0" style="height: 54px; width: auto;" />
</a>`,
  },
  {
    name: 'ToolPilot',
    html: `<a href="https://www.toolpilot.ai" target="_blank" rel="noopener">
  <img src="/media/badges/toolpilot-featured-white.png" alt="Featured on ToolPilot" width="230" height="50" />
</a>`,
  },
  {
    name: 'SumoDir',
    // Their own image and our item page: their check reads the snippet as given (2026-12-19).
    html: `<a href="https://sumodir.com/item/agentivity-wwwagentivityio-featured" target="_blank" rel="dofollow"><img src="https://sumodir.com/badge.png" alt="Featured on SumoDir" width="200" height="54" /></a>`,
  },
  {
    name: 'DodoDirectory',
    html: `<a href="https://dododirectory.com" target="_blank" rel="noopener"><img src="/media/badges/dododirectory-featured-light.png" alt="Featured on DodoDirectory" width="200" height="54" /></a>`,
  },
  {
    name: 'SaaSBison',
    html: `<a href="https://saasbison.com" target="_blank" rel="dofollow"><img src="/media/badges/saasbison-featured.png" alt="Featured on SaaSBison" width="200" height="54" /></a>`,
  },
  {
    name: 'Postmake',
    html: `<a href="https://postmake.io" target="_blank" rel="noopener"><img src="/media/badges/postmake-featured-light.png" alt="Featured on the Postmake directory" width="240" /></a>`,
  },
  {
    name: 'neeed.directory',
    html: `<a href="https://neeed.directory/products/agentivity?utm_source=agentivity" target="_blank"><img src="/media/badges/neeed-featured-light.svg" alt="Featured on neeed.directory" width="139" height="20"></a>`,
  },
  {
    // Their own image on purpose: it shows our upvote count, and their check reads the snippet as given.
    name: 'ShipBoost',
    html: `<a href="https://shipboost.io/tools/agentivity" data-shipboost-badge="free-launch" target="_blank" rel="noopener">
  <img src="https://shipboost.io/badge/cmxur3a9y0001t80t4e7edy2n?theme=light" alt="Featured on ShipBoost" width="244" height="56" style="width:244px;height:56px;" />
</a>`,
  },
  {
    name: 'AI Launch Space',
    html: `<a href="https://ailaunch.space/" target="_blank" rel="noopener noreferrer" style="text-decoration: none; display: inline-block;">
  <img src="/media/badges/ailaunchspace-featured.svg" alt="Featured on AILaunchSpace" width="225" height="61" style="display: block;" />
</a>`,
  },
  {
    name: 'Aijet',
    html: `<a href="https://aijet.cc/item/agentivity" target="_blank" rel="noopener noreferrer"><img src="/media/badges/aijet-featured-light.svg" alt="Featured on AI Jet" width="200" height="55" loading="lazy" decoding="async" /></a>`,
  },
  {
    // Their own image on purpose: it shows our upvote count.
    name: 'Product Watch',
    html: `<a href="https://productwatch.io/products/agentivity?utm_source=badge" target="_blank"><img src="https://productwatch.io/backend/api/v1/badge/featured?productId=3c5f2f32-7a2b-4f4d-b9db-8c588a61a7de&darkMode=false" alt="Agentivity" style="max-width: 250px;" /></a>`,
  },
  {
    // Their own image: their check reads the snippet as given.
    name: 'TechTrendin',
    html: `<a href="https://www.techtrendin.com" target="_blank"><img src="https://www.techtrendin.com/badges/featured-dark.png" alt="Featured on TechTrendin" width="176" height="53" /></a>`,
  },
  {
    // Their snippet says 300x300 but the image is 470x130: shown at the same ratio.
    name: 'Super Launch',
    html: `<a href="https://www.superlaun.ch/products/6654" target="_blank" rel="noopener">
  <img src="/media/badges/superlaunch-featured.png" alt="Featured on Super Launch" width="235" height="65" />
</a>`,
  },
  {
    // Their own image: they verify the badge before they list us, as SumoDir does.
    name: 'SaaSGrow',
    html: `<a href="https://saasgrow.app?ref=agentivity.io" target="_blank" rel="noopener">
  <img src="https://saasgrow.app/api/badge?type=featured&style=light" alt="Agentivity on SaaSGrow" width="240" height="54" />
</a>`,
  },
  {
    // Their own image: they verify the backlink before they list us.
    name: 'Toolcurio',
    html: `<a href="https://toolcurio.com" target="_blank" rel="dofollow"><img src="https://toolcurio.com/badge-light.png" alt="Featured on Toolcurio" width="200" height="54" /></a>`,
  },
  {
    // Their own image: they verify the badge before the launch.
    name: 'Fazier',
    html: `<a href="https://fazier.com" target="_blank"><img src="https://fazier.com/api/v1//public/badges/launch_badges.svg?badge_type=featured&theme=light" width=250 alt="Fazier badge" /></a>`,
  },
];
