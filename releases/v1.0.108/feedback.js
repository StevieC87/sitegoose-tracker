const ee={button:"Feedback",title:"Send us feedback",bug:"Something's wrong",idea:"Idea",other:"Other",placeholder:"What happened, or what would you like?",point:"Point at it on the page",pointing:"Click the part of the page you mean \xB7 Esc to cancel",email:"Your email (optional, if you'd like a reply)",send:"Send",thanks:"Thanks! We've got it.",close:"Close",hide:"Hide the feedback tab"},te=/^#[0-9a-f]{6}$/i,P="#111827",N="#f9fafb",I=e=>{const[n,t,o]=[1,3,5].map(r=>{const s=parseInt(e.slice(r,r+2),16)/255;return s<=.03928?s/12.92:((s+.055)/1.055)**2.4});return .2126*n+.7152*t+.0722*o},W=(e,n)=>{const[t,o]=[I(e),I(n)].sort((r,s)=>s-r);return(t+.05)/(o+.05)},ne=e=>W(e,P)>=W(e,N)?P:N,Y=e=>{const n=te.test(e.background||"")?e.background:"";if(!n)return e.theme==="dark"?{deep:!0,bg:P,fg:N,line:"#374151",faint:"#1f2937",fieldLine:"#4b5563",field:"#1f2937",mute:"#1f2937",chip:"#00000066"}:{deep:!1,bg:"#ffffff",fg:P,line:"#e5e7eb",faint:"#f3f4f6",fieldLine:"#d1d5db",field:"#ffffff",mute:"#f3f4f6",chip:"#ffffffcc"};const t=ne(n),o=t===N;return{deep:o,bg:n,fg:t,line:o?"rgba(255,255,255,.22)":"rgba(0,0,0,.14)",faint:o?"rgba(255,255,255,.10)":"rgba(0,0,0,.06)",fieldLine:o?"rgba(255,255,255,.34)":"rgba(0,0,0,.24)",field:o?"rgba(255,255,255,.08)":"rgba(255,255,255,.72)",mute:o?"rgba(255,255,255,.12)":"rgba(0,0,0,.07)",chip:o?"rgba(0,0,0,.4)":"rgba(255,255,255,.85)"}},D=["class","data-theme","data-bs-theme"],oe=()=>{for(const e of[document.documentElement,document.body]){if(!e)continue;const n=D.flatMap(t=>t==="class"?[...e.classList]:[e.getAttribute(t)]);if(n.includes("dark"))return!0;if(n.includes("light"))return!1}return!!window.matchMedia?.("(prefers-color-scheme: dark)").matches},ae=/^rgba?\(([\d.]+), ([\d.]+), ([\d.]+)(?:, ([\d.]+))?\)$/,B=(e,n)=>{if(!e)return"";n.style.color="",n.style.color=e;const t=n.style.color&&ae.exec(getComputedStyle(n).color);return!t||t[4]!==void 0&&Number(t[4])<1?"":`#${t.slice(1,4).map(o=>Math.min(255,Math.round(Number(o))).toString(16).padStart(2,"0")).join("")}`},ie=e=>{const n=e.replace(/[{};<>\\/\n\r]/g,"").slice(0,300).trim();return n.split('"').length%2&&n.split("'").length%2?n:""},re=/^-?[A-Za-z_][A-Za-z0-9_-]{0,39}$/,se=e=>typeof e=="string"?e.trim().split(/\s+/).filter(n=>re.test(n)).slice(0,5):[],X=(e,n,t,o,r)=>{n.setAttribute("data-sg-widget",e);for(const l of se(o.css_class))n.classList.add(l);const s=document.createElement("i");s.hidden=!0,t.append(s);let v="",A=!1;const x=()=>{if(n.isConnected)A=!0;else if(A)return h();const l=n.isConnected?getComputedStyle(n):null,E=L=>l?l.getPropertyValue(L).trim():"",u=B(E("--sg-bg"),s),z=B(E("--sg-accent"),s),M=ie(E("--sg-font")),g={...o,theme:o.theme==="auto"?oe()?"dark":"light":o.theme,...u&&{background:u},...z&&{color:z}},y=JSON.stringify([g,M]);y!==v&&(v=y,r(g,M))},b=window.matchMedia?.("(prefers-color-scheme: dark)");b?.addEventListener?.("change",x);const d=typeof MutationObserver=="function"?new MutationObserver(x):null;document.documentElement&&d?.observe(document.documentElement,{attributes:!0,attributeFilter:[...D,"style"]}),document.body&&d?.observe(document.body,{attributes:!0,attributeFilter:D}),document.readyState!=="complete"&&window.addEventListener("load",x);function h(){b?.removeEventListener?.("change",x),d?.disconnect(),window.removeEventListener("load",x)}return x(),{update:x,stop:h}},_={zoom:"opacity: 0; transform: scale(.92);",fade:"opacity: 0;",up:"opacity: 0; transform: translateY(48px);",down:"opacity: 0; transform: translateY(-48px);",side:"opacity: 0; transform: translateX(64px);",none:""},F={normal:[400,220],quick:[240,150],slow:[650,360]},q={light:".2",dark:".7"},O=(e,n)=>typeof n=="string"&&Object.prototype.hasOwnProperty.call(e,n),K=(e,n)=>{const t=e&&typeof e=="object"?e:{},o=O(_,t.in)?t.in:O(_,n)?n:"zoom";return{in:o,out:O(_,t.out)?t.out:o,speed:O(F,t.speed)?t.speed:"normal",shade:O(q,t.shade)?q[t.shade]:"",blur:t.blur===!0,outside:typeof t.close_outside=="boolean"?t.close_outside:null,nudge:t.nudge===!0}},U=(e,n)=>e==="side"&&n?_.side.replace("64px","-64px"):_[e],H=(e,{box:n,shade:t="",dim:o="",left:r=!1,sheet:s=!1})=>{const[v,A]=F[e.speed],x=t?`${n}, ${t}`:n,b=t?`${n}.out, ${t}.out`:`${n}.out`;return`
  ${e.in==="none"?`${x} { animation: none; }`:`${n} { animation: sg-in ${v}ms cubic-bezier(.2,.8,.2,1) backwards; }
  ${t?`${t} { animation: sg-fade-in ${Math.round(v*.75)}ms ease-out backwards; }`:""}`}
  ${e.out==="none"?`${b} { animation: none; }`:`${n}.out { animation: sg-out ${A}ms ease-in forwards; }
  ${t?`${t}.out { animation: sg-fade-out ${A}ms ease-in forwards; }`:""}`}
  ${o&&(e.shade||e.blur)?`${o} { ${e.shade?`background: rgba(0,0,0,${e.shade});`:""}${e.blur?" -webkit-backdrop-filter: blur(4px); backdrop-filter: blur(4px);":""} }`:""}
  @keyframes sg-in { from { ${U(e.in,r)} } }
  @keyframes sg-out { to { ${U(e.out,r)} } }
  @keyframes sg-fade-in { from { opacity: 0; } }
  @keyframes sg-fade-out { to { opacity: 0; } }
  @keyframes sg-rise { from { transform: translateY(100%); } }
  @keyframes sg-sink { to { transform: translateY(100%); } }
  ${s?`@media (max-width: 600px) {
    ${e.in==="none"?"":`${n} { animation-name: sg-rise; }`}
    ${e.out==="none"?"":`${n}.out { animation-name: sg-sink; }`}
  }`:""}
  @media (prefers-reduced-motion: reduce) {
    ${e.in==="none"?"":`${x} { animation-name: sg-fade-in; animation-duration: 150ms; }`}
    ${e.out==="none"?"":`${b} { animation-name: sg-fade-out; animation-duration: 150ms; }`}
  }`},le=e=>`
  .nudge { animation: sg-nudge .9s ease-in-out 1; }
  @keyframes sg-nudge { 20%, 60% { translate: ${e}; } 40%, 80% { translate: 0 0; } }
  @media (prefers-reduced-motion: reduce) { .nudge { animation: none; } }`,G=new Set,ce=(e,n)=>{G.has(n)||(G.add(n),setTimeout(()=>{e.isConnected&&!e.hidden&&!e.closest?.("[hidden]")&&e.classList.add("nudge")},4e3))},Z=(e,n,t)=>{for(const r of n)r?.classList.add("out");if(e.out==="none")return t();const o=window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;setTimeout(t,o?160:F[e.speed][1]+10)},J='system-ui, -apple-system, "Segoe UI", Roboto, sans-serif',j=e=>`var(--analytics-banner-${e?"left":"right"}, 0px)`,de=(e,n,t,o,r)=>`
  :host { all: initial; }
  * { box-sizing: border-box; }
  [hidden] { display: none !important; }
  .root { font: 14px/1.4 ${o||J}; color: ${n.fg}; }
  .dock {
    position: fixed; z-index: 2147482999; bottom: calc(96px + ${j(t)}); ${t?"left: 0; align-items: flex-start;":"right: 0; align-items: flex-end;"}
    display: flex; flex-direction: column; gap: 4px;
  }
  .launch {
    ${t?"border-radius: 0 8px 8px 0;":"border-radius: 8px 0 0 8px;"}
    writing-mode: vertical-rl; ${t?"transform: rotate(180deg);":""}
    border: 0; padding: 12px 8px; cursor: pointer; font: 600 13px/1 ${o||"system-ui, sans-serif"}; letter-spacing: .02em;
    background: ${e}; color: #fff; box-shadow: 0 4px 14px rgba(0,0,0,.18);
  }
  .launch:focus-visible { outline: 3px solid ${e}55; outline-offset: 2px; }
  .hide {
    width: 20px; height: 20px; margin: 0 4px; padding: 0; border: 0; border-radius: 50%; cursor: pointer;
    background: rgba(0,0,0,.55); color: #fff; font: 12px/20px system-ui, sans-serif; opacity: .7;
  }
  .hide:hover, .hide:focus-visible { opacity: 1; }
  .panel {
    position: fixed; z-index: 2147483000; bottom: calc(16px + ${j(t)}); ${t?"left: 16px;":"right: 16px;"}
    width: calc(100vw - 32px); max-width: 360px; padding: 16px; border-radius: 12px;
    background: ${n.bg}; border: 1px solid ${n.line};
    box-shadow: 0 10px 30px rgba(0,0,0,.2); display: flex; flex-direction: column; gap: 12px;
  }
  .head { display: flex; align-items: flex-start; justify-content: space-between; gap: 12px; }
  h2 { margin: 0; font-size: 16px; font-weight: 600; }
  .x { border: 0; background: none; color: inherit; opacity: .6; cursor: pointer; font-size: 18px; line-height: 1; padding: 2px; }
  .x:hover, .x:focus-visible { opacity: 1; }
  .cats { display: flex; flex-wrap: wrap; gap: 6px; }
  .cat {
    flex: 1 1 auto; padding: 7px 10px; border-radius: 8px; cursor: pointer; font: inherit; color: inherit; background: none;
    border: 1px solid ${n.fieldLine};
  }
  .cat[aria-pressed="true"] { border-color: ${e}; background: ${e}22; }
  textarea, input {
    width: 100%; padding: 9px 12px; border-radius: 8px; font: inherit; color: inherit; background: none;
    border: 1px solid ${n.fieldLine};
  }
  textarea { min-height: 90px; resize: vertical; }
  textarea:focus, input:focus { outline: none; border-color: ${e}; }
  .link { border: 0; background: none; color: ${e}; cursor: pointer; font: inherit; padding: 0; text-align: left; }
  .picked { display: flex; align-items: center; gap: 8px; font-size: 13px; opacity: .85; }
  .picked span { flex: 1; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
  .foot { display: flex; align-items: center; justify-content: space-between; gap: 8px; }
  .err { color: #dc2626; font-size: 13px; margin: 0; }
  .btn { margin-left: auto; border: 0; border-radius: 8px; padding: 8px 14px; cursor: pointer; font: inherit; font-weight: 600; background: ${e}; color: #fff; }
  .btn[disabled] { opacity: .45; cursor: default; }
  .thanks { margin: 4px 0; font-weight: 600; }
  .credit { margin: 10px 0 0; font-size: 12px; font-weight: 400; opacity: 0.7; }
  .credit a { color: inherit; text-decoration: none; }
  .credit a:hover { text-decoration: underline; }
  .hint {
    position: fixed; z-index: 2147483001; top: 12px; left: 50%; transform: translateX(-50%); max-width: calc(100vw - 24px);
    padding: 8px 14px; border-radius: 99px; background: #111827; color: #fff; font-size: 13px; box-shadow: 0 4px 14px rgba(0,0,0,.25);
  }
  .box { position: fixed; z-index: 2147483000; pointer-events: none; border: 2px solid ${e}; background: ${e}1a; border-radius: 4px; }
  ${H(r,{box:".panel",left:t})}
  .panel.still:not(.out) { animation: none; }
  ${le(t?"6px 0":"-6px 0")}
`,a=(e,n={},t=[])=>{const o=document.createElement(e);for(const[r,s]of Object.entries(n))r==="text"?o.textContent=s:r.startsWith("on")?o.addEventListener(r.slice(2),s):o.setAttribute(r,s);for(const r of t)o.append(r);return o},V=()=>a("p",{class:"credit"},[a("a",{href:"https://sitegoose.com/?utm_source=powered-by&utm_medium=widget",target:"_blank",rel:"noopener",text:"Powered by SiteGoose"})]);function Q(e,n=""){try{if(!(e instanceof ShadowRoot))throw new Error("no shadow root");const t=new CSSStyleSheet;return t.replaceSync(n),e.adoptedStyleSheets=[...e.adoptedStyleSheets,t],{set textContent(o){t.replaceSync(o)}}}catch{const t=document.createElement("style");return t.textContent=n,e.append(t),t}}function ue(e){const n=e.tagName.toLowerCase(),o=/^(input|select|textarea)$/.test(n)?e.getAttribute("aria-label")||e.getAttribute("name")||e.getAttribute("placeholder")||"":e.getAttribute("aria-label")||e.innerText||e.getAttribute("alt")||e.getAttribute("title")||"";return{tag:n,text:String(o).replace(/\s+/g," ").trim().slice(0,100)}}export function renderFeedback(e,n){const t=K(e.motion),o={...ee,...e.texts||{}},r=(e.categories||["bug","idea","other"]).filter(p=>["bug","idea","other"].includes(p)),s=document.createElement("div");s.setAttribute("data-noanalytics","");const v=s.attachShadow({mode:"open"}),A=Q(v),x=X("feedback",s,v,e,(p,m)=>{const k=/^#[0-9a-f]{6}$/i.test(p.color||"")?p.color:"#2563eb";A.textContent=de(k,Y(p),e.position==="left",m,t)}),b=a("div",{class:"root"});v.append(b),document.body.append(s),x.update();let d=null,h=null,l=!1,E=null,u={category:r[0]||"other",message:"",email:"",element:null};e.button!==!1&&!n.hidden?.()&&(h=a("div",{class:"dock"},[a("button",{class:"hide",type:"button","aria-label":o.hide,title:o.hide,text:"\u2715",onclick:()=>{n.hide?.(),h.remove(),h=null}}),a("button",{class:"launch",type:"button",text:o.button,onclick:()=>L()})]),b.append(h),t.nudge&&ce(h.lastChild,"feedback"));const z=p=>{p.key==="Escape"&&d&&!l&&M()};function M(){const p=d;d=null,p&&Z(t,[p],()=>p.remove()),document.removeEventListener("keydown",z,!0),h&&(h.hidden=!1,h.lastChild.focus({preventScroll:!0}))}function g(){d.hidden=!0,l=!0;const p=a("div",{class:"hint",role:"status",text:o.pointing}),m=a("div",{class:"box",hidden:""});b.append(p,m);const k=i=>i===s||s.contains(i),C=i=>{const c=i.target;if(!c?.getBoundingClientRect||k(c))return;const f=c.getBoundingClientRect();m.hidden=!1,Object.assign(m.style,{left:`${f.left}px`,top:`${f.top}px`,width:`${f.width}px`,height:`${f.height}px`})},w=()=>{document.removeEventListener("mousemove",C,!0),document.removeEventListener("click",T,!0),document.removeEventListener("keydown",$,!0),p.remove(),m.remove(),l=!1,E=null,d&&(d.hidden=!1,y())};function T(i){const c=i.target;if(!c?.tagName||k(c))return;i.preventDefault(),i.stopPropagation();const f=c.getBoundingClientRect(),S=n.selector(c);S&&(u.element={selector:S,...ue(c),x:Math.round(f.left+window.scrollX),y:Math.round(f.top+window.scrollY),w:Math.round(f.width),h:Math.round(f.height)}),w()}function $(i){i.key==="Escape"&&(i.stopPropagation(),w())}document.addEventListener("mousemove",C,!0),document.addEventListener("click",T,!0),document.addEventListener("keydown",$,!0),E=w}function y(p=""){const m=a("textarea",{part:"field","aria-label":o.placeholder,placeholder:o.placeholder,maxlength:"2000"});m.value=u.message;const k=a("button",{class:"btn",part:"button",type:"submit",text:o.send}),C=()=>{u.message=m.value,k.disabled=!m.value.trim()};m.addEventListener("input",C),C();const w=a("div",{class:"cats",role:"group","aria-label":o.title});for(const c of r)w.append(a("button",{class:"cat",part:"field",type:"button","aria-pressed":String(u.category===c),text:o[c],onclick:()=>{u.category=c;for(const f of w.children)f.setAttribute("aria-pressed",String(f===w.children[r.indexOf(c)]))}}));const T=u.element?a("div",{class:"picked"},[a("span",{text:`\u2713 ${u.element.text?`\u201C${u.element.text}\u201D`:`<${u.element.tag}>`}`}),a("button",{class:"link",type:"button",text:"\u2715","aria-label":"Remove",onclick:()=>{u.element=null,y()}})]):a("button",{class:"link",type:"button",text:`\u2316 ${o.point}`,onclick:g}),$=e.ask_email?a("input",{type:"email",part:"field",placeholder:o.email,"aria-label":o.email,maxlength:"200"}):null;$&&($.value=u.email,$.addEventListener("input",()=>{u.email=$.value}));const i=a("form",{class:"panel",part:"box",role:"dialog","aria-modal":"false","aria-labelledby":"fb-title"},[a("div",{class:"head"},[a("h2",{part:"title",id:"fb-title",text:o.title}),a("button",{class:"x",type:"button","aria-label":o.close,title:o.close,text:"\u2715",onclick:M})]),...r.length>1?[w]:[],m,T,...$?[$]:[],...p?[a("p",{class:"err",role:"alert",text:p})]:[],a("div",{class:"foot"},[k])]);i.addEventListener("submit",async c=>{if(c.preventDefault(),k.disabled)return;k.disabled=!0;const f=await n.submit({category:u.category,message:u.message.trim(),email:u.email.trim(),element:u.element});if(!d)return;if(!f.ok){y(f.message||"Couldn't send it. Please try again.");return}u={category:r[0]||"other",message:"",email:"",element:null};const S=a("div",{class:"panel still",part:"box"},[a("p",{class:"thanks",role:"status",text:o.thanks}),...n.branded?[V()]:[]]);d.replaceWith(S),d=S,setTimeout(()=>{d===S&&M()},2500)}),d?(i.classList.add("still"),d.replaceWith(i)):b.append(i),d=i,p||m.focus({preventScroll:!0})}function L(){if(!d){try{n.capture?.()}catch{}h&&(h.hidden=!0),document.addEventListener("keydown",z,!0),y()}}function R(){document.removeEventListener("keydown",z,!0),d=null,E?.(),x.stop(),s.remove()}return{open:L,isOpen:()=>!!d,remove:R}}const pe={title:"Would you say a few words about us?",placeholder:"What did you like?",stars:"Your rating",name:"Name as it should appear",role:"Role or company (optional)",email:"Email (optional, never shown)",send:"Send",thanks:"Thank you!",close:"Close"},fe=(e,n,t,o,r)=>`
  :host { all: initial; }
  * { box-sizing: border-box; }
  [hidden] { display: none !important; }
  .root { font: 14px/1.4 ${o||J}; color: ${n.fg}; }
  .shade { position: fixed; z-index: 2147482999; inset: 0; background: rgba(0,0,0,.4); }
  .panel {
    position: fixed; z-index: 2147483000; width: calc(100vw - 32px); max-width: 380px; overflow: auto;
    ${t==="center"?"max-height: calc(100vh - 32px); inset: 0; height: fit-content; margin: auto;":`max-height: calc(100vh - 32px - ${j(t==="left")}); bottom: calc(16px + ${j(t==="left")}); ${t==="left"?"left: 16px;":"right: 16px;"}`}
    padding: 16px; border-radius: 12px; background: ${n.bg}; border: 1px solid ${n.line};
    box-shadow: 0 10px 30px rgba(0,0,0,.2); display: flex; flex-direction: column; gap: 12px;
  }
  .head { display: flex; align-items: flex-start; justify-content: space-between; gap: 12px; }
  h2 { margin: 0; font-size: 16px; font-weight: 600; }
  .x { border: 0; background: none; color: inherit; opacity: .6; cursor: pointer; font-size: 18px; line-height: 1; padding: 2px; }
  .x:hover, .x:focus-visible { opacity: 1; }
  .stars { display: flex; gap: 2px; border: 0; padding: 0; margin: 0; }
  .star { border: 0; background: none; padding: 2px; cursor: pointer; font-size: 26px; line-height: 1; color: ${n.fieldLine}; }
  .star[aria-checked="true"], .star.lit { color: ${e}; }
  .star:focus-visible { outline: 2px solid ${e}; outline-offset: 1px; border-radius: 4px; }
  textarea, input[type="text"], input[type="email"] {
    width: 100%; padding: 9px 12px; border-radius: 8px; font: inherit; color: inherit; background: ${n.field};
    border: 1px solid ${n.fieldLine};
  }
  textarea { min-height: 96px; resize: vertical; }
  textarea:focus, input:focus { outline: none; border-color: ${e}; }
  .agree { display: flex; align-items: flex-start; gap: 8px; font-size: 13px; cursor: pointer; }
  .agree input { margin: 2px 0 0; accent-color: ${e}; flex: none; }
  .foot { display: flex; align-items: center; justify-content: flex-end; gap: 8px; }
  .err { color: ${n.deep?"#fca5a5":"#dc2626"}; font-size: 13px; margin: 0; }
  .btn { border: 0; border-radius: 8px; padding: 8px 14px; cursor: pointer; font: inherit; font-weight: 600; background: ${e}; color: #fff; }
  .btn[disabled] { opacity: .45; cursor: default; }
  .thanks { margin: 4px 0; font-weight: 600; }
  .credit { margin: 10px 0 0; font-size: 12px; font-weight: 400; opacity: 0.7; }
  .credit a { color: inherit; text-decoration: none; }
  .credit a:hover { text-decoration: underline; }
  ${t==="center"?`@media (max-width: 600px) {
    .panel { inset: auto 0 0 0; margin: 0; width: 100%; max-width: none; max-height: 88vh; border-radius: 12px 12px 0 0; border-bottom: 0; }
  }`:""}
  ${H(r,{box:".panel",shade:t==="center"?".shade":"",dim:t==="center"?".shade":"",left:t==="left",sheet:t==="center"})}
  .panel.still:not(.out) { animation: none; }
`;export function renderTestimonial(e,n){const t={...pe,...e.texts||{}};if(!t.consent)return n.closed(!1),{remove(){}};const o=["left","center"].includes(e.position)?e.position:"right",r=K(e.motion),s=document.createElement("div");s.setAttribute("data-noanalytics","");const v=s.attachShadow({mode:"open"}),A=Q(v),x=X("testimonial",s,v,e,(g,y)=>{const L=/^#[0-9a-f]{6}$/i.test(g.color||"")?g.color:"#2563eb";A.textContent=fe(L,Y(g),o,y,r)}),b=a("div",{class:"root"});v.append(b),document.body.append(s),x.update();let d=!1,h=!1,l={text:"",rating:0,name:"",role:"",email:"",consent:!1};const E=g=>{d||(d=!0,document.removeEventListener("keydown",z,!0),x.stop(),g===!0?Z(r,[...b.querySelectorAll(".panel, .shade")],()=>s.remove()):s.remove())},u=()=>{d||(E(!0),n.closed(h))};function z(g){g.key==="Escape"&&(o==="center"||g.composedPath().includes(s))&&u()}document.addEventListener("keydown",z,!0);function M(g=""){const y=a("textarea",{part:"field","aria-label":t.placeholder,placeholder:t.placeholder,maxlength:"1000"});y.value=l.text;const L=(i,c,f)=>{const S=a("input",{type:c,part:"field",placeholder:t[i],"aria-label":t[i],maxlength:String(f)});return S.value=l[i],S.addEventListener("input",()=>{l[i]=S.value,k()}),S},R=L("name","text",80),p=a("input",{type:"checkbox"});p.checked=l.consent;const m=a("button",{class:"btn",part:"button",type:"submit",text:t.send});function k(){l.text=y.value,l.consent=p.checked,m.disabled=!y.value.trim()||!R.value.trim()||!p.checked}y.addEventListener("input",k),p.addEventListener("change",k),k();const C=a("div",{class:"stars",role:"radiogroup","aria-label":t.stars}),w=()=>[...C.children].forEach((i,c)=>{i.setAttribute("aria-checked",String(l.rating===c+1)),i.classList.toggle("lit",c<l.rating),i.tabIndex=(l.rating?l.rating===c+1:c===0)?0:-1});for(let i=1;i<=5;i+=1)C.append(a("button",{class:"star",type:"button",role:"radio","aria-label":`${i} / 5`,text:"\u2605",onclick:()=>{l.rating=l.rating===i?0:i,w()},onkeydown:c=>{const f=["ArrowRight","ArrowUp"].includes(c.key)?1:["ArrowLeft","ArrowDown"].includes(c.key)?-1:0;f&&(c.preventDefault(),l.rating=Math.min(5,Math.max(1,(l.rating||(f>0?0:2))+f)),w(),C.children[l.rating-1].focus())}}));w();const T=a("form",{class:"panel",part:"box",role:"dialog","aria-modal":String(o==="center"),"aria-labelledby":"tm-title"},[a("div",{class:"head"},[a("h2",{part:"title",id:"tm-title",text:t.title}),a("button",{class:"x",type:"button","aria-label":t.close,title:t.close,text:"\u2715",onclick:u})]),...e.ask_rating?[C]:[],y,R,...e.ask_role?[L("role","text",100)]:[],...e.ask_email?[L("email","email",200)]:[],a("label",{class:"agree",part:"label"},[p,a("span",{text:t.consent})]),...g?[a("p",{class:"err",role:"alert",text:g})]:[],a("div",{class:"foot"},[m])]);T.addEventListener("submit",async i=>{if(i.preventDefault(),m.disabled)return;m.disabled=!0;const c=await n.submit({text:l.text.trim(),rating:e.ask_rating?l.rating:0,name:l.name.trim(),role:l.role.trim(),email:l.email.trim(),consent:l.consent});if(!d){if(!c.ok){M(c.message||"Couldn't send it. Please try again.");return}h=!0,b.querySelector(".panel").replaceWith(a("div",{class:"panel still",part:"box"},[a("p",{class:"thanks",role:"status",text:t.thanks}),...n.branded?[V()]:[]])),setTimeout(u,2500)}});const $=b.querySelector(".panel");if($)T.classList.add("still"),$.replaceWith(T);else{const i=a("div",{class:"shade",part:"backdrop",onclick:()=>{r.outside!==!1&&u()}});b.append(...o==="center"?[i]:[],T)}g||y.focus({preventScroll:!0})}return M(),{remove:E}}
