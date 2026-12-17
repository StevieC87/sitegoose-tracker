const X=/^#[0-9a-f]{6}$/i,N=(e,t)=>X.test(e||"")?e:t,R="#111827",Y="#f9fafb",V=e=>{const[t,n,a]=[1,3,5].map(i=>{const s=parseInt(e.slice(i,i+2),16)/255;return s<=.03928?s/12.92:((s+.055)/1.055)**2.4});return .2126*t+.7152*n+.0722*a},Z=(e,t)=>{const[n,a]=[V(e),V(t)].sort((i,s)=>s-i);return(n+.05)/(a+.05)},oe=e=>Z(e,R)>=Z(e,Y)?R:Y,G=e=>{const t=X.test(e.background||"")?e.background:"";if(!t)return e.theme==="dark"?{deep:!0,bg:R,fg:Y,line:"#374151",faint:"#1f2937",fieldLine:"#4b5563",field:"#1f2937",mute:"#1f2937",chip:"#00000066"}:{deep:!1,bg:"#ffffff",fg:R,line:"#e5e7eb",faint:"#f3f4f6",fieldLine:"#d1d5db",field:"#ffffff",mute:"#f3f4f6",chip:"#ffffffcc"};const n=oe(t),a=n===Y;return{deep:a,bg:t,fg:n,line:a?"rgba(255,255,255,.22)":"rgba(0,0,0,.14)",faint:a?"rgba(255,255,255,.10)":"rgba(0,0,0,.06)",fieldLine:a?"rgba(255,255,255,.34)":"rgba(0,0,0,.24)",field:a?"rgba(255,255,255,.08)":"rgba(255,255,255,.72)",mute:a?"rgba(255,255,255,.12)":"rgba(0,0,0,.07)",chip:a?"rgba(0,0,0,.4)":"rgba(255,255,255,.85)"}},B=["class","data-theme","data-bs-theme"],ae=()=>{for(const e of[document.documentElement,document.body]){if(!e)continue;const t=B.flatMap(n=>n==="class"?[...e.classList]:[e.getAttribute(n)]);if(t.includes("dark"))return!0;if(t.includes("light"))return!1}return!!window.matchMedia?.("(prefers-color-scheme: dark)").matches},ie=/^rgba?\(([\d.]+), ([\d.]+), ([\d.]+)(?:, ([\d.]+))?\)$/,J=(e,t)=>{if(!e)return"";t.style.color="",t.style.color=e;const n=t.style.color&&ie.exec(getComputedStyle(t).color);return!n||n[4]!==void 0&&Number(n[4])<1?"":`#${n.slice(1,4).map(a=>Math.min(255,Math.round(Number(a))).toString(16).padStart(2,"0")).join("")}`},se=e=>{const t=e.replace(/[{};<>\\/\n\r]/g,"").slice(0,300).trim();return t.split('"').length%2&&t.split("'").length%2?t:""},re=/^-?[A-Za-z_][A-Za-z0-9_-]{0,39}$/,de=e=>typeof e=="string"?e.trim().split(/\s+/).filter(t=>re.test(t)).slice(0,5):[],le=(e,t,n,a,i)=>{t.setAttribute("data-sg-widget",e);for(const c of de(a.css_class))t.classList.add(c);const s=document.createElement("i");s.hidden=!0,n.append(s);let h="",f=!1;const l=()=>{if(t.isConnected)f=!0;else if(f)return M();const c=t.isConnected?getComputedStyle(t):null,k=p=>c?c.getPropertyValue(p).trim():"",y=J(k("--sg-bg"),s),d=J(k("--sg-accent"),s),g=se(k("--sg-font")),S={...a,theme:a.theme==="auto"?ae()?"dark":"light":a.theme,...y&&{background:y},...d&&{color:d}},$=JSON.stringify([S,g]);$!==h&&(h=$,i(S,g))},m=window.matchMedia?.("(prefers-color-scheme: dark)");m?.addEventListener?.("change",l);const b=typeof MutationObserver=="function"?new MutationObserver(l):null;document.documentElement&&b?.observe(document.documentElement,{attributes:!0,attributeFilter:[...B,"style"]}),document.body&&b?.observe(document.body,{attributes:!0,attributeFilter:B}),document.readyState!=="complete"&&window.addEventListener("load",l);function M(){m?.removeEventListener?.("change",l),b?.disconnect(),window.removeEventListener("load",l)}return l(),{update:l,stop:M}},j={zoom:"opacity: 0; transform: scale(.92);",fade:"opacity: 0;",up:"opacity: 0; transform: translateY(48px);",down:"opacity: 0; transform: translateY(-48px);",side:"opacity: 0; transform: translateX(64px);",none:""},K={normal:[400,220],quick:[240,150],slow:[650,360]},Q={light:".2",dark:".7"},P=(e,t)=>typeof t=="string"&&Object.prototype.hasOwnProperty.call(e,t),ce=(e,t)=>{const n=e&&typeof e=="object"?e:{},a=P(j,n.in)?n.in:P(j,t)?t:"zoom";return{in:a,out:P(j,n.out)?n.out:a,speed:P(K,n.speed)?n.speed:"normal",shade:P(Q,n.shade)?Q[n.shade]:"",blur:n.blur===!0,outside:typeof n.close_outside=="boolean"?n.close_outside:null,nudge:n.nudge===!0}},ee=(e,t)=>e==="side"&&t?j.side.replace("64px","-64px"):j[e],pe=(e,{box:t,shade:n="",dim:a="",left:i=!1,sheet:s=!1})=>{const[h,f]=K[e.speed],l=n?`${t}, ${n}`:t,m=n?`${t}.out, ${n}.out`:`${t}.out`;return`
  ${e.in==="none"?`${l} { animation: none; }`:`${t} { animation: sg-in ${h}ms cubic-bezier(.2,.8,.2,1) backwards; }
  ${n?`${n} { animation: sg-fade-in ${Math.round(h*.75)}ms ease-out backwards; }`:""}`}
  ${e.out==="none"?`${m} { animation: none; }`:`${t}.out { animation: sg-out ${f}ms ease-in forwards; }
  ${n?`${n}.out { animation: sg-fade-out ${f}ms ease-in forwards; }`:""}`}
  ${a&&(e.shade||e.blur)?`${a} { ${e.shade?`background: rgba(0,0,0,${e.shade});`:""}${e.blur?" -webkit-backdrop-filter: blur(4px); backdrop-filter: blur(4px);":""} }`:""}
  @keyframes sg-in { from { ${ee(e.in,i)} } }
  @keyframes sg-out { to { ${ee(e.out,i)} } }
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
  }`},ge=e=>`
  .nudge { animation: sg-nudge .9s ease-in-out 1; }
  @keyframes sg-nudge { 20%, 60% { translate: ${e}; } 40%, 80% { translate: 0 0; } }
  @media (prefers-reduced-motion: reduce) { .nudge { animation: none; } }`,te=new Set,he=(e,t)=>{te.has(t)||(te.add(t),setTimeout(()=>{e.isConnected&&!e.hidden&&!e.closest?.("[hidden]")&&e.classList.add("nudge")},4e3))},ue=(e,t,n)=>{for(const i of t)i?.classList.add("out");if(e.out==="none")return n();const a=window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;setTimeout(n,a?160:K[e.speed][1]+10)},q=e=>/^https?:\/\//i.test(e||"")?e:"",fe='system-ui, -apple-system, "Segoe UI", Roboto, sans-serif',H=e=>`font: 14px/1.45 ${e||fe};`,o=(e,t={},n=[])=>{const a=document.createElement(e);for(const[i,s]of Object.entries(t))s===void 0||s===!1||(i==="text"?a.textContent=s:i.startsWith("on")?a.addEventListener(i.slice(2),s):a.setAttribute(i,s===!0?"":s));for(const i of n)a.append(i);return a};function me(e,t=""){try{if(!(e instanceof ShadowRoot))throw new Error("no shadow root");const n=new CSSStyleSheet;return n.replaceSync(t),e.adoptedStyleSheets=[...e.adoptedStyleSheets,n],{set textContent(a){n.replaceSync(a)}}}catch{const n=document.createElement("style");return n.textContent=t,e.append(n),n}}function U(e,t){const n=document.createElement("div");n.setAttribute("data-noanalytics","");const a=n.attachShadow({mode:"open"}),i=me(a),s=le("notice",n,a,e,(h,f)=>{i.textContent=`:host { all: initial; } [hidden] { display: none !important; } ${t(h,f)}`});return{host:n,root:a,site:s}}function D(e){const t=new Date(e).getTime()-Date.now();if(!(t>0))return null;const n=Math.floor(t/1e3);return{d:Math.floor(n/86400),h:Math.floor(n%86400/3600),m:Math.floor(n%3600/60),s:n%60}}const W="--analytics-notice-bottom";export function renderBar(e,t){if(e.countdown&&e.ends_at&&!D(e.ends_at))return null;const n=e.look||{},a=N(n.color,"#111827"),i=N(n.text_color,"#ffffff"),s=n.position==="bottom",{host:h,root:f,site:l}=U(n,(d,g)=>`
    .bar {
      box-sizing: border-box; ${H(g)} display: flex; flex-wrap: wrap; align-items: center; justify-content: center;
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
  `),m=o("div",{class:"bar",part:"box",role:"region","aria-label":e.name||"Announcement"});m.append(o("span",{class:"text",part:"title",text:e.text||""}));const b=o("span",{class:"extras"});if(e.coupon){const d=o("button",{class:"copy",type:"button",text:"Copy","aria-label":`Copy code ${e.coupon}`});d.addEventListener("click",async()=>{try{await navigator.clipboard.writeText(e.coupon),t.copy?.(),d.textContent="Copied \u2713",setTimeout(()=>{d.textContent="Copy"},2e3)}catch{}}),b.append(o("span",{class:"code"},[o("span",{text:e.coupon}),d]))}let M=null,c=null;if(e.countdown&&e.ends_at){const d=o("span",{class:"time",role:"timer","aria-live":"off"}),g=p=>String(p).padStart(2,"0"),S=(p,r)=>o("span",{class:"seg"},[document.createTextNode(p),o("small",{text:r})]),$=()=>{const p=D(e.ends_at);if(!p)return y();d.replaceChildren(o("span",{class:"time-label",text:"Ends in"}),...p.d?[S(p.d,"d")]:[],S(g(p.h),"h"),S(g(p.m),"m"),S(g(p.s),"s"))};$(),M=setInterval($,1e3),b.append(d)}const k=q(e.link_url);k&&e.link_label&&b.append(o("a",{class:"cta",part:"button",href:k,onclick:()=>t.click()},[o("span",{text:e.link_label}),o("span",{"aria-hidden":"true",text:"\u2192"})])),b.childNodes.length&&m.append(b),e.dismissible!==!1&&m.append(o("button",{class:"x",type:"button","aria-label":"Close",title:"Close",text:"\u2715",onclick:()=>{y(),t.close()}})),f.append(m);function y(){clearInterval(M),c?.disconnect(),l.stop(),h.remove(),s&&(document.body.style.removeProperty("padding-bottom"),document.documentElement.style.removeProperty(W))}if(s){document.body.append(h);const d=parseFloat(getComputedStyle(document.body).paddingBottom)||0;c=new ResizeObserver(()=>{const g=m.offsetHeight;document.body.style.paddingBottom=`${d+g}px`,document.documentElement.style.setProperty(W,`${g}px`)}),c.observe(m)}else document.body.prepend(h);return l.update(),y}const xe=()=>{const e=document.createElementNS("http://www.w3.org/2000/svg","svg");e.setAttribute("viewBox","0 0 16 16"),e.setAttribute("fill","currentColor"),e.setAttribute("aria-hidden","true");const t=document.createElementNS("http://www.w3.org/2000/svg","path");return t.setAttribute("d","M7.66 1.3a.36.36 0 0 1 .68 0l1.1 3.2a2 2 0 0 0 1.24 1.25l3.2 1.1a.36.36 0 0 1 0 .68l-3.2 1.1a2 2 0 0 0-1.24 1.24l-1.1 3.2a.36.36 0 0 1-.68 0l-1.1-3.2a2 2 0 0 0-1.25-1.24l-3.2-1.1a.36.36 0 0 1 0-.68l3.2-1.1A2 2 0 0 0 6.56 4.5z"),e.append(t),e};export function renderChangelog(e,t){const n=e.look||{},a=n.position==="left",{host:i,root:s,site:h}=U(n,(r,_)=>{const w=N(r.color,"#2563eb"),x=G(r),E=H(_);return`
    .launch {
      position: fixed; z-index: 2147482000; bottom: calc(16px + var(${W}, 0px) + var(--analytics-banner-${a?"left":"right"}, 0px)); ${a?"left":"right"}: 16px;
      box-sizing: border-box; ${E} display: inline-flex; align-items: center; gap: 8px; padding: 10px 14px 10px 16px;
      border: 0; border-radius: 999px; cursor: pointer; background: ${w}; color: #fff; font-weight: 600;
      box-shadow: 0 6px 20px rgba(0,0,0,.2); transition: transform .15s, box-shadow .15s, bottom .2s;
    }
    .launch:hover { transform: translateY(-2px); box-shadow: 0 10px 26px rgba(0,0,0,.24); }
    .launch:focus-visible { outline: 2px solid ${w}; outline-offset: 3px; }
    .launch svg { width: 16px; height: 16px; }
    .badge {
      min-width: 20px; height: 20px; padding: 0 6px; box-sizing: border-box; border-radius: 999px; background: #fff; color: ${w};
      font-size: 12px; font-weight: 700; line-height: 20px; text-align: center;
    }
    .shade { position: fixed; z-index: 2147483000; inset: 0; background: rgba(0,0,0,.35); animation: fade .25s ease-out; }
    @keyframes fade { from { opacity: 0; } }
    @keyframes slide { from { transform: translateX(${a?"-":""}100%); } }
    @media (prefers-reduced-motion: reduce) { .shade, .panel { animation: none !important; } }
    .panel {
      position: fixed; z-index: 2147483001; top: 0; bottom: 0; ${a?"left":"right"}: 0; width: 400px; max-width: 100%;
      box-sizing: border-box; display: flex; flex-direction: column; ${E}
      background: ${x.bg}; color: ${x.fg}; box-shadow: 0 0 40px rgba(0,0,0,.25);
      animation: slide .3s cubic-bezier(.2,.8,.2,1);
    }
    .head { border-top: 4px solid ${w}; }
    .head { display: flex; align-items: center; gap: 12px; padding: 16px 20px; border-bottom: 1px solid ${x.line}; }
    .title { flex: 1; margin: 0; font-size: 18px; font-weight: 700; }
    .x { border: 0; background: none; color: inherit; opacity: .6; cursor: pointer; font-size: 18px; line-height: 1; padding: 4px; }
    .x:hover, .x:focus-visible { opacity: 1; }
    .list { flex: 1; overflow-y: auto; margin: 0; padding: 4px 20px 20px; list-style: none; }
    .entry { padding: 16px 0; border-bottom: 1px solid ${x.faint}; }
    .entry:last-child { border-bottom: 0; }
    .meta { display: flex; align-items: center; gap: 8px; margin-bottom: 6px; font-size: 12px; opacity: .7; }
    .label { padding: 1px 8px; border-radius: 999px; background: ${w}22; color: ${x.deep?"#fff":w}; font-weight: 700; opacity: 1; }
    .new { width: 8px; height: 8px; border-radius: 50%; background: ${w}; }
    .entry h3 { margin: 0 0 4px; font-size: 15px; font-weight: 700; }
    .shot {
      display: block; width: 100%; height: auto; margin: 4px 0 10px; border-radius: 8px;
      border: 1px solid ${x.line}; background: ${x.mute};
    }
    .entry p { margin: 0 0 8px; white-space: pre-wrap; opacity: .85; }
    .more { color: ${x.deep?"#93c5fd":w}; font-weight: 600; text-decoration: none; }
    .more:hover { text-decoration: underline; }
  `}),f=new Set(t.unread),l=e.button_text||"What's new",m=o("span",{class:"badge","aria-hidden":"true",hidden:!f.size,text:String(f.size)}),b=e.launcher==="custom"?null:o("button",{class:"launch",type:"button","aria-label":f.size?`${l}, ${f.size} new`:l,onclick:()=>$()},[xe(),o("span",{text:l}),m]);b&&s.append(b);const M=r=>{try{return new Date(r).toLocaleDateString(void 0,{day:"numeric",month:"short",year:"numeric"})}catch{return""}},c=o("div",{class:"shade",part:"backdrop",hidden:!0,onclick:()=>p()}),k=o("ul",{class:"list"}),y=o("div",{class:"panel",part:"box",role:"dialog","aria-modal":"true","aria-labelledby":"t",hidden:!0},[o("div",{class:"head"},[o("p",{class:"title",part:"title",id:"t",text:e.title||"What's new"}),o("button",{class:"x",type:"button","aria-label":"Close",title:"Close",text:"\u2715",onclick:()=>p()})]),k]);s.append(c,y);const d=()=>{k.replaceChildren(...(e.entries||[]).map(r=>{const _=q(r.link_url),w=r.image?t.imageUrl?.(r.image):"",x=w?o("img",{class:"shot",src:w,alt:r.image.alt||"",loading:"lazy",decoding:"async",width:r.image.width,height:r.image.height,onerror:()=>x.remove()}):null;return o("li",{class:"entry"},[o("div",{class:"meta"},[...f.has(r.id)?[o("span",{class:"new",title:"New"})]:[],...r.label?[o("span",{class:"label",text:r.label})]:[],o("time",{datetime:r.date,text:M(r.date)})]),o("h3",{text:r.title}),...x?[x]:[],...r.body?[o("p",{text:r.body})]:[],..._?[o("a",{class:"more",href:_,target:"_blank",rel:"noopener",text:"Read more \u2192",onclick:()=>t.click()})]:[]])}))},g=r=>{if(r.key==="Escape"&&p(),r.key!=="Tab")return;const _=[...y.querySelectorAll("button, a[href]")],w=_[0],x=_[_.length-1],E=s.activeElement;(r.shiftKey?E===w||!y.contains(E):E===x||!y.contains(E))&&(r.preventDefault(),(r.shiftKey?x:w).focus())};let S=null;function $(){y.hidden&&(S=document.activeElement,d(),c.hidden=!1,y.hidden=!1,y.querySelector(".x").focus({preventScroll:!0}),document.addEventListener("keydown",g,!0),t.opened())}function p(){c.hidden=!0,y.hidden=!0,document.removeEventListener("keydown",g,!0),f.clear(),m.hidden=!0,b?.setAttribute("aria-label",l),(S===i?b:S)?.focus?.({preventScroll:!0})}return document.body.append(i),h.update(),{open:$,remove:()=>{document.removeEventListener("keydown",g,!0),h.stop(),i.remove()}}}export function renderPopup(e,t){const n=e.look||{},a=N(n.text_color,"#ffffff"),i=["full","corner"].includes(e.size)?e.size:"modal",s=n.position==="left",h=ce(e.motion,e.animation),f=e.image&&t.image?t.image:"";let l=f?e.layout||"top":"text";const{host:m,root:b,site:M}=U(n,(u,C)=>{const v=N(u.color,"#111827"),z=G(u),{bg:L,fg:O}=z;return`
    .shade { position: fixed; z-index: 2147483000; inset: 0; background: rgba(0,0,0,.55); }
    .wrap {
      position: fixed; z-index: 2147483001; inset: 0; display: flex; align-items: center; justify-content: center;
      padding: 16px; box-sizing: border-box; pointer-events: none;
    }
    .pop {
      position: relative; box-sizing: border-box; ${H(C)} pointer-events: auto; display: flex; flex-direction: column;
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
    :host(.corner) .wrap { inset: auto 0 var(--analytics-banner-${s?"left":"right"}, 0px) 0; justify-content: ${s?"flex-start":"flex-end"}; align-items: flex-end; }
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
    ${pe(h,{box:".pop",shade:".shade",dim:i==="modal"?".shade":"",left:s,sheet:i!=="full"})}
  `});m.className=i;const c=o("div",{class:`pop ${l}`,part:"box",role:"dialog","aria-modal":i==="corner"?"false":"true","aria-label":e.title||e.image?.alt||e.name||"Offer"});e.image?.width&&e.image?.height&&c.style.setProperty("--ratio",`${e.image.width} / ${e.image.height}`);const k=q(e.link_url),y=()=>{t.click(),A()},d=f?o("img",{src:f,alt:e.image.alt||"",decoding:"async",width:e.image.width,height:e.image.height}):null;d&&c.append(o("div",{class:"media"},[l==="image"&&k?o("a",{class:"whole",href:k,onclick:y,"aria-label":e.image.alt||e.link_label||"Open offer"},[d]):d]));let g=null;if(l!=="image"){const u=o("div",{class:"content"});e.title&&u.append(o("h2",{part:"title",text:e.title})),e.body&&u.append(o("p",{class:"body",text:e.body}));const C=o("div",{class:"extras"});if(e.coupon){const v=o("button",{class:"copy",type:"button",text:"Copy","aria-label":`Copy code ${e.coupon}`});v.addEventListener("click",async()=>{try{await navigator.clipboard.writeText(e.coupon),t.copy?.(),v.textContent="Copied \u2713",setTimeout(()=>{v.textContent="Copy"},2e3)}catch{}}),C.append(o("span",{class:"code"},[o("span",{text:e.coupon}),v]))}if(e.countdown&&e.ends_at&&D(e.ends_at)){const v=o("span",{class:"time",role:"timer","aria-live":"off"}),z=T=>String(T).padStart(2,"0"),L=(T,ne)=>o("span",{class:"seg"},[document.createTextNode(T),o("small",{text:ne})]),O=()=>{const T=D(e.ends_at);if(!T)return clearInterval(g),v.remove();v.replaceChildren(...T.d?[L(T.d,"d")]:[],L(z(T.h),"h"),L(z(T.m),"m"),L(z(T.s),"s"))};O(),g=setInterval(O,1e3),C.append(v)}C.childNodes.length&&u.append(C),k&&e.link_label&&u.append(o("a",{class:"cta",part:"button",href:k,onclick:y},[o("span",{text:e.link_label}),o("span",{"aria-hidden":"true",text:"\u2192"})])),c.append(u)}c.append(o("button",{class:"x",type:"button","aria-label":"Close",title:"Close",text:"\u2715",onclick:()=>A()}));const S=h.outside!==!1,$=i==="corner"?null:o("div",{class:"shade",part:"backdrop",onclick:()=>{S&&A()}}),p=o("div",{class:"wrap"},[c]);let r=null;$&&p.addEventListener("pointerdown",u=>{r=u.target}),$&&p.addEventListener("click",u=>{S&&u.target===p&&r===p&&A()}),p.style.pointerEvents=$?"auto":"";const _=u=>{if(u.key==="Escape"&&(i!=="corner"||u.composedPath().includes(m))&&A(),u.key!=="Tab"||i==="corner")return;const C=[...c.querySelectorAll("button, a[href]")],v=C[0],z=C[C.length-1],L=b.activeElement;(u.shiftKey?L===v||!c.contains(L):L===z||!c.contains(L))&&(u.preventDefault(),(u.shiftKey?z:v).focus())};let w=null,x=null,E="waiting";function F(){E==="waiting"&&(E="open",w=document.activeElement,$&&b.append($),b.append(p),document.body.append(m),M.update(),i!=="corner"&&(x=document.documentElement.style.overflow,document.documentElement.style.overflow="hidden",c.querySelector(".x").focus({preventScroll:!0})),document.addEventListener("keydown",_,!0),t.shown?.())}function I(){E="gone",clearInterval(g),document.removeEventListener("keydown",_,!0),x!==null&&(document.documentElement.style.overflow=x),x=null,M.stop(),m.remove()}function A(){if(E!=="open")return I();E="closing",t.close(),i!=="corner"&&w?.focus?.({preventScroll:!0}),ue(h,[c,$],I)}if(d){const u=d.decode?d.decode():new Promise((v,z)=>{d.onload=v,d.onerror=z}),C=setTimeout(F,3e3);u.then(()=>{clearTimeout(C),F()},()=>{if(clearTimeout(C),l==="image")return I(),t.failed?.();d.parentElement?.remove(),l="text",c.className="pop text",F()})}else F();return I}
