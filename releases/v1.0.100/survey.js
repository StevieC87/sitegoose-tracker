const Q={next:"Next",submit:"Send",skip:"Skip",close:"Close",thanks:"Thanks for your feedback!",placeholder:"Type your answer\u2026",yes:"Yes",no:"No",npsLow:"Not likely",npsHigh:"Very likely"},ee=/^#[0-9a-f]{6}$/i,I="#111827",F="#f9fafb",B=e=>{const[t,n,o]=[1,3,5].map(r=>{const i=parseInt(e.slice(r,r+2),16)/255;return i<=.03928?i/12.92:((i+.055)/1.055)**2.4});return .2126*t+.7152*n+.0722*o},K=(e,t)=>{const[n,o]=[B(e),B(t)].sort((r,i)=>i-r);return(n+.05)/(o+.05)},te=e=>K(e,I)>=K(e,F)?I:F,ne=e=>{const t=ee.test(e.background||"")?e.background:"";if(!t)return e.theme==="dark"?{deep:!0,bg:I,fg:F,line:"#374151",faint:"#1f2937",fieldLine:"#4b5563",field:"#1f2937",mute:"#1f2937",chip:"#00000066"}:{deep:!1,bg:"#ffffff",fg:I,line:"#e5e7eb",faint:"#f3f4f6",fieldLine:"#d1d5db",field:"#ffffff",mute:"#f3f4f6",chip:"#ffffffcc"};const n=te(t),o=n===F;return{deep:o,bg:t,fg:n,line:o?"rgba(255,255,255,.22)":"rgba(0,0,0,.14)",faint:o?"rgba(255,255,255,.10)":"rgba(0,0,0,.06)",fieldLine:o?"rgba(255,255,255,.34)":"rgba(0,0,0,.24)",field:o?"rgba(255,255,255,.08)":"rgba(255,255,255,.72)",mute:o?"rgba(255,255,255,.12)":"rgba(0,0,0,.07)",chip:o?"rgba(0,0,0,.4)":"rgba(255,255,255,.85)"}},R=["class","data-theme","data-bs-theme"],oe=()=>{for(const e of[document.documentElement,document.body]){if(!e)continue;const t=R.flatMap(n=>n==="class"?[...e.classList]:[e.getAttribute(n)]);if(t.includes("dark"))return!0;if(t.includes("light"))return!1}return!!window.matchMedia?.("(prefers-color-scheme: dark)").matches},se=/^rgba?\(([\d.]+), ([\d.]+), ([\d.]+)(?:, ([\d.]+))?\)$/,U=(e,t)=>{if(!e)return"";t.style.color="",t.style.color=e;const n=t.style.color&&se.exec(getComputedStyle(t).color);return!n||n[4]!==void 0&&Number(n[4])<1?"":`#${n.slice(1,4).map(o=>Math.min(255,Math.round(Number(o))).toString(16).padStart(2,"0")).join("")}`},re=e=>{const t=e.replace(/[{};<>\\/\n\r]/g,"").slice(0,300).trim();return t.split('"').length%2&&t.split("'").length%2?t:""},ie=/^-?[A-Za-z_][A-Za-z0-9_-]{0,39}$/,ae=e=>typeof e=="string"?e.trim().split(/\s+/).filter(t=>ie.test(t)).slice(0,5):[],ce=(e,t,n,o,r)=>{t.setAttribute("data-sg-widget",e);for(const k of ae(o.css_class))t.classList.add(k);const i=document.createElement("i");i.hidden=!0,n.append(i);let d="",b=!1;const l=()=>{if(t.isConnected)b=!0;else if(b)return N();const k=t.isConnected?getComputedStyle(t):null,h=A=>k?k.getPropertyValue(A).trim():"",w=U(h("--sg-bg"),i),y=U(h("--sg-accent"),i),E=re(h("--sg-font")),v={...o,theme:o.theme==="auto"?oe()?"dark":"light":o.theme,...w&&{background:w},...y&&{color:y}},S=JSON.stringify([v,E]);S!==d&&(d=S,r(v,E))},p=window.matchMedia?.("(prefers-color-scheme: dark)");p?.addEventListener?.("change",l);const $=typeof MutationObserver=="function"?new MutationObserver(l):null;document.documentElement&&$?.observe(document.documentElement,{attributes:!0,attributeFilter:[...R,"style"]}),document.body&&$?.observe(document.body,{attributes:!0,attributeFilter:R}),document.readyState!=="complete"&&window.addEventListener("load",l);function N(){p?.removeEventListener?.("change",l),$?.disconnect(),window.removeEventListener("load",l)}return l(),{update:l,stop:N}},M={zoom:"opacity: 0; transform: scale(.92);",fade:"opacity: 0;",up:"opacity: 0; transform: translateY(48px);",down:"opacity: 0; transform: translateY(-48px);",side:"opacity: 0; transform: translateX(64px);",none:""},Y={normal:[400,220],quick:[240,150],slow:[650,360]},X={light:".2",dark:".7"},q=(e,t)=>typeof t=="string"&&Object.prototype.hasOwnProperty.call(e,t),de=(e,t)=>{const n=e&&typeof e=="object"?e:{},o=q(M,n.in)?n.in:q(M,t)?t:"zoom";return{in:o,out:q(M,n.out)?n.out:o,speed:q(Y,n.speed)?n.speed:"normal",shade:q(X,n.shade)?X[n.shade]:"",blur:n.blur===!0,outside:typeof n.close_outside=="boolean"?n.close_outside:null,nudge:n.nudge===!0}},G=(e,t)=>e==="side"&&t?M.side.replace("64px","-64px"):M[e],le=(e,{box:t,shade:n="",dim:o="",left:r=!1,sheet:i=!1})=>{const[d,b]=Y[e.speed],l=n?`${t}, ${n}`:t,p=n?`${t}.out, ${n}.out`:`${t}.out`;return`
  ${e.in==="none"?`${l} { animation: none; }`:`${t} { animation: sg-in ${d}ms cubic-bezier(.2,.8,.2,1) backwards; }
  ${n?`${n} { animation: sg-fade-in ${Math.round(d*.75)}ms ease-out backwards; }`:""}`}
  ${e.out==="none"?`${p} { animation: none; }`:`${t}.out { animation: sg-out ${b}ms ease-in forwards; }
  ${n?`${n}.out { animation: sg-fade-out ${b}ms ease-in forwards; }`:""}`}
  ${o&&(e.shade||e.blur)?`${o} { ${e.shade?`background: rgba(0,0,0,${e.shade});`:""}${e.blur?" -webkit-backdrop-filter: blur(4px); backdrop-filter: blur(4px);":""} }`:""}
  @keyframes sg-in { from { ${G(e.in,r)} } }
  @keyframes sg-out { to { ${G(e.out,r)} } }
  @keyframes sg-fade-in { from { opacity: 0; } }
  @keyframes sg-fade-out { to { opacity: 0; } }
  @keyframes sg-rise { from { transform: translateY(100%); } }
  @keyframes sg-sink { to { transform: translateY(100%); } }
  ${i?`@media (max-width: 600px) {
    ${e.in==="none"?"":`${t} { animation-name: sg-rise; }`}
    ${e.out==="none"?"":`${t}.out { animation-name: sg-sink; }`}
  }`:""}
  @media (prefers-reduced-motion: reduce) {
    ${e.in==="none"?"":`${l} { animation-name: sg-fade-in; animation-duration: 150ms; }`}
    ${e.out==="none"?"":`${p} { animation-name: sg-fade-out; animation-duration: 150ms; }`}
  }`},xe=e=>`
  .nudge { animation: sg-nudge .9s ease-in-out 1; }
  @keyframes sg-nudge { 20%, 60% { translate: ${e}; } 40%, 80% { translate: 0 0; } }
  @media (prefers-reduced-motion: reduce) { .nudge { animation: none; } }`,Z=new Set,ye=(e,t)=>{Z.has(t)||(Z.add(t),setTimeout(()=>{e.isConnected&&!e.hidden&&!e.closest?.("[hidden]")&&e.classList.add("nudge")},4e3))},pe=(e,t,n)=>{for(const r of t)r?.classList.add("out");if(e.out==="none")return n();const o=window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;setTimeout(n,o?160:Y[e.speed][1]+10)},ue='system-ui, -apple-system, "Segoe UI", Roboto, sans-serif',fe=(e,t,n,o,r)=>`
  :host { all: initial; ${n==="inline"?"display: block;":""} }
  .wrap {
    box-sizing: border-box;
    ${n==="inline"?"margin: 24px 0;":n==="center"?"position: fixed; z-index: 2147483000; inset: 0; display: flex; align-items: center; justify-content: center; background: rgba(0,0,0,.35);":"position: fixed; z-index: 2147483000; right: 16px; bottom: 16px; left: 16px; display: flex; justify-content: flex-end; pointer-events: none;"}
    font: 15px/1.4 ${o||ue};
  }
  .box {
    pointer-events: auto; box-sizing: border-box; width: 100%; max-width: ${n==="inline"?"520px":"360px"}; padding: 18px;
    border-radius: 12px; ${n==="inline"?"":"box-shadow: 0 10px 30px rgba(0,0,0,.2);"}
    background: ${t.bg}; color: ${t.fg};
    border: 1px solid ${t.line};
  }
  .head { display: flex; align-items: flex-start; gap: 12px; }
  .q { flex: 1; margin: 0 0 14px; font-size: 16px; font-weight: 600; }
  .x { border: 0; background: none; color: inherit; opacity: .6; cursor: pointer; font-size: 18px; line-height: 1; padding: 2px; }
  .x:hover, .x:focus-visible { opacity: 1; }
  .opts { display: flex; flex-direction: column; gap: 8px; }
  .opts.row { flex-direction: row; }
  .opts.row .opt { flex: 0 1 120px; justify-content: center; }
  .opt {
    display: flex; align-items: center; gap: 8px; padding: 9px 12px; border-radius: 8px; cursor: pointer;
    border: 1px solid ${t.fieldLine}; background: none; color: inherit; font: inherit; text-align: left;
  }
  .opt:hover, .opt:focus-visible, .opt.on { border-color: ${e}; outline: none; }
  .opt.on { background: ${e}22; }
  .scale { display: flex; flex-wrap: wrap; gap: 6px; }
  .scale .opt { justify-content: center; min-width: 32px; padding: 8px 0; flex: 1 0 32px; }
  .ends { display: flex; justify-content: space-between; margin-top: 6px; font-size: 12px; opacity: .7; }
  textarea {
    box-sizing: border-box; width: 100%; min-height: 80px; padding: 9px 12px; border-radius: 8px; resize: vertical;
    border: 1px solid ${t.fieldLine}; background: none; color: inherit; font: inherit;
  }
  textarea:focus { outline: none; border-color: ${e}; }
  .foot { display: flex; align-items: center; justify-content: space-between; gap: 8px; margin-top: 14px; }
  .dots { display: flex; gap: 4px; }
  .dot { width: 6px; height: 6px; border-radius: 50%; background: ${t.fieldLine}; }
  .dot.on { background: ${e}; }
  .actions { display: flex; gap: 8px; margin-left: auto; }
  .btn { border: 0; border-radius: 8px; padding: 8px 14px; cursor: pointer; font: inherit; font-weight: 600; background: ${e}; color: #fff; }
  .btn[disabled] { opacity: .45; cursor: default; }
  .link { border: 0; background: none; color: inherit; opacity: .7; cursor: pointer; font: inherit; }
  .thanks { margin: 4px 0; font-weight: 600; }
  .credit { margin: 10px 0 0; font-size: 12px; font-weight: 400; opacity: 0.7; }
  .credit a { color: inherit; text-decoration: none; }
  .credit a:hover { text-decoration: underline; }
  ${n==="center"?`@media (max-width: 600px) {
    .wrap { align-items: flex-end; }
    .box { max-width: none; max-height: 88vh; overflow: auto; border-radius: 12px 12px 0 0; border-bottom: 0; }
  }`:""}
  ${n==="inline"?"":le(r,{box:".box",shade:n==="center"?".wrap":"",dim:n==="center"?".wrap":"",sheet:n==="center"})}
`,a=(e,t={},n=[])=>{const o=document.createElement(e);for(const[r,i]of Object.entries(t))r==="text"?o.textContent=i:r.startsWith("on")?o.addEventListener(r.slice(2),i):o.setAttribute(r,i);for(const r of n)o.append(r);return o},be=()=>a("p",{class:"credit"},[a("a",{href:"https://sitegoose.com/?utm_source=powered-by&utm_medium=widget",target:"_blank",rel:"noopener",text:"Powered by SiteGoose"})]);function me(e,t=""){try{if(!(e instanceof ShadowRoot))throw new Error("no shadow root");const n=new CSSStyleSheet;return n.replaceSync(t),e.adoptedStyleSheets=[...e.adoptedStyleSheets,n],{set textContent(o){n.replaceSync(o)}}}catch{const n=document.createElement("style");return n.textContent=t,e.append(n),n}}function ge(e,t){for(const n of e.logic||[])if(Array.isArray(t)?n.op==="is"&&t.includes(n.value):n.op==="is"?String(t)===n.value:typeof t=="number"&&(n.op==="lte"?t<=Number(n.value):t>=Number(n.value)))return n.to;return null}export function renderSurvey(e,t,n=null){const o={...Q,...e.texts||{}},r=e.look||{},i=(e.questions||[]).filter(s=>s&&s.id&&s.text);if(!i.length)return t.done(),()=>{};const d=!!n,b=d?"inline":r.position,l=de(r.motion),p=document.createElement("div");p.setAttribute("data-noanalytics","");const $=p.attachShadow({mode:"open"}),N=me($),k=ce("survey",p,$,r,(s,c)=>{const L=/^#[0-9a-f]{6}$/i.test(s.color||"")?s.color:"#2563eb";N.textContent=fe(L,ne(s),b,c,l)}),h=d?a("section",{class:"box",part:"box","aria-labelledby":"q"}):a("div",{class:"box",part:"box",role:"dialog","aria-modal":b==="center"?"true":"false","aria-labelledby":"q"}),w=a("div",b==="center"?{class:"wrap",part:"backdrop"}:{class:"wrap"},[h]);$.append(w),(n||document.body).append(p),k.update();let y=0,E=!1,v=!1,S=null;if(d){const s=()=>{S?.disconnect(),t.shown?.()};typeof IntersectionObserver=="function"?(S=new IntersectionObserver(c=>c.some(L=>L.isIntersecting)&&s()),S.observe(p)):s()}const A=s=>{v=!0,S?.disconnect(),k.stop(),document.removeEventListener("keydown",D,!0),s&&!d?pe(l,[h,b==="center"?w:null],()=>p.remove()):p.remove()},C=()=>{v||(A(!0),t.close(E))},D=s=>{s.key==="Escape"&&(b==="center"||s.composedPath().includes(p))&&C()};if(d||document.addEventListener("keydown",D,!0),b==="center"&&l.outside===!0){let s=null;w.addEventListener("pointerdown",c=>{s=c.target}),w.addEventListener("click",c=>{c.target===w&&s===w&&C()})}const J=()=>{if(!E)return C();t.complete();const s=a("p",{class:"thanks",role:"status",text:o.thanks});if(d)return h.replaceChildren(s);h.replaceChildren(s,...t.branded?[be()]:[]),setTimeout(()=>{v||(A(!0),t.done())},2500)},H=(s=null)=>{const c=s&&s!=="end"?i.findIndex(L=>L.id===s):-1;y=s==="end"?i.length:c>y?c:y+1,y>=i.length?J():V()};function V(){const s=i[y];let c=s.type==="multi"?[]:null;const L=y===i.length-1,z=a("button",{class:"btn",part:"button",type:"button",text:L?o.submit:o.next}),O=u=>{c=u,z.disabled=c===null||c===""||Array.isArray(c)&&!c.length};O(c);let m;if(s.type==="choice"||s.type==="multi"||s.type==="yesno"){const u=s.type==="yesno"?[["yes",o.yes],["no",o.no]]:(s.options||[]).map(f=>[f,f]);m=a("div",{class:"opts",role:s.type==="multi"?"group":"radiogroup","aria-labelledby":"q"});for(const[f,_]of u){const g=a("button",{class:"opt",part:"field",type:"button","aria-pressed":"false",text:_});g.addEventListener("click",()=>{if(s.type==="multi"){const x=c.includes(f)?c.filter(j=>j!==f):[...c,f];g.classList.toggle("on",x.includes(f)),g.setAttribute("aria-pressed",String(x.includes(f))),O(x)}else{for(const x of m.children)x.classList.remove("on"),x.setAttribute("aria-pressed","false");g.classList.add("on"),g.setAttribute("aria-pressed","true"),O(f)}}),m.append(g)}}else if(s.type==="rating"||s.type==="nps"){const u=s.type==="nps"?0:1,f=s.type==="nps"||s.scale===10?10:5,_=a("div",{class:"scale",role:"radiogroup","aria-labelledby":"q"});for(let g=u;g<=f;g++){const x=a("button",{class:"opt",part:"field",type:"button","aria-pressed":"false",text:String(g)});x.addEventListener("click",()=>{for(const j of _.children)j.classList.remove("on"),j.setAttribute("aria-pressed","false");x.classList.add("on"),x.setAttribute("aria-pressed","true"),O(g)}),_.append(x)}m=a("div",{},[_]),s.type==="nps"&&m.append(a("div",{class:"ends"},[a("span",{text:o.npsLow}),a("span",{text:o.npsHigh})]))}else{const u=a("textarea",{part:"field","aria-labelledby":"q",placeholder:o.placeholder,maxlength:"1000"});u.addEventListener("input",()=>O(u.value.trim())),m=u}const T=d&&s.type==="yesno";if(T){m.classList.add("row");for(const u of m.children)u.addEventListener("click",()=>z.click())}z.addEventListener("click",()=>{z.disabled||(E=!0,t.answer(s.id,c).then(u=>{u===403&&C()}),H(ge(s,c)))});const W=a("div",{class:"dots","aria-hidden":"true"},i.length>1?i.map((u,f)=>a("span",{class:`dot${f<=y?" on":""}`})):[]),P=a("div",{class:"actions"});!s.required&&!T&&P.append(a("button",{class:"link",type:"button",text:o.skip,onclick:()=>H()})),T||P.append(z),h.replaceChildren(a("div",{class:"head"},[a("p",{class:"q",part:"title",id:"q",text:s.text}),...d?[]:[a("button",{class:"x",type:"button","aria-label":o.close,title:o.close,text:"\u2715",onclick:C})]]),m,...T?[]:[a("div",{class:"foot"},[d?a("span"):W,P])]),r.position==="center"&&(m.querySelector?.("button, textarea")||m).focus?.({preventScroll:!0})}return V(),()=>{v||A()}}
