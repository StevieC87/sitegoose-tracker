const W=/^#[0-9a-f]{6}$/i,N=(e,t)=>W.test(e||"")?e:t,I="#111827",R="#f9fafb",X=e=>{const[t,o,a]=[1,3,5].map(i=>{const s=parseInt(e.slice(i,i+2),16)/255;return s<=.03928?s/12.92:((s+.055)/1.055)**2.4});return .2126*t+.7152*o+.0722*a},V=(e,t)=>{const[o,a]=[X(e),X(t)].sort((i,s)=>s-i);return(o+.05)/(a+.05)},oe=e=>V(e,I)>=V(e,R)?I:R,Z=e=>{const t=W.test(e.background||"")?e.background:"";if(!t)return e.theme==="dark"?{deep:!0,bg:I,fg:R,line:"#374151",faint:"#1f2937",fieldLine:"#4b5563",field:"#1f2937",mute:"#1f2937",chip:"#00000066"}:{deep:!1,bg:"#ffffff",fg:I,line:"#e5e7eb",faint:"#f3f4f6",fieldLine:"#d1d5db",field:"#ffffff",mute:"#f3f4f6",chip:"#ffffffcc"};const o=oe(t),a=o===R;return{deep:a,bg:t,fg:o,line:a?"rgba(255,255,255,.22)":"rgba(0,0,0,.14)",faint:a?"rgba(255,255,255,.10)":"rgba(0,0,0,.06)",fieldLine:a?"rgba(255,255,255,.34)":"rgba(0,0,0,.24)",field:a?"rgba(255,255,255,.08)":"rgba(255,255,255,.72)",mute:a?"rgba(255,255,255,.12)":"rgba(0,0,0,.07)",chip:a?"rgba(0,0,0,.4)":"rgba(255,255,255,.85)"}},D=["class","data-theme","data-bs-theme"],ne=()=>{for(const e of[document.documentElement,document.body]){if(!e)continue;const t=D.flatMap(o=>o==="class"?[...e.classList]:[e.getAttribute(o)]);if(t.includes("dark"))return!0;if(t.includes("light"))return!1}return!!window.matchMedia?.("(prefers-color-scheme: dark)").matches},ae=/^rgba?\(([\d.]+), ([\d.]+), ([\d.]+)(?:, ([\d.]+))?\)$/,G=(e,t)=>{if(!e)return"";t.style.color="",t.style.color=e;const o=t.style.color&&ae.exec(getComputedStyle(t).color);return!o||o[4]!==void 0&&Number(o[4])<1?"":`#${o.slice(1,4).map(a=>Math.min(255,Math.round(Number(a))).toString(16).padStart(2,"0")).join("")}`},ie=e=>{const t=e.replace(/[{};<>\\/\n\r]/g,"").slice(0,300).trim();return t.split('"').length%2&&t.split("'").length%2?t:""},se=/^-?[A-Za-z_][A-Za-z0-9_-]{0,39}$/,re=e=>typeof e=="string"?e.trim().split(/\s+/).filter(t=>se.test(t)).slice(0,5):[],de=(e,t,o,a,i)=>{t.setAttribute("data-sg-widget",e);for(const c of re(a.css_class))t.classList.add(c);const s=document.createElement("i");s.hidden=!0,o.append(s);let b="",f=!1;const l=()=>{if(t.isConnected)f=!0;else if(f)return M();const c=t.isConnected?getComputedStyle(t):null,$=p=>c?c.getPropertyValue(p).trim():"",w=G($("--sg-bg"),s),d=G($("--sg-accent"),s),x=ie($("--sg-font")),k={...a,theme:a.theme==="auto"?ne()?"dark":"light":a.theme,...w&&{background:w},...d&&{color:d}},S=JSON.stringify([k,x]);S!==b&&(b=S,i(k,x))},m=window.matchMedia?.("(prefers-color-scheme: dark)");m?.addEventListener?.("change",l);const y=typeof MutationObserver=="function"?new MutationObserver(l):null;document.documentElement&&y?.observe(document.documentElement,{attributes:!0,attributeFilter:[...D,"style"]}),document.body&&y?.observe(document.body,{attributes:!0,attributeFilter:D}),document.readyState!=="complete"&&window.addEventListener("load",l);function M(){m?.removeEventListener?.("change",l),y?.disconnect(),window.removeEventListener("load",l)}return l(),{update:l,stop:M}},j={zoom:"opacity: 0; transform: scale(.92);",fade:"opacity: 0;",up:"opacity: 0; transform: translateY(48px);",down:"opacity: 0; transform: translateY(-48px);",side:"opacity: 0; transform: translateX(64px);",none:""},B={normal:[400,220],quick:[240,150],slow:[650,360]},J={light:".2",dark:".7"},P=(e,t)=>typeof t=="string"&&Object.prototype.hasOwnProperty.call(e,t),le=(e,t)=>{const o=e&&typeof e=="object"?e:{},a=P(j,o.in)?o.in:P(j,t)?t:"zoom";return{in:a,out:P(j,o.out)?o.out:a,speed:P(B,o.speed)?o.speed:"normal",shade:P(J,o.shade)?J[o.shade]:"",blur:o.blur===!0,outside:typeof o.close_outside=="boolean"?o.close_outside:null,nudge:o.nudge===!0}},Q=(e,t)=>e==="side"&&t?j.side.replace("64px","-64px"):j[e],ce=(e,{box:t,shade:o="",dim:a="",left:i=!1,sheet:s=!1})=>{const[b,f]=B[e.speed],l=o?`${t}, ${o}`:t,m=o?`${t}.out, ${o}.out`:`${t}.out`;return`
  ${e.in==="none"?`${l} { animation: none; }`:`${t} { animation: sg-in ${b}ms cubic-bezier(.2,.8,.2,1) backwards; }
  ${o?`${o} { animation: sg-fade-in ${Math.round(b*.75)}ms ease-out backwards; }`:""}`}
  ${e.out==="none"?`${m} { animation: none; }`:`${t}.out { animation: sg-out ${f}ms ease-in forwards; }
  ${o?`${o}.out { animation: sg-fade-out ${f}ms ease-in forwards; }`:""}`}
  ${a&&(e.shade||e.blur)?`${a} { ${e.shade?`background: rgba(0,0,0,${e.shade});`:""}${e.blur?" -webkit-backdrop-filter: blur(4px); backdrop-filter: blur(4px);":""} }`:""}
  @keyframes sg-in { from { ${Q(e.in,i)} } }
  @keyframes sg-out { to { ${Q(e.out,i)} } }
  @keyframes sg-fade-in { from { opacity: 0; } }
  @keyframes sg-fade-out { to { opacity: 0; } }
  @keyframes sg-rise { from { transform: translateY(100%); } }
  @keyframes sg-sink { to { transform: translateY(100%); } }
  ${s?`@media (max-width: 600px) {
    ${e.in==="none"?"":`${t} { animation-name: sg-rise; }`}
    ${e.out==="none"?"":`${t}.out { animation-name: sg-sink; }`}
  }`:""}
  @media (prefers-reduced-motion: reduce) {
    ${e.in==="none"?"":`${l} { animation-name: sg-fade-in; animation-duration: 150ms; }`}
    ${e.out==="none"?"":`${m} { animation-name: sg-fade-out; animation-duration: 150ms; }`}
  }`},xe=e=>`
  .nudge { animation: sg-nudge .9s ease-in-out 1; }
  @keyframes sg-nudge { 20%, 60% { translate: ${e}; } 40%, 80% { translate: 0 0; } }
  @media (prefers-reduced-motion: reduce) { .nudge { animation: none; } }`,ee=new Set,ge=(e,t)=>{ee.has(t)||(ee.add(t),setTimeout(()=>{e.isConnected&&!e.hidden&&!e.closest?.("[hidden]")&&e.classList.add("nudge")},4e3))},pe=(e,t,o)=>{for(const i of t)i?.classList.add("out");if(e.out==="none")return o();const a=window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;setTimeout(o,a?160:B[e.speed][1]+10)},K=e=>/^https?:\/\//i.test(e||"")?e:"",ue='system-ui, -apple-system, "Segoe UI", Roboto, sans-serif',q=e=>`font: 14px/1.45 ${e||ue};`,n=(e,t={},o=[])=>{const a=document.createElement(e);for(const[i,s]of Object.entries(t))s===void 0||s===!1||(i==="text"?a.textContent=s:i.startsWith("on")?a.addEventListener(i.slice(2),s):a.setAttribute(i,s===!0?"":s));for(const i of o)a.append(i);return a};function fe(e,t=""){try{if(!(e instanceof ShadowRoot))throw new Error("no shadow root");const o=new CSSStyleSheet;return o.replaceSync(t),e.adoptedStyleSheets=[...e.adoptedStyleSheets,o],{set textContent(a){o.replaceSync(a)}}}catch{const o=document.createElement("style");return o.textContent=t,e.append(o),o}}function H(e,t){const o=document.createElement("div");o.setAttribute("data-noanalytics","");const a=o.attachShadow({mode:"open"}),i=fe(a),s=de("notice",o,a,e,(b,f)=>{i.textContent=`:host { all: initial; } [hidden] { display: none !important; } ${t(b,f)}`});return{host:o,root:a,site:s}}function Y(e){const t=new Date(e).getTime()-Date.now();if(!(t>0))return null;const o=Math.floor(t/1e3);return{d:Math.floor(o/86400),h:Math.floor(o%86400/3600),m:Math.floor(o%3600/60),s:o%60}}const U="--analytics-notice-bottom";export function renderBar(e,t){if(e.countdown&&e.ends_at&&!Y(e.ends_at))return null;const o=e.look||{},a=N(o.color,"#111827"),i=N(o.text_color,"#ffffff"),s=o.position==="bottom",{host:b,root:f,site:l}=H(o,(d,x)=>`
    .bar {
      box-sizing: border-box; ${q(x)} display: flex; flex-wrap: wrap; align-items: center; justify-content: center;
      gap: 8px 16px; width: 100%; padding: 10px 48px; background: ${a}; color: ${i}; text-align: center; position: relative;
      ${s?"position: fixed; z-index: 2147482000; left: 0; right: 0; bottom: 0; box-shadow: 0 -6px 24px rgba(0,0,0,.14); animation: up .35s ease-out;":"animation: down .35s ease-out;"}
    }
    @keyframes down { from { transform: translateY(-100%); opacity: 0; } }
    @keyframes up { from { transform: translateY(100%); opacity: 0; } }
    @media (prefers-reduced-motion: reduce) { .bar { animation: none; } }
    .text { font-weight: 600; letter-spacing: .01em; }
    .extras { display: inline-flex; flex-wrap: wrap; align-items: center; justify-content: center; gap: 8px 12px; }
    .code {
      display: inline-flex; align-items: center; gap: 6px; padding: 3px 3px 3px 10px; border: 1.5px dashed ${i}aa; border-radius: 7px;
      font-family: ui-monospace, SFMono-Regular, Menlo, monospace; font-weight: 700; letter-spacing: .06em;
    }
    .copy {
      border: 0; border-radius: 5px; padding: 3px 9px; background: ${i}2e; color: inherit;
      font: 600 12px/1.5 system-ui, -apple-system, sans-serif; letter-spacing: 0; cursor: pointer; transition: background .15s;
    }
    .copy:hover { background: ${i}47; }
    .time { display: inline-flex; align-items: center; gap: 4px; font-variant-numeric: tabular-nums; }
    .time-label { margin-right: 2px; font-size: 12px; opacity: .85; }
    .seg {
      display: inline-flex; align-items: baseline; gap: 1px; min-width: 30px; justify-content: center; padding: 3px 5px;
      border-radius: 5px; background: ${i}24; font-weight: 700;
    }
    .seg small { font-size: 10px; font-weight: 600; opacity: .8; }
    .cta {
      display: inline-flex; align-items: center; gap: 6px; padding: 7px 16px; border-radius: 7px; background: ${i}; color: ${a};
      font-weight: 700; text-decoration: none; white-space: nowrap; transition: transform .15s, box-shadow .15s;
    }
    .cta:hover { transform: translateY(-1px); box-shadow: 0 4px 12px rgba(0,0,0,.18); }
    .cta:focus-visible, .copy:focus-visible, .x:focus-visible { outline: 2px solid ${i}; outline-offset: 2px; }
    .x {
      position: absolute; right: 8px; top: 50%; transform: translateY(-50%); width: 32px; height: 32px; border: 0; border-radius: 50%;
      background: none; color: inherit; opacity: .7; cursor: pointer; font-size: 16px; line-height: 1;
    }
    .x:hover { opacity: 1; background: ${i}1f; }
    @media (max-width: 600px) {
      .bar { gap: 8px; padding: 9px 40px 9px 14px; font-size: 13px; }
      .x { right: 4px; top: 6px; transform: none; }
      .time-label { display: none; }
      .seg { min-width: 26px; padding: 2px 4px; }
      .cta { padding: 6px 12px; }
    }
  `),m=n("div",{class:"bar",part:"box",role:"region","aria-label":e.name||"Announcement"});m.append(n("span",{class:"text",part:"title",text:e.text||""}));const y=n("span",{class:"extras"});if(e.coupon){const d=n("button",{class:"copy",type:"button",text:"Copy","aria-label":`Copy code ${e.coupon}`});d.addEventListener("click",async()=>{try{await navigator.clipboard.writeText(e.coupon),t.copy?.(),d.textContent="Copied \u2713",setTimeout(()=>{d.textContent="Copy"},2e3)}catch{}}),y.append(n("span",{class:"code"},[n("span",{text:e.coupon}),d]))}let M=null,c=null;if(e.countdown&&e.ends_at){const d=n("span",{class:"time",role:"timer","aria-live":"off"}),x=p=>String(p).padStart(2,"0"),k=(p,r)=>n("span",{class:"seg"},[document.createTextNode(p),n("small",{text:r})]),S=()=>{const p=Y(e.ends_at);if(!p)return w();d.replaceChildren(n("span",{class:"time-label",text:"Ends in"}),...p.d?[k(p.d,"d")]:[],k(x(p.h),"h"),k(x(p.m),"m"),k(x(p.s),"s"))};S(),M=setInterval(S,1e3),y.append(d)}const $=K(e.link_url);$&&e.link_label&&y.append(n("a",{class:"cta",part:"button",href:$,onclick:()=>t.click()},[n("span",{text:e.link_label}),n("span",{"aria-hidden":"true",text:"\u2192"})])),y.childNodes.length&&m.append(y),e.dismissible!==!1&&m.append(n("button",{class:"x",type:"button","aria-label":"Close",title:"Close",text:"\u2715",onclick:()=>{w(),t.close()}})),f.append(m);function w(){clearInterval(M),c?.disconnect(),l.stop(),b.remove(),s&&(document.body.style.removeProperty("padding-bottom"),document.documentElement.style.removeProperty(U))}if(s){document.body.append(b);const d=parseFloat(getComputedStyle(document.body).paddingBottom)||0;c=new ResizeObserver(()=>{const x=m.offsetHeight;document.body.style.paddingBottom=`${d+x}px`,document.documentElement.style.setProperty(U,`${x}px`)}),c.observe(m)}else document.body.prepend(b);return l.update(),w}const me=()=>{const e=document.createElementNS("http://www.w3.org/2000/svg","svg");e.setAttribute("viewBox","0 0 16 16"),e.setAttribute("fill","currentColor"),e.setAttribute("aria-hidden","true");const t=document.createElementNS("http://www.w3.org/2000/svg","path");return t.setAttribute("d","M7.66 1.3a.36.36 0 0 1 .68 0l1.1 3.2a2 2 0 0 0 1.24 1.25l3.2 1.1a.36.36 0 0 1 0 .68l-3.2 1.1a2 2 0 0 0-1.24 1.24l-1.1 3.2a.36.36 0 0 1-.68 0l-1.1-3.2a2 2 0 0 0-1.25-1.24l-3.2-1.1a.36.36 0 0 1 0-.68l3.2-1.1A2 2 0 0 0 6.56 4.5z"),e.append(t),e};export function renderChangelog(e,t){const o=e.look||{},a=o.position==="left",{host:i,root:s,site:b}=H(o,(r,_)=>{const g=N(r.color,"#2563eb"),u=Z(r),C=q(_);return`
    .launch {
      position: fixed; z-index: 2147482000; bottom: calc(16px + var(${U}, 0px)); ${a?"left":"right"}: 16px;
      box-sizing: border-box; ${C} display: inline-flex; align-items: center; gap: 8px; padding: 10px 14px 10px 16px;
      border: 0; border-radius: 999px; cursor: pointer; background: ${g}; color: #fff; font-weight: 600;
      box-shadow: 0 6px 20px rgba(0,0,0,.2); transition: transform .15s, box-shadow .15s, bottom .2s;
    }
    .launch:hover { transform: translateY(-2px); box-shadow: 0 10px 26px rgba(0,0,0,.24); }
    .launch:focus-visible { outline: 2px solid ${g}; outline-offset: 3px; }
    .launch svg { width: 16px; height: 16px; }
    .badge {
      min-width: 20px; height: 20px; padding: 0 6px; box-sizing: border-box; border-radius: 999px; background: #fff; color: ${g};
      font-size: 12px; font-weight: 700; line-height: 20px; text-align: center;
    }
    .shade { position: fixed; z-index: 2147483000; inset: 0; background: rgba(0,0,0,.35); animation: fade .25s ease-out; }
    @keyframes fade { from { opacity: 0; } }
    @keyframes slide { from { transform: translateX(${a?"-":""}100%); } }
    @media (prefers-reduced-motion: reduce) { .shade, .panel { animation: none !important; } }
    .panel {
      position: fixed; z-index: 2147483001; top: 0; bottom: 0; ${a?"left":"right"}: 0; width: 400px; max-width: 100%;
      box-sizing: border-box; display: flex; flex-direction: column; ${C}
      background: ${u.bg}; color: ${u.fg}; box-shadow: 0 0 40px rgba(0,0,0,.25);
      animation: slide .3s cubic-bezier(.2,.8,.2,1);
    }
    .head { border-top: 4px solid ${g}; }
    .head { display: flex; align-items: center; gap: 12px; padding: 16px 20px; border-bottom: 1px solid ${u.line}; }
    .title { flex: 1; margin: 0; font-size: 18px; font-weight: 700; }
    .x { border: 0; background: none; color: inherit; opacity: .6; cursor: pointer; font-size: 18px; line-height: 1; padding: 4px; }
    .x:hover, .x:focus-visible { opacity: 1; }
    .list { flex: 1; overflow-y: auto; margin: 0; padding: 4px 20px 20px; list-style: none; }
    .entry { padding: 16px 0; border-bottom: 1px solid ${u.faint}; }
    .entry:last-child { border-bottom: 0; }
    .meta { display: flex; align-items: center; gap: 8px; margin-bottom: 6px; font-size: 12px; opacity: .7; }
    .label { padding: 1px 8px; border-radius: 999px; background: ${g}22; color: ${u.deep?"#fff":g}; font-weight: 700; opacity: 1; }
    .new { width: 8px; height: 8px; border-radius: 50%; background: ${g}; }
    .entry h3 { margin: 0 0 4px; font-size: 15px; font-weight: 700; }
    .shot {
      display: block; width: 100%; height: auto; margin: 4px 0 10px; border-radius: 8px;
      border: 1px solid ${u.line}; background: ${u.mute};
    }
    .entry p { margin: 0 0 8px; white-space: pre-wrap; opacity: .85; }
    .more { color: ${u.deep?"#93c5fd":g}; font-weight: 600; text-decoration: none; }
    .more:hover { text-decoration: underline; }
  `}),f=new Set(t.unread),l=e.button_text||"What's new",m=n("span",{class:"badge","aria-hidden":"true",hidden:!f.size,text:String(f.size)}),y=e.launcher==="custom"?null:n("button",{class:"launch",type:"button","aria-label":f.size?`${l}, ${f.size} new`:l,onclick:()=>S()},[me(),n("span",{text:l}),m]);y&&s.append(y);const M=r=>{try{return new Date(r).toLocaleDateString(void 0,{day:"numeric",month:"short",year:"numeric"})}catch{return""}},c=n("div",{class:"shade",part:"backdrop",hidden:!0,onclick:()=>p()}),$=n("ul",{class:"list"}),w=n("div",{class:"panel",part:"box",role:"dialog","aria-modal":"true","aria-labelledby":"t",hidden:!0},[n("div",{class:"head"},[n("p",{class:"title",part:"title",id:"t",text:e.title||"What's new"}),n("button",{class:"x",type:"button","aria-label":"Close",title:"Close",text:"\u2715",onclick:()=>p()})]),$]);s.append(c,w);const d=()=>{$.replaceChildren(...(e.entries||[]).map(r=>{const _=K(r.link_url),g=r.image?t.imageUrl?.(r.image):"",u=g?n("img",{class:"shot",src:g,alt:r.image.alt||"",loading:"lazy",decoding:"async",width:r.image.width,height:r.image.height,onerror:()=>u.remove()}):null;return n("li",{class:"entry"},[n("div",{class:"meta"},[...f.has(r.id)?[n("span",{class:"new",title:"New"})]:[],...r.label?[n("span",{class:"label",text:r.label})]:[],n("time",{datetime:r.date,text:M(r.date)})]),n("h3",{text:r.title}),...u?[u]:[],...r.body?[n("p",{text:r.body})]:[],..._?[n("a",{class:"more",href:_,target:"_blank",rel:"noopener",text:"Read more \u2192",onclick:()=>t.click()})]:[]])}))},x=r=>{if(r.key==="Escape"&&p(),r.key!=="Tab")return;const _=[...w.querySelectorAll("button, a[href]")],g=_[0],u=_[_.length-1],C=s.activeElement;(r.shiftKey?C===g||!w.contains(C):C===u||!w.contains(C))&&(r.preventDefault(),(r.shiftKey?u:g).focus())};let k=null;function S(){w.hidden&&(k=document.activeElement,d(),c.hidden=!1,w.hidden=!1,w.querySelector(".x").focus({preventScroll:!0}),document.addEventListener("keydown",x,!0),t.opened())}function p(){c.hidden=!0,w.hidden=!0,document.removeEventListener("keydown",x,!0),f.clear(),m.hidden=!0,y?.setAttribute("aria-label",l),(k===i?y:k)?.focus?.({preventScroll:!0})}return document.body.append(i),b.update(),{open:S,remove:()=>{document.removeEventListener("keydown",x,!0),b.stop(),i.remove()}}}export function renderPopup(e,t){const o=e.look||{},a=N(o.text_color,"#ffffff"),i=["full","corner"].includes(e.size)?e.size:"modal",s=o.position==="left",b=le(e.motion,e.animation),f=e.image&&t.image?t.image:"";let l=f?e.layout||"top":"text";const{host:m,root:y,site:M}=H(o,(h,E)=>{const v=N(h.color,"#111827"),z=Z(h),{bg:L,fg:O}=z;return`
    .shade { position: fixed; z-index: 2147483000; inset: 0; background: rgba(0,0,0,.55); }
    .wrap {
      position: fixed; z-index: 2147483001; inset: 0; display: flex; align-items: center; justify-content: center;
      padding: 16px; box-sizing: border-box; pointer-events: none;
    }
    .pop {
      position: relative; box-sizing: border-box; ${q(E)} pointer-events: auto; display: flex; flex-direction: column;
      width: 520px; max-width: 100%; max-height: 100%; overflow: hidden auto; border-radius: 16px;
      background: ${L}; color: ${O}; box-shadow: 0 24px 64px rgba(0,0,0,.32);
    }

    .media { display: block; flex: none; background: ${z.mute}; }
    .media img { display: block; width: 100%; height: 100%; object-fit: cover; }
    .content { display: flex; flex-direction: column; gap: 12px; padding: 28px; }
    h2 { margin: 0; font-size: 24px; line-height: 1.2; font-weight: 800; letter-spacing: -.01em; }
    .body { margin: 0; white-space: pre-wrap; opacity: .85; font-size: 15px; }
    .extras { display: flex; flex-wrap: wrap; align-items: center; gap: 10px 14px; margin-top: 4px; }
    .code {
      display: inline-flex; align-items: center; gap: 8px; padding: 4px 4px 4px 12px; border: 1.5px dashed currentColor; border-radius: 8px;
      font-family: ui-monospace, SFMono-Regular, Menlo, monospace; font-weight: 700; letter-spacing: .06em;
    }
    .copy {
      border: 0; border-radius: 6px; padding: 4px 10px; background: ${v}; color: ${a};
      font: 600 12px/1.5 system-ui, -apple-system, sans-serif; letter-spacing: 0; cursor: pointer;
    }
    .time { display: inline-flex; gap: 4px; font-variant-numeric: tabular-nums; }
    .seg {
      display: inline-flex; align-items: baseline; gap: 1px; min-width: 34px; justify-content: center; padding: 4px 6px;
      border-radius: 6px; background: ${z.faint}; font-weight: 700;
    }
    .seg small { font-size: 10px; font-weight: 600; opacity: .7; }
    .cta {
      display: flex; align-items: center; justify-content: center; gap: 6px; padding: 13px 22px; border-radius: 10px;
      background: ${v}; color: ${a}; font-weight: 700; font-size: 15px; text-decoration: none;
      transition: transform .15s, box-shadow .15s;
    }
    .cta:hover { transform: translateY(-1px); box-shadow: 0 6px 18px rgba(0,0,0,.2); }
    .cta:focus-visible, .copy:focus-visible, .x:focus-visible, .whole:focus-visible { outline: 2px solid ${v}; outline-offset: 2px; }
    .x {
      position: absolute; z-index: 2; top: 10px; right: 10px; width: 34px; height: 34px; border: 0; border-radius: 50%;
      background: ${z.chip}; color: ${O}; cursor: pointer; font-size: 16px; line-height: 1;
      box-shadow: 0 1px 4px rgba(0,0,0,.15);
    }
    .x:hover { background: ${z.deep?"#000000aa":"#ffffff"}; }

    /* Layouts */
    .top .media { aspect-ratio: var(--ratio, 16 / 9); max-height: 50vh; }
    .side { width: 760px; flex-direction: row; }
    .side .media { width: 44%; }
    .side .content { flex: 1; justify-content: center; }
    .cover { color: #fff; background: #111827; }
    .cover .media { position: absolute; inset: 0; }
    .cover .media::after { content: ""; position: absolute; inset: 0; background: linear-gradient(180deg, rgba(0,0,0,.1) 20%, rgba(0,0,0,.72)); }
    .cover .content { position: relative; justify-content: flex-end; min-height: 360px; padding-top: 80px; }
    .cover .x { background: #00000066; color: #fff; }
    .image { width: auto; max-width: min(720px, 100%); background: transparent; }
    .image .media { background: transparent; }
    .image .media img { width: auto; max-width: 100%; max-height: calc(100vh - 32px); object-fit: contain; }
    .whole { display: block; }

    /* Sizes */
    :host(.full) .wrap { padding: 0; }
    :host(.full) .pop { width: 100%; height: 100%; max-width: none; border-radius: 0; }
    :host(.full) .top .media { flex: 1; max-height: none; aspect-ratio: auto; }
    :host(.full) .top .content, :host(.full) .text .content { max-width: 640px; margin: 0 auto; width: 100%; box-sizing: border-box; }
    :host(.full) .text { justify-content: center; }
    :host(.full) .side .media { width: 50%; }
    :host(.full) .side .content { padding: 48px; }
    :host(.full) .cover .content { min-height: 0; flex: 1; padding: 48px; max-width: 760px; }
    :host(.full) .image { background: #000; align-items: center; justify-content: center; }
    :host(.full) h2 { font-size: 34px; }
    :host(.corner) .wrap { inset: auto 0 0 0; justify-content: ${s?"flex-start":"flex-end"}; align-items: flex-end; }
    :host(.corner) .pop { width: 360px; border-radius: 14px; max-height: calc(100vh - 32px); }
    :host(.corner) .side { width: 360px; flex-direction: column; }
    :host(.corner) .side .media { width: 100%; aspect-ratio: 16 / 9; }
    :host(.corner) .content { padding: 20px; gap: 10px; }
    :host(.corner) .cover .content { min-height: 240px; }
    :host(.corner) h2 { font-size: 18px; }
    :host(.corner) .body { font-size: 14px; }

    @media (max-width: 600px) {
      :host(.modal) .wrap, :host(.corner) .wrap { padding: 0; align-items: flex-end; }
      :host(.modal) .pop, :host(.corner) .pop { width: 100%; max-height: 88vh; border-radius: 16px 16px 0 0; }
      :host(.modal) .image { width: auto; border-radius: 16px; margin: 0 12px 12px; }
      .side, :host(.full) .side { flex-direction: column; }
      .side .media, :host(.full) .side .media { width: 100%; aspect-ratio: 16 / 9; flex: none; }
      .content, :host(.full) .side .content, :host(.full) .cover .content { padding: 22px; }
      .cover .content { min-height: 300px; }
      h2, :host(.full) h2 { font-size: 21px; }
    }
    ${ce(b,{box:".pop",shade:".shade",dim:i==="modal"?".shade":"",left:s,sheet:i!=="full"})}
  `});m.className=i;const c=n("div",{class:`pop ${l}`,part:"box",role:"dialog","aria-modal":i==="corner"?"false":"true","aria-label":e.title||e.image?.alt||e.name||"Offer"});e.image?.width&&e.image?.height&&c.style.setProperty("--ratio",`${e.image.width} / ${e.image.height}`);const $=K(e.link_url),w=()=>{t.click(),A()},d=f?n("img",{src:f,alt:e.image.alt||"",decoding:"async",width:e.image.width,height:e.image.height}):null;d&&c.append(n("div",{class:"media"},[l==="image"&&$?n("a",{class:"whole",href:$,onclick:w,"aria-label":e.image.alt||e.link_label||"Open offer"},[d]):d]));let x=null;if(l!=="image"){const h=n("div",{class:"content"});e.title&&h.append(n("h2",{part:"title",text:e.title})),e.body&&h.append(n("p",{class:"body",text:e.body}));const E=n("div",{class:"extras"});if(e.coupon){const v=n("button",{class:"copy",type:"button",text:"Copy","aria-label":`Copy code ${e.coupon}`});v.addEventListener("click",async()=>{try{await navigator.clipboard.writeText(e.coupon),t.copy?.(),v.textContent="Copied \u2713",setTimeout(()=>{v.textContent="Copy"},2e3)}catch{}}),E.append(n("span",{class:"code"},[n("span",{text:e.coupon}),v]))}if(e.countdown&&e.ends_at&&Y(e.ends_at)){const v=n("span",{class:"time",role:"timer","aria-live":"off"}),z=T=>String(T).padStart(2,"0"),L=(T,te)=>n("span",{class:"seg"},[document.createTextNode(T),n("small",{text:te})]),O=()=>{const T=Y(e.ends_at);if(!T)return clearInterval(x),v.remove();v.replaceChildren(...T.d?[L(T.d,"d")]:[],L(z(T.h),"h"),L(z(T.m),"m"),L(z(T.s),"s"))};O(),x=setInterval(O,1e3),E.append(v)}E.childNodes.length&&h.append(E),$&&e.link_label&&h.append(n("a",{class:"cta",part:"button",href:$,onclick:w},[n("span",{text:e.link_label}),n("span",{"aria-hidden":"true",text:"\u2192"})])),c.append(h)}c.append(n("button",{class:"x",type:"button","aria-label":"Close",title:"Close",text:"\u2715",onclick:()=>A()}));const k=b.outside!==!1,S=i==="corner"?null:n("div",{class:"shade",part:"backdrop",onclick:()=>{k&&A()}}),p=n("div",{class:"wrap"},[c]);S&&p.addEventListener("click",h=>{k&&h.target===p&&A()}),p.style.pointerEvents=S?"auto":"";const r=h=>{if(h.key==="Escape"&&(i!=="corner"||h.composedPath().includes(m))&&A(),h.key!=="Tab"||i==="corner")return;const E=[...c.querySelectorAll("button, a[href]")],v=E[0],z=E[E.length-1],L=y.activeElement;(h.shiftKey?L===v||!c.contains(L):L===z||!c.contains(L))&&(h.preventDefault(),(h.shiftKey?z:v).focus())};let _=null,g=null,u="waiting";function C(){u==="waiting"&&(u="open",_=document.activeElement,S&&y.append(S),y.append(p),document.body.append(m),M.update(),i!=="corner"&&(g=document.documentElement.style.overflow,document.documentElement.style.overflow="hidden",c.querySelector(".x").focus({preventScroll:!0})),document.addEventListener("keydown",r,!0),t.shown?.())}function F(){u="gone",clearInterval(x),document.removeEventListener("keydown",r,!0),g!==null&&(document.documentElement.style.overflow=g),g=null,M.stop(),m.remove()}function A(){if(u!=="open")return F();u="closing",t.close(),i!=="corner"&&_?.focus?.({preventScroll:!0}),pe(b,[c,S],F)}if(d){const h=d.decode?d.decode():new Promise((v,z)=>{d.onload=v,d.onerror=z}),E=setTimeout(C,3e3);h.then(()=>{clearTimeout(E),C()},()=>{if(clearTimeout(E),l==="image")return F(),t.failed?.();d.parentElement?.remove(),l="text",c.className="pop text",C()})}else C();return F}
