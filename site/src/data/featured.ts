// Badges of the directories and lists that feature Agentivity, shown on /featured and /fr/featured.
// One entry = the snippet the directory gives, kept exactly as given (href, rel, alt): some directories check for their link
// and its target before they list us. Since 2026-12-19 only the img src changes: it points to a copy in
// public/media/badges (Listings downloads each image and sends it), so the page does not depend on their servers.
// Except where an entry says why it keeps their image.
// hidden: the snippet stays in the page but is not shown, while the directory's image does not answer yet.
export const featuredBadges: { name: string; html: string; hidden?: boolean }[] = [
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
    // Their own image: their check did not find the badge with our copy (2026-12-31).
    html: `<a href="https://turbo0.com/item/agentivity" target="_blank" rel="noopener noreferrer">
  <img src="https://img.turbo0.com/badge-listed-light.svg" alt="Listed on Turbo0" style="height: 54px; width: auto;" />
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
  {
    // Their own image: they verify the badge before the launch.
    name: 'Builtbyindies',
    html: `<a href="https://builtbyindies.com/products/agentivity?utm_source=badge&utm_medium=embed&utm_campaign=live" target="_blank"><img src="https://builtbyindies.com/badge/78211a95-d6b6-4141-87d5-77feaf85bb34.svg" alt="BuiltByIndies" height="60" /></a>`,
  },
  {
    // Their own image, as given: the badge keeps our launch at the front of their queue.
    name: 'StartupBase',
    html: `<a href="https://startupbase.io/products/agentivity?utm_source=startupbase&utm_medium=badge&utm_campaign=launch-badge-light" target="_blank" rel="noopener noreferrer"><img src="https://statics.startupbase.io/site/badges/launched-on-sb.svg" alt="Launched on StartupBase" height="55" style="height:55px;width:auto;" /></a>`,
  },
  {
    // Their own image: they verify the badge (a followed link, no nofollow).
    name: 'SubmitHunt',
    html: `<a href="https://www.submithunt.com" target="_blank"><img src="https://www.submithunt.com/badge-light.svg" alt="Featured on Submit Hunt" width="240" height="66" /></a>`,
  },
  {
    // Their own image: they verify the badge before the launch.
    name: 'Startups Lab',
    html: `<a href="https://startupslab.site/product/agentivity" target="_blank"><img src="https://cdn.startupslab.site/site-images/logos/badges/badge-light.png" alt="Launched on Startups Lab" width="220" height="54" /></a>`,
  },
  {
    // Their own image: they verify the badge before they list us.
    name: 'StartupTrusted',
    html: `<a href="https://startuptrusted.com?ref=agentivity.io" target="_blank" rel="noopener"><img src="https://startuptrusted.com/api/badge?type=featured&style=light" alt="Featured on StartupTrusted" width="240" height="54" /></a>`,
  },
  {
    // Their own image: they verify the badge before the launch week can be booked.
    name: 'LaunchIgniter',
    html: `<a href="https://launchigniter.com/product/agentivity?ref=badge-agentivity" target="_blank">
  <img src="https://launchigniter.com/api/badge/agentivity?theme=light" alt="Featured on LaunchIgniter" width="212" height="55" />
</a>`,
  },
  {
    // Their own image: they verify the badge on /featured, our product URL there.
    name: 'Nick Launches',
    html: `<a href="https://nicklaunches.com/products/agentivity/" target="_blank" rel="noopener"><img src="https://nicklaunches.com/badges/featured.png" alt="Agentivity on Nick Launches" width="244" height="56" /></a>`,
  },
  {
    // Their own image: they verify the badge.
    name: 'LaunchVault',
    html: `<a href="https://www.launchvault.dev" target="_blank" title="Featured on LaunchVault"><img src="https://www.launchvault.dev/images/badges/launch-vault-badge.svg" alt="Featured on LaunchVault" style="width: 195px; height: auto;" /></a>`,
  },
  {
    // Their own image: the listing and its link stay only while the badge is visible.
    name: 'Startup Fame',
    html: `<a href="https://startupfa.me/s/agentivity?utm_source=www.agentivity.io" target="_blank"><img src="https://startupfa.me/badge?t=classic&theme=default" alt="Agentivity - Featured on Startup Fame" width="171" height="54" /></a>`,
  },
  {
    // Their own image, without the extra text link they add under it: the link is followed only while the badge is found.
    name: 'Launch Llama',
    html: `<a href="https://tools.launchllama.co/products/agentivity" target="_blank" rel="noopener noreferrer"><img src="https://tools.launchllama.co/featured-badge.png?v=2" alt="Launch Llama Tools" width="200" height="52" style="display:block;border:0;" /></a>`,
  },
  {
    // Their own image: the listing becomes followed once they verify the badge.
    name: 'Built Here',
    html: `<a href="https://builthere.eu/?ref=bh_7295daeabad20a9f8bef36ce" target="_blank" rel="noopener"><img src="https://builthere.eu/badges/built-here-light.svg" alt="Featured on Built Here" width="212" height="56" /></a>`,
  },
  {
    // Their own image: they verify the badge before the launch week can be picked.
    name: 'LetsLaunch',
    html: `<a href="https://letslaunch.today/product/agentivity" target="_blank" rel="noopener"><img src="https://letslaunch.today/badge/agentivity.svg" alt="Agentivity on LetsLaunch" width="250" height="54" /></a>`,
  },
  {
    // Their own image, in their light variant (?theme=light) to suit the white cards; their check reads the link.
    name: "What's New Today",
    html: `<a href="https://whatisnew.today/p/agentivity?ref=badge"><img src="https://whatisnew.today/badge/agentivity.svg?theme=light" alt="Agentivity on What’s New Today" width="172" height="40"></a>`,
  },
  {
    // Their own image, light for the white cards: their check reads the link in the page's HTML, and the listing becomes followed.
    name: 'directree',
    html: `<a href="https://www.directree.io" target="_blank" rel="noopener"><img src="https://www.directree.io/badge/directree-badge-lightmode.svg" alt="Verified on directree" width="200" height="37" /></a>`,
  },
  {
    // Their own image, light (KB-0806): their check looks for their badge image inside a link back to them.
    name: 'LaunchBuck',
    html: `<a href="https://launchbuck.com/p/agentivity" target="_blank" rel="noopener noreferrer"><img src="https://launchbuck.com/badges/card-light.png" alt="Agentivity — Featured on LaunchBuck" width="190" height="58" /></a>`,
  },
  {
    name: 'Product Launchify',
    html: `<a 
  href="https://www.productlaunchify.com/projects/agentivity"
  target="_blank"
  rel="noopener noreferrer"
  title="Featured on Product Launchify"
  aria-label="Featured on Product Launchify"
>
  <img
    src="/media/badges/productlaunchify-powered-by-light.svg"
    alt="Featured on Product Launchify"
    width="231"
    height="55"
  />
</a>`,
  },
  {
    name: 'Kick Product',
    html: `<a href="https://kickproduct.com/products/agentivity" target="_blank" rel="noopener noreferrer">
  <img src="/media/badges/kickproduct-listedbadge.png" alt="Listed on Kick Product" width="250" />
</a>`,
  },
  {
    name: 'LaunchitX',
    html: `<a href="https://launchitx.com/projects/agentivity" target="_blank" rel="noopener">
  <img src="/media/badges/launchitx-featured-light.svg" alt="Featured on LaunchitX" width="200" height="54" />
</a>`,
  },
  {
    name: 'TheSaaSDir',
    html: `<a href="https://thesaasdir.com/product/agentivity?ref=badge" rel="dofollow">
  <img src="/media/badges/thesaasdir.svg" alt="Featured on TheSaaSDir" width="182" height="46">
</a>`,
  },
  {
    name: 'TheAIToolsDir',
    html: `<a href="https://theaitoolsdir.com/product/agentivity?ref=badge" rel="dofollow">
  <img src="/media/badges/theaitoolsdir.svg" alt="Featured on TheAIToolsDir" width="182" height="46">
</a>`,
  },
  {
    name: 'SaaSLineup',
    html: `<a href="https://saaslineup.com/product/agentivity?ref=badge" rel="dofollow">
  <img src="/media/badges/saaslineup.svg" alt="Featured on SaaSLineup" width="182" height="46">
</a>`,
  },
  {
    name: 'IndieLineup',
    html: `<a href="https://indielineup.com/product/agentivity?ref=badge" rel="dofollow">
  <img src="/media/badges/indielineup.svg" alt="Featured on IndieLineup" width="182" height="46">
</a>`,
  },
  {
    name: 'TheDevToolsDir',
    html: `<a href="https://thedevtoolsdir.com/product/agentivity?ref=badge" rel="dofollow">
  <img src="/media/badges/thedevtoolsdir.svg" alt="Featured on TheDevToolsDir" width="182" height="46">
</a>`,
  },
  {
    name: 'TheMicroSaaSDir',
    html: `<a href="https://themicrosaasdir.com/product/agentivity?ref=badge" rel="dofollow">
  <img src="/media/badges/themicrosaasdir.svg" alt="Featured on TheMicroSaaSDir" width="182" height="46">
</a>`,
  },
  {
    name: 'TheDevToolsIndex',
    html: `<a href="https://thedevtoolsindex.com/product/agentivity?ref=badge" rel="dofollow">
  <img src="/media/badges/thedevtoolsindex.svg" alt="Featured on TheDevToolsIndex" width="182" height="46">
</a>`,
  },
  {
    name: 'TheDevToolsList',
    html: `<a href="https://thedevtoolslist.com/product/agentivity?ref=badge" rel="dofollow">
  <img src="/media/badges/thedevtoolslist.svg" alt="Featured on TheDevToolsList" width="182" height="46">
</a>`,
  },
  {
    // Their snippet is nofollow and stays so, as they give it (KB-0969).
    name: 'Tool Index',
    html: `<a href="https://toolindex.net/?ref=badge" target="_blank" rel="nofollow noopener"><img src="/media/badges/tool-index.svg" alt="Listed on Tool Index" width="200" height="54"></a>`,
  },
  {
    name: 'MossAI',
    html: `<a href="https://mossai.org" title="Featured on MossAI">
  <img src="/media/badges/mossai.svg" alt="Featured on MossAI" width="140" height="54" loading="lazy" />
</a>`,
  },
  {
    // Our copy of their badge has its 20 px icon at 80 px instead of 552 px (294 KB down to 5 KB), the same to the eye.
    name: 'JustSimple.tools',
    html: `<a href="https://www.justsimple.tools" target="_blank" rel="noopener noreferrer"><img src="/media/badges/justsimple-tools.svg" width="150" alt="Listed on JustSimple Tools" /></a>`,
  },
  {
    // Their own image: their check looks for their badge address inside the link back to them (it failed with our copy, 2026-12-28).
    name: 'MicroSaaS Directory',
    html: `<a href="https://microsaasdirectory.com" target="_blank" rel="noopener">
  <img src="https://microsaasdirectory.com/badge-dark.svg" alt="Featured on MicroSaaS Directory" height="44">
</a>`,
  },
  {
    name: 'MakeItLast',
    html: `<a href="https://www.makeitla.st/" title="Featured on MakeItLast">   <img src="/media/badges/makeitlast.svg" alt="Featured on MakeItLast" width="252" height="76"/></a>`,
  },
  {
    // Their snippet is nofollow and stays so, as they give it (KB-1081).
    name: 'AI Tools for Marketers',
    html: `<a href="https://aitoolsmarketer.com/" rel="nofollow"><img src="/media/badges/ai-tools-for-marketers.svg" alt="Featured on AI Tools for Marketers" width="150" height="50" /></a>`,
  },
  // Batch of 2026-12-28 (2): each snippet exactly as the directory gives it, its image from their server too, since a check
  // (MicroSaaS Directory) failed with our copy. Two are text links (RightAI keeps its own spelling).
  {
    name: 'AppStackBuilder',
    html: `<a href="https://appstackbuilder.com" target="_blank" rel="dofollow"><img src="https://appstackbuilder.com/badge-light.svg" alt="Featured on appstackbuilder" width="200" height="54" /></a>`,
  },
  {
    name: 'RightAI',
    html: `<a href="https://right-ai.com/" title="RightAI Tools Directory">RightAI Tools Diresctory</a>`,
  },
  {
    name: 'What Is AI Tools',
    html: `<a href="https://whatisaitools.com/" title="What Is Ai Tools">What Is Ai Tools</a>`,
  },
  {
    name: 'TheToolsVerse',
    html: `<a href="https://thetoolsverse.com" target="_blank" rel="noopener"><img src="https://thetoolsverse.com/badges/toolsverse-dark.png" alt="Featured on TheToolsVerse — AI Tools Directory" width="300" height="80" /></a>`,
  },
  {
    name: 'ToolTrim',
    html: `<a target="_blank" href="https://tooltrim.com/?utm_source=agentivity&utm_medium=badge&utm_campaign=tool_submission"><img src="https://tooltrim.com/tooltrim-badge.svg" alt="Discover ToolTrim via Agentivity" height="54" loading="lazy"></a>`,
  },
  {
    name: 'AINewTool',
    html: `<a href="https://ainewtool.site/item/agentivity" target="_blank" rel="noopener noreferrer"><img src="https://ainewtool.site/badges/AInewtool-light.svg" alt="Featured on AINewTool.site" height = "54px" width = "auto" /></a>`,
  },
  {
    name: 'LaunchSoar',
    html: `<a href="https://launchsoar.com" target="_blank" rel="noopener noreferrer" data-launch-badge="true" style="display:inline-flex;align-items:center;gap:10px;padding:10px 14px;border:1px solid #e5e7eb;border-radius:9999px;background:#ffffff;color:#111827;text-decoration:none;font-family:ui-sans-serif,system-ui,-apple-system,Segoe UI,Roboto,Helvetica Neue,Arial;line-height:1;"><img src="https://launchsoar.com/logo.png" alt="Launch" style="height:18px;width:auto;" /><span style="display:flex;flex-direction:column;gap:2px;line-height:1.1;"><span style="font-size:12px;opacity:0.8;">Listed on</span><span style="font-size:14px;font-weight:700;">Launch</span></span></a>`,
  },
  {
    name: 'AI Finder Plus',
    html: `<a href="https://aifinderplus.com/item/agentivity" target="_blank" rel="noopener noreferrer"><img src="https://aifinderplus.com/badge.svg" alt="Feature On aifinderplus.com" style="height: 54px; width: auto;" /></a>`,
  },
  {
    name: 'AgentHunter',
    html: `<a href="https://www.agenthunter.io/?utm_source=badge&utm_medium=embed&utm_campaign=Agentivity" target="_blank" rel="noopener noreferrer" style="display: inline-flex; align-items: center; gap: 0.5rem; background-color: #ffffff; border: 1px solid #e5e7eb; padding: 0.5rem 0.75rem; border-radius: 0.5rem; text-decoration: none; font-family: sans-serif; transition: all 0.2s;"><img src="https://www.agenthunter.io/logo-light.svg" alt="AgentHunter Badge" style="height: 2.5rem; width: 2.5rem;"/><div style="display: flex; flex-direction: column;"><p style="margin: 0; font-size: 0.75rem; color: #6b7280;">AgentHunter</p><p style="margin: 0; font-size: 0.875rem; color: #111827; font-weight: 600;">Featured AI Agent</p></div></a>`,
  },
  {
    name: 'LaunchAF',
    html: `<a href="https://launchaf.com/" target="_blank" rel="noopener" data-launchaf-badge="true"><img src="https://launchaf.com/api/badge/light?v=launchaf-blue-2026-2" alt="Featured on LaunchAF" width="200" height="56" /></a>`,
  },
  {
    name: 'IndieLaunch',
    html: `<a href="https://indielaunch.dev/?ref=badge" target="_blank" rel="noopener"><img src="https://indielaunch.dev/badges/indielaunch-light.svg" alt="Featured on IndieLaunch" width="200" height="54" /></a>`,
  },
  {
    name: 'AllToolsDirectory',
    html: `<!-- AllToolsDirectory Badge --><a href="https://alltoolsdirectory.com/" target="_blank" rel="noopener" data-atd-token="2c675350e0d2e582d9310343eecd4a0e"><img src="https://www.alltoolsdirectory.com/badges/listed-morning.svg" width="280" height="60" alt="Listed on AllToolsDirectory" style="max-width:100%;height:auto;" /></a>`,
  },
  {
    name: 'HiCyou',
    html: `<a href="https://hicyou.com"><img src="https://hicyou.com/badge/featured-light.svg" alt="Featured on HiCyou" /></a>`,
  },
  {
    name: 'AIHuntList',
    html: `<a href="https://aihuntlist.com" target="_blank" rel="noopener noreferrer"><img src="https://aihuntlist.com/badge-light.svg" alt="Featured on aihuntlist.com" style="height: 54px; width: auto;" /></a>`,
  },
  {
    name: 'Pro Launch',
    html: `<a href="https://prolaunch.net" target="_blank" title="Pro Launch Featured Badge"><img src="https://prolaunch.net/images/badges/featured-light.svg" alt="Pro Launch Featured Badge (light theme)" style="width: 240px; height: auto;" /></a>`,
  },
  {
    name: 'Ask AI For It',
    html: `<a href="https://askaiforit.com/tools/agentivity" target="_blank"><img src="https://askaiforit.com/badges/badge-3.svg" alt="Listed on Ask AI For It" width="150" height="44"></a>`,
  },
  {
    name: 'Webspot',
    html: `<a href="https://webspot.app" target="_blank" rel="noopener noreferrer">
  <img src="https://webspot.app/featured-dark.svg" alt="Featured on Webspot" style="height: 54px; width: auto;" />
</a>`,
  },
  {
    name: 'BestSky Tools',
    html: `<a href="https://bestsky.tools?utm_source=badge" target="_blank"><img src="https://assets.bestsky.tools/badges/featured-light.svg" alt="Featured on BestskyTools" width="150" /></a>`,
  },
  {
    name: 'LaunchAI',
    html: `<a href="https://launchai.tools" target="_blank" rel="noopener" data-launchai-badge="featured" aria-label="Featured on LaunchAI: Agentivity" style="display:inline-flex;align-items:center;gap:10px;padding:10px 13px;border:1px solid #1f2a24;border-radius:6px;background:#f8f8f6;color:#17211b;font-family:Arial,Helvetica,sans-serif;text-decoration:none;"><span aria-hidden="true" style="display:block;width:34px;height:34px;flex:0 0 auto;overflow:hidden;border-radius:5px;"><img src="https://launchai.tools/brand/launchai-rocket-mark-web.png" alt="" width="34" height="34" loading="lazy" decoding="async" style="display:block;width:100%;height:100%;object-fit:contain;border-radius:inherit;" /></span><span style="display:grid;gap:2px;line-height:1.05;"><span style="color:#5f6966;font-size:11px;font-weight:700;letter-spacing:0;text-transform:uppercase;">Featured on</span><strong style="font-size:19px;font-weight:800;letter-spacing:0;">LaunchAI</strong></span></a>`,
  },
  {
    name: 'LaunchRanked',
    html: `<a href="https://launchranked.com/products/site/agentivity.io" target="_blank"><img src="https://launchranked.com/badge/site/agentivity.io?theme=light" alt="Launched on LaunchRanked" width="236" height="54" /></a>`,
  },
  {
    name: 'Publish Your SaaS',
    html: `<a href="https://publishyoursaas.com/listing/agentivity-io" target="_blank" rel="noopener" data-publishyoursaas-badge="agentivity-io">
  <img src="https://publishyoursaas.com/publishyoursaas-badge.svg" alt="Agentivity is listed on publishyoursaas" width="240" height="60">
</a>`,
  },
  {
    name: 'NexusAi',
    html: `<a
  href="https://www.nexusai-tech.com/?utm_source=nexusai_badge&amp;utm_medium=referral&amp;utm_campaign=verified_listing&amp;utm_content=dnq1u1urabjripp08p0ul3fn"
  target="_blank"
  rel="noopener noreferrer"
  aria-label="Verified on NexusAi"
>
  <img
    src="https://www.nexusai-tech.com/nexusai-verification-badge-dark.png"
    alt="Verified on NexusAi"
    width="190"
    height="63"
    style="display:block;width:190px;max-width:100%;height:auto;"
  />
</a>`,
  },
  {
    name: '21st Tools',
    html: `<a href="https://21st.tools?utm_source=badge&ref=agentivity.io" target="_blank" rel="noopener"><img src="https://21st.tools/api/badge?theme=light&kind=listing&v=3" alt="Featured on 21st Tools" height="54" /></a>`,
  },
  {
    name: 'CodeWithRandom',
    html: `<a href="https://www.codewithrandom.com/products/agentivity" target="_blank" rel="noopener"><img src="https://www.codewithrandom.com/badges/codewithrandom-featured-light.svg" alt="Featured on CodeWithRandom" width="244" height="56" loading="lazy" /></a>`,
  },
  {
    name: 'AIToolFame',
    html: `<a href="https://aitoolfame.com/" target="_blank" rel="noopener noreferrer">
<img src="https://aitoolfame.com/badge-light.svg" alt="Featured on aitoolfame.com" style="height: 54px; width: auto;" />
</a>`,
  },
  {
    name: 'NewTool',
    html: `<a href="https://newtool.site/item/agentivity?utm_source=agentivity.io" target="_blank" rel="noopener">
  <img src="https://newtool.site/badges/newtool-light.svg" alt="Featured on NewTool.site" height = "54px" width = "auto" />
</a>`,
  },
  {
    name: 'AIDirHub',
    html: `<a href="https://aidirhub.com?utm_source=badge&utm_medium=referral&utm_campaign=listed-on-badge" target="_blank" rel="noopener">
  <img src="https://aidirhub.com/badge-listed-on-aidirhub.svg" alt="Listed on AIDirHub" width="220" height="56" />
</a>`,
  },
  {
    name: 'ToolListed',
    html: `<a href="https://www.toollisted.com?utm_source=website&utm_medium=badge&utm_campaign=free_submission" target="_blank" rel="noopener">
  <img src="https://www.toollisted.com/badges/toollisted-badge-light.png" alt="Featured on ToolListed" width="171" height="54" />
</a>`,
  },
  {
    name: 'SeeWhatNewAI',
    html: `<a href="https://www.seewhatnewai.com/" target="_blank" rel="nofollow noopener"><img src="https://www.seewhatnewai.com/badges/listed-light.svg" alt="Listed on SeeWhatNewAI" width="224" height="64" style="max-width:100%;height:auto;" /></a>`,
  },
  {
    name: 'Shipstry',
    html: `<a href="https://shipstry.com/" target="_blank" rel="noopener noreferrer">
  <img src="https://shipstry.com/badges/featured.svg" alt="Featured on Shipstry" width="220" height="52">
</a>`,
  },
  {
    name: 'WonderLaunch',
    html: `<a href="https://wonderlaunch.app/p/agentivity" target="_blank" rel="dofollow"><img src="https://wonderlaunch.app/badges/featured.svg" alt="Featured on Wonderlaunch" width="180" height="48" /></a>`,
  },
  {
    name: 'LaunchBoosts',
    html: `<a href="https://launchboosts.com/project/agentivity?utm_source=badge&utm_medium=embed" target="_blank" rel="noopener"><img src="https://launchboosts.com/api/badge/agentivity" alt="Agentivity - Featured on LaunchBoosts" width="250" height="54" /></a>`,
  },
  {
    name: 'DebutPin',
    html: `<a href="https://debutpin.com"><img src="https://debutpin.com/brand/badge.svg" alt="Agentivity on DebutPin" width="272" height="56" /></a>`,
  },
  {
    name: 'AlphaShot',
    html: `<a href="https://alphashot.com/products/agentivity?utm_source=alphashot&utm_medium=badge&utm_campaign=embed" target="_blank" rel="noopener">
  <img src="https://alphashot.com/badge/agentivity.svg"
       alt="Agentivity — Featured on AlphaShot"
       width="150" height="54" />
</a>`,
  },
  {
    name: 'Dofollow.Tools',
    html: `<a href="https://dofollow.tools" target="_blank"><img src="https://dofollow.tools/badge/badge_light.svg" alt="Featured on Dofollow.Tools" width="200" height="54" /></a>`,
  },
  {
    name: 'First Look',
    html: `<a href="https://firstlook.tools" target="_blank"><img src="https://firstlook.tools/badge/badge_light.svg" alt="Featured on First Look" width="200" height="54" /></a>`,
  },
  {
    name: 'Oribisoft',
    html: `<a href="https://www.oribisoft.com/products/agentivity-0a9c052f" target="_blank" rel="noopener noreferrer">
  <img src="https://www.oribisoft.com/api/badges/8ffbfa69-9344-4d04-b6be-6dbb90c9a6e3?type=featured&amp;theme=light&amp;size=compact" alt="Featured on Oribisoft" width="280" height="105" />
</a>`,
  },
  {
    name: 'Maker Jury',
    html: `<a href="https://makerjury.com/" rel="sponsored noopener"><img src="https://makerjury.com/badges/supporter.svg?ref=a68342bc-de42-47c9-ba11-329581de3f3b" alt="Supports Maker Jury" width="200" height="48"></a>`,
  },
  {
    name: 'Scrappy Startups',
    html: `<a href="https://scrappystartups.com/startup/agentivity" target="_blank" rel="noopener"><img src="https://scrappystartups.com/badge.svg?theme=blue" alt="Find us on Scrappy Startups" height="56" /></a>`,
  },
  {
    name: 'Sell With Boost',
    html: `<a href="https://sellwithboost.com" target="_blank" rel="noopener noreferrer">
  <img src="https://sellwithboost.com/badge/listing.svg" alt="Listed on Sell With boost" style="height: 40px; width: auto;" />
</a>`,
  },
  {
    name: 'OrbitList',
    html: `<a href="https://orbitlist.io/p/agentivity" target="_blank" title="orbitlist.io"><img src="https://orbitlist.io/badges/listed.svg" alt="Listed on orbitlist.io" height="54"></a>`,
  },
  {
    name: 'FeaturedLane',
    html: `<a href="https://www.featuredlane.com/tool/agentivity-ai-agent-platform-automations-teams?ref=badge" target="_blank" rel="noopener">
  <img src="https://www.featuredlane.com/badge/c239cd1d92834fb4fda6fac5-light.svg"
       alt="Agentivity on FeaturedLane"
       width="220" height="54" style="width:220px;height:54px" />
</a>`,
  },
  {
    name: 'SecondWing',
    html: `<a href="https://secondwing.io/products/agentivity?ref=secondwing_badge&amp;utm_source=secondwing&amp;utm_medium=badge&amp;utm_campaign=product_award" target="_blank" rel="noopener" data-sw-verify="032ef2a2fb021f7bb678fbe8620f723d">
  <img src="https://secondwing.io/badges/agentivity.svg?sw=032ef2a2fb021f7bb678fbe8620f723d"
       alt="Featured on SecondWing"
       width="215" height="54" loading="lazy" />
</a>`,
  },
  {
    name: 'Direct2App',
    html: `<a href="https://www.direct2app.com" target="_blank" rel="noopener">
  <img src="https://www.direct2app.com/featured-dark.svg" alt="Featured On Direct2App" style="height: 54px; width: auto;" />
</a>`,
  },
  // Batch 3 (2026-12-28, from Listings): each verbatim with its own image address. Held: Traffiklist (its page answers
  // only from 15 March) and JunkStartups (its badge shows a live vote count, 0 today).
  {
    name: 'findalternative.to',
    html: `<a href="https://findalternative.to/agentivity/about?utm_source=badge" title="Agentivity is listed on findalternative.to"><img src="https://findalternative.to/api/badge/01MAY3P6R05S9QHXJ806ZM0JZY.svg?theme=light&amp;variant=hero" alt="Agentivity is listed on findalternative.to" width="250" height="54" style="border:0" loading="lazy" /></a>`,
  },
  {
    name: 'AI for Developers',
    html: `<a href="https://aifordevelopers.org" target="_blank"><img src="https://aifordevelopers.org/assets/badge.svg" alt="Featured on AI for Developers" width="220" height="48"></a>`,
  },
  {
    name: 'ToolDirs',
    html: `<a href="https://tooldirs.com" target="_blank"><img src="https://tooldirs.com/badge/badge_dark.svg" alt="Featured on ToolDirs" width="200" height="54" /></a>`,
  },
  {
    name: 'AgentWork.Tools',
    html: `<a href="https://agentwork.tools" target="_blank"><img src="https://agentwork.tools/badge/badge_dark.svg" alt="Featured on AgentWork.Tools" width="200" height="54" /></a>`,
  },
  {
    name: 'Gets.Tools',
    html: `<a href="https://gets.tools" target="_blank"><img src="https://gets.tools/badge/badge_dark.svg" alt="Featured on Gets.Tools" width="200" height="54" /></a>`,
  },
  {
    name: 'AI Tool Trove',
    html: `<a href="https://www.aitooltrove.com" target="_blank"><img src="https://www.aitooltrove.com/badge/badge_dark.svg" alt="Featured on AI Tool Trove" width="200" height="54" /></a>`,
  },
  {
    name: 'Smol Rank',
    html: `<a href="https://smolrank.com/projects/agentivity?utm_source=badge" target="_blank" rel="noopener noreferrer"><img src="https://smolrank.com/smolrank/images/badges/featured-on-light.svg" alt="Featured on Smol Rank" style="height:44px;width:auto"/></a>`,
  },
  {
    name: 'Seailife',
    html: `<a href="https://seailife.com" target="_blank" rel="noopener" title="Featured on Seailife"><img src="https://seailife.com/images/badges/featured-light.svg" alt="Featured on Seailife" width="218" height="44" /></a>`,
  },
  {
    name: 'Share Fast',
    html: `<a href="https://sharefast.co/?ref=nnhzbvoeqdzk8m4h" target="_blank" rel="noopener noreferrer"><img src="https://sharefast.co/sharefast-featured-badge.svg" alt="Featured on Share Fast" width="220" height="68" /></a>`,
  },
  {
    name: 'IdeaProof',
    html: `<a href="https://ideaproof.io/score/agentivity-fc9103" rel="nofollow noopener" target="_blank"><img src="https://ideaproof.io/badge/agentivity-fc9103.svg" alt="Validated with IdeaProof" width="260" height="60"></a>`,
  },
  {
    name: 'AIGCLIST',
    html: `<a href="https://aigclist.com" target="_blank" rel="noopener"> <img src="https://aigclist.com/imgs/badge.svg" alt="Featured on AIGCLIST" width="240" height="56"></a>`,
  },
  {
    name: 'LaunchDodo',
    html: `<a href="https://launchdodo.com/p/agentivity?ref=badge" target="_blank" rel="noopener noreferrer"><img src="https://launchdodo.com/badge.php?slug=agentivity&theme=light" alt="Featured on LaunchDodo" width="250" height="54"></a>`,
  },
  {
    name: 'Makerlist',
    html: `<a href="https://makerlist.io/">Featured on Makerlist</a>`,
  },
  {
    name: 'AI Tool Center',
    html: `<a href="https://aitoolcenter.com/" title="AI Tool Center">AI Tool Center</a>`,
  },
  {
    name: 'Pikkai',
    html: `<a href="https://pikkai.com/" rel="nofollow">Pikkai</a>`,
  },
  {
    name: 'SiftFox',
    html: `<a href="https://siftfox.com/tool/agentivity" target="_blank"><img src="https://siftfox.com/badges/live-light.svg" alt="Live on SiftFox" width="168" height="56" /></a>`,
  },
  // Batch 4 (2026-12-28, from Listings): each verbatim with its own image address.
  {
    name: 'SaaSuji',
    html: `<a href="https://www.saasuji.com/product/agentivity?utm_source=badge&utm_medium=embed&utm_campaign=launch_badge&ref=badge" target="_blank" rel="noopener"><img src="https://www.saasuji.com/api/badge/agentivity?variant=launched&theme=light" alt="Agentivity: launched on saasuji" width="202" height="42" /></a>`,
  },
  {
    name: 'KittyLaunch',
    html: `<a href="https://kittylaunch.com/p/agentivity?utm_source=badge" target="_blank" rel="noopener">
  <img src="https://kittylaunch.com/api/public/badges/launch_badge.svg?style=pill&theme=light" width="296" alt="Agentivity, Verified by KittyLaunch" data-kittylaunch-badge="1" />
</a>`,
  },
  {
    name: 'Launchit',
    html: `<a href="https://www.launchit.site/launches/agentivity" target="_blank" rel="noopener">
  <img src="https://www.launchit.site/badges/launchit-light.svg" alt="Agentivity - Featured on Launchit" width="200" height="54" />
</a>`,
  },
  {
    name: 'AI Directory',
    html: `<a href="https://aidirectory.website/" title="Featured on AI Directory"><img src="https://aidirectory.website/assets/badge/featured-on-ai-directory.png" alt="Featured on AI Directory" width="200" height="67"></a>`,
  },
  {
    name: 'DeepLaunch',
    html: `<a href="https://deeplaunch.io" target="_blank"><img src="https://deeplaunch.io/badge/badge_light.svg" alt="Featured on DeepLaunch.io" width="200" height="54" /></a>`,
  },
  {
    name: 'FreeAI.run',
    html: `<a href="https://www.freeai.run" target="_blank" rel="noopener noreferrer"><img src="https://www.freeai.run/badge/badge_light.svg" alt="Featured on FreeAI" width="200" height="54" /></a>`,
  },
  {
    name: 'AIBestTop',
    html: `<a href="https://aibesttop.com" target="_blank"><img src="https://aibesttop.com/badge/badge_light.svg" alt="Featured on AIBestTop" width="200" height="54" /></a>`,
  },
  {
    name: 'AI Toolz Dir',
    html: `<a href="https://www.aitoolzdir.com" target="_blank"><img src="https://www.aitoolzdir.com/badges/listed-light.svg" alt="Listed on AI Toolz Dir" width="173" height="56" /></a>`,
  },
  {
    name: 'AITrustList',
    html: `<a href="https://aitrustlist.com" target="_blank" rel="noopener noreferrer">
  <img src="https://aitrustlist.com/badge-light.svg" alt="Featured on AITrustList" style="height: 54px; width: auto;" />
</a>`,
  },
  {
    name: 'AI Agents List',
    html: `<a href="https://www.aiagentslist.io/" target="_blank" rel="noopener">
  <img src="https://www.aiagentslist.io/badges/submitted.svg" alt="Submitted to AI Agents List" width="190" height="40" />
</a>`,
  },
  {
    name: 'minylist',
    html: `<a href="https://minylist.com" target="_blank" title="Featured on minylist"><img src="https://minylist.com/badge/featured.svg" alt="Featured on minylist" width="176" height="60" /></a>`,
  },
  {
    name: 'TopAITools4U',
    html: `<a data-topaitools4u-badge="verified-listing" href="https://www.topaitools4u.site" target="_blank" rel="noopener" aria-label="Listed on TopAITools4U" style="display:inline-flex;align-items:center;gap:10px;padding:10px 14px;border:1px solid #d9d9d9;border-radius:12px;background:#ffffff;color:#111111;font-family:Inter,Arial,sans-serif;text-decoration:none;">
  <img src="https://www.topaitools4u.site/logo.svg" alt="TopAITools4U" width="32" height="32" style="display:block;width:32px;height:32px;border-radius:9px;" />
  <span style="display:flex;flex-direction:column;line-height:1.15;">
    <span style="font-size:10px;letter-spacing:.08em;text-transform:uppercase;color:#6b7280;">Listed on</span>
    <span style="font-size:15px;font-weight:700;">TopAITools4U</span>
  </span>
</a>`,
  },
  {
    name: 'Bro Find AI',
    html: `<a href="https://brofindai.com/ai-agents/agentivity-de1b6d" target="_blank" rel="noopener"> <img src="https://brofindai.com/api/badge/agentivity-de1b6d.svg" alt="Agentivity on Bro Find AI" width="250" height="54" /> </a>`,
  },
  {
    name: 'AI Dreamhub',
    html: `<a href="https://aidreamhub.com" target="_blank" rel="noopener">
  <img src="https://aidreamhub.com/api/badge" alt="Featured on AI Dreamhub" width="200" height="54" />
</a>`,
  },
  {
    name: 'aifly.tools',
    html: `<a href="https://www.aifly.tools/">aifly.tools</a>`,
  },
  {
    name: 'AITroveX',
    html: `<a href="https://aitrovex.com/" target="_blank">
  <img src="https://aitrovex.com/badge-listed-light.svg" alt="Listed on AITroveX" style="height: 54px; width: auto;" />
</a>`,
  },
  {
    name: 'LaunchUpvote',
    html: `<a href="https://launchupvote.com" target="_blank"><img src="https://launchupvote.com/badge/agentivity" alt="Agentivity is featured on LaunchUpvote" width="220" height="54"></a>`,
  },
  // Batch of 2026-12-28 (6): each snippet exactly as the directory gives it, its image from their server. AgentWise is an
  // inline drawing, AI Agent Hub a text link.
  {
    name: 'IndieTools',
    html: `<a href="https://www.indietools.app/products/agentivity" target="_blank" rel="noopener">
  <img src="https://www.indietools.app/badges/listed-on-indietools-light.png" alt="Listed on IndieTools" width="176" height="56" />
</a>`,
  },
  {
    name: 'AgentWise',
    html: `<a href="https://agentwise.org/agent/agentivity" target="_blank" rel="noopener">
  <svg width="200" height="48" viewBox="0 0 200 48" fill="none" xmlns="http://www.w3.org/2000/svg">
    <rect width="200" height="48" rx="6" fill="#FFFFFF" stroke="#E5E7EB" stroke-width="1"/>
    <circle cx="28" cy="24" r="14" fill="#2563eb"/>
    <text x="28" y="29" font-family="Arial, sans-serif" font-size="14" font-weight="700" text-anchor="middle" fill="white">A</text>
    <text x="54" y="22" font-family="system-ui, sans-serif" font-size="11" font-weight="500" fill="#6B7280">Featured on</text>
    <text x="54" y="37" font-family="system-ui, sans-serif" font-size="14" font-weight="700" fill="#2563eb">AgentWise</text>
  </svg>
</a>`,
  },
  {
    name: 'PopWebTools',
    html: `<a href="https://www.popwebtools.com" target="_blank" rel="noopener noreferrer">
  <img src="https://www.popwebtools.com/images/featured-badge-light.png" alt="Featured on PopWebTools" width="240" height="86" style="display:block;border:0;" />
</a>`,
  },
  {
    name: 'AgentsSpot',
    html: `<a href="https://www.agentsspot.com" target="_blank" rel="noopener noreferrer">
  <img src="https://www.agentsspot.com/badges/featured-on-agentsspot.svg" alt="Featured on AgentsSpot" width="188" height="54" />
</a>`,
  },
  {
    name: 'AIBoom',
    html: `<a href="https://aiboom.tools" target="_blank"><img src="https://aiboom.tools/badge/badge_light.svg" alt="Featured on AIBoom.Tools" width="140" height="36" /></a>`,
  },
  {
    name: 'DanielLaunches',
    html: `<a href="https://daniellaunches.com" target="_blank">
  <img src="https://daniellaunches.com/badge-light.svg" alt="Featured on DanielLaunches" width="220" height="48" />
</a>`,
  },
  {
    name: 'TopFreeAITools',
    html: `<a href="https://topfreeaitools.com/ai/agentivity" target="_blank"><img src="https://ff65dcf08ebd5eb1c022b44dd88016ac.cdn.bubble.io/f1724746111294x515859147102912600/badge%20black.png?_gl=1*1w65k5q*_gcl_au*MTg3MzI0ODMyLjE3MjE2MjAzNjA.*_ga*NTIyODE4MzEyLjE3MDU5OTg0MTc.*_ga_BFPVR2DEE2*MTcyNDc0NTM2OS4yMjkuMS4xNzI0NzQ2ODQ2LjYuMC4w" style="width: 230px; height: 54px;" width="230" height="54" /></a>`,
  },
  {
    name: 'AI Agent Hub',
    html: `<a href="https://www.aiagentehub.com" title="AI Agent Hub - AI tools directory">AI Agent Hub</a>`,
  },
  {
    name: 'Tsukutta',
    html: `<a href="https://tsukutta.app/apps/0051291c-c3fc-484d-9492-dc7d0f4f1bbd"><img src="https://tsukutta.app/api/badge/0051291c-c3fc-484d-9492-dc7d0f4f1bbd?lang=en" alt="Featured on Tsukutta" width="210" height="40"></a>`,
  },
  // Batch of 2026-12-28 (7): each snippet exactly as the directory gives it, its image from their server. ToolSift and
  // FounderKit are text links; ToolAtrium gives its link as nofollow sponsored and keeps it.
  {
    name: 'DirArc',
    html: `<a href="https://www.dirarc.com/product/agentivity" target="_blank" rel="noopener noreferrer"> <img src="https://www.dirarc.com/badge/dirarc-recommend-light.svg" width="180" height="48" alt="Featured on DirArc" /> </a>`,
  },
  {
    name: 'ListMySaaS',
    html: `<div class="listmysaas-badge-embed" style="display:flex;flex-wrap:wrap;align-items:center;gap:0.75rem;max-width:100%;">
  <a href="https://listmysaas.xyz" target="_blank" rel="noopener">
    <img src="https://listmysaas.xyz/listmysaasbadgenormal.svg" alt="Featured on ListMySaaS" width="125" height="44" loading="lazy" decoding="async" />
  </a>
</div>`,
  },
  {
    name: 'TechLogHub',
    html: `<a href="https://techloghub.com/products/agentivity?utm_source=techloghub_badge&utm_medium=referral&utm_campaign=badge" target="_blank" rel="noopener"><img src="https://techloghub.com/badge-dark.svg" alt="Featured on TechLogHub" width="250" height="54" /></a>`,
  },
  {
    name: 'ToolAtrium',
    html: `<a href="https://toolatrium.com/" rel="nofollow sponsored noopener noreferrer" target="_blank">
  <img src="https://toolatrium.com/badges/listed-on-toolatrium-light.svg" alt="Listed on ToolAtrium" width="250" height="54" />
</a>`,
  },
  {
    name: 'ToolSift',
    html: `<a href="https://toolsift.net" target="_blank">aitoolhunt</a>`,
  },
  {
    name: 'AiHunt',
    html: `<a href="https://aihunt.app/products/agentivity?utm_source=Agentivity&utm_medium=embed" target="_blank" rel="noopener">
  <img src="https://aihunt.app/products/agentivity/embed-feature-image.svg"
       alt="Agentivity, The AI factory: build, run and govern your AI workforce. | AiHunt"
       width="250" height="54" style="width:250px;height:54px;" />
</a>`,
  },
  {
    name: 'Nukkadly',
    html: `<a href="https://nukkadly.com"><img src="https://nukkadly.com/live_on_nukkadly_white.png" alt="Live on Nukkadly" height="48" /></a>`,
  },
  {
    name: 'IndieShip',
    html: `<a href="https://indieship.app/products/agentivity" target="_blank"><img src="https://indieship.app/badges/agentivity.svg?theme=light" alt="Featured on IndieShip" width="260" height="54" /></a>`,
  },
  {
    name: 'FounderKit',
    html: `<a href="https://founderkit.com">Founderkit</a>`,
  },
  {
    name: 'Wayfindio',
    html: `<a href="https://wayfindio.com" target="_blank"><img src="https://wayfindio.com/badge/badge_dark.svg" alt="Featured on Wayfindio" width="200" height="54" /></a>`,
  },
  {
    name: 'HiProducty',
    html: `<a href="https://www.hiproducty.com?ref=badge" target="_blank" rel="noopener"> <img src="https://www.hiproducty.com/badge/hiproducty-recommend.svg" width="180" height="48" alt="Featured on Hiproducty" /> </a>`,
  },
  // Batch of 2026-12-29 (8): each snippet exactly as the directory gives it, its image from their server.
  {
    name: 'DirVibe',
    html: `<a href="https://www.dirvibe.com/product/agentivity" target="_blank" rel="noopener noreferrer"> <img src="https://www.dirvibe.com/badge/dirvibe-recommend-light.svg" width="180" height="48" alt="Featured on DirVibe" /> </a>`,
  },
  {
    name: 'Top AI Tools',
    html: `<a href="https://topaitools.net" target="_blank"><img src="https://topaitools.net/badge/badge_light.svg" alt="Featured on Top AI Tools" width="200" height="54" /></a>`,
  },
  {
    name: 'ShowMeBest',
    html: `<a href="https://showmebest.ai" target="_blank"><img src="https://showmebest.ai/badge/feature-badge-white.webp" alt="Featured on ShowMeBestAI" width="220" height="60"></a>`,
  },
  {
    name: 'FindYourAgent',
    html: `<a href="https://findyouragent.ai" target="_blank" style="text-decoration: none;">
  <img src="https://findyouragent.ai/embed-badge-gradient.svg" alt="FindYourAgent Logo" style="height: 10%; width: auto;" />
</a>`,
  },
  {
    name: 'AI Directory Live',
    html: `<a href="https://aidirectory.live" target="_blank" rel="noopener">Featured on AI Directory Live</a>`,
  },
  {
    name: 'Shipfound',
    html: `<a href="https://www.shipfound.co/startups/agentivity-io" target="_blank" rel="noopener"><img src="https://www.shipfound.co/badge/featured-light.svg" alt="Featured on Shipfound" width="190" height="45" /></a>`,
  },
  {
    // Their image answers 404 until they see the badge here: hidden until Listings says it answers.
    name: 'ToolTrove',
    hidden: true,
    html: `<a href="https://tooltrove.net/agentivity?utm_source=badge&amp;utm_medium=referral" target="_blank" rel="noopener">
  <img src="https://tooltrove.net/badge/agentivity.svg?t=2911d13f4fc9d7ff3a83f7dce5004d44db21cce8&amp;style=pill&amp;theme=light" alt="Agentivity is verified on ToolTrove" width="184" height="34" loading="lazy">
</a>`,
  },
  {
    name: 'Founder.best',
    html: `<a href="https://www.founder.best/products/agentivity?ref=founderbest&utm_source=founder.best&utm_medium=referral" target="_blank" rel="noopener noreferrer"><img src="https://www.founder.best/api/badge/agentivity/light" alt="Agentivity - Featured on Founder.best" width="250" height="54" loading="lazy" decoding="async" /></a>`,
  },
  {
    name: 'Solo Launches',
    html: `<a href="https://sololaunches.com" target="_blank"><img src="https://sololaunches.com/api/badges/support?theme=light&v=2" alt="Featured on Solo Launches" width="250" height="54" /></a>`,
  },
  {
    name: 'AIDirs',
    html: `<a href="https://aidirs.org/item/agentivity" target="_blank" rel="noopener noreferrer"><img src="https://aidirs.org/badges/badge-listed-dark.svg" alt="Listed on AIDirs" /></a>`,
  },
  {
    name: 'ToolsAIApp',
    html: `<a href="https://toolsaiapp.com/" title="Featured on ToolsAIApp — AI tools directory"><img src="https://toolsaiapp.com/wp-content/themes/toolsaiapp/assets/images/badge-featured-on.svg" alt="Featured on ToolsAIApp" width="200" height="52" loading="lazy" /></a>`,
  },
  {
    name: 'AI Tool Finder',
    html: `<a href="https://aitoolfinder.org/" target="_blank" rel="noopener"><img src="https://aitoolfinder.org/assets/brand/featured-on-aitoolfinder-light.svg" alt="Featured on AI Tool Finder" width="210" height="54" /></a>`,
  },
  {
    name: 'PoweredbyAI',
    html: `<a href="https://poweredbyai.app?ref=embed&utm_source=badge&utm_medium=embed&utm_campaign=agentivity" target="_blank"><img style="width: 250px;" width="250" src="/media/badges/poweredbyai.gif" alt="Featured on Poweredbyai.app"/></a>`,
  },
  {
    name: 'Nav4AI',
    html: `<a href="https://nav4ai.com/" target="_blank">
	<img src="/media/badges/nav4ai.svg" alt="Featured on nav4ai" style="width: 160px; height: 40px; object-fit: contain;" />
</a>`,
  },
  {
    name: 'Indish Marketer',
    html: `<a href="https://www.indishmarketer.com/tools/ai-agents/agentivity" target="_blank" rel="noopener"><img src="/media/badges/indish-marketer.svg" alt="Agentivity is listed on Indish Marketer" width="212" height="56" /></a>`,
  },
  {
    name: 'ZoraHunt',
    html: `<a href="https://www.zorahunt.com/products/agentivity/?utm_source=badge&utm_medium=embed&utm_campaign=agentivity" target="_blank" rel="noopener"><img src="/media/badges/zorahunt.svg" alt="Agentivity on ZoraHunt" width="220" height="54" /></a>`,
  },
  {
    name: 'ToolsClaw',
    html: `<a href="https://toolsclaw.com" target="_blank" rel="noopener noreferrer"><img src="/media/badges/toolsclaw.svg" alt="Featured on ToolsClaw" width="200" height="60" /></a>`,
  },
  {
    name: 'AI Explorer',
    html: `<a href="https://ai-explorer.io/en" target="_blank" rel="nofollow noopener"><img src="/media/badges/ai-explorer.svg" alt="AI Explorer" width="200" height="54"></a>`,
  },
  {
    name: 'Xinquji',
    html: `<a href="https://xinquji.com" target="_blank" rel="noopener noreferrer"><img src="/media/badges/xinquji.svg" alt="Featured on Xinquji.com" width="200" height="54" /></a>`,
  },
  {
    name: 'Zeniteq',
    html: `<a href="https://www.zeniteq.com/tools" target="_blank" rel="noopener"><img src="/media/badges/zeniteq.svg" alt="Featured on Zeniteq" width="200" height="50" /></a>`,
  },
  {
    name: 'Outvote',
    html: `<a href="https://outvote.lol/p/agentivity-io?ref=badge"><img src="/media/badges/outvote.svg" alt="Discover us on Outvote" width="190" height="48" /></a>`,
  },
  {
    name: 'MiFar',
    html: `<a href="https://mifar.net/?utm_source=badge" target="_blank" rel="noopener"><img src="/media/badges/mifar.svg" alt="Featured on MiFar" width="172" height="40" /></a>`,
  },
  {
    name: 'ScrollLaunch',
    html: `<a href="https://www.scrolllaunch.com/products/agentivity?ref=badge" target="_blank" rel="noopener">
  <img src="/media/badges/scrolllaunch.svg" alt="Featured on ScrollLaunch" width="188" height="48" loading="lazy" />
</a>`,
  },
  {
    name: 'CodeHype',
    html: `<a href="https://www.codehype.ai/product/agentivity?utm_source=codehype_badge" target="_blank" rel="noopener noreferrer">
  <img src="/media/badges/codehype.svg" alt="Featured on CodeHype" width="180" height="65" loading="lazy" decoding="async" style="display:inline-block;border:0;width:100%;max-width:180px;height:auto;max-height:65px;" />
</a>`,
  },
  {
    name: 'MegaLaunch',
    html: `<a href="https://megalaun.ch/" target="_blank" rel="noopener"><img src="/media/badges/megalaunch.svg" alt="Featured on MegaLaunch" width="220" height="64" /></a>`,
  },
  {
    name: 'JustHunt',
    html: `<a href="https://justhunt.co/startups/agentivity" target="_blank" rel="noopener">Featured on JustHunt</a>`,
  },
  {
    name: 'Toolbit',
    // Their own image: they check the badge, not only the link (2026-12-31).
    html: `<a href="https://www.toolbit.ai/ai-tool/agentivity-io?ref=embed" target="_blank" style="cursor: pointer;" data-tb-secret="06fe5d0d7b4debfa7a0dc00878a02a37e7f7b72be0311832"><img src="https://cdn.toolbit.ai/external-share-img/light-featured.svg" alt="Featured on Toolbit.ai - Agentivity" style="display:block;width:250px;height:76px" width="250" height="76"></a>`,
  },
  {
    name: 'ToolFame',
    // Their own image: they check the badge, not only the link (2026-12-31).
    html: `<a href="https://toolfame.com/" target="_blank" rel="noopener noreferrer">
<img src="https://toolfame.com/badge-light.svg" alt="Featured on toolfame.com" style="height: 54px; width: auto;" />
</a>`,
  },
  {
    name: 'SaaSFame',
    // Their own image: they check the badge, not only the link (2026-12-31).
    html: `<a href="https://saasfame.com/" target="_blank" rel="noopener noreferrer">
<img src="https://saasfame.com/badge-light.svg" alt="Featured on saasfame.com" style="height: 54px; width: auto;" />
</a>`,
  },
  {
    name: 'Toolfio',
    html: `<a href="https://toolfio.com/item/agentivity" target="_blank" rel="noopener"><img src="https://toolfio.com/toolfio-light-badge.png" alt="Featured on Toolfio" width="200" height="54" /></a>`,
  },
  {
    name: 'Awesome Tools',
    html: `<a href="https://awesome.tools/apps/agentivity" target="_blank" rel="noopener"><img src="/media/badges/awesome-tools.svg" alt="Agentivity on Awesome Tools" width="230" height="54" /></a>`,
  },
  {
    name: 'Softgin',
    html: `<a target="_blank" href="https://softgin.com">
  <img src="https://softgin.com/badge-listed-light.svg" alt="Softgin" height="40" />
</a>`,
  },
  {
    name: 'ProductFame',
    html: `<a href="https://productfame.com/" target="_blank" rel="noopener noreferrer">
  <img src="https://productfame.com/badges/featured-light.svg" alt="Featured on ProductFame" width="245" height="54" />
</a>`,
  },
  {
    name: 'PickApps',
    html: `<a href="https://pickapps.org/" rel="nofollow"><img src="https://pickapps.org/wa04/pickapps-pk-badge.7b606cffaf.svg" width="158" height="46" alt="PickApps"></a>`,
  },
  {
    name: 'OnlinesTool',
    html: `<a href="https://onlinestool.com" target="_blank" rel="noopener">OnlinesTool</a>`,
  },
  {
    name: 'SaaSGrow.ai',
    html: `<a href="https://saasgrow.ai/tools/agentivity" target="_blank" rel="noopener">
  <img src="/media/badges/saasgrow.svg" alt="Agentivity is featured on saasgrow.ai" width="200" height="54" />
</a>`,
  },
  {
    name: 'Stackboo',
    html: `<a href="https://stackboo.com/tools/agentivity" target="_blank" rel="noopener"><img src="/media/badges/stackboo.svg" alt="Featured on Stackboo" height="46" /></a>`,
  },
  {
    name: 'LaunchFill',
    html: `<a href="https://launchfill.com/?ref=badge" target="_blank"><img src="/media/badges/launchfill.svg" alt="Featured on LaunchFill" width="220" height="54" /></a>`,
  },
  {
    name: 'LaunchDir',
    html: `<a href="https://launchdir.com/launches/agentivity/?utm_source=badge&utm_medium=referral" target="_blank" rel="noopener">
  <img src="/media/badges/launchdir.svg" alt="Agentivity — Featured on LaunchDir" width="250" height="54" />
</a>`,
  },
  {
    name: 'AINavDir',
    html: `<a href="https://www.ainavdir.com/" target="_blank" rel="noopener"><img src="/media/badges/ainavdir.svg" alt="Listed on AINavDir" width="252" height="64" /></a>`,
  },
  {
    name: 'Looking For Tools',
    html: `<a href="https://lookingfortools.com/projects/agentivity?utm_source=badge" target="_blank" rel="noopener noreferrer">
  <img src="https://lookingfortools.com/lookingfortools/images/badges/featured-on-light.svg" alt="Featured on Looking For Tools" style="height:44px;width:auto"/>
</a>`,
  },
  {
    name: 'Find Top Tools',
    html: `<a href="https://findtop.tools/projects/agentivity?utm_source=badge" target="_blank" rel="noopener noreferrer">
  <img src="https://findtop.tools/findtoptools/images/badges/featured-on-light.svg" alt="Featured on Find Top Tools" style="height:44px;width:auto"/>
</a>`,
  },
  {
    name: "There's A Tool For",
    html: `<a href="https://theresatoolfor.com/projects/agentivity?utm_source=badge" target="_blank" rel="noopener noreferrer">
  <img src="https://theresatoolfor.com/theresatoolfor/images/badges/featured-on-light.svg" alt="Featured on There's A Tool For" style="height:44px;width:auto"/>
</a>`,
  },
  {
    name: 'RealRank',
    html: `<a href="https://www.realrank.lol/listed/agentivity.io" target="_blank" rel="noopener">Listed on RealRank →</a>`,
  },
  {
    name: 'ThisTools',
    html: `<a href="https://thistools.app" target="_blank" rel="noopener" title="Listed on ThisTools">Listed on ThisTools</a>`,
  },
  // 2026-12-31: exactly as the directory gives it, its checker looks for this code.
  {
    name: 'RocketsYou',
    html: `<a href="https://rocketsyou.com/tool/agentivity" target="_blank" title="Ranked on RocketsYou">
  <img src="https://rocketsyou.com/badge/ranked-light.svg" alt="Ranked on RocketsYou" width="194" height="56" />
</a>`,
  },
];
