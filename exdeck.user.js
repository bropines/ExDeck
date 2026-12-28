// ==UserScript==
// @name         ExDeck
// @namespace    https://github.com/bropines/exhentai-auth-userscript
// @version      2.0.3
// @description  ExDeck — modular ExHentai / E-Hentai suite: auth & cookie guard, shadcn/ui theme, tag autocomplete & chips, visited tracker & regex filters, infinite scroll & perks, page enhancer, and favorites export.
// @author       bropines
// @homepageURL  https://github.com/bropines/exhentai-auth-userscript
// @supportURL   https://github.com/bropines/exhentai-auth-userscript/issues
// @updateURL    https://raw.githubusercontent.com/bropines/exhentai-auth-userscript/main/exdeck.user.js
// @downloadURL  https://raw.githubusercontent.com/bropines/exhentai-auth-userscript/main/exdeck.user.js
// @match        https://exhentai.org/*
// @match        https://e-hentai.org/*
// @match        https://upld.exhentai.org/*
// @match        https://upld.e-hentai.org/*
// @match        https://forums.e-hentai.org/*
// @run-at       document-start
// @grant        GM_getValue
// @grant        GM_setValue
// @grant        GM_registerMenuCommand
// @grant        GM_unregisterMenuCommand
// @grant        GM_setClipboard
// @grant        GM_xmlhttpRequest
// @grant        GM_cookie
// @connect      forums.e-hentai.org
// @connect      exhentai.org
// @connect      e-hentai.org
// @connect      api.e-hentai.org
// @connect      api.github.com
// @connect      lensfrontend-pa.googleapis.com
// @connect      translate-pa.googleapis.com
// @connect      browser.translate.yandex.net
// @connect      *
// ==/UserScript==

;(function () {
  if (window.__ehxUserscriptLoaded) return;
  window.__ehxUserscriptLoaded = true;
  try {
(function(){"use strict";function ql(){return typeof GM_cookie<"u"&&typeof GM_cookie.list=="function"&&typeof GM_cookie.set=="function"}function Sf(e,t){try{return typeof GM_getValue!="function"?t:GM_getValue(e,t)}catch{return t}}function Cf(e,t){try{typeof GM_setValue=="function"&&GM_setValue(e,t)}catch{}}function Nt(e){try{if(typeof GM_setClipboard=="function")return GM_setClipboard(e),!0}catch{}return!1}function si(e){return new Promise(t=>{if(!ql()||!GM_cookie){t(null);return}try{GM_cookie.list(e,(n,r)=>{if(r||!Array.isArray(n)){t(null);return}t(n)})}catch{t(null)}})}function Ef(e){return new Promise(t=>{if(!ql()||!GM_cookie){t(!1);return}try{GM_cookie.set(e,n=>t(!n))}catch{t(!1)}})}function Wt(e){return new Promise((t,n)=>{if(typeof GM_xmlhttpRequest!="function"){n(new Error("GM_xmlhttpRequest unavailable"));return}GM_xmlhttpRequest({withCredentials:!0,timeout:15e3,...e,onload:r=>t(r),onerror:()=>n(new Error("Network request failed")),ontimeout:()=>n(new Error("Request timed out"))})})}function Tf(e,t){try{if(typeof GM_registerMenuCommand=="function")return GM_registerMenuCommand(e,t)}catch{}return null}function Lf(e){if(e!==null)try{typeof GM_unregisterMenuCommand=="function"&&GM_unregisterMenuCommand(e)}catch{}}function jl(e,t){console.warn(`[EHX:${e}] ${t}`)}function $f(e,t,n){n!==void 0?console.error(`[EHX:${e}] ${t}`,n):console.error(`[EHX:${e}] ${t}`)}function ft(e=location.hostname){const t=e.toLowerCase();return t==="exhentai.org"||t.endsWith(".exhentai.org")?"exhentai":t==="forums.e-hentai.org"?"forums":t==="e-hentai.org"||t.endsWith(".e-hentai.org")?"ehentai":"other"}const Mf=new Set(["/doujinshi","/manga","/artistcg","/gamecg","/western","/non-h","/imageset","/cosplay","/asianporn","/misc"]);function cr(e=location){const t=ft(e.hostname),n=e.pathname;if(n.includes("/bounce_login.php"))return"bounceLogin";if(n.startsWith("/uconfig.php"))return"uconfig";if(n.startsWith("/mytags"))return"mytags";if(n.startsWith("/favorites.php"))return"favorites";if(n.startsWith("/torrents.php")||n.startsWith("/gallerytorrents.php"))return"torrents";if(n.startsWith("/toplist.php"))return"toplist";if(t==="forums")return/[?&]act=Login/i.test(e.search)?"forumLogin":"forum";if(t==="exhentai"||t==="ehentai"){if(/^\/g\/\d+\/[a-f0-9]+/i.test(n))return"galleryDetail";if(/^\/s\/[a-f0-9]+\/\d+-\d+/i.test(n))return"reader";if(/^\/mpv\/\d+\/[a-f0-9]+/i.test(n))return"mpv";if(n==="/"||n==="/watched"||n==="/popular"||Mf.has(n.toLowerCase())||n.startsWith("/tag/")||n.startsWith("/uploader/"))return"galleryList"}return"other"}function Wl(e=document){return e.querySelector("div.itg.gld")?"t":e.querySelector("table.itg.glte")?"e":e.querySelector("table.itg.gltc")?"l":e.querySelector("table.itg.gltm")?e.querySelector('.searchnav select option[selected], [onchange*="inline_set=dm_"] option:checked')?.value==="p"?"p":"m":null}function Kl(e=location){return/^\/(?:gallerypopups|gallerytorrents|archiver)\.php$/i.test(e.pathname)}function Vl(e){return e==="galleryList"||e==="favorites"}function Gl(e){try{const t=new URL(e);if(t.protocol!=="https:")return!1;const n=ft(t.hostname);return n==="exhentai"||n==="ehentai"||n==="forums"}catch{return!1}}const li=new Set;function At(e,t){const n=Sf(e,void 0);if(n==null)return t;if(typeof n=="string"&&typeof t!="string")try{return JSON.parse(n)}catch{return t}return n}function St(e,t){Cf(e,t===null||typeof t=="string"||typeof t=="number"||typeof t=="boolean"?t:JSON.stringify(t));for(const r of li)try{r(e,t)}catch{}}function Af(e){return li.add(e),()=>li.delete(e)}function Kt(e,t,n){return At(`mod.${e}.${t}`,n)}function Tt(e,t,n){St(`mod.${e}.${t}`,n)}function Fo(e,t){const n=At(`mod.${e}.state`,{});return{...t,...n&&typeof n=="object"?n:{}}}function ci(e,t,n){const r={...Fo(e,t),...n};return St(`mod.${e}.state`,r),r}const Nf={close:"Close",dismiss:"Dismiss",notifications:"Notifications",search:"Search",noResults:"Nothing found",colorShade:"Shade",colorHue:"Hue",colorPick:"Pick from the screen",preview:"Preview",viewer:"Image viewer",previous:"Previous image",next:"Next image",imageFailed:"The image did not load",expand:"Show labels",collapse:"Icons only",sections:"Sections"};let E="uik";const Uo={prefix:E,strings:{},icons:null,root:null,container:null,followFullscreen:!0,hostZIndex:2147483e3},If=/^[a-z][a-z0-9]*$/;function zf(e){if(e.prefix!==void 0){if(!If.test(e.prefix))throw new Error(`pinus-ui-kit: bad prefix "${e.prefix}"`);E=e.prefix}Object.assign(Uo,e,{prefix:E,strings:{...Uo.strings,...e.strings??{}}})}function dr(){return Uo}function _t(e){return e==null?"":typeof e=="function"?e():e}function Vt(e){return _t(Uo.strings[e]??Nf[e])}const Rf="__P__",Df=e=>e.startsWith("--")?e:e.replace(/[A-Z]/g,t=>`-${t.toLowerCase()}`);function Yl(e,t,n){let r=`${n}${e} {
`;for(const[o,a]of Object.entries(t))r+=`${n}  ${Df(o)}: ${a};
`;return`${r}${n}}
`}function He(e){let t="";for(const[n,r]of Object.entries(e))if(n.startsWith("@media")||n.startsWith("@supports")||n.startsWith("@keyframes")||n.startsWith("@container")){t+=`${n} {
`;for(const[o,a]of Object.entries(r))t+=Yl(o,a,"  ");t+=`}
`}else t+=Yl(n,r,"");return t}function di(e,t){return e.split(Rf).join(t)}const Of=e=>/HTML$/.test(e);function Xl(e,t){for(const n of t)n==null||n===!1||n===""||e.appendChild(typeof n=="string"?document.createTextNode(n):n)}function m(e,t={},n=[]){const r=document.createElement(e);for(const[o,a]of Object.entries(t))if(a!==void 0){if(Of(o))throw new Error(`pinus-ui-kit: el() does not take ${o}`);if(o==="style"&&typeof a=="object"&&a!==null)Object.assign(r.style,a);else if(o==="dataset"&&typeof a=="object"&&a!==null)for(const[s,i]of Object.entries(a))r.dataset[s]=String(i);else o.startsWith("on")&&typeof a=="function"?r.addEventListener(o.slice(2).toLowerCase(),a):r[o]=a}return Xl(r,n),r}const Bf="http://www.w3.org/2000/svg";function st(e,t={},n=[]){const r=document.createElementNS(Bf,e);for(const[o,a]of Object.entries(t))if(a!==void 0){if(o==="style")throw new Error("pinus-ui-kit: svgEl() does not take a style attribute");r.setAttribute(o,String(a))}return Xl(r,n),r}const ur=e=>!!e&&e.nodeType===1;function Jl(e,t){return ur(e)&&e.localName===t}const We=e=>["path",{d:e}],Hf={x:[We("M18 6 6 18"),We("m6 6 12 12")],check:[We("M20 6 9 17l-5-5")],"chevron-down":[We("m6 9 6 6 6-6")],"chevron-up":[We("m18 15-6-6-6 6")],"chevron-left":[We("m15 18-6-6 6-6")],"chevron-right":[We("m9 18 6-6-6-6")],"chevrons-up-down":[We("m7 15 5 5 5-5"),We("m7 9 5-5 5 5")],search:[["circle",{cx:11,cy:11,r:8}],We("m21 21-4.3-4.3")],"loader-circle":[We("M21 12a9 9 0 1 1-6.219-8.56")],"circle-x":[["circle",{cx:12,cy:12,r:10}],We("m15 9-6 6"),We("m9 9 6 6")],"triangle-alert":[We("m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3"),We("M12 9v4"),We("M12 17h.01")],info:[["circle",{cx:12,cy:12,r:10}],We("M12 16v-4"),We("M12 8h.01")],pipette:[We("m2 22 1-1h3l9-9"),We("M3 21v-3l9-9"),We("m15 6 3.4-3.4a2.1 2.1 0 1 1 3 3L18 9l.4.4a2.1 2.1 0 1 1-3 3l-3.8-3.8a2.1 2.1 0 1 1 3-3l.4.4Z")],copy:[["rect",{width:14,height:14,x:8,y:8,rx:2,ry:2}],We("M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2")],plus:[We("M5 12h14"),We("M12 5v14")],minus:[We("M5 12h14")],eye:[We("M2.062 12.348a1 1 0 0 1 0-.696 10.75 10.75 0 0 1 19.876 0 1 1 0 0 1 0 .696 10.75 10.75 0 0 1-19.876 0"),["circle",{cx:12,cy:12,r:3}]],menu:[We("M4 12h16"),We("M4 6h16"),We("M4 18h16")],"panel-left":[["rect",{width:18,height:18,x:3,y:3,rx:2}],We("M9 3v18")],image:[["rect",{width:18,height:18,x:3,y:3,rx:2,ry:2}],["circle",{cx:9,cy:9,r:2}],We("m21 15-3.086-3.086a2 2 0 0 0-2.828 0L6 21")],settings:[We("M12.22 2h-.44a2 2 0 0 0-2 2v.18a2 2 0 0 1-1 1.73l-.43.25a2 2 0 0 1-2 0l-.15-.08a2 2 0 0 0-2.73.73l-.22.38a2 2 0 0 0 .73 2.73l.15.1a2 2 0 0 1 1 1.72v.51a2 2 0 0 1-1 1.74l-.15.09a2 2 0 0 0-.73 2.73l.22.38a2 2 0 0 0 2.73.73l.15-.08a2 2 0 0 1 2 0l.43.25a2 2 0 0 1 1 1.73V20a2 2 0 0 0 2 2h.44a2 2 0 0 0 2-2v-.18a2 2 0 0 1 1-1.73l.43-.25a2 2 0 0 1 2 0l.15.08a2 2 0 0 0 2.73-.73l.22-.39a2 2 0 0 0-.73-2.73l-.15-.08a2 2 0 0 1-1-1.74v-.5a2 2 0 0 1 1-1.74l.15-.09a2 2 0 0 0 .73-2.73l-.22-.38a2 2 0 0 0-2.73-.73l-.15.08a2 2 0 0 1-2 0l-.43-.25a2 2 0 0 1-1-1.73V4a2 2 0 0 0-2-2z"),["circle",{cx:12,cy:12,r:3}]]};function Ff(e,t){const n=Hf[e];if(!n)return null;const r=st("svg",{class:t,xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor","stroke-width":2,"stroke-linecap":"round","stroke-linejoin":"round","aria-hidden":"true"});for(const[o,a]of n)r.appendChild(st(o,a));return r}function Uf(e,t){for(const n of t.split(/\s+/))n&&e.classList.add(n)}function lt(e,t){const n=[`${E}-ui-icon`,t].filter(Boolean).join(" "),r=dr().icons?.(e,n);return r?(Uf(r,n),r):Ff(e,n)??st("svg",{class:n,viewBox:"0 0 24 24","aria-hidden":"true"})}function Re(e,t,n){return{id:e,order:t,css:n}}const ui=new Map,pi=new Map,hi=new Set;let qf=1e4;function Zl(){hi.forEach(e=>e.update())}function Ye(...e){let t=!1;for(const n of e)ui.has(n.id)||(ui.set(n.id,n),t=!0);t&&Zl()}function jf(e,t){const n=pi.get(e);n?.css!==t&&(pi.set(e,{id:e,order:n?.order??qf++,css:t}),Zl())}function Ql(){const e=[...ui.values()].sort((n,r)=>n.order-r.order).map(n=>n.css),t=[...pi.values()].sort((n,r)=>n.order-r.order).map(n=>n.css);return di([...e,...t].join(`
`),E)}function ec(e){return hi.add(e),e.update(),()=>hi.delete(e)}function Xe(...e){return e.filter(Boolean).join(" ")}let Wf=0;function on(e="ui"){return`${e}-${++Wf}`}function qo(e){const t=typeof e=="function"?e():e;return Array.isArray(t)?t:[t]}function Kf(e){return qo(e).filter(t=>!!t)}function fi(){let e=document.activeElement;for(;e?.shadowRoot?.activeElement;)e=e.shadowRoot.activeElement;return e}function Vf(){return typeof window.matchMedia=="function"&&window.matchMedia("(prefers-reduced-motion: reduce)").matches}function Gf(e){const t=[];let n=0,r=0;for(let o=0;o<e.length;o++){const a=e[o];a==="("?n++:a===")"?n--:a===","&&n===0&&(t.push(e.slice(r,o).trim()),r=o+1)}return t.push(e.slice(r).trim()),t}function Yf(e,t=E){const n=`.${t}-ui-`,r=di(":is(.__P__-scope, .__P__-scope *)",t);return e.replace(/([^{};]+)\{/g,(o,a)=>{const s=/^(\s*)([\s\S]*?)(\s*)$/.exec(a),i=s?.[1]??"",l=s?.[2]??"",d=s?.[3]??"";if(!l||l.startsWith("@")||!l.includes(n))return o;const u=Gf(l).map(c=>c.startsWith(n)?c.replace(/^\.[\w-]+/,h=>h+r):c);return`${i}${u.join(", ")}${d}{`})}const pn=(e,t,n=2)=>`url("data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="${t}" stroke-width="${n}" stroke-linecap="round" stroke-linejoin="round">${e}</svg>`)}")`,gi='<path d="m6 9 6 6 6-6"/>',mi='<path d="M20 6 9 17l-5-5"/>',xi='<path d="M5 12h14"/>',tc="Inter, ui-sans-serif, system-ui, -apple-system, 'Segoe UI', Roboto, 'Helvetica Neue', Arial, 'Noto Sans', sans-serif",jo={"--__P__-background":"#09090b","--__P__-foreground":"#fafafa","--__P__-card":"#09090b","--__P__-card-foreground":"#fafafa","--__P__-popover":"#09090b","--__P__-popover-foreground":"#fafafa","--__P__-primary":"#fafafa","--__P__-primary-foreground":"#18181b","--__P__-secondary":"#27272a","--__P__-secondary-foreground":"#fafafa","--__P__-muted":"#27272a","--__P__-muted-foreground":"#a1a1aa","--__P__-accent":"#27272a","--__P__-accent-foreground":"#fafafa","--__P__-destructive":"#7f1d1d","--__P__-destructive-foreground":"#fafafa","--__P__-danger":"#f87171","--__P__-success":"#22c55e","--__P__-warning":"#f59e0b","--__P__-border":"#27272a","--__P__-input":"#27272a","--__P__-ring":"#d4d4d8","--__P__-overlay":"rgba(0, 0, 0, 0.8)","--__P__-shadow":"0 10px 15px -3px rgba(0,0,0,0.4), 0 4px 6px -4px rgba(0,0,0,0.4)","--__P__-chevron":pn(gi,"#a1a1aa"),"--__P__-check":pn(mi,"#18181b",3),"--__P__-dash":pn(xi,"#18181b",3),colorScheme:"dark"},_i={"--__P__-background":"#ffffff","--__P__-foreground":"#09090b","--__P__-card":"#ffffff","--__P__-card-foreground":"#09090b","--__P__-popover":"#ffffff","--__P__-popover-foreground":"#09090b","--__P__-primary":"#18181b","--__P__-primary-foreground":"#fafafa","--__P__-secondary":"#f4f4f5","--__P__-secondary-foreground":"#18181b","--__P__-muted":"#f4f4f5","--__P__-muted-foreground":"#71717a","--__P__-accent":"#f4f4f5","--__P__-accent-foreground":"#18181b","--__P__-destructive":"#ef4444","--__P__-destructive-foreground":"#fafafa","--__P__-danger":"#dc2626","--__P__-success":"#16a34a","--__P__-warning":"#d97706","--__P__-border":"#e4e4e7","--__P__-input":"#e4e4e7","--__P__-ring":"#18181b","--__P__-overlay":"rgba(0, 0, 0, 0.5)","--__P__-shadow":"0 10px 15px -3px rgba(0,0,0,0.1), 0 4px 6px -4px rgba(0,0,0,0.1)","--__P__-chevron":pn(gi,"#71717a"),"--__P__-check":pn(mi,"#fafafa",3),"--__P__-dash":pn(xi,"#fafafa",3),colorScheme:"light"},nc=(e,t)=>{const n={};for(const[r,o]of Object.entries(e))r.startsWith("--")&&(n[di(r,t)]=o);return n};function Xf(e,t=E){return nc(e==="light"?_i:jo,t)}const Jf=tc;function Zf(e,t,n=E){return nc({"--__P__-chevron":pn(gi,t),"--__P__-check":pn(mi,e,3),"--__P__-dash":pn(xi,e,3)},n)}const Qf=Re("token",10,He({":host, .__P__-scope, .__P__-tokens":{...jo,"--__P__-radius":"8px","--__P__-font":tc},':host([data-theme="light"]), :is(.__P__-scope, .__P__-tokens):is([data-theme="light"], .__P__-theme-light)':_i,':is(.__P__-scope, .__P__-tokens):is([data-theme="dark"], .__P__-theme-dark)':jo})),eg=Re("theme-extra",15,He({':host([data-theme="dark"])':jo,"@media (prefers-color-scheme: light)":{':host([data-theme="system"]), :is(.__P__-scope, .__P__-tokens)[data-theme="system"]':_i}})),ot=e=>`:host ${e}, .__P__-scope ${e}`,rc=`${ot("*")}, ${ot("*::before")}, ${ot("*::after")}`,tg=Re("base",20,He({":host":{all:"initial"},":host, .__P__-scope":{fontFamily:"var(--__P__-font)",fontSize:"14px",fontWeight:400,lineHeight:1.5,letterSpacing:"normal",textAlign:"left",textTransform:"none",color:"var(--__P__-foreground)",WebkitFontSmoothing:"antialiased",MozOsxFontSmoothing:"grayscale"},[rc]:{boxSizing:"border-box",borderWidth:0,borderStyle:"solid",borderColor:"var(--__P__-border)"},[ot("*")]:{scrollbarWidth:"thin",scrollbarColor:"var(--__P__-border) transparent"},[ot("*::-webkit-scrollbar")]:{width:"10px",height:"10px"},[ot("*::-webkit-scrollbar-track")]:{background:"transparent"},[ot("*::-webkit-scrollbar-button")]:{display:"none"},[ot("*::-webkit-scrollbar-thumb")]:{background:"var(--__P__-border)",borderRadius:"9999px",border:"3px solid transparent",backgroundClip:"padding-box"},[ot("*::-webkit-scrollbar-thumb:hover")]:{backgroundColor:"var(--__P__-muted-foreground)"},[ot(":where(button, input, select, textarea)")]:{font:"inherit",color:"inherit",letterSpacing:"inherit",textTransform:"none",textShadow:"none",boxShadow:"none",margin:0,padding:0,background:"transparent",minWidth:0,minHeight:0,maxWidth:"none",float:"none"},[ot(":where(button)")]:{cursor:"pointer",lineHeight:"inherit"},[ot(":where(h1, h2, h3, h4, h5, h6, p, ul, ol, figure)")]:{margin:0,padding:0,font:"inherit"},[ot(":where(a)")]:{color:"inherit",textDecoration:"inherit"},[ot(":focus-visible")]:{outline:"2px solid var(--__P__-ring)",outlineOffset:"2px"},[ot(":focus:not(:focus-visible)")]:{outline:"none"},[ot("svg.__P__-ui-icon")]:{display:"inline-block",width:"16px",height:"16px",flexShrink:0,fill:"none",stroke:"currentColor",pointerEvents:"none"},[ot(".__P__-ui-spin")]:{animation:"__P__-ui-spin 1s linear infinite"},[ot(".__P__-ui-sr-only")]:{position:"absolute",width:"1px",height:"1px",padding:0,margin:"-1px",overflow:"hidden",clip:"rect(0, 0, 0, 0)",whiteSpace:"nowrap"},[ot(".__P__-ui-muted")]:{color:"var(--__P__-muted-foreground)"},[ot(".__P__-ui-stack")]:{display:"flex",flexDirection:"column",gap:"16px"},[ot(".__P__-ui-row")]:{display:"flex",alignItems:"center",flexWrap:"wrap",gap:"8px"},"@keyframes __P__-ui-spin":{to:{transform:"rotate(360deg)"}},"@keyframes __P__-ui-fade-in":{from:{opacity:0},to:{opacity:1}},"@keyframes __P__-ui-pop-in":{from:{opacity:0,transform:"scale(0.96)"},to:{opacity:1,transform:"scale(1)"}},"@keyframes __P__-ui-slide-up":{from:{opacity:0,transform:"translateY(16px)"},to:{opacity:1,transform:"translateY(0)"}},"@media (prefers-reduced-motion: reduce)":{[rc]:{animationDuration:"0.01ms !important",transitionDuration:"0.01ms !important"}}})),oc=[Re("viewport",0,`:host, :root { --__P__-vh: 1vh; }
@supports (height: 1dvh) {
  :host, :root { --__P__-vh: 1dvh; }
}
`),Qf,eg,tg],bi=(e,t)=>`color-mix(in srgb, var(${e}) ${t}%, transparent)`,ac=Re("button",100,He({".__P__-ui-btn":{display:"inline-flex",alignItems:"center",justifyContent:"center",gap:"8px",height:"36px",padding:"0 16px",borderRadius:"calc(var(--__P__-radius) - 2px)",border:"1px solid transparent",fontSize:"14px",fontWeight:500,lineHeight:1,whiteSpace:"nowrap",textDecoration:"none",userSelect:"none",cursor:"pointer",transition:"background-color 0.15s, color 0.15s, border-color 0.15s, opacity 0.15s"},'.__P__-ui-btn:disabled, .__P__-ui-btn[aria-disabled="true"]':{opacity:.5,pointerEvents:"none"},".__P__-ui-btn[data-loading]":{opacity:.7},".__P__-ui-btn--default":{background:"var(--__P__-primary)",color:"var(--__P__-primary-foreground)",boxShadow:"0 1px 2px rgba(0,0,0,0.1)"},".__P__-ui-btn--default:hover":{background:bi("--__P__-primary",90)},".__P__-ui-btn--secondary":{background:"var(--__P__-secondary)",color:"var(--__P__-secondary-foreground)"},".__P__-ui-btn--secondary:hover":{background:bi("--__P__-secondary",80)},".__P__-ui-btn--outline":{background:"var(--__P__-background)",color:"var(--__P__-foreground)",borderColor:"var(--__P__-input)",boxShadow:"0 1px 2px rgba(0,0,0,0.05)"},".__P__-ui-btn--outline:hover, .__P__-ui-btn--ghost:hover":{background:"var(--__P__-accent)",color:"var(--__P__-accent-foreground)"},".__P__-ui-btn--ghost":{background:"transparent",color:"var(--__P__-foreground)"},".__P__-ui-btn--destructive":{background:"var(--__P__-destructive)",color:"var(--__P__-destructive-foreground)"},".__P__-ui-btn--destructive:hover":{background:bi("--__P__-destructive",90)},".__P__-ui-btn--link":{background:"transparent",color:"var(--__P__-primary)",textUnderlineOffset:"4px",padding:"0 4px"},".__P__-ui-btn--link:hover":{textDecoration:"underline"},".__P__-ui-btn--size-sm":{height:"32px",padding:"0 12px",fontSize:"13px",gap:"6px"},".__P__-ui-btn--size-lg":{height:"40px",padding:"0 32px"},".__P__-ui-btn--size-icon":{width:"36px",padding:0},".__P__-ui-btn__spinner + .__P__-ui-icon":{display:"none"}})),vi={display:"flex",width:"100%",height:"36px",padding:"4px 12px",border:"1px solid var(--__P__-input)",borderRadius:"calc(var(--__P__-radius) - 2px)",background:"transparent",color:"var(--__P__-foreground)",fontSize:"14px",lineHeight:"20px",boxShadow:"0 1px 2px rgba(0,0,0,0.05)",outline:"none",transition:"border-color 0.15s, box-shadow 0.15s"},yi=e=>({[`${e}::placeholder`]:{color:"var(--__P__-muted-foreground)",opacity:1},[`${e}:focus-visible`]:{outline:"none",borderColor:"var(--__P__-ring)",boxShadow:"0 0 0 1px var(--__P__-ring)"},[`${e}:disabled`]:{cursor:"not-allowed",opacity:.5},[`${e}[aria-invalid="true"]`]:{borderColor:"var(--__P__-danger)"},[`${e}[aria-invalid="true"]:focus-visible`]:{boxShadow:"0 0 0 1px var(--__P__-danger)"}}),wi=Re("input",110,He({".__P__-ui-input":vi,...yi(".__P__-ui-input"),'.__P__-ui-input[type="file"]':{padding:"6px 12px",fontSize:"13px"},".__P__-ui-input::file-selector-button":{border:0,background:"transparent",color:"var(--__P__-foreground)",fontWeight:500,marginRight:"8px"}})),ng=Re("textarea",120,He({".__P__-ui-textarea":{...vi,height:"auto",minHeight:"60px",padding:"8px 12px",resize:"vertical",fontFamily:"inherit"},...yi(".__P__-ui-textarea")})),rg=Re("select",130,He({".__P__-ui-select":{...vi,appearance:"none",WebkitAppearance:"none",paddingRight:"32px",backgroundImage:"var(--__P__-chevron)",backgroundRepeat:"no-repeat",backgroundPosition:"right 10px center",backgroundSize:"16px",cursor:"pointer",textOverflow:"ellipsis",whiteSpace:"nowrap",overflow:"hidden",minWidth:0},...yi(".__P__-ui-select"),".__P__-ui-select option":{background:"var(--__P__-popover)",color:"var(--__P__-popover-foreground)"},"@supports (appearance: base-select)":{".__P__-ui-select, .__P__-ui-select::picker(select)":{appearance:"base-select"},".__P__-ui-select":{display:"flex",alignItems:"center"},".__P__-ui-select selectedcontent, .__P__-ui-select > button":{display:"block",minWidth:0,overflow:"hidden",textOverflow:"ellipsis",whiteSpace:"nowrap"},".__P__-ui-select::picker-icon":{display:"none"},".__P__-ui-select::picker(select)":{marginBlock:"4px",padding:"4px",border:"1px solid var(--__P__-border)",borderRadius:"var(--__P__-radius)",background:"var(--__P__-popover)",color:"var(--__P__-popover-foreground)",boxShadow:"var(--__P__-shadow)",maxHeight:"min(320px, calc(60 * var(--__P__-vh, 1vh)))",overflowY:"auto",scrollbarWidth:"thin"},".__P__-ui-select option":{display:"flex",alignItems:"center",gap:"8px",minHeight:"32px",padding:"6px 8px",borderRadius:"calc(var(--__P__-radius) - 2px)",background:"transparent",fontSize:"14px",cursor:"pointer"},".__P__-ui-select option:is(:hover, :focus-visible)":{background:"var(--__P__-accent)",color:"var(--__P__-accent-foreground)",outline:"none"},".__P__-ui-select option:checked":{fontWeight:500},".__P__-ui-select option::checkmark":{order:1,marginLeft:"auto",color:"var(--__P__-primary)"},".__P__-ui-select option:disabled":{opacity:.5,cursor:"default"}}})),og=Re("switch",150,He({".__P__-ui-switch":{display:"inline-flex",alignItems:"center",flexShrink:0,width:"36px",height:"20px",border:"2px solid transparent",borderRadius:"9999px",background:"var(--__P__-input)",boxShadow:"0 1px 2px rgba(0,0,0,0.05)",cursor:"pointer",transition:"background-color 0.15s"},'.__P__-ui-switch[aria-checked="true"]':{background:"var(--__P__-primary)"},".__P__-ui-switch:disabled":{cursor:"not-allowed",opacity:.5},".__P__-ui-switch__thumb":{display:"block",width:"16px",height:"16px",borderRadius:"9999px",background:"var(--__P__-background)",boxShadow:"0 1px 3px rgba(0,0,0,0.3)",pointerEvents:"none",transition:"transform 0.15s"},'.__P__-ui-switch[aria-checked="true"] .__P__-ui-switch__thumb':{transform:"translateX(16px)"}})),ic={height:"6px",borderRadius:"9999px",background:"linear-gradient(to right, var(--__P__-primary) var(--__P__-ui-fill, 0%), var(--__P__-secondary) var(--__P__-ui-fill, 0%))"},sc={width:"16px",height:"16px",border:"1px solid var(--__P__-primary)",borderRadius:"9999px",background:"var(--__P__-background)",boxShadow:"0 1px 3px rgba(0,0,0,0.3)",cursor:"pointer"},ag=Re("slider",160,He({".__P__-ui-slider":{display:"flex",alignItems:"center",gap:"12px",width:"100%"},".__P__-ui-slider__input":{appearance:"none",WebkitAppearance:"none",flex:1,width:"100%",height:"16px",margin:0,background:"transparent",cursor:"pointer"},".__P__-ui-slider__input:disabled":{opacity:.5,cursor:"not-allowed"},".__P__-ui-slider__input::-webkit-slider-runnable-track":ic,".__P__-ui-slider__input::-webkit-slider-thumb":{...sc,WebkitAppearance:"none",marginTop:"-5px"},".__P__-ui-slider__input::-moz-range-track":ic,".__P__-ui-slider__input::-moz-range-thumb":sc,".__P__-ui-slider__value":{minWidth:"36px",textAlign:"right",fontSize:"13px",fontVariantNumeric:"tabular-nums",color:"var(--__P__-muted-foreground)"}})),lc=Re("field",170,He({".__P__-ui-label":{display:"inline-block",fontSize:"14px",fontWeight:500,lineHeight:1,color:"var(--__P__-foreground)",cursor:"default"},".__P__-ui-label[for]":{cursor:"pointer"},".__P__-ui-label__required":{color:"var(--__P__-danger)"},".__P__-ui-field":{display:"flex",flexDirection:"column",gap:"8px"},".__P__-ui-field--horizontal":{flexDirection:"row",alignItems:"flex-start",gap:"12px"},".__P__-ui-field--horizontal > .__P__-ui-checkbox":{marginTop:"1px"},".__P__-ui-field__text":{display:"flex",flexDirection:"column",gap:"6px",minWidth:0,paddingTop:"1px"},".__P__-ui-field__description":{fontSize:"13px",lineHeight:1.4,color:"var(--__P__-muted-foreground)"},".__P__-ui-field__error":{fontSize:"13px",fontWeight:500,lineHeight:1.4,color:"var(--__P__-danger)"},".__P__-ui-field__error[hidden]":{display:"none"}})),cc=Re("card",180,He({".__P__-ui-card":{display:"flex",flexDirection:"column",border:"1px solid var(--__P__-border)",borderRadius:"calc(var(--__P__-radius) + 4px)",background:"var(--__P__-card)",color:"var(--__P__-card-foreground)",boxShadow:"0 1px 3px rgba(0,0,0,0.1)"},".__P__-ui-card__header":{display:"flex",alignItems:"flex-start",justifyContent:"space-between",gap:"12px",padding:"24px"},".__P__-ui-card__heading":{display:"flex",flexDirection:"column",gap:"6px",minWidth:0},".__P__-ui-card__title":{fontSize:"16px",fontWeight:600,lineHeight:1.2,letterSpacing:"-0.01em"},".__P__-ui-card__description":{fontSize:"14px",color:"var(--__P__-muted-foreground)"},".__P__-ui-card__content":{padding:"0 24px 24px"},".__P__-ui-card__footer":{display:"flex",alignItems:"center",gap:"8px",padding:"0 24px 24px"},".__P__-ui-card > .__P__-ui-card__content:first-child":{paddingTop:"24px"}})),dc=e=>({background:`color-mix(in srgb, var(${e}) 15%, transparent)`,color:`var(${e})`,borderColor:`color-mix(in srgb, var(${e}) 30%, transparent)`}),ig=Re("badge",190,He({".__P__-ui-badge":{display:"inline-flex",alignItems:"center",gap:"4px",padding:"2px 10px",border:"1px solid transparent",borderRadius:"calc(var(--__P__-radius) - 2px)",fontSize:"12px",fontWeight:600,lineHeight:"16px",whiteSpace:"nowrap"},".__P__-ui-badge svg.__P__-ui-icon":{width:"12px",height:"12px"},".__P__-ui-badge--default":{background:"var(--__P__-primary)",color:"var(--__P__-primary-foreground)"},".__P__-ui-badge--secondary":{background:"var(--__P__-secondary)",color:"var(--__P__-secondary-foreground)"},".__P__-ui-badge--outline":{borderColor:"var(--__P__-border)",color:"var(--__P__-foreground)"},".__P__-ui-badge--destructive":{background:"var(--__P__-destructive)",color:"var(--__P__-destructive-foreground)"},".__P__-ui-badge--success":dc("--__P__-success"),".__P__-ui-badge--warning":dc("--__P__-warning")})),sg=Re("separator",200,He({".__P__-ui-separator":{flexShrink:0,background:"var(--__P__-border)"},".__P__-ui-separator--horizontal":{width:"100%",height:"1px"},".__P__-ui-separator--vertical":{width:"1px",alignSelf:"stretch",minHeight:"16px"}})),lg=Re("tabs",210,He({".__P__-ui-tabs":{display:"flex",flexDirection:"column",gap:"8px"},".__P__-ui-tabs__list":{display:"inline-flex",alignItems:"center",alignSelf:"flex-start",maxWidth:"100%",overflowX:"auto",height:"36px",padding:"4px",borderRadius:"var(--__P__-radius)",background:"var(--__P__-muted)",color:"var(--__P__-muted-foreground)"},".__P__-ui-tabs__trigger":{display:"inline-flex",alignItems:"center",justifyContent:"center",height:"100%",padding:"0 12px",borderRadius:"calc(var(--__P__-radius) - 2px)",fontSize:"14px",fontWeight:500,whiteSpace:"nowrap",transition:"background-color 0.15s, color 0.15s"},".__P__-ui-tabs__trigger:hover":{color:"var(--__P__-foreground)"},'.__P__-ui-tabs__trigger[aria-selected="true"]':{background:"var(--__P__-background)",color:"var(--__P__-foreground)",boxShadow:"0 1px 3px rgba(0,0,0,0.2)"},".__P__-ui-tabs__trigger:disabled":{opacity:.5,pointerEvents:"none"},".__P__-ui-tabs__panel":{outline:"none"},".__P__-ui-tabs__panel:focus-visible":{outline:"2px solid var(--__P__-ring)",outlineOffset:"2px"},".__P__-ui-tabs__panel[hidden]":{display:"none"}})),Gr={overlay:100,modal:110,toast:200,tooltip:300},cg=Re("dialog",220,He({".__P__-ui-overlay":{position:"fixed",inset:0,zIndex:Gr.overlay,background:"var(--__P__-overlay)",animation:"__P__-ui-fade-in 0.15s ease-out"},".__P__-ui-dialog":{position:"fixed",inset:0,zIndex:Gr.modal,display:"flex",flexDirection:"column",gap:"16px",width:"calc(100% - 32px)",height:"fit-content",maxHeight:"calc(calc(100 * var(--__P__-vh, 1vh)) - 32px)",margin:"auto",padding:"24px",border:"1px solid var(--__P__-border)",borderRadius:"var(--__P__-radius)",background:"var(--__P__-background)",color:"var(--__P__-foreground)",boxShadow:"var(--__P__-shadow)",outline:"none",animation:"__P__-ui-pop-in 0.15s ease-out"},".__P__-ui-dialog--sm":{maxWidth:"400px"},".__P__-ui-dialog--md":{maxWidth:"512px"},".__P__-ui-dialog--lg":{maxWidth:"720px"},".__P__-ui-dialog--xl":{maxWidth:"960px"},".__P__-ui-dialog__header":{display:"flex",flexDirection:"column",gap:"6px",paddingRight:"24px"},".__P__-ui-dialog__title":{fontSize:"18px",fontWeight:600,lineHeight:1.2,letterSpacing:"-0.01em"},".__P__-ui-dialog__description":{fontSize:"14px",color:"var(--__P__-muted-foreground)"},".__P__-ui-dialog__body":{flex:"1 1 auto",minHeight:0,overflowY:"auto",margin:"0 -4px",padding:"0 4px"},".__P__-ui-dialog__footer":{display:"flex",flexWrap:"wrap",justifyContent:"flex-end",gap:"8px"},".__P__-ui-dialog__footer[hidden]":{display:"none"},".__P__-ui-dialog__close":{position:"absolute",top:"16px",right:"16px",display:"inline-flex",padding:"2px",borderRadius:"4px",color:"var(--__P__-foreground)",opacity:.7,transition:"opacity 0.15s"},".__P__-ui-dialog__close:hover":{opacity:1},"@media (max-width: 640px)":{".__P__-ui-dialog__footer":{flexDirection:"column-reverse",alignItems:"stretch"}}})),dg=Re("tooltip",250,He({".__P__-ui-tooltip":{position:"fixed",zIndex:Gr.tooltip,maxWidth:"280px",padding:"6px 12px",borderRadius:"calc(var(--__P__-radius) - 2px)",background:"var(--__P__-primary)",color:"var(--__P__-primary-foreground)",fontSize:"12px",lineHeight:1.4,pointerEvents:"none",overflowWrap:"break-word",animation:"__P__-ui-fade-in 0.1s ease-out"}})),ug=Re("toast",260,He({".__P__-ui-toaster":{position:"fixed",right:"16px",bottom:"16px",zIndex:Gr.toast,display:"flex",flexDirection:"column",gap:"8px",width:"360px",maxWidth:"calc(100vw - 32px)",margin:0,padding:0,listStyle:"none",pointerEvents:"none"},".__P__-ui-toast":{position:"relative",display:"flex",alignItems:"flex-start",gap:"12px",padding:"14px 36px 14px 16px",border:"1px solid var(--__P__-border)",borderRadius:"var(--__P__-radius)",background:"var(--__P__-background)",color:"var(--__P__-foreground)",boxShadow:"var(--__P__-shadow)",pointerEvents:"auto",animation:"__P__-ui-slide-up 0.2s ease-out",transition:"opacity 0.15s, transform 0.15s"},'.__P__-ui-toast[data-state="closed"]':{opacity:0,transform:"translateX(16px)"},".__P__-ui-toast--destructive":{background:"var(--__P__-destructive)",color:"var(--__P__-destructive-foreground)",borderColor:"var(--__P__-destructive)"},".__P__-ui-toast__icon":{marginTop:"2px"},".__P__-ui-toast--success .__P__-ui-toast__icon":{color:"var(--__P__-success)"},".__P__-ui-toast--warning .__P__-ui-toast__icon":{color:"var(--__P__-warning)"},".__P__-ui-toast__text":{display:"flex",flexDirection:"column",gap:"2px",flex:1,minWidth:0},".__P__-ui-toast__title":{fontSize:"14px",fontWeight:600},".__P__-ui-toast__description":{fontSize:"13px",opacity:.85,overflowWrap:"anywhere"},".__P__-ui-toast__close":{position:"absolute",top:"8px",right:"8px",display:"inline-flex",padding:"2px",borderRadius:"4px",opacity:.6},".__P__-ui-toast__close:hover":{opacity:1},".__P__-ui-toast__close svg.__P__-ui-icon":{width:"14px",height:"14px"},"@media (max-width: 640px)":{".__P__-ui-toaster":{left:"16px",right:"16px",width:"auto"}}})),pg=Re("progress",270,He({".__P__-ui-progress":{position:"relative",width:"100%",height:"8px",overflow:"hidden",borderRadius:"9999px",background:"color-mix(in srgb, var(--__P__-primary) 20%, transparent)"},".__P__-ui-progress__indicator":{width:"100%",height:"100%",background:"var(--__P__-primary)",transition:"transform 0.3s ease"},'.__P__-ui-progress[data-state="indeterminate"] .__P__-ui-progress__indicator':{width:"40%",animation:"__P__-ui-progress-slide 1.2s ease-in-out infinite"},"@keyframes __P__-ui-progress-slide":{from:{transform:"translateX(-100%)"},to:{transform:"translateX(250%)"}}})),hg=Re("emptyState",300,He({".__P__-ui-empty":{display:"flex",flexDirection:"column",alignItems:"center",justifyContent:"center",gap:"8px",padding:"32px 24px",border:"1px dashed var(--__P__-border)",borderRadius:"var(--__P__-radius)",textAlign:"center"},".__P__-ui-empty__icon":{display:"flex",alignItems:"center",justifyContent:"center",width:"48px",height:"48px",marginBottom:"8px",borderRadius:"9999px",background:"var(--__P__-muted)",color:"var(--__P__-muted-foreground)"},".__P__-ui-empty__icon svg.__P__-ui-icon":{width:"24px",height:"24px"},".__P__-ui-empty__title":{fontSize:"16px",fontWeight:600},".__P__-ui-empty__description":{maxWidth:"360px",fontSize:"14px",color:"var(--__P__-muted-foreground)"},".__P__-ui-empty__action":{marginTop:"8px"}}));function uc(e){return e.nodeType===9}function pc(e){return uc(e)?e:e.ownerDocument}function fg(e){if(!Array.isArray(e.adoptedStyleSheets))return null;const t=pc(e).defaultView?.CSSStyleSheet;for(const n of[t,typeof CSSStyleSheet>"u"?void 0:CSSStyleSheet])if(n)try{const r=new n;if(typeof r.replaceSync=="function")return r}catch{}return null}function gg(e,t,n){try{t.replaceSync(n);const r=e;return r.adoptedStyleSheets.includes(t)||(r.adoptedStyleSheets=[t,...r.adoptedStyleSheets]),!0}catch{return!1}}function mg(e){return uc(e)?e.head??e.documentElement:e}function hc(e,t,n="adopted",r){let o=null,a=null,s="none",i=!1;const l=u=>{const c=pc(e);return a||(a=c.createElement("style"),a.id=t,r?.(a)),a.textContent!==u&&(a.textContent=u),a.isConnected||mg(e).prepend(a),!0},d=u=>(o||(o=fg(e)),!!o&&gg(e,o,u));return{get via(){return s},write(u){if(n==="style-first"&&!i){l(u);const c=a?.sheet;if(u.trim()&&(!c||c.cssRules.length===0)&&d(u)){i=!0,a?.remove(),s="adopted";return}s="style";return}if(d(u)){s="adopted";return}l(u),s="style"}}}const xg=(e,t=0,n=1)=>Math.min(n,Math.max(t,e));function fc(e){const t=/^#?([0-9a-f]{3,8})$/i.exec(e.trim());if(!t||!t[1])return null;let n=t[1];if((n.length===3||n.length===4)&&(n=[...n].map(o=>o+o).join("")),n.length!==6&&n.length!==8)return null;const r=o=>parseInt(n.slice(o,o+2),16);return{r:r(0),g:r(2),b:r(4),a:n.length===8?r(6)/255:1}}function ki(e){const t=e.trim().toLowerCase();if(t==="white")return{r:255,g:255,b:255,a:1};if(t==="black")return{r:0,g:0,b:0,a:1};if(t.startsWith("#"))return fc(t);const n=/^rgba?\(\s*([\d.]+)(%?)\s*[,\s]\s*([\d.]+)(%?)\s*[,\s]\s*([\d.]+)(%?)\s*(?:[,/]\s*([\d.]+%?))?\s*\)$/.exec(t);if(!n)return null;const r=(s,i)=>Math.round(i?parseFloat(s??"0")*255/100:parseFloat(s??"0")),o=n[7];let a=o?o.endsWith("%")?parseFloat(o)/100:parseFloat(o):1;return Number.isFinite(a)||(a=1),{r:r(n[1],n[2]),g:r(n[3],n[4]),b:r(n[5],n[6]),a}}function gc({r:e,g:t,b:n}){const r=o=>{const a=o/255;return a<=.03928?a/12.92:((a+.055)/1.055)**2.4};return .2126*r(e)+.7152*r(t)+.0722*r(n)}const Pi=e=>Math.round(xg(e,0,255)).toString(16).padStart(2,"0");function Wo(e,t,n){const r=ki(e)??{r:0,g:0,b:0},o=ki(t)??{r:0,g:0,b:0};return`#${Pi(r.r+(o.r-r.r)*n)}${Pi(r.g+(o.g-r.g)*n)}${Pi(r.b+(o.b-r.b)*n)}`}function _g(e){const t=ki(e);return t&&gc(t)>.4?"#111111":"#ffffff"}const bg=[{id:"dark",label:"Dark",bg:"#111113",surface:"#1b1b1f",text:"#e6e6ea",accent:"#3ea6ff"},{id:"midnight",label:"Midnight (OLED black)",bg:"#000000",surface:"#0d0d0f",text:"#e4e4e7",accent:"#4cc2ff"},{id:"dim",label:"Dim blue",bg:"#15202b",surface:"#1c2a38",text:"#e1e8ed",accent:"#1d9bf0"},{id:"nord",label:"Nord",bg:"#2e3440",surface:"#3b4252",text:"#eceff4",accent:"#88c0d0"},{id:"dusk",label:"Dusk (violet)",bg:"#17141f",surface:"#221d2d",text:"#ece6f5",accent:"#c084fc"},{id:"forest",label:"Forest",bg:"#0f1712",surface:"#17221b",text:"#e3efe6",accent:"#4ade80"},{id:"rose",label:"Rose",bg:"#1a1215",surface:"#251a1e",text:"#f3e6ea",accent:"#fb7185"},{id:"coffee",label:"Coffee",bg:"#1c1714",surface:"#27201b",text:"#efe5da",accent:"#f0a35e"},{id:"sepia",label:"Sepia (light)",bg:"#efe6d6",surface:"#faf5eb",text:"#3d3326",accent:"#b5651d"},{id:"paper",label:"Soft light",bg:"#e9ecf0",surface:"#f6f7f9",text:"#1f2328",accent:"#0a7fd0"}],Si={blue:"#3b82f6",cyan:"#06b6d4",violet:"#8b5cf6"};function mc(e){const t=fc(e.bg);return t?gc(t)<.3:!0}function xc(){return`${E}-root`}let Gt=null,Ci=null;const vg=new Map,_c=new WeakSet;let bc=!1;function yg(){return["all: initial","display: block","position: fixed","top: 0","left: 0","width: 0","height: 0","overflow: visible",`z-index: ${dr().hostZIndex}`,`font: 400 14px/1.5 var(--${E}-font, system-ui, sans-serif)`,`color: var(--${E}-foreground, #fafafa)`].map(t=>`${t} !important`).join("; ")}function wg(){const e=document.createElement("div");return e.id=xc(),e.style.cssText=yg(),e}const kg=new Set(["VIDEO","IMG","CANVAS","IFRAME","EMBED","OBJECT","AUDIO"]);function Pg(){const e=document,t=e.fullscreenElement??e.webkitFullscreenElement??null;return t&&!kg.has(t.tagName)?t:null}function Sg(){const e=dr();if(e.followFullscreen){const t=Pg();if(t)return t}return e.container?.()??document.documentElement}let Ei=!1;function Ko(){if(!Gt)return;const e=Sg();if(!e){if(!Ei){Ei=!0;const t=new MutationObserver(()=>{document.documentElement&&(t.disconnect(),Ei=!1,Ko())});t.observe(document,{childList:!0})}return}Gt.parentNode!==e&&e.appendChild(Gt)}function Vo(){const e=window.visualViewport,t=vc();if(!t||!e)return;const r=typeof e.scale=="number"&&Math.abs(e.scale-1)>.01?0:Math.max(0,Math.round(window.innerHeight-e.height-e.offsetTop));t.style.setProperty(`--${E}-kb`,`${r}px`)}function vc(){const e=dr().root;return e?e().host:Gt}function yc(){bc||(bc=!0,document.addEventListener("fullscreenchange",Ko),document.addEventListener("webkitfullscreenchange",Ko),window.visualViewport?.addEventListener("resize",Vo),window.visualViewport?.addEventListener("scroll",Vo))}function wc(e){if(Ye(...oc),_c.has(e))return e;_c.add(e);const t=hc(e,`${E}-kit-shadow-styles`);return ec({update:()=>t.write(Ql())}),e}function It(){const e=dr().root;if(e){const r=wc(e());return yc(),Vo(),r}const t=document.getElementById(xc());t&&t!==Gt&&t.shadowRoot?Gt=t:t&&t!==Gt&&t.remove(),Gt||(Gt=wg()),Ko(),yc();const n=Gt.shadowRoot??Gt.attachShadow({mode:"open"});return wc(n),kc(),Vo(),n}function Cg(){return It().host}function kc(){const e=vc();e&&(Ci?e.dataset.theme=Ci:delete e.dataset.theme,delete e.dataset.accent,vg.forEach((t,n)=>e.dataset[n]=t))}function bt(e,t){return jf(e,t),It()}function Yr(e){return It().appendChild(e),e}function Eg(e){Ci=e,It(),kc()}let Pc=!1;function Vn(e={}){if(!Pc){Pc=!0,Ye(...oc);const t=hc(document,`${E}-kit-styles`,e.mode??"style-first",e.onStyleElement);ec({update:()=>t.write(Yf(Ql()))})}return It()}function Xr(e=[],t={}){const n=m(t.tag??"div",{className:Xe(`${E}-scope`,t.className)},e);return t.theme&&(n.dataset.theme=t.theme),n}const Tg=["a[href]","button:not([disabled])",'input:not([disabled]):not([type="hidden"])',"select:not([disabled])","textarea:not([disabled])",'[tabindex]:not([tabindex="-1"])'].join(",");function Sc(e){return Array.from(e.querySelectorAll(Tg)).filter(t=>t.getClientRects().length>0&&!t.closest("[inert]"))}function Cc(e,t={}){const n=fi(),r=o=>{if(o.key!=="Tab")return;const a=Sc(e);if(!a.length){o.preventDefault(),e.focus();return}const s=a[0],i=a[a.length-1],l=fi(),d=!!l&&e.contains(l);o.shiftKey&&(l===s||!d)?(o.preventDefault(),i?.focus()):!o.shiftKey&&(l===i||!d)&&(o.preventDefault(),s?.focus())};return e.addEventListener("keydown",r),e.hasAttribute("tabindex")||(e.tabIndex=-1),requestAnimationFrame(()=>{(t.initialFocus??Sc(e)[0]??e).focus({preventScroll:!0})}),()=>{e.removeEventListener("keydown",r),t.restoreFocus!==!1&&n?.isConnected&&n.focus({preventScroll:!0})}}const pr=[];let Go=!1;function Ec(){return pr[pr.length-1]}function Tc(e){const t=Ec();!t||e.key!=="Escape"||t.escape===!1||e.defaultPrevented||(e.stopPropagation(),e.preventDefault(),t.onDismiss("escape"))}function Yo(e){const t=Ec();if(!t||t.outside===!1||(t.outsideEvent??"pointerdown")!==e.type)return;const n=e.composedPath(),r=[t.element,...t.ignore??[]].some(a=>a&&n.includes(a)),o=n.some(a=>ur(a)&&a.hasAttribute(`data-${E}-dismiss-ignore`));!r&&!o&&t.onDismiss("outside")}function Lc(e,t){const n={element:e,...t};return pr.push(n),Go||(document.addEventListener("keydown",Tc,!0),document.addEventListener("pointerdown",Yo,!0),document.addEventListener("click",Yo,!0),Go=!0),()=>{const r=pr.indexOf(n);r>=0&&pr.splice(r,1),!pr.length&&Go&&(document.removeEventListener("keydown",Tc,!0),document.removeEventListener("pointerdown",Yo,!0),document.removeEventListener("click",Yo,!0),Go=!1)}}const $c={top:"bottom",bottom:"top",left:"right",right:"left"};function Lg(e,t,{side:n="bottom",align:r="center",offset:o=6,padding:a=8}={}){const s=ur(e)?e.getBoundingClientRect():e,i=t.offsetWidth,l=t.offsetHeight,d=window.innerWidth,u=window.innerHeight,c={top:s.top-a,bottom:u-s.bottom-a,left:s.left-a,right:d-s.right-a},h=n==="top"||n==="bottom"?l+o:i+o,g=c[n]<h&&c[$c[n]]>c[n]?$c[n]:n,_=(w,k,x)=>r==="start"?w:r==="end"?w+k-x:w+(k-x)/2;let f,b;g==="top"||g==="bottom"?(b=g==="top"?s.top-o-l:s.bottom+o,f=_(s.left,s.width,i)):(f=g==="left"?s.left-o-i:s.right+o,b=_(s.top,s.height,l));const v=(w,k,x)=>Math.max(a,Math.min(w,x-k-a));return{x:v(f,i,d),y:v(b,l,u),side:g}}let Ti=0,Mc="";function Xo(e){const t=document.documentElement;e&&Ti++===0?(Mc=t.style.overflow,t.style.overflow="hidden"):!e&&Ti>0&&--Ti===0&&(t.style.overflow=Mc)}function $g(e,t={}){const n=m("div",{className:`${E}-ui-overlay`});n.setAttribute("aria-hidden","true"),n.addEventListener("click",i=>{i.target===n&&t.closeOnOverlay!==!1&&a()});let r=[],o=!1;const a=()=>{o&&(o=!1,r.forEach(i=>i()),r=[],n.remove(),e.remove(),Xo(!1),t.onClose?.())};return{open:()=>{o||(o=!0,Yr(n),Yr(e),Xo(!0),r.push(Cc(e,t.initialFocus?{initialFocus:t.initialFocus}:{}),Lc(e,{escape:t.closeOnEscape!==!1,outside:!1,onDismiss:a})),t.onOpen?.())},close:a,isOpen:()=>o}}const Mg=new WeakMap;function Ac(e,t){Mg.set(e,t)}const Ag=new Set,Ng=new Set;function Ig(){Ag.forEach(e=>e.redraw()),Ng.forEach(e=>e())}const Li=":host, .__P__-scope, .__P__-tokens",Jo=e=>`:host([data-motion="${e}"]), .__P__-scope[data-motion="${e}"]`,zg="linear(0, 0.04, 0.139, 0.271, 0.417, 0.561, 0.693, 0.807, 0.9, 0.971, 1.023, 1.056, 1.076, 1.083, 1.082, 1.075, 1.065, 1.053, 1.041, 1.029, 1.019, 1.011, 1.004, 0.999, 1)",Nc="cubic-bezier(0.34, 1.56, 0.64, 1)",$i="cubic-bezier(0.22, 1, 0.36, 1)",B={spring:`var(--__P__-ease-spring, ${Nc})`,out:`var(--__P__-ease-out, ${$i})`,in:"var(--__P__-ease-in, cubic-bezier(0.4, 0, 1, 1))",fast:"var(--__P__-dur-fast, 140ms)",dur:"var(--__P__-dur, 240ms)",slow:"var(--__P__-dur-slow, 420ms)",k:"var(--__P__-motion, 1)"},Ic={"--__P__-dur-fast":"0s","--__P__-dur":"0s","--__P__-dur-slow":"0s","--__P__-motion":0},zt=Re("motion-tokens",19,He({[Li]:{"--__P__-ease-spring":Nc,"--__P__-ease-out":$i,"--__P__-ease-in":"cubic-bezier(0.4, 0, 1, 1)","--__P__-dur-fast":"140ms","--__P__-dur":"240ms","--__P__-dur-slow":"420ms","--__P__-motion":1},"@supports (transition-timing-function: linear(0, 1))":{[Li]:{"--__P__-ease-spring":zg}},[Jo("subtle")]:{"--__P__-ease-spring":$i,"--__P__-motion":.4},[Jo("off")]:Ic,"@media (prefers-reduced-motion: reduce)":{[`${Li}, ${Jo("full")}, ${Jo("subtle")}`]:Ic},"@keyframes __P__-ui-m-pop-in":{from:{opacity:0,transform:"translate(calc(var(--__P__-m-dx, 0px) * var(--__P__-motion, 1)), calc(var(--__P__-m-dy, 0px) * var(--__P__-motion, 1))) scale(calc(1 - 0.1 * var(--__P__-motion, 1)))"}},"@keyframes __P__-ui-m-pop-out":{to:{opacity:0,transform:"scale(calc(1 - 0.05 * var(--__P__-motion, 1)))"}},"@keyframes __P__-ui-m-fade-in":{from:{opacity:0}},"@keyframes __P__-ui-m-fade-out":{to:{opacity:0}},"@keyframes __P__-ui-m-draw":{to:{strokeDashoffset:0}}})),zc=':not(:disabled):not([aria-disabled="true"])',Rg=Re("button-motion",105,He({".__P__-ui-btn":{transition:`background-color 0.15s, color 0.15s, border-color 0.15s, opacity 0.15s, box-shadow ${B.fast}, transform ${B.dur} ${B.spring}`,WebkitTapHighlightColor:"transparent"},"@media (hover: hover)":{[`.__P__-ui-btn${zc}:not(.__P__-ui-btn--link):hover`]:{transform:`translateY(calc(-1px * ${B.k}))`}},[`.__P__-ui-btn${zc}:active`]:{transform:`scale(calc(1 - 0.04 * ${B.k}))`,transitionDuration:`0.15s, 0.15s, 0.15s, 0.15s, ${B.fast}, 60ms`},".__P__-ui-btn > .__P__-ui-btn__spinner.__P__-ui-spin":{animation:`__P__-ui-spin 0.8s linear infinite, __P__-ui-m-pop-in ${B.dur} ${B.spring}`},".__P__-ui-btn > *":{transition:`opacity ${B.fast} ${B.out}, transform ${B.dur} ${B.spring}`},".__P__-ui-btn[data-success]":{position:"relative"},'.__P__-ui-btn[data-success="in"]':{background:"var(--__P__-success)",borderColor:"transparent",color:"#ffffff",opacity:1},'.__P__-ui-btn[data-success="in"] > :not(.__P__-ui-btn__check)':{opacity:0,transform:`scale(calc(1 - 0.4 * ${B.k}))`},".__P__-ui-btn > .__P__-ui-btn__check":{position:"absolute",inset:0,margin:"auto",animation:`__P__-ui-m-pop-in ${B.slow} ${B.spring}`},".__P__-ui-btn > .__P__-ui-btn__check path":{strokeDasharray:24,strokeDashoffset:24,animation:`__P__-ui-m-draw ${B.dur} ${B.out} calc(${B.fast} / 2) forwards`},'.__P__-ui-btn[data-success="out"] > .__P__-ui-btn__check':{animation:`__P__-ui-m-pop-out ${B.fast} ${B.in} forwards`}})),Dg=["full","subtle","off"];function Og(){return"full"}function Jr(e){if(Vf())return"off";let t=e??null;for(;t;){const n=t.closest("[data-motion]")?.getAttribute("data-motion");if(n&&Dg.includes(n))return n;const r=t.getRootNode();t=r.nodeType===11&&"host"in r?r.host:null}return Og()}const Rc=160,Zo=new WeakMap,Dc=new WeakSet;function Oc(e){e.dataset.state==="closed"&&delete e.dataset.state,e.inert=!1}function Qo(e){const t=Zo.get(e);return t===void 0?!1:(clearTimeout(t),Zo.delete(e),Oc(e),!0)}function Bc(e,t,n=Rc){if(Qo(e),!e.isConnected||Jr(e)==="off"){t();return}e.dataset.state="closed",e.inert=!0,Zo.set(e,window.setTimeout(()=>{Zo.delete(e),Oc(e),t()},n))}function Hc(e,t=Rc){Dc.has(e)||(Dc.add(e),e.remove=()=>Bc(e,()=>Element.prototype.remove.call(e),t))}function Bg(e){let t=null;return Hc(e),{options:n=>({...n,onOpen:()=>{const r=e.previousElementSibling;r?.classList.contains(`${E}-ui-overlay`)&&(t=r,Hc(t)),n.onOpen?.()}}),open:n=>()=>{Qo(e),t&&Qo(t),n()}}}function ce(e={}){Ye(ac,zt,Rg);const{variant:t="default",size:n="default"}=e,r=Xe(`${E}-ui-btn`,`${E}-ui-btn--${t}`,`${E}-ui-btn--size-${n}`,e.className);let o;if("href"in e&&e.href!==void 0){const a=m("a",{href:e.href,className:r});e.target&&(a.target=e.target),e.target==="_blank"&&(a.rel="noopener noreferrer"),e.download&&a.setAttribute("download",e.download===!0?"":e.download),e.disabled&&a.setAttribute("aria-disabled","true"),o=a}else{const a=e;o=m("button",{type:a.type??"button",className:r,disabled:!!a.disabled})}return e.id&&(o.id=e.id),e.title&&(o.title=e.title),e.ariaLabel&&o.setAttribute("aria-label",e.ariaLabel),e.onClick&&o.addEventListener("click",e.onClick),e.icon&&o.append(typeof e.icon=="string"?lt(e.icon):e.icon),e.label&&o.append(m("span",{textContent:e.label})),e.iconRight&&o.append(lt(e.iconRight)),o instanceof HTMLButtonElement&&e.loading&&Hg(o,!0),o}function Hg(e,t){e.querySelector(`:scope > .${E}-ui-btn__spinner`)||(e.dataset.wasDisabled=String(e.disabled),e.prepend(lt("loader-circle",`${E}-ui-spin ${E}-ui-btn__spinner`)),e.disabled=!0),e.toggleAttribute("data-loading",t),e.setAttribute("aria-busy",String(t))}function Mi(e,t){t.id&&(e.id=t.id),t.name&&(e.name=t.name),t.value!==void 0&&(e.value=t.value),t.disabled&&(e.disabled=!0),t.required&&(e.required=!0),t.readOnly&&!(e instanceof HTMLSelectElement)&&(e.readOnly=!0),t.placeholder&&!(e instanceof HTMLSelectElement)&&(e.placeholder=t.placeholder),t.invalid&&e.setAttribute("aria-invalid","true"),t.ariaLabel&&e.setAttribute("aria-label",t.ariaLabel),t.key&&(e.dataset.key=t.key),t.onInput&&e.addEventListener("input",n=>t.onInput(e.value,n)),t.onChange&&e.addEventListener("change",n=>t.onChange(e.value,n))}function gt(e={}){Ye(wi);const t=m("input",{type:e.type??"text",className:Xe(`${E}-ui-input`,e.className)});return e.min!==void 0&&(t.min=String(e.min)),e.max!==void 0&&(t.max=String(e.max)),e.step!==void 0&&(t.step=String(e.step)),e.autocomplete&&(t.autocomplete=e.autocomplete),Mi(t,e),t}function In(e={}){Ye(wi,ng);const t=m("textarea",{className:Xe(`${E}-ui-textarea`,e.className),rows:e.rows??3});return e.resize&&(t.style.resize=e.resize),Mi(t,e),t}function Fc(e){Ye(wi,rg);const t=m("select",{className:Xe(`${E}-ui-select`,e.className)},e.options.map(n=>{const r=typeof n=="string"?{value:n}:n;return m("option",{value:r.value,textContent:r.label??r.value,disabled:!!r.disabled})}));return Mi(t,e),t}function Ai(e,t){return{[e]:{position:"relative",isolation:"isolate"},[`${e}[data-pill]::before`]:{content:'""',position:"absolute",top:0,left:0,zIndex:-1,width:"var(--__P__-pill-w, 0px)",height:"var(--__P__-pill-h, 0px)",translate:"var(--__P__-pill-x, 0px) var(--__P__-pill-y, 0px)",borderRadius:"calc(var(--__P__-radius) - 2px)",background:"var(--__P__-background)",boxShadow:"0 1px 3px rgba(0,0,0,0.2)",pointerEvents:"none"},[`${e}[data-pill="on"]::before`]:{transition:`translate ${B.slow} ${B.spring}, width ${B.slow} ${B.spring}, height ${B.slow} ${B.spring}`},[`${e}[data-pill] ${t}`]:{background:"transparent",boxShadow:"none"}}}function Fg(e,t){return{[`${e}, ${e}[data-side="bottom"]`]:{transformOrigin:"top center","--__P__-m-dx":"0px","--__P__-m-dy":`${-t}px`},[`${e}[data-side="top"]`]:{transformOrigin:"bottom center","--__P__-m-dx":"0px","--__P__-m-dy":`${t}px`},[`${e}[data-side="left"]`]:{transformOrigin:"right center","--__P__-m-dx":`${t}px`,"--__P__-m-dy":"0px"},[`${e}[data-side="right"]`]:{transformOrigin:"left center","--__P__-m-dx":`${-t}px`,"--__P__-m-dy":"0px"}}}const Uc=`scaleX(calc(1 + 0.25 * ${B.k}))`,Ug=Re("switch-motion",155,He({".__P__-ui-switch":{transition:`background-color ${B.dur} ${B.out}`,WebkitTapHighlightColor:"transparent"},".__P__-ui-switch__thumb":{transformOrigin:"left center",transition:`transform ${B.slow} ${B.spring}`},'.__P__-ui-switch[aria-checked="true"] .__P__-ui-switch__thumb':{transformOrigin:"right center"},".__P__-ui-switch:active:not(:disabled) .__P__-ui-switch__thumb":{transform:Uc,transitionDuration:B.dur},'.__P__-ui-switch[aria-checked="true"]:active:not(:disabled) .__P__-ui-switch__thumb':{transform:`translateX(16px) ${Uc}`}}));function Ze(e={}){Ye(og,zt,Ug);const t=m("button",{type:"button",className:Xe(`${E}-ui-switch`,e.className),disabled:!!e.disabled},[m("span",{className:`${E}-ui-switch__thumb`})]);return t.setAttribute("role","switch"),e.id&&(t.id=e.id),e.ariaLabel&&t.setAttribute("aria-label",e.ariaLabel),Zr(t,!!e.checked),e.key&&(t.dataset.key=e.key),Ac(t,{get:()=>String(ea(t)),set:n=>Zr(t,n==="true")}),t.addEventListener("click",()=>{Zr(t,!ea(t)),e.onChange?.(ea(t))}),t}function ea(e){return e.getAttribute("aria-checked")==="true"}function Zr(e,t){e.setAttribute("aria-checked",String(t)),e.dataset.state=t?"checked":"unchecked"}const qc={transition:`transform ${B.slow} ${B.spring}, box-shadow ${B.dur} ${B.out}`},jc={transform:`scale(calc(1 + 0.3 * ${B.k}))`,boxShadow:"0 0 0 4px color-mix(in srgb, var(--__P__-primary) 20%, transparent), 0 1px 3px rgba(0,0,0,0.3)",transitionDuration:`${B.dur}, ${B.fast}`},qg=Re("slider-motion",165,He({".__P__-ui-slider__input::-webkit-slider-thumb":qc,".__P__-ui-slider__input::-moz-range-thumb":qc,".__P__-ui-slider__input:active:not(:disabled)::-webkit-slider-thumb":jc,".__P__-ui-slider__input:active:not(:disabled)::-moz-range-thumb":jc})),Wc=new WeakMap,jg=e=>Jl(e,"input")?e:e.querySelector(`.${E}-ui-slider__input`);function Wg(e={}){Ye(ag,zt,qg);const{min:t=0,max:n=100,step:r=1}=e,o=m("input",{type:"range",className:`${E}-ui-slider__input`,disabled:!!e.disabled});o.min=String(t),o.max=String(n),o.step=String(r),o.value=String(e.value??t),e.id&&(o.id=e.id),e.ariaLabel&&o.setAttribute("aria-label",e.ariaLabel);const a=typeof e.showValue=="function"?e.showValue:l=>String(l),s=e.showValue?m("output",{className:`${E}-ui-slider__value`}):null,i=()=>{const l=Number(o.value);o.style.setProperty(`--${E}-ui-fill`,`${(l-t)/(n-t||1)*100}%`),s&&(s.textContent=a(l))};return Wc.set(o,i),o.addEventListener("input",()=>{i(),e.onInput?.(Number(o.value))}),e.onChange&&o.addEventListener("change",()=>e.onChange(Number(o.value))),i(),m("div",{className:Xe(`${E}-ui-slider`,e.className)},[o,s])}function Kg(e,t){const n=jg(e);n&&(n.value=String(t),Wc.get(n)?.())}function Kc(e){Ye(lc);const t=m("label",{className:Xe(`${E}-ui-label`,e.className)},[e.text]);return e.htmlFor&&(t.htmlFor=e.htmlFor),e.required&&t.append(m("span",{className:`${E}-ui-label__required`,textContent:" *"})),t}function Vg(e){return e.matches("input, select, textarea, button")?e:e.querySelector("input, select, textarea, button")??e}function zn(e){Ye(lc);const t=e.group?e.control:Vg(e.control);t.id||(t.id=on(`${E}-ui-field`));const n=`${t.id}-desc`,r=`${t.id}-err`,o=e.label?Kc({text:e.label,htmlFor:e.group?void 0:t.id,required:e.required}):null;e.group?(t.setAttribute("role",t.getAttribute("role")||"group"),o&&(o.id=`${t.id}-label`,t.setAttribute("aria-labelledby",o.id))):o&&t.tagName==="BUTTON"&&(o.id=`${t.id}-label`,t.setAttribute("aria-labelledby",o.id));const a=e.description?m("p",{id:n,className:`${E}-ui-field__description`,textContent:e.description}):null,s=m("p",{id:r,className:`${E}-ui-field__error`});s.setAttribute("role","alert");const i=e.orientation==="horizontal",l=i?m("div",{className:`${E}-ui-field__text`},[o,a,s]):null,d=m("div",{className:Xe(`${E}-ui-field`,i&&`${E}-ui-field--horizontal`,e.className)},i?[e.control,l]:[o,e.control,a,s]);return d.dataset.control=t.id,Gg(d,e.error??null),d}function Gg(e,t){const n=e.dataset.control?e.querySelector(`#${CSS.escape(e.dataset.control)}`):null,r=e.querySelector(`.${E}-ui-field__error`);if(!n||!r)return;r.textContent=t??"",r.hidden=!t;const o=[e.querySelector(`.${E}-ui-field__description`)?.id,t?r.id:null].filter(Boolean);o.length?n.setAttribute("aria-describedby",o.join(" ")):n.removeAttribute("aria-describedby"),t?n.setAttribute("aria-invalid","true"):n.removeAttribute("aria-invalid")}const Qr=(e,t)=>(n=[],r={})=>(Ye(cc),m(e,{className:Xe(`${E}-ui-card__${t}`,r.className)},typeof n=="string"?[n]:n)),Yg=Qr("div","header"),Xg=Qr("h3","title"),Jg=Qr("p","description"),Zg=Qr("div","content"),Qg=Qr("div","footer");function at(e={}){Ye(cc);const n=e.title||e.description||e.headerAction?Yg([m("div",{className:`${E}-ui-card__heading`},[e.title?Xg(e.title):null,e.description?Jg(e.description):null]),e.headerAction]):null;return m("div",{className:Xe(`${E}-ui-card`,e.className)},[n,e.content?Zg(e.content):null,e.footer?Qg(e.footer):null])}function hn(e){Ye(ig);const t=m("span",{className:Xe(`${E}-ui-badge`,`${E}-ui-badge--${e.variant??"default"}`,e.className)},[e.icon?lt(e.icon,e.iconClassName):null,e.text]);return e.title&&(t.title=e.title),t}function em(e={}){Ye(sg);const t=e.orientation??"horizontal",n=m("div",{className:Xe(`${E}-ui-separator`,`${E}-ui-separator--${t}`,e.className)});return e.decorative===!1?(n.setAttribute("role","separator"),n.setAttribute("aria-orientation",t)):n.setAttribute("role","none"),n}const tm=Re("tabs-motion",215,He({...Ai(".__P__-ui-tabs__list",'.__P__-ui-tabs__trigger[aria-selected="true"]'),".__P__-ui-tabs__trigger":{transition:`color 0.15s, transform ${B.dur} ${B.spring}`},".__P__-ui-tabs__trigger:active":{transform:`scale(calc(1 - 0.04 * ${B.k}))`},".__P__-ui-tabs__panel:not([hidden])":{animation:`__P__-ui-m-fade-in ${B.dur} ${B.out}`}}));function nm(e,t){let n=0,r=0,o=e;for(;o&&o!==t;){n+=o.offsetLeft,r+=o.offsetTop;const a=o.offsetParent;a&&a!==t&&(n+=a.clientLeft,r+=a.clientTop),o=a}return[n,r]}function Ni(e,t,n=[]){let r=null;const o=()=>{const s=t();if(!s){delete e.dataset.pill;return}if(!s.offsetWidth)return;const i=(u,c)=>e.style.setProperty(`--${E}-pill-${u}`,`${c}px`);e.dataset.pill==="on"&&s!==r&&(e.dataset.pillMove=e.dataset.pillMove==="a"?"b":"a"),r=s;const[l,d]=nm(s,e);i("x",l),i("y",d),i("w",s.offsetWidth),i("h",s.offsetHeight),e.dataset.pill!=="on"&&(e.dataset.pill="still",e.offsetWidth,e.dataset.pill="on")};let a=null;return typeof ResizeObserver=="function"&&(a=new ResizeObserver(()=>o()),a.observe(e),n.forEach(s=>a?.observe(s))),Object.assign(o,{disconnect:()=>a?.disconnect()})}const rm={box:e=>`.__P__-ui-seg--${e}`,item:".__P__-ui-seg__item",active:'[aria-checked="true"]'},om={box:e=>`.__P__-ui-tabs--${e} > .__P__-ui-tabs__list`,item:".__P__-ui-tabs__trigger",active:'[aria-selected="true"]'};function Vc(e){const t=r=>`${e.box(r)} ${e.item}${e.active}`,n=r=>`${e.box(r)}[data-pill]::before`;return String.raw`
${t("accent")} { background: var(--__P__-primary); color: var(--__P__-primary-foreground); box-shadow: none; }
${n("accent")} { background: var(--__P__-primary); box-shadow: 0 2px 10px -3px color-mix(in srgb, var(--__P__-primary) 70%, transparent); }
${e.box("accent")}[data-pill] ${e.item}${e.active} { color: var(--__P__-primary-foreground); }

${e.box("soft")} { background: transparent; }
${t("soft")} { background: color-mix(in srgb, var(--__P__-primary) 16%, transparent); color: var(--__P__-primary); box-shadow: none; }
${n("soft")} { background: color-mix(in srgb, var(--__P__-primary) 16%, transparent); box-shadow: none; }
${e.box("soft")} ${e.item}:hover:not(${e.active}) { color: var(--__P__-foreground); background: color-mix(in srgb, var(--__P__-foreground) 6%, transparent); }

${e.box("outline")} { background: transparent; box-shadow: inset 0 0 0 1px var(--__P__-border); }
${t("outline")} { background: var(--__P__-muted); box-shadow: inset 0 0 0 1px color-mix(in srgb, var(--__P__-foreground) 22%, transparent); }
${n("outline")} { background: var(--__P__-muted); box-shadow: inset 0 0 0 1px color-mix(in srgb, var(--__P__-foreground) 22%, transparent); }

${e.box("underline")} { height: auto; padding: 0; gap: 4px; border-radius: 0; background: transparent; box-shadow: inset 0 -1px 0 var(--__P__-border); }
${e.box("underline")} ${e.item} { min-height: 36px; padding: 0 10px; border-radius: 0; }
${t("underline")} { background: transparent; color: var(--__P__-foreground); box-shadow: inset 0 -2px 0 var(--__P__-primary); }
${n("underline")} {
  height: 2px;
  translate: var(--__P__-pill-x, 0px) calc(var(--__P__-pill-y, 0px) + var(--__P__-pill-h, 2px) - 2px);
  border-radius: 2px;
  background: var(--__P__-primary);
  box-shadow: 0 0 8px color-mix(in srgb, var(--__P__-primary) 60%, transparent);
}
`}const Gc=e=>String.raw`
@keyframes ${e} {
  0% { scale: 1 1; }
  35% { scale: var(--__P__-pill-sx) var(--__P__-pill-sy); }
  100% { scale: 1 1; }
}`,Ii=Re("switch-looks",325,String.raw`
:is(.__P__-ui-seg, .__P__-ui-tabs__list, .__P__-ui-nav__list) {
  --__P__-pill-sx: calc(1 + 0.1 * ${B.k});
  --__P__-pill-sy: calc(1 - 0.12 * ${B.k});
}
:is(.__P__-ui-seg--vertical, .__P__-ui-nav__list) {
  --__P__-pill-sx: calc(1 - 0.05 * ${B.k});
  --__P__-pill-sy: calc(1 + 0.12 * ${B.k});
}
:is(.__P__-ui-seg, .__P__-ui-tabs__list, .__P__-ui-nav__list)[data-pill-move="a"]::before { animation: __P__-ui-pill-squash-a ${B.slow} ${B.out}; }
:is(.__P__-ui-seg, .__P__-ui-tabs__list, .__P__-ui-nav__list)[data-pill-move="b"]::before { animation: __P__-ui-pill-squash-b ${B.slow} ${B.out}; }
${Gc("__P__-ui-pill-squash-a")}
${Gc("__P__-ui-pill-squash-b")}

.__P__-ui-seg--vertical { flex-direction: column; align-items: stretch; height: auto; }
.__P__-ui-seg--vertical .__P__-ui-seg__item { justify-content: flex-start; min-height: 30px; height: auto; flex: 0 0 auto; }

/* The chosen item's icon pops once when it is picked */
:is(.__P__-ui-seg__item[aria-checked="true"], .__P__-ui-tabs__trigger[aria-selected="true"]) > .__P__-ui-icon { animation: __P__-ui-look-pop ${B.dur} ${B.spring}; }
@keyframes __P__-ui-look-pop { 40% { scale: calc(1 + 0.22 * ${B.k}); } }
.__P__-ui-tabs__trigger { gap: 6px; }
.__P__-ui-tabs__trigger > .__P__-ui-icon { width: 16px; height: 16px; flex-shrink: 0; }
${Vc(rm)}
${Vc(om)}
`);function am(e){Ye(lg,zt,tm,Ii);const t=on(`${E}-ui-tabs`),n=m("div",{className:`${E}-ui-tabs__list`});n.setAttribute("role","tablist"),e.ariaLabel&&n.setAttribute("aria-label",e.ariaLabel);const r=m("div",{className:Xe(`${E}-ui-tabs`,e.variant&&e.variant!=="pill"&&`${E}-ui-tabs--${e.variant}`,e.className)},[n]),o=e.items.map((l,d)=>{const u=m("button",{type:"button",id:`${t}-tab-${d}`,className:`${E}-ui-tabs__trigger`,textContent:l.label,disabled:!!l.disabled});l.icon&&u.prepend(lt(l.icon));const c=m("div",{id:`${t}-panel-${d}`,className:`${E}-ui-tabs__panel`,tabIndex:0});return u.setAttribute("role","tab"),u.setAttribute("aria-controls",c.id),c.setAttribute("role","tabpanel"),c.setAttribute("aria-labelledby",u.id),n.append(u),r.append(c),{item:l,tab:u,panel:c,rendered:!1}}),a=(l,d=!1,u=!0)=>{for(const c of o){const h=c.item.value===l;c.tab.setAttribute("aria-selected",String(h)),c.tab.tabIndex=h?0:-1,c.tab.dataset.state=h?"active":"inactive",c.panel.hidden=!h,h&&!c.rendered&&(c.panel.append(...qo(c.item.content).filter(g=>!!g)),c.rendered=!0),h&&d&&c.tab.focus()}r.dataset.value=l,s(),u&&e.onChange?.(l)},s=Ni(n,()=>o.find(l=>l.item.value===r.dataset.value)?.tab,o.map(l=>l.tab));o.forEach(({item:l,tab:d})=>d.addEventListener("click",()=>a(l.value))),n.addEventListener("keydown",l=>{const d=o.filter(g=>!g.item.disabled),u=d.findIndex(g=>g.tab===l.target);if(u<0)return;const c={ArrowRight:(u+1)%d.length,ArrowLeft:(u-1+d.length)%d.length,Home:0,End:d.length-1};if(!(l.key in c))return;l.preventDefault();const h=d[c[l.key]??0];h&&a(h.item.value,!0)});const i=e.value??e.items.find(l=>!l.disabled)?.value;return i!==void 0&&a(i,!1,!1),r}const im=Re("dialog-motion",225,He({".__P__-ui-overlay":{animation:`__P__-ui-m-fade-in ${B.dur} ${B.out}`},'.__P__-ui-overlay[data-state="closed"]':{animation:`__P__-ui-m-fade-out ${B.fast} ${B.in} forwards`},".__P__-ui-dialog":{"--__P__-m-dy":"12px",animation:`__P__-ui-m-pop-in ${B.slow} ${B.spring}`},'.__P__-ui-dialog[data-state="closed"]':{animation:`__P__-ui-m-pop-out ${B.fast} ${B.in} forwards`,pointerEvents:"none"}}));function sm(e,t,n){const r=on(`${E}-ui-dialog`);e.setAttribute("role","dialog"),e.setAttribute("aria-modal","true"),e.setAttribute("aria-labelledby",`${r}-title`);const o=t.description?m("p",{id:`${r}-desc`,className:`${E}-ui-dialog__description`,textContent:t.description}):null;o&&e.setAttribute("aria-describedby",o.id);const a=m("div",{className:`${E}-ui-dialog__body`},t.content?qo(t.content):[]),s=m("div",{className:`${E}-ui-dialog__footer`},t.footer??[]);t.footer||(s.hidden=!0);const i=t.showClose===!1?null:m("button",{type:"button",className:`${E}-ui-dialog__close`,onClick:n},[lt("x")]);return i?.setAttribute("aria-label",Vt("close")),e.append(m("div",{className:`${E}-ui-dialog__header`},[m("h2",{id:`${r}-title`,className:`${E}-ui-dialog__title`,textContent:t.title}),o]),a,s,...i?[i]:[]),{body:a,footer:s}}function hr(e){Ye(cg,zt,im);const t=m("div",{className:Xe(`${E}-ui-dialog`,`${E}-ui-dialog--${e.size??"md"}`,e.className)}),n=Bg(t),r=$g(t,n.options(e)),{body:o,footer:a}=sm(t,e,r.close);return{...r,open:n.open(r.open),element:t,body:o,footer:a}}const lm=Re("tooltip-motion",255,He({...Fg(".__P__-ui-tooltip",4),".__P__-ui-tooltip":{animation:`__P__-ui-m-pop-in ${B.dur} ${B.spring}`},'.__P__-ui-tooltip[data-state="closed"]':{animation:`__P__-ui-m-fade-out ${B.fast} ${B.in} forwards`},".__P__-ui-tooltip[data-morph]":{overflow:"hidden",animation:`__P__-ui-m-text-swap ${B.dur} ${B.out}`},"@keyframes __P__-ui-m-text-swap":{from:{color:"transparent"}}})),Yc=new WeakMap,Xc=new WeakMap;function cm(e,t){if(e.textContent===t)return;const n=e.isConnected?Jr(e):"off",r=n==="off"?null:e.getBoundingClientRect();if(e.textContent=t,!e.isConnected||(Xc.get(e)?.(),!r))return;const o=e.getBoundingClientRect();if(typeof e.animate=="function"&&(r.width!==o.width||r.height!==o.height)){const a=s=>({left:`${s.left}px`,top:`${s.top}px`,width:`${s.width}px`,height:`${s.height}px`});e.animate([a(r),a(o)],{duration:240,easing:n==="full"?"cubic-bezier(0.34, 1.56, 0.64, 1)":"cubic-bezier(0.22, 1, 0.36, 1)"})}e.removeAttribute("data-morph"),e.offsetWidth,e.setAttribute("data-morph","")}function vt(e,t){Ye(dg,zt,lm);const n=Yc.get(e);if(n)return cm(n,t.text),e;const r=m("div",{id:on(`${E}-ui-tooltip`),className:Xe(`${E}-ui-tooltip`,t.className),textContent:t.text});r.setAttribute("role","tooltip"),Yc.set(e,r);let o=0,a;const s=()=>{const{x:c,y:h,side:g}=Lg(e,r,{side:"top",offset:6,...t});Object.assign(r.style,{left:`${c}px`,top:`${h}px`}),r.dataset.side=g};Xc.set(r,s);const i=()=>{if(clearTimeout(o),!a)return;a.disconnect(),a=void 0,Bc(r,()=>r.remove()),r.removeAttribute("data-morph");const c=e.getAttribute("aria-describedby")?.split(/\s+/).filter(h=>h&&h!==r.id);c?.length?e.setAttribute("aria-describedby",c.join(" ")):e.removeAttribute("aria-describedby"),document.removeEventListener("keydown",l,!0)},l=c=>{c.key==="Escape"&&i()},d=()=>{if(a||!e.isConnected||!r.textContent||!e.getClientRects().length)return;Qo(r)&&r.remove(),Yr(r),s(),e.setAttribute("aria-describedby",[e.getAttribute("aria-describedby"),r.id].filter(Boolean).join(" ")),a=new MutationObserver(()=>{(!e.isConnected||!r.isConnected)&&i()}),a.observe(document,{childList:!0,subtree:!0});const c=e.getRootNode();c!==document&&a.observe(c,{childList:!0,subtree:!0}),document.addEventListener("keydown",l,!0)},u=()=>{clearTimeout(o),o=window.setTimeout(d,t.delay??400)};return e.addEventListener("pointerenter",c=>c.pointerType==="mouse"&&u()),e.addEventListener("pointerleave",i),e.addEventListener("focusin",()=>e.matches(":focus-visible")&&d()),e.addEventListener("focusout",i),e.addEventListener("pointerdown",i),e}const fr="var(--__P__-toast-i, 0)",zi="var(--__P__-toast-dx, 0px)",dm=`translateX(${zi}) translateY(calc(${fr} * -10px)) scale(calc(1 - ${fr} * 0.05))`,um=`translateX(${zi}) translateY(calc(var(--__P__-toast-y, 0px) * -1))`,Jc=`translateX(calc(${zi} + var(--__P__-toast-out, 16px)))`,Zc=".__P__-ui-toaster:is(:hover, :focus-within)",pm=Re("toast-motion",265,He({".__P__-ui-toaster":{display:"grid",alignItems:"end",gap:0},".__P__-ui-toast":{gridArea:"1 / 1",zIndex:`calc(100 - ${fr})`,transformOrigin:"bottom center",transform:dm,opacity:`clamp(0, calc(3 - ${fr}), 1)`,touchAction:"pan-y",animation:`__P__-ui-m-toast-in ${B.slow} ${B.spring}`,transition:`transform ${B.slow} ${B.spring}, opacity ${B.dur} ${B.out}`},".__P__-ui-toast::after":{content:'""',position:"absolute",left:0,right:0,top:"100%",height:"8px"},[`${Zc} .__P__-ui-toast:not([data-state="closed"])`]:{transform:um,opacity:1},'.__P__-ui-toaster .__P__-ui-toast[data-state="closed"]':{opacity:0,transform:`${Jc} translateY(calc(${fr} * -10px)) scale(calc(0.95 - ${fr} * 0.05))`,transition:`transform ${B.dur} ${B.in}, opacity ${B.fast} ${B.in}`},[`${Zc} .__P__-ui-toast[data-state="closed"]`]:{transform:`${Jc} translateY(calc(var(--__P__-toast-y, 0px) * -1)) scale(0.95)`},".__P__-ui-toaster .__P__-ui-toast[data-swiping]":{transition:"none",animation:"none"},"@keyframes __P__-ui-m-toast-in":{from:{opacity:0,transform:`translateY(calc(100% * ${B.k})) scale(calc(1 - 0.1 * ${B.k}))`}}})),hm=4,fm={success:"check",destructive:"circle-x",warning:"triangle-alert",loading:"loader-circle"};let gr=null;function gm(){return gr?.isConnected?gr:(gr=m("ol",{className:`${E}-ui-toaster`}),gr.setAttribute("aria-label",Vt("notifications")),gr.setAttribute(`data-${E}-dismiss-ignore`,""),Yr(gr))}function mm(e,t){const n=m("a",{href:e.href,target:"_blank",rel:"noopener noreferrer",className:`${E}-ui-btn ${E}-ui-btn--outline ${E}-ui-btn--size-sm`,textContent:e.label});return n.addEventListener("click",t),n}const xm=8;function Ri(e){let t=0,n=0;for(const r of Array.from(e.children))r.dataset.state!=="closed"&&(r.style.setProperty(`--${E}-toast-i`,String(n++)),r.style.setProperty(`--${E}-toast-y`,`${t}px`),t+=r.offsetHeight+xm)}function _m(e,t){const n=`--${E}-toast-dx`;let r=0,o=0,a=0,s=null;e.addEventListener("pointerdown",l=>{l.pointerType==="mouse"||e.dataset.state==="closed"||l.target.closest("button, a")||(s=l.pointerId,r=l.clientX,o=l.timeStamp,a=0)}),e.addEventListener("pointermove",l=>{l.pointerId===s&&(a=l.clientX-r,!("swiping"in e.dataset)&&Math.abs(a)>6&&(e.dataset.swiping="",e.setPointerCapture?.(l.pointerId)),"swiping"in e.dataset&&e.style.setProperty(n,`${a}px`))});const i=l=>{if(l.pointerId!==s||(s=null,!("swiping"in e.dataset)))return;delete e.dataset.swiping;const d=Math.abs(a)/Math.max(1,l.timeStamp-o);l.type==="pointerup"&&(Math.abs(a)>80||Math.abs(a)>24&&d>.5)?(e.style.setProperty(`--${E}-toast-out`,a>0?"110%":"-110%"),t()):e.style.setProperty(n,"0px")};e.addEventListener("pointerup",i),e.addEventListener("pointercancel",i)}function we(e){Ye(ac,ug,zt,pm);const t=gm(),n=m("li",{className:`${E}-ui-toast`});let r={...e},o=0,a=0,s=0;const i=()=>{clearTimeout(o),n.isConnected&&(n.dataset.state="closed",Ri(t),setTimeout(()=>n.remove(),Jr(n)==="off"?150:240))},l=u=>{clearTimeout(o),a=u,s=Date.now(),u>0&&(o=window.setTimeout(i,u))},d=()=>{const u=r.variant??"default";n.className=Xe(`${E}-ui-toast`,`${E}-ui-toast--${u}`,r.className),n.setAttribute("role",u==="destructive"?"alert":"status"),n.setAttribute("aria-live",u==="destructive"?"assertive":"polite");const c=fm[u],h=m("button",{type:"button",className:`${E}-ui-toast__close`,onClick:i},[lt("x")]);h.setAttribute("aria-label",Vt("dismiss")),n.replaceChildren(...[c?lt(c,Xe(`${E}-ui-toast__icon`,u==="loading"&&`${E}-ui-spin`)):null,m("div",{className:`${E}-ui-toast__text`},[m("div",{className:`${E}-ui-toast__title`,textContent:r.title}),r.description?m("div",{className:`${E}-ui-toast__description`,textContent:r.description}):null]),r.action?m("button",{type:"button",className:`${E}-ui-btn ${E}-ui-btn--outline ${E}-ui-btn--size-sm`,textContent:r.action.label,onClick:()=>{r.action.onClick(),i()}}):null,r.link?mm(r.link,i):null,h].filter(_=>!!_));const g=u==="loading"?0:u==="destructive"?6e3:4e3;l(r.duration??g)};return n.addEventListener("mouseenter",()=>{a&&(clearTimeout(o),a=Math.max(0,a-(Date.now()-s)))}),n.addEventListener("mouseleave",()=>a&&l(a)),_m(n,i),d(),t.prepend(n),Array.from(t.children).slice(hm).forEach(u=>u.remove()),Ri(t),{element:n,dismiss:i,update:u=>{r={...r,...u},d(),Ri(t)}}}const fn=".__P__-ui-progress.__P__-ui-progress--circle",bm=Re("progress-circle",277,String.raw`
${fn} { display: inline-block; flex: none; width: var(--__P__-ui-ring-size, 40px); height: var(--__P__-ui-ring-size, 40px); overflow: visible; border-radius: 0; background: none; vertical-align: middle; }
${fn} .__P__-ui-progress__ring { display: block; width: 100%; height: 100%; overflow: visible; rotate: -90deg; }
${fn} :is(.__P__-ui-progress__track, .__P__-ui-progress__arc, .__P__-ui-progress__wave) { fill: none; stroke-width: 4px; }
${fn} .__P__-ui-progress__track { stroke: color-mix(in srgb, var(--__P__-primary) 20%, transparent); }
${fn} .__P__-ui-progress__arc { stroke: var(--__P__-primary); stroke-linecap: round; stroke-dasharray: var(--__P__-ui-arc, 0 100); transition: stroke-dasharray ${B.slow} ${B.out}, opacity ${B.fast} ${B.out}; }
${fn}[aria-valuenow="0"] .__P__-ui-progress__arc { opacity: 0; }
${fn} .__P__-ui-progress__wave { display: none; }
${fn}[data-state="indeterminate"] .__P__-ui-progress__ring { animation: __P__-ui-ring-spin 1.4s linear infinite; }
${fn}[data-state="indeterminate"] .__P__-ui-progress__arc { transition: none; animation: __P__-ui-ring-dash 1.4s ease-in-out infinite; }
@keyframes __P__-ui-ring-spin { from { rotate: -90deg; } to { rotate: 270deg; } }
@keyframes __P__-ui-ring-dash {
  0% { stroke-dasharray: 1 100; stroke-dashoffset: 0; }
  50% { stroke-dasharray: 65 100; stroke-dashoffset: -12; }
  100% { stroke-dasharray: 1 100; stroke-dashoffset: -99; }
}
`),vm=Re("progress-motion",275,He({".__P__-ui-progress__indicator":{transition:`transform ${B.slow} ${B.out}`}})),ta=20,Qc=8/(2*Math.PI*ta)*100;function ym(){const e=Math.round(2*Math.PI*ta/15),t=[];for(let n=0;n<=360;n+=2){const r=n*Math.PI/180,o=ta+1.6*Math.sin(e*r);t.push(`${(24+o*Math.cos(r)).toFixed(2)} ${(24+o*Math.sin(r)).toFixed(2)}`)}return`M${t.join("L")}`}function wm(){const e=t=>st("circle",{class:`${E}-ui-progress__${t}`,cx:24,cy:24,r:ta,pathLength:100});return st("svg",{class:`${E}-ui-progress__ring`,viewBox:"0 0 48 48","aria-hidden":"true",focusable:"false"},[e("track"),st("path",{class:`${E}-ui-progress__wave`,d:ym(),pathLength:100}),e("arc")])}function km(e={}){const t=e.shape==="circle";Ye(pg,zt,vm),t&&Ye(bm);const n=m("div",{className:Xe(`${E}-ui-progress`,t&&`${E}-ui-progress--circle`,e.className)},[t?wm():m("div",{className:`${E}-ui-progress__indicator`})]);return n.setAttribute("role","progressbar"),n.setAttribute("aria-valuemin","0"),n.setAttribute("aria-valuemax",String(e.max??100)),e.ariaLabel&&n.setAttribute("aria-label",e.ariaLabel),t&&e.size&&n.style.setProperty(`--${E}-ui-ring-size`,`${e.size}px`),mr(n,e.value??null),n}function mr(e,t){const n=Number(e.getAttribute("aria-valuemax"))||100,r=e.firstElementChild,o=e.classList.contains(`${E}-ui-progress--circle`);if(t===null){e.removeAttribute("aria-valuenow"),e.dataset.state="indeterminate",delete e.dataset.edge,r&&!o&&(r.style.transform="");return}const a=Math.max(0,Math.min(n,t));e.setAttribute("aria-valuenow",String(a)),e.dataset.state=a>=n?"complete":"loading";const s=a/n;if(s<=.1?e.dataset.edge="start":s>=.95?e.dataset.edge="end":delete e.dataset.edge,o){const i=s*100,l=Math.max(0,100-i-2*Qc);e.style.setProperty(`--${E}-ui-arc`,`${i.toFixed(2)} 100`),e.style.setProperty(`--${E}-ui-rest`,`${l.toFixed(2)} 100`),e.style.setProperty(`--${E}-ui-rest-offset`,`${(-(i+Qc)).toFixed(2)}`)}else r&&(r.style.transform=`translateX(-${100-s*100}%)`)}function Pm(e){return Ye(hg),m("div",{className:Xe(`${E}-ui-empty`,e.className)},[e.icon?m("div",{className:`${E}-ui-empty__icon`},[lt(e.icon)]):null,m("p",{className:`${E}-ui-empty__title`,textContent:e.title}),e.description?m("p",{className:`${E}-ui-empty__description`,textContent:e.description}):null,e.action?m("div",{className:`${E}-ui-empty__action`},[e.action]):null])}const Sm=Re("set-row",410,String.raw`
.__P__-ui-set { display: grid; grid-template-columns: 1fr auto; gap: 4px 16px; align-items: center; padding: 10px 2px; border-bottom: 1px solid var(--__P__-border); }
.__P__-ui-set:last-child { border-bottom: 0; }
.__P__-ui-set--stack { grid-template-columns: 1fr; }
.__P__-ui-set__label { font-size: 13px; font-weight: 500; }
.__P__-ui-set__badge { margin-left: 8px; font-size: 10px; font-weight: 600; text-transform: uppercase; letter-spacing: .05em; color: var(--__P__-warning); }
.__P__-ui-set__hint { grid-column: 1 / -1; font-size: 12px; color: var(--__P__-muted-foreground); line-height: 1.45; }
.__P__-ui-set__control { display: flex; align-items: center; gap: 6px; justify-content: flex-end; min-width: 0; }
.__P__-ui-set--stack .__P__-ui-set__control { justify-content: stretch; }
.__P__-ui-set--stack .__P__-ui-set__control > * { flex: 1 1 auto; }
.__P__-ui-set__control input[type="number"] { width: 96px; }
.__P__-ui-set__control .__P__-ui-select { min-width: 150px; }
.__P__-ui-set__unit { font-size: 12px; color: var(--__P__-muted-foreground); }
.__P__-ui-set__example { grid-column: 1 / -1; font-size: 12px; line-height: 1.45; color: var(--__P__-foreground); opacity: .78; padding: 6px 8px;
  border-radius: var(--__P__-radius); background: var(--__P__-muted); font-variant-numeric: tabular-nums; overflow-wrap: anywhere; }
.__P__-ui-set__example[hidden] { display: none; }
`),Cm=Re("swatches",420,String.raw`
.__P__-ui-sw { display: block; width: 100%; height: 100%; }
.__P__-ui-sw-dot { display: block; width: 18px; height: 18px; border-radius: 999px; box-shadow: 0 0 0 2px rgba(255,255,255,.18), 0 1px 3px rgba(0,0,0,.3); }
.__P__-ui-sw-dot--none { background: transparent; border: 1.5px dashed var(--__P__-muted-foreground); box-shadow: none; }
.__P__-ui-sw-text { font-size: 18px; line-height: 1; color: var(--__P__-muted-foreground); }
.__P__-ui-sw-corner { display: block; width: 26px; height: 26px; background: var(--__P__-primary); opacity: .85; }
.__P__-ui-sw-backdrop { display: grid; place-items: center; color: var(--__P__-t-text); }
.__P__-ui-sw-backdrop .__P__-ui-icon { width: 18px; height: 18px; opacity: .7; }
.__P__-ui-sw-font { font-size: 17px; line-height: 1; color: var(--__P__-foreground); }
`);function be(e){Ye(Sm);const t=m("div",{className:`${E}-ui-set__example`});t.setAttribute("aria-live","polite");const n=m("div",{className:Xe(`${E}-ui-set`,e.stacked&&`${E}-ui-set--stack`,e.className)},[m("div",{className:`${E}-ui-set__label`},[_t(e.label),e.badge?m("span",{className:`${E}-ui-set__badge`,textContent:_t(e.badge)}):null]),m("div",{className:`${E}-ui-set__control`},[e.control,e.unit?m("span",{className:`${E}-ui-set__unit`,textContent:_t(e.unit)}):null]),e.hint?m("div",{className:`${E}-ui-set__hint`,textContent:_t(e.hint)}):null,t]);return Em(n,e.example??null),n}function Em(e,t){const n=e.querySelector(`:scope > .${E}-ui-set__example`);if(!n)return;const r=_t(t);n.textContent=r,n.hidden=!r}function Tm(e){Ye(Cm);const t=m("span",{className:`${E}-ui-sw`});return t.style.background=`linear-gradient(90deg, ${e.bg} 0 42%, ${e.surface} 42% 76%, ${e.accent} 76%)`,t}const na={min:.05,max:20};function xr(e,t,n=!1){if(e.width<=0||e.height<=0||t.width<=0||t.height<=0)return 1;const r=Math.min(t.width/e.width,t.height/e.height);return n?r:Math.min(r,1)}function _r(e,t,n){return{zoom:n,x:(t.width-e.width*n)/2,y:(t.height-e.height*n)/2}}const ed=(e,t=na)=>Math.min(t.max,Math.max(t.min,e));function Gn(e,t,n,r,o=na){const a=ed(t,o),s=a/e.zoom;return{zoom:a,x:n-(n-e.x)*s,y:r-(r-e.y)*s}}function Lm(e,t,n,r,o=na){const a=ed(e.view.zoom*(t/(e.distance||1)),o),s=Gn(e.view,a,e.midX,e.midY,{min:a,max:a});return{zoom:a,x:s.x+(n-e.midX),y:s.y+(r-e.midY)}}const Rn=(e,t)=>e<=t*1.01,$m=(e,t,n)=>({x:(t-e.x)/e.zoom,y:(n-e.y)/e.zoom}),Mm=(e,t,n)=>({x:e.x+t*e.zoom,y:e.y+n*e.zoom}),Yn=e=>1-(1-e)**3;function Am(e,t=1.1){const n=e-1;return 1+(t+1)*n**3+t*n**2}const Xn=(e,t,n)=>e+(t-e)*n;function ra(e,t,n){if(n===0)return{...e};if(n===1)return{...t};if(Math.abs(t.zoom-e.zoom)<=1e-9*Math.max(e.zoom,t.zoom)||e.zoom<=0||t.zoom<=0)return{zoom:Xn(e.zoom,t.zoom,n),x:Xn(e.x,t.x,n),y:Xn(e.y,t.y,n)};const r=e.zoom*(t.zoom/e.zoom)**n,o=(e.x-t.x)/(t.zoom-e.zoom),a=(e.y-t.y)/(t.zoom-e.zoom),s=e.x+o*e.zoom,i=e.y+a*e.zoom;return{zoom:r,x:s-o*r,y:i-a*r}}function Nm(e,t,n=80){const r=e.filter(i=>i.t>=t-n&&i.t<=t),o=r[0],a=r[r.length-1];if(!o||!a||a.t-o.t<1)return{x:0,y:0};const s=a.t-o.t;return{x:(a.x-o.x)/s,y:(a.y-o.y)/s}}function Di(e,t,n){const r=t.width-e.width*n,o=t.height-e.height*n;return{minX:Math.min(0,r),maxX:Math.max(0,r),minY:Math.min(0,o),maxY:Math.max(0,o)}}function Im(e,t,n,r,o,a=325){const s=Di(r,o,e.zoom),i=Math.exp(-n/a),l=(g,_,f,b)=>{let v=g+_*a*(1-i),w=_*i;return _>0&&v>b?(v=Math.max(g,b),w=0):_<0&&v<f&&(v=Math.min(g,f),w=0),[v,w]},[d,u]=l(e.x,t.x,s.minX,s.maxX),[c,h]=l(e.y,t.y,s.minY,s.maxY);return{view:{zoom:e.zoom,x:d,y:c},velocity:{x:u,y:h}}}function Oi(e,t,n=.55){if(!e||t<=0)return 0;const r=e<0?-1:1,o=Math.abs(e);return r*(1-1/(o*n/t+1))*t}function br(e,t,n){const r=Di(t,n,e.zoom);return{zoom:e.zoom,x:Math.min(r.maxX,Math.max(r.minX,e.x)),y:Math.min(r.maxY,Math.max(r.minY,e.y))}}function zm(e,t,n){const r=Di(t,n,e.zoom),o=(a,s,i,l)=>a>i?i+Oi(a-i,l):a<s?s+Oi(a-s,l):a;return{zoom:e.zoom,x:o(e.x,r.minX,r.maxX,n.width),y:o(e.y,r.minY,r.maxY,n.height)}}function Rm(e,t,n){return e>n&&n>0?n*(e/n)**.35:e<t&&t>0?t*(e/t)**.5:e}function Dm(e,t=0,n=!1){if(!e)return 1;const r=t===1?e*40:t===2?e*800:e;return n?Math.exp(-Math.max(-50,Math.min(50,r))/100):Math.abs(r)>=50?r>0?.85:1.15:1.15**(-r/50)}const oa=e=>(Math.round(e)%4+4)%4,eo=(e,t)=>oa(t)%2?{width:e.height,height:e.width}:{width:e.width,height:e.height};function Om(e,t,n,r){switch(oa(t)){case 1:return{x:e.height-r,y:n};case 2:return{x:e.width-n,y:e.height-r};case 3:return{x:r,y:e.width-n};default:return{x:n,y:r}}}function Bm(e,t,n,r){switch(oa(t)){case 1:return{x:r,y:e.height-n};case 2:return{x:e.width-n,y:e.height-r};case 3:return{x:e.width-r,y:n};default:return{x:n,y:r}}}const aa=`opacity ${B.dur} ${B.out}, transform ${B.slow} ${B.spring}, background-color 0.15s, color 0.15s, border-color 0.15s`,to=e=>`translateY(calc(${e}px * ${B.k}))`,ia=e=>`translate(calc(${e}px * ${B.k}), -50%)`,Hm=Re("zoom-canvas",460,He({".__P__-ui-zoom":{position:"relative",overflow:"hidden",touchAction:"none",userSelect:"none",WebkitUserSelect:"none",WebkitTouchCallout:"none",cursor:"grab"},".__P__-ui-zoom--grabbing":{cursor:"grabbing"},".__P__-ui-zoom__canvas":{position:"absolute",top:0,left:0,display:"block",transition:`opacity ${B.dur} linear`}})),Fm=Re("lightbox",465,He({".__P__-ui-lightbox":{position:"fixed",inset:0,zIndex:Gr.overlay,color:"var(--__P__-foreground)",opacity:0,visibility:"hidden",transition:`opacity ${B.dur} ${B.out}, visibility ${B.dur}`,outline:"none"},".__P__-ui-lightbox__backdrop":{position:"absolute",inset:0,background:"var(--__P__-overlay)",transition:`opacity ${B.dur} ${B.out}`},".__P__-ui-lightbox--open":{opacity:1,visibility:"visible"},".__P__-ui-lightbox--hero":{opacity:1,visibility:"visible"},".__P__-ui-lightbox--hero .__P__-ui-lightbox__backdrop":{opacity:0},".__P__-ui-lightbox:not(.__P__-ui-lightbox--open)":{pointerEvents:"none"},".__P__-ui-lightbox [hidden]":{display:"none !important"},".__P__-ui-lightbox__stage":{position:"absolute",inset:0},".__P__-ui-lightbox--loading:not(.__P__-ui-lightbox--preview) .__P__-ui-zoom__canvas":{opacity:.5},".__P__-ui-lightbox--loading .__P__-ui-lightbox__stage::after":{content:'""',position:"absolute",top:"50%",left:"50%",width:"28px",height:"28px",margin:"-14px 0 0 -14px",borderRadius:"50%",border:"3px solid var(--__P__-secondary)",borderTopColor:"var(--__P__-foreground)",pointerEvents:"none",animation:`__P__-ui-lightbox-spin 0.8s linear infinite, __P__-ui-m-fade-in ${B.dur} ${B.out}`},"@keyframes __P__-ui-lightbox-spin":{to:{transform:"rotate(360deg)"}},".__P__-ui-lightbox--dragging .__P__-ui-lightbox__backdrop":{transition:"none"},".__P__-ui-lightbox__error":{position:"absolute",top:"50%",left:"50%",zIndex:1,display:"flex",flexDirection:"column",alignItems:"center",gap:"12px",boxSizing:"border-box",maxWidth:"min(320px, calc(100vw - 32px))",padding:"20px 24px",border:"1px solid var(--__P__-border)",borderRadius:"var(--__P__-radius)",background:"var(--__P__-popover)",color:"var(--__P__-popover-foreground)",boxShadow:"var(--__P__-shadow)",transform:"translate(-50%, -50%)",textAlign:"center",font:"500 14px/20px var(--__P__-font, inherit)",animation:`__P__-ui-m-pop-in ${B.dur} ${B.spring}`},".__P__-ui-lightbox__error > svg.__P__-ui-icon":{width:"40px",height:"40px",opacity:.6},".__P__-ui-lightbox__actions":{position:"absolute",top:"max(16px, env(safe-area-inset-top))",right:"max(16px, env(safe-area-inset-right))",zIndex:2,display:"flex",flexWrap:"wrap",justifyContent:"flex-end",gap:"8px",opacity:0,transform:to(-10),transition:aa},'.__P__-ui-lightbox__actions [data-state="on"]':{background:"var(--__P__-primary)",color:"var(--__P__-primary-foreground)"},".__P__-ui-lightbox__nav":{position:"absolute",top:"50%",zIndex:2,width:"44px",height:"72px",transform:"translateY(-50%)",opacity:0,transition:aa},".__P__-ui-lightbox__nav svg.__P__-ui-icon":{width:"24px",height:"24px"},".__P__-ui-lightbox__nav--prev":{left:"max(16px, env(safe-area-inset-left))",transform:ia(-12)},".__P__-ui-lightbox__nav--next":{right:"max(16px, env(safe-area-inset-right))",transform:ia(12)},".__P__-ui-lightbox__counter":{position:"absolute",top:"max(16px, env(safe-area-inset-top))",left:"max(16px, env(safe-area-inset-left))",zIndex:2,padding:"4px 10px",borderRadius:"999px",background:"var(--__P__-secondary)",color:"var(--__P__-secondary-foreground)",font:"500 12px/20px var(--__P__-font, inherit)",fontVariantNumeric:"tabular-nums",pointerEvents:"none",opacity:0,transform:to(-10),transition:aa},".__P__-ui-lightbox__bottom":{position:"absolute",left:0,right:0,bottom:0,zIndex:2,display:"flex",flexDirection:"column",alignItems:"center",gap:"10px",padding:"0 max(16px, env(safe-area-inset-right)) max(16px, env(safe-area-inset-bottom)) max(16px, env(safe-area-inset-left))",pointerEvents:"none",opacity:0,transform:to(10),transition:aa},".__P__-ui-lightbox__caption":{maxWidth:"min(720px, 100%)",maxHeight:"30vh",overflow:"auto",padding:"6px 12px",borderRadius:"var(--__P__-radius, 8px)",background:"var(--__P__-secondary)",color:"var(--__P__-secondary-foreground)",font:"400 13px/19px var(--__P__-font, inherit)",textAlign:"center",pointerEvents:"auto"},".__P__-ui-lightbox__thumbs":{display:"flex",gap:"6px",maxWidth:"100%",overflowX:"auto",padding:"4px",scrollbarWidth:"none",pointerEvents:"auto"},".__P__-ui-lightbox__thumb":{flex:"0 0 auto",width:"56px",height:"56px",padding:0,border:0,borderRadius:"6px",overflow:"hidden",background:"var(--__P__-secondary)",cursor:"pointer",opacity:.55,transition:`opacity ${B.fast} ${B.out}, transform ${B.dur} ${B.spring}, box-shadow ${B.fast}`},".__P__-ui-lightbox__thumb > img":{display:"block",width:"100%",height:"100%",objectFit:"cover"},".__P__-ui-lightbox__thumb:hover":{opacity:.85},".__P__-ui-lightbox__thumb:active":{transform:`scale(calc(1 - 0.08 * ${B.k}))`},".__P__-ui-lightbox__thumb:focus-visible":{outline:"2px solid var(--__P__-ring, currentColor)",outlineOffset:"2px"},'.__P__-ui-lightbox__thumb[aria-current="true"]':{opacity:1,boxShadow:"0 0 0 2px var(--__P__-foreground)",transform:`translateY(calc(-2px * ${B.k}))`},".__P__-ui-lightbox__progress":{position:"absolute",top:0,left:0,right:0,zIndex:2,height:"3px",background:"var(--__P__-primary)",transform:"scaleX(0)",transformOrigin:"left",pointerEvents:"none"},".__P__-ui-lightbox__progress--a":{animation:"__P__-ui-lightbox-fill-a var(--__P__-lightbox-slide, 4s) linear forwards"},".__P__-ui-lightbox__progress--b":{animation:"__P__-ui-lightbox-fill-b var(--__P__-lightbox-slide, 4s) linear forwards"},"@keyframes __P__-ui-lightbox-fill-a":{to:{transform:"scaleX(1)"}},"@keyframes __P__-ui-lightbox-fill-b":{to:{transform:"scaleX(1)"}},".__P__-ui-lightbox__status":{position:"absolute",width:"1px",height:"1px",overflow:"hidden",clipPath:"inset(50%)",whiteSpace:"nowrap"},".__P__-ui-lightbox--open .__P__-ui-lightbox__actions, .__P__-ui-lightbox--open .__P__-ui-lightbox__counter, .__P__-ui-lightbox--open .__P__-ui-lightbox__bottom":{opacity:1,transform:"none",transitionDelay:"0.06s"},".__P__-ui-lightbox--open .__P__-ui-lightbox__nav":{opacity:1,transform:"translateY(-50%)",transitionDelay:"0.06s"},[[":is(.__P__-ui-lightbox--idle, .__P__-ui-lightbox--dragging) .__P__-ui-lightbox__actions",":is(.__P__-ui-lightbox--idle, .__P__-ui-lightbox--dragging) .__P__-ui-lightbox__counter"].map(e=>`.__P__-ui-lightbox--open${e}`).join(", ")]:{opacity:0,transform:to(-10),pointerEvents:"none",transitionDelay:"0s"},".__P__-ui-lightbox--open:is(.__P__-ui-lightbox--idle, .__P__-ui-lightbox--dragging) .__P__-ui-lightbox__bottom":{opacity:0,transform:to(10),transitionDelay:"0s"},".__P__-ui-lightbox--open:is(.__P__-ui-lightbox--idle, .__P__-ui-lightbox--dragging) .__P__-ui-lightbox__bottom > *":{pointerEvents:"none"},".__P__-ui-lightbox--open:is(.__P__-ui-lightbox--idle, .__P__-ui-lightbox--dragging) .__P__-ui-lightbox__nav":{opacity:0,pointerEvents:"none",transitionDelay:"0s"},".__P__-ui-lightbox--open:is(.__P__-ui-lightbox--idle, .__P__-ui-lightbox--dragging) .__P__-ui-lightbox__nav--prev":{transform:ia(-12)},".__P__-ui-lightbox--open:is(.__P__-ui-lightbox--idle, .__P__-ui-lightbox--dragging) .__P__-ui-lightbox__nav--next":{transform:ia(12)},".__P__-ui-lightbox__counter--tick-a":{animation:`__P__-ui-lightbox-tick-a 0.28s ${B.spring}`},".__P__-ui-lightbox__counter--tick-b":{animation:`__P__-ui-lightbox-tick-b 0.28s ${B.spring}`},"@keyframes __P__-ui-lightbox-tick-a":{from:{opacity:.4,transform:`translateY(calc(4px * ${B.k})) scale(calc(1 - 0.1 * ${B.k}))`},to:{opacity:1,transform:"none"}},"@keyframes __P__-ui-lightbox-tick-b":{from:{opacity:.4,transform:`translateY(calc(4px * ${B.k})) scale(calc(1 - 0.1 * ${B.k}))`},to:{opacity:1,transform:"none"}},".__P__-ui-lightbox__layer":{position:"absolute",inset:0,zIndex:3,pointerEvents:"none"},".__P__-ui-lightbox__layer > *":{pointerEvents:"auto"},".__P__-ui-lightbox--static, .__P__-ui-lightbox--static :is(.__P__-ui-lightbox__backdrop, .__P__-ui-zoom__canvas, .__P__-ui-lightbox__actions, .__P__-ui-lightbox__nav, .__P__-ui-lightbox__counter, .__P__-ui-lightbox__bottom, .__P__-ui-lightbox__error, .__P__-ui-lightbox__thumb)":{transition:"none",animation:"none"},"@media (prefers-reduced-motion: reduce)":{".__P__-ui-lightbox, :is(.__P__-ui-lightbox__backdrop, .__P__-ui-zoom__canvas, .__P__-ui-lightbox__actions, .__P__-ui-lightbox__nav, .__P__-ui-lightbox__counter, .__P__-ui-lightbox__bottom, .__P__-ui-lightbox__error, .__P__-ui-lightbox__thumb)":{transition:"none",animation:"none"}}}));function vr(e,t,n){const r=performance.now();let o=!0,a=0;const s=()=>{if(!o)return;const i=e>0?Math.min(1,(performance.now()-r)/e):1;if(t(i),!!o){if(i>=1){o=!1,n?.();return}a=requestAnimationFrame(s)}};return a=requestAnimationFrame(s),{cancel(){o=!1,cancelAnimationFrame(a)}}}function Um(e,t){let n=performance.now(),r=!0,o=0;const a=()=>{if(!r)return;const s=performance.now(),i=Math.min(64,Math.max(0,s-n));n=s;const l=e(i);if(r){if(!l){r=!1,t?.();return}o=requestAnimationFrame(a)}};return o=requestAnimationFrame(a),{cancel(){r=!1,cancelAnimationFrame(o)}}}const sa=260,qm=120,jm=280,Wm=300,Km=220,Vm=300,Gm=340,Ym=200,Xm=280,Jm=320,td=24,Zm=.1,Bi=5,nd=6,la=32,rd=300,Hi=e=>{if("naturalWidth"in e)return{width:e.naturalWidth,height:e.naturalHeight};if("videoWidth"in e)return{width:e.videoWidth,height:e.videoHeight};const{width:t,height:n}=e;return typeof t=="number"&&typeof n=="number"?{width:t,height:n}:{width:t.baseVal.value,height:n.baseVal.value}},gn=e=>!("naturalWidth"in e)||e.complete&&e.naturalWidth>0,Fi=(e,t)=>Math.abs(e.zoom-t.zoom)<1e-9&&Math.abs(e.x-t.x)<.01&&Math.abs(e.y-t.y)<.01,od=(e,t)=>{const n=Math.max(t.width/(e.width||1),t.height/(e.height||1));return{zoom:n,x:t.x+(t.width-e.width*n)/2,y:t.y+(t.height-e.height*n)/2}},ad=(e,t,n)=>({x:Xn(e.x,t.x,n),y:Xn(e.y,t.y,n),width:Xn(e.width,t.width,n),height:Xn(e.height,t.height,n)}),Ui=e=>Math.min(1,Math.max(0,e));function Qm(e={}){Ye(Hm);const t=e.limits??na,n=e.ignore??`button, a, input, select, textarea, [contenteditable], [data-${E}-viewer-ignore]`,r=m("canvas",{className:`${E}-ui-zoom__canvas`}),o=m("div",{className:Xe(`${E}-ui-zoom`,e.className)},[r]),a=r.getContext("2d");let s=null,i=null,l=null,d=0,u={width:0,height:0},c={zoom:1,x:0,y:0},h=null,g=0,_,f="mouse",b=!1;const v=new Map;let w=0,k=0,x=-1/0;const S=Array.from({length:la},()=>({x:0,y:0,t:-1/0}));let P=0,C=0,$=0,I=0,A=null,O=null,W=null,G=null,de=1,X=null,Z=0,ne=!1,V=null,T=null,H=null,oe;const y=()=>e.animate===!1?"off":Jr(o),q=()=>y()!=="off",z=(D,U=1.1)=>D>=1?1:y()==="subtle"?Yn(D):Am(D,U),R=()=>l?eo(l,d):{width:0,height:0},Q=()=>l?xr(R(),u,e.upscale):1,se=()=>_r(R(),u,Q()),L=()=>({x:0,y:0,width:u.width,height:u.height}),N=()=>i&&gn(i)?i:s;function Y(D,U,J){J===1?D.translate(U.height,0):J===2?D.translate(U.width,U.height):J===3&&D.translate(0,U.width),J&&D.rotate(J*Math.PI/2)}function te(D,U,J,pe,me,$e){if(!a)return;if(a.save(),a.scale(r.width/(u.width||r.width||1),r.height/(u.height||r.height||1)),$e&&X&&(a.beginPath(),a.rect(X.x,X.y,X.width,X.height),a.clip()),a.globalAlpha=Ui(me),$e&&Z){const M=eo(U,J),j=pe.x+M.width*pe.zoom/2,ae=pe.y+M.height*pe.zoom/2;a.translate(j,ae),a.rotate(Z),a.translate(-j,-ae)}a.translate(pe.x,pe.y),a.scale(pe.zoom,pe.zoom),Y(a,U,J),a.imageSmoothingQuality="high";const je=r.width/(u.width||r.width||1),Ne=$e&&D===s&&H&&H.of===s&&pe.zoom*je<=H.scale*1.05?H.bitmap:D;a.drawImage(Ne,0,0,U.width,U.height),$e&&e.afterDraw?.(a,pe),a.restore()}function re(){const D=T;if(!D||!l||O==="transition"||ne||!Rn(c.zoom,Q()))return;const U=c.x-_r(R(),u,c.zoom).x;if(Math.abs(U)<.5)return;const J=U<0?D.next:D.prev;if(!J||!gn(J))return;const pe=Hi(J),me=_r(pe,u,xr(pe,u,e.upscale)),$e=U+(U<0?1:-1)*(u.width+td);te(J,pe,0,{...me,x:me.x+$e},1,!1)}function ue(){C&&(cancelAnimationFrame(C),C=0),a&&(a.setTransform(1,0,0,1,0,0),a.clearRect(0,0,r.width,r.height),G&&gn(G.source)&&G.alpha>0&&te(G.source,G.size,G.turn,G.view,G.alpha,!1),re(),!(!s||!l||!gn(s))&&te(N(),l,d,c,de,!0))}function Ae(){e.onViewChange?.(c),$!==I&&(I=$,e.onDismissDrag?.($))}function ke(D){c=D,ue(),Ae()}function ze(D){c=D,C||(C=requestAnimationFrame(()=>{C=0,ue(),Ae()}))}function De(){if(!A&&!G&&de===1&&!X&&!Z)return;const D=O==="transition";A?.cancel(),A=null,O=null,W=null;const U=!!G||de!==1||!!X||!!Z;G=null,de=1,X=null,Z=0,D&&V?rn():U&&ue()}function rt(){A=null,O=null,W=null}function Qe(D,U,J=z,pe="view"){if(De(),!q()||Fi(c,D)){ke(D);return}const me=c;O=pe,A=vr(U,$e=>ke(ra(me,D,$e>=1?1:J($e))),rt)}function xt(D){if(De(),!l)return;let U=D;const J=Math.hypot(U.x,U.y);J>Bi&&(U={x:U.x/J*Bi,y:U.y/J*Bi}),O="fling",A=Um(pe=>{if(!l)return!1;const me=Im(c,U,pe,R(),u);return U=me.velocity,ke(me.view),Math.hypot(U.x,U.y)>.01},rt)}function it(D={}){if(!l)return;const U=se();D.animate===!1?(De(),ke(U)):Qe(U,sa)}function le(){clearTimeout(oe),!(e.mipmap===!1||typeof createImageBitmap!="function")&&(oe=setTimeout(F,120))}function he(){H?.bitmap.close(),H=null}function F(){const D=s;if(b||!D||!l||!("naturalWidth"in D)||!gn(D)||!u.width)return;const U=window.devicePixelRatio||1,J=Math.max(xr(l,u),xr(eo(l,1),u))*U;if(J>.6){he();return}if(H&&H.of===D&&Math.abs(H.scale-J)/J<.25)return;const pe=Math.max(1,Math.round(l.width*J)),me=Math.max(1,Math.round(l.height*J));createImageBitmap(D,{resizeWidth:pe,resizeHeight:me,resizeQuality:"high"}).then($e=>{if(b||s!==D){$e.close();return}he(),H={bitmap:$e,of:D,scale:pe/(l?.width||pe)},!A&&!h&&ue()},()=>{})}function ie(){const D=o.clientWidth||u.width,U=o.clientHeight||u.height;if(!D||!U)return;const J=!!l&&Rn(c.zoom,Q())&&c.zoom>=Q()*.99,pe=window.devicePixelRatio||1,me=D!==u.width||U!==u.height;fe(),u={width:D,height:U},r.width=Math.round(D*pe),r.height=Math.round(U*pe),r.style.width=`${D}px`,r.style.height=`${U}px`,J&&O!=="exit"&&O!=="transition"&&!h?it({animate:!1}):ue(),me&&s&&le()}function fe(){const D=r.getBoundingClientRect();w=D.left,k=D.top}const ve=D=>(fe(),{x:D.left-w,y:D.top-k,width:D.width,height:D.height}),Pe=D=>{const U=D;return!!U&&U!==r&&!!U.closest?.(n)},Ce=(D,U)=>{const J=R();return D>=c.x&&U>=c.y&&D<=c.x+J.width*c.zoom&&U<=c.y+J.height*c.zoom};function Ie(D,U,J){const pe=S[P];pe.x=D,pe.y=U,pe.t=J,P=(P+1)%la}function qe(D,U){for(const J of S)J.t=-1/0;Ie(D,U,performance.now())}function Ee(){const D=[];for(let U=0;U<la;U++){const J=S[(P+U)%la];J.t>-1/0&&D.push(J)}return Nm(D,performance.now())}function Je(){if(!l)return!1;const D=Q();let U=c.zoom<=D*1.01?se():c;const J=Math.min(t.max,Math.max(Math.min(D,t.max),U.zoom));if(J!==U.zoom){const pe=u.width/2,me=u.height/2;U=Gn(U,J,pe,me,{min:J,max:J})}return U=br(U,R(),u),Fi(c,U)?!1:(Qe(U,jm,Yn),!0)}const Fe=D=>{if(!l||ne)return;D.preventDefault();const U=performance.now();U-x>300&&fe(),x=U;const J=D.clientX-w,pe=D.clientY-k,me=D.ctrlKey;if(e.wheel==="pan"&&!me){De();const Ne=D.deltaMode===1?40:D.deltaMode===2?u.height:1;ze(br({zoom:c.zoom,x:c.x-D.deltaX*Ne,y:c.y-D.deltaY*Ne},R(),u));return}const $e=Dm(D.deltaY,D.deltaMode,me);if($e===1)return;if(!me&&($e===.85||$e===1.15)&&q()){const Ne=O==="wheel"&&W?W:c,M=br(Gn(Ne,Ne.zoom*$e,J,pe,t),R(),u);Qe(M,qm,Yn,"wheel"),O==="wheel"&&(W=M);return}De(),ze(br(Gn(c,c.zoom*$e,J,pe,t),R(),u))},Ge=D=>{if(f=D.pointerType,!l||ne||D.pointerType==="mouse"&&D.button!==0||Pe(D.target))return;D.preventDefault(),De();try{o.setPointerCapture(D.pointerId)}catch{}v.size||fe();const U={x:D.clientX-w,y:D.clientY-k};if(v.set(D.pointerId,U),v.size===1){const J=Rn(c.zoom,Q());h={startX:U.x,startY:U.y,startView:c,startTime:Date.now(),moved:!1,pinched:!1,pinch:null,mode:J?"swipe":"pan",fromFit:J},qe(U.x,U.y),o.classList.add(`${E}-ui-zoom--grabbing`)}else if(v.size===2&&h){const[J,pe]=[...v.values()];h.pinch={view:c,distance:Math.hypot(J.x-pe.x,J.y-pe.y)||1,midX:(J.x+pe.x)/2,midY:(J.y+pe.y)/2},h.moved=!0,h.pinched=!0,h.mode="pan",$=0}},K=D=>{const U=v.get(D.pointerId),J=h;if(!U||!J)return;if(D.preventDefault(),U.x=D.clientX-w,U.y=D.clientY-k,J.pinch&&v.size>=2){let je=null,Ne=null;for(const Le of v.values())je?Ne||(Ne=Le):je=Le;if(!je||!Ne)return;const M=Math.hypot(je.x-Ne.x,je.y-Ne.y)||1,j=J.pinch.view.zoom*(M/J.pinch.distance),ae=Q(),Te=Rm(j,Math.min(ae,t.max),t.max);ze(Lm(J.pinch,M,(je.x+Ne.x)/2,(je.y+Ne.y)/2,{min:Te,max:Te}));return}Ie(U.x,U.y,performance.now());const pe=U.x-J.startX,me=U.y-J.startY;if(!J.moved){if(Math.abs(pe)<=nd&&Math.abs(me)<=nd)return;J.moved=!0,clearTimeout(_),J.mode==="swipe"&&e.onDismiss&&Math.abs(me)>Math.abs(pe)&&(J.mode="dismiss")}const $e=J.startView;if(J.mode==="pan")ze(zm({zoom:$e.zoom,x:$e.x+pe,y:$e.y+me},R(),u));else if(J.mode==="swipe"){const je=pe<0?T?.hasNext:T?.hasPrev,Ne=!!e.onSwipe&&je!==!1;ze({zoom:$e.zoom,x:$e.x+(Ne?pe:Oi(pe,u.width||1)),y:$e.y})}else $=Ui(Math.abs(me)/((u.height||1)/2)),ze({zoom:$e.zoom,x:$e.x,y:$e.y+me})},ee=D=>{const U=v.get(D.pointerId);if(!U)return;v.delete(D.pointerId);const J=h;if(!J)return;if(v.size===1&&J.pinch){const[Le]=[...v.values()];h={...J,pinch:null,startX:Le.x,startY:Le.y,startView:c,mode:"pan"},qe(Le.x,Le.y);return}if(v.size>0)return;h=null,o.classList.remove(`${E}-ui-zoom--grabbing`),C&&(ue(),Ae());const pe=D.type==="pointerup",me=Q();if(J.pinched){if(pe&&J.fromFit&&c.zoom<me*.7&&e.onDismiss?.())return;Je();return}if(!J.moved){pe&&_e(U.x,U.y,D.pointerType),!A&&Math.abs(c.zoom-me)<=me*.01&&!Fi(c,se())&&it();return}const $e=pe?Ee():{x:0,y:0};if(J.mode==="pan"){if(Je())return;pe&&q()&&Math.hypot($e.x,$e.y)>Zm&&xt($e);return}if(J.mode==="dismiss"){const Le=U.y-J.startY,Ue=Math.abs(Le)>(u.height||0)*.15||Math.abs(Le)>120,ht=Math.abs($e.y)>.5&&Math.sign($e.y)===Math.sign(Le)&&Math.abs(Le)>20;if(pe&&(Ue||ht)&&e.onDismiss?.())return;$=0,Ae(),it();return}const je=U.x-J.startX,Ne=Math.abs(je)>60&&Date.now()-J.startTime<600,M=Math.abs(je)>(u.width||0)*.3,j=Math.abs($e.x)>.35&&Math.abs(je)>20,ae=Math.abs($e.x)>.2&&Math.sign($e.x)!==Math.sign(je);pe&&(Ne||M||j)&&!ae&&e.onSwipe?.(je<0?1:-1)||it()};function _e(D,U,J){const pe=Ce(D,U);if(J==="mouse"){e.onTap?.(D,U,pe,J);return}const me=Date.now();if(clearTimeout(_),me-g<rd){g=0,ye(D,U);return}g=me,e.onTap&&(_=setTimeout(()=>{g=0,e.onTap?.(D,U,pe,J)},rd))}function ye(D,U){const J=Q();c.zoom>J*1.05?it():Qe(br(Gn(c,J*(e.doubleTapZoom??2.5),D,U,t),R(),u),sa)}const xe=D=>{!l||ne||f!=="mouse"||Pe(D.target)||(fe(),ye(D.clientX-w,D.clientY-k))};function Be(D){rt(),G=null,de=1,X=null,Z=0,D(),V&&rn()}function dt(D,U,J){if(l){if(J.type==="slide"&&D){const pe=J.direction,me=u.width+td,$e=xr(eo(D.size,D.turn),u,e.upscale),je=Rn(D.view.zoom,$e)?D.view.x-_r(eo(D.size,D.turn),u,D.view.zoom).x:0,Ne=-pe*me-je,M=je+pe*me,j=Wm*Math.min(1,Math.max(.45,Math.abs(Ne)/me)),ae=D.view;G=D,ke({...U,x:U.x+M}),O="transition",A=vr(j,Te=>{const Le=Ne*z(Te,.7);G&&(G.view={...ae,x:ae.x+Le}),ke({...U,x:U.x+M+Le})},()=>Be(()=>ke(U)));return}if(J.type==="appear"){const pe=J.from?ve(J.from):null,me=!!pe&&pe.width>0&&pe.height>0,$e=y()==="subtle"?.97:.92,je=me?od(R(),pe):_r(R(),u,U.zoom*$e),Ne=L();de=me?1:0,X=me?pe:null,ke(je),O="transition",A=vr(me?Gm:Vm,M=>{const j=z(M,me?.6:1.1);me||(de=Yn(M)),X&&pe&&(X=ad(pe,Ne,Ui(j))),ke(ra(je,U,j))},()=>Be(()=>ke(U)));return}G=D,de=0,ke(U),O="transition",A=vr(Km,pe=>{const me=Yn(pe);de=me,G&&(G.alpha=1-me),ue()},()=>Be(ue))}}function rn(){const D=V;if(V=null,!D||!l||!s)return;const U=R(),J=Rn(c.zoom,Q())&&c.zoom>=Q()*.99,pe=gn(s)?{source:s,size:l,turn:d,view:{...c},alpha:1}:null;s=D.source,l=D.size,he(),le();const me=R();if(!(Math.abs(U.width/(U.height||1)-me.width/(me.height||1))<=.02*(me.width/(me.height||1)))){pe&&q()&&!h?dt(pe,se(),{type:"fade"}):ke(se());return}const je=U.width/(me.width||1),Ne=M=>({zoom:M.zoom*je,x:M.x,y:M.y});if(c=Ne(c),h){h.startView=Ne(h.startView),h.pinch&&(h.pinch={...h.pinch,view:Ne(h.pinch.view)}),ue();return}J?Qe(se(),sa,Yn):ue()}o.addEventListener("wheel",Fe,{passive:!1}),o.addEventListener("pointerdown",Ge),o.addEventListener("pointermove",K),o.addEventListener("pointerup",ee),o.addEventListener("pointercancel",ee),o.addEventListener("lostpointercapture",ee),o.addEventListener("dblclick",xe);let un=null;return typeof ResizeObserver=="function"?(un=new ResizeObserver(()=>ie()),un.observe(o)):window.addEventListener("resize",ie),{element:o,canvas:r,setSource(D,U={}){if(U.upgrade&&D&&s&&l&&!U.keepView){if(V={source:D,size:U.size??Hi(D)},O==="transition"||O==="exit")return;A&&(A.cancel(),rt()),rn();return}V=null;const J=N(),pe=J&&l&&gn(J)?{source:J,size:l,turn:d,view:{...c},alpha:1}:null;if(De(),s=D,i=null,he(),l=D?U.size??Hi(D):null,U.keepView||(d=0),$=0,u.width||ie(),D&&le(),!D||!l||U.keepView){ue();return}const me=se();U.transition&&q()&&gn(D)&&!ne?dt(pe,me,U.transition):ke(me)},setDisplay(D){i=D,ue()},setNeighbours(D){T=D,!A&&l&&Rn(c.zoom,Q())&&Math.abs(c.x-_r(R(),u,c.zoom).x)>=.5&&ue()},contentSize:()=>l?{...l}:null,getView:()=>({...c}),setView:D=>{De(),ke({...D})},fitZoom:Q,fit:it,zoomTo(D,U=u.width/2,J=u.height/2,pe={}){const me=Gn(c,D,U,J,t);pe.animate===!1?(De(),ke(me)):Qe(me,sa)},rotate(D,U={}){const J=Math.round(D);if(!l||ne||!J)return;De();const pe=Rn(c.zoom,Q()),me=R(),$e=c.x+me.width*c.zoom/2,je=c.y+me.height*c.zoom/2;d=oa(d+J);const Ne=R(),M={zoom:c.zoom,x:$e-Ne.width*c.zoom/2,y:je-Ne.height*c.zoom/2},j=pe?se():br(M,Ne,u);if(U.animate===!1||!q()){ke(j);return}const ae=-J*(Math.PI/2);Z=ae,ke(M),O="view",A=vr(Jm,Te=>{const Le=z(Te,.8);Z=ae*(1-Le),ke(ra(M,j,Le))},()=>{rt(),Z=0,ke(j)})},turn:()=>d,atFit:()=>Rn(c.zoom,Q()),animating:()=>!!A,stopAnimation:De,animateOut(D){if(De(),ne=!0,v.clear(),h=null,clearTimeout(_),C&&ue(),!q()||!s||!l||!gn(s))return 0;const U=D?ve(D):null,J=!!U&&U.width>0&&U.height>0&&d===0,pe=c,me=y()==="subtle"?.97:.92,$e=J?od(R(),U):Gn(c,c.zoom*me,u.width/2,u.height/2,{min:0,max:1/0}),je=L(),Ne=J?Xm:Ym;return O="exit",A=vr(Ne,M=>{const j=Yn(M);J?X=ad(je,U,j):de=1-j,ke(ra(pe,$e,j))},rt),Ne},toContent:(D,U)=>{const J=$m(c,D,U);return l?Bm(l,d,J.x,J.y):J},toView:(D,U)=>{const J=l?Om(l,d,D,U):{x:D,y:U};return Mm(c,J.x,J.y)},resize:ie,redraw:ue,destroy(){b=!0,A?.cancel(),A=null,O=null,C&&cancelAnimationFrame(C),C=0,clearTimeout(_),clearTimeout(oe),he(),V=null,T=null,un?.disconnect(),window.removeEventListener("resize",ie),o.removeEventListener("wheel",Fe),o.removeEventListener("pointerdown",Ge),o.removeEventListener("pointermove",K),o.removeEventListener("pointerup",ee),o.removeEventListener("pointercancel",ee),o.removeEventListener("lostpointercapture",ee),o.removeEventListener("dblclick",xe),v.clear()}}}const tt=e=>["path",{d:e}],ex={"zoom-in":[["circle",{cx:11,cy:11,r:8}],tt("m21 21-4.3-4.3"),tt("M11 8v6"),tt("M8 11h6")],"zoom-out":[["circle",{cx:11,cy:11,r:8}],tt("m21 21-4.3-4.3"),tt("M8 11h6")],"rotate-cw":[tt("M21 12a9 9 0 1 1-9-9c2.52 0 4.93 1 6.74 2.74L21 8"),tt("M21 3v5h-5")],"rotate-ccw":[tt("M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8"),tt("M3 3v5h5")],maximize:[tt("M8 3H5a2 2 0 0 0-2 2v3"),tt("M21 8V5a2 2 0 0 0-2-2h-3"),tt("M3 16v3a2 2 0 0 0 2 2h3"),tt("M16 21h3a2 2 0 0 0 2-2v-3")],minimize:[tt("M8 3v3a2 2 0 0 1-2 2H3"),tt("M21 8h-3a2 2 0 0 1-2-2V3"),tt("M3 16h3a2 2 0 0 1 2 2v3"),tt("M16 21v-3a2 2 0 0 1 2-2h3")],play:[["polygon",{points:"6 3 20 12 6 21 6 3",fill:"currentColor"}]],pause:[["rect",{x:14,y:4,width:4,height:16,rx:1,fill:"currentColor"}],["rect",{x:6,y:4,width:4,height:16,rx:1,fill:"currentColor"}]],"image-off":[tt("M2 2l20 20"),tt("M10.41 10.41a2 2 0 1 1-2.83-2.83"),tt("M13.5 13.5 6 21"),tt("M18 12l3 3"),tt("M3.59 3.59A1.99 1.99 0 0 0 3 5v14a2 2 0 0 0 2 2h14c.55 0 1.052-.22 1.41-.59"),tt("M21 15V5a2 2 0 0 0-2-2H9")]};function ca(e,t){const n=[`${E}-ui-icon`,t].filter(Boolean).join(" "),r=dr().icons?.(e,n);if(r){for(const a of n.split(" "))r.classList.add(a);return r}const o=st("svg",{class:n,xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor","stroke-width":2,"stroke-linecap":"round","stroke-linejoin":"round","aria-hidden":"true"});for(const[a,s]of ex[e]??[])o.appendChild(st(a,s));return o}function ct(e,t){e.dataset.state=t?"on":"off",e.setAttribute("aria-pressed",String(t))}function tx(e){const t=e.composedPath()[0];return ur(t)?t.closest('textarea, select, [contenteditable=""], [contenteditable="true"]')?!0:t.tagName==="INPUT"&&t.type!=="button"&&t.type!=="checkbox":!1}const nx={zoomIn:"Zoom in",zoomOut:"Zoom out",rotate:"Rotate",fullscreen:"Fullscreen",slideshow:"Slideshow",retry:"Try again",thumbnails:"Thumbnails",position:(e,t)=>`${e} / ${t}`},rx=400,ox=150,ax=2500,ix=200,yr=1.5,id=e=>{e.stopPropagation(),e.stopImmediatePropagation()},qi=e=>!!e&&e.complete&&e.naturalWidth>0;function wr(e,t=!1){e&&(e.onload=e.onerror=null,t||e.removeAttribute("src"))}function sd(e){let t=e.items,n=0,r=null,o=null,a=null,s=null,i=null,l=null,d=null,u=null,c=null,h=null,g=null,_=null,f=[],b=null,v=null,w=!1,k=!1,x=[];const S=new Map;let P=null,C=!1,$=null,I=null,A=null,O=0,W=0,G=!1,de=!1,X,Z,ne,V=null,T=-1/0,H=!1,oe=!1,y=!1,q=!1,z=!1,R=!1,Q=!1;const se=()=>({...nx,failed:Vt("imageFailed"),...e.labels}),L=M=>_t(se()[M]),N=new Set(e.controls??[]),Y=()=>e.animate!==!1&&e.view?.animate!==!1&&Jr(r)!=="off",te=()=>e.autoHide??(e.animate!==!1&&e.view?.animate!==!1),re=()=>Math.max(0,Math.floor(e.preload??1)),ue=M=>{const j=t.length;return j?e.loop===!1?Math.min(j-1,Math.max(0,M)):(M%j+j)%j:0},Ae=M=>t.length>1&&(e.loop!==!1||n+M>=0&&n+M<t.length),ke=(M,j)=>{const ae=Math.abs(M-j);return e.loop===!1?ae:Math.min(ae,t.length-ae)};function ze(){const M=t[n];return!A||!M?null:(typeof A=="function"?A(n,M):n===O?A:null)??null}function De(){let M=ze();if(!M)return null;if(typeof M.getBoundingClientRect=="function"){if(!M.isConnected)return null;M=M.getBoundingClientRect()}const j=M;return j.width>0&&j.height>0&&j.left+j.width>0&&j.top+j.height>0&&j.left<window.innerWidth&&j.top<window.innerHeight?{left:j.left,top:j.top,width:j.width,height:j.height}:null}function rt(M){const j=S.get(M);if(j)return j;const ae=t[M],Te=new Image,Le={index:M,img:Te,state:"loading",usedFallback:!1,thumb:null};return S.set(M,Le),Te.decoding="async",Te.onload=()=>{if(S.get(M)!==Le)return;const Ue=()=>{S.get(M)!==Le||Le.state!=="loading"||(Le.state="ready",k&&M===n?Pe(Le):F())};typeof Te.decode=="function"?Te.decode().then(Ue,Ue):Ue()},Te.onerror=()=>{if(S.get(M)===Le){if(ae.fallback&&!Le.usedFallback&&Te.src!==ae.fallback){Le.usedFallback=!0,Te.src=ae.fallback;return}Le.state="error",k&&M===n&&Ce(Le)}},Te.src=ae.src,Le}function Qe(M){const j=t[M];if(!A||!j)return null;const ae=typeof A=="function"?A(M,j):M===O?A:null;if(!ur(ae))return null;const Te=Jl(ae,"img")?ae:ae.querySelector("img");return qi(Te)?Te:null}function xt(M){const j=Qe(M.index);if(j)return j;const ae=t[M.index]?.thumb;if(!ae)return null;if(!M.thumb){const Te=new Image;Te.decoding="async",M.thumb=Te,Te.onload=()=>{S.get(M.index)===M&&(k&&M.index===n&&M.state==="loading"&&!P?ve(M,Te):F())},Te.onerror=()=>{},Te.src=ae}return qi(M.thumb)?M.thumb:null}function it(M=$){for(let j=1;j<=re();j++)for(const ae of[1,-1])Ae(ae*j)&&xt(rt(ue(n+ae*j)));for(const[j,ae]of S)ke(j,n)>re()+1&&ae!==M&&(wr(ae.img),wr(ae.thumb),S.delete(j))}function le(){for(const M of S.values()){const j=M===P||M===$;wr(M.img,j&&!C),wr(M.thumb,j)}S.clear(),P=null,$=null}function he(M){if(!Ae(M))return null;const j=S.get(ue(n+M));return j?j.state==="ready"?j.img:qi(j.thumb)?j.thumb:null:null}function F(){!k||!b||b.setNeighbours({prev:he(-1),next:he(1),hasPrev:Ae(-1),hasNext:Ae(1)})}function ie(){const M=I;if(I=null,G)return G=!1,{type:"appear",from:performance.now()-W<rx?De():null};if(M===1||M===-1)return{type:"slide",direction:M};if(M===0)return{type:"fade"}}function fe(){clearTimeout(X),r?.classList.remove(`${E}-ui-lightbox--loading`)}function ve(M,j){if(!b||!r)return;const ae=t[M.index];let Te={width:j.naturalWidth,height:j.naturalHeight};if(ae?.width&&ae.height)Te={width:ae.width,height:ae.height};else{const Ue=window.devicePixelRatio||1,Kn=!!b.canvas.style.width?Math.max(1,xr(Te,{width:b.canvas.width/Ue,height:b.canvas.height/Ue},!0)):1;Te={width:Te.width*Kn,height:Te.height*Kn}}P=M,C=!0,r.classList.add(`${E}-ui-lightbox--preview`);const Le=ie();b.setSource(j,Le?{size:Te,transition:Le}:{size:Te})}function Pe(M){if(!b||!r)return;const j=t[M.index];if(w=!0,fe(),r.classList.remove(`${E}-ui-lightbox--preview`),P===M&&C)b.setSource(M.img,{upgrade:!0});else{const ae=ie();b.setSource(M.img,ae?{transition:ae}:{})}P=M,C=!1,e.onLoad?.(M.img,j,Ne),it(),F(),xe()}function Ce(M){if(!b||!r||!u)return;const j=t[M.index];fe(),w=!1,P=null,C=!1,I=null,G=!1,b.setSource(null),r.classList.remove(`${E}-ui-lightbox--preview`),r.classList.add(`${E}-ui-lightbox--error`),u.hidden=!1;const ae=u.firstElementChild?.nextElementSibling;ae&&(ae.textContent=L("failed")),e.onError?.(j,Ne),it(),F(),z&&xe()}function Ie(){if(!i)return;const M=`${n+1} / ${t.length}`;i.textContent&&i.textContent!==M&&Y()&&(y=!y,i.classList.remove(`${E}-ui-lightbox__counter--tick-a`,`${E}-ui-lightbox__counter--tick-b`),i.classList.add(`${E}-ui-lightbox__counter--tick-${y?"a":"b"}`)),i.textContent=M}function qe(M){const j=se().position(n+1,t.length),ae=M.alt??(M.caption?_t(M.caption):"");if(b?.canvas.setAttribute("aria-label",ae?`${ae} (${j})`:j),d&&(d.textContent=ae?`${j}: ${ae}`:j),l){const Te=e.caption?e.caption(M,Ne):M.caption?_t(M.caption):null;l.replaceChildren(...Te==null||Te===!1?[]:[Te]),l.hidden=!l.firstChild}if(c){for(const Le of c.children)Le.removeAttribute("aria-current");const Te=c.children[n];if(Te){Te.setAttribute("aria-current","true");const Le=c;requestAnimationFrame(()=>{!k||Le!==c||typeof Le.scrollTo!="function"||Le.scrollTo({left:Te.offsetLeft-(Le.clientWidth-Te.offsetWidth)/2,behavior:Y()?"smooth":"auto"})})}}}function Ee(M=null){const j=t[n];if(!j||!r||!b)return;Ie();for(const Ue of f)Ue.hidden=t.length<2;i&&(i.hidden=t.length<2),r.classList.remove(`${E}-ui-lightbox--error`),u&&(u.hidden=!0),clearTimeout(ne),e.onChange?.(n,j,Ne),qe(j),I=M;const ae=rt(n);v=ae.img,w=!1,P&&P!==ae&&($=P),P=null,C=!1;const Te=de;if(de=!1,fe(),ae.state==="ready"){Pe(ae);return}if(ae.state==="error"){Ce(ae);return}const Le=xt(ae);Le&&ve(ae,Le),Y()?X=setTimeout(()=>{ae.img!==v||w||!k||(r?.classList.add(`${E}-ui-lightbox--loading`),Te&&!P&&b?.fit())},ox):r.classList.add(`${E}-ui-lightbox--loading`),F()}function Je(M,j){if(!k||!t.length)return;const ae=ue(M);if(ae===n&&v)return;const Te=n;n=ae,Ee(j??(ae>Te?1:-1))}const Fe=M=>Ae(M)?(Je(n+M,M),!0):!1;function Ge(M){!r||H===M||(H=M,r.classList.toggle(`${E}-ui-lightbox--idle`,M))}function K(M){if(!r)return;if(M&&M.type!=="keydown"){if(M.pointerType==="touch")return;V=M.target}const j=performance.now();!H&&j-T<ix||(T=j,oe=!1,Ge(!1),clearTimeout(Z),te()&&k&&(Z=setTimeout(ee,ax)))}function ee(){if(!k||!r||!b||b.atFit())return;const M=fi();if(M&&M!==r&&!b.element.contains(M))return;const j=V;j&&(a?.contains(j)||s?.contains(j)||i?.contains(j)||c?.contains(j)||f.some(ae=>ae.contains(j)))||Ge(!0)}function _e(M,j){if(k){if(j==="mouse"){!M&&e.closeOnBackdrop!==!1&&!Q&&Ne.close();return}oe=!H,Ge(!H)}}function ye(M){!r||!o||(r.classList.toggle(`${E}-ui-lightbox--dragging`,M>0),M>0?o.style.setProperty("opacity",String(1-M*.85)):o.style.removeProperty("opacity"))}function xe(){if(clearTimeout(ne),!z||!k)return;const M=Math.max(500,e.slideshowInterval??4e3);h&&(h.style.setProperty(`--${E}-lightbox-slide`,`${M}ms`),q=!q,h.classList.remove(`${E}-ui-lightbox__progress--a`,`${E}-ui-lightbox__progress--b`),h.classList.add(`${E}-ui-lightbox__progress--${q?"a":"b"}`)),ne=setTimeout(()=>{Fe(1)||Be(!1)},M)}function Be(M){const j=M&&t.length>1&&k;j!==z&&(z=j,r?.classList.toggle(`${E}-ui-lightbox--playing`,j),g&&(ct(g,j),g.querySelector("svg")?.replaceWith(ca(j?"pause":"play"))),j?(w||r?.classList.contains(`${E}-ui-lightbox--error`))&&xe():(clearTimeout(ne),h?.classList.remove(`${E}-ui-lightbox__progress--a`,`${E}-ui-lightbox__progress--b`)))}const dt=()=>document.fullscreenElement??null,rn=()=>typeof document.documentElement.requestFullscreen=="function"&&document.fullscreenEnabled!==!1;function un(){if(!_)return;const M=!!dt();_.dataset.state!==(M?"on":"off")&&(ct(_,M),_.querySelector("svg")?.replaceWith(ca(M?"minimize":"maximize")))}function D(){if(!(!k||!rn())){if(dt()){R=!1,document.exitFullscreen?.().catch(()=>{});return}document.documentElement.requestFullscreen().then(()=>{R=!0},()=>{})}}function U(M){if(!b||!b.contentSize())return;const j=b.fitZoom(),ae=b.getView().zoom*M;M<1&&ae<=j*1.01?b.fit():b.zoomTo(ae)}function J(M){if(!k||M.key==="Escape")return;if(K(M),s&&M.composedPath().includes(s)||tx(M)||e.ownsKey?.(M)){id(M);return}const j=M.key;let ae=!0;j==="ArrowLeft"||j==="ArrowRight"?Fe(j==="ArrowLeft"?-1:1):M.ctrlKey||M.metaKey||M.altKey?ae=!1:j==="Home"||j==="End"?Je(j==="Home"?0:t.length-1):j==="+"||j==="="?U(yr):j==="-"||j==="_"?U(1/yr):j==="0"?b?.fit():j==="1"?b?.zoomTo(1):(j==="r"||j==="R")&&N.has("rotate")?b?.rotate(M.shiftKey?-1:1):(j==="f"||j==="F")&&N.has("fullscreen")?D():(j==="p"||j==="P")&&N.has("slideshow")?Be(!z):ae=!1,ae&&(M.preventDefault(),id(M))}function pe(M,j,ae,Te,Le=""){return vt(ce({icon:ca(M),variant:"secondary",size:"icon",ariaLabel:j,className:Xe(`${E}-ui-lightbox__control`,Le),onClick:Te}),{text:ae,side:"bottom"})}function me(){const M=[];return N.has("zoom")&&(M.push(pe("zoom-out",L("zoomOut"),`${L("zoomOut")} (−)`,()=>U(1/yr))),M.push(pe("zoom-in",L("zoomIn"),`${L("zoomIn")} (+)`,()=>U(yr)))),N.has("rotate")&&M.push(pe("rotate-cw",L("rotate"),`${L("rotate")} (R)`,()=>b?.rotate(1))),N.has("slideshow")&&(g=pe("play",L("slideshow"),`${L("slideshow")} (P)`,()=>Be(!z)),ct(g,!1),M.push(g)),N.has("fullscreen")&&rn()&&(_=pe("maximize",L("fullscreen"),`${L("fullscreen")} (F)`,D),ct(_,!1),M.push(_)),M}function $e(){c&&c.replaceChildren(...t.map((M,j)=>{const ae=m("button",{type:"button",className:`${E}-ui-lightbox__thumb`},[M.thumb?m("img",{src:M.thumb,alt:"",loading:"lazy",decoding:"async",draggable:!1}):null]);return ae.setAttribute("aria-label",se().position(j+1,t.length)),ae.addEventListener("click",()=>Je(j)),ae}))}function je(){Ye(zt,Fm);const M=e.closeOnSwipe!==!1;b=Qm({...e.view,animate:e.animate!==!1&&e.view?.animate!==!1,onSwipe:Ue=>{const ht=Fe(Ue);return ht&&(de=!0),ht},...M?{onDismiss:()=>(Ne.close(),!0),onDismissDrag:ye}:{},onTap:(Ue,ht,Kn,Pf)=>{e.view?.onTap?.(Ue,ht,Kn,Pf),_e(Kn,Pf)},onViewChange:Ue=>{H&&!oe&&b?.atFit()&&Ge(!1),e.view?.onViewChange?.(Ue)}}),b.element.classList.add(`${E}-ui-lightbox__stage`),b.canvas.setAttribute("role","img");const j=Ue=>{const ht=Vt(Ue<0?"previous":"next"),Kn=Ue<0?e.hints?.previous:e.hints?.next;return vt(ce({icon:Ue<0?"chevron-left":"chevron-right",variant:"secondary",size:"icon",ariaLabel:ht,className:`${E}-ui-lightbox__nav ${E}-ui-lightbox__nav--${Ue<0?"prev":"next"}`,onClick:()=>Fe(Ue)}),{text:Kn?_t(Kn):`${ht} (${Ue<0?"←":"→"})`,side:Ue<0?"right":"left"})},ae=vt(ce({icon:"x",variant:"secondary",size:"icon",ariaLabel:Vt("close"),className:`${E}-ui-lightbox__close`,onClick:()=>Ne.close()}),{text:e.hints?.close?_t(e.hints.close):`${Vt("close")} (Esc)`,side:"bottom"});o=m("div",{className:`${E}-ui-lightbox__backdrop`}),a=m("div",{className:`${E}-ui-lightbox__actions`}),s=m("div",{className:`${E}-ui-lightbox__layer`}),i=e.counter?m("div",{className:`${E}-ui-lightbox__counter`}):null,i?.setAttribute("aria-hidden","true"),d=m("div",{className:`${E}-ui-lightbox__status`}),d.setAttribute("aria-live","polite"),l=m("div",{className:`${E}-ui-lightbox__caption`,hidden:!0}),h=N.has("slideshow")?m("div",{className:`${E}-ui-lightbox__progress`}):null,u=m("div",{className:`${E}-ui-lightbox__error`,hidden:!0},[ca("image-off"),m("div",{textContent:L("failed")}),ce({label:L("retry"),variant:"secondary",size:"sm",className:`${E}-ui-lightbox__retry`,onClick:()=>Ne.retry()})]),u.setAttribute("role","alert"),c=e.thumbnails&&t.some(Ue=>Ue.thumb)?m("div",{className:`${E}-ui-lightbox__thumbs`}):null,c?.setAttribute("aria-label",L("thumbnails")),$e(),f=[j(-1),j(1)];const Te=m("div",{className:`${E}-ui-lightbox__bottom`},[l,c]);r=m("div",{className:Xe(`${E}-ui-lightbox`,!Y()&&`${E}-ui-lightbox--static`,e.className),tabIndex:-1},[o,b.element,u,h,i,...f,Te,a,s,d]),r.setAttribute("role","dialog"),r.setAttribute("aria-modal","true"),r.setAttribute("aria-label",e.label?_t(e.label):Vt("viewer")),a.append(...me(),...(e.actions?.(Ne)??[]).filter(Ue=>Ue!=null&&Ue!==!1),ae);const Le=e.layer?.(Ne);Le!=null&&Le!==!1&&s.append(Le)}const Ne={open(M,j={}){if(k||!t.length)return;k=!0,n=ue(M??e.index??0),v=null,A=j.from??null,O=n,W=performance.now(),G=!0,de=!1,H=!1,oe=!1,T=-1/0,r?.remove(),je();const ae=r;if(!ae||!b)return;Y()&&!!De()&&ae.classList.add(`${E}-ui-lightbox--hero`),Yr(ae),Xo(!0),b.resize(),window.addEventListener("keydown",J,!0);const Le=ht=>{K(ht),ht.type==="pointerdown"&&z&&b?.element.contains(ht.target)&&Be(!1)};for(const ht of["pointermove","pointerdown","wheel"])ae.addEventListener(ht,Le,{capture:!0,passive:!0});document.addEventListener("fullscreenchange",un);const Ue=()=>{Q=!!ae.querySelector('[aria-expanded="true"]')};document.addEventListener("pointerdown",Ue,!0),x.push(()=>{for(const ht of["pointermove","pointerdown","wheel"])ae.removeEventListener(ht,Le,{capture:!0})},()=>window.removeEventListener("keydown",J,!0),()=>document.removeEventListener("fullscreenchange",un),()=>document.removeEventListener("pointerdown",Ue,!0),Cc(ae,{initialFocus:ae}),Lc(ae,{outside:!1,onDismiss:()=>Ne.close()})),requestAnimationFrame(()=>{r!==ae||!k||(ae.classList.add(`${E}-ui-lightbox--open`),ae.classList.remove(`${E}-ui-lightbox--hero`))}),Ee(),e.onOpen?.(Ne)},close(){if(!k)return;Be(!1),k=!1,x.forEach(Ue=>Ue()),x=[],Xo(!1),clearTimeout(X),clearTimeout(Z),clearTimeout(ne),R&&dt()&&document.exitFullscreen?.().catch(()=>{}),R=!1;const M=r,j=b,ae=Y(),Te=ae&&j?.contentSize()?De():null;let Le=0;M&&(M.classList.remove(`${E}-ui-lightbox--open`,`${E}-ui-lightbox--idle`,`${E}-ui-lightbox--dragging`),o?.style.removeProperty("opacity"),Te&&M.classList.add(`${E}-ui-lightbox--hero`),Le=j?.animateOut(Te)??0),!ae||!M?(j?.destroy(),M?.remove()):setTimeout(()=>{j?.destroy(),M.remove()},Math.max(200,Le)+20),A=null,V=null,le(),v=null,w=!1,C=!1,e.onClose?.(Ne)},isOpen:()=>k,index:()=>n,item:()=>t[n],items:()=>t,go:M=>Je(M),prev:()=>void Fe(-1),next:()=>void Fe(1),setItems(M,j){if(t=M,!!k){if(!t.length){Ne.close();return}le(),$e(),n=ue(j??n),Ee(0)}},image:()=>v,loaded:()=>w,setDisplay:M=>b?.setDisplay(M),zoomIn:()=>U(yr),zoomOut:()=>U(1/yr),rotate:(M=1)=>b?.rotate(M),toggleFullscreen:D,play:()=>Be(!0),pause:()=>Be(!1),playing:()=>z,retry(){if(!k)return;const M=S.get(n);M&&(wr(M.img,M===P),wr(M.thumb,M===P),S.delete(n)),Ee(0)},view:()=>b,element:()=>r,toolbar:()=>a,layer:()=>s};return Ne}const sx=Re("segmented",320,He({...Ai(".__P__-ui-seg",'.__P__-ui-seg__item[aria-checked="true"]'),".__P__-ui-seg":{position:"relative",isolation:"isolate",display:"inline-flex",alignItems:"center",gap:"2px",maxWidth:"100%",height:"36px",padding:"4px",borderRadius:"var(--__P__-radius)",background:"var(--__P__-muted)",color:"var(--__P__-muted-foreground)"},".__P__-ui-seg--full":{display:"flex",width:"100%"},".__P__-ui-seg--sm":{height:"32px",padding:"3px"},".__P__-ui-seg__item":{display:"inline-flex",alignItems:"center",justifyContent:"center",gap:"6px",flex:"1 0 auto",height:"100%",padding:"0 12px",borderRadius:"calc(var(--__P__-radius) - 2px)",fontSize:"14px",fontWeight:500,whiteSpace:"nowrap",WebkitTapHighlightColor:"transparent",transition:`color 0.15s, background-color 0.15s, box-shadow 0.15s, transform ${B.dur} ${B.spring}`},".__P__-ui-seg--sm .__P__-ui-seg__item":{padding:"0 10px",fontSize:"13px"},'.__P__-ui-seg__item:hover, .__P__-ui-seg__item[aria-checked="true"]':{color:"var(--__P__-foreground)"},'.__P__-ui-seg__item[aria-checked="true"]':{background:"var(--__P__-background)",boxShadow:"0 1px 3px rgba(0,0,0,0.2)"},".__P__-ui-seg__item:active:not(:disabled)":{transform:`scale(calc(1 - 0.05 * ${B.k}))`},".__P__-ui-seg__item:disabled":{opacity:.5,pointerEvents:"none"}})),lx=new WeakMap;function Lt(e){Ye(zt,sx,Ii);const t=m("div",{className:Xe(`${E}-ui-seg`,e.size==="sm"&&`${E}-ui-seg--sm`,e.fullWidth&&`${E}-ui-seg--full`,e.variant&&e.variant!=="pill"&&`${E}-ui-seg--${e.variant}`,e.orientation==="vertical"&&`${E}-ui-seg--vertical`,e.className)});t.setAttribute("role","radiogroup"),e.ariaLabel&&t.setAttribute("aria-label",e.ariaLabel),e.orientation==="vertical"&&t.setAttribute("aria-orientation","vertical"),e.key&&(t.dataset.key=e.key);const n=e.options.map(i=>{const l=typeof i=="string"?{value:i,label:i}:i,d=l.label===void 0?"":_t(l.label),u=m("button",{type:"button",className:`${E}-ui-seg__item`,disabled:!!(l.disabled||e.disabled)},[l.icon?lt(l.icon):null,d?m("span",{textContent:d}):null]);return u.setAttribute("role","radio"),u.dataset.value=l.value,l.ariaLabel&&u.setAttribute("aria-label",l.ariaLabel),u.addEventListener("click",()=>a(l.value,!0)),u});t.append(...n);const r=()=>n.find(i=>i.dataset.value===t.dataset.value),o=Ni(t,r,n);function a(i,l,d=!1){const u=n.find(h=>h.dataset.value===i);if(!u)return;const c=t.dataset.value!==i;t.dataset.value=i;for(const h of n)h.setAttribute("aria-checked",String(h===u)),h.tabIndex=h===u?0:-1;d&&u.focus(),o(),l&&c&&e.onChange?.(i)}t.addEventListener("keydown",i=>{const l=n.filter(_=>!_.disabled),d=l.indexOf(i.target);if(d<0)return;const u=l.length-1,h={ArrowRight:d===u?0:d+1,ArrowDown:d===u?0:d+1,ArrowLeft:d===0?u:d-1,ArrowUp:d===0?u:d-1,Home:0,End:u}[i.key];if(h===void 0)return;i.preventDefault();const g=l[h];g?.dataset.value!==void 0&&a(g.dataset.value,!0,!0)});const s=e.value??n.find(i=>!i.disabled)?.dataset.value;return s!==void 0&&a(s,!1),!r()&&n[0]&&(n[0].tabIndex=0),lx.set(t,i=>a(i,!1)),Ac(t,{get:()=>t.dataset.value??"",set:i=>a(i,!1)}),t}const kr=".__P__-ui-copy__icons",cx=Re("copy-button",330,He({[kr]:{display:"inline-grid",placeItems:"center",flexShrink:0},[`${kr} > svg`]:{gridArea:"1 / 1",transition:`opacity ${B.fast} ${B.out}, transform ${B.slow} ${B.spring}`},[`${kr} > svg + svg`]:{opacity:0,transform:`scale(0.5) rotate(calc(-45deg * ${B.k}))`},[`.__P__-ui-copy[data-copied] ${kr} > svg:first-child`]:{opacity:0,transform:`scale(0.5) rotate(calc(45deg * ${B.k}))`},[`.__P__-ui-copy[data-copied] ${kr} > svg + svg`]:{opacity:1,transform:"none",color:"var(--__P__-success)"},[`.__P__-ui-copy[data-copied] ${kr} > svg + svg path`]:{strokeDasharray:24,strokeDashoffset:24,animation:`__P__-ui-m-draw ${B.dur} ${B.out} calc(${B.fast} / 2) forwards`}})),ld=new WeakMap;async function dx(e){const t=typeof navigator>"u"?void 0:navigator.clipboard;if(!t?.writeText)throw new Error("pinus-ui-kit: no clipboard API here; pass copyButton({ write })");await t.writeText(e)}function ux(e,t,n,r){clearTimeout(ld.get(e)),e.removeAttribute("data-copied"),e.offsetWidth,e.setAttribute("data-copied",""),t.textContent=n,ld.set(e,window.setTimeout(()=>{e.removeAttribute("data-copied"),t.textContent=""},r))}function ji(e){Ye(zt,cx);const t=ce({...e.label?{label:e.label}:{},variant:e.variant??"outline",size:e.size??(e.label?"default":"icon"),className:Xe(`${E}-ui-copy`,e.className)}),n=m("span",{className:`${E}-ui-copy__icons`},[lt("copy"),lt("check")]);n.setAttribute("aria-hidden","true");const r=m("span",{className:`${E}-ui-sr-only`});r.setAttribute("role","status"),t.prepend(n),t.append(r);const o=e.ariaLabel??e.label;return o&&t.setAttribute("aria-label",o),t.addEventListener("click",()=>{const a=typeof e.text=="function"?e.text():e.text;Promise.resolve().then(()=>(e.write??dx)(a)).then(()=>{ux(t,r,e.copiedLabel??"Copied",e.duration??1500),e.onCopy?.(a)},s=>e.onError?.(s))}),t}const Se=".__P__-ui-nav",Yt=`${Se}__item[aria-current="page"]`,Dn=`${Se}__item[data-trail]`,nt=e=>`${Se}--${e}`,px=Re("side-nav",370,He(Ai(`${Se}__list`,`:is(${Yt}, ${Dn})`))+String.raw`
${Se} { display: flex; flex-direction: column; gap: 8px; min-width: 0; min-height: 0; color: var(--__P__-foreground); font: 500 14px/20px var(--__P__-font); }
${Se}__header, ${Se}__footer { flex: none; display: flex; flex-direction: column; gap: 8px; }
${Se} ul { margin: 0; padding: 0; list-style: none; display: flex; flex-direction: column; gap: 2px; }
${Se}__list { flex: 1 1 auto; min-height: 0; overflow: hidden auto; padding: 2px; }
${Se}__list[data-pill]::before { background: var(--__P__-muted); box-shadow: none; }
${Se}__children { padding-top: 2px; background: linear-gradient(var(--__P__-border), var(--__P__-border)) no-repeat; background-size: 1px 100%; background-position: calc(18px + var(--__P__-nav-depth, 0) * 14px) 0; }
${Se}__children[hidden] { display: none; }
${Se}__children:not([hidden]) > ${Se}__node { animation: __P__-ui-nav-in ${B.dur} ${B.out}; }
@keyframes __P__-ui-nav-in { from { opacity: 0; translate: 0 calc(-4px * ${B.k}); } }
${Se}__heading { padding: 14px 10px 4px; color: var(--__P__-muted-foreground); font-size: 11px; font-weight: 600; line-height: 16px; letter-spacing: 0.06em; text-transform: uppercase; }
${Se}__list > ${Se}__group:first-child > ${Se}__heading { padding-top: 4px; }
${Se}__separator { height: 1px; margin: 6px 8px; background: var(--__P__-border); }

${Se}__item {
  position: relative;
  display: flex;
  align-items: center;
  gap: 10px;
  box-sizing: border-box;
  width: 100%;
  min-height: 34px;
  margin: 0;
  padding: 6px 10px 6px calc(10px + var(--__P__-nav-depth, 0) * 14px);
  border: 0;
  border-radius: calc(var(--__P__-radius) - 2px);
  background: transparent;
  color: var(--__P__-muted-foreground);
  font: inherit;
  text-align: left;
  cursor: pointer;
  -webkit-tap-highlight-color: transparent;
  transition: color 0.15s, background-color 0.15s, scale ${B.dur} ${B.spring};
}
${Se}__item:hover:not(:disabled) { color: var(--__P__-foreground); background: color-mix(in srgb, var(--__P__-foreground) 5%, transparent); }
${Se}__item:active:not(:disabled) { scale: calc(1 - 0.03 * ${B.k}); }
${Se}__item:focus-visible { outline: 2px solid var(--__P__-ring); outline-offset: -2px; }
${Se}__item:disabled { opacity: 0.5; cursor: default; }
:is(${Yt}, ${Dn}) { color: var(--__P__-foreground); background: var(--__P__-muted); }
${Se}__list[data-pill] :is(${Yt}, ${Dn}):hover { background: transparent; }
${Se}__icon { flex: none; width: 16px; height: 16px; }
${Yt} > ${Se}__icon { animation: __P__-ui-look-pop ${B.dur} ${B.spring}; }
${Se}__label { flex: 1 1 auto; min-width: 0; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
${Se}__badge { flex: none; box-sizing: border-box; min-width: 20px; height: 18px; padding: 0 6px; border-radius: 9px; background: color-mix(in srgb, var(--__P__-foreground) 10%, transparent); color: var(--__P__-foreground); font-size: 11px; font-weight: 600; line-height: 18px; text-align: center; }
${Se}__badge[hidden] { display: none; }
${Se}__chevron { flex: none; display: inline-grid; place-items: center; width: 24px; height: 24px; margin: -5px -6px -5px 0; border-radius: 4px; color: var(--__P__-muted-foreground); transition: rotate ${B.dur} ${B.spring}, background-color 0.15s; }
${Se}__chevron:hover { background: color-mix(in srgb, var(--__P__-foreground) 10%, transparent); color: var(--__P__-foreground); }
${Se}__chevron > .__P__-ui-icon { width: 14px; height: 14px; }
${Se}__item[aria-expanded="true"] > ${Se}__chevron { rotate: 90deg; }

${nt("soft")} ${Se}__list[data-pill]::before { background: color-mix(in srgb, var(--__P__-primary) 16%, transparent); }
${nt("soft")} :is(${Yt}, ${Dn}) { color: var(--__P__-primary); background: color-mix(in srgb, var(--__P__-primary) 16%, transparent); }
${nt("soft")} ${Yt} > ${Se}__badge { background: var(--__P__-primary); color: var(--__P__-primary-foreground); }

${nt("accent")} ${Se}__list[data-pill]::before { background: var(--__P__-primary); box-shadow: 0 4px 14px -6px color-mix(in srgb, var(--__P__-primary) 80%, transparent); }
${nt("accent")} :is(${Yt}, ${Dn}) { color: var(--__P__-primary-foreground); background: var(--__P__-primary); }
${nt("accent")} :is(${Yt}, ${Dn}) > ${Se}__chevron { color: inherit; }
${nt("accent")} ${Yt} > ${Se}__badge { background: var(--__P__-primary-foreground); color: var(--__P__-primary); }

/* line: a tint (::after) and a bar on the left edge (::before), both following the current item */
${nt("line")} ${Se}__list[data-pill]::before { width: 3px; height: calc(var(--__P__-pill-h, 0px) - 14px); translate: var(--__P__-pill-x, 0px) calc(var(--__P__-pill-y, 0px) + 7px); border-radius: 3px; background: var(--__P__-primary); }
${nt("line")} ${Se}__list[data-pill]::after {
  content: '';
  position: absolute;
  top: 0;
  left: 0;
  z-index: -2;
  width: var(--__P__-pill-w, 0px);
  height: var(--__P__-pill-h, 0px);
  translate: var(--__P__-pill-x, 0px) var(--__P__-pill-y, 0px);
  border-radius: calc(var(--__P__-radius) - 2px);
  background: color-mix(in srgb, var(--__P__-foreground) 6%, transparent);
  pointer-events: none;
}
${nt("line")} ${Se}__list[data-pill="on"]::after { transition: translate ${B.slow} ${B.spring}, width ${B.slow} ${B.spring}, height ${B.slow} ${B.spring}; }
${nt("line")} :is(${Yt}, ${Dn}) { background: color-mix(in srgb, var(--__P__-foreground) 6%, transparent); box-shadow: inset 3px 0 0 var(--__P__-primary); }
${nt("line")} ${Se}__list[data-pill] :is(${Yt}, ${Dn}) { box-shadow: none; }

/* The icon rail */
${Se}__header-rail { display: none; }
${nt("collapsed")} ${Se}__header-full { display: none; }
${nt("collapsed")} ${Se}__header-rail { display: flex; justify-content: center; }
${nt("collapsed")} ${Se}__header:not(:has(${Se}__header-rail)) { display: none; }
${nt("collapsed")} { align-items: center; }
${nt("collapsed")} ${Se}__list { padding: 2px; }
${nt("collapsed")} ${Se}__item { justify-content: center; width: 38px; height: 38px; min-height: 38px; padding: 0; }
${nt("collapsed")} :is(${Se}__label, ${Se}__chevron, ${Se}__heading, ${Se}__children) { display: none; }
${nt("collapsed")} ${Se}__badge:not([hidden]) { position: absolute; top: 5px; right: 5px; min-width: 0; width: 8px; height: 8px; padding: 0; border-radius: 50%; background: var(--__P__-primary); font-size: 0; }
${nt("collapsed")} ${Se}__separator { margin: 6px 4px; }
${nt("collapsed")} ${Se}__icon { width: 18px; height: 18px; }
`);function hx(e){Ye(zt,Ii,px);const t=on(`${E}-ui-nav`),n=[],r=new Map;let o="";const a=m("ul",{className:`${E}-ui-nav__list`});a.setAttribute("role","list");const s=m("nav",{className:Xe(`${E}-ui-nav`,e.variant&&e.variant!=="pill"&&`${E}-ui-nav--${e.variant}`,e.className)});e.ariaLabel&&s.setAttribute("aria-label",e.ariaLabel),(e.header||e.railHeader)&&s.append(m("div",{className:`${E}-ui-nav__header`},[e.header?m("div",{className:`${E}-ui-nav__header-full`},[e.header]):null,e.railHeader?m("div",{className:`${E}-ui-nav__header-rail`},[e.railHeader]):null])),s.append(a),e.footer&&s.append(m("div",{className:`${E}-ui-nav__footer`},[e.footer]));function i(x,S,P,C){for(const $ of x){if($.type==="separator"){const I=m("li",{className:`${E}-ui-nav__separator`});I.setAttribute("role","separator"),S.append(I);continue}if($.type==="group"){const I=$.label===void 0?null:m("div",{className:`${E}-ui-nav__heading`,id:on(`${t}-g`),textContent:_t($.label)}),A=m("ul",{className:`${E}-ui-nav__group-list`});A.setAttribute("role","list"),I&&A.setAttribute("aria-labelledby",I.id),S.append(m("li",{className:`${E}-ui-nav__group`},[I,A])),i($.items,A,P,C);continue}S.append(l($,P,C))}}function l(x,S,P){const C=_t(x.label),$=!!x.children?.length,I=m("button",{type:"button",className:`${E}-ui-nav__item`,disabled:!!x.disabled,tabIndex:-1},[x.icon?lt(x.icon,`${E}-ui-nav__icon`):null,m("span",{className:`${E}-ui-nav__label`,textContent:C})]);I.style.setProperty(`--${E}-nav-depth`,String(S));const A=m("span",{className:`${E}-ui-nav__badge`});x.badge===null||x.badge===void 0||x.badge===""?A.hidden=!0:A.textContent=String(x.badge),I.append(A),$&&I.append(m("span",{className:`${E}-ui-nav__chevron`},[lt("chevron-right")]));const O=m("li",{className:`${E}-ui-nav__node`},[I]),W=x.value??C,G={key:W,item:x,label:C,depth:S,parent:P,button:I,badge:A,list:null,open:!!x.open};if(x.value!==void 0&&(I.dataset.value=x.value),x.action&&(I.dataset.action=""),n.push(G),r.has(W)||r.set(W,G),$&&x.children){const de=m("ul",{className:`${E}-ui-nav__children`,id:on(`${t}-c`)});de.setAttribute("role","list"),de.style.setProperty(`--${E}-nav-depth`,String(S)),G.list=de,I.setAttribute("aria-controls",de.id),O.append(de),i(x.children,de,S+1,G)}return I.addEventListener("click",de=>{const X=de.target;G.list&&!d()&&X?.closest?.(`.${E}-ui-nav__chevron`)?f(G,!G.open):v(G)}),O}i(e.items,a,0,null);const d=()=>s.classList.contains(`${E}-ui-nav--collapsed`),u=x=>{if(d()&&x.depth>0)return!1;for(let S=x.parent;S;S=S.parent)if(!S.open)return!1;return!0},c=()=>o?n.find(x=>x.item.value===o):void 0,h=()=>{let x=c();for(;x&&!u(x);)x=x.parent??void 0;return x},g=Ni(a,()=>h()?.button,n.map(x=>x.button));function _(){const x=h(),S=x&&!x.item.disabled?x:n.find(P=>u(P)&&!P.item.disabled);for(const P of n){const C=P.item.value!==void 0&&P.item.value===o;C?P.button.setAttribute("aria-current","page"):P.button.removeAttribute("aria-current"),P===x&&!C?P.button.dataset.trail="":delete P.button.dataset.trail,P.button.tabIndex=P===S?0:-1,P.list&&(P.list.hidden=!P.open,P.button.setAttribute("aria-expanded",String(P.open))),d()?P.button.title=P.label:P.button.removeAttribute("title"),d()?P.button.setAttribute("aria-label",P.label):P.button.removeAttribute("aria-label")}g()}function f(x,S){!x.list||x.open===S||(x.open=S,_(),e.onToggle?.(x.key,S))}function b(x,S){const P=n.find($=>$.item.value===x&&!$.item.action);if(!P)return;const C=o!==x;o=x;for(let $=P.parent;$;$=$.parent)$.open||($.open=!0,e.onToggle?.($.key,!0));_(),S&&C&&e.onChange?.(x)}function v(x){if(!x.item.disabled){if(x.item.action){x.item.action();return}if(x.list){if(d()){const P=x.item.value??w(x);P&&b(P,!0);return}x.item.value!==void 0&&x.item.value!==o?(x.open||f(x,!0),b(x.item.value,!0)):f(x,!x.open);return}x.item.value!==void 0&&b(x.item.value,!0)}}const w=x=>n.find(S=>S.item.value!==void 0&&!S.item.action&&!S.item.disabled&&k(S,x))?.item.value,k=(x,S)=>{for(let P=x.parent;P;P=P.parent)if(P===S)return!0;return!1};return s.addEventListener("keydown",x=>{const S=n.find(I=>I.button===x.target);if(!S)return;const P=n.filter(I=>u(I)&&!I.item.disabled),C=P.indexOf(S);let $;switch(x.key){case"ArrowDown":$=P[C+1]??P[0];break;case"ArrowUp":$=P[C-1]??P[P.length-1];break;case"Home":$=P[0];break;case"End":$=P[P.length-1];break;case"ArrowRight":S.list&&!d()&&(S.open?$=P.find(I=>I.parent===S&&!I.item.disabled):f(S,!0));break;case"ArrowLeft":S.list&&S.open&&!d()?f(S,!1):S.parent&&($=S.parent);break;default:return}if(x.preventDefault(),!!$){for(const I of n)I.button.tabIndex=I===$?0:-1;$.button.focus()}}),e.collapsed&&s.classList.add(`${E}-ui-nav--collapsed`),e.value!==void 0?b(e.value,!1):_(),{element:s,value:()=>o,setValue:(x,S=!1)=>b(x,S),setOpen:(x,S)=>{const P=r.get(x);P&&f(P,S)},setCollapsed:x=>{s.classList.toggle(`${E}-ui-nav--collapsed`,x),_()},isCollapsed:d,setBadge:(x,S)=>{const P=r.get(x);if(!P?.badge)return;const C=S===null||S==="";P.badge.hidden=C,P.badge.textContent=C?"":String(S)},labelOf:x=>n.find(S=>S.item.value===x)?.label??"",destroy:()=>g.disconnect()}}const Oe=".__P__-ui-sidetabs",fx=Re("side-tabs",380,String.raw`
${Oe} { container: __P__-sidetabs / inline-size; display: flex; flex-direction: column; min-width: 0; min-height: 0; }
${Oe}__body { flex: 1 1 auto; display: grid; grid-template-columns: auto minmax(0, 1fr); grid-template-areas: 'nav panels'; min-height: 0; }
${Oe}__menu { display: none; }
${Oe}__nav { grid-area: nav; display: flex; flex-direction: column; box-sizing: border-box; width: 232px; min-height: 0; padding: 12px 10px; border-right: 1px solid var(--__P__-border); }
${Oe}--rail ${Oe}__nav { width: auto; padding: 12px 8px; }
${Oe}__nav > .__P__-ui-nav { flex: 1 1 auto; }
${Oe}__foot { display: flex; align-items: center; gap: 8px; padding-top: 8px; border-top: 1px solid var(--__P__-border); }
${Oe}__rail {
  display: inline-grid;
  place-items: center;
  flex: none;
  width: 32px;
  height: 32px;
  margin: 0 0 0 auto;
  padding: 0;
  border: 0;
  border-radius: calc(var(--__P__-radius) - 2px);
  background: transparent;
  color: var(--__P__-muted-foreground);
  cursor: pointer;
  transition: color 0.15s, background-color 0.15s, scale ${B.dur} ${B.spring};
}
${Oe}__rail:hover { color: var(--__P__-foreground); background: var(--__P__-muted); }
${Oe}__rail:active { scale: calc(1 - 0.08 * ${B.k}); }
${Oe}__rail:focus-visible { outline: 2px solid var(--__P__-ring); outline-offset: 1px; }
${Oe}__rail .__P__-ui-icon { width: 16px; height: 16px; transition: rotate ${B.dur} ${B.spring}; }
${Oe}--rail ${Oe}__rail { margin: 0 auto; }
${Oe}--rail ${Oe}__rail .__P__-ui-icon { rotate: 180deg; }
${Oe}__panels { grid-area: panels; min-width: 0; min-height: 0; overflow: auto; padding: 16px 20px; }
${Oe}__panel[hidden] { display: none; }
${Oe}__panel:not([hidden]) { animation: __P__-ui-sidetabs-in ${B.dur} ${B.out}; }
@keyframes __P__-ui-sidetabs-in { from { opacity: 0; translate: 0 calc(6px * ${B.k}); } }
${Oe}__title { margin: 0 0 14px; color: var(--__P__-foreground); font: 600 18px/26px var(--__P__-font); letter-spacing: -0.01em; }

@container __P__-sidetabs (max-width: 600px) {
  ${Oe}__body { grid-template-columns: minmax(0, 1fr); grid-template-areas: 'menu' 'panels'; }
  ${Oe}__menu {
    grid-area: menu;
    position: relative;
    display: flex;
    align-items: center;
    gap: 8px;
    box-sizing: border-box;
    height: 40px;
    margin: 12px 12px 0;
    padding: 0 12px;
    border: 1px solid var(--__P__-border);
    border-radius: var(--__P__-radius);
    background: var(--__P__-background);
    color: var(--__P__-foreground);
    font: 500 14px/20px var(--__P__-font);
    text-align: left;
    cursor: pointer;
  }
  ${Oe}__menu:focus-visible { outline: 2px solid var(--__P__-ring); outline-offset: 1px; }
  ${Oe}__menu .__P__-ui-icon { flex: none; width: 16px; height: 16px; }
  ${Oe}__menu-label { flex: 1 1 auto; min-width: 0; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
  ${Oe}__menu-chevron { color: var(--__P__-muted-foreground); transition: rotate ${B.dur} ${B.spring}; }
  ${Oe}[data-menu="open"] ${Oe}__menu-chevron { rotate: 180deg; }
  ${Oe}__nav {
    grid-area: menu;
    align-self: start;
    position: relative;
    z-index: 2;
    width: auto;
    max-height: min(420px, 70vh);
    margin: 56px 12px 0;
    padding: 6px;
    border: 1px solid var(--__P__-border);
    border-radius: var(--__P__-radius);
    background: var(--__P__-popover);
    box-shadow: var(--__P__-shadow);
    transform-origin: top center;
  }
  ${Oe}[data-menu="closed"] ${Oe}__nav { display: none; }
  ${Oe}[data-menu="open"] ${Oe}__nav { animation: __P__-ui-sidetabs-drop ${B.dur} ${B.spring}; }
  ${Oe}__rail { display: none; }
  /* The rail button is hidden here: a footer holding only it goes too */
  ${Oe}__foot:not(:has(> :not(${Oe}__rail))) { display: none; }
  ${Oe}__panels { padding: 12px; }
}
@keyframes __P__-ui-sidetabs-drop { from { opacity: 0; scale: 1 calc(1 - 0.06 * ${B.k}); translate: 0 calc(-4px * ${B.k}); } }
`);function gx(e){Ye(fx);const t=on(`${E}-ui-sidetabs`),n=new Map,r=k=>{for(const x of k)x.type!=="separator"&&(x.type==="group"?r(x.items):(x.value!==void 0&&x.content!==void 0&&n.set(x.value,x),x.children&&r(x.children)))};r(e.items);const o=new Map,a=m("div",{className:`${E}-ui-sidetabs__panels`}),s=m("span",{className:`${E}-ui-sidetabs__menu-label`}),i=m("button",{type:"button",className:`${E}-ui-sidetabs__menu`},[lt("menu"),s,lt("chevron-down",`${E}-ui-sidetabs__menu-chevron`)]),l=m("div",{className:`${E}-ui-sidetabs__nav`,id:`${t}-nav`});i.setAttribute("aria-controls",l.id),i.setAttribute("aria-expanded","false"),i.title=Vt("sections");let d=null;e.collapsible&&(d=m("button",{type:"button",className:`${E}-ui-sidetabs__rail`},[lt("panel-left")]),d.addEventListener("click",()=>_(!c.isCollapsed())));const u=e.footer||d?m("div",{className:`${E}-ui-sidetabs__foot`},[e.footer??null,d]):void 0,c=hx({items:e.items,...e.ariaLabel?{ariaLabel:e.ariaLabel}:{},...e.variant?{variant:e.variant}:{},...e.header?{header:e.header}:{},...e.railHeader?{railHeader:e.railHeader}:{},...u?{footer:u}:{},collapsed:!!(e.collapsible&&e.collapsed),onChange:k=>v(k,!0)});l.append(c.element);const h=m("div",{className:`${E}-ui-sidetabs__body`},[i,l,a]),g=m("div",{className:Xe(`${E}-ui-sidetabs`,e.className)},[h]);function _(k){if(c.setCollapsed(k),g.classList.toggle(`${E}-ui-sidetabs--rail`,k),d){const x=Vt(k?"expand":"collapse");d.setAttribute("aria-label",x),d.title=x,d.setAttribute("aria-pressed",String(k))}}_(!!(e.collapsible&&e.collapsed));function f(k){g.dataset.menu=k?"open":"closed",i.setAttribute("aria-expanded",String(k))}f(!1),i.addEventListener("click",()=>f(g.dataset.menu!=="open")),g.addEventListener("keydown",k=>{k.key==="Escape"&&g.dataset.menu==="open"&&(k.stopPropagation(),f(!1),i.focus())});function b(k){const x=o.get(k);if(x)return x;const S=n.get(k);if(!S?.content)return null;const P=m("section",{className:`${E}-ui-sidetabs__panel`,id:on(`${t}-p`),hidden:!0});return P.setAttribute("aria-label",c.labelOf(k)),e.titles&&P.append(m("h2",{className:`${E}-ui-sidetabs__title`,textContent:c.labelOf(k)})),P.append(...qo(S.content).filter(C=>!!C)),o.set(k,P),a.append(P),P}function v(k,x){if(b(k)){for(const[P,C]of o)C.hidden=P!==k;g.dataset.value=k,s.textContent=c.labelOf(k),f(!1),x&&e.onChange?.(k)}}const w=e.value!==void 0&&n.has(e.value)?e.value:n.keys().next().value;return w!==void 0&&(c.setValue(w),v(w,!1)),{element:g,nav:c,value:()=>g.dataset.value??"",select:(k,x=!1)=>{c.setValue(k),v(k,x)},panel:b,destroy:()=>c.destroy()}}const Wi=e=>({background:`color-mix(in srgb, var(${e}) 10%, var(--__P__-card))`,borderColor:`color-mix(in srgb, var(${e}) 35%, transparent)`,color:`var(${e})`}),mx=Re("alert",385,He({".__P__-ui-alert":{position:"relative",display:"flex",alignItems:"flex-start",gap:"12px",padding:"12px 16px",border:"1px solid var(--__P__-border)",borderRadius:"var(--__P__-radius)",background:"var(--__P__-card)",color:"var(--__P__-card-foreground)",fontSize:"14px",lineHeight:"20px"},".__P__-ui-alert svg.__P__-ui-alert__icon":{width:"16px",height:"16px",marginTop:"2px",flexShrink:0,color:"currentColor"},".__P__-ui-alert__body":{display:"flex",flexDirection:"column",gap:"2px",flex:1,minWidth:0},".__P__-ui-alert__title":{fontSize:"14px",fontWeight:600,lineHeight:"20px",letterSpacing:"-0.01em"},".__P__-ui-alert__description":{fontSize:"13px",lineHeight:"19px",color:"var(--__P__-muted-foreground)",overflowWrap:"anywhere"},".__P__-ui-alert__action":{display:"flex",alignItems:"center",gap:"8px",flexShrink:0,alignSelf:"center"},".__P__-ui-alert__close":{display:"inline-flex",alignItems:"center",justifyContent:"center",width:"24px",height:"24px",padding:0,margin:"-2px -6px -2px 0",border:"none",borderRadius:"calc(var(--__P__-radius) - 4px)",background:"transparent",color:"currentColor",opacity:.6,cursor:"pointer",flexShrink:0,transition:"opacity 0.15s, background 0.15s"},".__P__-ui-alert__close:hover":{opacity:1,background:"color-mix(in srgb, currentColor 10%, transparent)"},".__P__-ui-alert__close:focus-visible":{outline:"2px solid var(--__P__-ring)",outlineOffset:"2px",opacity:1},".__P__-ui-alert__close svg.__P__-ui-icon":{width:"14px",height:"14px"},".__P__-ui-alert--destructive":Wi("--__P__-danger"),".__P__-ui-alert--warning":Wi("--__P__-warning"),".__P__-ui-alert--success":Wi("--__P__-success"),".__P__-ui-alert--destructive .__P__-ui-alert__description, .__P__-ui-alert--warning .__P__-ui-alert__description, .__P__-ui-alert--success .__P__-ui-alert__description":{color:"color-mix(in srgb, currentColor 82%, var(--__P__-foreground))"}})),xx={default:"info",destructive:"circle-x",warning:"triangle-alert",success:"check"};function _x(e,t){return e===!1?null:e===void 0||typeof e=="string"?lt(e??xx[t],`${E}-ui-alert__icon`):ur(e)?(e.classList.add(`${E}-ui-icon`,`${E}-ui-alert__icon`),e.hasAttribute("aria-hidden")||e.setAttribute("aria-hidden","true"),e):null}function cd(e){Ye(mx);const t=e.variant??"default",n=_t(e.title),r=e.description!==void 0?Kf(e.description):[],o=m("div",{className:`${E}-ui-alert__body`},[n?m("div",{className:`${E}-ui-alert__title`,textContent:n}):null,r.length>0?m("div",{className:`${E}-ui-alert__description`},r):null]),a=m("div",{className:Xe(`${E}-ui-alert`,`${E}-ui-alert--${t}`,e.className)});a.setAttribute("role",t==="destructive"||t==="warning"?"alert":"status");const s=_x(e.icon,t);if(s&&a.append(s),a.append(o),e.action&&a.append(m("div",{className:`${E}-ui-alert__action`},[e.action])),e.dismissible){const i=m("button",{type:"button",className:`${E}-ui-alert__close`,onClick:()=>{a.remove(),e.onDismiss?.()}},[lt("x")]);i.setAttribute("aria-label",Vt("dismiss")),a.append(i)}return a}const bx={"common.close":"Close","common.save":"Save","common.copy":"Copy","common.copied":"Copied","common.restore":"Restore","common.retry":"Retry","common.language":"Language","common.lang.auto":"Auto","common.lang.ru":"RU","common.lang.en":"EN","common.updateAvailable":"Update available","common.install":"Install","common.upToDate":"Up to date","common.updateFailed":"Update check failed","menu.open":"Open ExDeck Hub","menu.settings":"Settings & Modules","menu.restore":"Restore session","menu.copyJson":"Copy JSON","menu.toEH":"Open E-Hentai","menu.toEx":"Open ExHentai","menu.checkUpdates":"Check updates","auth.title":"ExDeck","auth.moduleName":"Auth & Session","auth.moduleDesc":"Auto login, cookie guard, and incognito sync","auth.login":"Login","auth.password":"Password","auth.signIn":"Sign in","auth.forum":"Forum","auth.advanced":"Advanced","auth.switchAccount":"Switch account","auth.sessionActive":"Session active","auth.importLabel":"Import (header / JSON / Netscape)","auth.memberId":"Member ID","auth.igneous":"Igneous","auth.passHash":"Pass hash","auth.autoOpen":"Auto-open dialog","auth.autoReload":"Auto-reload page","auth.syncEH":"Sync E-Hentai","auth.syncEx":"Sync ExHentai","auth.dotOk":"ExDeck: signed in","auth.dotWarn":"ExDeck: sign in required","auth.status.manual":"Signed in","auth.status.sad_panda":"Session expired","auth.status.missing_credentials":"Sign in required","auth.status.unauthenticated_page":"Sign in required","auth.status.igneous_mystery":"Token rejected","auth.status.missing_igneous":"Missing token","auth.msg.enterCreds":"Enter login and password","auth.msg.verifyOnForum":"Verify on forum","auth.msg.badCreds":"Wrong login or password","auth.msg.networkError":"Network error","auth.msg.done":"Done","auth.msg.doneNoToken":"Signed in, no token","auth.msg.imported":"Imported","auth.msg.rejectedToken":"Rejected","auth.msg.badId":"Invalid ID","auth.msg.badHash":"Invalid hash","auth.msg.badIgneous":"Invalid igneous","auth.msg.saved":"Saved","auth.msg.restored":"Restored","settings.title":"ExDeck Settings","settings.btn":"Settings","settings.openHub":"Settings & Modules","settings.tab.appearance":"Appearance","settings.tab.modules":"Modules","settings.general":"General","settings.shadcn.enable":"Shadcn UI theme","settings.shadcn.preset":"Theme preset","settings.shadcn.accent":"Accent color","settings.shadcn.radius":"Corners","settings.dockPos":"Corner button position","settings.dockPos.br":"Bottom-right","settings.dockPos.bl":"Bottom-left","settings.dockPos.tr":"Top-right","settings.dockPos.tl":"Top-left","settings.preview.title":"Preview","settings.preview.tag":"female:tag","settings.preview.btn":"Action","settings.accent.theme":"Theme","settings.accent.zinc":"Zinc","settings.accent.blue":"Blue","settings.accent.violet":"Violet","settings.accent.rose":"Rose","settings.accent.amber":"Amber","settings.accent.emerald":"Emerald","settings.accent.cyan":"Cyan","settings.radius.sharp":"2px","settings.radius.small":"5px","settings.radius.default":"8px","settings.radius.round":"12px","settings.modules.locked":"Core","settings.modules.active":"Enabled","settings.modules.off":"Off","settings.updates.check":"Check updates","mod.ui.shadcn.name":"Shadcn UI Theme","mod.ui.shadcn.desc":"Full ExHentai restyle with presets, accents, and light themes","mod.search.tagSuggest.name":"Tag Autocomplete","mod.search.tagSuggest.desc":"Live tag suggestions, short namespaces, and synced bookmarks","ts.bookmarks":"Bookmarks","ts.tags":"Tags","ts.loading":"Loading...","ts.empty":"No matching tags","ts.error":"Failed to load tags","ts.pin":"Bookmark tag","ts.unpin":"Remove bookmark","ts.chipsToggle":"Interactive tag chips bar","ts.cacheTtl":"Cache TTL","ts.clearCache":"Clear cache","ts.cacheCleared":"Tag cache cleared","ts.copyBookmarks":"Copy bookmarks","ts.chipHint":"Click: cycle - / ~ · Middle-click: remove","settings.tab.filters":"Filters & Tracker","settings.tab.tools":"Tools","settings.fullWidth":"Full width layout","settings.adsBeGone":"Hide ad iframes","mod.gallery.tracker.name":"Tracker & Filters","mod.gallery.tracker.desc":"Visited history, hidden galleries, regex filters, and tag preview","mod.gallery.autopager.name":"Autopager & Perks","mod.gallery.autopager.desc":"Infinite scroll, lazy thumbnails with comment pause, full width, ad block","mod.gallery.enhancer.name":"Page Enhancer","mod.gallery.enhancer.desc":"Quick favorites, in-page popups, magnet copy, hover preview, MPV & hotkeys","mod.reader.comic.name":"Comic Reader","mod.reader.comic.desc":"Fullscreen reader with single/double/vertical modes, RTL/LTR, zoom & filters","mod.favorites.export.name":"Favorites Export","mod.favorites.export.desc":"Crawl and export favorites to TXT, JSON, or CSV","tracker.visited":"Visited","tracker.hidden":"Hidden","tracker.downloaded":"Downloaded","tracker.hideVisited":"Hide visited","tracker.showVisited":"Show visited","tracker.showHidden":"Show hidden","tracker.hideHidden":"Hide hidden","tracker.filtersOn":"Filters on","tracker.filtersOff":"Filters off","tracker.history":"History","tracker.batchOpen":"Open batch","tracker.softHide":"Soft hide (dim instead of remove)","tracker.filtersEnabled":"Enable client-side filters","tracker.tagPreview":"Tag preview on hover","tracker.minPages":"Minimum pages","tracker.minRating":"Minimum rating","tracker.titleRegex":"Title regex (one per line)","tracker.uploaderRegex":"Uploader regex (one per line)","tracker.tagRegex":"Tag regex (one per line)","tracker.never":"Never visited","tracker.hide":"Hide","tracker.unhide":"Unhide","tracker.delete":"Delete","tracker.export":"Export","tracker.import":"Import","tracker.clear":"Clear","tracker.openHistory":"Open history","tracker.noRecords":"No records yet","tracker.emptyTitle":"No items","tracker.hiddenCount":"Filtered on page","tracker.batchOpened":"Opened galleries","tracker.imported":"Imported entries","tracker.cleared":"Store cleared","ap.infiniteList":"Infinite scroll on lists","ap.moreThumbs":"Load more thumbnails on gallery page","ap.commentPause":"Pause thumbnails for comments","ap.prefetchNext":"Prefetch next page in background","ap.liveUrl":"Update URL while scrolling","ap.maxPages":"Max auto-loaded pages (0 = unlimited)","ap.page":"Page","ap.loading":"Loading...","ap.paused":"Paused","ap.done":"End","ap.pause":"Pause","ap.resume":"Resume","ap.comments":"Comments","ap.top":"Top","ap.bottom":"Bottom","ap.prev":"Prev","ap.next":"Next","ap.loadMore":"Load more","enh.quickFav":"Quick favorites picker","enh.betterPopups":"In-page archive/torrent/fav popups","enh.copyMagnet":"Copy magnet button on torrents","enh.quickTorrent":"Direct download single torrent","enh.torrentTableActions":"Inline Download / Magnet buttons in Torrents table","enh.torrentColActions":"Actions","enh.torrentDl":".torrent","enh.torrentTableToggle":"Table buttons","enh.jpTitle":"Japanese tab title","enh.hoverPreview":"Thumbnail hover preview","enh.commentLinks":"Linkify URLs in comments","enh.altRating":"Alternative fav/rating ratio","enh.jumpButtons":"Top / Bottom jump buttons","enh.openNewTab":"Open galleries in new tab","enh.improvedNav":"Extra navigation links","enh.dawnReward":"Collect daily Dawn reward","enh.keyNav":"Keyboard navigation (J/K, Arrows)","enh.mpv":"MPV viewer enhancements","enh.galleryTagSearch":"Alt-click tag search on gallery","enh.favTitle":"Quick Favorite","enh.favNote":"Note (optional)","enh.favRemove":"Remove from Favorites","enh.favSaved":"Favorite updated","enh.favFailed":"Favorite request failed","enh.magnet":"Magnet","enh.archive":"Archive","enh.torrents":"Torrents","enh.forums":"Forums","enh.wiki":"Wiki","enh.switchEH":"E-Hentai","enh.switchEX":"ExHentai","enh.fitHeight":"Fit height","enh.fitWidth":"Fit width","enh.commentHideUsers":"Hide comments by users (CSV)","enh.commentHideKeywords":"Hide comments by keywords (CSV)","enh.dawnCollected":"Daily Dawn reward checked","enh.archiveBtn":"A","enh.tierMasterwork":"Masterwork","enh.tierExcellent":"Excellent","enh.tierGood":"Good","enh.tierAverage":"Average","enh.tierLow":"Low","reader.launch":"Read Comic","reader.open":"Open Reader","reader.fitScreen":"Fit screen","reader.fitOriginal":"Original","reader.mode":"Reader mode","reader.mode.single":"Single","reader.mode.double":"Double","reader.mode.auto":"Auto","reader.mode.vertical":"Vertical","reader.dir":"Direction","reader.dir.rtl":"RTL","reader.dir.ltr":"LTR","reader.fit":"Image fit","reader.fit.contain":"Contain","reader.fit.width":"Width","reader.fit.height":"Height","reader.fit.original":"Original","reader.preload":"Preload pages","reader.pageFill":"Page fill","reader.filters":"Filters","reader.brightness":"Brightness","reader.contrast":"Contrast","reader.saturate":"Saturation","reader.autoScroll":"Auto-scroll","reader.fullscreen":"Fullscreen","reader.reload":"Reload","reader.jumpPrompt":"Jump to page","reader.errorRetry":"Failed to load — click to retry","reader.quota509":"Image viewing limit reached (509)","reader.resume":"Resume page","fav.exportBtn":"Export Favorites","fav.title":"Export All Favorites","fav.start":"Start","fav.stop":"Stop","fav.delay":"Delay (ms)","fav.hideTable":"Hide page table while crawling","fav.toggleTitles":"Toggle titles","fav.downloadTxt":"TXT","fav.downloadJson":"JSON","fav.downloadCsv":"CSV","fav.idle":"Ready to crawl from current page","fav.running":"Crawling","fav.stopped":"Stopped","fav.done":"Completed","fav.warnOffset":"Warning: URL is paginated — crawl starts from this page","fav.noHits":"No favorites found on this page","fav.items":"items","fav.pages":"pages","antiban.title":"Anti-ban guard","antiban.profile":"Request profile","antiban.profile.safe":"Safe","antiban.profile.balanced":"Balanced","antiban.profile.fast":"Fast","antiban.status":"Status","antiban.ok":"OK","antiban.cooldown":"Cooldown","antiban.reset":"Reset","antiban.toast":"Rate limit detected — requests paused","ap.delayMs":"Page delay (ms)","mod.app.shell.name":"SPA Soft Navigation","mod.app.shell.desc":"Instant page transitions with LRU cache (0 requests on Back/Forward)","shell.refresh":"Refresh page (bypass cache)","shell.clearCache":"Clear page cache","shell.cacheCleared":"Page cache cleared","settings.tab.general":"General & Modules","settings.tab.shell":"SPA Shell","settings.tab.tagSuggest":"Tag Autocomplete","settings.tab.tracker":"Tracker & Filters","settings.tab.autopager":"Autopager & Perks","settings.tab.enhancer":"Page Enhancer","settings.tab.favExport":"Favorites Export","tracker.showBar":"Show tracker bar on lists","tracker.selectMode":"Select","tracker.openSelected":"Open selected","tracker.hideSelected":"Hide selected","tracker.showRelativeTime":"Show relative visit time","ts.bookmarksManage":"Saved bookmarks","ts.importBookmarks":"Import bookmarks JSON","ts.noBookmarks":"No bookmarks saved yet (press Alt+B in search)","enh.hoverDelayMs":"Hover preview delay (ms)","mod.gallery.reader.name":"Lightbox Reader","mod.gallery.reader.desc":"In-page viewer on pinus-ui-kit with wheel paging, lazy showpage & anti-ban prefetch","settings.tab.reader":"Reader","reader.openBtn":"Read","reader.resumeBtn":"Resume p.","reader.lightboxBtn":"Lightbox","reader.interceptThumbs":"Open gallery thumbnails in Lightbox","reader.wheelPaging":"Wheel paging","reader.wheelAction":"Mouse wheel","reader.wheelZoom":"Zoom","reader.wheelPage":"Page","reader.wheelToggleHint":"Toggle wheel: Zoom (Shift+wheel pages) / Page (Ctrl+wheel zooms)","reader.rtl":"Right-to-left (Manga)","reader.prefetchNext":"Prefetch next page (0 in Safe)","reader.cacheImages":"Cache loaded images (IndexedDB)","reader.clearImageCache":"Clear image cache","reader.imageCacheCleared":"Reader image cache cleared","reader.showThumbnails":"Show thumbnail strip","reader.animations":"Animations","reader.loadingPage":"Loading page","reader.reloadNl":"Reload via another H@H server (nl)","reader.openNative":"Open native page","reader.downloadPage":"Download / full image","reader.rtlToggle":"RTL mode","reader.safePrefetchNote":"To protect your Image Viewing Limit, prefetch is capped at 1 page ahead and automatically disabled in the Safe anti-ban profile.","reader.viewMode":"Reading mode","reader.modeSingle":"Single","reader.modeDouble":"Double","reader.modeScroll":"Scroll","reader.modeScrollV":"Vertical","reader.modeScrollH":"Horizontal","reader.firstPageSingle":"Cover page single (double mode)","reader.autoWideSingle":"Auto single for wide spreads","reader.offsetToggle":"Shift spread pairing (+1)","reader.lensTitle":"Chrome Lens & Translation","reader.lensEnabled":"Enable Chrome Lens translator","reader.lensTargetLang":"Target language","reader.lensSourceLang":"Source language","reader.lensOcrLang":"OCR language","reader.lensTileLongImages":"Tile long strips (webtoon)","reader.lensMangaMode":"Manga mode (bubble growth)","reader.lensBubbleShape":"Fit text to bubble shape","reader.lensReflowHorizontal":"Reflow horizontal text","reader.lensMangaBoxGrowth":"Bubble width growth","reader.lensMangaMinPx":"Manga min font (px)","reader.lensVerticalText":"Vertical text","reader.lensFitToBox":"Shrink to avoid overlap","reader.lensKeepMinSize":"Keep minimum font size","reader.lensLineSpacing":"Line spacing","reader.lensTextAlign":"Text alignment","reader.lensDrawBackground":"Erase source text","reader.lensEraseMode":"Text erase mode","reader.lensErasePatch":"Patch","reader.lensEraseHull":"Hull","reader.lensEraseBlur":"Blur","reader.lensEraseSolid":"Solid","reader.lensHullPadding":"Hull padding","reader.lensPatchPadding":"Patch padding","reader.lensFillColor":"Fill color (hex)","reader.lensFontFamily":"Font family","reader.lensFontWeight":"Font weight","reader.lensTextColor":"Text color (hex)","reader.lensOutlineColor":"Outline color (hex)","reader.lensOutlineScale":"Outline thickness","reader.lensMinReadablePx":"Min readable size (px)","reader.lensSupersample":"Render sharpness","reader.lensJpegQuality":"Upload JPEG quality","reader.lensMaxSide":"Upload max side (px)","reader.lensPersistCache":"Persist Lens cache (IndexedDB)","reader.lensResetDefaults":"Reset Lens defaults","reader.lensTranslate":"Translate","reader.lensTranslating":"Translating...","reader.lensNoText":"No translatable text found","reader.lensClearCache":"Clear Lens cache","reader.lensCacheCleared":"Lens cache cleared","reader.panel.title":"Translation settings","reader.panel.reset":"Reset","reader.panel.group.manga":"Manga & bubbles","reader.panel.group.paragraphs":"Paragraphs & reflow","reader.panel.group.erasing":"Text erasing","reader.panel.group.text":"Typography & quality","reader.opt.auto":"Auto","reader.opt.on":"On","reader.opt.off":"Off","reader.opt.keep":"Keep vertical","reader.opt.horizontal":"Horizontal","reader.opt.left":"Left","reader.opt.center":"Center","reader.opt.right":"Right","tx.title":"Text Translator (Comments)","tx.provider":"Provider","tx.language":"Target language","tx.fallback":"Fallback chain on error","tx.fallbackOrder":"Fallback order (CSV)","tx.openaiPreset":"OpenAI preset","tx.baseUrl":"API Base URL","tx.apiKey":"API Key","tx.model":"Model","tx.deeplTier":"DeepL tier","tag.copy":"Copy tag","tag.copied":"Tag copied","stylus.title":"No-Flash Preload (Stylus)","stylus.desc":"Eliminates the brief unstyled white flash before Tampermonkey injects on slow connections (1.2s failsafe).","stylus.install":"Install in Stylus","stylus.copyUrl":"Copy URL","settings.example":"Live example","settings.regexExamples":"Quick examples (click to add)","settings.bubblePreview":"Manga bubble preview","settings.bubbleSample":"This is how translated manga speech bubbles will look!","settings.auto":"Auto","comment.translate":"Translate","comment.translating":"Translating...","comment.showOriginal":"Hide translation","comment.translatedTo":"Translated to","comment.translateError":"Translation failed","sp.backToGallery":"Gallery","sp.fitScreen":"Fit","sp.fitWidth":"Width","sp.fitHeight":"Height","sp.fitOriginal":"Original 1:1","sp.toggleStrip":"Toggle gallery strip","sp.similar":"Show galleries with this image","sp.loadMore":"+ More","sp.loadingStrip":"Loading gallery thumbnails..."},vx={"common.close":"Закрыть","common.save":"Сохранить","common.copy":"Копировать","common.copied":"Скопировано","common.restore":"Восстановить","common.retry":"Повторить","common.language":"Язык","common.lang.auto":"Авто","common.lang.ru":"RU","common.lang.en":"EN","common.updateAvailable":"Доступна","common.install":"Обновить","common.upToDate":"Актуальная версия","common.updateFailed":"Ошибка проверки обновлений","menu.open":"Открыть ExDeck Hub","menu.settings":"Настройки и модули","menu.restore":"Восстановить сессию","menu.copyJson":"Копировать JSON","menu.toEH":"Открыть E-Hentai","menu.toEx":"Открыть ExHentai","menu.checkUpdates":"Проверить обновления","auth.title":"ExDeck","auth.moduleName":"Вход и сессия","auth.moduleDesc":"Автовход, защита кук и синк в инкогнито","auth.login":"Логин","auth.password":"Пароль","auth.signIn":"Войти","auth.forum":"Форум","auth.advanced":"Дополнительно","auth.switchAccount":"Сменить аккаунт","auth.sessionActive":"Сессия активна","auth.importLabel":"Импорт (header / JSON / Netscape)","auth.memberId":"Member ID","auth.igneous":"Igneous","auth.passHash":"Pass hash","auth.autoOpen":"Автооткрытие окна","auth.autoReload":"Автообновление страницы","auth.syncEH":"Синк с E-Hentai","auth.syncEx":"Синк с ExHentai","auth.dotOk":"ExDeck: вход выполнен","auth.dotWarn":"ExDeck: нужен вход","auth.status.manual":"Вход выполнен","auth.status.sad_panda":"Сессия истекла","auth.status.missing_credentials":"Нужен вход","auth.status.unauthenticated_page":"Нужен вход","auth.status.igneous_mystery":"Токен отклонён","auth.status.missing_igneous":"Нет токена","auth.msg.enterCreds":"Введите логин и пароль","auth.msg.verifyOnForum":"Нужна проверка на форуме","auth.msg.badCreds":"Неверный логин или пароль","auth.msg.networkError":"Ошибка сети","auth.msg.done":"Готово","auth.msg.doneNoToken":"Вошёл, но токена нет","auth.msg.imported":"Импортировано","auth.msg.rejectedToken":"Отклонён","auth.msg.badId":"Некорректный ID","auth.msg.badHash":"Некорректный hash","auth.msg.badIgneous":"Недопустимый igneous","auth.msg.saved":"Сохранено","auth.msg.restored":"Восстановлено","settings.title":"Настройки ExDeck","settings.btn":"Настройки","settings.openHub":"Настройки и модули","settings.tab.appearance":"Оформление","settings.tab.modules":"Модули","settings.general":"Общие","settings.shadcn.enable":"Тема shadcn/ui","settings.shadcn.preset":"Пресет темы","settings.shadcn.accent":"Акцент","settings.shadcn.radius":"Скругление","settings.dockPos":"Позиция кнопки в углу","settings.dockPos.br":"Снизу справа","settings.dockPos.bl":"Снизу слева","settings.dockPos.tr":"Сверху справа","settings.dockPos.tl":"Сверху слева","settings.preview.title":"Превью","settings.preview.tag":"female:tag","settings.preview.btn":"Кнопка","settings.accent.theme":"По теме","settings.accent.zinc":"Цинк","settings.accent.blue":"Синий","settings.accent.violet":"Фиолетовый","settings.accent.rose":"Розовый","settings.accent.amber":"Янтарный","settings.accent.emerald":"Изумрудный","settings.accent.cyan":"Бирюзовый","settings.radius.sharp":"2px","settings.radius.small":"5px","settings.radius.default":"8px","settings.radius.round":"12px","settings.modules.locked":"Базовый","settings.modules.active":"Вкл","settings.modules.off":"Выкл","settings.updates.check":"Проверить обновления","mod.ui.shadcn.name":"Тема shadcn/ui","mod.ui.shadcn.desc":"Редизайн ExHentai с пресетами, акцентами и светлыми темами","mod.search.tagSuggest.name":"Подсказки тегов","mod.search.tagSuggest.desc":"Автодополнение, короткие неймспейсы и закладки тегов","ts.bookmarks":"Закладки","ts.tags":"Теги","ts.loading":"Загрузка...","ts.empty":"Ничего не найдено","ts.error":"Не удалось загрузить теги","ts.pin":"В закладки","ts.unpin":"Убрать из закладок","ts.chipsToggle":"Панель чипов тегов","ts.cacheTtl":"Кэш подсказок","ts.clearCache":"Очистить кэш","ts.cacheCleared":"Кэш тегов очищен","ts.copyBookmarks":"Копировать закладки","ts.chipHint":"Клик: - / ~ · Средняя кнопка: удалить","settings.tab.filters":"Фильтры и история","settings.tab.tools":"Инструменты","settings.fullWidth":"Во всю ширину экрана","settings.adsBeGone":"Скрыть рекламу (iframe)","mod.gallery.tracker.name":"Трекер и фильтры","mod.gallery.tracker.desc":"История просмотров, скрытые галереи, regex-фильтры и превью тегов","mod.gallery.autopager.name":"Автоподгрузка и Perks","mod.gallery.autopager.desc":"Бесконечная лента, ленивые миниатюры с паузой на комменты, полная ширина","mod.gallery.enhancer.name":"Улучшатель страниц","mod.gallery.enhancer.desc":"Быстрое избранное, попапы, magnet, превью, MPV и горячие клавиши","mod.reader.comic.name":"Читалка манги","mod.reader.comic.desc":"Полноэкранный ридер: 1/2 страницы, вертикальный режим, RTL/LTR, зум и фильтры","mod.favorites.export.name":"Экспорт избранного","mod.favorites.export.desc":"Сбор и выгрузка избранного в TXT, JSON и CSV","tracker.visited":"Просмотрено","tracker.hidden":"Скрыто","tracker.downloaded":"Скачано","tracker.hideVisited":"Скрыть просм.","tracker.showVisited":"Показать просм.","tracker.showHidden":"Показать скрытые","tracker.hideHidden":"Спрятать скрытые","tracker.filtersOn":"Фильтры вкл","tracker.filtersOff":"Фильтры выкл","tracker.history":"История","tracker.batchOpen":"Открыть пачку","tracker.softHide":"Мягкое скрытие (затемнение вместо удаления)","tracker.filtersEnabled":"Включить фильтры на клиенте","tracker.tagPreview":"Превью тегов при наведении","tracker.minPages":"Минимум страниц","tracker.minRating":"Минимальный рейтинг","tracker.titleRegex":"Regex по названию (по строке)","tracker.uploaderRegex":"Regex по автору (по строке)","tracker.tagRegex":"Regex по тегам (по строке)","tracker.never":"Не открывалось","tracker.hide":"Скрыть","tracker.unhide":"Показать","tracker.delete":"Удалить","tracker.export":"Экспорт","tracker.import":"Импорт","tracker.clear":"Очистить","tracker.openHistory":"Открыть историю","tracker.noRecords":"Записей пока нет","tracker.emptyTitle":"Пусто","tracker.hiddenCount":"Скрыто на странице","tracker.batchOpened":"Открыто галерей","tracker.imported":"Импортировано записей","tracker.cleared":"Список очищен","ap.infiniteList":"Бесконечная прокрутка списков","ap.moreThumbs":"Догрузка миниатюр на странице галереи","ap.commentPause":"Пауза миниатюр при переходе к комментам","ap.prefetchNext":"Предзагрузка следующей страницы","ap.liveUrl":"Обновлять URL при прокрутке","ap.maxPages":"Макс. страниц (0 = без лимита)","ap.page":"Страница","ap.loading":"Загрузка...","ap.paused":"Пауза","ap.done":"Конец","ap.pause":"Пауза","ap.resume":"Продолжить","ap.comments":"Комментарии","ap.top":"Наверх","ap.bottom":"Вниз","ap.prev":"Назад","ap.next":"Далее","ap.loadMore":"Загрузить ещё","enh.quickFav":"Быстрое избранное","enh.betterPopups":"Встроенные попапы (архив, торренты, избранное)","enh.copyMagnet":"Кнопка Magnet для торрентов","enh.quickTorrent":"Сразу качать единственный торрент","enh.torrentTableActions":"Кнопки скачивания и Magnet в таблице торрентов","enh.torrentColActions":"Действия","enh.torrentDl":".torrent","enh.torrentTableToggle":"Кнопки в таблице","enh.jpTitle":"Японский заголовок вкладки","enh.hoverPreview":"Превью миниатюр при наведении","enh.commentLinks":"Кликабельные ссылки в комментариях","enh.altRating":"Рейтинг избранное/оценки","enh.jumpButtons":"Кнопки Вверх / Вниз","enh.openNewTab":"Открывать галереи в новой вкладке","enh.improvedNav":"Доп. ссылки в верхнем меню","enh.dawnReward":"Ежедневная награда Dawn","enh.keyNav":"Навигация клавишами (J/K, стрелки)","enh.mpv":"Улучшения MPV-ридера","enh.galleryTagSearch":"Alt+клик по тегу для поиска","enh.favTitle":"В избранное","enh.favNote":"Заметка (необязательно)","enh.favRemove":"Удалить из избранного","enh.favSaved":"Избранное обновлено","enh.favFailed":"Ошибка избранного","enh.magnet":"Magnet","enh.archive":"Архив","enh.torrents":"Торренты","enh.forums":"Форум","enh.wiki":"Вики","enh.switchEH":"E-Hentai","enh.switchEX":"ExHentai","enh.fitHeight":"По высоте","enh.fitWidth":"По ширине","enh.commentHideUsers":"Скрыть комменты от (CSV)","enh.commentHideKeywords":"Скрыть комменты со словами (CSV)","enh.dawnCollected":"Награда Dawn проверена","enh.archiveBtn":"A","enh.tierMasterwork":"Шедевр","enh.tierExcellent":"Отлично","enh.tierGood":"Хорошо","enh.tierAverage":"Средне","enh.tierLow":"Низкий","reader.launch":"Читать мангу","reader.open":"Открыть ридер","reader.fitScreen":"Вписать в экран","reader.fitOriginal":"Оригинал","reader.mode":"Режим чтения","reader.mode.single":"1 стр.","reader.mode.double":"Разворот","reader.mode.auto":"Авто","reader.mode.vertical":"Лента","reader.dir":"Направление","reader.dir.rtl":"RTL","reader.dir.ltr":"LTR","reader.fit":"Масштаб","reader.fit.contain":"Вписать","reader.fit.width":"По ширине","reader.fit.height":"По высоте","reader.fit.original":"100%","reader.preload":"Предзагрузка стр.","reader.pageFill":"Сдвиг разворота","reader.filters":"Фильтры","reader.brightness":"Яркость","reader.contrast":"Контраст","reader.saturate":"Насыщенность","reader.autoScroll":"Автопрокрутка","reader.fullscreen":"Полный экран","reader.reload":"Перезагрузить","reader.jumpPrompt":"Перейти на страницу","reader.errorRetry":"Ошибка загрузки — нажмите для повтора","reader.quota509":"Достигнут лимит просмотров (509)","reader.resume":"Продолжить со стр.","fav.exportBtn":"Экспорт избранного","fav.title":"Экспорт всего избранного","fav.start":"Старт","fav.stop":"Стоп","fav.delay":"Пауза (мс)","fav.hideTable":"Скрыть таблицу во время сбора","fav.toggleTitles":"Заголовки вкл/выкл","fav.downloadTxt":"TXT","fav.downloadJson":"JSON","fav.downloadCsv":"CSV","fav.idle":"Готово к сбору с текущей страницы","fav.running":"Сбор","fav.stopped":"Остановлено","fav.done":"Готово","fav.warnOffset":"Внимание: сбор пойдёт с текущей страницы","fav.noHits":"На странице нет избранного","fav.items":"шт.","fav.pages":"стр.","antiban.title":"Антибан и лимиты","antiban.profile":"Профиль запросов","antiban.profile.safe":"Осторожный","antiban.profile.balanced":"Баланс","antiban.profile.fast":"Быстрый","antiban.status":"Статус","antiban.ok":"ОК","antiban.cooldown":"Пауза","antiban.reset":"Сбросить","antiban.toast":"Лимит запросов — пауза для защиты от бана","ap.delayMs":"Пауза между стр. (мс)","mod.app.shell.name":"SPA-навигация","mod.app.shell.desc":"Мгновенные переходы с LRU-кэшем (0 запросов на Назад/Вперёд)","shell.refresh":"Обновить страницу (без кэша)","shell.clearCache":"Очистить кэш страниц","shell.cacheCleared":"Кэш страниц очищен","settings.tab.general":"Общие и модули","settings.tab.shell":"SPA-навигация","settings.tab.tagSuggest":"Подсказки тегов","settings.tab.tracker":"Трекер и фильтры","settings.tab.autopager":"Автоподгрузка","settings.tab.enhancer":"Улучшатель страниц","settings.tab.favExport":"Экспорт избранного","tracker.showBar":"Показывать панель трекера","tracker.selectMode":"Выбор","tracker.openSelected":"Открыть выбранные","tracker.hideSelected":"Скрыть выбранные","tracker.showRelativeTime":"Показывать время просмотра","ts.bookmarksManage":"Сохранённые закладки","ts.importBookmarks":"Импорт закладок (JSON)","ts.noBookmarks":"Закладок пока нет (нажмите Alt+B в поиске)","enh.hoverDelayMs":"Задержка превью (мс)","mod.gallery.reader.name":"Просмотрщик (Lightbox)","mod.gallery.reader.desc":"Встроенный ридер на pinus-ui-kit с листанием колесом, ленивым showpage и антибан-префетчем","settings.tab.reader":"Просмотрщик","reader.openBtn":"Читать","reader.resumeBtn":"Продолжить со стр.","reader.lightboxBtn":"Lightbox","reader.interceptThumbs":"Открывать превью галереи в Lightbox","reader.wheelPaging":"Листание колесом мыши","reader.wheelAction":"Колесо мыши","reader.wheelZoom":"Зум","reader.wheelPage":"Страницы","reader.wheelToggleHint":"Колесо: Зум (Shift+колесо листает) / Страницы (Ctrl+колесо зумит)","reader.rtl":"Справа налево (Манга)","reader.prefetchNext":"Префетч след. стр. (0 в Safe)","reader.cacheImages":"Кэшировать изображения (IndexedDB)","reader.clearImageCache":"Очистить кэш изображений","reader.imageCacheCleared":"Кэш изображений очищен","reader.showThumbnails":"Показывать ленту превью","reader.animations":"Анимации","reader.loadingPage":"Загрузка стр.","reader.reloadNl":"Сменить сервер H@H (nl)","reader.openNative":"Открыть нативную страницу","reader.downloadPage":"Скачать / оригинал","reader.rtlToggle":"Режим RTL","reader.safePrefetchNote":"Чтобы не расходовать Image Viewing Limit, префетч ограничен 1 страницей вперёд и автоматически отключается в профиле Safe.","reader.viewMode":"Режим чтения","reader.modeSingle":"Одна","reader.modeDouble":"Разворот","reader.modeScroll":"Лента","reader.modeScrollV":"Верт. лента","reader.modeScrollH":"Гориз. лента","reader.firstPageSingle":"Обложка отдельно (в развороте)","reader.autoWideSingle":"Широкие сканы одной страницей","reader.offsetToggle":"Сдвиг пары (+1)","reader.lensTitle":"Переводчик Chrome Lens","reader.lensEnabled":"Включить переводчик Chrome Lens","reader.lensTargetLang":"Целевой язык","reader.lensSourceLang":"Исходный язык","reader.lensOcrLang":"Язык OCR","reader.lensTileLongImages":"Нарезка длинных стрипов (webtoon)","reader.lensMangaMode":"Режим манги (увеличение облаков)","reader.lensBubbleShape":"Вписывать в форму облака","reader.lensReflowHorizontal":"Перевёрстка гориз. текста","reader.lensMangaBoxGrowth":"Расширение облака","reader.lensMangaMinPx":"Мин. шрифт манги (px)","reader.lensVerticalText":"Вертикальный текст","reader.lensFitToBox":"Уменьшать, чтобы не наезжало","reader.lensKeepMinSize":"Держать мин. размер шрифта","reader.lensLineSpacing":"Межстрочный интервал","reader.lensTextAlign":"Выравнивание текста","reader.lensDrawBackground":"Стирать исходный текст","reader.lensEraseMode":"Режим затирания текста","reader.lensErasePatch":"Патч","reader.lensEraseHull":"Контур (Hull)","reader.lensEraseBlur":"Блюр","reader.lensEraseSolid":"Заливка","reader.lensHullPadding":"Отступ контура (Hull)","reader.lensPatchPadding":"Отступ патча","reader.lensFillColor":"Цвет заливки (hex)","reader.lensFontFamily":"Шрифт","reader.lensFontWeight":"Толщина шрифта","reader.lensTextColor":"Цвет текста (hex)","reader.lensOutlineColor":"Цвет обводки (hex)","reader.lensOutlineScale":"Толщина обводки","reader.lensMinReadablePx":"Мин. читаемый размер (px)","reader.lensSupersample":"Чёткость рендера","reader.lensJpegQuality":"Качество JPEG при загрузке","reader.lensMaxSide":"Макс. сторона при загрузке (px)","reader.lensPersistCache":"Кэш Lens на диске (IndexedDB)","reader.lensResetDefaults":"Сбросить настройки Lens","reader.lensTranslate":"Перевести","reader.lensTranslating":"Перевод...","reader.lensNoText":"Текст для перевода не найден","reader.lensClearCache":"Очистить кэш Lens","reader.lensCacheCleared":"Кэш Lens очищен","reader.panel.title":"Настройки перевода","reader.panel.reset":"Сброс","reader.panel.group.manga":"Манга и облака","reader.panel.group.paragraphs":"Абзацы и перевёрстка","reader.panel.group.erasing":"Затирание текста","reader.panel.group.text":"Типографика и качество","reader.opt.auto":"Авто","reader.opt.on":"Вкл","reader.opt.off":"Выкл","reader.opt.keep":"Оставить верт.","reader.opt.horizontal":"Горизонтально","reader.opt.left":"Слева","reader.opt.center":"По центру","reader.opt.right":"Справа","tx.title":"Переводчик текста (Комментарии)","tx.provider":"Провайдер","tx.language":"Целевой язык","tx.fallback":"Резервные провайдеры при ошибке","tx.fallbackOrder":"Порядок резервных (CSV)","tx.openaiPreset":"Пресет OpenAI","tx.baseUrl":"API Base URL","tx.apiKey":"API Key","tx.model":"Модель","tx.deeplTier":"Тариф DeepL","tag.copy":"Копировать тег","tag.copied":"Тег скопирован","stylus.title":"Предзагрузка без мигания (Stylus)","stylus.desc":"Убирает короткое мигание старого интерфейса до загрузки Tampermonkey (страховка 1.2с).","stylus.install":"Установить в Stylus","stylus.copyUrl":"Копировать URL","settings.example":"Живой пример","settings.regexExamples":"Быстрые примеры (клик для вставки)","settings.bubblePreview":"Предпросмотр облака манги","settings.bubbleSample":"Так будет выглядеть переведённый текст в облаке манги!","settings.auto":"Авто","comment.translate":"Перевести","comment.translating":"Перевод...","comment.showOriginal":"Скрыть перевод","comment.translatedTo":"Перевод на","comment.translateError":"Ошибка перевода","sp.backToGallery":"К галерее","sp.fitScreen":"В экран","sp.fitWidth":"Ширина","sp.fitHeight":"Высота","sp.fitOriginal":"Оригинал 1:1","sp.toggleStrip":"Показать / скрыть ленту превью","sp.similar":"Найти галереи с этой картинкой","sp.loadMore":"+ Ещё","sp.loadingStrip":"Загрузка превью галереи..."},dd="core.lang",Ki=new Set;function ud(){const e=At(dd,"auto");return e==="ru"||e==="en"?e:"auto"}function Vi(e=ud()){return e==="ru"||e==="en"?e:(typeof navigator<"u"&&navigator.language||"en").toLowerCase().startsWith("ru")?"ru":"en"}function yx(e){St(dd,e);for(const t of Ki)try{t()}catch{}try{Ig()}catch{}}function no(e){return Ki.add(e),()=>Ki.delete(e)}function p(e,t){return Vi(t)==="ru"?vx[e]:bx[e]}let pd=!1;function wx(){pd||(pd=!0,zf({prefix:"ehx",strings:{close:()=>p("common.close"),dismiss:()=>p("common.close")},container:()=>document.documentElement}),Eg("dark"))}const mn=new Map,On=[],Gi=[],Yi=new Set;function kx(){for(const e of Yi)try{e()}catch{}}function hd(e){return Yi.add(e),()=>Yi.delete(e)}function Px(e){const t=new Map(e.map(s=>[s.id,s])),n=new Map,r=new Map;for(const s of e)n.set(s.id,0),r.set(s.id,[]);for(const s of e){const i=new Set([...s.requires??[],...s.after??[]]);for(const l of i)!t.has(l)||l===s.id||(r.get(l)?.push(s.id),n.set(s.id,(n.get(s.id)??0)+1))}const o=[];for(const s of e)(n.get(s.id)??0)===0&&o.push(s.id);const a=[];for(;o.length>0;){const s=o.shift();if(s){a.push(s);for(const i of r.get(s)??[]){const l=(n.get(i)??0)-1;n.set(i,l),l===0&&o.push(i)}}}for(const s of e)a.includes(s.id)||a.push(s.id);return a}function Sx(e){mn.clear(),On.length=0;for(const t of e){const n=t.locked?!0:Kt(t.id,"enabled",t.defaultEnabled);mn.set(t.id,{module:t,enabled:n,setupDone:!1,mounted:!1,cleanups:[]})}On.push(...Px(e))}function Cx(){return On.map(e=>mn.get(e)).filter(e=>!!e).map(e=>({id:e.module.id,name:e.module.name(),description:e.module.description?e.module.description():"",enabled:e.enabled,locked:!!e.module.locked}))}function an(e){return mn.get(e)?.enabled??!1}function fd(e,t,n){return e.sites&&!e.sites.includes(t)?!1:e.pages==="any"?!0:e.pages.includes(n)}function Xi(e,t,n){return{moduleId:e.module.id,site:t,page:n,onCleanup(r){e.cleanups.push(r)}}}function Pr(e,t,n){try{n()}catch(r){$f(e,`${t} failed`,r)}}function Ex(){const e=ft(),t=cr();for(const n of On){const r=mn.get(n);!r||!r.enabled||fd(r.module,e,t)&&r.module.early&&Pr(n,"early",()=>r.module.early?.())}}function Ji(e){const t=ft(),n=e??cr();for(const r of On){const o=mn.get(r);if(!o)continue;const a=o.enabled&&fd(o.module,t,n);if(a&&!o.mounted){if(o.module.styles){const i=typeof o.module.styles=="function"?o.module.styles():o.module.styles;i.trim()&&bt(`ehx-mod-${r}`,i)}const s=Xi(o,t,n);!o.setupDone&&o.module.setup&&(Pr(r,"setup",()=>o.module.setup?.(s)),o.setupDone=!0),o.module.mount&&Pr(r,"mount",()=>o.module.mount?.(s)),o.mounted=!0}else if(a&&o.mounted&&o.module.update){const s=Xi(o,t,n);Pr(r,"update",()=>o.module.update?.(s))}else!a&&o.mounted&&gd(o,t,n)}}function gd(e,t,n){for(;e.cleanups.length>0;){const r=e.cleanups.pop();r&&Pr(e.module.id,"cleanup",r)}if(e.module.unmount){const r=Xi(e,t,n);Pr(e.module.id,"unmount",()=>e.module.unmount?.(r))}e.mounted=!1}function md(e){const t=ft(),n=e??cr();for(let r=On.length-1;r>=0;r-=1){const o=On[r];if(!o)continue;const a=mn.get(o);!a||!a.mounted||a.module.persistent||gd(a,t,n)}}function Tx(e){md(e),Ji(e),da()}function xd(e,t){const n=mn.get(e);!n||n.module.locked||(n.enabled=t,Tt(e,"enabled",t),Ji(),da(),kx())}function da(){for(;Gi.length>0;)Lf(Gi.pop()??null);for(const e of On){const t=mn.get(e);if(!(!t||!t.enabled||!t.module.menuCommands))for(const n of t.module.menuCommands())Gi.push(Tf(n.label(),()=>void n.action()))}}const Zi="core.updateCache.v1",Lx=1440*60*1e3,$x="https://api.github.com/repos/bropines/exhentai-auth-userscript/releases/latest",ua="https://github.com/bropines/exhentai-auth-userscript/releases/latest/download/exdeck.user.js";function _d(e){return e.trim().replace(/^v/i,"").split(".").map(t=>Number.parseInt(t,10)||0)}function Mx(e,t){const n=_d(e),r=_d(t),o=Math.max(n.length,r.length);for(let a=0;a<o;a+=1){const s=n[a]??0,i=r[a]??0;if(s!==i)return s>i}return!1}function Qi(e,t){return{currentVersion:t,latestVersion:e.latestVersion,hasUpdate:Mx(e.latestVersion,t),downloadUrl:e.downloadUrl||ua,releaseUrl:e.releaseUrl||ua}}function Ax(e="2.0.3"){const t=At(Zi,null);return!t||typeof t.checkedAt!="number"?null:Qi(t,e)}async function es(e=!1,t="2.0.3"){const n=At(Zi,null);if(!e&&n&&typeof n.checkedAt=="number"&&Date.now()-n.checkedAt<Lx)return Qi(n,t);try{const r=await Wt({method:"GET",url:$x,headers:{Accept:"application/vnd.github+json"},withCredentials:!1,timeout:1e4});if(r.status!==200)return null;const o=JSON.parse(r.responseText),a=(o.tag_name??"").replace(/^v/i,"").trim();if(!a)return null;const s=o.assets?.find(l=>l.name==="exdeck.user.js")??o.assets?.find(l=>l.name==="exhentai-auth.user.js"),i={checkedAt:Date.now(),latestVersion:a,downloadUrl:s?.browser_download_url||ua,releaseUrl:o.html_url||ua};return St(Zi,i),Qi(i,t)}catch{return null}}const pa=new Map;function ts(e,t){return pa.set(e,t),()=>{pa.get(e)===t&&pa.delete(e)}}function ns(e){for(const[t,n]of pa)if(t!==e)try{n()}catch{}}const Nx={safe:{pageIntervalMs:2e3,apiIntervalMs:600,jitterMaxMs:500,maxPerMinute:18,maxConcurrent:1},balanced:{pageIntervalMs:1200,apiIntervalMs:450,jitterMaxMs:350,maxPerMinute:28,maxConcurrent:1},fast:{pageIntervalMs:750,apiIntervalMs:300,jitterMaxMs:200,maxPerMinute:40,maxConcurrent:1}},bd="core.queue.profile",vd="core.queue.lastReqTs",yd="core.queue.reqWindow",rs="core.queue.cooldownUntil",os="core.queue.strikeState",wd=6e4,Ix=15*6e4,zx=6e4,Rx=3e5,Dx=15e3;class sn extends Error{retryAfterMs;constructor(t,n){const r=Math.max(1,Math.ceil(t/1e3));super(n??`Rate limited by server (retry after ${r}s)`),this.name="RateLimitError",this.retryAfterMs=Math.max(0,t)}}const Ox=/Your IP address has been temporarily banned|This IP address has been temporarily banned|excessive pageloads|excessive request rate|opening pages too fast|temporarily banned|509\.gif|Image Viewing Limit|slow down/i,Jn=[],as=new Set;let is=0,Bx=0,kd=0,ro=null,Pd=0;function Sd(e){return e==="safe"||e==="balanced"||e==="fast"}function ha(){const e=At(bd,"balanced");return Sd(e)?e:"balanced"}function Hx(e){Sd(e)&&(St(bd,e),ss(),ao())}function Cd(){return Nx[ha()]}function Fx(e){return e.length<6e3&&Ox.test(e)}function Ux(e,t){return e===429||e===503||e===509||Fx(t)}function Ed(e){const t=At(yd,[]);if(!Array.isArray(t))return[];const n=e-wd;return t.filter(r=>typeof r=="number"&&Number.isFinite(r)&&r>n).sort((r,o)=>r-o)}function qx(e){kd=e,St(vd,e);const t=Ed(e);t.push(e),St(yd,t)}function jx(){const e=At(rs,0);return typeof e=="number"&&Number.isFinite(e)?e:0}function oo(){const e=jx()-Date.now();return e>0?e:0}function Ct(){return oo()>0}function ss(){for(const e of as)try{e()}catch{}}function ls(e){return as.add(e),()=>{as.delete(e)}}function Td(){ro!==null&&(clearTimeout(ro),ro=null)}function Ld(e){for(Td();Jn.length>0;)Jn.shift()?.reject(e)}function Wx(e){const t=Date.now();if(t-Pd<Dx)return;Pd=t;const n=Math.max(1,Math.ceil(e/1e3));jl("queue",`Rate limit detected — pausing requests for ${n}s`);try{we({title:`${p("antiban.toast")} (${n}s)`,variant:"destructive",duration:6e3})}catch{}}function Kx(e){const t=Date.now();let n;{const o=At(os,{}),a=typeof o?.count=="number"&&Number.isFinite(o.count)?o.count:0,s=typeof o?.lastAt=="number"&&Number.isFinite(o.lastAt)?o.lastAt:0,i=t-s>Ix?1:a+1;St(os,{count:i,lastAt:t}),n=Math.min(Rx,zx*2**(i-1))}St(rs,t+n);const r=new sn(n);return Ld(r),ss(),Wx(n),n}function Vx(){St(rs,0),St(os,{count:0,lastAt:0}),ss(),ao()}function $d(e){Td(),ro=setTimeout(()=>{ro=null,ao()},Math.max(10,e))}function ao(){if(Jn.length===0)return;const e=oo();if(e>0){Ld(new sn(e));return}const t=Cd();if(is>=t.maxConcurrent)return;const n=Date.now(),r=Ed(n);if(r.length>=t.maxPerMinute&&r[0]!==void 0){const d=r[0]+wd-n+150;if(d>0){$d(d);return}}Jn.sort((d,u)=>u.priority-d.priority||d.seq-u.seq);const o=Jn[0];if(!o)return;const a=At(vd,0),s=Math.max(kd,typeof a=="number"&&Number.isFinite(a)?a:0),i=o.opts.kind==="api"?t.apiIntervalMs:t.pageIntervalMs,l=Math.max(0,i+o.jitterMs-(n-s));if(l>0){$d(l);return}Jn.shift(),is+=1,qx(n),Wt({method:o.opts.method??"GET",url:o.opts.url,headers:o.opts.headers,data:o.opts.data,withCredentials:o.opts.withCredentials??!0,timeout:o.opts.timeout??15e3}).then(d=>{const u=d.responseText||"";if(Ux(d.status,u)){const c=Kx(),h=Math.max(1,Math.ceil(c/1e3)),g=d.status>=400?`Rate limited by server (HTTP ${d.status}, retry after ${h}s)`:void 0;o.reject(new sn(c,g));return}o.resolve({status:d.status,text:u,finalUrl:d.finalUrl||o.opts.url})}).catch(d=>{o.reject(d instanceof Error?d:new Error("Request failed"))}).finally(()=>{is-=1,ao()})}function ut(e){const t=oo();if(t>0)return Promise.reject(new sn(t));const n=Cd(),r=n.jitterMaxMs>0?Math.floor(Math.random()*n.jitterMaxMs):0;return new Promise((o,a)=>{Jn.push({opts:e,priority:e.priority??5,seq:++Bx,jitterMs:r,resolve:o,reject:a}),ao()})}function ln(e){return new DOMParser().parseFromString(e,"text/html")}const Md=20,Gx=300*1e3,Yx=900*1e3,cs="ehx-nav-progress",Xx=new Set(["galleryList","favorites","galleryDetail","torrents","toplist","uconfig","mytags"]);class Jx{constructor(t=Md){this.maxEntries=t}map=new Map;get(t,n=Date.now()){const r=this.map.get(t);if(!r)return null;const o=r.page==="galleryDetail"?Yx:Gx;return n-r.cachedAt>o?(this.map.delete(t),null):(this.map.delete(t),this.map.set(t,r),r)}put(t){for(this.map.delete(t.url),this.map.set(t.url,t);this.map.size>this.maxEntries;){const n=this.map.keys().next().value;if(n===void 0)break;this.map.delete(n)}}updateScroll(t,n){const r=this.map.get(t);r&&(r.scrollY=n)}delete(t){return this.map.delete(t)}clear(){this.map.clear()}get size(){return this.map.size}}const io=new Jx(Md),fa=new Set;let so=0;function Zx(){return io.size}function Qx(){io.clear()}function Ad(e,t){try{const n=t??(typeof location<"u"?location.href:void 0),r=n?new URL(e,n):new URL(e);return r.hash="",r.toString()}catch{return null}}function Sr(e,t){const n=typeof location<"u"?location:void 0;if(!n)return!1;let r;try{r=new URL(e,n.origin+n.pathname+n.search)}catch{return!1}if(r.protocol!=="https:"||r.origin!==n.origin)return!1;const o=ft(r.hostname);if(o!=="exhentai"&&o!=="ehentai"||Kl({pathname:r.pathname})||/[?&](?:inline_set=|logout\b|act=Login\b)/i.test(r.search))return!1;const a=cr({hostname:r.hostname,pathname:r.pathname,search:r.search});return Xx.has(a)}function ga(e){let t=document.getElementById(cs);e?(t||(t=document.createElement("div"),t.id=cs,t.setAttribute("data-ehx-persist","1"),t.style.cssText="position:fixed;top:0;left:0;height:2px;width:0;z-index:2147483640;background:var(--ehx-primary,#3b82f6);transition:width 220ms ease,opacity 180ms ease;pointer-events:none;",document.documentElement.appendChild(t)),t.style.opacity="1",t.style.width="30%",requestAnimationFrame(()=>{t&&(t.style.width="78%")})):t&&(t.style.width="100%",t.style.opacity="0",setTimeout(()=>{t&&t.style.opacity==="0"&&(t.style.width="0")},220))}function e_(e){return!!(/kokomade|sadpanda/i.test(e)&&e.length<4e3||/bounce_login\.php/i.test(e)&&!/id="nb"/i.test(e))}function t_(e,t,n){const r=[],o=[];for(const s of Array.from(t.querySelectorAll("script"))){const i=s.getAttribute("src");if(i){try{const d=new URL(i,e).toString();d.includes("/z/")&&r.push(d)}catch{}continue}const l=s.textContent?.trim()??"";l&&(l.includes("messageID")||l.includes("__ehxUserscriptLoaded")||l.length>25e3||o.push(l))}const a=t.body.cloneNode(!0);for(const s of Array.from(a.querySelectorAll('script, #ehx-root, [data-ehx-persist="1"]')))s.remove();return{url:e,title:t.title,bodyHtml:a.innerHTML,page:n,scrollY:0,cachedAt:Date.now(),scripts:r,inlineScripts:o}}function n_(){for(const e of Array.from(document.querySelectorAll("script[src]")))e.src&&fa.add(e.src)}async function r_(e){fa.has(e)||(fa.add(e),await new Promise(t=>{const n=document.createElement("script");n.src=e,n.async=!1,n.onload=()=>t(),n.onerror=()=>{fa.delete(e),t()},(document.head??document.documentElement).appendChild(n)}))}async function o_(e){for(const n of e.scripts)await r_(n);if(e.inlineScripts.some(n=>n.includes("rangebar"))){const n=document.getElementById("rangebar");n&&(n.textContent="")}for(const n of e.inlineScripts)try{const r=document.createElement("script");r.textContent=n,document.body.appendChild(r),r.remove()}catch(r){jl("nav",`inline script hydration skipped: ${String(r)}`)}if(e.page==="mytags"){const n=window;try{n.jscolor?.install?.()}catch{}}}function a_(e){const t=document.body;if(!t)return;const n=[];for(const a of Array.from(t.childNodes))a instanceof HTMLElement&&(a.id==="ehx-root"||a.getAttribute("data-ehx-persist")==="1")||n.push(a);for(const a of n)t.removeChild(a);const r=document.createElement("template");r.innerHTML=e;const o=document.getElementById("ehx-root");o&&o.parentNode===t?t.insertBefore(r.content,o):t.appendChild(r.content)}function i_(){typeof document>"u"||!document.body||n_()}async function lo(e,t={}){const n=Ad(e);if(!n||!Sr(n))return location.href=e,!1;const r=Ad(location.href);r&&io.updateScroll(r,window.scrollY);const o=++so;let a=t.forceRefresh?null:io.get(n);if(!a){ga(!0);try{const s=await ut({method:"GET",url:n,priority:15,kind:"page",timeout:2e4});if(o!==so)return!1;if(s.status<200||s.status>=300||e_(s.text))return ga(!1),location.href=e,!1;const i=ln(s.text),l=new URL(n),d=cr({hostname:l.hostname,pathname:l.pathname,search:l.search});a=t_(n,i,d),io.put(a)}catch(s){return o!==so?!1:(ga(!1),s instanceof sn?(we({title:p("antiban.toast"),variant:"destructive"}),!1):(location.href=e,!1))}ga(!1)}return o!==so||(md(),t.pushState!==!1&&history.pushState({ehxSpa:!0,url:n},a.title,e),document.title=a.title,a_(a.bodyHtml),await o_(a),o!==so)?!1:(Tx(a.page),t.restoreScroll?window.scrollTo({top:a.scrollY,behavior:"auto"}):window.scrollTo({top:0,behavior:"auto"}),window.dispatchEvent(new CustomEvent("ehx:soft-nav",{detail:{url:n,page:a.page}})),!0)}function s_(){i_();const e=r=>{if(r.defaultPrevented||r.button!==0||r.ctrlKey||r.metaKey||r.shiftKey||r.altKey)return;const a=r.target?.closest("table.ptt td, table.ptb td");if(!a||a.classList.contains("ptds")||a.classList.contains("ptdd"))return;const s=a.querySelector("a[href]");s&&Sr(s.href)&&(r.preventDefault(),r.stopImmediatePropagation(),lo(s.href,{pushState:!0}))},t=r=>{if(r.defaultPrevented||r.button!==0||r.ctrlKey||r.metaKey||r.shiftKey||r.altKey)return;const a=r.target?.closest("a[href]");if(!a||a.hasAttribute("download")||a.target&&a.target!=="_self")return;const s=a.getAttribute("onclick")?.trim()??"";if(s&&!/^return\s+false;?$/i.test(s))return;const i=a.getAttribute("href")??"";if(!(!i||i.startsWith("#")||/^javascript:/i.test(i))&&Sr(a.href)){try{const l=new URL(a.href);if(l.hash&&l.origin===location.origin&&l.pathname===location.pathname&&l.search===location.search)return}catch{return}r.preventDefault(),lo(a.href,{pushState:!0})}},n=()=>{Sr(location.href)?lo(location.href,{pushState:!1,restoreScroll:!0}):location.reload()};return document.addEventListener("click",e,!0),document.addEventListener("click",t),window.addEventListener("popstate",n),()=>{document.removeEventListener("click",e,!0),document.removeEventListener("click",t),window.removeEventListener("popstate",n),document.getElementById(cs)?.remove()}}const Me=":where(:not(#ehx-root, #ehx-root *, .ehx-scope, .ehx-scope *, .ehx-tokens, .ehx-tokens *))",l_=`
/* ==========================================================================
   Base & Typography
   ========================================================================== */

:root {
  background-color: var(--ehx-background);
  color: var(--ehx-foreground);
  font-family: var(--ehx-font);
  scrollbar-color: var(--ehx-border) var(--ehx-background);
  scrollbar-width: thin;
}

[data-ehx-replaced="1"] {
  display: none !important;
}

body {
  background-color: var(--ehx-background);
  color: var(--ehx-foreground);
  font-family: var(--ehx-font);
  font-size: 13px;
  line-height: 1.5;
  margin: 0;
  padding: 0 0 32px;
  text-align: left;
  -webkit-font-smoothing: antialiased;
  -moz-osx-font-smoothing: grayscale;
}

a${Me} {
  color: var(--ehx-link);
  text-decoration: none;
  transition: color 150ms ease, opacity 150ms ease;
}

a${Me}:hover {
  text-decoration: underline;
  text-underline-offset: 3px;
}

hr${Me} {
  border: none;
  border-top: 1px solid var(--ehx-border);
  margin: 14px 0;
}

input${Me}:not([type="checkbox"]):not([type="radio"]):not([type="submit"]):not([type="button"]):not([type="reset"]):not([type="image"]):not([type="file"]),
select${Me},
textarea${Me} {
  background-color: var(--ehx-background);
  color: var(--ehx-foreground);
  border: 1px solid var(--ehx-input);
  border-radius: var(--ehx-radius);
  font-family: var(--ehx-font);
  font-size: 13px;
  margin: 0;
  top: 0;
  padding: 6px 10px;
  outline: none;
  box-sizing: border-box;
  transition: border-color 150ms ease, box-shadow 150ms ease, background-color 150ms ease;
}

input[type="file"]${Me} {
  color: var(--ehx-foreground);
  font-family: var(--ehx-font);
  font-size: 12px;
}

input[type="file"]${Me}::file-selector-button {
  background-color: var(--ehx-secondary);
  color: var(--ehx-foreground);
  border: 1px solid var(--ehx-border);
  border-radius: var(--ehx-radius);
  padding: 5px 12px;
  margin-right: 10px;
  cursor: pointer;
  font-family: var(--ehx-font);
  font-size: 12px;
  font-weight: 500;
  transition: background-color 150ms ease, border-color 150ms ease;
}

input[type="file"]${Me}::file-selector-button:hover {
  background-color: var(--ehx-accent);
  border-color: var(--ehx-ring);
}

select${Me} {
  appearance: none;
  -webkit-appearance: none;
  padding: 6px 28px 6px 10px;
  background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='12' height='12' viewBox='0 0 24 24' fill='none' stroke='%23a1a1aa' stroke-width='2.2' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpath d='m6 9 6 6 6-6'/%3E%3C/svg%3E");
  background-repeat: no-repeat;
  background-position: right 8px center;
  background-size: 12px 12px;
  cursor: pointer;
}

select${Me} option,
select${Me} optgroup {
  background-color: var(--ehx-popover);
  color: var(--ehx-popover-foreground);
}

input${Me}:not([type="checkbox"]):not([type="radio"]):not([type="submit"]):not([type="button"]):not([type="reset"]):not([type="image"]):not([type="file"]):hover,
select${Me}:hover,
textarea${Me}:hover {
  border-color: var(--ehx-ring) !important;
  background-color: var(--ehx-background) !important;
}

input${Me}:not([type="checkbox"]):not([type="radio"]):not([type="submit"]):not([type="button"]):not([type="reset"]):not([type="image"]):not([type="file"]):focus,
select${Me}:focus,
textarea${Me}:focus {
  border-color: var(--ehx-ring) !important;
  background-color: var(--ehx-background) !important;
  box-shadow: 0 0 0 2px color-mix(in srgb, var(--ehx-ring) 25%, transparent);
}

input${Me}:disabled,
select${Me}:disabled,
textarea${Me}:disabled {
  opacity: 0.5;
  cursor: not-allowed;
}

input${Me}::placeholder,
textarea${Me}::placeholder {
  color: var(--ehx-muted-foreground);
}

input[type="checkbox"]${Me},
input[type="radio"]${Me} {
  appearance: none;
  -webkit-appearance: none;
  display: inline-grid;
  place-content: center;
  width: 16px;
  height: 16px;
  min-width: 16px;
  min-height: 16px;
  margin: 0;
  top: 0;
  padding: 0;
  vertical-align: middle;
  background-color: var(--ehx-background);
  border: 1px solid color-mix(in srgb, var(--ehx-primary) 55%, var(--ehx-input));
  cursor: pointer;
  box-sizing: border-box;
  transition: background-color 150ms ease, border-color 150ms ease, box-shadow 150ms ease;
}

input[type="checkbox"]${Me} {
  border-radius: 4px;
}

input[type="radio"]${Me} {
  border-radius: 9999px;
}

input[type="checkbox"]${Me}:checked {
  background-color: var(--ehx-primary);
  border-color: var(--ehx-primary);
  background-image: var(--ehx-check);
  background-repeat: no-repeat;
  background-position: center;
  background-size: 12px 12px;
}

input[type="radio"]${Me}:checked {
  border-color: var(--ehx-primary);
  background-image: radial-gradient(circle, var(--ehx-primary) 0 4px, transparent 4.5px);
  background-repeat: no-repeat;
  background-position: center;
}

input[type="checkbox"]${Me}:focus-visible,
input[type="radio"]${Me}:focus-visible {
  outline: none;
  box-shadow: 0 0 0 2px color-mix(in srgb, var(--ehx-ring) 35%, transparent);
}

input[type="checkbox"]${Me}:disabled,
input[type="radio"]${Me}:disabled {
  opacity: 0.45;
  cursor: not-allowed;
}

body label.lc,
body label.lr {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  cursor: pointer;
  vertical-align: middle;
  position: relative;
  width: auto;
  height: auto;
  margin: 2px 10px 2px 0;
  padding-left: 0;
  text-indent: 0;
}

body label.lc > span,
body label.lr > span {
  display: none;
}

body label.lc > input[type="checkbox"],
body label.lc > input[type="radio"],
body label.lr > input[type="checkbox"],
body label.lr > input[type="radio"] {
  display: inline-grid;
  flex-shrink: 0;
  opacity: 1;
  position: static !important;
  width: 16px;
  height: 16px;
  margin: 0;
}

body label.lc > input[type="checkbox"]:disabled,
body label.lc > input[type="radio"]:disabled,
body label.lr > input[type="checkbox"]:disabled,
body label.lr > input[type="radio"]:disabled {
  opacity: 0.45;
  cursor: not-allowed;
}

button${Me}:not(.jscolor):not(.ehx-hero-star-half):not(.ehx-cmt-btn):not(.ehx-sp-btn):not(.ehx-sp-seg-btn):not(.ehx-sp-more-btn):not(.ehx-seg-btn):not(.ehx-tt-btn):not(.ehx-tt-toggle):not(.ehx-tag-copy-btn),
input[type="submit"]${Me},
input[type="button"]${Me},
input[type="reset"]${Me} {
  background-color: var(--ehx-secondary);
  color: var(--ehx-secondary-foreground);
  border: 1px solid var(--ehx-border);
  border-radius: var(--ehx-radius);
  font-family: var(--ehx-font);
  font-size: 13px;
  font-weight: 500;
  margin: 0;
  padding: 6px 12px;
  cursor: pointer;
  line-height: 1.3;
  transition: background-color 150ms ease, border-color 150ms ease, color 150ms ease, box-shadow 150ms ease;
}

button${Me}:not(.jscolor):not(.ehx-hero-star-half):not(.ehx-cmt-btn):not(.ehx-sp-btn):not(.ehx-sp-seg-btn):not(.ehx-sp-more-btn):not(.ehx-seg-btn):not(.ehx-tt-btn):not(.ehx-tt-toggle):not(.ehx-tag-copy-btn):enabled:hover,
input[type="submit"]${Me}:enabled:hover,
input[type="button"]${Me}:enabled:hover,
input[type="reset"]${Me}:enabled:hover {
  background-color: var(--ehx-accent) !important;
  color: var(--ehx-accent-foreground) !important;
  border-color: var(--ehx-ring) !important;
}

button${Me}:not(.jscolor):not(.ehx-hero-star-half):not(.ehx-cmt-btn):not(.ehx-sp-btn):not(.ehx-sp-seg-btn):not(.ehx-sp-more-btn):not(.ehx-seg-btn):not(.ehx-tt-btn):not(.ehx-tt-toggle):not(.ehx-tag-copy-btn):enabled:active,
input[type="submit"]${Me}:enabled:active,
input[type="button"]${Me}:enabled:active,
input[type="reset"]${Me}:enabled:active {
  background: var(--ehx-accent) !important;
  border-color: var(--ehx-ring) !important;
}

button${Me}:not(.jscolor):not(.ehx-hero-star-half):not(.ehx-cmt-btn):not(.ehx-sp-btn):not(.ehx-sp-seg-btn):not(.ehx-sp-more-btn):not(.ehx-seg-btn):not(.ehx-tt-btn):not(.ehx-tt-toggle):not(.ehx-tag-copy-btn):focus-visible,
input[type="submit"]${Me}:focus-visible,
input[type="button"]${Me}:focus-visible {
  outline: none;
  background-color: var(--ehx-accent) !important;
  border-color: var(--ehx-ring) !important;
  box-shadow: 0 0 0 2px color-mix(in srgb, var(--ehx-ring) 35%, transparent);
}

button${Me}:not(.ehx-hero-star-half):not(.ehx-sp-btn):not(.ehx-sp-seg-btn):not(.ehx-sp-more-btn):not(.ehx-seg-btn):not(.ehx-tt-btn):not(.ehx-tt-toggle):not(.ehx-tag-copy-btn):disabled,
input[type="submit"]${Me}:disabled,
input[type="button"]${Me}:disabled,
input[type="reset"]${Me}:disabled {
  opacity: 0.45 !important;
  cursor: not-allowed !important;
  background-color: var(--ehx-secondary) !important;
  color: var(--ehx-muted-foreground) !important;
  border-color: var(--ehx-border) !important;
}

:root::-webkit-scrollbar,
::-webkit-scrollbar {
  width: 10px;
  height: 10px;
}

:root::-webkit-scrollbar-track,
::-webkit-scrollbar-track {
  background: var(--ehx-background);
}

:root::-webkit-scrollbar-thumb,
::-webkit-scrollbar-thumb {
  background: var(--ehx-border);
  border-radius: 9999px;
  border: 2px solid var(--ehx-background);
}

:root::-webkit-scrollbar-thumb:hover,
::-webkit-scrollbar-thumb:hover {
  background: var(--ehx-muted-foreground);
}

div.dp {
  color: var(--ehx-muted-foreground);
  font-size: 12px;
  margin: 16px auto 8px;
  text-align: center;
}

div.dp a {
  color: var(--ehx-muted-foreground);
}

div.dp a:hover {
  color: var(--ehx-link);
}

:root[data-ehx-fw="1"] #gdt,
:root[data-ehx-fw="1"] div.ido,
:root[data-ehx-fw="1"] #outer,
:root[data-ehx-fw="1"] #searchbox,
:root[data-ehx-fw="1"] #fsdiv,
:root[data-ehx-fw="1"] .ido > .nosel,
:root[data-ehx-fw="1"] .searchnav,
:root[data-ehx-fw="1"] #rangebar,
:root[data-ehx-fw="1"] table.itg,
:root[data-ehx-fw="1"] .itg.gld,
:root[data-ehx-fw="1"] .ehx-hero,
:root[data-ehx-fw="1"] .ehx-gtoolbar,
:root[data-ehx-fw="1"] div.gtb,
:root[data-ehx-fw="1"] #gdo,
:root[data-ehx-fw="1"] #cdiv,
:root[data-ehx-fw="1"] #lb,
:root[data-ehx-fw="1"] #m,
:root[data-ehx-fw="1"] div.ido > form[action*="favorites.php"],
:root[data-ehx-fw="1"] #torrentform,
:root[data-ehx-fw="1"] #outer > div > form:has(h2) {
  max-width: none;
}

:root[data-ehx-fw="1"] #gdt,
:root[data-ehx-fw="1"] div.ido {
  margin-left: 16px;
  margin-right: 16px;
}

/* ==========================================================================
   Custom Shadcn-style Select Dropdown
   ========================================================================== */

button.ehx-select-trigger {
  display: inline-flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  min-width: 112px;
  height: 32px;
  padding: 0 10px;
  border-radius: var(--ehx-radius);
  border: 1px solid var(--ehx-input);
  background-color: var(--ehx-background);
  color: var(--ehx-foreground);
  font-family: var(--ehx-font);
  font-size: 12px;
  font-weight: 500;
  line-height: 1;
  white-space: nowrap;
  cursor: pointer;
  box-sizing: border-box;
  transition: border-color 150ms ease, background-color 150ms ease, box-shadow 150ms ease;
}

button.ehx-select-trigger:hover:enabled {
  border-color: var(--ehx-ring) !important;
  background-color: var(--ehx-secondary) !important;
}

button.ehx-select-trigger:focus-visible,
button.ehx-select-trigger[aria-expanded="true"] {
  outline: none;
  border-color: var(--ehx-ring) !important;
  box-shadow: 0 0 0 2px color-mix(in srgb, var(--ehx-ring) 25%, transparent);
}

button.ehx-select-trigger:disabled {
  opacity: 0.5;
  cursor: not-allowed;
}

.ehx-select-label {
  overflow: hidden;
  text-overflow: ellipsis;
}

.ehx-select-chevron {
  display: inline-flex;
  align-items: center;
  flex-shrink: 0;
  opacity: 0.7;
}

.ehx-select-menu {
  position: fixed;
  z-index: 2147483000;
  overflow-y: auto;
  overflow-x: hidden;
  padding: 4px;
  border-radius: var(--ehx-radius);
  border: 1px solid var(--ehx-border);
  background-color: var(--ehx-popover);
  color: var(--ehx-popover-foreground);
  box-shadow: var(--ehx-shadow);
  font-family: var(--ehx-font);
  font-size: 12px;
  box-sizing: border-box;
}

.ehx-select-group {
  padding: 5px 8px 3px;
  font-size: 10px;
  font-weight: 600;
  text-transform: uppercase;
  letter-spacing: 0.04em;
  color: var(--ehx-muted-foreground);
}

button.ehx-select-option {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
  width: 100%;
  padding: 6px 8px;
  border: none !important;
  border-radius: calc(var(--ehx-radius) - 2px);
  background: transparent !important;
  color: var(--ehx-popover-foreground) !important;
  font-family: var(--ehx-font);
  font-size: 12px;
  font-weight: 400;
  text-align: left;
  cursor: pointer;
  box-sizing: border-box;
}

button.ehx-select-option:hover:enabled,
button.ehx-select-option[data-active="1"]:enabled {
  background-color: var(--ehx-accent) !important;
  color: var(--ehx-accent-foreground) !important;
}

button.ehx-select-option[data-selected="1"] {
  font-weight: 600;
}

button.ehx-select-option:disabled {
  opacity: 0.45;
  cursor: not-allowed;
}

.ehx-select-check {
  display: inline-flex;
  align-items: center;
  flex-shrink: 0;
  color: var(--ehx-primary);
}

.ehx-select-preview {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 32px;
  height: 22px;
  flex-shrink: 0;
  border-radius: 4px;
  border: 1px solid var(--ehx-border);
  background-color: var(--ehx-background);
  color: var(--ehx-muted-foreground);
  overflow: hidden;
  transition: border-color 140ms ease, color 140ms ease;
}

.ehx-select-preview--sm {
  width: 22px;
  height: 16px;
}

.ehx-select-preview--sm svg {
  width: 20px;
  height: 14px;
}

button.ehx-select-option:hover:enabled .ehx-select-preview,
button.ehx-select-option[data-selected="1"] .ehx-select-preview {
  border-color: var(--ehx-primary);
  color: var(--ehx-primary);
}

.ehx-select-opt-main {
  display: flex;
  flex-direction: column;
  flex: 1 1 auto;
  min-width: 0;
  gap: 1px;
  line-height: 1.2;
}

.ehx-select-opt-hint {
  font-size: 10px;
  font-weight: 400;
  color: var(--ehx-muted-foreground);
}
`,c_=`
/* ==========================================================================
   Favorites Page (/favorites.php)
   ========================================================================== */

.ido > .nosel {
  display: grid;
  grid-template-columns: repeat(5, minmax(0, 1fr));
  gap: 6px;
  width: 100%;
  max-width: 1220px;
  margin: 0 auto 10px !important;
  padding: 10px 12px;
  background-color: var(--ehx-card);
  border: 1px solid var(--ehx-border);
  border-radius: var(--ehx-radius);
  box-sizing: border-box;
}

@media (max-width: 820px) {
  .ido > .nosel {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
}

.ido > .nosel > br,
.ido > .nosel > .c {
  display: none;
}

.ido > .nosel > .fp,
.ido > .nosel > .fps {
  float: none;
  width: auto;
  min-width: 0;
  height: auto;
  min-height: 30px;
  margin: 0;
  padding: 5px 10px;
  display: grid;
  grid-template-columns: 16px minmax(0, 1fr) auto;
  align-items: center;
  gap: 7px;
  cursor: pointer;
  background-color: var(--ehx-background);
  border: 1px solid var(--ehx-border);
  border-radius: var(--ehx-radius);
  color: var(--ehx-foreground);
  box-sizing: border-box;
  transition: background-color 120ms ease, border-color 120ms ease;
}

.ido > .nosel > .fp:hover {
  background-color: var(--ehx-accent);
  border-color: var(--ehx-ring);
}

.ido > .nosel > .fps {
  background-color: var(--ehx-secondary);
  border-color: var(--ehx-ring);
  font-weight: 600;
}

.ido > .nosel > .fp > div,
.ido > .nosel > .fps > div {
  float: none;
  width: auto;
  height: auto;
  margin: 0;
  padding: 0;
  line-height: 1.3;
  min-width: 0;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.ido > .nosel > .fp > div.i,
.ido > .nosel > .fps > div.i {
  grid-column: 1;
  grid-row: 1;
  width: 16px;
  height: 16px;
}

.ido > .nosel > .fp > div:nth-child(3),
.ido > .nosel > .fps > div:nth-child(3) {
  grid-column: 2;
  grid-row: 1;
  font-size: 12px;
  text-align: left;
}

.ido > .nosel > .fp > div:first-child,
.ido > .nosel > .fps > div:first-child {
  grid-column: 3;
  grid-row: 1;
  font-size: 11px;
  color: var(--ehx-muted-foreground);
  font-variant-numeric: tabular-nums;
}

.ido > .nosel > .ehx-fav-nosel-actions {
  grid-column: 1 / -1;
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: center;
  gap: 8px;
  margin-top: 2px;
}

.ido > .nosel .fp:not(:has(.i)),
.ido > .nosel .ehx-fav-export-btn {
  grid-column: 1 / -1;
  justify-self: center;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  min-height: 30px;
  height: 30px;
  margin: 0;
  padding: 0 14px;
  font-size: 12px;
  font-weight: 500;
  line-height: 1;
  color: var(--ehx-foreground);
  background-color: var(--ehx-secondary);
  border: 1px solid var(--ehx-border);
  border-radius: var(--ehx-radius);
  box-sizing: border-box;
  cursor: pointer;
  transition: background-color 120ms ease, border-color 120ms ease;
}

.ido > .nosel .fp:not(:has(.i)):hover,
.ido > .nosel .ehx-fav-export-btn:hover {
  background-color: var(--ehx-accent);
  border-color: var(--ehx-ring);
}

div.ido > div:has(> form[action*="favorites.php"]) {
  width: 100% !important;
  max-width: 1220px !important;
  margin: 0 auto 10px !important;
  padding: 0 !important;
  text-align: left !important;
  box-sizing: border-box;
}

div.ido form[action*="favorites.php"] {
  width: 100%;
  margin: 0;
  padding: 8px 12px;
  background-color: var(--ehx-card);
  border: 1px solid var(--ehx-border);
  border-radius: var(--ehx-radius);
  box-sizing: border-box;
}

div.ido form[action*="favorites.php"] > div {
  display: flex !important;
  flex-wrap: wrap;
  align-items: center;
  gap: 6px;
  margin: 0 !important;
  width: 100%;
  box-sizing: border-box;
}

div.ido form[action*="favorites.php"] .ehx-ts-box,
div.ido form[action*="favorites.php"] input[type="text"] {
  flex: 1 1 280px;
  min-width: 0;
  max-width: none !important;
  margin: 0 !important;
}

div.ido form[action*="favorites.php"] input[type="submit"],
div.ido form[action*="favorites.php"] input[type="button"] {
  flex: 0 0 auto;
  height: 32px;
  margin: 0 !important;
}

div.ido form[action*="favorites.php"] input[type="submit"] {
  background-color: var(--ehx-primary);
  color: var(--ehx-primary-foreground);
  border-color: var(--ehx-primary);
}

#favform {
  background: transparent;
  border: none;
  padding: 0;
  margin: 0;
}

#favact {
  display: inline-flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: flex-end;
  gap: 6px;
}

#favsel {
  padding-left: 24px;
  background-position: 6px center;
  background-repeat: no-repeat;
}

.favnote {
  background-color: var(--ehx-secondary);
  border: 1px solid var(--ehx-border);
  border-radius: calc(var(--ehx-radius) - 2px);
  color: var(--ehx-foreground);
  padding: 4px 8px;
  margin-top: 4px;
  font-size: 12px;
}

table.itg td.glfe {
  width: 34px;
  padding: 10px 8px !important;
  vertical-align: top;
  border-left: none !important;
  text-align: center;
}

table.itg td.glfe label.lc {
  margin: 0 !important;
  justify-content: center;
}
`,d_=`
/* ==========================================================================
   Gallery Detail Page (#gdt, #cdiv, .c1)
   ========================================================================== */

table.itg.glte td.tc {
  white-space: nowrap;
}

#gdt {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(195px, 1fr));
  gap: 12px;
  justify-items: center;
  align-items: center;
  background-color: var(--ehx-card);
  border: 1px solid var(--ehx-border);
  border-radius: var(--ehx-radius);
  max-width: 1220px;
  width: auto;
  margin: 14px auto;
  padding: 14px;
  box-sizing: border-box;
}

#gdt.gt100 {
  grid-template-columns: repeat(auto-fill, minmax(110px, 1fr));
}

#gdt.gt200 {
  grid-template-columns: repeat(auto-fill, minmax(205px, 1fr));
}

#gdt > .c {
  display: none;
}

#gdt .gdtm > div,
#gdt .gdtl img,
#gdt > a > div {
  border-radius: calc(var(--ehx-radius) - 2px);
  border: 1px solid var(--ehx-border);
  transition: border-color 150ms ease, box-shadow 150ms ease;
}

#gdt .gdtm > div:hover,
#gdt .gdtl:hover img,
#gdt > a:hover > div {
  border-color: var(--ehx-ring);
  box-shadow: 0 0 0 1px var(--ehx-ring);
}

div.gtb {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 8px;
  max-width: 1220px;
  width: auto;
  margin: 12px auto;
  color: var(--ehx-foreground);
  box-sizing: border-box;
}

p.gpc {
  color: var(--ehx-muted-foreground);
  font-size: 12px;
  margin: 6px 0;
}

/* ==========================================================================
   Comments (#cdiv, .c1–.c8)
   ========================================================================== */

#cdiv {
  display: block;
  background-color: var(--ehx-card);
  border: 1px solid var(--ehx-border);
  border-radius: var(--ehx-radius);
  max-width: 1220px;
  width: auto;
  height: auto;
  margin: 14px auto;
  padding: 14px 16px;
  box-sizing: border-box;
}

#cdiv > a[name] {
  display: block;
  height: 0;
  overflow: hidden;
}

.c1 {
  background-color: var(--ehx-background);
  border: 1px solid var(--ehx-border);
  border-radius: var(--ehx-radius);
  margin: 0 0 10px;
  padding: 0;
  width: auto;
  overflow: hidden;
  box-sizing: border-box;
}

.c2 {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: flex-start;
  gap: 8px;
  background-color: var(--ehx-secondary);
  border: none;
  border-bottom: 1px solid var(--ehx-border);
  padding: 7px 14px;
  margin: 0;
  height: auto;
  min-height: 0;
}

.c2 > .c {
  display: none;
}

.c3,
.c4,
.c5 {
  float: none;
  width: auto;
  height: auto;
  background: transparent;
  border: none;
  padding: 0;
  margin: 0;
  display: inline-flex;
  align-items: center;
  gap: 6px;
  color: var(--ehx-muted-foreground);
  font-size: 12px;
}

.c3 {
  margin-right: auto;
}

.c4 {
  gap: 5px;
}

.c4 a[href] {
  display: inline-flex;
  align-items: center;
  padding: 2px 9px;
  border: 1px solid var(--ehx-border);
  border-radius: 999px;
  background-color: var(--ehx-background);
  color: var(--ehx-foreground);
  font-size: 11px;
  font-weight: 600;
  text-decoration: none;
  transition: background-color 140ms ease, border-color 140ms ease, color 140ms ease;
}

.c4 a[href]:hover {
  background-color: var(--ehx-accent);
  border-color: var(--ehx-ring);
  text-decoration: none;
}

.c4 a[id^="comment_vote_up_"],
.c4 a[onclick*="vote_comment_up"],
.c4 a[onclick*=", 1)"] {
  color: #4ade80;
  border-color: rgba(74, 222, 128, 0.35);
  background-color: rgba(74, 222, 128, 0.08);
}

.c4 a[id^="comment_vote_up_"]:hover,
.c4 a[onclick*="vote_comment_up"]:hover,
.c4 a[onclick*=", 1)"]:hover {
  background-color: rgba(74, 222, 128, 0.2);
  border-color: rgba(74, 222, 128, 0.65);
}

.c4 a[id^="comment_vote_down_"],
.c4 a[onclick*="vote_comment_down"],
.c4 a[onclick*=", -1)"] {
  color: #f87171;
  border-color: rgba(248, 113, 113, 0.35);
  background-color: rgba(248, 113, 113, 0.08);
}

.c4 a[id^="comment_vote_down_"]:hover,
.c4 a[onclick*="vote_comment_down"]:hover,
.c4 a[onclick*=", -1)"]:hover {
  background-color: rgba(248, 113, 113, 0.2);
  border-color: rgba(248, 113, 113, 0.65);
}

.c5 {
  padding: 2px 9px;
  border-radius: 999px;
  background-color: var(--ehx-background);
  border: 1px solid var(--ehx-border);
  font-weight: 600;
  font-variant-numeric: tabular-nums;
}

.ehx-cmt-translate-btn {
  display: inline-flex;
  align-items: center;
  gap: 4px;
  padding: 2px 9px;
  border-radius: 999px;
  border: 1px solid var(--ehx-border);
  background-color: var(--ehx-background);
  color: var(--ehx-muted-foreground);
  font-family: var(--ehx-font);
  font-size: 11px;
  font-weight: 500;
  cursor: pointer;
  transition: background-color 140ms ease, color 140ms ease, border-color 140ms ease;
}

.ehx-cmt-translate-btn:hover {
  background-color: var(--ehx-accent);
  border-color: var(--ehx-ring);
  color: var(--ehx-foreground);
}

.ehx-cmt-translated {
  margin: 0 14px 12px;
  padding: 10px 12px;
  border-left: 3px solid var(--ehx-primary);
  border-radius: 0 calc(var(--ehx-radius) - 2px) calc(var(--ehx-radius) - 2px) 0;
  background-color: color-mix(in srgb, var(--ehx-secondary) 70%, transparent);
  color: var(--ehx-foreground);
  font-size: 13px;
  line-height: 1.55;
  white-space: pre-wrap;
  word-break: break-word;
}

.ehx-cmt-translated-head {
  font-size: 10px;
  font-weight: 600;
  text-transform: uppercase;
  letter-spacing: 0.04em;
  color: var(--ehx-muted-foreground);
  margin-bottom: 4px;
}

.c6 {
  padding: 12px 14px;
  color: var(--ehx-foreground);
  font-size: 13px;
  line-height: 1.55;
  word-break: break-word;
}

.c7,
.c8 {
  padding: 0 14px 10px;
  margin: 0;
  color: var(--ehx-muted-foreground);
  font-size: 11px;
}

#postnewcomment {
  display: flex;
  justify-content: center;
  margin-top: 12px;
}

#postnewcomment a {
  display: inline-flex;
  align-items: center;
  padding: 6px 14px;
  background-color: var(--ehx-secondary);
  border: 1px solid var(--ehx-border);
  border-radius: var(--ehx-radius);
  color: var(--ehx-foreground);
  font-weight: 500;
}

#postnewcomment a:hover {
  background-color: var(--ehx-accent);
  border-color: var(--ehx-ring);
  text-decoration: none;
}


#formdiv {
  background-color: var(--ehx-background);
  border: 1px solid var(--ehx-border);
  border-radius: var(--ehx-radius);
  color: var(--ehx-foreground);
  width: 100% !important;
  max-width: none !important;
  padding: 0 !important;
  margin: 12px 0 0 !important;
  overflow: hidden;
  box-sizing: border-box !important;
  text-align: left;
  transition: border-color 140ms ease, box-shadow 140ms ease;
}

#formdiv:focus-within {
  border-color: var(--ehx-ring);
  box-shadow: 0 0 0 1px color-mix(in srgb, var(--ehx-ring) 45%, transparent);
}

#formdiv form {
  display: flex;
  flex-direction: column;
  align-items: stretch;
  gap: 0;
  width: 100% !important;
  max-width: none !important;
  margin: 0 !important;
  padding: 0 !important;
  box-sizing: border-box !important;
}

.ehx-comment-toolbar {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: flex-start;
  gap: 4px;
  width: 100% !important;
  max-width: none !important;
  margin: 0 !important;
  padding: 6px 10px;
  border: none;
  border-bottom: 1px solid var(--ehx-border);
  border-radius: 0;
  background-color: color-mix(in srgb, var(--ehx-secondary) 75%, var(--ehx-background));
  box-sizing: border-box !important;
}

.ehx-cmt-sep {
  width: 1px;
  height: 16px;
  background-color: var(--ehx-border);
  margin: 0 4px;
}

.ehx-cmt-footer-meta {
  display: inline-flex;
  align-items: center;
  gap: 10px;
  font-size: 11px;
  color: var(--ehx-muted-foreground);
  font-variant-numeric: tabular-nums;
}

.ehx-cmt-hint {
  display: inline-flex;
  align-items: center;
  gap: 3px;
}

.ehx-cmt-hint kbd {
  display: inline-flex;
  align-items: center;
  padding: 1px 5px;
  border-radius: 4px;
  border: 1px solid var(--ehx-border);
  background-color: var(--ehx-background);
  color: var(--ehx-muted-foreground);
  font-family: var(--ehx-font);
  font-size: 10px;
  font-weight: 500;
  line-height: 1.3;
}

.ehx-cmt-btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  min-width: 28px;
  height: 26px;
  padding: 0 8px;
  border-radius: calc(var(--ehx-radius) - 3px);
  border: 1px solid transparent;
  background: transparent;
  color: var(--ehx-muted-foreground);
  font-family: var(--ehx-font);
  font-size: 12px;
  font-weight: 500;
  cursor: pointer;
  transition: background-color 120ms ease, color 120ms ease, border-color 120ms ease;
}

.ehx-cmt-btn:hover {
  background-color: var(--ehx-accent);
  border-color: var(--ehx-border);
  color: var(--ehx-foreground);
}

.ehx-cmt-b { font-weight: 700; }
.ehx-cmt-i { font-style: italic; }
.ehx-cmt-u { text-decoration: underline; }
.ehx-cmt-s { text-decoration: line-through; }

#formdiv textarea {
  background-color: transparent !important;
  color: var(--ehx-foreground);
  border: none !important;
  border-radius: 0 !important;
  box-shadow: none !important;
  width: 100% !important;
  min-height: 120px;
  max-width: 100%;
  resize: vertical;
  font-size: 13px;
  line-height: 1.55;
  padding: 12px 14px;
  box-sizing: border-box;
  outline: none;
}

#formdiv p {
  border-top: 1px solid var(--ehx-border);
  margin: 0 !important;
  padding: 8px 12px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
  background-color: color-mix(in srgb, var(--ehx-secondary) 55%, transparent);
  box-sizing: border-box;
}

#formdiv input[type="submit"] {
  background-color: var(--ehx-primary);
  color: var(--ehx-primary-foreground);
  border-color: var(--ehx-primary);
  padding: 6px 16px;
  margin: 0;
  margin-left: auto;
  font-weight: 600;
}

#formdiv input[type="submit"]:enabled:hover {
  background-color: color-mix(in srgb, var(--ehx-primary) 88%, var(--ehx-background)) !important;
  color: var(--ehx-primary-foreground) !important;
  border-color: var(--ehx-primary) !important;
}

/* ==========================================================================
   Gallery Hero & Unified Gallery Toolbar
   ========================================================================== */

.ehx-hero {
  display: grid;
  grid-template-columns: auto minmax(0, 1fr);
  gap: 20px;
  align-items: start;
  max-width: 1220px;
  margin: 16px auto;
  padding: 18px;
  text-align: left;
  background-color: var(--ehx-card);
  border: 1px solid var(--ehx-border);
  border-radius: var(--ehx-radius);
  box-sizing: border-box;
}

@media (max-width: 820px) {
  .ehx-hero {
    grid-template-columns: 1fr;
  }

  .ehx-hero-cover {
    margin: 0 auto;
  }
}

.ehx-hero-cover {
  width: 240px;
  max-width: 100%;
  border-radius: calc(var(--ehx-radius) - 2px);
  overflow: hidden;
  border: 1px solid var(--ehx-border);
  background-color: var(--ehx-background);
}

.ehx-hero-cover-img {
  display: block;
  width: 100%;
  height: auto;
  max-height: 360px;
  object-fit: cover;
  cursor: zoom-in;
}

.ehx-hero-main {
  display: flex;
  flex-direction: column;
  gap: 12px;
  min-width: 0;
}

.ehx-hero-head {
  display: flex;
  flex-direction: column;
  gap: 4px;
}

.ehx-hero-title {
  margin: 0;
  font-size: 19px;
  font-weight: 600;
  line-height: 1.3;
  color: var(--ehx-foreground);
  overflow-wrap: anywhere;
}

.ehx-hero-jp {
  margin: 0;
  font-size: 13px;
  color: var(--ehx-muted-foreground);
  overflow-wrap: anywhere;
}

.ehx-hero-head-meta {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 8px;
  margin-top: 2px;
  font-size: 12px;
  color: var(--ehx-muted-foreground);
}

.ehx-hero-head-meta .cs,
.ehx-hero-head-meta .cn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: auto;
  height: auto;
  padding: 2px 9px;
  margin: 0;
}

.ehx-hero-uploader {
  display: inline-flex;
  align-items: center;
  gap: 5px;
  padding: 2px 9px;
  border-radius: 9999px;
  border: 1px solid var(--ehx-border);
  background-color: var(--ehx-background);
  font-size: 12px;
}

.ehx-hero-uploader-k {
  color: var(--ehx-muted-foreground);
  font-size: 11px;
}

.ehx-hero-uploader a {
  color: var(--ehx-foreground);
  font-weight: 500;
}

.ehx-hero-actions {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 8px;
  padding: 10px 0;
  border-top: 1px solid var(--ehx-border);
  border-bottom: 1px solid var(--ehx-border);
}

.ehx-hero-btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  height: 30px;
  padding: 0 11px;
  border-radius: var(--ehx-radius);
  border: 1px solid var(--ehx-border);
  background-color: var(--ehx-secondary);
  color: var(--ehx-foreground);
  font-family: var(--ehx-font);
  font-size: 12px;
  font-weight: 500;
  cursor: pointer;
  white-space: nowrap;
  transition: background-color 140ms ease, border-color 140ms ease;
}

.ehx-hero-btn:hover {
  background-color: var(--ehx-accent);
  border-color: var(--ehx-ring);
}

.ehx-hero-btn--fav {
  gap: 6px;
  background-color: color-mix(in srgb, #f43f5e 16%, var(--ehx-secondary));
  border-color: color-mix(in srgb, #f43f5e 45%, var(--ehx-border));
}

.ehx-hero-btn--fav:hover {
  background-color: color-mix(in srgb, #f43f5e 26%, var(--ehx-secondary)) !important;
  border-color: #f43f5e !important;
}

.ehx-hero-btn--archive {
  background-color: color-mix(in srgb, var(--ehx-primary) 16%, var(--ehx-secondary));
  border-color: color-mix(in srgb, var(--ehx-primary) 42%, var(--ehx-border));
}

.ehx-hero-btn--torrent {
  background-color: color-mix(in srgb, #10b981 14%, var(--ehx-secondary));
  border-color: color-mix(in srgb, #10b981 38%, var(--ehx-border));
}

.ehx-hero-btn--muted {
  opacity: 0.65;
}

.ehx-hero-btn--danger:hover {
  background-color: color-mix(in srgb, var(--ehx-danger) 16%, transparent) !important;
  border-color: color-mix(in srgb, var(--ehx-danger) 55%, var(--ehx-border)) !important;
  color: var(--ehx-danger) !important;
}

.ehx-hero-fav-dot {
  width: 8px;
  height: 8px;
  border-radius: 9999px;
  flex-shrink: 0;
}

.ehx-hero-stars {
  display: inline-flex;
  align-items: center;
  gap: 1px;
}

.ehx-hero-star {
  position: relative;
  display: inline-block;
  font-size: 17px;
  line-height: 1;
  background: linear-gradient(
    90deg,
    #f59e0b 0 var(--ehx-star-pct, 0%),
    color-mix(in srgb, var(--ehx-muted-foreground) 35%, transparent) var(--ehx-star-pct, 0%) 100%
  );
  -webkit-background-clip: text;
  background-clip: text;
  color: transparent;
}

.ehx-hero-star-half {
  position: absolute;
  top: 0;
  bottom: 0;
  width: 50%;
  min-width: 0 !important;
  padding: 0 !important;
  margin: 0 !important;
  border: none !important;
  border-radius: 0 !important;
  box-shadow: none !important;
  background: transparent !important;
  cursor: pointer;
}

.ehx-hero-star-half--l {
  left: 0;
}

.ehx-hero-star-half--r {
  right: 0;
}

.ehx-hero-notice {
  padding: 8px 12px;
  border-radius: calc(var(--ehx-radius) - 2px);
  border: 1px solid color-mix(in srgb, var(--ehx-warning) 45%, var(--ehx-border));
  background-color: color-mix(in srgb, var(--ehx-warning) 12%, var(--ehx-background));
  color: var(--ehx-foreground);
  font-size: 12px;
}

.ehx-tag-popover {
  position: absolute;
  z-index: 40;
  display: inline-flex;
  align-items: center;
  gap: 4px;
  padding: 4px 6px;
  border-radius: var(--ehx-radius);
  border: 1px solid var(--ehx-border);
  background-color: var(--ehx-popover);
  box-shadow: var(--ehx-shadow);
}

.ehx-tag-pop-btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  height: 24px;
  padding: 0 8px;
  border-radius: calc(var(--ehx-radius) - 2px);
  border: 1px solid var(--ehx-border);
  background-color: var(--ehx-secondary);
  color: var(--ehx-foreground);
  font-family: var(--ehx-font);
  font-size: 11px;
  font-weight: 500;
  text-decoration: none;
  cursor: pointer;
  white-space: nowrap;
}

.ehx-tag-pop-btn:hover {
  background-color: var(--ehx-accent) !important;
  border-color: var(--ehx-ring) !important;
  text-decoration: none;
}

.ehx-tag-pop-btn--up {
  color: var(--ehx-success);
}

.ehx-tag-pop-btn--dn {
  color: var(--ehx-danger);
}

.ehx-hero-btn--primary {
  background-color: var(--ehx-primary);
  border-color: var(--ehx-primary);
  color: var(--ehx-primary-foreground);
}

.ehx-hero-btn--ghost {
  background-color: var(--ehx-background);
  border: 1px solid var(--ehx-border);
  color: var(--ehx-muted-foreground);
  font-size: 12px;
  font-weight: 500;
  height: 28px;
  padding: 0 10px;
}

.ehx-hero-btn--ghost:hover {
  background-color: var(--ehx-secondary);
  border-color: var(--ehx-ring);
  color: var(--ehx-foreground);
}

.ehx-hero-mod-links {
  display: inline-flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 6px;
  margin-left: auto;
}

.ehx-hero-rating {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  padding: 0 10px;
  height: 30px;
  border-radius: var(--ehx-radius);
  border: 1px solid var(--ehx-border);
  background-color: var(--ehx-background);
  font-size: 12px;
  font-weight: 600;
  color: var(--ehx-foreground);
  font-variant-numeric: tabular-nums;
}

.ehx-hero-rating-count {
  color: var(--ehx-muted-foreground);
  font-weight: 400;
}

.ehx-hero-rating-badge {
  padding: 2px 7px;
  border-radius: 9999px;
  font-size: 11px;
  font-weight: 600;
  border: 1px solid var(--ehx-border);
  background-color: var(--ehx-secondary);
  color: var(--ehx-foreground);
}

.ehx-hero-rating-badge--masterwork,
.ehx-hero-rating-badge--excellent {
  border-color: color-mix(in srgb, var(--ehx-success) 45%, transparent);
  background-color: color-mix(in srgb, var(--ehx-success) 16%, transparent);
  color: var(--ehx-success);
}

.ehx-hero-rating-badge--average {
  border-color: color-mix(in srgb, var(--ehx-warning) 45%, transparent);
  background-color: color-mix(in srgb, var(--ehx-warning) 16%, transparent);
  color: var(--ehx-warning);
}

.ehx-hero-rating-badge--low {
  border-color: color-mix(in srgb, var(--ehx-danger) 45%, transparent);
  background-color: color-mix(in srgb, var(--ehx-danger) 16%, transparent);
  color: var(--ehx-danger);
}

.ehx-hero-action-links {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 6px;
}

.ehx-hero-meta {
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
}

.ehx-hero-chip {
  display: inline-flex;
  align-items: center;
  gap: 5px;
  padding: 3px 8px;
  border-radius: calc(var(--ehx-radius) - 2px);
  border: 1px solid var(--ehx-border);
  background-color: var(--ehx-background);
  font-size: 11px;
  line-height: 1.4;
}

.ehx-hero-chip-k {
  color: var(--ehx-muted-foreground);
  font-weight: 500;
}

.ehx-hero-chip-v {
  color: var(--ehx-foreground);
  font-weight: 500;
}

.ehx-hero-tags {
  display: flex;
  flex-direction: column;
  gap: 6px;
}

.ehx-hero-tagrow {
  display: flex;
  align-items: flex-start;
  gap: 8px;
}

.ehx-hero-tagns {
  flex: 0 0 68px;
  font-size: 11px;
  font-weight: 600;
  color: var(--ehx-muted-foreground);
  padding-top: 3px;
  text-align: left;
  white-space: nowrap;
}

.ehx-hero-taglist {
  position: relative;
  flex: 1 1 auto;
  display: flex;
  flex-wrap: wrap;
  gap: 5px;
  min-width: 0;
}

.ehx-hero-tag {
  display: inline-flex;
  align-items: center;
  padding: 2px 9px;
  border-radius: 9999px;
  border: 1px solid var(--ehx-border);
  background-color: var(--ehx-secondary);
  color: var(--ehx-secondary-foreground);
  font-size: 11px;
  font-weight: 500;
  line-height: 1.45;
  text-decoration: none;
  transition: filter 120ms ease, border-color 120ms ease;
}

.ehx-hero-tag:hover {
  filter: brightness(1.15);
  border-color: currentColor;
  text-decoration: none;
}

.ehx-hero-tag.tup {
  color: var(--ehx-success);
}

.ehx-hero-tag.tdn {
  color: var(--ehx-danger);
  text-decoration: line-through;
}

.ehx-hero-tagform {
  grid-column: 1 / -1;
  display: flex;
  align-items: center;
  gap: 8px;
  padding-top: 12px;
  border-top: 1px solid var(--ehx-border);
}

.ehx-hero-taginput {
  flex: 1 1 auto;
  min-width: 0;
  height: 32px;
  padding: 0 10px;
  border-radius: var(--ehx-radius);
  border: 1px solid var(--ehx-input);
  background-color: var(--ehx-background);
  color: var(--ehx-foreground);
  font-family: var(--ehx-font);
  font-size: 12px;
}

.ehx-gtoolbar {
  display: grid;
  grid-template-columns: 1fr auto 1fr;
  align-items: center;
  gap: 10px;
  max-width: 1220px;
  margin: 12px auto;
  padding: 8px 12px;
  text-align: left;
  background-color: var(--ehx-card);
  border: 1px solid var(--ehx-border);
  border-radius: var(--ehx-radius);
  box-sizing: border-box;
}

@media (max-width: 820px) {
  .ehx-gtoolbar {
    display: flex;
    flex-wrap: wrap;
    justify-content: center;
  }
}

.ehx-gtoolbar-count {
  justify-self: start;
  font-size: 12px;
  color: var(--ehx-muted-foreground);
  white-space: nowrap;
}

.ehx-gtb-pages {
  justify-self: center;
  display: inline-flex;
  align-items: center;
  gap: 4px;
}

.ehx-gtb-page {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  min-width: 30px;
  height: 28px;
  padding: 0 9px;
  border-radius: calc(var(--ehx-radius) - 2px);
  border: 1px solid color-mix(in srgb, var(--ehx-foreground) 16%, var(--ehx-border));
  background-color: var(--ehx-background);
  color: var(--ehx-foreground);
  font-size: 12px;
  font-weight: 500;
  text-decoration: none;
  cursor: pointer;
  transition: background-color 120ms ease, border-color 120ms ease;
}

.ehx-gtb-page:hover {
  background-color: var(--ehx-accent);
  border-color: var(--ehx-ring);
  text-decoration: none;
}

.ehx-gtb-page--active {
  background-color: color-mix(in srgb, var(--ehx-foreground) 12%, var(--ehx-secondary));
  border-color: var(--ehx-ring);
  box-shadow: inset 0 -2px 0 var(--ehx-primary);
  color: var(--ehx-foreground);
  font-weight: 600;
}

.ehx-gtb-page--disabled {
  opacity: 0.6;
  cursor: default;
  pointer-events: none;
}

.ehx-gtoolbar-controls {
  justify-self: end;
  display: inline-flex;
  align-items: center;
  gap: 8px;
}

.ehx-seg-track {
  display: inline-flex;
  align-items: center;
  gap: 2px;
  padding: 2px;
  border-radius: var(--ehx-radius);
  border: 1px solid var(--ehx-border);
  background-color: var(--ehx-background);
}

.ehx-seg-btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  height: 24px;
  padding: 0 9px;
  border-radius: calc(var(--ehx-radius) - 2px);
  border: 1px solid transparent;
  background: transparent;
  color: var(--ehx-muted-foreground);
  font-family: var(--ehx-font);
  font-size: 11px;
  font-weight: 500;
  cursor: pointer;
  white-space: nowrap;
  transition: background-color 120ms ease, color 120ms ease, border-color 120ms ease;
}

.ehx-seg-btn:hover {
  color: var(--ehx-foreground);
  background-color: color-mix(in srgb, var(--ehx-accent) 60%, transparent);
}

.ehx-seg-btn--active {
  background-color: var(--ehx-primary);
  border-color: var(--ehx-primary);
  color: var(--ehx-primary-foreground);
  font-weight: 600;
}

.ehx-seg-btn--active:hover {
  background-color: color-mix(in srgb, var(--ehx-primary) 90%, var(--ehx-background));
  border-color: var(--ehx-primary);
  color: var(--ehx-primary-foreground);
}

.ehx-seg-btn--disabled {
  opacity: 0.4;
  cursor: default;
  pointer-events: none;
}

#bar3 {
  background-color: var(--ehx-card);
  border: 1px solid var(--ehx-border);
  border-radius: var(--ehx-radius);
  box-shadow: var(--ehx-shadow);
}

div.gm[data-ehx-replaced="1"],
div.gtb[data-ehx-replaced="1"],
#gdo[data-ehx-replaced="1"] {
  display: none;
}
`,u_=`
/* ==========================================================================
   Gallery List Views (table.itg, .gltc, .glte, .gltm, .gld, .gl1t)
   ========================================================================== */

table.itg,
table.itg.glte,
table.itg.gltc,
table.itg.gltm {
  width: 100%;
  max-width: 1220px;
  background-color: var(--ehx-card);
  border: 1px solid var(--ehx-border);
  border-radius: var(--ehx-radius);
  border-collapse: separate;
  border-spacing: 0;
  margin: 12px auto;
  box-sizing: border-box;
}

table.itg > tbody > tr > th,
table.itg > thead > tr > th {
  background-color: var(--ehx-secondary);
  color: var(--ehx-muted-foreground);
  font-size: 11px;
  font-weight: 600;
  text-transform: uppercase;
  letter-spacing: 0.04em;
  padding: 9px 10px;
  border-bottom: 1px solid var(--ehx-border);
  text-align: left;
}

table.itg > tbody > tr:first-child > th:first-child,
table.itg > tbody > tr:first-child > td:first-child,
table.itg > thead > tr:first-child > th:first-child {
  border-top-left-radius: calc(var(--ehx-radius) - 1px);
}

table.itg > tbody > tr:first-child > th:last-child,
table.itg > tbody > tr:first-child > td:last-child,
table.itg > thead > tr:first-child > th:last-child {
  border-top-right-radius: calc(var(--ehx-radius) - 1px);
}

table.itg > tbody > tr:last-child > td:first-child {
  border-bottom-left-radius: calc(var(--ehx-radius) - 1px);
}

table.itg > tbody > tr:last-child > td:last-child {
  border-bottom-right-radius: calc(var(--ehx-radius) - 1px);
}

table.itg > tbody > tr {
  background-color: transparent;
  transition: background-color 120ms ease;
}

table.itg > tbody > tr:nth-child(even) {
  background-color: color-mix(in srgb, var(--ehx-secondary) 35%, transparent);
}

table.itg > tbody > tr:hover {
  background-color: var(--ehx-accent);
}

table.itg > tbody > tr > td {
  border-bottom: 1px solid var(--ehx-border);
  padding: 8px 10px;
  color: var(--ehx-foreground);
  vertical-align: middle;
}

table.itg.glte > tbody > tr > td {
  vertical-align: top;
}

table.itg a:hover .gt,
table.itg a:hover .gtl,
table.itg a:hover .gtw {
  text-decoration: none;
}

table.itg a:hover,
.gl2e a,
.gl2e a:hover,
.gl4e a,
.gl4e a:hover,
.gl3c a:hover,
.gl3m a:hover,
.glname a:hover {
  text-decoration: none !important;
}

.gl2e > div > a,
.gl3c > a,
.gl3m > a {
  cursor: default;
}

.gl4e td.tc,
.gl2e a:hover td.tc {
  color: var(--ehx-muted-foreground);
  text-decoration: none !important;
  cursor: default;
}

.gl4e .glink,
.gl3c .glink,
.gl3m .glink {
  display: inline-block;
  cursor: pointer;
}

.gl4e .glink:hover,
.gl3c .glink:hover,
.gl3m .glink:hover {
  color: var(--ehx-link);
  text-decoration: underline !important;
  text-underline-offset: 3px;
}

.gl2e > div {
  display: flex;
  align-items: stretch;
  gap: 0;
}

.gl3e {
  position: static !important;
  display: flex !important;
  flex-direction: column;
  align-items: center;
  gap: 6px;
  width: 136px !important;
  min-width: 136px;
  flex-shrink: 0;
  padding: 10px 8px !important;
  box-sizing: border-box;
  border-right: 1px solid var(--ehx-border);
  color: var(--ehx-muted-foreground);
  font-size: 12px;
}

.gl3e > div {
  position: static !important;
  top: auto !important;
  left: auto !important;
  width: auto !important;
  height: auto !important;
  margin: 0 !important;
}

.gl3e > .ir {
  width: 80px !important;
  height: 16px !important;
}

.gl3e > .gldown,
.gldown {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 4px;
  width: auto !important;
  height: auto !important;
  margin: 0;
  padding: 0;
  background: none !important;
}

.gldown img {
  display: none !important;
}

.gldown > a {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 24px;
  height: 24px;
  border-radius: 6px;
  border: 1px solid rgba(16, 185, 129, 0.42);
  background-color: rgba(16, 185, 129, 0.14);
  color: #34d399;
  text-decoration: none;
  box-sizing: border-box;
  transition: background-color 140ms ease, border-color 140ms ease, color 140ms ease, transform 120ms ease;
}

.gldown > a::before {
  content: "";
  width: 14px;
  height: 14px;
  background-color: currentColor;
  -webkit-mask: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='black' stroke-width='2.4' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpath d='M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4'/%3E%3Cpolyline points='7 10 12 15 17 10'/%3E%3Cline x1='12' y1='15' x2='12' y2='3'/%3E%3C/svg%3E") center / 14px 14px no-repeat;
  mask: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='black' stroke-width='2.4' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpath d='M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4'/%3E%3Cpolyline points='7 10 12 15 17 10'/%3E%3Cline x1='12' y1='15' x2='12' y2='3'/%3E%3C/svg%3E") center / 14px 14px no-repeat;
}

.gldown > a:hover {
  background-color: #10b981;
  border-color: #10b981;
  color: #052e16;
  transform: translateY(-1px);
  text-decoration: none;
}

.gldown:not(:has(a))::before {
  content: "";
  display: inline-block;
  width: 24px;
  height: 24px;
  border-radius: 6px;
  border: 1px solid var(--ehx-border);
  background-color: var(--ehx-secondary);
  opacity: 0.35;
  box-sizing: border-box;
  background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='%23a1a1aa' stroke-width='2.2' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpath d='M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4'/%3E%3Cpolyline points='7 10 12 15 17 10'/%3E%3Cline x1='12' y1='15' x2='12' y2='3'/%3E%3C/svg%3E");
  background-repeat: no-repeat;
  background-position: center;
  background-size: 13px 13px;
}

.gl3e .ehx-tr-meta {
  margin-top: auto;
  padding-top: 6px;
}

.gl4e {
  flex: 1 1 auto;
  min-width: 0;
  padding: 10px 14px !important;
  box-sizing: border-box;
}

.gl3e a {
  color: var(--ehx-foreground);
}

table.itg > tbody > tr:last-child > td {
  border-bottom: none;
}

.gl1e img,
.gl2c .glthumb img,
.gl2m .glthumb img {
  border-radius: calc(var(--ehx-radius) - 2px);
}

.gl2c .glthumb,
.gl2m .glthumb {
  background-color: var(--ehx-popover);
  border: 1px solid var(--ehx-border);
  border-radius: var(--ehx-radius);
  box-shadow: var(--ehx-shadow);
  padding: 4px;
}

/* Thumbnail Grid (.itg.gld / .gl1t) */
.itg.gld {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(250px, 1fr));
  gap: 14px;
  width: 100%;
  max-width: 1220px;
  margin: 14px auto;
  padding: 0;
  background: transparent;
  border: none;
  box-sizing: border-box;
}

.gl1t {
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  gap: 8px;
  width: auto;
  min-width: 0;
  max-width: none;
  margin: 0;
  padding: 10px;
  background-color: var(--ehx-card);
  border: 1px solid var(--ehx-border);
  border-radius: var(--ehx-radius);
  box-sizing: border-box;
  transition: border-color 150ms ease, box-shadow 150ms ease, transform 150ms ease;
}

.gl1t:hover {
  border-color: var(--ehx-ring);
  box-shadow: 0 0 0 1px var(--ehx-ring), var(--ehx-shadow);
}

.gl3t {
  width: 100%;
  min-height: 0;
  display: flex;
  align-items: center;
  justify-content: center;
  border-radius: calc(var(--ehx-radius) - 2px);
  overflow: hidden;
  background-color: var(--ehx-background);
}

.gl3t img {
  border-radius: calc(var(--ehx-radius) - 2px);
  max-width: 100%;
  height: auto;
  display: block;
}

.gl4t,
.glname {
  color: var(--ehx-foreground);
  font-size: 13px;
  font-weight: 500;
  line-height: 1.38;
  overflow-wrap: anywhere;
}

.gl1t .gl4t {
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
  min-height: 2.76em;
}

.gl4t a,
.glname a {
  color: var(--ehx-foreground);
  text-decoration: none;
}

.gl4t a:hover {
  color: var(--ehx-link);
  text-decoration: underline;
}

.gl5t,
.gl6t,
.gl2c,
.gl4c,
.gl2m,
.gl4m,
.gl5m {
  color: var(--ehx-muted-foreground);
  font-size: 12px;
}

.gl5t {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 6px;
}

/* Category Badges (.glcat, .cn) */
.glcat .cn,
.cn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  border-radius: calc(var(--ehx-radius) - 2px);
  font-family: var(--ehx-font);
  font-size: 11px;
  font-weight: 600;
  letter-spacing: 0.02em;
  padding: 2px 8px;
  line-height: 1.45;
  height: auto;
  width: auto;
  box-shadow: none;
  text-shadow: 0 1px 1px rgba(0, 0, 0, 0.35);
}

/* Tag Pills (.gt, .gtl, .gtw) */
.gt,
.gtl,
.gtw {
  display: inline-flex;
  align-items: center;
  gap: 3px;
  background-color: var(--ehx-secondary);
  color: var(--ehx-secondary-foreground);
  border: 1px solid var(--ehx-border);
  border-radius: 9999px;
  padding: 1px 8px;
  margin: 2px 3px 2px 0;
  font-size: 11px;
  font-weight: 500;
  line-height: 1.5;
  cursor: pointer;
  transition: background-color 120ms ease, border-color 120ms ease;
}

.ehx-tag-copy-btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 14px;
  height: 14px;
  min-width: 14px;
  padding: 0;
  margin: 0 -2px 0 1px;
  border: none;
  border-radius: 999px;
  background: transparent;
  color: currentColor;
  font-size: 10px;
  line-height: 1;
  opacity: 0.45;
  cursor: pointer;
  transition: opacity 120ms ease, background-color 120ms ease;
}

.gt:hover .ehx-tag-copy-btn,
.gtl:hover .ehx-tag-copy-btn,
.gtw:hover .ehx-tag-copy-btn,
.ehx-hero-tag:hover .ehx-tag-copy-btn,
.ehx-tag-copy-btn:hover {
  opacity: 1;
}

.ehx-tag-copy-btn:hover {
  background-color: rgba(255, 255, 255, 0.14);
}

.ehx-tag-copy-btn--ok {
  opacity: 1 !important;
  color: var(--ehx-success, #4ade80);
}

.gtl {
  border-style: dashed;
}

.gt a:not(.tup):not(.tdn),
.gtl a:not(.tup):not(.tdn),
.gtw a:not(.tup):not(.tdn) {
  color: var(--ehx-secondary-foreground);
  text-decoration: none;
}

.gt a.tup,
.gtl a.tup,
.gtw a.tup {
  color: var(--ehx-success);
  text-decoration: none;
}

.gt a.tdn,
.gtl a.tdn,
.gtw a.tdn {
  color: var(--ehx-danger);
  text-decoration: line-through;
}

.gt:hover,
.gtl:hover,
.gtw:hover {
  background-color: var(--ehx-accent);
  border-color: var(--ehx-ring);
}

/* Tag Namespace Color Highlighting */
.gt[id^="td_female:"],
.gtl[id^="td_female:"],
.gtw[id^="td_female:"],
.gt[title^="female:"],
.gtl[title^="female:"],
.gtw[title^="female:"],
.ehx-hero-tag[data-ehx-ns="female"] {
  border-color: color-mix(in srgb, #f472b6 35%, transparent);
  background-color: color-mix(in srgb, #f472b6 14%, transparent);
  color: color-mix(in srgb, #f472b6 70%, var(--ehx-foreground));
}
.gt[id^="td_female:"] a:not(.tup):not(.tdn),
.gtl[id^="td_female:"] a:not(.tup):not(.tdn),
.gtw[id^="td_female:"] a:not(.tup):not(.tdn),
.gt[title^="female:"] a:not(.tup):not(.tdn),
.gtl[title^="female:"] a:not(.tup):not(.tdn),
.gtw[title^="female:"] a:not(.tup):not(.tdn) {
  color: color-mix(in srgb, #f472b6 70%, var(--ehx-foreground));
}

.gt[id^="td_male:"],
.gtl[id^="td_male:"],
.gtw[id^="td_male:"],
.gt[title^="male:"],
.gtl[title^="male:"],
.gtw[title^="male:"],
.ehx-hero-tag[data-ehx-ns="male"] {
  border-color: color-mix(in srgb, #60a5fa 35%, transparent);
  background-color: color-mix(in srgb, #60a5fa 14%, transparent);
  color: color-mix(in srgb, #60a5fa 70%, var(--ehx-foreground));
}
.gt[id^="td_male:"] a:not(.tup):not(.tdn),
.gtl[id^="td_male:"] a:not(.tup):not(.tdn),
.gtw[id^="td_male:"] a:not(.tup):not(.tdn),
.gt[title^="male:"] a:not(.tup):not(.tdn),
.gtl[title^="male:"] a:not(.tup):not(.tdn),
.gtw[title^="male:"] a:not(.tup):not(.tdn) {
  color: color-mix(in srgb, #60a5fa 70%, var(--ehx-foreground));
}

.gt[id^="td_artist:"],
.gtl[id^="td_artist:"],
.gtw[id^="td_artist:"],
.gt[title^="artist:"],
.gtl[title^="artist:"],
.gtw[title^="artist:"],
.ehx-hero-tag[data-ehx-ns="artist"],
.gt[id^="td_group:"],
.gtl[id^="td_group:"],
.gtw[id^="td_group:"],
.gt[title^="group:"],
.gtl[title^="group:"],
.gtw[title^="group:"],
.ehx-hero-tag[data-ehx-ns="group"] {
  border-color: color-mix(in srgb, #fbbf24 35%, transparent);
  background-color: color-mix(in srgb, #fbbf24 14%, transparent);
  color: color-mix(in srgb, #fbbf24 70%, var(--ehx-foreground));
}
.gt[id^="td_artist:"] a:not(.tup):not(.tdn),
.gtl[id^="td_artist:"] a:not(.tup):not(.tdn),
.gtw[id^="td_artist:"] a:not(.tup):not(.tdn),
.gt[title^="artist:"] a:not(.tup):not(.tdn),
.gtl[title^="artist:"] a:not(.tup):not(.tdn),
.gtw[title^="artist:"] a:not(.tup):not(.tdn),
.gt[id^="td_group:"] a:not(.tup):not(.tdn),
.gtl[id^="td_group:"] a:not(.tup):not(.tdn),
.gtw[id^="td_group:"] a:not(.tup):not(.tdn),
.gt[title^="group:"] a:not(.tup):not(.tdn),
.gtl[title^="group:"] a:not(.tup):not(.tdn),
.gtw[title^="group:"] a:not(.tup):not(.tdn) {
  color: color-mix(in srgb, #fbbf24 70%, var(--ehx-foreground));
}

.gt[id^="td_parody:"],
.gtl[id^="td_parody:"],
.gtw[id^="td_parody:"],
.gt[title^="parody:"],
.gtl[title^="parody:"],
.gtw[title^="parody:"],
.ehx-hero-tag[data-ehx-ns="parody"],
.gt[id^="td_character:"],
.gtl[id^="td_character:"],
.gtw[id^="td_character:"],
.gt[title^="character:"],
.gtl[title^="character:"],
.gtw[title^="character:"],
.ehx-hero-tag[data-ehx-ns="character"] {
  border-color: color-mix(in srgb, #a78bfa 35%, transparent);
  background-color: color-mix(in srgb, #a78bfa 14%, transparent);
  color: color-mix(in srgb, #a78bfa 70%, var(--ehx-foreground));
}
.gt[id^="td_parody:"] a:not(.tup):not(.tdn),
.gtl[id^="td_parody:"] a:not(.tup):not(.tdn),
.gtw[id^="td_parody:"] a:not(.tup):not(.tdn),
.gt[title^="parody:"] a:not(.tup):not(.tdn),
.gtl[title^="parody:"] a:not(.tup):not(.tdn),
.gtw[title^="parody:"] a:not(.tup):not(.tdn),
.gt[id^="td_character:"] a:not(.tup):not(.tdn),
.gtl[id^="td_character:"] a:not(.tup):not(.tdn),
.gtw[id^="td_character:"] a:not(.tup):not(.tdn),
.gt[title^="character:"] a:not(.tup):not(.tdn),
.gtl[title^="character:"] a:not(.tup):not(.tdn),
.gtw[title^="character:"] a:not(.tup):not(.tdn) {
  color: color-mix(in srgb, #a78bfa 70%, var(--ehx-foreground));
}

.gt[id^="td_language:"],
.gtl[id^="td_language:"],
.gtw[id^="td_language:"],
.gt[title^="language:"],
.gtl[title^="language:"],
.gtw[title^="language:"],
.ehx-hero-tag[data-ehx-ns="language"] {
  border-color: color-mix(in srgb, #34d399 35%, transparent);
  background-color: color-mix(in srgb, #34d399 14%, transparent);
  color: color-mix(in srgb, #34d399 70%, var(--ehx-foreground));
}
.gt[id^="td_language:"] a:not(.tup):not(.tdn),
.gtl[id^="td_language:"] a:not(.tup):not(.tdn),
.gtw[id^="td_language:"] a:not(.tup):not(.tdn),
.gt[title^="language:"] a:not(.tup):not(.tdn),
.gtl[title^="language:"] a:not(.tup):not(.tdn),
.gtw[title^="language:"] a:not(.tup):not(.tdn) {
  color: color-mix(in srgb, #34d399 70%, var(--ehx-foreground));
}

.gt[id^="td_mixed:"],
.gtl[id^="td_mixed:"],
.gtw[id^="td_mixed:"],
.gt[title^="mixed:"],
.gtl[title^="mixed:"],
.gtw[title^="mixed:"],
.ehx-hero-tag[data-ehx-ns="mixed"],
.gt[id^="td_cosplayer:"],
.gtl[id^="td_cosplayer:"],
.gtw[id^="td_cosplayer:"],
.gt[title^="cosplayer:"],
.gtl[title^="cosplayer:"],
.gtw[title^="cosplayer:"],
.ehx-hero-tag[data-ehx-ns="cosplayer"] {
  border-color: color-mix(in srgb, #fb923c 35%, transparent);
  background-color: color-mix(in srgb, #fb923c 14%, transparent);
  color: color-mix(in srgb, #fb923c 70%, var(--ehx-foreground));
}
.gt[id^="td_mixed:"] a:not(.tup):not(.tdn),
.gtl[id^="td_mixed:"] a:not(.tup):not(.tdn),
.gtw[id^="td_mixed:"] a:not(.tup):not(.tdn),
.gt[title^="mixed:"] a:not(.tup):not(.tdn),
.gtl[title^="mixed:"] a:not(.tup):not(.tdn),
.gtw[title^="mixed:"] a:not(.tup):not(.tdn),
.gt[id^="td_cosplayer:"] a:not(.tup):not(.tdn),
.gtl[id^="td_cosplayer:"] a:not(.tup):not(.tdn),
.gtw[id^="td_cosplayer:"] a:not(.tup):not(.tdn),
.gt[title^="cosplayer:"] a:not(.tup):not(.tdn),
.gtl[title^="cosplayer:"] a:not(.tup):not(.tdn),
.gtw[title^="cosplayer:"] a:not(.tup):not(.tdn) {
  color: color-mix(in srgb, #fb923c 70%, var(--ehx-foreground));
}

`,p_=`
/* My Tags (/mytags) */
#tagset_outer,
#usertags_outer {
  width: 100%;
  background-color: var(--ehx-card);
  border: 1px solid var(--ehx-border);
  border-radius: var(--ehx-radius);
  color: var(--ehx-foreground);
  padding: 12px 14px;
  margin: 12px auto;
  box-sizing: border-box;
}

body #tagset_outer,
body #usertags_mass {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 10px;
  width: 100%;
  height: auto;
  float: none;
  box-sizing: border-box;
}

body #tagset_outer {
  justify-content: flex-start;
}

body #usertags_outer > div {
  display: grid;
  grid-template-columns: minmax(200px, 1fr) auto auto 28px 84px 64px 86px;
  align-items: center;
  gap: 8px;
  width: 100%;
  height: auto;
  float: none;
  box-sizing: border-box;
}

@media (max-width: 820px) {
  body #usertags_outer > div {
    display: flex;
    flex-wrap: wrap;
  }
}

body #tagset_outer > div,
body #usertags_outer > div > div,
body #usertags_mass > div {
  float: none;
  width: auto;
  height: auto;
  margin: 0;
  padding: 0;
  border: none !important;
  border-top: none !important;
  display: inline-flex;
  align-items: center;
  min-width: 0;
}

body #usertags_outer > div > div:first-child {
  display: flex;
  min-width: 0;
  width: 100%;
}

.tagcomplete {
  position: relative;
  flex: 1 1 auto;
  min-width: 0;
  width: 100%;
}

#tagname_new {
  width: 100% !important;
  min-width: 0;
  box-sizing: border-box;
}

button.jscolor {
  width: 28px;
  height: 28px;
  min-width: 28px;
  padding: 0;
  margin: 0;
  border-radius: var(--ehx-radius);
  border: 1px solid var(--ehx-border);
  cursor: pointer;
}

body #usertags_outer > div + div {
  margin-top: 8px;
  padding-top: 8px;
  border-top: 1px solid var(--ehx-border);
}

body #usertags_outer input[id^="tagweight"] {
  width: 56px;
  padding: 4px 6px;
  text-align: center;
}

body #usertags_mass {
  background-color: var(--ehx-card);
  border: 1px solid var(--ehx-border);
  border-radius: var(--ehx-radius);
  padding: 10px 14px;
  margin-top: 12px;
  justify-content: flex-end;
}

body #usertag_target {
  height: 32px;
  padding: 0 26px 0 10px;
  line-height: 1.4;
  width: auto;
  min-width: 150px;
}

body #usertags_button {
  width: auto;
  height: 32px;
  padding: 0 14px;
  white-space: nowrap;
}

#tagset_outer input[type="button"],
#tagset_outer input[type="submit"],
#usertags_outer input[type="button"],
#usertags_outer input[type="submit"] {
  width: auto;
  min-width: 72px;
  white-space: nowrap;
}

#tagset_outer select,
#usertags_outer select {
  width: auto;
  min-width: 140px;
  height: 32px;
}

.tagcomplete-items {
  background-color: var(--ehx-popover);
  border: 1px solid var(--ehx-border);
  border-radius: var(--ehx-radius);
  color: var(--ehx-popover-foreground);
  box-shadow: var(--ehx-shadow);
  overflow: hidden;
}

.tagcomplete-items > div {
  padding: 6px 10px;
  cursor: pointer;
  color: var(--ehx-popover-foreground);
  font-size: 12px;
}

.tagcomplete-items > div:hover,
.tagcomplete-items > div.tagcomplete-active {
  background-color: var(--ehx-accent);
  color: var(--ehx-accent-foreground);
}

`,h_=`
/* ==========================================================================
   Compact Top Navigation Bar (#nb)
   ========================================================================== */

#nb {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: center;
  gap: 4px 6px;
  width: 100%;
  max-width: none;
  min-height: 46px;
  margin: 0;
  padding: 6px 16px;
  box-sizing: border-box;
  background-color: var(--ehx-card);
  border-bottom: 1px solid var(--ehx-border);
}

#nb > div {
  display: inline-flex;
  align-items: center;
  height: auto;
  margin: 0;
  padding: 0;
  background: none;
}

#nb > div::before,
#nb > div::after {
  content: none;
}

#nb img,
#nb > div > img {
  display: none;
}

#nb a {
  display: inline-block;
  padding: 6px 12px;
  border-radius: calc(var(--ehx-radius) - 1px);
  border: 1px solid transparent;
  color: var(--ehx-muted-foreground);
  font-size: 13px;
  font-weight: 500;
  line-height: 1.35;
  vertical-align: middle;
  text-decoration: none;
  transition: background-color 150ms ease, color 150ms ease, border-color 150ms ease, box-shadow 150ms ease;
}

#nb div[data-ehx-nav-sep="1"] {
  width: 1px;
  height: 20px;
  margin: 0 6px;
  background-color: var(--ehx-border);
}

#nb [data-ehx-nav-ext="1"] a::after {
  content: " ↗";
  font-size: 10px;
  opacity: 0.65;
  margin-left: 2px;
}

#nb a:hover {
  background-color: var(--ehx-accent);
  color: var(--ehx-accent-foreground);
  text-decoration: none;
}

#nb a[data-ehx-nav-active="1"] {
  background-color: var(--ehx-secondary);
  color: var(--ehx-foreground);
  border: 1px solid var(--ehx-border);
  box-shadow: inset 0 -2px 0 var(--ehx-primary);
  font-weight: 600;
}

#nb div[data-ehx-tor-btn="1"] a {
  color: color-mix(in srgb, #a78bfa 80%, var(--ehx-foreground));
  border-color: color-mix(in srgb, #a78bfa 35%, transparent);
  background-color: color-mix(in srgb, #a78bfa 10%, transparent);
}

#nb div[data-ehx-tor-btn="1"] a:hover {
  background-color: color-mix(in srgb, #a78bfa 20%, transparent);
  border-color: color-mix(in srgb, #a78bfa 55%, transparent);
}

/* ==========================================================================
   Main Container (.ido) & Compact Search Box (#searchbox, #advdiv, #fsdiv)
   ========================================================================== */

div.ido {
  background-color: var(--ehx-background);
  border: none;
  border-radius: var(--ehx-radius);
  max-width: 1260px;
  width: auto;
  margin: 10px auto;
  padding: 10px 18px;
  box-sizing: border-box;
}

h1.ih {
  color: var(--ehx-foreground);
  font-size: 16px;
  font-weight: 600;
  letter-spacing: -0.01em;
  margin: 0 0 10px;
  padding: 0;
  border: none;
}

div.ido:has(#searchbox) > h1.ih,
div.ido:has(#torrentform) > h1.ih,
div.ido:has(.nosel) > h1.ih {
  display: none;
}

#searchbox {
  background-color: var(--ehx-card);
  border: 1px solid var(--ehx-border);
  border-radius: var(--ehx-radius);
  width: 100%;
  max-width: 1220px;
  margin: 0 auto 10px;
  padding: 8px 12px;
  box-sizing: border-box;
}

#searchbox > form {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 8px 6px;
  width: 100%;
}

#searchbox form > div {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: center;
  gap: 6px;
}

#searchbox form > div:has(#f_search) {
  flex: 1 1 520px;
  display: flex;
  flex-wrap: nowrap;
  align-items: center;
  justify-content: flex-start;
  gap: 6px;
  min-width: 0;
}

#searchbox form > div:has(a[onclick*="toggle_advsearch_pane"]),
#searchbox form > div:has(a[onclick*="toggle_filesearch_pane"]) {
  flex: 0 0 auto;
  display: inline-flex;
  flex-wrap: nowrap;
  align-items: center;
  gap: 6px;
  margin: 0;
}

#searchbox table.itc {
  display: block;
  flex: 1 0 100%;
  width: 100%;
  margin: 0;
  border-collapse: separate;
  border-spacing: 0;
}

#searchbox table.itc tbody {
  display: grid;
  grid-template-columns: repeat(10, minmax(0, 1fr));
  gap: 4px;
  width: 100%;
}

#searchbox table.itc tr,
#searchbox table.itc td {
  display: contents;
}

@media (max-width: 900px) {
  #searchbox table.itc tbody {
    grid-template-columns: repeat(5, minmax(0, 1fr));
  }
}

.cs {
  border-radius: calc(var(--ehx-radius) - 2px);
  font-family: var(--ehx-font);
  font-size: 12px;
  font-weight: 600;
  letter-spacing: 0.02em;
  padding: 5px 10px;
  height: auto;
  line-height: 1.35;
  border: 1px solid color-mix(in srgb, currentColor 20%, transparent);
  box-shadow: none;
  text-shadow: 0 1px 1px rgba(0, 0, 0, 0.35);
  transition: transform 120ms ease, filter 150ms ease, box-shadow 150ms ease;
}

#searchbox table.itc .cs {
  width: 100%;
  min-width: 0;
  padding: 6px 6px;
  font-size: 12px;
  text-align: center;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
  box-sizing: border-box;
}

.cs:hover {
  filter: brightness(1.08);
}

#searchbox input[name="f_search"],
#f_search {
  flex: 1 1 auto;
  width: auto;
  min-width: 200px;
  max-width: none;
  height: 32px;
  padding: 4px 10px;
}

#searchbox input[type="submit"],
#searchbox button[type="submit"],
#searchbox input[type="button"] {
  flex: 0 0 auto;
  height: 32px;
  padding: 0 12px;
}

#searchbox input[type="submit"],
#searchbox button[type="submit"] {
  background-color: var(--ehx-primary);
  color: var(--ehx-primary-foreground);
  border-color: var(--ehx-primary);
  padding: 0 14px;
}

#searchbox input[type="submit"]:hover,
#searchbox button[type="submit"]:hover {
  background-color: color-mix(in srgb, var(--ehx-primary) 88%, var(--ehx-background)) !important;
  color: var(--ehx-primary-foreground) !important;
  border-color: var(--ehx-primary) !important;
}

#searchbox p.nopm,
#searchbox .nopm {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: center;
  gap: 6px;
  margin: 6px 0 0;
  color: var(--ehx-muted-foreground);
}

#searchbox form > div > a,
#searchbox p.nopm a,
#searchbox .nopm a,
.searchtext a,
p.ip a {
  display: inline-flex;
  align-items: center;
  height: 24px;
  padding: 0 10px;
  margin: 0;
  border: 1px solid var(--ehx-border);
  border-radius: calc(var(--ehx-radius) - 2px);
  background-color: var(--ehx-secondary);
  color: var(--ehx-foreground);
  font-size: 11px;
  font-weight: 500;
  text-decoration: none;
  transition: background-color 150ms ease, border-color 150ms ease;
}

#searchbox form > div > a {
  height: 32px;
  padding: 0 10px;
  font-size: 12px;
  white-space: nowrap;
}

p.ip {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: center;
  gap: 8px;
}

.searchtext a,
p.ip a {
  margin-left: 8px;
}

#searchbox form > div > a:hover,
#searchbox p.nopm a:hover,
#searchbox .nopm a:hover,
.searchtext a:hover,
p.ip a:hover {
  background-color: var(--ehx-accent);
  border-color: var(--ehx-ring);
  text-decoration: none;
}

#searchbox .ehx-ts-chips {
  flex: 1 0 100%;
  order: 5;
  max-width: none;
  width: 100%;
}

#searchbox .ehx-ts-chips[hidden] {
  display: none !important;
}

#advdiv {
  flex: 1 0 100%;
  order: 6;
  width: 100%;
  background-color: color-mix(in srgb, var(--ehx-background) 55%, var(--ehx-card));
  border: 1px solid var(--ehx-border);
  border-radius: var(--ehx-radius);
  margin: 2px 0 0;
  padding: 8px;
  color: var(--ehx-foreground);
  box-sizing: border-box;
  text-align: left;
}

#advdiv .searchadv {
  display: grid !important;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 8px;
  width: 100% !important;
  max-width: none !important;
  margin: 0 !important;
}

@media (max-width: 960px) {
  #advdiv .searchadv {
    grid-template-columns: 1fr;
  }
}

#advdiv .searchadv > div {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  justify-content: center;
  gap: 6px;
  padding: 7px 10px;
  background-color: var(--ehx-card);
  border: 1px solid var(--ehx-border);
  border-radius: calc(var(--ehx-radius) - 1px);
  box-sizing: border-box;
  min-width: 0;
}

#advdiv .searchadv > div:last-child {
  flex-direction: row;
  flex-wrap: wrap;
  align-items: center;
  align-content: center;
  gap: 8px 12px;
}

#advdiv .searchadv > div:last-child > div:first-child {
  flex: 1 0 100%;
  font-size: 11px;
  font-weight: 600;
  text-transform: uppercase;
  letter-spacing: 0.04em;
  color: var(--ehx-muted-foreground);
}

#advdiv .searchadv > div > div {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 6px;
  font-size: 12px;
  color: var(--ehx-foreground);
}

#f_spf,
#f_spt {
  width: 64px !important;
  height: 28px;
  padding: 2px 8px;
  text-align: center;
  margin: 0 4px;
}

#fsdiv {
  background-color: var(--ehx-card);
  border: 1px solid var(--ehx-border);
  border-radius: var(--ehx-radius);
  width: 100%;
  max-width: 1220px;
  margin: 0 auto 10px;
  padding: 10px 12px;
  color: var(--ehx-foreground);
  font-size: 12px;
  box-sizing: border-box;
  text-align: left;
}

#fsdiv form {
  display: grid;
  grid-template-columns: minmax(0, 1.4fr) auto;
  gap: 10px;
  align-items: stretch;
  margin: 0;
  padding: 0;
}

@media (max-width: 860px) {
  #fsdiv form {
    grid-template-columns: 1fr;
  }
}

#fsdiv form > div {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 10px;
  color: var(--ehx-muted-foreground);
  font-size: 12px;
}

#fsdiv .ehx-fs-dropzone {
  position: relative;
  overflow: hidden;
  display: flex;
  align-items: center;
  gap: 12px;
  min-height: 54px;
  margin: 0 !important;
  padding: 8px 14px !important;
  border: 1.5px dashed color-mix(in srgb, var(--ehx-ring) 55%, var(--ehx-border));
  border-radius: var(--ehx-radius);
  background-color: color-mix(in srgb, var(--ehx-background) 70%, var(--ehx-card));
  cursor: pointer;
  box-sizing: border-box;
  transition: border-color 150ms ease, background-color 150ms ease, box-shadow 150ms ease;
}

#fsdiv .ehx-fs-native-input {
  position: absolute !important;
  inset: 0 !important;
  width: 100% !important;
  height: 100% !important;
  opacity: 0 !important;
  cursor: pointer !important;
  z-index: 2;
  margin: 0 !important;
  padding: 0 !important;
}

#fsdiv .ehx-fs-dropzone:hover,
#fsdiv .ehx-fs-dropzone[data-drag="1"] {
  border-color: var(--ehx-primary);
  background-color: color-mix(in srgb, var(--ehx-primary) 10%, var(--ehx-background));
  box-shadow: 0 0 0 2px color-mix(in srgb, var(--ehx-primary) 20%, transparent);
}

#fsdiv .ehx-fs-icon {
  width: 36px;
  height: 36px;
  margin: 0 !important;
  padding: 0 !important;
  border-radius: var(--ehx-radius);
  background-color: var(--ehx-secondary);
  border: 1px solid var(--ehx-border);
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
  color: var(--ehx-primary);
  overflow: hidden;
}

#fsdiv .ehx-fs-icon img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

#fsdiv .ehx-fs-copy {
  display: flex;
  flex-direction: column;
  justify-content: center;
  gap: 2px;
  margin: 0 !important;
  padding: 0 !important;
  min-width: 0;
  flex: 1 1 auto;
}

#fsdiv .ehx-fs-title {
  margin: 0 !important;
  padding: 0 !important;
  font-size: 13px;
  font-weight: 600;
  color: var(--ehx-foreground);
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

#fsdiv .ehx-fs-sub {
  margin: 0 !important;
  padding: 0 !important;
  font-size: 11px;
  color: var(--ehx-muted-foreground);
  line-height: 1.35;
}

#fsdiv .ehx-fs-side {
  display: flex;
  flex-direction: row;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 10px 16px;
  margin: 0 !important;
  padding: 8px 12px 8px 14px !important;
  background-color: color-mix(in srgb, var(--ehx-background) 60%, var(--ehx-card));
  border: 1px solid var(--ehx-border);
  border-radius: var(--ehx-radius);
  box-sizing: border-box;
}

#fsdiv .ehx-fs-side .searchadv,
#fsdiv .ehx-fs-side .searchadv > div,
#fsdiv .ehx-fs-side .searchadv > div > div {
  display: inline-flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 8px 14px;
  width: auto !important;
  margin: 0 !important;
  padding: 0 !important;
}

#fsdiv .ehx-fs-side label.lc {
  display: inline-flex;
  align-items: center;
  margin: 0 !important;
  padding: 0 !important;
  line-height: 1;
}

#fsdiv .ehx-fs-side input[type="submit"],
#fsdiv input[type="submit"] {
  width: auto;
  min-width: 112px;
  height: 32px;
  margin: 0 !important;
  padding: 0 16px;
  font-weight: 600;
  background-color: var(--ehx-primary);
  color: var(--ehx-primary-foreground);
  border-color: var(--ehx-primary);
}

.searchtext,
.searchwarn {
  color: var(--ehx-muted-foreground);
  font-size: 12px;
  text-align: center;
}

.searchtext p {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: center;
  gap: 8px;
  margin: 6px 0;
}

/* ==========================================================================
   Pagination (.ptt, .ptb, .searchnav, #rangebar)
   ========================================================================== */

table.ptt,
table.ptb {
  margin: 12px auto;
  border-collapse: separate;
  border-spacing: 4px;
  background: transparent;
  border: none;
}

table.ptt td,
table.ptb td {
  background-color: var(--ehx-card);
  border: 1px solid color-mix(in srgb, var(--ehx-foreground) 16%, var(--ehx-border));
  border-radius: var(--ehx-radius);
  padding: 0;
  min-width: 32px;
  height: 30px;
  text-align: center;
  transition: background-color 150ms ease, border-color 150ms ease;
}

table.ptt td:hover:not(.ptdd):not(.ptds),
table.ptb td:hover:not(.ptdd):not(.ptds) {
  background-color: var(--ehx-accent);
  border-color: var(--ehx-ring);
}

table.ptt td a,
table.ptb td a {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 100%;
  height: 100%;
  padding: 0 9px;
  color: var(--ehx-foreground);
  font-weight: 500;
  font-size: 12px;
  box-sizing: border-box;
  text-decoration: none;
}

table.ptt td.ptds,
table.ptb td.ptds {
  background-color: var(--ehx-secondary);
  border-color: var(--ehx-ring);
  box-shadow: inset 0 -2px 0 var(--ehx-primary);
  color: var(--ehx-foreground);
  font-weight: 600;
}

table.ptt td.ptds a,
table.ptb td.ptds a {
  color: var(--ehx-foreground);
  font-weight: 600;
}

table.ptt td.ptdd,
table.ptb td.ptdd {
  opacity: 0.55;
  color: var(--ehx-muted-foreground);
  cursor: default;
}

body .searchnav {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: center;
  gap: 6px;
  width: 100%;
  max-width: 1220px;
  margin: 8px auto;
  padding: 6px 10px;
  background-color: var(--ehx-card);
  border: 1px solid var(--ehx-border);
  border-radius: var(--ehx-radius);
  box-sizing: border-box;
}

body .searchnav > div,
body .searchnav > div:not(:first-child):not(:last-child),
body .searchnav > div.jumpbox,
body .searchnav > div:first-child,
body .searchnav > div:last-child {
  display: inline-flex;
  flex-wrap: wrap;
  flex: 0 0 auto;
  align-items: center;
  gap: 6px;
  padding: 0 !important;
  margin: 0;
  width: auto !important;
  min-width: 0;
  max-width: none;
  color: var(--ehx-muted-foreground);
  font-size: 12px;
}

body .searchnav > div:first-child {
  flex: 1 1 0;
  justify-content: flex-start;
  margin-right: 0;
}

body .searchnav > div:last-child {
  flex: 1 1 0;
  justify-content: flex-end;
  margin-left: 0;
}

body .searchnav .jumppop.stuffbox {
  display: flex;
  flex-direction: column;
  gap: 6px;
  margin: 4px 0 0;
  padding: 10px;
  background-color: var(--ehx-popover);
  border: 1px solid var(--ehx-border);
  border-radius: var(--ehx-radius);
  box-shadow: var(--ehx-shadow);
}

body .searchnav .jumppop.stuffbox > div {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: center;
  gap: 6px;
}

body .searchnav .jumppop.stuffbox input[type="button"],
body .searchnav .jumppop.stuffbox button {
  flex: 1 1 auto;
  min-width: 40px;
  height: 28px;
  padding: 0 10px;
  margin: 0;
  font-size: 12px;
}

body .searchnav a,
body .searchnav > div > span {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  height: 28px;
  padding: 0 10px;
  border-radius: calc(var(--ehx-radius) - 1px);
  white-space: nowrap;
  font-size: 12px;
  font-weight: 500;
  box-sizing: border-box;
}

body .searchnav a {
  background-color: var(--ehx-background);
  border: 1px solid var(--ehx-border);
  color: var(--ehx-foreground);
  text-decoration: none;
  transition: background-color 150ms ease, border-color 150ms ease;
}

body .searchnav a:hover {
  background-color: var(--ehx-accent);
  border-color: var(--ehx-ring);
  text-decoration: none;
}

body .searchnav > div > span {
  background-color: var(--ehx-background);
  border: 1px solid var(--ehx-border);
  color: var(--ehx-muted-foreground);
  opacity: 0.55;
  cursor: default;
}

body .searchnav select {
  width: auto;
  min-width: 112px;
  max-width: 220px;
  height: 28px;
  padding: 0 26px 0 9px;
  font-size: 12px;
}

body #rangebar {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 3px;
  width: 100%;
  max-width: 1220px;
  height: auto;
  margin: 0 auto 8px;
  padding: 5px 10px;
  background-color: var(--ehx-card);
  border: 1px solid var(--ehx-border);
  border-radius: var(--ehx-radius);
  box-sizing: border-box;
}

body #rangebar a {
  flex: 1 1 0;
  height: 12px;
  display: flex;
  align-items: center;
  justify-content: center;
  margin: 0;
  padding: 0;
  border-radius: 9999px;
}

body #rangebar a > div {
  width: 100%;
  height: 5px;
  margin: 0;
  border-radius: 9999px;
  background-color: var(--ehx-secondary);
  border: 1px solid var(--ehx-border);
  transition: background-color 120ms ease, transform 120ms ease;
}

body #rangebar a:hover > div {
  background-color: var(--ehx-muted-foreground);
  transform: scaleY(1.4);
}

body #rangebar a > div[data-inrange="1"] {
  background-color: var(--ehx-primary);
  border-color: var(--ehx-primary);
}
`,f_=`
/* ==========================================================================
   Reader Page (/s/...) — Redesigned Modern Stage
   ========================================================================== */

body:has(#i1) {
  background-color: #09090b !important;
  margin: 0 !important;
  padding: 0 !important;
}

body #i1 {
  background: transparent !important;
  border: none !important;
  border-radius: 0 !important;
  margin: 0 !important;
  padding: 0 !important;
  max-width: none !important;
  width: 100% !important;
  box-sizing: border-box;
}

/* Sticky Top Header */
.ehx-sp-header {
  position: sticky;
  top: 0;
  z-index: 90;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
  width: 100%;
  min-height: 46px;
  padding: 6px 14px;
  background: color-mix(in srgb, var(--ehx-card) 92%, transparent);
  backdrop-filter: blur(10px);
  border-bottom: 1px solid var(--ehx-border);
  box-sizing: border-box;
}

@media (max-width: 1120px) {
  .ehx-sp-header {
    flex-wrap: wrap;
  }
  .ehx-sp-right {
    flex-wrap: wrap;
  }
}

.ehx-sp-group {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  min-width: 0;
}

.ehx-sp-left {
  flex: 1 1 0;
  min-width: 0;
}

.ehx-sp-nav {
  flex: 0 0 auto;
  padding: 3px;
  border-radius: var(--ehx-radius);
  border: 1px solid var(--ehx-border);
  background: var(--ehx-background);
}

.ehx-sp-right {
  flex: 0 0 auto;
  flex-wrap: nowrap;
  justify-content: flex-end;
}

.ehx-sp-meta {
  display: flex;
  flex-direction: column;
  min-width: 0;
  line-height: 1.25;
}

.ehx-sp-title {
  font-size: 12px;
  font-weight: 600;
  color: var(--ehx-foreground);
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
  max-width: 340px;
}

.ehx-sp-info {
  font-size: 10px;
  color: var(--ehx-muted-foreground);
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
  font-variant-numeric: tabular-nums;
}

.ehx-sp-btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 5px;
  height: 30px;
  padding: 0 10px;
  border-radius: calc(var(--ehx-radius) - 2px);
  border: 1px solid var(--ehx-border);
  background: var(--ehx-secondary);
  color: var(--ehx-foreground);
  font-family: var(--ehx-font);
  font-size: 12px;
  font-weight: 500;
  text-decoration: none !important;
  cursor: pointer;
  white-space: nowrap;
  box-sizing: border-box;
  transition: background-color 120ms ease, border-color 120ms ease, color 120ms ease;
}

.ehx-sp-btn:hover {
  background: var(--ehx-accent);
  border-color: var(--ehx-ring);
  color: var(--ehx-foreground);
}

.ehx-sp-btn[data-active="1"] {
  background: var(--ehx-primary);
  border-color: var(--ehx-primary);
  color: var(--ehx-primary-foreground);
}

.ehx-sp-back {
  flex: 0 0 auto;
  font-weight: 600;
  padding: 0 10px 0 6px;
}

.ehx-sp-header .ehx-sp-icon-btn {
  width: 30px !important;
  min-width: 30px !important;
  padding: 0 !important;
}

.ehx-sp-header .ehx-sp-btn svg {
  width: 15px !important;
  height: 15px !important;
  flex-shrink: 0;
  display: block;
}

.ehx-sp-counter {
  min-width: 56px;
  text-align: center;
  font-size: 12px;
  font-weight: 600;
  color: var(--ehx-foreground);
  font-variant-numeric: tabular-nums;
  padding: 0 6px;
}

.ehx-sp-seg {
  display: inline-flex;
  align-items: center;
  border: 1px solid var(--ehx-border);
  border-radius: calc(var(--ehx-radius) - 2px);
  background: var(--ehx-background);
  overflow: hidden;
}

.ehx-sp-seg-btn {
  height: 28px;
  padding: 0 8px;
  border: none;
  border-right: 1px solid var(--ehx-border);
  background: transparent;
  color: var(--ehx-muted-foreground);
  font-family: var(--ehx-font);
  font-size: 11px;
  font-weight: 500;
  cursor: pointer;
  white-space: nowrap;
  transition: background-color 120ms ease, color 120ms ease;
}

.ehx-sp-seg-btn:last-child {
  border-right: none;
}

.ehx-sp-seg-btn:hover {
  background: var(--ehx-accent);
  color: var(--ehx-foreground);
}

.ehx-sp-seg-btn[data-active="1"] {
  background: var(--ehx-primary);
  color: var(--ehx-primary-foreground);
  font-weight: 600;
}

.ehx-sp-zoom-lbl {
  min-width: 44px;
  font-variant-numeric: tabular-nums;
}

/* Main Image Stage */
#i3 {
  display: flex;
  align-items: center;
  justify-content: center;
  min-height: calc(100vh - var(--ehx-sp-chrome, 172px));
  padding: 8px 12px calc(var(--ehx-sp-chrome, 172px) - 44px);
  margin: 0 auto;
  box-sizing: border-box;
  overflow: auto;
}

#i3 a {
  display: inline-flex;
  align-items: center;
  justify-content: center;
}

#i3 img {
  display: block;
  border-radius: 4px;
  box-shadow: 0 8px 32px rgba(0, 0, 0, 0.55);
  transition: max-width 140ms ease, width 140ms ease, max-height 140ms ease;
}

html[data-ehx-sp-fit="screen"] #i3 img {
  max-width: calc(100vw - 24px) !important;
  max-height: calc(100vh - var(--ehx-sp-chrome, 172px) - 16px) !important;
  width: auto !important;
  height: auto !important;
  object-fit: contain;
}

html[data-ehx-sp-fit="width"] #i3 img {
  width: min(1280px, calc(100vw - 24px)) !important;
  max-width: 100% !important;
  height: auto !important;
  max-height: none !important;
}

html[data-ehx-sp-fit="height"] #i3 img {
  height: calc(100vh - var(--ehx-sp-chrome, 172px) - 16px) !important;
  width: auto !important;
  max-width: none !important;
  max-height: none !important;
}

html[data-ehx-sp-fit="original"] #i3 img {
  width: auto !important;
  height: auto !important;
  max-width: none !important;
  max-height: none !important;
}

html[data-ehx-sp-zoom="custom"] #i3 img {
  width: calc(var(--ehx-sp-zoom, 100) * 1%) !important;
  max-width: none !important;
  max-height: none !important;
  height: auto !important;
}

/* Bottom Gallery Filmstrip */
.ehx-sp-strip {
  position: fixed;
  left: 0;
  right: 0;
  bottom: 0;
  z-index: 88;
  height: 112px;
  padding: 8px 12px;
  background: color-mix(in srgb, var(--ehx-card) 92%, transparent);
  backdrop-filter: blur(10px);
  border-top: 1px solid var(--ehx-border);
  box-sizing: border-box;
  overflow-x: auto;
  overflow-y: hidden;
  transition: transform 180ms ease, opacity 180ms ease;
}

.ehx-sp-strip[data-collapsed="1"] {
  transform: translateY(100%);
  opacity: 0;
  pointer-events: none;
}

.ehx-sp-strip-track {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  height: 100%;
  min-width: 100%;
}

.ehx-sp-strip-msg {
  font-size: 12px;
  color: var(--ehx-muted-foreground);
  margin: 0 auto;
}

.ehx-sp-thumb {
  position: relative;
  flex: 0 0 auto;
  height: 92px;
  min-width: 60px;
  max-width: 110px;
  border-radius: 6px;
  border: 2px solid transparent;
  background: var(--ehx-background);
  overflow: hidden;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  text-decoration: none;
  opacity: 0.72;
  transition: opacity 120ms ease, border-color 120ms ease, transform 120ms ease;
}

.ehx-sp-thumb:hover {
  opacity: 1;
  border-color: var(--ehx-ring);
}

.ehx-sp-thumb[data-active="1"] {
  opacity: 1;
  border-color: var(--ehx-primary);
  box-shadow: 0 0 0 2px color-mix(in srgb, var(--ehx-primary) 35%, transparent);
}

.ehx-sp-thumb img {
  height: 100%;
  width: auto;
  max-width: 100%;
  object-fit: cover;
  display: block;
}

.ehx-sp-thumb-sprite {
  flex: 0 0 auto;
  max-width: none;
  background-repeat: no-repeat;
  transform: scale(0.62);
  transform-origin: center;
}

.ehx-sp-thumb-num {
  position: absolute;
  right: 3px;
  bottom: 3px;
  padding: 1px 5px;
  border-radius: 4px;
  background: rgba(0, 0, 0, 0.72);
  color: #fafafa;
  font-size: 10px;
  font-weight: 600;
  font-variant-numeric: tabular-nums;
  line-height: 1.2;
}

.ehx-sp-more-btn {
  flex: 0 0 auto;
  height: 64px;
  padding: 0 14px;
  border-radius: 6px;
  border: 1px dashed var(--ehx-border);
  background: var(--ehx-secondary);
  color: var(--ehx-foreground);
  font-size: 12px;
  font-weight: 600;
  cursor: pointer;
}

.ehx-sp-more-btn:hover {
  background: var(--ehx-accent);
  border-color: var(--ehx-ring);
}

/* Multi-Page Viewer (/mpv/) */
#pane_outer {
  background-color: var(--ehx-background);
  color: var(--ehx-foreground);
}

#pane_thumbs {
  background-color: var(--ehx-card);
  border-right: 1px solid var(--ehx-border);
}

#pane_images {
  background-color: var(--ehx-background);
}

.mbar {
  background-color: var(--ehx-card);
  border: 1px solid var(--ehx-border);
  border-radius: calc(var(--ehx-radius) - 2px);
  color: var(--ehx-muted-foreground);
  font-size: 12px;
}

#bar3 {
  background-color: var(--ehx-card);
  border: 1px solid var(--ehx-border);
  border-radius: var(--ehx-radius);
  box-shadow: var(--ehx-shadow);
}
`,g_=`
/* ==========================================================================
   Torrents Search & Info (/torrents.php)
   ========================================================================== */

#torrentform {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 8px;
  background-color: var(--ehx-card);
  border: 1px solid var(--ehx-border);
  border-radius: var(--ehx-radius);
  width: 100%;
  max-width: 1220px;
  margin: 0 auto 12px;
  padding: 10px 14px;
  box-sizing: border-box;
  text-align: left;
}

#torrentform br {
  display: none;
}

#torrentform #focusme {
  order: 1;
  flex: 1 1 360px;
  width: auto !important;
  min-width: 220px;
  height: 34px;
  font-size: 13px !important;
}

#torrentform input[value="Search Torrents"] {
  order: 2;
  height: 34px;
  padding: 0 14px;
  background-color: var(--ehx-primary);
  color: var(--ehx-primary-foreground);
  border-color: var(--ehx-primary);
}

#torrentform input[value="Search Torrents"]:hover {
  background-color: color-mix(in srgb, var(--ehx-primary) 88%, var(--ehx-background)) !important;
  color: var(--ehx-primary-foreground) !important;
  border-color: var(--ehx-primary) !important;
}

#torrentform input[value="Clear"] {
  order: 3;
  height: 34px;
  padding: 0 12px;
}

#torrentform p {
  order: 4;
  flex: 1 0 100%;
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: flex-start;
  gap: 6px;
  margin: 0;
  padding: 0 !important;
  color: var(--ehx-muted-foreground);
  font-size: 12px;
}

#torrentform p a {
  display: inline-flex;
  align-items: center;
  height: 26px;
  padding: 0 10px;
  border: 1px solid var(--ehx-border);
  border-radius: calc(var(--ehx-radius) - 2px);
  background-color: var(--ehx-secondary);
  color: var(--ehx-foreground);
  font-size: 12px;
  font-weight: 500;
  text-decoration: none !important;
  transition: background-color 150ms ease, border-color 150ms ease;
}

#torrentform p a:hover {
  background-color: var(--ehx-accent);
  border-color: var(--ehx-ring);
}

#torrentform p a:not([style*="text-decoration"]) {
  background-color: color-mix(in srgb, var(--ehx-primary) 20%, var(--ehx-secondary));
  border-color: var(--ehx-primary);
  color: var(--ehx-foreground);
}

div.ido > form[action*="favorites.php"] input[type="submit"] {
  background-color: var(--ehx-primary);
  color: var(--ehx-primary-foreground);
  border-color: var(--ehx-primary);
}

.stuffbox,
#db,
#torrentinfo {
  background-color: var(--ehx-card);
  border: 1px solid var(--ehx-border);
  border-radius: var(--ehx-radius);
  color: var(--ehx-foreground);
  padding: 14px 16px;
  margin: 12px auto;
  box-sizing: border-box;
}

body:not(:has(#nb)):has(> .stuffbox) {
  padding: 8px !important;
}

body:not(:has(#nb)):has(> .stuffbox) > .stuffbox {
  width: auto !important;
  height: auto !important;
  margin: 0 auto !important;
}

.stuffbox #torrentinfo {
  border: none;
  padding: 0;
  margin: 0;
  background: transparent;
}

#torrentinfo table,
#torrentinfo div[style*="border"] {
  border-color: var(--ehx-border) !important;
}

input[name="torrent_info"] {
  width: auto !important;
}

/* Inline Torrents Table Action Buttons */
.ehx-tt-col,
.ehx-tt-cell {
  width: 1%;
  white-space: nowrap;
  text-align: center !important;
}

.ehx-tt-actions {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 5px;
}

.ehx-tt-btn,
.ehx-tt-toggle {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  height: 24px;
  padding: 0 9px;
  border-radius: calc(var(--ehx-radius) - 2px);
  border: 1px solid var(--ehx-border);
  background-color: var(--ehx-secondary);
  color: var(--ehx-foreground);
  font-family: var(--ehx-font);
  font-size: 11px;
  font-weight: 500;
  line-height: 1;
  cursor: pointer;
  white-space: nowrap;
  transition: background-color 120ms ease, border-color 120ms ease, color 120ms ease;
}

.ehx-tt-btn--dl {
  background-color: color-mix(in srgb, var(--ehx-primary) 18%, var(--ehx-secondary));
  border-color: color-mix(in srgb, var(--ehx-primary) 45%, var(--ehx-border));
  color: var(--ehx-foreground);
}

.ehx-tt-btn--dl:hover:not(:disabled) {
  background-color: var(--ehx-primary);
  border-color: var(--ehx-primary);
  color: var(--ehx-primary-foreground);
}

.ehx-tt-btn--magnet:hover:not(:disabled) {
  background-color: var(--ehx-accent);
  border-color: var(--ehx-ring);
}

.ehx-tt-toggle {
  margin-left: auto;
  height: 26px;
  padding: 0 10px;
  font-size: 12px;
}

.ehx-tt-toggle[data-active="1"] {
  background-color: var(--ehx-primary);
  border-color: var(--ehx-primary);
  color: var(--ehx-primary-foreground);
}

.ehx-tt-btn:disabled {
  opacity: 0.55;
  cursor: wait;
}
`,m_=`
/* ==========================================================================
   Settings Page (uconfig.php: #outer, 2-column masonry)
   ========================================================================== */

#outer {
  background-color: transparent;
  border: none;
  border-radius: var(--ehx-radius);
  max-width: 1260px;
  width: auto;
  margin: 12px auto;
  padding: 0 18px;
  box-sizing: border-box;
  color: var(--ehx-foreground);
}

#outer h1,
#outer h2 {
  color: var(--ehx-foreground);
  font-weight: 600;
  border-bottom: 1px solid var(--ehx-border);
  padding-bottom: 6px;
  margin: 0 0 10px;
}

body #profile_outer {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: flex-start;
  gap: 10px;
  width: 100%;
  max-width: 1220px;
  height: auto;
  min-height: 46px;
  background-color: var(--ehx-card);
  border: 1px solid var(--ehx-border);
  border-radius: var(--ehx-radius);
  color: var(--ehx-foreground);
  padding: 10px 14px;
  margin: 0 auto 14px;
  box-sizing: border-box;
}

#profile_form {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 8px;
  width: 100%;
  margin: 0;
}

#profile_outer > div,
#profile_form > div {
  display: inline-flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 8px;
  float: none;
  height: auto;
}

#profile_outer br {
  display: none;
}

body #profile_select {
  display: inline-flex;
  flex-direction: row;
  flex-wrap: wrap;
  align-items: center;
  gap: 8px;
  float: none;
  width: auto;
  height: auto;
  margin: 0;
  color: var(--ehx-foreground);
}

body #profile_select > div {
  display: inline-flex;
  flex-wrap: nowrap;
  align-items: center;
  gap: 8px;
  float: none;
  width: auto !important;
  height: auto !important;
  margin: 0 !important;
  padding: 0 !important;
}

body #profile_action:empty {
  display: none;
}

#outer > div > form:has(h2) {
  column-count: 2;
  column-gap: 14px;
  max-width: 1220px;
  margin: 0 auto;
}

#outer > div > form:has(h2) > a[name] {
  display: none;
}

@media (max-width: 960px) {
  #outer > div > form:has(h2) {
    column-count: 1;
  }
}

.ehx-uconfig-group {
  break-inside: avoid;
  page-break-inside: avoid;
  background-color: var(--ehx-card);
  border: 1px solid var(--ehx-border);
  border-radius: var(--ehx-radius);
  padding: 14px 16px;
  margin: 0 0 14px;
  display: flex;
  flex-direction: column;
  gap: 8px;
  box-sizing: border-box;
  min-width: 0;
}

.ehx-uconfig-group[data-ehx-wide="1"],
#apply {
  column-span: all;
}

.ehx-uconfig-group > h2 {
  margin: 0;
  padding: 0 0 8px;
  font-size: 14px;
  font-weight: 600;
  border-bottom: 1px solid var(--ehx-border);
}

.ehx-uconfig-group .optouter {
  background-color: transparent;
  border: none;
  border-radius: 0;
  padding: 0;
  margin: 0;
}

.ehx-uconfig-group .optouter + .optouter {
  padding-top: 10px;
  border-top: 1px solid var(--ehx-border);
}

.optouter {
  background-color: var(--ehx-card);
  border: 1px solid var(--ehx-border);
  border-radius: var(--ehx-radius);
  padding: 14px 16px;
  margin: 0 0 14px;
  box-sizing: border-box;
}

.optmain {
  color: var(--ehx-foreground);
  font-size: 12px;
}

.optsub {
  color: var(--ehx-muted-foreground);
  font-size: 11px;
  margin-top: 4px;
}

#outer label.lr,
#outer label.lc {
  display: flex;
  align-items: center;
  gap: 8px;
  width: fit-content;
  margin: 3px 0;
  font-size: 12px;
}

#outer table label.lc,
#outer table label.lr {
  display: inline-flex;
  margin: 0;
}

.optouter table {
  width: 100%;
  border-collapse: collapse;
  margin: 6px 0;
}

.optouter table th,
.optouter table td {
  padding: 5px 8px;
  border-bottom: 1px solid var(--ehx-border);
  text-align: center;
  font-size: 12px;
  color: var(--ehx-foreground);
}

.optouter table td:first-child {
  text-align: left;
}

.optrow {
  color: var(--ehx-foreground);
  border-bottom: 1px solid var(--ehx-border);
  padding: 6px 0;
}

.optrow:last-child {
  border-bottom: none;
}

#catset,
#catsel,
.ehx-uconfig-group div:has(> div > .cs) {
  display: grid !important;
  grid-template-columns: repeat(5, minmax(0, 1fr));
  gap: 6px;
  width: 100%;
  margin: 6px 0;
}

#catset > div,
#catsel > div,
.ehx-uconfig-group div:has(> div > .cs) > div {
  float: none !important;
  width: auto !important;
  margin: 0 !important;
}

#catset .cs,
#catsel .cs,
.ehx-uconfig-group div:has(> div > .cs) .cs {
  width: 100%;
  min-width: 0;
  padding: 6px 4px;
  text-align: center;
  box-sizing: border-box;
  margin: 0;
}

/* Key-value & description tables (Cover Scaling, Ratings, Thresholds, Viewport) */
.ehx-uconfig-group table.vdtable {
  width: 100%;
  border-collapse: collapse;
  margin: 4px 0;
}

.ehx-uconfig-group table.vdtable td {
  border-bottom: none;
  padding: 4px 0;
  vertical-align: middle;
  text-align: left;
  color: var(--ehx-muted-foreground);
  font-size: 12px;
  line-height: 1.45;
}

.ehx-uconfig-group table.vdtable td:first-child {
  width: 1%;
  white-space: nowrap;
  padding-right: 14px;
  color: var(--ehx-foreground);
}

.ehx-uconfig-group table.vdtable input[type="text"] {
  width: 76px !important;
  min-width: 76px;
  text-align: center;
  margin-right: 6px;
}

#ru {
  width: 96px !important;
  min-width: 96px;
  letter-spacing: 0.08em;
  font-family: ui-monospace, SFMono-Regular, monospace;
}

/* Excluded Languages matrix */
#xlasel {
  width: 100%;
  overflow-x: auto;
}

#xlasel table {
  width: 100% !important;
  table-layout: fixed;
  border-collapse: collapse;
  margin: 6px 0;
}

#xlasel th,
#xlasel td {
  width: auto !important;
  padding: 6px 4px;
  text-align: center;
  vertical-align: middle;
  box-sizing: border-box;
}

#xlasel th:first-child,
#xlasel td:first-child {
  width: 32% !important;
  text-align: left;
  font-weight: 500;
  padding-left: 4px;
}

#xlasel td > div {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 100%;
  margin: 0;
}

#xlasel label.lc {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  margin: 0;
  gap: 0;
}

/* Image Size Settings */
#xrsel {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 8px 18px;
  width: 100% !important;
}

#xrsel > div {
  float: none !important;
  width: auto !important;
  margin: 0 !important;
}

.optouter table:has(input[name="rx"]) {
  width: auto;
}

.optouter table:has(input[name="rx"]) td {
  border-bottom: none;
  text-align: left;
  padding: 4px 12px 4px 0 !important;
  white-space: nowrap;
}

input[name="rx"],
input[name="ry"] {
  width: 84px !important;
  text-align: center;
  margin-right: 6px;
}

/* Thumbnail Settings */
.optouter table:has(#tssel, #trsel) {
  width: 100%;
}

.optouter table:has(#tssel, #trsel) td {
  border-bottom: none;
  text-align: left;
  padding: 5px 8px 5px 0 !important;
  vertical-align: middle;
}

.optouter table:has(#tssel, #trsel) td:first-child {
  width: 56px;
  font-weight: 500;
  color: var(--ehx-muted-foreground);
}

#tssel,
#trsel {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 6px 18px;
  width: 100% !important;
}

#tssel > div,
#trsel > div {
  float: none !important;
  width: auto !important;
  margin: 0 !important;
}

/* Favorites category rename grid */
#favsel {
  display: grid !important;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 8px 12px;
  width: 100% !important;
  margin: 8px 0;
}

#favsel > div {
  display: flex;
  align-items: center;
  gap: 8px;
  float: none !important;
  width: auto !important;
  margin: 0 !important;
}

#favsel > div > div {
  float: none !important;
  width: auto !important;
  margin: 0 !important;
  padding: 0 !important;
}

#favsel > div > div:first-child {
  flex: 0 0 auto;
}

#favsel > div > div:last-child {
  flex: 1 1 auto;
  min-width: 0;
}

#favsel input[type="text"] {
  width: 100% !important;
  min-width: 0;
}

/* Excluded Uploaders */
#xu {
  width: 100% !important;
  min-height: 150px;
  box-sizing: border-box;
  resize: vertical;
}

/* Sticky Save bar */
#apply {
  column-span: all;
  position: sticky;
  bottom: 12px;
  z-index: 30;
  display: flex;
  justify-content: flex-end;
  align-items: center;
  padding: 10px 16px;
  margin-top: 12px;
  background-color: color-mix(in srgb, var(--ehx-card) 92%, transparent);
  backdrop-filter: blur(8px);
  border: 1px solid var(--ehx-border);
  border-radius: var(--ehx-radius);
  box-shadow: var(--ehx-shadow);
}

#apply input[type="submit"] {
  background-color: var(--ehx-primary);
  color: var(--ehx-primary-foreground);
  border-color: var(--ehx-primary);
  padding: 8px 28px;
  font-weight: 600;
}
`,x_=`
/* My Uploads (upld.exhentai.org/upld/manage: #lb, #m, table.mt) */
#lb {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: center;
  gap: 8px;
  max-width: 1220px;
  margin: 14px auto;
  padding: 0 16px;
  box-sizing: border-box;
}

#lb > div {
  display: inline-flex;
  align-items: center;
  margin: 0;
  padding: 0;
}

#lb a {
  display: inline-flex;
  align-items: center;
  height: 32px;
  padding: 0 14px;
  border-radius: var(--ehx-radius);
  border: 1px solid var(--ehx-border);
  background-color: var(--ehx-card);
  color: var(--ehx-foreground);
  font-size: 13px;
  font-weight: 500;
  text-decoration: none;
  transition: background-color 140ms ease, border-color 140ms ease;
}

#lb a:hover {
  background-color: var(--ehx-accent);
  border-color: var(--ehx-ring);
  text-decoration: none;
}

#lb a[style*="bold"] {
  background-color: var(--ehx-primary);
  color: var(--ehx-primary-foreground);
  border-color: var(--ehx-primary);
}

#m {
  max-width: 1220px;
  margin: 14px auto;
  padding: 16px 18px;
  background-color: var(--ehx-card);
  border: 1px solid var(--ehx-border);
  border-radius: var(--ehx-radius);
  color: var(--ehx-foreground);
  box-sizing: border-box;
}

#m .h {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
  margin-bottom: 12px;
}

#m .h .l {
  float: none;
  font-size: 15px;
  font-weight: 600;
  color: var(--ehx-foreground);
}

#m .h .r {
  float: none;
}

#m .h .c {
  display: none;
}

#m .h .r a {
  display: inline-flex;
  align-items: center;
  height: 28px;
  padding: 0 11px;
  border-radius: var(--ehx-radius);
  border: 1px solid var(--ehx-border);
  background-color: var(--ehx-secondary);
  color: var(--ehx-foreground);
  font-size: 12px;
  font-weight: 500;
  text-decoration: none;
}

#m .h .r a:hover {
  background-color: var(--ehx-accent);
  border-color: var(--ehx-ring);
}

#m table.mt {
  width: 100%;
  border-collapse: separate;
  border-spacing: 0;
  border: 1px solid var(--ehx-border);
  border-radius: var(--ehx-radius);
  overflow: hidden;
  margin: 0 0 14px;
  background-color: var(--ehx-background);
}

#m table.mt th {
  white-space: nowrap;
  background-color: var(--ehx-secondary);
  color: var(--ehx-muted-foreground);
  font-size: 11px;
  font-weight: 600;
  text-transform: uppercase;
  letter-spacing: 0.04em;
  padding: 9px 10px;
  border-bottom: 1px solid var(--ehx-border);
  text-align: left;
}

#m table.mt td {
  padding: 8px 10px;
  border-bottom: 1px solid var(--ehx-border);
  color: var(--ehx-foreground);
  font-size: 12px;
  vertical-align: middle;
}

#m table.mt tr:last-child td {
  border-bottom: none;
}

#m table.mt tr:nth-child(even) td {
  background-color: color-mix(in srgb, var(--ehx-secondary) 28%, transparent);
}

#m table.mt tr:hover td {
  background-color: var(--ehx-accent);
}

#m table.mt td a[href*="/g/"],
#m table.mt td a[href*="managegallery"] {
  font-weight: 500;
}

#m table.mt td:nth-child(5) {
  white-space: nowrap;
}

#m table.mt td:nth-child(5) a {
  display: inline-flex;
  align-items: center;
  height: 24px;
  padding: 0 8px;
  margin-right: 4px;
  border-radius: calc(var(--ehx-radius) - 2px);
  border: 1px solid var(--ehx-border);
  background-color: var(--ehx-secondary);
  color: var(--ehx-foreground);
  font-size: 11px;
  font-weight: 500;
  text-decoration: none;
}

#m table.mt td:nth-child(5) a:hover {
  background-color: var(--ehx-accent);
  border-color: var(--ehx-ring);
}

#m table.mt td:nth-child(5) a[href*="act=delete"]:hover {
  border-color: color-mix(in srgb, var(--ehx-danger) 55%, var(--ehx-border));
  background-color: color-mix(in srgb, var(--ehx-danger) 16%, transparent);
  color: var(--ehx-danger);
}

#m form > table:not(.mt),
#m .s > table:not(.mt) {
  margin-left: auto;
  border-collapse: separate;
  border-spacing: 8px 6px;
}

#m form > table:not(.mt) td,
#m .s > table:not(.mt) td {
  color: var(--ehx-muted-foreground);
  font-size: 12px;
  vertical-align: middle;
}

:root[data-ehx-fw="1"] #gdt,
:root[data-ehx-fw="1"] div.ido {
  margin-left: 16px;
  margin-right: 16px;
}

`;function __(){return[l_,h_,u_,d_,f_,c_,m_,p_,g_,x_].join(`
`)}const Cr="data-ehx-cloak",Nd="data-ehx-ready",ds="ehx-cloak-style",b_=2500,v_=[`html[${Cr}],`,`html[${Cr}] body {`,"  background-color: var(--ehx-background, #09090b) !important;","}",`html[${Cr}] body > *:not(#ehx-root) {`,"  opacity: 0 !important;","  visibility: hidden !important;","  pointer-events: none !important;","}",`html[${Cr}]::before {`,'  content: "";',"  position: fixed;","  top: 0;","  left: 0;","  right: 0;","  height: 2px;","  z-index: 2147483647;","  pointer-events: none;","  background-image: linear-gradient(90deg, transparent 0%, rgba(59,130,246,0.25) 28%, var(--ehx-primary, #3b82f6) 50%, rgba(59,130,246,0.25) 72%, transparent 100%);","  background-size: 200% 100%;","  animation: ehx-cloak-shimmer 1s linear infinite;","}",`html[${Nd}] body > *:not(#ehx-root) {`,"  transition: opacity 150ms ease-out;","}","@keyframes ehx-cloak-shimmer {","  from { background-position: 200% 0; }","  to { background-position: -200% 0; }","}"].join(`
`);let co=null,uo=null,Er=null;function Id(){co!==null&&(clearTimeout(co),co=null),uo!==null&&(clearTimeout(uo),uo=null),Er!==null&&typeof cancelAnimationFrame=="function"&&(cancelAnimationFrame(Er),Er=null)}function zd(){Id();const e=document.documentElement;e&&(e.removeAttribute(Cr),e.setAttribute(Nd,""),uo=setTimeout(()=>{uo=null,document.getElementById(ds)?.remove()},180))}function y_(){if(typeof document>"u"||document.readyState!=="loading"||document.body&&document.body.children.length>0)return;const e=document.documentElement;if(e){if(e.setAttribute(Cr,""),!document.getElementById(ds)){const t=document.createElement("style");t.id=ds,t.textContent=v_,(document.head??e).appendChild(t)}Id(),co=setTimeout(()=>{co=null,us()},b_)}}function us(){if(!(typeof document>"u")){if(document.hidden||typeof requestAnimationFrame!="function"){zd();return}Er===null&&(Er=requestAnimationFrame(()=>{Er=requestAnimationFrame(zd)}))}}const ps=new Map,hs=new Map,Rd="core.favcats.v1",ma=["#71717a","#ef4444","#f97316","#eab308","#22c55e","#84cc16","#06b6d4","#3b82f6","#a855f7","#ec4899"];function Dd(){return ft()==="exhentai"?"https://exhentai.org/api.php":"https://api.e-hentai.org/api.php"}function pt(e){const t=e.match(/\/(?:g|mpv)\/(\d+)\/([a-f0-9]+)/i);if(!t||!t[1]||!t[2])return null;const n=Number.parseInt(t[1],10);if(!Number.isFinite(n)||n<=0)return null;const r=t[2].toLowerCase();return{gid:n,token:r,key:`${n}.${r}`}}function Od(e){const t=e.match(/(-?\d+)px\s+(-?\d+)px/);if(!t||!t[1]||!t[2])return null;const n=Number.parseInt(t[1],10),r=Number.parseInt(t[2],10);if(!Number.isFinite(n)||!Number.isFinite(r))return null;const o=Math.abs(r)>=15?.5:0,a=5-Math.abs(n)/16-o;return Math.max(0,Math.min(5,Math.round(a*2)/2))}function Bd(e,t){return ps.get(`${e}.${t.toLowerCase()}`)??null}async function xa(e){const t=new Map,n=[],r=[];for(const a of e){const s=`${a.gid}.${a.token.toLowerCase()}`,i=ps.get(s);if(i){t.set(s,i);continue}const l=hs.get(s);if(l){n.push({key:s,promise:l});continue}r.some(([d])=>d===a.gid)||r.push([a.gid,a.token])}const o=Dd();for(let a=0;a<r.length;a+=25){const s=r.slice(a,a+25),i=ut({method:"POST",url:o,headers:{"Content-Type":"application/json"},data:JSON.stringify({method:"gdata",gidlist:s,namespace:1}),priority:4,kind:"api"}).then(l=>{const d=new Map;if(l.status<200||l.status>=300)return d;try{const u=JSON.parse(l.text);for(const c of u.gmetadata??[]){if(!c||c.error||typeof c.gid!="number")continue;const h=`${c.gid}.${(c.token||"").toLowerCase()}`;ps.set(h,c),d.set(h,c)}}catch{}return d}).finally(()=>{for(const[l,d]of s)hs.delete(`${l}.${d.toLowerCase()}`)});for(const[l,d]of s){const u=`${l}.${d.toLowerCase()}`,c=i.then(h=>h.get(u)??null);hs.set(u,c),n.push({key:u,promise:c})}}if(n.length>0){const a=await Promise.allSettled(n.map(s=>s.promise));for(let s=0;s<a.length;s+=1){const i=a[s],l=n[s];i?.status==="fulfilled"&&i.value&&l&&t.set(l.key,i.value)}}return t}async function w_(e){const t=await ut({method:"POST",url:Dd(),headers:{"Content-Type":"application/json"},data:JSON.stringify({method:"showpage",gid:e.gid,page:e.page,imgkey:e.imgkey,showkey:e.showkey}),priority:8,kind:"api"});if(t.status<200||t.status>=300)throw new Error(`showpage HTTP ${t.status}`);return JSON.parse(t.text)}async function k_(e){const n=`${location.origin}/gallerypopups.php?gid=${e.gid}&t=${encodeURIComponent(e.token)}&act=addfav`,r=new URLSearchParams({favcat:String(e.favcat),favnote:e.favnote??"",apply:e.favcat==="favdel"?"Apply Changes":"Add to Favorites",update:"1"}),o=await ut({method:"POST",url:n,headers:{"Content-Type":"application/x-www-form-urlencoded"},data:r.toString(),priority:12});return{ok:o.status>=200&&o.status<400,html:o.text}}function fs(){const e=Array.from({length:10},(n,r)=>`Favorites ${r}`),t=At(Rd,e);return!Array.isArray(t)||t.length!==10?e:t.map((n,r)=>typeof n=="string"&&n.trim()?n.trim():`Favorites ${r}`)}function Hd(e){e.length===10&&St(Rd,e)}function Fd(e=document){const t=Array.from(e.querySelectorAll(".ido > .nosel > .fp"));if(t.length>=10){const r=t.slice(0,10).map((o,a)=>{const s=o.querySelectorAll("div");return s[s.length-1]?.textContent?.trim()||`Favorites ${a}`});return Hd(r),r}const n=Array.from({length:10},(r,o)=>e.querySelector(`input[name="favorite_${o}"]`));if(n.every(Boolean)){const r=n.map((o,a)=>o?.value.trim()||`Favorites ${a}`);return Hd(r),r}return null}function Tr(e){return!e.blocks.length&&e.ocr.some(t=>t.lines.length>0)}async function P_(e,t,n){const r=await t(e);if(e.sourceLang||!Tr(r))return r;const o=r.contentLanguage.trim();if(!/^(?:[a-z]{2}|fil)(?:-[a-z0-9]+)*$/i.test(o))return r;const a=s=>s.toLowerCase().split("-")[0];if(a(o)===a(e.targetLang)||n)return r;try{const s=await t({...e,sourceLang:o,ocrLang:e.ocrLang||o});return s.blocks.length?s:r}catch{return r}}const S_=.3,C_=3,Ud=1,qd=/^#[0-9a-f]{6}$/i,jd=(e,t,n)=>Math.min(n,Math.max(t,e));function E_(e){if(!e)return null;if(e.original)return{original:!0};const t={};if(typeof e.text=="string"&&(t.text=e.text.slice(0,2e3)),typeof e.scale=="number"&&Number.isFinite(e.scale)){const n=jd(e.scale,S_,C_);Math.abs(n-1)>.005&&(t.scale=Math.round(n*100)/100)}typeof e.color=="string"&&qd.test(e.color)&&(t.color=e.color.toLowerCase()),typeof e.outline=="string"&&qd.test(e.outline)&&(t.outline=e.outline.toLowerCase());for(const n of["dx","dy"]){const r=e[n];typeof r=="number"&&Number.isFinite(r)&&Math.abs(r)>5e-4&&(t[n]=Math.round(jd(r,-Ud,Ud)*1e4)/1e4)}return e.hidden&&(t.hidden=!0),Object.keys(t).length?t:null}function T_(e,t){if(!e||typeof e!="object")return;const n={};for(const[r,o]of Object.entries(e)){const a=Number(r);if(!Number.isInteger(a)||a<0||a>=t)continue;const s=E_(o);s&&(n[a]=s)}return Object.keys(n).length?n:void 0}const L_=e=>!!(e&&(e.text!==void 0||e.scale!==void 0||e.dx||e.dy));function $_(e){return""}function M_(e){let t=0;for(const n of e){t+=n.translation.length*2;for(const r of n.lines)t+=r.background?.bytes.byteLength??0}return t}const xn=new Map,_n=new Map;let bn=0,_a=0;const A_={name:/^(thumb|tiny|small|medium|large|orig|original|\d{2,4}x\d{2,4}|\d{2,4})$/i,format:/^(jpe?g|png|webp|avif|gif|auto)$/i,fm:/^(jpe?g|png|webp|avif|gif|auto)$/i,q:/^\d+$/,quality:/^\d+$/,dpr:/^\d+(\.\d+)?$/,auto:/^[a-z,]+$/i};function N_(e){if(!e||e.startsWith("data:")||e.startsWith("blob:"))return e;try{const t=new URL(e,document.baseURI);for(const[r,o]of[...t.searchParams])A_[r.toLowerCase()]?.test(o)&&t.searchParams.delete(r);t.hash="";const n=t.searchParams.toString();return`${t.origin}${t.pathname}${n?`?${n}`:""}`}catch{return e}}function Wd(e,t){if(!e||!t||!(e.width>0&&e.height>0&&t.width>0&&t.height>0))return!0;const n=e.width/e.height/(t.width/t.height);return Math.abs(n-1)<=.02}function gs(e,t){const n=[N_(e),t.targetLang,t.sourceLang,t.ocrLang];return t.tileLongImages==="off"&&n.push("untiled"),n.join("\0")}function Kd(e){for(;bn>e&&xn.size+_n.size>1;){let t=null,n=1/0;for(const[r,o]of xn)o.used<n&&(n=o.used,t={map:"response",key:r});for(const[r,o]of _n)o.used<n&&(n=o.used,t={map:"render",key:r});if(!t)break;t.map==="response"?(bn-=xn.get(t.key)?.bytes??0,xn.delete(t.key)):(bn-=_n.get(t.key)?.blob.size??0,_n.delete(t.key))}}function I_(e,t,n){if(t.cacheBytes<=0)return null;const r=xn.get(e);return!r||!Wd(r.size,n)?null:(r.used=++_a,r.result)}function Vd(e,t,n,r){const o=n.cacheBytes;if(o<=0||Tr(t))return;const a=M_(t.blocks);if(a>o)return;const s=xn.get(e);s&&(bn-=s.bytes),xn.set(e,{result:t,bytes:a,used:++_a,size:r}),bn+=a,Kd(o)}const z_="\0",R_=Object.keys({fontFamily:0,fontWeight:0,textColor:0,outlineColor:0,fillColor:0,drawBackground:0,patchPadding:0,maxCanvasSide:0,mangaMinPx:0,verticalText:0,minReadablePx:0,supersample:0,mangaMode:0,mangaBoxGrowth:0,outlineScale:0,eraseMode:0,hullPadding:0,reflowHorizontal:0,bubbleShape:0,fitToBox:0,keepMinSize:0,lineSpacing:0,textAlign:0}).sort();function D_(e,t,n,r){const o=[e];for(const a of R_)o.push(`${a}=${String(t[a])}`);return o.push(`w=${Math.round(n/50)}`),o.join(z_)+$_()}function O_(e,t,n){if(t.cacheBytes<=0)return null;const r=_n.get(e);return!r||!Wd(r.size,n)?null:(r.used=++_a,r.blob)}function B_(e,t,n,r){const o=n.cacheBytes;if(o<=0||t.size>o)return;const a=_n.get(e);a&&(bn-=a.blob.size),_n.set(e,{blob:t,used:++_a,size:r}),bn+=t.size,Kd(o)}function H_(){const e=F_();return xn.clear(),_n.clear(),bn=0,e}const F_=()=>({entries:xn.size+_n.size,bytes:bn});function Gd(){throw new Error("No transport is installed: call setTransport() before translating")}const ge={AppliedFilter:{filterType:1,translate:3},AppliedFilter_Translate:{targetLanguage:1,sourceLanguage:2},AppliedFilters:{filter:1},CenterRotatedBox:{centerX:1,centerY:2,width:3,height:4,rotationZ:5},DeepGleamData:{translation:10},Geometry:{boundingBox:1},ImageData:{payload:1,imageMetadata:3},ImageMetadata:{width:1,height:2},ImagePayload:{imageBytes:1},LensOverlayClientContext:{platform:1,surface:2,localeContext:4,clientFilters:17,renderingContext:20},LensOverlayObjectsRequest:{requestContext:1,imageData:3},LensOverlayObjectsResponse:{text:3,deepGleams:4},LensOverlayRequestContext:{requestId:3,clientContext:4},LensOverlayRequestId:{uuid:1,sequenceId:2,imageSequenceId:3},LensOverlayServerError:{errorType:1},LensOverlayServerRequest:{objectsRequest:1},LensOverlayServerResponse:{error:1,objectsResponse:2},LocaleContext:{language:1,region:2,timeZone:3},RenderingContext:{renderingEnvironment:2},Text:{textLayout:1,contentLanguage:2},TextLayout:{paragraphs:1},TextLayout_Line:{words:1,geometry:2},TextLayout_Paragraph:{lines:2,geometry:3,writingDirection:4},TextLayout_Word:{plainText:2,textSeparator:3,geometry:4,type:5,formulaMetadata:6},TextLayout_Word_FormulaMetadata:{latex:1},TranslationData:{status:1,targetLanguage:2,sourceLanguage:3,translation:4,line:5,writingDirection:7,alignment:8},TranslationData_BackgroundImageData:{backgroundImage:1,verticalPadding:4,horizontalPadding:5},TranslationData_Line:{style:3,word:5,backgroundImageData:9},TranslationData_Line_Word:{start:1,end:2},TranslationData_Status:{code:1},TranslationData_TextStyle:{textColor:1,backgroundPrimaryColor:2}},vn={Varint:0,Fixed64:1,Length:2,Fixed32:5};function po(e){if(typeof e=="number"&&!Number.isInteger(e))throw new RangeError(`${e} is not an integer, so it has no varint encoding`);let t=BigInt.asUintN(64,BigInt(e));const n=[];for(;t>127n;)n.push(Number(t&127n)|128),t>>=7n;return n.push(Number(t)),n}function Yd(){const e=[],t={raw(n){return e.push(n),t},tag(n,r){return t.raw(po(n*8+r))},int(n,r){return r?t.tag(n,vn.Varint).raw(po(r)):t},str(n,r){if(!r)return t;const o=new TextEncoder().encode(r);return t.tag(n,vn.Length).raw(po(o.length)).raw(o)},bytes(n,r){return!r||!r.length?t:t.tag(n,vn.Length).raw(po(r.length)).raw(r)},float(n,r){if(!r)return t;const o=new Uint8Array(4);return new DataView(o.buffer).setFloat32(0,r,!0),t.tag(n,vn.Fixed32).raw(o)},sub(n,r){const o=Yd();r(o);const a=o.finish();return a.length?t.tag(n,vn.Length).raw(po(a.length)).raw(a):t},finish(){let n=0;for(const a of e)n+=a.length;const r=new Uint8Array(n);let o=0;for(const a of e)r.set(a,o),o+=a.length;return r}};return t}const Xd=10;function ms(e){const t=new DataView(e.buffer,e.byteOffset,e.byteLength),n={};let r=0;const o=()=>{let s=0n,i=0n;for(let l=0;l<Xd;l+=1){const d=e[r++];if(d===void 0)throw new Error("Truncated protobuf varint");if(i|=BigInt(d&127)<<s,!(d&128))return i;s+=7n}throw new Error(`Malformed protobuf varint at byte ${r}: longer than ${Xd} bytes`)},a=(s,i)=>{if(s<0||r+s>e.length)throw new Error(`Truncated protobuf ${i}: needs ${s} bytes at byte ${r}, ${e.length-r} left`)};for(;r<e.length;){const s=Number(o()),i=s>>3,l=s&7;let d;switch(l){case vn.Varint:d=o();break;case vn.Fixed64:a(8,"fixed64"),d=t.getFloat64(r,!0),r+=8;break;case vn.Length:{const u=Number(o());a(u,"length-delimited field"),d=e.subarray(r,r+u),r+=u;break}case vn.Fixed32:a(4,"fixed32"),d=t.getFloat32(r,!0),r+=4;break;default:throw new Error(`Unsupported protobuf wire type ${l} at byte ${r}`)}(n[i]??=[]).push(d)}return n}function Jd(e,t){return e?.[t]?.[0]}function U_(e,t){return e?.[t]??[]}function xs(e,t){const n=Jd(e,t);return n instanceof Uint8Array?n:null}function yt(e,t){const n=xs(e,t);return n?ms(n):null}function Zn(e,t){return U_(e,t).filter(n=>n instanceof Uint8Array).map(ms)}function Qn(e,t){const n=xs(e,t);return n?new TextDecoder().decode(n):""}function mt(e,t,n=0){const r=Jd(e,t);return r===void 0||r instanceof Uint8Array?n:Number(r)}const Zd=3,Qd=4,q_=2,j_=7,eu=14;function tu(){const e=BigInt(Math.floor(Math.random()*1073741824)),t=BigInt(Math.floor(Math.random()*4294967296));return e<<32n|t}function W_(e,t,n){e.int(ge.LensOverlayClientContext.platform,Zd),e.int(ge.LensOverlayClientContext.surface,Qd),e.sub(ge.LensOverlayClientContext.localeContext,r=>r.str(ge.LocaleContext.language,t.ocrLang||t.targetLang).str(ge.LocaleContext.region,t.region).str(ge.LocaleContext.timeZone,t.timeZone)),e.sub(ge.LensOverlayClientContext.clientFilters,r=>r.sub(ge.AppliedFilters.filter,o=>{if(!n){o.int(ge.AppliedFilter.filterType,j_);return}o.int(ge.AppliedFilter.filterType,q_),o.sub(ge.AppliedFilter.translate,a=>a.str(ge.AppliedFilter_Translate.targetLanguage,t.targetLang).str(ge.AppliedFilter_Translate.sourceLanguage,t.sourceLang))})),e.sub(ge.LensOverlayClientContext.renderingContext,r=>r.int(ge.RenderingContext.renderingEnvironment,eu))}function K_(e,t){e.sub(ge.ImageData.payload,n=>n.bytes(ge.ImagePayload.imageBytes,t.imageBytes)),e.sub(ge.ImageData.imageMetadata,n=>n.int(ge.ImageMetadata.width,t.width).int(ge.ImageMetadata.height,t.height))}function V_(e,t){return Yd().sub(ge.LensOverlayServerRequest.objectsRequest,n=>{n.sub(ge.LensOverlayObjectsRequest.requestContext,r=>{r.sub(ge.LensOverlayRequestContext.requestId,o=>o.int(ge.LensOverlayRequestId.uuid,tu()).int(ge.LensOverlayRequestId.sequenceId,1).int(ge.LensOverlayRequestId.imageSequenceId,1)),r.sub(ge.LensOverlayRequestContext.clientContext,o=>W_(o,t,!!t.targetLang))}),n.sub(ge.LensOverlayObjectsRequest.imageData,r=>K_(r,e))}).finish()}const G_=1,Y_=1;function ho(e){const t=yt(e,ge.Geometry.boundingBox);return t?{cx:mt(t,ge.CenterRotatedBox.centerX),cy:mt(t,ge.CenterRotatedBox.centerY),w:mt(t,ge.CenterRotatedBox.width),h:mt(t,ge.CenterRotatedBox.height),angle:mt(t,ge.CenterRotatedBox.rotationZ)*180/Math.PI}:null}function X_(e){const t={text:Qn(e,ge.TextLayout_Word.plainText),separator:Qn(e,ge.TextLayout_Word.textSeparator),geometry:ho(yt(e,ge.TextLayout_Word.geometry))};return mt(e,ge.TextLayout_Word.type)===Y_&&(t.type="FORMULA",t.latex=Qn(yt(e,ge.TextLayout_Word.formulaMetadata),ge.TextLayout_Word_FormulaMetadata.latex)),t}function nu(e){const t=yt(yt(e,ge.LensOverlayObjectsResponse.text),ge.Text.textLayout);return Zn(t,ge.TextLayout.paragraphs)}function J_(e){return nu(e).map(t=>({writingDirection:mt(t,ge.TextLayout_Paragraph.writingDirection),geometry:ho(yt(t,ge.TextLayout_Paragraph.geometry)),lines:Zn(t,ge.TextLayout_Paragraph.lines).map(n=>{const r=Zn(n,ge.TextLayout_Line.words).map(X_);return{text:r.map(o=>o.text+o.separator).join("").trim(),words:r,geometry:ho(yt(n,ge.TextLayout_Line.geometry))}})}))}function Z_(e){const t=yt(e,ge.TranslationData_Line.backgroundImageData);if(!t)return null;const n=xs(t,ge.TranslationData_BackgroundImageData.backgroundImage);return n?{bytes:n,vPad:mt(t,ge.TranslationData_BackgroundImageData.verticalPadding),hPad:mt(t,ge.TranslationData_BackgroundImageData.horizontalPadding)}:null}function Q_(e){const t=nu(e),n=Zn(e,ge.LensOverlayObjectsResponse.deepGleams),r=[];return t.forEach((o,a)=>{const s=n[a],i=s?yt(s,ge.DeepGleamData.translation):null;if(!i||mt(yt(i,ge.TranslationData.status),ge.TranslationData_Status.code)!==G_)return;const l=Zn(o,ge.TextLayout_Paragraph.lines),d=Zn(i,ge.TranslationData.line);if(l.length!==d.length)return;const u=d.map((c,h)=>{const g=yt(c,ge.TranslationData_Line.style),_=l[h];return{words:Zn(c,ge.TranslationData_Line.word).map(f=>[mt(f,ge.TranslationData_Line_Word.start),mt(f,ge.TranslationData_Line_Word.end)]),textColor:mt(g,ge.TranslationData_TextStyle.textColor),bgColor:mt(g,ge.TranslationData_TextStyle.backgroundPrimaryColor),geometry:_?ho(yt(_,ge.TextLayout_Line.geometry)):null,background:Z_(c)}});r.push({translation:Qn(i,ge.TranslationData.translation),geometry:ho(yt(o,ge.TextLayout_Paragraph.geometry)),sourceLang:Qn(i,ge.TranslationData.sourceLanguage),targetLang:Qn(i,ge.TranslationData.targetLanguage),writingDirection:mt(i,ge.TranslationData.writingDirection),alignment:mt(i,ge.TranslationData.alignment),lines:u})}),r}function eb(e){const t=ms(e),n=yt(t,ge.LensOverlayServerResponse.error),r=n?mt(n,ge.LensOverlayServerError.errorType):0;if(r)throw new Error(`Lens returned server error type ${r}`);const o=yt(t,ge.LensOverlayServerResponse.objectsResponse);return o?{contentLanguage:Qn(yt(o,ge.LensOverlayObjectsResponse.text),ge.Text.contentLanguage),ocr:J_(o),blocks:Q_(o)}:{contentLanguage:"",ocr:[],blocks:[]}}const tb=2,nb=7;function ru(e,t,n,r){const o=!!r.targetLang,a=s=>Object.fromEntries(Object.entries(s).filter(([,i])=>i));return JSON.stringify({objectsRequest:{requestContext:{requestId:{uuid:tu().toString(),sequenceId:1,imageSequenceId:1},clientContext:{platform:Zd,surface:Qd,localeContext:a({language:r.ocrLang||r.targetLang,region:r.region,timeZone:r.timeZone}),clientFilters:{filter:[o?{filterType:tb,translate:a({targetLanguage:r.targetLang,sourceLanguage:r.sourceLang})}:{filterType:nb}]},renderingContext:{renderingEnvironment:eu}}},imageData:{payload:{imageBytes:e},imageMetadata:{width:t,height:n}}}})}function ou(e){let t="";for(let n=0;n<e.length;n+=32768)t+=String.fromCharCode(...e.subarray(n,n+32768));return btoa(t)}function rb(e){const t=e.replace(/\s+/g,"").replace(/-/g,"+").replace(/_/g,"/"),n=atob(t),r=new Uint8Array(n.length);for(let o=0;o<n.length;o+=1)r[o]=n.charCodeAt(o);return r}function ob(e){const t=e.subarray(0,256);if(!t.length)return!1;for(const n of t)if(!(n>=65&&n<=90||n>=97&&n<=122||n>=48&&n<=57||n===43||n===47||n===61||n===45||n===95||n===10||n===13))return!1;return!0}async function ab(e,t,n,r,o){const a=await createImageBitmap(new Blob([e],{type:"image/jpeg"}));try{const s=Math.max(1,Math.round(t*r)),i=Math.max(1,Math.round(n*r)),l=document.createElement("canvas");l.width=s,l.height=i;const d=l.getContext("2d");if(!d)throw new Error("Could not get a 2d canvas context");d.drawImage(a,0,0,s,i);const u=await new Promise(c=>l.toBlob(c,"image/jpeg",o));if(!u)throw new Error("Could not encode the smaller picture");return{bytes:new Uint8Array(await u.arrayBuffer()),width:s,height:i}}finally{a.close()}}const ib=[[1,.7],[1,.55],[.85,.55],[.72,.55],[.6,.5],[.5,.5],[.4,.45],[.3,.4]];function sb(e,t,n){return{async build(r){const o=s=>({url:`${n}?%24alt=proto`,headers:{"Content-Type":"application/json","X-Goog-Api-Key":t.apiKey,"X-Goog-Encode-Response-If-Executable":"base64"},body:s}),a=ru(ou(e.imageBytes),e.width,e.height,t);if(r(a))return o(a);for(const[s,i]of ib){const l=await ab(e.imageBytes,e.width,e.height,s,i),d=ru(ou(l.bytes),l.width,l.height,t);if(r(d))return o(d)}throw new Error("The picture does not fit what this userscript host can send, even made small")},decode(r){return ob(r)?rb(new TextDecoder().decode(r)):r}}}const au="https://lensfrontend-pa.googleapis.com/v1/crupload",lb=3e4;async function iu(e,t){const n=await Gd().post({url:au,headers:{"Content-Type":"application/x-protobuf","X-Goog-Api-Key":t.apiKey},body:V_(e,t),timeoutMs:t.timeoutMs,text:sb(e,t,au)});try{return eb(n.bytes)}catch(r){throw new Error(`Could not parse the Lens response: ${r.message}`)}}async function cb(e){const t=Gd();let n;try{n=await t.get(e,lb,{...typeof location>"u"?{}:{referer:location.href}})}catch(r){const o=t.hint?.()??"";throw new Error(`Could not fetch the image (${r.message}).${o}`)}return new Blob([n.bytes],{type:n.contentType})}const db=64;function ub(e,t,n,r,o=db){if(t%o!==0||e.length<t*t*4||!(n>0)||!(r>0))return null;const a=t/o,s=new Float64Array(o*o);for(let d=0;d<t;d+=1){const u=Math.floor(d/a)*o;for(let c=0;c<t;c+=1){const h=(d*t+c)*4;s[u+Math.floor(c/a)]+=.299*e[h]+.587*e[h+1]+.114*e[h+2]}}const i=new Uint8Array(o*o),l=a*a;for(let d=0;d<i.length;d+=1)i[d]=Math.round(s[d]/l);return{gray:i,coarse:pb(i,o),aspect:n/r}}function pb(e,t){const n=t/8,r=[];for(let i=0;i<8;i+=1)for(let l=0;l<8;l+=1){let d=0;for(let u=0;u<n;u+=1)for(let c=0;c<n;c+=1)d+=e[(i*n+u)*t+l*n+c];r.push(d)}const o=r.reduce((i,l)=>i+l,0)/r.length;let a=0,s=0;for(let i=0;i<64;i+=1)r[i]<=o||(i<32?a|=1<<i:s|=1<<i-32);return[a>>>0,s>>>0]}function su(e,t,{maxArea:n,maxSide:r}){if(e*t<=n||e<=r&&t<=r)return{width:e,height:t};const o=Math.min(r/e,r/t);return{width:Math.max(1,Math.round(e*o)),height:Math.max(1,Math.round(t*o))}}function ba(e){return e instanceof HTMLImageElement?{width:e.naturalWidth,height:e.naturalHeight}:e instanceof HTMLVideoElement?{width:e.videoWidth,height:e.videoHeight}:{width:e.width,height:e.height}}function hb(e){{const t=e.element;return t.naturalWidth&&t.naturalHeight?t:null}}const er=128;function fb(e,t,n){const r=document.createElement("canvas");r.width=er,r.height=er;const o=r.getContext("2d",{willReadFrequently:!0});if(!o)return{hash:"",face:null};try{o.drawImage(e,0,0,er,er);const{data:a}=o.getImageData(0,0,er,er);let s=2166136261,i=16777619;for(let d=0;d<a.length;d+=1)s=Math.imul(s^a[d],16777619),i=Math.imul(i+a[d]+d,2246822507);const l=d=>(d>>>0).toString(36);return{hash:`${l(s)}.${l(i)}.${t}x${n}`,face:ub(a,er,t,n)}}catch{return{hash:"",face:null}}}function gb(e,t,n){return fb(e,t,n).hash}async function mb(e,t,n=()=>{}){const r=ba(e),{width:o,height:a}=su(r.width,r.height,t),s=document.createElement("canvas");s.width=o,s.height=a;const i=s.getContext("2d");if(!i)throw new Error("Could not get a 2d canvas context");i.fillStyle="#ffffff",i.fillRect(0,0,o,a),i.drawImage(e,0,0,o,a);const l=await new Promise((d,u)=>{try{s.toBlob(d,"image/jpeg",t.jpegQuality)}catch(c){u(c)}});if(!l)throw new Error("Canvas is tainted");return{imageBytes:new Uint8Array(await l.arrayBuffer()),width:o,height:a,source:e,sourceWidth:r.width,sourceHeight:r.height,release:n}}async function xb(e,t,n){const{width:r,height:o}=su(t.width,t.height,n),a=document.createElement("canvas");a.width=r,a.height=o;const s=a.getContext("2d");if(!s)throw new Error("Could not get a 2d canvas context");s.fillStyle="#ffffff",s.fillRect(0,0,r,o),s.drawImage(e,t.x,t.y,t.width,t.height,0,0,r,o);const i=await new Promise((l,d)=>{try{a.toBlob(l,"image/jpeg",n.jpegQuality)}catch(u){d(u)}});if(!i)throw new Error("Canvas is tainted");return{bytes:new Uint8Array(await i.arrayBuffer()),width:r,height:o}}async function _b(e){typeof e.decode=="function"&&await Promise.race([e.decode().catch(()=>{}),new Promise(t=>setTimeout(t,2e3))])}async function lu(e){const t=await cb(e);try{const n=await createImageBitmap(t);return{source:n,width:n.width,height:n.height,release:()=>n.close()}}catch(n){const r=await bb(t).catch(()=>null);if(!r)throw n;return{source:r.element,width:r.element.naturalWidth,height:r.element.naturalHeight,release:r.release}}}async function bb(e){const t=URL.createObjectURL(e),n=new Image;n.src=t;try{await n.decode()}catch(r){throw URL.revokeObjectURL(t),r}if(!n.naturalWidth||!n.naturalHeight)throw URL.revokeObjectURL(t),new Error("The image has no size of its own");return{element:n,release:()=>URL.revokeObjectURL(t)}}function vb(e){return new Promise((t,n)=>{const r=new Image;r.crossOrigin="anonymous",r.decoding="sync",r.onload=()=>t(r),r.onerror=()=>n(new Error("CORS load failed")),r.src=e})}function cu(e){try{const t=document.createElement("canvas");t.width=1,t.height=1;const n=t.getContext("2d");return n?(n.drawImage(e,0,0,1,1),n.getImageData(0,0,1,1),!0):!1}catch{return!1}}async function yb(e,t={}){if(t.bytes&&e.url)return lu(e.url);const n=hb(e);if(n instanceof HTMLImageElement&&await _b(n),n&&cu(n)){const o=ba(n);return{source:n,...o,release:()=>{}}}const r=e.url;if(!r)throw new Error(n?"This element is drawn from another origin and cannot be read":"There is nothing to read from this element");try{const o=await vb(r);if(cu(o)){const a=ba(o);return{source:o,...a,release:()=>{}}}}catch{}return lu(r)}const wb=.7,kb=1.5,Pb=4,_s=.25,du=12;function uu(e,t,n){if(n.tileLongImages==="off"||!(e>0&&t>0))return null;const{maxArea:r,maxSide:o}=n,a=Math.max(e,t),s=Math.min(e,t);if(e*t<=r||a<=o)return null;const i=o/a,l=Math.min(1,Math.sqrt(r/(e*t)));if(i>=wb*l)return null;const d=Math.min(o,Math.floor(r/s));let u=Math.round(Math.min(s*Pb,Math.max(s*kb,d)));if(u>=a)return null;let c=Math.ceil((a-u*_s)/(u*(1-_s)));if(c>du&&(c=du,u=Math.ceil(a/(c-(c-1)*_s))),c<2)return null;const h=Array.from({length:c},(f,b)=>Math.round(b*(a-u)/(c-1))),g=t>=e,_=h.map((f,b)=>{const v=h[b-1],w=h[b+1],k=v===void 0?0:(f+v+u)/2,x=w===void 0?a:(w+f+u)/2;return g?{x:0,y:f,width:e,height:u,bandStart:k,bandEnd:x}:{x:f,y:0,width:u,height:t,bandStart:k,bandEnd:x}});return{width:e,height:t,vertical:g,tiles:_}}function Sb(e,t,n){return uu(e,t,n)?".tiled":""}function Cb(e,t,n){return{cx:(t.x+e.cx*t.width)/n.width,cy:(t.y+e.cy*t.height)/n.height,w:e.w*t.width/n.width,h:e.h*t.height/n.height,angle:e.angle}}const fo=(e,t,n)=>e?Cb(e,t,n):null;function Eb(e,t,n){return{contentLanguage:e.contentLanguage,ocr:e.ocr.map(r=>({...r,geometry:fo(r.geometry,t,n),lines:r.lines.map(o=>({...o,geometry:fo(o.geometry,t,n),words:o.words.map(a=>({...a,geometry:fo(a.geometry,t,n)}))}))})),blocks:e.blocks.map(r=>({...r,geometry:fo(r.geometry,t,n),lines:r.lines.map(o=>({...o,geometry:fo(o.geometry,t,n)}))}))}}const pu=Math.PI/180;function bs(e,t){const n=e.w*t.width,r=e.h*t.height,o=Math.abs(Math.cos(e.angle*pu)),a=Math.abs(Math.sin(e.angle*pu)),s=(n*o+r*a)/2,i=(n*a+r*o)/2,l=e.cx*t.width,d=e.cy*t.height;return t.vertical?{a0:d-i,a1:d+i,c0:l-s,c1:l+s}:{a0:l-s,a1:l+s,c0:d-i,c1:d+i}}function hu(e){const t=e[0];if(!t)return null;const n={...t};for(const r of e)n.a0=Math.min(n.a0,r.a0),n.a1=Math.max(n.a1,r.a1),n.c0=Math.min(n.c0,r.c0),n.c1=Math.max(n.c1,r.c1);return n}function fu(e,t){const n=[e.geometry,...e.lines.map(r=>r.geometry)];return hu(n.flatMap(r=>r?[bs(r,t)]:[]))}function Tb(e,t){const n=e.lines.flatMap(o=>o.geometry?[Math.min(o.geometry.w*t.width,o.geometry.h*t.height)]:[]).sort((o,a)=>o-a),r=n[Math.floor(n.length/2)]??0;return Math.max(4,r*1.5)}const gu=(e,t)=>Math.max(0,t-e);function Lb(e,t){if(!e.extent||!t.extent)return null;const n=gu(Math.max(e.extent.a0,t.extent.a0),Math.min(e.extent.a1,t.extent.a1)),r=gu(Math.max(e.extent.c0,t.extent.c0),Math.min(e.extent.c1,t.extent.c1));if(n<=0||r<=0)return null;if(n*r>=.5*Math.min(e.area,t.area))return"same";const[o,a]=e.tile<t.tile?[e,t]:[t,e],s=o.cutEnd&&a.cutStart,i=Math.min(e.extent.c1-e.extent.c0,t.extent.c1-t.extent.c0);return s&&r>=.5*i?"pieces":null}function mu(e,t,n){const r=[];e.forEach((s,i)=>{const l=t.tiles[i];if(!l)return;const d=t.vertical?l.y:l.x,u=d+(t.vertical?l.height:l.width);s.forEach((c,h)=>{const g=fu(c,t),_=Tb(c,t),f=!!g&&i>0&&g.a0-d<=_,b=!!g&&i<t.tiles.length-1&&u-g.a1<=_,v=g?(g.a0+g.a1)/2:0,w=!g||v>=l.bandStart&&v<l.bandEnd;r.push({item:c,tile:i,index:h,extent:g,cutStart:f,cutEnd:b,rank:f||b?1:w?3:2,area:g?(g.a1-g.a0)*(g.c1-g.c0):0})})});const o=[...r].sort((s,i)=>i.rank-s.rank||i.area-s.area||s.tile-i.tile||s.index-i.index),a=[];for(const s of o){let i=s;for(const l of a){if(!i)break;if(l.tile===i.tile)continue;const d=Lb(i,l);if(!d)continue;const u=i.rank===1&&l.rank===1;if(d==="same"&&!u){i=null;break}const c=l.extent,h=[];i.item.lines.forEach((f,b)=>{if(!f.geometry)return;const v=bs(f.geometry,t),w=(v.a0+v.a1)/2;(w<c.a0||w>c.a1)&&h.push(b)});const g=h.length?n(i.item,h):null;if(!g){i=null;break}const _=fu(g,t);i={...i,item:g,extent:_,area:_?(_.a1-_.a0)*(_.c1-_.c0):0}}i&&a.push(i)}return a.sort((s,i)=>s.tile-i.tile||s.index-i.index).map(s=>s.item)}function xu(e,t,n){const r=e.geometry;if(!r||Math.abs(r.angle)>1)return r;const o=hu(t.flatMap(d=>d.geometry?[bs(d.geometry,n)]:[]));if(!o)return r;const[a,s,i,l]=n.vertical?[o.c0,o.c1,o.a0,o.a1]:[o.a0,o.a1,o.c0,o.c1];return{cx:(a+s)/2/n.width,cy:(i+l)/2/n.height,w:(s-a)/n.width,h:(l-i)/n.height,angle:0}}function $b(e,t,n){const r=t.flatMap(o=>e.lines[o]??[]);return{...e,lines:r,geometry:xu(e,r,n)}}function Mb(e,t,n){const r=t.flatMap(i=>e.lines[i]??[]),o=r.flatMap(i=>i.words);if(!o.length)return null;const a=Math.min(...o.map(([i])=>i)),s=Math.max(...o.map(([,i])=>i));return{...e,translation:e.translation.slice(a,s),geometry:xu(e,r,n),lines:r.map(i=>({...i,words:i.words.map(([l,d])=>[l-a,d-a])}))}}function Ab(e,t){const n=t.map((r,o)=>{const a=e.tiles[o];return a?Eb(r,a,e):{contentLanguage:"",ocr:[],blocks:[]}});return{contentLanguage:n.find(r=>r.contentLanguage)?.contentLanguage??"",ocr:mu(n.map(r=>r.ocr),e,(r,o)=>$b(r,o,e)),blocks:mu(n.map(r=>r.blocks),e,(r,o)=>Mb(r,o,e))}}const Nb=2;function Ib(e){if(e?.name==="TimeoutError")return!1;const t=/\bHTTP (\d{3})\b/.exec(String(e?.message??""))?.[1];return t?t==="408"||t==="429"||!t.startsWith("4"):!0}async function zb(e,t,n){const{width:r,height:o}=ba(e),a=uu(r,o,t);if(!a){const h=await mb(e,t);return P_(t,g=>iu(h,g),n)}const s=a.tiles.length,i=new Array(s),l=async h=>{const g=a.tiles[h];if(!g)return;const _=async()=>{const f=await xb(e,g,t);return iu({imageBytes:f.bytes,width:f.width,height:f.height},t)};try{try{i[h]=await _()}catch(f){if(!Ib(f))throw f;i[h]=await _()}}catch(f){throw new Error(`part ${h+1} of ${s} of a long picture: ${f.message}`)}};await l(0);let d=1,u=null;const c=async()=>{for(;!u&&d<s;){const h=d;d+=1;try{await l(h)}catch(g){u??=g}}};if(await Promise.all(Array.from({length:Nb},c)),u)throw u;return Ab(a,i)}const _u={RightToLeft:1,TopToBottom:2},vs={Left:0,Right:1,Center:2},yn=3,va=150,ys=.02,Rb=new Set(["ar","bal","ckb","dv","fa","he","iw","ji","ks","ps","sd","ug","ur","yi"]),bu=new Set(["ja","zh","ko","yue"]),Db=Math.PI/180;let ws;function Ob(){return ws===void 0&&(ws=typeof document>"u"?null:document.createElement("canvas").getContext("2d")),ws}function ya(e,t,n=400){return n===400?`${e}px ${t}`:`${n} ${e}px ${t}`}const ks=e=>e.split("-")[0]?.toLowerCase()??"";function vu(e,t,n,r,o=va,a=400){const s=Ob();if(!s)return yn;let i=yn,l=o;for(;i<=l;){const d=i+l>>1;s.font=ya(d,r,a);const u=s.measureText(e),c=u.fontBoundingBoxAscent+u.fontBoundingBoxDescent;u.width>=t||c>=n?l=d-1:i=d+1}return Math.max(yn,Math.min(i-1,o))}function yu(e,t,n){let r="";return t.words.forEach(([o,a],s)=>{r+=e.slice(o,a);const i=t.words[s+1];i?r+=e.slice(a,i[0]):n?.words[0]&&(r+=e.slice(a,n.words[0][0]))}),r}function go(e,t,n,r=!1){const o=[];for(const a of t.split(`
`)){if(!a){o.push("");continue}const s=r?[...a]:a.split(/\s+/),i=r?"":" ";let l="";for(const d of s){const u=l?`${l}${i}${d}`:d;e(u)<=n||!l?l=u:(o.push(l),l=d)}l&&o.push(l)}return o}function Bb(e,t,n,r,o,a,s=!1,i=va){let l=yn,d=i,u=[];for(;l<=d;){const h=l+d>>1;e(h);const g=go(t,r,o,s);g.reduce((f,b)=>Math.max(f,t(b)),0)>=o||g.length*n(h)>=a?d=h-1:(l=h+1,u=g)}const c=Math.max(yn,Math.min(l-1,i));return u.length||(e(c),u=go(t,r,o,s)),{size:c,lines:u}}function Bn(e){const t=(e>>>24&255)/255;return`rgba(${e>>16&255}, ${e>>8&255}, ${e&255}, ${t})`}function wu(e,t){return e.writingDirection!==_u.TopToBottom?!1:t==="keep"?!0:t==="horizontal"?!1:bu.has(ks(e.targetLang))}function ku(e){return bu.has(ks(e.targetLang))}function tr(e){return e.writingDirection===_u.RightToLeft?!0:Rb.has(ks(e.targetLang))}function Pu(e,t,n="auto"){if(n!=="auto")return{left:"flex-start",center:"center",right:"flex-end"}[n];const o={[vs.Left]:"flex-start",[vs.Right]:"flex-end",[vs.Center]:"center"}[e]??"center";return t&&o==="flex-start"?"flex-end":o}const Hb=[[4352,4607],[11904,12351],[12353,13311],[13312,19903],[19968,40959],[44032,55215],[63744,64255],[65040,65103],[65280,65376],[65504,65510]],Fb=e=>{const t=e.codePointAt(0)??0;return Hb.some(([n,r])=>t>=n&&t<=r)},Ub=new Set("、。，．"),qb=new Set("ー〜～‐‑‒–—―－…‥（）｛｝〔〕［］【】「」『』〈〉《》");function Su(e){const t=[];for(const n of e){let r=Fb(n);const o=t[t.length-1];/\s/.test(n)&&o&&(r=o[0]),o&&o[0]===r?o[1]+=n:t.push([r,n])}return t}function Cu(e,t,n){const r=e.angle*Db,o=Math.abs(Math.cos(r)),a=Math.abs(Math.sin(r)),s=e.w*o+e.h*a,i=e.w*a+e.h*o,l=Math.min(1,t/s,n/i),d=e.w*l,u=e.h*l,c=(d*o+u*a)/2,h=(d*a+u*o)/2,g=(_,f,b)=>f*2>=b?b/2:Math.min(Math.max(_,f),b-f);return{cx:g(e.cx,c,t),cy:g(e.cy,h,n),w:d,h:u}}const Ps=(e,t,n)=>({left:(e.cx-e.w/2)*t,right:(e.cx+e.w/2)*t,top:(e.cy-e.h/2)*n,bottom:(e.cy+e.h/2)*n}),wa=2;function Ss(e,t,n,r,o){const a=(e.right-e.left)*(n-1)/2,s=(e.bottom-e.top)*(n-1)/2;let i=Math.max(0,e.left-a),l=Math.min(r,e.right+a),d=Math.max(0,e.top-s),u=Math.min(o,e.bottom+s);for(const c of t)c.bottom>e.top&&c.top<e.bottom&&(c.right<=e.left&&(i=Math.max(i,c.right+wa)),c.left>=e.right&&(l=Math.min(l,c.left-wa))),c.right>e.left&&c.left<e.right&&(c.bottom<=e.top&&(d=Math.max(d,c.bottom+wa)),c.top>=e.bottom&&(u=Math.min(u,c.top-wa)));return{left:Math.min(i,e.left),right:Math.max(l,e.right),top:Math.min(d,e.top),bottom:Math.max(u,e.bottom)}}function jb(e){return e===!0||e==="on"?"on":e===!1||e==="off"?"off":"auto"}const Wb=3,Kb=12,Vb=2.5,Gb=3.2,Yb=4,Xb=.15,Cs=e=>{const t=[...e].sort((n,r)=>n-r);return t[t.length>>1]??0};function Jb(e,t,n=Wb){if(e.length<Math.max(2,n))return!1;const r=t.right-t.left,o=t.bottom-t.top,a=e.length>=Yb?Gb:Vb;if(!(r>0)||!(o>0)||r>a*o)return!1;const s=[...e].sort((u,c)=>u.top+u.bottom-(c.top+c.bottom));for(let u=1;u<s.length;u+=1){const c=s[u-1];if(s[u].top<(c.top+c.bottom)/2)return!1}const i=s.map(u=>(u.right-u.left)/Math.max(1,u.bottom-u.top));if(Cs(i)>Kb)return!1;const l=s.map(u=>(u.left+u.right)/2),d=Cs(l);return l.every(u=>Math.abs(u-d)<=Xb*r)}function Eu(e,t){return t>0&&e.some(n=>n<t)}function Zb(e,t,n){if(e.length<2||e.length!==t.length||!Eu(t,n))return!1;const r=e.map((o,a)=>({cy:(o.top+o.bottom)/2,size:Math.max(t[a]??0,n)})).sort((o,a)=>o.cy-a.cy);for(let o=1;o<r.length;o+=1){const a=r[o-1],s=r[o];if(s.cy-a.cy<(a.size+s.size)/2)return!0}return!1}const Qb=32,ev=.4,tv=.3,Tu=(e,t,n)=>({x0:Math.max(0,Math.min(t,Math.floor(e.left))),y0:Math.max(0,Math.min(n,Math.floor(e.top))),x1:Math.max(0,Math.min(t,Math.ceil(e.right))),y1:Math.max(0,Math.min(n,Math.ceil(e.bottom)))});function nv(e,t,n,r,o=1/0){const{data:a,width:s,height:i}=e;if(s<1||i<1)return null;const l=t.map(y=>Tu(y,s,i)).filter(y=>y.x1>y.x0&&y.y1>y.y0);if(!l.length)return null;const d=new Uint32Array(4096),u=y=>a[y]>>4<<8|a[y+1]>>4<<4|a[y+2]>>4;let c=0;for(const y of l)for(let q=y.y0;q<y.y1;q+=1)for(let z=y.x0;z<y.x1;z+=1){const R=u((q*s+z)*4);d[R]=d[R]+1,c+=1}let h=0;for(let y=1;y<d.length;y+=1)d[y]>d[h]&&(h=y);let g=0,_=0,f=0,b=0;for(const y of l)for(let q=y.y0;q<y.y1;q+=1)for(let z=y.x0;z<y.x1;z+=1){const R=(q*s+z)*4;u(R)===h&&(g+=a[R],_+=a[R+1],f+=a[R+2],b+=1)}if(!b)return null;g/=b,_/=b,f/=b;const v=new Uint8Array(s*i);for(let y=0,q=0;y<v.length;y+=1,q+=4)Math.max(Math.abs(a[q]-g),Math.abs(a[q+1]-_),Math.abs(a[q+2]-f))<=Qb&&(v[y]=1);for(const y of n){const q=Tu(y,s,i);for(let z=q.y0;z<q.y1;z+=1)v.fill(3,z*s+q.x0,z*s+q.x1)}const w=new Int32Array(s*i);let k=0,x=0;for(const y of l)for(let q=y.y0;q<y.y1;q+=1)for(let z=q*s+y.x0;z<q*s+y.x1;z+=1)v[z]===1&&(v[z]=2,w[k]=z,k+=1,x+=1);if(x<c*ev)return null;for(;k>0;){k-=1;const y=w[k],q=y%s;q>0&&v[y-1]===1&&(v[y-1]=2,w[k]=y-1,k+=1),q<s-1&&v[y+1]===1&&(v[y+1]=2,w[k]=y+1,k+=1),y>=s&&v[y-s]===1&&(v[y-s]=2,w[k]=y-s,k+=1),y+s<v.length&&v[y+s]===1&&(v[y+s]=2,w[k]=y+s,k+=1)}for(let y=0;y<i;y+=1)if(r.left&&v[y*s]===2||r.right&&v[y*s+s-1]===2)return null;for(let y=0;y<s;y+=1)if(r.top&&v[y]===2||r.bottom&&v[(i-1)*s+y]===2)return null;let S=i,P=0;const C=[];for(const y of l){for(let q=y.y0;q<y.y1;q+=1)v.fill(2,q*s+y.x0,q*s+y.x1);S=Math.min(S,y.y0),P=Math.max(P,y.y1),C.push(Math.min(y.x1-y.x0,y.y1-y.y0))}const $=Cs(C);for(let y=S;y<P;y+=1){let q=-1;for(let z=0;z<s;z+=1)if(v[y*s+z]===2){if(q>=0&&z-q>1&&z-q-1<=$){let R=!0;for(let Q=q+1;Q<z;Q+=1)v[y*s+Q]===3&&(R=!1);R&&v.fill(2,y*s+q+1,y*s+z)}q=z}}const I=new Int32Array(i).fill(-1),A=new Int32Array(i).fill(-1),O=[...l].sort((y,q)=>y.y0+y.y1-(q.y0+q.y1))[l.length>>1],W=Math.min(i-1,O.y0+O.y1>>1),G=Math.min(s-1,O.x0+O.x1>>1);let de=G,X=G+1;for(;de>0&&v[W*s+de-1]===2;)de-=1;for(;X<s&&v[W*s+X]===2;)X+=1;I[W]=de,A[W]=X;const Z=(y,q,z)=>{let R=0,Q=q;for(;Q>0&&v[y*s+Q]===2&&v[y*s+Q-1]===2;)Q-=1;for(;Q<z;){if(v[y*s+Q]!==2){Q+=1;continue}let se=Q;for(;se<s&&v[y*s+se]===2;)se+=1;const L=Math.min(se,z)-Math.max(Q,q);L>R&&(R=L,I[y]=Q,A[y]=se),Q=se}return R>0};let ne=W,V=W+1;for(let y=W-1;y>=0&&Z(y,I[y+1],A[y+1]);y-=1)ne=y;for(let y=W+1;y<i&&Z(y,I[y-1],A[y-1]);y+=1)V=y+1;let T=0;for(let y=ne;y<V;y+=1)T=Math.max(T,A[y]-I[y]);const H=y=>A[y]-I[y]<T*tv;for(;ne<S&&H(ne);)ne+=1;for(;V>P&&H(V-1);)V-=1;let oe=0;for(let y=ne;y<V;y+=1)oe+=A[y]-I[y];return oe>o?null:{width:s,height:i,top:ne,bottom:V,left:I,right:A}}function rv(e,t,n,r,o){return{top:n+e.top*o,bottom:n+e.bottom*o,span(a,s){const i=Math.floor((a-n)/o),l=Math.ceil((s-n)/o);if(i<e.top||l>e.bottom||l<=i)return null;let d=-1/0,u=1/0;for(let c=i;c<l;c+=1)d=Math.max(d,e.left[c]),u=Math.min(u,e.right[c]);return u>d?[t+d*r,t+u*r]:null}}}function ov(e,t,n,r){return{top:t-r,bottom:t+r,span(o,a){const s=Math.max(Math.abs(o-t),Math.abs(a-t))/r;if(!(s<1)||!(n>0))return null;const i=n*Math.sqrt(1-s*s);return[e-i,e+i]}}}const av=.25;function Lu(e,t,n,r,o){const a=r*o,s=r*av,i=(n.top+n.bottom)/2,l=n.bottom-n.top;for(let d=1;d*a<=l&&d<=e.length;d+=1){const u=[];let c=0;const h=i-d*a/2;for(let g=0;g<d&&c<e.length;g+=1){const _=h+g*a+(a-r)/2,f=n.span(_-s,_+r+s);if(!f)break;const b=f[0]+s,v=f[1]-s,w=c;let k=0;for(;c<e.length;){const x=k+(c>w?t:0)+e[c];if(x>v-b)break;k=x,c+=1}if(c===w)break;u.push({from:w,to:c,left:b,right:v,y:_})}if(c>=e.length)return u}return null}function iv(e,t,n,r,o,a){const s=Lu(t.map(e),n?e(n):0,r,o,a);if(!s)return null;const i=[];for(const l of s){const d=t.slice(l.from,l.to).join(n);if(e(d)>l.right-l.left)return null;i.push({text:d,left:l.left,right:l.right,y:l.y})}return i}function sv(e,t,n,r,o,a=!1,s=va){const i=n.trim().replace(/\s+/g," ");if(!i)return null;const l=a?[...i]:i.split(" "),d=a?"":" ",u=Math.max(yn,Math.floor(s));e(u);const c=l.map(t),h=d?t(d):0;for(let g=u;g>=yn;g-=1){const _=g/u;if(!Lu(c.map(b=>b*_),h*_,r,g,o))continue;e(g);const f=iv(t,l,d,r,g,o);if(f)return{size:g,lines:f}}return null}function lv(e,t,n){const r=e.cx*t,o=e.cy*n,a=e.w*t/2,s=e.h*n/2,i=e.angle*Math.PI/180,l=Math.cos(i),d=Math.sin(i);return[[-a,-s],[a,-s],[a,s],[-a,s]].map(([u,c])=>({x:r+u*l-c*d,y:o+u*d+c*l}))}const cv=(e,t,n)=>(t.x-e.x)*(n.y-e.y)-(t.y-e.y)*(n.x-e.x);function dv(e){if(e.length<3)return[...e];const t=[...e].sort((r,o)=>r.x-o.x||r.y-o.y),n=r=>{const o=[];for(const a of r){for(;o.length>=2;){const s=o[o.length-1],i=o[o.length-2];if(cv(i,s,a)>0)break;o.pop()}o.push(a)}return o.pop(),o};return[...n(t),...n([...t].reverse())]}function uv(e,t,n,r){if(t.length<3)return;e.save(),e.beginPath();const[o,...a]=t;e.moveTo(o.x,o.y);for(const s of a)e.lineTo(s.x,s.y);e.closePath(),e.fillStyle=n,r>0&&(e.strokeStyle=n,e.lineWidth=r*2,e.lineJoin="round",e.lineCap="round",e.stroke()),e.fill(),e.restore()}const Lr=Math.PI/180;function $r(e,t,n,r,o,a){o<=0||!a||(e.save(),e.strokeStyle=a,e.lineWidth=o*2,e.lineJoin="round",e.lineCap="round",e.miterLimit=2,e.strokeText(t,n,r),e.restore())}function pv({ctx:e},t,n,r,o,a,s,i){const l=o*1.16;let d=0;for(const[c,h]of Su(t))d+=c?l*[...h].length:e.measureText(h).width;let u=(r-d)/2;e.textBaseline="top",e.textAlign="left";for(const[c,h]of Su(t))if(c)for(const g of h){const _=e.measureText(g).width;if(qb.has(g)){e.save(),e.translate(n/2,u+l/2),e.rotate(90*Lr),e.textAlign="center",e.textBaseline="middle",$r(e,g,0,0,s,i),e.fillStyle=a,e.fillText(g,0,0),e.restore(),u+=l;continue}const f=Ub.has(g),b=(n-_)/2+(f?_*.45:0),v=u-(f?l*.4:0);$r(e,g,b,v,s,i),e.fillStyle=a,e.fillText(g,b,v),u+=l}else{const g=e.measureText(h).width;e.save(),e.translate(n/2,u),e.rotate(90*Lr),$r(e,h,0,-o/2,s,i),e.fillStyle=a,e.fillText(h,0,-o/2),e.restore(),u+=g}}function hv(e,t,n,r){const o=t.geometry;if(!o||o.w<=0||o.h<=0)return;const{ctx:a,width:s,height:i,fontFamily:l,fontWeight:d}=e,u=Cu({cx:(r.left+r.right)/2,cy:(r.top+r.bottom)/2,w:r.right-r.left,h:r.bottom-r.top,angle:o.angle},s,i),c=u.w,h=u.h,g=t.lines[0];if(!g)return;const _=t.translation.trim();if(!_)return;a.save(),a.translate(u.cx,u.cy),a.rotate(o.angle*Lr),a.direction=tr(t)?"rtl":"ltr";const f=n.lineSpacing>0?n.lineSpacing:1.25,b=ku(t),v=ne=>a.measureText(ne).width,w=ne=>ne.reduce((V,T)=>Math.max(V,v(T)),0),k=ne=>{a.font=ya(ne,l,d)},{size:x}=Bb(k,v,ne=>ne*f,_,c,h,b,e.maxFontPx),S=n.keepMinSize?Math.max(yn,e.minFontPx):yn;let P=Math.max(x,e.minFontPx);k(P);let C=go(v,_,c,b);const $=w(C);if($>c&&P>S&&(P=Math.max(S,P*c/$),k(P),C=go(v,_,c,b)),n.fitToBox)for(let ne=0;ne<3;ne+=1){const V=C.length*P*f;if(V<=h||P<=S)break;P=Math.max(S,P*h/V),k(P),C=go(v,_,c,b)}const I=P*f,A=Math.max(c,w(C)),O=C.length*I;(A>c||O>h)&&Mu(e,{w:A,h:O},{cx:u.cx,cy:u.cy,angle:o.angle,rtl:tr(t)}),a.textAlign="left",a.textBaseline="top";const W=n.textColor||Bn(g.textColor),G=Math.max(0,Math.round(P*ys*2*n.outlineScale)),de=n.outlineColor||Bn(g.bgColor),X=Pu(t.alignment,tr(t),n.textAlign);let Z=-O/2;for(const ne of C){const V=a.measureText(ne).width,T=X==="flex-start"?-A/2:X==="flex-end"?A/2-V:-V/2;$r(a,ne,T,Z,G,de),a.fillStyle=W,a.fillText(ne,T,Z),Z+=I}a.restore()}const fv=1.5,gv=12e4,mv=.5,xv=1,_v=1.6;function bv(e,t,n,r,o,a,s){const i=Math.max(o.right-o.left,o.bottom-o.top)*fv;if(!(i>0))return null;const l=Ss(o,s,1e6,n,r),d={left:o.left-i>l.left,top:o.top-i>l.top,right:o.right+i<l.right,bottom:o.bottom+i<l.bottom},u=Math.floor(Math.max(l.left,o.left-i)/t),c=Math.floor(Math.max(l.top,o.top-i)/t),h=Math.ceil(Math.min(l.right,o.right+i)/t)-u,g=Math.ceil(Math.min(l.bottom,o.bottom+i)/t)-c;if(h<2||g<2)return null;const _=Math.min(1,Math.sqrt(gv/(h*g))),f=Math.max(1,Math.round(h*_)),b=Math.max(1,Math.round(g*_)),v=h/f*t,w=g/b*t,k=u*t,x=c*t;let S;try{const $=document.createElement("canvas");$.width=f,$.height=b;const I=$.getContext("2d",{willReadFrequently:!0});if(!I)return null;I.fillStyle="#ffffff",I.fillRect(0,0,f,b),I.imageSmoothingQuality="high",I.drawImage(e,u,c,h,g,0,0,f,b),S=I.getImageData(0,0,f,b)}catch{return null}const P=($,I=0)=>({left:($.left-I-k)/v,right:($.right+I-k)/v,top:($.top-I-x)/w,bottom:($.bottom+I-x)/w}),C=nv(S,a.map($=>P($)),s.map($=>P($,2)),d,mv*n*r/(v*w));return C?{mask:C,x:k,y:x,scaleX:v,scaleY:w}:null}function $u(e,t,n,r,o){const a=t.lines[0],s=t.translation.trim();if(!a||!s)return!1;const{ctx:i,fontFamily:l,fontWeight:d}=e,u=n.lineSpacing>0?n.lineSpacing:1.25,c=x=>i.measureText(x).width,h=x=>{i.font=ya(x,l,d)},g=t.lines.flatMap(x=>x.geometry?[Math.min(x.geometry.w*e.width,x.geometry.h*e.height)]:[]).sort((x,S)=>x-S),_=g[g.length>>1]??0,f=_>0?Math.min(e.maxFontPx,Math.max(_*_v,e.minFontPx)):e.maxFontPx;i.save(),i.translate(o.x,o.y),i.rotate(o.angle*Lr),i.direction=tr(t)?"rtl":"ltr";const b=sv(h,c,s,r,u,ku(t),f);if(!b||b.size<e.minFontPx&&(!n.fitToBox||n.keepMinSize))return i.restore(),!1;i.textAlign="left",i.textBaseline="top";const v=n.textColor||Bn(a.textColor),w=Math.max(0,Math.round(b.size*ys*2*n.outlineScale)),k=n.outlineColor||Bn(a.bgColor);for(const x of b.lines){const S=c(x.text),P=n.textAlign==="left"?x.left:n.textAlign==="right"?x.right-S:(x.left+x.right-S)/2;$r(i,x.text,P,x.y,w,k),i.fillStyle=v,i.fillText(x.text,P,x.y)}return i.restore(),!0}function vv(e,t,n){const{ctx:r,width:o,height:a}=e,s=[];let i=1/0;for(const u of t.lines)u.geometry&&(s.push(...lv(u.geometry,o,a)),i=Math.min(i,u.geometry.w*o,u.geometry.h*a));if(s.length<3)return;const l=t.lines.find(u=>u.geometry)??t.lines[0];if(!l)return;const d=Number.isFinite(i)?i*n.hullPadding:0;uv(r,dv(s),n.fillColor||Bn(l.bgColor),d)}function Mu(e,t,n){const r=n.angle*Lr,o=Math.abs(Math.cos(r)),a=Math.abs(Math.sin(r)),s=(t.w*o+t.h*a)/2,i=(t.w*a+t.h*o)/2,l=(g,_,f,b)=>_*2>=f?b?f-_-g:_-g:g-_<0?_-g:g+_>f?f-_-g:0,d=l(n.cx,s,e.width,n.rtl),u=l(n.cy,i,e.height,!1);if(d===0&&u===0)return;const c=Math.cos(r),h=Math.sin(r);e.ctx.translate(d*c+u*h,u*c-d*h)}const yv=8e6,wv=3e4,ka=new Map;let Es=0,Au;async function kv(e){clearTimeout(Au),Au=setTimeout(()=>{ka.clear(),Es=0},wv);const t=ka.get(e);if(t)return t;const n=await createImageBitmap(new Blob([e],{type:"image/webp"})),r=n.width*n.height;return!ka.has(e)&&Es+r<=yv&&(ka.set(e,n),Es+=r),n}async function Ts(e,t,n,r,o,a=!1,s=!1){const i=n.geometry;if(!i||i.w<=0||i.h<=0)return;const{ctx:l,width:d,height:u,fontFamily:c,fontWeight:h}=e,g=o.fillColor||Bn(n.bgColor),_=i.w*d,f=i.h*u,b=i.cx*d,v=i.cy*u,w=o.drawBackground&&!s?n.background:null;if(l.save(),l.translate(b,v),l.rotate(i.angle*Lr),w){const x=w.hPad*f*o.patchPadding,S=w.vPad*f*o.patchPadding;try{const P=await kv(w.bytes);l.drawImage(P,-(_+x)/2,-(f+S)/2,_+x,f+S)}catch{l.fillStyle=g,l.fillRect(-_/2,-f/2,_,f)}}else o.drawBackground&&!s&&(l.fillStyle=g,l.fillRect(-_/2,-f/2,_,f));const k=a?"":yu(t.translation,n,r);if(k.trim()){const x=wu(t,o.verticalText),S=vu(k,x?f:_,x?_:f,c,e.maxFontPx,h),P=Math.max(S,e.minFontPx);l.font=ya(P,c,h),l.direction=tr(t)?"rtl":"ltr";const C=o.textColor||Bn(n.textColor),$=o.drawBackground,I=$&&o.outlineScale>0?Math.max(1,Math.round(P*ys*o.outlineScale)):0,A=$?o.outlineColor||Bn(n.bgColor):null,O=P>S,W=l.measureText(k).width,G=O?Math.min(Math.max(_,W+P*.4),d):_,de=O?Math.min(Math.max(f,P*1.35),u):f;if(Mu(e,{w:G,h:de},{cx:b,cy:v,angle:i.angle,rtl:tr(t)}),O&&o.drawBackground&&!s&&(l.fillStyle=g,l.fillRect(-G/2,-de/2,G,de)),l.translate(-G/2,-de/2),x)pv(e,k,G,de,P,C,I,A);else{const X=Pu(t.alignment,tr(t),o.textAlign),Z=l.measureText(k).width,ne=X==="flex-start"?0:X==="flex-end"?G-Z:(G-Z)/2;l.textAlign="left",l.textBaseline="middle",$r(l,k,ne,de/2,I,A),l.fillStyle=C,l.fillText(k,ne,de/2)}}l.restore()}async function Pv(...e){const t=await Nu(...e),n=await new Promise(r=>t.toBlob(r,"image/png"));if(!n)throw new Error("Could not encode the translated image");return n}async function Nu(e,t,n,r,o,a=t,s){const i=Math.min(Math.max(1,Math.round(o.supersample)),Math.max(1,Math.floor(o.maxCanvasSide/Math.max(t,n)))),l=t*i,d=n*i,u=document.createElement("canvas");u.width=l,u.height=d;const c=u.getContext("2d");if(!c)throw new Error("Could not get a 2d canvas context");c.imageSmoothingQuality="high",c.drawImage(e,0,0,l,d);const h=o.fontFamily||"system-ui, -apple-system, sans-serif",g=l/Math.max(1,a),_=o.mangaMode?Math.max(o.minReadablePx,o.mangaMinPx):o.minReadablePx,f={ctx:c,width:l,height:d,fontFamily:h,fontWeight:o.fontWeight,minFontPx:_>0?_*g:0,maxFontPx:va*i},b=r.map(x=>x.geometry?Ps(x.geometry,l,d):null),v=o.mangaMode?Math.max(1,o.mangaBoxGrowth):1,w=jb(o.reflowHorizontal),k=o;for(const[x,S]of r.entries()){const P=s?.[x];if(P?.original)continue;const C=P?.text!==void 0?{...S,translation:P.text}:S,$=P?.color||P?.outline?{...k,textColor:P.color||k.textColor,outlineColor:P.outline||k.outlineColor}:k,I=L_(P)&&!!C.geometry,A=C.writingDirection===2,O=!$.mangaMode&&wu(C,$.verticalText),W=$.drawBackground&&($.eraseMode==="hull"||$.mangaMode);if(W&&vv(f,C,$),P?.hidden){if(!W)for(const V of C.lines)await Ts(f,C,V,void 0,$,!0);continue}let G=I||!!C.geometry&&!O&&(A||w==="on"),de=$.mangaMode;const X=b[x],Z=C.lines.flatMap(V=>V.geometry?[Ps(V.geometry,l,d)]:[]);if(!G&&!A&&w==="auto"&&X&&Z.length>=2&&f.minFontPx>0){const V=[],T=[];for(const[H,oe]of C.lines.entries()){if(!oe.geometry)continue;const y=yu(C.translation,oe,C.lines[H+1]);T.push(Ps(oe.geometry,l,d)),V.push(y.trim()?vu(y,oe.geometry.w*l,oe.geometry.h*d,h,f.maxFontPx,$.fontWeight):f.minFontPx)}Jb(Z,X,$.mangaMode?2:void 0)?G=de=Eu(V,f.minFontPx):Zb(T,V,f.minFontPx)&&(G=!0)}for(let V=0;V<C.lines.length;V+=1){const T=C.lines[V];T&&(G?W||await Ts(f,C,T,C.lines[V+1],$,!0):await Ts(f,C,T,C.lines[V+1],$,!1,W))}const ne=I&&X&&(P?.scale!==void 0||P?.dx||P?.dy);if(ne&&X){const V=(X.left+X.right)/2,T=(X.top+X.bottom)/2,H=P?.scale??1;c.save(),c.translate(V+(P?.dx??0)*l,T+(P?.dy??0)*d),c.scale(H,H),c.translate(-V,-T)}if(G&&X&&C.geometry){const V=b.filter((H,oe)=>H!==null&&oe!==x);let T=!1;if($.bubbleShape){const H=C.geometry.angle,oe=Math.abs(H)<=xv?bv(e,i,l,d,X,Z,V):null;if(oe){const y=rv(oe.mask,oe.x,oe.y,oe.scaleX,oe.scaleY);T=$u(f,C,$,y,{x:0,y:0,angle:0})}else if(de){const y=Ss(X,V,Math.max(v,Math.SQRT2),l,d),q=Cu({cx:(y.left+y.right)/2,cy:(y.top+y.bottom)/2,w:y.right-y.left,h:y.bottom-y.top,angle:H},l,d);T=$u(f,C,$,ov(0,0,q.w/2,q.h/2),{x:q.cx,y:q.cy,angle:H})}}T||hv(f,C,$,Ss(X,V,v,l,d))}ne&&c.restore()}return u}const Sv="lens-translate",Cv=3,Rt="responses",$t="meta",Hn="faces";let mo=null;function Ev(){return mo||(mo=new Promise(e=>{let t;try{t=indexedDB.open(Sv,Cv)}catch{e(null);return}t.onupgradeneeded=n=>{const r=n.oldVersion,o=t.result;r<2&&(o.objectStoreNames.contains(Rt)&&o.deleteObjectStore(Rt),o.objectStoreNames.contains($t)&&o.deleteObjectStore($t)),o.objectStoreNames.contains(Rt)||o.createObjectStore(Rt,{keyPath:"key"}),o.objectStoreNames.contains($t)||o.createObjectStore($t,{keyPath:"key"}).createIndex("used","used"),o.objectStoreNames.contains(Hn)||o.createObjectStore(Hn,{keyPath:"key"})},t.onsuccess=()=>{const n=t.result;n.onversionchange=()=>{n.close(),mo=null},e(n)},t.onerror=()=>e(null),t.onblocked=()=>e(null)}),mo)}function Mr(e,t,n){return Ev().then(r=>new Promise(o=>{if(!r){o(!1);return}try{const a=r.transaction(t,e);a.oncomplete=()=>o(!0),a.onabort=()=>o(!1),a.onerror=()=>o(!1),n(a)}catch{o(!1)}}))}const Iu=e=>[e.targetLang,e.sourceLang,e.ocrLang].join("|"),zu=(e,t)=>`${e}\0${Iu(t)}`;function Tv(e){let t=0;for(const n of e.blocks){t+=n.translation.length*2;for(const r of n.lines)t+=r.background?.bytes.byteLength??0}return t}const Lv=6e4,xo=new Map;async function $v(e){let t;return await Mr("readonly",[Rt],n=>{const r=n.objectStore(Rt).get(e);r.onsuccess=()=>{t=r.result}}),t&&!Tr(t.result)?t:void 0}const Ru=new WeakMap;let _o=null;async function Mv(e,t,n){if(!e||!t.persistCache)return null;let r=zu(e,t),o=await $v(r);if(!o)return null;const a=T_(o.result.edits,o.result.blocks?.length??0);a?o.result.edits=a:delete o.result.edits,Ru.set(o.result,r);const s=Date.now();if(s-(xo.get(r)??0)>=Lv){xo.set(r,s);const i={key:r,used:s,bytes:o.bytes};Mr("readwrite",[$t],l=>{l.objectStore($t).put(i)})}return o.result}let wn=null,Pa=0;const Av=50;async function Du(){let e=[];return await Mr("readonly",[$t],t=>{const n=t.objectStore($t).getAll();n.onsuccess=()=>{e=n.result}}),e}const Nv=e=>e.storeBytes??e.cacheBytes;async function Iv(e,t,n,r){const o=Nv(n);if(!e||!n.persistCache||o<=0||Tr(t))return;let a=null;const s=Tv(t)+0;if(s>o)return;const i=zu(e,n),l=Date.now(),d={key:i,hash:e,languages:Iu(n),result:t,bytes:s};let u=s;const c={key:i,used:l,bytes:s};await Mr("readwrite",[Rt,$t,Hn],g=>{const _=g.objectStore($t),f=_.get(i);f.onsuccess=()=>{u=s-(f.result?.bytes??0),g.objectStore(Rt).put(d),_.put(c),a||g.objectStore(Hn).delete(i)}})&&(Ru.set(t,i),_o&&(_o=[..._o.filter(g=>g.key!==i),...c.near?[c]:[]]),xo.set(i,l),Pa+=1,Pa>=Av&&(wn=null),wn!==null&&(wn+=u),await zv(o))}async function zv(e){if(wn===null&&(wn=(await Du()).reduce((r,o)=>r+o.bytes,0),Pa=0),wn<=e)return;let t=wn;wn=await Mr("readwrite",[Rt,$t,Hn],r=>{const o=r.objectStore($t),a=r.objectStore(Rt),s=r.objectStore(Hn),i=o.index("used").openCursor();i.onsuccess=()=>{const l=i.result;if(!l||t<=e)return;const d=l.value;t-=d.bytes,a.delete(d.key),s.delete(d.key),xo.delete(d.key),l.delete(),l.continue()}})?t:null,_o=null}async function Rv(){await Mr("readwrite",[Rt,$t,Hn],e=>{e.objectStore(Rt).clear(),e.objectStore($t).clear(),e.objectStore(Hn).clear()}),xo.clear(),_o=null,wn=0,Pa=0}async function Ou(){const e=await Du();return{entries:e.length,bytes:e.reduce((t,n)=>t+n.bytes,0)}}const Sa="gallery.reader",Bu="settings",bo={lensMangaMode:!0,lensBubbleShape:!0,lensReflowHorizontal:"auto",lensMangaBoxGrowth:1.45,lensMangaMinPx:14,lensVerticalText:"auto",lensFitToBox:!0,lensKeepMinSize:!1,lensLineSpacing:1.25,lensTextAlign:"auto",lensDrawBackground:!0,lensEraseMode:"patch",lensHullPadding:.45,lensPatchPadding:1,lensFillColor:"",lensFontFamily:"",lensFontWeight:400,lensTextColor:"",lensOutlineColor:"",lensOutlineScale:1,lensMinReadablePx:12,lensSupersample:2},et={interceptThumbs:!0,wheelPaging:!0,wheelAction:"zoom",rtl:!1,prefetchNext:!0,cacheImages:!0,showThumbnails:!0,animations:!0,viewMode:"single",firstPageSingle:!0,autoWideSingle:!0,lensEnabled:!0,lensTargetLang:"ru",lensSourceLang:"",lensOcrLang:"",lensTileLongImages:"auto",lensJpegQuality:.4,lensMaxSide:1600,lensPersistCache:!0,...bo},Dv=new Set(["single","double","scroll-v","scroll-h"]),Ov=new Set(["zoom","page"]),Bv=new Set(["patch","hull"]),Hv=new Set(["off","auto","on"]),Fv=new Set(["auto","keep","horizontal"]),Uv=new Set(["auto","left","center","right"]),qv=new Set(["auto","off"]),jv=new Set([300,400,500,600,700,800]),Wv=new Set([1,2,3]),Kv=/^#[0-9a-f]{6}$/i;function Xt(e,t,n,r){const o=typeof e=="number"?e:typeof e=="string"?Number.parseFloat(e):Number.NaN;return Number.isFinite(o)?Math.max(n,Math.min(r,o)):t}function Ls(e){if(typeof e!="string")return"";const t=e.trim();return Kv.test(t)?t.toLowerCase():""}function Hu(e){if(!e||typeof e!="object")return{...et};const t=e,n=w=>typeof t[w]=="boolean"?t[w]:et[w],r=t.viewMode==="scroll"?"scroll-v":typeof t.viewMode=="string"&&Dv.has(t.viewMode)?t.viewMode:et.viewMode,o=typeof t.wheelAction=="string"&&Ov.has(t.wheelAction)?t.wheelAction:et.wheelAction,a=t.lensEraseMode==="blur"||t.lensEraseMode==="solid"?"hull":typeof t.lensEraseMode=="string"&&Bv.has(t.lensEraseMode)?t.lensEraseMode:et.lensEraseMode,s=t.lensReflowHorizontal===!0?"on":t.lensReflowHorizontal===!1?"off":typeof t.lensReflowHorizontal=="string"&&Hv.has(t.lensReflowHorizontal)?t.lensReflowHorizontal:et.lensReflowHorizontal,i=typeof t.lensVerticalText=="string"&&Fv.has(t.lensVerticalText)?t.lensVerticalText:et.lensVerticalText,l=typeof t.lensTextAlign=="string"&&Uv.has(t.lensTextAlign)?t.lensTextAlign:et.lensTextAlign,d=typeof t.lensTileLongImages=="string"&&qv.has(t.lensTileLongImages)?t.lensTileLongImages:et.lensTileLongImages,u=typeof t.lensTargetLang=="string"&&t.lensTargetLang.trim()?t.lensTargetLang.trim():et.lensTargetLang,c=typeof t.lensSourceLang=="string"?t.lensSourceLang.trim():"",h=typeof t.lensOcrLang=="string"?t.lensOcrLang.trim():"",g=typeof t.lensFontFamily=="string"?t.lensFontFamily.trim():"",_=Math.round(Xt(t.lensFontWeight,et.lensFontWeight,300,800)),f=jv.has(_)?_:et.lensFontWeight,b=Math.round(Xt(t.lensSupersample,et.lensSupersample,1,3)),v=Wv.has(b)?b:et.lensSupersample;return{interceptThumbs:n("interceptThumbs"),wheelPaging:n("wheelPaging"),wheelAction:o,rtl:n("rtl"),prefetchNext:n("prefetchNext"),cacheImages:n("cacheImages"),showThumbnails:n("showThumbnails"),animations:n("animations"),viewMode:r,firstPageSingle:n("firstPageSingle"),autoWideSingle:n("autoWideSingle"),lensEnabled:n("lensEnabled"),lensTargetLang:u,lensSourceLang:c,lensOcrLang:h,lensTileLongImages:d,lensMangaMode:n("lensMangaMode"),lensBubbleShape:n("lensBubbleShape"),lensReflowHorizontal:s,lensMangaBoxGrowth:Math.round(Xt(t.lensMangaBoxGrowth,et.lensMangaBoxGrowth,1,3)*100)/100,lensMangaMinPx:Math.round(Xt(t.lensMangaMinPx,et.lensMangaMinPx,0,64)),lensVerticalText:i,lensFitToBox:n("lensFitToBox"),lensKeepMinSize:n("lensKeepMinSize"),lensLineSpacing:Math.round(Xt(t.lensLineSpacing,et.lensLineSpacing,.8,2)*100)/100,lensTextAlign:l,lensDrawBackground:n("lensDrawBackground"),lensEraseMode:a,lensHullPadding:Math.round(Xt(t.lensHullPadding,et.lensHullPadding,0,2)*100)/100,lensPatchPadding:Math.round(Xt(t.lensPatchPadding,et.lensPatchPadding,0,3)*100)/100,lensFillColor:Ls(t.lensFillColor),lensFontFamily:g,lensFontWeight:f,lensTextColor:Ls(t.lensTextColor),lensOutlineColor:Ls(t.lensOutlineColor),lensOutlineScale:Math.round(Xt(t.lensOutlineScale,et.lensOutlineScale,0,8)*10)/10,lensMinReadablePx:Math.round(Xt(t.lensMinReadablePx,et.lensMinReadablePx,0,64)),lensSupersample:v,lensJpegQuality:Math.round(Xt(t.lensJpegQuality,et.lensJpegQuality,.1,1)*100)/100,lensMaxSide:Math.round(Xt(t.lensMaxSide,et.lensMaxSide,400,8e3)),lensPersistCache:n("lensPersistCache")}}function Jt(){const e=Kt(Sa,Bu,et);return Hu(e)}function Ve(e){const t=Hu({...Jt(),...e});return Tt(Sa,Bu,t),t}const Vv="AIzaSyDr2UxVnv_U85AbhhY8XSHSIavUW0DC-sY",Fu=1024*1024;function Uu(){const e=Jt();return{targetLang:e.lensTargetLang||"ru",sourceLang:e.lensSourceLang||"",ocrLang:e.lensOcrLang||"",region:"US",timeZone:"America/New_York",apiKey:Vv,timeoutMs:6e4,maxArea:15e5,maxSide:e.lensMaxSide,tileLongImages:e.lensTileLongImages,jpegQuality:e.lensJpegQuality,fontFamily:e.lensFontFamily,fontWeight:e.lensFontWeight,textColor:e.lensTextColor,outlineColor:e.lensOutlineColor,fillColor:e.lensFillColor,drawBackground:e.lensDrawBackground,patchPadding:e.lensPatchPadding,verticalText:e.lensVerticalText,minReadablePx:e.lensMinReadablePx,supersample:e.lensSupersample,maxCanvasSide:8e3,mangaMinPx:e.lensMangaMinPx,mangaMode:e.lensMangaMode,mangaBoxGrowth:e.lensMangaBoxGrowth,outlineScale:e.lensOutlineScale,eraseMode:e.lensEraseMode,hullPadding:e.lensHullPadding,reflowHorizontal:e.lensReflowHorizontal,bubbleShape:e.lensBubbleShape,fitToBox:e.lensFitToBox,keepMinSize:e.lensKeepMinSize,lineSpacing:e.lensLineSpacing,textAlign:e.lensTextAlign,cacheBytes:32*Fu,storeBytes:32*Fu,persistCache:e.lensPersistCache}}const Ca=new Set;function Gv(e){return Ca.add(e),()=>Ca.delete(e)}function Yv(){for(const e of Ca)e(!0)}function qu(){for(const e of Ca)e(!1)}function Xv(e){return new Promise((t,n)=>{const r=new Image;r.onload=()=>t(r),r.onerror=()=>n(new Error("Failed to load image for translation")),r.src=e})}const Jv=2,kn=new Map,$s=new Map,Zv=24,cn=new Map;function ju(e){const t=kn.get(e);if(t)return kn.delete(e),kn.set(e,t),t;const n=Xv(e).then(r=>yb({element:r,url:e}));for(n.catch(()=>kn.delete(e)),kn.set(e,n);kn.size>Jv;){const r=kn.keys().next();if(r.done)break;kn.get(r.value)?.then(o=>setTimeout(()=>o.release(),3e4),()=>{}),kn.delete(r.value)}return n}class vo extends Error{}function Wu(e){return e&&Tr(e)?null:e}async function Qv(e,t,n){const r=gs(e,t),o={width:n.width,height:n.height};let a=Wu(I_(r,t,o));const s=a?"":gb(n.source,n.width,n.height),i=s?s+Sb(n.width,n.height,t):"";if(!a&&i&&t.persistCache&&(a=Wu(await Mv(i,t)),a&&Vd(r,a,t,o)),!a){if(a=await zb(n.source,t),Tr(a))throw new vo("No translation returned");Vd(r,a,t,o),t.persistCache&&i&&Iv(i,a,t)}if(!a.blocks.length)throw new vo("No text detected");return a}function Ku(e,t,n){const r=gs(e,t),o=$s.get(r);if(o)return o;const a=Qv(e,t,n).finally(()=>$s.delete(r));return $s.set(r,a),a}function Vu(e,t){const n=window.innerWidth||1280,r=window.innerHeight||800,o=e*Math.min(1,n/e,r/t);return Math.max(100,Math.round(o/50)*50)}function e0(e){for(const t of cn.values())if(t===e)return;URL.revokeObjectURL(e)}function Gu(e){const t=cn.get(e);return t&&(cn.delete(e),cn.set(e,t)),t}function Yu(e,t){const n=Gu(e);if(n)return n;const r=URL.createObjectURL(t);for(cn.set(e,r);cn.size>Zv;){const o=cn.entries().next();if(o.done)break;const[a,s]=o.value;cn.delete(a),e0(s)}return r}async function Xu(e,t=!1){const n=Uu();t&&(n.supersample=1);const r=await ju(e),o=await Ku(e,n,r);return Nu(r.source,r.width,r.height,o.blocks,n,Vu(r.width,r.height))}async function Ju(e,t=!1){const n=Uu(),r=await ju(e),o={width:r.width,height:r.height},a=Vu(r.width,r.height),s=D_(gs(e,n),n,a);if(!t){const d=Gu(s);if(d)return d;const u=O_(s,n,o);if(u)return Yu(s,u)}const i=await Ku(e,n,r),l=await Pv(r.source,r.width,r.height,i.blocks,n,a);return B_(s,l,n,o),Yu(s,l)}function t0(){return Ou()}async function n0(){const e=await Ou();H_(),await Rv();for(const t of cn.values())URL.revokeObjectURL(t);return cn.clear(),e}function Zu(e){return e.replace(/&amp;/g,"&").replace(/&quot;/g,'"').replace(/&#39;|&apos;/g,"'").replace(/&lt;/g,"<").replace(/&gt;/g,">")}function Qu(e){const t=e.match(/<img\b[^>]*\bid=["']img["'][^>]*>/i);if(!t)return null;const n=t[0].match(/\bsrc=["']([^"']+)["']/i);return n?.[1]?Zu(n[1]):null}function ep(e){const t=e.match(/return\s+nl\(\s*['"]([^'"]+)['"]\s*\)/i);return t?.[1]?t[1].trim():null}function Ms(e){const t=e.match(/<a\b[^>]*\bhref=["']([^"']*\/fullimg[^"']*)["']/i);return t?.[1]?Zu(t[1]):null}function As(e,t){try{return new URL(e,t).toString()}catch{return e}}function Ar(e){const t=e.match(/\/s\/([a-f0-9]+)\/(\d+)-(\d+)/i);if(!t||!t[1]||!t[2]||!t[3])return null;const n=Number.parseInt(t[2],10),r=Number.parseInt(t[3],10);return!Number.isFinite(n)||n<=0||!Number.isFinite(r)||r<=0?null:{imgkey:t[1].toLowerCase(),gid:n,page:r}}function tp(e,t){const n=Array.from(e.querySelectorAll('#gdt a[href*="/s/"]')),r=new Map;for(const o of n){const a=o.getAttribute("href")||"";if(!a)continue;const s=As(a,t),i=Ar(s);if(!i||r.has(i.page))continue;let l;const d=o.querySelector("img");if(d){const u=d.getAttribute("src")||"";u&&!u.startsWith("data:")&&(l=As(u,t))}r.set(i.page,{page:i.page,imgkey:i.imgkey,gid:i.gid,pageUrl:s,thumbSrc:l})}return Array.from(r.values()).sort((o,a)=>o.page-a.page)}function np(e){const t=Array.from(e.querySelectorAll("#gdd td.gdt2"));for(const n of t){const o=(n.textContent||"").trim().match(/^(\d+)\s+pages?$/i);if(o?.[1]){const a=Number.parseInt(o[1],10);if(Number.isFinite(a)&&a>0)return a}}return 0}function Ns(e,t){const n=e.querySelector(".ptt td.ptds + td > a");if(!n)return null;const r=(n.getAttribute("href")||"").trim();if(!r||r==="#"||/^javascript:/i.test(r))return null;const o=As(r,t);return o===t?null:o}function yo(e){return{showkey:e.match(/var\s+showkey\s*=\s*["']([^"']+)["']/i)?.[1]?.trim()||null,src:Qu(e),nl:ep(e),fullImgUrl:Ms(e)}}function r0(e){const t=e.i3||"",n=e.i6||"",r=e.i7||"";return{src:Qu(t),nl:ep(n),fullImgUrl:Ms(r)||Ms(n),error:e.error}}const o0="ehx-reader-cache",a0=1,Mt="pages",i0=80,s0=80*1024*1024,rp=10080*60*1e3,l0=900*1e3,Ea=new Map,nr=new Map,Is=new Map;let Ta=null;function op(e,t,n){return`${e}:${t}:${n}`}function zs(e){const t=Ea.get(e),n=Date.now();if(t&&n-t.updatedAt<=l0)return t;const r={showkey:null,pages:new Map,updatedAt:n};return Ea.set(e,r),r}function ap(e,t){if(!t)return;const n=zs(e);n.showkey=t,n.updatedAt=Date.now()}function c0(e,t,n){if(!n.resolvedSrc||n.resolvedSrc.startsWith("blob:"))return;const r=zs(e);r.pages.set(t,{resolvedSrc:n.resolvedSrc,nl:n.nl,fullImgUrl:n.fullImgUrl,cachedAt:Date.now()}),r.updatedAt=Date.now()}function d0(e,t){const n=Ea.get(e);n&&(n.pages.delete(t),n.updatedAt=Date.now())}function u0(){Ea.clear()}function p0(){return typeof indexedDB<"u"&&indexedDB!==null}function wo(){return p0()?Ta||(Ta=new Promise(e=>{try{const t=indexedDB.open(o0,a0);t.onupgradeneeded=()=>{const n=t.result;n.objectStoreNames.contains(Mt)||n.createObjectStore(Mt,{keyPath:"key"})},t.onsuccess=()=>e(t.result),t.onerror=()=>e(null),t.onblocked=()=>e(null)}catch{e(null)}}),Ta):Promise.resolve(null)}function La(e){const t=nr.get(e);if(t&&typeof URL<"u"&&typeof URL.revokeObjectURL=="function")try{URL.revokeObjectURL(t)}catch{}nr.delete(e)}function h0(e,t){const n=nr.get(e);if(n)return n;if(typeof URL>"u"||typeof URL.createObjectURL!="function")return null;try{const r=URL.createObjectURL(t);return nr.set(e,r),r}catch{return null}}async function ip(e){const t=nr.get(e);if(t)return t;const n=await wo();return n?new Promise(r=>{try{const a=n.transaction(Mt,"readwrite").objectStore(Mt),s=a.get(e);s.onsuccess=()=>{const i=s.result;if(!i||!i.blob){r(null);return}if(Date.now()-i.cachedAt>rp){a.delete(e),r(null);return}i.lastUsed=Date.now(),a.put(i),r(h0(e,i.blob))},s.onerror=()=>r(null)}catch{r(null)}}):null}function f0(e){return!e||e.startsWith("blob:")||e.startsWith("data:")?Promise.resolve(null):typeof GM_xmlhttpRequest=="function"?new Promise(t=>{try{GM_xmlhttpRequest({method:"GET",url:e,responseType:"blob",timeout:25e3,onload:n=>{if(n.status>=200&&n.status<300&&n.response instanceof Blob&&n.response.size>0){t(n.response);return}t(null)},onerror:()=>t(null),ontimeout:()=>t(null)})}catch{t(null)}}):Promise.resolve(null)}async function g0(e){return new Promise(t=>{try{const r=e.transaction(Mt,"readwrite").objectStore(Mt),o=r.getAll();o.onsuccess=()=>{const a=o.result??[],s=Date.now();let i=0;const l=[];for(const d of a)!d.blob||s-d.cachedAt>rp?(r.delete(d.key),La(d.key)):(i+=d.size||d.blob.size||0,l.push(d));for(l.sort((d,u)=>(d.lastUsed||0)-(u.lastUsed||0));l.length>i0||i>s0;){const d=l.shift();if(!d)break;i-=d.size||d.blob.size||0,r.delete(d.key),La(d.key)}t()},o.onerror=()=>t()}catch{t()}})}async function m0(e,t){if(!t||t.startsWith("blob:")||t.startsWith("data:")||nr.has(e))return;const n=Is.get(e);if(n)return n;const r=(async()=>{const o=await wo();if(!o||await ip(e))return;const s=await f0(t);if(!s||s.size>15*1024*1024)return;const i=Date.now(),l={key:e,blob:s,size:s.size,cachedAt:i,lastUsed:i};await new Promise(d=>{try{const u=o.transaction(Mt,"readwrite");u.objectStore(Mt).put(l),u.oncomplete=()=>d(),u.onerror=()=>d(),u.onabort=()=>d()}catch{d()}}),await g0(o)})().finally(()=>{Is.delete(e)});return Is.set(e,r),r}async function x0(e){La(e);const t=await wo();t&&await new Promise(n=>{try{const r=t.transaction(Mt,"readwrite");r.objectStore(Mt).delete(e),r.oncomplete=()=>n(),r.onerror=()=>n()}catch{n()}})}async function _0(){const e=await wo();return e?new Promise(t=>{try{const r=e.transaction(Mt,"readonly").objectStore(Mt).getAll();r.onsuccess=()=>{const o=r.result??[];let a=0;for(const s of o)a+=s.size||s.blob?.size||0;t({count:o.length,bytes:a})},r.onerror=()=>t({count:0,bytes:0})}catch{t({count:0,bytes:0})}}):{count:0,bytes:0}}async function b0(){for(const t of Array.from(nr.keys()))La(t);u0();const e=await wo();e&&await new Promise(t=>{try{const n=e.transaction(Mt,"readwrite");n.objectStore(Mt).clear(),n.oncomplete=()=>t(),n.onerror=()=>t()}catch{t()}})}function v0(e,t){try{const n=new URL(e);return n.searchParams.set("nl",t),n.toString()}catch{const n=e.includes("?")?"&":"?";return`${e}${n}nl=${encodeURIComponent(t)}`}}function Rs(e){const t=zs(e.gid),n=e.cacheImages!==!1,r=e.pages.map(b=>{const v=t.pages.get(b.page);return!v||b.resolvedSrc?{...b}:{...b,resolvedSrc:v.resolvedSrc,nl:b.nl??v.nl,fullImgUrl:b.fullImgUrl??v.fullImgUrl}});let o=e.totalPages||r.length,a=e.initialShowkey||t.showkey||null;e.initialShowkey&&ap(e.gid,e.initialShowkey);let s=e.nextThumbPageUrl,i=null;const l=new Map,d=new Set;function u(b){if(b.resolvedSrc&&(c0(b.gid,b.page,{resolvedSrc:b.resolvedSrc,nl:b.nl,fullImgUrl:b.fullImgUrl}),n)){const v=op(b.gid,b.page,b.imgkey);m0(v,b.resolvedSrc)}}async function c(b,v){const w=v&&b.nl?v0(b.pageUrl,b.nl):b.pageUrl,k=await ut({method:"GET",url:w,priority:10,kind:"page"}),x=yo(k.text);return x.showkey&&(a=x.showkey,ap(e.gid,x.showkey)),x.src&&(b.resolvedSrc=x.src),x.nl&&(b.nl=x.nl),x.fullImgUrl&&(b.fullImgUrl=x.fullImgUrl),u(b),b}async function h(b,v){const w=r[b];if(!w)throw new Error(`Page index ${b} out of range`);const k=op(w.gid,w.page,w.imgkey);if(v)d0(w.gid,w.page),await x0(k);else{if(n){const P=await ip(k);if(P)return w.resolvedSrc=P,w}if(w.resolvedSrc)return w}if(v||!a)return c(w,v);const x=await w_({gid:w.gid,page:w.page,imgkey:w.imgkey,showkey:a}),S=r0(x);if(S.error&&/showkey/i.test(S.error))return a=null,c(w,!1);if(S.error)throw new Error(S.error);return S.src&&(w.resolvedSrc=S.src),S.nl&&(w.nl=S.nl),S.fullImgUrl&&(w.fullImgUrl=S.fullImgUrl),w.resolvedSrc?(u(w),w):c(w,!1)}function g(b,v){const w=!!v?.forceNl;if(!w){const x=l.get(b);if(x)return x}const k=h(b,w).finally(()=>{l.get(b)===k&&l.delete(b)});return l.set(b,k),k}function _(b,v,w){if(!v||ha()==="safe"||Ct())return;const k=b+1,x=r[k];if(x){if(x.resolvedSrc){if(!d.has(x.resolvedSrc)){d.add(x.resolvedSrc);const S=new Image;S.src=x.resolvedSrc}return}g(k).then(S=>{if(w?.(k,S),S.resolvedSrc&&!d.has(S.resolvedSrc)){d.add(S.resolvedSrc);const P=new Image;P.src=S.resolvedSrc}}).catch(()=>{})}}async function f(b){if(r.length-1-b>3||!s||Ct())return!1;if(i)return i;const v=s;return i=(async()=>{try{const w=await ut({method:"GET",url:v,priority:6,kind:"page"}),k=ln(w.text),x=w.finalUrl||v,S=tp(k,x),P=new Set(r.map($=>$.page));let C=0;for(const $ of S)P.has($.page)||(P.add($.page),r.push($),C+=1);return r.sort(($,I)=>$.page-I.page),r.length>o&&(o=r.length),s=Ns(k,x),C>0}catch{return!1}finally{i=null}})(),i}return{gid:e.gid,token:e.token,pages:r,getTotalPages:()=>Math.max(o,r.length),resolvePage:g,prefetchNext:_,loadMoreThumbPagesIfNeeded:f}}const y0="exdeck_tracker_v1",w0=1,dn="entries";let $a=null;function Ma(){return typeof indexedDB>"u"?Promise.resolve(null):$a||($a=new Promise(e=>{try{const t=indexedDB.open(y0,w0);t.onupgradeneeded=()=>{const n=t.result;n.objectStoreNames.contains(dn)||n.createObjectStore(dn,{keyPath:"id"})},t.onsuccess=()=>e(t.result),t.onerror=()=>e(null)}catch{e(null)}}),$a)}function Ds(e,t,n){Ma().then(r=>{if(r)try{const o=r.transaction(dn,"readwrite"),a={id:`${e}:${t}`,store:e,key:t,record:{...n}};o.objectStore(dn).put(a)}catch{}})}function sp(e,t){Ma().then(n=>{if(n)try{n.transaction(dn,"readwrite").objectStore(dn).delete(`${e}:${t}`)}catch{}})}function k0(e){Ma().then(t=>{if(t)try{const o=t.transaction(dn,"readwrite").objectStore(dn).openCursor();o.onsuccess=()=>{const a=o.result;if(!a)return;a.value?.store===e&&a.delete(),a.continue()}}catch{}})}async function P0(){const e=await Ma();return e?new Promise(t=>{const n={};try{const o=e.transaction(dn,"readonly").objectStore(dn).getAll();o.onsuccess=()=>{const a=o.result??[];for(const s of a){if(!s?.store||!s?.key||!s?.record)continue;const i=n[s.store]??={};i[s.key]=s.record}t(n)},o.onerror=()=>t({})}catch{t({})}}):{}}const Nr="gallery.tracker",Os=["visited","hidden","downloaded"],S0=/^(\d+)\.([a-f0-9]+)$/i,Bs=/\/(?:g|mpv)\/(\d+)\/([a-f0-9]+)/gi,lp=/\b(\d+)\.([a-f0-9]{2,16})(?::(\d+))?\b/gi,Aa={};let cp=!1;function C0(){cp||(cp=!0,Af((e,t)=>{const n=`mod.${Nr}.`;if(!e.startsWith(n))return;const r=e.slice(n.length);Os.includes(r)&&(Aa[r]=Fs(t))}))}function Hs(e){const t=e.trim(),n=S0.exec(t);if(!n||!n[1]||!n[2])return null;const r=Number.parseInt(n[1],10);if(!Number.isFinite(r)||r<=0)return null;const o=n[2].toLowerCase();return{gid:r,token:o,key:`${r}.${o}`}}function Pn(e){return Hs(e)?.key??null}function E0(e){if(typeof e=="number")return!Number.isFinite(e)||e<0?null:{ts:Math.floor(e)};if(!e||typeof e!="object"||Array.isArray(e))return null;const t=e,r={ts:typeof t.ts=="number"&&Number.isFinite(t.ts)&&t.ts>=0?Math.floor(t.ts):0};return typeof t.lastPage=="number"&&Number.isFinite(t.lastPage)&&t.lastPage>0&&(r.lastPage=Math.floor(t.lastPage)),typeof t.totalPages=="number"&&Number.isFinite(t.totalPages)&&t.totalPages>0&&(r.totalPages=Math.floor(t.totalPages)),r}function Fs(e){const t={};if(!e||typeof e!="object"||Array.isArray(e))return t;for(const[n,r]of Object.entries(e)){const o=Pn(n);if(!o)continue;const a=E0(r);a&&(t[o]=a)}return t}function wt(e){C0();const t=Aa[e];if(t)return t;const n=Kt(Nr,e,{}),r=Fs(n);return Aa[e]=r,r}function Sn(e,t){Aa[e]=t,Tt(Nr,e,t)}function rr(e,t){const n=Pn(e);if(!n)return null;const r=wt("visited"),o=r[n],a={ts:Date.now()},s=t?.lastPage??o?.lastPage,i=t?.totalPages??o?.totalPages;return typeof s=="number"&&Number.isFinite(s)&&s>0&&(a.lastPage=Math.floor(s)),typeof i=="number"&&Number.isFinite(i)&&i>0&&(a.totalPages=Math.floor(i)),r[n]=a,Sn("visited",r),Ds("visited",n,a),{...a}}function Us(e){const t=Pn(e);return t?t in wt("visited"):!1}function Na(e){const t=Pn(e);if(!t)return null;const n=wt("visited")[t];return n?{...n}:null}function qs(e){const t=Pn(e);if(!t)return!1;const n=wt("hidden");if(t in n)return delete n[t],Sn("hidden",n),sp("hidden",t),!1;const r={ts:Date.now()};return n[t]=r,Sn("hidden",n),Ds("hidden",t,r),!0}function ko(e){const t=Pn(e);return t?t in wt("hidden"):!1}function Ir(e){const t=Pn(e);if(!t)return null;const n=wt("downloaded"),r={ts:Date.now()};return n[t]=r,Sn("downloaded",n),Ds("downloaded",t,r),{...r}}function dp(e){const t=Pn(e);return t?t in wt("downloaded"):!1}function up(e,t){const n=Pn(t);if(!n)return!1;const r=wt(e);return n in r?(delete r[n],Sn(e,r),sp(e,n),!0):!1}function Cn(e){return Object.keys(wt(e)).length}function js(e){const t=wt(e);return Object.entries(t).map(([n,r])=>({key:n,record:{...r}})).sort((n,r)=>r.record.ts-n.record.ts||n.key.localeCompare(r.key))}function pp(e){Sn(e,{}),k0(e)}async function T0(){const e=await P0();let t=!1;for(const n of Os){const r=e[n];if(!r)continue;const o=wt(n);let a=!1;for(const[s,i]of Object.entries(r)){const l=o[s];l?(i.ts>l.ts&&(l.ts=i.ts,a=!0),i.lastPage!==void 0&&(l.lastPage===void 0||i.lastPage>l.lastPage)&&(l.lastPage=i.lastPage,a=!0),i.totalPages!==void 0&&l.totalPages===void 0&&(l.totalPages=i.totalPages,a=!0)):(o[s]=i,a=!0)}a&&(Sn(n,o),t=!0)}return t}function Ws(e,t){if(!Number.isFinite(e)||e<=0)return"";const n=Math.max(0,Date.now()-e),r=Math.floor(n/1e3);if(r<60)return t==="ru"?"только что":"just now";const o=Math.floor(r/60);if(o<60)return t==="ru"?`${o}м назад`:`${o}m ago`;const a=Math.floor(o/60);if(a<24)return t==="ru"?`${a}ч назад`:`${a}h ago`;const s=Math.floor(a/24);if(s<30)return t==="ru"?`${s}д назад`:`${s}d ago`;if(s<365){const l=Math.min(11,Math.floor(s/30));return t==="ru"?`${l}мес назад`:`${l}mo ago`}const i=Math.floor(s/365);return t==="ru"?`${i}г назад`:`${i}y ago`}function hp(e){return js(e).map(({key:t,record:n})=>`${t}:${n.ts};`).join("")}function fp(e,t){if(typeof t!="string"||!t.trim())return 0;const n=wt(e),r=Date.now();let o=0,a=!1;const s=(u,c,h)=>{const g=Number.parseInt(u,10);if(!Number.isFinite(g)||g<=0)return;const _=`${g}.${c.toLowerCase()}`,f=typeof h=="number"&&Number.isFinite(h)&&h>0?Math.floor(h):r,b=n[_];b?f>b.ts&&h!==void 0&&(b.ts=f,a=!0):(n[_]={ts:f},o+=1,a=!0)};Bs.lastIndex=0;let i;for(;(i=Bs.exec(t))!==null;)i[1]&&i[2]&&s(i[1],i[2]);const l=t.replace(Bs," ");lp.lastIndex=0;let d;for(;(d=lp.exec(l))!==null;){const u=d[1],c=d[2],h=d[3];if(!u||!c)continue;const g=h?Number.parseInt(h,10):void 0;g===void 0&&/^\d+$/.test(c)&&c.length<4||s(u,c,g)}return a&&Sn(e,n),o}function gp(){return JSON.stringify({version:1,visited:wt("visited"),hidden:wt("hidden"),downloaded:wt("downloaded")},null,2)}function Ks(e){const t={visited:0,hidden:0,downloaded:0};if(typeof e!="string"||!e.trim())return t;let n;try{n=JSON.parse(e)}catch{return t}if(!n||typeof n!="object"||Array.isArray(n))return t;const r=n;for(const o of Os){const a=Fs(r[o]),s=Object.entries(a);if(s.length===0)continue;const i=wt(o);let l=!1;for(const[d,u]of s){const c=i[d];if(!c)i[d]=u,t[o]+=1,l=!0;else{let h=!1;u.ts>c.ts&&(c.ts=u.ts,h=!0),u.lastPage!==void 0&&(c.lastPage===void 0||u.lastPage>c.lastPage)&&(c.lastPage=u.lastPage,h=!0),u.totalPages!==void 0&&c.totalPages===void 0&&(c.totalPages=u.totalPages,h=!0),h&&(l=!0)}}l&&Sn(o,i)}return t}const L0=Object.freeze(Object.defineProperty({__proto__:null,TRACKER_MODULE_ID:Nr,clearStore:pp,countStore:Cn,deleteRecord:up,exportAllJson:gp,exportStoreText:hp,formatRelativeTime:Ws,getVisit:Na,hydrateTrackerFromIdb:T0,importAllJson:Ks,importStoreText:fp,isDownloaded:dp,isHidden:ko,isVisited:Us,listStoreEntries:js,markDownloaded:Ir,markVisited:rr,parseKey:Hs,toggleHidden:qs},Symbol.toStringTag,{value:"Module"})),mp=e=>e.lensMangaMode,Ia=e=>e.lensDrawBackground,$0=[{title:"reader.panel.group.manga",controls:[{key:"lensMangaMode",label:"reader.lensMangaMode",type:"checkbox"},{key:"lensBubbleShape",label:"reader.lensBubbleShape",type:"checkbox"},{key:"lensMangaBoxGrowth",label:"reader.lensMangaBoxGrowth",type:"range",min:1,max:2.5,step:.05,unit:"x",activeWhen:mp},{key:"lensMangaMinPx",label:"reader.lensMangaMinPx",type:"range",min:0,max:32,step:1,unit:"px",activeWhen:mp},{key:"lensVerticalText",label:"reader.lensVerticalText",type:"select",options:[["auto","reader.opt.auto"],["keep","reader.opt.keep"],["horizontal","reader.opt.horizontal"]],activeWhen:e=>!e.lensMangaMode}]},{title:"reader.panel.group.paragraphs",controls:[{key:"lensReflowHorizontal",label:"reader.lensReflowHorizontal",type:"select",options:[["auto","reader.opt.auto"],["on","reader.opt.on"],["off","reader.opt.off"]]},{key:"lensTextAlign",label:"reader.lensTextAlign",type:"select",options:[["auto","reader.opt.auto"],["left","reader.opt.left"],["center","reader.opt.center"],["right","reader.opt.right"]]},{key:"lensLineSpacing",label:"reader.lensLineSpacing",type:"range",min:.8,max:2,step:.05,unit:"x"},{key:"lensFitToBox",label:"reader.lensFitToBox",type:"checkbox"},{key:"lensKeepMinSize",label:"reader.lensKeepMinSize",type:"checkbox"}]},{title:"reader.panel.group.erasing",controls:[{key:"lensDrawBackground",label:"reader.lensDrawBackground",type:"checkbox"},{key:"lensEraseMode",label:"reader.lensEraseMode",type:"select",activeWhen:Ia,options:[["patch","reader.lensErasePatch"],["hull","reader.lensEraseHull"]]},{key:"lensHullPadding",label:"reader.lensHullPadding",type:"range",min:0,max:2,step:.05,activeWhen:e=>Ia(e)&&(e.lensEraseMode==="hull"||e.lensMangaMode)},{key:"lensPatchPadding",label:"reader.lensPatchPadding",type:"range",min:0,max:3,step:.05,unit:"x",activeWhen:e=>Ia(e)&&e.lensEraseMode==="patch"},{key:"lensFillColor",label:"reader.lensFillColor",type:"text",placeholder:"#ffffff",activeWhen:Ia}]},{title:"reader.panel.group.text",controls:[{key:"lensFontFamily",label:"reader.lensFontFamily",type:"text",placeholder:"system-ui"},{key:"lensFontWeight",label:"reader.lensFontWeight",type:"select",options:[["300","300"],["400","400"],["500","500"],["600","600"],["700","700"],["800","800"]]},{key:"lensTextColor",label:"reader.lensTextColor",type:"text",placeholder:"#000000"},{key:"lensOutlineColor",label:"reader.lensOutlineColor",type:"text",placeholder:"#ffffff"},{key:"lensOutlineScale",label:"reader.lensOutlineScale",type:"range",min:0,max:8,step:.1,unit:"x"},{key:"lensMinReadablePx",label:"reader.lensMinReadablePx",type:"range",min:0,max:32,step:1,unit:"px"},{key:"lensSupersample",label:"reader.lensSupersample",type:"select",options:[["1","1x"],["2","2x"],["3","3x"]]}]}],M0=200;function A0(e,t){const n=Number(t),r=(e.step??1)<.1?2:(e.step??1)<1?1:0;return`${n.toFixed(r)}${e.unit??""}`}function N0(e){return e.startsWith("reader.")?p(e):e}function I0(e){let t=Jt(),n=null;const r=[],o=()=>{for(const{control:h,row:g}of r)g.classList.toggle("ehx-lens-row--inactive",!!(h.activeWhen&&!h.activeWhen(t)))},a=()=>{n=null,t=Ve(t),qu()},s=(h,g)=>{t[h]=g,Ve({[h]:g}),o(),Yv(),n!==null&&clearTimeout(n),n=setTimeout(a,M0)},i=h=>{const g=typeof bo[h.key]=="number",_=v=>g?Number.parseFloat(v):v;if(h.type==="checkbox"){const v=Ze({onChange:k=>s(h.key,k)}),w=zn({label:p(h.label),control:v,orientation:"horizontal",className:"ehx-lens-row ehx-lens-row--check"});return r.push({control:h,row:w,sync:()=>Zr(v,!!t[h.key])}),w}if(h.type==="range"){const v=on("ehx-lens"),w=Wg({id:v,min:h.min,max:h.max,step:h.step,showValue:x=>A0(h,x),onInput:x=>s(h.key,_(String(x)))}),k=m("div",{className:"ehx-lens-row ehx-lens-row--range"},[Kc({text:p(h.label),htmlFor:v}),w]);return r.push({control:h,row:k,sync:()=>Kg(w,Number(t[h.key]))}),k}const f=h.type==="select"?Fc({options:(h.options??[]).map(([v,w])=>({value:v,label:N0(w)})),onChange:v=>s(h.key,_(v))}):gt({placeholder:h.placeholder??"",onInput:v=>s(h.key,v)}),b=zn({label:p(h.label),control:f,className:"ehx-lens-row"});return r.push({control:h,row:b,sync:()=>{f.value=String(t[h.key]??"")}}),b},l=()=>{for(const h of r)h.sync();o()},d=vt(ce({label:"↺",variant:"ghost",size:"icon",ariaLabel:p("reader.panel.reset"),className:"ehx-lens-panel-btn",onClick:()=>{t=Ve({...bo}),l(),qu()}}),{text:p("reader.panel.reset"),side:"bottom"}),u=vt(ce({label:"×",variant:"ghost",size:"icon",ariaLabel:p("common.close"),className:"ehx-lens-panel-btn",onClick:e}),{text:p("common.close"),side:"bottom"}),c=m("div",{className:"ehx-lens-panel"},[m("div",{className:"ehx-lens-panel-header"},[m("strong",{textContent:p("reader.panel.title")}),m("div",{className:"ehx-lens-panel-actions"},[d,u])]),...$0.map((h,g)=>m("section",{className:"ehx-lens-group"},[g>0?em():null,m("h4",{textContent:p(h.title)}),...h.controls.map(i)]))]);return c.setAttribute("role","region"),c.setAttribute("aria-label",p("reader.panel.title")),l(),c}function xp(e,t){return e>0&&t>0&&e>t*1.05}function z0(e,t,n){if(e<0||e>=t||n.currentIsWide||n.nextIsWide)return null;const r=n.offset&1;if(n.firstPageSingle&&e===0&&r===0)return null;const o=e-(n.firstPageSingle?1:0)+r;if(o<0||o%2!==0)return null;const a=e+1;return a<t?a:null}function R0(e,t,n,r){if(n<=0)return 0;const o=n-1;if(t>0){const s=r.hasPartner?2:1;return Math.min(o,e+s)}const a=r.offset&1;if(r.firstPageSingle&&a===0){if(e===1)return 0;if(e===2||e===3)return 1}return Math.max(0,e-2)}function _p(e){return"naturalWidth"in e?{w:e.naturalWidth||e.width,h:e.naturalHeight||e.height}:{w:e.width,h:e.height}}function D0(e,t,n,r=0){const o=_p(e),a=_p(t),s=Math.max(1,o.h,a.h),i=Math.max(1,Math.round(o.w/Math.max(1,o.h)*s)),l=Math.max(1,Math.round(a.w/Math.max(1,a.h)*s)),d=Math.max(0,Math.round(r)),u=document.createElement("canvas");u.width=i+l+d,u.height=s;const c=u.getContext("2d");return c&&(n?(c.drawImage(t,0,0,l,s),c.drawImage(e,l+d,0,i,s)):(c.drawImage(e,0,0,i,s),c.drawImage(t,i+d,0,l,s))),u}function O0(e,t){let n=0,r=-1/0,o=!1;return a=>{const{ctrlKey:s,deltaMode:i,deltaY:l,timeStamp:d}=a;if(s||!l||Math.abs(a.deltaX)>Math.abs(l))return;a.preventDefault(),a.stopImmediatePropagation();const u=i!==0||Math.abs(l)>=100;(d-r>140||n*l<0)&&(n=0,o=!1),r=d,!(o&&!u)&&(n+=l,!(!u&&Math.abs(n)<48)&&(o=!0,l>0?t():e()))}}const B0="ehx-reader-lightbox",za="data:image/svg+xml,"+encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" width="1" height="1"/>'),H0=`
.__P__-reader-status {
  position: fixed;
  left: 50%;
  top: 50%;
  transform: translate(-50%, -50%);
  padding: 8px 14px;
  border-radius: 999px;
  border: 1px solid var(--__P__-border);
  background: color-mix(in srgb, var(--__P__-card) 92%, transparent);
  color: var(--__P__-foreground);
  font-family: var(--__P__-font);
  font-size: 12px;
  font-weight: 500;
  box-shadow: var(--__P__-shadow);
  pointer-events: none;
  white-space: nowrap;
}

.__P__-reader-status[hidden] {
  display: none;
}

.__P__-reader-status--error {
  border-color: var(--__P__-destructive);
  color: var(--__P__-destructive);
}

/* When Scroll mode is active inside native lightbox(), keep floating chrome & hide canvas/arrows/strip */
.__P__-reader-scroll-active .__P__-ui-zoom,
.__P__-reader-scroll-active .__P__-ui-lightbox__nav,
.__P__-reader-scroll-active .__P__-ui-lightbox__bottom {
  display: none !important;
}

.__P__-lb-scroll-vp {
  position: fixed;
  inset: 0;
  z-index: 1;
  display: block;
  overflow-y: auto;
  overflow-x: hidden;
  box-sizing: border-box;
  scroll-behavior: auto;
}

.__P__-lb-scroll-vp[hidden] {
  display: none !important;
}

.__P__-lb-scroll-vp[data-layout="scroll-h"] {
  overflow-x: auto;
  overflow-y: hidden;
  white-space: nowrap;
}

.__P__-lb-scroll-canvas {
  box-sizing: border-box;
  margin: 0 auto;
  height: auto;
}

.__P__-lb-scroll-canvas[data-layout="scroll-v"] {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 10px;
  padding: 58px 12px 58px;
  width: 100%;
}

.__P__-lb-scroll-canvas[data-layout="scroll-h"] {
  display: inline-flex;
  flex-direction: row;
  align-items: center;
  gap: 12px;
  padding: 16px 24px;
  height: 100%;
  min-width: 100%;
  vertical-align: top;
}

.__P__-lb-scroll-canvas[data-layout="scroll-h"][data-rtl="1"] {
  direction: rtl;
}

.__P__-lb-slot {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  position: relative;
  width: 100%;
  min-height: 85vh;
  background: rgba(17, 17, 20, 0.55);
  border-radius: 6px;
  overflow: hidden;
  direction: ltr;
  flex: 0 0 auto;
  box-sizing: border-box;
  transition: max-width 150ms cubic-bezier(0.22, 1, 0.36, 1);
}

.__P__-lb-scroll-canvas[data-layout="scroll-v"] .__P__-lb-slot {
  max-width: var(--__P__-scroll-max-w, 100%);
}

.__P__-lb-scroll-canvas[data-layout="scroll-h"] .__P__-lb-slot {
  width: auto;
  min-width: 65vw;
  min-height: 0;
  height: calc(100vh - 36px);
  max-width: none;
}

.__P__-lb-slot--loaded {
  min-height: 0 !important;
  height: auto;
  background: transparent;
}

.__P__-lb-scroll-canvas[data-layout="scroll-h"] .__P__-lb-slot--loaded {
  min-width: 0;
  width: auto;
  height: calc(100vh - 36px);
}

.__P__-lb-slot img {
  display: block;
  border-radius: 4px;
}

.__P__-lb-scroll-canvas[data-layout="scroll-v"] .__P__-lb-slot[data-ehx-zoom="fit"] img {
  max-width: 100%;
  max-height: 92vh;
  width: auto;
  height: auto;
  object-fit: contain;
}

.__P__-lb-scroll-canvas[data-layout="scroll-v"] .__P__-lb-slot:not([data-ehx-zoom="fit"]) img {
  width: 100%;
  height: auto;
  max-width: 100%;
  max-height: none;
}

.__P__-lb-scroll-canvas[data-layout="scroll-h"] .__P__-lb-slot img {
  height: 100%;
  width: auto;
  max-width: none;
  max-height: 100%;
}

.__P__-lb-placeholder {
  font-size: 12px;
  color: var(--__P__-muted-foreground);
  padding: 36px 12px;
}

.__P__-lb-error {
  color: var(--__P__-destructive);
}

.__P__-lens-panel {
  position: fixed;
  right: 16px;
  top: 64px;
  width: 310px;
  max-height: calc(100vh - 96px);
  overflow-y: auto;
  z-index: 25;
  padding: 12px 14px;
  border-radius: 10px;
  border: 1px solid var(--__P__-border);
  background: color-mix(in srgb, var(--__P__-card) 94%, transparent);
  backdrop-filter: blur(12px);
  color: var(--__P__-foreground);
  box-shadow: var(--__P__-shadow);
  display: flex;
  flex-direction: column;
  gap: 10px;
  font-family: var(--__P__-font);
  font-size: 12px;
  box-sizing: border-box;
}

.__P__-lens-panel[hidden] {
  display: none !important;
}

.__P__-lens-panel-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  font-size: 13px;
}

.__P__-lens-panel-actions {
  display: inline-flex;
  align-items: center;
  gap: 4px;
}

.__P__-lens-panel-btn {
  width: 26px;
  height: 26px;
  min-width: 26px;
  padding: 0;
}

.__P__-lens-group {
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.__P__-lens-group h4 {
  margin: 2px 0 0;
  font-size: 10px;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.06em;
  color: var(--__P__-muted-foreground);
}

.__P__-lens-row {
  transition: opacity 120ms ease;
}

.__P__-lens-row--inactive {
  opacity: 0.42;
}

.__P__-lens-row--check {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
}

.__P__-lens-row--range {
  display: flex;
  flex-direction: column;
  gap: 4px;
}
`;function Zt(e){const t=st("svg",{width:16,height:16,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor","stroke-width":2,"stroke-linecap":"round","stroke-linejoin":"round","aria-hidden":"true"});for(const[n,r]of e)t.appendChild(st(n,r));return t}const Qt={double:()=>Zt([["path",{d:"M2 5h6a4 4 0 0 1 4 4v11a3 3 0 0 0-3-3H2z"}],["path",{d:"M22 5h-6a4 4 0 0 0-4 4v11a3 3 0 0 1 3-3h7z"}]]),offset:()=>Zt([["path",{d:"M5 12h14"}],["path",{d:"M12 5v14"}]]),scrollV:()=>Zt([["rect",{x:4,y:3,width:9,height:8,rx:1.5}],["rect",{x:4,y:13,width:9,height:8,rx:1.5}],["path",{d:"M18 4v16"}],["path",{d:"m15 17 3 3 3-3"}]]),scrollH:()=>Zt([["rect",{x:3,y:4,width:8,height:9,rx:1.5}],["rect",{x:13,y:4,width:8,height:9,rx:1.5}],["path",{d:"M4 18h16"}],["path",{d:"m17 15 3 3-3 3"}]]),translate:()=>Zt([["path",{d:"m5 8 6 6"}],["path",{d:"m4 14 6-6 2-3"}],["path",{d:"M2 5h12"}],["path",{d:"M7 2h1"}],["path",{d:"m22 22-5-10-5 10"}],["path",{d:"M14 18h6"}]]),sliders:()=>Zt([["line",{x1:4,y1:21,x2:4,y2:14}],["line",{x1:4,y1:10,x2:4,y2:3}],["line",{x1:12,y1:21,x2:12,y2:12}],["line",{x1:12,y1:8,x2:12,y2:3}],["line",{x1:20,y1:21,x2:20,y2:16}],["line",{x1:20,y1:12,x2:20,y2:3}],["line",{x1:1,y1:14,x2:7,y2:14}],["line",{x1:9,y1:8,x2:15,y2:8}],["line",{x1:17,y1:16,x2:23,y2:16}]]),wheel:()=>Zt([["rect",{x:6,y:2,width:12,height:20,rx:6}],["line",{x1:12,y1:6,x2:12,y2:10}]]),rtl:()=>Zt([["path",{d:"m17 2 4 4-4 4"}],["path",{d:"M3 11v-1a4 4 0 0 1 4-4h14"}],["path",{d:"m7 22-4-4 4-4"}],["path",{d:"M21 13v1a4 4 0 0 1-4 4H3"}]]),reload:()=>Zt([["path",{d:"M21 12a9 9 0 1 1-2.64-6.36"}],["path",{d:"M21 3v6h-6"}]]),external:()=>Zt([["path",{d:"M15 3h6v6"}],["path",{d:"M10 14 21 3"}],["path",{d:"M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"}]]),download:()=>Zt([["path",{d:"M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"}],["polyline",{points:"7 10 12 15 17 10"}],["line",{x1:12,y1:15,x2:12,y2:3}]])};function F0(e){return new Promise((t,n)=>{const r=new Image;r.onload=()=>t(r),r.onerror=()=>n(new Error("Image load failed")),r.src=e})}function or(e){return{src:e.resolvedSrc||za,thumb:e.thumbSrc,width:e.width,height:e.height,alt:`Page ${e.page}`,data:e}}let zr=null;function Vs(){if(!zr)return;const e=zr;zr=null,e.close()}function Gs(e){Vs(),bt(B0,H0);const{resolver:t,galleryKey:n,settings:r}=e;if(t.pages.length===0)return;let o=r.viewMode,a=r.wheelAction,s=r.rtl,i=0,l=!1,d=!1,u=0,c=!1,h=0,g=Math.max(0,Math.min(t.pages.length-1,e.startIndex)),_=null,f=null,b=!1,v=!1;const w=K=>K==="scroll-v"||K==="scroll-h",k=t.pages.map(or),x=Math.max(0,Math.min(k.length-1,e.startIndex)),S=m("div",{className:"ehx-reader-status"});S.hidden=!0;const P=(K,ee=!1)=>{S.textContent=K,S.classList.toggle("ehx-reader-status--error",ee),S.hidden=!1},C=()=>{S.hidden=!0,S.classList.remove("ehx-reader-status--error")},$=m("div",{className:"ehx-lb-scroll-vp"}),I=m("div",{className:"ehx-lb-scroll-canvas"});$.hidden=!0,$.appendChild(I);const A=[],O=new Map,W=new Map,G=new Set,de=new Set,X=new Set;let Z=!1,ne=!1,V=!1,T=null,H=null,oe=null,y=null,q=null,z=null,R=null,Q=null,se=null,L=null,N=null,Y=null,te=!1,re=!1,ue=null,Ae=null;const ke=K=>{K&&(H&&(H.href=K.pageUrl),oe&&(oe.href=K.fullImgUrl||K.resolvedSrc||K.pageUrl))},ze=K=>{const ee=T?.element()?.querySelector(".ehx-ui-lightbox__counter");ee&&(ee.textContent=`${K+1} / ${t.getTotalPages()}`,ee.hidden=t.getTotalPages()<2)},De=K=>{!n||K<=0||(f!==null&&clearTimeout(f),f=setTimeout(()=>{f=null,rr(n,{lastPage:K,totalPages:t.getTotalPages()})},1500))},rt=K=>{h=K===0?0:Math.max(40,Math.min(200,Math.round(K)));const ee=h===0?"fit":"custom";I.style.setProperty("--ehx-scroll-max-w",h===0?"100%":`${h}vw`);for(const _e of A)_e.dataset.ehxZoom=ee},Qe=async(K,ee=!1)=>{if(!l||v)return;const _e=O.get(K),ye=W.get(K);if(!(!_e||!ye||de.has(K))){de.add(K);try{const xe=await Ju(ye,ee);if(v||!l)return;O.get(K)===_e&&(_e.src=xe)}catch(xe){xe instanceof vo||we({title:xe instanceof Error?xe.message:p("reader.lensTranslate"),variant:"destructive",duration:2400})}finally{de.delete(K)}}},xt=()=>{for(const[K,ee]of O.entries()){const _e=W.get(K);_e&&ee.src!==_e&&(ee.src=_e)}},it=async K=>{if(v||G.has(K)||O.has(K))return;const ee=A[K],_e=t.pages[K];if(!(!ee||!_e)){G.add(K);try{const ye=await t.resolvePage(K);if(v||!ye.resolvedSrc)return;k[K]=or(ye);const xe=document.createElement("img");xe.alt=`Page ${ye.page}`,xe.loading="eager";const Be=new Promise(dt=>{xe.addEventListener("load",()=>dt(),{once:!0}),xe.addEventListener("error",()=>dt(),{once:!0})});xe.src=ye.resolvedSrc,ee.replaceChildren(xe),ee.classList.add("ehx-lb-slot--loaded"),O.set(K,xe),W.set(K,ye.resolvedSrc),await Be,l&&Qe(K)}catch(ye){if(v)return;const xe=ye instanceof sn?ye.message:`${p("reader.loadingPage")} ${_e.page} failed`;ee.replaceChildren(m("div",{className:"ehx-lb-placeholder ehx-lb-error",textContent:xe}))}finally{G.delete(K)}}},le=async()=>{if(!(Z||v||!w(o))){Z=!0;try{for(;!v&&w(o)&&!Ct();){const K=ha()==="safe"?0:2,ee=new Set([g,...X]);for(let xe=1;xe<=K;xe+=1){const Be=g+xe;Be<t.pages.length&&ee.add(Be)}const ye=Array.from(ee).filter(xe=>xe>=0&&xe<t.pages.length&&!O.has(xe)&&!G.has(xe)).sort((xe,Be)=>{const dt=xe>=g?0:1,rn=Be>=g?0:1;return dt!==rn?dt-rn:Math.abs(xe-g)-Math.abs(Be-g)})[0];if(ye===void 0)break;await it(ye),t.loadMoreThumbPagesIfNeeded(ye).then(xe=>{xe&&!v&&(ie(),Fe())})}}finally{Z=!1}}},he=new IntersectionObserver(K=>{for(const ee of K){const _e=Number.parseInt(ee.target.dataset.ehxIdx||"-1",10);_e<0||(ee.isIntersecting?X.add(_e):X.delete(_e))}w(o)&&X.size>0&&le()},{root:$,rootMargin:"250px 250px",threshold:.01}),F=new IntersectionObserver(K=>{if(w(o))for(const ee of K){if(!ee.isIntersecting)continue;const _e=Number.parseInt(ee.target.dataset.ehxIdx||"-1",10);if(_e>=0){g=_e,ze(_e);const ye=t.pages[_e];ke(ye),ye&&De(ye.page),le()}}},{root:$,threshold:.35}),ie=()=>{for(let K=A.length;K<t.pages.length;K+=1){const ee=t.pages[K];if(!ee)continue;const _e=m("div",{className:"ehx-lb-slot",dataset:{ehxIdx:String(K),ehxZoom:h===0?"fit":"custom"}},[m("div",{className:"ehx-lb-placeholder",textContent:`${p("reader.loadingPage")} ${ee.page}...`})]);A.push(_e),I.appendChild(_e),ne&&(he.observe(_e),F.observe(_e))}},fe=()=>{const K=T?.element(),ee=w(o);K&&K.classList.toggle("ehx-reader-scroll-active",ee),$.hidden=!ee,y&&ct(y,o==="double"),q&&(q.hidden=o!=="double"),z&&ct(z,o==="scroll-v"),R&&ct(R,o==="scroll-h"),Q&&(Q.hidden=ee)},ve=K=>{g=Math.max(0,Math.min(t.pages.length-1,K)),V||(V=!0,ie()),$.dataset.layout=o,I.dataset.layout=o,I.dataset.rtl=s?"1":"0",rt(h),C(),fe(),ze(g);const ee=A[g];ee&&ee.scrollIntoView({block:"start",inline:"center"}),requestAnimationFrame(()=>{if(!(v||!w(o))){if(ee&&ee.scrollIntoView({block:"start",inline:"center"}),!ne){ne=!0;for(const _e of A)he.observe(_e),F.observe(_e)}l&&(Qe(g),Qe(g+1)),le()}})},Pe=K=>{const ee=w(o),_e=w(K),ye=ee?g:T?.index()??x;o=K,Ve({viewMode:K}),_e?(u+=1,ve(ye)):(fe(),T&&T.isOpen()&&(ee?(T.go(ye),T.view()?.resize()):qe()))},Ce=K=>{if(!T||!T.isOpen())return;if(w(o)){const ye=Math.max(0,Math.min(t.pages.length-1,g+K));g=ye,A[ye]?.scrollIntoView({behavior:"smooth",block:"start",inline:"center"}),ze(ye);return}const ee=T.index(),_e=k.length;if(o==="double"){const ye=R0(ee,K,_e,{firstPageSingle:r.firstPageSingle,offset:i,hasPartner:c});ye!==ee&&T.go(ye);return}K>0?T.next():T.prev()},Ie=async(K,ee,_e=!1)=>{if(!T||!T.isOpen()||T.index()!==K||w(o))return;const ye=++u;c=!1;const Be=t.pages[K]?.resolvedSrc||ee.src;if(!Be||Be===za){T.setDisplay(null);return}const dt=o==="double",rn=r.autoWideSingle&&xp(ee.naturalWidth,ee.naturalHeight),un=dt?z0(K,t.pages.length,{firstPageSingle:r.firstPageSingle,offset:i,currentIsWide:rn}):null;if(!dt&&(!l||re)){d&&(d=!1,T.view()?.setSource(ee,{size:{width:ee.naturalWidth||ee.width,height:ee.naturalHeight||ee.height},transition:{type:"fade"}})),T.setDisplay(null);return}l&&!re&&!_e&&P(p("reader.lensTranslating"));let D=null,U=null;if(un!==null)try{const me=await t.resolvePage(un);if(ye!==u||!T.isOpen()||T.index()!==K)return;if(me.resolvedSrc){k[un]=or(me);const $e=await F0(me.resolvedSrc);if(ye!==u||!T.isOpen()||T.index()!==K)return;r.autoWideSingle&&xp($e.naturalWidth,$e.naturalHeight)||(D=$e,U=me.resolvedSrc,c=!0)}}catch{}let J=ee,pe=D;if(l&&!re){try{J=await Xu(Be,_e)}catch(me){if(ye!==u||!T.isOpen())return;if(me instanceof vo&&!D){C(),we({title:p("reader.lensNoText"),duration:2e3}),T.setDisplay(null);return}}if(D&&U)try{pe=await Xu(U,_e)}catch{}if(ye!==u||!T.isOpen()||T.index()!==K)return;C()}if(pe){const me=D0(J,pe,s);d=!0,T.setDisplay(null),T.view()?.setSource(me,{size:{width:me.width,height:me.height},transition:{type:"fade"}})}else d&&(d=!1,T.view()?.setSource(ee,{size:{width:ee.naturalWidth||ee.width,height:ee.naturalHeight||ee.height},transition:{type:"fade"}})),T.setDisplay(J!==ee?J:null)},qe=(K=!1)=>{if(!T||!T.isOpen()||w(o))return;const ee=T.image();!ee||!T.loaded()||ee.src===za||Ie(T.index(),ee,K)},Ee=K=>{if(!r.lensEnabled||!T)return;const ee=K!==void 0?K:!te;te=ee,N&&ct(N,ee),ee?(Y||(Y=I0(()=>Ee(!1)),T.element()?.appendChild(Y)),Y.hidden=!1):Y&&(Y.hidden=!0)},Je=async()=>{if(!T||!T.isOpen()||b)return;const K=w(o)?g:T.index(),ee=t.pages[K];if(ee){b=!0,P(`${p("reader.loadingPage")} ${ee.page}...`);try{const _e=await t.resolvePage(K,{forceNl:!0});if(!T.isOpen())return;_e.resolvedSrc&&(k[K]=or(_e),ke(_e),w(o)?(O.delete(K),W.delete(K),A[K]?.classList.remove("ehx-lb-slot--loaded"),it(K)):T.index()===K&&T.setItems(k,K)),C()}catch(_e){const ye=_e instanceof sn||_e instanceof Error?_e.message:p("reader.reloadNl");P(ye,!0),we({title:ye,variant:"destructive"})}finally{b=!1}}},Fe=()=>{if(!(!T||!T.isOpen())&&!(t.pages.length<=k.length)){for(let K=k.length;K<t.pages.length;K+=1){const ee=t.pages[K];ee&&k.push(or(ee))}w(o)||T.setItems(k,T.index())}},Ge=()=>{r.lensEnabled&&(l=!l,L&&ct(L,l),w(o)?l?(Qe(g),Qe(g+1)):xt():qe())};T=sd({items:k,index:x,preload:0,loop:!1,counter:!0,thumbnails:r.showThumbnails&&k.some(K=>!!K.thumb),animate:r.animations,controls:["zoom","rotate","fullscreen","slideshow"],actions:()=>{y=vt(ce({icon:Qt.double(),variant:"secondary",size:"icon",ariaLabel:p("reader.modeDouble"),onClick:()=>Pe(o==="double"?"single":"double")}),{text:p("reader.modeDouble"),side:"bottom"}),ct(y,o==="double"),q=vt(ce({icon:Qt.offset(),variant:"secondary",size:"icon",ariaLabel:p("reader.offsetToggle"),onClick:()=>{i=i?0:1,q&&ct(q,i===1),qe()}}),{text:p("reader.offsetToggle"),side:"bottom"}),q.hidden=o!=="double",ct(q,i===1),z=vt(ce({icon:Qt.scrollV(),variant:"secondary",size:"icon",ariaLabel:p("reader.modeScrollV"),onClick:()=>Pe(o==="scroll-v"?"single":"scroll-v")}),{text:p("reader.modeScrollV"),side:"bottom"}),ct(z,o==="scroll-v"),R=vt(ce({icon:Qt.scrollH(),variant:"secondary",size:"icon",ariaLabel:p("reader.modeScrollH"),onClick:()=>Pe(o==="scroll-h"?"single":"scroll-h")}),{text:p("reader.modeScrollH"),side:"bottom"}),ct(R,o==="scroll-h"),L=r.lensEnabled?vt(ce({icon:Qt.translate(),variant:"secondary",size:"icon",ariaLabel:p("reader.lensTranslate"),onClick:Ge}),{text:`${p("reader.lensTranslate")} (T)`,side:"bottom"}):null,L&&ct(L,l),N=r.lensEnabled?vt(ce({icon:Qt.sliders(),variant:"secondary",size:"icon",ariaLabel:p("reader.panel.title"),onClick:()=>Ee()}),{text:p("reader.panel.title"),side:"bottom"}):null,N&&ct(N,te),Q=vt(ce({icon:Qt.wheel(),variant:"secondary",size:"icon",ariaLabel:p("reader.wheelAction"),onClick:()=>{a=a==="zoom"?"page":"zoom",Ve({wheelAction:a}),Q&&ct(Q,a==="page"),we({title:`${p("reader.wheelAction")}: ${p(a==="zoom"?"reader.wheelZoom":"reader.wheelPage")}`,duration:1500})}}),{text:p("reader.wheelToggleHint"),side:"bottom"}),Q.hidden=w(o),ct(Q,a==="page"),se=vt(ce({icon:Qt.rtl(),variant:"secondary",size:"icon",ariaLabel:p("reader.rtlToggle"),onClick:()=>{s=!s,se&&ct(se,s),Ve({rtl:s}),I.dataset.rtl=s?"1":"0",qe()}}),{text:p("reader.rtlToggle"),side:"bottom"}),ct(se,s);const K=vt(ce({icon:Qt.reload(),variant:"secondary",size:"icon",ariaLabel:p("reader.reloadNl"),onClick:()=>{Je()}}),{text:p("reader.reloadNl"),side:"bottom"});return H=vt(ce({href:t.pages[x]?.pageUrl||"#",target:"_blank",icon:Qt.external(),variant:"secondary",size:"icon",ariaLabel:p("reader.openNative")}),{text:p("reader.openNative"),side:"bottom"}),oe=vt(ce({href:t.pages[x]?.fullImgUrl||t.pages[x]?.resolvedSrc||"#",target:"_blank",icon:Qt.download(),variant:"secondary",size:"icon",ariaLabel:p("reader.downloadPage")}),{text:p("reader.downloadPage"),side:"bottom"}),[y,q,z,R,...L?[L]:[],...N?[N]:[],Q,se,K,H,oe]},layer:()=>S,ownsKey:K=>!T||K.ctrlKey||K.metaKey||K.altKey?!1:K.key==="ArrowLeft"?(K.preventDefault(),Ce(s?1:-1),!0):K.key==="ArrowRight"?(K.preventDefault(),Ce(s?-1:1),!0):K.key===" "?(K.preventDefault(),Ce(1),!0):(K.key==="t"||K.key==="T")&&r.lensEnabled?(K.preventDefault(),Ge(),!0):!1,onOpen:K=>{const ee=K.element(),_e=K.view()?.element;ee&&_e&&_e.parentNode===ee&&ee.insertBefore($,_e.nextSibling),_=new AbortController;const ye=O0(()=>Ce(s?1:-1),()=>Ce(s?-1:1));_e?.addEventListener("wheel",xe=>{if(a==="page"){if(xe.ctrlKey)return;ye(xe);return}xe.shiftKey&&ye(xe)},{capture:!0,passive:!1,signal:_.signal}),$.addEventListener("wheel",xe=>{if(w(o)){if(xe.ctrlKey){xe.preventDefault(),rt((h===0?100:h)+(xe.deltaY<0?10:-10));return}o==="scroll-h"&&Math.abs(xe.deltaY)>Math.abs(xe.deltaX)&&(xe.preventDefault(),$.scrollLeft+=s?-xe.deltaY:xe.deltaY)}},{passive:!1,signal:_.signal}),w(o)?ve(x):fe(),r.lensEnabled&&(ue=Gv(xe=>{if(!(!l||v))if(w(o)){if(!xe){const Be=new Set([g,...X]);for(const dt of Be)Qe(dt,!0)}}else qe(xe)}),Ae=new AbortController,window.addEventListener("keydown",xe=>{xe.code==="Backquote"&&!xe.repeat&&l&&!w(o)&&(re=!0,qe(!0))},{signal:Ae.signal}),window.addEventListener("keyup",xe=>{xe.code==="Backquote"&&re&&(re=!1,qe(!1))},{signal:Ae.signal}))},onChange:(K,ee,_e)=>{if(w(o))return;u+=1,c=!1,d=!1;const ye=ee.data??t.pages[K];ye&&(ke(ye),De(ye.page),t.loadMoreThumbPagesIfNeeded(K).then(xe=>{xe&&(Fe(),V&&ie())}),ye.resolvedSrc?C():(P(`${p("reader.loadingPage")} ${ye.page}...`),t.resolvePage(K).then(xe=>{_e.isOpen()&&(k[K]=or(xe),_e.index()===K&&(ke(xe),C(),xe.resolvedSrc&&_e.setItems(k,K)))}).catch(xe=>{if(!_e.isOpen()||_e.index()!==K)return;const Be=xe instanceof sn||xe instanceof Error?xe.message:`Failed to load page ${ye.page}`;P(Be,!0)})))},onLoad:(K,ee,_e)=>{if(w(o)||K.src===za)return;C();const ye=_e.index(),xe=ee.data??t.pages[ye];ke(xe),Ie(ye,K),t.prefetchNext(ye,r.prefetchNext,(Be,dt)=>{k[Be]=or(dt)})},onClose:()=>{v=!0,u+=1,_?.abort(),_=null,Ae?.abort(),Ae=null,ue?.(),ue=null,Y?.remove(),Y=null,te=!1,re=!1,he.disconnect(),F.disconnect(),$.remove(),f!==null&&(clearTimeout(f),f=null),zr===T&&(zr=null)}}),zr=T,T.open(x,e.origin?{from:e.origin}:void 0)}const bp="ehx:sp-fit",vp="ehx:sp-strip",yp="data-ehx-sp-fit",Ys="data-ehx-sp-zoom",wp=new Map;function Dt(e,t=15){const n=st("svg",{width:t,height:t,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor","stroke-width":2,"stroke-linecap":"round","stroke-linejoin":"round","aria-hidden":"true"});for(const[r,o]of e)n.appendChild(st(r,o));return n}const Ot={back:()=>Dt([["path",{d:"m15 18-6-6 6-6"}]],16),first:()=>Dt([["polyline",{points:"11 17 6 12 11 7"}],["polyline",{points:"18 17 13 12 18 7"}]]),prev:()=>Dt([["polyline",{points:"15 18 9 12 15 6"}]]),next:()=>Dt([["polyline",{points:"9 18 15 12 9 6"}]]),last:()=>Dt([["polyline",{points:"13 17 18 12 13 7"}],["polyline",{points:"6 17 11 12 6 7"}]]),translate:()=>Dt([["path",{d:"m5 8 6 6"}],["path",{d:"m4 14 6-6 2-3"}],["path",{d:"M2 5h12"}],["path",{d:"M7 2h1"}],["path",{d:"m22 22-5-10-5 10"}],["path",{d:"M14 18h6"}]]),lightbox:()=>Dt([["rect",{x:3,y:3,width:18,height:18,rx:2}],["path",{d:"M8 14l3-3 4 4 3-3"}]]),reload:()=>Dt([["path",{d:"M21 12a9 9 0 1 1-2.64-6.36"}],["path",{d:"M21 3v6h-6"}]]),download:()=>Dt([["path",{d:"M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"}],["polyline",{points:"7 10 12 15 17 10"}],["line",{x1:12,y1:15,x2:12,y2:3}]]),similar:()=>Dt([["circle",{cx:11,cy:11,r:8}],["path",{d:"m21 21-4.3-4.3"}]]),fullscreen:()=>Dt([["path",{d:"M8 3H5a2 2 0 0 0-2 2v3"}],["path",{d:"M21 8V5a2 2 0 0 0-2-2h-3"}],["path",{d:"M3 16v3a2 2 0 0 0 2 2h3"}],["path",{d:"M16 21h3a2 2 0 0 0 2-2v-3"}]]),strip:()=>Dt([["rect",{x:3,y:3,width:18,height:12,rx:2}],["rect",{x:3,y:18,width:5,height:3,rx:1}],["rect",{x:9.5,y:18,width:5,height:3,rx:1}],["rect",{x:16,y:18,width:5,height:3,rx:1}]])};function U0(e){return e instanceof HTMLElement?e.tagName==="INPUT"||e.tagName==="TEXTAREA"||e.tagName==="SELECT"||e.isContentEditable:!1}function q0(){try{const e=localStorage.getItem(bp);if(e==="screen"||e==="width"||e==="height"||e==="original")return e}catch{}return"screen"}function j0(){try{if(localStorage.getItem(vp)==="0")return!1}catch{}return!0}function W0(e,t){const n=Array.from(e.querySelectorAll('#gdt a[href*="/s/"]')),r=new Set,o=[];for(const a of n){const s=a.getAttribute("href")||"";let i=s;try{i=new URL(s,t).toString()}catch{}const l=Ar(i);if(!l||r.has(l.page))continue;r.add(l.page);const d={page:l.page,imgkey:l.imgkey,gid:l.gid,pageUrl:i},c=a.querySelector("img")?.getAttribute("src")||"";if(c&&!c.startsWith("data:"))try{d.thumbSrc=new URL(c,t).toString()}catch{d.thumbSrc=c}else{const h=a.querySelector('div[style*="background"]')||a.firstElementChild||a,g=h.style,_=h.getAttribute("style")||a.getAttribute("style")||"",b=(g?.backgroundImage||""||_).match(/url\(\s*['"]?([^'")]+)['"]?\s*\)/i),v=(g?.backgroundPosition||_).match(/(-?\d+(?:px)?\s+-?\d+(?:px)?)/i),w=Number.parseInt(g?.width||"",10)||Number.parseInt(_.match(/(?:^|;|\s)width\s*:\s*(\d+)px/i)?.[1]||"",10),k=Number.parseInt(g?.height||"",10)||Number.parseInt(_.match(/(?:^|;|\s)height\s*:\s*(\d+)px/i)?.[1]||"",10);b?.[1]&&(d.bgImage=`url("${b[1]}")`,v?.[1]&&(d.bgPosition=v[1]),Number.isFinite(w)&&w>0&&(d.thumbW=w),Number.isFinite(k)&&k>0&&(d.thumbH=k))}o.push(d)}return o.sort((a,s)=>a.page-s.page)}function K0(){for(const e of Array.from(document.querySelectorAll("script"))){const t=e.textContent||"";if(!t.includes("showkey"))continue;const n=yo(t);if(n.showkey)return n.showkey}return null}function V0(){const e=document.getElementById("i1");if(!e)return()=>{};if(document.querySelector(".ehx-sp-header"))return()=>{};const t=[],n=le=>{le instanceof HTMLElement&&(t.push({el:le,prev:le.getAttribute("data-ehx-replaced")}),le.setAttribute("data-ehx-replaced","1"))};n(e.querySelector("h1")),n(document.getElementById("i2")),n(document.getElementById("i4")),n(document.getElementById("i5")),n(document.getElementById("i6")),n(document.getElementById("i7")),n(document.querySelector(".dp"));let r=q0(),o=100,a=j0(),s=!1,i=null,l=null,d=!1;const u=document.querySelector('#i5 a[href*="/g/"]'),c=u?.href||"/",h=(e.querySelector("h1")?.textContent||document.title||"").trim(),g=document.createElement("header");g.className="ehx-sp-header";const _=document.createElement("div");_.className="ehx-sp-group ehx-sp-left";const f=document.createElement("a");f.className="ehx-sp-btn ehx-sp-back",f.href=c,f.title=p("sp.backToGallery"),f.append(Ot.back());const b=document.createElement("span");b.textContent=p("sp.backToGallery"),f.append(b);const v=document.createElement("div");v.className="ehx-sp-meta";const w=document.createElement("div");w.className="ehx-sp-title",w.textContent=h,w.title=h;const k=document.createElement("div");k.className="ehx-sp-info",v.append(w,k),_.append(f,v);const x=document.createElement("div");x.className="ehx-sp-group ehx-sp-nav";const S=(le,he,F,ie="")=>{const fe=document.createElement("button");return fe.type="button",fe.className=ie?`ehx-sp-btn ${ie}`:"ehx-sp-btn",fe.title=he,fe.setAttribute("aria-label",he),fe.append(le),fe.addEventListener("click",ve=>{ve.preventDefault(),F()}),fe},P=le=>{const he=Array.from(document.querySelectorAll("#i2 .sn a"));le===0?he[0]?.click():le===1?document.querySelector("#i2 #prev")?.click():le===2?document.querySelector("#i2 #next")?.click():le===3&&he[he.length-1]?.click()},C=S(Ot.first(),"First",()=>P(0),"ehx-sp-icon-btn"),$=S(Ot.prev(),"Prev",()=>P(1),"ehx-sp-icon-btn"),I=document.createElement("span");I.className="ehx-sp-counter",I.textContent="1 / 1";const A=S(Ot.next(),"Next",()=>P(2),"ehx-sp-icon-btn"),O=S(Ot.last(),"Last",()=>P(3),"ehx-sp-icon-btn");x.append(C,$,I,A,O);const W=document.createElement("div");W.className="ehx-sp-group ehx-sp-right";const G=document.createElement("div");G.className="ehx-sp-seg";const de=new Map,X=[{mode:"screen",label:p("sp.fitScreen"),title:`${p("sp.fitScreen")} (1)`},{mode:"width",label:p("sp.fitWidth"),title:`${p("sp.fitWidth")} (2)`},{mode:"height",label:p("sp.fitHeight"),title:`${p("sp.fitHeight")} (3)`},{mode:"original",label:"1:1",title:`${p("sp.fitOriginal")} (4)`}],Z=()=>{const le=a?116:0;document.documentElement.style.setProperty("--ehx-sp-chrome",`${56+le}px`)},ne=le=>{o=Math.max(50,Math.min(250,Math.round(le))),oe.textContent=`${o}%`,o===100?(document.documentElement.removeAttribute(Ys),document.documentElement.style.removeProperty("--ehx-sp-zoom")):(document.documentElement.setAttribute(Ys,"custom"),document.documentElement.style.setProperty("--ehx-sp-zoom",String(o)))},V=le=>{r=le,ne(100),document.documentElement.setAttribute(yp,le);for(const[he,F]of de.entries())F.dataset.active=he===le?"1":"0";try{localStorage.setItem(bp,le)}catch{}};for(const le of X){const he=document.createElement("button");he.type="button",he.className="ehx-sp-seg-btn",he.textContent=le.label,he.title=le.title,he.addEventListener("click",()=>V(le.mode)),de.set(le.mode,he),G.append(he)}const T=document.createElement("div");T.className="ehx-sp-seg";const H=document.createElement("button");H.type="button",H.className="ehx-sp-seg-btn",H.textContent="−",H.title="Zoom out",H.addEventListener("click",()=>ne(o-15));const oe=document.createElement("button");oe.type="button",oe.className="ehx-sp-seg-btn ehx-sp-zoom-lbl",oe.textContent="100%",oe.title="Reset zoom",oe.addEventListener("click",()=>ne(100));const y=document.createElement("button");y.type="button",y.className="ehx-sp-seg-btn",y.textContent="+",y.title="Zoom in",y.addEventListener("click",()=>ne(o+15)),T.append(H,oe,y);const q=S(Ot.translate(),`${p("reader.lensTranslate")} (T)`,()=>{const le=document.getElementById("img");if(!le||s)return;if(i&&l&&le.src!==l){le.src=l,q.dataset.active="0";return}const he=le.currentSrc||le.src;he&&(l=he,s=!0,q.dataset.active="1",Ju(he).then(F=>{if(d)return;const ie=document.getElementById("img");ie&&(i=F,ie.src=F)}).catch(F=>{q.dataset.active="0",F instanceof vo?we({title:p("reader.lensNoText"),duration:2e3}):we({title:F instanceof Error?F.message:p("reader.lensTranslate"),variant:"destructive",duration:2400})}).finally(()=>{s=!1}))},"ehx-sp-icon-btn");let z=wp.get(c)??{thumbs:[],totalPages:0,nextUrl:null};const R=()=>{const le=Ar(location.href),he=document.getElementById("img"),F=yo(document.documentElement.innerHTML||""),ie=l||he?.currentSrc||he?.src||F.src||void 0,fe=pt(c),ve=z.thumbs.length>0?z.thumbs.map(Ie=>({page:Ie.page,imgkey:Ie.imgkey,gid:Ie.gid,pageUrl:Ie.pageUrl,thumbSrc:Ie.thumbSrc,resolvedSrc:le&&Ie.page===le.page?ie:void 0,nl:le&&Ie.page===le.page&&F.nl||void 0,fullImgUrl:le&&Ie.page===le.page&&F.fullImgUrl||void 0})):le?[{page:le.page,imgkey:le.imgkey,gid:le.gid,pageUrl:location.href,resolvedSrc:ie,nl:F.nl||void 0,fullImgUrl:F.fullImgUrl||void 0}]:[];if(ve.length===0)return;const Pe=le?Math.max(0,ve.findIndex(Ie=>Ie.page===le.page)):0,Ce=Rs({gid:fe?.gid??le?.gid??0,token:fe?.token,pages:ve,totalPages:z.totalPages||ve.length,nextThumbPageUrl:z.nextUrl,initialShowkey:K0()||F.showkey});Gs({resolver:Ce,startIndex:Pe,galleryKey:fe?.key??null,origin:he||void 0,settings:Jt()})},Q=S(Ot.lightbox(),"Lightbox (Double / Scroll)",R,"ehx-sp-icon-btn"),se=S(Ot.reload(),`${p("reader.reloadNl")} (R)`,()=>{document.querySelector("#i6 #loadfail")?.click()},"ehx-sp-icon-btn"),L=document.createElement("a");L.className="ehx-sp-btn ehx-sp-icon-btn",L.target="_blank",L.rel="noopener noreferrer",L.title=p("reader.downloadPage"),L.append(Ot.download());const N=document.createElement("a");N.className="ehx-sp-btn ehx-sp-icon-btn",N.title=p("sp.similar"),N.append(Ot.similar());const Y=S(Ot.fullscreen(),`${p("reader.fullscreen")} (F)`,()=>{document.fullscreenElement?document.exitFullscreen?.():document.documentElement.requestFullscreen?.()},"ehx-sp-icon-btn"),te=S(Ot.strip(),`${p("sp.toggleStrip")} (G)`,()=>{a=!a,re.dataset.collapsed=a?"0":"1",te.dataset.active=a?"1":"0",Z();try{localStorage.setItem(vp,a?"1":"0")}catch{}},"ehx-sp-icon-btn");te.dataset.active=a?"1":"0",W.append(G,T,q,Q,se,L,N,Y,te),g.append(_,x,W);const re=document.createElement("div");re.className="ehx-sp-strip",re.dataset.collapsed=a?"0":"1";const ue=document.createElement("div");ue.className="ehx-sp-strip-track",re.append(ue),e.insertBefore(g,e.firstChild),document.body.appendChild(re);const Ae=()=>{const le=Array.from(document.querySelectorAll("#i2 .sn div span")),he=le[0]?.textContent?.trim()||"1",F=le[1]?.textContent?.trim()||"?";I.textContent=`${he} / ${F}`;const ie=document.querySelector("#i4 > div:first-child")?.textContent?.trim()||"";k.textContent=ie;const fe=document.querySelector('#i7 a[href*="fullimg"]'),ve=document.getElementById("img");L.href=fe?.href||ve?.currentSrc||ve?.src||"#";const Pe=document.querySelector('#i6 a[href*="f_shash"]');Pe?.href?(N.href=Pe.href,N.hidden=!1):N.hidden=!0;const Ce=Number.parseInt(he,10),Ie=Array.from(ue.querySelectorAll(".ehx-sp-thumb"));let qe=null;for(const Ee of Ie){const Fe=Number.parseInt(Ee.dataset.page||"0",10)===Ce;Ee.dataset.active=Fe?"1":"0",Fe&&(qe=Ee)}qe&&qe.scrollIntoView({behavior:"smooth",inline:"center",block:"nearest"}),ve&&ve.src!==i&&(l=ve.currentSrc||ve.src||null,i=null,q.dataset.active="0")};let ke=!1,ze=null;const De=()=>{if(ue.replaceChildren(),z.thumbs.length===0){const he=document.createElement("span");if(he.className="ehx-sp-strip-msg",ke)he.textContent=p("sp.loadingStrip");else if(ze){he.textContent=ze+" ";const F=document.createElement("button");F.type="button",F.className="ehx-sp-btn",F.textContent="Retry",F.addEventListener("click",()=>{u?.href&&rt(u.href)}),ue.append(he,F);return}ue.append(he);return}const le=Ar(location.href);for(const he of z.thumbs){const F=document.createElement("a");if(F.className="ehx-sp-thumb",F.href=he.pageUrl,F.dataset.page=String(he.page),F.dataset.active=le?.page===he.page?"1":"0",F.title=`Page ${he.page}`,he.thumbSrc){const fe=document.createElement("img");fe.src=he.thumbSrc,fe.alt=String(he.page),fe.loading="lazy",F.append(fe)}else if(he.bgImage){const fe=document.createElement("div");fe.className="ehx-sp-thumb-sprite",fe.style.backgroundImage=he.bgImage,he.bgPosition&&(fe.style.backgroundPosition=he.bgPosition),he.thumbW&&(fe.style.width=`${he.thumbW}px`),he.thumbH&&(fe.style.height=`${he.thumbH}px`),F.append(fe)}const ie=document.createElement("span");ie.className="ehx-sp-thumb-num",ie.textContent=String(he.page),F.append(ie),F.addEventListener("click",fe=>{fe.ctrlKey||fe.metaKey||fe.shiftKey||fe.button!==0||typeof window.load_image=="function"&&(fe.preventDefault(),window.load_image(he.page,he.imgkey))}),ue.append(F)}if(z.nextUrl){const he=document.createElement("button");he.type="button",he.className="ehx-sp-more-btn",he.textContent=p("sp.loadMore"),he.addEventListener("click",()=>{z.nextUrl&&rt(z.nextUrl)}),ue.append(he)}Ae()},rt=async le=>{if(!(ke||d)){ke=!0,ze=null,z.thumbs.length===0&&De();try{const he=await ut({method:"GET",url:le,priority:6,kind:"page"});if(d)return;const F=ln(he.text),ie=he.finalUrl||le,fe=W0(F,ie),ve=new Set(z.thumbs.map(Ce=>Ce.page));for(const Ce of fe)ve.has(Ce.page)||(ve.add(Ce.page),z.thumbs.push(Ce));z.thumbs.sort((Ce,Ie)=>Ce.page-Ie.page);const Pe=np(F);Pe>0&&(z.totalPages=Pe),z.nextUrl=Ns(F,ie),wp.set(c,z)}catch(he){ze=he instanceof Error?he.message:"Failed to load thumbnails"}finally{ke=!1,d||De()}}};V(r),Z(),Ae(),z.thumbs.length>0?De():u?.href&&rt(u.href);const Qe=le=>{le.ctrlKey&&(le.preventDefault(),ne(o+(le.deltaY<0?10:-10)))},xt=le=>{if(!(le.ctrlKey||le.metaKey||le.altKey||U0(le.target)))switch(le.key){case"1":le.preventDefault(),V("screen");break;case"2":le.preventDefault(),V("width");break;case"3":le.preventDefault(),V("height");break;case"4":le.preventDefault(),V("original");break;case"t":case"T":le.preventDefault(),q.click();break;case"g":case"G":le.preventDefault(),te.click();break;case"f":case"F":le.preventDefault(),Y.click();break;case"r":case"R":le.preventDefault(),se.click();break}},it=new MutationObserver(()=>{for(const le of["i2","i4","i5","i6","i7"]){const he=document.getElementById(le);he&&!he.hasAttribute("data-ehx-replaced")&&n(he)}Ae()});return it.observe(e,{childList:!0,subtree:!0}),window.addEventListener("wheel",Qe,{passive:!1}),document.addEventListener("keydown",xt),()=>{d=!0,it.disconnect(),window.removeEventListener("wheel",Qe),document.removeEventListener("keydown",xt),g.remove(),re.remove();for(const le of t)le.prev===null?le.el.removeAttribute("data-ehx-replaced"):le.el.setAttribute("data-ehx-replaced",le.prev);document.documentElement.removeAttribute(yp),document.documentElement.removeAttribute(Ys),document.documentElement.style.removeProperty("--ehx-sp-zoom"),document.documentElement.style.removeProperty("--ehx-sp-chrome")}}const G0=new Set(["/","/doujinshi","/manga","/artistcg","/gamecg","/western","/non-h","/imageset","/cosplay","/asianporn","/misc"]),Y0=["/watched","/popular","/torrents.php","/favorites.php","/uconfig.php","/upld/","/mytags"];function X0(e){const t=e.toLowerCase();return!!(G0.has(t)||t.startsWith("/tag/")||t.startsWith("/uploader/"))}function J0(e,t){const n=e.toLowerCase(),r=t.toLowerCase();if(X0(n))return r==="/";for(const o of Y0)if(n===o||n.startsWith(`${o}/`))return r===o||r.startsWith(`${o}/`);return!1}function Z0(){const e=[],t=document.querySelectorAll("#nb a[href]"),n=window.location.hostname,r=window.location.pathname||"/";for(const o of t){let a;try{a=new URL(o.href,window.location.href)}catch{continue}if(a.hostname===n&&J0(r,a.pathname||"/")){e.push({el:o,prevActive:o.getAttribute("data-ehx-nav-active"),prevCurrent:o.getAttribute("aria-current")}),o.setAttribute("data-ehx-nav-active","1"),o.setAttribute("aria-current","page");break}}return()=>{for(const o of e)o.prevActive===null?o.el.removeAttribute("data-ehx-nav-active"):o.el.setAttribute("data-ehx-nav-active",o.prevActive),o.prevCurrent===null?o.el.removeAttribute("aria-current"):o.el.setAttribute("aria-current",o.prevCurrent)}}function Q0(){const e=new Map,t=document.querySelectorAll("#searchbox form > div, #searchbox .nopm, .searchtext p, p.ip, #postnewcomment, .c4, #torrentform p, #lb > div, #m .h .r, #m table.mt td");for(const n of t)for(let r=n.firstChild;r;r=r.nextSibling){if(r.nodeType!==Node.TEXT_NODE)continue;const o=r,a=o.nodeValue;if(a===null||!a.includes("[")&&!a.includes("]")||e.has(o))continue;let s=a;if(/^[\s\[\]]+$/.test(a))s="";else{const i=r.nextSibling instanceof Element?r.nextSibling:null,l=r.previousSibling instanceof Element?r.previousSibling:null;i&&(i.tagName==="A"||i.querySelector("a"))&&(s=s.replace(/\s*\[\s*$/," ")),l&&(l.tagName==="A"||l.querySelector("a"))&&(s=s.replace(/^\s*\]\s*/," "))}s!==a&&(e.set(o,a),o.nodeValue=s)}return()=>{for(const[n,r]of e)n.nodeValue=r;e.clear()}}function ey(e){for(let t=e.length-1;t>=0;t-=1){const n=e[t];if(!n||!n.wrapper.isConnected)continue;const r=n.wrapper.nextSibling;for(const o of n.children)n.parent.insertBefore(o,r??n.anchor);n.wrapper.remove()}}function ty(){const t=Array.from(document.querySelectorAll("#outer form")).find(o=>o.querySelector("h2")!==null)??document.querySelector("#outer > div > form")??document.querySelector("#outer");if(!t)return()=>{};if(t.querySelector(".ehx-uconfig-group"))return()=>{};const n=[],r=Array.from(t.children).filter(o=>o.tagName==="H2");for(const o of r){if(!o.parentNode||o.parentNode!==t)continue;const a=[o];let s=0,i=o.nextSibling;for(;i;){if(i.nodeType===Node.ELEMENT_NODE){const u=i;if(u.tagName==="A"&&u.hasAttribute("name")){a.push(u),i=i.nextSibling;continue}if(u.classList.contains("optouter")){a.push(u),s+=1,i=i.nextSibling;continue}break}if(i.nodeType===Node.TEXT_NODE&&!i.nodeValue?.trim()){i=i.nextSibling;continue}break}if(a.length<=1&&s===0)continue;const l=document.createElement("section");l.className="ehx-uconfig-group";const d=o;t.insertBefore(l,d);for(const u of a)l.appendChild(u);n.push({wrapper:l,parent:t,children:a,anchor:l.nextSibling})}return()=>ey(n)}function ny(){const e=[],t=r=>{e.push({el:r,width:r.style.width,float:r.style.float,padding:r.style.padding,height:r.style.height}),r.style.width="",r.style.float="",r.style.padding="",r.style.height=""},n=document.querySelector(".ido > .nosel");if(n){t(n);const r=n.querySelectorAll(".fp, .fps");for(const o of r){t(o);for(const a of Array.from(o.children))a instanceof HTMLElement&&!a.classList.contains("i")&&t(a)}}return()=>{for(let r=e.length-1;r>=0;r-=1){const o=e[r];o&&(o.el.style.width=o.width,o.el.style.float=o.float,o.el.style.padding=o.padding,o.el.style.height=o.height)}}}function ry(){const e=document.querySelector('#formdiv textarea[name="commenttext_new"], #formdiv textarea');if(!e||!e.parentNode)return()=>{};if(document.querySelector(".ehx-comment-toolbar"))return()=>{};const t=document.createElement("div");t.className="ehx-comment-toolbar";const n=[{label:"B",open:"[b]",close:"[/b]",cls:"ehx-cmt-b",title:"Bold"},{label:"I",open:"[i]",close:"[/i]",cls:"ehx-cmt-i",title:"Italic"},{label:"U",open:"[u]",close:"[/u]",cls:"ehx-cmt-u",title:"Underline"},{label:"S",open:"[s]",close:"[/s]",cls:"ehx-cmt-s",title:"Strikethrough"},{label:"Link",open:"[url=]",close:"[/url]",title:"Link"},{label:"Quote",open:"[quote]",close:"[/quote]",title:"Quote"},{label:"Spoiler",open:"[spoiler]",close:"[/spoiler]",title:"Spoiler"},{label:"Code",open:"[code]",close:"[/code]",title:"Code"}];for(let h=0;h<n.length;h+=1){const g=n[h];if(h===4){const f=document.createElement("span");f.className="ehx-cmt-sep",t.appendChild(f)}const _=document.createElement("button");_.type="button",_.className=g.cls?`ehx-cmt-btn ${g.cls}`:"ehx-cmt-btn",_.textContent=g.label,_.title=g.title,_.addEventListener("click",()=>{const f=e.selectionStart??e.value.length,b=e.selectionEnd??e.value.length,v=e.value.slice(f,b),w=`${g.open}${v}${g.close}`;e.value=e.value.slice(0,f)+w+e.value.slice(b);const k=v.length>0?f+w.length:f+g.open.length;e.focus(),e.setSelectionRange(k,k),e.dispatchEvent(new Event("input",{bubbles:!0}))}),t.appendChild(_)}const r=document.createElement("span");r.className="ehx-cmt-footer-meta";const o=document.createElement("span");o.textContent=`${e.value.length} chars`;const a=document.createElement("span");a.className="ehx-cmt-hint";const s=document.createElement("kbd");s.textContent="Ctrl";const i=document.createTextNode("+"),l=document.createElement("kbd");l.textContent="Enter",a.append(s,i,l),r.append(o,a);const d=e.form?.querySelector("p");d&&d.insertBefore(r,d.firstChild);const u=()=>{o.textContent=`${e.value.length} chars`},c=h=>{(h.ctrlKey||h.metaKey)&&h.key==="Enter"&&(h.preventDefault(),e.form?.requestSubmit?.()??e.form?.submit())};return e.addEventListener("input",u),e.addEventListener("keydown",c),e.parentNode.insertBefore(t,e),()=>{e.removeEventListener("input",u),e.removeEventListener("keydown",c),t.remove(),r.remove()}}const oy="http://exhentai55ld2wyap5juskbm67czulomrouspdacjamjeloj7ugjbsad.onion",kp="ehx:onion-origin";function ay(){const e=document.getElementById("nb"),t=document.querySelector("h1.ih"),n=t?.querySelector('a[href*=".onion"]');let r="",o=null,a=!1;if(n?.href){try{const l=new URL(n.href).origin;sessionStorage.setItem(kp,l)}catch{}t&&(r=t.style.display,o=t.getAttribute("data-ehx-replaced"),t.setAttribute("data-ehx-replaced","1"),t.style.display="none",a=!0)}let s=null;const i=location.hostname.endsWith("exhentai.org");if(e&&i&&!e.querySelector('[data-ehx-tor-btn="1"]')){let l=oy;try{const u=sessionStorage.getItem(kp);u&&u.includes(".onion")&&(l=u)}catch{}s=document.createElement("div"),s.setAttribute("data-ehx-tor-btn","1"),s.setAttribute("data-ehx-nav-ext","1");const d=document.createElement("a");d.href=`${l}${location.pathname}${location.search}`,d.textContent="TOR mirror",d.title="ExHentai Onion / TOR Mirror",d.target="_blank",d.rel="noopener noreferrer",s.appendChild(d),e.appendChild(s)}return()=>{s?.remove(),a&&t&&(o===null?t.removeAttribute("data-ehx-replaced"):t.setAttribute("data-ehx-replaced",o),t.style.display=r)}}function iy(){const e=document.getElementById("nb");if(!e)return()=>{};const t=[],n=[],r=i=>{n.push({el:i,prev:i.getAttribute("data-ehx-nav-ext")}),i.setAttribute("data-ehx-nav-ext","1")},o=Array.from(e.children).filter(i=>i instanceof HTMLElement);for(const i of o){if(i.hasAttribute("data-ehx-nav-sep")){i.remove();continue}const l=i.querySelector("a[href]");if(!l)continue;const d=l.getAttribute("href")??"",u=/(?:^|\/\/)upld\./i.test(d)||d.includes("/upld/"),c=/^https?:/i.test(d)&&(()=>{try{return new URL(d,location.href).hostname!==location.hostname}catch{return!1}})(),h=i.hasAttribute("data-ehx-tor-btn"),g=i.hasAttribute("data-ehx-nav");(u||c||h||g)&&(r(i),u&&i.parentNode===e&&t.push({el:i,parent:e,next:i.nextSibling}))}const a=Array.from(e.children).filter(i=>i instanceof HTMLElement&&i.getAttribute("data-ehx-nav-ext")==="1");if(a.length===0)return()=>{for(const i of n)i.prev===null?i.el.removeAttribute("data-ehx-nav-ext"):i.el.setAttribute("data-ehx-nav-ext",i.prev)};const s=document.createElement("div");s.setAttribute("data-ehx-nav-sep","1"),s.setAttribute("aria-hidden","true"),e.appendChild(s);for(const i of a)e.appendChild(i);return()=>{s.remove();for(let i=t.length-1;i>=0;i-=1){const l=t[i];l&&(l.next&&l.next.parentNode===l.parent?l.parent.insertBefore(l.el,l.next):l.parent.appendChild(l.el))}for(const i of n)i.prev===null?i.el.removeAttribute("data-ehx-nav-ext"):i.el.setAttribute("data-ehx-nav-ext",i.prev)}}const sy='<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="17 8 12 3 7 8"/><line x1="12" y1="3" x2="12" y2="15"/></svg>';function ly(){const e=document.getElementById("fsdiv");if(!e)return()=>{};let t=null,n=null;const r=()=>{t&&(URL.revokeObjectURL(t),t=null)},o=()=>{const s=e.querySelector("form");if(!s||s.hasAttribute("data-ehx-fs-enhanced"))return;const i=s.querySelector('input[type="file"][name="sfile"]'),l=s.querySelector('input[type="submit"]');if(!i||!l)return;s.setAttribute("data-ehx-fs-enhanced","1");const d=[],u=[],c=s.querySelector(".searchadv");for(const A of Array.from(s.children))A instanceof HTMLElement&&A!==c&&(d.push({el:A,prev:A.getAttribute("data-ehx-replaced")}),A.setAttribute("data-ehx-replaced","1"));const h=document.createElement("div");h.className="ehx-fs-dropzone",h.tabIndex=0;const g=document.createElement("div");g.className="ehx-fs-icon",g.innerHTML=sy;const _=document.createElement("div");_.className="ehx-fs-copy";const f=document.createElement("div");f.className="ehx-fs-title",f.textContent="Drop image, paste (Ctrl+V), or click to browse";const b=document.createElement("div");b.className="ehx-fs-sub",b.textContent="Exact & similarity lookup across public galleries",_.appendChild(f),_.appendChild(b),h.appendChild(g),h.appendChild(_),i.parentNode&&(u.push({el:i,parent:i.parentNode,next:i.nextSibling}),i.classList.add("ehx-fs-native-input"),h.appendChild(i));const v=document.createElement("div");v.className="ehx-fs-side",c&&c.parentNode&&(u.push({el:c,parent:c.parentNode,next:c.nextSibling}),v.appendChild(c)),l.parentNode&&(u.push({el:l,parent:l.parentNode,next:l.nextSibling}),v.appendChild(l)),s.appendChild(h),s.appendChild(v);const w=A=>{try{const W=new DataTransfer;W.items.add(A),i.files=W.files}catch{}const O=Math.max(1,Math.round(A.size/1024));if(f.textContent=`${A.name||"clipboard-image"} (${O} KB)`,b.textContent="Ready — click File Search or drop another image to replace",A.type.startsWith("image/")){r(),t=URL.createObjectURL(A);const W=document.createElement("img");W.src=t,W.alt="",g.textContent="",g.appendChild(W)}},k=()=>{const A=i.files?.[0];A&&w(A)},x=A=>{(A.key==="Enter"||A.key===" ")&&(A.preventDefault(),i.click())},S=A=>{A.preventDefault(),h.setAttribute("data-drag","1")},P=A=>{A.preventDefault(),h.setAttribute("data-drag","1")},C=A=>{A.target===h&&h.removeAttribute("data-drag")},$=A=>{A.preventDefault(),h.removeAttribute("data-drag");const O=A.dataTransfer?.files?.[0];O&&w(O)},I=A=>{if(e.offsetParent===null)return;const O=A.clipboardData?.items;if(O){for(const W of Array.from(O))if(W.type.startsWith("image/")){const G=W.getAsFile();if(G){A.preventDefault(),w(G);break}}}};h.addEventListener("keydown",x),h.addEventListener("dragenter",S),h.addEventListener("dragover",P),h.addEventListener("dragleave",C),h.addEventListener("drop",$),i.addEventListener("change",k),document.addEventListener("paste",I),n=()=>{r(),h.removeEventListener("keydown",x),h.removeEventListener("dragenter",S),h.removeEventListener("dragover",P),h.removeEventListener("dragleave",C),h.removeEventListener("drop",$),i.removeEventListener("change",k),document.removeEventListener("paste",I),i.classList.remove("ehx-fs-native-input");for(let A=u.length-1;A>=0;A-=1){const O=u[A];O&&(O.next&&O.next.parentNode===O.parent?O.parent.insertBefore(O.el,O.next):O.parent.appendChild(O.el))}for(const A of d)A.prev===null?A.el.removeAttribute("data-ehx-replaced"):A.el.setAttribute("data-ehx-replaced",A.prev);h.remove(),v.remove(),s.removeAttribute("data-ehx-fs-enhanced")}};o();const a=new MutationObserver(()=>o());return a.observe(e,{childList:!0,subtree:!0}),()=>{a.disconnect(),n?.(),n=null}}function Pp(e){const t=[];return t.push(Z0()),t.push(Q0()),t.push(ay()),t.push(iy()),e==="galleryList"&&t.push(ly()),e==="uconfig"&&t.push(ty()),e==="galleryDetail"&&t.push(ry()),e==="favorites"&&t.push(ny()),e==="reader"&&t.push(V0()),()=>{for(let n=t.length-1;n>=0;n-=1)t[n]?.()}}const Xs="data-ehx-select-bound",Sp="data-ehx-select-menu",cy='<svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m6 9 6 6 6-6"/></svg>',dy='<svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5"/></svg>',Js={m:{hint:"Compact table rows",svg:'<svg viewBox="0 0 32 22" width="32" height="22" fill="currentColor" aria-hidden="true"><rect x="2" y="3" width="28" height="2" rx="1"/><rect x="2" y="7.5" width="28" height="2" rx="1" opacity=".75"/><rect x="2" y="12" width="28" height="2" rx="1" opacity=".75"/><rect x="2" y="16.5" width="28" height="2" rx="1" opacity=".75"/></svg>'},p:{hint:"Rows with key tags",svg:'<svg viewBox="0 0 32 22" width="32" height="22" fill="currentColor" aria-hidden="true"><rect x="2" y="3" width="18" height="2.5" rx="1"/><rect x="22" y="3" width="4" height="2.5" rx="1" opacity=".6"/><rect x="27" y="3" width="3" height="2.5" rx="1" opacity=".6"/><rect x="2" y="9.5" width="16" height="2.5" rx="1"/><rect x="20" y="9.5" width="5" height="2.5" rx="1" opacity=".6"/><rect x="26" y="9.5" width="4" height="2.5" rx="1" opacity=".6"/><rect x="2" y="16" width="19" height="2.5" rx="1"/><rect x="23" y="16" width="4" height="2.5" rx="1" opacity=".6"/><rect x="28" y="16" width="2" height="2.5" rx="1" opacity=".6"/></svg>'},l:{hint:"Category, title & tags",svg:'<svg viewBox="0 0 32 22" width="32" height="22" fill="currentColor" aria-hidden="true"><rect x="2" y="2.5" width="5" height="4" rx="1"/><rect x="8.5" y="2.5" width="14" height="2" rx="1"/><rect x="8.5" y="5.2" width="8" height="1.3" rx="0.6" opacity=".6"/><rect x="2" y="9" width="5" height="4" rx="1"/><rect x="8.5" y="9" width="16" height="2" rx="1"/><rect x="8.5" y="11.7" width="10" height="1.3" rx="0.6" opacity=".6"/><rect x="2" y="15.5" width="5" height="4" rx="1"/><rect x="8.5" y="15.5" width="12" height="2" rx="1"/><rect x="8.5" y="18.2" width="9" height="1.3" rx="0.6" opacity=".6"/></svg>'},e:{hint:"Large cover + all tags",svg:'<svg viewBox="0 0 32 22" width="32" height="22" fill="currentColor" aria-hidden="true"><rect x="2" y="2" width="7" height="8" rx="1"/><rect x="11" y="2.5" width="19" height="2" rx="1"/><rect x="11" y="5.6" width="12" height="1.5" rx="0.7" opacity=".65"/><rect x="11" y="8.2" width="15" height="1.5" rx="0.7" opacity=".5"/><rect x="2" y="12" width="7" height="8" rx="1"/><rect x="11" y="12.5" width="17" height="2" rx="1"/><rect x="11" y="15.6" width="14" height="1.5" rx="0.7" opacity=".65"/><rect x="11" y="18.2" width="10" height="1.5" rx="0.7" opacity=".5"/></svg>'},t:{hint:"Thumbnail card grid",svg:'<svg viewBox="0 0 32 22" width="32" height="22" fill="currentColor" aria-hidden="true"><rect x="2" y="2" width="8" height="8" rx="1"/><rect x="12" y="2" width="8" height="8" rx="1"/><rect x="22" y="2" width="8" height="8" rx="1"/><rect x="2" y="12" width="8" height="8" rx="1"/><rect x="12" y="12" width="8" height="8" rx="1"/><rect x="22" y="12" width="8" height="8" rx="1"/></svg>'}};function Zs(e){if(!e)return null;const t=e.value.trim().toLowerCase();if(t==="m"||t==="p"||t==="l"||t==="e"||t==="t")return t;const n=(e.textContent??"").trim().toLowerCase();return n==="minimal"?"m":n==="minimal+"?"p":n==="compact"?"l":n==="extended"?"e":n==="thumbnail"?"t":null}function uy(e){if((e.getAttribute("onchange")??"").includes("inline_set=dm_"))return!0;if(e.options.length<4||e.options.length>6)return!1;let n=0;for(const r of Array.from(e.options))Zs(r)&&(n+=1);return n>=4}function py(e){const t=e.options[e.selectedIndex];return t?t.textContent?.trim()||t.label||t.value:""}function Cp(){const e=new Map;let t=null,n=null,r=null,o=-1;const a=()=>{t&&(t.remove(),t=null),r&&r.setAttribute("aria-expanded","false"),n=null,r=null,o=-1},s=f=>{if(f.labelSpan.textContent=py(f.select),f.trigger.disabled=f.select.disabled,f.previewSpan&&f.isDisplayMode){const b=Zs(f.select.options[f.select.selectedIndex]);f.previewSpan.innerHTML=b?Js[b].svg:"",f.previewSpan.style.display=b?"inline-flex":"none"}},i=(f,b)=>{const v=b.getBoundingClientRect(),w=window.innerWidth,k=window.innerHeight,x=8,S=4,P=Math.max(v.width,160);f.style.minWidth=`${Math.round(P)}px`,f.style.maxWidth=`${Math.min(360,w-x*2)}px`;const C=Math.min(Math.max(f.offsetWidth,P),w-x*2),$=Math.max(x,Math.min(v.left,w-C-x));f.style.left=`${Math.round($)}px`;const I=Math.max(0,k-v.bottom-S-x),A=Math.max(0,v.top-S-x);I<180&&A>I?(f.style.maxHeight=`${Math.min(320,Math.max(80,A))}px`,f.style.top="",f.style.bottom=`${Math.round(k-v.top+S)}px`):(f.style.maxHeight=`${Math.min(320,Math.max(80,I))}px`,f.style.bottom="",f.style.top=`${Math.round(v.bottom+S)}px`)},l=f=>{Array.from(f.querySelectorAll(".ehx-select-option:not(:disabled)")).forEach((v,w)=>{const k=w===o;v.dataset.active=k?"1":"0",k&&v.scrollIntoView({block:"nearest"})})},d=f=>{if(f.select.disabled)return;if(n===f.select){a();return}a();const b=document.createElement("div");b.className="ehx-select-menu",b.setAttribute(Sp,"1"),b.setAttribute("role","listbox");const v=(x,S)=>{const P=document.createElement("button");P.type="button",P.className="ehx-select-option",P.setAttribute("role","option"),P.disabled=x.disabled;const C=S===f.select.selectedIndex;P.dataset.selected=C?"1":"0",P.setAttribute("aria-selected",String(C));const $=f.isDisplayMode?Zs(x):null;if($){const I=document.createElement("span");I.className="ehx-select-preview",I.innerHTML=Js[$].svg,P.appendChild(I);const A=document.createElement("span");A.className="ehx-select-opt-main";const O=document.createElement("span");O.textContent=x.textContent?.trim()||x.label||x.value;const W=document.createElement("span");W.className="ehx-select-opt-hint",W.textContent=Js[$].hint,A.appendChild(O),A.appendChild(W),P.appendChild(A)}else{const I=document.createElement("span");I.textContent=x.textContent?.trim()||x.label||x.value,P.appendChild(I)}if(C){const I=document.createElement("span");I.className="ehx-select-check",I.innerHTML=dy,P.appendChild(I)}P.addEventListener("click",I=>{if(I.preventDefault(),I.stopPropagation(),x.disabled)return;const A=f.select.selectedIndex!==S;f.select.selectedIndex=S,s(f);const O=f.trigger;a(),O.focus(),A&&f.select.dispatchEvent(new Event("change",{bubbles:!0}))}),b.appendChild(P)};let w=0;for(const x of Array.from(f.select.children))if(x instanceof HTMLOptGroupElement){const S=document.createElement("div");S.className="ehx-select-group",S.textContent=x.label,b.appendChild(S);for(const P of Array.from(x.children))P instanceof HTMLOptionElement&&v(P,w++)}else x instanceof HTMLOptionElement&&v(x,w++);document.body.appendChild(b),t=b,n=f.select,r=f.trigger,f.trigger.setAttribute("aria-expanded","true"),i(b,f.trigger),o=Array.from(b.querySelectorAll(".ehx-select-option:not(:disabled)")).findIndex(x=>x.dataset.selected==="1"),l(b)},u=f=>{if(e.has(f)||f.hasAttribute(Xs)||f.closest("#ehx-root")||f.multiple||f.size>1||!f.parentNode)return;const b=uy(f),v=document.createElement("button");v.type="button",v.className="ehx-select-trigger",v.setAttribute("aria-haspopup","listbox"),v.setAttribute("aria-expanded","false");let w=null;b&&(w=document.createElement("span"),w.className="ehx-select-preview ehx-select-preview--sm",v.appendChild(w));const k=document.createElement("span");k.className="ehx-select-label";const x=document.createElement("span");x.className="ehx-select-chevron",x.innerHTML=cy,v.appendChild(k),v.appendChild(x);const S=f.style.display,P={select:f,trigger:v,labelSpan:k,previewSpan:w,prevDisplay:S,isDisplayMode:b};s(P),f.setAttribute(Xs,"1"),f.style.display="none",f.insertAdjacentElement("afterend",v),v.addEventListener("click",C=>{C.preventDefault(),C.stopPropagation(),d(P)}),v.addEventListener("keydown",C=>{if((C.key==="Enter"||C.key===" "||C.key==="ArrowDown"||C.key==="ArrowUp")&&n!==f){C.preventDefault(),d(P);return}if(n!==f||!t)return;const $=Array.from(t.querySelectorAll(".ehx-select-option:not(:disabled)"));C.key==="Escape"?(C.preventDefault(),a(),v.focus()):C.key==="ArrowDown"?(C.preventDefault(),o=(o+1)%$.length,l(t)):C.key==="ArrowUp"?(C.preventDefault(),o=o<=0?$.length-1:o-1,l(t)):C.key==="Enter"&&o>=0&&(C.preventDefault(),$[o]?.click())}),f.addEventListener("change",()=>s(P)),e.set(f,P)},c=(f=document)=>{const b=f.querySelectorAll("select");for(const v of Array.from(b))u(v)},h=f=>{if(!t)return;const b=f.target;b&&(t.contains(b)||r?.contains(b)||a())},g=f=>{t&&(f.type==="scroll"&&f.target instanceof Node&&t.contains(f.target)||a())},_=new MutationObserver(f=>{for(const b of f)for(const v of Array.from(b.addedNodes))v instanceof Element&&(v.closest("#ehx-root")||v.hasAttribute(Sp)||(v instanceof HTMLSelectElement?u(v):v.querySelector?.("select")&&c(v)))});return c(),document.addEventListener("mousedown",h,!0),window.addEventListener("resize",g,{passive:!0}),window.addEventListener("scroll",g,{passive:!0,capture:!0}),document.body&&_.observe(document.body,{childList:!0,subtree:!0}),()=>{_.disconnect(),a(),document.removeEventListener("mousedown",h,!0),window.removeEventListener("resize",g),window.removeEventListener("scroll",g,!0);for(const f of e.values())f.trigger.remove(),f.select.style.display=f.prevDisplay,f.select.removeAttribute(Xs);e.clear()}}const Ra="data-ehx-tag-copy",hy=".gt, .gtl, .gtw, .ehx-hero-tag",Ep=".gt, .gtl, .gtw";function Qs(e){const t=e.getAttribute("title")?.trim()??"";if(t){const i=t.indexOf(":");if(i>0){const l=t.slice(0,i).trim().toLowerCase(),d=t.slice(i+1).trim();if(d)return{ns:l,name:d,raw:`${l}:${d}`}}return{ns:"",name:t,raw:t}}const n=e.getAttribute("id")?.trim()??"";if(n.startsWith("td_")||n.startsWith("ta_")){const i=n.slice(3).replace(/_/g," "),l=i.indexOf(":");if(l>0){const d=i.slice(0,l).trim().toLowerCase(),u=i.slice(l+1).trim();if(u)return{ns:d,name:u,raw:`${d}:${u}`}}if(i)return{ns:"",name:i,raw:i}}const o=(e.getAttribute("href")??"").match(/\/tag\/([^?#]+)/i);if(o?.[1]){let i=o[1];try{i=decodeURIComponent(i.replace(/\+/g," "))}catch{i=i.replace(/\+/g," ")}const l=i.indexOf(":");if(l>0){const d=i.slice(0,l).trim().toLowerCase(),u=i.slice(l+1).trim();if(u)return{ns:d,name:u,raw:`${d}:${u}`}}if(i.trim())return{ns:"",name:i.trim(),raw:i.trim()}}const a=e.getAttribute("data-ehx-ns")?.trim().toLowerCase()??"",s=(e.textContent??"").replace(/[✓]/g,"").trim();return s?{ns:a,name:s,raw:a?`${a}:${s}`:s}:null}function el(e){const t=e.name.trim(),n=e.ns.trim(),o=/\s/.test(t)?`"${t}$"`:`${t}$`;return n?`${n}:${o}`:o}function fy(e,t){const n=e.ns?`${e.ns}:${e.name}`:e.name,r=encodeURIComponent(n).replace(/%20/g,"+").replace(/%3A/gi,":");return`${t.replace(/\/+$/,"")}/tag/${r}`}function Tp(e,t){const n=()=>{if(we({title:`${p("tag.copied")}: ${e}`,variant:"success",duration:1600}),t){const r=t.textContent;t.textContent="✓",t.classList.add("ehx-tag-copy-btn--ok"),setTimeout(()=>{t.isConnected&&(t.textContent=r,t.classList.remove("ehx-tag-copy-btn--ok"))},900)}};if(Nt(e)){n();return}navigator.clipboard?.writeText&&navigator.clipboard.writeText(e).then(n,()=>{})}function gy(e){const t=e==="galleryList"||e==="favorites",n=e==="galleryDetail";if(!t&&!n)return{apply:()=>{},cleanup:()=>{}};const r=[],o=()=>{const i=t?Ep:".ehx-hero-tag",l=Array.from(document.querySelectorAll(i));for(const d of l){if(d.querySelector(`[${Ra}="1"]`)||d.parentElement?.querySelector(`[${Ra}="1"]`)&&n)continue;const u=Qs(d);if(!u)continue;const c=el(u),h=document.createElement("button");h.type="button",h.className="ehx-tag-copy-btn",h.setAttribute(Ra,"1"),h.title=`${p("tag.copy")}: ${c}`,h.setAttribute("aria-label",`${p("tag.copy")}: ${c}`),h.textContent="⧉",h.addEventListener("click",g=>{g.preventDefault(),g.stopPropagation(),g.stopImmediatePropagation(),Tp(c,h)}),d.appendChild(h),r.push(h)}},a=i=>{if(!t||i.button!==0||i.altKey||i.shiftKey)return;const l=i.target;if(!l||l.closest(`[${Ra}="1"]`))return;const d=l.closest(Ep);if(!d)return;const u=Qs(d);if(!u)return;const c=fy(u,location.origin);if(i.preventDefault(),i.stopImmediatePropagation(),i.ctrlKey||i.metaKey){window.open(c,"_blank","noopener,noreferrer");return}if(Sr(c)){lo(c,{pushState:!0});return}location.href=c},s=i=>{const d=i.target?.closest(hy);if(!d)return;const u=Qs(d);u&&(i.preventDefault(),i.stopPropagation(),Tp(el(u)))};return t&&document.addEventListener("click",a,!0),document.addEventListener("contextmenu",s,!0),o(),{apply:o,cleanup:()=>{t&&document.removeEventListener("click",a,!0),document.removeEventListener("contextmenu",s,!0);for(const i of r)i.remove();r.length=0}}}const my=/(?:^|[^a-f0-9])([a-f0-9]{40})(?:[^a-f0-9]|$)/i,Lp=/https?:\/\/[^\s<>"'`]+/gi;function Da(e){if(!e)return null;const n=e.match(my)?.[1];return n?`magnet:?xt=urn:btih:${n.toLowerCase()}`:null}function $p(e,t){if(!Number.isFinite(e)||!Number.isFinite(t)||t<=0||e<0)return null;const n=Math.round(e/t*1e3)/1e3;let r;return n>=10?r="masterwork":n>=5?r="excellent":n>=2.5?r="good":n>=1?r="average":r="low",{ratio:n,tier:r}}function Mp(e){return e?e.split(",").map(t=>t.trim().toLowerCase()).filter(Boolean):[]}function xy(e,t,n,r){const o=Mp(n);if(o.length>0){const s=e.trim().toLowerCase();if(s&&o.includes(s))return!0}const a=Mp(r);if(a.length>0){const s=t.toLowerCase();if(a.some(i=>s.includes(i)))return!0}return!1}function _y(e){let t=e,n="";for(;t.length>0;){const r=t[t.length-1];if(r==="."||r===","||r===";"||r===":"||r==="!"||r==="?"){n=r+n,t=t.slice(0,-1);continue}if(r===")"){const o=(t.match(/\(/g)??[]).length;if((t.match(/\)/g)??[]).length>o){n=r+n,t=t.slice(0,-1);continue}}break}return{clean:t,trailing:n}}function by(e){if(!e)return[];const t=[];let n=0;Lp.lastIndex=0;let r;for(;(r=Lp.exec(e))!==null;){const o=r[0],a=r.index;a>n&&t.push({type:"text",value:e.slice(n,a)});const{clean:s,trailing:i}=_y(o);s.length>0&&/^https?:\/\/.+/.test(s)?(t.push({type:"url",value:s}),i&&t.push({type:"text",value:i})):t.push({type:"text",value:o}),n=a+o.length}return n<e.length&&t.push({type:"text",value:e.slice(n)}),t}function vy(e,t){const n=t==="exhentai"?"exhentai.org":"e-hentai.org";try{const r=new URL(e);return r.protocol="https:",r.host=n,r.toString()}catch{return`https://${n}/`}}const Po="gallery.enhancer",Ap="settings",Np={quickFavorite:!0,betterPopups:!0,copyMagnet:!0,quickSingleTorrent:!1,torrentTableActions:!0,japaneseTabTitle:!0,thumbHoverPreview:!1,hoverPreviewDelayMs:600,commentUrlLinks:!0,commentHideUsers:"",commentHideKeywords:"",alternativeRating:!0,jumpButtons:!0,openInNewTab:!1,improvedNavBar:!0,collectDawnReward:!0,keyboardNav:!0,mpvEnhancer:!0,galleryTagSearch:!0};function Ip(e){return typeof e!="number"||!Number.isFinite(e)?Np.hoverPreviewDelayMs:Math.max(0,Math.min(5e3,Math.round(e)))}function Ke(e,t){return typeof e=="boolean"?e:t}function Oa(e,t){return typeof e=="string"?e:t}function Ba(){const e=Kt(Po,Ap,{}),t=Np;return{quickFavorite:Ke(e?.quickFavorite,t.quickFavorite),betterPopups:Ke(e?.betterPopups,t.betterPopups),copyMagnet:Ke(e?.copyMagnet,t.copyMagnet),quickSingleTorrent:Ke(e?.quickSingleTorrent,t.quickSingleTorrent),torrentTableActions:Ke(e?.torrentTableActions,t.torrentTableActions),japaneseTabTitle:Ke(e?.japaneseTabTitle,t.japaneseTabTitle),thumbHoverPreview:Ke(e?.thumbHoverPreview,t.thumbHoverPreview),hoverPreviewDelayMs:Ip(e?.hoverPreviewDelayMs),commentUrlLinks:Ke(e?.commentUrlLinks,t.commentUrlLinks),commentHideUsers:Oa(e?.commentHideUsers,t.commentHideUsers),commentHideKeywords:Oa(e?.commentHideKeywords,t.commentHideKeywords),alternativeRating:Ke(e?.alternativeRating,t.alternativeRating),jumpButtons:Ke(e?.jumpButtons,t.jumpButtons),openInNewTab:Ke(e?.openInNewTab,t.openInNewTab),improvedNavBar:Ke(e?.improvedNavBar,t.improvedNavBar),collectDawnReward:Ke(e?.collectDawnReward,t.collectDawnReward),keyboardNav:Ke(e?.keyboardNav,t.keyboardNav),mpvEnhancer:Ke(e?.mpvEnhancer,t.mpvEnhancer),galleryTagSearch:Ke(e?.galleryTagSearch,t.galleryTagSearch)}}function So(e){const t=Ba(),n={quickFavorite:Ke(e.quickFavorite,t.quickFavorite),betterPopups:Ke(e.betterPopups,t.betterPopups),copyMagnet:Ke(e.copyMagnet,t.copyMagnet),quickSingleTorrent:Ke(e.quickSingleTorrent,t.quickSingleTorrent),torrentTableActions:Ke(e.torrentTableActions,t.torrentTableActions),japaneseTabTitle:Ke(e.japaneseTabTitle,t.japaneseTabTitle),thumbHoverPreview:Ke(e.thumbHoverPreview,t.thumbHoverPreview),hoverPreviewDelayMs:e.hoverPreviewDelayMs!==void 0?Ip(e.hoverPreviewDelayMs):t.hoverPreviewDelayMs,commentUrlLinks:Ke(e.commentUrlLinks,t.commentUrlLinks),commentHideUsers:Oa(e.commentHideUsers,t.commentHideUsers),commentHideKeywords:Oa(e.commentHideKeywords,t.commentHideKeywords),alternativeRating:Ke(e.alternativeRating,t.alternativeRating),jumpButtons:Ke(e.jumpButtons,t.jumpButtons),openInNewTab:Ke(e.openInNewTab,t.openInNewTab),improvedNavBar:Ke(e.improvedNavBar,t.improvedNavBar),collectDawnReward:Ke(e.collectDawnReward,t.collectDawnReward),keyboardNav:Ke(e.keyboardNav,t.keyboardNav),mpvEnhancer:Ke(e.mpvEnhancer,t.mpvEnhancer),galleryTagSearch:Ke(e.galleryTagSearch,t.galleryTagSearch)};return Tt(Po,Ap,n),n}const zp="data-ehx-replaced";function Rp(e){if(!e)return Number.NaN;const t=e.replace(/[^\d]/g,"");return t?Number.parseInt(t,10):Number.NaN}function yy(e){switch(e){case"masterwork":return p("enh.tierMasterwork");case"excellent":return p("enh.tierExcellent");case"good":return p("enh.tierGood");case"average":return p("enh.tierAverage");case"low":return p("enh.tierLow")}}function wy(){const e=document.querySelector("#gd1 > div");return e?(e.style.backgroundImage||e.style.background||"").match(/url\(["']?([^"')]+)["']?\)/)?.[1]??null:null}function ky(e){const t=e.trim(),n=t.match(/\d+(?:\.\d+)?/);return n?n[0]:t}function Py(e){const t=e?.querySelector("#fav > div.i, #fav .i");if(!t||t.style.visibility==="hidden"||t.style.display==="none")return null;const r=(t.style.backgroundPosition||"").match(/-?\d+(?:\.\d+)?px\s+(-?\d+(?:\.\d+)?)px/);if(!r?.[1])return null;const o=Number.parseFloat(r[1]);if(!Number.isFinite(o))return null;const a=Math.round((-o-2)/19);return a<0||a>=ma.length?null:ma[a]??null}function Sy(e,t,n){const r=document.createElement("section");r.className="ehx-hero";const o=document.createElement("div");o.className="ehx-hero-cover";const a=wy(),s=document.getElementById("gn")?.textContent?.trim()??"";if(a){const T=document.createElement("img");T.className="ehx-hero-cover-img",T.src=a,T.alt=s;let H=null;T.addEventListener("click",()=>{H||(H=sd({items:[{src:a,alt:s}],controls:["zoom","rotate","fullscreen"],closeOnBackdrop:!0})),H.open(0,{from:T})}),n.push(()=>{H?.isOpen()&&H.close(),H=null}),o.appendChild(T)}r.appendChild(o);const i=document.createElement("div");i.className="ehx-hero-main";const l=document.createElement("div");l.className="ehx-hero-head";const d=document.createElement("h1");d.className="ehx-hero-title",d.textContent=document.getElementById("gn")?.textContent?.trim()??"",l.appendChild(d);const u=document.getElementById("gj")?.textContent?.trim()??"";if(u){const T=document.createElement("p");T.className="ehx-hero-jp",T.textContent=u,l.appendChild(T)}const c=document.createElement("div");c.className="ehx-hero-head-meta";const h=document.querySelector("#gdc .cs, #gdc .cn, #gdc > div");h&&c.appendChild(h.cloneNode(!0));const g=document.querySelector("#gdn a");if(g){const T=document.createElement("span");T.className="ehx-hero-uploader";const H=document.createElement("span");H.className="ehx-hero-uploader-k",H.textContent="by",T.appendChild(H),T.appendChild(g.cloneNode(!0)),c.appendChild(T)}else{const T=document.getElementById("gdn")?.textContent?.trim()??"";if(T){const H=document.createElement("span");H.className="ehx-hero-uploader";const oe=document.createElement("span");oe.className="ehx-hero-uploader-k",oe.textContent="by";const y=document.createElement("span");y.textContent=T,H.appendChild(oe),H.appendChild(y),c.appendChild(H)}}c.childNodes.length>0&&l.appendChild(c),i.appendChild(l);const _=document.createElement("div");_.className="ehx-hero-actions";const f=document.getElementById("gdf"),b=document.getElementById("favoritelink");if(b){const T=document.createElement("button");T.type="button",T.className="ehx-hero-btn ehx-hero-btn--fav";const H=document.createElement("span");H.className="ehx-hero-fav-dot",H.style.display="none";const oe=document.createElement("span");oe.className="ehx-hero-fav-label",T.appendChild(H),T.appendChild(oe);const y=()=>{oe.textContent=b.textContent?.trim()??"";const z=Py(f);z?(H.style.display="inline-block",H.style.backgroundColor=z):H.style.display="none"};y(),T.addEventListener("click",()=>{b.click()});const q=new MutationObserver(y);q.observe(f??b,{childList:!0,characterData:!0,attributes:!0,subtree:!0}),t.push(q),_.appendChild(T)}const v=document.getElementById("rating_label"),w=document.getElementById("rating_count"),k=Array.from(document.querySelectorAll('map[name="rating"] area'));if(v||w){const T=document.createElement("div");T.className="ehx-hero-rating";let H=0;const oe=N=>{const Y=N.match(/(\d+(?:\.\d+)?)/),te=Y?.[1]?Number.parseFloat(Y[1]):0;return Number.isFinite(te)?Math.max(0,Math.min(5,te)):0};let y=null;const q=[],z=N=>{for(let Y=0;Y<q.length;Y+=1){const te=q[Y];if(!te)continue;const re=Math.max(0,Math.min(1,N-Y));te.style.setProperty("--ehx-star-pct",`${Math.round(re*100)}%`)}};if(k.length>=10){y=document.createElement("div"),y.className="ehx-hero-stars",y.setAttribute("role","group"),y.setAttribute("aria-label","Rate gallery");for(let N=0;N<5;N+=1){const Y=document.createElement("span");Y.className="ehx-hero-star",Y.textContent="★";const te=document.createElement("button");te.type="button",te.className="ehx-hero-star-half ehx-hero-star-half--l";const re=N*2+1;te.ariaLabel=`${(re/2).toFixed(1)} stars`,te.addEventListener("mouseenter",()=>z(re/2)),te.addEventListener("click",()=>{k[re-1]?.click()});const ue=document.createElement("button");ue.type="button",ue.className="ehx-hero-star-half ehx-hero-star-half--r";const Ae=N*2+2;ue.ariaLabel=`${(Ae/2).toFixed(1)} stars`,ue.addEventListener("mouseenter",()=>z(Ae/2)),ue.addEventListener("click",()=>{k[Ae-1]?.click()}),Y.appendChild(te),Y.appendChild(ue),y.appendChild(Y),q.push(Y)}y.addEventListener("mouseleave",()=>z(H)),T.appendChild(y)}const R=document.createElement("span");R.className="ehx-hero-rating-val",T.appendChild(R);const Q=document.createElement("span");Q.className="ehx-hero-rating-count",T.appendChild(Q);const se=()=>{const N=v?.textContent?.trim()??"";if(N){const te=ky(N);R.textContent=te;const re=oe(te);(re>0||/not yet rated/i.test(N))&&(H=re,z(H))}const Y=w?.textContent?.trim()??"";Q.textContent=Y?`(${Y})`:""};se();const L=new MutationObserver(se);if(v&&L.observe(v,{childList:!0,characterData:!0,subtree:!0}),w&&L.observe(w,{childList:!0,characterData:!0,subtree:!0}),t.push(L),Ba().alternativeRating){const N=Rp(document.getElementById("favcount")?.textContent),Y=Rp(w?.textContent),te=$p(N,Y);if(te){const re=te.ratio.toFixed(te.ratio>=10?1:2),ue=document.createElement("span");ue.className=`ehx-hero-rating-badge ehx-hero-rating-badge--${te.tier}`,ue.textContent=`${yy(te.tier)} · ${re}x`,ue.title=`Favs / Ratings = ${N} / ${Y} (${re})`,T.appendChild(ue)}}_.appendChild(T)}const x=document.querySelectorAll("#gd5 p.g2 a, #gd5 p.g3 a");if(x.length>0){const T=document.createElement("div");T.className="ehx-hero-action-links";const H=document.createElement("div");H.className="ehx-hero-mod-links";for(const oe of x){const y=oe.textContent?.trim()??"";if(!y)continue;const q=/archive/i.test(y),z=/torrent/i.test(y),R=/report/i.test(y),Q=/expunge/i.test(y),se=/rename/i.test(y),L=q?"Archive":z?y.replace(/Torrent Download/i,"Torrents").trim():R?"Report":Q?"Expunge":se?"Rename":y,N=document.createElement("button");N.type="button";const Y=q||z;q?N.className="ehx-hero-btn ehx-hero-btn--archive":z?N.className=/\(0\)/.test(y)?"ehx-hero-btn ehx-hero-btn--torrent ehx-hero-btn--muted":"ehx-hero-btn ehx-hero-btn--torrent":R||Q?N.className="ehx-hero-btn ehx-hero-btn--ghost ehx-hero-btn--danger":N.className="ehx-hero-btn ehx-hero-btn--ghost",N.textContent=L,N.title=y,N.addEventListener("click",()=>{oe.click()}),Y?T.appendChild(N):H.appendChild(N)}T.childNodes.length>0&&_.appendChild(T),H.childNodes.length>0&&_.appendChild(H)}_.childNodes.length>0&&i.appendChild(_);const S=document.querySelectorAll("#gdd tr");if(S.length>0){const T=document.createElement("div");T.className="ehx-hero-meta";for(const H of S){const oe=H.querySelector("td.gdt1"),y=H.querySelector("td.gdt2");if(!oe||!y)continue;const q=(oe.textContent??"").trim().replace(/:+$/,"");if(!q||q.toLowerCase()==="visible")continue;const z=y.querySelector("a"),R=(y.textContent??"").trim();if(!z&&!R)continue;const Q=document.createElement("span");Q.className="ehx-hero-chip";const se=document.createElement("span");se.className="ehx-hero-chip-k",se.textContent=q;const L=document.createElement("span");L.className="ehx-hero-chip-v",z?L.appendChild(z.cloneNode(!0)):L.textContent=R,Q.appendChild(se),Q.appendChild(L),T.appendChild(Q)}T.childNodes.length>0&&i.appendChild(T)}for(const T of["gd6","gd7"]){const H=document.getElementById(T),oe=H?.textContent?.trim()??"";if(!H||!oe)continue;const y=document.createElement("div");y.className="ehx-hero-notice";for(const q of Array.from(H.childNodes))y.appendChild(q.cloneNode(!0));i.appendChild(y)}const P=document.getElementById("taglist"),C=document.createElement("div");C.className="ehx-hero-tags";let $=null,I=null;const A=()=>{$?.remove(),$=null,I&&I.style.color!==""&&I.click(),I=null},O=T=>{if(!$)return;const H=T.target;H&&($.contains(H)||H instanceof Element&&H.closest(".ehx-hero-tag"))||A()},W=T=>{T.key==="Escape"&&$&&A()};document.addEventListener("click",O),document.addEventListener("keydown",W),n.push(()=>{A(),document.removeEventListener("click",O),document.removeEventListener("keydown",W)});const G=(T,H)=>{if(I===H&&$){A();return}A(),I=H,H.style.color===""&&H.click();const oe=document.createElement("div");oe.className="ehx-tag-popover";const y=document.createElement("a");y.className="ehx-tag-pop-btn",y.href=H.href,y.textContent="Search",y.addEventListener("click",()=>{A()}),oe.appendChild(y);const q=(L,N,Y)=>{const te=document.createElement("button");te.type="button",te.className=Y?`ehx-tag-pop-btn ${Y}`:"ehx-tag-pop-btn",te.textContent=N,te.addEventListener("click",()=>{H.style.color===""&&H.click();const re=document.querySelector(`#tagmenu_act ${L}`);re&&re.click(),A()}),oe.appendChild(te)};q('a[onclick*="tag_vote_up"]',"+1","ehx-tag-pop-btn--up"),q('a[onclick*="tag_vote_down"]',"-1","ehx-tag-pop-btn--dn"),q('a[onclick*="tag_define"]',"Define");const z=document.createElement("button");z.type="button",z.className="ehx-tag-pop-btn",z.textContent=p("tag.copy"),z.addEventListener("click",()=>{const L=T.getAttribute("data-ehx-ns")??"",N=(T.textContent??"").replace(/[⧉✓]/g,"").trim(),Y=el({ns:L,name:N});(Nt(Y)||navigator.clipboard?.writeText)&&(Nt(Y)||navigator.clipboard.writeText(Y).catch(()=>{}),we({title:`${p("tag.copied")}: ${Y}`,variant:"success",duration:1500})),A()}),oe.appendChild(z);const R=document.createElement("button");R.type="button",R.className="ehx-tag-pop-btn",R.textContent="×",R.ariaLabel="Close",R.addEventListener("click",A),oe.appendChild(R),T.parentElement?.appendChild(oe);const Q=Math.max(0,T.offsetLeft),se=T.offsetTop+T.offsetHeight+4;oe.style.left=`${Q}px`,oe.style.top=`${se}px`,$=oe},de=()=>{A(),C.textContent="";const T=document.querySelectorAll("#taglist tr");for(const H of T){const y=(H.querySelector("td.tc")?.textContent??"").trim().replace(/:+$/,""),q=H.querySelectorAll("td:not(.tc) a");if(q.length===0)continue;const z=document.createElement("div");z.className="ehx-hero-tagrow";const R=document.createElement("span");R.className="ehx-hero-tagns",R.textContent=y,z.appendChild(R);const Q=document.createElement("div");Q.className="ehx-hero-taglist";for(const se of q){const L=document.createElement("a");L.className="ehx-hero-tag",se.classList.contains("tup")&&L.classList.add("tup"),se.classList.contains("tdn")&&L.classList.add("tdn"),L.href=se.href,y&&L.setAttribute("data-ehx-ns",y),L.textContent=se.textContent?.trim()??"",(se.hasAttribute("onclick")||se.onclick)&&L.addEventListener("click",N=>{N.altKey||N.ctrlKey||N.metaKey||N.shiftKey||N.button!==0||(N.preventDefault(),N.stopPropagation(),G(L,se))}),Q.appendChild(L)}z.appendChild(Q),C.appendChild(z)}C.style.display=C.childNodes.length>0?"":"none"};if(de(),i.appendChild(C),P){const T=new MutationObserver(de);T.observe(P,{childList:!0,subtree:!0}),t.push(T)}const X=document.getElementById("newtagfield");let Z=null;if(X){Z=document.createElement("form"),Z.className="ehx-hero-tagform";const T=document.createElement("input");T.type="text",T.className="ehx-hero-taginput",T.placeholder=X.placeholder||"";const H=document.createElement("button");H.type="submit",H.className="ehx-hero-btn",H.textContent="Tag",Z.addEventListener("submit",oe=>{oe.preventDefault(),X.value=T.value,T.value="";const y=document.getElementById("newtagbutton");y?y.click():X.form&&X.form.submit()}),Z.appendChild(T),Z.appendChild(H)}r.appendChild(i),Z&&r.appendChild(Z),e.parentNode?.insertBefore(r,e);const ne=()=>{const T=e.querySelector("#tagpopup");T&&T.parentElement!==r&&r.appendChild(T)};ne();const V=new MutationObserver(ne);return V.observe(e,{childList:!0,subtree:!0}),t.push(V),r}function Cy(e,t){const n=document.createElement("div");n.className="ehx-gtoolbar";const r=e.querySelector("p.gpc")?.textContent?.trim()??"",o=document.createElement("span");o.className="ehx-gtoolbar-count",o.textContent=r,n.appendChild(o);const a=document.createElement("div");a.className="ehx-gtb-pages";const s=e.querySelectorAll("table.ptt td");for(const l of s){const d=l.querySelector("a"),u=l.textContent?.trim()??"";if(u)if(l.classList.contains("ptds")){const c=document.createElement("span");c.className="ehx-gtb-page ehx-gtb-page--active",c.textContent=u,a.appendChild(c)}else if(!d&&!l.classList.contains("ptdd")&&(l.hasAttribute("onclick")||typeof l.onclick=="function")){const c=document.createElement("button");c.type="button",c.className="ehx-gtb-page",c.textContent=u,c.addEventListener("click",()=>{l.click()}),a.appendChild(c)}else if(l.classList.contains("ptdd")||!d){const c=document.createElement("span");c.className="ehx-gtb-page ehx-gtb-page--disabled",c.textContent=u,a.appendChild(c)}else{const c=document.createElement("a");c.className="ehx-gtb-page",c.href=d.href,c.textContent=u,c.addEventListener("click",h=>{if(!(h.altKey||h.ctrlKey||h.metaKey||h.shiftKey||h.button!==0)){if(h.preventDefault(),Sr(d.href)){lo(d.href,{pushState:!0});return}d.click()}}),a.appendChild(c)}}n.appendChild(a);const i=document.createElement("div");if(i.className="ehx-gtoolbar-controls",t){const l=document.getElementById("gdt"),d=l?.classList.contains("gt200")?"200x":l?.classList.contains("gt100")?"100x":null,u=t.querySelectorAll(":scope > div");for(const c of u){const h=c.querySelectorAll(".tha, .ths, .thd");if(h.length===0)continue;const g=document.createElement("div");g.className="ehx-seg-track";const _=c.querySelector(".ths")!==null;for(const f of h){const b=f.textContent?.trim()??"",v=document.createElement("button");v.type="button",v.className="ehx-seg-btn",f.classList.contains("ths")||!_&&d&&b.toLowerCase()===d?v.classList.add("ehx-seg-btn--active"):f.classList.contains("thd")?(v.classList.add("ehx-seg-btn--disabled"),v.disabled=!0):v.addEventListener("click",()=>{f.click()}),v.textContent=b,g.appendChild(v)}i.appendChild(g)}}return n.appendChild(i),e.parentNode?.insertBefore(n,e),n}function Dp(){if(document.querySelector(".ehx-hero"))return()=>{};const e=document.querySelector("div.gm:not(#cdiv)");if(!e)return()=>{};const t=[],n=[],r=[],o=l=>{t.push({node:l,prevDisplay:l.style.display}),l.setAttribute(zp,"1"),l.style.display="none"};o(e);const a=Sy(e,n,r);let s=null;const i=document.querySelector("div.gtb");if(i){o(i);const l=document.getElementById("gdo");l&&o(l),s=Cy(i,l)}return()=>{for(const l of r)l();r.length=0;for(const l of n)l.disconnect();n.length=0,a.remove(),s?.remove();for(const l of t)l.node.removeAttribute(zp),l.node.style.display=l.prevDisplay;t.length=0}}const tl=["zinc","slate","dark","midnight","dim","nord","dusk","forest","rose","coffee","sepia","paper"],Op=["theme","zinc","blue","violet","rose","amber","emerald","cyan"],Bp=["sharp","small","default","round"],Hp="ehx",Fp={id:"zinc",label:"Zinc",bg:"#09090b",surface:"#18181b",text:"#fafafa",accent:"#fafafa",mono:!0,secondary:"#27272a",border:"#27272a",muted:"#a1a1aa"},Ey={id:"slate",label:"Slate",bg:"#0f172a",surface:"#1e293b",text:"#f1f5f9",accent:"#38bdf8"},Ty=new Map(bg.map(e=>[e.id,e]));function Ly(){const e={zinc:Fp,slate:Ey};for(const t of tl){if(t==="zinc"||t==="slate")continue;const n=Ty.get(t);n&&(e[t]={id:t,label:n.label,bg:n.bg,surface:n.surface,text:n.text,accent:n.accent})}return e}const Up=Ly(),qp={blue:Si.blue,violet:Si.violet,rose:"#f43f5e",amber:"#f59e0b",emerald:"#10b981",cyan:Si.cyan},jp={sharp:"2px",small:"5px",default:"8px",round:"12px"},nl=(e,t,n)=>n>=100?e:n<=0?t:`color-mix(in srgb, ${e} ${n}%, ${t})`;function Wp(e){return Up[e]??Fp}function $y(e,t){return t==="theme"?e.mono?null:e.accent:t==="zinc"?null:qp[t]??(e.mono?null:e.accent)}function My(e){const t=Wp(e.preset),n=mc(t),r=t.secondary??Wo(t.surface,t.text,n?.1:.11),o=t.border??Wo(t.surface,t.text,n?.16:.13),a=t.muted??Wo(t.text,t.bg,.38),s=$y(t,e.accent),i=s??t.text,l=s?_g(s):t.surface,d=jp[e.radius]??jp.default,u=Xf(n?"dark":"light",Hp),c=Zf(l,a,Hp);return{...u,"--ehx-background":t.bg,"--ehx-foreground":t.text,"--ehx-card":t.surface,"--ehx-card-foreground":t.text,"--ehx-popover":t.surface,"--ehx-popover-foreground":t.text,"--ehx-primary":i,"--ehx-primary-foreground":l,"--ehx-secondary":r,"--ehx-secondary-foreground":t.text,"--ehx-muted":r,"--ehx-muted-foreground":a,"--ehx-accent":s?nl(i,r,14):Wo(r,t.text,n?.14:.1),"--ehx-accent-foreground":t.text,"--ehx-border":o,"--ehx-input":o,"--ehx-ring":s?i:nl(a,t.text,60),"--ehx-link":s?nl(i,t.text,n?75:55):n?"#7cb4ff":"#0a66c2","--ehx-radius":d,"--ehx-font":Jf,...c}}const rl=':where(:not([data-theme="light"], .ehx-theme-light))';function Ay(e,t){const n=Wp(e.preset),r=My(e),o=mc(n)?"dark":"light",s=`${Object.entries(r).map(([i,l])=>`  ${i}: ${l};`).join(`
`)}
  color-scheme: ${o};`;return[`${t} {
${s}
}`,`${t} #ehx-root${rl},
${t} .ehx-scope${rl},
${t} .ehx-tokens${rl} {
${s}
}`].join(`

`)}const Ny=new Set(["media","supports","container","layer","document","-moz-document","starting-style"]);function Ha(e,t){const n=e[t];let r=t+1;for(;r<e.length&&e[r]!==n;){if(e[r]==="\\")r++;else if(e[r]===`
`)break;r++}return r+1}function Iy(e){let t="",n=0;for(;n<e.length;){const r=e[n];if(r==='"'||r==="'"){const o=Ha(e,n);t+=e.slice(n,o),n=o}else if(r==="/"&&e[n+1]==="*"){const o=e.indexOf("*/",n+2);n=o<0?e.length:o+2}else t+=r??"",n++}return t}function zy(e,t){let n=0;for(let r=t;r<e.length;r++){const o=e[r];if(o==='"'||o==="'")r=Ha(e,r)-1;else if(o==="("||o==="[")n++;else if(o===")"||o==="]")n=Math.max(0,n-1);else if(n===0&&(o==="{"||o===";"||o==="}"))return r}return e.length}function Ry(e,t){let n=0;for(let r=t;r<e.length;r++){const o=e[r];if(o==='"'||o==="'")r=Ha(e,r)-1;else if(o==="{")n++;else if(o==="}"&&--n===0)return r+1}return e.length}function Dy(e){const t=[];let n=0,r="";for(let o=0;o<e.length;o++){const a=e[o];if(a==='"'||a==="'"){const s=Ha(e,o);r+=e.slice(o,s),o=s-1;continue}a==="("||a==="["?n++:(a===")"||a==="]")&&(n=Math.max(0,n-1)),a===","&&n===0?(t.push(r),r=""):r+=a??""}return t.push(r),t.map(o=>o.trim()).filter(Boolean)}const Kp=/^(?::root|html)(?![\w-])/i;function Oy(e,t){return Dy(e).map(n=>Kp.test(n)?n.replace(Kp,t):`${t} ${n}`).join(`,
`)}function Vp(e,t,n){let r="",o=0;for(;o<e.length;){for(;o<e.length;){const d=e[o];if(d===void 0||!/\s|;/.test(d))break;o++}if(o>=e.length)break;if(e[o]==="}"){o++;continue}const a=zy(e,o),s=e.slice(o,a).trim();if(a>=e.length||e[a]!=="{"){s.startsWith("@")&&n.push(`${s};`),o=a+1;continue}const i=Ry(e,a),l=e.slice(a+1,Math.max(a+1,i-1));if(o=i,s.startsWith("@")){const d=(s.match(/^@([\w-]+)/)?.[1]??"").toLowerCase();r+=Ny.has(d)?`${s} {
${Vp(l,t,n)}}
`:`${s} {${l}}
`}else s&&(r+=`${Oy(s,t)} {${l}}
`)}return r}function By(e,t){const n=[],r=Vp(Iy(e),t,n);return{hoisted:n,body:r}}function Hy(e,t){const{hoisted:n,body:r}=By(e,t);return(n.length?`${n.join(`
`)}
`:"")+r}const ar="ui.shadcn",Co="data-ehx-ui",Fa="shadcn",Gp=`html[${Co}~="${Fa}"]`,Ua="ehx-shadcn-base",qa="ehx-shadcn-palette",Eo={preset:"zinc",accent:"theme",radius:"default"};function ol(e,t){return typeof t=="string"&&e.includes(t)}function Yp(e){return{preset:ol(tl,e.preset)?e.preset:Eo.preset,accent:ol(Op,e.accent)?e.accent:Eo.accent,radius:ol(Bp,e.radius)?e.radius:Eo.radius}}function Xp(){const e=Fo(ar,Eo);return Yp(e)}function al(e){const t=Yp(ci(ar,Eo,e));return(Fy()||document.getElementById(qa))&&Qp(),t}function Fy(){const e=document.documentElement;return e?(e.getAttribute(Co)??"").split(/\s+/).filter(Boolean).includes(Fa):!1}function Jp(e){const t=document.documentElement;if(!t)return;const n=new Set((t.getAttribute(Co)??"").split(/\s+/).filter(Boolean));e?n.add(Fa):n.delete(Fa),n.size>0?t.setAttribute(Co,[...n].join(" ")):t.removeAttribute(Co)}function Zp(){return document.head??document.documentElement}let il=null;function Uy(){return il===null&&(il=Hy(__(),Gp)),il}function qy(){const e=Zp();if(!e)return null;let t=document.getElementById(Ua);return t?document.head&&t.parentElement!==document.head&&document.head.appendChild(t):(t=document.createElement("style"),t.id=Ua,t.textContent=Uy(),e.appendChild(t)),t}function Qp(){const e=Zp();if(!e)return;const t=Xp(),n=`${t.preset}|${t.accent}|${t.radius}`;let r=document.getElementById(qa);r||(r=document.createElement("style"),r.id=qa),r.dataset.key!==n&&(r.dataset.key=n,r.textContent=Ay(t,Gp));const o=document.getElementById(Ua);o&&o.parentNode?o.nextElementSibling!==r&&o.after(r):(!r.isConnected||document.head&&r.parentElement!==document.head)&&e.appendChild(r)}function sl(){Jp(!0),qy(),Qp()}function eh(){Jp(!1),document.getElementById(Ua)?.remove(),document.getElementById(qa)?.remove()}const jy={id:ar,name:()=>p("mod.ui.shadcn.name"),description:()=>p("mod.ui.shadcn.desc"),sites:["exhentai","ehentai"],pages:"any",defaultEnabled:!0,persistent:!0,early(){sl(),y_()},mount(e){sl();let t=Pp(e.page),n=Cp(),r=e.page==="galleryDetail"?Dp():()=>{};const o=a=>{const s=a.detail?.page??e.page;r(),n(),t(),sl(),t=Pp(s),n=Cp(),r=s==="galleryDetail"?Dp():()=>{}};window.addEventListener("ehx:soft-nav",o),e.onCleanup(()=>{window.removeEventListener("ehx:soft-nav",o),r(),n(),t(),eh()})},unmount(){us(),eh()}},th="auth",ll=["ipb_member_id","ipb_pass_hash","igneous","nw","datatags"],nh={ipb_member_id:"",ipb_pass_hash:"",igneous:"",nw:"1",datatags:"1",autoReload:!0,autoSyncEH:!0,syncFromExHentai:!0,autoOpenOnFail:!0,lastUpdatedAt:null},Wy=new Set(["","mystery","deleted","null","undefined"]),Ky=/^\d{1,20}$/,Vy=/^[a-f0-9]{16,128}$/i;function Fn(){return Fo(th,nh)}function Rr(e){return ci(th,nh,{...e,lastUpdatedAt:Date.now()})}function Bt(e){return typeof e!="string"?!1:!Wy.has(e.trim().toLowerCase())}function Ht(e){return typeof e=="string"&&Ky.test(e.trim())}function Ft(e){return typeof e=="string"&&Vy.test(e.trim())}function Gy(e){return e==="ipb_member_id"||e==="ipb_pass_hash"||e==="igneous"}function rh(e=document.cookie){const t={};if(!e)return t;for(const n of e.split(";")){const r=n.indexOf("=");if(r===-1)continue;const o=n.slice(0,r).trim(),a=n.slice(r+1).trim();if(o)try{t[o]=decodeURIComponent(a)}catch{t[o]=a}}return t}function oh(e){const t={};if(!e)return t;for(const n of e.split(/\r?\n/)){const r=n.match(/^set-cookie:\s*([^=;\s]+)=([^;]*)/i);if(!r)continue;const o=r[1]?.trim()??"",a=r[2]?.trim()??"";!o||!a||a.toLowerCase()==="deleted"&&t[o]||(t[o]=a)}return t}async function Yy(e=`${location.origin}/`){const t=await si({url:e}),n={};if(t)for(const r of t)r?.name&&(n[r.name]=r.value);return{...rh(),...n}}async function Dr(e,t,n){const r=n===".exhentai.org"?"https://exhentai.org/":"https://e-hentai.org/",o=Math.floor(Date.now()/1e3)+3600*24*365;if(await Ef({url:r,domain:n,name:e,value:t,path:"/",secure:!0,sameSite:"lax",expirationDate:o}))return!0;const s=location.hostname,i=n.slice(1);if(s===i||s.endsWith(`.${i}`)){const l=new Date(o*1e3).toUTCString(),d=encodeURIComponent(t);return document.cookie=`${e}=${d}; domain=${n}; path=/; expires=${l}; Secure; SameSite=Lax`,rh()[e]===t}return!1}async function Or(e){const t=[],n=[["ipb_member_id",Ht(e.ipb_member_id)?e.ipb_member_id:""],["ipb_pass_hash",Ft(e.ipb_pass_hash)?e.ipb_pass_hash:""],["igneous",Bt(e.igneous)?e.igneous:""],["nw",e.nw],["datatags",e.datatags]];for(const[o,a]of n)a&&(t.push(Dr(o,a,".exhentai.org").then(s=>({key:o,ok:s}))),(o==="ipb_member_id"||o==="ipb_pass_hash")&&t.push(Dr(o,a,".e-hentai.org").then(s=>({key:`eh:${o}`,ok:s}))));return(await Promise.all(t)).filter(o=>o.ok).map(o=>o.key)}function Xy(e){const t=e.trim();if(!t)return{};const n={},r=new Set(ll);if(t.startsWith("[")||t.startsWith("{"))try{const i=JSON.parse(t),l=Array.isArray(i)?i:i&&typeof i=="object"&&"cookies"in i&&Array.isArray(i.cookies)?i.cookies:null;if(l){for(const d of l)d&&typeof d=="object"&&"name"in d&&"value"in d&&typeof d.name=="string"&&typeof d.value=="string"&&r.has(d.name)&&d.value.trim()&&(n[d.name]=d.value.trim());if(Object.keys(n).length>0)return n}else if(i&&typeof i=="object"){const d=i;for(const u of ll){const c=d[u];typeof c=="string"&&c.trim()&&(n[u]=c.trim())}if(Object.keys(n).length>0)return n}}catch{}for(const i of t.split(/\r?\n/)){let l=i.trim();if(!l)continue;if(l.startsWith("#HttpOnly_"))l=l.slice(10);else if(l.startsWith("#"))continue;const d=l.split("	");if(d.length>=7){const u=d[5]?.trim()??"",c=d[6]?.trim()??"";r.has(u)&&c&&(n[u]=c)}}if(Object.keys(n).length>0)return n;const o=t.replace(/^\s*cookie\s*:\s*/i,""),a=/(?:^|[\s;,:"'])(ipb_member_id|ipb_pass_hash|igneous|nw|datatags)\s*[:=]\s*["']?([^\s;,"'}]+)["']?/gi;let s;for(;(s=a.exec(o))!==null;){const i=s[1]?.toLowerCase(),l=s[2]?.trim()??"";i&&r.has(i)&&l&&(n[i]=l)}return n}function ah(e=Fn()){const t=Math.floor(Date.now()/1e3)+31536e3,n=[];for(const r of ll){const o=e[r];o&&(r==="igneous"&&!Bt(o)||n.push({domain:".exhentai.org",expirationDate:t,hostOnly:!1,httpOnly:!1,name:r,path:"/",sameSite:"lax",secure:!0,session:!1,value:o}))}return JSON.stringify(n,null,2)}const cl="mod.auth.returnUrl";function dl(e){if(!e||!Gl(e)){St(cl,"");return}St(cl,e)}function Jy(){const e=At(cl,"");return e&&Gl(e)?e:""}async function ih(e,t){try{const n=await Wt({method:"GET",url:"https://exhentai.org/uconfig.php",headers:{Cookie:`ipb_member_id=${e}; ipb_pass_hash=${t}; nw=1`}}),o=oh(n.responseHeaders).igneous;if(Bt(o))return o??null;const s=(await si({url:"https://exhentai.org/",name:"igneous"}))?.find(i=>i.name==="igneous")?.value;return Bt(s)?s??null:null}catch{return null}}async function Zy(e,t){const n=e.trim();if(!n||!t)return{ok:!1,needsBrowserLogin:!1,messageKey:"auth.msg.enterCreds"};try{const r=new URLSearchParams({CookieDate:"1",b:"d",bt:"1-1",UserName:n,PassWord:t,ipb_login_submit:"Login!"}),o=await Wt({method:"POST",url:"https://forums.e-hentai.org/index.php?act=Login&CODE=01",headers:{"Content-Type":"application/x-www-form-urlencoded",Origin:"https://forums.e-hentai.org",Referer:"https://forums.e-hentai.org/index.php?act=Login"},data:r.toString()});if(o.status===403||o.status===503||o.responseText.includes("cf-turnstile")||o.responseText.includes("Just a moment..."))return{ok:!1,needsBrowserLogin:!0,messageKey:"auth.msg.verifyOnForum"};const a=oh(o.responseHeaders);let s=a.ipb_member_id??"",i=a.ipb_pass_hash??"";if(!Ht(s)||!Ft(i)){const c=await si({url:"https://forums.e-hentai.org/"});if(c){const h=c.find(_=>_.name==="ipb_member_id")?.value??"",g=c.find(_=>_.name==="ipb_pass_hash")?.value??"";Ht(h)&&(s=h),Ft(g)&&(i=g)}}if(!Ht(s)||!Ft(i)){const c=o.responseText.includes("errorwrap")||o.responseText.includes("Sorry, we could not find");return{ok:!1,needsBrowserLogin:!c,messageKey:c?"auth.msg.badCreds":"auth.msg.verifyOnForum"}}const l=await ih(s,i),d={ipb_member_id:s,ipb_pass_hash:i,nw:"1",datatags:"1"};l&&(d.igneous=l);const u=Rr(d);return await Or(u),{ok:!0,state:u,igneousFound:!!(l||Bt(u.igneous))}}catch{return{ok:!1,needsBrowserLogin:!0,messageKey:"auth.msg.networkError"}}}const sh="ehx-dark-fallback",ul="ehx_auth_dismissed",pl="ehx_auth_reloaded",lh="core.dockPosition",Qy=["br","bl","tr","tl"];function ch(){const e=At(lh,"br");return Qy.includes(e)?e:"br"}function e1(e){St(lh,e)}function hl(e){let t=document.getElementById(sh);e?t||(t=document.createElement("style"),t.id=sh,t.textContent="html, body { background: #09090b !important; color: #fafafa !important; }",(document.head||document.documentElement).appendChild(t)):t&&t.remove()}function To(){sessionStorage.removeItem(ul),sessionStorage.removeItem(pl)}function t1(){return sessionStorage.getItem(ul)==="1"}function n1(){return sessionStorage.getItem(pl)==="1"}function r1(){sessionStorage.setItem(pl,"1")}const o1=`
.__P__-dock {
  position: fixed;
  right: 12px;
  bottom: 12px;
  z-index: 95;
  display: flex;
  flex-direction: column;
  align-items: flex-end;
  gap: 8px;
}

.__P__-dock[data-pos="bl"] {
  left: 12px;
  right: auto;
  align-items: flex-start;
}

.__P__-dock[data-pos="tr"] {
  top: 12px;
  bottom: auto;
  flex-direction: column-reverse;
}

.__P__-dock[data-pos="tl"] {
  top: 12px;
  bottom: auto;
  left: 12px;
  right: auto;
  flex-direction: column-reverse;
  align-items: flex-start;
}

.__P__-dot {
  position: relative;
  width: 32px;
  height: 32px;
  padding: 0;
  border-radius: var(--__P__-radius);
  border: 1px solid var(--__P__-border);
  background: color-mix(in srgb, var(--__P__-card) 92%, transparent);
  color: var(--__P__-muted-foreground);
  box-shadow: 0 4px 14px rgba(0, 0, 0, 0.45);
  display: inline-flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  transition: color 140ms ease, border-color 140ms ease, background-color 140ms ease;
}

.__P__-dot svg {
  width: 16px;
  height: 16px;
  display: block;
}

.__P__-dot:hover {
  color: var(--__P__-foreground);
  border-color: var(--__P__-ring);
  background: var(--__P__-accent);
}

.__P__-dot--ok {
  opacity: 0.88;
}

.__P__-dot--ok:hover {
  opacity: 1;
}

.__P__-dot--warn {
  border-color: var(--__P__-warning, #f59e0b);
  color: var(--__P__-warning, #f59e0b);
  opacity: 1;
}

.__P__-dot--warn::after {
  content: '';
  position: absolute;
  top: -2px;
  right: -2px;
  width: 8px;
  height: 8px;
  border-radius: 9999px;
  background: var(--__P__-warning, #f59e0b);
  border: 1px solid var(--__P__-background);
}

.__P__-auth-panel {
  width: 304px;
  max-width: calc(100vw - 24px);
  max-height: calc(100vh - 56px);
  overflow-y: auto;
  overflow-x: hidden;
  border-radius: var(--__P__-radius);
  border: 1px solid var(--__P__-border);
  background: var(--__P__-card);
  color: var(--__P__-foreground);
  box-shadow: 0 12px 36px rgba(0, 0, 0, 0.65);
  font-family: var(--__P__-font);
  font-size: 12px;
  padding: 12px;
  display: flex;
  flex-direction: column;
  gap: 10px;
}

.__P__-auth-head {
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: 8px;
}

.__P__-auth-title-row {
  display: flex;
  align-items: center;
  gap: 6px;
}

.__P__-auth-title {
  font-size: 13px;
  font-weight: 600;
  line-height: 1.2;
}

.__P__-auth-sub {
  font-size: 11px;
  color: var(--__P__-muted-foreground);
  margin-top: 2px;
}

.__P__-auth-quick {
  display: flex;
  flex-direction: column;
  gap: 8px;
  padding: 8px 10px;
  border-radius: calc(var(--__P__-radius) - 2px);
  border: 1px solid var(--__P__-border);
  background: color-mix(in srgb, var(--__P__-background) 60%, transparent);
}

.__P__-auth-form {
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.__P__-auth-relogin {
  display: flex;
  flex-direction: column;
  gap: 8px;
  padding-top: 8px;
  border-top: 1px solid var(--__P__-border);
}

.__P__-auth-links {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 4px;
  padding-top: 8px;
  border-top: 1px solid var(--__P__-border);
}

.__P__-auth-adv {
  display: flex;
  flex-direction: column;
  gap: 8px;
  padding-top: 8px;
  border-top: 1px solid var(--__P__-border);
}

.__P__-auth-grid2 {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 6px;
}

.__P__-auth-mono {
  font-family: ui-monospace, SFMono-Regular, Menlo, Consolas, monospace;
  font-size: 11px;
}

.__P__-auth-toggles {
  display: flex;
  flex-direction: column;
  gap: 6px;
  padding: 8px;
  border-radius: 6px;
  border: 1px solid var(--__P__-border);
  background: color-mix(in srgb, var(--__P__-background) 60%, transparent);
}

.__P__-auth-row {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  font-size: 11px;
  color: var(--__P__-muted-foreground);
}

.__P__-auth-row--strong {
  color: var(--__P__-foreground);
  font-size: 12px;
  font-weight: 500;
}

.__P__-auth-actions {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 6px;
}

.__P__-auth-actions-right {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 6px;
  margin-left: auto;
}

.__P__-auth-update-slot {
  display: flex;
  flex-direction: column;
}

.__P__-auth-update-slot[hidden] {
  display: none;
}
`;function a1(){bt("ehx-auth-dock",o1);const e=It(),t=m("div",{className:"ehx-dock"}),n=m("button",{type:"button",className:"ehx-dot ehx-dot--ok"},[lt("settings")]);let r=!1,o=!1,a=!1,s=null,i=Ax(),l=null,d=null,u=null,c=!1;function h(){return s!==null&&s!=="manual"}function g(){h()&&sessionStorage.setItem(ul,"1"),P()}function _(C){C.key==="Escape"&&r&&g()}function f(C){if(!r||C.composedPath().includes(t))return;const I=C.target;I instanceof Node&&(t.contains(I)||I===Cg())||P()}function b(){const C=h();t.dataset.pos=ch(),n.className=C?"ehx-dot ehx-dot--warn":"ehx-dot ehx-dot--ok",n.title=p(C?"auth.dotWarn":"auth.dotOk"),n.setAttribute("aria-label",n.title),n.setAttribute("aria-expanded",String(r))}function v(){if(d)if(i?.hasUpdate){const C=i.downloadUrl;d.hidden=!1,d.replaceChildren(cd({variant:"warning",description:`${p("common.updateAvailable")} v${i.latestVersion}`,action:ce({label:p("common.install"),variant:"secondary",size:"sm",onClick:()=>{window.open(C,"_blank","noopener,noreferrer")}})}))}else d.hidden=!0,d.replaceChildren()}function w(){const C=gt({type:"text",autocomplete:"username"}),$=gt({type:"password",autocomplete:"current-password"}),I=ce({label:p("auth.signIn"),variant:"default",size:"sm",type:"submit"});return I.style.width="100%",m("form",{className:"ehx-auth-form",onSubmit:async A=>{A.preventDefault(),I.disabled=!0;try{const O=await Zy(C.value,$.value);if(O.ok){To(),hl(!1),we({title:O.igneousFound?p("auth.msg.done"):p("auth.msg.doneNoToken"),variant:O.igneousFound?"success":"warning"}),window.setTimeout(()=>location.reload(),250);return}we({title:p(O.messageKey),variant:O.needsBrowserLogin?"warning":"destructive"})}finally{I.disabled=!1}}},[zn({label:p("auth.login"),control:C}),zn({label:p("auth.password"),control:$}),I])}function k(){const C=Fn(),$=gt({value:C.ipb_member_id,className:"ehx-auth-mono"}),I=gt({value:C.igneous,className:"ehx-auth-mono"}),A=gt({value:C.ipb_pass_hash,className:"ehx-auth-mono"}),O=In({className:"ehx-auth-mono",rows:2,onInput:()=>{const V=Xy(O.value);let T=0;if(V.ipb_member_id&&($.value=V.ipb_member_id,T+=1),V.ipb_pass_hash&&(A.value=V.ipb_pass_hash,T+=1),V.igneous)if(Bt(V.igneous))I.value=V.igneous,T+=1;else{we({title:`${p("auth.msg.rejectedToken")}: ${V.igneous}`,variant:"warning"});return}T>0&&we({title:`${p("auth.msg.imported")}: ${T}`,variant:"success"})}}),W=Ze({checked:C.autoOpenOnFail}),G=Ze({checked:C.autoReload}),de=Ze({checked:C.autoSyncEH}),X=Ze({checked:C.syncFromExHentai}),Z=ce({label:p("common.save"),variant:"default",size:"sm",onClick:async()=>{const V=$.value.trim(),T=A.value.trim(),H=I.value.trim();if(V&&!Ht(V)){we({title:p("auth.msg.badId"),variant:"destructive"});return}if(T&&!Ft(T)){we({title:p("auth.msg.badHash"),variant:"destructive"});return}if(H&&!Bt(H)){we({title:`${p("auth.msg.badIgneous")}: ${H}`,variant:"destructive"});return}const oe=Rr({ipb_member_id:V,ipb_pass_hash:T,igneous:H,autoOpenOnFail:W.getAttribute("aria-checked")==="true",autoReload:G.getAttribute("aria-checked")==="true",autoSyncEH:de.getAttribute("aria-checked")==="true",syncFromExHentai:X.getAttribute("aria-checked")==="true"});await Or(oe),To(),hl(!1),we({title:p("auth.msg.saved"),variant:"success"}),window.setTimeout(()=>location.reload(),200)}}),ne=m("div",{className:"ehx-auth-actions-right"},[C.ipb_member_id?ce({label:p("common.restore"),variant:"secondary",size:"sm",onClick:async()=>{await Or(C),To(),we({title:p("auth.msg.restored"),variant:"success"}),window.setTimeout(()=>location.reload(),200)}}):null,Z]);return m("div",{className:"ehx-auth-adv"},[zn({label:p("auth.importLabel"),control:O}),m("div",{className:"ehx-auth-grid2"},[zn({label:p("auth.memberId"),control:$}),zn({label:p("auth.igneous"),control:I})]),zn({label:p("auth.passHash"),control:A}),m("div",{className:"ehx-auth-toggles"},[m("div",{className:"ehx-auth-row"},[m("span",{},[p("auth.autoOpen")]),W]),m("div",{className:"ehx-auth-row"},[m("span",{},[p("auth.autoReload")]),G]),m("div",{className:"ehx-auth-row"},[m("span",{},[p("auth.syncEH")]),de]),m("div",{className:"ehx-auth-row"},[m("span",{},[p("auth.syncEx")]),X])]),m("div",{className:"ehx-auth-actions"},[ji({text:()=>ah({...Fn(),ipb_member_id:$.value.trim(),ipb_pass_hash:A.value.trim(),igneous:I.value.trim()}),label:"JSON",write:V=>{Nt(V)}}),ne])])}function x(){if(l&&(l.remove(),l=null),d=null,u=null,!r)return;const C=Fn(),$=h(),I=s?`auth.status.${s}`:"auth.status.manual";d=m("div",{className:"ehx-auth-update-slot"}),v();const O=[m("div",{className:"ehx-auth-head"},[m("div",{},[m("div",{className:"ehx-auth-title-row"},[m("div",{className:"ehx-auth-title"},[p("auth.title")]),!$&&C.ipb_member_id?hn({text:`#${C.ipb_member_id}`,variant:"secondary"}):null]),m("div",{className:"ehx-auth-sub"},[p($?I:"auth.status.manual")])]),ce({label:"",icon:"x",variant:"ghost",size:"icon",ariaLabel:p("common.close"),onClick:g})])];if($)O.push(w(),d,m("div",{className:"ehx-auth-links"},[ce({label:p("auth.forum"),variant:"ghost",size:"sm",onClick:()=>{dl(location.href),location.href="https://forums.e-hentai.org/index.php?act=Login"}}),C.ipb_member_id?ce({label:p("common.restore"),variant:"ghost",size:"sm",onClick:async()=>{await Or(C),To(),we({title:p("auth.msg.restored"),variant:"success"}),window.setTimeout(()=>location.reload(),200)}}):null,ce({label:p("settings.btn"),variant:"ghost",size:"sm",onClick:()=>{P(),Fl("appearance")}}),ce({label:p("auth.advanced"),variant:"ghost",size:"sm",onClick:()=>{o=!o,x()}})])),o&&O.push(k());else{const W=ft()==="exhentai";u=Ze({checked:an(ar),onChange:X=>{xd(ar,X)}});const G=ce({label:p(W?"menu.toEH":"menu.toEx"),variant:"outline",size:"sm",onClick:()=>{const X=W?"e-hentai.org":"exhentai.org";location.href=`https://${X}${location.pathname}${location.search}${location.hash}`}});G.style.width="100%";const de=ce({label:p("settings.openHub"),variant:"default",size:"sm",onClick:()=>{P(),Fl("appearance")}});if(de.style.width="100%",O.push(m("div",{className:"ehx-auth-quick"},[m("div",{className:"ehx-auth-row ehx-auth-row--strong"},[m("span",{},[p("settings.shadcn.enable")]),u]),G]),de,d,m("div",{className:"ehx-auth-links"},[ce({label:p("auth.switchAccount"),variant:"ghost",size:"sm",onClick:()=>{a=!a,x()}}),ce({label:p("auth.advanced"),variant:"ghost",size:"sm",onClick:()=>{o=!o,x()}})])),a){const X=ce({label:p("auth.forum"),variant:"outline",size:"sm",onClick:()=>{dl(location.href),location.href="https://forums.e-hentai.org/index.php?act=Login"}});X.style.width="100%",O.push(m("div",{className:"ehx-auth-relogin"},[w(),X]))}o&&O.push(k())}l=m("section",{className:"ehx-auth-panel",role:"dialog","aria-modal":"false"},O),t.insertBefore(l,n)}function S(C){C&&(s=C),ns("auth-dock"),r=!0,b(),x(),c||(window.addEventListener("keydown",_),document.addEventListener("pointerdown",f),c=!0)}function P(){r&&(r=!1,o=!1,a=!1,b(),x(),c&&(window.removeEventListener("keydown",_),document.removeEventListener("pointerdown",f),c=!1))}return ts("auth-dock",P),hd(()=>{u&&u.isConnected&&Zr(u,an(ar))}),n.addEventListener("click",()=>{r?g():S(s??"manual")}),t.appendChild(n),e.appendChild(t),b(),{setWarning(C){const $=s!==C;s=C,b(),r&&$&&x()},setUpdateInfo(C){i=C,r&&d&&v()},open:S,close:P,rerender(){b(),r&&x()}}}const fl="gallery.autopager",en={infiniteList:!0,moreThumbs:!0,commentPauseControl:!0,prefetchNext:!1,maxPages:15,delayMs:1500,liveUrlUpdate:!1,adsBeGone:!0,fullWidth:!1};function dh(e,t,n,r){return typeof e!="number"||!Number.isFinite(e)?r:Math.max(t,Math.min(n,Math.round(e)))}function ir(e,t){return typeof e=="boolean"?e:t}function uh(e){const t=e&&typeof e=="object"?e:{};return{infiniteList:ir(t.infiniteList,en.infiniteList),moreThumbs:ir(t.moreThumbs,en.moreThumbs),commentPauseControl:ir(t.commentPauseControl,en.commentPauseControl),prefetchNext:ir(t.prefetchNext,en.prefetchNext),maxPages:dh(t.maxPages,0,500,en.maxPages),delayMs:dh(t.delayMs,500,1e4,en.delayMs),liveUrlUpdate:ir(t.liveUrlUpdate,en.liveUrlUpdate),adsBeGone:ir(t.adsBeGone,en.adsBeGone),fullWidth:ir(t.fullWidth,en.fullWidth)}}function tn(){return uh(Fo(fl,en))}function En(e){const t=uh({...tn(),...e});return ci(fl,en,t),t}function i1(e){if(e)return e;if(typeof location<"u"&&typeof location.href=="string")return location.href}function s1(e,t){if(!e)return null;const n=e.trim();if(!n||n==="#"||/^javascript:/i.test(n))return null;const r=i1(t);if(r)try{const o=new URL(n,r);o.hash="";const a=new URL(r);return a.hash="",o.href===a.href?null:o.href}catch{}return t&&n===t.trim()?null:n}function ph(e,t,n){for(const r of t){const o=e.querySelectorAll(r);for(let a=0;a<o.length;a+=1){const s=o[a];if(!s)continue;const i=typeof s.getAttribute=="function"?s.getAttribute("href"):s.href,l=s1(i,n);if(l)return l}}return null}const l1=["#dnext","#unext",'.searchnav a[href*="next="]',".ptt td.ptds + td > a",".ptt td:last-child > a"],c1=[".ptt td.ptds + td > a",".ptt td:last-child > a"];function hh(e,t){return ph(e,l1,t)}function fh(e,t){return ph(e,c1,t)}function d1(e,t){return t==="t"?Array.from(e.querySelectorAll(".itg.gld > .gl1t")):Array.from(e.querySelectorAll("table.itg > tbody > tr")).filter(r=>!(r.querySelector("th")||r.classList?.contains("itd")||r.querySelector(".itd")||!r.children||r.children.length<=1))}function gh(e){const t=Array.from(e.querySelectorAll("#gdt > a"));return t.length>0?t:Array.from(e.querySelectorAll("#gdt > .gdtm, #gdt > .gdtl"))}function gl(e){return e.querySelectorAll("#cdiv > .c1").length}function mh(e){return/^#(?:comments|c\d+)$/i.test(e)}function u1(e,t){const n=/\/g\/(\d+)\/[a-f0-9]+/i.exec(e);if(!n||!n[1])return null;const r=Number(n[1]);if(!Number.isFinite(r)||r<=0)return null;try{const o=new URL(t);return o.searchParams.set("next",String(r+1)),o.searchParams.delete("prev"),o.href}catch{return null}}const xh="ehx-autopager",_h="ehx-ap-host",ml="ehx-abg",bh="ehx-fw-fallback",xl="data-ehx-fw",p1='iframe[src*="juicyads"] { display: none !important; visibility: hidden !important; }',h1='html[data-ehx-fw="1"] #gdt, html[data-ehx-fw="1"] div.ido { max-width: none !important; margin-left: 16px !important; margin-right: 16px !important; }',f1=`
.ehx-ap-sep-cell {
  padding: 6px 0 !important;
  border: none !important;
  background: transparent !important;
}
.itg.gld > .ehx-ap-sep {
  grid-column: 1 / -1;
}
.ehx-ap-sentinel {
  width: 100%;
  height: 1px;
  pointer-events: none;
}
`,vh=`
.__P__-ap-sep {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  width: 100%;
  box-sizing: border-box;
  padding: 6px 12px;
  margin: 4px 0;
  border-radius: var(--__P__-radius);
  border: 1px solid var(--__P__-border);
  background: var(--__P__-card);
  color: var(--__P__-foreground);
  font-family: var(--__P__-font);
  font-size: 12px;
}

.__P__-ap-sep-link {
  color: var(--__P__-foreground);
  font-weight: 600;
  text-decoration: none;
  padding: 2px 6px;
  border-radius: 4px;
}

.__P__-ap-sep-link:hover {
  background: var(--__P__-accent);
  text-decoration: none;
}

.__P__-ap-sep-actions {
  display: inline-flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 4px;
}

.__P__-ap-btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 4px;
  height: 24px;
  padding: 0 8px;
  border-radius: 4px;
  border: 1px solid var(--__P__-border);
  background: var(--__P__-secondary);
  color: var(--__P__-secondary-foreground);
  font-family: var(--__P__-font);
  font-size: 11px;
  font-weight: 500;
  line-height: 1;
  cursor: pointer;
  transition: background-color 120ms ease, border-color 120ms ease;
}

.__P__-ap-btn:hover {
  background: var(--__P__-accent);
  color: var(--__P__-accent-foreground);
  border-color: var(--__P__-ring);
}

.__P__-ap-btn--primary {
  background: var(--__P__-primary);
  border-color: var(--__P__-primary);
  color: var(--__P__-primary-foreground);
}

.__P__-ap-btn--primary:hover {
  opacity: 0.9;
  background: var(--__P__-primary);
  color: var(--__P__-primary-foreground);
}

.__P__-ap-btn[hidden] {
  display: none;
}

.__P__-ap-pill {
  position: fixed;
  left: 12px;
  bottom: 12px;
  z-index: 80;
  display: inline-flex;
  align-items: center;
  gap: 6px;
  padding: 4px 8px;
  border-radius: var(--__P__-radius);
  border: 1px solid var(--__P__-border);
  background: var(--__P__-card);
  color: var(--__P__-foreground);
  box-shadow: var(--__P__-shadow);
  font-family: var(--__P__-font);
  font-size: 11px;
  line-height: 1.2;
  opacity: 0.85;
  transition: opacity 140ms ease;
  box-sizing: border-box;
}

.__P__-ap-pill:hover {
  opacity: 1;
}

.__P__-ap-pill-status {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  color: var(--__P__-muted-foreground);
  font-size: 11px;
  font-weight: 500;
  white-space: nowrap;
}

.__P__-ap-dot {
  width: 7px;
  height: 7px;
  border-radius: 999px;
  background: var(--__P__-muted-foreground);
  flex: 0 0 auto;
}

.__P__-ap-dot--loading {
  background: var(--__P__-link, #3b82f6);
}

.__P__-ap-dot--paused {
  background: var(--__P__-warning, #f59e0b);
}

.__P__-ap-dot--done {
  background: var(--__P__-success, #22c55e);
}

.__P__-ap-pill-actions {
  display: inline-flex;
  align-items: center;
  gap: 4px;
}
`;function g1(){return document.head??document.documentElement}function _l(e,t){const n=g1();if(!n)return;let r=document.getElementById(e);r?(r.textContent!==t&&(r.textContent=t),document.head&&r.parentElement!==document.head&&document.head.appendChild(r)):(r=document.createElement("style"),r.id=e,r.textContent=t,n.appendChild(r))}function ja(){if(typeof document>"u")return;const e=tn(),t=document.documentElement;t&&(e.fullWidth?t.setAttribute(xl,"1"):t.removeAttribute(xl)),e.adsBeGone?_l(ml,p1):document.getElementById(ml)?.remove(),_l(bh,h1)}function yh(){typeof document>"u"||(document.documentElement?.removeAttribute(xl),document.getElementById(ml)?.remove(),document.getElementById(bh)?.remove())}function kt(e){try{const t=new URL(e,location.href);return t.hash="",t.href}catch{return e}}function m1(e){const t=e.tagName==="TABLE"?e:e.closest("table"),n=t?Array.from(t.querySelectorAll("tr")):[];let r=0;for(const o of n){let a=0;for(let s=0;s<o.children.length;s+=1){const i=o.children[s];a+=i&&typeof i.colSpan=="number"&&i.colSpan>0?i.colSpan:1}if(a>r&&(r=a),r>=4&&o.querySelector("th"))break}return r>0?r:4}function wh(e){window.dispatchEvent(new CustomEvent("ehx:page-appended",{detail:{pageNum:e}}))}function x1(){const e=tn();if(!e.infiniteList)return()=>{};const t=Wl(document);if(!t)return()=>{};const n=t,r=n==="t"?document.querySelector(".itg.gld"):document.querySelector("table.itg > tbody")??document.querySelector("table.itg");if(!r)return()=>{};const o=r;Vn({mode:"adopted"}),bt(xh,vh),_l(_h,f1);const a=n==="t"?o:o.closest("table")??o,s=m("div",{className:"ehx-ap-sentinel"});s.setAttribute("aria-hidden","true"),a.insertAdjacentElement("afterend",s);const i=new Set([kt(location.href)]),l=[],d=[],u=new Set;let c=hh(document,location.href),h=1,g=0,_=!1,f=!1,b=!c,v=!1,w=0,k=null,x=null,S=location.href,P=null,C=null,$=null;function I(){k!==null&&(window.clearTimeout(k),k=null)}function A(){x!==null&&(window.clearTimeout(x),x=null)}function O(){for(const R of l)R.link.textContent=`${p("ap.page")} ${R.pageNum}`,R.btnTop.textContent=p("ap.top"),R.btnPrev.textContent=p("ap.prev"),R.btnNext.textContent=p("ap.next"),R.btnBottom.textContent=p("ap.bottom"),R.btnPause.textContent=p(_?"ap.resume":"ap.pause"),R.btnPause.setAttribute("aria-pressed",String(_)),R.btnPause.classList.toggle("ehx-ap-btn--primary",_)}function W(R,Q){const se=m("a",{className:"ehx-ap-sep-link",href:Q},[`${p("ap.page")} ${R}`]),L=m("button",{type:"button",className:"ehx-ap-btn",onClick:()=>{window.scrollTo({top:0,behavior:"smooth"})}},[p("ap.top")]),N=m("button",{type:"button",className:"ehx-ap-btn",onClick:()=>{const ke=l.findIndex(De=>De.pageNum===R),ze=ke>0?l[ke-1]:void 0;ze?ze.wrapper.scrollIntoView({behavior:"smooth",block:"start"}):a.scrollIntoView({behavior:"smooth",block:"start"})}},[p("ap.prev")]),Y=m("button",{type:"button",className:"ehx-ap-btn",onClick:()=>{const ke=l.findIndex(De=>De.pageNum===R),ze=ke>=0?l[ke+1]:void 0;ze?ze.wrapper.scrollIntoView({behavior:"smooth",block:"start"}):window.scrollTo({top:document.documentElement.scrollHeight,behavior:"smooth"})}},[p("ap.next")]),te=m("button",{type:"button",className:"ehx-ap-btn",onClick:()=>{window.scrollTo({top:document.documentElement.scrollHeight,behavior:"smooth"})}},[p("ap.bottom")]),re=m("button",{type:"button",className:_?"ehx-ap-btn ehx-ap-btn--primary":"ehx-ap-btn",onClick:()=>{_=!_,O(),!_&&!b&&H()}},[p(_?"ap.resume":"ap.pause")]);re.setAttribute("aria-pressed",String(_));const ue=Xr([se,m("div",{className:"ehx-ap-sep-actions"},[L,N,Y,te,re])],{theme:"dark",className:"ehx-ap-sep"});ue.setAttribute("role","region"),ue.setAttribute("aria-label",`${p("ap.page")} ${R}`);let Ae=ue;if(n!=="t"){const ke=m("td",{className:"ehx-ap-sep-cell"},[ue]);ke.colSpan=m1(o),Ae=m("tr",{},[ke])}return{wrapper:Ae,bar:ue,link:se,btnTop:L,btnPrev:N,btnNext:Y,btnBottom:te,btnPause:re,pageNum:R}}function G(){const R=tn();return R.maxPages>0&&g>=R.maxPages}function de(R){if(!tn().prefetchNext||v||_||b||G()||document.hidden||Ct())return;const se=kt(R);i.has(se)||P&&kt(P.url)===se||C!==R&&(C=R,$=ut({url:R,priority:2}).then(L=>{if(v||L.status<200||L.status>=300)return null;const N={url:R,html:L.text};return C===R&&(P=N),N}).catch(()=>null).finally(()=>{C===R&&(C=null,$=null)}))}let X=null;if(e.liveUrlUpdate&&typeof IntersectionObserver<"u"){const R=new Set,Q=()=>{if(x=null,v||R.size===0)return;let L=null;for(const Y of R){if(!Y.isConnected){R.delete(Y);continue}const te=Y.getBoundingClientRect();if(te.bottom<0)continue;const re=Y.getAttribute("href")??"";(!L||te.top<L.top)&&(L={el:Y,top:te.top,href:re})}if(!L)return;const N=u1(L.href,location.href);if(N&&N!==S){S=N;try{history.replaceState(null,"",N)}catch{}}};X=new IntersectionObserver(L=>{for(const N of L)N.isIntersecting?R.add(N.target):R.delete(N.target);x===null&&(x=window.setTimeout(Q,200))},{threshold:.1});const se=L=>{if(!X)return;const N=L.querySelectorAll('a[href*="/g/"]');for(let Y=0;Y<N.length;Y+=1){const te=N[Y];!te||u.has(te)||(u.add(te),X.observe(te))}};se(o),o.__ehxObserveLinks=se}function Z(R){const Q=o.__ehxObserveLinks;Q&&Q(R)}async function ne(R){const Q=kt(R);if(P&&kt(P.url)===Q){const L=P.html;return P=null,L}if(C===R&&$){const L=await $;if(L&&kt(L.url)===Q)return P=null,L.html}const se=await ut({url:R,priority:4});return se.status<200||se.status>=300?null:se.text}let V=!1;async function T(){if(v||_||f||b||!c||document.hidden||Ct())return;if(G()){b=!0;return}const R=tn(),Q=Math.max(0,R.delayMs-(Date.now()-w));if(Q>0){k===null&&(k=window.setTimeout(()=>{k=null,T()},Q));return}const se=c,L=kt(se);if(i.has(L)){b=!0;return}f=!0,i.add(L);try{const N=await ne(se);if(v)return;if(!N){b=!0;return}const Y=ln(N),te=d1(Y,n);if(te.length===0){b=!0;return}h+=1,g+=1;const re=W(h,se);l.push(re),o.appendChild(re.wrapper);for(const ue of te){const Ae=document.importNode(ue,!0);o.appendChild(Ae),d.push(Ae),Z(Ae)}c=hh(Y,se),(!c||i.has(kt(c))||G())&&(b=!0),wh(h),!b&&c&&de(c)}catch{i.delete(L),_=!0,O()}finally{f=!1,w=Date.now(),V&&!_&&!b&&!v&&H()}}function H(){if(!(v||_||f||b||!c)){if(G()){b=!0;return}T()}}let oe=null;typeof IntersectionObserver<"u"&&(oe=new IntersectionObserver(R=>{for(const Q of R)V=Q.isIntersecting,Q.isIntersecting&&H()},{rootMargin:"0px 0px 600px 0px"}),oe.observe(s)),c&&!b&&e.prefetchNext&&de(c);const y=no(O),q=ls(()=>{Ct()&&(_=!0,I(),O())}),z=()=>{!document.hidden&&V&&!_&&!b&&!v&&H()};return document.addEventListener("visibilitychange",z),()=>{v=!0,I(),A(),y(),q(),document.removeEventListener("visibilitychange",z),oe?.disconnect(),X?.disconnect(),delete o.__ehxObserveLinks,s.remove();for(const R of l)R.wrapper.remove();for(const R of d)R.remove();document.getElementById(_h)?.remove()}}function _1(){const e=tn();if(!e.moreThumbs&&!e.commentPauseControl)return()=>{};const t=document.querySelector("#gdt");if(!t)return()=>{};const n=document.querySelector("table.ptb"),r=new Set([kt(location.href)]),o=[];let a=fh(document,location.href),s=gh(document).length,i=gl(document);const l=document.querySelector("p.gpc")?.textContent??"",u=/of\s+([\d,]+)/i.exec(l)?.[1]??"";let c=1,h=0,g=mh(location.hash),_=!1,f=!e.moreThumbs||!a,b=!1,v=0,w=null,k=null,x=null,S=null,P=null;function C(){w!==null&&(window.clearTimeout(w),w=null)}let $=null,I=null,A=null,O=null,W=null;function G(){if(!$||!I||!A||!O||!W)return;I.classList.remove("ehx-ap-dot--loading","ehx-ap-dot--paused","ehx-ap-dot--done");let N="";_?(I.classList.add("ehx-ap-dot--loading"),N=p("ap.loading")):g?(I.classList.add("ehx-ap-dot--paused"),N=p("ap.paused")):f?(I.classList.add("ehx-ap-dot--done"),N=p("ap.done")):N=p("ap.loading"),A.textContent=`${N} (${s})`,O.textContent=`${p("ap.comments")} (${i}) ↓`,W.textContent=`${p("ap.resume")} ↑`,W.hidden=!g}if(e.commentPauseControl){Vn({mode:"adopted"}),bt(xh,vh);const N=It();I=m("span",{className:"ehx-ap-dot"}),A=m("span",{});const Y=m("span",{className:"ehx-ap-pill-status"},[I,A]);Y.setAttribute("aria-live","polite"),O=m("button",{type:"button",className:"ehx-ap-btn",onClick:()=>{q()}},[`${p("ap.comments")} (${i}) ↓`]),W=m("button",{type:"button",className:"ehx-ap-btn ehx-ap-btn--primary",hidden:!g,onClick:()=>{z()}},[`${p("ap.resume")} ↑`]),$=m("div",{className:"ehx-ap-pill"},[Y,m("div",{className:"ehx-ap-pill-actions"},[O,W])]),$.setAttribute("role","status"),$.setAttribute("aria-label",p("mod.gallery.autopager.name")),N.appendChild($),G()}function de(){const N=tn();return N.maxPages>0&&h>=N.maxPages}function X(N){const Y=tn();if(!Y.moreThumbs||!Y.prefetchNext||b||g||f||de()||document.hidden||Ct())return;const te=kt(N);r.has(te)||x&&kt(x.url)===te||S!==N&&(S=N,P=ut({url:N,priority:2}).then(re=>{if(b||re.status<200||re.status>=300)return null;const ue={url:N,html:re.text};return S===N&&(x=ue),ue}).catch(()=>null).finally(()=>{S===N&&(S=null,P=null)}))}async function Z(N){const Y=kt(N);if(x&&kt(x.url)===Y){const re=x.html;return x=null,re}if(S===N&&P){const re=await P;if(re&&kt(re.url)===Y)return x=null,re.html}const te=await ut({url:N,priority:4});return te.status<200||te.status>=300?null:te.text}function ne(N){if(!t)return;const Y=t.querySelector(":scope > .c");for(const te of N){const re=document.importNode(te,!0);Y?t.insertBefore(re,Y):t.appendChild(re),o.push(re)}}let V=!1;async function T(){if(!e.moreThumbs||b||g||_||f||!a||document.hidden||Ct())return;if(de()){f=!0,G();return}const N=tn(),Y=Math.max(0,N.delayMs-(Date.now()-v));if(Y>0){w===null&&(w=window.setTimeout(()=>{w=null,T()},Y));return}const te=a,re=kt(te);if(r.has(re)){f=!0,G();return}_=!0,r.add(re),G();const ue=(async()=>{try{const Ae=await Z(te);if(b)return;if(!Ae){f=!0;return}const ke=ln(Ae),ze=gh(ke);if(ze.length===0){f=!0;return}ne(ze),c+=1,h+=1,s+=ze.length,i=gl(document);const De=document.querySelector(".ehx-gtoolbar-count");De&&u&&(De.textContent=`Showing 1 - ${s} of ${u} images`),a=fh(ke,te),(!a||r.has(kt(a))||de())&&(f=!0),wh(c),!f&&a&&!g&&X(a)}catch{r.delete(re),g=!0}finally{_=!1,k=null,v=Date.now(),G(),V&&!g&&!f&&!b&&T()}})();k=ue,await ue}let H=null;function oe(){!e.moreThumbs||!n||H||typeof IntersectionObserver>"u"||(H=new IntersectionObserver(N=>{for(const Y of N)V=Y.isIntersecting,Y.isIntersecting&&T()},{rootMargin:"0px 0px 400px 0px"}),H.observe(n))}function y(){H&&(H.disconnect(),H=null),V=!1}async function q(){g=!0,C(),y(),G(),k&&await k,!b&&(i=gl(document),G(),document.getElementById("cdiv")?.scrollIntoView({behavior:"smooth",block:"start"}))}function z(){g=!1,G(),t?.scrollIntoView({behavior:"smooth",block:"start"}),f||(oe(),a&&X(a))}function R(){mh(location.hash)&&(g=!0,C(),y(),G())}window.addEventListener("hashchange",R);const Q=no(G),se=ls(()=>{Ct()&&(g=!0,C(),G())}),L=()=>{!document.hidden&&V&&!g&&!f&&!b&&T()};return document.addEventListener("visibilitychange",L),e.moreThumbs&&!g&&!f&&(oe(),a&&e.prefetchNext&&X(a)),()=>{b=!0,C(),y(),window.removeEventListener("hashchange",R),Q(),se(),document.removeEventListener("visibilitychange",L);for(const N of o)N.remove();$?.remove()}}let Tn=null;function b1(){Tn&&(Tn(),Tn=null),yh()}const v1={id:fl,name:()=>p("mod.gallery.autopager.name"),description:()=>p("mod.gallery.autopager.desc"),sites:["exhentai","ehentai"],pages:["galleryList","favorites","galleryDetail"],defaultEnabled:!0,early(){ja()},mount(e){Tn&&(Tn(),Tn=null),ja();const t=Vl(e.page)?x1():e.page==="galleryDetail"?_1():()=>{};Tn=t,e.onCleanup(()=>{Tn===t&&(Tn=null),t(),yh()})},unmount(){b1()}},kh="core.translate",Ph="settings",Wa=[{value:"auto",name:"Auto",code:""},{value:"russian",name:"Russian",code:"ru"},{value:"english",name:"English",code:"en"},{value:"ukrainian",name:"Ukrainian",code:"uk"},{value:"chinese",name:"Chinese (Simplified)",code:"zh-CN"},{value:"chinese_traditional",name:"Chinese (Traditional)",code:"zh-TW"},{value:"japanese",name:"Japanese",code:"ja"},{value:"korean",name:"Korean",code:"ko"},{value:"german",name:"German",code:"de"},{value:"french",name:"French",code:"fr"},{value:"spanish",name:"Spanish",code:"es"},{value:"portuguese",name:"Portuguese",code:"pt"},{value:"italian",name:"Italian",code:"it"},{value:"polish",name:"Polish",code:"pl"},{value:"turkish",name:"Turkish",code:"tr"},{value:"vietnamese",name:"Vietnamese",code:"vi"},{value:"indonesian",name:"Indonesian",code:"id"},{value:"thai",name:"Thai",code:"th"},{value:"arabic",name:"Arabic",code:"ar"}],Sh=["google","yandex","lara","deeplfree","openai","gemini","deepl"],Ch=[{id:"openai",name:"OpenAI",baseUrl:"https://api.openai.com/v1",model:"gpt-4o-mini"},{id:"gemini",name:"Google Gemini",baseUrl:"https://generativelanguage.googleapis.com/v1beta/openai",model:"gemini-2.5-flash"},{id:"openrouter",name:"OpenRouter",baseUrl:"https://openrouter.ai/api/v1",model:"google/gemini-2.5-flash"},{id:"deepseek",name:"DeepSeek",baseUrl:"https://api.deepseek.com/v1",model:"deepseek-chat"},{id:"groq",name:"Groq",baseUrl:"https://api.groq.com/openai/v1",model:"llama-3.3-70b-versatile"},{id:"mistral",name:"Mistral",baseUrl:"https://api.mistral.ai/v1",model:"mistral-small-latest"},{id:"ollama",name:"Ollama (local)",baseUrl:"http://localhost:11434/v1",model:""},{id:"lmstudio",name:"LM Studio (local)",baseUrl:"http://localhost:1234/v1",model:""}],Ln={provider:"google",language:"ru",fallback:!0,fallbackOrder:"yandex,lara,deeplfree",openaiBaseUrl:"https://api.openai.com/v1",openaiApiKey:"",openaiModel:"gpt-4o-mini",geminiApiKey:"",geminiModel:"gemini-2.5-flash",deeplApiKey:"",deeplTier:"free"},y1=new Set(["none",...Sh]);function Eh(e){if(!e||typeof e!="object")return{...Ln};const t=e,n=a=>typeof t[a]=="string"?t[a].trim():String(Ln[a]),r=typeof t.provider=="string"&&y1.has(t.provider)?t.provider:Ln.provider,o=t.deeplTier==="pro"?"pro":"free";return{provider:r,language:n("language")||Ln.language,fallback:typeof t.fallback=="boolean"?t.fallback:Ln.fallback,fallbackOrder:n("fallbackOrder"),openaiBaseUrl:n("openaiBaseUrl")||Ln.openaiBaseUrl,openaiApiKey:n("openaiApiKey"),openaiModel:n("openaiModel")||Ln.openaiModel,geminiApiKey:n("geminiApiKey"),geminiModel:n("geminiModel")||Ln.geminiModel,deeplApiKey:n("deeplApiKey"),deeplTier:o}}function bl(){const e=Kt(kh,Ph,Ln);return Eh(e)}function Ut(e){const t=Eh({...bl(),...e});return Tt(kh,Ph,t),t}const w1=e=>["google","yandex","lara","deeplfree"].includes(e);function k1(e,t){switch(e){case"gemini":return!!t.geminiApiKey;case"deepl":return!!t.deeplApiKey;case"openai":return!!(t.openaiBaseUrl&&t.openaiModel);default:return w1(e)}}function P1(e){const t=String(e.fallbackOrder||"").split(",").map(n=>n.trim());return[...new Set(t)].filter(n=>Sh.includes(n))}function S1(e){if(e.provider==="none")return[];const t=[e.provider,...e.fallback?P1(e):[]];return[...new Set(t)].filter(n=>k1(n,e))}function Th(e){const t=(e||"").trim().toLowerCase(),n=Wa.find(o=>o.code&&(o.code.toLowerCase()===t||o.value===t));if(n)return n;const r=typeof navigator<"u"?[...navigator.languages||[],navigator.language]:["en"];for(const o of r){if(!o)continue;const a=o.toLowerCase().split(/[-_]/),s=a[0]==="zh"?a.some(l=>["hant","tw","hk","mo"].includes(l))?"zh-TW":"zh-CN":a[0],i=Wa.find(l=>l.code===s);if(i)return i}return Wa.find(o=>o.code==="en")}const C1="https://translate-pa.googleapis.com/v1/translateHtml",E1="AIzaSyATBXajvzQLTDHEQbcpq0Ihe0vWDHmO520",T1="https://browser.translate.yandex.net/api/v1/tr.json/translate",L1="Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/148.0.0.0 YaBrowser/26.6.0.0 Safari/537.36",$1="https://webapi.laratranslate.com/translate",M1="https://oneshot-free.www.deepl.com/v1/translate",A1=4500,N1=1500,I1=4e3,z1=100,R1=200,Br=15e3,vl=12e4,D1={amp:"&",lt:"<",gt:">",quot:'"',apos:"'",nbsp:" "},Lo=new Map,O1=e=>e.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;");function B1(e){return e.replace(/&(#x[0-9a-f]+|#\d+|[a-z]+);/gi,(t,n)=>{if(n[0]==="#"){const r=n[1]?.toLowerCase()==="x",o=Number.parseInt(r?n.slice(2):n.slice(1),r?16:10);return o>=0&&o<=1114111?String.fromCodePoint(o):t}return D1[n.toLowerCase()]??t})}const Lh=e=>`You are a professional translator. Translate the text from the user into ${e}. Preserve line breaks, formatting, URLs, names and emoji. Reply with the translation only, without explanations or quotes.`;function H1(e,t){const n=[];let r=e;for(;r.length>t;){const o=r.slice(0,t);let a=o.lastIndexOf(`
`)+1;for(const s of[/[.!?。！？]+\s*/g,/\s+/g]){if(a)break;const i=[...o.matchAll(s)].pop();i&&i.index!==void 0&&(a=i.index+i[0].length)}a||(a=/[\uD800-\uDBFF]$/.test(o)?t-1:t),n.push(r.slice(0,a)),r=r.slice(a)}return r&&n.push(r),n}async function $h(e,t){const n=e.split(`
`),r=n.map((o,a)=>({line:o,index:a})).filter(({line:o})=>o.trim().length>0);for(let o=0;o<r.length;){let a=o,s=0;for(;a<r.length&&a-o<z1&&(a===o||s+(r[a]?.line.length??0)<=I1);)s+=r[a]?.line.length??0,a+=1;const i=r.slice(o,a),l=await t(i.map(({line:d})=>d));i.forEach(({index:d},u)=>{const c=l[u];c&&(n[d]=c)}),o=a}return n.join(`
`)}async function Mh(e,t,n){let r="";for(const o of H1(e,t)){const a=o.trim();if(!a){r+=o;continue}const s=o.indexOf(a);r+=o.slice(0,s)+(await n(a)).trim()+o.slice(s+a.length)}return r}async function F1(e,t,n=Br){const r=await Wt({method:"POST",url:C1,headers:{"Content-Type":"application/json+protobuf","X-Goog-API-Key":E1},data:JSON.stringify([[e.map(O1),"auto",t],"wt_lib"]),withCredentials:!1,timeout:n}),o=JSON.parse(r.responseText),a=Array.isArray(o)?o[0]:null;if(!Array.isArray(a))throw new Error("Unexpected response from Google Translate");return a.map(s=>B1(String(s??"")))}async function U1(e,t,n=Br){const r=t.split("-")[0]||t,o=await Wt({method:"POST",url:`${T1}?srv=browser_video_translation&lang=${encodeURIComponent(r)}`,headers:{"Content-Type":"application/x-www-form-urlencoded","User-Agent":L1},data:new URLSearchParams(e.map(s=>["text",s])).toString(),withCredentials:!1,timeout:n}),a=JSON.parse(o.responseText);if(a?.code!==200||!Array.isArray(a.text))throw new Error(a?.message||`Yandex Translate error ${a?.code}`);return a.text.map(s=>String(s??""))}async function q1(e,t,n=Br){const o=await Wt({method:"POST",url:$1,headers:{Accept:"application/json","Content-Type":"application/json"},data:JSON.stringify({q:e,source:"",target:t==="zh-CN"?"zh-Hans":t==="zh-TW"?"zh-Hant":t,instructions:[]}),withCredentials:!1,timeout:n}),a=JSON.parse(o.responseText),s=a?.content?.translation;if(typeof s!="string"||!s)throw new Error(a?.error?.message||"Unexpected response from Lara");return s}const j1={en:"en-US",pt:"pt-PT","zh-CN":"zh-Hans","zh-TW":"zh-Hant"};async function W1(e,t,n=Br){if(t==="th")throw new Error("Thai is not supported by DeepL Free");const r=await Wt({method:"POST",url:M1,headers:{"Content-Type":"application/json"},data:JSON.stringify({text:[e],target_lang:j1[t]??t,usage_type:"translate"}),withCredentials:!1,timeout:n}),o=JSON.parse(r.responseText),a=o?.translations?.[0]?.text;if(typeof a!="string"||!a)throw new Error(o?.message||"Unexpected response from DeepL Free");return a}function K1(e){const t=e.toUpperCase();return t==="EN"?"EN-US":t==="PT"?"PT-PT":t.startsWith("ZH")?t==="ZH-TW"?"ZH-HANT":"ZH-HANS":t}async function V1(e,t,n,r=Br){if(!n.deeplApiKey)throw new Error("DeepL API key is missing");const o=n.deeplTier==="pro"?"https://api.deepl.com":"https://api-free.deepl.com",a=await Wt({method:"POST",url:`${o}/v2/translate`,headers:{Authorization:`DeepL-Auth-Key ${n.deeplApiKey}`,"Content-Type":"application/json"},data:JSON.stringify({text:[e],target_lang:K1(t)}),withCredentials:!1,timeout:r}),i=JSON.parse(a.responseText)?.translations?.[0]?.text;if(!i)throw new Error("Invalid response from DeepL API");return i.trim()}async function G1(e,t,n,r=vl){if(!n.geminiApiKey)throw new Error("Gemini API key is missing");const o=n.geminiModel||"gemini-2.5-flash",a=await Wt({method:"POST",url:`https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(o)}:generateContent`,headers:{"Content-Type":"application/json","x-goog-api-key":n.geminiApiKey},data:JSON.stringify({systemInstruction:{parts:[{text:Lh(t)}]},contents:[{role:"user",parts:[{text:e}]}]}),withCredentials:!1,timeout:r}),i=JSON.parse(a.responseText)?.candidates?.[0]?.content?.parts?.map(l=>l.text||"").join("");if(!i)throw new Error("Invalid response from Gemini API");return i.trim()}async function Y1(e,t,n,r=vl){const o=(n.openaiBaseUrl||"").trim().replace(/\/+$/,"");if(!o)throw new Error("OpenAI base URL is missing");if(!n.openaiModel)throw new Error("OpenAI model is missing");const a={"Content-Type":"application/json"};n.openaiApiKey&&(a.Authorization=`Bearer ${n.openaiApiKey}`);const s=await Wt({method:"POST",url:`${o}/chat/completions`,headers:a,data:JSON.stringify({model:n.openaiModel,temperature:.2,messages:[{role:"system",content:Lh(t)},{role:"user",content:e}]}),withCredentials:!1,timeout:r}),l=JSON.parse(s.responseText)?.choices?.[0]?.message?.content;if(typeof l!="string"||!l.trim())throw new Error("Invalid response from OpenAI-compatible API");return l.replace(/^\s*<think>[\s\S]*?<\/think>/i,"").trim()}function X1(e,t,n,r){const o=Th(r||n.language),a=e==="openai"||e==="gemini"?vl:Br;switch(e){case"google":return $h(t,s=>F1(s,o.code,a));case"yandex":return $h(t,s=>U1(s,o.code,a));case"lara":return Mh(t,A1,s=>q1(s,o.code,a));case"deeplfree":return Mh(t,N1,s=>W1(s,o.code,a));case"deepl":return V1(t,o.code,n,a);case"gemini":return G1(t,o.name,n,a);case"openai":return Y1(t,o.name,n,a)}}async function J1(e,t){const n=e.trim();if(!n)return e;const r=bl(),o=S1(r);if(o.length===0)throw new Error("No translation provider is configured");const a=Th(t),s=`${o.join(",")}\0${a.code}\0${n}`,i=Lo.get(s);if(i)return i;const l=[];for(const d of o)try{const u=await X1(d,e,r,a.code);if(u.trim()){if(Lo.size>=R1){const c=Lo.keys().next();c.done||Lo.delete(c.value)}return Lo.set(s,u),u}l.push(`${d}: empty response`)}catch(u){l.push(`${d}: ${u instanceof Error?u.message:String(u)}`)}throw new Error(l.join("; ")||"Translation failed")}const yl="data-ehx-linkified",Z1=new Set(["A","SCRIPT","STYLE","CODE","PRE","TEXTAREA"]);function Ah(e){if(!e)return Number.NaN;const t=e.replace(/[^\d]/g,"");return t?Number.parseInt(t,10):Number.NaN}function Q1(e){switch(e){case"masterwork":return p("enh.tierMasterwork");case"excellent":return p("enh.tierExcellent");case"good":return p("enh.tierGood");case"average":return p("enh.tierAverage");case"low":return p("enh.tierLow")}}function ew(e){switch(e){case"masterwork":case"excellent":return"success";case"good":return"default";case"average":return"warning";case"low":return"destructive"}}function tw(e){const t=[],n=[],r=[],o=[];let a=null;const s=Array.from(document.querySelectorAll(".c1"));for(const i of s){const l=i.querySelector(".c2"),d=i.querySelector(".c6");if(!l||!d||l.querySelector('[data-ehx-cmt-tr="1"]'))continue;const u=(d.innerText||d.textContent||"").trim();if(!u)continue;const c=document.createElement("button");c.type="button",c.className="ehx-cmt-translate-btn",c.dataset.ehxCmtTr="1",c.textContent=p("comment.translate");let h=null,g=!1;c.addEventListener("click",()=>{if(g)return;if(h){h.hidden=!h.hidden,c.textContent=h.hidden?p("comment.translate"):p("comment.showOriginal");return}const f=Jt().lensTargetLang||"ru";g=!0,c.disabled=!0,c.textContent=p("comment.translating"),J1(u,f).then(b=>{const v=document.createElement("div");v.className="ehx-cmt-translated";const w=document.createElement("div");w.className="ehx-cmt-translated-head",w.textContent=`${p("comment.translatedTo")} ${f.toUpperCase()}`;const k=document.createElement("div");k.textContent=b,v.append(w,k),d.insertAdjacentElement("afterend",v),h=v,o.push(v),c.textContent=p("comment.showOriginal")}).catch(()=>{c.textContent=p("comment.translateError")}).finally(()=>{g=!1,c.disabled=!1})});const _=l.querySelector(".c4")||l.querySelector(".c5");_?l.insertBefore(c,_):l.appendChild(c),o.push(c)}if(e.commentUrlLinks){const i=Array.from(document.querySelectorAll(".c6"));for(const l of i){if(l.hasAttribute(yl))continue;l.setAttribute(yl,"1"),n.push(l);const d=document.createTreeWalker(l,NodeFilter.SHOW_TEXT),u=[];let c;for(;c=d.nextNode();){if(!(c instanceof Text)||!c.nodeValue||!/https?:\/\//i.test(c.nodeValue))continue;let h=c.parentElement,g=!1;for(;h&&h!==l;){if(Z1.has(h.tagName)){g=!0;break}h=h.parentElement}g||u.push(c)}for(const h of u){const g=h.parentNode;if(!g)continue;const _=by(h.nodeValue??"");if(!_.some(v=>v.type==="url"))continue;const f=[],b=document.createDocumentFragment();for(const v of _)if(v.type==="url"){const w=document.createElement("a");w.href=v.value,w.textContent=v.value,w.target="_blank",w.rel="noopener noreferrer",f.push(w),b.appendChild(w)}else{const w=document.createTextNode(v.value);f.push(w),b.appendChild(w)}g.replaceChild(b,h),t.push({parent:g,original:h,inserted:f})}}}if(e.commentHideUsers.trim()||e.commentHideKeywords.trim()){const i=Array.from(document.querySelectorAll(".c1"));for(const l of i){const d=l.querySelector(".c3 a")?.textContent??l.querySelector(".c3")?.textContent??"",u=l.querySelector(".c6")?.textContent??"";xy(d,u,e.commentHideUsers,e.commentHideKeywords)&&(r.push({node:l,prevDisplay:l.style.display}),l.style.display="none")}}if(e.alternativeRating&&!document.querySelector('.ehx-hero, div.gm[data-ehx-replaced="1"]')){const i=Ah(document.getElementById("favcount")?.textContent),l=Ah(document.getElementById("rating_count")?.textContent),d=document.getElementById("rating_label"),u=$p(i,l);if(d&&u){const c=u.ratio.toFixed(u.ratio>=10?1:2),h=`${Q1(u.tier)} · ${c}x`,g=hn({text:h,variant:ew(u.tier),title:`Favs / Ratings = ${i} / ${l} (${c})`});a=Xr([g],{theme:"dark"}),a.style.display="flex",a.style.justifyContent="center",a.style.marginTop="6px",(document.getElementById("gdr")??d.closest("table")?.parentElement??d.parentElement)?.appendChild(a)}}return()=>{for(const i of t){if(!i.parent.isConnected)continue;const l=i.inserted[0];if(!(!l||l.parentNode!==i.parent)){i.parent.insertBefore(i.original,l);for(const d of i.inserted)d.parentNode===i.parent&&i.parent.removeChild(d)}}for(const i of n)i.removeAttribute(yl);for(const i of r)i.node.style.display=i.prevDisplay;for(const i of o)i.remove();a?.remove(),a=null}}const nw="ehx-enh-hover",sr=12,rw=.4,ow=4,aw=`
.__P__-hp-box {
  position: fixed;
  z-index: 80;
  display: flex;
  flex-direction: column;
  width: 340px;
  height: 440px;
  max-width: calc(100vw - 24px);
  max-height: calc(100vh - 24px);
  border-radius: var(--__P__-radius);
  border: 1px solid var(--__P__-border);
  background: var(--__P__-popover);
  box-shadow: var(--__P__-shadow);
  overflow: hidden;
  cursor: grab;
  user-select: none;
  box-sizing: border-box;
}

.__P__-hp-box[hidden] {
  display: none;
}

.__P__-hp-box--drag {
  cursor: grabbing;
}

.__P__-hp-img {
  width: 100%;
  height: 100%;
  object-fit: contain;
  display: block;
  pointer-events: none;
  background: var(--__P__-background);
}

.__P__-hp-img--cover {
  object-fit: cover;
}

.__P__-hp-hud {
  position: absolute;
  right: 6px;
  bottom: 6px;
  padding: 2px 6px;
  border-radius: 4px;
  background: color-mix(in srgb, var(--__P__-background) 85%, transparent);
  color: var(--__P__-foreground);
  font-family: var(--__P__-font);
  font-size: 10px;
  font-weight: 600;
  pointer-events: none;
}
`;function iw(e){const t=e.closest(".gl1t, #gdt > a, #gdt > div");if(!t)return null;const n=e instanceof HTMLImageElement?e:t.querySelector("img");if(n){const o=n.currentSrc||n.getAttribute("src")||"";if(o)return{src:o,host:t}}const r=t.matches('[style*="background"]')?t:t.querySelector('[style*="background"]');if(r){const a=(r.style.backgroundImage||r.style.background||"").match(/url\(["']?([^"')]+)["']?\)/i);if(a?.[1])return{src:a[1],host:t}}return null}function sw(e){bt(nw,aw);const t=It(),n=m("img",{className:"ehx-hp-img",alt:""}),r=m("div",{className:"ehx-hp-hud"}),o=m("div",{className:"ehx-hp-box",hidden:!0},[n,r]);t.appendChild(o);let a=null,s=null,i=null,l=!1,d=!1,u=1,c=340,h=440,g=0,_=0,f=0,b=0,v=!1,w=0,k=0,x=0,S=0,P=!1;const C=()=>{const z=Math.round(u*100);r.textContent=`${z}% · ${d?"Cover":"Contain"}`},$=()=>{const z=Math.max(120,window.innerWidth-sr*2),R=Math.max(120,window.innerHeight-sr*2),Q=Math.min(z,Math.max(160,Math.round(c*u))),se=Math.min(R,Math.max(160,Math.round(h*u))),L=Math.max(sr,Math.min(g,window.innerWidth-Q-sr)),N=Math.max(sr,Math.min(_,window.innerHeight-se-sr));o.style.width=`${Q}px`,o.style.height=`${se}px`,o.style.left=`${Math.round(L)}px`,o.style.top=`${Math.round(N)}px`,g=L,_=N,C()},I=(z,R)=>{const se=Math.round(c*u),L=Math.round(h*u);g=z+18+se<window.innerWidth-sr?z+18:z-18-se,_=R-Math.round(L/2),$()},A=()=>{a!==null&&(window.clearTimeout(a),a=null),s!==null&&(window.clearTimeout(s),s=null)},O=()=>{A(),l=!1,i=null,v=!1,o.classList.remove("ehx-hp-box--drag"),o.hidden=!0},W=(z,R)=>{i=R,u=1,d=!1,n.classList.remove("ehx-hp-img--cover"),n.src=z,o.hidden=!1,l=!0,I(f,b)},G=z=>{const R=z.target;if(!R)return;const Q=iw(R);if(!Q)return;if(Q.host===i&&l){s!==null&&(window.clearTimeout(s),s=null);return}if(Q.host===i&&a!==null)return;A(),i=Q.host,f=z.clientX,b=z.clientY;const se=Math.max(0,e.hoverPreviewDelayMs);a=window.setTimeout(()=>{a=null,W(Q.src,Q.host)},se)},de=z=>{f=z.clientX,b=z.clientY},X=z=>{if(!i)return;const R=z.relatedTarget;if(!(R&&i.contains(R))&&!P){if(!l){A(),i=null;return}s!==null&&window.clearTimeout(s),s=window.setTimeout(()=>{P||O()},120)}},Z=z=>{if(!l)return;z.preventDefault();const R=z.deltaY<0?1:-1;u=Math.max(rw,Math.min(ow,u*Math.pow(1.2,R))),$()},ne=z=>{if(l){if(z.key==="Escape"){z.preventDefault(),O();return}if(z.code==="Space"||z.key===" "){const R=document.activeElement;if(R instanceof HTMLInputElement||R instanceof HTMLTextAreaElement||R instanceof HTMLSelectElement||R instanceof HTMLElement&&R.isContentEditable)return;z.preventDefault(),d=!d,n.classList.toggle("ehx-hp-img--cover",d),C()}}},V=()=>{P=!0,s!==null&&(window.clearTimeout(s),s=null)},T=()=>{P=!1,l&&!v&&O()},H=z=>{z.button!==0||!l||(z.preventDefault(),v=!0,w=z.clientX,k=z.clientY,x=g,S=_,o.classList.add("ehx-hp-box--drag"),o.setPointerCapture?.(z.pointerId))},oe=z=>{v&&(g=x+(z.clientX-w),_=S+(z.clientY-k),$())},y=z=>{v&&(v=!1,o.classList.remove("ehx-hp-box--drag"),o.releasePointerCapture?.(z.pointerId))},q=()=>{if(!l||n.naturalWidth<=0||n.naturalHeight<=0)return;const z=n.naturalWidth/n.naturalHeight;z>=1?(c=Math.min(480,Math.max(300,Math.round(320*z))),h=Math.round(c/z)):(h=Math.min(520,Math.max(320,440)),c=Math.round(h*z)),$()};return n.addEventListener("load",q),o.addEventListener("mouseenter",V),o.addEventListener("mouseleave",T),o.addEventListener("pointerdown",H),o.addEventListener("pointermove",oe),o.addEventListener("pointerup",y),o.addEventListener("pointercancel",y),document.addEventListener("mouseover",G,!0),document.addEventListener("mousemove",de,!0),document.addEventListener("mouseout",X,!0),document.addEventListener("keydown",ne,!0),window.addEventListener("wheel",Z,{passive:!1}),()=>{O(),n.removeEventListener("load",q),o.removeEventListener("mouseenter",V),o.removeEventListener("mouseleave",T),o.removeEventListener("pointerdown",H),o.removeEventListener("pointermove",oe),o.removeEventListener("pointerup",y),o.removeEventListener("pointercancel",y),document.removeEventListener("mouseover",G,!0),document.removeEventListener("mousemove",de,!0),document.removeEventListener("mouseout",X,!0),document.removeEventListener("keydown",ne,!0),window.removeEventListener("wheel",Z),o.remove()}}const lw="ehx-enh-mpv-light",cw="ehx-enh-mpv-shadow",$o="data-ehx-mpv-fit",dw=`
html[${$o}="height"] #pane_images img {
  max-height: 100vh !important;
  width: auto !important;
  max-width: 100vw !important;
  object-fit: contain;
}

html[${$o}="width"] #pane_images img {
  width: 100% !important;
  max-width: 100vw !important;
  height: auto !important;
}

html[data-ehx-mpv-zoom="custom"] #pane_images img {
  width: calc(var(--ehx-mpv-zoom, 100) * 1%) !important;
  max-width: none !important;
  max-height: none !important;
  height: auto !important;
}

#bar3 {
  opacity: 0.14;
  transition: opacity 160ms ease;
}

#bar3:hover,
#bar3:focus-within {
  opacity: 1;
}

#pane_thumbs {
  opacity: 0.2;
  transition: opacity 160ms ease;
}

#pane_thumbs:hover,
#pane_thumbs:focus-within {
  opacity: 1;
}
`,uw=`
.__P__-mpv-bar {
  position: fixed;
  left: 50%;
  bottom: 14px;
  transform: translateX(-50%);
  z-index: 75;
  display: inline-flex;
  align-items: center;
  gap: 6px;
  padding: 5px 8px;
  border-radius: 999px;
  border: 1px solid var(--__P__-border);
  background: color-mix(in srgb, var(--__P__-card) 92%, transparent);
  color: var(--__P__-foreground);
  box-shadow: var(--__P__-shadow);
  font-family: var(--__P__-font);
  font-size: 12px;
  user-select: none;
}

.__P__-mpv-page {
  min-width: 60px;
  text-align: center;
  font-variant-numeric: tabular-nums;
  font-weight: 600;
  color: var(--__P__-foreground);
  cursor: pointer;
  padding: 2px 6px;
  border-radius: 6px;
}

.__P__-mpv-page:hover {
  background: var(--__P__-accent);
}

.__P__-mpv-jump-input {
  width: 56px;
  height: 24px;
  padding: 0 6px;
  border-radius: 6px;
  border: 1px solid var(--__P__-ring);
  background: var(--__P__-background);
  color: var(--__P__-foreground);
  font-size: 12px;
  text-align: center;
  font-variant-numeric: tabular-nums;
  outline: none;
}

.__P__-mpv-zoom-val {
  min-width: 40px;
  text-align: center;
  font-size: 11px;
  font-variant-numeric: tabular-nums;
  color: var(--__P__-muted-foreground);
  cursor: pointer;
}

.__P__-mpv-zoom-val:hover {
  color: var(--__P__-foreground);
}
`;function Hr(){const e=Array.from(document.querySelectorAll('#pane_images > .mi0, #pane_images > div[id^="image_"]'));return e.length>0?e:Array.from(document.querySelectorAll("#pane_images img"))}function Ka(e){if(e.length===0)return 0;const t=window.innerHeight*.35;let n=0,r=Number.POSITIVE_INFINITY;for(let o=0;o<e.length;o++){const a=e[o];if(!a)continue;const s=a.getBoundingClientRect(),i=Math.abs(s.top-t);if(s.top<=t&&s.bottom>=t)return o;i<r&&(r=i,n=o)}return n}function pw(e){if(!(e instanceof HTMLElement))return!1;const t=e.tagName;return t==="INPUT"||t==="TEXTAREA"||t==="SELECT"||e.isContentEditable}function hw(){bt(cw,uw);const e=It(),t=document.createElement("style");t.id=lw,t.textContent=dw,(document.head??document.documentElement).appendChild(t);let n="height",r=100,o=!0;const a=new Map;document.documentElement.setAttribute($o,n);const s=pt(location.href),i=s?Na(s.key):null;let l=null;const d=m("span",{className:"ehx-mpv-page",textContent:"1 / 1"});d.title=p("reader.jumpPrompt");const u=m("span",{className:"ehx-mpv-zoom-val",textContent:"100%"}),c=Z=>{r=Math.max(50,Math.min(200,Math.round(Z))),u.textContent=`${r}%`,r===100?(document.documentElement.removeAttribute("data-ehx-mpv-zoom"),document.documentElement.style.removeProperty("--ehx-mpv-zoom")):(document.documentElement.setAttribute("data-ehx-mpv-zoom","custom"),document.documentElement.style.setProperty("--ehx-mpv-zoom",String(r)))};u.addEventListener("click",()=>c(100));const h=ce({label:"-",variant:"ghost",size:"sm",ariaLabel:"Zoom out",onClick:()=>c(r-15)}),g=ce({label:"+",variant:"ghost",size:"sm",ariaLabel:"Zoom in",onClick:()=>c(r+15)}),_=ce({label:"Keep",variant:"outline",size:"sm",ariaLabel:"Keep loaded images in DOM",onClick:()=>{o=!o;const Z=_.querySelector("span");Z&&(Z.textContent=o?"Keep":"Auto")}}),f=ce({label:p("enh.fitHeight"),variant:"outline",size:"sm",onClick:()=>{c(100),n=n==="height"?"width":"height",document.documentElement.setAttribute($o,n);const Z=f.querySelector("span");Z&&(Z.textContent=p(n==="height"?"enh.fitHeight":"enh.fitWidth"))}}),b=()=>{const Z=Hr(),ne=Ka(Z),V=Z[ne];if(!V)return;const T=V.querySelector('a[onclick*="reload"], .mimg ~ a, a.mr');if(T){T.click();return}const H=V instanceof HTMLImageElement?V:V.querySelector("img");if(H?.src)try{const oe=new URL(H.src);oe.searchParams.set("ehx_r",String(Date.now())),H.src=oe.toString()}catch{}},v=()=>{document.fullscreenElement?document.exitFullscreen?.():document.documentElement.requestFullscreen?.()},w=ce({label:p("reader.reload"),variant:"ghost",size:"sm",onClick:b}),k=ce({label:p("reader.fullscreen"),variant:"ghost",size:"sm",onClick:v});let x=null;const S=m("div",{className:"ehx-mpv-bar"},[d,h,u,g,f,_,w,k]);e.appendChild(S);const P=(Z,ne)=>{!s||ne<=0||(l!==null&&clearTimeout(l),l=setTimeout(()=>{l=null,rr(s.key,{lastPage:Z,totalPages:ne})},2e3))},C=()=>{const Z=Hr(),ne=Math.max(1,Z.length),V=Math.min(ne,Ka(Z)+1);d.textContent=`${V} / ${ne}`,x&&i?.lastPage&&V>=i.lastPage&&(x.remove(),x=null),P(V,ne)},$=Z=>{const ne=Hr();if(ne.length===0)return;const V=Math.max(0,Math.min(ne.length-1,Z));ne[V]?.scrollIntoView({behavior:"auto",block:"start"}),C()};if(i?.lastPage&&i.lastPage>1){const Z=i.lastPage;x=ce({label:`${p("reader.resume")} ${Z}`,variant:"default",size:"sm",onClick:()=>{$(Z-1),x?.remove(),x=null}}),S.insertBefore(x,S.firstChild)}d.addEventListener("click",()=>{const Z=Hr(),ne=Math.max(1,Z.length),V=Math.min(ne,Ka(Z)+1),T=document.createElement("input");T.type="number",T.min="1",T.max=String(ne),T.value=String(V),T.className="ehx-mpv-jump-input";const H=()=>{T.parentNode===S&&S.replaceChild(d,T),C()};T.addEventListener("keydown",oe=>{if(oe.stopPropagation(),oe.key==="Enter"){const y=Number.parseInt(T.value,10);H(),Number.isFinite(y)&&y>=1&&$(y-1)}else oe.key==="Escape"&&H()}),T.addEventListener("blur",H),S.replaceChild(T,d),T.focus(),T.select()});const I=Z=>{Z.ctrlKey&&(Z.preventDefault(),c(r+(Z.deltaY<0?10:-10)))},A=Z=>{if(Z.ctrlKey||Z.metaKey||Z.altKey||pw(Z.target))return;const ne=Hr(),V=Ka(ne);switch(Z.key){case"ArrowRight":case" ":Z.preventDefault(),ne.length>0?$(V+1):window.scrollBy(0,window.innerHeight*.9);break;case"ArrowLeft":case"Backspace":Z.preventDefault(),ne.length>0?$(V-1):window.scrollBy(0,-window.innerHeight*.9);break;case"Home":Z.preventDefault(),$(0);break;case"End":Z.preventDefault(),$(ne.length-1);break;case"f":case"F":Z.preventDefault(),v();break;case"r":case"R":Z.preventDefault(),b();break}};let O=null;const W=()=>{O===null&&(O=window.requestAnimationFrame(()=>{O=null,C()}))},G=()=>{const Z=Hr();for(const ne of Z){const V=ne instanceof HTMLImageElement?ne:ne.querySelector("img");if(V){if(V.complete&&V.naturalWidth>0&&V.src&&!V.src.startsWith("data:"))a.set(ne,V.src);else if(o){const T=a.get(ne);T&&(!V.src||V.src.startsWith("data:")||/blank\.gif|loading/i.test(V.src))&&(V.src=T)}}}},de=document.getElementById("pane_images"),X=de?new MutationObserver(()=>{G(),C()}):null;return de&&X&&X.observe(de,{childList:!0,subtree:!0,attributes:!0,attributeFilter:["src"]}),window.addEventListener("scroll",W,{passive:!0}),window.addEventListener("wheel",I,{passive:!1}),document.addEventListener("keydown",A),G(),C(),()=>{window.removeEventListener("scroll",W),window.removeEventListener("wheel",I),document.removeEventListener("keydown",A),O!==null&&(window.cancelAnimationFrame(O),O=null),l!==null&&(clearTimeout(l),l=null),X?.disconnect(),S.remove(),t.remove(),document.documentElement.removeAttribute($o),document.documentElement.removeAttribute("data-ehx-mpv-zoom"),document.documentElement.style.removeProperty("--ehx-mpv-zoom")}}const fw="ehx-enh-quickfav",gw=`
.__P__-qf-grid {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 6px;
}

.__P__-qf-cat {
  display: flex;
  align-items: center;
  gap: 8px;
  width: 100%;
  padding: 7px 10px;
  border-radius: var(--__P__-radius);
  border: 1px solid var(--__P__-border);
  background: var(--__P__-secondary);
  color: var(--__P__-foreground);
  font-family: var(--__P__-font);
  font-size: 12px;
  font-weight: 500;
  text-align: left;
  cursor: pointer;
  box-sizing: border-box;
  transition: border-color 120ms ease, background-color 120ms ease;
}

.__P__-qf-cat:hover:not(:disabled) {
  background: var(--__P__-accent);
  border-color: var(--__P__-primary);
}

.__P__-qf-cat:disabled {
  opacity: 0.6;
  cursor: default;
}

.__P__-qf-dot {
  flex: 0 0 auto;
  width: 10px;
  height: 10px;
  border-radius: 50%;
}

.__P__-qf-name {
  flex: 1 1 auto;
  min-width: 0;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.__P__-qf-note {
  margin-top: 10px;
}
`;function Nh(e){bt(fw,gw),Fd(document);const t=fs();let n=!1;const r=gt({placeholder:p("enh.favNote"),ariaLabel:p("enh.favNote")}),o=m("div",{className:"ehx-qf-grid"}),a=[];let s=null;const i=c=>{n=c;for(const h of a)h.disabled=c;d.disabled=c},l=async c=>{if(!n){i(!0);try{if(!(await k_({gid:e.gid,token:e.token,favcat:c,favnote:c==="favdel"?"":r.value.trim()})).ok){we({title:p("enh.favFailed"),variant:"destructive"}),i(!1);return}const g=c==="favdel"?null:t[c]??`Favorites ${c}`;e.onUpdated?.(c,g),we({title:g?`${p("enh.favSaved")}: ${g}`:p("enh.favSaved"),variant:"success"}),s?.close()}catch{we({title:p("enh.favFailed"),variant:"destructive"}),i(!1)}}};t.forEach((c,h)=>{const g=m("span",{className:"ehx-qf-dot"});g.style.backgroundColor=ma[h]??"#71717a",g.setAttribute("aria-hidden","true");const _=m("button",{type:"button",className:"ehx-qf-cat",onClick:()=>{l(h)}},[g,m("span",{className:"ehx-qf-name",textContent:c})]);a.push(_),o.appendChild(_)});const d=ce({label:p("enh.favRemove"),variant:"destructive",size:"sm",onClick:()=>{l("favdel")}}),u=m("div",{},[o,m("div",{className:"ehx-qf-note"},[r])]);return s=hr({title:p("enh.favTitle"),size:"sm",content:u,footer:[d]}),s.open(),s}function mw(){const e=document.getElementById("gdf"),t=document.getElementById("favoritelink");if(!e&&!t)return()=>{};const n=pt(location.href);if(!n)return()=>{};let r=null;const o=s=>{if(s.button!==0||s.ctrlKey||s.shiftKey||s.altKey||s.metaKey)return;const i=s.target;i&&(!i.closest("#favoritelink")&&!i.closest("#gdf")||(s.preventDefault(),s.stopImmediatePropagation(),r?.close(),r=Nh({gid:n.gid,token:n.token,onUpdated:(l,d)=>{const u=document.getElementById("favoritelink");u&&(u.textContent=d?` ${d}`:" Add to Favorites");const c=document.querySelector("#fav .i");c&&(l==="favdel"?(c.style.backgroundImage="",c.style.backgroundColor="",c.removeAttribute("title")):(c.style.backgroundColor=ma[l]??"",d&&(c.title=d)))}})))},a=e??t;return a.addEventListener("click",o,!0),()=>{a.removeEventListener("click",o,!0),r?.close(),r=null}}const xw="ehx-enh-popups",Ih="ehx-enh-popups-light",zh="data-ehx-arch-btn",_w=`
.__P__-pop-list {
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.__P__-pop-card {
  display: flex;
  flex-direction: column;
  gap: 6px;
  padding: 10px 12px;
  border-radius: var(--__P__-radius);
  border: 1px solid var(--__P__-border);
  background: var(--__P__-secondary);
  color: var(--__P__-foreground);
  font-size: 12px;
}

.__P__-pop-title {
  font-weight: 600;
  color: var(--__P__-foreground);
  text-decoration: none;
  word-break: break-word;
}

.__P__-pop-title:hover {
  color: var(--__P__-primary);
  text-decoration: underline;
}

.__P__-pop-meta {
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
  font-size: 11px;
  color: var(--__P__-muted-foreground);
}

.__P__-pop-actions {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 6px;
  margin-top: 2px;
}

.__P__-pop-text {
  margin: 0;
  font-size: 12px;
  line-height: 1.5;
  color: var(--__P__-foreground);
  white-space: pre-wrap;
  word-break: break-word;
}

.__P__-pop-muted {
  margin: 0;
  font-size: 12px;
  color: var(--__P__-muted-foreground);
}

.__P__-pop-arch-row {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 8px;
}

.__P__-pop-loading {
  padding: 16px 0;
  text-align: center;
  font-size: 12px;
  color: var(--__P__-muted-foreground);
}

.__P__-pop-iframe {
  width: 100%;
  height: 480px;
  border: 1px solid var(--__P__-border);
  border-radius: var(--__P__-radius);
  background: var(--__P__-background);
  box-sizing: border-box;
}

.__P__-pop-frame-footer {
  display: flex;
  justify-content: flex-end;
  margin-top: 8px;
}

.__P__-pop-subtitle {
  margin: 0 0 2px;
  font-size: 12px;
  font-weight: 500;
  color: var(--__P__-muted-foreground);
  overflow-wrap: anywhere;
}

.__P__-pop-torrent-name {
  margin: 0;
  font-size: 14px;
  font-weight: 600;
  line-height: 1.4;
  color: var(--__P__-foreground);
  overflow-wrap: anywhere;
}

.__P__-pop-stat-grid {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 6px;
  margin: 4px 0 2px;
}

.__P__-pop-stat-cell {
  display: flex;
  flex-direction: column;
  gap: 2px;
  padding: 7px 10px;
  border-radius: calc(var(--__P__-radius) - 2px);
  border: 1px solid var(--__P__-border);
  background: var(--__P__-background);
}

.__P__-pop-stat-k {
  font-size: 10px;
  font-weight: 600;
  text-transform: uppercase;
  letter-spacing: 0.04em;
  color: var(--__P__-muted-foreground);
}

.__P__-pop-stat-v {
  font-size: 12px;
  font-weight: 600;
  color: var(--__P__-foreground);
  font-variant-numeric: tabular-nums;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.__P__-pop-seed--ok {
  color: #4ade80;
}

.__P__-pop-seed--zero {
  color: var(--__P__-muted-foreground);
}

.__P__-pop-pills {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 5px;
}

.__P__-pop-pill {
  display: inline-flex;
  align-items: center;
  gap: 4px;
  padding: 2px 7px;
  border-radius: 999px;
  border: 1px solid var(--__P__-border);
  background: var(--__P__-background);
  font-size: 11px;
  color: var(--__P__-muted-foreground);
  font-variant-numeric: tabular-nums;
}

.__P__-pop-pill strong {
  color: var(--__P__-foreground);
  font-weight: 600;
}

.__P__-pop-pill.--ok strong {
  color: #4ade80;
}

.__P__-pop-note {
  padding: 8px 10px;
  border-left: 3px solid var(--__P__-primary);
  border-radius: 0 calc(var(--__P__-radius) - 2px) calc(var(--__P__-radius) - 2px) 0;
  background: var(--__P__-background);
  font-size: 12px;
  line-height: 1.45;
  color: var(--__P__-foreground);
  white-space: pre-wrap;
  word-break: break-word;
}

.__P__-pop-hint {
  margin: 2px 0 0;
  font-size: 11px;
  color: var(--__P__-muted-foreground);
}

.__P__-pop-footer-links {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  margin-top: 4px;
  padding-top: 10px;
  border-top: 1px solid var(--__P__-border);
}
`,bw=`
.ehx-arch-btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 18px;
  height: 18px;
  margin-left: 4px;
  padding: 0;
  border-radius: 50%;
  border: 1px solid var(--ehx-border, #27272a);
  background: var(--ehx-secondary, #27272a);
  color: var(--ehx-foreground, #fafafa);
  font-size: 10px;
  font-weight: 700;
  line-height: 1;
  cursor: pointer;
  vertical-align: middle;
  transition: background-color 120ms ease, border-color 120ms ease;
}

.ehx-arch-btn:hover:not(:disabled) {
  background: var(--ehx-accent, #3f3f46);
  border-color: var(--ehx-ring, #a1a1aa);
}

.ehx-arch-btn:disabled {
  opacity: 0.5;
  cursor: wait;
}
`;function vw(e){return e?e.match(/popUp\(\s*['"]([^'"]+)['"]/)?.[1]??null:null}function $n(e){try{const t=new URL(e,location.href);return t.protocol!=="https:"&&t.protocol!=="http:"?null:t.toString()}catch{return null}}function Rh(e){return Nt(e)?Promise.resolve():navigator.clipboard?.writeText?navigator.clipboard.writeText(e):Promise.reject(new Error("Clipboard unavailable"))}function yw(e){const t=document.createElement("a");t.href=e,t.target="_blank",t.rel="noopener noreferrer",t.setAttribute("download",""),document.body.appendChild(t),t.click(),t.remove()}function Dh(e){const n=(e.getAttribute("onclick")??"").match(/document\.location\s*=\s*['"]([^'"]+)['"]/);if(n?.[1]){const r=$n(n[1]);if(r)return r}return $n(e.getAttribute("href")??"")}function ww(e){try{const t=new URL(e,location.href),n=t.searchParams.get("gid"),r=t.searchParams.get("t");if(n&&r)return{gid:n,token:r,baseUrl:`${t.origin}/gallerytorrents.php?gid=${encodeURIComponent(n)}&t=${encodeURIComponent(r)}`}}catch{}return{gid:null,token:null,baseUrl:null}}function Fr(e,t,n){const r=n==="ok"?"ehx-pop-stat-v ehx-pop-seed--ok":n==="zero"?"ehx-pop-stat-v ehx-pop-seed--zero":"ehx-pop-stat-v";return m("div",{className:"ehx-pop-stat-cell"},[m("span",{className:"ehx-pop-stat-k",textContent:e}),m("span",{className:r,textContent:t,title:t})])}function Ur(e,t,n){return m("span",{className:n?"ehx-pop-pill --ok":"ehx-pop-pill"},[m("span",{textContent:e}),m("strong",{textContent:t})])}function kw(e,t,n,r){const o=m("div",{className:"ehx-pop-list"}),a=pt(location.href)?.key??null,s=ww(n),i=s.gid&&s.token?`${s.gid}:${s.token}`:a,l=()=>{i&&Ir(i)},d=e.querySelector("#ett");if(d){const g=e.querySelector("#torrentinfo h1")?.textContent?.trim()||"Torrent",_=new Map;for(const I of Array.from(d.querySelectorAll("tr"))){const A=Array.from(I.querySelectorAll("td"));for(let O=0;O+1<A.length;O+=2){const W=A[O]?.textContent?.replace(/:\s*$/,"").trim().toLowerCase()??"",G=A[O+1]?.textContent?.replace(/\s+/g," ").trim()??"";W&&G&&_.set(W,G)}}const f=Array.from(e.querySelectorAll('#torrentinfo a[href*=".torrent"]'));let b=null,v=null;for(const I of f){const A=(I.textContent??"").toLowerCase(),O=$n(I.getAttribute("href")??""),W=Dh(I);A.includes("redistributable")?v||(v=O||W):A.includes("personalized")?b||(b=W||O):b?v||(v=O||W):b=W||O}const w=b||v,k=(w?Da(w):null)||(v?Da(v):null),x=_.get("seeds")??"0",S=Number.parseInt(x,10)||0,P=[m("div",{className:"ehx-pop-torrent-name",textContent:g}),m("div",{className:"ehx-pop-stat-grid"},[Fr("Size",_.get("size")??"—"),Fr("Seeds",x,S>0?"ok":"zero"),Fr("DLers",_.get("dlers")??"0"),Fr("Posted",_.get("posted")??"—"),Fr("Uploader",_.get("uploader")??"—"),Fr("Completes",_.get("completes")??"0")])],C=e.querySelector("#etd")?.textContent?.trim()??"";C&&!/^no comments were given/i.test(C)&&P.push(m("div",{className:"ehx-pop-note",textContent:C}));const $=m("div",{className:"ehx-pop-actions"});if(w&&$.appendChild(ce({label:"Download .torrent",href:w,target:"_blank",variant:"default",size:"sm",onClick:l})),v&&v!==w&&$.appendChild(ce({label:"Redistributable",href:v,target:"_blank",variant:"outline",size:"sm",onClick:l})),t&&k&&$.appendChild(ji({text:k,label:p("enh.magnet"),copiedLabel:p("common.copied"),variant:"outline",size:"sm",write:Rh})),P.push($),v&&v!==w&&P.push(m("p",{className:"ehx-pop-hint",textContent:"Personalized tracks your stats · Redistributable is shareable"})),s.baseUrl||s.gid&&s.token){const I=m("div",{className:"ehx-pop-footer-links"});s.baseUrl&&r?I.appendChild(ce({label:"All gallery torrents",variant:"ghost",size:"sm",onClick:()=>r(s.baseUrl)})):I.appendChild(m("span")),s.gid&&s.token&&I.appendChild(ce({label:"Open gallery ↗",href:`${location.origin}/g/${s.gid}/${s.token}/`,target:"_blank",variant:"ghost",size:"sm"})),P.push(I)}return o.appendChild(m("div",{className:"ehx-pop-card"},P)),o}const u=e.querySelector("#torrentinfo h1")?.textContent?.trim();u&&o.appendChild(m("p",{className:"ehx-pop-subtitle",textContent:u}));const c=Array.from(e.querySelectorAll("#torrentinfo form")).filter(g=>g.querySelector("table a[href]")),h=c.length>0?c:Array.from(e.querySelectorAll("#torrentinfo table"));for(const g of h){const _=g.querySelector('a[href*=".torrent"]')??g.querySelector("a[href]");if(!_)continue;const f=Dh(_),b=_.textContent?.trim()||"Torrent",v=g.querySelector('input[name="gtid"]')?.value?.trim()??"",w=g.textContent?.replace(/\s+/g," ").trim()??"",k=G=>w.match(G)?.[1]?.trim()??null,x=k(/Size:\s*([0-9.]+\s*[KMGT]?i?B)/i),S=k(/Seeds:\s*(\d+)/i),P=k(/Peers:\s*(\d+)/i),C=k(/Downloads:\s*(\d+)/i),$=k(/Posted:\s*(\d{4}-\d{2}-\d{2}\s+\d{2}:\d{2})/i),I=k(/Uploader:\s*(\S+)/i),A=m("div",{className:"ehx-pop-pills"});x&&A.appendChild(Ur("Size",x)),S!==null&&A.appendChild(Ur("Seeds",S,(Number.parseInt(S,10)||0)>0)),P!==null&&A.appendChild(Ur("Peers",P)),C!==null&&A.appendChild(Ur("DLs",C)),I&&A.appendChild(Ur("By",I)),$&&A.appendChild(Ur("Posted",$));const O=m("div",{className:"ehx-pop-actions"});if(f&&(O.appendChild(ce({label:"Download .torrent",href:f,target:"_blank",variant:"default",size:"sm",onClick:l})),t)){const G=Da(f);G&&O.appendChild(ji({text:G,label:p("enh.magnet"),copiedLabel:p("common.copied"),variant:"outline",size:"sm",write:Rh}))}if(v&&s.baseUrl&&r){const G=`${s.baseUrl}&gtid=${encodeURIComponent(v)}`;O.appendChild(ce({label:"Details",variant:"ghost",size:"sm",onClick:()=>r(G)}))}const W=f?m("a",{href:f,target:"_blank",rel:"noopener noreferrer",className:"ehx-pop-title",textContent:b,onclick:l}):m("div",{className:"ehx-pop-title",textContent:b});o.appendChild(m("div",{className:"ehx-pop-card"},[W,A.childNodes.length>0?A:null,O]))}if(o.querySelectorAll(".ehx-pop-card").length===0){const g=e.querySelector("#torrentinfo")?.textContent?.trim()||p("tracker.emptyTitle");o.appendChild(m("p",{className:"ehx-pop-muted",textContent:g}))}return o}function Oh(e,t,n){const r=m("div",{className:"ehx-pop-list"}),o=e.querySelector("#db")??e.body;if(!o)return r.appendChild(m("p",{className:"ehx-pop-muted",textContent:p("tracker.emptyTitle")})),r;const a=pt(t)?.key??pt(location.href)?.key??null,s=()=>{a&&Ir(a)},i=c=>/click here to start downloading|already|free|continue/i.test(c),l=async(c,h,g)=>{s();const _=$n(c.getAttribute("action")||t)??t,f=new URLSearchParams;for(const b of Array.from(c.querySelectorAll("input")))b.name&&((b.type==="radio"||b.type==="checkbox")&&!b.checked||b.type!=="submit"&&f.append(b.name,b.value));h&&f.append(h,g),n(m("div",{className:"ehx-pop-loading",textContent:p("ts.loading")}));try{const b=await ut({method:"POST",url:_,headers:{"Content-Type":"application/x-www-form-urlencoded"},data:f.toString(),priority:10}),v=ln(b.text);n(Oh(v,b.finalUrl||_,n))}catch{n(m("p",{className:"ehx-pop-muted",textContent:p("auth.msg.networkError")}))}};for(const c of Array.from(o.querySelectorAll("p"))){const h=c.textContent?.replace(/\s+/g," ").trim();if(!h)continue;const g=c.querySelector("a[href]");if(g){const _=$n(g.getAttribute("href")??"");if(_){r.appendChild(ce({label:g.textContent?.trim()||_,href:_,target:"_blank",variant:"default",size:"sm",onClick:s}));continue}}r.appendChild(m("p",{className:"ehx-pop-text",textContent:h}))}const d=Array.from(o.querySelectorAll("form"));if(d.length>0){const c=m("div",{className:"ehx-pop-arch-row"});for(const h of d){const g=m("div",{className:"ehx-pop-card"}),_=Array.from(h.querySelectorAll("strong, div")).map(w=>w.textContent?.replace(/\s+/g," ").trim()).filter((w,k,x)=>!!w&&w.length<120&&x.indexOf(w)===k).slice(0,3);for(const w of _)g.appendChild(m("span",{className:"ehx-pop-muted",textContent:w}));const f=m("div",{className:"ehx-pop-actions"}),b=Array.from(h.querySelectorAll('input[type="submit"]'));for(const w of b)f.appendChild(ce({label:w.value||p("enh.archive"),variant:"default",size:"sm",onClick:()=>{l(h,w.name,w.value)}}));const v=Array.from(h.querySelectorAll("a[href]"));for(const w of v){const k=$n(w.getAttribute("href")??"");k&&f.appendChild(ce({label:w.textContent?.trim()||"Open",href:k,target:"_blank",variant:"outline",size:"sm"}))}f.children.length>0&&(g.appendChild(f),c.appendChild(g))}c.children.length>0&&r.appendChild(c)}const u=Array.from(o.querySelectorAll("a[href]")).filter(c=>!c.closest("form")&&!c.closest("p"));for(const c of u){const h=$n(c.getAttribute("href")??"");if(!h)continue;const g=c.textContent?.trim()||h;/window\.close/i.test(c.getAttribute("onclick")??"")||r.appendChild(ce({label:g,href:h,target:"_blank",variant:i(g)?"default":"outline",size:"sm",onClick:s}))}if(r.children.length===0){const c=o.textContent?.replace(/\s+/g," ").trim()||p("tracker.emptyTitle");r.appendChild(m("p",{className:"ehx-pop-text",textContent:c}))}return r}function Pw(e,t){bt(xw,_w);let n=null,r=null;const o=[],a=()=>{n?.isConnected||(n=document.getElementById(Ih),n||(n=document.createElement("style"),n.id=Ih,n.textContent=bw,(document.head??document.documentElement).appendChild(n)))},s=async(u,c,h)=>{r?.close();const g=m("div",{className:"ehx-pop-loading",textContent:p("ts.loading")}),_=hr({title:u,size:"md",content:g});r=_,_.open();const f=v=>{_.body.replaceChildren(v)},b=async v=>{f(m("div",{className:"ehx-pop-loading",textContent:p("ts.loading")}));try{const w=await ut({url:v,priority:10});if(!_.isOpen())return;const k=ln(w.text),x=w.finalUrl||v;f(h==="torrents"?kw(k,t.copyMagnet,x,S=>{b(S)}):Oh(k,x,f))}catch{if(!_.isOpen())return;f(m("p",{className:"ehx-pop-muted",textContent:p("auth.msg.networkError")}))}};await b(c)},i=(u,c)=>{r?.close();const h=document.createElement("iframe");h.className="ehx-pop-iframe",h.src=c,h.setAttribute("loading","eager");const g=m("div",{className:"ehx-pop-frame-footer"},[ce({label:"Open in new tab",href:c,target:"_blank",variant:"outline",size:"sm"})]),_=m("div",{className:"ehx-pop-list"},[h,g]),f=hr({title:u,size:"lg",content:_});r=f,f.open()},l=u=>{if(u.button!==0||u.ctrlKey||u.shiftKey||u.altKey||u.metaKey)return;const h=u.target?.closest('a[onclick*="popUp("], a[href*="gallerytorrents.php"], a[href*="archiver.php"], a[href*="gallerypopups.php"]');if(!h||h.closest("#ehx-root"))return;const g=vw(h.getAttribute("onclick"))||h.getAttribute("href");if(!g||g==="#")return;const _=$n(g);if(!_)return;const f=/archiver\.php/i.test(_),b=/gallerytorrents\.php/i.test(_),v=/gallerypopups\.php/i.test(_)&&/act=addfav/i.test(_);if(b){const w=h.textContent?.trim()??"";if(e==="galleryDetail"&&t.quickSingleTorrent&&/\(1\)\s*$/.test(w)){u.preventDefault(),u.stopImmediatePropagation(),ut({url:_,priority:10}).then(k=>{const S=ln(k.text).querySelector("#torrentinfo table a[href]"),P=$n(S?.getAttribute("href")??"");if(P){yw(P);return}s(p("enh.torrents"),_,"torrents")}).catch(()=>{we({title:p("auth.msg.networkError"),variant:"destructive"})});return}(t.betterPopups||t.copyMagnet)&&(u.preventDefault(),u.stopImmediatePropagation(),s(p("enh.torrents"),_,"torrents"));return}if(f&&t.betterPopups){u.preventDefault(),u.stopImmediatePropagation(),s(p("enh.archive"),_,"archive");return}if(v&&t.betterPopups){let w=0,k="";try{const x=new URL(_);w=Number.parseInt(x.searchParams.get("gid")??"",10)||0,k=x.searchParams.get("t")??""}catch{}if(!w||!k){const x=pt(location.href);if(!x)return;w=x.gid,k=x.token}u.preventDefault(),u.stopImmediatePropagation(),r?.close(),r=Nh({gid:w,token:k,onUpdated:(x,S)=>{const P=document.getElementById("favoritelink");P&&(P.textContent=S?` ${S}`:" Add to Favorites")}});return}if(t.betterPopups&&h.getAttribute("onclick")?.includes("popUp(")){u.preventDefault(),u.stopImmediatePropagation();const w=h.textContent?.trim()||"ExHentai";i(w,_)}};(t.betterPopups||t.copyMagnet||t.quickSingleTorrent)&&document.addEventListener("click",l,!0);const d=()=>{if(!t.betterPopups||e!=="galleryList"&&e!=="favorites")return;a();const u=Array.from(document.querySelectorAll(".gl1t"));for(const c of u){const h=c.querySelector(".gldown");if(!h||h.querySelector(`[${zh}]`))continue;const g=c.querySelector('a[href*="/g/"]'),_=g?pt(g.href):null;if(!_)continue;const f=document.createElement("button");f.type="button",f.className="ehx-arch-btn",f.textContent=p("enh.archiveBtn"),f.title=p("enh.archive"),f.setAttribute("aria-label",p("enh.archive")),f.setAttribute(zh,"1"),f.addEventListener("click",b=>{b.preventDefault(),b.stopPropagation(),!f.disabled&&(f.disabled=!0,xa([{gid:_.gid,token:_.token}]).then(v=>{const w=v.get(_.key);if(!w?.archiver_key){we({title:p("auth.msg.networkError"),variant:"destructive"});return}const k=`${location.origin}/archiver.php?gid=${_.gid}&token=${encodeURIComponent(_.token)}&or=${encodeURIComponent(w.archiver_key)}`;s(p("enh.archive"),k,"archive")}).catch(()=>{we({title:p("auth.msg.networkError"),variant:"destructive"})}).finally(()=>{f.disabled=!1}))}),h.appendChild(f),o.push(f)}};return d(),{bindCards:d,cleanup:()=>{document.removeEventListener("click",l,!0),r?.close(),r=null;for(const u of o)u.remove();o.length=0,n?.isConnected&&n.remove(),n=null}}}const Bh="ehx-torrent-table-style",Hh="data-ehx-tt-toggle",wl="ehx-tt-col",kl="ehx-tt-cell",Sw=`
.ehx-tt-col {
  width: 1%;
  white-space: nowrap;
  text-align: center;
}
.ehx-tt-cell {
  white-space: nowrap;
  text-align: center;
}
.ehx-tt-actions {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 5px;
}
.ehx-tt-btn,
.ehx-tt-toggle {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  height: 24px;
  padding: 0 8px;
  border-radius: 5px;
  border: 1px solid #3f3f46;
  background: #27272a;
  color: #f4f4f5;
  font-size: 11px;
  font-weight: 500;
  line-height: 1;
  cursor: pointer;
  white-space: nowrap;
  transition: background-color 120ms ease, border-color 120ms ease, opacity 120ms ease;
}
.ehx-tt-btn:hover:not(:disabled),
.ehx-tt-toggle:hover {
  background: #3f3f46;
  border-color: #71717a;
}
.ehx-tt-btn:disabled {
  opacity: 0.55;
  cursor: wait;
}
`;function Fh(e,t){if(!e)return null;try{const n=new URL(e,t);return n.protocol!=="https:"&&n.protocol!=="http:"?null:n.toString()}catch{return null}}function Cw(e,t,n){const r=Array.from(e.querySelectorAll("#torrentinfo table a[href]"));if(r.length===0)return null;const o=n?.trim().toLowerCase()??"";let a=null;if(o&&(a=r.find(l=>{const d=(l.textContent??"").trim().toLowerCase();return d&&(d===o||d.includes(o)||o.includes(d))})??null),a||(a=r[0]??null),!a)return null;const s=a.getAttribute("href")??"",i=Fh(s,t);return i?{downloadUrl:i,magnet:Da(i)}:null}function Ew(e){return Nt(e)?Promise.resolve():navigator.clipboard?.writeText?navigator.clipboard.writeText(e):Promise.reject(new Error("Clipboard unavailable"))}function Tw(e){const t=document.createElement("a");t.href=e,t.target="_blank",t.rel="noopener noreferrer",t.setAttribute("download",""),document.body.appendChild(t),t.click(),t.remove()}function Lw(e){const t=document.querySelector("table.itg");if(!t||!location.pathname.startsWith("/torrents.php"))return{apply:()=>{},cleanup:()=>{}};let n=e.torrentTableActions;const r=new Map;let o=document.getElementById(Bh);o||(o=document.createElement("style"),o.id=Bh,o.textContent=Sw,(document.head??document.documentElement).appendChild(o));const a=(u,c)=>{const h=r.get(u);if(h)return h;const g=ut({url:u,priority:10}).then(_=>{const f=ln(_.text);return Cw(f,u,c)}).catch(()=>(r.delete(u),null));return r.set(u,g),g},s=()=>{t.querySelectorAll(`.${wl}, .${kl}`).forEach(u=>u.remove())},i=()=>{if(!n){s();return}const u=Array.from(t.querySelectorAll("tr"));for(const c of u){if(c.querySelector("th")){if(!c.querySelector(`.${wl}`)){const x=document.createElement("th");x.className=wl,x.textContent=p("enh.torrentColActions"),c.appendChild(x)}continue}if(c.querySelector(`.${kl}`))continue;const h=c.querySelector('a[href*="gallerytorrents.php"]');if(!h)continue;const g=Fh(h.getAttribute("href")??"",location.href);if(!g)continue;const _=c.querySelector('a[href*="/g/"]'),f=pt(_?.href??"")?.key??null,b=h.textContent?.trim()??"",v=document.createElement("td");v.className=`itd ${kl}`;const w=document.createElement("div");w.className="ehx-tt-actions";const k=document.createElement("button");if(k.type="button",k.className="ehx-tt-btn ehx-tt-btn--dl",k.textContent=p("enh.torrentDl"),k.title=p("enh.torrents"),k.addEventListener("click",x=>{if(x.preventDefault(),x.stopPropagation(),k.disabled)return;const S=k.textContent;k.disabled=!0,k.textContent="...",a(g,b).then(P=>{if(!P?.downloadUrl){we({title:p("auth.msg.networkError"),variant:"destructive"});return}f&&Ir(f),Tw(P.downloadUrl)}).finally(()=>{k.disabled=!1,k.textContent=S})}),w.appendChild(k),e.copyMagnet){const x=document.createElement("button");x.type="button",x.className="ehx-tt-btn ehx-tt-btn--magnet",x.textContent=p("enh.magnet"),x.title=p("enh.copyMagnet"),x.addEventListener("click",S=>{if(S.preventDefault(),S.stopPropagation(),x.disabled)return;const P=x.textContent;x.disabled=!0,x.textContent="...",a(g,b).then(async C=>{if(!C?.magnet){we({title:p("auth.msg.networkError"),variant:"destructive"});return}await Ew(C.magnet),x.textContent="✓",we({title:p("common.copied"),variant:"success",duration:1500}),setTimeout(()=>{x.isConnected&&(x.textContent=P)},1200)}).catch(()=>{we({title:p("auth.msg.networkError"),variant:"destructive"})}).finally(()=>{x.disabled=!1,x.textContent==="..."&&(x.textContent=P)})}),w.appendChild(x)}v.appendChild(w),c.appendChild(v)}};let l=null;const d=document.querySelector("#torrentform p")??document.querySelector("#torrentform");if(d&&!document.querySelector(`[${Hh}="1"]`)){l=document.createElement("button"),l.type="button",l.className="ehx-tt-toggle",l.setAttribute(Hh,"1");const u=()=>{l&&(l.textContent=p("enh.torrentTableToggle"),l.dataset.active=n?"1":"0",l.setAttribute("aria-pressed",n?"true":"false"))};u(),l.addEventListener("click",()=>{n=!n,So({torrentTableActions:n}),u(),i()}),d.appendChild(l)}return i(),{apply:i,cleanup:()=>{s(),l?.remove(),o?.remove(),o=null}}}const $w="ehx-enh-jump",Mw="ehx-enh-light",Uh="dawnDate",qh="data-ehx-nav",Mo="ehx-kb-active",Aw='.gl1t a[href*="/g/"], .gl3c a[href*="/g/"], .gl3e a[href*="/g/"], .glname a[href*="/g/"], .glthumb a[href*="/g/"]',Nw=".gl1t, table.itg.gltc tr, table.itg.glte tr, table.itg.gltm tr",Iw=`
.__P__-enh-jump {
  position: fixed;
  right: 12px;
  bottom: 52px;
  z-index: 65;
  display: flex;
  flex-direction: column;
  gap: 4px;
}

.__P__-enh-jump-btn {
  width: 32px;
  height: 32px;
  min-width: 32px;
  padding: 0;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  border-radius: 6px;
  font-size: 11px;
  font-weight: 600;
  opacity: 0.78;
  transition: opacity 120ms ease;
}

.__P__-enh-jump-btn:hover {
  opacity: 1;
}
`,zw=`
.${Mo} {
  outline: 2px solid var(--ehx-primary, #3b82f6) !important;
  outline-offset: 2px !important;
}
`;function Rw(e){if(!(e instanceof HTMLElement))return!1;const t=e.tagName;return t==="INPUT"||t==="TEXTAREA"||t==="SELECT"||e.isContentEditable}function Dw(){return new Date().toISOString().slice(0,10)}function Ow(e){const t=e.id||"";if(t.startsWith("ta_"))return t.slice(3).replace(/_/g," ").trim()||null;const r=(e.getAttribute("href")||"").match(/\/tag\/([^?#]+)/i);if(r?.[1])try{return decodeURIComponent(r[1].replace(/\+/g," ")).trim()||null}catch{return r[1].replace(/\+/g," ").trim()||null}return e.textContent?.trim()||null}function jh(e){if(e==="next"){const n=document.querySelector("a#unext, a#dnext, .searchnav a#unext");if(n?.href)return n}else{const n=document.querySelector("a#uprev, a#dprev, .searchnav a#uprev");if(n?.href)return n}const t=document.querySelectorAll(".ptt, .ptb");for(const n of Array.from(t)){const r=Array.from(n.querySelectorAll("a[href]"));for(const o of r){const a=o.textContent?.trim()??"";if(e==="next"&&(a===">"||a==="Next >"||/^next/i.test(a))||e==="prev"&&(a==="<"||a==="< Prev"||/^prev/i.test(a)))return o}}return null}let qr=null;function Bw(e){const t=Ba(),n=[];let r=!1;(e.page==="favorites"||e.page==="uconfig")&&Fd(document),t.quickFavorite&&e.page==="galleryDetail"&&n.push(mw());let o=null;if(t.betterPopups||t.copyMagnet||t.quickSingleTorrent){const c=Pw(e.page,t);o=c.bindCards,n.push(c.cleanup)}let a=null;if(e.page==="torrents"&&location.pathname.startsWith("/torrents.php")){const c=Lw(t);a=c.apply,n.push(c.cleanup)}let s=null;if(e.page==="galleryList"||e.page==="favorites"||e.page==="galleryDetail"){const c=gy(e.page);s=c.apply,n.push(c.cleanup)}if(t.thumbHoverPreview&&(e.page==="galleryList"||e.page==="favorites"||e.page==="galleryDetail")&&n.push(sw(t)),e.page==="galleryDetail"&&(t.commentUrlLinks||t.commentHideUsers.trim()||t.commentHideKeywords.trim()||t.alternativeRating)&&n.push(tw(t)),t.mpvEnhancer&&e.page==="mpv"&&n.push(hw()),t.japaneseTabTitle&&(e.page==="galleryDetail"||e.page==="mpv")){const c=document.title,g=document.getElementById("gj")?.textContent?.trim();if(g)document.title=g;else{const _=pt(location.href);_&&xa([{gid:_.gid,token:_.token}]).then(f=>{if(r)return;const b=f.get(_.key)?.title_jpn?.trim();b&&(document.title=b)}).catch(()=>{})}n.push(()=>{document.title=c})}if(t.improvedNavBar){const c=document.getElementById("nb");if(c){c.querySelectorAll(`[${qh}="1"]`).forEach(f=>f.remove());const h=[],g=(f,b,v=!1)=>{const w=document.createElement("div");w.setAttribute(qh,"1"),w.setAttribute("data-ehx-nav-ext","1");const k=document.createElement("a");k.href=b,k.textContent=f,v&&(k.target="_blank",k.rel="noopener noreferrer"),w.appendChild(k),c.appendChild(w),h.push(w)},_=e.site==="exhentai"?"ehentai":"exhentai";g(p(_==="ehentai"?"enh.switchEH":"enh.switchEX"),vy(location.href,_)),e.site==="exhentai"&&(c.querySelector('a[href*="forums.e-hentai.org"]')||g(p("enh.forums"),"https://forums.e-hentai.org/",!0),c.querySelector('a[href*="ehwiki.org"]')||g(p("enh.wiki"),"https://ehwiki.org/",!0)),n.push(()=>{for(const f of h)f.remove()})}}if(t.jumpButtons){bt($w,Iw);const c=It(),h=st("svg",{width:14,height:14,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor","stroke-width":2.2,"stroke-linecap":"round","stroke-linejoin":"round","aria-hidden":"true"},[st("path",{d:"M12 19V5"}),st("path",{d:"m5 12 7-7 7 7"})]),g=st("svg",{width:14,height:14,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor","stroke-width":2.2,"stroke-linecap":"round","stroke-linejoin":"round","aria-hidden":"true"},[st("path",{d:"M12 5v14"}),st("path",{d:"m19 12-7 7-7-7"})]),_=ce({label:"",variant:"secondary",size:"sm",className:"ehx-enh-jump-btn",ariaLabel:p("ap.top"),onClick:()=>{window.scrollTo({top:0,behavior:"smooth"})}});_.title=p("ap.top"),_.appendChild(h);const f=ce({label:"",variant:"secondary",size:"sm",className:"ehx-enh-jump-btn",ariaLabel:p("ap.bottom"),onClick:()=>{const v=Math.max(document.documentElement.scrollHeight,document.body?.scrollHeight??0);window.scrollTo({top:v,behavior:"smooth"})}});f.title=p("ap.bottom"),f.appendChild(g);const b=m("div",{className:"ehx-enh-jump"},[_,f]);c.appendChild(b),n.push(()=>b.remove())}const i=new Map,l=()=>{if(!t.openInNewTab)return;const c=Array.from(document.querySelectorAll(Aw));for(const h of c)i.has(h)||(i.set(h,{target:h.getAttribute("target"),rel:h.getAttribute("rel")}),h.setAttribute("target","_blank"),h.setAttribute("rel","noopener noreferrer"))};t.openInNewTab&&(l(),n.push(()=>{for(const[c,h]of i)h.target===null?c.removeAttribute("target"):c.setAttribute("target",h.target),h.rel===null?c.removeAttribute("rel"):c.setAttribute("rel",h.rel);i.clear()}));let d=()=>{};if(t.keyboardNav&&(e.page==="galleryList"||e.page==="favorites"||e.page==="galleryDetail")){const c=document.createElement("style");c.id=Mw,c.textContent=zw,(document.head??document.documentElement).appendChild(c);let h=[],g=-1;const _=()=>Array.from(document.querySelectorAll(Nw)).filter(w=>!!w.querySelector('a[href*="/g/"]'));d=()=>{h=_()},d();const f=()=>{for(const k of h)k.classList.remove(Mo);const w=document.querySelectorAll(`.${Mo}`);for(const k of Array.from(w))k.classList.remove(Mo)},b=w=>{if(h.length===0&&d(),h.length===0)return;f(),g=Math.max(0,Math.min(h.length-1,w));const k=h[g];k&&(k.classList.add(Mo),k.scrollIntoView({behavior:"smooth",block:"center"}))},v=w=>{if(!(w.ctrlKey||w.metaKey||w.altKey)&&!Rw(w.target)){if(e.page==="galleryList"||e.page==="favorites"){if(w.key==="j"||w.key==="J"){w.preventDefault(),b(g<0?0:g+1);return}if(w.key==="k"||w.key==="K"){w.preventDefault(),b(g<0?0:g-1);return}}if(w.key==="ArrowLeft"){const k=jh("prev");k?.href&&(w.preventDefault(),location.href=k.href)}else if(w.key==="ArrowRight"){const k=jh("next");k?.href&&(w.preventDefault(),location.href=k.href)}}};document.addEventListener("keydown",v),n.push(()=>{document.removeEventListener("keydown",v),f(),c.remove()})}if(t.galleryTagSearch&&e.page==="galleryDetail"){const c=h=>{if(!h.altKey||h.button!==0)return;const _=h.target?.closest("#taglist a, .ehx-hero-tag");if(!_)return;const f=Ow(_);f&&(h.preventDefault(),h.stopImmediatePropagation(),location.href=`${location.origin}/?f_search=${encodeURIComponent(f)}`)};document.addEventListener("click",c,!0),n.push(()=>{document.removeEventListener("click",c,!0)})}if(t.collectDawnReward){const c=Dw();Kt(Po,Uh,"")!==c&&(Tt(Po,Uh,c),ut({method:"GET",url:"https://e-hentai.org/news.php",priority:1}).then(g=>{r||g.status<200||g.status>=300||/eventpane|It is the dawn of a new day|Hath/i.test(g.text)&&we({title:p("enh.dawnCollected"),variant:"success"})}).catch(()=>{}))}const u=()=>{o?.(),a?.(),s?.(),l(),d()};return window.addEventListener("ehx:page-appended",u),n.push(()=>{window.removeEventListener("ehx:page-appended",u)}),()=>{r=!0;for(let c=n.length-1;c>=0;c--)try{n[c]?.()}catch{}}}const Hw={id:Po,name:()=>p("mod.gallery.enhancer.name"),description:()=>p("mod.gallery.enhancer.desc"),sites:["exhentai","ehentai"],pages:"any",defaultEnabled:!0,mount(e){qr?.();const t=Bw(e);qr=t,e.onCleanup(()=>{t(),qr===t&&(qr=null)})},unmount(){qr?.(),qr=null}},Fw=["gid","token","url","title","category","uploader","rating","pages","dateUploaded","dateFavorited","favcat","favcatTitle","favnote","thumbnail","tags"],Uw=/(\d+)\s+pages?\b/i,qw=/Favorited:\s*(\d{4}-\d{2}-\d{2}(?:\s+\d{2}:\d{2})?)/i,jw=/favcat=(\d)/i,Ww=/^Note:\s*/i,Wh=/^data:image\//i;function Kw(e){return e.trim().replace(/\/+$/,"")}function Vw(e){const n=(e.getAttribute("style")??"").match(/background-position\s*:\s*([^;]+)/i);if(n&&n[1])return n[1].trim();const r=e;return r.style&&typeof r.style.backgroundPosition=="string"?r.style.backgroundPosition:""}function Gw(e){const t=e.querySelector("img");if(!t)return null;const n=t.getAttribute("data-src")?.trim()??"",r=t.getAttribute("src")?.trim()??"";return n&&!Wh.test(n)?n:r&&!Wh.test(r)?r:n||r||null}function Yw(e,t){for(const n of t){const r=Array.from(e.querySelectorAll(n));for(const o of r){const s=(o.textContent??"").match(Uw);if(s&&s[1]){const i=Number.parseInt(s[1],10);if(Number.isFinite(i)&&i>=0)return i}}}return null}function Xw(e){const t=e.querySelector('[id^="favorited_"]');if(t){const a=t.textContent?.trim()??"";if(a)return a}const o=(e.querySelector(".gl3e")?.textContent??e.textContent??"").match(qw);return o&&o[1]?o[1].trim():null}function Jw(e,t,n){const r=[t?.getAttribute("title"),e.querySelector(".glfav")?.getAttribute("title"),e.querySelector(".glfav")?.textContent,e.querySelector('[id^="posted_"]')?.getAttribute("title")];for(const o of r){const a=o?.trim();if(!a)continue;return{favcat:n.has(a)?n.get(a)??null:null,favcatTitle:a}}return{favcat:null,favcatTitle:null}}function Zw(e){const t=e.querySelector('.glfnote, [id^="favnote_"]');return t&&(t.textContent??"").trim().replace(Ww,"").trim()||null}function Qw(e){const t={},n=Array.from(e.querySelectorAll(".gt, .gtl"));for(const r of n){const o=(r.getAttribute("title")||r.getAttribute("data-tag")||r.textContent||"").trim();if(!o)continue;const a=o.indexOf(":"),s=a>0?o.slice(0,a).trim().toLowerCase():"misc",i=a>0?o.slice(a+1).trim():o;if(!i)continue;const l=t[s]??(t[s]=[]);l.includes(i)||l.push(i)}return t}function ek(e,t,n,r){const o=e.querySelector('a[href*="/g/"]');if(!o)return null;const a=o.getAttribute("href")??"",s=pt(a);if(!s)return null;const l=(e.querySelector(".glink")?.textContent??o.getAttribute("title")??o.textContent??"").trim(),d=(e.querySelector(".cn, .cs")?.textContent??"").trim(),u=e.querySelector('[id^="posted_"]'),c=u?.textContent?.trim()||null,h=Xw(e),_=e.querySelector('a[href*="/uploader/"]')?.textContent?.trim()||null,f=e.querySelector(".ir"),b=f?Od(Vw(f)):null,{favcat:v,favcatTitle:w}=Jw(e,u,t),k=Zw(e),x=Gw(e),S=Yw(e,r),P=Qw(e);return{gid:s.gid,token:s.token,url:`${n}/g/${s.gid}/${s.token}/`,title:l,dateUploaded:c,dateFavorited:h,category:d,uploader:_,rating:b,favcat:v,favcatTitle:w,favnote:k,thumbnail:x,pages:S,tags:P}}function Kh(e,t){const n=new Map;return t&&t.forEach((o,a)=>{const s=o.trim();s&&a>=0&&a<=9&&n.set(s,a)}),Array.from(e.querySelectorAll(".ido > .nosel > .fp")).forEach((o,a)=>{const i=(o.getAttribute("onclick")??"").match(jw);let l=null;if(i&&i[1]?l=Number.parseInt(i[1],10):a<10&&!/show\s+all/i.test(o.textContent??"")&&(l=a),l===null||l<0||l>9)return;const d=Array.from(o.querySelectorAll("div")),u=(d.length>0?d[d.length-1]?.textContent:o.textContent)?.trim();u&&n.set(u,l)}),n}function Vh(e,t,n){const r=Kw(n),o=Wl(e);let a=[],s=[".gl3e div",".gl4c div",".gl5t div",".gl4m div"];o==="t"?(a=Array.from(e.querySelectorAll("div.itg.gld > div.gl1t")),s=[".gl5t div",".gl5t",".gl6t div","div"]):o==="e"?(a=Array.from(e.querySelectorAll("table.itg.glte tr")),s=[".gl3e div",".gl3e","td.gl2e div"]):o==="l"?(a=Array.from(e.querySelectorAll("table.itg.gltc tr")),s=[".gl4c div",".gl4c","td.gl4c"]):o==="m"||o==="p"?(a=Array.from(e.querySelectorAll("table.itg.gltm tr")),s=[".gl4m div",".gl4m","td.gl4m","td"]):a=Array.from(e.querySelectorAll("div.itg.gld > div.gl1t, table.itg tr"));const i=[];for(const l of a){const d=ek(l,t,r,s);d&&i.push(d)}return i}function Gh(e,t){const n=['.searchnav a[href*="next="]',"#dnext","#unext"];for(const r of n){const o=e.querySelector(r);if(!o)continue;const a=o.getAttribute("href")?.trim()??"";if(!(!a||a==="#"||/^javascript:/i.test(a)))try{const s=new URL(a,t).href;if(s===t)continue;return s}catch{continue}}return null}function Pl(e,t){return e.map(n=>t?`${n.url} - ${n.title}`:n.url).join(`
`)}function tk(e,t){return JSON.stringify({source_script:"exhentai-suite",source_site:t,date_generated:new Date().toISOString(),count:e.length,favorites:e},null,2)}function Et(e){if(e==null)return"";const t=String(e);return/[",\r\n]/.test(t)?`"${t.replace(/"/g,'""')}"`:t}function nk(e){const t=[];for(const[n,r]of Object.entries(e))for(const o of r)t.push(n?`${n}:${o}`:o);return t.join("; ")}function rk(e){const t=[Fw.join(",")];for(const n of e)t.push([Et(n.gid),Et(n.token),Et(n.url),Et(n.title),Et(n.category),Et(n.uploader),Et(n.rating),Et(n.pages),Et(n.dateUploaded),Et(n.dateFavorited),Et(n.favcat),Et(n.favcatTitle),Et(n.favnote),Et(n.thumbnail),Et(nk(n.tags))].join(","));return t.join(`\r
`)}function Sl(e,t,n){const r=new Blob([t],{type:n}),o=URL.createObjectURL(r),a=document.createElement("a");a.href=o,a.download=e,a.style.display="none",document.body.appendChild(a);try{a.click()}finally{a.remove(),window.setTimeout(()=>URL.revokeObjectURL(o),1e3)}}const Cl=10,ok=1500,ak=15e3;function ik(){try{const e=window,t=e.AudioContext??e.webkitAudioContext;if(!t)return null;const n=new t,r=n.createOscillator(),o=n.createGain();return o.gain.value=0,r.connect(o),o.connect(n.destination),r.start(),n.state==="suspended"&&n.resume().catch(()=>{}),{stop:()=>{try{r.stop()}catch{}try{r.disconnect(),o.disconnect()}catch{}n.close().catch(()=>{})}}}catch{return null}}function Yh(e,t){return e<=0||t.aborted?Promise.resolve():new Promise(n=>{const r=window.setTimeout(()=>{t.removeEventListener("abort",o),n()},e),o=()=>{window.clearTimeout(r),t.removeEventListener("abort",o),n()};t.addEventListener("abort",o,{once:!0})})}function Xh(e,t,n){let r=0;for(const o of n)t.has(o.gid)||(t.add(o.gid),e.push(o),r+=1);return r}async function sk(e,t,n,r,o){let a=new Error("Request failed");for(let s=1;s<=Cl;s+=1){if(r.aborted)throw new Error("Aborted");if(Ct())throw new sn(oo());try{const i=await ut({method:"GET",url:e,priority:3,timeout:25e3});if(i.status>=200&&i.status<300)return{text:i.text,finalUrl:i.finalUrl||e};a=new Error(`HTTP ${i.status}`)}catch(i){if(i instanceof sn)throw i;a=i instanceof Error?i:new Error("Request failed")}if(r.aborted)throw new Error("Aborted");if(s<Cl){const i=Math.min(ak,ok*s);o({phase:"retrying",page:t,itemsCount:n,addedOnPage:0,currentUrl:e,message:`Retry ${s}/${Cl} after ${a.message} (waiting ${Math.round(i/1e3)}s)`}),await Yh(i,r)}}throw a}async function lk(e){const{startUrl:t,delayMs:n,hideTable:r,signal:o,onProgress:a,onItems:s}=e,i=[],l=new Set,d=new Set([t]);let u=location.origin;try{u=new URL(t).origin}catch{}let c=null,h="";r&&(c=document.querySelector("table.itg, div.itg.gld"),c&&(h=c.style.display,c.style.display="none"));const g=ik();try{let _=Kh(document,fs()),f=1;const b=Vh(document,_,u),v=Xh(i,l,b);if(s?.(i),a({phase:"running",page:f,itemsCount:i.length,addedOnPage:v,currentUrl:t,message:`Page ${f}: parsed ${v} items (total ${i.length})`}),o.aborted)return a({phase:"stopped",page:f,itemsCount:i.length,addedOnPage:0,currentUrl:t,message:`Stopped at page ${f} (${i.length} items)`}),i;let w=Gh(document,t);for(;w&&!o.aborted&&!(d.has(w)||(d.add(w),await Yh(n+Math.floor(Math.random()*400),o),o.aborted));){const k=f+1;let x;try{x=await sk(w,k,i.length,o,a)}catch($){if(o.aborted)break;const I=$ instanceof Error?$.message:"Request failed";return a({phase:"error",page:k,itemsCount:i.length,addedOnPage:0,currentUrl:w,message:`Failed on page ${k}: ${I}`}),i}if(o.aborted)break;const S=ln(x.text);_.size===0&&(_=Kh(S,fs()));const P=Vh(S,_,u),C=Xh(i,l,P);if(f=k,s?.(i),a({phase:"running",page:f,itemsCount:i.length,addedOnPage:C,currentUrl:x.finalUrl,message:`Page ${f}: parsed ${C} items (total ${i.length})`}),P.length===0)break;w=Gh(S,x.finalUrl)}return o.aborted?a({phase:"stopped",page:f,itemsCount:i.length,addedOnPage:0,currentUrl:w??t,message:`Stopped at page ${f} (${i.length} items)`}):a({phase:"done",page:f,itemsCount:i.length,addedOnPage:0,currentUrl:t,message:`Completed ${f} pages (${i.length} items)`}),i}finally{g?.stop(),c&&(c.style.display=h)}}const ck="ehx-fav-export",dk=/[?&](page|prev|next|jump)=/i,uk=`
.__P__-favexp-stack {
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.__P__-favexp-controls {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 10px;
}

.__P__-favexp-field {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  font-size: 12px;
  color: var(--__P__-muted-foreground);
}

.__P__-favexp-select {
  width: 112px;
}

.__P__-favexp-switch-label {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  font-size: 12px;
  color: var(--__P__-foreground);
  cursor: pointer;
  user-select: none;
}

.__P__-favexp-status {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  font-size: 12px;
  color: var(--__P__-muted-foreground);
}

.__P__-favexp-log {
  height: 110px;
  overflow-y: auto;
  padding: 8px 10px;
  border-radius: var(--__P__-radius);
  border: 1px solid var(--__P__-border);
  background: var(--__P__-muted);
  color: var(--__P__-foreground);
  font-family: ui-monospace, SFMono-Regular, Menlo, Consolas, monospace;
  font-size: 11px;
  line-height: 1.45;
  box-sizing: border-box;
}

.__P__-favexp-log-line {
  white-space: pre-wrap;
  word-break: break-word;
}

.__P__-favexp-preview {
  font-family: ui-monospace, SFMono-Regular, Menlo, Consolas, monospace;
  font-size: 11px;
  line-height: 1.4;
}

.__P__-favexp-footer {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: flex-end;
  gap: 8px;
  width: 100%;
}

.__P__-favexp-footer-spacer {
  flex: 1 1 auto;
}
`;let Un=null,nn=null,Ao=null;function El(){Ao!==null&&(window.clearTimeout(Ao),Ao=null)}function Tl(e){const t=ft(),n=new Date().toISOString().slice(0,19).replace(/[:T]/g,"-");return`${t}-favorites-${n}.${e}`}function pk(){const e=new Date,t=String(e.getHours()).padStart(2,"0"),n=String(e.getMinutes()).padStart(2,"0"),r=String(e.getSeconds()).padStart(2,"0");return`${t}:${n}:${r}`}function Jh(){if(El(),nn&&(nn.abort(),nn=null),Un){const e=Un;Un=null,e.isOpen()&&e.close()}}function Va(){if(Un&&Un.isOpen())return;Vn({mode:"adopted"}),bt(ck,uk);let e=[],t=!0,n=!1;const o=dk.test(location.search)?cd({variant:"warning",title:p("fav.warnOffset")}):null,a=ce({label:p("fav.start"),variant:"default",size:"sm"}),s=Fc({className:"ehx-favexp-select",ariaLabel:p("fav.delay"),value:"2000",options:[{value:"1500",label:"1500 ms"},{value:"2000",label:"2000 ms"},{value:"3000",label:"3000 ms"},{value:"5000",label:"5000 ms"}]}),i=Ze({id:"ehx-favexp-hide-table",checked:!1,ariaLabel:p("fav.hideTable")}),l=m("label",{className:"ehx-favexp-switch-label"},[i,m("span",{textContent:p("fav.hideTable")})]),d=km({value:0,max:100,ariaLabel:p("fav.title")}),u=m("span",{textContent:p("fav.idle")}),c=m("span",{textContent:`0 ${p("fav.pages")} / 0 ${p("fav.items")}`}),h=m("div",{className:"ehx-favexp-log"});h.setAttribute("role","log"),h.setAttribute("aria-live","polite");const g=In({rows:10,readOnly:!0,resize:"vertical",className:"ehx-favexp-preview",placeholder:p("fav.idle"),ariaLabel:p("fav.title")}),_=ce({label:p("fav.toggleTitles"),variant:"outline",size:"sm",disabled:!0}),f=ce({label:p("common.copy"),variant:"secondary",size:"sm",disabled:!0}),b=ce({label:p("fav.downloadTxt"),variant:"default",size:"sm",disabled:!0}),v=ce({label:p("fav.downloadJson"),variant:"default",size:"sm",disabled:!0}),w=ce({label:p("fav.downloadCsv"),variant:"default",size:"sm",disabled:!0});function k(W){const G=m("div",{className:"ehx-favexp-log-line",textContent:`[${pk()}] ${W}`});h.appendChild(G),h.scrollTop=h.scrollHeight}function x(){const W=e.length>0;g.value=W?Pl(e,t):"",_.disabled=!W,f.disabled=!W,b.disabled=!W,v.disabled=!W,w.disabled=!W}function S(W){n=W,s.disabled=W,i.disabled=W,a.textContent="",a.appendChild(m("span",{textContent:p(W?"fav.stop":"fav.start")})),a.className=W?"ehx-ui-btn ehx-ui-btn--destructive ehx-ui-btn--size-sm":"ehx-ui-btn ehx-ui-btn--default ehx-ui-btn--size-sm"}function P(W){c.textContent=`${W.page} ${p("fav.pages")} / ${W.itemsCount} ${p("fav.items")}`,k(W.message),W.phase==="running"||W.phase==="retrying"?(u.textContent=`${p("fav.running")}...`,mr(d,null)):W.phase==="done"?(u.textContent=p("fav.done"),mr(d,W.itemsCount>0?100:0),W.itemsCount===0&&k(p("fav.noHits"))):W.phase==="stopped"?(u.textContent=p("fav.stopped"),mr(d,0)):W.phase==="error"&&(u.textContent=W.message,mr(d,0))}function C(){if(n)return;e=[],h.textContent="",x();const W=new AbortController;nn=W,S(!0),mr(d,null);const G=Number.parseInt(s.value,10),de=Number.isFinite(G)?G:1500,X=ea(i);lk({startUrl:location.href,delayMs:de,hideTable:X,signal:W.signal,onProgress:P,onItems:Z=>{e=Z.slice(),x()}}).finally(()=>{nn===W&&(nn=null),S(!1)})}function $(){nn&&nn.abort()}a.addEventListener("click",()=>{n?$():C()}),_.addEventListener("click",()=>{t=!t,x()}),f.addEventListener("click",()=>{if(e.length===0)return;Nt(Pl(e,t))&&(we({title:p("common.copied"),duration:2e3}),El(),f.textContent="",f.appendChild(m("span",{textContent:p("common.copied")})),Ao=window.setTimeout(()=>{Ao=null,f.textContent="",f.appendChild(m("span",{textContent:p("common.copy")}))},1500))}),b.addEventListener("click",()=>{e.length!==0&&Sl(Tl("txt"),Pl(e,t),"text/plain;charset=utf-8")}),v.addEventListener("click",()=>{e.length!==0&&Sl(Tl("json"),tk(e,ft()),"application/json;charset=utf-8")}),w.addEventListener("click",()=>{e.length!==0&&Sl(Tl("csv"),rk(e),"text/csv;charset=utf-8")});const I=m("div",{className:"ehx-favexp-stack"},[o,m("div",{className:"ehx-favexp-controls"},[a,m("div",{className:"ehx-favexp-field"},[m("span",{textContent:p("fav.delay")}),s]),l]),d,m("div",{className:"ehx-favexp-status"},[u,c]),h,g]),A=m("div",{className:"ehx-favexp-footer"},[_,m("div",{className:"ehx-favexp-footer-spacer"}),f,b,v,w]),O=hr({title:p("fav.title"),size:"lg",content:I,footer:[A],onClose:()=>{El(),nn&&(nn.abort(),nn=null),Un===O&&(Un=null)}});Un=O,O.open()}function hk(e){document.querySelectorAll('[data-ehx-fav-export="1"]').forEach(r=>{const o=r.querySelector(".fp:not(:has(.i))");o&&r.parentNode&&r.parentNode.insertBefore(o,r),r.remove()});const t=document.querySelector(".ido > .nosel");if(t){const r=t.querySelector(".fp:not(:has(.i))"),o=document.createElement("button");if(o.type="button",o.className="ehx-fav-export-btn",o.dataset.ehxFavExportBtn="1",o.textContent=p("fav.exportBtn"),o.addEventListener("click",a=>{a.preventDefault(),Va()}),r&&r.parentNode){const a=document.createElement("div");a.className="ehx-fav-nosel-actions",a.dataset.ehxFavExport="1",r.parentNode.insertBefore(a,r),a.appendChild(r),a.appendChild(o),e.onCleanup(()=>{a.parentNode&&a.parentNode.insertBefore(r,a),a.remove()});return}o.dataset.ehxFavExport="1",t.appendChild(o),e.onCleanup(()=>{o.remove()});return}const n=document.querySelector(".ido > .nosel");if(n){Vn({mode:"adopted"});const r=ce({label:p("fav.exportBtn"),size:"sm",variant:"outline",onClick:()=>Va()}),o=Xr([r],{theme:"dark"});o.dataset.ehxFavExport="1",o.style.display="inline-flex",o.style.margin="4px",n.appendChild(o),e.onCleanup(()=>{o.remove()})}}const fk={id:"favorites.export",name:()=>p("mod.favorites.export.name"),description:()=>p("mod.favorites.export.desc"),sites:["exhentai","ehentai"],pages:["favorites"],defaultEnabled:!0,mount(e){hk(e),e.onCleanup(()=>{Jh()})},unmount(){Jh()},menuCommands(){return[{id:"favorites.export.open",label:()=>p("fav.exportBtn"),action:Va}]}},Ga="data-ehx-reader-btn";function gk(e){return e.button!==0||e.ctrlKey||e.metaKey||e.shiftKey||e.altKey||e.defaultPrevented}function mk(){const e=Array.from(document.querySelectorAll("script"));for(const t of e){const n=t.textContent||"";if(!n.includes("showkey"))continue;const r=yo(n);if(r.showkey)return r.showkey}return null}function xk(e){document.querySelectorAll(`[${Ga}="1"]`).forEach(i=>i.remove());const t=pt(location.href);if(!t)return;let n=null;const r=()=>{if(n)return n;const i=tp(document,location.href),l=np(document),d=Ns(document,location.href);return n=Rs({gid:t.gid,token:t.token,pages:i,totalPages:l,nextThumbPageUrl:d,cacheImages:Jt().cacheImages}),n},o=(i,l)=>{const d=r();if(d.pages.length===0)return;const u=Jt();Gs({resolver:d,startIndex:i,galleryKey:t.key,settings:u,origin:l?(c,h)=>{const g=h.data;return g&&document.querySelector(`#gdt a[href*="/s/${g.imgkey}/"] img`)||l}:void 0})},a=document.getElementById("gd2")||document.getElementById("gdo");if(a){const i=Na(t.key),l=i?.lastPage&&i.lastPage>1?i.lastPage:0,d=document.createElement("button");d.type="button",d.setAttribute(Ga,"1"),d.textContent=l?`${p("reader.resumeBtn")} ${l}`:p("reader.openBtn"),d.style.cssText="margin: 6px 6px 0 0; padding: 4px 12px; font-size: 12px; font-weight: 600; cursor: pointer; border-radius: 6px; border: 1px solid var(--ehx-border, #52525b); background: var(--ehx-primary, #f4f4f5); color: var(--ehx-primary-foreground, #09090b);",d.addEventListener("click",u=>{u.preventDefault();const c=r();if(l>0){const h=c.pages.findIndex(g=>g.page===l);o(h>=0?h:0)}else o(0)}),a.appendChild(d),e.onCleanup(()=>d.remove())}const s=document.getElementById("gdt");if(s){const i=l=>{if(gk(l)||!Jt().interceptThumbs)return;const c=l.target?.closest('a[href*="/s/"]');if(!c||!s.contains(c))return;const h=Ar(c.href);if(!h)return;const _=r().pages.findIndex(f=>f.page===h.page);_<0||(l.preventDefault(),o(_,c.querySelector("img")||c))};s.addEventListener("click",i),e.onCleanup(()=>s.removeEventListener("click",i))}}function _k(e){if(document.querySelectorAll(`[${Ga}="1"]`).forEach(o=>o.remove()),document.querySelector(".ehx-sp-header"))return;const t=Ar(location.href);if(!t)return;const n=document.getElementById("i2")||document.getElementById("i1");if(!n)return;const r=document.createElement("button");r.type="button",r.setAttribute(Ga,"1"),r.textContent=p("reader.lightboxBtn"),r.style.cssText="margin: 4px 0 6px; padding: 3px 10px; font-size: 12px; font-weight: 600; cursor: pointer; border-radius: 6px; border: 1px solid var(--ehx-border, #52525b); background: var(--ehx-secondary, #27272a); color: var(--ehx-foreground, #fafafa);",r.addEventListener("click",o=>{o.preventDefault();const a=document.getElementById("img"),s=yo(document.documentElement.innerHTML||""),i={page:t.page,imgkey:t.imgkey,gid:t.gid,pageUrl:location.href,resolvedSrc:a?.currentSrc||a?.src||s.src||void 0,nl:s.nl||void 0,fullImgUrl:s.fullImgUrl||void 0},l=Rs({gid:t.gid,pages:[i],totalPages:1,nextThumbPageUrl:null,initialShowkey:mk()||s.showkey,cacheImages:Jt().cacheImages});Gs({resolver:l,startIndex:0,galleryKey:null,origin:a||void 0,settings:Jt()})}),n.appendChild(r),e.onCleanup(()=>r.remove())}const bk={id:Sa,name:()=>p("mod.gallery.reader.name"),description:()=>p("mod.gallery.reader.desc"),sites:["exhentai","ehentai"],pages:["galleryDetail","reader"],defaultEnabled:!0,mount(e){e.page==="galleryDetail"?xk(e):e.page==="reader"&&_k(e),e.onCleanup(()=>{Vs()})},unmount(){Vs()}},Zh="app.shell",vk={id:Zh,name:()=>p("mod.app.shell.name"),description:()=>p("mod.app.shell.desc"),sites:["exhentai","ehentai"],pages:"any",defaultEnabled:!0,persistent:!0,after:["auth"],mount(e){const t=s_();e.onCleanup(()=>{t()})}},qt="search.tagSuggest",No="cache",Qh="settings",ef=1440*60*1e3,yk=150,tf={showChips:!0,cacheTtlDays:1};function nf(e){if(!e||typeof e!="object"||Array.isArray(e))return{};const t={};for(const[n,r]of Object.entries(e))typeof r=="string"&&/^#[0-9a-f]{6}$/i.test(r.trim())&&(t[n.toLowerCase()]=r.trim());return t}function rf(e){return typeof e!="number"||!Number.isFinite(e)?tf.cacheTtlDays:Math.max(1,Math.min(365,Math.round(e)))}function qn(){const e=Kt(qt,Qh,{});return{showChips:typeof e?.showChips=="boolean"?e.showChips:tf.showChips,cacheTtlDays:rf(e?.cacheTtlDays),colors:nf(e?.colors)}}function Ya(e){const t=qn(),n={showChips:typeof e.showChips=="boolean"?e.showChips:t.showChips,cacheTtlDays:e.cacheTtlDays!==void 0?rf(e.cacheTtlDays):t.cacheTtlDays,colors:e.colors!==void 0?nf(e.colors):t.colors};return Tt(qt,Qh,n),n}function Ll(){return qn().cacheTtlDays*ef}let Io=null;function wk(e){let t=e;if(typeof t=="string")try{t=JSON.parse(t)}catch{return[]}if(!t||typeof t!="object"||!("tags"in t))return[];const n=t.tags;if(!n||typeof n!="object"||Array.isArray(n))return[];const r=[];for(const[o,a]of Object.entries(n)){if(!a||typeof a!="object")continue;const s=a;if(typeof s.tn!="string"||s.tn.length===0)continue;const i=typeof s.ns=="string"?s.ns:"",l={id:o,ns:i,tn:s.tn};typeof s.mid=="number"&&Number.isFinite(s.mid)&&(l.mid=s.mid),typeof s.mns=="string"&&s.mns.length>0&&(l.mns=s.mns),typeof s.mtn=="string"&&s.mtn.length>0&&(l.mtn=s.mtn),r.push(l)}return r}function $l(e,t){if(Io)return Io;const n=Kt(qt,No,{}),r=new Map;if(n&&typeof n=="object")for(const[o,a]of Object.entries(n))a&&typeof a=="object"&&typeof a.ts=="number"&&Array.isArray(a.items)&&e-a.ts<t&&r.set(o,a);return of(r),Io=r,r}function of(e){for(;e.size>yk;){const t=e.keys().next().value;if(t===void 0)break;e.delete(t)}}function kk(e){const t={};for(const[n,r]of e.entries())t[n]=r;Tt(qt,No,t)}function Pk(){Io=new Map,Tt(qt,No,{})}function Sk(e){const t=Date.now(),n=qn().cacheTtlDays*ef,r=Kt(qt,No,{});let o=0;const a={};if(r&&typeof r=="object")for(const[s,i]of Object.entries(r))i&&typeof i=="object"&&typeof i.ts=="number"&&Array.isArray(i.items)&&t-i.ts<n?a[s]=i:o+=1;return Io=null,Tt(qt,No,a),o}function af(){const e=Date.now(),t=Ll(),n=$l(e,t);let r=0;for(const o of n.values())e-o.ts<t&&(r+=1);return r}function Ck(e,t=Ll()){const n=e.trim().toLowerCase();if(n.length<2)return!1;const r=Date.now(),a=$l(r,t).get(n);return!!(a&&r-a.ts<t)}function Ek(e=ft()){return e==="exhentai"?"https://exhentai.org/api.php":"https://api.e-hentai.org/api.php"}async function Tk(e,t){const n=e.trim().toLowerCase();if(n.length<2)return[];const r=t?.ttlMs??Ll(),o=Date.now(),a=$l(o,r);if(!t?.bypassCache){const d=a.get(n);if(d&&o-d.ts<r)return a.delete(n),a.set(n,d),[...d.items];d&&a.delete(n)}const s=Ek(t?.site),i=await ut({method:"POST",url:s,headers:{"Content-Type":"application/json"},data:JSON.stringify({method:"tagsuggest",text:n}),kind:"api",priority:9});if(i.status<200||i.status>=300)throw new Error(`Tag suggest request failed with HTTP ${i.status}`);const l=wk(i.text);return a.delete(n),a.set(n,{ts:o,items:l}),of(a),kk(a),l}const Xa="bookmarks",Ja=50;function zo(e){return e.trim().toLowerCase()}function jr(e){return e.trim().toLowerCase()}function sf(e){return e==="-"||e==="~"?e:""}function lr(e,t){return`${zo(e)}:${jr(t)}`}function Wr(){const e=Kt(qt,Xa,[]);if(!Array.isArray(e))return[];const t=new Set,n=[];for(const r of e){if(!r||typeof r!="object")continue;const o=r;if(typeof o.tn!="string"||o.tn.trim().length===0)continue;const a=typeof o.ns=="string"?zo(o.ns):"",s=jr(o.tn),i=lr(a,s);if(t.has(i))continue;t.add(i);const l=sf(o.operator),d=typeof o.qualifier=="string"?o.qualifier.trim().toLowerCase():"";if(n.push({ns:a,tn:s,addedAt:typeof o.addedAt=="number"?o.addedAt:0,...l?{operator:l}:{},...d?{qualifier:d}:{}}),n.length>=Ja)break}return n}function Lk(e,t){const n=lr(e,t);return Wr().some(r=>lr(r.ns,r.tn)===n)}function Ml(e,t,n){const r=zo(e),o=jr(t);if(!o)return!1;const a=lr(r,o),s=Wr(),i=s.findIndex(c=>lr(c.ns,c.tn)===a);if(i>=0){const c=[...s.slice(0,i),...s.slice(i+1)];return Tt(qt,Xa,c),!1}const l=sf(n?.operator),d=n?.qualifier?.trim().toLowerCase()??"",u=[{ns:r,tn:o,addedAt:Date.now(),...l?{operator:l}:{},...d?{qualifier:d}:{}},...s].slice(0,Ja);return Tt(qt,Xa,u),!0}function $k(){const e=Wr().map(({ns:t,tn:n,operator:r,qualifier:o})=>({ns:t,tn:n,...r?{operator:r}:{},...o?{qualifier:o}:{}}));return JSON.stringify(e,null,2)}function Mk(e){let t;try{t=JSON.parse(e)}catch{return 0}if(!Array.isArray(t))return 0;const n=Wr(),r=new Set(n.map(i=>lr(i.ns,i.tn))),o=[...n],a=Date.now();let s=0;for(const i of t){if(o.length>=Ja)break;let l="",d="";if(typeof i=="string"){const c=i.trim();if(!c)continue;const h=c.indexOf(":");h>=0?(l=zo(c.slice(0,h)),d=jr(c.slice(h+1))):d=jr(c)}else if(i&&typeof i=="object"){const c=i;if(typeof c.tn!="string")continue;l=typeof c.ns=="string"?zo(c.ns):"",d=jr(c.tn)}else continue;if(!d)continue;const u=lr(l,d);r.has(u)||(r.add(u),o.push({ns:l,tn:d,addedAt:a}),s+=1)}return s>0&&Tt(qt,Xa,o.slice(0,Ja)),s}const Ak={a:"artist",c:"character",co:"cosplayer",f:"female",g:"group",l:"language",m:"male",x:"mixed",mix:"mixed",o:"other",p:"parody",r:"reclass",t:"temp",mis:"temp"},Nk=new Set(["artist","character","cosplayer","female","group","language","male","mixed","other","parody","reclass","temp"]),Ik={tg:"tag",wk:"weak",tt:"title",ti:"title",up:"uploader",upd:"uploaduid",gd:"gid",cm:"comment",fv:"favnote",fav:"favnote"},zk=new Set(["tag","weak","title","uploader","uploaduid","gid","comment","favnote"]);function Rk(e){const t=e.toLowerCase(),n=Ak[t];return n||(Nk.has(t)?t:null)}function Dk(e){const t=e.toLowerCase(),n=Ik[t];return n||(zk.has(t)?t:null)}function lf(e){const t=e.trim().toLowerCase();return t===""||t==="tag"||t==="weak"}function Ok(e){return e===""?"-":e==="-"?"~":""}function Bk(e){let t=e,n=!1;return t.endsWith("$")&&(n=!0,t=t.slice(0,-1)),t.startsWith('"')&&(t=t.slice(1)),t.endsWith('"')&&(t=t.slice(0,-1)),t.endsWith("$")&&(n=!0,t=t.slice(0,-1)),{term:t,exact:n}}function cf(e){const t=[],n=e.length;let r=0;for(;r<n;){for(;r<n&&/\s/.test(e.charAt(r));)r+=1;if(r>=n)break;const o=r;let a=!1;for(;r<n;){const s=e.charAt(r);if(s==='"')a=!a,r+=1;else{if(!a&&/\s/.test(s))break;r+=1}}t.push({start:o,end:r})}return t}function df(e){let t="",n=e;n.startsWith("-")?(t="-",n=n.slice(1)):n.startsWith("~")&&(t="~",n=n.slice(1));let r="",o=n.indexOf(":"),a=n.indexOf('"');if(o>0&&(a===-1||o<a)){const d=n.slice(0,o),u=Dk(d);u&&(r=u,n=n.slice(o+1))}let s="";if(lf(r)&&(o=n.indexOf(":"),a=n.indexOf('"'),o>0&&(a===-1||o<a))){const d=n.slice(0,o),u=Rk(d);u&&(s=u,n=n.slice(o+1))}const{term:i,exact:l}=Bk(n);return{raw:e,operator:t,qualifier:r,namespace:s,term:i,exact:l}}function Al(e,t){const n=Math.max(0,Math.min(t,e.length)),o=cf(e).find(l=>n>=l.start&&n<=l.end)??null;if(!o)return{start:n,end:n,raw:"",operator:"",qualifier:"",query:"",namespace:"",term:"",shouldAutocomplete:!0};const a=df(e.slice(o.start,o.end)),s=lf(a.qualifier),i=a.namespace?`${a.namespace}:${a.term}`:a.term;return{start:o.start,end:o.end,raw:a.raw,operator:a.operator,qualifier:a.qualifier,query:i,namespace:a.namespace,term:a.term,shouldAutocomplete:s}}function Kr(e){return cf(e).map(t=>df(e.slice(t.start,t.end)))}function Za(e){const t=e.qualifier?`${e.qualifier}:`:"",n=e.namespace?`${e.namespace}:`:"",r=e.exact?"$":"",a=/\s/.test(e.term)?`"${e.term}${r}"`:`${e.term}${r}`;return`${e.operator}${t}${n}${a}`}function Hk(e){return e.map(Za).filter(Boolean).join(" ")}function Fk(e,t,n="",r=""){const o=r.trim(),a=e.trim(),s=t.trim(),i=o?`${o}:`:"",l=a?`${a}:`:"",d=s.includes(" ")?`"${s}$"`:`${s}$`;return`${n}${i}${l}${d}`}const Uk=300,qk=150,uf=320,jk=180,Qa=4,Ro=8,Wk="ehx-tagsuggest",Kk=`
.__P__-ts-menu {
  position: fixed;
  z-index: 90;
  min-width: 280px;
  max-width: 520px;
  max-height: 320px;
  overflow-y: auto;
  overflow-x: hidden;
  border-radius: var(--__P__-radius);
  border: 1px solid var(--__P__-border);
  background: var(--__P__-popover);
  color: var(--__P__-popover-foreground);
  box-shadow: var(--__P__-shadow);
  font-family: var(--__P__-font);
  font-size: 12px;
  padding: 4px;
  box-sizing: border-box;
}

.__P__-ts-menu[hidden] {
  display: none;
}

.__P__-ts-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 4px 8px 6px 8px;
  font-size: 10px;
  font-weight: 600;
  letter-spacing: 0.4px;
  text-transform: uppercase;
  color: var(--__P__-muted-foreground);
  border-bottom: 1px solid var(--__P__-border);
  margin-bottom: 4px;
}

.__P__-ts-list {
  display: flex;
  flex-direction: column;
  gap: 2px;
}

.__P__-ts-row {
  display: flex;
  align-items: center;
  gap: 8px;
  width: 100%;
  padding: 6px 8px;
  border-radius: 6px;
  cursor: pointer;
  color: var(--__P__-popover-foreground);
  background: transparent;
  box-sizing: border-box;
  user-select: none;
  transition: background-color 100ms ease, box-shadow 100ms ease;
}

.__P__-ts-row:hover {
  background: var(--__P__-accent);
  color: var(--__P__-accent-foreground);
}

.__P__-ts-row--active {
  background: var(--__P__-accent);
  background: color-mix(in srgb, var(--__P__-primary) 14%, var(--__P__-accent));
  color: var(--__P__-accent-foreground);
  box-shadow: inset 2px 0 0 var(--__P__-primary);
}

.__P__-ts-badge {
  flex: 0 0 auto;
  display: inline-flex;
  align-items: center;
  height: 18px;
  padding: 0 6px;
  border-radius: 4px;
  font-size: 10px;
  font-weight: 600;
  line-height: 1;
  border: 1px solid var(--__P__-border);
  background: var(--__P__-secondary);
  color: var(--__P__-muted-foreground);
}

.__P__-ts-badge--female {
  border-color: rgba(244, 114, 182, 0.35);
  background: rgba(244, 114, 182, 0.14);
  color: #f9a8d4;
}

.__P__-ts-badge--male {
  border-color: rgba(96, 165, 250, 0.35);
  background: rgba(96, 165, 250, 0.14);
  color: #93c5fd;
}

.__P__-ts-badge--artist,
.__P__-ts-badge--group {
  border-color: rgba(251, 191, 36, 0.35);
  background: rgba(251, 191, 36, 0.14);
  color: #fcd34d;
}

.__P__-ts-badge--parody,
.__P__-ts-badge--character {
  border-color: rgba(167, 139, 250, 0.35);
  background: rgba(167, 139, 250, 0.14);
  color: #c4b5fd;
}

.__P__-ts-badge--language {
  border-color: rgba(52, 211, 153, 0.35);
  background: rgba(52, 211, 153, 0.14);
  color: #6ee7b7;
}

.__P__-ts-badge--mixed {
  border-color: rgba(251, 146, 60, 0.35);
  background: rgba(251, 146, 60, 0.14);
  color: #fdba74;
}

.__P__-ts-main {
  flex: 1 1 auto;
  min-width: 0;
  display: flex;
  align-items: baseline;
  gap: 6px;
  overflow: hidden;
}

.__P__-ts-name {
  font-size: 12px;
  font-weight: 500;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

.__P__-ts-match {
  background: color-mix(in srgb, var(--__P__-primary) 24%, transparent);
  color: inherit;
  border-radius: 2px;
  padding: 0 1px;
  font-weight: 600;
}

.__P__-ts-alias {
  font-size: 11px;
  color: var(--__P__-muted-foreground);
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

.__P__-ts-star {
  flex: 0 0 auto;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 26px;
  height: 26px;
  padding: 0;
  border: none;
  border-radius: 4px;
  background: transparent;
  color: var(--__P__-muted-foreground);
  line-height: 1;
  cursor: pointer;
  transition: color 120ms ease, background-color 120ms ease;
}

.__P__-ts-star:hover {
  background: var(--__P__-secondary);
  color: var(--__P__-foreground);
}

.__P__-ts-star--saved {
  color: #facc15;
}

.__P__-ts-star--saved:hover {
  color: #fde047;
}

.__P__-ts-empty {
  padding: 10px 8px;
  text-align: center;
  font-size: 11px;
  color: var(--__P__-muted-foreground);
}

.__P__-ts-error {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  padding: 10px 8px;
  font-size: 11px;
  color: var(--__P__-muted-foreground);
}

.__P__-ts-retry {
  padding: 3px 8px;
  border-radius: 4px;
  border: 1px solid var(--__P__-border);
  background: var(--__P__-secondary);
  color: var(--__P__-foreground);
  font-family: inherit;
  font-size: 11px;
  font-weight: 500;
  cursor: pointer;
  transition: background-color 120ms ease;
}

.__P__-ts-retry:hover {
  background: var(--__P__-accent);
}

.__P__-ts-box {
  flex: 1 1 auto;
  min-width: 200px;
  min-height: 34px;
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 5px;
  padding: 4px 8px;
  border-radius: var(--ehx-radius, 6px);
  border: 1px solid var(--ehx-input, #27272a);
  background: var(--ehx-background, #09090b);
  color: var(--ehx-foreground, #fafafa);
  font-family: var(--__P__-font);
  box-sizing: border-box;
  cursor: text;
  transition: border-color 150ms ease, box-shadow 150ms ease;
}

.__P__-ts-box[hidden] {
  display: none !important;
}

.__P__-ts-box:focus-within {
  border-color: var(--ehx-ring, #a1a1aa);
  box-shadow: 0 0 0 2px color-mix(in srgb, var(--ehx-ring, #a1a1aa) 25%, transparent);
}

.__P__-ts-inline-input {
  flex: 1 1 120px;
  min-width: 80px;
  height: 24px !important;
  padding: 0 2px !important;
  margin: 0 !important;
  border: none !important;
  outline: none !important;
  background: transparent !important;
  box-shadow: none !important;
  color: var(--ehx-foreground, #fafafa) !important;
  font-family: inherit;
  font-size: 13px !important;
  line-height: 24px !important;
}

.__P__-ts-inline-input::placeholder {
  color: var(--ehx-muted-foreground, #71717a);
}

.__P__-ts-chip {
  display: inline-flex;
  align-items: center;
  gap: 4px;
  height: 24px;
  padding: 0 5px;
  border-radius: 5px;
  font-size: 12px;
  font-weight: 500;
  line-height: 1;
  border: 1px solid var(--__P__-border);
  background: var(--__P__-secondary);
  color: var(--__P__-secondary-foreground);
  cursor: pointer;
  max-width: 100%;
  box-sizing: border-box;
  user-select: none;
  transition: filter 120ms ease, border-color 120ms ease;
}

.__P__-ts-chip:hover {
  filter: brightness(1.1);
}

.__P__-ts-chip--op-exclude {
  border-color: rgba(239, 68, 68, 0.45) !important;
  background: rgba(239, 68, 68, 0.16) !important;
  color: #fca5a5 !important;
}

.__P__-ts-chip--op-or {
  border-color: rgba(245, 158, 11, 0.45) !important;
  background: rgba(245, 158, 11, 0.16) !important;
  color: #fcd34d !important;
}

.__P__-ts-chip-op {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 15px;
  height: 15px;
  padding: 0;
  border: none;
  border-radius: 3px;
  background: rgba(255, 255, 255, 0.08);
  color: inherit;
  font-size: 11px;
  font-weight: 700;
  line-height: 1;
  cursor: pointer;
  opacity: 0.7;
}

.__P__-ts-chip-op:hover {
  opacity: 1;
  background: rgba(255, 255, 255, 0.18);
}

.__P__-ts-chip-ns {
  font-size: 11px;
  opacity: 0.78;
}

.__P__-ts-chip-term {
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
  max-width: 240px;
}

.__P__-ts-chip-rm {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 15px;
  height: 15px;
  padding: 0;
  border: none;
  border-radius: 3px;
  background: transparent;
  color: inherit;
  font-size: 13px;
  line-height: 1;
  cursor: pointer;
  opacity: 0.6;
}

.__P__-ts-chip-rm:hover {
  opacity: 1;
  background: rgba(239, 68, 68, 0.25);
  color: #fca5a5;
}

.__P__-ts-chip-editor {
  height: 24px !important;
  min-width: 120px;
  max-width: 300px;
  padding: 0 6px !important;
  margin: 0 !important;
  border-radius: 5px !important;
  border: 1px solid var(--ehx-primary, #3b82f6) !important;
  background: var(--ehx-background, #09090b) !important;
  color: var(--ehx-foreground, #fafafa) !important;
  font-family: inherit;
  font-size: 12px !important;
  outline: none !important;
  box-shadow: none !important;
  box-sizing: border-box;
}

.__P__-ts-chip--female {
  border-color: rgba(244, 114, 182, 0.4);
  background: rgba(244, 114, 182, 0.14);
  color: #f9a8d4;
}

.__P__-ts-chip--male {
  border-color: rgba(96, 165, 250, 0.4);
  background: rgba(96, 165, 250, 0.14);
  color: #93c5fd;
}

.__P__-ts-chip--artist,
.__P__-ts-chip--group {
  border-color: rgba(251, 191, 36, 0.4);
  background: rgba(251, 191, 36, 0.14);
  color: #fcd34d;
}

.__P__-ts-chip--parody,
.__P__-ts-chip--character {
  border-color: rgba(167, 139, 250, 0.4);
  background: rgba(167, 139, 250, 0.14);
  color: #c4b5fd;
}

.__P__-ts-chip--language {
  border-color: rgba(52, 211, 153, 0.4);
  background: rgba(52, 211, 153, 0.14);
  color: #6ee7b7;
}

.__P__-ts-chip--mixed {
  border-color: rgba(251, 146, 60, 0.4);
  background: rgba(251, 146, 60, 0.14);
  color: #fdba74;
}
`,Vk="ehx-tagsuggest-colors";function pf(){const e=qn().colors,t=[];for(const[n,r]of Object.entries(e))!/^[a-z]+$/i.test(n)||!/^#[0-9a-f]{6}$/i.test(r)||t.push(`.ehx-ts-badge--${n} { border-color: color-mix(in srgb, ${r} 45%, transparent) !important; background: color-mix(in srgb, ${r} 18%, transparent) !important; color: ${r} !important; }`,`.ehx-ts-chip--${n} { border-color: color-mix(in srgb, ${r} 45%, transparent) !important; color: ${r} !important; }`);bt(Vk,t.join(`
`))}function Gk(e){return st("svg",{width:14,height:14,viewBox:"0 0 24 24",fill:e?"currentColor":"none",stroke:"currentColor","stroke-width":2,"stroke-linecap":"round","stroke-linejoin":"round","aria-hidden":"true"},[st("polygon",{points:"12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"})])}function Nl(e,t){e.classList.toggle("ehx-ts-star--saved",t);const n=p(t?"ts.unpin":"ts.pin");e.title=n,e.setAttribute("aria-label",n),e.setAttribute("aria-pressed",String(t)),e.textContent="",e.appendChild(Gk(t))}function Yk(e,t){const n=t.trim().toLowerCase();if(!n)return[document.createTextNode(e)];const r=e.toLowerCase().indexOf(n);if(r===-1)return[document.createTextNode(e)];const o=[];return r>0&&o.push(document.createTextNode(e.slice(0,r))),o.push(m("mark",{className:"ehx-ts-match"},[e.slice(r,r+n.length)])),r+n.length<e.length&&o.push(document.createTextNode(e.slice(r+n.length))),o}function ei(e,t,n){n===null?e.removeAttribute(t):e.setAttribute(t,n)}let Mn=null,ti=null;function Il(){ti?.()}function Xk(e,t){Vn({mode:"adopted"}),bt(Wk,Kk);const n=It(),r=m("div",{className:"ehx-ts-menu",hidden:!0});r.setAttribute("role","listbox"),n.appendChild(r);const o=Xr([],{theme:"dark",className:"ehx-ts-box"}),a=document.createElement("input");a.type="text",a.className="ehx-ts-inline-input",a.autocomplete="off",a.spellcheck=!1,a.setAttribute("role","combobox"),a.setAttribute("aria-autocomplete","list"),a.setAttribute("aria-expanded","false"),o.appendChild(a);const s=e.style.display,i=e.getAttribute("autocomplete"),l=e.getAttribute("role"),d=e.getAttribute("aria-autocomplete"),u=e.getAttribute("aria-expanded"),c=e.getAttribute("placeholder")||"Search Keywords";e.insertAdjacentElement("afterend",o);let h=Kr(e.value),g=null,_=qn().showChips,f=_?a:e;const b=()=>{const F=qn().showChips;_=F,F?(e.style.display="none",o.hidden=!1,f=a):(e.style.display=s,o.hidden=!0,f=e,v())};function v(){const F=[...h.map(Za)],ie=a.value.trim();ie&&F.push(ie),e.value=F.filter(Boolean).join(" ")}function w(){a.placeholder=h.length===0?c:""}let k=!1,x=!1,S="bookmarks",P=[],C=-1,$=null,I="",A=null,O=null,W=null,G=0;function de(){A!==null&&(window.clearTimeout(A),A=null)}function X(){O!==null&&(window.clearTimeout(O),O=null)}function Z(){W!==null&&(window.clearTimeout(W),W=null)}function ne(F){h=[...F],_?v():e.value=Hk(h),H()}function V(F=a.value){const ie=Kr(F);if(ie.length===0)return!1;let fe=!1;for(const ve of ie)h.some(Ce=>Ce.namespace.toLowerCase()===ve.namespace.toLowerCase()&&Ce.term.toLowerCase()===ve.term.toLowerCase())||(h.push(ve),fe=!0);return a.value="",v(),H(),fe}function T(F,ie){if(g===ie){const Ee=document.createElement("input");Ee.type="text",Ee.className="ehx-ts-chip-editor",Ee.value=Za(F);let Je=!1;const Fe=Ge=>{if(!Je){if(Je=!0,g=null,Ge){const K=Kr(Ee.value),ee=[...h.slice(0,ie),...K,...h.slice(ie+1)];ne(ee)}else H();a.focus()}};return Ee.addEventListener("keydown",Ge=>{Ge.key==="Enter"?(Ge.preventDefault(),Fe(!0)):Ge.key==="Escape"&&(Ge.preventDefault(),Fe(!1))}),Ee.addEventListener("blur",()=>Fe(!0)),requestAnimationFrame(()=>{Ee.focus(),Ee.select()}),Ee}const fe=["ehx-ts-chip"];F.operator==="-"?fe.push("ehx-ts-chip--op-exclude"):F.operator==="~"?fe.push("ehx-ts-chip--op-or"):F.namespace&&fe.push(`ehx-ts-chip--${F.namespace}`);const ve=m("span",{className:fe.join(" "),title:p("ts.chipHint")}),Pe=document.createElement("button");Pe.type="button",Pe.className="ehx-ts-chip-op",Pe.textContent=F.operator==="-"?"−":F.operator==="~"?"~":"+",Pe.title="Toggle operator (+ / - / ~)",Pe.addEventListener("click",Ee=>{Ee.preventDefault(),Ee.stopPropagation();const Je=h.map((Fe,Ge)=>Ge===ie?{...Fe,operator:Ok(Fe.operator)}:Fe);ne(Je)}),ve.appendChild(Pe);const Ce=[];F.qualifier&&Ce.push(F.qualifier),F.namespace&&Ce.push(F.namespace),Ce.length>0&&F.term&&ve.appendChild(m("span",{className:"ehx-ts-chip-ns",textContent:`${Ce.join(":")}:`})),ve.appendChild(m("span",{className:"ehx-ts-chip-term",textContent:F.term?`${F.term}${F.exact?"$":""}`:F.raw}));const Ie=document.createElement("button");Ie.type="button",Ie.className="ehx-ts-chip-rm",Ie.textContent="×",Ie.title="Remove";const qe=()=>{const Ee=h.filter((Je,Fe)=>Fe!==ie);ne(Ee),a.focus()};return Ie.addEventListener("click",Ee=>{Ee.preventDefault(),Ee.stopPropagation(),qe()}),ve.appendChild(Ie),ve.addEventListener("click",Ee=>{Ee.preventDefault(),Ee.stopPropagation(),z(),g=ie,H()}),ve.addEventListener("auxclick",Ee=>{Ee.button===1&&(Ee.preventDefault(),qe())}),ve.addEventListener("mousedown",Ee=>{Ee.button===1&&Ee.preventDefault()}),ve}function H(){if(!_){b();return}for(const F of Array.from(o.children))F!==a&&F.remove();h.forEach((F,ie)=>{o.insertBefore(T(F,ie),a)}),w()}b();const oe=()=>{pf();const F=_;b(),!F&&_&&(h=Kr(e.value),a.value=""),H()};ti=oe,pf();function y(){const ie=(_?o:e).getBoundingClientRect(),fe=window.innerWidth,ve=window.innerHeight,Pe=Math.min(Math.max(ie.width,280),Math.min(520,fe-Ro*2)),Ce=Math.max(Ro,Math.min(ie.left,fe-Pe-Ro)),Ie=Math.max(0,ve-ie.bottom-Qa-Ro),qe=Math.max(0,ie.top-Qa-Ro),Ee=Ie<jk&&qe>Ie;if(r.style.left=`${Math.round(Ce)}px`,r.style.width=`${Math.round(Pe)}px`,Ee){const Je=Math.max(80,Math.min(uf,qe));r.style.maxHeight=`${Math.round(Je)}px`,r.style.top="",r.style.bottom=`${Math.round(ve-ie.top+Qa)}px`}else{const Je=Math.max(80,Math.min(uf,Ie));r.style.maxHeight=`${Math.round(Je)}px`,r.style.bottom="",r.style.top=`${Math.round(ie.bottom+Qa)}px`}}function q(){const F=k;k=!0,r.hidden=!1,f.setAttribute("aria-expanded","true"),F||ns("tag-suggest"),y()}function z(){X(),k=!1,C=-1,r.hidden=!0,f.setAttribute("aria-expanded","false")}const R=ts("tag-suggest",z);function Q(F){const ie=f.selectionStart??f.value.length,fe=$??Al(f.value,ie),ve=F.mtn?F.mns??F.ns:F.ns,Pe=F.mtn??F.tn,Ce=fe.operator||F.operator||"",Ie=fe.qualifier||F.qualifier||"",qe=Fk(ve,Pe,Ce,Ie);if(_){const[ee]=Kr(qe),_e=ve.trim().toLowerCase(),ye=Pe.trim().toLowerCase();!h.some(Be=>Be.namespace.toLowerCase()===_e&&Be.term.toLowerCase()===ye)&&ee&&(h=[...h,ee]),x=!0;try{a.value="",v()}finally{x=!1}H(),z(),a.focus();return}const Ee=Kr(e.value),Je=ve.trim().toLowerCase(),Fe=Pe.trim().toLowerCase(),Ge=fe.raw.trim().toLowerCase(),K=Ee.some(ee=>Ge&&ee.raw.trim().toLowerCase()===Ge?!1:ee.namespace.toLowerCase()===Je&&ee.term.toLowerCase()===Fe);x=!0;try{if(K)e.value=(e.value.slice(0,fe.start)+e.value.slice(fe.end)).replace(/\s{2,}/g," ").trimStart();else{const ee=e.value.slice(0,fe.start),_e=e.value.slice(fe.end),ye=ee.length>0&&!/\s$/.test(ee)?`${ee} `:ee,xe=_e.length>0&&/^\s/.test(_e)?_e:` ${_e}`;e.value=`${ye}${qe}${xe}`;const Be=Math.min(ye.length+qe.length+1,e.value.length);e.setSelectionRange(Be,Be)}e.focus(),e.dispatchEvent(new Event("input",{bubbles:!0}))}finally{x=!1}z()}function se(F,ie=!1){X();const fe=++G;I=F,!ie&&Ck(F)||(O=window.setTimeout(()=>{O=null,fe===G&&document.activeElement===f&&(S="loading",P=[],C=-1,L())},qk)),Tk(F,{site:t.site,bypassCache:ie}).then(Pe=>{X(),fe===G&&document.activeElement===f&&(Pe.length===0?(S="empty",P=[],C=-1):(S="suggestions",P=Pe.map(Ce=>({ns:Ce.ns,tn:Ce.tn,mns:Ce.mns,mtn:Ce.mtn})),C=0),L())}).catch(()=>{X(),fe===G&&document.activeElement===f&&(S="error",P=[],C=-1,L())})}function L(){const F=r.scrollTop;if(r.textContent="",S==="loading"){r.appendChild(m("div",{className:"ehx-ts-empty"},[p("ts.loading")])),q();return}if(S==="empty"){r.appendChild(m("div",{className:"ehx-ts-empty"},[p("ts.empty")])),q();return}if(S==="error"){const Pe=m("button",{type:"button",className:"ehx-ts-retry",onClick:Ce=>{Ce.preventDefault(),Ce.stopPropagation(),f.focus(),I.trim().length>=2&&se(I,!0)}},[p("common.retry")]);r.appendChild(m("div",{className:"ehx-ts-error"},[m("span",{},[p("ts.error")]),Pe])),q();return}if(P.length===0){z();return}const ie=p(S==="bookmarks"?"ts.bookmarks":"ts.tags");r.appendChild(m("div",{className:"ehx-ts-header"},[m("span",{},[ie]),m("span",{},[String(P.length)])]));const fe=m("div",{className:"ehx-ts-list"}),ve=S==="suggestions"?$?.term??"":"";P.forEach((Pe,Ce)=>{const Ie=Lk(Pe.ns,Pe.tn),qe=Pe.ns?`ehx-ts-badge ehx-ts-badge--${Pe.ns}`:"ehx-ts-badge",Ee=m("button",{type:"button",className:"ehx-ts-star",onClick:Ge=>{Ge.preventDefault(),Ge.stopPropagation();const K=Ml(Pe.ns,Pe.tn,{operator:$?.operator,qualifier:$?.qualifier});S==="bookmarks"?Y():Nl(Ee,K),f.focus()}});Nl(Ee,Ie);const Je=Pe.mtn?`→ ${Pe.mns?`${Pe.mns}:`:""}${Pe.mtn}`:null,Fe=m("div",{className:Ce===C?"ehx-ts-row ehx-ts-row--active":"ehx-ts-row",onMouseenter:()=>{C!==Ce&&(C=Ce,N())},onClick:Ge=>{Ge.preventDefault(),Q(Pe)}},[Pe.ns?m("span",{className:qe},[Pe.ns]):null,m("div",{className:"ehx-ts-main"},[m("span",{className:"ehx-ts-name"},Yk(Pe.tn,ve)),Je?m("span",{className:"ehx-ts-alias"},[Je]):null]),Ee]);Fe.setAttribute("role","option"),Fe.setAttribute("aria-selected",String(Ce===C)),fe.appendChild(Fe)}),r.appendChild(fe),q(),r.scrollTop=F}function N(){r.querySelectorAll(".ehx-ts-row").forEach((ie,fe)=>{const ve=fe===C;ie.classList.toggle("ehx-ts-row--active",ve),ie.setAttribute("aria-selected",String(ve)),ve&&ie instanceof HTMLElement&&ie.scrollIntoView({block:"nearest"})})}function Y(){X();const F=Wr();if(F.length===0){P=[],z();return}S="bookmarks",P=F.map(ie=>({ns:ie.ns,tn:ie.tn,operator:ie.operator,qualifier:ie.qualifier})),C=-1,L()}function te(){de(),X();const F=f.selectionStart??f.value.length,ie=Al(f.value,F);if($=ie,!ie.shouldAutocomplete){G+=1,P=[],z();return}if(ie.query.trim().length===0){G+=1,Y();return}if(ie.query.trim().length<2){G+=1,P=[],z();return}const fe=ie.query;A=window.setTimeout(()=>{A=null,se(fe)},Uk)}function re(){const F=f.selectionStart??f.value.length;if($=Al(f.value,F),!$.shouldAutocomplete){z();return}$.query.trim().length===0?Y():$.query.trim().length>=2&&te()}function ue(){_&&v(),!x&&te()}function Ae(){_||H()}function ke(){_&&(Z(),W=window.setTimeout(()=>{W=null;const F=a.value;(F.includes(":")||/\s/.test(F.trim()))&&V(F)},0))}function ze(){z()}function De(F){F.preventDefault()}function rt(F){F.target===o&&a.focus()}function Qe(){_&&v()}function xt(F){if(_&&F.key==="Backspace"&&a.value.length===0&&(a.selectionStart??0)===0&&h.length>0){F.preventDefault();const ie=h[h.length-1];h=h.slice(0,-1),ie&&(a.value=Za(ie)),v(),H(),a.focus();return}if(_&&F.key==="Enter"&&(!k||C<0)){if(a.value.trim().length>0){F.preventDefault(),V(),z();return}v();return}if(k){if(F.key==="Escape"){F.preventDefault(),z();return}if(P.length!==0){if(F.altKey&&!F.ctrlKey&&!F.metaKey&&(F.key.toLowerCase()==="b"||F.code==="KeyB")&&C>=0){const ie=P[C];if(ie){F.preventDefault();const fe=Ml(ie.ns,ie.tn,{operator:$?.operator,qualifier:$?.qualifier}),ve=ie.ns?`${ie.ns}:${ie.tn}`:ie.tn;if(S==="bookmarks")Y();else{const Ce=r.querySelectorAll(".ehx-ts-row")[C]?.querySelector(".ehx-ts-star");Ce&&Nl(Ce,fe)}we({title:p(fe?"ts.pin":"ts.unpin"),description:ve,variant:fe?"success":"default",duration:2200})}return}if(F.key==="ArrowDown"){F.preventDefault(),C=(C+1)%P.length,N();return}if(F.key==="ArrowUp"){F.preventDefault(),C=C<=0?P.length-1:C-1,N();return}if(F.key==="Tab"&&!F.shiftKey){const ie=P[C>=0?C:0];ie&&(F.preventDefault(),Q(ie));return}if(F.key==="Enter"&&C>=0){const ie=P[C];ie&&(F.preventDefault(),Q(ie))}}}}function it(F){if(!k)return;const ie=F.composedPath();ie.includes(o)||ie.includes(e)||ie.includes(r)||z()}function le(){k&&y()}const he=no(()=>{k&&L(),H()});return r.addEventListener("mousedown",De),o.addEventListener("click",rt),a.addEventListener("focus",re),a.addEventListener("input",ue),a.addEventListener("paste",ke),a.addEventListener("blur",ze),a.addEventListener("keydown",xt),e.addEventListener("focus",re),e.addEventListener("input",ue),e.addEventListener("change",Ae),e.addEventListener("blur",ze),e.addEventListener("keydown",xt),e.form?.addEventListener("submit",Qe),document.addEventListener("mousedown",it,!0),window.addEventListener("resize",le,{passive:!0}),window.addEventListener("scroll",le,{passive:!0,capture:!0}),H(),()=>{de(),X(),Z(),G+=1,he(),R(),ti===oe&&(ti=null),r.removeEventListener("mousedown",De),o.removeEventListener("click",rt),a.removeEventListener("focus",re),a.removeEventListener("input",ue),a.removeEventListener("paste",ke),a.removeEventListener("blur",ze),a.removeEventListener("keydown",xt),e.removeEventListener("focus",re),e.removeEventListener("input",ue),e.removeEventListener("change",Ae),e.removeEventListener("blur",ze),e.removeEventListener("keydown",xt),e.form?.removeEventListener("submit",Qe),document.removeEventListener("mousedown",it,!0),window.removeEventListener("resize",le),window.removeEventListener("scroll",le,!0),e.style.display=s,ei(e,"autocomplete",i),ei(e,"role",l),ei(e,"aria-autocomplete",d),ei(e,"aria-expanded",u),r.remove(),o.remove()}}const Jk={id:qt,name:()=>p("mod.search.tagSuggest.name"),description:()=>p("mod.search.tagSuggest.desc"),sites:["exhentai","ehentai"],pages:["galleryList","favorites"],defaultEnabled:!0,mount(e){Mn&&(Mn(),Mn=null);const t=document.querySelector('input[name="f_search"]');if(!t)return;const n=Xk(t,e);Mn=n,e.onCleanup(()=>{Mn===n&&(Mn=null),n()})},unmount(){Mn&&(Mn(),Mn=null)}},hf="settings",jt={softHide:!0,hideVisited:!1,showHidden:!1,filtersEnabled:!0,minPages:0,minRating:0,titleRegex:"",uploaderRegex:"",tagRegex:"",tagPreviewOnHover:!0,showRelativeTime:!0,showBar:!0};function ff(e){const t=e&&typeof e=="object"?e:{},n=typeof t.minPages=="number"&&Number.isFinite(t.minPages)?Math.max(0,Math.floor(t.minPages)):jt.minPages,r=typeof t.minRating=="number"&&Number.isFinite(t.minRating)?Math.max(0,Math.min(5,t.minRating)):jt.minRating;return{softHide:typeof t.softHide=="boolean"?t.softHide:jt.softHide,hideVisited:typeof t.hideVisited=="boolean"?t.hideVisited:jt.hideVisited,showHidden:typeof t.showHidden=="boolean"?t.showHidden:jt.showHidden,filtersEnabled:typeof t.filtersEnabled=="boolean"?t.filtersEnabled:jt.filtersEnabled,minPages:n,minRating:r,titleRegex:typeof t.titleRegex=="string"?t.titleRegex:jt.titleRegex,uploaderRegex:typeof t.uploaderRegex=="string"?t.uploaderRegex:jt.uploaderRegex,tagRegex:typeof t.tagRegex=="string"?t.tagRegex:jt.tagRegex,tagPreviewOnHover:typeof t.tagPreviewOnHover=="boolean"?t.tagPreviewOnHover:jt.tagPreviewOnHover,showRelativeTime:typeof t.showRelativeTime=="boolean"?t.showRelativeTime:jt.showRelativeTime,showBar:typeof t.showBar=="boolean"?t.showBar:jt.showBar}}function Pt(){const e=Kt(Nr,hf,{});return ff(e)}function ni(e){const t=ff({...Pt(),...e});return Tt(Nr,hf,t),t}function Zk(e){if(typeof e!="string"||!e)return[];const t=[];for(const n of e.split(/\r?\n/)){const r=n.trim();if(!(!r||r.startsWith("#")))try{t.push(new RegExp(r,"i"))}catch{}}return t}const ri=new Map,Qk=32;function zl(e){if(!e)return[];const t=ri.get(e);if(t)return t;const n=Zk(e);return ri.size>=Qk&&ri.clear(),ri.set(e,n),n}function eP(e,t){if(e.isHidden&&!t.showHidden)return"hidden";if(e.isVisited&&t.hideVisited)return"visited";if(!t.filtersEnabled)return null;if(t.minPages>0&&e.pages>0&&e.pages<t.minPages)return"pages";if(t.minRating>0&&e.rating!==null&&e.rating<t.minRating)return"rating";if(zl(t.titleRegex).some(a=>a.test(e.title)))return"title";if(zl(t.uploaderRegex).some(a=>a.test(e.uploader)))return"uploader";const o=zl(t.tagRegex);return o.length>0&&e.tags.some(a=>o.some(s=>s.test(a)))?"tag":null}const tP="ehx-tracker-history",Rl=25,nP=3e3,rP=`
.__P__-trh-toolbar {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 8px;
  margin-bottom: 12px;
}

.__P__-trh-count {
  margin-left: auto;
  font-size: 12px;
  color: var(--__P__-muted-foreground);
}

.__P__-trh-import-box {
  display: flex;
  flex-direction: column;
  gap: 8px;
  margin-bottom: 12px;
  padding: 10px;
  border-radius: var(--__P__-radius);
  border: 1px solid var(--__P__-border);
  background: var(--__P__-secondary);
}

.__P__-trh-import-box[hidden] {
  display: none;
}

.__P__-trh-import-actions {
  display: flex;
  align-items: center;
  gap: 8px;
  justify-content: flex-end;
}

.__P__-trh-list {
  display: flex;
  flex-direction: column;
  gap: 6px;
}

.__P__-trh-row {
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 8px;
  border-radius: var(--__P__-radius);
  border: 1px solid var(--__P__-border);
  background: var(--__P__-card);
  color: var(--__P__-card-foreground);
}

.__P__-trh-thumb {
  flex: 0 0 42px;
  width: 42px;
  height: 58px;
  border-radius: 4px;
  object-fit: cover;
  background: var(--__P__-muted);
  border: 1px solid var(--__P__-border);
}

.__P__-trh-info {
  flex: 1 1 auto;
  min-width: 0;
  display: flex;
  flex-direction: column;
  gap: 3px;
}

.__P__-trh-title {
  font-size: 13px;
  font-weight: 500;
  color: var(--__P__-foreground);
  text-decoration: none;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

.__P__-trh-title:hover {
  text-decoration: underline;
}

.__P__-trh-meta {
  font-size: 11px;
  color: var(--__P__-muted-foreground);
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

.__P__-trh-pager {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 10px;
  margin-top: 12px;
  font-size: 12px;
  color: var(--__P__-muted-foreground);
}
`,oi={visited:()=>p("tracker.visited"),hidden:()=>p("tracker.hidden"),downloaded:()=>p("tracker.downloaded")};function Dl(){window.dispatchEvent(new CustomEvent("ehx:tracker-changed"))}function gf(e,t){const n=[],r=Ws(e.ts,Vi());return r&&n.push(r),e.lastPage!==void 0&&n.push(e.totalPages!==void 0?`${e.lastPage}/${e.totalPages}`:`p.${e.lastPage}`),t&&(t.category&&n.push(t.category),t.filecount&&n.push(`${t.filecount}p`),t.rating&&n.push(`${t.rating}`),t.uploader&&n.push(t.uploader)),n.join(" | ")}let Vr=null;function mf(e="visited"){Vn({mode:"adopted"}),bt(tP,rP),Vr?.isOpen()&&Vr.close();const t={visited:0,hidden:0,downloaded:0},n={visited:0,hidden:0,downloaded:0},r={},o={};let a=null;const s=()=>{for(const u of["visited","hidden","downloaded"]){const c=r[u];c!==void 0&&(window.clearTimeout(c),delete r[u])}},i=()=>{if(!a)return;const u=a.querySelectorAll('[role="tab"]');["visited","hidden","downloaded"].forEach((h,g)=>{const _=u[g];_&&(_.textContent=`${oi[h]()} (${Cn(h)})`)})},l=u=>{const c=m("div",{className:"ehx-trh-panel"}),h=m("span",{className:"ehx-trh-count"}),g=m("div",{className:"ehx-trh-list"}),_=m("div",{className:"ehx-trh-pager"}),f=In({rows:4,placeholder:"gid.token:ts; | /g/12345/abcdef/ | JSON"}),b=m("div",{className:"ehx-trh-import-box",hidden:!0},[f,m("div",{className:"ehx-trh-import-actions"},[ce({label:p("common.close"),variant:"ghost",size:"sm",onClick:()=>{b.hidden=!0}}),ce({label:p("tracker.import"),size:"sm",onClick:()=>{const S=f.value.trim();if(!S)return;let P=0;if(S.startsWith("{")){const C=Ks(S);P=C.visited+C.hidden+C.downloaded}else P=fp(u,S);we({title:`${p("tracker.imported")}: ${P}`,variant:P>0?"success":"warning"}),f.value="",b.hidden=!0,i(),x(),Dl()}})])]);let v=!1;const w=ce({label:p("tracker.clear"),variant:"outline",size:"sm",onClick:()=>{if(!v){v=!0,w.textContent=`${p("tracker.clear")}?`,w.classList.add("ehx-ui-btn--destructive"),w.classList.remove("ehx-ui-btn--outline");const P=r[u];P!==void 0&&window.clearTimeout(P),r[u]=window.setTimeout(()=>{v=!1,delete r[u],w.textContent=p("tracker.clear"),w.classList.remove("ehx-ui-btn--destructive"),w.classList.add("ehx-ui-btn--outline")},nP);return}const S=r[u];S!==void 0&&(window.clearTimeout(S),delete r[u]),v=!1,w.textContent=p("tracker.clear"),w.classList.remove("ehx-ui-btn--destructive"),w.classList.add("ehx-ui-btn--outline"),pp(u),t[u]=0,we({title:p("tracker.cleared"),variant:"success"}),i(),x(),Dl()}}),k=m("div",{className:"ehx-trh-toolbar"},[ce({label:p("tracker.export"),variant:"outline",size:"sm",onClick:()=>{const S=hp(u);Nt(S)?we({title:p("common.copied"),variant:"success"}):(f.value=S,b.hidden=!1,f.focus(),f.select())}}),ce({label:p("tracker.import"),variant:"outline",size:"sm",onClick:()=>{b.hidden=!b.hidden,b.hidden||f.focus()}}),w,h]),x=()=>{const S=++n[u],P=js(u),C=P.length,$=Math.max(1,Math.ceil(C/Rl));t[u]>=$&&(t[u]=$-1);const I=t[u];if(h.textContent=String(C),g.replaceChildren(),_.replaceChildren(),C===0){g.appendChild(Pm({title:p("tracker.emptyTitle"),description:p("tracker.noRecords")}));return}const A=P.slice(I*Rl,(I+1)*Rl),O=new Map,W=[];for(const{key:G,record:de}of A){const X=Hs(G);if(!X)continue;const Z=Bd(X.gid,X.token),ne=m("img",{className:"ehx-trh-thumb",alt:"",loading:"lazy"});Z?.thumb&&(ne.src=Z.thumb);const V=m("a",{className:"ehx-trh-title",href:`${location.origin}/g/${X.gid}/${X.token}/`,target:"_blank",rel:"noopener noreferrer",textContent:Z?.title||G});Z?.title_jpn&&(V.title=Z.title_jpn);const T=m("div",{className:"ehx-trh-meta",textContent:gf(de,Z)}),H=ce({label:p("tracker.delete"),variant:"ghost",size:"sm",onClick:()=>{up(u,G),i(),x(),Dl()}}),oe=m("div",{className:"ehx-trh-row"},[ne,m("div",{className:"ehx-trh-info"},[V,T]),H]);g.appendChild(oe),O.set(G,{thumb:ne,title:V,meta:T,record:de}),Z||W.push({gid:X.gid,token:X.token})}$>1&&_.append(ce({label:p("ap.prev"),variant:"outline",size:"sm",disabled:I===0,onClick:()=>{t[u]=Math.max(0,I-1),x()}}),m("span",{textContent:`${I+1} / ${$}`}),ce({label:p("ap.next"),variant:"outline",size:"sm",disabled:I>=$-1,onClick:()=>{t[u]=Math.min($-1,I+1),x()}})),W.length>0&&xa(W).then(G=>{if(S===n[u]&&Vr?.isOpen())for(const[de,X]of G){const Z=O.get(de);Z&&(X.thumb&&(Z.thumb.src=X.thumb),X.title&&(Z.title.textContent=X.title),X.title_jpn&&(Z.title.title=X.title_jpn),Z.meta.textContent=gf(Z.record,X))}}).catch(()=>{})};return o[u]=x,c.append(k,b,g,_),x(),c};a=am({value:e,ariaLabel:p("tracker.history"),items:[{value:"visited",label:`${oi.visited()} (${Cn("visited")})`,content:()=>l("visited")},{value:"hidden",label:`${oi.hidden()} (${Cn("hidden")})`,content:()=>l("hidden")},{value:"downloaded",label:`${oi.downloaded()} (${Cn("downloaded")})`,content:()=>l("downloaded")}],onChange:u=>{o[u]?.()}});const d=hr({title:p("tracker.history"),size:"lg",content:[a],onClose:()=>{s(),Vr===d&&(Vr=null)}});Vr=d,d.open()}const oP="ehx-tracker-kit",xf="ehx-tracker-page-styles",aP=180,iP=450,sP=5,_f=1800,ai=12,lP=`
.__P__-tr-bar {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 6px 8px;
  margin: 6px auto;
  padding: 4px 10px;
  width: 100%;
  max-width: 1220px;
  border-radius: var(--__P__-radius);
  border: 1px solid var(--__P__-border);
  background: var(--__P__-card);
  color: var(--__P__-card-foreground);
  font-family: var(--__P__-font);
  font-size: 11px;
  box-sizing: border-box;
}

.__P__-tr-bar[hidden] {
  display: none;
}

.__P__-tr-stats {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 10px;
  color: var(--__P__-muted-foreground);
  margin-right: auto;
}

.__P__-tr-stat strong {
  color: var(--__P__-foreground);
  font-weight: 600;
}

.__P__-tr-actions {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 6px;
}

.__P__-tr-actions [hidden] {
  display: none !important;
}

.__P__-tr-preview {
  position: fixed;
  z-index: 85;
  width: 360px;
  max-width: 420px;
  max-height: 360px;
  overflow-y: auto;
  padding: 10px;
  border-radius: var(--__P__-radius);
  border: 1px solid var(--__P__-border);
  background: var(--__P__-popover);
  color: var(--__P__-popover-foreground);
  box-shadow: var(--__P__-shadow);
  font-family: var(--__P__-font);
  font-size: 12px;
  line-height: 1.4;
  pointer-events: none;
  box-sizing: border-box;
}

.__P__-tr-preview[hidden] {
  display: none;
}

.__P__-tr-pv-title {
  font-size: 13px;
  font-weight: 600;
  color: var(--__P__-foreground);
  margin-bottom: 2px;
  word-break: break-word;
}

.__P__-tr-pv-jp {
  font-size: 11px;
  color: var(--__P__-muted-foreground);
  margin-bottom: 6px;
  word-break: break-word;
}

.__P__-tr-pv-meta {
  font-size: 11px;
  color: var(--__P__-muted-foreground);
  padding-bottom: 6px;
  margin-bottom: 6px;
  border-bottom: 1px solid var(--__P__-border);
}

.__P__-tr-pv-groups {
  display: flex;
  flex-direction: column;
  gap: 4px;
}

.__P__-tr-pv-group {
  display: flex;
  align-items: flex-start;
  gap: 6px;
}

.__P__-tr-pv-ns {
  flex: 0 0 64px;
  font-size: 10px;
  font-weight: 600;
  text-transform: uppercase;
  color: var(--__P__-muted-foreground);
  padding-top: 2px;
}

.__P__-tr-pv-tags {
  flex: 1 1 auto;
  display: flex;
  flex-wrap: wrap;
  gap: 4px;
}

.__P__-tr-pv-tag {
  display: inline-block;
  padding: 1px 5px;
  border-radius: 4px;
  font-size: 11px;
  border: 1px solid var(--__P__-border);
  background: var(--__P__-secondary);
  color: var(--__P__-secondary-foreground);
}

.__P__-tr-pv-tag--female {
  border-color: rgba(244, 114, 182, 0.35);
  background: rgba(244, 114, 182, 0.14);
  color: #f9a8d4;
}

.__P__-tr-pv-tag--male {
  border-color: rgba(96, 165, 250, 0.35);
  background: rgba(96, 165, 250, 0.14);
  color: #93c5fd;
}

.__P__-tr-pv-tag--artist,
.__P__-tr-pv-tag--group {
  border-color: rgba(251, 191, 36, 0.35);
  background: rgba(251, 191, 36, 0.14);
  color: #fcd34d;
}

.__P__-tr-pv-tag--parody,
.__P__-tr-pv-tag--character {
  border-color: rgba(167, 139, 250, 0.35);
  background: rgba(167, 139, 250, 0.14);
  color: #c4b5fd;
}

.__P__-tr-pv-tag--language {
  border-color: rgba(52, 211, 153, 0.35);
  background: rgba(52, 211, 153, 0.14);
  color: #6ee7b7;
}

.__P__-tr-pv-tag--mixed {
  border-color: rgba(251, 146, 60, 0.35);
  background: rgba(251, 146, 60, 0.14);
  color: #fdba74;
}
`,cP=`
.ehx-tr-soft {
  opacity: 0.22 !important;
  transition: opacity 150ms ease;
}

.ehx-tr-soft:hover {
  opacity: 0.85 !important;
}

.ehx-tr-hard {
  display: none !important;
}

.ehx-tr-visited {
  box-shadow: inset 3px 0 0 var(--ehx-link, #3b82f6);
}

.ehx-tr-down {
  box-shadow: inset 3px 0 0 var(--ehx-success, #22c55e);
}

.ehx-tr-visited.ehx-tr-down {
  box-shadow: inset 3px 0 0 var(--ehx-success, #22c55e);
}

.ehx-tr-meta {
  display: inline-flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: center;
  gap: 4px;
  margin-left: 4px;
  margin-top: 6px;
  vertical-align: middle;
  font-family: system-ui, -apple-system, sans-serif;
  font-size: 10px;
  line-height: 1;
  opacity: 0.42;
  transition: opacity 140ms ease;
}

.gl1t:hover .ehx-tr-meta,
tr:hover .ehx-tr-meta,
.ehx-tr-meta:focus-within {
  opacity: 1;
}

.ehx-tr-sel-cb {
  width: 14px;
  height: 14px;
  margin: 0 2px 0 0;
  cursor: pointer;
  accent-color: var(--ehx-primary, #3b82f6);
}

.ehx-tr-sel-cb[hidden] {
  display: none;
}

.ehx-tr-badge {
  display: inline-flex;
  align-items: center;
  padding: 2px 5px;
  border-radius: 3px;
  font-size: 10px;
  font-weight: 600;
  white-space: nowrap;
  border: 1px solid var(--ehx-border, #27272a);
  background: var(--ehx-secondary, #27272a);
  color: var(--ehx-foreground, #fafafa);
}

.ehx-tr-badge[hidden] {
  display: none;
}

.ehx-tr-badge--visited {
  border-color: color-mix(in srgb, var(--ehx-link, #3b82f6) 45%, transparent);
  background: color-mix(in srgb, var(--ehx-link, #3b82f6) 18%, transparent);
  color: var(--ehx-link, #93c5fd);
}

.ehx-tr-badge--down {
  border-color: color-mix(in srgb, var(--ehx-success, #22c55e) 45%, transparent);
  background: color-mix(in srgb, var(--ehx-success, #22c55e) 18%, transparent);
  color: var(--ehx-success, #86efac);
}

.ehx-tr-hide-btn {
  padding: 2px 6px;
  border-radius: 3px;
  border: 1px solid var(--ehx-border, #27272a);
  background: var(--ehx-secondary, #27272a);
  color: var(--ehx-foreground, #fafafa);
  font-family: inherit;
  font-size: 10px;
  line-height: 1;
  cursor: pointer;
}

.ehx-tr-hide-btn:hover {
  background: var(--ehx-accent, #3f3f46);
  border-color: var(--ehx-ring, #a1a1aa);
  color: var(--ehx-foreground, #ffffff);
}
`,dP=/(\d+)\s*pages?/i;function Ol(e){const t=pt(e);if(t)return t.key;try{const n=new URL(e,location.origin),r=n.searchParams.get("gid"),o=n.searchParams.get("t")??n.searchParams.get("token");if(r&&o){const a=Number.parseInt(r,10);if(Number.isFinite(a)&&a>0&&/^[a-f0-9]+$/i.test(o))return`${a}.${o.toLowerCase()}`}}catch{}return null}function ii(e=document){const t=[],n=e.querySelectorAll(".itg");for(const r of n)if(r.matches("div.itg.gld"))for(const o of r.querySelectorAll(":scope > div.gl1t"))t.push(o);else if(r.matches("table.itg.gltm")||r.matches("table.itg.gltc")||r.matches("table.itg.glte"))for(const o of r.querySelectorAll("tr"))o.querySelector("th")||t.push(o);return t}function Do(e){return e.querySelector('.glname a[href*="/g/"]')??e.querySelector('.gl3m a[href*="/g/"]')??e.querySelector('.gl3e a[href*="/g/"]')??e.querySelector('a[href*="/g/"]')}function uP(e,t){return e.querySelector(".gl3e")??e.querySelector(".gl5t")??e.querySelector(".gl4t")??e.querySelector(".gl3m")??e.querySelector(".glname")??e.querySelector(".gl2e")??t.parentElement??e}function pP(e,t){const r=(e.querySelector(".glink")?.textContent??Do(e)?.textContent??"").trim(),a=(e.querySelector('.gl4m a, .gl5c a, .gl4c a, .gl3e a[href*="/uploader/"], a[href*="/uploader/"]')?.textContent??"").trim(),s=[],i=e.querySelectorAll(".gt, .gtl, .gtw");for(const h of i){const g=h.getAttribute("title");g&&g.includes(":")?s.push(g.trim()):h.textContent&&s.push(h.textContent.trim())}let l=0;const d=e.querySelectorAll(".gl3t, .gl5t, .gl4c, .gl5e, .gl3e, .gl4m, td");for(const h of d){const g=dP.exec(h.textContent??"");if(g&&g[1]){const _=Number.parseInt(g[1],10);if(Number.isFinite(_)&&_>0){l=_;break}}}const u=e.querySelector(".ir"),c=u?Od(u.style.backgroundPosition||""):null;return{key:t,title:r,uploader:a,tags:s,pages:l,rating:c,isVisited:Us(t),isHidden:ko(t)}}function hP(e){const t=new Map;for(const n of e){const r=n.indexOf(":"),o=r>=0?n.slice(0,r):"misc",a=r>=0?n.slice(r+1):n;let s=t.get(o);s||(s=[],t.set(o,s)),s.push(a)}return Array.from(t.entries())}let An=null,Bl=null;function bf(){Bl?.()}function fP(){Vn({mode:"adopted"}),bt(oP,lP);let e=document.getElementById(xf);e||(e=m("style",{id:xf,textContent:cP}),(document.head??document.documentElement).appendChild(e));const t=document.querySelector(".itg"),n=m("strong",{textContent:String(Cn("visited"))}),r=m("strong",{textContent:String(Cn("hidden"))}),o=m("strong",{textContent:"0"});let a=0,s=!1,i=null,l=null,d=null,u=null,c=0,h=0,g=0;const _=new Set,f=ce({label:"",size:"sm",variant:"outline",onClick:()=>{const L=Pt();ni({hideVisited:!L.hideVisited}),X()}}),b=ce({label:"",size:"sm",variant:"outline",onClick:()=>{const L=Pt();ni({showHidden:!L.showHidden}),X()}}),v=ce({label:"",size:"sm",variant:"outline",onClick:()=>{const L=Pt();ni({filtersEnabled:!L.filtersEnabled}),X()}}),w=ce({label:p("tracker.history"),size:"sm",variant:"outline",onClick:()=>mf("visited")});let k=!1;const x=new Set;let S=null;const P=ce({label:p("tracker.selectMode"),size:"sm",variant:"outline",onClick:()=>{k=!k,k||(x.clear(),S=null),X()}}),C=ce({label:p("tracker.openSelected"),size:"sm",variant:"default",onClick:()=>{if(Ct()){we({title:p("antiban.toast"),variant:"destructive"});return}const L=[];for(const N of ii()){const Y=N.dataset.ehxKey;if(!Y||!x.has(Y))continue;const te=Do(N);te&&L.push({key:Y,href:te.href,card:N})}L.length!==0&&(we({title:`${p("tracker.batchOpened")}: ${L.length}`,variant:"success"}),L.forEach((N,Y)=>{const te=Y===0?0:Math.floor(Math.random()*350),re=window.setTimeout(()=>{_.delete(re),!Ct()&&(rr(N.key),window.open(N.href,"_blank","noopener,noreferrer"),G(N.card,Pt()),de(Pt()))},Y*_f+te);_.add(re)}),x.clear(),S=null,k=!1,X())}});C.hidden=!0;const $=ce({label:p("tracker.hideSelected"),size:"sm",variant:"outline",onClick:()=>{for(const L of x)ko(L)||qs(L);x.clear(),S=null,k=!1,X()}});$.hidden=!0;const I=ce({label:p("tracker.batchOpen"),size:"sm",variant:"secondary",onClick:()=>Z()});I.title="Open first 5 unvisited galleries on this page";const A=Xr([m("div",{className:"ehx-tr-stats"},[m("span",{className:"ehx-tr-stat"},[`${p("tracker.visited")}: `,n]),m("span",{className:"ehx-tr-stat"},[`${p("tracker.hidden")}: `,r]),m("span",{className:"ehx-tr-stat"},[`${p("tracker.hiddenCount")}: `,o])]),m("div",{className:"ehx-tr-actions"},[f,b,v,w,P,C,$,I])],{theme:"dark",className:"ehx-tr-bar"});t&&(document.querySelectorAll(".ehx-tr-bar").forEach(L=>L.remove()),t.insertAdjacentElement("beforebegin",A));const O=m("div",{className:"ehx-tr-preview",hidden:!0});It().appendChild(O);const W=L=>{A.hidden=!L.showBar,n.textContent=String(Cn("visited")),r.textContent=String(Cn("hidden")),o.textContent=String(a),f.textContent=L.hideVisited?p("tracker.showVisited"):p("tracker.hideVisited"),b.textContent=L.showHidden?p("tracker.hideHidden"):p("tracker.showHidden"),v.textContent=L.filtersEnabled?p("tracker.filtersOn"):p("tracker.filtersOff"),P.textContent=p(k?"common.close":"tracker.selectMode");const N=x.size;C.hidden=!k||N===0,$.hidden=!k||N===0,C.textContent=`${p("tracker.openSelected")} (${N})`,$.textContent=`${p("tracker.hideSelected")} (${N})`,I.hidden=k},G=(L,N)=>{const Y=Do(L);if(!Y)return!1;const te=pt(Y.href);if(!te)return!1;const re=te.key;L.dataset.ehxTracked="1",L.dataset.ehxKey=re;let ue=L.querySelector(":scope .ehx-tr-meta");if(!ue){const F=m("span",{className:"ehx-tr-badge ehx-tr-badge--visited",hidden:!0}),ie=m("span",{className:"ehx-tr-badge ehx-tr-badge--down",textContent:"DL",hidden:!0}),fe=m("button",{type:"button",className:"ehx-tr-hide-btn",onClick:Pe=>{Pe.preventDefault(),Pe.stopPropagation(),qs(re);const Ce=Pt();G(L,Ce),de(Ce)}}),ve=document.createElement("input");ve.type="checkbox",ve.className="ehx-tr-sel-cb",ve.dataset.ehxKey=re,ve.hidden=!k,ve.addEventListener("click",Pe=>{if(Pe.stopPropagation(),Pe.shiftKey&&S&&S!==re){const Ce=Array.from(document.querySelectorAll(".ehx-tr-sel-cb")).filter(Ee=>!Ee.hidden&&Ee.offsetParent!==null),Ie=Ce.findIndex(Ee=>Ee.dataset.ehxKey===S),qe=Ce.findIndex(Ee=>Ee.dataset.ehxKey===re);if(Ie>=0&&qe>=0){const[Ee,Je]=Ie<qe?[Ie,qe]:[qe,Ie],Fe=ve.checked;for(let Ge=Ee;Ge<=Je;Ge+=1){const K=Ce[Ge];if(!K)continue;K.checked=Fe;const ee=K.dataset.ehxKey;ee&&(Fe?x.add(ee):x.delete(ee))}W(Pt())}}S=re}),ve.addEventListener("change",()=>{ve.checked?x.add(re):x.delete(re),W(Pt())}),ue=m("span",{className:"ehx-tr-meta"},[ve,F,ie,fe]),uP(L,Y).appendChild(ue)}const Ae=ue.querySelector(".ehx-tr-sel-cb");Ae&&(Ae.hidden=!k,Ae.checked=x.has(re));const ke=ue.querySelector(".ehx-tr-badge--visited"),ze=ue.querySelector(".ehx-tr-badge--down"),De=ue.querySelector(".ehx-tr-hide-btn"),rt=Na(re),Qe=rt!==null,xt=dp(re),it=ko(re);ke&&(ke.hidden=!Qe,Qe&&(ke.textContent=N.showRelativeTime&&Ws(rt.ts,Vi())||p("tracker.visited"))),ze&&(ze.hidden=!xt),De&&(De.textContent=p(it?"tracker.unhide":"tracker.hide"),De.setAttribute("aria-pressed",String(it)));const le=pP(L,re),he=eP(le,N);return L.dataset.ehxFilterReason=he??"",L.classList.toggle("ehx-tr-visited",Qe),L.classList.toggle("ehx-tr-down",xt),he!==null?(L.classList.toggle("ehx-tr-soft",N.softHide),L.classList.toggle("ehx-tr-hard",!N.softHide),!0):(L.classList.remove("ehx-tr-soft","ehx-tr-hard"),!1)},de=L=>{let N=0;for(const Y of ii())Y.dataset.ehxFilterReason&&(N+=1);a=N,W(L)},X=()=>{if(!s){s=!0;try{const L=Pt();let N=0;for(const Y of ii())G(Y,L)&&(N+=1);a=N,W(L)}finally{s=!1}}};Bl=X;const Z=()=>{if(Ct()){we({title:p("antiban.toast"),variant:"destructive"});return}const L=Pt(),N=[];for(const Y of ii()){if(Y.classList.contains("ehx-tr-soft")||Y.classList.contains("ehx-tr-hard"))continue;const te=Do(Y);if(!te)continue;const re=pt(te.href);if(!(!re||Us(re.key)||ko(re.key))&&(N.push({key:re.key,href:te.href,card:Y}),N.length>=sP))break}if(N.length===0){we({title:p("tracker.noRecords"),variant:"warning"});return}we({title:`${p("tracker.batchOpened")}: ${N.length}`,variant:"success"}),N.forEach((Y,te)=>{const re=te===0?0:Math.floor(Math.random()*350),ue=window.setTimeout(()=>{if(_.delete(ue),Ct()){for(const Ae of _)window.clearTimeout(Ae);_.clear(),we({title:p("antiban.toast"),variant:"destructive"});return}rr(Y.key),window.open(Y.href,"_blank","noopener,noreferrer"),G(Y.card,Pt()),de(Pt())},te*_f+re);_.add(ue)}),W(L)},ne=(L,N)=>{const Y=window.innerWidth,te=window.innerHeight,re=O.getBoundingClientRect(),ue=re.width||360,Ae=re.height||200;let ke=L+16;ke+ue+ai>Y&&(ke=Math.max(ai,L-ue-16));let ze=N+16;ze+Ae+ai>te&&(ze=Math.max(ai,N-Ae-16)),O.style.left=`${Math.round(ke)}px`,O.style.top=`${Math.round(ze)}px`},V=()=>{l!==null&&(window.clearTimeout(l),l=null),d=null,u=null,c+=1,O.hidden=!0},T=L=>{const N=[];L.category&&N.push(L.category),L.filecount&&N.push(`${L.filecount}p`),L.rating&&N.push(`rating ${L.rating}`),L.uploader&&N.push(L.uploader);const te=hP(L.tags??[]).map(([re,ue])=>m("div",{className:"ehx-tr-pv-group"},[m("span",{className:"ehx-tr-pv-ns",textContent:re}),m("div",{className:"ehx-tr-pv-tags"},ue.map(Ae=>m("span",{className:`ehx-tr-pv-tag ehx-tr-pv-tag--${re}`,textContent:Ae})))]));O.replaceChildren(m("div",{className:"ehx-tr-pv-title",textContent:L.title||""}),L.title_jpn&&L.title_jpn!==L.title?m("div",{className:"ehx-tr-pv-jp",textContent:L.title_jpn}):"",m("div",{className:"ehx-tr-pv-meta",textContent:N.join(" | ")}),m("div",{className:"ehx-tr-pv-groups"},te)),O.hidden=!1,ne(h,g)},H=L=>{if(!Pt().tagPreviewOnHover)return;const N=L.target;if(!(N instanceof Element))return;const Y=N.closest('[data-ehx-tracked="1"]');if(!Y||Y.closest("table.itg.glte")||Y===d)return;const te=Y.dataset.ehxKey,re=Do(Y);if(!te||!re)return;const ue=pt(re.href);if(!ue)return;V(),d=Y,u=te,h=L.clientX,g=L.clientY;const Ae=++c;l=window.setTimeout(()=>{if(l=null,u!==te||Ae!==c)return;const ke=Bd(ue.gid,ue.token);if(ke){T(ke);return}Ct()||xa([{gid:ue.gid,token:ue.token}]).then(ze=>{if(u!==te||Ae!==c)return;const De=ze.get(te);De&&T(De)}).catch(()=>{})},iP)},oe=L=>{h=L.clientX,g=L.clientY,O.hidden||ne(L.clientX,L.clientY)},y=L=>{if(!d)return;const N=L.relatedTarget;N instanceof Node&&d.contains(N)||V()},q=L=>{L.key==="Escape"&&!O.hidden&&V()},z=L=>{if(L.type==="auxclick"&&L.button!==1)return;const N=L.target;if(!(N instanceof Element)||N.closest(".ehx-tr-hide-btn"))return;const Y=N.closest('a[href*="/g/"]');if(!Y)return;const te=pt(Y.href);if(!te)return;rr(te.key);const re=Y.closest('[data-ehx-tracked="1"]'),ue=Pt();re&&G(re,ue),de(ue)},R=()=>{i!==null&&window.clearTimeout(i),i=window.setTimeout(()=>{i=null,X()},aP)},Q=t?.parentElement??document.querySelector(".ido")??document.body,se=new MutationObserver(L=>{if(s)return;let N=!1;for(const Y of L)if(!(Y.type!=="childList"||Y.addedNodes.length===0)){for(const te of Y.addedNodes)if(te instanceof Element){if(te.classList.contains("ehx-tr-meta")||te.classList.contains("ehx-tr-bar"))continue;if(te.matches(".itg, tr, .gl1t")||te.querySelector('.itg, a[href*="/g/"]')){N=!0;break}}if(N)break}N&&R()});return Q&&se.observe(Q,{childList:!0,subtree:!0}),document.addEventListener("click",z,!0),document.addEventListener("auxclick",z,!0),document.addEventListener("pointerover",H,!0),document.addEventListener("pointermove",oe,{passive:!0}),document.addEventListener("pointerout",y,!0),window.addEventListener("scroll",V,{passive:!0}),window.addEventListener("keydown",q),window.addEventListener("ehx:page-appended",R),window.addEventListener("ehx:tracker-changed",X),X(),()=>{V(),se.disconnect(),i!==null&&(window.clearTimeout(i),i=null);for(const L of _)window.clearTimeout(L);_.clear(),document.removeEventListener("click",z,!0),document.removeEventListener("auxclick",z,!0),document.removeEventListener("pointerover",H,!0),document.removeEventListener("pointermove",oe),document.removeEventListener("pointerout",y,!0),window.removeEventListener("scroll",V),window.removeEventListener("keydown",q),window.removeEventListener("ehx:page-appended",R),window.removeEventListener("ehx:tracker-changed",X),A.remove(),O.remove(),e?.remove();for(const L of document.querySelectorAll('[data-ehx-tracked="1"]'))L.removeAttribute("data-ehx-tracked"),L.removeAttribute("data-ehx-key"),L.removeAttribute("data-ehx-filter-reason"),L.classList.remove("ehx-tr-soft","ehx-tr-hard","ehx-tr-visited","ehx-tr-down");for(const L of document.querySelectorAll(".ehx-tr-meta"))L.remove();Bl=null}}function gP(){const e=r=>{if(r instanceof Element){const o=r.closest("a[href]");if(o){const s=Ol(o.href);if(s)return s}const a=r.closest("form[action]");if(a){const s=Ol(a.action);if(s)return s}}return Ol(location.href)},t=r=>{const o=r.target;if(!(o instanceof Element))return;const a=!!o.closest('a[href*="gettorrent"], a[href*=".torrent"], a[href*="magnet:"]'),s=!!o.closest('input[type="submit"], button[type="submit"], a[href*="hath"], a[href*="start="]');if(!a&&!s)return;const i=e(o);i&&Ir(i)},n=r=>{const o=e(r.target);o&&Ir(o)};return document.addEventListener("click",t,!0),document.addEventListener("submit",n,!0),()=>{document.removeEventListener("click",t,!0),document.removeEventListener("submit",n,!0)}}const mP={id:"gallery.tracker",name:()=>p("mod.gallery.tracker.name"),description:()=>p("mod.gallery.tracker.desc"),sites:["exhentai","ehentai"],pages:"any",defaultEnabled:!0,mount(e){An&&(An(),An=null),Promise.resolve().then(()=>L0).then(({hydrateTrackerFromIdb:o})=>o().then(a=>{a&&window.dispatchEvent(new CustomEvent("ehx:tracker-changed"))}));let t=null;const n=location.pathname.includes("/archiver.php"),r=e.page==="torrents"||location.pathname.includes("/gallerytorrents.php");if(e.page==="galleryDetail"){const o=pt(location.href);o&&rr(o.key)}else r||n?t=gP():Vl(e.page)&&(t=fP());if(e.page==="favorites"){const o=document.getElementById("favform");if(o){let a=null;const s=i=>{const l=i.target;if(l instanceof HTMLInputElement&&!(l.type!=="checkbox"||l.name!=="modifygids[]")){if(i.shiftKey&&a&&a!==l){const d=Array.from(o.querySelectorAll('input[type="checkbox"][name="modifygids[]"]')),u=d.indexOf(a),c=d.indexOf(l);if(u>=0&&c>=0){const[h,g]=u<c?[u,c]:[c,u],_=l.checked;for(let f=h;f<=g;f+=1){const b=d[f];b&&(b.checked=_)}}}a=l}};o.addEventListener("click",s),e.onCleanup(()=>o.removeEventListener("click",s))}}t&&(An=t,e.onCleanup(()=>{An===t&&(t(),An=null)}))},unmount(){An&&(An(),An=null)}},xP=`
.__P__-hub-dialog {
  width: min(1060px, 95vw) !important;
  max-width: 1060px !important;
}

.__P__-hub-sidetabs {
  height: min(680px, 76vh) !important;
  min-height: min(680px, 76vh) !important;
  max-height: min(680px, 76vh) !important;
}

.__P__-hub-sidetabs > * {
  min-height: 0;
}

.__P__-hub-stack {
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.__P__-hub-two-col {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 10px 14px;
}

@media (max-width: 720px) {
  .__P__-hub-two-col {
    grid-template-columns: 1fr;
  }
}

.__P__-hub-select {
  height: 30px;
  min-width: 128px;
  padding: 0 26px 0 10px;
  border-radius: calc(var(--__P__-radius) - 1px);
  border: 1px solid var(--__P__-border);
  background: var(--__P__-background);
  color: var(--__P__-foreground);
  font-family: var(--__P__-font);
  font-size: 12px;
  cursor: pointer;
  outline: none;
  appearance: none;
  -webkit-appearance: none;
  background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='12' height='12' viewBox='0 0 24 24' fill='none' stroke='%23a1a1aa' stroke-width='2.2' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpath d='m6 9 6 6 6-6'/%3E%3C/svg%3E");
  background-repeat: no-repeat;
  background-position: right 8px center;
  background-size: 12px 12px;
}

.__P__-hub-select:hover,
.__P__-hub-select:focus {
  border-color: var(--__P__-ring);
}

.__P__-hub-example {
  display: flex;
  flex-direction: column;
  gap: 8px;
  padding: 10px 12px;
  border-radius: var(--__P__-radius);
  border: 1px dashed var(--__P__-border);
  background: color-mix(in srgb, var(--__P__-background) 80%, var(--__P__-card));
}

.__P__-hub-example-k {
  font-size: 10px;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.06em;
  color: var(--__P__-muted-foreground);
}

.__P__-hub-manga-bubble {
  display: flex;
  align-items: center;
  justify-content: center;
  min-height: 76px;
  padding: 12px 18px;
  border-radius: 999px;
  border: 2px solid #27272a;
  background: #ffffff;
  color: #09090b;
  font-size: 14px;
  line-height: 1.25;
  text-align: center;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.25);
  transition: all 140ms ease;
}

.__P__-hub-swatch-row {
  display: inline-flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 5px;
}

.__P__-hub-color-chip {
  height: 24px;
  min-width: 24px;
  padding: 0 6px;
  border-radius: 6px;
  border: 1px solid var(--__P__-border);
  background: var(--__P__-secondary);
  color: var(--__P__-foreground);
  font-size: 10px;
  font-weight: 600;
  cursor: pointer;
}

.__P__-hub-color-chip[data-active="1"] {
  border-color: var(--__P__-primary);
  box-shadow: 0 0 0 1px var(--__P__-primary);
}

.__P__-hub-preset-chips {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 5px;
}

.__P__-hub-preset-chip {
  padding: 2px 8px;
  border-radius: 999px;
  border: 1px solid var(--__P__-border);
  background: var(--__P__-secondary);
  color: var(--__P__-foreground);
  font-size: 11px;
  cursor: pointer;
  transition: border-color 120ms ease, background-color 120ms ease;
}

.__P__-hub-preset-chip:hover {
  border-color: var(--__P__-ring);
  background: var(--__P__-accent);
}

.__P__-hub-block {
  display: flex;
  flex-direction: column;
  gap: 6px;
  width: 100%;
}

.__P__-hub-label {
  font-size: 12px;
  font-weight: 500;
  color: var(--__P__-foreground);
}

.__P__-hub-muted {
  font-size: 12px;
  color: var(--__P__-muted-foreground);
  margin: 0;
  line-height: 1.45;
}

.__P__-hub-grid {
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: 6px;
  width: 100%;
}

.__P__-hub-swatches {
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: 6px;
  width: 100%;
}

.__P__-hub-swatch-btn {
  display: flex;
  align-items: center;
  gap: 6px;
  width: 100%;
  padding: 5px 8px;
  border-radius: calc(var(--__P__-radius) - 2px);
  border: 1px solid var(--__P__-border);
  background: var(--__P__-secondary);
  color: var(--__P__-foreground);
  font-family: var(--__P__-font);
  font-size: 11px;
  font-weight: 500;
  cursor: pointer;
  text-align: left;
  box-sizing: border-box;
  transition: border-color 120ms ease, background-color 120ms ease;
}

.__P__-hub-swatch-btn:hover {
  border-color: var(--__P__-ring);
}

.__P__-hub-swatch-btn[data-active="1"] {
  border-color: var(--__P__-primary);
  box-shadow: 0 0 0 1px var(--__P__-primary);
}

.__P__-hub-dot {
  width: 12px;
  height: 12px;
  border-radius: 9999px;
  flex-shrink: 0;
  border: 1px solid rgba(255, 255, 255, 0.16);
}

.__P__-hub-preview {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  padding: 10px 12px;
  border-radius: var(--__P__-radius);
  border: 1px solid var(--__P__-border);
  background: var(--__P__-background);
}

.__P__-hub-mod-row {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
  padding: 8px 0;
  border-bottom: 1px solid var(--__P__-border);
}

.__P__-hub-mod-row:last-child {
  border-bottom: none;
  padding-bottom: 0;
}

.__P__-hub-mod-info {
  display: flex;
  flex-direction: column;
  gap: 2px;
  min-width: 0;
}

.__P__-hub-mod-name {
  font-size: 12px;
  font-weight: 600;
  color: var(--__P__-foreground);
}

.__P__-hub-mod-desc {
  font-size: 11px;
  color: var(--__P__-muted-foreground);
}

.__P__-hub-mod-right {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 8px;
  flex-shrink: 0;
}

.__P__-hub-num {
  width: 92px;
}

.__P__-hub-bm-list {
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
}

.__P__-hub-bm-pill {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  padding: 3px 8px;
  border-radius: 9999px;
  border: 1px solid var(--__P__-border);
  background: var(--__P__-secondary);
  color: var(--__P__-foreground);
  font-size: 11px;
}

.__P__-hub-bm-del {
  border: none;
  background: transparent;
  color: var(--__P__-muted-foreground);
  cursor: pointer;
  padding: 0 2px;
  font-size: 13px;
  line-height: 1;
}

.__P__-hub-bm-del:hover {
  color: var(--__P__-destructive);
}
`;function IP(e){return e}let jn=null,Wn=null,Oo=null,Bo=null,Ho=null,Hl=!1;function _P(e){const t=Cx().map(h=>{const g=hn({text:h.locked?p("settings.modules.locked"):h.enabled?p("settings.modules.active"):p("settings.modules.off"),variant:h.locked?"secondary":h.enabled?"success":"outline"}),_=Ze({checked:h.enabled,disabled:h.locked,onChange:f=>{xd(h.id,f)}});return m("div",{className:"ehx-hub-mod-row"},[m("div",{className:"ehx-hub-mod-info"},[m("div",{className:"ehx-hub-mod-name",textContent:h.name}),h.description?m("div",{className:"ehx-hub-mod-desc",textContent:h.description}):null]),m("div",{className:"ehx-hub-mod-right"},[g,_])])}),n=at({title:p("settings.tab.modules"),content:t}),r=Lt({value:ud(),options:[{value:"auto",label:p("common.lang.auto")},{value:"ru",label:p("common.lang.ru")},{value:"en",label:p("common.lang.en")}],onChange:h=>{yx(h)}}),o=Lt({value:ch(),options:["br","bl","tr","tl"].map(h=>({value:h,label:p(`settings.dockPos.${h}`)})),onChange:h=>{e1(h),kf()?.rerender()}}),a=ce({label:p("settings.updates.check"),variant:"outline",size:"sm",onClick:async()=>{a.disabled=!0;try{const h=await es(!0);h?.hasUpdate?we({title:`${p("common.updateAvailable")}: v${h.latestVersion}`,variant:"success"}):we(h?{title:`${p("common.upToDate")}: v${h.currentVersion}`,variant:"success"}:{title:p("common.updateFailed"),variant:"destructive"})}finally{a.disabled=!1}}}),s=at({title:p("settings.general"),content:[m("div",{className:"ehx-hub-stack"},[be({label:p("common.language"),control:r}),be({label:p("settings.dockPos"),control:o}),m("div",{className:"ehx-hub-mod-right"},[a])])]}),i=hn({text:p("antiban.ok"),variant:"success"}),l=ce({label:p("antiban.reset"),variant:"outline",size:"sm",onClick:()=>{Vx(),d()}}),d=()=>{const h=oo();if(h>0){const g=Math.max(1,Math.ceil(h/1e3));i.textContent=`${p("antiban.cooldown")} ${g}s`,i.className="ehx-ui-badge ehx-ui-badge--destructive",l.hidden=!1}else i.textContent=p("antiban.ok"),i.className="ehx-ui-badge ehx-ui-badge--success",l.hidden=!0};e.updateAntibanStatus=d,d();const u=Lt({value:ha(),options:["safe","balanced","fast"].map(h=>({value:h,label:p(`antiban.profile.${h}`)})),onChange:h=>{Hx(h)}}),c=at({title:p("antiban.title"),content:[m("div",{className:"ehx-hub-stack"},[be({label:p("antiban.profile"),control:u}),be({label:p("antiban.status"),control:m("div",{className:"ehx-hub-mod-right"},[i,l])})])]});return m("div",{className:"ehx-hub-stack"},[s,c,n])}function bP(){const e=Xp(),t=m("div",{className:"ehx-hub-grid"}),n=new Map,r=c=>{for(const[h,g]of n)g.dataset.active=h===c?"1":"0"};for(const c of tl){const h=Up[c],g=Tm({bg:h.bg,surface:h.surface,accent:h.accent}),_=m("button",{type:"button",className:"ehx-hub-swatch-btn",dataset:{active:c===e.preset?"1":"0"},onClick:()=>{const f=al({preset:c});r(f.preset)}},[g,m("span",{textContent:h.label})]);n.set(c,_),t.appendChild(_)}const o=m("div",{className:"ehx-hub-swatches"}),a=new Map,s=c=>{for(const[h,g]of a)g.dataset.active=h===c?"1":"0"};for(const c of Op){const h=c==="theme"?"linear-gradient(135deg,#3b82f6,#f43f5e)":c==="zinc"?"#a1a1aa":qp[c],g=m("button",{type:"button",className:"ehx-hub-swatch-btn",dataset:{active:c===e.accent?"1":"0"},onClick:()=>{const _=al({accent:c});s(_.accent)}},[m("span",{className:"ehx-hub-dot",style:{background:h}}),m("span",{textContent:p(`settings.accent.${c}`)})]);a.set(c,g),o.appendChild(g)}const i=Lt({value:e.radius,options:Bp.map(c=>({value:c,label:p(`settings.radius.${c}`)})),onChange:c=>{al({radius:c})}}),l=m("div",{className:"ehx-hub-example"},[m("span",{className:"ehx-hub-example-k",textContent:p("settings.example")}),m("div",{className:"ehx-hub-preview"},[m("span",{className:"ehx-hub-label",textContent:p("settings.preview.title")}),hn({text:p("settings.preview.tag"),variant:"secondary"}),hn({text:"female:mind control",variant:"default"}),ce({label:p("settings.preview.btn"),size:"sm",variant:"default"})])]),d="https://raw.githubusercontent.com/bropines/exhentai-auth-userscript/main/extras/ehx-preload.user.css",u=at({title:p("stylus.title"),content:[m("div",{className:"ehx-hub-stack"},[m("p",{className:"ehx-hub-muted",textContent:p("stylus.desc")}),m("div",{className:"ehx-hub-mod-right"},[ce({label:p("stylus.install"),href:d,target:"_blank",size:"sm",variant:"default"}),ce({label:p("stylus.copyUrl"),size:"sm",variant:"outline",onClick:()=>{Nt(d),we({title:p("common.copied"),variant:"success"})}})])])]});return m("div",{className:"ehx-hub-stack"},[at({title:p("settings.shadcn.preset"),content:[t]}),at({title:p("settings.shadcn.accent"),content:[m("div",{className:"ehx-hub-stack"},[o,be({label:p("settings.shadcn.radius"),control:i}),l])]}),u])}function vP(){const e=ce({label:`${p("shell.clearCache")} (${Zx()})`,variant:"outline",size:"sm",onClick:()=>{Qx(),e.textContent=`${p("shell.clearCache")} (0)`,we({title:p("shell.cacheCleared"),variant:"success"})}});return m("div",{className:"ehx-hub-stack"},[at({title:p("mod.app.shell.name"),content:[m("div",{className:"ehx-hub-stack"},[m("p",{className:"ehx-hub-muted",textContent:p("mod.app.shell.desc")}),m("div",{className:"ehx-hub-mod-right"},[e])])]})])}function yP(){const e=qn(),t=Ze({checked:e.showChips,onChange:_=>{Ya({showChips:_}),Il()}}),n=Lt({value:String(e.cacheTtlDays),options:[{value:"1",label:"1d"},{value:"7",label:"7d"},{value:"30",label:"30d"}],onChange:_=>{Ya({cacheTtlDays:Number(_)||1})}}),r=ce({label:`${p("ts.clearCache")} (${af()})`,variant:"outline",size:"sm",onClick:()=>{Pk(),r.textContent=`${p("ts.clearCache")} (0)`,we({title:p("ts.cacheCleared"),variant:"success"})}}),o=ce({label:"Purge expired",variant:"outline",size:"sm",onClick:()=>{const _=Sk();r.textContent=`${p("ts.clearCache")} (${af()})`,we({title:`Purged: ${_}`,variant:"success"})}}),a={female:"#f472b6",male:"#60a5fa",artist:"#fbbf24",group:"#fbbf24",parody:"#a78bfa",character:"#a78bfa",language:"#34d399",mixed:"#fb923c",other:"#a1a1aa"},s=new Map,i=m("div",{style:{display:"grid",gridTemplateColumns:"repeat(auto-fill, minmax(120px, 1fr))",gap:"6px"}});for(const[_,f]of Object.entries(a)){const b=document.createElement("input");b.type="color",b.value=e.colors[_]??f,b.style.cssText="width:24px;height:24px;padding:0;border:1px solid var(--ehx-border);border-radius:4px;background:transparent;cursor:pointer;",b.addEventListener("change",()=>{const v=qn().colors;Ya({colors:{...v,[_]:b.value}}),Il()}),s.set(_,b),i.appendChild(m("label",{style:{display:"flex",alignItems:"center",gap:"6px",fontSize:"12px",cursor:"pointer"}},[b,m("span",{textContent:_})]))}const l=ce({label:"Reset colors",variant:"outline",size:"sm",onClick:()=>{Ya({colors:{}});for(const[_,f]of s)f.value=a[_]??"#a1a1aa";Il()}}),d=m("div",{className:"ehx-hub-bm-list"}),u=()=>{d.textContent="";const _=Wr();if(_.length===0){d.appendChild(m("p",{className:"ehx-hub-muted",textContent:p("ts.noBookmarks")}));return}for(const f of _){const b=f.ns?`${f.ns}:${f.tn}`:f.tn,v=m("button",{type:"button",className:"ehx-hub-bm-del",textContent:"×",title:p("ts.unpin"),onClick:()=>{Ml(f.ns,f.tn),u()}});d.appendChild(m("span",{className:"ehx-hub-bm-pill"},[m("span",{textContent:b}),v]))}};u();const c=In({placeholder:'[{"ns":"female","tn":"mind control"}]',rows:2}),h=ce({label:p("tracker.import"),variant:"outline",size:"sm",onClick:()=>{const _=Mk(c.value);_>0&&(c.value="",u(),we({title:`${p("tracker.imported")}: ${_}`,variant:"success"}))}}),g=ce({label:p("ts.copyBookmarks"),variant:"outline",size:"sm",onClick:()=>{Nt($k()),we({title:p("common.copied"),variant:"success"})}});return m("div",{className:"ehx-hub-stack"},[at({title:p("mod.search.tagSuggest.name"),content:[m("div",{className:"ehx-hub-stack"},[be({label:p("ts.chipsToggle"),control:t}),be({label:p("ts.cacheTtl"),control:n}),m("div",{className:"ehx-hub-mod-right"},[o,r])])]}),at({title:"Tag colors",content:[m("div",{className:"ehx-hub-stack"},[i,m("div",{className:"ehx-hub-mod-right"},[l])])]}),at({title:p("ts.bookmarksManage"),content:[m("div",{className:"ehx-hub-stack"},[d,m("div",{className:"ehx-hub-block"},[m("span",{className:"ehx-hub-label",textContent:p("ts.importBookmarks")}),c]),m("div",{className:"ehx-hub-mod-right"},[g,h])])]})])}function wP(){const e=Pt(),t=l=>{ni(l),bf()},n=gt({type:"number",value:String(e.minPages),className:"ehx-hub-num",onChange:()=>t({minPages:Math.max(0,Number.parseInt(n.value,10)||0)})}),r=gt({type:"number",value:String(e.minRating),className:"ehx-hub-num",onChange:()=>t({minRating:Math.max(0,Math.min(5,Number.parseFloat(r.value)||0))})});r.setAttribute("step","0.5");const o=In({value:e.titleRegex,rows:2,onChange:()=>t({titleRegex:o.value})}),a=In({value:e.uploaderRegex,rows:2,onChange:()=>t({uploaderRegex:a.value})}),s=In({value:e.tagRegex,rows:2,onChange:()=>t({tagRegex:s.value})}),i=In({placeholder:"Paste exported JSON...",rows:2});return m("div",{className:"ehx-hub-stack"},[at({title:p("mod.gallery.tracker.name"),content:[m("div",{className:"ehx-hub-stack"},[be({label:p("tracker.showBar"),control:Ze({checked:e.showBar,onChange:l=>t({showBar:l})})}),be({label:p("tracker.softHide"),control:Ze({checked:e.softHide,onChange:l=>t({softHide:l})})}),be({label:p("tracker.hideVisited"),control:Ze({checked:e.hideVisited,onChange:l=>t({hideVisited:l})})}),be({label:p("tracker.showHidden"),control:Ze({checked:e.showHidden,onChange:l=>t({showHidden:l})})}),be({label:p("tracker.showRelativeTime"),control:Ze({checked:e.showRelativeTime,onChange:l=>t({showRelativeTime:l})})}),be({label:p("tracker.tagPreview"),control:Ze({checked:e.tagPreviewOnHover,onChange:l=>t({tagPreviewOnHover:l})})}),m("div",{className:"ehx-hub-mod-right"},[ce({label:p("tracker.openHistory"),size:"sm",variant:"outline",onClick:()=>mf("visited")})])])]}),at({title:p("settings.tab.filters"),content:[m("div",{className:"ehx-hub-stack"},[be({label:p("tracker.filtersEnabled"),control:Ze({checked:e.filtersEnabled,onChange:l=>t({filtersEnabled:l})})}),m("div",{className:"ehx-hub-two-col"},[be({label:p("tracker.minPages"),control:n}),be({label:p("tracker.minRating"),control:r})]),m("div",{className:"ehx-hub-block"},[m("span",{className:"ehx-hub-label",textContent:p("tracker.titleRegex")}),o]),m("div",{className:"ehx-hub-block"},[m("span",{className:"ehx-hub-label",textContent:p("tracker.uploaderRegex")}),a]),m("div",{className:"ehx-hub-block"},[m("span",{className:"ehx-hub-label",textContent:p("tracker.tagRegex")}),s,m("div",{className:"ehx-hub-preset-chips"},[m("span",{className:"ehx-hub-muted",textContent:p("settings.regexExamples")}),...["ai generated","chinese","sample|wip"].map(l=>m("button",{type:"button",className:"ehx-hub-preset-chip",textContent:l,onClick:()=>{const d=s.value.trim();s.value=d?`${d}
${l}`:l,s.dispatchEvent(new Event("change"))}}))])]),m("div",{className:"ehx-hub-block"},[i]),m("div",{className:"ehx-hub-mod-right"},[ce({label:p("tracker.export"),size:"sm",variant:"outline",onClick:()=>{Nt(gp()),we({title:p("common.copied"),variant:"success"})}}),ce({label:p("tracker.import"),size:"sm",variant:"outline",onClick:()=>{const l=Ks(i.value),d=l.visited+l.hidden+l.downloaded;i.value="",bf(),we({title:`${p("tracker.imported")}: ${d}`,variant:"success"})}})])])]})])}function kP(){const e=(o,a,s)=>{const i=document.createElement("select");i.className="ehx-hub-select";for(const[l,d]of a){const u=document.createElement("option");u.value=l,u.textContent=d,i.appendChild(u)}return i.value=o,i.addEventListener("change",()=>s(i.value)),i},t=tn(),n=e(String(t.maxPages),[["0","Unlimited (0)"],["3","3 pages"],["5","5 pages"],["10","10 pages"],["20","20 pages"],["50","50 pages"]],o=>En({maxPages:Number.parseInt(o,10)||0})),r=e(String(t.delayMs),[["800","800 ms (Fast)"],["1500","1500 ms (Default)"],["2500","2500 ms (Safe)"],["4000","4000 ms (Ultra Safe)"]],o=>En({delayMs:Number.parseInt(o,10)||1500}));return m("div",{className:"ehx-hub-stack"},[at({title:p("mod.gallery.autopager.name"),content:[m("div",{className:"ehx-hub-stack"},[be({label:p("ap.infiniteList"),control:Ze({checked:t.infiniteList,onChange:o=>En({infiniteList:o})})}),be({label:p("ap.moreThumbs"),control:Ze({checked:t.moreThumbs,onChange:o=>En({moreThumbs:o})})}),be({label:p("ap.commentPause"),control:Ze({checked:t.commentPauseControl,onChange:o=>En({commentPauseControl:o})})}),be({label:p("ap.prefetchNext"),control:Ze({checked:t.prefetchNext,onChange:o=>En({prefetchNext:o})})}),be({label:p("ap.liveUrl"),control:Ze({checked:t.liveUrlUpdate,onChange:o=>En({liveUrlUpdate:o})})}),m("div",{className:"ehx-hub-two-col"},[be({label:p("ap.maxPages"),control:n}),be({label:p("ap.delayMs"),control:r})]),be({label:p("settings.fullWidth"),control:Ze({checked:t.fullWidth,onChange:o=>{En({fullWidth:o}),ja()}})}),be({label:p("settings.adsBeGone"),control:Ze({checked:t.adsBeGone,onChange:o=>{En({adsBeGone:o}),ja()}})})])]})])}function PP(){const e=Ba(),t=(s,i)=>be({label:i,control:Ze({checked:!!e[s],onChange:l=>{So({[s]:l})}})}),n=document.createElement("select");n.className="ehx-hub-select";for(const[s,i]of[["0","0 ms (Instant)"],["300","300 ms"],["600","600 ms (Default)"],["1000","1000 ms"]]){const l=document.createElement("option");l.value=s,l.textContent=i,n.appendChild(l)}n.value=String(e.hoverPreviewDelayMs),n.addEventListener("change",()=>{So({hoverPreviewDelayMs:Number.parseInt(n.value,10)||600})});const r=gt({type:"text",value:e.commentHideUsers,placeholder:"spammer1, bot2",onChange:()=>So({commentHideUsers:r.value})}),o=gt({type:"text",value:e.commentHideKeywords,placeholder:"promo, discord.gg",onChange:()=>So({commentHideKeywords:o.value})}),a=m("div",{className:"ehx-hub-example"},[m("span",{className:"ehx-hub-example-k",textContent:p("settings.example")}),m("div",{className:"ehx-hub-preset-chips"},[hn({text:"Masterwork · 12.4x",variant:"success"}),hn({text:"mind control ⧉",variant:"secondary"}),hn({text:".torrent · Magnet",variant:"outline"})])]);return m("div",{className:"ehx-hub-stack"},[a,at({title:p("mod.gallery.enhancer.name"),content:[m("div",{className:"ehx-hub-stack"},[t("quickFavorite",p("enh.quickFav")),t("betterPopups",p("enh.betterPopups")),t("copyMagnet",p("enh.copyMagnet")),t("quickSingleTorrent",p("enh.quickTorrent")),t("torrentTableActions",p("enh.torrentTableActions")),t("alternativeRating",p("enh.altRating")),t("galleryTagSearch",p("enh.galleryTagSearch"))])]}),at({title:p("enh.hoverPreview"),content:[m("div",{className:"ehx-hub-stack"},[t("thumbHoverPreview",p("enh.hoverPreview")),be({label:p("enh.hoverDelayMs"),control:n})])]}),at({title:p("ap.comments"),content:[m("div",{className:"ehx-hub-stack"},[t("commentUrlLinks",p("enh.commentLinks")),m("div",{className:"ehx-hub-block"},[m("span",{className:"ehx-hub-label",textContent:p("enh.commentHideUsers")}),r]),m("div",{className:"ehx-hub-block"},[m("span",{className:"ehx-hub-label",textContent:p("enh.commentHideKeywords")}),o])])]}),at({title:p("settings.general"),content:[m("div",{className:"ehx-hub-stack"},[t("japaneseTabTitle",p("enh.jpTitle")),t("jumpButtons",p("enh.jumpButtons")),t("openInNewTab",p("enh.openNewTab")),t("improvedNavBar",p("enh.improvedNav")),t("collectDawnReward",p("enh.dawnReward")),t("keyboardNav",p("enh.keyNav")),t("mpvEnhancer",p("enh.mpv"))])]})])}function SP(){const e=Jt(),t=(y,q)=>be({label:q,control:Ze({checked:!!e[y],onChange:z=>{e[y]=z,Ve({[y]:z})}})}),n=Lt({value:e.viewMode,options:[{value:"single",label:p("reader.modeSingle")},{value:"double",label:p("reader.modeDouble")},{value:"scroll-v",label:p("reader.modeScrollV")},{value:"scroll-h",label:p("reader.modeScrollH")}],onChange:y=>{e.viewMode=y,Ve({viewMode:e.viewMode})}}),r=Lt({value:e.wheelAction,options:[{value:"zoom",label:p("reader.wheelZoom")},{value:"page",label:p("reader.wheelPage")}],onChange:y=>{e.wheelAction=y,Ve({wheelAction:e.wheelAction})}}),o=(y,q,z)=>{const R=document.createElement("select");if(R.className="ehx-hub-select",R.style.cssText="height:28px;padding:0 8px;border-radius:6px;border:1px solid var(--ehx-border);background:var(--ehx-background);color:var(--ehx-foreground);font-size:12px;",q!==null){const Q=document.createElement("option");Q.value="",Q.textContent=q,R.appendChild(Q)}for(const Q of Wa){if(!Q.code)continue;const se=document.createElement("option");se.value=Q.code,se.textContent=`${Q.name} (${Q.code})`,R.appendChild(se)}return R.value=y,R.addEventListener("change",()=>z(R.value)),R},a=o(e.lensTargetLang,null,y=>{e.lensTargetLang=y||"ru",Ve({lensTargetLang:e.lensTargetLang})}),s=o(e.lensSourceLang,p("reader.opt.auto"),y=>{e.lensSourceLang=y,Ve({lensSourceLang:y})}),i=o(e.lensOcrLang,p("reader.opt.auto"),y=>{e.lensOcrLang=y,Ve({lensOcrLang:y})}),l=Lt({value:e.lensTileLongImages,options:[{value:"auto",label:p("reader.opt.auto")},{value:"off",label:p("reader.opt.off")}],onChange:y=>{e.lensTileLongImages=y,Ve({lensTileLongImages:e.lensTileLongImages})}}),d=Lt({value:e.lensReflowHorizontal,options:[{value:"auto",label:p("reader.opt.auto")},{value:"on",label:p("reader.opt.on")},{value:"off",label:p("reader.opt.off")}],onChange:y=>{e.lensReflowHorizontal=y,Ve({lensReflowHorizontal:e.lensReflowHorizontal})}}),u=Lt({value:e.lensVerticalText,options:[{value:"auto",label:p("reader.opt.auto")},{value:"keep",label:p("reader.opt.keep")},{value:"horizontal",label:p("reader.opt.horizontal")}],onChange:y=>{e.lensVerticalText=y,Ve({lensVerticalText:e.lensVerticalText})}}),c=Lt({value:e.lensTextAlign,options:[{value:"auto",label:p("reader.opt.auto")},{value:"left",label:p("reader.opt.left")},{value:"center",label:p("reader.opt.center")},{value:"right",label:p("reader.opt.right")}],onChange:y=>{e.lensTextAlign=y,Ve({lensTextAlign:e.lensTextAlign})}}),h=Lt({value:e.lensEraseMode,options:[{value:"patch",label:p("reader.lensErasePatch")},{value:"hull",label:p("reader.lensEraseHull")}],onChange:y=>{e.lensEraseMode=y,Ve({lensEraseMode:e.lensEraseMode})}}),g=Lt({value:String(e.lensSupersample),options:[{value:"1",label:"1x"},{value:"2",label:"2x"},{value:"3",label:"3x"}],onChange:y=>{e.lensSupersample=Number(y)||2,Ve({lensSupersample:e.lensSupersample})}}),_=(y,q,z)=>{const R=document.createElement("select");R.className="ehx-hub-select";for(const[Q,se]of q){const L=document.createElement("option");L.value=Q,L.textContent=se,R.appendChild(L)}return R.value=y,R.addEventListener("change",()=>z(R.value)),R},f=m("div",{className:"ehx-hub-manga-bubble",textContent:p("settings.bubbleSample")}),b=()=>{f.style.fontFamily=e.lensFontFamily||"system-ui, -apple-system, sans-serif",f.style.fontWeight=String(e.lensFontWeight),f.style.lineHeight=String(e.lensLineSpacing),f.style.fontSize=`${Math.max(12,Math.min(22,e.lensMangaMinPx||14))}px`,f.style.color=e.lensTextColor||"#09090b",f.style.background=e.lensFillColor||"#ffffff",f.style.textAlign=e.lensTextAlign==="auto"?"center":e.lensTextAlign;const y=Math.max(0,Math.min(4,e.lensOutlineScale*.6)),q=e.lensOutlineColor||"#ffffff";f.style.textShadow=y>0?`${y}px 0 ${q}, -${y}px 0 ${q}, 0 ${y}px ${q}, 0 -${y}px ${q}`:"none"};b();const v=_(e.lensFontFamily,[["","System UI (Default)"],['"Comic Sans MS", "CC Wild Words", cursive',"Comic / Manga"],['"Noto Sans", sans-serif',"Noto Sans"],["Inter, system-ui, sans-serif","Inter"],["Roboto, sans-serif","Roboto"],["Georgia, serif","Georgia (Serif)"],["ui-monospace, monospace","Monospace"]],y=>{e.lensFontFamily=y,Ve({lensFontFamily:y}),b()}),w=y=>{const q=["","#000000","#ffffff","#18181b","#fefce8","#facc15"],z=m("div",{className:"ehx-hub-swatch-row"}),R=[],Q=()=>{R.forEach(se=>{se.dataset.active=se.dataset.color===e[y]?"1":"0"})};for(const se of q){const L=document.createElement("button");L.type="button",L.className="ehx-hub-color-chip",L.dataset.color=se,se?(L.style.background=se,L.title=se):L.textContent=p("settings.auto"),L.addEventListener("click",()=>{e[y]=se,Ve({[y]:se}),Q(),b()}),R.push(L),z.appendChild(L)}return Q(),z},k=ce({label:p("reader.lensClearCache"),variant:"outline",size:"sm",onClick:()=>{n0().then(()=>{k.textContent=`${p("reader.lensClearCache")} (0, 0.0 MB)`,we({title:p("reader.lensCacheCleared"),variant:"success"})})}});t0().then(y=>{const q=(y.bytes/1048576).toFixed(1);k.textContent=`${p("reader.lensClearCache")} (${y.entries}, ${q} MB)`});const x=bl(),S=document.createElement("select");S.style.cssText="height:28px;padding:0 8px;border-radius:6px;border:1px solid var(--ehx-border);background:var(--ehx-background);color:var(--ehx-foreground);font-size:12px;";for(const y of["google","yandex","lara","deeplfree","openai","gemini","deepl","none"]){const q=document.createElement("option");q.value=y,q.textContent=y==="none"?"Disabled":y.toUpperCase(),S.appendChild(q)}S.value=x.provider;const P=o(x.language,null,y=>{x.language=y||"ru",Ut({language:x.language})}),C=_(x.fallbackOrder,[["yandex,lara,deeplfree","Yandex → Lara → DeepL Free"],["yandex","Yandex only"],["google,yandex","Google → Yandex"],["lara,deeplfree","Lara → DeepL Free"],["","No fallback"]],y=>{x.fallbackOrder=y,Ut({fallbackOrder:y})}),$=gt({value:x.openaiBaseUrl,placeholder:"https://api.openai.com/v1",onChange:()=>Ut({openaiBaseUrl:$.value})}),I=gt({type:"password",value:x.openaiApiKey,onChange:()=>Ut({openaiApiKey:I.value})}),A=gt({value:x.openaiModel,placeholder:"gpt-4o-mini",onChange:()=>Ut({openaiModel:A.value})}),O=document.createElement("select");O.style.cssText=S.style.cssText;const W=document.createElement("option");W.value="",W.textContent="Custom",O.appendChild(W);for(const y of Ch){const q=document.createElement("option");q.value=y.id,q.textContent=y.name,O.appendChild(q)}O.addEventListener("change",()=>{const y=Ch.find(q=>q.id===O.value);y&&($.value=y.baseUrl,A.value=y.model,Ut({openaiBaseUrl:y.baseUrl,openaiModel:y.model}))});const G=gt({type:"password",value:x.geminiApiKey,onChange:()=>Ut({geminiApiKey:G.value})}),de=gt({value:x.geminiModel,placeholder:"gemini-2.5-flash",onChange:()=>Ut({geminiModel:de.value})}),X=gt({type:"password",value:x.deeplApiKey,onChange:()=>Ut({deeplApiKey:X.value})}),Z=Lt({value:x.deeplTier,options:[{value:"free",label:"Free"},{value:"pro",label:"Pro"}],onChange:y=>{x.deeplTier=y==="pro"?"pro":"free",Ut({deeplTier:x.deeplTier})}}),ne=m("div",{className:"ehx-hub-stack"},[be({label:p("tx.openaiPreset"),control:O}),be({label:p("tx.baseUrl"),control:$}),be({label:p("tx.apiKey"),control:I}),be({label:p("tx.model"),control:A})]),V=m("div",{className:"ehx-hub-stack"},[be({label:p("tx.apiKey"),control:G}),be({label:p("tx.model"),control:de})]),T=m("div",{className:"ehx-hub-stack"},[be({label:p("tx.apiKey"),control:X}),be({label:p("tx.deeplTier"),control:Z})]),H=()=>{const y=x.provider;ne.style.display=y==="openai"?"":"none",V.style.display=y==="gemini"?"":"none",T.style.display=y==="deepl"?"":"none"};S.addEventListener("change",()=>{x.provider=S.value,Ut({provider:x.provider}),H()}),H();const oe=ce({label:p("reader.clearImageCache"),variant:"outline",size:"sm",onClick:()=>{b0().then(()=>{oe.textContent=`${p("reader.clearImageCache")} (0, 0.0 MB)`,we({title:p("reader.imageCacheCleared"),variant:"success"})})}});return _0().then(y=>{const q=(y.bytes/1048576).toFixed(1);oe.textContent=`${p("reader.clearImageCache")} (${y.count}, ${q} MB)`}),m("div",{className:"ehx-hub-stack"},[at({title:p("mod.gallery.reader.name"),content:[m("div",{className:"ehx-hub-stack"},[be({label:p("reader.viewMode"),control:n}),be({label:p("reader.wheelAction"),control:r}),m("div",{className:"ehx-hub-two-col"},[t("interceptThumbs",p("reader.interceptThumbs")),t("rtl",p("reader.rtl")),t("firstPageSingle",p("reader.firstPageSingle")),t("autoWideSingle",p("reader.autoWideSingle")),t("prefetchNext",p("reader.prefetchNext")),t("cacheImages",p("reader.cacheImages")),t("showThumbnails",p("reader.showThumbnails")),t("animations",p("reader.animations"))]),m("p",{className:"ehx-hub-muted",textContent:p("reader.safePrefetchNote")}),m("div",{className:"ehx-hub-mod-right"},[oe])])]}),at({title:p("reader.lensTitle"),content:[m("div",{className:"ehx-hub-stack"},[m("div",{className:"ehx-hub-example"},[m("span",{className:"ehx-hub-example-k",textContent:p("settings.bubblePreview")}),f]),m("div",{className:"ehx-hub-two-col"},[t("lensEnabled",p("reader.lensEnabled")),t("lensMangaMode",p("reader.lensMangaMode")),t("lensBubbleShape",p("reader.lensBubbleShape")),t("lensFitToBox",p("reader.lensFitToBox")),t("lensKeepMinSize",p("reader.lensKeepMinSize")),t("lensDrawBackground",p("reader.lensDrawBackground")),t("lensPersistCache",p("reader.lensPersistCache"))]),m("div",{className:"ehx-hub-two-col"},[be({label:p("reader.lensTargetLang"),control:a}),be({label:p("reader.lensSourceLang"),control:s}),be({label:p("reader.lensOcrLang"),control:i}),be({label:p("reader.lensTileLongImages"),control:l})]),be({label:p("reader.lensReflowHorizontal"),control:d}),be({label:p("reader.lensVerticalText"),control:u}),be({label:p("reader.lensTextAlign"),control:c}),be({label:p("reader.lensEraseMode"),control:h}),be({label:p("reader.lensSupersample"),control:g}),m("div",{className:"ehx-hub-two-col"},[be({label:p("reader.lensMangaBoxGrowth"),control:_(String(e.lensMangaBoxGrowth),[["1","1.0x (Exact)"],["1.25","1.25x"],["1.45","1.45x (Default)"],["1.7","1.7x (Wide)"],["2","2.0x (Max)"]],y=>{e.lensMangaBoxGrowth=Number(y),Ve({lensMangaBoxGrowth:e.lensMangaBoxGrowth})})}),be({label:p("reader.lensMangaMinPx"),control:_(String(e.lensMangaMinPx),[["0","Off (0px)"],["12","12 px"],["14","14 px (Default)"],["16","16 px"],["18","18 px"],["22","22 px"]],y=>{e.lensMangaMinPx=Number(y),Ve({lensMangaMinPx:e.lensMangaMinPx}),b()})}),be({label:p("reader.lensLineSpacing"),control:_(String(e.lensLineSpacing),[["1","1.0x (Tight)"],["1.15","1.15x"],["1.25","1.25x (Default)"],["1.4","1.4x (Loose)"],["1.6","1.6x"]],y=>{e.lensLineSpacing=Number(y),Ve({lensLineSpacing:e.lensLineSpacing}),b()})}),be({label:p("reader.lensHullPadding"),control:_(String(e.lensHullPadding),[["0.2","0.2 (Tight)"],["0.45","0.45 (Default)"],["0.75","0.75 (Wide)"],["1.1","1.1 (Full)"]],y=>{e.lensHullPadding=Number(y),Ve({lensHullPadding:e.lensHullPadding})})}),be({label:p("reader.lensPatchPadding"),control:_(String(e.lensPatchPadding),[["0.8","0.8x"],["1","1.0x (Default)"],["1.3","1.3x"],["1.6","1.6x"],["2","2.0x"]],y=>{e.lensPatchPadding=Number(y),Ve({lensPatchPadding:e.lensPatchPadding})})}),be({label:p("reader.lensOutlineScale"),control:_(String(e.lensOutlineScale),[["0","Off (0x)"],["0.5","0.5x (Subtle)"],["1","1.0x (Default)"],["2","2.0x (Bold)"],["3.5","3.5x (Heavy)"]],y=>{e.lensOutlineScale=Number(y),Ve({lensOutlineScale:e.lensOutlineScale}),b()})}),be({label:p("reader.lensMinReadablePx"),control:_(String(e.lensMinReadablePx),[["0","Off (0px)"],["10","10 px"],["12","12 px (Default)"],["14","14 px"],["16","16 px"],["20","20 px"]],y=>{e.lensMinReadablePx=Number(y),Ve({lensMinReadablePx:e.lensMinReadablePx})})}),be({label:p("reader.lensFontWeight"),control:_(String(e.lensFontWeight),[["300","300 (Light)"],["400","400 (Regular)"],["500","500 (Medium)"],["600","600 (Semibold)"],["700","700 (Bold)"],["800","800 (Extrabold)"]],y=>{e.lensFontWeight=Number(y),Ve({lensFontWeight:e.lensFontWeight}),b()})}),be({label:p("reader.lensJpegQuality"),control:_(String(e.lensJpegQuality),[["0.4","0.4 (Fast)"],["0.6","0.6 (Balanced)"],["0.8","0.8 (High)"],["0.95","0.95 (Max)"]],y=>{e.lensJpegQuality=Number(y),Ve({lensJpegQuality:e.lensJpegQuality})})}),be({label:p("reader.lensMaxSide"),control:_(String(e.lensMaxSide),[["1200","1200 px (Fast)"],["1600","1600 px (Default)"],["2400","2400 px (HD)"],["4000","4000 px (Max)"]],y=>{e.lensMaxSide=Number(y),Ve({lensMaxSide:e.lensMaxSide})})})]),be({label:p("reader.lensFontFamily"),control:v}),m("div",{className:"ehx-hub-two-col"},[be({label:p("reader.lensTextColor"),control:w("lensTextColor")}),be({label:p("reader.lensOutlineColor"),control:w("lensOutlineColor")}),be({label:p("reader.lensFillColor"),control:w("lensFillColor")})]),m("div",{className:"ehx-hub-mod-right"},[ce({label:p("reader.lensResetDefaults"),variant:"outline",size:"sm",onClick:()=>{Object.assign(e,bo),Ve({...bo}),b(),we({title:p("reader.lensResetDefaults"),variant:"success"})}}),k])])]}),at({title:p("tx.title"),content:[m("div",{className:"ehx-hub-stack"},[m("div",{className:"ehx-hub-two-col"},[be({label:p("tx.provider"),control:S}),be({label:p("tx.language"),control:P})]),be({label:p("tx.fallback"),control:Ze({checked:x.fallback,onChange:y=>{x.fallback=y,Ut({fallback:y})}})}),be({label:p("tx.fallbackOrder"),control:C}),ne,V,T])]})])}function CP(){const e=cr()==="favorites";return m("div",{className:"ehx-hub-stack"},[at({title:p("mod.favorites.export.name"),content:[m("div",{className:"ehx-hub-stack"},[m("p",{className:"ehx-hub-muted",textContent:p("mod.favorites.export.desc")}),e?m("div",{className:"ehx-hub-mod-right"},[ce({label:p("fav.exportBtn"),variant:"default",size:"sm",onClick:()=>{vf(),Va()}})]):m("p",{className:"ehx-hub-muted",textContent:"Open /favorites.php to launch the exporter."})])]})])}function EP(e){const t=[{value:"general",label:p("settings.tab.general"),content:()=>_P(e)}];return an(ar)&&t.push({value:"appearance",label:p("settings.tab.appearance"),content:()=>bP()}),an(Zh)&&t.push({value:"shell",label:p("settings.tab.shell"),content:()=>vP()}),an("search.tagSuggest")&&t.push({value:"tagSuggest",label:p("settings.tab.tagSuggest"),content:()=>yP()}),an("gallery.tracker")&&t.push({value:"tracker",label:p("settings.tab.tracker"),content:()=>wP()}),an("gallery.autopager")&&t.push({value:"autopager",label:p("settings.tab.autopager"),content:()=>kP()}),an("gallery.enhancer")&&t.push({value:"enhancer",label:p("settings.tab.enhancer"),content:()=>PP()}),an(Sa)&&t.push({value:"reader",label:p("settings.tab.reader"),content:()=>SP()}),an("favorites.export")&&t.push({value:"favExport",label:p("settings.tab.favExport"),content:()=>CP()}),t}function vf(){if(!jn)return;const e=jn;jn=null,Wn?.destroy(),Wn=null,Oo?.(),Oo=null,Bo?.(),Bo=null,Ho?.(),Ho=null,e.close()}function Fl(e){bt("ehx-settings-hub",xP);const t=e;if(jn){Wn?.select(t,!1);return}ns("settings-hub");const n={},r=(i,l)=>{Wn?.destroy();const d=EP(n),c=d.some(g=>g.type!=="group"&&g.type!=="separator"&&g.value===i)?i:"general",h=gx({items:d,value:c,className:"ehx-hub-sidetabs",titles:!0});Wn=h,l.replaceChildren(h.element)},o=m("div",{});r(t,o);const a=hr({title:p("settings.title"),className:"ehx-hub-dialog",content:o,onClose:()=>{jn=null,Wn?.destroy(),Wn=null,Oo?.(),Oo=null,Bo?.(),Bo=null,Ho?.(),Ho=null}});jn=a;const s=()=>{Hl||!jn||(Hl=!0,queueMicrotask(()=>{if(Hl=!1,!jn)return;const i=Wn?.value()||"general";r(i,o)}))};Oo=hd(s),Ho=no(s),Bo=ls(()=>n.updateAntibanStatus?.()),a.open()}ts("settings-hub",vf);function Ul(){if(ft()!=="exhentai"||!document.body)return!1;const e=Array.from(document.querySelectorAll("img"));if(e.some(r=>{const o=r.src||"";return o.includes("kokomade")||o.includes("sadpanda")}))return!0;const t=(document.body.innerText||"").trim();return!!!document.querySelector("#nb, #toppane, .ido, #gdt, .itg, #i1")&&t.length===0&&e.length<=1}function TP(){return ft()==="forums"?(document.body?.innerHTML||"").includes("Welcome Guest"):location.pathname.includes("/bounce_login.php")}function LP(e,t){if(ft()==="exhentai"){if(Ul())return"sad_panda";if(!((Ht(t.ipb_member_id)||Ht(e.ipb_member_id))&&(Ft(t.ipb_pass_hash)||Ft(e.ipb_pass_hash))))return"missing_credentials";const o=(t.igneous??"").toLowerCase();if(o==="mystery"||o==="deleted"){if(!Bt(e.igneous))return"igneous_mystery"}else if(!o&&!Bt(e.igneous))return"missing_igneous"}return TP()?"unauthenticated_page":null}let Nn=null,yf=null;async function wf(){let e=Fn();const t=await Yy(),n=ft(),r=[];if(e.autoSyncEH&&(n==="ehentai"||n==="forums")){const o={};Ht(t.ipb_member_id)&&t.ipb_member_id!==e.ipb_member_id&&(o.ipb_member_id=t.ipb_member_id),Ft(t.ipb_pass_hash)&&t.ipb_pass_hash!==e.ipb_pass_hash&&(o.ipb_pass_hash=t.ipb_pass_hash),Object.keys(o).length>0&&(e=Rr(o)),Ht(e.ipb_member_id)&&Dr("ipb_member_id",e.ipb_member_id,".exhentai.org"),Ft(e.ipb_pass_hash)&&Dr("ipb_pass_hash",e.ipb_pass_hash,".exhentai.org")}if(n==="exhentai"){if(e.syncFromExHentai){const i={};Ht(t.ipb_member_id)&&t.ipb_member_id!==e.ipb_member_id&&(i.ipb_member_id=t.ipb_member_id),Ft(t.ipb_pass_hash)&&t.ipb_pass_hash!==e.ipb_pass_hash&&(i.ipb_pass_hash=t.ipb_pass_hash),Object.keys(i).length>0&&(e=Rr(i))}const o=[],a=t.igneous;Bt(a)?a!==e.igneous&&(e=Rr({igneous:a})):Bt(e.igneous)&&o.push(Dr("igneous",e.igneous,".exhentai.org").then(i=>({key:"igneous",ok:i})));for(const i of["ipb_member_id","ipb_pass_hash","nw","datatags"]){const l=e[i];!l||t[i]===l||i==="ipb_member_id"&&!Ht(l)||i==="ipb_pass_hash"&&!Ft(l)||o.push(Dr(i,l,".exhentai.org").then(d=>({key:i,ok:d})))}const s=await Promise.all(o);for(const i of s)i.ok&&r.push(i.key)}return{restoredKeys:r,currentCookies:t}}function kf(){return Nn}const $P=[{id:"auth",name:()=>p("auth.moduleName"),description:()=>p("auth.moduleDesc"),pages:"any",defaultEnabled:!0,locked:!0,persistent:!0,early(){yf=wf()},mount(){!Kl()&&!Nn&&(Nn=a1()),(yf??wf()).then(async({restoredKeys:n,currentCookies:r})=>{const o=Fn(),a=ft(),s=Jy();if(s&&(a==="forums"||a==="ehentai")&&Ht(r.ipb_member_id)&&Ft(r.ipb_pass_hash)){const d=r.ipb_member_id,u=r.ipb_pass_hash,c=await ih(d,u),h={ipb_member_id:d,ipb_pass_hash:u};c&&Bt(c)&&(h.igneous=c);const g=Rr(h);await Or(g),dl(null),location.href=s;return}if(n.some(Gy)&&o.autoReload&&Ul()&&!n1()){r1(),location.reload();return}Ul()||sessionStorage.removeItem("ehx_auth_reloaded");const l=LP(o,r);hl(l!==null&&a==="exhentai"),Nn?.setWarning(l),l&&o.autoOpenOnFail&&!t1()&&Nn?.open(l),es(!1).then(d=>{d&&Nn?.setUpdateInfo(d)})})},menuCommands(){const e=ft()==="exhentai";return[{id:"auth.open",label:()=>p("menu.open"),action:()=>Nn?.open()},{id:"core.settings",label:()=>p("menu.settings"),action:()=>Fl("appearance")},{id:"auth.restore",label:()=>p("menu.restore"),action:async()=>{await Or(Fn()),To(),location.reload()}},{id:"auth.copy",label:()=>p("menu.copyJson"),action:()=>{Nt(ah(Fn())),we({title:p("common.copied"),variant:"success"})}},{id:"auth.switchSite",label:()=>p(e?"menu.toEH":"menu.toEx"),action:()=>{const t=e?"e-hentai.org":"exhentai.org";location.href=`https://${t}${location.pathname}${location.search}${location.hash}`}},{id:"auth.checkUpdates",label:()=>p("menu.checkUpdates"),action:async()=>{const t=await es(!0);Nn?.setUpdateInfo(t),t?.hasUpdate?Nn?.open():we(t?{title:`${p("common.upToDate")}: v${t.currentVersion}`,variant:"success"}:{title:p("common.updateFailed"),variant:"destructive"})}}]}},vk,jy,Jk,mP,v1,Hw,bk,fk];function MP(){wx(),Sx($P),Ex(),no(()=>{da(),kf()?.rerender()});const e=()=>{Ji(),da(),us()};document.readyState==="loading"?document.addEventListener("DOMContentLoaded",e,{once:!0}):e()}MP()})();

  } catch (error) {
    console.error("[ExDeck] failed to start", error);
  }
})();
