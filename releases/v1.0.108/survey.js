const ie={next:"Next",submit:"Send",skip:"Skip",close:"Close",thanks:"Thanks for your feedback!",placeholder:"Type your answer\u2026",yes:"Yes",no:"No",npsLow:"Not likely",npsHigh:"Very likely",other:"Other"},ae=/^#[0-9a-f]{6}$/i,B="#111827",D="#f9fafb",W=e=>{const[t,n,o]=[1,3,5].map(i=>{const a=parseInt(e.slice(i,i+2),16)/255;return a<=.03928?a/12.92:((a+.055)/1.055)**2.4});return .2126*t+.7152*n+.0722*o},Q=(e,t)=>{const[n,o]=[W(e),W(t)].sort((i,a)=>a-i);return(n+.05)/(o+.05)},ce=e=>Q(e,B)>=Q(e,D)?B:D,de=e=>{const t=ae.test(e.background||"")?e.background:"";if(!t)return e.theme==="dark"?{deep:!0,bg:B,fg:D,line:"#374151",faint:"#1f2937",fieldLine:"#4b5563",field:"#1f2937",mute:"#1f2937",chip:"#00000066"}:{deep:!1,bg:"#ffffff",fg:B,line:"#e5e7eb",faint:"#f3f4f6",fieldLine:"#d1d5db",field:"#ffffff",mute:"#f3f4f6",chip:"#ffffffcc"};const n=ce(t),o=n===D;return{deep:o,bg:t,fg:n,line:o?"rgba(255,255,255,.22)":"rgba(0,0,0,.14)",faint:o?"rgba(255,255,255,.10)":"rgba(0,0,0,.06)",fieldLine:o?"rgba(255,255,255,.34)":"rgba(0,0,0,.24)",field:o?"rgba(255,255,255,.08)":"rgba(255,255,255,.72)",mute:o?"rgba(255,255,255,.12)":"rgba(0,0,0,.07)",chip:o?"rgba(0,0,0,.4)":"rgba(255,255,255,.85)"}},K=["class","data-theme","data-bs-theme"],le=()=>{for(const e of[document.documentElement,document.body]){if(!e)continue;const t=K.flatMap(n=>n==="class"?[...e.classList]:[e.getAttribute(n)]);if(t.includes("dark"))return!0;if(t.includes("light"))return!1}return!!window.matchMedia?.("(prefers-color-scheme: dark)").matches},pe=/^rgba?\(([\d.]+), ([\d.]+), ([\d.]+)(?:, ([\d.]+))?\)$/,ee=(e,t)=>{if(!e)return"";t.style.color="",t.style.color=e;const n=t.style.color&&pe.exec(getComputedStyle(t).color);return!n||n[4]!==void 0&&Number(n[4])<1?"":`#${n.slice(1,4).map(o=>Math.min(255,Math.round(Number(o))).toString(16).padStart(2,"0")).join("")}`},ue=e=>{const t=e.replace(/[{};<>\\/\n\r]/g,"").slice(0,300).trim();return t.split('"').length%2&&t.split("'").length%2?t:""},fe=/^-?[A-Za-z_][A-Za-z0-9_-]{0,39}$/,me=e=>typeof e=="string"?e.trim().split(/\s+/).filter(t=>fe.test(t)).slice(0,5):[],be=(e,t,n,o,i)=>{t.setAttribute("data-sg-widget",e);for(const S of me(o.css_class))t.classList.add(S);const a=document.createElement("i");a.hidden=!0,n.append(a);let l="",g=!1;const p=()=>{if(t.isConnected)g=!0;else if(g)return R();const S=t.isConnected?getComputedStyle(t):null,y=q=>S?S.getPropertyValue(q).trim():"",w=ee(y("--sg-bg"),a),h=ee(y("--sg-accent"),a),O=ue(y("--sg-font")),E={...o,theme:o.theme==="auto"?le()?"dark":"light":o.theme,...w&&{background:w},...h&&{color:h}},L=JSON.stringify([E,O]);L!==l&&(l=L,i(E,O))},u=window.matchMedia?.("(prefers-color-scheme: dark)");u?.addEventListener?.("change",p);const v=typeof MutationObserver=="function"?new MutationObserver(p):null;document.documentElement&&v?.observe(document.documentElement,{attributes:!0,attributeFilter:[...K,"style"]}),document.body&&v?.observe(document.body,{attributes:!0,attributeFilter:K}),document.readyState!=="complete"&&window.addEventListener("load",p);function R(){u?.removeEventListener?.("change",p),v?.disconnect(),window.removeEventListener("load",p)}return p(),{update:p,stop:R}},F={zoom:"opacity: 0; transform: scale(.92);",fade:"opacity: 0;",up:"opacity: 0; transform: translateY(48px);",down:"opacity: 0; transform: translateY(-48px);",side:"opacity: 0; transform: translateX(64px);",none:""},U={normal:[400,220],quick:[240,150],slow:[650,360]},te={light:".2",dark:".7"},P=(e,t)=>typeof t=="string"&&Object.prototype.hasOwnProperty.call(e,t),ge=(e,t)=>{const n=e&&typeof e=="object"?e:{},o=P(F,n.in)?n.in:P(F,t)?t:"zoom";return{in:o,out:P(F,n.out)?n.out:o,speed:P(U,n.speed)?n.speed:"normal",shade:P(te,n.shade)?te[n.shade]:"",blur:n.blur===!0,outside:typeof n.close_outside=="boolean"?n.close_outside:null,nudge:n.nudge===!0}},ne=(e,t)=>e==="side"&&t?F.side.replace("64px","-64px"):F[e],xe=(e,{box:t,shade:n="",dim:o="",left:i=!1,sheet:a=!1})=>{const[l,g]=U[e.speed],p=n?`${t}, ${n}`:t,u=n?`${t}.out, ${n}.out`:`${t}.out`;return`
  ${e.in==="none"?`${p} { animation: none; }`:`${t} { animation: sg-in ${l}ms cubic-bezier(.2,.8,.2,1) backwards; }
  ${n?`${n} { animation: sg-fade-in ${Math.round(l*.75)}ms ease-out backwards; }`:""}`}
  ${e.out==="none"?`${u} { animation: none; }`:`${t}.out { animation: sg-out ${g}ms ease-in forwards; }
  ${n?`${n}.out { animation: sg-fade-out ${g}ms ease-in forwards; }`:""}`}
  ${o&&(e.shade||e.blur)?`${o} { ${e.shade?`background: rgba(0,0,0,${e.shade});`:""}${e.blur?" -webkit-backdrop-filter: blur(4px); backdrop-filter: blur(4px);":""} }`:""}
  @keyframes sg-in { from { ${ne(e.in,i)} } }
  @keyframes sg-out { to { ${ne(e.out,i)} } }
  @keyframes sg-fade-in { from { opacity: 0; } }
  @keyframes sg-fade-out { to { opacity: 0; } }
  @keyframes sg-rise { from { transform: translateY(100%); } }
  @keyframes sg-sink { to { transform: translateY(100%); } }
  ${a?`@media (max-width: 600px) {
    ${e.in==="none"?"":`${t} { animation-name: sg-rise; }`}
    ${e.out==="none"?"":`${t}.out { animation-name: sg-sink; }`}
  }`:""}
  @media (prefers-reduced-motion: reduce) {
    ${e.in==="none"?"":`${p} { animation-name: sg-fade-in; animation-duration: 150ms; }`}
    ${e.out==="none"?"":`${u} { animation-name: sg-fade-out; animation-duration: 150ms; }`}
  }`},Se=e=>`
  .nudge { animation: sg-nudge .9s ease-in-out 1; }
  @keyframes sg-nudge { 20%, 60% { translate: ${e}; } 40%, 80% { translate: 0 0; } }
  @media (prefers-reduced-motion: reduce) { .nudge { animation: none; } }`,oe=new Set,Ee=(e,t)=>{oe.has(t)||(oe.add(t),setTimeout(()=>{e.isConnected&&!e.hidden&&!e.closest?.("[hidden]")&&e.classList.add("nudge")},4e3))},he=(e,t,n)=>{for(const i of t)i?.classList.add("out");if(e.out==="none")return n();const o=window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;setTimeout(n,o?160:U[e.speed][1]+10)},ye='system-ui, -apple-system, "Segoe UI", Roboto, sans-serif',we=(e,t,n,o,i)=>`
  :host { all: initial; ${n==="inline"?"display: block;":""} }
  .wrap {
    box-sizing: border-box;
    ${n==="inline"?"margin: 24px 0;":n==="center"?"position: fixed; z-index: 2147483000; inset: 0; display: flex; align-items: center; justify-content: center; background: rgba(0,0,0,.35);":"position: fixed; z-index: 2147483000; right: 16px; bottom: calc(16px + var(--analytics-banner-right, 0px)); left: 16px; display: flex; justify-content: flex-end; pointer-events: none;"}
    font: 15px/1.4 ${o||ye};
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
  textarea, .own {
    box-sizing: border-box; width: 100%; min-height: 80px; padding: 9px 12px; border-radius: 8px; resize: vertical;
    border: 1px solid ${t.fieldLine}; background: none; color: inherit; font: inherit;
  }
  .own { min-height: 0; }
  .own[hidden] { display: none; }
  textarea:focus, .own:focus { outline: none; border-color: ${e}; }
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
  ${n==="inline"?"":xe(i,{box:".box",shade:n==="center"?".wrap":"",dim:n==="center"?".wrap":"",sheet:n==="center"})}
`,r=(e,t={},n=[])=>{const o=document.createElement(e);for(const[i,a]of Object.entries(t))i==="text"?o.textContent=a:i.startsWith("on")?o.addEventListener(i.slice(2),a):o.setAttribute(i,a);for(const i of n)o.append(i);return o},ke=()=>r("p",{class:"credit"},[r("a",{href:"https://sitegoose.com/?utm_source=powered-by&utm_medium=widget",target:"_blank",rel:"noopener",text:"Powered by SiteGoose"})]);function $e(e,t=""){try{if(!(e instanceof ShadowRoot))throw new Error("no shadow root");const n=new CSSStyleSheet;return n.replaceSync(t),e.adoptedStyleSheets=[...e.adoptedStyleSheets,n],{set textContent(o){n.replaceSync(o)}}}catch{const n=document.createElement("style");return n.textContent=t,e.append(n),n}}function ve(e,t){for(const n of e.logic||[])if(Array.isArray(t)?n.op==="is"&&t.includes(n.value):n.op==="is"?String(t)===n.value:typeof t=="number"&&(n.op==="lte"?t<=Number(n.value):t>=Number(n.value)))return n.to;return null}export function renderSurvey(e,t,n=null){const o={...ie,...e.texts||{}},i=e.look||{},a=(e.questions||[]).filter(s=>s&&s.id&&s.text);if(!a.length)return t.done(),()=>{};const l=!!n,g=l?"inline":i.position,p=ge(i.motion),u=document.createElement("div");u.setAttribute("data-noanalytics","");const v=u.attachShadow({mode:"open"}),R=$e(v),S=be("survey",u,v,i,(s,d)=>{const A=/^#[0-9a-f]{6}$/i.test(s.color||"")?s.color:"#2563eb";R.textContent=we(A,de(s),g,d,p)}),y=l?r("section",{class:"box",part:"box","aria-labelledby":"q"}):r("div",{class:"box",part:"box",role:"dialog","aria-modal":g==="center"?"true":"false","aria-labelledby":"q"}),w=r("div",g==="center"?{class:"wrap",part:"backdrop"}:{class:"wrap"},[y]);v.append(w),(n||document.body).append(u),S.update();let h=0,O=!1,E=!1,L=null;if(l){const s=()=>{L?.disconnect(),t.shown?.()};typeof IntersectionObserver=="function"?(L=new IntersectionObserver(d=>d.some(A=>A.isIntersecting)&&s()),L.observe(u)):s()}const q=s=>{E=!0,L?.disconnect(),S.stop(),document.removeEventListener("keydown",X,!0),s&&!l?he(p,[y,g==="center"?w:null],()=>u.remove()):u.remove()},N=()=>{E||(q(!0),t.close(O))},X=s=>{s.key==="Escape"&&(g==="center"||s.composedPath().includes(u))&&N()};if(l||document.addEventListener("keydown",X,!0),g==="center"&&p.outside===!0){let s=null;w.addEventListener("pointerdown",d=>{s=d.target}),w.addEventListener("click",d=>{d.target===w&&s===w&&N()})}const se=()=>{if(!O)return N();t.complete();const s=r("p",{class:"thanks",role:"status",text:o.thanks});if(l)return y.replaceChildren(s);y.replaceChildren(s,...t.branded?[ke()]:[]),setTimeout(()=>{E||(q(!0),t.done())},2500)},G=(s=null)=>{const d=s&&s!=="end"?a.findIndex(A=>A.id===s):-1;h=s==="end"?a.length:d>h?d:h+1,h>=a.length?se():Z()};function Z(){const s=a[h];let d=s.type==="multi"?[]:null;const A=h===a.length-1,z=r("button",{class:"btn",part:"button",type:"button",text:A?o.submit:o.next}),T=f=>{d=f,z.disabled=d===null||d===""||Array.isArray(d)&&!d.length};T(d);let k;if(s.type==="choice"||s.type==="multi"||s.type==="yesno"){const f=s.type==="yesno"?[["yes",o.yes],["no",o.no]]:(s.options||[]).map(c=>[c,c]),C=s.other&&s.type!=="yesno",x=C?r("input",{class:"own",part:"field",type:"text",maxlength:"200",hidden:"","aria-label":o.other,placeholder:o.placeholder}):null;let m=s.type==="multi"?[]:null,b=!1;const _=()=>{const c=b?x.value.trim():"";s.type==="multi"?T(b&&!c?[]:[...m,...c?[c]:[]]):T(b?c||null:m)},j=r("div",{class:"opts",role:s.type==="multi"?"group":"radiogroup","aria-labelledby":"q"}),I=(c,$)=>{c.classList.toggle("on",$),c.setAttribute("aria-pressed",String($))},J=(c,$)=>{const M=r("button",{class:"opt",part:"field",type:"button","aria-pressed":"false",text:c});M.addEventListener("click",()=>$(M)),j.append(M)};for(const[c,$]of f)J($,M=>{if(s.type==="multi")m=m.includes(c)?m.filter(V=>V!==c):[...m,c],I(M,m.includes(c));else{for(const V of j.children)I(V,!1);I(M,!0),m=c,b=!1,x&&(x.hidden=!0)}_()});C&&(J(o.other,c=>{if(b=s.type==="multi"?!b:!0,s.type!=="multi"){for(const $ of j.children)I($,!1);m=null}I(c,b),x.hidden=!b,b&&x.focus({preventScroll:!0}),_()}),x.addEventListener("input",_),x.addEventListener("keydown",c=>{c.key==="Enter"&&z.click()})),k=C?r("div",{class:"opts"},[j,x]):j}else if(s.type==="rating"||s.type==="nps"){const f=s.type==="nps"?0:1,C=s.type==="nps"||s.scale===10?10:5,x=r("div",{class:"scale",role:"radiogroup","aria-labelledby":"q"});for(let m=f;m<=C;m++){const b=r("button",{class:"opt",part:"field",type:"button","aria-pressed":"false",text:String(m)});b.addEventListener("click",()=>{for(const _ of x.children)_.classList.remove("on"),_.setAttribute("aria-pressed","false");b.classList.add("on"),b.setAttribute("aria-pressed","true"),T(m)}),x.append(b)}k=r("div",{},[x]),s.type==="nps"&&k.append(r("div",{class:"ends"},[r("span",{text:o.npsLow}),r("span",{text:o.npsHigh})]))}else{const f=r("textarea",{part:"field","aria-labelledby":"q",placeholder:o.placeholder,maxlength:"1000"});f.addEventListener("input",()=>T(f.value.trim())),k=f}const Y=l&&s.type==="yesno";if(Y){k.classList.add("row");for(const f of k.children)f.addEventListener("click",()=>z.click())}z.addEventListener("click",()=>{z.disabled||(O=!0,t.answer(s.id,d).then(f=>{f===403&&N()}),G(ve(s,d)))});const re=r("div",{class:"dots","aria-hidden":"true"},a.length>1?a.map((f,C)=>r("span",{class:`dot${C<=h?" on":""}`})):[]),H=r("div",{class:"actions"});!s.required&&!Y&&H.append(r("button",{class:"link",type:"button",text:o.skip,onclick:()=>G()})),Y||H.append(z),y.replaceChildren(r("div",{class:"head"},[r("p",{class:"q",part:"title",id:"q",text:s.text}),...l?[]:[r("button",{class:"x",type:"button","aria-label":o.close,title:o.close,text:"\u2715",onclick:N})]]),k,...Y?[]:[r("div",{class:"foot"},[l?r("span"):re,H])]),i.position==="center"&&(k.querySelector?.("button, textarea")||k).focus?.({preventScroll:!0})}return Z(),()=>{E||q()}}
