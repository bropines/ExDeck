// ==UserScript==
// @name         ExDeck
// @namespace    https://github.com/bropines/exhentai-auth-userscript
// @version      2.2.0
// @description  ExDeck — modular ExHentai / E-Hentai suite: auth & cookie guard, shadcn/ui theme, tag autocomplete & chips, visited tracker & regex filters, infinite scroll & perks, page enhancer, and favorites export.
// @author       bropines
// @homepageURL  https://github.com/bropines/exhentai-auth-userscript
// @supportURL   https://github.com/bropines/exhentai-auth-userscript/issues
// @updateURL    https://github.com/bropines/exhentai-auth-userscript/releases/latest/download/exdeck.user.js
// @downloadURL  https://github.com/bropines/exhentai-auth-userscript/releases/latest/download/exdeck.user.js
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
// @connect      upld.e-hentai.org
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
(function(){"use strict";function Fc(){return typeof GM_cookie<"u"&&typeof GM_cookie.list=="function"&&typeof GM_cookie.set=="function"}function ga(e,t){try{return typeof GM_getValue!="function"?t:GM_getValue(e,t)}catch{return t}}function kr(e,t){try{typeof GM_setValue=="function"&&GM_setValue(e,t)}catch{}}function Qt(e){try{if(typeof GM_setClipboard=="function")return GM_setClipboard(e),!0}catch{}return!1}function Ui(e){return new Promise(t=>{if(!Fc()||!GM_cookie){t(null);return}try{GM_cookie.list(e,(n,r)=>{if(r||!Array.isArray(n)){t(null);return}t(n)})}catch{t(null)}})}function Xf(e){return new Promise(t=>{if(!Fc()||!GM_cookie){t(!1);return}try{GM_cookie.set(e,n=>t(!n))}catch{t(!1)}})}function en(e){return new Promise((t,n)=>{if(typeof GM_xmlhttpRequest!="function"){n(new Error("GM_xmlhttpRequest unavailable"));return}GM_xmlhttpRequest({withCredentials:!0,timeout:15e3,...e,onload:r=>t(r),onerror:()=>n(new Error("Network request failed")),ontimeout:()=>n(new Error("Request timed out"))})})}function Jf(e,t){try{if(typeof GM_registerMenuCommand=="function")return GM_registerMenuCommand(e,t)}catch{}return null}function Zf(e){if(e!==null)try{typeof GM_unregisterMenuCommand=="function"&&GM_unregisterMenuCommand(e)}catch{}}function Uc(e,t){console.warn(`[EHX:${e}] ${t}`)}function Qf(e,t,n){n!==void 0?console.error(`[EHX:${e}] ${t}`,n):console.error(`[EHX:${e}] ${t}`)}function Pt(e=location.hostname){const t=e.toLowerCase();return t==="exhentai.org"||t.endsWith(".exhentai.org")?"exhentai":t==="forums.e-hentai.org"?"forums":t==="e-hentai.org"||t.endsWith(".e-hentai.org")?"ehentai":"other"}const eg=["/home.php","/stats.php","/hentaiathome.php","/bitcoin.php","/hathperks.php","/exchange.php","/logs.php","/bounty.php","/news.php"],tg=new Set(["/doujinshi","/manga","/artistcg","/gamecg","/western","/non-h","/imageset","/cosplay","/asianporn","/misc"]);function Pr(e=location){const t=Pt(e.hostname),n=e.pathname;if(n.includes("/bounce_login.php"))return"bounceLogin";if(n.startsWith("/uconfig.php"))return"uconfig";if(n.startsWith("/mytags"))return"mytags";if(n.startsWith("/favorites.php"))return"favorites";if(n.startsWith("/torrents.php")||n.startsWith("/gallerytorrents.php"))return"torrents";if(n.startsWith("/toplist.php"))return"toplist";if(eg.some(r=>n.startsWith(r)))return"ehPage";if(t==="forums")return/[?&]act=Login/i.test(e.search)?"forumLogin":"forum";if(t==="exhentai"||t==="ehentai"){if(/^\/g\/\d+\/[a-f0-9]+/i.test(n))return"galleryDetail";if(/^\/s\/[a-f0-9]+\/\d+-\d+/i.test(n))return"reader";if(/^\/mpv\/\d+\/[a-f0-9]+/i.test(n))return"mpv";if(n==="/"||n==="/watched"||n==="/popular"||tg.has(n.toLowerCase())||n.startsWith("/tag/")||n.startsWith("/uploader/"))return"galleryList"}return"other"}function jc(e=document){return e.querySelector("div.itg.gld")?"t":e.querySelector("table.itg.glte")?"e":e.querySelector("table.itg.gltc")?"l":e.querySelector("table.itg.gltm")?e.querySelector('.searchnav select option[selected], [onchange*="inline_set=dm_"] option:checked')?.value==="p"?"p":"m":null}function Wc(e=location){return/^\/(?:gallerypopups|gallerytorrents|archiver)\.php$/i.test(e.pathname)}function Kc(e){return e==="galleryList"||e==="favorites"}function Vc(e){try{const t=new URL(e);if(t.protocol!=="https:")return!1;const n=Pt(t.hostname);return n==="exhentai"||n==="ehentai"||n==="forums"}catch{return!1}}const ji=new Set;function Rt(e,t){const n=ga(e,void 0);if(n==null)return t;if(typeof n=="string"&&typeof t!="string")try{return JSON.parse(n)}catch{return t}return n}function Et(e,t){kr(e,t===null||typeof t=="string"||typeof t=="number"||typeof t=="boolean"?t:JSON.stringify(t));for(const r of ji)try{r(e,t)}catch{}}function ng(e){return ji.add(e),()=>ji.delete(e)}function Ht(e,t,n){return Rt(`mod.${e}.${t}`,n)}function Bt(e,t,n){Et(`mod.${e}.${t}`,n)}function xa(e,t){const n=Rt(`mod.${e}.state`,{});return{...t,...n&&typeof n=="object"?n:{}}}function Wi(e,t,n){const r={...xa(e,t),...n};return Et(`mod.${e}.state`,r),r}const rg={close:"Close",dismiss:"Dismiss",notifications:"Notifications",search:"Search",noResults:"Nothing found",colorShade:"Shade",colorHue:"Hue",colorPick:"Pick from the screen",preview:"Preview",viewer:"Image viewer",previous:"Previous image",next:"Next image",imageFailed:"The image did not load",expand:"Show labels",collapse:"Icons only",sections:"Sections"};let M="uik";const ba={prefix:M,strings:{},icons:null,root:null,container:null,followFullscreen:!0,hostZIndex:2147483e3},og=/^[a-z][a-z0-9]*$/;function ag(e){if(e.prefix!==void 0){if(!og.test(e.prefix))throw new Error(`pinus-ui-kit: bad prefix "${e.prefix}"`);M=e.prefix}Object.assign(ba,e,{prefix:M,strings:{...ba.strings,...e.strings??{}}})}function Sr(){return ba}function At(e){return e==null?"":typeof e=="function"?e():e}function tn(e){return At(ba.strings[e]??rg[e])}const ig="__P__",sg=e=>e.startsWith("--")?e:e.replace(/[A-Z]/g,t=>`-${t.toLowerCase()}`);function Gc(e,t,n){let r=`${n}${e} {
`;for(const[o,a]of Object.entries(t))r+=`${n}  ${sg(o)}: ${a};
`;return`${r}${n}}
`}function Ue(e){let t="";for(const[n,r]of Object.entries(e))if(n.startsWith("@media")||n.startsWith("@supports")||n.startsWith("@keyframes")||n.startsWith("@container")){t+=`${n} {
`;for(const[o,a]of Object.entries(r))t+=Gc(o,a,"  ");t+=`}
`}else t+=Gc(n,r,"");return t}function Ki(e,t){return e.split(ig).join(t)}const lg=e=>/HTML$/.test(e);function Yc(e,t){for(const n of t)n==null||n===!1||n===""||e.appendChild(typeof n=="string"?document.createTextNode(n):n)}function w(e,t={},n=[]){const r=document.createElement(e);for(const[o,a]of Object.entries(t))if(a!==void 0){if(lg(o))throw new Error(`pinus-ui-kit: el() does not take ${o}`);if(o==="style"&&typeof a=="object"&&a!==null)Object.assign(r.style,a);else if(o==="dataset"&&typeof a=="object"&&a!==null)for(const[i,s]of Object.entries(a))r.dataset[i]=String(s);else o.startsWith("on")&&typeof a=="function"?r.addEventListener(o.slice(2).toLowerCase(),a):r[o]=a}return Yc(r,n),r}const cg="http://www.w3.org/2000/svg";function ht(e,t={},n=[]){const r=document.createElementNS(cg,e);for(const[o,a]of Object.entries(t))if(a!==void 0){if(o==="style")throw new Error("pinus-ui-kit: svgEl() does not take a style attribute");r.setAttribute(o,String(a))}return Yc(r,n),r}const Cr=e=>!!e&&e.nodeType===1;function Xc(e,t){return Cr(e)&&e.localName===t}const We=e=>["path",{d:e}],dg={x:[We("M18 6 6 18"),We("m6 6 12 12")],check:[We("M20 6 9 17l-5-5")],"chevron-down":[We("m6 9 6 6 6-6")],"chevron-up":[We("m18 15-6-6-6 6")],"chevron-left":[We("m15 18-6-6 6-6")],"chevron-right":[We("m9 18 6-6-6-6")],"chevrons-up-down":[We("m7 15 5 5 5-5"),We("m7 9 5-5 5 5")],search:[["circle",{cx:11,cy:11,r:8}],We("m21 21-4.3-4.3")],"loader-circle":[We("M21 12a9 9 0 1 1-6.219-8.56")],"circle-x":[["circle",{cx:12,cy:12,r:10}],We("m15 9-6 6"),We("m9 9 6 6")],"triangle-alert":[We("m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3"),We("M12 9v4"),We("M12 17h.01")],info:[["circle",{cx:12,cy:12,r:10}],We("M12 16v-4"),We("M12 8h.01")],pipette:[We("m2 22 1-1h3l9-9"),We("M3 21v-3l9-9"),We("m15 6 3.4-3.4a2.1 2.1 0 1 1 3 3L18 9l.4.4a2.1 2.1 0 1 1-3 3l-3.8-3.8a2.1 2.1 0 1 1 3-3l.4.4Z")],copy:[["rect",{width:14,height:14,x:8,y:8,rx:2,ry:2}],We("M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2")],plus:[We("M5 12h14"),We("M12 5v14")],minus:[We("M5 12h14")],eye:[We("M2.062 12.348a1 1 0 0 1 0-.696 10.75 10.75 0 0 1 19.876 0 1 1 0 0 1 0 .696 10.75 10.75 0 0 1-19.876 0"),["circle",{cx:12,cy:12,r:3}]],menu:[We("M4 12h16"),We("M4 6h16"),We("M4 18h16")],"panel-left":[["rect",{width:18,height:18,x:3,y:3,rx:2}],We("M9 3v18")],image:[["rect",{width:18,height:18,x:3,y:3,rx:2,ry:2}],["circle",{cx:9,cy:9,r:2}],We("m21 15-3.086-3.086a2 2 0 0 0-2.828 0L6 21")],settings:[We("M12.22 2h-.44a2 2 0 0 0-2 2v.18a2 2 0 0 1-1 1.73l-.43.25a2 2 0 0 1-2 0l-.15-.08a2 2 0 0 0-2.73.73l-.22.38a2 2 0 0 0 .73 2.73l.15.1a2 2 0 0 1 1 1.72v.51a2 2 0 0 1-1 1.74l-.15.09a2 2 0 0 0-.73 2.73l.22.38a2 2 0 0 0 2.73.73l.15-.08a2 2 0 0 1 2 0l.43.25a2 2 0 0 1 1 1.73V20a2 2 0 0 0 2 2h.44a2 2 0 0 0 2-2v-.18a2 2 0 0 1 1-1.73l.43-.25a2 2 0 0 1 2 0l.15.08a2 2 0 0 0 2.73-.73l.22-.39a2 2 0 0 0-.73-2.73l-.15-.08a2 2 0 0 1-1-1.74v-.5a2 2 0 0 1 1-1.74l.15-.09a2 2 0 0 0 .73-2.73l-.22-.38a2 2 0 0 0-2.73-.73l-.15.08a2 2 0 0 1-2 0l-.43-.25a2 2 0 0 1-1-1.73V4a2 2 0 0 0-2-2z"),["circle",{cx:12,cy:12,r:3}]]};function Jc(e,t){const n=dg[e];if(!n)return null;const r=ht("svg",{class:t,xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor","stroke-width":2,"stroke-linecap":"round","stroke-linejoin":"round","aria-hidden":"true"});for(const[o,a]of n)r.appendChild(ht(o,a));return r}function ug(e,t){for(const n of t.split(/\s+/))n&&e.classList.add(n)}function ct(e,t){const n=[`${M}-ui-icon`,t].filter(Boolean).join(" "),r=Sr().icons?.(e,n);return r?(ug(r,n),r):Jc(e,n)??ht("svg",{class:n,viewBox:"0 0 24 24","aria-hidden":"true"})}function Be(e,t,n){return{id:e,order:t,css:n}}const Vi=new Map,Gi=new Map,Yi=new Set;let pg=1e4;function Zc(){Yi.forEach(e=>e.update())}function Ge(...e){let t=!1;for(const n of e)Vi.has(n.id)||(Vi.set(n.id,n),t=!0);t&&Zc()}function hg(e,t){const n=Gi.get(e);n?.css!==t&&(Gi.set(e,{id:e,order:n?.order??pg++,css:t}),Zc())}function Qc(){const e=[...Vi.values()].sort((n,r)=>n.order-r.order).map(n=>n.css),t=[...Gi.values()].sort((n,r)=>n.order-r.order).map(n=>n.css);return Ki([...e,...t].join(`
`),M)}function ed(e){return Yi.add(e),e.update(),()=>Yi.delete(e)}function Je(...e){return e.filter(Boolean).join(" ")}let mg=0;function nn(e="ui"){return`${e}-${++mg}`}function fo(e){const t=typeof e=="function"?e():e;return Array.isArray(t)?t:[t]}function fg(e){return fo(e).filter(t=>!!t)}function Xi(){let e=document.activeElement;for(;e?.shadowRoot?.activeElement;)e=e.shadowRoot.activeElement;return e}function gg(){return typeof window.matchMedia=="function"&&window.matchMedia("(prefers-reduced-motion: reduce)").matches}function xg(e){const t=[];let n=0,r=0;for(let o=0;o<e.length;o++){const a=e[o];a==="("?n++:a===")"?n--:a===","&&n===0&&(t.push(e.slice(r,o).trim()),r=o+1)}return t.push(e.slice(r).trim()),t}function bg(e,t=M){const n=`.${t}-ui-`,r=Ki(":is(.__P__-scope, .__P__-scope *)",t);return e.replace(/([^{};]+)\{/g,(o,a)=>{const i=/^(\s*)([\s\S]*?)(\s*)$/.exec(a),s=i?.[1]??"",l=i?.[2]??"",c=i?.[3]??"";if(!l||l.startsWith("@")||!l.includes(n))return o;const u=xg(l).map(d=>d.startsWith(n)?d.replace(/^\.[\w-]+/,p=>p+r):d);return`${s}${u.join(", ")}${c}{`})}const Pn=(e,t,n=2)=>`url("data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="${t}" stroke-width="${n}" stroke-linecap="round" stroke-linejoin="round">${e}</svg>`)}")`,Ji='<path d="m6 9 6 6 6-6"/>',Zi='<path d="M20 6 9 17l-5-5"/>',Qi='<path d="M5 12h14"/>',td="Inter, ui-sans-serif, system-ui, -apple-system, 'Segoe UI', Roboto, 'Helvetica Neue', Arial, 'Noto Sans', sans-serif",_a={"--__P__-background":"#09090b","--__P__-foreground":"#fafafa","--__P__-card":"#09090b","--__P__-card-foreground":"#fafafa","--__P__-popover":"#09090b","--__P__-popover-foreground":"#fafafa","--__P__-primary":"#fafafa","--__P__-primary-foreground":"#18181b","--__P__-secondary":"#27272a","--__P__-secondary-foreground":"#fafafa","--__P__-muted":"#27272a","--__P__-muted-foreground":"#a1a1aa","--__P__-accent":"#27272a","--__P__-accent-foreground":"#fafafa","--__P__-destructive":"#7f1d1d","--__P__-destructive-foreground":"#fafafa","--__P__-danger":"#f87171","--__P__-success":"#22c55e","--__P__-warning":"#f59e0b","--__P__-border":"#27272a","--__P__-input":"#27272a","--__P__-ring":"#d4d4d8","--__P__-overlay":"rgba(0, 0, 0, 0.8)","--__P__-shadow":"0 10px 15px -3px rgba(0,0,0,0.4), 0 4px 6px -4px rgba(0,0,0,0.4)","--__P__-chevron":Pn(Ji,"#a1a1aa"),"--__P__-check":Pn(Zi,"#18181b",3),"--__P__-dash":Pn(Qi,"#18181b",3),colorScheme:"dark"},es={"--__P__-background":"#ffffff","--__P__-foreground":"#09090b","--__P__-card":"#ffffff","--__P__-card-foreground":"#09090b","--__P__-popover":"#ffffff","--__P__-popover-foreground":"#09090b","--__P__-primary":"#18181b","--__P__-primary-foreground":"#fafafa","--__P__-secondary":"#f4f4f5","--__P__-secondary-foreground":"#18181b","--__P__-muted":"#f4f4f5","--__P__-muted-foreground":"#71717a","--__P__-accent":"#f4f4f5","--__P__-accent-foreground":"#18181b","--__P__-destructive":"#ef4444","--__P__-destructive-foreground":"#fafafa","--__P__-danger":"#dc2626","--__P__-success":"#16a34a","--__P__-warning":"#d97706","--__P__-border":"#e4e4e7","--__P__-input":"#e4e4e7","--__P__-ring":"#18181b","--__P__-overlay":"rgba(0, 0, 0, 0.5)","--__P__-shadow":"0 10px 15px -3px rgba(0,0,0,0.1), 0 4px 6px -4px rgba(0,0,0,0.1)","--__P__-chevron":Pn(Ji,"#71717a"),"--__P__-check":Pn(Zi,"#fafafa",3),"--__P__-dash":Pn(Qi,"#fafafa",3),colorScheme:"light"},nd=(e,t)=>{const n={};for(const[r,o]of Object.entries(e))r.startsWith("--")&&(n[Ki(r,t)]=o);return n};function _g(e,t=M){return nd(e==="light"?es:_a,t)}const vg=td;function yg(e,t,n=M){return nd({"--__P__-chevron":Pn(Ji,t),"--__P__-check":Pn(Zi,e,3),"--__P__-dash":Pn(Qi,e,3)},n)}const wg=Be("token",10,Ue({":host, .__P__-scope, .__P__-tokens":{..._a,"--__P__-radius":"8px","--__P__-font":td},':host([data-theme="light"]), :is(.__P__-scope, .__P__-tokens):is([data-theme="light"], .__P__-theme-light)':es,':is(.__P__-scope, .__P__-tokens):is([data-theme="dark"], .__P__-theme-dark)':_a})),kg=Be("theme-extra",15,Ue({':host([data-theme="dark"])':_a,"@media (prefers-color-scheme: light)":{':host([data-theme="system"]), :is(.__P__-scope, .__P__-tokens)[data-theme="system"]':es}})),dt=e=>`:host ${e}, .__P__-scope ${e}`,rd=`${dt("*")}, ${dt("*::before")}, ${dt("*::after")}`,Pg=Be("base",20,Ue({":host":{all:"initial"},":host, .__P__-scope":{fontFamily:"var(--__P__-font)",fontSize:"14px",fontWeight:400,lineHeight:1.5,letterSpacing:"normal",textAlign:"left",textTransform:"none",color:"var(--__P__-foreground)",WebkitFontSmoothing:"antialiased",MozOsxFontSmoothing:"grayscale"},[rd]:{boxSizing:"border-box",borderWidth:0,borderStyle:"solid",borderColor:"var(--__P__-border)"},[dt("*")]:{scrollbarWidth:"thin",scrollbarColor:"var(--__P__-border) transparent"},[dt("*::-webkit-scrollbar")]:{width:"10px",height:"10px"},[dt("*::-webkit-scrollbar-track")]:{background:"transparent"},[dt("*::-webkit-scrollbar-button")]:{display:"none"},[dt("*::-webkit-scrollbar-thumb")]:{background:"var(--__P__-border)",borderRadius:"9999px",border:"3px solid transparent",backgroundClip:"padding-box"},[dt("*::-webkit-scrollbar-thumb:hover")]:{backgroundColor:"var(--__P__-muted-foreground)"},[dt(":where(button, input, select, textarea)")]:{font:"inherit",color:"inherit",letterSpacing:"inherit",textTransform:"none",textShadow:"none",boxShadow:"none",margin:0,padding:0,background:"transparent",minWidth:0,minHeight:0,maxWidth:"none",float:"none"},[dt(":where(button)")]:{cursor:"pointer",lineHeight:"inherit"},[dt(":where(h1, h2, h3, h4, h5, h6, p, ul, ol, figure)")]:{margin:0,padding:0,font:"inherit"},[dt(":where(a)")]:{color:"inherit",textDecoration:"inherit"},[dt(":focus-visible")]:{outline:"2px solid var(--__P__-ring)",outlineOffset:"2px"},[dt(":focus:not(:focus-visible)")]:{outline:"none"},[dt("svg.__P__-ui-icon")]:{display:"inline-block",width:"16px",height:"16px",flexShrink:0,fill:"none",stroke:"currentColor",pointerEvents:"none"},[dt(".__P__-ui-spin")]:{animation:"__P__-ui-spin 1s linear infinite"},[dt(".__P__-ui-sr-only")]:{position:"absolute",width:"1px",height:"1px",padding:0,margin:"-1px",overflow:"hidden",clip:"rect(0, 0, 0, 0)",whiteSpace:"nowrap"},[dt(".__P__-ui-muted")]:{color:"var(--__P__-muted-foreground)"},[dt(".__P__-ui-stack")]:{display:"flex",flexDirection:"column",gap:"16px"},[dt(".__P__-ui-row")]:{display:"flex",alignItems:"center",flexWrap:"wrap",gap:"8px"},"@keyframes __P__-ui-spin":{to:{transform:"rotate(360deg)"}},"@keyframes __P__-ui-fade-in":{from:{opacity:0},to:{opacity:1}},"@keyframes __P__-ui-pop-in":{from:{opacity:0,transform:"scale(0.96)"},to:{opacity:1,transform:"scale(1)"}},"@keyframes __P__-ui-slide-up":{from:{opacity:0,transform:"translateY(16px)"},to:{opacity:1,transform:"translateY(0)"}},"@media (prefers-reduced-motion: reduce)":{[rd]:{animationDuration:"0.01ms !important",transitionDuration:"0.01ms !important"}}})),od=[Be("viewport",0,`:host, :root { --__P__-vh: 1vh; }
@supports (height: 1dvh) {
  :host, :root { --__P__-vh: 1dvh; }
}
`),wg,kg,Pg],ts=(e,t)=>`color-mix(in srgb, var(${e}) ${t}%, transparent)`,ad=Be("button",100,Ue({".__P__-ui-btn":{display:"inline-flex",alignItems:"center",justifyContent:"center",gap:"8px",height:"36px",padding:"0 16px",borderRadius:"calc(var(--__P__-radius) - 2px)",border:"1px solid transparent",fontSize:"14px",fontWeight:500,lineHeight:1,whiteSpace:"nowrap",textDecoration:"none",userSelect:"none",cursor:"pointer",transition:"background-color 0.15s, color 0.15s, border-color 0.15s, opacity 0.15s"},'.__P__-ui-btn:disabled, .__P__-ui-btn[aria-disabled="true"]':{opacity:.5,pointerEvents:"none"},".__P__-ui-btn[data-loading]":{opacity:.7},".__P__-ui-btn--default":{background:"var(--__P__-primary)",color:"var(--__P__-primary-foreground)",boxShadow:"0 1px 2px rgba(0,0,0,0.1)"},".__P__-ui-btn--default:hover":{background:ts("--__P__-primary",90)},".__P__-ui-btn--secondary":{background:"var(--__P__-secondary)",color:"var(--__P__-secondary-foreground)"},".__P__-ui-btn--secondary:hover":{background:ts("--__P__-secondary",80)},".__P__-ui-btn--outline":{background:"var(--__P__-background)",color:"var(--__P__-foreground)",borderColor:"var(--__P__-input)",boxShadow:"0 1px 2px rgba(0,0,0,0.05)"},".__P__-ui-btn--outline:hover, .__P__-ui-btn--ghost:hover":{background:"var(--__P__-accent)",color:"var(--__P__-accent-foreground)"},".__P__-ui-btn--ghost":{background:"transparent",color:"var(--__P__-foreground)"},".__P__-ui-btn--destructive":{background:"var(--__P__-destructive)",color:"var(--__P__-destructive-foreground)"},".__P__-ui-btn--destructive:hover":{background:ts("--__P__-destructive",90)},".__P__-ui-btn--link":{background:"transparent",color:"var(--__P__-primary)",textUnderlineOffset:"4px",padding:"0 4px"},".__P__-ui-btn--link:hover":{textDecoration:"underline"},".__P__-ui-btn--size-sm":{height:"32px",padding:"0 12px",fontSize:"13px",gap:"6px"},".__P__-ui-btn--size-lg":{height:"40px",padding:"0 32px"},".__P__-ui-btn--size-icon":{width:"36px",padding:0},".__P__-ui-btn__spinner + .__P__-ui-icon":{display:"none"}})),ns={display:"flex",width:"100%",height:"36px",padding:"4px 12px",border:"1px solid var(--__P__-input)",borderRadius:"calc(var(--__P__-radius) - 2px)",background:"transparent",color:"var(--__P__-foreground)",fontSize:"14px",lineHeight:"20px",boxShadow:"0 1px 2px rgba(0,0,0,0.05)",outline:"none",transition:"border-color 0.15s, box-shadow 0.15s"},rs=e=>({[`${e}::placeholder`]:{color:"var(--__P__-muted-foreground)",opacity:1},[`${e}:focus-visible`]:{outline:"none",borderColor:"var(--__P__-ring)",boxShadow:"0 0 0 1px var(--__P__-ring)"},[`${e}:disabled`]:{cursor:"not-allowed",opacity:.5},[`${e}[aria-invalid="true"]`]:{borderColor:"var(--__P__-danger)"},[`${e}[aria-invalid="true"]:focus-visible`]:{boxShadow:"0 0 0 1px var(--__P__-danger)"}}),os=Be("input",110,Ue({".__P__-ui-input":ns,...rs(".__P__-ui-input"),'.__P__-ui-input[type="file"]':{padding:"6px 12px",fontSize:"13px"},".__P__-ui-input::file-selector-button":{border:0,background:"transparent",color:"var(--__P__-foreground)",fontWeight:500,marginRight:"8px"}})),Sg=Be("textarea",120,Ue({".__P__-ui-textarea":{...ns,height:"auto",minHeight:"60px",padding:"8px 12px",resize:"vertical",fontFamily:"inherit"},...rs(".__P__-ui-textarea")})),Cg=Be("select",130,Ue({".__P__-ui-select":{...ns,appearance:"none",WebkitAppearance:"none",paddingRight:"32px",backgroundImage:"var(--__P__-chevron)",backgroundRepeat:"no-repeat",backgroundPosition:"right 10px center",backgroundSize:"16px",cursor:"pointer",textOverflow:"ellipsis",whiteSpace:"nowrap",overflow:"hidden",minWidth:0},...rs(".__P__-ui-select"),".__P__-ui-select option":{background:"var(--__P__-popover)",color:"var(--__P__-popover-foreground)"},"@supports (appearance: base-select)":{".__P__-ui-select, .__P__-ui-select::picker(select)":{appearance:"base-select"},".__P__-ui-select":{display:"flex",alignItems:"center"},".__P__-ui-select selectedcontent, .__P__-ui-select > button":{display:"block",minWidth:0,overflow:"hidden",textOverflow:"ellipsis",whiteSpace:"nowrap"},".__P__-ui-select::picker-icon":{display:"none"},".__P__-ui-select::picker(select)":{marginBlock:"4px",padding:"4px",border:"1px solid var(--__P__-border)",borderRadius:"var(--__P__-radius)",background:"var(--__P__-popover)",color:"var(--__P__-popover-foreground)",boxShadow:"var(--__P__-shadow)",maxHeight:"min(320px, calc(60 * var(--__P__-vh, 1vh)))",overflowY:"auto",scrollbarWidth:"thin"},".__P__-ui-select option":{display:"flex",alignItems:"center",gap:"8px",minHeight:"32px",padding:"6px 8px",borderRadius:"calc(var(--__P__-radius) - 2px)",background:"transparent",fontSize:"14px",cursor:"pointer"},".__P__-ui-select option:is(:hover, :focus-visible)":{background:"var(--__P__-accent)",color:"var(--__P__-accent-foreground)",outline:"none"},".__P__-ui-select option:checked":{fontWeight:500},".__P__-ui-select option::checkmark":{order:1,marginLeft:"auto",color:"var(--__P__-primary)"},".__P__-ui-select option:disabled":{opacity:.5,cursor:"default"}}})),Eg=Be("switch",150,Ue({".__P__-ui-switch":{display:"inline-flex",alignItems:"center",flexShrink:0,width:"36px",height:"20px",border:"2px solid transparent",borderRadius:"9999px",background:"var(--__P__-input)",boxShadow:"0 1px 2px rgba(0,0,0,0.05)",cursor:"pointer",transition:"background-color 0.15s"},'.__P__-ui-switch[aria-checked="true"]':{background:"var(--__P__-primary)"},".__P__-ui-switch:disabled":{cursor:"not-allowed",opacity:.5},".__P__-ui-switch__thumb":{display:"block",width:"16px",height:"16px",borderRadius:"9999px",background:"var(--__P__-background)",boxShadow:"0 1px 3px rgba(0,0,0,0.3)",pointerEvents:"none",transition:"transform 0.15s"},'.__P__-ui-switch[aria-checked="true"] .__P__-ui-switch__thumb':{transform:"translateX(16px)"}})),id={height:"6px",borderRadius:"9999px",background:"linear-gradient(to right, var(--__P__-primary) var(--__P__-ui-fill, 0%), var(--__P__-secondary) var(--__P__-ui-fill, 0%))"},sd={width:"16px",height:"16px",border:"1px solid var(--__P__-primary)",borderRadius:"9999px",background:"var(--__P__-background)",boxShadow:"0 1px 3px rgba(0,0,0,0.3)",cursor:"pointer"},Ag=Be("slider",160,Ue({".__P__-ui-slider":{display:"flex",alignItems:"center",gap:"12px",width:"100%"},".__P__-ui-slider__input":{appearance:"none",WebkitAppearance:"none",flex:1,width:"100%",height:"16px",margin:0,background:"transparent",cursor:"pointer"},".__P__-ui-slider__input:disabled":{opacity:.5,cursor:"not-allowed"},".__P__-ui-slider__input::-webkit-slider-runnable-track":id,".__P__-ui-slider__input::-webkit-slider-thumb":{...sd,WebkitAppearance:"none",marginTop:"-5px"},".__P__-ui-slider__input::-moz-range-track":id,".__P__-ui-slider__input::-moz-range-thumb":sd,".__P__-ui-slider__value":{minWidth:"36px",textAlign:"right",fontSize:"13px",fontVariantNumeric:"tabular-nums",color:"var(--__P__-muted-foreground)"}})),ld=Be("field",170,Ue({".__P__-ui-label":{display:"inline-block",fontSize:"14px",fontWeight:500,lineHeight:1,color:"var(--__P__-foreground)",cursor:"default"},".__P__-ui-label[for]":{cursor:"pointer"},".__P__-ui-label__required":{color:"var(--__P__-danger)"},".__P__-ui-field":{display:"flex",flexDirection:"column",gap:"8px"},".__P__-ui-field--horizontal":{flexDirection:"row",alignItems:"flex-start",gap:"12px"},".__P__-ui-field--horizontal > .__P__-ui-checkbox":{marginTop:"1px"},".__P__-ui-field__text":{display:"flex",flexDirection:"column",gap:"6px",minWidth:0,paddingTop:"1px"},".__P__-ui-field__description":{fontSize:"13px",lineHeight:1.4,color:"var(--__P__-muted-foreground)"},".__P__-ui-field__error":{fontSize:"13px",fontWeight:500,lineHeight:1.4,color:"var(--__P__-danger)"},".__P__-ui-field__error[hidden]":{display:"none"}})),cd=Be("card",180,Ue({".__P__-ui-card":{display:"flex",flexDirection:"column",border:"1px solid var(--__P__-border)",borderRadius:"calc(var(--__P__-radius) + 4px)",background:"var(--__P__-card)",color:"var(--__P__-card-foreground)",boxShadow:"0 1px 3px rgba(0,0,0,0.1)"},".__P__-ui-card__header":{display:"flex",alignItems:"flex-start",justifyContent:"space-between",gap:"12px",padding:"24px"},".__P__-ui-card__heading":{display:"flex",flexDirection:"column",gap:"6px",minWidth:0},".__P__-ui-card__title":{fontSize:"16px",fontWeight:600,lineHeight:1.2,letterSpacing:"-0.01em"},".__P__-ui-card__description":{fontSize:"14px",color:"var(--__P__-muted-foreground)"},".__P__-ui-card__content":{padding:"0 24px 24px"},".__P__-ui-card__footer":{display:"flex",alignItems:"center",gap:"8px",padding:"0 24px 24px"},".__P__-ui-card > .__P__-ui-card__content:first-child":{paddingTop:"24px"}})),dd=e=>({background:`color-mix(in srgb, var(${e}) 15%, transparent)`,color:`var(${e})`,borderColor:`color-mix(in srgb, var(${e}) 30%, transparent)`}),Lg=Be("badge",190,Ue({".__P__-ui-badge":{display:"inline-flex",alignItems:"center",gap:"4px",padding:"2px 10px",border:"1px solid transparent",borderRadius:"calc(var(--__P__-radius) - 2px)",fontSize:"12px",fontWeight:600,lineHeight:"16px",whiteSpace:"nowrap"},".__P__-ui-badge svg.__P__-ui-icon":{width:"12px",height:"12px"},".__P__-ui-badge--default":{background:"var(--__P__-primary)",color:"var(--__P__-primary-foreground)"},".__P__-ui-badge--secondary":{background:"var(--__P__-secondary)",color:"var(--__P__-secondary-foreground)"},".__P__-ui-badge--outline":{borderColor:"var(--__P__-border)",color:"var(--__P__-foreground)"},".__P__-ui-badge--destructive":{background:"var(--__P__-destructive)",color:"var(--__P__-destructive-foreground)"},".__P__-ui-badge--success":dd("--__P__-success"),".__P__-ui-badge--warning":dd("--__P__-warning")})),Tg=Be("separator",200,Ue({".__P__-ui-separator":{flexShrink:0,background:"var(--__P__-border)"},".__P__-ui-separator--horizontal":{width:"100%",height:"1px"},".__P__-ui-separator--vertical":{width:"1px",alignSelf:"stretch",minHeight:"16px"}})),Mg=Be("tabs",210,Ue({".__P__-ui-tabs":{display:"flex",flexDirection:"column",gap:"8px"},".__P__-ui-tabs__list":{display:"inline-flex",alignItems:"center",alignSelf:"flex-start",maxWidth:"100%",overflowX:"auto",height:"36px",padding:"4px",borderRadius:"var(--__P__-radius)",background:"var(--__P__-muted)",color:"var(--__P__-muted-foreground)"},".__P__-ui-tabs__trigger":{display:"inline-flex",alignItems:"center",justifyContent:"center",height:"100%",padding:"0 12px",borderRadius:"calc(var(--__P__-radius) - 2px)",fontSize:"14px",fontWeight:500,whiteSpace:"nowrap",transition:"background-color 0.15s, color 0.15s"},".__P__-ui-tabs__trigger:hover":{color:"var(--__P__-foreground)"},'.__P__-ui-tabs__trigger[aria-selected="true"]':{background:"var(--__P__-background)",color:"var(--__P__-foreground)",boxShadow:"0 1px 3px rgba(0,0,0,0.2)"},".__P__-ui-tabs__trigger:disabled":{opacity:.5,pointerEvents:"none"},".__P__-ui-tabs__panel":{outline:"none"},".__P__-ui-tabs__panel:focus-visible":{outline:"2px solid var(--__P__-ring)",outlineOffset:"2px"},".__P__-ui-tabs__panel[hidden]":{display:"none"}})),Er={overlay:100,modal:110,popover:120,toast:200,tooltip:300},$g=Be("dialog",220,Ue({".__P__-ui-overlay":{position:"fixed",inset:0,zIndex:Er.overlay,background:"var(--__P__-overlay)",animation:"__P__-ui-fade-in 0.15s ease-out"},".__P__-ui-dialog":{position:"fixed",inset:0,zIndex:Er.modal,display:"flex",flexDirection:"column",gap:"16px",width:"calc(100% - 32px)",height:"fit-content",maxHeight:"calc(calc(100 * var(--__P__-vh, 1vh)) - 32px)",margin:"auto",padding:"24px",border:"1px solid var(--__P__-border)",borderRadius:"var(--__P__-radius)",background:"var(--__P__-background)",color:"var(--__P__-foreground)",boxShadow:"var(--__P__-shadow)",outline:"none",animation:"__P__-ui-pop-in 0.15s ease-out"},".__P__-ui-dialog--sm":{maxWidth:"400px"},".__P__-ui-dialog--md":{maxWidth:"512px"},".__P__-ui-dialog--lg":{maxWidth:"720px"},".__P__-ui-dialog--xl":{maxWidth:"960px"},".__P__-ui-dialog__header":{display:"flex",flexDirection:"column",gap:"6px",paddingRight:"24px"},".__P__-ui-dialog__title":{fontSize:"18px",fontWeight:600,lineHeight:1.2,letterSpacing:"-0.01em"},".__P__-ui-dialog__description":{fontSize:"14px",color:"var(--__P__-muted-foreground)"},".__P__-ui-dialog__body":{flex:"1 1 auto",minHeight:0,overflowY:"auto",margin:"0 -4px",padding:"0 4px"},".__P__-ui-dialog__footer":{display:"flex",flexWrap:"wrap",justifyContent:"flex-end",gap:"8px"},".__P__-ui-dialog__footer[hidden]":{display:"none"},".__P__-ui-dialog__close":{position:"absolute",top:"16px",right:"16px",display:"inline-flex",padding:"2px",borderRadius:"4px",color:"var(--__P__-foreground)",opacity:.7,transition:"opacity 0.15s"},".__P__-ui-dialog__close:hover":{opacity:1},"@media (max-width: 640px)":{".__P__-ui-dialog__footer":{flexDirection:"column-reverse",alignItems:"stretch"}}})),Ng=Be("popover",240,Ue({".__P__-ui-popover":{position:"fixed",zIndex:Er.popover,width:"288px",maxWidth:"calc(100vw - 16px)",maxHeight:"calc(calc(100 * var(--__P__-vh, 1vh)) - 16px)",overflowY:"auto",padding:"16px",border:"1px solid var(--__P__-border)",borderRadius:"calc(var(--__P__-radius) - 2px)",background:"var(--__P__-popover)",color:"var(--__P__-popover-foreground)",boxShadow:"var(--__P__-shadow)",outline:"none",animation:"__P__-ui-pop-in 0.12s ease-out"}})),zg=Be("tooltip",250,Ue({".__P__-ui-tooltip":{position:"fixed",zIndex:Er.tooltip,maxWidth:"280px",padding:"6px 12px",borderRadius:"calc(var(--__P__-radius) - 2px)",background:"var(--__P__-primary)",color:"var(--__P__-primary-foreground)",fontSize:"12px",lineHeight:1.4,pointerEvents:"none",overflowWrap:"break-word",animation:"__P__-ui-fade-in 0.1s ease-out"}})),Ig=Be("toast",260,Ue({".__P__-ui-toaster":{position:"fixed",right:"16px",bottom:"16px",zIndex:Er.toast,display:"flex",flexDirection:"column",gap:"8px",width:"360px",maxWidth:"calc(100vw - 32px)",margin:0,padding:0,listStyle:"none",pointerEvents:"none"},".__P__-ui-toast":{position:"relative",display:"flex",alignItems:"flex-start",gap:"12px",padding:"14px 36px 14px 16px",border:"1px solid var(--__P__-border)",borderRadius:"var(--__P__-radius)",background:"var(--__P__-background)",color:"var(--__P__-foreground)",boxShadow:"var(--__P__-shadow)",pointerEvents:"auto",animation:"__P__-ui-slide-up 0.2s ease-out",transition:"opacity 0.15s, transform 0.15s"},'.__P__-ui-toast[data-state="closed"]':{opacity:0,transform:"translateX(16px)"},".__P__-ui-toast--destructive":{background:"var(--__P__-destructive)",color:"var(--__P__-destructive-foreground)",borderColor:"var(--__P__-destructive)"},".__P__-ui-toast__icon":{marginTop:"2px"},".__P__-ui-toast--success .__P__-ui-toast__icon":{color:"var(--__P__-success)"},".__P__-ui-toast--warning .__P__-ui-toast__icon":{color:"var(--__P__-warning)"},".__P__-ui-toast__text":{display:"flex",flexDirection:"column",gap:"2px",flex:1,minWidth:0},".__P__-ui-toast__title":{fontSize:"14px",fontWeight:600},".__P__-ui-toast__description":{fontSize:"13px",opacity:.85,overflowWrap:"anywhere"},".__P__-ui-toast__close":{position:"absolute",top:"8px",right:"8px",display:"inline-flex",padding:"2px",borderRadius:"4px",opacity:.6},".__P__-ui-toast__close:hover":{opacity:1},".__P__-ui-toast__close svg.__P__-ui-icon":{width:"14px",height:"14px"},"@media (max-width: 640px)":{".__P__-ui-toaster":{left:"16px",right:"16px",width:"auto"}}})),Rg=Be("progress",270,Ue({".__P__-ui-progress":{position:"relative",width:"100%",height:"8px",overflow:"hidden",borderRadius:"9999px",background:"color-mix(in srgb, var(--__P__-primary) 20%, transparent)"},".__P__-ui-progress__indicator":{width:"100%",height:"100%",background:"var(--__P__-primary)",transition:"transform 0.3s ease"},'.__P__-ui-progress[data-state="indeterminate"] .__P__-ui-progress__indicator':{width:"40%",animation:"__P__-ui-progress-slide 1.2s ease-in-out infinite"},"@keyframes __P__-ui-progress-slide":{from:{transform:"translateX(-100%)"},to:{transform:"translateX(250%)"}}})),Dg=Be("emptyState",300,Ue({".__P__-ui-empty":{display:"flex",flexDirection:"column",alignItems:"center",justifyContent:"center",gap:"8px",padding:"32px 24px",border:"1px dashed var(--__P__-border)",borderRadius:"var(--__P__-radius)",textAlign:"center"},".__P__-ui-empty__icon":{display:"flex",alignItems:"center",justifyContent:"center",width:"48px",height:"48px",marginBottom:"8px",borderRadius:"9999px",background:"var(--__P__-muted)",color:"var(--__P__-muted-foreground)"},".__P__-ui-empty__icon svg.__P__-ui-icon":{width:"24px",height:"24px"},".__P__-ui-empty__title":{fontSize:"16px",fontWeight:600},".__P__-ui-empty__description":{maxWidth:"360px",fontSize:"14px",color:"var(--__P__-muted-foreground)"},".__P__-ui-empty__action":{marginTop:"8px"}}));function ud(e){return e.nodeType===9}function pd(e){return ud(e)?e:e.ownerDocument}function Og(e){if(!Array.isArray(e.adoptedStyleSheets))return null;const t=pd(e).defaultView?.CSSStyleSheet;for(const n of[t,typeof CSSStyleSheet>"u"?void 0:CSSStyleSheet])if(n)try{const r=new n;if(typeof r.replaceSync=="function")return r}catch{}return null}function Bg(e,t,n){try{t.replaceSync(n);const r=e;return r.adoptedStyleSheets.includes(t)||(r.adoptedStyleSheets=[t,...r.adoptedStyleSheets]),!0}catch{return!1}}function qg(e){return ud(e)?e.head??e.documentElement:e}function hd(e,t,n="adopted",r){let o=null,a=null,i="none",s=!1;const l=u=>{const d=pd(e);return a||(a=d.createElement("style"),a.id=t,r?.(a)),a.textContent!==u&&(a.textContent=u),a.isConnected||qg(e).prepend(a),!0},c=u=>(o||(o=Og(e)),!!o&&Bg(e,o,u));return{get via(){return i},write(u){if(n==="style-first"&&!s){l(u);const d=a?.sheet;if(u.trim()&&(!d||d.cssRules.length===0)&&c(u)){s=!0,a?.remove(),i="adopted";return}i="style";return}if(c(u)){i="adopted";return}l(u),i="style"}}}const Hg=(e,t=0,n=1)=>Math.min(n,Math.max(t,e));function md(e){const t=/^#?([0-9a-f]{3,8})$/i.exec(e.trim());if(!t||!t[1])return null;let n=t[1];if((n.length===3||n.length===4)&&(n=[...n].map(o=>o+o).join("")),n.length!==6&&n.length!==8)return null;const r=o=>parseInt(n.slice(o,o+2),16);return{r:r(0),g:r(2),b:r(4),a:n.length===8?r(6)/255:1}}function as(e){const t=e.trim().toLowerCase();if(t==="white")return{r:255,g:255,b:255,a:1};if(t==="black")return{r:0,g:0,b:0,a:1};if(t.startsWith("#"))return md(t);const n=/^rgba?\(\s*([\d.]+)(%?)\s*[,\s]\s*([\d.]+)(%?)\s*[,\s]\s*([\d.]+)(%?)\s*(?:[,/]\s*([\d.]+%?))?\s*\)$/.exec(t);if(!n)return null;const r=(i,s)=>Math.round(s?parseFloat(i??"0")*255/100:parseFloat(i??"0")),o=n[7];let a=o?o.endsWith("%")?parseFloat(o)/100:parseFloat(o):1;return Number.isFinite(a)||(a=1),{r:r(n[1],n[2]),g:r(n[3],n[4]),b:r(n[5],n[6]),a}}function fd({r:e,g:t,b:n}){const r=o=>{const a=o/255;return a<=.03928?a/12.92:((a+.055)/1.055)**2.4};return .2126*r(e)+.7152*r(t)+.0722*r(n)}const is=e=>Math.round(Hg(e,0,255)).toString(16).padStart(2,"0");function Wn(e,t,n){const r=as(e)??{r:0,g:0,b:0},o=as(t)??{r:0,g:0,b:0};return`#${is(r.r+(o.r-r.r)*n)}${is(r.g+(o.g-r.g)*n)}${is(r.b+(o.b-r.b)*n)}`}function Fg(e){const t=as(e);return t&&fd(t)>.4?"#111111":"#ffffff"}const Ug=[{id:"dark",label:"Dark",bg:"#111113",surface:"#1b1b1f",text:"#e6e6ea",accent:"#3ea6ff"},{id:"midnight",label:"Midnight (OLED black)",bg:"#000000",surface:"#0d0d0f",text:"#e4e4e7",accent:"#4cc2ff"},{id:"dim",label:"Dim blue",bg:"#15202b",surface:"#1c2a38",text:"#e1e8ed",accent:"#1d9bf0"},{id:"nord",label:"Nord",bg:"#2e3440",surface:"#3b4252",text:"#eceff4",accent:"#88c0d0"},{id:"dusk",label:"Dusk (violet)",bg:"#17141f",surface:"#221d2d",text:"#ece6f5",accent:"#c084fc"},{id:"forest",label:"Forest",bg:"#0f1712",surface:"#17221b",text:"#e3efe6",accent:"#4ade80"},{id:"rose",label:"Rose",bg:"#1a1215",surface:"#251a1e",text:"#f3e6ea",accent:"#fb7185"},{id:"coffee",label:"Coffee",bg:"#1c1714",surface:"#27201b",text:"#efe5da",accent:"#f0a35e"},{id:"sepia",label:"Sepia (light)",bg:"#efe6d6",surface:"#faf5eb",text:"#3d3326",accent:"#b5651d"},{id:"paper",label:"Soft light",bg:"#e9ecf0",surface:"#f6f7f9",text:"#1f2328",accent:"#0a7fd0"}],ss={blue:"#3b82f6",cyan:"#06b6d4",violet:"#8b5cf6"};function gd(e){const t=md(e.bg);return t?fd(t)<.3:!0}function xd(){return`${M}-root`}let rn=null,ls=null;const jg=new Map,bd=new WeakSet;let _d=!1;function Wg(){return["all: initial","display: block","position: fixed","top: 0","left: 0","width: 0","height: 0","overflow: visible",`z-index: ${Sr().hostZIndex}`,`font: 400 14px/1.5 var(--${M}-font, system-ui, sans-serif)`,`color: var(--${M}-foreground, #fafafa)`].map(t=>`${t} !important`).join("; ")}function Kg(){const e=document.createElement("div");return e.id=xd(),e.style.cssText=Wg(),e}const Vg=new Set(["VIDEO","IMG","CANVAS","IFRAME","EMBED","OBJECT","AUDIO"]);function Gg(){const e=document,t=e.fullscreenElement??e.webkitFullscreenElement??null;return t&&!Vg.has(t.tagName)?t:null}function Yg(){const e=Sr();if(e.followFullscreen){const t=Gg();if(t)return t}return e.container?.()??document.documentElement}let cs=!1;function va(){if(!rn)return;const e=Yg();if(!e){if(!cs){cs=!0;const t=new MutationObserver(()=>{document.documentElement&&(t.disconnect(),cs=!1,va())});t.observe(document,{childList:!0})}return}rn.parentNode!==e&&e.appendChild(rn)}function ya(){const e=window.visualViewport,t=vd();if(!t||!e)return;const r=typeof e.scale=="number"&&Math.abs(e.scale-1)>.01?0:Math.max(0,Math.round(window.innerHeight-e.height-e.offsetTop));t.style.setProperty(`--${M}-kb`,`${r}px`)}function vd(){const e=Sr().root;return e?e().host:rn}function yd(){_d||(_d=!0,document.addEventListener("fullscreenchange",va),document.addEventListener("webkitfullscreenchange",va),window.visualViewport?.addEventListener("resize",ya),window.visualViewport?.addEventListener("scroll",ya))}function wd(e){if(Ge(...od),bd.has(e))return e;bd.add(e);const t=hd(e,`${M}-kit-shadow-styles`);return ed({update:()=>t.write(Qc())}),e}function Ft(){const e=Sr().root;if(e){const r=wd(e());return yd(),ya(),r}const t=document.getElementById(xd());t&&t!==rn&&t.shadowRoot?rn=t:t&&t!==rn&&t.remove(),rn||(rn=Kg()),va(),yd();const n=rn.shadowRoot??rn.attachShadow({mode:"open"});return wd(n),kd(),ya(),n}function Xg(){return Ft().host}function kd(){const e=vd();e&&(ls?e.dataset.theme=ls:delete e.dataset.theme,delete e.dataset.accent,jg.forEach((t,n)=>e.dataset[n]=t))}function St(e,t){return hg(e,t),Ft()}function Ar(e){return Ft().appendChild(e),e}function Jg(e){ls=e,Ft(),kd()}let Pd=!1;function sr(e={}){if(!Pd){Pd=!0,Ge(...od);const t=hd(document,`${M}-kit-styles`,e.mode??"style-first",e.onStyleElement);ed({update:()=>t.write(bg(Qc()))})}return Ft()}function go(e=[],t={}){const n=w(t.tag??"div",{className:Je(`${M}-scope`,t.className)},e);return t.theme&&(n.dataset.theme=t.theme),n}const Zg=["a[href]","button:not([disabled])",'input:not([disabled]):not([type="hidden"])',"select:not([disabled])","textarea:not([disabled])",'[tabindex]:not([tabindex="-1"])'].join(",");function ds(e){return Array.from(e.querySelectorAll(Zg)).filter(t=>t.getClientRects().length>0&&!t.closest("[inert]"))}function Sd(e,t={}){const n=Xi(),r=o=>{if(o.key!=="Tab")return;const a=ds(e);if(!a.length){o.preventDefault(),e.focus();return}const i=a[0],s=a[a.length-1],l=Xi(),c=!!l&&e.contains(l);o.shiftKey&&(l===i||!c)?(o.preventDefault(),s?.focus()):!o.shiftKey&&(l===s||!c)&&(o.preventDefault(),i?.focus())};return e.addEventListener("keydown",r),e.hasAttribute("tabindex")||(e.tabIndex=-1),requestAnimationFrame(()=>{(t.initialFocus??ds(e)[0]??e).focus({preventScroll:!0})}),()=>{e.removeEventListener("keydown",r),t.restoreFocus!==!1&&n?.isConnected&&n.focus({preventScroll:!0})}}const Lr=[];let wa=!1;function Cd(){return Lr[Lr.length-1]}function Ed(e){const t=Cd();!t||e.key!=="Escape"||t.escape===!1||e.defaultPrevented||(e.stopPropagation(),e.preventDefault(),t.onDismiss("escape"))}function ka(e){const t=Cd();if(!t||t.outside===!1||(t.outsideEvent??"pointerdown")!==e.type)return;const n=e.composedPath(),r=[t.element,...t.ignore??[]].some(a=>a&&n.includes(a)),o=n.some(a=>Cr(a)&&a.hasAttribute(`data-${M}-dismiss-ignore`));!r&&!o&&t.onDismiss("outside")}function us(e,t){const n={element:e,...t};return Lr.push(n),wa||(document.addEventListener("keydown",Ed,!0),document.addEventListener("pointerdown",ka,!0),document.addEventListener("click",ka,!0),wa=!0),()=>{const r=Lr.indexOf(n);r>=0&&Lr.splice(r,1),!Lr.length&&wa&&(document.removeEventListener("keydown",Ed,!0),document.removeEventListener("pointerdown",ka,!0),document.removeEventListener("click",ka,!0),wa=!1)}}const Ad={top:"bottom",bottom:"top",left:"right",right:"left"};function Ld(e,t,{side:n="bottom",align:r="center",offset:o=6,padding:a=8}={}){const i=Cr(e)?e.getBoundingClientRect():e,s=t.offsetWidth,l=t.offsetHeight,c=window.innerWidth,u=window.innerHeight,d={top:i.top-a,bottom:u-i.bottom-a,left:i.left-a,right:c-i.right-a},p=n==="top"||n==="bottom"?l+o:s+o,m=d[n]<p&&d[Ad[n]]>d[n]?Ad[n]:n,_=(y,b,g)=>r==="start"?y:r==="end"?y+b-g:y+(b-g)/2;let x,f;m==="top"||m==="bottom"?(f=m==="top"?i.top-o-l:i.bottom+o,x=_(i.left,i.width,s)):(x=m==="left"?i.left-o-s:i.right+o,f=_(i.top,i.height,l));const v=(y,b,g)=>Math.max(a,Math.min(y,g-b-a));return{x:v(x,s,c),y:v(f,l,u),side:m}}function Qg(e,t,n={}){let r=0;const o=()=>{r=0;const{x:i,y:s,side:l}=Ld(e,t,n);Object.assign(t.style,{position:"fixed",left:`${i}px`,top:`${s}px`}),t.dataset.side=l},a=()=>{r||(r=requestAnimationFrame(o))};return o(),window.addEventListener("scroll",a,!0),window.addEventListener("resize",a),()=>{r&&cancelAnimationFrame(r),window.removeEventListener("scroll",a,!0),window.removeEventListener("resize",a)}}let ps=0,Td="";function Pa(e){const t=document.documentElement;e&&ps++===0?(Td=t.style.overflow,t.style.overflow="hidden"):!e&&ps>0&&--ps===0&&(t.style.overflow=Td)}function ex(e,t={}){const n=w("div",{className:`${M}-ui-overlay`});n.setAttribute("aria-hidden","true"),n.addEventListener("click",s=>{s.target===n&&t.closeOnOverlay!==!1&&a()});let r=[],o=!1;const a=()=>{o&&(o=!1,r.forEach(s=>s()),r=[],n.remove(),e.remove(),Pa(!1),t.onClose?.())};return{open:()=>{o||(o=!0,Ar(n),Ar(e),Pa(!0),r.push(Sd(e,t.initialFocus?{initialFocus:t.initialFocus}:{}),us(e,{escape:t.closeOnEscape!==!1,outside:!1,onDismiss:a})),t.onOpen?.())},close:a,isOpen:()=>o}}const tx=new WeakMap;function Md(e,t){tx.set(e,t)}const nx=new Set,rx=new Set;function ox(){nx.forEach(e=>e.redraw()),rx.forEach(e=>e())}const hs=":host, .__P__-scope, .__P__-tokens",Sa=e=>`:host([data-motion="${e}"]), .__P__-scope[data-motion="${e}"]`,ax="linear(0, 0.04, 0.139, 0.271, 0.417, 0.561, 0.693, 0.807, 0.9, 0.971, 1.023, 1.056, 1.076, 1.083, 1.082, 1.075, 1.065, 1.053, 1.041, 1.029, 1.019, 1.011, 1.004, 0.999, 1)",$d="cubic-bezier(0.34, 1.56, 0.64, 1)",ms="cubic-bezier(0.22, 1, 0.36, 1)",U={spring:`var(--__P__-ease-spring, ${$d})`,out:`var(--__P__-ease-out, ${ms})`,in:"var(--__P__-ease-in, cubic-bezier(0.4, 0, 1, 1))",fast:"var(--__P__-dur-fast, 140ms)",dur:"var(--__P__-dur, 240ms)",slow:"var(--__P__-dur-slow, 420ms)",k:"var(--__P__-motion, 1)"},Nd={"--__P__-dur-fast":"0s","--__P__-dur":"0s","--__P__-dur-slow":"0s","--__P__-motion":0},qt=Be("motion-tokens",19,Ue({[hs]:{"--__P__-ease-spring":$d,"--__P__-ease-out":ms,"--__P__-ease-in":"cubic-bezier(0.4, 0, 1, 1)","--__P__-dur-fast":"140ms","--__P__-dur":"240ms","--__P__-dur-slow":"420ms","--__P__-motion":1},"@supports (transition-timing-function: linear(0, 1))":{[hs]:{"--__P__-ease-spring":ax}},[Sa("subtle")]:{"--__P__-ease-spring":ms,"--__P__-motion":.4},[Sa("off")]:Nd,"@media (prefers-reduced-motion: reduce)":{[`${hs}, ${Sa("full")}, ${Sa("subtle")}`]:Nd},"@keyframes __P__-ui-m-pop-in":{from:{opacity:0,transform:"translate(calc(var(--__P__-m-dx, 0px) * var(--__P__-motion, 1)), calc(var(--__P__-m-dy, 0px) * var(--__P__-motion, 1))) scale(calc(1 - 0.1 * var(--__P__-motion, 1)))"}},"@keyframes __P__-ui-m-pop-out":{to:{opacity:0,transform:"scale(calc(1 - 0.05 * var(--__P__-motion, 1)))"}},"@keyframes __P__-ui-m-fade-in":{from:{opacity:0}},"@keyframes __P__-ui-m-fade-out":{to:{opacity:0}},"@keyframes __P__-ui-m-draw":{to:{strokeDashoffset:0}}})),zd=':not(:disabled):not([aria-disabled="true"])',ix=Be("button-motion",105,Ue({".__P__-ui-btn":{transition:`background-color 0.15s, color 0.15s, border-color 0.15s, opacity 0.15s, box-shadow ${U.fast}, transform ${U.dur} ${U.spring}`,WebkitTapHighlightColor:"transparent"},"@media (hover: hover)":{[`.__P__-ui-btn${zd}:not(.__P__-ui-btn--link):hover`]:{transform:`translateY(calc(-1px * ${U.k}))`}},[`.__P__-ui-btn${zd}:active`]:{transform:`scale(calc(1 - 0.04 * ${U.k}))`,transitionDuration:`0.15s, 0.15s, 0.15s, 0.15s, ${U.fast}, 60ms`},".__P__-ui-btn > .__P__-ui-btn__spinner.__P__-ui-spin":{animation:`__P__-ui-spin 0.8s linear infinite, __P__-ui-m-pop-in ${U.dur} ${U.spring}`},".__P__-ui-btn > *":{transition:`opacity ${U.fast} ${U.out}, transform ${U.dur} ${U.spring}`},".__P__-ui-btn[data-success]":{position:"relative"},'.__P__-ui-btn[data-success="in"]':{background:"var(--__P__-success)",borderColor:"transparent",color:"#ffffff",opacity:1},'.__P__-ui-btn[data-success="in"] > :not(.__P__-ui-btn__check)':{opacity:0,transform:`scale(calc(1 - 0.4 * ${U.k}))`},".__P__-ui-btn > .__P__-ui-btn__check":{position:"absolute",inset:0,margin:"auto",animation:`__P__-ui-m-pop-in ${U.slow} ${U.spring}`},".__P__-ui-btn > .__P__-ui-btn__check path":{strokeDasharray:24,strokeDashoffset:24,animation:`__P__-ui-m-draw ${U.dur} ${U.out} calc(${U.fast} / 2) forwards`},'.__P__-ui-btn[data-success="out"] > .__P__-ui-btn__check':{animation:`__P__-ui-m-pop-out ${U.fast} ${U.in} forwards`}})),sx=["full","subtle","off"];function lx(){return"full"}function xo(e){if(gg())return"off";let t=e??null;for(;t;){const n=t.closest("[data-motion]")?.getAttribute("data-motion");if(n&&sx.includes(n))return n;const r=t.getRootNode();t=r.nodeType===11&&"host"in r?r.host:null}return lx()}const Id=160,Ca=new WeakMap,Rd=new WeakSet;function Dd(e){e.dataset.state==="closed"&&delete e.dataset.state,e.inert=!1}function bo(e){const t=Ca.get(e);return t===void 0?!1:(clearTimeout(t),Ca.delete(e),Dd(e),!0)}function fs(e,t,n=Id){if(bo(e),!e.isConnected||xo(e)==="off"){t();return}e.dataset.state="closed",e.inert=!0,Ca.set(e,window.setTimeout(()=>{Ca.delete(e),Dd(e),t()},n))}function Od(e,t=Id){Rd.has(e)||(Rd.add(e),e.remove=()=>fs(e,()=>Element.prototype.remove.call(e),t))}function cx(e){let t=null;return Od(e),{options:n=>({...n,onOpen:()=>{const r=e.previousElementSibling;r?.classList.contains(`${M}-ui-overlay`)&&(t=r,Od(t)),n.onOpen?.()}}),open:n=>()=>{bo(e),t&&bo(t),n()}}}function ie(e={}){Ge(ad,qt,ix);const{variant:t="default",size:n="default"}=e,r=Je(`${M}-ui-btn`,`${M}-ui-btn--${t}`,`${M}-ui-btn--size-${n}`,e.className);let o;if("href"in e&&e.href!==void 0){const a=w("a",{href:e.href,className:r});e.target&&(a.target=e.target),e.target==="_blank"&&(a.rel="noopener noreferrer"),e.download&&a.setAttribute("download",e.download===!0?"":e.download),e.disabled&&a.setAttribute("aria-disabled","true"),o=a}else{const a=e;o=w("button",{type:a.type??"button",className:r,disabled:!!a.disabled})}return e.id&&(o.id=e.id),e.title&&(o.title=e.title),e.ariaLabel&&o.setAttribute("aria-label",e.ariaLabel),e.onClick&&o.addEventListener("click",e.onClick),e.icon&&o.append(typeof e.icon=="string"?ct(e.icon):e.icon),e.label&&o.append(w("span",{textContent:e.label})),e.iconRight&&o.append(ct(e.iconRight)),o instanceof HTMLButtonElement&&e.loading&&dx(o,!0),o}function dx(e,t){e.querySelector(`:scope > .${M}-ui-btn__spinner`)||(e.dataset.wasDisabled=String(e.disabled),e.prepend(ct("loader-circle",`${M}-ui-spin ${M}-ui-btn__spinner`)),e.disabled=!0),e.toggleAttribute("data-loading",t),e.setAttribute("aria-busy",String(t))}function gs(e,t){t.id&&(e.id=t.id),t.name&&(e.name=t.name),t.value!==void 0&&(e.value=t.value),t.disabled&&(e.disabled=!0),t.required&&(e.required=!0),t.readOnly&&!(e instanceof HTMLSelectElement)&&(e.readOnly=!0),t.placeholder&&!(e instanceof HTMLSelectElement)&&(e.placeholder=t.placeholder),t.invalid&&e.setAttribute("aria-invalid","true"),t.ariaLabel&&e.setAttribute("aria-label",t.ariaLabel),t.key&&(e.dataset.key=t.key),t.onInput&&e.addEventListener("input",n=>t.onInput(e.value,n)),t.onChange&&e.addEventListener("change",n=>t.onChange(e.value,n))}function mt(e={}){Ge(os);const t=w("input",{type:e.type??"text",className:Je(`${M}-ui-input`,e.className)});return e.min!==void 0&&(t.min=String(e.min)),e.max!==void 0&&(t.max=String(e.max)),e.step!==void 0&&(t.step=String(e.step)),e.autocomplete&&(t.autocomplete=e.autocomplete),gs(t,e),t}function Kn(e={}){Ge(os,Sg);const t=w("textarea",{className:Je(`${M}-ui-textarea`,e.className),rows:e.rows??3});return e.resize&&(t.style.resize=e.resize),gs(t,e),t}function Bd(e){Ge(os,Cg);const t=w("select",{className:Je(`${M}-ui-select`,e.className)},e.options.map(n=>{const r=typeof n=="string"?{value:n}:n;return w("option",{value:r.value,textContent:r.label??r.value,disabled:!!r.disabled})}));return gs(t,e),t}function xs(e,t){return{[e]:{position:"relative",isolation:"isolate"},[`${e}[data-pill]::before`]:{content:'""',position:"absolute",top:0,left:0,zIndex:-1,width:"var(--__P__-pill-w, 0px)",height:"var(--__P__-pill-h, 0px)",translate:"var(--__P__-pill-x, 0px) var(--__P__-pill-y, 0px)",borderRadius:"calc(var(--__P__-radius) - 2px)",background:"var(--__P__-background)",boxShadow:"0 1px 3px rgba(0,0,0,0.2)",pointerEvents:"none"},[`${e}[data-pill="on"]::before`]:{transition:`translate ${U.slow} ${U.spring}, width ${U.slow} ${U.spring}, height ${U.slow} ${U.spring}`},[`${e}[data-pill] ${t}`]:{background:"transparent",boxShadow:"none"}}}function qd(e,t){return{[`${e}, ${e}[data-side="bottom"]`]:{transformOrigin:"top center","--__P__-m-dx":"0px","--__P__-m-dy":`${-t}px`},[`${e}[data-side="top"]`]:{transformOrigin:"bottom center","--__P__-m-dx":"0px","--__P__-m-dy":`${t}px`},[`${e}[data-side="left"]`]:{transformOrigin:"right center","--__P__-m-dx":`${t}px`,"--__P__-m-dy":"0px"},[`${e}[data-side="right"]`]:{transformOrigin:"left center","--__P__-m-dx":`${-t}px`,"--__P__-m-dy":"0px"}}}const ux=Be("popover-motion",245,Ue({...qd(".__P__-ui-popover",6),".__P__-ui-popover":{animation:`__P__-ui-m-pop-in ${U.dur} ${U.spring}`},'.__P__-ui-popover[data-state="closed"]':{animation:`__P__-ui-m-pop-out ${U.fast} ${U.in} forwards`}}));function px(e){Ge(Ng,qt,ux);const{trigger:t}=e,n=w("div",{id:nn(`${M}-ui-popover`),className:Je(`${M}-ui-popover`,e.className)});n.setAttribute("role","dialog"),n.tabIndex=-1,e.ariaLabel&&n.setAttribute("aria-label",e.ariaLabel),t.setAttribute("aria-haspopup","dialog"),t.setAttribute("aria-expanded","false"),t.setAttribute("aria-controls",n.id);let r=!1,o=[];const a=(l=!0)=>{o.length&&(o.forEach(c=>c()),o=[],fs(n,()=>n.remove()),t.setAttribute("aria-expanded","false"),l&&t.focus({preventScroll:!0}),e.onOpenChange?.(!1))},i=()=>{o.length||(bo(n),r||(n.append(...fo(e.content).filter(l=>!!l)),r=!0),Ar(n),t.setAttribute("aria-expanded","true"),o.push(Qg(t,n,{side:"bottom",align:"center",...e}),us(n,{ignore:[t],onDismiss:l=>a(l==="escape")})),requestAnimationFrame(()=>(ds(n)[0]??n).focus({preventScroll:!0})),e.onOpenChange?.(!0))},s=()=>o.length?a():i();return t.addEventListener("click",s),{open:i,close:()=>a(),toggle:s,isOpen:()=>o.length>0,element:n}}const Hd=`scaleX(calc(1 + 0.25 * ${U.k}))`,hx=Be("switch-motion",155,Ue({".__P__-ui-switch":{transition:`background-color ${U.dur} ${U.out}`,WebkitTapHighlightColor:"transparent"},".__P__-ui-switch__thumb":{transformOrigin:"left center",transition:`transform ${U.slow} ${U.spring}`},'.__P__-ui-switch[aria-checked="true"] .__P__-ui-switch__thumb':{transformOrigin:"right center"},".__P__-ui-switch:active:not(:disabled) .__P__-ui-switch__thumb":{transform:Hd,transitionDuration:U.dur},'.__P__-ui-switch[aria-checked="true"]:active:not(:disabled) .__P__-ui-switch__thumb':{transform:`translateX(16px) ${Hd}`}}));function nt(e={}){Ge(Eg,qt,hx);const t=w("button",{type:"button",className:Je(`${M}-ui-switch`,e.className),disabled:!!e.disabled},[w("span",{className:`${M}-ui-switch__thumb`})]);return t.setAttribute("role","switch"),e.id&&(t.id=e.id),e.ariaLabel&&t.setAttribute("aria-label",e.ariaLabel),_o(t,!!e.checked),e.key&&(t.dataset.key=e.key),Md(t,{get:()=>String(Ea(t)),set:n=>_o(t,n==="true")}),t.addEventListener("click",()=>{_o(t,!Ea(t)),e.onChange?.(Ea(t))}),t}function Ea(e){return e.getAttribute("aria-checked")==="true"}function _o(e,t){e.setAttribute("aria-checked",String(t)),e.dataset.state=t?"checked":"unchecked"}const Fd={transition:`transform ${U.slow} ${U.spring}, box-shadow ${U.dur} ${U.out}`},Ud={transform:`scale(calc(1 + 0.3 * ${U.k}))`,boxShadow:"0 0 0 4px color-mix(in srgb, var(--__P__-primary) 20%, transparent), 0 1px 3px rgba(0,0,0,0.3)",transitionDuration:`${U.dur}, ${U.fast}`},mx=Be("slider-motion",165,Ue({".__P__-ui-slider__input::-webkit-slider-thumb":Fd,".__P__-ui-slider__input::-moz-range-thumb":Fd,".__P__-ui-slider__input:active:not(:disabled)::-webkit-slider-thumb":Ud,".__P__-ui-slider__input:active:not(:disabled)::-moz-range-thumb":Ud})),jd=new WeakMap,fx=e=>Xc(e,"input")?e:e.querySelector(`.${M}-ui-slider__input`);function bs(e={}){Ge(Ag,qt,mx);const{min:t=0,max:n=100,step:r=1}=e,o=w("input",{type:"range",className:`${M}-ui-slider__input`,disabled:!!e.disabled});o.min=String(t),o.max=String(n),o.step=String(r),o.value=String(e.value??t),e.id&&(o.id=e.id),e.ariaLabel&&o.setAttribute("aria-label",e.ariaLabel);const a=typeof e.showValue=="function"?e.showValue:l=>String(l),i=e.showValue?w("output",{className:`${M}-ui-slider__value`}):null,s=()=>{const l=Number(o.value);o.style.setProperty(`--${M}-ui-fill`,`${(l-t)/(n-t||1)*100}%`),i&&(i.textContent=a(l))};return jd.set(o,s),o.addEventListener("input",()=>{s(),e.onInput?.(Number(o.value))}),e.onChange&&o.addEventListener("change",()=>e.onChange(Number(o.value))),s(),w("div",{className:Je(`${M}-ui-slider`,e.className)},[o,i])}function _s(e,t){const n=fx(e);n&&(n.value=String(t),jd.get(n)?.())}function Wd(e){Ge(ld);const t=w("label",{className:Je(`${M}-ui-label`,e.className)},[e.text]);return e.htmlFor&&(t.htmlFor=e.htmlFor),e.required&&t.append(w("span",{className:`${M}-ui-label__required`,textContent:" *"})),t}function gx(e){return e.matches("input, select, textarea, button")?e:e.querySelector("input, select, textarea, button")??e}function Vn(e){Ge(ld);const t=e.group?e.control:gx(e.control);t.id||(t.id=nn(`${M}-ui-field`));const n=`${t.id}-desc`,r=`${t.id}-err`,o=e.label?Wd({text:e.label,htmlFor:e.group?void 0:t.id,required:e.required}):null;e.group?(t.setAttribute("role",t.getAttribute("role")||"group"),o&&(o.id=`${t.id}-label`,t.setAttribute("aria-labelledby",o.id))):o&&t.tagName==="BUTTON"&&(o.id=`${t.id}-label`,t.setAttribute("aria-labelledby",o.id));const a=e.description?w("p",{id:n,className:`${M}-ui-field__description`,textContent:e.description}):null,i=w("p",{id:r,className:`${M}-ui-field__error`});i.setAttribute("role","alert");const s=e.orientation==="horizontal",l=s?w("div",{className:`${M}-ui-field__text`},[o,a,i]):null,c=w("div",{className:Je(`${M}-ui-field`,s&&`${M}-ui-field--horizontal`,e.className)},s?[e.control,l]:[o,e.control,a,i]);return c.dataset.control=t.id,xx(c,e.error??null),c}function xx(e,t){const n=e.dataset.control?e.querySelector(`#${CSS.escape(e.dataset.control)}`):null,r=e.querySelector(`.${M}-ui-field__error`);if(!n||!r)return;r.textContent=t??"",r.hidden=!t;const o=[e.querySelector(`.${M}-ui-field__description`)?.id,t?r.id:null].filter(Boolean);o.length?n.setAttribute("aria-describedby",o.join(" ")):n.removeAttribute("aria-describedby"),t?n.setAttribute("aria-invalid","true"):n.removeAttribute("aria-invalid")}const vo=(e,t)=>(n=[],r={})=>(Ge(cd),w(e,{className:Je(`${M}-ui-card__${t}`,r.className)},typeof n=="string"?[n]:n)),bx=vo("div","header"),_x=vo("h3","title"),vx=vo("p","description"),yx=vo("div","content"),wx=vo("div","footer");function ut(e={}){Ge(cd);const n=e.title||e.description||e.headerAction?bx([w("div",{className:`${M}-ui-card__heading`},[e.title?_x(e.title):null,e.description?vx(e.description):null]),e.headerAction]):null;return w("div",{className:Je(`${M}-ui-card`,e.className)},[n,e.content?yx(e.content):null,e.footer?wx(e.footer):null])}function on(e){Ge(Lg);const t=w("span",{className:Je(`${M}-ui-badge`,`${M}-ui-badge--${e.variant??"default"}`,e.className)},[e.icon?ct(e.icon,e.iconClassName):null,e.text]);return e.title&&(t.title=e.title),t}function kx(e={}){Ge(Tg);const t=e.orientation??"horizontal",n=w("div",{className:Je(`${M}-ui-separator`,`${M}-ui-separator--${t}`,e.className)});return e.decorative===!1?(n.setAttribute("role","separator"),n.setAttribute("aria-orientation",t)):n.setAttribute("role","none"),n}const Px=Be("tabs-motion",215,Ue({...xs(".__P__-ui-tabs__list",'.__P__-ui-tabs__trigger[aria-selected="true"]'),".__P__-ui-tabs__trigger":{transition:`color 0.15s, transform ${U.dur} ${U.spring}`},".__P__-ui-tabs__trigger:active":{transform:`scale(calc(1 - 0.04 * ${U.k}))`},".__P__-ui-tabs__panel:not([hidden])":{animation:`__P__-ui-m-fade-in ${U.dur} ${U.out}`}}));function Sx(e,t){let n=0,r=0,o=e;for(;o&&o!==t;){n+=o.offsetLeft,r+=o.offsetTop;const a=o.offsetParent;a&&a!==t&&(n+=a.clientLeft,r+=a.clientTop),o=a}return[n,r]}function vs(e,t,n=[]){let r=null;const o=()=>{const i=t();if(!i){delete e.dataset.pill;return}if(!i.offsetWidth)return;const s=(u,d)=>e.style.setProperty(`--${M}-pill-${u}`,`${d}px`);e.dataset.pill==="on"&&i!==r&&(e.dataset.pillMove=e.dataset.pillMove==="a"?"b":"a"),r=i;const[l,c]=Sx(i,e);s("x",l),s("y",c),s("w",i.offsetWidth),s("h",i.offsetHeight),e.dataset.pill!=="on"&&(e.dataset.pill="still",e.offsetWidth,e.dataset.pill="on")};let a=null;return typeof ResizeObserver=="function"&&(a=new ResizeObserver(()=>o()),a.observe(e),n.forEach(i=>a?.observe(i))),Object.assign(o,{disconnect:()=>a?.disconnect()})}const Cx={box:e=>`.__P__-ui-seg--${e}`,item:".__P__-ui-seg__item",active:'[aria-checked="true"]'},Ex={box:e=>`.__P__-ui-tabs--${e} > .__P__-ui-tabs__list`,item:".__P__-ui-tabs__trigger",active:'[aria-selected="true"]'};function Kd(e){const t=r=>`${e.box(r)} ${e.item}${e.active}`,n=r=>`${e.box(r)}[data-pill]::before`;return String.raw`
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
`}const Vd=e=>String.raw`
@keyframes ${e} {
  0% { scale: 1 1; }
  35% { scale: var(--__P__-pill-sx) var(--__P__-pill-sy); }
  100% { scale: 1 1; }
}`,ys=Be("switch-looks",325,String.raw`
:is(.__P__-ui-seg, .__P__-ui-tabs__list, .__P__-ui-nav__list) {
  --__P__-pill-sx: calc(1 + 0.1 * ${U.k});
  --__P__-pill-sy: calc(1 - 0.12 * ${U.k});
}
:is(.__P__-ui-seg--vertical, .__P__-ui-nav__list) {
  --__P__-pill-sx: calc(1 - 0.05 * ${U.k});
  --__P__-pill-sy: calc(1 + 0.12 * ${U.k});
}
:is(.__P__-ui-seg, .__P__-ui-tabs__list, .__P__-ui-nav__list)[data-pill-move="a"]::before { animation: __P__-ui-pill-squash-a ${U.slow} ${U.out}; }
:is(.__P__-ui-seg, .__P__-ui-tabs__list, .__P__-ui-nav__list)[data-pill-move="b"]::before { animation: __P__-ui-pill-squash-b ${U.slow} ${U.out}; }
${Vd("__P__-ui-pill-squash-a")}
${Vd("__P__-ui-pill-squash-b")}

.__P__-ui-seg--vertical { flex-direction: column; align-items: stretch; height: auto; }
.__P__-ui-seg--vertical .__P__-ui-seg__item { justify-content: flex-start; min-height: 30px; height: auto; flex: 0 0 auto; }

/* The chosen item's icon pops once when it is picked */
:is(.__P__-ui-seg__item[aria-checked="true"], .__P__-ui-tabs__trigger[aria-selected="true"]) > .__P__-ui-icon { animation: __P__-ui-look-pop ${U.dur} ${U.spring}; }
@keyframes __P__-ui-look-pop { 40% { scale: calc(1 + 0.22 * ${U.k}); } }
.__P__-ui-tabs__trigger { gap: 6px; }
.__P__-ui-tabs__trigger > .__P__-ui-icon { width: 16px; height: 16px; flex-shrink: 0; }
${Kd(Cx)}
${Kd(Ex)}
`);function Ax(e){Ge(Mg,qt,Px,ys);const t=nn(`${M}-ui-tabs`),n=w("div",{className:`${M}-ui-tabs__list`});n.setAttribute("role","tablist"),e.ariaLabel&&n.setAttribute("aria-label",e.ariaLabel);const r=w("div",{className:Je(`${M}-ui-tabs`,e.variant&&e.variant!=="pill"&&`${M}-ui-tabs--${e.variant}`,e.className)},[n]),o=e.items.map((l,c)=>{const u=w("button",{type:"button",id:`${t}-tab-${c}`,className:`${M}-ui-tabs__trigger`,textContent:l.label,disabled:!!l.disabled});l.icon&&u.prepend(ct(l.icon));const d=w("div",{id:`${t}-panel-${c}`,className:`${M}-ui-tabs__panel`,tabIndex:0});return u.setAttribute("role","tab"),u.setAttribute("aria-controls",d.id),d.setAttribute("role","tabpanel"),d.setAttribute("aria-labelledby",u.id),n.append(u),r.append(d),{item:l,tab:u,panel:d,rendered:!1}}),a=(l,c=!1,u=!0)=>{for(const d of o){const p=d.item.value===l;d.tab.setAttribute("aria-selected",String(p)),d.tab.tabIndex=p?0:-1,d.tab.dataset.state=p?"active":"inactive",d.panel.hidden=!p,p&&!d.rendered&&(d.panel.append(...fo(d.item.content).filter(m=>!!m)),d.rendered=!0),p&&c&&d.tab.focus()}r.dataset.value=l,i(),u&&e.onChange?.(l)},i=vs(n,()=>o.find(l=>l.item.value===r.dataset.value)?.tab,o.map(l=>l.tab));o.forEach(({item:l,tab:c})=>c.addEventListener("click",()=>a(l.value))),n.addEventListener("keydown",l=>{const c=o.filter(m=>!m.item.disabled),u=c.findIndex(m=>m.tab===l.target);if(u<0)return;const d={ArrowRight:(u+1)%c.length,ArrowLeft:(u-1+c.length)%c.length,Home:0,End:c.length-1};if(!(l.key in d))return;l.preventDefault();const p=c[d[l.key]??0];p&&a(p.item.value,!0)});const s=e.value??e.items.find(l=>!l.disabled)?.value;return s!==void 0&&a(s,!1,!1),r}const Lx=Be("dialog-motion",225,Ue({".__P__-ui-overlay":{animation:`__P__-ui-m-fade-in ${U.dur} ${U.out}`},'.__P__-ui-overlay[data-state="closed"]':{animation:`__P__-ui-m-fade-out ${U.fast} ${U.in} forwards`},".__P__-ui-dialog":{"--__P__-m-dy":"12px",animation:`__P__-ui-m-pop-in ${U.slow} ${U.spring}`},'.__P__-ui-dialog[data-state="closed"]':{animation:`__P__-ui-m-pop-out ${U.fast} ${U.in} forwards`,pointerEvents:"none"}}));function Tx(e,t,n){const r=nn(`${M}-ui-dialog`);e.setAttribute("role","dialog"),e.setAttribute("aria-modal","true"),e.setAttribute("aria-labelledby",`${r}-title`);const o=t.description?w("p",{id:`${r}-desc`,className:`${M}-ui-dialog__description`,textContent:t.description}):null;o&&e.setAttribute("aria-describedby",o.id);const a=w("div",{className:`${M}-ui-dialog__body`},t.content?fo(t.content):[]),i=w("div",{className:`${M}-ui-dialog__footer`},t.footer??[]);t.footer||(i.hidden=!0);const s=t.showClose===!1?null:w("button",{type:"button",className:`${M}-ui-dialog__close`,onClick:n},[ct("x")]);return s?.setAttribute("aria-label",tn("close")),e.append(w("div",{className:`${M}-ui-dialog__header`},[w("h2",{id:`${r}-title`,className:`${M}-ui-dialog__title`,textContent:t.title}),o]),a,i,...s?[s]:[]),{body:a,footer:i}}function Tr(e){Ge($g,qt,Lx);const t=w("div",{className:Je(`${M}-ui-dialog`,`${M}-ui-dialog--${e.size??"md"}`,e.className)}),n=cx(t),r=ex(t,n.options(e)),{body:o,footer:a}=Tx(t,e,r.close);return{...r,open:n.open(r.open),element:t,body:o,footer:a}}const Mx=Be("tooltip-motion",255,Ue({...qd(".__P__-ui-tooltip",4),".__P__-ui-tooltip":{animation:`__P__-ui-m-pop-in ${U.dur} ${U.spring}`},'.__P__-ui-tooltip[data-state="closed"]':{animation:`__P__-ui-m-fade-out ${U.fast} ${U.in} forwards`},".__P__-ui-tooltip[data-morph]":{overflow:"hidden",animation:`__P__-ui-m-text-swap ${U.dur} ${U.out}`},"@keyframes __P__-ui-m-text-swap":{from:{color:"transparent"}}})),Gd=new WeakMap,Yd=new WeakMap;function $x(e,t){if(e.textContent===t)return;const n=e.isConnected?xo(e):"off",r=n==="off"?null:e.getBoundingClientRect();if(e.textContent=t,!e.isConnected||(Yd.get(e)?.(),!r))return;const o=e.getBoundingClientRect();if(typeof e.animate=="function"&&(r.width!==o.width||r.height!==o.height)){const a=i=>({left:`${i.left}px`,top:`${i.top}px`,width:`${i.width}px`,height:`${i.height}px`});e.animate([a(r),a(o)],{duration:240,easing:n==="full"?"cubic-bezier(0.34, 1.56, 0.64, 1)":"cubic-bezier(0.22, 1, 0.36, 1)"})}e.removeAttribute("data-morph"),e.offsetWidth,e.setAttribute("data-morph","")}function Lt(e,t){Ge(zg,qt,Mx);const n=Gd.get(e);if(n)return $x(n,t.text),e;const r=w("div",{id:nn(`${M}-ui-tooltip`),className:Je(`${M}-ui-tooltip`,t.className),textContent:t.text});r.setAttribute("role","tooltip"),Gd.set(e,r);let o=0,a;const i=()=>{const{x:d,y:p,side:m}=Ld(e,r,{side:"top",offset:6,...t});Object.assign(r.style,{left:`${d}px`,top:`${p}px`}),r.dataset.side=m};Yd.set(r,i);const s=()=>{if(clearTimeout(o),!a)return;a.disconnect(),a=void 0,fs(r,()=>r.remove()),r.removeAttribute("data-morph");const d=e.getAttribute("aria-describedby")?.split(/\s+/).filter(p=>p&&p!==r.id);d?.length?e.setAttribute("aria-describedby",d.join(" ")):e.removeAttribute("aria-describedby"),document.removeEventListener("keydown",l,!0)},l=d=>{d.key==="Escape"&&s()},c=()=>{if(a||!e.isConnected||!r.textContent||!e.getClientRects().length)return;bo(r)&&r.remove(),Ar(r),i(),e.setAttribute("aria-describedby",[e.getAttribute("aria-describedby"),r.id].filter(Boolean).join(" ")),a=new MutationObserver(()=>{(!e.isConnected||!r.isConnected)&&s()}),a.observe(document,{childList:!0,subtree:!0});const d=e.getRootNode();d!==document&&a.observe(d,{childList:!0,subtree:!0}),document.addEventListener("keydown",l,!0)},u=()=>{clearTimeout(o),o=window.setTimeout(c,t.delay??400)};return e.addEventListener("pointerenter",d=>d.pointerType==="mouse"&&u()),e.addEventListener("pointerleave",s),e.addEventListener("focusin",()=>e.matches(":focus-visible")&&c()),e.addEventListener("focusout",s),e.addEventListener("pointerdown",s),e}const Mr="var(--__P__-toast-i, 0)",ws="var(--__P__-toast-dx, 0px)",Nx=`translateX(${ws}) translateY(calc(${Mr} * -10px)) scale(calc(1 - ${Mr} * 0.05))`,zx=`translateX(${ws}) translateY(calc(var(--__P__-toast-y, 0px) * -1))`,Xd=`translateX(calc(${ws} + var(--__P__-toast-out, 16px)))`,Jd=".__P__-ui-toaster:is(:hover, :focus-within)",Ix=Be("toast-motion",265,Ue({".__P__-ui-toaster":{display:"grid",alignItems:"end",gap:0},".__P__-ui-toast":{gridArea:"1 / 1",zIndex:`calc(100 - ${Mr})`,transformOrigin:"bottom center",transform:Nx,opacity:`clamp(0, calc(3 - ${Mr}), 1)`,touchAction:"pan-y",animation:`__P__-ui-m-toast-in ${U.slow} ${U.spring}`,transition:`transform ${U.slow} ${U.spring}, opacity ${U.dur} ${U.out}`},".__P__-ui-toast::after":{content:'""',position:"absolute",left:0,right:0,top:"100%",height:"8px"},[`${Jd} .__P__-ui-toast:not([data-state="closed"])`]:{transform:zx,opacity:1},'.__P__-ui-toaster .__P__-ui-toast[data-state="closed"]':{opacity:0,transform:`${Xd} translateY(calc(${Mr} * -10px)) scale(calc(0.95 - ${Mr} * 0.05))`,transition:`transform ${U.dur} ${U.in}, opacity ${U.fast} ${U.in}`},[`${Jd} .__P__-ui-toast[data-state="closed"]`]:{transform:`${Xd} translateY(calc(var(--__P__-toast-y, 0px) * -1)) scale(0.95)`},".__P__-ui-toaster .__P__-ui-toast[data-swiping]":{transition:"none",animation:"none"},"@keyframes __P__-ui-m-toast-in":{from:{opacity:0,transform:`translateY(calc(100% * ${U.k})) scale(calc(1 - 0.1 * ${U.k}))`}}})),Rx=4,Dx={success:"check",destructive:"circle-x",warning:"triangle-alert",loading:"loader-circle"};let $r=null;function Ox(){return $r?.isConnected?$r:($r=w("ol",{className:`${M}-ui-toaster`}),$r.setAttribute("aria-label",tn("notifications")),$r.setAttribute(`data-${M}-dismiss-ignore`,""),Ar($r))}function Bx(e,t){const n=w("a",{href:e.href,target:"_blank",rel:"noopener noreferrer",className:`${M}-ui-btn ${M}-ui-btn--outline ${M}-ui-btn--size-sm`,textContent:e.label});return n.addEventListener("click",t),n}const qx=8;function ks(e){let t=0,n=0;for(const r of Array.from(e.children))r.dataset.state!=="closed"&&(r.style.setProperty(`--${M}-toast-i`,String(n++)),r.style.setProperty(`--${M}-toast-y`,`${t}px`),t+=r.offsetHeight+qx)}function Hx(e,t){const n=`--${M}-toast-dx`;let r=0,o=0,a=0,i=null;e.addEventListener("pointerdown",l=>{l.pointerType==="mouse"||e.dataset.state==="closed"||l.target.closest("button, a")||(i=l.pointerId,r=l.clientX,o=l.timeStamp,a=0)}),e.addEventListener("pointermove",l=>{l.pointerId===i&&(a=l.clientX-r,!("swiping"in e.dataset)&&Math.abs(a)>6&&(e.dataset.swiping="",e.setPointerCapture?.(l.pointerId)),"swiping"in e.dataset&&e.style.setProperty(n,`${a}px`))});const s=l=>{if(l.pointerId!==i||(i=null,!("swiping"in e.dataset)))return;delete e.dataset.swiping;const c=Math.abs(a)/Math.max(1,l.timeStamp-o);l.type==="pointerup"&&(Math.abs(a)>80||Math.abs(a)>24&&c>.5)?(e.style.setProperty(`--${M}-toast-out`,a>0?"110%":"-110%"),t()):e.style.setProperty(n,"0px")};e.addEventListener("pointerup",s),e.addEventListener("pointercancel",s)}function we(e){Ge(ad,Ig,qt,Ix);const t=Ox(),n=w("li",{className:`${M}-ui-toast`});let r={...e},o=0,a=0,i=0;const s=()=>{clearTimeout(o),n.isConnected&&(n.dataset.state="closed",ks(t),setTimeout(()=>n.remove(),xo(n)==="off"?150:240))},l=u=>{clearTimeout(o),a=u,i=Date.now(),u>0&&(o=window.setTimeout(s,u))},c=()=>{const u=r.variant??"default";n.className=Je(`${M}-ui-toast`,`${M}-ui-toast--${u}`,r.className),n.setAttribute("role",u==="destructive"?"alert":"status"),n.setAttribute("aria-live",u==="destructive"?"assertive":"polite");const d=Dx[u],p=w("button",{type:"button",className:`${M}-ui-toast__close`,onClick:s},[ct("x")]);p.setAttribute("aria-label",tn("dismiss")),n.replaceChildren(...[d?ct(d,Je(`${M}-ui-toast__icon`,u==="loading"&&`${M}-ui-spin`)):null,w("div",{className:`${M}-ui-toast__text`},[w("div",{className:`${M}-ui-toast__title`,textContent:r.title}),r.description?w("div",{className:`${M}-ui-toast__description`,textContent:r.description}):null]),r.action?w("button",{type:"button",className:`${M}-ui-btn ${M}-ui-btn--outline ${M}-ui-btn--size-sm`,textContent:r.action.label,onClick:()=>{r.action.onClick(),s()}}):null,r.link?Bx(r.link,s):null,p].filter(_=>!!_));const m=u==="loading"?0:u==="destructive"?6e3:4e3;l(r.duration??m)};return n.addEventListener("mouseenter",()=>{a&&(clearTimeout(o),a=Math.max(0,a-(Date.now()-i)))}),n.addEventListener("mouseleave",()=>a&&l(a)),Hx(n,s),c(),t.prepend(n),Array.from(t.children).slice(Rx).forEach(u=>u.remove()),ks(t),{element:n,dismiss:s,update:u=>{r={...r,...u},c(),ks(t)}}}const Sn=".__P__-ui-progress.__P__-ui-progress--circle",Fx=Be("progress-circle",277,String.raw`
${Sn} { display: inline-block; flex: none; width: var(--__P__-ui-ring-size, 40px); height: var(--__P__-ui-ring-size, 40px); overflow: visible; border-radius: 0; background: none; vertical-align: middle; }
${Sn} .__P__-ui-progress__ring { display: block; width: 100%; height: 100%; overflow: visible; rotate: -90deg; }
${Sn} :is(.__P__-ui-progress__track, .__P__-ui-progress__arc, .__P__-ui-progress__wave) { fill: none; stroke-width: 4px; }
${Sn} .__P__-ui-progress__track { stroke: color-mix(in srgb, var(--__P__-primary) 20%, transparent); }
${Sn} .__P__-ui-progress__arc { stroke: var(--__P__-primary); stroke-linecap: round; stroke-dasharray: var(--__P__-ui-arc, 0 100); transition: stroke-dasharray ${U.slow} ${U.out}, opacity ${U.fast} ${U.out}; }
${Sn}[aria-valuenow="0"] .__P__-ui-progress__arc { opacity: 0; }
${Sn} .__P__-ui-progress__wave { display: none; }
${Sn}[data-state="indeterminate"] .__P__-ui-progress__ring { animation: __P__-ui-ring-spin 1.4s linear infinite; }
${Sn}[data-state="indeterminate"] .__P__-ui-progress__arc { transition: none; animation: __P__-ui-ring-dash 1.4s ease-in-out infinite; }
@keyframes __P__-ui-ring-spin { from { rotate: -90deg; } to { rotate: 270deg; } }
@keyframes __P__-ui-ring-dash {
  0% { stroke-dasharray: 1 100; stroke-dashoffset: 0; }
  50% { stroke-dasharray: 65 100; stroke-dashoffset: -12; }
  100% { stroke-dasharray: 1 100; stroke-dashoffset: -99; }
}
`),Ux=Be("progress-motion",275,Ue({".__P__-ui-progress__indicator":{transition:`transform ${U.slow} ${U.out}`}})),Aa=20,Zd=8/(2*Math.PI*Aa)*100;function jx(){const e=Math.round(2*Math.PI*Aa/15),t=[];for(let n=0;n<=360;n+=2){const r=n*Math.PI/180,o=Aa+1.6*Math.sin(e*r);t.push(`${(24+o*Math.cos(r)).toFixed(2)} ${(24+o*Math.sin(r)).toFixed(2)}`)}return`M${t.join("L")}`}function Wx(){const e=t=>ht("circle",{class:`${M}-ui-progress__${t}`,cx:24,cy:24,r:Aa,pathLength:100});return ht("svg",{class:`${M}-ui-progress__ring`,viewBox:"0 0 48 48","aria-hidden":"true",focusable:"false"},[e("track"),ht("path",{class:`${M}-ui-progress__wave`,d:jx(),pathLength:100}),e("arc")])}function Kx(e={}){const t=e.shape==="circle";Ge(Rg,qt,Ux),t&&Ge(Fx);const n=w("div",{className:Je(`${M}-ui-progress`,t&&`${M}-ui-progress--circle`,e.className)},[t?Wx():w("div",{className:`${M}-ui-progress__indicator`})]);return n.setAttribute("role","progressbar"),n.setAttribute("aria-valuemin","0"),n.setAttribute("aria-valuemax",String(e.max??100)),e.ariaLabel&&n.setAttribute("aria-label",e.ariaLabel),t&&e.size&&n.style.setProperty(`--${M}-ui-ring-size`,`${e.size}px`),Nr(n,e.value??null),n}function Nr(e,t){const n=Number(e.getAttribute("aria-valuemax"))||100,r=e.firstElementChild,o=e.classList.contains(`${M}-ui-progress--circle`);if(t===null){e.removeAttribute("aria-valuenow"),e.dataset.state="indeterminate",delete e.dataset.edge,r&&!o&&(r.style.transform="");return}const a=Math.max(0,Math.min(n,t));e.setAttribute("aria-valuenow",String(a)),e.dataset.state=a>=n?"complete":"loading";const i=a/n;if(i<=.1?e.dataset.edge="start":i>=.95?e.dataset.edge="end":delete e.dataset.edge,o){const s=i*100,l=Math.max(0,100-s-2*Zd);e.style.setProperty(`--${M}-ui-arc`,`${s.toFixed(2)} 100`),e.style.setProperty(`--${M}-ui-rest`,`${l.toFixed(2)} 100`),e.style.setProperty(`--${M}-ui-rest-offset`,`${(-(s+Zd)).toFixed(2)}`)}else r&&(r.style.transform=`translateX(-${100-i*100}%)`)}function Vx(e){return Ge(Dg),w("div",{className:Je(`${M}-ui-empty`,e.className)},[e.icon?w("div",{className:`${M}-ui-empty__icon`},[ct(e.icon)]):null,w("p",{className:`${M}-ui-empty__title`,textContent:e.title}),e.description?w("p",{className:`${M}-ui-empty__description`,textContent:e.description}):null,e.action?w("div",{className:`${M}-ui-empty__action`},[e.action]):null])}const Gx=Be("set-row",410,String.raw`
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
`),Yx=Be("swatches",420,String.raw`
.__P__-ui-sw { display: block; width: 100%; height: 100%; }
.__P__-ui-sw-dot { display: block; width: 18px; height: 18px; border-radius: 999px; box-shadow: 0 0 0 2px rgba(255,255,255,.18), 0 1px 3px rgba(0,0,0,.3); }
.__P__-ui-sw-dot--none { background: transparent; border: 1.5px dashed var(--__P__-muted-foreground); box-shadow: none; }
.__P__-ui-sw-text { font-size: 18px; line-height: 1; color: var(--__P__-muted-foreground); }
.__P__-ui-sw-corner { display: block; width: 26px; height: 26px; background: var(--__P__-primary); opacity: .85; }
.__P__-ui-sw-backdrop { display: grid; place-items: center; color: var(--__P__-t-text); }
.__P__-ui-sw-backdrop .__P__-ui-icon { width: 18px; height: 18px; opacity: .7; }
.__P__-ui-sw-font { font-size: 17px; line-height: 1; color: var(--__P__-foreground); }
`);function ve(e){Ge(Gx);const t=w("div",{className:`${M}-ui-set__example`});t.setAttribute("aria-live","polite");const n=w("div",{className:Je(`${M}-ui-set`,e.stacked&&`${M}-ui-set--stack`,e.className)},[w("div",{className:`${M}-ui-set__label`},[At(e.label),e.badge?w("span",{className:`${M}-ui-set__badge`,textContent:At(e.badge)}):null]),w("div",{className:`${M}-ui-set__control`},[e.control,e.unit?w("span",{className:`${M}-ui-set__unit`,textContent:At(e.unit)}):null]),e.hint?w("div",{className:`${M}-ui-set__hint`,textContent:At(e.hint)}):null,t]);return Xx(n,e.example??null),n}function Xx(e,t){const n=e.querySelector(`:scope > .${M}-ui-set__example`);if(!n)return;const r=At(t);n.textContent=r,n.hidden=!r}function Jx(e){Ge(Yx);const t=w("span",{className:`${M}-ui-sw`});return t.style.background=`linear-gradient(90deg, ${e.bg} 0 42%, ${e.surface} 42% 76%, ${e.accent} 76%)`,t}const La={min:.05,max:20};function zr(e,t,n=!1){if(e.width<=0||e.height<=0||t.width<=0||t.height<=0)return 1;const r=Math.min(t.width/e.width,t.height/e.height);return n?r:Math.min(r,1)}function Ir(e,t,n){return{zoom:n,x:(t.width-e.width*n)/2,y:(t.height-e.height*n)/2}}const Qd=(e,t=La)=>Math.min(t.max,Math.max(t.min,e));function lr(e,t,n,r,o=La){const a=Qd(t,o),i=a/e.zoom;return{zoom:a,x:n-(n-e.x)*i,y:r-(r-e.y)*i}}function Zx(e,t,n,r,o=La){const a=Qd(e.view.zoom*(t/(e.distance||1)),o),i=lr(e.view,a,e.midX,e.midY,{min:a,max:a});return{zoom:a,x:i.x+(n-e.midX),y:i.y+(r-e.midY)}}const Gn=(e,t)=>e<=t*1.01,Qx=(e,t,n)=>({x:(t-e.x)/e.zoom,y:(n-e.y)/e.zoom}),eb=(e,t,n)=>({x:e.x+t*e.zoom,y:e.y+n*e.zoom}),cr=e=>1-(1-e)**3;function tb(e,t=1.1){const n=e-1;return 1+(t+1)*n**3+t*n**2}const dr=(e,t,n)=>e+(t-e)*n;function Ta(e,t,n){if(n===0)return{...e};if(n===1)return{...t};if(Math.abs(t.zoom-e.zoom)<=1e-9*Math.max(e.zoom,t.zoom)||e.zoom<=0||t.zoom<=0)return{zoom:dr(e.zoom,t.zoom,n),x:dr(e.x,t.x,n),y:dr(e.y,t.y,n)};const r=e.zoom*(t.zoom/e.zoom)**n,o=(e.x-t.x)/(t.zoom-e.zoom),a=(e.y-t.y)/(t.zoom-e.zoom),i=e.x+o*e.zoom,s=e.y+a*e.zoom;return{zoom:r,x:i-o*r,y:s-a*r}}function nb(e,t,n=80){const r=e.filter(s=>s.t>=t-n&&s.t<=t),o=r[0],a=r[r.length-1];if(!o||!a||a.t-o.t<1)return{x:0,y:0};const i=a.t-o.t;return{x:(a.x-o.x)/i,y:(a.y-o.y)/i}}function Ps(e,t,n){const r=t.width-e.width*n,o=t.height-e.height*n;return{minX:Math.min(0,r),maxX:Math.max(0,r),minY:Math.min(0,o),maxY:Math.max(0,o)}}function rb(e,t,n,r,o,a=325){const i=Ps(r,o,e.zoom),s=Math.exp(-n/a),l=(m,_,x,f)=>{let v=m+_*a*(1-s),y=_*s;return _>0&&v>f?(v=Math.max(m,f),y=0):_<0&&v<x&&(v=Math.min(m,x),y=0),[v,y]},[c,u]=l(e.x,t.x,i.minX,i.maxX),[d,p]=l(e.y,t.y,i.minY,i.maxY);return{view:{zoom:e.zoom,x:c,y:d},velocity:{x:u,y:p}}}function Ss(e,t,n=.55){if(!e||t<=0)return 0;const r=e<0?-1:1,o=Math.abs(e);return r*(1-1/(o*n/t+1))*t}function Rr(e,t,n){const r=Ps(t,n,e.zoom);return{zoom:e.zoom,x:Math.min(r.maxX,Math.max(r.minX,e.x)),y:Math.min(r.maxY,Math.max(r.minY,e.y))}}function ob(e,t,n){const r=Ps(t,n,e.zoom),o=(a,i,s,l)=>a>s?s+Ss(a-s,l):a<i?i+Ss(a-i,l):a;return{zoom:e.zoom,x:o(e.x,r.minX,r.maxX,n.width),y:o(e.y,r.minY,r.maxY,n.height)}}function ab(e,t,n){return e>n&&n>0?n*(e/n)**.35:e<t&&t>0?t*(e/t)**.5:e}function ib(e,t=0,n=!1){if(!e)return 1;const r=t===1?e*40:t===2?e*800:e;return n?Math.exp(-Math.max(-50,Math.min(50,r))/100):Math.abs(r)>=50?r>0?.85:1.15:1.15**(-r/50)}const Ma=e=>(Math.round(e)%4+4)%4,yo=(e,t)=>Ma(t)%2?{width:e.height,height:e.width}:{width:e.width,height:e.height};function sb(e,t,n,r){switch(Ma(t)){case 1:return{x:e.height-r,y:n};case 2:return{x:e.width-n,y:e.height-r};case 3:return{x:r,y:e.width-n};default:return{x:n,y:r}}}function lb(e,t,n,r){switch(Ma(t)){case 1:return{x:r,y:e.height-n};case 2:return{x:e.width-n,y:e.height-r};case 3:return{x:e.width-r,y:n};default:return{x:n,y:r}}}const $a=`opacity ${U.dur} ${U.out}, transform ${U.slow} ${U.spring}, background-color 0.15s, color 0.15s, border-color 0.15s`,wo=e=>`translateY(calc(${e}px * ${U.k}))`,Na=e=>`translate(calc(${e}px * ${U.k}), -50%)`,cb=Be("zoom-canvas",460,Ue({".__P__-ui-zoom":{position:"relative",overflow:"hidden",touchAction:"none",userSelect:"none",WebkitUserSelect:"none",WebkitTouchCallout:"none",cursor:"grab"},".__P__-ui-zoom--grabbing":{cursor:"grabbing"},".__P__-ui-zoom__canvas":{position:"absolute",top:0,left:0,display:"block",transition:`opacity ${U.dur} linear`}})),db=Be("lightbox",465,Ue({".__P__-ui-lightbox":{position:"fixed",inset:0,zIndex:Er.overlay,color:"var(--__P__-foreground)",opacity:0,visibility:"hidden",transition:`opacity ${U.dur} ${U.out}, visibility ${U.dur}`,outline:"none"},".__P__-ui-lightbox__backdrop":{position:"absolute",inset:0,background:"var(--__P__-overlay)",transition:`opacity ${U.dur} ${U.out}`},".__P__-ui-lightbox--open":{opacity:1,visibility:"visible"},".__P__-ui-lightbox--hero":{opacity:1,visibility:"visible"},".__P__-ui-lightbox--hero .__P__-ui-lightbox__backdrop":{opacity:0},".__P__-ui-lightbox:not(.__P__-ui-lightbox--open)":{pointerEvents:"none"},".__P__-ui-lightbox [hidden]":{display:"none !important"},".__P__-ui-lightbox__stage":{position:"absolute",inset:0},".__P__-ui-lightbox--loading:not(.__P__-ui-lightbox--preview) .__P__-ui-zoom__canvas":{opacity:.5},".__P__-ui-lightbox--loading .__P__-ui-lightbox__stage::after":{content:'""',position:"absolute",top:"50%",left:"50%",width:"28px",height:"28px",margin:"-14px 0 0 -14px",borderRadius:"50%",border:"3px solid var(--__P__-secondary)",borderTopColor:"var(--__P__-foreground)",pointerEvents:"none",animation:`__P__-ui-lightbox-spin 0.8s linear infinite, __P__-ui-m-fade-in ${U.dur} ${U.out}`},"@keyframes __P__-ui-lightbox-spin":{to:{transform:"rotate(360deg)"}},".__P__-ui-lightbox--dragging .__P__-ui-lightbox__backdrop":{transition:"none"},".__P__-ui-lightbox__error":{position:"absolute",top:"50%",left:"50%",zIndex:1,display:"flex",flexDirection:"column",alignItems:"center",gap:"12px",boxSizing:"border-box",maxWidth:"min(320px, calc(100vw - 32px))",padding:"20px 24px",border:"1px solid var(--__P__-border)",borderRadius:"var(--__P__-radius)",background:"var(--__P__-popover)",color:"var(--__P__-popover-foreground)",boxShadow:"var(--__P__-shadow)",transform:"translate(-50%, -50%)",textAlign:"center",font:"500 14px/20px var(--__P__-font, inherit)",animation:`__P__-ui-m-pop-in ${U.dur} ${U.spring}`},".__P__-ui-lightbox__error > svg.__P__-ui-icon":{width:"40px",height:"40px",opacity:.6},".__P__-ui-lightbox__actions":{position:"absolute",top:"max(16px, env(safe-area-inset-top))",right:"max(16px, env(safe-area-inset-right))",zIndex:2,display:"flex",flexWrap:"wrap",justifyContent:"flex-end",gap:"8px",opacity:0,transform:wo(-10),transition:$a},'.__P__-ui-lightbox__actions [data-state="on"]':{background:"var(--__P__-primary)",color:"var(--__P__-primary-foreground)"},".__P__-ui-lightbox__nav":{position:"absolute",top:"50%",zIndex:2,width:"44px",height:"72px",transform:"translateY(-50%)",opacity:0,transition:$a},".__P__-ui-lightbox__nav svg.__P__-ui-icon":{width:"24px",height:"24px"},".__P__-ui-lightbox__nav--prev":{left:"max(16px, env(safe-area-inset-left))",transform:Na(-12)},".__P__-ui-lightbox__nav--next":{right:"max(16px, env(safe-area-inset-right))",transform:Na(12)},".__P__-ui-lightbox__counter":{position:"absolute",top:"max(16px, env(safe-area-inset-top))",left:"max(16px, env(safe-area-inset-left))",zIndex:2,padding:"4px 10px",borderRadius:"999px",background:"var(--__P__-secondary)",color:"var(--__P__-secondary-foreground)",font:"500 12px/20px var(--__P__-font, inherit)",fontVariantNumeric:"tabular-nums",pointerEvents:"none",opacity:0,transform:wo(-10),transition:$a},".__P__-ui-lightbox__bottom":{position:"absolute",left:0,right:0,bottom:0,zIndex:2,display:"flex",flexDirection:"column",alignItems:"center",gap:"10px",padding:"0 max(16px, env(safe-area-inset-right)) max(16px, env(safe-area-inset-bottom)) max(16px, env(safe-area-inset-left))",pointerEvents:"none",opacity:0,transform:wo(10),transition:$a},".__P__-ui-lightbox__caption":{maxWidth:"min(720px, 100%)",maxHeight:"30vh",overflow:"auto",padding:"6px 12px",borderRadius:"var(--__P__-radius, 8px)",background:"var(--__P__-secondary)",color:"var(--__P__-secondary-foreground)",font:"400 13px/19px var(--__P__-font, inherit)",textAlign:"center",pointerEvents:"auto"},".__P__-ui-lightbox__thumbs":{display:"flex",gap:"6px",maxWidth:"100%",overflowX:"auto",padding:"4px",scrollbarWidth:"none",pointerEvents:"auto"},".__P__-ui-lightbox__thumb":{flex:"0 0 auto",width:"56px",height:"56px",padding:0,border:0,borderRadius:"6px",overflow:"hidden",background:"var(--__P__-secondary)",cursor:"pointer",opacity:.55,transition:`opacity ${U.fast} ${U.out}, transform ${U.dur} ${U.spring}, box-shadow ${U.fast}`},".__P__-ui-lightbox__thumb > img":{display:"block",width:"100%",height:"100%",objectFit:"cover"},".__P__-ui-lightbox__thumb:hover":{opacity:.85},".__P__-ui-lightbox__thumb:active":{transform:`scale(calc(1 - 0.08 * ${U.k}))`},".__P__-ui-lightbox__thumb:focus-visible":{outline:"2px solid var(--__P__-ring, currentColor)",outlineOffset:"2px"},'.__P__-ui-lightbox__thumb[aria-current="true"]':{opacity:1,boxShadow:"0 0 0 2px var(--__P__-foreground)",transform:`translateY(calc(-2px * ${U.k}))`},".__P__-ui-lightbox__progress":{position:"absolute",top:0,left:0,right:0,zIndex:2,height:"3px",background:"var(--__P__-primary)",transform:"scaleX(0)",transformOrigin:"left",pointerEvents:"none"},".__P__-ui-lightbox__progress--a":{animation:"__P__-ui-lightbox-fill-a var(--__P__-lightbox-slide, 4s) linear forwards"},".__P__-ui-lightbox__progress--b":{animation:"__P__-ui-lightbox-fill-b var(--__P__-lightbox-slide, 4s) linear forwards"},"@keyframes __P__-ui-lightbox-fill-a":{to:{transform:"scaleX(1)"}},"@keyframes __P__-ui-lightbox-fill-b":{to:{transform:"scaleX(1)"}},".__P__-ui-lightbox__status":{position:"absolute",width:"1px",height:"1px",overflow:"hidden",clipPath:"inset(50%)",whiteSpace:"nowrap"},".__P__-ui-lightbox--open .__P__-ui-lightbox__actions, .__P__-ui-lightbox--open .__P__-ui-lightbox__counter, .__P__-ui-lightbox--open .__P__-ui-lightbox__bottom":{opacity:1,transform:"none",transitionDelay:"0.06s"},".__P__-ui-lightbox--open .__P__-ui-lightbox__nav":{opacity:1,transform:"translateY(-50%)",transitionDelay:"0.06s"},[[":is(.__P__-ui-lightbox--idle, .__P__-ui-lightbox--dragging) .__P__-ui-lightbox__actions",":is(.__P__-ui-lightbox--idle, .__P__-ui-lightbox--dragging) .__P__-ui-lightbox__counter"].map(e=>`.__P__-ui-lightbox--open${e}`).join(", ")]:{opacity:0,transform:wo(-10),pointerEvents:"none",transitionDelay:"0s"},".__P__-ui-lightbox--open:is(.__P__-ui-lightbox--idle, .__P__-ui-lightbox--dragging) .__P__-ui-lightbox__bottom":{opacity:0,transform:wo(10),transitionDelay:"0s"},".__P__-ui-lightbox--open:is(.__P__-ui-lightbox--idle, .__P__-ui-lightbox--dragging) .__P__-ui-lightbox__bottom > *":{pointerEvents:"none"},".__P__-ui-lightbox--open:is(.__P__-ui-lightbox--idle, .__P__-ui-lightbox--dragging) .__P__-ui-lightbox__nav":{opacity:0,pointerEvents:"none",transitionDelay:"0s"},".__P__-ui-lightbox--open:is(.__P__-ui-lightbox--idle, .__P__-ui-lightbox--dragging) .__P__-ui-lightbox__nav--prev":{transform:Na(-12)},".__P__-ui-lightbox--open:is(.__P__-ui-lightbox--idle, .__P__-ui-lightbox--dragging) .__P__-ui-lightbox__nav--next":{transform:Na(12)},".__P__-ui-lightbox__counter--tick-a":{animation:`__P__-ui-lightbox-tick-a 0.28s ${U.spring}`},".__P__-ui-lightbox__counter--tick-b":{animation:`__P__-ui-lightbox-tick-b 0.28s ${U.spring}`},"@keyframes __P__-ui-lightbox-tick-a":{from:{opacity:.4,transform:`translateY(calc(4px * ${U.k})) scale(calc(1 - 0.1 * ${U.k}))`},to:{opacity:1,transform:"none"}},"@keyframes __P__-ui-lightbox-tick-b":{from:{opacity:.4,transform:`translateY(calc(4px * ${U.k})) scale(calc(1 - 0.1 * ${U.k}))`},to:{opacity:1,transform:"none"}},".__P__-ui-lightbox__layer":{position:"absolute",inset:0,zIndex:3,pointerEvents:"none"},".__P__-ui-lightbox__layer > *":{pointerEvents:"auto"},".__P__-ui-lightbox--static, .__P__-ui-lightbox--static :is(.__P__-ui-lightbox__backdrop, .__P__-ui-zoom__canvas, .__P__-ui-lightbox__actions, .__P__-ui-lightbox__nav, .__P__-ui-lightbox__counter, .__P__-ui-lightbox__bottom, .__P__-ui-lightbox__error, .__P__-ui-lightbox__thumb)":{transition:"none",animation:"none"},"@media (prefers-reduced-motion: reduce)":{".__P__-ui-lightbox, :is(.__P__-ui-lightbox__backdrop, .__P__-ui-zoom__canvas, .__P__-ui-lightbox__actions, .__P__-ui-lightbox__nav, .__P__-ui-lightbox__counter, .__P__-ui-lightbox__bottom, .__P__-ui-lightbox__error, .__P__-ui-lightbox__thumb)":{transition:"none",animation:"none"}}}));function Dr(e,t,n){const r=performance.now();let o=!0,a=0;const i=()=>{if(!o)return;const s=e>0?Math.min(1,(performance.now()-r)/e):1;if(t(s),!!o){if(s>=1){o=!1,n?.();return}a=requestAnimationFrame(i)}};return a=requestAnimationFrame(i),{cancel(){o=!1,cancelAnimationFrame(a)}}}function ub(e,t){let n=performance.now(),r=!0,o=0;const a=()=>{if(!r)return;const i=performance.now(),s=Math.min(64,Math.max(0,i-n));n=i;const l=e(s);if(r){if(!l){r=!1,t?.();return}o=requestAnimationFrame(a)}};return o=requestAnimationFrame(a),{cancel(){r=!1,cancelAnimationFrame(o)}}}const za=260,pb=120,hb=280,mb=300,fb=220,gb=300,xb=340,bb=200,_b=280,vb=320,eu=24,yb=.1,Cs=5,tu=6,Ia=32,nu=300,Es=e=>{if("naturalWidth"in e)return{width:e.naturalWidth,height:e.naturalHeight};if("videoWidth"in e)return{width:e.videoWidth,height:e.videoHeight};const{width:t,height:n}=e;return typeof t=="number"&&typeof n=="number"?{width:t,height:n}:{width:t.baseVal.value,height:n.baseVal.value}},Cn=e=>!("naturalWidth"in e)||e.complete&&e.naturalWidth>0,As=(e,t)=>Math.abs(e.zoom-t.zoom)<1e-9&&Math.abs(e.x-t.x)<.01&&Math.abs(e.y-t.y)<.01,ru=(e,t)=>{const n=Math.max(t.width/(e.width||1),t.height/(e.height||1));return{zoom:n,x:t.x+(t.width-e.width*n)/2,y:t.y+(t.height-e.height*n)/2}},ou=(e,t,n)=>({x:dr(e.x,t.x,n),y:dr(e.y,t.y,n),width:dr(e.width,t.width,n),height:dr(e.height,t.height,n)}),Ls=e=>Math.min(1,Math.max(0,e));function wb(e={}){Ge(cb);const t=e.limits??La,n=e.ignore??`button, a, input, select, textarea, [contenteditable], [data-${M}-viewer-ignore]`,r=w("canvas",{className:`${M}-ui-zoom__canvas`}),o=w("div",{className:Je(`${M}-ui-zoom`,e.className)},[r]),a=r.getContext("2d");let i=null,s=null,l=null,c=0,u={width:0,height:0},d={zoom:1,x:0,y:0},p=null,m=0,_,x="mouse",f=!1;const v=new Map;let y=0,b=0,g=-1/0;const k=Array.from({length:Ia},()=>({x:0,y:0,t:-1/0}));let S=0,A=0,L=0,E=0,C=null,T=null,R=null,q=null,te=1,V=null,j=0,Q=!1,Y=null,B=null,N=null,ae;const P=()=>e.animate===!1?"off":xo(o),O=()=>P()!=="off",$=(F,X=1.1)=>F>=1?1:P()==="subtle"?cr(F):tb(F,X),W=()=>l?yo(l,c):{width:0,height:0},H=()=>l?zr(W(),u,e.upscale):1,re=()=>Ir(W(),u,H()),z=()=>({x:0,y:0,width:u.width,height:u.height}),D=()=>s&&Cn(s)?s:i;function Z(F,X,ee){ee===1?F.translate(X.height,0):ee===2?F.translate(X.width,X.height):ee===3&&F.translate(0,X.width),ee&&F.rotate(ee*Math.PI/2)}function ne(F,X,ee,pe,_e,$e){if(!a)return;if(a.save(),a.scale(r.width/(u.width||r.width||1),r.height/(u.height||r.height||1)),$e&&V&&(a.beginPath(),a.rect(V.x,V.y,V.width,V.height),a.clip()),a.globalAlpha=Ls(_e),$e&&j){const I=yo(X,ee),J=pe.x+I.width*pe.zoom/2,se=pe.y+I.height*pe.zoom/2;a.translate(J,se),a.rotate(j),a.translate(-J,-se)}a.translate(pe.x,pe.y),a.scale(pe.zoom,pe.zoom),Z(a,X,ee),a.imageSmoothingQuality="high";const Oe=r.width/(u.width||r.width||1),Le=$e&&F===i&&N&&N.of===i&&pe.zoom*Oe<=N.scale*1.05?N.bitmap:F;a.drawImage(Le,0,0,X.width,X.height),$e&&e.afterDraw?.(a,pe),a.restore()}function oe(){const F=B;if(!F||!l||T==="transition"||Q||!Gn(d.zoom,H()))return;const X=d.x-Ir(W(),u,d.zoom).x;if(Math.abs(X)<.5)return;const ee=X<0?F.next:F.prev;if(!ee||!Cn(ee))return;const pe=Es(ee),_e=Ir(pe,u,zr(pe,u,e.upscale)),$e=X+(X<0?1:-1)*(u.width+eu);ne(ee,pe,0,{..._e,x:_e.x+$e},1,!1)}function ce(){A&&(cancelAnimationFrame(A),A=0),a&&(a.setTransform(1,0,0,1,0,0),a.clearRect(0,0,r.width,r.height),q&&Cn(q.source)&&q.alpha>0&&ne(q.source,q.size,q.turn,q.view,q.alpha,!1),oe(),!(!i||!l||!Cn(i))&&ne(D(),l,c,d,te,!0))}function Ne(){e.onViewChange?.(d),L!==E&&(E=L,e.onDismissDrag?.(L))}function ke(F){d=F,ce(),Ne()}function qe(F){d=F,A||(A=requestAnimationFrame(()=>{A=0,ce(),Ne()}))}function ze(){if(!C&&!q&&te===1&&!V&&!j)return;const F=T==="transition";C?.cancel(),C=null,T=null,R=null;const X=!!q||te!==1||!!V||!!j;q=null,te=1,V=null,j=0,F&&Y?at():X&&ce()}function Ze(){C=null,T=null,R=null}function rt(F,X,ee=$,pe="view"){if(ze(),!O()||As(d,F)){ke(F);return}const _e=d;T=pe,C=Dr(X,$e=>ke(Ta(_e,F,$e>=1?1:ee($e))),Ze)}function vt(F){if(ze(),!l)return;let X=F;const ee=Math.hypot(X.x,X.y);ee>Cs&&(X={x:X.x/ee*Cs,y:X.y/ee*Cs}),T="fling",C=ub(pe=>{if(!l)return!1;const _e=rb(d,X,pe,W(),u);return X=_e.velocity,ke(_e.view),Math.hypot(X.x,X.y)>.01},Ze)}function ot(F={}){if(!l)return;const X=re();F.animate===!1?(ze(),ke(X)):rt(X,za)}function de(){clearTimeout(ae),!(e.mipmap===!1||typeof createImageBitmap!="function")&&(ae=setTimeout(K,120))}function he(){N?.bitmap.close(),N=null}function K(){const F=i;if(f||!F||!l||!("naturalWidth"in F)||!Cn(F)||!u.width)return;const X=window.devicePixelRatio||1,ee=Math.max(zr(l,u),zr(yo(l,1),u))*X;if(ee>.6){he();return}if(N&&N.of===F&&Math.abs(N.scale-ee)/ee<.25)return;const pe=Math.max(1,Math.round(l.width*ee)),_e=Math.max(1,Math.round(l.height*ee));createImageBitmap(F,{resizeWidth:pe,resizeHeight:_e,resizeQuality:"high"}).then($e=>{if(f||i!==F){$e.close();return}he(),N={bitmap:$e,of:F,scale:pe/(l?.width||pe)},!C&&!p&&ce()},()=>{})}function le(){const F=o.clientWidth||u.width,X=o.clientHeight||u.height;if(!F||!X)return;const ee=!!l&&Gn(d.zoom,H())&&d.zoom>=H()*.99,pe=window.devicePixelRatio||1,_e=F!==u.width||X!==u.height;me(),u={width:F,height:X},r.width=Math.round(F*pe),r.height=Math.round(X*pe),r.style.width=`${F}px`,r.style.height=`${X}px`,ee&&T!=="exit"&&T!=="transition"&&!p?ot({animate:!1}):ce(),_e&&i&&de()}function me(){const F=r.getBoundingClientRect();y=F.left,b=F.top}const ye=F=>(me(),{x:F.left-y,y:F.top-b,width:F.width,height:F.height}),Se=F=>{const X=F;return!!X&&X!==r&&!!X.closest?.(n)},Me=(F,X)=>{const ee=W();return F>=d.x&&X>=d.y&&F<=d.x+ee.width*d.zoom&&X<=d.y+ee.height*d.zoom};function De(F,X,ee){const pe=k[S];pe.x=F,pe.y=X,pe.t=ee,S=(S+1)%Ia}function Qe(F,X){for(const ee of k)ee.t=-1/0;De(F,X,performance.now())}function Ce(){const F=[];for(let X=0;X<Ia;X++){const ee=k[(S+X)%Ia];ee.t>-1/0&&F.push(ee)}return nb(F,performance.now())}function Ie(){if(!l)return!1;const F=H();let X=d.zoom<=F*1.01?re():d;const ee=Math.min(t.max,Math.max(Math.min(F,t.max),X.zoom));if(ee!==X.zoom){const pe=u.width/2,_e=u.height/2;X=lr(X,ee,pe,_e,{min:ee,max:ee})}return X=Rr(X,W(),u),As(d,X)?!1:(rt(X,hb,cr),!0)}const Xe=F=>{if(!l||Q)return;F.preventDefault();const X=performance.now();X-g>300&&me(),g=X;const ee=F.clientX-y,pe=F.clientY-b,_e=F.ctrlKey;if(e.wheel==="pan"&&!_e){ze();const Le=F.deltaMode===1?40:F.deltaMode===2?u.height:1;qe(Rr({zoom:d.zoom,x:d.x-F.deltaX*Le,y:d.y-F.deltaY*Le},W(),u));return}const $e=ib(F.deltaY,F.deltaMode,_e);if($e===1)return;if(!_e&&($e===.85||$e===1.15)&&O()){const Le=T==="wheel"&&R?R:d,I=Rr(lr(Le,Le.zoom*$e,ee,pe,t),W(),u);rt(I,pb,cr,"wheel"),T==="wheel"&&(R=I);return}ze(),qe(Rr(lr(d,d.zoom*$e,ee,pe,t),W(),u))},Ve=F=>{if(x=F.pointerType,!l||Q||F.pointerType==="mouse"&&F.button!==0||Se(F.target))return;F.preventDefault(),ze();try{o.setPointerCapture(F.pointerId)}catch{}v.size||me();const X={x:F.clientX-y,y:F.clientY-b};if(v.set(F.pointerId,X),v.size===1){const ee=Gn(d.zoom,H());p={startX:X.x,startY:X.y,startView:d,startTime:Date.now(),moved:!1,pinched:!1,pinch:null,mode:ee?"swipe":"pan",fromFit:ee},Qe(X.x,X.y),o.classList.add(`${M}-ui-zoom--grabbing`)}else if(v.size===2&&p){const[ee,pe]=[...v.values()];p.pinch={view:d,distance:Math.hypot(ee.x-pe.x,ee.y-pe.y)||1,midX:(ee.x+pe.x)/2,midY:(ee.y+pe.y)/2},p.moved=!0,p.pinched=!0,p.mode="pan",L=0}},yt=F=>{const X=v.get(F.pointerId),ee=p;if(!X||!ee)return;if(F.preventDefault(),X.x=F.clientX-y,X.y=F.clientY-b,ee.pinch&&v.size>=2){let Oe=null,Le=null;for(const Ae of v.values())Oe?Le||(Le=Ae):Oe=Ae;if(!Oe||!Le)return;const I=Math.hypot(Oe.x-Le.x,Oe.y-Le.y)||1,J=ee.pinch.view.zoom*(I/ee.pinch.distance),se=H(),Ee=ab(J,Math.min(se,t.max),t.max);qe(Zx(ee.pinch,I,(Oe.x+Le.x)/2,(Oe.y+Le.y)/2,{min:Ee,max:Ee}));return}De(X.x,X.y,performance.now());const pe=X.x-ee.startX,_e=X.y-ee.startY;if(!ee.moved){if(Math.abs(pe)<=tu&&Math.abs(_e)<=tu)return;ee.moved=!0,clearTimeout(_),ee.mode==="swipe"&&e.onDismiss&&Math.abs(_e)>Math.abs(pe)&&(ee.mode="dismiss")}const $e=ee.startView;if(ee.mode==="pan")qe(ob({zoom:$e.zoom,x:$e.x+pe,y:$e.y+_e},W(),u));else if(ee.mode==="swipe"){const Oe=pe<0?B?.hasNext:B?.hasPrev,Le=!!e.onSwipe&&Oe!==!1;qe({zoom:$e.zoom,x:$e.x+(Le?pe:Ss(pe,u.width||1)),y:$e.y})}else L=Ls(Math.abs(_e)/((u.height||1)/2)),qe({zoom:$e.zoom,x:$e.x,y:$e.y+_e})},et=F=>{const X=v.get(F.pointerId);if(!X)return;v.delete(F.pointerId);const ee=p;if(!ee)return;if(v.size===1&&ee.pinch){const[Ae]=[...v.values()];p={...ee,pinch:null,startX:Ae.x,startY:Ae.y,startView:d,mode:"pan"},Qe(Ae.x,Ae.y);return}if(v.size>0)return;p=null,o.classList.remove(`${M}-ui-zoom--grabbing`),A&&(ce(),Ne());const pe=F.type==="pointerup",_e=H();if(ee.pinched){if(pe&&ee.fromFit&&d.zoom<_e*.7&&e.onDismiss?.())return;Ie();return}if(!ee.moved){pe&&G(X.x,X.y,F.pointerType),!C&&Math.abs(d.zoom-_e)<=_e*.01&&!As(d,re())&&ot();return}const $e=pe?Ce():{x:0,y:0};if(ee.mode==="pan"){if(Ie())return;pe&&O()&&Math.hypot($e.x,$e.y)>yb&&vt($e);return}if(ee.mode==="dismiss"){const Ae=X.y-ee.startY,je=Math.abs(Ae)>(u.height||0)*.15||Math.abs(Ae)>120,kt=Math.abs($e.y)>.5&&Math.sign($e.y)===Math.sign(Ae)&&Math.abs(Ae)>20;if(pe&&(je||kt)&&e.onDismiss?.())return;L=0,Ne(),ot();return}const Oe=X.x-ee.startX,Le=Math.abs(Oe)>60&&Date.now()-ee.startTime<600,I=Math.abs(Oe)>(u.width||0)*.3,J=Math.abs($e.x)>.35&&Math.abs(Oe)>20,se=Math.abs($e.x)>.2&&Math.sign($e.x)!==Math.sign(Oe);pe&&(Le||I||J)&&!se&&e.onSwipe?.(Oe<0?1:-1)||ot()};function G(F,X,ee){const pe=Me(F,X);if(ee==="mouse"){e.onTap?.(F,X,pe,ee);return}const _e=Date.now();if(clearTimeout(_),_e-m<nu){m=0,ue(F,X);return}m=_e,e.onTap&&(_=setTimeout(()=>{m=0,e.onTap?.(F,X,pe,ee)},nu))}function ue(F,X){const ee=H();d.zoom>ee*1.05?ot():rt(Rr(lr(d,ee*(e.doubleTapZoom??2.5),F,X,t),W(),u),za)}const be=F=>{!l||Q||x!=="mouse"||Se(F.target)||(me(),ue(F.clientX-y,F.clientY-b))};function ge(F){Ze(),q=null,te=1,V=null,j=0,F(),Y&&at()}function xe(F,X,ee){if(l){if(ee.type==="slide"&&F){const pe=ee.direction,_e=u.width+eu,$e=zr(yo(F.size,F.turn),u,e.upscale),Oe=Gn(F.view.zoom,$e)?F.view.x-Ir(yo(F.size,F.turn),u,F.view.zoom).x:0,Le=-pe*_e-Oe,I=Oe+pe*_e,J=mb*Math.min(1,Math.max(.45,Math.abs(Le)/_e)),se=F.view;q=F,ke({...X,x:X.x+I}),T="transition",C=Dr(J,Ee=>{const Ae=Le*$(Ee,.7);q&&(q.view={...se,x:se.x+Ae}),ke({...X,x:X.x+I+Ae})},()=>ge(()=>ke(X)));return}if(ee.type==="appear"){const pe=ee.from?ye(ee.from):null,_e=!!pe&&pe.width>0&&pe.height>0,$e=P()==="subtle"?.97:.92,Oe=_e?ru(W(),pe):Ir(W(),u,X.zoom*$e),Le=z();te=_e?1:0,V=_e?pe:null,ke(Oe),T="transition",C=Dr(_e?xb:gb,I=>{const J=$(I,_e?.6:1.1);_e||(te=cr(I)),V&&pe&&(V=ou(pe,Le,Ls(J))),ke(Ta(Oe,X,J))},()=>ge(()=>ke(X)));return}q=F,te=0,ke(X),T="transition",C=Dr(fb,pe=>{const _e=cr(pe);te=_e,q&&(q.alpha=1-_e),ce()},()=>ge(ce))}}function at(){const F=Y;if(Y=null,!F||!l||!i)return;const X=W(),ee=Gn(d.zoom,H())&&d.zoom>=H()*.99,pe=Cn(i)?{source:i,size:l,turn:c,view:{...d},alpha:1}:null;i=F.source,l=F.size,he(),de();const _e=W();if(!(Math.abs(X.width/(X.height||1)-_e.width/(_e.height||1))<=.02*(_e.width/(_e.height||1)))){pe&&O()&&!p?xe(pe,re(),{type:"fade"}):ke(re());return}const Oe=X.width/(_e.width||1),Le=I=>({zoom:I.zoom*Oe,x:I.x,y:I.y});if(d=Le(d),p){p.startView=Le(p.startView),p.pinch&&(p.pinch={...p.pinch,view:Le(p.pinch.view)}),ce();return}ee?rt(re(),za,cr):ce()}o.addEventListener("wheel",Xe,{passive:!1}),o.addEventListener("pointerdown",Ve),o.addEventListener("pointermove",yt),o.addEventListener("pointerup",et),o.addEventListener("pointercancel",et),o.addEventListener("lostpointercapture",et),o.addEventListener("dblclick",be);let wt=null;return typeof ResizeObserver=="function"?(wt=new ResizeObserver(()=>le()),wt.observe(o)):window.addEventListener("resize",le),{element:o,canvas:r,setSource(F,X={}){if(X.upgrade&&F&&i&&l&&!X.keepView){if(Y={source:F,size:X.size??Es(F)},T==="transition"||T==="exit")return;C&&(C.cancel(),Ze()),at();return}Y=null;const ee=D(),pe=ee&&l&&Cn(ee)?{source:ee,size:l,turn:c,view:{...d},alpha:1}:null;if(ze(),i=F,s=null,he(),l=F?X.size??Es(F):null,X.keepView||(c=0),L=0,u.width||le(),F&&de(),!F||!l||X.keepView){ce();return}const _e=re();X.transition&&O()&&Cn(F)&&!Q?xe(pe,_e,X.transition):ke(_e)},setDisplay(F){s=F,ce()},setNeighbours(F){B=F,!C&&l&&Gn(d.zoom,H())&&Math.abs(d.x-Ir(W(),u,d.zoom).x)>=.5&&ce()},contentSize:()=>l?{...l}:null,getView:()=>({...d}),setView:F=>{ze(),ke({...F})},fitZoom:H,fit:ot,zoomTo(F,X=u.width/2,ee=u.height/2,pe={}){const _e=lr(d,F,X,ee,t);pe.animate===!1?(ze(),ke(_e)):rt(_e,za)},rotate(F,X={}){const ee=Math.round(F);if(!l||Q||!ee)return;ze();const pe=Gn(d.zoom,H()),_e=W(),$e=d.x+_e.width*d.zoom/2,Oe=d.y+_e.height*d.zoom/2;c=Ma(c+ee);const Le=W(),I={zoom:d.zoom,x:$e-Le.width*d.zoom/2,y:Oe-Le.height*d.zoom/2},J=pe?re():Rr(I,Le,u);if(X.animate===!1||!O()){ke(J);return}const se=-ee*(Math.PI/2);j=se,ke(I),T="view",C=Dr(vb,Ee=>{const Ae=$(Ee,.8);j=se*(1-Ae),ke(Ta(I,J,Ae))},()=>{Ze(),j=0,ke(J)})},turn:()=>c,atFit:()=>Gn(d.zoom,H()),animating:()=>!!C,stopAnimation:ze,animateOut(F){if(ze(),Q=!0,v.clear(),p=null,clearTimeout(_),A&&ce(),!O()||!i||!l||!Cn(i))return 0;const X=F?ye(F):null,ee=!!X&&X.width>0&&X.height>0&&c===0,pe=d,_e=P()==="subtle"?.97:.92,$e=ee?ru(W(),X):lr(d,d.zoom*_e,u.width/2,u.height/2,{min:0,max:1/0}),Oe=z(),Le=ee?_b:bb;return T="exit",C=Dr(Le,I=>{const J=cr(I);ee?V=ou(Oe,X,J):te=1-J,ke(Ta(pe,$e,J))},Ze),Le},toContent:(F,X)=>{const ee=Qx(d,F,X);return l?lb(l,c,ee.x,ee.y):ee},toView:(F,X)=>{const ee=l?sb(l,c,F,X):{x:F,y:X};return eb(d,ee.x,ee.y)},resize:le,redraw:ce,destroy(){f=!0,C?.cancel(),C=null,T=null,A&&cancelAnimationFrame(A),A=0,clearTimeout(_),clearTimeout(ae),he(),Y=null,B=null,wt?.disconnect(),window.removeEventListener("resize",le),o.removeEventListener("wheel",Xe),o.removeEventListener("pointerdown",Ve),o.removeEventListener("pointermove",yt),o.removeEventListener("pointerup",et),o.removeEventListener("pointercancel",et),o.removeEventListener("lostpointercapture",et),o.removeEventListener("dblclick",be),v.clear()}}}const st=e=>["path",{d:e}],kb={"zoom-in":[["circle",{cx:11,cy:11,r:8}],st("m21 21-4.3-4.3"),st("M11 8v6"),st("M8 11h6")],"zoom-out":[["circle",{cx:11,cy:11,r:8}],st("m21 21-4.3-4.3"),st("M8 11h6")],"rotate-cw":[st("M21 12a9 9 0 1 1-9-9c2.52 0 4.93 1 6.74 2.74L21 8"),st("M21 3v5h-5")],"rotate-ccw":[st("M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8"),st("M3 3v5h5")],maximize:[st("M8 3H5a2 2 0 0 0-2 2v3"),st("M21 8V5a2 2 0 0 0-2-2h-3"),st("M3 16v3a2 2 0 0 0 2 2h3"),st("M16 21h3a2 2 0 0 0 2-2v-3")],minimize:[st("M8 3v3a2 2 0 0 1-2 2H3"),st("M21 8h-3a2 2 0 0 1-2-2V3"),st("M3 16h3a2 2 0 0 1 2 2v3"),st("M16 21v-3a2 2 0 0 1 2-2h3")],play:[["polygon",{points:"6 3 20 12 6 21 6 3",fill:"currentColor"}]],pause:[["rect",{x:14,y:4,width:4,height:16,rx:1,fill:"currentColor"}],["rect",{x:6,y:4,width:4,height:16,rx:1,fill:"currentColor"}]],"image-off":[st("M2 2l20 20"),st("M10.41 10.41a2 2 0 1 1-2.83-2.83"),st("M13.5 13.5 6 21"),st("M18 12l3 3"),st("M3.59 3.59A1.99 1.99 0 0 0 3 5v14a2 2 0 0 0 2 2h14c.55 0 1.052-.22 1.41-.59"),st("M21 15V5a2 2 0 0 0-2-2H9")]};function Ra(e,t){const n=[`${M}-ui-icon`,t].filter(Boolean).join(" "),r=Sr().icons?.(e,n);if(r){for(const a of n.split(" "))r.classList.add(a);return r}const o=ht("svg",{class:n,xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor","stroke-width":2,"stroke-linecap":"round","stroke-linejoin":"round","aria-hidden":"true"});for(const[a,i]of kb[e]??[])o.appendChild(ht(a,i));return o}function ft(e,t){e.dataset.state=t?"on":"off",e.setAttribute("aria-pressed",String(t))}function Pb(e){const t=e.composedPath()[0];return Cr(t)?t.closest('textarea, select, [contenteditable=""], [contenteditable="true"]')?!0:t.tagName==="INPUT"&&t.type!=="button"&&t.type!=="checkbox":!1}const Sb={zoomIn:"Zoom in",zoomOut:"Zoom out",rotate:"Rotate",fullscreen:"Fullscreen",slideshow:"Slideshow",retry:"Try again",thumbnails:"Thumbnails",position:(e,t)=>`${e} / ${t}`},Cb=400,Eb=150,Ab=2500,Lb=200,Or=1.5,au=e=>{e.stopPropagation(),e.stopImmediatePropagation()},Ts=e=>!!e&&e.complete&&e.naturalWidth>0;function Br(e,t=!1){e&&(e.onload=e.onerror=null,t||e.removeAttribute("src"))}function iu(e){let t=e.items,n=0,r=null,o=null,a=null,i=null,s=null,l=null,c=null,u=null,d=null,p=null,m=null,_=null,x=[],f=null,v=null,y=!1,b=!1,g=[];const k=new Map;let S=null,A=!1,L=null,E=null,C=null,T=0,R=0,q=!1,te=!1,V,j,Q,Y=null,B=-1/0,N=!1,ae=!1,P=!1,O=!1,$=!1,W=!1,H=!1;const re=()=>({...Sb,failed:tn("imageFailed"),...e.labels}),z=I=>At(re()[I]),D=new Set(e.controls??[]),Z=()=>e.animate!==!1&&e.view?.animate!==!1&&xo(r)!=="off",ne=()=>e.autoHide??(e.animate!==!1&&e.view?.animate!==!1),oe=()=>Math.max(0,Math.floor(e.preload??1)),ce=I=>{const J=t.length;return J?e.loop===!1?Math.min(J-1,Math.max(0,I)):(I%J+J)%J:0},Ne=I=>t.length>1&&(e.loop!==!1||n+I>=0&&n+I<t.length),ke=(I,J)=>{const se=Math.abs(I-J);return e.loop===!1?se:Math.min(se,t.length-se)};function qe(){const I=t[n];return!C||!I?null:(typeof C=="function"?C(n,I):n===T?C:null)??null}function ze(){let I=qe();if(!I)return null;if(typeof I.getBoundingClientRect=="function"){if(!I.isConnected)return null;I=I.getBoundingClientRect()}const J=I;return J.width>0&&J.height>0&&J.left+J.width>0&&J.top+J.height>0&&J.left<window.innerWidth&&J.top<window.innerHeight?{left:J.left,top:J.top,width:J.width,height:J.height}:null}function Ze(I){const J=k.get(I);if(J)return J;const se=t[I],Ee=new Image,Ae={index:I,img:Ee,state:"loading",usedFallback:!1,thumb:null};return k.set(I,Ae),Ee.decoding="async",Ee.onload=()=>{if(k.get(I)!==Ae)return;const je=()=>{k.get(I)!==Ae||Ae.state!=="loading"||(Ae.state="ready",b&&I===n?Se(Ae):K())};typeof Ee.decode=="function"?Ee.decode().then(je,je):je()},Ee.onerror=()=>{if(k.get(I)===Ae){if(se.fallback&&!Ae.usedFallback&&Ee.src!==se.fallback){Ae.usedFallback=!0,Ee.src=se.fallback;return}Ae.state="error",b&&I===n&&Me(Ae)}},Ee.src=se.src,Ae}function rt(I){const J=t[I];if(!C||!J)return null;const se=typeof C=="function"?C(I,J):I===T?C:null;if(!Cr(se))return null;const Ee=Xc(se,"img")?se:se.querySelector("img");return Ts(Ee)?Ee:null}function vt(I){const J=rt(I.index);if(J)return J;const se=t[I.index]?.thumb;if(!se)return null;if(!I.thumb){const Ee=new Image;Ee.decoding="async",I.thumb=Ee,Ee.onload=()=>{k.get(I.index)===I&&(b&&I.index===n&&I.state==="loading"&&!S?ye(I,Ee):K())},Ee.onerror=()=>{},Ee.src=se}return Ts(I.thumb)?I.thumb:null}function ot(I=L){for(let J=1;J<=oe();J++)for(const se of[1,-1])Ne(se*J)&&vt(Ze(ce(n+se*J)));for(const[J,se]of k)ke(J,n)>oe()+1&&se!==I&&(Br(se.img),Br(se.thumb),k.delete(J))}function de(){for(const I of k.values()){const J=I===S||I===L;Br(I.img,J&&!A),Br(I.thumb,J)}k.clear(),S=null,L=null}function he(I){if(!Ne(I))return null;const J=k.get(ce(n+I));return J?J.state==="ready"?J.img:Ts(J.thumb)?J.thumb:null:null}function K(){!b||!f||f.setNeighbours({prev:he(-1),next:he(1),hasPrev:Ne(-1),hasNext:Ne(1)})}function le(){const I=E;if(E=null,q)return q=!1,{type:"appear",from:performance.now()-R<Cb?ze():null};if(I===1||I===-1)return{type:"slide",direction:I};if(I===0)return{type:"fade"}}function me(){clearTimeout(V),r?.classList.remove(`${M}-ui-lightbox--loading`)}function ye(I,J){if(!f||!r)return;const se=t[I.index];let Ee={width:J.naturalWidth,height:J.naturalHeight};if(se?.width&&se.height)Ee={width:se.width,height:se.height};else{const je=window.devicePixelRatio||1,ir=!!f.canvas.style.width?Math.max(1,zr(Ee,{width:f.canvas.width/je,height:f.canvas.height/je},!0)):1;Ee={width:Ee.width*ir,height:Ee.height*ir}}S=I,A=!0,r.classList.add(`${M}-ui-lightbox--preview`);const Ae=le();f.setSource(J,Ae?{size:Ee,transition:Ae}:{size:Ee})}function Se(I){if(!f||!r)return;const J=t[I.index];if(y=!0,me(),r.classList.remove(`${M}-ui-lightbox--preview`),S===I&&A)f.setSource(I.img,{upgrade:!0});else{const se=le();f.setSource(I.img,se?{transition:se}:{})}S=I,A=!1,e.onLoad?.(I.img,J,Le),ot(),K(),be()}function Me(I){if(!f||!r||!u)return;const J=t[I.index];me(),y=!1,S=null,A=!1,E=null,q=!1,f.setSource(null),r.classList.remove(`${M}-ui-lightbox--preview`),r.classList.add(`${M}-ui-lightbox--error`),u.hidden=!1;const se=u.firstElementChild?.nextElementSibling;se&&(se.textContent=z("failed")),e.onError?.(J,Le),ot(),K(),$&&be()}function De(){if(!s)return;const I=`${n+1} / ${t.length}`;s.textContent&&s.textContent!==I&&Z()&&(P=!P,s.classList.remove(`${M}-ui-lightbox__counter--tick-a`,`${M}-ui-lightbox__counter--tick-b`),s.classList.add(`${M}-ui-lightbox__counter--tick-${P?"a":"b"}`)),s.textContent=I}function Qe(I){const J=re().position(n+1,t.length),se=I.alt??(I.caption?At(I.caption):"");if(f?.canvas.setAttribute("aria-label",se?`${se} (${J})`:J),c&&(c.textContent=se?`${J}: ${se}`:J),l){const Ee=e.caption?e.caption(I,Le):I.caption?At(I.caption):null;l.replaceChildren(...Ee==null||Ee===!1?[]:[Ee]),l.hidden=!l.firstChild}if(d){for(const Ae of d.children)Ae.removeAttribute("aria-current");const Ee=d.children[n];if(Ee){Ee.setAttribute("aria-current","true");const Ae=d;requestAnimationFrame(()=>{!b||Ae!==d||typeof Ae.scrollTo!="function"||Ae.scrollTo({left:Ee.offsetLeft-(Ae.clientWidth-Ee.offsetWidth)/2,behavior:Z()?"smooth":"auto"})})}}}function Ce(I=null){const J=t[n];if(!J||!r||!f)return;De();for(const je of x)je.hidden=t.length<2;s&&(s.hidden=t.length<2),r.classList.remove(`${M}-ui-lightbox--error`),u&&(u.hidden=!0),clearTimeout(Q),e.onChange?.(n,J,Le),Qe(J),E=I;const se=Ze(n);v=se.img,y=!1,S&&S!==se&&(L=S),S=null,A=!1;const Ee=te;if(te=!1,me(),se.state==="ready"){Se(se);return}if(se.state==="error"){Me(se);return}const Ae=vt(se);Ae&&ye(se,Ae),Z()?V=setTimeout(()=>{se.img!==v||y||!b||(r?.classList.add(`${M}-ui-lightbox--loading`),Ee&&!S&&f?.fit())},Eb):r.classList.add(`${M}-ui-lightbox--loading`),K()}function Ie(I,J){if(!b||!t.length)return;const se=ce(I);if(se===n&&v)return;const Ee=n;n=se,Ce(J??(se>Ee?1:-1))}const Xe=I=>Ne(I)?(Ie(n+I,I),!0):!1;function Ve(I){!r||N===I||(N=I,r.classList.toggle(`${M}-ui-lightbox--idle`,I))}function yt(I){if(!r)return;if(I&&I.type!=="keydown"){if(I.pointerType==="touch")return;Y=I.target}const J=performance.now();!N&&J-B<Lb||(B=J,ae=!1,Ve(!1),clearTimeout(j),ne()&&b&&(j=setTimeout(et,Ab)))}function et(){if(!b||!r||!f||f.atFit())return;const I=Xi();if(I&&I!==r&&!f.element.contains(I))return;const J=Y;J&&(a?.contains(J)||i?.contains(J)||s?.contains(J)||d?.contains(J)||x.some(se=>se.contains(J)))||Ve(!0)}function G(I,J){if(b){if(J==="mouse"){!I&&e.closeOnBackdrop!==!1&&!H&&Le.close();return}ae=!N,Ve(!N)}}function ue(I){!r||!o||(r.classList.toggle(`${M}-ui-lightbox--dragging`,I>0),I>0?o.style.setProperty("opacity",String(1-I*.85)):o.style.removeProperty("opacity"))}function be(){if(clearTimeout(Q),!$||!b)return;const I=Math.max(500,e.slideshowInterval??4e3);p&&(p.style.setProperty(`--${M}-lightbox-slide`,`${I}ms`),O=!O,p.classList.remove(`${M}-ui-lightbox__progress--a`,`${M}-ui-lightbox__progress--b`),p.classList.add(`${M}-ui-lightbox__progress--${O?"a":"b"}`)),Q=setTimeout(()=>{Xe(1)||ge(!1)},I)}function ge(I){const J=I&&t.length>1&&b;J!==$&&($=J,r?.classList.toggle(`${M}-ui-lightbox--playing`,J),m&&(ft(m,J),m.querySelector("svg")?.replaceWith(Ra(J?"pause":"play"))),J?(y||r?.classList.contains(`${M}-ui-lightbox--error`))&&be():(clearTimeout(Q),p?.classList.remove(`${M}-ui-lightbox__progress--a`,`${M}-ui-lightbox__progress--b`)))}const xe=()=>document.fullscreenElement??null,at=()=>typeof document.documentElement.requestFullscreen=="function"&&document.fullscreenEnabled!==!1;function wt(){if(!_)return;const I=!!xe();_.dataset.state!==(I?"on":"off")&&(ft(_,I),_.querySelector("svg")?.replaceWith(Ra(I?"minimize":"maximize")))}function F(){if(!(!b||!at())){if(xe()){W=!1,document.exitFullscreen?.().catch(()=>{});return}document.documentElement.requestFullscreen().then(()=>{W=!0},()=>{})}}function X(I){if(!f||!f.contentSize())return;const J=f.fitZoom(),se=f.getView().zoom*I;I<1&&se<=J*1.01?f.fit():f.zoomTo(se)}function ee(I){if(!b||I.key==="Escape")return;if(yt(I),i&&I.composedPath().includes(i)||Pb(I)||e.ownsKey?.(I)){au(I);return}const J=I.key;let se=!0;J==="ArrowLeft"||J==="ArrowRight"?Xe(J==="ArrowLeft"?-1:1):I.ctrlKey||I.metaKey||I.altKey?se=!1:J==="Home"||J==="End"?Ie(J==="Home"?0:t.length-1):J==="+"||J==="="?X(Or):J==="-"||J==="_"?X(1/Or):J==="0"?f?.fit():J==="1"?f?.zoomTo(1):(J==="r"||J==="R")&&D.has("rotate")?f?.rotate(I.shiftKey?-1:1):(J==="f"||J==="F")&&D.has("fullscreen")?F():(J==="p"||J==="P")&&D.has("slideshow")?ge(!$):se=!1,se&&(I.preventDefault(),au(I))}function pe(I,J,se,Ee,Ae=""){return Lt(ie({icon:Ra(I),variant:"secondary",size:"icon",ariaLabel:J,className:Je(`${M}-ui-lightbox__control`,Ae),onClick:Ee}),{text:se,side:"bottom"})}function _e(){const I=[];return D.has("zoom")&&(I.push(pe("zoom-out",z("zoomOut"),`${z("zoomOut")} (−)`,()=>X(1/Or))),I.push(pe("zoom-in",z("zoomIn"),`${z("zoomIn")} (+)`,()=>X(Or)))),D.has("rotate")&&I.push(pe("rotate-cw",z("rotate"),`${z("rotate")} (R)`,()=>f?.rotate(1))),D.has("slideshow")&&(m=pe("play",z("slideshow"),`${z("slideshow")} (P)`,()=>ge(!$)),ft(m,!1),I.push(m)),D.has("fullscreen")&&at()&&(_=pe("maximize",z("fullscreen"),`${z("fullscreen")} (F)`,F),ft(_,!1),I.push(_)),I}function $e(){d&&d.replaceChildren(...t.map((I,J)=>{const se=w("button",{type:"button",className:`${M}-ui-lightbox__thumb`},[I.thumb?w("img",{src:I.thumb,alt:"",loading:"lazy",decoding:"async",draggable:!1}):null]);return se.setAttribute("aria-label",re().position(J+1,t.length)),se.addEventListener("click",()=>Ie(J)),se}))}function Oe(){Ge(qt,db);const I=e.closeOnSwipe!==!1;f=wb({...e.view,animate:e.animate!==!1&&e.view?.animate!==!1,onSwipe:je=>{const kt=Xe(je);return kt&&(te=!0),kt},...I?{onDismiss:()=>(Le.close(),!0),onDismissDrag:ue}:{},onTap:(je,kt,ir,Yf)=>{e.view?.onTap?.(je,kt,ir,Yf),G(ir,Yf)},onViewChange:je=>{N&&!ae&&f?.atFit()&&Ve(!1),e.view?.onViewChange?.(je)}}),f.element.classList.add(`${M}-ui-lightbox__stage`),f.canvas.setAttribute("role","img");const J=je=>{const kt=tn(je<0?"previous":"next"),ir=je<0?e.hints?.previous:e.hints?.next;return Lt(ie({icon:je<0?"chevron-left":"chevron-right",variant:"secondary",size:"icon",ariaLabel:kt,className:`${M}-ui-lightbox__nav ${M}-ui-lightbox__nav--${je<0?"prev":"next"}`,onClick:()=>Xe(je)}),{text:ir?At(ir):`${kt} (${je<0?"←":"→"})`,side:je<0?"right":"left"})},se=Lt(ie({icon:"x",variant:"secondary",size:"icon",ariaLabel:tn("close"),className:`${M}-ui-lightbox__close`,onClick:()=>Le.close()}),{text:e.hints?.close?At(e.hints.close):`${tn("close")} (Esc)`,side:"bottom"});o=w("div",{className:`${M}-ui-lightbox__backdrop`}),a=w("div",{className:`${M}-ui-lightbox__actions`}),i=w("div",{className:`${M}-ui-lightbox__layer`}),s=e.counter?w("div",{className:`${M}-ui-lightbox__counter`}):null,s?.setAttribute("aria-hidden","true"),c=w("div",{className:`${M}-ui-lightbox__status`}),c.setAttribute("aria-live","polite"),l=w("div",{className:`${M}-ui-lightbox__caption`,hidden:!0}),p=D.has("slideshow")?w("div",{className:`${M}-ui-lightbox__progress`}):null,u=w("div",{className:`${M}-ui-lightbox__error`,hidden:!0},[Ra("image-off"),w("div",{textContent:z("failed")}),ie({label:z("retry"),variant:"secondary",size:"sm",className:`${M}-ui-lightbox__retry`,onClick:()=>Le.retry()})]),u.setAttribute("role","alert"),d=e.thumbnails&&t.some(je=>je.thumb)?w("div",{className:`${M}-ui-lightbox__thumbs`}):null,d?.setAttribute("aria-label",z("thumbnails")),$e(),x=[J(-1),J(1)];const Ee=w("div",{className:`${M}-ui-lightbox__bottom`},[l,d]);r=w("div",{className:Je(`${M}-ui-lightbox`,!Z()&&`${M}-ui-lightbox--static`,e.className),tabIndex:-1},[o,f.element,u,p,s,...x,Ee,a,i,c]),r.setAttribute("role","dialog"),r.setAttribute("aria-modal","true"),r.setAttribute("aria-label",e.label?At(e.label):tn("viewer")),a.append(..._e(),...(e.actions?.(Le)??[]).filter(je=>je!=null&&je!==!1),se);const Ae=e.layer?.(Le);Ae!=null&&Ae!==!1&&i.append(Ae)}const Le={open(I,J={}){if(b||!t.length)return;b=!0,n=ce(I??e.index??0),v=null,C=J.from??null,T=n,R=performance.now(),q=!0,te=!1,N=!1,ae=!1,B=-1/0,r?.remove(),Oe();const se=r;if(!se||!f)return;Z()&&!!ze()&&se.classList.add(`${M}-ui-lightbox--hero`),Ar(se),Pa(!0),f.resize(),window.addEventListener("keydown",ee,!0);const Ae=kt=>{yt(kt),kt.type==="pointerdown"&&$&&f?.element.contains(kt.target)&&ge(!1)};for(const kt of["pointermove","pointerdown","wheel"])se.addEventListener(kt,Ae,{capture:!0,passive:!0});document.addEventListener("fullscreenchange",wt);const je=()=>{H=!!se.querySelector('[aria-expanded="true"]')};document.addEventListener("pointerdown",je,!0),g.push(()=>{for(const kt of["pointermove","pointerdown","wheel"])se.removeEventListener(kt,Ae,{capture:!0})},()=>window.removeEventListener("keydown",ee,!0),()=>document.removeEventListener("fullscreenchange",wt),()=>document.removeEventListener("pointerdown",je,!0),Sd(se,{initialFocus:se}),us(se,{outside:!1,onDismiss:()=>Le.close()})),requestAnimationFrame(()=>{r!==se||!b||(se.classList.add(`${M}-ui-lightbox--open`),se.classList.remove(`${M}-ui-lightbox--hero`))}),Ce(),e.onOpen?.(Le)},close(){if(!b)return;ge(!1),b=!1,g.forEach(je=>je()),g=[],Pa(!1),clearTimeout(V),clearTimeout(j),clearTimeout(Q),W&&xe()&&document.exitFullscreen?.().catch(()=>{}),W=!1;const I=r,J=f,se=Z(),Ee=se&&J?.contentSize()?ze():null;let Ae=0;I&&(I.classList.remove(`${M}-ui-lightbox--open`,`${M}-ui-lightbox--idle`,`${M}-ui-lightbox--dragging`),o?.style.removeProperty("opacity"),Ee&&I.classList.add(`${M}-ui-lightbox--hero`),Ae=J?.animateOut(Ee)??0),!se||!I?(J?.destroy(),I?.remove()):setTimeout(()=>{J?.destroy(),I.remove()},Math.max(200,Ae)+20),C=null,Y=null,de(),v=null,y=!1,A=!1,e.onClose?.(Le)},isOpen:()=>b,index:()=>n,item:()=>t[n],items:()=>t,go:I=>Ie(I),prev:()=>void Xe(-1),next:()=>void Xe(1),setItems(I,J){if(t=I,!!b){if(!t.length){Le.close();return}de(),$e(),n=ce(J??n),Ce(0)}},image:()=>v,loaded:()=>y,setDisplay:I=>f?.setDisplay(I),zoomIn:()=>X(Or),zoomOut:()=>X(1/Or),rotate:(I=1)=>f?.rotate(I),toggleFullscreen:F,play:()=>ge(!0),pause:()=>ge(!1),playing:()=>$,retry(){if(!b)return;const I=k.get(n);I&&(Br(I.img,I===S),Br(I.thumb,I===S),k.delete(n)),Ce(0)},view:()=>f,element:()=>r,toolbar:()=>a,layer:()=>i};return Le}const Tb=Be("segmented",320,Ue({...xs(".__P__-ui-seg",'.__P__-ui-seg__item[aria-checked="true"]'),".__P__-ui-seg":{position:"relative",isolation:"isolate",display:"inline-flex",alignItems:"center",gap:"2px",maxWidth:"100%",height:"36px",padding:"4px",borderRadius:"var(--__P__-radius)",background:"var(--__P__-muted)",color:"var(--__P__-muted-foreground)"},".__P__-ui-seg--full":{display:"flex",width:"100%"},".__P__-ui-seg--sm":{height:"32px",padding:"3px"},".__P__-ui-seg__item":{display:"inline-flex",alignItems:"center",justifyContent:"center",gap:"6px",flex:"1 0 auto",height:"100%",padding:"0 12px",borderRadius:"calc(var(--__P__-radius) - 2px)",fontSize:"14px",fontWeight:500,whiteSpace:"nowrap",WebkitTapHighlightColor:"transparent",transition:`color 0.15s, background-color 0.15s, box-shadow 0.15s, transform ${U.dur} ${U.spring}`},".__P__-ui-seg--sm .__P__-ui-seg__item":{padding:"0 10px",fontSize:"13px"},'.__P__-ui-seg__item:hover, .__P__-ui-seg__item[aria-checked="true"]':{color:"var(--__P__-foreground)"},'.__P__-ui-seg__item[aria-checked="true"]':{background:"var(--__P__-background)",boxShadow:"0 1px 3px rgba(0,0,0,0.2)"},".__P__-ui-seg__item:active:not(:disabled)":{transform:`scale(calc(1 - 0.05 * ${U.k}))`},".__P__-ui-seg__item:disabled":{opacity:.5,pointerEvents:"none"}})),Mb=new WeakMap;function zt(e){Ge(qt,Tb,ys);const t=w("div",{className:Je(`${M}-ui-seg`,e.size==="sm"&&`${M}-ui-seg--sm`,e.fullWidth&&`${M}-ui-seg--full`,e.variant&&e.variant!=="pill"&&`${M}-ui-seg--${e.variant}`,e.orientation==="vertical"&&`${M}-ui-seg--vertical`,e.className)});t.setAttribute("role","radiogroup"),e.ariaLabel&&t.setAttribute("aria-label",e.ariaLabel),e.orientation==="vertical"&&t.setAttribute("aria-orientation","vertical"),e.key&&(t.dataset.key=e.key);const n=e.options.map(s=>{const l=typeof s=="string"?{value:s,label:s}:s,c=l.label===void 0?"":At(l.label),u=w("button",{type:"button",className:`${M}-ui-seg__item`,disabled:!!(l.disabled||e.disabled)},[l.icon?ct(l.icon):null,c?w("span",{textContent:c}):null]);return u.setAttribute("role","radio"),u.dataset.value=l.value,l.ariaLabel&&u.setAttribute("aria-label",l.ariaLabel),u.addEventListener("click",()=>a(l.value,!0)),u});t.append(...n);const r=()=>n.find(s=>s.dataset.value===t.dataset.value),o=vs(t,r,n);function a(s,l,c=!1){const u=n.find(p=>p.dataset.value===s);if(!u)return;const d=t.dataset.value!==s;t.dataset.value=s;for(const p of n)p.setAttribute("aria-checked",String(p===u)),p.tabIndex=p===u?0:-1;c&&u.focus(),o(),l&&d&&e.onChange?.(s)}t.addEventListener("keydown",s=>{const l=n.filter(_=>!_.disabled),c=l.indexOf(s.target);if(c<0)return;const u=l.length-1,p={ArrowRight:c===u?0:c+1,ArrowDown:c===u?0:c+1,ArrowLeft:c===0?u:c-1,ArrowUp:c===0?u:c-1,Home:0,End:u}[s.key];if(p===void 0)return;s.preventDefault();const m=l[p];m?.dataset.value!==void 0&&a(m.dataset.value,!0,!0)});const i=e.value??n.find(s=>!s.disabled)?.dataset.value;return i!==void 0&&a(i,!1),!r()&&n[0]&&(n[0].tabIndex=0),Mb.set(t,s=>a(s,!1)),Md(t,{get:()=>t.dataset.value??"",set:s=>a(s,!1)}),t}const qr=".__P__-ui-copy__icons",$b=Be("copy-button",330,Ue({[qr]:{display:"inline-grid",placeItems:"center",flexShrink:0},[`${qr} > svg`]:{gridArea:"1 / 1",transition:`opacity ${U.fast} ${U.out}, transform ${U.slow} ${U.spring}`},[`${qr} > svg + svg`]:{opacity:0,transform:`scale(0.5) rotate(calc(-45deg * ${U.k}))`},[`.__P__-ui-copy[data-copied] ${qr} > svg:first-child`]:{opacity:0,transform:`scale(0.5) rotate(calc(45deg * ${U.k}))`},[`.__P__-ui-copy[data-copied] ${qr} > svg + svg`]:{opacity:1,transform:"none",color:"var(--__P__-success)"},[`.__P__-ui-copy[data-copied] ${qr} > svg + svg path`]:{strokeDasharray:24,strokeDashoffset:24,animation:`__P__-ui-m-draw ${U.dur} ${U.out} calc(${U.fast} / 2) forwards`}})),su=new WeakMap;async function Nb(e){const t=typeof navigator>"u"?void 0:navigator.clipboard;if(!t?.writeText)throw new Error("pinus-ui-kit: no clipboard API here; pass copyButton({ write })");await t.writeText(e)}function zb(e,t,n,r){clearTimeout(su.get(e)),e.removeAttribute("data-copied"),e.offsetWidth,e.setAttribute("data-copied",""),t.textContent=n,su.set(e,window.setTimeout(()=>{e.removeAttribute("data-copied"),t.textContent=""},r))}function Ms(e){Ge(qt,$b);const t=ie({...e.label?{label:e.label}:{},variant:e.variant??"outline",size:e.size??(e.label?"default":"icon"),className:Je(`${M}-ui-copy`,e.className)}),n=w("span",{className:`${M}-ui-copy__icons`},[ct("copy"),ct("check")]);n.setAttribute("aria-hidden","true");const r=w("span",{className:`${M}-ui-sr-only`});r.setAttribute("role","status"),t.prepend(n),t.append(r);const o=e.ariaLabel??e.label;return o&&t.setAttribute("aria-label",o),t.addEventListener("click",()=>{const a=typeof e.text=="function"?e.text():e.text;Promise.resolve().then(()=>(e.write??Nb)(a)).then(()=>{zb(t,r,e.copiedLabel??"Copied",e.duration??1500),e.onCopy?.(a)},i=>e.onError?.(i))}),t}const Pe=".__P__-ui-nav",an=`${Pe}__item[aria-current="page"]`,Yn=`${Pe}__item[data-trail]`,lt=e=>`${Pe}--${e}`,Ib=Be("side-nav",370,Ue(xs(`${Pe}__list`,`:is(${an}, ${Yn})`))+String.raw`
${Pe} { display: flex; flex-direction: column; gap: 8px; min-width: 0; min-height: 0; color: var(--__P__-foreground); font: 500 14px/20px var(--__P__-font); }
${Pe}__header, ${Pe}__footer { flex: none; display: flex; flex-direction: column; gap: 8px; }
${Pe} ul { margin: 0; padding: 0; list-style: none; display: flex; flex-direction: column; gap: 2px; }
${Pe}__list { flex: 1 1 auto; min-height: 0; overflow: hidden auto; padding: 2px; }
${Pe}__list[data-pill]::before { background: var(--__P__-muted); box-shadow: none; }
${Pe}__children { padding-top: 2px; background: linear-gradient(var(--__P__-border), var(--__P__-border)) no-repeat; background-size: 1px 100%; background-position: calc(18px + var(--__P__-nav-depth, 0) * 14px) 0; }
${Pe}__children[hidden] { display: none; }
${Pe}__children:not([hidden]) > ${Pe}__node { animation: __P__-ui-nav-in ${U.dur} ${U.out}; }
@keyframes __P__-ui-nav-in { from { opacity: 0; translate: 0 calc(-4px * ${U.k}); } }
${Pe}__heading { padding: 14px 10px 4px; color: var(--__P__-muted-foreground); font-size: 11px; font-weight: 600; line-height: 16px; letter-spacing: 0.06em; text-transform: uppercase; }
${Pe}__list > ${Pe}__group:first-child > ${Pe}__heading { padding-top: 4px; }
${Pe}__separator { height: 1px; margin: 6px 8px; background: var(--__P__-border); }

${Pe}__item {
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
  transition: color 0.15s, background-color 0.15s, scale ${U.dur} ${U.spring};
}
${Pe}__item:hover:not(:disabled) { color: var(--__P__-foreground); background: color-mix(in srgb, var(--__P__-foreground) 5%, transparent); }
${Pe}__item:active:not(:disabled) { scale: calc(1 - 0.03 * ${U.k}); }
${Pe}__item:focus-visible { outline: 2px solid var(--__P__-ring); outline-offset: -2px; }
${Pe}__item:disabled { opacity: 0.5; cursor: default; }
:is(${an}, ${Yn}) { color: var(--__P__-foreground); background: var(--__P__-muted); }
${Pe}__list[data-pill] :is(${an}, ${Yn}):hover { background: transparent; }
${Pe}__icon { flex: none; width: 16px; height: 16px; }
${an} > ${Pe}__icon { animation: __P__-ui-look-pop ${U.dur} ${U.spring}; }
${Pe}__label { flex: 1 1 auto; min-width: 0; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
${Pe}__badge { flex: none; box-sizing: border-box; min-width: 20px; height: 18px; padding: 0 6px; border-radius: 9px; background: color-mix(in srgb, var(--__P__-foreground) 10%, transparent); color: var(--__P__-foreground); font-size: 11px; font-weight: 600; line-height: 18px; text-align: center; }
${Pe}__badge[hidden] { display: none; }
${Pe}__chevron { flex: none; display: inline-grid; place-items: center; width: 24px; height: 24px; margin: -5px -6px -5px 0; border-radius: 4px; color: var(--__P__-muted-foreground); transition: rotate ${U.dur} ${U.spring}, background-color 0.15s; }
${Pe}__chevron:hover { background: color-mix(in srgb, var(--__P__-foreground) 10%, transparent); color: var(--__P__-foreground); }
${Pe}__chevron > .__P__-ui-icon { width: 14px; height: 14px; }
${Pe}__item[aria-expanded="true"] > ${Pe}__chevron { rotate: 90deg; }

${lt("soft")} ${Pe}__list[data-pill]::before { background: color-mix(in srgb, var(--__P__-primary) 16%, transparent); }
${lt("soft")} :is(${an}, ${Yn}) { color: var(--__P__-primary); background: color-mix(in srgb, var(--__P__-primary) 16%, transparent); }
${lt("soft")} ${an} > ${Pe}__badge { background: var(--__P__-primary); color: var(--__P__-primary-foreground); }

${lt("accent")} ${Pe}__list[data-pill]::before { background: var(--__P__-primary); box-shadow: 0 4px 14px -6px color-mix(in srgb, var(--__P__-primary) 80%, transparent); }
${lt("accent")} :is(${an}, ${Yn}) { color: var(--__P__-primary-foreground); background: var(--__P__-primary); }
${lt("accent")} :is(${an}, ${Yn}) > ${Pe}__chevron { color: inherit; }
${lt("accent")} ${an} > ${Pe}__badge { background: var(--__P__-primary-foreground); color: var(--__P__-primary); }

/* line: a tint (::after) and a bar on the left edge (::before), both following the current item */
${lt("line")} ${Pe}__list[data-pill]::before { width: 3px; height: calc(var(--__P__-pill-h, 0px) - 14px); translate: var(--__P__-pill-x, 0px) calc(var(--__P__-pill-y, 0px) + 7px); border-radius: 3px; background: var(--__P__-primary); }
${lt("line")} ${Pe}__list[data-pill]::after {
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
${lt("line")} ${Pe}__list[data-pill="on"]::after { transition: translate ${U.slow} ${U.spring}, width ${U.slow} ${U.spring}, height ${U.slow} ${U.spring}; }
${lt("line")} :is(${an}, ${Yn}) { background: color-mix(in srgb, var(--__P__-foreground) 6%, transparent); box-shadow: inset 3px 0 0 var(--__P__-primary); }
${lt("line")} ${Pe}__list[data-pill] :is(${an}, ${Yn}) { box-shadow: none; }

/* The icon rail */
${Pe}__header-rail { display: none; }
${lt("collapsed")} ${Pe}__header-full { display: none; }
${lt("collapsed")} ${Pe}__header-rail { display: flex; justify-content: center; }
${lt("collapsed")} ${Pe}__header:not(:has(${Pe}__header-rail)) { display: none; }
${lt("collapsed")} { align-items: center; }
${lt("collapsed")} ${Pe}__list { padding: 2px; }
${lt("collapsed")} ${Pe}__item { justify-content: center; width: 38px; height: 38px; min-height: 38px; padding: 0; }
${lt("collapsed")} :is(${Pe}__label, ${Pe}__chevron, ${Pe}__heading, ${Pe}__children) { display: none; }
${lt("collapsed")} ${Pe}__badge:not([hidden]) { position: absolute; top: 5px; right: 5px; min-width: 0; width: 8px; height: 8px; padding: 0; border-radius: 50%; background: var(--__P__-primary); font-size: 0; }
${lt("collapsed")} ${Pe}__separator { margin: 6px 4px; }
${lt("collapsed")} ${Pe}__icon { width: 18px; height: 18px; }
`);function Rb(e){Ge(qt,ys,Ib);const t=nn(`${M}-ui-nav`),n=[],r=new Map;let o="";const a=w("ul",{className:`${M}-ui-nav__list`});a.setAttribute("role","list");const i=w("nav",{className:Je(`${M}-ui-nav`,e.variant&&e.variant!=="pill"&&`${M}-ui-nav--${e.variant}`,e.className)});e.ariaLabel&&i.setAttribute("aria-label",e.ariaLabel),(e.header||e.railHeader)&&i.append(w("div",{className:`${M}-ui-nav__header`},[e.header?w("div",{className:`${M}-ui-nav__header-full`},[e.header]):null,e.railHeader?w("div",{className:`${M}-ui-nav__header-rail`},[e.railHeader]):null])),i.append(a),e.footer&&i.append(w("div",{className:`${M}-ui-nav__footer`},[e.footer]));function s(g,k,S,A){for(const L of g){if(L.type==="separator"){const E=w("li",{className:`${M}-ui-nav__separator`});E.setAttribute("role","separator"),k.append(E);continue}if(L.type==="group"){const E=L.label===void 0?null:w("div",{className:`${M}-ui-nav__heading`,id:nn(`${t}-g`),textContent:At(L.label)}),C=w("ul",{className:`${M}-ui-nav__group-list`});C.setAttribute("role","list"),E&&C.setAttribute("aria-labelledby",E.id),k.append(w("li",{className:`${M}-ui-nav__group`},[E,C])),s(L.items,C,S,A);continue}k.append(l(L,S,A))}}function l(g,k,S){const A=At(g.label),L=!!g.children?.length,E=w("button",{type:"button",className:`${M}-ui-nav__item`,disabled:!!g.disabled,tabIndex:-1},[g.icon?ct(g.icon,`${M}-ui-nav__icon`):null,w("span",{className:`${M}-ui-nav__label`,textContent:A})]);E.style.setProperty(`--${M}-nav-depth`,String(k));const C=w("span",{className:`${M}-ui-nav__badge`});g.badge===null||g.badge===void 0||g.badge===""?C.hidden=!0:C.textContent=String(g.badge),E.append(C),L&&E.append(w("span",{className:`${M}-ui-nav__chevron`},[ct("chevron-right")]));const T=w("li",{className:`${M}-ui-nav__node`},[E]),R=g.value??A,q={key:R,item:g,label:A,depth:k,parent:S,button:E,badge:C,list:null,open:!!g.open};if(g.value!==void 0&&(E.dataset.value=g.value),g.action&&(E.dataset.action=""),n.push(q),r.has(R)||r.set(R,q),L&&g.children){const te=w("ul",{className:`${M}-ui-nav__children`,id:nn(`${t}-c`)});te.setAttribute("role","list"),te.style.setProperty(`--${M}-nav-depth`,String(k)),q.list=te,E.setAttribute("aria-controls",te.id),T.append(te),s(g.children,te,k+1,q)}return E.addEventListener("click",te=>{const V=te.target;q.list&&!c()&&V?.closest?.(`.${M}-ui-nav__chevron`)?x(q,!q.open):v(q)}),T}s(e.items,a,0,null);const c=()=>i.classList.contains(`${M}-ui-nav--collapsed`),u=g=>{if(c()&&g.depth>0)return!1;for(let k=g.parent;k;k=k.parent)if(!k.open)return!1;return!0},d=()=>o?n.find(g=>g.item.value===o):void 0,p=()=>{let g=d();for(;g&&!u(g);)g=g.parent??void 0;return g},m=vs(a,()=>p()?.button,n.map(g=>g.button));function _(){const g=p(),k=g&&!g.item.disabled?g:n.find(S=>u(S)&&!S.item.disabled);for(const S of n){const A=S.item.value!==void 0&&S.item.value===o;A?S.button.setAttribute("aria-current","page"):S.button.removeAttribute("aria-current"),S===g&&!A?S.button.dataset.trail="":delete S.button.dataset.trail,S.button.tabIndex=S===k?0:-1,S.list&&(S.list.hidden=!S.open,S.button.setAttribute("aria-expanded",String(S.open))),c()?S.button.title=S.label:S.button.removeAttribute("title"),c()?S.button.setAttribute("aria-label",S.label):S.button.removeAttribute("aria-label")}m()}function x(g,k){!g.list||g.open===k||(g.open=k,_(),e.onToggle?.(g.key,k))}function f(g,k){const S=n.find(L=>L.item.value===g&&!L.item.action);if(!S)return;const A=o!==g;o=g;for(let L=S.parent;L;L=L.parent)L.open||(L.open=!0,e.onToggle?.(L.key,!0));_(),k&&A&&e.onChange?.(g)}function v(g){if(!g.item.disabled){if(g.item.action){g.item.action();return}if(g.list){if(c()){const S=g.item.value??y(g);S&&f(S,!0);return}g.item.value!==void 0&&g.item.value!==o?(g.open||x(g,!0),f(g.item.value,!0)):x(g,!g.open);return}g.item.value!==void 0&&f(g.item.value,!0)}}const y=g=>n.find(k=>k.item.value!==void 0&&!k.item.action&&!k.item.disabled&&b(k,g))?.item.value,b=(g,k)=>{for(let S=g.parent;S;S=S.parent)if(S===k)return!0;return!1};return i.addEventListener("keydown",g=>{const k=n.find(E=>E.button===g.target);if(!k)return;const S=n.filter(E=>u(E)&&!E.item.disabled),A=S.indexOf(k);let L;switch(g.key){case"ArrowDown":L=S[A+1]??S[0];break;case"ArrowUp":L=S[A-1]??S[S.length-1];break;case"Home":L=S[0];break;case"End":L=S[S.length-1];break;case"ArrowRight":k.list&&!c()&&(k.open?L=S.find(E=>E.parent===k&&!E.item.disabled):x(k,!0));break;case"ArrowLeft":k.list&&k.open&&!c()?x(k,!1):k.parent&&(L=k.parent);break;default:return}if(g.preventDefault(),!!L){for(const E of n)E.button.tabIndex=E===L?0:-1;L.button.focus()}}),e.collapsed&&i.classList.add(`${M}-ui-nav--collapsed`),e.value!==void 0?f(e.value,!1):_(),{element:i,value:()=>o,setValue:(g,k=!1)=>f(g,k),setOpen:(g,k)=>{const S=r.get(g);S&&x(S,k)},setCollapsed:g=>{i.classList.toggle(`${M}-ui-nav--collapsed`,g),_()},isCollapsed:c,setBadge:(g,k)=>{const S=r.get(g);if(!S?.badge)return;const A=k===null||k==="";S.badge.hidden=A,S.badge.textContent=A?"":String(k)},labelOf:g=>n.find(k=>k.item.value===g)?.label??"",destroy:()=>m.disconnect()}}const He=".__P__-ui-sidetabs",Db=Be("side-tabs",380,String.raw`
${He} { container: __P__-sidetabs / inline-size; display: flex; flex-direction: column; min-width: 0; min-height: 0; }
${He}__body { flex: 1 1 auto; display: grid; grid-template-columns: auto minmax(0, 1fr); grid-template-areas: 'nav panels'; min-height: 0; }
${He}__menu { display: none; }
${He}__nav { grid-area: nav; display: flex; flex-direction: column; box-sizing: border-box; width: 232px; min-height: 0; padding: 12px 10px; border-right: 1px solid var(--__P__-border); }
${He}--rail ${He}__nav { width: auto; padding: 12px 8px; }
${He}__nav > .__P__-ui-nav { flex: 1 1 auto; }
${He}__foot { display: flex; align-items: center; gap: 8px; padding-top: 8px; border-top: 1px solid var(--__P__-border); }
${He}__rail {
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
  transition: color 0.15s, background-color 0.15s, scale ${U.dur} ${U.spring};
}
${He}__rail:hover { color: var(--__P__-foreground); background: var(--__P__-muted); }
${He}__rail:active { scale: calc(1 - 0.08 * ${U.k}); }
${He}__rail:focus-visible { outline: 2px solid var(--__P__-ring); outline-offset: 1px; }
${He}__rail .__P__-ui-icon { width: 16px; height: 16px; transition: rotate ${U.dur} ${U.spring}; }
${He}--rail ${He}__rail { margin: 0 auto; }
${He}--rail ${He}__rail .__P__-ui-icon { rotate: 180deg; }
${He}__panels { grid-area: panels; min-width: 0; min-height: 0; overflow: auto; padding: 16px 20px; }
${He}__panel[hidden] { display: none; }
${He}__panel:not([hidden]) { animation: __P__-ui-sidetabs-in ${U.dur} ${U.out}; }
@keyframes __P__-ui-sidetabs-in { from { opacity: 0; translate: 0 calc(6px * ${U.k}); } }
${He}__title { margin: 0 0 14px; color: var(--__P__-foreground); font: 600 18px/26px var(--__P__-font); letter-spacing: -0.01em; }

@container __P__-sidetabs (max-width: 600px) {
  ${He}__body { grid-template-columns: minmax(0, 1fr); grid-template-areas: 'menu' 'panels'; }
  ${He}__menu {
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
  ${He}__menu:focus-visible { outline: 2px solid var(--__P__-ring); outline-offset: 1px; }
  ${He}__menu .__P__-ui-icon { flex: none; width: 16px; height: 16px; }
  ${He}__menu-label { flex: 1 1 auto; min-width: 0; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
  ${He}__menu-chevron { color: var(--__P__-muted-foreground); transition: rotate ${U.dur} ${U.spring}; }
  ${He}[data-menu="open"] ${He}__menu-chevron { rotate: 180deg; }
  ${He}__nav {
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
  ${He}[data-menu="closed"] ${He}__nav { display: none; }
  ${He}[data-menu="open"] ${He}__nav { animation: __P__-ui-sidetabs-drop ${U.dur} ${U.spring}; }
  ${He}__rail { display: none; }
  /* The rail button is hidden here: a footer holding only it goes too */
  ${He}__foot:not(:has(> :not(${He}__rail))) { display: none; }
  ${He}__panels { padding: 12px; }
}
@keyframes __P__-ui-sidetabs-drop { from { opacity: 0; scale: 1 calc(1 - 0.06 * ${U.k}); translate: 0 calc(-4px * ${U.k}); } }
`);function Ob(e){Ge(Db);const t=nn(`${M}-ui-sidetabs`),n=new Map,r=b=>{for(const g of b)g.type!=="separator"&&(g.type==="group"?r(g.items):(g.value!==void 0&&g.content!==void 0&&n.set(g.value,g),g.children&&r(g.children)))};r(e.items);const o=new Map,a=w("div",{className:`${M}-ui-sidetabs__panels`}),i=w("span",{className:`${M}-ui-sidetabs__menu-label`}),s=w("button",{type:"button",className:`${M}-ui-sidetabs__menu`},[ct("menu"),i,ct("chevron-down",`${M}-ui-sidetabs__menu-chevron`)]),l=w("div",{className:`${M}-ui-sidetabs__nav`,id:`${t}-nav`});s.setAttribute("aria-controls",l.id),s.setAttribute("aria-expanded","false"),s.title=tn("sections");let c=null;e.collapsible&&(c=w("button",{type:"button",className:`${M}-ui-sidetabs__rail`},[ct("panel-left")]),c.addEventListener("click",()=>_(!d.isCollapsed())));const u=e.footer||c?w("div",{className:`${M}-ui-sidetabs__foot`},[e.footer??null,c]):void 0,d=Rb({items:e.items,...e.ariaLabel?{ariaLabel:e.ariaLabel}:{},...e.variant?{variant:e.variant}:{},...e.header?{header:e.header}:{},...e.railHeader?{railHeader:e.railHeader}:{},...u?{footer:u}:{},collapsed:!!(e.collapsible&&e.collapsed),onChange:b=>v(b,!0)});l.append(d.element);const p=w("div",{className:`${M}-ui-sidetabs__body`},[s,l,a]),m=w("div",{className:Je(`${M}-ui-sidetabs`,e.className)},[p]);function _(b){if(d.setCollapsed(b),m.classList.toggle(`${M}-ui-sidetabs--rail`,b),c){const g=tn(b?"expand":"collapse");c.setAttribute("aria-label",g),c.title=g,c.setAttribute("aria-pressed",String(b))}}_(!!(e.collapsible&&e.collapsed));function x(b){m.dataset.menu=b?"open":"closed",s.setAttribute("aria-expanded",String(b))}x(!1),s.addEventListener("click",()=>x(m.dataset.menu!=="open")),m.addEventListener("keydown",b=>{b.key==="Escape"&&m.dataset.menu==="open"&&(b.stopPropagation(),x(!1),s.focus())});function f(b){const g=o.get(b);if(g)return g;const k=n.get(b);if(!k?.content)return null;const S=w("section",{className:`${M}-ui-sidetabs__panel`,id:nn(`${t}-p`),hidden:!0});return S.setAttribute("aria-label",d.labelOf(b)),e.titles&&S.append(w("h2",{className:`${M}-ui-sidetabs__title`,textContent:d.labelOf(b)})),S.append(...fo(k.content).filter(A=>!!A)),o.set(b,S),a.append(S),S}function v(b,g){if(f(b)){for(const[S,A]of o)A.hidden=S!==b;m.dataset.value=b,i.textContent=d.labelOf(b),x(!1),g&&e.onChange?.(b)}}const y=e.value!==void 0&&n.has(e.value)?e.value:n.keys().next().value;return y!==void 0&&(d.setValue(y),v(y,!1)),{element:m,nav:d,value:()=>m.dataset.value??"",select:(b,g=!1)=>{d.setValue(b),v(b,g)},panel:f,destroy:()=>d.destroy()}}const $s=e=>({background:`color-mix(in srgb, var(${e}) 10%, var(--__P__-card))`,borderColor:`color-mix(in srgb, var(${e}) 35%, transparent)`,color:`var(${e})`}),Bb=Be("alert",385,Ue({".__P__-ui-alert":{position:"relative",display:"flex",alignItems:"flex-start",gap:"12px",padding:"12px 16px",border:"1px solid var(--__P__-border)",borderRadius:"var(--__P__-radius)",background:"var(--__P__-card)",color:"var(--__P__-card-foreground)",fontSize:"14px",lineHeight:"20px"},".__P__-ui-alert svg.__P__-ui-alert__icon":{width:"16px",height:"16px",marginTop:"2px",flexShrink:0,color:"currentColor"},".__P__-ui-alert__body":{display:"flex",flexDirection:"column",gap:"2px",flex:1,minWidth:0},".__P__-ui-alert__title":{fontSize:"14px",fontWeight:600,lineHeight:"20px",letterSpacing:"-0.01em"},".__P__-ui-alert__description":{fontSize:"13px",lineHeight:"19px",color:"var(--__P__-muted-foreground)",overflowWrap:"anywhere"},".__P__-ui-alert__action":{display:"flex",alignItems:"center",gap:"8px",flexShrink:0,alignSelf:"center"},".__P__-ui-alert__close":{display:"inline-flex",alignItems:"center",justifyContent:"center",width:"24px",height:"24px",padding:0,margin:"-2px -6px -2px 0",border:"none",borderRadius:"calc(var(--__P__-radius) - 4px)",background:"transparent",color:"currentColor",opacity:.6,cursor:"pointer",flexShrink:0,transition:"opacity 0.15s, background 0.15s"},".__P__-ui-alert__close:hover":{opacity:1,background:"color-mix(in srgb, currentColor 10%, transparent)"},".__P__-ui-alert__close:focus-visible":{outline:"2px solid var(--__P__-ring)",outlineOffset:"2px",opacity:1},".__P__-ui-alert__close svg.__P__-ui-icon":{width:"14px",height:"14px"},".__P__-ui-alert--destructive":$s("--__P__-danger"),".__P__-ui-alert--warning":$s("--__P__-warning"),".__P__-ui-alert--success":$s("--__P__-success"),".__P__-ui-alert--destructive .__P__-ui-alert__description, .__P__-ui-alert--warning .__P__-ui-alert__description, .__P__-ui-alert--success .__P__-ui-alert__description":{color:"color-mix(in srgb, currentColor 82%, var(--__P__-foreground))"}})),qb={default:"info",destructive:"circle-x",warning:"triangle-alert",success:"check"};function Hb(e,t){return e===!1?null:e===void 0||typeof e=="string"?ct(e??qb[t],`${M}-ui-alert__icon`):Cr(e)?(e.classList.add(`${M}-ui-icon`,`${M}-ui-alert__icon`),e.hasAttribute("aria-hidden")||e.setAttribute("aria-hidden","true"),e):null}function lu(e){Ge(Bb);const t=e.variant??"default",n=At(e.title),r=e.description!==void 0?fg(e.description):[],o=w("div",{className:`${M}-ui-alert__body`},[n?w("div",{className:`${M}-ui-alert__title`,textContent:n}):null,r.length>0?w("div",{className:`${M}-ui-alert__description`},r):null]),a=w("div",{className:Je(`${M}-ui-alert`,`${M}-ui-alert--${t}`,e.className)});a.setAttribute("role",t==="destructive"||t==="warning"?"alert":"status");const i=Hb(e.icon,t);if(i&&a.append(i),a.append(o),e.action&&a.append(w("div",{className:`${M}-ui-alert__action`},[e.action])),e.dismissible){const s=w("button",{type:"button",className:`${M}-ui-alert__close`,onClick:()=>{a.remove(),e.onDismiss?.()}},[ct("x")]);s.setAttribute("aria-label",tn("dismiss")),a.append(s)}return a}const Ns={"common.close":"Close","common.save":"Save","common.copy":"Copy","common.copied":"Copied","common.restore":"Restore","common.retry":"Retry","common.language":"Language","common.lang.auto":"Auto","common.lang.ru":"RU","common.lang.en":"EN","common.updateAvailable":"Update available","common.install":"Install","common.upToDate":"Up to date","common.updateFailed":"Update check failed","menu.open":"Open ExDeck Hub","menu.settings":"Settings & Modules","menu.restore":"Restore session","menu.copyJson":"Copy JSON","menu.toEH":"Open E-Hentai","menu.toEx":"Open ExHentai","menu.checkUpdates":"Check updates","auth.title":"ExDeck","auth.moduleName":"Auth & Session","auth.moduleDesc":"Auto login, cookie guard, and incognito sync","auth.login":"Login","auth.password":"Password","auth.signIn":"Sign in","auth.forum":"Forum","auth.advanced":"Advanced","auth.switchAccount":"Switch account","auth.sessionActive":"Session active","auth.importLabel":"Import (header / JSON / Netscape)","auth.memberId":"Member ID","auth.igneous":"Igneous","auth.passHash":"Pass hash","auth.autoOpen":"Auto-open dialog","auth.autoReload":"Auto-reload page","auth.syncEH":"Sync E-Hentai","auth.syncEx":"Sync ExHentai","auth.dotOk":"ExDeck: signed in","auth.dotWarn":"ExDeck: sign in required","auth.status.manual":"Signed in","auth.status.sad_panda":"Session expired","auth.status.missing_credentials":"Sign in required","auth.status.unauthenticated_page":"Sign in required","auth.status.igneous_mystery":"Token rejected","auth.status.missing_igneous":"Missing token","auth.msg.enterCreds":"Enter login and password","auth.msg.verifyOnForum":"Verify on forum","auth.msg.badCreds":"Wrong login or password","auth.msg.networkError":"Network error","auth.msg.done":"Done","auth.msg.doneNoToken":"Signed in, no token","auth.msg.imported":"Imported","auth.msg.rejectedToken":"Rejected","auth.msg.badId":"Invalid ID","auth.msg.badHash":"Invalid hash","auth.msg.badIgneous":"Invalid igneous","auth.msg.saved":"Saved","auth.msg.restored":"Restored","settings.title":"ExDeck Settings","settings.search":"Search settings","settings.previousMatch":"Previous match","settings.nextMatch":"Next match","settings.noMatch":"No matches","settings.btn":"Settings","settings.openHub":"Settings & Modules","settings.tab.appearance":"Appearance","settings.tab.modules":"Modules","settings.general":"General","settings.shadcn.enable":"Shadcn UI theme","settings.shadcn.preset":"Theme preset","settings.shadcn.accent":"Accent color","settings.shadcn.radius":"Corners","settings.shadcn.navMode":"Site navigation · Desktop","settings.shadcn.mobileNavMode":"Site navigation · Mobile","settings.navMode.text":"Text","settings.navMode.icons":"Icons","settings.navMode.both":"Icons and text","settings.dockPos":"Corner button position","settings.dockPos.br":"Bottom-right","settings.dockPos.bl":"Bottom-left","settings.dockPos.tr":"Top-right","settings.dockPos.tl":"Top-left","settings.preview.title":"Preview","settings.preview.tag":"female:tag","settings.preview.btn":"Action","settings.accent.theme":"Theme","settings.accent.zinc":"Zinc","settings.accent.blue":"Blue","settings.accent.violet":"Violet","settings.accent.rose":"Rose","settings.accent.amber":"Amber","settings.accent.emerald":"Emerald","settings.accent.cyan":"Cyan","settings.radius.sharp":"2px","settings.radius.small":"5px","settings.radius.default":"8px","settings.radius.round":"12px","settings.modules.locked":"Core","settings.modules.active":"Enabled","settings.modules.off":"Off","settings.modules.hidden":"Hidden","settings.modules.hide":"Hide","settings.modules.show":"Show","settings.modules.ctrlHint":"Hold Ctrl to hide or reveal modules","settings.modules.hiddenCount":"Hidden","settings.updates.check":"Check updates","mod.ui.shadcn.name":"Shadcn UI Theme","mod.ui.shadcn.desc":"Full ExHentai restyle with presets, accents, and light themes","mod.search.tagSuggest.name":"Tag Autocomplete","mod.search.tagSuggest.desc":"Live tag suggestions, short namespaces, and synced bookmarks","ts.bookmarks":"Bookmarks","ts.tags":"Tags","ts.loading":"Loading...","ts.empty":"No matching tags","ts.error":"Failed to load tags","ts.pin":"Bookmark tag","ts.unpin":"Remove bookmark","ts.chipsToggle":"Interactive tag chips bar","ts.cacheTtl":"Cache TTL","ts.clearCache":"Clear cache","ts.cacheCleared":"Tag cache cleared","ts.copyBookmarks":"Copy bookmarks","ts.chipHint":"Click: cycle - / ~ · Middle-click: remove","settings.tab.filters":"Filters & Tracker","settings.tab.tools":"Tools","settings.fullWidth":"Full width layout","settings.adsBeGone":"Hide ad iframes","mod.gallery.tracker.name":"Tracker & Filters","mod.gallery.tracker.desc":"Visited history, hidden galleries, regex filters, and tag preview","mod.gallery.autopager.name":"Autopager & Perks","mod.gallery.autopager.desc":"Infinite scroll, lazy thumbnails with comment pause, full width, ad block","mod.gallery.enhancer.name":"Page Enhancer","mod.gallery.enhancer.desc":"Quick favorites, in-page popups, magnet copy, hover preview, MPV & hotkeys","mod.reader.comic.name":"Comic Reader","mod.reader.comic.desc":"Fullscreen reader with single/double/vertical modes, RTL/LTR, zoom & filters","mod.favorites.export.name":"Favorites Export","mod.favorites.export.desc":"Crawl and export favorites to TXT, JSON, or CSV","tracker.visited":"Visited","tracker.hidden":"Hidden","tracker.downloaded":"Downloaded","tracker.hideVisited":"Hide visited","tracker.showVisited":"Show visited","tracker.showHidden":"Show hidden","tracker.hideHidden":"Hide hidden","tracker.filtersOn":"Filters on","tracker.filtersOff":"Filters off","tracker.history":"History","tracker.batchOpen":"Open batch","tracker.softHide":"Soft hide (dim instead of remove)","tracker.filtersEnabled":"Enable client-side filters","tracker.tagPreview":"Tag preview on hover","tracker.minPages":"Minimum pages","tracker.minRating":"Minimum rating","tracker.titleRegex":"Title regex (one per line)","tracker.uploaderRegex":"Uploader regex (one per line)","tracker.tagRegex":"Tag regex (one per line)","tracker.never":"Never visited","tracker.hide":"Hide","tracker.unhide":"Unhide","tracker.delete":"Delete","tracker.export":"Export","tracker.import":"Import","tracker.clear":"Clear","tracker.openHistory":"Open history","tracker.noRecords":"No records yet","tracker.emptyTitle":"No items","tracker.hiddenCount":"Filtered on page","tracker.batchOpened":"Opened galleries","tracker.imported":"Imported entries","tracker.cleared":"Store cleared","ap.infiniteList":"Infinite scroll on lists","ap.moreThumbs":"Load more thumbnails on gallery page","ap.commentPause":"Pause thumbnails for comments","ap.prefetchNext":"Prefetch next page in background","ap.liveUrl":"Update URL while scrolling","ap.maxPages":"Max auto-loaded pages (0 = unlimited)","ap.page":"Page","ap.loading":"Loading...","ap.paused":"Paused","ap.done":"End","ap.pause":"Pause","ap.resume":"Resume","ap.comments":"Comments","ap.top":"Top","ap.bottom":"Bottom","ap.prev":"Prev","ap.next":"Next","ap.loadMore":"Load more","enh.quickFav":"Quick favorites picker","enh.betterPopups":"In-page archive/torrent/fav popups","enh.copyMagnet":"Copy magnet button on torrents","enh.quickTorrent":"Direct download single torrent","enh.torrentTableActions":"Inline Download / Magnet buttons in Torrents table","enh.torrentColActions":"Actions","enh.torrentDl":".torrent","enh.torrentTableToggle":"Table buttons","enh.jpTitle":"Japanese tab title","enh.hoverPreview":"Thumbnail hover preview","enh.commentLinks":"Linkify URLs in comments","enh.altRating":"Alternative fav/rating ratio","enh.jumpButtons":"Top / Bottom jump buttons","enh.openNewTab":"Open galleries in new tab","enh.improvedNav":"Extra navigation links","enh.dawnReward":"Collect daily Dawn reward","enh.keyNav":"Keyboard navigation (J/K, Arrows)","enh.mpv":"MPV viewer enhancements","enh.galleryTagSearch":"Alt-click tag search on gallery","enh.favTitle":"Quick Favorite","enh.favNote":"Note (optional)","enh.favRemove":"Remove from Favorites","enh.favSaved":"Favorite updated","enh.favFailed":"Favorite request failed","enh.magnet":"Magnet","enh.archive":"Archive","enh.torrents":"Torrents","enh.forums":"Forums","enh.wiki":"Wiki","enh.switchEH":"E-Hentai","enh.switchEX":"ExHentai","enh.fitHeight":"Fit height","enh.fitWidth":"Fit width","enh.commentHideUsers":"Hide comments by users (CSV)","enh.commentHideKeywords":"Hide comments by keywords (CSV)","enh.dawnCollected":"Daily Dawn reward checked","enh.archiveBtn":"A","enh.tierMasterwork":"Masterwork","enh.tierExcellent":"Excellent","enh.tierGood":"Good","enh.tierAverage":"Average","enh.tierLow":"Low","reader.launch":"Read Comic","reader.open":"Open Reader","reader.fitScreen":"Fit screen","reader.fitOriginal":"Original","reader.mode":"Reader mode","reader.mode.single":"Single","reader.mode.double":"Double","reader.mode.auto":"Auto","reader.mode.vertical":"Vertical","reader.dir":"Direction","reader.dir.rtl":"RTL","reader.dir.ltr":"LTR","reader.fit":"Image fit","reader.fit.contain":"Contain","reader.fit.width":"Width","reader.fit.height":"Height","reader.fit.original":"Original","reader.preload":"Preload pages","reader.pageFill":"Page fill","reader.filters":"Filters","reader.brightness":"Brightness","reader.contrast":"Contrast","reader.saturate":"Saturation","reader.autoScroll":"Auto-scroll","reader.fullscreen":"Fullscreen","reader.reload":"Reload","reader.jumpPrompt":"Jump to page","reader.errorRetry":"Failed to load — click to retry","reader.quota509":"Image viewing limit reached (509)","reader.resume":"Resume page","fav.exportBtn":"Export Favorites","fav.title":"Export All Favorites","fav.start":"Start","fav.stop":"Stop","fav.delay":"Delay (ms)","fav.hideTable":"Hide page table while crawling","fav.toggleTitles":"Toggle titles","fav.downloadTxt":"TXT","fav.downloadJson":"JSON","fav.downloadCsv":"CSV","fav.idle":"Ready to crawl from current page","fav.running":"Crawling","fav.stopped":"Stopped","fav.done":"Completed","fav.warnOffset":"Warning: URL is paginated — crawl starts from this page","fav.noHits":"No favorites found on this page","fav.items":"items","fav.pages":"pages","antiban.title":"Anti-ban guard","antiban.profile":"Request profile","antiban.profile.safe":"Safe","antiban.profile.balanced":"Balanced","antiban.profile.fast":"Fast","antiban.status":"Status","antiban.ok":"OK","antiban.cooldown":"Cooldown","antiban.reset":"Reset","antiban.toast":"Rate limit detected — requests paused","ap.delayMs":"Page delay (ms)","mod.app.shell.name":"SPA Soft Navigation","mod.app.shell.desc":"Instant page transitions with LRU cache (0 requests on Back/Forward)","shell.refresh":"Refresh page (bypass cache)","shell.clearCache":"Clear page cache","shell.cacheCleared":"Page cache cleared","settings.tab.general":"General & Modules","settings.tab.shell":"SPA Shell","settings.tab.tagSuggest":"Tag Autocomplete","settings.tab.tracker":"Tracker & Filters","settings.tab.autopager":"Autopager & Perks","settings.tab.enhancer":"Page Enhancer","settings.tab.favExport":"Favorites Export","tracker.showBar":"Show tracker bar on lists","tracker.selectMode":"Select","tracker.openSelected":"Open selected","tracker.hideSelected":"Hide selected","tracker.showRelativeTime":"Show relative visit time","ts.bookmarksManage":"Saved bookmarks","ts.importBookmarks":"Import bookmarks JSON","ts.noBookmarks":"No bookmarks saved yet (press Alt+B in search)","enh.hoverDelayMs":"Hover preview delay (ms)","mod.gallery.reader.name":"Lightbox Reader","mod.gallery.reader.desc":"In-page viewer on pinus-ui-kit with wheel paging, lazy showpage & anti-ban prefetch","settings.tab.reader":"Reader","reader.openBtn":"Read","reader.resumeBtn":"Resume p.","reader.lightboxBtn":"Lightbox","reader.interceptThumbs":"Open gallery thumbnails in Lightbox","reader.wheelPaging":"Wheel paging","reader.wheelAction":"Mouse wheel","reader.wheelZoom":"Zoom","reader.wheelPage":"Page","reader.wheelToggleHint":"Toggle wheel: Zoom (Shift+wheel pages) / Page (Ctrl+wheel zooms)","reader.rtl":"Right-to-left (Manga)","reader.prefetchNext":"Prefetch next page (0 in Safe)","reader.cacheImages":"Cache loaded images (IndexedDB)","reader.clearImageCache":"Clear image cache","reader.imageCacheCleared":"Reader image cache cleared","reader.showThumbnails":"Show thumbnail strip","reader.animations":"Animations","reader.loadingPage":"Loading page","reader.reloadNl":"Reload via another H@H server (nl)","reader.openNative":"Open native page","reader.downloadPage":"Download / full image","reader.rtlToggle":"RTL mode","reader.safePrefetchNote":"To protect your Image Viewing Limit, prefetch is capped at 1 page ahead and automatically disabled in the Safe anti-ban profile.","reader.viewMode":"Reading mode","reader.modeSingle":"Single","reader.modeDouble":"Double","reader.modeScroll":"Scroll","reader.modeScrollV":"Vertical","reader.modeScrollH":"Horizontal","reader.firstPageSingle":"Cover page single (double mode)","reader.autoWideSingle":"Auto single for wide spreads","reader.offsetToggle":"Shift spread pairing (+1)","reader.lensTitle":"Chrome Lens & Translation","reader.lensEnabled":"Enable Chrome Lens translator","reader.lensTargetLang":"Target language","reader.lensSourceLang":"Source language","reader.lensOcrLang":"OCR language","reader.lensTileLongImages":"Tile long strips (webtoon)","reader.lensMangaMode":"Manga mode (bubble growth)","reader.lensBubbleShape":"Fit text to bubble shape","reader.lensReflowHorizontal":"Reflow horizontal text","reader.lensMangaBoxGrowth":"Bubble width growth","reader.lensMangaMinPx":"Manga min font (px)","reader.lensVerticalText":"Vertical text","reader.lensFitToBox":"Shrink to avoid overlap","reader.lensKeepMinSize":"Keep minimum font size","reader.lensLineSpacing":"Line spacing","reader.lensTextAlign":"Text alignment","reader.lensDrawBackground":"Erase source text","reader.lensEraseMode":"Text erase mode","reader.lensErasePatch":"Patch","reader.lensEraseHull":"Hull","reader.lensEraseBlur":"Blur","reader.lensEraseSolid":"Solid","reader.lensHullPadding":"Hull padding","reader.lensPatchPadding":"Patch padding","reader.lensFillColor":"Fill color (hex)","reader.lensFontFamily":"Font family","reader.lensFontWeight":"Font weight","reader.lensTextColor":"Text color (hex)","reader.lensOutlineColor":"Outline color (hex)","reader.lensOutlineScale":"Outline thickness","reader.lensMinReadablePx":"Min readable size (px)","reader.lensSupersample":"Render sharpness","reader.lensJpegQuality":"Upload JPEG quality","reader.lensMaxSide":"Upload max side (px)","reader.lensPersistCache":"Persist Lens cache (IndexedDB)","reader.lensResetDefaults":"Reset Lens defaults","reader.lensTranslate":"Translate","reader.lensTranslating":"Translating...","reader.lensNoText":"No translatable text found","reader.lensClearCache":"Clear Lens cache","reader.lensCacheCleared":"Lens cache cleared","reader.panel.title":"Translation settings","reader.panel.reset":"Reset","reader.panel.group.manga":"Manga & bubbles","reader.panel.group.paragraphs":"Paragraphs & reflow","reader.panel.group.erasing":"Text erasing","reader.panel.group.text":"Typography & quality","reader.opt.auto":"Auto","reader.opt.on":"On","reader.opt.off":"Off","reader.opt.keep":"Keep vertical","reader.opt.horizontal":"Horizontal","reader.opt.left":"Left","reader.opt.center":"Center","reader.opt.right":"Right","tx.title":"Text Translator (Comments)","tx.provider":"Provider","tx.language":"Target language","tx.fallback":"Fallback chain on error","tx.fallbackOrder":"Fallback order (CSV)","tx.openaiPreset":"OpenAI preset","tx.baseUrl":"API Base URL","tx.apiKey":"API Key","tx.model":"Model","tx.deeplTier":"DeepL tier","tag.copy":"Copy tag","tag.copied":"Tag copied","stylus.title":"No-Flash Preload (Stylus)","stylus.desc":"Eliminates the brief unstyled white flash before Tampermonkey injects on slow connections (1.2s failsafe).","stylus.install":"Install in Stylus","stylus.copyUrl":"Copy URL","settings.example":"Live example","settings.regexExamples":"Quick examples (click to add)","settings.bubblePreview":"Manga bubble preview","settings.bubbleSample":"This is how translated manga speech bubbles will look!","settings.auto":"Auto","comment.translate":"Translate","comment.translating":"Translating...","comment.showOriginal":"Hide translation","comment.translatedTo":"Translated to","comment.translateError":"Translation failed","sp.backToGallery":"Gallery","sp.fitScreen":"Fit","sp.fitWidth":"Width","sp.fitHeight":"Height","sp.fitOriginal":"Original 1:1","sp.toggleStrip":"Toggle gallery strip","sp.similar":"Show galleries with this image","sp.loadMore":"+ More","sp.loadingStrip":"Loading gallery thumbnails..."},cu={"common.close":"Закрыть","common.save":"Сохранить","common.copy":"Копировать","common.copied":"Скопировано","common.restore":"Восстановить","common.retry":"Повторить","common.language":"Язык","common.lang.auto":"Авто","common.lang.ru":"RU","common.lang.en":"EN","common.updateAvailable":"Доступна","common.install":"Обновить","common.upToDate":"Актуальная версия","common.updateFailed":"Ошибка проверки обновлений","menu.open":"Открыть ExDeck Hub","menu.settings":"Настройки и модули","menu.restore":"Восстановить сессию","menu.copyJson":"Копировать JSON","menu.toEH":"Открыть E-Hentai","menu.toEx":"Открыть ExHentai","menu.checkUpdates":"Проверить обновления","auth.title":"ExDeck","auth.moduleName":"Вход и сессия","auth.moduleDesc":"Автовход, защита кук и синк в инкогнито","auth.login":"Логин","auth.password":"Пароль","auth.signIn":"Войти","auth.forum":"Форум","auth.advanced":"Дополнительно","auth.switchAccount":"Сменить аккаунт","auth.sessionActive":"Сессия активна","auth.importLabel":"Импорт (header / JSON / Netscape)","auth.memberId":"Member ID","auth.igneous":"Igneous","auth.passHash":"Pass hash","auth.autoOpen":"Автооткрытие окна","auth.autoReload":"Автообновление страницы","auth.syncEH":"Синк с E-Hentai","auth.syncEx":"Синк с ExHentai","auth.dotOk":"ExDeck: вход выполнен","auth.dotWarn":"ExDeck: нужен вход","auth.status.manual":"Вход выполнен","auth.status.sad_panda":"Сессия истекла","auth.status.missing_credentials":"Нужен вход","auth.status.unauthenticated_page":"Нужен вход","auth.status.igneous_mystery":"Токен отклонён","auth.status.missing_igneous":"Нет токена","auth.msg.enterCreds":"Введите логин и пароль","auth.msg.verifyOnForum":"Нужна проверка на форуме","auth.msg.badCreds":"Неверный логин или пароль","auth.msg.networkError":"Ошибка сети","auth.msg.done":"Готово","auth.msg.doneNoToken":"Вошёл, но токена нет","auth.msg.imported":"Импортировано","auth.msg.rejectedToken":"Отклонён","auth.msg.badId":"Некорректный ID","auth.msg.badHash":"Некорректный hash","auth.msg.badIgneous":"Недопустимый igneous","auth.msg.saved":"Сохранено","auth.msg.restored":"Восстановлено","settings.title":"Настройки ExDeck","settings.search":"Поиск по настройкам","settings.previousMatch":"Предыдущее совпадение","settings.nextMatch":"Следующее совпадение","settings.noMatch":"Ничего не найдено","settings.btn":"Настройки","settings.openHub":"Настройки и модули","settings.tab.appearance":"Оформление","settings.tab.modules":"Модули","settings.general":"Общие","settings.shadcn.enable":"Тема shadcn/ui","settings.shadcn.preset":"Пресет темы","settings.shadcn.accent":"Акцент","settings.shadcn.radius":"Скругление","settings.shadcn.navMode":"Шапка сайта · ПК","settings.shadcn.mobileNavMode":"Шапка сайта · Телефон","settings.navMode.text":"Текст","settings.navMode.icons":"Иконки","settings.navMode.both":"Иконки и текст","settings.dockPos":"Позиция кнопки в углу","settings.dockPos.br":"Снизу справа","settings.dockPos.bl":"Снизу слева","settings.dockPos.tr":"Сверху справа","settings.dockPos.tl":"Сверху слева","settings.preview.title":"Превью","settings.preview.tag":"female:tag","settings.preview.btn":"Кнопка","settings.accent.theme":"По теме","settings.accent.zinc":"Цинк","settings.accent.blue":"Синий","settings.accent.violet":"Фиолетовый","settings.accent.rose":"Розовый","settings.accent.amber":"Янтарный","settings.accent.emerald":"Изумрудный","settings.accent.cyan":"Бирюзовый","settings.radius.sharp":"2px","settings.radius.small":"5px","settings.radius.default":"8px","settings.radius.round":"12px","settings.modules.locked":"Базовый","settings.modules.active":"Вкл","settings.modules.off":"Выкл","settings.modules.hidden":"Скрыт","settings.modules.hide":"Скрыть","settings.modules.show":"Показать","settings.modules.ctrlHint":"Зажми Ctrl, чтобы скрыть или показать модули","settings.modules.hiddenCount":"Скрыто","settings.updates.check":"Проверить обновления","mod.ui.shadcn.name":"Тема shadcn/ui","mod.ui.shadcn.desc":"Редизайн ExHentai с пресетами, акцентами и светлыми темами","mod.search.tagSuggest.name":"Подсказки тегов","mod.search.tagSuggest.desc":"Автодополнение, короткие неймспейсы и закладки тегов","ts.bookmarks":"Закладки","ts.tags":"Теги","ts.loading":"Загрузка...","ts.empty":"Ничего не найдено","ts.error":"Не удалось загрузить теги","ts.pin":"В закладки","ts.unpin":"Убрать из закладок","ts.chipsToggle":"Панель чипов тегов","ts.cacheTtl":"Кэш подсказок","ts.clearCache":"Очистить кэш","ts.cacheCleared":"Кэш тегов очищен","ts.copyBookmarks":"Копировать закладки","ts.chipHint":"Клик: - / ~ · Средняя кнопка: удалить","settings.tab.filters":"Фильтры и история","settings.tab.tools":"Инструменты","settings.fullWidth":"Во всю ширину экрана","settings.adsBeGone":"Скрыть рекламу (iframe)","mod.gallery.tracker.name":"Трекер и фильтры","mod.gallery.tracker.desc":"История просмотров, скрытые галереи, regex-фильтры и превью тегов","mod.gallery.autopager.name":"Автоподгрузка и Perks","mod.gallery.autopager.desc":"Бесконечная лента, ленивые миниатюры с паузой на комменты, полная ширина","mod.gallery.enhancer.name":"Улучшатель страниц","mod.gallery.enhancer.desc":"Быстрое избранное, попапы, magnet, превью, MPV и горячие клавиши","mod.reader.comic.name":"Читалка манги","mod.reader.comic.desc":"Полноэкранный ридер: 1/2 страницы, вертикальный режим, RTL/LTR, зум и фильтры","mod.favorites.export.name":"Экспорт избранного","mod.favorites.export.desc":"Сбор и выгрузка избранного в TXT, JSON и CSV","tracker.visited":"Просмотрено","tracker.hidden":"Скрыто","tracker.downloaded":"Скачано","tracker.hideVisited":"Скрыть просм.","tracker.showVisited":"Показать просм.","tracker.showHidden":"Показать скрытые","tracker.hideHidden":"Спрятать скрытые","tracker.filtersOn":"Фильтры вкл","tracker.filtersOff":"Фильтры выкл","tracker.history":"История","tracker.batchOpen":"Открыть пачку","tracker.softHide":"Мягкое скрытие (затемнение вместо удаления)","tracker.filtersEnabled":"Включить фильтры на клиенте","tracker.tagPreview":"Превью тегов при наведении","tracker.minPages":"Минимум страниц","tracker.minRating":"Минимальный рейтинг","tracker.titleRegex":"Regex по названию (по строке)","tracker.uploaderRegex":"Regex по автору (по строке)","tracker.tagRegex":"Regex по тегам (по строке)","tracker.never":"Не открывалось","tracker.hide":"Скрыть","tracker.unhide":"Показать","tracker.delete":"Удалить","tracker.export":"Экспорт","tracker.import":"Импорт","tracker.clear":"Очистить","tracker.openHistory":"Открыть историю","tracker.noRecords":"Записей пока нет","tracker.emptyTitle":"Пусто","tracker.hiddenCount":"Скрыто на странице","tracker.batchOpened":"Открыто галерей","tracker.imported":"Импортировано записей","tracker.cleared":"Список очищен","ap.infiniteList":"Бесконечная прокрутка списков","ap.moreThumbs":"Догрузка миниатюр на странице галереи","ap.commentPause":"Пауза миниатюр при переходе к комментам","ap.prefetchNext":"Предзагрузка следующей страницы","ap.liveUrl":"Обновлять URL при прокрутке","ap.maxPages":"Макс. страниц (0 = без лимита)","ap.page":"Страница","ap.loading":"Загрузка...","ap.paused":"Пауза","ap.done":"Конец","ap.pause":"Пауза","ap.resume":"Продолжить","ap.comments":"Комментарии","ap.top":"Наверх","ap.bottom":"Вниз","ap.prev":"Назад","ap.next":"Далее","ap.loadMore":"Загрузить ещё","enh.quickFav":"Быстрое избранное","enh.betterPopups":"Встроенные попапы (архив, торренты, избранное)","enh.copyMagnet":"Кнопка Magnet для торрентов","enh.quickTorrent":"Сразу качать единственный торрент","enh.torrentTableActions":"Кнопки скачивания и Magnet в таблице торрентов","enh.torrentColActions":"Действия","enh.torrentDl":".torrent","enh.torrentTableToggle":"Кнопки в таблице","enh.jpTitle":"Японский заголовок вкладки","enh.hoverPreview":"Превью миниатюр при наведении","enh.commentLinks":"Кликабельные ссылки в комментариях","enh.altRating":"Рейтинг избранное/оценки","enh.jumpButtons":"Кнопки Вверх / Вниз","enh.openNewTab":"Открывать галереи в новой вкладке","enh.improvedNav":"Доп. ссылки в верхнем меню","enh.dawnReward":"Ежедневная награда Dawn","enh.keyNav":"Навигация клавишами (J/K, стрелки)","enh.mpv":"Улучшения MPV-ридера","enh.galleryTagSearch":"Alt+клик по тегу для поиска","enh.favTitle":"В избранное","enh.favNote":"Заметка (необязательно)","enh.favRemove":"Удалить из избранного","enh.favSaved":"Избранное обновлено","enh.favFailed":"Ошибка избранного","enh.magnet":"Magnet","enh.archive":"Архив","enh.torrents":"Торренты","enh.forums":"Форум","enh.wiki":"Вики","enh.switchEH":"E-Hentai","enh.switchEX":"ExHentai","enh.fitHeight":"По высоте","enh.fitWidth":"По ширине","enh.commentHideUsers":"Скрыть комменты от (CSV)","enh.commentHideKeywords":"Скрыть комменты со словами (CSV)","enh.dawnCollected":"Награда Dawn проверена","enh.archiveBtn":"A","enh.tierMasterwork":"Шедевр","enh.tierExcellent":"Отлично","enh.tierGood":"Хорошо","enh.tierAverage":"Средне","enh.tierLow":"Низкий","reader.launch":"Читать мангу","reader.open":"Открыть ридер","reader.fitScreen":"Вписать в экран","reader.fitOriginal":"Оригинал","reader.mode":"Режим чтения","reader.mode.single":"1 стр.","reader.mode.double":"Разворот","reader.mode.auto":"Авто","reader.mode.vertical":"Лента","reader.dir":"Направление","reader.dir.rtl":"RTL","reader.dir.ltr":"LTR","reader.fit":"Масштаб","reader.fit.contain":"Вписать","reader.fit.width":"По ширине","reader.fit.height":"По высоте","reader.fit.original":"100%","reader.preload":"Предзагрузка стр.","reader.pageFill":"Сдвиг разворота","reader.filters":"Фильтры","reader.brightness":"Яркость","reader.contrast":"Контраст","reader.saturate":"Насыщенность","reader.autoScroll":"Автопрокрутка","reader.fullscreen":"Полный экран","reader.reload":"Перезагрузить","reader.jumpPrompt":"Перейти на страницу","reader.errorRetry":"Ошибка загрузки — нажмите для повтора","reader.quota509":"Достигнут лимит просмотров (509)","reader.resume":"Продолжить со стр.","fav.exportBtn":"Экспорт избранного","fav.title":"Экспорт всего избранного","fav.start":"Старт","fav.stop":"Стоп","fav.delay":"Пауза (мс)","fav.hideTable":"Скрыть таблицу во время сбора","fav.toggleTitles":"Заголовки вкл/выкл","fav.downloadTxt":"TXT","fav.downloadJson":"JSON","fav.downloadCsv":"CSV","fav.idle":"Готово к сбору с текущей страницы","fav.running":"Сбор","fav.stopped":"Остановлено","fav.done":"Готово","fav.warnOffset":"Внимание: сбор пойдёт с текущей страницы","fav.noHits":"На странице нет избранного","fav.items":"шт.","fav.pages":"стр.","antiban.title":"Антибан и лимиты","antiban.profile":"Профиль запросов","antiban.profile.safe":"Осторожный","antiban.profile.balanced":"Баланс","antiban.profile.fast":"Быстрый","antiban.status":"Статус","antiban.ok":"ОК","antiban.cooldown":"Пауза","antiban.reset":"Сбросить","antiban.toast":"Лимит запросов — пауза для защиты от бана","ap.delayMs":"Пауза между стр. (мс)","mod.app.shell.name":"SPA-навигация","mod.app.shell.desc":"Мгновенные переходы с LRU-кэшем (0 запросов на Назад/Вперёд)","shell.refresh":"Обновить страницу (без кэша)","shell.clearCache":"Очистить кэш страниц","shell.cacheCleared":"Кэш страниц очищен","settings.tab.general":"Общие и модули","settings.tab.shell":"SPA-навигация","settings.tab.tagSuggest":"Подсказки тегов","settings.tab.tracker":"Трекер и фильтры","settings.tab.autopager":"Автоподгрузка","settings.tab.enhancer":"Улучшатель страниц","settings.tab.favExport":"Экспорт избранного","tracker.showBar":"Показывать панель трекера","tracker.selectMode":"Выбор","tracker.openSelected":"Открыть выбранные","tracker.hideSelected":"Скрыть выбранные","tracker.showRelativeTime":"Показывать время просмотра","ts.bookmarksManage":"Сохранённые закладки","ts.importBookmarks":"Импорт закладок (JSON)","ts.noBookmarks":"Закладок пока нет (нажмите Alt+B в поиске)","enh.hoverDelayMs":"Задержка превью (мс)","mod.gallery.reader.name":"Просмотрщик (Lightbox)","mod.gallery.reader.desc":"Встроенный ридер на pinus-ui-kit с листанием колесом, ленивым showpage и антибан-префетчем","settings.tab.reader":"Просмотрщик","reader.openBtn":"Читать","reader.resumeBtn":"Продолжить со стр.","reader.lightboxBtn":"Lightbox","reader.interceptThumbs":"Открывать превью галереи в Lightbox","reader.wheelPaging":"Листание колесом мыши","reader.wheelAction":"Колесо мыши","reader.wheelZoom":"Зум","reader.wheelPage":"Страницы","reader.wheelToggleHint":"Колесо: Зум (Shift+колесо листает) / Страницы (Ctrl+колесо зумит)","reader.rtl":"Справа налево (Манга)","reader.prefetchNext":"Префетч след. стр. (0 в Safe)","reader.cacheImages":"Кэшировать изображения (IndexedDB)","reader.clearImageCache":"Очистить кэш изображений","reader.imageCacheCleared":"Кэш изображений очищен","reader.showThumbnails":"Показывать ленту превью","reader.animations":"Анимации","reader.loadingPage":"Загрузка стр.","reader.reloadNl":"Сменить сервер H@H (nl)","reader.openNative":"Открыть нативную страницу","reader.downloadPage":"Скачать / оригинал","reader.rtlToggle":"Режим RTL","reader.safePrefetchNote":"Чтобы не расходовать Image Viewing Limit, префетч ограничен 1 страницей вперёд и автоматически отключается в профиле Safe.","reader.viewMode":"Режим чтения","reader.modeSingle":"Одна","reader.modeDouble":"Разворот","reader.modeScroll":"Лента","reader.modeScrollV":"Верт. лента","reader.modeScrollH":"Гориз. лента","reader.firstPageSingle":"Обложка отдельно (в развороте)","reader.autoWideSingle":"Широкие сканы одной страницей","reader.offsetToggle":"Сдвиг пары (+1)","reader.lensTitle":"Переводчик Chrome Lens","reader.lensEnabled":"Включить переводчик Chrome Lens","reader.lensTargetLang":"Целевой язык","reader.lensSourceLang":"Исходный язык","reader.lensOcrLang":"Язык OCR","reader.lensTileLongImages":"Нарезка длинных стрипов (webtoon)","reader.lensMangaMode":"Режим манги (увеличение облаков)","reader.lensBubbleShape":"Вписывать в форму облака","reader.lensReflowHorizontal":"Перевёрстка гориз. текста","reader.lensMangaBoxGrowth":"Расширение облака","reader.lensMangaMinPx":"Мин. шрифт манги (px)","reader.lensVerticalText":"Вертикальный текст","reader.lensFitToBox":"Уменьшать, чтобы не наезжало","reader.lensKeepMinSize":"Держать мин. размер шрифта","reader.lensLineSpacing":"Межстрочный интервал","reader.lensTextAlign":"Выравнивание текста","reader.lensDrawBackground":"Стирать исходный текст","reader.lensEraseMode":"Режим затирания текста","reader.lensErasePatch":"Патч","reader.lensEraseHull":"Контур (Hull)","reader.lensEraseBlur":"Блюр","reader.lensEraseSolid":"Заливка","reader.lensHullPadding":"Отступ контура (Hull)","reader.lensPatchPadding":"Отступ патча","reader.lensFillColor":"Цвет заливки (hex)","reader.lensFontFamily":"Шрифт","reader.lensFontWeight":"Толщина шрифта","reader.lensTextColor":"Цвет текста (hex)","reader.lensOutlineColor":"Цвет обводки (hex)","reader.lensOutlineScale":"Толщина обводки","reader.lensMinReadablePx":"Мин. читаемый размер (px)","reader.lensSupersample":"Чёткость рендера","reader.lensJpegQuality":"Качество JPEG при загрузке","reader.lensMaxSide":"Макс. сторона при загрузке (px)","reader.lensPersistCache":"Кэш Lens на диске (IndexedDB)","reader.lensResetDefaults":"Сбросить настройки Lens","reader.lensTranslate":"Перевести","reader.lensTranslating":"Перевод...","reader.lensNoText":"Текст для перевода не найден","reader.lensClearCache":"Очистить кэш Lens","reader.lensCacheCleared":"Кэш Lens очищен","reader.panel.title":"Настройки перевода","reader.panel.reset":"Сброс","reader.panel.group.manga":"Манга и облака","reader.panel.group.paragraphs":"Абзацы и перевёрстка","reader.panel.group.erasing":"Затирание текста","reader.panel.group.text":"Типографика и качество","reader.opt.auto":"Авто","reader.opt.on":"Вкл","reader.opt.off":"Выкл","reader.opt.keep":"Оставить верт.","reader.opt.horizontal":"Горизонтально","reader.opt.left":"Слева","reader.opt.center":"По центру","reader.opt.right":"Справа","tx.title":"Переводчик текста (Комментарии)","tx.provider":"Провайдер","tx.language":"Целевой язык","tx.fallback":"Резервные провайдеры при ошибке","tx.fallbackOrder":"Порядок резервных (CSV)","tx.openaiPreset":"Пресет OpenAI","tx.baseUrl":"API Base URL","tx.apiKey":"API Key","tx.model":"Модель","tx.deeplTier":"Тариф DeepL","tag.copy":"Копировать тег","tag.copied":"Тег скопирован","stylus.title":"Предзагрузка без мигания (Stylus)","stylus.desc":"Убирает короткое мигание старого интерфейса до загрузки Tampermonkey (страховка 1.2с).","stylus.install":"Установить в Stylus","stylus.copyUrl":"Копировать URL","settings.example":"Живой пример","settings.regexExamples":"Быстрые примеры (клик для вставки)","settings.bubblePreview":"Предпросмотр облака манги","settings.bubbleSample":"Так будет выглядеть переведённый текст в облаке манги!","settings.auto":"Авто","comment.translate":"Перевести","comment.translating":"Перевод...","comment.showOriginal":"Скрыть перевод","comment.translatedTo":"Перевод на","comment.translateError":"Ошибка перевода","sp.backToGallery":"К галерее","sp.fitScreen":"В экран","sp.fitWidth":"Ширина","sp.fitHeight":"Высота","sp.fitOriginal":"Оригинал 1:1","sp.toggleStrip":"Показать / скрыть ленту превью","sp.similar":"Найти галереи с этой картинкой","sp.loadMore":"+ Ещё","sp.loadingStrip":"Загрузка превью галереи..."},du="core.lang",zs=new Set;function uu(){const e=Rt(du,"auto");return e==="ru"||e==="en"?e:"auto"}function tt(e=uu()){return e==="ru"||e==="en"?e:(typeof navigator<"u"&&navigator.language||"en").toLowerCase().startsWith("ru")?"ru":"en"}function Fb(e){Et(du,e);for(const t of zs)try{t()}catch{}try{ox()}catch{}}function ko(e){return zs.add(e),()=>zs.delete(e)}function h(e,t){return tt(t)==="ru"?cu[e]:Ns[e]}let pu=!1;function Ub(){pu||(pu=!0,ag({prefix:"ehx",strings:{close:()=>h("common.close"),dismiss:()=>h("common.close")},container:()=>document.documentElement}),Jg("dark"))}const En=new Map,Xn=[],Is=[],Rs=new Set;function jb(){for(const e of Rs)try{e()}catch{}}function hu(e){return Rs.add(e),()=>Rs.delete(e)}function Wb(e){const t=new Map(e.map(i=>[i.id,i])),n=new Map,r=new Map;for(const i of e)n.set(i.id,0),r.set(i.id,[]);for(const i of e){const s=new Set([...i.requires??[],...i.after??[]]);for(const l of s)!t.has(l)||l===i.id||(r.get(l)?.push(i.id),n.set(i.id,(n.get(i.id)??0)+1))}const o=[];for(const i of e)(n.get(i.id)??0)===0&&o.push(i.id);const a=[];for(;o.length>0;){const i=o.shift();if(i){a.push(i);for(const s of r.get(i)??[]){const l=(n.get(s)??0)-1;n.set(s,l),l===0&&o.push(s)}}}for(const i of e)a.includes(i.id)||a.push(i.id);return a}function Kb(e){En.clear(),Xn.length=0;for(const t of e){const n=t.locked?!0:Ht(t.id,"enabled",t.defaultEnabled);En.set(t.id,{module:t,enabled:n,setupDone:!1,mounted:!1,cleanups:[]})}Xn.push(...Wb(e))}function Vb(){return Xn.map(e=>En.get(e)).filter(e=>!!e).map(e=>({id:e.module.id,name:e.module.name(),description:e.module.description?e.module.description():"",enabled:e.enabled,locked:!!e.module.locked}))}function bn(e){return En.get(e)?.enabled??!1}function mu(e,t,n){return e.sites&&!e.sites.includes(t)?!1:e.pages==="any"?!0:e.pages.includes(n)}function Ds(e,t,n){return{moduleId:e.module.id,site:t,page:n,onCleanup(r){e.cleanups.push(r)}}}function Hr(e,t,n){try{n()}catch(r){Qf(e,`${t} failed`,r)}}function Gb(){const e=Pt(),t=Pr();for(const n of Xn){const r=En.get(n);!r||!r.enabled||mu(r.module,e,t)&&r.module.early&&Hr(n,"early",()=>r.module.early?.())}}function Os(e){const t=Pt(),n=e??Pr();for(const r of Xn){const o=En.get(r);if(!o)continue;const a=o.enabled&&mu(o.module,t,n);if(a&&!o.mounted){if(o.module.styles){const s=typeof o.module.styles=="function"?o.module.styles():o.module.styles;s.trim()&&St(`ehx-mod-${r}`,s)}const i=Ds(o,t,n);!o.setupDone&&o.module.setup&&(Hr(r,"setup",()=>o.module.setup?.(i)),o.setupDone=!0),o.module.mount&&Hr(r,"mount",()=>o.module.mount?.(i)),o.mounted=!0}else if(a&&o.mounted&&o.module.update){const i=Ds(o,t,n);Hr(r,"update",()=>o.module.update?.(i))}else!a&&o.mounted&&fu(o,t,n)}}function fu(e,t,n){for(;e.cleanups.length>0;){const r=e.cleanups.pop();r&&Hr(e.module.id,"cleanup",r)}if(e.module.unmount){const r=Ds(e,t,n);Hr(e.module.id,"unmount",()=>e.module.unmount?.(r))}e.mounted=!1}function gu(e){const t=Pt(),n=e??Pr();for(let r=Xn.length-1;r>=0;r-=1){const o=Xn[r];if(!o)continue;const a=En.get(o);!a||!a.mounted||a.module.persistent||fu(a,t,n)}}function Yb(e){gu(e),Os(e),Da()}function xu(e,t){const n=En.get(e);!n||n.module.locked||(n.enabled=t,Bt(e,"enabled",t),Os(),Da(),jb())}function Da(){for(;Is.length>0;)Zf(Is.pop()??null);for(const e of Xn){const t=En.get(e);if(!(!t||!t.enabled||!t.module.menuCommands))for(const n of t.module.menuCommands())Is.push(Jf(n.label(),()=>void n.action()))}}const Bs="core.updateCache.v1",Xb=1440*60*1e3,Jb="https://api.github.com/repos/bropines/exhentai-auth-userscript/releases/latest",Oa="https://github.com/bropines/exhentai-auth-userscript/releases/latest/download/exdeck.user.js";function bu(e){return e.trim().replace(/^v/i,"").split(".").map(t=>Number.parseInt(t,10)||0)}function Zb(e,t){const n=bu(e),r=bu(t),o=Math.max(n.length,r.length);for(let a=0;a<o;a+=1){const i=n[a]??0,s=r[a]??0;if(i!==s)return i>s}return!1}function qs(e,t){return{currentVersion:t,latestVersion:e.latestVersion,hasUpdate:Zb(e.latestVersion,t),downloadUrl:e.downloadUrl||Oa,releaseUrl:e.releaseUrl||Oa}}function Qb(e="2.2.0"){const t=Rt(Bs,null);return!t||typeof t.checkedAt!="number"?null:qs(t,e)}async function Hs(e=!1,t="2.2.0"){const n=Rt(Bs,null);if(!e&&n&&typeof n.checkedAt=="number"&&Date.now()-n.checkedAt<Xb)return qs(n,t);try{const r=await en({method:"GET",url:Jb,headers:{Accept:"application/vnd.github+json"},withCredentials:!1,timeout:1e4});if(r.status!==200)return null;const o=JSON.parse(r.responseText),a=(o.tag_name??"").replace(/^v/i,"").trim();if(!a)return null;const i=o.assets?.find(l=>l.name==="exdeck.user.js")??o.assets?.find(l=>l.name==="exhentai-auth.user.js"),s={checkedAt:Date.now(),latestVersion:a,downloadUrl:i?.browser_download_url||Oa,releaseUrl:o.html_url||Oa};return Et(Bs,s),qs(s,t)}catch{return null}}const e_=`
.__P__-ui-dialog.__P__-hub-dialog {
  --hub-panel: color-mix(in srgb, var(--__P__-foreground) 5%, var(--__P__-background));
  --hub-edge: color-mix(in srgb, var(--__P__-foreground) 18%, var(--__P__-border));
  width: calc(100% - 24px);
  max-width: 1120px;
  height: min(800px, 92dvh);
  max-height: calc(100dvh - 20px);
  padding: 0;
  gap: 0;
  overflow: hidden;
  border-radius: calc(var(--__P__-radius) + 6px);
  border-color: var(--hub-edge);
}

.__P__-hub-dialog > .__P__-ui-dialog__header {
  flex-direction: row;
  align-items: center;
  flex-wrap: wrap;
  gap: 10px;
  padding: 14px 66px 14px 22px;
  background: var(--hub-panel);
  border-bottom: 1px solid var(--__P__-border);
}
.__P__-hub-dialog > .__P__-ui-dialog__close {
  top: 14px;
  right: 16px;
  width: 34px;
  height: 34px;
  align-items: center;
  justify-content: center;
  opacity: 1;
  border-radius: var(--__P__-radius);
  background: var(--__P__-secondary);
  border: 1px solid var(--hub-edge);
}
.__P__-hub-dialog > .__P__-ui-dialog__close:hover {
  border-color: var(--__P__-ring);
}
.__P__-hub-dialog > .__P__-ui-dialog__body {
  padding: 0;
  margin: 0;
  overflow: hidden;
}
.__P__-hub-body, .__P__-hub-sidetabs {
  height: 100%;
  min-height: 0;
  outline: none;
}

.__P__-hub-search {
  position: relative;
  display: flex;
  align-items: center;
  margin-left: auto;
  gap: 4px;
  min-width: 0;
  width: min(400px, 55%);
}
.__P__-hub-search > svg {
  position: absolute;
  left: 10px;
  width: 16px;
  height: 16px;
  pointer-events: none;
  color: var(--__P__-muted-foreground);
}
.__P__-hub-search input[type=search] {
  flex: 1 1 auto;
  width: 100%;
  padding-left: 32px;
  border-color: var(--hub-edge);
  min-width: 0;
  height: 34px;
}

.__P__-hub-search output {
  font-size: 12px;
  font-variant-numeric: tabular-nums;
  color: var(--__P__-muted-foreground);
  white-space: nowrap;
}

.__P__-hub-search .__P__-ui-btn {
  padding: 0;
  width: 28px;
  height: 28px;
  flex-shrink: 0;
}
.__P__-hub-search output:empty ~ button { display:none; }

.__P__-hub-match {
  outline: 2px solid var(--__P__-ring);
  outline-offset: 2px;
  border-radius: 4px;
}

.__P__-hub-sidetabs .__P__-ui-sidetabs__nav {
  background:var(--hub-panel);
}
.__P__-hub-sidetabs .__P__-ui-nav__item {
  min-height:38px;
  font-size:13px;
}
.__P__-hub-sidetabs .__P__-ui-nav__item[aria-current=page] { font-weight:650; }
.__P__-hub-sidetabs .__P__-ui-sidetabs__panels {
  container-type:inline-size;
  overscroll-behavior:contain;
  scrollbar-gutter:stable;
}
.__P__-hub-sidetabs .__P__-ui-card {
  background:var(--hub-panel);
  border-radius:calc(var(--__P__-radius) + 2px);
  box-shadow:none;
}
.__P__-hub-sidetabs .__P__-ui-card__header {
  padding:14px 16px;
  border-bottom:1px solid var(--__P__-border);
}
.__P__-hub-sidetabs .__P__-ui-card__title { font-size:15px; }
.__P__-hub-sidetabs .__P__-ui-card__content { padding:12px 16px 16px; }
.__P__-hub-sidetabs .__P__-ui-set__label { font-weight:600; }
.__P__-hub-sidetabs .__P__-ui-seg {
  height:auto;
  flex-wrap:wrap;
}
.__P__-hub-sidetabs .__P__-ui-seg__item {
  font-size:13px;
  min-height:28px;
  padding:4px 10px;
  white-space:normal;
  max-width:100%;
}
.__P__-hub-sidetabs .__P__-ui-card__content > .__P__-hub-stack:has(> .__P__-ui-set) {
  gap:6px;
}
.__P__-hub-sidetabs .__P__-ui-set__control > * {
  max-width:100%;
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

@container (max-width: 675px) {
  .__P__-hub-two-col {
    grid-template-columns: minmax(0,1fr);
  }
}

.__P__-hub-select {
  height: 30px;
  min-width: 128px;
  padding: 0 26px 0 10px;
  border-radius: calc(var(--__P__-radius) - 1px);
  border: 1px solid var(--hub-edge);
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
  font-size: 13px;
  font-weight: 600;
  color: var(--__P__-foreground);
}

.__P__-hub-mod-desc {
  font-size: 12px;
  line-height: 1.45;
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
  max-width: 100%;
  overflow-wrap: anywhere;
  gap: 5px;
  padding: 4px 5px 4px 10px;
  border-radius: 9999px;
  --bm-tint: var(--__P__-muted-foreground);
  border: 1px solid color-mix(in srgb, var(--bm-tint) 42%, transparent);
  background: color-mix(in srgb, var(--bm-tint) 14%, transparent);
  color: color-mix(in srgb, var(--bm-tint) 65%, var(--__P__-foreground));
  color: light-dark(
    color-mix(in srgb, var(--bm-tint) 29%, var(--__P__-foreground)),
    color-mix(in srgb, var(--bm-tint) 65%, var(--__P__-foreground))
  );
  font-size: 12px;
  font-weight: 500;
}

.__P__-hub-bm-del {
  flex:none;
  width:20px;
  height:20px;
  border-radius:50%;
  border: none;
  background: transparent;
  color: inherit;
  cursor: pointer;
  padding: 0 2px;
  font-size: 16px;
  line-height: 1;
}

.__P__-hub-bm-del:is(:hover, :focus-visible) {
  background: color-mix(in srgb, var(--bm-tint) 25%, transparent);
  color: var(--__P__-foreground);
}

@container (max-width: 590px) {
  .__P__-hub-sidetabs .__P__-ui-set:has(.__P__-ui-seg,select,textarea,input[type=text]) {
    grid-template-columns:minmax(0,1fr);
    gap:8px;
  }
  .__P__-hub-sidetabs .__P__-ui-set__control:has(.__P__-ui-seg,select,textarea,input[type=text]) {
    justify-content:flex-start;
    flex-wrap:wrap;
  }
  .__P__-hub-grid, .__P__-hub-swatches { grid-template-columns:repeat(2,minmax(0,1fr)); }
  .__P__-hub-mod-row { flex-wrap:wrap; }
  .__P__-hub-mod-info { flex:1 1 180px; }
  .__P__-hub-mod-right { flex-shrink:1; }
  .__P__-hub-mod-row > .__P__-hub-mod-right { margin-left:auto; }
  .__P__-hub-sidetabs .__P__-ui-btn { white-space:normal; height:auto; min-height:30px; }
}
@media (max-width: 640px) {
  .__P__-ui-dialog.__P__-hub-dialog {
    width:calc(100% - 12px);
    height:calc(100dvh - 12px);
    max-height:calc(100dvh - 12px);
  }
  .__P__-hub-dialog > .__P__-ui-dialog__header { padding:12px; }
  .__P__-hub-dialog > .__P__-ui-dialog__close { top:8px; right:12px; }
  .__P__-hub-dialog .__P__-ui-dialog__title { line-height:26px; padding-right:40px; }
  .__P__-hub-search { width:100%; }
}
@container __P__-sidetabs (max-width:600px) {
  .__P__-hub-sidetabs .__P__-ui-sidetabs__nav { max-height:min(420px,calc(100dvh - 178px)); }
  .__P__-hub-sidetabs .__P__-ui-sidetabs__body { grid-template-rows:auto minmax(0,1fr); }
  .__P__-hub-sidetabs .__P__-ui-sidetabs__title { display:none; }
}
`,Ba=new Map;function Fs(e,t){return Ba.set(e,t),()=>{Ba.get(e)===t&&Ba.delete(e)}}function Us(e){for(const[t,n]of Ba)if(t!==e)try{n()}catch{}}function _u(e,t,n){const r=Math.max(e,t,n),o=r-Math.min(e,t,n);return{h:((o?r===e?(t-n)/o:r===t?2+(n-e)/o:4+(e-t)/o:0)*60+360)%360,s:r?o/r:0,v:r/255}}function vu(e,t,n){return[5,3,1].map(r=>{const o=(r+e/60)%6;return Math.round(255*n*(1-t*Math.max(0,Math.min(o,4-o,1))))})}const t_=`
.ehx-color-grid {
  display:grid; grid-template-columns:repeat(auto-fit,minmax(min(100%,132px),1fr)); gap:8px;
}
.ehx-color-item, .ehx-color-add { display:flex; align-items:center; min-width:0; gap:4px; }
.ehx-color-item > .ehx-ui-btn { padding:0 6px; font-size:18px; }
.ehx-color-add { gap:8px; flex-wrap:wrap; }
.ehx-color-add input { flex:1 1 150px; min-width:0; }
.ehx-color-error { color:var(--ehx-destructive); }
.ehx-color-error:empty { display:none; }
.ehx-color-trigger strong { display:block; white-space:nowrap; overflow:hidden; text-overflow:ellipsis; }
.ehx-color-trigger {
  flex:1; min-width:0;
  display:grid; grid-template-columns:26px minmax(0,1fr); align-items:center;
  column-gap:9px; row-gap:2px; padding:8px 10px; text-align:left; cursor:pointer;
  background:var(--ehx-background); color:var(--ehx-foreground);
  font:inherit; font-size:13px; border:1px solid var(--ehx-border); border-radius:var(--ehx-radius);
}
.ehx-color-trigger:is(:hover,[aria-expanded="true"]) { border-color:var(--ehx-ring); background:var(--ehx-accent); }
.ehx-color-trigger small { font:11px ui-monospace,monospace; color:var(--ehx-muted-foreground); }
.ehx-color-chip {
  grid-row:span 2; border-radius:6px; border:1px solid color-mix(in srgb,var(--ehx-foreground) 25%,transparent);
  width:26px; height:26px;
}
.ehx-color-panel { display:grid; gap:12px; overflow-wrap:anywhere; }
.ehx-color-wheel {
  position:relative; justify-self:center; width:clamp(115px,23dvh,172px); aspect-ratio:1;
  border-radius:50%; cursor:crosshair; touch-action:none; user-select:none;
  background:radial-gradient(circle closest-side,white,transparent),
    conic-gradient(red,yellow,lime,cyan,blue,magenta,red);
}
.ehx-color-wheel::before {
  content:""; position:absolute; inset:0; border-radius:inherit;
  background:black; opacity:var(--shade,0); pointer-events:none;
}
.ehx-color-wheel::after {
  content:""; position:absolute; top:var(--y); left:var(--x); transform:translate(-50%,-50%);
  width:12px; height:12px; border-radius:50%; border:2px solid white;
  box-shadow:0 0 0 1px #0009,0 1px 5px #0008; pointer-events:none;
}
.ehx-color-panel .ehx-color-brightness { font-size:12px; color:var(--ehx-muted-foreground); }
.ehx-color-brightness .ehx-ui-slider { flex:1; }
.ehx-color-row { display:flex; align-items:center; gap:10px; }
.ehx-color-row .ehx-color-chip { flex:none; width:42px; height:32px; }
.ehx-color-row input { min-width:0; }
.ehx-color-row .ehx-ui-slider { min-width:0; }
.ehx-color-row .ehx-ui-slider__input::-webkit-slider-runnable-track { background:var(--channel); }
.ehx-color-row .ehx-ui-slider__input::-moz-range-track { background:var(--channel); }
.ehx-color-presets { display:grid; grid-template-columns:repeat(8,1fr); gap:6px; }
.ehx-color-presets button { width:100%; height:24px; padding:0; cursor:pointer; grid-row:auto; }
.ehx-color-presets button:is(:hover,[aria-pressed="true"]) { box-shadow:0 0 0 1px var(--ehx-popover),0 0 0 2px var(--ehx-foreground); }
.ehx-color-trigger:focus-visible, .ehx-color-panel :is(button,input):focus-visible {
  outline:2px solid var(--ehx-ring); outline-offset:3px;
}
.ehx-color-actions { display:flex; flex-wrap:wrap; justify-content:space-between; gap:6px; }
`,yu=["#f472b6","#f87171","#fb923c","#fbbf24","#a3e635","#34d399","#2dd4bf","#22d3ee","#60a5fa","#818cf8","#a78bfa","#e879f9","#ffffff","#a1a1aa","#52525b","#000000"];function Po(e){return"#"+e.map(t=>t.toString(16).padStart(2,"0")).join("")}function n_(e,t,n,r){St("ehx-color-picker",t_);const o=w("span",{className:"ehx-color-chip"}),a=w("small"),i=w("button",{type:"button",title:e,className:"ehx-color-trigger"},[o,w("strong",{},[e]),a]);function s(u){t=u,o.style.backgroundColor=u,a.textContent=u.toUpperCase()}s(t);let l;const c=px({trigger:i,ariaLabel:e,onOpenChange:u=>{u&&l?.render(t)},content:()=>(l=r_(e,n,u=>{u!==t&&(r(u),s(u)),c.close()}),l.panel)});return{trigger:i,setValue:s}}function r_(e,t,n){const r=tt()==="ru",o=w("span",{className:"ehx-color-chip"}),a=mt({ariaLabel:e+" HEX",placeholder:"#RRGGBB",autocomplete:"off"});a.spellcheck=!1;const i=[0,0,0];let s=_u(0,0,0);const l=w("div",{className:"ehx-color-wheel"});l.title=r?"Оттенок и насыщенность":"Hue and saturation";const c=r?"Яркость":"Brightness",u=bs({max:100,showValue:!0,ariaLabel:c,onInput:b=>{s.v=b/100,d()}});function d(){v(Po(vu(s.h,s.s,s.v)),!1,!0)}function p(b){const g=l.getBoundingClientRect(),k=2*(b.clientX-g.left)/g.width-1,S=2*(b.clientY-g.top)/g.height-1;s.h=(Math.atan2(k,-S)*180/Math.PI+360)%360,s.s=Math.min(1,Math.hypot(k,S)),s.v||(s.v=1),d()}l.onpointerdown=b=>{b.button!==0||!b.isPrimary||(l.setPointerCapture(b.pointerId),p(b))},l.onpointermove=b=>{l.hasPointerCapture(b.pointerId)&&p(b)};const m=["R","G","B"].map((b,g)=>bs({max:255,showValue:!0,ariaLabel:e+" "+b,onInput:k=>{i[g]=k,v(Po(i))}})),_=yu.map(b=>w("button",{type:"button",className:"ehx-color-chip",title:b,ariaLabel:b,style:{backgroundColor:b},onClick:()=>v(b)})),x=ie({label:h("common.save"),size:"sm",onClick:()=>n(Po(i))}),f=ie({label:r?"По умолчанию":"Default",variant:"outline",size:"sm",onClick:()=>v(t)});function v(b,g=!1,k=!1){const S=/^#?[0-9a-f]{6}$/i.test(b);if(x.disabled=!S,a.setAttribute("aria-invalid",String(!S)),!S)return;const A=b.replace(/^#/,"").toLowerCase();g||(a.value="#"+A.toUpperCase()),o.style.backgroundColor="#"+A,i.forEach((E,C)=>{i[C]=parseInt(A.slice(C*2,C*2+2),16)}),k||(s=_u(i[0],i[1],i[2]));const L=s.h*Math.PI/180;l.style.setProperty("--x",50+50*s.s*Math.sin(L)+"%"),l.style.setProperty("--y",50-50*s.s*Math.cos(L)+"%"),l.style.setProperty("--shade",String(1-s.v)),_s(u,Math.round(s.v*100)),u.style.setProperty("--channel","linear-gradient(to right,#000,"+Po(vu(s.h,s.s,1))+")"),m.forEach((E,C)=>{_s(E,i[C]);const T=R=>Po(i.map((q,te)=>C===te?R:q));E.style.setProperty("--channel","linear-gradient(to right,"+T(0)+","+T(255)+")")}),_.forEach((E,C)=>E.setAttribute("aria-pressed",String(yu[C]==="#"+A)))}return a.addEventListener("input",()=>v(a.value.trim(),!0)),a.addEventListener("keydown",b=>{b.key==="Enter"&&!b.isComposing&&(b.preventDefault(),x.click())}),{panel:w("div",{className:"ehx-color-panel"},[w("strong",{},[e]),w("div",{className:"ehx-color-row"},[o,a]),l,w("div",{className:"ehx-color-row ehx-color-brightness"},[c,u]),w("div",{className:"ehx-color-presets"},_),...m.map((b,g)=>w("div",{className:"ehx-color-row"},["RGB"[g],b])),w("div",{className:"ehx-color-actions"},[f,x])]),render:v}}const qa=e=>e.trim().toLowerCase().replace(/ё/g,"е");function o_(e){const t=qa(e).split(/\s+/).filter(Boolean),n=o=>t.every(a=>o.includes(a)),r=new Set;for(const o of Object.keys(Ns)){const a=qa(Ns[o]),i=qa(cu[o]);n(a+" "+i)&&(r.add(a),r.add(i))}return o=>{const a=qa(o);return!!t.length&&(n(a)||r.has(a))}}const a_={safe:{pageIntervalMs:2e3,apiIntervalMs:600,jitterMaxMs:500,maxPerMinute:18,maxConcurrent:1},balanced:{pageIntervalMs:1200,apiIntervalMs:450,jitterMaxMs:350,maxPerMinute:28,maxConcurrent:1},fast:{pageIntervalMs:750,apiIntervalMs:300,jitterMaxMs:200,maxPerMinute:40,maxConcurrent:1}},wu="core.queue.profile",ku="core.queue.lastReqTs",Pu="core.queue.reqWindow",js="core.queue.cooldownUntil",Ws="core.queue.strikeState",Su=6e4,i_=15*6e4,s_=6e4,l_=3e5,c_=15e3;class sn extends Error{retryAfterMs;constructor(t,n){const r=Math.max(1,Math.ceil(t/1e3));super(n??`Rate limited by server (retry after ${r}s)`),this.name="RateLimitError",this.retryAfterMs=Math.max(0,t)}}const d_=/Your IP address has been temporarily banned|This IP address has been temporarily banned|excessive pageloads|excessive request rate|opening pages too fast|temporarily banned|509\.gif|Image Viewing Limit|slow down/i,ur=[],Ks=new Set;let Vs=0,u_=0,Cu=0,So=null,Eu=0;function Au(e){return e==="safe"||e==="balanced"||e==="fast"}function Ha(){const e=Rt(wu,"balanced");return Au(e)?e:"balanced"}function p_(e){Au(e)&&(Et(wu,e),Gs(),Eo())}function Lu(){return a_[Ha()]}function h_(e){return e.length<6e3&&d_.test(e)}function m_(e,t){return e===429||e===503||e===509||h_(t)}function Tu(e){const t=Rt(Pu,[]);if(!Array.isArray(t))return[];const n=e-Su;return t.filter(r=>typeof r=="number"&&Number.isFinite(r)&&r>n).sort((r,o)=>r-o)}function f_(e){Cu=e,Et(ku,e);const t=Tu(e);t.push(e),Et(Pu,t)}function g_(){const e=Rt(js,0);return typeof e=="number"&&Number.isFinite(e)?e:0}function Co(){const e=g_()-Date.now();return e>0?e:0}function bt(){return Co()>0}function Gs(){for(const e of Ks)try{e()}catch{}}function Ys(e){return Ks.add(e),()=>{Ks.delete(e)}}function Mu(){So!==null&&(clearTimeout(So),So=null)}function $u(e){for(Mu();ur.length>0;)ur.shift()?.reject(e)}function x_(e){const t=Date.now();if(t-Eu<c_)return;Eu=t;const n=Math.max(1,Math.ceil(e/1e3));Uc("queue",`Rate limit detected — pausing requests for ${n}s`);try{we({title:`${h("antiban.toast")} (${n}s)`,variant:"destructive",duration:6e3})}catch{}}function Nu(e){const t=Date.now();let n;{const o=Rt(Ws,{}),a=typeof o?.count=="number"&&Number.isFinite(o.count)?o.count:0,i=typeof o?.lastAt=="number"&&Number.isFinite(o.lastAt)?o.lastAt:0,s=t-i>i_?1:a+1;Et(Ws,{count:s,lastAt:t}),n=Math.min(l_,s_*2**(s-1))}Et(js,t+n);const r=new sn(n);return $u(r),Gs(),x_(n),n}function b_(){Et(js,0),Et(Ws,{count:0,lastAt:0}),Gs(),Eo()}function zu(e){Mu(),So=setTimeout(()=>{So=null,Eo()},Math.max(10,e))}function Eo(){if(ur.length===0)return;const e=Co();if(e>0){$u(new sn(e));return}const t=Lu();if(Vs>=t.maxConcurrent)return;const n=Date.now(),r=Tu(n);if(r.length>=t.maxPerMinute&&r[0]!==void 0){const c=r[0]+Su-n+150;if(c>0){zu(c);return}}ur.sort((c,u)=>u.priority-c.priority||c.seq-u.seq);const o=ur[0];if(!o)return;const a=Rt(ku,0),i=Math.max(Cu,typeof a=="number"&&Number.isFinite(a)?a:0),s=o.opts.kind==="api"?t.apiIntervalMs:t.pageIntervalMs,l=Math.max(0,s+o.jitterMs-(n-i));if(l>0){zu(l);return}ur.shift(),Vs+=1,f_(n),en({method:o.opts.method??"GET",url:o.opts.url,headers:o.opts.headers,data:o.opts.data,withCredentials:o.opts.withCredentials??!0,...o.opts.redirect?{redirect:o.opts.redirect}:{},...o.opts.responseType?{responseType:o.opts.responseType}:{},timeout:o.opts.timeout??15e3}).then(async c=>{const u=o.opts.responseType==="blob",d=u&&c.response instanceof Blob?c.response:void 0,p=u?d&&d.size<=24e3?await d.text().catch(()=>""):"":c.responseText||"",m=c.finalUrl||o.opts.url;if(m_(c.status,p)||u&&/\/509\.gif(?:[?#]|$)/i.test(m)){const _=Nu(),x=Math.max(1,Math.ceil(_/1e3)),f=c.status>=400?`Rate limited by server (HTTP ${c.status}, retry after ${x}s)`:void 0;o.reject(new sn(_,f));return}o.resolve({status:c.status,text:p,finalUrl:m,...d?{blob:d}:{}})}).catch(c=>{o.reject(c instanceof Error?c:new Error("Request failed"))}).finally(()=>{Vs-=1,Eo()})}function pt(e){const t=Co();if(t>0)return Promise.reject(new sn(t));const n=Lu(),r=n.jitterMaxMs>0?Math.floor(Math.random()*n.jitterMaxMs):0;return new Promise((o,a)=>{ur.push({opts:e,priority:e.priority??5,seq:++u_,jitterMs:r,resolve:o,reject:a}),Eo()})}function _n(e){return new DOMParser().parseFromString(e,"text/html")}const Xs=20,__=300*1e3,v_=900*1e3,Js="ehx-nav-progress",y_=new Set(["galleryList","favorites","galleryDetail","torrents","toplist","ehPage","uconfig","mytags"]);class w_{constructor(t=Xs){this.maxEntries=t}map=new Map;get(t,n=Date.now()){const r=this.map.get(t);if(!r)return null;const o=r.page==="galleryDetail"?v_:__;return n-r.cachedAt>o?(this.map.delete(t),null):(this.map.delete(t),this.map.set(t,r),r)}put(t){for(this.map.delete(t.url),this.map.set(t.url,t);this.map.size>this.maxEntries;){const n=this.map.keys().next().value;if(n===void 0)break;this.map.delete(n)}}updateScroll(t,n){const r=this.map.get(t);r&&(r.scrollY=n)}delete(t){return this.map.delete(t)}clear(){this.map.clear()}get size(){return this.map.size}}const Ao=new w_(Xs),Fa=new Set;let Fr=0,Ua=null;const Ur=new Map;function k_(){return Ao.size}function P_(){Ao.clear()}function ja(e,t){try{const n=t??(typeof location<"u"?location.href:void 0),r=n?new URL(e,n):new URL(e);return r.hash="",r.toString()}catch{return null}}function jr(e,t){const n=typeof location<"u"?location:void 0;if(!n)return!1;let r;try{r=new URL(e,n.origin+n.pathname+n.search)}catch{return!1}if(r.protocol!=="https:"||r.origin!==n.origin)return!1;const o=Pt(r.hostname);if(o!=="exhentai"&&o!=="ehentai"||Wc({pathname:r.pathname})||/[?&](?:inline_set=|logout\b|act=Login\b)/i.test(r.search))return!1;const a=Pr({hostname:r.hostname,pathname:r.pathname,search:r.search});return y_.has(a)}function Lo(e){let t=document.getElementById(Js);e?(t||(t=document.createElement("div"),t.id=Js,t.setAttribute("data-ehx-persist","1"),t.style.cssText="position:fixed;top:0;left:0;height:2px;width:0;z-index:2147483640;background:var(--ehx-primary,#3b82f6);transition:width 220ms ease,opacity 180ms ease;pointer-events:none;",document.documentElement.appendChild(t)),t.style.opacity="1",t.style.width="30%",requestAnimationFrame(()=>{t&&(t.style.width="78%")})):t&&(t.style.width="100%",t.style.opacity="0",setTimeout(()=>{t&&t.style.opacity==="0"&&(t.style.width="0")},220))}function S_(e){return!!(/kokomade|sadpanda/i.test(e)&&e.length<4e3||/bounce_login\.php/i.test(e)&&!/id="nb"/i.test(e))}function C_(e,t,n){const r=[],o=[];for(const i of Array.from(t.querySelectorAll("script"))){const s=i.getAttribute("src");if(s){try{const c=new URL(s,e);c.pathname.startsWith("/z/")&&!c.username&&!c.password&&(c.origin===new URL(e).origin||c.origin==="https://ehgt.org")&&r.push(c.href)}catch{}continue}const l=i.textContent?.trim()??"";l&&(l.includes("messageID")||l.includes("__ehxUserscriptLoaded")||l.length>25e3||o.push(l))}const a=t.body.cloneNode(!0);for(const i of Array.from(a.querySelectorAll('script, #ehx-root, [data-ehx-persist="1"]')))i.remove();return{url:e,title:t.title,bodyHtml:a.innerHTML,page:n,scrollY:0,cachedAt:Date.now(),scripts:r,inlineScripts:o}}function E_(){for(const e of Array.from(document.querySelectorAll("script[src]")))e.src&&Fa.add(e.src)}async function A_(e){Fa.has(e)||(Fa.add(e),await new Promise(t=>{const n=document.createElement("script");n.src=e,n.async=!1,n.onload=()=>t(),n.onerror=()=>{Fa.delete(e),t()},(document.head??document.documentElement).appendChild(n)}))}async function L_(e){for(const n of e.scripts)await A_(n);if(e.inlineScripts.some(n=>n.includes("rangebar"))){const n=document.getElementById("rangebar");n&&(n.textContent="")}for(const n of e.inlineScripts)try{const r=document.createElement("script");r.textContent=n,document.body.appendChild(r),r.remove()}catch(r){Uc("nav",`inline script hydration skipped: ${String(r)}`)}if(e.page==="mytags"){const n=window;try{n.jscolor?.install?.()}catch{}}}function T_(e){const t=document.body;if(!t)return;const n=[];for(const a of Array.from(t.childNodes))a instanceof HTMLElement&&(a.id==="ehx-root"||a.getAttribute("data-ehx-persist")==="1")||n.push(a);for(const a of n)t.removeChild(a);const r=document.createElement("template");r.innerHTML=e;const o=document.getElementById("ehx-root");o&&o.parentNode===t?t.insertBefore(r.content,o):t.appendChild(r.content)}function M_(){typeof document>"u"||!document.body||E_()}async function To(e,t={}){const n=ja(e);if(!n||!jr(n))return location.href=e,!1;const r=t.restoreScroll?Ua:ja(location.href);r&&(Ao.updateScroll(r,window.scrollY),Ur.delete(r),Ur.set(r,window.scrollY),Ur.size>Xs&&Ur.delete(Ur.keys().next().value));const o=++Fr;let a=t.forceRefresh?null:Ao.get(n);if(!a){Lo(!0);try{const u=await pt({method:"GET",url:n,priority:15,kind:"page",timeout:2e4});if(o!==Fr)return!1;if(u.status<200||u.status>=300||S_(u.text)||new URL(u.finalUrl||n).origin!==location.origin)return Lo(!1),location.href=e,!1;const d=_n(u.text),p=new URL(n),m=Pr({hostname:p.hostname,pathname:p.pathname,search:p.search});a=C_(n,d,m),Ao.put(a)}catch(u){return o!==Fr?!1:(Lo(!1),u instanceof sn?(we({title:h("antiban.toast"),variant:"destructive"}),!1):(location.href=e,!1))}Lo(!1)}if(o!==Fr)return!1;gu(),t.pushState!==!1&&history.pushState({ehxSpa:!0,url:n},a.title,e),document.title=a.title,Ua=n;const i=document.documentElement,s=String(o),l=()=>{i.dataset.ehxSwap===s&&delete i.dataset.ehxSwap};i.matches('[data-ehx-ui~="shadcn"]')&&(i.dataset.ehxSwap=s);const c=setTimeout(l,4e3);try{if(T_(a.bodyHtml),await L_(a),o!==Fr)return!1;Yb(a.page),window.dispatchEvent(new CustomEvent("ehx:soft-nav",{detail:{url:n,page:a.page}})),window.scrollTo({top:t.restoreScroll?Ur.get(n)??a.scrollY:0,behavior:"instant"})}finally{clearTimeout(c),l()}return!0}function $_(){M_(),Ua=ja(location.href);const e=r=>{if(r.defaultPrevented||r.button!==0||r.ctrlKey||r.metaKey||r.shiftKey||r.altKey)return;const a=r.target?.closest("table.ptt td, table.ptb td");if(!a||a.classList.contains("ptds")||a.classList.contains("ptdd"))return;const i=a.querySelector("a[href]");i&&jr(i.href)&&(r.preventDefault(),r.stopImmediatePropagation(),To(i.href,{pushState:!0}))},t=r=>{if(r.defaultPrevented||r.button!==0||r.ctrlKey||r.metaKey||r.shiftKey||r.altKey)return;const a=r.target?.closest("a[href]");if(!a||a.hasAttribute("download")||a.target&&a.target!=="_self")return;const i=a.getAttribute("onclick")?.trim()??"";if(i&&!/^return\s+false;?$/i.test(i))return;const s=a.getAttribute("href")??"";if(!(!s||s.startsWith("#")||/^javascript:/i.test(s))&&jr(a.href)){try{const l=new URL(a.href);if(l.hash&&l.origin===location.origin&&l.pathname===location.pathname&&l.search===location.search)return}catch{return}r.preventDefault(),To(a.href,{pushState:!0})}},n=()=>{if(Ua===ja(location.href)){++Fr,Lo(!1);return}jr(location.href)?To(location.href,{pushState:!1,restoreScroll:!0}):location.reload()};return document.addEventListener("click",e,!0),document.addEventListener("click",t),window.addEventListener("popstate",n),()=>{document.removeEventListener("click",e,!0),document.removeEventListener("click",t),window.removeEventListener("popstate",n),document.getElementById(Js)?.remove()}}const N_=`
:root[data-ehx-swap] body > :not(#ehx-root):not([data-ehx-persist]) {
  opacity: 0 !important; pointer-events: none !important; transition: none !important;
}
body :is(.ido,#m,.stuffbox:not(.jumppop)) {
  background-color: var(--ehx-layer-1) !important;
}
body :is(.ehx-uconfig-group,.ehx-portal > header,#profile_outer) {
  background: var(--ehx-layer-2) !important;
}
body .ehx-uconfig-group > h2 {
  text-align: left !important; margin: 0 0 8px !important;
  padding: 2px 0 2px 10px !important; border: 0 !important;
  border-left: 3px solid var(--ehx-primary) !important;
}
body .ehx-uconfig-group {
  border-color: color-mix(in srgb,var(--ehx-primary) 12%,var(--ehx-border)) !important;
}
body #profile_outer :is(input[type=button],input[type=submit],button:not(.ehx-select-trigger)) {
  background-color:var(--ehx-layer-3);
  border-color:var(--ehx-control-border);
}
body #profile_outer :is(input,button):enabled:hover {border-color:var(--ehx-ring);}
body :is(#nb,#apply,.ehx-portal-sections) {
  background-color: var(--ehx-layer-1) !important;
}
body :is(.ehx-uconfig-group,#b.stuffbox,#t.stuffbox) th {
  background-color:var(--ehx-layer-3) !important;
}
`,z_=`
:is(body,dialog.ehx-portal) > #eventpane {
  box-sizing:border-box; flex:none;
  width:min(820px,calc(100% - 24px)) !important;
  height:auto !important;
  margin:14px auto !important;
  padding:15px 18px !important;
  border:1px solid var(--ehx-control-border) !important;
  border-radius:calc(var(--ehx-radius) + 4px);
  color:var(--ehx-foreground) !important;
  background:var(--ehx-layer-2) !important;
  font-size:14px !important;
  line-height:1.45;
  overflow-wrap:anywhere;
}
:is(body,dialog.ehx-portal) > #eventpane > div { margin:0 !important; }
:is(body,dialog.ehx-portal) > #eventpane > div + div { margin-top:6px !important; }
:is(body,dialog.ehx-portal) > #eventpane > div:first-child { font-size:15px !important; }
:is(body,dialog.ehx-portal) > #eventpane:has(a[href*="hentaiverse.org" i]) {
  display:grid;
  grid-template-columns:42px minmax(0,1fr) auto;
  align-items:center;
  gap:10px 14px;
  text-align:left !important;
  background:linear-gradient(105deg,color-mix(in srgb,var(--ehx-status-warn) 11%,var(--ehx-layer-1)),var(--ehx-layer-1) 65%) !important;
  border-color:color-mix(in srgb,var(--ehx-status-warn) 36%,var(--ehx-border)) !important;
}
:is(body,dialog.ehx-portal) > #eventpane:has(a[href*="hentaiverse.org" i])::before {
  content:"";
  width:36px; height:36px;
  background:var(--ehx-status-warn);
  mask:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' stroke='black' stroke-width='1.7' fill='none' stroke-linejoin='round' stroke-linecap='round'%3E%3Cpath d='M3 3l4 1 11 12-2 2L4 7zM14 20l6-6m-3 3 4 4M14.5 8.5 18 4l3-1-1 4-3 3M10 14l-4 4m-2-4 6 6m-3-3-4 4'/%3E%3C/svg%3E") center/contain no-repeat;
}
:is(body,dialog.ehx-portal) > #eventpane > div:has(a[href*="hentaiverse.org" i]) { margin:0 !important; }
:is(body,dialog.ehx-portal) > #eventpane:has(a[href*="hentaiverse.org" i]) > div:first-child { text-align:left; }
:is(body,dialog.ehx-portal) > #eventpane a[href*="hentaiverse.org" i] {
  display:block; padding:9px 13px; border-radius:var(--ehx-radius);
  color:var(--ehx-background); background:var(--ehx-status-warn);
  text-align:center; font-size:13px; font-weight:650;
}
:is(body,dialog.ehx-portal) > #eventpane a[href*="hentaiverse.org" i]:is(:hover,:focus-visible) {
  background:var(--ehx-primary); color:var(--ehx-primary-foreground); text-decoration:none;
}
@media (max-width:680px) {
  :is(body,dialog.ehx-portal) > #eventpane:has(a[href*="hentaiverse.org" i]) {
    grid-template-columns:36px minmax(0,1fr);
    padding:12px !important;
  }
  :is(body,dialog.ehx-portal) > #eventpane > div:has(a[href*="hentaiverse.org" i]) { grid-column:1/-1; }
}
`,I_=`
/* Coin links use the same selected, hover and focus states as the other tabs. */
#coinselector {
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  height: auto !important;
  margin-block: 14px !important;
}
#coinselector a, #coinselector a > div, #coinselector a > div > span {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 7px;
  width: auto !important;
  min-width: 0 !important;
  max-width: 100%;
  float: none !important;
}
#coinselector img { width: 18px !important; height: 18px !important; object-fit: contain; margin: 0 !important; }
.stuffbox[data-ehx-donations] {
  max-width: 1220px;
  text-align: left;
  overflow-wrap: anywhere;
  container-type: inline-size;
}
.stuffbox[data-ehx-donations] > hr { display: none; }
[data-ehx-donations] :is(#douter, #aouter, #cwallet, #fpm, #txouter, #currate, #rateinfo, .dinfo, #sdon, #saas) {
  width: auto !important;
  min-width: 0 !important;
  max-width: 100%;
  height: auto !important;
  float: none !important;
  box-sizing: border-box;
  line-height: 1.55;
}
[data-ehx-donations] #douter > h1 {
  text-align: center !important;
  font-size: 20px;
  border: none !important;
  margin: 0 0 10px !important;
}
[data-ehx-donations] .dinfo, [data-ehx-donations] #rateinfo {
  margin: 12px auto !important;
  padding: 10px 14px !important;
  border: 1px solid var(--ehx-border) !important;
  border-radius: var(--ehx-radius);
  color: var(--ehx-muted-foreground) !important;
  background: var(--ehx-layer-1) !important;
  font-size: 12px;
  text-align: left;
}
[data-ehx-donations] .dwarning {
  color: var(--ehx-status-warn) !important;
  font-weight: 600;
}
[data-ehx-donations] :is(#wouter,#bal,#adon) {
  display: grid !important;
  gap: 12px;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  width: 100% !important;
  max-width: 100%;
  height: auto !important;
  margin: 12px auto !important;
  padding: 0 !important;
  box-sizing: border-box;
  background: transparent !important;
  border: 0 !important;
}
[data-ehx-donations] :is(#wouter,#adon,#bal) > div {
  float: none !important;
  margin: 0 !important;
  min-width: 0 !important;
  width: auto !important;
  height: auto !important;
  box-sizing: border-box;
  overflow-wrap: anywhere;
}
[data-ehx-donations] #wouter > div:has(#fpm, #txouter) {
  display: grid;
  gap: 12px;
  padding: 0 !important;
  background: transparent !important;
  border: none !important;
}
[data-ehx-donations] :is(#aouter, #fpm, #txouter),
[data-ehx-donations] :is(#bal, #adon) > div {
  margin: 0 !important;
  padding: 14px 16px !important;
  background: var(--ehx-layer-2) !important;
  border: 1px solid var(--ehx-border) !important;
  border-radius: var(--ehx-radius);
  color: var(--ehx-foreground);
}
[data-ehx-donations] :is(#fpm, #txouter, #aouter) > p {
  margin: 6px 0 !important;
  text-align: left;
}
[data-ehx-donations] :is(#fpm, #txouter, #aouter) > p:first-child {
  margin-top: 0 !important;
  color: var(--ehx-foreground) !important;
  font-size: 14px;
  font-weight: 650;
}
[data-ehx-donations] #aouter {
  display: flex;
  flex-direction: column;
  text-align: center;
}
[data-ehx-donations] #cwallet {
  flex: 1;
  display: grid;
  align-content: center;
  justify-items: center;
  margin: 8px 0 0 !important;
  padding: 14px !important;
  background: var(--ehx-layer-1) !important;
  border: 1px dashed var(--ehx-border) !important;
  border-radius: var(--ehx-radius);
  font-variant-numeric: tabular-nums;
  overflow-wrap: anywhere;
}
[data-ehx-donations] #cwallet :is(canvas,img) { max-width: 100%; height: auto; }
[data-ehx-donations] #txouter > div {
  max-width: 100%;
  overflow-x: auto;
  background: var(--ehx-layer-1);
  border-radius: var(--ehx-radius);
  padding: 6px 10px;
  box-sizing: border-box;
}
[data-ehx-donations] :is(#fpm,#txouter) p:empty { display: none; }
[data-ehx-donations] #bal { grid-template-columns: repeat(3, minmax(0, 1fr)); }
[data-ehx-donations] #bal > div {
  text-align: left !important;
  color: var(--ehx-muted-foreground);
  font-size: 12px;
}
[data-ehx-donations] #bal > div:first-child {
  background: var(--ehx-layer-3) !important;
  border-color: color-mix(in srgb, var(--ehx-primary) 40%, var(--ehx-border)) !important;
}
[data-ehx-donations] #bal strong {
  display: block;
  color: var(--ehx-foreground);
  font-size: clamp(16px, 1.6vw, 21px);
  font-weight: 650;
  font-variant-numeric: tabular-nums;
  margin-top: 3px;
}
[data-ehx-donations] #currate {
  text-align: center;
  font-variant-numeric: tabular-nums;
  margin: 14px 0 !important;
}
[data-ehx-donations] #currate strong { color: var(--ehx-link); }
.stuffbox[data-ehx-donations] > h2.ehx-donation-section {
  font-size: 16px !important;
  margin: 22px 0 10px !important;
  padding: 0 0 0 10px !important;
  border: none !important;
  border-left: 3px solid var(--ehx-primary) !important;
}
[data-ehx-donations] #adon > div { display: flex; flex-direction: column; }
[data-ehx-donations] #adon > div > h2 { margin: 0 0 12px !important; }
[data-ehx-donations] #adon :is(form,.ehx-portal-form) {
  flex: 1;
  display: flex;
  flex-wrap: wrap;
  flex-direction: column;
  align-items: stretch;
  gap: 10px;
  padding: 0;
  margin: 0;
}
[data-ehx-donations] #adon .ehx-portal-form label { flex: none; }
[data-ehx-donations] :is(#sdon, #saas, #fpm form) {
  display: flex;
  justify-content: center;
  flex-wrap: wrap;
  gap: 6px;
  align-items: center;
  margin: 0 !important;
}
[data-ehx-donations] :is(input, select, button) {
  box-sizing: border-box;
  min-width: 0;
  max-width: 100% !important;
}
[data-ehx-donations] :is(#donation_amount, #aas_slotcount) {
  width: 110px !important;
  font-variant-numeric: tabular-nums;
}
[data-ehx-donations] :is(#donate_readout, #aas_readout) {
  background: var(--ehx-layer-1);
  border-radius: var(--ehx-radius);
  width: auto !important;
  height: auto !important;
  padding: 8px;
  margin: 0 !important;
  text-align: center;
}
[data-ehx-donations] #adon :is(input[type=submit], .ehx-portal-form > button) {
  margin: auto auto 0 !important;
  width: fit-content !important;
}
[data-ehx-donations] #tdon {
  width: 100% !important;
  max-width: 100% !important;
  margin: 0 auto !important;
  border-collapse: separate;
  border-spacing: 0;
  font-variant-numeric: tabular-nums;
  border: 1px solid var(--ehx-border) !important;
  border-radius: var(--ehx-radius);
  overflow: hidden;
}
[data-ehx-donations] #tdon :is(th,td) {
  padding: 9px 10px !important;
  color: var(--ehx-foreground) !important;
  background: var(--ehx-layer-1) !important;
  border: 0 !important;
  text-align: center;
  white-space: normal !important;
}
[data-ehx-donations] #tdon th {
  background: var(--ehx-layer-2) !important;
  color: var(--ehx-muted-foreground) !important;
  font-size: 12px;
}
[data-ehx-donations] #tdon tr + tr td { border-top: 1px solid var(--ehx-border) !important; }
[data-ehx-donations] #tdon td:first-child { font-weight: 650; }
[data-ehx-donations] #tdon td:nth-child(2) { text-align: left; }
[data-ehx-donations] #tdon td p { margin: 3px 0 !important; }
[data-ehx-donations] #tdon .ndinfo { color: var(--ehx-muted-foreground); font-size: 12px; }
[data-ehx-donations] #tdon tr:hover td { background: var(--ehx-layer-2) !important; }
#tdon #dlvl > td { background: var(--ehx-layer-3) !important; }
#tdon #dlvl > td:first-child { box-shadow: inset 3px 0 var(--ehx-primary); }
.ehx-donation-label { display: none; }
@container (max-width: 860px) {
  [data-ehx-donations] #tdon, [data-ehx-donations] #tdon tbody {
    display: block;
    box-sizing: border-box;
  }
  [data-ehx-donations] #tdon tr:has(th) { display: none; }
  [data-ehx-donations] #tdon tr:has(td) {
    display: grid;
    grid-template-columns: repeat(2, minmax(0, 1fr));
    background: var(--ehx-layer-1);
  }
  [data-ehx-donations] #tdon tr td {
    display: block;
    width: auto !important;
    min-width: 0 !important;
    text-align: left !important;
    border: 0 !important;
    padding: 6px 12px !important;
  }
  [data-ehx-donations] #tdon td:nth-child(-n+2) { grid-column: 1 / -1; }
  [data-ehx-donations] #tdon tr td:first-child {
    background: var(--ehx-layer-2) !important;
    display: flex;
    align-items: center;
    gap: 8px;
  }
  [data-ehx-donations] #tdon td:first-child br { display: none; }
  .ehx-donation-label {
    display: block;
    font-size: 11px;
    font-weight: 600;
    color: var(--ehx-muted-foreground);
  }
}
@container (max-width: 680px) {
  [data-ehx-donations] :is(#wouter, #bal, #adon) { grid-template-columns: minmax(0, 1fr); gap: 8px; }
  [data-ehx-donations] #bal > div {
    display: flex; align-items: center; justify-content: space-between;
    flex-wrap: wrap; gap: 6px; padding: 9px 12px !important;
  }
  [data-ehx-donations] #bal strong { margin: 0; }
}
`,R_=`
body table {
  border-radius:var(--ehx-radius);
}
body table:not(.ptt,.ptb):is(:has(th),.itg,.mt,.infot,#hathstats,#hct,#historytable),
body :is(.logbox,.ehx-report-scroll,.ehx-portal,.tdo,#xlasel,.ehx-uconfig-group) table:not(.ptt,.ptb) {
  border-collapse:separate !important;
  border-spacing:0 !important;
  border-radius:var(--ehx-radius) !important;
}
body table:not(.ptt,.ptb) > :is(thead,tbody,tfoot):first-of-type:first-child > tr:first-child > :is(th,td):first-child {
  border-start-start-radius:calc(var(--ehx-radius) - 1px);
}
body table:not(.ptt,.ptb) > :is(thead,tbody,tfoot):first-of-type:first-child > tr:first-child > :is(th,td):last-child {
  border-start-end-radius:calc(var(--ehx-radius) - 1px);
}
body table:not(.ptt,.ptb) > :is(tbody,tfoot):last-child > tr:last-child > td:first-child {
  border-end-start-radius:calc(var(--ehx-radius) - 1px);
}
body table:not(.ptt,.ptb) > :is(tbody,tfoot):last-child > tr:last-child > td:last-child {
  border-end-end-radius:calc(var(--ehx-radius) - 1px);
}
body :is(.stuffbox,.logbox,.ehx-portal,#xlasel,#m) table:not(.ptt,.ptb):not(:has(table,select,.ehx-select-trigger,.glthumb,.glink)) {
  border-collapse:separate !important;
  border-spacing:0 !important;
  border-radius:var(--ehx-radius) !important;
  overflow:hidden;
}
body .stuffbox[data-ehx-overview="hentaiathome"] table {
  border:1px solid var(--ehx-border) !important;
  background:var(--ehx-layer-1) !important;
}
body .stuffbox[data-ehx-overview="hentaiathome"] table th {
  background:var(--ehx-layer-3) !important;
  border-color:var(--ehx-border) !important;
}
body .stuffbox[data-ehx-overview="hentaiathome"] table tr:nth-child(even) td {
  background-color:var(--ehx-layer-2);
}
body .stuffbox[data-ehx-overview="hentaiathome"] #hathstats tr:last-child td {
  background:var(--ehx-layer-3) !important;
}
body .stuffbox[data-ehx-overview="hentaiathome"] #hathstats th:first-child {text-align:left !important;}
`,Zs=":is(#lb,#coinselector,.ehx-directory,.ehx-news-choice,.ehx-portal-links,.ehx-portal-sections)",Iu=":is(#lb,#coinselector,.ehx-directory,.ehx-news-choice,.ehx-portal-links,.ehx-portal-sections,.ehx-record-groups,.ehx-cmt-modes,.ehx-seg-track,.ehx-sp-seg)",Wa=`body ${Iu} :is(button,a:not(:has(> div)),a > div)`,D_=`
body ${Iu} {
  border-radius:var(--ehx-radius) !important;
  background:color-mix(in srgb,var(--ehx-secondary) 82%,var(--ehx-card)) !important;
  padding:4px !important; gap:2px !important; border:0 !important;
  box-sizing:border-box; align-items:center;
}
body ${Zs} {
  width:fit-content !important; min-width:0 !important;
  max-width:calc(100% - 16px) !important;
  margin-inline:auto !important;
  justify-content:center;
}
body #lb > div {gap:2px; min-width:0; max-width:100%;}
body #lb {margin-block:14px !important;}
body .ehx-portal-sections {margin-block:10px 0;}
body #coinselector a {text-decoration:none;}
body :is(.ehx-record-tools,.ehx-cmt-editor) :is(.ehx-record-groups,.ehx-cmt-modes) {
  background:var(--ehx-layer-3) !important;
}
${Wa} {
  border-radius:max(3px,calc(var(--ehx-radius) - 3px)) !important;
  background:transparent !important; color:var(--ehx-muted-foreground) !important;
  border:0 !important; box-shadow:none !important; margin:0 !important;
  font-family:var(--ehx-font) !important; font-weight:600 !important;
  text-shadow:none !important; text-decoration:none !important;
  line-height:1.35; box-sizing:border-box; cursor:pointer;
  transition:background-color .12s ease,color .12s ease;
}
body ${Zs} :is(a:not(:has(> div)),a > div,button[type=button]) {
  display:inline-flex; align-items:center; justify-content:center;
  height:auto !important; min-height:30px !important; padding:6px 11px !important;
  font-size:13px !important; text-align:center;
}
${Wa}:hover, body #coinselector a > div:not([data-selected]):hover {
  background:color-mix(in srgb,var(--ehx-foreground) 7%,transparent) !important;
  color:var(--ehx-foreground) !important;
}
${Wa}:is([aria-pressed=true],[aria-current=page],[data-selected],[data-active="1"],[data-ehx-upload-current],[style*="bold"],.ehx-seg-btn--active),
body #nb a[data-ehx-nav-active="1"] {
  color:var(--ehx-foreground) !important; background:var(--ehx-background) !important;
  box-shadow:0 1px 3px rgb(0 0 0 / 16%) !important;
  border-color:transparent !important;
}
${Wa}:focus-visible {outline:2px solid var(--ehx-ring);outline-offset:-2px;}
body .ehx-sp-seg {padding:2px !important;}
body .ehx-portal:is([data-page=news],[data-page=home],[data-page=exchange]) {
  width:96vw; height:94dvh;
}
@media (max-width:760px) {
  body ${Zs} :is(a:not(:has(> div)),a > div,button[type=button]) {
    font-size:12px !important; padding:6px 8px !important;
  }
  body .ehx-portal .ehx-portal-links {justify-content:flex-start;}
}
`,O_=`
dialog.ehx-portal[data-page=news] { width: 96vw; }
#newsouter, #newsouter #newsinner { max-width: none !important; }
#newsinner #nt [data-ehx-news-grid] {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 14px;
  align-items: start;
}
#newsinner #nt .nwo > .nwi[data-ehx-news-grid] {
  padding: 14px !important;
}
#newsinner #nt [data-ehx-news-grid] > :not(.newstable, .ehx-news-change) {
  grid-column: 1 / -1;
}
#newsinner #nt [data-ehx-news-grid] > .ehx-news-change {
  background: var(--ehx-layer-2);
  border: 1px solid var(--ehx-border);
  border-radius: var(--ehx-radius);
  min-width: 0;
  overflow-wrap: anywhere;
}
#newsinner #nt .ehx-news-copy > br:is(:first-child, :first-child + br, :last-child, :has(+ br:last-child), :has(+ br + br:last-child)) {
  display: none;
}
#newsinner #nt .newstable .ehx-news-preview {
  padding: 14px 16px 0;
  line-height: 1.65;
}
#newsinner #nt button.ehx-news-expand {
  display: block;
  background: transparent;
  border: none;
  color: var(--ehx-link);
  margin: 8px 0 0;
  padding: 4px 0;
  font-size: 13px;
  box-shadow: none;
}
#newsinner #nt .newstable button.ehx-news-expand { margin: 8px 16px 12px; }
#newsinner #nt button.ehx-news-expand:hover { text-decoration: underline; }
#newsinner #nt button.ehx-news-more {
  justify-self: center;
  padding: 8px 20px;
  border-radius: var(--ehx-radius);
  font-variant-numeric: tabular-nums;
  color: var(--ehx-foreground);
  border: 1px solid var(--ehx-control-border);
  background: var(--ehx-layer-2);
}
#newsinner #nt button.ehx-news-more:hover { background: var(--ehx-layer-3); }
#newsinner #nt :is(.ehx-news-preview, .ehx-news-more)[hidden] { display: none !important; }
@media (max-width: 820px) {
  #newsinner #nt [data-ehx-news-grid] { grid-template-columns: minmax(0, 1fr); gap: 10px; }
  #newsinner #nt .nwo > .nwi[data-ehx-news-grid] { padding: 8px !important; }
}
#newsouter #newsinner > table#nt[data-ehx-news-tabs] > tbody > tr {
  grid-template-columns: minmax(0, 1fr);
}
#newsinner #nt [data-ehx-news-hide] { display: none !important; }
#newsinner .ehx-news-choice {
  display: flex;
  justify-content: center;
  flex-wrap: wrap;
  gap: 5px;
  padding: 5px;
  background: var(--ehx-layer-1);
  border-radius: var(--ehx-radius);
}
#newsinner > .ehx-news-choice { margin-bottom: 12px; }
#newsinner .ehx-news-choice button[type=button] {
  margin: 0;
  padding: 6px 12px;
  border: 1px solid transparent;
  border-radius: var(--ehx-radius);
  background: transparent;
  color: var(--ehx-muted-foreground);
  font-size: 13px;
  min-height: 32px;
  box-shadow: none;
}
#newsinner .ehx-news-choice button[type=button]:hover {
  background: var(--ehx-layer-2);
  color: var(--ehx-foreground);
}
#newsinner .ehx-news-choice button[type=button][aria-pressed=true] {
  background: var(--ehx-layer-3);
  color: var(--ehx-foreground);
  border-color: color-mix(in srgb, var(--ehx-primary) 40%, var(--ehx-border));
}
#newsinner .ehx-news-notice {
  margin: 0 0 12px;
  border-radius: var(--ehx-radius);
  background: color-mix(in srgb, var(--ehx-status-warn) 10%, var(--ehx-layer-1));
  border-left: 3px solid var(--ehx-status-warn);
  text-align: left;
}
#newsinner .ehx-news-notice summary {
  font-weight: 600;
  padding: 10px 15px;
  cursor: pointer;
  color: color-mix(in srgb, var(--ehx-status-warn) 60%, var(--ehx-foreground));
}
#newsinner .ehx-news-notice .ehx-news-warning {
  margin: 0;
  padding-top: 0;
  border: none;
  background: transparent;
}
#newsouter #newsinner > table#nt,
#newsouter #newsinner > table#nt > tbody {
  display: block;
  width: 100% !important;
  border: none !important;
  margin: 0;
  padding: 0;
}
#newsouter #newsinner > table#nt > tbody > tr {
  display: grid;
  grid-template-columns: minmax(0, 1fr) minmax(0, 1.8fr);
  gap: 16px;
  align-items: start;
}
#newsinner #nt td.nd {
  display: grid;
  gap: 16px;
  min-width: 0;
  width: auto !important;
  padding: 0 !important;
  text-align: left;
  font-size: 13px;
  line-height: 1.6;
}
#newsinner #nt .nd > :is(details, .nwo) {
  margin: 0 !important;
  border: 1px solid var(--ehx-border);
  border-radius: var(--ehx-radius);
  overflow: hidden;
  background: var(--ehx-layer-1) !important;
  padding: 0 !important;
}
#newsinner #nt .nd > details > .nwo {
  background: transparent !important;
  border: 0 !important;
  padding: 0 !important;
}
#newsinner #nt .nd :is(.nwo > h2, details > summary) {
  background: var(--ehx-layer-3) !important;
  margin: 0 !important;
  padding: 11px 15px !important;
  font-size: 15px !important;
  font-weight: 650;
  line-height: 1.4;
  border: none !important;
  border-radius: 0;
  color: var(--ehx-foreground) !important;
  text-align: left !important;
}
#newsinner #nt summary { cursor: pointer; }
#newsinner #nt h2 a:not(:hover) { color: inherit; }
#newsinner #nt .nwo > .nwi {
  background: transparent !important;
  padding: 0 !important;
  margin: 0 !important;
  color: var(--ehx-foreground);
}
#newsinner #nt .nwo .nwu {
  padding: 12px 14px;
  font-size: 12px;
  background: var(--ehx-layer-2);
}
#newsinner :is(.ehx-news-warning, .ehx-news-change, .ehx-news-status) {
  padding: 13px 15px;
  line-height: 1.55;
}
#newsinner :is(.ehx-news-change, .ehx-news-status) + section {
  border-top: 1px solid var(--ehx-border);
}
#newsinner .ehx-news-change:nth-child(even) {
  background: var(--ehx-layer-2);
}
#newsinner :is(.ehx-news-change, .ehx-news-status) > b:first-child {
  display: block;
  margin-bottom: 6px;
  color: var(--ehx-foreground);
  font-weight: 650;
}
#newsinner .ehx-news-change > b:first-child {
  color: var(--ehx-link);
  font-variant-numeric: tabular-nums;
  letter-spacing: .03em;
}
#newsinner .ehx-news-status > i:last-child {
  display: block;
  margin-top: 6px;
  color: var(--ehx-muted-foreground);
  font-size: 12px;
  font-style: normal;
}
#newsinner :is(.ehx-news-change, .ehx-news-status, .ehx-news-warning) > br:is(:nth-last-child(-n+3), :nth-child(2), :nth-child(3)) {
  display: none;
}
#newsinner .ehx-news-warning {
  margin: 14px 14px 0;
  border-radius: var(--ehx-radius);
  border-left: 3px solid var(--ehx-status-warn);
  background: color-mix(in srgb, var(--ehx-status-warn) 10%, var(--ehx-layer-1));
}
#newsinner .ehx-news-warning > b,
#newsinner .ehx-news-warning > b > span {
  color: var(--ehx-foreground) !important;
  font-weight: 500;
}
#newsinner #nt .nd > .nwo:has(.newstable) {
  display: grid;
  gap: 14px;
  border: none;
  background: transparent !important;
}
#newsinner #nt .newstable {
  margin: 0 !important;
  padding: 0 !important;
  overflow: hidden;
  background: var(--ehx-layer-1) !important;
  border: 1px solid var(--ehx-border);
  border-radius: var(--ehx-radius);
}
#newsinner #nt .newstitle, #newsinner #nt .newsdate {
  margin: 0 !important;
  border: 0 !important;
  background: var(--ehx-layer-2) !important;
  padding: 12px 16px 3px !important;
  text-align: left;
}
#newsinner #nt .newstable:first-child :is(.newstitle,.newsdate) {
  background: var(--ehx-layer-3) !important;
}
#newsinner #nt .newstitle a { font-size: 16px !important; line-height: 1.35; }
#newsinner #nt .newsdate {
  padding: 0 16px 11px !important;
  font-variant-numeric: tabular-nums;
  color: var(--ehx-muted-foreground) !important;
}
#newsinner #nt .newstext {
  padding: 14px 16px !important;
  line-height: 1.65;
  background: transparent;
}
#newsinner #nt .newslink {
  text-align: right;
  padding: 0 16px 14px !important;
}
#newsinner #nt .newslink a {
  display: inline-block;
  padding: 5px 10px;
  background: var(--ehx-layer-2);
  border-radius: var(--ehx-radius);
  font-size: 12px;
}
#newsinner #nt .newslink a:hover { background: var(--ehx-layer-3); }
#newsinner #nt .ehx-news-archive {text-align:center; padding:6px 0;}
#newsinner #nt .ehx-news-archive a {color:var(--ehx-muted-foreground);}
#newsinner #nt .ehx-news-archive a:hover {color:var(--ehx-foreground);}
@media (max-width: 820px) {
  #newsouter #newsinner > table#nt > tbody > tr { grid-template-columns: minmax(0, 1fr); }
  #newsouter { padding-inline: 8px; }
  #newsinner .ehx-news-choice button[type=button] { font-size: 12px; padding-inline: 6px; }
}
`,B_=`
#b.stuffbox[data-ehx-native-bounty] {
  max-width: 1000px;
  padding: clamp(8px, 2vw, 18px) !important;
}
#b.stuffbox[data-ehx-native-bounty] > h1 {
  border: none !important;
  text-align: left !important;
  padding: 2px 6px !important;
  font-size: 19px !important;
}
#b.stuffbox[data-ehx-native-bounty] form,
#b.stuffbox[data-ehx-native-bounty] form :is(table,tbody) {
  display: block;
  margin: 0 !important;
  width: 100% !important;
  min-width: 0 !important;
  box-sizing: border-box;
}
#b.stuffbox[data-ehx-native-bounty] form tr {
  display: grid;
  grid-template-columns: minmax(0, 32%) minmax(0, 1fr);
  gap: 12px;
  padding: 13px 15px;
  background: var(--ehx-layer-2);
  margin-bottom: 5px;
  border-radius: var(--ehx-radius);
  align-items: start;
}
#b.stuffbox[data-ehx-native-bounty] form tr:focus-within {
  box-shadow: inset 3px 0 color-mix(in srgb,var(--ehx-primary) 60%,transparent);
}
#b.stuffbox[data-ehx-native-bounty] form tr td:is(.l,.r,.b) {
  display: block;
  width: auto !important;
  min-width: 0 !important;
  padding: 0 !important;
  background: transparent !important;
  line-height: 1.5;
}
#b.stuffbox[data-ehx-native-bounty] form td.l {
  font-size: 12px;
}
#b.stuffbox[data-ehx-native-bounty] form td.l > p:first-child {
  margin: 0 0 3px;
  font-size: 14px;
}
#b.stuffbox[data-ehx-native-bounty] summary {
  cursor: pointer;
  color: var(--ehx-link);
  padding: 3px 0;
  font-weight: 500;
}
#b.stuffbox[data-ehx-native-bounty] form td.r :is(input[name="btitle"],textarea) {
  display: block;
  width: 100% !important;
  padding: 8px 10px !important;
  margin: 0 !important;
  border-radius: var(--ehx-radius);
  font: inherit;
}
#b.stuffbox[data-ehx-native-bounty] textarea {
  resize: vertical;
  height: clamp(122px, 20vh, 220px);
  min-height: 100px;
  line-height: 1.55;
}
.ehx-bounty-count {
  display: block;
  margin-top: 3px;
  text-align: right;
  color: var(--ehx-muted-foreground);
  font-size: 11px;
  font-variant-numeric: tabular-nums;
}
#b.stuffbox[data-ehx-native-bounty] input[type="file"] {
  width: 100% !important;
  padding: 8px;
  border: 1px dashed var(--ehx-border);
  border-radius: var(--ehx-radius);
  background: var(--ehx-layer-1);
}
#b.stuffbox[data-ehx-native-bounty] form td.r br { display: none; }
#b.stuffbox[data-ehx-native-bounty] form td.r:has(input[name="reward_cred"]) {
  display: flex;
  flex-wrap: wrap;
  gap: 8px 16px;
}
#b.stuffbox[data-ehx-native-bounty] td.r p:has(input) {
  margin: 0 !important;
  font-size: 12px;
  display: inline-flex;
  align-items: center;
  gap: 6px;
}
#b.stuffbox[data-ehx-native-bounty] input[name^="reward_"] {
  width: 125px !important;
  font-variant-numeric: tabular-nums;
}
/* Native markup reuses #t for both a text field and a group of radio buttons. */
#b.stuffbox[data-ehx-native-bounty] form td.r > div:is(#t,#h,#c) {
  display: grid !important;
  grid-template-columns: 16px minmax(0,1fr);
  gap: 4px 8px;
  align-items: center;
  padding: 0 !important;
  margin: 0 !important;
  border: 0 !important;
  background: transparent !important;
}
#b.stuffbox[data-ehx-native-bounty] form td.r label {
  display: block;
  padding: 4px 9px;
  margin: 0;
  border-radius: calc(var(--ehx-radius) - 2px);
  cursor: pointer;
  text-align: left;
  white-space: normal;
  color: var(--ehx-muted-foreground);
}
#b.stuffbox[data-ehx-native-bounty] form td.r input:checked + label,
#b.stuffbox[data-ehx-native-bounty] form td.r label:hover {
  background: var(--ehx-layer-3);
  color: var(--ehx-foreground);
}
#b.stuffbox[data-ehx-native-bounty] form tr td.b {
  grid-column: 1 / -1;
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 8px;
}
#b.stuffbox[data-ehx-native-bounty] form td.b p { margin: 0; }
#b.stuffbox[data-ehx-native-bounty] form input[type="submit"] {
  margin-left: auto;
  padding: 8px 18px;
  background-color: var(--ehx-primary);
  color: var(--ehx-primary-foreground);
  border-color: var(--ehx-primary);
}
@media (max-width: 680px) {
  #b.stuffbox[data-ehx-native-bounty] form tr {
    grid-template-columns: minmax(0,1fr);
    gap: 8px;
    padding: 10px;
  }
  #b.stuffbox[data-ehx-native-bounty] form input[type="submit"] {
    width: 100%;
  }
}
`,q_=`
.ehx-cmt-editor {
  container-type:inline-size;
  width:100% !important; min-width:0; max-width:100%;
  color:var(--ehx-foreground); background:var(--ehx-background);
  text-align:left; font-size:13px; font-weight:400; line-height:1.55;
  box-sizing:border-box; overflow:hidden;
}
#uploadform .ehx-cmt-editor { border:1px solid var(--ehx-border); border-radius:var(--ehx-radius); }
.ehx-cmt-editor * { box-sizing:border-box; }
#formdiv .ehx-cmt-editor, #formdiv .ehx-cmt-editor div,
#uploadform .ehx-cmt-editor div {
  font-weight:400 !important; margin:0 !important;
}
#formdiv .ehx-cmt-editor .ehx-cmt-count, #uploadform .ehx-cmt-editor .ehx-cmt-count {
  margin-left:auto !important;
}
.ehx-cmt-editor .ehx-cmt-header { justify-content:space-between; }
.ehx-cmt-editor [hidden], .ehx-cmt-editor[data-mode="preview"] .ehx-cmt-panes > textarea {
  display:none !important;
}
.ehx-cmt-editor :is(.ehx-cmt-header,.ehx-cmt-address,.ehx-cmt-meta) {
  display:flex; flex-wrap:wrap; align-items:center; gap:8px 14px;
  padding:9px 12px; background:var(--ehx-layer-2);
  border-bottom:1px solid var(--ehx-border);
}
.ehx-cmt-editor .ehx-cmt-modes, .ehx-cmt-editor .ehx-cmt-tools {
  display:flex; flex-wrap:wrap; align-items:center; gap:2px;
}
.ehx-cmt-editor .ehx-cmt-modes {
  padding:3px; background:var(--ehx-background); border-radius:var(--ehx-radius);
  border:1px solid var(--ehx-border);
}
.ehx-cmt-editor button.ehx-cmt-btn {
  font-family:var(--ehx-font) !important;
  display:inline-flex; align-items:center; justify-content:center;
  cursor:pointer; padding:5px 9px; margin:0; border:0;
  background:transparent; color:var(--ehx-muted-foreground);
  min-width:30px; min-height:30px; line-height:18px;
  font-size:13px; font-weight:500; border-radius:calc(var(--ehx-radius) - 3px);
}
.ehx-cmt-editor button.ehx-cmt-btn:hover {
  background:var(--ehx-accent); color:var(--ehx-foreground);
}
.ehx-cmt-editor button.ehx-cmt-btn:focus-visible { outline:2px solid var(--ehx-ring); }
.ehx-cmt-editor button.ehx-cmt-btn[aria-pressed=true],
.ehx-cmt-editor button:is(.ehx-cmt-start,.ehx-cmt-insert) {
  background:color-mix(in srgb,var(--ehx-primary) 17%,var(--ehx-layer-1));
  color:var(--ehx-link); box-shadow:inset 0 0 0 1px color-mix(in srgb,var(--ehx-primary) 35%,transparent);
}
.ehx-cmt-editor .ehx-cmt-modes button[aria-pressed=true] {
  background:var(--ehx-layer-3); color:var(--ehx-foreground); font-weight:600;
  box-shadow:inset 0 -2px var(--ehx-primary);
}
.ehx-cmt-editor .ehx-cmt-tools button:is(.ehx-cmt-b,.ehx-cmt-u,.ehx-cmt-i,.ehx-cmt-s) {
  font-size:14px; color:var(--ehx-foreground);
}
.ehx-cmt-editor button.ehx-cmt-b {font-weight:800;}
.ehx-cmt-editor button.ehx-cmt-i {font-style:italic;}
.ehx-cmt-editor button.ehx-cmt-u {text-decoration:underline;}
.ehx-cmt-editor button.ehx-cmt-s {text-decoration:line-through;}
.ehx-cmt-editor button.ehx-cmt-url {margin-left:6px;}
.ehx-cmt-address input { flex:1 1 120px; min-width:0; }
.ehx-cmt-address input[aria-invalid=true] {border-color:var(--ehx-destructive) !important;}
.ehx-cmt-editor .ehx-cmt-panes {
  display:grid; grid-template-columns:minmax(0,1fr); align-items:stretch;
  width:100%; min-width:0; --editor-height:clamp(170px,24vh,280px);
}
.ehx-cmt-editor[data-mode=split] .ehx-cmt-panes {grid-template-columns:repeat(2,minmax(0,1fr));}
#formdiv .ehx-cmt-editor textarea, #uploadform #m .ehx-cmt-editor #ulcomment,
.ehx-cmt-editor .ehx-cmt-preview {
  width:100% !important; max-width:100% !important; min-width:0 !important;
  min-height:var(--editor-height) !important; margin:0 !important; padding:12px 14px !important;
  border:none !important; border-radius:0 !important; background:var(--ehx-background) !important;
  color:var(--ehx-foreground); text-align:left !important; line-height:1.65 !important;
  font-family:var(--ehx-font) !important; font-size:13px !important; font-weight:400 !important; overflow-wrap:anywhere; overflow:auto;
}
#formdiv .ehx-cmt-editor textarea, #uploadform #m .ehx-cmt-editor #ulcomment {
  height:var(--editor-height); resize:vertical; outline:none; box-shadow:none !important;
}
.ehx-cmt-editor .ehx-cmt-preview {
  white-space:pre-line; word-break:break-word; max-height:60vh; background:var(--ehx-layer-1) !important;
}
#formdiv .ehx-cmt-editor textarea::placeholder, #uploadform .ehx-cmt-editor textarea::placeholder {
  color:var(--ehx-muted-foreground) !important; opacity:1;
}
.ehx-cmt-editor[data-mode=split] .ehx-cmt-preview {
  border-inline-start:1px solid var(--ehx-border) !important; height:0; min-height:100% !important;
}
.ehx-cmt-preview .ehx-cmt-empty {
  display:grid; place-content:center; justify-items:center; gap:10px;
  min-height:calc(var(--editor-height) - 32px); text-align:center;
  color:var(--ehx-muted-foreground); font-size:13px;
}
.ehx-cmt-preview .ehx-cmt-link {color:var(--ehx-link); text-decoration:none; cursor:help;}
.ehx-cmt-preview .ehx-cmt-link:hover {text-decoration:underline; text-underline-offset:3px;}
.ehx-cmt-editor .ehx-cmt-meta {
  padding:7px 14px; border-top:1px solid var(--ehx-border); border-bottom:none;
  font:400 12px/1.5 var(--ehx-font); color:var(--ehx-muted-foreground); background:var(--ehx-layer-1);
}
.ehx-cmt-meta .ehx-cmt-count { margin-left:auto; font-variant-numeric:tabular-nums; }
#formdiv form > p:has(input[type=submit]) { width:100% !important; }
#formdiv form input[type=submit] { width:auto !important; min-height:34px; padding:6px 16px !important; }
@container (max-width:640px) {
  .ehx-cmt-editor[data-mode=split] .ehx-cmt-panes { grid-template-columns:minmax(0,1fr); }
  .ehx-cmt-editor[data-mode=split] .ehx-cmt-preview {
    height:auto; min-height:140px !important; border-inline-start:0 !important;
    border-top:1px solid var(--ehx-border) !important;
  }
  .ehx-cmt-editor .ehx-cmt-header {padding:7px;gap:6px;}
  .ehx-cmt-editor button.ehx-cmt-btn { padding-inline:4px; min-width:26px; }
  .ehx-cmt-editor button.ehx-cmt-url { margin-left:0; }
  .ehx-cmt-editor .ehx-cmt-tools {justify-content:center; width:100%;}
  .ehx-cmt-editor .ehx-cmt-modes {width:100%;}
  .ehx-cmt-editor .ehx-cmt-modes button {flex:1;}
}
`,H_=`
#postnewcomment[data-ehx-quote-hide] { display: none !important; }
#formdiv[data-ehx-quote-open], form[data-ehx-quote-open] { display: block !important; }
#cdiv .c1 {
  background: var(--ehx-layer-1, var(--ehx-background));
  border-color: var(--ehx-border);
  margin-bottom: 12px;
  scroll-margin-top: 16px;
}
#cdiv .c1 .c2 {
  background: var(--ehx-layer-2, var(--ehx-secondary));
  border-bottom: 1px solid color-mix(in srgb, var(--ehx-border) 65%, transparent);
  gap: 5px;
  padding: 8px 12px;
}
#cdiv .c1 .c3 {
  flex-wrap: wrap;
  min-width: 0;
  gap: 4px;
  overflow-wrap: anywhere;
  text-align: left;
  line-height: 1.5;
}
#cdiv .c1 .c3 a { font-size: 13px; font-weight: 650; }
#cdiv .c1 .c2 button:is(.ehx-quote-comment, .ehx-cmt-translate-btn) {
  box-sizing: border-box;
  min-height: 26px;
  padding: 3px 8px;
  margin: 0;
  font-size: 12px;
  font-weight: 500;
  line-height: 1.3;
  color: var(--ehx-foreground);
  background: var(--ehx-background);
  border: 1px solid var(--ehx-control-border);
  border-radius: var(--ehx-radius);
  cursor: pointer;
  box-shadow: none;
}
#cdiv .c1 .c2 button:is(.ehx-quote-comment, .ehx-cmt-translate-btn):is(:hover, :focus-visible) {
  color: var(--ehx-foreground);
  background: var(--ehx-layer-3, var(--ehx-accent));
  border-color: var(--ehx-ring);
}
#cdiv .c1 .c4 { flex-wrap: wrap; }
#cdiv .c1 .c5 { font-variant-numeric: tabular-nums; background: var(--ehx-layer-1, var(--ehx-background)); }
#cdiv .c1 .c6 {
  line-height: 1.65;
  padding: 12px 14px;
  overflow-wrap: anywhere;
  text-align: left;
}
#cdiv .c1 .c6 blockquote {
  margin: 6px 0 10px;
  padding: 8px 12px;
  background: var(--ehx-layer-2, var(--ehx-secondary));
  border: 0;
  border-left: 3px solid var(--ehx-primary);
  border-radius: 0 var(--ehx-radius) var(--ehx-radius) 0;
  color: var(--ehx-muted-foreground);
}
#cdiv .c1 .c6 pre { white-space: pre-wrap; overflow-wrap: anywhere; }
#cdiv .c1 :is(.c7, .c8):empty { padding: 0; }
@media (max-width: 640px) {
  #cdiv .c1 .c3 { flex-basis: 100%; }
  #cdiv .c1 :is(.c2, .c6) { padding: 9px 10px; }
  #cdiv .c1 .c5 { margin-left: auto; }
}
`,F_=`
body .ido:has(.ehx-ranking) > :is(hr,h1), .ehx-ranking > .c,
.ehx-ranking[hidden], #b.stuffbox #c > [hidden], table.ehx-sliced tr[hidden] {display:none !important;}
.ehx-directory, .ehx-slice {
  display:flex; flex-wrap:wrap; gap:6px; justify-content:center;
  align-items:center; padding:8px; margin:0 auto 10px;
}
body .ehx-directory button[aria-pressed=true] {
  background:var(--ehx-layer-3); border-color:var(--ehx-primary);
  box-shadow:inset 0 -2px var(--ehx-primary); color:var(--ehx-foreground);
}
body .ido > .ehx-ranking.dc {
  display:grid !important; grid-template-columns: repeat(auto-fit,minmax(min(224px,100%),1fr));
  width:100% !important; box-sizing:border-box; gap:12px; align-items:start;
}
body .ido > .ehx-ranking.dc[hidden] {display:none !important;}
body .ehx-ranking > h2 {display:none;}
body .ehx-ranking .tdo {
  background:var(--ehx-layer-2) !important;
  padding:10px !important; overflow-wrap:anywhere;
}
body .ehx-ranking .tdo p { background:var(--ehx-layer-3); padding:8px 10px; border-radius:var(--ehx-radius); }
body .ehx-ranking .tdo tr:hover { background:var(--ehx-accent); }
body .ehx-ranking .tdo td { padding-block:5px; }
body .ehx-ranking .tdo tr:nth-child(-n+3) td.pso {color:var(--ehx-primary) !important;font-weight:700;}
.ehx-slice { font-variant-numeric:tabular-nums; background:var(--ehx-layer-2); border-radius:var(--ehx-radius); }
.ehx-slice output { min-width:90px; text-align:center; }
.ehx-slice button:disabled { opacity:.45; cursor:default; }
#s.stuffbox :is(form:has(input[name=search]), .ehx-portal-form) {
  width: 100% !important;
  max-width: 930px;
  margin: 0 auto 12px !important;
  padding: 10px 12px;
  box-sizing: border-box;
  text-align: center !important;
  background: var(--ehx-layer-2);
  border-radius: var(--ehx-radius);
}
#s.stuffbox form:has(input[name=search]) :is(div,p,table):has(input[name=search],select[name=t],select[name=s]) {
  float: none !important;
  width: auto !important;
  max-width: 100%;
  margin-inline: auto !important;
  text-align: center !important;
}
#s.stuffbox :is(form:has(input[name=search]), .ehx-portal-form) :is(input,select,button,.ehx-select-trigger) {
  max-width: 100% !important;
  box-sizing: border-box;
  vertical-align: middle;
}
#s.stuffbox form:has(input[name=search]) input[name=search] {
  width: min(320px, 100%) !important;
}
#s.stuffbox .ehx-portal-form {
  display: flex;
  justify-content: center;
  align-items: flex-end;
  flex-wrap: wrap;
  gap: 8px;
}
#s.stuffbox .ehx-portal-form > label {
  flex: 0 1 155px;
  text-align: center;
}
#s.stuffbox .ehx-portal-form > label:first-child { flex: 0 1 280px; }
#s.stuffbox table:is(.ptt,.ptb) {
  float: none !important;
  margin: 12px auto !important;
}
@media (max-width: 740px) {
  #s.stuffbox .ehx-portal-form > label:first-child { flex-basis: 100%; }
  #s.stuffbox .ehx-portal-form > label:not(:first-child) { flex: 1 1 42%; }
  #s.stuffbox .ehx-portal-form > button { flex: 1 1 42%; }
}
#b.stuffbox > #t, #t.stuffbox > .d1 > .d3 {
  display:grid !important; grid-template-columns:minmax(0,1fr) minmax(0,1fr);
  width:100% !important; gap:14px; align-items:start; box-sizing:border-box;
}
#t.stuffbox > .d1, #t.stuffbox > .d1 :is(.d2,.d3,.d4,.d5,.d6),
#b.stuffbox :is(#b1,#b2,#d,#c,#a,#g,#h,#x,#t) {
  float:none !important; position:static !important; min-width:0 !important;
  height:auto !important; width:auto !important; margin:0 !important;
  max-width:100% !important; padding:0 !important; box-sizing:border-box; overflow-wrap:anywhere;
}
#t.stuffbox > .d1 { margin-bottom:14px !important; border:0 !important; }
#t.stuffbox > .d1 :is(.d4,.d5), #b.stuffbox :is(#d,#a,#g,#h,#b2) {
  padding:14px !important; border-radius:var(--ehx-radius); border:1px solid var(--ehx-border) !important;
  background:var(--ehx-layer-2) !important; text-align:left !important;
}
#t.stuffbox > .d1 :is(.d4,.d5) {
  display:grid; grid-template-columns:auto minmax(0,1fr); align-content:start;
  align-self:stretch; column-gap:12px;
}
#t.stuffbox > .d1 :is(.d2,.d6) { grid-row:1 / 3; align-self:center; }
#t.stuffbox > .d1 :is(.d4,.d5):not(:has(img)) {
  grid-template-columns: minmax(0,1fr);
}
#t.stuffbox > .d1 :is(.d2,.d6):not(:has(img)), #b.stuffbox #b2 > div:not(:has(img)) { display:none !important; }
#t.stuffbox > .d1 :is(.d4,.d5) > p { font-size:14px; font-weight:600; margin:0 0 8px; }
#t.stuffbox img.bti { width:clamp(78px,11vw,142px) !important; max-height:220px; object-fit:contain; height:auto !important; border-radius:var(--ehx-radius); }
#b.stuffbox > #t { grid-template-columns:minmax(170px,26%) minmax(0,1fr); }
#b.stuffbox #b2 { text-align:center !important; }
#b.stuffbox #b2 > div { width:100% !important; height:auto !important; display:block !important; }
#b.stuffbox #b2 > div a { display:block; }
#b.stuffbox #b2 p { width:auto !important; }
#b.stuffbox #b2 img { height:auto; max-width:100%; max-height:350px; object-fit:contain; }
#b.stuffbox #x {
  padding:12px !important; line-height:1.55; box-sizing:border-box;
  background:var(--ehx-layer-1); color:var(--ehx-foreground);
  border:1px solid var(--ehx-border); border-radius:var(--ehx-radius);
}
#b.stuffbox #x[data-ehx-short] { max-height:10em; overflow:hidden; mask-image:linear-gradient(black 80%,transparent); }
#b.stuffbox :is(table,textarea), #t.stuffbox table {
  width:100% !important; max-width:100% !important; min-width:0 !important; box-sizing:border-box;
}
#t.stuffbox td, #b.stuffbox td {
  padding:5px 6px !important; width:auto !important; text-align:left !important;
  white-space:normal !important; overflow-wrap:anywhere; border:0 !important;
}
#t.stuffbox td:first-child, #b.stuffbox #d td:first-child { color:var(--ehx-muted-foreground); }
#b.stuffbox tr:nth-child(even), #t.stuffbox tr:nth-child(even) {background:var(--ehx-layer-1);}
#b.stuffbox > form > table td.l { width:35% !important; vertical-align:top; }
#b.stuffbox > form > table td { padding:12px !important; }
#b.stuffbox > form > table td.l {color:var(--ehx-muted-foreground);line-height:1.45;}
#b.stuffbox > form > table td.l > p:first-child {color:var(--ehx-foreground);font-weight:600;}
#b.stuffbox > form > table td.b {text-align:center !important;background:var(--ehx-layer-3);}
#b.stuffbox > form :is(input,textarea) {max-width:100%;box-sizing:border-box;}
#b.stuffbox #c {margin-top:16px !important;}
#b.stuffbox #c p {width:auto !important;line-height:1.5;}
#b.stuffbox #c textarea {min-height:110px;}
#b.stuffbox .ehx-description-toggle {margin-top:8px;}
@media (max-width:950px){
  #t.stuffbox > .d1 > .d3 {grid-template-columns:minmax(0,1fr);}
}
@media (max-width:800px){
  #s.stuffbox table.itg, #s.stuffbox table.itg > tbody {
    display:block !important; min-width:0 !important; width:100% !important; box-sizing:border-box;
  }
  #s.stuffbox table.itg tr:not([hidden]):has(>td) {
    display:grid !important; grid-template-columns:repeat(2,minmax(0,1fr)); padding:10px;
    background:var(--ehx-layer-2) !important; border:1px solid var(--ehx-border);
    border-radius:var(--ehx-radius); margin-bottom:8px;
  }
  #s.stuffbox table.itg tr:has(>th):not(:has(a)) {display:none !important;}
  #s.stuffbox table.itg td.itd {
    width:auto !important; min-width:0 !important; white-space:normal !important; overflow-wrap:anywhere;
    padding:4px !important; text-align:left !important; background:transparent !important; border:0 !important;
  }
  #s.stuffbox table.itg td.itd:nth-child(2) {grid-column:1/-1; grid-row:1; font-weight:600;}
  #s.stuffbox table.itg td.itd:nth-child(5) {grid-column:1/-1; color:var(--ehx-primary); font-weight:600;}
  #s.stuffbox input {max-width:100%; box-sizing:border-box;}
}
@media (max-width:650px){
  #b.stuffbox > #t {grid-template-columns:minmax(0,1fr);}
  #b.stuffbox #b2 img { max-height:170px; }
  #t.stuffbox > .d1 :is(.d4,.d5) {display:block;}
  #t.stuffbox > .d1 :is(.d2,.d6) {text-align:center;}
  #b.stuffbox > form > table, #b.stuffbox > form > table > tbody,
  #b.stuffbox > form > table tr, #b.stuffbox > form > table td:is(.l,.r,.b) {
    display:block !important; width:100% !important; box-sizing:border-box;
  }
  #b.stuffbox > form > table :is(td,tr,div,p,input,textarea,select) {
    min-width:0 !important; max-width:100% !important; white-space:normal !important;
    overflow-wrap:anywhere; box-sizing:border-box;
  }
}
`,U_=`
.stuffbox[data-ehx-overview] {
  font-variant-numeric: tabular-nums;
  text-align: left;
  overflow: visible;
  container-type: inline-size;
}
.stuffbox[data-ehx-overview] > div,
.stuffbox[data-ehx-overview] table {
  max-width: 100% !important;
  min-width: 0 !important;
  box-sizing: border-box;
}
.stuffbox[data-ehx-overview] :is(h1,h2,p) {
  overflow-wrap: anywhere;
}
.stuffbox[data-ehx-overview] > h1 {
  font-size: 19px !important;
  text-align: left !important;
  padding-bottom: 12px !important;
}
.stuffbox[data-ehx-overview] p {
  line-height: 1.6;
  margin: 8px 0 !important;
}
.stuffbox[data-ehx-overview="home"] {
  max-width: 1380px;
  padding: clamp(8px, 1.4vw, 18px) !important;
}
.ehx-home-dashboard {
  display: grid;
  grid-template-columns: minmax(0, 1fr) minmax(0, 1.08fr);
  gap: 12px;
  width: 100% !important;
  margin: 0 !important;
}
.ehx-home-section {
  min-width: 0;
  padding: 14px 16px;
  background: var(--ehx-card);
  border: 1px solid var(--ehx-border);
  border-radius: var(--ehx-radius);
  --ehx-section: var(--ehx-status-info);
}
.ehx-home-section:not(.ehx-home-income) { grid-column: 1 / -1; }
.ehx-home-account { display: grid; align-content: start; gap: 10px; min-width: 0; }
.ehx-home-dashboard .ehx-home-section > h2 {
  display: flex;
  gap: 8px;
  align-items: center;
  font-size: 15px !important;
  letter-spacing: -.015em;
  font-weight: 650;
  padding: 0 !important;
  border: none !important;
  margin: 0 0 10px !important;
}
.ehx-home-section > h2::before {
  content: "";
  width: 8px;
  height: 8px;
  background: var(--ehx-section);
  border-radius: 50%;
}
.ehx-home-dashboard .homebox {
  padding: 0 !important;
  width: 100% !important;
  margin: 0 !important;
  max-width: none;
  border: 0 !important;
  background: transparent !important;
  text-align: left !important;
  overflow-wrap: anywhere;
  border-radius: 0 !important;
}
.ehx-home-dashboard .homebox > div,
.ehx-home-dashboard .homebox p {
  max-width: 100% !important;
  width: auto !important;
  text-align: left !important;
  margin: 5px 0 !important;
  line-height: 1.45;
}
.ehx-home-dashboard .homebox table {
  width: 100% !important;
  margin: 0 !important;
  float: none !important;
}
.ehx-home-dashboard .homebox td {
  width: auto !important;
  padding: 5px 7px !important;
  background: transparent !important;
  border: none !important;
  overflow-wrap: anywhere;
  color: var(--ehx-foreground) !important;
}
.ehx-home-dashboard .homebox td:first-child {
  text-align: left !important;
}
.ehx-home-dashboard .homebox td:last-child {
  text-align: right !important;
}
.ehx-home-tracker {
  --ehx-section: var(--ehx-status-good);
  background: linear-gradient(110deg, color-mix(in srgb,var(--ehx-section) 7%,var(--ehx-card)),var(--ehx-card) 60%);
}
.ehx-home-metrics {
  display: grid;
  grid-template-columns: repeat(6,minmax(0,1fr));
  gap: 8px;
  margin: 0 0 10px;
}
.ehx-home-metrics > div {
  padding: 8px 10px;
  min-width: 0;
  border-radius: calc(var(--ehx-radius) * .75);
  background: var(--ehx-layer-2);
}
.ehx-home-metrics dt {
  color: var(--ehx-muted-foreground);
  font-size: 12px;
}
.ehx-home-metrics dd {
  margin: 1px 0 0;
  color: var(--ehx-foreground);
  font-size: clamp(15px,1.5cqw,20px);
  font-weight: 650;
  letter-spacing: -.02em;
}
.ehx-home-tracker .homebox {
  display: flex;
  flex-wrap: wrap;
  gap: 4px 14px;
  align-items: center;
  font-size: 12px;
}
.ehx-home-tracker .homebox > dl { flex: 1 1 100%; }
.ehx-home-tracker .homebox > form { margin-inline-start: auto; }
.ehx-home-tracker .homebox > p { flex: 1 1 260px; }
.ehx-home-quota .homebox p:has(strong,.ehx-unit-note) {
  background: var(--ehx-layer-2);
  padding: 7px 10px;
  border-radius: calc(var(--ehx-radius) * .7);
}
.ehx-home-quota .ehx-unit-note {
  color: color-mix(in srgb, var(--ehx-status-info) 42%, var(--ehx-foreground));
  font-size: 12px;
  font-weight: 600;
  margin-top: 4px;
}
.ehx-home-rank {
  --ehx-section: var(--ehx-status-warn);
  background: transparent;
  display: flex;
  gap: 14px;
  align-items: center;
  padding: 9px 14px;
}
.ehx-home-dashboard .ehx-home-rank > h2 { flex: 0 0 auto; margin: 0 !important; }
.ehx-home-dashboard .ehx-home-rank .homebox { min-width: 0; }
.ehx-home-rank .homebox td:last-child { font-size: 12px; }
.ehx-home-rank .homebox td:empty { display: none; }
.ehx-home-income {
  --ehx-section: var(--ehx-status-good);
  display: flex;
  flex-direction: column;
  background: linear-gradient(165deg, color-mix(in srgb,var(--ehx-section) 8%,var(--ehx-card)),var(--ehx-card) 60%);
}
.ehx-home-income .homebox { flex: 1; display: flex; flex-direction: column; }
.ehx-home-income .homebox table { flex: 1; }
.ehx-home-income .homebox td:first-child { font-weight: 600; }
.ehx-home-income .homebox td:last-child { font-size: 12px; }
.ehx-home-income .homebox tr + tr td {
  border-top: 1px solid var(--ehx-border) !important;
}
.ehx-home-income .homebox td { padding: 10px 0 !important; }
.ehx-home-power .homebox > table > tbody > tr {
  display: grid;
  grid-template-columns: minmax(115px,.66fr) 1fr 1fr;
  gap: 14px;
  align-items: start;
}
.ehx-home-power .homebox > table > tbody > tr > td:first-child {
  background: var(--ehx-layer-2) !important;
  align-self: stretch;
  display: grid;
  place-content: center;
  text-align: center !important;
  border-radius: var(--ehx-radius);
}
.ehx-home-power .homebox td > div:last-child {
  font-size: 30px;
  font-weight: 650;
  color: var(--ehx-foreground);
}
.ehx-home-power .homebox td table td {
  font-size: 12px;
  padding: 3px 8px !important;
}
.ehx-home-power .homebox td table tr:nth-child(odd) td { background:var(--ehx-layer-1) !important; }
.ehx-home-power .homebox td table td:last-child { font-weight: 650; }
.ehx-gallery-report .ehx-report-head {
  display:flex; align-items:center; justify-content:space-between; gap:16px; margin-bottom:16px;
}
.ehx-gallery-report .ehx-report-head :is(#gn,.ehx-report-title) {
  font-size:18px !important; line-height:1.4; padding:0 !important; margin:0 !important;
  text-align:left; border:none !important; min-width:0; width:auto !important;
}
.ehx-gallery-report .ehx-report-head :is(#gn,.ehx-report-title) a { color:var(--ehx-foreground) !important; }
.ehx-gallery-report .ehx-report-head > a {
  flex:none; background:var(--ehx-layer-2); border:1px solid var(--ehx-control-border);
  border-radius:var(--ehx-radius); padding:8px 12px; font-weight:600;
}
.ehx-gallery-report .ehx-report-head > a:is(:hover,:focus-visible) {
  background:var(--ehx-layer-3); border-color:var(--ehx-ring);
}
.ehx-report-ranks { display:grid; grid-template-columns: minmax(0,1fr) minmax(0,2fr); gap:12px; }
.ehx-report-visits {
  display:grid; align-content:center; gap:6px; padding:18px;
  background:linear-gradient(115deg,color-mix(in srgb,#388df4 16%,var(--ehx-layer-2)),var(--ehx-layer-2));
  border:1px solid var(--ehx-border); border-radius:var(--ehx-radius);
  font-size:14px; color:var(--ehx-muted-foreground);
}
.ehx-report-visits b { font-size:clamp(24px,4cqi,36px); color:var(--ehx-foreground); }
.ehx-gallery-report .ehx-report-ranks table {
  width:100% !important; margin:0 !important; border-collapse:separate !important; border-spacing:0;
  background:var(--ehx-layer-2); border-radius:var(--ehx-radius); overflow:hidden;
}
.ehx-gallery-report .ehx-report-ranks table :is(td,th) {
  border:0 !important; padding:6px 14px; line-height:1.35; font-size:13px;
  color:var(--ehx-foreground); font-style:normal !important;
}
.ehx-gallery-report .ehx-report-ranks table th { background:var(--ehx-layer-3); }
.ehx-gallery-report .ehx-report-ranks table td[colspan="3"] { color:var(--ehx-muted-foreground); }
.ehx-gallery-report .ehx-report-ranks table tr:hover td { background:var(--ehx-layer-3); }
.stuffbox.ehx-gallery-report #graphs { align-items:stretch; }
@container (max-width:640px) {
  .ehx-gallery-report .ehx-report-head { flex-direction:column; align-items:start; gap:8px; }
  .ehx-report-ranks { grid-template-columns:minmax(0,1fr); }
  .ehx-report-visits { display:flex; align-items:center; justify-content:space-between; padding:10px 14px; }
  .ehx-gallery-report .ehx-report-ranks table :is(td,th) { padding:6px; }
}
.ehx-stats-chart {
  min-width: 0;
  padding: clamp(10px, 2vw, 16px);
  border: 1px solid color-mix(in srgb, var(--ehx-primary) 12%, var(--ehx-border));
  background: var(--ehx-layer-2);
  border-radius: var(--ehx-radius);
}
.stuffbox .ehx-stats-heading {
  margin: 0 0 10px !important;
  padding: 0 !important;
  border: none !important;
  font-size: 15px !important;
}
.ehx-home-dashboard .homebox :is(input[type="submit"],button[type="submit"]) {
  width: auto !important;
  min-width: min(120px, 100%);
  max-width: 100%;
  height: auto !important;
  min-height: 34px;
  box-sizing: border-box;
  padding: 7px 14px !important;
  line-height: 18px !important;
  text-align: center;
  white-space: normal;
}
.ehx-home-dashboard td .ehx-unit-note { text-wrap: balance; }
.ehx-unit-note {
  display: block;
  color: var(--ehx-muted-foreground);
  font-size: 11px;
  font-weight: 400;
}
.ehx-gp-total {
  display: flex;
  align-items: baseline;
  flex-wrap: wrap;
  gap: 2px 12px;
  text-align: left;
  margin-bottom: 10px;
}
.ehx-gp-total b { font-size: 25px; letter-spacing: -.025em; }
.ehx-gp-total small { font-size: 11px; color: var(--ehx-muted-foreground); }
.ehx-gp-share {
  display: block;
  margin-top: 2px;
  font-size: 11px;
  color: var(--ehx-muted-foreground);
  font-weight: 400;
}
.ehx-gp-share::before {
  content: "";
  display: inline-block;
  width: min(58%, 165px);
  height: 5px;
  vertical-align: middle;
  border-radius: 3px;
  margin-inline-end: 8px;
  background: linear-gradient(to right, var(--ehx-section) var(--ehx-share), var(--ehx-border) var(--ehx-share));
}
.ehx-report-scroll {
  min-width: 0;
  max-width: 100%;
  overflow: auto;
  scrollbar-width: thin;
  overscroll-behavior-x: contain;
}

.stuffbox[data-ehx-overview] #graphs {
  --ehx-views: color-mix(in srgb, #388df4 80%, var(--ehx-foreground));
  --ehx-hits: color-mix(in srgb, #13b896 84%, var(--ehx-foreground));
  display: grid;
  grid-template-columns: minmax(0, 1.75fr) minmax(0, 1fr);
  gap: 12px;
}
.stuffbox[data-ehx-overview] #graphs > div {
  width: auto !important;
  margin: 0 !important;
  float: none !important;
  min-width: 0;
}
.stuffbox[data-ehx-overview] #graphs > div:first-child {
  grid-column: 1 / -1;
}
.ehx-stats-chart {
  box-sizing: border-box;
  height: 100%;
  text-align: left;
}
.ehx-stats-summary {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 8px;
  margin-bottom: 12px;
}
.ehx-stats-summary:empty { display: none; }
.ehx-stats-heading {
  display: flex;
  align-items: center;
  justify-content: space-between;
  flex-wrap: wrap;
  gap: 5px;
}
.ehx-stats-ratio {
  border-radius: var(--ehx-radius);
  background: var(--ehx-layer-3, var(--ehx-secondary));
  color: var(--ehx-foreground);
  font-size: 11px;
  font-weight: 500;
  padding: 3px 7px;
}
.ehx-stats-stat {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(min(100%, 132px), 1fr));
  align-content: start;
  background: var(--ehx-layer-3);
  padding: 8px 10px;
  border-radius: calc(var(--ehx-radius) * .75);
  border-inline-start: 3px solid var(--ehx-views);
  font-size: 12px;
  overflow-wrap: anywhere;
}
.ehx-stats-stat:nth-child(2) { border-color: var(--ehx-hits); }
.ehx-stats-stat span, .ehx-stats-stat b { grid-column: 1 / -1; }
.ehx-stats-stat b { font-size: 18px; }
.ehx-stats-stat small {
  color: color-mix(in srgb, var(--ehx-foreground) 70%, var(--ehx-muted-foreground));
  font-size: 11px;
}
.ehx-stats-value {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 6px 14px;
  margin-bottom: 12px;
  font-size: 12px;
}
.ehx-stats-value > span::before {
  content: "";
  display: inline-block;
  margin-right: 5px;
  border-radius: 2px;
  width: 9px;
  height: 9px;
  background: var(--ehx-views);
}
.ehx-stats-value > span:last-child::before { background: var(--ehx-hits); }
.ehx-stats-columns {
  height: 132px;
  display: flex;
  background: repeating-linear-gradient(to top, var(--ehx-border) 0 1px, transparent 1px 25%) var(--ehx-layer-1);
  border-radius: calc(var(--ehx-radius) * .65);
  overflow: hidden;
  cursor: crosshair;
  touch-action: pan-y;
}
.ehx-stats-columns:focus-visible {
  outline: 2px solid var(--ehx-ring, var(--ehx-foreground));
  outline-offset: 3px;
}
.ehx-stats-column {
  display: flex;
  flex: 1 1 0;
  justify-content: center;
  align-items: flex-end;
  gap: min(2px, 0.18cqw);
  opacity: .8;
}
.ehx-stats-column[data-current] {
  background: var(--ehx-layer-3, color-mix(in srgb, var(--ehx-foreground) 9%, transparent));
  opacity: 1;
}
.ehx-stats-column i {
  width: min(38%, 21px);
  background: var(--ehx-views);
  border-radius: 3px 3px 0 0;
}
.ehx-stats-column i:last-child { background: var(--ehx-hits); }
.ehx-stats-axis {
  display: flex;
  justify-content: space-between;
  margin: 5px 0;
  font-size: 11px;
  color: var(--ehx-muted-foreground);
}
.ehx-stats-data summary {
  color: var(--ehx-link);
  cursor: pointer;
  width: fit-content;
  font-size: 12px;
}
.ehx-stats-data table {
  width: 100% !important;
  margin: 10px 0 !important;
}
.ehx-stats-data tr:has(.stdb), .ehx-stats-data tr:has(td:only-child:empty) {
  display: none;
}
.ehx-stats-data td {
  background-color: var(--ehx-layer-1) !important;
  white-space: nowrap;
  text-align: right;
  padding: 5px 8px !important;
  font-size: 12px !important;
}
.ehx-stats-data td.stdk, .ehx-stats-data td:first-child {
  background-color: var(--ehx-layer-3) !important;
}
.ehx-stats-data td:first-child {
  position: sticky;
  left: 0;
  text-align: left;
}
#graphs .ehx-chart-bar {
  display: inline-block;
  width: 7px;
  height: var(--bar-height);
  background: var(--ehx-views);
}
#graphs .ehx-chart-bar[data-series="h"] { background: var(--ehx-hits); }

.stuffbox[data-ehx-overview="hentaiathome"] > div {
  width: auto !important;
  margin: 10px auto !important;
  text-align: left !important;
  overflow-wrap: anywhere;
}
.stuffbox[data-ehx-overview="hentaiathome"] > div > table,
.stuffbox[data-ehx-overview="hentaiathome"] .ehx-report-scroll table {
  border-collapse: separate;
  border-spacing: 0;
  border: 1px solid var(--ehx-border);
  border-radius: var(--ehx-radius);
  background: var(--ehx-background);
  width: 100% !important;
}
.stuffbox[data-ehx-overview="hentaiathome"] th {
  padding: 8px 10px !important;
  background: var(--ehx-secondary);
  color: var(--ehx-foreground);
  text-align: left;
}
.stuffbox[data-ehx-overview="hentaiathome"] > div > table td:last-child {
  font: 12px/1.5 ui-monospace, monospace;
  user-select: all;
  word-break: break-all;
}
.stuffbox[data-ehx-overview="hentaiathome"] table#hathstats :is(th,td) {
  text-align: right;
  white-space: nowrap;
  text-transform: none;
}
.stuffbox[data-ehx-overview="hentaiathome"] table#hathstats :is(th,td):first-child {
  text-align: left;
  white-space: normal;
  overflow-wrap: normal;
  min-width: 95px;
  font-weight: 600;
}
table#hathstats :is(th[colspan="3"],td:nth-child(3)) {
  text-align: center !important;
}
table#hathstats td:nth-child(3) {
  width: 1%;
  padding-inline: 0 !important;
  color: var(--ehx-muted-foreground);
}
table#hathstats td:nth-child(4) { text-align: left !important; }
table#hathstats tr:last-child > td { background: var(--ehx-secondary); }
@container (max-width: 715px) {
  .stuffbox[data-ehx-overview] #graphs { grid-template-columns: minmax(0, 1fr); }
  .ehx-home-power .homebox > table > tbody > tr { grid-template-columns: 1fr 1fr; gap: 6px; }
  .ehx-home-power .homebox > table > tbody > tr > td:first-child { grid-column: 1 / -1; }
}
@container (max-width: 990px) {
  .ehx-home-metrics { grid-template-columns:repeat(3,minmax(0,1fr)); }
}
@container (max-width: 810px) {
  .ehx-home-dashboard { grid-template-columns:minmax(0,1fr); }
}
@container (max-width: 520px) {
  .ehx-home-power .homebox > table > tbody > tr { grid-template-columns: minmax(0, 1fr); }
  .ehx-home-metrics { grid-template-columns:repeat(2,minmax(0,1fr)); }
  .ehx-home-section { padding: 10px; }
  .ehx-home-rank { display:block; }
  .ehx-home-tracker .homebox > form { margin-inline-start: 0; }
}
`,j_=`
body .logbox { background-color: var(--ehx-layer-1) !important; }
body .logbox th { background-color: var(--ehx-layer-3) !important; }
.stuffbox:has(table[data-ehx-records=perks]) > h1 + div:not(.ehx-record-tools) {
  padding: 10px 14px;
  background-color: var(--ehx-layer-2);
  border-radius: var(--ehx-radius);
  text-align: left;
  line-height: 1.5;
}
.stuffbox:has(table[data-ehx-records=perks]) > h1 + div p { margin: 4px 0; }
.stuffbox:has(table[data-ehx-records=perks]) > h1 + div p:last-child span {
  border-radius: calc(var(--ehx-radius) * .65);
  background-color: var(--ehx-layer-3);
  color: var(--ehx-foreground) !important;
  font-weight: 650;
  padding: 2px 6px;
}
.ehx-record-tools, .ehx-record-groups {
  display: flex;
  align-items: center;
  gap: 8px;
  flex-wrap: wrap;
}
.ehx-record-tools {
  margin: 8px 0 12px;
  padding: 9px 10px;
  border-radius: var(--ehx-radius);
  background-color: var(--ehx-layer-2);
  text-align: left;
  font-variant-numeric: tabular-nums;
}
.ehx-record-tools strong { font-size: 15px; margin-right: 4px; }
.ehx-record-tools output {
  background: var(--ehx-layer-3);
  border-radius: calc(var(--ehx-radius) * .75);
  padding: 4px 8px;
  color: var(--ehx-foreground);
  font-size: 12px;
  margin-left: auto;
  overflow-wrap: anywhere;
}
.ehx-record-tools input[type=search] {
  flex: 1 1 170px;
  width: 100% !important;
  max-width: 320px;
  min-width: 0;
  height: 32px;
}
.ehx-record-groups {
  gap: 2px;
  padding: 3px;
  background: var(--ehx-secondary);
  border-radius: var(--ehx-radius);
}
.ehx-record-groups button[type=button] {
  min-height: 26px !important;
  padding: 3px 9px !important;
  font-size: 12px !important;
  color: var(--ehx-muted-foreground) !important;
  background: transparent !important;
  border: none !important;
  box-shadow: none !important;
  border-radius: calc(var(--ehx-radius) - 2px);
}
.ehx-record-groups button[type=button]:hover {
  color: var(--ehx-foreground) !important;
}
.ehx-record-groups button[type=button][aria-pressed=true] {
  background: var(--ehx-card) !important;
  color: var(--ehx-foreground) !important;
  box-shadow: 0 1px 3px rgb(0 0 0 / 12%) !important;
}
.ehx-karma-total {
  margin-left: auto;
  padding: 4px 10px;
  color: var(--ehx-foreground);
  border-radius: var(--ehx-radius);
  background: var(--ehx-layer-3, var(--ehx-secondary));
  font-weight: 600;
}
.ehx-record-empty {
  display: grid;
  gap: 4px;
  padding: 28px 12px;
  border: 1px dashed var(--ehx-border);
  border-radius: var(--ehx-radius);
  background: var(--ehx-layer-2);
  color: color-mix(in srgb, var(--ehx-foreground) 65%, var(--ehx-muted-foreground));
  text-align: center;
}
.ehx-record-empty strong { font-size: 15px; color: var(--ehx-foreground); }
.ehx-record-empty[hidden], table[data-ehx-empty], table[data-ehx-records] tr[data-ehx-filtered] { display: none !important; }
table[data-ehx-records] {
  width: 100% !important;
  max-width: 100%;
  margin: 0 auto !important;
  border-collapse: separate !important;
  border-spacing: 0;
  border: 1px solid var(--ehx-border) !important;
  border-radius: var(--ehx-radius);
  overflow: hidden;
  font-size: 13px;
  font-variant-numeric: tabular-nums;
  --ehx-record-fill: var(--ehx-layer-2);
}
table[data-ehx-records] tr:nth-child(even of tr:has(td):not([data-ehx-filtered])) {
  --ehx-record-fill: color-mix(in srgb, var(--ehx-layer-2) 55%, var(--ehx-layer-1));
}
table[data-ehx-records] tr:has(td):not([data-ehx-filtered]):is(:hover,:focus-within) {
  --ehx-record-fill: var(--ehx-layer-3);
}
table[data-ehx-records] tr > :is(th, td) {
  border: none !important;
  padding: 7px 10px !important;
  text-align: left !important;
  vertical-align: middle;
  background-color: var(--ehx-record-fill) !important;
  color: var(--ehx-foreground) !important;
  overflow-wrap: anywhere;
}
table[data-ehx-records] tr > th {
  background-color: var(--ehx-layer-3) !important;
  color: var(--ehx-foreground) !important;
  font-size: 11px;
  letter-spacing: .04em;
  text-transform: uppercase;
}
table[data-ehx-records] tr + tr > td {
  border-top: 1px solid color-mix(in srgb, var(--ehx-border) 55%, transparent) !important;
}
table[data-ehx-records] tr[data-ehx-new-day] > td { border-top: 2px solid var(--ehx-border) !important; }
table[data-ehx-records]:not([data-ehx-records=perks]) tr > :first-child {
  width: 150px !important;
  color: color-mix(in srgb, var(--ehx-foreground) 65%, var(--ehx-muted-foreground)) !important;
}
table[data-ehx-records]:not([data-ehx-records=perks]) tr > :nth-child(2) {
  width: 112px !important;
  text-align: right !important;
  font-weight: 600;
}
table[data-ehx-records] tr[data-ehx-group=gain] > td:nth-child(2) { --ehx-delta: var(--ehx-status-good); }
table[data-ehx-records] tr[data-ehx-group=loss] > td:nth-child(2) { --ehx-delta: var(--ehx-status-bad); }
table[data-ehx-records]:not([data-ehx-records=perks]) tr[data-ehx-group] > td:nth-child(2),
table[data-ehx-records]:not([data-ehx-records=perks]) tr[data-ehx-group] > td:nth-child(2) > span {
  color: var(--ehx-delta, var(--ehx-foreground)) !important;
}
table[data-ehx-records] td > div { max-width: 100% !important; width: auto !important; white-space: normal !important; }
table[data-ehx-records=perks] .ehx-perk-details tr > :first-child { font-weight: 600; }
table[data-ehx-records=perks] .ehx-perk-details tr > :last-child { text-align: right !important; font-weight: 600; }
@media (min-width: 681px) {
  table[data-ehx-records=perks] .ehx-perk-details tr > :first-child { width: 20% !important; }
  table[data-ehx-records=perks] .ehx-perk-details tr > :last-child { width: 132px !important; }
}
table[data-ehx-records=perks] td:nth-child(2) > span,
.ehx-perk-status { color: var(--ehx-muted-foreground) !important; font-size: 12px; font-weight: 400; }
table[data-ehx-records=perks] tr[data-ehx-group=owned] td:last-child {
  color: var(--ehx-status-good) !important;
}
table[data-ehx-records=perks] input[type=submit] { margin: 5px 0 0 !important; min-height: 26px; }
@media (max-width: 680px) {
  .ehx-record-tools input[type=search] { max-width: none; }
  table[data-ehx-records], table[data-ehx-records] tbody { display: block; box-sizing: border-box; }
  table[data-ehx-records] tr:has(th) { display: none; }
  table[data-ehx-records] tr:has(td) {
    display: grid;
    grid-template-columns: minmax(0, 1fr) minmax(0, auto);
    gap: 4px 8px;
    padding: 10px;
    background: var(--ehx-record-fill);
  }
  table[data-ehx-records] tr:has(td) + tr { border-top: 1px solid var(--ehx-border); }
  table[data-ehx-records] tbody tr:has(td) > td:nth-child(n) {
    display: block;
    width: auto !important;
    min-width: 0;
    padding: 0 !important;
    border: 0 !important;
    white-space: normal !important;
    background: transparent !important;
  }
  table[data-ehx-records]:not([data-ehx-records=perks]) td:nth-child(n+3),
  table[data-ehx-records=perks] td:nth-child(2) { grid-column: 1 / -1; }
  table[data-ehx-records=perks] .ehx-perk-details td:last-child { grid-column: 2; grid-row: 1; }
}
table[data-ehx-records=perks] {
  max-width:100% !important;
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  grid-auto-flow: row dense;
  gap: 10px;
  border: none !important;
  border-radius: 0;
  overflow: visible;
}
table[data-ehx-records=perks] > :not(.ehx-perk-card, .ehx-perk-details),
table[data-ehx-records=perks] > tbody[hidden] { display: none !important; }
table[data-ehx-records=perks] > .ehx-perk-card,
table[data-ehx-records=perks] > .ehx-perk-card > tr:has(td),
table[data-ehx-records=perks] > .ehx-perk-card > tr:has(td) > td:nth-child(n) {
  display: grid;
  min-width: 0;
  width: auto !important;
  grid-template-columns: minmax(0, 1fr);
  background: transparent !important;
  border: 0 !important;
  padding: 0 !important;
}
.ehx-perk-card button[type=button] {
  display: grid !important;
  grid-template-columns: minmax(0, 1fr) 12px;
  gap: 4px 12px;
  align-content: center;
  min-height: 72px;
  width: 100% !important;
  margin: 0 !important;
  padding: 12px 14px !important;
  box-sizing: border-box;
  text-align: left !important;
  border: 1px solid var(--ehx-control-border) !important;
  border-radius: var(--ehx-radius);
  background: var(--ehx-layer-2) !important;
  color: var(--ehx-foreground) !important;
  white-space: normal !important;
}
.ehx-perk-card button strong {
  font-size: 14px;
  text-align: left;
  justify-self: start;
  overflow-wrap: anywhere;
}
.ehx-perk-card button span {
  font-size: 12px;
  color: var(--ehx-muted-foreground);
  font-weight: 500;
  justify-self: start;
  grid-column: 1;
}
.ehx-perk-card button::after {
  content: '';
  width: 7px;
  height: 7px;
  grid-column: 2;
  grid-row: 1 / 3;
  align-self: center;
  border-right: 2px solid currentColor;
  border-bottom: 2px solid currentColor;
  transform: rotate(45deg);
  color: var(--ehx-muted-foreground);
}
.ehx-perk-card button[type=button]:is(:hover,:focus-visible) {
  background: var(--ehx-layer-3) !important;
  border-color: var(--ehx-ring) !important;
}
.ehx-perk-card button[type=button][aria-expanded=true] {
  border-color: var(--ehx-primary) !important;
  background: var(--ehx-layer-3, var(--ehx-accent)) !important;
}
.ehx-perk-card button[aria-expanded=true]::after { transform: rotate(225deg); }
table[data-ehx-records=perks] > .ehx-perk-details {
  display: table;
  table-layout: fixed;
  width: 100%;
  box-sizing: border-box;
  grid-column: 1 / -1;
  border: 1px solid var(--ehx-border);
  border-radius: var(--ehx-radius);
  overflow: hidden;
}
@media (max-width: 880px) {
  table[data-ehx-records=perks] { grid-template-columns: repeat(2, minmax(0, 1fr)); }
}
@media (max-width: 680px) {
  table[data-ehx-records=perks] > .ehx-perk-details { display: block; }
}
@media (max-width: 520px) {
  table[data-ehx-records=perks] { grid-template-columns: minmax(0, 1fr); gap: 7px; }
  .ehx-perk-card button[type=button] { min-height: 60px; padding: 9px 12px !important; }
}
`,W_=`
.ehx-bounty-post {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 12px;
  width: 100%;
  max-width: 760px;
  margin: 12px auto;
  text-align: left;
  color: var(--ehx-foreground);
  font-size: 13px;
}

.ehx-bounty-post > :is(.ehx-bounty-wide, small, fieldset, div) {
  grid-column: 1 / -1;
}

.ehx-bounty-post > label {
  display: grid;
  gap: 5px;
  min-width: 0;
  font-weight: 500;
}

.ehx-bounty-post > label > :is(input, select, textarea) {
  width: 100%;
  min-width: 0;
  box-sizing: border-box;
  font-variant-numeric: tabular-nums;
}

.ehx-bounty-post textarea {
  resize: vertical;
  min-height: 100px;
  line-height: 1.5;
}

.ehx-bounty-post > small {
  margin-top: -7px;
  color: var(--ehx-muted-foreground);
  font-size: 12px;
}

.ehx-bounty-post fieldset,
.ehx-bounty-post > div {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 8px 16px;
  min-width: 0;
}

.ehx-bounty-post fieldset {
  margin: 0;
  padding: 8px 12px 12px;
  border: 1px solid var(--ehx-border);
  border-radius: var(--ehx-radius);
}

.ehx-bounty-post fieldset label {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  cursor: pointer;
}

.ehx-bounty-post [role="alert"] {
  color: var(--ehx-status-bad);
}

.ehx-bounty-post > div > button {
  margin-inline-start: auto;
  background-color: var(--ehx-primary);
  color: var(--ehx-primary-foreground);
}

@media (max-width: 480px) {
  .ehx-bounty-post {
    grid-template-columns: minmax(0, 1fr);
  }
}
`,K_=`
.ehx-portal-sections, .ehx-directory, .ehx-portal-links {
  display: flex; justify-content: center; gap: 4px; flex-wrap: wrap;
  font-size: 13px; align-items: center;
}
.ehx-portal-sections {
  background: var(--ehx-card); border-bottom: 1px solid var(--ehx-border);
  padding: 5px 10px 0; flex: none;
}
.ehx-portal-sections a {
  display: block; padding: 7px 14px; color: var(--ehx-muted-foreground);
  font-weight: 600; border-bottom: 2px solid transparent;
}
.ehx-portal-sections a[aria-current], .ehx-directory button[aria-pressed=true] {
  color: var(--ehx-foreground); border-color: var(--ehx-primary);
  background: color-mix(in srgb,var(--ehx-primary) 10%,transparent);
}
.ehx-portal-sections a:hover { color: var(--ehx-foreground); text-decoration: none; }
.ehx-directory { margin: 4px 0 12px; }
.ehx-portal .ido:has(.ehx-directory) > h1 {display:none;}
.ehx-portal .ido:has(.ehx-directory) { margin-top:0 !important; padding-top:0 !important; }
.ehx-portal .ido > div.dc[hidden], .ehx-portal .ido:has(.ehx-directory) > hr,
.ehx-portal .dc > .c, .ehx-portal section > div:empty { display: none !important; }
.ehx-portal .ido > .dc:has(.tdo) {
  grid-template-columns: repeat(auto-fit,minmax(min(224px,100%),1fr));
  align-items: start; gap: 10px;
}
.ehx-portal .tdo > p a { color: var(--ehx-primary); }
.ehx-portal .tdo tr:hover { background:var(--ehx-accent); }
.ehx-portal .tdo td { padding-block: 4px; }
.ehx-portal .tdo td.pso { width: 20px; }
.ehx-portal .tdo tr:nth-child(-n+3) .pso { color:var(--ehx-primary) !important; font-weight:700; }
.ehx-portal details > summary {
  cursor: pointer; color: var(--ehx-foreground); font-size: 14px; font-weight: 600;
  padding: 10px 12px; background: var(--ehx-card); border-radius: var(--ehx-radius);
}
.ehx-portal details { margin-bottom: 12px; }
.ehx-portal #newsinner > table > tbody > tr {
  display: grid; grid-template-columns:minmax(0,1fr) minmax(0,2fr); gap: 14px;
}
.ehx-portal #newsinner > table > tbody > tr > td { display: block; width: auto !important; min-width: 0; }
.ehx-portal #newsinner > table { width: 100%; }
.ehx-portal .newstext { line-height: 1.7; overflow-wrap:anywhere; }
.ehx-portal-form textarea { width:100%; min-height:72px; resize:vertical; box-sizing:border-box; }
.ehx-portal-form label:has(textarea) { flex-basis:100%; }
.ehx-portal .ehx-portal-links { gap:3px; margin:auto; }
.ehx-portal .ehx-portal-links a[href] { font-size:12px; padding:5px 8px; }
.ehx-portal [data-ehx-tone=good] {color:var(--ehx-status-good);}
.ehx-portal [data-ehx-tone=bad] {color:var(--ehx-status-bad);}
.ehx-portal[data-page=bounty] table.itg { width:100%; }
.ehx-portal[data-page=bounty] table.itg td { padding:7px; }
.ehx-portal[data-page=bounty] table.itg tr:hover { background:var(--ehx-accent); }
.ehx-portal[data-page=bounty] table.itg td:first-child { white-space:normal; overflow-wrap:anywhere; }
.ehx-portal[data-page=bounty] .ehx-portal-form { background:var(--ehx-background); border-radius:var(--ehx-radius); padding:12px; }
.ehx-portal[data-page=bounty] .ehx-portal-form label:first-child { flex-grow:2; }

@media (max-width:760px) {
  .ehx-portal-sections a { font-size:12px; padding:6px; }
  .ehx-portal #newsinner > table > tbody > tr { grid-template-columns:minmax(0,1fr); }
  .ehx-portal #newsouter { padding:0; }
  .ehx-portal .ehx-portal-links {
    flex-wrap:nowrap; justify-content:flex-start; overflow-x:auto; scrollbar-width:thin;
    padding-bottom:6px;
  }
  .ehx-portal .ehx-portal-links a[href] { flex:none; }
}
`,V_=`
.stuffbox[data-ehx-exchange] {
  container-type: inline-size;
  min-width: 0 !important;
  font-variant-numeric: tabular-nums;
}
.stuffbox[data-ehx-exchange] > .outer {
  display: grid !important;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  align-items: stretch;
  gap: 12px;
  margin: 12px 0 !important;
  width: 100% !important;
  min-width: 0 !important;
  height: auto !important;
  box-sizing: border-box;
}
.stuffbox[data-ehx-exchange] > .outer > div {
  float: none !important;
  margin: 0 !important;
  padding: 12px !important;
  min-width: 0 !important;
  height: auto !important;
  background-color: var(--ehx-layer-2);
  overflow-wrap: anywhere;
}
.stuffbox[data-ehx-exchange] > .outer > div > :is(div,form) {
  float: none !important;
  width: auto !important;
  min-width: 0 !important;
  height: auto !important;
  box-sizing: border-box;
  white-space: normal !important;
}
.stuffbox[data-ehx-exchange] .outer :is(h2,h3) {
  margin: 0 0 8px !important;
  padding: 0 !important;
  border: none !important;
  text-align: left !important;
}
.stuffbox[data-ehx-exchange] .outer > div:has(> div > h3) {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 0 10px;
  align-content: start;
}
.stuffbox[data-ehx-exchange] .outer > div > h2 { grid-column: 1 / -1; }
.stuffbox[data-ehx-exchange] .outer > div > .c:empty { display: none; }
.stuffbox[data-ehx-exchange] .outer table {
  width: 100% !important;
  min-width: 0 !important;
  table-layout: fixed;
  margin: 0 !important;
  background: var(--ehx-layer-1);
  border: 1px solid var(--ehx-border);
  box-sizing: border-box;
  font-size: 12px;
}
.stuffbox[data-ehx-exchange] .outer table :is(td,th) {
  padding: 6px 5px !important;
  border: none;
  white-space: normal !important;
  overflow-wrap: anywhere;
  vertical-align: middle;
  line-height: 1.4;
}
.stuffbox[data-ehx-exchange] .outer table tr:nth-child(even) { background: var(--ehx-layer-2); }
.stuffbox[data-ehx-exchange] .outer table tr:hover,
.stuffbox[data-ehx-exchange] #historytable th { background: var(--ehx-layer-3); }
.stuffbox[data-ehx-exchange] .outer table:not(#historytable) td:first-child { width: 44%; }
.stuffbox[data-ehx-exchange] .outer table:not(#historytable) td:nth-child(2) {
  width: 14px;
  padding-inline: 0 !important;
  text-align: center;
  color: var(--ehx-muted-foreground);
}
.stuffbox[data-ehx-exchange] .outer table:not(#historytable) td:not(:nth-child(2)),
.stuffbox[data-ehx-exchange] #historytable tr > :nth-child(n+4) { text-align: right !important; }
.stuffbox[data-ehx-exchange] #historytable tr > :first-child { width: 12%; }
.stuffbox[data-ehx-exchange] #historytable tr > :last-child { width: 23%; }
.stuffbox[data-ehx-exchange] #historytable td > div {
  width: auto !important;
  height: auto !important;
  overflow: visible !important;
  white-space: normal !important;
}
.stuffbox[data-ehx-exchange] .outer form {
  width: auto !important;
  white-space: normal !important;
  line-height: 2.8;
}
.stuffbox[data-ehx-exchange] .outer form input[type=text] {
  min-width: 0;
  width: 92px !important;
  text-align: right;
  font-variant-numeric: tabular-nums;
}
.stuffbox[data-ehx-exchange] .outer form a {
  display: inline-block;
  padding: 0 10px;
  line-height: 30px;
  border-radius: var(--ehx-radius);
  background: var(--ehx-layer-3);
  border: 1px solid var(--ehx-control-border);
}
.stuffbox[data-ehx-exchange] .outer form a:is(:hover,:focus-visible) { border-color:var(--ehx-ring); }
@container (max-width: 980px) {
  .stuffbox[data-ehx-exchange] > .outer:has(#historytable) {
    grid-template-columns: minmax(0, 1fr);
  }
}
@container (max-width: 760px) {
  .stuffbox[data-ehx-exchange] > .outer {
    grid-template-columns: minmax(0, 1fr);
  }
}
@container (max-width: 500px) {
  .stuffbox[data-ehx-exchange] .outer > div:has(> div > h3) {
    grid-template-columns: minmax(0, 1fr);
    row-gap: 8px;
  }
  .stuffbox[data-ehx-exchange] > .outer > div { padding: 8px !important; }
  .stuffbox[data-ehx-exchange] #historytable tr > :is(th,td) {
    font-size: 11px;
    letter-spacing: normal;
    text-transform: none;
    padding: 6px 2px !important;
  }
  .stuffbox[data-ehx-exchange] #historytable tr > :first-child { width: 36px; }
}
.ehx-market {
  display: grid;
  grid-template-columns: minmax(0, 1fr) minmax(100px, .7fr) minmax(0, 1fr);
  gap: 8px;
  clear: both;
  box-sizing: border-box;
  margin: 12px auto;
  max-width: 100%;
  font-variant-numeric: tabular-nums;
  line-height: 1.4;
  text-align: left;
  color: var(--ehx-foreground);
}
.ehx-market-bid { --ehx-book-color: #10b981; }
.ehx-market-ask { --ehx-book-color: #818cf8; }
.ehx-market-spread { --ehx-book-color: var(--ehx-muted-foreground); }
.ehx-market > div {
  display: grid;
  gap: 3px;
  align-content: center;
  padding: 10px 12px;
  overflow-wrap: anywhere;
  border: 1px solid color-mix(in srgb, var(--ehx-book-color) 45%, var(--ehx-border));
  border-radius: var(--ehx-radius);
  background: color-mix(in srgb, var(--ehx-book-color) 9%, var(--ehx-card));
}
.ehx-market strong {
  font-size: 12px;
  color: color-mix(in srgb, var(--ehx-book-color) 30%, var(--ehx-foreground));
}
.ehx-market b {
  color: var(--ehx-foreground);
  font-size: clamp(14px, 1.5vw, 18px);
}
.ehx-market small { font-size: 12px; }
.ehx-market .ehx-market-warning {
  --ehx-book-color: #f59e0b;
  grid-column: 1 / -1;
  padding-block: 8px;
  border-inline-start: 4px solid var(--ehx-book-color);
  font-size: 12px;
  font-weight: 600;
}
tr:is(.ehx-market-bid, .ehx-market-ask) > td {
  background: color-mix(in srgb, var(--ehx-book-color) 19%, var(--ehx-card)) !important;
  color: var(--ehx-foreground) !important;
  font-weight: 700 !important;
}
tr:is(.ehx-market-bid, .ehx-market-ask) > td:first-child {
  box-shadow: inset 3px 0 var(--ehx-book-color);
}
@media (max-width: 740px) {
  .ehx-market { grid-template-columns: repeat(2, minmax(0, 1fr)); }
  .ehx-market > div { padding: 8px; }
  .ehx-market .ehx-market-spread {
    grid-row: 2;
    grid-column: 1 / -1;
    display: flex;
    flex-wrap: wrap;
    align-items: baseline;
    gap: 6px;
  }
}
@media (max-width: 400px) {
  .ehx-market { grid-template-columns: minmax(0, 1fr); }
}
`,G_=`
dialog.ehx-portal {
  width: min(1160px, 96vw); max-width: 96vw; height: min(840px, 90dvh);
  margin: auto; padding: 0; border: 1px solid var(--ehx-border);
  border-radius: var(--ehx-radius); background: var(--ehx-background);
  color: var(--ehx-foreground); overflow: hidden;
}
dialog.ehx-portal[open] { display: flex; flex-direction: column; }
dialog.ehx-portal::backdrop { background: rgb(0 0 0 / 62%); }
.ehx-portal > header {
  display: flex; gap: 10px; align-items: center; padding: 10px 14px;
  background: var(--ehx-card); border-bottom: 1px solid var(--ehx-border);
}
.ehx-portal > header strong { flex: 1; min-width: 0; overflow: hidden; white-space: nowrap; text-overflow: ellipsis; background:transparent !important; }
.ehx-portal > header a { white-space: nowrap; }
dialog.ehx-portal > header .ehx-portal-action {
  display:inline-grid !important; place-items:center; box-sizing:border-box;
  width:32px !important; min-width:32px !important; height:32px !important;
  padding:0 !important; border:1px solid var(--ehx-control-border) !important;
  border-radius:var(--ehx-radius); background:var(--ehx-layer-1) !important;
  color:var(--ehx-foreground) !important;
}
dialog.ehx-portal > header .ehx-portal-action:is(:hover,:focus-visible) {
  background:var(--ehx-accent) !important;
}
.ehx-action-icon { width:17px; height:17px; stroke:currentColor; stroke-width:2;
  stroke-linecap:round; stroke-linejoin:round; fill:none; pointer-events:none; }
.ehx-portal-links .ehx-new-tab::after { content:"↗"; margin-left:4px; }
.ehx-portal > header button[hidden] { display: none !important; }
.ehx-portal > section { overflow: auto; overscroll-behavior: contain; padding: 12px; flex: 1; line-height: 1.55; }
.ehx-portal > section table { margin-inline: auto; }
.ehx-portal-links { display: flex; flex-wrap: wrap; gap: 6px; justify-content: center; }
.ehx-portal-links > * { display: contents; }
.ehx-portal-links a[href] {
  display: inline-flex; padding: 5px 10px; background: var(--ehx-card);
  border: 1px solid var(--ehx-border); border-radius: var(--ehx-radius);
}
.ehx-portal-links a[href]:hover { background: var(--ehx-accent); }
.ehx-portal-links a[aria-current="page"] {
  border-color: var(--ehx-primary);
  color: var(--ehx-foreground);
  box-shadow: inset 0 -2px var(--ehx-primary);
}
.ehx-portal-form {
  display: flex; flex-wrap: wrap; align-items: flex-end; justify-content: center;
  gap: 10px; padding: 10px 0;
}
.ehx-portal-form label {
  display: grid; gap: 4px; flex: 1 1 130px; min-width: 0;
  color: var(--ehx-muted-foreground); font-size: 12px; text-align: left;
}
.ehx-portal-form :is(input, select) {
  width: 100% !important; height: 34px; min-width: 0; box-sizing: border-box;
  background: var(--ehx-background); color: var(--ehx-foreground);
  border: 1px solid var(--ehx-control-border); border-radius: var(--ehx-radius);
  font-variant-numeric: tabular-nums; padding: 4px 8px;
}
.ehx-portal button {
  min-height: 32px; border-radius: var(--ehx-radius); padding: 5px 10px;
  color: var(--ehx-foreground); background: var(--ehx-secondary);
  border: 1px solid var(--ehx-control-border); cursor: pointer;
}
.ehx-portal button:hover { border-color: var(--ehx-primary); }
.ehx-portal button:disabled { opacity: .6; cursor: wait; }
@media (max-width: 540px) {
  .ehx-portal > header { padding: 8px; gap: 5px; }
  .ehx-portal > section { padding: 6px; }
}
html:has(dialog.ehx-portal[open]) { overflow: hidden; }
`,Te=":where(:not(#ehx-root, #ehx-root *, .ehx-scope, .ehx-scope *, .ehx-tokens, .ehx-tokens *))",Mo=`button${Te}:where(:not(.jscolor, .ehx-hero-star-half, .ehx-cmt-btn, .ehx-sp-btn, .ehx-sp-seg-btn, .ehx-sp-more-btn, .ehx-seg-btn, .ehx-tt-btn, .ehx-tt-toggle, .ehx-tag-copy-btn, .ehx-tag-pop-btn, .ehx-hero-btn, .ehx-gtb-page, .ehx-arch-btn, .ehx-select-trigger, .ehx-select-option))`,Y_=`
/* ==========================================================================
   Base & Typography
   ========================================================================== */

:root {
  --ehx-control-border: color-mix(in srgb, var(--ehx-foreground) 25%, var(--ehx-border));
  --ehx-status-good: #4ade80;
  --ehx-status-bad: #f87171;
  --ehx-status-info: #60a5fa;
  --ehx-status-warn: #fbbf24;
  background-color: var(--ehx-background);
  color: var(--ehx-foreground);
  font-family: var(--ehx-font);
  scrollbar-color: var(--ehx-border) var(--ehx-background);
  scrollbar-width: thin;
}

@supports (color: light-dark(black, white)) {
  :root {
    --ehx-status-good: light-dark(#166534, #4ade80);
    --ehx-status-bad: light-dark(#991b1b, #f87171);
    --ehx-status-info: light-dark(#1e40af, #60a5fa);
    --ehx-status-warn: light-dark(#92400e, #fbbf24);
  }
}

[data-ehx-replaced="1"] {
  display: none !important;
}

body {
  min-width: 0;
  background-image: none;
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

a${Te} {
  color: var(--ehx-link);
  text-decoration: none;
  transition: color 150ms ease, opacity 150ms ease;
}

a${Te}:hover {
  text-decoration: underline;
  text-underline-offset: 3px;
}

hr${Te} {
  border: none;
  border-top: 1px solid var(--ehx-border);
  margin: 14px 0;
}

/* The native PM bitmap embeds the light site's ink color. Keep the link and tooltip. */
body img:is(.ygm,[src$="/ygm.png"]) {
  content:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='18' height='18'/%3E");
  width:18px; height:18px; padding:0; vertical-align:middle;
  background-color:var(--ehx-link);
  mask:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' stroke='black' fill='none' stroke-width='2' stroke-linejoin='round'%3E%3Crect x='2' y='5' width='20' height='14' rx='3'/%3E%3Cpath d='m3 7 9 6 9-6'/%3E%3C/svg%3E") center/contain no-repeat;
}
body a:is(:hover,:focus-visible) img.ygm { background-color:var(--ehx-foreground); }
body :is(.tha,#tagpopup h2):hover { color:var(--ehx-link); }
body :is(.ths,.tha:hover) { background-color:var(--ehx-accent); }
/* Outrank the site's bare form selectors even when its stylesheet loads late.
   Specific control styles below still own their active colors. */
body :is(input,select,option,optgroup,textarea)${Te} {
  color: var(--ehx-foreground);
  background-color: var(--ehx-background);
}
body input[type="image"]${Te} { background-color: transparent; }
body :is(input,select,textarea,button)${Te}:focus-visible {
  outline: 2px solid var(--ehx-ring);
  outline-offset: 2px;
}

input${Te}:not([type="checkbox"]):not([type="radio"]):not([type="submit"]):not([type="button"]):not([type="reset"]):not([type="image"]):not([type="file"]),
select${Te},
textarea${Te} {
  background-color: var(--ehx-background);
  color: var(--ehx-foreground);
  border: 1px solid var(--ehx-control-border);
  border-radius: var(--ehx-radius);
  font-family: var(--ehx-font);
  font-size: 13px;
  margin: 0;
  top: 0;
  padding: 6px 10px;
  box-sizing: border-box;
  transition: border-color 150ms ease, box-shadow 150ms ease, background-color 150ms ease;
}

input[type="file"]${Te} {
  color: var(--ehx-foreground);
  background-color: transparent;
  font-family: var(--ehx-font);
  font-size: 12px;
}

input[type="file"]${Te}::file-selector-button {
  background-color: var(--ehx-secondary);
  color: var(--ehx-foreground);
  border: 1px solid var(--ehx-control-border);
  border-radius: var(--ehx-radius);
  padding: 5px 12px;
  margin-right: 10px;
  cursor: pointer;
  font-family: var(--ehx-font);
  font-size: 12px;
  font-weight: 500;
  transition: background-color 150ms ease, border-color 150ms ease;
}

input[type="file"]${Te}:enabled::file-selector-button:hover {
  background-color: var(--ehx-accent);
  color: var(--ehx-accent-foreground);
  border-color: var(--ehx-ring);
}
input[type="file"]${Te}:disabled::file-selector-button {
  color: var(--ehx-muted-foreground);
  cursor: not-allowed;
}

select${Te} {
  appearance: none;
  -webkit-appearance: none;
  padding: 6px 28px 6px 10px;
  background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='12' height='12' viewBox='0 0 24 24' fill='none' stroke='%23a1a1aa' stroke-width='2.2' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpath d='m6 9 6 6 6-6'/%3E%3C/svg%3E");
  background-repeat: no-repeat;
  background-position: right 8px center;
  background-size: 12px 12px;
  cursor: pointer;
}

body :is(option,optgroup)${Te} {
  background-color: var(--ehx-popover);
  color: var(--ehx-popover-foreground);
}
body :is(option,optgroup)${Te}:disabled {
  color: var(--ehx-muted-foreground);
}

input${Te}:not([type="checkbox"]):not([type="radio"]):not([type="submit"]):not([type="button"]):not([type="reset"]):not([type="image"]):not([type="file"]):hover,
select${Te}:hover,
textarea${Te}:hover {
  border-color: var(--ehx-ring) !important;
  background-color: var(--ehx-background) !important;
}

input${Te}:not([type="checkbox"]):not([type="radio"]):not([type="submit"]):not([type="button"]):not([type="reset"]):not([type="image"]):not([type="file"]):focus,
select${Te}:focus,
textarea${Te}:focus {
  border-color: var(--ehx-ring) !important;
  background-color: var(--ehx-background) !important;
  box-shadow: 0 0 0 2px color-mix(in srgb, var(--ehx-ring) 25%, transparent);
}

input${Te}:disabled,
select${Te}:disabled,
textarea${Te}:disabled {
  -webkit-text-fill-color: currentColor !important;
  opacity: 0.8;
  cursor: not-allowed;
}

body input${Te}::placeholder,
body textarea${Te}::placeholder,
body .ehx-scope :is(input,textarea)::placeholder {
  color: var(--ehx-muted-foreground) !important;
  -webkit-text-fill-color: var(--ehx-muted-foreground) !important;
  opacity: 1;
}
body :is(#searchbox,.searchnav,.ehx-ts-box) input::selection {
  background-color:var(--ehx-primary);
  color:var(--ehx-primary-foreground);
  -webkit-text-fill-color:var(--ehx-primary-foreground);
}

input[type="checkbox"]${Te},
input[type="radio"]${Te} {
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

input[type="checkbox"]${Te} {
  border-radius: 4px;
}

input[type="radio"]${Te} {
  border-radius: 9999px;
}

input[type="checkbox"]${Te}:checked {
  background-color: var(--ehx-primary);
  border-color: var(--ehx-primary);
  background-image: var(--ehx-check);
  background-repeat: no-repeat;
  background-position: center;
  background-size: 12px 12px;
}

input[type="radio"]${Te}:checked {
  border-color: var(--ehx-primary);
  background-image: radial-gradient(circle, var(--ehx-primary) 0 4px, transparent 4.5px);
  background-repeat: no-repeat;
  background-position: center;
}

input[type="checkbox"]${Te}:focus-visible,
input[type="radio"]${Te}:focus-visible {
  box-shadow: 0 0 0 2px color-mix(in srgb, var(--ehx-ring) 35%, transparent);
}

input[type="checkbox"]${Te}:disabled,
input[type="radio"]${Te}:disabled {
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

${Mo},
input[type="submit"]${Te},
input[type="button"]${Te},
input[type="reset"]${Te} {
  background-color: var(--ehx-secondary);
  color: var(--ehx-secondary-foreground);
  border: 1px solid var(--ehx-control-border);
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

${Mo}:enabled:hover,
input[type="submit"]${Te}:enabled:hover,
input[type="button"]${Te}:enabled:hover,
input[type="reset"]${Te}:enabled:hover {
  background-color: var(--ehx-accent) !important;
  color: var(--ehx-accent-foreground) !important;
  border-color: var(--ehx-ring) !important;
}

${Mo}:enabled:active,
input[type="submit"]${Te}:enabled:active,
input[type="button"]${Te}:enabled:active,
input[type="reset"]${Te}:enabled:active {
  background: var(--ehx-accent) !important;
  border-color: var(--ehx-ring) !important;
}

/* Mouse focus also matches the site's !important cream focus background. */
body input:is([type="submit"],[type="button"])${Te}:enabled:focus:not(:active) {
  background-color:var(--ehx-accent) !important;
  color:var(--ehx-accent-foreground) !important;
  border-color:var(--ehx-ring) !important;
}
${Mo}:focus-visible,
input[type="submit"]${Te}:focus-visible,
input[type="reset"]${Te}:focus-visible,
input[type="button"]${Te}:focus-visible {
  background-color: var(--ehx-accent) !important;
  color: var(--ehx-accent-foreground) !important;
  border-color: var(--ehx-ring) !important;
  box-shadow: 0 0 0 2px color-mix(in srgb, var(--ehx-ring) 35%, transparent);
}

${Mo}:disabled,
input[type="submit"]${Te}:disabled,
input[type="button"]${Te}:disabled,
input[type="reset"]${Te}:disabled {
  opacity: 1 !important;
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

@media (max-width: 1050px) {
  body > div.ido, body > .outer, body > .s, body > div:has(+ .logbox) {
    max-width: 100% !important;
    min-width: 0 !important;
    box-sizing: border-box;
    overflow-x: auto;
    scrollbar-width: thin;
  }
  div.ido > div:not([id]):has(> table.itg) {
    max-width: 100%;
    overflow-x: auto;
  }
}
div.dp {
  min-width: 0 !important;
  max-width: 100%;
  box-sizing: border-box;
  white-space: normal;
  overflow-wrap: anywhere;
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
  max-width: 100%;
  display: inline-flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  min-width: 112px;
  height: 32px;
  padding: 0 10px;
  border-radius: var(--ehx-radius);
  border: 1px solid var(--ehx-control-border);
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
  border-color: var(--ehx-ring) !important;
  box-shadow: 0 0 0 2px color-mix(in srgb, var(--ehx-ring) 25%, transparent);
}

button.ehx-select-trigger:disabled {
  color: var(--ehx-muted-foreground);
  border-color: var(--ehx-border);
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
  color:inherit;
}

.ehx-select-menu {
  overflow-wrap: anywhere;
  overscroll-behavior: contain;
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

.ehx-select-menu > [hidden] { display:none !important; }
.ehx-select-menu > input.ehx-select-search {
  position:sticky; top:0; z-index:1; width:100%; min-width:0; box-sizing:border-box;
  margin:0 0 4px; background:var(--ehx-background); font:inherit;
}
.ehx-select-menu:has(.ehx-select-search) { scroll-padding-top:42px; }
.ehx-select-empty { padding:10px; color:var(--ehx-muted-foreground); }
.ehx-select-group {
  padding: 5px 8px 3px;
  font-size: 10px;
  font-weight: 600;
  text-transform: uppercase;
  letter-spacing: 0.04em;
  color: var(--ehx-muted-foreground);
}

button.ehx-select-option {
  white-space: normal;
  height: auto;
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
  color: var(--ehx-muted-foreground) !important;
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
`,X_=`
/* ==========================================================================
   E-Hentai Specific Pages (home, stats, hath, perks, exchange,
   logs, bounty, toplist, news)
   ========================================================================== */

/* Hide empty injected ad slots on E-Hentai */
body > ins {
  display: none !important;
}

/* Shared card containers (.stuffbox, .logbox) */
.stuffbox:not(.jumppop),
.logbox {
  background-color: var(--ehx-card) !important;
  border: 1px solid var(--ehx-border) !important;
  border-radius: var(--ehx-radius) !important;
  color: var(--ehx-foreground) !important;
  max-width: 1120px;
  width: auto !important;
  min-width: 0 !important;
  margin: 14px auto !important;
  padding: clamp(10px, 2vw, 18px) clamp(10px, 2.5vw, 22px) !important;
  box-sizing: border-box;
  font-size: 13px !important;
  line-height: 1.5;
}

/* Limit scrolling to the wide report instead of the entire page. */
.logbox,
.homebox,
#graphs > div,
.stuffbox:has(#hathstats, #hct, .infot, #historytable, table.itg),
.stuffbox .outer > div {
  min-width: 0;
  overflow-x: auto;
  scrollbar-width: thin;
}

.logbox table,
.homebox table,
#graphs table,
#hathstats,
#hct,
#historytable,
div.tdo table {
  font-variant-numeric: tabular-nums;
  border-color: var(--ehx-border) !important;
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

.stuffbox table:not(.itg),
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

.homebox :is(.c1, .c2) {
  background-color: transparent !important;
  border-color: var(--ehx-border) !important;
  padding: 5px 8px !important;
  overflow-wrap: anywhere;
}

.homebox .c1 {
  color: var(--ehx-foreground) !important;
  font-weight: 600;
}

.homebox .c2 {
  color: var(--ehx-muted-foreground) !important;
}

.homebox tr:has(.c1):hover,
.logbox tr:has(td):hover,
#historytable tr:has(td):hover {
  background-color: var(--ehx-accent);
}

/* My Stats (/stats.php) */
#graphs {
  width: auto !important;
  max-width: 100%;
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: 16px;
  margin-top: 12px;
}

#graphs > div > table {
  border-collapse: separate;
  border-spacing: 0;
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

/* Hath Perks (/hathperks.php) */
.stuffbox form + table:not(.itg) > tbody > tr > td,
.stuffbox > div:not(.homebox, #graphs, #torrentinfo) > table:not(.itg) > tbody > tr > td {
  padding: 7px 10px;
  border-bottom: 1px solid color-mix(in srgb, var(--ehx-border) 50%, transparent);
}

/* GP & Hath Exchange (/exchange.php) */
.stuffbox .outer {
  display: flex;
  flex-wrap: wrap;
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
  color: var(--ehx-status-bad) !important;
}

.logbox span[style*="color:green"],
.logbox span[style*="color: green"] {
  color: var(--ehx-status-good) !important;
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
  color: var(--ehx-status-bad) !important;
}

span.scb {
  color: var(--ehx-status-info) !important;
}

span.scg {
  color: var(--ehx-status-good) !important;
}

span.sco {
  color: var(--ehx-status-warn) !important;
}

/* Toplists (/toplist.php) */
.dc:has(.tdo) {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(min(280px, 100%), 1fr));
  width: auto !important;
  max-width: 100%;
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
  min-width: 0;
  height: auto !important;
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
  overflow-wrap: anywhere;
  white-space: normal;
}

td.pso {
  width: 28px;
  color: var(--ehx-muted-foreground) !important;
  font-variant-numeric: tabular-nums;
  text-align: right;
  padding-right: 6px !important;
}

/* News (/news.php) */
#newsouter,
#newsinner,
#botm,
div.newstable,
div.nwo {
  width: auto !important;
  min-width: 0 !important;
  box-sizing: border-box;
  overflow-wrap: anywhere;
}

#newsinner img {
  max-width: 100%;
  height: auto;
}

#newsouter {
  overflow-x: auto;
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
  table-layout: fixed;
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
`,J_=`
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
  border: 1px solid var(--ehx-control-border);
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
`,Z_=`
/* ==========================================================================
   Gallery Detail Page (#gdt, #cdiv, .c1)
   ========================================================================== */

.ehx-content-warning {
  box-sizing:border-box; width:min(600px,calc(100% - 28px)) !important;
  margin:clamp(24px,10vh,110px) auto !important; padding:clamp(18px,4vw,32px) !important;
  color:var(--ehx-foreground); background:var(--ehx-layer-1) !important;
  border:1px solid var(--ehx-border) !important; border-radius:calc(var(--ehx-radius) + 6px);
  box-shadow:var(--ehx-shadow); text-align:left; line-height:1.55;
}
.ehx-content-warning > h1 {
  display:flex; align-items:center; gap:12px; font-size:21px; margin:0 0 16px;
  color:var(--ehx-foreground); padding:0; border:0;
}
.ehx-content-warning > h1::before {
  content:"!"; display:grid; place-items:center; width:36px; height:36px;
  border-radius:50%; color:var(--ehx-status-warn);
  background:color-mix(in srgb,var(--ehx-status-warn) 15%,transparent);
}
.ehx-content-warning > br { display:none; }
.ehx-content-warning > p { margin:8px 0; }
.ehx-content-warning strong { color:var(--ehx-status-warn); }
.ehx-content-warning > p:nth-of-type(2) { color:var(--ehx-muted-foreground); font-size:13px; }
.ehx-content-warning > p:has(a[href*="nw=session"]) {
  display:flex; flex-wrap:wrap; gap:10px; border-top:1px solid var(--ehx-border);
  padding-top:20px; margin-top:22px;
}
.ehx-content-warning > p:has(a[href*="nw=session"]) a {
  flex:1 1 155px; padding:9px; font-weight:600; color:var(--ehx-foreground);
  border:1px solid var(--ehx-control-border); border-radius:var(--ehx-radius); background:var(--ehx-layer-2);
}
.ehx-content-warning > p:has(a[href*="nw=session"]) a:not([href*="nw="]) {
  background:var(--ehx-primary); color:var(--ehx-primary-foreground);
}
.ehx-content-warning > p:last-child { margin:16px 0 0; }
.ehx-content-warning a[href*="nw=always"] { font-size:12px; color:var(--ehx-muted-foreground); }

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
  color: var(--ehx-status-good);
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
  color: var(--ehx-status-bad);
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
    grid-template-columns: minmax(0, 1fr);
    overflow-wrap: anywhere;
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
  border: 1px solid var(--ehx-control-border);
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
  background-color: var(--ehx-background);
  border-color: var(--ehx-control-border);
  color: var(--ehx-muted-foreground);
}

.ehx-hero-btn--muted:is(:hover, :focus-visible) { color: var(--ehx-foreground); }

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
  width: max-content;
  max-width: 100%;
  box-sizing: border-box;
  flex-wrap: wrap;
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
  box-sizing: border-box;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  height: 24px;
  padding: 0 8px;
  border-radius: calc(var(--ehx-radius) - 2px);
  border: 1px solid var(--ehx-control-border);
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
  color: var(--ehx-status-good);
}

.ehx-tag-pop-btn--dn {
  color: var(--ehx-status-bad);
}

.ehx-hero-btn--primary {
  background-color: var(--ehx-primary);
  border-color: var(--ehx-primary);
  color: var(--ehx-primary-foreground);
}

.ehx-hero-btn--ghost {
  background-color: var(--ehx-background);
  color: var(--ehx-foreground);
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
  max-width: 100%;
  overflow-wrap: anywhere;
  box-sizing: border-box;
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
  filter: saturate(1.25);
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
  flex-wrap: wrap;
  justify-content: center;
  min-width: 0;
  max-width: 100%;
  align-items: center;
  gap: 4px;
}

.ehx-gtb-page {
  box-sizing: border-box;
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
  flex-wrap: wrap;
  justify-content: center;
  max-width: 100%;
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

@media (max-width: 760px) {
  body #asm, body #gdt, body div.gtb, body #cdiv {
    min-width: 0 !important;
    max-width: 100% !important;
    box-sizing: border-box;
    overflow-x: auto;
  }
}
div.gm[data-ehx-replaced="1"],
div.gtb[data-ehx-replaced="1"],
#gdo[data-ehx-replaced="1"] {
  display: none;
}
`,Q_={a:"artist",c:"character",co:"cosplayer",f:"female",g:"group",l:"language",m:"male",x:"mixed",mix:"mixed",o:"other",p:"parody",r:"reclass",t:"temp",mis:"temp"},ev=new Set(["artist","character","cosplayer","female","group","language","male","mixed","other","parody","reclass","temp"]),tv={tg:"tag",wk:"weak",tt:"title",ti:"title",up:"uploader",upd:"uploaduid",gd:"gid",cm:"comment",fv:"favnote",fav:"favnote"},nv=new Set(["tag","weak","title","uploader","uploaduid","gid","comment","favnote"]);function Ru(e){const t=e.toLowerCase(),n=Q_[t];return n||(ev.has(t)?t:null)}function Du(e){const t=e.toLowerCase(),n=tv[t];return n||(nv.has(t)?t:null)}function Ou(e){const t=e.trim().toLowerCase();return t===""||t==="tag"||t==="weak"}function rv(e){return e===""?"-":e==="-"?"~":""}function ov(e){let t=e,n=!1;return t.endsWith("$")&&(n=!0,t=t.slice(0,-1)),t.startsWith('"')&&(t=t.slice(1)),t.endsWith('"')&&(t=t.slice(0,-1)),t.endsWith("$")&&(n=!0,t=t.slice(0,-1)),{term:t,exact:n}}function Bu(e){const t=[],n=e.length;let r=0;for(;r<n;){for(;r<n&&/\s/.test(e.charAt(r));)r+=1;if(r>=n)break;const o=r;let a=!1;for(;r<n;){const i=e.charAt(r);if(i==='"')a=!a,r+=1;else{if(!a&&/\s/.test(i))break;r+=1}}t.push({start:o,end:r})}return t}function qu(e){let t="",n=e;n.startsWith("-")?(t="-",n=n.slice(1)):n.startsWith("~")&&(t="~",n=n.slice(1));let r="",o=n.indexOf(":"),a=n.indexOf('"');if(o>0&&(a===-1||o<a)){const c=n.slice(0,o),u=Du(c);u&&(r=u,n=n.slice(o+1))}let i="";if(Ou(r)&&(o=n.indexOf(":"),a=n.indexOf('"'),o>0&&(a===-1||o<a))){const c=n.slice(0,o),u=Ru(c);u&&(i=u,n=n.slice(o+1))}const{term:s,exact:l}=ov(n);return{raw:e,operator:t,qualifier:r,namespace:i,term:s,exact:l}}function Qs(e,t){const n=Math.max(0,Math.min(t,e.length)),o=Bu(e).find(l=>n>=l.start&&n<=l.end)??null;if(!o)return{start:n,end:n,raw:"",operator:"",qualifier:"",query:"",namespace:"",term:"",shouldAutocomplete:!0};const a=qu(e.slice(o.start,o.end)),i=Ou(a.qualifier),s=a.namespace?`${a.namespace}:${a.term}`:a.term;return{start:o.start,end:o.end,raw:a.raw,operator:a.operator,qualifier:a.qualifier,query:s,namespace:a.namespace,term:a.term,shouldAutocomplete:i}}function Wr(e){return Bu(e).map(t=>qu(e.slice(t.start,t.end)))}function Ka(e){const t=e.qualifier?`${e.qualifier}:`:"",n=e.namespace?`${e.namespace}:`:"",r=e.exact?"$":"",a=/\s/.test(e.term)?`"${e.term}${r}"`:`${e.term}${r}`;return`${e.operator}${t}${n}${a}`}function av(e){return e.map(Ka).filter(Boolean).join(" ")}function iv(e,t,n="",r=""){const o=r.trim(),a=e.trim(),i=t.trim(),s=o?`${o}:`:"",l=a?`${a}:`:"",c=i.includes(" ")?`"${i}$"`:`${i}$`;return`${n}${s}${l}${c}`}const Jn={female:"#f472b6",male:"#60a5fa",artist:"#fbbf24",group:"#fbbf24",parody:"#a78bfa",character:"#a78bfa",language:"#34d399",mixed:"#fb923c",cosplayer:"#fb923c",reclass:"#2dd4bf",temp:"#94a3b8",other:"#a1a1aa"};function Va(e){const t=e.trim().toLowerCase().replace(/:$/,"");return!/^[a-z][a-z0-9_-]{0,47}$/.test(t)||t in Object.prototype||t==="prototype"||t==="op-exclude"||t==="op-or"||Du(t)?null:Ru(t)??t}function sv(e,t){return!/^[a-z][a-z0-9_-]{0,47}$/.test(e)||!/^#[a-f0-9]{6}$/i.test(t)?"":`
:is(.gt, .gtl, .gtw):is([id^="td_${e}:"], [title^="${e}:"]),
.ehx-hero-tag[data-ehx-ns="${e}"] {
  border-color: color-mix(in srgb, ${t} 35%, transparent);
  background-color: color-mix(in srgb, ${t} 14%, transparent);
  color: color-mix(in srgb, ${t} 42%, var(--ehx-foreground));
  color: light-dark(
    color-mix(in srgb, ${t} 29%, var(--ehx-foreground)),
    color-mix(in srgb, ${t} 70%, var(--ehx-foreground))
  );
}
`}function lv(e){return Object.entries({...Jn,...e}).map(([t,n])=>sv(t,n)).join(`
`)}const cv=`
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
  background-color: var(--ehx-layer-2) !important;
}
table.itg.glte > tbody > tr:hover > td { background:transparent !important; }
table.itg.glte .gl2e .gl4e { border-color:var(--ehx-border) !important; }
table.itg.glte .glink { color:var(--ehx-foreground) !important; }
table.itg.glte a:hover .glink { color:var(--ehx-link) !important; }

table.itg > tbody > tr > td {
  border: none;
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

.gl2e > div > a {
  min-width: 0;
  flex: 1 1 auto;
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
  max-width: 100%;
  overflow-wrap: anywhere;
  white-space: normal;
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
  color: var(--ehx-status-good);
  text-decoration: none;
  box-sizing: border-box;
  transition: background-color 140ms ease, border-color 140ms ease, color 140ms ease, transform 120ms ease;
}

.gldown > a::before,
.gldown:not(:has(a))::before {
  content: "";
  width: 14px;
  height: 14px;
  background-color: currentColor;
  -webkit-mask: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='black' stroke-width='2.4' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpath d='M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4'/%3E%3Cpolyline points='7 10 12 15 17 10'/%3E%3Cline x1='12' y1='15' x2='12' y2='3'/%3E%3C/svg%3E") center / 14px 14px no-repeat;
  mask: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='black' stroke-width='2.4' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpath d='M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4'/%3E%3Cpolyline points='7 10 12 15 17 10'/%3E%3Cline x1='12' y1='15' x2='12' y2='3'/%3E%3C/svg%3E") center / 14px 14px no-repeat;
}

.gldown > a:is(:hover, :focus-visible) {
  background-color: #10b981;
  border-color: #10b981;
  color: #052e16;
  transform: translateY(-1px);
  text-decoration: none;
}

:is(.gl3e > .gldown, .gldown):not(:has(a)) {
  width: 24px !important;
  height: 24px !important;
  border-radius: 6px;
  border: 1px solid var(--ehx-border);
  background-color: var(--ehx-background) !important;
  color: var(--ehx-muted-foreground);
  box-sizing: border-box;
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

/* Dense list columns can be wider than phones, especially with a long
   uploader name. Keep the table scrollable without widening the page. */
@media (max-width: 760px) {
  table.itg:is(.gltc, .gltm),
  .ido:has(#torrentform) table.itg {
    display: block;
    min-width: 0;
    overflow-x: auto;
    scrollbar-width: thin;
  }

  table.itg > tbody > tr > :is(td, th) {
    padding: 6px;
  }

  /* Extended rows share a grid. Keep the native gallery anchors intact. */
  table.itg.glte,
  table.itg.glte > tbody {
    display:block;
    min-width:0;
    width:100%;
  }
  table.itg.glte > tbody > tr:has(> .gl1e + .gl2e):not([hidden]) {
    display:grid;
    grid-template-columns:min(44%, 200px) minmax(0,1fr);
    gap:10px;
    padding:10px;
    border-bottom:1px solid var(--ehx-border);
  }
  table.itg.glte > tbody > tr > td:is(.gl1e,.gl2e,.glfe) {
    width:auto !important;
    min-width:0;
    padding:0;
    border:0;
  }
  table.itg.glte .gl1e {
    grid-area:1 / 1;
    align-self:start;
  }
  table.itg.glte .gl1e > div,
  table.itg.glte .gl1e > div > a,
  table.itg.glte .gl1e img {
    display:block;
    width:100% !important;
    height:auto !important;
    min-width:0;
    max-height:none;
  }
  table.itg.glte .gl1e img {
    position:static !important;
    margin:0 !important;
  }
  table.itg.glte td.gl2e,
  table.itg.glte td.gl2e > div:has(> .gl3e) {
    display:contents;
  }
  table.itg.glte .gl2e > .ehx-tr-hide-btn {
    grid-area:1 / 1;
    place-self:start end;
    position:static;
    margin:6px;
    box-shadow:0 1px 5px #0006;
  }
  table.itg.glte td.glfe {
    grid-area:1 / 1;
    place-self:start;
    margin:6px;
    z-index:1;
  }
  table.itg.glte td.glfe label.lc {
    display:grid;
    place-items:center;
    background:var(--ehx-background);
    border:1px solid var(--ehx-control-border);
    border-radius:var(--ehx-radius);
    width:28px; height:28px;
    box-sizing:border-box;
  }

  table.itg.glte .gl3e {
    grid-area:1 / 2;
    min-width:0;
    width:auto !important;
    padding:8px 4px !important;
    border:0;
    justify-content:center;
    background:var(--ehx-layer-1);
    border-radius:var(--ehx-radius);
    overflow-wrap:anywhere;
    white-space:normal;
  }
  table.itg.glte .gl3e > div { max-width:100%; }
  table.itg.glte .gl3e .ehx-tr-meta { margin:0; padding:0; max-width:100%; }
  table.itg.glte .gl2e > div > a,
  table.itg.glte .gl4e,
  table.itg.glte .favnote {
    grid-column:1 / -1;
    min-width:0;
    min-height:0 !important;
    max-width:100%;
    white-space:normal;
    overflow-wrap:anywhere;
  }
  table.itg.glte .gl4e {
    padding:0 !important;
    border:0;
  }
  table.itg.glte .gl4e .glink {
    font-size:14px;
    line-height:1.4;
    margin-bottom:5px;
  }
  table.itg.glte .gl4e table {
    width:100%;
    table-layout:fixed;
  }
  table.itg.glte .gl4e td.tc {
    width:72px;
    white-space:normal;
    overflow-wrap:anywhere;
  }
  table.itg.glte .gl4e :is(.gt,.gtl,.gtw) {
    white-space:normal;
  }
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
  grid-template-columns: repeat(auto-fill, minmax(min(250px, 100%), 1fr));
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
  height: auto;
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
  box-sizing: border-box;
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

.gl1t .glink,
.gl5t > * {
  min-width: 0;
  max-width: 100%;
  overflow-wrap: anywhere;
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

/* Use the metadata column for the full category label, including Doujinshi
   and Artist CG, without enlarging compact list or thumbnail badges. */
table.itg.glte .gl3e :is(.glcat, :has(> .cn), .cn) {
  width:100% !important;
  min-width:0;
  box-sizing:border-box;
}
table.itg.glte .gl3e .cn {
  min-height:32px;
  height:auto !important;
  padding:5px 6px;
  font-size:14px;
  font-weight:650;
  line-height:1.35;
  text-align:center;
  white-space:normal;
  overflow-wrap:anywhere;
  border-radius:var(--ehx-radius);
}

/* Tag Pills (.gt, .gtl, .gtw) */
:is(.gt,.gtl,.gtw,.ehx-hero-tag)[data-ehx-bookmarked]::before {
  content:"★";
  color:#fbbf24;
  color:light-dark(#a16207,#fbbf24);
  font:12px/1 system-ui,sans-serif;
  flex:none;
  pointer-events:none;
}
.ehx-hero-tag[data-ehx-bookmarked]::before { margin-inline-end:3px; }
.gt,
.gtl,
.gtw {
  display: inline-flex;
  box-sizing: border-box;
  max-width: 100%;
  overflow-wrap: anywhere;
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

/* The site's .glname rule sets its ink on every descendant, including SVG paths. */
body .glname :is(div:not([class]),table,tbody,tr,td,svg,svg *),
body a .glname :is(div:not([class]),table,tbody,tr,td,svg,svg *) { color:inherit; }
body a:visited .glink { color:var(--ehx-foreground); }
body a:hover .glink { color:var(--ehx-link); }

body button.ehx-tr-hide-btn {
  background:var(--ehx-background);
  border:1px solid var(--ehx-control-border);
  color:var(--ehx-foreground);
  padding:0;
  min-height:28px; border-radius:var(--ehx-radius);
}
body button.ehx-tr-hide-btn:is(:hover,:focus-visible,[aria-pressed="true"]) {
  background:var(--ehx-primary); color:var(--ehx-primary-foreground);
  border-color:var(--ehx-primary);
}

.ehx-tag-copy-btn {
  display: inline-flex;
  box-sizing: border-box;
  flex: none;
  align-self: center;
  vertical-align: middle;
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
  font-size: 0;
  line-height: 0;
  opacity: 0.75;
  cursor: pointer;
  transition: opacity 120ms ease, background-color 120ms ease;
}
.ehx-tag-copy-btn svg { display:block; pointer-events:none; margin:0; }

.gt:hover .ehx-tag-copy-btn,
.gtl:hover .ehx-tag-copy-btn,
.gtw:hover .ehx-tag-copy-btn,
.ehx-hero-tag:hover .ehx-tag-copy-btn,
.ehx-tag-copy-btn:is(:hover, :focus-visible) {
  opacity: 1;
}

.ehx-tag-copy-btn:is(:hover, :focus-visible) {
  background-color: color-mix(in srgb, currentColor 14%, transparent);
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
  color: inherit;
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

`,dv=`
/* My Tags (/mytags) */
#tagset_outer,
#usertags_outer {
  min-width: 0 !important;
  max-width: 100%;
  overflow-x: auto;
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
  border: 1px solid var(--ehx-control-border);
  cursor: pointer;
}
button.jscolor:is(:hover,:focus-visible) { border-color:var(--ehx-ring); }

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

`,uv=`
/* Shared subnavigation for My Home, Bounties and Uploads. */
body #lb {
  width: auto !important;
  min-width: 0 !important;
  height: auto;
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

body #lb > div {
  width: auto;
  float: none;
  background: none;
  border: none;
  height: auto;
  display: inline-flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: 8px;
  align-items: center;
  margin: 0;
  padding: 0;
}

body #lb a {
  display: inline-flex;
  align-items: center;
  min-height: 32px;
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

body #lb a:hover {
  background-color: var(--ehx-accent);
  border-color: var(--ehx-ring);
  text-decoration: none;
}

body #lb a[style*="bold"], body #lb a[data-ehx-upload-current] {
  background-color: var(--ehx-primary);
  color: var(--ehx-primary-foreground);
  border-color: var(--ehx-primary);
}

/* ==========================================================================
   Compact Top Navigation Bar (#nb)
   ========================================================================== */

#nb {
  min-width: 0;
  display: flex;
  flex-wrap: nowrap;
  overflow-x:auto;
  scrollbar-width:thin;
  align-items: center;
  justify-content: safe center;
  gap: 3px 4px;
  width: 100%;
  max-width: none;
  min-height: 42px;
  max-height: none !important;
  height: auto !important;
  margin: 0;
  padding: 5px 12px;
  box-sizing: border-box;
  background-color: var(--ehx-card);
  border-bottom: 1px solid var(--ehx-border);
}

#nb > div {
  display: inline-flex;
  flex-shrink:0;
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
  font-weight: 600;
  line-height: 1.35;
  white-space: nowrap;
  vertical-align: middle;
  text-decoration: none;
  transition: background-color 150ms ease, color 150ms ease, border-color 150ms ease, box-shadow 150ms ease;
}

#nb .ehx-nav-icon {
  display:none; width:17px; height:17px; vertical-align:middle; pointer-events:none;
  fill:none; stroke:currentColor; stroke-width:1.85; stroke-linecap:round; stroke-linejoin:round;
}
:root[data-ehx-nav-mode="both"] #nb .ehx-nav-icon { display:inline-block; margin-right:6px; }
@media (max-width:1640px) {
  :root[data-ehx-nav-mode="both"] #nb a { padding-inline:5px; }
  :root[data-ehx-nav-mode="both"] #nb { column-gap:1px; }
}
:root[data-ehx-nav-mode="icons"] #nb .ehx-nav-icon { display:block; width:18px; height:18px; }
:root[data-ehx-nav-mode="icons"] #nb a:has(.ehx-nav-icon) {
  display:inline-grid; place-items:center; width:36px; height:32px;
  padding:0; font-size:0; box-sizing:border-box;
}
:root[data-ehx-nav-mode="icons"] #nb a:has(.ehx-nav-icon) :not(svg,svg *),
:root[data-ehx-nav-mode="icons"] #nb a:has(.ehx-nav-icon)::after { display:none; }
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
  min-width: 0;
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

#searchbox table.itc .cs[data-disabled="1"] {
  opacity: 1;
  background: var(--ehx-secondary);
  color: var(--ehx-muted-foreground);
  border-color: var(--ehx-border);
  text-shadow: none;
}
#searchbox table.itc .cs[data-disabled="1"]:hover {
  color: var(--ehx-foreground);
  border-color: var(--ehx-primary);
}
.cs:hover {
  filter: brightness(1.08);
}

#searchbox input[name="f_search"],
#f_search {
  flex: 1 1 auto;
  width: auto;
  min-width: min(200px, 100%);
  max-width: none;
  height: 32px;
  padding: 4px 10px;
}

@media (max-width: 560px) {
  #nb {
    flex-wrap: nowrap;
    justify-content: flex-start;
    overflow-x: auto;
    scrollbar-width: thin;
    padding-inline: 6px;
  }

  #nb > div {
    flex-shrink: 0;
  }

  div.ido {
    padding-inline: 8px;
  }

  #searchbox table.itc tbody {
    grid-template-columns: repeat(5, minmax(0, 1fr));
  }

  #searchbox form > div:has(#f_search) {
    flex-wrap: wrap;
  }

  #searchbox input[name="f_search"] {
    flex-basis: 100%;
  }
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

body table:is(.ptt,.ptb) {
  color:var(--ehx-foreground) !important;
  width: auto !important;
  min-width: 0 !important;
  max-width: 100%;
  border-spacing: 0 !important;
  border-collapse: separate !important;
  border: none !important;
  background: transparent !important;
  margin: 12px auto !important;
  font-variant-numeric: tabular-nums;
}
body table:is(.ptt,.ptb) > tbody > tr {
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: 4px;
  padding: 4px;
  border-radius: var(--ehx-radius);
  background: var(--ehx-layer-2);
}
body table:is(.ptt,.ptb) > tbody > tr > td {
  color: var(--ehx-foreground) !important;
  display: grid;
  place-items: center;
  transition: background-color 150ms ease, border-color 150ms ease;
  box-sizing: border-box;
  width: auto !important;
  height: 32px !important;
  min-width: 32px;
  padding: 0 !important;
  border: 1px solid var(--ehx-border) !important;
  border-radius: var(--ehx-radius) !important;
  background: var(--ehx-card) !important;
}
body table:is(.ptt,.ptb) td > a {
  display: flex;
  width: 100%;
  justify-content: center;
  align-items: center;
  box-sizing: border-box;
  font-size: 12px;
  min-height: 30px;
  line-height: 1;
  padding: 0 9px !important;
  color: var(--ehx-foreground) !important;
  text-decoration: none !important;
  border-radius: inherit;
}
body table:is(.ptt,.ptb) > tbody > tr > td:is(:hover,:focus-within):not(.ptdd) {
  border-color: var(--ehx-primary) !important;
  background: var(--ehx-accent) !important;
}
body table:is(.ptt,.ptb) > tbody > tr > td.ptds {
  box-shadow: 0 1px 3px rgb(0 0 0 / 16%) !important;
  background: var(--ehx-background) !important;
  border-color: var(--ehx-layer-3) !important;
}
body table:is(.ptt,.ptb) td.ptds a { font-weight: 700; cursor: default; }
body table:is(.ptt,.ptb) td[onclick] { cursor:pointer; font-weight:600; }
body table:is(.ptt,.ptb) td.ptdd { opacity: .6; }
body table:is(.ptt,.ptb) td:is(:first-child,:last-child) { min-width: 36px; }
@media (max-width:520px) {
  body table:is(.ptt,.ptb) { display:block; }
  body table:is(.ptt,.ptb) > tbody { display:block; }
  body table:is(.ptt,.ptb) > tbody > tr > td { min-width:28px; }
  body table:is(.ptt,.ptb) td > a { padding-inline:6px !important; }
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
  border: 1px solid var(--ehx-control-border);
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
@media (max-width:760px) {
  #nb { scrollbar-width:none; }
  body .searchnav:has(> div:nth-child(7):last-child) {
    display:grid; grid-template-columns:repeat(2,minmax(0,1fr)) minmax(0,1.42fr) repeat(2,minmax(0,1fr));
    padding:6px; gap:5px;
  }
  body .searchnav > div:first-child:nth-last-child(7) { grid-area:2/1/3/4; }
  body .searchnav > div:nth-child(7):last-child { grid-area:2/4/3/6; }
  body .searchnav > div:first-child:nth-last-child(7):empty + div { grid-column:1; }
  body .searchnav:has(> div:first-child:empty) > div:nth-child(7):last-child { grid-column:1/-1; }
  body .searchnav:has(> div:nth-child(7)) > div > :is(a,span,.ehx-select-trigger) {
    width:100%; min-width:0; justify-content:center; padding-inline:2px !important; font-size:11px;
  }
  body .searchnav > div:first-child:empty { display:none; }
  body .searchnav > div:first-child:nth-last-child(7):not(:empty) {
    flex-wrap:nowrap; gap:4px; font-size:11px;
  }
  body .searchnav > div:first-child:nth-last-child(7) .ehx-select-trigger {
    flex:1; min-width:0;
  }
}
@media (max-width:560px) {
  #searchbox table.itc .cs { font-size:clamp(10px,2.85vw,12px); padding-inline:0; min-width:0; }
  #searchbox form > div:has(> a + a):not(#advdiv) {
    display:grid; grid-template-columns:repeat(2,minmax(0,1fr)); gap:6px; width:100%;
  }
  #searchbox form > div > a { justify-content:center; padding-inline:3px; font-size:11px; }
}
@media (max-width:369px) {
  #searchbox table.itc tbody { grid-template-columns:repeat(2,minmax(0,1fr)); }
}
`,pv=`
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

@media (max-width: 1120px) {
  .ehx-sp-right {
    flex-wrap: wrap;
    max-width: 100%;
    justify-content: center;
    margin-inline: auto;
  }
}

@media (max-width: 540px) {
  .ehx-sp-header {
    padding-inline: 8px;
    justify-content: center;
    gap: 5px;
  }
  .ehx-sp-left {
    flex-basis: 100%;
  }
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
  border: 1px solid var(--ehx-control-border);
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

.ehx-sp-btn:is(:hover, :focus-visible) {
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
  justify-content: safe center;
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
  border: 1px dashed var(--ehx-control-border);
  background: var(--ehx-secondary);
  color: var(--ehx-foreground);
  font-size: 12px;
  font-weight: 600;
  cursor: pointer;
}

.ehx-sp-more-btn:is(:hover, :focus-visible) {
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
`,hv=`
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
`,mv=`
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

#outer :is(#catsel,#favsel,#xlasel) {
  box-sizing:border-box !important; min-width:0 !important; padding:0 !important;
  max-width:100% !important; height:auto !important; margin-inline:0 !important;
}
#outer #catsel {
  grid-template-columns:repeat(auto-fit,minmax(min(100%,96px),1fr));
}
#outer #catsel > div { min-width:0; height:auto !important; }
#outer #catsel .cs {
  white-space:normal; height:auto !important; min-height:32px;
  opacity:1 !important; cursor:pointer; display:grid; place-items:center;
  color:white; background-image:none; text-shadow:0 1px 2px #0009;
}
#outer #catsel .cs[data-disabled="1"] {
  background:var(--ehx-background) !important; color:var(--ehx-muted-foreground) !important;
  text-shadow:none; border-color:var(--ehx-border);
}
#outer #catsel .cs:hover { border-color:var(--ehx-primary); color:var(--ehx-foreground) !important; }
#outer #xlasel td > div {
  position:static !important; inset:auto !important; float:none !important;
  height:auto !important; min-width:0 !important; width:100% !important;
}
#outer #xlasel table { min-width:0 !important; }
#outer #xlasel th { white-space:normal !important; overflow-wrap:anywhere; }
#outer #favsel > div { min-width:0; box-sizing:border-box; }
#outer .ehx-uconfig-group .optouter { min-width:0; max-width:100%; }
@media (max-width:640px) {
  #outer #favsel { grid-template-columns:minmax(0,1fr); }
  #outer #xlasel th { font-size:10px; padding-inline:1px; }
  #outer #xlasel td { overflow-wrap:anywhere; }
  #outer .ehx-uconfig-group {padding:10px;}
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
  width:fit-content !important;
  max-width:100%;
  padding: 4px;
  margin: 10px 0 0 auto;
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
`,gt='body[data-ehx-upload="manage"] #m',Fe=gt+" table.mt",fv=`
/* Upload manager, folder settings and gallery editor share native controls. */
body[data-ehx-upload] :is(#ui,#m,#o,#uploadform,#folderform) {
  width: auto !important;
  min-width: 0 !important;
  box-sizing: border-box;
}

body[data-ehx-upload] :where(#m,#folderform,#u) input[type="submit"],
${gt} .h .r a,
${Fe} .gtc5 a {
  box-sizing: border-box;
  min-height: 32px;
  padding: 5px 12px;
  margin: 0;
  vertical-align: middle;
  font-size: 12px;
  font-weight: 500;
  line-height: 1.3;
  color: var(--ehx-foreground);
  background: var(--ehx-layer-2);
  border: 1px solid var(--ehx-control-border);
  border-radius: var(--ehx-radius);
  text-decoration: none;
}

${gt} .h .r a,
${Fe} .gtc5 a {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  white-space: nowrap;
}

${gt} .h .r a:is(:hover,:focus-visible),
${Fe} .gtc5 a:is(:hover,:focus-visible) {
  background: var(--ehx-layer-3);
  border-color: var(--ehx-ring);
}

${Fe} .gtc5 a[href*="act=delete"]:is(:hover,:focus-visible) {
  border-color: var(--ehx-danger);
  background: color-mix(in srgb, var(--ehx-danger) 12%, var(--ehx-layer-1));
  color: var(--ehx-status-bad);
}

${gt} {
  max-width: 1220px;
  margin: 14px auto;
  padding: clamp(8px, 1.6vw, 18px);
  background: var(--ehx-layer-1);
  border: 1px solid var(--ehx-border);
  border-radius: var(--ehx-radius);
  color: var(--ehx-foreground);
  overflow-x: auto;
  scrollbar-width: thin;
}

${gt} div.s,
${gt} .h {
  min-width: 0 !important;
  width: auto !important;
  height: auto !important;
  background: transparent !important;
}

${gt} .h,
.ehx-upload-search {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 8px 14px;
  margin-bottom: 12px;
}

${gt} .h { justify-content: space-between; }
${gt} .h .l { font-size: 15px; font-weight: 600; }
${gt} .h .r { display: flex; flex-wrap: wrap; gap: 6px; }
${gt} .h .c { display: none; }
${gt} .h :is(.l,.r) {
  float: none;
  width: auto !important;
  height: auto !important;
}

.ehx-upload-search input {
  flex: 1;
  max-width: 420px;
  min-width: min(230px, 100%);
}

.ehx-upload-count, .ehx-upload-summary {
  font-variant-numeric: tabular-nums;
  color: var(--ehx-muted-foreground);
  font-size: 12px;
}

${Fe} {
  width: 100% !important;
  margin: 0 0 12px;
  border: 1px solid var(--ehx-border);
  background: var(--ehx-layer-1) !important;
  font-variant-numeric: tabular-nums;
}

${Fe} tr[data-ehx-upload-filtered] { display: none !important; }

/* The site paints alternating backgrounds on rows AND individual cells.
   Set just one opaque row surface, shared by the table and mobile cards. */
${Fe} tbody { background: transparent !important; }
${Fe} tr { background: var(--ehx-layer-1) !important; }
${Fe} tr:nth-child(even) { background: var(--ehx-layer-2) !important; }
${Fe} tr:is(.gtr,:has(th),:hover,:focus-within,:has(.gtc6 input:checked)) {
  background: var(--ehx-layer-3) !important;
}
${Fe} tr:has(.gtc6 input:checked) .gtc1 {
  box-shadow: inset 3px 0 var(--ehx-primary);
}

${Fe} tr > :is(th,td) {
  height: auto !important;
  padding: 7px 9px;
  vertical-align: middle !important;
  background: transparent !important;
  color: var(--ehx-foreground);
  font-size: 12px;
  border: 0 !important;
  border-bottom: 1px solid var(--ehx-border) !important;
  text-align: center;
  white-space: nowrap;
}
${Fe} tr:last-child > td { border-bottom: 0 !important; }
${Fe} tr > th {
  font-size: 11px;
  color: var(--ehx-muted-foreground);
  font-weight: 600;
  text-transform: uppercase;
  letter-spacing: .04em;
}
${Fe} th img { vertical-align: middle; margin-inline-start: 4px; }
/* The bitmap arrows use the original site's dark red palette. Preserve native links and alt text. */
${Fe} th a:has(> img:is([src$="/menu_down.gif"],[src$="/menu_up.gif"])) {
  display:inline-grid;
  place-items:center;
  vertical-align:middle;
  width:22px;
  height:22px;
  margin-inline-start:3px;
  background:var(--ehx-layer-1);
  color:var(--ehx-foreground);
  border:1px solid var(--ehx-control-border);
  border-radius:calc(var(--ehx-radius) - 2px);
}
${Fe} th a:has(> img:is([src$="/menu_down.gif"],[src$="/menu_up.gif"])):is(:hover,:focus-visible,:has(> img.s)) {
  background:var(--ehx-primary);
  color:var(--ehx-primary-foreground);
  border-color:var(--ehx-primary);
}
${Fe} th a > img:is([src$="/menu_down.gif"],[src$="/menu_up.gif"]) {
  content:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='14' height='14'/%3E");
  mask:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 16 16' fill='none' stroke='black' stroke-width='2' stroke-linejoin='round' stroke-linecap='round'%3E%3Cpath d='M3 6l5 5 5-5'/%3E%3C/svg%3E") center/contain no-repeat;
  color:inherit;
  background:currentColor;
  width:14px;
  height:14px;
  border:0;
  padding:0;
  margin:0;
  opacity:1;
}
${Fe} th a > img[src$="/menu_up.gif"] { transform:rotate(180deg); }
${Fe} tr > :is(.gtc1,.h1,.l) {
  width: auto !important;
  overflow-wrap: anywhere;
  white-space: normal;
  text-align: left;
}
${Fe} tr > :is(.gtc2,.gtc3,.gtc4,.gtc5,.gtc6) { width: 1%; }
${Fe} .gtc1 a, ${Fe} tr.gtr td { font-weight: 500; }
${Fe} tr.gtr td.r { text-align: right; }
${Fe} .gtc4 .e { color: var(--ehx-status-bad); }
${Fe} .gtc5 a {
  min-height: 28px;
  padding: 4px 8px;
  font-size: 12px;
  border-radius: calc(var(--ehx-radius) - 2px);
  background: var(--ehx-background);
}
${Fe} .gtc5 a + a { margin-inline-start: 4px; }

/* Keep the two bulk actions in the same columns regardless of label length. */
${gt} form > #t {
  margin-left: auto;
  width: auto !important;
  max-width: 100%;
  border-spacing: 0;
}
${gt} form > #t td {
  display: grid;
  grid-template-columns: minmax(0, 1fr) 160px 128px;
  align-items: center;
  text-align: right;
  font-size: 12px;
  color: var(--ehx-muted-foreground);
  gap: 8px;
  padding: 3px 0;
  background: transparent !important;
}
${gt} form > #t td :is(input,select,button) {
  width: 100% !important;
  min-width: 0;
  white-space: normal;
  box-sizing: border-box;
}

@media (max-width: 840px) {
  ${Fe}, ${Fe} > tbody {
    display: block;
    width: 100% !important;
    min-width: 0;
    box-sizing: border-box;
  }
  ${Fe} > tbody > tr {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    gap: 5px 12px;
    padding: 9px;
    border-bottom: 1px solid var(--ehx-border);
  }
  ${Fe} > tbody > tr:last-child { border-bottom: none; }
  ${Fe} > tbody > tr > :is(td,th) {
    padding: 0;
    width: auto !important;
    border-bottom: 0 !important;
    white-space: normal;
    min-width: 0;
  }
  ${Fe} tr > .gtc1 {
    flex: 1 1 calc(100% - 34px);
    font-size: 13px;
    line-height: 1.4;
  }
  ${Fe} tr:has(.gtc6 input:checked) .gtc1 {
    box-shadow: none;
    padding-left: 6px;
    border-left: 3px solid var(--ehx-primary) !important;
  }
  ${Fe} tr > :is(.gtc2,.gtc3,.gtc4) {
    order: 1;
    color: var(--ehx-muted-foreground);
  }
  ${Fe} tr > .gtc5 {
    order: 2;
    display: flex;
    flex-wrap: wrap;
    gap: 4px;
    flex-basis: 100%;
    text-align: left;
  }
  ${Fe} .gtc5 a + a { margin: 0; }
}
@media (max-width: 560px) {
  ${gt} form > #t { width: 100% !important; table-layout: fixed; }
  ${gt} form > #t td {
    grid-template-columns: repeat(2, minmax(0,1fr));
    text-align: left;
  }
  ${gt} form > #t td :is(select,button) { grid-column: 1; }
}
/* Folder manager */
body[data-ehx-upload] #o:has(#folderform) {
  max-width: 820px;
  margin: 18px auto;
  padding: 0 12px;
  border: 0;
  background: transparent;
}

#folderform #t {
  padding: 0;
  box-sizing: border-box;
  width: 100% !important;
  min-width: 0 !important;
  margin: 0;
  table-layout: auto;
  border-spacing: 0;
  border-collapse: separate;
  border: 1px solid var(--ehx-border);
  border-radius: var(--ehx-radius);
  background: var(--ehx-layer-1);
  color: var(--ehx-foreground);
  overflow: hidden;
}

#folderform #t :is(td,th) {
  width: auto !important;
  height: auto !important;
  padding: 10px 14px;
  background: transparent;
  color: var(--ehx-foreground);
  border: none;
  vertical-align: middle;
  overflow-wrap: anywhere;
  text-align: left;
}

#folderform #t tr + tr td {
  border-top: 1px solid var(--ehx-border);
}

#folderform #t th,
#folderform #t tr:last-child td {
  background: var(--ehx-layer-2);
  font-weight: 600;
}

#folderform #t td[colspan="3"] {
  padding: 36px 14px;
  text-align: center;
  font-size: 14px;
  color: var(--ehx-muted-foreground);
}

#folderform #t input[type="text"] {
  width: 100% !important;
  min-width: 0;
  margin: 0;
}

#folderform #t input[type="submit"] {
  width: auto !important;
  margin: 0;
  white-space: normal;
}

#folderform #t td[colspan="2"] { text-align:right; }
#folderform #t tr:last-child input[type="submit"] {
  background:var(--ehx-layer-1);
  border-color:var(--ehx-control-border);
}
#folderform #t tr:last-child input[type="submit"]:enabled:hover {
  border-color:var(--ehx-ring);
}
/* With no folders, only the creation row has an action. */
#folderform #t:has(tr:nth-child(2) > td:only-child[colspan="3"]):has(tr:nth-child(3) [name="fname"]) {
  display:block;
  & > tbody, & tr, & td, & th { display:block; }
  & th:not(:first-child), & tr:nth-child(4):last-child { display:none; }
  & tr:has([name="fname"]) {
    display:grid;
    grid-template-columns:minmax(0,1fr) auto;
    align-items:center;
    border-top:1px solid var(--ehx-border);
  }
  & tr:has([name="fname"]) td { border:0; min-width:0; }
  & td[colspan="2"] { padding-left:0; }
  & input[type="submit"] { white-space:nowrap; }
}
#folderform #t tr:has(input[name="fname"]) input[type="submit"],
#uploadform :is(#savebutton, #uploadbutton):enabled {
  background: var(--ehx-primary);
  border-color: var(--ehx-primary);
  color: var(--ehx-primary-foreground);
}

/* Metadata table. Preserve native upload progress, form handlers and rowspans. */
body[data-ehx-upload] #ui {
  max-width: 1160px;
  margin: 12px auto;
  padding: 0 12px;
  background: transparent;
  color: var(--ehx-foreground);
  border: none;
}

#uploadform > h2,
#uploadform #u > h2 {
  margin: 0 0 10px;
  color: var(--ehx-foreground);
  font-weight: 600;
  font-size: 16px;
  text-align: left;
  border: none;
}

#uploadform #m.stuffbox,
#uploadform #u {
  width: 100% !important;
  max-width: none;
  min-width: 0;
  padding: 14px 18px !important;
  margin: 0 auto 14px !important;
  border: 1px solid var(--ehx-border);
  border-radius: var(--ehx-radius);
  background: var(--ehx-layer-1);
  color: var(--ehx-foreground);
  box-sizing: border-box;
  overflow-wrap: anywhere;
}

#uploadform #m > table {
  table-layout: fixed;
  border-collapse: collapse;
  width: 100% !important;
  margin: 0;
}

#uploadform #m > table > tbody > tr > td {
  height: auto !important;
  vertical-align: top;
  text-align: left;
  padding: 12px 8px !important;
  background: transparent;
  border: 0;
  box-sizing: border-box;
}

#uploadform #m > table > tbody > tr + tr > :is(td.l, td.r) {
  border-top: 1px solid var(--ehx-border);
}

#uploadform #m td.l {
  width: 27% !important;
  font-size: 12px;
  color: var(--ehx-muted-foreground);
  line-height: 1.45;
}

#uploadform #m td.l p {
  margin: 0 0 4px;
  font-size: 13px;
  font-weight: 600;
  color: var(--ehx-foreground);
}

#uploadform #m td.r {
  width: auto !important;
  min-width: 0;
}

#uploadform #m td.r p {
  display: flex;
  gap: 8px;
  flex-wrap: wrap;
  align-items: center;
  margin: 0 0 6px;
}

#uploadform #m :is(#gname_en,#gname_jp,#ulcomment) {
  display: block;
  width: 100% !important;
  margin: 0;
  min-width: 0;
  max-width: 100%;
}

#uploadform #m #foldername {
  flex: 1;
  min-width: min(180px, 100%);
  max-width: 100%;
}

#uploadform #m #aidiv {
  margin-top: 8px;
  width: auto;
}

#uploadform #m label:is(.lr,.lc) {
  white-space: normal;
  flex-wrap: wrap;
  margin: 3px 6px 3px 0;
  font-size: 12px;
}

#uploadform #m #tlangtype {
  margin: 8px 0 0;
  width: auto;
  max-width: 100%;
  border: none;
}

#uploadform #m #tlangtype td {
  width: auto;
  padding: 0 6px 0 0;
  border: none;
  font-size: 12px;
}

body[data-ehx-upload=managegallery] #reorderform {
  width:100% !important; min-width:0 !important; margin:0 auto; box-sizing:border-box;
}
body[data-ehx-upload=managegallery] #reorderform > div > .stuffbox {
  width:100% !important; max-width:none !important; box-sizing:border-box;
  margin:0 auto 14px !important;
}
#uploadform .ehx-gallery-status {
  margin:0 0 14px; border-radius:var(--ehx-radius); background:var(--ehx-layer-1);
  border:1px solid var(--ehx-border); text-align:left;
}
#uploadform .ehx-gallery-status summary {
  cursor:pointer; padding:12px 16px; font-size:15px; font-weight:600;
}
#uploadform .ehx-gallery-status > table { width:100%; border-spacing:0; }
#uploadform .ehx-gallery-status #d { width:100% !important; padding:0 12px 12px !important; border:none !important; }
#uploadform #d table {
  background: var(--ehx-layer-2);
  border-radius: var(--ehx-radius);
  width: 100%;
  border-collapse: separate;
  border-spacing: 0;
  font-size: 13px;
  font-variant-numeric: tabular-nums;
}

#uploadform #d table tbody {
  display:grid; grid-template-columns:repeat(auto-fit,minmax(min(180px,100%),1fr)); gap:6px; padding:8px;
}
#uploadform #d table tr {
  display:grid; align-content:center; background:var(--ehx-layer-1); padding:6px;
  border-radius:var(--ehx-radius); min-width:0; overflow-wrap:anywhere;
}
#uploadform #d table td {
  border: none;
  padding: 3px 7px;
  color: var(--ehx-muted-foreground);
}

#uploadform #d table td.v {
  color: var(--ehx-foreground);
  text-align: left;
  font-size:13px;
}
#uploadform #d table td.k {text-align:left;}
#uploadform #d table td.n > :is(a,span) {font-size:14px; line-height:1.45;}
#uploadform #d table td.n.d > span {color:var(--ehx-muted-foreground);}
@media (min-width: 1100px) {
  body[data-ehx-upload=managegallery] #ui:has(#uploadform > .ehx-gallery-status) {
    --gallery-rail:clamp(244px,20vw,280px);
    --gallery-gap:16px;
    max-width:min(1456px, calc(100% - 88px)) !important;
  }
  #uploadform:has(> .ehx-gallery-status) {
    display:grid;
    grid-template-columns:var(--gallery-rail) minmax(0,1fr);
    column-gap:var(--gallery-gap);
    align-items:start;
  }
  #uploadform:has(> .ehx-gallery-status) > * { grid-column:2; }
  #uploadform:has(> .ehx-gallery-status) > h2 { grid-column:1/-1; }
  #uploadform > details.ehx-gallery-status { grid-column:1; grid-row:2; min-width:0; }
  #uploadform .ehx-gallery-status #d table tbody { grid-template-columns:minmax(0,1fr); }
  #uploadform .ehx-gallery-status #d table tr:has(.k) {
    grid-template-columns:auto minmax(0,1fr); align-items:center;
  }
  #uploadform .ehx-gallery-status #d table td { padding:5px 3px; white-space:normal; }
  #uploadform .ehx-gallery-status #d table td.v { text-align:right; font-size:14px; }
  body[data-ehx-upload=managegallery] #ui:has(#uploadform > .ehx-gallery-status) #reorderform {
    width:calc(100% - var(--gallery-rail) - var(--gallery-gap)) !important;
    margin-inline: auto 0;
  }
}
@media (max-width: 560px) {
  #uploadform .ehx-gallery-status #d table tbody { grid-template-columns:repeat(2,minmax(0,1fr)); }
  #uploadform .ehx-gallery-status #d table td { padding-inline:2px; white-space:normal; overflow-wrap:anywhere; }
}
#uploadform #m #s:focus-within { outline:2px solid var(--ehx-ring); outline-offset:-2px; }
#uploadform #u .ehx-upload-requirements {
  display:flex; flex-wrap:wrap; align-items:center; gap:6px; padding:7px 10px;
  background:var(--ehx-layer-2); border-radius:var(--ehx-radius); font-size:12px;
}
#uploadform #u .ehx-upload-message { margin-right:auto; }
#uploadform #u .ehx-upload-requirements button {
  background:var(--ehx-layer-3); padding:4px 10px; font-size:12px;
}
#uploadform #u .ehx-upload-requirements[hidden],
#uploadform #u .ehx-upload-requirements button[hidden] {display:none !important;}

#uploadform #m :is(#s,#i) {
  vertical-align: middle;
  width: auto;
}

#uploadform #m #i {
  text-align: right;
}

#uploadform #m #s > div { margin:0; width:auto; }
@media (min-width:841px) {
  #uploadform #m > table > tbody > tr > td#s[colspan="2"] {
    padding-left:calc(27% + 8px) !important;
  }
}

#uploadform #m #i input {
  width: auto !important;
  max-width: 100%;
  margin: 2px;
  white-space: normal;
}


/* Upload files. The native progress widget owns its own display state. */
#uploadform #u {
  display: grid;
  position: relative;
  grid-template-columns: minmax(0, 1fr) auto;
  align-items: center;
  gap: 5px 12px;
  padding: 12px 16px !important;
  text-align: left;
}

#uploadform #u > * {
  grid-column: 1 / -1;
  width: auto !important;
  max-width: 100%;
  min-width: 0;
  box-sizing: border-box;
}

#uploadform #u > a[name="upload"] {
  position: absolute;
  top: 0;
  left: 0;
}

#uploadform #u > p {
  margin: 0 !important;
  padding: 0 !important;
  font-size: 12px;
  color: var(--ehx-muted-foreground);
  line-height: 1.45;
}

#uploadform #u > h2 {
  margin: 0 !important;
  grid-row: 1;
  font-size: 14px;
}
#uploadform #u > p:empty { display: none; }
#uploadform #u > p:has(#uploadfiles) {
  grid-area: 2 / 1;
  display: flex;
  align-items: center;
  gap: 6px;
  flex-wrap: wrap;
  margin-bottom: 4px !important;
}
#uploadform #u > p:has(#uploadbutton) {
  grid-area: 2 / 2;
  margin-bottom: 4px !important;
}
#uploadform #u #uploadfiles {
  max-width: 100%;
  min-width: 0;
  height: auto !important;
  flex: 1 1 260px;
  box-sizing: border-box;
  margin: 0;
  padding: 0;
  line-height: 30px;
  background: transparent !important;
  border: none;
  color: var(--ehx-foreground);
}
#uploadform #u #uploadfiles::file-selector-button {
  min-height: 32px;
  padding: 5px 12px;
  line-height: 1.3;
  box-sizing: border-box;
  background: var(--ehx-layer-2);
}
#uploadform #u #uploadfiles:enabled::file-selector-button:hover {
  background: var(--ehx-layer-3);
}
#uploadform #u #uploadfiles:disabled,
#uploadform #u #uploadfiles:disabled::file-selector-button {
  color: var(--ehx-muted-foreground) !important;
  -webkit-text-fill-color: currentColor !important;
  border-color: var(--ehx-control-border);
  cursor: not-allowed;
}
#uploadform #u #uploadbutton {
  max-width: 100%;
  width: auto !important;
  height: auto !important;
  white-space: normal;
}
#uploadform #u #progress_readout {
  font-variant-numeric: tabular-nums;
  color: var(--ehx-muted-foreground);
  background: var(--ehx-layer-2);
  border-radius: var(--ehx-radius);
}
#uploadform #u #progress_readout p { margin: 3px 8px; line-height:1.45; }
/* The disabled picker has no running transfer. Keep the native status and
   release its reserved progress row again once uploads are enabled. */
#uploadform #u:has(#uploadfiles:disabled) #progress_readout {
  height:auto !important;
  justify-self:stretch;
  margin:0;
  font-size:12px;
}
#uploadform #u:has(#uploadfiles:disabled) #progress_readout p {
  height:auto !important;
  padding:0;
  white-space:normal;
  display:inline;
}
#uploadform #u:has(#uploadfiles:disabled) #progress_readout {padding:5px 0;}
@media (min-width:880px) {
  #uploadform #u { grid-template-columns:auto minmax(0,1fr) auto; gap:4px 14px; }
  #uploadform #u > h2 { grid-area:1 / 1; }
  #uploadform #u > p:has(#uploadfiles) { grid-area:1 / 2; }
  #uploadform #u > p:has(#uploadbutton) { grid-area:1 / 3; }
}

@media (max-width: 840px) {
  #uploadform #m > table,
  #uploadform #m > table > tbody,
  #uploadform #m > table > tbody > tr,
  #uploadform #m > table > tbody > tr > :is(td.l, td.r, #d, #s, #i) {
    display: block;
    width: 100% !important;
    min-width: 0;
    box-sizing: border-box;
  }
  #uploadform #m > table > tbody > tr > td.r {
    border-top: 0 !important;
    padding-top: 0 !important;
  }
  #uploadform #m #tlangtype tr:first-child { display: flex; flex-wrap: wrap; }
  #uploadform #m #i { text-align: left; }
}

@media (max-width: 560px) {
  #folderform #t :is(th,td) { padding: 8px; }
  #folderform #t input { max-width: 100%; }
  #uploadform #m.stuffbox,
  #uploadform #u { padding: 8px !important; }
  #uploadform #u { grid-template-columns: minmax(0, 1fr); }
  #uploadform #u > p:has(#uploadbutton) { grid-area: 3 / 1; }
  #uploadform #u #uploadbutton { width: 100% !important; }
}
`;function gv(){return[Y_,uv,cv,Z_,H_,pv,J_,mv,dv,hv,fv,q_,F_,N_,z_,X_,G_,V_,U_,j_,W_,K_,O_,B_,R_,I_,D_].join(`
`)}const Zn="data-ehx-cloak",Ga="data-ehx-ready",el="ehx-cloak-style",xv=4500,bv=[`html[${Zn}],`,`html[${Zn}] body {`,"  background-color: var(--ehx-background, #09090b) !important;","  background-image: none !important;","}",`html[${Zn}] body > *:not(#ehx-root) {`,"  opacity: 0 !important;","  visibility: hidden !important;","  pointer-events: none !important;","}",`html[${Zn}]::before {`,'  content: "";',"  position: fixed;","  top: 0;","  left: 0;","  right: 0;","  height: 2px;","  z-index: 2147483647;","  pointer-events: none;","  background-image: linear-gradient(90deg, transparent 0%, rgba(59,130,246,0.25) 28%, var(--ehx-primary, #3b82f6) 50%, rgba(59,130,246,0.25) 72%, transparent 100%);","  background-size: 200% 100%;","  animation: ehx-cloak-shimmer 1s linear infinite;","}",`html:is([${Zn}], [${Ga}]) body > *:not(#ehx-root),`,`html:is([${Zn}], [${Ga}]) body :is(a,button,input,textarea,select,td,.gt,.gtl,.gtw) {`,"  transition: none !important;","}","@keyframes ehx-cloak-shimmer {","  from { background-position: 200% 0; }","  to { background-position: -200% 0; }","}"].join(`
`);let $o=null,No=null,Kr=null;function Hu(){$o!==null&&(clearTimeout($o),$o=null),No!==null&&(clearTimeout(No),No=null),Kr!==null&&typeof cancelAnimationFrame=="function"&&(cancelAnimationFrame(Kr),Kr=null)}function Fu(){Hu();const e=document.documentElement;e&&(e.removeAttribute(Zn),e.setAttribute(Ga,""),No=setTimeout(()=>{No=null,document.getElementById(el)?.remove()},180))}function _v(){if(typeof document>"u")return;const e=document.documentElement;if(!(!e||e.hasAttribute(Ga))){if(e.setAttribute(Zn,""),!document.getElementById(el)){const t=document.createElement("style");t.id=el,t.textContent=bv,(document.head??e).appendChild(t)}Hu(),$o=setTimeout(()=>{$o=null,Ya()},xv)}}function Ya(){if(!(typeof document>"u")){if(document.hidden||typeof requestAnimationFrame!="function"){Fu();return}Kr===null&&(Kr=requestAnimationFrame(()=>{Kr=requestAnimationFrame(Fu)}))}}function vv(e){const t=e.querySelector(".newstitle")?.textContent??"";return/\b(lottery|awards?|contest|festival|event|yuletide|celebration|anniversary)\b/i.test(t)?"events":/\b(servers?|maintenance|outage|updates?|downtime|uploader|network|security|storage|migration|release)\b/i.test(t)?"site":"other"}function Uu(e,t,n){const r=document.createElement("nav");r.className="ehx-news-choice",r.setAttribute("aria-label",t);for(const[o,a]of e){const i=document.createElement("button");i.type="button",i.textContent=a,i.onclick=()=>{for(const s of r.children)s.setAttribute("aria-pressed",String(s===i));n(o)},r.append(i)}return r.querySelector("button")?.click(),r}function ju(e,t,n){const r=[...e.childNodes].map(s=>s instanceof Element&&s.matches("strike,s,del,br")?" ":s.textContent).join("").replace(/\s+/g," ").trim();if(r.length<=480)return;const o=document.createElement("div");o.className="ehx-news-preview",o.textContent=Array.from(r).slice(0,420).join("").replace(/\s+\S*$/,"")+"…";const a=document.createElement("button");a.type="button",a.className="ehx-news-expand";function i(s){e.toggleAttribute("data-ehx-news-hide",!s),o.hidden=s,a.setAttribute("aria-expanded",String(s)),a.textContent=s?t?"Свернуть":"Show less":t?"Читать полностью":"Show more"}a.onclick=()=>{i(!o.hidden),!o.hidden&&a.getBoundingClientRect().top<0&&o.scrollIntoView({block:"center"})},e.after(o,a),i(!1),n.push(()=>{e.removeAttribute("data-ehx-news-hide"),o.remove(),a.remove()})}function yv(e,t,n){const o=e[0].parentElement;if(o.setAttribute("data-ehx-news-grid",""),e.length<=8){n.push(()=>o.removeAttribute("data-ehx-news-grid"));return}const a=document.createElement("button");a.type="button",a.className="ehx-news-more",e.at(-1).after(a);let i=0;function s(){i=Math.min(i+8,e.length),e.forEach((l,c)=>l.toggleAttribute("data-ehx-news-hide",c>=i)),a.hidden=i===e.length,a.textContent=(t?"Показать ещё":"Load more")+" · "+i+" / "+e.length}a.onclick=s,s(),n.push(()=>{o.removeAttribute("data-ehx-news-grid"),a.remove();for(const l of e)l.removeAttribute("data-ehx-news-hide")})}function wv(e){const t=e.querySelector("#newsinner td.nd:first-child");if(!t||t.hasAttribute("data-ehx-news"))return()=>{};t.setAttribute("data-ehx-news","");const n=tt()==="ru",r=[],o=[];for(const c of t.querySelectorAll(".nwo")){const u=c.querySelector(":scope > .nwi, :scope > div:has(> b)");if(!u)continue;let d=null;const p=/^\d{4}-\d{2}-\d{2}$/.test(u.querySelector("b")?.textContent.trim()??"");for(const m of[...u.childNodes]){if(m instanceof HTMLElement&&m.matches("b,strong")){const _=m.querySelector("span"),x=_?.dataset.ehxTone==="bad"||/^(red|rgb\(255, 0, 0\))$/i.test(_?.style.color??""),f=/^\d{4}-\d{2}-\d{2}$/.test(m.textContent.trim());(x||f||!p)&&(d=document.createElement("section"),d.className=x?"ehx-news-warning":f?"ehx-news-change":"ehx-news-status",m.before(d),o.push(d))}d?.append(m)}}const a=t.closest("table"),i=t.nextElementSibling,s=t.querySelector(".ehx-news-status, .ehx-news-warning")?.closest(".nwo"),l=t.querySelector(".ehx-news-change")?.closest(".nwo");if(a&&i&&s&&l&&s!==l&&i.querySelector(".newstable")){const c=i.querySelector('a[href*="showforum=2"]')?.parentElement;if(c&&!c.closest(".newstable")){c.classList.add("ehx-news-archive"),r.push(()=>c.classList.remove("ehx-news-archive"));for(const g of c.childNodes){if(!(g instanceof Text)||!/^\s*[\[\]]\s*$/.test(g.data))continue;const k=g.data;g.data="",r.push(()=>{g.data=k})}}const u=[...i.querySelectorAll(".newstable")].map(g=>({item:g,type:vv(g)}));for(const{item:g}of u){const k=g.querySelector(".newstext");k&&ju(k,n,r)}const d=[...l.querySelectorAll(".ehx-news-change")];for(const g of d){const k=document.createElement("div");k.className="ehx-news-copy",k.append(...[...g.childNodes].slice(1)),g.append(k),ju(k,n,r),r.push(()=>k.replaceWith(...k.childNodes))}yv(d,n,r);const p=u[0].item.parentElement;p.setAttribute("data-ehx-news-grid",""),r.push(()=>p.removeAttribute("data-ehx-news-grid"));const m=g=>{for(const{item:k,type:S}of u)k.toggleAttribute("data-ehx-news-hide",g!=="all"&&S!==g)},x=[["events",n?"События":"Events"],["site",n?"Работа сайта":"Site updates"],["other",n?"Прочее":"Other"]].filter(([g])=>u.some(k=>k.type===g));if(x.length>1){const g=Uu([["all",n?"Все":"All"],...x],n?"Категории":"Categories",m);i.prepend(g),r.push(()=>{g.remove();for(const k of u)k.item.removeAttribute("data-ehx-news-hide")})}const f=s.querySelector(".ehx-news-warning"),v=document.createElement("details");if(f){const g=document.createComment("warning");f.replaceWith(g);const k=document.createElement("summary");k.textContent=n?"Предупреждение сайта":"Site warning",v.className="ehx-news-notice",v.append(k,f),a.before(v),r.push(()=>{g.replaceWith(f),v.remove()})}const y=[s,l].map(g=>g.closest("details")??g);for(const g of y)if(g instanceof HTMLDetailsElement){const k=g.open;g.open=!0,r.push(()=>{g.open=k})}const b=Uu([["feed",n?"Новости":"News"],["status",n?"Состояние":"Status"],["changes",n?"Изменения":"Changelog"]],n?"Разделы новостей":"News sections",g=>{t.toggleAttribute("data-ehx-news-hide",g==="feed"),i.toggleAttribute("data-ehx-news-hide",g!=="feed"),y[0].toggleAttribute("data-ehx-news-hide",g!=="status"),y[1].toggleAttribute("data-ehx-news-hide",g!=="changes"),v.open=g==="status"});a.setAttribute("data-ehx-news-tabs",""),(f?v:a).before(b),r.push(()=>{b.remove(),a.removeAttribute("data-ehx-news-tabs");for(const g of[t,i,...y])g.removeAttribute("data-ehx-news-hide")})}return()=>{for(const c of r)c();for(const c of o)c.replaceWith(...c.childNodes);t.removeAttribute("data-ehx-news")}}function Wu(e,t,n){const r=document.createElement("nav");r.className="ehx-directory";const o=e.map(a=>a.hidden);e[0].before(r),e.forEach((a,i)=>{const s=document.createElement("button");s.type="button",s.textContent=t[i]||String(i+1),s.onclick=()=>{e.forEach(l=>{l.hidden=l!==a});for(const l of r.children)l.setAttribute("aria-pressed",String(l===s))},r.append(s)}),r.querySelector("button")?.click(),n.push(()=>{e.forEach((a,i)=>{a.hidden=o[i]}),r.remove()})}function kv(e,t){const n=[...e.rows].filter(p=>p.cells.length>1&&!p.querySelector("th")&&!p.hidden);if(n.length<=12)return;const r=tt()==="ru",o=document.createElement("div");o.className="ehx-slice";const a=document.createElement("button"),i=document.createElement("button");a.type=i.type="button",a.textContent="←",i.textContent="→",a.setAttribute("aria-label",r?"Назад":"Previous"),i.setAttribute("aria-label",r?"Далее":"Next");const s=document.createElement("output"),l=document.createElement("button");l.type="button";let c=0,u=!1;function d(){n.forEach((p,m)=>{p.hidden=!u&&(m<c||m>=c+12)}),a.disabled=u||c===0,i.disabled=u||c+12>=n.length,s.textContent=u?String(n.length):c+1+"–"+Math.min(c+12,n.length)+" / "+n.length,l.textContent=u?r?"Свернуть":"Collapse":r?"Все строки":"All rows"}a.onclick=()=>{c-=12,d()},i.onclick=()=>{c+=12,d()},l.onclick=()=>{u=!u,d()},o.append(a,s,i,l),e.before(o),e.classList.add("ehx-sliced"),d(),t.push(()=>{n.forEach(p=>{p.hidden=!1}),o.remove(),e.classList.remove("ehx-sliced"),e.className||e.removeAttribute("class")})}function Pv(e,t){const n=[],r=tt()==="ru",o=t.pathname;if(o==="/toplist.php"){const a=Array.from(e.querySelectorAll(".ido > div:has(> .tdo)"));a.length>1&&Wu(a,a.map(i=>i.querySelector("h2")?.textContent?.replace(/ Toplists$/i,"")??""),n);for(const i of a){const s=i.getAttribute("class");i.classList.add("dc","ehx-ranking"),n.push(()=>s===null?i.removeAttribute("class"):i.setAttribute("class",s))}}if(o==="/bounty.php"){const a=e.querySelector("#b.stuffbox > #c");if(a){const s=Array.from(a.querySelectorAll(":scope > :is(#a,#g,#h)"));if(s.length>1){const l=r?{a:"Участие",g:"Награда",h:"Заявки"}:{a:"Participation",g:"Rewards",h:"Claims"};Wu(s,s.map(c=>l[c.id]),n)}}const i=e.querySelector("#b.stuffbox #x");if(i&&i.textContent.length>550){let s=function(c){i.toggleAttribute("data-ehx-short",c),l.setAttribute("aria-expanded",String(!c)),l.textContent=c?r?"Читать полностью":"Read more":r?"Свернуть":"Collapse"};const l=document.createElement("button");l.type="button",l.className="ehx-description-toggle",s(!0),l.onclick=()=>s(!i.hasAttribute("data-ehx-short")),i.after(l),n.push(()=>{l.remove(),i.removeAttribute("data-ehx-short")})}for(const s of e.querySelectorAll("#b.stuffbox #c table"))kv(s,n);for(const s of e.querySelectorAll("#t.stuffbox > .d1"))for(const[l,c]of[[".d2",".d4"],[".d6",".d5"]]){const u=s.querySelector(l),d=s.querySelector(c);if(!u||!d)continue;const p=document.createComment("cover");u.before(p),d.prepend(u),n.push(()=>p.replaceWith(u))}}return()=>{for(;n.length;)n.pop()()}}const Ku="market.lastGpBid";function Sv(e=Date.now()){const t=Rt(Ku,null);return!t||!Number.isSafeInteger(t.price)||t.price<=0||!Number.isSafeInteger(t.seenAt)||t.seenAt>e||e-t.seenAt>=864e5?null:t}function Cv(e){if(e.length!==3||e[1]?.trim()!=="@")return null;const t=e[0]?.trim().match(/^(\d{1,3}(?:,\d{3})+|\d+)\s+(Hath|kGP)$/i),n=e[2]?.trim().match(/^(\d{1,3}(?:,\d{3})+|\d+)\s+Credits?$/i);if(!t?.[1]||!n?.[1])return null;const r=Number(t[1].replaceAll(",","")),o=Number(n[1].replaceAll(",",""));return[r,o].every(a=>Number.isSafeInteger(a)&&a>0)?{unit:t[2]?.toLowerCase()==="hath"?"Hath":"kGP",price:o,quantity:r}:null}function Ev(e,t){const n=e[0]?.unit;if(!n||e.some(c=>c.unit!==n))return null;const r=e.map(c=>c.price).sort((c,u)=>c-u),o=r[t==="bid"?r.length-1:0],a=Math.floor(r.length/2),i=r.length%2?r[a]:(r[a-1]+r[a])/2,s=e.reduce((c,u)=>c+u.quantity,0);if(!Number.isSafeInteger(s))return null;const l=e.reduce((c,u)=>c+(u.price===o?u.quantity:0),0);return{unit:n,best:o,median:i,volume:s,bestVolume:l,difference:(o-i)/i}}function Av(e){const t=Array.from(e.rows);if(!t.length)return null;const n=[];for(const s of t){const l=Cv(Array.from(s.cells,c=>c.textContent??""));if(!l)return null;n.push(l)}let r="";for(let s=e.previousSibling;s&&r.length<100&&!(s instanceof Element&&s.matches("table, :has(table)"));s=s.previousSibling)r=(s.textContent??"")+" "+r;const o=/\bBid\s*\(Buyers\)/i.test(r)?"bid":/\bAsk\s*\(Sellers\)/i.test(r)?"ask":null;if(!o)return null;const a=Ev(n,o);if(!a)return null;const i=t.filter((s,l)=>n[l]?.price===a.best);return{table:e,side:o,stats:a,leaders:i}}function ln(e,t){const n=document.createElement(e);return n.textContent=t,n}function Lv(e){const t=()=>{};if(e.querySelector(".ehx-market,[data-ehx-exchange]"))return t;const n=e.querySelector(".stuffbox:has(.outer)");n?.setAttribute("data-ehx-exchange","");const r=()=>n?.removeAttribute("data-ehx-exchange"),o=Array.from(e.querySelectorAll("table:not([id])")).filter(b=>!b.closest("#historytable")).map(Av).filter(b=>b!==null),a=o.find(b=>b.side==="bid"),i=o.find(b=>b.side==="ask");if(o.length!==2||!a||!i||a.stats.unit!==i.stats.unit)return r;const s=tt()==="ru",l=s?"ru-RU":"en-US",c=new Intl.NumberFormat(l,{maximumFractionDigits:1}).format,u=new Intl.NumberFormat(l,{style:"percent",maximumFractionDigits:2,signDisplay:"exceptZero"}).format,d=a.stats.unit;d==="kGP"&&Et(Ku,{price:a.stats.best,seenAt:Date.now()});const p=i.stats.best-a.stats.best,m=document.createElement("aside");m.className="ehx-market",m.setAttribute("aria-label",s?"Сводка заявок":"Order book summary");const _=ln("div",s?"Статистика только по показанным заявкам. Расчёт может содержать ошибки, а цены могут измениться.":"Statistics cover visible orders only. Calculations may contain errors and prices may change.");_.className="ehx-market-warning";const x=ln("strong",s?"Спред":"Spread"),f=ln("div","");f.className="ehx-market-spread",f.append(x,ln("b",c(p)+" Cr"),ln("small",u(p/a.stats.best)+(s?" от цены покупки":" of best bid")));for(const b of[a,i]){const{best:g,median:k,volume:S,bestVolume:A,difference:L}=b.stats,E=ln("div","");E.className="ehx-market-"+b.side;const C=b.side==="bid"?s?"Лучшая покупка":"Best bid":s?"Лучшая продажа":"Best ask";E.append(ln("strong",C),ln("b",c(g)+" Cr / "+d),ln("small",(s?"Медиана ":"Median ")+c(k)+" Cr · "+u(L)),ln("small",(s?"Объём по этой цене ":"At this price ")+c(A)+" "+d),ln("small",(s?"Всего ":"Total ")+c(S)+" "+d)),m.append(E),b===a&&m.append(f);for(const T of b.leaders)T.classList.add("ehx-market-"+b.side)}m.append(_);const v=o[0].table,y=v.closest(".outer")??v.closest(".stuffbox")?.querySelector("h1");return y?.matches("h1")?y.after(m):(y??v).before(m),()=>{r(),m.remove();for(const b of o)for(const g of b.leaders)g.classList.remove("ehx-market-"+b.side),g.className||g.removeAttribute("class")}}function Re(e,t,n){const r=document.createElement(e);return r.className=t,n&&(r.textContent=n),r}function xt(e){return e?.textContent?.trim().replace(/\s+/g," ")??""}function zo(e){const t=e.trim();if(!/^(?:\d+|\d{1,3}(?:,\d{3})+|\d{1,3}(?:\s\d{3})+)$/.test(t))return null;const n=Number(t.replace(/[,\s]/g,""));return Number.isSafeInteger(n)?n:null}function tl(e){if(!e.length||e.some(r=>!Number.isSafeInteger(r)||r<0))return null;const t=e.reduce((r,o)=>r+o,0);if(!Number.isSafeInteger(t))return null;const n=Math.max(...e);return{total:t,mean:t/e.length,peak:n,peakIndex:e.indexOf(n)}}function Tv(e,t,n){const r=/seed\s*min(?:utes?|s)?\b/i.test(t+" "+e),o=e.trim().replace(/\s*seed\s*min(?:utes?|s)?$/i,""),a=r?zo(o):null,i=new Intl.NumberFormat(n?"ru-RU":"en-US",{maximumSignificantDigits:5}).format;if(a!==null){const c=Math.floor(a/1440),u=Math.floor(c/36500),d=Math.floor(c/365)%100,p=c%365,m=Math.floor(a/60)%24,_=new Intl.PluralRules(n?"ru":"en"),x=(f,v,y,b)=>{const g=_.select(f);return f+" "+(g==="one"?v:g==="few"?y:b)};return[u&&(n?x(u,"век","века","веков"):x(u,"century","","centuries")),d&&(n?x(d,"год","года","лет"):x(d,"year","","years")),p&&p+(n?" дн.":" d"),m&&m+(n?" ч":" h"),(!a||a%60)&&a%60+(n?" мин":" min")].filter(Boolean).join(" ")}const s=e.trim().match(/^((?:\d{1,3}(?:,\d{3})+|\d+)(?:\.\d+)?)\s*(GiB|TiB)$/i);if(!s)return null;const l=Number(s[1].replaceAll(",",""));return Number.isFinite(l)?s[2].toLowerCase()==="tib"?i(l*1024)+" GiB":i(l/1024)+" TiB":null}function nl(e){const t=e.match(/^\s*([\d,\s]+)\s*GP\b/i);return t?zo(t[1]):null}function Mv(e,t,n){const r=tt()==="ru",o=r?"ru-RU":"en-US",a=new Intl.NumberFormat(o,{maximumFractionDigits:3}).format;if(/Image Limits/i.test(t))for(const p of e.querySelectorAll("p")){const m=xt(p).match(/quota for (\d+) hours? by spending ([\d,]+) GP\b/i);if(!m)continue;const _=zo(m[1]),x=zo(m[2]);if(!_||!x)continue;const f=Re("small","ehx-unit-note",a(x/1e3)+" kGP · "+a(x/_)+(r?" GP в час":" GP per hour"));p.append(f),n.push(()=>f.remove())}if(/EHTracker/i.test(t))for(const p of e.querySelectorAll("td.c1,td.c2,.ehx-home-metrics dd")){const m=p.matches(".c1")?p.nextElementSibling:p.previousElementSibling,_=Tv(xt(p),xt(m),r);if(!_)continue;const x=Re("small","ehx-unit-note",_);/seed\s*min/i.test(xt(m)+" "+xt(p))&&(x.title=r?"Суммарное время раздач. Год принят за 365 дней.":"Cumulative seeding time. One year equals 365 days."),p.append(x),n.push(()=>x.remove())}if(!/Total GP Gained/i.test(t))return;const s=Array.from(e.querySelectorAll("tr")).map(p=>{const m=Array.from(p.cells),_=m.find(x=>nl(xt(x))!==null)??m[0];return{cell:_,amount:nl(xt(_))??nl(m.map(xt).join(" "))}});if(!s.length||s.some(p=>!p.cell||p.amount===null))return;const l=s.reduce((p,m)=>p+m.amount,0);if(!Number.isSafeInteger(l))return;const c=new Intl.NumberFormat(o,{style:"percent",maximumFractionDigits:1}).format,u=Re("div","ehx-gp-total");u.append(Re("b","",a(l/1e3)+" kGP"));const d=Sv();if(d){const p=new Date(d.seenAt).toLocaleString(o,{dateStyle:"short",timeStyle:"short"}),m=new Intl.NumberFormat(o,{maximumFractionDigits:1}).format(l/1e3*d.price);u.append(Re("strong","","≈ "+m+" Cr")),u.append(Re("small","",(r?"Оценка по заявке на покупку ":"Estimate at the best bid of ")+a(d.price)+" Cr/kGP · "+p+(r?" · Цена могла измениться":" · Price may have changed")))}else u.append(Re("small","","1 kGP = 1"+(r?" 000 GP":",000 GP")));e.prepend(u),n.push(()=>u.remove());for(const{cell:p,amount:m}of s){const _=l?m/l:0,x=Re("small","ehx-unit-note",a(m/1e3)+" kGP"),f=Re("span","ehx-gp-share",c(_));f.style.setProperty("--ehx-share",100*_+"%"),p.append(x),p.parentElement?.lastElementChild?.append(f),n.push(()=>{x.remove(),f.remove()})}}function cn(e,t,n){const r=document.createComment("ehx-overview");e.before(r),t.append(e),n.push(()=>r.replaceWith(e))}function $v(e,t){const n=e.querySelectorAll(":scope > .homebox");if(!n.length)return;const r=Re("div","ehx-home-dashboard"),o=Re("div","ehx-home-account"),a=tt()==="ru",i={"image limits":["quota","Лимиты изображений"],ehtracker:["tracker","EHTracker"],"total gp gained":["income","Получено GP"],toplists:["rank","Рейтинги"],"moderation power":["power","Сила модерации"]};(n[0].previousElementSibling??n[0]).before(r),t.push(()=>r.remove());for(const s of n){const l=s.previousElementSibling;if(!l?.matches("h2"))continue;const c=xt(l),u=i[c.toLowerCase()],d=u?.[0]??"other",p=Re("section","ehx-home-section ehx-home-"+d);if(d==="quota"||d==="rank"?(o.parentElement||r.append(o),o.append(p)):d==="tracker"?r.prepend(p):r.append(p),cn(l,p,t),cn(s,p,t),a&&u&&!l.children.length){const m=[...l.childNodes];l.textContent=u[1],t.push(()=>l.replaceChildren(...m))}if(d==="tracker"){const m=s.querySelector("table"),_=m?.querySelectorAll("td.c1");if(m&&_?.length&&[..._].every(x=>x.nextElementSibling?.matches("td.c2"))){const x=Re("dl","ehx-home-metrics");for(const f of _){const v=Re("div",""),y=f.nextElementSibling,b=/^[\d,.]+(?:\s|$)/.test(xt(f))?[y,f]:[f,y];for(const[g,k]of b.entries()){const S=Re(g?"dd":"dt",""),A=[...k.childNodes];S.append(...A),t.push(()=>k.append(...A)),v.append(S)}x.append(v)}m.before(x),t.push(()=>x.remove()),cn(m,document.createElement("div"),t)}}if(d==="power")for(const m of s.querySelectorAll("td table tr"))!xt(m)&&!m.querySelector("a,img,input,button")&&cn(m,document.createElement("div"),t);Mv(s,c,t)}}function Nv(e,t){const n=Array.from(e.querySelectorAll(".stdb")),r=n[0]?.parentElement?.nextElementSibling?.querySelectorAll(".stdk"),o=Array.from(e.rows).filter(E=>E.querySelector(".stdv"));if(!n.length||!r||r.length!==n.length||o.length!==2)return;const a=o.map(E=>({label:xt(E.querySelector(".stdk")),values:Array.from(E.querySelectorAll(".stdv"),xt)}));if(a.some(E=>!E.label||E.values.length!==r.length))return;const i=tt()==="ru",s=n.map((E,C)=>{const T=a.map(V=>V.values[C]),R=T.map(V=>zo(V)??NaN),q=E.querySelectorAll("img,.ehx-chart-bar"),te=Array.from(q,V=>{const j=V.style.getPropertyValue("--bar-height")||V.style.height||V.getAttribute("height");return Number.parseFloat(j??"")});return{date:xt(r[C]),data:T,values:R,heights:te}}),l=s.every(E=>E.values.every(C=>Number.isSafeInteger(C)&&C>=0)),c=s.map(E=>l?E.values:E.heights);if(c.some(E=>E.length!==2||E.some(C=>!Number.isFinite(C)||C<0)))return;const u=Math.max(1,...c.flat()),d=Re("section","ehx-stats-chart"),p=e.nextElementSibling,m=Re("h2","ehx-stats-heading",xt(p?.matches("p")?p:null)),_=Re("div","ehx-stats-summary"),x=a.findIndex(E=>/^visits\b/i.test(E.label)),f=a.findIndex(E=>/^hits\b/i.test(E.label)),v=new Intl.NumberFormat(i?"ru-RU":"en-US",{maximumFractionDigits:1}).format;if(l){for(const[E,C]of a.entries()){const T=tl(s.map(V=>V.values[E]));if(!T)continue;const R=Re("div","ehx-stats-stat"),q=Re("span","",(i?"Сумма · ":"Sum · ")+C.label),te=(i?"Пик ":"Peak ")+v(T.peak);R.append(q,Re("b","",v(T.total)),Re("small","",(i?"В среднем ":"Average ")+v(T.mean)),Re("small","",T.peak?te+" · "+s[T.peakIndex].date:te)),_.append(R)}if(x>=0&&f>=0){const E=tl(s.map(T=>T.values[x])),C=tl(s.map(T=>T.values[f]));if(E?.total&&C){const T=v(C.total/E.total);m.append(Re("small","ehx-stats-ratio",(i?"Обращений за визит · ":"Hits per visit · ")+T))}}}if(!l&&e.closest(".ehx-gallery-report")){const E=s[s.length-1];a.forEach((C,T)=>{const R=Re("div","ehx-stats-stat");R.append(Re("span","",E.date+" · "+C.label),Re("b","",E.data[T])),_.append(R)})}const y=Re("div","ehx-stats-value"),b=Re("div","ehx-stats-columns"),g=Re("div","ehx-stats-axis");g.append(Re("span","",s[0].date),Re("span","",s.at(-1).date)),b.setAttribute("role","slider"),b.tabIndex=0,b.setAttribute("aria-label",xt(m)||(i?"Период":"Period")),b.setAttribute("aria-valuemin","1"),b.setAttribute("aria-valuemax",String(s.length));let k=-1;function S(E){const C=s[E];if(!C||k===E)return;b.children[k]?.removeAttribute("data-current"),k=E,b.children[E]?.setAttribute("data-current",""),b.setAttribute("aria-valuenow",String(E+1));const T=a.map((R,q)=>R.label+" "+C.data[q]);b.setAttribute("aria-valuetext",[C.date,...T].join(", ")),y.replaceChildren(Re("strong","",C.date),...T.map(R=>Re("span","",R)))}for(const[E,C]of c.entries()){const T=Re("div","ehx-stats-column");for(const R of C){const q=Re("i","");q.style.height=R/u*100+"%",T.append(q)}T.addEventListener("pointerenter",()=>S(E)),T.addEventListener("click",()=>S(E)),b.append(T)}b.addEventListener("keydown",E=>{const C=new Map([["ArrowLeft",k-1],["ArrowDown",k-1],["ArrowRight",k+1],["ArrowUp",k+1],["Home",0],["End",s.length-1]]).get(E.key);C!==void 0&&(E.preventDefault(),E.stopPropagation(),S(Math.max(0,Math.min(s.length-1,C))))}),S(s.length-1);const A=Re("details","ehx-stats-data"),L=Re("div","ehx-report-scroll");A.append(Re("summary","",i?"Таблица значений":"Data table"),L),d.append(m,_,y,b,g,A),e.before(d),t.push(()=>d.remove()),cn(e,L,t),p?.matches("p")&&!p.querySelector("a,button,input")&&cn(p,document.createElement("div"),t)}function zv(e,t){const n=e.querySelector(":scope > h1:is(#gn,.ehx-report-title)"),r=n?.nextElementSibling,o=r?.nextElementSibling,a=e.querySelector(':scope > #graphs + p > a[href*="/g/"]');if(!n||!r?.matches("p")||!o?.matches("table")||!o.querySelector('a[href*="toplist.php"]'))return;const i=tt()==="ru",s=Re("header","ehx-report-head"),l=Re("section","ehx-report-ranks"),c=Re("div","ehx-report-visits");if(e.classList.add("ehx-gallery-report"),n.before(s,l),t.push(()=>{s.remove(),l.remove(),e.classList.remove("ehx-gallery-report")}),cn(n,s,t),a){const p=a.parentElement;p.hidden=!0,t.push(()=>{p.hidden=!1}),cn(a,s,t)}const u=r.querySelector("strong");u&&/total of [\d,]+ visits?\./i.test(xt(r))?(c.append(Re("span","",i?"Всего визитов":"Total visits"),Re("b","",xt(u))),r.setAttribute("hidden",""),t.push(()=>r.removeAttribute("hidden"))):cn(r,c,t),l.append(c),cn(o,l,t);const d=o.querySelector("th");d&&!xt(d)&&(d.textContent=i?"Топ-листы":"Toplists",t.push(()=>{d.textContent=""}))}function Iv(e,t){const n=/^\/(home|stats|hentaiathome)\.php(?:[?#]|$)/.exec(t)?.[1];if(!n)return()=>{};const r=n==="home"?".homebox":n==="stats"?"#graphs":"#hathstats, #hct, .infot",o=e.querySelector(r)?.closest(".stuffbox");if(!o||o.hasAttribute("data-ehx-overview"))return()=>{};const a=[];if(o.setAttribute("data-ehx-overview",n),n==="home"&&$v(o,a),n==="stats"){zv(o,a);for(const i of o.querySelectorAll("#graphs > div > table"))Nv(i,a)}if(n==="hentaiathome")for(const i of o.querySelectorAll("#hathstats, #hct, table.infot")){const s=Re("div","ehx-report-scroll");i.before(s),a.push(()=>s.remove()),cn(i,s,a)}return()=>{for(;a.length;)a.pop()();o.removeAttribute("data-ehx-overview")}}function Rv(e){const t=e.textContent.trim().replace(/−/g,"-");if(!/^[+-]?(?:\d+|\d{1,3}(?:,\d{3})+)$/.test(t))return null;const n=BigInt(t.replaceAll(",","")),r=e.querySelector("span");return(r?.dataset.ehxTone==="bad"||r?.style.color==="red")&&n>0n?-n:n}function Dv(e){const t=e.textContent.trim().match(/^([\d,]+)\s+Hath\b/i);if(!t)return/\b(owned|purchased|active)\b/i.test(e.textContent)?"owned":"";const n=Number(t[1].replaceAll(",",""));return n<100?"low":n<1e3?"mid":"high"}function Ov(e,t,n){const r=e.closest(".logbox")?.previousElementSibling,o=r?.textContent.trim().match(/^Total\s+Karma\s*:\s*([+−-]?[\d,. ]+)$/i)?.[1];if(!r||!o)return()=>{};const a=document.createComment("ehx-karma");r.replaceWith(a);const i=document.createElement("span");return i.className="ehx-karma-total",i.textContent=(n?"Всего кармы ":"Total Karma ")+o,t.append(i),()=>a.replaceWith(r)}function Bv(e){return/^(More Thumbs|Thumbs Up|All Thumbs)$/.test(e)?"Thumbs":/^(More|Lots of|Too Many) Pages$/.test(e)?"Pages":e.replace(/ (?:[IVX]+|Mk\.\d+)$/,"")}function qv(e,t,n){const r=new Map,o=new Map;for(const i of t){const s=Bv(i.cells[0].textContent.trim());r.has(s)||r.set(s,[]),r.get(s).push(i)}const a=[...r].map(([i,s],l)=>{const c=e.createTBody();c.className="ehx-perk-card";const u=document.createElement("button");u.type="button";const d=document.createElement("strong");d.textContent=i;const p=document.createElement("span");u.append(d,p),c.insertRow().insertCell().append(u);const m=e.createTBody();m.id="ehx-perks-"+l,m.className="ehx-perk-details",u.setAttribute("aria-controls",m.id);for(const x of s){const f=document.createComment("ehx-perk");o.set(x,f),x.replaceWith(f),m.append(x)}const _=x=>{u.setAttribute("aria-expanded",String(x)),m.hidden=!x};return u.onclick=()=>{const x=m.hidden;for(const f of a)f.expand(!1);_(x)},{head:c,members:s,panel:m,info:p,expand:_}});return{update(i){let s=!0;for(const l of a){const c=l.members.filter(x=>!x.hasAttribute("data-ehx-filtered"));if(l.head.hidden=!c.length,l.expand(i&&s&&!!c.length),!c.length)continue;s=!1;const u=c.flatMap(x=>{const f=x.cells[2].textContent.trim().match(/^([\d,]+)\s+Hath\b/i);return f?[Number(f[1].replaceAll(",",""))]:[]}),d=Math.min(...u),p=Math.max(...u),m=l.members.length>1?(n?"Уровней ":"Tiers ")+c.length:"",_=u.length?(d===p?d:d+"–"+p)+" Hath":c.every(x=>x.dataset.ehxGroup==="owned")?n?"Куплено":"Owned":"";l.info.textContent=[m,_].filter(Boolean).join(" · ")}},destroy(){for(const[i,s]of o)s.replaceWith(i);for(const{head:i,panel:s}of a)i.remove(),s.remove()}}}function Hv(e,t){const n=()=>{},r=t==="/hathperks.php";if(!r&&t!=="/logs.php")return n;const o=[...e.querySelectorAll(r?".stuffbox table":".logbox table")].find(E=>{const C=E.rows[0]?.cells;return C&&(r?C[0]?.textContent.trim()==="Hath Perk":["Amount","Karma"].includes(C[1]?.textContent.trim()??""))});if(!o||o.hasAttribute("data-ehx-records"))return n;const a=tt()==="ru",i=o.rows[0]?.cells[1]?.textContent.trim()==="Karma",s=r?"perks":i?"karma":"credits",l=r?"Hath Perks":i?a?"Карма":"Karma":a?"Кредиты":"Credits",c=[...o.rows].slice(1).filter(E=>E.cells.length>=3&&!E.hidden);o.dataset.ehxRecords=s;const u=[],d=c.map(E=>{const C=[...E.cells].map(te=>te.textContent.trim()),T=r?null:Rv(E.cells[1]),R=r?Dv(E.cells[2]):T===null||T===0n?"":T>0n?"gain":"loss",q=r?"":C[0]?.match(/^\d{4}-\d{2}-\d{2}/)?.[0];if(R&&(E.dataset.ehxGroup=R),r){const te=E.cells[2],V=te.dataset.ehxPerk;if(V==="enabled"||V==="disabled"){const j=document.createElement("small");if(j.className="ehx-perk-status",j.textContent=V==="enabled"?a?"В оригинале ↗":"On original ↗":a?"Недоступно":"Unavailable",V==="enabled"){const Q=document.createElement("a");Q.href="https://e-hentai.org/hathperks.php",Q.rel="noopener noreferrer",Q.target="_blank",Q.textContent=j.textContent,j.replaceChildren(Q)}u.push(j),te.append(j)}}return{row:E,date:q,group:R,delta:T,text:C.join(" ").toLowerCase()}}),p=r?qv(o,c,a):null,m=document.createElement("div");m.className="ehx-record-tools";const _=document.createElement("strong");_.textContent=l;const x=document.createElement("output");x.setAttribute("aria-live","polite");const f=document.createElement("input");f.type="search",f.autocomplete="off",f.placeholder=r?a?"Название или описание":"Name or description":a?"Дата, сумма или текст":"Date, amount or text",f.setAttribute("aria-label",f.placeholder),f.onkeydown=E=>{E.key==="Enter"&&E.preventDefault()};const v=document.createElement("div");v.className="ehx-record-groups";const y=r?{low:"<100 Hath",mid:"100–999",high:"1,000+",owned:a?"Куплено":"Owned"}:{gain:a?"Начисления":"Gains",loss:a?"Списания":"Losses"},b=new Map;let g="";for(const[E,C]of Object.entries({"":a?"Все":"All",...y})){if(E&&!d.some(R=>R.group===E))continue;const T=document.createElement("button");T.type="button",T.textContent=C,T.onclick=()=>{g=E,L()},b.set(E,T),v.append(T)}const k=document.createElement("div");k.className="ehx-record-empty",k.textContent=c.length?a?"Совпадений нет":"No matching entries":a?"Записей пока нет":"No entries yet",r||m.append(_);const S=i?Ov(o,m,a):n;if(b.size>1&&m.append(v),c.length&&m.append(f),c.length)m.append(x);else if(o.setAttribute("data-ehx-empty",""),i){const E=document.createElement("strong");E.textContent=a?"История кармы пока пуста":"No karma history yet";const C=document.createElement("span");C.textContent=a?"Здесь появятся начисления и списания кармы.":"Karma gains and losses will appear here.",k.replaceChildren(E,C)}o.before(m),o.after(k);const A=new Intl.NumberFormat(a?"ru-RU":"en-US",{signDisplay:"exceptZero"});function L(){const E=f.value.toLowerCase().trim().split(/\s+/);let C=0n,T=!r,R=0,q;for(const{row:te,date:V,text:j,group:Q,delta:Y}of d){const B=(!g||g===Q)&&E.every(N=>j.includes(N));te.toggleAttribute("data-ehx-filtered",!B),te.toggleAttribute("data-ehx-new-day",B&&!!V&&!!q&&q!==V),B&&(q=V,R++,Y===null?T=!1:C+=Y)}for(const[te,V]of b)V.setAttribute("aria-pressed",String(te===g));x.textContent=R+" / "+c.length+(T&&R?(a?" · Итого ":" · Net ")+A.format(C):""),k.hidden=R>0,p?.update(!!f.value.trim())}return f.oninput=L,L(),()=>{p?.destroy(),S(),m.remove(),k.remove();for(const E of u)E.remove();delete o.dataset.ehxRecords,delete o.dataset.ehxEmpty;for(const E of c)delete E.dataset.ehxGroup,delete E.dataset.ehxFiltered,delete E.dataset.ehxNewDay}}function Fv(e){const t=e.querySelector("#coinselector"),n=t?.closest(".stuffbox");if(!t||!n||n.hasAttribute("data-ehx-donations"))return()=>{};const r=tt()==="ru",o=[];n.setAttribute("data-ehx-donations","");const a=t.querySelector("a:has([data-selected]):not([aria-current])");a&&(a.setAttribute("aria-current","page"),o.push(()=>a.removeAttribute("aria-current")));const i=(l,c)=>{const u=n.querySelector(l);if(!u||u.previousElementSibling?.matches("h1,h2,h3"))return;const d=document.createElement("h2");d.className="ehx-donation-section",d.textContent=c,u.before(d),o.push(()=>d.remove())};i("#bal",r?"Баланс":"Balance"),i("#tdon",r?"Уровни и бонусы":"Donation tiers and benefits");const s=n.querySelector("#tdon");if(s){const l=[...s.rows[0]?.cells??[]].flatMap(c=>Array(c.colSpan).fill(c.textContent.trim()));for(const c of[...s.rows].slice(1))if(!(c.id==="dlvl"||c.cells.length!==l.length))for(const[u,d]of[...c.cells].entries()){if(u<2||!l[u])continue;const p=document.createElement("span");p.className="ehx-donation-label",p.setAttribute("aria-hidden","true"),p.textContent=l[u],d.prepend(p),o.push(()=>p.remove())}}return()=>{for(const l of o)l();n.removeAttribute("data-ehx-donations")}}function Vu(e,t){switch(t.pathname){case"/home.php":case"/stats.php":case"/hentaiathome.php":return Iv(e,t.pathname);case"/logs.php":case"/hathperks.php":return Hv(e,t.pathname);case"/bounty.php":case"/toplist.php":return Pv(e,t);case"/exchange.php":return Lv(e);case"/bitcoin.php":return Fv(e);case"/news.php":return wv(e);default:return()=>{}}}function Uv(){const e=()=>{};if(location.pathname!=="/bounty_post.php"||!["upld.e-hentai.org","upld.exhentai.org"].includes(location.hostname))return e;const t=document.querySelector("#b.stuffbox"),n=t?.querySelector(":scope > form"),r=n?.querySelector('input[name="btitle"]');if(!t||!n||!r||!n.querySelector('textarea[name="btext"]')||t.hasAttribute("data-ehx-native-bounty"))return e;const o=[],a=tt()==="ru";t.setAttribute("data-ehx-native-bounty","");for(const l of n.querySelectorAll("td.l")){const c=l.querySelector(":scope > p:first-child");if(!c||l.querySelector("input,textarea,button,select,details"))continue;const u=[];for(let _=c.nextSibling;_;_=_.nextSibling)u.push(_);const d=u.map(_=>_.textContent).join("").trim();if(!d||d.length<175&&!l.parentElement?.querySelector("textarea"))continue;const p=document.createElement("details"),m=document.createElement("summary");m.textContent=a?"Показать инструкции":"View instructions",p.append(m,...u),c.after(p),o.push(()=>p.replaceWith(...u))}for(const l of n.querySelectorAll('input[type="radio"], input[type="checkbox"]')){const c=l.nextElementSibling;!l.id||!(c instanceof HTMLLabelElement)||c.hasAttribute("for")||(c.htmlFor=l.id,o.push(()=>c.removeAttribute("for")))}const i=document.createElement("span");i.className="ehx-bounty-count";function s(){i.textContent=r.value.length+" / "+r.maxLength}return r.maxLength>0&&(r.after(i),r.addEventListener("input",s),s()),()=>{r.removeEventListener("input",s),i.remove();for(const l of o)l();t.removeAttribute("data-ehx-native-bounty")}}function Gu(e){const t=document.getSelection();return!t||t.isCollapsed||!t.rangeCount||!e.contains(t.anchorNode)||!e.contains(t.focusNode)?"":t.toString().trim()}function Yu(e){return e.replaceAll("[","［").replaceAll("]","］")}function jv(){const e=document.getElementById("cdiv"),t=document.querySelector("#formdiv textarea[name=commenttext_new], #formdiv textarea"),n=t?.closest("#formdiv");if(!e||!t||!n||t.readOnly||t.disabled||e.hasAttribute("data-ehx-quotes"))return()=>{};const r=tt()==="ru",o=document.getElementById("postnewcomment"),a=new Set,i=new Map;e.setAttribute("data-ehx-quotes","");const s=c=>{const u=c.querySelector(".c2"),d=c.querySelector(".c6");if(!u||!d||u.querySelector(".ehx-quote-comment")||!d.textContent.trim())return;const p=document.createElement("button");p.type="button",p.className="ehx-quote-comment",p.textContent=r?"Цитировать":"Quote",p.title=r?"Цитировать выделенный текст или весь комментарий":"Quote selected text or the entire comment",p.onmousedown=m=>{m.button===0&&Gu(d)&&m.preventDefault()},p.onclick=()=>{if(!t.isConnected||t.disabled||t.readOnly||d.querySelector("textarea"))return;const m=Gu(d)||d.innerText.trim();if(!m)return;const _=u.querySelector(".c3 a")?.textContent.trim(),x=t.value.length,v=(x&&!t.value.endsWith(`
`)?`
`:"")+(_?Yu(_)+`:
`:"")+Yu(m).split(`
`).map(y=>"> "+y).join(`
`)+`
`;if(t.maxLength>=0&&x+v.length>t.maxLength){window.alert(r?"Цитата не помещается. Выделите более короткий фрагмент.":"The quote exceeds the character limit. Select a shorter passage.");return}for(const y of[n,t.form])!y||i.has(y)||(i.set(y,y.getAttribute("hidden")),y.hidden=!1,y.setAttribute("data-ehx-quote-open",""));o&&!o.contains(t)&&o.setAttribute("data-ehx-quote-hide",""),t.dispatchEvent(new Event("ehx:write")),t.setRangeText(v,x,x,"end"),t.dispatchEvent(new Event("input",{bubbles:!0})),t.focus({preventScroll:!0}),t.scrollIntoView({block:"center"})},u.insertBefore(p,u.querySelector(":scope > .c4, :scope > .c5")),a.add(p)};e.querySelectorAll(".c1").forEach(s);const l=new MutationObserver(c=>{for(const u of c)for(const d of u.addedNodes)d instanceof Element&&(d.matches(".c1")&&s(d),d.querySelectorAll(".c1").forEach(s))});return l.observe(e,{childList:!0,subtree:!0}),()=>{l.disconnect();for(const c of a)c.remove();for(const[c,u]of i)c.removeAttribute("data-ehx-quote-open"),u!==null&&c.setAttribute("hidden",u);o?.removeAttribute("data-ehx-quote-hide"),e.removeAttribute("data-ehx-quotes")}}const Wv={b:"strong",i:"em",u:"u",s:"del",url:"span"};function Xu(e){const t=e.trim().replace(/^"([^"]+)"$/,"$1");if(!/^https?:\/\//i.test(t)||/[\s\p{Cc}\p{Cf}]/u.test(t))return null;try{const n=new URL(t);return n.username||n.password||n.port?null:n.hostname==="forums.e-hentai.org"||/^(e-hentai|exhentai)\.org$/.test(n.hostname)&&/^\/g\/\d+\/[a-z0-9]+\/?$/i.test(n.pathname)?t:null}catch{return null}}function Kv(e,t){const n=t.ownerDocument,r=n.createDocumentFragment(),o=[],a=u=>(o.at(-1)?.el??r).append(u);function i(u){if(o.some(p=>p.tag==="url")){a(u);return}let d=0;for(const p of u.matchAll(/https?:\/\/[^\s<>\[\]"]+/gi)){const m=p[0].replace(/[.,;!?]+$/,"");if(!URL.canParse(m))continue;const _=n.createElement("span");_.title=m,_.textContent=m,_.className="ehx-cmt-link",a(u.slice(d,p.index)),a(_),d=p.index+m.length}a(u.slice(d))}const s=e.replace(/\r\n?/g,`
`),l=/\[(\/?)(b|i|u|s|url)(?:=([^\[\]\n]*))?\]/gi;let c=0;for(let u=l.exec(s);u;u=l.exec(s)){const d=u[2].toLowerCase();if(u[3]!==void 0&&(u[1]||d!=="url"))continue;if(u[1]){const m=o.at(-1);if(!m||m.tag!==d)continue;if(i(s.slice(c,u.index)),c=l.lastIndex,o.pop(),d==="url"){const _=Xu(m.url??m.el.textContent);if(!_){a(s.slice(m.start,c));continue}m.el.title=_,m.el.className="ehx-cmt-link"}a(m.el);continue}if(o.length>=24)break;a(s.slice(c,u.index)),c=l.lastIndex;const p=n.createElement(Wv[d]);o.push({tag:d,start:u.index,el:p,url:u[3]})}o.length?r.append(s.slice(o[0].start)):i(s.slice(c)),t.replaceChildren(r)}function Ut(e,t=""){const n=document.createElement("div");return n.className="ehx-cmt-"+e,n.textContent=t,n}function Io(e,t,n,r=t){const o=document.createElement("button");return o.type="button",o.className="ehx-cmt-btn ehx-cmt-"+e,o.textContent=t,o.title=r,o.setAttribute("aria-label",r),o.onclick=n,o}function Ju(e=document.querySelector('#formdiv textarea[name="commenttext_new"], #formdiv textarea')){if(!e?.parentNode||e.readOnly||e.disabled||e.closest(".ehx-cmt-editor"))return()=>{};const t=e,n=tt()==="ru",r=!!t.closest("#formdiv"),o=Ut("editor"),a=Ut("header"),i=Ut("modes"),s=Ut("tools"),l=Ut("panes"),c=Ut("preview"),u=Ut("meta"),d=Ut("count"),p=Ut("status");p.setAttribute("role","status");const m=Ut("address"),_=document.createElement("input");_.type="text",_.placeholder="https://",_.autocomplete="off",_.setAttribute("aria-label",n?"Адрес ссылки":"Link address"),m.hidden=!0,c.tabIndex=0,c.setAttribute("role","region"),c.setAttribute("aria-label",n?"Предпросмотр":"Preview"),i.setAttribute("role","group"),i.setAttribute("aria-label",n?"Режим редактора":"Editor mode");let x="write";const f=new Map,v=new Map,y=n?"Локальный просмотр · На сайте оформление может отличаться":"Local preview · Formatting may differ on the site",b=r?n?"Ctrl+Enter для отправки":"Ctrl+Enter to post":"BBCode",g=()=>{const j=t.value,Q=j.length,Y=j.replace(/\[\/?(?:b|i|u|s|url)(?:=[^\]\n]+)?\]/gi," ").match(/\S+/g)?.length??0;if(d.textContent=Y+(n?" сл.  ·  ":Y===1?" word  ·  ":" words  ·  ")+Q+(t.maxLength>=0?" / "+t.maxLength:n?" симв.":" chars"),p.textContent=x==="write"?b:y,x!=="write")if(j.trim())Kv(j,c);else{const B=Ut("empty");B.append(Ut("empty-title",n?"Здесь появится комментарий":"Your preview will appear here"),Io("start",n?"Начать писать":"Start writing",A)),c.replaceChildren(B)}};function k(){_.value="",_.removeAttribute("aria-invalid"),m.hidden=!0}function S(j){k(),x=j,o.dataset.mode=x;for(const[Q,Y]of f)Y.setAttribute("aria-pressed",String(Q===x));s.hidden=x==="preview",c.hidden=x==="write",g()}function A(){S("write"),t.focus({preventScroll:!0})}for(const[j,Q]of[["write",n?"Текст":"Write"],["split",n?"Рядом":"Split"],["preview",n?"Просмотр":"Preview"]]){const Y=Io(j==="preview"?"toggle":j,Q,()=>{S(j),j!=="preview"&&t.focus({preventScroll:!0})});f.set(j,Y),i.append(Y)}function L(j){const Q=t.selectionStart,Y=t.value.slice(0,Q),B=j==="url"?Y.match(/\[url(?:=[^\]\r\n]+)?\]$/i)?.[0]:"["+j+"]";return B&&Y.endsWith(B)&&t.value.startsWith("[/"+j+"]",t.selectionEnd)?B:""}function E(){for(const[j,Q]of v)Q.setAttribute("aria-pressed",String(!!L(j)))}function C(j,Q){if(t.disabled||t.readOnly||x==="preview")return;const{selectionStart:Y,selectionEnd:B,value:N}=t,ae=N.slice(Y,B),P=L(j);if(!P&&j==="url"&&!Q&&!/^https?:\/\/[^\s\[\]]+$/i.test(ae)){m.hidden=!1,p.textContent=n?"BBCode только для галерей и форума. Остальные адреса вставляются текстом.":"BBCode for galleries and forums only. Other addresses are inserted as text.",_.focus();return}const O=j==="url"&&!P&&!Xu(Q||ae),$=O?"":Q&&ae?"[url="+Q+"]":"["+j+"]",W=O?"":"[/"+j+"]",H=O&&Q&&ae?ae+" "+Q:ae||Q||"",re=P?ae:$+H+W,z=Y-P.length,D=P?B+W.length:B;if(t.maxLength>=0&&N.length-(D-z)+re.length>t.maxLength){p.textContent=n?"Превышен лимит символов":"Character limit exceeded";return}k(),t.focus({preventScroll:!0}),t.setSelectionRange(z,D),(!re||!document.execCommand?.("insertText",!1,re))&&(t.setRangeText(re,z,D,"end"),t.dispatchEvent(new Event("input",{bubbles:!0})));const Z=P?z:Y+$.length;t.setSelectionRange(Z,Z+H.length),E()}function T(){const j=_.value.trim();if(/^https?:\/\/[^\s\[\]]+$/i.test(j)&&URL.canParse(j)&&!new URL(j).username&&!new URL(j).password){C("url",j);return}_.setAttribute("aria-invalid","true"),p.textContent=n?"Нужен адрес http:// или https://":"Enter an http:// or https:// address",_.focus()}function R(){k(),g(),t.focus()}m.append(_,Io("insert",n?"Вставить":"Insert",T),Io("cancel",n?"Отмена":"Cancel",R)),_.onkeydown=j=>{j.key!=="Enter"&&j.key!=="Escape"||(j.preventDefault(),j.stopPropagation(),j.key==="Enter"?T():R())};const q=[["b","B",n?"Жирный":"Bold"],["i","I",n?"Курсив":"Italic"],["u","U",n?"Подчеркнуть":"Underline"],["s","S",n?"Зачеркнуть":"Strike"],["url",n?"Ссылка":"Link"]];for(const[j,Q,Y]of q){const B=j==="url"?"K":["b","i","u"].includes(j)?Q:"",N=Io(j,Q,()=>C(j),(Y??Q)+(B?" · Ctrl+"+B:""));v.set(j,N),s.append(N)}const te=j=>{if(j.defaultPrevented||j.isComposing||j.altKey||j.shiftKey||!(j.ctrlKey||j.metaKey))return;const Q=new Map([["KeyB","b"],["KeyI","i"],["KeyU","u"],["KeyK","url"]]).get(j.code);if(Q)j.preventDefault(),j.repeat||C(Q);else if(r&&j.key==="Enter"&&j.isTrusted){j.preventDefault();const Y=t.form;if(!Y||j.repeat||!t.value.trim())return;const B=Y.querySelector('input[type="submit"],button[type="submit"]');B&&!B.disabled?Y.requestSubmit(B):B||Y.requestSubmit()}};t.before(o),a.append(i,s),l.append(t,c),u.append(p,d),o.append(a,m,l,u);const V=()=>queueMicrotask(g);return t.form?.addEventListener("reset",V),t.addEventListener("keydown",te),t.addEventListener("input",g),t.addEventListener("selectionchange",E),t.addEventListener("ehx:write",A),t.addEventListener("focus",k),S(x),()=>{t.form?.removeEventListener("reset",V),t.removeEventListener("keydown",te),t.removeEventListener("input",g),t.removeEventListener("selectionchange",E),t.removeEventListener("ehx:write",A),t.removeEventListener("focus",k),o.replaceWith(t)}}function rl(e){const t=document.createElement("span");return t.className=e,t.setAttribute("role","status"),t}function Vv(e,t){const n=[...e.querySelectorAll("table.mt tr:has(> .gtc1)")].map(l=>({row:l,title:l.querySelector(".gtc1").textContent.toLowerCase(),checkbox:l.querySelector('input[type="checkbox"]')}));if(!n.length)return()=>{};const r=document.createElement("div");r.className="ehx-upload-search";const o=document.createElement("input");o.type="search",o.placeholder=t?"Поиск по названиям на странице":"Find a title on this page",o.setAttribute("aria-label",o.placeholder);const a=rl("ehx-upload-count"),i=()=>{const l=o.value.trim().toLowerCase();let c=0,u=0;for(const{row:p,title:m,checkbox:_}of n){const x=_?.checked,f=m.includes(l);x&&u++,f&&c++,p.toggleAttribute("data-ehx-upload-filtered",!f&&!x)}const d=c+" / "+n.length+(u?(t?" · выбрано ":" · selected ")+u:"");a.textContent!==d&&(a.textContent=d)},s=l=>{l.target instanceof Element&&l.target.closest("tr.gtr")&&i()};return o.addEventListener("input",i),e.addEventListener("change",i),e.addEventListener("click",s),r.append(o,a),e.prepend(r),i(),()=>{e.removeEventListener("change",i),e.removeEventListener("click",s),r.remove();for(const{row:l}of n)l.removeAttribute("data-ehx-upload-filtered")}}function Gv(e,t){const n=e.querySelector("#m td#d"),r=e.querySelector("#ulcomment")?.closest("td"),o=e.querySelector("td#s"),a=n?.parentElement,i=n?.closest("#m");if(!a||!i||!n||!r||!o||a.children.length!==1||n.rowSpan!==2||r.rowSpan!==2||r.parentElement?.nextElementSibling!==a||o.parentElement?.previousElementSibling!==a)return()=>{};const s=document.createComment("gallery status"),l=document.createElement("details");l.className="ehx-gallery-status",l.open=window.matchMedia("(min-width: 1100px)").matches||new URLSearchParams(location.search).get("act")!=="new";const c=document.createElement("summary");c.textContent=t?"Состояние галереи":"Gallery status";const u=document.createElement("table"),d=[r.getAttribute("rowspan"),n.getAttribute("rowspan"),o.getAttribute("colspan")];return a.before(s),r.rowSpan=n.rowSpan=1,o.colSpan=2,u.createTBody().append(a),l.append(c,u),i.before(l),()=>{s.replaceWith(a),[r,n,o].forEach((p,m)=>{const _=m===2?"colspan":"rowspan";d[m]==null?p.removeAttribute(_):p.setAttribute(_,d[m])}),l.remove()}}function Yv(e,t){const n=e.form,r=n?.querySelector("#gname_en"),o=n?.querySelector("#tos"),a=n?.querySelector("#u > h2");if(!n||!r||!o||!a)return()=>{};const i=document.createElement("div");i.className="ehx-upload-requirements";const s=rl("ehx-upload-message"),l=(m,_)=>{const x=document.createElement("button");return x.type="button",x.textContent=_,x.onclick=()=>{m.closest("label")?.scrollIntoView({block:"center"}),m===r&&m.scrollIntoView({block:"center"}),m.focus({preventScroll:!0})},x},c=l(r,t?"Указать название":"Enter gallery title"),u=l(o,t?"Перейти к условиям":"Review terms"),d=()=>{i.hidden=!e.disabled,c.hidden=!!r.value,u.hidden=o.checked,s.textContent=c.hidden&&u.hidden?e.title:t?"Для выбора файлов заполните название и подтвердите условия.":"To choose files, enter a title and accept the Terms of Service.",s.textContent||(i.hidden=!0)};i.append(s,c,u),a.after(i);const p=new MutationObserver(d);return p.observe(e,{attributes:!0,attributeFilter:["disabled","title"]}),r.addEventListener("input",d),o.addEventListener("change",d),d(),()=>{p.disconnect(),r.removeEventListener("input",d),o.removeEventListener("change",d),i.remove()}}function Xv(e,t){const n=rl("ehx-upload-summary"),r=()=>{const i=e.files;if(!i?.length){n.textContent="";return}let s=0;for(const l of i)s+=l.size;n.textContent=(t?"Файлов — ":"Files — ")+i.length+" · "+(s/1048576).toFixed(2)+(t?" МиБ":" MiB")},o=()=>queueMicrotask(r),a=e.form;return e.after(n),e.addEventListener("change",r),a?.addEventListener("reset",o),r(),()=>{e.removeEventListener("change",r),a?.removeEventListener("reset",o),n.remove()}}function Jv(){const e=()=>{};if(!["upld.e-hentai.org","upld.exhentai.org"].includes(location.hostname))return e;const t=location.pathname.match(/^\/(?:upld\/)?(manage|managefolders|managegallery)\/?$/)?.[1],n=document.body;if(!t||!n||n.hasAttribute("data-ehx-upload"))return e;n.dataset.ehxUpload=t;const r=tt()==="ru",o=[];for(const i of n.querySelectorAll("#lb a[href]"))i.pathname!==location.pathname||i.search!==location.search||(i.setAttribute("data-ehx-upload-current",""),o.push(()=>i.removeAttribute("data-ehx-upload-current")));const a=document.getElementById("m");if(t==="manage"&&a&&o.push(Vv(a,r)),t==="managegallery"){o.push(Ju(document.querySelector("#uploadform #ulcomment")));const i=document.querySelector("form#uploadform");i&&o.push(Gv(i,r));const s=i?.querySelector('input[type="file"]#uploadfiles');s?.form&&o.push(Yv(s,r),Xv(s,r))}return()=>{for(const i of o)i();n.removeAttribute("data-ehx-upload")}}const Zv={"/":"M3 3h7v7H3zM14 3h7v7h-7zM3 14h7v7H3zM14 14h7v7h-7z","/popular":"M12 22C2 22 2 11 8 7q0 4 2 4 4-4 2-9 10 6 8 14-1 6-8 6Z","/torrents.php":"M12 3v12m-5-5 5 5 5-5M3 16v5h18v-5","/favorites.php":"M12 21 4 13C-2 6 7 0 12 7c5-7 14-1 8 6Z","/mytags":"M3 3h9l10 10-9 9L3 12ZM8 7a1 1 0 1 0 0 2 1 1 0 1 0 0-2","/home.php":"M2 11 12 2l10 9M5 9v12h5v-7h4v7h5V9","/toplist.php":"M3 21V10h6v11m0 0V3h6v18m0 0v-7h6v7H3","/bounty.php":"M6 3h12v5a6 6 0 1 1-12 0ZM6 5H2q0 7 5 7m11-7h4q0 7-5 7m-5 2v6m-5 1h10","/news.php":"M5 3h16v16q0 2-2 2H5q-3 0-3-3V8h3Zm4 5h8M9 12h8m-8 4h5",upload:"M12 16V3M7 8l5-5 5 5M3 16v5h18v-5",switch:"M3 7h17l-4-4m5 14H4l4 4",forum:"M3 4h18v13H9l-6 4ZM7 9h10M7 13h6",wiki:"M12 6Q8 3 2 5v15q5-2 10 0 5-2 10 0V5q-6-2-10 1v14",game:"M3 3l5 1 12 15M21 3l-5 1L4 19M3 14l6 6m6 0 6-6M3 21l3-3m12 0 3 3",tor:"M12 2 3 6v5q0 7 9 11 9-4 9-11V6Z"};function Qv(e){const t=e.hostname,n=t.includes(".onion")?"tor":t.startsWith("forums.")?"forum":t.includes("ehwiki")?"wiki":t.includes("hentaiverse")?"game":t.startsWith("upld.")||e.pathname.startsWith("/upld/")?"upload":e.closest("[data-ehx-nav]")?"switch":e.pathname;if(n==="/watched"||n==="/uconfig.php")return Jc(n==="/watched"?"eye":"settings","ehx-nav-icon");const r=Zv[n];return r?Zu(r,"ehx-nav-icon"):null}function Zu(e,t){const n=document.createElementNS("http://www.w3.org/2000/svg","svg");n.setAttribute("viewBox","0 0 24 24"),n.setAttribute("aria-hidden","true"),n.classList.add(t);const r=document.createElementNS(n.namespaceURI,"path");return r.setAttribute("d",e),n.append(r),n}function e0(){const e=document.getElementById("nb");if(!e)return()=>{};const t=[];function n(){for(const o of e.querySelectorAll("a[href]")){if(o.querySelector(".ehx-nav-icon"))continue;const a=Qv(o);if(!a)continue;const i=o.getAttribute("title"),s=o.textContent?.trim()||i;if(!s)continue;const l=o.getAttribute("aria-label");i||(o.title=s),l||o.setAttribute("aria-label",s),o.prepend(a),t.push(()=>{a.remove(),i||o.removeAttribute("title"),l||o.removeAttribute("aria-label")})}}n();const r=new MutationObserver(n);return r.observe(e,{childList:!0}),()=>{r.disconnect(),t.forEach(o=>o())}}const Ro="ehx.hv.encounter",ol="ehx.hv.nextCheck",Xa="ehx:encounter",Qu=30*6e4,ep="https://e-hentai.org/news.php";function tp(e){try{const t=new URL(e,"https://e-hentai.org/");if(t.origin==="https://hentaiverse.org"&&!t.username&&!t.password)return t.href}catch{}return""}function np(e){const t=tp(e.querySelector("a[href]")?.getAttribute("href")??"");if(!t)return"";const n=Date.now()+Qu;return kr(Ro,{href:t,expires:n}),kr(ol,n),window.dispatchEvent(new Event(Xa)),t}function al(e){if(!e.includes("eventpane"))return;const t=document.createElement("template");t.innerHTML=e;const n=t.content.querySelector("#eventpane");n&&np(n)}function il(e){ga(Ro,null)?.href===e&&(kr(Ro,null),window.dispatchEvent(new Event(Xa)))}function t0(e){const t=()=>{};if(!["exhentai.org","e-hentai.org"].includes(location.hostname))return t;const n=document.querySelector("body > #eventpane");if(n){const c=np(n),u=n.querySelector("a");if(!c||!u)return t;const d=p=>{p.button!==2&&il(c)};return u.addEventListener("click",d),u.addEventListener("auxclick",d),()=>{u.removeEventListener("click",d),u.removeEventListener("auxclick",d)}}if(location.hostname!=="exhentai.org")return t;let r,o;function a(){if(!r?.isConnected)return;const c=document.querySelector("dialog.ehx-portal[open] > header")??document.querySelector("body > #nb");c&&r.previousElementSibling!==c&&c.after(r)}function i(){const c=ga(Ro,null);if(c&&c.expires>Date.now()&&r?.isConnected&&r.querySelector("a")?.href===c.href||(clearTimeout(o),r?.remove(),!c))return;const u=c.expires-Date.now(),d=tp(c.href);if(!d||!(u>0&&u<=Qu)){kr(Ro,null);return}const p=document.querySelector("body > #nb");if(!p||document.querySelector("#eventpane"))return;const m=tt()==="ru";r=document.createElement("div"),r.id="eventpane",r.setAttribute("role","status");const _=document.createElement("div");_.textContent=m?"Вы встретили монстра!":"You have encountered a monster!";const x=document.createElement("div"),f=document.createElement("a");f.href=d,f.target="_blank",f.rel="noopener noreferrer",f.textContent=m?"В бой в HentaiVerse ↗":"Fight in the HentaiVerse ↗",f.addEventListener("click",()=>il(d)),f.addEventListener("auxclick",v=>{v.button===1&&il(d)}),x.append(f),r.append(_,x),p.after(r),a(),o=window.setTimeout(i,u)}let s=!0;function l(){document.hidden||(i(),!(!e||!s)&&(s=!1,!(r?.isConnected||ga(ol,0)>Date.now())&&(kr(ol,Date.now()+5*6e4),pt({url:ep,priority:1,timeout:12e3,redirect:"error"}).then(c=>{c.status===200&&(!c.finalUrl||c.finalUrl===ep)&&al(c.text)}).catch(t))))}return window.addEventListener(Xa,i),document.addEventListener("toggle",a,!0),window.addEventListener("focus",i),document.addEventListener("visibilitychange",l),l(),()=>{window.removeEventListener(Xa,i),document.removeEventListener("toggle",a,!0),window.removeEventListener("focus",i),document.removeEventListener("visibilitychange",l),clearTimeout(o),r?.remove()}}function n0(e){const t=o=>Element.prototype.getAttribute.call(e,o);if(e.localName!=="form"||t("action")!==""||t("method")?.toUpperCase()!=="POST"||t("enctype")?.toLowerCase()!=="multipart/form-data")return!1;const n=new Set(["btitle:text","btext:textarea","bimage:file","reward_cred:text","reward_hath:text","btype:radio:0","btype:radio:1","btype:radio:2","minrank:radio:0","minrank:radio:1","minrank:radio:2","minrank:radio:3","minrank:radio:4","acceptable_1:checkbox:on","acceptable_4:checkbox:on","acceptable_8:checkbox:on","acceptable_16:checkbox:on","submit:submit:Post Bounty"]),r=Element.prototype.querySelectorAll.call(e,"input,textarea,button,select");for(const o of r){if(o.matches(":disabled,[disabled],[form],[formaction],[formenctype],[formmethod],[multiple]"))return!1;const a=o.getAttribute("name"),i=o.localName==="input"?(o.getAttribute("type")||"text").toLowerCase():o.localName==="button"?"submit":o.localName,s=o.getAttribute("value")??(i==="checkbox"?"on":""),l=["checkbox","radio","submit"].includes(i)?":"+s:"";if(!n.delete(a+":"+i+l))return!1}return n.size===0}function r0(e,t){if(!n0(e))return null;const n=tt()==="ru",r=document.createElement("div");r.className="ehx-bounty-post";function o(L,E,C=!1){const T=document.createElement("label");return C&&(T.className="ehx-bounty-wide"),T.append(L,E),r.append(T),E}function a(L,E){const C=o(L,document.createElement("select"));return E.forEach((T,R)=>C.add(new Option(T,String(R)))),C}function i(L){const E=o(L,document.createElement("input"));return E.inputMode="numeric",E.maxLength=10,E.placeholder="0",E.autocomplete="off",E}const s=o(n?"Название":"Title",document.createElement("input"),!0);s.maxLength=80,s.required=!0;const l=o(n?"Описание":"Description",document.createElement("textarea"),!0);l.rows=5,l.required=!0;const c=a(n?"Тип задания":"Bounty type",n?["Обычное","Перевод","Редактирование"]:["Standard","Translation","Editing"]),u=a(n?"Минимальный ранг":"Minimum rank",[n?"Без ранга":"Unranked","C","B","A","S"]),d=i(n?"Кредиты":"Credits"),p=i("Hath"),m=document.createElement("small");m.textContent=n?"Минимальная награда — 25 000 кредитов или 5 Hath.":"Minimum reward — 25,000 Credits or 5 Hath.",r.append(m);const _=o(n?"Изображение JPG или PNG (необязательно)":"JPG or PNG image (optional)",document.createElement("input"),!0);_.type="file",_.accept="image/jpeg,image/png,.jpg,.jpeg,.png";const x=document.createElement("fieldset"),f=document.createElement("legend");f.textContent=n?"Как передать результат":"Accepted delivery methods",x.append(f);const y=[["acceptable_1",n?"Галереи":"Galleries"],["acceptable_4",n?"Файлообменник":"File locker"],["acceptable_8","BitTorrent"],["acceptable_16",n?"Другое":"Other"]].map(([L,E])=>{const C=document.createElement("input");C.type="checkbox",C.checked=L==="acceptable_1";const T=document.createElement("label");return T.append(C,E),x.append(T),{key:L,box:C}}),b=document.createElement("span");b.setAttribute("role","alert");const g=document.createElement("button");g.type="button",g.textContent=n?"Опубликовать задание…":"Post bounty…";const k=document.createElement("div");k.append(b,g),r.append(x,k);function S(L,E){b.textContent=E,L.focus()}let A=!1;return g.addEventListener("click",L=>{if(!L.isTrusted||A||!r.isConnected)return;b.textContent="";const E=s.value.trim(),C=l.value.trim(),T=/[\p{Cc}\u2028\u2029\u202a-\u202e\u2066-\u2069]/u;if(!E||E.length>80||T.test(E))return S(s,n?"Введите название до 80 символов.":"Enter a title of up to 80 characters.");if(!C)return S(l,n?"Добавьте описание.":"Enter a description.");if(!/^[0-2]$/.test(c.value)||!/^[0-4]$/.test(u.value))return;const R=d.value.trim()||"0",q=p.value.trim()||"0",te=/^(0|[1-9]\d{0,9})$/;if(!te.test(R)||!te.test(q))return S(te.test(q)?d:p,n?"Укажите целые неотрицательные числа.":"Use non-negative whole numbers.");if(Number(R)<25e3&&Number(q)<5)return S(q==="0"?d:p,m.textContent);const V=y.filter(B=>B.box.checked);if(!V.length)return S(x.querySelector("input"),n?"Выберите способ передачи.":"Choose a delivery method.");const j=_.files?.[0];if(j&&(!j.size||T.test(j.name)||!/\.(jpe?g|png)$/i.test(j.name)||j.type&&!["image/jpeg","image/png"].includes(j.type)))return S(_,n?"Выберите файл JPG или PNG.":"Choose a JPG or PNG file.");const Q=new FormData;Q.set("btitle",E),Q.set("btext",C),Q.set("btype",c.value),Q.set("minrank",u.value),Q.set("reward_cred",R),Q.set("reward_hath",q),j&&Q.set("bimage",j);for(const{key:B}of V)Q.set(B,"on");Q.set("submit","Post Bounty");const Y=[n?"Опубликовать задание на E-Hentai и выделить награду?":"Publish this bounty on E-Hentai and commit the reward?",(n?"Общая награда — ":"Total reward — ")+R+" Credits + "+q+" Hath",(n?"Название — ":"Title — ")+E,(n?"Файл — ":"File — ")+(j?.name??(n?"нет":"none"))];window.confirm(Y.join(`
`))&&(A=!0,g.disabled=!0,t(Q))}),r}const o0=[{path:"/home.php",fields:"",button:"reset_imagelimit",value:"Unlock Quota"},{path:"/home.php",fields:"",button:"reset_torrent_key",value:"Reset Torrent Key"},{path:"/bitcoin.php",fields:"",button:"create",value:"Create wallet"},{path:"/bitcoin.php",fields:"sendtomember",button:"send",value:"Send"},{path:"/bitcoin.php",fields:"donation_amount",button:"donate",value:"Apply Donation"},{path:"/bitcoin.php",fields:"aas_slotcount aas_slottype",button:"aas",value:"Purchase Slots"},{path:"/exchange.php",fields:"bid_count bid_price",button:"",value:"Buy"},{path:"/exchange.php",fields:"ask_count ask_price",button:"",value:"Sell"},{path:"/bounty.php",fields:"search t s",button:"",value:"Search"},{path:"/bounty.php",fields:"grant_cred grant_hath",button:"addreward",value:"Submit Additional Reward"},{path:"/bounty.php",fields:"ctext",button:"claimbounty",value:"Accept Bounty"},{path:"/bounty.php",fields:"ctext",button:"claimbounty",value:"Claim Bounty"}];function a0(e){return[...e.searchParams].every(([t,n])=>t==="act"?["topt","tops","tope"].includes(n):["t","s","search","p","page"].includes(t))}function i0(e,t,n,r){let o;try{o=new URL(t,e)}catch{return null}const a=e.pathname==="/bounty.php"&&/^\?bid=[1-9]\d*$/.test(e.search),i=e.pathname==="/bounty.php"&&!a,s=e.pathname==="/exchange.php",l=e.pathname==="/bitcoin.php";if([e,o].some(d=>d.origin!=="https://e-hentai.org"||d.username||d.password||d.pathname!==e.pathname||(s?!/^\?t=(gp|hath)$/.test(d.search):l?!/^(?:\?coin=(?:BTC|BCH))?$/.test(d.search):i?!a0(d):a?d.search!==e.search:d.search))||n.toUpperCase()!==(i?"GET":"POST")||!i&&o.search!==e.search)return null;o.hash="";const c=new Map(r.map(d=>[d.name,d]));if(c.size!==r.length)return null;if(i)for(const[d,p]of[["dc1","Search Bounties"],["dc2","Clear"]]){const m=c.get(d);m?.type==="button"&&m.value===p&&c.delete(d)}const u=c.get("actionkey");if(s&&(u?.type!=="hidden"||!/^[a-zA-Z0-9_-]{1,256}$/.test(u.value)))return null;for(const d of o0){if(d.path!==e.pathname||i!==(d.value==="Search"))continue;const p=d.fields?d.fields.split(" "):[];if(p.length+ +!!d.button+Number(s)!==c.size)continue;const m=c.get(d.button);if(d.button==="create"){if(m?.type!=="hidden"||m.value!=="")continue}else if(d.button&&(m?.type!=="submit"||m.value!==d.value))continue;if(!p.every(x=>c.get(x)?.type===(x==="ctext"?"textarea":["t","s","aas_slottype"].includes(x)?"select":"text")))continue;const _=r.some(x=>x.disabled);return{keys:p,disabled:_,title:d.value,serialize(x){if(_||x.length!==p.length)return null;const f=new URLSearchParams;s&&u&&f.set("actionkey",u.value);for(const[b,g]of p.entries()){let k=x[b]?.trim()??"";if(/[\p{Cc}\p{Cf}]/u.test(g==="ctext"?k.replace(/[\r\n]/g,""):k))return null;switch(g){case"ctext":if(k.length>1e4)return null;k=k.replace(/\r\n?|\n/g,`\r
`);break;case"grant_cred":case"grant_hath":if(k||="0",!/^(?:0|[1-9]\d{0,9})$/.test(k))return null;break;case"search":if(k.length>256)return null;break;case"s":case"t":if(!/^[\w-]{0,32}$/.test(k))return null;break;case"sendtomember":if(!k||k.length>64)return null;break;case"aas_slottype":if(!/^[1-6]$/.test(k))return null;break;default:if(!/^[1-9]\d{0,8}$/.test(k)||g==="bid_price"&&Number(k)<101||g==="ask_price"&&Number(k)<100)return null}f.set(g,k)}if(d.button==="addreward"&&f.get("grant_cred")==="0"&&f.get("grant_hath")==="0")return null;const v=new URL(o.href);if(i)return v.search=f.toString(),{url:v,method:"GET",title:d.value};d.button&&f.set(d.button,d.button==="create"?"1":d.value);const y={url:v,method:"POST",data:f.toString(),title:d.value};return s&&(y.totalCredits=(BigInt(x[0])*BigInt(x[1])).toString()),y}}}return null}function s0(e,t,n,r){const o=r.filter(s=>s.name==="claimbounty");if(o.length===2&&o[0].value===o[1].value)return[];const i=(o.length===2?o.map(s=>r.filter(l=>l.name!=="claimbounty"||l===s)):[r]).map(s=>i0(e,t,n,s));return i.every(s=>s!==null)?i:[]}function l0(e,t,n){const r=v=>Element.prototype.getAttribute.call(e,v),o=Element.prototype.querySelectorAll.call(e,"input,select,button,textarea"),a=[],i=new Map;for(const v of o){const y=v.getAttribute("name")??"",b=["select","textarea"].includes(v.localName)?v.localName:(v.getAttribute("type")||(v.localName==="button"?"submit":"text")).toLowerCase();if(!(!y&&["button","reset","submit"].includes(b))){if(v.matches("[form],[formaction],[formmethod],[multiple]"))return null;a.push({name:y,type:b,value:v.getAttribute("value")??"",disabled:v.matches(":disabled,[disabled]")}),i.set(y,v)}}const s=s0(t,r("action")||"",r("method")||"GET",a),l=s[0];if(!l||l.title==="Create wallet"&&r("id")!=="form_create")return null;const c=tt()==="ru",u=t.searchParams.get("t")==="gp"?"kGP":"Hath",d={grant_cred:c?"Кредиты":"Credits",grant_hath:"Hath",ctext:c?"Комментарий":"Comment",search:c?"Поиск":"Search",t:c?"Тип":"Type",s:c?"Статус":"Status",sendtomember:c?"Имя получателя":"Member name",donation_amount:c?"Сумма пожертвования":"Donation amount",aas_slotcount:c?"Количество слотов":"Slot count",aas_slottype:c?"Тип слота":"Slot type",bid_count:u,ask_count:u,bid_price:c?"Цена покупки ≥ 101":"Bid price ≥ 101",ask_price:c?"Цена продажи ≥ 100":"Ask price ≥ 100"},p={"Unlock Quota":c?"Разблокировать квоту":"Unlock Quota","Reset Torrent Key":c?"Сбросить ключ торрентов":"Reset Torrent Key","Create wallet":c?"Создать кошелёк":"Create wallet",Send:c?"Отправить":"Send","Apply Donation":c?"Применить пожертвование":"Apply Donation","Purchase Slots":c?"Купить слоты":"Purchase Slots",Buy:c?"Заявка на покупку "+u:"Buy order for "+u,Sell:c?"Заявка на продажу "+u:"Sell order for "+u,Search:c?"Найти":"Search","Accept Bounty":c?"Принять заказ":"Accept Bounty","Claim Bounty":c?"Запросить награду":"Claim Bounty","Submit Additional Reward":c?"Добавить награду":"Submit Additional Reward"},m=document.createElement("div");m.className="ehx-portal-form";const _=l.keys.map(v=>{const y=i.get(v),b=document.createElement("label");b.textContent=d[v]??v;const g=y.localName==="select"?document.createElement("select"):v==="ctext"?document.createElement("textarea"):document.createElement("input");if(g.disabled=s.every(k=>k.disabled),g instanceof HTMLSelectElement)for(const k of y.querySelectorAll("option:not([disabled])")){const S=document.createElement("option");S.value=k.getAttribute("value")??k.textContent.trim(),S.textContent=k.textContent.trim(),S.selected=k.hasAttribute("selected"),g.append(S)}else g instanceof HTMLTextAreaElement?(g.rows=3,g.maxLength=Math.min(1e4,Number(y.getAttribute("maxlength"))||1e4)):(g.autocomplete="off",(v==="grant_cred"||v==="grant_hath")&&(g.maxLength=10,g.placeholder="0"),v==="search"?g.value=y.getAttribute("value")??"":v!=="sendtomember"&&(g.inputMode="numeric"));return b.append(g),m.append(b),g});let x=!1;function f(v,y){if(!v.isTrusted||x||!m.isConnected)return;const b=y.serialize(_.map(g=>g.value));if(!b){window.alert(c?"Проверьте значения полей.":"Check the field values.");return}if(b.method==="POST"){const g=_.map((L,E)=>{const C=L instanceof HTMLSelectElement?L.selectedOptions[0]?.textContent:"";return d[y.keys[E]]+": "+L.value.trim()+(C?" — "+C:"")});b.title==="Reset Torrent Key"&&g.push(c?"Старый ключ торрентов станет недействительным.":"The old torrent key will become invalid.");const k=b.url.searchParams.get("bid");if(k&&g.unshift((c?"Заказ №":"Bounty #")+k),b.title==="Submit Additional Reward"){const L=new URLSearchParams(b.data);g.splice(1,2,(c?"Всего к списанию: ":"Total to debit: ")+L.get("grant_cred")+(c?" кредитов и ":" credits and ")+L.get("grant_hath")+" Hath")}const S=b.url.searchParams.get("coin");S&&g.unshift(S),b.totalCredits&&g.push((c?"Сумма сделки в кредитах: ":"Order total in credits: ")+b.totalCredits);const A=c?"Подтвердите действие в E-Hentai. Оно может быть необратимым и привести к списанию средств.":"Confirm this action on E-Hentai. It may be irreversible and incur charges.";if(!window.confirm([A,p[b.title],...g].join(`
`)))return;x=!0;for(const L of m.querySelectorAll("button"))L.disabled=!0}n(b)}for(const v of s){const y=document.createElement("button");y.type="button",y.textContent=p[v.title]??v.title,y.disabled=v.disabled,y.addEventListener("click",b=>f(b,v)),m.append(y)}if(l.title==="Search"){_[0]?.addEventListener("keydown",y=>{y instanceof KeyboardEvent&&!y.isComposing&&y.key==="Enter"&&(y.preventDefault(),f(y,l))});const v=document.createElement("button");v.type="button",v.textContent=c?"Очистить":"Clear",v.disabled=l.disabled,v.addEventListener("click",y=>{!y.isTrusted||l.disabled||!m.isConnected||n({url:new URL("/bounty.php",t),method:"GET",title:l.title})}),m.append(v)}return m}const c0=new Set(["home","stats","hentaiathome","bitcoin","hathperks","exchange","logs","bounty","toplist","news"].map(e=>"/"+e+".php"));function Do(e){return e.username||e.password?!1:e.origin==="https://upld.e-hentai.org"?e.pathname==="/bounty_post.php"&&!e.search:e.searchParams.has("act")?e.origin==="https://e-hentai.org"&&e.pathname==="/bounty.php"&&/^\?act=(tops|topt|tope)$/.test(e.search):e.origin==="https://e-hentai.org"&&!e.username&&!e.password&&c0.has(e.pathname)&&[...e.searchParams.keys()].every(t=>/^(tl|p|page|start|end|t|type|period|bid|gid|uid|u|coin|filter|search|f_search|s|sort|order|date|year|month)$/.test(t))}const d0=new Set("div span p h1 h2 h3 h4 h5 h6 table thead tbody tr th td tfoot caption ul ol li b strong em i u s del strike small pre code br hr a blockquote label".split(" ")),u0=new Set("title meta base script style link iframe object embed svg math template noscript input button textarea select".split(" "));function p0(e,t,n){const r=document.createElement("template");r.innerHTML=e;const o=document.createDocumentFragment();function a(i,s){if(i.nodeType===Node.TEXT_NODE){if(i.parentElement?.closest("#lb")&&/^[\s\[\]]+$/.test(i.textContent??""))return;s.append(i.textContent??"");return}if(!(i instanceof Element)||u0.has(i.localName)||i.matches('#nb,#eventpane:has(a[href*="hentaiverse.org" i]),.dp,ins,[hidden],.ehx-auth')||t.pathname==="/news.php"&&i.id==="botm")return;if(i.localName==="form"&&n){const c=t.pathname==="/bounty_post.php"?r0(i,u=>n({url:t,method:"POST",data:u,title:"Post Bounty"})):l0(i,t,n);if(c){s.append(c);return}}if(i.matches('a[onclick*="create_new_wallet"]'))return;if(i.matches("#graphs img")){const c=document.createElement("span"),u=Number.parseFloat(i.style.height);c.className="ehx-chart-bar",c.dataset.series=i.getAttribute("src")?.endsWith("/h.png")?"h":"v",c.style.setProperty("--bar-height",Math.max(0,Math.min(202,u||0))+"px"),s.append(c);return}const l=document.createElement(d0.has(i.localName)?i.localName:"div");t.pathname==="/bounty.php"&&/^(b|t|b1|b2|d|x|c|a|g|h)$/.test(i.id)&&(l.id=i.id),t.pathname==="/news.php"&&i instanceof HTMLSpanElement&&i.style.color==="rgb(255, 0, 0)"&&(l.dataset.ehxTone="bad"),i.id==="lb"&&(l.className="ehx-portal-links"),t.pathname==="/stats.php"&&i.matches("h1#gn")&&(l.className="ehx-report-title");for(const c of i.classList)/^(ptds|ptdd|std[bkv]|infot[av]?|dc|tdo|pso|tun|ttl|nd|ndinfo|nwo|nwi|nwu|dwarning|dinfo|sc[rbgo])$/.test(c)&&l.classList.add(c),/^(stuffbox|outer|homebox|c[12]|logbox|news\w*|it[gd]|gl\w+|ptt|ptb|b[lr]|ido|d[0-9])$/.test(c)&&l.classList.add(c);if(/^(nt|dlvl|s|torrentinfo|wouter|aouter|cwallet|fpm|txouter)$/.test(i.id)&&(l.id=i.id),t.pathname==="/hathperks.php"&&i.localName==="td"){const c=i.querySelector('input[name="purchase"]');c&&(l.dataset.ehxPerk=c.matches(":disabled")?"disabled":"enabled")}if(i.matches("#coinselector [data-selected]")&&l.setAttribute("data-selected","1"),i.matches("span[style]")){const c=i.style.color;(c==="red"||c==="green")&&(l.dataset.ehxTone=c==="red"?"bad":"good")}/^(newsouter|newsinner|hathstats|graphs|historytable|hct|tdon|coinselector|douter|bal|currate|adon|rateinfo)$/.test(i.id)&&(l.id=i.id);for(const c of["rowspan","colspan"]){const u=i.getAttribute(c);u&&/^\d{1,2}$/.test(u)&&l.setAttribute(c,u)}if(l instanceof HTMLAnchorElement&&i.hasAttribute("href"))try{const c=new URL(i.getAttribute("href"),t);c.pathname==="/exchange.php"&&["gp","hath"].includes(c.searchParams.get("type")??"")&&(c.search="?t="+c.searchParams.get("type")),c.protocol==="https:"&&!c.username&&!c.password&&(c.origin===t.origin&&(["/mytags","/uconfig.php","/torrents.php"].includes(c.pathname)||/^\/g\/\d+\/[a-z0-9]+\/?$/i.test(c.pathname))&&(c.hostname="exhentai.org"),l.href=c.href,i.closest("#lb")&&c.hostname==="exhentai.org"&&/^\/(mytags\/?|uconfig\.php)$/.test(c.pathname)&&(l.classList.add("ehx-new-tab"),l.title=tt()==="ru"?"Открыть в новой вкладке ExHentai":"Open in a new ExHentai tab",l.setAttribute("aria-label",i.textContent.trim()+" — "+l.title)),(c.href===t.href||i.closest("#lb")&&c.pathname===t.pathname&&!c.search&&!t.searchParams.has("act"))&&l.setAttribute("aria-current","page"),l.target="_blank",l.rel="noopener noreferrer")}catch{}if(i.localName==="img"){const c=i.getAttribute("alt")?.trim();c&&s.append(c);return}for(const c of i.childNodes)a(c,l);s.append(l)}if(!r.content.querySelector("#nb,.stuffbox,.logbox,#newsouter"))throw Error("Unexpected page");for(const i of r.content.childNodes)a(i,o);for(const i of o.querySelectorAll("table:is(.ptt,.ptb) td")){const s=i.querySelector("a"),l=i.textContent.trim();if(i.classList.contains("ptds")&&(s??i).setAttribute("aria-current","page"),l!=="<"&&l!==">")continue;const c=l===">",u=s??i;u.textContent=c?"→":"←",u.setAttribute("aria-label",tt()==="ru"?c?"Следующая страница":"Предыдущая страница":c?"Next page":"Previous page")}if(t.pathname==="/bitcoin.php"){const i=o.querySelector(".stuffbox > .ehx-portal-form"),s=o.querySelector("#cwallet");s&&i&&s.append(i)}return o}function h0(){const e=document.getElementById("nb");if(!e||!["exhentai.org","upld.exhentai.org"].includes(location.hostname))return()=>{};const t=tt()==="ru",n=document.createElement("dialog");n.className="ehx-portal",n.setAttribute("aria-label","E-Hentai");const r=document.createElement("header"),o=document.createElement("button"),a=document.createElement("button"),i=document.createElement("button"),s=document.createElement("a"),l=document.createElement("strong"),c=document.createElement("section");c.setAttribute("aria-live","polite"),o.textContent=t?"← Назад":"← Back";for(const[b,g,k]of[[i,t?"Обновить":"Refresh","M20 11a8 8 0 1 0-2 6M20 4v7h-7"],[s,t?"Открыть оригинал в новой вкладке":"Open original in a new tab","M14 4h6v6M20 4 10 14M10 5H5v14h14v-5"],[a,t?"Закрыть":"Close","M6 6l12 12M18 6 6 18"]])b.title=g,b.setAttribute("aria-label",g),b.className="ehx-portal-action",b.append(Zu(k,"ehx-action-icon"));s.target="_blank",s.rel="noopener noreferrer",r.append(o,l,i,s,a);const u=document.createElement("nav");u.className="ehx-portal-sections";for(const[b,g]of[["home",t?"Кабинет":"My Home"],["toplist",t?"Рейтинги":"Toplists"],["bounty",t?"Заказы":"Bounties"],["news",t?"Новости":"News"]]){const k=document.createElement("a");k.href="https://e-hentai.org/"+b+".php",k.textContent=g,u.append(k)}n.append(r,u,c);const d=[];function p(){const b=c.querySelector(".ehx-portal-links"),g=b?.querySelector('a[aria-current="page"]');if(!b||!g||b.scrollWidth<=b.clientWidth)return;const k=g.getBoundingClientRect();b.scrollLeft+=k.left-b.getBoundingClientRect().left+(k.width-b.clientWidth)/2}let m=0,_=new URL("https://e-hentai.org/home.php");i.onclick=()=>void v(_,l.textContent??"",void 0,!0);function x(){i.disabled=!1,m++,d.length=0,c.replaceChildren(),n.remove()}n.onclose=x,a.onclick=()=>n.close();function f(b,g){_=b;const k=b.pathname==="/bounty_post.php"?"/bounty.php":["/news.php","/toplist.php","/bounty.php"].includes(b.pathname)?b.pathname:"/home.php";n.dataset.page=b.pathname.slice(1,-4);for(const S of u.querySelectorAll("a"))S.pathname===k?S.setAttribute("aria-current","page"):S.removeAttribute("aria-current");s.href=b.href,l.textContent=b.pathname==="/bounty.php"&&b.searchParams.has("p")?t?"Заказы":"Bounties":g,o.hidden=!d.length,c.scrollTop=0}o.onclick=()=>{const b=d.pop();b&&(m++,i.disabled=!1,c.replaceChildren(b.body),f(b.url,b.title),p(),c.scrollTop=b.scroll)};async function v(b,g,k,S=!1){if(!Do(b))return;const A=++m,L=S?c.scrollTop:0;if(k!==void 0&&(d.length=0),n.open&&!S&&!i.disabled){const E=document.createDocumentFragment(),C=c.scrollTop;E.append(...c.childNodes),d.push({url:_,title:l.textContent??"",body:E,scroll:C}),d.length>10&&d.shift()}else n.open||(document.body.append(n),n.showModal());c.textContent=t?"Загрузка…":"Loading…",f(b,g),i.disabled=!0;try{const E=await pt({url:b.href,kind:"page",priority:15,timeout:2e4,...k===void 0?{}:{method:"POST",data:k,redirect:"error",...typeof k=="string"?{headers:{"Content-Type":"application/x-www-form-urlencoded; charset=UTF-8"}}:{}}}),C=new URL(E.finalUrl||b.href);if(E.status!==200||!Do(C))throw Error("Unavailable");if(C.pathname==="/news.php"&&al(E.text),A!==m)return;f(C,g);const T=p0(E.text,C,R=>{if(!n.open||i.disabled||_.href!==C.href)return;const q=R.method==="POST";q&&(R.url.origin!==C.origin||R.url.pathname!==C.pathname||R.url.search!==C.search||!R.data)||v(R.url,g,q?R.data:void 0,q)});Vu(T,C),c.replaceChildren(T),p(),c.scrollTop=L}catch{if(A!==m)return;k!==void 0?c.textContent=t?"Нет подтверждения от сервера. Обновите страницу и проверьте результат перед повторной отправкой.":"No confirmation from the server. Refresh and verify the result before submitting again.":c.textContent=t?"Страница недоступна. Откройте оригинал и проверьте вход на E-Hentai.":"Page unavailable. Open the original and check your E-Hentai login."}finally{A===m&&(i.disabled=!1)}}function y(b){if(b.defaultPrevented||b.button||b.ctrlKey||b.shiftKey||b.altKey||b.metaKey)return;const g=b.target instanceof Element&&b.target.closest("a[href]");if(!g||g===s||g.matches(".ehx-perk-status a")||!Do(new URL(g.href))||(b.preventDefault(),g.closest(".ptds,.ptdd")||i.disabled))return;const k=g.closest(".ptt,.ptb")?l.textContent:g.textContent?.trim();v(new URL(g.href),k||"E-Hentai")}return e.addEventListener("click",y),u.addEventListener("click",y),c.addEventListener("click",y),()=>{e.removeEventListener("click",y),u.removeEventListener("click",y),c.removeEventListener("click",y),x()}}const m0=new Set(["/","/doujinshi","/manga","/artistcg","/gamecg","/western","/non-h","/imageset","/cosplay","/asianporn","/misc"]),f0=["/watched","/popular","/torrents.php","/favorites.php","/home.php","/toplist.php","/bounty.php","/news.php","/uconfig.php","/upld/","/mytags"],g0=["/home.php","/stats.php","/hentaiathome.php","/bitcoin.php","/hathperks.php","/exchange.php","/logs.php"];function x0(e){const t=e.toLowerCase();return!!(m0.has(t)||t.startsWith("/tag/")||t.startsWith("/uploader/"))}function b0(e,t){const n=e.toLowerCase(),r=t.toLowerCase();if(x0(n))return r==="/";if(g0.some(o=>n.startsWith(o)))return r==="/home.php";for(const o of f0)if(n===o||n.startsWith(`${o}/`))return r===o||r.startsWith(`${o}/`);return!1}function _0(){const e=[],t=document.querySelectorAll("#nb a[href]"),n=window.location.hostname,r=window.location.pathname||"/";for(const o of t){let a;try{a=new URL(o.href,window.location.href)}catch{continue}if(a.hostname===n&&b0(r,a.pathname||"/")){e.push({el:o,prevActive:o.getAttribute("data-ehx-nav-active"),prevCurrent:o.getAttribute("aria-current")}),o.setAttribute("data-ehx-nav-active","1"),o.setAttribute("aria-current","page");break}}return()=>{for(const o of e)o.prevActive===null?o.el.removeAttribute("data-ehx-nav-active"):o.el.setAttribute("data-ehx-nav-active",o.prevActive),o.prevCurrent===null?o.el.removeAttribute("aria-current"):o.el.setAttribute("aria-current",o.prevCurrent)}}const v0="http://exhentai55ld2wyap5juskbm67czulomrouspdacjamjeloj7ugjbsad.onion",rp="ehx:onion-origin";function y0(){const e=document.getElementById("nb"),t=document.querySelector("h1.ih"),n=t?.querySelector('a[href*=".onion"]');let r="",o=null,a=!1;if(n?.href){try{const l=new URL(n.href).origin;sessionStorage.setItem(rp,l)}catch{}t&&(r=t.style.display,o=t.getAttribute("data-ehx-replaced"),t.setAttribute("data-ehx-replaced","1"),t.style.display="none",a=!0)}let i=null;const s=location.hostname.endsWith("exhentai.org");if(e&&s&&!e.querySelector('[data-ehx-tor-btn="1"]')){let l=v0;try{const u=sessionStorage.getItem(rp);u&&u.includes(".onion")&&(l=u)}catch{}i=document.createElement("div"),i.setAttribute("data-ehx-tor-btn","1"),i.setAttribute("data-ehx-nav-ext","1");const c=document.createElement("a");c.href=`${l}${location.pathname}${location.search}`,c.textContent="TOR mirror",c.title="ExHentai Onion / TOR Mirror",c.target="_blank",c.rel="noopener noreferrer",i.appendChild(c),e.appendChild(i)}return()=>{i?.remove(),a&&t&&(o===null?t.removeAttribute("data-ehx-replaced"):t.setAttribute("data-ehx-replaced",o),t.style.display=r)}}function w0(){const e=document.getElementById("nb"),t=document.getElementById("newsouter");if(!e||!t||!t.contains(e)||!t.parentNode)return()=>{};const n=e.parentNode,r=e.nextSibling;return t.parentNode.insertBefore(e,t),()=>{n&&(r&&r.parentNode===n?n.insertBefore(e,r):n.appendChild(e))}}function k0(){const e=document.getElementById("nb");if(!e)return()=>{};const t=[],n=location.hostname.toLowerCase(),r=n==="e-hentai.org"||n==="upld.e-hentai.org",o=n==="exhentai.org"||n==="upld.exhentai.org",a=new Set(Array.from(e.querySelectorAll("a[href]:not([data-ehx-nav] a)"),l=>l.origin+l.pathname.replace(/\/+$/,""))),i=l=>a.has(l.replace(/\/+$/,"")),s=(l,c,u)=>{const d=document.createElement("div");d.setAttribute("data-ehx-unified-nav","1"),u&&d.setAttribute("data-ehx-nav-ext","1");const p=document.createElement("a");return p.href=c,p.textContent=l,u&&(p.target="_blank",p.rel="noopener noreferrer"),d.appendChild(p),t.push(d),d};if(r){let c=e.querySelector('a[href*="/favorites.php"]')?.closest("#nb > div")??null;if(!i("https://e-hentai.org/uconfig.php")){const u=s("Settings","https://e-hentai.org/uconfig.php",!1);c&&c.parentNode===e?(c.after(u),c=u):(e.appendChild(u),c=u)}if(!i("https://e-hentai.org/mytags")){const u=s("My Tags","https://e-hentai.org/mytags",!1);c&&c.parentNode===e?c.after(u):e.appendChild(u)}}else if(o){const l=[["My Home","https://e-hentai.org/home.php"],["Toplists","https://e-hentai.org/toplist.php"],["Bounties","https://e-hentai.org/bounty.php"],["News","https://e-hentai.org/news.php"],["HentaiVerse","https://hentaiverse.org/"]];for(const[c,u]of l)i(u)||e.appendChild(s(c,u,!Do(new URL(u))))}return()=>{for(const l of t)l.remove()}}function P0(){const e=document.getElementById("nb");if(!e)return()=>{};const t=[],n=[],r=[],o=new Set,a=c=>{n.push({el:c,prev:c.getAttribute("data-ehx-nav-ext")}),c.setAttribute("data-ehx-nav-ext","1")},i=Array.from(e.children).filter(c=>c instanceof HTMLElement);for(const c of i){if(c.hasAttribute("data-ehx-nav-sep")){c.remove();continue}const u=c.querySelector("a[href]");if(!u)continue;const d=u.getAttribute("href")??"";try{const f=new URL(d,location.href),v=`${f.origin}${f.pathname.replace(/\/+$/,"")}${f.search}`.toLowerCase();if(o.has(v)){r.push({el:c,prev:c.getAttribute("data-ehx-replaced")}),c.setAttribute("data-ehx-replaced","1");continue}if(o.add(v),location.hostname.endsWith("exhentai.org")&&Do(f))continue}catch{}const p=/(?:^|\/\/)upld\./i.test(d)||d.includes("/upld/"),m=/^https?:/i.test(d)&&(()=>{try{return new URL(d,location.href).hostname!==location.hostname}catch{return!1}})(),_=c.hasAttribute("data-ehx-tor-btn"),x=c.hasAttribute("data-ehx-nav");(p||m||_||x)&&(a(c),c.parentNode===e&&t.push({el:c,parent:e,next:c.nextSibling}))}const s=Array.from(e.children).filter(c=>c instanceof HTMLElement&&c.getAttribute("data-ehx-nav-ext")==="1"&&c.getAttribute("data-ehx-replaced")!=="1");if(s.length===0)return()=>{for(const c of r)c.prev===null?c.el.removeAttribute("data-ehx-replaced"):c.el.setAttribute("data-ehx-replaced",c.prev);for(const c of n)c.prev===null?c.el.removeAttribute("data-ehx-nav-ext"):c.el.setAttribute("data-ehx-nav-ext",c.prev)};const l=document.createElement("div");l.setAttribute("data-ehx-nav-sep","1"),l.setAttribute("aria-hidden","true"),i.some(c=>!c.hasAttribute("data-ehx-nav-ext")&&!c.hasAttribute("data-ehx-replaced")&&c.querySelector("a[href]"))&&e.appendChild(l);for(const c of s)e.appendChild(c);return()=>{l.remove();for(const c of r)c.prev===null?c.el.removeAttribute("data-ehx-replaced"):c.el.setAttribute("data-ehx-replaced",c.prev);for(let c=t.length-1;c>=0;c-=1){const u=t[c];u&&(u.next&&u.next.parentNode===u.parent?u.parent.insertBefore(u.el,u.next):u.parent.appendChild(u.el))}for(const c of n)c.prev===null?c.el.removeAttribute("data-ehx-nav-ext"):c.el.setAttribute("data-ehx-nav-ext",c.prev)}}function S0(){const e=[w0(),k0(),_0(),y0(),P0(),e0()];return()=>{for(const t of e.reverse())t()}}const sl=new Map,ll=new Map,op="core.favcats.v1",Ja=["#71717a","#ef4444","#f97316","#eab308","#22c55e","#84cc16","#06b6d4","#3b82f6","#a855f7","#ec4899"];function ap(){return Pt()==="exhentai"?"https://exhentai.org/api.php":"https://api.e-hentai.org/api.php"}function _t(e){const t=e.match(/\/(?:g|mpv)\/(\d+)\/([a-f0-9]+)/i);if(!t||!t[1]||!t[2])return null;const n=Number.parseInt(t[1],10);if(!Number.isFinite(n)||n<=0)return null;const r=t[2].toLowerCase();return{gid:n,token:r,key:`${n}.${r}`}}function ip(e){const t=e.match(/(-?\d+)px\s+(-?\d+)px/);if(!t||!t[1]||!t[2])return null;const n=Number.parseInt(t[1],10),r=Number.parseInt(t[2],10);if(!Number.isFinite(n)||!Number.isFinite(r))return null;const o=Math.abs(r)>=15?.5:0,a=5-Math.abs(n)/16-o;return Math.max(0,Math.min(5,Math.round(a*2)/2))}function sp(e,t){return sl.get(`${e}.${t.toLowerCase()}`)??null}async function Za(e){const t=new Map,n=[],r=[];for(const a of e){const i=`${a.gid}.${a.token.toLowerCase()}`,s=sl.get(i);if(s){t.set(i,s);continue}const l=ll.get(i);if(l){n.push({key:i,promise:l});continue}r.some(([c])=>c===a.gid)||r.push([a.gid,a.token])}const o=ap();for(let a=0;a<r.length;a+=25){const i=r.slice(a,a+25),s=pt({method:"POST",url:o,headers:{"Content-Type":"application/json"},data:JSON.stringify({method:"gdata",gidlist:i,namespace:1}),priority:4,kind:"api"}).then(l=>{const c=new Map;if(l.status<200||l.status>=300)return c;try{const u=JSON.parse(l.text);for(const d of u.gmetadata??[]){if(!d||d.error||typeof d.gid!="number")continue;const p=`${d.gid}.${(d.token||"").toLowerCase()}`;sl.set(p,d),c.set(p,d)}}catch{}return c}).finally(()=>{for(const[l,c]of i)ll.delete(`${l}.${c.toLowerCase()}`)});for(const[l,c]of i){const u=`${l}.${c.toLowerCase()}`,d=s.then(p=>p.get(u)??null);ll.set(u,d),n.push({key:u,promise:d})}}if(n.length>0){const a=await Promise.allSettled(n.map(i=>i.promise));for(let i=0;i<a.length;i+=1){const s=a[i],l=n[i];s?.status==="fulfilled"&&s.value&&l&&t.set(l.key,s.value)}}return t}async function C0(e){const t=await pt({method:"POST",url:ap(),headers:{"Content-Type":"application/json"},data:JSON.stringify({method:"showpage",gid:e.gid,page:e.page,imgkey:e.imgkey,showkey:e.showkey}),priority:8,kind:"api"});if(t.status<200||t.status>=300)throw new Error(`showpage HTTP ${t.status}`);return JSON.parse(t.text)}async function E0(e){const n=`${location.origin}/gallerypopups.php?gid=${e.gid}&t=${encodeURIComponent(e.token)}&act=addfav`,r=new URLSearchParams({favcat:String(e.favcat),favnote:e.favnote??"",apply:e.favcat==="favdel"?"Apply Changes":"Add to Favorites",update:"1"}),o=await pt({method:"POST",url:n,headers:{"Content-Type":"application/x-www-form-urlencoded"},data:r.toString(),priority:12});return{ok:o.status>=200&&o.status<400,html:o.text}}function cl(){const e=Array.from({length:10},(n,r)=>`Favorites ${r}`),t=Rt(op,e);return!Array.isArray(t)||t.length!==10?e:t.map((n,r)=>typeof n=="string"&&n.trim()?n.trim():`Favorites ${r}`)}function lp(e){e.length===10&&Et(op,e)}function cp(e=document){const t=Array.from(e.querySelectorAll(".ido > .nosel > .fp"));if(t.length>=10){const r=t.slice(0,10).map((o,a)=>{const i=o.querySelectorAll("div");return i[i.length-1]?.textContent?.trim()||`Favorites ${a}`});return lp(r),r}const n=Array.from({length:10},(r,o)=>e.querySelector(`input[name="favorite_${o}"]`));if(n.every(Boolean)){const r=n.map((o,a)=>o?.value.trim()||`Favorites ${a}`);return lp(r),r}return null}function Vr(e){return!e.blocks.length&&e.ocr.some(t=>t.lines.length>0)}async function A0(e,t,n){const r=await t(e);if(e.sourceLang||!Vr(r))return r;const o=r.contentLanguage.trim();if(!/^(?:[a-z]{2}|fil)(?:-[a-z0-9]+)*$/i.test(o))return r;const a=i=>i.toLowerCase().split("-")[0];if(a(o)===a(e.targetLang)||n)return r;try{const i=await t({...e,sourceLang:o,ocrLang:e.ocrLang||o});return i.blocks.length?i:r}catch{return r}}const L0=.3,T0=3,dp=1,up=/^#[0-9a-f]{6}$/i,pp=(e,t,n)=>Math.min(n,Math.max(t,e));function M0(e){if(!e)return null;if(e.original)return{original:!0};const t={};if(typeof e.text=="string"&&(t.text=e.text.slice(0,2e3)),typeof e.scale=="number"&&Number.isFinite(e.scale)){const n=pp(e.scale,L0,T0);Math.abs(n-1)>.005&&(t.scale=Math.round(n*100)/100)}typeof e.color=="string"&&up.test(e.color)&&(t.color=e.color.toLowerCase()),typeof e.outline=="string"&&up.test(e.outline)&&(t.outline=e.outline.toLowerCase());for(const n of["dx","dy"]){const r=e[n];typeof r=="number"&&Number.isFinite(r)&&Math.abs(r)>5e-4&&(t[n]=Math.round(pp(r,-dp,dp)*1e4)/1e4)}return e.hidden&&(t.hidden=!0),Object.keys(t).length?t:null}function $0(e,t){if(!e||typeof e!="object")return;const n={};for(const[r,o]of Object.entries(e)){const a=Number(r);if(!Number.isInteger(a)||a<0||a>=t)continue;const i=M0(o);i&&(n[a]=i)}return Object.keys(n).length?n:void 0}const N0=e=>!!(e&&(e.text!==void 0||e.scale!==void 0||e.dx||e.dy));function z0(e){return""}function I0(e){let t=0;for(const n of e){t+=n.translation.length*2;for(const r of n.lines)t+=r.background?.bytes.byteLength??0}return t}const An=new Map,Ln=new Map;let Tn=0,Qa=0;const R0={name:/^(thumb|tiny|small|medium|large|orig|original|\d{2,4}x\d{2,4}|\d{2,4})$/i,format:/^(jpe?g|png|webp|avif|gif|auto)$/i,fm:/^(jpe?g|png|webp|avif|gif|auto)$/i,q:/^\d+$/,quality:/^\d+$/,dpr:/^\d+(\.\d+)?$/,auto:/^[a-z,]+$/i};function D0(e){if(!e||e.startsWith("data:")||e.startsWith("blob:"))return e;try{const t=new URL(e,document.baseURI);for(const[r,o]of[...t.searchParams])R0[r.toLowerCase()]?.test(o)&&t.searchParams.delete(r);t.hash="";const n=t.searchParams.toString();return`${t.origin}${t.pathname}${n?`?${n}`:""}`}catch{return e}}function hp(e,t){if(!e||!t||!(e.width>0&&e.height>0&&t.width>0&&t.height>0))return!0;const n=e.width/e.height/(t.width/t.height);return Math.abs(n-1)<=.02}function dl(e,t){const n=[D0(e),t.targetLang,t.sourceLang,t.ocrLang];return t.tileLongImages==="off"&&n.push("untiled"),n.join("\0")}function mp(e){for(;Tn>e&&An.size+Ln.size>1;){let t=null,n=1/0;for(const[r,o]of An)o.used<n&&(n=o.used,t={map:"response",key:r});for(const[r,o]of Ln)o.used<n&&(n=o.used,t={map:"render",key:r});if(!t)break;t.map==="response"?(Tn-=An.get(t.key)?.bytes??0,An.delete(t.key)):(Tn-=Ln.get(t.key)?.blob.size??0,Ln.delete(t.key))}}function O0(e,t,n){if(t.cacheBytes<=0)return null;const r=An.get(e);return!r||!hp(r.size,n)?null:(r.used=++Qa,r.result)}function fp(e,t,n,r){const o=n.cacheBytes;if(o<=0||Vr(t))return;const a=I0(t.blocks);if(a>o)return;const i=An.get(e);i&&(Tn-=i.bytes),An.set(e,{result:t,bytes:a,used:++Qa,size:r}),Tn+=a,mp(o)}const B0="\0",q0=Object.keys({fontFamily:0,fontWeight:0,textColor:0,outlineColor:0,fillColor:0,drawBackground:0,patchPadding:0,maxCanvasSide:0,mangaMinPx:0,verticalText:0,minReadablePx:0,supersample:0,mangaMode:0,mangaBoxGrowth:0,outlineScale:0,eraseMode:0,hullPadding:0,reflowHorizontal:0,bubbleShape:0,fitToBox:0,keepMinSize:0,lineSpacing:0,textAlign:0}).sort();function H0(e,t,n,r){const o=[e];for(const a of q0)o.push(`${a}=${String(t[a])}`);return o.push(`w=${Math.round(n/50)}`),o.join(B0)+z0()}function F0(e,t,n){if(t.cacheBytes<=0)return null;const r=Ln.get(e);return!r||!hp(r.size,n)?null:(r.used=++Qa,r.blob)}function U0(e,t,n,r){const o=n.cacheBytes;if(o<=0||t.size>o)return;const a=Ln.get(e);a&&(Tn-=a.blob.size),Ln.set(e,{blob:t,used:++Qa,size:r}),Tn+=t.size,mp(o)}function j0(){const e=W0();return An.clear(),Ln.clear(),Tn=0,e}const W0=()=>({entries:An.size+Ln.size,bytes:Tn});function gp(){throw new Error("No transport is installed: call setTransport() before translating")}const fe={AppliedFilter:{filterType:1,translate:3},AppliedFilter_Translate:{targetLanguage:1,sourceLanguage:2},AppliedFilters:{filter:1},CenterRotatedBox:{centerX:1,centerY:2,width:3,height:4,rotationZ:5},DeepGleamData:{translation:10},Geometry:{boundingBox:1},ImageData:{payload:1,imageMetadata:3},ImageMetadata:{width:1,height:2},ImagePayload:{imageBytes:1},LensOverlayClientContext:{platform:1,surface:2,localeContext:4,clientFilters:17,renderingContext:20},LensOverlayObjectsRequest:{requestContext:1,imageData:3},LensOverlayObjectsResponse:{text:3,deepGleams:4},LensOverlayRequestContext:{requestId:3,clientContext:4},LensOverlayRequestId:{uuid:1,sequenceId:2,imageSequenceId:3},LensOverlayServerError:{errorType:1},LensOverlayServerRequest:{objectsRequest:1},LensOverlayServerResponse:{error:1,objectsResponse:2},LocaleContext:{language:1,region:2,timeZone:3},RenderingContext:{renderingEnvironment:2},Text:{textLayout:1,contentLanguage:2},TextLayout:{paragraphs:1},TextLayout_Line:{words:1,geometry:2},TextLayout_Paragraph:{lines:2,geometry:3,writingDirection:4},TextLayout_Word:{plainText:2,textSeparator:3,geometry:4,type:5,formulaMetadata:6},TextLayout_Word_FormulaMetadata:{latex:1},TranslationData:{status:1,targetLanguage:2,sourceLanguage:3,translation:4,line:5,writingDirection:7,alignment:8},TranslationData_BackgroundImageData:{backgroundImage:1,verticalPadding:4,horizontalPadding:5},TranslationData_Line:{style:3,word:5,backgroundImageData:9},TranslationData_Line_Word:{start:1,end:2},TranslationData_Status:{code:1},TranslationData_TextStyle:{textColor:1,backgroundPrimaryColor:2}},Mn={Varint:0,Fixed64:1,Length:2,Fixed32:5};function Oo(e){if(typeof e=="number"&&!Number.isInteger(e))throw new RangeError(`${e} is not an integer, so it has no varint encoding`);let t=BigInt.asUintN(64,BigInt(e));const n=[];for(;t>127n;)n.push(Number(t&127n)|128),t>>=7n;return n.push(Number(t)),n}function xp(){const e=[],t={raw(n){return e.push(n),t},tag(n,r){return t.raw(Oo(n*8+r))},int(n,r){return r?t.tag(n,Mn.Varint).raw(Oo(r)):t},str(n,r){if(!r)return t;const o=new TextEncoder().encode(r);return t.tag(n,Mn.Length).raw(Oo(o.length)).raw(o)},bytes(n,r){return!r||!r.length?t:t.tag(n,Mn.Length).raw(Oo(r.length)).raw(r)},float(n,r){if(!r)return t;const o=new Uint8Array(4);return new DataView(o.buffer).setFloat32(0,r,!0),t.tag(n,Mn.Fixed32).raw(o)},sub(n,r){const o=xp();r(o);const a=o.finish();return a.length?t.tag(n,Mn.Length).raw(Oo(a.length)).raw(a):t},finish(){let n=0;for(const a of e)n+=a.length;const r=new Uint8Array(n);let o=0;for(const a of e)r.set(a,o),o+=a.length;return r}};return t}const bp=10;function ul(e){const t=new DataView(e.buffer,e.byteOffset,e.byteLength),n={};let r=0;const o=()=>{let i=0n,s=0n;for(let l=0;l<bp;l+=1){const c=e[r++];if(c===void 0)throw new Error("Truncated protobuf varint");if(s|=BigInt(c&127)<<i,!(c&128))return s;i+=7n}throw new Error(`Malformed protobuf varint at byte ${r}: longer than ${bp} bytes`)},a=(i,s)=>{if(i<0||r+i>e.length)throw new Error(`Truncated protobuf ${s}: needs ${i} bytes at byte ${r}, ${e.length-r} left`)};for(;r<e.length;){const i=Number(o()),s=i>>3,l=i&7;let c;switch(l){case Mn.Varint:c=o();break;case Mn.Fixed64:a(8,"fixed64"),c=t.getFloat64(r,!0),r+=8;break;case Mn.Length:{const u=Number(o());a(u,"length-delimited field"),c=e.subarray(r,r+u),r+=u;break}case Mn.Fixed32:a(4,"fixed32"),c=t.getFloat32(r,!0),r+=4;break;default:throw new Error(`Unsupported protobuf wire type ${l} at byte ${r}`)}(n[s]??=[]).push(c)}return n}function _p(e,t){return e?.[t]?.[0]}function K0(e,t){return e?.[t]??[]}function pl(e,t){const n=_p(e,t);return n instanceof Uint8Array?n:null}function Tt(e,t){const n=pl(e,t);return n?ul(n):null}function pr(e,t){return K0(e,t).filter(n=>n instanceof Uint8Array).map(ul)}function hr(e,t){const n=pl(e,t);return n?new TextDecoder().decode(n):""}function Ct(e,t,n=0){const r=_p(e,t);return r===void 0||r instanceof Uint8Array?n:Number(r)}const vp=3,yp=4,V0=2,G0=7,wp=14;function kp(){const e=BigInt(Math.floor(Math.random()*1073741824)),t=BigInt(Math.floor(Math.random()*4294967296));return e<<32n|t}function Y0(e,t,n){e.int(fe.LensOverlayClientContext.platform,vp),e.int(fe.LensOverlayClientContext.surface,yp),e.sub(fe.LensOverlayClientContext.localeContext,r=>r.str(fe.LocaleContext.language,t.ocrLang||t.targetLang).str(fe.LocaleContext.region,t.region).str(fe.LocaleContext.timeZone,t.timeZone)),e.sub(fe.LensOverlayClientContext.clientFilters,r=>r.sub(fe.AppliedFilters.filter,o=>{if(!n){o.int(fe.AppliedFilter.filterType,G0);return}o.int(fe.AppliedFilter.filterType,V0),o.sub(fe.AppliedFilter.translate,a=>a.str(fe.AppliedFilter_Translate.targetLanguage,t.targetLang).str(fe.AppliedFilter_Translate.sourceLanguage,t.sourceLang))})),e.sub(fe.LensOverlayClientContext.renderingContext,r=>r.int(fe.RenderingContext.renderingEnvironment,wp))}function X0(e,t){e.sub(fe.ImageData.payload,n=>n.bytes(fe.ImagePayload.imageBytes,t.imageBytes)),e.sub(fe.ImageData.imageMetadata,n=>n.int(fe.ImageMetadata.width,t.width).int(fe.ImageMetadata.height,t.height))}function J0(e,t){return xp().sub(fe.LensOverlayServerRequest.objectsRequest,n=>{n.sub(fe.LensOverlayObjectsRequest.requestContext,r=>{r.sub(fe.LensOverlayRequestContext.requestId,o=>o.int(fe.LensOverlayRequestId.uuid,kp()).int(fe.LensOverlayRequestId.sequenceId,1).int(fe.LensOverlayRequestId.imageSequenceId,1)),r.sub(fe.LensOverlayRequestContext.clientContext,o=>Y0(o,t,!!t.targetLang))}),n.sub(fe.LensOverlayObjectsRequest.imageData,r=>X0(r,e))}).finish()}const Z0=1,Q0=1;function Bo(e){const t=Tt(e,fe.Geometry.boundingBox);return t?{cx:Ct(t,fe.CenterRotatedBox.centerX),cy:Ct(t,fe.CenterRotatedBox.centerY),w:Ct(t,fe.CenterRotatedBox.width),h:Ct(t,fe.CenterRotatedBox.height),angle:Ct(t,fe.CenterRotatedBox.rotationZ)*180/Math.PI}:null}function ey(e){const t={text:hr(e,fe.TextLayout_Word.plainText),separator:hr(e,fe.TextLayout_Word.textSeparator),geometry:Bo(Tt(e,fe.TextLayout_Word.geometry))};return Ct(e,fe.TextLayout_Word.type)===Q0&&(t.type="FORMULA",t.latex=hr(Tt(e,fe.TextLayout_Word.formulaMetadata),fe.TextLayout_Word_FormulaMetadata.latex)),t}function Pp(e){const t=Tt(Tt(e,fe.LensOverlayObjectsResponse.text),fe.Text.textLayout);return pr(t,fe.TextLayout.paragraphs)}function ty(e){return Pp(e).map(t=>({writingDirection:Ct(t,fe.TextLayout_Paragraph.writingDirection),geometry:Bo(Tt(t,fe.TextLayout_Paragraph.geometry)),lines:pr(t,fe.TextLayout_Paragraph.lines).map(n=>{const r=pr(n,fe.TextLayout_Line.words).map(ey);return{text:r.map(o=>o.text+o.separator).join("").trim(),words:r,geometry:Bo(Tt(n,fe.TextLayout_Line.geometry))}})}))}function ny(e){const t=Tt(e,fe.TranslationData_Line.backgroundImageData);if(!t)return null;const n=pl(t,fe.TranslationData_BackgroundImageData.backgroundImage);return n?{bytes:n,vPad:Ct(t,fe.TranslationData_BackgroundImageData.verticalPadding),hPad:Ct(t,fe.TranslationData_BackgroundImageData.horizontalPadding)}:null}function ry(e){const t=Pp(e),n=pr(e,fe.LensOverlayObjectsResponse.deepGleams),r=[];return t.forEach((o,a)=>{const i=n[a],s=i?Tt(i,fe.DeepGleamData.translation):null;if(!s||Ct(Tt(s,fe.TranslationData.status),fe.TranslationData_Status.code)!==Z0)return;const l=pr(o,fe.TextLayout_Paragraph.lines),c=pr(s,fe.TranslationData.line);if(l.length!==c.length)return;const u=c.map((d,p)=>{const m=Tt(d,fe.TranslationData_Line.style),_=l[p];return{words:pr(d,fe.TranslationData_Line.word).map(x=>[Ct(x,fe.TranslationData_Line_Word.start),Ct(x,fe.TranslationData_Line_Word.end)]),textColor:Ct(m,fe.TranslationData_TextStyle.textColor),bgColor:Ct(m,fe.TranslationData_TextStyle.backgroundPrimaryColor),geometry:_?Bo(Tt(_,fe.TextLayout_Line.geometry)):null,background:ny(d)}});r.push({translation:hr(s,fe.TranslationData.translation),geometry:Bo(Tt(o,fe.TextLayout_Paragraph.geometry)),sourceLang:hr(s,fe.TranslationData.sourceLanguage),targetLang:hr(s,fe.TranslationData.targetLanguage),writingDirection:Ct(s,fe.TranslationData.writingDirection),alignment:Ct(s,fe.TranslationData.alignment),lines:u})}),r}function oy(e){const t=ul(e),n=Tt(t,fe.LensOverlayServerResponse.error),r=n?Ct(n,fe.LensOverlayServerError.errorType):0;if(r)throw new Error(`Lens returned server error type ${r}`);const o=Tt(t,fe.LensOverlayServerResponse.objectsResponse);return o?{contentLanguage:hr(Tt(o,fe.LensOverlayObjectsResponse.text),fe.Text.contentLanguage),ocr:ty(o),blocks:ry(o)}:{contentLanguage:"",ocr:[],blocks:[]}}const ay=2,iy=7;function Sp(e,t,n,r){const o=!!r.targetLang,a=i=>Object.fromEntries(Object.entries(i).filter(([,s])=>s));return JSON.stringify({objectsRequest:{requestContext:{requestId:{uuid:kp().toString(),sequenceId:1,imageSequenceId:1},clientContext:{platform:vp,surface:yp,localeContext:a({language:r.ocrLang||r.targetLang,region:r.region,timeZone:r.timeZone}),clientFilters:{filter:[o?{filterType:ay,translate:a({targetLanguage:r.targetLang,sourceLanguage:r.sourceLang})}:{filterType:iy}]},renderingContext:{renderingEnvironment:wp}}},imageData:{payload:{imageBytes:e},imageMetadata:{width:t,height:n}}}})}function Cp(e){let t="";for(let n=0;n<e.length;n+=32768)t+=String.fromCharCode(...e.subarray(n,n+32768));return btoa(t)}function sy(e){const t=e.replace(/\s+/g,"").replace(/-/g,"+").replace(/_/g,"/"),n=atob(t),r=new Uint8Array(n.length);for(let o=0;o<n.length;o+=1)r[o]=n.charCodeAt(o);return r}function ly(e){const t=e.subarray(0,256);if(!t.length)return!1;for(const n of t)if(!(n>=65&&n<=90||n>=97&&n<=122||n>=48&&n<=57||n===43||n===47||n===61||n===45||n===95||n===10||n===13))return!1;return!0}async function cy(e,t,n,r,o){const a=await createImageBitmap(new Blob([e],{type:"image/jpeg"}));try{const i=Math.max(1,Math.round(t*r)),s=Math.max(1,Math.round(n*r)),l=document.createElement("canvas");l.width=i,l.height=s;const c=l.getContext("2d");if(!c)throw new Error("Could not get a 2d canvas context");c.drawImage(a,0,0,i,s);const u=await new Promise(d=>l.toBlob(d,"image/jpeg",o));if(!u)throw new Error("Could not encode the smaller picture");return{bytes:new Uint8Array(await u.arrayBuffer()),width:i,height:s}}finally{a.close()}}const dy=[[1,.7],[1,.55],[.85,.55],[.72,.55],[.6,.5],[.5,.5],[.4,.45],[.3,.4]];function uy(e,t,n){return{async build(r){const o=i=>({url:`${n}?%24alt=proto`,headers:{"Content-Type":"application/json","X-Goog-Api-Key":t.apiKey,"X-Goog-Encode-Response-If-Executable":"base64"},body:i}),a=Sp(Cp(e.imageBytes),e.width,e.height,t);if(r(a))return o(a);for(const[i,s]of dy){const l=await cy(e.imageBytes,e.width,e.height,i,s),c=Sp(Cp(l.bytes),l.width,l.height,t);if(r(c))return o(c)}throw new Error("The picture does not fit what this userscript host can send, even made small")},decode(r){return ly(r)?sy(new TextDecoder().decode(r)):r}}}const Ep="https://lensfrontend-pa.googleapis.com/v1/crupload",py=3e4;async function Ap(e,t){const n=await gp().post({url:Ep,headers:{"Content-Type":"application/x-protobuf","X-Goog-Api-Key":t.apiKey},body:J0(e,t),timeoutMs:t.timeoutMs,text:uy(e,t,Ep)});try{return oy(n.bytes)}catch(r){throw new Error(`Could not parse the Lens response: ${r.message}`)}}async function hy(e){const t=gp();let n;try{n=await t.get(e,py,{...typeof location>"u"?{}:{referer:location.href}})}catch(r){const o=t.hint?.()??"";throw new Error(`Could not fetch the image (${r.message}).${o}`)}return new Blob([n.bytes],{type:n.contentType})}const my=64;function fy(e,t,n,r,o=my){if(t%o!==0||e.length<t*t*4||!(n>0)||!(r>0))return null;const a=t/o,i=new Float64Array(o*o);for(let c=0;c<t;c+=1){const u=Math.floor(c/a)*o;for(let d=0;d<t;d+=1){const p=(c*t+d)*4;i[u+Math.floor(d/a)]+=.299*e[p]+.587*e[p+1]+.114*e[p+2]}}const s=new Uint8Array(o*o),l=a*a;for(let c=0;c<s.length;c+=1)s[c]=Math.round(i[c]/l);return{gray:s,coarse:gy(s,o),aspect:n/r}}function gy(e,t){const n=t/8,r=[];for(let s=0;s<8;s+=1)for(let l=0;l<8;l+=1){let c=0;for(let u=0;u<n;u+=1)for(let d=0;d<n;d+=1)c+=e[(s*n+u)*t+l*n+d];r.push(c)}const o=r.reduce((s,l)=>s+l,0)/r.length;let a=0,i=0;for(let s=0;s<64;s+=1)r[s]<=o||(s<32?a|=1<<s:i|=1<<s-32);return[a>>>0,i>>>0]}function Lp(e,t,{maxArea:n,maxSide:r}){if(e*t<=n||e<=r&&t<=r)return{width:e,height:t};const o=Math.min(r/e,r/t);return{width:Math.max(1,Math.round(e*o)),height:Math.max(1,Math.round(t*o))}}function ei(e){return e instanceof HTMLImageElement?{width:e.naturalWidth,height:e.naturalHeight}:e instanceof HTMLVideoElement?{width:e.videoWidth,height:e.videoHeight}:{width:e.width,height:e.height}}function xy(e){{const t=e.element;return t.naturalWidth&&t.naturalHeight?t:null}}const mr=128;function by(e,t,n){const r=document.createElement("canvas");r.width=mr,r.height=mr;const o=r.getContext("2d",{willReadFrequently:!0});if(!o)return{hash:"",face:null};try{o.drawImage(e,0,0,mr,mr);const{data:a}=o.getImageData(0,0,mr,mr);let i=2166136261,s=16777619;for(let c=0;c<a.length;c+=1)i=Math.imul(i^a[c],16777619),s=Math.imul(s+a[c]+c,2246822507);const l=c=>(c>>>0).toString(36);return{hash:`${l(i)}.${l(s)}.${t}x${n}`,face:fy(a,mr,t,n)}}catch{return{hash:"",face:null}}}function _y(e,t,n){return by(e,t,n).hash}async function vy(e,t,n=()=>{}){const r=ei(e),{width:o,height:a}=Lp(r.width,r.height,t),i=document.createElement("canvas");i.width=o,i.height=a;const s=i.getContext("2d");if(!s)throw new Error("Could not get a 2d canvas context");s.fillStyle="#ffffff",s.fillRect(0,0,o,a),s.drawImage(e,0,0,o,a);const l=await new Promise((c,u)=>{try{i.toBlob(c,"image/jpeg",t.jpegQuality)}catch(d){u(d)}});if(!l)throw new Error("Canvas is tainted");return{imageBytes:new Uint8Array(await l.arrayBuffer()),width:o,height:a,source:e,sourceWidth:r.width,sourceHeight:r.height,release:n}}async function yy(e,t,n){const{width:r,height:o}=Lp(t.width,t.height,n),a=document.createElement("canvas");a.width=r,a.height=o;const i=a.getContext("2d");if(!i)throw new Error("Could not get a 2d canvas context");i.fillStyle="#ffffff",i.fillRect(0,0,r,o),i.drawImage(e,t.x,t.y,t.width,t.height,0,0,r,o);const s=await new Promise((l,c)=>{try{a.toBlob(l,"image/jpeg",n.jpegQuality)}catch(u){c(u)}});if(!s)throw new Error("Canvas is tainted");return{bytes:new Uint8Array(await s.arrayBuffer()),width:r,height:o}}async function wy(e){typeof e.decode=="function"&&await Promise.race([e.decode().catch(()=>{}),new Promise(t=>setTimeout(t,2e3))])}async function Tp(e){const t=await hy(e);try{const n=await createImageBitmap(t);return{source:n,width:n.width,height:n.height,release:()=>n.close()}}catch(n){const r=await ky(t).catch(()=>null);if(!r)throw n;return{source:r.element,width:r.element.naturalWidth,height:r.element.naturalHeight,release:r.release}}}async function ky(e){const t=URL.createObjectURL(e),n=new Image;n.src=t;try{await n.decode()}catch(r){throw URL.revokeObjectURL(t),r}if(!n.naturalWidth||!n.naturalHeight)throw URL.revokeObjectURL(t),new Error("The image has no size of its own");return{element:n,release:()=>URL.revokeObjectURL(t)}}function Py(e){return new Promise((t,n)=>{const r=new Image;r.crossOrigin="anonymous",r.decoding="sync",r.onload=()=>t(r),r.onerror=()=>n(new Error("CORS load failed")),r.src=e})}function Mp(e){try{const t=document.createElement("canvas");t.width=1,t.height=1;const n=t.getContext("2d");return n?(n.drawImage(e,0,0,1,1),n.getImageData(0,0,1,1),!0):!1}catch{return!1}}async function Sy(e,t={}){if(t.bytes&&e.url)return Tp(e.url);const n=xy(e);if(n instanceof HTMLImageElement&&await wy(n),n&&Mp(n)){const o=ei(n);return{source:n,...o,release:()=>{}}}const r=e.url;if(!r)throw new Error(n?"This element is drawn from another origin and cannot be read":"There is nothing to read from this element");try{const o=await Py(r);if(Mp(o)){const a=ei(o);return{source:o,...a,release:()=>{}}}}catch{}return Tp(r)}const Cy=.7,Ey=1.5,Ay=4,hl=.25,$p=12;function Np(e,t,n){if(n.tileLongImages==="off"||!(e>0&&t>0))return null;const{maxArea:r,maxSide:o}=n,a=Math.max(e,t),i=Math.min(e,t);if(e*t<=r||a<=o)return null;const s=o/a,l=Math.min(1,Math.sqrt(r/(e*t)));if(s>=Cy*l)return null;const c=Math.min(o,Math.floor(r/i));let u=Math.round(Math.min(i*Ay,Math.max(i*Ey,c)));if(u>=a)return null;let d=Math.ceil((a-u*hl)/(u*(1-hl)));if(d>$p&&(d=$p,u=Math.ceil(a/(d-(d-1)*hl))),d<2)return null;const p=Array.from({length:d},(x,f)=>Math.round(f*(a-u)/(d-1))),m=t>=e,_=p.map((x,f)=>{const v=p[f-1],y=p[f+1],b=v===void 0?0:(x+v+u)/2,g=y===void 0?a:(y+x+u)/2;return m?{x:0,y:x,width:e,height:u,bandStart:b,bandEnd:g}:{x,y:0,width:u,height:t,bandStart:b,bandEnd:g}});return{width:e,height:t,vertical:m,tiles:_}}function Ly(e,t,n){return Np(e,t,n)?".tiled":""}function Ty(e,t,n){return{cx:(t.x+e.cx*t.width)/n.width,cy:(t.y+e.cy*t.height)/n.height,w:e.w*t.width/n.width,h:e.h*t.height/n.height,angle:e.angle}}const qo=(e,t,n)=>e?Ty(e,t,n):null;function My(e,t,n){return{contentLanguage:e.contentLanguage,ocr:e.ocr.map(r=>({...r,geometry:qo(r.geometry,t,n),lines:r.lines.map(o=>({...o,geometry:qo(o.geometry,t,n),words:o.words.map(a=>({...a,geometry:qo(a.geometry,t,n)}))}))})),blocks:e.blocks.map(r=>({...r,geometry:qo(r.geometry,t,n),lines:r.lines.map(o=>({...o,geometry:qo(o.geometry,t,n)}))}))}}const zp=Math.PI/180;function ml(e,t){const n=e.w*t.width,r=e.h*t.height,o=Math.abs(Math.cos(e.angle*zp)),a=Math.abs(Math.sin(e.angle*zp)),i=(n*o+r*a)/2,s=(n*a+r*o)/2,l=e.cx*t.width,c=e.cy*t.height;return t.vertical?{a0:c-s,a1:c+s,c0:l-i,c1:l+i}:{a0:l-i,a1:l+i,c0:c-s,c1:c+s}}function Ip(e){const t=e[0];if(!t)return null;const n={...t};for(const r of e)n.a0=Math.min(n.a0,r.a0),n.a1=Math.max(n.a1,r.a1),n.c0=Math.min(n.c0,r.c0),n.c1=Math.max(n.c1,r.c1);return n}function Rp(e,t){const n=[e.geometry,...e.lines.map(r=>r.geometry)];return Ip(n.flatMap(r=>r?[ml(r,t)]:[]))}function $y(e,t){const n=e.lines.flatMap(o=>o.geometry?[Math.min(o.geometry.w*t.width,o.geometry.h*t.height)]:[]).sort((o,a)=>o-a),r=n[Math.floor(n.length/2)]??0;return Math.max(4,r*1.5)}const Dp=(e,t)=>Math.max(0,t-e);function Ny(e,t){if(!e.extent||!t.extent)return null;const n=Dp(Math.max(e.extent.a0,t.extent.a0),Math.min(e.extent.a1,t.extent.a1)),r=Dp(Math.max(e.extent.c0,t.extent.c0),Math.min(e.extent.c1,t.extent.c1));if(n<=0||r<=0)return null;if(n*r>=.5*Math.min(e.area,t.area))return"same";const[o,a]=e.tile<t.tile?[e,t]:[t,e],i=o.cutEnd&&a.cutStart,s=Math.min(e.extent.c1-e.extent.c0,t.extent.c1-t.extent.c0);return i&&r>=.5*s?"pieces":null}function Op(e,t,n){const r=[];e.forEach((i,s)=>{const l=t.tiles[s];if(!l)return;const c=t.vertical?l.y:l.x,u=c+(t.vertical?l.height:l.width);i.forEach((d,p)=>{const m=Rp(d,t),_=$y(d,t),x=!!m&&s>0&&m.a0-c<=_,f=!!m&&s<t.tiles.length-1&&u-m.a1<=_,v=m?(m.a0+m.a1)/2:0,y=!m||v>=l.bandStart&&v<l.bandEnd;r.push({item:d,tile:s,index:p,extent:m,cutStart:x,cutEnd:f,rank:x||f?1:y?3:2,area:m?(m.a1-m.a0)*(m.c1-m.c0):0})})});const o=[...r].sort((i,s)=>s.rank-i.rank||s.area-i.area||i.tile-s.tile||i.index-s.index),a=[];for(const i of o){let s=i;for(const l of a){if(!s)break;if(l.tile===s.tile)continue;const c=Ny(s,l);if(!c)continue;const u=s.rank===1&&l.rank===1;if(c==="same"&&!u){s=null;break}const d=l.extent,p=[];s.item.lines.forEach((x,f)=>{if(!x.geometry)return;const v=ml(x.geometry,t),y=(v.a0+v.a1)/2;(y<d.a0||y>d.a1)&&p.push(f)});const m=p.length?n(s.item,p):null;if(!m){s=null;break}const _=Rp(m,t);s={...s,item:m,extent:_,area:_?(_.a1-_.a0)*(_.c1-_.c0):0}}s&&a.push(s)}return a.sort((i,s)=>i.tile-s.tile||i.index-s.index).map(i=>i.item)}function Bp(e,t,n){const r=e.geometry;if(!r||Math.abs(r.angle)>1)return r;const o=Ip(t.flatMap(c=>c.geometry?[ml(c.geometry,n)]:[]));if(!o)return r;const[a,i,s,l]=n.vertical?[o.c0,o.c1,o.a0,o.a1]:[o.a0,o.a1,o.c0,o.c1];return{cx:(a+i)/2/n.width,cy:(s+l)/2/n.height,w:(i-a)/n.width,h:(l-s)/n.height,angle:0}}function zy(e,t,n){const r=t.flatMap(o=>e.lines[o]??[]);return{...e,lines:r,geometry:Bp(e,r,n)}}function Iy(e,t,n){const r=t.flatMap(s=>e.lines[s]??[]),o=r.flatMap(s=>s.words);if(!o.length)return null;const a=Math.min(...o.map(([s])=>s)),i=Math.max(...o.map(([,s])=>s));return{...e,translation:e.translation.slice(a,i),geometry:Bp(e,r,n),lines:r.map(s=>({...s,words:s.words.map(([l,c])=>[l-a,c-a])}))}}function Ry(e,t){const n=t.map((r,o)=>{const a=e.tiles[o];return a?My(r,a,e):{contentLanguage:"",ocr:[],blocks:[]}});return{contentLanguage:n.find(r=>r.contentLanguage)?.contentLanguage??"",ocr:Op(n.map(r=>r.ocr),e,(r,o)=>zy(r,o,e)),blocks:Op(n.map(r=>r.blocks),e,(r,o)=>Iy(r,o,e))}}const Dy=2;function Oy(e){if(e?.name==="TimeoutError")return!1;const t=/\bHTTP (\d{3})\b/.exec(String(e?.message??""))?.[1];return t?t==="408"||t==="429"||!t.startsWith("4"):!0}async function By(e,t,n){const{width:r,height:o}=ei(e),a=Np(r,o,t);if(!a){const p=await vy(e,t);return A0(t,m=>Ap(p,m),n)}const i=a.tiles.length,s=new Array(i),l=async p=>{const m=a.tiles[p];if(!m)return;const _=async()=>{const x=await yy(e,m,t);return Ap({imageBytes:x.bytes,width:x.width,height:x.height},t)};try{try{s[p]=await _()}catch(x){if(!Oy(x))throw x;s[p]=await _()}}catch(x){throw new Error(`part ${p+1} of ${i} of a long picture: ${x.message}`)}};await l(0);let c=1,u=null;const d=async()=>{for(;!u&&c<i;){const p=c;c+=1;try{await l(p)}catch(m){u??=m}}};if(await Promise.all(Array.from({length:Dy},d)),u)throw u;return Ry(a,s)}const qp={RightToLeft:1,TopToBottom:2},fl={Left:0,Right:1,Center:2},$n=3,ti=150,gl=.02,qy=new Set(["ar","bal","ckb","dv","fa","he","iw","ji","ks","ps","sd","ug","ur","yi"]),Hp=new Set(["ja","zh","ko","yue"]),Hy=Math.PI/180;let xl;function Fy(){return xl===void 0&&(xl=typeof document>"u"?null:document.createElement("canvas").getContext("2d")),xl}function ni(e,t,n=400){return n===400?`${e}px ${t}`:`${n} ${e}px ${t}`}const bl=e=>e.split("-")[0]?.toLowerCase()??"";function Fp(e,t,n,r,o=ti,a=400){const i=Fy();if(!i)return $n;let s=$n,l=o;for(;s<=l;){const c=s+l>>1;i.font=ni(c,r,a);const u=i.measureText(e),d=u.fontBoundingBoxAscent+u.fontBoundingBoxDescent;u.width>=t||d>=n?l=c-1:s=c+1}return Math.max($n,Math.min(s-1,o))}function Up(e,t,n){let r="";return t.words.forEach(([o,a],i)=>{r+=e.slice(o,a);const s=t.words[i+1];s?r+=e.slice(a,s[0]):n?.words[0]&&(r+=e.slice(a,n.words[0][0]))}),r}function Ho(e,t,n,r=!1){const o=[];for(const a of t.split(`
`)){if(!a){o.push("");continue}const i=r?[...a]:a.split(/\s+/),s=r?"":" ";let l="";for(const c of i){const u=l?`${l}${s}${c}`:c;e(u)<=n||!l?l=u:(o.push(l),l=c)}l&&o.push(l)}return o}function Uy(e,t,n,r,o,a,i=!1,s=ti){let l=$n,c=s,u=[];for(;l<=c;){const p=l+c>>1;e(p);const m=Ho(t,r,o,i);m.reduce((x,f)=>Math.max(x,t(f)),0)>=o||m.length*n(p)>=a?c=p-1:(l=p+1,u=m)}const d=Math.max($n,Math.min(l-1,s));return u.length||(e(d),u=Ho(t,r,o,i)),{size:d,lines:u}}function Qn(e){const t=(e>>>24&255)/255;return`rgba(${e>>16&255}, ${e>>8&255}, ${e&255}, ${t})`}function jp(e,t){return e.writingDirection!==qp.TopToBottom?!1:t==="keep"?!0:t==="horizontal"?!1:Hp.has(bl(e.targetLang))}function Wp(e){return Hp.has(bl(e.targetLang))}function fr(e){return e.writingDirection===qp.RightToLeft?!0:qy.has(bl(e.targetLang))}function Kp(e,t,n="auto"){if(n!=="auto")return{left:"flex-start",center:"center",right:"flex-end"}[n];const o={[fl.Left]:"flex-start",[fl.Right]:"flex-end",[fl.Center]:"center"}[e]??"center";return t&&o==="flex-start"?"flex-end":o}const jy=[[4352,4607],[11904,12351],[12353,13311],[13312,19903],[19968,40959],[44032,55215],[63744,64255],[65040,65103],[65280,65376],[65504,65510]],Wy=e=>{const t=e.codePointAt(0)??0;return jy.some(([n,r])=>t>=n&&t<=r)},Ky=new Set("、。，．"),Vy=new Set("ー〜～‐‑‒–—―－…‥（）｛｝〔〕［］【】「」『』〈〉《》");function Vp(e){const t=[];for(const n of e){let r=Wy(n);const o=t[t.length-1];/\s/.test(n)&&o&&(r=o[0]),o&&o[0]===r?o[1]+=n:t.push([r,n])}return t}function Gp(e,t,n){const r=e.angle*Hy,o=Math.abs(Math.cos(r)),a=Math.abs(Math.sin(r)),i=e.w*o+e.h*a,s=e.w*a+e.h*o,l=Math.min(1,t/i,n/s),c=e.w*l,u=e.h*l,d=(c*o+u*a)/2,p=(c*a+u*o)/2,m=(_,x,f)=>x*2>=f?f/2:Math.min(Math.max(_,x),f-x);return{cx:m(e.cx,d,t),cy:m(e.cy,p,n),w:c,h:u}}const _l=(e,t,n)=>({left:(e.cx-e.w/2)*t,right:(e.cx+e.w/2)*t,top:(e.cy-e.h/2)*n,bottom:(e.cy+e.h/2)*n}),ri=2;function vl(e,t,n,r,o){const a=(e.right-e.left)*(n-1)/2,i=(e.bottom-e.top)*(n-1)/2;let s=Math.max(0,e.left-a),l=Math.min(r,e.right+a),c=Math.max(0,e.top-i),u=Math.min(o,e.bottom+i);for(const d of t)d.bottom>e.top&&d.top<e.bottom&&(d.right<=e.left&&(s=Math.max(s,d.right+ri)),d.left>=e.right&&(l=Math.min(l,d.left-ri))),d.right>e.left&&d.left<e.right&&(d.bottom<=e.top&&(c=Math.max(c,d.bottom+ri)),d.top>=e.bottom&&(u=Math.min(u,d.top-ri)));return{left:Math.min(s,e.left),right:Math.max(l,e.right),top:Math.min(c,e.top),bottom:Math.max(u,e.bottom)}}function Gy(e){return e===!0||e==="on"?"on":e===!1||e==="off"?"off":"auto"}const Yy=3,Xy=12,Jy=2.5,Zy=3.2,Qy=4,ew=.15,yl=e=>{const t=[...e].sort((n,r)=>n-r);return t[t.length>>1]??0};function tw(e,t,n=Yy){if(e.length<Math.max(2,n))return!1;const r=t.right-t.left,o=t.bottom-t.top,a=e.length>=Qy?Zy:Jy;if(!(r>0)||!(o>0)||r>a*o)return!1;const i=[...e].sort((u,d)=>u.top+u.bottom-(d.top+d.bottom));for(let u=1;u<i.length;u+=1){const d=i[u-1];if(i[u].top<(d.top+d.bottom)/2)return!1}const s=i.map(u=>(u.right-u.left)/Math.max(1,u.bottom-u.top));if(yl(s)>Xy)return!1;const l=i.map(u=>(u.left+u.right)/2),c=yl(l);return l.every(u=>Math.abs(u-c)<=ew*r)}function Yp(e,t){return t>0&&e.some(n=>n<t)}function nw(e,t,n){if(e.length<2||e.length!==t.length||!Yp(t,n))return!1;const r=e.map((o,a)=>({cy:(o.top+o.bottom)/2,size:Math.max(t[a]??0,n)})).sort((o,a)=>o.cy-a.cy);for(let o=1;o<r.length;o+=1){const a=r[o-1],i=r[o];if(i.cy-a.cy<(a.size+i.size)/2)return!0}return!1}const rw=32,ow=.4,aw=.3,Xp=(e,t,n)=>({x0:Math.max(0,Math.min(t,Math.floor(e.left))),y0:Math.max(0,Math.min(n,Math.floor(e.top))),x1:Math.max(0,Math.min(t,Math.ceil(e.right))),y1:Math.max(0,Math.min(n,Math.ceil(e.bottom)))});function iw(e,t,n,r,o=1/0){const{data:a,width:i,height:s}=e;if(i<1||s<1)return null;const l=t.map(P=>Xp(P,i,s)).filter(P=>P.x1>P.x0&&P.y1>P.y0);if(!l.length)return null;const c=new Uint32Array(4096),u=P=>a[P]>>4<<8|a[P+1]>>4<<4|a[P+2]>>4;let d=0;for(const P of l)for(let O=P.y0;O<P.y1;O+=1)for(let $=P.x0;$<P.x1;$+=1){const W=u((O*i+$)*4);c[W]=c[W]+1,d+=1}let p=0;for(let P=1;P<c.length;P+=1)c[P]>c[p]&&(p=P);let m=0,_=0,x=0,f=0;for(const P of l)for(let O=P.y0;O<P.y1;O+=1)for(let $=P.x0;$<P.x1;$+=1){const W=(O*i+$)*4;u(W)===p&&(m+=a[W],_+=a[W+1],x+=a[W+2],f+=1)}if(!f)return null;m/=f,_/=f,x/=f;const v=new Uint8Array(i*s);for(let P=0,O=0;P<v.length;P+=1,O+=4)Math.max(Math.abs(a[O]-m),Math.abs(a[O+1]-_),Math.abs(a[O+2]-x))<=rw&&(v[P]=1);for(const P of n){const O=Xp(P,i,s);for(let $=O.y0;$<O.y1;$+=1)v.fill(3,$*i+O.x0,$*i+O.x1)}const y=new Int32Array(i*s);let b=0,g=0;for(const P of l)for(let O=P.y0;O<P.y1;O+=1)for(let $=O*i+P.x0;$<O*i+P.x1;$+=1)v[$]===1&&(v[$]=2,y[b]=$,b+=1,g+=1);if(g<d*ow)return null;for(;b>0;){b-=1;const P=y[b],O=P%i;O>0&&v[P-1]===1&&(v[P-1]=2,y[b]=P-1,b+=1),O<i-1&&v[P+1]===1&&(v[P+1]=2,y[b]=P+1,b+=1),P>=i&&v[P-i]===1&&(v[P-i]=2,y[b]=P-i,b+=1),P+i<v.length&&v[P+i]===1&&(v[P+i]=2,y[b]=P+i,b+=1)}for(let P=0;P<s;P+=1)if(r.left&&v[P*i]===2||r.right&&v[P*i+i-1]===2)return null;for(let P=0;P<i;P+=1)if(r.top&&v[P]===2||r.bottom&&v[(s-1)*i+P]===2)return null;let k=s,S=0;const A=[];for(const P of l){for(let O=P.y0;O<P.y1;O+=1)v.fill(2,O*i+P.x0,O*i+P.x1);k=Math.min(k,P.y0),S=Math.max(S,P.y1),A.push(Math.min(P.x1-P.x0,P.y1-P.y0))}const L=yl(A);for(let P=k;P<S;P+=1){let O=-1;for(let $=0;$<i;$+=1)if(v[P*i+$]===2){if(O>=0&&$-O>1&&$-O-1<=L){let W=!0;for(let H=O+1;H<$;H+=1)v[P*i+H]===3&&(W=!1);W&&v.fill(2,P*i+O+1,P*i+$)}O=$}}const E=new Int32Array(s).fill(-1),C=new Int32Array(s).fill(-1),T=[...l].sort((P,O)=>P.y0+P.y1-(O.y0+O.y1))[l.length>>1],R=Math.min(s-1,T.y0+T.y1>>1),q=Math.min(i-1,T.x0+T.x1>>1);let te=q,V=q+1;for(;te>0&&v[R*i+te-1]===2;)te-=1;for(;V<i&&v[R*i+V]===2;)V+=1;E[R]=te,C[R]=V;const j=(P,O,$)=>{let W=0,H=O;for(;H>0&&v[P*i+H]===2&&v[P*i+H-1]===2;)H-=1;for(;H<$;){if(v[P*i+H]!==2){H+=1;continue}let re=H;for(;re<i&&v[P*i+re]===2;)re+=1;const z=Math.min(re,$)-Math.max(H,O);z>W&&(W=z,E[P]=H,C[P]=re),H=re}return W>0};let Q=R,Y=R+1;for(let P=R-1;P>=0&&j(P,E[P+1],C[P+1]);P-=1)Q=P;for(let P=R+1;P<s&&j(P,E[P-1],C[P-1]);P+=1)Y=P+1;let B=0;for(let P=Q;P<Y;P+=1)B=Math.max(B,C[P]-E[P]);const N=P=>C[P]-E[P]<B*aw;for(;Q<k&&N(Q);)Q+=1;for(;Y>S&&N(Y-1);)Y-=1;let ae=0;for(let P=Q;P<Y;P+=1)ae+=C[P]-E[P];return ae>o?null:{width:i,height:s,top:Q,bottom:Y,left:E,right:C}}function sw(e,t,n,r,o){return{top:n+e.top*o,bottom:n+e.bottom*o,span(a,i){const s=Math.floor((a-n)/o),l=Math.ceil((i-n)/o);if(s<e.top||l>e.bottom||l<=s)return null;let c=-1/0,u=1/0;for(let d=s;d<l;d+=1)c=Math.max(c,e.left[d]),u=Math.min(u,e.right[d]);return u>c?[t+c*r,t+u*r]:null}}}function lw(e,t,n,r){return{top:t-r,bottom:t+r,span(o,a){const i=Math.max(Math.abs(o-t),Math.abs(a-t))/r;if(!(i<1)||!(n>0))return null;const s=n*Math.sqrt(1-i*i);return[e-s,e+s]}}}const cw=.25;function Jp(e,t,n,r,o){const a=r*o,i=r*cw,s=(n.top+n.bottom)/2,l=n.bottom-n.top;for(let c=1;c*a<=l&&c<=e.length;c+=1){const u=[];let d=0;const p=s-c*a/2;for(let m=0;m<c&&d<e.length;m+=1){const _=p+m*a+(a-r)/2,x=n.span(_-i,_+r+i);if(!x)break;const f=x[0]+i,v=x[1]-i,y=d;let b=0;for(;d<e.length;){const g=b+(d>y?t:0)+e[d];if(g>v-f)break;b=g,d+=1}if(d===y)break;u.push({from:y,to:d,left:f,right:v,y:_})}if(d>=e.length)return u}return null}function dw(e,t,n,r,o,a){const i=Jp(t.map(e),n?e(n):0,r,o,a);if(!i)return null;const s=[];for(const l of i){const c=t.slice(l.from,l.to).join(n);if(e(c)>l.right-l.left)return null;s.push({text:c,left:l.left,right:l.right,y:l.y})}return s}function uw(e,t,n,r,o,a=!1,i=ti){const s=n.trim().replace(/\s+/g," ");if(!s)return null;const l=a?[...s]:s.split(" "),c=a?"":" ",u=Math.max($n,Math.floor(i));e(u);const d=l.map(t),p=c?t(c):0;for(let m=u;m>=$n;m-=1){const _=m/u;if(!Jp(d.map(f=>f*_),p*_,r,m,o))continue;e(m);const x=dw(t,l,c,r,m,o);if(x)return{size:m,lines:x}}return null}function pw(e,t,n){const r=e.cx*t,o=e.cy*n,a=e.w*t/2,i=e.h*n/2,s=e.angle*Math.PI/180,l=Math.cos(s),c=Math.sin(s);return[[-a,-i],[a,-i],[a,i],[-a,i]].map(([u,d])=>({x:r+u*l-d*c,y:o+u*c+d*l}))}const hw=(e,t,n)=>(t.x-e.x)*(n.y-e.y)-(t.y-e.y)*(n.x-e.x);function mw(e){if(e.length<3)return[...e];const t=[...e].sort((r,o)=>r.x-o.x||r.y-o.y),n=r=>{const o=[];for(const a of r){for(;o.length>=2;){const i=o[o.length-1],s=o[o.length-2];if(hw(s,i,a)>0)break;o.pop()}o.push(a)}return o.pop(),o};return[...n(t),...n([...t].reverse())]}function fw(e,t,n,r){if(t.length<3)return;e.save(),e.beginPath();const[o,...a]=t;e.moveTo(o.x,o.y);for(const i of a)e.lineTo(i.x,i.y);e.closePath(),e.fillStyle=n,r>0&&(e.strokeStyle=n,e.lineWidth=r*2,e.lineJoin="round",e.lineCap="round",e.stroke()),e.fill(),e.restore()}const Gr=Math.PI/180;function Yr(e,t,n,r,o,a){o<=0||!a||(e.save(),e.strokeStyle=a,e.lineWidth=o*2,e.lineJoin="round",e.lineCap="round",e.miterLimit=2,e.strokeText(t,n,r),e.restore())}function gw({ctx:e},t,n,r,o,a,i,s){const l=o*1.16;let c=0;for(const[d,p]of Vp(t))c+=d?l*[...p].length:e.measureText(p).width;let u=(r-c)/2;e.textBaseline="top",e.textAlign="left";for(const[d,p]of Vp(t))if(d)for(const m of p){const _=e.measureText(m).width;if(Vy.has(m)){e.save(),e.translate(n/2,u+l/2),e.rotate(90*Gr),e.textAlign="center",e.textBaseline="middle",Yr(e,m,0,0,i,s),e.fillStyle=a,e.fillText(m,0,0),e.restore(),u+=l;continue}const x=Ky.has(m),f=(n-_)/2+(x?_*.45:0),v=u-(x?l*.4:0);Yr(e,m,f,v,i,s),e.fillStyle=a,e.fillText(m,f,v),u+=l}else{const m=e.measureText(p).width;e.save(),e.translate(n/2,u),e.rotate(90*Gr),Yr(e,p,0,-o/2,i,s),e.fillStyle=a,e.fillText(p,0,-o/2),e.restore(),u+=m}}function xw(e,t,n,r){const o=t.geometry;if(!o||o.w<=0||o.h<=0)return;const{ctx:a,width:i,height:s,fontFamily:l,fontWeight:c}=e,u=Gp({cx:(r.left+r.right)/2,cy:(r.top+r.bottom)/2,w:r.right-r.left,h:r.bottom-r.top,angle:o.angle},i,s),d=u.w,p=u.h,m=t.lines[0];if(!m)return;const _=t.translation.trim();if(!_)return;a.save(),a.translate(u.cx,u.cy),a.rotate(o.angle*Gr),a.direction=fr(t)?"rtl":"ltr";const x=n.lineSpacing>0?n.lineSpacing:1.25,f=Wp(t),v=Q=>a.measureText(Q).width,y=Q=>Q.reduce((Y,B)=>Math.max(Y,v(B)),0),b=Q=>{a.font=ni(Q,l,c)},{size:g}=Uy(b,v,Q=>Q*x,_,d,p,f,e.maxFontPx),k=n.keepMinSize?Math.max($n,e.minFontPx):$n;let S=Math.max(g,e.minFontPx);b(S);let A=Ho(v,_,d,f);const L=y(A);if(L>d&&S>k&&(S=Math.max(k,S*d/L),b(S),A=Ho(v,_,d,f)),n.fitToBox)for(let Q=0;Q<3;Q+=1){const Y=A.length*S*x;if(Y<=p||S<=k)break;S=Math.max(k,S*p/Y),b(S),A=Ho(v,_,d,f)}const E=S*x,C=Math.max(d,y(A)),T=A.length*E;(C>d||T>p)&&Qp(e,{w:C,h:T},{cx:u.cx,cy:u.cy,angle:o.angle,rtl:fr(t)}),a.textAlign="left",a.textBaseline="top";const R=n.textColor||Qn(m.textColor),q=Math.max(0,Math.round(S*gl*2*n.outlineScale)),te=n.outlineColor||Qn(m.bgColor),V=Kp(t.alignment,fr(t),n.textAlign);let j=-T/2;for(const Q of A){const Y=a.measureText(Q).width,B=V==="flex-start"?-C/2:V==="flex-end"?C/2-Y:-Y/2;Yr(a,Q,B,j,q,te),a.fillStyle=R,a.fillText(Q,B,j),j+=E}a.restore()}const bw=1.5,_w=12e4,vw=.5,yw=1,ww=1.6;function kw(e,t,n,r,o,a,i){const s=Math.max(o.right-o.left,o.bottom-o.top)*bw;if(!(s>0))return null;const l=vl(o,i,1e6,n,r),c={left:o.left-s>l.left,top:o.top-s>l.top,right:o.right+s<l.right,bottom:o.bottom+s<l.bottom},u=Math.floor(Math.max(l.left,o.left-s)/t),d=Math.floor(Math.max(l.top,o.top-s)/t),p=Math.ceil(Math.min(l.right,o.right+s)/t)-u,m=Math.ceil(Math.min(l.bottom,o.bottom+s)/t)-d;if(p<2||m<2)return null;const _=Math.min(1,Math.sqrt(_w/(p*m))),x=Math.max(1,Math.round(p*_)),f=Math.max(1,Math.round(m*_)),v=p/x*t,y=m/f*t,b=u*t,g=d*t;let k;try{const L=document.createElement("canvas");L.width=x,L.height=f;const E=L.getContext("2d",{willReadFrequently:!0});if(!E)return null;E.fillStyle="#ffffff",E.fillRect(0,0,x,f),E.imageSmoothingQuality="high",E.drawImage(e,u,d,p,m,0,0,x,f),k=E.getImageData(0,0,x,f)}catch{return null}const S=(L,E=0)=>({left:(L.left-E-b)/v,right:(L.right+E-b)/v,top:(L.top-E-g)/y,bottom:(L.bottom+E-g)/y}),A=iw(k,a.map(L=>S(L)),i.map(L=>S(L,2)),c,vw*n*r/(v*y));return A?{mask:A,x:b,y:g,scaleX:v,scaleY:y}:null}function Zp(e,t,n,r,o){const a=t.lines[0],i=t.translation.trim();if(!a||!i)return!1;const{ctx:s,fontFamily:l,fontWeight:c}=e,u=n.lineSpacing>0?n.lineSpacing:1.25,d=g=>s.measureText(g).width,p=g=>{s.font=ni(g,l,c)},m=t.lines.flatMap(g=>g.geometry?[Math.min(g.geometry.w*e.width,g.geometry.h*e.height)]:[]).sort((g,k)=>g-k),_=m[m.length>>1]??0,x=_>0?Math.min(e.maxFontPx,Math.max(_*ww,e.minFontPx)):e.maxFontPx;s.save(),s.translate(o.x,o.y),s.rotate(o.angle*Gr),s.direction=fr(t)?"rtl":"ltr";const f=uw(p,d,i,r,u,Wp(t),x);if(!f||f.size<e.minFontPx&&(!n.fitToBox||n.keepMinSize))return s.restore(),!1;s.textAlign="left",s.textBaseline="top";const v=n.textColor||Qn(a.textColor),y=Math.max(0,Math.round(f.size*gl*2*n.outlineScale)),b=n.outlineColor||Qn(a.bgColor);for(const g of f.lines){const k=d(g.text),S=n.textAlign==="left"?g.left:n.textAlign==="right"?g.right-k:(g.left+g.right-k)/2;Yr(s,g.text,S,g.y,y,b),s.fillStyle=v,s.fillText(g.text,S,g.y)}return s.restore(),!0}function Pw(e,t,n){const{ctx:r,width:o,height:a}=e,i=[];let s=1/0;for(const u of t.lines)u.geometry&&(i.push(...pw(u.geometry,o,a)),s=Math.min(s,u.geometry.w*o,u.geometry.h*a));if(i.length<3)return;const l=t.lines.find(u=>u.geometry)??t.lines[0];if(!l)return;const c=Number.isFinite(s)?s*n.hullPadding:0;fw(r,mw(i),n.fillColor||Qn(l.bgColor),c)}function Qp(e,t,n){const r=n.angle*Gr,o=Math.abs(Math.cos(r)),a=Math.abs(Math.sin(r)),i=(t.w*o+t.h*a)/2,s=(t.w*a+t.h*o)/2,l=(m,_,x,f)=>_*2>=x?f?x-_-m:_-m:m-_<0?_-m:m+_>x?x-_-m:0,c=l(n.cx,i,e.width,n.rtl),u=l(n.cy,s,e.height,!1);if(c===0&&u===0)return;const d=Math.cos(r),p=Math.sin(r);e.ctx.translate(c*d+u*p,u*d-c*p)}const Sw=8e6,Cw=3e4,oi=new Map;let wl=0,eh;async function Ew(e){clearTimeout(eh),eh=setTimeout(()=>{oi.clear(),wl=0},Cw);const t=oi.get(e);if(t)return t;const n=await createImageBitmap(new Blob([e],{type:"image/webp"})),r=n.width*n.height;return!oi.has(e)&&wl+r<=Sw&&(oi.set(e,n),wl+=r),n}async function kl(e,t,n,r,o,a=!1,i=!1){const s=n.geometry;if(!s||s.w<=0||s.h<=0)return;const{ctx:l,width:c,height:u,fontFamily:d,fontWeight:p}=e,m=o.fillColor||Qn(n.bgColor),_=s.w*c,x=s.h*u,f=s.cx*c,v=s.cy*u,y=o.drawBackground&&!i?n.background:null;if(l.save(),l.translate(f,v),l.rotate(s.angle*Gr),y){const g=y.hPad*x*o.patchPadding,k=y.vPad*x*o.patchPadding;try{const S=await Ew(y.bytes);l.drawImage(S,-(_+g)/2,-(x+k)/2,_+g,x+k)}catch{l.fillStyle=m,l.fillRect(-_/2,-x/2,_,x)}}else o.drawBackground&&!i&&(l.fillStyle=m,l.fillRect(-_/2,-x/2,_,x));const b=a?"":Up(t.translation,n,r);if(b.trim()){const g=jp(t,o.verticalText),k=Fp(b,g?x:_,g?_:x,d,e.maxFontPx,p),S=Math.max(k,e.minFontPx);l.font=ni(S,d,p),l.direction=fr(t)?"rtl":"ltr";const A=o.textColor||Qn(n.textColor),L=o.drawBackground,E=L&&o.outlineScale>0?Math.max(1,Math.round(S*gl*o.outlineScale)):0,C=L?o.outlineColor||Qn(n.bgColor):null,T=S>k,R=l.measureText(b).width,q=T?Math.min(Math.max(_,R+S*.4),c):_,te=T?Math.min(Math.max(x,S*1.35),u):x;if(Qp(e,{w:q,h:te},{cx:f,cy:v,angle:s.angle,rtl:fr(t)}),T&&o.drawBackground&&!i&&(l.fillStyle=m,l.fillRect(-q/2,-te/2,q,te)),l.translate(-q/2,-te/2),g)gw(e,b,q,te,S,A,E,C);else{const V=Kp(t.alignment,fr(t),o.textAlign),j=l.measureText(b).width,Q=V==="flex-start"?0:V==="flex-end"?q-j:(q-j)/2;l.textAlign="left",l.textBaseline="middle",Yr(l,b,Q,te/2,E,C),l.fillStyle=A,l.fillText(b,Q,te/2)}}l.restore()}async function Aw(...e){const t=await th(...e),n=await new Promise(r=>t.toBlob(r,"image/png"));if(!n)throw new Error("Could not encode the translated image");return n}async function th(e,t,n,r,o,a=t,i){const s=Math.min(Math.max(1,Math.round(o.supersample)),Math.max(1,Math.floor(o.maxCanvasSide/Math.max(t,n)))),l=t*s,c=n*s,u=document.createElement("canvas");u.width=l,u.height=c;const d=u.getContext("2d");if(!d)throw new Error("Could not get a 2d canvas context");d.imageSmoothingQuality="high",d.drawImage(e,0,0,l,c);const p=o.fontFamily||"system-ui, -apple-system, sans-serif",m=l/Math.max(1,a),_=o.mangaMode?Math.max(o.minReadablePx,o.mangaMinPx):o.minReadablePx,x={ctx:d,width:l,height:c,fontFamily:p,fontWeight:o.fontWeight,minFontPx:_>0?_*m:0,maxFontPx:ti*s},f=r.map(g=>g.geometry?_l(g.geometry,l,c):null),v=o.mangaMode?Math.max(1,o.mangaBoxGrowth):1,y=Gy(o.reflowHorizontal),b=o;for(const[g,k]of r.entries()){const S=i?.[g];if(S?.original)continue;const A=S?.text!==void 0?{...k,translation:S.text}:k,L=S?.color||S?.outline?{...b,textColor:S.color||b.textColor,outlineColor:S.outline||b.outlineColor}:b,E=N0(S)&&!!A.geometry,C=A.writingDirection===2,T=!L.mangaMode&&jp(A,L.verticalText),R=L.drawBackground&&(L.eraseMode==="hull"||L.mangaMode);if(R&&Pw(x,A,L),S?.hidden){if(!R)for(const Y of A.lines)await kl(x,A,Y,void 0,L,!0);continue}let q=E||!!A.geometry&&!T&&(C||y==="on"),te=L.mangaMode;const V=f[g],j=A.lines.flatMap(Y=>Y.geometry?[_l(Y.geometry,l,c)]:[]);if(!q&&!C&&y==="auto"&&V&&j.length>=2&&x.minFontPx>0){const Y=[],B=[];for(const[N,ae]of A.lines.entries()){if(!ae.geometry)continue;const P=Up(A.translation,ae,A.lines[N+1]);B.push(_l(ae.geometry,l,c)),Y.push(P.trim()?Fp(P,ae.geometry.w*l,ae.geometry.h*c,p,x.maxFontPx,L.fontWeight):x.minFontPx)}tw(j,V,L.mangaMode?2:void 0)?q=te=Yp(Y,x.minFontPx):nw(B,Y,x.minFontPx)&&(q=!0)}for(let Y=0;Y<A.lines.length;Y+=1){const B=A.lines[Y];B&&(q?R||await kl(x,A,B,A.lines[Y+1],L,!0):await kl(x,A,B,A.lines[Y+1],L,!1,R))}const Q=E&&V&&(S?.scale!==void 0||S?.dx||S?.dy);if(Q&&V){const Y=(V.left+V.right)/2,B=(V.top+V.bottom)/2,N=S?.scale??1;d.save(),d.translate(Y+(S?.dx??0)*l,B+(S?.dy??0)*c),d.scale(N,N),d.translate(-Y,-B)}if(q&&V&&A.geometry){const Y=f.filter((N,ae)=>N!==null&&ae!==g);let B=!1;if(L.bubbleShape){const N=A.geometry.angle,ae=Math.abs(N)<=yw?kw(e,s,l,c,V,j,Y):null;if(ae){const P=sw(ae.mask,ae.x,ae.y,ae.scaleX,ae.scaleY);B=Zp(x,A,L,P,{x:0,y:0,angle:0})}else if(te){const P=vl(V,Y,Math.max(v,Math.SQRT2),l,c),O=Gp({cx:(P.left+P.right)/2,cy:(P.top+P.bottom)/2,w:P.right-P.left,h:P.bottom-P.top,angle:N},l,c);B=Zp(x,A,L,lw(0,0,O.w/2,O.h/2),{x:O.cx,y:O.cy,angle:N})}}B||xw(x,A,L,vl(V,Y,v,l,c))}Q&&d.restore()}return u}const Lw="lens-translate",Tw=3,jt="responses",Dt="meta",er="faces";let Fo=null;function Mw(){return Fo||(Fo=new Promise(e=>{let t;try{t=indexedDB.open(Lw,Tw)}catch{e(null);return}t.onupgradeneeded=n=>{const r=n.oldVersion,o=t.result;r<2&&(o.objectStoreNames.contains(jt)&&o.deleteObjectStore(jt),o.objectStoreNames.contains(Dt)&&o.deleteObjectStore(Dt)),o.objectStoreNames.contains(jt)||o.createObjectStore(jt,{keyPath:"key"}),o.objectStoreNames.contains(Dt)||o.createObjectStore(Dt,{keyPath:"key"}).createIndex("used","used"),o.objectStoreNames.contains(er)||o.createObjectStore(er,{keyPath:"key"})},t.onsuccess=()=>{const n=t.result;n.onversionchange=()=>{n.close(),Fo=null},e(n)},t.onerror=()=>e(null),t.onblocked=()=>e(null)}),Fo)}function Xr(e,t,n){return Mw().then(r=>new Promise(o=>{if(!r){o(!1);return}try{const a=r.transaction(t,e);a.oncomplete=()=>o(!0),a.onabort=()=>o(!1),a.onerror=()=>o(!1),n(a)}catch{o(!1)}}))}const nh=e=>[e.targetLang,e.sourceLang,e.ocrLang].join("|"),rh=(e,t)=>`${e}\0${nh(t)}`;function $w(e){let t=0;for(const n of e.blocks){t+=n.translation.length*2;for(const r of n.lines)t+=r.background?.bytes.byteLength??0}return t}const Nw=6e4,Uo=new Map;async function zw(e){let t;return await Xr("readonly",[jt],n=>{const r=n.objectStore(jt).get(e);r.onsuccess=()=>{t=r.result}}),t&&!Vr(t.result)?t:void 0}const oh=new WeakMap;let jo=null;async function Iw(e,t,n){if(!e||!t.persistCache)return null;let r=rh(e,t),o=await zw(r);if(!o)return null;const a=$0(o.result.edits,o.result.blocks?.length??0);a?o.result.edits=a:delete o.result.edits,oh.set(o.result,r);const i=Date.now();if(i-(Uo.get(r)??0)>=Nw){Uo.set(r,i);const s={key:r,used:i,bytes:o.bytes};Xr("readwrite",[Dt],l=>{l.objectStore(Dt).put(s)})}return o.result}let Nn=null,ai=0;const Rw=50;async function ah(){let e=[];return await Xr("readonly",[Dt],t=>{const n=t.objectStore(Dt).getAll();n.onsuccess=()=>{e=n.result}}),e}const Dw=e=>e.storeBytes??e.cacheBytes;async function Ow(e,t,n,r){const o=Dw(n);if(!e||!n.persistCache||o<=0||Vr(t))return;let a=null;const i=$w(t)+0;if(i>o)return;const s=rh(e,n),l=Date.now(),c={key:s,hash:e,languages:nh(n),result:t,bytes:i};let u=i;const d={key:s,used:l,bytes:i};await Xr("readwrite",[jt,Dt,er],m=>{const _=m.objectStore(Dt),x=_.get(s);x.onsuccess=()=>{u=i-(x.result?.bytes??0),m.objectStore(jt).put(c),_.put(d),a||m.objectStore(er).delete(s)}})&&(oh.set(t,s),jo&&(jo=[...jo.filter(m=>m.key!==s),...d.near?[d]:[]]),Uo.set(s,l),ai+=1,ai>=Rw&&(Nn=null),Nn!==null&&(Nn+=u),await Bw(o))}async function Bw(e){if(Nn===null&&(Nn=(await ah()).reduce((r,o)=>r+o.bytes,0),ai=0),Nn<=e)return;let t=Nn;Nn=await Xr("readwrite",[jt,Dt,er],r=>{const o=r.objectStore(Dt),a=r.objectStore(jt),i=r.objectStore(er),s=o.index("used").openCursor();s.onsuccess=()=>{const l=s.result;if(!l||t<=e)return;const c=l.value;t-=c.bytes,a.delete(c.key),i.delete(c.key),Uo.delete(c.key),l.delete(),l.continue()}})?t:null,jo=null}async function qw(){await Xr("readwrite",[jt,Dt,er],e=>{e.objectStore(jt).clear(),e.objectStore(Dt).clear(),e.objectStore(er).clear()}),Uo.clear(),jo=null,Nn=0,ai=0}async function ih(){const e=await ah();return{entries:e.length,bytes:e.reduce((t,n)=>t+n.bytes,0)}}const ii="gallery.reader",sh="settings",Wo={lensMangaMode:!0,lensBubbleShape:!0,lensReflowHorizontal:"auto",lensMangaBoxGrowth:1.45,lensMangaMinPx:14,lensVerticalText:"auto",lensFitToBox:!0,lensKeepMinSize:!1,lensLineSpacing:1.25,lensTextAlign:"auto",lensDrawBackground:!0,lensEraseMode:"patch",lensHullPadding:.45,lensPatchPadding:1,lensFillColor:"",lensFontFamily:"",lensFontWeight:400,lensTextColor:"",lensOutlineColor:"",lensOutlineScale:1,lensMinReadablePx:12,lensSupersample:2},it={interceptThumbs:!0,wheelPaging:!0,wheelAction:"zoom",rtl:!1,prefetchNext:!0,cacheImages:!0,showThumbnails:!0,animations:!0,viewMode:"single",firstPageSingle:!0,autoWideSingle:!0,lensEnabled:!0,lensTargetLang:"ru",lensSourceLang:"",lensOcrLang:"",lensTileLongImages:"auto",lensJpegQuality:.4,lensMaxSide:1600,lensPersistCache:!0,...Wo},Hw=new Set(["single","double","scroll-v","scroll-h"]),Fw=new Set(["zoom","page"]),Uw=new Set(["patch","hull"]),jw=new Set(["off","auto","on"]),Ww=new Set(["auto","keep","horizontal"]),Kw=new Set(["auto","left","center","right"]),Vw=new Set(["auto","off"]),Gw=new Set([300,400,500,600,700,800]),Yw=new Set([1,2,3]),Xw=/^#[0-9a-f]{6}$/i;function dn(e,t,n,r){const o=typeof e=="number"?e:typeof e=="string"?Number.parseFloat(e):Number.NaN;return Number.isFinite(o)?Math.max(n,Math.min(r,o)):t}function Pl(e){if(typeof e!="string")return"";const t=e.trim();return Xw.test(t)?t.toLowerCase():""}function lh(e){if(!e||typeof e!="object")return{...it};const t=e,n=y=>typeof t[y]=="boolean"?t[y]:it[y],r=t.viewMode==="scroll"?"scroll-v":typeof t.viewMode=="string"&&Hw.has(t.viewMode)?t.viewMode:it.viewMode,o=typeof t.wheelAction=="string"&&Fw.has(t.wheelAction)?t.wheelAction:it.wheelAction,a=t.lensEraseMode==="blur"||t.lensEraseMode==="solid"?"hull":typeof t.lensEraseMode=="string"&&Uw.has(t.lensEraseMode)?t.lensEraseMode:it.lensEraseMode,i=t.lensReflowHorizontal===!0?"on":t.lensReflowHorizontal===!1?"off":typeof t.lensReflowHorizontal=="string"&&jw.has(t.lensReflowHorizontal)?t.lensReflowHorizontal:it.lensReflowHorizontal,s=typeof t.lensVerticalText=="string"&&Ww.has(t.lensVerticalText)?t.lensVerticalText:it.lensVerticalText,l=typeof t.lensTextAlign=="string"&&Kw.has(t.lensTextAlign)?t.lensTextAlign:it.lensTextAlign,c=typeof t.lensTileLongImages=="string"&&Vw.has(t.lensTileLongImages)?t.lensTileLongImages:it.lensTileLongImages,u=typeof t.lensTargetLang=="string"&&t.lensTargetLang.trim()?t.lensTargetLang.trim():it.lensTargetLang,d=typeof t.lensSourceLang=="string"?t.lensSourceLang.trim():"",p=typeof t.lensOcrLang=="string"?t.lensOcrLang.trim():"",m=typeof t.lensFontFamily=="string"?t.lensFontFamily.trim():"",_=Math.round(dn(t.lensFontWeight,it.lensFontWeight,300,800)),x=Gw.has(_)?_:it.lensFontWeight,f=Math.round(dn(t.lensSupersample,it.lensSupersample,1,3)),v=Yw.has(f)?f:it.lensSupersample;return{interceptThumbs:n("interceptThumbs"),wheelPaging:n("wheelPaging"),wheelAction:o,rtl:n("rtl"),prefetchNext:n("prefetchNext"),cacheImages:n("cacheImages"),showThumbnails:n("showThumbnails"),animations:n("animations"),viewMode:r,firstPageSingle:n("firstPageSingle"),autoWideSingle:n("autoWideSingle"),lensEnabled:n("lensEnabled"),lensTargetLang:u,lensSourceLang:d,lensOcrLang:p,lensTileLongImages:c,lensMangaMode:n("lensMangaMode"),lensBubbleShape:n("lensBubbleShape"),lensReflowHorizontal:i,lensMangaBoxGrowth:Math.round(dn(t.lensMangaBoxGrowth,it.lensMangaBoxGrowth,1,3)*100)/100,lensMangaMinPx:Math.round(dn(t.lensMangaMinPx,it.lensMangaMinPx,0,64)),lensVerticalText:s,lensFitToBox:n("lensFitToBox"),lensKeepMinSize:n("lensKeepMinSize"),lensLineSpacing:Math.round(dn(t.lensLineSpacing,it.lensLineSpacing,.8,2)*100)/100,lensTextAlign:l,lensDrawBackground:n("lensDrawBackground"),lensEraseMode:a,lensHullPadding:Math.round(dn(t.lensHullPadding,it.lensHullPadding,0,2)*100)/100,lensPatchPadding:Math.round(dn(t.lensPatchPadding,it.lensPatchPadding,0,3)*100)/100,lensFillColor:Pl(t.lensFillColor),lensFontFamily:m,lensFontWeight:x,lensTextColor:Pl(t.lensTextColor),lensOutlineColor:Pl(t.lensOutlineColor),lensOutlineScale:Math.round(dn(t.lensOutlineScale,it.lensOutlineScale,0,8)*10)/10,lensMinReadablePx:Math.round(dn(t.lensMinReadablePx,it.lensMinReadablePx,0,64)),lensSupersample:v,lensJpegQuality:Math.round(dn(t.lensJpegQuality,it.lensJpegQuality,.1,1)*100)/100,lensMaxSide:Math.round(dn(t.lensMaxSide,it.lensMaxSide,400,8e3)),lensPersistCache:n("lensPersistCache")}}function un(){const e=Ht(ii,sh,it);return lh(e)}function Ye(e){const t=lh({...un(),...e});return Bt(ii,sh,t),t}const Jw="AIzaSyDr2UxVnv_U85AbhhY8XSHSIavUW0DC-sY",ch=1024*1024;function dh(){const e=un();return{targetLang:e.lensTargetLang||"ru",sourceLang:e.lensSourceLang||"",ocrLang:e.lensOcrLang||"",region:"US",timeZone:"America/New_York",apiKey:Jw,timeoutMs:6e4,maxArea:15e5,maxSide:e.lensMaxSide,tileLongImages:e.lensTileLongImages,jpegQuality:e.lensJpegQuality,fontFamily:e.lensFontFamily,fontWeight:e.lensFontWeight,textColor:e.lensTextColor,outlineColor:e.lensOutlineColor,fillColor:e.lensFillColor,drawBackground:e.lensDrawBackground,patchPadding:e.lensPatchPadding,verticalText:e.lensVerticalText,minReadablePx:e.lensMinReadablePx,supersample:e.lensSupersample,maxCanvasSide:8e3,mangaMinPx:e.lensMangaMinPx,mangaMode:e.lensMangaMode,mangaBoxGrowth:e.lensMangaBoxGrowth,outlineScale:e.lensOutlineScale,eraseMode:e.lensEraseMode,hullPadding:e.lensHullPadding,reflowHorizontal:e.lensReflowHorizontal,bubbleShape:e.lensBubbleShape,fitToBox:e.lensFitToBox,keepMinSize:e.lensKeepMinSize,lineSpacing:e.lensLineSpacing,textAlign:e.lensTextAlign,cacheBytes:32*ch,storeBytes:32*ch,persistCache:e.lensPersistCache}}const si=new Set;function Zw(e){return si.add(e),()=>si.delete(e)}function Qw(){for(const e of si)e(!0)}function uh(){for(const e of si)e(!1)}function e1(e){return new Promise((t,n)=>{const r=new Image;r.onload=()=>t(r),r.onerror=()=>n(new Error("Failed to load image for translation")),r.src=e})}const t1=2,zn=new Map,Sl=new Map,n1=24,vn=new Map;function ph(e){const t=zn.get(e);if(t)return zn.delete(e),zn.set(e,t),t;const n=e1(e).then(r=>Sy({element:r,url:e}));for(n.catch(()=>zn.delete(e)),zn.set(e,n);zn.size>t1;){const r=zn.keys().next();if(r.done)break;zn.get(r.value)?.then(o=>setTimeout(()=>o.release(),3e4),()=>{}),zn.delete(r.value)}return n}class Ko extends Error{}function hh(e){return e&&Vr(e)?null:e}async function r1(e,t,n){const r=dl(e,t),o={width:n.width,height:n.height};let a=hh(O0(r,t,o));const i=a?"":_y(n.source,n.width,n.height),s=i?i+Ly(n.width,n.height,t):"";if(!a&&s&&t.persistCache&&(a=hh(await Iw(s,t)),a&&fp(r,a,t,o)),!a){if(a=await By(n.source,t),Vr(a))throw new Ko("No translation returned");fp(r,a,t,o),t.persistCache&&s&&Ow(s,a,t)}if(!a.blocks.length)throw new Ko("No text detected");return a}function mh(e,t,n){const r=dl(e,t),o=Sl.get(r);if(o)return o;const a=r1(e,t,n).finally(()=>Sl.delete(r));return Sl.set(r,a),a}function fh(e,t){const n=window.innerWidth||1280,r=window.innerHeight||800,o=e*Math.min(1,n/e,r/t);return Math.max(100,Math.round(o/50)*50)}function o1(e){for(const t of vn.values())if(t===e)return;URL.revokeObjectURL(e)}function gh(e){const t=vn.get(e);return t&&(vn.delete(e),vn.set(e,t)),t}function xh(e,t){const n=gh(e);if(n)return n;const r=URL.createObjectURL(t);for(vn.set(e,r);vn.size>n1;){const o=vn.entries().next();if(o.done)break;const[a,i]=o.value;vn.delete(a),o1(i)}return r}async function bh(e,t=!1){const n=dh();t&&(n.supersample=1);const r=await ph(e),o=await mh(e,n,r);return th(r.source,r.width,r.height,o.blocks,n,fh(r.width,r.height))}async function _h(e,t=!1){const n=dh(),r=await ph(e),o={width:r.width,height:r.height},a=fh(r.width,r.height),i=H0(dl(e,n),n,a);if(!t){const c=gh(i);if(c)return c;const u=F0(i,n,o);if(u)return xh(i,u)}const s=await mh(e,n,r),l=await Aw(r.source,r.width,r.height,s.blocks,n,a);return U0(i,l,n,o),xh(i,l)}function a1(){return ih()}async function i1(){const e=await ih();j0(),await qw();for(const t of vn.values())URL.revokeObjectURL(t);return vn.clear(),e}function vh(e){return e.replace(/&amp;/g,"&").replace(/&quot;/g,'"').replace(/&#39;|&apos;/g,"'").replace(/&lt;/g,"<").replace(/&gt;/g,">")}function yh(e){const t=e.match(/<img\b[^>]*\bid=["']img["'][^>]*>/i);if(!t)return null;const n=t[0].match(/\bsrc=["']([^"']+)["']/i);return n?.[1]?vh(n[1]):null}function wh(e){const t=e.match(/return\s+nl\(\s*['"]([^'"]+)['"]\s*\)/i);return t?.[1]?t[1].trim():null}function Cl(e){const t=e.match(/<a\b[^>]*\bhref=["']([^"']*\/fullimg[^"']*)["']/i);return t?.[1]?vh(t[1]):null}function El(e,t){try{return new URL(e,t).toString()}catch{return e}}function Jr(e){const t=e.match(/\/s\/([a-f0-9]+)\/(\d+)-(\d+)/i);if(!t||!t[1]||!t[2]||!t[3])return null;const n=Number.parseInt(t[2],10),r=Number.parseInt(t[3],10);return!Number.isFinite(n)||n<=0||!Number.isFinite(r)||r<=0?null:{imgkey:t[1].toLowerCase(),gid:n,page:r}}function kh(e,t){const n=Array.from(e.querySelectorAll('#gdt a[href*="/s/"]')),r=new Map,o=t.match(/\/g\/(\d+)\//)?.[1];for(const a of n){const i=a.getAttribute("href")||"";if(!i)continue;const s=El(i,t),l=Jr(s);if(!l||o&&l.gid!==Number(o)||r.has(l.page))continue;let c;const u=a.querySelector("img");if(u){const d=u.getAttribute("src")||"";d&&!d.startsWith("data:")&&(c=El(d,t))}r.set(l.page,{page:l.page,imgkey:l.imgkey,gid:l.gid,pageUrl:s,thumbSrc:c})}return Array.from(r.values()).sort((a,i)=>a.page-i.page)}function Ph(e){const t=Array.from(e.querySelectorAll("#gdd td.gdt2"));for(const r of t){const a=(r.textContent||"").trim().match(/^(\d+)\s+pages?$/i);if(a?.[1]){const i=Number.parseInt(a[1],10);if(Number.isFinite(i)&&i>0)return i}}const n=e.querySelector(".gpc")?.textContent??"";return Number(n.match(/\bof\s+([\d,]+)\s+images?\b/i)?.[1]?.replaceAll(",",""))||0}function Al(e,t){const n=e.querySelector(".ptt td.ptds + td > a");if(!n)return null;const r=(n.getAttribute("href")||"").trim();if(!r||r==="#"||/^javascript:/i.test(r))return null;const o=El(r,t);try{const a=new URL(t),i=new URL(o);if(i.origin!==a.origin||i.pathname!==a.pathname||!(Number(i.searchParams.get("p"))>Number(a.searchParams.get("p"))))return null}catch{return null}return o}function Vo(e){return{showkey:e.match(/var\s+showkey\s*=\s*["']([^"']+)["']/i)?.[1]?.trim()||null,src:yh(e),nl:wh(e),fullImgUrl:Cl(e)}}function s1(e){const t=e.i3||"",n=e.i6||"",r=e.i7||"";return{src:yh(t),nl:wh(n),fullImgUrl:Cl(r)||Cl(n),error:e.error}}const l1="ehx-reader-cache",c1=1,Ot="pages",Sh=80,Ch=80*1024*1024,Ll=10080*60*1e3,Eh=900*1e3,li=new Map,yn=new Map,gr=new Map;let ci=null;function Tl(e,t,n){return`${e}:${t}:${n}`}function di(e){const t=li.get(e),n=Date.now();if(t&&n-t.updatedAt<=Eh){for(const[o,a]of t.pages)n-a.cachedAt>Eh&&t.pages.delete(o);return t}const r={showkey:null,pages:new Map,updatedAt:n};return li.set(e,r),r}function Ah(e,t){if(!t)return;const n=di(e);n.showkey=t,n.updatedAt=Date.now()}function d1(e,t,n){if(!n.resolvedSrc||n.resolvedSrc.startsWith("blob:"))return;const r=di(e);r.pages.set(t,{resolvedSrc:n.resolvedSrc,nl:n.nl,fullImgUrl:n.fullImgUrl,cachedAt:Date.now()}),r.updatedAt=Date.now()}function Lh(e,t){const n=li.get(e);n&&(n.pages.delete(t),n.updatedAt=Date.now())}function u1(){li.clear()}function p1(){return typeof indexedDB<"u"&&indexedDB!==null}function Go(){return p1()?ci||(ci=new Promise(e=>{try{const t=indexedDB.open(l1,c1);t.onupgradeneeded=()=>{const n=t.result;n.objectStoreNames.contains(Ot)||n.createObjectStore(Ot,{keyPath:"key"})},t.onsuccess=()=>e(t.result),t.onerror=()=>e(null),t.onblocked=()=>e(null)}catch{e(null)}}),ci):Promise.resolve(null)}function Zr(e){const t=yn.get(e);if(t&&typeof URL<"u"&&typeof URL.revokeObjectURL=="function")try{URL.revokeObjectURL(t.url)}catch{}yn.delete(e)}function Qr(e){const t=yn.get(e);return t?Date.now()-t.cachedAt>Ll?(Zr(e),null):(yn.delete(e),yn.set(e,t),t.url):null}function Th(e,t,n){const r=Qr(e);if(r)return r;if(typeof URL>"u"||typeof URL.createObjectURL!="function")return null;try{const o=URL.createObjectURL(t);let a=t.size;for(const i of yn.values())a+=i.size;for(const[i,s]of yn){if(yn.size<Sh&&a<=Ch)break;a-=s.size,Zr(i)}return yn.set(e,{url:o,size:t.size,cachedAt:n}),o}catch{return null}}async function h1(e){const t=Qr(e);if(t)return t;const n=await Go();return n?new Promise(r=>{try{const a=n.transaction(Ot,"readwrite").objectStore(Ot),i=a.get(e);i.onsuccess=()=>{const s=i.result;if(!s||!Mh(s.blob)){r(null);return}if(Date.now()-s.cachedAt>Ll){a.delete(e),r(null);return}s.lastUsed=Date.now(),a.put(s),r(Th(e,s.blob,s.cachedAt))},i.onerror=()=>r(null)}catch{r(null)}}):null}function Mh(e){return e instanceof Blob&&e.size>0&&/^(?:image\/(?:jpeg|jpg|gif|png|webp|avif|bmp)|application\/octet-stream)(?:;|$)/i.test(e.type)}async function m1(e){const t=new URL(e);if(!/^https?:$/.test(t.protocol)||t.username||t.password||!/(^|\.)(?:hath\.network|ehgt\.org|e-hentai\.org|exhentai\.org)$/i.test(t.hostname))throw new Error("Unsupported gallery image URL");if(/\/509\.gif$/i.test(t.pathname))throw new sn(Nu());const{status:n,blob:r}=await pt({url:e,responseType:"blob",timeout:25e3,priority:8,withCredentials:/(^|\.)(?:e-hentai\.org|exhentai\.org)$/i.test(t.hostname)});if(n!==200||!Mh(r))throw new Error("Invalid gallery image (HTTP "+n+")");return r}async function f1(e){return new Promise(t=>{try{const r=e.transaction(Ot,"readwrite").objectStore(Ot),o=r.getAll();o.onsuccess=()=>{const a=o.result??[],i=Date.now();let s=0;const l=[];for(const c of a)!c.blob||i-c.cachedAt>Ll?(r.delete(c.key),Zr(c.key)):(s+=c.size||c.blob.size||0,l.push(c));for(l.sort((c,u)=>(c.lastUsed||0)-(u.lastUsed||0));l.length>Sh||s>Ch;){const c=l.shift();if(!c)break;s-=c.size||c.blob.size||0,r.delete(c.key),Zr(c.key)}t()},o.onerror=()=>t()}catch{t()}})}function $h(e,t,n){const r=Qr(e);if(r)return Promise.resolve(r);const o=gr.get(e);if(o)return o;const a=m1(t).then(async i=>{const s=n&&i.size<=15728640?await Go():null;if(gr.get(e)!==a)throw new Error("Page cache invalidated");const l=Date.now(),c=Th(e,i,l);if(!c)throw new Error("Could not create image URL");if(!s)return c;const u={key:e,blob:i,size:i.size,cachedAt:l,lastUsed:l};return await new Promise(d=>{try{const p=s.transaction(Ot,"readwrite");p.objectStore(Ot).put(u),p.oncomplete=()=>d(),p.onerror=()=>d(),p.onabort=()=>d()}catch{d()}}),await f1(s),c}).finally(()=>{gr.get(e)===a&&gr.delete(e)});return gr.set(e,a),a}async function g1(e){gr.delete(e),Zr(e);const t=await Go();t&&await new Promise(n=>{try{const r=t.transaction(Ot,"readwrite");r.objectStore(Ot).delete(e),r.oncomplete=()=>n(),r.onerror=()=>n()}catch{n()}})}async function x1(){const e=await Go();return e?new Promise(t=>{try{const r=e.transaction(Ot,"readonly").objectStore(Ot).getAll();r.onsuccess=()=>{const o=r.result??[];let a=0;for(const i of o)a+=i.size||i.blob?.size||0;t({count:o.length,bytes:a})},r.onerror=()=>t({count:0,bytes:0})}catch{t({count:0,bytes:0})}}):{count:0,bytes:0}}async function b1(){gr.clear();for(const t of Array.from(yn.keys()))Zr(t);u1();const e=await Go();e&&await new Promise(t=>{try{const n=e.transaction(Ot,"readwrite");n.objectStore(Ot).clear(),n.oncomplete=()=>t(),n.onerror=()=>t()}catch{t()}})}function _1(e,t){try{const n=new URL(e);return n.searchParams.set("nl",t),n.toString()}catch{const n=e.includes("?")?"&":"?";return`${e}${n}nl=${encodeURIComponent(t)}`}}function Ml(e){const t=di(e.gid),n=e.cacheImages!==!1,r=e.pages.map(f=>({...f}));let o=Math.max(e.totalPages||0,r.at(-1)?.page??0,r.length),a=e.initialShowkey||t.showkey||null;e.initialShowkey&&Ah(e.gid,e.initialShowkey);let i=e.nextThumbPageUrl,s=null;const l=new Map;let c=!1;function u(f){f.resolvedSrc&&d1(f.gid,f.page,{resolvedSrc:f.resolvedSrc,nl:f.nl,fullImgUrl:f.fullImgUrl})}async function d(f,v){const y=v&&f.nl?_1(f.pageUrl,f.nl):f.pageUrl,b=await pt({method:"GET",url:y,priority:10,kind:"page"}),g=Vo(b.text);return g.showkey&&(a=g.showkey,Ah(e.gid,g.showkey)),g.src&&(f.resolvedSrc=g.src),g.nl&&(f.nl=g.nl),g.fullImgUrl&&(f.fullImgUrl=g.fullImgUrl),u(f),f}async function p(f,v){const y=r[f];if(!y)throw new Error(`Page index ${f} out of range`);const b=Tl(y.gid,y.page,y.imgkey);if(v)y.resolvedSrc=void 0,Lh(y.gid,y.page),await g1(b);else{if(y.resolvedSrc?.startsWith("blob:")&&Qr(b)!==y.resolvedSrc&&(y.resolvedSrc=void 0),y.resolvedSrc)return y;const S=di(y.gid).pages.get(y.page);S&&(y.nl??=S.nl,y.fullImgUrl??=S.fullImgUrl);const A=n?await h1(b):Qr(b);if(A)return y.resolvedSrc=A,y;if(S)return{...y,resolvedSrc:S.resolvedSrc}}if(v||!a)return d(y,v);const g=await C0({gid:y.gid,page:y.page,imgkey:y.imgkey,showkey:a}),k=s1(g);if(k.error&&/showkey/i.test(k.error))return a=null,d(y,!1);if(k.error)throw new Error(k.error);return k.src&&(y.resolvedSrc=k.src),k.nl&&(y.nl=k.nl),k.fullImgUrl&&(y.fullImgUrl=k.fullImgUrl),y.resolvedSrc?(u(y),y):d(y,!1)}function m(f,v){const y=!!v?.forceNl,b=l.get(f);if(b)return b;const g=p(f,y).then(async k=>{const S=r[f],A=k.resolvedSrc;if(!A)throw new Error("Missing gallery image");if(A.startsWith("blob:")||!y&&e.pages[f]?.resolvedSrc===A)return S;S.resolvedSrc=void 0;const L=Tl(S.gid,S.page,S.imgkey);try{S.resolvedSrc=await $h(L,A,n)}catch(E){throw Lh(S.gid,S.page),E}return S}).finally(()=>{l.get(f)===g&&l.delete(f)});return l.set(f,g),g}function _(f,v,y){if(!v||Ha()==="safe"||bt())return;const b=f+1,g=r[b];g&&(g.resolvedSrc||c||(c=!0,m(b).then(k=>y?.(b,k)).catch(()=>{}).finally(()=>{c=!1})))}async function x(f){if(r.length-1-f>3||!i||bt())return!1;if(s)return s;const v=i;return s=(async()=>{try{const y=await pt({method:"GET",url:v,priority:6,kind:"page"}),b=_n(y.text),g=y.finalUrl||v;if(y.status!==200||new URL(g).pathname!==new URL(v).pathname||new URL(g).origin!==new URL(v).origin)return!1;const k=kh(b,g),S=new Set(r.map(L=>L.page));let A=0;for(const L of k)L.gid!==e.gid||S.has(L.page)||(S.add(L.page),r.push(L),A+=1);return r.sort((L,E)=>L.page-E.page),o=Math.max(o,r.at(-1)?.page??0),i=Al(b,g),A>0}catch{return!1}finally{s=null}})(),s}return{gid:e.gid,token:e.token,pages:r,getTotalPages:()=>Math.max(o,r.length),resolvePage:m,prefetchNext:_,loadMoreThumbPagesIfNeeded:x}}const v1="exdeck_tracker_v1",y1=1,wn="entries";let ui=null;function pi(){return typeof indexedDB>"u"?Promise.resolve(null):ui||(ui=new Promise(e=>{try{const t=indexedDB.open(v1,y1);t.onupgradeneeded=()=>{const n=t.result;n.objectStoreNames.contains(wn)||n.createObjectStore(wn,{keyPath:"id"})},t.onsuccess=()=>e(t.result),t.onerror=()=>e(null)}catch{e(null)}}),ui)}function $l(e,t,n){pi().then(r=>{if(r)try{const o=r.transaction(wn,"readwrite"),a={id:`${e}:${t}`,store:e,key:t,record:{...n}};o.objectStore(wn).put(a)}catch{}})}function Nh(e,t){pi().then(n=>{if(n)try{n.transaction(wn,"readwrite").objectStore(wn).delete(`${e}:${t}`)}catch{}})}function w1(e){pi().then(t=>{if(t)try{const o=t.transaction(wn,"readwrite").objectStore(wn).openCursor();o.onsuccess=()=>{const a=o.result;if(!a)return;a.value?.store===e&&a.delete(),a.continue()}}catch{}})}async function k1(){const e=await pi();return e?new Promise(t=>{const n={};try{const o=e.transaction(wn,"readonly").objectStore(wn).getAll();o.onsuccess=()=>{const a=o.result??[];for(const i of a){if(!i?.store||!i?.key||!i?.record)continue;const s=n[i.store]??={};s[i.key]=i.record}t(n)},o.onerror=()=>t({})}catch{t({})}}):{}}const eo="gallery.tracker",Nl=["visited","hidden","downloaded"],P1=/^(\d+)\.([a-f0-9]+)$/i,zl=/\/(?:g|mpv)\/(\d+)\/([a-f0-9]+)/gi,zh=/\b(\d+)\.([a-f0-9]{2,16})(?::(\d+))?\b/gi,hi={};let Ih=!1;function S1(){Ih||(Ih=!0,ng((e,t)=>{const n=`mod.${eo}.`;if(!e.startsWith(n))return;const r=e.slice(n.length);Nl.includes(r)&&(hi[r]=Rl(t))}))}function Il(e){const t=e.trim(),n=P1.exec(t);if(!n||!n[1]||!n[2])return null;const r=Number.parseInt(n[1],10);if(!Number.isFinite(r)||r<=0)return null;const o=n[2].toLowerCase();return{gid:r,token:o,key:`${r}.${o}`}}function In(e){return Il(e)?.key??null}function C1(e){if(typeof e=="number")return!Number.isFinite(e)||e<0?null:{ts:Math.floor(e)};if(!e||typeof e!="object"||Array.isArray(e))return null;const t=e,r={ts:typeof t.ts=="number"&&Number.isFinite(t.ts)&&t.ts>=0?Math.floor(t.ts):0};return typeof t.lastPage=="number"&&Number.isFinite(t.lastPage)&&t.lastPage>0&&(r.lastPage=Math.floor(t.lastPage)),typeof t.totalPages=="number"&&Number.isFinite(t.totalPages)&&t.totalPages>0&&(r.totalPages=Math.floor(t.totalPages)),r}function Rl(e){const t={};if(!e||typeof e!="object"||Array.isArray(e))return t;for(const[n,r]of Object.entries(e)){const o=In(n);if(!o)continue;const a=C1(r);a&&(t[o]=a)}return t}function Mt(e){S1();const t=hi[e];if(t)return t;const n=Ht(eo,e,{}),r=Rl(n);return hi[e]=r,r}function Rn(e,t){hi[e]=t,Bt(eo,e,t)}function xr(e,t){const n=In(e);if(!n)return null;const r=Mt("visited"),o=r[n],a={ts:Date.now()},i=t?.lastPage??o?.lastPage,s=t?.totalPages??o?.totalPages;return typeof i=="number"&&Number.isFinite(i)&&i>0&&(a.lastPage=Math.floor(i)),typeof s=="number"&&Number.isFinite(s)&&s>0&&(a.totalPages=Math.floor(s)),r[n]=a,Rn("visited",r),$l("visited",n,a),{...a}}function Dl(e){const t=In(e);return t?t in Mt("visited"):!1}function mi(e){const t=In(e);if(!t)return null;const n=Mt("visited")[t];return n?{...n}:null}function Ol(e){const t=In(e);if(!t)return!1;const n=Mt("hidden");if(t in n)return delete n[t],Rn("hidden",n),Nh("hidden",t),!1;const r={ts:Date.now()};return n[t]=r,Rn("hidden",n),$l("hidden",t,r),!0}function Yo(e){const t=In(e);return t?t in Mt("hidden"):!1}function to(e){const t=In(e);if(!t)return null;const n=Mt("downloaded"),r={ts:Date.now()};return n[t]=r,Rn("downloaded",n),$l("downloaded",t,r),{...r}}function Rh(e){const t=In(e);return t?t in Mt("downloaded"):!1}function Dh(e,t){const n=In(t);if(!n)return!1;const r=Mt(e);return n in r?(delete r[n],Rn(e,r),Nh(e,n),!0):!1}function Dn(e){return Object.keys(Mt(e)).length}function Bl(e){const t=Mt(e);return Object.entries(t).map(([n,r])=>({key:n,record:{...r}})).sort((n,r)=>r.record.ts-n.record.ts||n.key.localeCompare(r.key))}function Oh(e){Rn(e,{}),w1(e)}async function E1(){const e=await k1();let t=!1;for(const n of Nl){const r=e[n];if(!r)continue;const o=Mt(n);let a=!1;for(const[i,s]of Object.entries(r)){const l=o[i];l?(s.ts>l.ts&&(l.ts=s.ts,a=!0),s.lastPage!==void 0&&(l.lastPage===void 0||s.lastPage>l.lastPage)&&(l.lastPage=s.lastPage,a=!0),s.totalPages!==void 0&&l.totalPages===void 0&&(l.totalPages=s.totalPages,a=!0)):(o[i]=s,a=!0)}a&&(Rn(n,o),t=!0)}return t}function ql(e,t){if(!Number.isFinite(e)||e<=0)return"";const n=Math.max(0,Date.now()-e),r=Math.floor(n/1e3);if(r<60)return t==="ru"?"только что":"just now";const o=Math.floor(r/60);if(o<60)return t==="ru"?`${o}м назад`:`${o}m ago`;const a=Math.floor(o/60);if(a<24)return t==="ru"?`${a}ч назад`:`${a}h ago`;const i=Math.floor(a/24);if(i<30)return t==="ru"?`${i}д назад`:`${i}d ago`;if(i<365){const l=Math.min(11,Math.floor(i/30));return t==="ru"?`${l}мес назад`:`${l}mo ago`}const s=Math.floor(i/365);return t==="ru"?`${s}г назад`:`${s}y ago`}function Bh(e){return Bl(e).map(({key:t,record:n})=>`${t}:${n.ts};`).join("")}function qh(e,t){if(typeof t!="string"||!t.trim())return 0;const n=Mt(e),r=Date.now();let o=0,a=!1;const i=(u,d,p)=>{const m=Number.parseInt(u,10);if(!Number.isFinite(m)||m<=0)return;const _=`${m}.${d.toLowerCase()}`,x=typeof p=="number"&&Number.isFinite(p)&&p>0?Math.floor(p):r,f=n[_];f?x>f.ts&&p!==void 0&&(f.ts=x,a=!0):(n[_]={ts:x},o+=1,a=!0)};zl.lastIndex=0;let s;for(;(s=zl.exec(t))!==null;)s[1]&&s[2]&&i(s[1],s[2]);const l=t.replace(zl," ");zh.lastIndex=0;let c;for(;(c=zh.exec(l))!==null;){const u=c[1],d=c[2],p=c[3];if(!u||!d)continue;const m=p?Number.parseInt(p,10):void 0;m===void 0&&/^\d+$/.test(d)&&d.length<4||i(u,d,m)}return a&&Rn(e,n),o}function Hh(){return JSON.stringify({version:1,visited:Mt("visited"),hidden:Mt("hidden"),downloaded:Mt("downloaded")},null,2)}function Hl(e){const t={visited:0,hidden:0,downloaded:0};if(typeof e!="string"||!e.trim())return t;let n;try{n=JSON.parse(e)}catch{return t}if(!n||typeof n!="object"||Array.isArray(n))return t;const r=n;for(const o of Nl){const a=Rl(r[o]),i=Object.entries(a);if(i.length===0)continue;const s=Mt(o);let l=!1;for(const[c,u]of i){const d=s[c];if(!d)s[c]=u,t[o]+=1,l=!0;else{let p=!1;u.ts>d.ts&&(d.ts=u.ts,p=!0),u.lastPage!==void 0&&(d.lastPage===void 0||u.lastPage>d.lastPage)&&(d.lastPage=u.lastPage,p=!0),u.totalPages!==void 0&&d.totalPages===void 0&&(d.totalPages=u.totalPages,p=!0),p&&(l=!0)}}l&&Rn(o,s)}return t}const A1=Object.freeze(Object.defineProperty({__proto__:null,TRACKER_MODULE_ID:eo,clearStore:Oh,countStore:Dn,deleteRecord:Dh,exportAllJson:Hh,exportStoreText:Bh,formatRelativeTime:ql,getVisit:mi,hydrateTrackerFromIdb:E1,importAllJson:Hl,importStoreText:qh,isDownloaded:Rh,isHidden:Yo,isVisited:Dl,listStoreEntries:Bl,markDownloaded:to,markVisited:xr,parseKey:Il,toggleHidden:Ol},Symbol.toStringTag,{value:"Module"})),Fh=e=>e.lensMangaMode,fi=e=>e.lensDrawBackground,L1=[{title:"reader.panel.group.manga",controls:[{key:"lensMangaMode",label:"reader.lensMangaMode",type:"checkbox"},{key:"lensBubbleShape",label:"reader.lensBubbleShape",type:"checkbox"},{key:"lensMangaBoxGrowth",label:"reader.lensMangaBoxGrowth",type:"range",min:1,max:2.5,step:.05,unit:"x",activeWhen:Fh},{key:"lensMangaMinPx",label:"reader.lensMangaMinPx",type:"range",min:0,max:32,step:1,unit:"px",activeWhen:Fh},{key:"lensVerticalText",label:"reader.lensVerticalText",type:"select",options:[["auto","reader.opt.auto"],["keep","reader.opt.keep"],["horizontal","reader.opt.horizontal"]],activeWhen:e=>!e.lensMangaMode}]},{title:"reader.panel.group.paragraphs",controls:[{key:"lensReflowHorizontal",label:"reader.lensReflowHorizontal",type:"select",options:[["auto","reader.opt.auto"],["on","reader.opt.on"],["off","reader.opt.off"]]},{key:"lensTextAlign",label:"reader.lensTextAlign",type:"select",options:[["auto","reader.opt.auto"],["left","reader.opt.left"],["center","reader.opt.center"],["right","reader.opt.right"]]},{key:"lensLineSpacing",label:"reader.lensLineSpacing",type:"range",min:.8,max:2,step:.05,unit:"x"},{key:"lensFitToBox",label:"reader.lensFitToBox",type:"checkbox"},{key:"lensKeepMinSize",label:"reader.lensKeepMinSize",type:"checkbox"}]},{title:"reader.panel.group.erasing",controls:[{key:"lensDrawBackground",label:"reader.lensDrawBackground",type:"checkbox"},{key:"lensEraseMode",label:"reader.lensEraseMode",type:"select",activeWhen:fi,options:[["patch","reader.lensErasePatch"],["hull","reader.lensEraseHull"]]},{key:"lensHullPadding",label:"reader.lensHullPadding",type:"range",min:0,max:2,step:.05,activeWhen:e=>fi(e)&&(e.lensEraseMode==="hull"||e.lensMangaMode)},{key:"lensPatchPadding",label:"reader.lensPatchPadding",type:"range",min:0,max:3,step:.05,unit:"x",activeWhen:e=>fi(e)&&e.lensEraseMode==="patch"},{key:"lensFillColor",label:"reader.lensFillColor",type:"text",placeholder:"#ffffff",activeWhen:fi}]},{title:"reader.panel.group.text",controls:[{key:"lensFontFamily",label:"reader.lensFontFamily",type:"text",placeholder:"system-ui"},{key:"lensFontWeight",label:"reader.lensFontWeight",type:"select",options:[["300","300"],["400","400"],["500","500"],["600","600"],["700","700"],["800","800"]]},{key:"lensTextColor",label:"reader.lensTextColor",type:"text",placeholder:"#000000"},{key:"lensOutlineColor",label:"reader.lensOutlineColor",type:"text",placeholder:"#ffffff"},{key:"lensOutlineScale",label:"reader.lensOutlineScale",type:"range",min:0,max:8,step:.1,unit:"x"},{key:"lensMinReadablePx",label:"reader.lensMinReadablePx",type:"range",min:0,max:32,step:1,unit:"px"},{key:"lensSupersample",label:"reader.lensSupersample",type:"select",options:[["1","1x"],["2","2x"],["3","3x"]]}]}],T1=200;function M1(e,t){const n=Number(t),r=(e.step??1)<.1?2:(e.step??1)<1?1:0;return`${n.toFixed(r)}${e.unit??""}`}function $1(e){return e.startsWith("reader.")?h(e):e}function N1(e){let t=un(),n=null;const r=[],o=()=>{for(const{control:p,row:m}of r)m.classList.toggle("ehx-lens-row--inactive",!!(p.activeWhen&&!p.activeWhen(t)))},a=()=>{n=null,t=Ye(t),uh()},i=(p,m)=>{t[p]=m,Ye({[p]:m}),o(),Qw(),n!==null&&clearTimeout(n),n=setTimeout(a,T1)},s=p=>{const m=typeof Wo[p.key]=="number",_=v=>m?Number.parseFloat(v):v;if(p.type==="checkbox"){const v=nt({onChange:b=>i(p.key,b)}),y=Vn({label:h(p.label),control:v,orientation:"horizontal",className:"ehx-lens-row ehx-lens-row--check"});return r.push({control:p,row:y,sync:()=>_o(v,!!t[p.key])}),y}if(p.type==="range"){const v=nn("ehx-lens"),y=bs({id:v,min:p.min,max:p.max,step:p.step,showValue:g=>M1(p,g),onInput:g=>i(p.key,_(String(g)))}),b=w("div",{className:"ehx-lens-row ehx-lens-row--range"},[Wd({text:h(p.label),htmlFor:v}),y]);return r.push({control:p,row:b,sync:()=>_s(y,Number(t[p.key]))}),b}const x=p.type==="select"?Bd({options:(p.options??[]).map(([v,y])=>({value:v,label:$1(y)})),onChange:v=>i(p.key,_(v))}):mt({placeholder:p.placeholder??"",onInput:v=>i(p.key,v)}),f=Vn({label:h(p.label),control:x,className:"ehx-lens-row"});return r.push({control:p,row:f,sync:()=>{x.value=String(t[p.key]??"")}}),f},l=()=>{for(const p of r)p.sync();o()},c=Lt(ie({label:"↺",variant:"ghost",size:"icon",ariaLabel:h("reader.panel.reset"),className:"ehx-lens-panel-btn",onClick:()=>{t=Ye({...Wo}),l(),uh()}}),{text:h("reader.panel.reset"),side:"bottom"}),u=Lt(ie({label:"×",variant:"ghost",size:"icon",ariaLabel:h("common.close"),className:"ehx-lens-panel-btn",onClick:e}),{text:h("common.close"),side:"bottom"}),d=w("div",{className:"ehx-lens-panel"},[w("div",{className:"ehx-lens-panel-header"},[w("strong",{textContent:h("reader.panel.title")}),w("div",{className:"ehx-lens-panel-actions"},[c,u])]),...L1.map((p,m)=>w("section",{className:"ehx-lens-group"},[m>0?kx():null,w("h4",{textContent:h(p.title)}),...p.controls.map(s)]))]);return d.setAttribute("role","region"),d.setAttribute("aria-label",h("reader.panel.title")),l(),d}function Uh(e,t){return e>0&&t>0&&e>t*1.05}function z1(e,t,n){if(e<0||e>=t||n.currentIsWide||n.nextIsWide)return null;const r=n.offset&1;if(n.firstPageSingle&&e===0&&r===0)return null;const o=e-(n.firstPageSingle?1:0)+r;if(o<0||o%2!==0)return null;const a=e+1;return a<t?a:null}function I1(e,t,n,r){if(n<=0)return 0;const o=n-1;if(t>0){const i=r.hasPartner?2:1;return Math.min(o,e+i)}const a=r.offset&1;if(r.firstPageSingle&&a===0){if(e===1)return 0;if(e===2||e===3)return 1}return Math.max(0,e-2)}function jh(e){return"naturalWidth"in e?{w:e.naturalWidth||e.width,h:e.naturalHeight||e.height}:{w:e.width,h:e.height}}function R1(e,t,n,r=0){const o=jh(e),a=jh(t),i=Math.max(1,o.h,a.h),s=Math.max(1,Math.round(o.w/Math.max(1,o.h)*i)),l=Math.max(1,Math.round(a.w/Math.max(1,a.h)*i)),c=Math.max(0,Math.round(r)),u=document.createElement("canvas");u.width=s+l+c,u.height=i;const d=u.getContext("2d");return d&&(n?(d.drawImage(t,0,0,l,i),d.drawImage(e,l+c,0,s,i)):(d.drawImage(e,0,0,s,i),d.drawImage(t,s+c,0,l,i))),u}function D1(e,t){let n=0,r=-1/0,o=!1;return a=>{const{ctrlKey:i,deltaMode:s,deltaY:l,timeStamp:c}=a;if(i||!l||Math.abs(a.deltaX)>Math.abs(l))return;a.preventDefault(),a.stopImmediatePropagation();const u=s!==0||Math.abs(l)>=100;(c-r>140||n*l<0)&&(n=0,o=!1),r=c,!(o&&!u)&&(n+=l,!(!u&&Math.abs(n)<48)&&(o=!0,l>0?t():e()))}}const O1="ehx-reader-lightbox",gi="data:image/svg+xml,"+encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" width="1" height="1"/>'),B1=`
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
`;function pn(e){const t=ht("svg",{width:16,height:16,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor","stroke-width":2,"stroke-linecap":"round","stroke-linejoin":"round","aria-hidden":"true"});for(const[n,r]of e)t.appendChild(ht(n,r));return t}const hn={double:()=>pn([["path",{d:"M2 5h6a4 4 0 0 1 4 4v11a3 3 0 0 0-3-3H2z"}],["path",{d:"M22 5h-6a4 4 0 0 0-4 4v11a3 3 0 0 1 3-3h7z"}]]),offset:()=>pn([["path",{d:"M5 12h14"}],["path",{d:"M12 5v14"}]]),scrollV:()=>pn([["rect",{x:4,y:3,width:9,height:8,rx:1.5}],["rect",{x:4,y:13,width:9,height:8,rx:1.5}],["path",{d:"M18 4v16"}],["path",{d:"m15 17 3 3 3-3"}]]),scrollH:()=>pn([["rect",{x:3,y:4,width:8,height:9,rx:1.5}],["rect",{x:13,y:4,width:8,height:9,rx:1.5}],["path",{d:"M4 18h16"}],["path",{d:"m17 15 3 3-3 3"}]]),translate:()=>pn([["path",{d:"m5 8 6 6"}],["path",{d:"m4 14 6-6 2-3"}],["path",{d:"M2 5h12"}],["path",{d:"M7 2h1"}],["path",{d:"m22 22-5-10-5 10"}],["path",{d:"M14 18h6"}]]),sliders:()=>pn([["line",{x1:4,y1:21,x2:4,y2:14}],["line",{x1:4,y1:10,x2:4,y2:3}],["line",{x1:12,y1:21,x2:12,y2:12}],["line",{x1:12,y1:8,x2:12,y2:3}],["line",{x1:20,y1:21,x2:20,y2:16}],["line",{x1:20,y1:12,x2:20,y2:3}],["line",{x1:1,y1:14,x2:7,y2:14}],["line",{x1:9,y1:8,x2:15,y2:8}],["line",{x1:17,y1:16,x2:23,y2:16}]]),wheel:()=>pn([["rect",{x:6,y:2,width:12,height:20,rx:6}],["line",{x1:12,y1:6,x2:12,y2:10}]]),rtl:()=>pn([["path",{d:"m17 2 4 4-4 4"}],["path",{d:"M3 11v-1a4 4 0 0 1 4-4h14"}],["path",{d:"m7 22-4-4 4-4"}],["path",{d:"M21 13v1a4 4 0 0 1-4 4H3"}]]),reload:()=>pn([["path",{d:"M21 12a9 9 0 1 1-2.64-6.36"}],["path",{d:"M21 3v6h-6"}]]),external:()=>pn([["path",{d:"M15 3h6v6"}],["path",{d:"M10 14 21 3"}],["path",{d:"M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"}]]),download:()=>pn([["path",{d:"M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"}],["polyline",{points:"7 10 12 15 17 10"}],["line",{x1:12,y1:15,x2:12,y2:3}]])};function q1(e){return new Promise((t,n)=>{const r=new Image;r.onload=()=>t(r),r.onerror=()=>n(new Error("Image load failed")),r.src=e})}function br(e){return{src:e.resolvedSrc||gi,thumb:e.thumbSrc,width:e.width,height:e.height,alt:`Page ${e.page}`,data:e}}let no=null;function Fl(){if(!no)return;const e=no;no=null,e.close()}function Ul(e){Fl(),St(O1,B1);const{resolver:t,galleryKey:n,settings:r}=e;if(t.pages.length===0)return;let o=r.viewMode,a=r.wheelAction,i=r.rtl,s=0,l=!1,c=!1,u=0,d=!1,p=0,m=Math.max(0,Math.min(t.pages.length-1,e.startIndex)),_=null,x=null,f=!1,v=!1;const y=G=>G==="scroll-v"||G==="scroll-h",b=t.pages.map(br),g=Math.max(0,Math.min(b.length-1,e.startIndex)),k=w("div",{className:"ehx-reader-status"});k.hidden=!0;const S=(G,ue=!1)=>{k.textContent=G,k.classList.toggle("ehx-reader-status--error",ue),k.hidden=!1},A=()=>{k.hidden=!0,k.classList.remove("ehx-reader-status--error")},L=w("div",{className:"ehx-lb-scroll-vp"}),E=w("div",{className:"ehx-lb-scroll-canvas"});L.hidden=!0,L.appendChild(E);const C=[],T=new Map,R=new Map,q=new Set,te=new Set,V=new Set,j=new Set;let Q=!1,Y=!1,B=!1,N=null,ae=null,P=null,O=null,$=null,W=null,H=null,re=null,z=null,D=null,Z=null,ne=null,oe=!1,ce=!1,Ne=null,ke=null;const qe=G=>{G&&(ae&&(ae.href=G.pageUrl),P&&(P.href=G.fullImgUrl||G.resolvedSrc||G.pageUrl))},ze=G=>`${t.pages[G]?.page??G+1} / ${t.getTotalPages()}`,Ze=G=>{const ue=N?.element()?.querySelector(".ehx-ui-lightbox__counter");ue&&(ue.textContent=ze(G),ue.hidden=t.getTotalPages()<2)},rt=G=>{!n||G<=0||(x!==null&&clearTimeout(x),x=setTimeout(()=>{x=null,xr(n,{lastPage:G,totalPages:t.getTotalPages()})},1500))},vt=G=>{p=G===0?0:Math.max(40,Math.min(200,Math.round(G)));const ue=p===0?"fit":"custom";E.style.setProperty("--ehx-scroll-max-w",p===0?"100%":`${p}vw`);for(const be of C)be.dataset.ehxZoom=ue},ot=async(G,ue=!1)=>{if(!l||v)return;const be=T.get(G),ge=R.get(G);if(!(!be||!ge||V.has(G))){V.add(G);try{const xe=await _h(ge,ue);if(v||!l)return;T.get(G)===be&&(be.src=xe)}catch(xe){xe instanceof Ko||we({title:xe instanceof Error?xe.message:h("reader.lensTranslate"),variant:"destructive",duration:2400})}finally{V.delete(G)}}},de=()=>{for(const[G,ue]of T.entries()){const be=R.get(G);be&&ue.src!==be&&(ue.src=be)}},he=async G=>{if(v||q.has(G)||T.has(G))return;const ue=C[G],be=t.pages[G];if(!(!ue||!be)){q.add(G);try{const ge=await t.resolvePage(G);if(v||!ge.resolvedSrc)return;b[G]=br(ge);const xe=document.createElement("img");xe.alt=`Page ${ge.page}`,xe.loading="eager";const at=new Promise((wt,F)=>{xe.addEventListener("load",()=>wt(),{once:!0}),xe.addEventListener("error",()=>F(new Error("Invalid image")),{once:!0})});xe.src=ge.resolvedSrc,ue.replaceChildren(xe),ue.classList.add("ehx-lb-slot--loaded"),T.set(G,xe),R.set(G,ge.resolvedSrc),await at,te.delete(G),l&&ot(G)}catch(ge){if(v)return;te.add(G),T.delete(G),R.delete(G),ue.classList.remove("ehx-lb-slot--loaded");const xe=ge instanceof sn?ge.message:`${h("reader.loadingPage")} ${be.page} failed`;ue.replaceChildren(w("div",{className:"ehx-lb-placeholder ehx-lb-error",textContent:xe}))}finally{q.delete(G)}}},K=async()=>{if(!(Q||v||!y(o))){Q=!0;try{for(;!v&&y(o)&&!bt();){const G=Ha()==="safe"?0:2,ue=new Set([m,...j]);for(let xe=1;xe<=G;xe+=1){const at=m+xe;at<t.pages.length&&ue.add(at)}const ge=Array.from(ue).filter(xe=>xe>=0&&xe<t.pages.length&&Math.abs(xe-m)<=3&&!te.has(xe)&&!T.has(xe)&&!q.has(xe)).sort((xe,at)=>{const wt=xe>=m?0:1,F=at>=m?0:1;return wt!==F?wt-F:Math.abs(xe-m)-Math.abs(at-m)})[0];if(ge===void 0)break;await he(ge),t.loadMoreThumbPagesIfNeeded(ge).then(xe=>{xe&&!v&&(ye(),yt())})}}finally{Q=!1}}},le=new IntersectionObserver(G=>{for(const ue of G){const be=Number.parseInt(ue.target.dataset.ehxIdx||"-1",10);be<0||(ue.isIntersecting?(j.add(be),te.delete(be)):j.delete(be))}y(o)&&j.size>0&&K()},{root:L,rootMargin:"250px 250px",threshold:.01}),me=new IntersectionObserver(G=>{if(y(o))for(const ue of G){if(!ue.isIntersecting)continue;const be=Number.parseInt(ue.target.dataset.ehxIdx||"-1",10);if(be>=0){m=be,Ze(be);const ge=t.pages[be];qe(ge),ge&&rt(ge.page),K()}}},{root:L,threshold:.35}),ye=()=>{for(let G=C.length;G<t.pages.length;G+=1){const ue=t.pages[G];if(!ue)continue;const be=w("div",{className:"ehx-lb-slot",dataset:{ehxIdx:String(G),ehxZoom:p===0?"fit":"custom"}},[w("div",{className:"ehx-lb-placeholder",textContent:`${h("reader.loadingPage")} ${ue.page}...`})]);C.push(be),E.appendChild(be),Y&&(le.observe(be),me.observe(be))}},Se=()=>{const G=N?.element(),ue=y(o);G&&G.classList.toggle("ehx-reader-scroll-active",ue),L.hidden=!ue,O&&ft(O,o==="double"),$&&($.hidden=o!=="double"),W&&ft(W,o==="scroll-v"),H&&ft(H,o==="scroll-h"),re&&(re.hidden=ue)},Me=G=>{m=Math.max(0,Math.min(t.pages.length-1,G)),B||(B=!0,ye()),L.dataset.layout=o,E.dataset.layout=o,E.dataset.rtl=i?"1":"0",vt(p),A(),Se(),Ze(m);const ue=C[m];ue&&ue.scrollIntoView({block:"start",inline:"center"}),requestAnimationFrame(()=>{if(!(v||!y(o))){if(ue&&ue.scrollIntoView({block:"start",inline:"center"}),!Y){Y=!0;for(const be of C)le.observe(be),me.observe(be)}l&&(ot(m),ot(m+1)),K()}})},De=G=>{const ue=y(o),be=y(G),ge=ue?m:N?.index()??g;o=G,Ye({viewMode:G}),be?(u+=1,Me(ge)):(Se(),N&&N.isOpen()&&(ue?(N.go(ge),N.view()?.resize()):Ie()))},Qe=G=>{if(!N||!N.isOpen())return;if(y(o)){const ge=Math.max(0,Math.min(t.pages.length-1,m+G));m=ge,C[ge]?.scrollIntoView({behavior:"smooth",block:"start",inline:"center"}),Ze(ge);return}const ue=N.index(),be=b.length;if(o==="double"){const ge=I1(ue,G,be,{firstPageSingle:r.firstPageSingle,offset:s,hasPartner:d});ge!==ue&&N.go(ge);return}G>0?N.next():N.prev()},Ce=async(G,ue,be=!1)=>{if(!N||!N.isOpen()||N.index()!==G||y(o))return;const ge=++u;d=!1;const at=t.pages[G]?.resolvedSrc||ue.src;if(!at||at===gi){N.setDisplay(null);return}const wt=o==="double",F=r.autoWideSingle&&Uh(ue.naturalWidth,ue.naturalHeight),X=wt?z1(G,t.pages.length,{firstPageSingle:r.firstPageSingle,offset:s,currentIsWide:F}):null;if(!wt&&(!l||ce)){c&&(c=!1,N.view()?.setSource(ue,{size:{width:ue.naturalWidth||ue.width,height:ue.naturalHeight||ue.height},transition:{type:"fade"}})),N.setDisplay(null);return}l&&!ce&&!be&&S(h("reader.lensTranslating"));let ee=null,pe=null;if(X!==null)try{const Oe=await t.resolvePage(X);if(ge!==u||!N.isOpen()||N.index()!==G)return;if(Oe.resolvedSrc){b[X]=br(Oe);const Le=await q1(Oe.resolvedSrc);if(ge!==u||!N.isOpen()||N.index()!==G)return;r.autoWideSingle&&Uh(Le.naturalWidth,Le.naturalHeight)||(ee=Le,pe=Oe.resolvedSrc,d=!0)}}catch{}let _e=ue,$e=ee;if(l&&!ce){try{_e=await bh(at,be)}catch(Oe){if(ge!==u||!N.isOpen())return;if(Oe instanceof Ko&&!ee){A(),we({title:h("reader.lensNoText"),duration:2e3}),N.setDisplay(null);return}}if(ee&&pe)try{$e=await bh(pe,be)}catch{}if(ge!==u||!N.isOpen()||N.index()!==G)return;A()}if($e){const Oe=R1(_e,$e,i);c=!0,N.setDisplay(null),N.view()?.setSource(Oe,{size:{width:Oe.width,height:Oe.height},transition:{type:"fade"}})}else c&&(c=!1,N.view()?.setSource(ue,{size:{width:ue.naturalWidth||ue.width,height:ue.naturalHeight||ue.height},transition:{type:"fade"}})),N.setDisplay(_e!==ue?_e:null)},Ie=(G=!1)=>{if(!N||!N.isOpen()||y(o))return;const ue=N.image();!ue||!N.loaded()||ue.src===gi||Ce(N.index(),ue,G)},Xe=G=>{if(!r.lensEnabled||!N)return;const ue=G!==void 0?G:!oe;oe=ue,Z&&ft(Z,ue),ue?(ne||(ne=N1(()=>Xe(!1)),N.element()?.appendChild(ne)),ne.hidden=!1):ne&&(ne.hidden=!0)},Ve=async()=>{if(!N||!N.isOpen()||f)return;const G=y(o)?m:N.index(),ue=t.pages[G];if(ue){f=!0,S(`${h("reader.loadingPage")} ${ue.page}...`);try{const be=await t.resolvePage(G,{forceNl:!0});if(!N.isOpen())return;be.resolvedSrc&&(b[G]=br(be),qe(be),y(o)?(T.delete(G),R.delete(G),C[G]?.classList.remove("ehx-lb-slot--loaded"),he(G)):N.index()===G&&N.setItems(b,G)),A()}catch(be){const ge=be instanceof sn||be instanceof Error?be.message:h("reader.reloadNl");S(ge,!0),we({title:ge,variant:"destructive"})}finally{f=!1}}},yt=()=>{if(!(!N||!N.isOpen())&&!(t.pages.length<=b.length)){for(let G=b.length;G<t.pages.length;G+=1){const ue=t.pages[G];ue&&b.push(br(ue))}y(o)||N.setItems(b,N.index())}},et=()=>{r.lensEnabled&&(l=!l,D&&ft(D,l),y(o)?l?(ot(m),ot(m+1)):de():Ie())};N=iu({items:b,index:g,preload:0,loop:!1,counter:!0,labels:{position:G=>ze(G-1)},thumbnails:r.showThumbnails&&b.some(G=>!!G.thumb),animate:r.animations,controls:["zoom","rotate","fullscreen","slideshow"],actions:()=>{O=Lt(ie({icon:hn.double(),variant:"secondary",size:"icon",ariaLabel:h("reader.modeDouble"),onClick:()=>De(o==="double"?"single":"double")}),{text:h("reader.modeDouble"),side:"bottom"}),ft(O,o==="double"),$=Lt(ie({icon:hn.offset(),variant:"secondary",size:"icon",ariaLabel:h("reader.offsetToggle"),onClick:()=>{s=s?0:1,$&&ft($,s===1),Ie()}}),{text:h("reader.offsetToggle"),side:"bottom"}),$.hidden=o!=="double",ft($,s===1),W=Lt(ie({icon:hn.scrollV(),variant:"secondary",size:"icon",ariaLabel:h("reader.modeScrollV"),onClick:()=>De(o==="scroll-v"?"single":"scroll-v")}),{text:h("reader.modeScrollV"),side:"bottom"}),ft(W,o==="scroll-v"),H=Lt(ie({icon:hn.scrollH(),variant:"secondary",size:"icon",ariaLabel:h("reader.modeScrollH"),onClick:()=>De(o==="scroll-h"?"single":"scroll-h")}),{text:h("reader.modeScrollH"),side:"bottom"}),ft(H,o==="scroll-h"),D=r.lensEnabled?Lt(ie({icon:hn.translate(),variant:"secondary",size:"icon",ariaLabel:h("reader.lensTranslate"),onClick:et}),{text:`${h("reader.lensTranslate")} (T)`,side:"bottom"}):null,D&&ft(D,l),Z=r.lensEnabled?Lt(ie({icon:hn.sliders(),variant:"secondary",size:"icon",ariaLabel:h("reader.panel.title"),onClick:()=>Xe()}),{text:h("reader.panel.title"),side:"bottom"}):null,Z&&ft(Z,oe),re=Lt(ie({icon:hn.wheel(),variant:"secondary",size:"icon",ariaLabel:h("reader.wheelAction"),onClick:()=>{a=a==="zoom"?"page":"zoom",Ye({wheelAction:a}),re&&ft(re,a==="page"),we({title:`${h("reader.wheelAction")}: ${h(a==="zoom"?"reader.wheelZoom":"reader.wheelPage")}`,duration:1500})}}),{text:h("reader.wheelToggleHint"),side:"bottom"}),re.hidden=y(o),ft(re,a==="page"),z=Lt(ie({icon:hn.rtl(),variant:"secondary",size:"icon",ariaLabel:h("reader.rtlToggle"),onClick:()=>{i=!i,z&&ft(z,i),Ye({rtl:i}),E.dataset.rtl=i?"1":"0",Ie()}}),{text:h("reader.rtlToggle"),side:"bottom"}),ft(z,i);const G=Lt(ie({icon:hn.reload(),variant:"secondary",size:"icon",ariaLabel:h("reader.reloadNl"),onClick:()=>{Ve()}}),{text:h("reader.reloadNl"),side:"bottom"});return ae=Lt(ie({href:t.pages[g]?.pageUrl||"#",target:"_blank",icon:hn.external(),variant:"secondary",size:"icon",ariaLabel:h("reader.openNative")}),{text:h("reader.openNative"),side:"bottom"}),P=Lt(ie({href:t.pages[g]?.fullImgUrl||t.pages[g]?.resolvedSrc||"#",target:"_blank",icon:hn.download(),variant:"secondary",size:"icon",ariaLabel:h("reader.downloadPage")}),{text:h("reader.downloadPage"),side:"bottom"}),[O,$,W,H,...D?[D]:[],...Z?[Z]:[],re,z,G,ae,P]},layer:()=>k,ownsKey:G=>!N||G.ctrlKey||G.metaKey||G.altKey?!1:G.key==="ArrowLeft"?(G.preventDefault(),Qe(i?1:-1),!0):G.key==="ArrowRight"?(G.preventDefault(),Qe(i?-1:1),!0):G.key===" "?(G.preventDefault(),Qe(1),!0):(G.key==="t"||G.key==="T")&&r.lensEnabled?(G.preventDefault(),et(),!0):!1,onOpen:G=>{const ue=G.element(),be=G.view()?.element;ue&&be&&be.parentNode===ue&&ue.insertBefore(L,be.nextSibling),_=new AbortController;const ge=D1(()=>Qe(i?1:-1),()=>Qe(i?-1:1));be?.addEventListener("wheel",xe=>{if(a==="page"){if(xe.ctrlKey)return;ge(xe);return}xe.shiftKey&&ge(xe)},{capture:!0,passive:!1,signal:_.signal}),L.addEventListener("wheel",xe=>{if(y(o)){if(xe.ctrlKey){xe.preventDefault(),vt((p===0?100:p)+(xe.deltaY<0?10:-10));return}o==="scroll-h"&&Math.abs(xe.deltaY)>Math.abs(xe.deltaX)&&(xe.preventDefault(),L.scrollLeft+=i?-xe.deltaY:xe.deltaY)}},{passive:!1,signal:_.signal}),y(o)?Me(g):Se(),r.lensEnabled&&(Ne=Zw(xe=>{if(!(!l||v))if(y(o)){if(!xe){const at=new Set([m,...j]);for(const wt of at)ot(wt,!0)}}else Ie(xe)}),ke=new AbortController,window.addEventListener("keydown",xe=>{xe.code==="Backquote"&&!xe.repeat&&l&&!y(o)&&(ce=!0,Ie(!0))},{signal:ke.signal}),window.addEventListener("keyup",xe=>{xe.code==="Backquote"&&ce&&(ce=!1,Ie(!1))},{signal:ke.signal}))},onChange:(G,ue,be)=>{if(y(o))return;Ze(G),u+=1,d=!1,c=!1;const ge=ue.data??t.pages[G];ge&&(qe(ge),rt(ge.page),t.loadMoreThumbPagesIfNeeded(G).then(xe=>{xe&&(yt(),B&&ye())}),ge.resolvedSrc?.startsWith("blob:")&&Qr(Tl(ge.gid,ge.page,ge.imgkey))!==ge.resolvedSrc&&(ge.resolvedSrc=void 0),ge.resolvedSrc?A():(S(`${h("reader.loadingPage")} ${ge.page}...`),t.resolvePage(G).then(xe=>{be.isOpen()&&(b[G]=br(xe),be.index()===G&&(qe(xe),A(),xe.resolvedSrc&&be.setItems(b,G)))}).catch(xe=>{if(!be.isOpen()||be.index()!==G)return;const at=xe instanceof sn||xe instanceof Error?xe.message:`Failed to load page ${ge.page}`;S(at,!0)})))},onLoad:(G,ue,be)=>{if(y(o)||G.src===gi)return;A();const ge=be.index(),xe=ue.data??t.pages[ge];qe(xe),Ce(ge,G),t.prefetchNext(ge,r.prefetchNext,(at,wt)=>{b[at]=br(wt)})},onClose:()=>{v=!0,u+=1,_?.abort(),_=null,ke?.abort(),ke=null,Ne?.(),Ne=null,ne?.remove(),ne=null,oe=!1,ce=!1,le.disconnect(),me.disconnect(),L.remove(),x!==null&&(clearTimeout(x),x=null),no===N&&(no=null)}}),no=N,N.open(g,e.origin?{from:e.origin}:void 0)}const Wh="ehx:sp-fit",Kh="ehx:sp-strip",Vh="data-ehx-sp-fit",jl="data-ehx-sp-zoom",Gh=new Map;function Wt(e,t=15){const n=ht("svg",{width:t,height:t,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor","stroke-width":2,"stroke-linecap":"round","stroke-linejoin":"round","aria-hidden":"true"});for(const[r,o]of e)n.appendChild(ht(r,o));return n}const Kt={back:()=>Wt([["path",{d:"m15 18-6-6 6-6"}]],16),first:()=>Wt([["polyline",{points:"11 17 6 12 11 7"}],["polyline",{points:"18 17 13 12 18 7"}]]),prev:()=>Wt([["polyline",{points:"15 18 9 12 15 6"}]]),next:()=>Wt([["polyline",{points:"9 18 15 12 9 6"}]]),last:()=>Wt([["polyline",{points:"13 17 18 12 13 7"}],["polyline",{points:"6 17 11 12 6 7"}]]),translate:()=>Wt([["path",{d:"m5 8 6 6"}],["path",{d:"m4 14 6-6 2-3"}],["path",{d:"M2 5h12"}],["path",{d:"M7 2h1"}],["path",{d:"m22 22-5-10-5 10"}],["path",{d:"M14 18h6"}]]),lightbox:()=>Wt([["rect",{x:3,y:3,width:18,height:18,rx:2}],["path",{d:"M8 14l3-3 4 4 3-3"}]]),reload:()=>Wt([["path",{d:"M21 12a9 9 0 1 1-2.64-6.36"}],["path",{d:"M21 3v6h-6"}]]),download:()=>Wt([["path",{d:"M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"}],["polyline",{points:"7 10 12 15 17 10"}],["line",{x1:12,y1:15,x2:12,y2:3}]]),similar:()=>Wt([["circle",{cx:11,cy:11,r:8}],["path",{d:"m21 21-4.3-4.3"}]]),fullscreen:()=>Wt([["path",{d:"M8 3H5a2 2 0 0 0-2 2v3"}],["path",{d:"M21 8V5a2 2 0 0 0-2-2h-3"}],["path",{d:"M3 16v3a2 2 0 0 0 2 2h3"}],["path",{d:"M16 21h3a2 2 0 0 0 2-2v-3"}]]),strip:()=>Wt([["rect",{x:3,y:3,width:18,height:12,rx:2}],["rect",{x:3,y:18,width:5,height:3,rx:1}],["rect",{x:9.5,y:18,width:5,height:3,rx:1}],["rect",{x:16,y:18,width:5,height:3,rx:1}]])};function H1(e){return e instanceof HTMLElement?e.tagName==="INPUT"||e.tagName==="TEXTAREA"||e.tagName==="SELECT"||e.isContentEditable:!1}function F1(){try{const e=localStorage.getItem(Wh);if(e==="screen"||e==="width"||e==="height"||e==="original")return e}catch{}return"screen"}function U1(){try{if(localStorage.getItem(Kh)==="0")return!1}catch{}return!0}function j1(e,t){const n=Array.from(e.querySelectorAll('#gdt a[href*="/s/"]')),r=new Set,o=[];for(const a of n){const i=a.getAttribute("href")||"";let s=i;try{s=new URL(i,t).toString()}catch{}const l=Jr(s);if(!l||r.has(l.page))continue;r.add(l.page);const c={page:l.page,imgkey:l.imgkey,gid:l.gid,pageUrl:s},d=a.querySelector("img")?.getAttribute("src")||"";if(d&&!d.startsWith("data:"))try{c.thumbSrc=new URL(d,t).toString()}catch{c.thumbSrc=d}else{const p=a.querySelector('div[style*="background"]')||a.firstElementChild||a,m=p.style,_=p.getAttribute("style")||a.getAttribute("style")||"",f=(m?.backgroundImage||""||_).match(/url\(\s*['"]?([^'")]+)['"]?\s*\)/i),v=(m?.backgroundPosition||_).match(/(-?\d+(?:px)?\s+-?\d+(?:px)?)/i),y=Number.parseInt(m?.width||"",10)||Number.parseInt(_.match(/(?:^|;|\s)width\s*:\s*(\d+)px/i)?.[1]||"",10),b=Number.parseInt(m?.height||"",10)||Number.parseInt(_.match(/(?:^|;|\s)height\s*:\s*(\d+)px/i)?.[1]||"",10);f?.[1]&&(c.bgImage=`url("${f[1]}")`,v?.[1]&&(c.bgPosition=v[1]),Number.isFinite(y)&&y>0&&(c.thumbW=y),Number.isFinite(b)&&b>0&&(c.thumbH=b))}o.push(c)}return o.sort((a,i)=>a.page-i.page)}function W1(){for(const e of Array.from(document.querySelectorAll("script"))){const t=e.textContent||"";if(!t.includes("showkey"))continue;const n=Vo(t);if(n.showkey)return n.showkey}return null}function K1(){const e=document.getElementById("i1");if(!e)return()=>{};if(document.querySelector(".ehx-sp-header"))return()=>{};const t=[],n=de=>{de instanceof HTMLElement&&(t.push({el:de,prev:de.getAttribute("data-ehx-replaced")}),de.setAttribute("data-ehx-replaced","1"))};n(e.querySelector("h1")),n(document.getElementById("i2")),n(document.getElementById("i4")),n(document.getElementById("i5")),n(document.getElementById("i6")),n(document.getElementById("i7")),n(document.querySelector(".dp"));let r=F1(),o=100,a=U1(),i=!1,s=null,l=null,c=!1;const u=document.querySelector('#i5 a[href*="/g/"]'),d=u?.href||"/",p=(e.querySelector("h1")?.textContent||document.title||"").trim(),m=document.createElement("header");m.className="ehx-sp-header";const _=document.createElement("div");_.className="ehx-sp-group ehx-sp-left";const x=document.createElement("a");x.className="ehx-sp-btn ehx-sp-back",x.href=d,x.title=h("sp.backToGallery"),x.append(Kt.back());const f=document.createElement("span");f.textContent=h("sp.backToGallery"),x.append(f);const v=document.createElement("div");v.className="ehx-sp-meta";const y=document.createElement("div");y.className="ehx-sp-title",y.textContent=p,y.title=p;const b=document.createElement("div");b.className="ehx-sp-info",v.append(y,b),_.append(x,v);const g=document.createElement("div");g.className="ehx-sp-group ehx-sp-nav";const k=(de,he,K,le="")=>{const me=document.createElement("button");return me.type="button",me.className=le?`ehx-sp-btn ${le}`:"ehx-sp-btn",me.title=he,me.setAttribute("aria-label",he),me.append(de),me.addEventListener("click",ye=>{ye.preventDefault(),K()}),me},S=de=>{const he=Array.from(document.querySelectorAll("#i2 .sn a"));de===0?he[0]?.click():de===1?document.querySelector("#i2 #prev")?.click():de===2?document.querySelector("#i2 #next")?.click():de===3&&he[he.length-1]?.click()},A=k(Kt.first(),"First",()=>S(0),"ehx-sp-icon-btn"),L=k(Kt.prev(),"Prev",()=>S(1),"ehx-sp-icon-btn"),E=document.createElement("span");E.className="ehx-sp-counter",E.textContent="1 / 1";const C=k(Kt.next(),"Next",()=>S(2),"ehx-sp-icon-btn"),T=k(Kt.last(),"Last",()=>S(3),"ehx-sp-icon-btn");g.append(A,L,E,C,T);const R=document.createElement("div");R.className="ehx-sp-group ehx-sp-right";const q=document.createElement("div");q.className="ehx-sp-seg";const te=new Map,V=[{mode:"screen",label:h("sp.fitScreen"),title:`${h("sp.fitScreen")} (1)`},{mode:"width",label:h("sp.fitWidth"),title:`${h("sp.fitWidth")} (2)`},{mode:"height",label:h("sp.fitHeight"),title:`${h("sp.fitHeight")} (3)`},{mode:"original",label:"1:1",title:`${h("sp.fitOriginal")} (4)`}],j=()=>{const de=a?116:0;document.documentElement.style.setProperty("--ehx-sp-chrome",`${56+de}px`)},Q=de=>{o=Math.max(50,Math.min(250,Math.round(de))),ae.textContent=`${o}%`,o===100?(document.documentElement.removeAttribute(jl),document.documentElement.style.removeProperty("--ehx-sp-zoom")):(document.documentElement.setAttribute(jl,"custom"),document.documentElement.style.setProperty("--ehx-sp-zoom",String(o)))},Y=de=>{r=de,Q(100),document.documentElement.setAttribute(Vh,de);for(const[he,K]of te.entries())K.dataset.active=he===de?"1":"0";try{localStorage.setItem(Wh,de)}catch{}};for(const de of V){const he=document.createElement("button");he.type="button",he.className="ehx-sp-seg-btn",he.textContent=de.label,he.title=de.title,he.addEventListener("click",()=>Y(de.mode)),te.set(de.mode,he),q.append(he)}const B=document.createElement("div");B.className="ehx-sp-seg";const N=document.createElement("button");N.type="button",N.className="ehx-sp-seg-btn",N.textContent="−",N.title="Zoom out",N.addEventListener("click",()=>Q(o-15));const ae=document.createElement("button");ae.type="button",ae.className="ehx-sp-seg-btn ehx-sp-zoom-lbl",ae.textContent="100%",ae.title="Reset zoom",ae.addEventListener("click",()=>Q(100));const P=document.createElement("button");P.type="button",P.className="ehx-sp-seg-btn",P.textContent="+",P.title="Zoom in",P.addEventListener("click",()=>Q(o+15)),B.append(N,ae,P);const O=k(Kt.translate(),`${h("reader.lensTranslate")} (T)`,()=>{const de=document.getElementById("img");if(!de||i)return;if(s&&l&&de.src!==l){de.src=l,O.dataset.active="0";return}const he=de.currentSrc||de.src;he&&(l=he,i=!0,O.dataset.active="1",_h(he).then(K=>{if(c)return;const le=document.getElementById("img");le&&(s=K,le.src=K)}).catch(K=>{O.dataset.active="0",K instanceof Ko?we({title:h("reader.lensNoText"),duration:2e3}):we({title:K instanceof Error?K.message:h("reader.lensTranslate"),variant:"destructive",duration:2400})}).finally(()=>{i=!1}))},"ehx-sp-icon-btn");let $=Gh.get(d)??{thumbs:[],totalPages:0,nextUrl:null};const W=()=>{const de=Jr(location.href),he=document.getElementById("img"),K=Vo(document.documentElement.innerHTML||""),le=l||he?.currentSrc||he?.src||K.src||void 0,me=_t(d),ye=$.thumbs.length>0?$.thumbs.map(De=>({page:De.page,imgkey:De.imgkey,gid:De.gid,pageUrl:De.pageUrl,thumbSrc:De.thumbSrc,resolvedSrc:de&&De.page===de.page?le:void 0,nl:de&&De.page===de.page&&K.nl||void 0,fullImgUrl:de&&De.page===de.page&&K.fullImgUrl||void 0})):de?[{page:de.page,imgkey:de.imgkey,gid:de.gid,pageUrl:location.href,resolvedSrc:le,nl:K.nl||void 0,fullImgUrl:K.fullImgUrl||void 0}]:[];if(ye.length===0)return;const Se=de?Math.max(0,ye.findIndex(De=>De.page===de.page)):0,Me=Ml({gid:me?.gid??de?.gid??0,token:me?.token,pages:ye,totalPages:$.totalPages||ye.length,nextThumbPageUrl:$.nextUrl,initialShowkey:W1()||K.showkey});Ul({resolver:Me,startIndex:Se,galleryKey:me?.key??null,origin:he||void 0,settings:un()})},H=k(Kt.lightbox(),"Lightbox (Double / Scroll)",W,"ehx-sp-icon-btn"),re=k(Kt.reload(),`${h("reader.reloadNl")} (R)`,()=>{document.querySelector("#i6 #loadfail")?.click()},"ehx-sp-icon-btn"),z=document.createElement("a");z.className="ehx-sp-btn ehx-sp-icon-btn",z.target="_blank",z.rel="noopener noreferrer",z.title=h("reader.downloadPage"),z.append(Kt.download());const D=document.createElement("a");D.className="ehx-sp-btn ehx-sp-icon-btn",D.title=h("sp.similar"),D.append(Kt.similar());const Z=k(Kt.fullscreen(),`${h("reader.fullscreen")} (F)`,()=>{document.fullscreenElement?document.exitFullscreen?.():document.documentElement.requestFullscreen?.()},"ehx-sp-icon-btn"),ne=k(Kt.strip(),`${h("sp.toggleStrip")} (G)`,()=>{a=!a,oe.dataset.collapsed=a?"0":"1",ne.dataset.active=a?"1":"0",j();try{localStorage.setItem(Kh,a?"1":"0")}catch{}},"ehx-sp-icon-btn");ne.dataset.active=a?"1":"0",R.append(q,B,O,H,re,z,D,Z,ne),m.append(_,g,R);const oe=document.createElement("div");oe.className="ehx-sp-strip",oe.dataset.collapsed=a?"0":"1";const ce=document.createElement("div");ce.className="ehx-sp-strip-track",oe.append(ce),e.insertBefore(m,e.firstChild),document.body.appendChild(oe);const Ne=()=>{const de=Array.from(document.querySelectorAll("#i2 .sn div span")),he=de[0]?.textContent?.trim()||"1",K=de[1]?.textContent?.trim()||"?",le=`${he} / ${K}`;E.textContent!==le&&(E.textContent=le);const me=document.querySelector("#i4 > div:first-child")?.textContent?.trim()||"";b.textContent!==me&&(b.textContent=me);const ye=document.querySelector('#i7 a[href*="fullimg"]'),Se=document.getElementById("img");z.href=ye?.href||Se?.currentSrc||Se?.src||"#";const Me=document.querySelector('#i6 a[href*="f_shash"]');Me?.href?(D.href=Me.href,D.hidden=!1):D.hidden=!0;const De=Number.parseInt(he,10),Qe=Array.from(ce.querySelectorAll(".ehx-sp-thumb"));let Ce=null;for(const Ie of Qe){const Ve=Number.parseInt(Ie.dataset.page||"0",10)===De;Ie.dataset.active=Ve?"1":"0",Ve&&(Ce=Ie)}Ce&&Ce.scrollIntoView({behavior:"smooth",inline:"center",block:"nearest"}),Se&&Se.src!==s&&(l=Se.currentSrc||Se.src||null,s=null,O.dataset.active="0")};let ke=!1,qe=null;const ze=()=>{if(ce.replaceChildren(),$.thumbs.length===0){const he=document.createElement("span");if(he.className="ehx-sp-strip-msg",ke)he.textContent=h("sp.loadingStrip");else if(qe){he.textContent=qe+" ";const K=document.createElement("button");K.type="button",K.className="ehx-sp-btn",K.textContent="Retry",K.addEventListener("click",()=>{u?.href&&Ze(u.href)}),ce.append(he,K);return}ce.append(he);return}const de=Jr(location.href);for(const he of $.thumbs){const K=document.createElement("a");if(K.className="ehx-sp-thumb",K.href=he.pageUrl,K.dataset.page=String(he.page),K.dataset.active=de?.page===he.page?"1":"0",K.title=`Page ${he.page}`,he.thumbSrc){const me=document.createElement("img");me.src=he.thumbSrc,me.alt=String(he.page),me.loading="lazy",K.append(me)}else if(he.bgImage){const me=document.createElement("div");me.className="ehx-sp-thumb-sprite",me.style.backgroundImage=he.bgImage,he.bgPosition&&(me.style.backgroundPosition=he.bgPosition),he.thumbW&&(me.style.width=`${he.thumbW}px`),he.thumbH&&(me.style.height=`${he.thumbH}px`),K.append(me)}const le=document.createElement("span");le.className="ehx-sp-thumb-num",le.textContent=String(he.page),K.append(le),K.addEventListener("click",me=>{me.ctrlKey||me.metaKey||me.shiftKey||me.button!==0||typeof window.load_image=="function"&&(me.preventDefault(),window.load_image(he.page,he.imgkey))}),ce.append(K)}if($.nextUrl){const he=document.createElement("button");he.type="button",he.className="ehx-sp-more-btn",he.textContent=h("sp.loadMore"),he.addEventListener("click",()=>{$.nextUrl&&Ze($.nextUrl)}),ce.append(he)}Ne()},Ze=async de=>{if(!(ke||c)){ke=!0,qe=null,$.thumbs.length===0&&ze();try{const he=await pt({method:"GET",url:de,priority:6,kind:"page"});if(c)return;const K=_n(he.text),le=he.finalUrl||de,me=j1(K,le),ye=new Set($.thumbs.map(Me=>Me.page));for(const Me of me)ye.has(Me.page)||(ye.add(Me.page),$.thumbs.push(Me));$.thumbs.sort((Me,De)=>Me.page-De.page);const Se=Ph(K);Se>0&&($.totalPages=Se),$.nextUrl=Al(K,le),Gh.set(d,$)}catch(he){qe=he instanceof Error?he.message:"Failed to load thumbnails"}finally{ke=!1,c||ze()}}};Y(r),j(),Ne(),$.thumbs.length>0?ze():u?.href&&Ze(u.href);const rt=de=>{de.ctrlKey&&(de.preventDefault(),Q(o+(de.deltaY<0?10:-10)))},vt=de=>{if(!(de.ctrlKey||de.metaKey||de.altKey||H1(de.target)))switch(de.key){case"1":de.preventDefault(),Y("screen");break;case"2":de.preventDefault(),Y("width");break;case"3":de.preventDefault(),Y("height");break;case"4":de.preventDefault(),Y("original");break;case"t":case"T":de.preventDefault(),O.click();break;case"g":case"G":de.preventDefault(),ne.click();break;case"f":case"F":de.preventDefault(),Z.click();break;case"r":case"R":de.preventDefault(),re.click();break}},ot=new MutationObserver(de=>{if(!de.every(he=>m.contains(he.target))){for(const he of["i2","i4","i5","i6","i7"]){const K=document.getElementById(he);K&&!K.hasAttribute("data-ehx-replaced")&&n(K)}Ne()}});return ot.observe(e,{childList:!0,subtree:!0}),window.addEventListener("wheel",rt,{passive:!1}),document.addEventListener("keydown",vt),()=>{c=!0,ot.disconnect(),window.removeEventListener("wheel",rt),document.removeEventListener("keydown",vt),m.remove(),oe.remove();for(const de of t)de.prev===null?de.el.removeAttribute("data-ehx-replaced"):de.el.setAttribute("data-ehx-replaced",de.prev);document.documentElement.removeAttribute(Vh),document.documentElement.removeAttribute(jl),document.documentElement.style.removeProperty("--ehx-sp-zoom"),document.documentElement.style.removeProperty("--ehx-sp-chrome")}}const xi="data-ehx-tag-copy",V1=".gt, .gtl, .gtw, .ehx-hero-tag",Yh=".gt, .gtl, .gtw";function bi(e){const t=e.getAttribute("title")?.trim()??"";if(t){const s=t.indexOf(":");if(s>0){const l=t.slice(0,s).trim().toLowerCase(),c=t.slice(s+1).trim();if(c)return{ns:l,name:c,raw:`${l}:${c}`}}return{ns:"",name:t,raw:t}}const n=e.getAttribute("id")?.trim()??"";if(n.startsWith("td_")||n.startsWith("ta_")){const s=n.slice(3).replace(/_/g," "),l=s.indexOf(":");if(l>0){const c=s.slice(0,l).trim().toLowerCase(),u=s.slice(l+1).trim();if(u)return{ns:c,name:u,raw:`${c}:${u}`}}if(s)return{ns:"",name:s,raw:s}}const o=(e.getAttribute("href")??"").match(/\/tag\/([^?#]+)/i);if(o?.[1]){let s=o[1];try{s=decodeURIComponent(s.replace(/\+/g," "))}catch{s=s.replace(/\+/g," ")}const l=s.indexOf(":");if(l>0){const c=s.slice(0,l).trim().toLowerCase(),u=s.slice(l+1).trim();if(u)return{ns:c,name:u,raw:`${c}:${u}`}}if(s.trim())return{ns:"",name:s.trim(),raw:s.trim()}}const a=e.getAttribute("data-ehx-ns")?.trim().toLowerCase()??"",i=(e.textContent??"").replace(/[✓]/g,"").trim();return i?{ns:a,name:i,raw:a?`${a}:${i}`:i}:null}function Wl(e){const t=e.name.trim(),n=e.ns.trim(),o=/\s/.test(t)?`"${t}$"`:`${t}$`;return n?`${n}:${o}`:o}function G1(e,t){const n=e.ns?`${e.ns}:${e.name}`:e.name,r=encodeURIComponent(n).replace(/%20/g,"+").replace(/%3A/gi,":");return`${t.replace(/\/+$/,"")}/tag/${r}`}function Kl(e,t=!1){const n="http://www.w3.org/2000/svg",r=document.createElementNS(n,"svg");r.setAttribute("viewBox","0 0 16 16"),r.setAttribute("width","12"),r.setAttribute("height","12"),r.setAttribute("aria-hidden","true");const o=document.createElementNS(n,"path");o.setAttribute("fill","none"),o.setAttribute("stroke","currentColor"),o.setAttribute("stroke-width","1.6"),o.setAttribute("stroke-linejoin","round"),o.setAttribute("stroke-linecap","round"),o.setAttribute("d",t?"M2 8l4 4 8-8":"M6 6h8v8H6z M3 10H2V2h8v1"),r.append(o),e.replaceChildren(r)}function Xh(e,t){const n=()=>{we({title:`${h("tag.copied")}: ${e}`,variant:"success",duration:1600}),t&&(Kl(t,!0),t.classList.add("ehx-tag-copy-btn--ok"),setTimeout(()=>{t.isConnected&&(Kl(t),t.classList.remove("ehx-tag-copy-btn--ok"))},900))};if(Qt(e)){n();return}navigator.clipboard?.writeText&&navigator.clipboard.writeText(e).then(n,()=>{})}function Y1(e){const t=e==="galleryList"||e==="favorites",n=e==="galleryDetail";if(!t&&!n)return{apply:()=>{},cleanup:()=>{}};const r=[],o=()=>{const s=t?Yh:".ehx-hero-tag",l=Array.from(document.querySelectorAll(s));for(const c of l){if(c.querySelector(`[${xi}="1"]`)||c.parentElement?.querySelector(`[${xi}="1"]`)&&n)continue;const u=bi(c);if(!u)continue;const d=Wl(u),p=document.createElement("button");p.type="button",p.className="ehx-tag-copy-btn",p.setAttribute(xi,"1"),p.title=`${h("tag.copy")}: ${d}`,p.setAttribute("aria-label",`${h("tag.copy")}: ${d}`),Kl(p),p.addEventListener("click",m=>{m.preventDefault(),m.stopPropagation(),m.stopImmediatePropagation(),Xh(d,p)}),c.appendChild(p),r.push(p)}},a=s=>{if(!t||s.button!==0||s.altKey||s.shiftKey)return;const l=s.target;if(!l||l.closest(`[${xi}="1"]`))return;const c=l.closest(Yh);if(!c)return;const u=bi(c);if(!u)return;const d=G1(u,location.origin);if(s.preventDefault(),s.stopImmediatePropagation(),s.ctrlKey||s.metaKey){window.open(d,"_blank","noopener,noreferrer");return}if(jr(d)){To(d,{pushState:!0});return}location.href=d},i=s=>{const c=s.target?.closest(V1);if(!c)return;const u=bi(c);u&&(s.preventDefault(),s.stopPropagation(),Xh(Wl(u)))};return t&&document.addEventListener("click",a,!0),document.addEventListener("contextmenu",i,!0),o(),{apply:o,cleanup:()=>{t&&document.removeEventListener("click",a,!0),document.removeEventListener("contextmenu",i,!0);for(const s of r)s.remove();r.length=0}}}const Xo="ehx:tag-colors-changed",kn="search.tagSuggest",Jo="cache",Jh="settings",Zh=1440*60*1e3,X1=150,Qh={showChips:!0,cacheTtlDays:1};function em(e){if(!e||typeof e!="object"||Array.isArray(e))return{};const t={};for(const[n,r]of Object.entries(e)){const o=Va(n);o&&typeof r=="string"&&/^#[0-9a-f]{6}$/i.test(r.trim())&&(t[o]=r.trim().toLowerCase())}return t}function tm(e){return typeof e!="number"||!Number.isFinite(e)?Qh.cacheTtlDays:Math.max(1,Math.min(365,Math.round(e)))}function Vt(){const e=Ht(kn,Jh,{});return{showChips:typeof e?.showChips=="boolean"?e.showChips:Qh.showChips,cacheTtlDays:tm(e?.cacheTtlDays),colors:em(e?.colors)}}function Vl(e){const t=Vt(),n={showChips:typeof e.showChips=="boolean"?e.showChips:t.showChips,cacheTtlDays:e.cacheTtlDays!==void 0?tm(e.cacheTtlDays):t.cacheTtlDays,colors:e.colors!==void 0?em(e.colors):t.colors};return Bt(kn,Jh,n),e.colors!==void 0&&typeof window<"u"&&window.dispatchEvent(new Event(Xo)),n}function Gl(){return Vt().cacheTtlDays*Zh}let Zo=null;function J1(e){let t=e;if(typeof t=="string")try{t=JSON.parse(t)}catch{return[]}if(!t||typeof t!="object"||!("tags"in t))return[];const n=t.tags;if(!n||typeof n!="object"||Array.isArray(n))return[];const r=[];for(const[o,a]of Object.entries(n)){if(!a||typeof a!="object")continue;const i=a;if(typeof i.tn!="string"||i.tn.length===0)continue;const s=typeof i.ns=="string"?i.ns:"",l={id:o,ns:s,tn:i.tn};typeof i.mid=="number"&&Number.isFinite(i.mid)&&(l.mid=i.mid),typeof i.mns=="string"&&i.mns.length>0&&(l.mns=i.mns),typeof i.mtn=="string"&&i.mtn.length>0&&(l.mtn=i.mtn),r.push(l)}return r}function Yl(e,t){if(Zo)return Zo;const n=Ht(kn,Jo,{}),r=new Map;if(n&&typeof n=="object")for(const[o,a]of Object.entries(n))a&&typeof a=="object"&&typeof a.ts=="number"&&Array.isArray(a.items)&&e-a.ts<t&&r.set(o,a);return nm(r),Zo=r,r}function nm(e){for(;e.size>X1;){const t=e.keys().next().value;if(t===void 0)break;e.delete(t)}}function Z1(e){const t={};for(const[n,r]of e.entries())t[n]=r;Bt(kn,Jo,t)}function Q1(){Zo=new Map,Bt(kn,Jo,{})}function ek(e){const t=Date.now(),n=Vt().cacheTtlDays*Zh,r=Ht(kn,Jo,{});let o=0;const a={};if(r&&typeof r=="object")for(const[i,s]of Object.entries(r))s&&typeof s=="object"&&typeof s.ts=="number"&&Array.isArray(s.items)&&t-s.ts<n?a[i]=s:o+=1;return Zo=null,Bt(kn,Jo,a),o}function rm(){const e=Date.now(),t=Gl(),n=Yl(e,t);let r=0;for(const o of n.values())e-o.ts<t&&(r+=1);return r}function tk(e,t=Gl()){const n=e.trim().toLowerCase();if(n.length<2)return!1;const r=Date.now(),a=Yl(r,t).get(n);return!!(a&&r-a.ts<t)}function nk(e=Pt()){return e==="exhentai"?"https://exhentai.org/api.php":"https://api.e-hentai.org/api.php"}async function rk(e,t){const n=e.trim().toLowerCase();if(n.length<2)return[];const r=t?.ttlMs??Gl(),o=Date.now(),a=Yl(o,r);if(!t?.bypassCache){const c=a.get(n);if(c&&o-c.ts<r)return a.delete(n),a.set(n,c),[...c.items];c&&a.delete(n)}const i=nk(t?.site),s=await pt({method:"POST",url:i,headers:{"Content-Type":"application/json"},data:JSON.stringify({method:"tagsuggest",text:n}),kind:"api",priority:9});if(s.status<200||s.status>=300)throw new Error(`Tag suggest request failed with HTTP ${s.status}`);const l=J1(s.text);return a.delete(n),a.set(n,{ts:o,items:l}),nm(a),Z1(a),l}const om="bookmarks",Xl="ehx:tag-bookmarks-changed",_i=50;function Qo(e){return e.trim().toLowerCase()}function ro(e){return e.trim().toLowerCase()}function am(e){return e==="-"||e==="~"?e:""}function On(e,t){return JSON.stringify([Qo(e),ro(t)])}function Jl(e){Bt(kn,om,e),typeof window<"u"&&window.dispatchEvent(new Event(Xl))}function im(e){const t=new Set(e.map(n=>On(n.ns,n.tn)));return(n,r)=>t.has(On(n,r))}function tr(){const e=Ht(kn,om,[]);if(!Array.isArray(e))return[];const t=new Set,n=[];for(const r of e){if(!r||typeof r!="object")continue;const o=r;if(typeof o.tn!="string"||o.tn.trim().length===0)continue;const a=typeof o.ns=="string"?Qo(o.ns):"",i=ro(o.tn),s=On(a,i);if(t.has(s))continue;t.add(s);const l=am(o.operator),c=typeof o.qualifier=="string"?o.qualifier.trim().toLowerCase():"";if(n.push({ns:a,tn:i,addedAt:typeof o.addedAt=="number"?o.addedAt:0,...l?{operator:l}:{},...c?{qualifier:c}:{}}),n.length>=_i)break}return n}function ok(e,t){const n=On(e,t);return tr().some(r=>On(r.ns,r.tn)===n)}function Zl(e,t,n){const r=Qo(e),o=ro(t);if(!o)return!1;const a=On(r,o),i=tr(),s=i.findIndex(d=>On(d.ns,d.tn)===a);if(s>=0){const d=[...i.slice(0,s),...i.slice(s+1)];return Jl(d),!1}const l=am(n?.operator),c=n?.qualifier?.trim().toLowerCase()??"",u=[{ns:r,tn:o,addedAt:Date.now(),...l?{operator:l}:{},...c?{qualifier:c}:{}},...i].slice(0,_i);return Jl(u),!0}function ak(){const e=tr().map(({ns:t,tn:n,operator:r,qualifier:o})=>({ns:t,tn:n,...r?{operator:r}:{},...o?{qualifier:o}:{}}));return JSON.stringify(e,null,2)}function ik(e){let t;try{t=JSON.parse(e)}catch{return 0}if(!Array.isArray(t))return 0;const n=tr(),r=new Set(n.map(s=>On(s.ns,s.tn))),o=[...n],a=Date.now();let i=0;for(const s of t){if(o.length>=_i)break;let l="",c="";if(typeof s=="string"){const d=s.trim();if(!d)continue;const p=d.indexOf(":");p>=0?(l=Qo(d.slice(0,p)),c=ro(d.slice(p+1))):c=ro(d)}else if(s&&typeof s=="object"){const d=s;if(typeof d.tn!="string")continue;l=typeof d.ns=="string"?Qo(d.ns):"",c=ro(d.tn)}else continue;if(!c)continue;const u=On(l,c);r.has(u)||(r.add(u),o.push({ns:l,tn:c,addedAt:a}),i+=1)}return i>0&&Jl(o.slice(0,_i)),i}const Ql=".gt, .gtl, .gtw, .ehx-hero-tag",ec="data-ehx-bookmarked";function sm(e){let t=im(tr());function n(i){const s=i.classList.contains("ehx-hero-tag")?{ns:i.getAttribute("data-ehx-ns")??"",name:i.textContent??""}:bi(i);i.toggleAttribute(ec,!!s&&t(s.ns,s.name))}function r(i){i.matches(Ql)&&n(i),i.querySelectorAll(Ql).forEach(n)}function o(){t=im(tr()),r(e)}r(e);const a=new MutationObserver(i=>{for(const s of i){s.type==="attributes"&&s.target instanceof Element&&s.target.matches(Ql)&&n(s.target);for(const l of s.addedNodes)l instanceof Element&&r(l)}});return a.observe(e,{subtree:!0,childList:!0,attributes:!0,attributeFilter:["title","data-ehx-ns"]}),window.addEventListener(Xl,o),()=>{window.removeEventListener(Xl,o),a.disconnect(),e.querySelectorAll(`[${ec}]`).forEach(i=>i.removeAttribute(ec))}}function sk(){const e=new Map,t=document.querySelectorAll("#searchbox form > div, #searchbox .nopm, .searchtext p, p.ip, #postnewcomment, .c4, #torrentform p, #lb > div, #m .h .r, #m table.mt td, #uploadform #d td.n, .ehx-content-warning > p:has(a)");for(const n of t)for(let r=n.firstChild;r;r=r.nextSibling){if(r.nodeType!==Node.TEXT_NODE)continue;const o=r,a=o.nodeValue;if(a===null||!a.includes("[")&&!a.includes("]")||e.has(o))continue;let i=a;if(/^[\s\[\]]+$/.test(a))i="";else{const s=r.nextSibling instanceof Element?r.nextSibling:null,l=r.previousSibling instanceof Element?r.previousSibling:null;s&&(s.tagName==="A"||s.querySelector("a"))&&(i=i.replace(/\s*\[\s*$/," ")),l&&(l.tagName==="A"||l.querySelector("a"))&&(i=i.replace(/^\s*\]\s*/," "))}i!==a&&(e.set(o,a),o.nodeValue=i)}return()=>{for(const[n,r]of e)n.nodeValue=r;e.clear()}}function lk(e){for(let t=e.length-1;t>=0;t-=1){const n=e[t];if(!n||!n.wrapper.isConnected)continue;const r=n.wrapper.nextSibling;for(const o of n.children)n.parent.insertBefore(o,r??n.anchor);n.wrapper.remove()}}function ck(){const t=Array.from(document.querySelectorAll("#outer form")).find(o=>o.querySelector("h2")!==null)??document.querySelector("#outer > div > form")??document.querySelector("#outer");if(!t)return()=>{};if(t.querySelector(".ehx-uconfig-group"))return()=>{};const n=[],r=Array.from(t.children).filter(o=>o.tagName==="H2");for(const o of r){if(!o.parentNode||o.parentNode!==t)continue;const a=[o];let i=0,s=o.nextSibling;for(;s;){if(s.nodeType===Node.ELEMENT_NODE){const u=s;if(u.tagName==="A"&&u.hasAttribute("name")){a.push(u),s=s.nextSibling;continue}if(u.classList.contains("optouter")){a.push(u),i+=1,s=s.nextSibling;continue}break}if(s.nodeType===Node.TEXT_NODE&&!s.nodeValue?.trim()){s=s.nextSibling;continue}break}if(a.length<=1&&i===0)continue;const l=document.createElement("section");l.className="ehx-uconfig-group";const c=o;t.insertBefore(l,c);for(const u of a)l.appendChild(u);n.push({wrapper:l,parent:t,children:a,anchor:l.nextSibling})}return()=>lk(n)}function dk(){const e=[],t=r=>{e.push({el:r,width:r.style.width,float:r.style.float,padding:r.style.padding,height:r.style.height}),r.style.width="",r.style.float="",r.style.padding="",r.style.height=""},n=document.querySelector(".ido > .nosel");if(n){t(n);const r=n.querySelectorAll(".fp, .fps");for(const o of r){t(o);for(const a of Array.from(o.children))a instanceof HTMLElement&&!a.classList.contains("i")&&t(a)}}return()=>{for(let r=e.length-1;r>=0;r-=1){const o=e[r];o&&(o.el.style.width=o.width,o.el.style.float=o.float,o.el.style.padding=o.padding,o.el.style.height=o.height)}}}const uk='<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="17 8 12 3 7 8"/><line x1="12" y1="3" x2="12" y2="15"/></svg>';function pk(){const e=document.getElementById("fsdiv");if(!e)return()=>{};let t=null,n=null;const r=()=>{t&&(URL.revokeObjectURL(t),t=null)},o=()=>{const i=e.querySelector("form");if(!i||i.hasAttribute("data-ehx-fs-enhanced"))return;const s=i.querySelector('input[type="file"][name="sfile"]'),l=i.querySelector('input[type="submit"]');if(!s||!l)return;i.setAttribute("data-ehx-fs-enhanced","1");const c=[],u=[],d=i.querySelector(".searchadv");for(const C of Array.from(i.children))C instanceof HTMLElement&&C!==d&&(c.push({el:C,prev:C.getAttribute("data-ehx-replaced")}),C.setAttribute("data-ehx-replaced","1"));const p=document.createElement("div");p.className="ehx-fs-dropzone",p.tabIndex=0;const m=document.createElement("div");m.className="ehx-fs-icon",m.innerHTML=uk;const _=document.createElement("div");_.className="ehx-fs-copy";const x=document.createElement("div");x.className="ehx-fs-title",x.textContent="Drop image, paste (Ctrl+V), or click to browse";const f=document.createElement("div");f.className="ehx-fs-sub",f.textContent="Exact & similarity lookup across public galleries",_.appendChild(x),_.appendChild(f),p.appendChild(m),p.appendChild(_),s.parentNode&&(u.push({el:s,parent:s.parentNode,next:s.nextSibling}),s.classList.add("ehx-fs-native-input"),p.appendChild(s));const v=document.createElement("div");v.className="ehx-fs-side",d&&d.parentNode&&(u.push({el:d,parent:d.parentNode,next:d.nextSibling}),v.appendChild(d)),l.parentNode&&(u.push({el:l,parent:l.parentNode,next:l.nextSibling}),v.appendChild(l)),i.appendChild(p),i.appendChild(v);const y=C=>{try{const R=new DataTransfer;R.items.add(C),s.files=R.files}catch{}const T=Math.max(1,Math.round(C.size/1024));if(x.textContent=`${C.name||"clipboard-image"} (${T} KB)`,f.textContent="Ready — click File Search or drop another image to replace",C.type.startsWith("image/")){r(),t=URL.createObjectURL(C);const R=document.createElement("img");R.src=t,R.alt="",m.textContent="",m.appendChild(R)}},b=()=>{const C=s.files?.[0];C&&y(C)},g=C=>{(C.key==="Enter"||C.key===" ")&&(C.preventDefault(),s.click())},k=C=>{C.preventDefault(),p.setAttribute("data-drag","1")},S=C=>{C.preventDefault(),p.setAttribute("data-drag","1")},A=C=>{C.target===p&&p.removeAttribute("data-drag")},L=C=>{C.preventDefault(),p.removeAttribute("data-drag");const T=C.dataTransfer?.files?.[0];T&&y(T)},E=C=>{if(e.offsetParent===null)return;const T=C.clipboardData?.items;if(T){for(const R of Array.from(T))if(R.type.startsWith("image/")){const q=R.getAsFile();if(q){C.preventDefault(),y(q);break}}}};p.addEventListener("keydown",g),p.addEventListener("dragenter",k),p.addEventListener("dragover",S),p.addEventListener("dragleave",A),p.addEventListener("drop",L),s.addEventListener("change",b),document.addEventListener("paste",E),n=()=>{r(),p.removeEventListener("keydown",g),p.removeEventListener("dragenter",k),p.removeEventListener("dragover",S),p.removeEventListener("dragleave",A),p.removeEventListener("drop",L),s.removeEventListener("change",b),document.removeEventListener("paste",E),s.classList.remove("ehx-fs-native-input");for(let C=u.length-1;C>=0;C-=1){const T=u[C];T&&(T.next&&T.next.parentNode===T.parent?T.parent.insertBefore(T.el,T.next):T.parent.appendChild(T.el))}for(const C of c)C.prev===null?C.el.removeAttribute("data-ehx-replaced"):C.el.setAttribute("data-ehx-replaced",C.prev);p.remove(),v.remove(),i.removeAttribute("data-ehx-fs-enhanced")}};o();const a=new MutationObserver(()=>o());return a.observe(e,{childList:!0,subtree:!0}),()=>{a.disconnect(),n?.(),n=null}}function lm(e){const t=[];if(t.push(S0(),h0(),Jv()),t.push(t0(e==="galleryDetail")),t.push(Vu(document,new URL(location.href))),location.pathname==="/bounty_post.php"&&t.push(Uv()),e==="galleryDetail"){const n=document.querySelector('body > div:has(> h1):has(> p > a[href*="nw=session"])');n&&(n.classList.add("ehx-content-warning"),t.push(()=>n.classList.remove("ehx-content-warning")))}t.push(sk());for(const n of document.querySelectorAll(".itg"))t.push(sm(n));return e==="galleryList"&&t.push(pk()),e==="uconfig"&&t.push(ck()),e==="galleryDetail"&&t.push(Ju(),jv()),e==="favorites"&&t.push(dk()),e==="reader"&&t.push(K1()),()=>{for(let n=t.length-1;n>=0;n-=1)t[n]?.()}}const tc="data-ehx-select-bound",cm="data-ehx-select-menu",hk='<svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m6 9 6 6 6-6"/></svg>',mk='<svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5"/></svg>',nc={m:{hint:"Compact table rows",svg:'<svg viewBox="0 0 32 22" width="32" height="22" fill="currentColor" aria-hidden="true"><rect x="2" y="3" width="28" height="2" rx="1"/><rect x="2" y="7.5" width="28" height="2" rx="1" opacity=".75"/><rect x="2" y="12" width="28" height="2" rx="1" opacity=".75"/><rect x="2" y="16.5" width="28" height="2" rx="1" opacity=".75"/></svg>'},p:{hint:"Rows with key tags",svg:'<svg viewBox="0 0 32 22" width="32" height="22" fill="currentColor" aria-hidden="true"><rect x="2" y="3" width="18" height="2.5" rx="1"/><rect x="22" y="3" width="4" height="2.5" rx="1" opacity=".6"/><rect x="27" y="3" width="3" height="2.5" rx="1" opacity=".6"/><rect x="2" y="9.5" width="16" height="2.5" rx="1"/><rect x="20" y="9.5" width="5" height="2.5" rx="1" opacity=".6"/><rect x="26" y="9.5" width="4" height="2.5" rx="1" opacity=".6"/><rect x="2" y="16" width="19" height="2.5" rx="1"/><rect x="23" y="16" width="4" height="2.5" rx="1" opacity=".6"/><rect x="28" y="16" width="2" height="2.5" rx="1" opacity=".6"/></svg>'},l:{hint:"Category, title & tags",svg:'<svg viewBox="0 0 32 22" width="32" height="22" fill="currentColor" aria-hidden="true"><rect x="2" y="2.5" width="5" height="4" rx="1"/><rect x="8.5" y="2.5" width="14" height="2" rx="1"/><rect x="8.5" y="5.2" width="8" height="1.3" rx="0.6" opacity=".6"/><rect x="2" y="9" width="5" height="4" rx="1"/><rect x="8.5" y="9" width="16" height="2" rx="1"/><rect x="8.5" y="11.7" width="10" height="1.3" rx="0.6" opacity=".6"/><rect x="2" y="15.5" width="5" height="4" rx="1"/><rect x="8.5" y="15.5" width="12" height="2" rx="1"/><rect x="8.5" y="18.2" width="9" height="1.3" rx="0.6" opacity=".6"/></svg>'},e:{hint:"Large cover + all tags",svg:'<svg viewBox="0 0 32 22" width="32" height="22" fill="currentColor" aria-hidden="true"><rect x="2" y="2" width="7" height="8" rx="1"/><rect x="11" y="2.5" width="19" height="2" rx="1"/><rect x="11" y="5.6" width="12" height="1.5" rx="0.7" opacity=".65"/><rect x="11" y="8.2" width="15" height="1.5" rx="0.7" opacity=".5"/><rect x="2" y="12" width="7" height="8" rx="1"/><rect x="11" y="12.5" width="17" height="2" rx="1"/><rect x="11" y="15.6" width="14" height="1.5" rx="0.7" opacity=".65"/><rect x="11" y="18.2" width="10" height="1.5" rx="0.7" opacity=".5"/></svg>'},t:{hint:"Thumbnail card grid",svg:'<svg viewBox="0 0 32 22" width="32" height="22" fill="currentColor" aria-hidden="true"><rect x="2" y="2" width="8" height="8" rx="1"/><rect x="12" y="2" width="8" height="8" rx="1"/><rect x="22" y="2" width="8" height="8" rx="1"/><rect x="2" y="12" width="8" height="8" rx="1"/><rect x="12" y="12" width="8" height="8" rx="1"/><rect x="22" y="12" width="8" height="8" rx="1"/></svg>'}};function rc(e){if(!e)return null;const t=e.value.trim().toLowerCase();if(t==="m"||t==="p"||t==="l"||t==="e"||t==="t")return t;const n=(e.textContent??"").trim().toLowerCase();return n==="minimal"?"m":n==="minimal+"?"p":n==="compact"?"l":n==="extended"?"e":n==="thumbnail"?"t":null}function fk(e){if((e.getAttribute("onchange")??"").includes("inline_set=dm_"))return!0;if(e.options.length<4||e.options.length>6)return!1;let n=0;for(const r of Array.from(e.options))rc(r)&&(n+=1);return n>=4}function gk(e){const t=e.options[e.selectedIndex];return t?t.textContent?.trim()||t.label||t.value:""}function dm(){const e=new Map;let t=null,n=null,r=null,o=-1;const a=()=>{t&&(t.remove(),t=null),r&&r.setAttribute("aria-expanded","false"),n=null,r=null,o=-1},i=f=>{if(f.labelSpan.textContent=gk(f.select),f.trigger.disabled=f.select.disabled,f.previewSpan&&f.isDisplayMode){const v=rc(f.select.options[f.select.selectedIndex]);f.previewSpan.innerHTML=v?nc[v].svg:"",f.previewSpan.style.display=v?"inline-flex":"none"}},s=(f,v)=>{const y=v.getBoundingClientRect(),b=window.innerWidth,g=window.innerHeight,k=8,S=4,A=Math.min(b-k*2,Math.max(y.width,f.querySelector("input")?220:160));f.style.minWidth=`${Math.round(A)}px`,f.style.maxWidth=`${Math.min(360,b-k*2)}px`;const L=Math.min(Math.max(f.offsetWidth,A),b-k*2),E=Math.max(k,Math.min(y.left,b-L-k));f.style.left=`${Math.round(E)}px`;const C=Math.max(0,g-y.bottom-S-k),T=Math.max(0,y.top-S-k);C<180&&T>C?(f.style.maxHeight=`${Math.min(320,Math.max(80,T))}px`,f.style.top="",f.style.bottom=`${Math.round(g-y.top+S)}px`):(f.style.maxHeight=`${Math.min(320,Math.max(80,C))}px`,f.style.bottom="",f.style.top=`${Math.round(y.bottom+S)}px`)},l=f=>{Array.from(f.querySelectorAll(".ehx-select-option:not(:disabled):not([hidden])")).forEach((y,b)=>{const g=b===o;y.dataset.active=g?"1":"0",g&&y.scrollIntoView({block:"nearest"})})},c=f=>{if(f.select.disabled)return;if(n===f.select){a();return}a();const v=document.createElement("div");v.className="ehx-select-menu",v.setAttribute(cm,"1"),v.setAttribute("role","listbox");const y=(k,S)=>{const A=document.createElement("button");A.type="button",A.className="ehx-select-option",A.setAttribute("role","option"),A.disabled=k.disabled;const L=S===f.select.selectedIndex;A.dataset.selected=L?"1":"0",A.setAttribute("aria-selected",String(L));const E=f.isDisplayMode?rc(k):null;if(E){const C=document.createElement("span");C.className="ehx-select-preview",C.innerHTML=nc[E].svg,A.appendChild(C);const T=document.createElement("span");T.className="ehx-select-opt-main";const R=document.createElement("span");R.textContent=k.textContent?.trim()||k.label||k.value;const q=document.createElement("span");q.className="ehx-select-opt-hint",q.textContent=nc[E].hint,T.appendChild(R),T.appendChild(q),A.appendChild(T)}else{const C=document.createElement("span");C.textContent=k.textContent?.trim()||k.label||k.value,A.appendChild(C)}if(L){const C=document.createElement("span");C.className="ehx-select-check",C.innerHTML=mk,A.appendChild(C)}A.addEventListener("click",C=>{if(C.preventDefault(),C.stopPropagation(),k.disabled)return;const T=f.select.selectedIndex!==S;f.select.selectedIndex=S,i(f);const R=f.trigger;a(),R.focus(),T&&f.select.dispatchEvent(new Event("change",{bubbles:!0}))}),v.appendChild(A)};let b=0;for(const k of Array.from(f.select.children))if(k instanceof HTMLOptGroupElement){const S=document.createElement("div");S.className="ehx-select-group",S.textContent=k.label,v.appendChild(S);for(const A of Array.from(k.children))A instanceof HTMLOptionElement&&y(A,b++)}else k instanceof HTMLOptionElement&&y(k,b++);if(f.select.id==="langtag"){const k=tt()==="ru",S=document.createElement("input");S.type="search",S.className="ehx-select-search",S.placeholder=k?"Поиск языка":"Search languages",S.setAttribute("aria-label",S.placeholder);const A=document.createElement("div");A.className="ehx-select-empty",A.setAttribute("role","status"),A.textContent=k?"Язык не найден":"No languages found",A.hidden=!0;const L=Array.from(v.children);S.addEventListener("input",()=>{const E=S.value.trim().toLowerCase();let C=null,T=0;for(const R of L)R.classList.contains("ehx-select-group")?(C=R,C.hidden=!0):(R.hidden=!R.textContent?.toLowerCase().includes(E),R.hidden||(C&&(C.hidden=!1),R.matches(":disabled")||T++));A.hidden=T>0,v.scrollTop=0,o=T?0:-1,l(v)}),S.addEventListener("keydown",E=>{E.isComposing||(E.key==="Tab"?(a(),f.trigger.focus()):["Escape","ArrowDown","ArrowUp","Enter"].includes(E.key)&&(E.preventDefault(),d(E,f.trigger)))}),v.prepend(S),v.append(A)}document.body.appendChild(v),t=v,n=f.select,r=f.trigger,f.trigger.setAttribute("aria-expanded","true"),s(v,f.trigger),o=Array.from(v.querySelectorAll(".ehx-select-option:not(:disabled)")).findIndex(k=>k.dataset.selected==="1"),l(v),v.querySelector("input")?.focus({preventScroll:!0})},u=f=>{if(e.has(f)||f.hasAttribute(tc)||f.closest("#ehx-root")||f.multiple||f.size>1||!f.parentNode)return;const v=fk(f),y=document.createElement("button");y.type="button",y.className="ehx-select-trigger",y.setAttribute("aria-haspopup","listbox"),y.setAttribute("aria-expanded","false");let b=null;v&&(b=document.createElement("span"),b.className="ehx-select-preview ehx-select-preview--sm",y.appendChild(b));const g=document.createElement("span");g.className="ehx-select-label";const k=document.createElement("span");k.className="ehx-select-chevron",k.innerHTML=hk,y.appendChild(g),y.appendChild(k);const S=f.style.display,A={select:f,trigger:y,labelSpan:g,previewSpan:b,prevDisplay:S,isDisplayMode:v};i(A),f.setAttribute(tc,"1"),f.style.display="none",f.insertAdjacentElement("afterend",y),y.addEventListener("click",L=>{L.preventDefault(),L.stopPropagation(),c(A)}),y.addEventListener("keydown",L=>{if((L.key==="Enter"||L.key===" "||L.key==="ArrowDown"||L.key==="ArrowUp")&&n!==f){L.preventDefault(),c(A);return}n!==f||!t||d(L,y)}),f.addEventListener("change",()=>i(A)),e.set(f,A)};function d(f,v){if(!t)return;const y=Array.from(t.querySelectorAll(".ehx-select-option:not(:disabled):not([hidden])"));if(f.key==="Escape")f.preventDefault(),a(),v.focus();else if(y.length)f.key==="ArrowDown"?(f.preventDefault(),o=(o+1)%y.length,l(t)):f.key==="ArrowUp"?(f.preventDefault(),o=o<=0?y.length-1:o-1,l(t)):f.key==="Enter"&&o>=0&&(f.preventDefault(),y[o]?.click());else return}const p=(f=document)=>{const v=f.querySelectorAll("select");for(const y of Array.from(v))u(y)},m=f=>{if(!t)return;const v=f.target;v&&(t.contains(v)||r?.contains(v)||a())},_=f=>{t&&(f.type==="scroll"&&f.target instanceof Node&&t.contains(f.target)||a())},x=new MutationObserver(f=>{for(const v of f)for(const y of Array.from(v.addedNodes))y instanceof Element&&(y.closest("#ehx-root")||y.hasAttribute(cm)||(y instanceof HTMLSelectElement?u(y):y.querySelector?.("select")&&p(y)))});return p(),document.addEventListener("mousedown",m,!0),window.addEventListener("resize",_,{passive:!0}),window.addEventListener("scroll",_,{passive:!0,capture:!0}),document.body&&x.observe(document.body,{childList:!0,subtree:!0}),()=>{x.disconnect(),a(),document.removeEventListener("mousedown",m,!0),window.removeEventListener("resize",_),window.removeEventListener("scroll",_,!0);for(const f of e.values())f.trigger.remove(),f.select.style.display=f.prevDisplay,f.select.removeAttribute(tc);e.clear()}}const xk=/(?:^|[^a-f0-9])([a-f0-9]{40})(?:[^a-f0-9]|$)/i,um=/https?:\/\/[^\s<>"'`]+/gi;function vi(e){if(!e)return null;const n=e.match(xk)?.[1];return n?`magnet:?xt=urn:btih:${n.toLowerCase()}`:null}function pm(e,t){if(!Number.isFinite(e)||!Number.isFinite(t)||t<=0||e<0)return null;const n=Math.round(e/t*1e3)/1e3;let r;return n>=10?r="masterwork":n>=5?r="excellent":n>=2.5?r="good":n>=1?r="average":r="low",{ratio:n,tier:r}}function hm(e){return e?e.split(",").map(t=>t.trim().toLowerCase()).filter(Boolean):[]}function bk(e,t,n,r){const o=hm(n);if(o.length>0){const i=e.trim().toLowerCase();if(i&&o.includes(i))return!0}const a=hm(r);if(a.length>0){const i=t.toLowerCase();if(a.some(s=>i.includes(s)))return!0}return!1}function _k(e){let t=e,n="";for(;t.length>0;){const r=t[t.length-1];if(r==="."||r===","||r===";"||r===":"||r==="!"||r==="?"){n=r+n,t=t.slice(0,-1);continue}if(r===")"){const o=(t.match(/\(/g)??[]).length;if((t.match(/\)/g)??[]).length>o){n=r+n,t=t.slice(0,-1);continue}}break}return{clean:t,trailing:n}}function vk(e){if(!e)return[];const t=[];let n=0;um.lastIndex=0;let r;for(;(r=um.exec(e))!==null;){const o=r[0],a=r.index;a>n&&t.push({type:"text",value:e.slice(n,a)});const{clean:i,trailing:s}=_k(o);i.length>0&&/^https?:\/\/.+/.test(i)?(t.push({type:"url",value:i}),s&&t.push({type:"text",value:s})):t.push({type:"text",value:o}),n=a+o.length}return n<e.length&&t.push({type:"text",value:e.slice(n)}),t}const yk=["/home.php","/stats.php","/hentaiathome.php","/bitcoin.php","/hathperks.php","/exchange.php","/logs.php","/bounty.php","/toplist.php","/news.php"];function wk(e,t){const n=t==="exhentai"?"exhentai.org":"e-hentai.org";try{const r=new URL(e);return t==="exhentai"&&yk.some(o=>r.pathname.toLowerCase().startsWith(o))?`https://${n}/`:(r.protocol="https:",r.host=n,r.toString())}catch{return`https://${n}/`}}const ea="gallery.enhancer",mm="settings",fm={quickFavorite:!0,betterPopups:!0,copyMagnet:!0,quickSingleTorrent:!1,torrentTableActions:!0,japaneseTabTitle:!0,thumbHoverPreview:!1,hoverPreviewDelayMs:600,commentUrlLinks:!0,commentHideUsers:"",commentHideKeywords:"",alternativeRating:!0,jumpButtons:!0,openInNewTab:!1,improvedNavBar:!0,collectDawnReward:!0,keyboardNav:!0,mpvEnhancer:!0,galleryTagSearch:!0};function gm(e){return typeof e!="number"||!Number.isFinite(e)?fm.hoverPreviewDelayMs:Math.max(0,Math.min(5e3,Math.round(e)))}function Ke(e,t){return typeof e=="boolean"?e:t}function yi(e,t){return typeof e=="string"?e:t}function wi(){const e=Ht(ea,mm,{}),t=fm;return{quickFavorite:Ke(e?.quickFavorite,t.quickFavorite),betterPopups:Ke(e?.betterPopups,t.betterPopups),copyMagnet:Ke(e?.copyMagnet,t.copyMagnet),quickSingleTorrent:Ke(e?.quickSingleTorrent,t.quickSingleTorrent),torrentTableActions:Ke(e?.torrentTableActions,t.torrentTableActions),japaneseTabTitle:Ke(e?.japaneseTabTitle,t.japaneseTabTitle),thumbHoverPreview:Ke(e?.thumbHoverPreview,t.thumbHoverPreview),hoverPreviewDelayMs:gm(e?.hoverPreviewDelayMs),commentUrlLinks:Ke(e?.commentUrlLinks,t.commentUrlLinks),commentHideUsers:yi(e?.commentHideUsers,t.commentHideUsers),commentHideKeywords:yi(e?.commentHideKeywords,t.commentHideKeywords),alternativeRating:Ke(e?.alternativeRating,t.alternativeRating),jumpButtons:Ke(e?.jumpButtons,t.jumpButtons),openInNewTab:Ke(e?.openInNewTab,t.openInNewTab),improvedNavBar:Ke(e?.improvedNavBar,t.improvedNavBar),collectDawnReward:Ke(e?.collectDawnReward,t.collectDawnReward),keyboardNav:Ke(e?.keyboardNav,t.keyboardNav),mpvEnhancer:Ke(e?.mpvEnhancer,t.mpvEnhancer),galleryTagSearch:Ke(e?.galleryTagSearch,t.galleryTagSearch)}}function ta(e){const t=wi(),n={quickFavorite:Ke(e.quickFavorite,t.quickFavorite),betterPopups:Ke(e.betterPopups,t.betterPopups),copyMagnet:Ke(e.copyMagnet,t.copyMagnet),quickSingleTorrent:Ke(e.quickSingleTorrent,t.quickSingleTorrent),torrentTableActions:Ke(e.torrentTableActions,t.torrentTableActions),japaneseTabTitle:Ke(e.japaneseTabTitle,t.japaneseTabTitle),thumbHoverPreview:Ke(e.thumbHoverPreview,t.thumbHoverPreview),hoverPreviewDelayMs:e.hoverPreviewDelayMs!==void 0?gm(e.hoverPreviewDelayMs):t.hoverPreviewDelayMs,commentUrlLinks:Ke(e.commentUrlLinks,t.commentUrlLinks),commentHideUsers:yi(e.commentHideUsers,t.commentHideUsers),commentHideKeywords:yi(e.commentHideKeywords,t.commentHideKeywords),alternativeRating:Ke(e.alternativeRating,t.alternativeRating),jumpButtons:Ke(e.jumpButtons,t.jumpButtons),openInNewTab:Ke(e.openInNewTab,t.openInNewTab),improvedNavBar:Ke(e.improvedNavBar,t.improvedNavBar),collectDawnReward:Ke(e.collectDawnReward,t.collectDawnReward),keyboardNav:Ke(e.keyboardNav,t.keyboardNav),mpvEnhancer:Ke(e.mpvEnhancer,t.mpvEnhancer),galleryTagSearch:Ke(e.galleryTagSearch,t.galleryTagSearch)};return Bt(ea,mm,n),n}const xm="data-ehx-replaced";function bm(e){if(!e)return Number.NaN;const t=e.replace(/[^\d]/g,"");return t?Number.parseInt(t,10):Number.NaN}function kk(e){switch(e){case"masterwork":return h("enh.tierMasterwork");case"excellent":return h("enh.tierExcellent");case"good":return h("enh.tierGood");case"average":return h("enh.tierAverage");case"low":return h("enh.tierLow")}}function Pk(){const e=document.querySelector("#gd1 > div");return e?(e.style.backgroundImage||e.style.background||"").match(/url\(["']?([^"')]+)["']?\)/)?.[1]??null:null}function Sk(e){const t=e.trim(),n=t.match(/\d+(?:\.\d+)?/);return n?n[0]:t}function Ck(e){const t=e?.querySelector("#fav > div.i, #fav .i");if(!t||t.style.visibility==="hidden"||t.style.display==="none")return null;const r=(t.style.backgroundPosition||"").match(/-?\d+(?:\.\d+)?px\s+(-?\d+(?:\.\d+)?)px/);if(!r?.[1])return null;const o=Number.parseFloat(r[1]);if(!Number.isFinite(o))return null;const a=Math.round((-o-2)/19);return a<0||a>=Ja.length?null:Ja[a]??null}function Ek(e,t,n){const r=document.createElement("section");r.className="ehx-hero";const o=document.createElement("div");o.className="ehx-hero-cover";const a=Pk(),i=document.getElementById("gn")?.textContent?.trim()??"";if(a){const B=document.createElement("img");B.className="ehx-hero-cover-img",B.src=a,B.alt=i;let N=null;B.addEventListener("click",()=>{N||(N=iu({items:[{src:a,alt:i}],controls:["zoom","rotate","fullscreen"],closeOnBackdrop:!0})),N.open(0,{from:B})}),n.push(()=>{N?.isOpen()&&N.close(),N=null}),o.appendChild(B)}r.appendChild(o);const s=document.createElement("div");s.className="ehx-hero-main";const l=document.createElement("div");l.className="ehx-hero-head";const c=document.createElement("h1");c.className="ehx-hero-title",c.textContent=document.getElementById("gn")?.textContent?.trim()??"",l.appendChild(c);const u=document.getElementById("gj")?.textContent?.trim()??"";if(u){const B=document.createElement("p");B.className="ehx-hero-jp",B.textContent=u,l.appendChild(B)}const d=document.createElement("div");d.className="ehx-hero-head-meta";const p=document.querySelector("#gdc .cs, #gdc .cn, #gdc > div");p&&d.appendChild(p.cloneNode(!0));const m=document.querySelector("#gdn a");if(m){const B=document.createElement("span");B.className="ehx-hero-uploader";const N=document.createElement("span");N.className="ehx-hero-uploader-k",N.textContent="by",B.appendChild(N),B.appendChild(m.cloneNode(!0)),d.appendChild(B)}else{const B=document.getElementById("gdn")?.textContent?.trim()??"";if(B){const N=document.createElement("span");N.className="ehx-hero-uploader";const ae=document.createElement("span");ae.className="ehx-hero-uploader-k",ae.textContent="by";const P=document.createElement("span");P.textContent=B,N.appendChild(ae),N.appendChild(P),d.appendChild(N)}}d.childNodes.length>0&&l.appendChild(d),s.appendChild(l);const _=document.createElement("div");_.className="ehx-hero-actions";const x=document.getElementById("gdf"),f=document.getElementById("favoritelink");if(f){const B=document.createElement("button");B.type="button",B.className="ehx-hero-btn ehx-hero-btn--fav";const N=document.createElement("span");N.className="ehx-hero-fav-dot",N.style.display="none";const ae=document.createElement("span");ae.className="ehx-hero-fav-label",B.appendChild(N),B.appendChild(ae);const P=()=>{ae.textContent=f.textContent?.trim()??"";const $=Ck(x);$?(N.style.display="inline-block",N.style.backgroundColor=$):N.style.display="none"};P(),B.addEventListener("click",()=>{f.click()});const O=new MutationObserver(P);O.observe(x??f,{childList:!0,characterData:!0,attributes:!0,subtree:!0}),t.push(O),_.appendChild(B)}const v=document.getElementById("rating_label"),y=document.getElementById("rating_count"),b=Array.from(document.querySelectorAll('map[name="rating"] area'));if(v||y){const B=document.createElement("div");B.className="ehx-hero-rating";let N=0;const ae=D=>{const Z=D.match(/(\d+(?:\.\d+)?)/),ne=Z?.[1]?Number.parseFloat(Z[1]):0;return Number.isFinite(ne)?Math.max(0,Math.min(5,ne)):0};let P=null;const O=[],$=D=>{for(let Z=0;Z<O.length;Z+=1){const ne=O[Z];if(!ne)continue;const oe=Math.max(0,Math.min(1,D-Z));ne.style.setProperty("--ehx-star-pct",`${Math.round(oe*100)}%`)}};if(b.length>=10){P=document.createElement("div"),P.className="ehx-hero-stars",P.setAttribute("role","group"),P.setAttribute("aria-label","Rate gallery");for(let D=0;D<5;D+=1){const Z=document.createElement("span");Z.className="ehx-hero-star",Z.textContent="★";const ne=document.createElement("button");ne.type="button",ne.className="ehx-hero-star-half ehx-hero-star-half--l";const oe=D*2+1;ne.ariaLabel=`${(oe/2).toFixed(1)} stars`,ne.addEventListener("mouseenter",()=>$(oe/2)),ne.addEventListener("click",()=>{b[oe-1]?.click()});const ce=document.createElement("button");ce.type="button",ce.className="ehx-hero-star-half ehx-hero-star-half--r";const Ne=D*2+2;ce.ariaLabel=`${(Ne/2).toFixed(1)} stars`,ce.addEventListener("mouseenter",()=>$(Ne/2)),ce.addEventListener("click",()=>{b[Ne-1]?.click()}),Z.appendChild(ne),Z.appendChild(ce),P.appendChild(Z),O.push(Z)}P.addEventListener("mouseleave",()=>$(N)),B.appendChild(P)}const W=document.createElement("span");W.className="ehx-hero-rating-val",B.appendChild(W);const H=document.createElement("span");H.className="ehx-hero-rating-count",B.appendChild(H);const re=()=>{const D=v?.textContent?.trim()??"";if(D){const ne=Sk(D);W.textContent=ne;const oe=ae(ne);(oe>0||/not yet rated/i.test(D))&&(N=oe,$(N))}const Z=y?.textContent?.trim()??"";H.textContent=Z?`(${Z})`:""};re();const z=new MutationObserver(re);if(v&&z.observe(v,{childList:!0,characterData:!0,subtree:!0}),y&&z.observe(y,{childList:!0,characterData:!0,subtree:!0}),t.push(z),wi().alternativeRating){const D=bm(document.getElementById("favcount")?.textContent),Z=bm(y?.textContent),ne=pm(D,Z);if(ne){const oe=ne.ratio.toFixed(ne.ratio>=10?1:2),ce=document.createElement("span");ce.className=`ehx-hero-rating-badge ehx-hero-rating-badge--${ne.tier}`,ce.textContent=`${kk(ne.tier)} · ${oe}x`,ce.title=`Favs / Ratings = ${D} / ${Z} (${oe})`,B.appendChild(ce)}}_.appendChild(B)}const g=document.querySelectorAll("#gd5 p.g2 a, #gd5 p.g3 a");if(g.length>0){const B=document.createElement("div");B.className="ehx-hero-action-links";const N=document.createElement("div");N.className="ehx-hero-mod-links";for(const ae of g){const P=ae.textContent?.trim()??"";if(!P)continue;const O=/archive/i.test(P),$=/torrent/i.test(P),W=/report/i.test(P),H=/expunge/i.test(P),re=/rename/i.test(P),z=O?"Archive":$?P.replace(/Torrent Download/i,"Torrents").trim():W?"Report":H?"Expunge":re?"Rename":P,D=document.createElement("button");D.type="button";const Z=O||$;O?D.className="ehx-hero-btn ehx-hero-btn--archive":$?D.className=/\(0\)/.test(P)?"ehx-hero-btn ehx-hero-btn--torrent ehx-hero-btn--muted":"ehx-hero-btn ehx-hero-btn--torrent":W||H?D.className="ehx-hero-btn ehx-hero-btn--ghost ehx-hero-btn--danger":D.className="ehx-hero-btn ehx-hero-btn--ghost",D.textContent=z,D.title=P,D.addEventListener("click",()=>{ae.click()}),Z?B.appendChild(D):N.appendChild(D)}B.childNodes.length>0&&_.appendChild(B),N.childNodes.length>0&&_.appendChild(N)}_.childNodes.length>0&&s.appendChild(_);const k=document.querySelectorAll("#gdd tr");if(k.length>0){const B=document.createElement("div");B.className="ehx-hero-meta";for(const N of k){const ae=N.querySelector("td.gdt1"),P=N.querySelector("td.gdt2");if(!ae||!P)continue;const O=(ae.textContent??"").trim().replace(/:+$/,"");if(!O||O.toLowerCase()==="visible")continue;const $=P.querySelector("a"),W=(P.textContent??"").trim();if(!$&&!W)continue;const H=document.createElement("span");H.className="ehx-hero-chip";const re=document.createElement("span");re.className="ehx-hero-chip-k",re.textContent=O;const z=document.createElement("span");z.className="ehx-hero-chip-v",$?z.appendChild($.cloneNode(!0)):z.textContent=W,H.appendChild(re),H.appendChild(z),B.appendChild(H)}B.childNodes.length>0&&s.appendChild(B)}for(const B of["gd6","gd7"]){const N=document.getElementById(B),ae=N?.textContent?.trim()??"";if(!N||!ae)continue;const P=document.createElement("div");P.className="ehx-hero-notice";for(const O of Array.from(N.childNodes))P.appendChild(O.cloneNode(!0));s.appendChild(P)}const S=document.getElementById("taglist"),A=document.createElement("div");A.className="ehx-hero-tags";let L=null,E=null;const C=()=>{L?.remove(),L=null,E&&E.style.color!==""&&E.click(),E=null},T=B=>{if(!L)return;const N=B.target;N&&(L.contains(N)||N instanceof Element&&N.closest(".ehx-hero-tag"))||C()},R=B=>{B.key==="Escape"&&L&&C()};window.addEventListener("resize",C),document.addEventListener("click",T),document.addEventListener("keydown",R),n.push(()=>{C(),window.removeEventListener("resize",C),document.removeEventListener("click",T),document.removeEventListener("keydown",R)});const q=(B,N)=>{if(E===N&&L){C();return}C(),E=N,N.style.color===""&&N.click();const ae=document.createElement("div");ae.className="ehx-tag-popover";const P=document.createElement("a");P.className="ehx-tag-pop-btn",P.href=N.href,P.textContent="Search",P.addEventListener("click",()=>{C()}),ae.appendChild(P);const O=(D,Z,ne)=>{const oe=document.createElement("button");oe.type="button",oe.className=ne?`ehx-tag-pop-btn ${ne}`:"ehx-tag-pop-btn",oe.textContent=Z,oe.addEventListener("click",()=>{N.style.color===""&&N.click();const ce=document.querySelector(`#tagmenu_act ${D}`);ce&&ce.click(),C()}),ae.appendChild(oe)};O('a[onclick*="tag_vote_up"]',"+1","ehx-tag-pop-btn--up"),O('a[onclick*="tag_vote_down"]',"-1","ehx-tag-pop-btn--dn"),O('a[onclick*="tag_define"]',"Define");const $=document.createElement("button");$.type="button",$.className="ehx-tag-pop-btn",$.textContent=h("tag.copy"),$.addEventListener("click",async()=>{const D=B.getAttribute("data-ehx-ns")??"",Z=(B.textContent??"").replace(/[⧉✓]/g,"").trim(),ne=Wl({ns:D,name:Z});C();try{Qt(ne)||await navigator.clipboard.writeText(ne),we({title:`${h("tag.copied")}: ${ne}`,variant:"success",duration:1500})}catch{window.prompt(h("tag.copy"),ne)}}),ae.appendChild($);const W=document.createElement("button");W.type="button",W.className="ehx-tag-pop-btn",W.textContent="×",W.ariaLabel="Close",W.addEventListener("click",C),ae.appendChild(W);const H=B.parentElement;if(!H)return;H.appendChild(ae);const re=Math.max(0,Math.min(B.offsetLeft,H.clientWidth-ae.offsetWidth)),z=B.offsetTop+B.offsetHeight+4;ae.style.left=`${re}px`,ae.style.top=`${z}px`,L=ae},te=()=>{C(),A.textContent="";const B=document.querySelectorAll("#taglist tr");for(const N of B){const P=(N.querySelector("td.tc")?.textContent??"").trim().replace(/:+$/,""),O=N.querySelectorAll("td:not(.tc) a");if(O.length===0)continue;const $=document.createElement("div");$.className="ehx-hero-tagrow";const W=document.createElement("span");W.className="ehx-hero-tagns",W.textContent=P,$.appendChild(W);const H=document.createElement("div");H.className="ehx-hero-taglist";for(const re of O){const z=document.createElement("a");z.className="ehx-hero-tag",re.classList.contains("tup")&&z.classList.add("tup"),re.classList.contains("tdn")&&z.classList.add("tdn"),z.href=re.href,P&&z.setAttribute("data-ehx-ns",P),z.textContent=re.textContent?.trim()??"",(re.hasAttribute("onclick")||re.onclick)&&z.addEventListener("click",D=>{D.altKey||D.ctrlKey||D.metaKey||D.shiftKey||D.button!==0||(D.preventDefault(),D.stopPropagation(),q(z,re))}),H.appendChild(z)}$.appendChild(H),A.appendChild($)}A.style.display=A.childNodes.length>0?"":"none"};if(te(),n.push(sm(A)),s.appendChild(A),S){const B=new MutationObserver(te);B.observe(S,{childList:!0,subtree:!0}),t.push(B)}const V=document.getElementById("newtagfield");let j=null;if(V){j=document.createElement("form"),j.className="ehx-hero-tagform";const B=document.createElement("input");B.type="text",B.className="ehx-hero-taginput",B.placeholder=V.placeholder||"";const N=document.createElement("button");N.type="submit",N.className="ehx-hero-btn",N.textContent="Tag",j.addEventListener("submit",ae=>{ae.preventDefault(),V.value=B.value,B.value="";const P=document.getElementById("newtagbutton");P?P.click():V.form&&V.form.submit()}),j.appendChild(B),j.appendChild(N)}r.appendChild(s),j&&r.appendChild(j),e.parentNode?.insertBefore(r,e);const Q=()=>{const B=e.querySelector("#tagpopup");B&&B.parentElement!==r&&r.appendChild(B)};Q();const Y=new MutationObserver(Q);return Y.observe(e,{childList:!0,subtree:!0}),t.push(Y),r}function Ak(e,t){const n=document.createElement("div");n.className="ehx-gtoolbar";const r=e.querySelector("p.gpc")?.textContent?.trim()??"",o=document.createElement("span");o.className="ehx-gtoolbar-count",o.textContent=r,n.appendChild(o);const a=document.createElement("div");a.className="ehx-gtb-pages";const i=e.querySelectorAll("table.ptt td");for(const l of i){const c=l.querySelector("a"),u=l.textContent?.trim()??"";if(u)if(l.classList.contains("ptds")){const d=document.createElement("span");d.className="ehx-gtb-page ehx-gtb-page--active",d.textContent=u,a.appendChild(d)}else if(!c&&!l.classList.contains("ptdd")&&(l.hasAttribute("onclick")||typeof l.onclick=="function")){const d=document.createElement("button");d.type="button",d.className="ehx-gtb-page",d.textContent=u,d.addEventListener("click",()=>{l.click()}),a.appendChild(d)}else if(l.classList.contains("ptdd")||!c){const d=document.createElement("span");d.className="ehx-gtb-page ehx-gtb-page--disabled",d.textContent=u,a.appendChild(d)}else{const d=document.createElement("a");d.className="ehx-gtb-page",d.href=c.href,d.textContent=u,d.addEventListener("click",p=>{if(!(p.altKey||p.ctrlKey||p.metaKey||p.shiftKey||p.button!==0)){if(p.preventDefault(),jr(c.href)){To(c.href,{pushState:!0});return}c.click()}}),a.appendChild(d)}}n.appendChild(a);const s=document.createElement("div");if(s.className="ehx-gtoolbar-controls",t){const l=document.getElementById("gdt"),c=l?.classList.contains("gt200")?"200x":l?.classList.contains("gt100")?"100x":null,u=t.querySelectorAll(":scope > div");for(const d of u){const p=d.querySelectorAll(".tha, .ths, .thd");if(p.length===0)continue;const m=document.createElement("div");m.className="ehx-seg-track";const _=d.querySelector(".ths")!==null;for(const x of p){const f=x.textContent?.trim()??"",v=document.createElement("button");v.type="button",v.className="ehx-seg-btn",x.classList.contains("ths")||!_&&c&&f.toLowerCase()===c?v.classList.add("ehx-seg-btn--active"):x.classList.contains("thd")?(v.classList.add("ehx-seg-btn--disabled"),v.disabled=!0):v.addEventListener("click",()=>{x.click()}),v.textContent=f,m.appendChild(v)}s.appendChild(m)}}return n.appendChild(s),e.parentNode?.insertBefore(n,e),n}function _m(){if(document.querySelector(".ehx-hero"))return()=>{};const e=document.querySelector("div.gm:not(#cdiv)");if(!e)return()=>{};const t=[],n=[],r=[],o=l=>{t.push({node:l,prevDisplay:l.style.display}),l.setAttribute(xm,"1"),l.style.display="none"};o(e);const a=Ek(e,n,r);let i=null;const s=document.querySelector("div.gtb");if(s){o(s);const l=document.getElementById("gdo");l&&o(l),i=Ak(s,l)}return()=>{for(const l of r)l();r.length=0;for(const l of n)l.disconnect();n.length=0,a.remove(),i?.remove();for(const l of t)l.node.removeAttribute(xm),l.node.style.display=l.prevDisplay;t.length=0}}const oc=["zinc","slate","dark","midnight","dim","nord","dusk","forest","rose","coffee","sepia","paper"],vm=["theme","zinc","blue","violet","rose","amber","emerald","cyan"],ym=["sharp","small","default","round"],wm="ehx",km={id:"zinc",label:"Zinc",bg:"#09090b",surface:"#18181b",text:"#fafafa",accent:"#fafafa",mono:!0,secondary:"#27272a",border:"#27272a",muted:"#a1a1aa"},Lk={id:"slate",label:"Slate",bg:"#0f172a",surface:"#1e293b",text:"#f1f5f9",accent:"#38bdf8"},Tk=new Map(Ug.map(e=>[e.id,e]));function Mk(){const e={zinc:km,slate:Lk};for(const t of oc){if(t==="zinc"||t==="slate")continue;const n=Tk.get(t);n&&(e[t]={id:t,label:n.label,bg:n.bg,surface:n.surface,text:n.text,accent:n.accent})}return e}const Pm=Mk(),Sm={blue:ss.blue,violet:ss.violet,rose:"#f43f5e",amber:"#f59e0b",emerald:"#10b981",cyan:ss.cyan},Cm={sharp:"2px",small:"5px",default:"8px",round:"12px"},ac=(e,t,n)=>n>=100?e:n<=0?t:`color-mix(in srgb, ${e} ${n}%, ${t})`;function Em(e){return Pm[e]??km}function $k(e,t){return t==="theme"?e.mono?null:e.accent:t==="zinc"?null:Sm[t]??(e.mono?null:e.accent)}function Nk(e){const t=Em(e.preset),n=gd(t),r=t.secondary??Wn(t.surface,t.text,n?.1:.11),o=t.border??Wn(t.surface,t.text,n?.16:.13),a=t.muted??Wn(t.text,t.bg,.38),i=$k(t,e.accent),s=i??t.text,l=Wn(t.text,s,.18),c=i?Fg(i):t.surface,u=Cm[e.radius]??Cm.default,d=_g(n?"dark":"light",wm),p=yg(c,a,wm);return{...d,"--ehx-background":t.bg,"--ehx-foreground":t.text,"--ehx-layer-1":Wn(t.surface,t.bg,.28),"--ehx-layer-2":Wn(t.surface,l,n?.065:.055),"--ehx-layer-3":Wn(t.surface,l,n?.14:.105),"--ehx-card":t.surface,"--ehx-card-foreground":t.text,"--ehx-popover":t.surface,"--ehx-popover-foreground":t.text,"--ehx-primary":s,"--ehx-primary-foreground":c,"--ehx-secondary":r,"--ehx-secondary-foreground":t.text,"--ehx-muted":r,"--ehx-muted-foreground":a,"--ehx-accent":i?ac(s,r,14):Wn(r,t.text,n?.14:.1),"--ehx-accent-foreground":t.text,"--ehx-border":o,"--ehx-input":o,"--ehx-ring":i?s:ac(a,t.text,60),"--ehx-link":i?ac(s,t.text,n?75:55):n?"#7cb4ff":"#0a66c2","--ehx-radius":u,"--ehx-font":vg,...p}}const ic=':where(:not([data-theme="light"], .ehx-theme-light))';function zk(e,t){const n=Em(e.preset),r=Nk(e),o=gd(n)?"dark":"light",i=`${Object.entries(r).map(([s,l])=>`  ${s}: ${l};`).join(`
`)}
  color-scheme: ${o};`;return[`${t} {
${i}
}`,`${t} #ehx-root${ic},
${t} .ehx-scope${ic},
${t} .ehx-tokens${ic} {
${i}
}`].join(`

`)}const Ik=new Set(["media","supports","container","layer","document","-moz-document","starting-style"]);function ki(e,t){const n=e[t];let r=t+1;for(;r<e.length&&e[r]!==n;){if(e[r]==="\\")r++;else if(e[r]===`
`)break;r++}return r+1}function Rk(e){let t="",n=0;for(;n<e.length;){const r=e[n];if(r==='"'||r==="'"){const o=ki(e,n);t+=e.slice(n,o),n=o}else if(r==="/"&&e[n+1]==="*"){const o=e.indexOf("*/",n+2);n=o<0?e.length:o+2}else t+=r??"",n++}return t}function Dk(e,t){let n=0;for(let r=t;r<e.length;r++){const o=e[r];if(o==='"'||o==="'")r=ki(e,r)-1;else if(o==="("||o==="[")n++;else if(o===")"||o==="]")n=Math.max(0,n-1);else if(n===0&&(o==="{"||o===";"||o==="}"))return r}return e.length}function Ok(e,t){let n=0;for(let r=t;r<e.length;r++){const o=e[r];if(o==='"'||o==="'")r=ki(e,r)-1;else if(o==="{")n++;else if(o==="}"&&--n===0)return r+1}return e.length}function Bk(e){const t=[];let n=0,r="";for(let o=0;o<e.length;o++){const a=e[o];if(a==='"'||a==="'"){const i=ki(e,o);r+=e.slice(o,i),o=i-1;continue}a==="("||a==="["?n++:(a===")"||a==="]")&&(n=Math.max(0,n-1)),a===","&&n===0?(t.push(r),r=""):r+=a??""}return t.push(r),t.map(o=>o.trim()).filter(Boolean)}const Am=/^(?::root|html)(?![\w-])/i;function qk(e,t){return Bk(e).map(n=>Am.test(n)?n.replace(Am,t):`${t} ${n}`).join(`,
`)}function Lm(e,t,n){let r="",o=0;for(;o<e.length;){for(;o<e.length;){const c=e[o];if(c===void 0||!/\s|;/.test(c))break;o++}if(o>=e.length)break;if(e[o]==="}"){o++;continue}const a=Dk(e,o),i=e.slice(o,a).trim();if(a>=e.length||e[a]!=="{"){i.startsWith("@")&&n.push(`${i};`),o=a+1;continue}const s=Ok(e,a),l=e.slice(a+1,Math.max(a+1,s-1));if(o=s,i.startsWith("@")){const c=(i.match(/^@([\w-]+)/)?.[1]??"").toLowerCase();r+=Ik.has(c)?`${i} {
${Lm(l,t,n)}}
`:`${i} {${l}}
`}else i&&(r+=`${qk(i,t)} {${l}}
`)}return r}function Hk(e,t){const n=[],r=Lm(Rk(e),t,n);return{hoisted:n,body:r}}function Tm(e,t){const{hoisted:n,body:r}=Hk(e,t);return(n.length?`${n.join(`
`)}
`:"")+r}const _r="ui.shadcn",sc=["text","icons","both"],na="data-ehx-ui",Mm="data-ehx-nav-mode",$m="(max-width: 760px)",Pi="shadcn",lc=`html[${na}~="${Pi}"]`,Si="ehx-shadcn-base",Ci="ehx-shadcn-palette",vr={preset:"zinc",accent:"theme",radius:"default",navMode:"text",mobileNavMode:"icons"};function ra(e,t){return typeof t=="string"&&e.includes(t)}function Nm(e){return{preset:ra(oc,e.preset)?e.preset:vr.preset,accent:ra(vm,e.accent)?e.accent:vr.accent,radius:ra(ym,e.radius)?e.radius:vr.radius,navMode:ra(sc,e.navMode)?e.navMode:vr.navMode,mobileNavMode:ra(sc,e.mobileNavMode)?e.mobileNavMode:vr.mobileNavMode}}function zm(){const e=xa(_r,vr);return Nm(e)}function Ei(e){const t=Nm(Wi(_r,vr,e));return(Fk()||document.getElementById(Ci))&&oo(),t}function Fk(){const e=document.documentElement;return e?(e.getAttribute(na)??"").split(/\s+/).filter(Boolean).includes(Pi):!1}function Im(e){const t=document.documentElement;if(!t)return;const n=new Set((t.getAttribute(na)??"").split(/\s+/).filter(Boolean));e?n.add(Pi):n.delete(Pi),n.size>0?t.setAttribute(na,[...n].join(" ")):t.removeAttribute(na)}function Rm(){return document.head??document.documentElement}let cc=null;function Uk(){return cc===null&&(cc=Tm(gv(),lc)),cc}function jk(){const e=Rm();if(!e)return null;let t=document.getElementById(Si);return t?document.head&&t.parentElement!==document.head&&document.head.appendChild(t):(t=document.createElement("style"),t.id=Si,t.textContent=Uk(),e.appendChild(t)),t}function oo(){const e=Rm();if(!e)return;const t=zm();document.documentElement.setAttribute(Mm,window.matchMedia($m).matches?t.mobileNavMode:t.navMode);const{colors:n}=Vt(),r=`${t.preset}|${t.accent}|${t.radius}|${JSON.stringify(n)}`;let o=document.getElementById(Ci);o||(o=document.createElement("style"),o.id=Ci),o.dataset.key!==r&&(o.dataset.key=r,o.textContent=zk(t,lc)+`
`+Tm(lv(n),lc));const a=document.getElementById(Si);a&&a.parentNode?a.nextElementSibling!==o&&a.after(o):(!o.isConnected||document.head&&o.parentElement!==document.head)&&e.appendChild(o)}function Ai(){Im(!0),jk(),oo()}function Dm(){Im(!1),document.documentElement?.removeAttribute(Mm),document.getElementById(Si)?.remove(),document.getElementById(Ci)?.remove()}const Wk={id:_r,name:()=>h("mod.ui.shadcn.name"),description:()=>h("mod.ui.shadcn.desc"),sites:["exhentai","ehentai"],pages:"any",defaultEnabled:!0,persistent:!0,early(){_v(),Ai()},mount(e){Ai();const t=window.matchMedia($m);t.addEventListener("change",oo),e.onCleanup(()=>t.removeEventListener("change",oo)),window.addEventListener(Xo,oo),e.onCleanup(()=>window.removeEventListener(Xo,oo));let n=lm(e.page),r=dm(),o=e.page==="galleryDetail"?_m():()=>{};const a=s=>{const l=s.detail?.page??e.page;o(),r(),n(),Ai(),n=lm(l),r=dm(),o=l==="galleryDetail"?_m():()=>{}};window.addEventListener("ehx:soft-nav",a);const i=s=>{s.persisted&&(Ai(),Ya())};window.addEventListener("pageshow",i),e.onCleanup(()=>{window.removeEventListener("pageshow",i),window.removeEventListener("ehx:soft-nav",a),o(),r(),n(),Dm()})},unmount(){Ya(),Dm()}},Om="auth",dc=["ipb_member_id","ipb_pass_hash","igneous","nw","datatags"],Bm={ipb_member_id:"",ipb_pass_hash:"",igneous:"",nw:"1",datatags:"1",autoReload:!0,autoSyncEH:!0,syncFromExHentai:!0,autoOpenOnFail:!0,lastUpdatedAt:null},Kk=new Set(["","mystery","deleted","null","undefined"]),Vk=/^\d{1,20}$/,Gk=/^[a-f0-9]{16,128}$/i;function nr(){return xa(Om,Bm)}function ao(e){return Wi(Om,Bm,{...e,lastUpdatedAt:Date.now()})}function Gt(e){return typeof e!="string"?!1:!Kk.has(e.trim().toLowerCase())}function Yt(e){return typeof e=="string"&&Vk.test(e.trim())}function Xt(e){return typeof e=="string"&&Gk.test(e.trim())}function Yk(e){return e==="ipb_member_id"||e==="ipb_pass_hash"||e==="igneous"}function qm(e=document.cookie){const t={};if(!e)return t;for(const n of e.split(";")){const r=n.indexOf("=");if(r===-1)continue;const o=n.slice(0,r).trim(),a=n.slice(r+1).trim();if(o)try{t[o]=decodeURIComponent(a)}catch{t[o]=a}}return t}function Hm(e){const t={};if(!e)return t;for(const n of e.split(/\r?\n/)){const r=n.match(/^set-cookie:\s*([^=;\s]+)=([^;]*)/i);if(!r)continue;const o=r[1]?.trim()??"",a=r[2]?.trim()??"";!o||!a||a.toLowerCase()==="deleted"&&t[o]||(t[o]=a)}return t}async function Xk(e=`${location.origin}/`){const t=await Ui({url:e}),n={};if(t)for(const r of t)r?.name&&(n[r.name]=r.value);return{...qm(),...n}}async function io(e,t,n){const r=n===".exhentai.org"?"https://exhentai.org/":"https://e-hentai.org/",o=Math.floor(Date.now()/1e3)+3600*24*365;if(await Xf({url:r,domain:n,name:e,value:t,path:"/",secure:!0,sameSite:"lax",expirationDate:o}))return!0;const i=location.hostname,s=n.slice(1);if(i===s||i.endsWith(`.${s}`)){const l=new Date(o*1e3).toUTCString(),c=encodeURIComponent(t);return document.cookie=`${e}=${c}; domain=${n}; path=/; expires=${l}; Secure; SameSite=Lax`,qm()[e]===t}return!1}async function so(e){const t=[],n=[["ipb_member_id",Yt(e.ipb_member_id)?e.ipb_member_id:""],["ipb_pass_hash",Xt(e.ipb_pass_hash)?e.ipb_pass_hash:""],["igneous",Gt(e.igneous)?e.igneous:""],["nw",e.nw],["datatags",e.datatags]];for(const[o,a]of n)a&&(t.push(io(o,a,".exhentai.org").then(i=>({key:o,ok:i}))),(o==="ipb_member_id"||o==="ipb_pass_hash")&&t.push(io(o,a,".e-hentai.org").then(i=>({key:`eh:${o}`,ok:i}))));return(await Promise.all(t)).filter(o=>o.ok).map(o=>o.key)}function Jk(e){const t=e.trim();if(!t)return{};const n={},r=new Set(dc);if(t.startsWith("[")||t.startsWith("{"))try{const s=JSON.parse(t),l=Array.isArray(s)?s:s&&typeof s=="object"&&"cookies"in s&&Array.isArray(s.cookies)?s.cookies:null;if(l){for(const c of l)c&&typeof c=="object"&&"name"in c&&"value"in c&&typeof c.name=="string"&&typeof c.value=="string"&&r.has(c.name)&&c.value.trim()&&(n[c.name]=c.value.trim());if(Object.keys(n).length>0)return n}else if(s&&typeof s=="object"){const c=s;for(const u of dc){const d=c[u];typeof d=="string"&&d.trim()&&(n[u]=d.trim())}if(Object.keys(n).length>0)return n}}catch{}for(const s of t.split(/\r?\n/)){let l=s.trim();if(!l)continue;if(l.startsWith("#HttpOnly_"))l=l.slice(10);else if(l.startsWith("#"))continue;const c=l.split("	");if(c.length>=7){const u=c[5]?.trim()??"",d=c[6]?.trim()??"";r.has(u)&&d&&(n[u]=d)}}if(Object.keys(n).length>0)return n;const o=t.replace(/^\s*cookie\s*:\s*/i,""),a=/(?:^|[\s;,:"'])(ipb_member_id|ipb_pass_hash|igneous|nw|datatags)\s*[:=]\s*["']?([^\s;,"'}]+)["']?/gi;let i;for(;(i=a.exec(o))!==null;){const s=i[1]?.toLowerCase(),l=i[2]?.trim()??"";s&&r.has(s)&&l&&(n[s]=l)}return n}function Fm(e=nr()){const t=Math.floor(Date.now()/1e3)+31536e3,n=[];for(const r of dc){const o=e[r];o&&(r==="igneous"&&!Gt(o)||n.push({domain:".exhentai.org",expirationDate:t,hostOnly:!1,httpOnly:!1,name:r,path:"/",sameSite:"lax",secure:!0,session:!1,value:o}))}return JSON.stringify(n,null,2)}const uc="mod.auth.returnUrl";function pc(e){if(!e||!Vc(e)){Et(uc,"");return}Et(uc,e)}function Zk(){const e=Rt(uc,"");return e&&Vc(e)?e:""}async function Um(e,t){try{const n=await en({method:"GET",url:"https://exhentai.org/uconfig.php",headers:{Cookie:`ipb_member_id=${e}; ipb_pass_hash=${t}; nw=1`}}),o=Hm(n.responseHeaders).igneous;if(Gt(o))return o??null;const i=(await Ui({url:"https://exhentai.org/",name:"igneous"}))?.find(s=>s.name==="igneous")?.value;return Gt(i)?i??null:null}catch{return null}}async function Qk(e,t){const n=e.trim();if(!n||!t)return{ok:!1,needsBrowserLogin:!1,messageKey:"auth.msg.enterCreds"};try{const r=new URLSearchParams({CookieDate:"1",b:"d",bt:"1-1",UserName:n,PassWord:t,ipb_login_submit:"Login!"}),o=await en({method:"POST",url:"https://forums.e-hentai.org/index.php?act=Login&CODE=01",headers:{"Content-Type":"application/x-www-form-urlencoded",Origin:"https://forums.e-hentai.org",Referer:"https://forums.e-hentai.org/index.php?act=Login"},data:r.toString()});if(o.status===403||o.status===503||o.responseText.includes("cf-turnstile")||o.responseText.includes("Just a moment..."))return{ok:!1,needsBrowserLogin:!0,messageKey:"auth.msg.verifyOnForum"};const a=Hm(o.responseHeaders);let i=a.ipb_member_id??"",s=a.ipb_pass_hash??"";if(!Yt(i)||!Xt(s)){const d=await Ui({url:"https://forums.e-hentai.org/"});if(d){const p=d.find(_=>_.name==="ipb_member_id")?.value??"",m=d.find(_=>_.name==="ipb_pass_hash")?.value??"";Yt(p)&&(i=p),Xt(m)&&(s=m)}}if(!Yt(i)||!Xt(s)){const d=o.responseText.includes("errorwrap")||o.responseText.includes("Sorry, we could not find");return{ok:!1,needsBrowserLogin:!d,messageKey:d?"auth.msg.badCreds":"auth.msg.verifyOnForum"}}const l=await Um(i,s),c={ipb_member_id:i,ipb_pass_hash:s,nw:"1",datatags:"1"};l&&(c.igneous=l);const u=ao(c);return await so(u),{ok:!0,state:u,igneousFound:!!(l||Gt(u.igneous))}}catch{return{ok:!1,needsBrowserLogin:!0,messageKey:"auth.msg.networkError"}}}const jm="ehx-dark-fallback",hc="ehx_auth_dismissed",mc="ehx_auth_reloaded",Wm="core.dockPosition",e2=["br","bl","tr","tl"];function Km(){const e=Rt(Wm,"br");return e2.includes(e)?e:"br"}function t2(e){Et(Wm,e)}function fc(e){let t=document.getElementById(jm);e?t||(t=document.createElement("style"),t.id=jm,t.textContent="html, body { background: #09090b !important; color: #fafafa !important; }",(document.head||document.documentElement).appendChild(t)):t&&t.remove()}function oa(){sessionStorage.removeItem(hc),sessionStorage.removeItem(mc)}function n2(){return sessionStorage.getItem(hc)==="1"}function r2(){return sessionStorage.getItem(mc)==="1"}function o2(){sessionStorage.setItem(mc,"1")}const a2=`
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
`;function i2(){St("ehx-auth-dock",a2);const e=Ft(),t=w("div",{className:"ehx-dock"}),n=w("button",{type:"button",className:"ehx-dot ehx-dot--ok"},[ct("settings")]);let r=!1,o=!1,a=!1,i=null,s=Qb(),l=null,c=null,u=null,d=!1;function p(){return i!==null&&i!=="manual"}function m(){p()&&sessionStorage.setItem(hc,"1"),S()}function _(A){A.key==="Escape"&&r&&m()}function x(A){if(!r||A.composedPath().includes(t))return;const E=A.target;E instanceof Node&&(t.contains(E)||E===Xg())||S()}function f(){const A=p();t.dataset.pos=Km(),n.className=A?"ehx-dot ehx-dot--warn":"ehx-dot ehx-dot--ok",n.title=h(A?"auth.dotWarn":"auth.dotOk"),n.setAttribute("aria-label",n.title),n.setAttribute("aria-expanded",String(r))}function v(){if(c)if(s?.hasUpdate){const A=s.downloadUrl;c.hidden=!1,c.replaceChildren(lu({variant:"warning",description:`${h("common.updateAvailable")} v${s.latestVersion}`,action:ie({label:h("common.install"),variant:"secondary",size:"sm",onClick:()=>{window.open(A,"_blank","noopener,noreferrer")}})}))}else c.hidden=!0,c.replaceChildren()}function y(){const A=mt({type:"text",autocomplete:"username"}),L=mt({type:"password",autocomplete:"current-password"}),E=ie({label:h("auth.signIn"),variant:"default",size:"sm",type:"submit"});return E.style.width="100%",w("form",{className:"ehx-auth-form",onSubmit:async C=>{C.preventDefault(),E.disabled=!0;try{const T=await Qk(A.value,L.value);if(T.ok){oa(),fc(!1),we({title:T.igneousFound?h("auth.msg.done"):h("auth.msg.doneNoToken"),variant:T.igneousFound?"success":"warning"}),window.setTimeout(()=>location.reload(),250);return}we({title:h(T.messageKey),variant:T.needsBrowserLogin?"warning":"destructive"})}finally{E.disabled=!1}}},[Vn({label:h("auth.login"),control:A}),Vn({label:h("auth.password"),control:L}),E])}function b(){const A=nr(),L=mt({value:A.ipb_member_id,className:"ehx-auth-mono"}),E=mt({value:A.igneous,className:"ehx-auth-mono"}),C=mt({value:A.ipb_pass_hash,className:"ehx-auth-mono"}),T=Kn({className:"ehx-auth-mono",rows:2,onInput:()=>{const Y=Jk(T.value);let B=0;if(Y.ipb_member_id&&(L.value=Y.ipb_member_id,B+=1),Y.ipb_pass_hash&&(C.value=Y.ipb_pass_hash,B+=1),Y.igneous)if(Gt(Y.igneous))E.value=Y.igneous,B+=1;else{we({title:`${h("auth.msg.rejectedToken")}: ${Y.igneous}`,variant:"warning"});return}B>0&&we({title:`${h("auth.msg.imported")}: ${B}`,variant:"success"})}}),R=nt({checked:A.autoOpenOnFail}),q=nt({checked:A.autoReload}),te=nt({checked:A.autoSyncEH}),V=nt({checked:A.syncFromExHentai}),j=ie({label:h("common.save"),variant:"default",size:"sm",onClick:async()=>{const Y=L.value.trim(),B=C.value.trim(),N=E.value.trim();if(Y&&!Yt(Y)){we({title:h("auth.msg.badId"),variant:"destructive"});return}if(B&&!Xt(B)){we({title:h("auth.msg.badHash"),variant:"destructive"});return}if(N&&!Gt(N)){we({title:`${h("auth.msg.badIgneous")}: ${N}`,variant:"destructive"});return}const ae=ao({ipb_member_id:Y,ipb_pass_hash:B,igneous:N,autoOpenOnFail:R.getAttribute("aria-checked")==="true",autoReload:q.getAttribute("aria-checked")==="true",autoSyncEH:te.getAttribute("aria-checked")==="true",syncFromExHentai:V.getAttribute("aria-checked")==="true"});await so(ae),oa(),fc(!1),we({title:h("auth.msg.saved"),variant:"success"}),window.setTimeout(()=>location.reload(),200)}}),Q=w("div",{className:"ehx-auth-actions-right"},[A.ipb_member_id?ie({label:h("common.restore"),variant:"secondary",size:"sm",onClick:async()=>{await so(A),oa(),we({title:h("auth.msg.restored"),variant:"success"}),window.setTimeout(()=>location.reload(),200)}}):null,j]);return w("div",{className:"ehx-auth-adv"},[Vn({label:h("auth.importLabel"),control:T}),w("div",{className:"ehx-auth-grid2"},[Vn({label:h("auth.memberId"),control:L}),Vn({label:h("auth.igneous"),control:E})]),Vn({label:h("auth.passHash"),control:C}),w("div",{className:"ehx-auth-toggles"},[w("div",{className:"ehx-auth-row"},[w("span",{},[h("auth.autoOpen")]),R]),w("div",{className:"ehx-auth-row"},[w("span",{},[h("auth.autoReload")]),q]),w("div",{className:"ehx-auth-row"},[w("span",{},[h("auth.syncEH")]),te]),w("div",{className:"ehx-auth-row"},[w("span",{},[h("auth.syncEx")]),V])]),w("div",{className:"ehx-auth-actions"},[Ms({text:()=>Fm({...nr(),ipb_member_id:L.value.trim(),ipb_pass_hash:C.value.trim(),igneous:E.value.trim()}),label:"JSON",write:Y=>{Qt(Y)}}),Q])])}function g(){if(l&&(l.remove(),l=null),c=null,u=null,!r)return;const A=nr(),L=p(),E=i?`auth.status.${i}`:"auth.status.manual";c=w("div",{className:"ehx-auth-update-slot"}),v();const T=[w("div",{className:"ehx-auth-head"},[w("div",{},[w("div",{className:"ehx-auth-title-row"},[w("div",{className:"ehx-auth-title"},[h("auth.title")]),!L&&A.ipb_member_id?on({text:`#${A.ipb_member_id}`,variant:"secondary"}):null]),w("div",{className:"ehx-auth-sub"},[h(L?E:"auth.status.manual")])]),ie({label:"",icon:"x",variant:"ghost",size:"icon",ariaLabel:h("common.close"),onClick:m})])];if(L)T.push(y(),c,w("div",{className:"ehx-auth-links"},[ie({label:h("auth.forum"),variant:"ghost",size:"sm",onClick:()=>{pc(location.href),location.href="https://forums.e-hentai.org/index.php?act=Login"}}),A.ipb_member_id?ie({label:h("common.restore"),variant:"ghost",size:"sm",onClick:async()=>{await so(A),oa(),we({title:h("auth.msg.restored"),variant:"success"}),window.setTimeout(()=>location.reload(),200)}}):null,ie({label:h("settings.btn"),variant:"ghost",size:"sm",onClick:()=>{S(),qc("appearance")}}),ie({label:h("auth.advanced"),variant:"ghost",size:"sm",onClick:()=>{o=!o,g()}})])),o&&T.push(b());else{const R=Pt()==="exhentai";u=nt({checked:bn(_r),onChange:V=>{xu(_r,V)}});const q=ie({label:h(R?"menu.toEH":"menu.toEx"),variant:"outline",size:"sm",onClick:()=>{const V=R?"e-hentai.org":"exhentai.org";location.href=`https://${V}${location.pathname}${location.search}${location.hash}`}});q.style.width="100%";const te=ie({label:h("settings.openHub"),variant:"default",size:"sm",onClick:()=>{S(),qc("appearance")}});if(te.style.width="100%",T.push(w("div",{className:"ehx-auth-quick"},[w("div",{className:"ehx-auth-row ehx-auth-row--strong"},[w("span",{},[h("settings.shadcn.enable")]),u]),q]),te,c,w("div",{className:"ehx-auth-links"},[ie({label:h("auth.switchAccount"),variant:"ghost",size:"sm",onClick:()=>{a=!a,g()}}),ie({label:h("auth.advanced"),variant:"ghost",size:"sm",onClick:()=>{o=!o,g()}})])),a){const V=ie({label:h("auth.forum"),variant:"outline",size:"sm",onClick:()=>{pc(location.href),location.href="https://forums.e-hentai.org/index.php?act=Login"}});V.style.width="100%",T.push(w("div",{className:"ehx-auth-relogin"},[y(),V]))}o&&T.push(b())}l=w("section",{className:"ehx-auth-panel",role:"dialog","aria-modal":"false"},T),t.insertBefore(l,n)}function k(A){A&&(i=A),Us("auth-dock"),r=!0,f(),g(),d||(window.addEventListener("keydown",_),document.addEventListener("pointerdown",x),d=!0)}function S(){r&&(r=!1,o=!1,a=!1,f(),g(),d&&(window.removeEventListener("keydown",_),document.removeEventListener("pointerdown",x),d=!1))}return Fs("auth-dock",S),hu(()=>{u&&u.isConnected&&_o(u,bn(_r))}),n.addEventListener("click",()=>{r?m():k(i??"manual")}),t.appendChild(n),e.appendChild(t),f(),{setWarning(A){const L=i!==A;i=A,f(),r&&L&&g()},setUpdateInfo(A){s=A,r&&c&&v()},open:k,close:S,rerender(){f(),r&&g()}}}const gc="gallery.autopager",mn={infiniteList:!0,moreThumbs:!0,commentPauseControl:!0,prefetchNext:!1,maxPages:15,delayMs:1500,liveUrlUpdate:!1,adsBeGone:!0,fullWidth:!1};function Vm(e,t,n,r){return typeof e!="number"||!Number.isFinite(e)?r:Math.max(t,Math.min(n,Math.round(e)))}function yr(e,t){return typeof e=="boolean"?e:t}function Gm(e){const t=e&&typeof e=="object"?e:{};return{infiniteList:yr(t.infiniteList,mn.infiniteList),moreThumbs:yr(t.moreThumbs,mn.moreThumbs),commentPauseControl:yr(t.commentPauseControl,mn.commentPauseControl),prefetchNext:yr(t.prefetchNext,mn.prefetchNext),maxPages:Vm(t.maxPages,0,500,mn.maxPages),delayMs:Vm(t.delayMs,500,1e4,mn.delayMs),liveUrlUpdate:yr(t.liveUrlUpdate,mn.liveUrlUpdate),adsBeGone:yr(t.adsBeGone,mn.adsBeGone),fullWidth:yr(t.fullWidth,mn.fullWidth)}}function fn(){return Gm(xa(gc,mn))}function Bn(e){const t=Gm({...fn(),...e});return Wi(gc,mn,t),t}function s2(e){if(e)return e;if(typeof location<"u"&&typeof location.href=="string")return location.href}function l2(e,t){if(!e)return null;const n=e.trim();if(!n||n==="#"||/^javascript:/i.test(n))return null;const r=s2(t);if(r)try{const o=new URL(n,r);o.hash="";const a=new URL(r);return a.hash="",o.href===a.href?null:o.href}catch{}return t&&n===t.trim()?null:n}function Ym(e,t,n){for(const r of t){const o=e.querySelectorAll(r);for(let a=0;a<o.length;a+=1){const i=o[a];if(!i)continue;const s=typeof i.getAttribute=="function"?i.getAttribute("href"):i.href,l=l2(s,n);if(l)return l}}return null}const c2=["#dnext","#unext",'.searchnav a[href*="next="]',".ptt td.ptds + td > a",".ptt td:last-child > a"],d2=[".ptt td.ptds + td > a",".ptt td:last-child > a"];function Xm(e,t){return Ym(e,c2,t)}function Jm(e,t){return Ym(e,d2,t)}function u2(e,t){return t==="t"?Array.from(e.querySelectorAll(".itg.gld > .gl1t")):Array.from(e.querySelectorAll("table.itg > tbody > tr")).filter(r=>!(r.querySelector("th")||r.classList?.contains("itd")||r.querySelector(".itd")||!r.children||r.children.length<=1))}function Zm(e){const t=Array.from(e.querySelectorAll("#gdt > a"));return t.length>0?t:Array.from(e.querySelectorAll("#gdt > .gdtm, #gdt > .gdtl"))}function xc(e){return e.querySelectorAll("#cdiv > .c1").length}function Qm(e){return/^#(?:comments|c\d+)$/i.test(e)}function p2(e,t){const n=/\/g\/(\d+)\/[a-f0-9]+/i.exec(e);if(!n||!n[1])return null;const r=Number(n[1]);if(!Number.isFinite(r)||r<=0)return null;try{const o=new URL(t);return o.searchParams.set("next",String(r+1)),o.searchParams.delete("prev"),o.href}catch{return null}}const ef="ehx-autopager",tf="ehx-ap-host",bc="ehx-abg",nf="ehx-fw-fallback",_c="data-ehx-fw",h2='iframe[src*="juicyads"] { display: none !important; visibility: hidden !important; }',m2='html[data-ehx-fw="1"] #gdt, html[data-ehx-fw="1"] div.ido { max-width: none !important; margin-left: 16px !important; margin-right: 16px !important; }',f2=`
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
`,rf=`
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
`;function g2(){return document.head??document.documentElement}function vc(e,t){const n=g2();if(!n)return;let r=document.getElementById(e);r?(r.textContent!==t&&(r.textContent=t),document.head&&r.parentElement!==document.head&&document.head.appendChild(r)):(r=document.createElement("style"),r.id=e,r.textContent=t,n.appendChild(r))}function Li(){if(typeof document>"u")return;const e=fn(),t=document.documentElement;t&&(e.fullWidth?t.setAttribute(_c,"1"):t.removeAttribute(_c)),e.adsBeGone?vc(bc,h2):document.getElementById(bc)?.remove(),vc(nf,m2)}function of(){typeof document>"u"||(document.documentElement?.removeAttribute(_c),document.getElementById(bc)?.remove(),document.getElementById(nf)?.remove())}function $t(e){try{const t=new URL(e,location.href);return t.hash="",t.href}catch{return e}}function x2(e){const t=e.tagName==="TABLE"?e:e.closest("table"),n=t?Array.from(t.querySelectorAll("tr")):[];let r=0;for(const o of n){let a=0;for(let i=0;i<o.children.length;i+=1){const s=o.children[i];a+=s&&typeof s.colSpan=="number"&&s.colSpan>0?s.colSpan:1}if(a>r&&(r=a),r>=4&&o.querySelector("th"))break}return r>0?r:4}function af(e){window.dispatchEvent(new CustomEvent("ehx:page-appended",{detail:{pageNum:e}}))}function b2(){const e=fn();if(!e.infiniteList)return()=>{};const t=jc(document);if(!t)return()=>{};const n=t,r=n==="t"?document.querySelector(".itg.gld"):document.querySelector("table.itg > tbody")??document.querySelector("table.itg");if(!r)return()=>{};const o=r;sr({mode:"adopted"}),St(ef,rf),vc(tf,f2);const a=n==="t"?o:o.closest("table")??o,i=w("div",{className:"ehx-ap-sentinel"});i.setAttribute("aria-hidden","true"),a.insertAdjacentElement("afterend",i);const s=new Set([$t(location.href)]),l=[],c=[],u=new Set;let d=Xm(document,location.href),p=1,m=0,_=!1,x=!1,f=!d,v=!1,y=0,b=null,g=null,k=location.href,S=null,A=null,L=null;function E(){b!==null&&(window.clearTimeout(b),b=null)}function C(){g!==null&&(window.clearTimeout(g),g=null)}function T(){for(const H of l)H.link.textContent=`${h("ap.page")} ${H.pageNum}`,H.btnTop.textContent=h("ap.top"),H.btnPrev.textContent=h("ap.prev"),H.btnNext.textContent=h("ap.next"),H.btnBottom.textContent=h("ap.bottom"),H.btnPause.textContent=h(_?"ap.resume":"ap.pause"),H.btnPause.setAttribute("aria-pressed",String(_)),H.btnPause.classList.toggle("ehx-ap-btn--primary",_)}function R(H,re,z=!1){const D=w("a",{className:"ehx-ap-sep-link",href:re},[`${h("ap.page")} ${H}`]),Z=w("button",{type:"button",className:"ehx-ap-btn",onClick:()=>{window.scrollTo({top:0,behavior:"smooth"})}},[h("ap.top")]),ne=w("button",{type:"button",className:"ehx-ap-btn",onClick:()=>{const ze=l.findIndex(rt=>rt.pageNum===H),Ze=ze>0?l[ze-1]:void 0;Ze?Ze.wrapper.scrollIntoView({behavior:"smooth",block:"start"}):a.scrollIntoView({behavior:"smooth",block:"start"})}},[h("ap.prev")]),oe=w("button",{type:"button",className:"ehx-ap-btn",onClick:()=>{const ze=l.findIndex(rt=>rt.pageNum===H),Ze=ze>=0?l[ze+1]:void 0;Ze?Ze.wrapper.scrollIntoView({behavior:"smooth",block:"start"}):window.scrollTo({top:document.documentElement.scrollHeight,behavior:"smooth"})}},[h("ap.next")]),ce=w("button",{type:"button",className:"ehx-ap-btn",onClick:()=>{window.scrollTo({top:document.documentElement.scrollHeight,behavior:"smooth"})}},[h("ap.bottom")]),Ne=w("button",{type:"button",className:_?"ehx-ap-btn ehx-ap-btn--primary":"ehx-ap-btn",onClick:()=>{_=!_,T(),!_&&!f&&N()}},[h(_?"ap.resume":"ap.pause")]);Ne.setAttribute("aria-pressed",String(_));const ke=go([D,w("div",{className:"ehx-ap-sep-actions"},[Z,ne,oe,ce,Ne])],{theme:"dark",className:z?"ehx-ap-sep ehx-ap-sep--top":"ehx-ap-sep"});ke.setAttribute("role","region"),ke.setAttribute("aria-label",`${h("ap.page")} ${H}`);let qe=ke;if(n!=="t"&&!z){const ze=w("td",{className:"ehx-ap-sep-cell"},[ke]);ze.colSpan=x2(o),qe=w("tr",{},[ze])}return{wrapper:qe,bar:ke,link:D,btnTop:Z,btnPrev:ne,btnNext:oe,btnBottom:ce,btnPause:Ne,pageNum:H}}function q(){const H=fn();return H.maxPages>0&&m>=H.maxPages}function te(H){if(!fn().prefetchNext||v||_||f||q()||document.hidden||bt())return;const z=$t(H);s.has(z)||S&&$t(S.url)===z||A!==H&&(A=H,L=pt({url:H,priority:2}).then(D=>{if(v||D.status<200||D.status>=300)return null;const Z={url:H,html:D.text};return A===H&&(S=Z),Z}).catch(()=>null).finally(()=>{A===H&&(A=null,L=null)}))}let V=null;if(e.liveUrlUpdate&&typeof IntersectionObserver<"u"){const H=new Set,re=()=>{if(g=null,v||H.size===0)return;let D=null;for(const ne of H){if(!ne.isConnected){H.delete(ne);continue}const oe=ne.getBoundingClientRect();if(oe.bottom<0)continue;const ce=ne.getAttribute("href")??"";(!D||oe.top<D.top)&&(D={el:ne,top:oe.top,href:ce})}if(!D)return;const Z=p2(D.href,location.href);if(Z&&Z!==k){k=Z;try{history.replaceState(null,"",Z)}catch{}}};V=new IntersectionObserver(D=>{for(const Z of D)Z.isIntersecting?H.add(Z.target):H.delete(Z.target);g===null&&(g=window.setTimeout(re,200))},{threshold:.1});const z=D=>{if(!V)return;const Z=D.querySelectorAll('a[href*="/g/"]');for(let ne=0;ne<Z.length;ne+=1){const oe=Z[ne];!oe||u.has(oe)||(u.add(oe),V.observe(oe))}};z(o),o.__ehxObserveLinks=z}function j(H){const re=o.__ehxObserveLinks;re&&re(H)}async function Q(H){const re=$t(H);if(S&&$t(S.url)===re){const D=S.html;return S=null,D}if(A===H&&L){const D=await L;if(D&&$t(D.url)===re)return S=null,D.html}const z=await pt({url:H,priority:4});return z.status<200||z.status>=300?null:z.text}let Y=!1;async function B(){if(v||_||x||f||!d||document.hidden||bt())return;if(q()){f=!0;return}const H=fn(),re=Math.max(0,H.delayMs-(Date.now()-y));if(re>0){b===null&&(b=window.setTimeout(()=>{b=null,B()},re));return}const z=d,D=$t(z);if(s.has(D)){f=!0;return}x=!0,s.add(D);try{const Z=await Q(z);if(v)return;if(!Z){f=!0;return}const ne=_n(Z),oe=u2(ne,n);if(oe.length===0){f=!0;return}p+=1,m+=1;const ce=R(p,z);l.push(ce),o.appendChild(ce.wrapper);for(const Ne of oe){const ke=document.importNode(Ne,!0);o.appendChild(ke),c.push(ke),j(ke)}d=Xm(ne,z),(!d||s.has($t(d))||q())&&(f=!0),af(p),!f&&d&&te(d)}catch{s.delete(D),_=!0,T()}finally{x=!1,y=Date.now(),Y&&!_&&!f&&!v&&N()}}function N(){if(!(v||_||x||f||!d)){if(q()){f=!0;return}B()}}let ae=null;typeof IntersectionObserver<"u"&&(ae=new IntersectionObserver(H=>{for(const re of H)Y=re.isIntersecting,re.isIntersecting&&N()},{rootMargin:"0px 0px 600px 0px"}),ae.observe(i));const P=R(1,location.href,!0);l.push(P),a.insertAdjacentElement("beforebegin",P.wrapper),d&&!f&&e.prefetchNext&&te(d);const O=ko(T),$=Ys(()=>{bt()&&(_=!0,E(),T())}),W=()=>{!document.hidden&&Y&&!_&&!f&&!v&&N()};return document.addEventListener("visibilitychange",W),()=>{v=!0,E(),C(),O(),$(),document.removeEventListener("visibilitychange",W),ae?.disconnect(),V?.disconnect(),delete o.__ehxObserveLinks,i.remove();for(const H of l)H.wrapper.remove();for(const H of c)H.remove();document.getElementById(tf)?.remove()}}function _2(){const e=fn();if(!e.moreThumbs&&!e.commentPauseControl)return()=>{};const t=document.querySelector("#gdt");if(!t)return()=>{};const n=document.querySelector("table.ptb"),r=new Set([$t(location.href)]),o=[];let a=Jm(document,location.href),i=Zm(document).length,s=xc(document);const l=document.querySelector("p.gpc")?.textContent??"",u=/of\s+([\d,]+)/i.exec(l)?.[1]??"";let d=1,p=0,m=Qm(location.hash),_=!1,x=!e.moreThumbs||!a,f=!1,v=0,y=null,b=null,g=null,k=null,S=null;function A(){y!==null&&(window.clearTimeout(y),y=null)}let L=null,E=null,C=null,T=null,R=null;function q(){if(!L||!E||!C||!T||!R)return;E.classList.remove("ehx-ap-dot--loading","ehx-ap-dot--paused","ehx-ap-dot--done");let D="";_?(E.classList.add("ehx-ap-dot--loading"),D=h("ap.loading")):m?(E.classList.add("ehx-ap-dot--paused"),D=h("ap.paused")):x?(E.classList.add("ehx-ap-dot--done"),D=h("ap.done")):D=h("ap.loading"),C.textContent=`${D} (${i})`,T.textContent=`${h("ap.comments")} (${s}) ↓`,R.textContent=`${h("ap.resume")} ↑`,R.hidden=!m}if(e.commentPauseControl){sr({mode:"adopted"}),St(ef,rf);const D=Ft();E=w("span",{className:"ehx-ap-dot"}),C=w("span",{});const Z=w("span",{className:"ehx-ap-pill-status"},[E,C]);Z.setAttribute("aria-live","polite"),T=w("button",{type:"button",className:"ehx-ap-btn",onClick:()=>{O()}},[`${h("ap.comments")} (${s}) ↓`]),R=w("button",{type:"button",className:"ehx-ap-btn ehx-ap-btn--primary",hidden:!m,onClick:()=>{$()}},[`${h("ap.resume")} ↑`]),L=w("div",{className:"ehx-ap-pill"},[Z,w("div",{className:"ehx-ap-pill-actions"},[T,R])]),L.setAttribute("role","status"),L.setAttribute("aria-label",h("mod.gallery.autopager.name")),D.appendChild(L),q()}function te(){const D=fn();return D.maxPages>0&&p>=D.maxPages}function V(D){const Z=fn();if(!Z.moreThumbs||!Z.prefetchNext||f||m||x||te()||document.hidden||bt())return;const ne=$t(D);r.has(ne)||g&&$t(g.url)===ne||k!==D&&(k=D,S=pt({url:D,priority:2}).then(oe=>{if(f||oe.status<200||oe.status>=300)return null;const ce={url:D,html:oe.text};return k===D&&(g=ce),ce}).catch(()=>null).finally(()=>{k===D&&(k=null,S=null)}))}async function j(D){const Z=$t(D);if(g&&$t(g.url)===Z){const oe=g.html;return g=null,oe}if(k===D&&S){const oe=await S;if(oe&&$t(oe.url)===Z)return g=null,oe.html}const ne=await pt({url:D,priority:4});return ne.status<200||ne.status>=300?null:ne.text}function Q(D){if(!t)return;const Z=t.querySelector(":scope > .c");for(const ne of D){const oe=document.importNode(ne,!0);Z?t.insertBefore(oe,Z):t.appendChild(oe),o.push(oe)}}let Y=!1;async function B(){if(!e.moreThumbs||f||m||_||x||!a||document.hidden||bt())return;if(te()){x=!0,q();return}const D=fn(),Z=Math.max(0,D.delayMs-(Date.now()-v));if(Z>0){y===null&&(y=window.setTimeout(()=>{y=null,B()},Z));return}const ne=a,oe=$t(ne);if(r.has(oe)){x=!0,q();return}_=!0,r.add(oe),q();const ce=(async()=>{try{const Ne=await j(ne);if(f)return;if(!Ne){x=!0;return}const ke=_n(Ne),qe=Zm(ke);if(qe.length===0){x=!0;return}Q(qe),d+=1,p+=1,i+=qe.length,s=xc(document);const ze=document.querySelector(".ehx-gtoolbar-count");ze&&u&&(ze.textContent=`Showing 1 - ${i} of ${u} images`),a=Jm(ke,ne),(!a||r.has($t(a))||te())&&(x=!0),af(d),!x&&a&&!m&&V(a)}catch{r.delete(oe),m=!0}finally{_=!1,b=null,v=Date.now(),q(),Y&&!m&&!x&&!f&&B()}})();b=ce,await ce}let N=null;function ae(){!e.moreThumbs||!n||N||typeof IntersectionObserver>"u"||(N=new IntersectionObserver(D=>{for(const Z of D)Y=Z.isIntersecting,Z.isIntersecting&&B()},{rootMargin:"0px 0px 400px 0px"}),N.observe(n))}function P(){N&&(N.disconnect(),N=null),Y=!1}async function O(){m=!0,A(),P(),q(),b&&await b,!f&&(s=xc(document),q(),document.getElementById("cdiv")?.scrollIntoView({behavior:"smooth",block:"start"}))}function $(){m=!1,q(),t?.scrollIntoView({behavior:"smooth",block:"start"}),x||(ae(),a&&V(a))}function W(){Qm(location.hash)&&(m=!0,A(),P(),q())}window.addEventListener("hashchange",W);const H=ko(q),re=Ys(()=>{bt()&&(m=!0,A(),q())}),z=()=>{!document.hidden&&Y&&!m&&!x&&!f&&B()};return document.addEventListener("visibilitychange",z),e.moreThumbs&&!m&&!x&&(ae(),a&&e.prefetchNext&&V(a)),()=>{f=!0,A(),P(),window.removeEventListener("hashchange",W),H(),re(),document.removeEventListener("visibilitychange",z);for(const D of o)D.remove();L?.remove()}}let qn=null;function v2(){qn&&(qn(),qn=null),of()}const y2={id:gc,name:()=>h("mod.gallery.autopager.name"),description:()=>h("mod.gallery.autopager.desc"),sites:["exhentai","ehentai"],pages:["galleryList","favorites","galleryDetail"],defaultEnabled:!0,early(){Li()},mount(e){qn&&(qn(),qn=null),Li();const t=Kc(e.page)?b2():e.page==="galleryDetail"?_2():()=>{};qn=t,e.onCleanup(()=>{qn===t&&(qn=null),t(),of()})},unmount(){v2()}},sf="core.translate",lf="settings",Ti=[{value:"auto",name:"Auto",code:""},{value:"russian",name:"Russian",code:"ru"},{value:"english",name:"English",code:"en"},{value:"ukrainian",name:"Ukrainian",code:"uk"},{value:"chinese",name:"Chinese (Simplified)",code:"zh-CN"},{value:"chinese_traditional",name:"Chinese (Traditional)",code:"zh-TW"},{value:"japanese",name:"Japanese",code:"ja"},{value:"korean",name:"Korean",code:"ko"},{value:"german",name:"German",code:"de"},{value:"french",name:"French",code:"fr"},{value:"spanish",name:"Spanish",code:"es"},{value:"portuguese",name:"Portuguese",code:"pt"},{value:"italian",name:"Italian",code:"it"},{value:"polish",name:"Polish",code:"pl"},{value:"turkish",name:"Turkish",code:"tr"},{value:"vietnamese",name:"Vietnamese",code:"vi"},{value:"indonesian",name:"Indonesian",code:"id"},{value:"thai",name:"Thai",code:"th"},{value:"arabic",name:"Arabic",code:"ar"}],cf=["google","yandex","lara","deeplfree","openai","gemini","deepl"],df=[{id:"openai",name:"OpenAI",baseUrl:"https://api.openai.com/v1",model:"gpt-4o-mini"},{id:"gemini",name:"Google Gemini",baseUrl:"https://generativelanguage.googleapis.com/v1beta/openai",model:"gemini-2.5-flash"},{id:"openrouter",name:"OpenRouter",baseUrl:"https://openrouter.ai/api/v1",model:"google/gemini-2.5-flash"},{id:"deepseek",name:"DeepSeek",baseUrl:"https://api.deepseek.com/v1",model:"deepseek-chat"},{id:"groq",name:"Groq",baseUrl:"https://api.groq.com/openai/v1",model:"llama-3.3-70b-versatile"},{id:"mistral",name:"Mistral",baseUrl:"https://api.mistral.ai/v1",model:"mistral-small-latest"},{id:"ollama",name:"Ollama (local)",baseUrl:"http://localhost:11434/v1",model:""},{id:"lmstudio",name:"LM Studio (local)",baseUrl:"http://localhost:1234/v1",model:""}],Hn={provider:"google",language:"ru",fallback:!0,fallbackOrder:"yandex,lara,deeplfree",openaiBaseUrl:"https://api.openai.com/v1",openaiApiKey:"",openaiModel:"gpt-4o-mini",geminiApiKey:"",geminiModel:"gemini-2.5-flash",deeplApiKey:"",deeplTier:"free"},w2=new Set(["none",...cf]);function uf(e){if(!e||typeof e!="object")return{...Hn};const t=e,n=a=>typeof t[a]=="string"?t[a].trim():String(Hn[a]),r=typeof t.provider=="string"&&w2.has(t.provider)?t.provider:Hn.provider,o=t.deeplTier==="pro"?"pro":"free";return{provider:r,language:n("language")||Hn.language,fallback:typeof t.fallback=="boolean"?t.fallback:Hn.fallback,fallbackOrder:n("fallbackOrder"),openaiBaseUrl:n("openaiBaseUrl")||Hn.openaiBaseUrl,openaiApiKey:n("openaiApiKey"),openaiModel:n("openaiModel")||Hn.openaiModel,geminiApiKey:n("geminiApiKey"),geminiModel:n("geminiModel")||Hn.geminiModel,deeplApiKey:n("deeplApiKey"),deeplTier:o}}function yc(){const e=Ht(sf,lf,Hn);return uf(e)}function Jt(e){const t=uf({...yc(),...e});return Bt(sf,lf,t),t}const k2=e=>["google","yandex","lara","deeplfree"].includes(e);function P2(e,t){switch(e){case"gemini":return!!t.geminiApiKey;case"deepl":return!!t.deeplApiKey;case"openai":return!!(t.openaiBaseUrl&&t.openaiModel);default:return k2(e)}}function S2(e){const t=String(e.fallbackOrder||"").split(",").map(n=>n.trim());return[...new Set(t)].filter(n=>cf.includes(n))}function C2(e){if(e.provider==="none")return[];const t=[e.provider,...e.fallback?S2(e):[]];return[...new Set(t)].filter(n=>P2(n,e))}function pf(e){const t=(e||"").trim().toLowerCase(),n=Ti.find(o=>o.code&&(o.code.toLowerCase()===t||o.value===t));if(n)return n;const r=typeof navigator<"u"?[...navigator.languages||[],navigator.language]:["en"];for(const o of r){if(!o)continue;const a=o.toLowerCase().split(/[-_]/),i=a[0]==="zh"?a.some(l=>["hant","tw","hk","mo"].includes(l))?"zh-TW":"zh-CN":a[0],s=Ti.find(l=>l.code===i);if(s)return s}return Ti.find(o=>o.code==="en")}const E2="https://translate-pa.googleapis.com/v1/translateHtml",A2="AIzaSyATBXajvzQLTDHEQbcpq0Ihe0vWDHmO520",L2="https://browser.translate.yandex.net/api/v1/tr.json/translate",T2="Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/148.0.0.0 YaBrowser/26.6.0.0 Safari/537.36",M2="https://webapi.laratranslate.com/translate",$2="https://oneshot-free.www.deepl.com/v1/translate",N2=4500,z2=1500,I2=4e3,R2=100,D2=200,lo=15e3,wc=12e4,O2={amp:"&",lt:"<",gt:">",quot:'"',apos:"'",nbsp:" "},aa=new Map,B2=e=>e.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;");function q2(e){return e.replace(/&(#x[0-9a-f]+|#\d+|[a-z]+);/gi,(t,n)=>{if(n[0]==="#"){const r=n[1]?.toLowerCase()==="x",o=Number.parseInt(r?n.slice(2):n.slice(1),r?16:10);return o>=0&&o<=1114111?String.fromCodePoint(o):t}return O2[n.toLowerCase()]??t})}const hf=e=>`You are a professional translator. Translate the text from the user into ${e}. Preserve line breaks, formatting, URLs, names and emoji. Reply with the translation only, without explanations or quotes.`;function H2(e,t){const n=[];let r=e;for(;r.length>t;){const o=r.slice(0,t);let a=o.lastIndexOf(`
`)+1;for(const i of[/[.!?。！？]+\s*/g,/\s+/g]){if(a)break;const s=[...o.matchAll(i)].pop();s&&s.index!==void 0&&(a=s.index+s[0].length)}a||(a=/[\uD800-\uDBFF]$/.test(o)?t-1:t),n.push(r.slice(0,a)),r=r.slice(a)}return r&&n.push(r),n}async function mf(e,t){const n=e.split(`
`),r=n.map((o,a)=>({line:o,index:a})).filter(({line:o})=>o.trim().length>0);for(let o=0;o<r.length;){let a=o,i=0;for(;a<r.length&&a-o<R2&&(a===o||i+(r[a]?.line.length??0)<=I2);)i+=r[a]?.line.length??0,a+=1;const s=r.slice(o,a),l=await t(s.map(({line:c})=>c));s.forEach(({index:c},u)=>{const d=l[u];d&&(n[c]=d)}),o=a}return n.join(`
`)}async function ff(e,t,n){let r="";for(const o of H2(e,t)){const a=o.trim();if(!a){r+=o;continue}const i=o.indexOf(a);r+=o.slice(0,i)+(await n(a)).trim()+o.slice(i+a.length)}return r}async function F2(e,t,n=lo){const r=await en({method:"POST",url:E2,headers:{"Content-Type":"application/json+protobuf","X-Goog-API-Key":A2},data:JSON.stringify([[e.map(B2),"auto",t],"wt_lib"]),withCredentials:!1,timeout:n}),o=JSON.parse(r.responseText),a=Array.isArray(o)?o[0]:null;if(!Array.isArray(a))throw new Error("Unexpected response from Google Translate");return a.map(i=>q2(String(i??"")))}async function U2(e,t,n=lo){const r=t.split("-")[0]||t,o=await en({method:"POST",url:`${L2}?srv=browser_video_translation&lang=${encodeURIComponent(r)}`,headers:{"Content-Type":"application/x-www-form-urlencoded","User-Agent":T2},data:new URLSearchParams(e.map(i=>["text",i])).toString(),withCredentials:!1,timeout:n}),a=JSON.parse(o.responseText);if(a?.code!==200||!Array.isArray(a.text))throw new Error(a?.message||`Yandex Translate error ${a?.code}`);return a.text.map(i=>String(i??""))}async function j2(e,t,n=lo){const o=await en({method:"POST",url:M2,headers:{Accept:"application/json","Content-Type":"application/json"},data:JSON.stringify({q:e,source:"",target:t==="zh-CN"?"zh-Hans":t==="zh-TW"?"zh-Hant":t,instructions:[]}),withCredentials:!1,timeout:n}),a=JSON.parse(o.responseText),i=a?.content?.translation;if(typeof i!="string"||!i)throw new Error(a?.error?.message||"Unexpected response from Lara");return i}const W2={en:"en-US",pt:"pt-PT","zh-CN":"zh-Hans","zh-TW":"zh-Hant"};async function K2(e,t,n=lo){if(t==="th")throw new Error("Thai is not supported by DeepL Free");const r=await en({method:"POST",url:$2,headers:{"Content-Type":"application/json"},data:JSON.stringify({text:[e],target_lang:W2[t]??t,usage_type:"translate"}),withCredentials:!1,timeout:n}),o=JSON.parse(r.responseText),a=o?.translations?.[0]?.text;if(typeof a!="string"||!a)throw new Error(o?.message||"Unexpected response from DeepL Free");return a}function V2(e){const t=e.toUpperCase();return t==="EN"?"EN-US":t==="PT"?"PT-PT":t.startsWith("ZH")?t==="ZH-TW"?"ZH-HANT":"ZH-HANS":t}async function G2(e,t,n,r=lo){if(!n.deeplApiKey)throw new Error("DeepL API key is missing");const o=n.deeplTier==="pro"?"https://api.deepl.com":"https://api-free.deepl.com",a=await en({method:"POST",url:`${o}/v2/translate`,headers:{Authorization:`DeepL-Auth-Key ${n.deeplApiKey}`,"Content-Type":"application/json"},data:JSON.stringify({text:[e],target_lang:V2(t)}),withCredentials:!1,timeout:r}),s=JSON.parse(a.responseText)?.translations?.[0]?.text;if(!s)throw new Error("Invalid response from DeepL API");return s.trim()}async function Y2(e,t,n,r=wc){if(!n.geminiApiKey)throw new Error("Gemini API key is missing");const o=n.geminiModel||"gemini-2.5-flash",a=await en({method:"POST",url:`https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(o)}:generateContent`,headers:{"Content-Type":"application/json","x-goog-api-key":n.geminiApiKey},data:JSON.stringify({systemInstruction:{parts:[{text:hf(t)}]},contents:[{role:"user",parts:[{text:e}]}]}),withCredentials:!1,timeout:r}),s=JSON.parse(a.responseText)?.candidates?.[0]?.content?.parts?.map(l=>l.text||"").join("");if(!s)throw new Error("Invalid response from Gemini API");return s.trim()}async function X2(e,t,n,r=wc){const o=(n.openaiBaseUrl||"").trim().replace(/\/+$/,"");if(!o)throw new Error("OpenAI base URL is missing");if(!n.openaiModel)throw new Error("OpenAI model is missing");const a={"Content-Type":"application/json"};n.openaiApiKey&&(a.Authorization=`Bearer ${n.openaiApiKey}`);const i=await en({method:"POST",url:`${o}/chat/completions`,headers:a,data:JSON.stringify({model:n.openaiModel,temperature:.2,messages:[{role:"system",content:hf(t)},{role:"user",content:e}]}),withCredentials:!1,timeout:r}),l=JSON.parse(i.responseText)?.choices?.[0]?.message?.content;if(typeof l!="string"||!l.trim())throw new Error("Invalid response from OpenAI-compatible API");return l.replace(/^\s*<think>[\s\S]*?<\/think>/i,"").trim()}function J2(e,t,n,r){const o=pf(r||n.language),a=e==="openai"||e==="gemini"?wc:lo;switch(e){case"google":return mf(t,i=>F2(i,o.code,a));case"yandex":return mf(t,i=>U2(i,o.code,a));case"lara":return ff(t,N2,i=>j2(i,o.code,a));case"deeplfree":return ff(t,z2,i=>K2(i,o.code,a));case"deepl":return G2(t,o.code,n,a);case"gemini":return Y2(t,o.name,n,a);case"openai":return X2(t,o.name,n,a)}}async function Z2(e,t){const n=e.trim();if(!n)return e;const r=yc(),o=C2(r);if(o.length===0)throw new Error("No translation provider is configured");const a=pf(t),i=`${o.join(",")}\0${a.code}\0${n}`,s=aa.get(i);if(s)return s;const l=[];for(const c of o)try{const u=await J2(c,e,r,a.code);if(u.trim()){if(aa.size>=D2){const d=aa.keys().next();d.done||aa.delete(d.value)}return aa.set(i,u),u}l.push(`${c}: empty response`)}catch(u){l.push(`${c}: ${u instanceof Error?u.message:String(u)}`)}throw new Error(l.join("; ")||"Translation failed")}const kc="data-ehx-linkified",Q2=new Set(["A","SCRIPT","STYLE","CODE","PRE","TEXTAREA"]);function gf(e){if(!e)return Number.NaN;const t=e.replace(/[^\d]/g,"");return t?Number.parseInt(t,10):Number.NaN}function eP(e){switch(e){case"masterwork":return h("enh.tierMasterwork");case"excellent":return h("enh.tierExcellent");case"good":return h("enh.tierGood");case"average":return h("enh.tierAverage");case"low":return h("enh.tierLow")}}function tP(e){switch(e){case"masterwork":case"excellent":return"success";case"good":return"default";case"average":return"warning";case"low":return"destructive"}}function nP(e){const t=[],n=[],r=[],o=[];let a=null;const i=Array.from(document.querySelectorAll(".c1"));for(const s of i){const l=s.querySelector(".c2"),c=s.querySelector(".c6");if(!l||!c||l.querySelector('[data-ehx-cmt-tr="1"]'))continue;const u=(c.innerText||c.textContent||"").trim();if(!u)continue;const d=document.createElement("button");d.type="button",d.className="ehx-cmt-translate-btn",d.dataset.ehxCmtTr="1",d.textContent=h("comment.translate");let p=null,m=!1;d.addEventListener("click",()=>{if(m)return;if(p){p.hidden=!p.hidden,d.textContent=p.hidden?h("comment.translate"):h("comment.showOriginal");return}const x=un().lensTargetLang||"ru";m=!0,d.disabled=!0,d.textContent=h("comment.translating"),Z2(u,x).then(f=>{const v=document.createElement("div");v.className="ehx-cmt-translated";const y=document.createElement("div");y.className="ehx-cmt-translated-head",y.textContent=`${h("comment.translatedTo")} ${x.toUpperCase()}`;const b=document.createElement("div");b.textContent=f,v.append(y,b),c.insertAdjacentElement("afterend",v),p=v,o.push(v),d.textContent=h("comment.showOriginal")}).catch(()=>{d.textContent=h("comment.translateError")}).finally(()=>{m=!1,d.disabled=!1})});const _=l.querySelector(".c4")||l.querySelector(".c5");_?l.insertBefore(d,_):l.appendChild(d),o.push(d)}if(e.commentUrlLinks){const s=Array.from(document.querySelectorAll(".c6"));for(const l of s){if(l.hasAttribute(kc))continue;l.setAttribute(kc,"1"),n.push(l);const c=document.createTreeWalker(l,NodeFilter.SHOW_TEXT),u=[];let d;for(;d=c.nextNode();){if(!(d instanceof Text)||!d.nodeValue||!/https?:\/\//i.test(d.nodeValue))continue;let p=d.parentElement,m=!1;for(;p&&p!==l;){if(Q2.has(p.tagName)){m=!0;break}p=p.parentElement}m||u.push(d)}for(const p of u){const m=p.parentNode;if(!m)continue;const _=vk(p.nodeValue??"");if(!_.some(v=>v.type==="url"))continue;const x=[],f=document.createDocumentFragment();for(const v of _)if(v.type==="url"){const y=document.createElement("a");y.href=v.value,y.textContent=v.value,y.target="_blank",y.rel="noopener noreferrer",x.push(y),f.appendChild(y)}else{const y=document.createTextNode(v.value);x.push(y),f.appendChild(y)}m.replaceChild(f,p),t.push({parent:m,original:p,inserted:x})}}}if(e.commentHideUsers.trim()||e.commentHideKeywords.trim()){const s=Array.from(document.querySelectorAll(".c1"));for(const l of s){const c=l.querySelector(".c3 a")?.textContent??l.querySelector(".c3")?.textContent??"",u=l.querySelector(".c6")?.textContent??"";bk(c,u,e.commentHideUsers,e.commentHideKeywords)&&(r.push({node:l,prevDisplay:l.style.display}),l.style.display="none")}}if(e.alternativeRating&&!document.querySelector('.ehx-hero, div.gm[data-ehx-replaced="1"]')){const s=gf(document.getElementById("favcount")?.textContent),l=gf(document.getElementById("rating_count")?.textContent),c=document.getElementById("rating_label"),u=pm(s,l);if(c&&u){const d=u.ratio.toFixed(u.ratio>=10?1:2),p=`${eP(u.tier)} · ${d}x`,m=on({text:p,variant:tP(u.tier),title:`Favs / Ratings = ${s} / ${l} (${d})`});a=go([m],{theme:"dark"}),a.style.display="flex",a.style.justifyContent="center",a.style.marginTop="6px",(document.getElementById("gdr")??c.closest("table")?.parentElement??c.parentElement)?.appendChild(a)}}return()=>{for(const s of t){if(!s.parent.isConnected)continue;const l=s.inserted[0];if(!(!l||l.parentNode!==s.parent)){s.parent.insertBefore(s.original,l);for(const c of s.inserted)c.parentNode===s.parent&&s.parent.removeChild(c)}}for(const s of n)s.removeAttribute(kc);for(const s of r)s.node.style.display=s.prevDisplay;for(const s of o)s.remove();a?.remove(),a=null}}const rP="ehx-enh-hover",wr=12,oP=.4,aP=4,iP=`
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
`;function sP(e){const t=e.closest(".gl1t, #gdt > a, #gdt > div");if(!t)return null;const n=e instanceof HTMLImageElement?e:t.querySelector("img");if(n){const o=n.currentSrc||n.getAttribute("src")||"";if(o)return{src:o,host:t}}const r=t.matches('[style*="background"]')?t:t.querySelector('[style*="background"]');if(r){const a=(r.style.backgroundImage||r.style.background||"").match(/url\(["']?([^"')]+)["']?\)/i);if(a?.[1])return{src:a[1],host:t}}return null}function lP(e){St(rP,iP);const t=Ft(),n=w("img",{className:"ehx-hp-img",alt:""}),r=w("div",{className:"ehx-hp-hud"}),o=w("div",{className:"ehx-hp-box",hidden:!0},[n,r]);t.appendChild(o);let a=null,i=null,s=null,l=!1,c=!1,u=1,d=340,p=440,m=0,_=0,x=0,f=0,v=!1,y=0,b=0,g=0,k=0,S=!1;const A=()=>{const $=Math.round(u*100);r.textContent=`${$}% · ${c?"Cover":"Contain"}`},L=()=>{const $=Math.max(120,window.innerWidth-wr*2),W=Math.max(120,window.innerHeight-wr*2),H=Math.min($,Math.max(160,Math.round(d*u))),re=Math.min(W,Math.max(160,Math.round(p*u))),z=Math.max(wr,Math.min(m,window.innerWidth-H-wr)),D=Math.max(wr,Math.min(_,window.innerHeight-re-wr));o.style.width=`${H}px`,o.style.height=`${re}px`,o.style.left=`${Math.round(z)}px`,o.style.top=`${Math.round(D)}px`,m=z,_=D,A()},E=($,W)=>{const re=Math.round(d*u),z=Math.round(p*u);m=$+18+re<window.innerWidth-wr?$+18:$-18-re,_=W-Math.round(z/2),L()},C=()=>{a!==null&&(window.clearTimeout(a),a=null),i!==null&&(window.clearTimeout(i),i=null)},T=()=>{C(),l=!1,s=null,v=!1,o.classList.remove("ehx-hp-box--drag"),o.hidden=!0},R=($,W)=>{s=W,u=1,c=!1,n.classList.remove("ehx-hp-img--cover"),n.src=$,o.hidden=!1,l=!0,E(x,f)},q=$=>{const W=$.target;if(!W)return;const H=sP(W);if(!H)return;if(H.host===s&&l){i!==null&&(window.clearTimeout(i),i=null);return}if(H.host===s&&a!==null)return;C(),s=H.host,x=$.clientX,f=$.clientY;const re=Math.max(0,e.hoverPreviewDelayMs);a=window.setTimeout(()=>{a=null,R(H.src,H.host)},re)},te=$=>{x=$.clientX,f=$.clientY},V=$=>{if(!s)return;const W=$.relatedTarget;if(!(W&&s.contains(W))&&!S){if(!l){C(),s=null;return}i!==null&&window.clearTimeout(i),i=window.setTimeout(()=>{S||T()},120)}},j=$=>{if(!l)return;$.preventDefault();const W=$.deltaY<0?1:-1;u=Math.max(oP,Math.min(aP,u*Math.pow(1.2,W))),L()},Q=$=>{if(l){if($.key==="Escape"){$.preventDefault(),T();return}if($.code==="Space"||$.key===" "){const W=document.activeElement;if(W instanceof HTMLInputElement||W instanceof HTMLTextAreaElement||W instanceof HTMLSelectElement||W instanceof HTMLElement&&W.isContentEditable)return;$.preventDefault(),c=!c,n.classList.toggle("ehx-hp-img--cover",c),A()}}},Y=()=>{S=!0,i!==null&&(window.clearTimeout(i),i=null)},B=()=>{S=!1,l&&!v&&T()},N=$=>{$.button!==0||!l||($.preventDefault(),v=!0,y=$.clientX,b=$.clientY,g=m,k=_,o.classList.add("ehx-hp-box--drag"),o.setPointerCapture?.($.pointerId))},ae=$=>{v&&(m=g+($.clientX-y),_=k+($.clientY-b),L())},P=$=>{v&&(v=!1,o.classList.remove("ehx-hp-box--drag"),o.releasePointerCapture?.($.pointerId))},O=()=>{if(!l||n.naturalWidth<=0||n.naturalHeight<=0)return;const $=n.naturalWidth/n.naturalHeight;$>=1?(d=Math.min(480,Math.max(300,Math.round(320*$))),p=Math.round(d/$)):(p=Math.min(520,Math.max(320,440)),d=Math.round(p*$)),L()};return n.addEventListener("load",O),o.addEventListener("mouseenter",Y),o.addEventListener("mouseleave",B),o.addEventListener("pointerdown",N),o.addEventListener("pointermove",ae),o.addEventListener("pointerup",P),o.addEventListener("pointercancel",P),document.addEventListener("mouseover",q,!0),document.addEventListener("mousemove",te,!0),document.addEventListener("mouseout",V,!0),document.addEventListener("keydown",Q,!0),window.addEventListener("wheel",j,{passive:!1}),()=>{T(),n.removeEventListener("load",O),o.removeEventListener("mouseenter",Y),o.removeEventListener("mouseleave",B),o.removeEventListener("pointerdown",N),o.removeEventListener("pointermove",ae),o.removeEventListener("pointerup",P),o.removeEventListener("pointercancel",P),document.removeEventListener("mouseover",q,!0),document.removeEventListener("mousemove",te,!0),document.removeEventListener("mouseout",V,!0),document.removeEventListener("keydown",Q,!0),window.removeEventListener("wheel",j),o.remove()}}const cP="ehx-enh-mpv-light",dP="ehx-enh-mpv-shadow",ia="data-ehx-mpv-fit",uP=`
html[${ia}="height"] #pane_images img {
  max-height: 100vh !important;
  width: auto !important;
  max-width: 100vw !important;
  object-fit: contain;
}

html[${ia}="width"] #pane_images img {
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

@media (hover: hover) and (pointer: fine) {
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
}
`,pP=`
.__P__-mpv-bar {
  position: fixed;
  left: 50%;
  bottom: max(14px, env(safe-area-inset-bottom));
  transform: translateX(-50%);
  z-index: 75;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  box-sizing: border-box;
  width: max-content;
  max-width: calc(100vw - 16px);
  max-height: 45dvh;
  overflow: auto;
  flex-wrap: wrap;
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

@media (max-width: 760px) {
  .__P__-mpv-bar {
    border-radius: 16px;
    gap: 3px;
    padding: 5px;
  }
  .__P__-mpv-bar > button {
    padding-inline: 7px;
    font-size: 11px;
  }
}

.__P__-mpv-page,
.__P__-mpv-zoom-val {
  font: inherit;
  background: transparent;
  border: none;
  color: inherit;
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
`;function sa(){const e=Array.from(document.querySelectorAll('#pane_images > .mi0, #pane_images > div[id^="image_"]'));return e.length>0?e:Array.from(document.querySelectorAll("#pane_images img"))}function Mi(e,t=window.innerHeight){if(e.length===0)return 0;const n=t*.35;let r=0,o=Number.POSITIVE_INFINITY;for(let a=0;a<e.length;a++){const i=e[a];if(!i)continue;const s=i.getBoundingClientRect();if(s.bottom<=s.top)continue;const l=Math.min(Math.abs(s.top-n),Math.abs(s.bottom-n));if(s.top<=n&&s.bottom>=n)return a;l<o&&(o=l,r=a)}return r}function hP(e){if(!(e instanceof HTMLElement))return!1;const t=e.tagName;return t==="INPUT"||t==="TEXTAREA"||t==="SELECT"||t==="BUTTON"||t==="A"||e.isContentEditable}function Pc(e){return!e||/^data:/i.test(e)||/\/(?:blank|loading)\.(?:png|gif|webp)(?:[?#]|$)/i.test(e)}function mP(){St(dP,pP);const e=Ft(),t=document.createElement("style");t.id=cP,t.textContent=uP,(document.head??document.documentElement).appendChild(t);let n="height",r=100,o=!0;const a=new WeakMap,i=tt()==="ru";document.documentElement.setAttribute(ia,n);const s=_t(location.href),l=s?mi(s.key):null;let c=null;const u=w("button",{type:"button",className:"ehx-mpv-page",textContent:"1 / 1"});u.title=h("reader.jumpPrompt");const d=w("button",{type:"button",className:"ehx-mpv-zoom-val",textContent:"100%"});d.title=h("reader.panel.reset");const p=P=>{r=Math.max(50,Math.min(200,Math.round(P))),d.textContent=`${r}%`,r===100?(document.documentElement.removeAttribute("data-ehx-mpv-zoom"),document.documentElement.style.removeProperty("--ehx-mpv-zoom")):(document.documentElement.setAttribute("data-ehx-mpv-zoom","custom"),document.documentElement.style.setProperty("--ehx-mpv-zoom",String(r)))};d.addEventListener("click",()=>p(100));const m=ie({label:"-",variant:"ghost",size:"sm",ariaLabel:i?"Уменьшить":"Zoom out",onClick:()=>p(r-15)}),_=ie({label:"+",variant:"ghost",size:"sm",ariaLabel:i?"Увеличить":"Zoom in",onClick:()=>p(r+15)}),x=i?"Хранить":"Keep",f=ie({label:x,variant:"outline",size:"sm",ariaLabel:i?"Сохранять загруженные изображения":"Keep loaded images in DOM",onClick:()=>{o=!o;const P=f.querySelector("span");P&&(P.textContent=o?x:h("common.lang.auto")),f.setAttribute("aria-pressed",String(o))}});f.setAttribute("aria-pressed",String(o));const v=ie({label:h("enh.fitHeight"),variant:"outline",size:"sm",onClick:()=>{p(100),n=n==="height"?"width":"height",document.documentElement.setAttribute(ia,n);const P=v.querySelector("span");P&&(P.textContent=h(n==="height"?"enh.fitHeight":"enh.fitWidth"))}});let y=!1,b=!1;const g=new Map,k=async(P,O,$)=>{if(b||y||bt())return;const W=P.getAttribute("src");b=!0;try{const H=$?`mpv:${O}:${Date.now()}`:`mpv:${O}`,re=await $h(H,O,!1);if(y||!$&&!o||!P.isConnected||P.getAttribute("src")!==W)return;const z=g.get(P),D=z?.blob===W?z.original:W;g.set(P,{original:D,blob:re,url:O}),P.src=re}catch(H){$&&!y&&H instanceof Error&&we({title:H.message,variant:"destructive"})}finally{b=!1}},S=()=>{if(b||bt())return;const P=sa(),O=Mi(P),$=P[O];if(!$)return;const W=$.querySelector('a[onclick*="reload"], .mimg ~ a, a.mr');if(W){W.click();return}const H=$ instanceof HTMLImageElement?$:$.querySelector("img");if(H){const re=/^https?:/.test(H.src)&&!Pc(H.src)?H.src:g.get(H)?.url??a.get($);re&&k(H,re,!0)}},A=()=>{document.fullscreenElement?document.exitFullscreen?.().catch(()=>{}):document.documentElement.requestFullscreen?.().catch(()=>{})},L=ie({label:h("reader.reload"),variant:"ghost",size:"sm",onClick:S}),E=ie({label:h("reader.fullscreen"),variant:"ghost",size:"sm",onClick:A});let C=null;const T=w("div",{className:"ehx-mpv-bar"},[u,m,d,_,v,f,L,E]);e.appendChild(T);const R=(P,O)=>{!s||O<=0||(c!==null&&clearTimeout(c),c=setTimeout(()=>{c=null,xr(s.key,{lastPage:P,totalPages:O})},2e3))},q=()=>{const P=sa();if(!P.length){u.textContent="– / –";return}const O=P.length,$=Mi(P)+1;B(P,$-1),u.textContent=`${$} / ${O}`,C&&l?.lastPage&&$>=l.lastPage&&(C.remove(),C=null),(!C||$>1)&&R($,O)},te=P=>{const O=sa();if(O.length===0)return;const $=Math.max(0,Math.min(O.length-1,P));O[$]?.scrollIntoView({behavior:"auto",block:"start"}),q()};if(l?.lastPage&&l.lastPage>1){const P=l.lastPage;C=ie({label:`${h("reader.resume")} ${P}`,variant:"default",size:"sm",onClick:()=>{te(P-1),C?.remove(),C=null}}),T.insertBefore(C,T.firstChild)}u.addEventListener("click",()=>{const P=sa(),O=Math.max(1,P.length),$=Math.min(O,Mi(P)+1),W=document.createElement("input");W.type="number",W.min="1",W.max=String(O),W.value=String($),W.className="ehx-mpv-jump-input";const H=()=>{W.parentNode===T&&T.replaceChild(u,W),q()};W.addEventListener("keydown",re=>{if(re.stopPropagation(),re.key==="Enter"){const z=Number.parseInt(W.value,10);H(),Number.isFinite(z)&&z>=1&&te(z-1)}else re.key==="Escape"&&H()}),W.addEventListener("blur",H),T.replaceChild(W,u),W.focus(),W.select()});const V=P=>{P.ctrlKey&&(P.preventDefault(),p(r+(P.deltaY<0?10:-10)))},j=P=>{if(P.defaultPrevented||P.ctrlKey||P.metaKey||P.altKey||hP(P.composedPath()[0]??P.target))return;const O=sa(),$=Mi(O);switch(P.key){case"ArrowRight":case" ":P.preventDefault(),O.length>0?te($+1):window.scrollBy(0,window.innerHeight*.9);break;case"ArrowLeft":case"Backspace":P.preventDefault(),O.length>0?te($-1):window.scrollBy(0,-window.innerHeight*.9);break;case"Home":P.preventDefault(),te(0);break;case"End":P.preventDefault(),te(O.length-1);break;case"f":case"F":P.preventDefault(),A();break;case"r":case"R":P.preventDefault(),P.repeat||S();break}};let Q=null;const Y=()=>{Q===null&&(Q=window.requestAnimationFrame(()=>{Q=null,q()}))},B=(P,O)=>{for(const[$,W]of g)(!$.isConnected||$.src!==W.blob)&&g.delete($);for(const $ of P.slice(Math.max(0,O-1),O+2)){const W=$ instanceof HTMLImageElement?$:$.querySelector("img");if(W){if(W.complete&&W.naturalWidth>0&&/^https?:/.test(W.src)&&!Pc(W.src))a.set($,W.src);else if(o&&!b&&Pc(W.src)){const H=a.get($);H&&$===P[O]&&!bt()&&(a.delete($),k(W,H,!1))}}}},N=document.getElementById("pane_images"),ae=N?new MutationObserver(Y):null;return N&&ae&&ae.observe(N,{childList:!0,subtree:!0,attributes:!0,attributeFilter:["src"]}),window.addEventListener("scroll",Y,{passive:!0}),N?.addEventListener("scroll",Y,{passive:!0}),N?.addEventListener("load",Y,!0),window.addEventListener("resize",Y),window.addEventListener("wheel",V,{passive:!1}),document.addEventListener("keydown",j),q(),()=>{y=!0,window.removeEventListener("scroll",Y),N?.removeEventListener("scroll",Y),N?.removeEventListener("load",Y,!0),window.removeEventListener("resize",Y),window.removeEventListener("wheel",V),document.removeEventListener("keydown",j),Q!==null&&(window.cancelAnimationFrame(Q),Q=null),c!==null&&(clearTimeout(c),c=null),ae?.disconnect();for(const[P,{original:O,blob:$}]of g)!P.isConnected||P.src!==$||(O===null?P.removeAttribute("src"):P.setAttribute("src",O));g.clear(),T.remove(),t.remove(),document.documentElement.removeAttribute(ia),document.documentElement.removeAttribute("data-ehx-mpv-zoom"),document.documentElement.style.removeProperty("--ehx-mpv-zoom")}}const fP="ehx-enh-quickfav",gP=`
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
`;function xf(e){St(fP,gP),cp(document);const t=cl();let n=!1;const r=mt({placeholder:h("enh.favNote"),ariaLabel:h("enh.favNote")}),o=w("div",{className:"ehx-qf-grid"}),a=[];let i=null;const s=d=>{n=d;for(const p of a)p.disabled=d;c.disabled=d},l=async d=>{if(!n){s(!0);try{if(!(await E0({gid:e.gid,token:e.token,favcat:d,favnote:d==="favdel"?"":r.value.trim()})).ok){we({title:h("enh.favFailed"),variant:"destructive"}),s(!1);return}const m=d==="favdel"?null:t[d]??`Favorites ${d}`;e.onUpdated?.(d,m),we({title:m?`${h("enh.favSaved")}: ${m}`:h("enh.favSaved"),variant:"success"}),i?.close()}catch{we({title:h("enh.favFailed"),variant:"destructive"}),s(!1)}}};t.forEach((d,p)=>{const m=w("span",{className:"ehx-qf-dot"});m.style.backgroundColor=Ja[p]??"#71717a",m.setAttribute("aria-hidden","true");const _=w("button",{type:"button",className:"ehx-qf-cat",onClick:()=>{l(p)}},[m,w("span",{className:"ehx-qf-name",textContent:d})]);a.push(_),o.appendChild(_)});const c=ie({label:h("enh.favRemove"),variant:"destructive",size:"sm",onClick:()=>{l("favdel")}}),u=w("div",{},[o,w("div",{className:"ehx-qf-note"},[r])]);return i=Tr({title:h("enh.favTitle"),size:"sm",content:u,footer:[c]}),i.open(),i}function xP(){const e=document.getElementById("gdf"),t=document.getElementById("favoritelink");if(!e&&!t)return()=>{};const n=_t(location.href);if(!n)return()=>{};let r=null;const o=i=>{if(i.button!==0||i.ctrlKey||i.shiftKey||i.altKey||i.metaKey)return;const s=i.target;s&&(!s.closest("#favoritelink")&&!s.closest("#gdf")||(i.preventDefault(),i.stopImmediatePropagation(),r?.close(),r=xf({gid:n.gid,token:n.token,onUpdated:(l,c)=>{const u=document.getElementById("favoritelink");u&&(u.textContent=c?` ${c}`:" Add to Favorites");const d=document.querySelector("#fav .i");d&&(l==="favdel"?(d.style.backgroundImage="",d.style.backgroundColor="",d.removeAttribute("title")):(d.style.backgroundColor=Ja[l]??"",c&&(d.title=c)))}})))},a=e??t;return a.addEventListener("click",o,!0),()=>{a.removeEventListener("click",o,!0),r?.close(),r=null}}const bP="ehx-enh-popups",bf="ehx-enh-popups-light",_f="data-ehx-arch-btn",_P=`
.__P__-pop-list {
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.__P__-pop-card {
  min-width: 0;
  overflow-wrap: anywhere;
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
  grid-template-columns: repeat(auto-fit, minmax(min(200px, 100%), 1fr));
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
  height: min(480px, 62vh);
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
  grid-template-columns: repeat(auto-fit, minmax(max(30%, min(112px, 100%)), 1fr));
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
  overflow-wrap: anywhere;
}

.__P__-pop-seed--ok {
  color: color-mix(in srgb, var(--__P__-success) 63%, var(--__P__-foreground));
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
  color: color-mix(in srgb, var(--__P__-success) 63%, var(--__P__-foreground));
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
`,vP=`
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
`;function yP(e){return e?e.match(/popUp\(\s*['"]([^'"]+)['"]/)?.[1]??null:null}function rr(e,t){if(!e.trim()||e.trim().startsWith("#"))return null;try{const n=new URL(e,t);return n.username||n.password||n.protocol!=="https:"&&n.protocol!=="http:"?null:n.toString()}catch{return null}}function co(e){const{origin:t}=new URL(e);return t==="https://exhentai.org"||t==="https://e-hentai.org"}function vf(e){return Qt(e)?Promise.resolve():navigator.clipboard?.writeText?navigator.clipboard.writeText(e):Promise.reject(new Error("Clipboard unavailable"))}function wP(e){const t=document.createElement("a");t.href=e,t.target="_blank",t.rel="noopener noreferrer",t.setAttribute("download",""),document.body.appendChild(t),t.click(),t.remove()}function Sc(e,t){const r=(e.getAttribute("onclick")??"").match(/document\.location\s*=\s*['"]([^'"]+)['"]/);if(r?.[1]){const o=rr(r[1],t);if(o)return o}return rr(e.getAttribute("href")??"",t)}function kP(e){try{const t=new URL(e,location.href),n=t.searchParams.get("gid"),r=t.searchParams.get("t");if(n&&r)return{gid:n,token:r,baseUrl:`${t.origin}/gallerytorrents.php?gid=${encodeURIComponent(n)}&t=${encodeURIComponent(r)}`}}catch{}return{gid:null,token:null,baseUrl:null}}function uo(e,t,n){const r=n==="ok"?"ehx-pop-stat-v ehx-pop-seed--ok":n==="zero"?"ehx-pop-stat-v ehx-pop-seed--zero":"ehx-pop-stat-v";return w("div",{className:"ehx-pop-stat-cell"},[w("span",{className:"ehx-pop-stat-k",textContent:e}),w("span",{className:r,textContent:t,title:t})])}function po(e,t,n){return w("span",{className:n?"ehx-pop-pill --ok":"ehx-pop-pill"},[w("span",{textContent:e}),w("strong",{textContent:t})])}function PP(e,t,n,r){const o=w("div",{className:"ehx-pop-list"}),a=_t(location.href)?.key??null,i=kP(n),s=i.gid&&i.token?`${i.gid}:${i.token}`:a,l=()=>{s&&to(s)},c=e.querySelector("#ett");if(c){const m=e.querySelector("#torrentinfo h1")?.textContent?.trim()||"Torrent",_=new Map;for(const E of Array.from(c.querySelectorAll("tr"))){const C=Array.from(E.querySelectorAll("td"));for(let T=0;T+1<C.length;T+=2){const R=C[T]?.textContent?.replace(/:\s*$/,"").trim().toLowerCase()??"",q=C[T+1]?.textContent?.replace(/\s+/g," ").trim()??"";R&&q&&_.set(R,q)}}const x=Array.from(e.querySelectorAll('#torrentinfo a[href*=".torrent"]'));let f=null,v=null;for(const E of x){const C=(E.textContent??"").toLowerCase(),T=rr(E.getAttribute("href")??"",n),R=Sc(E,n);C.includes("redistributable")?v||(v=T||R):C.includes("personalized")?f||(f=R||T):f?v||(v=T||R):f=R||T}const y=f||v,b=(y?vi(y):null)||(v?vi(v):null),g=_.get("seeds")??"0",k=Number.parseInt(g,10)||0,S=[w("div",{className:"ehx-pop-torrent-name",textContent:m}),w("div",{className:"ehx-pop-stat-grid"},[uo("Size",_.get("size")??"—"),uo("Seeds",g,k>0?"ok":"zero"),uo("DLers",_.get("dlers")??"0"),uo("Posted",_.get("posted")??"—"),uo("Uploader",_.get("uploader")??"—"),uo("Completes",_.get("completes")??"0")])],A=e.querySelector("#etd")?.textContent?.trim()??"";A&&!/^no comments were given/i.test(A)&&S.push(w("div",{className:"ehx-pop-note",textContent:A}));const L=w("div",{className:"ehx-pop-actions"});if(y&&L.appendChild(ie({label:"Download .torrent",href:y,target:"_blank",variant:"default",size:"sm",onClick:l})),v&&v!==y&&L.appendChild(ie({label:"Redistributable",href:v,target:"_blank",variant:"outline",size:"sm",onClick:l})),t&&b&&L.appendChild(Ms({text:b,label:h("enh.magnet"),copiedLabel:h("common.copied"),variant:"outline",size:"sm",write:vf})),S.push(L),v&&v!==y&&S.push(w("p",{className:"ehx-pop-hint",textContent:"Personalized tracks your stats · Redistributable is shareable"})),i.baseUrl||i.gid&&i.token){const E=w("div",{className:"ehx-pop-footer-links"});i.baseUrl&&r?E.appendChild(ie({label:"All gallery torrents",variant:"ghost",size:"sm",onClick:()=>r(i.baseUrl)})):E.appendChild(w("span")),i.gid&&i.token&&E.appendChild(ie({label:"Open gallery ↗",href:`${location.origin}/g/${i.gid}/${i.token}/`,target:"_blank",variant:"ghost",size:"sm"})),S.push(E)}return o.appendChild(w("div",{className:"ehx-pop-card"},S)),o}const u=e.querySelector("#torrentinfo h1")?.textContent?.trim();u&&o.appendChild(w("p",{className:"ehx-pop-subtitle",textContent:u}));const d=Array.from(e.querySelectorAll("#torrentinfo form")).filter(m=>m.querySelector("table a[href]")),p=d.length>0?d:Array.from(e.querySelectorAll("#torrentinfo table"));for(const m of p){const _=m.querySelector('a[href*=".torrent"]')??m.querySelector("a[href]");if(!_)continue;const x=Sc(_,n),f=_.textContent?.trim()||"Torrent",v=m.querySelector('input[name="gtid"]')?.value?.trim()??"",y=m.textContent?.replace(/\s+/g," ").trim()??"",b=q=>y.match(q)?.[1]?.trim()??null,g=b(/Size:\s*([0-9.]+\s*[KMGT]?i?B)/i),k=b(/Seeds:\s*(\d+)/i),S=b(/Peers:\s*(\d+)/i),A=b(/Downloads:\s*(\d+)/i),L=b(/Posted:\s*(\d{4}-\d{2}-\d{2}\s+\d{2}:\d{2})/i),E=b(/Uploader:\s*(\S+)/i),C=w("div",{className:"ehx-pop-pills"});g&&C.appendChild(po("Size",g)),k!==null&&C.appendChild(po("Seeds",k,(Number.parseInt(k,10)||0)>0)),S!==null&&C.appendChild(po("Peers",S)),A!==null&&C.appendChild(po("DLs",A)),E&&C.appendChild(po("By",E)),L&&C.appendChild(po("Posted",L));const T=w("div",{className:"ehx-pop-actions"});if(x&&(T.appendChild(ie({label:"Download .torrent",href:x,target:"_blank",variant:"default",size:"sm",onClick:l})),t)){const q=vi(x);q&&T.appendChild(Ms({text:q,label:h("enh.magnet"),copiedLabel:h("common.copied"),variant:"outline",size:"sm",write:vf}))}if(v&&i.baseUrl&&r){const q=`${i.baseUrl}&gtid=${encodeURIComponent(v)}`;T.appendChild(ie({label:"Details",variant:"ghost",size:"sm",onClick:()=>r(q)}))}const R=x?w("a",{href:x,target:"_blank",rel:"noopener noreferrer",className:"ehx-pop-title",textContent:f,onclick:l}):w("div",{className:"ehx-pop-title",textContent:f});o.appendChild(w("div",{className:"ehx-pop-card"},[R,C.childNodes.length>0?C:null,T]))}if(o.querySelectorAll(".ehx-pop-card").length===0){const m=e.querySelector("#torrentinfo")?.textContent?.trim()||h("tracker.emptyTitle");o.appendChild(w("p",{className:"ehx-pop-muted",textContent:m}))}return o}function yf(e,t,n){const r=w("div",{className:"ehx-pop-list"}),o=e.querySelector("#db")??e.body;if(!o)return r.appendChild(w("p",{className:"ehx-pop-muted",textContent:h("tracker.emptyTitle")})),r;const a=_t(t)?.key??_t(location.href)?.key??null,i=()=>{a&&to(a)},s=d=>/click here to start downloading|already|free|continue/i.test(d),l=async(d,p,m)=>{const _=rr(d.getAttribute("action")||t,t);if(!_||!co(_)||new URL(_).origin!==new URL(t).origin){n(w("p",{className:"ehx-pop-muted",textContent:h("auth.msg.networkError")}));return}const x=new URLSearchParams;for(const f of Array.from(d.querySelectorAll("input")))!f.name||f.disabled||(f.type==="radio"||f.type==="checkbox")&&!f.checked||f.type!=="submit"&&x.append(f.name,f.value);p&&x.append(p,m),n(w("div",{className:"ehx-pop-loading",textContent:h("ts.loading")}));try{const f=await pt({method:"POST",url:_,headers:{"Content-Type":"application/x-www-form-urlencoded"},data:x.toString(),priority:10});if(!co(f.finalUrl||_))throw new Error("Unexpected archive origin");const v=_n(f.text);f.status>=200&&f.status<300&&i(),n(yf(v,f.finalUrl||_,n))}catch{n(w("p",{className:"ehx-pop-muted",textContent:h("auth.msg.networkError")}))}};for(const d of Array.from(o.querySelectorAll("p"))){const p=d.textContent?.replace(/\s+/g," ").trim();if(!p)continue;const m=d.querySelector("a[href]");if(m){const _=rr(m.getAttribute("href")??"",t);if(_){r.appendChild(ie({label:m.textContent?.trim()||_,href:_,target:"_blank",variant:"default",size:"sm",onClick:i}));continue}}r.appendChild(w("p",{className:"ehx-pop-text",textContent:p}))}const c=Array.from(o.querySelectorAll("form"));if(c.length>0){const d=w("div",{className:"ehx-pop-arch-row"});for(const p of c){const m=w("div",{className:"ehx-pop-card"}),_=Array.from(p.querySelectorAll("strong, div")).map(y=>y.textContent?.replace(/\s+/g," ").trim()).filter((y,b,g)=>!!y&&y.length<120&&g.indexOf(y)===b).slice(0,3);for(const y of _)m.appendChild(w("span",{className:"ehx-pop-muted",textContent:y}));const x=w("div",{className:"ehx-pop-actions"}),f=Array.from(p.querySelectorAll('input[type="submit"]'));for(const y of f)y.disabled||x.appendChild(ie({label:y.value||h("enh.archive"),variant:"default",size:"sm",onClick:()=>{l(p,y.name,y.value)}}));const v=Array.from(p.querySelectorAll("a[href]"));for(const y of v){const b=rr(y.getAttribute("href")??"",t);b&&x.appendChild(ie({label:y.textContent?.trim()||"Open",href:b,target:"_blank",variant:"outline",size:"sm"}))}x.children.length>0&&(m.appendChild(x),d.appendChild(m))}d.children.length>0&&r.appendChild(d)}const u=Array.from(o.querySelectorAll("a[href]")).filter(d=>!d.closest("form")&&!d.closest("p"));for(const d of u){const p=rr(d.getAttribute("href")??"",t);if(!p)continue;const m=d.textContent?.trim()||p;/window\.close/i.test(d.getAttribute("onclick")??"")||r.appendChild(ie({label:m,href:p,target:"_blank",variant:s(m)?"default":"outline",size:"sm",onClick:i}))}if(r.children.length===0){const d=o.textContent?.replace(/\s+/g," ").trim()||h("tracker.emptyTitle");r.appendChild(w("p",{className:"ehx-pop-text",textContent:d}))}return r}function SP(e,t){St(bP,_P);let n=null,r=null;const o=[],a=()=>{n?.isConnected||(n=document.getElementById(bf),n||(n=document.createElement("style"),n.id=bf,n.textContent=vP,(document.head??document.documentElement).appendChild(n)))},i=async(u,d,p,m)=>{r?.close();const _=w("div",{className:"ehx-pop-loading",textContent:h("ts.loading")}),x=Tr({title:u,size:"md",content:_});r=x,x.open();const f=y=>{x.body.replaceChildren(y)},v=async(y,b)=>{f(w("div",{className:"ehx-pop-loading",textContent:h("ts.loading")}));try{if(!co(y))throw new Error("Unexpected popup origin");const g=b?null:await pt({url:y,priority:10});if(!x.isOpen())return;const k=g?.finalUrl||y;if(!co(k))throw new Error("Unexpected popup origin");const S=b??_n(g?.text??"");f(p==="torrents"?PP(S,t.copyMagnet,k,A=>{v(A)}):yf(S,k,f))}catch{if(!x.isOpen())return;f(w("p",{className:"ehx-pop-muted",textContent:h("auth.msg.networkError")}))}};await v(d,m)},s=(u,d)=>{r?.close();const p=document.createElement("iframe");p.className="ehx-pop-iframe",p.src=d,p.setAttribute("loading","eager");const m=w("div",{className:"ehx-pop-frame-footer"},[ie({label:"Open in new tab",href:d,target:"_blank",variant:"outline",size:"sm"})]),_=w("div",{className:"ehx-pop-list"},[p,m]),x=Tr({title:u,size:"lg",content:_});r=x,x.open()},l=u=>{if(u.button!==0||u.ctrlKey||u.shiftKey||u.altKey||u.metaKey)return;const p=u.target?.closest('a[onclick*="popUp("], a[href*="gallerytorrents.php"], a[href*="archiver.php"], a[href*="gallerypopups.php"]');if(!p||p.closest("#ehx-root"))return;const m=yP(p.getAttribute("onclick"))||p.getAttribute("href");if(!m||m==="#")return;const _=rr(m,location.href);if(!_||!co(_))return;const x=new URL(_),f=x.pathname==="/archiver.php",v=x.pathname==="/gallerytorrents.php",y=x.pathname==="/gallerypopups.php"&&x.searchParams.get("act")==="addfav";if(v){const b=p.textContent?.trim()??"";if(e==="galleryDetail"&&t.quickSingleTorrent&&/\(1\)\s*$/.test(b)){u.preventDefault(),u.stopImmediatePropagation(),pt({url:_,priority:10}).then(g=>{const k=g.finalUrl||_;if(!co(k))throw new Error("Unexpected torrent origin");const S=_n(g.text),A=S.querySelector('#torrentinfo a[href*=".torrent"]'),L=A&&Sc(A,k);if(L&&/\.torrent$/i.test(new URL(L).pathname)){wP(L);return}i(h("enh.torrents"),k,"torrents",S)}).catch(()=>{we({title:h("auth.msg.networkError"),variant:"destructive"})});return}(t.betterPopups||t.copyMagnet)&&(u.preventDefault(),u.stopImmediatePropagation(),i(h("enh.torrents"),_,"torrents"));return}if(f&&t.betterPopups){u.preventDefault(),u.stopImmediatePropagation(),i(h("enh.archive"),_,"archive");return}if(y&&t.betterPopups){let b=0,g="";try{const k=new URL(_);b=Number.parseInt(k.searchParams.get("gid")??"",10)||0,g=k.searchParams.get("t")??""}catch{}if(!b||!g){const k=_t(location.href);if(!k)return;b=k.gid,g=k.token}u.preventDefault(),u.stopImmediatePropagation(),r?.close(),r=xf({gid:b,token:g,onUpdated:(k,S)=>{const A=document.getElementById("favoritelink");A&&(A.textContent=S?` ${S}`:" Add to Favorites")}});return}if(t.betterPopups&&p.getAttribute("onclick")?.includes("popUp(")){u.preventDefault(),u.stopImmediatePropagation();const b=p.textContent?.trim()||"ExHentai";s(b,_)}};(t.betterPopups||t.copyMagnet||t.quickSingleTorrent)&&document.addEventListener("click",l,!0);const c=()=>{if(!t.betterPopups||e!=="galleryList"&&e!=="favorites")return;a();const u=Array.from(document.querySelectorAll(".gl1t"));for(const d of u){const p=d.querySelector(".gldown");if(!p||p.querySelector(`[${_f}]`))continue;const m=d.querySelector('a[href*="/g/"]'),_=m?_t(m.href):null;if(!_)continue;const x=document.createElement("button");x.type="button",x.className="ehx-arch-btn",x.textContent=h("enh.archiveBtn"),x.title=h("enh.archive"),x.setAttribute("aria-label",h("enh.archive")),x.setAttribute(_f,"1"),x.addEventListener("click",f=>{f.preventDefault(),f.stopPropagation(),!x.disabled&&(x.disabled=!0,Za([{gid:_.gid,token:_.token}]).then(v=>{const y=v.get(_.key);if(!y?.archiver_key){we({title:h("auth.msg.networkError"),variant:"destructive"});return}const b=`${location.origin}/archiver.php?gid=${_.gid}&token=${encodeURIComponent(_.token)}&or=${encodeURIComponent(y.archiver_key)}`;i(h("enh.archive"),b,"archive")}).catch(()=>{we({title:h("auth.msg.networkError"),variant:"destructive"})}).finally(()=>{x.disabled=!1}))}),p.appendChild(x),o.push(x)}};return c(),{bindCards:c,cleanup:()=>{document.removeEventListener("click",l,!0),r?.close(),r=null;for(const u of o)u.remove();o.length=0,n?.isConnected&&n.remove(),n=null}}}const wf="ehx-torrent-table-style",kf="data-ehx-tt-toggle",Cc="ehx-tt-col",Ec="ehx-tt-cell",CP=`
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
`;function Pf(e,t){if(!e)return null;try{const n=new URL(e,t);return n.protocol!=="https:"&&n.protocol!=="http:"?null:n.toString()}catch{return null}}function EP(e,t,n){const r=Array.from(e.querySelectorAll("#torrentinfo table a[href]"));if(r.length===0)return null;const o=n?.trim().toLowerCase()??"";let a=null;if(o&&(a=r.find(l=>{const c=(l.textContent??"").trim().toLowerCase();return c&&(c===o||c.includes(o)||o.includes(c))})??null),a||(a=r[0]??null),!a)return null;const i=a.getAttribute("href")??"",s=Pf(i,t);return s?{downloadUrl:s,magnet:vi(s)}:null}function AP(e){return Qt(e)?Promise.resolve():navigator.clipboard?.writeText?navigator.clipboard.writeText(e):Promise.reject(new Error("Clipboard unavailable"))}function LP(e){const t=document.createElement("a");t.href=e,t.target="_blank",t.rel="noopener noreferrer",t.setAttribute("download",""),document.body.appendChild(t),t.click(),t.remove()}function TP(e){const t=document.querySelector("table.itg");if(!t||!location.pathname.startsWith("/torrents.php"))return{apply:()=>{},cleanup:()=>{}};let n=e.torrentTableActions;const r=new Map;let o=document.getElementById(wf);o||(o=document.createElement("style"),o.id=wf,o.textContent=CP,(document.head??document.documentElement).appendChild(o));const a=(u,d)=>{const p=r.get(u);if(p)return p;const m=pt({url:u,priority:10}).then(_=>{const x=_n(_.text);return EP(x,u,d)}).catch(()=>(r.delete(u),null));return r.set(u,m),m},i=()=>{t.querySelectorAll(`.${Cc}, .${Ec}`).forEach(u=>u.remove())},s=()=>{if(!n){i();return}const u=Array.from(t.querySelectorAll("tr"));for(const d of u){if(d.querySelector("th")){if(!d.querySelector(`.${Cc}`)){const g=document.createElement("th");g.className=Cc,g.textContent=h("enh.torrentColActions"),d.appendChild(g)}continue}if(d.querySelector(`.${Ec}`))continue;const p=d.querySelector('a[href*="gallerytorrents.php"]');if(!p)continue;const m=Pf(p.getAttribute("href")??"",location.href);if(!m)continue;const _=d.querySelector('a[href*="/g/"]'),x=_t(_?.href??"")?.key??null,f=p.textContent?.trim()??"",v=document.createElement("td");v.className=`itd ${Ec}`;const y=document.createElement("div");y.className="ehx-tt-actions";const b=document.createElement("button");if(b.type="button",b.className="ehx-tt-btn ehx-tt-btn--dl",b.textContent=h("enh.torrentDl"),b.title=h("enh.torrents"),b.addEventListener("click",g=>{if(g.preventDefault(),g.stopPropagation(),b.disabled)return;const k=b.textContent;b.disabled=!0,b.textContent="...",a(m,f).then(S=>{if(!S?.downloadUrl){we({title:h("auth.msg.networkError"),variant:"destructive"});return}x&&to(x),LP(S.downloadUrl)}).finally(()=>{b.disabled=!1,b.textContent=k})}),y.appendChild(b),e.copyMagnet){const g=document.createElement("button");g.type="button",g.className="ehx-tt-btn ehx-tt-btn--magnet",g.textContent=h("enh.magnet"),g.title=h("enh.copyMagnet"),g.addEventListener("click",k=>{if(k.preventDefault(),k.stopPropagation(),g.disabled)return;const S=g.textContent;g.disabled=!0,g.textContent="...",a(m,f).then(async A=>{if(!A?.magnet){we({title:h("auth.msg.networkError"),variant:"destructive"});return}await AP(A.magnet),g.textContent="✓",we({title:h("common.copied"),variant:"success",duration:1500}),setTimeout(()=>{g.isConnected&&(g.textContent=S)},1200)}).catch(()=>{we({title:h("auth.msg.networkError"),variant:"destructive"})}).finally(()=>{g.disabled=!1,g.textContent==="..."&&(g.textContent=S)})}),y.appendChild(g)}v.appendChild(y),d.appendChild(v)}};let l=null;const c=document.querySelector("#torrentform p")??document.querySelector("#torrentform");if(c&&!document.querySelector(`[${kf}="1"]`)){l=document.createElement("button"),l.type="button",l.className="ehx-tt-toggle",l.setAttribute(kf,"1");const u=()=>{l&&(l.textContent=h("enh.torrentTableToggle"),l.dataset.active=n?"1":"0",l.setAttribute("aria-pressed",n?"true":"false"))};u(),l.addEventListener("click",()=>{n=!n,ta({torrentTableActions:n}),u(),s()}),c.appendChild(l)}return s(),{apply:s,cleanup:()=>{i(),l?.remove(),o?.remove(),o=null}}}const MP="ehx-enh-jump",$P="ehx-enh-light",Sf="dawnDate",Cf="data-ehx-nav",la="ehx-kb-active",NP='.gl1t a[href*="/g/"], .gl3c a[href*="/g/"], .gl3e a[href*="/g/"], .glname a[href*="/g/"], .glthumb a[href*="/g/"]',zP=".gl1t, table.itg.gltc tr, table.itg.glte tr, table.itg.gltm tr",IP=`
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
`,RP=`
.${la} {
  outline: 2px solid var(--ehx-primary, #3b82f6) !important;
  outline-offset: 2px !important;
}
`;function DP(e){if(!(e instanceof HTMLElement))return!1;const t=e.tagName;return t==="INPUT"||t==="TEXTAREA"||t==="SELECT"||e.isContentEditable}function OP(){return new Date().toISOString().slice(0,10)}function BP(e){const t=e.id||"";if(t.startsWith("ta_"))return t.slice(3).replace(/_/g," ").trim()||null;const r=(e.getAttribute("href")||"").match(/\/tag\/([^?#]+)/i);if(r?.[1])try{return decodeURIComponent(r[1].replace(/\+/g," ")).trim()||null}catch{return r[1].replace(/\+/g," ").trim()||null}return e.textContent?.trim()||null}function Ef(e){if(e==="next"){const n=document.querySelector("a#unext, a#dnext, .searchnav a#unext");if(n?.href)return n}else{const n=document.querySelector("a#uprev, a#dprev, .searchnav a#uprev");if(n?.href)return n}const t=document.querySelectorAll(".ptt, .ptb");for(const n of Array.from(t)){const r=Array.from(n.querySelectorAll("a[href]"));for(const o of r){const a=o.textContent?.trim()??"";if(e==="next"&&(a===">"||a==="Next >"||/^next/i.test(a))||e==="prev"&&(a==="<"||a==="< Prev"||/^prev/i.test(a)))return o}}return null}let ho=null;function qP(e){const t=wi(),n=[];let r=!1;(e.page==="favorites"||e.page==="uconfig")&&cp(document),t.quickFavorite&&e.page==="galleryDetail"&&n.push(xP());let o=null;if(t.betterPopups||t.copyMagnet||t.quickSingleTorrent){const d=SP(e.page,t);o=d.bindCards,n.push(d.cleanup)}let a=null;if(e.page==="torrents"&&location.pathname.startsWith("/torrents.php")){const d=TP(t);a=d.apply,n.push(d.cleanup)}let i=null;if(e.page==="galleryList"||e.page==="favorites"||e.page==="galleryDetail"){const d=Y1(e.page);i=d.apply,n.push(d.cleanup)}if(t.thumbHoverPreview&&(e.page==="galleryList"||e.page==="favorites"||e.page==="galleryDetail")&&n.push(lP(t)),e.page==="galleryDetail"&&(t.commentUrlLinks||t.commentHideUsers.trim()||t.commentHideKeywords.trim()||t.alternativeRating)&&n.push(nP(t)),t.mpvEnhancer&&e.page==="mpv"&&n.push(mP()),t.japaneseTabTitle&&(e.page==="galleryDetail"||e.page==="mpv")){const d=document.title,m=document.getElementById("gj")?.textContent?.trim();if(m)document.title=m;else{const _=_t(location.href);_&&Za([{gid:_.gid,token:_.token}]).then(x=>{if(r)return;const f=x.get(_.key)?.title_jpn?.trim();f&&(document.title=f)}).catch(()=>{})}n.push(()=>{document.title=d})}if(t.improvedNavBar){const d=document.getElementById("nb");if(d){d.querySelectorAll(`[${Cf}="1"]`).forEach(x=>x.remove());const p=[],m=(x,f,v=!1)=>{const y=document.createElement("div");y.setAttribute(Cf,"1"),y.setAttribute("data-ehx-nav-ext","1");const b=document.createElement("a");b.href=f,b.textContent=x,v&&(b.target="_blank",b.rel="noopener noreferrer"),y.appendChild(b),d.appendChild(y),p.push(y)},_=e.site==="exhentai"?"ehentai":"exhentai";m(h(_==="ehentai"?"enh.switchEH":"enh.switchEX"),wk(location.href,_)),e.site==="exhentai"&&(d.querySelector('a[href*="forums.e-hentai.org"]')||m(h("enh.forums"),"https://forums.e-hentai.org/",!0),d.querySelector('a[href*="ehwiki.org"]')||m(h("enh.wiki"),"https://ehwiki.org/",!0)),n.push(()=>{for(const x of p)x.remove()})}}if(t.jumpButtons){St(MP,IP);const d=Ft(),p=ht("svg",{width:14,height:14,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor","stroke-width":2.2,"stroke-linecap":"round","stroke-linejoin":"round","aria-hidden":"true"},[ht("path",{d:"M12 19V5"}),ht("path",{d:"m5 12 7-7 7 7"})]),m=ht("svg",{width:14,height:14,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor","stroke-width":2.2,"stroke-linecap":"round","stroke-linejoin":"round","aria-hidden":"true"},[ht("path",{d:"M12 5v14"}),ht("path",{d:"m19 12-7 7-7-7"})]),_=ie({label:"",variant:"secondary",size:"sm",className:"ehx-enh-jump-btn",ariaLabel:h("ap.top"),onClick:()=>{window.scrollTo({top:0,behavior:"smooth"})}});_.title=h("ap.top"),_.appendChild(p);const x=ie({label:"",variant:"secondary",size:"sm",className:"ehx-enh-jump-btn",ariaLabel:h("ap.bottom"),onClick:()=>{const v=Math.max(document.documentElement.scrollHeight,document.body?.scrollHeight??0);window.scrollTo({top:v,behavior:"smooth"})}});x.title=h("ap.bottom"),x.appendChild(m);const f=w("div",{className:"ehx-enh-jump"},[_,x]);d.appendChild(f),n.push(()=>f.remove())}const s=new Map,l=()=>{if(!t.openInNewTab)return;const d=Array.from(document.querySelectorAll(NP));for(const p of d)s.has(p)||(s.set(p,{target:p.getAttribute("target"),rel:p.getAttribute("rel")}),p.setAttribute("target","_blank"),p.setAttribute("rel","noopener noreferrer"))};t.openInNewTab&&(l(),n.push(()=>{for(const[d,p]of s)p.target===null?d.removeAttribute("target"):d.setAttribute("target",p.target),p.rel===null?d.removeAttribute("rel"):d.setAttribute("rel",p.rel);s.clear()}));let c=()=>{};if(t.keyboardNav&&(e.page==="galleryList"||e.page==="favorites"||e.page==="galleryDetail")){const d=document.createElement("style");d.id=$P,d.textContent=RP,(document.head??document.documentElement).appendChild(d);let p=[],m=-1;const _=()=>Array.from(document.querySelectorAll(zP)).filter(y=>!!y.querySelector('a[href*="/g/"]'));c=()=>{p=_()},c();const x=()=>{for(const b of p)b.classList.remove(la);const y=document.querySelectorAll(`.${la}`);for(const b of Array.from(y))b.classList.remove(la)},f=y=>{if(p.length===0&&c(),p.length===0)return;x(),m=Math.max(0,Math.min(p.length-1,y));const b=p[m];b&&(b.classList.add(la),b.scrollIntoView({behavior:"smooth",block:"center"}))},v=y=>{if(!(y.ctrlKey||y.metaKey||y.altKey)&&!DP(y.target)){if(e.page==="galleryList"||e.page==="favorites"){if(y.key==="j"||y.key==="J"){y.preventDefault(),f(m<0?0:m+1);return}if(y.key==="k"||y.key==="K"){y.preventDefault(),f(m<0?0:m-1);return}}if(y.key==="ArrowLeft"){const b=Ef("prev");b?.href&&(y.preventDefault(),location.href=b.href)}else if(y.key==="ArrowRight"){const b=Ef("next");b?.href&&(y.preventDefault(),location.href=b.href)}}};document.addEventListener("keydown",v),n.push(()=>{document.removeEventListener("keydown",v),x(),d.remove()})}if(t.galleryTagSearch&&e.page==="galleryDetail"){const d=p=>{if(!p.altKey||p.button!==0)return;const _=p.target?.closest("#taglist a, .ehx-hero-tag");if(!_)return;const x=BP(_);x&&(p.preventDefault(),p.stopImmediatePropagation(),location.href=`${location.origin}/?f_search=${encodeURIComponent(x)}`)};document.addEventListener("click",d,!0),n.push(()=>{document.removeEventListener("click",d,!0)})}if(t.collectDawnReward){const d=OP();Ht(ea,Sf,"")!==d&&(Bt(ea,Sf,d),pt({method:"GET",url:"https://e-hentai.org/news.php",priority:1}).then(m=>{m.status<200||m.status>=300||((!m.finalUrl||m.finalUrl==="https://e-hentai.org/news.php")&&al(m.text),!r&&/eventpane|It is the dawn of a new day|Hath/i.test(m.text)&&we({title:h("enh.dawnCollected"),variant:"success"}))}).catch(()=>{}))}const u=()=>{o?.(),a?.(),i?.(),l(),c()};return window.addEventListener("ehx:page-appended",u),n.push(()=>{window.removeEventListener("ehx:page-appended",u)}),()=>{r=!0;for(let d=n.length-1;d>=0;d--)try{n[d]?.()}catch{}}}const HP={id:ea,name:()=>h("mod.gallery.enhancer.name"),description:()=>h("mod.gallery.enhancer.desc"),sites:["exhentai","ehentai"],pages:"any",defaultEnabled:!0,mount(e){ho?.();const t=qP(e);ho=t,e.onCleanup(()=>{t(),ho===t&&(ho=null)})},unmount(){ho?.(),ho=null}},FP=["gid","token","url","title","category","uploader","rating","pages","dateUploaded","dateFavorited","favcat","favcatTitle","favnote","thumbnail","tags"],UP=/(\d+)\s+pages?\b/i,jP=/Favorited:\s*(\d{4}-\d{2}-\d{2}(?:\s+\d{2}:\d{2})?)/i,WP=/favcat=(\d)/i,KP=/^Note:\s*/i,Af=/^data:image\//i;function VP(e){return e.trim().replace(/\/+$/,"")}function GP(e){const n=(e.getAttribute("style")??"").match(/background-position\s*:\s*([^;]+)/i);if(n&&n[1])return n[1].trim();const r=e;return r.style&&typeof r.style.backgroundPosition=="string"?r.style.backgroundPosition:""}function YP(e){const t=e.querySelector("img");if(!t)return null;const n=t.getAttribute("data-src")?.trim()??"",r=t.getAttribute("src")?.trim()??"";return n&&!Af.test(n)?n:r&&!Af.test(r)?r:n||r||null}function XP(e,t){for(const n of t){const r=Array.from(e.querySelectorAll(n));for(const o of r){const i=(o.textContent??"").match(UP);if(i&&i[1]){const s=Number.parseInt(i[1],10);if(Number.isFinite(s)&&s>=0)return s}}}return null}function JP(e){const t=e.querySelector('[id^="favorited_"]');if(t){const a=t.textContent?.trim()??"";if(a)return a}const o=(e.querySelector(".gl3e")?.textContent??e.textContent??"").match(jP);return o&&o[1]?o[1].trim():null}function ZP(e,t,n){const r=[t?.getAttribute("title"),e.querySelector(".glfav")?.getAttribute("title"),e.querySelector(".glfav")?.textContent,e.querySelector('[id^="posted_"]')?.getAttribute("title")];for(const o of r){const a=o?.trim();if(!a)continue;return{favcat:n.has(a)?n.get(a)??null:null,favcatTitle:a}}return{favcat:null,favcatTitle:null}}function QP(e){const t=e.querySelector('.glfnote, [id^="favnote_"]');return t&&(t.textContent??"").trim().replace(KP,"").trim()||null}function eS(e){const t={},n=Array.from(e.querySelectorAll(".gt, .gtl"));for(const r of n){const o=(r.getAttribute("title")||r.getAttribute("data-tag")||r.textContent||"").trim();if(!o)continue;const a=o.indexOf(":"),i=a>0?o.slice(0,a).trim().toLowerCase():"misc",s=a>0?o.slice(a+1).trim():o;if(!s)continue;const l=t[i]??(t[i]=[]);l.includes(s)||l.push(s)}return t}function tS(e,t,n,r){const o=e.querySelector('a[href*="/g/"]');if(!o)return null;const a=o.getAttribute("href")??"",i=_t(a);if(!i)return null;const l=(e.querySelector(".glink")?.textContent??o.getAttribute("title")??o.textContent??"").trim(),c=(e.querySelector(".cn, .cs")?.textContent??"").trim(),u=e.querySelector('[id^="posted_"]'),d=u?.textContent?.trim()||null,p=JP(e),_=e.querySelector('a[href*="/uploader/"]')?.textContent?.trim()||null,x=e.querySelector(".ir"),f=x?ip(GP(x)):null,{favcat:v,favcatTitle:y}=ZP(e,u,t),b=QP(e),g=YP(e),k=XP(e,r),S=eS(e);return{gid:i.gid,token:i.token,url:`${n}/g/${i.gid}/${i.token}/`,title:l,dateUploaded:d,dateFavorited:p,category:c,uploader:_,rating:f,favcat:v,favcatTitle:y,favnote:b,thumbnail:g,pages:k,tags:S}}function Lf(e,t){const n=new Map;return t&&t.forEach((o,a)=>{const i=o.trim();i&&a>=0&&a<=9&&n.set(i,a)}),Array.from(e.querySelectorAll(".ido > .nosel > .fp")).forEach((o,a)=>{const s=(o.getAttribute("onclick")??"").match(WP);let l=null;if(s&&s[1]?l=Number.parseInt(s[1],10):a<10&&!/show\s+all/i.test(o.textContent??"")&&(l=a),l===null||l<0||l>9)return;const c=Array.from(o.querySelectorAll("div")),u=(c.length>0?c[c.length-1]?.textContent:o.textContent)?.trim();u&&n.set(u,l)}),n}function Tf(e,t,n){const r=VP(n),o=jc(e);let a=[],i=[".gl3e div",".gl4c div",".gl5t div",".gl4m div"];o==="t"?(a=Array.from(e.querySelectorAll("div.itg.gld > div.gl1t")),i=[".gl5t div",".gl5t",".gl6t div","div"]):o==="e"?(a=Array.from(e.querySelectorAll("table.itg.glte tr")),i=[".gl3e div",".gl3e","td.gl2e div"]):o==="l"?(a=Array.from(e.querySelectorAll("table.itg.gltc tr")),i=[".gl4c div",".gl4c","td.gl4c"]):o==="m"||o==="p"?(a=Array.from(e.querySelectorAll("table.itg.gltm tr")),i=[".gl4m div",".gl4m","td.gl4m","td"]):a=Array.from(e.querySelectorAll("div.itg.gld > div.gl1t, table.itg tr"));const s=[];for(const l of a){const c=tS(l,t,r,i);c&&s.push(c)}return s}function Mf(e,t){const n=['.searchnav a[href*="next="]',"#dnext","#unext"];for(const r of n){const o=e.querySelector(r);if(!o)continue;const a=o.getAttribute("href")?.trim()??"";if(!(!a||a==="#"||/^javascript:/i.test(a)))try{const i=new URL(a,t).href;if(i===t)continue;return i}catch{continue}}return null}function Ac(e,t){return e.map(n=>t?`${n.url} - ${n.title}`:n.url).join(`
`)}function nS(e,t){return JSON.stringify({source_script:"exhentai-suite",source_site:t,date_generated:new Date().toISOString(),count:e.length,favorites:e},null,2)}function It(e){if(e==null)return"";const t=String(e);return/[",\r\n]/.test(t)?`"${t.replace(/"/g,'""')}"`:t}function rS(e){const t=[];for(const[n,r]of Object.entries(e))for(const o of r)t.push(n?`${n}:${o}`:o);return t.join("; ")}function oS(e){const t=[FP.join(",")];for(const n of e)t.push([It(n.gid),It(n.token),It(n.url),It(n.title),It(n.category),It(n.uploader),It(n.rating),It(n.pages),It(n.dateUploaded),It(n.dateFavorited),It(n.favcat),It(n.favcatTitle),It(n.favnote),It(n.thumbnail),It(rS(n.tags))].join(","));return t.join(`\r
`)}function Lc(e,t,n){const r=new Blob([t],{type:n}),o=URL.createObjectURL(r),a=document.createElement("a");a.href=o,a.download=e,a.style.display="none",document.body.appendChild(a);try{a.click()}finally{a.remove(),window.setTimeout(()=>URL.revokeObjectURL(o),1e3)}}const Tc=10,aS=1500,iS=15e3;function sS(){try{const e=window,t=e.AudioContext??e.webkitAudioContext;if(!t)return null;const n=new t,r=n.createOscillator(),o=n.createGain();return o.gain.value=0,r.connect(o),o.connect(n.destination),r.start(),n.state==="suspended"&&n.resume().catch(()=>{}),{stop:()=>{try{r.stop()}catch{}try{r.disconnect(),o.disconnect()}catch{}n.close().catch(()=>{})}}}catch{return null}}function $f(e,t){return e<=0||t.aborted?Promise.resolve():new Promise(n=>{const r=window.setTimeout(()=>{t.removeEventListener("abort",o),n()},e),o=()=>{window.clearTimeout(r),t.removeEventListener("abort",o),n()};t.addEventListener("abort",o,{once:!0})})}function Nf(e,t,n){let r=0;for(const o of n)t.has(o.gid)||(t.add(o.gid),e.push(o),r+=1);return r}async function lS(e,t,n,r,o){let a=new Error("Request failed");for(let i=1;i<=Tc;i+=1){if(r.aborted)throw new Error("Aborted");if(bt())throw new sn(Co());try{const s=await pt({method:"GET",url:e,priority:3,timeout:25e3});if(s.status>=200&&s.status<300)return{text:s.text,finalUrl:s.finalUrl||e};a=new Error(`HTTP ${s.status}`)}catch(s){if(s instanceof sn)throw s;a=s instanceof Error?s:new Error("Request failed")}if(r.aborted)throw new Error("Aborted");if(i<Tc){const s=Math.min(iS,aS*i);o({phase:"retrying",page:t,itemsCount:n,addedOnPage:0,currentUrl:e,message:`Retry ${i}/${Tc} after ${a.message} (waiting ${Math.round(s/1e3)}s)`}),await $f(s,r)}}throw a}async function cS(e){const{startUrl:t,delayMs:n,hideTable:r,signal:o,onProgress:a,onItems:i}=e,s=[],l=new Set,c=new Set([t]);let u=location.origin;try{u=new URL(t).origin}catch{}let d=null,p="";r&&(d=document.querySelector("table.itg, div.itg.gld"),d&&(p=d.style.display,d.style.display="none"));const m=sS();try{let _=Lf(document,cl()),x=1;const f=Tf(document,_,u),v=Nf(s,l,f);if(i?.(s),a({phase:"running",page:x,itemsCount:s.length,addedOnPage:v,currentUrl:t,message:`Page ${x}: parsed ${v} items (total ${s.length})`}),o.aborted)return a({phase:"stopped",page:x,itemsCount:s.length,addedOnPage:0,currentUrl:t,message:`Stopped at page ${x} (${s.length} items)`}),s;let y=Mf(document,t);for(;y&&!o.aborted&&!(c.has(y)||(c.add(y),await $f(n+Math.floor(Math.random()*400),o),o.aborted));){const b=x+1;let g;try{g=await lS(y,b,s.length,o,a)}catch(L){if(o.aborted)break;const E=L instanceof Error?L.message:"Request failed";return a({phase:"error",page:b,itemsCount:s.length,addedOnPage:0,currentUrl:y,message:`Failed on page ${b}: ${E}`}),s}if(o.aborted)break;const k=_n(g.text);_.size===0&&(_=Lf(k,cl()));const S=Tf(k,_,u),A=Nf(s,l,S);if(x=b,i?.(s),a({phase:"running",page:x,itemsCount:s.length,addedOnPage:A,currentUrl:g.finalUrl,message:`Page ${x}: parsed ${A} items (total ${s.length})`}),S.length===0)break;y=Mf(k,g.finalUrl)}return o.aborted?a({phase:"stopped",page:x,itemsCount:s.length,addedOnPage:0,currentUrl:y??t,message:`Stopped at page ${x} (${s.length} items)`}):a({phase:"done",page:x,itemsCount:s.length,addedOnPage:0,currentUrl:t,message:`Completed ${x} pages (${s.length} items)`}),s}finally{m?.stop(),d&&(d.style.display=p)}}const dS="ehx-fav-export",uS=/[?&](page|prev|next|jump)=/i,pS=`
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
`;let or=null,gn=null,ca=null;function Mc(){ca!==null&&(window.clearTimeout(ca),ca=null)}function $c(e){const t=Pt(),n=new Date().toISOString().slice(0,19).replace(/[:T]/g,"-");return`${t}-favorites-${n}.${e}`}function hS(){const e=new Date,t=String(e.getHours()).padStart(2,"0"),n=String(e.getMinutes()).padStart(2,"0"),r=String(e.getSeconds()).padStart(2,"0");return`${t}:${n}:${r}`}function zf(){if(Mc(),gn&&(gn.abort(),gn=null),or){const e=or;or=null,e.isOpen()&&e.close()}}function $i(){if(or&&or.isOpen())return;sr({mode:"adopted"}),St(dS,pS);let e=[],t=!0,n=!1;const o=uS.test(location.search)?lu({variant:"warning",title:h("fav.warnOffset")}):null,a=ie({label:h("fav.start"),variant:"default",size:"sm"}),i=Bd({className:"ehx-favexp-select",ariaLabel:h("fav.delay"),value:"2000",options:[{value:"1500",label:"1500 ms"},{value:"2000",label:"2000 ms"},{value:"3000",label:"3000 ms"},{value:"5000",label:"5000 ms"}]}),s=nt({id:"ehx-favexp-hide-table",checked:!1,ariaLabel:h("fav.hideTable")}),l=w("label",{className:"ehx-favexp-switch-label"},[s,w("span",{textContent:h("fav.hideTable")})]),c=Kx({value:0,max:100,ariaLabel:h("fav.title")}),u=w("span",{textContent:h("fav.idle")}),d=w("span",{textContent:`0 ${h("fav.pages")} / 0 ${h("fav.items")}`}),p=w("div",{className:"ehx-favexp-log"});p.setAttribute("role","log"),p.setAttribute("aria-live","polite");const m=Kn({rows:10,readOnly:!0,resize:"vertical",className:"ehx-favexp-preview",placeholder:h("fav.idle"),ariaLabel:h("fav.title")}),_=ie({label:h("fav.toggleTitles"),variant:"outline",size:"sm",disabled:!0}),x=ie({label:h("common.copy"),variant:"secondary",size:"sm",disabled:!0}),f=ie({label:h("fav.downloadTxt"),variant:"default",size:"sm",disabled:!0}),v=ie({label:h("fav.downloadJson"),variant:"default",size:"sm",disabled:!0}),y=ie({label:h("fav.downloadCsv"),variant:"default",size:"sm",disabled:!0});function b(R){const q=w("div",{className:"ehx-favexp-log-line",textContent:`[${hS()}] ${R}`});p.appendChild(q),p.scrollTop=p.scrollHeight}function g(){const R=e.length>0;m.value=R?Ac(e,t):"",_.disabled=!R,x.disabled=!R,f.disabled=!R,v.disabled=!R,y.disabled=!R}function k(R){n=R,i.disabled=R,s.disabled=R,a.textContent="",a.appendChild(w("span",{textContent:h(R?"fav.stop":"fav.start")})),a.className=R?"ehx-ui-btn ehx-ui-btn--destructive ehx-ui-btn--size-sm":"ehx-ui-btn ehx-ui-btn--default ehx-ui-btn--size-sm"}function S(R){d.textContent=`${R.page} ${h("fav.pages")} / ${R.itemsCount} ${h("fav.items")}`,b(R.message),R.phase==="running"||R.phase==="retrying"?(u.textContent=`${h("fav.running")}...`,Nr(c,null)):R.phase==="done"?(u.textContent=h("fav.done"),Nr(c,R.itemsCount>0?100:0),R.itemsCount===0&&b(h("fav.noHits"))):R.phase==="stopped"?(u.textContent=h("fav.stopped"),Nr(c,0)):R.phase==="error"&&(u.textContent=R.message,Nr(c,0))}function A(){if(n)return;e=[],p.textContent="",g();const R=new AbortController;gn=R,k(!0),Nr(c,null);const q=Number.parseInt(i.value,10),te=Number.isFinite(q)?q:1500,V=Ea(s);cS({startUrl:location.href,delayMs:te,hideTable:V,signal:R.signal,onProgress:S,onItems:j=>{e=j.slice(),g()}}).finally(()=>{gn===R&&(gn=null),k(!1)})}function L(){gn&&gn.abort()}a.addEventListener("click",()=>{n?L():A()}),_.addEventListener("click",()=>{t=!t,g()}),x.addEventListener("click",()=>{if(e.length===0)return;Qt(Ac(e,t))&&(we({title:h("common.copied"),duration:2e3}),Mc(),x.textContent="",x.appendChild(w("span",{textContent:h("common.copied")})),ca=window.setTimeout(()=>{ca=null,x.textContent="",x.appendChild(w("span",{textContent:h("common.copy")}))},1500))}),f.addEventListener("click",()=>{e.length!==0&&Lc($c("txt"),Ac(e,t),"text/plain;charset=utf-8")}),v.addEventListener("click",()=>{e.length!==0&&Lc($c("json"),nS(e,Pt()),"application/json;charset=utf-8")}),y.addEventListener("click",()=>{e.length!==0&&Lc($c("csv"),oS(e),"text/csv;charset=utf-8")});const E=w("div",{className:"ehx-favexp-stack"},[o,w("div",{className:"ehx-favexp-controls"},[a,w("div",{className:"ehx-favexp-field"},[w("span",{textContent:h("fav.delay")}),i]),l]),c,w("div",{className:"ehx-favexp-status"},[u,d]),p,m]),C=w("div",{className:"ehx-favexp-footer"},[_,w("div",{className:"ehx-favexp-footer-spacer"}),x,f,v,y]),T=Tr({title:h("fav.title"),size:"lg",content:E,footer:[C],onClose:()=>{Mc(),gn&&(gn.abort(),gn=null),or===T&&(or=null)}});or=T,T.open()}function mS(e){document.querySelectorAll('[data-ehx-fav-export="1"]').forEach(r=>{const o=r.querySelector(".fp:not(:has(.i))");o&&r.parentNode&&r.parentNode.insertBefore(o,r),r.remove()});const t=document.querySelector(".ido > .nosel");if(t){const r=t.querySelector(".fp:not(:has(.i))"),o=document.createElement("button");if(o.type="button",o.className="ehx-fav-export-btn",o.dataset.ehxFavExportBtn="1",o.textContent=h("fav.exportBtn"),o.addEventListener("click",a=>{a.preventDefault(),$i()}),r&&r.parentNode){const a=document.createElement("div");a.className="ehx-fav-nosel-actions",a.dataset.ehxFavExport="1",r.parentNode.insertBefore(a,r),a.appendChild(r),a.appendChild(o),e.onCleanup(()=>{a.parentNode&&a.parentNode.insertBefore(r,a),a.remove()});return}o.dataset.ehxFavExport="1",t.appendChild(o),e.onCleanup(()=>{o.remove()});return}const n=document.querySelector(".ido > .nosel");if(n){sr({mode:"adopted"});const r=ie({label:h("fav.exportBtn"),size:"sm",variant:"outline",onClick:()=>$i()}),o=go([r],{theme:"dark"});o.dataset.ehxFavExport="1",o.style.display="inline-flex",o.style.margin="4px",n.appendChild(o),e.onCleanup(()=>{o.remove()})}}const fS={id:"favorites.export",name:()=>h("mod.favorites.export.name"),description:()=>h("mod.favorites.export.desc"),sites:["exhentai","ehentai"],pages:["favorites"],defaultEnabled:!0,mount(e){mS(e),e.onCleanup(()=>{zf()})},unmount(){zf()},menuCommands(){return[{id:"favorites.export.open",label:()=>h("fav.exportBtn"),action:$i}]}},Ni="data-ehx-reader-btn";function gS(e){return e.button!==0||e.ctrlKey||e.metaKey||e.shiftKey||e.altKey||e.defaultPrevented}function xS(){const e=Array.from(document.querySelectorAll("script"));for(const t of e){const n=t.textContent||"";if(!n.includes("showkey"))continue;const r=Vo(n);if(r.showkey)return r.showkey}return null}function bS(e){document.querySelectorAll(`[${Ni}="1"]`).forEach(s=>s.remove());const t=_t(location.href);if(!t)return;let n=null;const r=()=>{if(n)return n;const s=kh(document,location.href),l=Ph(document),c=Al(document,location.href);return n=Ml({gid:t.gid,token:t.token,pages:s,totalPages:l,nextThumbPageUrl:c,cacheImages:un().cacheImages}),n},o=(s,l)=>{const c=r();if(c.pages.length===0)return;const u=un();Ul({resolver:c,startIndex:s,galleryKey:t.key,settings:u,origin:l?(d,p)=>{const m=p.data;return m&&document.querySelector(`#gdt a[href*="/s/${m.imgkey}/"] img`)||l}:void 0})},a=document.getElementById("gd2")||document.getElementById("gdo");if(a){const s=mi(t.key),l=s?.lastPage&&s.lastPage>1?s.lastPage:0,c=document.createElement("button");c.type="button",c.setAttribute(Ni,"1"),c.textContent=l?`${h("reader.resumeBtn")} ${l}`:h("reader.openBtn"),c.style.cssText="margin: 6px 6px 0 0; padding: 4px 12px; font-size: 12px; font-weight: 600; cursor: pointer; border-radius: 6px; border: 1px solid var(--ehx-border, #52525b); background: var(--ehx-primary, #f4f4f5); color: var(--ehx-primary-foreground, #09090b);",c.addEventListener("click",u=>{u.preventDefault();const d=r();if(l>0){const p=d.pages.findIndex(m=>m.page===l);o(p>=0?p:0)}else o(0)}),a.appendChild(c),e.onCleanup(()=>c.remove())}const i=document.getElementById("gdt");if(i){const s=l=>{if(gS(l)||!un().interceptThumbs)return;const d=l.target?.closest('a[href*="/s/"]');if(!d||!i.contains(d))return;const p=Jr(d.href);if(!p)return;const _=r().pages.findIndex(x=>x.page===p.page);_<0||(l.preventDefault(),o(_,d.querySelector("img")||d))};i.addEventListener("click",s),e.onCleanup(()=>i.removeEventListener("click",s))}}function _S(e){if(document.querySelectorAll(`[${Ni}="1"]`).forEach(o=>o.remove()),document.querySelector(".ehx-sp-header"))return;const t=Jr(location.href);if(!t)return;const n=document.getElementById("i2")||document.getElementById("i1");if(!n)return;const r=document.createElement("button");r.type="button",r.setAttribute(Ni,"1"),r.textContent=h("reader.lightboxBtn"),r.style.cssText="margin: 4px 0 6px; padding: 3px 10px; font-size: 12px; font-weight: 600; cursor: pointer; border-radius: 6px; border: 1px solid var(--ehx-border, #52525b); background: var(--ehx-secondary, #27272a); color: var(--ehx-foreground, #fafafa);",r.addEventListener("click",o=>{o.preventDefault();const a=document.getElementById("img"),i=Vo(document.documentElement.innerHTML||""),s={page:t.page,imgkey:t.imgkey,gid:t.gid,pageUrl:location.href,resolvedSrc:a?.currentSrc||a?.src||i.src||void 0,nl:i.nl||void 0,fullImgUrl:i.fullImgUrl||void 0},l=Ml({gid:t.gid,pages:[s],totalPages:1,nextThumbPageUrl:null,initialShowkey:xS()||i.showkey,cacheImages:un().cacheImages});Ul({resolver:l,startIndex:0,galleryKey:null,origin:a||void 0,settings:un()})}),n.appendChild(r),e.onCleanup(()=>r.remove())}const vS={id:ii,name:()=>h("mod.gallery.reader.name"),description:()=>h("mod.gallery.reader.desc"),sites:["exhentai","ehentai"],pages:["galleryDetail","reader"],defaultEnabled:!0,mount(e){e.page==="galleryDetail"?bS(e):e.page==="reader"&&_S(e),e.onCleanup(()=>{Fl()})},unmount(){Fl()}},If="app.shell",yS={id:If,name:()=>h("mod.app.shell.name"),description:()=>h("mod.app.shell.desc"),sites:["exhentai","ehentai"],pages:"any",defaultEnabled:!0,persistent:!0,after:["auth"],mount(e){const t=$_();e.onCleanup(()=>{t()})}},wS=300,kS=150,Rf=320,PS=180,zi=4,da=8,SS="ehx-tagsuggest",CS=`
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
  -webkit-text-fill-color: var(--ehx-muted-foreground, #71717a) !important;
  opacity:1;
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
  font-size: 13px;
  font-weight: 700;
  line-height: 1;
  cursor: pointer;
}

.__P__-ts-chip-op:is(:hover,:focus-visible) {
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
}

.__P__-ts-chip-rm:is(:hover,:focus-visible) {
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
`,ES="ehx-tagsuggest-colors";function Ii(){const{cosplayer:e,reclass:t,temp:n,other:r}=Jn,o={cosplayer:e,reclass:t,temp:n,other:r,...Vt().colors},a=[];for(const[i,s]of Object.entries(o))!s||!/^#[0-9a-f]{6}$/i.test(s)||a.push(`.ehx-ts-badge--${i}, .ehx-ts-chip--${i} {
        border-color: color-mix(in srgb, ${s} 45%, transparent) !important;
        background: color-mix(in srgb, ${s} 16%, transparent) !important;
        color: color-mix(in srgb, ${s} 70%, var(--ehx-foreground)) !important;
      }`);St(ES,a.join(`
`))}function AS(e){return ht("svg",{width:14,height:14,viewBox:"0 0 24 24",fill:e?"currentColor":"none",stroke:"currentColor","stroke-width":2,"stroke-linecap":"round","stroke-linejoin":"round","aria-hidden":"true"},[ht("polygon",{points:"12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"})])}function Nc(e,t){e.classList.toggle("ehx-ts-star--saved",t);const n=h(t?"ts.unpin":"ts.pin");e.title=n,e.setAttribute("aria-label",n),e.setAttribute("aria-pressed",String(t)),e.textContent="",e.appendChild(AS(t))}function LS(e,t){const n=t.trim().toLowerCase();if(!n)return[document.createTextNode(e)];const r=e.toLowerCase().indexOf(n);if(r===-1)return[document.createTextNode(e)];const o=[];return r>0&&o.push(document.createTextNode(e.slice(0,r))),o.push(w("mark",{className:"ehx-ts-match"},[e.slice(r,r+n.length)])),r+n.length<e.length&&o.push(document.createTextNode(e.slice(r+n.length))),o}function Ri(e,t,n){n===null?e.removeAttribute(t):e.setAttribute(t,n)}let Fn=null,Di=null;function TS(){Di?.()}function MS(e,t){sr({mode:"adopted"}),St(SS,CS);const n=Ft(),r=w("div",{className:"ehx-ts-menu",hidden:!0});r.setAttribute("role","listbox"),n.appendChild(r);const o=go([],{theme:"dark",className:"ehx-ts-box"}),a=document.createElement("input");a.type="text",a.className="ehx-ts-inline-input",a.autocomplete="off",a.spellcheck=!1,a.setAttribute("role","combobox"),a.setAttribute("aria-autocomplete","list"),a.setAttribute("aria-expanded","false"),o.appendChild(a);const i=e.style.display,s=e.getAttribute("autocomplete"),l=e.getAttribute("role"),c=e.getAttribute("aria-autocomplete"),u=e.getAttribute("aria-expanded"),d=e.getAttribute("placeholder")||"Search Keywords";e.insertAdjacentElement("afterend",o);let p=Wr(e.value),m=null,_=Vt().showChips,x=_?a:e;const f=()=>{const K=Vt().showChips;_=K,K?(e.style.display="none",o.hidden=!1,x=a):(e.style.display=i,o.hidden=!0,x=e,v())};function v(){const K=[...p.map(Ka)],le=a.value.trim();le&&K.push(le),e.value=K.filter(Boolean).join(" ")}function y(){a.placeholder=p.length===0?d:""}let b=!1,g=!1,k="bookmarks",S=[],A=-1,L=null,E="",C=null,T=null,R=null,q=0;function te(){C!==null&&(window.clearTimeout(C),C=null)}function V(){T!==null&&(window.clearTimeout(T),T=null)}function j(){R!==null&&(window.clearTimeout(R),R=null)}function Q(K){p=[...K],_?v():e.value=av(p),N()}function Y(K=a.value){const le=Wr(K);if(le.length===0)return!1;let me=!1;for(const ye of le)p.some(Me=>Me.namespace.toLowerCase()===ye.namespace.toLowerCase()&&Me.term.toLowerCase()===ye.term.toLowerCase())||(p.push(ye),me=!0);return a.value="",v(),N(),me}function B(K,le){if(m===le){const Ce=document.createElement("input");Ce.type="text",Ce.className="ehx-ts-chip-editor",Ce.value=Ka(K);let Ie=!1;const Xe=Ve=>{if(!Ie){if(Ie=!0,m=null,Ve){const yt=Wr(Ce.value),et=[...p.slice(0,le),...yt,...p.slice(le+1)];Q(et)}else N();a.focus()}};return Ce.addEventListener("keydown",Ve=>{Ve.key==="Enter"?(Ve.preventDefault(),Xe(!0)):Ve.key==="Escape"&&(Ve.preventDefault(),Xe(!1))}),Ce.addEventListener("blur",()=>Xe(!0)),requestAnimationFrame(()=>{Ce.focus(),Ce.select()}),Ce}const me=["ehx-ts-chip"];if(K.operator==="-")me.push("ehx-ts-chip--op-exclude");else if(K.operator==="~")me.push("ehx-ts-chip--op-or");else{const Ce=K.term.match(/^([^:]+):/)?.[1],Ie=K.namespace||!K.qualifier&&Ce&&Va(Ce);Ie&&me.push(`ehx-ts-chip--${Ie}`)}const ye=w("span",{className:me.join(" "),title:h("ts.chipHint")}),Se=document.createElement("button");Se.type="button",Se.className="ehx-ts-chip-op",Se.textContent=K.operator==="-"?"−":K.operator==="~"?"~":"+",Se.title="Toggle operator (+ / - / ~)",Se.addEventListener("click",Ce=>{Ce.preventDefault(),Ce.stopPropagation();const Ie=p.map((Xe,Ve)=>Ve===le?{...Xe,operator:rv(Xe.operator)}:Xe);Q(Ie)}),ye.appendChild(Se);const Me=[];K.qualifier&&Me.push(K.qualifier),K.namespace&&Me.push(K.namespace),Me.length>0&&K.term&&ye.appendChild(w("span",{className:"ehx-ts-chip-ns",textContent:`${Me.join(":")}:`})),ye.appendChild(w("span",{className:"ehx-ts-chip-term",textContent:K.term?`${K.term}${K.exact?"$":""}`:K.raw}));const De=document.createElement("button");De.type="button",De.className="ehx-ts-chip-rm",De.textContent="×",De.title="Remove";const Qe=()=>{const Ce=p.filter((Ie,Xe)=>Xe!==le);Q(Ce),a.focus()};return De.addEventListener("click",Ce=>{Ce.preventDefault(),Ce.stopPropagation(),Qe()}),ye.appendChild(De),ye.addEventListener("click",Ce=>{Ce.preventDefault(),Ce.stopPropagation(),$(),m=le,N()}),ye.addEventListener("auxclick",Ce=>{Ce.button===1&&(Ce.preventDefault(),Qe())}),ye.addEventListener("mousedown",Ce=>{Ce.button===1&&Ce.preventDefault()}),ye}function N(){if(!_){f();return}for(const K of Array.from(o.children))K!==a&&K.remove();p.forEach((K,le)=>{o.insertBefore(B(K,le),a)}),y()}f();const ae=()=>{Ii();const K=_;f(),!K&&_&&(p=Wr(e.value),a.value=""),N()};Di=ae,Ii(),window.addEventListener(Xo,Ii);function P(){const le=(_?o:e).getBoundingClientRect(),me=window.innerWidth,ye=window.innerHeight,Se=Math.min(Math.max(le.width,280),Math.min(520,me-da*2)),Me=Math.max(da,Math.min(le.left,me-Se-da)),De=Math.max(0,ye-le.bottom-zi-da),Qe=Math.max(0,le.top-zi-da),Ce=De<PS&&Qe>De;if(r.style.left=`${Math.round(Me)}px`,r.style.width=`${Math.round(Se)}px`,Ce){const Ie=Math.max(80,Math.min(Rf,Qe));r.style.maxHeight=`${Math.round(Ie)}px`,r.style.top="",r.style.bottom=`${Math.round(ye-le.top+zi)}px`}else{const Ie=Math.max(80,Math.min(Rf,De));r.style.maxHeight=`${Math.round(Ie)}px`,r.style.bottom="",r.style.top=`${Math.round(le.bottom+zi)}px`}}function O(){const K=b;b=!0,r.hidden=!1,x.setAttribute("aria-expanded","true"),K||Us("tag-suggest"),P()}function $(){V(),b=!1,A=-1,r.hidden=!0,x.setAttribute("aria-expanded","false")}const W=Fs("tag-suggest",$);function H(K){const le=x.selectionStart??x.value.length,me=L??Qs(x.value,le),ye=K.mtn?K.mns??K.ns:K.ns,Se=K.mtn??K.tn,Me=me.operator||K.operator||"",De=me.qualifier||K.qualifier||"",Qe=iv(ye,Se,Me,De);if(_){const[et]=Wr(Qe),G=ye.trim().toLowerCase(),ue=Se.trim().toLowerCase();!p.some(ge=>ge.namespace.toLowerCase()===G&&ge.term.toLowerCase()===ue)&&et&&(p=[...p,et]),g=!0;try{a.value="",v()}finally{g=!1}N(),$(),a.focus();return}const Ce=Wr(e.value),Ie=ye.trim().toLowerCase(),Xe=Se.trim().toLowerCase(),Ve=me.raw.trim().toLowerCase(),yt=Ce.some(et=>Ve&&et.raw.trim().toLowerCase()===Ve?!1:et.namespace.toLowerCase()===Ie&&et.term.toLowerCase()===Xe);g=!0;try{if(yt)e.value=(e.value.slice(0,me.start)+e.value.slice(me.end)).replace(/\s{2,}/g," ").trimStart();else{const et=e.value.slice(0,me.start),G=e.value.slice(me.end),ue=et.length>0&&!/\s$/.test(et)?`${et} `:et,be=G.length>0&&/^\s/.test(G)?G:` ${G}`;e.value=`${ue}${Qe}${be}`;const ge=Math.min(ue.length+Qe.length+1,e.value.length);e.setSelectionRange(ge,ge)}e.focus(),e.dispatchEvent(new Event("input",{bubbles:!0}))}finally{g=!1}$()}function re(K,le=!1){V();const me=++q;E=K,!le&&tk(K)||(T=window.setTimeout(()=>{T=null,me===q&&document.activeElement===x&&(k="loading",S=[],A=-1,z())},kS)),rk(K,{site:t.site,bypassCache:le}).then(Se=>{V(),me===q&&document.activeElement===x&&(Se.length===0?(k="empty",S=[],A=-1):(k="suggestions",S=Se.map(Me=>({ns:Me.ns,tn:Me.tn,mns:Me.mns,mtn:Me.mtn})),A=0),z())}).catch(()=>{V(),me===q&&document.activeElement===x&&(k="error",S=[],A=-1,z())})}function z(){const K=r.scrollTop;if(r.textContent="",k==="loading"){r.appendChild(w("div",{className:"ehx-ts-empty"},[h("ts.loading")])),O();return}if(k==="empty"){r.appendChild(w("div",{className:"ehx-ts-empty"},[h("ts.empty")])),O();return}if(k==="error"){const Se=w("button",{type:"button",className:"ehx-ts-retry",onClick:Me=>{Me.preventDefault(),Me.stopPropagation(),x.focus(),E.trim().length>=2&&re(E,!0)}},[h("common.retry")]);r.appendChild(w("div",{className:"ehx-ts-error"},[w("span",{},[h("ts.error")]),Se])),O();return}if(S.length===0){$();return}const le=h(k==="bookmarks"?"ts.bookmarks":"ts.tags");r.appendChild(w("div",{className:"ehx-ts-header"},[w("span",{},[le]),w("span",{},[String(S.length)])]));const me=w("div",{className:"ehx-ts-list"}),ye=k==="suggestions"?L?.term??"":"";S.forEach((Se,Me)=>{const De=ok(Se.ns,Se.tn),Qe=Se.ns?`ehx-ts-badge ehx-ts-badge--${Se.ns}`:"ehx-ts-badge",Ce=w("button",{type:"button",className:"ehx-ts-star",onClick:Ve=>{Ve.preventDefault(),Ve.stopPropagation();const yt=Zl(Se.ns,Se.tn,{operator:L?.operator,qualifier:L?.qualifier});k==="bookmarks"?Z():Nc(Ce,yt),x.focus()}});Nc(Ce,De);const Ie=Se.mtn?`→ ${Se.mns?`${Se.mns}:`:""}${Se.mtn}`:null,Xe=w("div",{className:Me===A?"ehx-ts-row ehx-ts-row--active":"ehx-ts-row",onMouseenter:()=>{A!==Me&&(A=Me,D())},onClick:Ve=>{Ve.preventDefault(),H(Se)}},[Se.ns?w("span",{className:Qe},[Se.ns]):null,w("div",{className:"ehx-ts-main"},[w("span",{className:"ehx-ts-name"},LS(Se.tn,ye)),Ie?w("span",{className:"ehx-ts-alias"},[Ie]):null]),Ce]);Xe.setAttribute("role","option"),Xe.setAttribute("aria-selected",String(Me===A)),me.appendChild(Xe)}),r.appendChild(me),O(),r.scrollTop=K}function D(){r.querySelectorAll(".ehx-ts-row").forEach((le,me)=>{const ye=me===A;le.classList.toggle("ehx-ts-row--active",ye),le.setAttribute("aria-selected",String(ye)),ye&&le instanceof HTMLElement&&le.scrollIntoView({block:"nearest"})})}function Z(){V();const K=tr();if(K.length===0){S=[],$();return}k="bookmarks",S=K.map(le=>({ns:le.ns,tn:le.tn,operator:le.operator,qualifier:le.qualifier})),A=-1,z()}function ne(){te(),V();const K=x.selectionStart??x.value.length,le=Qs(x.value,K);if(L=le,!le.shouldAutocomplete){q+=1,S=[],$();return}if(le.query.trim().length===0){q+=1,Z();return}if(le.query.trim().length<2){q+=1,S=[],$();return}const me=le.query;C=window.setTimeout(()=>{C=null,re(me)},wS)}function oe(){const K=x.selectionStart??x.value.length;if(L=Qs(x.value,K),!L.shouldAutocomplete){$();return}L.query.trim().length===0?Z():L.query.trim().length>=2&&ne()}function ce(){_&&v(),!g&&ne()}function Ne(){_||N()}function ke(){_&&(j(),R=window.setTimeout(()=>{R=null;const K=a.value;(K.includes(":")||/\s/.test(K.trim()))&&Y(K)},0))}function qe(){$()}function ze(K){K.preventDefault()}function Ze(K){K.target===o&&a.focus()}function rt(){_&&v()}function vt(K){if(_&&K.key==="Backspace"&&a.value.length===0&&(a.selectionStart??0)===0&&p.length>0){K.preventDefault();const le=p[p.length-1];p=p.slice(0,-1),le&&(a.value=Ka(le)),v(),N(),a.focus();return}if(_&&K.key==="Enter"&&(!b||A<0)){if(a.value.trim().length>0){K.preventDefault(),Y(),$();return}v();return}if(b){if(K.key==="Escape"){K.preventDefault(),$();return}if(S.length!==0){if(K.altKey&&!K.ctrlKey&&!K.metaKey&&(K.key.toLowerCase()==="b"||K.code==="KeyB")&&A>=0){const le=S[A];if(le){K.preventDefault();const me=Zl(le.ns,le.tn,{operator:L?.operator,qualifier:L?.qualifier}),ye=le.ns?`${le.ns}:${le.tn}`:le.tn;if(k==="bookmarks")Z();else{const Me=r.querySelectorAll(".ehx-ts-row")[A]?.querySelector(".ehx-ts-star");Me&&Nc(Me,me)}we({title:h(me?"ts.pin":"ts.unpin"),description:ye,variant:me?"success":"default",duration:2200})}return}if(K.key==="ArrowDown"){K.preventDefault(),A=(A+1)%S.length,D();return}if(K.key==="ArrowUp"){K.preventDefault(),A=A<=0?S.length-1:A-1,D();return}if(K.key==="Tab"&&!K.shiftKey){const le=S[A>=0?A:0];le&&(K.preventDefault(),H(le));return}if(K.key==="Enter"&&A>=0){const le=S[A];le&&(K.preventDefault(),H(le))}}}}function ot(K){if(!b)return;const le=K.composedPath();le.includes(o)||le.includes(e)||le.includes(r)||$()}function de(){b&&P()}const he=ko(()=>{b&&z(),N()});return r.addEventListener("mousedown",ze),o.addEventListener("click",Ze),a.addEventListener("focus",oe),a.addEventListener("input",ce),a.addEventListener("paste",ke),a.addEventListener("blur",qe),a.addEventListener("keydown",vt),e.addEventListener("focus",oe),e.addEventListener("input",ce),e.addEventListener("change",Ne),e.addEventListener("blur",qe),e.addEventListener("keydown",vt),e.form?.addEventListener("submit",rt),document.addEventListener("mousedown",ot,!0),window.addEventListener("resize",de,{passive:!0}),window.addEventListener("scroll",de,{passive:!0,capture:!0}),N(),()=>{te(),V(),j(),q+=1,he(),W(),window.removeEventListener(Xo,Ii),Di===ae&&(Di=null),r.removeEventListener("mousedown",ze),o.removeEventListener("click",Ze),a.removeEventListener("focus",oe),a.removeEventListener("input",ce),a.removeEventListener("paste",ke),a.removeEventListener("blur",qe),a.removeEventListener("keydown",vt),e.removeEventListener("focus",oe),e.removeEventListener("input",ce),e.removeEventListener("change",Ne),e.removeEventListener("blur",qe),e.removeEventListener("keydown",vt),e.form?.removeEventListener("submit",rt),document.removeEventListener("mousedown",ot,!0),window.removeEventListener("resize",de),window.removeEventListener("scroll",de,!0),e.style.display=i,Ri(e,"autocomplete",s),Ri(e,"role",l),Ri(e,"aria-autocomplete",c),Ri(e,"aria-expanded",u),r.remove(),o.remove()}}const $S={id:kn,name:()=>h("mod.search.tagSuggest.name"),description:()=>h("mod.search.tagSuggest.desc"),sites:["exhentai","ehentai"],pages:["galleryList","favorites"],defaultEnabled:!0,mount(e){Fn&&(Fn(),Fn=null);const t=document.querySelector('input[name="f_search"]');if(!t)return;const n=MS(t,e);Fn=n,e.onCleanup(()=>{Fn===n&&(Fn=null),n()})},unmount(){Fn&&(Fn(),Fn=null)}},Df="settings",Zt={softHide:!0,hideVisited:!1,showHidden:!1,filtersEnabled:!0,minPages:0,minRating:0,titleRegex:"",uploaderRegex:"",tagRegex:"",tagPreviewOnHover:!0,showRelativeTime:!0,showBar:!0};function Of(e){const t=e&&typeof e=="object"?e:{},n=typeof t.minPages=="number"&&Number.isFinite(t.minPages)?Math.max(0,Math.floor(t.minPages)):Zt.minPages,r=typeof t.minRating=="number"&&Number.isFinite(t.minRating)?Math.max(0,Math.min(5,t.minRating)):Zt.minRating;return{softHide:typeof t.softHide=="boolean"?t.softHide:Zt.softHide,hideVisited:typeof t.hideVisited=="boolean"?t.hideVisited:Zt.hideVisited,showHidden:typeof t.showHidden=="boolean"?t.showHidden:Zt.showHidden,filtersEnabled:typeof t.filtersEnabled=="boolean"?t.filtersEnabled:Zt.filtersEnabled,minPages:n,minRating:r,titleRegex:typeof t.titleRegex=="string"?t.titleRegex:Zt.titleRegex,uploaderRegex:typeof t.uploaderRegex=="string"?t.uploaderRegex:Zt.uploaderRegex,tagRegex:typeof t.tagRegex=="string"?t.tagRegex:Zt.tagRegex,tagPreviewOnHover:typeof t.tagPreviewOnHover=="boolean"?t.tagPreviewOnHover:Zt.tagPreviewOnHover,showRelativeTime:typeof t.showRelativeTime=="boolean"?t.showRelativeTime:Zt.showRelativeTime,showBar:typeof t.showBar=="boolean"?t.showBar:Zt.showBar}}function Nt(){const e=Ht(eo,Df,{});return Of(e)}function Oi(e){const t=Of({...Nt(),...e});return Bt(eo,Df,t),t}function NS(e){if(typeof e!="string"||!e)return[];const t=[];for(const n of e.split(/\r?\n/)){const r=n.trim();if(!(!r||r.startsWith("#")))try{t.push(new RegExp(r,"i"))}catch{}}return t}const Bi=new Map,zS=32;function zc(e){if(!e)return[];const t=Bi.get(e);if(t)return t;const n=NS(e);return Bi.size>=zS&&Bi.clear(),Bi.set(e,n),n}function IS(e,t){if(e.isHidden&&!t.showHidden)return"hidden";if(e.isVisited&&t.hideVisited)return"visited";if(!t.filtersEnabled)return null;if(t.minPages>0&&e.pages>0&&e.pages<t.minPages)return"pages";if(t.minRating>0&&e.rating!==null&&e.rating<t.minRating)return"rating";if(zc(t.titleRegex).some(a=>a.test(e.title)))return"title";if(zc(t.uploaderRegex).some(a=>a.test(e.uploader)))return"uploader";const o=zc(t.tagRegex);return o.length>0&&e.tags.some(a=>o.some(i=>i.test(a)))?"tag":null}const RS="ehx-tracker-history",Ic=25,DS=3e3,OS=`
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
`,qi={visited:()=>h("tracker.visited"),hidden:()=>h("tracker.hidden"),downloaded:()=>h("tracker.downloaded")};function Rc(){window.dispatchEvent(new CustomEvent("ehx:tracker-changed"))}function Bf(e,t){const n=[],r=ql(e.ts,tt());return r&&n.push(r),e.lastPage!==void 0&&n.push(e.totalPages!==void 0?`${e.lastPage}/${e.totalPages}`:`p.${e.lastPage}`),t&&(t.category&&n.push(t.category),t.filecount&&n.push(`${t.filecount}p`),t.rating&&n.push(`${t.rating}`),t.uploader&&n.push(t.uploader)),n.join(" | ")}let mo=null;function qf(e="visited"){sr({mode:"adopted"}),St(RS,OS),mo?.isOpen()&&mo.close();const t={visited:0,hidden:0,downloaded:0},n={visited:0,hidden:0,downloaded:0},r={},o={};let a=null;const i=()=>{for(const u of["visited","hidden","downloaded"]){const d=r[u];d!==void 0&&(window.clearTimeout(d),delete r[u])}},s=()=>{if(!a)return;const u=a.querySelectorAll('[role="tab"]');["visited","hidden","downloaded"].forEach((p,m)=>{const _=u[m];_&&(_.textContent=`${qi[p]()} (${Dn(p)})`)})},l=u=>{const d=w("div",{className:"ehx-trh-panel"}),p=w("span",{className:"ehx-trh-count"}),m=w("div",{className:"ehx-trh-list"}),_=w("div",{className:"ehx-trh-pager"}),x=Kn({rows:4,placeholder:"gid.token:ts; | /g/12345/abcdef/ | JSON"}),f=w("div",{className:"ehx-trh-import-box",hidden:!0},[x,w("div",{className:"ehx-trh-import-actions"},[ie({label:h("common.close"),variant:"ghost",size:"sm",onClick:()=>{f.hidden=!0}}),ie({label:h("tracker.import"),size:"sm",onClick:()=>{const k=x.value.trim();if(!k)return;let S=0;if(k.startsWith("{")){const A=Hl(k);S=A.visited+A.hidden+A.downloaded}else S=qh(u,k);we({title:`${h("tracker.imported")}: ${S}`,variant:S>0?"success":"warning"}),x.value="",f.hidden=!0,s(),g(),Rc()}})])]);let v=!1;const y=ie({label:h("tracker.clear"),variant:"outline",size:"sm",onClick:()=>{if(!v){v=!0,y.textContent=`${h("tracker.clear")}?`,y.classList.add("ehx-ui-btn--destructive"),y.classList.remove("ehx-ui-btn--outline");const S=r[u];S!==void 0&&window.clearTimeout(S),r[u]=window.setTimeout(()=>{v=!1,delete r[u],y.textContent=h("tracker.clear"),y.classList.remove("ehx-ui-btn--destructive"),y.classList.add("ehx-ui-btn--outline")},DS);return}const k=r[u];k!==void 0&&(window.clearTimeout(k),delete r[u]),v=!1,y.textContent=h("tracker.clear"),y.classList.remove("ehx-ui-btn--destructive"),y.classList.add("ehx-ui-btn--outline"),Oh(u),t[u]=0,we({title:h("tracker.cleared"),variant:"success"}),s(),g(),Rc()}}),b=w("div",{className:"ehx-trh-toolbar"},[ie({label:h("tracker.export"),variant:"outline",size:"sm",onClick:()=>{const k=Bh(u);Qt(k)?we({title:h("common.copied"),variant:"success"}):(x.value=k,f.hidden=!1,x.focus(),x.select())}}),ie({label:h("tracker.import"),variant:"outline",size:"sm",onClick:()=>{f.hidden=!f.hidden,f.hidden||x.focus()}}),y,p]),g=()=>{const k=++n[u],S=Bl(u),A=S.length,L=Math.max(1,Math.ceil(A/Ic));t[u]>=L&&(t[u]=L-1);const E=t[u];if(p.textContent=String(A),m.replaceChildren(),_.replaceChildren(),A===0){m.appendChild(Vx({title:h("tracker.emptyTitle"),description:h("tracker.noRecords")}));return}const C=S.slice(E*Ic,(E+1)*Ic),T=new Map,R=[];for(const{key:q,record:te}of C){const V=Il(q);if(!V)continue;const j=sp(V.gid,V.token),Q=w("img",{className:"ehx-trh-thumb",alt:"",loading:"lazy"});j?.thumb&&(Q.src=j.thumb);const Y=w("a",{className:"ehx-trh-title",href:`${location.origin}/g/${V.gid}/${V.token}/`,target:"_blank",rel:"noopener noreferrer",textContent:j?.title||q});j?.title_jpn&&(Y.title=j.title_jpn);const B=w("div",{className:"ehx-trh-meta",textContent:Bf(te,j)}),N=ie({label:h("tracker.delete"),variant:"ghost",size:"sm",onClick:()=>{Dh(u,q),s(),g(),Rc()}}),ae=w("div",{className:"ehx-trh-row"},[Q,w("div",{className:"ehx-trh-info"},[Y,B]),N]);m.appendChild(ae),T.set(q,{thumb:Q,title:Y,meta:B,record:te}),j||R.push({gid:V.gid,token:V.token})}L>1&&_.append(ie({label:h("ap.prev"),variant:"outline",size:"sm",disabled:E===0,onClick:()=>{t[u]=Math.max(0,E-1),g()}}),w("span",{textContent:`${E+1} / ${L}`}),ie({label:h("ap.next"),variant:"outline",size:"sm",disabled:E>=L-1,onClick:()=>{t[u]=Math.min(L-1,E+1),g()}})),R.length>0&&Za(R).then(q=>{if(k===n[u]&&mo?.isOpen())for(const[te,V]of q){const j=T.get(te);j&&(V.thumb&&(j.thumb.src=V.thumb),V.title&&(j.title.textContent=V.title),V.title_jpn&&(j.title.title=V.title_jpn),j.meta.textContent=Bf(j.record,V))}}).catch(()=>{})};return o[u]=g,d.append(b,f,m,_),g(),d};a=Ax({value:e,ariaLabel:h("tracker.history"),items:[{value:"visited",label:`${qi.visited()} (${Dn("visited")})`,content:()=>l("visited")},{value:"hidden",label:`${qi.hidden()} (${Dn("hidden")})`,content:()=>l("hidden")},{value:"downloaded",label:`${qi.downloaded()} (${Dn("downloaded")})`,content:()=>l("downloaded")}],onChange:u=>{o[u]?.()}});const c=Tr({title:h("tracker.history"),size:"lg",content:[a],onClose:()=>{i(),mo===c&&(mo=null)}});mo=c,c.open()}const BS="ehx-tracker-kit",Hf="ehx-tracker-page-styles",qS=180,HS=450,FS=5,Ff=1800,Hi=12,US=`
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
@media (max-width:760px) {
  .__P__-tr-bar { padding:8px; }
  .__P__-tr-stats { width:100%; justify-content:space-between; gap:4px; }
  .__P__-tr-actions {
    display:grid; grid-template-columns:repeat(3,minmax(0,1fr)); width:100%; gap:5px;
  }
  .__P__-tr-actions button { min-width:0; padding-inline:3px; white-space:normal; line-height:1.2; }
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
`,jS=`
.ehx-tr-soft {
  opacity: 0.22 !important;
  transition: opacity 150ms ease;
}

.ehx-tr-soft:hover, .ehx-tr-soft:focus-within {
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
}

.ehx-tr-sel-cb {
  width: 14px;
  height: 14px;
  margin: 0 2px 0 0;
  cursor: pointer;
  accent-color: var(--ehx-primary, #3b82f6);
}

.ehx-tr-sel-cb[hidden], .ehx-tr-meta:not(:has(> :not([hidden]))) {
  display: none !important;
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

button.ehx-tr-hide-btn {
  display:inline-grid;
  place-items:center;
  vertical-align:middle;
  box-sizing:border-box;
  width:28px;
  height:28px;
  padding:0;
  border-radius:6px;
  border: 1px solid var(--ehx-border, #27272a);
  background: var(--ehx-secondary, #27272a);
  color: var(--ehx-foreground, #fafafa);
  font-family: inherit;
  font-size: 10px;
  line-height: 1;
  cursor: pointer;
}
.ehx-tr-hide-btn svg { pointer-events:none; display:block; }
.ehx-tr-hide-btn[aria-pressed="false"] .ehx-eye-off,
.ehx-tr-hide-btn[aria-pressed="true"] .ehx-eye { display:none; }
:is(.gl2e,.gl1t):has(> .ehx-tr-hide-btn) { position:relative; }
:is(.gl2e,.gl1t) > .ehx-tr-hide-btn {
  position:absolute; top:8px; right:8px; z-index:2;
}
@media (min-width:761px) {
  .gl2e:has(> .ehx-tr-hide-btn) .gl4e { padding-right:44px !important; }
}
@media (max-width:760px) {
  /* The end of an extended row may be outside the horizontal scrollport. */
  .gl1e + .gl2e > button.ehx-tr-hide-btn { right:calc(100% + 12px); }
}

.ehx-tr-hide-btn:hover {
  background: var(--ehx-accent, #3f3f46);
  border-color: var(--ehx-ring, #a1a1aa);
  color: var(--ehx-foreground, #ffffff);
}
`,WS=/(\d+)\s*pages?/i;function Dc(e){const t=_t(e);if(t)return t.key;try{const n=new URL(e,location.origin),r=n.searchParams.get("gid"),o=n.searchParams.get("t")??n.searchParams.get("token");if(r&&o){const a=Number.parseInt(r,10);if(Number.isFinite(a)&&a>0&&/^[a-f0-9]+$/i.test(o))return`${a}.${o.toLowerCase()}`}}catch{}return null}function Fi(e=document){const t=[],n=e.querySelectorAll(".itg");for(const r of n)if(r.matches("div.itg.gld"))for(const o of r.querySelectorAll(":scope > div.gl1t"))t.push(o);else if(r.matches("table.itg.gltm")||r.matches("table.itg.gltc")||r.matches("table.itg.glte"))for(const o of r.querySelectorAll("tr"))o.querySelector("th")||t.push(o);return t}function ua(e){return e.querySelector('.glname a[href*="/g/"]')??e.querySelector('.gl3m a[href*="/g/"]')??e.querySelector('.gl3e a[href*="/g/"]')??e.querySelector('a[href*="/g/"]')}function KS(e,t){return e.querySelector(".gl3e")??e.querySelector(".gl5t")??e.querySelector(".gl4t")??e.querySelector(".gl3m")??e.querySelector(".glname")??e.querySelector(".gl2e")??t.parentElement??e}function VS(e,t){const r=(e.querySelector(".glink")?.textContent??ua(e)?.textContent??"").trim(),a=(e.querySelector('.gl4m a, .gl5c a, .gl4c a, .gl3e a[href*="/uploader/"], a[href*="/uploader/"]')?.textContent??"").trim(),i=[],s=e.querySelectorAll(".gt, .gtl, .gtw");for(const p of s){const m=p.getAttribute("title");m&&m.includes(":")?i.push(m.trim()):p.textContent&&i.push(p.textContent.trim())}let l=0;const c=e.querySelectorAll(".gl3t, .gl5t, .gl4c, .gl5e, .gl3e, .gl4m, td");for(const p of c){const m=WS.exec(p.textContent??"");if(m&&m[1]){const _=Number.parseInt(m[1],10);if(Number.isFinite(_)&&_>0){l=_;break}}}const u=e.querySelector(".ir"),d=u?ip(u.style.backgroundPosition||""):null;return{key:t,title:r,uploader:a,tags:i,pages:l,rating:d,isVisited:Dl(t),isHidden:Yo(t)}}function GS(e){const t=new Map;for(const n of e){const r=n.indexOf(":"),o=r>=0?n.slice(0,r):"misc",a=r>=0?n.slice(r+1):n;let i=t.get(o);i||(i=[],t.set(o,i)),i.push(a)}return Array.from(t.entries())}let Un=null,Oc=null;function Uf(){Oc?.()}function YS(){sr({mode:"adopted"}),St(BS,US);let e=document.getElementById(Hf);e||(e=w("style",{id:Hf,textContent:jS}),(document.head??document.documentElement).appendChild(e));const t=document.querySelector(".itg"),n=w("strong",{textContent:String(Dn("visited"))}),r=w("strong",{textContent:String(Dn("hidden"))}),o=w("strong",{textContent:"0"});let a=0,i=!1,s=null,l=null,c=null,u=null,d=0,p=0,m=0;const _=new Set,x=ie({label:"",size:"sm",variant:"outline",onClick:()=>{const z=Nt();Oi({hideVisited:!z.hideVisited}),V()}}),f=ie({label:"",size:"sm",variant:"outline",onClick:()=>{const z=Nt();Oi({showHidden:!z.showHidden}),V()}}),v=ie({label:"",size:"sm",variant:"outline",onClick:()=>{const z=Nt();Oi({filtersEnabled:!z.filtersEnabled}),V()}}),y=ie({label:h("tracker.history"),size:"sm",variant:"outline",onClick:()=>qf("visited")});let b=!1;const g=new Set;let k=null;const S=ie({label:h("tracker.selectMode"),size:"sm",variant:"outline",onClick:()=>{b=!b,b||(g.clear(),k=null),V()}}),A=ie({label:h("tracker.openSelected"),size:"sm",variant:"default",onClick:()=>{if(bt()){we({title:h("antiban.toast"),variant:"destructive"});return}const z=[];for(const D of Fi()){const Z=D.dataset.ehxKey;if(!Z||!g.has(Z))continue;const ne=ua(D);ne&&z.push({key:Z,href:ne.href,card:D})}z.length!==0&&(we({title:`${h("tracker.batchOpened")}: ${z.length}`,variant:"success"}),z.forEach((D,Z)=>{const ne=Z===0?0:Math.floor(Math.random()*350),oe=window.setTimeout(()=>{_.delete(oe),!bt()&&(xr(D.key),window.open(D.href,"_blank","noopener,noreferrer"),q(D.card,Nt()),te(Nt()))},Z*Ff+ne);_.add(oe)}),g.clear(),k=null,b=!1,V())}});A.hidden=!0;const L=ie({label:h("tracker.hideSelected"),size:"sm",variant:"outline",onClick:()=>{for(const z of g)Yo(z)||Ol(z);g.clear(),k=null,b=!1,V()}});L.hidden=!0;const E=ie({label:h("tracker.batchOpen"),size:"sm",variant:"secondary",onClick:()=>j()});E.title="Open first 5 unvisited galleries on this page";const C=go([w("div",{className:"ehx-tr-stats"},[w("span",{className:"ehx-tr-stat"},[`${h("tracker.visited")}: `,n]),w("span",{className:"ehx-tr-stat"},[`${h("tracker.hidden")}: `,r]),w("span",{className:"ehx-tr-stat"},[`${h("tracker.hiddenCount")}: `,o])]),w("div",{className:"ehx-tr-actions"},[x,f,v,y,S,A,L,E])],{theme:"dark",className:"ehx-tr-bar"});t&&(document.querySelectorAll(".ehx-tr-bar").forEach(z=>z.remove()),t.insertAdjacentElement("beforebegin",C));const T=w("div",{className:"ehx-tr-preview",hidden:!0});Ft().appendChild(T);const R=z=>{C.hidden=!z.showBar,n.textContent=String(Dn("visited")),r.textContent=String(Dn("hidden")),o.textContent=String(a),x.textContent=z.hideVisited?h("tracker.showVisited"):h("tracker.hideVisited"),f.textContent=z.showHidden?h("tracker.hideHidden"):h("tracker.showHidden"),v.textContent=z.filtersEnabled?h("tracker.filtersOn"):h("tracker.filtersOff"),S.textContent=h(b?"common.close":"tracker.selectMode");const D=g.size;A.hidden=!b||D===0,L.hidden=!b||D===0,A.textContent=`${h("tracker.openSelected")} (${D})`,L.textContent=`${h("tracker.hideSelected")} (${D})`,E.hidden=b},q=(z,D)=>{const Z=ua(z);if(!Z)return!1;const ne=_t(Z.href);if(!ne)return!1;const oe=ne.key;z.dataset.ehxTracked="1",z.dataset.ehxKey=oe;let ce=z.querySelector(":scope .ehx-tr-meta");if(!ce){const K=w("span",{className:"ehx-tr-badge ehx-tr-badge--visited",hidden:!0}),le=w("span",{className:"ehx-tr-badge ehx-tr-badge--down",textContent:"DL",hidden:!0}),me=w("button",{type:"button",className:"ehx-tr-hide-btn",onClick:Me=>{Me.preventDefault(),Me.stopPropagation(),Ol(oe);const De=Nt();q(z,De),te(De)}});me.innerHTML=`<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
        <g class="ehx-eye"><path d="M2 12Q6 4.5 12 4.5T22 12Q18 19.5 12 19.5T2 12Z"/><circle cx="12" cy="12" r="3.2"/></g>
        <g class="ehx-eye-off"><path d="M3 3l18 18M9.5 5Q17 3 22 12l-2.5 3.5M6 6.5Q3.5 9 2 12q5 9 14.5 6.5M9.7 9.7a3.25 3.25 0 0 0 4.6 4.6"/></g>
      </svg>`;const ye=document.createElement("input");ye.type="checkbox",ye.setAttribute("aria-label",h("tracker.selectMode")+" · "+(z.querySelector(".glink")?.textContent?.trim()||oe)),ye.className="ehx-tr-sel-cb",ye.dataset.ehxKey=oe,ye.hidden=!b,ye.addEventListener("click",Me=>{if(Me.stopPropagation(),Me.shiftKey&&k&&k!==oe){const De=Array.from(document.querySelectorAll(".ehx-tr-sel-cb")).filter(Ie=>!Ie.hidden&&Ie.offsetParent!==null),Qe=De.findIndex(Ie=>Ie.dataset.ehxKey===k),Ce=De.findIndex(Ie=>Ie.dataset.ehxKey===oe);if(Qe>=0&&Ce>=0){const[Ie,Xe]=Qe<Ce?[Qe,Ce]:[Ce,Qe],Ve=ye.checked;for(let yt=Ie;yt<=Xe;yt+=1){const et=De[yt];if(!et)continue;et.checked=Ve;const G=et.dataset.ehxKey;G&&(Ve?g.add(G):g.delete(G))}R(Nt())}}k=oe}),ye.addEventListener("change",()=>{ye.checked?g.add(oe):g.delete(oe),R(Nt())}),ce=w("span",{className:"ehx-tr-meta"},[ye,K,le]),KS(z,Z).appendChild(ce),((z.matches(".gl1t")?z:z.querySelector(":scope > .gl2e"))??ce).appendChild(me)}const Ne=ce.querySelector(".ehx-tr-sel-cb");Ne&&(Ne.hidden=!b,Ne.checked=g.has(oe));const ke=ce.querySelector(".ehx-tr-badge--visited"),qe=ce.querySelector(".ehx-tr-badge--down"),ze=z.querySelector(".ehx-tr-hide-btn"),Ze=mi(oe),rt=Ze!==null,vt=Rh(oe),ot=Yo(oe);ke&&(ke.hidden=!rt,rt&&(ke.textContent=D.showRelativeTime&&ql(Ze.ts,tt())||h("tracker.visited"))),qe&&(qe.hidden=!vt),ze&&(ze.title=h(ot?"tracker.unhide":"tracker.hide"),ze.setAttribute("aria-label",ze.title),ze.setAttribute("aria-pressed",String(ot)));const de=VS(z,oe),he=IS(de,D);return z.dataset.ehxFilterReason=he??"",z.classList.toggle("ehx-tr-visited",rt),z.classList.toggle("ehx-tr-down",vt),he!==null?(z.classList.toggle("ehx-tr-soft",D.softHide),z.classList.toggle("ehx-tr-hard",!D.softHide),!0):(z.classList.remove("ehx-tr-soft","ehx-tr-hard"),!1)},te=z=>{let D=0;for(const Z of Fi())Z.dataset.ehxFilterReason&&(D+=1);a=D,R(z)},V=()=>{if(!i){i=!0;try{const z=Nt();let D=0;for(const Z of Fi())q(Z,z)&&(D+=1);a=D,R(z)}finally{i=!1}}};Oc=V;const j=()=>{if(bt()){we({title:h("antiban.toast"),variant:"destructive"});return}const z=Nt(),D=[];for(const Z of Fi()){if(Z.classList.contains("ehx-tr-soft")||Z.classList.contains("ehx-tr-hard"))continue;const ne=ua(Z);if(!ne)continue;const oe=_t(ne.href);if(!(!oe||Dl(oe.key)||Yo(oe.key))&&(D.push({key:oe.key,href:ne.href,card:Z}),D.length>=FS))break}if(D.length===0){we({title:h("tracker.noRecords"),variant:"warning"});return}we({title:`${h("tracker.batchOpened")}: ${D.length}`,variant:"success"}),D.forEach((Z,ne)=>{const oe=ne===0?0:Math.floor(Math.random()*350),ce=window.setTimeout(()=>{if(_.delete(ce),bt()){for(const Ne of _)window.clearTimeout(Ne);_.clear(),we({title:h("antiban.toast"),variant:"destructive"});return}xr(Z.key),window.open(Z.href,"_blank","noopener,noreferrer"),q(Z.card,Nt()),te(Nt())},ne*Ff+oe);_.add(ce)}),R(z)},Q=(z,D)=>{const Z=window.innerWidth,ne=window.innerHeight,oe=T.getBoundingClientRect(),ce=oe.width||360,Ne=oe.height||200;let ke=z+16;ke+ce+Hi>Z&&(ke=Math.max(Hi,z-ce-16));let qe=D+16;qe+Ne+Hi>ne&&(qe=Math.max(Hi,D-Ne-16)),T.style.left=`${Math.round(ke)}px`,T.style.top=`${Math.round(qe)}px`},Y=()=>{l!==null&&(window.clearTimeout(l),l=null),c=null,u=null,d+=1,T.hidden=!0},B=z=>{const D=[];z.category&&D.push(z.category),z.filecount&&D.push(`${z.filecount}p`),z.rating&&D.push(`rating ${z.rating}`),z.uploader&&D.push(z.uploader);const ne=GS(z.tags??[]).map(([oe,ce])=>w("div",{className:"ehx-tr-pv-group"},[w("span",{className:"ehx-tr-pv-ns",textContent:oe}),w("div",{className:"ehx-tr-pv-tags"},ce.map(Ne=>w("span",{className:`ehx-tr-pv-tag ehx-tr-pv-tag--${oe}`,textContent:Ne})))]));T.replaceChildren(w("div",{className:"ehx-tr-pv-title",textContent:z.title||""}),z.title_jpn&&z.title_jpn!==z.title?w("div",{className:"ehx-tr-pv-jp",textContent:z.title_jpn}):"",w("div",{className:"ehx-tr-pv-meta",textContent:D.join(" | ")}),w("div",{className:"ehx-tr-pv-groups"},ne)),T.hidden=!1,Q(p,m)},N=z=>{if(!Nt().tagPreviewOnHover)return;const D=z.target;if(!(D instanceof Element))return;const Z=D.closest('[data-ehx-tracked="1"]');if(!Z||Z.closest("table.itg.glte")||Z===c)return;const ne=Z.dataset.ehxKey,oe=ua(Z);if(!ne||!oe)return;const ce=_t(oe.href);if(!ce)return;Y(),c=Z,u=ne,p=z.clientX,m=z.clientY;const Ne=++d;l=window.setTimeout(()=>{if(l=null,u!==ne||Ne!==d)return;const ke=sp(ce.gid,ce.token);if(ke){B(ke);return}bt()||Za([{gid:ce.gid,token:ce.token}]).then(qe=>{if(u!==ne||Ne!==d)return;const ze=qe.get(ne);ze&&B(ze)}).catch(()=>{})},HS)},ae=z=>{p=z.clientX,m=z.clientY,T.hidden||Q(z.clientX,z.clientY)},P=z=>{if(!c)return;const D=z.relatedTarget;D instanceof Node&&c.contains(D)||Y()},O=z=>{z.key==="Escape"&&!T.hidden&&Y()},$=z=>{if(z.type==="auxclick"&&z.button!==1)return;const D=z.target;if(!(D instanceof Element)||D.closest(".ehx-tr-hide-btn"))return;const Z=D.closest('a[href*="/g/"]');if(!Z)return;const ne=_t(Z.href);if(!ne)return;xr(ne.key);const oe=Z.closest('[data-ehx-tracked="1"]'),ce=Nt();oe&&q(oe,ce),te(ce)},W=()=>{s!==null&&window.clearTimeout(s),s=window.setTimeout(()=>{s=null,V()},qS)},H=t?.parentElement??document.querySelector(".ido")??document.body,re=new MutationObserver(z=>{if(i)return;let D=!1;for(const Z of z)if(!(Z.type!=="childList"||Z.addedNodes.length===0)){for(const ne of Z.addedNodes)if(ne instanceof Element){if(ne.classList.contains("ehx-tr-meta")||ne.classList.contains("ehx-tr-bar"))continue;if(ne.matches(".itg, tr, .gl1t")||ne.querySelector('.itg, a[href*="/g/"]')){D=!0;break}}if(D)break}D&&W()});return H&&re.observe(H,{childList:!0,subtree:!0}),document.addEventListener("click",$,!0),document.addEventListener("auxclick",$,!0),document.addEventListener("pointerover",N,!0),document.addEventListener("pointermove",ae,{passive:!0}),document.addEventListener("pointerout",P,!0),window.addEventListener("scroll",Y,{passive:!0}),window.addEventListener("keydown",O),window.addEventListener("ehx:page-appended",W),window.addEventListener("ehx:tracker-changed",V),V(),()=>{Y(),re.disconnect(),s!==null&&(window.clearTimeout(s),s=null);for(const z of _)window.clearTimeout(z);_.clear(),document.removeEventListener("click",$,!0),document.removeEventListener("auxclick",$,!0),document.removeEventListener("pointerover",N,!0),document.removeEventListener("pointermove",ae),document.removeEventListener("pointerout",P,!0),window.removeEventListener("scroll",Y),window.removeEventListener("keydown",O),window.removeEventListener("ehx:page-appended",W),window.removeEventListener("ehx:tracker-changed",V),C.remove(),T.remove(),e?.remove();for(const z of document.querySelectorAll('[data-ehx-tracked="1"]'))z.removeAttribute("data-ehx-tracked"),z.removeAttribute("data-ehx-key"),z.removeAttribute("data-ehx-filter-reason"),z.classList.remove("ehx-tr-soft","ehx-tr-hard","ehx-tr-visited","ehx-tr-down");for(const z of document.querySelectorAll(".ehx-tr-meta,.ehx-tr-hide-btn"))z.remove();Oc=null}}function XS(){const e=r=>{if(r instanceof Element){const o=r.closest("a[href]");if(o){const i=Dc(o.href);if(i)return i}const a=r.closest("form[action]");if(a){const i=Dc(a.action);if(i)return i}}return Dc(location.href)},t=r=>{const o=r.target;if(!(o instanceof Element))return;const a=!!o.closest('a[href*="gettorrent"], a[href*=".torrent"], a[href*="magnet:"]'),i=!!o.closest('input[type="submit"], button[type="submit"], a[href*="hath"], a[href*="start="]');if(!a&&!i)return;const s=e(o);s&&to(s)},n=r=>{const o=e(r.target);o&&to(o)};return document.addEventListener("click",t,!0),document.addEventListener("submit",n,!0),()=>{document.removeEventListener("click",t,!0),document.removeEventListener("submit",n,!0)}}const JS={id:"gallery.tracker",name:()=>h("mod.gallery.tracker.name"),description:()=>h("mod.gallery.tracker.desc"),sites:["exhentai","ehentai"],pages:"any",defaultEnabled:!0,mount(e){Un&&(Un(),Un=null),Promise.resolve().then(()=>A1).then(({hydrateTrackerFromIdb:o})=>o().then(a=>{a&&window.dispatchEvent(new CustomEvent("ehx:tracker-changed"))}));let t=null;const n=location.pathname.includes("/archiver.php"),r=e.page==="torrents"||location.pathname.includes("/gallerytorrents.php");if(e.page==="galleryDetail"){const o=_t(location.href);o&&!document.querySelector('body > div > p > a[href*="nw=session"]')&&xr(o.key)}else r||n?t=XS():Kc(e.page)&&(t=YS());if(e.page==="favorites"){const o=document.getElementById("favform");if(o){let a=null;const i=s=>{const l=s.target;if(l instanceof HTMLInputElement&&!(l.type!=="checkbox"||l.name!=="modifygids[]")){if(s.shiftKey&&a&&a!==l){const c=Array.from(o.querySelectorAll('input[type="checkbox"][name="modifygids[]"]')),u=c.indexOf(a),d=c.indexOf(l);if(u>=0&&d>=0){const[p,m]=u<d?[u,d]:[d,u],_=l.checked;for(let x=p;x<=m;x+=1){const f=c[x];f&&(f.checked=_)}}}a=l}};o.addEventListener("click",i),e.onCleanup(()=>o.removeEventListener("click",i))}}t&&(Un=t,e.onCleanup(()=>{Un===t&&(t(),Un=null)}))},unmount(){Un&&(Un(),Un=null)}};function xC(e){return e}let ar=null,xn=null,pa=null,ha=null,ma=null,fa=null,Bc=!1;const jf="hiddenModules";function ZS(){const e=Ht("settings",jf,[]);return new Set(Array.isArray(e)?e.filter(t=>typeof t=="string"):[])}function QS(e){Bt("settings",jf,Array.from(e))}function eC(e){const t=ZS(),n=on({text:"",variant:"outline"}),r=()=>{n.textContent=`${h("settings.modules.hiddenCount")}: ${t.size}`,n.hidden=t.size===0};r();const o=w("div",{className:"ehx-hub-mod-hint-bar"},[w("span",{textContent:h("settings.modules.ctrlHint")}),n]),a=Vb().map(f=>{let v=t.has(f.id);const y=on({text:h("settings.modules.hidden"),variant:"outline"});y.hidden=!v;const b=on({text:f.locked?h("settings.modules.locked"):f.enabled?h("settings.modules.active"):h("settings.modules.off"),variant:f.locked?"secondary":f.enabled?"success":"outline"}),g=nt({checked:f.enabled,disabled:f.locked,onChange:L=>{xu(f.id,L)}});let k,S;const A=()=>{v=!v,v?t.add(f.id):t.delete(f.id),QS(t),k.dataset.hidden=v?"1":"0",y.hidden=!v,S.textContent=h(v?"settings.modules.show":"settings.modules.hide"),r()};return S=ie({label:h(v?"settings.modules.show":"settings.modules.hide"),variant:"outline",size:"sm",className:"ehx-hub-mod-hide-btn",onClick:L=>{L.stopPropagation(),A()}}),k=w("div",{className:"ehx-hub-mod-row",dataset:{hidden:v?"1":"0"},onClick:L=>{L.ctrlKey&&!L.target?.closest("button, input, label")&&(L.preventDefault(),A())}},[w("div",{className:"ehx-hub-mod-info"},[w("div",{className:"ehx-hub-mod-name",textContent:f.name}),f.description?w("div",{className:"ehx-hub-mod-desc",textContent:f.description}):null]),w("div",{className:"ehx-hub-mod-right"},[y,b,S,g])]),k}),i=ut({title:h("settings.tab.modules"),content:[o,...a]}),s=zt({value:uu(),options:[{value:"auto",label:h("common.lang.auto")},{value:"ru",label:h("common.lang.ru")},{value:"en",label:h("common.lang.en")}],onChange:f=>{Fb(f)}}),l=zt({value:Km(),options:["br","bl","tr","tl"].map(f=>({value:f,label:h(`settings.dockPos.${f}`)})),onChange:f=>{t2(f),Gf()?.rerender()}}),c=ie({label:h("settings.updates.check"),variant:"outline",size:"sm",onClick:async()=>{c.disabled=!0;try{const f=await Hs(!0);f?.hasUpdate?we({title:`${h("common.updateAvailable")}: v${f.latestVersion}`,variant:"success"}):we(f?{title:`${h("common.upToDate")}: v${f.currentVersion}`,variant:"success"}:{title:h("common.updateFailed"),variant:"destructive"})}finally{c.disabled=!1}}}),u=ut({title:h("settings.general"),content:[w("div",{className:"ehx-hub-stack"},[ve({label:h("common.language"),control:s}),ve({label:h("settings.dockPos"),control:l}),w("div",{className:"ehx-hub-mod-right"},[c])])]}),d=on({text:h("antiban.ok"),variant:"success"}),p=ie({label:h("antiban.reset"),variant:"outline",size:"sm",onClick:()=>{b_(),m()}}),m=()=>{const f=Co();if(f>0){const v=Math.max(1,Math.ceil(f/1e3));d.textContent=`${h("antiban.cooldown")} ${v}s`,d.className="ehx-ui-badge ehx-ui-badge--destructive",p.hidden=!1}else d.textContent=h("antiban.ok"),d.className="ehx-ui-badge ehx-ui-badge--success",p.hidden=!0};e.updateAntibanStatus=m,m();const _=zt({value:Ha(),options:["safe","balanced","fast"].map(f=>({value:f,label:h(`antiban.profile.${f}`)})),onChange:f=>{p_(f)}}),x=ut({title:h("antiban.title"),content:[w("div",{className:"ehx-hub-stack"},[ve({label:h("antiban.profile"),control:_}),ve({label:h("antiban.status"),control:w("div",{className:"ehx-hub-mod-right"},[d,p])})])]});return w("div",{className:"ehx-hub-stack"},[u,x,i])}function tC(){const e=zm(),t=p=>zt({value:e[p],options:sc.map(m=>({value:m,label:h(`settings.navMode.${m}`)})),onChange:m=>{Ei({[p]:m})}}),n=w("div",{className:"ehx-hub-grid"}),r=new Map,o=p=>{for(const[m,_]of r)_.dataset.active=m===p?"1":"0"};for(const p of oc){const m=Pm[p],_=Jx({bg:m.bg,surface:m.surface,accent:m.accent}),x=w("button",{type:"button",className:"ehx-hub-swatch-btn",dataset:{active:p===e.preset?"1":"0"},onClick:()=>{const f=Ei({preset:p});o(f.preset)}},[_,w("span",{textContent:m.label})]);r.set(p,x),n.appendChild(x)}const a=w("div",{className:"ehx-hub-swatches"}),i=new Map,s=p=>{for(const[m,_]of i)_.dataset.active=m===p?"1":"0"};for(const p of vm){const m=p==="theme"?"linear-gradient(135deg,#3b82f6,#f43f5e)":p==="zinc"?"#a1a1aa":Sm[p],_=w("button",{type:"button",className:"ehx-hub-swatch-btn",dataset:{active:p===e.accent?"1":"0"},onClick:()=>{const x=Ei({accent:p});s(x.accent)}},[w("span",{className:"ehx-hub-dot",style:{background:m}}),w("span",{textContent:h(`settings.accent.${p}`)})]);i.set(p,_),a.appendChild(_)}const l=zt({value:e.radius,options:ym.map(p=>({value:p,label:h(`settings.radius.${p}`)})),onChange:p=>{Ei({radius:p})}}),c=w("div",{className:"ehx-hub-example"},[w("span",{className:"ehx-hub-example-k",textContent:h("settings.example")}),w("div",{className:"ehx-hub-preview"},[w("span",{className:"ehx-hub-label",textContent:h("settings.preview.title")}),on({text:h("settings.preview.tag"),variant:"secondary"}),on({text:"female:mind control",variant:"default"}),ie({label:h("settings.preview.btn"),size:"sm",variant:"default"})])]),u="https://github.com/bropines/exhentai-auth-userscript/releases/latest/download/ehx-preload.user.css",d=ut({title:h("stylus.title"),content:[w("div",{className:"ehx-hub-stack"},[w("p",{className:"ehx-hub-muted",textContent:h("stylus.desc")}),w("div",{className:"ehx-hub-mod-right"},[ie({label:h("stylus.install"),href:u,target:"_blank",size:"sm",variant:"default"}),ie({label:h("stylus.copyUrl"),size:"sm",variant:"outline",onClick:()=>{Qt(u),we({title:h("common.copied"),variant:"success"})}})])])]});return w("div",{className:"ehx-hub-stack"},[ut({title:h("settings.shadcn.preset"),content:[n]}),ut({title:h("settings.shadcn.accent"),content:[w("div",{className:"ehx-hub-stack"},[a,ve({label:h("settings.shadcn.radius"),control:l}),ve({label:h("settings.shadcn.navMode"),control:t("navMode")}),ve({label:h("settings.shadcn.mobileNavMode"),control:t("mobileNavMode")}),c])]}),d])}function nC(){const e=ie({label:`${h("shell.clearCache")} (${k_()})`,variant:"outline",size:"sm",onClick:()=>{P_(),e.textContent=`${h("shell.clearCache")} (0)`,we({title:h("shell.cacheCleared"),variant:"success"})}});return w("div",{className:"ehx-hub-stack"},[ut({title:h("mod.app.shell.name"),content:[w("div",{className:"ehx-hub-stack"},[w("p",{className:"ehx-hub-muted",textContent:h("mod.app.shell.desc")}),w("div",{className:"ehx-hub-mod-right"},[e])])]})])}function rC(){const e=Vt(),t=nt({checked:e.showChips,onChange:g=>{Vl({showChips:g}),TS()}}),n=zt({value:String(e.cacheTtlDays),options:[{value:"1",label:"1d"},{value:"7",label:"7d"},{value:"30",label:"30d"}],onChange:g=>{Vl({cacheTtlDays:Number(g)||1})}}),r=ie({label:`${h("ts.clearCache")} (${rm()})`,variant:"outline",size:"sm",onClick:()=>{Q1(),r.textContent=`${h("ts.clearCache")} (0)`,we({title:h("ts.cacheCleared"),variant:"success"})}}),o=ie({label:"Purge expired",variant:"outline",size:"sm",onClick:()=>{const g=ek();r.textContent=`${h("ts.clearCache")} (${rm()})`,we({title:`Purged: ${g}`,variant:"success"})}}),a=tt()==="ru",i="#818cf8",s=w("div",{className:"ehx-color-grid"}),l=mt({ariaLabel:a?"Пространство имён тегов":"Tag namespace",placeholder:a?"Имя категории тегов":"New namespace",autocomplete:"off"});l.spellcheck=!1;const c=w("small",{className:"ehx-color-error"});c.setAttribute("role","status");const u=g=>{Vl({colors:g}),f()},d=(g,k)=>{const S=Object.hasOwn(Jn,g),A=n_(g,k,Jn[g]??i,E=>{const C=Vt().colors;u({...C,[g]:E})}),L=w("div",{className:"ehx-color-item"},[A.trigger]);if(!S){const E=(a?"Удалить ":"Remove ")+g;L.append(ie({label:"×",title:E,ariaLabel:E,size:"sm",variant:"ghost",onClick:()=>{const C={...Vt().colors};delete C[g],u(C),L.remove(),l.focus()}}))}return s.append(L),A.trigger};for(const[g,k]of Object.entries({...Jn,...e.colors}))d(g,k);const p=()=>{const g=Va(l.value),k=Vt().colors;if(!g||Object.hasOwn(k,g)||Object.hasOwn(Jn,g)){c.textContent=g?a?"Такая категория уже есть.":"This namespace already exists.":a?"Начните с латинской буквы. Допустимы цифры, дефис и подчёркивание, до 48 знаков. Служебные имена заняты.":"Start with a letter. Use a–z, 0–9, - or _ (max 48). Reserved names are unavailable.",l.setAttribute("aria-invalid","true"),l.focus();return}u({...k,[g]:i}),l.value="",c.textContent="",l.removeAttribute("aria-invalid");const S=d(g,i);S.focus(),S.click()};l.addEventListener("input",()=>{c.textContent="",l.removeAttribute("aria-invalid")}),l.addEventListener("keydown",g=>{g.key==="Enter"&&!g.isComposing&&(g.preventDefault(),p())});const m=ie({label:a?"Добавить":"Add",size:"sm",onClick:p}),_=ie({label:a?"Сбросить цвета":"Reset colors",variant:"outline",size:"sm",onClick:()=>{u({}),s.replaceChildren();for(const[g,k]of Object.entries(Jn))d(g,k)}}),x=w("div",{className:"ehx-hub-bm-list"}),f=()=>{x.textContent="";const g=tr();if(g.length===0){x.appendChild(w("p",{className:"ehx-hub-muted",textContent:h("ts.noBookmarks")}));return}const k={...Jn,...Vt().colors};for(const S of g){const A=S.ns?`${S.ns}:${S.tn}`:S.tn,L=w("button",{type:"button",className:"ehx-hub-bm-del",textContent:"×",title:h("ts.unpin"),ariaLabel:h("ts.unpin")+" "+A,onClick:()=>{Zl(S.ns,S.tn),f()}}),E=w("span",{className:"ehx-hub-bm-pill"},[w("span",{textContent:A}),L]),C=Va(S.ns);C&&k[C]&&E.style.setProperty("--bm-tint",k[C]),x.append(E)}};f();const v=Kn({placeholder:'[{"ns":"female","tn":"mind control"}]',rows:2}),y=ie({label:h("tracker.import"),variant:"outline",size:"sm",onClick:()=>{const g=ik(v.value);g>0&&(v.value="",f(),we({title:`${h("tracker.imported")}: ${g}`,variant:"success"}))}}),b=ie({label:h("ts.copyBookmarks"),variant:"outline",size:"sm",onClick:()=>{Qt(ak()),we({title:h("common.copied"),variant:"success"})}});return w("div",{className:"ehx-hub-stack"},[ut({title:h("mod.search.tagSuggest.name"),content:[w("div",{className:"ehx-hub-stack"},[ve({label:h("ts.chipsToggle"),control:t}),ve({label:h("ts.cacheTtl"),control:n}),w("div",{className:"ehx-hub-mod-right"},[o,r])])]}),ut({title:a?"Цвета тегов":"Tag colors",content:[w("div",{className:"ehx-hub-stack"},[s,w("div",{className:"ehx-color-add"},[l,m,_]),c])]}),ut({title:h("ts.bookmarksManage"),content:[w("div",{className:"ehx-hub-stack"},[x,w("div",{className:"ehx-hub-block"},[w("span",{className:"ehx-hub-label",textContent:h("ts.importBookmarks")}),v]),w("div",{className:"ehx-hub-mod-right"},[b,y])])]})])}function oC(){const e=Nt(),t=l=>{Oi(l),Uf()},n=mt({type:"number",value:String(e.minPages),className:"ehx-hub-num",onChange:()=>t({minPages:Math.max(0,Number.parseInt(n.value,10)||0)})}),r=mt({type:"number",value:String(e.minRating),className:"ehx-hub-num",onChange:()=>t({minRating:Math.max(0,Math.min(5,Number.parseFloat(r.value)||0))})});r.setAttribute("step","0.5");const o=Kn({value:e.titleRegex,rows:2,onChange:()=>t({titleRegex:o.value})}),a=Kn({value:e.uploaderRegex,rows:2,onChange:()=>t({uploaderRegex:a.value})}),i=Kn({value:e.tagRegex,rows:2,onChange:()=>t({tagRegex:i.value})}),s=Kn({placeholder:"Paste exported JSON...",rows:2});return w("div",{className:"ehx-hub-stack"},[ut({title:h("mod.gallery.tracker.name"),content:[w("div",{className:"ehx-hub-stack"},[ve({label:h("tracker.showBar"),control:nt({checked:e.showBar,onChange:l=>t({showBar:l})})}),ve({label:h("tracker.softHide"),control:nt({checked:e.softHide,onChange:l=>t({softHide:l})})}),ve({label:h("tracker.hideVisited"),control:nt({checked:e.hideVisited,onChange:l=>t({hideVisited:l})})}),ve({label:h("tracker.showHidden"),control:nt({checked:e.showHidden,onChange:l=>t({showHidden:l})})}),ve({label:h("tracker.showRelativeTime"),control:nt({checked:e.showRelativeTime,onChange:l=>t({showRelativeTime:l})})}),ve({label:h("tracker.tagPreview"),control:nt({checked:e.tagPreviewOnHover,onChange:l=>t({tagPreviewOnHover:l})})}),w("div",{className:"ehx-hub-mod-right"},[ie({label:h("tracker.openHistory"),size:"sm",variant:"outline",onClick:()=>qf("visited")})])])]}),ut({title:h("settings.tab.filters"),content:[w("div",{className:"ehx-hub-stack"},[ve({label:h("tracker.filtersEnabled"),control:nt({checked:e.filtersEnabled,onChange:l=>t({filtersEnabled:l})})}),w("div",{className:"ehx-hub-two-col"},[ve({label:h("tracker.minPages"),control:n}),ve({label:h("tracker.minRating"),control:r})]),w("div",{className:"ehx-hub-block"},[w("span",{className:"ehx-hub-label",textContent:h("tracker.titleRegex")}),o]),w("div",{className:"ehx-hub-block"},[w("span",{className:"ehx-hub-label",textContent:h("tracker.uploaderRegex")}),a]),w("div",{className:"ehx-hub-block"},[w("span",{className:"ehx-hub-label",textContent:h("tracker.tagRegex")}),i,w("div",{className:"ehx-hub-preset-chips"},[w("span",{className:"ehx-hub-muted",textContent:h("settings.regexExamples")}),...["ai generated","chinese","sample|wip"].map(l=>w("button",{type:"button",className:"ehx-hub-preset-chip",textContent:l,onClick:()=>{const c=i.value.trim();i.value=c?`${c}
${l}`:l,i.dispatchEvent(new Event("change"))}}))])]),w("div",{className:"ehx-hub-block"},[s]),w("div",{className:"ehx-hub-mod-right"},[ie({label:h("tracker.export"),size:"sm",variant:"outline",onClick:()=>{Qt(Hh()),we({title:h("common.copied"),variant:"success"})}}),ie({label:h("tracker.import"),size:"sm",variant:"outline",onClick:()=>{const l=Hl(s.value),c=l.visited+l.hidden+l.downloaded;s.value="",Uf(),we({title:`${h("tracker.imported")}: ${c}`,variant:"success"})}})])])]})])}function aC(){const e=(o,a,i)=>{const s=document.createElement("select");s.className="ehx-hub-select";for(const[l,c]of a){const u=document.createElement("option");u.value=l,u.textContent=c,s.appendChild(u)}return s.value=o,s.addEventListener("change",()=>i(s.value)),s},t=fn(),n=e(String(t.maxPages),[["0","Unlimited (0)"],["3","3 pages"],["5","5 pages"],["10","10 pages"],["20","20 pages"],["50","50 pages"]],o=>Bn({maxPages:Number.parseInt(o,10)||0})),r=e(String(t.delayMs),[["800","800 ms (Fast)"],["1500","1500 ms (Default)"],["2500","2500 ms (Safe)"],["4000","4000 ms (Ultra Safe)"]],o=>Bn({delayMs:Number.parseInt(o,10)||1500}));return w("div",{className:"ehx-hub-stack"},[ut({title:h("mod.gallery.autopager.name"),content:[w("div",{className:"ehx-hub-stack"},[ve({label:h("ap.infiniteList"),control:nt({checked:t.infiniteList,onChange:o=>Bn({infiniteList:o})})}),ve({label:h("ap.moreThumbs"),control:nt({checked:t.moreThumbs,onChange:o=>Bn({moreThumbs:o})})}),ve({label:h("ap.commentPause"),control:nt({checked:t.commentPauseControl,onChange:o=>Bn({commentPauseControl:o})})}),ve({label:h("ap.prefetchNext"),control:nt({checked:t.prefetchNext,onChange:o=>Bn({prefetchNext:o})})}),ve({label:h("ap.liveUrl"),control:nt({checked:t.liveUrlUpdate,onChange:o=>Bn({liveUrlUpdate:o})})}),w("div",{className:"ehx-hub-two-col"},[ve({label:h("ap.maxPages"),control:n}),ve({label:h("ap.delayMs"),control:r})]),ve({label:h("settings.fullWidth"),control:nt({checked:t.fullWidth,onChange:o=>{Bn({fullWidth:o}),Li()}})}),ve({label:h("settings.adsBeGone"),control:nt({checked:t.adsBeGone,onChange:o=>{Bn({adsBeGone:o}),Li()}})})])]})])}function iC(){const e=wi(),t=(i,s)=>ve({label:s,control:nt({checked:!!e[i],onChange:l=>{ta({[i]:l})}})}),n=document.createElement("select");n.className="ehx-hub-select";for(const[i,s]of[["0","0 ms (Instant)"],["300","300 ms"],["600","600 ms (Default)"],["1000","1000 ms"]]){const l=document.createElement("option");l.value=i,l.textContent=s,n.appendChild(l)}n.value=String(e.hoverPreviewDelayMs),n.addEventListener("change",()=>{ta({hoverPreviewDelayMs:Number.parseInt(n.value,10)||600})});const r=mt({type:"text",value:e.commentHideUsers,placeholder:"spammer1, bot2",onChange:()=>ta({commentHideUsers:r.value})}),o=mt({type:"text",value:e.commentHideKeywords,placeholder:"promo, discord.gg",onChange:()=>ta({commentHideKeywords:o.value})}),a=w("div",{className:"ehx-hub-example"},[w("span",{className:"ehx-hub-example-k",textContent:h("settings.example")}),w("div",{className:"ehx-hub-preset-chips"},[on({text:"Masterwork · 12.4x",variant:"success"}),on({text:"mind control ⧉",variant:"secondary"}),on({text:".torrent · Magnet",variant:"outline"})])]);return w("div",{className:"ehx-hub-stack"},[a,ut({title:h("mod.gallery.enhancer.name"),content:[w("div",{className:"ehx-hub-stack"},[t("quickFavorite",h("enh.quickFav")),t("betterPopups",h("enh.betterPopups")),t("copyMagnet",h("enh.copyMagnet")),t("quickSingleTorrent",h("enh.quickTorrent")),t("torrentTableActions",h("enh.torrentTableActions")),t("alternativeRating",h("enh.altRating")),t("galleryTagSearch",h("enh.galleryTagSearch"))])]}),ut({title:h("enh.hoverPreview"),content:[w("div",{className:"ehx-hub-stack"},[t("thumbHoverPreview",h("enh.hoverPreview")),ve({label:h("enh.hoverDelayMs"),control:n})])]}),ut({title:h("ap.comments"),content:[w("div",{className:"ehx-hub-stack"},[t("commentUrlLinks",h("enh.commentLinks")),w("div",{className:"ehx-hub-block"},[w("span",{className:"ehx-hub-label",textContent:h("enh.commentHideUsers")}),r]),w("div",{className:"ehx-hub-block"},[w("span",{className:"ehx-hub-label",textContent:h("enh.commentHideKeywords")}),o])])]}),ut({title:h("settings.general"),content:[w("div",{className:"ehx-hub-stack"},[t("japaneseTabTitle",h("enh.jpTitle")),t("jumpButtons",h("enh.jumpButtons")),t("openInNewTab",h("enh.openNewTab")),t("improvedNavBar",h("enh.improvedNav")),t("collectDawnReward",h("enh.dawnReward")),t("keyboardNav",h("enh.keyNav")),t("mpvEnhancer",h("enh.mpv"))])]})])}function sC(){const e=un(),t=(P,O)=>ve({label:O,control:nt({checked:!!e[P],onChange:$=>{e[P]=$,Ye({[P]:$})}})}),n=zt({value:e.viewMode,options:[{value:"single",label:h("reader.modeSingle")},{value:"double",label:h("reader.modeDouble")},{value:"scroll-v",label:h("reader.modeScrollV")},{value:"scroll-h",label:h("reader.modeScrollH")}],onChange:P=>{e.viewMode=P,Ye({viewMode:e.viewMode})}}),r=zt({value:e.wheelAction,options:[{value:"zoom",label:h("reader.wheelZoom")},{value:"page",label:h("reader.wheelPage")}],onChange:P=>{e.wheelAction=P,Ye({wheelAction:e.wheelAction})}}),o=(P,O,$)=>{const W=document.createElement("select");if(W.className="ehx-hub-select",W.style.cssText="height:28px;padding:0 8px;border-radius:6px;border:1px solid var(--ehx-border);background:var(--ehx-background);color:var(--ehx-foreground);font-size:12px;",O!==null){const H=document.createElement("option");H.value="",H.textContent=O,W.appendChild(H)}for(const H of Ti){if(!H.code)continue;const re=document.createElement("option");re.value=H.code,re.textContent=`${H.name} (${H.code})`,W.appendChild(re)}return W.value=P,W.addEventListener("change",()=>$(W.value)),W},a=o(e.lensTargetLang,null,P=>{e.lensTargetLang=P||"ru",Ye({lensTargetLang:e.lensTargetLang})}),i=o(e.lensSourceLang,h("reader.opt.auto"),P=>{e.lensSourceLang=P,Ye({lensSourceLang:P})}),s=o(e.lensOcrLang,h("reader.opt.auto"),P=>{e.lensOcrLang=P,Ye({lensOcrLang:P})}),l=zt({value:e.lensTileLongImages,options:[{value:"auto",label:h("reader.opt.auto")},{value:"off",label:h("reader.opt.off")}],onChange:P=>{e.lensTileLongImages=P,Ye({lensTileLongImages:e.lensTileLongImages})}}),c=zt({value:e.lensReflowHorizontal,options:[{value:"auto",label:h("reader.opt.auto")},{value:"on",label:h("reader.opt.on")},{value:"off",label:h("reader.opt.off")}],onChange:P=>{e.lensReflowHorizontal=P,Ye({lensReflowHorizontal:e.lensReflowHorizontal})}}),u=zt({value:e.lensVerticalText,options:[{value:"auto",label:h("reader.opt.auto")},{value:"keep",label:h("reader.opt.keep")},{value:"horizontal",label:h("reader.opt.horizontal")}],onChange:P=>{e.lensVerticalText=P,Ye({lensVerticalText:e.lensVerticalText})}}),d=zt({value:e.lensTextAlign,options:[{value:"auto",label:h("reader.opt.auto")},{value:"left",label:h("reader.opt.left")},{value:"center",label:h("reader.opt.center")},{value:"right",label:h("reader.opt.right")}],onChange:P=>{e.lensTextAlign=P,Ye({lensTextAlign:e.lensTextAlign})}}),p=zt({value:e.lensEraseMode,options:[{value:"patch",label:h("reader.lensErasePatch")},{value:"hull",label:h("reader.lensEraseHull")}],onChange:P=>{e.lensEraseMode=P,Ye({lensEraseMode:e.lensEraseMode})}}),m=zt({value:String(e.lensSupersample),options:[{value:"1",label:"1x"},{value:"2",label:"2x"},{value:"3",label:"3x"}],onChange:P=>{e.lensSupersample=Number(P)||2,Ye({lensSupersample:e.lensSupersample})}}),_=(P,O,$)=>{const W=document.createElement("select");W.className="ehx-hub-select";for(const[H,re]of O){const z=document.createElement("option");z.value=H,z.textContent=re,W.appendChild(z)}return W.value=P,W.addEventListener("change",()=>$(W.value)),W},x=w("div",{className:"ehx-hub-manga-bubble",textContent:h("settings.bubbleSample")}),f=()=>{x.style.fontFamily=e.lensFontFamily||"system-ui, -apple-system, sans-serif",x.style.fontWeight=String(e.lensFontWeight),x.style.lineHeight=String(e.lensLineSpacing),x.style.fontSize=`${Math.max(12,Math.min(22,e.lensMangaMinPx||14))}px`,x.style.color=e.lensTextColor||"#09090b",x.style.background=e.lensFillColor||"#ffffff",x.style.textAlign=e.lensTextAlign==="auto"?"center":e.lensTextAlign;const P=Math.max(0,Math.min(4,e.lensOutlineScale*.6)),O=e.lensOutlineColor||"#ffffff";x.style.textShadow=P>0?`${P}px 0 ${O}, -${P}px 0 ${O}, 0 ${P}px ${O}, 0 -${P}px ${O}`:"none"};f();const v=_(e.lensFontFamily,[["","System UI (Default)"],['"Comic Sans MS", "CC Wild Words", cursive',"Comic / Manga"],['"Noto Sans", sans-serif',"Noto Sans"],["Inter, system-ui, sans-serif","Inter"],["Roboto, sans-serif","Roboto"],["Georgia, serif","Georgia (Serif)"],["ui-monospace, monospace","Monospace"]],P=>{e.lensFontFamily=P,Ye({lensFontFamily:P}),f()}),y=P=>{const O=["","#000000","#ffffff","#18181b","#fefce8","#facc15"],$=w("div",{className:"ehx-hub-swatch-row"}),W=[],H=()=>{W.forEach(re=>{re.dataset.active=re.dataset.color===e[P]?"1":"0"})};for(const re of O){const z=document.createElement("button");z.type="button",z.className="ehx-hub-color-chip",z.dataset.color=re,re?(z.style.background=re,z.title=re):z.textContent=h("settings.auto"),z.addEventListener("click",()=>{e[P]=re,Ye({[P]:re}),H(),f()}),W.push(z),$.appendChild(z)}return H(),$},b=ie({label:h("reader.lensClearCache"),variant:"outline",size:"sm",onClick:()=>{i1().then(()=>{b.textContent=`${h("reader.lensClearCache")} (0, 0.0 MB)`,we({title:h("reader.lensCacheCleared"),variant:"success"})})}});a1().then(P=>{const O=(P.bytes/1048576).toFixed(1);b.textContent=`${h("reader.lensClearCache")} (${P.entries}, ${O} MB)`});const g=yc(),k=document.createElement("select");k.style.cssText="height:28px;padding:0 8px;border-radius:6px;border:1px solid var(--ehx-border);background:var(--ehx-background);color:var(--ehx-foreground);font-size:12px;";for(const P of["google","yandex","lara","deeplfree","openai","gemini","deepl","none"]){const O=document.createElement("option");O.value=P,O.textContent=P==="none"?"Disabled":P.toUpperCase(),k.appendChild(O)}k.value=g.provider;const S=o(g.language,null,P=>{g.language=P||"ru",Jt({language:g.language})}),A=_(g.fallbackOrder,[["yandex,lara,deeplfree","Yandex → Lara → DeepL Free"],["yandex","Yandex only"],["google,yandex","Google → Yandex"],["lara,deeplfree","Lara → DeepL Free"],["","No fallback"]],P=>{g.fallbackOrder=P,Jt({fallbackOrder:P})}),L=mt({value:g.openaiBaseUrl,placeholder:"https://api.openai.com/v1",onChange:()=>Jt({openaiBaseUrl:L.value})}),E=mt({type:"password",value:g.openaiApiKey,onChange:()=>Jt({openaiApiKey:E.value})}),C=mt({value:g.openaiModel,placeholder:"gpt-4o-mini",onChange:()=>Jt({openaiModel:C.value})}),T=document.createElement("select");T.style.cssText=k.style.cssText;const R=document.createElement("option");R.value="",R.textContent="Custom",T.appendChild(R);for(const P of df){const O=document.createElement("option");O.value=P.id,O.textContent=P.name,T.appendChild(O)}T.addEventListener("change",()=>{const P=df.find(O=>O.id===T.value);P&&(L.value=P.baseUrl,C.value=P.model,Jt({openaiBaseUrl:P.baseUrl,openaiModel:P.model}))});const q=mt({type:"password",value:g.geminiApiKey,onChange:()=>Jt({geminiApiKey:q.value})}),te=mt({value:g.geminiModel,placeholder:"gemini-2.5-flash",onChange:()=>Jt({geminiModel:te.value})}),V=mt({type:"password",value:g.deeplApiKey,onChange:()=>Jt({deeplApiKey:V.value})}),j=zt({value:g.deeplTier,options:[{value:"free",label:"Free"},{value:"pro",label:"Pro"}],onChange:P=>{g.deeplTier=P==="pro"?"pro":"free",Jt({deeplTier:g.deeplTier})}}),Q=w("div",{className:"ehx-hub-stack"},[ve({label:h("tx.openaiPreset"),control:T}),ve({label:h("tx.baseUrl"),control:L}),ve({label:h("tx.apiKey"),control:E}),ve({label:h("tx.model"),control:C})]),Y=w("div",{className:"ehx-hub-stack"},[ve({label:h("tx.apiKey"),control:q}),ve({label:h("tx.model"),control:te})]),B=w("div",{className:"ehx-hub-stack"},[ve({label:h("tx.apiKey"),control:V}),ve({label:h("tx.deeplTier"),control:j})]),N=()=>{const P=g.provider;Q.style.display=P==="openai"?"":"none",Y.style.display=P==="gemini"?"":"none",B.style.display=P==="deepl"?"":"none"};k.addEventListener("change",()=>{g.provider=k.value,Jt({provider:g.provider}),N()}),N();const ae=ie({label:h("reader.clearImageCache"),variant:"outline",size:"sm",onClick:()=>{b1().then(()=>{ae.textContent=`${h("reader.clearImageCache")} (0, 0.0 MB)`,we({title:h("reader.imageCacheCleared"),variant:"success"})})}});return x1().then(P=>{const O=(P.bytes/1048576).toFixed(1);ae.textContent=`${h("reader.clearImageCache")} (${P.count}, ${O} MB)`}),w("div",{className:"ehx-hub-stack"},[ut({title:h("mod.gallery.reader.name"),content:[w("div",{className:"ehx-hub-stack"},[ve({label:h("reader.viewMode"),control:n}),ve({label:h("reader.wheelAction"),control:r}),w("div",{className:"ehx-hub-two-col"},[t("interceptThumbs",h("reader.interceptThumbs")),t("rtl",h("reader.rtl")),t("firstPageSingle",h("reader.firstPageSingle")),t("autoWideSingle",h("reader.autoWideSingle")),t("prefetchNext",h("reader.prefetchNext")),t("cacheImages",h("reader.cacheImages")),t("showThumbnails",h("reader.showThumbnails")),t("animations",h("reader.animations"))]),w("p",{className:"ehx-hub-muted",textContent:h("reader.safePrefetchNote")}),w("div",{className:"ehx-hub-mod-right"},[ae])])]}),ut({title:h("reader.lensTitle"),content:[w("div",{className:"ehx-hub-stack"},[w("div",{className:"ehx-hub-example"},[w("span",{className:"ehx-hub-example-k",textContent:h("settings.bubblePreview")}),x]),w("div",{className:"ehx-hub-two-col"},[t("lensEnabled",h("reader.lensEnabled")),t("lensMangaMode",h("reader.lensMangaMode")),t("lensBubbleShape",h("reader.lensBubbleShape")),t("lensFitToBox",h("reader.lensFitToBox")),t("lensKeepMinSize",h("reader.lensKeepMinSize")),t("lensDrawBackground",h("reader.lensDrawBackground")),t("lensPersistCache",h("reader.lensPersistCache"))]),w("div",{className:"ehx-hub-two-col"},[ve({label:h("reader.lensTargetLang"),control:a}),ve({label:h("reader.lensSourceLang"),control:i}),ve({label:h("reader.lensOcrLang"),control:s}),ve({label:h("reader.lensTileLongImages"),control:l})]),ve({label:h("reader.lensReflowHorizontal"),control:c}),ve({label:h("reader.lensVerticalText"),control:u}),ve({label:h("reader.lensTextAlign"),control:d}),ve({label:h("reader.lensEraseMode"),control:p}),ve({label:h("reader.lensSupersample"),control:m}),w("div",{className:"ehx-hub-two-col"},[ve({label:h("reader.lensMangaBoxGrowth"),control:_(String(e.lensMangaBoxGrowth),[["1","1.0x (Exact)"],["1.25","1.25x"],["1.45","1.45x (Default)"],["1.7","1.7x (Wide)"],["2","2.0x (Max)"]],P=>{e.lensMangaBoxGrowth=Number(P),Ye({lensMangaBoxGrowth:e.lensMangaBoxGrowth})})}),ve({label:h("reader.lensMangaMinPx"),control:_(String(e.lensMangaMinPx),[["0","Off (0px)"],["12","12 px"],["14","14 px (Default)"],["16","16 px"],["18","18 px"],["22","22 px"]],P=>{e.lensMangaMinPx=Number(P),Ye({lensMangaMinPx:e.lensMangaMinPx}),f()})}),ve({label:h("reader.lensLineSpacing"),control:_(String(e.lensLineSpacing),[["1","1.0x (Tight)"],["1.15","1.15x"],["1.25","1.25x (Default)"],["1.4","1.4x (Loose)"],["1.6","1.6x"]],P=>{e.lensLineSpacing=Number(P),Ye({lensLineSpacing:e.lensLineSpacing}),f()})}),ve({label:h("reader.lensHullPadding"),control:_(String(e.lensHullPadding),[["0.2","0.2 (Tight)"],["0.45","0.45 (Default)"],["0.75","0.75 (Wide)"],["1.1","1.1 (Full)"]],P=>{e.lensHullPadding=Number(P),Ye({lensHullPadding:e.lensHullPadding})})}),ve({label:h("reader.lensPatchPadding"),control:_(String(e.lensPatchPadding),[["0.8","0.8x"],["1","1.0x (Default)"],["1.3","1.3x"],["1.6","1.6x"],["2","2.0x"]],P=>{e.lensPatchPadding=Number(P),Ye({lensPatchPadding:e.lensPatchPadding})})}),ve({label:h("reader.lensOutlineScale"),control:_(String(e.lensOutlineScale),[["0","Off (0x)"],["0.5","0.5x (Subtle)"],["1","1.0x (Default)"],["2","2.0x (Bold)"],["3.5","3.5x (Heavy)"]],P=>{e.lensOutlineScale=Number(P),Ye({lensOutlineScale:e.lensOutlineScale}),f()})}),ve({label:h("reader.lensMinReadablePx"),control:_(String(e.lensMinReadablePx),[["0","Off (0px)"],["10","10 px"],["12","12 px (Default)"],["14","14 px"],["16","16 px"],["20","20 px"]],P=>{e.lensMinReadablePx=Number(P),Ye({lensMinReadablePx:e.lensMinReadablePx})})}),ve({label:h("reader.lensFontWeight"),control:_(String(e.lensFontWeight),[["300","300 (Light)"],["400","400 (Regular)"],["500","500 (Medium)"],["600","600 (Semibold)"],["700","700 (Bold)"],["800","800 (Extrabold)"]],P=>{e.lensFontWeight=Number(P),Ye({lensFontWeight:e.lensFontWeight}),f()})}),ve({label:h("reader.lensJpegQuality"),control:_(String(e.lensJpegQuality),[["0.4","0.4 (Fast)"],["0.6","0.6 (Balanced)"],["0.8","0.8 (High)"],["0.95","0.95 (Max)"]],P=>{e.lensJpegQuality=Number(P),Ye({lensJpegQuality:e.lensJpegQuality})})}),ve({label:h("reader.lensMaxSide"),control:_(String(e.lensMaxSide),[["1200","1200 px (Fast)"],["1600","1600 px (Default)"],["2400","2400 px (HD)"],["4000","4000 px (Max)"]],P=>{e.lensMaxSide=Number(P),Ye({lensMaxSide:e.lensMaxSide})})})]),ve({label:h("reader.lensFontFamily"),control:v}),w("div",{className:"ehx-hub-two-col"},[ve({label:h("reader.lensTextColor"),control:y("lensTextColor")}),ve({label:h("reader.lensOutlineColor"),control:y("lensOutlineColor")}),ve({label:h("reader.lensFillColor"),control:y("lensFillColor")})]),w("div",{className:"ehx-hub-mod-right"},[ie({label:h("reader.lensResetDefaults"),variant:"outline",size:"sm",onClick:()=>{Object.assign(e,Wo),Ye({...Wo}),f(),we({title:h("reader.lensResetDefaults"),variant:"success"})}}),b])])]}),ut({title:h("tx.title"),content:[w("div",{className:"ehx-hub-stack"},[w("div",{className:"ehx-hub-two-col"},[ve({label:h("tx.provider"),control:k}),ve({label:h("tx.language"),control:S})]),ve({label:h("tx.fallback"),control:nt({checked:g.fallback,onChange:P=>{g.fallback=P,Jt({fallback:P})}})}),ve({label:h("tx.fallbackOrder"),control:A}),Q,Y,B])]})])}function lC(){const e=Pr()==="favorites";return w("div",{className:"ehx-hub-stack"},[ut({title:h("mod.favorites.export.name"),content:[w("div",{className:"ehx-hub-stack"},[w("p",{className:"ehx-hub-muted",textContent:h("mod.favorites.export.desc")}),e?w("div",{className:"ehx-hub-mod-right"},[ie({label:h("fav.exportBtn"),variant:"default",size:"sm",onClick:()=>{Wf(),$i()}})]):w("p",{className:"ehx-hub-muted",textContent:"Open /favorites.php to launch the exporter."})])]})])}function cC(e){const t=[{value:"general",icon:"settings",label:h("settings.tab.general"),content:()=>eC(e)}];return bn(_r)&&t.push({value:"appearance",icon:"pipette",label:h("settings.tab.appearance"),content:()=>tC()}),bn(If)&&t.push({value:"shell",icon:"panel-left",label:h("settings.tab.shell"),content:()=>nC()}),bn("search.tagSuggest")&&t.push({value:"tagSuggest",icon:"search",label:h("settings.tab.tagSuggest"),content:()=>rC()}),bn("gallery.tracker")&&t.push({value:"tracker",icon:"eye",label:h("settings.tab.tracker"),content:()=>oC()}),bn("gallery.autopager")&&t.push({value:"autopager",icon:"chevrons-up-down",label:h("settings.tab.autopager"),content:()=>aC()}),bn("gallery.enhancer")&&t.push({value:"enhancer",icon:"plus",label:h("settings.tab.enhancer"),content:()=>iC()}),bn(ii)&&t.push({value:"reader",icon:"image",label:h("settings.tab.reader"),content:()=>sC()}),bn("favorites.export")&&t.push({value:"favExport",icon:"copy",label:h("settings.tab.favExport"),content:()=>lC()}),t}function dC(e,t){const n=mt({type:"search",autocomplete:"off"}),r=w("output",{});r.setAttribute("aria-live","polite");const o=ie({label:"↑",variant:"ghost",onClick:()=>u(-1)}),a=ie({label:"↓",variant:"ghost",onClick:()=>u(1)});n.setAttribute("aria-keyshortcuts","Control+K Meta+K");const i=w("div",{className:"ehx-hub-search"},[ct("search"),n,r,o,a]),s=e.element.querySelector(".ehx-ui-dialog__title");s.after(i);let l=[],c=-1;function u(m){if(l[c]?.target.classList.remove("ehx-hub-match"),o.disabled=a.disabled=l.length<2,!l.length){r.textContent=n.value.trim()?"0":"",r.title=n.value.trim()?h("settings.noMatch"):"";return}c=(c+m+l.length)%l.length;const{tab:_,target:x}=l[c];xn?.select(_),r.textContent=`${c+1}/${l.length}`,r.title=x.textContent??"",x.classList.add("ehx-hub-match"),x.scrollIntoView({block:"center",inline:"nearest"})}function d(){if(l[c]?.target.classList.remove("ehx-hub-match"),c=-1,l=[],n.value.trim()&&xn){const m=o_(n.value);for(const _ of t()){if(_.type==="group"||_.type==="separator"||!_.value)continue;const x=xn.panel(_.value);if(!x)continue;const f=x.querySelectorAll(".ehx-ui-sidetabs__title, .ehx-ui-card__title, .ehx-ui-set__label, .ehx-hub-mod-name, .ehx-ui-btn");for(const v of f){if(v.closest('[data-hidden="1"], .ehx-hub-mod-hide-btn')||v.hidden)continue;let y=v.parentElement;for(;y&&y!==x&&!y.hidden&&y.style.display!=="none";)y=y.parentElement;if(y!==x)continue;const b=(v.textContent??"").replace(/ \(\d[^)]*\)$/,"");m(b)&&l.push({tab:_.value,target:v})}}}u(1)}n.addEventListener("input",d),n.addEventListener("keydown",m=>{m.isComposing||(m.key==="Enter"||m.key==="ArrowDown"||m.key==="ArrowUp")&&(m.preventDefault(),u(m.key==="ArrowUp"||m.shiftKey?-1:1))});function p(){s.textContent=h("settings.title"),n.placeholder=h("settings.search"),n.setAttribute("aria-label",n.placeholder),o.title=h("settings.previousMatch"),a.title=h("settings.nextMatch"),o.setAttribute("aria-label",o.title),a.setAttribute("aria-label",a.title),d()}return p(),{refresh:p,field:n}}function Wf(){if(!ar)return;const e=ar;ar=null,xn?.destroy(),xn=null,pa?.(),pa=null,ha?.(),ha=null,ma?.(),ma=null,fa?.(),fa=null,e.close()}function qc(e){St("ehx-settings-hub",e_);const t=e;if(ar){xn?.select(t,!1);return}Us("settings-hub");const n={};let r=[];const o=(p,m)=>{xn?.destroy(),r=cC(n);const x=r.some(v=>v.type!=="group"&&v.type!=="separator"&&v.value===p)?p:"general",f=Ob({items:r,value:x,className:"ehx-hub-sidetabs",ariaLabel:h("settings.title"),variant:"line",collapsible:!0,titles:!0,onChange:()=>m.querySelector(".ehx-ui-sidetabs__panels")?.scrollTo(0,0)});xn=f,m.replaceChildren(f.element)},a=w("div",{className:"ehx-hub-body"});a.tabIndex=-1,o(t,a);const i=Tr({title:h("settings.title"),initialFocus:a,className:"ehx-hub-dialog",content:a,onClose:()=>{ar=null,xn?.destroy(),xn=null,pa?.(),pa=null,ha?.(),ha=null,ma?.(),ma=null,fa?.(),fa=null}});ar=i;const s=dC(i,()=>r),l=p=>{if((p.ctrlKey||p.metaKey)&&!p.shiftKey&&!p.altKey&&p.code==="KeyK"&&p.composedPath().includes(i.element)){p.preventDefault(),s.field.focus(),s.field.select();return}if(p.key==="Escape"&&!p.isComposing&&s.field.value&&p.composedPath().includes(s.field)){p.preventDefault(),s.field.value="",s.refresh();return}(p.key==="Control"||p.ctrlKey)&&a.classList.add("ehx-hub-ctrl-mode")},c=p=>{p.ctrlKey||a.classList.remove("ehx-hub-ctrl-mode")},u=()=>{a.classList.remove("ehx-hub-ctrl-mode")};window.addEventListener("keydown",l,!0),window.addEventListener("keyup",c),window.addEventListener("blur",u),fa=()=>{window.removeEventListener("keydown",l,!0),window.removeEventListener("keyup",c),window.removeEventListener("blur",u),a.classList.remove("ehx-hub-ctrl-mode")};const d=()=>{Bc||!ar||(Bc=!0,queueMicrotask(()=>{if(Bc=!1,!ar)return;const p=xn?.value()||"general";o(p,a),s.refresh()}))};pa=hu(d),ma=ko(d),ha=Ys(()=>n.updateAntibanStatus?.()),i.open()}Fs("settings-hub",Wf);function Hc(){if(Pt()!=="exhentai"||!document.body)return!1;const e=Array.from(document.querySelectorAll("img"));if(e.some(r=>{const o=r.src||"";return o.includes("kokomade")||o.includes("sadpanda")}))return!0;const t=(document.body.innerText||"").trim();return!!!document.querySelector("#nb, #toppane, .ido, #gdt, .itg, #i1")&&t.length===0&&e.length<=1}function uC(){return Pt()==="forums"?(document.body?.innerHTML||"").includes("Welcome Guest"):location.pathname.includes("/bounce_login.php")}function pC(e,t){if(Pt()==="exhentai"){if(Hc())return"sad_panda";if(!((Yt(t.ipb_member_id)||Yt(e.ipb_member_id))&&(Xt(t.ipb_pass_hash)||Xt(e.ipb_pass_hash))))return"missing_credentials";const o=(t.igneous??"").toLowerCase();if(o==="mystery"||o==="deleted"){if(!Gt(e.igneous))return"igneous_mystery"}else if(!o&&!Gt(e.igneous))return"missing_igneous"}return uC()?"unauthenticated_page":null}let jn=null,Kf=null;async function Vf(){let e=nr();const t=await Xk(),n=Pt(),r=[];if(e.autoSyncEH&&(n==="ehentai"||n==="forums")){const o={};Yt(t.ipb_member_id)&&t.ipb_member_id!==e.ipb_member_id&&(o.ipb_member_id=t.ipb_member_id),Xt(t.ipb_pass_hash)&&t.ipb_pass_hash!==e.ipb_pass_hash&&(o.ipb_pass_hash=t.ipb_pass_hash),Object.keys(o).length>0&&(e=ao(o)),Yt(e.ipb_member_id)&&io("ipb_member_id",e.ipb_member_id,".exhentai.org"),Xt(e.ipb_pass_hash)&&io("ipb_pass_hash",e.ipb_pass_hash,".exhentai.org")}if(n==="exhentai"){if(e.syncFromExHentai){const s={};Yt(t.ipb_member_id)&&t.ipb_member_id!==e.ipb_member_id&&(s.ipb_member_id=t.ipb_member_id),Xt(t.ipb_pass_hash)&&t.ipb_pass_hash!==e.ipb_pass_hash&&(s.ipb_pass_hash=t.ipb_pass_hash),Object.keys(s).length>0&&(e=ao(s))}const o=[],a=t.igneous;Gt(a)?a!==e.igneous&&(e=ao({igneous:a})):Gt(e.igneous)&&o.push(io("igneous",e.igneous,".exhentai.org").then(s=>({key:"igneous",ok:s})));for(const s of["ipb_member_id","ipb_pass_hash","nw","datatags"]){const l=e[s];!l||t[s]===l||s==="ipb_member_id"&&!Yt(l)||s==="ipb_pass_hash"&&!Xt(l)||o.push(io(s,l,".exhentai.org").then(c=>({key:s,ok:c})))}const i=await Promise.all(o);for(const s of i)s.ok&&r.push(s.key)}return{restoredKeys:r,currentCookies:t}}function Gf(){return jn}const hC=[{id:"auth",name:()=>h("auth.moduleName"),description:()=>h("auth.moduleDesc"),pages:"any",defaultEnabled:!0,locked:!0,persistent:!0,early(){Kf=Vf()},mount(){!Wc()&&!jn&&(jn=i2()),(Kf??Vf()).then(async({restoredKeys:n,currentCookies:r})=>{const o=nr(),a=Pt(),i=Zk();if(i&&(a==="forums"||a==="ehentai")&&Yt(r.ipb_member_id)&&Xt(r.ipb_pass_hash)){const c=r.ipb_member_id,u=r.ipb_pass_hash,d=await Um(c,u),p={ipb_member_id:c,ipb_pass_hash:u};d&&Gt(d)&&(p.igneous=d);const m=ao(p);await so(m),pc(null),location.href=i;return}if(n.some(Yk)&&o.autoReload&&Hc()&&!r2()){o2(),location.reload();return}Hc()||sessionStorage.removeItem("ehx_auth_reloaded");const l=pC(o,r);fc(l!==null&&a==="exhentai"),jn?.setWarning(l),l&&o.autoOpenOnFail&&!n2()&&jn?.open(l),Hs(!1).then(c=>{c&&jn?.setUpdateInfo(c)})})},menuCommands(){const e=Pt()==="exhentai";return[{id:"auth.open",label:()=>h("menu.open"),action:()=>jn?.open()},{id:"core.settings",label:()=>h("menu.settings"),action:()=>qc("appearance")},{id:"auth.restore",label:()=>h("menu.restore"),action:async()=>{await so(nr()),oa(),location.reload()}},{id:"auth.copy",label:()=>h("menu.copyJson"),action:()=>{Qt(Fm(nr())),we({title:h("common.copied"),variant:"success"})}},{id:"auth.switchSite",label:()=>h(e?"menu.toEH":"menu.toEx"),action:()=>{const t=e?"e-hentai.org":"exhentai.org";location.href=`https://${t}${location.pathname}${location.search}${location.hash}`}},{id:"auth.checkUpdates",label:()=>h("menu.checkUpdates"),action:async()=>{const t=await Hs(!0);jn?.setUpdateInfo(t),t?.hasUpdate?jn?.open():we(t?{title:`${h("common.upToDate")}: v${t.currentVersion}`,variant:"success"}:{title:h("common.updateFailed"),variant:"destructive"})}}]}},yS,Wk,$S,JS,y2,HP,vS,fS];function mC(){Ub(),Kb(hC),Gb(),ko(()=>{Da(),Gf()?.rerender()});const e=()=>{Os(),Da(),Ya()};document.readyState==="loading"?document.addEventListener("DOMContentLoaded",e,{once:!0}):e()}mC()})();

  } catch (error) {
    console.error("[ExDeck] failed to start", error);
  }
})();
