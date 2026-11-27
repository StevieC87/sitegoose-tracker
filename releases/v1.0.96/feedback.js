const X={button:"Feedback",title:"Send us feedback",bug:"Something's wrong",idea:"Idea",other:"Other",placeholder:"What happened, or what would you like?",point:"Point at it on the page",pointing:"Click the part of the page you mean \xB7 Esc to cancel",email:"Your email (optional, if you'd like a reply)",send:"Send",thanks:"Thanks! We've got it.",close:"Close",hide:"Hide the feedback tab"},K=/^#[0-9a-f]{6}$/i,T="#111827",R="#f9fafb",P=e=>{const[n,t,o]=[1,3,5].map(s=>{const p=parseInt(e.slice(s,s+2),16)/255;return p<=.03928?p/12.92:((p+.055)/1.055)**2.4});return .2126*n+.7152*t+.0722*o},N=(e,n)=>{const[t,o]=[P(e),P(n)].sort((s,p)=>p-s);return(t+.05)/(o+.05)},U=e=>N(e,T)>=N(e,R)?T:R,W=e=>{const n=K.test(e.background||"")?e.background:"";if(!n)return e.theme==="dark"?{deep:!0,bg:T,fg:R,line:"#374151",faint:"#1f2937",fieldLine:"#4b5563",field:"#1f2937",mute:"#1f2937",chip:"#00000066"}:{deep:!1,bg:"#ffffff",fg:T,line:"#e5e7eb",faint:"#f3f4f6",fieldLine:"#d1d5db",field:"#ffffff",mute:"#f3f4f6",chip:"#ffffffcc"};const t=U(n),o=t===R;return{deep:o,bg:n,fg:t,line:o?"rgba(255,255,255,.22)":"rgba(0,0,0,.14)",faint:o?"rgba(255,255,255,.10)":"rgba(0,0,0,.06)",fieldLine:o?"rgba(255,255,255,.34)":"rgba(0,0,0,.24)",field:o?"rgba(255,255,255,.08)":"rgba(255,255,255,.72)",mute:o?"rgba(255,255,255,.12)":"rgba(0,0,0,.07)",chip:o?"rgba(0,0,0,.4)":"rgba(255,255,255,.85)"}},O=["class","data-theme","data-bs-theme"],Y=()=>{for(const e of[document.documentElement,document.body]){if(!e)continue;const n=O.flatMap(t=>t==="class"?[...e.classList]:[e.getAttribute(t)]);if(n.includes("dark"))return!0;if(n.includes("light"))return!1}return!!window.matchMedia?.("(prefers-color-scheme: dark)").matches},q=/^rgba?\(([\d.]+), ([\d.]+), ([\d.]+)(?:, ([\d.]+))?\)$/,F=(e,n)=>{if(!e)return"";n.style.color="",n.style.color=e;const t=n.style.color&&q.exec(getComputedStyle(n).color);return!t||t[4]!==void 0&&Number(t[4])<1?"":`#${t.slice(1,4).map(o=>Math.min(255,Math.round(Number(o))).toString(16).padStart(2,"0")).join("")}`},G=e=>{const n=e.replace(/[{};<>\\/\n\r]/g,"").slice(0,300).trim();return n.split('"').length%2&&n.split("'").length%2?n:""},H=/^-?[A-Za-z_][A-Za-z0-9_-]{0,39}$/,Z=e=>typeof e=="string"?e.trim().split(/\s+/).filter(n=>H.test(n)).slice(0,5):[],I=(e,n,t,o,s)=>{n.setAttribute("data-sg-widget",e);for(const w of Z(o.css_class))n.classList.add(w);const p=document.createElement("i");p.hidden=!0,t.append(p);let M="",C=!1;const g=()=>{if(n.isConnected)C=!0;else if(C)return l();const w=n.isConnected?getComputedStyle(n):null,c=_=>w?w.getPropertyValue(_).trim():"",L=F(c("--sg-bg"),p),A=F(c("--sg-accent"),p),h=G(c("--sg-font")),m={...o,theme:o.theme==="auto"?Y()?"dark":"light":o.theme,...L&&{background:L},...A&&{color:A}},$=JSON.stringify([m,h]);$!==M&&(M=$,s(m,h))},d=window.matchMedia?.("(prefers-color-scheme: dark)");d?.addEventListener?.("change",g);const b=typeof MutationObserver=="function"?new MutationObserver(g):null;document.documentElement&&b?.observe(document.documentElement,{attributes:!0,attributeFilter:[...O,"style"]}),document.body&&b?.observe(document.body,{attributes:!0,attributeFilter:O}),document.readyState!=="complete"&&window.addEventListener("load",g);function l(){d?.removeEventListener?.("change",g),b?.disconnect(),window.removeEventListener("load",g)}return g(),{update:g,stop:l}},j='system-ui, -apple-system, "Segoe UI", Roboto, sans-serif',J=(e,n,t,o)=>`
  :host { all: initial; }
  * { box-sizing: border-box; }
  [hidden] { display: none !important; }
  .root { font: 14px/1.4 ${o||j}; color: ${n.fg}; }
  .dock {
    position: fixed; z-index: 2147482999; bottom: 96px; ${t?"left: 0; align-items: flex-start;":"right: 0; align-items: flex-end;"}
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
    position: fixed; z-index: 2147483000; bottom: 16px; ${t?"left: 16px;":"right: 16px;"}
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
`,i=(e,n={},t=[])=>{const o=document.createElement(e);for(const[s,p]of Object.entries(n))s==="text"?o.textContent=p:s.startsWith("on")?o.addEventListener(s.slice(2),p):o.setAttribute(s,p);for(const s of t)o.append(s);return o},D=()=>i("p",{class:"credit"},[i("a",{href:"https://sitegoose.com/?utm_source=powered-by&utm_medium=widget",target:"_blank",rel:"noopener",text:"Powered by SiteGoose"})]);function B(e,n=""){try{if(!(e instanceof ShadowRoot))throw new Error("no shadow root");const t=new CSSStyleSheet;return t.replaceSync(n),e.adoptedStyleSheets=[...e.adoptedStyleSheets,t],{set textContent(o){t.replaceSync(o)}}}catch{const t=document.createElement("style");return t.textContent=n,e.append(t),t}}function V(e){const n=e.tagName.toLowerCase(),o=/^(input|select|textarea)$/.test(n)?e.getAttribute("aria-label")||e.getAttribute("name")||e.getAttribute("placeholder")||"":e.getAttribute("aria-label")||e.innerText||e.getAttribute("alt")||e.getAttribute("title")||"";return{tag:n,text:String(o).replace(/\s+/g," ").trim().slice(0,100)}}export function renderFeedback(e,n){const t={...X,...e.texts||{}},o=(e.categories||["bug","idea","other"]).filter(f=>["bug","idea","other"].includes(f)),s=document.createElement("div");s.setAttribute("data-noanalytics","");const p=s.attachShadow({mode:"open"}),M=B(p),C=I("feedback",s,p,e,(f,x)=>{const y=/^#[0-9a-f]{6}$/i.test(f.color||"")?f.color:"#2563eb";M.textContent=J(y,W(f),e.position==="left",x)}),g=i("div",{class:"root"});p.append(g),document.body.append(s),C.update();let d=null,b=null,l=!1,w=null,c={category:o[0]||"other",message:"",email:"",element:null};e.button!==!1&&!n.hidden?.()&&(b=i("div",{class:"dock"},[i("button",{class:"hide",type:"button","aria-label":t.hide,title:t.hide,text:"\u2715",onclick:()=>{n.hide?.(),b.remove(),b=null}}),i("button",{class:"launch",type:"button",text:t.button,onclick:()=>$()})]),g.append(b));const L=f=>{f.key==="Escape"&&d&&!l&&A()};function A(){d?.remove(),d=null,document.removeEventListener("keydown",L,!0),b&&(b.hidden=!1,b.lastChild.focus({preventScroll:!0}))}function h(){d.hidden=!0,l=!0;const f=i("div",{class:"hint",role:"status",text:t.pointing}),x=i("div",{class:"box",hidden:""});g.append(f,x);const y=r=>r===s||s.contains(r),S=r=>{const a=r.target;if(!a?.getBoundingClientRect||y(a))return;const u=a.getBoundingClientRect();x.hidden=!1,Object.assign(x.style,{left:`${u.left}px`,top:`${u.top}px`,width:`${u.width}px`,height:`${u.height}px`})},v=()=>{document.removeEventListener("mousemove",S,!0),document.removeEventListener("click",z,!0),document.removeEventListener("keydown",k,!0),f.remove(),x.remove(),l=!1,w=null,d&&(d.hidden=!1,m())};function z(r){const a=r.target;if(!a?.tagName||y(a))return;r.preventDefault(),r.stopPropagation();const u=a.getBoundingClientRect(),E=n.selector(a);E&&(c.element={selector:E,...V(a),x:Math.round(u.left+window.scrollX),y:Math.round(u.top+window.scrollY),w:Math.round(u.width),h:Math.round(u.height)}),v()}function k(r){r.key==="Escape"&&(r.stopPropagation(),v())}document.addEventListener("mousemove",S,!0),document.addEventListener("click",z,!0),document.addEventListener("keydown",k,!0),w=v}function m(f=""){const x=i("textarea",{part:"field","aria-label":t.placeholder,placeholder:t.placeholder,maxlength:"2000"});x.value=c.message;const y=i("button",{class:"btn",part:"button",type:"submit",text:t.send}),S=()=>{c.message=x.value,y.disabled=!x.value.trim()};x.addEventListener("input",S),S();const v=i("div",{class:"cats",role:"group","aria-label":t.title});for(const a of o)v.append(i("button",{class:"cat",part:"field",type:"button","aria-pressed":String(c.category===a),text:t[a],onclick:()=>{c.category=a;for(const u of v.children)u.setAttribute("aria-pressed",String(u===v.children[o.indexOf(a)]))}}));const z=c.element?i("div",{class:"picked"},[i("span",{text:`\u2713 ${c.element.text?`\u201C${c.element.text}\u201D`:`<${c.element.tag}>`}`}),i("button",{class:"link",type:"button",text:"\u2715","aria-label":"Remove",onclick:()=>{c.element=null,m()}})]):i("button",{class:"link",type:"button",text:`\u2316 ${t.point}`,onclick:h}),k=e.ask_email?i("input",{type:"email",part:"field",placeholder:t.email,"aria-label":t.email,maxlength:"200"}):null;k&&(k.value=c.email,k.addEventListener("input",()=>{c.email=k.value}));const r=i("form",{class:"panel",part:"box",role:"dialog","aria-modal":"false","aria-labelledby":"fb-title"},[i("div",{class:"head"},[i("h2",{part:"title",id:"fb-title",text:t.title}),i("button",{class:"x",type:"button","aria-label":t.close,title:t.close,text:"\u2715",onclick:A})]),...o.length>1?[v]:[],x,z,...k?[k]:[],...f?[i("p",{class:"err",role:"alert",text:f})]:[],i("div",{class:"foot"},[y])]);r.addEventListener("submit",async a=>{if(a.preventDefault(),y.disabled)return;y.disabled=!0;const u=await n.submit({category:c.category,message:c.message.trim(),email:c.email.trim(),element:c.element});if(!d)return;if(!u.ok){m(u.message||"Couldn't send it. Please try again.");return}c={category:o[0]||"other",message:"",email:"",element:null};const E=i("div",{class:"panel",part:"box"},[i("p",{class:"thanks",role:"status",text:t.thanks}),...n.branded?[D()]:[]]);d.replaceWith(E),d=E,setTimeout(()=>{d===E&&A()},2500)}),d?d.replaceWith(r):g.append(r),d=r,f||x.focus({preventScroll:!0})}function $(){if(!d){try{n.capture?.()}catch{}b&&(b.hidden=!0),document.addEventListener("keydown",L,!0),m()}}function _(){document.removeEventListener("keydown",L,!0),d=null,w?.(),C.stop(),s.remove()}return{open:$,isOpen:()=>!!d,remove:_}}const Q={title:"Would you say a few words about us?",placeholder:"What did you like?",stars:"Your rating",name:"Name as it should appear",role:"Role or company (optional)",email:"Email (optional, never shown)",send:"Send",thanks:"Thank you!",close:"Close"},ee=(e,n,t,o)=>`
  :host { all: initial; }
  * { box-sizing: border-box; }
  [hidden] { display: none !important; }
  .root { font: 14px/1.4 ${o||j}; color: ${n.fg}; }
  .shade { position: fixed; z-index: 2147482999; inset: 0; background: rgba(0,0,0,.4); }
  .panel {
    position: fixed; z-index: 2147483000; width: calc(100vw - 32px); max-width: 380px; max-height: calc(100vh - 32px); overflow: auto;
    ${t==="center"?"top: 50%; left: 50%; transform: translate(-50%, -50%);":`bottom: 16px; ${t==="left"?"left: 16px;":"right: 16px;"}`}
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
`;export function renderTestimonial(e,n){const t={...Q,...e.texts||{}};if(!t.consent)return n.closed(!1),{remove(){}};const o=["left","center"].includes(e.position)?e.position:"right",s=document.createElement("div");s.setAttribute("data-noanalytics","");const p=s.attachShadow({mode:"open"}),M=B(p),C=I("testimonial",s,p,e,(h,m)=>{const $=/^#[0-9a-f]{6}$/i.test(h.color||"")?h.color:"#2563eb";M.textContent=ee($,W(h),o,m)}),g=i("div",{class:"root"});p.append(g),document.body.append(s),C.update();let d=!1,b=!1,l={text:"",rating:0,name:"",role:"",email:"",consent:!1};const w=()=>{d||(d=!0,document.removeEventListener("keydown",L,!0),C.stop(),s.remove())},c=()=>{d||(w(),n.closed(b))};function L(h){h.key==="Escape"&&(o==="center"||h.composedPath().includes(s))&&c()}document.addEventListener("keydown",L,!0);function A(h=""){const m=i("textarea",{part:"field","aria-label":t.placeholder,placeholder:t.placeholder,maxlength:"1000"});m.value=l.text;const $=(r,a,u)=>{const E=i("input",{type:a,part:"field",placeholder:t[r],"aria-label":t[r],maxlength:String(u)});return E.value=l[r],E.addEventListener("input",()=>{l[r]=E.value,y()}),E},_=$("name","text",80),f=i("input",{type:"checkbox"});f.checked=l.consent;const x=i("button",{class:"btn",part:"button",type:"submit",text:t.send});function y(){l.text=m.value,l.consent=f.checked,x.disabled=!m.value.trim()||!_.value.trim()||!f.checked}m.addEventListener("input",y),f.addEventListener("change",y),y();const S=i("div",{class:"stars",role:"radiogroup","aria-label":t.stars}),v=()=>[...S.children].forEach((r,a)=>{r.setAttribute("aria-checked",String(l.rating===a+1)),r.classList.toggle("lit",a<l.rating),r.tabIndex=(l.rating?l.rating===a+1:a===0)?0:-1});for(let r=1;r<=5;r+=1)S.append(i("button",{class:"star",type:"button",role:"radio","aria-label":`${r} / 5`,text:"\u2605",onclick:()=>{l.rating=l.rating===r?0:r,v()},onkeydown:a=>{const u=["ArrowRight","ArrowUp"].includes(a.key)?1:["ArrowLeft","ArrowDown"].includes(a.key)?-1:0;u&&(a.preventDefault(),l.rating=Math.min(5,Math.max(1,(l.rating||(u>0?0:2))+u)),v(),S.children[l.rating-1].focus())}}));v();const z=i("form",{class:"panel",part:"box",role:"dialog","aria-modal":String(o==="center"),"aria-labelledby":"tm-title"},[i("div",{class:"head"},[i("h2",{part:"title",id:"tm-title",text:t.title}),i("button",{class:"x",type:"button","aria-label":t.close,title:t.close,text:"\u2715",onclick:c})]),...e.ask_rating?[S]:[],m,_,...e.ask_role?[$("role","text",100)]:[],...e.ask_email?[$("email","email",200)]:[],i("label",{class:"agree",part:"label"},[f,i("span",{text:t.consent})]),...h?[i("p",{class:"err",role:"alert",text:h})]:[],i("div",{class:"foot"},[x])]);z.addEventListener("submit",async r=>{if(r.preventDefault(),x.disabled)return;x.disabled=!0;const a=await n.submit({text:l.text.trim(),rating:e.ask_rating?l.rating:0,name:l.name.trim(),role:l.role.trim(),email:l.email.trim(),consent:l.consent});if(!d){if(!a.ok){A(a.message||"Couldn't send it. Please try again.");return}b=!0,g.querySelector(".panel").replaceWith(i("div",{class:"panel",part:"box"},[i("p",{class:"thanks",role:"status",text:t.thanks}),...n.branded?[D()]:[]])),setTimeout(c,2500)}});const k=g.querySelector(".panel");k?k.replaceWith(z):g.append(...o==="center"?[i("div",{class:"shade",onclick:c})]:[],z),h||m.focus({preventScroll:!0})}return A(),{remove:w}}
