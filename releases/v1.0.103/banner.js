const z=/^#[0-9a-f]{6}$/i,a=(t,n)=>z.test(t||"")?t:n,E=/^-?[A-Za-z_][A-Za-z0-9_-]{0,39}$/,A=t=>typeof t=="string"?t.trim().split(/\s+/).filter(n=>E.test(n)).slice(0,5):[],B=t=>`
  :host { all: initial; }
  [hidden] { display: none !important; }
  .cb {
    position: fixed; z-index: 2147483000; box-sizing: border-box; display: flex; flex-wrap: wrap;
    align-items: center; gap: 12px 16px; padding: 14px 16px;
    background: ${a(t.background,"#ffffff")}; color: ${a(t.color,"#111827")};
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
    border: 1px solid ${a(t.buttonBackground,"#111827")};
    background: ${a(t.buttonBackground,"#111827")}; color: ${a(t.buttonColor,"#ffffff")};
  }
  .cb button:focus-visible { outline: 2px solid ${a(t.buttonBackground,"#111827")}; outline-offset: 2px; }
  .cb button.cb-link { background: transparent; color: inherit; border-color: transparent; text-decoration: underline; padding: 8px 10px; }
${["accept","decline","customize","save"].map(n=>{const c=a(t[n+"Background"],n==="customize"?"transparent":a(t.buttonBackground,"#111827")),u=a(t[n+"Color"],n==="customize"?a(t.color,"#111827"):a(t.buttonColor,"#ffffff"));return`.cb button[data-cb="${n}"] { background: ${c}; color: ${u}; border-color: ${c}; }`}).join(`
`)}
  .cb-open { max-height: 85vh; overflow-y: auto; }
  .cb-list { flex: 1 1 100%; max-width: 720px; margin: 0; padding: 0; list-style: none; }
  .cb-list li { display: flex; align-items: flex-start; gap: 12px; padding: 10px 0; border-top: 1px solid rgba(127,127,127,.25); }
  .cb-list li:first-child { border-top: 0; }
  .cb-list label { flex: 1; cursor: pointer; }
  .cb-list strong { display: block; }
  .cb-list small { display: block; opacity: .8; font-size: 13px; }
  .cb-list input { width: 18px; height: 18px; margin: 2px 0 0; accent-color: ${a(t.buttonBackground,"#111827")}; cursor: pointer; }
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
`,N=t=>typeof t=="string"&&/^(https?:\/\/|\/)/i.test(t)?t:"",v=["functional","marketing"],q={customize:"Customize",save:"Save choices",necessaryName:"Necessary",necessaryDesc:"Needed for the site to work. Always on.",analyticsName:"Analytics",analyticsDesc:"Helps us see how the site is used and when you come back.",functionalName:"Functional",functionalDesc:"Extra features such as chat, videos and maps.",marketingName:"Marketing",marketingDesc:"Ads and measuring them, by us and our partners."},f=(t,n)=>typeof t[n]=="string"&&t[n].trim()?t[n]:q[n];function D(t,n){try{const c=new CSSStyleSheet;c.replaceSync(n),t.adoptedStyleSheets=[c]}catch{const c=document.createElement("style");c.textContent=n,t.prepend(c)}}export function renderBanner(t,n,c=null,u=""){document.getElementById("analytics-consent-banner")?.remove();const x=v.filter(e=>Array.isArray(t.categories)&&t.categories.includes(e)),d=document.createElement("div");d.id="analytics-consent-banner",d.setAttribute("data-sg-widget","banner");for(const e of A(t.cssClass))d.classList.add(e);const i=d.attachShadow({mode:"open"});i.innerHTML=`<div class="cb ${t.position==="corner"?"cb-corner":"cb-bar"}" part="box" role="dialog" aria-label="Cookie consent">
      <p part="text"></p>
      <ul class="cb-list" hidden></ul>
      <p class="cb-id" hidden></p>
      <div class="cb-buttons">
        <button type="button" class="cb-link" part="button" data-cb="customize" hidden></button>
        <button type="button" part="button" data-cb="decline"></button>
        <button type="button" part="button" data-cb="save" hidden></button>
        <button type="button" part="button" data-cb="accept"></button>
      </div>
    </div>`,D(i,B(t));const y=i.querySelector(".cb"),g=i.querySelector("p");g.textContent=`${t.text||""} `;const h=N(t.policyUrl);if(h){const e=document.createElement("a");e.href=h,e.textContent=t.policyLabel||"Cookie policy",g.append(e)}const r=e=>i.querySelector(`[data-cb="${e}"]`);r("accept").textContent=t.accept||"Accept",r("decline").textContent=t.decline||"Decline",r("customize").textContent=f(t,"customize"),r("save").textContent=f(t,"save");const b=i.querySelector(".cb-list");for(const e of["necessary","analytics",...x]){const o=document.createElement("li"),p=`cb-${e}`,s=document.createElement("input");s.type="checkbox",s.id=p,s.name=e,s.checked=e==="necessary"||c?.[e]===!0,s.disabled=e==="necessary";const m=document.createElement("label");m.htmlFor=p;const C=document.createElement("strong");C.textContent=f(t,`${e}Name`);const S=document.createElement("small");S.textContent=f(t,`${e}Desc`),m.append(C,S);const $=(Array.isArray(t.services)?t.services:[]).filter(l=>l?.category===e&&typeof l.name=="string").map(l=>l.name);if($.length){const l=document.createElement("em");l.textContent=$.join(", "),m.append(l)}o.append(s,m),b.append(o)}if(t.poweredBy===!0){const e=document.createElement("p");e.className="cb-credit";const o=document.createElement("a");o.href="https://sitegoose.com/?utm_source=powered-by&utm_medium=cookie-banner",o.target="_blank",o.rel="noopener",o.textContent="Powered by SiteGoose",e.append(o),y.append(e)}if(c&&u){const e=i.querySelector(".cb-id");e.textContent=`Consent ID: ${u}`,e.hidden=!1}const k=()=>{b.hidden=!1,y.classList.add("cb-open"),r("customize").hidden=!0,r("save").hidden=!1,b.querySelector("input:not(:disabled)")?.focus()};x.length&&(r("customize").hidden=!1,c&&k());const w=e=>Object.fromEntries(["analytics",...v].map(o=>[o,e]));i.querySelector(".cb-buttons").addEventListener("click",e=>{const o=e.target.closest("button")?.getAttribute("data-cb");if(!o)return;if(o==="customize")return k();if(d.remove(),o!=="save")return n(w(o==="accept"));const p=w(!1);for(const s of b.querySelectorAll("input:not(:disabled)"))p[s.name]=s.checked;n(p)}),document.body.append(d)}
