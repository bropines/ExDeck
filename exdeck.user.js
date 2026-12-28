// ==UserScript==
// @name         ExDeck
// @namespace    https://github.com/bropines/exhentai-auth-userscript
// @version      2.1.0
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
(function(){"use strict";function Wl(){return typeof GM_cookie<"u"&&typeof GM_cookie.list=="function"&&typeof GM_cookie.set=="function"}function Ef(e,t){try{return typeof GM_getValue!="function"?t:GM_getValue(e,t)}catch{return t}}function Tf(e,t){try{typeof GM_setValue=="function"&&GM_setValue(e,t)}catch{}}function Nt(e){try{if(typeof GM_setClipboard=="function")return GM_setClipboard(e),!0}catch{}return!1}function di(e){return new Promise(t=>{if(!Wl()||!GM_cookie){t(null);return}try{GM_cookie.list(e,(n,r)=>{if(r||!Array.isArray(n)){t(null);return}t(n)})}catch{t(null)}})}function Lf(e){return new Promise(t=>{if(!Wl()||!GM_cookie){t(!1);return}try{GM_cookie.set(e,n=>t(!n))}catch{t(!1)}})}function Kt(e){return new Promise((t,n)=>{if(typeof GM_xmlhttpRequest!="function"){n(new Error("GM_xmlhttpRequest unavailable"));return}GM_xmlhttpRequest({withCredentials:!0,timeout:15e3,...e,onload:r=>t(r),onerror:()=>n(new Error("Network request failed")),ontimeout:()=>n(new Error("Request timed out"))})})}function $f(e,t){try{if(typeof GM_registerMenuCommand=="function")return GM_registerMenuCommand(e,t)}catch{}return null}function Af(e){if(e!==null)try{typeof GM_unregisterMenuCommand=="function"&&GM_unregisterMenuCommand(e)}catch{}}function Kl(e,t){console.warn(`[EHX:${e}] ${t}`)}function Mf(e,t,n){n!==void 0?console.error(`[EHX:${e}] ${t}`,n):console.error(`[EHX:${e}] ${t}`)}function ft(e=location.hostname){const t=e.toLowerCase();return t==="exhentai.org"||t.endsWith(".exhentai.org")?"exhentai":t==="forums.e-hentai.org"?"forums":t==="e-hentai.org"||t.endsWith(".e-hentai.org")?"ehentai":"other"}const Nf=["/home.php","/stats.php","/hentaiathome.php","/bitcoin.php","/hathperks.php","/exchange.php","/logs.php","/bounty.php","/news.php"],If=new Set(["/doujinshi","/manga","/artistcg","/gamecg","/western","/non-h","/imageset","/cosplay","/asianporn","/misc"]);function cr(e=location){const t=ft(e.hostname),n=e.pathname;if(n.includes("/bounce_login.php"))return"bounceLogin";if(n.startsWith("/uconfig.php"))return"uconfig";if(n.startsWith("/mytags"))return"mytags";if(n.startsWith("/favorites.php"))return"favorites";if(n.startsWith("/torrents.php")||n.startsWith("/gallerytorrents.php"))return"torrents";if(n.startsWith("/toplist.php"))return"toplist";if(Nf.some(r=>n.startsWith(r)))return"ehPage";if(t==="forums")return/[?&]act=Login/i.test(e.search)?"forumLogin":"forum";if(t==="exhentai"||t==="ehentai"){if(/^\/g\/\d+\/[a-f0-9]+/i.test(n))return"galleryDetail";if(/^\/s\/[a-f0-9]+\/\d+-\d+/i.test(n))return"reader";if(/^\/mpv\/\d+\/[a-f0-9]+/i.test(n))return"mpv";if(n==="/"||n==="/watched"||n==="/popular"||If.has(n.toLowerCase())||n.startsWith("/tag/")||n.startsWith("/uploader/"))return"galleryList"}return"other"}function Vl(e=document){return e.querySelector("div.itg.gld")?"t":e.querySelector("table.itg.glte")?"e":e.querySelector("table.itg.gltc")?"l":e.querySelector("table.itg.gltm")?e.querySelector('.searchnav select option[selected], [onchange*="inline_set=dm_"] option:checked')?.value==="p"?"p":"m":null}function Gl(e=location){return/^\/(?:gallerypopups|gallerytorrents|archiver)\.php$/i.test(e.pathname)}function Yl(e){return e==="galleryList"||e==="favorites"}function Xl(e){try{const t=new URL(e);if(t.protocol!=="https:")return!1;const n=ft(t.hostname);return n==="exhentai"||n==="ehentai"||n==="forums"}catch{return!1}}const ui=new Set;function Mt(e,t){const n=Ef(e,void 0);if(n==null)return t;if(typeof n=="string"&&typeof t!="string")try{return JSON.parse(n)}catch{return t}return n}function St(e,t){Tf(e,t===null||typeof t=="string"||typeof t=="number"||typeof t=="boolean"?t:JSON.stringify(t));for(const r of ui)try{r(e,t)}catch{}}function zf(e){return ui.add(e),()=>ui.delete(e)}function It(e,t,n){return Mt(`mod.${e}.${t}`,n)}function Ct(e,t,n){St(`mod.${e}.${t}`,n)}function Uo(e,t){const n=Mt(`mod.${e}.state`,{});return{...t,...n&&typeof n=="object"?n:{}}}function pi(e,t,n){const r={...Uo(e,t),...n};return St(`mod.${e}.state`,r),r}const Rf={close:"Close",dismiss:"Dismiss",notifications:"Notifications",search:"Search",noResults:"Nothing found",colorShade:"Shade",colorHue:"Hue",colorPick:"Pick from the screen",preview:"Preview",viewer:"Image viewer",previous:"Previous image",next:"Next image",imageFailed:"The image did not load",expand:"Show labels",collapse:"Icons only",sections:"Sections"};let E="uik";const qo={prefix:E,strings:{},icons:null,root:null,container:null,followFullscreen:!0,hostZIndex:2147483e3},Df=/^[a-z][a-z0-9]*$/;function Of(e){if(e.prefix!==void 0){if(!Df.test(e.prefix))throw new Error(`pinus-ui-kit: bad prefix "${e.prefix}"`);E=e.prefix}Object.assign(qo,e,{prefix:E,strings:{...qo.strings,...e.strings??{}}})}function dr(){return qo}function _t(e){return e==null?"":typeof e=="function"?e():e}function Vt(e){return _t(qo.strings[e]??Rf[e])}const Bf="__P__",Hf=e=>e.startsWith("--")?e:e.replace(/[A-Z]/g,t=>`-${t.toLowerCase()}`);function Jl(e,t,n){let r=`${n}${e} {
`;for(const[o,a]of Object.entries(t))r+=`${n}  ${Hf(o)}: ${a};
`;return`${r}${n}}
`}function He(e){let t="";for(const[n,r]of Object.entries(e))if(n.startsWith("@media")||n.startsWith("@supports")||n.startsWith("@keyframes")||n.startsWith("@container")){t+=`${n} {
`;for(const[o,a]of Object.entries(r))t+=Jl(o,a,"  ");t+=`}
`}else t+=Jl(n,r,"");return t}function hi(e,t){return e.split(Bf).join(t)}const Ff=e=>/HTML$/.test(e);function Zl(e,t){for(const n of t)n==null||n===!1||n===""||e.appendChild(typeof n=="string"?document.createTextNode(n):n)}function m(e,t={},n=[]){const r=document.createElement(e);for(const[o,a]of Object.entries(t))if(a!==void 0){if(Ff(o))throw new Error(`pinus-ui-kit: el() does not take ${o}`);if(o==="style"&&typeof a=="object"&&a!==null)Object.assign(r.style,a);else if(o==="dataset"&&typeof a=="object"&&a!==null)for(const[i,s]of Object.entries(a))r.dataset[i]=String(s);else o.startsWith("on")&&typeof a=="function"?r.addEventListener(o.slice(2).toLowerCase(),a):r[o]=a}return Zl(r,n),r}const Uf="http://www.w3.org/2000/svg";function st(e,t={},n=[]){const r=document.createElementNS(Uf,e);for(const[o,a]of Object.entries(t))if(a!==void 0){if(o==="style")throw new Error("pinus-ui-kit: svgEl() does not take a style attribute");r.setAttribute(o,String(a))}return Zl(r,n),r}const ur=e=>!!e&&e.nodeType===1;function Ql(e,t){return ur(e)&&e.localName===t}const We=e=>["path",{d:e}],qf={x:[We("M18 6 6 18"),We("m6 6 12 12")],check:[We("M20 6 9 17l-5-5")],"chevron-down":[We("m6 9 6 6 6-6")],"chevron-up":[We("m18 15-6-6-6 6")],"chevron-left":[We("m15 18-6-6 6-6")],"chevron-right":[We("m9 18 6-6-6-6")],"chevrons-up-down":[We("m7 15 5 5 5-5"),We("m7 9 5-5 5 5")],search:[["circle",{cx:11,cy:11,r:8}],We("m21 21-4.3-4.3")],"loader-circle":[We("M21 12a9 9 0 1 1-6.219-8.56")],"circle-x":[["circle",{cx:12,cy:12,r:10}],We("m15 9-6 6"),We("m9 9 6 6")],"triangle-alert":[We("m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3"),We("M12 9v4"),We("M12 17h.01")],info:[["circle",{cx:12,cy:12,r:10}],We("M12 16v-4"),We("M12 8h.01")],pipette:[We("m2 22 1-1h3l9-9"),We("M3 21v-3l9-9"),We("m15 6 3.4-3.4a2.1 2.1 0 1 1 3 3L18 9l.4.4a2.1 2.1 0 1 1-3 3l-3.8-3.8a2.1 2.1 0 1 1 3-3l.4.4Z")],copy:[["rect",{width:14,height:14,x:8,y:8,rx:2,ry:2}],We("M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2")],plus:[We("M5 12h14"),We("M12 5v14")],minus:[We("M5 12h14")],eye:[We("M2.062 12.348a1 1 0 0 1 0-.696 10.75 10.75 0 0 1 19.876 0 1 1 0 0 1 0 .696 10.75 10.75 0 0 1-19.876 0"),["circle",{cx:12,cy:12,r:3}]],menu:[We("M4 12h16"),We("M4 6h16"),We("M4 18h16")],"panel-left":[["rect",{width:18,height:18,x:3,y:3,rx:2}],We("M9 3v18")],image:[["rect",{width:18,height:18,x:3,y:3,rx:2,ry:2}],["circle",{cx:9,cy:9,r:2}],We("m21 15-3.086-3.086a2 2 0 0 0-2.828 0L6 21")],settings:[We("M12.22 2h-.44a2 2 0 0 0-2 2v.18a2 2 0 0 1-1 1.73l-.43.25a2 2 0 0 1-2 0l-.15-.08a2 2 0 0 0-2.73.73l-.22.38a2 2 0 0 0 .73 2.73l.15.1a2 2 0 0 1 1 1.72v.51a2 2 0 0 1-1 1.74l-.15.09a2 2 0 0 0-.73 2.73l.22.38a2 2 0 0 0 2.73.73l.15-.08a2 2 0 0 1 2 0l.43.25a2 2 0 0 1 1 1.73V20a2 2 0 0 0 2 2h.44a2 2 0 0 0 2-2v-.18a2 2 0 0 1 1-1.73l.43-.25a2 2 0 0 1 2 0l.15.08a2 2 0 0 0 2.73-.73l.22-.39a2 2 0 0 0-.73-2.73l-.15-.08a2 2 0 0 1-1-1.74v-.5a2 2 0 0 1 1-1.74l.15-.09a2 2 0 0 0 .73-2.73l-.22-.38a2 2 0 0 0-2.73-.73l-.15.08a2 2 0 0 1-2 0l-.43-.25a2 2 0 0 1-1-1.73V4a2 2 0 0 0-2-2z"),["circle",{cx:12,cy:12,r:3}]]};function jf(e,t){const n=qf[e];if(!n)return null;const r=st("svg",{class:t,xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor","stroke-width":2,"stroke-linecap":"round","stroke-linejoin":"round","aria-hidden":"true"});for(const[o,a]of n)r.appendChild(st(o,a));return r}function Wf(e,t){for(const n of t.split(/\s+/))n&&e.classList.add(n)}function lt(e,t){const n=[`${E}-ui-icon`,t].filter(Boolean).join(" "),r=dr().icons?.(e,n);return r?(Wf(r,n),r):jf(e,n)??st("svg",{class:n,viewBox:"0 0 24 24","aria-hidden":"true"})}function Re(e,t,n){return{id:e,order:t,css:n}}const fi=new Map,gi=new Map,mi=new Set;let Kf=1e4;function ec(){mi.forEach(e=>e.update())}function Ye(...e){let t=!1;for(const n of e)fi.has(n.id)||(fi.set(n.id,n),t=!0);t&&ec()}function Vf(e,t){const n=gi.get(e);n?.css!==t&&(gi.set(e,{id:e,order:n?.order??Kf++,css:t}),ec())}function tc(){const e=[...fi.values()].sort((n,r)=>n.order-r.order).map(n=>n.css),t=[...gi.values()].sort((n,r)=>n.order-r.order).map(n=>n.css);return hi([...e,...t].join(`
`),E)}function nc(e){return mi.add(e),e.update(),()=>mi.delete(e)}function Xe(...e){return e.filter(Boolean).join(" ")}let Gf=0;function an(e="ui"){return`${e}-${++Gf}`}function jo(e){const t=typeof e=="function"?e():e;return Array.isArray(t)?t:[t]}function Yf(e){return jo(e).filter(t=>!!t)}function xi(){let e=document.activeElement;for(;e?.shadowRoot?.activeElement;)e=e.shadowRoot.activeElement;return e}function Xf(){return typeof window.matchMedia=="function"&&window.matchMedia("(prefers-reduced-motion: reduce)").matches}function Jf(e){const t=[];let n=0,r=0;for(let o=0;o<e.length;o++){const a=e[o];a==="("?n++:a===")"?n--:a===","&&n===0&&(t.push(e.slice(r,o).trim()),r=o+1)}return t.push(e.slice(r).trim()),t}function Zf(e,t=E){const n=`.${t}-ui-`,r=hi(":is(.__P__-scope, .__P__-scope *)",t);return e.replace(/([^{};]+)\{/g,(o,a)=>{const i=/^(\s*)([\s\S]*?)(\s*)$/.exec(a),s=i?.[1]??"",l=i?.[2]??"",c=i?.[3]??"";if(!l||l.startsWith("@")||!l.includes(n))return o;const u=Jf(l).map(d=>d.startsWith(n)?d.replace(/^\.[\w-]+/,h=>h+r):d);return`${s}${u.join(", ")}${c}{`})}const hn=(e,t,n=2)=>`url("data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="${t}" stroke-width="${n}" stroke-linecap="round" stroke-linejoin="round">${e}</svg>`)}")`,_i='<path d="m6 9 6 6 6-6"/>',bi='<path d="M20 6 9 17l-5-5"/>',vi='<path d="M5 12h14"/>',rc="Inter, ui-sans-serif, system-ui, -apple-system, 'Segoe UI', Roboto, 'Helvetica Neue', Arial, 'Noto Sans', sans-serif",Wo={"--__P__-background":"#09090b","--__P__-foreground":"#fafafa","--__P__-card":"#09090b","--__P__-card-foreground":"#fafafa","--__P__-popover":"#09090b","--__P__-popover-foreground":"#fafafa","--__P__-primary":"#fafafa","--__P__-primary-foreground":"#18181b","--__P__-secondary":"#27272a","--__P__-secondary-foreground":"#fafafa","--__P__-muted":"#27272a","--__P__-muted-foreground":"#a1a1aa","--__P__-accent":"#27272a","--__P__-accent-foreground":"#fafafa","--__P__-destructive":"#7f1d1d","--__P__-destructive-foreground":"#fafafa","--__P__-danger":"#f87171","--__P__-success":"#22c55e","--__P__-warning":"#f59e0b","--__P__-border":"#27272a","--__P__-input":"#27272a","--__P__-ring":"#d4d4d8","--__P__-overlay":"rgba(0, 0, 0, 0.8)","--__P__-shadow":"0 10px 15px -3px rgba(0,0,0,0.4), 0 4px 6px -4px rgba(0,0,0,0.4)","--__P__-chevron":hn(_i,"#a1a1aa"),"--__P__-check":hn(bi,"#18181b",3),"--__P__-dash":hn(vi,"#18181b",3),colorScheme:"dark"},yi={"--__P__-background":"#ffffff","--__P__-foreground":"#09090b","--__P__-card":"#ffffff","--__P__-card-foreground":"#09090b","--__P__-popover":"#ffffff","--__P__-popover-foreground":"#09090b","--__P__-primary":"#18181b","--__P__-primary-foreground":"#fafafa","--__P__-secondary":"#f4f4f5","--__P__-secondary-foreground":"#18181b","--__P__-muted":"#f4f4f5","--__P__-muted-foreground":"#71717a","--__P__-accent":"#f4f4f5","--__P__-accent-foreground":"#18181b","--__P__-destructive":"#ef4444","--__P__-destructive-foreground":"#fafafa","--__P__-danger":"#dc2626","--__P__-success":"#16a34a","--__P__-warning":"#d97706","--__P__-border":"#e4e4e7","--__P__-input":"#e4e4e7","--__P__-ring":"#18181b","--__P__-overlay":"rgba(0, 0, 0, 0.5)","--__P__-shadow":"0 10px 15px -3px rgba(0,0,0,0.1), 0 4px 6px -4px rgba(0,0,0,0.1)","--__P__-chevron":hn(_i,"#71717a"),"--__P__-check":hn(bi,"#fafafa",3),"--__P__-dash":hn(vi,"#fafafa",3),colorScheme:"light"},oc=(e,t)=>{const n={};for(const[r,o]of Object.entries(e))r.startsWith("--")&&(n[hi(r,t)]=o);return n};function Qf(e,t=E){return oc(e==="light"?yi:Wo,t)}const eg=rc;function tg(e,t,n=E){return oc({"--__P__-chevron":hn(_i,t),"--__P__-check":hn(bi,e,3),"--__P__-dash":hn(vi,e,3)},n)}const ng=Re("token",10,He({":host, .__P__-scope, .__P__-tokens":{...Wo,"--__P__-radius":"8px","--__P__-font":rc},':host([data-theme="light"]), :is(.__P__-scope, .__P__-tokens):is([data-theme="light"], .__P__-theme-light)':yi,':is(.__P__-scope, .__P__-tokens):is([data-theme="dark"], .__P__-theme-dark)':Wo})),rg=Re("theme-extra",15,He({':host([data-theme="dark"])':Wo,"@media (prefers-color-scheme: light)":{':host([data-theme="system"]), :is(.__P__-scope, .__P__-tokens)[data-theme="system"]':yi}})),ot=e=>`:host ${e}, .__P__-scope ${e}`,ac=`${ot("*")}, ${ot("*::before")}, ${ot("*::after")}`,og=Re("base",20,He({":host":{all:"initial"},":host, .__P__-scope":{fontFamily:"var(--__P__-font)",fontSize:"14px",fontWeight:400,lineHeight:1.5,letterSpacing:"normal",textAlign:"left",textTransform:"none",color:"var(--__P__-foreground)",WebkitFontSmoothing:"antialiased",MozOsxFontSmoothing:"grayscale"},[ac]:{boxSizing:"border-box",borderWidth:0,borderStyle:"solid",borderColor:"var(--__P__-border)"},[ot("*")]:{scrollbarWidth:"thin",scrollbarColor:"var(--__P__-border) transparent"},[ot("*::-webkit-scrollbar")]:{width:"10px",height:"10px"},[ot("*::-webkit-scrollbar-track")]:{background:"transparent"},[ot("*::-webkit-scrollbar-button")]:{display:"none"},[ot("*::-webkit-scrollbar-thumb")]:{background:"var(--__P__-border)",borderRadius:"9999px",border:"3px solid transparent",backgroundClip:"padding-box"},[ot("*::-webkit-scrollbar-thumb:hover")]:{backgroundColor:"var(--__P__-muted-foreground)"},[ot(":where(button, input, select, textarea)")]:{font:"inherit",color:"inherit",letterSpacing:"inherit",textTransform:"none",textShadow:"none",boxShadow:"none",margin:0,padding:0,background:"transparent",minWidth:0,minHeight:0,maxWidth:"none",float:"none"},[ot(":where(button)")]:{cursor:"pointer",lineHeight:"inherit"},[ot(":where(h1, h2, h3, h4, h5, h6, p, ul, ol, figure)")]:{margin:0,padding:0,font:"inherit"},[ot(":where(a)")]:{color:"inherit",textDecoration:"inherit"},[ot(":focus-visible")]:{outline:"2px solid var(--__P__-ring)",outlineOffset:"2px"},[ot(":focus:not(:focus-visible)")]:{outline:"none"},[ot("svg.__P__-ui-icon")]:{display:"inline-block",width:"16px",height:"16px",flexShrink:0,fill:"none",stroke:"currentColor",pointerEvents:"none"},[ot(".__P__-ui-spin")]:{animation:"__P__-ui-spin 1s linear infinite"},[ot(".__P__-ui-sr-only")]:{position:"absolute",width:"1px",height:"1px",padding:0,margin:"-1px",overflow:"hidden",clip:"rect(0, 0, 0, 0)",whiteSpace:"nowrap"},[ot(".__P__-ui-muted")]:{color:"var(--__P__-muted-foreground)"},[ot(".__P__-ui-stack")]:{display:"flex",flexDirection:"column",gap:"16px"},[ot(".__P__-ui-row")]:{display:"flex",alignItems:"center",flexWrap:"wrap",gap:"8px"},"@keyframes __P__-ui-spin":{to:{transform:"rotate(360deg)"}},"@keyframes __P__-ui-fade-in":{from:{opacity:0},to:{opacity:1}},"@keyframes __P__-ui-pop-in":{from:{opacity:0,transform:"scale(0.96)"},to:{opacity:1,transform:"scale(1)"}},"@keyframes __P__-ui-slide-up":{from:{opacity:0,transform:"translateY(16px)"},to:{opacity:1,transform:"translateY(0)"}},"@media (prefers-reduced-motion: reduce)":{[ac]:{animationDuration:"0.01ms !important",transitionDuration:"0.01ms !important"}}})),ic=[Re("viewport",0,`:host, :root { --__P__-vh: 1vh; }
@supports (height: 1dvh) {
  :host, :root { --__P__-vh: 1dvh; }
}
`),ng,rg,og],wi=(e,t)=>`color-mix(in srgb, var(${e}) ${t}%, transparent)`,sc=Re("button",100,He({".__P__-ui-btn":{display:"inline-flex",alignItems:"center",justifyContent:"center",gap:"8px",height:"36px",padding:"0 16px",borderRadius:"calc(var(--__P__-radius) - 2px)",border:"1px solid transparent",fontSize:"14px",fontWeight:500,lineHeight:1,whiteSpace:"nowrap",textDecoration:"none",userSelect:"none",cursor:"pointer",transition:"background-color 0.15s, color 0.15s, border-color 0.15s, opacity 0.15s"},'.__P__-ui-btn:disabled, .__P__-ui-btn[aria-disabled="true"]':{opacity:.5,pointerEvents:"none"},".__P__-ui-btn[data-loading]":{opacity:.7},".__P__-ui-btn--default":{background:"var(--__P__-primary)",color:"var(--__P__-primary-foreground)",boxShadow:"0 1px 2px rgba(0,0,0,0.1)"},".__P__-ui-btn--default:hover":{background:wi("--__P__-primary",90)},".__P__-ui-btn--secondary":{background:"var(--__P__-secondary)",color:"var(--__P__-secondary-foreground)"},".__P__-ui-btn--secondary:hover":{background:wi("--__P__-secondary",80)},".__P__-ui-btn--outline":{background:"var(--__P__-background)",color:"var(--__P__-foreground)",borderColor:"var(--__P__-input)",boxShadow:"0 1px 2px rgba(0,0,0,0.05)"},".__P__-ui-btn--outline:hover, .__P__-ui-btn--ghost:hover":{background:"var(--__P__-accent)",color:"var(--__P__-accent-foreground)"},".__P__-ui-btn--ghost":{background:"transparent",color:"var(--__P__-foreground)"},".__P__-ui-btn--destructive":{background:"var(--__P__-destructive)",color:"var(--__P__-destructive-foreground)"},".__P__-ui-btn--destructive:hover":{background:wi("--__P__-destructive",90)},".__P__-ui-btn--link":{background:"transparent",color:"var(--__P__-primary)",textUnderlineOffset:"4px",padding:"0 4px"},".__P__-ui-btn--link:hover":{textDecoration:"underline"},".__P__-ui-btn--size-sm":{height:"32px",padding:"0 12px",fontSize:"13px",gap:"6px"},".__P__-ui-btn--size-lg":{height:"40px",padding:"0 32px"},".__P__-ui-btn--size-icon":{width:"36px",padding:0},".__P__-ui-btn__spinner + .__P__-ui-icon":{display:"none"}})),ki={display:"flex",width:"100%",height:"36px",padding:"4px 12px",border:"1px solid var(--__P__-input)",borderRadius:"calc(var(--__P__-radius) - 2px)",background:"transparent",color:"var(--__P__-foreground)",fontSize:"14px",lineHeight:"20px",boxShadow:"0 1px 2px rgba(0,0,0,0.05)",outline:"none",transition:"border-color 0.15s, box-shadow 0.15s"},Pi=e=>({[`${e}::placeholder`]:{color:"var(--__P__-muted-foreground)",opacity:1},[`${e}:focus-visible`]:{outline:"none",borderColor:"var(--__P__-ring)",boxShadow:"0 0 0 1px var(--__P__-ring)"},[`${e}:disabled`]:{cursor:"not-allowed",opacity:.5},[`${e}[aria-invalid="true"]`]:{borderColor:"var(--__P__-danger)"},[`${e}[aria-invalid="true"]:focus-visible`]:{boxShadow:"0 0 0 1px var(--__P__-danger)"}}),Si=Re("input",110,He({".__P__-ui-input":ki,...Pi(".__P__-ui-input"),'.__P__-ui-input[type="file"]':{padding:"6px 12px",fontSize:"13px"},".__P__-ui-input::file-selector-button":{border:0,background:"transparent",color:"var(--__P__-foreground)",fontWeight:500,marginRight:"8px"}})),ag=Re("textarea",120,He({".__P__-ui-textarea":{...ki,height:"auto",minHeight:"60px",padding:"8px 12px",resize:"vertical",fontFamily:"inherit"},...Pi(".__P__-ui-textarea")})),ig=Re("select",130,He({".__P__-ui-select":{...ki,appearance:"none",WebkitAppearance:"none",paddingRight:"32px",backgroundImage:"var(--__P__-chevron)",backgroundRepeat:"no-repeat",backgroundPosition:"right 10px center",backgroundSize:"16px",cursor:"pointer",textOverflow:"ellipsis",whiteSpace:"nowrap",overflow:"hidden",minWidth:0},...Pi(".__P__-ui-select"),".__P__-ui-select option":{background:"var(--__P__-popover)",color:"var(--__P__-popover-foreground)"},"@supports (appearance: base-select)":{".__P__-ui-select, .__P__-ui-select::picker(select)":{appearance:"base-select"},".__P__-ui-select":{display:"flex",alignItems:"center"},".__P__-ui-select selectedcontent, .__P__-ui-select > button":{display:"block",minWidth:0,overflow:"hidden",textOverflow:"ellipsis",whiteSpace:"nowrap"},".__P__-ui-select::picker-icon":{display:"none"},".__P__-ui-select::picker(select)":{marginBlock:"4px",padding:"4px",border:"1px solid var(--__P__-border)",borderRadius:"var(--__P__-radius)",background:"var(--__P__-popover)",color:"var(--__P__-popover-foreground)",boxShadow:"var(--__P__-shadow)",maxHeight:"min(320px, calc(60 * var(--__P__-vh, 1vh)))",overflowY:"auto",scrollbarWidth:"thin"},".__P__-ui-select option":{display:"flex",alignItems:"center",gap:"8px",minHeight:"32px",padding:"6px 8px",borderRadius:"calc(var(--__P__-radius) - 2px)",background:"transparent",fontSize:"14px",cursor:"pointer"},".__P__-ui-select option:is(:hover, :focus-visible)":{background:"var(--__P__-accent)",color:"var(--__P__-accent-foreground)",outline:"none"},".__P__-ui-select option:checked":{fontWeight:500},".__P__-ui-select option::checkmark":{order:1,marginLeft:"auto",color:"var(--__P__-primary)"},".__P__-ui-select option:disabled":{opacity:.5,cursor:"default"}}})),sg=Re("switch",150,He({".__P__-ui-switch":{display:"inline-flex",alignItems:"center",flexShrink:0,width:"36px",height:"20px",border:"2px solid transparent",borderRadius:"9999px",background:"var(--__P__-input)",boxShadow:"0 1px 2px rgba(0,0,0,0.05)",cursor:"pointer",transition:"background-color 0.15s"},'.__P__-ui-switch[aria-checked="true"]':{background:"var(--__P__-primary)"},".__P__-ui-switch:disabled":{cursor:"not-allowed",opacity:.5},".__P__-ui-switch__thumb":{display:"block",width:"16px",height:"16px",borderRadius:"9999px",background:"var(--__P__-background)",boxShadow:"0 1px 3px rgba(0,0,0,0.3)",pointerEvents:"none",transition:"transform 0.15s"},'.__P__-ui-switch[aria-checked="true"] .__P__-ui-switch__thumb':{transform:"translateX(16px)"}})),lc={height:"6px",borderRadius:"9999px",background:"linear-gradient(to right, var(--__P__-primary) var(--__P__-ui-fill, 0%), var(--__P__-secondary) var(--__P__-ui-fill, 0%))"},cc={width:"16px",height:"16px",border:"1px solid var(--__P__-primary)",borderRadius:"9999px",background:"var(--__P__-background)",boxShadow:"0 1px 3px rgba(0,0,0,0.3)",cursor:"pointer"},lg=Re("slider",160,He({".__P__-ui-slider":{display:"flex",alignItems:"center",gap:"12px",width:"100%"},".__P__-ui-slider__input":{appearance:"none",WebkitAppearance:"none",flex:1,width:"100%",height:"16px",margin:0,background:"transparent",cursor:"pointer"},".__P__-ui-slider__input:disabled":{opacity:.5,cursor:"not-allowed"},".__P__-ui-slider__input::-webkit-slider-runnable-track":lc,".__P__-ui-slider__input::-webkit-slider-thumb":{...cc,WebkitAppearance:"none",marginTop:"-5px"},".__P__-ui-slider__input::-moz-range-track":lc,".__P__-ui-slider__input::-moz-range-thumb":cc,".__P__-ui-slider__value":{minWidth:"36px",textAlign:"right",fontSize:"13px",fontVariantNumeric:"tabular-nums",color:"var(--__P__-muted-foreground)"}})),dc=Re("field",170,He({".__P__-ui-label":{display:"inline-block",fontSize:"14px",fontWeight:500,lineHeight:1,color:"var(--__P__-foreground)",cursor:"default"},".__P__-ui-label[for]":{cursor:"pointer"},".__P__-ui-label__required":{color:"var(--__P__-danger)"},".__P__-ui-field":{display:"flex",flexDirection:"column",gap:"8px"},".__P__-ui-field--horizontal":{flexDirection:"row",alignItems:"flex-start",gap:"12px"},".__P__-ui-field--horizontal > .__P__-ui-checkbox":{marginTop:"1px"},".__P__-ui-field__text":{display:"flex",flexDirection:"column",gap:"6px",minWidth:0,paddingTop:"1px"},".__P__-ui-field__description":{fontSize:"13px",lineHeight:1.4,color:"var(--__P__-muted-foreground)"},".__P__-ui-field__error":{fontSize:"13px",fontWeight:500,lineHeight:1.4,color:"var(--__P__-danger)"},".__P__-ui-field__error[hidden]":{display:"none"}})),uc=Re("card",180,He({".__P__-ui-card":{display:"flex",flexDirection:"column",border:"1px solid var(--__P__-border)",borderRadius:"calc(var(--__P__-radius) + 4px)",background:"var(--__P__-card)",color:"var(--__P__-card-foreground)",boxShadow:"0 1px 3px rgba(0,0,0,0.1)"},".__P__-ui-card__header":{display:"flex",alignItems:"flex-start",justifyContent:"space-between",gap:"12px",padding:"24px"},".__P__-ui-card__heading":{display:"flex",flexDirection:"column",gap:"6px",minWidth:0},".__P__-ui-card__title":{fontSize:"16px",fontWeight:600,lineHeight:1.2,letterSpacing:"-0.01em"},".__P__-ui-card__description":{fontSize:"14px",color:"var(--__P__-muted-foreground)"},".__P__-ui-card__content":{padding:"0 24px 24px"},".__P__-ui-card__footer":{display:"flex",alignItems:"center",gap:"8px",padding:"0 24px 24px"},".__P__-ui-card > .__P__-ui-card__content:first-child":{paddingTop:"24px"}})),pc=e=>({background:`color-mix(in srgb, var(${e}) 15%, transparent)`,color:`var(${e})`,borderColor:`color-mix(in srgb, var(${e}) 30%, transparent)`}),cg=Re("badge",190,He({".__P__-ui-badge":{display:"inline-flex",alignItems:"center",gap:"4px",padding:"2px 10px",border:"1px solid transparent",borderRadius:"calc(var(--__P__-radius) - 2px)",fontSize:"12px",fontWeight:600,lineHeight:"16px",whiteSpace:"nowrap"},".__P__-ui-badge svg.__P__-ui-icon":{width:"12px",height:"12px"},".__P__-ui-badge--default":{background:"var(--__P__-primary)",color:"var(--__P__-primary-foreground)"},".__P__-ui-badge--secondary":{background:"var(--__P__-secondary)",color:"var(--__P__-secondary-foreground)"},".__P__-ui-badge--outline":{borderColor:"var(--__P__-border)",color:"var(--__P__-foreground)"},".__P__-ui-badge--destructive":{background:"var(--__P__-destructive)",color:"var(--__P__-destructive-foreground)"},".__P__-ui-badge--success":pc("--__P__-success"),".__P__-ui-badge--warning":pc("--__P__-warning")})),dg=Re("separator",200,He({".__P__-ui-separator":{flexShrink:0,background:"var(--__P__-border)"},".__P__-ui-separator--horizontal":{width:"100%",height:"1px"},".__P__-ui-separator--vertical":{width:"1px",alignSelf:"stretch",minHeight:"16px"}})),ug=Re("tabs",210,He({".__P__-ui-tabs":{display:"flex",flexDirection:"column",gap:"8px"},".__P__-ui-tabs__list":{display:"inline-flex",alignItems:"center",alignSelf:"flex-start",maxWidth:"100%",overflowX:"auto",height:"36px",padding:"4px",borderRadius:"var(--__P__-radius)",background:"var(--__P__-muted)",color:"var(--__P__-muted-foreground)"},".__P__-ui-tabs__trigger":{display:"inline-flex",alignItems:"center",justifyContent:"center",height:"100%",padding:"0 12px",borderRadius:"calc(var(--__P__-radius) - 2px)",fontSize:"14px",fontWeight:500,whiteSpace:"nowrap",transition:"background-color 0.15s, color 0.15s"},".__P__-ui-tabs__trigger:hover":{color:"var(--__P__-foreground)"},'.__P__-ui-tabs__trigger[aria-selected="true"]':{background:"var(--__P__-background)",color:"var(--__P__-foreground)",boxShadow:"0 1px 3px rgba(0,0,0,0.2)"},".__P__-ui-tabs__trigger:disabled":{opacity:.5,pointerEvents:"none"},".__P__-ui-tabs__panel":{outline:"none"},".__P__-ui-tabs__panel:focus-visible":{outline:"2px solid var(--__P__-ring)",outlineOffset:"2px"},".__P__-ui-tabs__panel[hidden]":{display:"none"}})),Gr={overlay:100,modal:110,toast:200,tooltip:300},pg=Re("dialog",220,He({".__P__-ui-overlay":{position:"fixed",inset:0,zIndex:Gr.overlay,background:"var(--__P__-overlay)",animation:"__P__-ui-fade-in 0.15s ease-out"},".__P__-ui-dialog":{position:"fixed",inset:0,zIndex:Gr.modal,display:"flex",flexDirection:"column",gap:"16px",width:"calc(100% - 32px)",height:"fit-content",maxHeight:"calc(calc(100 * var(--__P__-vh, 1vh)) - 32px)",margin:"auto",padding:"24px",border:"1px solid var(--__P__-border)",borderRadius:"var(--__P__-radius)",background:"var(--__P__-background)",color:"var(--__P__-foreground)",boxShadow:"var(--__P__-shadow)",outline:"none",animation:"__P__-ui-pop-in 0.15s ease-out"},".__P__-ui-dialog--sm":{maxWidth:"400px"},".__P__-ui-dialog--md":{maxWidth:"512px"},".__P__-ui-dialog--lg":{maxWidth:"720px"},".__P__-ui-dialog--xl":{maxWidth:"960px"},".__P__-ui-dialog__header":{display:"flex",flexDirection:"column",gap:"6px",paddingRight:"24px"},".__P__-ui-dialog__title":{fontSize:"18px",fontWeight:600,lineHeight:1.2,letterSpacing:"-0.01em"},".__P__-ui-dialog__description":{fontSize:"14px",color:"var(--__P__-muted-foreground)"},".__P__-ui-dialog__body":{flex:"1 1 auto",minHeight:0,overflowY:"auto",margin:"0 -4px",padding:"0 4px"},".__P__-ui-dialog__footer":{display:"flex",flexWrap:"wrap",justifyContent:"flex-end",gap:"8px"},".__P__-ui-dialog__footer[hidden]":{display:"none"},".__P__-ui-dialog__close":{position:"absolute",top:"16px",right:"16px",display:"inline-flex",padding:"2px",borderRadius:"4px",color:"var(--__P__-foreground)",opacity:.7,transition:"opacity 0.15s"},".__P__-ui-dialog__close:hover":{opacity:1},"@media (max-width: 640px)":{".__P__-ui-dialog__footer":{flexDirection:"column-reverse",alignItems:"stretch"}}})),hg=Re("tooltip",250,He({".__P__-ui-tooltip":{position:"fixed",zIndex:Gr.tooltip,maxWidth:"280px",padding:"6px 12px",borderRadius:"calc(var(--__P__-radius) - 2px)",background:"var(--__P__-primary)",color:"var(--__P__-primary-foreground)",fontSize:"12px",lineHeight:1.4,pointerEvents:"none",overflowWrap:"break-word",animation:"__P__-ui-fade-in 0.1s ease-out"}})),fg=Re("toast",260,He({".__P__-ui-toaster":{position:"fixed",right:"16px",bottom:"16px",zIndex:Gr.toast,display:"flex",flexDirection:"column",gap:"8px",width:"360px",maxWidth:"calc(100vw - 32px)",margin:0,padding:0,listStyle:"none",pointerEvents:"none"},".__P__-ui-toast":{position:"relative",display:"flex",alignItems:"flex-start",gap:"12px",padding:"14px 36px 14px 16px",border:"1px solid var(--__P__-border)",borderRadius:"var(--__P__-radius)",background:"var(--__P__-background)",color:"var(--__P__-foreground)",boxShadow:"var(--__P__-shadow)",pointerEvents:"auto",animation:"__P__-ui-slide-up 0.2s ease-out",transition:"opacity 0.15s, transform 0.15s"},'.__P__-ui-toast[data-state="closed"]':{opacity:0,transform:"translateX(16px)"},".__P__-ui-toast--destructive":{background:"var(--__P__-destructive)",color:"var(--__P__-destructive-foreground)",borderColor:"var(--__P__-destructive)"},".__P__-ui-toast__icon":{marginTop:"2px"},".__P__-ui-toast--success .__P__-ui-toast__icon":{color:"var(--__P__-success)"},".__P__-ui-toast--warning .__P__-ui-toast__icon":{color:"var(--__P__-warning)"},".__P__-ui-toast__text":{display:"flex",flexDirection:"column",gap:"2px",flex:1,minWidth:0},".__P__-ui-toast__title":{fontSize:"14px",fontWeight:600},".__P__-ui-toast__description":{fontSize:"13px",opacity:.85,overflowWrap:"anywhere"},".__P__-ui-toast__close":{position:"absolute",top:"8px",right:"8px",display:"inline-flex",padding:"2px",borderRadius:"4px",opacity:.6},".__P__-ui-toast__close:hover":{opacity:1},".__P__-ui-toast__close svg.__P__-ui-icon":{width:"14px",height:"14px"},"@media (max-width: 640px)":{".__P__-ui-toaster":{left:"16px",right:"16px",width:"auto"}}})),gg=Re("progress",270,He({".__P__-ui-progress":{position:"relative",width:"100%",height:"8px",overflow:"hidden",borderRadius:"9999px",background:"color-mix(in srgb, var(--__P__-primary) 20%, transparent)"},".__P__-ui-progress__indicator":{width:"100%",height:"100%",background:"var(--__P__-primary)",transition:"transform 0.3s ease"},'.__P__-ui-progress[data-state="indeterminate"] .__P__-ui-progress__indicator':{width:"40%",animation:"__P__-ui-progress-slide 1.2s ease-in-out infinite"},"@keyframes __P__-ui-progress-slide":{from:{transform:"translateX(-100%)"},to:{transform:"translateX(250%)"}}})),mg=Re("emptyState",300,He({".__P__-ui-empty":{display:"flex",flexDirection:"column",alignItems:"center",justifyContent:"center",gap:"8px",padding:"32px 24px",border:"1px dashed var(--__P__-border)",borderRadius:"var(--__P__-radius)",textAlign:"center"},".__P__-ui-empty__icon":{display:"flex",alignItems:"center",justifyContent:"center",width:"48px",height:"48px",marginBottom:"8px",borderRadius:"9999px",background:"var(--__P__-muted)",color:"var(--__P__-muted-foreground)"},".__P__-ui-empty__icon svg.__P__-ui-icon":{width:"24px",height:"24px"},".__P__-ui-empty__title":{fontSize:"16px",fontWeight:600},".__P__-ui-empty__description":{maxWidth:"360px",fontSize:"14px",color:"var(--__P__-muted-foreground)"},".__P__-ui-empty__action":{marginTop:"8px"}}));function hc(e){return e.nodeType===9}function fc(e){return hc(e)?e:e.ownerDocument}function xg(e){if(!Array.isArray(e.adoptedStyleSheets))return null;const t=fc(e).defaultView?.CSSStyleSheet;for(const n of[t,typeof CSSStyleSheet>"u"?void 0:CSSStyleSheet])if(n)try{const r=new n;if(typeof r.replaceSync=="function")return r}catch{}return null}function _g(e,t,n){try{t.replaceSync(n);const r=e;return r.adoptedStyleSheets.includes(t)||(r.adoptedStyleSheets=[t,...r.adoptedStyleSheets]),!0}catch{return!1}}function bg(e){return hc(e)?e.head??e.documentElement:e}function gc(e,t,n="adopted",r){let o=null,a=null,i="none",s=!1;const l=u=>{const d=fc(e);return a||(a=d.createElement("style"),a.id=t,r?.(a)),a.textContent!==u&&(a.textContent=u),a.isConnected||bg(e).prepend(a),!0},c=u=>(o||(o=xg(e)),!!o&&_g(e,o,u));return{get via(){return i},write(u){if(n==="style-first"&&!s){l(u);const d=a?.sheet;if(u.trim()&&(!d||d.cssRules.length===0)&&c(u)){s=!0,a?.remove(),i="adopted";return}i="style";return}if(c(u)){i="adopted";return}l(u),i="style"}}}const vg=(e,t=0,n=1)=>Math.min(n,Math.max(t,e));function mc(e){const t=/^#?([0-9a-f]{3,8})$/i.exec(e.trim());if(!t||!t[1])return null;let n=t[1];if((n.length===3||n.length===4)&&(n=[...n].map(o=>o+o).join("")),n.length!==6&&n.length!==8)return null;const r=o=>parseInt(n.slice(o,o+2),16);return{r:r(0),g:r(2),b:r(4),a:n.length===8?r(6)/255:1}}function Ci(e){const t=e.trim().toLowerCase();if(t==="white")return{r:255,g:255,b:255,a:1};if(t==="black")return{r:0,g:0,b:0,a:1};if(t.startsWith("#"))return mc(t);const n=/^rgba?\(\s*([\d.]+)(%?)\s*[,\s]\s*([\d.]+)(%?)\s*[,\s]\s*([\d.]+)(%?)\s*(?:[,/]\s*([\d.]+%?))?\s*\)$/.exec(t);if(!n)return null;const r=(i,s)=>Math.round(s?parseFloat(i??"0")*255/100:parseFloat(i??"0")),o=n[7];let a=o?o.endsWith("%")?parseFloat(o)/100:parseFloat(o):1;return Number.isFinite(a)||(a=1),{r:r(n[1],n[2]),g:r(n[3],n[4]),b:r(n[5],n[6]),a}}function xc({r:e,g:t,b:n}){const r=o=>{const a=o/255;return a<=.03928?a/12.92:((a+.055)/1.055)**2.4};return .2126*r(e)+.7152*r(t)+.0722*r(n)}const Ei=e=>Math.round(vg(e,0,255)).toString(16).padStart(2,"0");function Ko(e,t,n){const r=Ci(e)??{r:0,g:0,b:0},o=Ci(t)??{r:0,g:0,b:0};return`#${Ei(r.r+(o.r-r.r)*n)}${Ei(r.g+(o.g-r.g)*n)}${Ei(r.b+(o.b-r.b)*n)}`}function yg(e){const t=Ci(e);return t&&xc(t)>.4?"#111111":"#ffffff"}const wg=[{id:"dark",label:"Dark",bg:"#111113",surface:"#1b1b1f",text:"#e6e6ea",accent:"#3ea6ff"},{id:"midnight",label:"Midnight (OLED black)",bg:"#000000",surface:"#0d0d0f",text:"#e4e4e7",accent:"#4cc2ff"},{id:"dim",label:"Dim blue",bg:"#15202b",surface:"#1c2a38",text:"#e1e8ed",accent:"#1d9bf0"},{id:"nord",label:"Nord",bg:"#2e3440",surface:"#3b4252",text:"#eceff4",accent:"#88c0d0"},{id:"dusk",label:"Dusk (violet)",bg:"#17141f",surface:"#221d2d",text:"#ece6f5",accent:"#c084fc"},{id:"forest",label:"Forest",bg:"#0f1712",surface:"#17221b",text:"#e3efe6",accent:"#4ade80"},{id:"rose",label:"Rose",bg:"#1a1215",surface:"#251a1e",text:"#f3e6ea",accent:"#fb7185"},{id:"coffee",label:"Coffee",bg:"#1c1714",surface:"#27201b",text:"#efe5da",accent:"#f0a35e"},{id:"sepia",label:"Sepia (light)",bg:"#efe6d6",surface:"#faf5eb",text:"#3d3326",accent:"#b5651d"},{id:"paper",label:"Soft light",bg:"#e9ecf0",surface:"#f6f7f9",text:"#1f2328",accent:"#0a7fd0"}],Ti={blue:"#3b82f6",cyan:"#06b6d4",violet:"#8b5cf6"};function _c(e){const t=mc(e.bg);return t?xc(t)<.3:!0}function bc(){return`${E}-root`}let Gt=null,Li=null;const kg=new Map,vc=new WeakSet;let yc=!1;function Pg(){return["all: initial","display: block","position: fixed","top: 0","left: 0","width: 0","height: 0","overflow: visible",`z-index: ${dr().hostZIndex}`,`font: 400 14px/1.5 var(--${E}-font, system-ui, sans-serif)`,`color: var(--${E}-foreground, #fafafa)`].map(t=>`${t} !important`).join("; ")}function Sg(){const e=document.createElement("div");return e.id=bc(),e.style.cssText=Pg(),e}const Cg=new Set(["VIDEO","IMG","CANVAS","IFRAME","EMBED","OBJECT","AUDIO"]);function Eg(){const e=document,t=e.fullscreenElement??e.webkitFullscreenElement??null;return t&&!Cg.has(t.tagName)?t:null}function Tg(){const e=dr();if(e.followFullscreen){const t=Eg();if(t)return t}return e.container?.()??document.documentElement}let $i=!1;function Vo(){if(!Gt)return;const e=Tg();if(!e){if(!$i){$i=!0;const t=new MutationObserver(()=>{document.documentElement&&(t.disconnect(),$i=!1,Vo())});t.observe(document,{childList:!0})}return}Gt.parentNode!==e&&e.appendChild(Gt)}function Go(){const e=window.visualViewport,t=wc();if(!t||!e)return;const r=typeof e.scale=="number"&&Math.abs(e.scale-1)>.01?0:Math.max(0,Math.round(window.innerHeight-e.height-e.offsetTop));t.style.setProperty(`--${E}-kb`,`${r}px`)}function wc(){const e=dr().root;return e?e().host:Gt}function kc(){yc||(yc=!0,document.addEventListener("fullscreenchange",Vo),document.addEventListener("webkitfullscreenchange",Vo),window.visualViewport?.addEventListener("resize",Go),window.visualViewport?.addEventListener("scroll",Go))}function Pc(e){if(Ye(...ic),vc.has(e))return e;vc.add(e);const t=gc(e,`${E}-kit-shadow-styles`);return nc({update:()=>t.write(tc())}),e}function zt(){const e=dr().root;if(e){const r=Pc(e());return kc(),Go(),r}const t=document.getElementById(bc());t&&t!==Gt&&t.shadowRoot?Gt=t:t&&t!==Gt&&t.remove(),Gt||(Gt=Sg()),Vo(),kc();const n=Gt.shadowRoot??Gt.attachShadow({mode:"open"});return Pc(n),Sc(),Go(),n}function Lg(){return zt().host}function Sc(){const e=wc();e&&(Li?e.dataset.theme=Li:delete e.dataset.theme,delete e.dataset.accent,kg.forEach((t,n)=>e.dataset[n]=t))}function bt(e,t){return Vf(e,t),zt()}function Yr(e){return zt().appendChild(e),e}function $g(e){Li=e,zt(),Sc()}let Cc=!1;function Vn(e={}){if(!Cc){Cc=!0,Ye(...ic);const t=gc(document,`${E}-kit-styles`,e.mode??"style-first",e.onStyleElement);nc({update:()=>t.write(Zf(tc()))})}return zt()}function Xr(e=[],t={}){const n=m(t.tag??"div",{className:Xe(`${E}-scope`,t.className)},e);return t.theme&&(n.dataset.theme=t.theme),n}const Ag=["a[href]","button:not([disabled])",'input:not([disabled]):not([type="hidden"])',"select:not([disabled])","textarea:not([disabled])",'[tabindex]:not([tabindex="-1"])'].join(",");function Ec(e){return Array.from(e.querySelectorAll(Ag)).filter(t=>t.getClientRects().length>0&&!t.closest("[inert]"))}function Tc(e,t={}){const n=xi(),r=o=>{if(o.key!=="Tab")return;const a=Ec(e);if(!a.length){o.preventDefault(),e.focus();return}const i=a[0],s=a[a.length-1],l=xi(),c=!!l&&e.contains(l);o.shiftKey&&(l===i||!c)?(o.preventDefault(),s?.focus()):!o.shiftKey&&(l===s||!c)&&(o.preventDefault(),i?.focus())};return e.addEventListener("keydown",r),e.hasAttribute("tabindex")||(e.tabIndex=-1),requestAnimationFrame(()=>{(t.initialFocus??Ec(e)[0]??e).focus({preventScroll:!0})}),()=>{e.removeEventListener("keydown",r),t.restoreFocus!==!1&&n?.isConnected&&n.focus({preventScroll:!0})}}const pr=[];let Yo=!1;function Lc(){return pr[pr.length-1]}function $c(e){const t=Lc();!t||e.key!=="Escape"||t.escape===!1||e.defaultPrevented||(e.stopPropagation(),e.preventDefault(),t.onDismiss("escape"))}function Xo(e){const t=Lc();if(!t||t.outside===!1||(t.outsideEvent??"pointerdown")!==e.type)return;const n=e.composedPath(),r=[t.element,...t.ignore??[]].some(a=>a&&n.includes(a)),o=n.some(a=>ur(a)&&a.hasAttribute(`data-${E}-dismiss-ignore`));!r&&!o&&t.onDismiss("outside")}function Ac(e,t){const n={element:e,...t};return pr.push(n),Yo||(document.addEventListener("keydown",$c,!0),document.addEventListener("pointerdown",Xo,!0),document.addEventListener("click",Xo,!0),Yo=!0),()=>{const r=pr.indexOf(n);r>=0&&pr.splice(r,1),!pr.length&&Yo&&(document.removeEventListener("keydown",$c,!0),document.removeEventListener("pointerdown",Xo,!0),document.removeEventListener("click",Xo,!0),Yo=!1)}}const Mc={top:"bottom",bottom:"top",left:"right",right:"left"};function Mg(e,t,{side:n="bottom",align:r="center",offset:o=6,padding:a=8}={}){const i=ur(e)?e.getBoundingClientRect():e,s=t.offsetWidth,l=t.offsetHeight,c=window.innerWidth,u=window.innerHeight,d={top:i.top-a,bottom:u-i.bottom-a,left:i.left-a,right:c-i.right-a},h=n==="top"||n==="bottom"?l+o:s+o,g=d[n]<h&&d[Mc[n]]>d[n]?Mc[n]:n,b=(w,k,_)=>r==="start"?w:r==="end"?w+k-_:w+(k-_)/2;let f,x;g==="top"||g==="bottom"?(x=g==="top"?i.top-o-l:i.bottom+o,f=b(i.left,i.width,s)):(f=g==="left"?i.left-o-s:i.right+o,x=b(i.top,i.height,l));const v=(w,k,_)=>Math.max(a,Math.min(w,_-k-a));return{x:v(f,s,c),y:v(x,l,u),side:g}}let Ai=0,Nc="";function Jo(e){const t=document.documentElement;e&&Ai++===0?(Nc=t.style.overflow,t.style.overflow="hidden"):!e&&Ai>0&&--Ai===0&&(t.style.overflow=Nc)}function Ng(e,t={}){const n=m("div",{className:`${E}-ui-overlay`});n.setAttribute("aria-hidden","true"),n.addEventListener("click",s=>{s.target===n&&t.closeOnOverlay!==!1&&a()});let r=[],o=!1;const a=()=>{o&&(o=!1,r.forEach(s=>s()),r=[],n.remove(),e.remove(),Jo(!1),t.onClose?.())};return{open:()=>{o||(o=!0,Yr(n),Yr(e),Jo(!0),r.push(Tc(e,t.initialFocus?{initialFocus:t.initialFocus}:{}),Ac(e,{escape:t.closeOnEscape!==!1,outside:!1,onDismiss:a})),t.onOpen?.())},close:a,isOpen:()=>o}}const Ig=new WeakMap;function Ic(e,t){Ig.set(e,t)}const zg=new Set,Rg=new Set;function Dg(){zg.forEach(e=>e.redraw()),Rg.forEach(e=>e())}const Mi=":host, .__P__-scope, .__P__-tokens",Zo=e=>`:host([data-motion="${e}"]), .__P__-scope[data-motion="${e}"]`,Og="linear(0, 0.04, 0.139, 0.271, 0.417, 0.561, 0.693, 0.807, 0.9, 0.971, 1.023, 1.056, 1.076, 1.083, 1.082, 1.075, 1.065, 1.053, 1.041, 1.029, 1.019, 1.011, 1.004, 0.999, 1)",zc="cubic-bezier(0.34, 1.56, 0.64, 1)",Ni="cubic-bezier(0.22, 1, 0.36, 1)",O={spring:`var(--__P__-ease-spring, ${zc})`,out:`var(--__P__-ease-out, ${Ni})`,in:"var(--__P__-ease-in, cubic-bezier(0.4, 0, 1, 1))",fast:"var(--__P__-dur-fast, 140ms)",dur:"var(--__P__-dur, 240ms)",slow:"var(--__P__-dur-slow, 420ms)",k:"var(--__P__-motion, 1)"},Rc={"--__P__-dur-fast":"0s","--__P__-dur":"0s","--__P__-dur-slow":"0s","--__P__-motion":0},Rt=Re("motion-tokens",19,He({[Mi]:{"--__P__-ease-spring":zc,"--__P__-ease-out":Ni,"--__P__-ease-in":"cubic-bezier(0.4, 0, 1, 1)","--__P__-dur-fast":"140ms","--__P__-dur":"240ms","--__P__-dur-slow":"420ms","--__P__-motion":1},"@supports (transition-timing-function: linear(0, 1))":{[Mi]:{"--__P__-ease-spring":Og}},[Zo("subtle")]:{"--__P__-ease-spring":Ni,"--__P__-motion":.4},[Zo("off")]:Rc,"@media (prefers-reduced-motion: reduce)":{[`${Mi}, ${Zo("full")}, ${Zo("subtle")}`]:Rc},"@keyframes __P__-ui-m-pop-in":{from:{opacity:0,transform:"translate(calc(var(--__P__-m-dx, 0px) * var(--__P__-motion, 1)), calc(var(--__P__-m-dy, 0px) * var(--__P__-motion, 1))) scale(calc(1 - 0.1 * var(--__P__-motion, 1)))"}},"@keyframes __P__-ui-m-pop-out":{to:{opacity:0,transform:"scale(calc(1 - 0.05 * var(--__P__-motion, 1)))"}},"@keyframes __P__-ui-m-fade-in":{from:{opacity:0}},"@keyframes __P__-ui-m-fade-out":{to:{opacity:0}},"@keyframes __P__-ui-m-draw":{to:{strokeDashoffset:0}}})),Dc=':not(:disabled):not([aria-disabled="true"])',Bg=Re("button-motion",105,He({".__P__-ui-btn":{transition:`background-color 0.15s, color 0.15s, border-color 0.15s, opacity 0.15s, box-shadow ${O.fast}, transform ${O.dur} ${O.spring}`,WebkitTapHighlightColor:"transparent"},"@media (hover: hover)":{[`.__P__-ui-btn${Dc}:not(.__P__-ui-btn--link):hover`]:{transform:`translateY(calc(-1px * ${O.k}))`}},[`.__P__-ui-btn${Dc}:active`]:{transform:`scale(calc(1 - 0.04 * ${O.k}))`,transitionDuration:`0.15s, 0.15s, 0.15s, 0.15s, ${O.fast}, 60ms`},".__P__-ui-btn > .__P__-ui-btn__spinner.__P__-ui-spin":{animation:`__P__-ui-spin 0.8s linear infinite, __P__-ui-m-pop-in ${O.dur} ${O.spring}`},".__P__-ui-btn > *":{transition:`opacity ${O.fast} ${O.out}, transform ${O.dur} ${O.spring}`},".__P__-ui-btn[data-success]":{position:"relative"},'.__P__-ui-btn[data-success="in"]':{background:"var(--__P__-success)",borderColor:"transparent",color:"#ffffff",opacity:1},'.__P__-ui-btn[data-success="in"] > :not(.__P__-ui-btn__check)':{opacity:0,transform:`scale(calc(1 - 0.4 * ${O.k}))`},".__P__-ui-btn > .__P__-ui-btn__check":{position:"absolute",inset:0,margin:"auto",animation:`__P__-ui-m-pop-in ${O.slow} ${O.spring}`},".__P__-ui-btn > .__P__-ui-btn__check path":{strokeDasharray:24,strokeDashoffset:24,animation:`__P__-ui-m-draw ${O.dur} ${O.out} calc(${O.fast} / 2) forwards`},'.__P__-ui-btn[data-success="out"] > .__P__-ui-btn__check':{animation:`__P__-ui-m-pop-out ${O.fast} ${O.in} forwards`}})),Hg=["full","subtle","off"];function Fg(){return"full"}function Jr(e){if(Xf())return"off";let t=e??null;for(;t;){const n=t.closest("[data-motion]")?.getAttribute("data-motion");if(n&&Hg.includes(n))return n;const r=t.getRootNode();t=r.nodeType===11&&"host"in r?r.host:null}return Fg()}const Oc=160,Qo=new WeakMap,Bc=new WeakSet;function Hc(e){e.dataset.state==="closed"&&delete e.dataset.state,e.inert=!1}function ea(e){const t=Qo.get(e);return t===void 0?!1:(clearTimeout(t),Qo.delete(e),Hc(e),!0)}function Fc(e,t,n=Oc){if(ea(e),!e.isConnected||Jr(e)==="off"){t();return}e.dataset.state="closed",e.inert=!0,Qo.set(e,window.setTimeout(()=>{Qo.delete(e),Hc(e),t()},n))}function Uc(e,t=Oc){Bc.has(e)||(Bc.add(e),e.remove=()=>Fc(e,()=>Element.prototype.remove.call(e),t))}function Ug(e){let t=null;return Uc(e),{options:n=>({...n,onOpen:()=>{const r=e.previousElementSibling;r?.classList.contains(`${E}-ui-overlay`)&&(t=r,Uc(t)),n.onOpen?.()}}),open:n=>()=>{ea(e),t&&ea(t),n()}}}function ce(e={}){Ye(sc,Rt,Bg);const{variant:t="default",size:n="default"}=e,r=Xe(`${E}-ui-btn`,`${E}-ui-btn--${t}`,`${E}-ui-btn--size-${n}`,e.className);let o;if("href"in e&&e.href!==void 0){const a=m("a",{href:e.href,className:r});e.target&&(a.target=e.target),e.target==="_blank"&&(a.rel="noopener noreferrer"),e.download&&a.setAttribute("download",e.download===!0?"":e.download),e.disabled&&a.setAttribute("aria-disabled","true"),o=a}else{const a=e;o=m("button",{type:a.type??"button",className:r,disabled:!!a.disabled})}return e.id&&(o.id=e.id),e.title&&(o.title=e.title),e.ariaLabel&&o.setAttribute("aria-label",e.ariaLabel),e.onClick&&o.addEventListener("click",e.onClick),e.icon&&o.append(typeof e.icon=="string"?lt(e.icon):e.icon),e.label&&o.append(m("span",{textContent:e.label})),e.iconRight&&o.append(lt(e.iconRight)),o instanceof HTMLButtonElement&&e.loading&&qg(o,!0),o}function qg(e,t){e.querySelector(`:scope > .${E}-ui-btn__spinner`)||(e.dataset.wasDisabled=String(e.disabled),e.prepend(lt("loader-circle",`${E}-ui-spin ${E}-ui-btn__spinner`)),e.disabled=!0),e.toggleAttribute("data-loading",t),e.setAttribute("aria-busy",String(t))}function Ii(e,t){t.id&&(e.id=t.id),t.name&&(e.name=t.name),t.value!==void 0&&(e.value=t.value),t.disabled&&(e.disabled=!0),t.required&&(e.required=!0),t.readOnly&&!(e instanceof HTMLSelectElement)&&(e.readOnly=!0),t.placeholder&&!(e instanceof HTMLSelectElement)&&(e.placeholder=t.placeholder),t.invalid&&e.setAttribute("aria-invalid","true"),t.ariaLabel&&e.setAttribute("aria-label",t.ariaLabel),t.key&&(e.dataset.key=t.key),t.onInput&&e.addEventListener("input",n=>t.onInput(e.value,n)),t.onChange&&e.addEventListener("change",n=>t.onChange(e.value,n))}function gt(e={}){Ye(Si);const t=m("input",{type:e.type??"text",className:Xe(`${E}-ui-input`,e.className)});return e.min!==void 0&&(t.min=String(e.min)),e.max!==void 0&&(t.max=String(e.max)),e.step!==void 0&&(t.step=String(e.step)),e.autocomplete&&(t.autocomplete=e.autocomplete),Ii(t,e),t}function In(e={}){Ye(Si,ag);const t=m("textarea",{className:Xe(`${E}-ui-textarea`,e.className),rows:e.rows??3});return e.resize&&(t.style.resize=e.resize),Ii(t,e),t}function qc(e){Ye(Si,ig);const t=m("select",{className:Xe(`${E}-ui-select`,e.className)},e.options.map(n=>{const r=typeof n=="string"?{value:n}:n;return m("option",{value:r.value,textContent:r.label??r.value,disabled:!!r.disabled})}));return Ii(t,e),t}function zi(e,t){return{[e]:{position:"relative",isolation:"isolate"},[`${e}[data-pill]::before`]:{content:'""',position:"absolute",top:0,left:0,zIndex:-1,width:"var(--__P__-pill-w, 0px)",height:"var(--__P__-pill-h, 0px)",translate:"var(--__P__-pill-x, 0px) var(--__P__-pill-y, 0px)",borderRadius:"calc(var(--__P__-radius) - 2px)",background:"var(--__P__-background)",boxShadow:"0 1px 3px rgba(0,0,0,0.2)",pointerEvents:"none"},[`${e}[data-pill="on"]::before`]:{transition:`translate ${O.slow} ${O.spring}, width ${O.slow} ${O.spring}, height ${O.slow} ${O.spring}`},[`${e}[data-pill] ${t}`]:{background:"transparent",boxShadow:"none"}}}function jg(e,t){return{[`${e}, ${e}[data-side="bottom"]`]:{transformOrigin:"top center","--__P__-m-dx":"0px","--__P__-m-dy":`${-t}px`},[`${e}[data-side="top"]`]:{transformOrigin:"bottom center","--__P__-m-dx":"0px","--__P__-m-dy":`${t}px`},[`${e}[data-side="left"]`]:{transformOrigin:"right center","--__P__-m-dx":`${t}px`,"--__P__-m-dy":"0px"},[`${e}[data-side="right"]`]:{transformOrigin:"left center","--__P__-m-dx":`${-t}px`,"--__P__-m-dy":"0px"}}}const jc=`scaleX(calc(1 + 0.25 * ${O.k}))`,Wg=Re("switch-motion",155,He({".__P__-ui-switch":{transition:`background-color ${O.dur} ${O.out}`,WebkitTapHighlightColor:"transparent"},".__P__-ui-switch__thumb":{transformOrigin:"left center",transition:`transform ${O.slow} ${O.spring}`},'.__P__-ui-switch[aria-checked="true"] .__P__-ui-switch__thumb':{transformOrigin:"right center"},".__P__-ui-switch:active:not(:disabled) .__P__-ui-switch__thumb":{transform:jc,transitionDuration:O.dur},'.__P__-ui-switch[aria-checked="true"]:active:not(:disabled) .__P__-ui-switch__thumb':{transform:`translateX(16px) ${jc}`}}));function et(e={}){Ye(sg,Rt,Wg);const t=m("button",{type:"button",className:Xe(`${E}-ui-switch`,e.className),disabled:!!e.disabled},[m("span",{className:`${E}-ui-switch__thumb`})]);return t.setAttribute("role","switch"),e.id&&(t.id=e.id),e.ariaLabel&&t.setAttribute("aria-label",e.ariaLabel),Zr(t,!!e.checked),e.key&&(t.dataset.key=e.key),Ic(t,{get:()=>String(ta(t)),set:n=>Zr(t,n==="true")}),t.addEventListener("click",()=>{Zr(t,!ta(t)),e.onChange?.(ta(t))}),t}function ta(e){return e.getAttribute("aria-checked")==="true"}function Zr(e,t){e.setAttribute("aria-checked",String(t)),e.dataset.state=t?"checked":"unchecked"}const Wc={transition:`transform ${O.slow} ${O.spring}, box-shadow ${O.dur} ${O.out}`},Kc={transform:`scale(calc(1 + 0.3 * ${O.k}))`,boxShadow:"0 0 0 4px color-mix(in srgb, var(--__P__-primary) 20%, transparent), 0 1px 3px rgba(0,0,0,0.3)",transitionDuration:`${O.dur}, ${O.fast}`},Kg=Re("slider-motion",165,He({".__P__-ui-slider__input::-webkit-slider-thumb":Wc,".__P__-ui-slider__input::-moz-range-thumb":Wc,".__P__-ui-slider__input:active:not(:disabled)::-webkit-slider-thumb":Kc,".__P__-ui-slider__input:active:not(:disabled)::-moz-range-thumb":Kc})),Vc=new WeakMap,Vg=e=>Ql(e,"input")?e:e.querySelector(`.${E}-ui-slider__input`);function Gg(e={}){Ye(lg,Rt,Kg);const{min:t=0,max:n=100,step:r=1}=e,o=m("input",{type:"range",className:`${E}-ui-slider__input`,disabled:!!e.disabled});o.min=String(t),o.max=String(n),o.step=String(r),o.value=String(e.value??t),e.id&&(o.id=e.id),e.ariaLabel&&o.setAttribute("aria-label",e.ariaLabel);const a=typeof e.showValue=="function"?e.showValue:l=>String(l),i=e.showValue?m("output",{className:`${E}-ui-slider__value`}):null,s=()=>{const l=Number(o.value);o.style.setProperty(`--${E}-ui-fill`,`${(l-t)/(n-t||1)*100}%`),i&&(i.textContent=a(l))};return Vc.set(o,s),o.addEventListener("input",()=>{s(),e.onInput?.(Number(o.value))}),e.onChange&&o.addEventListener("change",()=>e.onChange(Number(o.value))),s(),m("div",{className:Xe(`${E}-ui-slider`,e.className)},[o,i])}function Yg(e,t){const n=Vg(e);n&&(n.value=String(t),Vc.get(n)?.())}function Gc(e){Ye(dc);const t=m("label",{className:Xe(`${E}-ui-label`,e.className)},[e.text]);return e.htmlFor&&(t.htmlFor=e.htmlFor),e.required&&t.append(m("span",{className:`${E}-ui-label__required`,textContent:" *"})),t}function Xg(e){return e.matches("input, select, textarea, button")?e:e.querySelector("input, select, textarea, button")??e}function zn(e){Ye(dc);const t=e.group?e.control:Xg(e.control);t.id||(t.id=an(`${E}-ui-field`));const n=`${t.id}-desc`,r=`${t.id}-err`,o=e.label?Gc({text:e.label,htmlFor:e.group?void 0:t.id,required:e.required}):null;e.group?(t.setAttribute("role",t.getAttribute("role")||"group"),o&&(o.id=`${t.id}-label`,t.setAttribute("aria-labelledby",o.id))):o&&t.tagName==="BUTTON"&&(o.id=`${t.id}-label`,t.setAttribute("aria-labelledby",o.id));const a=e.description?m("p",{id:n,className:`${E}-ui-field__description`,textContent:e.description}):null,i=m("p",{id:r,className:`${E}-ui-field__error`});i.setAttribute("role","alert");const s=e.orientation==="horizontal",l=s?m("div",{className:`${E}-ui-field__text`},[o,a,i]):null,c=m("div",{className:Xe(`${E}-ui-field`,s&&`${E}-ui-field--horizontal`,e.className)},s?[e.control,l]:[o,e.control,a,i]);return c.dataset.control=t.id,Jg(c,e.error??null),c}function Jg(e,t){const n=e.dataset.control?e.querySelector(`#${CSS.escape(e.dataset.control)}`):null,r=e.querySelector(`.${E}-ui-field__error`);if(!n||!r)return;r.textContent=t??"",r.hidden=!t;const o=[e.querySelector(`.${E}-ui-field__description`)?.id,t?r.id:null].filter(Boolean);o.length?n.setAttribute("aria-describedby",o.join(" ")):n.removeAttribute("aria-describedby"),t?n.setAttribute("aria-invalid","true"):n.removeAttribute("aria-invalid")}const Qr=(e,t)=>(n=[],r={})=>(Ye(uc),m(e,{className:Xe(`${E}-ui-card__${t}`,r.className)},typeof n=="string"?[n]:n)),Zg=Qr("div","header"),Qg=Qr("h3","title"),em=Qr("p","description"),tm=Qr("div","content"),nm=Qr("div","footer");function at(e={}){Ye(uc);const n=e.title||e.description||e.headerAction?Zg([m("div",{className:`${E}-ui-card__heading`},[e.title?Qg(e.title):null,e.description?em(e.description):null]),e.headerAction]):null;return m("div",{className:Xe(`${E}-ui-card`,e.className)},[n,e.content?tm(e.content):null,e.footer?nm(e.footer):null])}function Yt(e){Ye(cg);const t=m("span",{className:Xe(`${E}-ui-badge`,`${E}-ui-badge--${e.variant??"default"}`,e.className)},[e.icon?lt(e.icon,e.iconClassName):null,e.text]);return e.title&&(t.title=e.title),t}function rm(e={}){Ye(dg);const t=e.orientation??"horizontal",n=m("div",{className:Xe(`${E}-ui-separator`,`${E}-ui-separator--${t}`,e.className)});return e.decorative===!1?(n.setAttribute("role","separator"),n.setAttribute("aria-orientation",t)):n.setAttribute("role","none"),n}const om=Re("tabs-motion",215,He({...zi(".__P__-ui-tabs__list",'.__P__-ui-tabs__trigger[aria-selected="true"]'),".__P__-ui-tabs__trigger":{transition:`color 0.15s, transform ${O.dur} ${O.spring}`},".__P__-ui-tabs__trigger:active":{transform:`scale(calc(1 - 0.04 * ${O.k}))`},".__P__-ui-tabs__panel:not([hidden])":{animation:`__P__-ui-m-fade-in ${O.dur} ${O.out}`}}));function am(e,t){let n=0,r=0,o=e;for(;o&&o!==t;){n+=o.offsetLeft,r+=o.offsetTop;const a=o.offsetParent;a&&a!==t&&(n+=a.clientLeft,r+=a.clientTop),o=a}return[n,r]}function Ri(e,t,n=[]){let r=null;const o=()=>{const i=t();if(!i){delete e.dataset.pill;return}if(!i.offsetWidth)return;const s=(u,d)=>e.style.setProperty(`--${E}-pill-${u}`,`${d}px`);e.dataset.pill==="on"&&i!==r&&(e.dataset.pillMove=e.dataset.pillMove==="a"?"b":"a"),r=i;const[l,c]=am(i,e);s("x",l),s("y",c),s("w",i.offsetWidth),s("h",i.offsetHeight),e.dataset.pill!=="on"&&(e.dataset.pill="still",e.offsetWidth,e.dataset.pill="on")};let a=null;return typeof ResizeObserver=="function"&&(a=new ResizeObserver(()=>o()),a.observe(e),n.forEach(i=>a?.observe(i))),Object.assign(o,{disconnect:()=>a?.disconnect()})}const im={box:e=>`.__P__-ui-seg--${e}`,item:".__P__-ui-seg__item",active:'[aria-checked="true"]'},sm={box:e=>`.__P__-ui-tabs--${e} > .__P__-ui-tabs__list`,item:".__P__-ui-tabs__trigger",active:'[aria-selected="true"]'};function Yc(e){const t=r=>`${e.box(r)} ${e.item}${e.active}`,n=r=>`${e.box(r)}[data-pill]::before`;return String.raw`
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
`}const Xc=e=>String.raw`
@keyframes ${e} {
  0% { scale: 1 1; }
  35% { scale: var(--__P__-pill-sx) var(--__P__-pill-sy); }
  100% { scale: 1 1; }
}`,Di=Re("switch-looks",325,String.raw`
:is(.__P__-ui-seg, .__P__-ui-tabs__list, .__P__-ui-nav__list) {
  --__P__-pill-sx: calc(1 + 0.1 * ${O.k});
  --__P__-pill-sy: calc(1 - 0.12 * ${O.k});
}
:is(.__P__-ui-seg--vertical, .__P__-ui-nav__list) {
  --__P__-pill-sx: calc(1 - 0.05 * ${O.k});
  --__P__-pill-sy: calc(1 + 0.12 * ${O.k});
}
:is(.__P__-ui-seg, .__P__-ui-tabs__list, .__P__-ui-nav__list)[data-pill-move="a"]::before { animation: __P__-ui-pill-squash-a ${O.slow} ${O.out}; }
:is(.__P__-ui-seg, .__P__-ui-tabs__list, .__P__-ui-nav__list)[data-pill-move="b"]::before { animation: __P__-ui-pill-squash-b ${O.slow} ${O.out}; }
${Xc("__P__-ui-pill-squash-a")}
${Xc("__P__-ui-pill-squash-b")}

.__P__-ui-seg--vertical { flex-direction: column; align-items: stretch; height: auto; }
.__P__-ui-seg--vertical .__P__-ui-seg__item { justify-content: flex-start; min-height: 30px; height: auto; flex: 0 0 auto; }

/* The chosen item's icon pops once when it is picked */
:is(.__P__-ui-seg__item[aria-checked="true"], .__P__-ui-tabs__trigger[aria-selected="true"]) > .__P__-ui-icon { animation: __P__-ui-look-pop ${O.dur} ${O.spring}; }
@keyframes __P__-ui-look-pop { 40% { scale: calc(1 + 0.22 * ${O.k}); } }
.__P__-ui-tabs__trigger { gap: 6px; }
.__P__-ui-tabs__trigger > .__P__-ui-icon { width: 16px; height: 16px; flex-shrink: 0; }
${Yc(im)}
${Yc(sm)}
`);function lm(e){Ye(ug,Rt,om,Di);const t=an(`${E}-ui-tabs`),n=m("div",{className:`${E}-ui-tabs__list`});n.setAttribute("role","tablist"),e.ariaLabel&&n.setAttribute("aria-label",e.ariaLabel);const r=m("div",{className:Xe(`${E}-ui-tabs`,e.variant&&e.variant!=="pill"&&`${E}-ui-tabs--${e.variant}`,e.className)},[n]),o=e.items.map((l,c)=>{const u=m("button",{type:"button",id:`${t}-tab-${c}`,className:`${E}-ui-tabs__trigger`,textContent:l.label,disabled:!!l.disabled});l.icon&&u.prepend(lt(l.icon));const d=m("div",{id:`${t}-panel-${c}`,className:`${E}-ui-tabs__panel`,tabIndex:0});return u.setAttribute("role","tab"),u.setAttribute("aria-controls",d.id),d.setAttribute("role","tabpanel"),d.setAttribute("aria-labelledby",u.id),n.append(u),r.append(d),{item:l,tab:u,panel:d,rendered:!1}}),a=(l,c=!1,u=!0)=>{for(const d of o){const h=d.item.value===l;d.tab.setAttribute("aria-selected",String(h)),d.tab.tabIndex=h?0:-1,d.tab.dataset.state=h?"active":"inactive",d.panel.hidden=!h,h&&!d.rendered&&(d.panel.append(...jo(d.item.content).filter(g=>!!g)),d.rendered=!0),h&&c&&d.tab.focus()}r.dataset.value=l,i(),u&&e.onChange?.(l)},i=Ri(n,()=>o.find(l=>l.item.value===r.dataset.value)?.tab,o.map(l=>l.tab));o.forEach(({item:l,tab:c})=>c.addEventListener("click",()=>a(l.value))),n.addEventListener("keydown",l=>{const c=o.filter(g=>!g.item.disabled),u=c.findIndex(g=>g.tab===l.target);if(u<0)return;const d={ArrowRight:(u+1)%c.length,ArrowLeft:(u-1+c.length)%c.length,Home:0,End:c.length-1};if(!(l.key in d))return;l.preventDefault();const h=c[d[l.key]??0];h&&a(h.item.value,!0)});const s=e.value??e.items.find(l=>!l.disabled)?.value;return s!==void 0&&a(s,!1,!1),r}const cm=Re("dialog-motion",225,He({".__P__-ui-overlay":{animation:`__P__-ui-m-fade-in ${O.dur} ${O.out}`},'.__P__-ui-overlay[data-state="closed"]':{animation:`__P__-ui-m-fade-out ${O.fast} ${O.in} forwards`},".__P__-ui-dialog":{"--__P__-m-dy":"12px",animation:`__P__-ui-m-pop-in ${O.slow} ${O.spring}`},'.__P__-ui-dialog[data-state="closed"]':{animation:`__P__-ui-m-pop-out ${O.fast} ${O.in} forwards`,pointerEvents:"none"}}));function dm(e,t,n){const r=an(`${E}-ui-dialog`);e.setAttribute("role","dialog"),e.setAttribute("aria-modal","true"),e.setAttribute("aria-labelledby",`${r}-title`);const o=t.description?m("p",{id:`${r}-desc`,className:`${E}-ui-dialog__description`,textContent:t.description}):null;o&&e.setAttribute("aria-describedby",o.id);const a=m("div",{className:`${E}-ui-dialog__body`},t.content?jo(t.content):[]),i=m("div",{className:`${E}-ui-dialog__footer`},t.footer??[]);t.footer||(i.hidden=!0);const s=t.showClose===!1?null:m("button",{type:"button",className:`${E}-ui-dialog__close`,onClick:n},[lt("x")]);return s?.setAttribute("aria-label",Vt("close")),e.append(m("div",{className:`${E}-ui-dialog__header`},[m("h2",{id:`${r}-title`,className:`${E}-ui-dialog__title`,textContent:t.title}),o]),a,i,...s?[s]:[]),{body:a,footer:i}}function hr(e){Ye(pg,Rt,cm);const t=m("div",{className:Xe(`${E}-ui-dialog`,`${E}-ui-dialog--${e.size??"md"}`,e.className)}),n=Ug(t),r=Ng(t,n.options(e)),{body:o,footer:a}=dm(t,e,r.close);return{...r,open:n.open(r.open),element:t,body:o,footer:a}}const um=Re("tooltip-motion",255,He({...jg(".__P__-ui-tooltip",4),".__P__-ui-tooltip":{animation:`__P__-ui-m-pop-in ${O.dur} ${O.spring}`},'.__P__-ui-tooltip[data-state="closed"]':{animation:`__P__-ui-m-fade-out ${O.fast} ${O.in} forwards`},".__P__-ui-tooltip[data-morph]":{overflow:"hidden",animation:`__P__-ui-m-text-swap ${O.dur} ${O.out}`},"@keyframes __P__-ui-m-text-swap":{from:{color:"transparent"}}})),Jc=new WeakMap,Zc=new WeakMap;function pm(e,t){if(e.textContent===t)return;const n=e.isConnected?Jr(e):"off",r=n==="off"?null:e.getBoundingClientRect();if(e.textContent=t,!e.isConnected||(Zc.get(e)?.(),!r))return;const o=e.getBoundingClientRect();if(typeof e.animate=="function"&&(r.width!==o.width||r.height!==o.height)){const a=i=>({left:`${i.left}px`,top:`${i.top}px`,width:`${i.width}px`,height:`${i.height}px`});e.animate([a(r),a(o)],{duration:240,easing:n==="full"?"cubic-bezier(0.34, 1.56, 0.64, 1)":"cubic-bezier(0.22, 1, 0.36, 1)"})}e.removeAttribute("data-morph"),e.offsetWidth,e.setAttribute("data-morph","")}function vt(e,t){Ye(hg,Rt,um);const n=Jc.get(e);if(n)return pm(n,t.text),e;const r=m("div",{id:an(`${E}-ui-tooltip`),className:Xe(`${E}-ui-tooltip`,t.className),textContent:t.text});r.setAttribute("role","tooltip"),Jc.set(e,r);let o=0,a;const i=()=>{const{x:d,y:h,side:g}=Mg(e,r,{side:"top",offset:6,...t});Object.assign(r.style,{left:`${d}px`,top:`${h}px`}),r.dataset.side=g};Zc.set(r,i);const s=()=>{if(clearTimeout(o),!a)return;a.disconnect(),a=void 0,Fc(r,()=>r.remove()),r.removeAttribute("data-morph");const d=e.getAttribute("aria-describedby")?.split(/\s+/).filter(h=>h&&h!==r.id);d?.length?e.setAttribute("aria-describedby",d.join(" ")):e.removeAttribute("aria-describedby"),document.removeEventListener("keydown",l,!0)},l=d=>{d.key==="Escape"&&s()},c=()=>{if(a||!e.isConnected||!r.textContent||!e.getClientRects().length)return;ea(r)&&r.remove(),Yr(r),i(),e.setAttribute("aria-describedby",[e.getAttribute("aria-describedby"),r.id].filter(Boolean).join(" ")),a=new MutationObserver(()=>{(!e.isConnected||!r.isConnected)&&s()}),a.observe(document,{childList:!0,subtree:!0});const d=e.getRootNode();d!==document&&a.observe(d,{childList:!0,subtree:!0}),document.addEventListener("keydown",l,!0)},u=()=>{clearTimeout(o),o=window.setTimeout(c,t.delay??400)};return e.addEventListener("pointerenter",d=>d.pointerType==="mouse"&&u()),e.addEventListener("pointerleave",s),e.addEventListener("focusin",()=>e.matches(":focus-visible")&&c()),e.addEventListener("focusout",s),e.addEventListener("pointerdown",s),e}const fr="var(--__P__-toast-i, 0)",Oi="var(--__P__-toast-dx, 0px)",hm=`translateX(${Oi}) translateY(calc(${fr} * -10px)) scale(calc(1 - ${fr} * 0.05))`,fm=`translateX(${Oi}) translateY(calc(var(--__P__-toast-y, 0px) * -1))`,Qc=`translateX(calc(${Oi} + var(--__P__-toast-out, 16px)))`,ed=".__P__-ui-toaster:is(:hover, :focus-within)",gm=Re("toast-motion",265,He({".__P__-ui-toaster":{display:"grid",alignItems:"end",gap:0},".__P__-ui-toast":{gridArea:"1 / 1",zIndex:`calc(100 - ${fr})`,transformOrigin:"bottom center",transform:hm,opacity:`clamp(0, calc(3 - ${fr}), 1)`,touchAction:"pan-y",animation:`__P__-ui-m-toast-in ${O.slow} ${O.spring}`,transition:`transform ${O.slow} ${O.spring}, opacity ${O.dur} ${O.out}`},".__P__-ui-toast::after":{content:'""',position:"absolute",left:0,right:0,top:"100%",height:"8px"},[`${ed} .__P__-ui-toast:not([data-state="closed"])`]:{transform:fm,opacity:1},'.__P__-ui-toaster .__P__-ui-toast[data-state="closed"]':{opacity:0,transform:`${Qc} translateY(calc(${fr} * -10px)) scale(calc(0.95 - ${fr} * 0.05))`,transition:`transform ${O.dur} ${O.in}, opacity ${O.fast} ${O.in}`},[`${ed} .__P__-ui-toast[data-state="closed"]`]:{transform:`${Qc} translateY(calc(var(--__P__-toast-y, 0px) * -1)) scale(0.95)`},".__P__-ui-toaster .__P__-ui-toast[data-swiping]":{transition:"none",animation:"none"},"@keyframes __P__-ui-m-toast-in":{from:{opacity:0,transform:`translateY(calc(100% * ${O.k})) scale(calc(1 - 0.1 * ${O.k}))`}}})),mm=4,xm={success:"check",destructive:"circle-x",warning:"triangle-alert",loading:"loader-circle"};let gr=null;function _m(){return gr?.isConnected?gr:(gr=m("ol",{className:`${E}-ui-toaster`}),gr.setAttribute("aria-label",Vt("notifications")),gr.setAttribute(`data-${E}-dismiss-ignore`,""),Yr(gr))}function bm(e,t){const n=m("a",{href:e.href,target:"_blank",rel:"noopener noreferrer",className:`${E}-ui-btn ${E}-ui-btn--outline ${E}-ui-btn--size-sm`,textContent:e.label});return n.addEventListener("click",t),n}const vm=8;function Bi(e){let t=0,n=0;for(const r of Array.from(e.children))r.dataset.state!=="closed"&&(r.style.setProperty(`--${E}-toast-i`,String(n++)),r.style.setProperty(`--${E}-toast-y`,`${t}px`),t+=r.offsetHeight+vm)}function ym(e,t){const n=`--${E}-toast-dx`;let r=0,o=0,a=0,i=null;e.addEventListener("pointerdown",l=>{l.pointerType==="mouse"||e.dataset.state==="closed"||l.target.closest("button, a")||(i=l.pointerId,r=l.clientX,o=l.timeStamp,a=0)}),e.addEventListener("pointermove",l=>{l.pointerId===i&&(a=l.clientX-r,!("swiping"in e.dataset)&&Math.abs(a)>6&&(e.dataset.swiping="",e.setPointerCapture?.(l.pointerId)),"swiping"in e.dataset&&e.style.setProperty(n,`${a}px`))});const s=l=>{if(l.pointerId!==i||(i=null,!("swiping"in e.dataset)))return;delete e.dataset.swiping;const c=Math.abs(a)/Math.max(1,l.timeStamp-o);l.type==="pointerup"&&(Math.abs(a)>80||Math.abs(a)>24&&c>.5)?(e.style.setProperty(`--${E}-toast-out`,a>0?"110%":"-110%"),t()):e.style.setProperty(n,"0px")};e.addEventListener("pointerup",s),e.addEventListener("pointercancel",s)}function ke(e){Ye(sc,fg,Rt,gm);const t=_m(),n=m("li",{className:`${E}-ui-toast`});let r={...e},o=0,a=0,i=0;const s=()=>{clearTimeout(o),n.isConnected&&(n.dataset.state="closed",Bi(t),setTimeout(()=>n.remove(),Jr(n)==="off"?150:240))},l=u=>{clearTimeout(o),a=u,i=Date.now(),u>0&&(o=window.setTimeout(s,u))},c=()=>{const u=r.variant??"default";n.className=Xe(`${E}-ui-toast`,`${E}-ui-toast--${u}`,r.className),n.setAttribute("role",u==="destructive"?"alert":"status"),n.setAttribute("aria-live",u==="destructive"?"assertive":"polite");const d=xm[u],h=m("button",{type:"button",className:`${E}-ui-toast__close`,onClick:s},[lt("x")]);h.setAttribute("aria-label",Vt("dismiss")),n.replaceChildren(...[d?lt(d,Xe(`${E}-ui-toast__icon`,u==="loading"&&`${E}-ui-spin`)):null,m("div",{className:`${E}-ui-toast__text`},[m("div",{className:`${E}-ui-toast__title`,textContent:r.title}),r.description?m("div",{className:`${E}-ui-toast__description`,textContent:r.description}):null]),r.action?m("button",{type:"button",className:`${E}-ui-btn ${E}-ui-btn--outline ${E}-ui-btn--size-sm`,textContent:r.action.label,onClick:()=>{r.action.onClick(),s()}}):null,r.link?bm(r.link,s):null,h].filter(b=>!!b));const g=u==="loading"?0:u==="destructive"?6e3:4e3;l(r.duration??g)};return n.addEventListener("mouseenter",()=>{a&&(clearTimeout(o),a=Math.max(0,a-(Date.now()-i)))}),n.addEventListener("mouseleave",()=>a&&l(a)),ym(n,s),c(),t.prepend(n),Array.from(t.children).slice(mm).forEach(u=>u.remove()),Bi(t),{element:n,dismiss:s,update:u=>{r={...r,...u},c(),Bi(t)}}}const fn=".__P__-ui-progress.__P__-ui-progress--circle",wm=Re("progress-circle",277,String.raw`
${fn} { display: inline-block; flex: none; width: var(--__P__-ui-ring-size, 40px); height: var(--__P__-ui-ring-size, 40px); overflow: visible; border-radius: 0; background: none; vertical-align: middle; }
${fn} .__P__-ui-progress__ring { display: block; width: 100%; height: 100%; overflow: visible; rotate: -90deg; }
${fn} :is(.__P__-ui-progress__track, .__P__-ui-progress__arc, .__P__-ui-progress__wave) { fill: none; stroke-width: 4px; }
${fn} .__P__-ui-progress__track { stroke: color-mix(in srgb, var(--__P__-primary) 20%, transparent); }
${fn} .__P__-ui-progress__arc { stroke: var(--__P__-primary); stroke-linecap: round; stroke-dasharray: var(--__P__-ui-arc, 0 100); transition: stroke-dasharray ${O.slow} ${O.out}, opacity ${O.fast} ${O.out}; }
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
`),km=Re("progress-motion",275,He({".__P__-ui-progress__indicator":{transition:`transform ${O.slow} ${O.out}`}})),na=20,td=8/(2*Math.PI*na)*100;function Pm(){const e=Math.round(2*Math.PI*na/15),t=[];for(let n=0;n<=360;n+=2){const r=n*Math.PI/180,o=na+1.6*Math.sin(e*r);t.push(`${(24+o*Math.cos(r)).toFixed(2)} ${(24+o*Math.sin(r)).toFixed(2)}`)}return`M${t.join("L")}`}function Sm(){const e=t=>st("circle",{class:`${E}-ui-progress__${t}`,cx:24,cy:24,r:na,pathLength:100});return st("svg",{class:`${E}-ui-progress__ring`,viewBox:"0 0 48 48","aria-hidden":"true",focusable:"false"},[e("track"),st("path",{class:`${E}-ui-progress__wave`,d:Pm(),pathLength:100}),e("arc")])}function Cm(e={}){const t=e.shape==="circle";Ye(gg,Rt,km),t&&Ye(wm);const n=m("div",{className:Xe(`${E}-ui-progress`,t&&`${E}-ui-progress--circle`,e.className)},[t?Sm():m("div",{className:`${E}-ui-progress__indicator`})]);return n.setAttribute("role","progressbar"),n.setAttribute("aria-valuemin","0"),n.setAttribute("aria-valuemax",String(e.max??100)),e.ariaLabel&&n.setAttribute("aria-label",e.ariaLabel),t&&e.size&&n.style.setProperty(`--${E}-ui-ring-size`,`${e.size}px`),mr(n,e.value??null),n}function mr(e,t){const n=Number(e.getAttribute("aria-valuemax"))||100,r=e.firstElementChild,o=e.classList.contains(`${E}-ui-progress--circle`);if(t===null){e.removeAttribute("aria-valuenow"),e.dataset.state="indeterminate",delete e.dataset.edge,r&&!o&&(r.style.transform="");return}const a=Math.max(0,Math.min(n,t));e.setAttribute("aria-valuenow",String(a)),e.dataset.state=a>=n?"complete":"loading";const i=a/n;if(i<=.1?e.dataset.edge="start":i>=.95?e.dataset.edge="end":delete e.dataset.edge,o){const s=i*100,l=Math.max(0,100-s-2*td);e.style.setProperty(`--${E}-ui-arc`,`${s.toFixed(2)} 100`),e.style.setProperty(`--${E}-ui-rest`,`${l.toFixed(2)} 100`),e.style.setProperty(`--${E}-ui-rest-offset`,`${(-(s+td)).toFixed(2)}`)}else r&&(r.style.transform=`translateX(-${100-i*100}%)`)}function Em(e){return Ye(mg),m("div",{className:Xe(`${E}-ui-empty`,e.className)},[e.icon?m("div",{className:`${E}-ui-empty__icon`},[lt(e.icon)]):null,m("p",{className:`${E}-ui-empty__title`,textContent:e.title}),e.description?m("p",{className:`${E}-ui-empty__description`,textContent:e.description}):null,e.action?m("div",{className:`${E}-ui-empty__action`},[e.action]):null])}const Tm=Re("set-row",410,String.raw`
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
`),Lm=Re("swatches",420,String.raw`
.__P__-ui-sw { display: block; width: 100%; height: 100%; }
.__P__-ui-sw-dot { display: block; width: 18px; height: 18px; border-radius: 999px; box-shadow: 0 0 0 2px rgba(255,255,255,.18), 0 1px 3px rgba(0,0,0,.3); }
.__P__-ui-sw-dot--none { background: transparent; border: 1.5px dashed var(--__P__-muted-foreground); box-shadow: none; }
.__P__-ui-sw-text { font-size: 18px; line-height: 1; color: var(--__P__-muted-foreground); }
.__P__-ui-sw-corner { display: block; width: 26px; height: 26px; background: var(--__P__-primary); opacity: .85; }
.__P__-ui-sw-backdrop { display: grid; place-items: center; color: var(--__P__-t-text); }
.__P__-ui-sw-backdrop .__P__-ui-icon { width: 18px; height: 18px; opacity: .7; }
.__P__-ui-sw-font { font-size: 17px; line-height: 1; color: var(--__P__-foreground); }
`);function be(e){Ye(Tm);const t=m("div",{className:`${E}-ui-set__example`});t.setAttribute("aria-live","polite");const n=m("div",{className:Xe(`${E}-ui-set`,e.stacked&&`${E}-ui-set--stack`,e.className)},[m("div",{className:`${E}-ui-set__label`},[_t(e.label),e.badge?m("span",{className:`${E}-ui-set__badge`,textContent:_t(e.badge)}):null]),m("div",{className:`${E}-ui-set__control`},[e.control,e.unit?m("span",{className:`${E}-ui-set__unit`,textContent:_t(e.unit)}):null]),e.hint?m("div",{className:`${E}-ui-set__hint`,textContent:_t(e.hint)}):null,t]);return $m(n,e.example??null),n}function $m(e,t){const n=e.querySelector(`:scope > .${E}-ui-set__example`);if(!n)return;const r=_t(t);n.textContent=r,n.hidden=!r}function Am(e){Ye(Lm);const t=m("span",{className:`${E}-ui-sw`});return t.style.background=`linear-gradient(90deg, ${e.bg} 0 42%, ${e.surface} 42% 76%, ${e.accent} 76%)`,t}const ra={min:.05,max:20};function xr(e,t,n=!1){if(e.width<=0||e.height<=0||t.width<=0||t.height<=0)return 1;const r=Math.min(t.width/e.width,t.height/e.height);return n?r:Math.min(r,1)}function _r(e,t,n){return{zoom:n,x:(t.width-e.width*n)/2,y:(t.height-e.height*n)/2}}const nd=(e,t=ra)=>Math.min(t.max,Math.max(t.min,e));function Gn(e,t,n,r,o=ra){const a=nd(t,o),i=a/e.zoom;return{zoom:a,x:n-(n-e.x)*i,y:r-(r-e.y)*i}}function Mm(e,t,n,r,o=ra){const a=nd(e.view.zoom*(t/(e.distance||1)),o),i=Gn(e.view,a,e.midX,e.midY,{min:a,max:a});return{zoom:a,x:i.x+(n-e.midX),y:i.y+(r-e.midY)}}const Rn=(e,t)=>e<=t*1.01,Nm=(e,t,n)=>({x:(t-e.x)/e.zoom,y:(n-e.y)/e.zoom}),Im=(e,t,n)=>({x:e.x+t*e.zoom,y:e.y+n*e.zoom}),Yn=e=>1-(1-e)**3;function zm(e,t=1.1){const n=e-1;return 1+(t+1)*n**3+t*n**2}const Xn=(e,t,n)=>e+(t-e)*n;function oa(e,t,n){if(n===0)return{...e};if(n===1)return{...t};if(Math.abs(t.zoom-e.zoom)<=1e-9*Math.max(e.zoom,t.zoom)||e.zoom<=0||t.zoom<=0)return{zoom:Xn(e.zoom,t.zoom,n),x:Xn(e.x,t.x,n),y:Xn(e.y,t.y,n)};const r=e.zoom*(t.zoom/e.zoom)**n,o=(e.x-t.x)/(t.zoom-e.zoom),a=(e.y-t.y)/(t.zoom-e.zoom),i=e.x+o*e.zoom,s=e.y+a*e.zoom;return{zoom:r,x:i-o*r,y:s-a*r}}function Rm(e,t,n=80){const r=e.filter(s=>s.t>=t-n&&s.t<=t),o=r[0],a=r[r.length-1];if(!o||!a||a.t-o.t<1)return{x:0,y:0};const i=a.t-o.t;return{x:(a.x-o.x)/i,y:(a.y-o.y)/i}}function Hi(e,t,n){const r=t.width-e.width*n,o=t.height-e.height*n;return{minX:Math.min(0,r),maxX:Math.max(0,r),minY:Math.min(0,o),maxY:Math.max(0,o)}}function Dm(e,t,n,r,o,a=325){const i=Hi(r,o,e.zoom),s=Math.exp(-n/a),l=(g,b,f,x)=>{let v=g+b*a*(1-s),w=b*s;return b>0&&v>x?(v=Math.max(g,x),w=0):b<0&&v<f&&(v=Math.min(g,f),w=0),[v,w]},[c,u]=l(e.x,t.x,i.minX,i.maxX),[d,h]=l(e.y,t.y,i.minY,i.maxY);return{view:{zoom:e.zoom,x:c,y:d},velocity:{x:u,y:h}}}function Fi(e,t,n=.55){if(!e||t<=0)return 0;const r=e<0?-1:1,o=Math.abs(e);return r*(1-1/(o*n/t+1))*t}function br(e,t,n){const r=Hi(t,n,e.zoom);return{zoom:e.zoom,x:Math.min(r.maxX,Math.max(r.minX,e.x)),y:Math.min(r.maxY,Math.max(r.minY,e.y))}}function Om(e,t,n){const r=Hi(t,n,e.zoom),o=(a,i,s,l)=>a>s?s+Fi(a-s,l):a<i?i+Fi(a-i,l):a;return{zoom:e.zoom,x:o(e.x,r.minX,r.maxX,n.width),y:o(e.y,r.minY,r.maxY,n.height)}}function Bm(e,t,n){return e>n&&n>0?n*(e/n)**.35:e<t&&t>0?t*(e/t)**.5:e}function Hm(e,t=0,n=!1){if(!e)return 1;const r=t===1?e*40:t===2?e*800:e;return n?Math.exp(-Math.max(-50,Math.min(50,r))/100):Math.abs(r)>=50?r>0?.85:1.15:1.15**(-r/50)}const aa=e=>(Math.round(e)%4+4)%4,eo=(e,t)=>aa(t)%2?{width:e.height,height:e.width}:{width:e.width,height:e.height};function Fm(e,t,n,r){switch(aa(t)){case 1:return{x:e.height-r,y:n};case 2:return{x:e.width-n,y:e.height-r};case 3:return{x:r,y:e.width-n};default:return{x:n,y:r}}}function Um(e,t,n,r){switch(aa(t)){case 1:return{x:r,y:e.height-n};case 2:return{x:e.width-n,y:e.height-r};case 3:return{x:e.width-r,y:n};default:return{x:n,y:r}}}const ia=`opacity ${O.dur} ${O.out}, transform ${O.slow} ${O.spring}, background-color 0.15s, color 0.15s, border-color 0.15s`,to=e=>`translateY(calc(${e}px * ${O.k}))`,sa=e=>`translate(calc(${e}px * ${O.k}), -50%)`,qm=Re("zoom-canvas",460,He({".__P__-ui-zoom":{position:"relative",overflow:"hidden",touchAction:"none",userSelect:"none",WebkitUserSelect:"none",WebkitTouchCallout:"none",cursor:"grab"},".__P__-ui-zoom--grabbing":{cursor:"grabbing"},".__P__-ui-zoom__canvas":{position:"absolute",top:0,left:0,display:"block",transition:`opacity ${O.dur} linear`}})),jm=Re("lightbox",465,He({".__P__-ui-lightbox":{position:"fixed",inset:0,zIndex:Gr.overlay,color:"var(--__P__-foreground)",opacity:0,visibility:"hidden",transition:`opacity ${O.dur} ${O.out}, visibility ${O.dur}`,outline:"none"},".__P__-ui-lightbox__backdrop":{position:"absolute",inset:0,background:"var(--__P__-overlay)",transition:`opacity ${O.dur} ${O.out}`},".__P__-ui-lightbox--open":{opacity:1,visibility:"visible"},".__P__-ui-lightbox--hero":{opacity:1,visibility:"visible"},".__P__-ui-lightbox--hero .__P__-ui-lightbox__backdrop":{opacity:0},".__P__-ui-lightbox:not(.__P__-ui-lightbox--open)":{pointerEvents:"none"},".__P__-ui-lightbox [hidden]":{display:"none !important"},".__P__-ui-lightbox__stage":{position:"absolute",inset:0},".__P__-ui-lightbox--loading:not(.__P__-ui-lightbox--preview) .__P__-ui-zoom__canvas":{opacity:.5},".__P__-ui-lightbox--loading .__P__-ui-lightbox__stage::after":{content:'""',position:"absolute",top:"50%",left:"50%",width:"28px",height:"28px",margin:"-14px 0 0 -14px",borderRadius:"50%",border:"3px solid var(--__P__-secondary)",borderTopColor:"var(--__P__-foreground)",pointerEvents:"none",animation:`__P__-ui-lightbox-spin 0.8s linear infinite, __P__-ui-m-fade-in ${O.dur} ${O.out}`},"@keyframes __P__-ui-lightbox-spin":{to:{transform:"rotate(360deg)"}},".__P__-ui-lightbox--dragging .__P__-ui-lightbox__backdrop":{transition:"none"},".__P__-ui-lightbox__error":{position:"absolute",top:"50%",left:"50%",zIndex:1,display:"flex",flexDirection:"column",alignItems:"center",gap:"12px",boxSizing:"border-box",maxWidth:"min(320px, calc(100vw - 32px))",padding:"20px 24px",border:"1px solid var(--__P__-border)",borderRadius:"var(--__P__-radius)",background:"var(--__P__-popover)",color:"var(--__P__-popover-foreground)",boxShadow:"var(--__P__-shadow)",transform:"translate(-50%, -50%)",textAlign:"center",font:"500 14px/20px var(--__P__-font, inherit)",animation:`__P__-ui-m-pop-in ${O.dur} ${O.spring}`},".__P__-ui-lightbox__error > svg.__P__-ui-icon":{width:"40px",height:"40px",opacity:.6},".__P__-ui-lightbox__actions":{position:"absolute",top:"max(16px, env(safe-area-inset-top))",right:"max(16px, env(safe-area-inset-right))",zIndex:2,display:"flex",flexWrap:"wrap",justifyContent:"flex-end",gap:"8px",opacity:0,transform:to(-10),transition:ia},'.__P__-ui-lightbox__actions [data-state="on"]':{background:"var(--__P__-primary)",color:"var(--__P__-primary-foreground)"},".__P__-ui-lightbox__nav":{position:"absolute",top:"50%",zIndex:2,width:"44px",height:"72px",transform:"translateY(-50%)",opacity:0,transition:ia},".__P__-ui-lightbox__nav svg.__P__-ui-icon":{width:"24px",height:"24px"},".__P__-ui-lightbox__nav--prev":{left:"max(16px, env(safe-area-inset-left))",transform:sa(-12)},".__P__-ui-lightbox__nav--next":{right:"max(16px, env(safe-area-inset-right))",transform:sa(12)},".__P__-ui-lightbox__counter":{position:"absolute",top:"max(16px, env(safe-area-inset-top))",left:"max(16px, env(safe-area-inset-left))",zIndex:2,padding:"4px 10px",borderRadius:"999px",background:"var(--__P__-secondary)",color:"var(--__P__-secondary-foreground)",font:"500 12px/20px var(--__P__-font, inherit)",fontVariantNumeric:"tabular-nums",pointerEvents:"none",opacity:0,transform:to(-10),transition:ia},".__P__-ui-lightbox__bottom":{position:"absolute",left:0,right:0,bottom:0,zIndex:2,display:"flex",flexDirection:"column",alignItems:"center",gap:"10px",padding:"0 max(16px, env(safe-area-inset-right)) max(16px, env(safe-area-inset-bottom)) max(16px, env(safe-area-inset-left))",pointerEvents:"none",opacity:0,transform:to(10),transition:ia},".__P__-ui-lightbox__caption":{maxWidth:"min(720px, 100%)",maxHeight:"30vh",overflow:"auto",padding:"6px 12px",borderRadius:"var(--__P__-radius, 8px)",background:"var(--__P__-secondary)",color:"var(--__P__-secondary-foreground)",font:"400 13px/19px var(--__P__-font, inherit)",textAlign:"center",pointerEvents:"auto"},".__P__-ui-lightbox__thumbs":{display:"flex",gap:"6px",maxWidth:"100%",overflowX:"auto",padding:"4px",scrollbarWidth:"none",pointerEvents:"auto"},".__P__-ui-lightbox__thumb":{flex:"0 0 auto",width:"56px",height:"56px",padding:0,border:0,borderRadius:"6px",overflow:"hidden",background:"var(--__P__-secondary)",cursor:"pointer",opacity:.55,transition:`opacity ${O.fast} ${O.out}, transform ${O.dur} ${O.spring}, box-shadow ${O.fast}`},".__P__-ui-lightbox__thumb > img":{display:"block",width:"100%",height:"100%",objectFit:"cover"},".__P__-ui-lightbox__thumb:hover":{opacity:.85},".__P__-ui-lightbox__thumb:active":{transform:`scale(calc(1 - 0.08 * ${O.k}))`},".__P__-ui-lightbox__thumb:focus-visible":{outline:"2px solid var(--__P__-ring, currentColor)",outlineOffset:"2px"},'.__P__-ui-lightbox__thumb[aria-current="true"]':{opacity:1,boxShadow:"0 0 0 2px var(--__P__-foreground)",transform:`translateY(calc(-2px * ${O.k}))`},".__P__-ui-lightbox__progress":{position:"absolute",top:0,left:0,right:0,zIndex:2,height:"3px",background:"var(--__P__-primary)",transform:"scaleX(0)",transformOrigin:"left",pointerEvents:"none"},".__P__-ui-lightbox__progress--a":{animation:"__P__-ui-lightbox-fill-a var(--__P__-lightbox-slide, 4s) linear forwards"},".__P__-ui-lightbox__progress--b":{animation:"__P__-ui-lightbox-fill-b var(--__P__-lightbox-slide, 4s) linear forwards"},"@keyframes __P__-ui-lightbox-fill-a":{to:{transform:"scaleX(1)"}},"@keyframes __P__-ui-lightbox-fill-b":{to:{transform:"scaleX(1)"}},".__P__-ui-lightbox__status":{position:"absolute",width:"1px",height:"1px",overflow:"hidden",clipPath:"inset(50%)",whiteSpace:"nowrap"},".__P__-ui-lightbox--open .__P__-ui-lightbox__actions, .__P__-ui-lightbox--open .__P__-ui-lightbox__counter, .__P__-ui-lightbox--open .__P__-ui-lightbox__bottom":{opacity:1,transform:"none",transitionDelay:"0.06s"},".__P__-ui-lightbox--open .__P__-ui-lightbox__nav":{opacity:1,transform:"translateY(-50%)",transitionDelay:"0.06s"},[[":is(.__P__-ui-lightbox--idle, .__P__-ui-lightbox--dragging) .__P__-ui-lightbox__actions",":is(.__P__-ui-lightbox--idle, .__P__-ui-lightbox--dragging) .__P__-ui-lightbox__counter"].map(e=>`.__P__-ui-lightbox--open${e}`).join(", ")]:{opacity:0,transform:to(-10),pointerEvents:"none",transitionDelay:"0s"},".__P__-ui-lightbox--open:is(.__P__-ui-lightbox--idle, .__P__-ui-lightbox--dragging) .__P__-ui-lightbox__bottom":{opacity:0,transform:to(10),transitionDelay:"0s"},".__P__-ui-lightbox--open:is(.__P__-ui-lightbox--idle, .__P__-ui-lightbox--dragging) .__P__-ui-lightbox__bottom > *":{pointerEvents:"none"},".__P__-ui-lightbox--open:is(.__P__-ui-lightbox--idle, .__P__-ui-lightbox--dragging) .__P__-ui-lightbox__nav":{opacity:0,pointerEvents:"none",transitionDelay:"0s"},".__P__-ui-lightbox--open:is(.__P__-ui-lightbox--idle, .__P__-ui-lightbox--dragging) .__P__-ui-lightbox__nav--prev":{transform:sa(-12)},".__P__-ui-lightbox--open:is(.__P__-ui-lightbox--idle, .__P__-ui-lightbox--dragging) .__P__-ui-lightbox__nav--next":{transform:sa(12)},".__P__-ui-lightbox__counter--tick-a":{animation:`__P__-ui-lightbox-tick-a 0.28s ${O.spring}`},".__P__-ui-lightbox__counter--tick-b":{animation:`__P__-ui-lightbox-tick-b 0.28s ${O.spring}`},"@keyframes __P__-ui-lightbox-tick-a":{from:{opacity:.4,transform:`translateY(calc(4px * ${O.k})) scale(calc(1 - 0.1 * ${O.k}))`},to:{opacity:1,transform:"none"}},"@keyframes __P__-ui-lightbox-tick-b":{from:{opacity:.4,transform:`translateY(calc(4px * ${O.k})) scale(calc(1 - 0.1 * ${O.k}))`},to:{opacity:1,transform:"none"}},".__P__-ui-lightbox__layer":{position:"absolute",inset:0,zIndex:3,pointerEvents:"none"},".__P__-ui-lightbox__layer > *":{pointerEvents:"auto"},".__P__-ui-lightbox--static, .__P__-ui-lightbox--static :is(.__P__-ui-lightbox__backdrop, .__P__-ui-zoom__canvas, .__P__-ui-lightbox__actions, .__P__-ui-lightbox__nav, .__P__-ui-lightbox__counter, .__P__-ui-lightbox__bottom, .__P__-ui-lightbox__error, .__P__-ui-lightbox__thumb)":{transition:"none",animation:"none"},"@media (prefers-reduced-motion: reduce)":{".__P__-ui-lightbox, :is(.__P__-ui-lightbox__backdrop, .__P__-ui-zoom__canvas, .__P__-ui-lightbox__actions, .__P__-ui-lightbox__nav, .__P__-ui-lightbox__counter, .__P__-ui-lightbox__bottom, .__P__-ui-lightbox__error, .__P__-ui-lightbox__thumb)":{transition:"none",animation:"none"}}}));function vr(e,t,n){const r=performance.now();let o=!0,a=0;const i=()=>{if(!o)return;const s=e>0?Math.min(1,(performance.now()-r)/e):1;if(t(s),!!o){if(s>=1){o=!1,n?.();return}a=requestAnimationFrame(i)}};return a=requestAnimationFrame(i),{cancel(){o=!1,cancelAnimationFrame(a)}}}function Wm(e,t){let n=performance.now(),r=!0,o=0;const a=()=>{if(!r)return;const i=performance.now(),s=Math.min(64,Math.max(0,i-n));n=i;const l=e(s);if(r){if(!l){r=!1,t?.();return}o=requestAnimationFrame(a)}};return o=requestAnimationFrame(a),{cancel(){r=!1,cancelAnimationFrame(o)}}}const la=260,Km=120,Vm=280,Gm=300,Ym=220,Xm=300,Jm=340,Zm=200,Qm=280,ex=320,rd=24,tx=.1,Ui=5,od=6,ca=32,ad=300,qi=e=>{if("naturalWidth"in e)return{width:e.naturalWidth,height:e.naturalHeight};if("videoWidth"in e)return{width:e.videoWidth,height:e.videoHeight};const{width:t,height:n}=e;return typeof t=="number"&&typeof n=="number"?{width:t,height:n}:{width:t.baseVal.value,height:n.baseVal.value}},gn=e=>!("naturalWidth"in e)||e.complete&&e.naturalWidth>0,ji=(e,t)=>Math.abs(e.zoom-t.zoom)<1e-9&&Math.abs(e.x-t.x)<.01&&Math.abs(e.y-t.y)<.01,id=(e,t)=>{const n=Math.max(t.width/(e.width||1),t.height/(e.height||1));return{zoom:n,x:t.x+(t.width-e.width*n)/2,y:t.y+(t.height-e.height*n)/2}},sd=(e,t,n)=>({x:Xn(e.x,t.x,n),y:Xn(e.y,t.y,n),width:Xn(e.width,t.width,n),height:Xn(e.height,t.height,n)}),Wi=e=>Math.min(1,Math.max(0,e));function nx(e={}){Ye(qm);const t=e.limits??ra,n=e.ignore??`button, a, input, select, textarea, [contenteditable], [data-${E}-viewer-ignore]`,r=m("canvas",{className:`${E}-ui-zoom__canvas`}),o=m("div",{className:Xe(`${E}-ui-zoom`,e.className)},[r]),a=r.getContext("2d");let i=null,s=null,l=null,c=0,u={width:0,height:0},d={zoom:1,x:0,y:0},h=null,g=0,b,f="mouse",x=!1;const v=new Map;let w=0,k=0,_=-1/0;const S=Array.from({length:ca},()=>({x:0,y:0,t:-1/0}));let P=0,C=0,L=0,I=0,M=null,D=null,W=null,Y=null,de=1,X=null,Q=0,re=!1,G=null,T=null,B=null,oe;const y=()=>e.animate===!1?"off":Jr(o),q=()=>y()!=="off",z=(R,U=1.1)=>R>=1?1:y()==="subtle"?Yn(R):zm(R,U),Z=()=>l?eo(l,c):{width:0,height:0},F=()=>l?xr(Z(),u,e.upscale):1,se=()=>_r(Z(),u,F()),A=()=>({x:0,y:0,width:u.width,height:u.height}),N=()=>s&&gn(s)?s:i;function K(R,U,J){J===1?R.translate(U.height,0):J===2?R.translate(U.width,U.height):J===3&&R.translate(0,U.width),J&&R.rotate(J*Math.PI/2)}function ee(R,U,J,pe,me,$e){if(!a)return;if(a.save(),a.scale(r.width/(u.width||r.width||1),r.height/(u.height||r.height||1)),$e&&X&&(a.beginPath(),a.rect(X.x,X.y,X.width,X.height),a.clip()),a.globalAlpha=Wi(me),$e&&Q){const $=eo(U,J),j=pe.x+$.width*pe.zoom/2,ae=pe.y+$.height*pe.zoom/2;a.translate(j,ae),a.rotate(Q),a.translate(-j,-ae)}a.translate(pe.x,pe.y),a.scale(pe.zoom,pe.zoom),K(a,U,J),a.imageSmoothingQuality="high";const je=r.width/(u.width||r.width||1),Me=$e&&R===i&&B&&B.of===i&&pe.zoom*je<=B.scale*1.05?B.bitmap:R;a.drawImage(Me,0,0,U.width,U.height),$e&&e.afterDraw?.(a,pe),a.restore()}function ne(){const R=T;if(!R||!l||D==="transition"||re||!Rn(d.zoom,F()))return;const U=d.x-_r(Z(),u,d.zoom).x;if(Math.abs(U)<.5)return;const J=U<0?R.next:R.prev;if(!J||!gn(J))return;const pe=qi(J),me=_r(pe,u,xr(pe,u,e.upscale)),$e=U+(U<0?1:-1)*(u.width+rd);ee(J,pe,0,{...me,x:me.x+$e},1,!1)}function ue(){C&&(cancelAnimationFrame(C),C=0),a&&(a.setTransform(1,0,0,1,0,0),a.clearRect(0,0,r.width,r.height),Y&&gn(Y.source)&&Y.alpha>0&&ee(Y.source,Y.size,Y.turn,Y.view,Y.alpha,!1),ne(),!(!i||!l||!gn(i))&&ee(N(),l,c,d,de,!0))}function Ne(){e.onViewChange?.(d),L!==I&&(I=L,e.onDismissDrag?.(L))}function we(R){d=R,ue(),Ne()}function Oe(R){d=R,C||(C=requestAnimationFrame(()=>{C=0,ue(),Ne()}))}function Ie(){if(!M&&!Y&&de===1&&!X&&!Q)return;const R=D==="transition";M?.cancel(),M=null,D=null,W=null;const U=!!Y||de!==1||!!X||!!Q;Y=null,de=1,X=null,Q=0,R&&G?on():U&&ue()}function Ze(){M=null,D=null,W=null}function Je(R,U,J=z,pe="view"){if(Ie(),!q()||ji(d,R)){we(R);return}const me=d;D=pe,M=vr(U,$e=>we(oa(me,R,$e>=1?1:J($e))),Ze)}function xt(R){if(Ie(),!l)return;let U=R;const J=Math.hypot(U.x,U.y);J>Ui&&(U={x:U.x/J*Ui,y:U.y/J*Ui}),D="fling",M=Wm(pe=>{if(!l)return!1;const me=Dm(d,U,pe,Z(),u);return U=me.velocity,we(me.view),Math.hypot(U.x,U.y)>.01},Ze)}function it(R={}){if(!l)return;const U=se();R.animate===!1?(Ie(),we(U)):Je(U,la)}function le(){clearTimeout(oe),!(e.mipmap===!1||typeof createImageBitmap!="function")&&(oe=setTimeout(H,120))}function he(){B?.bitmap.close(),B=null}function H(){const R=i;if(x||!R||!l||!("naturalWidth"in R)||!gn(R)||!u.width)return;const U=window.devicePixelRatio||1,J=Math.max(xr(l,u),xr(eo(l,1),u))*U;if(J>.6){he();return}if(B&&B.of===R&&Math.abs(B.scale-J)/J<.25)return;const pe=Math.max(1,Math.round(l.width*J)),me=Math.max(1,Math.round(l.height*J));createImageBitmap(R,{resizeWidth:pe,resizeHeight:me,resizeQuality:"high"}).then($e=>{if(x||i!==R){$e.close();return}he(),B={bitmap:$e,of:R,scale:pe/(l?.width||pe)},!M&&!h&&ue()},()=>{})}function ie(){const R=o.clientWidth||u.width,U=o.clientHeight||u.height;if(!R||!U)return;const J=!!l&&Rn(d.zoom,F())&&d.zoom>=F()*.99,pe=window.devicePixelRatio||1,me=R!==u.width||U!==u.height;fe(),u={width:R,height:U},r.width=Math.round(R*pe),r.height=Math.round(U*pe),r.style.width=`${R}px`,r.style.height=`${U}px`,J&&D!=="exit"&&D!=="transition"&&!h?it({animate:!1}):ue(),me&&i&&le()}function fe(){const R=r.getBoundingClientRect();w=R.left,k=R.top}const ve=R=>(fe(),{x:R.left-w,y:R.top-k,width:R.width,height:R.height}),Pe=R=>{const U=R;return!!U&&U!==r&&!!U.closest?.(n)},Ce=(R,U)=>{const J=Z();return R>=d.x&&U>=d.y&&R<=d.x+J.width*d.zoom&&U<=d.y+J.height*d.zoom};function ze(R,U,J){const pe=S[P];pe.x=R,pe.y=U,pe.t=J,P=(P+1)%ca}function qe(R,U){for(const J of S)J.t=-1/0;ze(R,U,performance.now())}function Ee(){const R=[];for(let U=0;U<ca;U++){const J=S[(P+U)%ca];J.t>-1/0&&R.push(J)}return Rm(R,performance.now())}function Qe(){if(!l)return!1;const R=F();let U=d.zoom<=R*1.01?se():d;const J=Math.min(t.max,Math.max(Math.min(R,t.max),U.zoom));if(J!==U.zoom){const pe=u.width/2,me=u.height/2;U=Gn(U,J,pe,me,{min:J,max:J})}return U=br(U,Z(),u),ji(d,U)?!1:(Je(U,Vm,Yn),!0)}const Fe=R=>{if(!l||re)return;R.preventDefault();const U=performance.now();U-_>300&&fe(),_=U;const J=R.clientX-w,pe=R.clientY-k,me=R.ctrlKey;if(e.wheel==="pan"&&!me){Ie();const Me=R.deltaMode===1?40:R.deltaMode===2?u.height:1;Oe(br({zoom:d.zoom,x:d.x-R.deltaX*Me,y:d.y-R.deltaY*Me},Z(),u));return}const $e=Hm(R.deltaY,R.deltaMode,me);if($e===1)return;if(!me&&($e===.85||$e===1.15)&&q()){const Me=D==="wheel"&&W?W:d,$=br(Gn(Me,Me.zoom*$e,J,pe,t),Z(),u);Je($,Km,Yn,"wheel"),D==="wheel"&&(W=$);return}Ie(),Oe(br(Gn(d,d.zoom*$e,J,pe,t),Z(),u))},Ge=R=>{if(f=R.pointerType,!l||re||R.pointerType==="mouse"&&R.button!==0||Pe(R.target))return;R.preventDefault(),Ie();try{o.setPointerCapture(R.pointerId)}catch{}v.size||fe();const U={x:R.clientX-w,y:R.clientY-k};if(v.set(R.pointerId,U),v.size===1){const J=Rn(d.zoom,F());h={startX:U.x,startY:U.y,startView:d,startTime:Date.now(),moved:!1,pinched:!1,pinch:null,mode:J?"swipe":"pan",fromFit:J},qe(U.x,U.y),o.classList.add(`${E}-ui-zoom--grabbing`)}else if(v.size===2&&h){const[J,pe]=[...v.values()];h.pinch={view:d,distance:Math.hypot(J.x-pe.x,J.y-pe.y)||1,midX:(J.x+pe.x)/2,midY:(J.y+pe.y)/2},h.moved=!0,h.pinched=!0,h.mode="pan",L=0}},V=R=>{const U=v.get(R.pointerId),J=h;if(!U||!J)return;if(R.preventDefault(),U.x=R.clientX-w,U.y=R.clientY-k,J.pinch&&v.size>=2){let je=null,Me=null;for(const Le of v.values())je?Me||(Me=Le):je=Le;if(!je||!Me)return;const $=Math.hypot(je.x-Me.x,je.y-Me.y)||1,j=J.pinch.view.zoom*($/J.pinch.distance),ae=F(),Te=Bm(j,Math.min(ae,t.max),t.max);Oe(Mm(J.pinch,$,(je.x+Me.x)/2,(je.y+Me.y)/2,{min:Te,max:Te}));return}ze(U.x,U.y,performance.now());const pe=U.x-J.startX,me=U.y-J.startY;if(!J.moved){if(Math.abs(pe)<=od&&Math.abs(me)<=od)return;J.moved=!0,clearTimeout(b),J.mode==="swipe"&&e.onDismiss&&Math.abs(me)>Math.abs(pe)&&(J.mode="dismiss")}const $e=J.startView;if(J.mode==="pan")Oe(Om({zoom:$e.zoom,x:$e.x+pe,y:$e.y+me},Z(),u));else if(J.mode==="swipe"){const je=pe<0?T?.hasNext:T?.hasPrev,Me=!!e.onSwipe&&je!==!1;Oe({zoom:$e.zoom,x:$e.x+(Me?pe:Fi(pe,u.width||1)),y:$e.y})}else L=Wi(Math.abs(me)/((u.height||1)/2)),Oe({zoom:$e.zoom,x:$e.x,y:$e.y+me})},te=R=>{const U=v.get(R.pointerId);if(!U)return;v.delete(R.pointerId);const J=h;if(!J)return;if(v.size===1&&J.pinch){const[Le]=[...v.values()];h={...J,pinch:null,startX:Le.x,startY:Le.y,startView:d,mode:"pan"},qe(Le.x,Le.y);return}if(v.size>0)return;h=null,o.classList.remove(`${E}-ui-zoom--grabbing`),C&&(ue(),Ne());const pe=R.type==="pointerup",me=F();if(J.pinched){if(pe&&J.fromFit&&d.zoom<me*.7&&e.onDismiss?.())return;Qe();return}if(!J.moved){pe&&_e(U.x,U.y,R.pointerType),!M&&Math.abs(d.zoom-me)<=me*.01&&!ji(d,se())&&it();return}const $e=pe?Ee():{x:0,y:0};if(J.mode==="pan"){if(Qe())return;pe&&q()&&Math.hypot($e.x,$e.y)>tx&&xt($e);return}if(J.mode==="dismiss"){const Le=U.y-J.startY,Ue=Math.abs(Le)>(u.height||0)*.15||Math.abs(Le)>120,ht=Math.abs($e.y)>.5&&Math.sign($e.y)===Math.sign(Le)&&Math.abs(Le)>20;if(pe&&(Ue||ht)&&e.onDismiss?.())return;L=0,Ne(),it();return}const je=U.x-J.startX,Me=Math.abs(je)>60&&Date.now()-J.startTime<600,$=Math.abs(je)>(u.width||0)*.3,j=Math.abs($e.x)>.35&&Math.abs(je)>20,ae=Math.abs($e.x)>.2&&Math.sign($e.x)!==Math.sign(je);pe&&(Me||$||j)&&!ae&&e.onSwipe?.(je<0?1:-1)||it()};function _e(R,U,J){const pe=Ce(R,U);if(J==="mouse"){e.onTap?.(R,U,pe,J);return}const me=Date.now();if(clearTimeout(b),me-g<ad){g=0,ye(R,U);return}g=me,e.onTap&&(b=setTimeout(()=>{g=0,e.onTap?.(R,U,pe,J)},ad))}function ye(R,U){const J=F();d.zoom>J*1.05?it():Je(br(Gn(d,J*(e.doubleTapZoom??2.5),R,U,t),Z(),u),la)}const xe=R=>{!l||re||f!=="mouse"||Pe(R.target)||(fe(),ye(R.clientX-w,R.clientY-k))};function Be(R){Ze(),Y=null,de=1,X=null,Q=0,R(),G&&on()}function dt(R,U,J){if(l){if(J.type==="slide"&&R){const pe=J.direction,me=u.width+rd,$e=xr(eo(R.size,R.turn),u,e.upscale),je=Rn(R.view.zoom,$e)?R.view.x-_r(eo(R.size,R.turn),u,R.view.zoom).x:0,Me=-pe*me-je,$=je+pe*me,j=Gm*Math.min(1,Math.max(.45,Math.abs(Me)/me)),ae=R.view;Y=R,we({...U,x:U.x+$}),D="transition",M=vr(j,Te=>{const Le=Me*z(Te,.7);Y&&(Y.view={...ae,x:ae.x+Le}),we({...U,x:U.x+$+Le})},()=>Be(()=>we(U)));return}if(J.type==="appear"){const pe=J.from?ve(J.from):null,me=!!pe&&pe.width>0&&pe.height>0,$e=y()==="subtle"?.97:.92,je=me?id(Z(),pe):_r(Z(),u,U.zoom*$e),Me=A();de=me?1:0,X=me?pe:null,we(je),D="transition",M=vr(me?Jm:Xm,$=>{const j=z($,me?.6:1.1);me||(de=Yn($)),X&&pe&&(X=sd(pe,Me,Wi(j))),we(oa(je,U,j))},()=>Be(()=>we(U)));return}Y=R,de=0,we(U),D="transition",M=vr(Ym,pe=>{const me=Yn(pe);de=me,Y&&(Y.alpha=1-me),ue()},()=>Be(ue))}}function on(){const R=G;if(G=null,!R||!l||!i)return;const U=Z(),J=Rn(d.zoom,F())&&d.zoom>=F()*.99,pe=gn(i)?{source:i,size:l,turn:c,view:{...d},alpha:1}:null;i=R.source,l=R.size,he(),le();const me=Z();if(!(Math.abs(U.width/(U.height||1)-me.width/(me.height||1))<=.02*(me.width/(me.height||1)))){pe&&q()&&!h?dt(pe,se(),{type:"fade"}):we(se());return}const je=U.width/(me.width||1),Me=$=>({zoom:$.zoom*je,x:$.x,y:$.y});if(d=Me(d),h){h.startView=Me(h.startView),h.pinch&&(h.pinch={...h.pinch,view:Me(h.pinch.view)}),ue();return}J?Je(se(),la,Yn):ue()}o.addEventListener("wheel",Fe,{passive:!1}),o.addEventListener("pointerdown",Ge),o.addEventListener("pointermove",V),o.addEventListener("pointerup",te),o.addEventListener("pointercancel",te),o.addEventListener("lostpointercapture",te),o.addEventListener("dblclick",xe);let pn=null;return typeof ResizeObserver=="function"?(pn=new ResizeObserver(()=>ie()),pn.observe(o)):window.addEventListener("resize",ie),{element:o,canvas:r,setSource(R,U={}){if(U.upgrade&&R&&i&&l&&!U.keepView){if(G={source:R,size:U.size??qi(R)},D==="transition"||D==="exit")return;M&&(M.cancel(),Ze()),on();return}G=null;const J=N(),pe=J&&l&&gn(J)?{source:J,size:l,turn:c,view:{...d},alpha:1}:null;if(Ie(),i=R,s=null,he(),l=R?U.size??qi(R):null,U.keepView||(c=0),L=0,u.width||ie(),R&&le(),!R||!l||U.keepView){ue();return}const me=se();U.transition&&q()&&gn(R)&&!re?dt(pe,me,U.transition):we(me)},setDisplay(R){s=R,ue()},setNeighbours(R){T=R,!M&&l&&Rn(d.zoom,F())&&Math.abs(d.x-_r(Z(),u,d.zoom).x)>=.5&&ue()},contentSize:()=>l?{...l}:null,getView:()=>({...d}),setView:R=>{Ie(),we({...R})},fitZoom:F,fit:it,zoomTo(R,U=u.width/2,J=u.height/2,pe={}){const me=Gn(d,R,U,J,t);pe.animate===!1?(Ie(),we(me)):Je(me,la)},rotate(R,U={}){const J=Math.round(R);if(!l||re||!J)return;Ie();const pe=Rn(d.zoom,F()),me=Z(),$e=d.x+me.width*d.zoom/2,je=d.y+me.height*d.zoom/2;c=aa(c+J);const Me=Z(),$={zoom:d.zoom,x:$e-Me.width*d.zoom/2,y:je-Me.height*d.zoom/2},j=pe?se():br($,Me,u);if(U.animate===!1||!q()){we(j);return}const ae=-J*(Math.PI/2);Q=ae,we($),D="view",M=vr(ex,Te=>{const Le=z(Te,.8);Q=ae*(1-Le),we(oa($,j,Le))},()=>{Ze(),Q=0,we(j)})},turn:()=>c,atFit:()=>Rn(d.zoom,F()),animating:()=>!!M,stopAnimation:Ie,animateOut(R){if(Ie(),re=!0,v.clear(),h=null,clearTimeout(b),C&&ue(),!q()||!i||!l||!gn(i))return 0;const U=R?ve(R):null,J=!!U&&U.width>0&&U.height>0&&c===0,pe=d,me=y()==="subtle"?.97:.92,$e=J?id(Z(),U):Gn(d,d.zoom*me,u.width/2,u.height/2,{min:0,max:1/0}),je=A(),Me=J?Qm:Zm;return D="exit",M=vr(Me,$=>{const j=Yn($);J?X=sd(je,U,j):de=1-j,we(oa(pe,$e,j))},Ze),Me},toContent:(R,U)=>{const J=Nm(d,R,U);return l?Um(l,c,J.x,J.y):J},toView:(R,U)=>{const J=l?Fm(l,c,R,U):{x:R,y:U};return Im(d,J.x,J.y)},resize:ie,redraw:ue,destroy(){x=!0,M?.cancel(),M=null,D=null,C&&cancelAnimationFrame(C),C=0,clearTimeout(b),clearTimeout(oe),he(),G=null,T=null,pn?.disconnect(),window.removeEventListener("resize",ie),o.removeEventListener("wheel",Fe),o.removeEventListener("pointerdown",Ge),o.removeEventListener("pointermove",V),o.removeEventListener("pointerup",te),o.removeEventListener("pointercancel",te),o.removeEventListener("lostpointercapture",te),o.removeEventListener("dblclick",xe),v.clear()}}}const nt=e=>["path",{d:e}],rx={"zoom-in":[["circle",{cx:11,cy:11,r:8}],nt("m21 21-4.3-4.3"),nt("M11 8v6"),nt("M8 11h6")],"zoom-out":[["circle",{cx:11,cy:11,r:8}],nt("m21 21-4.3-4.3"),nt("M8 11h6")],"rotate-cw":[nt("M21 12a9 9 0 1 1-9-9c2.52 0 4.93 1 6.74 2.74L21 8"),nt("M21 3v5h-5")],"rotate-ccw":[nt("M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8"),nt("M3 3v5h5")],maximize:[nt("M8 3H5a2 2 0 0 0-2 2v3"),nt("M21 8V5a2 2 0 0 0-2-2h-3"),nt("M3 16v3a2 2 0 0 0 2 2h3"),nt("M16 21h3a2 2 0 0 0 2-2v-3")],minimize:[nt("M8 3v3a2 2 0 0 1-2 2H3"),nt("M21 8h-3a2 2 0 0 1-2-2V3"),nt("M3 16h3a2 2 0 0 1 2 2v3"),nt("M16 21v-3a2 2 0 0 1 2-2h3")],play:[["polygon",{points:"6 3 20 12 6 21 6 3",fill:"currentColor"}]],pause:[["rect",{x:14,y:4,width:4,height:16,rx:1,fill:"currentColor"}],["rect",{x:6,y:4,width:4,height:16,rx:1,fill:"currentColor"}]],"image-off":[nt("M2 2l20 20"),nt("M10.41 10.41a2 2 0 1 1-2.83-2.83"),nt("M13.5 13.5 6 21"),nt("M18 12l3 3"),nt("M3.59 3.59A1.99 1.99 0 0 0 3 5v14a2 2 0 0 0 2 2h14c.55 0 1.052-.22 1.41-.59"),nt("M21 15V5a2 2 0 0 0-2-2H9")]};function da(e,t){const n=[`${E}-ui-icon`,t].filter(Boolean).join(" "),r=dr().icons?.(e,n);if(r){for(const a of n.split(" "))r.classList.add(a);return r}const o=st("svg",{class:n,xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor","stroke-width":2,"stroke-linecap":"round","stroke-linejoin":"round","aria-hidden":"true"});for(const[a,i]of rx[e]??[])o.appendChild(st(a,i));return o}function ct(e,t){e.dataset.state=t?"on":"off",e.setAttribute("aria-pressed",String(t))}function ox(e){const t=e.composedPath()[0];return ur(t)?t.closest('textarea, select, [contenteditable=""], [contenteditable="true"]')?!0:t.tagName==="INPUT"&&t.type!=="button"&&t.type!=="checkbox":!1}const ax={zoomIn:"Zoom in",zoomOut:"Zoom out",rotate:"Rotate",fullscreen:"Fullscreen",slideshow:"Slideshow",retry:"Try again",thumbnails:"Thumbnails",position:(e,t)=>`${e} / ${t}`},ix=400,sx=150,lx=2500,cx=200,yr=1.5,ld=e=>{e.stopPropagation(),e.stopImmediatePropagation()},Ki=e=>!!e&&e.complete&&e.naturalWidth>0;function wr(e,t=!1){e&&(e.onload=e.onerror=null,t||e.removeAttribute("src"))}function cd(e){let t=e.items,n=0,r=null,o=null,a=null,i=null,s=null,l=null,c=null,u=null,d=null,h=null,g=null,b=null,f=[],x=null,v=null,w=!1,k=!1,_=[];const S=new Map;let P=null,C=!1,L=null,I=null,M=null,D=0,W=0,Y=!1,de=!1,X,Q,re,G=null,T=-1/0,B=!1,oe=!1,y=!1,q=!1,z=!1,Z=!1,F=!1;const se=()=>({...ax,failed:Vt("imageFailed"),...e.labels}),A=$=>_t(se()[$]),N=new Set(e.controls??[]),K=()=>e.animate!==!1&&e.view?.animate!==!1&&Jr(r)!=="off",ee=()=>e.autoHide??(e.animate!==!1&&e.view?.animate!==!1),ne=()=>Math.max(0,Math.floor(e.preload??1)),ue=$=>{const j=t.length;return j?e.loop===!1?Math.min(j-1,Math.max(0,$)):($%j+j)%j:0},Ne=$=>t.length>1&&(e.loop!==!1||n+$>=0&&n+$<t.length),we=($,j)=>{const ae=Math.abs($-j);return e.loop===!1?ae:Math.min(ae,t.length-ae)};function Oe(){const $=t[n];return!M||!$?null:(typeof M=="function"?M(n,$):n===D?M:null)??null}function Ie(){let $=Oe();if(!$)return null;if(typeof $.getBoundingClientRect=="function"){if(!$.isConnected)return null;$=$.getBoundingClientRect()}const j=$;return j.width>0&&j.height>0&&j.left+j.width>0&&j.top+j.height>0&&j.left<window.innerWidth&&j.top<window.innerHeight?{left:j.left,top:j.top,width:j.width,height:j.height}:null}function Ze($){const j=S.get($);if(j)return j;const ae=t[$],Te=new Image,Le={index:$,img:Te,state:"loading",usedFallback:!1,thumb:null};return S.set($,Le),Te.decoding="async",Te.onload=()=>{if(S.get($)!==Le)return;const Ue=()=>{S.get($)!==Le||Le.state!=="loading"||(Le.state="ready",k&&$===n?Pe(Le):H())};typeof Te.decode=="function"?Te.decode().then(Ue,Ue):Ue()},Te.onerror=()=>{if(S.get($)===Le){if(ae.fallback&&!Le.usedFallback&&Te.src!==ae.fallback){Le.usedFallback=!0,Te.src=ae.fallback;return}Le.state="error",k&&$===n&&Ce(Le)}},Te.src=ae.src,Le}function Je($){const j=t[$];if(!M||!j)return null;const ae=typeof M=="function"?M($,j):$===D?M:null;if(!ur(ae))return null;const Te=Ql(ae,"img")?ae:ae.querySelector("img");return Ki(Te)?Te:null}function xt($){const j=Je($.index);if(j)return j;const ae=t[$.index]?.thumb;if(!ae)return null;if(!$.thumb){const Te=new Image;Te.decoding="async",$.thumb=Te,Te.onload=()=>{S.get($.index)===$&&(k&&$.index===n&&$.state==="loading"&&!P?ve($,Te):H())},Te.onerror=()=>{},Te.src=ae}return Ki($.thumb)?$.thumb:null}function it($=L){for(let j=1;j<=ne();j++)for(const ae of[1,-1])Ne(ae*j)&&xt(Ze(ue(n+ae*j)));for(const[j,ae]of S)we(j,n)>ne()+1&&ae!==$&&(wr(ae.img),wr(ae.thumb),S.delete(j))}function le(){for(const $ of S.values()){const j=$===P||$===L;wr($.img,j&&!C),wr($.thumb,j)}S.clear(),P=null,L=null}function he($){if(!Ne($))return null;const j=S.get(ue(n+$));return j?j.state==="ready"?j.img:Ki(j.thumb)?j.thumb:null:null}function H(){!k||!x||x.setNeighbours({prev:he(-1),next:he(1),hasPrev:Ne(-1),hasNext:Ne(1)})}function ie(){const $=I;if(I=null,Y)return Y=!1,{type:"appear",from:performance.now()-W<ix?Ie():null};if($===1||$===-1)return{type:"slide",direction:$};if($===0)return{type:"fade"}}function fe(){clearTimeout(X),r?.classList.remove(`${E}-ui-lightbox--loading`)}function ve($,j){if(!x||!r)return;const ae=t[$.index];let Te={width:j.naturalWidth,height:j.naturalHeight};if(ae?.width&&ae.height)Te={width:ae.width,height:ae.height};else{const Ue=window.devicePixelRatio||1,Kn=!!x.canvas.style.width?Math.max(1,xr(Te,{width:x.canvas.width/Ue,height:x.canvas.height/Ue},!0)):1;Te={width:Te.width*Kn,height:Te.height*Kn}}P=$,C=!0,r.classList.add(`${E}-ui-lightbox--preview`);const Le=ie();x.setSource(j,Le?{size:Te,transition:Le}:{size:Te})}function Pe($){if(!x||!r)return;const j=t[$.index];if(w=!0,fe(),r.classList.remove(`${E}-ui-lightbox--preview`),P===$&&C)x.setSource($.img,{upgrade:!0});else{const ae=ie();x.setSource($.img,ae?{transition:ae}:{})}P=$,C=!1,e.onLoad?.($.img,j,Me),it(),H(),xe()}function Ce($){if(!x||!r||!u)return;const j=t[$.index];fe(),w=!1,P=null,C=!1,I=null,Y=!1,x.setSource(null),r.classList.remove(`${E}-ui-lightbox--preview`),r.classList.add(`${E}-ui-lightbox--error`),u.hidden=!1;const ae=u.firstElementChild?.nextElementSibling;ae&&(ae.textContent=A("failed")),e.onError?.(j,Me),it(),H(),z&&xe()}function ze(){if(!s)return;const $=`${n+1} / ${t.length}`;s.textContent&&s.textContent!==$&&K()&&(y=!y,s.classList.remove(`${E}-ui-lightbox__counter--tick-a`,`${E}-ui-lightbox__counter--tick-b`),s.classList.add(`${E}-ui-lightbox__counter--tick-${y?"a":"b"}`)),s.textContent=$}function qe($){const j=se().position(n+1,t.length),ae=$.alt??($.caption?_t($.caption):"");if(x?.canvas.setAttribute("aria-label",ae?`${ae} (${j})`:j),c&&(c.textContent=ae?`${j}: ${ae}`:j),l){const Te=e.caption?e.caption($,Me):$.caption?_t($.caption):null;l.replaceChildren(...Te==null||Te===!1?[]:[Te]),l.hidden=!l.firstChild}if(d){for(const Le of d.children)Le.removeAttribute("aria-current");const Te=d.children[n];if(Te){Te.setAttribute("aria-current","true");const Le=d;requestAnimationFrame(()=>{!k||Le!==d||typeof Le.scrollTo!="function"||Le.scrollTo({left:Te.offsetLeft-(Le.clientWidth-Te.offsetWidth)/2,behavior:K()?"smooth":"auto"})})}}}function Ee($=null){const j=t[n];if(!j||!r||!x)return;ze();for(const Ue of f)Ue.hidden=t.length<2;s&&(s.hidden=t.length<2),r.classList.remove(`${E}-ui-lightbox--error`),u&&(u.hidden=!0),clearTimeout(re),e.onChange?.(n,j,Me),qe(j),I=$;const ae=Ze(n);v=ae.img,w=!1,P&&P!==ae&&(L=P),P=null,C=!1;const Te=de;if(de=!1,fe(),ae.state==="ready"){Pe(ae);return}if(ae.state==="error"){Ce(ae);return}const Le=xt(ae);Le&&ve(ae,Le),K()?X=setTimeout(()=>{ae.img!==v||w||!k||(r?.classList.add(`${E}-ui-lightbox--loading`),Te&&!P&&x?.fit())},sx):r.classList.add(`${E}-ui-lightbox--loading`),H()}function Qe($,j){if(!k||!t.length)return;const ae=ue($);if(ae===n&&v)return;const Te=n;n=ae,Ee(j??(ae>Te?1:-1))}const Fe=$=>Ne($)?(Qe(n+$,$),!0):!1;function Ge($){!r||B===$||(B=$,r.classList.toggle(`${E}-ui-lightbox--idle`,$))}function V($){if(!r)return;if($&&$.type!=="keydown"){if($.pointerType==="touch")return;G=$.target}const j=performance.now();!B&&j-T<cx||(T=j,oe=!1,Ge(!1),clearTimeout(Q),ee()&&k&&(Q=setTimeout(te,lx)))}function te(){if(!k||!r||!x||x.atFit())return;const $=xi();if($&&$!==r&&!x.element.contains($))return;const j=G;j&&(a?.contains(j)||i?.contains(j)||s?.contains(j)||d?.contains(j)||f.some(ae=>ae.contains(j)))||Ge(!0)}function _e($,j){if(k){if(j==="mouse"){!$&&e.closeOnBackdrop!==!1&&!F&&Me.close();return}oe=!B,Ge(!B)}}function ye($){!r||!o||(r.classList.toggle(`${E}-ui-lightbox--dragging`,$>0),$>0?o.style.setProperty("opacity",String(1-$*.85)):o.style.removeProperty("opacity"))}function xe(){if(clearTimeout(re),!z||!k)return;const $=Math.max(500,e.slideshowInterval??4e3);h&&(h.style.setProperty(`--${E}-lightbox-slide`,`${$}ms`),q=!q,h.classList.remove(`${E}-ui-lightbox__progress--a`,`${E}-ui-lightbox__progress--b`),h.classList.add(`${E}-ui-lightbox__progress--${q?"a":"b"}`)),re=setTimeout(()=>{Fe(1)||Be(!1)},$)}function Be($){const j=$&&t.length>1&&k;j!==z&&(z=j,r?.classList.toggle(`${E}-ui-lightbox--playing`,j),g&&(ct(g,j),g.querySelector("svg")?.replaceWith(da(j?"pause":"play"))),j?(w||r?.classList.contains(`${E}-ui-lightbox--error`))&&xe():(clearTimeout(re),h?.classList.remove(`${E}-ui-lightbox__progress--a`,`${E}-ui-lightbox__progress--b`)))}const dt=()=>document.fullscreenElement??null,on=()=>typeof document.documentElement.requestFullscreen=="function"&&document.fullscreenEnabled!==!1;function pn(){if(!b)return;const $=!!dt();b.dataset.state!==($?"on":"off")&&(ct(b,$),b.querySelector("svg")?.replaceWith(da($?"minimize":"maximize")))}function R(){if(!(!k||!on())){if(dt()){Z=!1,document.exitFullscreen?.().catch(()=>{});return}document.documentElement.requestFullscreen().then(()=>{Z=!0},()=>{})}}function U($){if(!x||!x.contentSize())return;const j=x.fitZoom(),ae=x.getView().zoom*$;$<1&&ae<=j*1.01?x.fit():x.zoomTo(ae)}function J($){if(!k||$.key==="Escape")return;if(V($),i&&$.composedPath().includes(i)||ox($)||e.ownsKey?.($)){ld($);return}const j=$.key;let ae=!0;j==="ArrowLeft"||j==="ArrowRight"?Fe(j==="ArrowLeft"?-1:1):$.ctrlKey||$.metaKey||$.altKey?ae=!1:j==="Home"||j==="End"?Qe(j==="Home"?0:t.length-1):j==="+"||j==="="?U(yr):j==="-"||j==="_"?U(1/yr):j==="0"?x?.fit():j==="1"?x?.zoomTo(1):(j==="r"||j==="R")&&N.has("rotate")?x?.rotate($.shiftKey?-1:1):(j==="f"||j==="F")&&N.has("fullscreen")?R():(j==="p"||j==="P")&&N.has("slideshow")?Be(!z):ae=!1,ae&&($.preventDefault(),ld($))}function pe($,j,ae,Te,Le=""){return vt(ce({icon:da($),variant:"secondary",size:"icon",ariaLabel:j,className:Xe(`${E}-ui-lightbox__control`,Le),onClick:Te}),{text:ae,side:"bottom"})}function me(){const $=[];return N.has("zoom")&&($.push(pe("zoom-out",A("zoomOut"),`${A("zoomOut")} (−)`,()=>U(1/yr))),$.push(pe("zoom-in",A("zoomIn"),`${A("zoomIn")} (+)`,()=>U(yr)))),N.has("rotate")&&$.push(pe("rotate-cw",A("rotate"),`${A("rotate")} (R)`,()=>x?.rotate(1))),N.has("slideshow")&&(g=pe("play",A("slideshow"),`${A("slideshow")} (P)`,()=>Be(!z)),ct(g,!1),$.push(g)),N.has("fullscreen")&&on()&&(b=pe("maximize",A("fullscreen"),`${A("fullscreen")} (F)`,R),ct(b,!1),$.push(b)),$}function $e(){d&&d.replaceChildren(...t.map(($,j)=>{const ae=m("button",{type:"button",className:`${E}-ui-lightbox__thumb`},[$.thumb?m("img",{src:$.thumb,alt:"",loading:"lazy",decoding:"async",draggable:!1}):null]);return ae.setAttribute("aria-label",se().position(j+1,t.length)),ae.addEventListener("click",()=>Qe(j)),ae}))}function je(){Ye(Rt,jm);const $=e.closeOnSwipe!==!1;x=nx({...e.view,animate:e.animate!==!1&&e.view?.animate!==!1,onSwipe:Ue=>{const ht=Fe(Ue);return ht&&(de=!0),ht},...$?{onDismiss:()=>(Me.close(),!0),onDismissDrag:ye}:{},onTap:(Ue,ht,Kn,Cf)=>{e.view?.onTap?.(Ue,ht,Kn,Cf),_e(Kn,Cf)},onViewChange:Ue=>{B&&!oe&&x?.atFit()&&Ge(!1),e.view?.onViewChange?.(Ue)}}),x.element.classList.add(`${E}-ui-lightbox__stage`),x.canvas.setAttribute("role","img");const j=Ue=>{const ht=Vt(Ue<0?"previous":"next"),Kn=Ue<0?e.hints?.previous:e.hints?.next;return vt(ce({icon:Ue<0?"chevron-left":"chevron-right",variant:"secondary",size:"icon",ariaLabel:ht,className:`${E}-ui-lightbox__nav ${E}-ui-lightbox__nav--${Ue<0?"prev":"next"}`,onClick:()=>Fe(Ue)}),{text:Kn?_t(Kn):`${ht} (${Ue<0?"←":"→"})`,side:Ue<0?"right":"left"})},ae=vt(ce({icon:"x",variant:"secondary",size:"icon",ariaLabel:Vt("close"),className:`${E}-ui-lightbox__close`,onClick:()=>Me.close()}),{text:e.hints?.close?_t(e.hints.close):`${Vt("close")} (Esc)`,side:"bottom"});o=m("div",{className:`${E}-ui-lightbox__backdrop`}),a=m("div",{className:`${E}-ui-lightbox__actions`}),i=m("div",{className:`${E}-ui-lightbox__layer`}),s=e.counter?m("div",{className:`${E}-ui-lightbox__counter`}):null,s?.setAttribute("aria-hidden","true"),c=m("div",{className:`${E}-ui-lightbox__status`}),c.setAttribute("aria-live","polite"),l=m("div",{className:`${E}-ui-lightbox__caption`,hidden:!0}),h=N.has("slideshow")?m("div",{className:`${E}-ui-lightbox__progress`}):null,u=m("div",{className:`${E}-ui-lightbox__error`,hidden:!0},[da("image-off"),m("div",{textContent:A("failed")}),ce({label:A("retry"),variant:"secondary",size:"sm",className:`${E}-ui-lightbox__retry`,onClick:()=>Me.retry()})]),u.setAttribute("role","alert"),d=e.thumbnails&&t.some(Ue=>Ue.thumb)?m("div",{className:`${E}-ui-lightbox__thumbs`}):null,d?.setAttribute("aria-label",A("thumbnails")),$e(),f=[j(-1),j(1)];const Te=m("div",{className:`${E}-ui-lightbox__bottom`},[l,d]);r=m("div",{className:Xe(`${E}-ui-lightbox`,!K()&&`${E}-ui-lightbox--static`,e.className),tabIndex:-1},[o,x.element,u,h,s,...f,Te,a,i,c]),r.setAttribute("role","dialog"),r.setAttribute("aria-modal","true"),r.setAttribute("aria-label",e.label?_t(e.label):Vt("viewer")),a.append(...me(),...(e.actions?.(Me)??[]).filter(Ue=>Ue!=null&&Ue!==!1),ae);const Le=e.layer?.(Me);Le!=null&&Le!==!1&&i.append(Le)}const Me={open($,j={}){if(k||!t.length)return;k=!0,n=ue($??e.index??0),v=null,M=j.from??null,D=n,W=performance.now(),Y=!0,de=!1,B=!1,oe=!1,T=-1/0,r?.remove(),je();const ae=r;if(!ae||!x)return;K()&&!!Ie()&&ae.classList.add(`${E}-ui-lightbox--hero`),Yr(ae),Jo(!0),x.resize(),window.addEventListener("keydown",J,!0);const Le=ht=>{V(ht),ht.type==="pointerdown"&&z&&x?.element.contains(ht.target)&&Be(!1)};for(const ht of["pointermove","pointerdown","wheel"])ae.addEventListener(ht,Le,{capture:!0,passive:!0});document.addEventListener("fullscreenchange",pn);const Ue=()=>{F=!!ae.querySelector('[aria-expanded="true"]')};document.addEventListener("pointerdown",Ue,!0),_.push(()=>{for(const ht of["pointermove","pointerdown","wheel"])ae.removeEventListener(ht,Le,{capture:!0})},()=>window.removeEventListener("keydown",J,!0),()=>document.removeEventListener("fullscreenchange",pn),()=>document.removeEventListener("pointerdown",Ue,!0),Tc(ae,{initialFocus:ae}),Ac(ae,{outside:!1,onDismiss:()=>Me.close()})),requestAnimationFrame(()=>{r!==ae||!k||(ae.classList.add(`${E}-ui-lightbox--open`),ae.classList.remove(`${E}-ui-lightbox--hero`))}),Ee(),e.onOpen?.(Me)},close(){if(!k)return;Be(!1),k=!1,_.forEach(Ue=>Ue()),_=[],Jo(!1),clearTimeout(X),clearTimeout(Q),clearTimeout(re),Z&&dt()&&document.exitFullscreen?.().catch(()=>{}),Z=!1;const $=r,j=x,ae=K(),Te=ae&&j?.contentSize()?Ie():null;let Le=0;$&&($.classList.remove(`${E}-ui-lightbox--open`,`${E}-ui-lightbox--idle`,`${E}-ui-lightbox--dragging`),o?.style.removeProperty("opacity"),Te&&$.classList.add(`${E}-ui-lightbox--hero`),Le=j?.animateOut(Te)??0),!ae||!$?(j?.destroy(),$?.remove()):setTimeout(()=>{j?.destroy(),$.remove()},Math.max(200,Le)+20),M=null,G=null,le(),v=null,w=!1,C=!1,e.onClose?.(Me)},isOpen:()=>k,index:()=>n,item:()=>t[n],items:()=>t,go:$=>Qe($),prev:()=>void Fe(-1),next:()=>void Fe(1),setItems($,j){if(t=$,!!k){if(!t.length){Me.close();return}le(),$e(),n=ue(j??n),Ee(0)}},image:()=>v,loaded:()=>w,setDisplay:$=>x?.setDisplay($),zoomIn:()=>U(yr),zoomOut:()=>U(1/yr),rotate:($=1)=>x?.rotate($),toggleFullscreen:R,play:()=>Be(!0),pause:()=>Be(!1),playing:()=>z,retry(){if(!k)return;const $=S.get(n);$&&(wr($.img,$===P),wr($.thumb,$===P),S.delete(n)),Ee(0)},view:()=>x,element:()=>r,toolbar:()=>a,layer:()=>i};return Me}const dx=Re("segmented",320,He({...zi(".__P__-ui-seg",'.__P__-ui-seg__item[aria-checked="true"]'),".__P__-ui-seg":{position:"relative",isolation:"isolate",display:"inline-flex",alignItems:"center",gap:"2px",maxWidth:"100%",height:"36px",padding:"4px",borderRadius:"var(--__P__-radius)",background:"var(--__P__-muted)",color:"var(--__P__-muted-foreground)"},".__P__-ui-seg--full":{display:"flex",width:"100%"},".__P__-ui-seg--sm":{height:"32px",padding:"3px"},".__P__-ui-seg__item":{display:"inline-flex",alignItems:"center",justifyContent:"center",gap:"6px",flex:"1 0 auto",height:"100%",padding:"0 12px",borderRadius:"calc(var(--__P__-radius) - 2px)",fontSize:"14px",fontWeight:500,whiteSpace:"nowrap",WebkitTapHighlightColor:"transparent",transition:`color 0.15s, background-color 0.15s, box-shadow 0.15s, transform ${O.dur} ${O.spring}`},".__P__-ui-seg--sm .__P__-ui-seg__item":{padding:"0 10px",fontSize:"13px"},'.__P__-ui-seg__item:hover, .__P__-ui-seg__item[aria-checked="true"]':{color:"var(--__P__-foreground)"},'.__P__-ui-seg__item[aria-checked="true"]':{background:"var(--__P__-background)",boxShadow:"0 1px 3px rgba(0,0,0,0.2)"},".__P__-ui-seg__item:active:not(:disabled)":{transform:`scale(calc(1 - 0.05 * ${O.k}))`},".__P__-ui-seg__item:disabled":{opacity:.5,pointerEvents:"none"}})),ux=new WeakMap;function Lt(e){Ye(Rt,dx,Di);const t=m("div",{className:Xe(`${E}-ui-seg`,e.size==="sm"&&`${E}-ui-seg--sm`,e.fullWidth&&`${E}-ui-seg--full`,e.variant&&e.variant!=="pill"&&`${E}-ui-seg--${e.variant}`,e.orientation==="vertical"&&`${E}-ui-seg--vertical`,e.className)});t.setAttribute("role","radiogroup"),e.ariaLabel&&t.setAttribute("aria-label",e.ariaLabel),e.orientation==="vertical"&&t.setAttribute("aria-orientation","vertical"),e.key&&(t.dataset.key=e.key);const n=e.options.map(s=>{const l=typeof s=="string"?{value:s,label:s}:s,c=l.label===void 0?"":_t(l.label),u=m("button",{type:"button",className:`${E}-ui-seg__item`,disabled:!!(l.disabled||e.disabled)},[l.icon?lt(l.icon):null,c?m("span",{textContent:c}):null]);return u.setAttribute("role","radio"),u.dataset.value=l.value,l.ariaLabel&&u.setAttribute("aria-label",l.ariaLabel),u.addEventListener("click",()=>a(l.value,!0)),u});t.append(...n);const r=()=>n.find(s=>s.dataset.value===t.dataset.value),o=Ri(t,r,n);function a(s,l,c=!1){const u=n.find(h=>h.dataset.value===s);if(!u)return;const d=t.dataset.value!==s;t.dataset.value=s;for(const h of n)h.setAttribute("aria-checked",String(h===u)),h.tabIndex=h===u?0:-1;c&&u.focus(),o(),l&&d&&e.onChange?.(s)}t.addEventListener("keydown",s=>{const l=n.filter(b=>!b.disabled),c=l.indexOf(s.target);if(c<0)return;const u=l.length-1,h={ArrowRight:c===u?0:c+1,ArrowDown:c===u?0:c+1,ArrowLeft:c===0?u:c-1,ArrowUp:c===0?u:c-1,Home:0,End:u}[s.key];if(h===void 0)return;s.preventDefault();const g=l[h];g?.dataset.value!==void 0&&a(g.dataset.value,!0,!0)});const i=e.value??n.find(s=>!s.disabled)?.dataset.value;return i!==void 0&&a(i,!1),!r()&&n[0]&&(n[0].tabIndex=0),ux.set(t,s=>a(s,!1)),Ic(t,{get:()=>t.dataset.value??"",set:s=>a(s,!1)}),t}const kr=".__P__-ui-copy__icons",px=Re("copy-button",330,He({[kr]:{display:"inline-grid",placeItems:"center",flexShrink:0},[`${kr} > svg`]:{gridArea:"1 / 1",transition:`opacity ${O.fast} ${O.out}, transform ${O.slow} ${O.spring}`},[`${kr} > svg + svg`]:{opacity:0,transform:`scale(0.5) rotate(calc(-45deg * ${O.k}))`},[`.__P__-ui-copy[data-copied] ${kr} > svg:first-child`]:{opacity:0,transform:`scale(0.5) rotate(calc(45deg * ${O.k}))`},[`.__P__-ui-copy[data-copied] ${kr} > svg + svg`]:{opacity:1,transform:"none",color:"var(--__P__-success)"},[`.__P__-ui-copy[data-copied] ${kr} > svg + svg path`]:{strokeDasharray:24,strokeDashoffset:24,animation:`__P__-ui-m-draw ${O.dur} ${O.out} calc(${O.fast} / 2) forwards`}})),dd=new WeakMap;async function hx(e){const t=typeof navigator>"u"?void 0:navigator.clipboard;if(!t?.writeText)throw new Error("pinus-ui-kit: no clipboard API here; pass copyButton({ write })");await t.writeText(e)}function fx(e,t,n,r){clearTimeout(dd.get(e)),e.removeAttribute("data-copied"),e.offsetWidth,e.setAttribute("data-copied",""),t.textContent=n,dd.set(e,window.setTimeout(()=>{e.removeAttribute("data-copied"),t.textContent=""},r))}function Vi(e){Ye(Rt,px);const t=ce({...e.label?{label:e.label}:{},variant:e.variant??"outline",size:e.size??(e.label?"default":"icon"),className:Xe(`${E}-ui-copy`,e.className)}),n=m("span",{className:`${E}-ui-copy__icons`},[lt("copy"),lt("check")]);n.setAttribute("aria-hidden","true");const r=m("span",{className:`${E}-ui-sr-only`});r.setAttribute("role","status"),t.prepend(n),t.append(r);const o=e.ariaLabel??e.label;return o&&t.setAttribute("aria-label",o),t.addEventListener("click",()=>{const a=typeof e.text=="function"?e.text():e.text;Promise.resolve().then(()=>(e.write??hx)(a)).then(()=>{fx(t,r,e.copiedLabel??"Copied",e.duration??1500),e.onCopy?.(a)},i=>e.onError?.(i))}),t}const Se=".__P__-ui-nav",Xt=`${Se}__item[aria-current="page"]`,Dn=`${Se}__item[data-trail]`,rt=e=>`${Se}--${e}`,gx=Re("side-nav",370,He(zi(`${Se}__list`,`:is(${Xt}, ${Dn})`))+String.raw`
${Se} { display: flex; flex-direction: column; gap: 8px; min-width: 0; min-height: 0; color: var(--__P__-foreground); font: 500 14px/20px var(--__P__-font); }
${Se}__header, ${Se}__footer { flex: none; display: flex; flex-direction: column; gap: 8px; }
${Se} ul { margin: 0; padding: 0; list-style: none; display: flex; flex-direction: column; gap: 2px; }
${Se}__list { flex: 1 1 auto; min-height: 0; overflow: hidden auto; padding: 2px; }
${Se}__list[data-pill]::before { background: var(--__P__-muted); box-shadow: none; }
${Se}__children { padding-top: 2px; background: linear-gradient(var(--__P__-border), var(--__P__-border)) no-repeat; background-size: 1px 100%; background-position: calc(18px + var(--__P__-nav-depth, 0) * 14px) 0; }
${Se}__children[hidden] { display: none; }
${Se}__children:not([hidden]) > ${Se}__node { animation: __P__-ui-nav-in ${O.dur} ${O.out}; }
@keyframes __P__-ui-nav-in { from { opacity: 0; translate: 0 calc(-4px * ${O.k}); } }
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
  transition: color 0.15s, background-color 0.15s, scale ${O.dur} ${O.spring};
}
${Se}__item:hover:not(:disabled) { color: var(--__P__-foreground); background: color-mix(in srgb, var(--__P__-foreground) 5%, transparent); }
${Se}__item:active:not(:disabled) { scale: calc(1 - 0.03 * ${O.k}); }
${Se}__item:focus-visible { outline: 2px solid var(--__P__-ring); outline-offset: -2px; }
${Se}__item:disabled { opacity: 0.5; cursor: default; }
:is(${Xt}, ${Dn}) { color: var(--__P__-foreground); background: var(--__P__-muted); }
${Se}__list[data-pill] :is(${Xt}, ${Dn}):hover { background: transparent; }
${Se}__icon { flex: none; width: 16px; height: 16px; }
${Xt} > ${Se}__icon { animation: __P__-ui-look-pop ${O.dur} ${O.spring}; }
${Se}__label { flex: 1 1 auto; min-width: 0; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
${Se}__badge { flex: none; box-sizing: border-box; min-width: 20px; height: 18px; padding: 0 6px; border-radius: 9px; background: color-mix(in srgb, var(--__P__-foreground) 10%, transparent); color: var(--__P__-foreground); font-size: 11px; font-weight: 600; line-height: 18px; text-align: center; }
${Se}__badge[hidden] { display: none; }
${Se}__chevron { flex: none; display: inline-grid; place-items: center; width: 24px; height: 24px; margin: -5px -6px -5px 0; border-radius: 4px; color: var(--__P__-muted-foreground); transition: rotate ${O.dur} ${O.spring}, background-color 0.15s; }
${Se}__chevron:hover { background: color-mix(in srgb, var(--__P__-foreground) 10%, transparent); color: var(--__P__-foreground); }
${Se}__chevron > .__P__-ui-icon { width: 14px; height: 14px; }
${Se}__item[aria-expanded="true"] > ${Se}__chevron { rotate: 90deg; }

${rt("soft")} ${Se}__list[data-pill]::before { background: color-mix(in srgb, var(--__P__-primary) 16%, transparent); }
${rt("soft")} :is(${Xt}, ${Dn}) { color: var(--__P__-primary); background: color-mix(in srgb, var(--__P__-primary) 16%, transparent); }
${rt("soft")} ${Xt} > ${Se}__badge { background: var(--__P__-primary); color: var(--__P__-primary-foreground); }

${rt("accent")} ${Se}__list[data-pill]::before { background: var(--__P__-primary); box-shadow: 0 4px 14px -6px color-mix(in srgb, var(--__P__-primary) 80%, transparent); }
${rt("accent")} :is(${Xt}, ${Dn}) { color: var(--__P__-primary-foreground); background: var(--__P__-primary); }
${rt("accent")} :is(${Xt}, ${Dn}) > ${Se}__chevron { color: inherit; }
${rt("accent")} ${Xt} > ${Se}__badge { background: var(--__P__-primary-foreground); color: var(--__P__-primary); }

/* line: a tint (::after) and a bar on the left edge (::before), both following the current item */
${rt("line")} ${Se}__list[data-pill]::before { width: 3px; height: calc(var(--__P__-pill-h, 0px) - 14px); translate: var(--__P__-pill-x, 0px) calc(var(--__P__-pill-y, 0px) + 7px); border-radius: 3px; background: var(--__P__-primary); }
${rt("line")} ${Se}__list[data-pill]::after {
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
${rt("line")} ${Se}__list[data-pill="on"]::after { transition: translate ${O.slow} ${O.spring}, width ${O.slow} ${O.spring}, height ${O.slow} ${O.spring}; }
${rt("line")} :is(${Xt}, ${Dn}) { background: color-mix(in srgb, var(--__P__-foreground) 6%, transparent); box-shadow: inset 3px 0 0 var(--__P__-primary); }
${rt("line")} ${Se}__list[data-pill] :is(${Xt}, ${Dn}) { box-shadow: none; }

/* The icon rail */
${Se}__header-rail { display: none; }
${rt("collapsed")} ${Se}__header-full { display: none; }
${rt("collapsed")} ${Se}__header-rail { display: flex; justify-content: center; }
${rt("collapsed")} ${Se}__header:not(:has(${Se}__header-rail)) { display: none; }
${rt("collapsed")} { align-items: center; }
${rt("collapsed")} ${Se}__list { padding: 2px; }
${rt("collapsed")} ${Se}__item { justify-content: center; width: 38px; height: 38px; min-height: 38px; padding: 0; }
${rt("collapsed")} :is(${Se}__label, ${Se}__chevron, ${Se}__heading, ${Se}__children) { display: none; }
${rt("collapsed")} ${Se}__badge:not([hidden]) { position: absolute; top: 5px; right: 5px; min-width: 0; width: 8px; height: 8px; padding: 0; border-radius: 50%; background: var(--__P__-primary); font-size: 0; }
${rt("collapsed")} ${Se}__separator { margin: 6px 4px; }
${rt("collapsed")} ${Se}__icon { width: 18px; height: 18px; }
`);function mx(e){Ye(Rt,Di,gx);const t=an(`${E}-ui-nav`),n=[],r=new Map;let o="";const a=m("ul",{className:`${E}-ui-nav__list`});a.setAttribute("role","list");const i=m("nav",{className:Xe(`${E}-ui-nav`,e.variant&&e.variant!=="pill"&&`${E}-ui-nav--${e.variant}`,e.className)});e.ariaLabel&&i.setAttribute("aria-label",e.ariaLabel),(e.header||e.railHeader)&&i.append(m("div",{className:`${E}-ui-nav__header`},[e.header?m("div",{className:`${E}-ui-nav__header-full`},[e.header]):null,e.railHeader?m("div",{className:`${E}-ui-nav__header-rail`},[e.railHeader]):null])),i.append(a),e.footer&&i.append(m("div",{className:`${E}-ui-nav__footer`},[e.footer]));function s(_,S,P,C){for(const L of _){if(L.type==="separator"){const I=m("li",{className:`${E}-ui-nav__separator`});I.setAttribute("role","separator"),S.append(I);continue}if(L.type==="group"){const I=L.label===void 0?null:m("div",{className:`${E}-ui-nav__heading`,id:an(`${t}-g`),textContent:_t(L.label)}),M=m("ul",{className:`${E}-ui-nav__group-list`});M.setAttribute("role","list"),I&&M.setAttribute("aria-labelledby",I.id),S.append(m("li",{className:`${E}-ui-nav__group`},[I,M])),s(L.items,M,P,C);continue}S.append(l(L,P,C))}}function l(_,S,P){const C=_t(_.label),L=!!_.children?.length,I=m("button",{type:"button",className:`${E}-ui-nav__item`,disabled:!!_.disabled,tabIndex:-1},[_.icon?lt(_.icon,`${E}-ui-nav__icon`):null,m("span",{className:`${E}-ui-nav__label`,textContent:C})]);I.style.setProperty(`--${E}-nav-depth`,String(S));const M=m("span",{className:`${E}-ui-nav__badge`});_.badge===null||_.badge===void 0||_.badge===""?M.hidden=!0:M.textContent=String(_.badge),I.append(M),L&&I.append(m("span",{className:`${E}-ui-nav__chevron`},[lt("chevron-right")]));const D=m("li",{className:`${E}-ui-nav__node`},[I]),W=_.value??C,Y={key:W,item:_,label:C,depth:S,parent:P,button:I,badge:M,list:null,open:!!_.open};if(_.value!==void 0&&(I.dataset.value=_.value),_.action&&(I.dataset.action=""),n.push(Y),r.has(W)||r.set(W,Y),L&&_.children){const de=m("ul",{className:`${E}-ui-nav__children`,id:an(`${t}-c`)});de.setAttribute("role","list"),de.style.setProperty(`--${E}-nav-depth`,String(S)),Y.list=de,I.setAttribute("aria-controls",de.id),D.append(de),s(_.children,de,S+1,Y)}return I.addEventListener("click",de=>{const X=de.target;Y.list&&!c()&&X?.closest?.(`.${E}-ui-nav__chevron`)?f(Y,!Y.open):v(Y)}),D}s(e.items,a,0,null);const c=()=>i.classList.contains(`${E}-ui-nav--collapsed`),u=_=>{if(c()&&_.depth>0)return!1;for(let S=_.parent;S;S=S.parent)if(!S.open)return!1;return!0},d=()=>o?n.find(_=>_.item.value===o):void 0,h=()=>{let _=d();for(;_&&!u(_);)_=_.parent??void 0;return _},g=Ri(a,()=>h()?.button,n.map(_=>_.button));function b(){const _=h(),S=_&&!_.item.disabled?_:n.find(P=>u(P)&&!P.item.disabled);for(const P of n){const C=P.item.value!==void 0&&P.item.value===o;C?P.button.setAttribute("aria-current","page"):P.button.removeAttribute("aria-current"),P===_&&!C?P.button.dataset.trail="":delete P.button.dataset.trail,P.button.tabIndex=P===S?0:-1,P.list&&(P.list.hidden=!P.open,P.button.setAttribute("aria-expanded",String(P.open))),c()?P.button.title=P.label:P.button.removeAttribute("title"),c()?P.button.setAttribute("aria-label",P.label):P.button.removeAttribute("aria-label")}g()}function f(_,S){!_.list||_.open===S||(_.open=S,b(),e.onToggle?.(_.key,S))}function x(_,S){const P=n.find(L=>L.item.value===_&&!L.item.action);if(!P)return;const C=o!==_;o=_;for(let L=P.parent;L;L=L.parent)L.open||(L.open=!0,e.onToggle?.(L.key,!0));b(),S&&C&&e.onChange?.(_)}function v(_){if(!_.item.disabled){if(_.item.action){_.item.action();return}if(_.list){if(c()){const P=_.item.value??w(_);P&&x(P,!0);return}_.item.value!==void 0&&_.item.value!==o?(_.open||f(_,!0),x(_.item.value,!0)):f(_,!_.open);return}_.item.value!==void 0&&x(_.item.value,!0)}}const w=_=>n.find(S=>S.item.value!==void 0&&!S.item.action&&!S.item.disabled&&k(S,_))?.item.value,k=(_,S)=>{for(let P=_.parent;P;P=P.parent)if(P===S)return!0;return!1};return i.addEventListener("keydown",_=>{const S=n.find(I=>I.button===_.target);if(!S)return;const P=n.filter(I=>u(I)&&!I.item.disabled),C=P.indexOf(S);let L;switch(_.key){case"ArrowDown":L=P[C+1]??P[0];break;case"ArrowUp":L=P[C-1]??P[P.length-1];break;case"Home":L=P[0];break;case"End":L=P[P.length-1];break;case"ArrowRight":S.list&&!c()&&(S.open?L=P.find(I=>I.parent===S&&!I.item.disabled):f(S,!0));break;case"ArrowLeft":S.list&&S.open&&!c()?f(S,!1):S.parent&&(L=S.parent);break;default:return}if(_.preventDefault(),!!L){for(const I of n)I.button.tabIndex=I===L?0:-1;L.button.focus()}}),e.collapsed&&i.classList.add(`${E}-ui-nav--collapsed`),e.value!==void 0?x(e.value,!1):b(),{element:i,value:()=>o,setValue:(_,S=!1)=>x(_,S),setOpen:(_,S)=>{const P=r.get(_);P&&f(P,S)},setCollapsed:_=>{i.classList.toggle(`${E}-ui-nav--collapsed`,_),b()},isCollapsed:c,setBadge:(_,S)=>{const P=r.get(_);if(!P?.badge)return;const C=S===null||S==="";P.badge.hidden=C,P.badge.textContent=C?"":String(S)},labelOf:_=>n.find(S=>S.item.value===_)?.label??"",destroy:()=>g.disconnect()}}const De=".__P__-ui-sidetabs",xx=Re("side-tabs",380,String.raw`
${De} { container: __P__-sidetabs / inline-size; display: flex; flex-direction: column; min-width: 0; min-height: 0; }
${De}__body { flex: 1 1 auto; display: grid; grid-template-columns: auto minmax(0, 1fr); grid-template-areas: 'nav panels'; min-height: 0; }
${De}__menu { display: none; }
${De}__nav { grid-area: nav; display: flex; flex-direction: column; box-sizing: border-box; width: 232px; min-height: 0; padding: 12px 10px; border-right: 1px solid var(--__P__-border); }
${De}--rail ${De}__nav { width: auto; padding: 12px 8px; }
${De}__nav > .__P__-ui-nav { flex: 1 1 auto; }
${De}__foot { display: flex; align-items: center; gap: 8px; padding-top: 8px; border-top: 1px solid var(--__P__-border); }
${De}__rail {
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
  transition: color 0.15s, background-color 0.15s, scale ${O.dur} ${O.spring};
}
${De}__rail:hover { color: var(--__P__-foreground); background: var(--__P__-muted); }
${De}__rail:active { scale: calc(1 - 0.08 * ${O.k}); }
${De}__rail:focus-visible { outline: 2px solid var(--__P__-ring); outline-offset: 1px; }
${De}__rail .__P__-ui-icon { width: 16px; height: 16px; transition: rotate ${O.dur} ${O.spring}; }
${De}--rail ${De}__rail { margin: 0 auto; }
${De}--rail ${De}__rail .__P__-ui-icon { rotate: 180deg; }
${De}__panels { grid-area: panels; min-width: 0; min-height: 0; overflow: auto; padding: 16px 20px; }
${De}__panel[hidden] { display: none; }
${De}__panel:not([hidden]) { animation: __P__-ui-sidetabs-in ${O.dur} ${O.out}; }
@keyframes __P__-ui-sidetabs-in { from { opacity: 0; translate: 0 calc(6px * ${O.k}); } }
${De}__title { margin: 0 0 14px; color: var(--__P__-foreground); font: 600 18px/26px var(--__P__-font); letter-spacing: -0.01em; }

@container __P__-sidetabs (max-width: 600px) {
  ${De}__body { grid-template-columns: minmax(0, 1fr); grid-template-areas: 'menu' 'panels'; }
  ${De}__menu {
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
  ${De}__menu:focus-visible { outline: 2px solid var(--__P__-ring); outline-offset: 1px; }
  ${De}__menu .__P__-ui-icon { flex: none; width: 16px; height: 16px; }
  ${De}__menu-label { flex: 1 1 auto; min-width: 0; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
  ${De}__menu-chevron { color: var(--__P__-muted-foreground); transition: rotate ${O.dur} ${O.spring}; }
  ${De}[data-menu="open"] ${De}__menu-chevron { rotate: 180deg; }
  ${De}__nav {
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
  ${De}[data-menu="closed"] ${De}__nav { display: none; }
  ${De}[data-menu="open"] ${De}__nav { animation: __P__-ui-sidetabs-drop ${O.dur} ${O.spring}; }
  ${De}__rail { display: none; }
  /* The rail button is hidden here: a footer holding only it goes too */
  ${De}__foot:not(:has(> :not(${De}__rail))) { display: none; }
  ${De}__panels { padding: 12px; }
}
@keyframes __P__-ui-sidetabs-drop { from { opacity: 0; scale: 1 calc(1 - 0.06 * ${O.k}); translate: 0 calc(-4px * ${O.k}); } }
`);function _x(e){Ye(xx);const t=an(`${E}-ui-sidetabs`),n=new Map,r=k=>{for(const _ of k)_.type!=="separator"&&(_.type==="group"?r(_.items):(_.value!==void 0&&_.content!==void 0&&n.set(_.value,_),_.children&&r(_.children)))};r(e.items);const o=new Map,a=m("div",{className:`${E}-ui-sidetabs__panels`}),i=m("span",{className:`${E}-ui-sidetabs__menu-label`}),s=m("button",{type:"button",className:`${E}-ui-sidetabs__menu`},[lt("menu"),i,lt("chevron-down",`${E}-ui-sidetabs__menu-chevron`)]),l=m("div",{className:`${E}-ui-sidetabs__nav`,id:`${t}-nav`});s.setAttribute("aria-controls",l.id),s.setAttribute("aria-expanded","false"),s.title=Vt("sections");let c=null;e.collapsible&&(c=m("button",{type:"button",className:`${E}-ui-sidetabs__rail`},[lt("panel-left")]),c.addEventListener("click",()=>b(!d.isCollapsed())));const u=e.footer||c?m("div",{className:`${E}-ui-sidetabs__foot`},[e.footer??null,c]):void 0,d=mx({items:e.items,...e.ariaLabel?{ariaLabel:e.ariaLabel}:{},...e.variant?{variant:e.variant}:{},...e.header?{header:e.header}:{},...e.railHeader?{railHeader:e.railHeader}:{},...u?{footer:u}:{},collapsed:!!(e.collapsible&&e.collapsed),onChange:k=>v(k,!0)});l.append(d.element);const h=m("div",{className:`${E}-ui-sidetabs__body`},[s,l,a]),g=m("div",{className:Xe(`${E}-ui-sidetabs`,e.className)},[h]);function b(k){if(d.setCollapsed(k),g.classList.toggle(`${E}-ui-sidetabs--rail`,k),c){const _=Vt(k?"expand":"collapse");c.setAttribute("aria-label",_),c.title=_,c.setAttribute("aria-pressed",String(k))}}b(!!(e.collapsible&&e.collapsed));function f(k){g.dataset.menu=k?"open":"closed",s.setAttribute("aria-expanded",String(k))}f(!1),s.addEventListener("click",()=>f(g.dataset.menu!=="open")),g.addEventListener("keydown",k=>{k.key==="Escape"&&g.dataset.menu==="open"&&(k.stopPropagation(),f(!1),s.focus())});function x(k){const _=o.get(k);if(_)return _;const S=n.get(k);if(!S?.content)return null;const P=m("section",{className:`${E}-ui-sidetabs__panel`,id:an(`${t}-p`),hidden:!0});return P.setAttribute("aria-label",d.labelOf(k)),e.titles&&P.append(m("h2",{className:`${E}-ui-sidetabs__title`,textContent:d.labelOf(k)})),P.append(...jo(S.content).filter(C=>!!C)),o.set(k,P),a.append(P),P}function v(k,_){if(x(k)){for(const[P,C]of o)C.hidden=P!==k;g.dataset.value=k,i.textContent=d.labelOf(k),f(!1),_&&e.onChange?.(k)}}const w=e.value!==void 0&&n.has(e.value)?e.value:n.keys().next().value;return w!==void 0&&(d.setValue(w),v(w,!1)),{element:g,nav:d,value:()=>g.dataset.value??"",select:(k,_=!1)=>{d.setValue(k),v(k,_)},panel:x,destroy:()=>d.destroy()}}const Gi=e=>({background:`color-mix(in srgb, var(${e}) 10%, var(--__P__-card))`,borderColor:`color-mix(in srgb, var(${e}) 35%, transparent)`,color:`var(${e})`}),bx=Re("alert",385,He({".__P__-ui-alert":{position:"relative",display:"flex",alignItems:"flex-start",gap:"12px",padding:"12px 16px",border:"1px solid var(--__P__-border)",borderRadius:"var(--__P__-radius)",background:"var(--__P__-card)",color:"var(--__P__-card-foreground)",fontSize:"14px",lineHeight:"20px"},".__P__-ui-alert svg.__P__-ui-alert__icon":{width:"16px",height:"16px",marginTop:"2px",flexShrink:0,color:"currentColor"},".__P__-ui-alert__body":{display:"flex",flexDirection:"column",gap:"2px",flex:1,minWidth:0},".__P__-ui-alert__title":{fontSize:"14px",fontWeight:600,lineHeight:"20px",letterSpacing:"-0.01em"},".__P__-ui-alert__description":{fontSize:"13px",lineHeight:"19px",color:"var(--__P__-muted-foreground)",overflowWrap:"anywhere"},".__P__-ui-alert__action":{display:"flex",alignItems:"center",gap:"8px",flexShrink:0,alignSelf:"center"},".__P__-ui-alert__close":{display:"inline-flex",alignItems:"center",justifyContent:"center",width:"24px",height:"24px",padding:0,margin:"-2px -6px -2px 0",border:"none",borderRadius:"calc(var(--__P__-radius) - 4px)",background:"transparent",color:"currentColor",opacity:.6,cursor:"pointer",flexShrink:0,transition:"opacity 0.15s, background 0.15s"},".__P__-ui-alert__close:hover":{opacity:1,background:"color-mix(in srgb, currentColor 10%, transparent)"},".__P__-ui-alert__close:focus-visible":{outline:"2px solid var(--__P__-ring)",outlineOffset:"2px",opacity:1},".__P__-ui-alert__close svg.__P__-ui-icon":{width:"14px",height:"14px"},".__P__-ui-alert--destructive":Gi("--__P__-danger"),".__P__-ui-alert--warning":Gi("--__P__-warning"),".__P__-ui-alert--success":Gi("--__P__-success"),".__P__-ui-alert--destructive .__P__-ui-alert__description, .__P__-ui-alert--warning .__P__-ui-alert__description, .__P__-ui-alert--success .__P__-ui-alert__description":{color:"color-mix(in srgb, currentColor 82%, var(--__P__-foreground))"}})),vx={default:"info",destructive:"circle-x",warning:"triangle-alert",success:"check"};function yx(e,t){return e===!1?null:e===void 0||typeof e=="string"?lt(e??vx[t],`${E}-ui-alert__icon`):ur(e)?(e.classList.add(`${E}-ui-icon`,`${E}-ui-alert__icon`),e.hasAttribute("aria-hidden")||e.setAttribute("aria-hidden","true"),e):null}function ud(e){Ye(bx);const t=e.variant??"default",n=_t(e.title),r=e.description!==void 0?Yf(e.description):[],o=m("div",{className:`${E}-ui-alert__body`},[n?m("div",{className:`${E}-ui-alert__title`,textContent:n}):null,r.length>0?m("div",{className:`${E}-ui-alert__description`},r):null]),a=m("div",{className:Xe(`${E}-ui-alert`,`${E}-ui-alert--${t}`,e.className)});a.setAttribute("role",t==="destructive"||t==="warning"?"alert":"status");const i=yx(e.icon,t);if(i&&a.append(i),a.append(o),e.action&&a.append(m("div",{className:`${E}-ui-alert__action`},[e.action])),e.dismissible){const s=m("button",{type:"button",className:`${E}-ui-alert__close`,onClick:()=>{a.remove(),e.onDismiss?.()}},[lt("x")]);s.setAttribute("aria-label",Vt("dismiss")),a.append(s)}return a}const wx={"common.close":"Close","common.save":"Save","common.copy":"Copy","common.copied":"Copied","common.restore":"Restore","common.retry":"Retry","common.language":"Language","common.lang.auto":"Auto","common.lang.ru":"RU","common.lang.en":"EN","common.updateAvailable":"Update available","common.install":"Install","common.upToDate":"Up to date","common.updateFailed":"Update check failed","menu.open":"Open ExDeck Hub","menu.settings":"Settings & Modules","menu.restore":"Restore session","menu.copyJson":"Copy JSON","menu.toEH":"Open E-Hentai","menu.toEx":"Open ExHentai","menu.checkUpdates":"Check updates","auth.title":"ExDeck","auth.moduleName":"Auth & Session","auth.moduleDesc":"Auto login, cookie guard, and incognito sync","auth.login":"Login","auth.password":"Password","auth.signIn":"Sign in","auth.forum":"Forum","auth.advanced":"Advanced","auth.switchAccount":"Switch account","auth.sessionActive":"Session active","auth.importLabel":"Import (header / JSON / Netscape)","auth.memberId":"Member ID","auth.igneous":"Igneous","auth.passHash":"Pass hash","auth.autoOpen":"Auto-open dialog","auth.autoReload":"Auto-reload page","auth.syncEH":"Sync E-Hentai","auth.syncEx":"Sync ExHentai","auth.dotOk":"ExDeck: signed in","auth.dotWarn":"ExDeck: sign in required","auth.status.manual":"Signed in","auth.status.sad_panda":"Session expired","auth.status.missing_credentials":"Sign in required","auth.status.unauthenticated_page":"Sign in required","auth.status.igneous_mystery":"Token rejected","auth.status.missing_igneous":"Missing token","auth.msg.enterCreds":"Enter login and password","auth.msg.verifyOnForum":"Verify on forum","auth.msg.badCreds":"Wrong login or password","auth.msg.networkError":"Network error","auth.msg.done":"Done","auth.msg.doneNoToken":"Signed in, no token","auth.msg.imported":"Imported","auth.msg.rejectedToken":"Rejected","auth.msg.badId":"Invalid ID","auth.msg.badHash":"Invalid hash","auth.msg.badIgneous":"Invalid igneous","auth.msg.saved":"Saved","auth.msg.restored":"Restored","settings.title":"ExDeck Settings","settings.btn":"Settings","settings.openHub":"Settings & Modules","settings.tab.appearance":"Appearance","settings.tab.modules":"Modules","settings.general":"General","settings.shadcn.enable":"Shadcn UI theme","settings.shadcn.preset":"Theme preset","settings.shadcn.accent":"Accent color","settings.shadcn.radius":"Corners","settings.dockPos":"Corner button position","settings.dockPos.br":"Bottom-right","settings.dockPos.bl":"Bottom-left","settings.dockPos.tr":"Top-right","settings.dockPos.tl":"Top-left","settings.preview.title":"Preview","settings.preview.tag":"female:tag","settings.preview.btn":"Action","settings.accent.theme":"Theme","settings.accent.zinc":"Zinc","settings.accent.blue":"Blue","settings.accent.violet":"Violet","settings.accent.rose":"Rose","settings.accent.amber":"Amber","settings.accent.emerald":"Emerald","settings.accent.cyan":"Cyan","settings.radius.sharp":"2px","settings.radius.small":"5px","settings.radius.default":"8px","settings.radius.round":"12px","settings.modules.locked":"Core","settings.modules.active":"Enabled","settings.modules.off":"Off","settings.modules.hidden":"Hidden","settings.modules.hide":"Hide","settings.modules.show":"Show","settings.modules.ctrlHint":"Hold Ctrl to hide or reveal modules","settings.modules.hiddenCount":"Hidden","settings.updates.check":"Check updates","mod.ui.shadcn.name":"Shadcn UI Theme","mod.ui.shadcn.desc":"Full ExHentai restyle with presets, accents, and light themes","mod.search.tagSuggest.name":"Tag Autocomplete","mod.search.tagSuggest.desc":"Live tag suggestions, short namespaces, and synced bookmarks","ts.bookmarks":"Bookmarks","ts.tags":"Tags","ts.loading":"Loading...","ts.empty":"No matching tags","ts.error":"Failed to load tags","ts.pin":"Bookmark tag","ts.unpin":"Remove bookmark","ts.chipsToggle":"Interactive tag chips bar","ts.cacheTtl":"Cache TTL","ts.clearCache":"Clear cache","ts.cacheCleared":"Tag cache cleared","ts.copyBookmarks":"Copy bookmarks","ts.chipHint":"Click: cycle - / ~ · Middle-click: remove","settings.tab.filters":"Filters & Tracker","settings.tab.tools":"Tools","settings.fullWidth":"Full width layout","settings.adsBeGone":"Hide ad iframes","mod.gallery.tracker.name":"Tracker & Filters","mod.gallery.tracker.desc":"Visited history, hidden galleries, regex filters, and tag preview","mod.gallery.autopager.name":"Autopager & Perks","mod.gallery.autopager.desc":"Infinite scroll, lazy thumbnails with comment pause, full width, ad block","mod.gallery.enhancer.name":"Page Enhancer","mod.gallery.enhancer.desc":"Quick favorites, in-page popups, magnet copy, hover preview, MPV & hotkeys","mod.reader.comic.name":"Comic Reader","mod.reader.comic.desc":"Fullscreen reader with single/double/vertical modes, RTL/LTR, zoom & filters","mod.favorites.export.name":"Favorites Export","mod.favorites.export.desc":"Crawl and export favorites to TXT, JSON, or CSV","tracker.visited":"Visited","tracker.hidden":"Hidden","tracker.downloaded":"Downloaded","tracker.hideVisited":"Hide visited","tracker.showVisited":"Show visited","tracker.showHidden":"Show hidden","tracker.hideHidden":"Hide hidden","tracker.filtersOn":"Filters on","tracker.filtersOff":"Filters off","tracker.history":"History","tracker.batchOpen":"Open batch","tracker.softHide":"Soft hide (dim instead of remove)","tracker.filtersEnabled":"Enable client-side filters","tracker.tagPreview":"Tag preview on hover","tracker.minPages":"Minimum pages","tracker.minRating":"Minimum rating","tracker.titleRegex":"Title regex (one per line)","tracker.uploaderRegex":"Uploader regex (one per line)","tracker.tagRegex":"Tag regex (one per line)","tracker.never":"Never visited","tracker.hide":"Hide","tracker.unhide":"Unhide","tracker.delete":"Delete","tracker.export":"Export","tracker.import":"Import","tracker.clear":"Clear","tracker.openHistory":"Open history","tracker.noRecords":"No records yet","tracker.emptyTitle":"No items","tracker.hiddenCount":"Filtered on page","tracker.batchOpened":"Opened galleries","tracker.imported":"Imported entries","tracker.cleared":"Store cleared","ap.infiniteList":"Infinite scroll on lists","ap.moreThumbs":"Load more thumbnails on gallery page","ap.commentPause":"Pause thumbnails for comments","ap.prefetchNext":"Prefetch next page in background","ap.liveUrl":"Update URL while scrolling","ap.maxPages":"Max auto-loaded pages (0 = unlimited)","ap.page":"Page","ap.loading":"Loading...","ap.paused":"Paused","ap.done":"End","ap.pause":"Pause","ap.resume":"Resume","ap.comments":"Comments","ap.top":"Top","ap.bottom":"Bottom","ap.prev":"Prev","ap.next":"Next","ap.loadMore":"Load more","enh.quickFav":"Quick favorites picker","enh.betterPopups":"In-page archive/torrent/fav popups","enh.copyMagnet":"Copy magnet button on torrents","enh.quickTorrent":"Direct download single torrent","enh.torrentTableActions":"Inline Download / Magnet buttons in Torrents table","enh.torrentColActions":"Actions","enh.torrentDl":".torrent","enh.torrentTableToggle":"Table buttons","enh.jpTitle":"Japanese tab title","enh.hoverPreview":"Thumbnail hover preview","enh.commentLinks":"Linkify URLs in comments","enh.altRating":"Alternative fav/rating ratio","enh.jumpButtons":"Top / Bottom jump buttons","enh.openNewTab":"Open galleries in new tab","enh.improvedNav":"Extra navigation links","enh.dawnReward":"Collect daily Dawn reward","enh.keyNav":"Keyboard navigation (J/K, Arrows)","enh.mpv":"MPV viewer enhancements","enh.galleryTagSearch":"Alt-click tag search on gallery","enh.favTitle":"Quick Favorite","enh.favNote":"Note (optional)","enh.favRemove":"Remove from Favorites","enh.favSaved":"Favorite updated","enh.favFailed":"Favorite request failed","enh.magnet":"Magnet","enh.archive":"Archive","enh.torrents":"Torrents","enh.forums":"Forums","enh.wiki":"Wiki","enh.switchEH":"E-Hentai","enh.switchEX":"ExHentai","enh.fitHeight":"Fit height","enh.fitWidth":"Fit width","enh.commentHideUsers":"Hide comments by users (CSV)","enh.commentHideKeywords":"Hide comments by keywords (CSV)","enh.dawnCollected":"Daily Dawn reward checked","enh.archiveBtn":"A","enh.tierMasterwork":"Masterwork","enh.tierExcellent":"Excellent","enh.tierGood":"Good","enh.tierAverage":"Average","enh.tierLow":"Low","reader.launch":"Read Comic","reader.open":"Open Reader","reader.fitScreen":"Fit screen","reader.fitOriginal":"Original","reader.mode":"Reader mode","reader.mode.single":"Single","reader.mode.double":"Double","reader.mode.auto":"Auto","reader.mode.vertical":"Vertical","reader.dir":"Direction","reader.dir.rtl":"RTL","reader.dir.ltr":"LTR","reader.fit":"Image fit","reader.fit.contain":"Contain","reader.fit.width":"Width","reader.fit.height":"Height","reader.fit.original":"Original","reader.preload":"Preload pages","reader.pageFill":"Page fill","reader.filters":"Filters","reader.brightness":"Brightness","reader.contrast":"Contrast","reader.saturate":"Saturation","reader.autoScroll":"Auto-scroll","reader.fullscreen":"Fullscreen","reader.reload":"Reload","reader.jumpPrompt":"Jump to page","reader.errorRetry":"Failed to load — click to retry","reader.quota509":"Image viewing limit reached (509)","reader.resume":"Resume page","fav.exportBtn":"Export Favorites","fav.title":"Export All Favorites","fav.start":"Start","fav.stop":"Stop","fav.delay":"Delay (ms)","fav.hideTable":"Hide page table while crawling","fav.toggleTitles":"Toggle titles","fav.downloadTxt":"TXT","fav.downloadJson":"JSON","fav.downloadCsv":"CSV","fav.idle":"Ready to crawl from current page","fav.running":"Crawling","fav.stopped":"Stopped","fav.done":"Completed","fav.warnOffset":"Warning: URL is paginated — crawl starts from this page","fav.noHits":"No favorites found on this page","fav.items":"items","fav.pages":"pages","antiban.title":"Anti-ban guard","antiban.profile":"Request profile","antiban.profile.safe":"Safe","antiban.profile.balanced":"Balanced","antiban.profile.fast":"Fast","antiban.status":"Status","antiban.ok":"OK","antiban.cooldown":"Cooldown","antiban.reset":"Reset","antiban.toast":"Rate limit detected — requests paused","ap.delayMs":"Page delay (ms)","mod.app.shell.name":"SPA Soft Navigation","mod.app.shell.desc":"Instant page transitions with LRU cache (0 requests on Back/Forward)","shell.refresh":"Refresh page (bypass cache)","shell.clearCache":"Clear page cache","shell.cacheCleared":"Page cache cleared","settings.tab.general":"General & Modules","settings.tab.shell":"SPA Shell","settings.tab.tagSuggest":"Tag Autocomplete","settings.tab.tracker":"Tracker & Filters","settings.tab.autopager":"Autopager & Perks","settings.tab.enhancer":"Page Enhancer","settings.tab.favExport":"Favorites Export","tracker.showBar":"Show tracker bar on lists","tracker.selectMode":"Select","tracker.openSelected":"Open selected","tracker.hideSelected":"Hide selected","tracker.showRelativeTime":"Show relative visit time","ts.bookmarksManage":"Saved bookmarks","ts.importBookmarks":"Import bookmarks JSON","ts.noBookmarks":"No bookmarks saved yet (press Alt+B in search)","enh.hoverDelayMs":"Hover preview delay (ms)","mod.gallery.reader.name":"Lightbox Reader","mod.gallery.reader.desc":"In-page viewer on pinus-ui-kit with wheel paging, lazy showpage & anti-ban prefetch","settings.tab.reader":"Reader","reader.openBtn":"Read","reader.resumeBtn":"Resume p.","reader.lightboxBtn":"Lightbox","reader.interceptThumbs":"Open gallery thumbnails in Lightbox","reader.wheelPaging":"Wheel paging","reader.wheelAction":"Mouse wheel","reader.wheelZoom":"Zoom","reader.wheelPage":"Page","reader.wheelToggleHint":"Toggle wheel: Zoom (Shift+wheel pages) / Page (Ctrl+wheel zooms)","reader.rtl":"Right-to-left (Manga)","reader.prefetchNext":"Prefetch next page (0 in Safe)","reader.cacheImages":"Cache loaded images (IndexedDB)","reader.clearImageCache":"Clear image cache","reader.imageCacheCleared":"Reader image cache cleared","reader.showThumbnails":"Show thumbnail strip","reader.animations":"Animations","reader.loadingPage":"Loading page","reader.reloadNl":"Reload via another H@H server (nl)","reader.openNative":"Open native page","reader.downloadPage":"Download / full image","reader.rtlToggle":"RTL mode","reader.safePrefetchNote":"To protect your Image Viewing Limit, prefetch is capped at 1 page ahead and automatically disabled in the Safe anti-ban profile.","reader.viewMode":"Reading mode","reader.modeSingle":"Single","reader.modeDouble":"Double","reader.modeScroll":"Scroll","reader.modeScrollV":"Vertical","reader.modeScrollH":"Horizontal","reader.firstPageSingle":"Cover page single (double mode)","reader.autoWideSingle":"Auto single for wide spreads","reader.offsetToggle":"Shift spread pairing (+1)","reader.lensTitle":"Chrome Lens & Translation","reader.lensEnabled":"Enable Chrome Lens translator","reader.lensTargetLang":"Target language","reader.lensSourceLang":"Source language","reader.lensOcrLang":"OCR language","reader.lensTileLongImages":"Tile long strips (webtoon)","reader.lensMangaMode":"Manga mode (bubble growth)","reader.lensBubbleShape":"Fit text to bubble shape","reader.lensReflowHorizontal":"Reflow horizontal text","reader.lensMangaBoxGrowth":"Bubble width growth","reader.lensMangaMinPx":"Manga min font (px)","reader.lensVerticalText":"Vertical text","reader.lensFitToBox":"Shrink to avoid overlap","reader.lensKeepMinSize":"Keep minimum font size","reader.lensLineSpacing":"Line spacing","reader.lensTextAlign":"Text alignment","reader.lensDrawBackground":"Erase source text","reader.lensEraseMode":"Text erase mode","reader.lensErasePatch":"Patch","reader.lensEraseHull":"Hull","reader.lensEraseBlur":"Blur","reader.lensEraseSolid":"Solid","reader.lensHullPadding":"Hull padding","reader.lensPatchPadding":"Patch padding","reader.lensFillColor":"Fill color (hex)","reader.lensFontFamily":"Font family","reader.lensFontWeight":"Font weight","reader.lensTextColor":"Text color (hex)","reader.lensOutlineColor":"Outline color (hex)","reader.lensOutlineScale":"Outline thickness","reader.lensMinReadablePx":"Min readable size (px)","reader.lensSupersample":"Render sharpness","reader.lensJpegQuality":"Upload JPEG quality","reader.lensMaxSide":"Upload max side (px)","reader.lensPersistCache":"Persist Lens cache (IndexedDB)","reader.lensResetDefaults":"Reset Lens defaults","reader.lensTranslate":"Translate","reader.lensTranslating":"Translating...","reader.lensNoText":"No translatable text found","reader.lensClearCache":"Clear Lens cache","reader.lensCacheCleared":"Lens cache cleared","reader.panel.title":"Translation settings","reader.panel.reset":"Reset","reader.panel.group.manga":"Manga & bubbles","reader.panel.group.paragraphs":"Paragraphs & reflow","reader.panel.group.erasing":"Text erasing","reader.panel.group.text":"Typography & quality","reader.opt.auto":"Auto","reader.opt.on":"On","reader.opt.off":"Off","reader.opt.keep":"Keep vertical","reader.opt.horizontal":"Horizontal","reader.opt.left":"Left","reader.opt.center":"Center","reader.opt.right":"Right","tx.title":"Text Translator (Comments)","tx.provider":"Provider","tx.language":"Target language","tx.fallback":"Fallback chain on error","tx.fallbackOrder":"Fallback order (CSV)","tx.openaiPreset":"OpenAI preset","tx.baseUrl":"API Base URL","tx.apiKey":"API Key","tx.model":"Model","tx.deeplTier":"DeepL tier","tag.copy":"Copy tag","tag.copied":"Tag copied","stylus.title":"No-Flash Preload (Stylus)","stylus.desc":"Eliminates the brief unstyled white flash before Tampermonkey injects on slow connections (1.2s failsafe).","stylus.install":"Install in Stylus","stylus.copyUrl":"Copy URL","settings.example":"Live example","settings.regexExamples":"Quick examples (click to add)","settings.bubblePreview":"Manga bubble preview","settings.bubbleSample":"This is how translated manga speech bubbles will look!","settings.auto":"Auto","comment.translate":"Translate","comment.translating":"Translating...","comment.showOriginal":"Hide translation","comment.translatedTo":"Translated to","comment.translateError":"Translation failed","sp.backToGallery":"Gallery","sp.fitScreen":"Fit","sp.fitWidth":"Width","sp.fitHeight":"Height","sp.fitOriginal":"Original 1:1","sp.toggleStrip":"Toggle gallery strip","sp.similar":"Show galleries with this image","sp.loadMore":"+ More","sp.loadingStrip":"Loading gallery thumbnails..."},kx={"common.close":"Закрыть","common.save":"Сохранить","common.copy":"Копировать","common.copied":"Скопировано","common.restore":"Восстановить","common.retry":"Повторить","common.language":"Язык","common.lang.auto":"Авто","common.lang.ru":"RU","common.lang.en":"EN","common.updateAvailable":"Доступна","common.install":"Обновить","common.upToDate":"Актуальная версия","common.updateFailed":"Ошибка проверки обновлений","menu.open":"Открыть ExDeck Hub","menu.settings":"Настройки и модули","menu.restore":"Восстановить сессию","menu.copyJson":"Копировать JSON","menu.toEH":"Открыть E-Hentai","menu.toEx":"Открыть ExHentai","menu.checkUpdates":"Проверить обновления","auth.title":"ExDeck","auth.moduleName":"Вход и сессия","auth.moduleDesc":"Автовход, защита кук и синк в инкогнито","auth.login":"Логин","auth.password":"Пароль","auth.signIn":"Войти","auth.forum":"Форум","auth.advanced":"Дополнительно","auth.switchAccount":"Сменить аккаунт","auth.sessionActive":"Сессия активна","auth.importLabel":"Импорт (header / JSON / Netscape)","auth.memberId":"Member ID","auth.igneous":"Igneous","auth.passHash":"Pass hash","auth.autoOpen":"Автооткрытие окна","auth.autoReload":"Автообновление страницы","auth.syncEH":"Синк с E-Hentai","auth.syncEx":"Синк с ExHentai","auth.dotOk":"ExDeck: вход выполнен","auth.dotWarn":"ExDeck: нужен вход","auth.status.manual":"Вход выполнен","auth.status.sad_panda":"Сессия истекла","auth.status.missing_credentials":"Нужен вход","auth.status.unauthenticated_page":"Нужен вход","auth.status.igneous_mystery":"Токен отклонён","auth.status.missing_igneous":"Нет токена","auth.msg.enterCreds":"Введите логин и пароль","auth.msg.verifyOnForum":"Нужна проверка на форуме","auth.msg.badCreds":"Неверный логин или пароль","auth.msg.networkError":"Ошибка сети","auth.msg.done":"Готово","auth.msg.doneNoToken":"Вошёл, но токена нет","auth.msg.imported":"Импортировано","auth.msg.rejectedToken":"Отклонён","auth.msg.badId":"Некорректный ID","auth.msg.badHash":"Некорректный hash","auth.msg.badIgneous":"Недопустимый igneous","auth.msg.saved":"Сохранено","auth.msg.restored":"Восстановлено","settings.title":"Настройки ExDeck","settings.btn":"Настройки","settings.openHub":"Настройки и модули","settings.tab.appearance":"Оформление","settings.tab.modules":"Модули","settings.general":"Общие","settings.shadcn.enable":"Тема shadcn/ui","settings.shadcn.preset":"Пресет темы","settings.shadcn.accent":"Акцент","settings.shadcn.radius":"Скругление","settings.dockPos":"Позиция кнопки в углу","settings.dockPos.br":"Снизу справа","settings.dockPos.bl":"Снизу слева","settings.dockPos.tr":"Сверху справа","settings.dockPos.tl":"Сверху слева","settings.preview.title":"Превью","settings.preview.tag":"female:tag","settings.preview.btn":"Кнопка","settings.accent.theme":"По теме","settings.accent.zinc":"Цинк","settings.accent.blue":"Синий","settings.accent.violet":"Фиолетовый","settings.accent.rose":"Розовый","settings.accent.amber":"Янтарный","settings.accent.emerald":"Изумрудный","settings.accent.cyan":"Бирюзовый","settings.radius.sharp":"2px","settings.radius.small":"5px","settings.radius.default":"8px","settings.radius.round":"12px","settings.modules.locked":"Базовый","settings.modules.active":"Вкл","settings.modules.off":"Выкл","settings.modules.hidden":"Скрыт","settings.modules.hide":"Скрыть","settings.modules.show":"Показать","settings.modules.ctrlHint":"Зажми Ctrl, чтобы скрыть или показать модули","settings.modules.hiddenCount":"Скрыто","settings.updates.check":"Проверить обновления","mod.ui.shadcn.name":"Тема shadcn/ui","mod.ui.shadcn.desc":"Редизайн ExHentai с пресетами, акцентами и светлыми темами","mod.search.tagSuggest.name":"Подсказки тегов","mod.search.tagSuggest.desc":"Автодополнение, короткие неймспейсы и закладки тегов","ts.bookmarks":"Закладки","ts.tags":"Теги","ts.loading":"Загрузка...","ts.empty":"Ничего не найдено","ts.error":"Не удалось загрузить теги","ts.pin":"В закладки","ts.unpin":"Убрать из закладок","ts.chipsToggle":"Панель чипов тегов","ts.cacheTtl":"Кэш подсказок","ts.clearCache":"Очистить кэш","ts.cacheCleared":"Кэш тегов очищен","ts.copyBookmarks":"Копировать закладки","ts.chipHint":"Клик: - / ~ · Средняя кнопка: удалить","settings.tab.filters":"Фильтры и история","settings.tab.tools":"Инструменты","settings.fullWidth":"Во всю ширину экрана","settings.adsBeGone":"Скрыть рекламу (iframe)","mod.gallery.tracker.name":"Трекер и фильтры","mod.gallery.tracker.desc":"История просмотров, скрытые галереи, regex-фильтры и превью тегов","mod.gallery.autopager.name":"Автоподгрузка и Perks","mod.gallery.autopager.desc":"Бесконечная лента, ленивые миниатюры с паузой на комменты, полная ширина","mod.gallery.enhancer.name":"Улучшатель страниц","mod.gallery.enhancer.desc":"Быстрое избранное, попапы, magnet, превью, MPV и горячие клавиши","mod.reader.comic.name":"Читалка манги","mod.reader.comic.desc":"Полноэкранный ридер: 1/2 страницы, вертикальный режим, RTL/LTR, зум и фильтры","mod.favorites.export.name":"Экспорт избранного","mod.favorites.export.desc":"Сбор и выгрузка избранного в TXT, JSON и CSV","tracker.visited":"Просмотрено","tracker.hidden":"Скрыто","tracker.downloaded":"Скачано","tracker.hideVisited":"Скрыть просм.","tracker.showVisited":"Показать просм.","tracker.showHidden":"Показать скрытые","tracker.hideHidden":"Спрятать скрытые","tracker.filtersOn":"Фильтры вкл","tracker.filtersOff":"Фильтры выкл","tracker.history":"История","tracker.batchOpen":"Открыть пачку","tracker.softHide":"Мягкое скрытие (затемнение вместо удаления)","tracker.filtersEnabled":"Включить фильтры на клиенте","tracker.tagPreview":"Превью тегов при наведении","tracker.minPages":"Минимум страниц","tracker.minRating":"Минимальный рейтинг","tracker.titleRegex":"Regex по названию (по строке)","tracker.uploaderRegex":"Regex по автору (по строке)","tracker.tagRegex":"Regex по тегам (по строке)","tracker.never":"Не открывалось","tracker.hide":"Скрыть","tracker.unhide":"Показать","tracker.delete":"Удалить","tracker.export":"Экспорт","tracker.import":"Импорт","tracker.clear":"Очистить","tracker.openHistory":"Открыть историю","tracker.noRecords":"Записей пока нет","tracker.emptyTitle":"Пусто","tracker.hiddenCount":"Скрыто на странице","tracker.batchOpened":"Открыто галерей","tracker.imported":"Импортировано записей","tracker.cleared":"Список очищен","ap.infiniteList":"Бесконечная прокрутка списков","ap.moreThumbs":"Догрузка миниатюр на странице галереи","ap.commentPause":"Пауза миниатюр при переходе к комментам","ap.prefetchNext":"Предзагрузка следующей страницы","ap.liveUrl":"Обновлять URL при прокрутке","ap.maxPages":"Макс. страниц (0 = без лимита)","ap.page":"Страница","ap.loading":"Загрузка...","ap.paused":"Пауза","ap.done":"Конец","ap.pause":"Пауза","ap.resume":"Продолжить","ap.comments":"Комментарии","ap.top":"Наверх","ap.bottom":"Вниз","ap.prev":"Назад","ap.next":"Далее","ap.loadMore":"Загрузить ещё","enh.quickFav":"Быстрое избранное","enh.betterPopups":"Встроенные попапы (архив, торренты, избранное)","enh.copyMagnet":"Кнопка Magnet для торрентов","enh.quickTorrent":"Сразу качать единственный торрент","enh.torrentTableActions":"Кнопки скачивания и Magnet в таблице торрентов","enh.torrentColActions":"Действия","enh.torrentDl":".torrent","enh.torrentTableToggle":"Кнопки в таблице","enh.jpTitle":"Японский заголовок вкладки","enh.hoverPreview":"Превью миниатюр при наведении","enh.commentLinks":"Кликабельные ссылки в комментариях","enh.altRating":"Рейтинг избранное/оценки","enh.jumpButtons":"Кнопки Вверх / Вниз","enh.openNewTab":"Открывать галереи в новой вкладке","enh.improvedNav":"Доп. ссылки в верхнем меню","enh.dawnReward":"Ежедневная награда Dawn","enh.keyNav":"Навигация клавишами (J/K, стрелки)","enh.mpv":"Улучшения MPV-ридера","enh.galleryTagSearch":"Alt+клик по тегу для поиска","enh.favTitle":"В избранное","enh.favNote":"Заметка (необязательно)","enh.favRemove":"Удалить из избранного","enh.favSaved":"Избранное обновлено","enh.favFailed":"Ошибка избранного","enh.magnet":"Magnet","enh.archive":"Архив","enh.torrents":"Торренты","enh.forums":"Форум","enh.wiki":"Вики","enh.switchEH":"E-Hentai","enh.switchEX":"ExHentai","enh.fitHeight":"По высоте","enh.fitWidth":"По ширине","enh.commentHideUsers":"Скрыть комменты от (CSV)","enh.commentHideKeywords":"Скрыть комменты со словами (CSV)","enh.dawnCollected":"Награда Dawn проверена","enh.archiveBtn":"A","enh.tierMasterwork":"Шедевр","enh.tierExcellent":"Отлично","enh.tierGood":"Хорошо","enh.tierAverage":"Средне","enh.tierLow":"Низкий","reader.launch":"Читать мангу","reader.open":"Открыть ридер","reader.fitScreen":"Вписать в экран","reader.fitOriginal":"Оригинал","reader.mode":"Режим чтения","reader.mode.single":"1 стр.","reader.mode.double":"Разворот","reader.mode.auto":"Авто","reader.mode.vertical":"Лента","reader.dir":"Направление","reader.dir.rtl":"RTL","reader.dir.ltr":"LTR","reader.fit":"Масштаб","reader.fit.contain":"Вписать","reader.fit.width":"По ширине","reader.fit.height":"По высоте","reader.fit.original":"100%","reader.preload":"Предзагрузка стр.","reader.pageFill":"Сдвиг разворота","reader.filters":"Фильтры","reader.brightness":"Яркость","reader.contrast":"Контраст","reader.saturate":"Насыщенность","reader.autoScroll":"Автопрокрутка","reader.fullscreen":"Полный экран","reader.reload":"Перезагрузить","reader.jumpPrompt":"Перейти на страницу","reader.errorRetry":"Ошибка загрузки — нажмите для повтора","reader.quota509":"Достигнут лимит просмотров (509)","reader.resume":"Продолжить со стр.","fav.exportBtn":"Экспорт избранного","fav.title":"Экспорт всего избранного","fav.start":"Старт","fav.stop":"Стоп","fav.delay":"Пауза (мс)","fav.hideTable":"Скрыть таблицу во время сбора","fav.toggleTitles":"Заголовки вкл/выкл","fav.downloadTxt":"TXT","fav.downloadJson":"JSON","fav.downloadCsv":"CSV","fav.idle":"Готово к сбору с текущей страницы","fav.running":"Сбор","fav.stopped":"Остановлено","fav.done":"Готово","fav.warnOffset":"Внимание: сбор пойдёт с текущей страницы","fav.noHits":"На странице нет избранного","fav.items":"шт.","fav.pages":"стр.","antiban.title":"Антибан и лимиты","antiban.profile":"Профиль запросов","antiban.profile.safe":"Осторожный","antiban.profile.balanced":"Баланс","antiban.profile.fast":"Быстрый","antiban.status":"Статус","antiban.ok":"ОК","antiban.cooldown":"Пауза","antiban.reset":"Сбросить","antiban.toast":"Лимит запросов — пауза для защиты от бана","ap.delayMs":"Пауза между стр. (мс)","mod.app.shell.name":"SPA-навигация","mod.app.shell.desc":"Мгновенные переходы с LRU-кэшем (0 запросов на Назад/Вперёд)","shell.refresh":"Обновить страницу (без кэша)","shell.clearCache":"Очистить кэш страниц","shell.cacheCleared":"Кэш страниц очищен","settings.tab.general":"Общие и модули","settings.tab.shell":"SPA-навигация","settings.tab.tagSuggest":"Подсказки тегов","settings.tab.tracker":"Трекер и фильтры","settings.tab.autopager":"Автоподгрузка","settings.tab.enhancer":"Улучшатель страниц","settings.tab.favExport":"Экспорт избранного","tracker.showBar":"Показывать панель трекера","tracker.selectMode":"Выбор","tracker.openSelected":"Открыть выбранные","tracker.hideSelected":"Скрыть выбранные","tracker.showRelativeTime":"Показывать время просмотра","ts.bookmarksManage":"Сохранённые закладки","ts.importBookmarks":"Импорт закладок (JSON)","ts.noBookmarks":"Закладок пока нет (нажмите Alt+B в поиске)","enh.hoverDelayMs":"Задержка превью (мс)","mod.gallery.reader.name":"Просмотрщик (Lightbox)","mod.gallery.reader.desc":"Встроенный ридер на pinus-ui-kit с листанием колесом, ленивым showpage и антибан-префетчем","settings.tab.reader":"Просмотрщик","reader.openBtn":"Читать","reader.resumeBtn":"Продолжить со стр.","reader.lightboxBtn":"Lightbox","reader.interceptThumbs":"Открывать превью галереи в Lightbox","reader.wheelPaging":"Листание колесом мыши","reader.wheelAction":"Колесо мыши","reader.wheelZoom":"Зум","reader.wheelPage":"Страницы","reader.wheelToggleHint":"Колесо: Зум (Shift+колесо листает) / Страницы (Ctrl+колесо зумит)","reader.rtl":"Справа налево (Манга)","reader.prefetchNext":"Префетч след. стр. (0 в Safe)","reader.cacheImages":"Кэшировать изображения (IndexedDB)","reader.clearImageCache":"Очистить кэш изображений","reader.imageCacheCleared":"Кэш изображений очищен","reader.showThumbnails":"Показывать ленту превью","reader.animations":"Анимации","reader.loadingPage":"Загрузка стр.","reader.reloadNl":"Сменить сервер H@H (nl)","reader.openNative":"Открыть нативную страницу","reader.downloadPage":"Скачать / оригинал","reader.rtlToggle":"Режим RTL","reader.safePrefetchNote":"Чтобы не расходовать Image Viewing Limit, префетч ограничен 1 страницей вперёд и автоматически отключается в профиле Safe.","reader.viewMode":"Режим чтения","reader.modeSingle":"Одна","reader.modeDouble":"Разворот","reader.modeScroll":"Лента","reader.modeScrollV":"Верт. лента","reader.modeScrollH":"Гориз. лента","reader.firstPageSingle":"Обложка отдельно (в развороте)","reader.autoWideSingle":"Широкие сканы одной страницей","reader.offsetToggle":"Сдвиг пары (+1)","reader.lensTitle":"Переводчик Chrome Lens","reader.lensEnabled":"Включить переводчик Chrome Lens","reader.lensTargetLang":"Целевой язык","reader.lensSourceLang":"Исходный язык","reader.lensOcrLang":"Язык OCR","reader.lensTileLongImages":"Нарезка длинных стрипов (webtoon)","reader.lensMangaMode":"Режим манги (увеличение облаков)","reader.lensBubbleShape":"Вписывать в форму облака","reader.lensReflowHorizontal":"Перевёрстка гориз. текста","reader.lensMangaBoxGrowth":"Расширение облака","reader.lensMangaMinPx":"Мин. шрифт манги (px)","reader.lensVerticalText":"Вертикальный текст","reader.lensFitToBox":"Уменьшать, чтобы не наезжало","reader.lensKeepMinSize":"Держать мин. размер шрифта","reader.lensLineSpacing":"Межстрочный интервал","reader.lensTextAlign":"Выравнивание текста","reader.lensDrawBackground":"Стирать исходный текст","reader.lensEraseMode":"Режим затирания текста","reader.lensErasePatch":"Патч","reader.lensEraseHull":"Контур (Hull)","reader.lensEraseBlur":"Блюр","reader.lensEraseSolid":"Заливка","reader.lensHullPadding":"Отступ контура (Hull)","reader.lensPatchPadding":"Отступ патча","reader.lensFillColor":"Цвет заливки (hex)","reader.lensFontFamily":"Шрифт","reader.lensFontWeight":"Толщина шрифта","reader.lensTextColor":"Цвет текста (hex)","reader.lensOutlineColor":"Цвет обводки (hex)","reader.lensOutlineScale":"Толщина обводки","reader.lensMinReadablePx":"Мин. читаемый размер (px)","reader.lensSupersample":"Чёткость рендера","reader.lensJpegQuality":"Качество JPEG при загрузке","reader.lensMaxSide":"Макс. сторона при загрузке (px)","reader.lensPersistCache":"Кэш Lens на диске (IndexedDB)","reader.lensResetDefaults":"Сбросить настройки Lens","reader.lensTranslate":"Перевести","reader.lensTranslating":"Перевод...","reader.lensNoText":"Текст для перевода не найден","reader.lensClearCache":"Очистить кэш Lens","reader.lensCacheCleared":"Кэш Lens очищен","reader.panel.title":"Настройки перевода","reader.panel.reset":"Сброс","reader.panel.group.manga":"Манга и облака","reader.panel.group.paragraphs":"Абзацы и перевёрстка","reader.panel.group.erasing":"Затирание текста","reader.panel.group.text":"Типографика и качество","reader.opt.auto":"Авто","reader.opt.on":"Вкл","reader.opt.off":"Выкл","reader.opt.keep":"Оставить верт.","reader.opt.horizontal":"Горизонтально","reader.opt.left":"Слева","reader.opt.center":"По центру","reader.opt.right":"Справа","tx.title":"Переводчик текста (Комментарии)","tx.provider":"Провайдер","tx.language":"Целевой язык","tx.fallback":"Резервные провайдеры при ошибке","tx.fallbackOrder":"Порядок резервных (CSV)","tx.openaiPreset":"Пресет OpenAI","tx.baseUrl":"API Base URL","tx.apiKey":"API Key","tx.model":"Модель","tx.deeplTier":"Тариф DeepL","tag.copy":"Копировать тег","tag.copied":"Тег скопирован","stylus.title":"Предзагрузка без мигания (Stylus)","stylus.desc":"Убирает короткое мигание старого интерфейса до загрузки Tampermonkey (страховка 1.2с).","stylus.install":"Установить в Stylus","stylus.copyUrl":"Копировать URL","settings.example":"Живой пример","settings.regexExamples":"Быстрые примеры (клик для вставки)","settings.bubblePreview":"Предпросмотр облака манги","settings.bubbleSample":"Так будет выглядеть переведённый текст в облаке манги!","settings.auto":"Авто","comment.translate":"Перевести","comment.translating":"Перевод...","comment.showOriginal":"Скрыть перевод","comment.translatedTo":"Перевод на","comment.translateError":"Ошибка перевода","sp.backToGallery":"К галерее","sp.fitScreen":"В экран","sp.fitWidth":"Ширина","sp.fitHeight":"Высота","sp.fitOriginal":"Оригинал 1:1","sp.toggleStrip":"Показать / скрыть ленту превью","sp.similar":"Найти галереи с этой картинкой","sp.loadMore":"+ Ещё","sp.loadingStrip":"Загрузка превью галереи..."},pd="core.lang",Yi=new Set;function hd(){const e=Mt(pd,"auto");return e==="ru"||e==="en"?e:"auto"}function Xi(e=hd()){return e==="ru"||e==="en"?e:(typeof navigator<"u"&&navigator.language||"en").toLowerCase().startsWith("ru")?"ru":"en"}function Px(e){St(pd,e);for(const t of Yi)try{t()}catch{}try{Dg()}catch{}}function no(e){return Yi.add(e),()=>Yi.delete(e)}function p(e,t){return Xi(t)==="ru"?kx[e]:wx[e]}let fd=!1;function Sx(){fd||(fd=!0,Of({prefix:"ehx",strings:{close:()=>p("common.close"),dismiss:()=>p("common.close")},container:()=>document.documentElement}),$g("dark"))}const mn=new Map,On=[],Ji=[],Zi=new Set;function Cx(){for(const e of Zi)try{e()}catch{}}function gd(e){return Zi.add(e),()=>Zi.delete(e)}function Ex(e){const t=new Map(e.map(i=>[i.id,i])),n=new Map,r=new Map;for(const i of e)n.set(i.id,0),r.set(i.id,[]);for(const i of e){const s=new Set([...i.requires??[],...i.after??[]]);for(const l of s)!t.has(l)||l===i.id||(r.get(l)?.push(i.id),n.set(i.id,(n.get(i.id)??0)+1))}const o=[];for(const i of e)(n.get(i.id)??0)===0&&o.push(i.id);const a=[];for(;o.length>0;){const i=o.shift();if(i){a.push(i);for(const s of r.get(i)??[]){const l=(n.get(s)??0)-1;n.set(s,l),l===0&&o.push(s)}}}for(const i of e)a.includes(i.id)||a.push(i.id);return a}function Tx(e){mn.clear(),On.length=0;for(const t of e){const n=t.locked?!0:It(t.id,"enabled",t.defaultEnabled);mn.set(t.id,{module:t,enabled:n,setupDone:!1,mounted:!1,cleanups:[]})}On.push(...Ex(e))}function Lx(){return On.map(e=>mn.get(e)).filter(e=>!!e).map(e=>({id:e.module.id,name:e.module.name(),description:e.module.description?e.module.description():"",enabled:e.enabled,locked:!!e.module.locked}))}function sn(e){return mn.get(e)?.enabled??!1}function md(e,t,n){return e.sites&&!e.sites.includes(t)?!1:e.pages==="any"?!0:e.pages.includes(n)}function Qi(e,t,n){return{moduleId:e.module.id,site:t,page:n,onCleanup(r){e.cleanups.push(r)}}}function Pr(e,t,n){try{n()}catch(r){Mf(e,`${t} failed`,r)}}function $x(){const e=ft(),t=cr();for(const n of On){const r=mn.get(n);!r||!r.enabled||md(r.module,e,t)&&r.module.early&&Pr(n,"early",()=>r.module.early?.())}}function es(e){const t=ft(),n=e??cr();for(const r of On){const o=mn.get(r);if(!o)continue;const a=o.enabled&&md(o.module,t,n);if(a&&!o.mounted){if(o.module.styles){const s=typeof o.module.styles=="function"?o.module.styles():o.module.styles;s.trim()&&bt(`ehx-mod-${r}`,s)}const i=Qi(o,t,n);!o.setupDone&&o.module.setup&&(Pr(r,"setup",()=>o.module.setup?.(i)),o.setupDone=!0),o.module.mount&&Pr(r,"mount",()=>o.module.mount?.(i)),o.mounted=!0}else if(a&&o.mounted&&o.module.update){const i=Qi(o,t,n);Pr(r,"update",()=>o.module.update?.(i))}else!a&&o.mounted&&xd(o,t,n)}}function xd(e,t,n){for(;e.cleanups.length>0;){const r=e.cleanups.pop();r&&Pr(e.module.id,"cleanup",r)}if(e.module.unmount){const r=Qi(e,t,n);Pr(e.module.id,"unmount",()=>e.module.unmount?.(r))}e.mounted=!1}function _d(e){const t=ft(),n=e??cr();for(let r=On.length-1;r>=0;r-=1){const o=On[r];if(!o)continue;const a=mn.get(o);!a||!a.mounted||a.module.persistent||xd(a,t,n)}}function Ax(e){_d(e),es(e),ua()}function bd(e,t){const n=mn.get(e);!n||n.module.locked||(n.enabled=t,Ct(e,"enabled",t),es(),ua(),Cx())}function ua(){for(;Ji.length>0;)Af(Ji.pop()??null);for(const e of On){const t=mn.get(e);if(!(!t||!t.enabled||!t.module.menuCommands))for(const n of t.module.menuCommands())Ji.push($f(n.label(),()=>void n.action()))}}const ts="core.updateCache.v1",Mx=1440*60*1e3,Nx="https://api.github.com/repos/bropines/exhentai-auth-userscript/releases/latest",pa="https://github.com/bropines/exhentai-auth-userscript/releases/latest/download/exdeck.user.js";function vd(e){return e.trim().replace(/^v/i,"").split(".").map(t=>Number.parseInt(t,10)||0)}function Ix(e,t){const n=vd(e),r=vd(t),o=Math.max(n.length,r.length);for(let a=0;a<o;a+=1){const i=n[a]??0,s=r[a]??0;if(i!==s)return i>s}return!1}function ns(e,t){return{currentVersion:t,latestVersion:e.latestVersion,hasUpdate:Ix(e.latestVersion,t),downloadUrl:e.downloadUrl||pa,releaseUrl:e.releaseUrl||pa}}function zx(e="2.1.0"){const t=Mt(ts,null);return!t||typeof t.checkedAt!="number"?null:ns(t,e)}async function rs(e=!1,t="2.1.0"){const n=Mt(ts,null);if(!e&&n&&typeof n.checkedAt=="number"&&Date.now()-n.checkedAt<Mx)return ns(n,t);try{const r=await Kt({method:"GET",url:Nx,headers:{Accept:"application/vnd.github+json"},withCredentials:!1,timeout:1e4});if(r.status!==200)return null;const o=JSON.parse(r.responseText),a=(o.tag_name??"").replace(/^v/i,"").trim();if(!a)return null;const i=o.assets?.find(l=>l.name==="exdeck.user.js")??o.assets?.find(l=>l.name==="exhentai-auth.user.js"),s={checkedAt:Date.now(),latestVersion:a,downloadUrl:i?.browser_download_url||pa,releaseUrl:o.html_url||pa};return St(ts,s),ns(s,t)}catch{return null}}const ha=new Map;function os(e,t){return ha.set(e,t),()=>{ha.get(e)===t&&ha.delete(e)}}function as(e){for(const[t,n]of ha)if(t!==e)try{n()}catch{}}const Rx={safe:{pageIntervalMs:2e3,apiIntervalMs:600,jitterMaxMs:500,maxPerMinute:18,maxConcurrent:1},balanced:{pageIntervalMs:1200,apiIntervalMs:450,jitterMaxMs:350,maxPerMinute:28,maxConcurrent:1},fast:{pageIntervalMs:750,apiIntervalMs:300,jitterMaxMs:200,maxPerMinute:40,maxConcurrent:1}},yd="core.queue.profile",wd="core.queue.lastReqTs",kd="core.queue.reqWindow",is="core.queue.cooldownUntil",ss="core.queue.strikeState",Pd=6e4,Dx=15*6e4,Ox=6e4,Bx=3e5,Hx=15e3;class ln extends Error{retryAfterMs;constructor(t,n){const r=Math.max(1,Math.ceil(t/1e3));super(n??`Rate limited by server (retry after ${r}s)`),this.name="RateLimitError",this.retryAfterMs=Math.max(0,t)}}const Fx=/Your IP address has been temporarily banned|This IP address has been temporarily banned|excessive pageloads|excessive request rate|opening pages too fast|temporarily banned|509\.gif|Image Viewing Limit|slow down/i,Jn=[],ls=new Set;let cs=0,Ux=0,Sd=0,ro=null,Cd=0;function Ed(e){return e==="safe"||e==="balanced"||e==="fast"}function fa(){const e=Mt(yd,"balanced");return Ed(e)?e:"balanced"}function qx(e){Ed(e)&&(St(yd,e),ds(),ao())}function Td(){return Rx[fa()]}function jx(e){return e.length<6e3&&Fx.test(e)}function Wx(e,t){return e===429||e===503||e===509||jx(t)}function Ld(e){const t=Mt(kd,[]);if(!Array.isArray(t))return[];const n=e-Pd;return t.filter(r=>typeof r=="number"&&Number.isFinite(r)&&r>n).sort((r,o)=>r-o)}function Kx(e){Sd=e,St(wd,e);const t=Ld(e);t.push(e),St(kd,t)}function Vx(){const e=Mt(is,0);return typeof e=="number"&&Number.isFinite(e)?e:0}function oo(){const e=Vx()-Date.now();return e>0?e:0}function Et(){return oo()>0}function ds(){for(const e of ls)try{e()}catch{}}function us(e){return ls.add(e),()=>{ls.delete(e)}}function $d(){ro!==null&&(clearTimeout(ro),ro=null)}function Ad(e){for($d();Jn.length>0;)Jn.shift()?.reject(e)}function Gx(e){const t=Date.now();if(t-Cd<Hx)return;Cd=t;const n=Math.max(1,Math.ceil(e/1e3));Kl("queue",`Rate limit detected — pausing requests for ${n}s`);try{ke({title:`${p("antiban.toast")} (${n}s)`,variant:"destructive",duration:6e3})}catch{}}function Yx(e){const t=Date.now();let n;{const o=Mt(ss,{}),a=typeof o?.count=="number"&&Number.isFinite(o.count)?o.count:0,i=typeof o?.lastAt=="number"&&Number.isFinite(o.lastAt)?o.lastAt:0,s=t-i>Dx?1:a+1;St(ss,{count:s,lastAt:t}),n=Math.min(Bx,Ox*2**(s-1))}St(is,t+n);const r=new ln(n);return Ad(r),ds(),Gx(n),n}function Xx(){St(is,0),St(ss,{count:0,lastAt:0}),ds(),ao()}function Md(e){$d(),ro=setTimeout(()=>{ro=null,ao()},Math.max(10,e))}function ao(){if(Jn.length===0)return;const e=oo();if(e>0){Ad(new ln(e));return}const t=Td();if(cs>=t.maxConcurrent)return;const n=Date.now(),r=Ld(n);if(r.length>=t.maxPerMinute&&r[0]!==void 0){const c=r[0]+Pd-n+150;if(c>0){Md(c);return}}Jn.sort((c,u)=>u.priority-c.priority||c.seq-u.seq);const o=Jn[0];if(!o)return;const a=Mt(wd,0),i=Math.max(Sd,typeof a=="number"&&Number.isFinite(a)?a:0),s=o.opts.kind==="api"?t.apiIntervalMs:t.pageIntervalMs,l=Math.max(0,s+o.jitterMs-(n-i));if(l>0){Md(l);return}Jn.shift(),cs+=1,Kx(n),Kt({method:o.opts.method??"GET",url:o.opts.url,headers:o.opts.headers,data:o.opts.data,withCredentials:o.opts.withCredentials??!0,timeout:o.opts.timeout??15e3}).then(c=>{const u=c.responseText||"";if(Wx(c.status,u)){const d=Yx(),h=Math.max(1,Math.ceil(d/1e3)),g=c.status>=400?`Rate limited by server (HTTP ${c.status}, retry after ${h}s)`:void 0;o.reject(new ln(d,g));return}o.resolve({status:c.status,text:u,finalUrl:c.finalUrl||o.opts.url})}).catch(c=>{o.reject(c instanceof Error?c:new Error("Request failed"))}).finally(()=>{cs-=1,ao()})}function ut(e){const t=oo();if(t>0)return Promise.reject(new ln(t));const n=Td(),r=n.jitterMaxMs>0?Math.floor(Math.random()*n.jitterMaxMs):0;return new Promise((o,a)=>{Jn.push({opts:e,priority:e.priority??5,seq:++Ux,jitterMs:r,resolve:o,reject:a}),ao()})}function cn(e){return new DOMParser().parseFromString(e,"text/html")}const Nd=20,Jx=300*1e3,Zx=900*1e3,ps="ehx-nav-progress",Qx=new Set(["galleryList","favorites","galleryDetail","torrents","toplist","ehPage","uconfig","mytags"]);class e_{constructor(t=Nd){this.maxEntries=t}map=new Map;get(t,n=Date.now()){const r=this.map.get(t);if(!r)return null;const o=r.page==="galleryDetail"?Zx:Jx;return n-r.cachedAt>o?(this.map.delete(t),null):(this.map.delete(t),this.map.set(t,r),r)}put(t){for(this.map.delete(t.url),this.map.set(t.url,t);this.map.size>this.maxEntries;){const n=this.map.keys().next().value;if(n===void 0)break;this.map.delete(n)}}updateScroll(t,n){const r=this.map.get(t);r&&(r.scrollY=n)}delete(t){return this.map.delete(t)}clear(){this.map.clear()}get size(){return this.map.size}}const io=new e_(Nd),ga=new Set;let so=0;function t_(){return io.size}function n_(){io.clear()}function Id(e,t){try{const n=t??(typeof location<"u"?location.href:void 0),r=n?new URL(e,n):new URL(e);return r.hash="",r.toString()}catch{return null}}function Sr(e,t){const n=typeof location<"u"?location:void 0;if(!n)return!1;let r;try{r=new URL(e,n.origin+n.pathname+n.search)}catch{return!1}if(r.protocol!=="https:"||r.origin!==n.origin)return!1;const o=ft(r.hostname);if(o!=="exhentai"&&o!=="ehentai"||Gl({pathname:r.pathname})||/[?&](?:inline_set=|logout\b|act=Login\b)/i.test(r.search))return!1;const a=cr({hostname:r.hostname,pathname:r.pathname,search:r.search});return Qx.has(a)}function ma(e){let t=document.getElementById(ps);e?(t||(t=document.createElement("div"),t.id=ps,t.setAttribute("data-ehx-persist","1"),t.style.cssText="position:fixed;top:0;left:0;height:2px;width:0;z-index:2147483640;background:var(--ehx-primary,#3b82f6);transition:width 220ms ease,opacity 180ms ease;pointer-events:none;",document.documentElement.appendChild(t)),t.style.opacity="1",t.style.width="30%",requestAnimationFrame(()=>{t&&(t.style.width="78%")})):t&&(t.style.width="100%",t.style.opacity="0",setTimeout(()=>{t&&t.style.opacity==="0"&&(t.style.width="0")},220))}function r_(e){return!!(/kokomade|sadpanda/i.test(e)&&e.length<4e3||/bounce_login\.php/i.test(e)&&!/id="nb"/i.test(e))}function o_(e,t,n){const r=[],o=[];for(const i of Array.from(t.querySelectorAll("script"))){const s=i.getAttribute("src");if(s){try{const c=new URL(s,e).toString();c.includes("/z/")&&r.push(c)}catch{}continue}const l=i.textContent?.trim()??"";l&&(l.includes("messageID")||l.includes("__ehxUserscriptLoaded")||l.length>25e3||o.push(l))}const a=t.body.cloneNode(!0);for(const i of Array.from(a.querySelectorAll('script, #ehx-root, [data-ehx-persist="1"]')))i.remove();return{url:e,title:t.title,bodyHtml:a.innerHTML,page:n,scrollY:0,cachedAt:Date.now(),scripts:r,inlineScripts:o}}function a_(){for(const e of Array.from(document.querySelectorAll("script[src]")))e.src&&ga.add(e.src)}async function i_(e){ga.has(e)||(ga.add(e),await new Promise(t=>{const n=document.createElement("script");n.src=e,n.async=!1,n.onload=()=>t(),n.onerror=()=>{ga.delete(e),t()},(document.head??document.documentElement).appendChild(n)}))}async function s_(e){for(const n of e.scripts)await i_(n);if(e.inlineScripts.some(n=>n.includes("rangebar"))){const n=document.getElementById("rangebar");n&&(n.textContent="")}for(const n of e.inlineScripts)try{const r=document.createElement("script");r.textContent=n,document.body.appendChild(r),r.remove()}catch(r){Kl("nav",`inline script hydration skipped: ${String(r)}`)}if(e.page==="mytags"){const n=window;try{n.jscolor?.install?.()}catch{}}}function l_(e){const t=document.body;if(!t)return;const n=[];for(const a of Array.from(t.childNodes))a instanceof HTMLElement&&(a.id==="ehx-root"||a.getAttribute("data-ehx-persist")==="1")||n.push(a);for(const a of n)t.removeChild(a);const r=document.createElement("template");r.innerHTML=e;const o=document.getElementById("ehx-root");o&&o.parentNode===t?t.insertBefore(r.content,o):t.appendChild(r.content)}function c_(){typeof document>"u"||!document.body||a_()}async function lo(e,t={}){const n=Id(e);if(!n||!Sr(n))return location.href=e,!1;const r=Id(location.href);r&&io.updateScroll(r,window.scrollY);const o=++so;let a=t.forceRefresh?null:io.get(n);if(!a){ma(!0);try{const i=await ut({method:"GET",url:n,priority:15,kind:"page",timeout:2e4});if(o!==so)return!1;if(i.status<200||i.status>=300||r_(i.text))return ma(!1),location.href=e,!1;const s=cn(i.text),l=new URL(n),c=cr({hostname:l.hostname,pathname:l.pathname,search:l.search});a=o_(n,s,c),io.put(a)}catch(i){return o!==so?!1:(ma(!1),i instanceof ln?(ke({title:p("antiban.toast"),variant:"destructive"}),!1):(location.href=e,!1))}ma(!1)}return o!==so||(_d(),t.pushState!==!1&&history.pushState({ehxSpa:!0,url:n},a.title,e),document.title=a.title,l_(a.bodyHtml),await s_(a),o!==so)?!1:(Ax(a.page),t.restoreScroll?window.scrollTo({top:a.scrollY,behavior:"auto"}):window.scrollTo({top:0,behavior:"auto"}),window.dispatchEvent(new CustomEvent("ehx:soft-nav",{detail:{url:n,page:a.page}})),!0)}function d_(){c_();const e=r=>{if(r.defaultPrevented||r.button!==0||r.ctrlKey||r.metaKey||r.shiftKey||r.altKey)return;const a=r.target?.closest("table.ptt td, table.ptb td");if(!a||a.classList.contains("ptds")||a.classList.contains("ptdd"))return;const i=a.querySelector("a[href]");i&&Sr(i.href)&&(r.preventDefault(),r.stopImmediatePropagation(),lo(i.href,{pushState:!0}))},t=r=>{if(r.defaultPrevented||r.button!==0||r.ctrlKey||r.metaKey||r.shiftKey||r.altKey)return;const a=r.target?.closest("a[href]");if(!a||a.hasAttribute("download")||a.target&&a.target!=="_self")return;const i=a.getAttribute("onclick")?.trim()??"";if(i&&!/^return\s+false;?$/i.test(i))return;const s=a.getAttribute("href")??"";if(!(!s||s.startsWith("#")||/^javascript:/i.test(s))&&Sr(a.href)){try{const l=new URL(a.href);if(l.hash&&l.origin===location.origin&&l.pathname===location.pathname&&l.search===location.search)return}catch{return}r.preventDefault(),lo(a.href,{pushState:!0})}},n=()=>{Sr(location.href)?lo(location.href,{pushState:!1,restoreScroll:!0}):location.reload()};return document.addEventListener("click",e,!0),document.addEventListener("click",t),window.addEventListener("popstate",n),()=>{document.removeEventListener("click",e,!0),document.removeEventListener("click",t),window.removeEventListener("popstate",n),document.getElementById(ps)?.remove()}}const Ae=":where(:not(#ehx-root, #ehx-root *, .ehx-scope, .ehx-scope *, .ehx-tokens, .ehx-tokens *))",u_=`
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

a${Ae} {
  color: var(--ehx-link);
  text-decoration: none;
  transition: color 150ms ease, opacity 150ms ease;
}

a${Ae}:hover {
  text-decoration: underline;
  text-underline-offset: 3px;
}

hr${Ae} {
  border: none;
  border-top: 1px solid var(--ehx-border);
  margin: 14px 0;
}

input${Ae}:not([type="checkbox"]):not([type="radio"]):not([type="submit"]):not([type="button"]):not([type="reset"]):not([type="image"]):not([type="file"]),
select${Ae},
textarea${Ae} {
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

input[type="file"]${Ae} {
  color: var(--ehx-foreground);
  font-family: var(--ehx-font);
  font-size: 12px;
}

input[type="file"]${Ae}::file-selector-button {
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

input[type="file"]${Ae}::file-selector-button:hover {
  background-color: var(--ehx-accent);
  border-color: var(--ehx-ring);
}

select${Ae} {
  appearance: none;
  -webkit-appearance: none;
  padding: 6px 28px 6px 10px;
  background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='12' height='12' viewBox='0 0 24 24' fill='none' stroke='%23a1a1aa' stroke-width='2.2' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpath d='m6 9 6 6 6-6'/%3E%3C/svg%3E");
  background-repeat: no-repeat;
  background-position: right 8px center;
  background-size: 12px 12px;
  cursor: pointer;
}

select${Ae} option,
select${Ae} optgroup {
  background-color: var(--ehx-popover);
  color: var(--ehx-popover-foreground);
}

input${Ae}:not([type="checkbox"]):not([type="radio"]):not([type="submit"]):not([type="button"]):not([type="reset"]):not([type="image"]):not([type="file"]):hover,
select${Ae}:hover,
textarea${Ae}:hover {
  border-color: var(--ehx-ring) !important;
  background-color: var(--ehx-background) !important;
}

input${Ae}:not([type="checkbox"]):not([type="radio"]):not([type="submit"]):not([type="button"]):not([type="reset"]):not([type="image"]):not([type="file"]):focus,
select${Ae}:focus,
textarea${Ae}:focus {
  border-color: var(--ehx-ring) !important;
  background-color: var(--ehx-background) !important;
  box-shadow: 0 0 0 2px color-mix(in srgb, var(--ehx-ring) 25%, transparent);
}

input${Ae}:disabled,
select${Ae}:disabled,
textarea${Ae}:disabled {
  opacity: 0.5;
  cursor: not-allowed;
}

input${Ae}::placeholder,
textarea${Ae}::placeholder {
  color: var(--ehx-muted-foreground);
}

input[type="checkbox"]${Ae},
input[type="radio"]${Ae} {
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

input[type="checkbox"]${Ae} {
  border-radius: 4px;
}

input[type="radio"]${Ae} {
  border-radius: 9999px;
}

input[type="checkbox"]${Ae}:checked {
  background-color: var(--ehx-primary);
  border-color: var(--ehx-primary);
  background-image: var(--ehx-check);
  background-repeat: no-repeat;
  background-position: center;
  background-size: 12px 12px;
}

input[type="radio"]${Ae}:checked {
  border-color: var(--ehx-primary);
  background-image: radial-gradient(circle, var(--ehx-primary) 0 4px, transparent 4.5px);
  background-repeat: no-repeat;
  background-position: center;
}

input[type="checkbox"]${Ae}:focus-visible,
input[type="radio"]${Ae}:focus-visible {
  outline: none;
  box-shadow: 0 0 0 2px color-mix(in srgb, var(--ehx-ring) 35%, transparent);
}

input[type="checkbox"]${Ae}:disabled,
input[type="radio"]${Ae}:disabled {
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

button${Ae}:not(.jscolor):not(.ehx-hero-star-half):not(.ehx-cmt-btn):not(.ehx-sp-btn):not(.ehx-sp-seg-btn):not(.ehx-sp-more-btn):not(.ehx-seg-btn):not(.ehx-tt-btn):not(.ehx-tt-toggle):not(.ehx-tag-copy-btn),
input[type="submit"]${Ae},
input[type="button"]${Ae},
input[type="reset"]${Ae} {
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

button${Ae}:not(.jscolor):not(.ehx-hero-star-half):not(.ehx-cmt-btn):not(.ehx-sp-btn):not(.ehx-sp-seg-btn):not(.ehx-sp-more-btn):not(.ehx-seg-btn):not(.ehx-tt-btn):not(.ehx-tt-toggle):not(.ehx-tag-copy-btn):enabled:hover,
input[type="submit"]${Ae}:enabled:hover,
input[type="button"]${Ae}:enabled:hover,
input[type="reset"]${Ae}:enabled:hover {
  background-color: var(--ehx-accent) !important;
  color: var(--ehx-accent-foreground) !important;
  border-color: var(--ehx-ring) !important;
}

button${Ae}:not(.jscolor):not(.ehx-hero-star-half):not(.ehx-cmt-btn):not(.ehx-sp-btn):not(.ehx-sp-seg-btn):not(.ehx-sp-more-btn):not(.ehx-seg-btn):not(.ehx-tt-btn):not(.ehx-tt-toggle):not(.ehx-tag-copy-btn):enabled:active,
input[type="submit"]${Ae}:enabled:active,
input[type="button"]${Ae}:enabled:active,
input[type="reset"]${Ae}:enabled:active {
  background: var(--ehx-accent) !important;
  border-color: var(--ehx-ring) !important;
}

button${Ae}:not(.jscolor):not(.ehx-hero-star-half):not(.ehx-cmt-btn):not(.ehx-sp-btn):not(.ehx-sp-seg-btn):not(.ehx-sp-more-btn):not(.ehx-seg-btn):not(.ehx-tt-btn):not(.ehx-tt-toggle):not(.ehx-tag-copy-btn):focus-visible,
input[type="submit"]${Ae}:focus-visible,
input[type="button"]${Ae}:focus-visible {
  outline: none;
  background-color: var(--ehx-accent) !important;
  border-color: var(--ehx-ring) !important;
  box-shadow: 0 0 0 2px color-mix(in srgb, var(--ehx-ring) 35%, transparent);
}

button${Ae}:not(.ehx-hero-star-half):not(.ehx-sp-btn):not(.ehx-sp-seg-btn):not(.ehx-sp-more-btn):not(.ehx-seg-btn):not(.ehx-tt-btn):not(.ehx-tt-toggle):not(.ehx-tag-copy-btn):disabled,
input[type="submit"]${Ae}:disabled,
input[type="button"]${Ae}:disabled,
input[type="reset"]${Ae}:disabled {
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
:root[data-ehx-fw="1"] #outer > div > form:has(h2),
:root[data-ehx-fw="1"] .stuffbox,
:root[data-ehx-fw="1"] .logbox,
:root[data-ehx-fw="1"] #newsouter,
:root[data-ehx-fw="1"] div#s.stuffbox {
  max-width: none !important;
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
`,p_=`
/* ==========================================================================
   E-Hentai Specific Pages (home, stats, hath, bitcoin, perks, exchange,
   logs, bounty, toplist, news)
   ========================================================================== */

/* Hide empty injected ad slots on E-Hentai */
body > ins {
  display: none !important;
}

/* Shared card containers (.stuffbox, .logbox) */
.stuffbox,
.logbox {
  background-color: var(--ehx-card) !important;
  border: 1px solid var(--ehx-border) !important;
  border-radius: var(--ehx-radius) !important;
  color: var(--ehx-foreground) !important;
  max-width: 1120px;
  width: auto !important;
  min-width: 0 !important;
  margin: 14px auto !important;
  padding: 18px 22px !important;
  box-sizing: border-box;
  font-size: 13px !important;
  line-height: 1.5;
}

.stuffbox h1,
.stuffbox h2,
.stuffbox h3,
.logbox h1,
.logbox h2 {
  color: var(--ehx-foreground) !important;
  border-bottom: 1px solid var(--ehx-border) !important;
  padding-bottom: 6px !important;
  margin: 16px auto 10px !important;
  width: auto !important;
  text-align: left !important;
}

.stuffbox > h1:first-child,
.stuffbox > h2:first-child,
.logbox > h1:first-child {
  margin-top: 0 !important;
  font-size: 16px !important;
  font-weight: 600;
  text-align: center !important;
}

.stuffbox h2,
.logbox h2 {
  font-size: 14px !important;
  font-weight: 600;
}

.stuffbox h3 {
  font-size: 13px !important;
  font-weight: 600;
  color: var(--ehx-muted-foreground) !important;
}

.stuffbox p,
.logbox p {
  color: var(--ehx-foreground);
}

.stuffbox table,
.logbox table {
  border-collapse: collapse;
  color: var(--ehx-foreground);
}

/* My Home (/home.php) */
.homebox {
  background-color: var(--ehx-background) !important;
  border: 1px solid var(--ehx-border) !important;
  border-radius: var(--ehx-radius) !important;
  width: 100% !important;
  max-width: 720px;
  margin: 8px auto 16px !important;
  padding: 14px 18px !important;
  box-sizing: border-box;
  color: var(--ehx-foreground);
}

.homebox .c1 {
  color: var(--ehx-foreground);
  font-weight: 600;
  padding: 4px 8px;
}

.homebox .c2 {
  color: var(--ehx-muted-foreground);
  padding: 4px 8px;
}

/* My Stats (/stats.php) */
#graphs {
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: 16px;
  margin-top: 12px;
}

#graphs > div > table {
  background-color: var(--ehx-background) !important;
  border: 1px solid var(--ehx-border) !important;
  border-radius: var(--ehx-radius) !important;
  padding: 8px 12px;
}

.stdk,
.stdv {
  border-color: var(--ehx-border) !important;
  color: var(--ehx-foreground) !important;
  background-color: var(--ehx-card) !important;
}

.stdk {
  background-color: var(--ehx-secondary) !important;
}

/* Hentai@Home (/hentaiathome.php) */
#hathstats,
#hct,
.infot {
  width: 100%;
  max-width: 1040px;
  margin: 12px auto !important;
  border-collapse: collapse;
}

#hathstats th,
#hct th {
  background-color: var(--ehx-secondary);
  color: var(--ehx-muted-foreground);
  font-size: 11px;
  font-weight: 600;
  text-transform: uppercase;
  letter-spacing: 0.04em;
  padding: 8px 10px !important;
  border-bottom: 1px solid var(--ehx-border) !important;
}

#hathstats td,
#hct td {
  padding: 7px 10px !important;
  border-bottom: 1px solid color-mix(in srgb, var(--ehx-border) 55%, transparent);
  color: var(--ehx-foreground);
}

#hathstats tr:last-child td {
  border-top: 1px solid var(--ehx-border) !important;
  font-weight: 600;
}

#hathstats tbody tr:hover,
#hct tbody tr:hover {
  background-color: color-mix(in srgb, var(--ehx-accent) 45%, transparent);
}

.infota,
.infotv {
  border-color: var(--ehx-border) !important;
  padding: 10px 12px !important;
  color: var(--ehx-foreground);
}

/* Donations (/bitcoin.php) */
#coinselector {
  gap: 6px;
  margin: 14px auto !important;
  border-bottom: 1px solid var(--ehx-border);
}

#coinselector a > div {
  height: auto !important;
  padding: 8px 14px;
  border-radius: calc(var(--ehx-radius) - 2px) calc(var(--ehx-radius) - 2px) 0 0;
  color: var(--ehx-muted-foreground);
  border: 1px solid transparent !important;
  border-bottom: none !important;
  transition: background-color 140ms ease, color 140ms ease;
}

#coinselector a > div[data-selected] {
  background-color: var(--ehx-secondary) !important;
  color: var(--ehx-foreground) !important;
  border-color: var(--ehx-border) !important;
  box-shadow: inset 0 -2px 0 var(--ehx-primary);
}

#coinselector a > div:not([data-selected]):hover {
  background-color: var(--ehx-accent) !important;
  color: var(--ehx-foreground) !important;
}

#tdon {
  width: 100%;
  max-width: 960px;
}

#tdon th {
  color: var(--ehx-muted-foreground);
  font-size: 11px;
  font-weight: 600;
  text-transform: uppercase;
  padding: 8px 10px !important;
  border-bottom: 1px solid var(--ehx-border);
}

#tdon td {
  border-top: 1px solid color-mix(in srgb, var(--ehx-border) 55%, transparent) !important;
  padding: 8px 10px;
  color: var(--ehx-foreground);
}

#dlvl {
  background-color: color-mix(in srgb, var(--ehx-primary) 14%, var(--ehx-card)) !important;
  border-left: 2px solid var(--ehx-primary) !important;
  border-right: 2px solid var(--ehx-primary) !important;
}

#dlvl > td {
  border-top: 2px solid var(--ehx-primary) !important;
  border-bottom: 2px solid var(--ehx-primary) !important;
}

.dwarning {
  color: var(--ehx-danger, #f87171) !important;
}

/* Hath Perks (/hathperks.php) */
.stuffbox table td,
.stuffbox table th {
  color: var(--ehx-foreground);
}

.stuffbox form + table td,
.stuffbox > div > table td {
  padding: 7px 10px;
  border-bottom: 1px solid color-mix(in srgb, var(--ehx-border) 50%, transparent);
}

/* GP & Hath Exchange (/exchange.php) */
.stuffbox .outer {
  gap: 14px;
  max-width: 100% !important;
}

.stuffbox .outer > div {
  flex: 1 1 380px;
  width: auto !important;
  background-color: var(--ehx-background);
  border: 1px solid var(--ehx-border);
  border-radius: var(--ehx-radius);
  padding: 12px 16px;
  box-sizing: border-box;
}

#historytable {
  width: 100% !important;
}

#historytable th {
  border-bottom: 1px solid var(--ehx-border);
  color: var(--ehx-muted-foreground);
  font-size: 11px;
  text-transform: uppercase;
  padding: 6px 8px;
}

#historytable td {
  border-bottom: 1px solid color-mix(in srgb, var(--ehx-border) 45%, transparent);
  padding: 6px 8px;
}

/* Credit & Karma Logs (/logs.php) */
.logbox table {
  width: 100% !important;
}

.logbox table th {
  background-color: var(--ehx-secondary);
  color: var(--ehx-muted-foreground) !important;
  font-size: 11px;
  font-weight: 600;
  text-transform: uppercase;
  letter-spacing: 0.04em;
  border-bottom: 1px solid var(--ehx-border) !important;
  padding: 8px 10px !important;
}

.logbox table td {
  padding: 7px 10px !important;
  border-bottom: 1px solid color-mix(in srgb, var(--ehx-border) 50%, transparent);
  color: var(--ehx-foreground);
}

.logbox span[style*="color:red"],
.logbox span[style*="color: red"] {
  color: #f87171 !important;
}

.logbox span[style*="color:green"],
.logbox span[style*="color: green"] {
  color: #4ade80 !important;
}

/* Bounties (/bounty.php) */
div#s.stuffbox {
  max-width: 1220px !important;
  width: auto !important;
}

input#s {
  max-width: 100% !important;
  box-sizing: border-box;
}

span.scr {
  color: #f87171 !important;
}

span.scb {
  color: #60a5fa !important;
}

span.scg {
  color: #4ade80 !important;
}

span.sco {
  color: #fbbf24 !important;
}

/* Toplists (/toplist.php) */
.dc {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(280px, 1fr));
  gap: 12px;
  margin: 12px auto 0 !important;
}

.dc > h2 {
  grid-column: 1 / -1;
  color: var(--ehx-foreground) !important;
  font-size: 14px !important;
  font-weight: 600;
  border-bottom: 1px solid var(--ehx-border);
  padding: 4px 0 6px !important;
  margin: 6px 0 2px !important;
}

div.tdo {
  float: none !important;
  width: auto !important;
  margin: 0 !important;
  padding: 12px 14px !important;
  background-color: var(--ehx-card) !important;
  border: 1px solid var(--ehx-border) !important;
  border-radius: var(--ehx-radius) !important;
  box-sizing: border-box;
  font-size: 12px !important;
}

div.tdo > p {
  margin: 0 0 8px !important;
  padding-bottom: 6px;
  border-bottom: 1px solid var(--ehx-border);
  font-size: 13px;
  font-weight: 600;
}

div.tdo img.mr {
  display: none !important;
}

div.tdo table {
  width: 100%;
  border-collapse: collapse;
}

div.tdo td {
  padding: 2px 4px;
  vertical-align: middle;
}

div.tun {
  width: auto !important;
  max-width: 100%;
  height: auto !important;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

td.pso {
  width: 28px;
  color: var(--ehx-muted-foreground) !important;
  font-variant-numeric: tabular-nums;
  text-align: right;
  padding-right: 6px !important;
}

table.itg th {
  background-color: var(--ehx-secondary) !important;
  color: var(--ehx-muted-foreground) !important;
}

table.itg td {
  border-right-color: color-mix(in srgb, var(--ehx-border) 55%, transparent) !important;
}

/* News (/news.php) */
#newsouter {
  border: none !important;
  background: transparent !important;
  max-width: 1220px;
  margin: 14px auto !important;
  padding: 0 16px;
  box-sizing: border-box;
}

.baredge,
.bartop {
  display: none !important;
}

#botm {
  background: var(--ehx-card) !important;
  border: 1px solid var(--ehx-border) !important;
  border-radius: var(--ehx-radius) !important;
  height: auto !important;
  padding: 10px !important;
  margin-bottom: 14px !important;
  box-sizing: border-box;
  overflow: hidden;
}

#botm img {
  max-width: 100% !important;
  height: auto !important;
  border-radius: calc(var(--ehx-radius) - 2px);
  display: block;
  margin: 0 auto;
}

#newsinner {
  background: transparent !important;
  color: var(--ehx-foreground);
}

#newsinner h2,
div.newstitle {
  border-bottom: 1px solid var(--ehx-border) !important;
  color: var(--ehx-foreground) !important;
}

div.newstable {
  background-color: var(--ehx-card);
  border: 1px solid var(--ehx-border);
  border-radius: var(--ehx-radius);
  padding: 12px 16px;
  margin: 0 0 12px !important;
}

div.newstitle {
  padding: 0 0 8px !important;
  margin-bottom: 6px;
}

div.newstitle a {
  color: var(--ehx-foreground) !important;
  font-size: 15px !important;
  font-weight: 600;
}

div.newstitle a:hover {
  color: var(--ehx-link) !important;
}

div.newsdate {
  color: var(--ehx-muted-foreground) !important;
  font-size: 12px !important;
  padding: 0 0 6px !important;
}

div.newstext {
  color: var(--ehx-foreground) !important;
  font-size: 13px !important;
  line-height: 1.55;
  padding: 4px 0 !important;
}

div.newslink {
  padding: 6px 0 0 !important;
}

div.nwo {
  width: auto !important;
  background-color: var(--ehx-card);
  border: 1px solid var(--ehx-border);
  border-radius: var(--ehx-radius);
  padding: 12px 16px !important;
}

table#nt {
  width: 100% !important;
  border-spacing: 12px;
  border-collapse: separate;
}

td.nd {
  padding: 0;
  vertical-align: top;
}

@media (max-width: 820px) {
  table#nt,
  table#nt > tbody,
  table#nt > tbody > tr,
  td.nd {
    display: block;
    width: 100% !important;
  }
}
`,h_=`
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
`,f_=`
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
`,g_=`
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

`,m_=`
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

`,x_=`
/* ==========================================================================
   Compact Top Navigation Bar (#nb)
   ========================================================================== */

#nb {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: center;
  gap: 3px 4px;
  width: 100%;
  max-width: none;
  min-height: 42px;
  margin: 0;
  padding: 5px 12px;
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
  padding: 5px 9px;
  border-radius: calc(var(--ehx-radius) - 1px);
  border: 1px solid transparent;
  color: var(--ehx-muted-foreground);
  font-size: 12.5px;
  font-weight: 500;
  line-height: 1.35;
  white-space: nowrap;
  vertical-align: middle;
  text-decoration: none;
  transition: background-color 150ms ease, color 150ms ease, border-color 150ms ease, box-shadow 150ms ease;
}

#nb div[data-ehx-nav-sep="1"] {
  width: 1px;
  height: 20px;
  margin: 0 4px;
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
`,__=`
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
`,b_=`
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
`,v_=`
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
`,y_=`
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

`;function w_(){return[u_,x_,g_,f_,__,h_,v_,m_,b_,y_,p_].join(`
`)}const Cr="data-ehx-cloak",hs="data-ehx-ready",fs="ehx-cloak-style",k_=2500,P_=[`html[${Cr}],`,`html[${Cr}] body {`,"  background-color: var(--ehx-background, #09090b) !important;","  background-image: none !important;","}",`html[${Cr}] body > *:not(#ehx-root) {`,"  opacity: 0 !important;","  visibility: hidden !important;","  pointer-events: none !important;","}",`html[${Cr}]::before {`,'  content: "";',"  position: fixed;","  top: 0;","  left: 0;","  right: 0;","  height: 2px;","  z-index: 2147483647;","  pointer-events: none;","  background-image: linear-gradient(90deg, transparent 0%, rgba(59,130,246,0.25) 28%, var(--ehx-primary, #3b82f6) 50%, rgba(59,130,246,0.25) 72%, transparent 100%);","  background-size: 200% 100%;","  animation: ehx-cloak-shimmer 1s linear infinite;","}",`html[${hs}] body > *:not(#ehx-root) {`,"  transition: opacity 150ms ease-out;","}","@keyframes ehx-cloak-shimmer {","  from { background-position: 200% 0; }","  to { background-position: -200% 0; }","}"].join(`
`);let co=null,uo=null,Er=null;function zd(){co!==null&&(clearTimeout(co),co=null),uo!==null&&(clearTimeout(uo),uo=null),Er!==null&&typeof cancelAnimationFrame=="function"&&(cancelAnimationFrame(Er),Er=null)}function Rd(){zd();const e=document.documentElement;e&&(e.removeAttribute(Cr),e.setAttribute(hs,""),uo=setTimeout(()=>{uo=null,document.getElementById(fs)?.remove()},180))}function S_(){if(typeof document>"u")return;const e=document.documentElement;if(!(!e||e.hasAttribute(hs)||document.readyState==="complete")){if(e.setAttribute(Cr,""),!document.getElementById(fs)){const t=document.createElement("style");t.id=fs,t.textContent=P_,(document.head??e).appendChild(t)}zd(),co=setTimeout(()=>{co=null,xa()},k_)}}function xa(){if(!(typeof document>"u")){if(document.hidden||typeof requestAnimationFrame!="function"){Rd();return}Er===null&&(Er=requestAnimationFrame(()=>{Er=requestAnimationFrame(Rd)}))}}const gs=new Map,ms=new Map,Dd="core.favcats.v1",_a=["#71717a","#ef4444","#f97316","#eab308","#22c55e","#84cc16","#06b6d4","#3b82f6","#a855f7","#ec4899"];function Od(){return ft()==="exhentai"?"https://exhentai.org/api.php":"https://api.e-hentai.org/api.php"}function pt(e){const t=e.match(/\/(?:g|mpv)\/(\d+)\/([a-f0-9]+)/i);if(!t||!t[1]||!t[2])return null;const n=Number.parseInt(t[1],10);if(!Number.isFinite(n)||n<=0)return null;const r=t[2].toLowerCase();return{gid:n,token:r,key:`${n}.${r}`}}function Bd(e){const t=e.match(/(-?\d+)px\s+(-?\d+)px/);if(!t||!t[1]||!t[2])return null;const n=Number.parseInt(t[1],10),r=Number.parseInt(t[2],10);if(!Number.isFinite(n)||!Number.isFinite(r))return null;const o=Math.abs(r)>=15?.5:0,a=5-Math.abs(n)/16-o;return Math.max(0,Math.min(5,Math.round(a*2)/2))}function Hd(e,t){return gs.get(`${e}.${t.toLowerCase()}`)??null}async function ba(e){const t=new Map,n=[],r=[];for(const a of e){const i=`${a.gid}.${a.token.toLowerCase()}`,s=gs.get(i);if(s){t.set(i,s);continue}const l=ms.get(i);if(l){n.push({key:i,promise:l});continue}r.some(([c])=>c===a.gid)||r.push([a.gid,a.token])}const o=Od();for(let a=0;a<r.length;a+=25){const i=r.slice(a,a+25),s=ut({method:"POST",url:o,headers:{"Content-Type":"application/json"},data:JSON.stringify({method:"gdata",gidlist:i,namespace:1}),priority:4,kind:"api"}).then(l=>{const c=new Map;if(l.status<200||l.status>=300)return c;try{const u=JSON.parse(l.text);for(const d of u.gmetadata??[]){if(!d||d.error||typeof d.gid!="number")continue;const h=`${d.gid}.${(d.token||"").toLowerCase()}`;gs.set(h,d),c.set(h,d)}}catch{}return c}).finally(()=>{for(const[l,c]of i)ms.delete(`${l}.${c.toLowerCase()}`)});for(const[l,c]of i){const u=`${l}.${c.toLowerCase()}`,d=s.then(h=>h.get(u)??null);ms.set(u,d),n.push({key:u,promise:d})}}if(n.length>0){const a=await Promise.allSettled(n.map(i=>i.promise));for(let i=0;i<a.length;i+=1){const s=a[i],l=n[i];s?.status==="fulfilled"&&s.value&&l&&t.set(l.key,s.value)}}return t}async function C_(e){const t=await ut({method:"POST",url:Od(),headers:{"Content-Type":"application/json"},data:JSON.stringify({method:"showpage",gid:e.gid,page:e.page,imgkey:e.imgkey,showkey:e.showkey}),priority:8,kind:"api"});if(t.status<200||t.status>=300)throw new Error(`showpage HTTP ${t.status}`);return JSON.parse(t.text)}async function E_(e){const n=`${location.origin}/gallerypopups.php?gid=${e.gid}&t=${encodeURIComponent(e.token)}&act=addfav`,r=new URLSearchParams({favcat:String(e.favcat),favnote:e.favnote??"",apply:e.favcat==="favdel"?"Apply Changes":"Add to Favorites",update:"1"}),o=await ut({method:"POST",url:n,headers:{"Content-Type":"application/x-www-form-urlencoded"},data:r.toString(),priority:12});return{ok:o.status>=200&&o.status<400,html:o.text}}function xs(){const e=Array.from({length:10},(n,r)=>`Favorites ${r}`),t=Mt(Dd,e);return!Array.isArray(t)||t.length!==10?e:t.map((n,r)=>typeof n=="string"&&n.trim()?n.trim():`Favorites ${r}`)}function Fd(e){e.length===10&&St(Dd,e)}function Ud(e=document){const t=Array.from(e.querySelectorAll(".ido > .nosel > .fp"));if(t.length>=10){const r=t.slice(0,10).map((o,a)=>{const i=o.querySelectorAll("div");return i[i.length-1]?.textContent?.trim()||`Favorites ${a}`});return Fd(r),r}const n=Array.from({length:10},(r,o)=>e.querySelector(`input[name="favorite_${o}"]`));if(n.every(Boolean)){const r=n.map((o,a)=>o?.value.trim()||`Favorites ${a}`);return Fd(r),r}return null}function Tr(e){return!e.blocks.length&&e.ocr.some(t=>t.lines.length>0)}async function T_(e,t,n){const r=await t(e);if(e.sourceLang||!Tr(r))return r;const o=r.contentLanguage.trim();if(!/^(?:[a-z]{2}|fil)(?:-[a-z0-9]+)*$/i.test(o))return r;const a=i=>i.toLowerCase().split("-")[0];if(a(o)===a(e.targetLang)||n)return r;try{const i=await t({...e,sourceLang:o,ocrLang:e.ocrLang||o});return i.blocks.length?i:r}catch{return r}}const L_=.3,$_=3,qd=1,jd=/^#[0-9a-f]{6}$/i,Wd=(e,t,n)=>Math.min(n,Math.max(t,e));function A_(e){if(!e)return null;if(e.original)return{original:!0};const t={};if(typeof e.text=="string"&&(t.text=e.text.slice(0,2e3)),typeof e.scale=="number"&&Number.isFinite(e.scale)){const n=Wd(e.scale,L_,$_);Math.abs(n-1)>.005&&(t.scale=Math.round(n*100)/100)}typeof e.color=="string"&&jd.test(e.color)&&(t.color=e.color.toLowerCase()),typeof e.outline=="string"&&jd.test(e.outline)&&(t.outline=e.outline.toLowerCase());for(const n of["dx","dy"]){const r=e[n];typeof r=="number"&&Number.isFinite(r)&&Math.abs(r)>5e-4&&(t[n]=Math.round(Wd(r,-qd,qd)*1e4)/1e4)}return e.hidden&&(t.hidden=!0),Object.keys(t).length?t:null}function M_(e,t){if(!e||typeof e!="object")return;const n={};for(const[r,o]of Object.entries(e)){const a=Number(r);if(!Number.isInteger(a)||a<0||a>=t)continue;const i=A_(o);i&&(n[a]=i)}return Object.keys(n).length?n:void 0}const N_=e=>!!(e&&(e.text!==void 0||e.scale!==void 0||e.dx||e.dy));function I_(e){return""}function z_(e){let t=0;for(const n of e){t+=n.translation.length*2;for(const r of n.lines)t+=r.background?.bytes.byteLength??0}return t}const xn=new Map,_n=new Map;let bn=0,va=0;const R_={name:/^(thumb|tiny|small|medium|large|orig|original|\d{2,4}x\d{2,4}|\d{2,4})$/i,format:/^(jpe?g|png|webp|avif|gif|auto)$/i,fm:/^(jpe?g|png|webp|avif|gif|auto)$/i,q:/^\d+$/,quality:/^\d+$/,dpr:/^\d+(\.\d+)?$/,auto:/^[a-z,]+$/i};function D_(e){if(!e||e.startsWith("data:")||e.startsWith("blob:"))return e;try{const t=new URL(e,document.baseURI);for(const[r,o]of[...t.searchParams])R_[r.toLowerCase()]?.test(o)&&t.searchParams.delete(r);t.hash="";const n=t.searchParams.toString();return`${t.origin}${t.pathname}${n?`?${n}`:""}`}catch{return e}}function Kd(e,t){if(!e||!t||!(e.width>0&&e.height>0&&t.width>0&&t.height>0))return!0;const n=e.width/e.height/(t.width/t.height);return Math.abs(n-1)<=.02}function _s(e,t){const n=[D_(e),t.targetLang,t.sourceLang,t.ocrLang];return t.tileLongImages==="off"&&n.push("untiled"),n.join("\0")}function Vd(e){for(;bn>e&&xn.size+_n.size>1;){let t=null,n=1/0;for(const[r,o]of xn)o.used<n&&(n=o.used,t={map:"response",key:r});for(const[r,o]of _n)o.used<n&&(n=o.used,t={map:"render",key:r});if(!t)break;t.map==="response"?(bn-=xn.get(t.key)?.bytes??0,xn.delete(t.key)):(bn-=_n.get(t.key)?.blob.size??0,_n.delete(t.key))}}function O_(e,t,n){if(t.cacheBytes<=0)return null;const r=xn.get(e);return!r||!Kd(r.size,n)?null:(r.used=++va,r.result)}function Gd(e,t,n,r){const o=n.cacheBytes;if(o<=0||Tr(t))return;const a=z_(t.blocks);if(a>o)return;const i=xn.get(e);i&&(bn-=i.bytes),xn.set(e,{result:t,bytes:a,used:++va,size:r}),bn+=a,Vd(o)}const B_="\0",H_=Object.keys({fontFamily:0,fontWeight:0,textColor:0,outlineColor:0,fillColor:0,drawBackground:0,patchPadding:0,maxCanvasSide:0,mangaMinPx:0,verticalText:0,minReadablePx:0,supersample:0,mangaMode:0,mangaBoxGrowth:0,outlineScale:0,eraseMode:0,hullPadding:0,reflowHorizontal:0,bubbleShape:0,fitToBox:0,keepMinSize:0,lineSpacing:0,textAlign:0}).sort();function F_(e,t,n,r){const o=[e];for(const a of H_)o.push(`${a}=${String(t[a])}`);return o.push(`w=${Math.round(n/50)}`),o.join(B_)+I_()}function U_(e,t,n){if(t.cacheBytes<=0)return null;const r=_n.get(e);return!r||!Kd(r.size,n)?null:(r.used=++va,r.blob)}function q_(e,t,n,r){const o=n.cacheBytes;if(o<=0||t.size>o)return;const a=_n.get(e);a&&(bn-=a.blob.size),_n.set(e,{blob:t,used:++va,size:r}),bn+=t.size,Vd(o)}function j_(){const e=W_();return xn.clear(),_n.clear(),bn=0,e}const W_=()=>({entries:xn.size+_n.size,bytes:bn});function Yd(){throw new Error("No transport is installed: call setTransport() before translating")}const ge={AppliedFilter:{filterType:1,translate:3},AppliedFilter_Translate:{targetLanguage:1,sourceLanguage:2},AppliedFilters:{filter:1},CenterRotatedBox:{centerX:1,centerY:2,width:3,height:4,rotationZ:5},DeepGleamData:{translation:10},Geometry:{boundingBox:1},ImageData:{payload:1,imageMetadata:3},ImageMetadata:{width:1,height:2},ImagePayload:{imageBytes:1},LensOverlayClientContext:{platform:1,surface:2,localeContext:4,clientFilters:17,renderingContext:20},LensOverlayObjectsRequest:{requestContext:1,imageData:3},LensOverlayObjectsResponse:{text:3,deepGleams:4},LensOverlayRequestContext:{requestId:3,clientContext:4},LensOverlayRequestId:{uuid:1,sequenceId:2,imageSequenceId:3},LensOverlayServerError:{errorType:1},LensOverlayServerRequest:{objectsRequest:1},LensOverlayServerResponse:{error:1,objectsResponse:2},LocaleContext:{language:1,region:2,timeZone:3},RenderingContext:{renderingEnvironment:2},Text:{textLayout:1,contentLanguage:2},TextLayout:{paragraphs:1},TextLayout_Line:{words:1,geometry:2},TextLayout_Paragraph:{lines:2,geometry:3,writingDirection:4},TextLayout_Word:{plainText:2,textSeparator:3,geometry:4,type:5,formulaMetadata:6},TextLayout_Word_FormulaMetadata:{latex:1},TranslationData:{status:1,targetLanguage:2,sourceLanguage:3,translation:4,line:5,writingDirection:7,alignment:8},TranslationData_BackgroundImageData:{backgroundImage:1,verticalPadding:4,horizontalPadding:5},TranslationData_Line:{style:3,word:5,backgroundImageData:9},TranslationData_Line_Word:{start:1,end:2},TranslationData_Status:{code:1},TranslationData_TextStyle:{textColor:1,backgroundPrimaryColor:2}},vn={Varint:0,Fixed64:1,Length:2,Fixed32:5};function po(e){if(typeof e=="number"&&!Number.isInteger(e))throw new RangeError(`${e} is not an integer, so it has no varint encoding`);let t=BigInt.asUintN(64,BigInt(e));const n=[];for(;t>127n;)n.push(Number(t&127n)|128),t>>=7n;return n.push(Number(t)),n}function Xd(){const e=[],t={raw(n){return e.push(n),t},tag(n,r){return t.raw(po(n*8+r))},int(n,r){return r?t.tag(n,vn.Varint).raw(po(r)):t},str(n,r){if(!r)return t;const o=new TextEncoder().encode(r);return t.tag(n,vn.Length).raw(po(o.length)).raw(o)},bytes(n,r){return!r||!r.length?t:t.tag(n,vn.Length).raw(po(r.length)).raw(r)},float(n,r){if(!r)return t;const o=new Uint8Array(4);return new DataView(o.buffer).setFloat32(0,r,!0),t.tag(n,vn.Fixed32).raw(o)},sub(n,r){const o=Xd();r(o);const a=o.finish();return a.length?t.tag(n,vn.Length).raw(po(a.length)).raw(a):t},finish(){let n=0;for(const a of e)n+=a.length;const r=new Uint8Array(n);let o=0;for(const a of e)r.set(a,o),o+=a.length;return r}};return t}const Jd=10;function bs(e){const t=new DataView(e.buffer,e.byteOffset,e.byteLength),n={};let r=0;const o=()=>{let i=0n,s=0n;for(let l=0;l<Jd;l+=1){const c=e[r++];if(c===void 0)throw new Error("Truncated protobuf varint");if(s|=BigInt(c&127)<<i,!(c&128))return s;i+=7n}throw new Error(`Malformed protobuf varint at byte ${r}: longer than ${Jd} bytes`)},a=(i,s)=>{if(i<0||r+i>e.length)throw new Error(`Truncated protobuf ${s}: needs ${i} bytes at byte ${r}, ${e.length-r} left`)};for(;r<e.length;){const i=Number(o()),s=i>>3,l=i&7;let c;switch(l){case vn.Varint:c=o();break;case vn.Fixed64:a(8,"fixed64"),c=t.getFloat64(r,!0),r+=8;break;case vn.Length:{const u=Number(o());a(u,"length-delimited field"),c=e.subarray(r,r+u),r+=u;break}case vn.Fixed32:a(4,"fixed32"),c=t.getFloat32(r,!0),r+=4;break;default:throw new Error(`Unsupported protobuf wire type ${l} at byte ${r}`)}(n[s]??=[]).push(c)}return n}function Zd(e,t){return e?.[t]?.[0]}function K_(e,t){return e?.[t]??[]}function vs(e,t){const n=Zd(e,t);return n instanceof Uint8Array?n:null}function yt(e,t){const n=vs(e,t);return n?bs(n):null}function Zn(e,t){return K_(e,t).filter(n=>n instanceof Uint8Array).map(bs)}function Qn(e,t){const n=vs(e,t);return n?new TextDecoder().decode(n):""}function mt(e,t,n=0){const r=Zd(e,t);return r===void 0||r instanceof Uint8Array?n:Number(r)}const Qd=3,eu=4,V_=2,G_=7,tu=14;function nu(){const e=BigInt(Math.floor(Math.random()*1073741824)),t=BigInt(Math.floor(Math.random()*4294967296));return e<<32n|t}function Y_(e,t,n){e.int(ge.LensOverlayClientContext.platform,Qd),e.int(ge.LensOverlayClientContext.surface,eu),e.sub(ge.LensOverlayClientContext.localeContext,r=>r.str(ge.LocaleContext.language,t.ocrLang||t.targetLang).str(ge.LocaleContext.region,t.region).str(ge.LocaleContext.timeZone,t.timeZone)),e.sub(ge.LensOverlayClientContext.clientFilters,r=>r.sub(ge.AppliedFilters.filter,o=>{if(!n){o.int(ge.AppliedFilter.filterType,G_);return}o.int(ge.AppliedFilter.filterType,V_),o.sub(ge.AppliedFilter.translate,a=>a.str(ge.AppliedFilter_Translate.targetLanguage,t.targetLang).str(ge.AppliedFilter_Translate.sourceLanguage,t.sourceLang))})),e.sub(ge.LensOverlayClientContext.renderingContext,r=>r.int(ge.RenderingContext.renderingEnvironment,tu))}function X_(e,t){e.sub(ge.ImageData.payload,n=>n.bytes(ge.ImagePayload.imageBytes,t.imageBytes)),e.sub(ge.ImageData.imageMetadata,n=>n.int(ge.ImageMetadata.width,t.width).int(ge.ImageMetadata.height,t.height))}function J_(e,t){return Xd().sub(ge.LensOverlayServerRequest.objectsRequest,n=>{n.sub(ge.LensOverlayObjectsRequest.requestContext,r=>{r.sub(ge.LensOverlayRequestContext.requestId,o=>o.int(ge.LensOverlayRequestId.uuid,nu()).int(ge.LensOverlayRequestId.sequenceId,1).int(ge.LensOverlayRequestId.imageSequenceId,1)),r.sub(ge.LensOverlayRequestContext.clientContext,o=>Y_(o,t,!!t.targetLang))}),n.sub(ge.LensOverlayObjectsRequest.imageData,r=>X_(r,e))}).finish()}const Z_=1,Q_=1;function ho(e){const t=yt(e,ge.Geometry.boundingBox);return t?{cx:mt(t,ge.CenterRotatedBox.centerX),cy:mt(t,ge.CenterRotatedBox.centerY),w:mt(t,ge.CenterRotatedBox.width),h:mt(t,ge.CenterRotatedBox.height),angle:mt(t,ge.CenterRotatedBox.rotationZ)*180/Math.PI}:null}function eb(e){const t={text:Qn(e,ge.TextLayout_Word.plainText),separator:Qn(e,ge.TextLayout_Word.textSeparator),geometry:ho(yt(e,ge.TextLayout_Word.geometry))};return mt(e,ge.TextLayout_Word.type)===Q_&&(t.type="FORMULA",t.latex=Qn(yt(e,ge.TextLayout_Word.formulaMetadata),ge.TextLayout_Word_FormulaMetadata.latex)),t}function ru(e){const t=yt(yt(e,ge.LensOverlayObjectsResponse.text),ge.Text.textLayout);return Zn(t,ge.TextLayout.paragraphs)}function tb(e){return ru(e).map(t=>({writingDirection:mt(t,ge.TextLayout_Paragraph.writingDirection),geometry:ho(yt(t,ge.TextLayout_Paragraph.geometry)),lines:Zn(t,ge.TextLayout_Paragraph.lines).map(n=>{const r=Zn(n,ge.TextLayout_Line.words).map(eb);return{text:r.map(o=>o.text+o.separator).join("").trim(),words:r,geometry:ho(yt(n,ge.TextLayout_Line.geometry))}})}))}function nb(e){const t=yt(e,ge.TranslationData_Line.backgroundImageData);if(!t)return null;const n=vs(t,ge.TranslationData_BackgroundImageData.backgroundImage);return n?{bytes:n,vPad:mt(t,ge.TranslationData_BackgroundImageData.verticalPadding),hPad:mt(t,ge.TranslationData_BackgroundImageData.horizontalPadding)}:null}function rb(e){const t=ru(e),n=Zn(e,ge.LensOverlayObjectsResponse.deepGleams),r=[];return t.forEach((o,a)=>{const i=n[a],s=i?yt(i,ge.DeepGleamData.translation):null;if(!s||mt(yt(s,ge.TranslationData.status),ge.TranslationData_Status.code)!==Z_)return;const l=Zn(o,ge.TextLayout_Paragraph.lines),c=Zn(s,ge.TranslationData.line);if(l.length!==c.length)return;const u=c.map((d,h)=>{const g=yt(d,ge.TranslationData_Line.style),b=l[h];return{words:Zn(d,ge.TranslationData_Line.word).map(f=>[mt(f,ge.TranslationData_Line_Word.start),mt(f,ge.TranslationData_Line_Word.end)]),textColor:mt(g,ge.TranslationData_TextStyle.textColor),bgColor:mt(g,ge.TranslationData_TextStyle.backgroundPrimaryColor),geometry:b?ho(yt(b,ge.TextLayout_Line.geometry)):null,background:nb(d)}});r.push({translation:Qn(s,ge.TranslationData.translation),geometry:ho(yt(o,ge.TextLayout_Paragraph.geometry)),sourceLang:Qn(s,ge.TranslationData.sourceLanguage),targetLang:Qn(s,ge.TranslationData.targetLanguage),writingDirection:mt(s,ge.TranslationData.writingDirection),alignment:mt(s,ge.TranslationData.alignment),lines:u})}),r}function ob(e){const t=bs(e),n=yt(t,ge.LensOverlayServerResponse.error),r=n?mt(n,ge.LensOverlayServerError.errorType):0;if(r)throw new Error(`Lens returned server error type ${r}`);const o=yt(t,ge.LensOverlayServerResponse.objectsResponse);return o?{contentLanguage:Qn(yt(o,ge.LensOverlayObjectsResponse.text),ge.Text.contentLanguage),ocr:tb(o),blocks:rb(o)}:{contentLanguage:"",ocr:[],blocks:[]}}const ab=2,ib=7;function ou(e,t,n,r){const o=!!r.targetLang,a=i=>Object.fromEntries(Object.entries(i).filter(([,s])=>s));return JSON.stringify({objectsRequest:{requestContext:{requestId:{uuid:nu().toString(),sequenceId:1,imageSequenceId:1},clientContext:{platform:Qd,surface:eu,localeContext:a({language:r.ocrLang||r.targetLang,region:r.region,timeZone:r.timeZone}),clientFilters:{filter:[o?{filterType:ab,translate:a({targetLanguage:r.targetLang,sourceLanguage:r.sourceLang})}:{filterType:ib}]},renderingContext:{renderingEnvironment:tu}}},imageData:{payload:{imageBytes:e},imageMetadata:{width:t,height:n}}}})}function au(e){let t="";for(let n=0;n<e.length;n+=32768)t+=String.fromCharCode(...e.subarray(n,n+32768));return btoa(t)}function sb(e){const t=e.replace(/\s+/g,"").replace(/-/g,"+").replace(/_/g,"/"),n=atob(t),r=new Uint8Array(n.length);for(let o=0;o<n.length;o+=1)r[o]=n.charCodeAt(o);return r}function lb(e){const t=e.subarray(0,256);if(!t.length)return!1;for(const n of t)if(!(n>=65&&n<=90||n>=97&&n<=122||n>=48&&n<=57||n===43||n===47||n===61||n===45||n===95||n===10||n===13))return!1;return!0}async function cb(e,t,n,r,o){const a=await createImageBitmap(new Blob([e],{type:"image/jpeg"}));try{const i=Math.max(1,Math.round(t*r)),s=Math.max(1,Math.round(n*r)),l=document.createElement("canvas");l.width=i,l.height=s;const c=l.getContext("2d");if(!c)throw new Error("Could not get a 2d canvas context");c.drawImage(a,0,0,i,s);const u=await new Promise(d=>l.toBlob(d,"image/jpeg",o));if(!u)throw new Error("Could not encode the smaller picture");return{bytes:new Uint8Array(await u.arrayBuffer()),width:i,height:s}}finally{a.close()}}const db=[[1,.7],[1,.55],[.85,.55],[.72,.55],[.6,.5],[.5,.5],[.4,.45],[.3,.4]];function ub(e,t,n){return{async build(r){const o=i=>({url:`${n}?%24alt=proto`,headers:{"Content-Type":"application/json","X-Goog-Api-Key":t.apiKey,"X-Goog-Encode-Response-If-Executable":"base64"},body:i}),a=ou(au(e.imageBytes),e.width,e.height,t);if(r(a))return o(a);for(const[i,s]of db){const l=await cb(e.imageBytes,e.width,e.height,i,s),c=ou(au(l.bytes),l.width,l.height,t);if(r(c))return o(c)}throw new Error("The picture does not fit what this userscript host can send, even made small")},decode(r){return lb(r)?sb(new TextDecoder().decode(r)):r}}}const iu="https://lensfrontend-pa.googleapis.com/v1/crupload",pb=3e4;async function su(e,t){const n=await Yd().post({url:iu,headers:{"Content-Type":"application/x-protobuf","X-Goog-Api-Key":t.apiKey},body:J_(e,t),timeoutMs:t.timeoutMs,text:ub(e,t,iu)});try{return ob(n.bytes)}catch(r){throw new Error(`Could not parse the Lens response: ${r.message}`)}}async function hb(e){const t=Yd();let n;try{n=await t.get(e,pb,{...typeof location>"u"?{}:{referer:location.href}})}catch(r){const o=t.hint?.()??"";throw new Error(`Could not fetch the image (${r.message}).${o}`)}return new Blob([n.bytes],{type:n.contentType})}const fb=64;function gb(e,t,n,r,o=fb){if(t%o!==0||e.length<t*t*4||!(n>0)||!(r>0))return null;const a=t/o,i=new Float64Array(o*o);for(let c=0;c<t;c+=1){const u=Math.floor(c/a)*o;for(let d=0;d<t;d+=1){const h=(c*t+d)*4;i[u+Math.floor(d/a)]+=.299*e[h]+.587*e[h+1]+.114*e[h+2]}}const s=new Uint8Array(o*o),l=a*a;for(let c=0;c<s.length;c+=1)s[c]=Math.round(i[c]/l);return{gray:s,coarse:mb(s,o),aspect:n/r}}function mb(e,t){const n=t/8,r=[];for(let s=0;s<8;s+=1)for(let l=0;l<8;l+=1){let c=0;for(let u=0;u<n;u+=1)for(let d=0;d<n;d+=1)c+=e[(s*n+u)*t+l*n+d];r.push(c)}const o=r.reduce((s,l)=>s+l,0)/r.length;let a=0,i=0;for(let s=0;s<64;s+=1)r[s]<=o||(s<32?a|=1<<s:i|=1<<s-32);return[a>>>0,i>>>0]}function lu(e,t,{maxArea:n,maxSide:r}){if(e*t<=n||e<=r&&t<=r)return{width:e,height:t};const o=Math.min(r/e,r/t);return{width:Math.max(1,Math.round(e*o)),height:Math.max(1,Math.round(t*o))}}function ya(e){return e instanceof HTMLImageElement?{width:e.naturalWidth,height:e.naturalHeight}:e instanceof HTMLVideoElement?{width:e.videoWidth,height:e.videoHeight}:{width:e.width,height:e.height}}function xb(e){{const t=e.element;return t.naturalWidth&&t.naturalHeight?t:null}}const er=128;function _b(e,t,n){const r=document.createElement("canvas");r.width=er,r.height=er;const o=r.getContext("2d",{willReadFrequently:!0});if(!o)return{hash:"",face:null};try{o.drawImage(e,0,0,er,er);const{data:a}=o.getImageData(0,0,er,er);let i=2166136261,s=16777619;for(let c=0;c<a.length;c+=1)i=Math.imul(i^a[c],16777619),s=Math.imul(s+a[c]+c,2246822507);const l=c=>(c>>>0).toString(36);return{hash:`${l(i)}.${l(s)}.${t}x${n}`,face:gb(a,er,t,n)}}catch{return{hash:"",face:null}}}function bb(e,t,n){return _b(e,t,n).hash}async function vb(e,t,n=()=>{}){const r=ya(e),{width:o,height:a}=lu(r.width,r.height,t),i=document.createElement("canvas");i.width=o,i.height=a;const s=i.getContext("2d");if(!s)throw new Error("Could not get a 2d canvas context");s.fillStyle="#ffffff",s.fillRect(0,0,o,a),s.drawImage(e,0,0,o,a);const l=await new Promise((c,u)=>{try{i.toBlob(c,"image/jpeg",t.jpegQuality)}catch(d){u(d)}});if(!l)throw new Error("Canvas is tainted");return{imageBytes:new Uint8Array(await l.arrayBuffer()),width:o,height:a,source:e,sourceWidth:r.width,sourceHeight:r.height,release:n}}async function yb(e,t,n){const{width:r,height:o}=lu(t.width,t.height,n),a=document.createElement("canvas");a.width=r,a.height=o;const i=a.getContext("2d");if(!i)throw new Error("Could not get a 2d canvas context");i.fillStyle="#ffffff",i.fillRect(0,0,r,o),i.drawImage(e,t.x,t.y,t.width,t.height,0,0,r,o);const s=await new Promise((l,c)=>{try{a.toBlob(l,"image/jpeg",n.jpegQuality)}catch(u){c(u)}});if(!s)throw new Error("Canvas is tainted");return{bytes:new Uint8Array(await s.arrayBuffer()),width:r,height:o}}async function wb(e){typeof e.decode=="function"&&await Promise.race([e.decode().catch(()=>{}),new Promise(t=>setTimeout(t,2e3))])}async function cu(e){const t=await hb(e);try{const n=await createImageBitmap(t);return{source:n,width:n.width,height:n.height,release:()=>n.close()}}catch(n){const r=await kb(t).catch(()=>null);if(!r)throw n;return{source:r.element,width:r.element.naturalWidth,height:r.element.naturalHeight,release:r.release}}}async function kb(e){const t=URL.createObjectURL(e),n=new Image;n.src=t;try{await n.decode()}catch(r){throw URL.revokeObjectURL(t),r}if(!n.naturalWidth||!n.naturalHeight)throw URL.revokeObjectURL(t),new Error("The image has no size of its own");return{element:n,release:()=>URL.revokeObjectURL(t)}}function Pb(e){return new Promise((t,n)=>{const r=new Image;r.crossOrigin="anonymous",r.decoding="sync",r.onload=()=>t(r),r.onerror=()=>n(new Error("CORS load failed")),r.src=e})}function du(e){try{const t=document.createElement("canvas");t.width=1,t.height=1;const n=t.getContext("2d");return n?(n.drawImage(e,0,0,1,1),n.getImageData(0,0,1,1),!0):!1}catch{return!1}}async function Sb(e,t={}){if(t.bytes&&e.url)return cu(e.url);const n=xb(e);if(n instanceof HTMLImageElement&&await wb(n),n&&du(n)){const o=ya(n);return{source:n,...o,release:()=>{}}}const r=e.url;if(!r)throw new Error(n?"This element is drawn from another origin and cannot be read":"There is nothing to read from this element");try{const o=await Pb(r);if(du(o)){const a=ya(o);return{source:o,...a,release:()=>{}}}}catch{}return cu(r)}const Cb=.7,Eb=1.5,Tb=4,ys=.25,uu=12;function pu(e,t,n){if(n.tileLongImages==="off"||!(e>0&&t>0))return null;const{maxArea:r,maxSide:o}=n,a=Math.max(e,t),i=Math.min(e,t);if(e*t<=r||a<=o)return null;const s=o/a,l=Math.min(1,Math.sqrt(r/(e*t)));if(s>=Cb*l)return null;const c=Math.min(o,Math.floor(r/i));let u=Math.round(Math.min(i*Tb,Math.max(i*Eb,c)));if(u>=a)return null;let d=Math.ceil((a-u*ys)/(u*(1-ys)));if(d>uu&&(d=uu,u=Math.ceil(a/(d-(d-1)*ys))),d<2)return null;const h=Array.from({length:d},(f,x)=>Math.round(x*(a-u)/(d-1))),g=t>=e,b=h.map((f,x)=>{const v=h[x-1],w=h[x+1],k=v===void 0?0:(f+v+u)/2,_=w===void 0?a:(w+f+u)/2;return g?{x:0,y:f,width:e,height:u,bandStart:k,bandEnd:_}:{x:f,y:0,width:u,height:t,bandStart:k,bandEnd:_}});return{width:e,height:t,vertical:g,tiles:b}}function Lb(e,t,n){return pu(e,t,n)?".tiled":""}function $b(e,t,n){return{cx:(t.x+e.cx*t.width)/n.width,cy:(t.y+e.cy*t.height)/n.height,w:e.w*t.width/n.width,h:e.h*t.height/n.height,angle:e.angle}}const fo=(e,t,n)=>e?$b(e,t,n):null;function Ab(e,t,n){return{contentLanguage:e.contentLanguage,ocr:e.ocr.map(r=>({...r,geometry:fo(r.geometry,t,n),lines:r.lines.map(o=>({...o,geometry:fo(o.geometry,t,n),words:o.words.map(a=>({...a,geometry:fo(a.geometry,t,n)}))}))})),blocks:e.blocks.map(r=>({...r,geometry:fo(r.geometry,t,n),lines:r.lines.map(o=>({...o,geometry:fo(o.geometry,t,n)}))}))}}const hu=Math.PI/180;function ws(e,t){const n=e.w*t.width,r=e.h*t.height,o=Math.abs(Math.cos(e.angle*hu)),a=Math.abs(Math.sin(e.angle*hu)),i=(n*o+r*a)/2,s=(n*a+r*o)/2,l=e.cx*t.width,c=e.cy*t.height;return t.vertical?{a0:c-s,a1:c+s,c0:l-i,c1:l+i}:{a0:l-i,a1:l+i,c0:c-s,c1:c+s}}function fu(e){const t=e[0];if(!t)return null;const n={...t};for(const r of e)n.a0=Math.min(n.a0,r.a0),n.a1=Math.max(n.a1,r.a1),n.c0=Math.min(n.c0,r.c0),n.c1=Math.max(n.c1,r.c1);return n}function gu(e,t){const n=[e.geometry,...e.lines.map(r=>r.geometry)];return fu(n.flatMap(r=>r?[ws(r,t)]:[]))}function Mb(e,t){const n=e.lines.flatMap(o=>o.geometry?[Math.min(o.geometry.w*t.width,o.geometry.h*t.height)]:[]).sort((o,a)=>o-a),r=n[Math.floor(n.length/2)]??0;return Math.max(4,r*1.5)}const mu=(e,t)=>Math.max(0,t-e);function Nb(e,t){if(!e.extent||!t.extent)return null;const n=mu(Math.max(e.extent.a0,t.extent.a0),Math.min(e.extent.a1,t.extent.a1)),r=mu(Math.max(e.extent.c0,t.extent.c0),Math.min(e.extent.c1,t.extent.c1));if(n<=0||r<=0)return null;if(n*r>=.5*Math.min(e.area,t.area))return"same";const[o,a]=e.tile<t.tile?[e,t]:[t,e],i=o.cutEnd&&a.cutStart,s=Math.min(e.extent.c1-e.extent.c0,t.extent.c1-t.extent.c0);return i&&r>=.5*s?"pieces":null}function xu(e,t,n){const r=[];e.forEach((i,s)=>{const l=t.tiles[s];if(!l)return;const c=t.vertical?l.y:l.x,u=c+(t.vertical?l.height:l.width);i.forEach((d,h)=>{const g=gu(d,t),b=Mb(d,t),f=!!g&&s>0&&g.a0-c<=b,x=!!g&&s<t.tiles.length-1&&u-g.a1<=b,v=g?(g.a0+g.a1)/2:0,w=!g||v>=l.bandStart&&v<l.bandEnd;r.push({item:d,tile:s,index:h,extent:g,cutStart:f,cutEnd:x,rank:f||x?1:w?3:2,area:g?(g.a1-g.a0)*(g.c1-g.c0):0})})});const o=[...r].sort((i,s)=>s.rank-i.rank||s.area-i.area||i.tile-s.tile||i.index-s.index),a=[];for(const i of o){let s=i;for(const l of a){if(!s)break;if(l.tile===s.tile)continue;const c=Nb(s,l);if(!c)continue;const u=s.rank===1&&l.rank===1;if(c==="same"&&!u){s=null;break}const d=l.extent,h=[];s.item.lines.forEach((f,x)=>{if(!f.geometry)return;const v=ws(f.geometry,t),w=(v.a0+v.a1)/2;(w<d.a0||w>d.a1)&&h.push(x)});const g=h.length?n(s.item,h):null;if(!g){s=null;break}const b=gu(g,t);s={...s,item:g,extent:b,area:b?(b.a1-b.a0)*(b.c1-b.c0):0}}s&&a.push(s)}return a.sort((i,s)=>i.tile-s.tile||i.index-s.index).map(i=>i.item)}function _u(e,t,n){const r=e.geometry;if(!r||Math.abs(r.angle)>1)return r;const o=fu(t.flatMap(c=>c.geometry?[ws(c.geometry,n)]:[]));if(!o)return r;const[a,i,s,l]=n.vertical?[o.c0,o.c1,o.a0,o.a1]:[o.a0,o.a1,o.c0,o.c1];return{cx:(a+i)/2/n.width,cy:(s+l)/2/n.height,w:(i-a)/n.width,h:(l-s)/n.height,angle:0}}function Ib(e,t,n){const r=t.flatMap(o=>e.lines[o]??[]);return{...e,lines:r,geometry:_u(e,r,n)}}function zb(e,t,n){const r=t.flatMap(s=>e.lines[s]??[]),o=r.flatMap(s=>s.words);if(!o.length)return null;const a=Math.min(...o.map(([s])=>s)),i=Math.max(...o.map(([,s])=>s));return{...e,translation:e.translation.slice(a,i),geometry:_u(e,r,n),lines:r.map(s=>({...s,words:s.words.map(([l,c])=>[l-a,c-a])}))}}function Rb(e,t){const n=t.map((r,o)=>{const a=e.tiles[o];return a?Ab(r,a,e):{contentLanguage:"",ocr:[],blocks:[]}});return{contentLanguage:n.find(r=>r.contentLanguage)?.contentLanguage??"",ocr:xu(n.map(r=>r.ocr),e,(r,o)=>Ib(r,o,e)),blocks:xu(n.map(r=>r.blocks),e,(r,o)=>zb(r,o,e))}}const Db=2;function Ob(e){if(e?.name==="TimeoutError")return!1;const t=/\bHTTP (\d{3})\b/.exec(String(e?.message??""))?.[1];return t?t==="408"||t==="429"||!t.startsWith("4"):!0}async function Bb(e,t,n){const{width:r,height:o}=ya(e),a=pu(r,o,t);if(!a){const h=await vb(e,t);return T_(t,g=>su(h,g),n)}const i=a.tiles.length,s=new Array(i),l=async h=>{const g=a.tiles[h];if(!g)return;const b=async()=>{const f=await yb(e,g,t);return su({imageBytes:f.bytes,width:f.width,height:f.height},t)};try{try{s[h]=await b()}catch(f){if(!Ob(f))throw f;s[h]=await b()}}catch(f){throw new Error(`part ${h+1} of ${i} of a long picture: ${f.message}`)}};await l(0);let c=1,u=null;const d=async()=>{for(;!u&&c<i;){const h=c;c+=1;try{await l(h)}catch(g){u??=g}}};if(await Promise.all(Array.from({length:Db},d)),u)throw u;return Rb(a,s)}const bu={RightToLeft:1,TopToBottom:2},ks={Left:0,Right:1,Center:2},yn=3,wa=150,Ps=.02,Hb=new Set(["ar","bal","ckb","dv","fa","he","iw","ji","ks","ps","sd","ug","ur","yi"]),vu=new Set(["ja","zh","ko","yue"]),Fb=Math.PI/180;let Ss;function Ub(){return Ss===void 0&&(Ss=typeof document>"u"?null:document.createElement("canvas").getContext("2d")),Ss}function ka(e,t,n=400){return n===400?`${e}px ${t}`:`${n} ${e}px ${t}`}const Cs=e=>e.split("-")[0]?.toLowerCase()??"";function yu(e,t,n,r,o=wa,a=400){const i=Ub();if(!i)return yn;let s=yn,l=o;for(;s<=l;){const c=s+l>>1;i.font=ka(c,r,a);const u=i.measureText(e),d=u.fontBoundingBoxAscent+u.fontBoundingBoxDescent;u.width>=t||d>=n?l=c-1:s=c+1}return Math.max(yn,Math.min(s-1,o))}function wu(e,t,n){let r="";return t.words.forEach(([o,a],i)=>{r+=e.slice(o,a);const s=t.words[i+1];s?r+=e.slice(a,s[0]):n?.words[0]&&(r+=e.slice(a,n.words[0][0]))}),r}function go(e,t,n,r=!1){const o=[];for(const a of t.split(`
`)){if(!a){o.push("");continue}const i=r?[...a]:a.split(/\s+/),s=r?"":" ";let l="";for(const c of i){const u=l?`${l}${s}${c}`:c;e(u)<=n||!l?l=u:(o.push(l),l=c)}l&&o.push(l)}return o}function qb(e,t,n,r,o,a,i=!1,s=wa){let l=yn,c=s,u=[];for(;l<=c;){const h=l+c>>1;e(h);const g=go(t,r,o,i);g.reduce((f,x)=>Math.max(f,t(x)),0)>=o||g.length*n(h)>=a?c=h-1:(l=h+1,u=g)}const d=Math.max(yn,Math.min(l-1,s));return u.length||(e(d),u=go(t,r,o,i)),{size:d,lines:u}}function Bn(e){const t=(e>>>24&255)/255;return`rgba(${e>>16&255}, ${e>>8&255}, ${e&255}, ${t})`}function ku(e,t){return e.writingDirection!==bu.TopToBottom?!1:t==="keep"?!0:t==="horizontal"?!1:vu.has(Cs(e.targetLang))}function Pu(e){return vu.has(Cs(e.targetLang))}function tr(e){return e.writingDirection===bu.RightToLeft?!0:Hb.has(Cs(e.targetLang))}function Su(e,t,n="auto"){if(n!=="auto")return{left:"flex-start",center:"center",right:"flex-end"}[n];const o={[ks.Left]:"flex-start",[ks.Right]:"flex-end",[ks.Center]:"center"}[e]??"center";return t&&o==="flex-start"?"flex-end":o}const jb=[[4352,4607],[11904,12351],[12353,13311],[13312,19903],[19968,40959],[44032,55215],[63744,64255],[65040,65103],[65280,65376],[65504,65510]],Wb=e=>{const t=e.codePointAt(0)??0;return jb.some(([n,r])=>t>=n&&t<=r)},Kb=new Set("、。，．"),Vb=new Set("ー〜～‐‑‒–—―－…‥（）｛｝〔〕［］【】「」『』〈〉《》");function Cu(e){const t=[];for(const n of e){let r=Wb(n);const o=t[t.length-1];/\s/.test(n)&&o&&(r=o[0]),o&&o[0]===r?o[1]+=n:t.push([r,n])}return t}function Eu(e,t,n){const r=e.angle*Fb,o=Math.abs(Math.cos(r)),a=Math.abs(Math.sin(r)),i=e.w*o+e.h*a,s=e.w*a+e.h*o,l=Math.min(1,t/i,n/s),c=e.w*l,u=e.h*l,d=(c*o+u*a)/2,h=(c*a+u*o)/2,g=(b,f,x)=>f*2>=x?x/2:Math.min(Math.max(b,f),x-f);return{cx:g(e.cx,d,t),cy:g(e.cy,h,n),w:c,h:u}}const Es=(e,t,n)=>({left:(e.cx-e.w/2)*t,right:(e.cx+e.w/2)*t,top:(e.cy-e.h/2)*n,bottom:(e.cy+e.h/2)*n}),Pa=2;function Ts(e,t,n,r,o){const a=(e.right-e.left)*(n-1)/2,i=(e.bottom-e.top)*(n-1)/2;let s=Math.max(0,e.left-a),l=Math.min(r,e.right+a),c=Math.max(0,e.top-i),u=Math.min(o,e.bottom+i);for(const d of t)d.bottom>e.top&&d.top<e.bottom&&(d.right<=e.left&&(s=Math.max(s,d.right+Pa)),d.left>=e.right&&(l=Math.min(l,d.left-Pa))),d.right>e.left&&d.left<e.right&&(d.bottom<=e.top&&(c=Math.max(c,d.bottom+Pa)),d.top>=e.bottom&&(u=Math.min(u,d.top-Pa)));return{left:Math.min(s,e.left),right:Math.max(l,e.right),top:Math.min(c,e.top),bottom:Math.max(u,e.bottom)}}function Gb(e){return e===!0||e==="on"?"on":e===!1||e==="off"?"off":"auto"}const Yb=3,Xb=12,Jb=2.5,Zb=3.2,Qb=4,ev=.15,Ls=e=>{const t=[...e].sort((n,r)=>n-r);return t[t.length>>1]??0};function tv(e,t,n=Yb){if(e.length<Math.max(2,n))return!1;const r=t.right-t.left,o=t.bottom-t.top,a=e.length>=Qb?Zb:Jb;if(!(r>0)||!(o>0)||r>a*o)return!1;const i=[...e].sort((u,d)=>u.top+u.bottom-(d.top+d.bottom));for(let u=1;u<i.length;u+=1){const d=i[u-1];if(i[u].top<(d.top+d.bottom)/2)return!1}const s=i.map(u=>(u.right-u.left)/Math.max(1,u.bottom-u.top));if(Ls(s)>Xb)return!1;const l=i.map(u=>(u.left+u.right)/2),c=Ls(l);return l.every(u=>Math.abs(u-c)<=ev*r)}function Tu(e,t){return t>0&&e.some(n=>n<t)}function nv(e,t,n){if(e.length<2||e.length!==t.length||!Tu(t,n))return!1;const r=e.map((o,a)=>({cy:(o.top+o.bottom)/2,size:Math.max(t[a]??0,n)})).sort((o,a)=>o.cy-a.cy);for(let o=1;o<r.length;o+=1){const a=r[o-1],i=r[o];if(i.cy-a.cy<(a.size+i.size)/2)return!0}return!1}const rv=32,ov=.4,av=.3,Lu=(e,t,n)=>({x0:Math.max(0,Math.min(t,Math.floor(e.left))),y0:Math.max(0,Math.min(n,Math.floor(e.top))),x1:Math.max(0,Math.min(t,Math.ceil(e.right))),y1:Math.max(0,Math.min(n,Math.ceil(e.bottom)))});function iv(e,t,n,r,o=1/0){const{data:a,width:i,height:s}=e;if(i<1||s<1)return null;const l=t.map(y=>Lu(y,i,s)).filter(y=>y.x1>y.x0&&y.y1>y.y0);if(!l.length)return null;const c=new Uint32Array(4096),u=y=>a[y]>>4<<8|a[y+1]>>4<<4|a[y+2]>>4;let d=0;for(const y of l)for(let q=y.y0;q<y.y1;q+=1)for(let z=y.x0;z<y.x1;z+=1){const Z=u((q*i+z)*4);c[Z]=c[Z]+1,d+=1}let h=0;for(let y=1;y<c.length;y+=1)c[y]>c[h]&&(h=y);let g=0,b=0,f=0,x=0;for(const y of l)for(let q=y.y0;q<y.y1;q+=1)for(let z=y.x0;z<y.x1;z+=1){const Z=(q*i+z)*4;u(Z)===h&&(g+=a[Z],b+=a[Z+1],f+=a[Z+2],x+=1)}if(!x)return null;g/=x,b/=x,f/=x;const v=new Uint8Array(i*s);for(let y=0,q=0;y<v.length;y+=1,q+=4)Math.max(Math.abs(a[q]-g),Math.abs(a[q+1]-b),Math.abs(a[q+2]-f))<=rv&&(v[y]=1);for(const y of n){const q=Lu(y,i,s);for(let z=q.y0;z<q.y1;z+=1)v.fill(3,z*i+q.x0,z*i+q.x1)}const w=new Int32Array(i*s);let k=0,_=0;for(const y of l)for(let q=y.y0;q<y.y1;q+=1)for(let z=q*i+y.x0;z<q*i+y.x1;z+=1)v[z]===1&&(v[z]=2,w[k]=z,k+=1,_+=1);if(_<d*ov)return null;for(;k>0;){k-=1;const y=w[k],q=y%i;q>0&&v[y-1]===1&&(v[y-1]=2,w[k]=y-1,k+=1),q<i-1&&v[y+1]===1&&(v[y+1]=2,w[k]=y+1,k+=1),y>=i&&v[y-i]===1&&(v[y-i]=2,w[k]=y-i,k+=1),y+i<v.length&&v[y+i]===1&&(v[y+i]=2,w[k]=y+i,k+=1)}for(let y=0;y<s;y+=1)if(r.left&&v[y*i]===2||r.right&&v[y*i+i-1]===2)return null;for(let y=0;y<i;y+=1)if(r.top&&v[y]===2||r.bottom&&v[(s-1)*i+y]===2)return null;let S=s,P=0;const C=[];for(const y of l){for(let q=y.y0;q<y.y1;q+=1)v.fill(2,q*i+y.x0,q*i+y.x1);S=Math.min(S,y.y0),P=Math.max(P,y.y1),C.push(Math.min(y.x1-y.x0,y.y1-y.y0))}const L=Ls(C);for(let y=S;y<P;y+=1){let q=-1;for(let z=0;z<i;z+=1)if(v[y*i+z]===2){if(q>=0&&z-q>1&&z-q-1<=L){let Z=!0;for(let F=q+1;F<z;F+=1)v[y*i+F]===3&&(Z=!1);Z&&v.fill(2,y*i+q+1,y*i+z)}q=z}}const I=new Int32Array(s).fill(-1),M=new Int32Array(s).fill(-1),D=[...l].sort((y,q)=>y.y0+y.y1-(q.y0+q.y1))[l.length>>1],W=Math.min(s-1,D.y0+D.y1>>1),Y=Math.min(i-1,D.x0+D.x1>>1);let de=Y,X=Y+1;for(;de>0&&v[W*i+de-1]===2;)de-=1;for(;X<i&&v[W*i+X]===2;)X+=1;I[W]=de,M[W]=X;const Q=(y,q,z)=>{let Z=0,F=q;for(;F>0&&v[y*i+F]===2&&v[y*i+F-1]===2;)F-=1;for(;F<z;){if(v[y*i+F]!==2){F+=1;continue}let se=F;for(;se<i&&v[y*i+se]===2;)se+=1;const A=Math.min(se,z)-Math.max(F,q);A>Z&&(Z=A,I[y]=F,M[y]=se),F=se}return Z>0};let re=W,G=W+1;for(let y=W-1;y>=0&&Q(y,I[y+1],M[y+1]);y-=1)re=y;for(let y=W+1;y<s&&Q(y,I[y-1],M[y-1]);y+=1)G=y+1;let T=0;for(let y=re;y<G;y+=1)T=Math.max(T,M[y]-I[y]);const B=y=>M[y]-I[y]<T*av;for(;re<S&&B(re);)re+=1;for(;G>P&&B(G-1);)G-=1;let oe=0;for(let y=re;y<G;y+=1)oe+=M[y]-I[y];return oe>o?null:{width:i,height:s,top:re,bottom:G,left:I,right:M}}function sv(e,t,n,r,o){return{top:n+e.top*o,bottom:n+e.bottom*o,span(a,i){const s=Math.floor((a-n)/o),l=Math.ceil((i-n)/o);if(s<e.top||l>e.bottom||l<=s)return null;let c=-1/0,u=1/0;for(let d=s;d<l;d+=1)c=Math.max(c,e.left[d]),u=Math.min(u,e.right[d]);return u>c?[t+c*r,t+u*r]:null}}}function lv(e,t,n,r){return{top:t-r,bottom:t+r,span(o,a){const i=Math.max(Math.abs(o-t),Math.abs(a-t))/r;if(!(i<1)||!(n>0))return null;const s=n*Math.sqrt(1-i*i);return[e-s,e+s]}}}const cv=.25;function $u(e,t,n,r,o){const a=r*o,i=r*cv,s=(n.top+n.bottom)/2,l=n.bottom-n.top;for(let c=1;c*a<=l&&c<=e.length;c+=1){const u=[];let d=0;const h=s-c*a/2;for(let g=0;g<c&&d<e.length;g+=1){const b=h+g*a+(a-r)/2,f=n.span(b-i,b+r+i);if(!f)break;const x=f[0]+i,v=f[1]-i,w=d;let k=0;for(;d<e.length;){const _=k+(d>w?t:0)+e[d];if(_>v-x)break;k=_,d+=1}if(d===w)break;u.push({from:w,to:d,left:x,right:v,y:b})}if(d>=e.length)return u}return null}function dv(e,t,n,r,o,a){const i=$u(t.map(e),n?e(n):0,r,o,a);if(!i)return null;const s=[];for(const l of i){const c=t.slice(l.from,l.to).join(n);if(e(c)>l.right-l.left)return null;s.push({text:c,left:l.left,right:l.right,y:l.y})}return s}function uv(e,t,n,r,o,a=!1,i=wa){const s=n.trim().replace(/\s+/g," ");if(!s)return null;const l=a?[...s]:s.split(" "),c=a?"":" ",u=Math.max(yn,Math.floor(i));e(u);const d=l.map(t),h=c?t(c):0;for(let g=u;g>=yn;g-=1){const b=g/u;if(!$u(d.map(x=>x*b),h*b,r,g,o))continue;e(g);const f=dv(t,l,c,r,g,o);if(f)return{size:g,lines:f}}return null}function pv(e,t,n){const r=e.cx*t,o=e.cy*n,a=e.w*t/2,i=e.h*n/2,s=e.angle*Math.PI/180,l=Math.cos(s),c=Math.sin(s);return[[-a,-i],[a,-i],[a,i],[-a,i]].map(([u,d])=>({x:r+u*l-d*c,y:o+u*c+d*l}))}const hv=(e,t,n)=>(t.x-e.x)*(n.y-e.y)-(t.y-e.y)*(n.x-e.x);function fv(e){if(e.length<3)return[...e];const t=[...e].sort((r,o)=>r.x-o.x||r.y-o.y),n=r=>{const o=[];for(const a of r){for(;o.length>=2;){const i=o[o.length-1],s=o[o.length-2];if(hv(s,i,a)>0)break;o.pop()}o.push(a)}return o.pop(),o};return[...n(t),...n([...t].reverse())]}function gv(e,t,n,r){if(t.length<3)return;e.save(),e.beginPath();const[o,...a]=t;e.moveTo(o.x,o.y);for(const i of a)e.lineTo(i.x,i.y);e.closePath(),e.fillStyle=n,r>0&&(e.strokeStyle=n,e.lineWidth=r*2,e.lineJoin="round",e.lineCap="round",e.stroke()),e.fill(),e.restore()}const Lr=Math.PI/180;function $r(e,t,n,r,o,a){o<=0||!a||(e.save(),e.strokeStyle=a,e.lineWidth=o*2,e.lineJoin="round",e.lineCap="round",e.miterLimit=2,e.strokeText(t,n,r),e.restore())}function mv({ctx:e},t,n,r,o,a,i,s){const l=o*1.16;let c=0;for(const[d,h]of Cu(t))c+=d?l*[...h].length:e.measureText(h).width;let u=(r-c)/2;e.textBaseline="top",e.textAlign="left";for(const[d,h]of Cu(t))if(d)for(const g of h){const b=e.measureText(g).width;if(Vb.has(g)){e.save(),e.translate(n/2,u+l/2),e.rotate(90*Lr),e.textAlign="center",e.textBaseline="middle",$r(e,g,0,0,i,s),e.fillStyle=a,e.fillText(g,0,0),e.restore(),u+=l;continue}const f=Kb.has(g),x=(n-b)/2+(f?b*.45:0),v=u-(f?l*.4:0);$r(e,g,x,v,i,s),e.fillStyle=a,e.fillText(g,x,v),u+=l}else{const g=e.measureText(h).width;e.save(),e.translate(n/2,u),e.rotate(90*Lr),$r(e,h,0,-o/2,i,s),e.fillStyle=a,e.fillText(h,0,-o/2),e.restore(),u+=g}}function xv(e,t,n,r){const o=t.geometry;if(!o||o.w<=0||o.h<=0)return;const{ctx:a,width:i,height:s,fontFamily:l,fontWeight:c}=e,u=Eu({cx:(r.left+r.right)/2,cy:(r.top+r.bottom)/2,w:r.right-r.left,h:r.bottom-r.top,angle:o.angle},i,s),d=u.w,h=u.h,g=t.lines[0];if(!g)return;const b=t.translation.trim();if(!b)return;a.save(),a.translate(u.cx,u.cy),a.rotate(o.angle*Lr),a.direction=tr(t)?"rtl":"ltr";const f=n.lineSpacing>0?n.lineSpacing:1.25,x=Pu(t),v=re=>a.measureText(re).width,w=re=>re.reduce((G,T)=>Math.max(G,v(T)),0),k=re=>{a.font=ka(re,l,c)},{size:_}=qb(k,v,re=>re*f,b,d,h,x,e.maxFontPx),S=n.keepMinSize?Math.max(yn,e.minFontPx):yn;let P=Math.max(_,e.minFontPx);k(P);let C=go(v,b,d,x);const L=w(C);if(L>d&&P>S&&(P=Math.max(S,P*d/L),k(P),C=go(v,b,d,x)),n.fitToBox)for(let re=0;re<3;re+=1){const G=C.length*P*f;if(G<=h||P<=S)break;P=Math.max(S,P*h/G),k(P),C=go(v,b,d,x)}const I=P*f,M=Math.max(d,w(C)),D=C.length*I;(M>d||D>h)&&Mu(e,{w:M,h:D},{cx:u.cx,cy:u.cy,angle:o.angle,rtl:tr(t)}),a.textAlign="left",a.textBaseline="top";const W=n.textColor||Bn(g.textColor),Y=Math.max(0,Math.round(P*Ps*2*n.outlineScale)),de=n.outlineColor||Bn(g.bgColor),X=Su(t.alignment,tr(t),n.textAlign);let Q=-D/2;for(const re of C){const G=a.measureText(re).width,T=X==="flex-start"?-M/2:X==="flex-end"?M/2-G:-G/2;$r(a,re,T,Q,Y,de),a.fillStyle=W,a.fillText(re,T,Q),Q+=I}a.restore()}const _v=1.5,bv=12e4,vv=.5,yv=1,wv=1.6;function kv(e,t,n,r,o,a,i){const s=Math.max(o.right-o.left,o.bottom-o.top)*_v;if(!(s>0))return null;const l=Ts(o,i,1e6,n,r),c={left:o.left-s>l.left,top:o.top-s>l.top,right:o.right+s<l.right,bottom:o.bottom+s<l.bottom},u=Math.floor(Math.max(l.left,o.left-s)/t),d=Math.floor(Math.max(l.top,o.top-s)/t),h=Math.ceil(Math.min(l.right,o.right+s)/t)-u,g=Math.ceil(Math.min(l.bottom,o.bottom+s)/t)-d;if(h<2||g<2)return null;const b=Math.min(1,Math.sqrt(bv/(h*g))),f=Math.max(1,Math.round(h*b)),x=Math.max(1,Math.round(g*b)),v=h/f*t,w=g/x*t,k=u*t,_=d*t;let S;try{const L=document.createElement("canvas");L.width=f,L.height=x;const I=L.getContext("2d",{willReadFrequently:!0});if(!I)return null;I.fillStyle="#ffffff",I.fillRect(0,0,f,x),I.imageSmoothingQuality="high",I.drawImage(e,u,d,h,g,0,0,f,x),S=I.getImageData(0,0,f,x)}catch{return null}const P=(L,I=0)=>({left:(L.left-I-k)/v,right:(L.right+I-k)/v,top:(L.top-I-_)/w,bottom:(L.bottom+I-_)/w}),C=iv(S,a.map(L=>P(L)),i.map(L=>P(L,2)),c,vv*n*r/(v*w));return C?{mask:C,x:k,y:_,scaleX:v,scaleY:w}:null}function Au(e,t,n,r,o){const a=t.lines[0],i=t.translation.trim();if(!a||!i)return!1;const{ctx:s,fontFamily:l,fontWeight:c}=e,u=n.lineSpacing>0?n.lineSpacing:1.25,d=_=>s.measureText(_).width,h=_=>{s.font=ka(_,l,c)},g=t.lines.flatMap(_=>_.geometry?[Math.min(_.geometry.w*e.width,_.geometry.h*e.height)]:[]).sort((_,S)=>_-S),b=g[g.length>>1]??0,f=b>0?Math.min(e.maxFontPx,Math.max(b*wv,e.minFontPx)):e.maxFontPx;s.save(),s.translate(o.x,o.y),s.rotate(o.angle*Lr),s.direction=tr(t)?"rtl":"ltr";const x=uv(h,d,i,r,u,Pu(t),f);if(!x||x.size<e.minFontPx&&(!n.fitToBox||n.keepMinSize))return s.restore(),!1;s.textAlign="left",s.textBaseline="top";const v=n.textColor||Bn(a.textColor),w=Math.max(0,Math.round(x.size*Ps*2*n.outlineScale)),k=n.outlineColor||Bn(a.bgColor);for(const _ of x.lines){const S=d(_.text),P=n.textAlign==="left"?_.left:n.textAlign==="right"?_.right-S:(_.left+_.right-S)/2;$r(s,_.text,P,_.y,w,k),s.fillStyle=v,s.fillText(_.text,P,_.y)}return s.restore(),!0}function Pv(e,t,n){const{ctx:r,width:o,height:a}=e,i=[];let s=1/0;for(const u of t.lines)u.geometry&&(i.push(...pv(u.geometry,o,a)),s=Math.min(s,u.geometry.w*o,u.geometry.h*a));if(i.length<3)return;const l=t.lines.find(u=>u.geometry)??t.lines[0];if(!l)return;const c=Number.isFinite(s)?s*n.hullPadding:0;gv(r,fv(i),n.fillColor||Bn(l.bgColor),c)}function Mu(e,t,n){const r=n.angle*Lr,o=Math.abs(Math.cos(r)),a=Math.abs(Math.sin(r)),i=(t.w*o+t.h*a)/2,s=(t.w*a+t.h*o)/2,l=(g,b,f,x)=>b*2>=f?x?f-b-g:b-g:g-b<0?b-g:g+b>f?f-b-g:0,c=l(n.cx,i,e.width,n.rtl),u=l(n.cy,s,e.height,!1);if(c===0&&u===0)return;const d=Math.cos(r),h=Math.sin(r);e.ctx.translate(c*d+u*h,u*d-c*h)}const Sv=8e6,Cv=3e4,Sa=new Map;let $s=0,Nu;async function Ev(e){clearTimeout(Nu),Nu=setTimeout(()=>{Sa.clear(),$s=0},Cv);const t=Sa.get(e);if(t)return t;const n=await createImageBitmap(new Blob([e],{type:"image/webp"})),r=n.width*n.height;return!Sa.has(e)&&$s+r<=Sv&&(Sa.set(e,n),$s+=r),n}async function As(e,t,n,r,o,a=!1,i=!1){const s=n.geometry;if(!s||s.w<=0||s.h<=0)return;const{ctx:l,width:c,height:u,fontFamily:d,fontWeight:h}=e,g=o.fillColor||Bn(n.bgColor),b=s.w*c,f=s.h*u,x=s.cx*c,v=s.cy*u,w=o.drawBackground&&!i?n.background:null;if(l.save(),l.translate(x,v),l.rotate(s.angle*Lr),w){const _=w.hPad*f*o.patchPadding,S=w.vPad*f*o.patchPadding;try{const P=await Ev(w.bytes);l.drawImage(P,-(b+_)/2,-(f+S)/2,b+_,f+S)}catch{l.fillStyle=g,l.fillRect(-b/2,-f/2,b,f)}}else o.drawBackground&&!i&&(l.fillStyle=g,l.fillRect(-b/2,-f/2,b,f));const k=a?"":wu(t.translation,n,r);if(k.trim()){const _=ku(t,o.verticalText),S=yu(k,_?f:b,_?b:f,d,e.maxFontPx,h),P=Math.max(S,e.minFontPx);l.font=ka(P,d,h),l.direction=tr(t)?"rtl":"ltr";const C=o.textColor||Bn(n.textColor),L=o.drawBackground,I=L&&o.outlineScale>0?Math.max(1,Math.round(P*Ps*o.outlineScale)):0,M=L?o.outlineColor||Bn(n.bgColor):null,D=P>S,W=l.measureText(k).width,Y=D?Math.min(Math.max(b,W+P*.4),c):b,de=D?Math.min(Math.max(f,P*1.35),u):f;if(Mu(e,{w:Y,h:de},{cx:x,cy:v,angle:s.angle,rtl:tr(t)}),D&&o.drawBackground&&!i&&(l.fillStyle=g,l.fillRect(-Y/2,-de/2,Y,de)),l.translate(-Y/2,-de/2),_)mv(e,k,Y,de,P,C,I,M);else{const X=Su(t.alignment,tr(t),o.textAlign),Q=l.measureText(k).width,re=X==="flex-start"?0:X==="flex-end"?Y-Q:(Y-Q)/2;l.textAlign="left",l.textBaseline="middle",$r(l,k,re,de/2,I,M),l.fillStyle=C,l.fillText(k,re,de/2)}}l.restore()}async function Tv(...e){const t=await Iu(...e),n=await new Promise(r=>t.toBlob(r,"image/png"));if(!n)throw new Error("Could not encode the translated image");return n}async function Iu(e,t,n,r,o,a=t,i){const s=Math.min(Math.max(1,Math.round(o.supersample)),Math.max(1,Math.floor(o.maxCanvasSide/Math.max(t,n)))),l=t*s,c=n*s,u=document.createElement("canvas");u.width=l,u.height=c;const d=u.getContext("2d");if(!d)throw new Error("Could not get a 2d canvas context");d.imageSmoothingQuality="high",d.drawImage(e,0,0,l,c);const h=o.fontFamily||"system-ui, -apple-system, sans-serif",g=l/Math.max(1,a),b=o.mangaMode?Math.max(o.minReadablePx,o.mangaMinPx):o.minReadablePx,f={ctx:d,width:l,height:c,fontFamily:h,fontWeight:o.fontWeight,minFontPx:b>0?b*g:0,maxFontPx:wa*s},x=r.map(_=>_.geometry?Es(_.geometry,l,c):null),v=o.mangaMode?Math.max(1,o.mangaBoxGrowth):1,w=Gb(o.reflowHorizontal),k=o;for(const[_,S]of r.entries()){const P=i?.[_];if(P?.original)continue;const C=P?.text!==void 0?{...S,translation:P.text}:S,L=P?.color||P?.outline?{...k,textColor:P.color||k.textColor,outlineColor:P.outline||k.outlineColor}:k,I=N_(P)&&!!C.geometry,M=C.writingDirection===2,D=!L.mangaMode&&ku(C,L.verticalText),W=L.drawBackground&&(L.eraseMode==="hull"||L.mangaMode);if(W&&Pv(f,C,L),P?.hidden){if(!W)for(const G of C.lines)await As(f,C,G,void 0,L,!0);continue}let Y=I||!!C.geometry&&!D&&(M||w==="on"),de=L.mangaMode;const X=x[_],Q=C.lines.flatMap(G=>G.geometry?[Es(G.geometry,l,c)]:[]);if(!Y&&!M&&w==="auto"&&X&&Q.length>=2&&f.minFontPx>0){const G=[],T=[];for(const[B,oe]of C.lines.entries()){if(!oe.geometry)continue;const y=wu(C.translation,oe,C.lines[B+1]);T.push(Es(oe.geometry,l,c)),G.push(y.trim()?yu(y,oe.geometry.w*l,oe.geometry.h*c,h,f.maxFontPx,L.fontWeight):f.minFontPx)}tv(Q,X,L.mangaMode?2:void 0)?Y=de=Tu(G,f.minFontPx):nv(T,G,f.minFontPx)&&(Y=!0)}for(let G=0;G<C.lines.length;G+=1){const T=C.lines[G];T&&(Y?W||await As(f,C,T,C.lines[G+1],L,!0):await As(f,C,T,C.lines[G+1],L,!1,W))}const re=I&&X&&(P?.scale!==void 0||P?.dx||P?.dy);if(re&&X){const G=(X.left+X.right)/2,T=(X.top+X.bottom)/2,B=P?.scale??1;d.save(),d.translate(G+(P?.dx??0)*l,T+(P?.dy??0)*c),d.scale(B,B),d.translate(-G,-T)}if(Y&&X&&C.geometry){const G=x.filter((B,oe)=>B!==null&&oe!==_);let T=!1;if(L.bubbleShape){const B=C.geometry.angle,oe=Math.abs(B)<=yv?kv(e,s,l,c,X,Q,G):null;if(oe){const y=sv(oe.mask,oe.x,oe.y,oe.scaleX,oe.scaleY);T=Au(f,C,L,y,{x:0,y:0,angle:0})}else if(de){const y=Ts(X,G,Math.max(v,Math.SQRT2),l,c),q=Eu({cx:(y.left+y.right)/2,cy:(y.top+y.bottom)/2,w:y.right-y.left,h:y.bottom-y.top,angle:B},l,c);T=Au(f,C,L,lv(0,0,q.w/2,q.h/2),{x:q.cx,y:q.cy,angle:B})}}T||xv(f,C,L,Ts(X,G,v,l,c))}re&&d.restore()}return u}const Lv="lens-translate",$v=3,Dt="responses",$t="meta",Hn="faces";let mo=null;function Av(){return mo||(mo=new Promise(e=>{let t;try{t=indexedDB.open(Lv,$v)}catch{e(null);return}t.onupgradeneeded=n=>{const r=n.oldVersion,o=t.result;r<2&&(o.objectStoreNames.contains(Dt)&&o.deleteObjectStore(Dt),o.objectStoreNames.contains($t)&&o.deleteObjectStore($t)),o.objectStoreNames.contains(Dt)||o.createObjectStore(Dt,{keyPath:"key"}),o.objectStoreNames.contains($t)||o.createObjectStore($t,{keyPath:"key"}).createIndex("used","used"),o.objectStoreNames.contains(Hn)||o.createObjectStore(Hn,{keyPath:"key"})},t.onsuccess=()=>{const n=t.result;n.onversionchange=()=>{n.close(),mo=null},e(n)},t.onerror=()=>e(null),t.onblocked=()=>e(null)}),mo)}function Ar(e,t,n){return Av().then(r=>new Promise(o=>{if(!r){o(!1);return}try{const a=r.transaction(t,e);a.oncomplete=()=>o(!0),a.onabort=()=>o(!1),a.onerror=()=>o(!1),n(a)}catch{o(!1)}}))}const zu=e=>[e.targetLang,e.sourceLang,e.ocrLang].join("|"),Ru=(e,t)=>`${e}\0${zu(t)}`;function Mv(e){let t=0;for(const n of e.blocks){t+=n.translation.length*2;for(const r of n.lines)t+=r.background?.bytes.byteLength??0}return t}const Nv=6e4,xo=new Map;async function Iv(e){let t;return await Ar("readonly",[Dt],n=>{const r=n.objectStore(Dt).get(e);r.onsuccess=()=>{t=r.result}}),t&&!Tr(t.result)?t:void 0}const Du=new WeakMap;let _o=null;async function zv(e,t,n){if(!e||!t.persistCache)return null;let r=Ru(e,t),o=await Iv(r);if(!o)return null;const a=M_(o.result.edits,o.result.blocks?.length??0);a?o.result.edits=a:delete o.result.edits,Du.set(o.result,r);const i=Date.now();if(i-(xo.get(r)??0)>=Nv){xo.set(r,i);const s={key:r,used:i,bytes:o.bytes};Ar("readwrite",[$t],l=>{l.objectStore($t).put(s)})}return o.result}let wn=null,Ca=0;const Rv=50;async function Ou(){let e=[];return await Ar("readonly",[$t],t=>{const n=t.objectStore($t).getAll();n.onsuccess=()=>{e=n.result}}),e}const Dv=e=>e.storeBytes??e.cacheBytes;async function Ov(e,t,n,r){const o=Dv(n);if(!e||!n.persistCache||o<=0||Tr(t))return;let a=null;const i=Mv(t)+0;if(i>o)return;const s=Ru(e,n),l=Date.now(),c={key:s,hash:e,languages:zu(n),result:t,bytes:i};let u=i;const d={key:s,used:l,bytes:i};await Ar("readwrite",[Dt,$t,Hn],g=>{const b=g.objectStore($t),f=b.get(s);f.onsuccess=()=>{u=i-(f.result?.bytes??0),g.objectStore(Dt).put(c),b.put(d),a||g.objectStore(Hn).delete(s)}})&&(Du.set(t,s),_o&&(_o=[..._o.filter(g=>g.key!==s),...d.near?[d]:[]]),xo.set(s,l),Ca+=1,Ca>=Rv&&(wn=null),wn!==null&&(wn+=u),await Bv(o))}async function Bv(e){if(wn===null&&(wn=(await Ou()).reduce((r,o)=>r+o.bytes,0),Ca=0),wn<=e)return;let t=wn;wn=await Ar("readwrite",[Dt,$t,Hn],r=>{const o=r.objectStore($t),a=r.objectStore(Dt),i=r.objectStore(Hn),s=o.index("used").openCursor();s.onsuccess=()=>{const l=s.result;if(!l||t<=e)return;const c=l.value;t-=c.bytes,a.delete(c.key),i.delete(c.key),xo.delete(c.key),l.delete(),l.continue()}})?t:null,_o=null}async function Hv(){await Ar("readwrite",[Dt,$t,Hn],e=>{e.objectStore(Dt).clear(),e.objectStore($t).clear(),e.objectStore(Hn).clear()}),xo.clear(),_o=null,wn=0,Ca=0}async function Bu(){const e=await Ou();return{entries:e.length,bytes:e.reduce((t,n)=>t+n.bytes,0)}}const Ea="gallery.reader",Hu="settings",bo={lensMangaMode:!0,lensBubbleShape:!0,lensReflowHorizontal:"auto",lensMangaBoxGrowth:1.45,lensMangaMinPx:14,lensVerticalText:"auto",lensFitToBox:!0,lensKeepMinSize:!1,lensLineSpacing:1.25,lensTextAlign:"auto",lensDrawBackground:!0,lensEraseMode:"patch",lensHullPadding:.45,lensPatchPadding:1,lensFillColor:"",lensFontFamily:"",lensFontWeight:400,lensTextColor:"",lensOutlineColor:"",lensOutlineScale:1,lensMinReadablePx:12,lensSupersample:2},tt={interceptThumbs:!0,wheelPaging:!0,wheelAction:"zoom",rtl:!1,prefetchNext:!0,cacheImages:!0,showThumbnails:!0,animations:!0,viewMode:"single",firstPageSingle:!0,autoWideSingle:!0,lensEnabled:!0,lensTargetLang:"ru",lensSourceLang:"",lensOcrLang:"",lensTileLongImages:"auto",lensJpegQuality:.4,lensMaxSide:1600,lensPersistCache:!0,...bo},Fv=new Set(["single","double","scroll-v","scroll-h"]),Uv=new Set(["zoom","page"]),qv=new Set(["patch","hull"]),jv=new Set(["off","auto","on"]),Wv=new Set(["auto","keep","horizontal"]),Kv=new Set(["auto","left","center","right"]),Vv=new Set(["auto","off"]),Gv=new Set([300,400,500,600,700,800]),Yv=new Set([1,2,3]),Xv=/^#[0-9a-f]{6}$/i;function Jt(e,t,n,r){const o=typeof e=="number"?e:typeof e=="string"?Number.parseFloat(e):Number.NaN;return Number.isFinite(o)?Math.max(n,Math.min(r,o)):t}function Ms(e){if(typeof e!="string")return"";const t=e.trim();return Xv.test(t)?t.toLowerCase():""}function Fu(e){if(!e||typeof e!="object")return{...tt};const t=e,n=w=>typeof t[w]=="boolean"?t[w]:tt[w],r=t.viewMode==="scroll"?"scroll-v":typeof t.viewMode=="string"&&Fv.has(t.viewMode)?t.viewMode:tt.viewMode,o=typeof t.wheelAction=="string"&&Uv.has(t.wheelAction)?t.wheelAction:tt.wheelAction,a=t.lensEraseMode==="blur"||t.lensEraseMode==="solid"?"hull":typeof t.lensEraseMode=="string"&&qv.has(t.lensEraseMode)?t.lensEraseMode:tt.lensEraseMode,i=t.lensReflowHorizontal===!0?"on":t.lensReflowHorizontal===!1?"off":typeof t.lensReflowHorizontal=="string"&&jv.has(t.lensReflowHorizontal)?t.lensReflowHorizontal:tt.lensReflowHorizontal,s=typeof t.lensVerticalText=="string"&&Wv.has(t.lensVerticalText)?t.lensVerticalText:tt.lensVerticalText,l=typeof t.lensTextAlign=="string"&&Kv.has(t.lensTextAlign)?t.lensTextAlign:tt.lensTextAlign,c=typeof t.lensTileLongImages=="string"&&Vv.has(t.lensTileLongImages)?t.lensTileLongImages:tt.lensTileLongImages,u=typeof t.lensTargetLang=="string"&&t.lensTargetLang.trim()?t.lensTargetLang.trim():tt.lensTargetLang,d=typeof t.lensSourceLang=="string"?t.lensSourceLang.trim():"",h=typeof t.lensOcrLang=="string"?t.lensOcrLang.trim():"",g=typeof t.lensFontFamily=="string"?t.lensFontFamily.trim():"",b=Math.round(Jt(t.lensFontWeight,tt.lensFontWeight,300,800)),f=Gv.has(b)?b:tt.lensFontWeight,x=Math.round(Jt(t.lensSupersample,tt.lensSupersample,1,3)),v=Yv.has(x)?x:tt.lensSupersample;return{interceptThumbs:n("interceptThumbs"),wheelPaging:n("wheelPaging"),wheelAction:o,rtl:n("rtl"),prefetchNext:n("prefetchNext"),cacheImages:n("cacheImages"),showThumbnails:n("showThumbnails"),animations:n("animations"),viewMode:r,firstPageSingle:n("firstPageSingle"),autoWideSingle:n("autoWideSingle"),lensEnabled:n("lensEnabled"),lensTargetLang:u,lensSourceLang:d,lensOcrLang:h,lensTileLongImages:c,lensMangaMode:n("lensMangaMode"),lensBubbleShape:n("lensBubbleShape"),lensReflowHorizontal:i,lensMangaBoxGrowth:Math.round(Jt(t.lensMangaBoxGrowth,tt.lensMangaBoxGrowth,1,3)*100)/100,lensMangaMinPx:Math.round(Jt(t.lensMangaMinPx,tt.lensMangaMinPx,0,64)),lensVerticalText:s,lensFitToBox:n("lensFitToBox"),lensKeepMinSize:n("lensKeepMinSize"),lensLineSpacing:Math.round(Jt(t.lensLineSpacing,tt.lensLineSpacing,.8,2)*100)/100,lensTextAlign:l,lensDrawBackground:n("lensDrawBackground"),lensEraseMode:a,lensHullPadding:Math.round(Jt(t.lensHullPadding,tt.lensHullPadding,0,2)*100)/100,lensPatchPadding:Math.round(Jt(t.lensPatchPadding,tt.lensPatchPadding,0,3)*100)/100,lensFillColor:Ms(t.lensFillColor),lensFontFamily:g,lensFontWeight:f,lensTextColor:Ms(t.lensTextColor),lensOutlineColor:Ms(t.lensOutlineColor),lensOutlineScale:Math.round(Jt(t.lensOutlineScale,tt.lensOutlineScale,0,8)*10)/10,lensMinReadablePx:Math.round(Jt(t.lensMinReadablePx,tt.lensMinReadablePx,0,64)),lensSupersample:v,lensJpegQuality:Math.round(Jt(t.lensJpegQuality,tt.lensJpegQuality,.1,1)*100)/100,lensMaxSide:Math.round(Jt(t.lensMaxSide,tt.lensMaxSide,400,8e3)),lensPersistCache:n("lensPersistCache")}}function Zt(){const e=It(Ea,Hu,tt);return Fu(e)}function Ve(e){const t=Fu({...Zt(),...e});return Ct(Ea,Hu,t),t}const Jv="AIzaSyDr2UxVnv_U85AbhhY8XSHSIavUW0DC-sY",Uu=1024*1024;function qu(){const e=Zt();return{targetLang:e.lensTargetLang||"ru",sourceLang:e.lensSourceLang||"",ocrLang:e.lensOcrLang||"",region:"US",timeZone:"America/New_York",apiKey:Jv,timeoutMs:6e4,maxArea:15e5,maxSide:e.lensMaxSide,tileLongImages:e.lensTileLongImages,jpegQuality:e.lensJpegQuality,fontFamily:e.lensFontFamily,fontWeight:e.lensFontWeight,textColor:e.lensTextColor,outlineColor:e.lensOutlineColor,fillColor:e.lensFillColor,drawBackground:e.lensDrawBackground,patchPadding:e.lensPatchPadding,verticalText:e.lensVerticalText,minReadablePx:e.lensMinReadablePx,supersample:e.lensSupersample,maxCanvasSide:8e3,mangaMinPx:e.lensMangaMinPx,mangaMode:e.lensMangaMode,mangaBoxGrowth:e.lensMangaBoxGrowth,outlineScale:e.lensOutlineScale,eraseMode:e.lensEraseMode,hullPadding:e.lensHullPadding,reflowHorizontal:e.lensReflowHorizontal,bubbleShape:e.lensBubbleShape,fitToBox:e.lensFitToBox,keepMinSize:e.lensKeepMinSize,lineSpacing:e.lensLineSpacing,textAlign:e.lensTextAlign,cacheBytes:32*Uu,storeBytes:32*Uu,persistCache:e.lensPersistCache}}const Ta=new Set;function Zv(e){return Ta.add(e),()=>Ta.delete(e)}function Qv(){for(const e of Ta)e(!0)}function ju(){for(const e of Ta)e(!1)}function e0(e){return new Promise((t,n)=>{const r=new Image;r.onload=()=>t(r),r.onerror=()=>n(new Error("Failed to load image for translation")),r.src=e})}const t0=2,kn=new Map,Ns=new Map,n0=24,dn=new Map;function Wu(e){const t=kn.get(e);if(t)return kn.delete(e),kn.set(e,t),t;const n=e0(e).then(r=>Sb({element:r,url:e}));for(n.catch(()=>kn.delete(e)),kn.set(e,n);kn.size>t0;){const r=kn.keys().next();if(r.done)break;kn.get(r.value)?.then(o=>setTimeout(()=>o.release(),3e4),()=>{}),kn.delete(r.value)}return n}class vo extends Error{}function Ku(e){return e&&Tr(e)?null:e}async function r0(e,t,n){const r=_s(e,t),o={width:n.width,height:n.height};let a=Ku(O_(r,t,o));const i=a?"":bb(n.source,n.width,n.height),s=i?i+Lb(n.width,n.height,t):"";if(!a&&s&&t.persistCache&&(a=Ku(await zv(s,t)),a&&Gd(r,a,t,o)),!a){if(a=await Bb(n.source,t),Tr(a))throw new vo("No translation returned");Gd(r,a,t,o),t.persistCache&&s&&Ov(s,a,t)}if(!a.blocks.length)throw new vo("No text detected");return a}function Vu(e,t,n){const r=_s(e,t),o=Ns.get(r);if(o)return o;const a=r0(e,t,n).finally(()=>Ns.delete(r));return Ns.set(r,a),a}function Gu(e,t){const n=window.innerWidth||1280,r=window.innerHeight||800,o=e*Math.min(1,n/e,r/t);return Math.max(100,Math.round(o/50)*50)}function o0(e){for(const t of dn.values())if(t===e)return;URL.revokeObjectURL(e)}function Yu(e){const t=dn.get(e);return t&&(dn.delete(e),dn.set(e,t)),t}function Xu(e,t){const n=Yu(e);if(n)return n;const r=URL.createObjectURL(t);for(dn.set(e,r);dn.size>n0;){const o=dn.entries().next();if(o.done)break;const[a,i]=o.value;dn.delete(a),o0(i)}return r}async function Ju(e,t=!1){const n=qu();t&&(n.supersample=1);const r=await Wu(e),o=await Vu(e,n,r);return Iu(r.source,r.width,r.height,o.blocks,n,Gu(r.width,r.height))}async function Zu(e,t=!1){const n=qu(),r=await Wu(e),o={width:r.width,height:r.height},a=Gu(r.width,r.height),i=F_(_s(e,n),n,a);if(!t){const c=Yu(i);if(c)return c;const u=U_(i,n,o);if(u)return Xu(i,u)}const s=await Vu(e,n,r),l=await Tv(r.source,r.width,r.height,s.blocks,n,a);return q_(i,l,n,o),Xu(i,l)}function a0(){return Bu()}async function i0(){const e=await Bu();j_(),await Hv();for(const t of dn.values())URL.revokeObjectURL(t);return dn.clear(),e}function Qu(e){return e.replace(/&amp;/g,"&").replace(/&quot;/g,'"').replace(/&#39;|&apos;/g,"'").replace(/&lt;/g,"<").replace(/&gt;/g,">")}function ep(e){const t=e.match(/<img\b[^>]*\bid=["']img["'][^>]*>/i);if(!t)return null;const n=t[0].match(/\bsrc=["']([^"']+)["']/i);return n?.[1]?Qu(n[1]):null}function tp(e){const t=e.match(/return\s+nl\(\s*['"]([^'"]+)['"]\s*\)/i);return t?.[1]?t[1].trim():null}function Is(e){const t=e.match(/<a\b[^>]*\bhref=["']([^"']*\/fullimg[^"']*)["']/i);return t?.[1]?Qu(t[1]):null}function zs(e,t){try{return new URL(e,t).toString()}catch{return e}}function Mr(e){const t=e.match(/\/s\/([a-f0-9]+)\/(\d+)-(\d+)/i);if(!t||!t[1]||!t[2]||!t[3])return null;const n=Number.parseInt(t[2],10),r=Number.parseInt(t[3],10);return!Number.isFinite(n)||n<=0||!Number.isFinite(r)||r<=0?null:{imgkey:t[1].toLowerCase(),gid:n,page:r}}function np(e,t){const n=Array.from(e.querySelectorAll('#gdt a[href*="/s/"]')),r=new Map;for(const o of n){const a=o.getAttribute("href")||"";if(!a)continue;const i=zs(a,t),s=Mr(i);if(!s||r.has(s.page))continue;let l;const c=o.querySelector("img");if(c){const u=c.getAttribute("src")||"";u&&!u.startsWith("data:")&&(l=zs(u,t))}r.set(s.page,{page:s.page,imgkey:s.imgkey,gid:s.gid,pageUrl:i,thumbSrc:l})}return Array.from(r.values()).sort((o,a)=>o.page-a.page)}function rp(e){const t=Array.from(e.querySelectorAll("#gdd td.gdt2"));for(const n of t){const o=(n.textContent||"").trim().match(/^(\d+)\s+pages?$/i);if(o?.[1]){const a=Number.parseInt(o[1],10);if(Number.isFinite(a)&&a>0)return a}}return 0}function Rs(e,t){const n=e.querySelector(".ptt td.ptds + td > a");if(!n)return null;const r=(n.getAttribute("href")||"").trim();if(!r||r==="#"||/^javascript:/i.test(r))return null;const o=zs(r,t);return o===t?null:o}function yo(e){return{showkey:e.match(/var\s+showkey\s*=\s*["']([^"']+)["']/i)?.[1]?.trim()||null,src:ep(e),nl:tp(e),fullImgUrl:Is(e)}}function s0(e){const t=e.i3||"",n=e.i6||"",r=e.i7||"";return{src:ep(t),nl:tp(n),fullImgUrl:Is(r)||Is(n),error:e.error}}const l0="ehx-reader-cache",c0=1,At="pages",d0=80,u0=80*1024*1024,op=10080*60*1e3,p0=900*1e3,La=new Map,nr=new Map,Ds=new Map;let $a=null;function ap(e,t,n){return`${e}:${t}:${n}`}function Os(e){const t=La.get(e),n=Date.now();if(t&&n-t.updatedAt<=p0)return t;const r={showkey:null,pages:new Map,updatedAt:n};return La.set(e,r),r}function ip(e,t){if(!t)return;const n=Os(e);n.showkey=t,n.updatedAt=Date.now()}function h0(e,t,n){if(!n.resolvedSrc||n.resolvedSrc.startsWith("blob:"))return;const r=Os(e);r.pages.set(t,{resolvedSrc:n.resolvedSrc,nl:n.nl,fullImgUrl:n.fullImgUrl,cachedAt:Date.now()}),r.updatedAt=Date.now()}function f0(e,t){const n=La.get(e);n&&(n.pages.delete(t),n.updatedAt=Date.now())}function g0(){La.clear()}function m0(){return typeof indexedDB<"u"&&indexedDB!==null}function wo(){return m0()?$a||($a=new Promise(e=>{try{const t=indexedDB.open(l0,c0);t.onupgradeneeded=()=>{const n=t.result;n.objectStoreNames.contains(At)||n.createObjectStore(At,{keyPath:"key"})},t.onsuccess=()=>e(t.result),t.onerror=()=>e(null),t.onblocked=()=>e(null)}catch{e(null)}}),$a):Promise.resolve(null)}function Aa(e){const t=nr.get(e);if(t&&typeof URL<"u"&&typeof URL.revokeObjectURL=="function")try{URL.revokeObjectURL(t)}catch{}nr.delete(e)}function x0(e,t){const n=nr.get(e);if(n)return n;if(typeof URL>"u"||typeof URL.createObjectURL!="function")return null;try{const r=URL.createObjectURL(t);return nr.set(e,r),r}catch{return null}}async function sp(e){const t=nr.get(e);if(t)return t;const n=await wo();return n?new Promise(r=>{try{const a=n.transaction(At,"readwrite").objectStore(At),i=a.get(e);i.onsuccess=()=>{const s=i.result;if(!s||!s.blob){r(null);return}if(Date.now()-s.cachedAt>op){a.delete(e),r(null);return}s.lastUsed=Date.now(),a.put(s),r(x0(e,s.blob))},i.onerror=()=>r(null)}catch{r(null)}}):null}function _0(e){return!e||e.startsWith("blob:")||e.startsWith("data:")?Promise.resolve(null):typeof GM_xmlhttpRequest=="function"?new Promise(t=>{try{GM_xmlhttpRequest({method:"GET",url:e,responseType:"blob",timeout:25e3,onload:n=>{if(n.status>=200&&n.status<300&&n.response instanceof Blob&&n.response.size>0){t(n.response);return}t(null)},onerror:()=>t(null),ontimeout:()=>t(null)})}catch{t(null)}}):Promise.resolve(null)}async function b0(e){return new Promise(t=>{try{const r=e.transaction(At,"readwrite").objectStore(At),o=r.getAll();o.onsuccess=()=>{const a=o.result??[],i=Date.now();let s=0;const l=[];for(const c of a)!c.blob||i-c.cachedAt>op?(r.delete(c.key),Aa(c.key)):(s+=c.size||c.blob.size||0,l.push(c));for(l.sort((c,u)=>(c.lastUsed||0)-(u.lastUsed||0));l.length>d0||s>u0;){const c=l.shift();if(!c)break;s-=c.size||c.blob.size||0,r.delete(c.key),Aa(c.key)}t()},o.onerror=()=>t()}catch{t()}})}async function v0(e,t){if(!t||t.startsWith("blob:")||t.startsWith("data:")||nr.has(e))return;const n=Ds.get(e);if(n)return n;const r=(async()=>{const o=await wo();if(!o||await sp(e))return;const i=await _0(t);if(!i||i.size>15*1024*1024)return;const s=Date.now(),l={key:e,blob:i,size:i.size,cachedAt:s,lastUsed:s};await new Promise(c=>{try{const u=o.transaction(At,"readwrite");u.objectStore(At).put(l),u.oncomplete=()=>c(),u.onerror=()=>c(),u.onabort=()=>c()}catch{c()}}),await b0(o)})().finally(()=>{Ds.delete(e)});return Ds.set(e,r),r}async function y0(e){Aa(e);const t=await wo();t&&await new Promise(n=>{try{const r=t.transaction(At,"readwrite");r.objectStore(At).delete(e),r.oncomplete=()=>n(),r.onerror=()=>n()}catch{n()}})}async function w0(){const e=await wo();return e?new Promise(t=>{try{const r=e.transaction(At,"readonly").objectStore(At).getAll();r.onsuccess=()=>{const o=r.result??[];let a=0;for(const i of o)a+=i.size||i.blob?.size||0;t({count:o.length,bytes:a})},r.onerror=()=>t({count:0,bytes:0})}catch{t({count:0,bytes:0})}}):{count:0,bytes:0}}async function k0(){for(const t of Array.from(nr.keys()))Aa(t);g0();const e=await wo();e&&await new Promise(t=>{try{const n=e.transaction(At,"readwrite");n.objectStore(At).clear(),n.oncomplete=()=>t(),n.onerror=()=>t()}catch{t()}})}function P0(e,t){try{const n=new URL(e);return n.searchParams.set("nl",t),n.toString()}catch{const n=e.includes("?")?"&":"?";return`${e}${n}nl=${encodeURIComponent(t)}`}}function Bs(e){const t=Os(e.gid),n=e.cacheImages!==!1,r=e.pages.map(x=>{const v=t.pages.get(x.page);return!v||x.resolvedSrc?{...x}:{...x,resolvedSrc:v.resolvedSrc,nl:x.nl??v.nl,fullImgUrl:x.fullImgUrl??v.fullImgUrl}});let o=e.totalPages||r.length,a=e.initialShowkey||t.showkey||null;e.initialShowkey&&ip(e.gid,e.initialShowkey);let i=e.nextThumbPageUrl,s=null;const l=new Map,c=new Set;function u(x){if(x.resolvedSrc&&(h0(x.gid,x.page,{resolvedSrc:x.resolvedSrc,nl:x.nl,fullImgUrl:x.fullImgUrl}),n)){const v=ap(x.gid,x.page,x.imgkey);v0(v,x.resolvedSrc)}}async function d(x,v){const w=v&&x.nl?P0(x.pageUrl,x.nl):x.pageUrl,k=await ut({method:"GET",url:w,priority:10,kind:"page"}),_=yo(k.text);return _.showkey&&(a=_.showkey,ip(e.gid,_.showkey)),_.src&&(x.resolvedSrc=_.src),_.nl&&(x.nl=_.nl),_.fullImgUrl&&(x.fullImgUrl=_.fullImgUrl),u(x),x}async function h(x,v){const w=r[x];if(!w)throw new Error(`Page index ${x} out of range`);const k=ap(w.gid,w.page,w.imgkey);if(v)f0(w.gid,w.page),await y0(k);else{if(n){const P=await sp(k);if(P)return w.resolvedSrc=P,w}if(w.resolvedSrc)return w}if(v||!a)return d(w,v);const _=await C_({gid:w.gid,page:w.page,imgkey:w.imgkey,showkey:a}),S=s0(_);if(S.error&&/showkey/i.test(S.error))return a=null,d(w,!1);if(S.error)throw new Error(S.error);return S.src&&(w.resolvedSrc=S.src),S.nl&&(w.nl=S.nl),S.fullImgUrl&&(w.fullImgUrl=S.fullImgUrl),w.resolvedSrc?(u(w),w):d(w,!1)}function g(x,v){const w=!!v?.forceNl;if(!w){const _=l.get(x);if(_)return _}const k=h(x,w).finally(()=>{l.get(x)===k&&l.delete(x)});return l.set(x,k),k}function b(x,v,w){if(!v||fa()==="safe"||Et())return;const k=x+1,_=r[k];if(_){if(_.resolvedSrc){if(!c.has(_.resolvedSrc)){c.add(_.resolvedSrc);const S=new Image;S.src=_.resolvedSrc}return}g(k).then(S=>{if(w?.(k,S),S.resolvedSrc&&!c.has(S.resolvedSrc)){c.add(S.resolvedSrc);const P=new Image;P.src=S.resolvedSrc}}).catch(()=>{})}}async function f(x){if(r.length-1-x>3||!i||Et())return!1;if(s)return s;const v=i;return s=(async()=>{try{const w=await ut({method:"GET",url:v,priority:6,kind:"page"}),k=cn(w.text),_=w.finalUrl||v,S=np(k,_),P=new Set(r.map(L=>L.page));let C=0;for(const L of S)P.has(L.page)||(P.add(L.page),r.push(L),C+=1);return r.sort((L,I)=>L.page-I.page),r.length>o&&(o=r.length),i=Rs(k,_),C>0}catch{return!1}finally{s=null}})(),s}return{gid:e.gid,token:e.token,pages:r,getTotalPages:()=>Math.max(o,r.length),resolvePage:g,prefetchNext:b,loadMoreThumbPagesIfNeeded:f}}const S0="exdeck_tracker_v1",C0=1,un="entries";let Ma=null;function Na(){return typeof indexedDB>"u"?Promise.resolve(null):Ma||(Ma=new Promise(e=>{try{const t=indexedDB.open(S0,C0);t.onupgradeneeded=()=>{const n=t.result;n.objectStoreNames.contains(un)||n.createObjectStore(un,{keyPath:"id"})},t.onsuccess=()=>e(t.result),t.onerror=()=>e(null)}catch{e(null)}}),Ma)}function Hs(e,t,n){Na().then(r=>{if(r)try{const o=r.transaction(un,"readwrite"),a={id:`${e}:${t}`,store:e,key:t,record:{...n}};o.objectStore(un).put(a)}catch{}})}function lp(e,t){Na().then(n=>{if(n)try{n.transaction(un,"readwrite").objectStore(un).delete(`${e}:${t}`)}catch{}})}function E0(e){Na().then(t=>{if(t)try{const o=t.transaction(un,"readwrite").objectStore(un).openCursor();o.onsuccess=()=>{const a=o.result;if(!a)return;a.value?.store===e&&a.delete(),a.continue()}}catch{}})}async function T0(){const e=await Na();return e?new Promise(t=>{const n={};try{const o=e.transaction(un,"readonly").objectStore(un).getAll();o.onsuccess=()=>{const a=o.result??[];for(const i of a){if(!i?.store||!i?.key||!i?.record)continue;const s=n[i.store]??={};s[i.key]=i.record}t(n)},o.onerror=()=>t({})}catch{t({})}}):{}}const Nr="gallery.tracker",Fs=["visited","hidden","downloaded"],L0=/^(\d+)\.([a-f0-9]+)$/i,Us=/\/(?:g|mpv)\/(\d+)\/([a-f0-9]+)/gi,cp=/\b(\d+)\.([a-f0-9]{2,16})(?::(\d+))?\b/gi,Ia={};let dp=!1;function $0(){dp||(dp=!0,zf((e,t)=>{const n=`mod.${Nr}.`;if(!e.startsWith(n))return;const r=e.slice(n.length);Fs.includes(r)&&(Ia[r]=js(t))}))}function qs(e){const t=e.trim(),n=L0.exec(t);if(!n||!n[1]||!n[2])return null;const r=Number.parseInt(n[1],10);if(!Number.isFinite(r)||r<=0)return null;const o=n[2].toLowerCase();return{gid:r,token:o,key:`${r}.${o}`}}function Pn(e){return qs(e)?.key??null}function A0(e){if(typeof e=="number")return!Number.isFinite(e)||e<0?null:{ts:Math.floor(e)};if(!e||typeof e!="object"||Array.isArray(e))return null;const t=e,r={ts:typeof t.ts=="number"&&Number.isFinite(t.ts)&&t.ts>=0?Math.floor(t.ts):0};return typeof t.lastPage=="number"&&Number.isFinite(t.lastPage)&&t.lastPage>0&&(r.lastPage=Math.floor(t.lastPage)),typeof t.totalPages=="number"&&Number.isFinite(t.totalPages)&&t.totalPages>0&&(r.totalPages=Math.floor(t.totalPages)),r}function js(e){const t={};if(!e||typeof e!="object"||Array.isArray(e))return t;for(const[n,r]of Object.entries(e)){const o=Pn(n);if(!o)continue;const a=A0(r);a&&(t[o]=a)}return t}function wt(e){$0();const t=Ia[e];if(t)return t;const n=It(Nr,e,{}),r=js(n);return Ia[e]=r,r}function Sn(e,t){Ia[e]=t,Ct(Nr,e,t)}function rr(e,t){const n=Pn(e);if(!n)return null;const r=wt("visited"),o=r[n],a={ts:Date.now()},i=t?.lastPage??o?.lastPage,s=t?.totalPages??o?.totalPages;return typeof i=="number"&&Number.isFinite(i)&&i>0&&(a.lastPage=Math.floor(i)),typeof s=="number"&&Number.isFinite(s)&&s>0&&(a.totalPages=Math.floor(s)),r[n]=a,Sn("visited",r),Hs("visited",n,a),{...a}}function Ws(e){const t=Pn(e);return t?t in wt("visited"):!1}function za(e){const t=Pn(e);if(!t)return null;const n=wt("visited")[t];return n?{...n}:null}function Ks(e){const t=Pn(e);if(!t)return!1;const n=wt("hidden");if(t in n)return delete n[t],Sn("hidden",n),lp("hidden",t),!1;const r={ts:Date.now()};return n[t]=r,Sn("hidden",n),Hs("hidden",t,r),!0}function ko(e){const t=Pn(e);return t?t in wt("hidden"):!1}function Ir(e){const t=Pn(e);if(!t)return null;const n=wt("downloaded"),r={ts:Date.now()};return n[t]=r,Sn("downloaded",n),Hs("downloaded",t,r),{...r}}function up(e){const t=Pn(e);return t?t in wt("downloaded"):!1}function pp(e,t){const n=Pn(t);if(!n)return!1;const r=wt(e);return n in r?(delete r[n],Sn(e,r),lp(e,n),!0):!1}function Cn(e){return Object.keys(wt(e)).length}function Vs(e){const t=wt(e);return Object.entries(t).map(([n,r])=>({key:n,record:{...r}})).sort((n,r)=>r.record.ts-n.record.ts||n.key.localeCompare(r.key))}function hp(e){Sn(e,{}),E0(e)}async function M0(){const e=await T0();let t=!1;for(const n of Fs){const r=e[n];if(!r)continue;const o=wt(n);let a=!1;for(const[i,s]of Object.entries(r)){const l=o[i];l?(s.ts>l.ts&&(l.ts=s.ts,a=!0),s.lastPage!==void 0&&(l.lastPage===void 0||s.lastPage>l.lastPage)&&(l.lastPage=s.lastPage,a=!0),s.totalPages!==void 0&&l.totalPages===void 0&&(l.totalPages=s.totalPages,a=!0)):(o[i]=s,a=!0)}a&&(Sn(n,o),t=!0)}return t}function Gs(e,t){if(!Number.isFinite(e)||e<=0)return"";const n=Math.max(0,Date.now()-e),r=Math.floor(n/1e3);if(r<60)return t==="ru"?"только что":"just now";const o=Math.floor(r/60);if(o<60)return t==="ru"?`${o}м назад`:`${o}m ago`;const a=Math.floor(o/60);if(a<24)return t==="ru"?`${a}ч назад`:`${a}h ago`;const i=Math.floor(a/24);if(i<30)return t==="ru"?`${i}д назад`:`${i}d ago`;if(i<365){const l=Math.min(11,Math.floor(i/30));return t==="ru"?`${l}мес назад`:`${l}mo ago`}const s=Math.floor(i/365);return t==="ru"?`${s}г назад`:`${s}y ago`}function fp(e){return Vs(e).map(({key:t,record:n})=>`${t}:${n.ts};`).join("")}function gp(e,t){if(typeof t!="string"||!t.trim())return 0;const n=wt(e),r=Date.now();let o=0,a=!1;const i=(u,d,h)=>{const g=Number.parseInt(u,10);if(!Number.isFinite(g)||g<=0)return;const b=`${g}.${d.toLowerCase()}`,f=typeof h=="number"&&Number.isFinite(h)&&h>0?Math.floor(h):r,x=n[b];x?f>x.ts&&h!==void 0&&(x.ts=f,a=!0):(n[b]={ts:f},o+=1,a=!0)};Us.lastIndex=0;let s;for(;(s=Us.exec(t))!==null;)s[1]&&s[2]&&i(s[1],s[2]);const l=t.replace(Us," ");cp.lastIndex=0;let c;for(;(c=cp.exec(l))!==null;){const u=c[1],d=c[2],h=c[3];if(!u||!d)continue;const g=h?Number.parseInt(h,10):void 0;g===void 0&&/^\d+$/.test(d)&&d.length<4||i(u,d,g)}return a&&Sn(e,n),o}function mp(){return JSON.stringify({version:1,visited:wt("visited"),hidden:wt("hidden"),downloaded:wt("downloaded")},null,2)}function Ys(e){const t={visited:0,hidden:0,downloaded:0};if(typeof e!="string"||!e.trim())return t;let n;try{n=JSON.parse(e)}catch{return t}if(!n||typeof n!="object"||Array.isArray(n))return t;const r=n;for(const o of Fs){const a=js(r[o]),i=Object.entries(a);if(i.length===0)continue;const s=wt(o);let l=!1;for(const[c,u]of i){const d=s[c];if(!d)s[c]=u,t[o]+=1,l=!0;else{let h=!1;u.ts>d.ts&&(d.ts=u.ts,h=!0),u.lastPage!==void 0&&(d.lastPage===void 0||u.lastPage>d.lastPage)&&(d.lastPage=u.lastPage,h=!0),u.totalPages!==void 0&&d.totalPages===void 0&&(d.totalPages=u.totalPages,h=!0),h&&(l=!0)}}l&&Sn(o,s)}return t}const N0=Object.freeze(Object.defineProperty({__proto__:null,TRACKER_MODULE_ID:Nr,clearStore:hp,countStore:Cn,deleteRecord:pp,exportAllJson:mp,exportStoreText:fp,formatRelativeTime:Gs,getVisit:za,hydrateTrackerFromIdb:M0,importAllJson:Ys,importStoreText:gp,isDownloaded:up,isHidden:ko,isVisited:Ws,listStoreEntries:Vs,markDownloaded:Ir,markVisited:rr,parseKey:qs,toggleHidden:Ks},Symbol.toStringTag,{value:"Module"})),xp=e=>e.lensMangaMode,Ra=e=>e.lensDrawBackground,I0=[{title:"reader.panel.group.manga",controls:[{key:"lensMangaMode",label:"reader.lensMangaMode",type:"checkbox"},{key:"lensBubbleShape",label:"reader.lensBubbleShape",type:"checkbox"},{key:"lensMangaBoxGrowth",label:"reader.lensMangaBoxGrowth",type:"range",min:1,max:2.5,step:.05,unit:"x",activeWhen:xp},{key:"lensMangaMinPx",label:"reader.lensMangaMinPx",type:"range",min:0,max:32,step:1,unit:"px",activeWhen:xp},{key:"lensVerticalText",label:"reader.lensVerticalText",type:"select",options:[["auto","reader.opt.auto"],["keep","reader.opt.keep"],["horizontal","reader.opt.horizontal"]],activeWhen:e=>!e.lensMangaMode}]},{title:"reader.panel.group.paragraphs",controls:[{key:"lensReflowHorizontal",label:"reader.lensReflowHorizontal",type:"select",options:[["auto","reader.opt.auto"],["on","reader.opt.on"],["off","reader.opt.off"]]},{key:"lensTextAlign",label:"reader.lensTextAlign",type:"select",options:[["auto","reader.opt.auto"],["left","reader.opt.left"],["center","reader.opt.center"],["right","reader.opt.right"]]},{key:"lensLineSpacing",label:"reader.lensLineSpacing",type:"range",min:.8,max:2,step:.05,unit:"x"},{key:"lensFitToBox",label:"reader.lensFitToBox",type:"checkbox"},{key:"lensKeepMinSize",label:"reader.lensKeepMinSize",type:"checkbox"}]},{title:"reader.panel.group.erasing",controls:[{key:"lensDrawBackground",label:"reader.lensDrawBackground",type:"checkbox"},{key:"lensEraseMode",label:"reader.lensEraseMode",type:"select",activeWhen:Ra,options:[["patch","reader.lensErasePatch"],["hull","reader.lensEraseHull"]]},{key:"lensHullPadding",label:"reader.lensHullPadding",type:"range",min:0,max:2,step:.05,activeWhen:e=>Ra(e)&&(e.lensEraseMode==="hull"||e.lensMangaMode)},{key:"lensPatchPadding",label:"reader.lensPatchPadding",type:"range",min:0,max:3,step:.05,unit:"x",activeWhen:e=>Ra(e)&&e.lensEraseMode==="patch"},{key:"lensFillColor",label:"reader.lensFillColor",type:"text",placeholder:"#ffffff",activeWhen:Ra}]},{title:"reader.panel.group.text",controls:[{key:"lensFontFamily",label:"reader.lensFontFamily",type:"text",placeholder:"system-ui"},{key:"lensFontWeight",label:"reader.lensFontWeight",type:"select",options:[["300","300"],["400","400"],["500","500"],["600","600"],["700","700"],["800","800"]]},{key:"lensTextColor",label:"reader.lensTextColor",type:"text",placeholder:"#000000"},{key:"lensOutlineColor",label:"reader.lensOutlineColor",type:"text",placeholder:"#ffffff"},{key:"lensOutlineScale",label:"reader.lensOutlineScale",type:"range",min:0,max:8,step:.1,unit:"x"},{key:"lensMinReadablePx",label:"reader.lensMinReadablePx",type:"range",min:0,max:32,step:1,unit:"px"},{key:"lensSupersample",label:"reader.lensSupersample",type:"select",options:[["1","1x"],["2","2x"],["3","3x"]]}]}],z0=200;function R0(e,t){const n=Number(t),r=(e.step??1)<.1?2:(e.step??1)<1?1:0;return`${n.toFixed(r)}${e.unit??""}`}function D0(e){return e.startsWith("reader.")?p(e):e}function O0(e){let t=Zt(),n=null;const r=[],o=()=>{for(const{control:h,row:g}of r)g.classList.toggle("ehx-lens-row--inactive",!!(h.activeWhen&&!h.activeWhen(t)))},a=()=>{n=null,t=Ve(t),ju()},i=(h,g)=>{t[h]=g,Ve({[h]:g}),o(),Qv(),n!==null&&clearTimeout(n),n=setTimeout(a,z0)},s=h=>{const g=typeof bo[h.key]=="number",b=v=>g?Number.parseFloat(v):v;if(h.type==="checkbox"){const v=et({onChange:k=>i(h.key,k)}),w=zn({label:p(h.label),control:v,orientation:"horizontal",className:"ehx-lens-row ehx-lens-row--check"});return r.push({control:h,row:w,sync:()=>Zr(v,!!t[h.key])}),w}if(h.type==="range"){const v=an("ehx-lens"),w=Gg({id:v,min:h.min,max:h.max,step:h.step,showValue:_=>R0(h,_),onInput:_=>i(h.key,b(String(_)))}),k=m("div",{className:"ehx-lens-row ehx-lens-row--range"},[Gc({text:p(h.label),htmlFor:v}),w]);return r.push({control:h,row:k,sync:()=>Yg(w,Number(t[h.key]))}),k}const f=h.type==="select"?qc({options:(h.options??[]).map(([v,w])=>({value:v,label:D0(w)})),onChange:v=>i(h.key,b(v))}):gt({placeholder:h.placeholder??"",onInput:v=>i(h.key,v)}),x=zn({label:p(h.label),control:f,className:"ehx-lens-row"});return r.push({control:h,row:x,sync:()=>{f.value=String(t[h.key]??"")}}),x},l=()=>{for(const h of r)h.sync();o()},c=vt(ce({label:"↺",variant:"ghost",size:"icon",ariaLabel:p("reader.panel.reset"),className:"ehx-lens-panel-btn",onClick:()=>{t=Ve({...bo}),l(),ju()}}),{text:p("reader.panel.reset"),side:"bottom"}),u=vt(ce({label:"×",variant:"ghost",size:"icon",ariaLabel:p("common.close"),className:"ehx-lens-panel-btn",onClick:e}),{text:p("common.close"),side:"bottom"}),d=m("div",{className:"ehx-lens-panel"},[m("div",{className:"ehx-lens-panel-header"},[m("strong",{textContent:p("reader.panel.title")}),m("div",{className:"ehx-lens-panel-actions"},[c,u])]),...I0.map((h,g)=>m("section",{className:"ehx-lens-group"},[g>0?rm():null,m("h4",{textContent:p(h.title)}),...h.controls.map(s)]))]);return d.setAttribute("role","region"),d.setAttribute("aria-label",p("reader.panel.title")),l(),d}function _p(e,t){return e>0&&t>0&&e>t*1.05}function B0(e,t,n){if(e<0||e>=t||n.currentIsWide||n.nextIsWide)return null;const r=n.offset&1;if(n.firstPageSingle&&e===0&&r===0)return null;const o=e-(n.firstPageSingle?1:0)+r;if(o<0||o%2!==0)return null;const a=e+1;return a<t?a:null}function H0(e,t,n,r){if(n<=0)return 0;const o=n-1;if(t>0){const i=r.hasPartner?2:1;return Math.min(o,e+i)}const a=r.offset&1;if(r.firstPageSingle&&a===0){if(e===1)return 0;if(e===2||e===3)return 1}return Math.max(0,e-2)}function bp(e){return"naturalWidth"in e?{w:e.naturalWidth||e.width,h:e.naturalHeight||e.height}:{w:e.width,h:e.height}}function F0(e,t,n,r=0){const o=bp(e),a=bp(t),i=Math.max(1,o.h,a.h),s=Math.max(1,Math.round(o.w/Math.max(1,o.h)*i)),l=Math.max(1,Math.round(a.w/Math.max(1,a.h)*i)),c=Math.max(0,Math.round(r)),u=document.createElement("canvas");u.width=s+l+c,u.height=i;const d=u.getContext("2d");return d&&(n?(d.drawImage(t,0,0,l,i),d.drawImage(e,l+c,0,s,i)):(d.drawImage(e,0,0,s,i),d.drawImage(t,s+c,0,l,i))),u}function U0(e,t){let n=0,r=-1/0,o=!1;return a=>{const{ctrlKey:i,deltaMode:s,deltaY:l,timeStamp:c}=a;if(i||!l||Math.abs(a.deltaX)>Math.abs(l))return;a.preventDefault(),a.stopImmediatePropagation();const u=s!==0||Math.abs(l)>=100;(c-r>140||n*l<0)&&(n=0,o=!1),r=c,!(o&&!u)&&(n+=l,!(!u&&Math.abs(n)<48)&&(o=!0,l>0?t():e()))}}const q0="ehx-reader-lightbox",Da="data:image/svg+xml,"+encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" width="1" height="1"/>'),j0=`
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
`;function Qt(e){const t=st("svg",{width:16,height:16,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor","stroke-width":2,"stroke-linecap":"round","stroke-linejoin":"round","aria-hidden":"true"});for(const[n,r]of e)t.appendChild(st(n,r));return t}const en={double:()=>Qt([["path",{d:"M2 5h6a4 4 0 0 1 4 4v11a3 3 0 0 0-3-3H2z"}],["path",{d:"M22 5h-6a4 4 0 0 0-4 4v11a3 3 0 0 1 3-3h7z"}]]),offset:()=>Qt([["path",{d:"M5 12h14"}],["path",{d:"M12 5v14"}]]),scrollV:()=>Qt([["rect",{x:4,y:3,width:9,height:8,rx:1.5}],["rect",{x:4,y:13,width:9,height:8,rx:1.5}],["path",{d:"M18 4v16"}],["path",{d:"m15 17 3 3 3-3"}]]),scrollH:()=>Qt([["rect",{x:3,y:4,width:8,height:9,rx:1.5}],["rect",{x:13,y:4,width:8,height:9,rx:1.5}],["path",{d:"M4 18h16"}],["path",{d:"m17 15 3 3-3 3"}]]),translate:()=>Qt([["path",{d:"m5 8 6 6"}],["path",{d:"m4 14 6-6 2-3"}],["path",{d:"M2 5h12"}],["path",{d:"M7 2h1"}],["path",{d:"m22 22-5-10-5 10"}],["path",{d:"M14 18h6"}]]),sliders:()=>Qt([["line",{x1:4,y1:21,x2:4,y2:14}],["line",{x1:4,y1:10,x2:4,y2:3}],["line",{x1:12,y1:21,x2:12,y2:12}],["line",{x1:12,y1:8,x2:12,y2:3}],["line",{x1:20,y1:21,x2:20,y2:16}],["line",{x1:20,y1:12,x2:20,y2:3}],["line",{x1:1,y1:14,x2:7,y2:14}],["line",{x1:9,y1:8,x2:15,y2:8}],["line",{x1:17,y1:16,x2:23,y2:16}]]),wheel:()=>Qt([["rect",{x:6,y:2,width:12,height:20,rx:6}],["line",{x1:12,y1:6,x2:12,y2:10}]]),rtl:()=>Qt([["path",{d:"m17 2 4 4-4 4"}],["path",{d:"M3 11v-1a4 4 0 0 1 4-4h14"}],["path",{d:"m7 22-4-4 4-4"}],["path",{d:"M21 13v1a4 4 0 0 1-4 4H3"}]]),reload:()=>Qt([["path",{d:"M21 12a9 9 0 1 1-2.64-6.36"}],["path",{d:"M21 3v6h-6"}]]),external:()=>Qt([["path",{d:"M15 3h6v6"}],["path",{d:"M10 14 21 3"}],["path",{d:"M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"}]]),download:()=>Qt([["path",{d:"M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"}],["polyline",{points:"7 10 12 15 17 10"}],["line",{x1:12,y1:15,x2:12,y2:3}]])};function W0(e){return new Promise((t,n)=>{const r=new Image;r.onload=()=>t(r),r.onerror=()=>n(new Error("Image load failed")),r.src=e})}function or(e){return{src:e.resolvedSrc||Da,thumb:e.thumbSrc,width:e.width,height:e.height,alt:`Page ${e.page}`,data:e}}let zr=null;function Xs(){if(!zr)return;const e=zr;zr=null,e.close()}function Js(e){Xs(),bt(q0,j0);const{resolver:t,galleryKey:n,settings:r}=e;if(t.pages.length===0)return;let o=r.viewMode,a=r.wheelAction,i=r.rtl,s=0,l=!1,c=!1,u=0,d=!1,h=0,g=Math.max(0,Math.min(t.pages.length-1,e.startIndex)),b=null,f=null,x=!1,v=!1;const w=V=>V==="scroll-v"||V==="scroll-h",k=t.pages.map(or),_=Math.max(0,Math.min(k.length-1,e.startIndex)),S=m("div",{className:"ehx-reader-status"});S.hidden=!0;const P=(V,te=!1)=>{S.textContent=V,S.classList.toggle("ehx-reader-status--error",te),S.hidden=!1},C=()=>{S.hidden=!0,S.classList.remove("ehx-reader-status--error")},L=m("div",{className:"ehx-lb-scroll-vp"}),I=m("div",{className:"ehx-lb-scroll-canvas"});L.hidden=!0,L.appendChild(I);const M=[],D=new Map,W=new Map,Y=new Set,de=new Set,X=new Set;let Q=!1,re=!1,G=!1,T=null,B=null,oe=null,y=null,q=null,z=null,Z=null,F=null,se=null,A=null,N=null,K=null,ee=!1,ne=!1,ue=null,Ne=null;const we=V=>{V&&(B&&(B.href=V.pageUrl),oe&&(oe.href=V.fullImgUrl||V.resolvedSrc||V.pageUrl))},Oe=V=>{const te=T?.element()?.querySelector(".ehx-ui-lightbox__counter");te&&(te.textContent=`${V+1} / ${t.getTotalPages()}`,te.hidden=t.getTotalPages()<2)},Ie=V=>{!n||V<=0||(f!==null&&clearTimeout(f),f=setTimeout(()=>{f=null,rr(n,{lastPage:V,totalPages:t.getTotalPages()})},1500))},Ze=V=>{h=V===0?0:Math.max(40,Math.min(200,Math.round(V)));const te=h===0?"fit":"custom";I.style.setProperty("--ehx-scroll-max-w",h===0?"100%":`${h}vw`);for(const _e of M)_e.dataset.ehxZoom=te},Je=async(V,te=!1)=>{if(!l||v)return;const _e=D.get(V),ye=W.get(V);if(!(!_e||!ye||de.has(V))){de.add(V);try{const xe=await Zu(ye,te);if(v||!l)return;D.get(V)===_e&&(_e.src=xe)}catch(xe){xe instanceof vo||ke({title:xe instanceof Error?xe.message:p("reader.lensTranslate"),variant:"destructive",duration:2400})}finally{de.delete(V)}}},xt=()=>{for(const[V,te]of D.entries()){const _e=W.get(V);_e&&te.src!==_e&&(te.src=_e)}},it=async V=>{if(v||Y.has(V)||D.has(V))return;const te=M[V],_e=t.pages[V];if(!(!te||!_e)){Y.add(V);try{const ye=await t.resolvePage(V);if(v||!ye.resolvedSrc)return;k[V]=or(ye);const xe=document.createElement("img");xe.alt=`Page ${ye.page}`,xe.loading="eager";const Be=new Promise(dt=>{xe.addEventListener("load",()=>dt(),{once:!0}),xe.addEventListener("error",()=>dt(),{once:!0})});xe.src=ye.resolvedSrc,te.replaceChildren(xe),te.classList.add("ehx-lb-slot--loaded"),D.set(V,xe),W.set(V,ye.resolvedSrc),await Be,l&&Je(V)}catch(ye){if(v)return;const xe=ye instanceof ln?ye.message:`${p("reader.loadingPage")} ${_e.page} failed`;te.replaceChildren(m("div",{className:"ehx-lb-placeholder ehx-lb-error",textContent:xe}))}finally{Y.delete(V)}}},le=async()=>{if(!(Q||v||!w(o))){Q=!0;try{for(;!v&&w(o)&&!Et();){const V=fa()==="safe"?0:2,te=new Set([g,...X]);for(let xe=1;xe<=V;xe+=1){const Be=g+xe;Be<t.pages.length&&te.add(Be)}const ye=Array.from(te).filter(xe=>xe>=0&&xe<t.pages.length&&!D.has(xe)&&!Y.has(xe)).sort((xe,Be)=>{const dt=xe>=g?0:1,on=Be>=g?0:1;return dt!==on?dt-on:Math.abs(xe-g)-Math.abs(Be-g)})[0];if(ye===void 0)break;await it(ye),t.loadMoreThumbPagesIfNeeded(ye).then(xe=>{xe&&!v&&(ie(),Fe())})}}finally{Q=!1}}},he=new IntersectionObserver(V=>{for(const te of V){const _e=Number.parseInt(te.target.dataset.ehxIdx||"-1",10);_e<0||(te.isIntersecting?X.add(_e):X.delete(_e))}w(o)&&X.size>0&&le()},{root:L,rootMargin:"250px 250px",threshold:.01}),H=new IntersectionObserver(V=>{if(w(o))for(const te of V){if(!te.isIntersecting)continue;const _e=Number.parseInt(te.target.dataset.ehxIdx||"-1",10);if(_e>=0){g=_e,Oe(_e);const ye=t.pages[_e];we(ye),ye&&Ie(ye.page),le()}}},{root:L,threshold:.35}),ie=()=>{for(let V=M.length;V<t.pages.length;V+=1){const te=t.pages[V];if(!te)continue;const _e=m("div",{className:"ehx-lb-slot",dataset:{ehxIdx:String(V),ehxZoom:h===0?"fit":"custom"}},[m("div",{className:"ehx-lb-placeholder",textContent:`${p("reader.loadingPage")} ${te.page}...`})]);M.push(_e),I.appendChild(_e),re&&(he.observe(_e),H.observe(_e))}},fe=()=>{const V=T?.element(),te=w(o);V&&V.classList.toggle("ehx-reader-scroll-active",te),L.hidden=!te,y&&ct(y,o==="double"),q&&(q.hidden=o!=="double"),z&&ct(z,o==="scroll-v"),Z&&ct(Z,o==="scroll-h"),F&&(F.hidden=te)},ve=V=>{g=Math.max(0,Math.min(t.pages.length-1,V)),G||(G=!0,ie()),L.dataset.layout=o,I.dataset.layout=o,I.dataset.rtl=i?"1":"0",Ze(h),C(),fe(),Oe(g);const te=M[g];te&&te.scrollIntoView({block:"start",inline:"center"}),requestAnimationFrame(()=>{if(!(v||!w(o))){if(te&&te.scrollIntoView({block:"start",inline:"center"}),!re){re=!0;for(const _e of M)he.observe(_e),H.observe(_e)}l&&(Je(g),Je(g+1)),le()}})},Pe=V=>{const te=w(o),_e=w(V),ye=te?g:T?.index()??_;o=V,Ve({viewMode:V}),_e?(u+=1,ve(ye)):(fe(),T&&T.isOpen()&&(te?(T.go(ye),T.view()?.resize()):qe()))},Ce=V=>{if(!T||!T.isOpen())return;if(w(o)){const ye=Math.max(0,Math.min(t.pages.length-1,g+V));g=ye,M[ye]?.scrollIntoView({behavior:"smooth",block:"start",inline:"center"}),Oe(ye);return}const te=T.index(),_e=k.length;if(o==="double"){const ye=H0(te,V,_e,{firstPageSingle:r.firstPageSingle,offset:s,hasPartner:d});ye!==te&&T.go(ye);return}V>0?T.next():T.prev()},ze=async(V,te,_e=!1)=>{if(!T||!T.isOpen()||T.index()!==V||w(o))return;const ye=++u;d=!1;const Be=t.pages[V]?.resolvedSrc||te.src;if(!Be||Be===Da){T.setDisplay(null);return}const dt=o==="double",on=r.autoWideSingle&&_p(te.naturalWidth,te.naturalHeight),pn=dt?B0(V,t.pages.length,{firstPageSingle:r.firstPageSingle,offset:s,currentIsWide:on}):null;if(!dt&&(!l||ne)){c&&(c=!1,T.view()?.setSource(te,{size:{width:te.naturalWidth||te.width,height:te.naturalHeight||te.height},transition:{type:"fade"}})),T.setDisplay(null);return}l&&!ne&&!_e&&P(p("reader.lensTranslating"));let R=null,U=null;if(pn!==null)try{const me=await t.resolvePage(pn);if(ye!==u||!T.isOpen()||T.index()!==V)return;if(me.resolvedSrc){k[pn]=or(me);const $e=await W0(me.resolvedSrc);if(ye!==u||!T.isOpen()||T.index()!==V)return;r.autoWideSingle&&_p($e.naturalWidth,$e.naturalHeight)||(R=$e,U=me.resolvedSrc,d=!0)}}catch{}let J=te,pe=R;if(l&&!ne){try{J=await Ju(Be,_e)}catch(me){if(ye!==u||!T.isOpen())return;if(me instanceof vo&&!R){C(),ke({title:p("reader.lensNoText"),duration:2e3}),T.setDisplay(null);return}}if(R&&U)try{pe=await Ju(U,_e)}catch{}if(ye!==u||!T.isOpen()||T.index()!==V)return;C()}if(pe){const me=F0(J,pe,i);c=!0,T.setDisplay(null),T.view()?.setSource(me,{size:{width:me.width,height:me.height},transition:{type:"fade"}})}else c&&(c=!1,T.view()?.setSource(te,{size:{width:te.naturalWidth||te.width,height:te.naturalHeight||te.height},transition:{type:"fade"}})),T.setDisplay(J!==te?J:null)},qe=(V=!1)=>{if(!T||!T.isOpen()||w(o))return;const te=T.image();!te||!T.loaded()||te.src===Da||ze(T.index(),te,V)},Ee=V=>{if(!r.lensEnabled||!T)return;const te=V!==void 0?V:!ee;ee=te,N&&ct(N,te),te?(K||(K=O0(()=>Ee(!1)),T.element()?.appendChild(K)),K.hidden=!1):K&&(K.hidden=!0)},Qe=async()=>{if(!T||!T.isOpen()||x)return;const V=w(o)?g:T.index(),te=t.pages[V];if(te){x=!0,P(`${p("reader.loadingPage")} ${te.page}...`);try{const _e=await t.resolvePage(V,{forceNl:!0});if(!T.isOpen())return;_e.resolvedSrc&&(k[V]=or(_e),we(_e),w(o)?(D.delete(V),W.delete(V),M[V]?.classList.remove("ehx-lb-slot--loaded"),it(V)):T.index()===V&&T.setItems(k,V)),C()}catch(_e){const ye=_e instanceof ln||_e instanceof Error?_e.message:p("reader.reloadNl");P(ye,!0),ke({title:ye,variant:"destructive"})}finally{x=!1}}},Fe=()=>{if(!(!T||!T.isOpen())&&!(t.pages.length<=k.length)){for(let V=k.length;V<t.pages.length;V+=1){const te=t.pages[V];te&&k.push(or(te))}w(o)||T.setItems(k,T.index())}},Ge=()=>{r.lensEnabled&&(l=!l,A&&ct(A,l),w(o)?l?(Je(g),Je(g+1)):xt():qe())};T=cd({items:k,index:_,preload:0,loop:!1,counter:!0,thumbnails:r.showThumbnails&&k.some(V=>!!V.thumb),animate:r.animations,controls:["zoom","rotate","fullscreen","slideshow"],actions:()=>{y=vt(ce({icon:en.double(),variant:"secondary",size:"icon",ariaLabel:p("reader.modeDouble"),onClick:()=>Pe(o==="double"?"single":"double")}),{text:p("reader.modeDouble"),side:"bottom"}),ct(y,o==="double"),q=vt(ce({icon:en.offset(),variant:"secondary",size:"icon",ariaLabel:p("reader.offsetToggle"),onClick:()=>{s=s?0:1,q&&ct(q,s===1),qe()}}),{text:p("reader.offsetToggle"),side:"bottom"}),q.hidden=o!=="double",ct(q,s===1),z=vt(ce({icon:en.scrollV(),variant:"secondary",size:"icon",ariaLabel:p("reader.modeScrollV"),onClick:()=>Pe(o==="scroll-v"?"single":"scroll-v")}),{text:p("reader.modeScrollV"),side:"bottom"}),ct(z,o==="scroll-v"),Z=vt(ce({icon:en.scrollH(),variant:"secondary",size:"icon",ariaLabel:p("reader.modeScrollH"),onClick:()=>Pe(o==="scroll-h"?"single":"scroll-h")}),{text:p("reader.modeScrollH"),side:"bottom"}),ct(Z,o==="scroll-h"),A=r.lensEnabled?vt(ce({icon:en.translate(),variant:"secondary",size:"icon",ariaLabel:p("reader.lensTranslate"),onClick:Ge}),{text:`${p("reader.lensTranslate")} (T)`,side:"bottom"}):null,A&&ct(A,l),N=r.lensEnabled?vt(ce({icon:en.sliders(),variant:"secondary",size:"icon",ariaLabel:p("reader.panel.title"),onClick:()=>Ee()}),{text:p("reader.panel.title"),side:"bottom"}):null,N&&ct(N,ee),F=vt(ce({icon:en.wheel(),variant:"secondary",size:"icon",ariaLabel:p("reader.wheelAction"),onClick:()=>{a=a==="zoom"?"page":"zoom",Ve({wheelAction:a}),F&&ct(F,a==="page"),ke({title:`${p("reader.wheelAction")}: ${p(a==="zoom"?"reader.wheelZoom":"reader.wheelPage")}`,duration:1500})}}),{text:p("reader.wheelToggleHint"),side:"bottom"}),F.hidden=w(o),ct(F,a==="page"),se=vt(ce({icon:en.rtl(),variant:"secondary",size:"icon",ariaLabel:p("reader.rtlToggle"),onClick:()=>{i=!i,se&&ct(se,i),Ve({rtl:i}),I.dataset.rtl=i?"1":"0",qe()}}),{text:p("reader.rtlToggle"),side:"bottom"}),ct(se,i);const V=vt(ce({icon:en.reload(),variant:"secondary",size:"icon",ariaLabel:p("reader.reloadNl"),onClick:()=>{Qe()}}),{text:p("reader.reloadNl"),side:"bottom"});return B=vt(ce({href:t.pages[_]?.pageUrl||"#",target:"_blank",icon:en.external(),variant:"secondary",size:"icon",ariaLabel:p("reader.openNative")}),{text:p("reader.openNative"),side:"bottom"}),oe=vt(ce({href:t.pages[_]?.fullImgUrl||t.pages[_]?.resolvedSrc||"#",target:"_blank",icon:en.download(),variant:"secondary",size:"icon",ariaLabel:p("reader.downloadPage")}),{text:p("reader.downloadPage"),side:"bottom"}),[y,q,z,Z,...A?[A]:[],...N?[N]:[],F,se,V,B,oe]},layer:()=>S,ownsKey:V=>!T||V.ctrlKey||V.metaKey||V.altKey?!1:V.key==="ArrowLeft"?(V.preventDefault(),Ce(i?1:-1),!0):V.key==="ArrowRight"?(V.preventDefault(),Ce(i?-1:1),!0):V.key===" "?(V.preventDefault(),Ce(1),!0):(V.key==="t"||V.key==="T")&&r.lensEnabled?(V.preventDefault(),Ge(),!0):!1,onOpen:V=>{const te=V.element(),_e=V.view()?.element;te&&_e&&_e.parentNode===te&&te.insertBefore(L,_e.nextSibling),b=new AbortController;const ye=U0(()=>Ce(i?1:-1),()=>Ce(i?-1:1));_e?.addEventListener("wheel",xe=>{if(a==="page"){if(xe.ctrlKey)return;ye(xe);return}xe.shiftKey&&ye(xe)},{capture:!0,passive:!1,signal:b.signal}),L.addEventListener("wheel",xe=>{if(w(o)){if(xe.ctrlKey){xe.preventDefault(),Ze((h===0?100:h)+(xe.deltaY<0?10:-10));return}o==="scroll-h"&&Math.abs(xe.deltaY)>Math.abs(xe.deltaX)&&(xe.preventDefault(),L.scrollLeft+=i?-xe.deltaY:xe.deltaY)}},{passive:!1,signal:b.signal}),w(o)?ve(_):fe(),r.lensEnabled&&(ue=Zv(xe=>{if(!(!l||v))if(w(o)){if(!xe){const Be=new Set([g,...X]);for(const dt of Be)Je(dt,!0)}}else qe(xe)}),Ne=new AbortController,window.addEventListener("keydown",xe=>{xe.code==="Backquote"&&!xe.repeat&&l&&!w(o)&&(ne=!0,qe(!0))},{signal:Ne.signal}),window.addEventListener("keyup",xe=>{xe.code==="Backquote"&&ne&&(ne=!1,qe(!1))},{signal:Ne.signal}))},onChange:(V,te,_e)=>{if(w(o))return;u+=1,d=!1,c=!1;const ye=te.data??t.pages[V];ye&&(we(ye),Ie(ye.page),t.loadMoreThumbPagesIfNeeded(V).then(xe=>{xe&&(Fe(),G&&ie())}),ye.resolvedSrc?C():(P(`${p("reader.loadingPage")} ${ye.page}...`),t.resolvePage(V).then(xe=>{_e.isOpen()&&(k[V]=or(xe),_e.index()===V&&(we(xe),C(),xe.resolvedSrc&&_e.setItems(k,V)))}).catch(xe=>{if(!_e.isOpen()||_e.index()!==V)return;const Be=xe instanceof ln||xe instanceof Error?xe.message:`Failed to load page ${ye.page}`;P(Be,!0)})))},onLoad:(V,te,_e)=>{if(w(o)||V.src===Da)return;C();const ye=_e.index(),xe=te.data??t.pages[ye];we(xe),ze(ye,V),t.prefetchNext(ye,r.prefetchNext,(Be,dt)=>{k[Be]=or(dt)})},onClose:()=>{v=!0,u+=1,b?.abort(),b=null,Ne?.abort(),Ne=null,ue?.(),ue=null,K?.remove(),K=null,ee=!1,ne=!1,he.disconnect(),H.disconnect(),L.remove(),f!==null&&(clearTimeout(f),f=null),zr===T&&(zr=null)}}),zr=T,T.open(_,e.origin?{from:e.origin}:void 0)}const vp="ehx:sp-fit",yp="ehx:sp-strip",wp="data-ehx-sp-fit",Zs="data-ehx-sp-zoom",kp=new Map;function Ot(e,t=15){const n=st("svg",{width:t,height:t,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor","stroke-width":2,"stroke-linecap":"round","stroke-linejoin":"round","aria-hidden":"true"});for(const[r,o]of e)n.appendChild(st(r,o));return n}const Bt={back:()=>Ot([["path",{d:"m15 18-6-6 6-6"}]],16),first:()=>Ot([["polyline",{points:"11 17 6 12 11 7"}],["polyline",{points:"18 17 13 12 18 7"}]]),prev:()=>Ot([["polyline",{points:"15 18 9 12 15 6"}]]),next:()=>Ot([["polyline",{points:"9 18 15 12 9 6"}]]),last:()=>Ot([["polyline",{points:"13 17 18 12 13 7"}],["polyline",{points:"6 17 11 12 6 7"}]]),translate:()=>Ot([["path",{d:"m5 8 6 6"}],["path",{d:"m4 14 6-6 2-3"}],["path",{d:"M2 5h12"}],["path",{d:"M7 2h1"}],["path",{d:"m22 22-5-10-5 10"}],["path",{d:"M14 18h6"}]]),lightbox:()=>Ot([["rect",{x:3,y:3,width:18,height:18,rx:2}],["path",{d:"M8 14l3-3 4 4 3-3"}]]),reload:()=>Ot([["path",{d:"M21 12a9 9 0 1 1-2.64-6.36"}],["path",{d:"M21 3v6h-6"}]]),download:()=>Ot([["path",{d:"M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"}],["polyline",{points:"7 10 12 15 17 10"}],["line",{x1:12,y1:15,x2:12,y2:3}]]),similar:()=>Ot([["circle",{cx:11,cy:11,r:8}],["path",{d:"m21 21-4.3-4.3"}]]),fullscreen:()=>Ot([["path",{d:"M8 3H5a2 2 0 0 0-2 2v3"}],["path",{d:"M21 8V5a2 2 0 0 0-2-2h-3"}],["path",{d:"M3 16v3a2 2 0 0 0 2 2h3"}],["path",{d:"M16 21h3a2 2 0 0 0 2-2v-3"}]]),strip:()=>Ot([["rect",{x:3,y:3,width:18,height:12,rx:2}],["rect",{x:3,y:18,width:5,height:3,rx:1}],["rect",{x:9.5,y:18,width:5,height:3,rx:1}],["rect",{x:16,y:18,width:5,height:3,rx:1}]])};function K0(e){return e instanceof HTMLElement?e.tagName==="INPUT"||e.tagName==="TEXTAREA"||e.tagName==="SELECT"||e.isContentEditable:!1}function V0(){try{const e=localStorage.getItem(vp);if(e==="screen"||e==="width"||e==="height"||e==="original")return e}catch{}return"screen"}function G0(){try{if(localStorage.getItem(yp)==="0")return!1}catch{}return!0}function Y0(e,t){const n=Array.from(e.querySelectorAll('#gdt a[href*="/s/"]')),r=new Set,o=[];for(const a of n){const i=a.getAttribute("href")||"";let s=i;try{s=new URL(i,t).toString()}catch{}const l=Mr(s);if(!l||r.has(l.page))continue;r.add(l.page);const c={page:l.page,imgkey:l.imgkey,gid:l.gid,pageUrl:s},d=a.querySelector("img")?.getAttribute("src")||"";if(d&&!d.startsWith("data:"))try{c.thumbSrc=new URL(d,t).toString()}catch{c.thumbSrc=d}else{const h=a.querySelector('div[style*="background"]')||a.firstElementChild||a,g=h.style,b=h.getAttribute("style")||a.getAttribute("style")||"",x=(g?.backgroundImage||""||b).match(/url\(\s*['"]?([^'")]+)['"]?\s*\)/i),v=(g?.backgroundPosition||b).match(/(-?\d+(?:px)?\s+-?\d+(?:px)?)/i),w=Number.parseInt(g?.width||"",10)||Number.parseInt(b.match(/(?:^|;|\s)width\s*:\s*(\d+)px/i)?.[1]||"",10),k=Number.parseInt(g?.height||"",10)||Number.parseInt(b.match(/(?:^|;|\s)height\s*:\s*(\d+)px/i)?.[1]||"",10);x?.[1]&&(c.bgImage=`url("${x[1]}")`,v?.[1]&&(c.bgPosition=v[1]),Number.isFinite(w)&&w>0&&(c.thumbW=w),Number.isFinite(k)&&k>0&&(c.thumbH=k))}o.push(c)}return o.sort((a,i)=>a.page-i.page)}function X0(){for(const e of Array.from(document.querySelectorAll("script"))){const t=e.textContent||"";if(!t.includes("showkey"))continue;const n=yo(t);if(n.showkey)return n.showkey}return null}function J0(){const e=document.getElementById("i1");if(!e)return()=>{};if(document.querySelector(".ehx-sp-header"))return()=>{};const t=[],n=le=>{le instanceof HTMLElement&&(t.push({el:le,prev:le.getAttribute("data-ehx-replaced")}),le.setAttribute("data-ehx-replaced","1"))};n(e.querySelector("h1")),n(document.getElementById("i2")),n(document.getElementById("i4")),n(document.getElementById("i5")),n(document.getElementById("i6")),n(document.getElementById("i7")),n(document.querySelector(".dp"));let r=V0(),o=100,a=G0(),i=!1,s=null,l=null,c=!1;const u=document.querySelector('#i5 a[href*="/g/"]'),d=u?.href||"/",h=(e.querySelector("h1")?.textContent||document.title||"").trim(),g=document.createElement("header");g.className="ehx-sp-header";const b=document.createElement("div");b.className="ehx-sp-group ehx-sp-left";const f=document.createElement("a");f.className="ehx-sp-btn ehx-sp-back",f.href=d,f.title=p("sp.backToGallery"),f.append(Bt.back());const x=document.createElement("span");x.textContent=p("sp.backToGallery"),f.append(x);const v=document.createElement("div");v.className="ehx-sp-meta";const w=document.createElement("div");w.className="ehx-sp-title",w.textContent=h,w.title=h;const k=document.createElement("div");k.className="ehx-sp-info",v.append(w,k),b.append(f,v);const _=document.createElement("div");_.className="ehx-sp-group ehx-sp-nav";const S=(le,he,H,ie="")=>{const fe=document.createElement("button");return fe.type="button",fe.className=ie?`ehx-sp-btn ${ie}`:"ehx-sp-btn",fe.title=he,fe.setAttribute("aria-label",he),fe.append(le),fe.addEventListener("click",ve=>{ve.preventDefault(),H()}),fe},P=le=>{const he=Array.from(document.querySelectorAll("#i2 .sn a"));le===0?he[0]?.click():le===1?document.querySelector("#i2 #prev")?.click():le===2?document.querySelector("#i2 #next")?.click():le===3&&he[he.length-1]?.click()},C=S(Bt.first(),"First",()=>P(0),"ehx-sp-icon-btn"),L=S(Bt.prev(),"Prev",()=>P(1),"ehx-sp-icon-btn"),I=document.createElement("span");I.className="ehx-sp-counter",I.textContent="1 / 1";const M=S(Bt.next(),"Next",()=>P(2),"ehx-sp-icon-btn"),D=S(Bt.last(),"Last",()=>P(3),"ehx-sp-icon-btn");_.append(C,L,I,M,D);const W=document.createElement("div");W.className="ehx-sp-group ehx-sp-right";const Y=document.createElement("div");Y.className="ehx-sp-seg";const de=new Map,X=[{mode:"screen",label:p("sp.fitScreen"),title:`${p("sp.fitScreen")} (1)`},{mode:"width",label:p("sp.fitWidth"),title:`${p("sp.fitWidth")} (2)`},{mode:"height",label:p("sp.fitHeight"),title:`${p("sp.fitHeight")} (3)`},{mode:"original",label:"1:1",title:`${p("sp.fitOriginal")} (4)`}],Q=()=>{const le=a?116:0;document.documentElement.style.setProperty("--ehx-sp-chrome",`${56+le}px`)},re=le=>{o=Math.max(50,Math.min(250,Math.round(le))),oe.textContent=`${o}%`,o===100?(document.documentElement.removeAttribute(Zs),document.documentElement.style.removeProperty("--ehx-sp-zoom")):(document.documentElement.setAttribute(Zs,"custom"),document.documentElement.style.setProperty("--ehx-sp-zoom",String(o)))},G=le=>{r=le,re(100),document.documentElement.setAttribute(wp,le);for(const[he,H]of de.entries())H.dataset.active=he===le?"1":"0";try{localStorage.setItem(vp,le)}catch{}};for(const le of X){const he=document.createElement("button");he.type="button",he.className="ehx-sp-seg-btn",he.textContent=le.label,he.title=le.title,he.addEventListener("click",()=>G(le.mode)),de.set(le.mode,he),Y.append(he)}const T=document.createElement("div");T.className="ehx-sp-seg";const B=document.createElement("button");B.type="button",B.className="ehx-sp-seg-btn",B.textContent="−",B.title="Zoom out",B.addEventListener("click",()=>re(o-15));const oe=document.createElement("button");oe.type="button",oe.className="ehx-sp-seg-btn ehx-sp-zoom-lbl",oe.textContent="100%",oe.title="Reset zoom",oe.addEventListener("click",()=>re(100));const y=document.createElement("button");y.type="button",y.className="ehx-sp-seg-btn",y.textContent="+",y.title="Zoom in",y.addEventListener("click",()=>re(o+15)),T.append(B,oe,y);const q=S(Bt.translate(),`${p("reader.lensTranslate")} (T)`,()=>{const le=document.getElementById("img");if(!le||i)return;if(s&&l&&le.src!==l){le.src=l,q.dataset.active="0";return}const he=le.currentSrc||le.src;he&&(l=he,i=!0,q.dataset.active="1",Zu(he).then(H=>{if(c)return;const ie=document.getElementById("img");ie&&(s=H,ie.src=H)}).catch(H=>{q.dataset.active="0",H instanceof vo?ke({title:p("reader.lensNoText"),duration:2e3}):ke({title:H instanceof Error?H.message:p("reader.lensTranslate"),variant:"destructive",duration:2400})}).finally(()=>{i=!1}))},"ehx-sp-icon-btn");let z=kp.get(d)??{thumbs:[],totalPages:0,nextUrl:null};const Z=()=>{const le=Mr(location.href),he=document.getElementById("img"),H=yo(document.documentElement.innerHTML||""),ie=l||he?.currentSrc||he?.src||H.src||void 0,fe=pt(d),ve=z.thumbs.length>0?z.thumbs.map(ze=>({page:ze.page,imgkey:ze.imgkey,gid:ze.gid,pageUrl:ze.pageUrl,thumbSrc:ze.thumbSrc,resolvedSrc:le&&ze.page===le.page?ie:void 0,nl:le&&ze.page===le.page&&H.nl||void 0,fullImgUrl:le&&ze.page===le.page&&H.fullImgUrl||void 0})):le?[{page:le.page,imgkey:le.imgkey,gid:le.gid,pageUrl:location.href,resolvedSrc:ie,nl:H.nl||void 0,fullImgUrl:H.fullImgUrl||void 0}]:[];if(ve.length===0)return;const Pe=le?Math.max(0,ve.findIndex(ze=>ze.page===le.page)):0,Ce=Bs({gid:fe?.gid??le?.gid??0,token:fe?.token,pages:ve,totalPages:z.totalPages||ve.length,nextThumbPageUrl:z.nextUrl,initialShowkey:X0()||H.showkey});Js({resolver:Ce,startIndex:Pe,galleryKey:fe?.key??null,origin:he||void 0,settings:Zt()})},F=S(Bt.lightbox(),"Lightbox (Double / Scroll)",Z,"ehx-sp-icon-btn"),se=S(Bt.reload(),`${p("reader.reloadNl")} (R)`,()=>{document.querySelector("#i6 #loadfail")?.click()},"ehx-sp-icon-btn"),A=document.createElement("a");A.className="ehx-sp-btn ehx-sp-icon-btn",A.target="_blank",A.rel="noopener noreferrer",A.title=p("reader.downloadPage"),A.append(Bt.download());const N=document.createElement("a");N.className="ehx-sp-btn ehx-sp-icon-btn",N.title=p("sp.similar"),N.append(Bt.similar());const K=S(Bt.fullscreen(),`${p("reader.fullscreen")} (F)`,()=>{document.fullscreenElement?document.exitFullscreen?.():document.documentElement.requestFullscreen?.()},"ehx-sp-icon-btn"),ee=S(Bt.strip(),`${p("sp.toggleStrip")} (G)`,()=>{a=!a,ne.dataset.collapsed=a?"0":"1",ee.dataset.active=a?"1":"0",Q();try{localStorage.setItem(yp,a?"1":"0")}catch{}},"ehx-sp-icon-btn");ee.dataset.active=a?"1":"0",W.append(Y,T,q,F,se,A,N,K,ee),g.append(b,_,W);const ne=document.createElement("div");ne.className="ehx-sp-strip",ne.dataset.collapsed=a?"0":"1";const ue=document.createElement("div");ue.className="ehx-sp-strip-track",ne.append(ue),e.insertBefore(g,e.firstChild),document.body.appendChild(ne);const Ne=()=>{const le=Array.from(document.querySelectorAll("#i2 .sn div span")),he=le[0]?.textContent?.trim()||"1",H=le[1]?.textContent?.trim()||"?";I.textContent=`${he} / ${H}`;const ie=document.querySelector("#i4 > div:first-child")?.textContent?.trim()||"";k.textContent=ie;const fe=document.querySelector('#i7 a[href*="fullimg"]'),ve=document.getElementById("img");A.href=fe?.href||ve?.currentSrc||ve?.src||"#";const Pe=document.querySelector('#i6 a[href*="f_shash"]');Pe?.href?(N.href=Pe.href,N.hidden=!1):N.hidden=!0;const Ce=Number.parseInt(he,10),ze=Array.from(ue.querySelectorAll(".ehx-sp-thumb"));let qe=null;for(const Ee of ze){const Fe=Number.parseInt(Ee.dataset.page||"0",10)===Ce;Ee.dataset.active=Fe?"1":"0",Fe&&(qe=Ee)}qe&&qe.scrollIntoView({behavior:"smooth",inline:"center",block:"nearest"}),ve&&ve.src!==s&&(l=ve.currentSrc||ve.src||null,s=null,q.dataset.active="0")};let we=!1,Oe=null;const Ie=()=>{if(ue.replaceChildren(),z.thumbs.length===0){const he=document.createElement("span");if(he.className="ehx-sp-strip-msg",we)he.textContent=p("sp.loadingStrip");else if(Oe){he.textContent=Oe+" ";const H=document.createElement("button");H.type="button",H.className="ehx-sp-btn",H.textContent="Retry",H.addEventListener("click",()=>{u?.href&&Ze(u.href)}),ue.append(he,H);return}ue.append(he);return}const le=Mr(location.href);for(const he of z.thumbs){const H=document.createElement("a");if(H.className="ehx-sp-thumb",H.href=he.pageUrl,H.dataset.page=String(he.page),H.dataset.active=le?.page===he.page?"1":"0",H.title=`Page ${he.page}`,he.thumbSrc){const fe=document.createElement("img");fe.src=he.thumbSrc,fe.alt=String(he.page),fe.loading="lazy",H.append(fe)}else if(he.bgImage){const fe=document.createElement("div");fe.className="ehx-sp-thumb-sprite",fe.style.backgroundImage=he.bgImage,he.bgPosition&&(fe.style.backgroundPosition=he.bgPosition),he.thumbW&&(fe.style.width=`${he.thumbW}px`),he.thumbH&&(fe.style.height=`${he.thumbH}px`),H.append(fe)}const ie=document.createElement("span");ie.className="ehx-sp-thumb-num",ie.textContent=String(he.page),H.append(ie),H.addEventListener("click",fe=>{fe.ctrlKey||fe.metaKey||fe.shiftKey||fe.button!==0||typeof window.load_image=="function"&&(fe.preventDefault(),window.load_image(he.page,he.imgkey))}),ue.append(H)}if(z.nextUrl){const he=document.createElement("button");he.type="button",he.className="ehx-sp-more-btn",he.textContent=p("sp.loadMore"),he.addEventListener("click",()=>{z.nextUrl&&Ze(z.nextUrl)}),ue.append(he)}Ne()},Ze=async le=>{if(!(we||c)){we=!0,Oe=null,z.thumbs.length===0&&Ie();try{const he=await ut({method:"GET",url:le,priority:6,kind:"page"});if(c)return;const H=cn(he.text),ie=he.finalUrl||le,fe=Y0(H,ie),ve=new Set(z.thumbs.map(Ce=>Ce.page));for(const Ce of fe)ve.has(Ce.page)||(ve.add(Ce.page),z.thumbs.push(Ce));z.thumbs.sort((Ce,ze)=>Ce.page-ze.page);const Pe=rp(H);Pe>0&&(z.totalPages=Pe),z.nextUrl=Rs(H,ie),kp.set(d,z)}catch(he){Oe=he instanceof Error?he.message:"Failed to load thumbnails"}finally{we=!1,c||Ie()}}};G(r),Q(),Ne(),z.thumbs.length>0?Ie():u?.href&&Ze(u.href);const Je=le=>{le.ctrlKey&&(le.preventDefault(),re(o+(le.deltaY<0?10:-10)))},xt=le=>{if(!(le.ctrlKey||le.metaKey||le.altKey||K0(le.target)))switch(le.key){case"1":le.preventDefault(),G("screen");break;case"2":le.preventDefault(),G("width");break;case"3":le.preventDefault(),G("height");break;case"4":le.preventDefault(),G("original");break;case"t":case"T":le.preventDefault(),q.click();break;case"g":case"G":le.preventDefault(),ee.click();break;case"f":case"F":le.preventDefault(),K.click();break;case"r":case"R":le.preventDefault(),se.click();break}},it=new MutationObserver(()=>{for(const le of["i2","i4","i5","i6","i7"]){const he=document.getElementById(le);he&&!he.hasAttribute("data-ehx-replaced")&&n(he)}Ne()});return it.observe(e,{childList:!0,subtree:!0}),window.addEventListener("wheel",Je,{passive:!1}),document.addEventListener("keydown",xt),()=>{c=!0,it.disconnect(),window.removeEventListener("wheel",Je),document.removeEventListener("keydown",xt),g.remove(),ne.remove();for(const le of t)le.prev===null?le.el.removeAttribute("data-ehx-replaced"):le.el.setAttribute("data-ehx-replaced",le.prev);document.documentElement.removeAttribute(wp),document.documentElement.removeAttribute(Zs),document.documentElement.style.removeProperty("--ehx-sp-zoom"),document.documentElement.style.removeProperty("--ehx-sp-chrome")}}const Z0=new Set(["/","/doujinshi","/manga","/artistcg","/gamecg","/western","/non-h","/imageset","/cosplay","/asianporn","/misc"]),Q0=["/watched","/popular","/torrents.php","/favorites.php","/home.php","/toplist.php","/bounty.php","/news.php","/uconfig.php","/upld/","/mytags"],ey=["/home.php","/stats.php","/hentaiathome.php","/bitcoin.php","/hathperks.php","/exchange.php","/logs.php"];function ty(e){const t=e.toLowerCase();return!!(Z0.has(t)||t.startsWith("/tag/")||t.startsWith("/uploader/"))}function ny(e,t){const n=e.toLowerCase(),r=t.toLowerCase();if(ty(n))return r==="/";if(ey.some(o=>n.startsWith(o)))return r==="/home.php";for(const o of Q0)if(n===o||n.startsWith(`${o}/`))return r===o||r.startsWith(`${o}/`);return!1}function ry(){const e=[],t=document.querySelectorAll("#nb a[href]"),n=window.location.hostname,r=window.location.pathname||"/";for(const o of t){let a;try{a=new URL(o.href,window.location.href)}catch{continue}if(a.hostname===n&&ny(r,a.pathname||"/")){e.push({el:o,prevActive:o.getAttribute("data-ehx-nav-active"),prevCurrent:o.getAttribute("aria-current")}),o.setAttribute("data-ehx-nav-active","1"),o.setAttribute("aria-current","page");break}}return()=>{for(const o of e)o.prevActive===null?o.el.removeAttribute("data-ehx-nav-active"):o.el.setAttribute("data-ehx-nav-active",o.prevActive),o.prevCurrent===null?o.el.removeAttribute("aria-current"):o.el.setAttribute("aria-current",o.prevCurrent)}}function oy(){const e=new Map,t=document.querySelectorAll("#searchbox form > div, #searchbox .nopm, .searchtext p, p.ip, #postnewcomment, .c4, #torrentform p, #lb > div, #m .h .r, #m table.mt td");for(const n of t)for(let r=n.firstChild;r;r=r.nextSibling){if(r.nodeType!==Node.TEXT_NODE)continue;const o=r,a=o.nodeValue;if(a===null||!a.includes("[")&&!a.includes("]")||e.has(o))continue;let i=a;if(/^[\s\[\]]+$/.test(a))i="";else{const s=r.nextSibling instanceof Element?r.nextSibling:null,l=r.previousSibling instanceof Element?r.previousSibling:null;s&&(s.tagName==="A"||s.querySelector("a"))&&(i=i.replace(/\s*\[\s*$/," ")),l&&(l.tagName==="A"||l.querySelector("a"))&&(i=i.replace(/^\s*\]\s*/," "))}i!==a&&(e.set(o,a),o.nodeValue=i)}return()=>{for(const[n,r]of e)n.nodeValue=r;e.clear()}}function ay(e){for(let t=e.length-1;t>=0;t-=1){const n=e[t];if(!n||!n.wrapper.isConnected)continue;const r=n.wrapper.nextSibling;for(const o of n.children)n.parent.insertBefore(o,r??n.anchor);n.wrapper.remove()}}function iy(){const t=Array.from(document.querySelectorAll("#outer form")).find(o=>o.querySelector("h2")!==null)??document.querySelector("#outer > div > form")??document.querySelector("#outer");if(!t)return()=>{};if(t.querySelector(".ehx-uconfig-group"))return()=>{};const n=[],r=Array.from(t.children).filter(o=>o.tagName==="H2");for(const o of r){if(!o.parentNode||o.parentNode!==t)continue;const a=[o];let i=0,s=o.nextSibling;for(;s;){if(s.nodeType===Node.ELEMENT_NODE){const u=s;if(u.tagName==="A"&&u.hasAttribute("name")){a.push(u),s=s.nextSibling;continue}if(u.classList.contains("optouter")){a.push(u),i+=1,s=s.nextSibling;continue}break}if(s.nodeType===Node.TEXT_NODE&&!s.nodeValue?.trim()){s=s.nextSibling;continue}break}if(a.length<=1&&i===0)continue;const l=document.createElement("section");l.className="ehx-uconfig-group";const c=o;t.insertBefore(l,c);for(const u of a)l.appendChild(u);n.push({wrapper:l,parent:t,children:a,anchor:l.nextSibling})}return()=>ay(n)}function sy(){const e=[],t=r=>{e.push({el:r,width:r.style.width,float:r.style.float,padding:r.style.padding,height:r.style.height}),r.style.width="",r.style.float="",r.style.padding="",r.style.height=""},n=document.querySelector(".ido > .nosel");if(n){t(n);const r=n.querySelectorAll(".fp, .fps");for(const o of r){t(o);for(const a of Array.from(o.children))a instanceof HTMLElement&&!a.classList.contains("i")&&t(a)}}return()=>{for(let r=e.length-1;r>=0;r-=1){const o=e[r];o&&(o.el.style.width=o.width,o.el.style.float=o.float,o.el.style.padding=o.padding,o.el.style.height=o.height)}}}function ly(){const e=document.querySelector('#formdiv textarea[name="commenttext_new"], #formdiv textarea');if(!e||!e.parentNode)return()=>{};if(document.querySelector(".ehx-comment-toolbar"))return()=>{};const t=document.createElement("div");t.className="ehx-comment-toolbar";const n=[{label:"B",open:"[b]",close:"[/b]",cls:"ehx-cmt-b",title:"Bold"},{label:"I",open:"[i]",close:"[/i]",cls:"ehx-cmt-i",title:"Italic"},{label:"U",open:"[u]",close:"[/u]",cls:"ehx-cmt-u",title:"Underline"},{label:"S",open:"[s]",close:"[/s]",cls:"ehx-cmt-s",title:"Strikethrough"},{label:"Link",open:"[url=]",close:"[/url]",title:"Link"},{label:"Quote",open:"[quote]",close:"[/quote]",title:"Quote"},{label:"Spoiler",open:"[spoiler]",close:"[/spoiler]",title:"Spoiler"},{label:"Code",open:"[code]",close:"[/code]",title:"Code"}];for(let h=0;h<n.length;h+=1){const g=n[h];if(h===4){const f=document.createElement("span");f.className="ehx-cmt-sep",t.appendChild(f)}const b=document.createElement("button");b.type="button",b.className=g.cls?`ehx-cmt-btn ${g.cls}`:"ehx-cmt-btn",b.textContent=g.label,b.title=g.title,b.addEventListener("click",()=>{const f=e.selectionStart??e.value.length,x=e.selectionEnd??e.value.length,v=e.value.slice(f,x),w=`${g.open}${v}${g.close}`;e.value=e.value.slice(0,f)+w+e.value.slice(x);const k=v.length>0?f+w.length:f+g.open.length;e.focus(),e.setSelectionRange(k,k),e.dispatchEvent(new Event("input",{bubbles:!0}))}),t.appendChild(b)}const r=document.createElement("span");r.className="ehx-cmt-footer-meta";const o=document.createElement("span");o.textContent=`${e.value.length} chars`;const a=document.createElement("span");a.className="ehx-cmt-hint";const i=document.createElement("kbd");i.textContent="Ctrl";const s=document.createTextNode("+"),l=document.createElement("kbd");l.textContent="Enter",a.append(i,s,l),r.append(o,a);const c=e.form?.querySelector("p");c&&c.insertBefore(r,c.firstChild);const u=()=>{o.textContent=`${e.value.length} chars`},d=h=>{(h.ctrlKey||h.metaKey)&&h.key==="Enter"&&(h.preventDefault(),e.form?.requestSubmit?.()??e.form?.submit())};return e.addEventListener("input",u),e.addEventListener("keydown",d),e.parentNode.insertBefore(t,e),()=>{e.removeEventListener("input",u),e.removeEventListener("keydown",d),t.remove(),r.remove()}}const cy="http://exhentai55ld2wyap5juskbm67czulomrouspdacjamjeloj7ugjbsad.onion",Pp="ehx:onion-origin";function dy(){const e=document.getElementById("nb"),t=document.querySelector("h1.ih"),n=t?.querySelector('a[href*=".onion"]');let r="",o=null,a=!1;if(n?.href){try{const l=new URL(n.href).origin;sessionStorage.setItem(Pp,l)}catch{}t&&(r=t.style.display,o=t.getAttribute("data-ehx-replaced"),t.setAttribute("data-ehx-replaced","1"),t.style.display="none",a=!0)}let i=null;const s=location.hostname.endsWith("exhentai.org");if(e&&s&&!e.querySelector('[data-ehx-tor-btn="1"]')){let l=cy;try{const u=sessionStorage.getItem(Pp);u&&u.includes(".onion")&&(l=u)}catch{}i=document.createElement("div"),i.setAttribute("data-ehx-tor-btn","1"),i.setAttribute("data-ehx-nav-ext","1");const c=document.createElement("a");c.href=`${l}${location.pathname}${location.search}`,c.textContent="TOR mirror",c.title="ExHentai Onion / TOR Mirror",c.target="_blank",c.rel="noopener noreferrer",i.appendChild(c),e.appendChild(i)}return()=>{i?.remove(),a&&t&&(o===null?t.removeAttribute("data-ehx-replaced"):t.setAttribute("data-ehx-replaced",o),t.style.display=r)}}function uy(){const e=document.getElementById("nb"),t=document.getElementById("newsouter");if(!e||!t||!t.contains(e)||!t.parentNode)return()=>{};const n=e.parentNode,r=e.nextSibling;return t.parentNode.insertBefore(e,t),()=>{n&&(r&&r.parentNode===n?n.insertBefore(e,r):n.appendChild(e))}}function py(){const e=document.getElementById("nb");if(!e)return()=>{};const t=[],n=location.hostname.toLowerCase(),r=n==="e-hentai.org"||n==="upld.e-hentai.org",o=n==="exhentai.org"||n==="upld.exhentai.org",a=s=>Array.from(e.querySelectorAll("a[href]")).some(l=>(l.getAttribute("href")??"").toLowerCase().includes(s)),i=(s,l,c)=>{const u=document.createElement("div");u.setAttribute("data-ehx-unified-nav","1"),c&&u.setAttribute("data-ehx-nav-ext","1");const d=document.createElement("a");return d.href=l,d.textContent=s,c&&(d.target="_blank",d.rel="noopener noreferrer"),u.appendChild(d),t.push(u),u};if(r){let l=e.querySelector('a[href*="/favorites.php"]')?.closest("#nb > div")??null;if(!a("/uconfig.php")){const c=i("Settings","https://e-hentai.org/uconfig.php",!1);l&&l.parentNode===e?(l.after(c),l=c):(e.appendChild(c),l=c)}if(!a("/mytags")){const c=i("My Tags","https://e-hentai.org/mytags",!1);l&&l.parentNode===e?l.after(c):e.appendChild(c)}}else if(o){const s=[["My Home","https://e-hentai.org/home.php"],["Toplists","https://e-hentai.org/toplist.php"],["Bounties","https://e-hentai.org/bounty.php"],["News","https://e-hentai.org/news.php"],["HentaiVerse","https://hentaiverse.org/"]];for(const[l,c]of s)a(c.replace(/^https?:\/\//i,"").toLowerCase())||e.appendChild(i(l,c,!0))}return()=>{for(const s of t)s.remove()}}function hy(){const e=document.getElementById("nb");if(!e)return()=>{};const t=[],n=[],r=[],o=new Set,a=c=>{n.push({el:c,prev:c.getAttribute("data-ehx-nav-ext")}),c.setAttribute("data-ehx-nav-ext","1")},i=Array.from(e.children).filter(c=>c instanceof HTMLElement);for(const c of i){if(c.hasAttribute("data-ehx-nav-sep")){c.remove();continue}const u=c.querySelector("a[href]");if(!u)continue;const d=u.getAttribute("href")??"";try{const x=new URL(d,location.href),v=`${x.origin}${x.pathname.replace(/\/+$/,"")}${x.search}`.toLowerCase();if(o.has(v)){r.push({el:c,prev:c.getAttribute("data-ehx-replaced")}),c.setAttribute("data-ehx-replaced","1");continue}o.add(v)}catch{}const h=/(?:^|\/\/)upld\./i.test(d)||d.includes("/upld/"),g=/^https?:/i.test(d)&&(()=>{try{return new URL(d,location.href).hostname!==location.hostname}catch{return!1}})(),b=c.hasAttribute("data-ehx-tor-btn"),f=c.hasAttribute("data-ehx-nav");(h||g||b||f)&&(a(c),h&&c.parentNode===e&&t.push({el:c,parent:e,next:c.nextSibling}))}const s=Array.from(e.children).filter(c=>c instanceof HTMLElement&&c.getAttribute("data-ehx-nav-ext")==="1"&&c.getAttribute("data-ehx-replaced")!=="1");if(s.length===0)return()=>{for(const c of r)c.prev===null?c.el.removeAttribute("data-ehx-replaced"):c.el.setAttribute("data-ehx-replaced",c.prev);for(const c of n)c.prev===null?c.el.removeAttribute("data-ehx-nav-ext"):c.el.setAttribute("data-ehx-nav-ext",c.prev)};const l=document.createElement("div");l.setAttribute("data-ehx-nav-sep","1"),l.setAttribute("aria-hidden","true"),e.appendChild(l);for(const c of s)e.appendChild(c);return()=>{l.remove();for(const c of r)c.prev===null?c.el.removeAttribute("data-ehx-replaced"):c.el.setAttribute("data-ehx-replaced",c.prev);for(let c=t.length-1;c>=0;c-=1){const u=t[c];u&&(u.next&&u.next.parentNode===u.parent?u.parent.insertBefore(u.el,u.next):u.parent.appendChild(u.el))}for(const c of n)c.prev===null?c.el.removeAttribute("data-ehx-nav-ext"):c.el.setAttribute("data-ehx-nav-ext",c.prev)}}const fy='<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="17 8 12 3 7 8"/><line x1="12" y1="3" x2="12" y2="15"/></svg>';function gy(){const e=document.getElementById("fsdiv");if(!e)return()=>{};let t=null,n=null;const r=()=>{t&&(URL.revokeObjectURL(t),t=null)},o=()=>{const i=e.querySelector("form");if(!i||i.hasAttribute("data-ehx-fs-enhanced"))return;const s=i.querySelector('input[type="file"][name="sfile"]'),l=i.querySelector('input[type="submit"]');if(!s||!l)return;i.setAttribute("data-ehx-fs-enhanced","1");const c=[],u=[],d=i.querySelector(".searchadv");for(const M of Array.from(i.children))M instanceof HTMLElement&&M!==d&&(c.push({el:M,prev:M.getAttribute("data-ehx-replaced")}),M.setAttribute("data-ehx-replaced","1"));const h=document.createElement("div");h.className="ehx-fs-dropzone",h.tabIndex=0;const g=document.createElement("div");g.className="ehx-fs-icon",g.innerHTML=fy;const b=document.createElement("div");b.className="ehx-fs-copy";const f=document.createElement("div");f.className="ehx-fs-title",f.textContent="Drop image, paste (Ctrl+V), or click to browse";const x=document.createElement("div");x.className="ehx-fs-sub",x.textContent="Exact & similarity lookup across public galleries",b.appendChild(f),b.appendChild(x),h.appendChild(g),h.appendChild(b),s.parentNode&&(u.push({el:s,parent:s.parentNode,next:s.nextSibling}),s.classList.add("ehx-fs-native-input"),h.appendChild(s));const v=document.createElement("div");v.className="ehx-fs-side",d&&d.parentNode&&(u.push({el:d,parent:d.parentNode,next:d.nextSibling}),v.appendChild(d)),l.parentNode&&(u.push({el:l,parent:l.parentNode,next:l.nextSibling}),v.appendChild(l)),i.appendChild(h),i.appendChild(v);const w=M=>{try{const W=new DataTransfer;W.items.add(M),s.files=W.files}catch{}const D=Math.max(1,Math.round(M.size/1024));if(f.textContent=`${M.name||"clipboard-image"} (${D} KB)`,x.textContent="Ready — click File Search or drop another image to replace",M.type.startsWith("image/")){r(),t=URL.createObjectURL(M);const W=document.createElement("img");W.src=t,W.alt="",g.textContent="",g.appendChild(W)}},k=()=>{const M=s.files?.[0];M&&w(M)},_=M=>{(M.key==="Enter"||M.key===" ")&&(M.preventDefault(),s.click())},S=M=>{M.preventDefault(),h.setAttribute("data-drag","1")},P=M=>{M.preventDefault(),h.setAttribute("data-drag","1")},C=M=>{M.target===h&&h.removeAttribute("data-drag")},L=M=>{M.preventDefault(),h.removeAttribute("data-drag");const D=M.dataTransfer?.files?.[0];D&&w(D)},I=M=>{if(e.offsetParent===null)return;const D=M.clipboardData?.items;if(D){for(const W of Array.from(D))if(W.type.startsWith("image/")){const Y=W.getAsFile();if(Y){M.preventDefault(),w(Y);break}}}};h.addEventListener("keydown",_),h.addEventListener("dragenter",S),h.addEventListener("dragover",P),h.addEventListener("dragleave",C),h.addEventListener("drop",L),s.addEventListener("change",k),document.addEventListener("paste",I),n=()=>{r(),h.removeEventListener("keydown",_),h.removeEventListener("dragenter",S),h.removeEventListener("dragover",P),h.removeEventListener("dragleave",C),h.removeEventListener("drop",L),s.removeEventListener("change",k),document.removeEventListener("paste",I),s.classList.remove("ehx-fs-native-input");for(let M=u.length-1;M>=0;M-=1){const D=u[M];D&&(D.next&&D.next.parentNode===D.parent?D.parent.insertBefore(D.el,D.next):D.parent.appendChild(D.el))}for(const M of c)M.prev===null?M.el.removeAttribute("data-ehx-replaced"):M.el.setAttribute("data-ehx-replaced",M.prev);h.remove(),v.remove(),i.removeAttribute("data-ehx-fs-enhanced")}};o();const a=new MutationObserver(()=>o());return a.observe(e,{childList:!0,subtree:!0}),()=>{a.disconnect(),n?.(),n=null}}function Sp(e){const t=[];return t.push(uy()),t.push(py()),t.push(ry()),t.push(oy()),t.push(dy()),t.push(hy()),e==="galleryList"&&t.push(gy()),e==="uconfig"&&t.push(iy()),e==="galleryDetail"&&t.push(ly()),e==="favorites"&&t.push(sy()),e==="reader"&&t.push(J0()),()=>{for(let n=t.length-1;n>=0;n-=1)t[n]?.()}}const Qs="data-ehx-select-bound",Cp="data-ehx-select-menu",my='<svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m6 9 6 6 6-6"/></svg>',xy='<svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5"/></svg>',el={m:{hint:"Compact table rows",svg:'<svg viewBox="0 0 32 22" width="32" height="22" fill="currentColor" aria-hidden="true"><rect x="2" y="3" width="28" height="2" rx="1"/><rect x="2" y="7.5" width="28" height="2" rx="1" opacity=".75"/><rect x="2" y="12" width="28" height="2" rx="1" opacity=".75"/><rect x="2" y="16.5" width="28" height="2" rx="1" opacity=".75"/></svg>'},p:{hint:"Rows with key tags",svg:'<svg viewBox="0 0 32 22" width="32" height="22" fill="currentColor" aria-hidden="true"><rect x="2" y="3" width="18" height="2.5" rx="1"/><rect x="22" y="3" width="4" height="2.5" rx="1" opacity=".6"/><rect x="27" y="3" width="3" height="2.5" rx="1" opacity=".6"/><rect x="2" y="9.5" width="16" height="2.5" rx="1"/><rect x="20" y="9.5" width="5" height="2.5" rx="1" opacity=".6"/><rect x="26" y="9.5" width="4" height="2.5" rx="1" opacity=".6"/><rect x="2" y="16" width="19" height="2.5" rx="1"/><rect x="23" y="16" width="4" height="2.5" rx="1" opacity=".6"/><rect x="28" y="16" width="2" height="2.5" rx="1" opacity=".6"/></svg>'},l:{hint:"Category, title & tags",svg:'<svg viewBox="0 0 32 22" width="32" height="22" fill="currentColor" aria-hidden="true"><rect x="2" y="2.5" width="5" height="4" rx="1"/><rect x="8.5" y="2.5" width="14" height="2" rx="1"/><rect x="8.5" y="5.2" width="8" height="1.3" rx="0.6" opacity=".6"/><rect x="2" y="9" width="5" height="4" rx="1"/><rect x="8.5" y="9" width="16" height="2" rx="1"/><rect x="8.5" y="11.7" width="10" height="1.3" rx="0.6" opacity=".6"/><rect x="2" y="15.5" width="5" height="4" rx="1"/><rect x="8.5" y="15.5" width="12" height="2" rx="1"/><rect x="8.5" y="18.2" width="9" height="1.3" rx="0.6" opacity=".6"/></svg>'},e:{hint:"Large cover + all tags",svg:'<svg viewBox="0 0 32 22" width="32" height="22" fill="currentColor" aria-hidden="true"><rect x="2" y="2" width="7" height="8" rx="1"/><rect x="11" y="2.5" width="19" height="2" rx="1"/><rect x="11" y="5.6" width="12" height="1.5" rx="0.7" opacity=".65"/><rect x="11" y="8.2" width="15" height="1.5" rx="0.7" opacity=".5"/><rect x="2" y="12" width="7" height="8" rx="1"/><rect x="11" y="12.5" width="17" height="2" rx="1"/><rect x="11" y="15.6" width="14" height="1.5" rx="0.7" opacity=".65"/><rect x="11" y="18.2" width="10" height="1.5" rx="0.7" opacity=".5"/></svg>'},t:{hint:"Thumbnail card grid",svg:'<svg viewBox="0 0 32 22" width="32" height="22" fill="currentColor" aria-hidden="true"><rect x="2" y="2" width="8" height="8" rx="1"/><rect x="12" y="2" width="8" height="8" rx="1"/><rect x="22" y="2" width="8" height="8" rx="1"/><rect x="2" y="12" width="8" height="8" rx="1"/><rect x="12" y="12" width="8" height="8" rx="1"/><rect x="22" y="12" width="8" height="8" rx="1"/></svg>'}};function tl(e){if(!e)return null;const t=e.value.trim().toLowerCase();if(t==="m"||t==="p"||t==="l"||t==="e"||t==="t")return t;const n=(e.textContent??"").trim().toLowerCase();return n==="minimal"?"m":n==="minimal+"?"p":n==="compact"?"l":n==="extended"?"e":n==="thumbnail"?"t":null}function _y(e){if((e.getAttribute("onchange")??"").includes("inline_set=dm_"))return!0;if(e.options.length<4||e.options.length>6)return!1;let n=0;for(const r of Array.from(e.options))tl(r)&&(n+=1);return n>=4}function by(e){const t=e.options[e.selectedIndex];return t?t.textContent?.trim()||t.label||t.value:""}function Ep(){const e=new Map;let t=null,n=null,r=null,o=-1;const a=()=>{t&&(t.remove(),t=null),r&&r.setAttribute("aria-expanded","false"),n=null,r=null,o=-1},i=f=>{if(f.labelSpan.textContent=by(f.select),f.trigger.disabled=f.select.disabled,f.previewSpan&&f.isDisplayMode){const x=tl(f.select.options[f.select.selectedIndex]);f.previewSpan.innerHTML=x?el[x].svg:"",f.previewSpan.style.display=x?"inline-flex":"none"}},s=(f,x)=>{const v=x.getBoundingClientRect(),w=window.innerWidth,k=window.innerHeight,_=8,S=4,P=Math.max(v.width,160);f.style.minWidth=`${Math.round(P)}px`,f.style.maxWidth=`${Math.min(360,w-_*2)}px`;const C=Math.min(Math.max(f.offsetWidth,P),w-_*2),L=Math.max(_,Math.min(v.left,w-C-_));f.style.left=`${Math.round(L)}px`;const I=Math.max(0,k-v.bottom-S-_),M=Math.max(0,v.top-S-_);I<180&&M>I?(f.style.maxHeight=`${Math.min(320,Math.max(80,M))}px`,f.style.top="",f.style.bottom=`${Math.round(k-v.top+S)}px`):(f.style.maxHeight=`${Math.min(320,Math.max(80,I))}px`,f.style.bottom="",f.style.top=`${Math.round(v.bottom+S)}px`)},l=f=>{Array.from(f.querySelectorAll(".ehx-select-option:not(:disabled)")).forEach((v,w)=>{const k=w===o;v.dataset.active=k?"1":"0",k&&v.scrollIntoView({block:"nearest"})})},c=f=>{if(f.select.disabled)return;if(n===f.select){a();return}a();const x=document.createElement("div");x.className="ehx-select-menu",x.setAttribute(Cp,"1"),x.setAttribute("role","listbox");const v=(_,S)=>{const P=document.createElement("button");P.type="button",P.className="ehx-select-option",P.setAttribute("role","option"),P.disabled=_.disabled;const C=S===f.select.selectedIndex;P.dataset.selected=C?"1":"0",P.setAttribute("aria-selected",String(C));const L=f.isDisplayMode?tl(_):null;if(L){const I=document.createElement("span");I.className="ehx-select-preview",I.innerHTML=el[L].svg,P.appendChild(I);const M=document.createElement("span");M.className="ehx-select-opt-main";const D=document.createElement("span");D.textContent=_.textContent?.trim()||_.label||_.value;const W=document.createElement("span");W.className="ehx-select-opt-hint",W.textContent=el[L].hint,M.appendChild(D),M.appendChild(W),P.appendChild(M)}else{const I=document.createElement("span");I.textContent=_.textContent?.trim()||_.label||_.value,P.appendChild(I)}if(C){const I=document.createElement("span");I.className="ehx-select-check",I.innerHTML=xy,P.appendChild(I)}P.addEventListener("click",I=>{if(I.preventDefault(),I.stopPropagation(),_.disabled)return;const M=f.select.selectedIndex!==S;f.select.selectedIndex=S,i(f);const D=f.trigger;a(),D.focus(),M&&f.select.dispatchEvent(new Event("change",{bubbles:!0}))}),x.appendChild(P)};let w=0;for(const _ of Array.from(f.select.children))if(_ instanceof HTMLOptGroupElement){const S=document.createElement("div");S.className="ehx-select-group",S.textContent=_.label,x.appendChild(S);for(const P of Array.from(_.children))P instanceof HTMLOptionElement&&v(P,w++)}else _ instanceof HTMLOptionElement&&v(_,w++);document.body.appendChild(x),t=x,n=f.select,r=f.trigger,f.trigger.setAttribute("aria-expanded","true"),s(x,f.trigger),o=Array.from(x.querySelectorAll(".ehx-select-option:not(:disabled)")).findIndex(_=>_.dataset.selected==="1"),l(x)},u=f=>{if(e.has(f)||f.hasAttribute(Qs)||f.closest("#ehx-root")||f.multiple||f.size>1||!f.parentNode)return;const x=_y(f),v=document.createElement("button");v.type="button",v.className="ehx-select-trigger",v.setAttribute("aria-haspopup","listbox"),v.setAttribute("aria-expanded","false");let w=null;x&&(w=document.createElement("span"),w.className="ehx-select-preview ehx-select-preview--sm",v.appendChild(w));const k=document.createElement("span");k.className="ehx-select-label";const _=document.createElement("span");_.className="ehx-select-chevron",_.innerHTML=my,v.appendChild(k),v.appendChild(_);const S=f.style.display,P={select:f,trigger:v,labelSpan:k,previewSpan:w,prevDisplay:S,isDisplayMode:x};i(P),f.setAttribute(Qs,"1"),f.style.display="none",f.insertAdjacentElement("afterend",v),v.addEventListener("click",C=>{C.preventDefault(),C.stopPropagation(),c(P)}),v.addEventListener("keydown",C=>{if((C.key==="Enter"||C.key===" "||C.key==="ArrowDown"||C.key==="ArrowUp")&&n!==f){C.preventDefault(),c(P);return}if(n!==f||!t)return;const L=Array.from(t.querySelectorAll(".ehx-select-option:not(:disabled)"));C.key==="Escape"?(C.preventDefault(),a(),v.focus()):C.key==="ArrowDown"?(C.preventDefault(),o=(o+1)%L.length,l(t)):C.key==="ArrowUp"?(C.preventDefault(),o=o<=0?L.length-1:o-1,l(t)):C.key==="Enter"&&o>=0&&(C.preventDefault(),L[o]?.click())}),f.addEventListener("change",()=>i(P)),e.set(f,P)},d=(f=document)=>{const x=f.querySelectorAll("select");for(const v of Array.from(x))u(v)},h=f=>{if(!t)return;const x=f.target;x&&(t.contains(x)||r?.contains(x)||a())},g=f=>{t&&(f.type==="scroll"&&f.target instanceof Node&&t.contains(f.target)||a())},b=new MutationObserver(f=>{for(const x of f)for(const v of Array.from(x.addedNodes))v instanceof Element&&(v.closest("#ehx-root")||v.hasAttribute(Cp)||(v instanceof HTMLSelectElement?u(v):v.querySelector?.("select")&&d(v)))});return d(),document.addEventListener("mousedown",h,!0),window.addEventListener("resize",g,{passive:!0}),window.addEventListener("scroll",g,{passive:!0,capture:!0}),document.body&&b.observe(document.body,{childList:!0,subtree:!0}),()=>{b.disconnect(),a(),document.removeEventListener("mousedown",h,!0),window.removeEventListener("resize",g),window.removeEventListener("scroll",g,!0);for(const f of e.values())f.trigger.remove(),f.select.style.display=f.prevDisplay,f.select.removeAttribute(Qs);e.clear()}}const Oa="data-ehx-tag-copy",vy=".gt, .gtl, .gtw, .ehx-hero-tag",Tp=".gt, .gtl, .gtw";function nl(e){const t=e.getAttribute("title")?.trim()??"";if(t){const s=t.indexOf(":");if(s>0){const l=t.slice(0,s).trim().toLowerCase(),c=t.slice(s+1).trim();if(c)return{ns:l,name:c,raw:`${l}:${c}`}}return{ns:"",name:t,raw:t}}const n=e.getAttribute("id")?.trim()??"";if(n.startsWith("td_")||n.startsWith("ta_")){const s=n.slice(3).replace(/_/g," "),l=s.indexOf(":");if(l>0){const c=s.slice(0,l).trim().toLowerCase(),u=s.slice(l+1).trim();if(u)return{ns:c,name:u,raw:`${c}:${u}`}}if(s)return{ns:"",name:s,raw:s}}const o=(e.getAttribute("href")??"").match(/\/tag\/([^?#]+)/i);if(o?.[1]){let s=o[1];try{s=decodeURIComponent(s.replace(/\+/g," "))}catch{s=s.replace(/\+/g," ")}const l=s.indexOf(":");if(l>0){const c=s.slice(0,l).trim().toLowerCase(),u=s.slice(l+1).trim();if(u)return{ns:c,name:u,raw:`${c}:${u}`}}if(s.trim())return{ns:"",name:s.trim(),raw:s.trim()}}const a=e.getAttribute("data-ehx-ns")?.trim().toLowerCase()??"",i=(e.textContent??"").replace(/[✓]/g,"").trim();return i?{ns:a,name:i,raw:a?`${a}:${i}`:i}:null}function rl(e){const t=e.name.trim(),n=e.ns.trim(),o=/\s/.test(t)?`"${t}$"`:`${t}$`;return n?`${n}:${o}`:o}function yy(e,t){const n=e.ns?`${e.ns}:${e.name}`:e.name,r=encodeURIComponent(n).replace(/%20/g,"+").replace(/%3A/gi,":");return`${t.replace(/\/+$/,"")}/tag/${r}`}function Lp(e,t){const n=()=>{if(ke({title:`${p("tag.copied")}: ${e}`,variant:"success",duration:1600}),t){const r=t.textContent;t.textContent="✓",t.classList.add("ehx-tag-copy-btn--ok"),setTimeout(()=>{t.isConnected&&(t.textContent=r,t.classList.remove("ehx-tag-copy-btn--ok"))},900)}};if(Nt(e)){n();return}navigator.clipboard?.writeText&&navigator.clipboard.writeText(e).then(n,()=>{})}function wy(e){const t=e==="galleryList"||e==="favorites",n=e==="galleryDetail";if(!t&&!n)return{apply:()=>{},cleanup:()=>{}};const r=[],o=()=>{const s=t?Tp:".ehx-hero-tag",l=Array.from(document.querySelectorAll(s));for(const c of l){if(c.querySelector(`[${Oa}="1"]`)||c.parentElement?.querySelector(`[${Oa}="1"]`)&&n)continue;const u=nl(c);if(!u)continue;const d=rl(u),h=document.createElement("button");h.type="button",h.className="ehx-tag-copy-btn",h.setAttribute(Oa,"1"),h.title=`${p("tag.copy")}: ${d}`,h.setAttribute("aria-label",`${p("tag.copy")}: ${d}`),h.textContent="⧉",h.addEventListener("click",g=>{g.preventDefault(),g.stopPropagation(),g.stopImmediatePropagation(),Lp(d,h)}),c.appendChild(h),r.push(h)}},a=s=>{if(!t||s.button!==0||s.altKey||s.shiftKey)return;const l=s.target;if(!l||l.closest(`[${Oa}="1"]`))return;const c=l.closest(Tp);if(!c)return;const u=nl(c);if(!u)return;const d=yy(u,location.origin);if(s.preventDefault(),s.stopImmediatePropagation(),s.ctrlKey||s.metaKey){window.open(d,"_blank","noopener,noreferrer");return}if(Sr(d)){lo(d,{pushState:!0});return}location.href=d},i=s=>{const c=s.target?.closest(vy);if(!c)return;const u=nl(c);u&&(s.preventDefault(),s.stopPropagation(),Lp(rl(u)))};return t&&document.addEventListener("click",a,!0),document.addEventListener("contextmenu",i,!0),o(),{apply:o,cleanup:()=>{t&&document.removeEventListener("click",a,!0),document.removeEventListener("contextmenu",i,!0);for(const s of r)s.remove();r.length=0}}}const ky=/(?:^|[^a-f0-9])([a-f0-9]{40})(?:[^a-f0-9]|$)/i,$p=/https?:\/\/[^\s<>"'`]+/gi;function Ba(e){if(!e)return null;const n=e.match(ky)?.[1];return n?`magnet:?xt=urn:btih:${n.toLowerCase()}`:null}function Ap(e,t){if(!Number.isFinite(e)||!Number.isFinite(t)||t<=0||e<0)return null;const n=Math.round(e/t*1e3)/1e3;let r;return n>=10?r="masterwork":n>=5?r="excellent":n>=2.5?r="good":n>=1?r="average":r="low",{ratio:n,tier:r}}function Mp(e){return e?e.split(",").map(t=>t.trim().toLowerCase()).filter(Boolean):[]}function Py(e,t,n,r){const o=Mp(n);if(o.length>0){const i=e.trim().toLowerCase();if(i&&o.includes(i))return!0}const a=Mp(r);if(a.length>0){const i=t.toLowerCase();if(a.some(s=>i.includes(s)))return!0}return!1}function Sy(e){let t=e,n="";for(;t.length>0;){const r=t[t.length-1];if(r==="."||r===","||r===";"||r===":"||r==="!"||r==="?"){n=r+n,t=t.slice(0,-1);continue}if(r===")"){const o=(t.match(/\(/g)??[]).length;if((t.match(/\)/g)??[]).length>o){n=r+n,t=t.slice(0,-1);continue}}break}return{clean:t,trailing:n}}function Cy(e){if(!e)return[];const t=[];let n=0;$p.lastIndex=0;let r;for(;(r=$p.exec(e))!==null;){const o=r[0],a=r.index;a>n&&t.push({type:"text",value:e.slice(n,a)});const{clean:i,trailing:s}=Sy(o);i.length>0&&/^https?:\/\/.+/.test(i)?(t.push({type:"url",value:i}),s&&t.push({type:"text",value:s})):t.push({type:"text",value:o}),n=a+o.length}return n<e.length&&t.push({type:"text",value:e.slice(n)}),t}const Ey=["/home.php","/stats.php","/hentaiathome.php","/bitcoin.php","/hathperks.php","/exchange.php","/logs.php","/bounty.php","/toplist.php","/news.php"];function Ty(e,t){const n=t==="exhentai"?"exhentai.org":"e-hentai.org";try{const r=new URL(e);return t==="exhentai"&&Ey.some(o=>r.pathname.toLowerCase().startsWith(o))?`https://${n}/`:(r.protocol="https:",r.host=n,r.toString())}catch{return`https://${n}/`}}const Po="gallery.enhancer",Np="settings",Ip={quickFavorite:!0,betterPopups:!0,copyMagnet:!0,quickSingleTorrent:!1,torrentTableActions:!0,japaneseTabTitle:!0,thumbHoverPreview:!1,hoverPreviewDelayMs:600,commentUrlLinks:!0,commentHideUsers:"",commentHideKeywords:"",alternativeRating:!0,jumpButtons:!0,openInNewTab:!1,improvedNavBar:!0,collectDawnReward:!0,keyboardNav:!0,mpvEnhancer:!0,galleryTagSearch:!0};function zp(e){return typeof e!="number"||!Number.isFinite(e)?Ip.hoverPreviewDelayMs:Math.max(0,Math.min(5e3,Math.round(e)))}function Ke(e,t){return typeof e=="boolean"?e:t}function Ha(e,t){return typeof e=="string"?e:t}function Fa(){const e=It(Po,Np,{}),t=Ip;return{quickFavorite:Ke(e?.quickFavorite,t.quickFavorite),betterPopups:Ke(e?.betterPopups,t.betterPopups),copyMagnet:Ke(e?.copyMagnet,t.copyMagnet),quickSingleTorrent:Ke(e?.quickSingleTorrent,t.quickSingleTorrent),torrentTableActions:Ke(e?.torrentTableActions,t.torrentTableActions),japaneseTabTitle:Ke(e?.japaneseTabTitle,t.japaneseTabTitle),thumbHoverPreview:Ke(e?.thumbHoverPreview,t.thumbHoverPreview),hoverPreviewDelayMs:zp(e?.hoverPreviewDelayMs),commentUrlLinks:Ke(e?.commentUrlLinks,t.commentUrlLinks),commentHideUsers:Ha(e?.commentHideUsers,t.commentHideUsers),commentHideKeywords:Ha(e?.commentHideKeywords,t.commentHideKeywords),alternativeRating:Ke(e?.alternativeRating,t.alternativeRating),jumpButtons:Ke(e?.jumpButtons,t.jumpButtons),openInNewTab:Ke(e?.openInNewTab,t.openInNewTab),improvedNavBar:Ke(e?.improvedNavBar,t.improvedNavBar),collectDawnReward:Ke(e?.collectDawnReward,t.collectDawnReward),keyboardNav:Ke(e?.keyboardNav,t.keyboardNav),mpvEnhancer:Ke(e?.mpvEnhancer,t.mpvEnhancer),galleryTagSearch:Ke(e?.galleryTagSearch,t.galleryTagSearch)}}function So(e){const t=Fa(),n={quickFavorite:Ke(e.quickFavorite,t.quickFavorite),betterPopups:Ke(e.betterPopups,t.betterPopups),copyMagnet:Ke(e.copyMagnet,t.copyMagnet),quickSingleTorrent:Ke(e.quickSingleTorrent,t.quickSingleTorrent),torrentTableActions:Ke(e.torrentTableActions,t.torrentTableActions),japaneseTabTitle:Ke(e.japaneseTabTitle,t.japaneseTabTitle),thumbHoverPreview:Ke(e.thumbHoverPreview,t.thumbHoverPreview),hoverPreviewDelayMs:e.hoverPreviewDelayMs!==void 0?zp(e.hoverPreviewDelayMs):t.hoverPreviewDelayMs,commentUrlLinks:Ke(e.commentUrlLinks,t.commentUrlLinks),commentHideUsers:Ha(e.commentHideUsers,t.commentHideUsers),commentHideKeywords:Ha(e.commentHideKeywords,t.commentHideKeywords),alternativeRating:Ke(e.alternativeRating,t.alternativeRating),jumpButtons:Ke(e.jumpButtons,t.jumpButtons),openInNewTab:Ke(e.openInNewTab,t.openInNewTab),improvedNavBar:Ke(e.improvedNavBar,t.improvedNavBar),collectDawnReward:Ke(e.collectDawnReward,t.collectDawnReward),keyboardNav:Ke(e.keyboardNav,t.keyboardNav),mpvEnhancer:Ke(e.mpvEnhancer,t.mpvEnhancer),galleryTagSearch:Ke(e.galleryTagSearch,t.galleryTagSearch)};return Ct(Po,Np,n),n}const Rp="data-ehx-replaced";function Dp(e){if(!e)return Number.NaN;const t=e.replace(/[^\d]/g,"");return t?Number.parseInt(t,10):Number.NaN}function Ly(e){switch(e){case"masterwork":return p("enh.tierMasterwork");case"excellent":return p("enh.tierExcellent");case"good":return p("enh.tierGood");case"average":return p("enh.tierAverage");case"low":return p("enh.tierLow")}}function $y(){const e=document.querySelector("#gd1 > div");return e?(e.style.backgroundImage||e.style.background||"").match(/url\(["']?([^"')]+)["']?\)/)?.[1]??null:null}function Ay(e){const t=e.trim(),n=t.match(/\d+(?:\.\d+)?/);return n?n[0]:t}function My(e){const t=e?.querySelector("#fav > div.i, #fav .i");if(!t||t.style.visibility==="hidden"||t.style.display==="none")return null;const r=(t.style.backgroundPosition||"").match(/-?\d+(?:\.\d+)?px\s+(-?\d+(?:\.\d+)?)px/);if(!r?.[1])return null;const o=Number.parseFloat(r[1]);if(!Number.isFinite(o))return null;const a=Math.round((-o-2)/19);return a<0||a>=_a.length?null:_a[a]??null}function Ny(e,t,n){const r=document.createElement("section");r.className="ehx-hero";const o=document.createElement("div");o.className="ehx-hero-cover";const a=$y(),i=document.getElementById("gn")?.textContent?.trim()??"";if(a){const T=document.createElement("img");T.className="ehx-hero-cover-img",T.src=a,T.alt=i;let B=null;T.addEventListener("click",()=>{B||(B=cd({items:[{src:a,alt:i}],controls:["zoom","rotate","fullscreen"],closeOnBackdrop:!0})),B.open(0,{from:T})}),n.push(()=>{B?.isOpen()&&B.close(),B=null}),o.appendChild(T)}r.appendChild(o);const s=document.createElement("div");s.className="ehx-hero-main";const l=document.createElement("div");l.className="ehx-hero-head";const c=document.createElement("h1");c.className="ehx-hero-title",c.textContent=document.getElementById("gn")?.textContent?.trim()??"",l.appendChild(c);const u=document.getElementById("gj")?.textContent?.trim()??"";if(u){const T=document.createElement("p");T.className="ehx-hero-jp",T.textContent=u,l.appendChild(T)}const d=document.createElement("div");d.className="ehx-hero-head-meta";const h=document.querySelector("#gdc .cs, #gdc .cn, #gdc > div");h&&d.appendChild(h.cloneNode(!0));const g=document.querySelector("#gdn a");if(g){const T=document.createElement("span");T.className="ehx-hero-uploader";const B=document.createElement("span");B.className="ehx-hero-uploader-k",B.textContent="by",T.appendChild(B),T.appendChild(g.cloneNode(!0)),d.appendChild(T)}else{const T=document.getElementById("gdn")?.textContent?.trim()??"";if(T){const B=document.createElement("span");B.className="ehx-hero-uploader";const oe=document.createElement("span");oe.className="ehx-hero-uploader-k",oe.textContent="by";const y=document.createElement("span");y.textContent=T,B.appendChild(oe),B.appendChild(y),d.appendChild(B)}}d.childNodes.length>0&&l.appendChild(d),s.appendChild(l);const b=document.createElement("div");b.className="ehx-hero-actions";const f=document.getElementById("gdf"),x=document.getElementById("favoritelink");if(x){const T=document.createElement("button");T.type="button",T.className="ehx-hero-btn ehx-hero-btn--fav";const B=document.createElement("span");B.className="ehx-hero-fav-dot",B.style.display="none";const oe=document.createElement("span");oe.className="ehx-hero-fav-label",T.appendChild(B),T.appendChild(oe);const y=()=>{oe.textContent=x.textContent?.trim()??"";const z=My(f);z?(B.style.display="inline-block",B.style.backgroundColor=z):B.style.display="none"};y(),T.addEventListener("click",()=>{x.click()});const q=new MutationObserver(y);q.observe(f??x,{childList:!0,characterData:!0,attributes:!0,subtree:!0}),t.push(q),b.appendChild(T)}const v=document.getElementById("rating_label"),w=document.getElementById("rating_count"),k=Array.from(document.querySelectorAll('map[name="rating"] area'));if(v||w){const T=document.createElement("div");T.className="ehx-hero-rating";let B=0;const oe=N=>{const K=N.match(/(\d+(?:\.\d+)?)/),ee=K?.[1]?Number.parseFloat(K[1]):0;return Number.isFinite(ee)?Math.max(0,Math.min(5,ee)):0};let y=null;const q=[],z=N=>{for(let K=0;K<q.length;K+=1){const ee=q[K];if(!ee)continue;const ne=Math.max(0,Math.min(1,N-K));ee.style.setProperty("--ehx-star-pct",`${Math.round(ne*100)}%`)}};if(k.length>=10){y=document.createElement("div"),y.className="ehx-hero-stars",y.setAttribute("role","group"),y.setAttribute("aria-label","Rate gallery");for(let N=0;N<5;N+=1){const K=document.createElement("span");K.className="ehx-hero-star",K.textContent="★";const ee=document.createElement("button");ee.type="button",ee.className="ehx-hero-star-half ehx-hero-star-half--l";const ne=N*2+1;ee.ariaLabel=`${(ne/2).toFixed(1)} stars`,ee.addEventListener("mouseenter",()=>z(ne/2)),ee.addEventListener("click",()=>{k[ne-1]?.click()});const ue=document.createElement("button");ue.type="button",ue.className="ehx-hero-star-half ehx-hero-star-half--r";const Ne=N*2+2;ue.ariaLabel=`${(Ne/2).toFixed(1)} stars`,ue.addEventListener("mouseenter",()=>z(Ne/2)),ue.addEventListener("click",()=>{k[Ne-1]?.click()}),K.appendChild(ee),K.appendChild(ue),y.appendChild(K),q.push(K)}y.addEventListener("mouseleave",()=>z(B)),T.appendChild(y)}const Z=document.createElement("span");Z.className="ehx-hero-rating-val",T.appendChild(Z);const F=document.createElement("span");F.className="ehx-hero-rating-count",T.appendChild(F);const se=()=>{const N=v?.textContent?.trim()??"";if(N){const ee=Ay(N);Z.textContent=ee;const ne=oe(ee);(ne>0||/not yet rated/i.test(N))&&(B=ne,z(B))}const K=w?.textContent?.trim()??"";F.textContent=K?`(${K})`:""};se();const A=new MutationObserver(se);if(v&&A.observe(v,{childList:!0,characterData:!0,subtree:!0}),w&&A.observe(w,{childList:!0,characterData:!0,subtree:!0}),t.push(A),Fa().alternativeRating){const N=Dp(document.getElementById("favcount")?.textContent),K=Dp(w?.textContent),ee=Ap(N,K);if(ee){const ne=ee.ratio.toFixed(ee.ratio>=10?1:2),ue=document.createElement("span");ue.className=`ehx-hero-rating-badge ehx-hero-rating-badge--${ee.tier}`,ue.textContent=`${Ly(ee.tier)} · ${ne}x`,ue.title=`Favs / Ratings = ${N} / ${K} (${ne})`,T.appendChild(ue)}}b.appendChild(T)}const _=document.querySelectorAll("#gd5 p.g2 a, #gd5 p.g3 a");if(_.length>0){const T=document.createElement("div");T.className="ehx-hero-action-links";const B=document.createElement("div");B.className="ehx-hero-mod-links";for(const oe of _){const y=oe.textContent?.trim()??"";if(!y)continue;const q=/archive/i.test(y),z=/torrent/i.test(y),Z=/report/i.test(y),F=/expunge/i.test(y),se=/rename/i.test(y),A=q?"Archive":z?y.replace(/Torrent Download/i,"Torrents").trim():Z?"Report":F?"Expunge":se?"Rename":y,N=document.createElement("button");N.type="button";const K=q||z;q?N.className="ehx-hero-btn ehx-hero-btn--archive":z?N.className=/\(0\)/.test(y)?"ehx-hero-btn ehx-hero-btn--torrent ehx-hero-btn--muted":"ehx-hero-btn ehx-hero-btn--torrent":Z||F?N.className="ehx-hero-btn ehx-hero-btn--ghost ehx-hero-btn--danger":N.className="ehx-hero-btn ehx-hero-btn--ghost",N.textContent=A,N.title=y,N.addEventListener("click",()=>{oe.click()}),K?T.appendChild(N):B.appendChild(N)}T.childNodes.length>0&&b.appendChild(T),B.childNodes.length>0&&b.appendChild(B)}b.childNodes.length>0&&s.appendChild(b);const S=document.querySelectorAll("#gdd tr");if(S.length>0){const T=document.createElement("div");T.className="ehx-hero-meta";for(const B of S){const oe=B.querySelector("td.gdt1"),y=B.querySelector("td.gdt2");if(!oe||!y)continue;const q=(oe.textContent??"").trim().replace(/:+$/,"");if(!q||q.toLowerCase()==="visible")continue;const z=y.querySelector("a"),Z=(y.textContent??"").trim();if(!z&&!Z)continue;const F=document.createElement("span");F.className="ehx-hero-chip";const se=document.createElement("span");se.className="ehx-hero-chip-k",se.textContent=q;const A=document.createElement("span");A.className="ehx-hero-chip-v",z?A.appendChild(z.cloneNode(!0)):A.textContent=Z,F.appendChild(se),F.appendChild(A),T.appendChild(F)}T.childNodes.length>0&&s.appendChild(T)}for(const T of["gd6","gd7"]){const B=document.getElementById(T),oe=B?.textContent?.trim()??"";if(!B||!oe)continue;const y=document.createElement("div");y.className="ehx-hero-notice";for(const q of Array.from(B.childNodes))y.appendChild(q.cloneNode(!0));s.appendChild(y)}const P=document.getElementById("taglist"),C=document.createElement("div");C.className="ehx-hero-tags";let L=null,I=null;const M=()=>{L?.remove(),L=null,I&&I.style.color!==""&&I.click(),I=null},D=T=>{if(!L)return;const B=T.target;B&&(L.contains(B)||B instanceof Element&&B.closest(".ehx-hero-tag"))||M()},W=T=>{T.key==="Escape"&&L&&M()};document.addEventListener("click",D),document.addEventListener("keydown",W),n.push(()=>{M(),document.removeEventListener("click",D),document.removeEventListener("keydown",W)});const Y=(T,B)=>{if(I===B&&L){M();return}M(),I=B,B.style.color===""&&B.click();const oe=document.createElement("div");oe.className="ehx-tag-popover";const y=document.createElement("a");y.className="ehx-tag-pop-btn",y.href=B.href,y.textContent="Search",y.addEventListener("click",()=>{M()}),oe.appendChild(y);const q=(A,N,K)=>{const ee=document.createElement("button");ee.type="button",ee.className=K?`ehx-tag-pop-btn ${K}`:"ehx-tag-pop-btn",ee.textContent=N,ee.addEventListener("click",()=>{B.style.color===""&&B.click();const ne=document.querySelector(`#tagmenu_act ${A}`);ne&&ne.click(),M()}),oe.appendChild(ee)};q('a[onclick*="tag_vote_up"]',"+1","ehx-tag-pop-btn--up"),q('a[onclick*="tag_vote_down"]',"-1","ehx-tag-pop-btn--dn"),q('a[onclick*="tag_define"]',"Define");const z=document.createElement("button");z.type="button",z.className="ehx-tag-pop-btn",z.textContent=p("tag.copy"),z.addEventListener("click",()=>{const A=T.getAttribute("data-ehx-ns")??"",N=(T.textContent??"").replace(/[⧉✓]/g,"").trim(),K=rl({ns:A,name:N});(Nt(K)||navigator.clipboard?.writeText)&&(Nt(K)||navigator.clipboard.writeText(K).catch(()=>{}),ke({title:`${p("tag.copied")}: ${K}`,variant:"success",duration:1500})),M()}),oe.appendChild(z);const Z=document.createElement("button");Z.type="button",Z.className="ehx-tag-pop-btn",Z.textContent="×",Z.ariaLabel="Close",Z.addEventListener("click",M),oe.appendChild(Z),T.parentElement?.appendChild(oe);const F=Math.max(0,T.offsetLeft),se=T.offsetTop+T.offsetHeight+4;oe.style.left=`${F}px`,oe.style.top=`${se}px`,L=oe},de=()=>{M(),C.textContent="";const T=document.querySelectorAll("#taglist tr");for(const B of T){const y=(B.querySelector("td.tc")?.textContent??"").trim().replace(/:+$/,""),q=B.querySelectorAll("td:not(.tc) a");if(q.length===0)continue;const z=document.createElement("div");z.className="ehx-hero-tagrow";const Z=document.createElement("span");Z.className="ehx-hero-tagns",Z.textContent=y,z.appendChild(Z);const F=document.createElement("div");F.className="ehx-hero-taglist";for(const se of q){const A=document.createElement("a");A.className="ehx-hero-tag",se.classList.contains("tup")&&A.classList.add("tup"),se.classList.contains("tdn")&&A.classList.add("tdn"),A.href=se.href,y&&A.setAttribute("data-ehx-ns",y),A.textContent=se.textContent?.trim()??"",(se.hasAttribute("onclick")||se.onclick)&&A.addEventListener("click",N=>{N.altKey||N.ctrlKey||N.metaKey||N.shiftKey||N.button!==0||(N.preventDefault(),N.stopPropagation(),Y(A,se))}),F.appendChild(A)}z.appendChild(F),C.appendChild(z)}C.style.display=C.childNodes.length>0?"":"none"};if(de(),s.appendChild(C),P){const T=new MutationObserver(de);T.observe(P,{childList:!0,subtree:!0}),t.push(T)}const X=document.getElementById("newtagfield");let Q=null;if(X){Q=document.createElement("form"),Q.className="ehx-hero-tagform";const T=document.createElement("input");T.type="text",T.className="ehx-hero-taginput",T.placeholder=X.placeholder||"";const B=document.createElement("button");B.type="submit",B.className="ehx-hero-btn",B.textContent="Tag",Q.addEventListener("submit",oe=>{oe.preventDefault(),X.value=T.value,T.value="";const y=document.getElementById("newtagbutton");y?y.click():X.form&&X.form.submit()}),Q.appendChild(T),Q.appendChild(B)}r.appendChild(s),Q&&r.appendChild(Q),e.parentNode?.insertBefore(r,e);const re=()=>{const T=e.querySelector("#tagpopup");T&&T.parentElement!==r&&r.appendChild(T)};re();const G=new MutationObserver(re);return G.observe(e,{childList:!0,subtree:!0}),t.push(G),r}function Iy(e,t){const n=document.createElement("div");n.className="ehx-gtoolbar";const r=e.querySelector("p.gpc")?.textContent?.trim()??"",o=document.createElement("span");o.className="ehx-gtoolbar-count",o.textContent=r,n.appendChild(o);const a=document.createElement("div");a.className="ehx-gtb-pages";const i=e.querySelectorAll("table.ptt td");for(const l of i){const c=l.querySelector("a"),u=l.textContent?.trim()??"";if(u)if(l.classList.contains("ptds")){const d=document.createElement("span");d.className="ehx-gtb-page ehx-gtb-page--active",d.textContent=u,a.appendChild(d)}else if(!c&&!l.classList.contains("ptdd")&&(l.hasAttribute("onclick")||typeof l.onclick=="function")){const d=document.createElement("button");d.type="button",d.className="ehx-gtb-page",d.textContent=u,d.addEventListener("click",()=>{l.click()}),a.appendChild(d)}else if(l.classList.contains("ptdd")||!c){const d=document.createElement("span");d.className="ehx-gtb-page ehx-gtb-page--disabled",d.textContent=u,a.appendChild(d)}else{const d=document.createElement("a");d.className="ehx-gtb-page",d.href=c.href,d.textContent=u,d.addEventListener("click",h=>{if(!(h.altKey||h.ctrlKey||h.metaKey||h.shiftKey||h.button!==0)){if(h.preventDefault(),Sr(c.href)){lo(c.href,{pushState:!0});return}c.click()}}),a.appendChild(d)}}n.appendChild(a);const s=document.createElement("div");if(s.className="ehx-gtoolbar-controls",t){const l=document.getElementById("gdt"),c=l?.classList.contains("gt200")?"200x":l?.classList.contains("gt100")?"100x":null,u=t.querySelectorAll(":scope > div");for(const d of u){const h=d.querySelectorAll(".tha, .ths, .thd");if(h.length===0)continue;const g=document.createElement("div");g.className="ehx-seg-track";const b=d.querySelector(".ths")!==null;for(const f of h){const x=f.textContent?.trim()??"",v=document.createElement("button");v.type="button",v.className="ehx-seg-btn",f.classList.contains("ths")||!b&&c&&x.toLowerCase()===c?v.classList.add("ehx-seg-btn--active"):f.classList.contains("thd")?(v.classList.add("ehx-seg-btn--disabled"),v.disabled=!0):v.addEventListener("click",()=>{f.click()}),v.textContent=x,g.appendChild(v)}s.appendChild(g)}}return n.appendChild(s),e.parentNode?.insertBefore(n,e),n}function Op(){if(document.querySelector(".ehx-hero"))return()=>{};const e=document.querySelector("div.gm:not(#cdiv)");if(!e)return()=>{};const t=[],n=[],r=[],o=l=>{t.push({node:l,prevDisplay:l.style.display}),l.setAttribute(Rp,"1"),l.style.display="none"};o(e);const a=Ny(e,n,r);let i=null;const s=document.querySelector("div.gtb");if(s){o(s);const l=document.getElementById("gdo");l&&o(l),i=Iy(s,l)}return()=>{for(const l of r)l();r.length=0;for(const l of n)l.disconnect();n.length=0,a.remove(),i?.remove();for(const l of t)l.node.removeAttribute(Rp),l.node.style.display=l.prevDisplay;t.length=0}}const ol=["zinc","slate","dark","midnight","dim","nord","dusk","forest","rose","coffee","sepia","paper"],Bp=["theme","zinc","blue","violet","rose","amber","emerald","cyan"],Hp=["sharp","small","default","round"],Fp="ehx",Up={id:"zinc",label:"Zinc",bg:"#09090b",surface:"#18181b",text:"#fafafa",accent:"#fafafa",mono:!0,secondary:"#27272a",border:"#27272a",muted:"#a1a1aa"},zy={id:"slate",label:"Slate",bg:"#0f172a",surface:"#1e293b",text:"#f1f5f9",accent:"#38bdf8"},Ry=new Map(wg.map(e=>[e.id,e]));function Dy(){const e={zinc:Up,slate:zy};for(const t of ol){if(t==="zinc"||t==="slate")continue;const n=Ry.get(t);n&&(e[t]={id:t,label:n.label,bg:n.bg,surface:n.surface,text:n.text,accent:n.accent})}return e}const qp=Dy(),jp={blue:Ti.blue,violet:Ti.violet,rose:"#f43f5e",amber:"#f59e0b",emerald:"#10b981",cyan:Ti.cyan},Wp={sharp:"2px",small:"5px",default:"8px",round:"12px"},al=(e,t,n)=>n>=100?e:n<=0?t:`color-mix(in srgb, ${e} ${n}%, ${t})`;function Kp(e){return qp[e]??Up}function Oy(e,t){return t==="theme"?e.mono?null:e.accent:t==="zinc"?null:jp[t]??(e.mono?null:e.accent)}function By(e){const t=Kp(e.preset),n=_c(t),r=t.secondary??Ko(t.surface,t.text,n?.1:.11),o=t.border??Ko(t.surface,t.text,n?.16:.13),a=t.muted??Ko(t.text,t.bg,.38),i=Oy(t,e.accent),s=i??t.text,l=i?yg(i):t.surface,c=Wp[e.radius]??Wp.default,u=Qf(n?"dark":"light",Fp),d=tg(l,a,Fp);return{...u,"--ehx-background":t.bg,"--ehx-foreground":t.text,"--ehx-card":t.surface,"--ehx-card-foreground":t.text,"--ehx-popover":t.surface,"--ehx-popover-foreground":t.text,"--ehx-primary":s,"--ehx-primary-foreground":l,"--ehx-secondary":r,"--ehx-secondary-foreground":t.text,"--ehx-muted":r,"--ehx-muted-foreground":a,"--ehx-accent":i?al(s,r,14):Ko(r,t.text,n?.14:.1),"--ehx-accent-foreground":t.text,"--ehx-border":o,"--ehx-input":o,"--ehx-ring":i?s:al(a,t.text,60),"--ehx-link":i?al(s,t.text,n?75:55):n?"#7cb4ff":"#0a66c2","--ehx-radius":c,"--ehx-font":eg,...d}}const il=':where(:not([data-theme="light"], .ehx-theme-light))';function Hy(e,t){const n=Kp(e.preset),r=By(e),o=_c(n)?"dark":"light",i=`${Object.entries(r).map(([s,l])=>`  ${s}: ${l};`).join(`
`)}
  color-scheme: ${o};`;return[`${t} {
${i}
}`,`${t} #ehx-root${il},
${t} .ehx-scope${il},
${t} .ehx-tokens${il} {
${i}
}`].join(`

`)}const Fy=new Set(["media","supports","container","layer","document","-moz-document","starting-style"]);function Ua(e,t){const n=e[t];let r=t+1;for(;r<e.length&&e[r]!==n;){if(e[r]==="\\")r++;else if(e[r]===`
`)break;r++}return r+1}function Uy(e){let t="",n=0;for(;n<e.length;){const r=e[n];if(r==='"'||r==="'"){const o=Ua(e,n);t+=e.slice(n,o),n=o}else if(r==="/"&&e[n+1]==="*"){const o=e.indexOf("*/",n+2);n=o<0?e.length:o+2}else t+=r??"",n++}return t}function qy(e,t){let n=0;for(let r=t;r<e.length;r++){const o=e[r];if(o==='"'||o==="'")r=Ua(e,r)-1;else if(o==="("||o==="[")n++;else if(o===")"||o==="]")n=Math.max(0,n-1);else if(n===0&&(o==="{"||o===";"||o==="}"))return r}return e.length}function jy(e,t){let n=0;for(let r=t;r<e.length;r++){const o=e[r];if(o==='"'||o==="'")r=Ua(e,r)-1;else if(o==="{")n++;else if(o==="}"&&--n===0)return r+1}return e.length}function Wy(e){const t=[];let n=0,r="";for(let o=0;o<e.length;o++){const a=e[o];if(a==='"'||a==="'"){const i=Ua(e,o);r+=e.slice(o,i),o=i-1;continue}a==="("||a==="["?n++:(a===")"||a==="]")&&(n=Math.max(0,n-1)),a===","&&n===0?(t.push(r),r=""):r+=a??""}return t.push(r),t.map(o=>o.trim()).filter(Boolean)}const Vp=/^(?::root|html)(?![\w-])/i;function Ky(e,t){return Wy(e).map(n=>Vp.test(n)?n.replace(Vp,t):`${t} ${n}`).join(`,
`)}function Gp(e,t,n){let r="",o=0;for(;o<e.length;){for(;o<e.length;){const c=e[o];if(c===void 0||!/\s|;/.test(c))break;o++}if(o>=e.length)break;if(e[o]==="}"){o++;continue}const a=qy(e,o),i=e.slice(o,a).trim();if(a>=e.length||e[a]!=="{"){i.startsWith("@")&&n.push(`${i};`),o=a+1;continue}const s=jy(e,a),l=e.slice(a+1,Math.max(a+1,s-1));if(o=s,i.startsWith("@")){const c=(i.match(/^@([\w-]+)/)?.[1]??"").toLowerCase();r+=Fy.has(c)?`${i} {
${Gp(l,t,n)}}
`:`${i} {${l}}
`}else i&&(r+=`${Ky(i,t)} {${l}}
`)}return r}function Vy(e,t){const n=[],r=Gp(Uy(e),t,n);return{hoisted:n,body:r}}function Gy(e,t){const{hoisted:n,body:r}=Vy(e,t);return(n.length?`${n.join(`
`)}
`:"")+r}const ar="ui.shadcn",Co="data-ehx-ui",qa="shadcn",Yp=`html[${Co}~="${qa}"]`,ja="ehx-shadcn-base",Wa="ehx-shadcn-palette",Eo={preset:"zinc",accent:"theme",radius:"default"};function sl(e,t){return typeof t=="string"&&e.includes(t)}function Xp(e){return{preset:sl(ol,e.preset)?e.preset:Eo.preset,accent:sl(Bp,e.accent)?e.accent:Eo.accent,radius:sl(Hp,e.radius)?e.radius:Eo.radius}}function Jp(){const e=Uo(ar,Eo);return Xp(e)}function ll(e){const t=Xp(pi(ar,Eo,e));return(Yy()||document.getElementById(Wa))&&eh(),t}function Yy(){const e=document.documentElement;return e?(e.getAttribute(Co)??"").split(/\s+/).filter(Boolean).includes(qa):!1}function Zp(e){const t=document.documentElement;if(!t)return;const n=new Set((t.getAttribute(Co)??"").split(/\s+/).filter(Boolean));e?n.add(qa):n.delete(qa),n.size>0?t.setAttribute(Co,[...n].join(" ")):t.removeAttribute(Co)}function Qp(){return document.head??document.documentElement}let cl=null;function Xy(){return cl===null&&(cl=Gy(w_(),Yp)),cl}function Jy(){const e=Qp();if(!e)return null;let t=document.getElementById(ja);return t?document.head&&t.parentElement!==document.head&&document.head.appendChild(t):(t=document.createElement("style"),t.id=ja,t.textContent=Xy(),e.appendChild(t)),t}function eh(){const e=Qp();if(!e)return;const t=Jp(),n=`${t.preset}|${t.accent}|${t.radius}`;let r=document.getElementById(Wa);r||(r=document.createElement("style"),r.id=Wa),r.dataset.key!==n&&(r.dataset.key=n,r.textContent=Hy(t,Yp));const o=document.getElementById(ja);o&&o.parentNode?o.nextElementSibling!==r&&o.after(r):(!r.isConnected||document.head&&r.parentElement!==document.head)&&e.appendChild(r)}function Ka(){Zp(!0),Jy(),eh()}function th(){Zp(!1),document.getElementById(ja)?.remove(),document.getElementById(Wa)?.remove()}const Zy={id:ar,name:()=>p("mod.ui.shadcn.name"),description:()=>p("mod.ui.shadcn.desc"),sites:["exhentai","ehentai"],pages:"any",defaultEnabled:!0,persistent:!0,early(){Ka(),S_()},mount(e){Ka();let t=Sp(e.page),n=Ep(),r=e.page==="galleryDetail"?Op():()=>{};const o=i=>{const s=i.detail?.page??e.page;r(),n(),t(),Ka(),t=Sp(s),n=Ep(),r=s==="galleryDetail"?Op():()=>{}};window.addEventListener("ehx:soft-nav",o);const a=i=>{i.persisted&&(Ka(),xa())};window.addEventListener("pageshow",a),e.onCleanup(()=>{window.removeEventListener("pageshow",a),window.removeEventListener("ehx:soft-nav",o),r(),n(),t(),th()})},unmount(){xa(),th()}},nh="auth",dl=["ipb_member_id","ipb_pass_hash","igneous","nw","datatags"],rh={ipb_member_id:"",ipb_pass_hash:"",igneous:"",nw:"1",datatags:"1",autoReload:!0,autoSyncEH:!0,syncFromExHentai:!0,autoOpenOnFail:!0,lastUpdatedAt:null},Qy=new Set(["","mystery","deleted","null","undefined"]),e1=/^\d{1,20}$/,t1=/^[a-f0-9]{16,128}$/i;function Fn(){return Uo(nh,rh)}function Rr(e){return pi(nh,rh,{...e,lastUpdatedAt:Date.now()})}function Ht(e){return typeof e!="string"?!1:!Qy.has(e.trim().toLowerCase())}function Ft(e){return typeof e=="string"&&e1.test(e.trim())}function Ut(e){return typeof e=="string"&&t1.test(e.trim())}function n1(e){return e==="ipb_member_id"||e==="ipb_pass_hash"||e==="igneous"}function oh(e=document.cookie){const t={};if(!e)return t;for(const n of e.split(";")){const r=n.indexOf("=");if(r===-1)continue;const o=n.slice(0,r).trim(),a=n.slice(r+1).trim();if(o)try{t[o]=decodeURIComponent(a)}catch{t[o]=a}}return t}function ah(e){const t={};if(!e)return t;for(const n of e.split(/\r?\n/)){const r=n.match(/^set-cookie:\s*([^=;\s]+)=([^;]*)/i);if(!r)continue;const o=r[1]?.trim()??"",a=r[2]?.trim()??"";!o||!a||a.toLowerCase()==="deleted"&&t[o]||(t[o]=a)}return t}async function r1(e=`${location.origin}/`){const t=await di({url:e}),n={};if(t)for(const r of t)r?.name&&(n[r.name]=r.value);return{...oh(),...n}}async function Dr(e,t,n){const r=n===".exhentai.org"?"https://exhentai.org/":"https://e-hentai.org/",o=Math.floor(Date.now()/1e3)+3600*24*365;if(await Lf({url:r,domain:n,name:e,value:t,path:"/",secure:!0,sameSite:"lax",expirationDate:o}))return!0;const i=location.hostname,s=n.slice(1);if(i===s||i.endsWith(`.${s}`)){const l=new Date(o*1e3).toUTCString(),c=encodeURIComponent(t);return document.cookie=`${e}=${c}; domain=${n}; path=/; expires=${l}; Secure; SameSite=Lax`,oh()[e]===t}return!1}async function Or(e){const t=[],n=[["ipb_member_id",Ft(e.ipb_member_id)?e.ipb_member_id:""],["ipb_pass_hash",Ut(e.ipb_pass_hash)?e.ipb_pass_hash:""],["igneous",Ht(e.igneous)?e.igneous:""],["nw",e.nw],["datatags",e.datatags]];for(const[o,a]of n)a&&(t.push(Dr(o,a,".exhentai.org").then(i=>({key:o,ok:i}))),(o==="ipb_member_id"||o==="ipb_pass_hash")&&t.push(Dr(o,a,".e-hentai.org").then(i=>({key:`eh:${o}`,ok:i}))));return(await Promise.all(t)).filter(o=>o.ok).map(o=>o.key)}function o1(e){const t=e.trim();if(!t)return{};const n={},r=new Set(dl);if(t.startsWith("[")||t.startsWith("{"))try{const s=JSON.parse(t),l=Array.isArray(s)?s:s&&typeof s=="object"&&"cookies"in s&&Array.isArray(s.cookies)?s.cookies:null;if(l){for(const c of l)c&&typeof c=="object"&&"name"in c&&"value"in c&&typeof c.name=="string"&&typeof c.value=="string"&&r.has(c.name)&&c.value.trim()&&(n[c.name]=c.value.trim());if(Object.keys(n).length>0)return n}else if(s&&typeof s=="object"){const c=s;for(const u of dl){const d=c[u];typeof d=="string"&&d.trim()&&(n[u]=d.trim())}if(Object.keys(n).length>0)return n}}catch{}for(const s of t.split(/\r?\n/)){let l=s.trim();if(!l)continue;if(l.startsWith("#HttpOnly_"))l=l.slice(10);else if(l.startsWith("#"))continue;const c=l.split("	");if(c.length>=7){const u=c[5]?.trim()??"",d=c[6]?.trim()??"";r.has(u)&&d&&(n[u]=d)}}if(Object.keys(n).length>0)return n;const o=t.replace(/^\s*cookie\s*:\s*/i,""),a=/(?:^|[\s;,:"'])(ipb_member_id|ipb_pass_hash|igneous|nw|datatags)\s*[:=]\s*["']?([^\s;,"'}]+)["']?/gi;let i;for(;(i=a.exec(o))!==null;){const s=i[1]?.toLowerCase(),l=i[2]?.trim()??"";s&&r.has(s)&&l&&(n[s]=l)}return n}function ih(e=Fn()){const t=Math.floor(Date.now()/1e3)+31536e3,n=[];for(const r of dl){const o=e[r];o&&(r==="igneous"&&!Ht(o)||n.push({domain:".exhentai.org",expirationDate:t,hostOnly:!1,httpOnly:!1,name:r,path:"/",sameSite:"lax",secure:!0,session:!1,value:o}))}return JSON.stringify(n,null,2)}const ul="mod.auth.returnUrl";function pl(e){if(!e||!Xl(e)){St(ul,"");return}St(ul,e)}function a1(){const e=Mt(ul,"");return e&&Xl(e)?e:""}async function sh(e,t){try{const n=await Kt({method:"GET",url:"https://exhentai.org/uconfig.php",headers:{Cookie:`ipb_member_id=${e}; ipb_pass_hash=${t}; nw=1`}}),o=ah(n.responseHeaders).igneous;if(Ht(o))return o??null;const i=(await di({url:"https://exhentai.org/",name:"igneous"}))?.find(s=>s.name==="igneous")?.value;return Ht(i)?i??null:null}catch{return null}}async function i1(e,t){const n=e.trim();if(!n||!t)return{ok:!1,needsBrowserLogin:!1,messageKey:"auth.msg.enterCreds"};try{const r=new URLSearchParams({CookieDate:"1",b:"d",bt:"1-1",UserName:n,PassWord:t,ipb_login_submit:"Login!"}),o=await Kt({method:"POST",url:"https://forums.e-hentai.org/index.php?act=Login&CODE=01",headers:{"Content-Type":"application/x-www-form-urlencoded",Origin:"https://forums.e-hentai.org",Referer:"https://forums.e-hentai.org/index.php?act=Login"},data:r.toString()});if(o.status===403||o.status===503||o.responseText.includes("cf-turnstile")||o.responseText.includes("Just a moment..."))return{ok:!1,needsBrowserLogin:!0,messageKey:"auth.msg.verifyOnForum"};const a=ah(o.responseHeaders);let i=a.ipb_member_id??"",s=a.ipb_pass_hash??"";if(!Ft(i)||!Ut(s)){const d=await di({url:"https://forums.e-hentai.org/"});if(d){const h=d.find(b=>b.name==="ipb_member_id")?.value??"",g=d.find(b=>b.name==="ipb_pass_hash")?.value??"";Ft(h)&&(i=h),Ut(g)&&(s=g)}}if(!Ft(i)||!Ut(s)){const d=o.responseText.includes("errorwrap")||o.responseText.includes("Sorry, we could not find");return{ok:!1,needsBrowserLogin:!d,messageKey:d?"auth.msg.badCreds":"auth.msg.verifyOnForum"}}const l=await sh(i,s),c={ipb_member_id:i,ipb_pass_hash:s,nw:"1",datatags:"1"};l&&(c.igneous=l);const u=Rr(c);return await Or(u),{ok:!0,state:u,igneousFound:!!(l||Ht(u.igneous))}}catch{return{ok:!1,needsBrowserLogin:!0,messageKey:"auth.msg.networkError"}}}const lh="ehx-dark-fallback",hl="ehx_auth_dismissed",fl="ehx_auth_reloaded",ch="core.dockPosition",s1=["br","bl","tr","tl"];function dh(){const e=Mt(ch,"br");return s1.includes(e)?e:"br"}function l1(e){St(ch,e)}function gl(e){let t=document.getElementById(lh);e?t||(t=document.createElement("style"),t.id=lh,t.textContent="html, body { background: #09090b !important; color: #fafafa !important; }",(document.head||document.documentElement).appendChild(t)):t&&t.remove()}function To(){sessionStorage.removeItem(hl),sessionStorage.removeItem(fl)}function c1(){return sessionStorage.getItem(hl)==="1"}function d1(){return sessionStorage.getItem(fl)==="1"}function u1(){sessionStorage.setItem(fl,"1")}const p1=`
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
`;function h1(){bt("ehx-auth-dock",p1);const e=zt(),t=m("div",{className:"ehx-dock"}),n=m("button",{type:"button",className:"ehx-dot ehx-dot--ok"},[lt("settings")]);let r=!1,o=!1,a=!1,i=null,s=zx(),l=null,c=null,u=null,d=!1;function h(){return i!==null&&i!=="manual"}function g(){h()&&sessionStorage.setItem(hl,"1"),P()}function b(C){C.key==="Escape"&&r&&g()}function f(C){if(!r||C.composedPath().includes(t))return;const I=C.target;I instanceof Node&&(t.contains(I)||I===Lg())||P()}function x(){const C=h();t.dataset.pos=dh(),n.className=C?"ehx-dot ehx-dot--warn":"ehx-dot ehx-dot--ok",n.title=p(C?"auth.dotWarn":"auth.dotOk"),n.setAttribute("aria-label",n.title),n.setAttribute("aria-expanded",String(r))}function v(){if(c)if(s?.hasUpdate){const C=s.downloadUrl;c.hidden=!1,c.replaceChildren(ud({variant:"warning",description:`${p("common.updateAvailable")} v${s.latestVersion}`,action:ce({label:p("common.install"),variant:"secondary",size:"sm",onClick:()=>{window.open(C,"_blank","noopener,noreferrer")}})}))}else c.hidden=!0,c.replaceChildren()}function w(){const C=gt({type:"text",autocomplete:"username"}),L=gt({type:"password",autocomplete:"current-password"}),I=ce({label:p("auth.signIn"),variant:"default",size:"sm",type:"submit"});return I.style.width="100%",m("form",{className:"ehx-auth-form",onSubmit:async M=>{M.preventDefault(),I.disabled=!0;try{const D=await i1(C.value,L.value);if(D.ok){To(),gl(!1),ke({title:D.igneousFound?p("auth.msg.done"):p("auth.msg.doneNoToken"),variant:D.igneousFound?"success":"warning"}),window.setTimeout(()=>location.reload(),250);return}ke({title:p(D.messageKey),variant:D.needsBrowserLogin?"warning":"destructive"})}finally{I.disabled=!1}}},[zn({label:p("auth.login"),control:C}),zn({label:p("auth.password"),control:L}),I])}function k(){const C=Fn(),L=gt({value:C.ipb_member_id,className:"ehx-auth-mono"}),I=gt({value:C.igneous,className:"ehx-auth-mono"}),M=gt({value:C.ipb_pass_hash,className:"ehx-auth-mono"}),D=In({className:"ehx-auth-mono",rows:2,onInput:()=>{const G=o1(D.value);let T=0;if(G.ipb_member_id&&(L.value=G.ipb_member_id,T+=1),G.ipb_pass_hash&&(M.value=G.ipb_pass_hash,T+=1),G.igneous)if(Ht(G.igneous))I.value=G.igneous,T+=1;else{ke({title:`${p("auth.msg.rejectedToken")}: ${G.igneous}`,variant:"warning"});return}T>0&&ke({title:`${p("auth.msg.imported")}: ${T}`,variant:"success"})}}),W=et({checked:C.autoOpenOnFail}),Y=et({checked:C.autoReload}),de=et({checked:C.autoSyncEH}),X=et({checked:C.syncFromExHentai}),Q=ce({label:p("common.save"),variant:"default",size:"sm",onClick:async()=>{const G=L.value.trim(),T=M.value.trim(),B=I.value.trim();if(G&&!Ft(G)){ke({title:p("auth.msg.badId"),variant:"destructive"});return}if(T&&!Ut(T)){ke({title:p("auth.msg.badHash"),variant:"destructive"});return}if(B&&!Ht(B)){ke({title:`${p("auth.msg.badIgneous")}: ${B}`,variant:"destructive"});return}const oe=Rr({ipb_member_id:G,ipb_pass_hash:T,igneous:B,autoOpenOnFail:W.getAttribute("aria-checked")==="true",autoReload:Y.getAttribute("aria-checked")==="true",autoSyncEH:de.getAttribute("aria-checked")==="true",syncFromExHentai:X.getAttribute("aria-checked")==="true"});await Or(oe),To(),gl(!1),ke({title:p("auth.msg.saved"),variant:"success"}),window.setTimeout(()=>location.reload(),200)}}),re=m("div",{className:"ehx-auth-actions-right"},[C.ipb_member_id?ce({label:p("common.restore"),variant:"secondary",size:"sm",onClick:async()=>{await Or(C),To(),ke({title:p("auth.msg.restored"),variant:"success"}),window.setTimeout(()=>location.reload(),200)}}):null,Q]);return m("div",{className:"ehx-auth-adv"},[zn({label:p("auth.importLabel"),control:D}),m("div",{className:"ehx-auth-grid2"},[zn({label:p("auth.memberId"),control:L}),zn({label:p("auth.igneous"),control:I})]),zn({label:p("auth.passHash"),control:M}),m("div",{className:"ehx-auth-toggles"},[m("div",{className:"ehx-auth-row"},[m("span",{},[p("auth.autoOpen")]),W]),m("div",{className:"ehx-auth-row"},[m("span",{},[p("auth.autoReload")]),Y]),m("div",{className:"ehx-auth-row"},[m("span",{},[p("auth.syncEH")]),de]),m("div",{className:"ehx-auth-row"},[m("span",{},[p("auth.syncEx")]),X])]),m("div",{className:"ehx-auth-actions"},[Vi({text:()=>ih({...Fn(),ipb_member_id:L.value.trim(),ipb_pass_hash:M.value.trim(),igneous:I.value.trim()}),label:"JSON",write:G=>{Nt(G)}}),re])])}function _(){if(l&&(l.remove(),l=null),c=null,u=null,!r)return;const C=Fn(),L=h(),I=i?`auth.status.${i}`:"auth.status.manual";c=m("div",{className:"ehx-auth-update-slot"}),v();const D=[m("div",{className:"ehx-auth-head"},[m("div",{},[m("div",{className:"ehx-auth-title-row"},[m("div",{className:"ehx-auth-title"},[p("auth.title")]),!L&&C.ipb_member_id?Yt({text:`#${C.ipb_member_id}`,variant:"secondary"}):null]),m("div",{className:"ehx-auth-sub"},[p(L?I:"auth.status.manual")])]),ce({label:"",icon:"x",variant:"ghost",size:"icon",ariaLabel:p("common.close"),onClick:g})])];if(L)D.push(w(),c,m("div",{className:"ehx-auth-links"},[ce({label:p("auth.forum"),variant:"ghost",size:"sm",onClick:()=>{pl(location.href),location.href="https://forums.e-hentai.org/index.php?act=Login"}}),C.ipb_member_id?ce({label:p("common.restore"),variant:"ghost",size:"sm",onClick:async()=>{await Or(C),To(),ke({title:p("auth.msg.restored"),variant:"success"}),window.setTimeout(()=>location.reload(),200)}}):null,ce({label:p("settings.btn"),variant:"ghost",size:"sm",onClick:()=>{P(),ql("appearance")}}),ce({label:p("auth.advanced"),variant:"ghost",size:"sm",onClick:()=>{o=!o,_()}})])),o&&D.push(k());else{const W=ft()==="exhentai";u=et({checked:sn(ar),onChange:X=>{bd(ar,X)}});const Y=ce({label:p(W?"menu.toEH":"menu.toEx"),variant:"outline",size:"sm",onClick:()=>{const X=W?"e-hentai.org":"exhentai.org";location.href=`https://${X}${location.pathname}${location.search}${location.hash}`}});Y.style.width="100%";const de=ce({label:p("settings.openHub"),variant:"default",size:"sm",onClick:()=>{P(),ql("appearance")}});if(de.style.width="100%",D.push(m("div",{className:"ehx-auth-quick"},[m("div",{className:"ehx-auth-row ehx-auth-row--strong"},[m("span",{},[p("settings.shadcn.enable")]),u]),Y]),de,c,m("div",{className:"ehx-auth-links"},[ce({label:p("auth.switchAccount"),variant:"ghost",size:"sm",onClick:()=>{a=!a,_()}}),ce({label:p("auth.advanced"),variant:"ghost",size:"sm",onClick:()=>{o=!o,_()}})])),a){const X=ce({label:p("auth.forum"),variant:"outline",size:"sm",onClick:()=>{pl(location.href),location.href="https://forums.e-hentai.org/index.php?act=Login"}});X.style.width="100%",D.push(m("div",{className:"ehx-auth-relogin"},[w(),X]))}o&&D.push(k())}l=m("section",{className:"ehx-auth-panel",role:"dialog","aria-modal":"false"},D),t.insertBefore(l,n)}function S(C){C&&(i=C),as("auth-dock"),r=!0,x(),_(),d||(window.addEventListener("keydown",b),document.addEventListener("pointerdown",f),d=!0)}function P(){r&&(r=!1,o=!1,a=!1,x(),_(),d&&(window.removeEventListener("keydown",b),document.removeEventListener("pointerdown",f),d=!1))}return os("auth-dock",P),gd(()=>{u&&u.isConnected&&Zr(u,sn(ar))}),n.addEventListener("click",()=>{r?g():S(i??"manual")}),t.appendChild(n),e.appendChild(t),x(),{setWarning(C){const L=i!==C;i=C,x(),r&&L&&_()},setUpdateInfo(C){s=C,r&&c&&v()},open:S,close:P,rerender(){x(),r&&_()}}}const ml="gallery.autopager",tn={infiniteList:!0,moreThumbs:!0,commentPauseControl:!0,prefetchNext:!1,maxPages:15,delayMs:1500,liveUrlUpdate:!1,adsBeGone:!0,fullWidth:!1};function uh(e,t,n,r){return typeof e!="number"||!Number.isFinite(e)?r:Math.max(t,Math.min(n,Math.round(e)))}function ir(e,t){return typeof e=="boolean"?e:t}function ph(e){const t=e&&typeof e=="object"?e:{};return{infiniteList:ir(t.infiniteList,tn.infiniteList),moreThumbs:ir(t.moreThumbs,tn.moreThumbs),commentPauseControl:ir(t.commentPauseControl,tn.commentPauseControl),prefetchNext:ir(t.prefetchNext,tn.prefetchNext),maxPages:uh(t.maxPages,0,500,tn.maxPages),delayMs:uh(t.delayMs,500,1e4,tn.delayMs),liveUrlUpdate:ir(t.liveUrlUpdate,tn.liveUrlUpdate),adsBeGone:ir(t.adsBeGone,tn.adsBeGone),fullWidth:ir(t.fullWidth,tn.fullWidth)}}function nn(){return ph(Uo(ml,tn))}function En(e){const t=ph({...nn(),...e});return pi(ml,tn,t),t}function f1(e){if(e)return e;if(typeof location<"u"&&typeof location.href=="string")return location.href}function g1(e,t){if(!e)return null;const n=e.trim();if(!n||n==="#"||/^javascript:/i.test(n))return null;const r=f1(t);if(r)try{const o=new URL(n,r);o.hash="";const a=new URL(r);return a.hash="",o.href===a.href?null:o.href}catch{}return t&&n===t.trim()?null:n}function hh(e,t,n){for(const r of t){const o=e.querySelectorAll(r);for(let a=0;a<o.length;a+=1){const i=o[a];if(!i)continue;const s=typeof i.getAttribute=="function"?i.getAttribute("href"):i.href,l=g1(s,n);if(l)return l}}return null}const m1=["#dnext","#unext",'.searchnav a[href*="next="]',".ptt td.ptds + td > a",".ptt td:last-child > a"],x1=[".ptt td.ptds + td > a",".ptt td:last-child > a"];function fh(e,t){return hh(e,m1,t)}function gh(e,t){return hh(e,x1,t)}function _1(e,t){return t==="t"?Array.from(e.querySelectorAll(".itg.gld > .gl1t")):Array.from(e.querySelectorAll("table.itg > tbody > tr")).filter(r=>!(r.querySelector("th")||r.classList?.contains("itd")||r.querySelector(".itd")||!r.children||r.children.length<=1))}function mh(e){const t=Array.from(e.querySelectorAll("#gdt > a"));return t.length>0?t:Array.from(e.querySelectorAll("#gdt > .gdtm, #gdt > .gdtl"))}function xl(e){return e.querySelectorAll("#cdiv > .c1").length}function xh(e){return/^#(?:comments|c\d+)$/i.test(e)}function b1(e,t){const n=/\/g\/(\d+)\/[a-f0-9]+/i.exec(e);if(!n||!n[1])return null;const r=Number(n[1]);if(!Number.isFinite(r)||r<=0)return null;try{const o=new URL(t);return o.searchParams.set("next",String(r+1)),o.searchParams.delete("prev"),o.href}catch{return null}}const _h="ehx-autopager",bh="ehx-ap-host",_l="ehx-abg",vh="ehx-fw-fallback",bl="data-ehx-fw",v1='iframe[src*="juicyads"] { display: none !important; visibility: hidden !important; }',y1='html[data-ehx-fw="1"] #gdt, html[data-ehx-fw="1"] div.ido { max-width: none !important; margin-left: 16px !important; margin-right: 16px !important; }',w1=`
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
html[data-ehx-fw="1"] .ehx-ap-sep--top {
  max-width: none !important;
}
`,yh=`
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

.__P__-ap-sep--top {
  max-width: 1220px;
  margin: 8px auto 6px;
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
`;function k1(){return document.head??document.documentElement}function vl(e,t){const n=k1();if(!n)return;let r=document.getElementById(e);r?(r.textContent!==t&&(r.textContent=t),document.head&&r.parentElement!==document.head&&document.head.appendChild(r)):(r=document.createElement("style"),r.id=e,r.textContent=t,n.appendChild(r))}function Va(){if(typeof document>"u")return;const e=nn(),t=document.documentElement;t&&(e.fullWidth?t.setAttribute(bl,"1"):t.removeAttribute(bl)),e.adsBeGone?vl(_l,v1):document.getElementById(_l)?.remove(),vl(vh,y1)}function wh(){typeof document>"u"||(document.documentElement?.removeAttribute(bl),document.getElementById(_l)?.remove(),document.getElementById(vh)?.remove())}function kt(e){try{const t=new URL(e,location.href);return t.hash="",t.href}catch{return e}}function P1(e){const t=e.tagName==="TABLE"?e:e.closest("table"),n=t?Array.from(t.querySelectorAll("tr")):[];let r=0;for(const o of n){let a=0;for(let i=0;i<o.children.length;i+=1){const s=o.children[i];a+=s&&typeof s.colSpan=="number"&&s.colSpan>0?s.colSpan:1}if(a>r&&(r=a),r>=4&&o.querySelector("th"))break}return r>0?r:4}function kh(e){window.dispatchEvent(new CustomEvent("ehx:page-appended",{detail:{pageNum:e}}))}function S1(){const e=nn();if(!e.infiniteList)return()=>{};const t=Vl(document);if(!t)return()=>{};const n=t,r=n==="t"?document.querySelector(".itg.gld"):document.querySelector("table.itg > tbody")??document.querySelector("table.itg");if(!r)return()=>{};const o=r;Vn({mode:"adopted"}),bt(_h,yh),vl(bh,w1);const a=n==="t"?o:o.closest("table")??o,i=m("div",{className:"ehx-ap-sentinel"});i.setAttribute("aria-hidden","true"),a.insertAdjacentElement("afterend",i);const s=new Set([kt(location.href)]),l=[],c=[],u=new Set;let d=fh(document,location.href),h=1,g=0,b=!1,f=!1,x=!d,v=!1,w=0,k=null,_=null,S=location.href,P=null,C=null,L=null;function I(){k!==null&&(window.clearTimeout(k),k=null)}function M(){_!==null&&(window.clearTimeout(_),_=null)}function D(){for(const F of l)F.link.textContent=`${p("ap.page")} ${F.pageNum}`,F.btnTop.textContent=p("ap.top"),F.btnPrev.textContent=p("ap.prev"),F.btnNext.textContent=p("ap.next"),F.btnBottom.textContent=p("ap.bottom"),F.btnPause.textContent=p(b?"ap.resume":"ap.pause"),F.btnPause.setAttribute("aria-pressed",String(b)),F.btnPause.classList.toggle("ehx-ap-btn--primary",b)}function W(F,se,A=!1){const N=m("a",{className:"ehx-ap-sep-link",href:se},[`${p("ap.page")} ${F}`]),K=m("button",{type:"button",className:"ehx-ap-btn",onClick:()=>{window.scrollTo({top:0,behavior:"smooth"})}},[p("ap.top")]),ee=m("button",{type:"button",className:"ehx-ap-btn",onClick:()=>{const Ie=l.findIndex(Je=>Je.pageNum===F),Ze=Ie>0?l[Ie-1]:void 0;Ze?Ze.wrapper.scrollIntoView({behavior:"smooth",block:"start"}):a.scrollIntoView({behavior:"smooth",block:"start"})}},[p("ap.prev")]),ne=m("button",{type:"button",className:"ehx-ap-btn",onClick:()=>{const Ie=l.findIndex(Je=>Je.pageNum===F),Ze=Ie>=0?l[Ie+1]:void 0;Ze?Ze.wrapper.scrollIntoView({behavior:"smooth",block:"start"}):window.scrollTo({top:document.documentElement.scrollHeight,behavior:"smooth"})}},[p("ap.next")]),ue=m("button",{type:"button",className:"ehx-ap-btn",onClick:()=>{window.scrollTo({top:document.documentElement.scrollHeight,behavior:"smooth"})}},[p("ap.bottom")]),Ne=m("button",{type:"button",className:b?"ehx-ap-btn ehx-ap-btn--primary":"ehx-ap-btn",onClick:()=>{b=!b,D(),!b&&!x&&B()}},[p(b?"ap.resume":"ap.pause")]);Ne.setAttribute("aria-pressed",String(b));const we=Xr([N,m("div",{className:"ehx-ap-sep-actions"},[K,ee,ne,ue,Ne])],{theme:"dark",className:A?"ehx-ap-sep ehx-ap-sep--top":"ehx-ap-sep"});we.setAttribute("role","region"),we.setAttribute("aria-label",`${p("ap.page")} ${F}`);let Oe=we;if(n!=="t"&&!A){const Ie=m("td",{className:"ehx-ap-sep-cell"},[we]);Ie.colSpan=P1(o),Oe=m("tr",{},[Ie])}return{wrapper:Oe,bar:we,link:N,btnTop:K,btnPrev:ee,btnNext:ne,btnBottom:ue,btnPause:Ne,pageNum:F}}function Y(){const F=nn();return F.maxPages>0&&g>=F.maxPages}function de(F){if(!nn().prefetchNext||v||b||x||Y()||document.hidden||Et())return;const A=kt(F);s.has(A)||P&&kt(P.url)===A||C!==F&&(C=F,L=ut({url:F,priority:2}).then(N=>{if(v||N.status<200||N.status>=300)return null;const K={url:F,html:N.text};return C===F&&(P=K),K}).catch(()=>null).finally(()=>{C===F&&(C=null,L=null)}))}let X=null;if(e.liveUrlUpdate&&typeof IntersectionObserver<"u"){const F=new Set,se=()=>{if(_=null,v||F.size===0)return;let N=null;for(const ee of F){if(!ee.isConnected){F.delete(ee);continue}const ne=ee.getBoundingClientRect();if(ne.bottom<0)continue;const ue=ee.getAttribute("href")??"";(!N||ne.top<N.top)&&(N={el:ee,top:ne.top,href:ue})}if(!N)return;const K=b1(N.href,location.href);if(K&&K!==S){S=K;try{history.replaceState(null,"",K)}catch{}}};X=new IntersectionObserver(N=>{for(const K of N)K.isIntersecting?F.add(K.target):F.delete(K.target);_===null&&(_=window.setTimeout(se,200))},{threshold:.1});const A=N=>{if(!X)return;const K=N.querySelectorAll('a[href*="/g/"]');for(let ee=0;ee<K.length;ee+=1){const ne=K[ee];!ne||u.has(ne)||(u.add(ne),X.observe(ne))}};A(o),o.__ehxObserveLinks=A}function Q(F){const se=o.__ehxObserveLinks;se&&se(F)}async function re(F){const se=kt(F);if(P&&kt(P.url)===se){const N=P.html;return P=null,N}if(C===F&&L){const N=await L;if(N&&kt(N.url)===se)return P=null,N.html}const A=await ut({url:F,priority:4});return A.status<200||A.status>=300?null:A.text}let G=!1;async function T(){if(v||b||f||x||!d||document.hidden||Et())return;if(Y()){x=!0;return}const F=nn(),se=Math.max(0,F.delayMs-(Date.now()-w));if(se>0){k===null&&(k=window.setTimeout(()=>{k=null,T()},se));return}const A=d,N=kt(A);if(s.has(N)){x=!0;return}f=!0,s.add(N);try{const K=await re(A);if(v)return;if(!K){x=!0;return}const ee=cn(K),ne=_1(ee,n);if(ne.length===0){x=!0;return}h+=1,g+=1;const ue=W(h,A);l.push(ue),o.appendChild(ue.wrapper);for(const Ne of ne){const we=document.importNode(Ne,!0);o.appendChild(we),c.push(we),Q(we)}d=fh(ee,A),(!d||s.has(kt(d))||Y())&&(x=!0),kh(h),!x&&d&&de(d)}catch{s.delete(N),b=!0,D()}finally{f=!1,w=Date.now(),G&&!b&&!x&&!v&&B()}}function B(){if(!(v||b||f||x||!d)){if(Y()){x=!0;return}T()}}let oe=null;typeof IntersectionObserver<"u"&&(oe=new IntersectionObserver(F=>{for(const se of F)G=se.isIntersecting,se.isIntersecting&&B()},{rootMargin:"0px 0px 600px 0px"}),oe.observe(i));const y=W(1,location.href,!0);l.push(y),a.insertAdjacentElement("beforebegin",y.wrapper),d&&!x&&e.prefetchNext&&de(d);const q=no(D),z=us(()=>{Et()&&(b=!0,I(),D())}),Z=()=>{!document.hidden&&G&&!b&&!x&&!v&&B()};return document.addEventListener("visibilitychange",Z),()=>{v=!0,I(),M(),q(),z(),document.removeEventListener("visibilitychange",Z),oe?.disconnect(),X?.disconnect(),delete o.__ehxObserveLinks,i.remove();for(const F of l)F.wrapper.remove();for(const F of c)F.remove();document.getElementById(bh)?.remove()}}function C1(){const e=nn();if(!e.moreThumbs&&!e.commentPauseControl)return()=>{};const t=document.querySelector("#gdt");if(!t)return()=>{};const n=document.querySelector("table.ptb"),r=new Set([kt(location.href)]),o=[];let a=gh(document,location.href),i=mh(document).length,s=xl(document);const l=document.querySelector("p.gpc")?.textContent??"",u=/of\s+([\d,]+)/i.exec(l)?.[1]??"";let d=1,h=0,g=xh(location.hash),b=!1,f=!e.moreThumbs||!a,x=!1,v=0,w=null,k=null,_=null,S=null,P=null;function C(){w!==null&&(window.clearTimeout(w),w=null)}let L=null,I=null,M=null,D=null,W=null;function Y(){if(!L||!I||!M||!D||!W)return;I.classList.remove("ehx-ap-dot--loading","ehx-ap-dot--paused","ehx-ap-dot--done");let N="";b?(I.classList.add("ehx-ap-dot--loading"),N=p("ap.loading")):g?(I.classList.add("ehx-ap-dot--paused"),N=p("ap.paused")):f?(I.classList.add("ehx-ap-dot--done"),N=p("ap.done")):N=p("ap.loading"),M.textContent=`${N} (${i})`,D.textContent=`${p("ap.comments")} (${s}) ↓`,W.textContent=`${p("ap.resume")} ↑`,W.hidden=!g}if(e.commentPauseControl){Vn({mode:"adopted"}),bt(_h,yh);const N=zt();I=m("span",{className:"ehx-ap-dot"}),M=m("span",{});const K=m("span",{className:"ehx-ap-pill-status"},[I,M]);K.setAttribute("aria-live","polite"),D=m("button",{type:"button",className:"ehx-ap-btn",onClick:()=>{q()}},[`${p("ap.comments")} (${s}) ↓`]),W=m("button",{type:"button",className:"ehx-ap-btn ehx-ap-btn--primary",hidden:!g,onClick:()=>{z()}},[`${p("ap.resume")} ↑`]),L=m("div",{className:"ehx-ap-pill"},[K,m("div",{className:"ehx-ap-pill-actions"},[D,W])]),L.setAttribute("role","status"),L.setAttribute("aria-label",p("mod.gallery.autopager.name")),N.appendChild(L),Y()}function de(){const N=nn();return N.maxPages>0&&h>=N.maxPages}function X(N){const K=nn();if(!K.moreThumbs||!K.prefetchNext||x||g||f||de()||document.hidden||Et())return;const ee=kt(N);r.has(ee)||_&&kt(_.url)===ee||S!==N&&(S=N,P=ut({url:N,priority:2}).then(ne=>{if(x||ne.status<200||ne.status>=300)return null;const ue={url:N,html:ne.text};return S===N&&(_=ue),ue}).catch(()=>null).finally(()=>{S===N&&(S=null,P=null)}))}async function Q(N){const K=kt(N);if(_&&kt(_.url)===K){const ne=_.html;return _=null,ne}if(S===N&&P){const ne=await P;if(ne&&kt(ne.url)===K)return _=null,ne.html}const ee=await ut({url:N,priority:4});return ee.status<200||ee.status>=300?null:ee.text}function re(N){if(!t)return;const K=t.querySelector(":scope > .c");for(const ee of N){const ne=document.importNode(ee,!0);K?t.insertBefore(ne,K):t.appendChild(ne),o.push(ne)}}let G=!1;async function T(){if(!e.moreThumbs||x||g||b||f||!a||document.hidden||Et())return;if(de()){f=!0,Y();return}const N=nn(),K=Math.max(0,N.delayMs-(Date.now()-v));if(K>0){w===null&&(w=window.setTimeout(()=>{w=null,T()},K));return}const ee=a,ne=kt(ee);if(r.has(ne)){f=!0,Y();return}b=!0,r.add(ne),Y();const ue=(async()=>{try{const Ne=await Q(ee);if(x)return;if(!Ne){f=!0;return}const we=cn(Ne),Oe=mh(we);if(Oe.length===0){f=!0;return}re(Oe),d+=1,h+=1,i+=Oe.length,s=xl(document);const Ie=document.querySelector(".ehx-gtoolbar-count");Ie&&u&&(Ie.textContent=`Showing 1 - ${i} of ${u} images`),a=gh(we,ee),(!a||r.has(kt(a))||de())&&(f=!0),kh(d),!f&&a&&!g&&X(a)}catch{r.delete(ne),g=!0}finally{b=!1,k=null,v=Date.now(),Y(),G&&!g&&!f&&!x&&T()}})();k=ue,await ue}let B=null;function oe(){!e.moreThumbs||!n||B||typeof IntersectionObserver>"u"||(B=new IntersectionObserver(N=>{for(const K of N)G=K.isIntersecting,K.isIntersecting&&T()},{rootMargin:"0px 0px 400px 0px"}),B.observe(n))}function y(){B&&(B.disconnect(),B=null),G=!1}async function q(){g=!0,C(),y(),Y(),k&&await k,!x&&(s=xl(document),Y(),document.getElementById("cdiv")?.scrollIntoView({behavior:"smooth",block:"start"}))}function z(){g=!1,Y(),t?.scrollIntoView({behavior:"smooth",block:"start"}),f||(oe(),a&&X(a))}function Z(){xh(location.hash)&&(g=!0,C(),y(),Y())}window.addEventListener("hashchange",Z);const F=no(Y),se=us(()=>{Et()&&(g=!0,C(),Y())}),A=()=>{!document.hidden&&G&&!g&&!f&&!x&&T()};return document.addEventListener("visibilitychange",A),e.moreThumbs&&!g&&!f&&(oe(),a&&e.prefetchNext&&X(a)),()=>{x=!0,C(),y(),window.removeEventListener("hashchange",Z),F(),se(),document.removeEventListener("visibilitychange",A);for(const N of o)N.remove();L?.remove()}}let Tn=null;function E1(){Tn&&(Tn(),Tn=null),wh()}const T1={id:ml,name:()=>p("mod.gallery.autopager.name"),description:()=>p("mod.gallery.autopager.desc"),sites:["exhentai","ehentai"],pages:["galleryList","favorites","galleryDetail"],defaultEnabled:!0,early(){Va()},mount(e){Tn&&(Tn(),Tn=null),Va();const t=Yl(e.page)?S1():e.page==="galleryDetail"?C1():()=>{};Tn=t,e.onCleanup(()=>{Tn===t&&(Tn=null),t(),wh()})},unmount(){E1()}},Ph="core.translate",Sh="settings",Ga=[{value:"auto",name:"Auto",code:""},{value:"russian",name:"Russian",code:"ru"},{value:"english",name:"English",code:"en"},{value:"ukrainian",name:"Ukrainian",code:"uk"},{value:"chinese",name:"Chinese (Simplified)",code:"zh-CN"},{value:"chinese_traditional",name:"Chinese (Traditional)",code:"zh-TW"},{value:"japanese",name:"Japanese",code:"ja"},{value:"korean",name:"Korean",code:"ko"},{value:"german",name:"German",code:"de"},{value:"french",name:"French",code:"fr"},{value:"spanish",name:"Spanish",code:"es"},{value:"portuguese",name:"Portuguese",code:"pt"},{value:"italian",name:"Italian",code:"it"},{value:"polish",name:"Polish",code:"pl"},{value:"turkish",name:"Turkish",code:"tr"},{value:"vietnamese",name:"Vietnamese",code:"vi"},{value:"indonesian",name:"Indonesian",code:"id"},{value:"thai",name:"Thai",code:"th"},{value:"arabic",name:"Arabic",code:"ar"}],Ch=["google","yandex","lara","deeplfree","openai","gemini","deepl"],Eh=[{id:"openai",name:"OpenAI",baseUrl:"https://api.openai.com/v1",model:"gpt-4o-mini"},{id:"gemini",name:"Google Gemini",baseUrl:"https://generativelanguage.googleapis.com/v1beta/openai",model:"gemini-2.5-flash"},{id:"openrouter",name:"OpenRouter",baseUrl:"https://openrouter.ai/api/v1",model:"google/gemini-2.5-flash"},{id:"deepseek",name:"DeepSeek",baseUrl:"https://api.deepseek.com/v1",model:"deepseek-chat"},{id:"groq",name:"Groq",baseUrl:"https://api.groq.com/openai/v1",model:"llama-3.3-70b-versatile"},{id:"mistral",name:"Mistral",baseUrl:"https://api.mistral.ai/v1",model:"mistral-small-latest"},{id:"ollama",name:"Ollama (local)",baseUrl:"http://localhost:11434/v1",model:""},{id:"lmstudio",name:"LM Studio (local)",baseUrl:"http://localhost:1234/v1",model:""}],Ln={provider:"google",language:"ru",fallback:!0,fallbackOrder:"yandex,lara,deeplfree",openaiBaseUrl:"https://api.openai.com/v1",openaiApiKey:"",openaiModel:"gpt-4o-mini",geminiApiKey:"",geminiModel:"gemini-2.5-flash",deeplApiKey:"",deeplTier:"free"},L1=new Set(["none",...Ch]);function Th(e){if(!e||typeof e!="object")return{...Ln};const t=e,n=a=>typeof t[a]=="string"?t[a].trim():String(Ln[a]),r=typeof t.provider=="string"&&L1.has(t.provider)?t.provider:Ln.provider,o=t.deeplTier==="pro"?"pro":"free";return{provider:r,language:n("language")||Ln.language,fallback:typeof t.fallback=="boolean"?t.fallback:Ln.fallback,fallbackOrder:n("fallbackOrder"),openaiBaseUrl:n("openaiBaseUrl")||Ln.openaiBaseUrl,openaiApiKey:n("openaiApiKey"),openaiModel:n("openaiModel")||Ln.openaiModel,geminiApiKey:n("geminiApiKey"),geminiModel:n("geminiModel")||Ln.geminiModel,deeplApiKey:n("deeplApiKey"),deeplTier:o}}function yl(){const e=It(Ph,Sh,Ln);return Th(e)}function qt(e){const t=Th({...yl(),...e});return Ct(Ph,Sh,t),t}const $1=e=>["google","yandex","lara","deeplfree"].includes(e);function A1(e,t){switch(e){case"gemini":return!!t.geminiApiKey;case"deepl":return!!t.deeplApiKey;case"openai":return!!(t.openaiBaseUrl&&t.openaiModel);default:return $1(e)}}function M1(e){const t=String(e.fallbackOrder||"").split(",").map(n=>n.trim());return[...new Set(t)].filter(n=>Ch.includes(n))}function N1(e){if(e.provider==="none")return[];const t=[e.provider,...e.fallback?M1(e):[]];return[...new Set(t)].filter(n=>A1(n,e))}function Lh(e){const t=(e||"").trim().toLowerCase(),n=Ga.find(o=>o.code&&(o.code.toLowerCase()===t||o.value===t));if(n)return n;const r=typeof navigator<"u"?[...navigator.languages||[],navigator.language]:["en"];for(const o of r){if(!o)continue;const a=o.toLowerCase().split(/[-_]/),i=a[0]==="zh"?a.some(l=>["hant","tw","hk","mo"].includes(l))?"zh-TW":"zh-CN":a[0],s=Ga.find(l=>l.code===i);if(s)return s}return Ga.find(o=>o.code==="en")}const I1="https://translate-pa.googleapis.com/v1/translateHtml",z1="AIzaSyATBXajvzQLTDHEQbcpq0Ihe0vWDHmO520",R1="https://browser.translate.yandex.net/api/v1/tr.json/translate",D1="Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/148.0.0.0 YaBrowser/26.6.0.0 Safari/537.36",O1="https://webapi.laratranslate.com/translate",B1="https://oneshot-free.www.deepl.com/v1/translate",H1=4500,F1=1500,U1=4e3,q1=100,j1=200,Br=15e3,wl=12e4,W1={amp:"&",lt:"<",gt:">",quot:'"',apos:"'",nbsp:" "},Lo=new Map,K1=e=>e.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;");function V1(e){return e.replace(/&(#x[0-9a-f]+|#\d+|[a-z]+);/gi,(t,n)=>{if(n[0]==="#"){const r=n[1]?.toLowerCase()==="x",o=Number.parseInt(r?n.slice(2):n.slice(1),r?16:10);return o>=0&&o<=1114111?String.fromCodePoint(o):t}return W1[n.toLowerCase()]??t})}const $h=e=>`You are a professional translator. Translate the text from the user into ${e}. Preserve line breaks, formatting, URLs, names and emoji. Reply with the translation only, without explanations or quotes.`;function G1(e,t){const n=[];let r=e;for(;r.length>t;){const o=r.slice(0,t);let a=o.lastIndexOf(`
`)+1;for(const i of[/[.!?。！？]+\s*/g,/\s+/g]){if(a)break;const s=[...o.matchAll(i)].pop();s&&s.index!==void 0&&(a=s.index+s[0].length)}a||(a=/[\uD800-\uDBFF]$/.test(o)?t-1:t),n.push(r.slice(0,a)),r=r.slice(a)}return r&&n.push(r),n}async function Ah(e,t){const n=e.split(`
`),r=n.map((o,a)=>({line:o,index:a})).filter(({line:o})=>o.trim().length>0);for(let o=0;o<r.length;){let a=o,i=0;for(;a<r.length&&a-o<q1&&(a===o||i+(r[a]?.line.length??0)<=U1);)i+=r[a]?.line.length??0,a+=1;const s=r.slice(o,a),l=await t(s.map(({line:c})=>c));s.forEach(({index:c},u)=>{const d=l[u];d&&(n[c]=d)}),o=a}return n.join(`
`)}async function Mh(e,t,n){let r="";for(const o of G1(e,t)){const a=o.trim();if(!a){r+=o;continue}const i=o.indexOf(a);r+=o.slice(0,i)+(await n(a)).trim()+o.slice(i+a.length)}return r}async function Y1(e,t,n=Br){const r=await Kt({method:"POST",url:I1,headers:{"Content-Type":"application/json+protobuf","X-Goog-API-Key":z1},data:JSON.stringify([[e.map(K1),"auto",t],"wt_lib"]),withCredentials:!1,timeout:n}),o=JSON.parse(r.responseText),a=Array.isArray(o)?o[0]:null;if(!Array.isArray(a))throw new Error("Unexpected response from Google Translate");return a.map(i=>V1(String(i??"")))}async function X1(e,t,n=Br){const r=t.split("-")[0]||t,o=await Kt({method:"POST",url:`${R1}?srv=browser_video_translation&lang=${encodeURIComponent(r)}`,headers:{"Content-Type":"application/x-www-form-urlencoded","User-Agent":D1},data:new URLSearchParams(e.map(i=>["text",i])).toString(),withCredentials:!1,timeout:n}),a=JSON.parse(o.responseText);if(a?.code!==200||!Array.isArray(a.text))throw new Error(a?.message||`Yandex Translate error ${a?.code}`);return a.text.map(i=>String(i??""))}async function J1(e,t,n=Br){const o=await Kt({method:"POST",url:O1,headers:{Accept:"application/json","Content-Type":"application/json"},data:JSON.stringify({q:e,source:"",target:t==="zh-CN"?"zh-Hans":t==="zh-TW"?"zh-Hant":t,instructions:[]}),withCredentials:!1,timeout:n}),a=JSON.parse(o.responseText),i=a?.content?.translation;if(typeof i!="string"||!i)throw new Error(a?.error?.message||"Unexpected response from Lara");return i}const Z1={en:"en-US",pt:"pt-PT","zh-CN":"zh-Hans","zh-TW":"zh-Hant"};async function Q1(e,t,n=Br){if(t==="th")throw new Error("Thai is not supported by DeepL Free");const r=await Kt({method:"POST",url:B1,headers:{"Content-Type":"application/json"},data:JSON.stringify({text:[e],target_lang:Z1[t]??t,usage_type:"translate"}),withCredentials:!1,timeout:n}),o=JSON.parse(r.responseText),a=o?.translations?.[0]?.text;if(typeof a!="string"||!a)throw new Error(o?.message||"Unexpected response from DeepL Free");return a}function ew(e){const t=e.toUpperCase();return t==="EN"?"EN-US":t==="PT"?"PT-PT":t.startsWith("ZH")?t==="ZH-TW"?"ZH-HANT":"ZH-HANS":t}async function tw(e,t,n,r=Br){if(!n.deeplApiKey)throw new Error("DeepL API key is missing");const o=n.deeplTier==="pro"?"https://api.deepl.com":"https://api-free.deepl.com",a=await Kt({method:"POST",url:`${o}/v2/translate`,headers:{Authorization:`DeepL-Auth-Key ${n.deeplApiKey}`,"Content-Type":"application/json"},data:JSON.stringify({text:[e],target_lang:ew(t)}),withCredentials:!1,timeout:r}),s=JSON.parse(a.responseText)?.translations?.[0]?.text;if(!s)throw new Error("Invalid response from DeepL API");return s.trim()}async function nw(e,t,n,r=wl){if(!n.geminiApiKey)throw new Error("Gemini API key is missing");const o=n.geminiModel||"gemini-2.5-flash",a=await Kt({method:"POST",url:`https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(o)}:generateContent`,headers:{"Content-Type":"application/json","x-goog-api-key":n.geminiApiKey},data:JSON.stringify({systemInstruction:{parts:[{text:$h(t)}]},contents:[{role:"user",parts:[{text:e}]}]}),withCredentials:!1,timeout:r}),s=JSON.parse(a.responseText)?.candidates?.[0]?.content?.parts?.map(l=>l.text||"").join("");if(!s)throw new Error("Invalid response from Gemini API");return s.trim()}async function rw(e,t,n,r=wl){const o=(n.openaiBaseUrl||"").trim().replace(/\/+$/,"");if(!o)throw new Error("OpenAI base URL is missing");if(!n.openaiModel)throw new Error("OpenAI model is missing");const a={"Content-Type":"application/json"};n.openaiApiKey&&(a.Authorization=`Bearer ${n.openaiApiKey}`);const i=await Kt({method:"POST",url:`${o}/chat/completions`,headers:a,data:JSON.stringify({model:n.openaiModel,temperature:.2,messages:[{role:"system",content:$h(t)},{role:"user",content:e}]}),withCredentials:!1,timeout:r}),l=JSON.parse(i.responseText)?.choices?.[0]?.message?.content;if(typeof l!="string"||!l.trim())throw new Error("Invalid response from OpenAI-compatible API");return l.replace(/^\s*<think>[\s\S]*?<\/think>/i,"").trim()}function ow(e,t,n,r){const o=Lh(r||n.language),a=e==="openai"||e==="gemini"?wl:Br;switch(e){case"google":return Ah(t,i=>Y1(i,o.code,a));case"yandex":return Ah(t,i=>X1(i,o.code,a));case"lara":return Mh(t,H1,i=>J1(i,o.code,a));case"deeplfree":return Mh(t,F1,i=>Q1(i,o.code,a));case"deepl":return tw(t,o.code,n,a);case"gemini":return nw(t,o.name,n,a);case"openai":return rw(t,o.name,n,a)}}async function aw(e,t){const n=e.trim();if(!n)return e;const r=yl(),o=N1(r);if(o.length===0)throw new Error("No translation provider is configured");const a=Lh(t),i=`${o.join(",")}\0${a.code}\0${n}`,s=Lo.get(i);if(s)return s;const l=[];for(const c of o)try{const u=await ow(c,e,r,a.code);if(u.trim()){if(Lo.size>=j1){const d=Lo.keys().next();d.done||Lo.delete(d.value)}return Lo.set(i,u),u}l.push(`${c}: empty response`)}catch(u){l.push(`${c}: ${u instanceof Error?u.message:String(u)}`)}throw new Error(l.join("; ")||"Translation failed")}const kl="data-ehx-linkified",iw=new Set(["A","SCRIPT","STYLE","CODE","PRE","TEXTAREA"]);function Nh(e){if(!e)return Number.NaN;const t=e.replace(/[^\d]/g,"");return t?Number.parseInt(t,10):Number.NaN}function sw(e){switch(e){case"masterwork":return p("enh.tierMasterwork");case"excellent":return p("enh.tierExcellent");case"good":return p("enh.tierGood");case"average":return p("enh.tierAverage");case"low":return p("enh.tierLow")}}function lw(e){switch(e){case"masterwork":case"excellent":return"success";case"good":return"default";case"average":return"warning";case"low":return"destructive"}}function cw(e){const t=[],n=[],r=[],o=[];let a=null;const i=Array.from(document.querySelectorAll(".c1"));for(const s of i){const l=s.querySelector(".c2"),c=s.querySelector(".c6");if(!l||!c||l.querySelector('[data-ehx-cmt-tr="1"]'))continue;const u=(c.innerText||c.textContent||"").trim();if(!u)continue;const d=document.createElement("button");d.type="button",d.className="ehx-cmt-translate-btn",d.dataset.ehxCmtTr="1",d.textContent=p("comment.translate");let h=null,g=!1;d.addEventListener("click",()=>{if(g)return;if(h){h.hidden=!h.hidden,d.textContent=h.hidden?p("comment.translate"):p("comment.showOriginal");return}const f=Zt().lensTargetLang||"ru";g=!0,d.disabled=!0,d.textContent=p("comment.translating"),aw(u,f).then(x=>{const v=document.createElement("div");v.className="ehx-cmt-translated";const w=document.createElement("div");w.className="ehx-cmt-translated-head",w.textContent=`${p("comment.translatedTo")} ${f.toUpperCase()}`;const k=document.createElement("div");k.textContent=x,v.append(w,k),c.insertAdjacentElement("afterend",v),h=v,o.push(v),d.textContent=p("comment.showOriginal")}).catch(()=>{d.textContent=p("comment.translateError")}).finally(()=>{g=!1,d.disabled=!1})});const b=l.querySelector(".c4")||l.querySelector(".c5");b?l.insertBefore(d,b):l.appendChild(d),o.push(d)}if(e.commentUrlLinks){const s=Array.from(document.querySelectorAll(".c6"));for(const l of s){if(l.hasAttribute(kl))continue;l.setAttribute(kl,"1"),n.push(l);const c=document.createTreeWalker(l,NodeFilter.SHOW_TEXT),u=[];let d;for(;d=c.nextNode();){if(!(d instanceof Text)||!d.nodeValue||!/https?:\/\//i.test(d.nodeValue))continue;let h=d.parentElement,g=!1;for(;h&&h!==l;){if(iw.has(h.tagName)){g=!0;break}h=h.parentElement}g||u.push(d)}for(const h of u){const g=h.parentNode;if(!g)continue;const b=Cy(h.nodeValue??"");if(!b.some(v=>v.type==="url"))continue;const f=[],x=document.createDocumentFragment();for(const v of b)if(v.type==="url"){const w=document.createElement("a");w.href=v.value,w.textContent=v.value,w.target="_blank",w.rel="noopener noreferrer",f.push(w),x.appendChild(w)}else{const w=document.createTextNode(v.value);f.push(w),x.appendChild(w)}g.replaceChild(x,h),t.push({parent:g,original:h,inserted:f})}}}if(e.commentHideUsers.trim()||e.commentHideKeywords.trim()){const s=Array.from(document.querySelectorAll(".c1"));for(const l of s){const c=l.querySelector(".c3 a")?.textContent??l.querySelector(".c3")?.textContent??"",u=l.querySelector(".c6")?.textContent??"";Py(c,u,e.commentHideUsers,e.commentHideKeywords)&&(r.push({node:l,prevDisplay:l.style.display}),l.style.display="none")}}if(e.alternativeRating&&!document.querySelector('.ehx-hero, div.gm[data-ehx-replaced="1"]')){const s=Nh(document.getElementById("favcount")?.textContent),l=Nh(document.getElementById("rating_count")?.textContent),c=document.getElementById("rating_label"),u=Ap(s,l);if(c&&u){const d=u.ratio.toFixed(u.ratio>=10?1:2),h=`${sw(u.tier)} · ${d}x`,g=Yt({text:h,variant:lw(u.tier),title:`Favs / Ratings = ${s} / ${l} (${d})`});a=Xr([g],{theme:"dark"}),a.style.display="flex",a.style.justifyContent="center",a.style.marginTop="6px",(document.getElementById("gdr")??c.closest("table")?.parentElement??c.parentElement)?.appendChild(a)}}return()=>{for(const s of t){if(!s.parent.isConnected)continue;const l=s.inserted[0];if(!(!l||l.parentNode!==s.parent)){s.parent.insertBefore(s.original,l);for(const c of s.inserted)c.parentNode===s.parent&&s.parent.removeChild(c)}}for(const s of n)s.removeAttribute(kl);for(const s of r)s.node.style.display=s.prevDisplay;for(const s of o)s.remove();a?.remove(),a=null}}const dw="ehx-enh-hover",sr=12,uw=.4,pw=4,hw=`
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
`;function fw(e){const t=e.closest(".gl1t, #gdt > a, #gdt > div");if(!t)return null;const n=e instanceof HTMLImageElement?e:t.querySelector("img");if(n){const o=n.currentSrc||n.getAttribute("src")||"";if(o)return{src:o,host:t}}const r=t.matches('[style*="background"]')?t:t.querySelector('[style*="background"]');if(r){const a=(r.style.backgroundImage||r.style.background||"").match(/url\(["']?([^"')]+)["']?\)/i);if(a?.[1])return{src:a[1],host:t}}return null}function gw(e){bt(dw,hw);const t=zt(),n=m("img",{className:"ehx-hp-img",alt:""}),r=m("div",{className:"ehx-hp-hud"}),o=m("div",{className:"ehx-hp-box",hidden:!0},[n,r]);t.appendChild(o);let a=null,i=null,s=null,l=!1,c=!1,u=1,d=340,h=440,g=0,b=0,f=0,x=0,v=!1,w=0,k=0,_=0,S=0,P=!1;const C=()=>{const z=Math.round(u*100);r.textContent=`${z}% · ${c?"Cover":"Contain"}`},L=()=>{const z=Math.max(120,window.innerWidth-sr*2),Z=Math.max(120,window.innerHeight-sr*2),F=Math.min(z,Math.max(160,Math.round(d*u))),se=Math.min(Z,Math.max(160,Math.round(h*u))),A=Math.max(sr,Math.min(g,window.innerWidth-F-sr)),N=Math.max(sr,Math.min(b,window.innerHeight-se-sr));o.style.width=`${F}px`,o.style.height=`${se}px`,o.style.left=`${Math.round(A)}px`,o.style.top=`${Math.round(N)}px`,g=A,b=N,C()},I=(z,Z)=>{const se=Math.round(d*u),A=Math.round(h*u);g=z+18+se<window.innerWidth-sr?z+18:z-18-se,b=Z-Math.round(A/2),L()},M=()=>{a!==null&&(window.clearTimeout(a),a=null),i!==null&&(window.clearTimeout(i),i=null)},D=()=>{M(),l=!1,s=null,v=!1,o.classList.remove("ehx-hp-box--drag"),o.hidden=!0},W=(z,Z)=>{s=Z,u=1,c=!1,n.classList.remove("ehx-hp-img--cover"),n.src=z,o.hidden=!1,l=!0,I(f,x)},Y=z=>{const Z=z.target;if(!Z)return;const F=fw(Z);if(!F)return;if(F.host===s&&l){i!==null&&(window.clearTimeout(i),i=null);return}if(F.host===s&&a!==null)return;M(),s=F.host,f=z.clientX,x=z.clientY;const se=Math.max(0,e.hoverPreviewDelayMs);a=window.setTimeout(()=>{a=null,W(F.src,F.host)},se)},de=z=>{f=z.clientX,x=z.clientY},X=z=>{if(!s)return;const Z=z.relatedTarget;if(!(Z&&s.contains(Z))&&!P){if(!l){M(),s=null;return}i!==null&&window.clearTimeout(i),i=window.setTimeout(()=>{P||D()},120)}},Q=z=>{if(!l)return;z.preventDefault();const Z=z.deltaY<0?1:-1;u=Math.max(uw,Math.min(pw,u*Math.pow(1.2,Z))),L()},re=z=>{if(l){if(z.key==="Escape"){z.preventDefault(),D();return}if(z.code==="Space"||z.key===" "){const Z=document.activeElement;if(Z instanceof HTMLInputElement||Z instanceof HTMLTextAreaElement||Z instanceof HTMLSelectElement||Z instanceof HTMLElement&&Z.isContentEditable)return;z.preventDefault(),c=!c,n.classList.toggle("ehx-hp-img--cover",c),C()}}},G=()=>{P=!0,i!==null&&(window.clearTimeout(i),i=null)},T=()=>{P=!1,l&&!v&&D()},B=z=>{z.button!==0||!l||(z.preventDefault(),v=!0,w=z.clientX,k=z.clientY,_=g,S=b,o.classList.add("ehx-hp-box--drag"),o.setPointerCapture?.(z.pointerId))},oe=z=>{v&&(g=_+(z.clientX-w),b=S+(z.clientY-k),L())},y=z=>{v&&(v=!1,o.classList.remove("ehx-hp-box--drag"),o.releasePointerCapture?.(z.pointerId))},q=()=>{if(!l||n.naturalWidth<=0||n.naturalHeight<=0)return;const z=n.naturalWidth/n.naturalHeight;z>=1?(d=Math.min(480,Math.max(300,Math.round(320*z))),h=Math.round(d/z)):(h=Math.min(520,Math.max(320,440)),d=Math.round(h*z)),L()};return n.addEventListener("load",q),o.addEventListener("mouseenter",G),o.addEventListener("mouseleave",T),o.addEventListener("pointerdown",B),o.addEventListener("pointermove",oe),o.addEventListener("pointerup",y),o.addEventListener("pointercancel",y),document.addEventListener("mouseover",Y,!0),document.addEventListener("mousemove",de,!0),document.addEventListener("mouseout",X,!0),document.addEventListener("keydown",re,!0),window.addEventListener("wheel",Q,{passive:!1}),()=>{D(),n.removeEventListener("load",q),o.removeEventListener("mouseenter",G),o.removeEventListener("mouseleave",T),o.removeEventListener("pointerdown",B),o.removeEventListener("pointermove",oe),o.removeEventListener("pointerup",y),o.removeEventListener("pointercancel",y),document.removeEventListener("mouseover",Y,!0),document.removeEventListener("mousemove",de,!0),document.removeEventListener("mouseout",X,!0),document.removeEventListener("keydown",re,!0),window.removeEventListener("wheel",Q),o.remove()}}const mw="ehx-enh-mpv-light",xw="ehx-enh-mpv-shadow",$o="data-ehx-mpv-fit",_w=`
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
`,bw=`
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
`;function Hr(){const e=Array.from(document.querySelectorAll('#pane_images > .mi0, #pane_images > div[id^="image_"]'));return e.length>0?e:Array.from(document.querySelectorAll("#pane_images img"))}function Ya(e){if(e.length===0)return 0;const t=window.innerHeight*.35;let n=0,r=Number.POSITIVE_INFINITY;for(let o=0;o<e.length;o++){const a=e[o];if(!a)continue;const i=a.getBoundingClientRect(),s=Math.abs(i.top-t);if(i.top<=t&&i.bottom>=t)return o;s<r&&(r=s,n=o)}return n}function vw(e){if(!(e instanceof HTMLElement))return!1;const t=e.tagName;return t==="INPUT"||t==="TEXTAREA"||t==="SELECT"||e.isContentEditable}function yw(){bt(xw,bw);const e=zt(),t=document.createElement("style");t.id=mw,t.textContent=_w,(document.head??document.documentElement).appendChild(t);let n="height",r=100,o=!0;const a=new Map;document.documentElement.setAttribute($o,n);const i=pt(location.href),s=i?za(i.key):null;let l=null;const c=m("span",{className:"ehx-mpv-page",textContent:"1 / 1"});c.title=p("reader.jumpPrompt");const u=m("span",{className:"ehx-mpv-zoom-val",textContent:"100%"}),d=Q=>{r=Math.max(50,Math.min(200,Math.round(Q))),u.textContent=`${r}%`,r===100?(document.documentElement.removeAttribute("data-ehx-mpv-zoom"),document.documentElement.style.removeProperty("--ehx-mpv-zoom")):(document.documentElement.setAttribute("data-ehx-mpv-zoom","custom"),document.documentElement.style.setProperty("--ehx-mpv-zoom",String(r)))};u.addEventListener("click",()=>d(100));const h=ce({label:"-",variant:"ghost",size:"sm",ariaLabel:"Zoom out",onClick:()=>d(r-15)}),g=ce({label:"+",variant:"ghost",size:"sm",ariaLabel:"Zoom in",onClick:()=>d(r+15)}),b=ce({label:"Keep",variant:"outline",size:"sm",ariaLabel:"Keep loaded images in DOM",onClick:()=>{o=!o;const Q=b.querySelector("span");Q&&(Q.textContent=o?"Keep":"Auto")}}),f=ce({label:p("enh.fitHeight"),variant:"outline",size:"sm",onClick:()=>{d(100),n=n==="height"?"width":"height",document.documentElement.setAttribute($o,n);const Q=f.querySelector("span");Q&&(Q.textContent=p(n==="height"?"enh.fitHeight":"enh.fitWidth"))}}),x=()=>{const Q=Hr(),re=Ya(Q),G=Q[re];if(!G)return;const T=G.querySelector('a[onclick*="reload"], .mimg ~ a, a.mr');if(T){T.click();return}const B=G instanceof HTMLImageElement?G:G.querySelector("img");if(B?.src)try{const oe=new URL(B.src);oe.searchParams.set("ehx_r",String(Date.now())),B.src=oe.toString()}catch{}},v=()=>{document.fullscreenElement?document.exitFullscreen?.():document.documentElement.requestFullscreen?.()},w=ce({label:p("reader.reload"),variant:"ghost",size:"sm",onClick:x}),k=ce({label:p("reader.fullscreen"),variant:"ghost",size:"sm",onClick:v});let _=null;const S=m("div",{className:"ehx-mpv-bar"},[c,h,u,g,f,b,w,k]);e.appendChild(S);const P=(Q,re)=>{!i||re<=0||(l!==null&&clearTimeout(l),l=setTimeout(()=>{l=null,rr(i.key,{lastPage:Q,totalPages:re})},2e3))},C=()=>{const Q=Hr(),re=Math.max(1,Q.length),G=Math.min(re,Ya(Q)+1);c.textContent=`${G} / ${re}`,_&&s?.lastPage&&G>=s.lastPage&&(_.remove(),_=null),P(G,re)},L=Q=>{const re=Hr();if(re.length===0)return;const G=Math.max(0,Math.min(re.length-1,Q));re[G]?.scrollIntoView({behavior:"auto",block:"start"}),C()};if(s?.lastPage&&s.lastPage>1){const Q=s.lastPage;_=ce({label:`${p("reader.resume")} ${Q}`,variant:"default",size:"sm",onClick:()=>{L(Q-1),_?.remove(),_=null}}),S.insertBefore(_,S.firstChild)}c.addEventListener("click",()=>{const Q=Hr(),re=Math.max(1,Q.length),G=Math.min(re,Ya(Q)+1),T=document.createElement("input");T.type="number",T.min="1",T.max=String(re),T.value=String(G),T.className="ehx-mpv-jump-input";const B=()=>{T.parentNode===S&&S.replaceChild(c,T),C()};T.addEventListener("keydown",oe=>{if(oe.stopPropagation(),oe.key==="Enter"){const y=Number.parseInt(T.value,10);B(),Number.isFinite(y)&&y>=1&&L(y-1)}else oe.key==="Escape"&&B()}),T.addEventListener("blur",B),S.replaceChild(T,c),T.focus(),T.select()});const I=Q=>{Q.ctrlKey&&(Q.preventDefault(),d(r+(Q.deltaY<0?10:-10)))},M=Q=>{if(Q.ctrlKey||Q.metaKey||Q.altKey||vw(Q.target))return;const re=Hr(),G=Ya(re);switch(Q.key){case"ArrowRight":case" ":Q.preventDefault(),re.length>0?L(G+1):window.scrollBy(0,window.innerHeight*.9);break;case"ArrowLeft":case"Backspace":Q.preventDefault(),re.length>0?L(G-1):window.scrollBy(0,-window.innerHeight*.9);break;case"Home":Q.preventDefault(),L(0);break;case"End":Q.preventDefault(),L(re.length-1);break;case"f":case"F":Q.preventDefault(),v();break;case"r":case"R":Q.preventDefault(),x();break}};let D=null;const W=()=>{D===null&&(D=window.requestAnimationFrame(()=>{D=null,C()}))},Y=()=>{const Q=Hr();for(const re of Q){const G=re instanceof HTMLImageElement?re:re.querySelector("img");if(G){if(G.complete&&G.naturalWidth>0&&G.src&&!G.src.startsWith("data:"))a.set(re,G.src);else if(o){const T=a.get(re);T&&(!G.src||G.src.startsWith("data:")||/blank\.gif|loading/i.test(G.src))&&(G.src=T)}}}},de=document.getElementById("pane_images"),X=de?new MutationObserver(()=>{Y(),C()}):null;return de&&X&&X.observe(de,{childList:!0,subtree:!0,attributes:!0,attributeFilter:["src"]}),window.addEventListener("scroll",W,{passive:!0}),window.addEventListener("wheel",I,{passive:!1}),document.addEventListener("keydown",M),Y(),C(),()=>{window.removeEventListener("scroll",W),window.removeEventListener("wheel",I),document.removeEventListener("keydown",M),D!==null&&(window.cancelAnimationFrame(D),D=null),l!==null&&(clearTimeout(l),l=null),X?.disconnect(),S.remove(),t.remove(),document.documentElement.removeAttribute($o),document.documentElement.removeAttribute("data-ehx-mpv-zoom"),document.documentElement.style.removeProperty("--ehx-mpv-zoom")}}const ww="ehx-enh-quickfav",kw=`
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
`;function Ih(e){bt(ww,kw),Ud(document);const t=xs();let n=!1;const r=gt({placeholder:p("enh.favNote"),ariaLabel:p("enh.favNote")}),o=m("div",{className:"ehx-qf-grid"}),a=[];let i=null;const s=d=>{n=d;for(const h of a)h.disabled=d;c.disabled=d},l=async d=>{if(!n){s(!0);try{if(!(await E_({gid:e.gid,token:e.token,favcat:d,favnote:d==="favdel"?"":r.value.trim()})).ok){ke({title:p("enh.favFailed"),variant:"destructive"}),s(!1);return}const g=d==="favdel"?null:t[d]??`Favorites ${d}`;e.onUpdated?.(d,g),ke({title:g?`${p("enh.favSaved")}: ${g}`:p("enh.favSaved"),variant:"success"}),i?.close()}catch{ke({title:p("enh.favFailed"),variant:"destructive"}),s(!1)}}};t.forEach((d,h)=>{const g=m("span",{className:"ehx-qf-dot"});g.style.backgroundColor=_a[h]??"#71717a",g.setAttribute("aria-hidden","true");const b=m("button",{type:"button",className:"ehx-qf-cat",onClick:()=>{l(h)}},[g,m("span",{className:"ehx-qf-name",textContent:d})]);a.push(b),o.appendChild(b)});const c=ce({label:p("enh.favRemove"),variant:"destructive",size:"sm",onClick:()=>{l("favdel")}}),u=m("div",{},[o,m("div",{className:"ehx-qf-note"},[r])]);return i=hr({title:p("enh.favTitle"),size:"sm",content:u,footer:[c]}),i.open(),i}function Pw(){const e=document.getElementById("gdf"),t=document.getElementById("favoritelink");if(!e&&!t)return()=>{};const n=pt(location.href);if(!n)return()=>{};let r=null;const o=i=>{if(i.button!==0||i.ctrlKey||i.shiftKey||i.altKey||i.metaKey)return;const s=i.target;s&&(!s.closest("#favoritelink")&&!s.closest("#gdf")||(i.preventDefault(),i.stopImmediatePropagation(),r?.close(),r=Ih({gid:n.gid,token:n.token,onUpdated:(l,c)=>{const u=document.getElementById("favoritelink");u&&(u.textContent=c?` ${c}`:" Add to Favorites");const d=document.querySelector("#fav .i");d&&(l==="favdel"?(d.style.backgroundImage="",d.style.backgroundColor="",d.removeAttribute("title")):(d.style.backgroundColor=_a[l]??"",c&&(d.title=c)))}})))},a=e??t;return a.addEventListener("click",o,!0),()=>{a.removeEventListener("click",o,!0),r?.close(),r=null}}const Sw="ehx-enh-popups",zh="ehx-enh-popups-light",Rh="data-ehx-arch-btn",Cw=`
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
`,Ew=`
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
`;function Tw(e){return e?e.match(/popUp\(\s*['"]([^'"]+)['"]/)?.[1]??null:null}function $n(e){try{const t=new URL(e,location.href);return t.protocol!=="https:"&&t.protocol!=="http:"?null:t.toString()}catch{return null}}function Dh(e){return Nt(e)?Promise.resolve():navigator.clipboard?.writeText?navigator.clipboard.writeText(e):Promise.reject(new Error("Clipboard unavailable"))}function Lw(e){const t=document.createElement("a");t.href=e,t.target="_blank",t.rel="noopener noreferrer",t.setAttribute("download",""),document.body.appendChild(t),t.click(),t.remove()}function Oh(e){const n=(e.getAttribute("onclick")??"").match(/document\.location\s*=\s*['"]([^'"]+)['"]/);if(n?.[1]){const r=$n(n[1]);if(r)return r}return $n(e.getAttribute("href")??"")}function $w(e){try{const t=new URL(e,location.href),n=t.searchParams.get("gid"),r=t.searchParams.get("t");if(n&&r)return{gid:n,token:r,baseUrl:`${t.origin}/gallerytorrents.php?gid=${encodeURIComponent(n)}&t=${encodeURIComponent(r)}`}}catch{}return{gid:null,token:null,baseUrl:null}}function Fr(e,t,n){const r=n==="ok"?"ehx-pop-stat-v ehx-pop-seed--ok":n==="zero"?"ehx-pop-stat-v ehx-pop-seed--zero":"ehx-pop-stat-v";return m("div",{className:"ehx-pop-stat-cell"},[m("span",{className:"ehx-pop-stat-k",textContent:e}),m("span",{className:r,textContent:t,title:t})])}function Ur(e,t,n){return m("span",{className:n?"ehx-pop-pill --ok":"ehx-pop-pill"},[m("span",{textContent:e}),m("strong",{textContent:t})])}function Aw(e,t,n,r){const o=m("div",{className:"ehx-pop-list"}),a=pt(location.href)?.key??null,i=$w(n),s=i.gid&&i.token?`${i.gid}:${i.token}`:a,l=()=>{s&&Ir(s)},c=e.querySelector("#ett");if(c){const g=e.querySelector("#torrentinfo h1")?.textContent?.trim()||"Torrent",b=new Map;for(const I of Array.from(c.querySelectorAll("tr"))){const M=Array.from(I.querySelectorAll("td"));for(let D=0;D+1<M.length;D+=2){const W=M[D]?.textContent?.replace(/:\s*$/,"").trim().toLowerCase()??"",Y=M[D+1]?.textContent?.replace(/\s+/g," ").trim()??"";W&&Y&&b.set(W,Y)}}const f=Array.from(e.querySelectorAll('#torrentinfo a[href*=".torrent"]'));let x=null,v=null;for(const I of f){const M=(I.textContent??"").toLowerCase(),D=$n(I.getAttribute("href")??""),W=Oh(I);M.includes("redistributable")?v||(v=D||W):M.includes("personalized")?x||(x=W||D):x?v||(v=D||W):x=W||D}const w=x||v,k=(w?Ba(w):null)||(v?Ba(v):null),_=b.get("seeds")??"0",S=Number.parseInt(_,10)||0,P=[m("div",{className:"ehx-pop-torrent-name",textContent:g}),m("div",{className:"ehx-pop-stat-grid"},[Fr("Size",b.get("size")??"—"),Fr("Seeds",_,S>0?"ok":"zero"),Fr("DLers",b.get("dlers")??"0"),Fr("Posted",b.get("posted")??"—"),Fr("Uploader",b.get("uploader")??"—"),Fr("Completes",b.get("completes")??"0")])],C=e.querySelector("#etd")?.textContent?.trim()??"";C&&!/^no comments were given/i.test(C)&&P.push(m("div",{className:"ehx-pop-note",textContent:C}));const L=m("div",{className:"ehx-pop-actions"});if(w&&L.appendChild(ce({label:"Download .torrent",href:w,target:"_blank",variant:"default",size:"sm",onClick:l})),v&&v!==w&&L.appendChild(ce({label:"Redistributable",href:v,target:"_blank",variant:"outline",size:"sm",onClick:l})),t&&k&&L.appendChild(Vi({text:k,label:p("enh.magnet"),copiedLabel:p("common.copied"),variant:"outline",size:"sm",write:Dh})),P.push(L),v&&v!==w&&P.push(m("p",{className:"ehx-pop-hint",textContent:"Personalized tracks your stats · Redistributable is shareable"})),i.baseUrl||i.gid&&i.token){const I=m("div",{className:"ehx-pop-footer-links"});i.baseUrl&&r?I.appendChild(ce({label:"All gallery torrents",variant:"ghost",size:"sm",onClick:()=>r(i.baseUrl)})):I.appendChild(m("span")),i.gid&&i.token&&I.appendChild(ce({label:"Open gallery ↗",href:`${location.origin}/g/${i.gid}/${i.token}/`,target:"_blank",variant:"ghost",size:"sm"})),P.push(I)}return o.appendChild(m("div",{className:"ehx-pop-card"},P)),o}const u=e.querySelector("#torrentinfo h1")?.textContent?.trim();u&&o.appendChild(m("p",{className:"ehx-pop-subtitle",textContent:u}));const d=Array.from(e.querySelectorAll("#torrentinfo form")).filter(g=>g.querySelector("table a[href]")),h=d.length>0?d:Array.from(e.querySelectorAll("#torrentinfo table"));for(const g of h){const b=g.querySelector('a[href*=".torrent"]')??g.querySelector("a[href]");if(!b)continue;const f=Oh(b),x=b.textContent?.trim()||"Torrent",v=g.querySelector('input[name="gtid"]')?.value?.trim()??"",w=g.textContent?.replace(/\s+/g," ").trim()??"",k=Y=>w.match(Y)?.[1]?.trim()??null,_=k(/Size:\s*([0-9.]+\s*[KMGT]?i?B)/i),S=k(/Seeds:\s*(\d+)/i),P=k(/Peers:\s*(\d+)/i),C=k(/Downloads:\s*(\d+)/i),L=k(/Posted:\s*(\d{4}-\d{2}-\d{2}\s+\d{2}:\d{2})/i),I=k(/Uploader:\s*(\S+)/i),M=m("div",{className:"ehx-pop-pills"});_&&M.appendChild(Ur("Size",_)),S!==null&&M.appendChild(Ur("Seeds",S,(Number.parseInt(S,10)||0)>0)),P!==null&&M.appendChild(Ur("Peers",P)),C!==null&&M.appendChild(Ur("DLs",C)),I&&M.appendChild(Ur("By",I)),L&&M.appendChild(Ur("Posted",L));const D=m("div",{className:"ehx-pop-actions"});if(f&&(D.appendChild(ce({label:"Download .torrent",href:f,target:"_blank",variant:"default",size:"sm",onClick:l})),t)){const Y=Ba(f);Y&&D.appendChild(Vi({text:Y,label:p("enh.magnet"),copiedLabel:p("common.copied"),variant:"outline",size:"sm",write:Dh}))}if(v&&i.baseUrl&&r){const Y=`${i.baseUrl}&gtid=${encodeURIComponent(v)}`;D.appendChild(ce({label:"Details",variant:"ghost",size:"sm",onClick:()=>r(Y)}))}const W=f?m("a",{href:f,target:"_blank",rel:"noopener noreferrer",className:"ehx-pop-title",textContent:x,onclick:l}):m("div",{className:"ehx-pop-title",textContent:x});o.appendChild(m("div",{className:"ehx-pop-card"},[W,M.childNodes.length>0?M:null,D]))}if(o.querySelectorAll(".ehx-pop-card").length===0){const g=e.querySelector("#torrentinfo")?.textContent?.trim()||p("tracker.emptyTitle");o.appendChild(m("p",{className:"ehx-pop-muted",textContent:g}))}return o}function Bh(e,t,n){const r=m("div",{className:"ehx-pop-list"}),o=e.querySelector("#db")??e.body;if(!o)return r.appendChild(m("p",{className:"ehx-pop-muted",textContent:p("tracker.emptyTitle")})),r;const a=pt(t)?.key??pt(location.href)?.key??null,i=()=>{a&&Ir(a)},s=d=>/click here to start downloading|already|free|continue/i.test(d),l=async(d,h,g)=>{i();const b=$n(d.getAttribute("action")||t)??t,f=new URLSearchParams;for(const x of Array.from(d.querySelectorAll("input")))x.name&&((x.type==="radio"||x.type==="checkbox")&&!x.checked||x.type!=="submit"&&f.append(x.name,x.value));h&&f.append(h,g),n(m("div",{className:"ehx-pop-loading",textContent:p("ts.loading")}));try{const x=await ut({method:"POST",url:b,headers:{"Content-Type":"application/x-www-form-urlencoded"},data:f.toString(),priority:10}),v=cn(x.text);n(Bh(v,x.finalUrl||b,n))}catch{n(m("p",{className:"ehx-pop-muted",textContent:p("auth.msg.networkError")}))}};for(const d of Array.from(o.querySelectorAll("p"))){const h=d.textContent?.replace(/\s+/g," ").trim();if(!h)continue;const g=d.querySelector("a[href]");if(g){const b=$n(g.getAttribute("href")??"");if(b){r.appendChild(ce({label:g.textContent?.trim()||b,href:b,target:"_blank",variant:"default",size:"sm",onClick:i}));continue}}r.appendChild(m("p",{className:"ehx-pop-text",textContent:h}))}const c=Array.from(o.querySelectorAll("form"));if(c.length>0){const d=m("div",{className:"ehx-pop-arch-row"});for(const h of c){const g=m("div",{className:"ehx-pop-card"}),b=Array.from(h.querySelectorAll("strong, div")).map(w=>w.textContent?.replace(/\s+/g," ").trim()).filter((w,k,_)=>!!w&&w.length<120&&_.indexOf(w)===k).slice(0,3);for(const w of b)g.appendChild(m("span",{className:"ehx-pop-muted",textContent:w}));const f=m("div",{className:"ehx-pop-actions"}),x=Array.from(h.querySelectorAll('input[type="submit"]'));for(const w of x)f.appendChild(ce({label:w.value||p("enh.archive"),variant:"default",size:"sm",onClick:()=>{l(h,w.name,w.value)}}));const v=Array.from(h.querySelectorAll("a[href]"));for(const w of v){const k=$n(w.getAttribute("href")??"");k&&f.appendChild(ce({label:w.textContent?.trim()||"Open",href:k,target:"_blank",variant:"outline",size:"sm"}))}f.children.length>0&&(g.appendChild(f),d.appendChild(g))}d.children.length>0&&r.appendChild(d)}const u=Array.from(o.querySelectorAll("a[href]")).filter(d=>!d.closest("form")&&!d.closest("p"));for(const d of u){const h=$n(d.getAttribute("href")??"");if(!h)continue;const g=d.textContent?.trim()||h;/window\.close/i.test(d.getAttribute("onclick")??"")||r.appendChild(ce({label:g,href:h,target:"_blank",variant:s(g)?"default":"outline",size:"sm",onClick:i}))}if(r.children.length===0){const d=o.textContent?.replace(/\s+/g," ").trim()||p("tracker.emptyTitle");r.appendChild(m("p",{className:"ehx-pop-text",textContent:d}))}return r}function Mw(e,t){bt(Sw,Cw);let n=null,r=null;const o=[],a=()=>{n?.isConnected||(n=document.getElementById(zh),n||(n=document.createElement("style"),n.id=zh,n.textContent=Ew,(document.head??document.documentElement).appendChild(n)))},i=async(u,d,h)=>{r?.close();const g=m("div",{className:"ehx-pop-loading",textContent:p("ts.loading")}),b=hr({title:u,size:"md",content:g});r=b,b.open();const f=v=>{b.body.replaceChildren(v)},x=async v=>{f(m("div",{className:"ehx-pop-loading",textContent:p("ts.loading")}));try{const w=await ut({url:v,priority:10});if(!b.isOpen())return;const k=cn(w.text),_=w.finalUrl||v;f(h==="torrents"?Aw(k,t.copyMagnet,_,S=>{x(S)}):Bh(k,_,f))}catch{if(!b.isOpen())return;f(m("p",{className:"ehx-pop-muted",textContent:p("auth.msg.networkError")}))}};await x(d)},s=(u,d)=>{r?.close();const h=document.createElement("iframe");h.className="ehx-pop-iframe",h.src=d,h.setAttribute("loading","eager");const g=m("div",{className:"ehx-pop-frame-footer"},[ce({label:"Open in new tab",href:d,target:"_blank",variant:"outline",size:"sm"})]),b=m("div",{className:"ehx-pop-list"},[h,g]),f=hr({title:u,size:"lg",content:b});r=f,f.open()},l=u=>{if(u.button!==0||u.ctrlKey||u.shiftKey||u.altKey||u.metaKey)return;const h=u.target?.closest('a[onclick*="popUp("], a[href*="gallerytorrents.php"], a[href*="archiver.php"], a[href*="gallerypopups.php"]');if(!h||h.closest("#ehx-root"))return;const g=Tw(h.getAttribute("onclick"))||h.getAttribute("href");if(!g||g==="#")return;const b=$n(g);if(!b)return;const f=/archiver\.php/i.test(b),x=/gallerytorrents\.php/i.test(b),v=/gallerypopups\.php/i.test(b)&&/act=addfav/i.test(b);if(x){const w=h.textContent?.trim()??"";if(e==="galleryDetail"&&t.quickSingleTorrent&&/\(1\)\s*$/.test(w)){u.preventDefault(),u.stopImmediatePropagation(),ut({url:b,priority:10}).then(k=>{const S=cn(k.text).querySelector("#torrentinfo table a[href]"),P=$n(S?.getAttribute("href")??"");if(P){Lw(P);return}i(p("enh.torrents"),b,"torrents")}).catch(()=>{ke({title:p("auth.msg.networkError"),variant:"destructive"})});return}(t.betterPopups||t.copyMagnet)&&(u.preventDefault(),u.stopImmediatePropagation(),i(p("enh.torrents"),b,"torrents"));return}if(f&&t.betterPopups){u.preventDefault(),u.stopImmediatePropagation(),i(p("enh.archive"),b,"archive");return}if(v&&t.betterPopups){let w=0,k="";try{const _=new URL(b);w=Number.parseInt(_.searchParams.get("gid")??"",10)||0,k=_.searchParams.get("t")??""}catch{}if(!w||!k){const _=pt(location.href);if(!_)return;w=_.gid,k=_.token}u.preventDefault(),u.stopImmediatePropagation(),r?.close(),r=Ih({gid:w,token:k,onUpdated:(_,S)=>{const P=document.getElementById("favoritelink");P&&(P.textContent=S?` ${S}`:" Add to Favorites")}});return}if(t.betterPopups&&h.getAttribute("onclick")?.includes("popUp(")){u.preventDefault(),u.stopImmediatePropagation();const w=h.textContent?.trim()||"ExHentai";s(w,b)}};(t.betterPopups||t.copyMagnet||t.quickSingleTorrent)&&document.addEventListener("click",l,!0);const c=()=>{if(!t.betterPopups||e!=="galleryList"&&e!=="favorites")return;a();const u=Array.from(document.querySelectorAll(".gl1t"));for(const d of u){const h=d.querySelector(".gldown");if(!h||h.querySelector(`[${Rh}]`))continue;const g=d.querySelector('a[href*="/g/"]'),b=g?pt(g.href):null;if(!b)continue;const f=document.createElement("button");f.type="button",f.className="ehx-arch-btn",f.textContent=p("enh.archiveBtn"),f.title=p("enh.archive"),f.setAttribute("aria-label",p("enh.archive")),f.setAttribute(Rh,"1"),f.addEventListener("click",x=>{x.preventDefault(),x.stopPropagation(),!f.disabled&&(f.disabled=!0,ba([{gid:b.gid,token:b.token}]).then(v=>{const w=v.get(b.key);if(!w?.archiver_key){ke({title:p("auth.msg.networkError"),variant:"destructive"});return}const k=`${location.origin}/archiver.php?gid=${b.gid}&token=${encodeURIComponent(b.token)}&or=${encodeURIComponent(w.archiver_key)}`;i(p("enh.archive"),k,"archive")}).catch(()=>{ke({title:p("auth.msg.networkError"),variant:"destructive"})}).finally(()=>{f.disabled=!1}))}),h.appendChild(f),o.push(f)}};return c(),{bindCards:c,cleanup:()=>{document.removeEventListener("click",l,!0),r?.close(),r=null;for(const u of o)u.remove();o.length=0,n?.isConnected&&n.remove(),n=null}}}const Hh="ehx-torrent-table-style",Fh="data-ehx-tt-toggle",Pl="ehx-tt-col",Sl="ehx-tt-cell",Nw=`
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
`;function Uh(e,t){if(!e)return null;try{const n=new URL(e,t);return n.protocol!=="https:"&&n.protocol!=="http:"?null:n.toString()}catch{return null}}function Iw(e,t,n){const r=Array.from(e.querySelectorAll("#torrentinfo table a[href]"));if(r.length===0)return null;const o=n?.trim().toLowerCase()??"";let a=null;if(o&&(a=r.find(l=>{const c=(l.textContent??"").trim().toLowerCase();return c&&(c===o||c.includes(o)||o.includes(c))})??null),a||(a=r[0]??null),!a)return null;const i=a.getAttribute("href")??"",s=Uh(i,t);return s?{downloadUrl:s,magnet:Ba(s)}:null}function zw(e){return Nt(e)?Promise.resolve():navigator.clipboard?.writeText?navigator.clipboard.writeText(e):Promise.reject(new Error("Clipboard unavailable"))}function Rw(e){const t=document.createElement("a");t.href=e,t.target="_blank",t.rel="noopener noreferrer",t.setAttribute("download",""),document.body.appendChild(t),t.click(),t.remove()}function Dw(e){const t=document.querySelector("table.itg");if(!t||!location.pathname.startsWith("/torrents.php"))return{apply:()=>{},cleanup:()=>{}};let n=e.torrentTableActions;const r=new Map;let o=document.getElementById(Hh);o||(o=document.createElement("style"),o.id=Hh,o.textContent=Nw,(document.head??document.documentElement).appendChild(o));const a=(u,d)=>{const h=r.get(u);if(h)return h;const g=ut({url:u,priority:10}).then(b=>{const f=cn(b.text);return Iw(f,u,d)}).catch(()=>(r.delete(u),null));return r.set(u,g),g},i=()=>{t.querySelectorAll(`.${Pl}, .${Sl}`).forEach(u=>u.remove())},s=()=>{if(!n){i();return}const u=Array.from(t.querySelectorAll("tr"));for(const d of u){if(d.querySelector("th")){if(!d.querySelector(`.${Pl}`)){const _=document.createElement("th");_.className=Pl,_.textContent=p("enh.torrentColActions"),d.appendChild(_)}continue}if(d.querySelector(`.${Sl}`))continue;const h=d.querySelector('a[href*="gallerytorrents.php"]');if(!h)continue;const g=Uh(h.getAttribute("href")??"",location.href);if(!g)continue;const b=d.querySelector('a[href*="/g/"]'),f=pt(b?.href??"")?.key??null,x=h.textContent?.trim()??"",v=document.createElement("td");v.className=`itd ${Sl}`;const w=document.createElement("div");w.className="ehx-tt-actions";const k=document.createElement("button");if(k.type="button",k.className="ehx-tt-btn ehx-tt-btn--dl",k.textContent=p("enh.torrentDl"),k.title=p("enh.torrents"),k.addEventListener("click",_=>{if(_.preventDefault(),_.stopPropagation(),k.disabled)return;const S=k.textContent;k.disabled=!0,k.textContent="...",a(g,x).then(P=>{if(!P?.downloadUrl){ke({title:p("auth.msg.networkError"),variant:"destructive"});return}f&&Ir(f),Rw(P.downloadUrl)}).finally(()=>{k.disabled=!1,k.textContent=S})}),w.appendChild(k),e.copyMagnet){const _=document.createElement("button");_.type="button",_.className="ehx-tt-btn ehx-tt-btn--magnet",_.textContent=p("enh.magnet"),_.title=p("enh.copyMagnet"),_.addEventListener("click",S=>{if(S.preventDefault(),S.stopPropagation(),_.disabled)return;const P=_.textContent;_.disabled=!0,_.textContent="...",a(g,x).then(async C=>{if(!C?.magnet){ke({title:p("auth.msg.networkError"),variant:"destructive"});return}await zw(C.magnet),_.textContent="✓",ke({title:p("common.copied"),variant:"success",duration:1500}),setTimeout(()=>{_.isConnected&&(_.textContent=P)},1200)}).catch(()=>{ke({title:p("auth.msg.networkError"),variant:"destructive"})}).finally(()=>{_.disabled=!1,_.textContent==="..."&&(_.textContent=P)})}),w.appendChild(_)}v.appendChild(w),d.appendChild(v)}};let l=null;const c=document.querySelector("#torrentform p")??document.querySelector("#torrentform");if(c&&!document.querySelector(`[${Fh}="1"]`)){l=document.createElement("button"),l.type="button",l.className="ehx-tt-toggle",l.setAttribute(Fh,"1");const u=()=>{l&&(l.textContent=p("enh.torrentTableToggle"),l.dataset.active=n?"1":"0",l.setAttribute("aria-pressed",n?"true":"false"))};u(),l.addEventListener("click",()=>{n=!n,So({torrentTableActions:n}),u(),s()}),c.appendChild(l)}return s(),{apply:s,cleanup:()=>{i(),l?.remove(),o?.remove(),o=null}}}const Ow="ehx-enh-jump",Bw="ehx-enh-light",qh="dawnDate",jh="data-ehx-nav",Ao="ehx-kb-active",Hw='.gl1t a[href*="/g/"], .gl3c a[href*="/g/"], .gl3e a[href*="/g/"], .glname a[href*="/g/"], .glthumb a[href*="/g/"]',Fw=".gl1t, table.itg.gltc tr, table.itg.glte tr, table.itg.gltm tr",Uw=`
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
`,qw=`
.${Ao} {
  outline: 2px solid var(--ehx-primary, #3b82f6) !important;
  outline-offset: 2px !important;
}
`;function jw(e){if(!(e instanceof HTMLElement))return!1;const t=e.tagName;return t==="INPUT"||t==="TEXTAREA"||t==="SELECT"||e.isContentEditable}function Ww(){return new Date().toISOString().slice(0,10)}function Kw(e){const t=e.id||"";if(t.startsWith("ta_"))return t.slice(3).replace(/_/g," ").trim()||null;const r=(e.getAttribute("href")||"").match(/\/tag\/([^?#]+)/i);if(r?.[1])try{return decodeURIComponent(r[1].replace(/\+/g," ")).trim()||null}catch{return r[1].replace(/\+/g," ").trim()||null}return e.textContent?.trim()||null}function Wh(e){if(e==="next"){const n=document.querySelector("a#unext, a#dnext, .searchnav a#unext");if(n?.href)return n}else{const n=document.querySelector("a#uprev, a#dprev, .searchnav a#uprev");if(n?.href)return n}const t=document.querySelectorAll(".ptt, .ptb");for(const n of Array.from(t)){const r=Array.from(n.querySelectorAll("a[href]"));for(const o of r){const a=o.textContent?.trim()??"";if(e==="next"&&(a===">"||a==="Next >"||/^next/i.test(a))||e==="prev"&&(a==="<"||a==="< Prev"||/^prev/i.test(a)))return o}}return null}let qr=null;function Vw(e){const t=Fa(),n=[];let r=!1;(e.page==="favorites"||e.page==="uconfig")&&Ud(document),t.quickFavorite&&e.page==="galleryDetail"&&n.push(Pw());let o=null;if(t.betterPopups||t.copyMagnet||t.quickSingleTorrent){const d=Mw(e.page,t);o=d.bindCards,n.push(d.cleanup)}let a=null;if(e.page==="torrents"&&location.pathname.startsWith("/torrents.php")){const d=Dw(t);a=d.apply,n.push(d.cleanup)}let i=null;if(e.page==="galleryList"||e.page==="favorites"||e.page==="galleryDetail"){const d=wy(e.page);i=d.apply,n.push(d.cleanup)}if(t.thumbHoverPreview&&(e.page==="galleryList"||e.page==="favorites"||e.page==="galleryDetail")&&n.push(gw(t)),e.page==="galleryDetail"&&(t.commentUrlLinks||t.commentHideUsers.trim()||t.commentHideKeywords.trim()||t.alternativeRating)&&n.push(cw(t)),t.mpvEnhancer&&e.page==="mpv"&&n.push(yw()),t.japaneseTabTitle&&(e.page==="galleryDetail"||e.page==="mpv")){const d=document.title,g=document.getElementById("gj")?.textContent?.trim();if(g)document.title=g;else{const b=pt(location.href);b&&ba([{gid:b.gid,token:b.token}]).then(f=>{if(r)return;const x=f.get(b.key)?.title_jpn?.trim();x&&(document.title=x)}).catch(()=>{})}n.push(()=>{document.title=d})}if(t.improvedNavBar){const d=document.getElementById("nb");if(d){d.querySelectorAll(`[${jh}="1"]`).forEach(f=>f.remove());const h=[],g=(f,x,v=!1)=>{const w=document.createElement("div");w.setAttribute(jh,"1"),w.setAttribute("data-ehx-nav-ext","1");const k=document.createElement("a");k.href=x,k.textContent=f,v&&(k.target="_blank",k.rel="noopener noreferrer"),w.appendChild(k),d.appendChild(w),h.push(w)},b=e.site==="exhentai"?"ehentai":"exhentai";g(p(b==="ehentai"?"enh.switchEH":"enh.switchEX"),Ty(location.href,b)),e.site==="exhentai"&&(d.querySelector('a[href*="forums.e-hentai.org"]')||g(p("enh.forums"),"https://forums.e-hentai.org/",!0),d.querySelector('a[href*="ehwiki.org"]')||g(p("enh.wiki"),"https://ehwiki.org/",!0)),n.push(()=>{for(const f of h)f.remove()})}}if(t.jumpButtons){bt(Ow,Uw);const d=zt(),h=st("svg",{width:14,height:14,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor","stroke-width":2.2,"stroke-linecap":"round","stroke-linejoin":"round","aria-hidden":"true"},[st("path",{d:"M12 19V5"}),st("path",{d:"m5 12 7-7 7 7"})]),g=st("svg",{width:14,height:14,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor","stroke-width":2.2,"stroke-linecap":"round","stroke-linejoin":"round","aria-hidden":"true"},[st("path",{d:"M12 5v14"}),st("path",{d:"m19 12-7 7-7-7"})]),b=ce({label:"",variant:"secondary",size:"sm",className:"ehx-enh-jump-btn",ariaLabel:p("ap.top"),onClick:()=>{window.scrollTo({top:0,behavior:"smooth"})}});b.title=p("ap.top"),b.appendChild(h);const f=ce({label:"",variant:"secondary",size:"sm",className:"ehx-enh-jump-btn",ariaLabel:p("ap.bottom"),onClick:()=>{const v=Math.max(document.documentElement.scrollHeight,document.body?.scrollHeight??0);window.scrollTo({top:v,behavior:"smooth"})}});f.title=p("ap.bottom"),f.appendChild(g);const x=m("div",{className:"ehx-enh-jump"},[b,f]);d.appendChild(x),n.push(()=>x.remove())}const s=new Map,l=()=>{if(!t.openInNewTab)return;const d=Array.from(document.querySelectorAll(Hw));for(const h of d)s.has(h)||(s.set(h,{target:h.getAttribute("target"),rel:h.getAttribute("rel")}),h.setAttribute("target","_blank"),h.setAttribute("rel","noopener noreferrer"))};t.openInNewTab&&(l(),n.push(()=>{for(const[d,h]of s)h.target===null?d.removeAttribute("target"):d.setAttribute("target",h.target),h.rel===null?d.removeAttribute("rel"):d.setAttribute("rel",h.rel);s.clear()}));let c=()=>{};if(t.keyboardNav&&(e.page==="galleryList"||e.page==="favorites"||e.page==="galleryDetail")){const d=document.createElement("style");d.id=Bw,d.textContent=qw,(document.head??document.documentElement).appendChild(d);let h=[],g=-1;const b=()=>Array.from(document.querySelectorAll(Fw)).filter(w=>!!w.querySelector('a[href*="/g/"]'));c=()=>{h=b()},c();const f=()=>{for(const k of h)k.classList.remove(Ao);const w=document.querySelectorAll(`.${Ao}`);for(const k of Array.from(w))k.classList.remove(Ao)},x=w=>{if(h.length===0&&c(),h.length===0)return;f(),g=Math.max(0,Math.min(h.length-1,w));const k=h[g];k&&(k.classList.add(Ao),k.scrollIntoView({behavior:"smooth",block:"center"}))},v=w=>{if(!(w.ctrlKey||w.metaKey||w.altKey)&&!jw(w.target)){if(e.page==="galleryList"||e.page==="favorites"){if(w.key==="j"||w.key==="J"){w.preventDefault(),x(g<0?0:g+1);return}if(w.key==="k"||w.key==="K"){w.preventDefault(),x(g<0?0:g-1);return}}if(w.key==="ArrowLeft"){const k=Wh("prev");k?.href&&(w.preventDefault(),location.href=k.href)}else if(w.key==="ArrowRight"){const k=Wh("next");k?.href&&(w.preventDefault(),location.href=k.href)}}};document.addEventListener("keydown",v),n.push(()=>{document.removeEventListener("keydown",v),f(),d.remove()})}if(t.galleryTagSearch&&e.page==="galleryDetail"){const d=h=>{if(!h.altKey||h.button!==0)return;const b=h.target?.closest("#taglist a, .ehx-hero-tag");if(!b)return;const f=Kw(b);f&&(h.preventDefault(),h.stopImmediatePropagation(),location.href=`${location.origin}/?f_search=${encodeURIComponent(f)}`)};document.addEventListener("click",d,!0),n.push(()=>{document.removeEventListener("click",d,!0)})}if(t.collectDawnReward){const d=Ww();It(Po,qh,"")!==d&&(Ct(Po,qh,d),ut({method:"GET",url:"https://e-hentai.org/news.php",priority:1}).then(g=>{r||g.status<200||g.status>=300||/eventpane|It is the dawn of a new day|Hath/i.test(g.text)&&ke({title:p("enh.dawnCollected"),variant:"success"})}).catch(()=>{}))}const u=()=>{o?.(),a?.(),i?.(),l(),c()};return window.addEventListener("ehx:page-appended",u),n.push(()=>{window.removeEventListener("ehx:page-appended",u)}),()=>{r=!0;for(let d=n.length-1;d>=0;d--)try{n[d]?.()}catch{}}}const Gw={id:Po,name:()=>p("mod.gallery.enhancer.name"),description:()=>p("mod.gallery.enhancer.desc"),sites:["exhentai","ehentai"],pages:"any",defaultEnabled:!0,mount(e){qr?.();const t=Vw(e);qr=t,e.onCleanup(()=>{t(),qr===t&&(qr=null)})},unmount(){qr?.(),qr=null}},Yw=["gid","token","url","title","category","uploader","rating","pages","dateUploaded","dateFavorited","favcat","favcatTitle","favnote","thumbnail","tags"],Xw=/(\d+)\s+pages?\b/i,Jw=/Favorited:\s*(\d{4}-\d{2}-\d{2}(?:\s+\d{2}:\d{2})?)/i,Zw=/favcat=(\d)/i,Qw=/^Note:\s*/i,Kh=/^data:image\//i;function ek(e){return e.trim().replace(/\/+$/,"")}function tk(e){const n=(e.getAttribute("style")??"").match(/background-position\s*:\s*([^;]+)/i);if(n&&n[1])return n[1].trim();const r=e;return r.style&&typeof r.style.backgroundPosition=="string"?r.style.backgroundPosition:""}function nk(e){const t=e.querySelector("img");if(!t)return null;const n=t.getAttribute("data-src")?.trim()??"",r=t.getAttribute("src")?.trim()??"";return n&&!Kh.test(n)?n:r&&!Kh.test(r)?r:n||r||null}function rk(e,t){for(const n of t){const r=Array.from(e.querySelectorAll(n));for(const o of r){const i=(o.textContent??"").match(Xw);if(i&&i[1]){const s=Number.parseInt(i[1],10);if(Number.isFinite(s)&&s>=0)return s}}}return null}function ok(e){const t=e.querySelector('[id^="favorited_"]');if(t){const a=t.textContent?.trim()??"";if(a)return a}const o=(e.querySelector(".gl3e")?.textContent??e.textContent??"").match(Jw);return o&&o[1]?o[1].trim():null}function ak(e,t,n){const r=[t?.getAttribute("title"),e.querySelector(".glfav")?.getAttribute("title"),e.querySelector(".glfav")?.textContent,e.querySelector('[id^="posted_"]')?.getAttribute("title")];for(const o of r){const a=o?.trim();if(!a)continue;return{favcat:n.has(a)?n.get(a)??null:null,favcatTitle:a}}return{favcat:null,favcatTitle:null}}function ik(e){const t=e.querySelector('.glfnote, [id^="favnote_"]');return t&&(t.textContent??"").trim().replace(Qw,"").trim()||null}function sk(e){const t={},n=Array.from(e.querySelectorAll(".gt, .gtl"));for(const r of n){const o=(r.getAttribute("title")||r.getAttribute("data-tag")||r.textContent||"").trim();if(!o)continue;const a=o.indexOf(":"),i=a>0?o.slice(0,a).trim().toLowerCase():"misc",s=a>0?o.slice(a+1).trim():o;if(!s)continue;const l=t[i]??(t[i]=[]);l.includes(s)||l.push(s)}return t}function lk(e,t,n,r){const o=e.querySelector('a[href*="/g/"]');if(!o)return null;const a=o.getAttribute("href")??"",i=pt(a);if(!i)return null;const l=(e.querySelector(".glink")?.textContent??o.getAttribute("title")??o.textContent??"").trim(),c=(e.querySelector(".cn, .cs")?.textContent??"").trim(),u=e.querySelector('[id^="posted_"]'),d=u?.textContent?.trim()||null,h=ok(e),b=e.querySelector('a[href*="/uploader/"]')?.textContent?.trim()||null,f=e.querySelector(".ir"),x=f?Bd(tk(f)):null,{favcat:v,favcatTitle:w}=ak(e,u,t),k=ik(e),_=nk(e),S=rk(e,r),P=sk(e);return{gid:i.gid,token:i.token,url:`${n}/g/${i.gid}/${i.token}/`,title:l,dateUploaded:d,dateFavorited:h,category:c,uploader:b,rating:x,favcat:v,favcatTitle:w,favnote:k,thumbnail:_,pages:S,tags:P}}function Vh(e,t){const n=new Map;return t&&t.forEach((o,a)=>{const i=o.trim();i&&a>=0&&a<=9&&n.set(i,a)}),Array.from(e.querySelectorAll(".ido > .nosel > .fp")).forEach((o,a)=>{const s=(o.getAttribute("onclick")??"").match(Zw);let l=null;if(s&&s[1]?l=Number.parseInt(s[1],10):a<10&&!/show\s+all/i.test(o.textContent??"")&&(l=a),l===null||l<0||l>9)return;const c=Array.from(o.querySelectorAll("div")),u=(c.length>0?c[c.length-1]?.textContent:o.textContent)?.trim();u&&n.set(u,l)}),n}function Gh(e,t,n){const r=ek(n),o=Vl(e);let a=[],i=[".gl3e div",".gl4c div",".gl5t div",".gl4m div"];o==="t"?(a=Array.from(e.querySelectorAll("div.itg.gld > div.gl1t")),i=[".gl5t div",".gl5t",".gl6t div","div"]):o==="e"?(a=Array.from(e.querySelectorAll("table.itg.glte tr")),i=[".gl3e div",".gl3e","td.gl2e div"]):o==="l"?(a=Array.from(e.querySelectorAll("table.itg.gltc tr")),i=[".gl4c div",".gl4c","td.gl4c"]):o==="m"||o==="p"?(a=Array.from(e.querySelectorAll("table.itg.gltm tr")),i=[".gl4m div",".gl4m","td.gl4m","td"]):a=Array.from(e.querySelectorAll("div.itg.gld > div.gl1t, table.itg tr"));const s=[];for(const l of a){const c=lk(l,t,r,i);c&&s.push(c)}return s}function Yh(e,t){const n=['.searchnav a[href*="next="]',"#dnext","#unext"];for(const r of n){const o=e.querySelector(r);if(!o)continue;const a=o.getAttribute("href")?.trim()??"";if(!(!a||a==="#"||/^javascript:/i.test(a)))try{const i=new URL(a,t).href;if(i===t)continue;return i}catch{continue}}return null}function Cl(e,t){return e.map(n=>t?`${n.url} - ${n.title}`:n.url).join(`
`)}function ck(e,t){return JSON.stringify({source_script:"exhentai-suite",source_site:t,date_generated:new Date().toISOString(),count:e.length,favorites:e},null,2)}function Tt(e){if(e==null)return"";const t=String(e);return/[",\r\n]/.test(t)?`"${t.replace(/"/g,'""')}"`:t}function dk(e){const t=[];for(const[n,r]of Object.entries(e))for(const o of r)t.push(n?`${n}:${o}`:o);return t.join("; ")}function uk(e){const t=[Yw.join(",")];for(const n of e)t.push([Tt(n.gid),Tt(n.token),Tt(n.url),Tt(n.title),Tt(n.category),Tt(n.uploader),Tt(n.rating),Tt(n.pages),Tt(n.dateUploaded),Tt(n.dateFavorited),Tt(n.favcat),Tt(n.favcatTitle),Tt(n.favnote),Tt(n.thumbnail),Tt(dk(n.tags))].join(","));return t.join(`\r
`)}function El(e,t,n){const r=new Blob([t],{type:n}),o=URL.createObjectURL(r),a=document.createElement("a");a.href=o,a.download=e,a.style.display="none",document.body.appendChild(a);try{a.click()}finally{a.remove(),window.setTimeout(()=>URL.revokeObjectURL(o),1e3)}}const Tl=10,pk=1500,hk=15e3;function fk(){try{const e=window,t=e.AudioContext??e.webkitAudioContext;if(!t)return null;const n=new t,r=n.createOscillator(),o=n.createGain();return o.gain.value=0,r.connect(o),o.connect(n.destination),r.start(),n.state==="suspended"&&n.resume().catch(()=>{}),{stop:()=>{try{r.stop()}catch{}try{r.disconnect(),o.disconnect()}catch{}n.close().catch(()=>{})}}}catch{return null}}function Xh(e,t){return e<=0||t.aborted?Promise.resolve():new Promise(n=>{const r=window.setTimeout(()=>{t.removeEventListener("abort",o),n()},e),o=()=>{window.clearTimeout(r),t.removeEventListener("abort",o),n()};t.addEventListener("abort",o,{once:!0})})}function Jh(e,t,n){let r=0;for(const o of n)t.has(o.gid)||(t.add(o.gid),e.push(o),r+=1);return r}async function gk(e,t,n,r,o){let a=new Error("Request failed");for(let i=1;i<=Tl;i+=1){if(r.aborted)throw new Error("Aborted");if(Et())throw new ln(oo());try{const s=await ut({method:"GET",url:e,priority:3,timeout:25e3});if(s.status>=200&&s.status<300)return{text:s.text,finalUrl:s.finalUrl||e};a=new Error(`HTTP ${s.status}`)}catch(s){if(s instanceof ln)throw s;a=s instanceof Error?s:new Error("Request failed")}if(r.aborted)throw new Error("Aborted");if(i<Tl){const s=Math.min(hk,pk*i);o({phase:"retrying",page:t,itemsCount:n,addedOnPage:0,currentUrl:e,message:`Retry ${i}/${Tl} after ${a.message} (waiting ${Math.round(s/1e3)}s)`}),await Xh(s,r)}}throw a}async function mk(e){const{startUrl:t,delayMs:n,hideTable:r,signal:o,onProgress:a,onItems:i}=e,s=[],l=new Set,c=new Set([t]);let u=location.origin;try{u=new URL(t).origin}catch{}let d=null,h="";r&&(d=document.querySelector("table.itg, div.itg.gld"),d&&(h=d.style.display,d.style.display="none"));const g=fk();try{let b=Vh(document,xs()),f=1;const x=Gh(document,b,u),v=Jh(s,l,x);if(i?.(s),a({phase:"running",page:f,itemsCount:s.length,addedOnPage:v,currentUrl:t,message:`Page ${f}: parsed ${v} items (total ${s.length})`}),o.aborted)return a({phase:"stopped",page:f,itemsCount:s.length,addedOnPage:0,currentUrl:t,message:`Stopped at page ${f} (${s.length} items)`}),s;let w=Yh(document,t);for(;w&&!o.aborted&&!(c.has(w)||(c.add(w),await Xh(n+Math.floor(Math.random()*400),o),o.aborted));){const k=f+1;let _;try{_=await gk(w,k,s.length,o,a)}catch(L){if(o.aborted)break;const I=L instanceof Error?L.message:"Request failed";return a({phase:"error",page:k,itemsCount:s.length,addedOnPage:0,currentUrl:w,message:`Failed on page ${k}: ${I}`}),s}if(o.aborted)break;const S=cn(_.text);b.size===0&&(b=Vh(S,xs()));const P=Gh(S,b,u),C=Jh(s,l,P);if(f=k,i?.(s),a({phase:"running",page:f,itemsCount:s.length,addedOnPage:C,currentUrl:_.finalUrl,message:`Page ${f}: parsed ${C} items (total ${s.length})`}),P.length===0)break;w=Yh(S,_.finalUrl)}return o.aborted?a({phase:"stopped",page:f,itemsCount:s.length,addedOnPage:0,currentUrl:w??t,message:`Stopped at page ${f} (${s.length} items)`}):a({phase:"done",page:f,itemsCount:s.length,addedOnPage:0,currentUrl:t,message:`Completed ${f} pages (${s.length} items)`}),s}finally{g?.stop(),d&&(d.style.display=h)}}const xk="ehx-fav-export",_k=/[?&](page|prev|next|jump)=/i,bk=`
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
`;let Un=null,rn=null,Mo=null;function Ll(){Mo!==null&&(window.clearTimeout(Mo),Mo=null)}function $l(e){const t=ft(),n=new Date().toISOString().slice(0,19).replace(/[:T]/g,"-");return`${t}-favorites-${n}.${e}`}function vk(){const e=new Date,t=String(e.getHours()).padStart(2,"0"),n=String(e.getMinutes()).padStart(2,"0"),r=String(e.getSeconds()).padStart(2,"0");return`${t}:${n}:${r}`}function Zh(){if(Ll(),rn&&(rn.abort(),rn=null),Un){const e=Un;Un=null,e.isOpen()&&e.close()}}function Xa(){if(Un&&Un.isOpen())return;Vn({mode:"adopted"}),bt(xk,bk);let e=[],t=!0,n=!1;const o=_k.test(location.search)?ud({variant:"warning",title:p("fav.warnOffset")}):null,a=ce({label:p("fav.start"),variant:"default",size:"sm"}),i=qc({className:"ehx-favexp-select",ariaLabel:p("fav.delay"),value:"2000",options:[{value:"1500",label:"1500 ms"},{value:"2000",label:"2000 ms"},{value:"3000",label:"3000 ms"},{value:"5000",label:"5000 ms"}]}),s=et({id:"ehx-favexp-hide-table",checked:!1,ariaLabel:p("fav.hideTable")}),l=m("label",{className:"ehx-favexp-switch-label"},[s,m("span",{textContent:p("fav.hideTable")})]),c=Cm({value:0,max:100,ariaLabel:p("fav.title")}),u=m("span",{textContent:p("fav.idle")}),d=m("span",{textContent:`0 ${p("fav.pages")} / 0 ${p("fav.items")}`}),h=m("div",{className:"ehx-favexp-log"});h.setAttribute("role","log"),h.setAttribute("aria-live","polite");const g=In({rows:10,readOnly:!0,resize:"vertical",className:"ehx-favexp-preview",placeholder:p("fav.idle"),ariaLabel:p("fav.title")}),b=ce({label:p("fav.toggleTitles"),variant:"outline",size:"sm",disabled:!0}),f=ce({label:p("common.copy"),variant:"secondary",size:"sm",disabled:!0}),x=ce({label:p("fav.downloadTxt"),variant:"default",size:"sm",disabled:!0}),v=ce({label:p("fav.downloadJson"),variant:"default",size:"sm",disabled:!0}),w=ce({label:p("fav.downloadCsv"),variant:"default",size:"sm",disabled:!0});function k(W){const Y=m("div",{className:"ehx-favexp-log-line",textContent:`[${vk()}] ${W}`});h.appendChild(Y),h.scrollTop=h.scrollHeight}function _(){const W=e.length>0;g.value=W?Cl(e,t):"",b.disabled=!W,f.disabled=!W,x.disabled=!W,v.disabled=!W,w.disabled=!W}function S(W){n=W,i.disabled=W,s.disabled=W,a.textContent="",a.appendChild(m("span",{textContent:p(W?"fav.stop":"fav.start")})),a.className=W?"ehx-ui-btn ehx-ui-btn--destructive ehx-ui-btn--size-sm":"ehx-ui-btn ehx-ui-btn--default ehx-ui-btn--size-sm"}function P(W){d.textContent=`${W.page} ${p("fav.pages")} / ${W.itemsCount} ${p("fav.items")}`,k(W.message),W.phase==="running"||W.phase==="retrying"?(u.textContent=`${p("fav.running")}...`,mr(c,null)):W.phase==="done"?(u.textContent=p("fav.done"),mr(c,W.itemsCount>0?100:0),W.itemsCount===0&&k(p("fav.noHits"))):W.phase==="stopped"?(u.textContent=p("fav.stopped"),mr(c,0)):W.phase==="error"&&(u.textContent=W.message,mr(c,0))}function C(){if(n)return;e=[],h.textContent="",_();const W=new AbortController;rn=W,S(!0),mr(c,null);const Y=Number.parseInt(i.value,10),de=Number.isFinite(Y)?Y:1500,X=ta(s);mk({startUrl:location.href,delayMs:de,hideTable:X,signal:W.signal,onProgress:P,onItems:Q=>{e=Q.slice(),_()}}).finally(()=>{rn===W&&(rn=null),S(!1)})}function L(){rn&&rn.abort()}a.addEventListener("click",()=>{n?L():C()}),b.addEventListener("click",()=>{t=!t,_()}),f.addEventListener("click",()=>{if(e.length===0)return;Nt(Cl(e,t))&&(ke({title:p("common.copied"),duration:2e3}),Ll(),f.textContent="",f.appendChild(m("span",{textContent:p("common.copied")})),Mo=window.setTimeout(()=>{Mo=null,f.textContent="",f.appendChild(m("span",{textContent:p("common.copy")}))},1500))}),x.addEventListener("click",()=>{e.length!==0&&El($l("txt"),Cl(e,t),"text/plain;charset=utf-8")}),v.addEventListener("click",()=>{e.length!==0&&El($l("json"),ck(e,ft()),"application/json;charset=utf-8")}),w.addEventListener("click",()=>{e.length!==0&&El($l("csv"),uk(e),"text/csv;charset=utf-8")});const I=m("div",{className:"ehx-favexp-stack"},[o,m("div",{className:"ehx-favexp-controls"},[a,m("div",{className:"ehx-favexp-field"},[m("span",{textContent:p("fav.delay")}),i]),l]),c,m("div",{className:"ehx-favexp-status"},[u,d]),h,g]),M=m("div",{className:"ehx-favexp-footer"},[b,m("div",{className:"ehx-favexp-footer-spacer"}),f,x,v,w]),D=hr({title:p("fav.title"),size:"lg",content:I,footer:[M],onClose:()=>{Ll(),rn&&(rn.abort(),rn=null),Un===D&&(Un=null)}});Un=D,D.open()}function yk(e){document.querySelectorAll('[data-ehx-fav-export="1"]').forEach(r=>{const o=r.querySelector(".fp:not(:has(.i))");o&&r.parentNode&&r.parentNode.insertBefore(o,r),r.remove()});const t=document.querySelector(".ido > .nosel");if(t){const r=t.querySelector(".fp:not(:has(.i))"),o=document.createElement("button");if(o.type="button",o.className="ehx-fav-export-btn",o.dataset.ehxFavExportBtn="1",o.textContent=p("fav.exportBtn"),o.addEventListener("click",a=>{a.preventDefault(),Xa()}),r&&r.parentNode){const a=document.createElement("div");a.className="ehx-fav-nosel-actions",a.dataset.ehxFavExport="1",r.parentNode.insertBefore(a,r),a.appendChild(r),a.appendChild(o),e.onCleanup(()=>{a.parentNode&&a.parentNode.insertBefore(r,a),a.remove()});return}o.dataset.ehxFavExport="1",t.appendChild(o),e.onCleanup(()=>{o.remove()});return}const n=document.querySelector(".ido > .nosel");if(n){Vn({mode:"adopted"});const r=ce({label:p("fav.exportBtn"),size:"sm",variant:"outline",onClick:()=>Xa()}),o=Xr([r],{theme:"dark"});o.dataset.ehxFavExport="1",o.style.display="inline-flex",o.style.margin="4px",n.appendChild(o),e.onCleanup(()=>{o.remove()})}}const wk={id:"favorites.export",name:()=>p("mod.favorites.export.name"),description:()=>p("mod.favorites.export.desc"),sites:["exhentai","ehentai"],pages:["favorites"],defaultEnabled:!0,mount(e){yk(e),e.onCleanup(()=>{Zh()})},unmount(){Zh()},menuCommands(){return[{id:"favorites.export.open",label:()=>p("fav.exportBtn"),action:Xa}]}},Ja="data-ehx-reader-btn";function kk(e){return e.button!==0||e.ctrlKey||e.metaKey||e.shiftKey||e.altKey||e.defaultPrevented}function Pk(){const e=Array.from(document.querySelectorAll("script"));for(const t of e){const n=t.textContent||"";if(!n.includes("showkey"))continue;const r=yo(n);if(r.showkey)return r.showkey}return null}function Sk(e){document.querySelectorAll(`[${Ja}="1"]`).forEach(s=>s.remove());const t=pt(location.href);if(!t)return;let n=null;const r=()=>{if(n)return n;const s=np(document,location.href),l=rp(document),c=Rs(document,location.href);return n=Bs({gid:t.gid,token:t.token,pages:s,totalPages:l,nextThumbPageUrl:c,cacheImages:Zt().cacheImages}),n},o=(s,l)=>{const c=r();if(c.pages.length===0)return;const u=Zt();Js({resolver:c,startIndex:s,galleryKey:t.key,settings:u,origin:l?(d,h)=>{const g=h.data;return g&&document.querySelector(`#gdt a[href*="/s/${g.imgkey}/"] img`)||l}:void 0})},a=document.getElementById("gd2")||document.getElementById("gdo");if(a){const s=za(t.key),l=s?.lastPage&&s.lastPage>1?s.lastPage:0,c=document.createElement("button");c.type="button",c.setAttribute(Ja,"1"),c.textContent=l?`${p("reader.resumeBtn")} ${l}`:p("reader.openBtn"),c.style.cssText="margin: 6px 6px 0 0; padding: 4px 12px; font-size: 12px; font-weight: 600; cursor: pointer; border-radius: 6px; border: 1px solid var(--ehx-border, #52525b); background: var(--ehx-primary, #f4f4f5); color: var(--ehx-primary-foreground, #09090b);",c.addEventListener("click",u=>{u.preventDefault();const d=r();if(l>0){const h=d.pages.findIndex(g=>g.page===l);o(h>=0?h:0)}else o(0)}),a.appendChild(c),e.onCleanup(()=>c.remove())}const i=document.getElementById("gdt");if(i){const s=l=>{if(kk(l)||!Zt().interceptThumbs)return;const d=l.target?.closest('a[href*="/s/"]');if(!d||!i.contains(d))return;const h=Mr(d.href);if(!h)return;const b=r().pages.findIndex(f=>f.page===h.page);b<0||(l.preventDefault(),o(b,d.querySelector("img")||d))};i.addEventListener("click",s),e.onCleanup(()=>i.removeEventListener("click",s))}}function Ck(e){if(document.querySelectorAll(`[${Ja}="1"]`).forEach(o=>o.remove()),document.querySelector(".ehx-sp-header"))return;const t=Mr(location.href);if(!t)return;const n=document.getElementById("i2")||document.getElementById("i1");if(!n)return;const r=document.createElement("button");r.type="button",r.setAttribute(Ja,"1"),r.textContent=p("reader.lightboxBtn"),r.style.cssText="margin: 4px 0 6px; padding: 3px 10px; font-size: 12px; font-weight: 600; cursor: pointer; border-radius: 6px; border: 1px solid var(--ehx-border, #52525b); background: var(--ehx-secondary, #27272a); color: var(--ehx-foreground, #fafafa);",r.addEventListener("click",o=>{o.preventDefault();const a=document.getElementById("img"),i=yo(document.documentElement.innerHTML||""),s={page:t.page,imgkey:t.imgkey,gid:t.gid,pageUrl:location.href,resolvedSrc:a?.currentSrc||a?.src||i.src||void 0,nl:i.nl||void 0,fullImgUrl:i.fullImgUrl||void 0},l=Bs({gid:t.gid,pages:[s],totalPages:1,nextThumbPageUrl:null,initialShowkey:Pk()||i.showkey,cacheImages:Zt().cacheImages});Js({resolver:l,startIndex:0,galleryKey:null,origin:a||void 0,settings:Zt()})}),n.appendChild(r),e.onCleanup(()=>r.remove())}const Ek={id:Ea,name:()=>p("mod.gallery.reader.name"),description:()=>p("mod.gallery.reader.desc"),sites:["exhentai","ehentai"],pages:["galleryDetail","reader"],defaultEnabled:!0,mount(e){e.page==="galleryDetail"?Sk(e):e.page==="reader"&&Ck(e),e.onCleanup(()=>{Xs()})},unmount(){Xs()}},Qh="app.shell",Tk={id:Qh,name:()=>p("mod.app.shell.name"),description:()=>p("mod.app.shell.desc"),sites:["exhentai","ehentai"],pages:"any",defaultEnabled:!0,persistent:!0,after:["auth"],mount(e){const t=d_();e.onCleanup(()=>{t()})}},jt="search.tagSuggest",No="cache",ef="settings",tf=1440*60*1e3,Lk=150,nf={showChips:!0,cacheTtlDays:1};function rf(e){if(!e||typeof e!="object"||Array.isArray(e))return{};const t={};for(const[n,r]of Object.entries(e))typeof r=="string"&&/^#[0-9a-f]{6}$/i.test(r.trim())&&(t[n.toLowerCase()]=r.trim());return t}function of(e){return typeof e!="number"||!Number.isFinite(e)?nf.cacheTtlDays:Math.max(1,Math.min(365,Math.round(e)))}function qn(){const e=It(jt,ef,{});return{showChips:typeof e?.showChips=="boolean"?e.showChips:nf.showChips,cacheTtlDays:of(e?.cacheTtlDays),colors:rf(e?.colors)}}function Za(e){const t=qn(),n={showChips:typeof e.showChips=="boolean"?e.showChips:t.showChips,cacheTtlDays:e.cacheTtlDays!==void 0?of(e.cacheTtlDays):t.cacheTtlDays,colors:e.colors!==void 0?rf(e.colors):t.colors};return Ct(jt,ef,n),n}function Al(){return qn().cacheTtlDays*tf}let Io=null;function $k(e){let t=e;if(typeof t=="string")try{t=JSON.parse(t)}catch{return[]}if(!t||typeof t!="object"||!("tags"in t))return[];const n=t.tags;if(!n||typeof n!="object"||Array.isArray(n))return[];const r=[];for(const[o,a]of Object.entries(n)){if(!a||typeof a!="object")continue;const i=a;if(typeof i.tn!="string"||i.tn.length===0)continue;const s=typeof i.ns=="string"?i.ns:"",l={id:o,ns:s,tn:i.tn};typeof i.mid=="number"&&Number.isFinite(i.mid)&&(l.mid=i.mid),typeof i.mns=="string"&&i.mns.length>0&&(l.mns=i.mns),typeof i.mtn=="string"&&i.mtn.length>0&&(l.mtn=i.mtn),r.push(l)}return r}function Ml(e,t){if(Io)return Io;const n=It(jt,No,{}),r=new Map;if(n&&typeof n=="object")for(const[o,a]of Object.entries(n))a&&typeof a=="object"&&typeof a.ts=="number"&&Array.isArray(a.items)&&e-a.ts<t&&r.set(o,a);return af(r),Io=r,r}function af(e){for(;e.size>Lk;){const t=e.keys().next().value;if(t===void 0)break;e.delete(t)}}function Ak(e){const t={};for(const[n,r]of e.entries())t[n]=r;Ct(jt,No,t)}function Mk(){Io=new Map,Ct(jt,No,{})}function Nk(e){const t=Date.now(),n=qn().cacheTtlDays*tf,r=It(jt,No,{});let o=0;const a={};if(r&&typeof r=="object")for(const[i,s]of Object.entries(r))s&&typeof s=="object"&&typeof s.ts=="number"&&Array.isArray(s.items)&&t-s.ts<n?a[i]=s:o+=1;return Io=null,Ct(jt,No,a),o}function sf(){const e=Date.now(),t=Al(),n=Ml(e,t);let r=0;for(const o of n.values())e-o.ts<t&&(r+=1);return r}function Ik(e,t=Al()){const n=e.trim().toLowerCase();if(n.length<2)return!1;const r=Date.now(),a=Ml(r,t).get(n);return!!(a&&r-a.ts<t)}function zk(e=ft()){return e==="exhentai"?"https://exhentai.org/api.php":"https://api.e-hentai.org/api.php"}async function Rk(e,t){const n=e.trim().toLowerCase();if(n.length<2)return[];const r=t?.ttlMs??Al(),o=Date.now(),a=Ml(o,r);if(!t?.bypassCache){const c=a.get(n);if(c&&o-c.ts<r)return a.delete(n),a.set(n,c),[...c.items];c&&a.delete(n)}const i=zk(t?.site),s=await ut({method:"POST",url:i,headers:{"Content-Type":"application/json"},data:JSON.stringify({method:"tagsuggest",text:n}),kind:"api",priority:9});if(s.status<200||s.status>=300)throw new Error(`Tag suggest request failed with HTTP ${s.status}`);const l=$k(s.text);return a.delete(n),a.set(n,{ts:o,items:l}),af(a),Ak(a),l}const Qa="bookmarks",ei=50;function zo(e){return e.trim().toLowerCase()}function jr(e){return e.trim().toLowerCase()}function lf(e){return e==="-"||e==="~"?e:""}function lr(e,t){return`${zo(e)}:${jr(t)}`}function Wr(){const e=It(jt,Qa,[]);if(!Array.isArray(e))return[];const t=new Set,n=[];for(const r of e){if(!r||typeof r!="object")continue;const o=r;if(typeof o.tn!="string"||o.tn.trim().length===0)continue;const a=typeof o.ns=="string"?zo(o.ns):"",i=jr(o.tn),s=lr(a,i);if(t.has(s))continue;t.add(s);const l=lf(o.operator),c=typeof o.qualifier=="string"?o.qualifier.trim().toLowerCase():"";if(n.push({ns:a,tn:i,addedAt:typeof o.addedAt=="number"?o.addedAt:0,...l?{operator:l}:{},...c?{qualifier:c}:{}}),n.length>=ei)break}return n}function Dk(e,t){const n=lr(e,t);return Wr().some(r=>lr(r.ns,r.tn)===n)}function Nl(e,t,n){const r=zo(e),o=jr(t);if(!o)return!1;const a=lr(r,o),i=Wr(),s=i.findIndex(d=>lr(d.ns,d.tn)===a);if(s>=0){const d=[...i.slice(0,s),...i.slice(s+1)];return Ct(jt,Qa,d),!1}const l=lf(n?.operator),c=n?.qualifier?.trim().toLowerCase()??"",u=[{ns:r,tn:o,addedAt:Date.now(),...l?{operator:l}:{},...c?{qualifier:c}:{}},...i].slice(0,ei);return Ct(jt,Qa,u),!0}function Ok(){const e=Wr().map(({ns:t,tn:n,operator:r,qualifier:o})=>({ns:t,tn:n,...r?{operator:r}:{},...o?{qualifier:o}:{}}));return JSON.stringify(e,null,2)}function Bk(e){let t;try{t=JSON.parse(e)}catch{return 0}if(!Array.isArray(t))return 0;const n=Wr(),r=new Set(n.map(s=>lr(s.ns,s.tn))),o=[...n],a=Date.now();let i=0;for(const s of t){if(o.length>=ei)break;let l="",c="";if(typeof s=="string"){const d=s.trim();if(!d)continue;const h=d.indexOf(":");h>=0?(l=zo(d.slice(0,h)),c=jr(d.slice(h+1))):c=jr(d)}else if(s&&typeof s=="object"){const d=s;if(typeof d.tn!="string")continue;l=typeof d.ns=="string"?zo(d.ns):"",c=jr(d.tn)}else continue;if(!c)continue;const u=lr(l,c);r.has(u)||(r.add(u),o.push({ns:l,tn:c,addedAt:a}),i+=1)}return i>0&&Ct(jt,Qa,o.slice(0,ei)),i}const Hk={a:"artist",c:"character",co:"cosplayer",f:"female",g:"group",l:"language",m:"male",x:"mixed",mix:"mixed",o:"other",p:"parody",r:"reclass",t:"temp",mis:"temp"},Fk=new Set(["artist","character","cosplayer","female","group","language","male","mixed","other","parody","reclass","temp"]),Uk={tg:"tag",wk:"weak",tt:"title",ti:"title",up:"uploader",upd:"uploaduid",gd:"gid",cm:"comment",fv:"favnote",fav:"favnote"},qk=new Set(["tag","weak","title","uploader","uploaduid","gid","comment","favnote"]);function jk(e){const t=e.toLowerCase(),n=Hk[t];return n||(Fk.has(t)?t:null)}function Wk(e){const t=e.toLowerCase(),n=Uk[t];return n||(qk.has(t)?t:null)}function cf(e){const t=e.trim().toLowerCase();return t===""||t==="tag"||t==="weak"}function Kk(e){return e===""?"-":e==="-"?"~":""}function Vk(e){let t=e,n=!1;return t.endsWith("$")&&(n=!0,t=t.slice(0,-1)),t.startsWith('"')&&(t=t.slice(1)),t.endsWith('"')&&(t=t.slice(0,-1)),t.endsWith("$")&&(n=!0,t=t.slice(0,-1)),{term:t,exact:n}}function df(e){const t=[],n=e.length;let r=0;for(;r<n;){for(;r<n&&/\s/.test(e.charAt(r));)r+=1;if(r>=n)break;const o=r;let a=!1;for(;r<n;){const i=e.charAt(r);if(i==='"')a=!a,r+=1;else{if(!a&&/\s/.test(i))break;r+=1}}t.push({start:o,end:r})}return t}function uf(e){let t="",n=e;n.startsWith("-")?(t="-",n=n.slice(1)):n.startsWith("~")&&(t="~",n=n.slice(1));let r="",o=n.indexOf(":"),a=n.indexOf('"');if(o>0&&(a===-1||o<a)){const c=n.slice(0,o),u=Wk(c);u&&(r=u,n=n.slice(o+1))}let i="";if(cf(r)&&(o=n.indexOf(":"),a=n.indexOf('"'),o>0&&(a===-1||o<a))){const c=n.slice(0,o),u=jk(c);u&&(i=u,n=n.slice(o+1))}const{term:s,exact:l}=Vk(n);return{raw:e,operator:t,qualifier:r,namespace:i,term:s,exact:l}}function Il(e,t){const n=Math.max(0,Math.min(t,e.length)),o=df(e).find(l=>n>=l.start&&n<=l.end)??null;if(!o)return{start:n,end:n,raw:"",operator:"",qualifier:"",query:"",namespace:"",term:"",shouldAutocomplete:!0};const a=uf(e.slice(o.start,o.end)),i=cf(a.qualifier),s=a.namespace?`${a.namespace}:${a.term}`:a.term;return{start:o.start,end:o.end,raw:a.raw,operator:a.operator,qualifier:a.qualifier,query:s,namespace:a.namespace,term:a.term,shouldAutocomplete:i}}function Kr(e){return df(e).map(t=>uf(e.slice(t.start,t.end)))}function ti(e){const t=e.qualifier?`${e.qualifier}:`:"",n=e.namespace?`${e.namespace}:`:"",r=e.exact?"$":"",a=/\s/.test(e.term)?`"${e.term}${r}"`:`${e.term}${r}`;return`${e.operator}${t}${n}${a}`}function Gk(e){return e.map(ti).filter(Boolean).join(" ")}function Yk(e,t,n="",r=""){const o=r.trim(),a=e.trim(),i=t.trim(),s=o?`${o}:`:"",l=a?`${a}:`:"",c=i.includes(" ")?`"${i}$"`:`${i}$`;return`${n}${s}${l}${c}`}const Xk=300,Jk=150,pf=320,Zk=180,ni=4,Ro=8,Qk="ehx-tagsuggest",eP=`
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
`,tP="ehx-tagsuggest-colors";function hf(){const e=qn().colors,t=[];for(const[n,r]of Object.entries(e))!/^[a-z]+$/i.test(n)||!/^#[0-9a-f]{6}$/i.test(r)||t.push(`.ehx-ts-badge--${n} { border-color: color-mix(in srgb, ${r} 45%, transparent) !important; background: color-mix(in srgb, ${r} 18%, transparent) !important; color: ${r} !important; }`,`.ehx-ts-chip--${n} { border-color: color-mix(in srgb, ${r} 45%, transparent) !important; color: ${r} !important; }`);bt(tP,t.join(`
`))}function nP(e){return st("svg",{width:14,height:14,viewBox:"0 0 24 24",fill:e?"currentColor":"none",stroke:"currentColor","stroke-width":2,"stroke-linecap":"round","stroke-linejoin":"round","aria-hidden":"true"},[st("polygon",{points:"12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"})])}function zl(e,t){e.classList.toggle("ehx-ts-star--saved",t);const n=p(t?"ts.unpin":"ts.pin");e.title=n,e.setAttribute("aria-label",n),e.setAttribute("aria-pressed",String(t)),e.textContent="",e.appendChild(nP(t))}function rP(e,t){const n=t.trim().toLowerCase();if(!n)return[document.createTextNode(e)];const r=e.toLowerCase().indexOf(n);if(r===-1)return[document.createTextNode(e)];const o=[];return r>0&&o.push(document.createTextNode(e.slice(0,r))),o.push(m("mark",{className:"ehx-ts-match"},[e.slice(r,r+n.length)])),r+n.length<e.length&&o.push(document.createTextNode(e.slice(r+n.length))),o}function ri(e,t,n){n===null?e.removeAttribute(t):e.setAttribute(t,n)}let An=null,oi=null;function Rl(){oi?.()}function oP(e,t){Vn({mode:"adopted"}),bt(Qk,eP);const n=zt(),r=m("div",{className:"ehx-ts-menu",hidden:!0});r.setAttribute("role","listbox"),n.appendChild(r);const o=Xr([],{theme:"dark",className:"ehx-ts-box"}),a=document.createElement("input");a.type="text",a.className="ehx-ts-inline-input",a.autocomplete="off",a.spellcheck=!1,a.setAttribute("role","combobox"),a.setAttribute("aria-autocomplete","list"),a.setAttribute("aria-expanded","false"),o.appendChild(a);const i=e.style.display,s=e.getAttribute("autocomplete"),l=e.getAttribute("role"),c=e.getAttribute("aria-autocomplete"),u=e.getAttribute("aria-expanded"),d=e.getAttribute("placeholder")||"Search Keywords";e.insertAdjacentElement("afterend",o);let h=Kr(e.value),g=null,b=qn().showChips,f=b?a:e;const x=()=>{const H=qn().showChips;b=H,H?(e.style.display="none",o.hidden=!1,f=a):(e.style.display=i,o.hidden=!0,f=e,v())};function v(){const H=[...h.map(ti)],ie=a.value.trim();ie&&H.push(ie),e.value=H.filter(Boolean).join(" ")}function w(){a.placeholder=h.length===0?d:""}let k=!1,_=!1,S="bookmarks",P=[],C=-1,L=null,I="",M=null,D=null,W=null,Y=0;function de(){M!==null&&(window.clearTimeout(M),M=null)}function X(){D!==null&&(window.clearTimeout(D),D=null)}function Q(){W!==null&&(window.clearTimeout(W),W=null)}function re(H){h=[...H],b?v():e.value=Gk(h),B()}function G(H=a.value){const ie=Kr(H);if(ie.length===0)return!1;let fe=!1;for(const ve of ie)h.some(Ce=>Ce.namespace.toLowerCase()===ve.namespace.toLowerCase()&&Ce.term.toLowerCase()===ve.term.toLowerCase())||(h.push(ve),fe=!0);return a.value="",v(),B(),fe}function T(H,ie){if(g===ie){const Ee=document.createElement("input");Ee.type="text",Ee.className="ehx-ts-chip-editor",Ee.value=ti(H);let Qe=!1;const Fe=Ge=>{if(!Qe){if(Qe=!0,g=null,Ge){const V=Kr(Ee.value),te=[...h.slice(0,ie),...V,...h.slice(ie+1)];re(te)}else B();a.focus()}};return Ee.addEventListener("keydown",Ge=>{Ge.key==="Enter"?(Ge.preventDefault(),Fe(!0)):Ge.key==="Escape"&&(Ge.preventDefault(),Fe(!1))}),Ee.addEventListener("blur",()=>Fe(!0)),requestAnimationFrame(()=>{Ee.focus(),Ee.select()}),Ee}const fe=["ehx-ts-chip"];H.operator==="-"?fe.push("ehx-ts-chip--op-exclude"):H.operator==="~"?fe.push("ehx-ts-chip--op-or"):H.namespace&&fe.push(`ehx-ts-chip--${H.namespace}`);const ve=m("span",{className:fe.join(" "),title:p("ts.chipHint")}),Pe=document.createElement("button");Pe.type="button",Pe.className="ehx-ts-chip-op",Pe.textContent=H.operator==="-"?"−":H.operator==="~"?"~":"+",Pe.title="Toggle operator (+ / - / ~)",Pe.addEventListener("click",Ee=>{Ee.preventDefault(),Ee.stopPropagation();const Qe=h.map((Fe,Ge)=>Ge===ie?{...Fe,operator:Kk(Fe.operator)}:Fe);re(Qe)}),ve.appendChild(Pe);const Ce=[];H.qualifier&&Ce.push(H.qualifier),H.namespace&&Ce.push(H.namespace),Ce.length>0&&H.term&&ve.appendChild(m("span",{className:"ehx-ts-chip-ns",textContent:`${Ce.join(":")}:`})),ve.appendChild(m("span",{className:"ehx-ts-chip-term",textContent:H.term?`${H.term}${H.exact?"$":""}`:H.raw}));const ze=document.createElement("button");ze.type="button",ze.className="ehx-ts-chip-rm",ze.textContent="×",ze.title="Remove";const qe=()=>{const Ee=h.filter((Qe,Fe)=>Fe!==ie);re(Ee),a.focus()};return ze.addEventListener("click",Ee=>{Ee.preventDefault(),Ee.stopPropagation(),qe()}),ve.appendChild(ze),ve.addEventListener("click",Ee=>{Ee.preventDefault(),Ee.stopPropagation(),z(),g=ie,B()}),ve.addEventListener("auxclick",Ee=>{Ee.button===1&&(Ee.preventDefault(),qe())}),ve.addEventListener("mousedown",Ee=>{Ee.button===1&&Ee.preventDefault()}),ve}function B(){if(!b){x();return}for(const H of Array.from(o.children))H!==a&&H.remove();h.forEach((H,ie)=>{o.insertBefore(T(H,ie),a)}),w()}x();const oe=()=>{hf();const H=b;x(),!H&&b&&(h=Kr(e.value),a.value=""),B()};oi=oe,hf();function y(){const ie=(b?o:e).getBoundingClientRect(),fe=window.innerWidth,ve=window.innerHeight,Pe=Math.min(Math.max(ie.width,280),Math.min(520,fe-Ro*2)),Ce=Math.max(Ro,Math.min(ie.left,fe-Pe-Ro)),ze=Math.max(0,ve-ie.bottom-ni-Ro),qe=Math.max(0,ie.top-ni-Ro),Ee=ze<Zk&&qe>ze;if(r.style.left=`${Math.round(Ce)}px`,r.style.width=`${Math.round(Pe)}px`,Ee){const Qe=Math.max(80,Math.min(pf,qe));r.style.maxHeight=`${Math.round(Qe)}px`,r.style.top="",r.style.bottom=`${Math.round(ve-ie.top+ni)}px`}else{const Qe=Math.max(80,Math.min(pf,ze));r.style.maxHeight=`${Math.round(Qe)}px`,r.style.bottom="",r.style.top=`${Math.round(ie.bottom+ni)}px`}}function q(){const H=k;k=!0,r.hidden=!1,f.setAttribute("aria-expanded","true"),H||as("tag-suggest"),y()}function z(){X(),k=!1,C=-1,r.hidden=!0,f.setAttribute("aria-expanded","false")}const Z=os("tag-suggest",z);function F(H){const ie=f.selectionStart??f.value.length,fe=L??Il(f.value,ie),ve=H.mtn?H.mns??H.ns:H.ns,Pe=H.mtn??H.tn,Ce=fe.operator||H.operator||"",ze=fe.qualifier||H.qualifier||"",qe=Yk(ve,Pe,Ce,ze);if(b){const[te]=Kr(qe),_e=ve.trim().toLowerCase(),ye=Pe.trim().toLowerCase();!h.some(Be=>Be.namespace.toLowerCase()===_e&&Be.term.toLowerCase()===ye)&&te&&(h=[...h,te]),_=!0;try{a.value="",v()}finally{_=!1}B(),z(),a.focus();return}const Ee=Kr(e.value),Qe=ve.trim().toLowerCase(),Fe=Pe.trim().toLowerCase(),Ge=fe.raw.trim().toLowerCase(),V=Ee.some(te=>Ge&&te.raw.trim().toLowerCase()===Ge?!1:te.namespace.toLowerCase()===Qe&&te.term.toLowerCase()===Fe);_=!0;try{if(V)e.value=(e.value.slice(0,fe.start)+e.value.slice(fe.end)).replace(/\s{2,}/g," ").trimStart();else{const te=e.value.slice(0,fe.start),_e=e.value.slice(fe.end),ye=te.length>0&&!/\s$/.test(te)?`${te} `:te,xe=_e.length>0&&/^\s/.test(_e)?_e:` ${_e}`;e.value=`${ye}${qe}${xe}`;const Be=Math.min(ye.length+qe.length+1,e.value.length);e.setSelectionRange(Be,Be)}e.focus(),e.dispatchEvent(new Event("input",{bubbles:!0}))}finally{_=!1}z()}function se(H,ie=!1){X();const fe=++Y;I=H,!ie&&Ik(H)||(D=window.setTimeout(()=>{D=null,fe===Y&&document.activeElement===f&&(S="loading",P=[],C=-1,A())},Jk)),Rk(H,{site:t.site,bypassCache:ie}).then(Pe=>{X(),fe===Y&&document.activeElement===f&&(Pe.length===0?(S="empty",P=[],C=-1):(S="suggestions",P=Pe.map(Ce=>({ns:Ce.ns,tn:Ce.tn,mns:Ce.mns,mtn:Ce.mtn})),C=0),A())}).catch(()=>{X(),fe===Y&&document.activeElement===f&&(S="error",P=[],C=-1,A())})}function A(){const H=r.scrollTop;if(r.textContent="",S==="loading"){r.appendChild(m("div",{className:"ehx-ts-empty"},[p("ts.loading")])),q();return}if(S==="empty"){r.appendChild(m("div",{className:"ehx-ts-empty"},[p("ts.empty")])),q();return}if(S==="error"){const Pe=m("button",{type:"button",className:"ehx-ts-retry",onClick:Ce=>{Ce.preventDefault(),Ce.stopPropagation(),f.focus(),I.trim().length>=2&&se(I,!0)}},[p("common.retry")]);r.appendChild(m("div",{className:"ehx-ts-error"},[m("span",{},[p("ts.error")]),Pe])),q();return}if(P.length===0){z();return}const ie=p(S==="bookmarks"?"ts.bookmarks":"ts.tags");r.appendChild(m("div",{className:"ehx-ts-header"},[m("span",{},[ie]),m("span",{},[String(P.length)])]));const fe=m("div",{className:"ehx-ts-list"}),ve=S==="suggestions"?L?.term??"":"";P.forEach((Pe,Ce)=>{const ze=Dk(Pe.ns,Pe.tn),qe=Pe.ns?`ehx-ts-badge ehx-ts-badge--${Pe.ns}`:"ehx-ts-badge",Ee=m("button",{type:"button",className:"ehx-ts-star",onClick:Ge=>{Ge.preventDefault(),Ge.stopPropagation();const V=Nl(Pe.ns,Pe.tn,{operator:L?.operator,qualifier:L?.qualifier});S==="bookmarks"?K():zl(Ee,V),f.focus()}});zl(Ee,ze);const Qe=Pe.mtn?`→ ${Pe.mns?`${Pe.mns}:`:""}${Pe.mtn}`:null,Fe=m("div",{className:Ce===C?"ehx-ts-row ehx-ts-row--active":"ehx-ts-row",onMouseenter:()=>{C!==Ce&&(C=Ce,N())},onClick:Ge=>{Ge.preventDefault(),F(Pe)}},[Pe.ns?m("span",{className:qe},[Pe.ns]):null,m("div",{className:"ehx-ts-main"},[m("span",{className:"ehx-ts-name"},rP(Pe.tn,ve)),Qe?m("span",{className:"ehx-ts-alias"},[Qe]):null]),Ee]);Fe.setAttribute("role","option"),Fe.setAttribute("aria-selected",String(Ce===C)),fe.appendChild(Fe)}),r.appendChild(fe),q(),r.scrollTop=H}function N(){r.querySelectorAll(".ehx-ts-row").forEach((ie,fe)=>{const ve=fe===C;ie.classList.toggle("ehx-ts-row--active",ve),ie.setAttribute("aria-selected",String(ve)),ve&&ie instanceof HTMLElement&&ie.scrollIntoView({block:"nearest"})})}function K(){X();const H=Wr();if(H.length===0){P=[],z();return}S="bookmarks",P=H.map(ie=>({ns:ie.ns,tn:ie.tn,operator:ie.operator,qualifier:ie.qualifier})),C=-1,A()}function ee(){de(),X();const H=f.selectionStart??f.value.length,ie=Il(f.value,H);if(L=ie,!ie.shouldAutocomplete){Y+=1,P=[],z();return}if(ie.query.trim().length===0){Y+=1,K();return}if(ie.query.trim().length<2){Y+=1,P=[],z();return}const fe=ie.query;M=window.setTimeout(()=>{M=null,se(fe)},Xk)}function ne(){const H=f.selectionStart??f.value.length;if(L=Il(f.value,H),!L.shouldAutocomplete){z();return}L.query.trim().length===0?K():L.query.trim().length>=2&&ee()}function ue(){b&&v(),!_&&ee()}function Ne(){b||B()}function we(){b&&(Q(),W=window.setTimeout(()=>{W=null;const H=a.value;(H.includes(":")||/\s/.test(H.trim()))&&G(H)},0))}function Oe(){z()}function Ie(H){H.preventDefault()}function Ze(H){H.target===o&&a.focus()}function Je(){b&&v()}function xt(H){if(b&&H.key==="Backspace"&&a.value.length===0&&(a.selectionStart??0)===0&&h.length>0){H.preventDefault();const ie=h[h.length-1];h=h.slice(0,-1),ie&&(a.value=ti(ie)),v(),B(),a.focus();return}if(b&&H.key==="Enter"&&(!k||C<0)){if(a.value.trim().length>0){H.preventDefault(),G(),z();return}v();return}if(k){if(H.key==="Escape"){H.preventDefault(),z();return}if(P.length!==0){if(H.altKey&&!H.ctrlKey&&!H.metaKey&&(H.key.toLowerCase()==="b"||H.code==="KeyB")&&C>=0){const ie=P[C];if(ie){H.preventDefault();const fe=Nl(ie.ns,ie.tn,{operator:L?.operator,qualifier:L?.qualifier}),ve=ie.ns?`${ie.ns}:${ie.tn}`:ie.tn;if(S==="bookmarks")K();else{const Ce=r.querySelectorAll(".ehx-ts-row")[C]?.querySelector(".ehx-ts-star");Ce&&zl(Ce,fe)}ke({title:p(fe?"ts.pin":"ts.unpin"),description:ve,variant:fe?"success":"default",duration:2200})}return}if(H.key==="ArrowDown"){H.preventDefault(),C=(C+1)%P.length,N();return}if(H.key==="ArrowUp"){H.preventDefault(),C=C<=0?P.length-1:C-1,N();return}if(H.key==="Tab"&&!H.shiftKey){const ie=P[C>=0?C:0];ie&&(H.preventDefault(),F(ie));return}if(H.key==="Enter"&&C>=0){const ie=P[C];ie&&(H.preventDefault(),F(ie))}}}}function it(H){if(!k)return;const ie=H.composedPath();ie.includes(o)||ie.includes(e)||ie.includes(r)||z()}function le(){k&&y()}const he=no(()=>{k&&A(),B()});return r.addEventListener("mousedown",Ie),o.addEventListener("click",Ze),a.addEventListener("focus",ne),a.addEventListener("input",ue),a.addEventListener("paste",we),a.addEventListener("blur",Oe),a.addEventListener("keydown",xt),e.addEventListener("focus",ne),e.addEventListener("input",ue),e.addEventListener("change",Ne),e.addEventListener("blur",Oe),e.addEventListener("keydown",xt),e.form?.addEventListener("submit",Je),document.addEventListener("mousedown",it,!0),window.addEventListener("resize",le,{passive:!0}),window.addEventListener("scroll",le,{passive:!0,capture:!0}),B(),()=>{de(),X(),Q(),Y+=1,he(),Z(),oi===oe&&(oi=null),r.removeEventListener("mousedown",Ie),o.removeEventListener("click",Ze),a.removeEventListener("focus",ne),a.removeEventListener("input",ue),a.removeEventListener("paste",we),a.removeEventListener("blur",Oe),a.removeEventListener("keydown",xt),e.removeEventListener("focus",ne),e.removeEventListener("input",ue),e.removeEventListener("change",Ne),e.removeEventListener("blur",Oe),e.removeEventListener("keydown",xt),e.form?.removeEventListener("submit",Je),document.removeEventListener("mousedown",it,!0),window.removeEventListener("resize",le),window.removeEventListener("scroll",le,!0),e.style.display=i,ri(e,"autocomplete",s),ri(e,"role",l),ri(e,"aria-autocomplete",c),ri(e,"aria-expanded",u),r.remove(),o.remove()}}const aP={id:jt,name:()=>p("mod.search.tagSuggest.name"),description:()=>p("mod.search.tagSuggest.desc"),sites:["exhentai","ehentai"],pages:["galleryList","favorites"],defaultEnabled:!0,mount(e){An&&(An(),An=null);const t=document.querySelector('input[name="f_search"]');if(!t)return;const n=oP(t,e);An=n,e.onCleanup(()=>{An===n&&(An=null),n()})},unmount(){An&&(An(),An=null)}},ff="settings",Wt={softHide:!0,hideVisited:!1,showHidden:!1,filtersEnabled:!0,minPages:0,minRating:0,titleRegex:"",uploaderRegex:"",tagRegex:"",tagPreviewOnHover:!0,showRelativeTime:!0,showBar:!0};function gf(e){const t=e&&typeof e=="object"?e:{},n=typeof t.minPages=="number"&&Number.isFinite(t.minPages)?Math.max(0,Math.floor(t.minPages)):Wt.minPages,r=typeof t.minRating=="number"&&Number.isFinite(t.minRating)?Math.max(0,Math.min(5,t.minRating)):Wt.minRating;return{softHide:typeof t.softHide=="boolean"?t.softHide:Wt.softHide,hideVisited:typeof t.hideVisited=="boolean"?t.hideVisited:Wt.hideVisited,showHidden:typeof t.showHidden=="boolean"?t.showHidden:Wt.showHidden,filtersEnabled:typeof t.filtersEnabled=="boolean"?t.filtersEnabled:Wt.filtersEnabled,minPages:n,minRating:r,titleRegex:typeof t.titleRegex=="string"?t.titleRegex:Wt.titleRegex,uploaderRegex:typeof t.uploaderRegex=="string"?t.uploaderRegex:Wt.uploaderRegex,tagRegex:typeof t.tagRegex=="string"?t.tagRegex:Wt.tagRegex,tagPreviewOnHover:typeof t.tagPreviewOnHover=="boolean"?t.tagPreviewOnHover:Wt.tagPreviewOnHover,showRelativeTime:typeof t.showRelativeTime=="boolean"?t.showRelativeTime:Wt.showRelativeTime,showBar:typeof t.showBar=="boolean"?t.showBar:Wt.showBar}}function Pt(){const e=It(Nr,ff,{});return gf(e)}function ai(e){const t=gf({...Pt(),...e});return Ct(Nr,ff,t),t}function iP(e){if(typeof e!="string"||!e)return[];const t=[];for(const n of e.split(/\r?\n/)){const r=n.trim();if(!(!r||r.startsWith("#")))try{t.push(new RegExp(r,"i"))}catch{}}return t}const ii=new Map,sP=32;function Dl(e){if(!e)return[];const t=ii.get(e);if(t)return t;const n=iP(e);return ii.size>=sP&&ii.clear(),ii.set(e,n),n}function lP(e,t){if(e.isHidden&&!t.showHidden)return"hidden";if(e.isVisited&&t.hideVisited)return"visited";if(!t.filtersEnabled)return null;if(t.minPages>0&&e.pages>0&&e.pages<t.minPages)return"pages";if(t.minRating>0&&e.rating!==null&&e.rating<t.minRating)return"rating";if(Dl(t.titleRegex).some(a=>a.test(e.title)))return"title";if(Dl(t.uploaderRegex).some(a=>a.test(e.uploader)))return"uploader";const o=Dl(t.tagRegex);return o.length>0&&e.tags.some(a=>o.some(i=>i.test(a)))?"tag":null}const cP="ehx-tracker-history",Ol=25,dP=3e3,uP=`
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
`,si={visited:()=>p("tracker.visited"),hidden:()=>p("tracker.hidden"),downloaded:()=>p("tracker.downloaded")};function Bl(){window.dispatchEvent(new CustomEvent("ehx:tracker-changed"))}function mf(e,t){const n=[],r=Gs(e.ts,Xi());return r&&n.push(r),e.lastPage!==void 0&&n.push(e.totalPages!==void 0?`${e.lastPage}/${e.totalPages}`:`p.${e.lastPage}`),t&&(t.category&&n.push(t.category),t.filecount&&n.push(`${t.filecount}p`),t.rating&&n.push(`${t.rating}`),t.uploader&&n.push(t.uploader)),n.join(" | ")}let Vr=null;function xf(e="visited"){Vn({mode:"adopted"}),bt(cP,uP),Vr?.isOpen()&&Vr.close();const t={visited:0,hidden:0,downloaded:0},n={visited:0,hidden:0,downloaded:0},r={},o={};let a=null;const i=()=>{for(const u of["visited","hidden","downloaded"]){const d=r[u];d!==void 0&&(window.clearTimeout(d),delete r[u])}},s=()=>{if(!a)return;const u=a.querySelectorAll('[role="tab"]');["visited","hidden","downloaded"].forEach((h,g)=>{const b=u[g];b&&(b.textContent=`${si[h]()} (${Cn(h)})`)})},l=u=>{const d=m("div",{className:"ehx-trh-panel"}),h=m("span",{className:"ehx-trh-count"}),g=m("div",{className:"ehx-trh-list"}),b=m("div",{className:"ehx-trh-pager"}),f=In({rows:4,placeholder:"gid.token:ts; | /g/12345/abcdef/ | JSON"}),x=m("div",{className:"ehx-trh-import-box",hidden:!0},[f,m("div",{className:"ehx-trh-import-actions"},[ce({label:p("common.close"),variant:"ghost",size:"sm",onClick:()=>{x.hidden=!0}}),ce({label:p("tracker.import"),size:"sm",onClick:()=>{const S=f.value.trim();if(!S)return;let P=0;if(S.startsWith("{")){const C=Ys(S);P=C.visited+C.hidden+C.downloaded}else P=gp(u,S);ke({title:`${p("tracker.imported")}: ${P}`,variant:P>0?"success":"warning"}),f.value="",x.hidden=!0,s(),_(),Bl()}})])]);let v=!1;const w=ce({label:p("tracker.clear"),variant:"outline",size:"sm",onClick:()=>{if(!v){v=!0,w.textContent=`${p("tracker.clear")}?`,w.classList.add("ehx-ui-btn--destructive"),w.classList.remove("ehx-ui-btn--outline");const P=r[u];P!==void 0&&window.clearTimeout(P),r[u]=window.setTimeout(()=>{v=!1,delete r[u],w.textContent=p("tracker.clear"),w.classList.remove("ehx-ui-btn--destructive"),w.classList.add("ehx-ui-btn--outline")},dP);return}const S=r[u];S!==void 0&&(window.clearTimeout(S),delete r[u]),v=!1,w.textContent=p("tracker.clear"),w.classList.remove("ehx-ui-btn--destructive"),w.classList.add("ehx-ui-btn--outline"),hp(u),t[u]=0,ke({title:p("tracker.cleared"),variant:"success"}),s(),_(),Bl()}}),k=m("div",{className:"ehx-trh-toolbar"},[ce({label:p("tracker.export"),variant:"outline",size:"sm",onClick:()=>{const S=fp(u);Nt(S)?ke({title:p("common.copied"),variant:"success"}):(f.value=S,x.hidden=!1,f.focus(),f.select())}}),ce({label:p("tracker.import"),variant:"outline",size:"sm",onClick:()=>{x.hidden=!x.hidden,x.hidden||f.focus()}}),w,h]),_=()=>{const S=++n[u],P=Vs(u),C=P.length,L=Math.max(1,Math.ceil(C/Ol));t[u]>=L&&(t[u]=L-1);const I=t[u];if(h.textContent=String(C),g.replaceChildren(),b.replaceChildren(),C===0){g.appendChild(Em({title:p("tracker.emptyTitle"),description:p("tracker.noRecords")}));return}const M=P.slice(I*Ol,(I+1)*Ol),D=new Map,W=[];for(const{key:Y,record:de}of M){const X=qs(Y);if(!X)continue;const Q=Hd(X.gid,X.token),re=m("img",{className:"ehx-trh-thumb",alt:"",loading:"lazy"});Q?.thumb&&(re.src=Q.thumb);const G=m("a",{className:"ehx-trh-title",href:`${location.origin}/g/${X.gid}/${X.token}/`,target:"_blank",rel:"noopener noreferrer",textContent:Q?.title||Y});Q?.title_jpn&&(G.title=Q.title_jpn);const T=m("div",{className:"ehx-trh-meta",textContent:mf(de,Q)}),B=ce({label:p("tracker.delete"),variant:"ghost",size:"sm",onClick:()=>{pp(u,Y),s(),_(),Bl()}}),oe=m("div",{className:"ehx-trh-row"},[re,m("div",{className:"ehx-trh-info"},[G,T]),B]);g.appendChild(oe),D.set(Y,{thumb:re,title:G,meta:T,record:de}),Q||W.push({gid:X.gid,token:X.token})}L>1&&b.append(ce({label:p("ap.prev"),variant:"outline",size:"sm",disabled:I===0,onClick:()=>{t[u]=Math.max(0,I-1),_()}}),m("span",{textContent:`${I+1} / ${L}`}),ce({label:p("ap.next"),variant:"outline",size:"sm",disabled:I>=L-1,onClick:()=>{t[u]=Math.min(L-1,I+1),_()}})),W.length>0&&ba(W).then(Y=>{if(S===n[u]&&Vr?.isOpen())for(const[de,X]of Y){const Q=D.get(de);Q&&(X.thumb&&(Q.thumb.src=X.thumb),X.title&&(Q.title.textContent=X.title),X.title_jpn&&(Q.title.title=X.title_jpn),Q.meta.textContent=mf(Q.record,X))}}).catch(()=>{})};return o[u]=_,d.append(k,x,g,b),_(),d};a=lm({value:e,ariaLabel:p("tracker.history"),items:[{value:"visited",label:`${si.visited()} (${Cn("visited")})`,content:()=>l("visited")},{value:"hidden",label:`${si.hidden()} (${Cn("hidden")})`,content:()=>l("hidden")},{value:"downloaded",label:`${si.downloaded()} (${Cn("downloaded")})`,content:()=>l("downloaded")}],onChange:u=>{o[u]?.()}});const c=hr({title:p("tracker.history"),size:"lg",content:[a],onClose:()=>{i(),Vr===c&&(Vr=null)}});Vr=c,c.open()}const pP="ehx-tracker-kit",_f="ehx-tracker-page-styles",hP=180,fP=450,gP=5,bf=1800,li=12,mP=`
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
`,xP=`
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
`,_P=/(\d+)\s*pages?/i;function Hl(e){const t=pt(e);if(t)return t.key;try{const n=new URL(e,location.origin),r=n.searchParams.get("gid"),o=n.searchParams.get("t")??n.searchParams.get("token");if(r&&o){const a=Number.parseInt(r,10);if(Number.isFinite(a)&&a>0&&/^[a-f0-9]+$/i.test(o))return`${a}.${o.toLowerCase()}`}}catch{}return null}function ci(e=document){const t=[],n=e.querySelectorAll(".itg");for(const r of n)if(r.matches("div.itg.gld"))for(const o of r.querySelectorAll(":scope > div.gl1t"))t.push(o);else if(r.matches("table.itg.gltm")||r.matches("table.itg.gltc")||r.matches("table.itg.glte"))for(const o of r.querySelectorAll("tr"))o.querySelector("th")||t.push(o);return t}function Do(e){return e.querySelector('.glname a[href*="/g/"]')??e.querySelector('.gl3m a[href*="/g/"]')??e.querySelector('.gl3e a[href*="/g/"]')??e.querySelector('a[href*="/g/"]')}function bP(e,t){return e.querySelector(".gl3e")??e.querySelector(".gl5t")??e.querySelector(".gl4t")??e.querySelector(".gl3m")??e.querySelector(".glname")??e.querySelector(".gl2e")??t.parentElement??e}function vP(e,t){const r=(e.querySelector(".glink")?.textContent??Do(e)?.textContent??"").trim(),a=(e.querySelector('.gl4m a, .gl5c a, .gl4c a, .gl3e a[href*="/uploader/"], a[href*="/uploader/"]')?.textContent??"").trim(),i=[],s=e.querySelectorAll(".gt, .gtl, .gtw");for(const h of s){const g=h.getAttribute("title");g&&g.includes(":")?i.push(g.trim()):h.textContent&&i.push(h.textContent.trim())}let l=0;const c=e.querySelectorAll(".gl3t, .gl5t, .gl4c, .gl5e, .gl3e, .gl4m, td");for(const h of c){const g=_P.exec(h.textContent??"");if(g&&g[1]){const b=Number.parseInt(g[1],10);if(Number.isFinite(b)&&b>0){l=b;break}}}const u=e.querySelector(".ir"),d=u?Bd(u.style.backgroundPosition||""):null;return{key:t,title:r,uploader:a,tags:i,pages:l,rating:d,isVisited:Ws(t),isHidden:ko(t)}}function yP(e){const t=new Map;for(const n of e){const r=n.indexOf(":"),o=r>=0?n.slice(0,r):"misc",a=r>=0?n.slice(r+1):n;let i=t.get(o);i||(i=[],t.set(o,i)),i.push(a)}return Array.from(t.entries())}let Mn=null,Fl=null;function vf(){Fl?.()}function wP(){Vn({mode:"adopted"}),bt(pP,mP);let e=document.getElementById(_f);e||(e=m("style",{id:_f,textContent:xP}),(document.head??document.documentElement).appendChild(e));const t=document.querySelector(".itg"),n=m("strong",{textContent:String(Cn("visited"))}),r=m("strong",{textContent:String(Cn("hidden"))}),o=m("strong",{textContent:"0"});let a=0,i=!1,s=null,l=null,c=null,u=null,d=0,h=0,g=0;const b=new Set,f=ce({label:"",size:"sm",variant:"outline",onClick:()=>{const A=Pt();ai({hideVisited:!A.hideVisited}),X()}}),x=ce({label:"",size:"sm",variant:"outline",onClick:()=>{const A=Pt();ai({showHidden:!A.showHidden}),X()}}),v=ce({label:"",size:"sm",variant:"outline",onClick:()=>{const A=Pt();ai({filtersEnabled:!A.filtersEnabled}),X()}}),w=ce({label:p("tracker.history"),size:"sm",variant:"outline",onClick:()=>xf("visited")});let k=!1;const _=new Set;let S=null;const P=ce({label:p("tracker.selectMode"),size:"sm",variant:"outline",onClick:()=>{k=!k,k||(_.clear(),S=null),X()}}),C=ce({label:p("tracker.openSelected"),size:"sm",variant:"default",onClick:()=>{if(Et()){ke({title:p("antiban.toast"),variant:"destructive"});return}const A=[];for(const N of ci()){const K=N.dataset.ehxKey;if(!K||!_.has(K))continue;const ee=Do(N);ee&&A.push({key:K,href:ee.href,card:N})}A.length!==0&&(ke({title:`${p("tracker.batchOpened")}: ${A.length}`,variant:"success"}),A.forEach((N,K)=>{const ee=K===0?0:Math.floor(Math.random()*350),ne=window.setTimeout(()=>{b.delete(ne),!Et()&&(rr(N.key),window.open(N.href,"_blank","noopener,noreferrer"),Y(N.card,Pt()),de(Pt()))},K*bf+ee);b.add(ne)}),_.clear(),S=null,k=!1,X())}});C.hidden=!0;const L=ce({label:p("tracker.hideSelected"),size:"sm",variant:"outline",onClick:()=>{for(const A of _)ko(A)||Ks(A);_.clear(),S=null,k=!1,X()}});L.hidden=!0;const I=ce({label:p("tracker.batchOpen"),size:"sm",variant:"secondary",onClick:()=>Q()});I.title="Open first 5 unvisited galleries on this page";const M=Xr([m("div",{className:"ehx-tr-stats"},[m("span",{className:"ehx-tr-stat"},[`${p("tracker.visited")}: `,n]),m("span",{className:"ehx-tr-stat"},[`${p("tracker.hidden")}: `,r]),m("span",{className:"ehx-tr-stat"},[`${p("tracker.hiddenCount")}: `,o])]),m("div",{className:"ehx-tr-actions"},[f,x,v,w,P,C,L,I])],{theme:"dark",className:"ehx-tr-bar"});t&&(document.querySelectorAll(".ehx-tr-bar").forEach(A=>A.remove()),t.insertAdjacentElement("beforebegin",M));const D=m("div",{className:"ehx-tr-preview",hidden:!0});zt().appendChild(D);const W=A=>{M.hidden=!A.showBar,n.textContent=String(Cn("visited")),r.textContent=String(Cn("hidden")),o.textContent=String(a),f.textContent=A.hideVisited?p("tracker.showVisited"):p("tracker.hideVisited"),x.textContent=A.showHidden?p("tracker.hideHidden"):p("tracker.showHidden"),v.textContent=A.filtersEnabled?p("tracker.filtersOn"):p("tracker.filtersOff"),P.textContent=p(k?"common.close":"tracker.selectMode");const N=_.size;C.hidden=!k||N===0,L.hidden=!k||N===0,C.textContent=`${p("tracker.openSelected")} (${N})`,L.textContent=`${p("tracker.hideSelected")} (${N})`,I.hidden=k},Y=(A,N)=>{const K=Do(A);if(!K)return!1;const ee=pt(K.href);if(!ee)return!1;const ne=ee.key;A.dataset.ehxTracked="1",A.dataset.ehxKey=ne;let ue=A.querySelector(":scope .ehx-tr-meta");if(!ue){const H=m("span",{className:"ehx-tr-badge ehx-tr-badge--visited",hidden:!0}),ie=m("span",{className:"ehx-tr-badge ehx-tr-badge--down",textContent:"DL",hidden:!0}),fe=m("button",{type:"button",className:"ehx-tr-hide-btn",onClick:Pe=>{Pe.preventDefault(),Pe.stopPropagation(),Ks(ne);const Ce=Pt();Y(A,Ce),de(Ce)}}),ve=document.createElement("input");ve.type="checkbox",ve.className="ehx-tr-sel-cb",ve.dataset.ehxKey=ne,ve.hidden=!k,ve.addEventListener("click",Pe=>{if(Pe.stopPropagation(),Pe.shiftKey&&S&&S!==ne){const Ce=Array.from(document.querySelectorAll(".ehx-tr-sel-cb")).filter(Ee=>!Ee.hidden&&Ee.offsetParent!==null),ze=Ce.findIndex(Ee=>Ee.dataset.ehxKey===S),qe=Ce.findIndex(Ee=>Ee.dataset.ehxKey===ne);if(ze>=0&&qe>=0){const[Ee,Qe]=ze<qe?[ze,qe]:[qe,ze],Fe=ve.checked;for(let Ge=Ee;Ge<=Qe;Ge+=1){const V=Ce[Ge];if(!V)continue;V.checked=Fe;const te=V.dataset.ehxKey;te&&(Fe?_.add(te):_.delete(te))}W(Pt())}}S=ne}),ve.addEventListener("change",()=>{ve.checked?_.add(ne):_.delete(ne),W(Pt())}),ue=m("span",{className:"ehx-tr-meta"},[ve,H,ie,fe]),bP(A,K).appendChild(ue)}const Ne=ue.querySelector(".ehx-tr-sel-cb");Ne&&(Ne.hidden=!k,Ne.checked=_.has(ne));const we=ue.querySelector(".ehx-tr-badge--visited"),Oe=ue.querySelector(".ehx-tr-badge--down"),Ie=ue.querySelector(".ehx-tr-hide-btn"),Ze=za(ne),Je=Ze!==null,xt=up(ne),it=ko(ne);we&&(we.hidden=!Je,Je&&(we.textContent=N.showRelativeTime&&Gs(Ze.ts,Xi())||p("tracker.visited"))),Oe&&(Oe.hidden=!xt),Ie&&(Ie.textContent=p(it?"tracker.unhide":"tracker.hide"),Ie.setAttribute("aria-pressed",String(it)));const le=vP(A,ne),he=lP(le,N);return A.dataset.ehxFilterReason=he??"",A.classList.toggle("ehx-tr-visited",Je),A.classList.toggle("ehx-tr-down",xt),he!==null?(A.classList.toggle("ehx-tr-soft",N.softHide),A.classList.toggle("ehx-tr-hard",!N.softHide),!0):(A.classList.remove("ehx-tr-soft","ehx-tr-hard"),!1)},de=A=>{let N=0;for(const K of ci())K.dataset.ehxFilterReason&&(N+=1);a=N,W(A)},X=()=>{if(!i){i=!0;try{const A=Pt();let N=0;for(const K of ci())Y(K,A)&&(N+=1);a=N,W(A)}finally{i=!1}}};Fl=X;const Q=()=>{if(Et()){ke({title:p("antiban.toast"),variant:"destructive"});return}const A=Pt(),N=[];for(const K of ci()){if(K.classList.contains("ehx-tr-soft")||K.classList.contains("ehx-tr-hard"))continue;const ee=Do(K);if(!ee)continue;const ne=pt(ee.href);if(!(!ne||Ws(ne.key)||ko(ne.key))&&(N.push({key:ne.key,href:ee.href,card:K}),N.length>=gP))break}if(N.length===0){ke({title:p("tracker.noRecords"),variant:"warning"});return}ke({title:`${p("tracker.batchOpened")}: ${N.length}`,variant:"success"}),N.forEach((K,ee)=>{const ne=ee===0?0:Math.floor(Math.random()*350),ue=window.setTimeout(()=>{if(b.delete(ue),Et()){for(const Ne of b)window.clearTimeout(Ne);b.clear(),ke({title:p("antiban.toast"),variant:"destructive"});return}rr(K.key),window.open(K.href,"_blank","noopener,noreferrer"),Y(K.card,Pt()),de(Pt())},ee*bf+ne);b.add(ue)}),W(A)},re=(A,N)=>{const K=window.innerWidth,ee=window.innerHeight,ne=D.getBoundingClientRect(),ue=ne.width||360,Ne=ne.height||200;let we=A+16;we+ue+li>K&&(we=Math.max(li,A-ue-16));let Oe=N+16;Oe+Ne+li>ee&&(Oe=Math.max(li,N-Ne-16)),D.style.left=`${Math.round(we)}px`,D.style.top=`${Math.round(Oe)}px`},G=()=>{l!==null&&(window.clearTimeout(l),l=null),c=null,u=null,d+=1,D.hidden=!0},T=A=>{const N=[];A.category&&N.push(A.category),A.filecount&&N.push(`${A.filecount}p`),A.rating&&N.push(`rating ${A.rating}`),A.uploader&&N.push(A.uploader);const ee=yP(A.tags??[]).map(([ne,ue])=>m("div",{className:"ehx-tr-pv-group"},[m("span",{className:"ehx-tr-pv-ns",textContent:ne}),m("div",{className:"ehx-tr-pv-tags"},ue.map(Ne=>m("span",{className:`ehx-tr-pv-tag ehx-tr-pv-tag--${ne}`,textContent:Ne})))]));D.replaceChildren(m("div",{className:"ehx-tr-pv-title",textContent:A.title||""}),A.title_jpn&&A.title_jpn!==A.title?m("div",{className:"ehx-tr-pv-jp",textContent:A.title_jpn}):"",m("div",{className:"ehx-tr-pv-meta",textContent:N.join(" | ")}),m("div",{className:"ehx-tr-pv-groups"},ee)),D.hidden=!1,re(h,g)},B=A=>{if(!Pt().tagPreviewOnHover)return;const N=A.target;if(!(N instanceof Element))return;const K=N.closest('[data-ehx-tracked="1"]');if(!K||K.closest("table.itg.glte")||K===c)return;const ee=K.dataset.ehxKey,ne=Do(K);if(!ee||!ne)return;const ue=pt(ne.href);if(!ue)return;G(),c=K,u=ee,h=A.clientX,g=A.clientY;const Ne=++d;l=window.setTimeout(()=>{if(l=null,u!==ee||Ne!==d)return;const we=Hd(ue.gid,ue.token);if(we){T(we);return}Et()||ba([{gid:ue.gid,token:ue.token}]).then(Oe=>{if(u!==ee||Ne!==d)return;const Ie=Oe.get(ee);Ie&&T(Ie)}).catch(()=>{})},fP)},oe=A=>{h=A.clientX,g=A.clientY,D.hidden||re(A.clientX,A.clientY)},y=A=>{if(!c)return;const N=A.relatedTarget;N instanceof Node&&c.contains(N)||G()},q=A=>{A.key==="Escape"&&!D.hidden&&G()},z=A=>{if(A.type==="auxclick"&&A.button!==1)return;const N=A.target;if(!(N instanceof Element)||N.closest(".ehx-tr-hide-btn"))return;const K=N.closest('a[href*="/g/"]');if(!K)return;const ee=pt(K.href);if(!ee)return;rr(ee.key);const ne=K.closest('[data-ehx-tracked="1"]'),ue=Pt();ne&&Y(ne,ue),de(ue)},Z=()=>{s!==null&&window.clearTimeout(s),s=window.setTimeout(()=>{s=null,X()},hP)},F=t?.parentElement??document.querySelector(".ido")??document.body,se=new MutationObserver(A=>{if(i)return;let N=!1;for(const K of A)if(!(K.type!=="childList"||K.addedNodes.length===0)){for(const ee of K.addedNodes)if(ee instanceof Element){if(ee.classList.contains("ehx-tr-meta")||ee.classList.contains("ehx-tr-bar"))continue;if(ee.matches(".itg, tr, .gl1t")||ee.querySelector('.itg, a[href*="/g/"]')){N=!0;break}}if(N)break}N&&Z()});return F&&se.observe(F,{childList:!0,subtree:!0}),document.addEventListener("click",z,!0),document.addEventListener("auxclick",z,!0),document.addEventListener("pointerover",B,!0),document.addEventListener("pointermove",oe,{passive:!0}),document.addEventListener("pointerout",y,!0),window.addEventListener("scroll",G,{passive:!0}),window.addEventListener("keydown",q),window.addEventListener("ehx:page-appended",Z),window.addEventListener("ehx:tracker-changed",X),X(),()=>{G(),se.disconnect(),s!==null&&(window.clearTimeout(s),s=null);for(const A of b)window.clearTimeout(A);b.clear(),document.removeEventListener("click",z,!0),document.removeEventListener("auxclick",z,!0),document.removeEventListener("pointerover",B,!0),document.removeEventListener("pointermove",oe),document.removeEventListener("pointerout",y,!0),window.removeEventListener("scroll",G),window.removeEventListener("keydown",q),window.removeEventListener("ehx:page-appended",Z),window.removeEventListener("ehx:tracker-changed",X),M.remove(),D.remove(),e?.remove();for(const A of document.querySelectorAll('[data-ehx-tracked="1"]'))A.removeAttribute("data-ehx-tracked"),A.removeAttribute("data-ehx-key"),A.removeAttribute("data-ehx-filter-reason"),A.classList.remove("ehx-tr-soft","ehx-tr-hard","ehx-tr-visited","ehx-tr-down");for(const A of document.querySelectorAll(".ehx-tr-meta"))A.remove();Fl=null}}function kP(){const e=r=>{if(r instanceof Element){const o=r.closest("a[href]");if(o){const i=Hl(o.href);if(i)return i}const a=r.closest("form[action]");if(a){const i=Hl(a.action);if(i)return i}}return Hl(location.href)},t=r=>{const o=r.target;if(!(o instanceof Element))return;const a=!!o.closest('a[href*="gettorrent"], a[href*=".torrent"], a[href*="magnet:"]'),i=!!o.closest('input[type="submit"], button[type="submit"], a[href*="hath"], a[href*="start="]');if(!a&&!i)return;const s=e(o);s&&Ir(s)},n=r=>{const o=e(r.target);o&&Ir(o)};return document.addEventListener("click",t,!0),document.addEventListener("submit",n,!0),()=>{document.removeEventListener("click",t,!0),document.removeEventListener("submit",n,!0)}}const PP={id:"gallery.tracker",name:()=>p("mod.gallery.tracker.name"),description:()=>p("mod.gallery.tracker.desc"),sites:["exhentai","ehentai"],pages:"any",defaultEnabled:!0,mount(e){Mn&&(Mn(),Mn=null),Promise.resolve().then(()=>N0).then(({hydrateTrackerFromIdb:o})=>o().then(a=>{a&&window.dispatchEvent(new CustomEvent("ehx:tracker-changed"))}));let t=null;const n=location.pathname.includes("/archiver.php"),r=e.page==="torrents"||location.pathname.includes("/gallerytorrents.php");if(e.page==="galleryDetail"){const o=pt(location.href);o&&rr(o.key)}else r||n?t=kP():Yl(e.page)&&(t=wP());if(e.page==="favorites"){const o=document.getElementById("favform");if(o){let a=null;const i=s=>{const l=s.target;if(l instanceof HTMLInputElement&&!(l.type!=="checkbox"||l.name!=="modifygids[]")){if(s.shiftKey&&a&&a!==l){const c=Array.from(o.querySelectorAll('input[type="checkbox"][name="modifygids[]"]')),u=c.indexOf(a),d=c.indexOf(l);if(u>=0&&d>=0){const[h,g]=u<d?[u,d]:[d,u],b=l.checked;for(let f=h;f<=g;f+=1){const x=c[f];x&&(x.checked=b)}}}a=l}};o.addEventListener("click",i),e.onCleanup(()=>o.removeEventListener("click",i))}}t&&(Mn=t,e.onCleanup(()=>{Mn===t&&(t(),Mn=null)}))},unmount(){Mn&&(Mn(),Mn=null)}},SP=`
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

.__P__-hub-mod-hint-bar {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  padding-bottom: 6px;
  margin-bottom: 2px;
  border-bottom: 1px dashed var(--__P__-border);
  font-size: 11px;
  color: var(--__P__-muted-foreground);
}

.__P__-hub-mod-row[data-hidden="1"] {
  display: none;
}

.__P__-hub-ctrl-mode .__P__-hub-mod-row {
  cursor: pointer;
  border-radius: 6px;
  transition: background-color 120ms ease;
}

.__P__-hub-ctrl-mode .__P__-hub-mod-row:hover {
  background: color-mix(in srgb, var(--__P__-accent) 45%, transparent);
}

.__P__-hub-ctrl-mode .__P__-hub-mod-row[data-hidden="1"] {
  display: flex;
  opacity: 0.6;
  border-bottom-style: dashed;
}

.__P__-hub-mod-hide-btn {
  display: none !important;
}

.__P__-hub-ctrl-mode .__P__-hub-mod-hide-btn {
  display: inline-flex !important;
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
`;function jP(e){return e}let jn=null,Wn=null,Oo=null,Bo=null,Ho=null,Fo=null,Ul=!1;const yf="hiddenModules";function CP(){const e=It("settings",yf,[]);return new Set(Array.isArray(e)?e.filter(t=>typeof t=="string"):[])}function EP(e){Ct("settings",yf,Array.from(e))}function TP(e){const t=CP(),n=Yt({text:"",variant:"outline"}),r=()=>{n.textContent=`${p("settings.modules.hiddenCount")}: ${t.size}`,n.hidden=t.size===0};r();const o=m("div",{className:"ehx-hub-mod-hint-bar"},[m("span",{textContent:p("settings.modules.ctrlHint")}),n]),a=Lx().map(x=>{let v=t.has(x.id);const w=Yt({text:p("settings.modules.hidden"),variant:"outline"});w.hidden=!v;const k=Yt({text:x.locked?p("settings.modules.locked"):x.enabled?p("settings.modules.active"):p("settings.modules.off"),variant:x.locked?"secondary":x.enabled?"success":"outline"}),_=et({checked:x.enabled,disabled:x.locked,onChange:L=>{bd(x.id,L)}});let S,P;const C=()=>{v=!v,v?t.add(x.id):t.delete(x.id),EP(t),S.dataset.hidden=v?"1":"0",w.hidden=!v,P.textContent=p(v?"settings.modules.show":"settings.modules.hide"),r()};return P=ce({label:p(v?"settings.modules.show":"settings.modules.hide"),variant:"outline",size:"sm",className:"ehx-hub-mod-hide-btn",onClick:L=>{L.stopPropagation(),C()}}),S=m("div",{className:"ehx-hub-mod-row",dataset:{hidden:v?"1":"0"},onClick:L=>{L.ctrlKey&&!L.target?.closest("button, input, label")&&(L.preventDefault(),C())}},[m("div",{className:"ehx-hub-mod-info"},[m("div",{className:"ehx-hub-mod-name",textContent:x.name}),x.description?m("div",{className:"ehx-hub-mod-desc",textContent:x.description}):null]),m("div",{className:"ehx-hub-mod-right"},[w,k,P,_])]),S}),i=at({title:p("settings.tab.modules"),content:[o,...a]}),s=Lt({value:hd(),options:[{value:"auto",label:p("common.lang.auto")},{value:"ru",label:p("common.lang.ru")},{value:"en",label:p("common.lang.en")}],onChange:x=>{Px(x)}}),l=Lt({value:dh(),options:["br","bl","tr","tl"].map(x=>({value:x,label:p(`settings.dockPos.${x}`)})),onChange:x=>{l1(x),Sf()?.rerender()}}),c=ce({label:p("settings.updates.check"),variant:"outline",size:"sm",onClick:async()=>{c.disabled=!0;try{const x=await rs(!0);x?.hasUpdate?ke({title:`${p("common.updateAvailable")}: v${x.latestVersion}`,variant:"success"}):ke(x?{title:`${p("common.upToDate")}: v${x.currentVersion}`,variant:"success"}:{title:p("common.updateFailed"),variant:"destructive"})}finally{c.disabled=!1}}}),u=at({title:p("settings.general"),content:[m("div",{className:"ehx-hub-stack"},[be({label:p("common.language"),control:s}),be({label:p("settings.dockPos"),control:l}),m("div",{className:"ehx-hub-mod-right"},[c])])]}),d=Yt({text:p("antiban.ok"),variant:"success"}),h=ce({label:p("antiban.reset"),variant:"outline",size:"sm",onClick:()=>{Xx(),g()}}),g=()=>{const x=oo();if(x>0){const v=Math.max(1,Math.ceil(x/1e3));d.textContent=`${p("antiban.cooldown")} ${v}s`,d.className="ehx-ui-badge ehx-ui-badge--destructive",h.hidden=!1}else d.textContent=p("antiban.ok"),d.className="ehx-ui-badge ehx-ui-badge--success",h.hidden=!0};e.updateAntibanStatus=g,g();const b=Lt({value:fa(),options:["safe","balanced","fast"].map(x=>({value:x,label:p(`antiban.profile.${x}`)})),onChange:x=>{qx(x)}}),f=at({title:p("antiban.title"),content:[m("div",{className:"ehx-hub-stack"},[be({label:p("antiban.profile"),control:b}),be({label:p("antiban.status"),control:m("div",{className:"ehx-hub-mod-right"},[d,h])})])]});return m("div",{className:"ehx-hub-stack"},[u,f,i])}function LP(){const e=Jp(),t=m("div",{className:"ehx-hub-grid"}),n=new Map,r=d=>{for(const[h,g]of n)g.dataset.active=h===d?"1":"0"};for(const d of ol){const h=qp[d],g=Am({bg:h.bg,surface:h.surface,accent:h.accent}),b=m("button",{type:"button",className:"ehx-hub-swatch-btn",dataset:{active:d===e.preset?"1":"0"},onClick:()=>{const f=ll({preset:d});r(f.preset)}},[g,m("span",{textContent:h.label})]);n.set(d,b),t.appendChild(b)}const o=m("div",{className:"ehx-hub-swatches"}),a=new Map,i=d=>{for(const[h,g]of a)g.dataset.active=h===d?"1":"0"};for(const d of Bp){const h=d==="theme"?"linear-gradient(135deg,#3b82f6,#f43f5e)":d==="zinc"?"#a1a1aa":jp[d],g=m("button",{type:"button",className:"ehx-hub-swatch-btn",dataset:{active:d===e.accent?"1":"0"},onClick:()=>{const b=ll({accent:d});i(b.accent)}},[m("span",{className:"ehx-hub-dot",style:{background:h}}),m("span",{textContent:p(`settings.accent.${d}`)})]);a.set(d,g),o.appendChild(g)}const s=Lt({value:e.radius,options:Hp.map(d=>({value:d,label:p(`settings.radius.${d}`)})),onChange:d=>{ll({radius:d})}}),l=m("div",{className:"ehx-hub-example"},[m("span",{className:"ehx-hub-example-k",textContent:p("settings.example")}),m("div",{className:"ehx-hub-preview"},[m("span",{className:"ehx-hub-label",textContent:p("settings.preview.title")}),Yt({text:p("settings.preview.tag"),variant:"secondary"}),Yt({text:"female:mind control",variant:"default"}),ce({label:p("settings.preview.btn"),size:"sm",variant:"default"})])]),c="https://github.com/bropines/exhentai-auth-userscript/releases/latest/download/ehx-preload.user.css",u=at({title:p("stylus.title"),content:[m("div",{className:"ehx-hub-stack"},[m("p",{className:"ehx-hub-muted",textContent:p("stylus.desc")}),m("div",{className:"ehx-hub-mod-right"},[ce({label:p("stylus.install"),href:c,target:"_blank",size:"sm",variant:"default"}),ce({label:p("stylus.copyUrl"),size:"sm",variant:"outline",onClick:()=>{Nt(c),ke({title:p("common.copied"),variant:"success"})}})])])]});return m("div",{className:"ehx-hub-stack"},[at({title:p("settings.shadcn.preset"),content:[t]}),at({title:p("settings.shadcn.accent"),content:[m("div",{className:"ehx-hub-stack"},[o,be({label:p("settings.shadcn.radius"),control:s}),l])]}),u])}function $P(){const e=ce({label:`${p("shell.clearCache")} (${t_()})`,variant:"outline",size:"sm",onClick:()=>{n_(),e.textContent=`${p("shell.clearCache")} (0)`,ke({title:p("shell.cacheCleared"),variant:"success"})}});return m("div",{className:"ehx-hub-stack"},[at({title:p("mod.app.shell.name"),content:[m("div",{className:"ehx-hub-stack"},[m("p",{className:"ehx-hub-muted",textContent:p("mod.app.shell.desc")}),m("div",{className:"ehx-hub-mod-right"},[e])])]})])}function AP(){const e=qn(),t=et({checked:e.showChips,onChange:b=>{Za({showChips:b}),Rl()}}),n=Lt({value:String(e.cacheTtlDays),options:[{value:"1",label:"1d"},{value:"7",label:"7d"},{value:"30",label:"30d"}],onChange:b=>{Za({cacheTtlDays:Number(b)||1})}}),r=ce({label:`${p("ts.clearCache")} (${sf()})`,variant:"outline",size:"sm",onClick:()=>{Mk(),r.textContent=`${p("ts.clearCache")} (0)`,ke({title:p("ts.cacheCleared"),variant:"success"})}}),o=ce({label:"Purge expired",variant:"outline",size:"sm",onClick:()=>{const b=Nk();r.textContent=`${p("ts.clearCache")} (${sf()})`,ke({title:`Purged: ${b}`,variant:"success"})}}),a={female:"#f472b6",male:"#60a5fa",artist:"#fbbf24",group:"#fbbf24",parody:"#a78bfa",character:"#a78bfa",language:"#34d399",mixed:"#fb923c",other:"#a1a1aa"},i=new Map,s=m("div",{style:{display:"grid",gridTemplateColumns:"repeat(auto-fill, minmax(120px, 1fr))",gap:"6px"}});for(const[b,f]of Object.entries(a)){const x=document.createElement("input");x.type="color",x.value=e.colors[b]??f,x.style.cssText="width:24px;height:24px;padding:0;border:1px solid var(--ehx-border);border-radius:4px;background:transparent;cursor:pointer;",x.addEventListener("change",()=>{const v=qn().colors;Za({colors:{...v,[b]:x.value}}),Rl()}),i.set(b,x),s.appendChild(m("label",{style:{display:"flex",alignItems:"center",gap:"6px",fontSize:"12px",cursor:"pointer"}},[x,m("span",{textContent:b})]))}const l=ce({label:"Reset colors",variant:"outline",size:"sm",onClick:()=>{Za({colors:{}});for(const[b,f]of i)f.value=a[b]??"#a1a1aa";Rl()}}),c=m("div",{className:"ehx-hub-bm-list"}),u=()=>{c.textContent="";const b=Wr();if(b.length===0){c.appendChild(m("p",{className:"ehx-hub-muted",textContent:p("ts.noBookmarks")}));return}for(const f of b){const x=f.ns?`${f.ns}:${f.tn}`:f.tn,v=m("button",{type:"button",className:"ehx-hub-bm-del",textContent:"×",title:p("ts.unpin"),onClick:()=>{Nl(f.ns,f.tn),u()}});c.appendChild(m("span",{className:"ehx-hub-bm-pill"},[m("span",{textContent:x}),v]))}};u();const d=In({placeholder:'[{"ns":"female","tn":"mind control"}]',rows:2}),h=ce({label:p("tracker.import"),variant:"outline",size:"sm",onClick:()=>{const b=Bk(d.value);b>0&&(d.value="",u(),ke({title:`${p("tracker.imported")}: ${b}`,variant:"success"}))}}),g=ce({label:p("ts.copyBookmarks"),variant:"outline",size:"sm",onClick:()=>{Nt(Ok()),ke({title:p("common.copied"),variant:"success"})}});return m("div",{className:"ehx-hub-stack"},[at({title:p("mod.search.tagSuggest.name"),content:[m("div",{className:"ehx-hub-stack"},[be({label:p("ts.chipsToggle"),control:t}),be({label:p("ts.cacheTtl"),control:n}),m("div",{className:"ehx-hub-mod-right"},[o,r])])]}),at({title:"Tag colors",content:[m("div",{className:"ehx-hub-stack"},[s,m("div",{className:"ehx-hub-mod-right"},[l])])]}),at({title:p("ts.bookmarksManage"),content:[m("div",{className:"ehx-hub-stack"},[c,m("div",{className:"ehx-hub-block"},[m("span",{className:"ehx-hub-label",textContent:p("ts.importBookmarks")}),d]),m("div",{className:"ehx-hub-mod-right"},[g,h])])]})])}function MP(){const e=Pt(),t=l=>{ai(l),vf()},n=gt({type:"number",value:String(e.minPages),className:"ehx-hub-num",onChange:()=>t({minPages:Math.max(0,Number.parseInt(n.value,10)||0)})}),r=gt({type:"number",value:String(e.minRating),className:"ehx-hub-num",onChange:()=>t({minRating:Math.max(0,Math.min(5,Number.parseFloat(r.value)||0))})});r.setAttribute("step","0.5");const o=In({value:e.titleRegex,rows:2,onChange:()=>t({titleRegex:o.value})}),a=In({value:e.uploaderRegex,rows:2,onChange:()=>t({uploaderRegex:a.value})}),i=In({value:e.tagRegex,rows:2,onChange:()=>t({tagRegex:i.value})}),s=In({placeholder:"Paste exported JSON...",rows:2});return m("div",{className:"ehx-hub-stack"},[at({title:p("mod.gallery.tracker.name"),content:[m("div",{className:"ehx-hub-stack"},[be({label:p("tracker.showBar"),control:et({checked:e.showBar,onChange:l=>t({showBar:l})})}),be({label:p("tracker.softHide"),control:et({checked:e.softHide,onChange:l=>t({softHide:l})})}),be({label:p("tracker.hideVisited"),control:et({checked:e.hideVisited,onChange:l=>t({hideVisited:l})})}),be({label:p("tracker.showHidden"),control:et({checked:e.showHidden,onChange:l=>t({showHidden:l})})}),be({label:p("tracker.showRelativeTime"),control:et({checked:e.showRelativeTime,onChange:l=>t({showRelativeTime:l})})}),be({label:p("tracker.tagPreview"),control:et({checked:e.tagPreviewOnHover,onChange:l=>t({tagPreviewOnHover:l})})}),m("div",{className:"ehx-hub-mod-right"},[ce({label:p("tracker.openHistory"),size:"sm",variant:"outline",onClick:()=>xf("visited")})])])]}),at({title:p("settings.tab.filters"),content:[m("div",{className:"ehx-hub-stack"},[be({label:p("tracker.filtersEnabled"),control:et({checked:e.filtersEnabled,onChange:l=>t({filtersEnabled:l})})}),m("div",{className:"ehx-hub-two-col"},[be({label:p("tracker.minPages"),control:n}),be({label:p("tracker.minRating"),control:r})]),m("div",{className:"ehx-hub-block"},[m("span",{className:"ehx-hub-label",textContent:p("tracker.titleRegex")}),o]),m("div",{className:"ehx-hub-block"},[m("span",{className:"ehx-hub-label",textContent:p("tracker.uploaderRegex")}),a]),m("div",{className:"ehx-hub-block"},[m("span",{className:"ehx-hub-label",textContent:p("tracker.tagRegex")}),i,m("div",{className:"ehx-hub-preset-chips"},[m("span",{className:"ehx-hub-muted",textContent:p("settings.regexExamples")}),...["ai generated","chinese","sample|wip"].map(l=>m("button",{type:"button",className:"ehx-hub-preset-chip",textContent:l,onClick:()=>{const c=i.value.trim();i.value=c?`${c}
${l}`:l,i.dispatchEvent(new Event("change"))}}))])]),m("div",{className:"ehx-hub-block"},[s]),m("div",{className:"ehx-hub-mod-right"},[ce({label:p("tracker.export"),size:"sm",variant:"outline",onClick:()=>{Nt(mp()),ke({title:p("common.copied"),variant:"success"})}}),ce({label:p("tracker.import"),size:"sm",variant:"outline",onClick:()=>{const l=Ys(s.value),c=l.visited+l.hidden+l.downloaded;s.value="",vf(),ke({title:`${p("tracker.imported")}: ${c}`,variant:"success"})}})])])]})])}function NP(){const e=(o,a,i)=>{const s=document.createElement("select");s.className="ehx-hub-select";for(const[l,c]of a){const u=document.createElement("option");u.value=l,u.textContent=c,s.appendChild(u)}return s.value=o,s.addEventListener("change",()=>i(s.value)),s},t=nn(),n=e(String(t.maxPages),[["0","Unlimited (0)"],["3","3 pages"],["5","5 pages"],["10","10 pages"],["20","20 pages"],["50","50 pages"]],o=>En({maxPages:Number.parseInt(o,10)||0})),r=e(String(t.delayMs),[["800","800 ms (Fast)"],["1500","1500 ms (Default)"],["2500","2500 ms (Safe)"],["4000","4000 ms (Ultra Safe)"]],o=>En({delayMs:Number.parseInt(o,10)||1500}));return m("div",{className:"ehx-hub-stack"},[at({title:p("mod.gallery.autopager.name"),content:[m("div",{className:"ehx-hub-stack"},[be({label:p("ap.infiniteList"),control:et({checked:t.infiniteList,onChange:o=>En({infiniteList:o})})}),be({label:p("ap.moreThumbs"),control:et({checked:t.moreThumbs,onChange:o=>En({moreThumbs:o})})}),be({label:p("ap.commentPause"),control:et({checked:t.commentPauseControl,onChange:o=>En({commentPauseControl:o})})}),be({label:p("ap.prefetchNext"),control:et({checked:t.prefetchNext,onChange:o=>En({prefetchNext:o})})}),be({label:p("ap.liveUrl"),control:et({checked:t.liveUrlUpdate,onChange:o=>En({liveUrlUpdate:o})})}),m("div",{className:"ehx-hub-two-col"},[be({label:p("ap.maxPages"),control:n}),be({label:p("ap.delayMs"),control:r})]),be({label:p("settings.fullWidth"),control:et({checked:t.fullWidth,onChange:o=>{En({fullWidth:o}),Va()}})}),be({label:p("settings.adsBeGone"),control:et({checked:t.adsBeGone,onChange:o=>{En({adsBeGone:o}),Va()}})})])]})])}function IP(){const e=Fa(),t=(i,s)=>be({label:s,control:et({checked:!!e[i],onChange:l=>{So({[i]:l})}})}),n=document.createElement("select");n.className="ehx-hub-select";for(const[i,s]of[["0","0 ms (Instant)"],["300","300 ms"],["600","600 ms (Default)"],["1000","1000 ms"]]){const l=document.createElement("option");l.value=i,l.textContent=s,n.appendChild(l)}n.value=String(e.hoverPreviewDelayMs),n.addEventListener("change",()=>{So({hoverPreviewDelayMs:Number.parseInt(n.value,10)||600})});const r=gt({type:"text",value:e.commentHideUsers,placeholder:"spammer1, bot2",onChange:()=>So({commentHideUsers:r.value})}),o=gt({type:"text",value:e.commentHideKeywords,placeholder:"promo, discord.gg",onChange:()=>So({commentHideKeywords:o.value})}),a=m("div",{className:"ehx-hub-example"},[m("span",{className:"ehx-hub-example-k",textContent:p("settings.example")}),m("div",{className:"ehx-hub-preset-chips"},[Yt({text:"Masterwork · 12.4x",variant:"success"}),Yt({text:"mind control ⧉",variant:"secondary"}),Yt({text:".torrent · Magnet",variant:"outline"})])]);return m("div",{className:"ehx-hub-stack"},[a,at({title:p("mod.gallery.enhancer.name"),content:[m("div",{className:"ehx-hub-stack"},[t("quickFavorite",p("enh.quickFav")),t("betterPopups",p("enh.betterPopups")),t("copyMagnet",p("enh.copyMagnet")),t("quickSingleTorrent",p("enh.quickTorrent")),t("torrentTableActions",p("enh.torrentTableActions")),t("alternativeRating",p("enh.altRating")),t("galleryTagSearch",p("enh.galleryTagSearch"))])]}),at({title:p("enh.hoverPreview"),content:[m("div",{className:"ehx-hub-stack"},[t("thumbHoverPreview",p("enh.hoverPreview")),be({label:p("enh.hoverDelayMs"),control:n})])]}),at({title:p("ap.comments"),content:[m("div",{className:"ehx-hub-stack"},[t("commentUrlLinks",p("enh.commentLinks")),m("div",{className:"ehx-hub-block"},[m("span",{className:"ehx-hub-label",textContent:p("enh.commentHideUsers")}),r]),m("div",{className:"ehx-hub-block"},[m("span",{className:"ehx-hub-label",textContent:p("enh.commentHideKeywords")}),o])])]}),at({title:p("settings.general"),content:[m("div",{className:"ehx-hub-stack"},[t("japaneseTabTitle",p("enh.jpTitle")),t("jumpButtons",p("enh.jumpButtons")),t("openInNewTab",p("enh.openNewTab")),t("improvedNavBar",p("enh.improvedNav")),t("collectDawnReward",p("enh.dawnReward")),t("keyboardNav",p("enh.keyNav")),t("mpvEnhancer",p("enh.mpv"))])]})])}function zP(){const e=Zt(),t=(y,q)=>be({label:q,control:et({checked:!!e[y],onChange:z=>{e[y]=z,Ve({[y]:z})}})}),n=Lt({value:e.viewMode,options:[{value:"single",label:p("reader.modeSingle")},{value:"double",label:p("reader.modeDouble")},{value:"scroll-v",label:p("reader.modeScrollV")},{value:"scroll-h",label:p("reader.modeScrollH")}],onChange:y=>{e.viewMode=y,Ve({viewMode:e.viewMode})}}),r=Lt({value:e.wheelAction,options:[{value:"zoom",label:p("reader.wheelZoom")},{value:"page",label:p("reader.wheelPage")}],onChange:y=>{e.wheelAction=y,Ve({wheelAction:e.wheelAction})}}),o=(y,q,z)=>{const Z=document.createElement("select");if(Z.className="ehx-hub-select",Z.style.cssText="height:28px;padding:0 8px;border-radius:6px;border:1px solid var(--ehx-border);background:var(--ehx-background);color:var(--ehx-foreground);font-size:12px;",q!==null){const F=document.createElement("option");F.value="",F.textContent=q,Z.appendChild(F)}for(const F of Ga){if(!F.code)continue;const se=document.createElement("option");se.value=F.code,se.textContent=`${F.name} (${F.code})`,Z.appendChild(se)}return Z.value=y,Z.addEventListener("change",()=>z(Z.value)),Z},a=o(e.lensTargetLang,null,y=>{e.lensTargetLang=y||"ru",Ve({lensTargetLang:e.lensTargetLang})}),i=o(e.lensSourceLang,p("reader.opt.auto"),y=>{e.lensSourceLang=y,Ve({lensSourceLang:y})}),s=o(e.lensOcrLang,p("reader.opt.auto"),y=>{e.lensOcrLang=y,Ve({lensOcrLang:y})}),l=Lt({value:e.lensTileLongImages,options:[{value:"auto",label:p("reader.opt.auto")},{value:"off",label:p("reader.opt.off")}],onChange:y=>{e.lensTileLongImages=y,Ve({lensTileLongImages:e.lensTileLongImages})}}),c=Lt({value:e.lensReflowHorizontal,options:[{value:"auto",label:p("reader.opt.auto")},{value:"on",label:p("reader.opt.on")},{value:"off",label:p("reader.opt.off")}],onChange:y=>{e.lensReflowHorizontal=y,Ve({lensReflowHorizontal:e.lensReflowHorizontal})}}),u=Lt({value:e.lensVerticalText,options:[{value:"auto",label:p("reader.opt.auto")},{value:"keep",label:p("reader.opt.keep")},{value:"horizontal",label:p("reader.opt.horizontal")}],onChange:y=>{e.lensVerticalText=y,Ve({lensVerticalText:e.lensVerticalText})}}),d=Lt({value:e.lensTextAlign,options:[{value:"auto",label:p("reader.opt.auto")},{value:"left",label:p("reader.opt.left")},{value:"center",label:p("reader.opt.center")},{value:"right",label:p("reader.opt.right")}],onChange:y=>{e.lensTextAlign=y,Ve({lensTextAlign:e.lensTextAlign})}}),h=Lt({value:e.lensEraseMode,options:[{value:"patch",label:p("reader.lensErasePatch")},{value:"hull",label:p("reader.lensEraseHull")}],onChange:y=>{e.lensEraseMode=y,Ve({lensEraseMode:e.lensEraseMode})}}),g=Lt({value:String(e.lensSupersample),options:[{value:"1",label:"1x"},{value:"2",label:"2x"},{value:"3",label:"3x"}],onChange:y=>{e.lensSupersample=Number(y)||2,Ve({lensSupersample:e.lensSupersample})}}),b=(y,q,z)=>{const Z=document.createElement("select");Z.className="ehx-hub-select";for(const[F,se]of q){const A=document.createElement("option");A.value=F,A.textContent=se,Z.appendChild(A)}return Z.value=y,Z.addEventListener("change",()=>z(Z.value)),Z},f=m("div",{className:"ehx-hub-manga-bubble",textContent:p("settings.bubbleSample")}),x=()=>{f.style.fontFamily=e.lensFontFamily||"system-ui, -apple-system, sans-serif",f.style.fontWeight=String(e.lensFontWeight),f.style.lineHeight=String(e.lensLineSpacing),f.style.fontSize=`${Math.max(12,Math.min(22,e.lensMangaMinPx||14))}px`,f.style.color=e.lensTextColor||"#09090b",f.style.background=e.lensFillColor||"#ffffff",f.style.textAlign=e.lensTextAlign==="auto"?"center":e.lensTextAlign;const y=Math.max(0,Math.min(4,e.lensOutlineScale*.6)),q=e.lensOutlineColor||"#ffffff";f.style.textShadow=y>0?`${y}px 0 ${q}, -${y}px 0 ${q}, 0 ${y}px ${q}, 0 -${y}px ${q}`:"none"};x();const v=b(e.lensFontFamily,[["","System UI (Default)"],['"Comic Sans MS", "CC Wild Words", cursive',"Comic / Manga"],['"Noto Sans", sans-serif',"Noto Sans"],["Inter, system-ui, sans-serif","Inter"],["Roboto, sans-serif","Roboto"],["Georgia, serif","Georgia (Serif)"],["ui-monospace, monospace","Monospace"]],y=>{e.lensFontFamily=y,Ve({lensFontFamily:y}),x()}),w=y=>{const q=["","#000000","#ffffff","#18181b","#fefce8","#facc15"],z=m("div",{className:"ehx-hub-swatch-row"}),Z=[],F=()=>{Z.forEach(se=>{se.dataset.active=se.dataset.color===e[y]?"1":"0"})};for(const se of q){const A=document.createElement("button");A.type="button",A.className="ehx-hub-color-chip",A.dataset.color=se,se?(A.style.background=se,A.title=se):A.textContent=p("settings.auto"),A.addEventListener("click",()=>{e[y]=se,Ve({[y]:se}),F(),x()}),Z.push(A),z.appendChild(A)}return F(),z},k=ce({label:p("reader.lensClearCache"),variant:"outline",size:"sm",onClick:()=>{i0().then(()=>{k.textContent=`${p("reader.lensClearCache")} (0, 0.0 MB)`,ke({title:p("reader.lensCacheCleared"),variant:"success"})})}});a0().then(y=>{const q=(y.bytes/1048576).toFixed(1);k.textContent=`${p("reader.lensClearCache")} (${y.entries}, ${q} MB)`});const _=yl(),S=document.createElement("select");S.style.cssText="height:28px;padding:0 8px;border-radius:6px;border:1px solid var(--ehx-border);background:var(--ehx-background);color:var(--ehx-foreground);font-size:12px;";for(const y of["google","yandex","lara","deeplfree","openai","gemini","deepl","none"]){const q=document.createElement("option");q.value=y,q.textContent=y==="none"?"Disabled":y.toUpperCase(),S.appendChild(q)}S.value=_.provider;const P=o(_.language,null,y=>{_.language=y||"ru",qt({language:_.language})}),C=b(_.fallbackOrder,[["yandex,lara,deeplfree","Yandex → Lara → DeepL Free"],["yandex","Yandex only"],["google,yandex","Google → Yandex"],["lara,deeplfree","Lara → DeepL Free"],["","No fallback"]],y=>{_.fallbackOrder=y,qt({fallbackOrder:y})}),L=gt({value:_.openaiBaseUrl,placeholder:"https://api.openai.com/v1",onChange:()=>qt({openaiBaseUrl:L.value})}),I=gt({type:"password",value:_.openaiApiKey,onChange:()=>qt({openaiApiKey:I.value})}),M=gt({value:_.openaiModel,placeholder:"gpt-4o-mini",onChange:()=>qt({openaiModel:M.value})}),D=document.createElement("select");D.style.cssText=S.style.cssText;const W=document.createElement("option");W.value="",W.textContent="Custom",D.appendChild(W);for(const y of Eh){const q=document.createElement("option");q.value=y.id,q.textContent=y.name,D.appendChild(q)}D.addEventListener("change",()=>{const y=Eh.find(q=>q.id===D.value);y&&(L.value=y.baseUrl,M.value=y.model,qt({openaiBaseUrl:y.baseUrl,openaiModel:y.model}))});const Y=gt({type:"password",value:_.geminiApiKey,onChange:()=>qt({geminiApiKey:Y.value})}),de=gt({value:_.geminiModel,placeholder:"gemini-2.5-flash",onChange:()=>qt({geminiModel:de.value})}),X=gt({type:"password",value:_.deeplApiKey,onChange:()=>qt({deeplApiKey:X.value})}),Q=Lt({value:_.deeplTier,options:[{value:"free",label:"Free"},{value:"pro",label:"Pro"}],onChange:y=>{_.deeplTier=y==="pro"?"pro":"free",qt({deeplTier:_.deeplTier})}}),re=m("div",{className:"ehx-hub-stack"},[be({label:p("tx.openaiPreset"),control:D}),be({label:p("tx.baseUrl"),control:L}),be({label:p("tx.apiKey"),control:I}),be({label:p("tx.model"),control:M})]),G=m("div",{className:"ehx-hub-stack"},[be({label:p("tx.apiKey"),control:Y}),be({label:p("tx.model"),control:de})]),T=m("div",{className:"ehx-hub-stack"},[be({label:p("tx.apiKey"),control:X}),be({label:p("tx.deeplTier"),control:Q})]),B=()=>{const y=_.provider;re.style.display=y==="openai"?"":"none",G.style.display=y==="gemini"?"":"none",T.style.display=y==="deepl"?"":"none"};S.addEventListener("change",()=>{_.provider=S.value,qt({provider:_.provider}),B()}),B();const oe=ce({label:p("reader.clearImageCache"),variant:"outline",size:"sm",onClick:()=>{k0().then(()=>{oe.textContent=`${p("reader.clearImageCache")} (0, 0.0 MB)`,ke({title:p("reader.imageCacheCleared"),variant:"success"})})}});return w0().then(y=>{const q=(y.bytes/1048576).toFixed(1);oe.textContent=`${p("reader.clearImageCache")} (${y.count}, ${q} MB)`}),m("div",{className:"ehx-hub-stack"},[at({title:p("mod.gallery.reader.name"),content:[m("div",{className:"ehx-hub-stack"},[be({label:p("reader.viewMode"),control:n}),be({label:p("reader.wheelAction"),control:r}),m("div",{className:"ehx-hub-two-col"},[t("interceptThumbs",p("reader.interceptThumbs")),t("rtl",p("reader.rtl")),t("firstPageSingle",p("reader.firstPageSingle")),t("autoWideSingle",p("reader.autoWideSingle")),t("prefetchNext",p("reader.prefetchNext")),t("cacheImages",p("reader.cacheImages")),t("showThumbnails",p("reader.showThumbnails")),t("animations",p("reader.animations"))]),m("p",{className:"ehx-hub-muted",textContent:p("reader.safePrefetchNote")}),m("div",{className:"ehx-hub-mod-right"},[oe])])]}),at({title:p("reader.lensTitle"),content:[m("div",{className:"ehx-hub-stack"},[m("div",{className:"ehx-hub-example"},[m("span",{className:"ehx-hub-example-k",textContent:p("settings.bubblePreview")}),f]),m("div",{className:"ehx-hub-two-col"},[t("lensEnabled",p("reader.lensEnabled")),t("lensMangaMode",p("reader.lensMangaMode")),t("lensBubbleShape",p("reader.lensBubbleShape")),t("lensFitToBox",p("reader.lensFitToBox")),t("lensKeepMinSize",p("reader.lensKeepMinSize")),t("lensDrawBackground",p("reader.lensDrawBackground")),t("lensPersistCache",p("reader.lensPersistCache"))]),m("div",{className:"ehx-hub-two-col"},[be({label:p("reader.lensTargetLang"),control:a}),be({label:p("reader.lensSourceLang"),control:i}),be({label:p("reader.lensOcrLang"),control:s}),be({label:p("reader.lensTileLongImages"),control:l})]),be({label:p("reader.lensReflowHorizontal"),control:c}),be({label:p("reader.lensVerticalText"),control:u}),be({label:p("reader.lensTextAlign"),control:d}),be({label:p("reader.lensEraseMode"),control:h}),be({label:p("reader.lensSupersample"),control:g}),m("div",{className:"ehx-hub-two-col"},[be({label:p("reader.lensMangaBoxGrowth"),control:b(String(e.lensMangaBoxGrowth),[["1","1.0x (Exact)"],["1.25","1.25x"],["1.45","1.45x (Default)"],["1.7","1.7x (Wide)"],["2","2.0x (Max)"]],y=>{e.lensMangaBoxGrowth=Number(y),Ve({lensMangaBoxGrowth:e.lensMangaBoxGrowth})})}),be({label:p("reader.lensMangaMinPx"),control:b(String(e.lensMangaMinPx),[["0","Off (0px)"],["12","12 px"],["14","14 px (Default)"],["16","16 px"],["18","18 px"],["22","22 px"]],y=>{e.lensMangaMinPx=Number(y),Ve({lensMangaMinPx:e.lensMangaMinPx}),x()})}),be({label:p("reader.lensLineSpacing"),control:b(String(e.lensLineSpacing),[["1","1.0x (Tight)"],["1.15","1.15x"],["1.25","1.25x (Default)"],["1.4","1.4x (Loose)"],["1.6","1.6x"]],y=>{e.lensLineSpacing=Number(y),Ve({lensLineSpacing:e.lensLineSpacing}),x()})}),be({label:p("reader.lensHullPadding"),control:b(String(e.lensHullPadding),[["0.2","0.2 (Tight)"],["0.45","0.45 (Default)"],["0.75","0.75 (Wide)"],["1.1","1.1 (Full)"]],y=>{e.lensHullPadding=Number(y),Ve({lensHullPadding:e.lensHullPadding})})}),be({label:p("reader.lensPatchPadding"),control:b(String(e.lensPatchPadding),[["0.8","0.8x"],["1","1.0x (Default)"],["1.3","1.3x"],["1.6","1.6x"],["2","2.0x"]],y=>{e.lensPatchPadding=Number(y),Ve({lensPatchPadding:e.lensPatchPadding})})}),be({label:p("reader.lensOutlineScale"),control:b(String(e.lensOutlineScale),[["0","Off (0x)"],["0.5","0.5x (Subtle)"],["1","1.0x (Default)"],["2","2.0x (Bold)"],["3.5","3.5x (Heavy)"]],y=>{e.lensOutlineScale=Number(y),Ve({lensOutlineScale:e.lensOutlineScale}),x()})}),be({label:p("reader.lensMinReadablePx"),control:b(String(e.lensMinReadablePx),[["0","Off (0px)"],["10","10 px"],["12","12 px (Default)"],["14","14 px"],["16","16 px"],["20","20 px"]],y=>{e.lensMinReadablePx=Number(y),Ve({lensMinReadablePx:e.lensMinReadablePx})})}),be({label:p("reader.lensFontWeight"),control:b(String(e.lensFontWeight),[["300","300 (Light)"],["400","400 (Regular)"],["500","500 (Medium)"],["600","600 (Semibold)"],["700","700 (Bold)"],["800","800 (Extrabold)"]],y=>{e.lensFontWeight=Number(y),Ve({lensFontWeight:e.lensFontWeight}),x()})}),be({label:p("reader.lensJpegQuality"),control:b(String(e.lensJpegQuality),[["0.4","0.4 (Fast)"],["0.6","0.6 (Balanced)"],["0.8","0.8 (High)"],["0.95","0.95 (Max)"]],y=>{e.lensJpegQuality=Number(y),Ve({lensJpegQuality:e.lensJpegQuality})})}),be({label:p("reader.lensMaxSide"),control:b(String(e.lensMaxSide),[["1200","1200 px (Fast)"],["1600","1600 px (Default)"],["2400","2400 px (HD)"],["4000","4000 px (Max)"]],y=>{e.lensMaxSide=Number(y),Ve({lensMaxSide:e.lensMaxSide})})})]),be({label:p("reader.lensFontFamily"),control:v}),m("div",{className:"ehx-hub-two-col"},[be({label:p("reader.lensTextColor"),control:w("lensTextColor")}),be({label:p("reader.lensOutlineColor"),control:w("lensOutlineColor")}),be({label:p("reader.lensFillColor"),control:w("lensFillColor")})]),m("div",{className:"ehx-hub-mod-right"},[ce({label:p("reader.lensResetDefaults"),variant:"outline",size:"sm",onClick:()=>{Object.assign(e,bo),Ve({...bo}),x(),ke({title:p("reader.lensResetDefaults"),variant:"success"})}}),k])])]}),at({title:p("tx.title"),content:[m("div",{className:"ehx-hub-stack"},[m("div",{className:"ehx-hub-two-col"},[be({label:p("tx.provider"),control:S}),be({label:p("tx.language"),control:P})]),be({label:p("tx.fallback"),control:et({checked:_.fallback,onChange:y=>{_.fallback=y,qt({fallback:y})}})}),be({label:p("tx.fallbackOrder"),control:C}),re,G,T])]})])}function RP(){const e=cr()==="favorites";return m("div",{className:"ehx-hub-stack"},[at({title:p("mod.favorites.export.name"),content:[m("div",{className:"ehx-hub-stack"},[m("p",{className:"ehx-hub-muted",textContent:p("mod.favorites.export.desc")}),e?m("div",{className:"ehx-hub-mod-right"},[ce({label:p("fav.exportBtn"),variant:"default",size:"sm",onClick:()=>{wf(),Xa()}})]):m("p",{className:"ehx-hub-muted",textContent:"Open /favorites.php to launch the exporter."})])]})])}function DP(e){const t=[{value:"general",label:p("settings.tab.general"),content:()=>TP(e)}];return sn(ar)&&t.push({value:"appearance",label:p("settings.tab.appearance"),content:()=>LP()}),sn(Qh)&&t.push({value:"shell",label:p("settings.tab.shell"),content:()=>$P()}),sn("search.tagSuggest")&&t.push({value:"tagSuggest",label:p("settings.tab.tagSuggest"),content:()=>AP()}),sn("gallery.tracker")&&t.push({value:"tracker",label:p("settings.tab.tracker"),content:()=>MP()}),sn("gallery.autopager")&&t.push({value:"autopager",label:p("settings.tab.autopager"),content:()=>NP()}),sn("gallery.enhancer")&&t.push({value:"enhancer",label:p("settings.tab.enhancer"),content:()=>IP()}),sn(Ea)&&t.push({value:"reader",label:p("settings.tab.reader"),content:()=>zP()}),sn("favorites.export")&&t.push({value:"favExport",label:p("settings.tab.favExport"),content:()=>RP()}),t}function wf(){if(!jn)return;const e=jn;jn=null,Wn?.destroy(),Wn=null,Oo?.(),Oo=null,Bo?.(),Bo=null,Ho?.(),Ho=null,Fo?.(),Fo=null,e.close()}function ql(e){bt("ehx-settings-hub",SP);const t=e;if(jn){Wn?.select(t,!1);return}as("settings-hub");const n={},r=(u,d)=>{Wn?.destroy();const h=DP(n),b=h.some(x=>x.type!=="group"&&x.type!=="separator"&&x.value===u)?u:"general",f=_x({items:h,value:b,className:"ehx-hub-sidetabs",titles:!0});Wn=f,d.replaceChildren(f.element)},o=m("div",{});r(t,o);const a=hr({title:p("settings.title"),className:"ehx-hub-dialog",content:o,onClose:()=>{jn=null,Wn?.destroy(),Wn=null,Oo?.(),Oo=null,Bo?.(),Bo=null,Ho?.(),Ho=null,Fo?.(),Fo=null}});jn=a;const i=u=>{(u.key==="Control"||u.ctrlKey)&&o.classList.add("ehx-hub-ctrl-mode")},s=u=>{u.ctrlKey||o.classList.remove("ehx-hub-ctrl-mode")},l=()=>{o.classList.remove("ehx-hub-ctrl-mode")};window.addEventListener("keydown",i),window.addEventListener("keyup",s),window.addEventListener("blur",l),Fo=()=>{window.removeEventListener("keydown",i),window.removeEventListener("keyup",s),window.removeEventListener("blur",l),o.classList.remove("ehx-hub-ctrl-mode")};const c=()=>{Ul||!jn||(Ul=!0,queueMicrotask(()=>{if(Ul=!1,!jn)return;const u=Wn?.value()||"general";r(u,o)}))};Oo=gd(c),Ho=no(c),Bo=us(()=>n.updateAntibanStatus?.()),a.open()}os("settings-hub",wf);function jl(){if(ft()!=="exhentai"||!document.body)return!1;const e=Array.from(document.querySelectorAll("img"));if(e.some(r=>{const o=r.src||"";return o.includes("kokomade")||o.includes("sadpanda")}))return!0;const t=(document.body.innerText||"").trim();return!!!document.querySelector("#nb, #toppane, .ido, #gdt, .itg, #i1")&&t.length===0&&e.length<=1}function OP(){return ft()==="forums"?(document.body?.innerHTML||"").includes("Welcome Guest"):location.pathname.includes("/bounce_login.php")}function BP(e,t){if(ft()==="exhentai"){if(jl())return"sad_panda";if(!((Ft(t.ipb_member_id)||Ft(e.ipb_member_id))&&(Ut(t.ipb_pass_hash)||Ut(e.ipb_pass_hash))))return"missing_credentials";const o=(t.igneous??"").toLowerCase();if(o==="mystery"||o==="deleted"){if(!Ht(e.igneous))return"igneous_mystery"}else if(!o&&!Ht(e.igneous))return"missing_igneous"}return OP()?"unauthenticated_page":null}let Nn=null,kf=null;async function Pf(){let e=Fn();const t=await r1(),n=ft(),r=[];if(e.autoSyncEH&&(n==="ehentai"||n==="forums")){const o={};Ft(t.ipb_member_id)&&t.ipb_member_id!==e.ipb_member_id&&(o.ipb_member_id=t.ipb_member_id),Ut(t.ipb_pass_hash)&&t.ipb_pass_hash!==e.ipb_pass_hash&&(o.ipb_pass_hash=t.ipb_pass_hash),Object.keys(o).length>0&&(e=Rr(o)),Ft(e.ipb_member_id)&&Dr("ipb_member_id",e.ipb_member_id,".exhentai.org"),Ut(e.ipb_pass_hash)&&Dr("ipb_pass_hash",e.ipb_pass_hash,".exhentai.org")}if(n==="exhentai"){if(e.syncFromExHentai){const s={};Ft(t.ipb_member_id)&&t.ipb_member_id!==e.ipb_member_id&&(s.ipb_member_id=t.ipb_member_id),Ut(t.ipb_pass_hash)&&t.ipb_pass_hash!==e.ipb_pass_hash&&(s.ipb_pass_hash=t.ipb_pass_hash),Object.keys(s).length>0&&(e=Rr(s))}const o=[],a=t.igneous;Ht(a)?a!==e.igneous&&(e=Rr({igneous:a})):Ht(e.igneous)&&o.push(Dr("igneous",e.igneous,".exhentai.org").then(s=>({key:"igneous",ok:s})));for(const s of["ipb_member_id","ipb_pass_hash","nw","datatags"]){const l=e[s];!l||t[s]===l||s==="ipb_member_id"&&!Ft(l)||s==="ipb_pass_hash"&&!Ut(l)||o.push(Dr(s,l,".exhentai.org").then(c=>({key:s,ok:c})))}const i=await Promise.all(o);for(const s of i)s.ok&&r.push(s.key)}return{restoredKeys:r,currentCookies:t}}function Sf(){return Nn}const HP=[{id:"auth",name:()=>p("auth.moduleName"),description:()=>p("auth.moduleDesc"),pages:"any",defaultEnabled:!0,locked:!0,persistent:!0,early(){kf=Pf()},mount(){!Gl()&&!Nn&&(Nn=h1()),(kf??Pf()).then(async({restoredKeys:n,currentCookies:r})=>{const o=Fn(),a=ft(),i=a1();if(i&&(a==="forums"||a==="ehentai")&&Ft(r.ipb_member_id)&&Ut(r.ipb_pass_hash)){const c=r.ipb_member_id,u=r.ipb_pass_hash,d=await sh(c,u),h={ipb_member_id:c,ipb_pass_hash:u};d&&Ht(d)&&(h.igneous=d);const g=Rr(h);await Or(g),pl(null),location.href=i;return}if(n.some(n1)&&o.autoReload&&jl()&&!d1()){u1(),location.reload();return}jl()||sessionStorage.removeItem("ehx_auth_reloaded");const l=BP(o,r);gl(l!==null&&a==="exhentai"),Nn?.setWarning(l),l&&o.autoOpenOnFail&&!c1()&&Nn?.open(l),rs(!1).then(c=>{c&&Nn?.setUpdateInfo(c)})})},menuCommands(){const e=ft()==="exhentai";return[{id:"auth.open",label:()=>p("menu.open"),action:()=>Nn?.open()},{id:"core.settings",label:()=>p("menu.settings"),action:()=>ql("appearance")},{id:"auth.restore",label:()=>p("menu.restore"),action:async()=>{await Or(Fn()),To(),location.reload()}},{id:"auth.copy",label:()=>p("menu.copyJson"),action:()=>{Nt(ih(Fn())),ke({title:p("common.copied"),variant:"success"})}},{id:"auth.switchSite",label:()=>p(e?"menu.toEH":"menu.toEx"),action:()=>{const t=e?"e-hentai.org":"exhentai.org";location.href=`https://${t}${location.pathname}${location.search}${location.hash}`}},{id:"auth.checkUpdates",label:()=>p("menu.checkUpdates"),action:async()=>{const t=await rs(!0);Nn?.setUpdateInfo(t),t?.hasUpdate?Nn?.open():ke(t?{title:`${p("common.upToDate")}: v${t.currentVersion}`,variant:"success"}:{title:p("common.updateFailed"),variant:"destructive"})}}]}},Tk,Zy,aP,PP,T1,Gw,Ek,wk];function FP(){Sx(),Tx(HP),$x(),no(()=>{ua(),Sf()?.rerender()});const e=()=>{es(),ua(),xa()};document.readyState==="loading"?document.addEventListener("DOMContentLoaded",e,{once:!0}):e()}FP()})();

  } catch (error) {
    console.error("[ExDeck] failed to start", error);
  }
})();
