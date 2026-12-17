const A=/^#[0-9a-f]{6}$/i,i=(t,n)=>A.test(t||"")?t:n,B=/^-?[A-Za-z_][A-Za-z0-9_-]{0,39}$/,L=t=>typeof t=="string"?t.trim().split(/\s+/).filter(n=>B.test(n)).slice(0,5):[],N=t=>`
  :host { all: initial; }
  [hidden] { display: none !important; }
  .cb {
    position: fixed; z-index: 2147482998; box-sizing: border-box; display: flex; flex-wrap: wrap;
    align-items: center; gap: 12px 16px; padding: 14px 16px;
    background: ${i(t.background,"#ffffff")}; color: ${i(t.color,"#111827")};
    font: 14px/1.45 system-ui, -apple-system, "Segoe UI", Roboto, sans-serif;
    box-shadow: 0 -4px 20px rgba(0,0,0,.12);
  }
  .cb-bar { left: 0; right: 0; bottom: 0; justify-content: center; }
  .cb-corner { left: 16px; bottom: 16px; max-width: 360px; border-radius: 12px; box-shadow: 0 10px 30px rgba(0,0,0,.2); }
  .cb p { margin: 0; flex: 1 1 280px; max-width: 720px; }
  .cb a { color: inherit; text-decoration: underline; }
  .cb-buttons { display: flex; gap: 8px; }
  .cb button {
    cursor: pointer; border-radius: 8px; padding: 8px 18px; font: inherit; font-weight: 600;
    border: 1px solid ${i(t.buttonBackground,"#111827")};
    background: ${i(t.buttonBackground,"#111827")}; color: ${i(t.buttonColor,"#ffffff")};
  }
  .cb button:focus-visible { outline: 2px solid ${i(t.buttonBackground,"#111827")}; outline-offset: 2px; }
  .cb button.cb-link { background: transparent; color: inherit; border-color: transparent; text-decoration: underline; padding: 8px 10px; }
${["accept","decline","customize","save"].map(n=>{const o=i(t[n+"Background"],n==="customize"?"transparent":i(t.buttonBackground,"#111827")),p=i(t[n+"Color"],n==="customize"?i(t.color,"#111827"):i(t.buttonColor,"#ffffff"));return`.cb button[data-cb="${n}"] { background: ${o}; color: ${p}; border-color: ${o}; }`}).join(`
`)}
  .cb-open { max-height: 85vh; overflow-y: auto; }
  .cb-list { flex: 1 1 100%; max-width: 720px; margin: 0; padding: 0; list-style: none; }
  .cb-list li { display: flex; align-items: flex-start; gap: 12px; padding: 10px 0; border-top: 1px solid rgba(127,127,127,.25); }
  .cb-list li:first-child { border-top: 0; }
  .cb-list label { flex: 1; cursor: pointer; }
  .cb-list strong { display: block; }
  .cb-list small { display: block; opacity: .8; font-size: 13px; }
  .cb-list input { width: 18px; height: 18px; margin: 2px 0 0; accent-color: ${i(t.buttonBackground,"#111827")}; cursor: pointer; }
  .cb-list input:disabled { cursor: default; opacity: .6; }
  .cb-list em { display: block; font-style: normal; font-size: 12px; opacity: .65; margin-top: 2px; }
  .cb .cb-id { flex: 1 1 100%; margin: 0; font-size: 12px; opacity: .6; }
  .cb .cb-credit { flex: 1 1 100%; max-width: none; margin: 0; font-size: 11px; opacity: .6; text-align: center; }
  .cb .cb-credit a { text-decoration: none; }
  .cb .cb-credit a:hover { text-decoration: underline; }
  @media (max-width: 480px) {
    .cb-corner { left: 8px; right: 8px; bottom: 8px; max-width: none; }
    .cb-buttons { width: 100%; flex-wrap: wrap; }
    .cb button { flex: 1; }
  }
