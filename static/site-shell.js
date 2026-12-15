(()=>{
const navGroups=[
  ["Explore",[["Deep Dives","analysis-hub.html"],["League","league-statistics.html"],["Teams","team-statistics.html"],["Players","player-statistics.html"],["Compare","compare.html"],["Box scores","box-score-finder.html"]]],
  ["Deep Dives",[
    ["Fire coaching report","fire-coaching-report.html","Scouting"],
    ["Shot maps","scouting.html?view=shots","Scouting"],["Pick-and-roll coverage","scouting.html?view=coverage","Scouting"],["Player on/off","scouting.html?view=impact","Scouting"],
    ["Assist chemistry","assist-chemistry.html","Creation & personnel"],["Scoring distribution","scoring-distribution.html","Creation & personnel"],["Player dependency","player-dependency.html","Creation & personnel"],["Roster continuity","roster-continuity.html","Creation & personnel"],["Rotation compression","rotation-compression.html","Creation & personnel"],["Performance change","player-development.html","Creation & personnel"],
    ["Scoring runs","scoring-runs.html","Game patterns & outcomes"],["Margin Impact","game-state-performance.html","Game patterns & outcomes"],["Result Variance","performance-variance.html","Game patterns & outcomes"],["Win thresholds","win-thresholds.html","Game patterns & outcomes"],
    ["Kills","kills-analysis.html","Defence & late game"],["Late-game fouling","late-game-analysis.html","Defence & late game"],
    ["Time to first shot","possession-speed.html","Possessions & shots"],["After OREB","after-oreb-analysis.html","Possessions & shots"]
  ]]
];
const esc=s=>String(s??"").replace(/[&<>"']/g,m=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[m]));
const menuLinks=links=>{let section="";return links.map(([name,href,group])=>`${group&&group!==section?`<small>${section=group}</small>`:""}<a href="${href}">${name}</a>`).join("")};
const shell=document.createElement("header");shell.className="globalShell";shell.innerHTML=`<a class="globalBrand" href="analysis-hub.html"><span class="globalBrandMark"><img src="fire-mark.png" alt=""></span>WNBL Data</a><button class="globalMobileButton" type="button" aria-label="Open navigation">Menu</button><nav class="globalNav" aria-label="Primary">${navGroups.map(([label,links])=>`<details><summary>${label}</summary><div class="globalMenuPanel">${links.some(link=>link[2])?menuLinks(links):`<small>${label}</small>${menuLinks(links)}`}</div></details>`).join("")}<a class="globalDirect" href="compare.html">Compare</a><button class="globalSearchButton" type="button">Search</button></nav>`;
document.body.prepend(shell);
document.querySelectorAll('a[href="analysis-hub.html#players"]').forEach(a=>{a.href="player-statistics.html";a.textContent=a.textContent.replace("Player Lab","Player statistics")});
document.querySelectorAll('a[href="analysis-hub.html#teams"]').forEach(a=>{a.href="team-statistics.html";a.textContent=a.textContent.replace("Analysis Hub","Team statistics")});
shell.querySelector(".globalMobileButton").onclick=()=>shell.classList.toggle("mobileOpen");
const menuDetails=[...shell.querySelectorAll(".globalNav details")];menuDetails.forEach(menu=>menu.addEventListener("toggle",()=>{if(menu.open)menuDetails.forEach(other=>{if(other!==menu)other.open=false})}));
document.addEventListener("click",e=>{const insideMenu=e.target.closest?.(".globalNav details");if(!insideMenu)menuDetails.forEach(menu=>menu.open=false);if(!shell.contains(e.target))shell.classList.remove("mobileOpen")});
shell.querySelectorAll(".globalMenuPanel a").forEach(link=>link.addEventListener("click",()=>{menuDetails.forEach(menu=>menu.open=false);shell.classList.remove("mobileOpen")}));
document.addEventListener("keydown",e=>{if(e.key==="Escape"){menuDetails.forEach(menu=>menu.open=false);shell.classList.remove("mobileOpen")}});
const current=location.pathname.split("/").pop()||"analysis-hub.html";shell.querySelectorAll("a").forEach(a=>{const href=a.getAttribute("href")?.split("#")[0];if(href===current)a.setAttribute("aria-current","page")});
const carried=new URLSearchParams(location.search);[...carried.keys()].forEach(k=>{if(!["season","team"].includes(k))carried.delete(k)});if([...carried].length)shell.querySelectorAll('.globalMenuPanel a').forEach(a=>{if(/(analysis|connections|dependency|development|runs|tree|pressure|profiles|variance|context|game-state-performance|rotation-compression|scoring-distribution)\.html$/.test(a.getAttribute('href')||''))a.search=carried.toString()});
const search=document.createElement("div");search.className="siteSearch";search.innerHTML=`<div class="siteSearchPanel"><div class="siteSearchHead"><input type="search" placeholder="Search the site…" aria-label="Search the site"><button type="button">Close</button></div><div class="siteSearchTabs" role="tablist" aria-label="Search category">${["All","Players","Teams","Games","Deep Dives"].map((label,i)=>`<button type="button" role="tab" data-search-category="${label}" aria-selected="${i===0}">${label}</button>`).join("")}</div><div class="siteSearchResults"><p>Start typing to search the whole site.</p></div></div>`;document.body.append(search);
let searchIndex=globalThis.WNBL_SITE_INDEX||null,searchCategory="All";const input=search.querySelector("input"),results=search.querySelector(".siteSearchResults");
const openSearch=async()=>{search.classList.add("open");input.focus();if(!searchIndex){try{searchIndex=await fetch("site-index.json").then(r=>r.json())}catch{searchIndex=[]}}};
shell.querySelector(".globalSearchButton").onclick=openSearch;search.querySelector("button").onclick=()=>search.classList.remove("open");search.onclick=e=>{if(e.target===search)search.classList.remove("open")};document.addEventListener("keydown",e=>{if((e.metaKey||e.ctrlKey)&&e.key.toLowerCase()==="k"){e.preventDefault();openSearch()}if(e.key==="Escape")search.classList.remove("open")});
const searchGroup=type=>type==="Player"?"Players":type==="Team"?"Teams":type==="Game"?"Games":"Deep Dives";
const renderSearch=()=>{const q=input.value.trim().toLowerCase(),categoryRows=(searchIndex||[]).filter(x=>searchCategory==="All"||searchGroup(x.type)===searchCategory);if(!q){results.innerHTML=`<p>Search ${searchCategory==="All"?"players, teams, games or analysis":searchCategory.toLowerCase()}.</p>`;return}const hits=categoryRows.filter(x=>(x.title+" "+x.subtitle+" "+x.type).toLowerCase().includes(q)).slice(0,30);results.innerHTML=hits.length?hits.map(x=>`<a href="${esc(x.href)}"><small>${esc(x.type)}</small><b>${esc(x.title)}</b><span>${esc(x.subtitle||"")}</span></a>`).join(""):`<p>No matching ${searchCategory==="All"?"results":searchCategory.toLowerCase()}.</p>`};
input.oninput=renderSearch;search.querySelectorAll("[data-search-category]").forEach(tab=>tab.onclick=()=>{searchCategory=tab.dataset.searchCategory;search.querySelectorAll("[data-search-category]").forEach(button=>button.setAttribute("aria-selected",String(button===tab)));renderSearch()});
function wrapSettings(){const dock=document.querySelector(".controlDock");if(!dock||dock.closest(".viewSettings"))return;const details=document.createElement("details");details.className="viewSettings";const summary=document.createElement("summary");summary.textContent="Table Settings";details.append(summary);dock.before(details);details.append(dock);details.addEventListener("click",e=>e.stopPropagation())}
function cellText(cell){return cell?.innerText.replace(/\s+/g," ").trim()||""}
const presetRules={
  overview:/^(Team|Player|Team \/ season|Season|Date|Opponent|GP|Games|W|L|Record|MIN|Minutes|PTS|Points|Margin|Off PPP|Def PPP|Net PPP|FG%|eFG%|REB|AST|TO)$/i,
  shooting:/(Team|Player|Season|Date|Opponent|PTS|FG|2P|3P|FT|eFG|FGA|FTA|PiP|Shot)/i,
  rebounding:/(Team|Player|Season|Date|Opponent|REB|OREB|DREB|Rebound|After OREB)/i,
  possession:/(Team|Player|Season|Date|Opponent|Poss|PPP|TO|TOV|AST|Foul|Lead|Bench|Pace)/i,
  advanced:/(Team|Player|Season|PPP|%|Rate|Share|Saved|Expected|Entropy|HHI|Density|Lift|Clutch|Foul|PiP)/i
};
function visibleIndexes(table){return [...table.tHead?.rows[0]?.cells||[]].map((c,i)=>c.hidden?null:i).filter(i=>i!=null)}
function applyColumns(table,key){const heads=[...table.tHead?.rows[0]?.cells||[]],rule=presetRules[key];heads.forEach((h,i)=>{const show=key==="all"||i===0||rule?.test(cellText(h));[...table.rows].forEach(r=>{if(r.cells[i])r.cells[i].hidden=!show})})}
function csvExport(table){const rows=[...table.rows].map(r=>visibleIndexes(table).map(i=>`"${cellText(r.cells[i]).replaceAll('"','""')}"`).join(",")),blob=new Blob([rows.join("\n")],{type:"text/csv"}),a=document.createElement("a");a.href=URL.createObjectURL(blob);a.download=(document.title.split("—")[0].trim().replace(/\W+/g,"-").toLowerCase()||"wnbl-table")+".csv";a.click();URL.revokeObjectURL(a.href)}
function compareTray(){let tray=document.querySelector(".compareTray");if(tray)return tray;tray=document.createElement("aside");tray.className="compareTray";tray.innerHTML=`<div class="compareTrayHead"><strong>Comparison</strong><button type="button">Clear</button></div><div class="compareGrid"></div>`;document.body.append(tray);tray.querySelector("button").onclick=()=>{document.querySelectorAll(".compareSelected").forEach(r=>r.classList.remove("compareSelected"));tray.classList.remove("open")};return tray}
function updateCompare(table){const selected=[...table.tBodies].flatMap(b=>[...b.rows]).filter(r=>r.classList.contains("compareSelected")).slice(0,5),tray=compareTray(),grid=tray.querySelector(".compareGrid"),headers=[...table.tHead.rows[0].cells].map(cellText),vis=visibleIndexes(table);tray.classList.toggle("open",selected.length>0);grid.innerHTML=selected.map(r=>`<div class="compareCard"><b>${esc(cellText(r.cells[0]))}</b>${vis.slice(1,9).map(i=>`<div class="compareMetric"><span>${esc(headers[i])}</span><strong>${esc(cellText(r.cells[i]))}</strong></div>`).join("")}</div>`).join("")}
function enhanceTable(table){if(table.dataset.toolsReady)return;table.dataset.toolsReady="1";const wrap=table.closest(".tableWrap")||table.parentElement,tools=document.createElement("div");tools.className="tableTools";tools.innerHTML=`<label>Columns <select><option value="overview">Overview</option><option value="shooting">Shooting</option><option value="rebounding">Rebounding</option><option value="possession">Possession</option><option value="advanced">Advanced</option><option value="all" selected>All columns</option></select></label><details class="columnChooser"><summary>Choose columns</summary><div class="columnPanel"></div></details><button type="button" data-action="compare">Compare rows</button><button type="button" data-action="export">Export CSV</button><span class="tableCount">${table.tBodies[0]?.rows.length||0} rows</span>`;wrap.before(tools);const select=tools.querySelector("select"),panel=tools.querySelector(".columnPanel");select.onchange=()=>{applyColumns(table,select.value);[...panel.querySelectorAll("input")].forEach((x,i)=>x.checked=!table.tHead.rows[0].cells[i].hidden)};[...table.tHead?.rows[0]?.cells||[]].forEach((h,i)=>{const label=document.createElement("label");label.innerHTML=`<input type="checkbox" checked> ${esc(cellText(h))}`;label.querySelector("input").onchange=e=>[...table.rows].forEach(r=>{if(r.cells[i])r.cells[i].hidden=!e.target.checked});panel.append(label)});const compare=tools.querySelector('[data-action="compare"]');compare.onclick=()=>{compare.classList.toggle("active");table.classList.toggle("tableCompareMode");if(!compare.classList.contains("active")){table.querySelectorAll(".compareSelected").forEach(r=>r.classList.remove("compareSelected"));updateCompare(table)}};table.addEventListener("click",e=>{if(!table.classList.contains("tableCompareMode")||e.target.closest("a,button"))return;const row=e.target.closest("tbody tr");if(!row)return;const selected=table.querySelectorAll(".compareSelected").length;if(!row.classList.contains("compareSelected")&&selected>=5)return;row.classList.toggle("compareSelected");updateCompare(table)});tools.querySelector('[data-action="export"]').onclick=()=>csvExport(table)}
function enhanceTables(){document.querySelectorAll("table:not([data-comparison-table])").forEach(table=>{if(!table.dataset.toolsReady){const wrap=table.closest(".tableWrap")||table.parentElement;while(wrap.previousElementSibling?.classList?.contains("tableTools"))wrap.previousElementSibling.remove()}enhanceTable(table);if(!table.dataset.presetReady){table.dataset.presetReady="1";applyColumns(table,"all");const select=table.closest(".tableWrap")?.previousElementSibling?.querySelector?.("select");if(select)select.value="all"}})}
wrapSettings();enhanceTables();new MutationObserver(enhanceTables).observe(document.body,{childList:true,subtree:true});
window.WNBLCharts={
bars(el,items){el.innerHTML=`<div class="metricBars">${items.map(x=>`<div class="metricBar"><span>${esc(x.label)}</span><div class="metricBarTrack"><div class="metricBarFill" style="width:${Math.max(2,Math.min(100,x.value))}%"></div></div><span class="metricBarValue">${esc(x.display??x.value)}</span></div>`).join("")}</div>`},
line(el,items){if(!items.length){el.innerHTML="<p>No season trend available.</p>";return}const vals=items.map(x=>Number(x.value)||0),min=Math.min(...vals),max=Math.max(...vals),range=max-min||1,w=560,h=170,p=24,pts=items.map((x,i)=>({x:p+i*(w-2*p)/Math.max(1,items.length-1),y:h-p-(Number(x.value)-min)/range*(h-2*p),...x}));el.innerHTML=`<svg class="miniLine" viewBox="0 0 ${w} ${h}" role="img"><line class="grid" x1="${p}" y1="${h-p}" x2="${w-p}" y2="${h-p}"/><path class="series" d="${pts.map((q,i)=>(i?"L":"M")+q.x+" "+q.y).join(" ")}"/>${pts.map(q=>`<circle class="dot" cx="${q.x}" cy="${q.y}" r="4"/><text x="${q.x}" y="${h-6}" text-anchor="middle">${esc(q.label)}</text><text x="${q.x}" y="${q.y-9}" text-anchor="middle">${esc(q.display??Number(q.value).toFixed(1))}</text>`).join("")}</svg>`}
};
document.dispatchEvent(new Event("wnblchartsready"));
})();

(()=>{
const node=document.getElementById("profile-data")||document.getElementById("team-data");
if(!node)return;
let data;try{data=JSON.parse(node.textContent)}catch{return}
if(!data.analysis)return;
const esc=s=>String(s??"").replace(/[&<>"']/g,m=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[m]));
const fmt=(v,d=1)=>v==null||!Number.isFinite(Number(v))?"—":Number(v).toLocaleString(undefined,{minimumFractionDigits:d,maximumFractionDigits:d});
const pct=v=>v==null?"—":fmt(Number(v)*100,1)+"%";
const season=()=>{const select=document.getElementById("globalSeason")||document.getElementById("seasonSelect");return select?.value||""};
const profile=data.profiles?.[0],isPlayer=Boolean(document.getElementById("profile-data"));
const style=document.createElement("style");style.textContent=`.profileAnalysis{margin-top:40px}.profileAnalysis h2{font:500 36px Georgia,serif;margin:0}.profileAnalysis .analysisIntro{color:var(--muted,#63716e);font-size:12px;margin:4px 0 18px}.profileAnalysisCards{display:grid;grid-template-columns:repeat(5,minmax(140px,1fr));gap:1px;border:1px solid var(--line,#d8d3c7);border-radius:14px;overflow:auto;background:var(--line,#d8d3c7);margin:14px 0}.profileAnalysisCards div{min-width:140px;padding:16px;background:var(--card,#fffdf8)}.profileAnalysisCards span{display:block;color:var(--muted,#63716e);font-size:9px;font-weight:800;letter-spacing:.07em;text-transform:uppercase}.profileAnalysisCards strong{display:block;margin-top:7px;font:500 24px Georgia,serif}.profileAnalysisLinks{display:flex;flex-wrap:wrap;gap:8px;margin:14px 0 20px}.profileAnalysisLinks a{padding:8px 11px;border:1px solid var(--line,#d8d3c7);border-radius:999px;background:var(--card,#fffdf8);color:#176f5a;font-size:11px;font-weight:800;text-decoration:none}.profileAnalysis h3{margin:24px 0 9px;font:500 24px Georgia,serif}@media(max-width:700px){.profileAnalysisCards{grid-template-columns:1fr 1fr}}`;
document.head.append(style);
const section=document.createElement("section");section.className="section profileAnalysis";const anchor=document.querySelector(".insightGrid");if(!anchor)return;if(isPlayer)anchor.after(section);else{const content=document.querySelector("main.content"),note=content?.querySelector(":scope > .note,:scope > .source");note?note.before(section):content?.append(section)}
const link=(href,label)=>`<a href="${href}">${label} →</a>`;
function table(root,rows,cols){let key=cols[0].key,dir=1;const draw=()=>{const ordered=[...rows].sort((a,b)=>{const av=a[key],bv=b[key],cmp=typeof av==="number"&&typeof bv==="number"?av-bv:String(av??"").localeCompare(String(bv??""));return cmp*dir});root.innerHTML=`<div class="tableWrap"><table><thead><tr>${cols.map(c=>`<th data-key="${c.key}" title="${esc(c.help)}">${esc(c.label)}</th>`).join("")}</tr></thead><tbody>${ordered.map(r=>`<tr>${cols.map(c=>{const raw=r[c.key],shown=c.show?c.show(raw,r):esc(raw??"—");return `<td data-value="${esc(raw??"")}" class="${typeof raw==="number"?"num":""}">${shown}</td>`}).join("")}</tr>`).join("")}</tbody></table></div>`;root.querySelectorAll("th").forEach(th=>th.onclick=()=>{dir=key===th.dataset.key?-dir:-1;key=th.dataset.key;draw()})};draw()}
function renderPlayer(){const A=data.analysis||{},s=season(),creation=(A.creation||[]).filter(r=>!s||String(r.season)===s),connections=(A.connections||[]).filter(r=>!s||String(r.season)===s),development=(A.development||[]).filter(r=>!s||String(r.season)===s),latest=[...creation].sort((a,b)=>String(a.season).localeCompare(String(b.season))).at(-1);if(!latest&&!connections.length&&!development.length){section.hidden=true;return}section.hidden=false;const query=new URLSearchParams({season:s||latest?.season||"",team:latest?.team||profile.team||""}).toString();section.innerHTML=`<h2>Creation and connections</h2><p class="analysisIntro">Scoring, assisted scoring and action-created points from the event data.</p><div class="profileAnalysisCards"><div><span>Season shown</span><strong>${esc(latest?.season||s||"All")}</strong></div><div><span>Total points created</span><strong>${fmt(latest?.total_points_created,0)}</strong></div><div><span>Own points</span><strong>${fmt(latest?.points_scored,0)}</strong></div><div><span>Direct assist points</span><strong>${fmt(latest?.direct_assist_points_created,0)}</strong></div><div><span>Team creation share</span><strong>${pct(latest?.creation_dependency_share)}</strong></div></div><div class="profileAnalysisLinks">${link(`assist-chemistry.html?${query}`,"Assist chemistry")}${link(`player-development.html?${query}`,"Player development")}</div><h3>Creator–scorer connections</h3><div id="profileConnections"></div><h3>Season-to-season role change</h3><div id="profileDevelopment"></div>`;
const playerName=(name)=>{const slug=data.player_slugs?.[name];return slug?`<a href="player-${slug}.html">${esc(name)}</a>`:esc(name)};
table(section.querySelector("#profileConnections"),connections.map(r=>({...r,direction:r.assister_name===profile.name?"Created for":"Scored from",partner:r.assister_name===profile.name?r.scorer_name:r.assister_name})),[{key:"season",label:"Season",help:"WNBL season."},{key:"direction",label:"Direction",help:"Whether this player created the make or scored it."},{key:"partner",label:"Partner",help:"The player at the other end of the assisted make.",show:v=>playerName(v)},{key:"assisted_makes",label:"AST makes",help:"Made field goals connected by an assist."},{key:"points_created",label:"Points",help:"Points produced by the assisted makes."},{key:"connection_lift",label:"Lift",help:"Observed connection volume divided by the volume expected if creator and scorer shares were independent.",show:v=>fmt(v,2)+"×"},{key:"clutch_assisted_makes",label:"Clutch",help:"Assisted makes in the clutch-time definition used by the analysis."}]);
table(section.querySelector("#profileDevelopment"),development,[{key:"season",label:"Season",help:"WNBL season."},{key:"team",label:"Team",help:"Team represented in that season."},{key:"points_created",label:"AST points created",help:"Points scored directly from this player's recorded assists."},{key:"change_in_points_created",label:"Δ created",help:"Change in assist points created from the prior recorded season.",show:v=>(Number(v)>0?"+":"")+fmt(v,0)},{key:"scorer_partners",label:"Partners",help:"Different scorers assisted by this player."},{key:"play_types_created",label:"Play types",help:"Different recorded play types on assisted makes."},{key:"assisted_make_share",label:"Assisted FG share",help:"Share of the player's made field goals that were assisted.",show:pct}]);
}
function renderTeam(){const A=data.analysis||{},s=season(),filter=rows=>(rows||[]).filter(r=>!s||String(r.season)===s),dependence=filter(A.dependence),runs=filter(A.runs),pressure=filter(A.score_pressure),quarters=filter(A.quarter_profiles),variance=filter(A.sustainability),continuity=filter(A.continuity),rotations=filter(A.rotation),latest=[...dependence].sort((a,b)=>String(a.season).localeCompare(String(b.season))).at(-1),run=[...runs].sort((a,b)=>String(a.season).localeCompare(String(b.season))).at(-1),stable=[...variance].sort((a,b)=>String(a.season).localeCompare(String(b.season))).at(-1),retained=[...continuity].sort((a,b)=>String(a.season).localeCompare(String(b.season))).at(-1),rotation=[...rotations].sort((a,b)=>String(a.season).localeCompare(String(b.season))).at(-1);if(!latest&&!run&&!rotation&&!pressure.length){section.hidden=true;return}section.hidden=false;const shownSeason=s||latest?.season||run?.season||retained?.season||rotation?.season||"",query=new URLSearchParams({season:shownSeason,team:rotation?.team||profile.dataset_name||profile.name||latest?.team||run?.team||retained?.team}).toString(),playerName=name=>{const slug=data.player_slugs?.[name];return slug?`<a href="player-${slug}.html">${esc(name)}</a>`:esc(name)};section.innerHTML=`<h2>Team analysis</h2><p class="analysisIntro">Roster continuity, rotation concentration, creation, scoring runs and efficiency by game state for the selected season.</p><div class="profileAnalysisCards"><div><span>Season shown</span><strong>${esc(shownSeason||"All")}</strong></div><div><span>Prior MIN retained</span><strong>${pct(retained?.prior_minutes_retained)}</strong></div><div><span>First-five record</span><strong>${retained?retained.early_wins+"–"+retained.early_losses:"—"}</strong></div><div><span>Top 5 MIN%</span><strong>${pct(rotation?.average_top5_share)}</strong></div><div><span>Players used</span><strong>${fmt(rotation?.average_players_used,1)}</strong></div><div><span>Leading creator</span><strong>${playerName(latest?.leading_creator||"—")}</strong></div><div><span>Creator share</span><strong>${pct(latest?.creation_dependency_share)}</strong></div><div><span>8–0 runs / game</span><strong>${fmt(run?.runs_per_game,2)}</strong></div><div><span>Wins +/- expected</span><strong>${fmt(stable?.wins_above_expected,1)}</strong></div><div><span>Top 7 MIN%</span><strong>${pct(rotation?.average_top7_share)}</strong></div></div><div class="profileAnalysisLinks">${link(`roster-continuity.html?${query}`,"Roster continuity")}${link(`rotation-compression.html?${query}`,"Rotation compression")}${link(`scoring-distribution.html?${query}`,"Scoring distribution")}${link(`player-dependency.html?${query}`,"Player dependency")}${link(`scoring-runs.html?${query}`,"Scoring runs")}${link(`game-state-performance.html?${query}`,"Margin Impact")}${link(`performance-variance.html?${query}`,"Result Variance")}</div><h3>Efficiency by score state</h3><div id="teamPressure"></div><h3>Quarter profile</h3><div id="teamQuarters"></div>`;
table(section.querySelector("#teamPressure"),pressure,[{key:"season",label:"Season",help:"WNBL season."},{key:"score_state",label:"Score state",help:"Whether the team was leading, tied or trailing."},{key:"margin_band",label:"Margin",help:"Score-margin band for these possessions."},{key:"possessions",label:"Poss",help:"Recorded offensive possessions in this state."},{key:"ppp",label:"PPP",help:"Points scored per possession.",show:v=>fmt(v,3)},{key:"turnover_rate",label:"TOV%",help:"Turnovers divided by possessions.",show:pct},{key:"oreb_extension_rate",label:"2CP Pos rate",help:"Share of possessions that continued after an offensive rebound.",show:pct}]);
table(section.querySelector("#teamQuarters"),quarters,[{key:"season",label:"Season",help:"WNBL season."},{key:"period",label:"Period",help:"Regulation quarter number or overtime period."},{key:"possessions",label:"Poss",help:"Recorded offensive possessions."},{key:"points",label:"PTS",help:"Points scored in the period."},{key:"ppp",label:"PPP",help:"Points scored per possession.",show:v=>fmt(v,3)},{key:"turnover_rate",label:"TOV%",help:"Turnovers divided by possessions.",show:pct},{key:"oreb_extension_rate",label:"2CP Pos rate",help:"Share of possessions that continued after an offensive rebound.",show:pct}]);
}
const render=isPlayer?renderPlayer:renderTeam;render();
["globalSeason","seasonSelect"].forEach(id=>document.getElementById(id)?.addEventListener("change",()=>setTimeout(render)));
})();

(() => {
  const file = location.pathname.split('/').pop();
  const family = /^(team|player|box-score)-/.exec(file)?.[1];
  const id = {team:'team-data', player:'profile-data', 'box-score':'game-data'}[family];
  if (!id || !document.getElementById(id)) return;
  const payload = JSON.parse(document.getElementById(id).textContent);
  const profile = payload.profiles?.length === 1 ? payload.profiles[0] : null;
  if (family !== 'box-score' && !profile) return;
  const main = document.querySelector('main');
  if (!main) return;
  const links = document.createElement('nav');
  links.setAttribute('aria-label','Scouting shortcuts');
  links.style.cssText = 'display:flex;flex-wrap:wrap;gap:1rem;padding:10px 4vw;font:600 14px system-ui;background:var(--purple-pale,#f5f0fa)';
  main.before(links);
  function update() {
    links.replaceChildren();
    const selected = document.querySelector('#globalSeason')?.value || document.querySelector('#seasonSelect')?.value;
    const seasons = (profile?.season_stats || []).slice().sort((a,b)=>String(b.season).localeCompare(String(a.season)));
    const current = seasons.find(r=>r.season===selected) || seasons[0];
    const season = payload.season || current?.season;
    if (!globalThis.WNBL_SCOUTING_SEASONS?.shots.includes(season)) { links.hidden=true; links.style.display='none'; return; }
    links.hidden=false; links.style.display='flex';
    const team = family==='box-score' ? payload.team_1 : family==='player' ? current.team : profile.name;
    const teamName = /canberra|capitals/i.test(team) ? 'UCC' : team;
    const add = (view,label) => {
      const query = new URLSearchParams({view,season,team:teamName});
      if (family==='player') query.set('player',profile.name);
      if (family==='box-score') query.set('game',String(payload.game_id));
      const link = document.createElement('a');
      link.href='scouting.html?'+query;
      link.textContent=label;
      link.style.color='var(--purple-dark,#513272)';
      links.append(link);
    };
    add('shots',family==='box-score'?'Game shot map':'Shot map');
    if (family==='team' && globalThis.WNBL_SCOUTING_SEASONS.coverage.includes(season)) add('coverage','Pick-and-roll coverage');
    if (family!=='box-score' && globalThis.WNBL_SCOUTING_SEASONS.impact.includes(season)) add('impact','Possession-based player on/off');
  }
  update();
  document.addEventListener('change',e=>{if (['globalSeason','seasonSelect'].includes(e.target.id)) update();});
})();

// Carry the current player/team and season into the comparison workspace.
(() => {
  const file = location.pathname.split('/').pop();
  const playerNode = document.getElementById('profile-data');
  const teamNode = document.getElementById('team-data');
  const mode = playerNode || file === 'player-statistics.html' ? 'players'
    : teamNode || file === 'team-statistics.html' ? 'teams'
    : file === 'league-statistics.html' ? 'seasons' : null;
  const main = document.querySelector('main');
  if (!mode || !main) return;
  let profile;
  try { const profiles = JSON.parse((playerNode || teamNode)?.textContent || '{}').profiles; profile = profiles?.length === 1 ? profiles[0] : null; } catch { return; }
  const link = document.createElement('a');
  link.className = 'comparisonShortcut';
  link.style.cssText = 'display:block;padding:14px 4vw;font-size:14px;font-weight:700';
  link.textContent = mode === 'seasons' ? 'Compare league seasons' : profile ? 'Compare this ' + (mode === 'players' ? 'player' : 'team') : 'Compare ' + mode;
  main.before(link);
  const update = () => {
    const selected = document.querySelector('#globalSeason, #seasonSelect, #seasonFilter, #season')?.value;
    const season = selected || profile?.season_stats.map(row => row.season).sort().at(-1);
    const query = new URLSearchParams({mode});
    if (profile && season) query.append('pick', profile.slug + '|' + season);
    else if (mode === 'seasons' && season) query.append('pick', season);
    else if (season) query.set('season', season);
    link.href = 'compare.html?' + query;
  };
  update();
  document.addEventListener('change', update);
})();
