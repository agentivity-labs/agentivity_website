/* agentivity-process-canvas.js  (v4, 05/12/2026)
 * Draws a business process from a JSON description, in the agentivity.io look. A symbolic, friendlier BPMN:
 *  - the big stages as a chevron strip on top: what exists, who takes part, which systems, and where you are;
 *  - one swimlane per department; on the corner of each step, the photo of the person who does it, or Agentivity's
 *    logo when Agentivity does it (people decide in the Agentivity Desk); people outside the company in a dashed lane;
 *  - the company's systems under the lanes, as logo tiles under the step that uses them (up: reads, down: writes);
 *  - "Play": the process runs, calmly. A token travels from step to step, each step lights up, the view follows.
 * Navigation: the canvas scrolls sideways (drag, trackpad, scrollbar); stage chevrons jump; "Whole process" shows all.
 * No dependency. Usage: AgentivityProcess.render(element, data, { base: '' }) -> { go, overview, show, play, pause }
 * Data: see README.md.
 */
(function (global) {
  'use strict';

  const G = { PAD: 78, COL_TASK: 210, COL_GATE: 96, COL_END: 140, TASK_W: 178, TASK_H: 64, GATE: 46, EVENT: 36,
              PHASE_H: 48, ROW: 96, TILE_W: 190, TILE_H: 40, TILE_GAP: 8, SYS_PAD: 20, R: 12, GUTTER: 178 };

  const ICONS = {
    mail: '<rect x="3" y="5" width="18" height="14" rx="2"/><path d="M3 7l9 6 9-6"/>',
    clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
    check: '<path d="M5 12.5l4.5 4.5L19 7.5"/>',
    desk: '<path d="M3 13h5l1.5 3h5L16 13h5"/><path d="M5.5 5h13L21 13v6H3v-6z"/>',
    up: '<path d="M12 19V5M6 11l6-6 6 6"/>', down: '<path d="M12 5v14M6 13l6 6 6-6"/>',
    left: '<path d="M15 6l-6 6 6 6"/>', right: '<path d="M9 6l6 6-6 6"/>', close: '<path d="M6 6l12 12M18 6L6 18"/>',
    all: '<rect x="3" y="6" width="18" height="12" rx="2"/><path d="M8 6v12M13 6v12"/>',
    play: '<path d="M8 5l11 7-11 7z" fill="currentColor"/>', pause: '<path d="M8 5v14M16 5v14"/>',
    again: '<path d="M4 12a8 8 0 1 0 2.4-5.7"/><path d="M4 4v4h4"/>'
  };
  const icon = (k) => `<svg class="apc-i" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${ICONS[k]}</svg>`;
  // every word the library writes itself; pass { labels: {...} } to translate (e.g. the French page)
  const LABELS = {
    play: 'Play the process', pause: 'Pause', resume: 'Resume', again: 'Play again', whole: 'Whole process',
    hint: 'Drag or scroll sideways. Click any step.', left: 'Scroll left', right: 'Scroll right', stage: 'Stage',
    desk: 'Desk', inDesk: 'in the Desk', together: 'together, in the Desk', and: 'and', agentivity: 'Agentivity',
    decision: 'A decision', outcome: 'Outcome', step: 'Step', of: 'of', steps: 'steps', prev: 'Previous step',
    next: 'Next step', close: 'Close', start: 'Starts with a message', wait: 'Time passes', message: 'A message',
    systems: 'Your systems', systemsSub: 'Where Agentivity reads and writes', dockHint: 'Click one to see where it is used.',
    reads: 'reads', writes: 'writes', input: 'In', output: 'Out', sameTime: 'At the same time:',
    empty: 'Press <b>Play the process</b> to watch it run, or click any step to read what happens, who does it and in which system.',
    legendPerson: 'A person decides, in the Agentivity Desk', legendAgent: 'Agentivity does the work between',
    legendOutside: 'Someone outside the company', legendDecision: 'A decision', legendApps: 'Agentivity reads or writes in your system'
  };
  const HEX = 'polygon(50% 0,100% 25%,100% 75%,50% 100%,0 75%,0 25%)';

  const CSS = `
.apc{--navy:#152844;--ink:#101A2E;--ink-2:#36415C;--ink-3:#4E5A75;--line:#E2E6EE;--line-2:#D5DAE5;--mist:#F1F3F8;
--yellow:#FFC83D;--yellow-soft:#FFF4D1;--white:#fff;
--sans:'Hanken Grotesk','Helvetica Neue',Helvetica,Arial,sans-serif;--serif:'Instrument Serif',Georgia,serif;
display:flex;flex-direction:column;gap:12px;font-family:var(--sans);color:var(--ink)}
.apc *{box-sizing:border-box}
.apc-i{width:1em;height:1em;flex:none}
/* the person tag: a white hexagon ringed in the person's colour, their letter inside (as in the hero film) */
.apc-hex{position:relative;display:inline-grid;place-items:center;flex:none;width:var(--s,34px);height:calc(var(--s,34px) * 1.12);
filter:drop-shadow(0 0 5px color-mix(in srgb,var(--c) 45%,transparent))}
.apc-hex::before{content:"";position:absolute;inset:0;background:var(--c);clip-path:${HEX}}
.apc-hex::after{content:"";position:absolute;inset:calc(var(--s,34px) * .09);background:#fff;clip-path:${HEX}}
.apc-hex b{position:relative;z-index:1;font:700 calc(var(--s,34px) * .46)/1 var(--sans);color:var(--c)}
.apc-hex.apc-ag{--c:#152844;filter:none}.apc-hex.apc-ag::after{background:#152844}
.apc-hex.apc-ag img{position:relative;z-index:1;width:56%;height:56%}
.apc-hex.apc-out{filter:none}
/* a person's photo, or Agentivity's logo, on the corner of a step */
.apc-ph{position:relative;display:inline-block;flex:none;width:var(--s,34px);height:var(--s,34px);border-radius:50%;overflow:hidden;
background:#E9EDF4;border:2.5px solid #fff;box-shadow:0 2px 6px rgba(21,40,68,.25)}
.apc-ph img{width:100%;height:100%;object-fit:cover;display:block}
.apc-ph.apc-ag{background:var(--navy);padding:calc(var(--s,34px) * .2)}.apc-ph.apc-ag img{object-fit:contain}
.apc-ph.apc-out{border-style:dashed;border-color:var(--ink-3)}
/* stage strip */
.apc-stages{display:flex;margin:0;padding:0;list-style:none;filter:drop-shadow(0 4px 12px rgba(21,40,68,.08))}
.apc-stage{flex:1 1 0;min-width:0}
.apc-stage button{all:unset;box-sizing:border-box;cursor:pointer;display:flex;flex-direction:column;gap:6px;width:calc(100% + 12px);height:100%;
padding:12px 26px 12px 32px;background:var(--white);color:var(--ink);clip-path:polygon(0 0,calc(100% - 18px) 0,100% 50%,calc(100% - 18px) 100%,0 100%,18px 50%)}
.apc-stage:first-child button{clip-path:polygon(0 0,calc(100% - 18px) 0,100% 50%,calc(100% - 18px) 100%,0 100%);padding-left:18px;border-radius:14px 0 0 14px}
.apc-stage:last-child button{width:100%;clip-path:polygon(0 0,100% 0,100% 100%,0 100%,18px 50%);border-radius:0 14px 14px 0}
.apc-stage button:hover{background:var(--yellow-soft)}
.apc-stage button:focus-visible{outline:3px solid var(--yellow);outline-offset:-3px}
.apc-sn{display:flex;align-items:center;gap:8px;font:700 11.5px var(--sans);letter-spacing:.08em;text-transform:uppercase;color:var(--ink-3)}
.apc-sn i{font-style:normal;display:inline-grid;place-items:center;width:22px;height:22px;border-radius:50%;background:var(--mist);color:var(--ink);font-size:12px;letter-spacing:0}
.apc-stage b{font:400 21px/1.05 var(--serif);white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.apc-sw{display:flex;align-items:center;gap:3px;min-height:26px;flex-wrap:wrap}
.apc-sw .apc-hex{--s:21px;filter:none}.apc-sw .apc-ph{--s:24px;border-width:1.5px;margin-right:-5px}.apc-sw .apc-ph.apc-ag{margin-right:2px}.apc-sw img.apc-lg{width:17px;height:17px;margin-left:3px}
.apc-stage[aria-current="step"] button{background:var(--navy);color:#fff}
.apc-stage[aria-current="step"] .apc-sn{color:#C9D2E6}.apc-stage[aria-current="step"] .apc-sn i{background:var(--yellow);color:var(--ink)}
.apc-stage[aria-current="step"] img.apc-lg{background:#fff;border-radius:4px;padding:1px}
.apc-track{position:relative;height:6px;border-radius:3px;background:var(--line);margin:-4px 6px 0}
.apc-track span{position:absolute;top:0;bottom:0;border-radius:3px;background:var(--yellow)}
/* tools */
.apc-tools{display:flex;flex-wrap:wrap;gap:8px;align-items:center;justify-content:space-between}
.apc-grp{display:flex;gap:8px;flex-wrap:wrap;align-items:center}
.apc-btn{display:inline-flex;align-items:center;gap:8px;min-height:38px;padding:0 15px;border-radius:999px;border:1.5px solid var(--line-2);
background:var(--white);font:600 14px var(--sans);color:var(--ink);cursor:pointer}
.apc-btn:hover{border-color:var(--ink)}.apc-btn:focus-visible{outline:3px solid var(--yellow);outline-offset:2px}
.apc-btn:disabled{opacity:.4;cursor:default}
.apc-btn[aria-pressed="true"]{background:var(--navy);border-color:var(--navy);color:#fff}
.apc-btn.apc-main{background:var(--yellow);border-color:var(--yellow);color:var(--ink)}
.apc-btn.apc-icon{width:38px;padding:0;justify-content:center}
.apc-hint{font-size:13.5px;color:var(--ink-3)}
/* frame */
.apc-frame{position:relative;display:flex;border:1px solid var(--line-2);border-radius:22px;overflow:hidden;background:var(--white)}
.apc-gutter{position:relative;flex:none;width:${G.GUTTER}px;border-right:1px solid var(--line);background:var(--white);z-index:2}
.apc-lab{position:absolute;left:0;right:0;display:flex;align-items:center;gap:10px;padding:0 12px;overflow:hidden;border-bottom:1px solid var(--line)}
.apc-lab{flex-direction:row;flex-wrap:wrap;align-items:center;align-content:center;justify-content:flex-start;gap:4px 9px}
.apc-lab .apc-tx{flex:1 0 92px}
.apc-lab .apc-faces{order:-1;flex:none}
.apc-lab .apc-tx{min-width:0;display:flex;flex-direction:column}
.apc-lab .apc-faces{display:flex;align-items:center;padding-left:8px}
.apc-more{display:inline-grid;place-items:center;width:30px;height:30px;margin-left:-8px;border-radius:50%;background:var(--mist);border:2.5px solid #fff;font:700 11px var(--sans);color:var(--ink-2)}.apc-lab .apc-faces .apc-ph{--s:30px;margin-left:-8px}
.apc-lab b{font-size:15px;line-height:1.15}.apc-lab small{font-size:12px;line-height:1.25;color:var(--ink-3)}
.apc-lab.apc-sys{flex-direction:column;align-items:flex-start;justify-content:center;gap:6px;border:0}
.apc-lab .apc-logos{display:grid;grid-template-columns:repeat(4,22px);gap:5px}.apc-lab .apc-logos img{width:22px;height:22px}
.apc-lab.apc-sys{flex-wrap:nowrap}
.apc-scroll{position:relative;flex:1;min-width:0;overflow-x:auto;overflow-y:hidden;cursor:grab;scrollbar-width:thin;background:var(--white);overscroll-behavior-x:contain}
.apc-scroll.is-drag{cursor:grabbing;user-select:none}
.apc-sizer{position:relative}
.apc-world{position:absolute;left:0;top:0;transform-origin:0 0}
.apc-world>svg{position:absolute;left:0;top:0;overflow:visible;pointer-events:none}
.apc-band{position:absolute;left:0;border-bottom:1px solid var(--line)}
.apc-band.apc-dept.apc-alt{background:#F7F9FC}
.apc-band.apc-outside{background:repeating-linear-gradient(135deg,#fff 0 10px,#F7F8FB 10px 20px)}
.apc-band.apc-agents{background:#EEF2F8}
.apc-band.apc-systems{background-color:var(--mist);background-image:radial-gradient(var(--line-2) 1px,transparent 1px);background-size:22px 22px;border:0}
.apc-phase{position:absolute;top:0;display:flex;align-items:center;gap:10px;padding:0 14px;height:${G.PHASE_H}px;font:400 23px/1 var(--serif);color:var(--ink);white-space:nowrap}
.apc-phase i{font:700 12px var(--sans);font-style:normal;display:inline-grid;place-items:center;width:24px;height:24px;border-radius:50%;background:var(--navy);color:#fff}
.apc-sep{position:absolute;top:8px;width:0;border-left:1.5px dashed #C3CBDA}
/* steps */
.apc-node{position:absolute;transition:opacity .5s,box-shadow .4s,transform .4s,background-color .4s}
.apc-node.apc-task{display:flex;flex-direction:column;justify-content:center;padding:18px 12px 8px;border-radius:12px;cursor:pointer}
.apc-node.apc-task>.apc-ph{position:absolute;top:-17px;left:10px;--s:36px}
.apc-duo{display:inline-flex;flex:none}.apc-duo .apc-ph+.apc-ph{margin-left:-12px}
.apc-node.apc-task>.apc-duo{position:absolute;top:-17px;left:10px}.apc-node.apc-task>.apc-duo .apc-ph{--s:36px}
.apc-node.apc-two .apc-who{left:76px}
.apc-node.apc-gate.apc-and b{font-size:24px;font-weight:600}
.apc-node.apc-task .apc-who{position:absolute;top:3px;left:52px;right:8px;font:700 10px var(--sans);letter-spacing:.06em;text-transform:uppercase;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.apc-node.apc-person .apc-who{color:#7A5000}.apc-node.apc-agent .apc-who{color:#AFC0DE}.apc-node.apc-outside .apc-who{color:var(--ink-3)}
.apc-node .apc-t{font-size:13.5px;line-height:1.22;font-weight:600}
.apc-node.apc-person{background:#fff;border:1.5px solid var(--line-2);border-left:5px solid var(--yellow);box-shadow:0 5px 14px rgba(21,40,68,.08)}
.apc-node.apc-person .apc-desk{position:absolute;right:6px;bottom:-9px;display:inline-flex;align-items:center;gap:3px;font:700 10px var(--sans);
color:#7A5000;background:var(--yellow-soft);border:1px solid #F3DC9A;padding:1px 6px;border-radius:999px}
.apc-chips{position:absolute;right:8px;bottom:-11px;display:flex;gap:3px}
.apc-chips img{width:22px;height:22px;padding:2px;background:#fff;border-radius:6px;box-shadow:0 1px 4px rgba(21,40,68,.25)}
.apc-lanelogo{width:30px;height:30px;flex:none;order:-2}
.apc-node.apc-agent{background:var(--navy);color:#fff;box-shadow:0 5px 14px rgba(21,40,68,.22)}
.apc-node.apc-outside{background:#fff;border:1.5px dashed var(--ink-3)}
.apc-node.apc-gate{display:grid;place-items:center;cursor:pointer}
.apc-node.apc-gate::before{content:"";position:absolute;inset:0;background:var(--yellow);clip-path:polygon(50% 0,100% 50%,50% 100%,0 50%)}
.apc-node.apc-gate b{position:relative;font:700 17px var(--sans)}
.apc-node.apc-gate span{position:absolute;bottom:100%;left:50%;transform:translateX(-50%);margin-bottom:2px;white-space:nowrap;font-size:12.5px;font-weight:700}
.apc-node.apc-end{display:grid;place-items:center;border-radius:50%;border:4px solid var(--ink);background:#fff;cursor:pointer}
.apc-node.apc-end.apc-goal{background:var(--yellow)}
.apc-node.apc-end .apc-i{font-size:16px}
.apc-node.apc-gate.apc-qbelow span{bottom:auto;top:100%;margin:3px 0 0}
.apc-node.apc-gate.apc-qleft span{left:auto;right:58%;transform:none;text-align:right}
.apc-node.apc-end.apc-lside span{top:50%;left:100%;transform:translateY(-50%);margin:0 0 0 8px;width:110px;text-align:left}
.apc-node.apc-end span{position:absolute;top:100%;left:50%;transform:translateX(-50%);margin-top:3px;width:130px;text-align:center;font-size:12.5px;font-weight:600;line-height:1.2}
.apc-num{position:absolute;right:-7px;top:-9px;min-width:20px;height:20px;padding:0 5px;border-radius:10px;background:#fff;border:1.5px solid var(--line-2);
font:700 11px/17px var(--sans);text-align:center;color:var(--ink-3)}
.apc-node.apc-gate .apc-num,.apc-node.apc-end .apc-num{display:none}
.apc-start{position:absolute;display:grid;place-items:center;width:${G.EVENT}px;height:${G.EVENT}px;border-radius:50%;border:2px solid var(--ink);background:#fff;font-size:16px}
.apc-badge{position:absolute;display:grid;place-items:center;width:28px;height:28px;border-radius:50%;background:#fff;border:1.5px solid var(--ink-3);color:var(--ink-3);
font-size:14px;transform:translate(-50%,-50%);transition:opacity .4s}
.apc-elabel{position:absolute;font:700 11px var(--sans);color:var(--ink-2);background:#fff;border:1px solid var(--line-2);padding:0 6px;border-radius:999px;transition:opacity .4s}
.apc-tile{position:absolute;display:flex;align-items:center;gap:8px;height:${G.TILE_H}px;padding:0 10px 0 7px;border-radius:10px;background:#fff;
border:1.5px solid var(--line-2);font:600 12px/1.15 var(--sans);color:var(--ink-2);transition:opacity .5s,border-color .4s,box-shadow .4s}
.apc-tile img{width:22px;height:22px;flex:none}.apc-tile .apc-i{font-size:13px;color:var(--navy)}
.apc-tile span{flex:1;min-width:0}
/* the apps: tiles in the canvas, the dock under it, the packets that travel between Agentivity and an app */
.apc-tile{box-shadow:0 3px 10px rgba(21,40,68,.08)}
.apc-tile img{width:26px!important;height:26px!important}
.apc-tile .apc-ok{display:none;place-items:center;width:18px;height:18px;border-radius:50%;background:#22A06B;color:#fff;font-size:11px;flex:none}
.apc-tile.apc-ok-on .apc-ok{display:grid}.apc-tile.apc-ok-on>.apc-i{display:none}
.apc-tile.apc-ping::after{content:"";position:absolute;inset:-3px;border-radius:12px;border:3px solid var(--yellow);animation:apc-ping 1s ease-out forwards;pointer-events:none}
@keyframes apc-ping{from{opacity:1;transform:scale(1)}to{opacity:0;transform:scale(1.22)}}
.apc-pkt{position:absolute;width:44px;height:44px;margin:-22px 0 0 -22px;border-radius:50%;background:#fff;border:2.5px solid var(--yellow);
box-shadow:0 0 14px 5px rgba(255,200,61,.55);display:none;place-items:center;z-index:6;pointer-events:none}
.apc-pkt img{width:26px;height:26px}
.apc-pkt.apc-vis{display:grid}
.apc-dockh{display:flex;align-items:baseline;gap:10px;margin:4px 2px -4px;font:700 11.5px var(--sans);letter-spacing:.08em;text-transform:uppercase;color:var(--ink-3)}
.apc-dockh span{font:400 13px var(--sans);letter-spacing:0;text-transform:none}
.apc-dock{display:grid;grid-template-columns:repeat(auto-fit,minmax(170px,1fr));gap:10px;padding-top:14px}
.apc-app{all:unset;box-sizing:border-box;position:relative;display:flex;align-items:center;gap:11px;padding:11px 13px;border:1.5px solid var(--line-2);border-radius:16px;
background:#fff;cursor:pointer;transition:transform .35s,box-shadow .35s,border-color .35s}
.apc-app:hover{border-color:var(--ink)}.apc-app:focus-visible{outline:3px solid var(--yellow);outline-offset:2px}
.apc-app>img{width:38px;height:38px;flex:none}
.apc-app b{display:block;font-size:14.5px;line-height:1.15}.apc-app small{display:block;font-size:12px;line-height:1.25;color:var(--ink-3)}
.apc-cnt{position:absolute;top:-9px;right:-7px;min-width:24px;height:24px;padding:0 6px;border-radius:12px;background:var(--navy);color:#fff;font:700 11.5px/24px var(--sans);text-align:center;display:none}
.apc-app.apc-has .apc-cnt{display:block}
.apc-app .apc-say{position:absolute;left:50%;bottom:calc(100% + 8px);transform:translateX(-50%);background:var(--navy);color:#fff;font:600 12.5px var(--sans);
padding:5px 11px;border-radius:999px;white-space:nowrap;opacity:0;transition:opacity .3s;pointer-events:none;z-index:3}
.apc-app.apc-now{border-color:var(--yellow);box-shadow:0 0 0 5px rgba(255,200,61,.35),0 14px 28px rgba(21,40,68,.18);transform:translateY(-5px)}
.apc-app.apc-now .apc-say{opacity:1}
.apc-app[aria-pressed="true"]{border-color:var(--navy);box-shadow:inset 0 0 0 1.5px var(--navy)}
.apc-cap .apc-big{display:flex;align-items:center;gap:10px;margin-top:8px;font-weight:700;font-size:15px}.apc-cap .apc-big img{width:30px;height:30px}
/* focus */
.apc.is-focus .apc-node,.apc.is-focus .apc-tile,.apc.is-focus .apc-badge,.apc.is-focus .apc-elabel{opacity:.25}
.apc.is-focus .apc-node.apc-on,.apc.is-focus .apc-tile.apc-on,.apc.is-focus .apc-node.apc-near{opacity:1}
.apc-node.apc-on{box-shadow:0 0 0 4px var(--yellow),0 10px 24px rgba(21,40,68,.2)}
.apc-node.apc-gate.apc-on,.apc-node.apc-end.apc-on{box-shadow:none;transform:scale(1.18)}
.apc.is-focus svg path.apc-e{opacity:.12}.apc.is-focus svg path.apc-e.apc-on{opacity:1}
/* the process running */
.apc.is-run .apc-node,.apc.is-run .apc-tile,.apc.is-run .apc-badge,.apc.is-run .apc-elabel{opacity:.32}
.apc.is-run svg path.apc-e{opacity:.25}
.apc.is-run .apc-node.apc-done,.apc.is-run .apc-tile.apc-done,.apc.is-run .apc-node.apc-now,.apc.is-run .apc-tile.apc-now{opacity:1}
.apc.is-run svg path.apc-ran{opacity:1;stroke:#D99A00}
.apc-node.apc-now{box-shadow:0 0 0 5px var(--yellow),0 0 0 12px rgba(255,200,61,.28),0 12px 28px rgba(21,40,68,.22);transform:scale(1.04)}
.apc-node.apc-gate.apc-now,.apc-node.apc-end.apc-now{box-shadow:none;transform:scale(1.22)}
.apc-tile.apc-now{border-color:var(--yellow);box-shadow:0 0 0 4px rgba(255,200,61,.35)}
.apc-token{position:absolute;width:18px;height:18px;margin:-9px 0 0 -9px;border-radius:50%;background:var(--yellow);border:3px solid #fff;
box-shadow:0 0 0 2px var(--navy),0 0 16px 6px rgba(255,200,61,.6);z-index:5;pointer-events:none;display:none}
.apc.is-run .apc-token{display:block}
/* caption */
.apc-cap{display:flex;gap:14px;align-items:center;padding:14px 18px;border:1px solid var(--line-2);border-radius:18px;background:#fff;min-height:78px}
.apc-cap .apc-ph{--s:46px}
.apc-body{flex:1;min-width:0}
.apc-meta{font:700 11.5px var(--sans);letter-spacing:.08em;text-transform:uppercase;color:var(--ink-3);margin-bottom:3px}
.apc-cap p{margin:0;font-size:16.5px;line-height:1.45;color:var(--ink)}
.apc-io{display:flex;flex-wrap:wrap;gap:6px 14px;margin-top:8px;font-size:13.5px;color:var(--ink-2)}
.apc-io span{display:inline-flex;gap:6px;align-items:baseline}.apc-io b{font:700 10.5px var(--sans);letter-spacing:.08em;text-transform:uppercase;color:#fff;background:var(--navy);padding:1px 6px;border-radius:4px}
.apc-tiles{display:flex;flex-wrap:wrap;gap:6px;margin-top:8px}
.apc-tiles span{display:inline-flex;align-items:center;gap:6px;font-size:13px;font-weight:600;padding:3px 9px 3px 4px;border:1px solid var(--line-2);border-radius:999px}
.apc-tiles img{width:18px;height:18px}
.apc-nav{display:flex;gap:6px;flex:none}
.apc-cap.apc-empty p{color:var(--ink-3);font-size:15px}
.apc-legend{display:flex;flex-wrap:wrap;gap:8px 18px;font-size:13.5px;color:var(--ink-2)}
.apc-legend>span{display:inline-flex;align-items:center;gap:8px}
.apc-legend .apc-ph{--s:28px;border-width:2px}
@media (max-width:760px){
 .apc-stage b{font-size:16px}.apc-sw,.apc-sn span{display:none}.apc-stage button{padding:10px 22px 10px 26px}
 .apc-gutter{width:52px}.apc-lab{padding:0 6px}.apc-lab .apc-tx{display:none}.apc-lab .apc-faces .apc-ph{--s:26px}.apc-lab .apc-faces .apc-ph:nth-child(n+2){display:none}
 .apc-lab .apc-logos{grid-template-columns:22px}.apc-lab .apc-logos img{width:20px;height:20px}.apc-lab.apc-sys b,.apc-lab.apc-sys small{display:none}
 .apc-tools .apc-hint{display:none}
}
@media (max-width:520px){.apc-stage b{display:none}.apc-sn{justify-content:center}}
@media (prefers-reduced-motion:reduce){.apc-node,.apc-tile{transition:none}}
`;

  function injectCss() {
    if (document.getElementById('apc-css')) return;
    const s = document.createElement('style'); s.id = 'apc-css'; s.textContent = CSS; document.head.appendChild(s);
  }
  const el = (tag, cls, html) => { const e = document.createElement(tag); if (cls) e.className = cls; if (html != null) e.innerHTML = html; return e; };
  const esc = (t) => String(t == null ? '' : t).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));

  function roundPath(pts, r) {
    let d = `M${pts[0][0]} ${pts[0][1]}`;
    for (let i = 1; i < pts.length - 1; i++) {
      const [x0, y0] = pts[i - 1], [x1, y1] = pts[i], [x2, y2] = pts[i + 1];
      const l1 = Math.hypot(x1 - x0, y1 - y0), l2 = Math.hypot(x2 - x1, y2 - y1), k = Math.min(r, l1 / 2, l2 / 2);
      if (k < 1) { d += ` L${x1} ${y1}`; continue; }
      d += ` L${x1 - (x1 - x0) / l1 * k} ${y1 - (y1 - y0) / l1 * k} Q${x1} ${y1} ${x1 + (x2 - x1) / l2 * k} ${y1 + (y2 - y1) / l2 * k}`;
    }
    const [xe, ye] = pts[pts.length - 1];
    return d + ` L${xe} ${ye}`;
  }

  function layout(data) {
    const lanes = [], laneById = {};
    let y = G.PHASE_H;
    for (const l of data.lanes) {
      const lane = { ...l, top: y, h: (l.rows || 1) * G.ROW };
      lanes.push(lane); laneById[l.id] = lane; y += lane.h;
    }
    const sysTop = y;
    const ncol = Math.max(...data.nodes.map((n) => n.col)) + 1;
    const colW = Array(ncol).fill(G.COL_GATE);
    for (const n of data.nodes) colW[n.col] = Math.max(colW[n.col], n.kind === 'gate' ? G.COL_GATE : n.kind === 'end' ? G.COL_END : G.COL_TASK);
    const colX = []; let x = G.PAD; for (const w of colW) { colX.push(x); x += w; }
    const W = x + 40;
    const maxT = Math.max(1, ...data.nodes.map((n) => (n.sys || []).length));
    const sysH = (data.systems || []).length && data.nodes.some((n) => (n.sys || []).length) ? G.SYS_PAD * 2 + maxT * G.TILE_H + (maxT - 1) * G.TILE_GAP : 0;
    const H = sysTop + sysH;
    const pos = {};
    for (const n of data.nodes) {
      const lane = laneById[n.lane];
      const cx = colX[n.col] + colW[n.col] / 2, cy = lane.top + (n.row || 0) * G.ROW + G.ROW / 2 - (n.kind === 'end' ? 9 : 0);
      const w = n.kind === 'gate' ? G.GATE : n.kind === 'end' ? G.EVENT : G.TASK_W;
      const h = n.kind === 'gate' ? G.GATE : n.kind === 'end' ? G.EVENT : G.TASK_H;
      // an end's label sits on its right: shift the circle left so the pair is centred in the column
      const ox = 0;
      pos[n.id] = { ...n, cx: cx + ox, cy, w, h, l: cx + ox - w / 2, r: cx + ox + w / 2, t: cy - h / 2, b: cy + h / 2 };
    }
    const phases = (data.phases || []).map((p, i, a) => {
      const hTo = i < a.length - 1 ? Math.min(p.to, a[i + 1].from - 1) : p.to;
      return { ...p, x0: colX[p.from], x1: colX[hTo] + colW[hTo] };
    });
    return { lanes, sysTop, sysH, W, H, pos, colX, colW, phases };
  }

  function route(a, b, mode) {
    if (mode === 'back' && Math.abs(a.cy - b.cy) < 1) { // loop back on the same row: over the top of the steps
      const yy = Math.min(a.t, b.t) - 14; return [[a.cx, a.t], [a.cx, yy], [b.cx + 30, yy], [b.cx + 30, b.t]];
    }
    if (mode === 'back') { // loop back, beside the target
      if (b.cy > a.cy) { const yy = b.t - 16; return [[a.cx, a.b], [a.cx, yy], [b.cx + 40, yy], [b.cx + 40, b.t]]; }
      const yy = b.b + 16; return [[a.cx, a.t], [a.cx, yy], [b.cx + 40, yy], [b.cx + 40, b.b]];
    }
    if (mode === 'h') { // leave sideways first, then turn into the target
      return [[a.r, a.cy], [b.cx, a.cy], [b.cx, b.cy > a.cy ? b.t : b.b]];
    }
    if (Math.abs(a.cx - b.cx) < 1) return b.cy > a.cy ? [[a.cx, a.b], [b.cx, b.t]] : [[a.cx, a.t], [b.cx, b.b]];
    if (Math.abs(a.cy - b.cy) < 1) return [[a.r, a.cy], [b.l, b.cy]];
    if (a.kind === 'gate') { const sy = b.cy > a.cy ? a.b : a.t; return [[a.cx, sy], [a.cx, b.cy], [b.l, b.cy]]; }
    const xm = b.l - 22;
    return [[a.r, a.cy], [xm, a.cy], [xm, b.cy], [b.l, b.cy]];
  }

  function render(root, data, opts = {}) {
    injectCss();
    const base = opts.base || '';
    const T = { ...LABELS, ...(opts.labels || {}) };
    root.classList.add('apc'); root.innerHTML = '';
    const L = layout(data), P = L.pos;
    const people = {}; (data.people || []).forEach((p) => { people[p.id] = p; });
    const systems = {}; (data.systems || []).forEach((s) => { systems[s.id] = s; });
    const logo = (s, cls) => `<img class="${cls || ''}" src="${esc(base + s.logo)}" alt="${esc(s.label)}" title="${esc(s.label)}">`;
    const agentLogo = esc(base + (opts.agentLogo || 'logos/agentivity-white.svg'));
    const tag = (who, kind, size) => {
      if (Array.isArray(who)) return who.length > 1 ? `<span class="apc-duo">${who.map((w) => tag(w, null, size)).join('')}</span>` : tag(who[0], kind, size);
      const st = size ? `--s:${size}px;` : '';
      if (kind === 'agent') return `<span class="apc-ph apc-ag" style="${st}" title="Agentivity"><img src="${agentLogo}" alt=""></span>`;
      const p = people[who] || { name: '?', color: '#6B7790' };
      if (p.photo) return `<span class="apc-ph${p.outside ? ' apc-out' : ''}" style="${st}" title="${esc(p.name)}, ${esc(p.role || '')}"><img src="${esc(base + p.photo)}" alt="${esc(p.name)}"></span>`;
      return `<span class="apc-hex${p.outside ? ' apc-out' : ''}" style="${st}--c:${esc(p.color)}" title="${esc(p.name)}, ${esc(p.role || '')}"><b>${esc((p.name || '?')[0])}</b></span>`;
    };
    const whoList = (n) => (Array.isArray(n.who) ? n.who : n.who ? [n.who] : []);
    const whoLine = (n, desk) => {
      const ps = whoList(n).map((w) => people[w] || {});
      if (ps.length > 1) return n.whoLabel || ps.map((p) => p.name).join(` ${T.and} `) + (desk ? ` · ${T.together}` : '');
      const p = ps[0] || {};
      return `${p.name || ''} · ${p.role || ''}${desk ? ` · ${T.inDesk}` : ''}`;
    };
    const tour = data.tour || [];
    // only real steps are numbered (not the decisions and the ends), so the numbers never skip
    const counted = tour.filter((id) => { const n = data.nodes.find((x) => x.id === id); return n && n.kind !== 'gate' && n.kind !== 'end'; });
    const stepNo = {}; counted.forEach((id, i) => { stepNo[id] = i + 1; });

    // stage strip
    const strip = el('ol', 'apc-stages');
    const stageEls = L.phases.map((ph, i) => {
      const ns = Object.values(P).filter((n) => n.col >= ph.from && n.col <= ph.to);
      const who = [...new Set(ns.flatMap(whoList))];
      const sys = [...new Set(ns.flatMap((n) => (n.sys || []).map((s) => s[0])))];
      const li = el('li', 'apc-stage');
      li.innerHTML = `<button type="button"><span class="apc-sn"><i>${i + 1}</i><span>${esc(T.stage)} ${i + 1}</span></span><b>${esc(ph.label)}</b>
        <span class="apc-sw">${who.map((w) => tag(w)).join('')}${tag(null, 'agent')}${sys.map((s) => systems[s] ? logo(systems[s], 'apc-lg') : '').join('')}</span></button>`;
      li.querySelector('button').addEventListener('click', () => { pause(); go(i); });
      strip.appendChild(li); return li;
    });
    root.appendChild(strip);
    const track = el('div', 'apc-track', '<span></span>'); root.appendChild(track);

    // tools
    const tools = el('div', 'apc-tools');
    const gl = el('div', 'apc-grp'), gr = el('div', 'apc-grp');
    const bPlay = el('button', 'apc-btn apc-main'); bPlay.type = 'button';
    const bAll = el('button', 'apc-btn', `${icon('all')}${esc(T.whole)}`); bAll.type = 'button';
    const bPrev = el('button', 'apc-btn apc-icon', icon('left')); bPrev.type = 'button'; bPrev.setAttribute('aria-label', T.left);
    const bNext = el('button', 'apc-btn apc-icon', icon('right')); bNext.type = 'button'; bNext.setAttribute('aria-label', T.right);
    gl.append(bPlay, bAll); gr.append(el('span', 'apc-hint', T.hint), bPrev, bNext);
    tools.append(gl, gr); root.appendChild(tools);

    // frame
    const frame = el('div', 'apc-frame'); root.appendChild(frame);
    const gutter = el('div', 'apc-gutter'); frame.appendChild(gutter);
    const scroller = el('div', 'apc-scroll'); frame.appendChild(scroller);
    const sizer = el('div', 'apc-sizer'); scroller.appendChild(sizer);
    const world = el('div', 'apc-world'); world.style.width = L.W + 'px'; world.style.height = L.H + 'px'; sizer.appendChild(world);

    for (const [li, lane] of L.lanes.entries()) {
      const b = el('div', 'apc-band apc-' + lane.kind + (li % 2 ? ' apc-alt' : '')); Object.assign(b.style, { top: lane.top + 'px', width: L.W + 'px', height: lane.h + 'px' }); world.appendChild(b);
    }
    if (L.sysH) { const b = el('div', 'apc-band apc-systems'); Object.assign(b.style, { top: L.sysTop + 'px', width: L.W + 'px', height: L.sysH + 'px' }); world.appendChild(b); }
    L.phases.forEach((ph, i) => {
      const h = el('div', 'apc-phase', `<i>${i + 1}</i>${esc(ph.label)}`); h.style.left = (ph.x0 + 4) + 'px'; world.appendChild(h);
      if (i) { const s = el('div', 'apc-sep'); Object.assign(s.style, { left: ph.x0 + 'px', height: (L.H - 16) + 'px' }); world.appendChild(s); }
    });

    const NS = 'http://www.w3.org/2000/svg', svg = document.createElementNS(NS, 'svg');
    svg.setAttribute('width', L.W); svg.setAttribute('height', L.H);
    svg.innerHTML = `<defs><marker id="apc-a" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto"><path d="M0 0L10 5L0 10z" fill="#152844"/></marker>
      <marker id="apc-m" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto"><path d="M0 0L10 5L0 10z" fill="#4E5A75"/></marker></defs>`;
    world.appendChild(svg);
    const path = (d, attrs) => { const p = document.createElementNS(NS, 'path'); p.setAttribute('d', d); p.setAttribute('fill', 'none'); for (const k in attrs) p.setAttribute(k, attrs[k]); svg.appendChild(p); return p; };

    // system tiles
    const tilesOf = {}, connOf = {};
    for (const n of Object.values(P)) {
      if (!n.sys || !n.sys.length) continue;
      const y0 = L.sysTop + G.SYS_PAD;
      connOf[n.id] = path(`M${n.cx} ${n.b} V${y0}`, { stroke: '#22406B', 'stroke-width': 2, 'stroke-dasharray': '2 5', 'stroke-linecap': 'round', class: 'apc-e' });
      tilesOf[n.id] = [];
      n.sys.forEach(([sid, what, rw], i) => {
        const s = systems[sid]; if (!s) return;
        const t = el('div', 'apc-tile', `${logo(s)}<span>${esc(what)}</span>${icon(rw === 'write' ? 'down' : 'up')}<em class="apc-ok">${icon('check')}</em>`);
        t.dataset.sys = sid;
        t.title = `${s.label}: ${T.agentivity} ${rw === 'write' ? T.writes : T.reads}`;
        Object.assign(t.style, { left: (n.cx - G.TILE_W / 2) + 'px', top: (y0 + i * (G.TILE_H + G.TILE_GAP)) + 'px', width: G.TILE_W + 'px' });
        world.appendChild(t); tilesOf[n.id].push(t);
      });
    }

    // edges
    const edgeEls = [], edgeBy = {}, upFrom = new Set(), downFrom = new Set(), intoBottom = new Set();
    for (const [from, to, label, mode] of data.edges) {
      const a = P[from], b = P[to]; if (!a || !b) continue;
      const pts = route(a, b, mode || ''), d = roundPath(pts, G.R);
      if (Math.abs(pts[1][0] - pts[0][0]) < 1 && pts[1][1] < pts[0][1]) upFrom.add(from);
      if (Math.abs(pts[1][0] - pts[0][0]) < 1 && pts[1][1] > pts[0][1]) downFrom.add(from);
      if (pts[pts.length - 1][1] < pts[pts.length - 2][1]) intoBottom.add(to);
      const msg = mode === 'message' || mode === 'wait';
      path(d, { stroke: '#fff', 'stroke-width': 6, 'stroke-linecap': 'round', opacity: .9 });
      const p = path(d, { stroke: msg ? '#4E5A75' : '#152844', 'stroke-width': msg ? 2 : 2.2, class: 'apc-e',
        'marker-end': `url(#${msg ? 'apc-m' : 'apc-a'})`, ...(msg ? { 'stroke-dasharray': mode === 'wait' ? '3 6' : '8 6' } : {}) });
      p.dataset.from = from; p.dataset.to = to; edgeEls.push(p); edgeBy[from + '>' + to] = p;
      if (msg) {
        let best = 0, bx = 0, by = 0;
        for (let i = 1; i < pts.length; i++) { const l = Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]); if (l > best) { best = l; bx = (pts[i][0] + pts[i - 1][0]) / 2; by = (pts[i][1] + pts[i - 1][1]) / 2; } }
        const bd = el('div', 'apc-badge', icon(mode === 'wait' ? 'clock' : 'mail')); Object.assign(bd.style, { left: bx + 'px', top: by + 'px' });
        bd.title = mode === 'wait' ? T.wait : T.message; world.appendChild(bd);
      }
      if (label) {
        const [x0, y0] = pts[0], [x1, y1] = pts[1];
        const lb = el('div', 'apc-elabel', esc(label));
        if (Math.abs(x1 - x0) < 1) { lb.style.left = (x0 + 6) + 'px'; lb.style.top = (y1 > y0 ? y0 + 4 : y0 - 22) + 'px'; }
        else { lb.style.left = (x0 + 4) + 'px'; lb.style.top = (y0 + 4) + 'px'; }
        world.appendChild(lb);
      }
    }

    // steps
    const nodeEls = {};
    for (const n of Object.values(P)) {
      let d;
      if (n.kind === 'gate') d = el('div', 'apc-node apc-gate' + (n.symbol === '+' ? ' apc-and' : '') + (upFrom.has(n.id) ? (downFrom.has(n.id) ? ' apc-qleft' : ' apc-qbelow') : ''), `<b>${esc(n.symbol || '?')}</b><span>${esc(n.text || '')}</span>`);
      else if (n.kind === 'end') d = el('div', 'apc-node apc-end' + (n.done ? ' apc-goal' : '') + (intoBottom.has(n.id) ? ' apc-lside' : ''), `${n.done ? icon('check') : ''}<span>${esc(n.text)}</span>`);
      else {
        const whoTxt = n.kind === 'agent' ? esc(T.agentivity) : esc(whoLine(n, false));
        d = el('div', 'apc-node apc-task apc-' + n.kind + (whoList(n).length > 1 ? ' apc-two' : ''), `${tag(n.who, n.kind)}<span class="apc-who">${whoTxt}</span><span class="apc-t">${esc(n.text)}</span>` +
          (n.kind === 'person' ? `<span class="apc-desk">${icon('desk')}${esc(T.desk)}</span>` : '') +
          ((n.chips || []).length ? `<span class="apc-chips">${n.chips.map((c) => systems[c] ? logo(systems[c]) : '').join('')}</span>` : ''));
        
      }
      if (stepNo[n.id]) d.appendChild(el('span', 'apc-num', String(stepNo[n.id])));
      d.dataset.id = n.id; d.tabIndex = 0; d.setAttribute('role', 'button'); d.setAttribute('aria-label', n.text);
      Object.assign(d.style, { left: n.l + 'px', top: n.t + 'px', width: n.w + 'px', height: n.h + 'px' });
      world.appendChild(d); nodeEls[n.id] = d;
      if (n.start) {
        const s = el('div', 'apc-start', icon('mail')); s.title = T.start;
        Object.assign(s.style, { left: (n.l - 58) + 'px', top: (n.cy - G.EVENT / 2) + 'px' }); world.appendChild(s);
        path(`M${n.l - 20} ${n.cy} H${n.l - 2}`, { stroke: '#152844', 'stroke-width': 2.2, 'marker-end': 'url(#apc-a)' });
      }
    }
    const token = el('div', 'apc-token'); world.appendChild(token);

    // lane labels: a tag with the letter, the name, the role
    const labs = [];
    for (const lane of L.lanes) {
      const inLane = Object.values(P).filter((n) => n.lane === lane.id);
      const whos = [...new Set(inLane.filter((n) => n.kind !== 'agent').flatMap(whoList))];
      const shown = whos.slice(0, 2), more = whos.length - shown.length;
      const faces = shown.map((w) => tag(w)).join('') + (more > 0 ? `<span class="apc-more">+${more}</span>` : '') + (inLane.some((n) => n.kind === 'agent') ? tag(null, 'agent') : '');
      const names = whos.map((w) => people[w] ? people[w].name : '').join(', ');
      const laneLogo = lane.logo ? `<img class="apc-lanelogo" src="${esc(base + lane.logo)}" alt="">` : '';
      const inner = `${laneLogo}<span class="apc-tx"><b>${esc(lane.label)}</b><small>${esc(lane.sub || names)}</small></span><span class="apc-faces">${faces}</span>`;
      const d = el('div', 'apc-lab apc-' + lane.kind, inner);
      gutter.appendChild(d); labs.push([d, lane.top, lane.h]);
    }
    if (L.sysH) {
      const d = el('div', 'apc-lab apc-sys', `<span class="apc-logos">${(data.systems || []).map((s) => logo(s)).join('')}</span><b>${esc(data.systemsLabel || T.systems)}</b>`);
      gutter.appendChild(d); labs.push([d, L.sysTop, L.sysH]);
    }
    const head = el('div', 'apc-lab', ''); head.style.border = '0'; gutter.appendChild(head); labs.push([head, 0, G.PHASE_H]);

    // the dock: the company's apps, big, always in view; they light up when Agentivity works in them
    const dockEls = {}, counts = {};
    if ((data.systems || []).length) {
      root.appendChild(el('div', 'apc-dockh', `${esc(data.systemsLabel || T.systems)}<span>${esc(data.systemsSub || T.systemsSub)}. ${esc(T.dockHint)}</span>`));
      const dock = el('div', 'apc-dock'); root.appendChild(dock);
      for (const sy of data.systems) {
        const b = el('button', 'apc-app', `${logo(sy)}<span><b>${esc(sy.label)}</b><small>${esc(sy.sub || '')}</small></span><span class="apc-cnt">0</span><span class="apc-say"></span>`);
        b.type = 'button'; b.setAttribute('aria-pressed', 'false');
        b.addEventListener('click', () => showApp(sy.id));
        dock.appendChild(b); dockEls[sy.id] = b; counts[sy.id] = 0;
      }
    }
    const pkt = el('div', 'apc-pkt'); world.appendChild(pkt);

    // caption
    const cap = el('div', 'apc-cap apc-empty'); root.appendChild(cap);
    const capEmpty = () => { cap.className = 'apc-cap apc-empty'; cap.innerHTML = `<div class="apc-body"><p>${T.empty}</p></div>`; };
    capEmpty();
    function caption(id, nav) {
      const n = P[id];
      const who = n.kind === 'agent' ? T.agentivity : n.kind === 'gate' ? T.decision : n.kind === 'end' ? T.outcome : whoLine(n, n.kind === 'person');
      const stage = L.phases.findIndex((ph) => n.cx >= ph.x0 && n.cx < ph.x1);
      const k = tour.indexOf(id);
      const tiles = (n.sys || []).map(([sid, what, rw]) => systems[sid] ? `<span>${logo(systems[sid])}${esc(systems[sid].label)}: ${esc(what)} ${icon(rw === 'write' ? 'down' : 'up')}</span>` : '').join('');
      cap.className = 'apc-cap';
      cap.innerHTML = `${n.kind === 'gate' || n.kind === 'end' ? '' : tag(n.who, n.kind)}<div class="apc-body">
        <div class="apc-meta">${stepNo[id] ? `${esc(T.step)} ${stepNo[id]} ${esc(T.of)} ${counted.length} · ` : ''}${stage >= 0 ? esc(L.phases[stage].label) + ' · ' : ''}${esc(who)}</div>
        <p>${esc(n.say || n.text)}</p>${(n.input || n.output) ? `<div class="apc-io">${n.input ? `<span><b>${esc(T.input)}</b>${esc(n.input)}</span>` : ''}${n.output ? `<span><b>${esc(T.output)}</b>${esc(n.output)}</span>` : ''}</div>` : ''}${tiles ? `<div class="apc-tiles">${tiles}</div>` : ''}</div>` +
        (nav && k >= 0 ? `<div class="apc-nav"><button type="button" class="apc-btn apc-icon" data-k="-1" aria-label="${esc(T.prev)}"${k === 0 ? ' disabled' : ''}>${icon('left')}</button><button type="button" class="apc-btn apc-icon" data-k="1" aria-label="${esc(T.next)}"${k === tour.length - 1 ? ' disabled' : ''}>${icon('right')}</button><button type="button" class="apc-btn apc-icon" data-k="0" aria-label="${esc(T.close)}">${icon('close')}</button></div>` : '');
      cap.querySelectorAll('button').forEach((b) => b.addEventListener('click', () => {
        const step = +b.dataset.k; if (!step) return show(null);
        show(tour[Math.min(tour.length - 1, Math.max(0, k + step))]);
      }));
    }

    // view
    let z = 1, over = false;
    const size = () => {
      const fitH = Math.max(0.8, Math.min(1, (innerHeight - 150) / L.H));
      z = over ? Math.min(1, (scroller.clientWidth - 8) / L.W) : (innerWidth < 760 ? Math.min(0.8, fitH) : fitH);
      world.style.transform = `scale(${z})`;
      sizer.style.width = L.W * z + 'px'; sizer.style.height = L.H * z + 'px';
      for (const [d, top, h] of labs) { d.style.top = top * z + 'px'; d.style.height = h * z + 'px'; }
      gutter.style.display = over ? 'none' : '';
      if (over) { z = Math.min(1, (scroller.clientWidth - 8) / L.W); world.style.transform = `scale(${z})`; sizer.style.width = L.W * z + 'px'; sizer.style.height = L.H * z + 'px'; }
      bAll.setAttribute('aria-pressed', String(over));
      spy();
    };
    const scrollToX = (x, smooth = true) => scroller.scrollTo({ left: Math.max(0, x * z), behavior: smooth ? 'smooth' : 'auto' });
    const overview = (on) => { over = on; size(); if (on) scroller.scrollLeft = 0; };
    const setCurrent = (i) => stageEls.forEach((li, k) => { if (k === i) li.setAttribute('aria-current', 'step'); else li.removeAttribute('aria-current'); });
    let lock = null, lockT = 0;
    const go = (i) => { if (over) overview(false); lock = i; clearTimeout(lockT); lockT = setTimeout(() => { lock = null; spy(); }, 900); scrollToX(L.phases[i].x0 - 30); setCurrent(i); };
    function spy() {
      const x0 = scroller.scrollLeft / z, x1 = (scroller.scrollLeft + scroller.clientWidth) / z;
      let best = 0, bestV = -Infinity;
      L.phases.forEach((ph, i) => { const v = Math.min(x1, ph.x1) - Math.max(x0, ph.x0); if (v > bestV + 30) { bestV = v; best = i; } });
      setCurrent(over ? -1 : lock != null ? lock : best);
      const bar = track.firstChild;
      bar.style.left = Math.max(0, x0 / L.W * 100) + '%'; bar.style.width = Math.min(100, (x1 - x0) / L.W * 100) + '%';
    }
    scroller.addEventListener('scroll', spy, { passive: true });
    bAll.addEventListener('click', () => { pause(); overview(!over); });
    bPrev.addEventListener('click', () => { pause(); scroller.scrollBy({ left: -scroller.clientWidth * 0.7, behavior: 'smooth' }); });
    bNext.addEventListener('click', () => { pause(); scroller.scrollBy({ left: scroller.clientWidth * 0.7, behavior: 'smooth' }); });

    // one app: every step where Agentivity works in it
    function showApp(sid) {
      const on = dockEls[sid].getAttribute('aria-pressed') !== 'true';
      show(null);
      Object.values(dockEls).forEach((b) => b.setAttribute('aria-pressed', 'false'));
      if (!on) return;
      dockEls[sid].setAttribute('aria-pressed', 'true');
      root.classList.add('is-focus');
      const steps = Object.values(P).filter((n) => (n.sys || []).some((x) => x[0] === sid)).sort((a, b) => a.col - b.col);
      steps.forEach((n) => { nodeEls[n.id].classList.add('apc-on'); (tilesOf[n.id] || []).forEach((t) => { if (t.dataset.sys === sid) t.classList.add('apc-on'); }); if (connOf[n.id]) connOf[n.id].classList.add('apc-on'); });
      const sy = systems[sid];
      cap.className = 'apc-cap';
      cap.innerHTML = `<div class="apc-body"><div class="apc-meta">${esc(sy.label)} · ${steps.length} step${steps.length > 1 ? 's' : ''}</div>
        <p>In ${esc(sy.label)}, Agentivity ${steps.map((n) => (n.sys.find((x) => x[0] === sid) || [])[1]).map((w) => esc(String(w).toLowerCase())).join(', ')}.</p></div>
        <div class="apc-nav"><button type="button" class="apc-btn apc-icon" aria-label="${esc(T.close)}">${icon('close')}</button></div>`;
      cap.querySelector('button').addEventListener('click', () => showApp(sid));
      if (steps[0]) scrollToX(steps[0].cx - 120);
    }

    // a set of steps, e.g. every step behind a gain: lit together, the caption says why
    function highlight(ids, title, text) {
      show(null);
      if (!ids || !ids.length) return;
      root.classList.add('is-focus');
      ids.forEach((id) => { if (!nodeEls[id]) return; nodeEls[id].classList.add('apc-on'); (tilesOf[id] || []).forEach((t) => t.classList.add('apc-on')); if (connOf[id]) connOf[id].classList.add('apc-on'); });
      cap.className = 'apc-cap';
      cap.innerHTML = `<div class="apc-body"><div class="apc-meta">${esc(title || '')} · ${ids.length} ${esc(T.steps)}</div><p>${esc(text || '')}</p></div><div class="apc-nav"><button type="button" class="apc-btn apc-icon" aria-label="${esc(T.close)}">${icon('close')}</button></div>`;
      cap.querySelector('button').addEventListener('click', () => show(null));
      const xs = ids.filter((id) => P[id]).map((id) => P[id].cx);
      if (xs.length) scrollToX(Math.min(...xs) - 140);
    }

    // focus one step
    let cur = null;
    function show(id) {
      stop();
      Object.values(dockEls).forEach((b) => b.setAttribute('aria-pressed', 'false'));
      cur = id;
      root.classList.toggle('is-focus', !!id);
      Object.values(nodeEls).forEach((d) => d.classList.remove('apc-on', 'apc-near'));
      root.querySelectorAll('.apc-tile.apc-on').forEach((t) => t.classList.remove('apc-on'));
      svg.querySelectorAll('path.apc-e').forEach((p) => p.classList.remove('apc-on'));
      if (!id) { capEmpty(); return; }
      const n = P[id];
      nodeEls[id].classList.add('apc-on');
      (tilesOf[id] || []).forEach((t) => t.classList.add('apc-on'));
      if (connOf[id]) connOf[id].classList.add('apc-on');
      edgeEls.forEach((p) => {
        if (p.dataset.from !== id && p.dataset.to !== id) return;
        p.classList.add('apc-on'); nodeEls[p.dataset.from === id ? p.dataset.to : p.dataset.from].classList.add('apc-near');
      });
      caption(id, true);
      if (over) overview(false);
      const vx0 = scroller.scrollLeft / z, vx1 = (scroller.scrollLeft + scroller.clientWidth) / z;
      if (n.l - 40 < vx0 || n.r + 40 > vx1) scrollToX(n.cx - scroller.clientWidth / z / 2);
    }

    // ---- the process running: a token travels along the links, calmly; each step lights up; the view follows
    const run = data.run || tour;
    const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
    const DWELL = { person: 2300, outside: 2000, agent: 1500, gate: 1100, end: 2200 };
    const SYS_GAP = 1250, SYS_MOVE = 850; // per app exchange: start every 1.25 s, the packet takes 0.85 s
    const SPEED = 240; // px per second on the canvas
    let R = null; // { i, phase: 'travel' | 'dwell', t0, dur, pathEl, len }
    let raf = 0, playing = false;
    const setPlay = () => {
      const done = R && R.i >= run.length - 1 && R.phase === 'end';
      bPlay.innerHTML = playing ? `${icon('pause')}${esc(T.pause)}` : done ? `${icon('again')}${esc(T.again)}` : R ? `${icon('play')}${esc(T.resume)}` : `${icon('play')}${esc(T.play)}`;
    };
    function clearRun() {
      root.classList.remove('is-run');
      root.querySelectorAll('.apc-done,.apc-now,.apc-ok-on,.apc-ping').forEach((e) => e.classList.remove('apc-done', 'apc-now', 'apc-ok-on', 'apc-ping'));
      pkt.classList.remove('apc-vis');
      for (const k in counts) { counts[k] = 0; dockEls[k].classList.remove('apc-has', 'apc-now'); dockEls[k].querySelector('.apc-cnt').textContent = '0'; }
      svg.querySelectorAll('path.apc-ran').forEach((p) => { p.classList.remove('apc-ran'); p.style.strokeDasharray = ''; p.style.strokeDashoffset = ''; });
    }
    function stop() { if (!R) return; cancelAnimationFrame(raf); playing = false; R = null; clearRun(); setPlay(); }
    function pause() { if (!playing) return; playing = false; cancelAnimationFrame(raf); R.held = performance.now() - R.t0; setPlay(); }
    // a run item is one step, or a list of steps that happen in parallel (after a "+" gateway): one token each
    const ids = (i) => (Array.isArray(run[i]) ? run[i] : [run[i]]);
    const tokens = [token];
    const useTokens = (k) => {
      while (tokens.length < k) { const t = el('div', 'apc-token'); world.appendChild(t); tokens.push(t); }
      tokens.forEach((t, j) => { t.style.display = j < k ? '' : 'none'; });
    };
    function arrive(i) {
      if (i > 0) ids(i - 1).forEach((prev) => { nodeEls[prev].classList.replace('apc-now', 'apc-done'); (tilesOf[prev] || []).forEach((t) => t.classList.replace('apc-now', 'apc-done')); });
      const here = ids(i);
      useTokens(here.length);
      let dw = 0; const ex = [];
      here.forEach((id, j) => {
        const n = P[id];
        nodeEls[id].classList.add('apc-now'); (tilesOf[id] || []).forEach((t) => t.classList.add('apc-now'));
        if (connOf[id]) connOf[id].classList.add('apc-ran');
        tokens[j].style.left = n.cx + 'px'; tokens[j].style.top = n.cy + 'px';
        dw = Math.max(dw, DWELL[n.kind] || 1600);
        (n.sys || []).forEach(([sid, what, rw], k) => { if (systems[sid] && tilesOf[id]) ex.push({ sid, what, rw, n, tile: tilesOf[id][k] }); });
      });
      ex.forEach((x, k) => { x.start = 450 + k * SYS_GAP; x.done = false; });
      caption(here[0], false);
      if (here.length > 1) { const c = cap.querySelector('p'); if (c) c.textContent = here.map((id) => P[id].say || P[id].text).join(` ${T.sameTime} `); }
      Object.values(dockEls).forEach((b) => b.classList.remove('apc-now'));
      here.forEach((id) => (P[id].chips || []).forEach((c) => { const b = dockEls[c]; if (b) { b.classList.add('apc-now'); b.querySelector('.apc-say').textContent = P[id].text; } }));
      const dur = dw + (here.length > 1 ? 900 : 0) + ex.length * SYS_GAP + (ex.length ? 500 : 0);
      R = { i, phase: 'dwell', t0: performance.now(), dur, ex, n: P[here[0]] };
    }
    function leave(i) {
      const from = ids(i), to = ids(i + 1), paths = [];
      to.forEach((b) => { const a = from.find((x) => edgeBy[x + '>' + b]) || from[0]; const p = edgeBy[a + '>' + b]; if (p) paths.push(p); });
      if (!paths.length || reduce) { arrive(i + 1); return; }
      useTokens(paths.length);
      const travel = paths.map((p) => { const len = p.getTotalLength(); p.classList.add('apc-ran'); p.style.strokeDasharray = `${len} ${len}`; p.style.strokeDashoffset = len; return { p, len }; });
      R = { i, phase: 'travel', t0: performance.now(), dur: Math.max(650, Math.max(...travel.map((x) => x.len)) / SPEED * 1000), travel };
    }
    const ease = (t) => t < .5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2;
    function frameTick(now) {
      if (!playing) return;
      const t = Math.min(1, (now - R.t0) / R.dur);
      if (R.phase === 'travel') {
        const k = ease(t);
        R.travel.forEach((x, j) => { const pt = x.p.getPointAtLength(x.len * k); tokens[j].style.left = pt.x + 'px'; tokens[j].style.top = pt.y + 'px'; x.p.style.strokeDashoffset = x.len * (1 - k); });
        if (t >= 1) { R.travel.forEach((x) => { x.p.style.strokeDasharray = ''; x.p.style.strokeDashoffset = ''; }); arrive(R.i + 1); }
      } else if (R.phase === 'dwell' && R.ex && R.ex.length) {
        // Agentivity works in the company's apps: a packet travels down (writes) or up (reads), the app lights up
        const el0 = now - R.t0;
        let vis = false;
        for (const x of R.ex) {
          const u = (el0 - x.start) / SYS_MOVE;
          if (u >= 0 && !x.lit) { x.lit = true; Object.values(dockEls).forEach((b) => b.classList.remove('apc-now')); const b = dockEls[x.sid]; if (b) { b.classList.add('apc-now'); b.querySelector('.apc-say').textContent = (x.rw === 'write' ? '↓ ' : '↑ ') + x.what; } pkt.querySelector('img') ? pkt.querySelector('img').src = base + systems[x.sid].logo : pkt.innerHTML = logo(systems[x.sid]); }
          if (u >= 0 && u < 1) {
            vis = true; const n = x.n;
            const ty = parseFloat(x.tile.style.top) + G.TILE_H / 2, k = ease(u);
            const y = x.rw === 'write' ? n.b + (ty - n.b) * k : ty + (n.b - ty) * k;
            pkt.style.left = n.cx + 'px'; pkt.style.top = y + 'px';
          }
          if (u >= 1 && !x.done) {
            x.done = true; x.tile.classList.remove('apc-ping'); void x.tile.offsetWidth; x.tile.classList.add('apc-ping', 'apc-ok-on');
            if (dockEls[x.sid]) { counts[x.sid]++; dockEls[x.sid].classList.add('apc-has'); dockEls[x.sid].querySelector('.apc-cnt').textContent = counts[x.sid]; }
          }
        }
        pkt.classList.toggle('apc-vis', vis);
        if (t >= 1) { pkt.classList.remove('apc-vis'); Object.values(dockEls).forEach((b) => b.classList.remove('apc-now')); if (R.i >= run.length - 1) { R.phase = 'end'; playing = false; setPlay(); return; } leave(R.i); }
      } else if (R.phase === 'dwell' && t >= 1) {
        if (R.i >= run.length - 1) { R.phase = 'end'; ids(R.i).forEach((id) => nodeEls[id].classList.replace('apc-now', 'apc-done')); playing = false; setPlay(); return; }
        leave(R.i);
      }
      // the view follows the token, gently
      const tx = Math.max(...tokens.filter((t) => t.style.display !== 'none').map((t) => parseFloat(t.style.left) || 0));
      const target = Math.max(0, tx * z - scroller.clientWidth * 0.45);
      scroller.scrollLeft += (target - scroller.scrollLeft) * 0.06;
      if (opts.followY !== false) {
        const vis = tokens.filter((t) => t.style.display !== 'none');
        const ty = vis.reduce((a, t) => a + (parseFloat(t.style.top) || 0), 0) / Math.max(1, vis.length);
        const fr = frame.getBoundingClientRect(), sy = fr.top + ty * z, vh = innerHeight;
        if (fr.height > vh * 0.8 && (sy < vh * 0.25 || sy > vh * 0.7)) scrollBy(0, (sy - vh * 0.45) * 0.06);
      }
      raf = requestAnimationFrame(frameTick);
    }
    function play() {
      if (over) overview(false);
      if (cur) { cur = null; root.classList.remove('is-focus'); Object.values(nodeEls).forEach((d) => d.classList.remove('apc-on', 'apc-near')); }
      if (!R || R.phase === 'end') { clearRun(); root.classList.add('is-run'); arrive(0); }
      else R.t0 = performance.now() - (R.held || 0);
      playing = true; setPlay(); raf = requestAnimationFrame(frameTick);
    }
    bPlay.addEventListener('click', () => { if (playing) pause(); else play(); });
    setPlay();

    world.addEventListener('keydown', (e) => { const n = e.target.closest('.apc-node'); if (n && (e.key === 'Enter' || e.key === ' ')) { e.preventDefault(); show(n.dataset.id); } });
    root.addEventListener('keydown', (e) => {
      if (!cur || tour.indexOf(cur) < 0 || (e.key !== 'ArrowRight' && e.key !== 'ArrowLeft')) return;
      const j = tour.indexOf(cur) + (e.key === 'ArrowRight' ? 1 : -1);
      if (j >= 0 && j < tour.length) { e.preventDefault(); show(tour[j]); }
    });
    scroller.addEventListener('wheel', () => pause(), { passive: true });
    scroller.addEventListener('pointerdown', (e) => {
      const sx = e.clientX, sl = scroller.scrollLeft, mouse = e.pointerType === 'mouse'; let moved = false;
      const move = (ev) => { if (Math.abs(ev.clientX - sx) > 4) { if (!moved) pause(); moved = true; if (mouse) { scroller.classList.add('is-drag'); scroller.scrollLeft = sl - (ev.clientX - sx); } } };
      const up = (ev) => {
        scroller.classList.remove('is-drag'); removeEventListener('pointermove', move); removeEventListener('pointerup', up);
        if (moved) return;
        const n = ev.target.closest && ev.target.closest('.apc-node');
        if (!n && R) return; // a click on empty space while the process runs changes nothing
        show(n ? (n.dataset.id === cur ? null : n.dataset.id) : null);
      };
      addEventListener('pointermove', move); addEventListener('pointerup', up);
    });

    size(); setCurrent(0);
    addEventListener('resize', size);
    let io = null;
    if (opts.autoplay) {
      io = new IntersectionObserver((es) => { if (es[0].isIntersecting && !R) { play(); io.disconnect(); } }, { threshold: .5 });
      io.observe(frame);
    }
    const destroy = () => {
      playing = false; cancelAnimationFrame(raf); clearTimeout(lockT);
      if (io) io.disconnect();
      removeEventListener('resize', size);
      root.innerHTML = ''; root.classList.remove('apc', 'is-run', 'is-focus');
    };
    return { go, overview, show, highlight, play, pause, destroy, layout: L };
  }

  function legend(root, opts = {}) {
    injectCss();
    const base = opts.base || '';
    const T = { ...LABELS, ...(opts.labels || {}) };
    root.classList.add('apc-legend');
    root.innerHTML = `
      <span><i style="display:inline-block;width:22px;height:16px;border-radius:4px;border:1.5px solid #D5DAE5;border-left:5px solid #FFC83D;background:#fff"></i>${esc(T.legendPerson)}</span>
      <span><span class="apc-ph apc-ag"><img src="${esc(base + (opts.agentLogo || 'logos/agentivity-white.svg'))}" alt=""></span>${esc(T.legendAgent)}</span>
      <span><i style="display:inline-block;width:22px;height:16px;border-radius:4px;border:1.5px dashed #4E5A75;background:#fff"></i>${esc(T.legendOutside)}</span>
      <span><i style="display:inline-block;width:20px;height:20px;background:#FFC83D;clip-path:polygon(50% 0,100% 50%,50% 100%,0 50%)"></i>${esc(T.legendDecision)}</span>
      <span>${icon('up')}${icon('down')}${esc(T.legendApps)}</span>
      <span>${icon('mail')}${esc(T.message)}</span><span>${icon('clock')}${esc(T.wait)}</span>`;
  }

  // A static outline of the process, as an HTML string: the stages, then each step in order with who does it and in which
  // app. No DOM needed: a site can render it at build time, so the page reads before (or without) the script, then call
  // render() on the same element to replace it with the live map.
  function outline(data, opts = {}) {
    const T = { ...LABELS, ...(opts.labels || {}) };
    const e = (t) => String(t == null ? '' : t).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
    const people = {}; (data.people || []).forEach((p) => { people[p.id] = p; });
    const systems = {}; (data.systems || []).forEach((x) => { systems[x.id] = x; });
    const byId = {}; data.nodes.forEach((n) => { byId[n.id] = n; });
    const order = (data.tour || data.nodes.map((n) => n.id)).map((id) => byId[id]).filter(Boolean);
    const who = (n) => n.kind === 'agent' ? T.agentivity : n.kind === 'gate' ? T.decision : n.kind === 'end' ? T.outcome
      : (Array.isArray(n.who) ? n.who : [n.who]).map((w) => people[w] ? `${people[w].name}, ${people[w].role}` : '').join(` ${T.and} `);
    let h = '<div class="apc-outline">';
    (data.phases || []).forEach((ph, i, a) => {
      const to = i < a.length - 1 ? Math.min(ph.to, a[i + 1].from - 1) : ph.to;
      const steps = order.filter((n) => n.col >= ph.from && n.col <= to && n.kind !== 'end');
      h += `<section><h3>${e(T.stage)} ${i + 1}. ${e(ph.label)}</h3><ol>` + steps.map((n) => `<li><b>${e(who(n))}</b>: ${e(n.text)}` +
        ((n.sys || []).length ? ` <small>(${n.sys.map(([sid, what]) => `${e(systems[sid] ? systems[sid].label : sid)}: ${e(what)}`).join('; ')})</small>` : '') + '</li>').join('') + '</ol></section>';
    });
    return h + '</div>';
  }

  global.AgentivityProcess = { render, legend, outline, labels: LABELS, geometry: G };
  if (typeof module !== 'undefined' && module.exports) module.exports = global.AgentivityProcess;
})(typeof window !== 'undefined' ? window : globalThis);