`,q=t=>typeof t=="string"&&/^(https?:\/\/|\/)/i.test(t)?t:"",E=["functional","marketing"],D={customize:"Customize",save:"Save choices",necessaryName:"Necessary",necessaryDesc:"Needed for the site to work. Always on.",analyticsName:"Analytics",analyticsDesc:"Helps us see how the site is used and when you come back.",functionalName:"Functional",functionalDesc:"Extra features such as chat, videos and maps.",marketingName:"Marketing",marketingDesc:"Ads and measuring them, by us and our partners."},k=(t,n)=>typeof t[n]=="string"&&t[n].trim()?t[n]:D[n];function j(t,n){try{const o=new CSSStyleSheet;o.replaceSync(n),t.adoptedStyleSheets=[o]}catch{const o=document.createElement("style");o.textContent=n,t.prepend(o)}}const $=["--analytics-banner-left","--analytics-banner-right"];let g=null;function M(t,n){const o=document.documentElement.style;let p="";const u=()=>{if(!t.isConnected)return s();const l=n.getBoundingClientRect(),f=Math.max(0,Math.ceil(window.innerHeight-l.top)),x=window.innerWidth/2,a=[l.left<x?f:0,l.right>x?f:0];a.join()!==p&&(p=a.join(),a.forEach((m,h)=>o.setProperty($[h],`${m}px`)))},r=new ResizeObserver(u);function s(){r.disconnect(),window.removeEventListener("resize",u);for(const l of $)o.removeProperty(l);g===s&&(g=null)}return r.observe(n),window.addEventListener("resize",u),u(),s}export function renderBanner(t,n,o=null,p=""){g?.(),document.getElementById("analytics-consent-banner")?.remove();const u=E.filter(e=>Array.isArray(t.categories)&&t.categories.includes(e)),r=document.createElement("div");r.id="analytics-consent-banner",r.setAttribute("data-sg-widget","banner");for(const e of L(t.cssClass))r.classList.add(e);const s=r.attachShadow({mode:"open"});s.innerHTML=`<div class="cb ${t.position==="corner"?"cb-corner":"cb-bar"}" part="box" role="dialog" aria-label="Cookie consent">
      <p part="text"></p>
      <ul class="cb-list" hidden></ul>
      <p class="cb-id" hidden></p>
      <div class="cb-buttons">
        <button type="button" class="cb-link" part="button" data-cb="customize" hidden></button>
        <button type="button" part="button" data-cb="decline"></button>
        <button type="button" part="button" data-cb="save" hidden></button>
        <button type="button" part="button" data-cb="accept"></button>
      </div>
    </div>`,j(s,N(t));const l=s.querySelector(".cb"),f=s.querySelector("p");f.textContent=`${t.text||""} `;const x=q(t.policyUrl);if(x){const e=document.createElement("a");e.href=x,e.textContent=t.policyLabel||"Cookie policy",f.append(e)}const a=e=>s.querySelector(`[data-cb="${e}"]`);a("accept").textContent=t.accept||"Accept",a("decline").textContent=t.decline||"Decline",a("customize").textContent=k(t,"customize"),a("save").textContent=k(t,"save");const m=s.querySelector(".cb-list");for(const e of["necessary","analytics",...u]){const c=document.createElement("li"),y=`cb-${e}`,d=document.createElement("input");d.type="checkbox",d.id=y,d.name=e,d.checked=e==="necessary"||o?.[e]===!0,d.disabled=e==="necessary";const w=document.createElement("label");w.htmlFor=y;const C=document.createElement("strong");C.textContent=k(t,`${e}Name`);const S=document.createElement("small");S.textContent=k(t,`${e}Desc`),w.append(C,S);const z=(Array.isArray(t.services)?t.services:[]).filter(b=>b?.category===e&&typeof b.name=="string").map(b=>b.name);if(z.length){const b=document.createElement("em");b.textContent=z.join(", "),w.append(b)}c.append(d,w),m.append(c)}if(t.poweredBy===!0){const e=document.createElement("p");e.className="cb-credit";const c=document.createElement("a");c.href="https://sitegoose.com/?utm_source=powered-by&utm_medium=cookie-banner",c.target="_blank",c.rel="noopener",c.textContent="Powered by SiteGoose",e.append(c),l.append(e)}if(o&&p){const e=s.querySelector(".cb-id");e.textContent=`Consent ID: ${p}`,e.hidden=!1}const h=()=>{m.hidden=!1,l.classList.add("cb-open"),a("customize").hidden=!0,a("save").hidden=!1,m.querySelector("input:not(:disabled)")?.focus()};u.length&&(a("customize").hidden=!1,o&&h());const v=e=>Object.fromEntries(["analytics",...E].map(c=>[c,e]));s.querySelector(".cb-buttons").addEventListener("click",e=>{const c=e.target.closest("button")?.getAttribute("data-cb");if(!c)return;if(c==="customize")return h();if(g?.(),r.remove(),c!=="save")return n(v(c==="accept"));const y=v(!1);for(const d of m.querySelectorAll("input:not(:disabled)"))y[d.name]=d.checked;n(y)}),document.body.append(r),g=M(r,l)}
