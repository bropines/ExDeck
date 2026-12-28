// ==UserScript==
// @name         ExDeck
// @namespace    https://github.com/bropines/exhentai-auth-userscript
// @version      2.3.0
// @description  ExDeck — modular ExHentai / E-Hentai suite: auth & cookie guard, shadcn/ui theme, tag autocomplete & chips, visited tracker & regex filters, infinite scroll & perks, page enhancer, and favorites export.
// @author       bropines
// @homepageURL  https://github.com/bropines/ExDeck
// @supportURL   https://github.com/bropines/ExDeck/issues
// @updateURL    https://github.com/bropines/ExDeck/releases/latest/download/exdeck.user.js
// @downloadURL  https://github.com/bropines/ExDeck/releases/latest/download/exdeck.user.js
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
// @connect      nhentai.net
// @connect      nyaa.si
// @connect      sukebei.nyaa.si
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
(function(){"use strict";function Nd(){return typeof GM_cookie<"u"&&typeof GM_cookie.list=="function"&&typeof GM_cookie.set=="function"}function za(e,t){try{return typeof GM_getValue!="function"?t:GM_getValue(e,t)}catch{return t}}function Mr(e,t){try{typeof GM_setValue=="function"&&GM_setValue(e,t)}catch{}}function Wt(e){try{if(typeof GM_setClipboard=="function")return GM_setClipboard(e),!0}catch{}return!1}function ms(e){return new Promise(t=>{if(!Nd()||!GM_cookie){t(null);return}try{GM_cookie.list(e,(n,r)=>{if(r||!Array.isArray(n)){t(null);return}t(n)})}catch{t(null)}})}function Fg(e){return new Promise(t=>{if(!Nd()||!GM_cookie){t(!1);return}try{GM_cookie.set(e,n=>t(!n))}catch{t(!1)}})}function cn(e){return new Promise((t,n)=>{if(typeof GM_xmlhttpRequest!="function"){n(new Error("GM_xmlhttpRequest unavailable"));return}GM_xmlhttpRequest({withCredentials:!0,timeout:15e3,...e,onload:r=>t(r),onerror:()=>n(new Error("Network request failed")),ontimeout:()=>n(new Error("Request timed out"))})})}function jg(e,t){try{if(typeof GM_registerMenuCommand=="function")return GM_registerMenuCommand(e,t)}catch{}return null}function Wg(e){if(e!==null)try{typeof GM_unregisterMenuCommand=="function"&&GM_unregisterMenuCommand(e)}catch{}}function zd(e,t){console.warn(`[EHX:${e}] ${t}`)}function Kg(e,t,n){n!==void 0?console.error(`[EHX:${e}] ${t}`,n):console.error(`[EHX:${e}] ${t}`)}function kt(e=location.hostname){const t=e.toLowerCase();return t==="exhentai.org"||t.endsWith(".exhentai.org")?"exhentai":t==="forums.e-hentai.org"?"forums":t==="e-hentai.org"||t.endsWith(".e-hentai.org")?"ehentai":"other"}const Vg=["/home.php","/stats.php","/hentaiathome.php","/bitcoin.php","/hathperks.php","/exchange.php","/logs.php","/bounty.php","/news.php"],Gg=new Set(["/doujinshi","/manga","/artistcg","/gamecg","/western","/non-h","/imageset","/cosplay","/asianporn","/misc"]);function $r(e=location){const t=kt(e.hostname),n=e.pathname;if(n.includes("/bounce_login.php"))return"bounceLogin";if(n.startsWith("/uconfig.php"))return"uconfig";if(n.startsWith("/mytags"))return"mytags";if(n.startsWith("/favorites.php"))return"favorites";if(n.startsWith("/torrents.php")||n.startsWith("/gallerytorrents.php"))return"torrents";if(n.startsWith("/toplist.php"))return"toplist";if(Vg.some(r=>n.startsWith(r)))return"ehPage";if(t==="forums")return/[?&]act=Login/i.test(e.search)?"forumLogin":"forum";if(t==="exhentai"||t==="ehentai"){if(/^\/g\/\d+\/[a-f0-9]+/i.test(n))return"galleryDetail";if(/^\/s\/[a-f0-9]+\/\d+-\d+/i.test(n))return"reader";if(/^\/mpv\/\d+\/[a-f0-9]+/i.test(n))return"mpv";if(n==="/"||n==="/watched"||n==="/popular"||Gg.has(n.toLowerCase())||n.startsWith("/tag/")||n.startsWith("/uploader/"))return"galleryList"}return"other"}function Id(e=document){return e.querySelector("div.itg.gld")?"t":e.querySelector("table.itg.glte")?"e":e.querySelector("table.itg.gltc")?"l":e.querySelector("table.itg.gltm")?e.querySelector('.searchnav select option[selected], [onchange*="inline_set=dm_"] option:checked')?.value==="p"?"p":"m":null}function Rd(e=location){return/^\/(?:gallerypopups|gallerytorrents|archiver)\.php$/i.test(e.pathname)}function Dd(e){return e==="galleryList"||e==="favorites"}function Od(e){try{const t=new URL(e);if(t.protocol!=="https:")return!1;const n=kt(t.hostname);return n==="exhentai"||n==="ehentai"||n==="forums"}catch{return!1}}const fs=new Set;function $t(e,t){const n=za(e,void 0);if(n==null)return t;if(typeof n=="string"&&typeof t!="string")try{return JSON.parse(n)}catch{return t}return n}function vt(e,t){Mr(e,t===null||typeof t=="string"||typeof t=="number"||typeof t=="boolean"?t:JSON.stringify(t));for(const r of fs)try{r(e,t)}catch{}}function Yg(e){return fs.add(e),()=>fs.delete(e)}function Nt(e,t,n){return $t(`mod.${e}.${t}`,n)}function Dt(e,t,n){vt(`mod.${e}.${t}`,n)}function Ia(e,t){const n=$t(`mod.${e}.state`,{});return{...t,...n&&typeof n=="object"?n:{}}}function gs(e,t,n){const r={...Ia(e,t),...n};return vt(`mod.${e}.state`,r),r}const Xg={close:"Close",dismiss:"Dismiss",notifications:"Notifications",search:"Search",noResults:"Nothing found",colorShade:"Shade",colorHue:"Hue",colorPick:"Pick from the screen",preview:"Preview",viewer:"Image viewer",previous:"Previous image",next:"Next image",imageFailed:"The image did not load",expand:"Show labels",collapse:"Icons only",sections:"Sections"};let I="uik";const Ra={prefix:I,strings:{},icons:null,root:null,container:null,followFullscreen:!0,hostZIndex:2147483e3},Jg=/^[a-z][a-z0-9]*$/;function Zg(e){if(e.prefix!==void 0){if(!Jg.test(e.prefix))throw new Error(`pinus-ui-kit: bad prefix "${e.prefix}"`);I=e.prefix}Object.assign(Ra,e,{prefix:I,strings:{...Ra.strings,...e.strings??{}}})}function Nr(){return Ra}function Et(e){return e==null?"":typeof e=="function"?e():e}function dn(e){return Et(Ra.strings[e]??Xg[e])}const Qg="__P__",ex=e=>e.startsWith("--")?e:e.replace(/[A-Z]/g,t=>`-${t.toLowerCase()}`);function Bd(e,t,n){let r=`${n}${e} {
`;for(const[o,a]of Object.entries(t))r+=`${n}  ${ex(o)}: ${a};
`;return`${r}${n}}
`}function Be(e){let t="";for(const[n,r]of Object.entries(e))if(n.startsWith("@media")||n.startsWith("@supports")||n.startsWith("@keyframes")||n.startsWith("@container")){t+=`${n} {
`;for(const[o,a]of Object.entries(r))t+=Bd(o,a,"  ");t+=`}
`}else t+=Bd(n,r,"");return t}function xs(e,t){return e.split(Qg).join(t)}const tx=e=>/HTML$/.test(e);function qd(e,t){for(const n of t)n==null||n===!1||n===""||e.appendChild(typeof n=="string"?document.createTextNode(n):n)}function _(e,t={},n=[]){const r=document.createElement(e);for(const[o,a]of Object.entries(t))if(a!==void 0){if(tx(o))throw new Error(`pinus-ui-kit: el() does not take ${o}`);if(o==="style"&&typeof a=="object"&&a!==null)Object.assign(r.style,a);else if(o==="dataset"&&typeof a=="object"&&a!==null)for(const[i,s]of Object.entries(a))r.dataset[i]=String(s);else o.startsWith("on")&&typeof a=="function"?r.addEventListener(o.slice(2).toLowerCase(),a):r[o]=a}return qd(r,n),r}const nx="http://www.w3.org/2000/svg";function mt(e,t={},n=[]){const r=document.createElementNS(nx,e);for(const[o,a]of Object.entries(t))if(a!==void 0){if(o==="style")throw new Error("pinus-ui-kit: svgEl() does not take a style attribute");r.setAttribute(o,String(a))}return qd(r,n),r}const zr=e=>!!e&&e.nodeType===1;function Hd(e,t){return zr(e)&&e.localName===t}const We=e=>["path",{d:e}],rx={x:[We("M18 6 6 18"),We("m6 6 12 12")],check:[We("M20 6 9 17l-5-5")],"chevron-down":[We("m6 9 6 6 6-6")],"chevron-up":[We("m18 15-6-6-6 6")],"chevron-left":[We("m15 18-6-6 6-6")],"chevron-right":[We("m9 18 6-6-6-6")],"chevrons-up-down":[We("m7 15 5 5 5-5"),We("m7 9 5-5 5 5")],search:[["circle",{cx:11,cy:11,r:8}],We("m21 21-4.3-4.3")],"loader-circle":[We("M21 12a9 9 0 1 1-6.219-8.56")],"circle-x":[["circle",{cx:12,cy:12,r:10}],We("m15 9-6 6"),We("m9 9 6 6")],"triangle-alert":[We("m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3"),We("M12 9v4"),We("M12 17h.01")],info:[["circle",{cx:12,cy:12,r:10}],We("M12 16v-4"),We("M12 8h.01")],pipette:[We("m2 22 1-1h3l9-9"),We("M3 21v-3l9-9"),We("m15 6 3.4-3.4a2.1 2.1 0 1 1 3 3L18 9l.4.4a2.1 2.1 0 1 1-3 3l-3.8-3.8a2.1 2.1 0 1 1 3-3l.4.4Z")],copy:[["rect",{width:14,height:14,x:8,y:8,rx:2,ry:2}],We("M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2")],plus:[We("M5 12h14"),We("M12 5v14")],minus:[We("M5 12h14")],eye:[We("M2.062 12.348a1 1 0 0 1 0-.696 10.75 10.75 0 0 1 19.876 0 1 1 0 0 1 0 .696 10.75 10.75 0 0 1-19.876 0"),["circle",{cx:12,cy:12,r:3}]],menu:[We("M4 12h16"),We("M4 6h16"),We("M4 18h16")],"panel-left":[["rect",{width:18,height:18,x:3,y:3,rx:2}],We("M9 3v18")],image:[["rect",{width:18,height:18,x:3,y:3,rx:2,ry:2}],["circle",{cx:9,cy:9,r:2}],We("m21 15-3.086-3.086a2 2 0 0 0-2.828 0L6 21")],settings:[We("M12.22 2h-.44a2 2 0 0 0-2 2v.18a2 2 0 0 1-1 1.73l-.43.25a2 2 0 0 1-2 0l-.15-.08a2 2 0 0 0-2.73.73l-.22.38a2 2 0 0 0 .73 2.73l.15.1a2 2 0 0 1 1 1.72v.51a2 2 0 0 1-1 1.74l-.15.09a2 2 0 0 0-.73 2.73l.22.38a2 2 0 0 0 2.73.73l.15-.08a2 2 0 0 1 2 0l.43.25a2 2 0 0 1 1 1.73V20a2 2 0 0 0 2 2h.44a2 2 0 0 0 2-2v-.18a2 2 0 0 1 1-1.73l.43-.25a2 2 0 0 1 2 0l.15.08a2 2 0 0 0 2.73-.73l.22-.39a2 2 0 0 0-.73-2.73l-.15-.08a2 2 0 0 1-1-1.74v-.5a2 2 0 0 1 1-1.74l.15-.09a2 2 0 0 0 .73-2.73l-.22-.38a2 2 0 0 0-2.73-.73l-.15.08a2 2 0 0 1-2 0l-.43-.25a2 2 0 0 1-1-1.73V4a2 2 0 0 0-2-2z"),["circle",{cx:12,cy:12,r:3}]]};function Ud(e,t){const n=rx[e];if(!n)return null;const r=mt("svg",{class:t,xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor","stroke-width":2,"stroke-linecap":"round","stroke-linejoin":"round","aria-hidden":"true"});for(const[o,a]of n)r.appendChild(mt(o,a));return r}function ox(e,t){for(const n of t.split(/\s+/))n&&e.classList.add(n)}function ut(e,t){const n=[`${I}-ui-icon`,t].filter(Boolean).join(" "),r=Nr().icons?.(e,n);return r?(ox(r,n),r):Ud(e,n)??mt("svg",{class:n,viewBox:"0 0 24 24","aria-hidden":"true"})}function Ie(e,t,n){return{id:e,order:t,css:n}}const bs=new Map,_s=new Map,vs=new Set;let ax=1e4;function Fd(){vs.forEach(e=>e.update())}function Ge(...e){let t=!1;for(const n of e)bs.has(n.id)||(bs.set(n.id,n),t=!0);t&&Fd()}function ix(e,t){const n=_s.get(e);n?.css!==t&&(_s.set(e,{id:e,order:n?.order??ax++,css:t}),Fd())}function jd(){const e=[...bs.values()].sort((n,r)=>n.order-r.order).map(n=>n.css),t=[..._s.values()].sort((n,r)=>n.order-r.order).map(n=>n.css);return xs([...e,...t].join(`
`),I)}function Wd(e){return vs.add(e),e.update(),()=>vs.delete(e)}function Xe(...e){return e.filter(Boolean).join(" ")}let sx=0;function un(e="ui"){return`${e}-${++sx}`}function ko(e){const t=typeof e=="function"?e():e;return Array.isArray(t)?t:[t]}function lx(e){return ko(e).filter(t=>!!t)}function ys(){let e=document.activeElement;for(;e?.shadowRoot?.activeElement;)e=e.shadowRoot.activeElement;return e}function cx(){return typeof window.matchMedia=="function"&&window.matchMedia("(prefers-reduced-motion: reduce)").matches}function dx(e){const t=[];let n=0,r=0;for(let o=0;o<e.length;o++){const a=e[o];a==="("?n++:a===")"?n--:a===","&&n===0&&(t.push(e.slice(r,o).trim()),r=o+1)}return t.push(e.slice(r).trim()),t}function ux(e,t=I){const n=`.${t}-ui-`,r=xs(":is(.__P__-scope, .__P__-scope *)",t);return e.replace(/([^{};]+)\{/g,(o,a)=>{const i=/^(\s*)([\s\S]*?)(\s*)$/.exec(a),s=i?.[1]??"",l=i?.[2]??"",c=i?.[3]??"";if(!l||l.startsWith("@")||!l.includes(n))return o;const u=dx(l).map(d=>d.startsWith(n)?d.replace(/^\.[\w-]+/,p=>p+r):d);return`${s}${u.join(", ")}${c}{`})}const Ln=(e,t,n=2)=>`url("data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="${t}" stroke-width="${n}" stroke-linecap="round" stroke-linejoin="round">${e}</svg>`)}")`,ws='<path d="m6 9 6 6 6-6"/>',ks='<path d="M20 6 9 17l-5-5"/>',Ps='<path d="M5 12h14"/>',Kd="Inter, ui-sans-serif, system-ui, -apple-system, 'Segoe UI', Roboto, 'Helvetica Neue', Arial, 'Noto Sans', sans-serif",Da={"--__P__-background":"#09090b","--__P__-foreground":"#fafafa","--__P__-card":"#09090b","--__P__-card-foreground":"#fafafa","--__P__-popover":"#09090b","--__P__-popover-foreground":"#fafafa","--__P__-primary":"#fafafa","--__P__-primary-foreground":"#18181b","--__P__-secondary":"#27272a","--__P__-secondary-foreground":"#fafafa","--__P__-muted":"#27272a","--__P__-muted-foreground":"#a1a1aa","--__P__-accent":"#27272a","--__P__-accent-foreground":"#fafafa","--__P__-destructive":"#7f1d1d","--__P__-destructive-foreground":"#fafafa","--__P__-danger":"#f87171","--__P__-success":"#22c55e","--__P__-warning":"#f59e0b","--__P__-border":"#27272a","--__P__-input":"#27272a","--__P__-ring":"#d4d4d8","--__P__-overlay":"rgba(0, 0, 0, 0.8)","--__P__-shadow":"0 10px 15px -3px rgba(0,0,0,0.4), 0 4px 6px -4px rgba(0,0,0,0.4)","--__P__-chevron":Ln(ws,"#a1a1aa"),"--__P__-check":Ln(ks,"#18181b",3),"--__P__-dash":Ln(Ps,"#18181b",3),colorScheme:"dark"},Ss={"--__P__-background":"#ffffff","--__P__-foreground":"#09090b","--__P__-card":"#ffffff","--__P__-card-foreground":"#09090b","--__P__-popover":"#ffffff","--__P__-popover-foreground":"#09090b","--__P__-primary":"#18181b","--__P__-primary-foreground":"#fafafa","--__P__-secondary":"#f4f4f5","--__P__-secondary-foreground":"#18181b","--__P__-muted":"#f4f4f5","--__P__-muted-foreground":"#71717a","--__P__-accent":"#f4f4f5","--__P__-accent-foreground":"#18181b","--__P__-destructive":"#ef4444","--__P__-destructive-foreground":"#fafafa","--__P__-danger":"#dc2626","--__P__-success":"#16a34a","--__P__-warning":"#d97706","--__P__-border":"#e4e4e7","--__P__-input":"#e4e4e7","--__P__-ring":"#18181b","--__P__-overlay":"rgba(0, 0, 0, 0.5)","--__P__-shadow":"0 10px 15px -3px rgba(0,0,0,0.1), 0 4px 6px -4px rgba(0,0,0,0.1)","--__P__-chevron":Ln(ws,"#71717a"),"--__P__-check":Ln(ks,"#fafafa",3),"--__P__-dash":Ln(Ps,"#fafafa",3),colorScheme:"light"},Vd=(e,t)=>{const n={};for(const[r,o]of Object.entries(e))r.startsWith("--")&&(n[xs(r,t)]=o);return n};function px(e,t=I){return Vd(e==="light"?Ss:Da,t)}const hx=Kd;function mx(e,t,n=I){return Vd({"--__P__-chevron":Ln(ws,t),"--__P__-check":Ln(ks,e,3),"--__P__-dash":Ln(Ps,e,3)},n)}const fx=Ie("token",10,Be({":host, .__P__-scope, .__P__-tokens":{...Da,"--__P__-radius":"8px","--__P__-font":Kd},':host([data-theme="light"]), :is(.__P__-scope, .__P__-tokens):is([data-theme="light"], .__P__-theme-light)':Ss,':is(.__P__-scope, .__P__-tokens):is([data-theme="dark"], .__P__-theme-dark)':Da})),gx=Ie("theme-extra",15,Be({':host([data-theme="dark"])':Da,"@media (prefers-color-scheme: light)":{':host([data-theme="system"]), :is(.__P__-scope, .__P__-tokens)[data-theme="system"]':Ss}})),pt=e=>`:host ${e}, .__P__-scope ${e}`,Gd=`${pt("*")}, ${pt("*::before")}, ${pt("*::after")}`,xx=Ie("base",20,Be({":host":{all:"initial"},":host, .__P__-scope":{fontFamily:"var(--__P__-font)",fontSize:"14px",fontWeight:400,lineHeight:1.5,letterSpacing:"normal",textAlign:"left",textTransform:"none",color:"var(--__P__-foreground)",WebkitFontSmoothing:"antialiased",MozOsxFontSmoothing:"grayscale"},[Gd]:{boxSizing:"border-box",borderWidth:0,borderStyle:"solid",borderColor:"var(--__P__-border)"},[pt("*")]:{scrollbarWidth:"thin",scrollbarColor:"var(--__P__-border) transparent"},[pt("*::-webkit-scrollbar")]:{width:"10px",height:"10px"},[pt("*::-webkit-scrollbar-track")]:{background:"transparent"},[pt("*::-webkit-scrollbar-button")]:{display:"none"},[pt("*::-webkit-scrollbar-thumb")]:{background:"var(--__P__-border)",borderRadius:"9999px",border:"3px solid transparent",backgroundClip:"padding-box"},[pt("*::-webkit-scrollbar-thumb:hover")]:{backgroundColor:"var(--__P__-muted-foreground)"},[pt(":where(button, input, select, textarea)")]:{font:"inherit",color:"inherit",letterSpacing:"inherit",textTransform:"none",textShadow:"none",boxShadow:"none",margin:0,padding:0,background:"transparent",minWidth:0,minHeight:0,maxWidth:"none",float:"none"},[pt(":where(button)")]:{cursor:"pointer",lineHeight:"inherit"},[pt(":where(h1, h2, h3, h4, h5, h6, p, ul, ol, figure)")]:{margin:0,padding:0,font:"inherit"},[pt(":where(a)")]:{color:"inherit",textDecoration:"inherit"},[pt(":focus-visible")]:{outline:"2px solid var(--__P__-ring)",outlineOffset:"2px"},[pt(":focus:not(:focus-visible)")]:{outline:"none"},[pt("svg.__P__-ui-icon")]:{display:"inline-block",width:"16px",height:"16px",flexShrink:0,fill:"none",stroke:"currentColor",pointerEvents:"none"},[pt(".__P__-ui-spin")]:{animation:"__P__-ui-spin 1s linear infinite"},[pt(".__P__-ui-sr-only")]:{position:"absolute",width:"1px",height:"1px",padding:0,margin:"-1px",overflow:"hidden",clip:"rect(0, 0, 0, 0)",whiteSpace:"nowrap"},[pt(".__P__-ui-muted")]:{color:"var(--__P__-muted-foreground)"},[pt(".__P__-ui-stack")]:{display:"flex",flexDirection:"column",gap:"16px"},[pt(".__P__-ui-row")]:{display:"flex",alignItems:"center",flexWrap:"wrap",gap:"8px"},"@keyframes __P__-ui-spin":{to:{transform:"rotate(360deg)"}},"@keyframes __P__-ui-fade-in":{from:{opacity:0},to:{opacity:1}},"@keyframes __P__-ui-pop-in":{from:{opacity:0,transform:"scale(0.96)"},to:{opacity:1,transform:"scale(1)"}},"@keyframes __P__-ui-slide-up":{from:{opacity:0,transform:"translateY(16px)"},to:{opacity:1,transform:"translateY(0)"}},"@media (prefers-reduced-motion: reduce)":{[Gd]:{animationDuration:"0.01ms !important",transitionDuration:"0.01ms !important"}}})),Yd=[Ie("viewport",0,`:host, :root { --__P__-vh: 1vh; }
@supports (height: 1dvh) {
  :host, :root { --__P__-vh: 1dvh; }
}
`),fx,gx,xx],Cs=(e,t)=>`color-mix(in srgb, var(${e}) ${t}%, transparent)`,Xd=Ie("button",100,Be({".__P__-ui-btn":{display:"inline-flex",alignItems:"center",justifyContent:"center",gap:"8px",height:"36px",padding:"0 16px",borderRadius:"calc(var(--__P__-radius) - 2px)",border:"1px solid transparent",fontSize:"14px",fontWeight:500,lineHeight:1,whiteSpace:"nowrap",textDecoration:"none",userSelect:"none",cursor:"pointer",transition:"background-color 0.15s, color 0.15s, border-color 0.15s, opacity 0.15s"},'.__P__-ui-btn:disabled, .__P__-ui-btn[aria-disabled="true"]':{opacity:.5,pointerEvents:"none"},".__P__-ui-btn[data-loading]":{opacity:.7},".__P__-ui-btn--default":{background:"var(--__P__-primary)",color:"var(--__P__-primary-foreground)",boxShadow:"0 1px 2px rgba(0,0,0,0.1)"},".__P__-ui-btn--default:hover":{background:Cs("--__P__-primary",90)},".__P__-ui-btn--secondary":{background:"var(--__P__-secondary)",color:"var(--__P__-secondary-foreground)"},".__P__-ui-btn--secondary:hover":{background:Cs("--__P__-secondary",80)},".__P__-ui-btn--outline":{background:"var(--__P__-background)",color:"var(--__P__-foreground)",borderColor:"var(--__P__-input)",boxShadow:"0 1px 2px rgba(0,0,0,0.05)"},".__P__-ui-btn--outline:hover, .__P__-ui-btn--ghost:hover":{background:"var(--__P__-accent)",color:"var(--__P__-accent-foreground)"},".__P__-ui-btn--ghost":{background:"transparent",color:"var(--__P__-foreground)"},".__P__-ui-btn--destructive":{background:"var(--__P__-destructive)",color:"var(--__P__-destructive-foreground)"},".__P__-ui-btn--destructive:hover":{background:Cs("--__P__-destructive",90)},".__P__-ui-btn--link":{background:"transparent",color:"var(--__P__-primary)",textUnderlineOffset:"4px",padding:"0 4px"},".__P__-ui-btn--link:hover":{textDecoration:"underline"},".__P__-ui-btn--size-sm":{height:"32px",padding:"0 12px",fontSize:"13px",gap:"6px"},".__P__-ui-btn--size-lg":{height:"40px",padding:"0 32px"},".__P__-ui-btn--size-icon":{width:"36px",padding:0},".__P__-ui-btn__spinner + .__P__-ui-icon":{display:"none"}})),Es={display:"flex",width:"100%",height:"36px",padding:"4px 12px",border:"1px solid var(--__P__-input)",borderRadius:"calc(var(--__P__-radius) - 2px)",background:"transparent",color:"var(--__P__-foreground)",fontSize:"14px",lineHeight:"20px",boxShadow:"0 1px 2px rgba(0,0,0,0.05)",outline:"none",transition:"border-color 0.15s, box-shadow 0.15s"},As=e=>({[`${e}::placeholder`]:{color:"var(--__P__-muted-foreground)",opacity:1},[`${e}:focus-visible`]:{outline:"none",borderColor:"var(--__P__-ring)",boxShadow:"0 0 0 1px var(--__P__-ring)"},[`${e}:disabled`]:{cursor:"not-allowed",opacity:.5},[`${e}[aria-invalid="true"]`]:{borderColor:"var(--__P__-danger)"},[`${e}[aria-invalid="true"]:focus-visible`]:{boxShadow:"0 0 0 1px var(--__P__-danger)"}}),Ls=Ie("input",110,Be({".__P__-ui-input":Es,...As(".__P__-ui-input"),'.__P__-ui-input[type="file"]':{padding:"6px 12px",fontSize:"13px"},".__P__-ui-input::file-selector-button":{border:0,background:"transparent",color:"var(--__P__-foreground)",fontWeight:500,marginRight:"8px"}})),bx=Ie("textarea",120,Be({".__P__-ui-textarea":{...Es,height:"auto",minHeight:"60px",padding:"8px 12px",resize:"vertical",fontFamily:"inherit"},...As(".__P__-ui-textarea")})),_x=Ie("select",130,Be({".__P__-ui-select":{...Es,appearance:"none",WebkitAppearance:"none",paddingRight:"32px",backgroundImage:"var(--__P__-chevron)",backgroundRepeat:"no-repeat",backgroundPosition:"right 10px center",backgroundSize:"16px",cursor:"pointer",textOverflow:"ellipsis",whiteSpace:"nowrap",overflow:"hidden",minWidth:0},...As(".__P__-ui-select"),".__P__-ui-select option":{background:"var(--__P__-popover)",color:"var(--__P__-popover-foreground)"},"@supports (appearance: base-select)":{".__P__-ui-select, .__P__-ui-select::picker(select)":{appearance:"base-select"},".__P__-ui-select":{display:"flex",alignItems:"center"},".__P__-ui-select selectedcontent, .__P__-ui-select > button":{display:"block",minWidth:0,overflow:"hidden",textOverflow:"ellipsis",whiteSpace:"nowrap"},".__P__-ui-select::picker-icon":{display:"none"},".__P__-ui-select::picker(select)":{marginBlock:"4px",padding:"4px",border:"1px solid var(--__P__-border)",borderRadius:"var(--__P__-radius)",background:"var(--__P__-popover)",color:"var(--__P__-popover-foreground)",boxShadow:"var(--__P__-shadow)",maxHeight:"min(320px, calc(60 * var(--__P__-vh, 1vh)))",overflowY:"auto",scrollbarWidth:"thin"},".__P__-ui-select option":{display:"flex",alignItems:"center",gap:"8px",minHeight:"32px",padding:"6px 8px",borderRadius:"calc(var(--__P__-radius) - 2px)",background:"transparent",fontSize:"14px",cursor:"pointer"},".__P__-ui-select option:is(:hover, :focus-visible)":{background:"var(--__P__-accent)",color:"var(--__P__-accent-foreground)",outline:"none"},".__P__-ui-select option:checked":{fontWeight:500},".__P__-ui-select option::checkmark":{order:1,marginLeft:"auto",color:"var(--__P__-primary)"},".__P__-ui-select option:disabled":{opacity:.5,cursor:"default"}}})),vx=Ie("switch",150,Be({".__P__-ui-switch":{display:"inline-flex",alignItems:"center",flexShrink:0,width:"36px",height:"20px",border:"2px solid transparent",borderRadius:"9999px",background:"var(--__P__-input)",boxShadow:"0 1px 2px rgba(0,0,0,0.05)",cursor:"pointer",transition:"background-color 0.15s"},'.__P__-ui-switch[aria-checked="true"]':{background:"var(--__P__-primary)"},".__P__-ui-switch:disabled":{cursor:"not-allowed",opacity:.5},".__P__-ui-switch__thumb":{display:"block",width:"16px",height:"16px",borderRadius:"9999px",background:"var(--__P__-background)",boxShadow:"0 1px 3px rgba(0,0,0,0.3)",pointerEvents:"none",transition:"transform 0.15s"},'.__P__-ui-switch[aria-checked="true"] .__P__-ui-switch__thumb':{transform:"translateX(16px)"}})),Jd={height:"6px",borderRadius:"9999px",background:"linear-gradient(to right, var(--__P__-primary) var(--__P__-ui-fill, 0%), var(--__P__-secondary) var(--__P__-ui-fill, 0%))"},Zd={width:"16px",height:"16px",border:"1px solid var(--__P__-primary)",borderRadius:"9999px",background:"var(--__P__-background)",boxShadow:"0 1px 3px rgba(0,0,0,0.3)",cursor:"pointer"},yx=Ie("slider",160,Be({".__P__-ui-slider":{display:"flex",alignItems:"center",gap:"12px",width:"100%"},".__P__-ui-slider__input":{appearance:"none",WebkitAppearance:"none",flex:1,width:"100%",height:"16px",margin:0,background:"transparent",cursor:"pointer"},".__P__-ui-slider__input:disabled":{opacity:.5,cursor:"not-allowed"},".__P__-ui-slider__input::-webkit-slider-runnable-track":Jd,".__P__-ui-slider__input::-webkit-slider-thumb":{...Zd,WebkitAppearance:"none",marginTop:"-5px"},".__P__-ui-slider__input::-moz-range-track":Jd,".__P__-ui-slider__input::-moz-range-thumb":Zd,".__P__-ui-slider__value":{minWidth:"36px",textAlign:"right",fontSize:"13px",fontVariantNumeric:"tabular-nums",color:"var(--__P__-muted-foreground)"}})),Qd=Ie("field",170,Be({".__P__-ui-label":{display:"inline-block",fontSize:"14px",fontWeight:500,lineHeight:1,color:"var(--__P__-foreground)",cursor:"default"},".__P__-ui-label[for]":{cursor:"pointer"},".__P__-ui-label__required":{color:"var(--__P__-danger)"},".__P__-ui-field":{display:"flex",flexDirection:"column",gap:"8px"},".__P__-ui-field--horizontal":{flexDirection:"row",alignItems:"flex-start",gap:"12px"},".__P__-ui-field--horizontal > .__P__-ui-checkbox":{marginTop:"1px"},".__P__-ui-field__text":{display:"flex",flexDirection:"column",gap:"6px",minWidth:0,paddingTop:"1px"},".__P__-ui-field__description":{fontSize:"13px",lineHeight:1.4,color:"var(--__P__-muted-foreground)"},".__P__-ui-field__error":{fontSize:"13px",fontWeight:500,lineHeight:1.4,color:"var(--__P__-danger)"},".__P__-ui-field__error[hidden]":{display:"none"}})),eu=Ie("card",180,Be({".__P__-ui-card":{display:"flex",flexDirection:"column",border:"1px solid var(--__P__-border)",borderRadius:"calc(var(--__P__-radius) + 4px)",background:"var(--__P__-card)",color:"var(--__P__-card-foreground)",boxShadow:"0 1px 3px rgba(0,0,0,0.1)"},".__P__-ui-card__header":{display:"flex",alignItems:"flex-start",justifyContent:"space-between",gap:"12px",padding:"24px"},".__P__-ui-card__heading":{display:"flex",flexDirection:"column",gap:"6px",minWidth:0},".__P__-ui-card__title":{fontSize:"16px",fontWeight:600,lineHeight:1.2,letterSpacing:"-0.01em"},".__P__-ui-card__description":{fontSize:"14px",color:"var(--__P__-muted-foreground)"},".__P__-ui-card__content":{padding:"0 24px 24px"},".__P__-ui-card__footer":{display:"flex",alignItems:"center",gap:"8px",padding:"0 24px 24px"},".__P__-ui-card > .__P__-ui-card__content:first-child":{paddingTop:"24px"}})),tu=e=>({background:`color-mix(in srgb, var(${e}) 15%, transparent)`,color:`var(${e})`,borderColor:`color-mix(in srgb, var(${e}) 30%, transparent)`}),wx=Ie("badge",190,Be({".__P__-ui-badge":{display:"inline-flex",alignItems:"center",gap:"4px",padding:"2px 10px",border:"1px solid transparent",borderRadius:"calc(var(--__P__-radius) - 2px)",fontSize:"12px",fontWeight:600,lineHeight:"16px",whiteSpace:"nowrap"},".__P__-ui-badge svg.__P__-ui-icon":{width:"12px",height:"12px"},".__P__-ui-badge--default":{background:"var(--__P__-primary)",color:"var(--__P__-primary-foreground)"},".__P__-ui-badge--secondary":{background:"var(--__P__-secondary)",color:"var(--__P__-secondary-foreground)"},".__P__-ui-badge--outline":{borderColor:"var(--__P__-border)",color:"var(--__P__-foreground)"},".__P__-ui-badge--destructive":{background:"var(--__P__-destructive)",color:"var(--__P__-destructive-foreground)"},".__P__-ui-badge--success":tu("--__P__-success"),".__P__-ui-badge--warning":tu("--__P__-warning")})),kx=Ie("separator",200,Be({".__P__-ui-separator":{flexShrink:0,background:"var(--__P__-border)"},".__P__-ui-separator--horizontal":{width:"100%",height:"1px"},".__P__-ui-separator--vertical":{width:"1px",alignSelf:"stretch",minHeight:"16px"}})),Px=Ie("tabs",210,Be({".__P__-ui-tabs":{display:"flex",flexDirection:"column",gap:"8px"},".__P__-ui-tabs__list":{display:"inline-flex",alignItems:"center",alignSelf:"flex-start",maxWidth:"100%",overflowX:"auto",height:"36px",padding:"4px",borderRadius:"var(--__P__-radius)",background:"var(--__P__-muted)",color:"var(--__P__-muted-foreground)"},".__P__-ui-tabs__trigger":{display:"inline-flex",alignItems:"center",justifyContent:"center",height:"100%",padding:"0 12px",borderRadius:"calc(var(--__P__-radius) - 2px)",fontSize:"14px",fontWeight:500,whiteSpace:"nowrap",transition:"background-color 0.15s, color 0.15s"},".__P__-ui-tabs__trigger:hover":{color:"var(--__P__-foreground)"},'.__P__-ui-tabs__trigger[aria-selected="true"]':{background:"var(--__P__-background)",color:"var(--__P__-foreground)",boxShadow:"0 1px 3px rgba(0,0,0,0.2)"},".__P__-ui-tabs__trigger:disabled":{opacity:.5,pointerEvents:"none"},".__P__-ui-tabs__panel":{outline:"none"},".__P__-ui-tabs__panel:focus-visible":{outline:"2px solid var(--__P__-ring)",outlineOffset:"2px"},".__P__-ui-tabs__panel[hidden]":{display:"none"}})),Ir={overlay:100,modal:110,popover:120,toast:200,tooltip:300},Sx=Ie("dialog",220,Be({".__P__-ui-overlay":{position:"fixed",inset:0,zIndex:Ir.overlay,background:"var(--__P__-overlay)",animation:"__P__-ui-fade-in 0.15s ease-out"},".__P__-ui-dialog":{position:"fixed",inset:0,zIndex:Ir.modal,display:"flex",flexDirection:"column",gap:"16px",width:"calc(100% - 32px)",height:"fit-content",maxHeight:"calc(calc(100 * var(--__P__-vh, 1vh)) - 32px)",margin:"auto",padding:"24px",border:"1px solid var(--__P__-border)",borderRadius:"var(--__P__-radius)",background:"var(--__P__-background)",color:"var(--__P__-foreground)",boxShadow:"var(--__P__-shadow)",outline:"none",animation:"__P__-ui-pop-in 0.15s ease-out"},".__P__-ui-dialog--sm":{maxWidth:"400px"},".__P__-ui-dialog--md":{maxWidth:"512px"},".__P__-ui-dialog--lg":{maxWidth:"720px"},".__P__-ui-dialog--xl":{maxWidth:"960px"},".__P__-ui-dialog__header":{display:"flex",flexDirection:"column",gap:"6px",paddingRight:"24px"},".__P__-ui-dialog__title":{fontSize:"18px",fontWeight:600,lineHeight:1.2,letterSpacing:"-0.01em"},".__P__-ui-dialog__description":{fontSize:"14px",color:"var(--__P__-muted-foreground)"},".__P__-ui-dialog__body":{flex:"1 1 auto",minHeight:0,overflowY:"auto",margin:"0 -4px",padding:"0 4px"},".__P__-ui-dialog__footer":{display:"flex",flexWrap:"wrap",justifyContent:"flex-end",gap:"8px"},".__P__-ui-dialog__footer[hidden]":{display:"none"},".__P__-ui-dialog__close":{position:"absolute",top:"16px",right:"16px",display:"inline-flex",padding:"2px",borderRadius:"4px",color:"var(--__P__-foreground)",opacity:.7,transition:"opacity 0.15s"},".__P__-ui-dialog__close:hover":{opacity:1},"@media (max-width: 640px)":{".__P__-ui-dialog__footer":{flexDirection:"column-reverse",alignItems:"stretch"}}})),Cx=Ie("popover",240,Be({".__P__-ui-popover":{position:"fixed",zIndex:Ir.popover,width:"288px",maxWidth:"calc(100vw - 16px)",maxHeight:"calc(calc(100 * var(--__P__-vh, 1vh)) - 16px)",overflowY:"auto",padding:"16px",border:"1px solid var(--__P__-border)",borderRadius:"calc(var(--__P__-radius) - 2px)",background:"var(--__P__-popover)",color:"var(--__P__-popover-foreground)",boxShadow:"var(--__P__-shadow)",outline:"none",animation:"__P__-ui-pop-in 0.12s ease-out"}})),Ex=Ie("tooltip",250,Be({".__P__-ui-tooltip":{position:"fixed",zIndex:Ir.tooltip,maxWidth:"280px",padding:"6px 12px",borderRadius:"calc(var(--__P__-radius) - 2px)",background:"var(--__P__-primary)",color:"var(--__P__-primary-foreground)",fontSize:"12px",lineHeight:1.4,pointerEvents:"none",overflowWrap:"break-word",animation:"__P__-ui-fade-in 0.1s ease-out"}})),Ax=Ie("toast",260,Be({".__P__-ui-toaster":{position:"fixed",right:"16px",bottom:"16px",zIndex:Ir.toast,display:"flex",flexDirection:"column",gap:"8px",width:"360px",maxWidth:"calc(100vw - 32px)",margin:0,padding:0,listStyle:"none",pointerEvents:"none"},".__P__-ui-toast":{position:"relative",display:"flex",alignItems:"flex-start",gap:"12px",padding:"14px 36px 14px 16px",border:"1px solid var(--__P__-border)",borderRadius:"var(--__P__-radius)",background:"var(--__P__-background)",color:"var(--__P__-foreground)",boxShadow:"var(--__P__-shadow)",pointerEvents:"auto",animation:"__P__-ui-slide-up 0.2s ease-out",transition:"opacity 0.15s, transform 0.15s"},'.__P__-ui-toast[data-state="closed"]':{opacity:0,transform:"translateX(16px)"},".__P__-ui-toast--destructive":{background:"var(--__P__-destructive)",color:"var(--__P__-destructive-foreground)",borderColor:"var(--__P__-destructive)"},".__P__-ui-toast__icon":{marginTop:"2px"},".__P__-ui-toast--success .__P__-ui-toast__icon":{color:"var(--__P__-success)"},".__P__-ui-toast--warning .__P__-ui-toast__icon":{color:"var(--__P__-warning)"},".__P__-ui-toast__text":{display:"flex",flexDirection:"column",gap:"2px",flex:1,minWidth:0},".__P__-ui-toast__title":{fontSize:"14px",fontWeight:600},".__P__-ui-toast__description":{fontSize:"13px",opacity:.85,overflowWrap:"anywhere"},".__P__-ui-toast__close":{position:"absolute",top:"8px",right:"8px",display:"inline-flex",padding:"2px",borderRadius:"4px",opacity:.6},".__P__-ui-toast__close:hover":{opacity:1},".__P__-ui-toast__close svg.__P__-ui-icon":{width:"14px",height:"14px"},"@media (max-width: 640px)":{".__P__-ui-toaster":{left:"16px",right:"16px",width:"auto"}}})),Lx=Ie("progress",270,Be({".__P__-ui-progress":{position:"relative",width:"100%",height:"8px",overflow:"hidden",borderRadius:"9999px",background:"color-mix(in srgb, var(--__P__-primary) 20%, transparent)"},".__P__-ui-progress__indicator":{width:"100%",height:"100%",background:"var(--__P__-primary)",transition:"transform 0.3s ease"},'.__P__-ui-progress[data-state="indeterminate"] .__P__-ui-progress__indicator':{width:"40%",animation:"__P__-ui-progress-slide 1.2s ease-in-out infinite"},"@keyframes __P__-ui-progress-slide":{from:{transform:"translateX(-100%)"},to:{transform:"translateX(250%)"}}})),Tx=Ie("emptyState",300,Be({".__P__-ui-empty":{display:"flex",flexDirection:"column",alignItems:"center",justifyContent:"center",gap:"8px",padding:"32px 24px",border:"1px dashed var(--__P__-border)",borderRadius:"var(--__P__-radius)",textAlign:"center"},".__P__-ui-empty__icon":{display:"flex",alignItems:"center",justifyContent:"center",width:"48px",height:"48px",marginBottom:"8px",borderRadius:"9999px",background:"var(--__P__-muted)",color:"var(--__P__-muted-foreground)"},".__P__-ui-empty__icon svg.__P__-ui-icon":{width:"24px",height:"24px"},".__P__-ui-empty__title":{fontSize:"16px",fontWeight:600},".__P__-ui-empty__description":{maxWidth:"360px",fontSize:"14px",color:"var(--__P__-muted-foreground)"},".__P__-ui-empty__action":{marginTop:"8px"}}));function nu(e){return e.nodeType===9}function ru(e){return nu(e)?e:e.ownerDocument}function Mx(e){if(!Array.isArray(e.adoptedStyleSheets))return null;const t=ru(e).defaultView?.CSSStyleSheet;for(const n of[t,typeof CSSStyleSheet>"u"?void 0:CSSStyleSheet])if(n)try{const r=new n;if(typeof r.replaceSync=="function")return r}catch{}return null}function $x(e,t,n){try{t.replaceSync(n);const r=e;return r.adoptedStyleSheets.includes(t)||(r.adoptedStyleSheets=[t,...r.adoptedStyleSheets]),!0}catch{return!1}}function Nx(e){return nu(e)?e.head??e.documentElement:e}function ou(e,t,n="adopted",r){let o=null,a=null,i="none",s=!1;const l=u=>{const d=ru(e);return a||(a=d.createElement("style"),a.id=t,r?.(a)),a.textContent!==u&&(a.textContent=u),a.isConnected||Nx(e).prepend(a),!0},c=u=>(o||(o=Mx(e)),!!o&&$x(e,o,u));return{get via(){return i},write(u){if(n==="style-first"&&!s){l(u);const d=a?.sheet;if(u.trim()&&(!d||d.cssRules.length===0)&&c(u)){s=!0,a?.remove(),i="adopted";return}i="style";return}if(c(u)){i="adopted";return}l(u),i="style"}}}const zx=(e,t=0,n=1)=>Math.min(n,Math.max(t,e));function au(e){const t=/^#?([0-9a-f]{3,8})$/i.exec(e.trim());if(!t||!t[1])return null;let n=t[1];if((n.length===3||n.length===4)&&(n=[...n].map(o=>o+o).join("")),n.length!==6&&n.length!==8)return null;const r=o=>parseInt(n.slice(o,o+2),16);return{r:r(0),g:r(2),b:r(4),a:n.length===8?r(6)/255:1}}function Ts(e){const t=e.trim().toLowerCase();if(t==="white")return{r:255,g:255,b:255,a:1};if(t==="black")return{r:0,g:0,b:0,a:1};if(t.startsWith("#"))return au(t);const n=/^rgba?\(\s*([\d.]+)(%?)\s*[,\s]\s*([\d.]+)(%?)\s*[,\s]\s*([\d.]+)(%?)\s*(?:[,/]\s*([\d.]+%?))?\s*\)$/.exec(t);if(!n)return null;const r=(i,s)=>Math.round(s?parseFloat(i??"0")*255/100:parseFloat(i??"0")),o=n[7];let a=o?o.endsWith("%")?parseFloat(o)/100:parseFloat(o):1;return Number.isFinite(a)||(a=1),{r:r(n[1],n[2]),g:r(n[3],n[4]),b:r(n[5],n[6]),a}}function iu({r:e,g:t,b:n}){const r=o=>{const a=o/255;return a<=.03928?a/12.92:((a+.055)/1.055)**2.4};return .2126*r(e)+.7152*r(t)+.0722*r(n)}const Ms=e=>Math.round(zx(e,0,255)).toString(16).padStart(2,"0");function Qn(e,t,n){const r=Ts(e)??{r:0,g:0,b:0},o=Ts(t)??{r:0,g:0,b:0};return`#${Ms(r.r+(o.r-r.r)*n)}${Ms(r.g+(o.g-r.g)*n)}${Ms(r.b+(o.b-r.b)*n)}`}function Ix(e){const t=Ts(e);return t&&iu(t)>.4?"#111111":"#ffffff"}const Rx=[{id:"dark",label:"Dark",bg:"#111113",surface:"#1b1b1f",text:"#e6e6ea",accent:"#3ea6ff"},{id:"midnight",label:"Midnight (OLED black)",bg:"#000000",surface:"#0d0d0f",text:"#e4e4e7",accent:"#4cc2ff"},{id:"dim",label:"Dim blue",bg:"#15202b",surface:"#1c2a38",text:"#e1e8ed",accent:"#1d9bf0"},{id:"nord",label:"Nord",bg:"#2e3440",surface:"#3b4252",text:"#eceff4",accent:"#88c0d0"},{id:"dusk",label:"Dusk (violet)",bg:"#17141f",surface:"#221d2d",text:"#ece6f5",accent:"#c084fc"},{id:"forest",label:"Forest",bg:"#0f1712",surface:"#17221b",text:"#e3efe6",accent:"#4ade80"},{id:"rose",label:"Rose",bg:"#1a1215",surface:"#251a1e",text:"#f3e6ea",accent:"#fb7185"},{id:"coffee",label:"Coffee",bg:"#1c1714",surface:"#27201b",text:"#efe5da",accent:"#f0a35e"},{id:"sepia",label:"Sepia (light)",bg:"#efe6d6",surface:"#faf5eb",text:"#3d3326",accent:"#b5651d"},{id:"paper",label:"Soft light",bg:"#e9ecf0",surface:"#f6f7f9",text:"#1f2328",accent:"#0a7fd0"}],$s={blue:"#3b82f6",cyan:"#06b6d4",violet:"#8b5cf6"};function su(e){const t=au(e.bg);return t?iu(t)<.3:!0}function lu(){return`${I}-root`}let pn=null,Ns=null;const Dx=new Map,cu=new WeakSet;let du=!1;function Ox(){return["all: initial","display: block","position: fixed","top: 0","left: 0","width: 0","height: 0","overflow: visible",`z-index: ${Nr().hostZIndex}`,`font: 400 14px/1.5 var(--${I}-font, system-ui, sans-serif)`,`color: var(--${I}-foreground, #fafafa)`].map(t=>`${t} !important`).join("; ")}function Bx(){const e=document.createElement("div");return e.id=lu(),e.style.cssText=Ox(),e}const qx=new Set(["VIDEO","IMG","CANVAS","IFRAME","EMBED","OBJECT","AUDIO"]);function Hx(){const e=document,t=e.fullscreenElement??e.webkitFullscreenElement??null;return t&&!qx.has(t.tagName)?t:null}function Ux(){const e=Nr();if(e.followFullscreen){const t=Hx();if(t)return t}return e.container?.()??document.documentElement}let zs=!1;function Oa(){if(!pn)return;const e=Ux();if(!e){if(!zs){zs=!0;const t=new MutationObserver(()=>{document.documentElement&&(t.disconnect(),zs=!1,Oa())});t.observe(document,{childList:!0})}return}pn.parentNode!==e&&e.appendChild(pn)}function Ba(){const e=window.visualViewport,t=uu();if(!t||!e)return;const r=typeof e.scale=="number"&&Math.abs(e.scale-1)>.01?0:Math.max(0,Math.round(window.innerHeight-e.height-e.offsetTop));t.style.setProperty(`--${I}-kb`,`${r}px`)}function uu(){const e=Nr().root;return e?e().host:pn}function pu(){du||(du=!0,document.addEventListener("fullscreenchange",Oa),document.addEventListener("webkitfullscreenchange",Oa),window.visualViewport?.addEventListener("resize",Ba),window.visualViewport?.addEventListener("scroll",Ba))}function hu(e){if(Ge(...Yd),cu.has(e))return e;cu.add(e);const t=ou(e,`${I}-kit-shadow-styles`);return Wd({update:()=>t.write(jd())}),e}function Yt(){const e=Nr().root;if(e){const r=hu(e());return pu(),Ba(),r}const t=document.getElementById(lu());t&&t!==pn&&t.shadowRoot?pn=t:t&&t!==pn&&t.remove(),pn||(pn=Bx()),Oa(),pu();const n=pn.shadowRoot??pn.attachShadow({mode:"open"});return hu(n),mu(),Ba(),n}function Fx(){return Yt().host}function mu(){const e=uu();e&&(Ns?e.dataset.theme=Ns:delete e.dataset.theme,delete e.dataset.accent,Dx.forEach((t,n)=>e.dataset[n]=t))}function Pt(e,t){return ix(e,t),Yt()}function Rr(e){return Yt().appendChild(e),e}function jx(e){Ns=e,Yt(),mu()}let fu=!1;function mr(e={}){if(!fu){fu=!0,Ge(...Yd);const t=ou(document,`${I}-kit-styles`,e.mode??"style-first",e.onStyleElement);Wd({update:()=>t.write(ux(jd()))})}return Yt()}function Po(e=[],t={}){const n=_(t.tag??"div",{className:Xe(`${I}-scope`,t.className)},e);return t.theme&&(n.dataset.theme=t.theme),n}const Wx=["a[href]","button:not([disabled])",'input:not([disabled]):not([type="hidden"])',"select:not([disabled])","textarea:not([disabled])",'[tabindex]:not([tabindex="-1"])'].join(",");function Is(e){return Array.from(e.querySelectorAll(Wx)).filter(t=>t.getClientRects().length>0&&!t.closest("[inert]"))}function gu(e,t={}){const n=ys(),r=o=>{if(o.key!=="Tab")return;const a=Is(e);if(!a.length){o.preventDefault(),e.focus();return}const i=a[0],s=a[a.length-1],l=ys(),c=!!l&&e.contains(l);o.shiftKey&&(l===i||!c)?(o.preventDefault(),s?.focus()):!o.shiftKey&&(l===s||!c)&&(o.preventDefault(),i?.focus())};return e.addEventListener("keydown",r),e.hasAttribute("tabindex")||(e.tabIndex=-1),requestAnimationFrame(()=>{(t.initialFocus??Is(e)[0]??e).focus({preventScroll:!0})}),()=>{e.removeEventListener("keydown",r),t.restoreFocus!==!1&&n?.isConnected&&n.focus({preventScroll:!0})}}const Dr=[];let qa=!1;function xu(){return Dr[Dr.length-1]}function bu(e){const t=xu();!t||e.key!=="Escape"||t.escape===!1||e.defaultPrevented||(e.stopPropagation(),e.preventDefault(),t.onDismiss("escape"))}function Ha(e){const t=xu();if(!t||t.outside===!1||(t.outsideEvent??"pointerdown")!==e.type)return;const n=e.composedPath(),r=[t.element,...t.ignore??[]].some(a=>a&&n.includes(a)),o=n.some(a=>zr(a)&&a.hasAttribute(`data-${I}-dismiss-ignore`));!r&&!o&&t.onDismiss("outside")}function Ua(e,t){const n={element:e,...t};return Dr.push(n),qa||(document.addEventListener("keydown",bu,!0),document.addEventListener("pointerdown",Ha,!0),document.addEventListener("click",Ha,!0),qa=!0),()=>{const r=Dr.indexOf(n);r>=0&&Dr.splice(r,1),!Dr.length&&qa&&(document.removeEventListener("keydown",bu,!0),document.removeEventListener("pointerdown",Ha,!0),document.removeEventListener("click",Ha,!0),qa=!1)}}const _u={top:"bottom",bottom:"top",left:"right",right:"left"};function vu(e,t,{side:n="bottom",align:r="center",offset:o=6,padding:a=8}={}){const i=zr(e)?e.getBoundingClientRect():e,s=t.offsetWidth,l=t.offsetHeight,c=window.innerWidth,u=window.innerHeight,d={top:i.top-a,bottom:u-i.bottom-a,left:i.left-a,right:c-i.right-a},p=n==="top"||n==="bottom"?l+o:s+o,h=d[n]<p&&d[_u[n]]>d[n]?_u[n]:n,x=(k,v,g)=>r==="start"?k:r==="end"?k+v-g:k+(v-g)/2;let b,f;h==="top"||h==="bottom"?(f=h==="top"?i.top-o-l:i.bottom+o,b=x(i.left,i.width,s)):(b=h==="left"?i.left-o-s:i.right+o,f=x(i.top,i.height,l));const y=(k,v,g)=>Math.max(a,Math.min(k,g-v-a));return{x:y(b,s,c),y:y(f,l,u),side:h}}function Kx(e,t,n={}){let r=0;const o=()=>{r=0;const{x:i,y:s,side:l}=vu(e,t,n);Object.assign(t.style,{position:"fixed",left:`${i}px`,top:`${s}px`}),t.dataset.side=l},a=()=>{r||(r=requestAnimationFrame(o))};return o(),window.addEventListener("scroll",a,!0),window.addEventListener("resize",a),()=>{r&&cancelAnimationFrame(r),window.removeEventListener("scroll",a,!0),window.removeEventListener("resize",a)}}let Rs=0,yu="";function Fa(e){const t=document.documentElement;e&&Rs++===0?(yu=t.style.overflow,t.style.overflow="hidden"):!e&&Rs>0&&--Rs===0&&(t.style.overflow=yu)}function Vx(e,t={}){const n=_("div",{className:`${I}-ui-overlay`});n.setAttribute("aria-hidden","true"),n.addEventListener("click",s=>{s.target===n&&t.closeOnOverlay!==!1&&a()});let r=[],o=!1;const a=()=>{o&&(o=!1,r.forEach(s=>s()),r=[],n.remove(),e.remove(),Fa(!1),t.onClose?.())};return{open:()=>{o||(o=!0,Rr(n),Rr(e),Fa(!0),r.push(gu(e,t.initialFocus?{initialFocus:t.initialFocus}:{}),Ua(e,{escape:t.closeOnEscape!==!1,outside:!1,onDismiss:a})),t.onOpen?.())},close:a,isOpen:()=>o}}const Gx=new WeakMap;function wu(e,t){Gx.set(e,t)}const Yx=new Set,Xx=new Set;function Jx(){Yx.forEach(e=>e.redraw()),Xx.forEach(e=>e())}const Ds=":host, .__P__-scope, .__P__-tokens",ja=e=>`:host([data-motion="${e}"]), .__P__-scope[data-motion="${e}"]`,Zx="linear(0, 0.04, 0.139, 0.271, 0.417, 0.561, 0.693, 0.807, 0.9, 0.971, 1.023, 1.056, 1.076, 1.083, 1.082, 1.075, 1.065, 1.053, 1.041, 1.029, 1.019, 1.011, 1.004, 0.999, 1)",ku="cubic-bezier(0.34, 1.56, 0.64, 1)",Os="cubic-bezier(0.22, 1, 0.36, 1)",X={spring:`var(--__P__-ease-spring, ${ku})`,out:`var(--__P__-ease-out, ${Os})`,in:"var(--__P__-ease-in, cubic-bezier(0.4, 0, 1, 1))",fast:"var(--__P__-dur-fast, 140ms)",dur:"var(--__P__-dur, 240ms)",slow:"var(--__P__-dur-slow, 420ms)",k:"var(--__P__-motion, 1)"},Pu={"--__P__-dur-fast":"0s","--__P__-dur":"0s","--__P__-dur-slow":"0s","--__P__-motion":0},Kt=Ie("motion-tokens",19,Be({[Ds]:{"--__P__-ease-spring":ku,"--__P__-ease-out":Os,"--__P__-ease-in":"cubic-bezier(0.4, 0, 1, 1)","--__P__-dur-fast":"140ms","--__P__-dur":"240ms","--__P__-dur-slow":"420ms","--__P__-motion":1},"@supports (transition-timing-function: linear(0, 1))":{[Ds]:{"--__P__-ease-spring":Zx}},[ja("subtle")]:{"--__P__-ease-spring":Os,"--__P__-motion":.4},[ja("off")]:Pu,"@media (prefers-reduced-motion: reduce)":{[`${Ds}, ${ja("full")}, ${ja("subtle")}`]:Pu},"@keyframes __P__-ui-m-pop-in":{from:{opacity:0,transform:"translate(calc(var(--__P__-m-dx, 0px) * var(--__P__-motion, 1)), calc(var(--__P__-m-dy, 0px) * var(--__P__-motion, 1))) scale(calc(1 - 0.1 * var(--__P__-motion, 1)))"}},"@keyframes __P__-ui-m-pop-out":{to:{opacity:0,transform:"scale(calc(1 - 0.05 * var(--__P__-motion, 1)))"}},"@keyframes __P__-ui-m-fade-in":{from:{opacity:0}},"@keyframes __P__-ui-m-fade-out":{to:{opacity:0}},"@keyframes __P__-ui-m-draw":{to:{strokeDashoffset:0}}})),Su=':not(:disabled):not([aria-disabled="true"])',Qx=Ie("button-motion",105,Be({".__P__-ui-btn":{transition:`background-color 0.15s, color 0.15s, border-color 0.15s, opacity 0.15s, box-shadow ${X.fast}, transform ${X.dur} ${X.spring}`,WebkitTapHighlightColor:"transparent"},"@media (hover: hover)":{[`.__P__-ui-btn${Su}:not(.__P__-ui-btn--link):hover`]:{transform:`translateY(calc(-1px * ${X.k}))`}},[`.__P__-ui-btn${Su}:active`]:{transform:`scale(calc(1 - 0.04 * ${X.k}))`,transitionDuration:`0.15s, 0.15s, 0.15s, 0.15s, ${X.fast}, 60ms`},".__P__-ui-btn > .__P__-ui-btn__spinner.__P__-ui-spin":{animation:`__P__-ui-spin 0.8s linear infinite, __P__-ui-m-pop-in ${X.dur} ${X.spring}`},".__P__-ui-btn > *":{transition:`opacity ${X.fast} ${X.out}, transform ${X.dur} ${X.spring}`},".__P__-ui-btn[data-success]":{position:"relative"},'.__P__-ui-btn[data-success="in"]':{background:"var(--__P__-success)",borderColor:"transparent",color:"#ffffff",opacity:1},'.__P__-ui-btn[data-success="in"] > :not(.__P__-ui-btn__check)':{opacity:0,transform:`scale(calc(1 - 0.4 * ${X.k}))`},".__P__-ui-btn > .__P__-ui-btn__check":{position:"absolute",inset:0,margin:"auto",animation:`__P__-ui-m-pop-in ${X.slow} ${X.spring}`},".__P__-ui-btn > .__P__-ui-btn__check path":{strokeDasharray:24,strokeDashoffset:24,animation:`__P__-ui-m-draw ${X.dur} ${X.out} calc(${X.fast} / 2) forwards`},'.__P__-ui-btn[data-success="out"] > .__P__-ui-btn__check':{animation:`__P__-ui-m-pop-out ${X.fast} ${X.in} forwards`}})),eb=["full","subtle","off"];function tb(){return"full"}function So(e){if(cx())return"off";let t=e??null;for(;t;){const n=t.closest("[data-motion]")?.getAttribute("data-motion");if(n&&eb.includes(n))return n;const r=t.getRootNode();t=r.nodeType===11&&"host"in r?r.host:null}return tb()}const Cu=160,Wa=new WeakMap,Eu=new WeakSet;function Au(e){e.dataset.state==="closed"&&delete e.dataset.state,e.inert=!1}function Co(e){const t=Wa.get(e);return t===void 0?!1:(clearTimeout(t),Wa.delete(e),Au(e),!0)}function Bs(e,t,n=Cu){if(Co(e),!e.isConnected||So(e)==="off"){t();return}e.dataset.state="closed",e.inert=!0,Wa.set(e,window.setTimeout(()=>{Wa.delete(e),Au(e),t()},n))}function Lu(e,t=Cu){Eu.has(e)||(Eu.add(e),e.remove=()=>Bs(e,()=>Element.prototype.remove.call(e),t))}function nb(e){let t=null;return Lu(e),{options:n=>({...n,onOpen:()=>{const r=e.previousElementSibling;r?.classList.contains(`${I}-ui-overlay`)&&(t=r,Lu(t)),n.onOpen?.()}}),open:n=>()=>{Co(e),t&&Co(t),n()}}}function re(e={}){Ge(Xd,Kt,Qx);const{variant:t="default",size:n="default"}=e,r=Xe(`${I}-ui-btn`,`${I}-ui-btn--${t}`,`${I}-ui-btn--size-${n}`,e.className);let o;if("href"in e&&e.href!==void 0){const a=_("a",{href:e.href,className:r});e.target&&(a.target=e.target),e.target==="_blank"&&(a.rel="noopener noreferrer"),e.download&&a.setAttribute("download",e.download===!0?"":e.download),e.disabled&&a.setAttribute("aria-disabled","true"),o=a}else{const a=e;o=_("button",{type:a.type??"button",className:r,disabled:!!a.disabled})}return e.id&&(o.id=e.id),e.title&&(o.title=e.title),e.ariaLabel&&o.setAttribute("aria-label",e.ariaLabel),e.onClick&&o.addEventListener("click",e.onClick),e.icon&&o.append(typeof e.icon=="string"?ut(e.icon):e.icon),e.label&&o.append(_("span",{textContent:e.label})),e.iconRight&&o.append(ut(e.iconRight)),o instanceof HTMLButtonElement&&e.loading&&rb(o,!0),o}function rb(e,t){e.querySelector(`:scope > .${I}-ui-btn__spinner`)||(e.dataset.wasDisabled=String(e.disabled),e.prepend(ut("loader-circle",`${I}-ui-spin ${I}-ui-btn__spinner`)),e.disabled=!0),e.toggleAttribute("data-loading",t),e.setAttribute("aria-busy",String(t))}function qs(e,t){t.id&&(e.id=t.id),t.name&&(e.name=t.name),t.value!==void 0&&(e.value=t.value),t.disabled&&(e.disabled=!0),t.required&&(e.required=!0),t.readOnly&&!(e instanceof HTMLSelectElement)&&(e.readOnly=!0),t.placeholder&&!(e instanceof HTMLSelectElement)&&(e.placeholder=t.placeholder),t.invalid&&e.setAttribute("aria-invalid","true"),t.ariaLabel&&e.setAttribute("aria-label",t.ariaLabel),t.key&&(e.dataset.key=t.key),t.onInput&&e.addEventListener("input",n=>t.onInput(e.value,n)),t.onChange&&e.addEventListener("change",n=>t.onChange(e.value,n))}function ot(e={}){Ge(Ls);const t=_("input",{type:e.type??"text",className:Xe(`${I}-ui-input`,e.className)});return e.min!==void 0&&(t.min=String(e.min)),e.max!==void 0&&(t.max=String(e.max)),e.step!==void 0&&(t.step=String(e.step)),e.autocomplete&&(t.autocomplete=e.autocomplete),qs(t,e),t}function Tn(e={}){Ge(Ls,bx);const t=_("textarea",{className:Xe(`${I}-ui-textarea`,e.className),rows:e.rows??3});return e.resize&&(t.style.resize=e.resize),qs(t,e),t}function Eo(e){Ge(Ls,_x);const t=_("select",{className:Xe(`${I}-ui-select`,e.className)},e.options.map(n=>{const r=typeof n=="string"?{value:n}:n;return _("option",{value:r.value,textContent:r.label??r.value,disabled:!!r.disabled})}));return qs(t,e),t}function Hs(e,t){return{[e]:{position:"relative",isolation:"isolate"},[`${e}[data-pill]::before`]:{content:'""',position:"absolute",top:0,left:0,zIndex:-1,width:"var(--__P__-pill-w, 0px)",height:"var(--__P__-pill-h, 0px)",translate:"var(--__P__-pill-x, 0px) var(--__P__-pill-y, 0px)",borderRadius:"calc(var(--__P__-radius) - 2px)",background:"var(--__P__-background)",boxShadow:"0 1px 3px rgba(0,0,0,0.2)",pointerEvents:"none"},[`${e}[data-pill="on"]::before`]:{transition:`translate ${X.slow} ${X.spring}, width ${X.slow} ${X.spring}, height ${X.slow} ${X.spring}`},[`${e}[data-pill] ${t}`]:{background:"transparent",boxShadow:"none"}}}function Tu(e,t){return{[`${e}, ${e}[data-side="bottom"]`]:{transformOrigin:"top center","--__P__-m-dx":"0px","--__P__-m-dy":`${-t}px`},[`${e}[data-side="top"]`]:{transformOrigin:"bottom center","--__P__-m-dx":"0px","--__P__-m-dy":`${t}px`},[`${e}[data-side="left"]`]:{transformOrigin:"right center","--__P__-m-dx":`${t}px`,"--__P__-m-dy":"0px"},[`${e}[data-side="right"]`]:{transformOrigin:"left center","--__P__-m-dx":`${-t}px`,"--__P__-m-dy":"0px"}}}const ob=Ie("popover-motion",245,Be({...Tu(".__P__-ui-popover",6),".__P__-ui-popover":{animation:`__P__-ui-m-pop-in ${X.dur} ${X.spring}`},'.__P__-ui-popover[data-state="closed"]':{animation:`__P__-ui-m-pop-out ${X.fast} ${X.in} forwards`}}));function ab(e){Ge(Cx,Kt,ob);const{trigger:t}=e,n=_("div",{id:un(`${I}-ui-popover`),className:Xe(`${I}-ui-popover`,e.className)});n.setAttribute("role","dialog"),n.tabIndex=-1,e.ariaLabel&&n.setAttribute("aria-label",e.ariaLabel),t.setAttribute("aria-haspopup","dialog"),t.setAttribute("aria-expanded","false"),t.setAttribute("aria-controls",n.id);let r=!1,o=[];const a=(l=!0)=>{o.length&&(o.forEach(c=>c()),o=[],Bs(n,()=>n.remove()),t.setAttribute("aria-expanded","false"),l&&t.focus({preventScroll:!0}),e.onOpenChange?.(!1))},i=()=>{o.length||(Co(n),r||(n.append(...ko(e.content).filter(l=>!!l)),r=!0),Rr(n),t.setAttribute("aria-expanded","true"),o.push(Kx(t,n,{side:"bottom",align:"center",...e}),Ua(n,{ignore:[t],onDismiss:l=>a(l==="escape")})),requestAnimationFrame(()=>(Is(n)[0]??n).focus({preventScroll:!0})),e.onOpenChange?.(!0))},s=()=>o.length?a():i();return t.addEventListener("click",s),{open:i,close:()=>a(),toggle:s,isOpen:()=>o.length>0,element:n}}const Mu=`scaleX(calc(1 + 0.25 * ${X.k}))`,ib=Ie("switch-motion",155,Be({".__P__-ui-switch":{transition:`background-color ${X.dur} ${X.out}`,WebkitTapHighlightColor:"transparent"},".__P__-ui-switch__thumb":{transformOrigin:"left center",transition:`transform ${X.slow} ${X.spring}`},'.__P__-ui-switch[aria-checked="true"] .__P__-ui-switch__thumb':{transformOrigin:"right center"},".__P__-ui-switch:active:not(:disabled) .__P__-ui-switch__thumb":{transform:Mu,transitionDuration:X.dur},'.__P__-ui-switch[aria-checked="true"]:active:not(:disabled) .__P__-ui-switch__thumb':{transform:`translateX(16px) ${Mu}`}}));function Qe(e={}){Ge(vx,Kt,ib);const t=_("button",{type:"button",className:Xe(`${I}-ui-switch`,e.className),disabled:!!e.disabled},[_("span",{className:`${I}-ui-switch__thumb`})]);return t.setAttribute("role","switch"),e.id&&(t.id=e.id),e.ariaLabel&&t.setAttribute("aria-label",e.ariaLabel),Ao(t,!!e.checked),e.key&&(t.dataset.key=e.key),wu(t,{get:()=>String(Ka(t)),set:n=>Ao(t,n==="true")}),t.addEventListener("click",()=>{Ao(t,!Ka(t)),e.onChange?.(Ka(t))}),t}function Ka(e){return e.getAttribute("aria-checked")==="true"}function Ao(e,t){e.setAttribute("aria-checked",String(t)),e.dataset.state=t?"checked":"unchecked"}const $u={transition:`transform ${X.slow} ${X.spring}, box-shadow ${X.dur} ${X.out}`},Nu={transform:`scale(calc(1 + 0.3 * ${X.k}))`,boxShadow:"0 0 0 4px color-mix(in srgb, var(--__P__-primary) 20%, transparent), 0 1px 3px rgba(0,0,0,0.3)",transitionDuration:`${X.dur}, ${X.fast}`},sb=Ie("slider-motion",165,Be({".__P__-ui-slider__input::-webkit-slider-thumb":$u,".__P__-ui-slider__input::-moz-range-thumb":$u,".__P__-ui-slider__input:active:not(:disabled)::-webkit-slider-thumb":Nu,".__P__-ui-slider__input:active:not(:disabled)::-moz-range-thumb":Nu})),zu=new WeakMap,lb=e=>Hd(e,"input")?e:e.querySelector(`.${I}-ui-slider__input`);function Va(e={}){Ge(yx,Kt,sb);const{min:t=0,max:n=100,step:r=1}=e,o=_("input",{type:"range",className:`${I}-ui-slider__input`,disabled:!!e.disabled});o.min=String(t),o.max=String(n),o.step=String(r),o.value=String(e.value??t),e.id&&(o.id=e.id),e.ariaLabel&&o.setAttribute("aria-label",e.ariaLabel);const a=typeof e.showValue=="function"?e.showValue:l=>String(l),i=e.showValue?_("output",{className:`${I}-ui-slider__value`}):null,s=()=>{const l=Number(o.value);o.style.setProperty(`--${I}-ui-fill`,`${(l-t)/(n-t||1)*100}%`),i&&(i.textContent=a(l))};return zu.set(o,s),o.addEventListener("input",()=>{s(),e.onInput?.(Number(o.value))}),e.onChange&&o.addEventListener("change",()=>e.onChange(Number(o.value))),s(),_("div",{className:Xe(`${I}-ui-slider`,e.className)},[o,i])}function Us(e,t){const n=lb(e);n&&(n.value=String(t),zu.get(n)?.())}function Iu(e){Ge(Qd);const t=_("label",{className:Xe(`${I}-ui-label`,e.className)},[e.text]);return e.htmlFor&&(t.htmlFor=e.htmlFor),e.required&&t.append(_("span",{className:`${I}-ui-label__required`,textContent:" *"})),t}function cb(e){return e.matches("input, select, textarea, button")?e:e.querySelector("input, select, textarea, button")??e}function er(e){Ge(Qd);const t=e.group?e.control:cb(e.control);t.id||(t.id=un(`${I}-ui-field`));const n=`${t.id}-desc`,r=`${t.id}-err`,o=e.label?Iu({text:e.label,htmlFor:e.group?void 0:t.id,required:e.required}):null;e.group?(t.setAttribute("role",t.getAttribute("role")||"group"),o&&(o.id=`${t.id}-label`,t.setAttribute("aria-labelledby",o.id))):o&&t.tagName==="BUTTON"&&(o.id=`${t.id}-label`,t.setAttribute("aria-labelledby",o.id));const a=e.description?_("p",{id:n,className:`${I}-ui-field__description`,textContent:e.description}):null,i=_("p",{id:r,className:`${I}-ui-field__error`});i.setAttribute("role","alert");const s=e.orientation==="horizontal",l=s?_("div",{className:`${I}-ui-field__text`},[o,a,i]):null,c=_("div",{className:Xe(`${I}-ui-field`,s&&`${I}-ui-field--horizontal`,e.className)},s?[e.control,l]:[o,e.control,a,i]);return c.dataset.control=t.id,db(c,e.error??null),c}function db(e,t){const n=e.dataset.control?e.querySelector(`#${CSS.escape(e.dataset.control)}`):null,r=e.querySelector(`.${I}-ui-field__error`);if(!n||!r)return;r.textContent=t??"",r.hidden=!t;const o=[e.querySelector(`.${I}-ui-field__description`)?.id,t?r.id:null].filter(Boolean);o.length?n.setAttribute("aria-describedby",o.join(" ")):n.removeAttribute("aria-describedby"),t?n.setAttribute("aria-invalid","true"):n.removeAttribute("aria-invalid")}const Lo=(e,t)=>(n=[],r={})=>(Ge(eu),_(e,{className:Xe(`${I}-ui-card__${t}`,r.className)},typeof n=="string"?[n]:n)),ub=Lo("div","header"),pb=Lo("h3","title"),hb=Lo("p","description"),mb=Lo("div","content"),fb=Lo("div","footer");function at(e={}){Ge(eu);const n=e.title||e.description||e.headerAction?ub([_("div",{className:`${I}-ui-card__heading`},[e.title?pb(e.title):null,e.description?hb(e.description):null]),e.headerAction]):null;return _("div",{className:Xe(`${I}-ui-card`,e.className)},[n,e.content?mb(e.content):null,e.footer?fb(e.footer):null])}function hn(e){Ge(wx);const t=_("span",{className:Xe(`${I}-ui-badge`,`${I}-ui-badge--${e.variant??"default"}`,e.className)},[e.icon?ut(e.icon,e.iconClassName):null,e.text]);return e.title&&(t.title=e.title),t}function gb(e={}){Ge(kx);const t=e.orientation??"horizontal",n=_("div",{className:Xe(`${I}-ui-separator`,`${I}-ui-separator--${t}`,e.className)});return e.decorative===!1?(n.setAttribute("role","separator"),n.setAttribute("aria-orientation",t)):n.setAttribute("role","none"),n}const xb=Ie("tabs-motion",215,Be({...Hs(".__P__-ui-tabs__list",'.__P__-ui-tabs__trigger[aria-selected="true"]'),".__P__-ui-tabs__trigger":{transition:`color 0.15s, transform ${X.dur} ${X.spring}`},".__P__-ui-tabs__trigger:active":{transform:`scale(calc(1 - 0.04 * ${X.k}))`},".__P__-ui-tabs__panel:not([hidden])":{animation:`__P__-ui-m-fade-in ${X.dur} ${X.out}`}}));function bb(e,t){let n=0,r=0,o=e;for(;o&&o!==t;){n+=o.offsetLeft,r+=o.offsetTop;const a=o.offsetParent;a&&a!==t&&(n+=a.clientLeft,r+=a.clientTop),o=a}return[n,r]}function Fs(e,t,n=[]){let r=null;const o=()=>{const i=t();if(!i){delete e.dataset.pill;return}if(!i.offsetWidth)return;const s=(u,d)=>e.style.setProperty(`--${I}-pill-${u}`,`${d}px`);e.dataset.pill==="on"&&i!==r&&(e.dataset.pillMove=e.dataset.pillMove==="a"?"b":"a"),r=i;const[l,c]=bb(i,e);s("x",l),s("y",c),s("w",i.offsetWidth),s("h",i.offsetHeight),e.dataset.pill!=="on"&&(e.dataset.pill="still",e.offsetWidth,e.dataset.pill="on")};let a=null;return typeof ResizeObserver=="function"&&(a=new ResizeObserver(()=>o()),a.observe(e),n.forEach(i=>a?.observe(i))),Object.assign(o,{disconnect:()=>a?.disconnect()})}const _b={box:e=>`.__P__-ui-seg--${e}`,item:".__P__-ui-seg__item",active:'[aria-checked="true"]'},vb={box:e=>`.__P__-ui-tabs--${e} > .__P__-ui-tabs__list`,item:".__P__-ui-tabs__trigger",active:'[aria-selected="true"]'};function Ru(e){const t=r=>`${e.box(r)} ${e.item}${e.active}`,n=r=>`${e.box(r)}[data-pill]::before`;return String.raw`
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
`}const Du=e=>String.raw`
@keyframes ${e} {
  0% { scale: 1 1; }
  35% { scale: var(--__P__-pill-sx) var(--__P__-pill-sy); }
  100% { scale: 1 1; }
}`,js=Ie("switch-looks",325,String.raw`
:is(.__P__-ui-seg, .__P__-ui-tabs__list, .__P__-ui-nav__list) {
  --__P__-pill-sx: calc(1 + 0.1 * ${X.k});
  --__P__-pill-sy: calc(1 - 0.12 * ${X.k});
}
:is(.__P__-ui-seg--vertical, .__P__-ui-nav__list) {
  --__P__-pill-sx: calc(1 - 0.05 * ${X.k});
  --__P__-pill-sy: calc(1 + 0.12 * ${X.k});
}
:is(.__P__-ui-seg, .__P__-ui-tabs__list, .__P__-ui-nav__list)[data-pill-move="a"]::before { animation: __P__-ui-pill-squash-a ${X.slow} ${X.out}; }
:is(.__P__-ui-seg, .__P__-ui-tabs__list, .__P__-ui-nav__list)[data-pill-move="b"]::before { animation: __P__-ui-pill-squash-b ${X.slow} ${X.out}; }
${Du("__P__-ui-pill-squash-a")}
${Du("__P__-ui-pill-squash-b")}

.__P__-ui-seg--vertical { flex-direction: column; align-items: stretch; height: auto; }
.__P__-ui-seg--vertical .__P__-ui-seg__item { justify-content: flex-start; min-height: 30px; height: auto; flex: 0 0 auto; }

/* The chosen item's icon pops once when it is picked */
:is(.__P__-ui-seg__item[aria-checked="true"], .__P__-ui-tabs__trigger[aria-selected="true"]) > .__P__-ui-icon { animation: __P__-ui-look-pop ${X.dur} ${X.spring}; }
@keyframes __P__-ui-look-pop { 40% { scale: calc(1 + 0.22 * ${X.k}); } }
.__P__-ui-tabs__trigger { gap: 6px; }
.__P__-ui-tabs__trigger > .__P__-ui-icon { width: 16px; height: 16px; flex-shrink: 0; }
${Ru(_b)}
${Ru(vb)}
`);function yb(e){Ge(Px,Kt,xb,js);const t=un(`${I}-ui-tabs`),n=_("div",{className:`${I}-ui-tabs__list`});n.setAttribute("role","tablist"),e.ariaLabel&&n.setAttribute("aria-label",e.ariaLabel);const r=_("div",{className:Xe(`${I}-ui-tabs`,e.variant&&e.variant!=="pill"&&`${I}-ui-tabs--${e.variant}`,e.className)},[n]),o=e.items.map((l,c)=>{const u=_("button",{type:"button",id:`${t}-tab-${c}`,className:`${I}-ui-tabs__trigger`,textContent:l.label,disabled:!!l.disabled});l.icon&&u.prepend(ut(l.icon));const d=_("div",{id:`${t}-panel-${c}`,className:`${I}-ui-tabs__panel`,tabIndex:0});return u.setAttribute("role","tab"),u.setAttribute("aria-controls",d.id),d.setAttribute("role","tabpanel"),d.setAttribute("aria-labelledby",u.id),n.append(u),r.append(d),{item:l,tab:u,panel:d,rendered:!1}}),a=(l,c=!1,u=!0)=>{for(const d of o){const p=d.item.value===l;d.tab.setAttribute("aria-selected",String(p)),d.tab.tabIndex=p?0:-1,d.tab.dataset.state=p?"active":"inactive",d.panel.hidden=!p,p&&!d.rendered&&(d.panel.append(...ko(d.item.content).filter(h=>!!h)),d.rendered=!0),p&&c&&d.tab.focus()}r.dataset.value=l,i(),u&&e.onChange?.(l)},i=Fs(n,()=>o.find(l=>l.item.value===r.dataset.value)?.tab,o.map(l=>l.tab));o.forEach(({item:l,tab:c})=>c.addEventListener("click",()=>a(l.value))),n.addEventListener("keydown",l=>{const c=o.filter(h=>!h.item.disabled),u=c.findIndex(h=>h.tab===l.target);if(u<0)return;const d={ArrowRight:(u+1)%c.length,ArrowLeft:(u-1+c.length)%c.length,Home:0,End:c.length-1};if(!(l.key in d))return;l.preventDefault();const p=c[d[l.key]??0];p&&a(p.item.value,!0)});const s=e.value??e.items.find(l=>!l.disabled)?.value;return s!==void 0&&a(s,!1,!1),r}const wb=Ie("dialog-motion",225,Be({".__P__-ui-overlay":{animation:`__P__-ui-m-fade-in ${X.dur} ${X.out}`},'.__P__-ui-overlay[data-state="closed"]':{animation:`__P__-ui-m-fade-out ${X.fast} ${X.in} forwards`},".__P__-ui-dialog":{"--__P__-m-dy":"12px",animation:`__P__-ui-m-pop-in ${X.slow} ${X.spring}`},'.__P__-ui-dialog[data-state="closed"]':{animation:`__P__-ui-m-pop-out ${X.fast} ${X.in} forwards`,pointerEvents:"none"}}));function kb(e,t,n){const r=un(`${I}-ui-dialog`);e.setAttribute("role","dialog"),e.setAttribute("aria-modal","true"),e.setAttribute("aria-labelledby",`${r}-title`);const o=t.description?_("p",{id:`${r}-desc`,className:`${I}-ui-dialog__description`,textContent:t.description}):null;o&&e.setAttribute("aria-describedby",o.id);const a=_("div",{className:`${I}-ui-dialog__body`},t.content?ko(t.content):[]),i=_("div",{className:`${I}-ui-dialog__footer`},t.footer??[]);t.footer||(i.hidden=!0);const s=t.showClose===!1?null:_("button",{type:"button",className:`${I}-ui-dialog__close`,onClick:n},[ut("x")]);return s?.setAttribute("aria-label",dn("close")),e.append(_("div",{className:`${I}-ui-dialog__header`},[_("h2",{id:`${r}-title`,className:`${I}-ui-dialog__title`,textContent:t.title}),o]),a,i,...s?[s]:[]),{body:a,footer:i}}function Mn(e){Ge(Sx,Kt,wb);const t=_("div",{className:Xe(`${I}-ui-dialog`,`${I}-ui-dialog--${e.size??"md"}`,e.className)}),n=nb(t),r=Vx(t,n.options(e)),{body:o,footer:a}=kb(t,e,r.close);return{...r,open:n.open(r.open),element:t,body:o,footer:a}}const Pb=Ie("tooltip-motion",255,Be({...Tu(".__P__-ui-tooltip",4),".__P__-ui-tooltip":{animation:`__P__-ui-m-pop-in ${X.dur} ${X.spring}`},'.__P__-ui-tooltip[data-state="closed"]':{animation:`__P__-ui-m-fade-out ${X.fast} ${X.in} forwards`},".__P__-ui-tooltip[data-morph]":{overflow:"hidden",animation:`__P__-ui-m-text-swap ${X.dur} ${X.out}`},"@keyframes __P__-ui-m-text-swap":{from:{color:"transparent"}}})),Ws=new WeakMap,Ou=new WeakMap;function Bu(e,t){if(e.textContent===t)return;const n=e.isConnected?So(e):"off",r=n==="off"?null:e.getBoundingClientRect();if(e.textContent=t,!e.isConnected||(Ou.get(e)?.(),!r))return;const o=e.getBoundingClientRect();if(typeof e.animate=="function"&&(r.width!==o.width||r.height!==o.height)){const a=i=>({left:`${i.left}px`,top:`${i.top}px`,width:`${i.width}px`,height:`${i.height}px`});e.animate([a(r),a(o)],{duration:240,easing:n==="full"?"cubic-bezier(0.34, 1.56, 0.64, 1)":"cubic-bezier(0.22, 1, 0.36, 1)"})}e.removeAttribute("data-morph"),e.offsetWidth,e.setAttribute("data-morph","")}function xt(e,t){Ge(Ex,Kt,Pb);const n=Ws.get(e);if(n)return Bu(n,t.text),e;const r=_("div",{id:un(`${I}-ui-tooltip`),className:Xe(`${I}-ui-tooltip`,t.className),textContent:t.text});r.setAttribute("role","tooltip"),Ws.set(e,r);let o=0,a;const i=()=>{const{x:d,y:p,side:h}=vu(e,r,{side:"top",offset:6,...t});Object.assign(r.style,{left:`${d}px`,top:`${p}px`}),r.dataset.side=h};Ou.set(r,i);const s=()=>{if(clearTimeout(o),!a)return;a.disconnect(),a=void 0,Bs(r,()=>r.remove()),r.removeAttribute("data-morph");const d=e.getAttribute("aria-describedby")?.split(/\s+/).filter(p=>p&&p!==r.id);d?.length?e.setAttribute("aria-describedby",d.join(" ")):e.removeAttribute("aria-describedby"),document.removeEventListener("keydown",l,!0)},l=d=>{d.key==="Escape"&&s()},c=()=>{if(a||!e.isConnected||!r.textContent||!e.getClientRects().length)return;Co(r)&&r.remove(),Rr(r),i(),e.setAttribute("aria-describedby",[e.getAttribute("aria-describedby"),r.id].filter(Boolean).join(" ")),a=new MutationObserver(()=>{(!e.isConnected||!r.isConnected)&&s()}),a.observe(document,{childList:!0,subtree:!0});const d=e.getRootNode();d!==document&&a.observe(d,{childList:!0,subtree:!0}),document.addEventListener("keydown",l,!0)},u=()=>{clearTimeout(o),o=window.setTimeout(c,t.delay??400)};return e.addEventListener("pointerenter",d=>d.pointerType==="mouse"&&u()),e.addEventListener("pointerleave",s),e.addEventListener("focusin",()=>e.matches(":focus-visible")&&c()),e.addEventListener("focusout",s),e.addEventListener("pointerdown",s),e}function Sb(e,t,n={}){const r=Ws.get(e);return r?Bu(r,t):xt(e,{...n,text:t}),e}const Or="var(--__P__-toast-i, 0)",Ks="var(--__P__-toast-dx, 0px)",Cb=`translateX(${Ks}) translateY(calc(${Or} * -10px)) scale(calc(1 - ${Or} * 0.05))`,Eb=`translateX(${Ks}) translateY(calc(var(--__P__-toast-y, 0px) * -1))`,qu=`translateX(calc(${Ks} + var(--__P__-toast-out, 16px)))`,Hu=".__P__-ui-toaster:is(:hover, :focus-within)",Ab=Ie("toast-motion",265,Be({".__P__-ui-toaster":{display:"grid",alignItems:"end",gap:0},".__P__-ui-toast":{gridArea:"1 / 1",zIndex:`calc(100 - ${Or})`,transformOrigin:"bottom center",transform:Cb,opacity:`clamp(0, calc(3 - ${Or}), 1)`,touchAction:"pan-y",animation:`__P__-ui-m-toast-in ${X.slow} ${X.spring}`,transition:`transform ${X.slow} ${X.spring}, opacity ${X.dur} ${X.out}`},".__P__-ui-toast::after":{content:'""',position:"absolute",left:0,right:0,top:"100%",height:"8px"},[`${Hu} .__P__-ui-toast:not([data-state="closed"])`]:{transform:Eb,opacity:1},'.__P__-ui-toaster .__P__-ui-toast[data-state="closed"]':{opacity:0,transform:`${qu} translateY(calc(${Or} * -10px)) scale(calc(0.95 - ${Or} * 0.05))`,transition:`transform ${X.dur} ${X.in}, opacity ${X.fast} ${X.in}`},[`${Hu} .__P__-ui-toast[data-state="closed"]`]:{transform:`${qu} translateY(calc(var(--__P__-toast-y, 0px) * -1)) scale(0.95)`},".__P__-ui-toaster .__P__-ui-toast[data-swiping]":{transition:"none",animation:"none"},"@keyframes __P__-ui-m-toast-in":{from:{opacity:0,transform:`translateY(calc(100% * ${X.k})) scale(calc(1 - 0.1 * ${X.k}))`}}})),Lb=4,Tb={success:"check",destructive:"circle-x",warning:"triangle-alert",loading:"loader-circle"};let Br=null;function Mb(){return Br?.isConnected?Br:(Br=_("ol",{className:`${I}-ui-toaster`}),Br.setAttribute("aria-label",dn("notifications")),Br.setAttribute(`data-${I}-dismiss-ignore`,""),Rr(Br))}function $b(e,t){const n=_("a",{href:e.href,target:"_blank",rel:"noopener noreferrer",className:`${I}-ui-btn ${I}-ui-btn--outline ${I}-ui-btn--size-sm`,textContent:e.label});return n.addEventListener("click",t),n}const Nb=8;function Vs(e){let t=0,n=0;for(const r of Array.from(e.children))r.dataset.state!=="closed"&&(r.style.setProperty(`--${I}-toast-i`,String(n++)),r.style.setProperty(`--${I}-toast-y`,`${t}px`),t+=r.offsetHeight+Nb)}function zb(e,t){const n=`--${I}-toast-dx`;let r=0,o=0,a=0,i=null;e.addEventListener("pointerdown",l=>{l.pointerType==="mouse"||e.dataset.state==="closed"||l.target.closest("button, a")||(i=l.pointerId,r=l.clientX,o=l.timeStamp,a=0)}),e.addEventListener("pointermove",l=>{l.pointerId===i&&(a=l.clientX-r,!("swiping"in e.dataset)&&Math.abs(a)>6&&(e.dataset.swiping="",e.setPointerCapture?.(l.pointerId)),"swiping"in e.dataset&&e.style.setProperty(n,`${a}px`))});const s=l=>{if(l.pointerId!==i||(i=null,!("swiping"in e.dataset)))return;delete e.dataset.swiping;const c=Math.abs(a)/Math.max(1,l.timeStamp-o);l.type==="pointerup"&&(Math.abs(a)>80||Math.abs(a)>24&&c>.5)?(e.style.setProperty(`--${I}-toast-out`,a>0?"110%":"-110%"),t()):e.style.setProperty(n,"0px")};e.addEventListener("pointerup",s),e.addEventListener("pointercancel",s)}function _e(e){Ge(Xd,Ax,Kt,Ab);const t=Mb(),n=_("li",{className:`${I}-ui-toast`});let r={...e},o=0,a=0,i=0;const s=()=>{clearTimeout(o),n.isConnected&&(n.dataset.state="closed",Vs(t),setTimeout(()=>n.remove(),So(n)==="off"?150:240))},l=u=>{clearTimeout(o),a=u,i=Date.now(),u>0&&(o=window.setTimeout(s,u))},c=()=>{const u=r.variant??"default";n.className=Xe(`${I}-ui-toast`,`${I}-ui-toast--${u}`,r.className),n.setAttribute("role",u==="destructive"?"alert":"status"),n.setAttribute("aria-live",u==="destructive"?"assertive":"polite");const d=Tb[u],p=_("button",{type:"button",className:`${I}-ui-toast__close`,onClick:s},[ut("x")]);p.setAttribute("aria-label",dn("dismiss")),n.replaceChildren(...[d?ut(d,Xe(`${I}-ui-toast__icon`,u==="loading"&&`${I}-ui-spin`)):null,_("div",{className:`${I}-ui-toast__text`},[_("div",{className:`${I}-ui-toast__title`,textContent:r.title}),r.description?_("div",{className:`${I}-ui-toast__description`,textContent:r.description}):null]),r.action?_("button",{type:"button",className:`${I}-ui-btn ${I}-ui-btn--outline ${I}-ui-btn--size-sm`,textContent:r.action.label,onClick:()=>{r.action.onClick(),s()}}):null,r.link?$b(r.link,s):null,p].filter(x=>!!x));const h=u==="loading"?0:u==="destructive"?6e3:4e3;l(r.duration??h)};return n.addEventListener("mouseenter",()=>{a&&(clearTimeout(o),a=Math.max(0,a-(Date.now()-i)))}),n.addEventListener("mouseleave",()=>a&&l(a)),zb(n,s),c(),t.prepend(n),Array.from(t.children).slice(Lb).forEach(u=>u.remove()),Vs(t),{element:n,dismiss:s,update:u=>{r={...r,...u},c(),Vs(t)}}}const $n=".__P__-ui-progress.__P__-ui-progress--circle",Ib=Ie("progress-circle",277,String.raw`
${$n} { display: inline-block; flex: none; width: var(--__P__-ui-ring-size, 40px); height: var(--__P__-ui-ring-size, 40px); overflow: visible; border-radius: 0; background: none; vertical-align: middle; }
${$n} .__P__-ui-progress__ring { display: block; width: 100%; height: 100%; overflow: visible; rotate: -90deg; }
${$n} :is(.__P__-ui-progress__track, .__P__-ui-progress__arc, .__P__-ui-progress__wave) { fill: none; stroke-width: 4px; }
${$n} .__P__-ui-progress__track { stroke: color-mix(in srgb, var(--__P__-primary) 20%, transparent); }
${$n} .__P__-ui-progress__arc { stroke: var(--__P__-primary); stroke-linecap: round; stroke-dasharray: var(--__P__-ui-arc, 0 100); transition: stroke-dasharray ${X.slow} ${X.out}, opacity ${X.fast} ${X.out}; }
${$n}[aria-valuenow="0"] .__P__-ui-progress__arc { opacity: 0; }
${$n} .__P__-ui-progress__wave { display: none; }
${$n}[data-state="indeterminate"] .__P__-ui-progress__ring { animation: __P__-ui-ring-spin 1.4s linear infinite; }
${$n}[data-state="indeterminate"] .__P__-ui-progress__arc { transition: none; animation: __P__-ui-ring-dash 1.4s ease-in-out infinite; }
@keyframes __P__-ui-ring-spin { from { rotate: -90deg; } to { rotate: 270deg; } }
@keyframes __P__-ui-ring-dash {
  0% { stroke-dasharray: 1 100; stroke-dashoffset: 0; }
  50% { stroke-dasharray: 65 100; stroke-dashoffset: -12; }
  100% { stroke-dasharray: 1 100; stroke-dashoffset: -99; }
}
`),Rb=Ie("progress-motion",275,Be({".__P__-ui-progress__indicator":{transition:`transform ${X.slow} ${X.out}`}})),Ga=20,Uu=8/(2*Math.PI*Ga)*100;function Db(){const e=Math.round(2*Math.PI*Ga/15),t=[];for(let n=0;n<=360;n+=2){const r=n*Math.PI/180,o=Ga+1.6*Math.sin(e*r);t.push(`${(24+o*Math.cos(r)).toFixed(2)} ${(24+o*Math.sin(r)).toFixed(2)}`)}return`M${t.join("L")}`}function Ob(){const e=t=>mt("circle",{class:`${I}-ui-progress__${t}`,cx:24,cy:24,r:Ga,pathLength:100});return mt("svg",{class:`${I}-ui-progress__ring`,viewBox:"0 0 48 48","aria-hidden":"true",focusable:"false"},[e("track"),mt("path",{class:`${I}-ui-progress__wave`,d:Db(),pathLength:100}),e("arc")])}function Bb(e={}){const t=e.shape==="circle";Ge(Lx,Kt,Rb),t&&Ge(Ib);const n=_("div",{className:Xe(`${I}-ui-progress`,t&&`${I}-ui-progress--circle`,e.className)},[t?Ob():_("div",{className:`${I}-ui-progress__indicator`})]);return n.setAttribute("role","progressbar"),n.setAttribute("aria-valuemin","0"),n.setAttribute("aria-valuemax",String(e.max??100)),e.ariaLabel&&n.setAttribute("aria-label",e.ariaLabel),t&&e.size&&n.style.setProperty(`--${I}-ui-ring-size`,`${e.size}px`),qr(n,e.value??null),n}function qr(e,t){const n=Number(e.getAttribute("aria-valuemax"))||100,r=e.firstElementChild,o=e.classList.contains(`${I}-ui-progress--circle`);if(t===null){e.removeAttribute("aria-valuenow"),e.dataset.state="indeterminate",delete e.dataset.edge,r&&!o&&(r.style.transform="");return}const a=Math.max(0,Math.min(n,t));e.setAttribute("aria-valuenow",String(a)),e.dataset.state=a>=n?"complete":"loading";const i=a/n;if(i<=.1?e.dataset.edge="start":i>=.95?e.dataset.edge="end":delete e.dataset.edge,o){const s=i*100,l=Math.max(0,100-s-2*Uu);e.style.setProperty(`--${I}-ui-arc`,`${s.toFixed(2)} 100`),e.style.setProperty(`--${I}-ui-rest`,`${l.toFixed(2)} 100`),e.style.setProperty(`--${I}-ui-rest-offset`,`${(-(s+Uu)).toFixed(2)}`)}else r&&(r.style.transform=`translateX(-${100-i*100}%)`)}function qb(e){return Ge(Tx),_("div",{className:Xe(`${I}-ui-empty`,e.className)},[e.icon?_("div",{className:`${I}-ui-empty__icon`},[ut(e.icon)]):null,_("p",{className:`${I}-ui-empty__title`,textContent:e.title}),e.description?_("p",{className:`${I}-ui-empty__description`,textContent:e.description}):null,e.action?_("div",{className:`${I}-ui-empty__action`},[e.action]):null])}const Hb=Ie("set-row",410,String.raw`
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
`),Ub=Ie("swatches",420,String.raw`
.__P__-ui-sw { display: block; width: 100%; height: 100%; }
.__P__-ui-sw-dot { display: block; width: 18px; height: 18px; border-radius: 999px; box-shadow: 0 0 0 2px rgba(255,255,255,.18), 0 1px 3px rgba(0,0,0,.3); }
.__P__-ui-sw-dot--none { background: transparent; border: 1.5px dashed var(--__P__-muted-foreground); box-shadow: none; }
.__P__-ui-sw-text { font-size: 18px; line-height: 1; color: var(--__P__-muted-foreground); }
.__P__-ui-sw-corner { display: block; width: 26px; height: 26px; background: var(--__P__-primary); opacity: .85; }
.__P__-ui-sw-backdrop { display: grid; place-items: center; color: var(--__P__-t-text); }
.__P__-ui-sw-backdrop .__P__-ui-icon { width: 18px; height: 18px; opacity: .7; }
.__P__-ui-sw-font { font-size: 17px; line-height: 1; color: var(--__P__-foreground); }
`);function ke(e){Ge(Hb);const t=_("div",{className:`${I}-ui-set__example`});t.setAttribute("aria-live","polite");const n=_("div",{className:Xe(`${I}-ui-set`,e.stacked&&`${I}-ui-set--stack`,e.className)},[_("div",{className:`${I}-ui-set__label`},[Et(e.label),e.badge?_("span",{className:`${I}-ui-set__badge`,textContent:Et(e.badge)}):null]),_("div",{className:`${I}-ui-set__control`},[e.control,e.unit?_("span",{className:`${I}-ui-set__unit`,textContent:Et(e.unit)}):null]),e.hint?_("div",{className:`${I}-ui-set__hint`,textContent:Et(e.hint)}):null,t]);return Fb(n,e.example??null),n}function Fb(e,t){const n=e.querySelector(`:scope > .${I}-ui-set__example`);if(!n)return;const r=Et(t);n.textContent=r,n.hidden=!r}function jb(e){Ge(Ub);const t=_("span",{className:`${I}-ui-sw`});return t.style.background=`linear-gradient(90deg, ${e.bg} 0 42%, ${e.surface} 42% 76%, ${e.accent} 76%)`,t}const Ya={min:.05,max:20};function Hr(e,t,n=!1){if(e.width<=0||e.height<=0||t.width<=0||t.height<=0)return 1;const r=Math.min(t.width/e.width,t.height/e.height);return n?r:Math.min(r,1)}function Ur(e,t,n){return{zoom:n,x:(t.width-e.width*n)/2,y:(t.height-e.height*n)/2}}const Fu=(e,t=Ya)=>Math.min(t.max,Math.max(t.min,e));function fr(e,t,n,r,o=Ya){const a=Fu(t,o),i=a/e.zoom;return{zoom:a,x:n-(n-e.x)*i,y:r-(r-e.y)*i}}function Wb(e,t,n,r,o=Ya){const a=Fu(e.view.zoom*(t/(e.distance||1)),o),i=fr(e.view,a,e.midX,e.midY,{min:a,max:a});return{zoom:a,x:i.x+(n-e.midX),y:i.y+(r-e.midY)}}const tr=(e,t)=>e<=t*1.01,Kb=(e,t,n)=>({x:(t-e.x)/e.zoom,y:(n-e.y)/e.zoom}),Vb=(e,t,n)=>({x:e.x+t*e.zoom,y:e.y+n*e.zoom}),gr=e=>1-(1-e)**3;function Gb(e,t=1.1){const n=e-1;return 1+(t+1)*n**3+t*n**2}const xr=(e,t,n)=>e+(t-e)*n;function Xa(e,t,n){if(n===0)return{...e};if(n===1)return{...t};if(Math.abs(t.zoom-e.zoom)<=1e-9*Math.max(e.zoom,t.zoom)||e.zoom<=0||t.zoom<=0)return{zoom:xr(e.zoom,t.zoom,n),x:xr(e.x,t.x,n),y:xr(e.y,t.y,n)};const r=e.zoom*(t.zoom/e.zoom)**n,o=(e.x-t.x)/(t.zoom-e.zoom),a=(e.y-t.y)/(t.zoom-e.zoom),i=e.x+o*e.zoom,s=e.y+a*e.zoom;return{zoom:r,x:i-o*r,y:s-a*r}}function Yb(e,t,n=80){const r=e.filter(s=>s.t>=t-n&&s.t<=t),o=r[0],a=r[r.length-1];if(!o||!a||a.t-o.t<1)return{x:0,y:0};const i=a.t-o.t;return{x:(a.x-o.x)/i,y:(a.y-o.y)/i}}function Gs(e,t,n){const r=t.width-e.width*n,o=t.height-e.height*n;return{minX:Math.min(0,r),maxX:Math.max(0,r),minY:Math.min(0,o),maxY:Math.max(0,o)}}function Xb(e,t,n,r,o,a=325){const i=Gs(r,o,e.zoom),s=Math.exp(-n/a),l=(h,x,b,f)=>{let y=h+x*a*(1-s),k=x*s;return x>0&&y>f?(y=Math.max(h,f),k=0):x<0&&y<b&&(y=Math.min(h,b),k=0),[y,k]},[c,u]=l(e.x,t.x,i.minX,i.maxX),[d,p]=l(e.y,t.y,i.minY,i.maxY);return{view:{zoom:e.zoom,x:c,y:d},velocity:{x:u,y:p}}}function Ys(e,t,n=.55){if(!e||t<=0)return 0;const r=e<0?-1:1,o=Math.abs(e);return r*(1-1/(o*n/t+1))*t}function Fr(e,t,n){const r=Gs(t,n,e.zoom);return{zoom:e.zoom,x:Math.min(r.maxX,Math.max(r.minX,e.x)),y:Math.min(r.maxY,Math.max(r.minY,e.y))}}function Jb(e,t,n){const r=Gs(t,n,e.zoom),o=(a,i,s,l)=>a>s?s+Ys(a-s,l):a<i?i+Ys(a-i,l):a;return{zoom:e.zoom,x:o(e.x,r.minX,r.maxX,n.width),y:o(e.y,r.minY,r.maxY,n.height)}}function Zb(e,t,n){return e>n&&n>0?n*(e/n)**.35:e<t&&t>0?t*(e/t)**.5:e}function Qb(e,t=0,n=!1){if(!e)return 1;const r=t===1?e*40:t===2?e*800:e;return n?Math.exp(-Math.max(-50,Math.min(50,r))/100):Math.abs(r)>=50?r>0?.85:1.15:1.15**(-r/50)}const Ja=e=>(Math.round(e)%4+4)%4,To=(e,t)=>Ja(t)%2?{width:e.height,height:e.width}:{width:e.width,height:e.height};function e_(e,t,n,r){switch(Ja(t)){case 1:return{x:e.height-r,y:n};case 2:return{x:e.width-n,y:e.height-r};case 3:return{x:r,y:e.width-n};default:return{x:n,y:r}}}function t_(e,t,n,r){switch(Ja(t)){case 1:return{x:r,y:e.height-n};case 2:return{x:e.width-n,y:e.height-r};case 3:return{x:e.width-r,y:n};default:return{x:n,y:r}}}const Za=`opacity ${X.dur} ${X.out}, transform ${X.slow} ${X.spring}, background-color 0.15s, color 0.15s, border-color 0.15s`,Mo=e=>`translateY(calc(${e}px * ${X.k}))`,Qa=e=>`translate(calc(${e}px * ${X.k}), -50%)`,n_=Ie("zoom-canvas",460,Be({".__P__-ui-zoom":{position:"relative",overflow:"hidden",touchAction:"none",userSelect:"none",WebkitUserSelect:"none",WebkitTouchCallout:"none",cursor:"grab"},".__P__-ui-zoom--grabbing":{cursor:"grabbing"},".__P__-ui-zoom__canvas":{position:"absolute",top:0,left:0,display:"block",transition:`opacity ${X.dur} linear`}})),r_=Ie("lightbox",465,Be({".__P__-ui-lightbox":{position:"fixed",inset:0,zIndex:Ir.overlay,color:"var(--__P__-foreground)",opacity:0,visibility:"hidden",transition:`opacity ${X.dur} ${X.out}, visibility ${X.dur}`,outline:"none"},".__P__-ui-lightbox__backdrop":{position:"absolute",inset:0,background:"var(--__P__-overlay)",transition:`opacity ${X.dur} ${X.out}`},".__P__-ui-lightbox--open":{opacity:1,visibility:"visible"},".__P__-ui-lightbox--hero":{opacity:1,visibility:"visible"},".__P__-ui-lightbox--hero .__P__-ui-lightbox__backdrop":{opacity:0},".__P__-ui-lightbox:not(.__P__-ui-lightbox--open)":{pointerEvents:"none"},".__P__-ui-lightbox [hidden]":{display:"none !important"},".__P__-ui-lightbox__stage":{position:"absolute",inset:0},".__P__-ui-lightbox--loading:not(.__P__-ui-lightbox--preview) .__P__-ui-zoom__canvas":{opacity:.5},".__P__-ui-lightbox--loading .__P__-ui-lightbox__stage::after":{content:'""',position:"absolute",top:"50%",left:"50%",width:"28px",height:"28px",margin:"-14px 0 0 -14px",borderRadius:"50%",border:"3px solid var(--__P__-secondary)",borderTopColor:"var(--__P__-foreground)",pointerEvents:"none",animation:`__P__-ui-lightbox-spin 0.8s linear infinite, __P__-ui-m-fade-in ${X.dur} ${X.out}`},"@keyframes __P__-ui-lightbox-spin":{to:{transform:"rotate(360deg)"}},".__P__-ui-lightbox--dragging .__P__-ui-lightbox__backdrop":{transition:"none"},".__P__-ui-lightbox__error":{position:"absolute",top:"50%",left:"50%",zIndex:1,display:"flex",flexDirection:"column",alignItems:"center",gap:"12px",boxSizing:"border-box",maxWidth:"min(320px, calc(100vw - 32px))",padding:"20px 24px",border:"1px solid var(--__P__-border)",borderRadius:"var(--__P__-radius)",background:"var(--__P__-popover)",color:"var(--__P__-popover-foreground)",boxShadow:"var(--__P__-shadow)",transform:"translate(-50%, -50%)",textAlign:"center",font:"500 14px/20px var(--__P__-font, inherit)",animation:`__P__-ui-m-pop-in ${X.dur} ${X.spring}`},".__P__-ui-lightbox__error > svg.__P__-ui-icon":{width:"40px",height:"40px",opacity:.6},".__P__-ui-lightbox__actions":{position:"absolute",top:"max(16px, env(safe-area-inset-top))",right:"max(16px, env(safe-area-inset-right))",zIndex:2,display:"flex",flexWrap:"wrap",justifyContent:"flex-end",gap:"8px",opacity:0,transform:Mo(-10),transition:Za},'.__P__-ui-lightbox__actions [data-state="on"]':{background:"var(--__P__-primary)",color:"var(--__P__-primary-foreground)"},".__P__-ui-lightbox__nav":{position:"absolute",top:"50%",zIndex:2,width:"44px",height:"72px",transform:"translateY(-50%)",opacity:0,transition:Za},".__P__-ui-lightbox__nav svg.__P__-ui-icon":{width:"24px",height:"24px"},".__P__-ui-lightbox__nav--prev":{left:"max(16px, env(safe-area-inset-left))",transform:Qa(-12)},".__P__-ui-lightbox__nav--next":{right:"max(16px, env(safe-area-inset-right))",transform:Qa(12)},".__P__-ui-lightbox__counter":{position:"absolute",top:"max(16px, env(safe-area-inset-top))",left:"max(16px, env(safe-area-inset-left))",zIndex:2,padding:"4px 10px",borderRadius:"999px",background:"var(--__P__-secondary)",color:"var(--__P__-secondary-foreground)",font:"500 12px/20px var(--__P__-font, inherit)",fontVariantNumeric:"tabular-nums",pointerEvents:"none",opacity:0,transform:Mo(-10),transition:Za},".__P__-ui-lightbox__bottom":{position:"absolute",left:0,right:0,bottom:0,zIndex:2,display:"flex",flexDirection:"column",alignItems:"center",gap:"10px",padding:"0 max(16px, env(safe-area-inset-right)) max(16px, env(safe-area-inset-bottom)) max(16px, env(safe-area-inset-left))",pointerEvents:"none",opacity:0,transform:Mo(10),transition:Za},".__P__-ui-lightbox__caption":{maxWidth:"min(720px, 100%)",maxHeight:"30vh",overflow:"auto",padding:"6px 12px",borderRadius:"var(--__P__-radius, 8px)",background:"var(--__P__-secondary)",color:"var(--__P__-secondary-foreground)",font:"400 13px/19px var(--__P__-font, inherit)",textAlign:"center",pointerEvents:"auto"},".__P__-ui-lightbox__thumbs":{display:"flex",gap:"6px",maxWidth:"100%",overflowX:"auto",padding:"4px",scrollbarWidth:"none",pointerEvents:"auto"},".__P__-ui-lightbox__thumb":{flex:"0 0 auto",width:"56px",height:"56px",padding:0,border:0,borderRadius:"6px",overflow:"hidden",background:"var(--__P__-secondary)",cursor:"pointer",opacity:.55,transition:`opacity ${X.fast} ${X.out}, transform ${X.dur} ${X.spring}, box-shadow ${X.fast}`},".__P__-ui-lightbox__thumb > img":{display:"block",width:"100%",height:"100%",objectFit:"cover"},".__P__-ui-lightbox__thumb:hover":{opacity:.85},".__P__-ui-lightbox__thumb:active":{transform:`scale(calc(1 - 0.08 * ${X.k}))`},".__P__-ui-lightbox__thumb:focus-visible":{outline:"2px solid var(--__P__-ring, currentColor)",outlineOffset:"2px"},'.__P__-ui-lightbox__thumb[aria-current="true"]':{opacity:1,boxShadow:"0 0 0 2px var(--__P__-foreground)",transform:`translateY(calc(-2px * ${X.k}))`},".__P__-ui-lightbox__progress":{position:"absolute",top:0,left:0,right:0,zIndex:2,height:"3px",background:"var(--__P__-primary)",transform:"scaleX(0)",transformOrigin:"left",pointerEvents:"none"},".__P__-ui-lightbox__progress--a":{animation:"__P__-ui-lightbox-fill-a var(--__P__-lightbox-slide, 4s) linear forwards"},".__P__-ui-lightbox__progress--b":{animation:"__P__-ui-lightbox-fill-b var(--__P__-lightbox-slide, 4s) linear forwards"},"@keyframes __P__-ui-lightbox-fill-a":{to:{transform:"scaleX(1)"}},"@keyframes __P__-ui-lightbox-fill-b":{to:{transform:"scaleX(1)"}},".__P__-ui-lightbox__status":{position:"absolute",width:"1px",height:"1px",overflow:"hidden",clipPath:"inset(50%)",whiteSpace:"nowrap"},".__P__-ui-lightbox--open .__P__-ui-lightbox__actions, .__P__-ui-lightbox--open .__P__-ui-lightbox__counter, .__P__-ui-lightbox--open .__P__-ui-lightbox__bottom":{opacity:1,transform:"none",transitionDelay:"0.06s"},".__P__-ui-lightbox--open .__P__-ui-lightbox__nav":{opacity:1,transform:"translateY(-50%)",transitionDelay:"0.06s"},[[":is(.__P__-ui-lightbox--idle, .__P__-ui-lightbox--dragging) .__P__-ui-lightbox__actions",":is(.__P__-ui-lightbox--idle, .__P__-ui-lightbox--dragging) .__P__-ui-lightbox__counter"].map(e=>`.__P__-ui-lightbox--open${e}`).join(", ")]:{opacity:0,transform:Mo(-10),pointerEvents:"none",transitionDelay:"0s"},".__P__-ui-lightbox--open:is(.__P__-ui-lightbox--idle, .__P__-ui-lightbox--dragging) .__P__-ui-lightbox__bottom":{opacity:0,transform:Mo(10),transitionDelay:"0s"},".__P__-ui-lightbox--open:is(.__P__-ui-lightbox--idle, .__P__-ui-lightbox--dragging) .__P__-ui-lightbox__bottom > *":{pointerEvents:"none"},".__P__-ui-lightbox--open:is(.__P__-ui-lightbox--idle, .__P__-ui-lightbox--dragging) .__P__-ui-lightbox__nav":{opacity:0,pointerEvents:"none",transitionDelay:"0s"},".__P__-ui-lightbox--open:is(.__P__-ui-lightbox--idle, .__P__-ui-lightbox--dragging) .__P__-ui-lightbox__nav--prev":{transform:Qa(-12)},".__P__-ui-lightbox--open:is(.__P__-ui-lightbox--idle, .__P__-ui-lightbox--dragging) .__P__-ui-lightbox__nav--next":{transform:Qa(12)},".__P__-ui-lightbox__counter--tick-a":{animation:`__P__-ui-lightbox-tick-a 0.28s ${X.spring}`},".__P__-ui-lightbox__counter--tick-b":{animation:`__P__-ui-lightbox-tick-b 0.28s ${X.spring}`},"@keyframes __P__-ui-lightbox-tick-a":{from:{opacity:.4,transform:`translateY(calc(4px * ${X.k})) scale(calc(1 - 0.1 * ${X.k}))`},to:{opacity:1,transform:"none"}},"@keyframes __P__-ui-lightbox-tick-b":{from:{opacity:.4,transform:`translateY(calc(4px * ${X.k})) scale(calc(1 - 0.1 * ${X.k}))`},to:{opacity:1,transform:"none"}},".__P__-ui-lightbox__layer":{position:"absolute",inset:0,zIndex:3,pointerEvents:"none"},".__P__-ui-lightbox__layer > *":{pointerEvents:"auto"},".__P__-ui-lightbox--static, .__P__-ui-lightbox--static :is(.__P__-ui-lightbox__backdrop, .__P__-ui-zoom__canvas, .__P__-ui-lightbox__actions, .__P__-ui-lightbox__nav, .__P__-ui-lightbox__counter, .__P__-ui-lightbox__bottom, .__P__-ui-lightbox__error, .__P__-ui-lightbox__thumb)":{transition:"none",animation:"none"},"@media (prefers-reduced-motion: reduce)":{".__P__-ui-lightbox, :is(.__P__-ui-lightbox__backdrop, .__P__-ui-zoom__canvas, .__P__-ui-lightbox__actions, .__P__-ui-lightbox__nav, .__P__-ui-lightbox__counter, .__P__-ui-lightbox__bottom, .__P__-ui-lightbox__error, .__P__-ui-lightbox__thumb)":{transition:"none",animation:"none"}}}));function jr(e,t,n){const r=performance.now();let o=!0,a=0;const i=()=>{if(!o)return;const s=e>0?Math.min(1,(performance.now()-r)/e):1;if(t(s),!!o){if(s>=1){o=!1,n?.();return}a=requestAnimationFrame(i)}};return a=requestAnimationFrame(i),{cancel(){o=!1,cancelAnimationFrame(a)}}}function o_(e,t){let n=performance.now(),r=!0,o=0;const a=()=>{if(!r)return;const i=performance.now(),s=Math.min(64,Math.max(0,i-n));n=i;const l=e(s);if(r){if(!l){r=!1,t?.();return}o=requestAnimationFrame(a)}};return o=requestAnimationFrame(a),{cancel(){r=!1,cancelAnimationFrame(o)}}}const ei=260,a_=120,i_=280,s_=300,l_=220,c_=300,d_=340,u_=200,p_=280,h_=320,ju=24,m_=.1,Xs=5,Wu=6,ti=32,Ku=300,Js=e=>{if("naturalWidth"in e)return{width:e.naturalWidth,height:e.naturalHeight};if("videoWidth"in e)return{width:e.videoWidth,height:e.videoHeight};const{width:t,height:n}=e;return typeof t=="number"&&typeof n=="number"?{width:t,height:n}:{width:t.baseVal.value,height:n.baseVal.value}},Nn=e=>!("naturalWidth"in e)||e.complete&&e.naturalWidth>0,Zs=(e,t)=>Math.abs(e.zoom-t.zoom)<1e-9&&Math.abs(e.x-t.x)<.01&&Math.abs(e.y-t.y)<.01,Vu=(e,t)=>{const n=Math.max(t.width/(e.width||1),t.height/(e.height||1));return{zoom:n,x:t.x+(t.width-e.width*n)/2,y:t.y+(t.height-e.height*n)/2}},Gu=(e,t,n)=>({x:xr(e.x,t.x,n),y:xr(e.y,t.y,n),width:xr(e.width,t.width,n),height:xr(e.height,t.height,n)}),Qs=e=>Math.min(1,Math.max(0,e));function f_(e={}){Ge(n_);const t=e.limits??Ya,n=e.ignore??`button, a, input, select, textarea, [contenteditable], [data-${I}-viewer-ignore]`,r=_("canvas",{className:`${I}-ui-zoom__canvas`}),o=_("div",{className:Xe(`${I}-ui-zoom`,e.className)},[r]),a=r.getContext("2d");let i=null,s=null,l=null,c=0,u={width:0,height:0},d={zoom:1,x:0,y:0},p=null,h=0,x,b="mouse",f=!1;const y=new Map;let k=0,v=0,g=-1/0;const w=Array.from({length:ti},()=>({x:0,y:0,t:-1/0}));let P=0,C=0,A=0,E=0,L=null,M=null,q=null,D=null,V=1,U=null,F=0,B=!1,G=null,J=null,te=null,de;const S=()=>e.animate===!1?"off":So(o),z=()=>S()!=="off",N=(Y,ee=1.1)=>Y>=1?1:S()==="subtle"?gr(Y):Gb(Y,ee),W=()=>l?To(l,c):{width:0,height:0},$=()=>l?Hr(W(),u,e.upscale):1,se=()=>Ur(W(),u,$()),R=()=>({x:0,y:0,width:u.width,height:u.height}),j=()=>s&&Nn(s)?s:i;function ne(Y,ee,ae){ae===1?Y.translate(ee.height,0):ae===2?Y.translate(ee.width,ee.height):ae===3&&Y.translate(0,ee.width),ae&&Y.rotate(ae*Math.PI/2)}function ce(Y,ee,ae,me,we,Ne){if(!a)return;if(a.save(),a.scale(r.width/(u.width||r.width||1),r.height/(u.height||r.height||1)),Ne&&U&&(a.beginPath(),a.rect(U.x,U.y,U.width,U.height),a.clip()),a.globalAlpha=Qs(we),Ne&&F){const T=To(ee,ae),O=me.x+T.width*me.zoom/2,K=me.y+T.height*me.zoom/2;a.translate(O,K),a.rotate(F),a.translate(-O,-K)}a.translate(me.x,me.y),a.scale(me.zoom,me.zoom),ne(a,ee,ae),a.imageSmoothingQuality="high";const H=r.width/(u.width||r.width||1),Z=Ne&&Y===i&&te&&te.of===i&&me.zoom*H<=te.scale*1.05?te.bitmap:Y;a.drawImage(Z,0,0,ee.width,ee.height),Ne&&e.afterDraw?.(a,me),a.restore()}function ie(){const Y=J;if(!Y||!l||M==="transition"||B||!tr(d.zoom,$()))return;const ee=d.x-Ur(W(),u,d.zoom).x;if(Math.abs(ee)<.5)return;const ae=ee<0?Y.next:Y.prev;if(!ae||!Nn(ae))return;const me=Js(ae),we=Ur(me,u,Hr(me,u,e.upscale)),Ne=ee+(ee<0?1:-1)*(u.width+ju);ce(ae,me,0,{...we,x:we.x+Ne},1,!1)}function oe(){C&&(cancelAnimationFrame(C),C=0),a&&(a.setTransform(1,0,0,1,0,0),a.clearRect(0,0,r.width,r.height),D&&Nn(D.source)&&D.alpha>0&&ce(D.source,D.size,D.turn,D.view,D.alpha,!1),ie(),!(!i||!l||!Nn(i))&&ce(j(),l,c,d,V,!0))}function be(){e.onViewChange?.(d),A!==E&&(E=A,e.onDismissDrag?.(A))}function he(Y){d=Y,oe(),be()}function Ae(Y){d=Y,C||(C=requestAnimationFrame(()=>{C=0,oe(),be()}))}function ve(){if(!L&&!D&&V===1&&!U&&!F)return;const Y=M==="transition";L?.cancel(),L=null,M=null,q=null;const ee=!!D||V!==1||!!U||!!F;D=null,V=1,U=null,F=0,Y&&G?Zn():ee&&oe()}function Ve(){L=null,M=null,q=null}function Je(Y,ee,ae=N,me="view"){if(ve(),!z()||Zs(d,Y)){he(Y);return}const we=d;M=me,L=jr(ee,Ne=>he(Xa(we,Y,Ne>=1?1:ae(Ne))),Ve)}function it(Y){if(ve(),!l)return;let ee=Y;const ae=Math.hypot(ee.x,ee.y);ae>Xs&&(ee={x:ee.x/ae*Xs,y:ee.y/ae*Xs}),M="fling",L=o_(me=>{if(!l)return!1;const we=Xb(d,ee,me,W(),u);return ee=we.velocity,he(we.view),Math.hypot(ee.x,ee.y)>.01},Ve)}function lt(Y={}){if(!l)return;const ee=se();Y.animate===!1?(ve(),he(ee)):Je(ee,ei)}function ue(){clearTimeout(de),!(e.mipmap===!1||typeof createImageBitmap!="function")&&(de=setTimeout(Se,120))}function fe(){te?.bitmap.close(),te=null}function Se(){const Y=i;if(f||!Y||!l||!("naturalWidth"in Y)||!Nn(Y)||!u.width)return;const ee=window.devicePixelRatio||1,ae=Math.max(Hr(l,u),Hr(To(l,1),u))*ee;if(ae>.6){fe();return}if(te&&te.of===Y&&Math.abs(te.scale-ae)/ae<.25)return;const me=Math.max(1,Math.round(l.width*ae)),we=Math.max(1,Math.round(l.height*ae));createImageBitmap(Y,{resizeWidth:me,resizeHeight:we,resizeQuality:"high"}).then(Ne=>{if(f||i!==Y){Ne.close();return}fe(),te={bitmap:Ne,of:Y,scale:me/(l?.width||me)},!L&&!p&&oe()},()=>{})}function Q(){const Y=o.clientWidth||u.width,ee=o.clientHeight||u.height;if(!Y||!ee)return;const ae=!!l&&tr(d.zoom,$())&&d.zoom>=$()*.99,me=window.devicePixelRatio||1,we=Y!==u.width||ee!==u.height;le(),u={width:Y,height:ee},r.width=Math.round(Y*me),r.height=Math.round(ee*me),r.style.width=`${Y}px`,r.style.height=`${ee}px`,ae&&M!=="exit"&&M!=="transition"&&!p?lt({animate:!1}):oe(),we&&i&&ue()}function le(){const Y=r.getBoundingClientRect();k=Y.left,v=Y.top}const ye=Y=>(le(),{x:Y.left-k,y:Y.top-v,width:Y.width,height:Y.height}),$e=Y=>{const ee=Y;return!!ee&&ee!==r&&!!ee.closest?.(n)},Pe=(Y,ee)=>{const ae=W();return Y>=d.x&&ee>=d.y&&Y<=d.x+ae.width*d.zoom&&ee<=d.y+ae.height*d.zoom};function Te(Y,ee,ae){const me=w[P];me.x=Y,me.y=ee,me.t=ae,P=(P+1)%ti}function Ue(Y,ee){for(const ae of w)ae.t=-1/0;Te(Y,ee,performance.now())}function Ze(){const Y=[];for(let ee=0;ee<ti;ee++){const ae=w[(P+ee)%ti];ae.t>-1/0&&Y.push(ae)}return Yb(Y,performance.now())}function Ce(){if(!l)return!1;const Y=$();let ee=d.zoom<=Y*1.01?se():d;const ae=Math.min(t.max,Math.max(Math.min(Y,t.max),ee.zoom));if(ae!==ee.zoom){const me=u.width/2,we=u.height/2;ee=fr(ee,ae,me,we,{min:ae,max:ae})}return ee=Fr(ee,W(),u),Zs(d,ee)?!1:(Je(ee,i_,gr),!0)}const Fe=Y=>{if(!l||B)return;Y.preventDefault();const ee=performance.now();ee-g>300&&le(),g=ee;const ae=Y.clientX-k,me=Y.clientY-v,we=Y.ctrlKey;if(e.wheel==="pan"&&!we){ve();const Z=Y.deltaMode===1?40:Y.deltaMode===2?u.height:1;Ae(Fr({zoom:d.zoom,x:d.x-Y.deltaX*Z,y:d.y-Y.deltaY*Z},W(),u));return}const Ne=Qb(Y.deltaY,Y.deltaMode,we);if(Ne===1)return;if(!we&&(Ne===.85||Ne===1.15)&&z()){const Z=M==="wheel"&&q?q:d,T=Fr(fr(Z,Z.zoom*Ne,ae,me,t),W(),u);Je(T,a_,gr,"wheel"),M==="wheel"&&(q=T);return}ve(),Ae(Fr(fr(d,d.zoom*Ne,ae,me,t),W(),u))},je=Y=>{if(b=Y.pointerType,!l||B||Y.pointerType==="mouse"&&Y.button!==0||$e(Y.target))return;Y.preventDefault(),ve();try{o.setPointerCapture(Y.pointerId)}catch{}y.size||le();const ee={x:Y.clientX-k,y:Y.clientY-v};if(y.set(Y.pointerId,ee),y.size===1){const ae=tr(d.zoom,$());p={startX:ee.x,startY:ee.y,startView:d,startTime:Date.now(),moved:!1,pinched:!1,pinch:null,mode:ae?"swipe":"pan",fromFit:ae},Ue(ee.x,ee.y),o.classList.add(`${I}-ui-zoom--grabbing`)}else if(y.size===2&&p){const[ae,me]=[...y.values()];p.pinch={view:d,distance:Math.hypot(ae.x-me.x,ae.y-me.y)||1,midX:(ae.x+me.x)/2,midY:(ae.y+me.y)/2},p.moved=!0,p.pinched=!0,p.mode="pan",A=0}},Ye=Y=>{const ee=y.get(Y.pointerId),ae=p;if(!ee||!ae)return;if(Y.preventDefault(),ee.x=Y.clientX-k,ee.y=Y.clientY-v,ae.pinch&&y.size>=2){let H=null,Z=null;for(const pe of y.values())H?Z||(Z=pe):H=pe;if(!H||!Z)return;const T=Math.hypot(H.x-Z.x,H.y-Z.y)||1,O=ae.pinch.view.zoom*(T/ae.pinch.distance),K=$(),ge=Zb(O,Math.min(K,t.max),t.max);Ae(Wb(ae.pinch,T,(H.x+Z.x)/2,(H.y+Z.y)/2,{min:ge,max:ge}));return}Te(ee.x,ee.y,performance.now());const me=ee.x-ae.startX,we=ee.y-ae.startY;if(!ae.moved){if(Math.abs(me)<=Wu&&Math.abs(we)<=Wu)return;ae.moved=!0,clearTimeout(x),ae.mode==="swipe"&&e.onDismiss&&Math.abs(we)>Math.abs(me)&&(ae.mode="dismiss")}const Ne=ae.startView;if(ae.mode==="pan")Ae(Jb({zoom:Ne.zoom,x:Ne.x+me,y:Ne.y+we},W(),u));else if(ae.mode==="swipe"){const H=me<0?J?.hasNext:J?.hasPrev,Z=!!e.onSwipe&&H!==!1;Ae({zoom:Ne.zoom,x:Ne.x+(Z?me:Ys(me,u.width||1)),y:Ne.y})}else A=Qs(Math.abs(we)/((u.height||1)/2)),Ae({zoom:Ne.zoom,x:Ne.x,y:Ne.y+we})},gt=Y=>{const ee=y.get(Y.pointerId);if(!ee)return;y.delete(Y.pointerId);const ae=p;if(!ae)return;if(y.size===1&&ae.pinch){const[pe]=[...y.values()];p={...ae,pinch:null,startX:pe.x,startY:pe.y,startView:d,mode:"pan"},Ue(pe.x,pe.y);return}if(y.size>0)return;p=null,o.classList.remove(`${I}-ui-zoom--grabbing`),C&&(oe(),be());const me=Y.type==="pointerup",we=$();if(ae.pinched){if(me&&ae.fromFit&&d.zoom<we*.7&&e.onDismiss?.())return;Ce();return}if(!ae.moved){me&&rt(ee.x,ee.y,Y.pointerType),!L&&Math.abs(d.zoom-we)<=we*.01&&!Zs(d,se())&&lt();return}const Ne=me?Ze():{x:0,y:0};if(ae.mode==="pan"){if(Ce())return;me&&z()&&Math.hypot(Ne.x,Ne.y)>m_&&it(Ne);return}if(ae.mode==="dismiss"){const pe=ee.y-ae.startY,Me=Math.abs(pe)>(u.height||0)*.15||Math.abs(pe)>120,et=Math.abs(Ne.y)>.5&&Math.sign(Ne.y)===Math.sign(pe)&&Math.abs(pe)>20;if(me&&(Me||et)&&e.onDismiss?.())return;A=0,be(),lt();return}const H=ee.x-ae.startX,Z=Math.abs(H)>60&&Date.now()-ae.startTime<600,T=Math.abs(H)>(u.width||0)*.3,O=Math.abs(Ne.x)>.35&&Math.abs(H)>20,K=Math.abs(Ne.x)>.2&&Math.sign(Ne.x)!==Math.sign(H);me&&(Z||T||O)&&!K&&e.onSwipe?.(H<0?1:-1)||lt()};function rt(Y,ee,ae){const me=Pe(Y,ee);if(ae==="mouse"){e.onTap?.(Y,ee,me,ae);return}const we=Date.now();if(clearTimeout(x),we-h<Ku){h=0,It(Y,ee);return}h=we,e.onTap&&(x=setTimeout(()=>{h=0,e.onTap?.(Y,ee,me,ae)},Ku))}function It(Y,ee){const ae=$();d.zoom>ae*1.05?lt():Je(Fr(fr(d,ae*(e.doubleTapZoom??2.5),Y,ee,t),W(),u),ei)}const jt=Y=>{!l||B||b!=="mouse"||$e(Y.target)||(le(),It(Y.clientX-k,Y.clientY-v))};function ht(Y){Ve(),D=null,V=1,U=null,F=0,Y(),G&&Zn()}function wt(Y,ee,ae){if(l){if(ae.type==="slide"&&Y){const me=ae.direction,we=u.width+ju,Ne=Hr(To(Y.size,Y.turn),u,e.upscale),H=tr(Y.view.zoom,Ne)?Y.view.x-Ur(To(Y.size,Y.turn),u,Y.view.zoom).x:0,Z=-me*we-H,T=H+me*we,O=s_*Math.min(1,Math.max(.45,Math.abs(Z)/we)),K=Y.view;D=Y,he({...ee,x:ee.x+T}),M="transition",L=jr(O,ge=>{const pe=Z*N(ge,.7);D&&(D.view={...K,x:K.x+pe}),he({...ee,x:ee.x+T+pe})},()=>ht(()=>he(ee)));return}if(ae.type==="appear"){const me=ae.from?ye(ae.from):null,we=!!me&&me.width>0&&me.height>0,Ne=S()==="subtle"?.97:.92,H=we?Vu(W(),me):Ur(W(),u,ee.zoom*Ne),Z=R();V=we?1:0,U=we?me:null,he(H),M="transition",L=jr(we?d_:c_,T=>{const O=N(T,we?.6:1.1);we||(V=gr(T)),U&&me&&(U=Gu(me,Z,Qs(O))),he(Xa(H,ee,O))},()=>ht(()=>he(ee)));return}D=Y,V=0,he(ee),M="transition",L=jr(l_,me=>{const we=gr(me);V=we,D&&(D.alpha=1-we),oe()},()=>ht(oe))}}function Zn(){const Y=G;if(G=null,!Y||!l||!i)return;const ee=W(),ae=tr(d.zoom,$())&&d.zoom>=$()*.99,me=Nn(i)?{source:i,size:l,turn:c,view:{...d},alpha:1}:null;i=Y.source,l=Y.size,fe(),ue();const we=W();if(!(Math.abs(ee.width/(ee.height||1)-we.width/(we.height||1))<=.02*(we.width/(we.height||1)))){me&&z()&&!p?wt(me,se(),{type:"fade"}):he(se());return}const H=ee.width/(we.width||1),Z=T=>({zoom:T.zoom*H,x:T.x,y:T.y});if(d=Z(d),p){p.startView=Z(p.startView),p.pinch&&(p.pinch={...p.pinch,view:Z(p.pinch.view)}),oe();return}ae?Je(se(),ei,gr):oe()}o.addEventListener("wheel",Fe,{passive:!1}),o.addEventListener("pointerdown",je),o.addEventListener("pointermove",Ye),o.addEventListener("pointerup",gt),o.addEventListener("pointercancel",gt),o.addEventListener("lostpointercapture",gt),o.addEventListener("dblclick",jt);let Rt=null;return typeof ResizeObserver=="function"?(Rt=new ResizeObserver(()=>Q()),Rt.observe(o)):window.addEventListener("resize",Q),{element:o,canvas:r,setSource(Y,ee={}){if(ee.upgrade&&Y&&i&&l&&!ee.keepView){if(G={source:Y,size:ee.size??Js(Y)},M==="transition"||M==="exit")return;L&&(L.cancel(),Ve()),Zn();return}G=null;const ae=j(),me=ae&&l&&Nn(ae)?{source:ae,size:l,turn:c,view:{...d},alpha:1}:null;if(ve(),i=Y,s=null,fe(),l=Y?ee.size??Js(Y):null,ee.keepView||(c=0),A=0,u.width||Q(),Y&&ue(),!Y||!l||ee.keepView){oe();return}const we=se();ee.transition&&z()&&Nn(Y)&&!B?wt(me,we,ee.transition):he(we)},setDisplay(Y){s=Y,oe()},setNeighbours(Y){J=Y,!L&&l&&tr(d.zoom,$())&&Math.abs(d.x-Ur(W(),u,d.zoom).x)>=.5&&oe()},contentSize:()=>l?{...l}:null,getView:()=>({...d}),setView:Y=>{ve(),he({...Y})},fitZoom:$,fit:lt,zoomTo(Y,ee=u.width/2,ae=u.height/2,me={}){const we=fr(d,Y,ee,ae,t);me.animate===!1?(ve(),he(we)):Je(we,ei)},rotate(Y,ee={}){const ae=Math.round(Y);if(!l||B||!ae)return;ve();const me=tr(d.zoom,$()),we=W(),Ne=d.x+we.width*d.zoom/2,H=d.y+we.height*d.zoom/2;c=Ja(c+ae);const Z=W(),T={zoom:d.zoom,x:Ne-Z.width*d.zoom/2,y:H-Z.height*d.zoom/2},O=me?se():Fr(T,Z,u);if(ee.animate===!1||!z()){he(O);return}const K=-ae*(Math.PI/2);F=K,he(T),M="view",L=jr(h_,ge=>{const pe=N(ge,.8);F=K*(1-pe),he(Xa(T,O,pe))},()=>{Ve(),F=0,he(O)})},turn:()=>c,atFit:()=>tr(d.zoom,$()),animating:()=>!!L,stopAnimation:ve,animateOut(Y){if(ve(),B=!0,y.clear(),p=null,clearTimeout(x),C&&oe(),!z()||!i||!l||!Nn(i))return 0;const ee=Y?ye(Y):null,ae=!!ee&&ee.width>0&&ee.height>0&&c===0,me=d,we=S()==="subtle"?.97:.92,Ne=ae?Vu(W(),ee):fr(d,d.zoom*we,u.width/2,u.height/2,{min:0,max:1/0}),H=R(),Z=ae?p_:u_;return M="exit",L=jr(Z,T=>{const O=gr(T);ae?U=Gu(H,ee,O):V=1-O,he(Xa(me,Ne,O))},Ve),Z},toContent:(Y,ee)=>{const ae=Kb(d,Y,ee);return l?t_(l,c,ae.x,ae.y):ae},toView:(Y,ee)=>{const ae=l?e_(l,c,Y,ee):{x:Y,y:ee};return Vb(d,ae.x,ae.y)},resize:Q,redraw:oe,destroy(){f=!0,L?.cancel(),L=null,M=null,C&&cancelAnimationFrame(C),C=0,clearTimeout(x),clearTimeout(de),fe(),G=null,J=null,Rt?.disconnect(),window.removeEventListener("resize",Q),o.removeEventListener("wheel",Fe),o.removeEventListener("pointerdown",je),o.removeEventListener("pointermove",Ye),o.removeEventListener("pointerup",gt),o.removeEventListener("pointercancel",gt),o.removeEventListener("lostpointercapture",gt),o.removeEventListener("dblclick",jt),y.clear()}}}const st=e=>["path",{d:e}],g_={"zoom-in":[["circle",{cx:11,cy:11,r:8}],st("m21 21-4.3-4.3"),st("M11 8v6"),st("M8 11h6")],"zoom-out":[["circle",{cx:11,cy:11,r:8}],st("m21 21-4.3-4.3"),st("M8 11h6")],"rotate-cw":[st("M21 12a9 9 0 1 1-9-9c2.52 0 4.93 1 6.74 2.74L21 8"),st("M21 3v5h-5")],"rotate-ccw":[st("M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8"),st("M3 3v5h5")],maximize:[st("M8 3H5a2 2 0 0 0-2 2v3"),st("M21 8V5a2 2 0 0 0-2-2h-3"),st("M3 16v3a2 2 0 0 0 2 2h3"),st("M16 21h3a2 2 0 0 0 2-2v-3")],minimize:[st("M8 3v3a2 2 0 0 1-2 2H3"),st("M21 8h-3a2 2 0 0 1-2-2V3"),st("M3 16h3a2 2 0 0 1 2 2v3"),st("M16 21v-3a2 2 0 0 1 2-2h3")],play:[["polygon",{points:"6 3 20 12 6 21 6 3",fill:"currentColor"}]],pause:[["rect",{x:14,y:4,width:4,height:16,rx:1,fill:"currentColor"}],["rect",{x:6,y:4,width:4,height:16,rx:1,fill:"currentColor"}]],"image-off":[st("M2 2l20 20"),st("M10.41 10.41a2 2 0 1 1-2.83-2.83"),st("M13.5 13.5 6 21"),st("M18 12l3 3"),st("M3.59 3.59A1.99 1.99 0 0 0 3 5v14a2 2 0 0 0 2 2h14c.55 0 1.052-.22 1.41-.59"),st("M21 15V5a2 2 0 0 0-2-2H9")]};function ni(e,t){const n=[`${I}-ui-icon`,t].filter(Boolean).join(" "),r=Nr().icons?.(e,n);if(r){for(const a of n.split(" "))r.classList.add(a);return r}const o=mt("svg",{class:n,xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor","stroke-width":2,"stroke-linecap":"round","stroke-linejoin":"round","aria-hidden":"true"});for(const[a,i]of g_[e]??[])o.appendChild(mt(a,i));return o}function ct(e,t){e.dataset.state=t?"on":"off",e.setAttribute("aria-pressed",String(t))}function x_(e){const t=e.composedPath()[0];return zr(t)?t.closest('textarea, select, [contenteditable=""], [contenteditable="true"]')?!0:t.tagName==="INPUT"&&t.type!=="button"&&t.type!=="checkbox":!1}const b_={zoomIn:"Zoom in",zoomOut:"Zoom out",rotate:"Rotate",fullscreen:"Fullscreen",slideshow:"Slideshow",retry:"Try again",thumbnails:"Thumbnails",position:(e,t)=>`${e} / ${t}`},__=400,v_=150,y_=2500,w_=200,Wr=1.5,Yu=e=>{e.stopPropagation(),e.stopImmediatePropagation()},el=e=>!!e&&e.complete&&e.naturalWidth>0;function Kr(e,t=!1){e&&(e.onload=e.onerror=null,t||e.removeAttribute("src"))}function Xu(e){let t=e.items,n=0,r=null,o=null,a=null,i=null,s=null,l=null,c=null,u=null,d=null,p=null,h=null,x=null,b=[],f=null,y=null,k=!1,v=!1,g=[];const w=new Map;let P=null,C=!1,A=null,E=null,L=null,M=0,q=0,D=!1,V=!1,U,F,B,G=null,J=-1/0,te=!1,de=!1,S=!1,z=!1,N=!1,W=!1,$=!1;const se=()=>({...b_,failed:dn("imageFailed"),...e.labels}),R=T=>Et(se()[T]),j=new Set(e.controls??[]),ne=()=>e.animate!==!1&&e.view?.animate!==!1&&So(r)!=="off",ce=()=>e.autoHide??(e.animate!==!1&&e.view?.animate!==!1),ie=()=>Math.max(0,Math.floor(e.preload??1)),oe=T=>{const O=t.length;return O?e.loop===!1?Math.min(O-1,Math.max(0,T)):(T%O+O)%O:0},be=T=>t.length>1&&(e.loop!==!1||n+T>=0&&n+T<t.length),he=(T,O)=>{const K=Math.abs(T-O);return e.loop===!1?K:Math.min(K,t.length-K)};function Ae(){const T=t[n];return!L||!T?null:(typeof L=="function"?L(n,T):n===M?L:null)??null}function ve(){let T=Ae();if(!T)return null;if(typeof T.getBoundingClientRect=="function"){if(!T.isConnected)return null;T=T.getBoundingClientRect()}const O=T;return O.width>0&&O.height>0&&O.left+O.width>0&&O.top+O.height>0&&O.left<window.innerWidth&&O.top<window.innerHeight?{left:O.left,top:O.top,width:O.width,height:O.height}:null}function Ve(T){const O=w.get(T);if(O)return O;const K=t[T],ge=new Image,pe={index:T,img:ge,state:"loading",usedFallback:!1,thumb:null};return w.set(T,pe),ge.decoding="async",ge.onload=()=>{if(w.get(T)!==pe)return;const Me=()=>{w.get(T)!==pe||pe.state!=="loading"||(pe.state="ready",v&&T===n?$e(pe):Se())};typeof ge.decode=="function"?ge.decode().then(Me,Me):Me()},ge.onerror=()=>{if(w.get(T)===pe){if(K.fallback&&!pe.usedFallback&&ge.src!==K.fallback){pe.usedFallback=!0,ge.src=K.fallback;return}pe.state="error",v&&T===n&&Pe(pe)}},ge.src=K.src,pe}function Je(T){const O=t[T];if(!L||!O)return null;const K=typeof L=="function"?L(T,O):T===M?L:null;if(!zr(K))return null;const ge=Hd(K,"img")?K:K.querySelector("img");return el(ge)?ge:null}function it(T){const O=Je(T.index);if(O)return O;const K=t[T.index]?.thumb;if(!K)return null;if(!T.thumb){const ge=new Image;ge.decoding="async",T.thumb=ge,ge.onload=()=>{w.get(T.index)===T&&(v&&T.index===n&&T.state==="loading"&&!P?ye(T,ge):Se())},ge.onerror=()=>{},ge.src=K}return el(T.thumb)?T.thumb:null}function lt(T=A){for(let O=1;O<=ie();O++)for(const K of[1,-1])be(K*O)&&it(Ve(oe(n+K*O)));for(const[O,K]of w)he(O,n)>ie()+1&&K!==T&&(Kr(K.img),Kr(K.thumb),w.delete(O))}function ue(){for(const T of w.values()){const O=T===P||T===A;Kr(T.img,O&&!C),Kr(T.thumb,O)}w.clear(),P=null,A=null}function fe(T){if(!be(T))return null;const O=w.get(oe(n+T));return O?O.state==="ready"?O.img:el(O.thumb)?O.thumb:null:null}function Se(){!v||!f||f.setNeighbours({prev:fe(-1),next:fe(1),hasPrev:be(-1),hasNext:be(1)})}function Q(){const T=E;if(E=null,D)return D=!1,{type:"appear",from:performance.now()-q<__?ve():null};if(T===1||T===-1)return{type:"slide",direction:T};if(T===0)return{type:"fade"}}function le(){clearTimeout(U),r?.classList.remove(`${I}-ui-lightbox--loading`)}function ye(T,O){if(!f||!r)return;const K=t[T.index];let ge={width:O.naturalWidth,height:O.naturalHeight};if(K?.width&&K.height)ge={width:K.width,height:K.height};else{const Me=window.devicePixelRatio||1,Gt=!!f.canvas.style.width?Math.max(1,Hr(ge,{width:f.canvas.width/Me,height:f.canvas.height/Me},!0)):1;ge={width:ge.width*Gt,height:ge.height*Gt}}P=T,C=!0,r.classList.add(`${I}-ui-lightbox--preview`);const pe=Q();f.setSource(O,pe?{size:ge,transition:pe}:{size:ge})}function $e(T){if(!f||!r)return;const O=t[T.index];if(k=!0,le(),r.classList.remove(`${I}-ui-lightbox--preview`),P===T&&C)f.setSource(T.img,{upgrade:!0});else{const K=Q();f.setSource(T.img,K?{transition:K}:{})}P=T,C=!1,e.onLoad?.(T.img,O,Z),lt(),Se(),jt()}function Pe(T){if(!f||!r||!u)return;const O=t[T.index];le(),k=!1,P=null,C=!1,E=null,D=!1,f.setSource(null),r.classList.remove(`${I}-ui-lightbox--preview`),r.classList.add(`${I}-ui-lightbox--error`),u.hidden=!1;const K=u.firstElementChild?.nextElementSibling;K&&(K.textContent=R("failed")),e.onError?.(O,Z),lt(),Se(),N&&jt()}function Te(){if(!s)return;const T=`${n+1} / ${t.length}`;s.textContent&&s.textContent!==T&&ne()&&(S=!S,s.classList.remove(`${I}-ui-lightbox__counter--tick-a`,`${I}-ui-lightbox__counter--tick-b`),s.classList.add(`${I}-ui-lightbox__counter--tick-${S?"a":"b"}`)),s.textContent=T}function Ue(T){const O=se().position(n+1,t.length),K=T.alt??(T.caption?Et(T.caption):"");if(f?.canvas.setAttribute("aria-label",K?`${K} (${O})`:O),c&&(c.textContent=K?`${O}: ${K}`:O),l){const ge=e.caption?e.caption(T,Z):T.caption?Et(T.caption):null;l.replaceChildren(...ge==null||ge===!1?[]:[ge]),l.hidden=!l.firstChild}if(d){for(const pe of d.children)pe.removeAttribute("aria-current");const ge=d.children[n];if(ge){ge.setAttribute("aria-current","true");const pe=d;requestAnimationFrame(()=>{!v||pe!==d||typeof pe.scrollTo!="function"||pe.scrollTo({left:ge.offsetLeft-(pe.clientWidth-ge.offsetWidth)/2,behavior:ne()?"smooth":"auto"})})}}}function Ze(T=null){const O=t[n];if(!O||!r||!f)return;Te();for(const Me of b)Me.hidden=t.length<2;s&&(s.hidden=t.length<2),r.classList.remove(`${I}-ui-lightbox--error`),u&&(u.hidden=!0),clearTimeout(B),e.onChange?.(n,O,Z),Ue(O),E=T;const K=Ve(n);y=K.img,k=!1,P&&P!==K&&(A=P),P=null,C=!1;const ge=V;if(V=!1,le(),K.state==="ready"){$e(K);return}if(K.state==="error"){Pe(K);return}const pe=it(K);pe&&ye(K,pe),ne()?U=setTimeout(()=>{K.img!==y||k||!v||(r?.classList.add(`${I}-ui-lightbox--loading`),ge&&!P&&f?.fit())},v_):r.classList.add(`${I}-ui-lightbox--loading`),Se()}function Ce(T,O){if(!v||!t.length)return;const K=oe(T);if(K===n&&y)return;const ge=n;n=K,Ze(O??(K>ge?1:-1))}const Fe=T=>be(T)?(Ce(n+T,T),!0):!1;function je(T){!r||te===T||(te=T,r.classList.toggle(`${I}-ui-lightbox--idle`,T))}function Ye(T){if(!r)return;if(T&&T.type!=="keydown"){if(T.pointerType==="touch")return;G=T.target}const O=performance.now();!te&&O-J<w_||(J=O,de=!1,je(!1),clearTimeout(F),ce()&&v&&(F=setTimeout(gt,y_)))}function gt(){if(!v||!r||!f||f.atFit())return;const T=ys();if(T&&T!==r&&!f.element.contains(T))return;const O=G;O&&(a?.contains(O)||i?.contains(O)||s?.contains(O)||d?.contains(O)||b.some(K=>K.contains(O)))||je(!0)}function rt(T,O){if(v){if(O==="mouse"){!T&&e.closeOnBackdrop!==!1&&!$&&Z.close();return}de=!te,je(!te)}}function It(T){!r||!o||(r.classList.toggle(`${I}-ui-lightbox--dragging`,T>0),T>0?o.style.setProperty("opacity",String(1-T*.85)):o.style.removeProperty("opacity"))}function jt(){if(clearTimeout(B),!N||!v)return;const T=Math.max(500,e.slideshowInterval??4e3);p&&(p.style.setProperty(`--${I}-lightbox-slide`,`${T}ms`),z=!z,p.classList.remove(`${I}-ui-lightbox__progress--a`,`${I}-ui-lightbox__progress--b`),p.classList.add(`${I}-ui-lightbox__progress--${z?"a":"b"}`)),B=setTimeout(()=>{Fe(1)||ht(!1)},T)}function ht(T){const O=T&&t.length>1&&v;O!==N&&(N=O,r?.classList.toggle(`${I}-ui-lightbox--playing`,O),h&&(ct(h,O),h.querySelector("svg")?.replaceWith(ni(O?"pause":"play"))),O?(k||r?.classList.contains(`${I}-ui-lightbox--error`))&&jt():(clearTimeout(B),p?.classList.remove(`${I}-ui-lightbox__progress--a`,`${I}-ui-lightbox__progress--b`)))}const wt=()=>document.fullscreenElement??null,Zn=()=>typeof document.documentElement.requestFullscreen=="function"&&document.fullscreenEnabled!==!1;function Rt(){if(!x)return;const T=!!wt();x.dataset.state!==(T?"on":"off")&&(ct(x,T),x.querySelector("svg")?.replaceWith(ni(T?"minimize":"maximize")))}function Y(){if(!(!v||!Zn())){if(wt()){W=!1,document.exitFullscreen?.().catch(()=>{});return}document.documentElement.requestFullscreen().then(()=>{W=!0},()=>{})}}function ee(T){if(!f||!f.contentSize())return;const O=f.fitZoom(),K=f.getView().zoom*T;T<1&&K<=O*1.01?f.fit():f.zoomTo(K)}function ae(T){if(!v||T.key==="Escape")return;if(Ye(T),i&&T.composedPath().includes(i)||x_(T)||e.ownsKey?.(T)){Yu(T);return}const O=T.key;let K=!0;O==="ArrowLeft"||O==="ArrowRight"?Fe(O==="ArrowLeft"?-1:1):T.ctrlKey||T.metaKey||T.altKey?K=!1:O==="Home"||O==="End"?Ce(O==="Home"?0:t.length-1):O==="+"||O==="="?ee(Wr):O==="-"||O==="_"?ee(1/Wr):O==="0"?f?.fit():O==="1"?f?.zoomTo(1):(O==="r"||O==="R")&&j.has("rotate")?f?.rotate(T.shiftKey?-1:1):(O==="f"||O==="F")&&j.has("fullscreen")?Y():(O==="p"||O==="P")&&j.has("slideshow")?ht(!N):K=!1,K&&(T.preventDefault(),Yu(T))}function me(T,O,K,ge,pe=""){return xt(re({icon:ni(T),variant:"secondary",size:"icon",ariaLabel:O,className:Xe(`${I}-ui-lightbox__control`,pe),onClick:ge}),{text:K,side:"bottom"})}function we(){const T=[];return j.has("zoom")&&(T.push(me("zoom-out",R("zoomOut"),`${R("zoomOut")} (−)`,()=>ee(1/Wr))),T.push(me("zoom-in",R("zoomIn"),`${R("zoomIn")} (+)`,()=>ee(Wr)))),j.has("rotate")&&T.push(me("rotate-cw",R("rotate"),`${R("rotate")} (R)`,()=>f?.rotate(1))),j.has("slideshow")&&(h=me("play",R("slideshow"),`${R("slideshow")} (P)`,()=>ht(!N)),ct(h,!1),T.push(h)),j.has("fullscreen")&&Zn()&&(x=me("maximize",R("fullscreen"),`${R("fullscreen")} (F)`,Y),ct(x,!1),T.push(x)),T}function Ne(){d&&d.replaceChildren(...t.map((T,O)=>{const K=_("button",{type:"button",className:`${I}-ui-lightbox__thumb`},[T.thumb?_("img",{src:T.thumb,alt:"",loading:"lazy",decoding:"async",draggable:!1}):null]);return K.setAttribute("aria-label",se().position(O+1,t.length)),K.addEventListener("click",()=>Ce(O)),K}))}function H(){Ge(Kt,r_);const T=e.closeOnSwipe!==!1;f=f_({...e.view,animate:e.animate!==!1&&e.view?.animate!==!1,onSwipe:Me=>{const et=Fe(Me);return et&&(V=!0),et},...T?{onDismiss:()=>(Z.close(),!0),onDismissDrag:It}:{},onTap:(Me,et,Gt,wo)=>{e.view?.onTap?.(Me,et,Gt,wo),rt(Gt,wo)},onViewChange:Me=>{te&&!de&&f?.atFit()&&je(!1),e.view?.onViewChange?.(Me)}}),f.element.classList.add(`${I}-ui-lightbox__stage`),f.canvas.setAttribute("role","img");const O=Me=>{const et=dn(Me<0?"previous":"next"),Gt=Me<0?e.hints?.previous:e.hints?.next;return xt(re({icon:Me<0?"chevron-left":"chevron-right",variant:"secondary",size:"icon",ariaLabel:et,className:`${I}-ui-lightbox__nav ${I}-ui-lightbox__nav--${Me<0?"prev":"next"}`,onClick:()=>Fe(Me)}),{text:Gt?Et(Gt):`${et} (${Me<0?"←":"→"})`,side:Me<0?"right":"left"})},K=xt(re({icon:"x",variant:"secondary",size:"icon",ariaLabel:dn("close"),className:`${I}-ui-lightbox__close`,onClick:()=>Z.close()}),{text:e.hints?.close?Et(e.hints.close):`${dn("close")} (Esc)`,side:"bottom"});o=_("div",{className:`${I}-ui-lightbox__backdrop`}),a=_("div",{className:`${I}-ui-lightbox__actions`}),i=_("div",{className:`${I}-ui-lightbox__layer`}),s=e.counter?_("div",{className:`${I}-ui-lightbox__counter`}):null,s?.setAttribute("aria-hidden","true"),c=_("div",{className:`${I}-ui-lightbox__status`}),c.setAttribute("aria-live","polite"),l=_("div",{className:`${I}-ui-lightbox__caption`,hidden:!0}),p=j.has("slideshow")?_("div",{className:`${I}-ui-lightbox__progress`}):null,u=_("div",{className:`${I}-ui-lightbox__error`,hidden:!0},[ni("image-off"),_("div",{textContent:R("failed")}),re({label:R("retry"),variant:"secondary",size:"sm",className:`${I}-ui-lightbox__retry`,onClick:()=>Z.retry()})]),u.setAttribute("role","alert"),d=e.thumbnails&&t.some(Me=>Me.thumb)?_("div",{className:`${I}-ui-lightbox__thumbs`}):null,d?.setAttribute("aria-label",R("thumbnails")),Ne(),b=[O(-1),O(1)];const ge=_("div",{className:`${I}-ui-lightbox__bottom`},[l,d]);r=_("div",{className:Xe(`${I}-ui-lightbox`,!ne()&&`${I}-ui-lightbox--static`,e.className),tabIndex:-1},[o,f.element,u,p,s,...b,ge,a,i,c]),r.setAttribute("role","dialog"),r.setAttribute("aria-modal","true"),r.setAttribute("aria-label",e.label?Et(e.label):dn("viewer")),a.append(...we(),...(e.actions?.(Z)??[]).filter(Me=>Me!=null&&Me!==!1),K);const pe=e.layer?.(Z);pe!=null&&pe!==!1&&i.append(pe)}const Z={open(T,O={}){if(v||!t.length)return;v=!0,n=oe(T??e.index??0),y=null,L=O.from??null,M=n,q=performance.now(),D=!0,V=!1,te=!1,de=!1,J=-1/0,r?.remove(),H();const K=r;if(!K||!f)return;ne()&&!!ve()&&K.classList.add(`${I}-ui-lightbox--hero`),Rr(K),Fa(!0),f.resize(),window.addEventListener("keydown",ae,!0);const pe=et=>{Ye(et),et.type==="pointerdown"&&N&&f?.element.contains(et.target)&&ht(!1)};for(const et of["pointermove","pointerdown","wheel"])K.addEventListener(et,pe,{capture:!0,passive:!0});document.addEventListener("fullscreenchange",Rt);const Me=()=>{$=!!K.querySelector('[aria-expanded="true"]')};document.addEventListener("pointerdown",Me,!0),g.push(()=>{for(const et of["pointermove","pointerdown","wheel"])K.removeEventListener(et,pe,{capture:!0})},()=>window.removeEventListener("keydown",ae,!0),()=>document.removeEventListener("fullscreenchange",Rt),()=>document.removeEventListener("pointerdown",Me,!0),gu(K,{initialFocus:K}),Ua(K,{outside:!1,onDismiss:()=>Z.close()})),requestAnimationFrame(()=>{r!==K||!v||(K.classList.add(`${I}-ui-lightbox--open`),K.classList.remove(`${I}-ui-lightbox--hero`))}),Ze(),e.onOpen?.(Z)},close(){if(!v)return;ht(!1),v=!1,g.forEach(Me=>Me()),g=[],Fa(!1),clearTimeout(U),clearTimeout(F),clearTimeout(B),W&&wt()&&document.exitFullscreen?.().catch(()=>{}),W=!1;const T=r,O=f,K=ne(),ge=K&&O?.contentSize()?ve():null;let pe=0;T&&(T.classList.remove(`${I}-ui-lightbox--open`,`${I}-ui-lightbox--idle`,`${I}-ui-lightbox--dragging`),o?.style.removeProperty("opacity"),ge&&T.classList.add(`${I}-ui-lightbox--hero`),pe=O?.animateOut(ge)??0),!K||!T?(O?.destroy(),T?.remove()):setTimeout(()=>{O?.destroy(),T.remove()},Math.max(200,pe)+20),L=null,G=null,ue(),y=null,k=!1,C=!1,e.onClose?.(Z)},isOpen:()=>v,index:()=>n,item:()=>t[n],items:()=>t,go:T=>Ce(T),prev:()=>void Fe(-1),next:()=>void Fe(1),setItems(T,O){if(t=T,!!v){if(!t.length){Z.close();return}ue(),Ne(),n=oe(O??n),Ze(0)}},image:()=>y,loaded:()=>k,setDisplay:T=>f?.setDisplay(T),zoomIn:()=>ee(Wr),zoomOut:()=>ee(1/Wr),rotate:(T=1)=>f?.rotate(T),toggleFullscreen:Y,play:()=>ht(!0),pause:()=>ht(!1),playing:()=>N,retry(){if(!v)return;const T=w.get(n);T&&(Kr(T.img,T===P),Kr(T.thumb,T===P),w.delete(n)),Ze(0)},view:()=>f,element:()=>r,toolbar:()=>a,layer:()=>i};return Z}const k_=Ie("segmented",320,Be({...Hs(".__P__-ui-seg",'.__P__-ui-seg__item[aria-checked="true"]'),".__P__-ui-seg":{position:"relative",isolation:"isolate",display:"inline-flex",alignItems:"center",gap:"2px",maxWidth:"100%",height:"36px",padding:"4px",borderRadius:"var(--__P__-radius)",background:"var(--__P__-muted)",color:"var(--__P__-muted-foreground)"},".__P__-ui-seg--full":{display:"flex",width:"100%"},".__P__-ui-seg--sm":{height:"32px",padding:"3px"},".__P__-ui-seg__item":{display:"inline-flex",alignItems:"center",justifyContent:"center",gap:"6px",flex:"1 0 auto",height:"100%",padding:"0 12px",borderRadius:"calc(var(--__P__-radius) - 2px)",fontSize:"14px",fontWeight:500,whiteSpace:"nowrap",WebkitTapHighlightColor:"transparent",transition:`color 0.15s, background-color 0.15s, box-shadow 0.15s, transform ${X.dur} ${X.spring}`},".__P__-ui-seg--sm .__P__-ui-seg__item":{padding:"0 10px",fontSize:"13px"},'.__P__-ui-seg__item:hover, .__P__-ui-seg__item[aria-checked="true"]':{color:"var(--__P__-foreground)"},'.__P__-ui-seg__item[aria-checked="true"]':{background:"var(--__P__-background)",boxShadow:"0 1px 3px rgba(0,0,0,0.2)"},".__P__-ui-seg__item:active:not(:disabled)":{transform:`scale(calc(1 - 0.05 * ${X.k}))`},".__P__-ui-seg__item:disabled":{opacity:.5,pointerEvents:"none"}})),P_=new WeakMap;function At(e){Ge(Kt,k_,js);const t=_("div",{className:Xe(`${I}-ui-seg`,e.size==="sm"&&`${I}-ui-seg--sm`,e.fullWidth&&`${I}-ui-seg--full`,e.variant&&e.variant!=="pill"&&`${I}-ui-seg--${e.variant}`,e.orientation==="vertical"&&`${I}-ui-seg--vertical`,e.className)});t.setAttribute("role","radiogroup"),e.ariaLabel&&t.setAttribute("aria-label",e.ariaLabel),e.orientation==="vertical"&&t.setAttribute("aria-orientation","vertical"),e.key&&(t.dataset.key=e.key);const n=e.options.map(s=>{const l=typeof s=="string"?{value:s,label:s}:s,c=l.label===void 0?"":Et(l.label),u=_("button",{type:"button",className:`${I}-ui-seg__item`,disabled:!!(l.disabled||e.disabled)},[l.icon?ut(l.icon):null,c?_("span",{textContent:c}):null]);return u.setAttribute("role","radio"),u.dataset.value=l.value,l.ariaLabel&&u.setAttribute("aria-label",l.ariaLabel),u.addEventListener("click",()=>a(l.value,!0)),u});t.append(...n);const r=()=>n.find(s=>s.dataset.value===t.dataset.value),o=Fs(t,r,n);function a(s,l,c=!1){const u=n.find(p=>p.dataset.value===s);if(!u)return;const d=t.dataset.value!==s;t.dataset.value=s;for(const p of n)p.setAttribute("aria-checked",String(p===u)),p.tabIndex=p===u?0:-1;c&&u.focus(),o(),l&&d&&e.onChange?.(s)}t.addEventListener("keydown",s=>{const l=n.filter(x=>!x.disabled),c=l.indexOf(s.target);if(c<0)return;const u=l.length-1,p={ArrowRight:c===u?0:c+1,ArrowDown:c===u?0:c+1,ArrowLeft:c===0?u:c-1,ArrowUp:c===0?u:c-1,Home:0,End:u}[s.key];if(p===void 0)return;s.preventDefault();const h=l[p];h?.dataset.value!==void 0&&a(h.dataset.value,!0,!0)});const i=e.value??n.find(s=>!s.disabled)?.dataset.value;return i!==void 0&&a(i,!1),!r()&&n[0]&&(n[0].tabIndex=0),P_.set(t,s=>a(s,!1)),wu(t,{get:()=>t.dataset.value??"",set:s=>a(s,!1)}),t}const Vr=".__P__-ui-copy__icons",S_=Ie("copy-button",330,Be({[Vr]:{display:"inline-grid",placeItems:"center",flexShrink:0},[`${Vr} > svg`]:{gridArea:"1 / 1",transition:`opacity ${X.fast} ${X.out}, transform ${X.slow} ${X.spring}`},[`${Vr} > svg + svg`]:{opacity:0,transform:`scale(0.5) rotate(calc(-45deg * ${X.k}))`},[`.__P__-ui-copy[data-copied] ${Vr} > svg:first-child`]:{opacity:0,transform:`scale(0.5) rotate(calc(45deg * ${X.k}))`},[`.__P__-ui-copy[data-copied] ${Vr} > svg + svg`]:{opacity:1,transform:"none",color:"var(--__P__-success)"},[`.__P__-ui-copy[data-copied] ${Vr} > svg + svg path`]:{strokeDasharray:24,strokeDashoffset:24,animation:`__P__-ui-m-draw ${X.dur} ${X.out} calc(${X.fast} / 2) forwards`}})),Ju=new WeakMap;async function C_(e){const t=typeof navigator>"u"?void 0:navigator.clipboard;if(!t?.writeText)throw new Error("pinus-ui-kit: no clipboard API here; pass copyButton({ write })");await t.writeText(e)}function E_(e,t,n,r){clearTimeout(Ju.get(e)),e.removeAttribute("data-copied"),e.offsetWidth,e.setAttribute("data-copied",""),t.textContent=n,Ju.set(e,window.setTimeout(()=>{e.removeAttribute("data-copied"),t.textContent=""},r))}function tl(e){Ge(Kt,S_);const t=re({...e.label?{label:e.label}:{},variant:e.variant??"outline",size:e.size??(e.label?"default":"icon"),className:Xe(`${I}-ui-copy`,e.className)}),n=_("span",{className:`${I}-ui-copy__icons`},[ut("copy"),ut("check")]);n.setAttribute("aria-hidden","true");const r=_("span",{className:`${I}-ui-sr-only`});r.setAttribute("role","status"),t.prepend(n),t.append(r);const o=e.ariaLabel??e.label;return o&&t.setAttribute("aria-label",o),t.addEventListener("click",()=>{const a=typeof e.text=="function"?e.text():e.text;Promise.resolve().then(()=>(e.write??C_)(a)).then(()=>{E_(t,r,e.copiedLabel??"Copied",e.duration??1500),e.onCopy?.(a)},i=>e.onError?.(i))}),t}const Ee=".__P__-ui-nav",mn=`${Ee}__item[aria-current="page"]`,nr=`${Ee}__item[data-trail]`,dt=e=>`${Ee}--${e}`,A_=Ie("side-nav",370,Be(Hs(`${Ee}__list`,`:is(${mn}, ${nr})`))+String.raw`
${Ee} { display: flex; flex-direction: column; gap: 8px; min-width: 0; min-height: 0; color: var(--__P__-foreground); font: 500 14px/20px var(--__P__-font); }
${Ee}__header, ${Ee}__footer { flex: none; display: flex; flex-direction: column; gap: 8px; }
${Ee} ul { margin: 0; padding: 0; list-style: none; display: flex; flex-direction: column; gap: 2px; }
${Ee}__list { flex: 1 1 auto; min-height: 0; overflow: hidden auto; padding: 2px; }
${Ee}__list[data-pill]::before { background: var(--__P__-muted); box-shadow: none; }
${Ee}__children { padding-top: 2px; background: linear-gradient(var(--__P__-border), var(--__P__-border)) no-repeat; background-size: 1px 100%; background-position: calc(18px + var(--__P__-nav-depth, 0) * 14px) 0; }
${Ee}__children[hidden] { display: none; }
${Ee}__children:not([hidden]) > ${Ee}__node { animation: __P__-ui-nav-in ${X.dur} ${X.out}; }
@keyframes __P__-ui-nav-in { from { opacity: 0; translate: 0 calc(-4px * ${X.k}); } }
${Ee}__heading { padding: 14px 10px 4px; color: var(--__P__-muted-foreground); font-size: 11px; font-weight: 600; line-height: 16px; letter-spacing: 0.06em; text-transform: uppercase; }
${Ee}__list > ${Ee}__group:first-child > ${Ee}__heading { padding-top: 4px; }
${Ee}__separator { height: 1px; margin: 6px 8px; background: var(--__P__-border); }

${Ee}__item {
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
  transition: color 0.15s, background-color 0.15s, scale ${X.dur} ${X.spring};
}
${Ee}__item:hover:not(:disabled) { color: var(--__P__-foreground); background: color-mix(in srgb, var(--__P__-foreground) 5%, transparent); }
${Ee}__item:active:not(:disabled) { scale: calc(1 - 0.03 * ${X.k}); }
${Ee}__item:focus-visible { outline: 2px solid var(--__P__-ring); outline-offset: -2px; }
${Ee}__item:disabled { opacity: 0.5; cursor: default; }
:is(${mn}, ${nr}) { color: var(--__P__-foreground); background: var(--__P__-muted); }
${Ee}__list[data-pill] :is(${mn}, ${nr}):hover { background: transparent; }
${Ee}__icon { flex: none; width: 16px; height: 16px; }
${mn} > ${Ee}__icon { animation: __P__-ui-look-pop ${X.dur} ${X.spring}; }
${Ee}__label { flex: 1 1 auto; min-width: 0; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
${Ee}__badge { flex: none; box-sizing: border-box; min-width: 20px; height: 18px; padding: 0 6px; border-radius: 9px; background: color-mix(in srgb, var(--__P__-foreground) 10%, transparent); color: var(--__P__-foreground); font-size: 11px; font-weight: 600; line-height: 18px; text-align: center; }
${Ee}__badge[hidden] { display: none; }
${Ee}__chevron { flex: none; display: inline-grid; place-items: center; width: 24px; height: 24px; margin: -5px -6px -5px 0; border-radius: 4px; color: var(--__P__-muted-foreground); transition: rotate ${X.dur} ${X.spring}, background-color 0.15s; }
${Ee}__chevron:hover { background: color-mix(in srgb, var(--__P__-foreground) 10%, transparent); color: var(--__P__-foreground); }
${Ee}__chevron > .__P__-ui-icon { width: 14px; height: 14px; }
${Ee}__item[aria-expanded="true"] > ${Ee}__chevron { rotate: 90deg; }

${dt("soft")} ${Ee}__list[data-pill]::before { background: color-mix(in srgb, var(--__P__-primary) 16%, transparent); }
${dt("soft")} :is(${mn}, ${nr}) { color: var(--__P__-primary); background: color-mix(in srgb, var(--__P__-primary) 16%, transparent); }
${dt("soft")} ${mn} > ${Ee}__badge { background: var(--__P__-primary); color: var(--__P__-primary-foreground); }

${dt("accent")} ${Ee}__list[data-pill]::before { background: var(--__P__-primary); box-shadow: 0 4px 14px -6px color-mix(in srgb, var(--__P__-primary) 80%, transparent); }
${dt("accent")} :is(${mn}, ${nr}) { color: var(--__P__-primary-foreground); background: var(--__P__-primary); }
${dt("accent")} :is(${mn}, ${nr}) > ${Ee}__chevron { color: inherit; }
${dt("accent")} ${mn} > ${Ee}__badge { background: var(--__P__-primary-foreground); color: var(--__P__-primary); }

/* line: a tint (::after) and a bar on the left edge (::before), both following the current item */
${dt("line")} ${Ee}__list[data-pill]::before { width: 3px; height: calc(var(--__P__-pill-h, 0px) - 14px); translate: var(--__P__-pill-x, 0px) calc(var(--__P__-pill-y, 0px) + 7px); border-radius: 3px; background: var(--__P__-primary); }
${dt("line")} ${Ee}__list[data-pill]::after {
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
${dt("line")} ${Ee}__list[data-pill="on"]::after { transition: translate ${X.slow} ${X.spring}, width ${X.slow} ${X.spring}, height ${X.slow} ${X.spring}; }
${dt("line")} :is(${mn}, ${nr}) { background: color-mix(in srgb, var(--__P__-foreground) 6%, transparent); box-shadow: inset 3px 0 0 var(--__P__-primary); }
${dt("line")} ${Ee}__list[data-pill] :is(${mn}, ${nr}) { box-shadow: none; }

/* The icon rail */
${Ee}__header-rail { display: none; }
${dt("collapsed")} ${Ee}__header-full { display: none; }
${dt("collapsed")} ${Ee}__header-rail { display: flex; justify-content: center; }
${dt("collapsed")} ${Ee}__header:not(:has(${Ee}__header-rail)) { display: none; }
${dt("collapsed")} { align-items: center; }
${dt("collapsed")} ${Ee}__list { padding: 2px; }
${dt("collapsed")} ${Ee}__item { justify-content: center; width: 38px; height: 38px; min-height: 38px; padding: 0; }
${dt("collapsed")} :is(${Ee}__label, ${Ee}__chevron, ${Ee}__heading, ${Ee}__children) { display: none; }
${dt("collapsed")} ${Ee}__badge:not([hidden]) { position: absolute; top: 5px; right: 5px; min-width: 0; width: 8px; height: 8px; padding: 0; border-radius: 50%; background: var(--__P__-primary); font-size: 0; }
${dt("collapsed")} ${Ee}__separator { margin: 6px 4px; }
${dt("collapsed")} ${Ee}__icon { width: 18px; height: 18px; }
`);function L_(e){Ge(Kt,js,A_);const t=un(`${I}-ui-nav`),n=[],r=new Map;let o="";const a=_("ul",{className:`${I}-ui-nav__list`});a.setAttribute("role","list");const i=_("nav",{className:Xe(`${I}-ui-nav`,e.variant&&e.variant!=="pill"&&`${I}-ui-nav--${e.variant}`,e.className)});e.ariaLabel&&i.setAttribute("aria-label",e.ariaLabel),(e.header||e.railHeader)&&i.append(_("div",{className:`${I}-ui-nav__header`},[e.header?_("div",{className:`${I}-ui-nav__header-full`},[e.header]):null,e.railHeader?_("div",{className:`${I}-ui-nav__header-rail`},[e.railHeader]):null])),i.append(a),e.footer&&i.append(_("div",{className:`${I}-ui-nav__footer`},[e.footer]));function s(g,w,P,C){for(const A of g){if(A.type==="separator"){const E=_("li",{className:`${I}-ui-nav__separator`});E.setAttribute("role","separator"),w.append(E);continue}if(A.type==="group"){const E=A.label===void 0?null:_("div",{className:`${I}-ui-nav__heading`,id:un(`${t}-g`),textContent:Et(A.label)}),L=_("ul",{className:`${I}-ui-nav__group-list`});L.setAttribute("role","list"),E&&L.setAttribute("aria-labelledby",E.id),w.append(_("li",{className:`${I}-ui-nav__group`},[E,L])),s(A.items,L,P,C);continue}w.append(l(A,P,C))}}function l(g,w,P){const C=Et(g.label),A=!!g.children?.length,E=_("button",{type:"button",className:`${I}-ui-nav__item`,disabled:!!g.disabled,tabIndex:-1},[g.icon?ut(g.icon,`${I}-ui-nav__icon`):null,_("span",{className:`${I}-ui-nav__label`,textContent:C})]);E.style.setProperty(`--${I}-nav-depth`,String(w));const L=_("span",{className:`${I}-ui-nav__badge`});g.badge===null||g.badge===void 0||g.badge===""?L.hidden=!0:L.textContent=String(g.badge),E.append(L),A&&E.append(_("span",{className:`${I}-ui-nav__chevron`},[ut("chevron-right")]));const M=_("li",{className:`${I}-ui-nav__node`},[E]),q=g.value??C,D={key:q,item:g,label:C,depth:w,parent:P,button:E,badge:L,list:null,open:!!g.open};if(g.value!==void 0&&(E.dataset.value=g.value),g.action&&(E.dataset.action=""),n.push(D),r.has(q)||r.set(q,D),A&&g.children){const V=_("ul",{className:`${I}-ui-nav__children`,id:un(`${t}-c`)});V.setAttribute("role","list"),V.style.setProperty(`--${I}-nav-depth`,String(w)),D.list=V,E.setAttribute("aria-controls",V.id),M.append(V),s(g.children,V,w+1,D)}return E.addEventListener("click",V=>{const U=V.target;D.list&&!c()&&U?.closest?.(`.${I}-ui-nav__chevron`)?b(D,!D.open):y(D)}),M}s(e.items,a,0,null);const c=()=>i.classList.contains(`${I}-ui-nav--collapsed`),u=g=>{if(c()&&g.depth>0)return!1;for(let w=g.parent;w;w=w.parent)if(!w.open)return!1;return!0},d=()=>o?n.find(g=>g.item.value===o):void 0,p=()=>{let g=d();for(;g&&!u(g);)g=g.parent??void 0;return g},h=Fs(a,()=>p()?.button,n.map(g=>g.button));function x(){const g=p(),w=g&&!g.item.disabled?g:n.find(P=>u(P)&&!P.item.disabled);for(const P of n){const C=P.item.value!==void 0&&P.item.value===o;C?P.button.setAttribute("aria-current","page"):P.button.removeAttribute("aria-current"),P===g&&!C?P.button.dataset.trail="":delete P.button.dataset.trail,P.button.tabIndex=P===w?0:-1,P.list&&(P.list.hidden=!P.open,P.button.setAttribute("aria-expanded",String(P.open))),c()?P.button.title=P.label:P.button.removeAttribute("title"),c()?P.button.setAttribute("aria-label",P.label):P.button.removeAttribute("aria-label")}h()}function b(g,w){!g.list||g.open===w||(g.open=w,x(),e.onToggle?.(g.key,w))}function f(g,w){const P=n.find(A=>A.item.value===g&&!A.item.action);if(!P)return;const C=o!==g;o=g;for(let A=P.parent;A;A=A.parent)A.open||(A.open=!0,e.onToggle?.(A.key,!0));x(),w&&C&&e.onChange?.(g)}function y(g){if(!g.item.disabled){if(g.item.action){g.item.action();return}if(g.list){if(c()){const P=g.item.value??k(g);P&&f(P,!0);return}g.item.value!==void 0&&g.item.value!==o?(g.open||b(g,!0),f(g.item.value,!0)):b(g,!g.open);return}g.item.value!==void 0&&f(g.item.value,!0)}}const k=g=>n.find(w=>w.item.value!==void 0&&!w.item.action&&!w.item.disabled&&v(w,g))?.item.value,v=(g,w)=>{for(let P=g.parent;P;P=P.parent)if(P===w)return!0;return!1};return i.addEventListener("keydown",g=>{const w=n.find(E=>E.button===g.target);if(!w)return;const P=n.filter(E=>u(E)&&!E.item.disabled),C=P.indexOf(w);let A;switch(g.key){case"ArrowDown":A=P[C+1]??P[0];break;case"ArrowUp":A=P[C-1]??P[P.length-1];break;case"Home":A=P[0];break;case"End":A=P[P.length-1];break;case"ArrowRight":w.list&&!c()&&(w.open?A=P.find(E=>E.parent===w&&!E.item.disabled):b(w,!0));break;case"ArrowLeft":w.list&&w.open&&!c()?b(w,!1):w.parent&&(A=w.parent);break;default:return}if(g.preventDefault(),!!A){for(const E of n)E.button.tabIndex=E===A?0:-1;A.button.focus()}}),e.collapsed&&i.classList.add(`${I}-ui-nav--collapsed`),e.value!==void 0?f(e.value,!1):x(),{element:i,value:()=>o,setValue:(g,w=!1)=>f(g,w),setOpen:(g,w)=>{const P=r.get(g);P&&b(P,w)},setCollapsed:g=>{i.classList.toggle(`${I}-ui-nav--collapsed`,g),x()},isCollapsed:c,setBadge:(g,w)=>{const P=r.get(g);if(!P?.badge)return;const C=w===null||w==="";P.badge.hidden=C,P.badge.textContent=C?"":String(w)},labelOf:g=>n.find(w=>w.item.value===g)?.label??"",destroy:()=>h.disconnect()}}const Re=".__P__-ui-sidetabs",T_=Ie("side-tabs",380,String.raw`
${Re} { container: __P__-sidetabs / inline-size; display: flex; flex-direction: column; min-width: 0; min-height: 0; }
${Re}__body { flex: 1 1 auto; display: grid; grid-template-columns: auto minmax(0, 1fr); grid-template-areas: 'nav panels'; min-height: 0; }
${Re}__menu { display: none; }
${Re}__nav { grid-area: nav; display: flex; flex-direction: column; box-sizing: border-box; width: 232px; min-height: 0; padding: 12px 10px; border-right: 1px solid var(--__P__-border); }
${Re}--rail ${Re}__nav { width: auto; padding: 12px 8px; }
${Re}__nav > .__P__-ui-nav { flex: 1 1 auto; }
${Re}__foot { display: flex; align-items: center; gap: 8px; padding-top: 8px; border-top: 1px solid var(--__P__-border); }
${Re}__rail {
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
  transition: color 0.15s, background-color 0.15s, scale ${X.dur} ${X.spring};
}
${Re}__rail:hover { color: var(--__P__-foreground); background: var(--__P__-muted); }
${Re}__rail:active { scale: calc(1 - 0.08 * ${X.k}); }
${Re}__rail:focus-visible { outline: 2px solid var(--__P__-ring); outline-offset: 1px; }
${Re}__rail .__P__-ui-icon { width: 16px; height: 16px; transition: rotate ${X.dur} ${X.spring}; }
${Re}--rail ${Re}__rail { margin: 0 auto; }
${Re}--rail ${Re}__rail .__P__-ui-icon { rotate: 180deg; }
${Re}__panels { grid-area: panels; min-width: 0; min-height: 0; overflow: auto; padding: 16px 20px; }
${Re}__panel[hidden] { display: none; }
${Re}__panel:not([hidden]) { animation: __P__-ui-sidetabs-in ${X.dur} ${X.out}; }
@keyframes __P__-ui-sidetabs-in { from { opacity: 0; translate: 0 calc(6px * ${X.k}); } }
${Re}__title { margin: 0 0 14px; color: var(--__P__-foreground); font: 600 18px/26px var(--__P__-font); letter-spacing: -0.01em; }

@container __P__-sidetabs (max-width: 600px) {
  ${Re}__body { grid-template-columns: minmax(0, 1fr); grid-template-areas: 'menu' 'panels'; }
  ${Re}__menu {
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
  ${Re}__menu:focus-visible { outline: 2px solid var(--__P__-ring); outline-offset: 1px; }
  ${Re}__menu .__P__-ui-icon { flex: none; width: 16px; height: 16px; }
  ${Re}__menu-label { flex: 1 1 auto; min-width: 0; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
  ${Re}__menu-chevron { color: var(--__P__-muted-foreground); transition: rotate ${X.dur} ${X.spring}; }
  ${Re}[data-menu="open"] ${Re}__menu-chevron { rotate: 180deg; }
  ${Re}__nav {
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
  ${Re}[data-menu="closed"] ${Re}__nav { display: none; }
  ${Re}[data-menu="open"] ${Re}__nav { animation: __P__-ui-sidetabs-drop ${X.dur} ${X.spring}; }
  ${Re}__rail { display: none; }
  /* The rail button is hidden here: a footer holding only it goes too */
  ${Re}__foot:not(:has(> :not(${Re}__rail))) { display: none; }
  ${Re}__panels { padding: 12px; }
}
@keyframes __P__-ui-sidetabs-drop { from { opacity: 0; scale: 1 calc(1 - 0.06 * ${X.k}); translate: 0 calc(-4px * ${X.k}); } }
`);function M_(e){Ge(T_);const t=un(`${I}-ui-sidetabs`),n=new Map,r=v=>{for(const g of v)g.type!=="separator"&&(g.type==="group"?r(g.items):(g.value!==void 0&&g.content!==void 0&&n.set(g.value,g),g.children&&r(g.children)))};r(e.items);const o=new Map,a=_("div",{className:`${I}-ui-sidetabs__panels`}),i=_("span",{className:`${I}-ui-sidetabs__menu-label`}),s=_("button",{type:"button",className:`${I}-ui-sidetabs__menu`},[ut("menu"),i,ut("chevron-down",`${I}-ui-sidetabs__menu-chevron`)]),l=_("div",{className:`${I}-ui-sidetabs__nav`,id:`${t}-nav`});s.setAttribute("aria-controls",l.id),s.setAttribute("aria-expanded","false"),s.title=dn("sections");let c=null;e.collapsible&&(c=_("button",{type:"button",className:`${I}-ui-sidetabs__rail`},[ut("panel-left")]),c.addEventListener("click",()=>x(!d.isCollapsed())));const u=e.footer||c?_("div",{className:`${I}-ui-sidetabs__foot`},[e.footer??null,c]):void 0,d=L_({items:e.items,...e.ariaLabel?{ariaLabel:e.ariaLabel}:{},...e.variant?{variant:e.variant}:{},...e.header?{header:e.header}:{},...e.railHeader?{railHeader:e.railHeader}:{},...u?{footer:u}:{},collapsed:!!(e.collapsible&&e.collapsed),onChange:v=>y(v,!0)});l.append(d.element);const p=_("div",{className:`${I}-ui-sidetabs__body`},[s,l,a]),h=_("div",{className:Xe(`${I}-ui-sidetabs`,e.className)},[p]);function x(v){if(d.setCollapsed(v),h.classList.toggle(`${I}-ui-sidetabs--rail`,v),c){const g=dn(v?"expand":"collapse");c.setAttribute("aria-label",g),c.title=g,c.setAttribute("aria-pressed",String(v))}}x(!!(e.collapsible&&e.collapsed));function b(v){h.dataset.menu=v?"open":"closed",s.setAttribute("aria-expanded",String(v))}b(!1),s.addEventListener("click",()=>b(h.dataset.menu!=="open")),h.addEventListener("keydown",v=>{v.key==="Escape"&&h.dataset.menu==="open"&&(v.stopPropagation(),b(!1),s.focus())});function f(v){const g=o.get(v);if(g)return g;const w=n.get(v);if(!w?.content)return null;const P=_("section",{className:`${I}-ui-sidetabs__panel`,id:un(`${t}-p`),hidden:!0});return P.setAttribute("aria-label",d.labelOf(v)),e.titles&&P.append(_("h2",{className:`${I}-ui-sidetabs__title`,textContent:d.labelOf(v)})),P.append(...ko(w.content).filter(C=>!!C)),o.set(v,P),a.append(P),P}function y(v,g){if(f(v)){for(const[P,C]of o)C.hidden=P!==v;h.dataset.value=v,i.textContent=d.labelOf(v),b(!1),g&&e.onChange?.(v)}}const k=e.value!==void 0&&n.has(e.value)?e.value:n.keys().next().value;return k!==void 0&&(d.setValue(k),y(k,!1)),{element:h,nav:d,value:()=>h.dataset.value??"",select:(v,g=!1)=>{d.setValue(v),y(v,g)},panel:f,destroy:()=>d.destroy()}}const nl=e=>({background:`color-mix(in srgb, var(${e}) 10%, var(--__P__-card))`,borderColor:`color-mix(in srgb, var(${e}) 35%, transparent)`,color:`var(${e})`}),$_=Ie("alert",385,Be({".__P__-ui-alert":{position:"relative",display:"flex",alignItems:"flex-start",gap:"12px",padding:"12px 16px",border:"1px solid var(--__P__-border)",borderRadius:"var(--__P__-radius)",background:"var(--__P__-card)",color:"var(--__P__-card-foreground)",fontSize:"14px",lineHeight:"20px"},".__P__-ui-alert svg.__P__-ui-alert__icon":{width:"16px",height:"16px",marginTop:"2px",flexShrink:0,color:"currentColor"},".__P__-ui-alert__body":{display:"flex",flexDirection:"column",gap:"2px",flex:1,minWidth:0},".__P__-ui-alert__title":{fontSize:"14px",fontWeight:600,lineHeight:"20px",letterSpacing:"-0.01em"},".__P__-ui-alert__description":{fontSize:"13px",lineHeight:"19px",color:"var(--__P__-muted-foreground)",overflowWrap:"anywhere"},".__P__-ui-alert__action":{display:"flex",alignItems:"center",gap:"8px",flexShrink:0,alignSelf:"center"},".__P__-ui-alert__close":{display:"inline-flex",alignItems:"center",justifyContent:"center",width:"24px",height:"24px",padding:0,margin:"-2px -6px -2px 0",border:"none",borderRadius:"calc(var(--__P__-radius) - 4px)",background:"transparent",color:"currentColor",opacity:.6,cursor:"pointer",flexShrink:0,transition:"opacity 0.15s, background 0.15s"},".__P__-ui-alert__close:hover":{opacity:1,background:"color-mix(in srgb, currentColor 10%, transparent)"},".__P__-ui-alert__close:focus-visible":{outline:"2px solid var(--__P__-ring)",outlineOffset:"2px",opacity:1},".__P__-ui-alert__close svg.__P__-ui-icon":{width:"14px",height:"14px"},".__P__-ui-alert--destructive":nl("--__P__-danger"),".__P__-ui-alert--warning":nl("--__P__-warning"),".__P__-ui-alert--success":nl("--__P__-success"),".__P__-ui-alert--destructive .__P__-ui-alert__description, .__P__-ui-alert--warning .__P__-ui-alert__description, .__P__-ui-alert--success .__P__-ui-alert__description":{color:"color-mix(in srgb, currentColor 82%, var(--__P__-foreground))"}})),N_={default:"info",destructive:"circle-x",warning:"triangle-alert",success:"check"};function z_(e,t){return e===!1?null:e===void 0||typeof e=="string"?ut(e??N_[t],`${I}-ui-alert__icon`):zr(e)?(e.classList.add(`${I}-ui-icon`,`${I}-ui-alert__icon`),e.hasAttribute("aria-hidden")||e.setAttribute("aria-hidden","true"),e):null}function Zu(e){Ge($_);const t=e.variant??"default",n=Et(e.title),r=e.description!==void 0?lx(e.description):[],o=_("div",{className:`${I}-ui-alert__body`},[n?_("div",{className:`${I}-ui-alert__title`,textContent:n}):null,r.length>0?_("div",{className:`${I}-ui-alert__description`},r):null]),a=_("div",{className:Xe(`${I}-ui-alert`,`${I}-ui-alert--${t}`,e.className)});a.setAttribute("role",t==="destructive"||t==="warning"?"alert":"status");const i=z_(e.icon,t);if(i&&a.append(i),a.append(o),e.action&&a.append(_("div",{className:`${I}-ui-alert__action`},[e.action])),e.dismissible){const s=_("button",{type:"button",className:`${I}-ui-alert__close`,onClick:()=>{a.remove(),e.onDismiss?.()}},[ut("x")]);s.setAttribute("aria-label",dn("dismiss")),a.append(s)}return a}const rl={"ts.moveEarlier":"Move earlier","ts.moveLater":"Move later","backup.title":"Settings backup","backup.hint":"Includes module preferences, filters and saved tags. Keep the file private. Accounts, API keys, custom endpoints, models, history and caches stay on this device.","backup.download":"Download JSON","backup.choose":"Restore from file","backup.confirm":"Replace your ExDeck preferences and saved tags with this backup and reload this tab?","backup.warning":"Only restore a file you trust. Unsaved changes in this tab will be lost.","backup.invalid":"Invalid or incompatible ExDeck backup. Maximum size is 512 KB.","backup.exportError":"Could not export. Check your filters and settings.","backup.restoreError":"Could not restore the backup. Check userscript storage.","common.close":"Close","common.save":"Save","common.copy":"Copy","common.copied":"Copied","common.restore":"Restore","common.retry":"Retry","common.language":"Language","common.lang.auto":"Auto","common.lang.ru":"RU","common.lang.en":"EN","common.updateAvailable":"Update available","common.install":"Install","common.upToDate":"Up to date","common.updateFailed":"Update check failed","menu.open":"Open ExDeck Hub","menu.settings":"Settings & Modules","menu.restore":"Restore session","menu.copyJson":"Copy JSON","menu.toEH":"Open E-Hentai","menu.toEx":"Open ExHentai","menu.checkUpdates":"Check updates","auth.title":"ExDeck","auth.moduleName":"Auth & Session","auth.moduleDesc":"Auto login, cookie guard, and incognito sync","auth.login":"Login","auth.password":"Password","auth.signIn":"Sign in","auth.forum":"Forum","auth.advanced":"Advanced","auth.switchAccount":"Switch account","auth.sessionActive":"Session active","auth.importLabel":"Import (header / JSON / Netscape)","auth.memberId":"Member ID","auth.igneous":"Igneous","auth.passHash":"Pass hash","auth.autoOpen":"Auto-open dialog","auth.autoReload":"Auto-reload page","auth.syncEH":"Sync E-Hentai","auth.syncEx":"Sync ExHentai","auth.dotOk":"ExDeck: signed in","auth.dotWarn":"ExDeck: sign in required","auth.status.manual":"Signed in","auth.status.sad_panda":"Session expired","auth.status.missing_credentials":"Sign in required","auth.status.unauthenticated_page":"Sign in required","auth.status.igneous_mystery":"Token rejected","auth.status.missing_igneous":"Missing token","auth.msg.enterCreds":"Enter login and password","auth.msg.verifyOnForum":"Verify on forum","auth.msg.badCreds":"Wrong login or password","auth.msg.networkError":"Network error","auth.msg.done":"Done","auth.msg.doneNoToken":"Signed in, no token","auth.msg.imported":"Imported","auth.msg.rejectedToken":"Rejected","auth.msg.badId":"Invalid ID","auth.msg.badHash":"Invalid hash","auth.msg.badIgneous":"Invalid igneous","auth.msg.saved":"Saved","auth.msg.restored":"Restored","settings.title":"ExDeck Settings","settings.search":"Search settings","settings.previousMatch":"Previous match","settings.nextMatch":"Next match","settings.noMatch":"No matches","settings.btn":"Settings","settings.openHub":"Settings & Modules","settings.tab.appearance":"Appearance","settings.tab.modules":"Modules","settings.general":"General","settings.shadcn.enable":"Shadcn UI theme","settings.shadcn.preset":"Theme preset","settings.shadcn.accent":"Accent color","settings.shadcn.radius":"Corners","settings.shadcn.navMode":"Site navigation · Desktop","settings.shadcn.mobileNavMode":"Site navigation · Mobile","settings.navMode.text":"Text","settings.navMode.icons":"Icons","settings.navMode.both":"Icons and text","settings.dockPos":"Corner button position","settings.dockPos.br":"Bottom-right","settings.dockPos.bl":"Bottom-left","settings.dockPos.tr":"Top-right","settings.dockPos.tl":"Top-left","settings.preview.title":"Preview","settings.preview.tag":"female:tag","settings.preview.btn":"Action","settings.accent.theme":"Theme","settings.accent.zinc":"Zinc","settings.accent.blue":"Blue","settings.accent.violet":"Violet","settings.accent.rose":"Rose","settings.accent.amber":"Amber","settings.accent.emerald":"Emerald","settings.accent.cyan":"Cyan","settings.radius.sharp":"2px","settings.radius.small":"5px","settings.radius.default":"8px","settings.radius.round":"12px","settings.modules.locked":"Core","settings.modules.active":"Enabled","settings.modules.off":"Off","settings.modules.hidden":"Hidden","settings.modules.hide":"Hide","settings.modules.show":"Show","settings.modules.ctrlHint":"Hold Ctrl to hide or reveal modules","settings.modules.hiddenCount":"Hidden","settings.updates.check":"Check updates","mod.ui.shadcn.name":"Shadcn UI Theme","mod.ui.shadcn.desc":"Full ExHentai restyle with presets, accents, and light themes","mod.search.tagSuggest.name":"Tag Autocomplete","mod.search.tagSuggest.desc":"Live tag suggestions, short namespaces, and synced bookmarks","ts.bookmarks":"Bookmarks","ts.tags":"Tags","ts.loading":"Loading...","ts.empty":"No matching tags","ts.error":"Failed to load tags","ts.pin":"Bookmark tag","ts.unpin":"Remove bookmark","ts.chipsToggle":"Interactive tag chips bar","ts.cacheTtl":"Cache TTL","ts.clearCache":"Clear cache","ts.cacheCleared":"Tag cache cleared","ts.copyBookmarks":"Copy bookmarks","ts.chipHint":"Click: cycle - / ~ · Middle-click: remove","settings.tab.filters":"Filters & Tracker","settings.tab.tools":"Tools","settings.fullWidth":"Full width layout","settings.adsBeGone":"Hide ad iframes","mod.gallery.tracker.name":"Tracker & Filters","mod.gallery.tracker.desc":"Visited history, hidden galleries, regex filters, and tag preview","mod.gallery.autopager.name":"Autopager & Perks","mod.gallery.autopager.desc":"Infinite scroll, lazy thumbnails with comment pause, full width, ad block","mod.gallery.enhancer.name":"Page Enhancer","mod.gallery.enhancer.desc":"Quick favorites, in-page popups, magnet copy, hover preview, MPV & hotkeys","mod.reader.comic.name":"Comic Reader","mod.reader.comic.desc":"Fullscreen reader with single/double/vertical modes, RTL/LTR, zoom & filters","mod.favorites.export.name":"Favorites Export","mod.favorites.export.desc":"Crawl and export favorites to TXT, JSON, or CSV","tracker.visited":"Visited","tracker.hidden":"Hidden","tracker.downloaded":"Downloaded","tracker.hideVisited":"Hide visited","tracker.showVisited":"Show visited","tracker.showHidden":"Show hidden","tracker.hideHidden":"Hide hidden","tracker.filtersOn":"Filters on","tracker.filtersOff":"Filters off","tracker.history":"History","tracker.batchOpen":"Open batch","tracker.softHide":"Soft hide (dim instead of remove)","tracker.filtersEnabled":"Enable client-side filters","tracker.tagPreview":"Tag preview on hover","tracker.minPages":"Minimum pages","tracker.minRating":"Minimum rating","tracker.titleRegex":"Title regex (one per line)","tracker.uploaderRegex":"Uploader regex (one per line)","tracker.tagRegex":"Tag regex (one per line)","tracker.never":"Never visited","tracker.hide":"Hide","tracker.unhide":"Unhide","tracker.delete":"Delete","tracker.export":"Export","tracker.import":"Import","tracker.clear":"Clear","tracker.openHistory":"Open history","tracker.noRecords":"No records yet","tracker.emptyTitle":"No items","tracker.hiddenCount":"Filtered on page","tracker.batchOpened":"Opened galleries","tracker.imported":"Imported entries","tracker.cleared":"Store cleared","ap.infiniteList":"Infinite scroll on lists","ap.moreThumbs":"Load more thumbnails on gallery page","ap.commentPause":"Pause thumbnails for comments","ap.prefetchNext":"Prefetch next page in background","ap.liveUrl":"Update URL while scrolling","ap.maxPages":"Max auto-loaded pages (0 = unlimited)","ap.page":"Page","ap.loading":"Loading...","ap.paused":"Paused","ap.done":"End","ap.pause":"Pause","ap.resume":"Resume","ap.comments":"Comments","ap.top":"Top","ap.bottom":"Bottom","ap.prev":"Prev","ap.next":"Next","ap.loadMore":"Load more","enh.quickFav":"Quick favorites picker","enh.betterPopups":"In-page archive/torrent/fav popups","enh.copyMagnet":"Copy magnet button on torrents","enh.quickTorrent":"Direct download single torrent","enh.torrentTableActions":"Inline Download / Magnet buttons in Torrents table","enh.torrentColActions":"Actions","enh.torrentDl":".torrent","enh.torrentTableToggle":"Table buttons","enh.jpTitle":"Japanese tab title","enh.hoverPreview":"Thumbnail hover preview","enh.commentLinks":"Linkify URLs in comments","enh.altRating":"Alternative fav/rating ratio","enh.jumpButtons":"Top / Bottom jump buttons","enh.openNewTab":"Open galleries in new tab","enh.improvedNav":"Extra navigation links","enh.dawnReward":"Collect daily Dawn reward","enh.keyNav":"Keyboard navigation (J/K, Arrows)","enh.mpv":"MPV viewer enhancements","enh.galleryTagSearch":"Alt-click tag search on gallery","enh.favTitle":"Quick Favorite","enh.favNote":"Note (optional)","enh.favRemove":"Remove from Favorites","enh.favSaved":"Favorite updated","enh.favFailed":"Favorite request failed","enh.magnet":"Magnet","enh.archive":"Archive","enh.torrents":"Torrents","enh.forums":"Forums","enh.wiki":"Wiki","enh.switchEH":"E-Hentai","enh.switchEX":"ExHentai","enh.fitHeight":"Fit height","enh.fitWidth":"Fit width","enh.commentHideUsers":"Hide comments by users (CSV)","enh.commentHideKeywords":"Hide comments by keywords (CSV)","enh.dawnCollected":"Daily Dawn reward checked","enh.archiveBtn":"A","enh.tierMasterwork":"Masterwork","enh.tierExcellent":"Excellent","enh.tierGood":"Good","enh.tierAverage":"Average","enh.tierLow":"Low","reader.launch":"Read Comic","reader.open":"Open Reader","reader.fitScreen":"Fit screen","reader.fitOriginal":"Original","reader.mode":"Reader mode","reader.mode.single":"Single","reader.mode.double":"Double","reader.mode.auto":"Auto","reader.mode.vertical":"Vertical","reader.dir":"Direction","reader.dir.rtl":"RTL","reader.dir.ltr":"LTR","reader.fit":"Image fit","reader.fit.contain":"Contain","reader.fit.width":"Width","reader.fit.height":"Height","reader.fit.original":"Original","reader.preload":"Preload pages","reader.pageFill":"Page fill","reader.filters":"Filters","reader.brightness":"Brightness","reader.contrast":"Contrast","reader.saturate":"Saturation","reader.autoScroll":"Auto-scroll","reader.fullscreen":"Fullscreen","reader.reload":"Reload","reader.jumpPrompt":"Jump to page","reader.errorRetry":"Failed to load — click to retry","reader.quota509":"Image viewing limit reached (509)","reader.resume":"Resume page","fav.exportBtn":"Export Favorites","fav.title":"Export All Favorites","fav.start":"Start","fav.stop":"Stop","fav.delay":"Delay (ms)","fav.hideTable":"Hide page table while crawling","fav.toggleTitles":"Toggle titles","fav.downloadTxt":"TXT","fav.downloadJson":"JSON","fav.downloadCsv":"CSV","fav.idle":"Ready to crawl from current page","fav.running":"Crawling","fav.stopped":"Stopped","fav.done":"Completed","fav.warnOffset":"Warning: URL is paginated — crawl starts from this page","fav.noHits":"No favorites found on this page","fav.items":"items","fav.pages":"pages","antiban.title":"Anti-ban guard","antiban.profile":"Request profile","antiban.profile.safe":"Safe","antiban.profile.balanced":"Balanced","antiban.profile.fast":"Fast","antiban.status":"Status","antiban.ok":"OK","antiban.cooldown":"Cooldown","antiban.reset":"Reset","antiban.toast":"Rate limit detected — requests paused","ap.delayMs":"Page delay (ms)","mod.app.shell.name":"SPA Soft Navigation","mod.app.shell.desc":"Instant page transitions with LRU cache (0 requests on Back/Forward)","shell.refresh":"Refresh page (bypass cache)","shell.clearCache":"Clear page cache","shell.cacheCleared":"Page cache cleared","settings.tab.general":"General & Modules","settings.tab.shell":"SPA Shell","settings.tab.tagSuggest":"Tag Autocomplete","settings.tab.tracker":"Tracker & Filters","settings.tab.autopager":"Autopager & Perks","settings.tab.enhancer":"Page Enhancer","settings.tab.favExport":"Favorites Export","tracker.showBar":"Show tracker bar on lists","tracker.selectMode":"Select","tracker.openSelected":"Open selected","tracker.hideSelected":"Hide selected","tracker.showRelativeTime":"Show relative visit time","ts.bookmarksManage":"Saved bookmarks","ts.importBookmarks":"Import bookmarks JSON","ts.noBookmarks":"No bookmarks saved yet (press Alt+B in search)","enh.hoverDelayMs":"Hover preview delay (ms)","mod.gallery.reader.name":"Lightbox Reader","mod.gallery.reader.desc":"In-page viewer on pinus-ui-kit with wheel paging, lazy showpage & anti-ban prefetch","settings.tab.reader":"Reader","reader.openBtn":"Read","reader.resumeBtn":"Resume p.","reader.lightboxBtn":"Lightbox","reader.interceptThumbs":"Open gallery thumbnails in Lightbox","reader.wheelPaging":"Wheel paging","reader.wheelAction":"Mouse wheel","reader.wheelZoom":"Zoom","reader.wheelPage":"Page","reader.wheelToggleHint":"Toggle wheel: Zoom (Shift+wheel pages) / Page (Ctrl+wheel zooms)","reader.rtl":"Right-to-left (Manga)","reader.prefetchNext":"Prefetch next page (0 in Safe)","reader.cacheImages":"Cache loaded images (IndexedDB)","reader.clearImageCache":"Clear image cache","reader.imageCacheCleared":"Reader image cache cleared","reader.showThumbnails":"Show thumbnail strip","reader.animations":"Animations","reader.loadingPage":"Loading page","reader.reloadNl":"Reload via another H@H server (nl)","reader.openNative":"Open native page","reader.downloadPage":"Download / full image","reader.rtlToggle":"RTL mode","reader.safePrefetchNote":"To protect your Image Viewing Limit, prefetch is capped at 1 page ahead and automatically disabled in the Safe anti-ban profile.","reader.viewMode":"Reading mode","reader.modeSingle":"Single","reader.modeDouble":"Double","reader.modeScroll":"Scroll","reader.modeScrollV":"Vertical","reader.modeScrollH":"Horizontal","reader.firstPageSingle":"Cover page single (double mode)","reader.autoWideSingle":"Auto single for wide spreads","reader.offsetToggle":"Shift spread pairing (+1)","reader.lensTitle":"Chrome Lens & Translation","reader.lensEnabled":"Enable Chrome Lens translator","reader.lensTargetLang":"Target language","reader.lensSourceLang":"Source language","reader.lensOcrLang":"OCR language","reader.lensTileLongImages":"Tile long strips (webtoon)","reader.lensMangaMode":"Manga mode (bubble growth)","reader.lensBubbleShape":"Fit text to bubble shape","reader.lensReflowHorizontal":"Reflow horizontal text","reader.lensMangaBoxGrowth":"Bubble width growth","reader.lensMangaMinPx":"Manga min font (px)","reader.lensVerticalText":"Vertical text","reader.lensFitToBox":"Shrink to avoid overlap","reader.lensKeepMinSize":"Keep minimum font size","reader.lensLineSpacing":"Line spacing","reader.lensTextAlign":"Text alignment","reader.lensDrawBackground":"Erase source text","reader.lensEraseMode":"Text erase mode","reader.lensErasePatch":"Patch","reader.lensEraseHull":"Hull","reader.lensEraseBlur":"Blur","reader.lensEraseSolid":"Solid","reader.lensHullPadding":"Hull padding","reader.lensPatchPadding":"Patch padding","reader.lensFillColor":"Fill color (hex)","reader.lensFontFamily":"Font family","reader.lensFontWeight":"Font weight","reader.lensTextColor":"Text color (hex)","reader.lensOutlineColor":"Outline color (hex)","reader.lensOutlineScale":"Outline thickness","reader.lensMinReadablePx":"Min readable size (px)","reader.lensSupersample":"Render sharpness","reader.lensJpegQuality":"Upload JPEG quality","reader.lensMaxSide":"Upload max side (px)","reader.lensPersistCache":"Persist Lens cache (IndexedDB)","reader.lensResetDefaults":"Reset Lens defaults","reader.lensTranslate":"Translate","reader.lensTranslating":"Translating...","reader.lensNoText":"No translatable text found","reader.lensClearCache":"Clear Lens cache","reader.lensCacheCleared":"Lens cache cleared","reader.panel.title":"Translation settings","reader.panel.reset":"Reset","reader.panel.group.manga":"Manga & bubbles","reader.panel.group.paragraphs":"Paragraphs & reflow","reader.panel.group.erasing":"Text erasing","reader.panel.group.text":"Typography & quality","reader.opt.auto":"Auto","reader.opt.on":"On","reader.opt.off":"Off","reader.opt.keep":"Keep vertical","reader.opt.horizontal":"Horizontal","reader.opt.left":"Left","reader.opt.center":"Center","reader.opt.right":"Right","tx.title":"Text Translator (Comments)","tx.provider":"Provider","tx.language":"Target language","tx.fallback":"Fallback chain on error","tx.fallbackOrder":"Fallback order (CSV)","tx.openaiPreset":"OpenAI preset","tx.baseUrl":"API Base URL","tx.apiKey":"API Key","tx.model":"Model","tx.deeplTier":"DeepL tier","tag.copy":"Copy tag","tag.copied":"Tag copied","stylus.title":"No-Flash Preload (Stylus)","stylus.desc":"Eliminates the brief unstyled white flash before Tampermonkey injects on slow connections (1.2s failsafe).","stylus.install":"Install in Stylus","stylus.copyUrl":"Copy URL","settings.example":"Live example","settings.regexExamples":"Quick examples (click to add)","settings.bubblePreview":"Manga bubble preview","settings.bubbleSample":"This is how translated manga speech bubbles will look!","settings.auto":"Auto","comment.translate":"Translate","comment.translating":"Translating...","comment.showOriginal":"Hide translation","comment.translatedTo":"Translated to","comment.translateError":"Translation failed","sp.backToGallery":"Gallery","sp.fitScreen":"Fit","sp.fitWidth":"Width","sp.fitHeight":"Height","sp.fitOriginal":"Original 1:1","sp.toggleStrip":"Toggle gallery strip","sp.similar":"Show galleries with this image","sp.loadMore":"+ More","sp.loadingStrip":"Loading gallery thumbnails..."},Qu={"ts.moveEarlier":"Переместить раньше","ts.moveLater":"Переместить позже","backup.title":"Резервная копия настроек","backup.hint":"В файл войдут настройки модулей, фильтры и закладки тегов. Храните его в надёжном месте. Аккаунты, ключи API, адреса серверов, модели, история и кеш останутся на этом устройстве.","backup.download":"Скачать JSON","backup.choose":"Восстановить из файла","backup.confirm":"Заменить настройки ExDeck и закладки тегов данными из копии и перезагрузить вкладку?","backup.warning":"Используйте только проверенные файлы. Несохранённые изменения в этой вкладке будут потеряны.","backup.invalid":"Файл повреждён или несовместим с ExDeck. Максимальный размер 512 КБ.","backup.exportError":"Не удалось создать копию. Проверьте фильтры и настройки.","backup.restoreError":"Не удалось восстановить копию. Проверьте хранилище скрипта.","common.close":"Закрыть","common.save":"Сохранить","common.copy":"Копировать","common.copied":"Скопировано","common.restore":"Восстановить","common.retry":"Повторить","common.language":"Язык","common.lang.auto":"Авто","common.lang.ru":"RU","common.lang.en":"EN","common.updateAvailable":"Доступна","common.install":"Обновить","common.upToDate":"Актуальная версия","common.updateFailed":"Ошибка проверки обновлений","menu.open":"Открыть ExDeck Hub","menu.settings":"Настройки и модули","menu.restore":"Восстановить сессию","menu.copyJson":"Копировать JSON","menu.toEH":"Открыть E-Hentai","menu.toEx":"Открыть ExHentai","menu.checkUpdates":"Проверить обновления","auth.title":"ExDeck","auth.moduleName":"Вход и сессия","auth.moduleDesc":"Автовход, защита кук и синк в инкогнито","auth.login":"Логин","auth.password":"Пароль","auth.signIn":"Войти","auth.forum":"Форум","auth.advanced":"Дополнительно","auth.switchAccount":"Сменить аккаунт","auth.sessionActive":"Сессия активна","auth.importLabel":"Импорт (header / JSON / Netscape)","auth.memberId":"Member ID","auth.igneous":"Igneous","auth.passHash":"Pass hash","auth.autoOpen":"Автооткрытие окна","auth.autoReload":"Автообновление страницы","auth.syncEH":"Синк с E-Hentai","auth.syncEx":"Синк с ExHentai","auth.dotOk":"ExDeck: вход выполнен","auth.dotWarn":"ExDeck: нужен вход","auth.status.manual":"Вход выполнен","auth.status.sad_panda":"Сессия истекла","auth.status.missing_credentials":"Нужен вход","auth.status.unauthenticated_page":"Нужен вход","auth.status.igneous_mystery":"Токен отклонён","auth.status.missing_igneous":"Нет токена","auth.msg.enterCreds":"Введите логин и пароль","auth.msg.verifyOnForum":"Нужна проверка на форуме","auth.msg.badCreds":"Неверный логин или пароль","auth.msg.networkError":"Ошибка сети","auth.msg.done":"Готово","auth.msg.doneNoToken":"Вошёл, но токена нет","auth.msg.imported":"Импортировано","auth.msg.rejectedToken":"Отклонён","auth.msg.badId":"Некорректный ID","auth.msg.badHash":"Некорректный hash","auth.msg.badIgneous":"Недопустимый igneous","auth.msg.saved":"Сохранено","auth.msg.restored":"Восстановлено","settings.title":"Настройки ExDeck","settings.search":"Поиск по настройкам","settings.previousMatch":"Предыдущее совпадение","settings.nextMatch":"Следующее совпадение","settings.noMatch":"Ничего не найдено","settings.btn":"Настройки","settings.openHub":"Настройки и модули","settings.tab.appearance":"Оформление","settings.tab.modules":"Модули","settings.general":"Общие","settings.shadcn.enable":"Тема shadcn/ui","settings.shadcn.preset":"Пресет темы","settings.shadcn.accent":"Акцент","settings.shadcn.radius":"Скругление","settings.shadcn.navMode":"Шапка сайта · ПК","settings.shadcn.mobileNavMode":"Шапка сайта · Телефон","settings.navMode.text":"Текст","settings.navMode.icons":"Иконки","settings.navMode.both":"Иконки и текст","settings.dockPos":"Позиция кнопки в углу","settings.dockPos.br":"Снизу справа","settings.dockPos.bl":"Снизу слева","settings.dockPos.tr":"Сверху справа","settings.dockPos.tl":"Сверху слева","settings.preview.title":"Превью","settings.preview.tag":"female:tag","settings.preview.btn":"Кнопка","settings.accent.theme":"По теме","settings.accent.zinc":"Цинк","settings.accent.blue":"Синий","settings.accent.violet":"Фиолетовый","settings.accent.rose":"Розовый","settings.accent.amber":"Янтарный","settings.accent.emerald":"Изумрудный","settings.accent.cyan":"Бирюзовый","settings.radius.sharp":"2px","settings.radius.small":"5px","settings.radius.default":"8px","settings.radius.round":"12px","settings.modules.locked":"Базовый","settings.modules.active":"Вкл","settings.modules.off":"Выкл","settings.modules.hidden":"Скрыт","settings.modules.hide":"Скрыть","settings.modules.show":"Показать","settings.modules.ctrlHint":"Зажми Ctrl, чтобы скрыть или показать модули","settings.modules.hiddenCount":"Скрыто","settings.updates.check":"Проверить обновления","mod.ui.shadcn.name":"Тема shadcn/ui","mod.ui.shadcn.desc":"Редизайн ExHentai с пресетами, акцентами и светлыми темами","mod.search.tagSuggest.name":"Подсказки тегов","mod.search.tagSuggest.desc":"Автодополнение, короткие неймспейсы и закладки тегов","ts.bookmarks":"Закладки","ts.tags":"Теги","ts.loading":"Загрузка...","ts.empty":"Ничего не найдено","ts.error":"Не удалось загрузить теги","ts.pin":"В закладки","ts.unpin":"Убрать из закладок","ts.chipsToggle":"Панель чипов тегов","ts.cacheTtl":"Кэш подсказок","ts.clearCache":"Очистить кэш","ts.cacheCleared":"Кэш тегов очищен","ts.copyBookmarks":"Копировать закладки","ts.chipHint":"Клик: - / ~ · Средняя кнопка: удалить","settings.tab.filters":"Фильтры и история","settings.tab.tools":"Инструменты","settings.fullWidth":"Во всю ширину экрана","settings.adsBeGone":"Скрыть рекламу (iframe)","mod.gallery.tracker.name":"Трекер и фильтры","mod.gallery.tracker.desc":"История просмотров, скрытые галереи, regex-фильтры и превью тегов","mod.gallery.autopager.name":"Автоподгрузка и Perks","mod.gallery.autopager.desc":"Бесконечная лента, ленивые миниатюры с паузой на комменты, полная ширина","mod.gallery.enhancer.name":"Улучшатель страниц","mod.gallery.enhancer.desc":"Быстрое избранное, попапы, magnet, превью, MPV и горячие клавиши","mod.reader.comic.name":"Читалка манги","mod.reader.comic.desc":"Полноэкранный ридер: 1/2 страницы, вертикальный режим, RTL/LTR, зум и фильтры","mod.favorites.export.name":"Экспорт избранного","mod.favorites.export.desc":"Сбор и выгрузка избранного в TXT, JSON и CSV","tracker.visited":"Просмотрено","tracker.hidden":"Скрыто","tracker.downloaded":"Скачано","tracker.hideVisited":"Скрыть просм.","tracker.showVisited":"Показать просм.","tracker.showHidden":"Показать скрытые","tracker.hideHidden":"Спрятать скрытые","tracker.filtersOn":"Фильтры вкл","tracker.filtersOff":"Фильтры выкл","tracker.history":"История","tracker.batchOpen":"Открыть пачку","tracker.softHide":"Мягкое скрытие (затемнение вместо удаления)","tracker.filtersEnabled":"Включить фильтры на клиенте","tracker.tagPreview":"Превью тегов при наведении","tracker.minPages":"Минимум страниц","tracker.minRating":"Минимальный рейтинг","tracker.titleRegex":"Regex по названию (по строке)","tracker.uploaderRegex":"Regex по автору (по строке)","tracker.tagRegex":"Regex по тегам (по строке)","tracker.never":"Не открывалось","tracker.hide":"Скрыть","tracker.unhide":"Показать","tracker.delete":"Удалить","tracker.export":"Экспорт","tracker.import":"Импорт","tracker.clear":"Очистить","tracker.openHistory":"Открыть историю","tracker.noRecords":"Записей пока нет","tracker.emptyTitle":"Пусто","tracker.hiddenCount":"Скрыто на странице","tracker.batchOpened":"Открыто галерей","tracker.imported":"Импортировано записей","tracker.cleared":"Список очищен","ap.infiniteList":"Бесконечная прокрутка списков","ap.moreThumbs":"Догрузка миниатюр на странице галереи","ap.commentPause":"Пауза миниатюр при переходе к комментам","ap.prefetchNext":"Предзагрузка следующей страницы","ap.liveUrl":"Обновлять URL при прокрутке","ap.maxPages":"Макс. страниц (0 = без лимита)","ap.page":"Страница","ap.loading":"Загрузка...","ap.paused":"Пауза","ap.done":"Конец","ap.pause":"Пауза","ap.resume":"Продолжить","ap.comments":"Комментарии","ap.top":"Наверх","ap.bottom":"Вниз","ap.prev":"Назад","ap.next":"Далее","ap.loadMore":"Загрузить ещё","enh.quickFav":"Быстрое избранное","enh.betterPopups":"Встроенные попапы (архив, торренты, избранное)","enh.copyMagnet":"Кнопка Magnet для торрентов","enh.quickTorrent":"Сразу качать единственный торрент","enh.torrentTableActions":"Кнопки скачивания и Magnet в таблице торрентов","enh.torrentColActions":"Действия","enh.torrentDl":".torrent","enh.torrentTableToggle":"Кнопки в таблице","enh.jpTitle":"Японский заголовок вкладки","enh.hoverPreview":"Превью миниатюр при наведении","enh.commentLinks":"Кликабельные ссылки в комментариях","enh.altRating":"Рейтинг избранное/оценки","enh.jumpButtons":"Кнопки Вверх / Вниз","enh.openNewTab":"Открывать галереи в новой вкладке","enh.improvedNav":"Доп. ссылки в верхнем меню","enh.dawnReward":"Ежедневная награда Dawn","enh.keyNav":"Навигация клавишами (J/K, стрелки)","enh.mpv":"Улучшения MPV-ридера","enh.galleryTagSearch":"Alt+клик по тегу для поиска","enh.favTitle":"В избранное","enh.favNote":"Заметка (необязательно)","enh.favRemove":"Удалить из избранного","enh.favSaved":"Избранное обновлено","enh.favFailed":"Ошибка избранного","enh.magnet":"Magnet","enh.archive":"Архив","enh.torrents":"Торренты","enh.forums":"Форум","enh.wiki":"Вики","enh.switchEH":"E-Hentai","enh.switchEX":"ExHentai","enh.fitHeight":"По высоте","enh.fitWidth":"По ширине","enh.commentHideUsers":"Скрыть комменты от (CSV)","enh.commentHideKeywords":"Скрыть комменты со словами (CSV)","enh.dawnCollected":"Награда Dawn проверена","enh.archiveBtn":"A","enh.tierMasterwork":"Шедевр","enh.tierExcellent":"Отлично","enh.tierGood":"Хорошо","enh.tierAverage":"Средне","enh.tierLow":"Низкий","reader.launch":"Читать мангу","reader.open":"Открыть ридер","reader.fitScreen":"Вписать в экран","reader.fitOriginal":"Оригинал","reader.mode":"Режим чтения","reader.mode.single":"1 стр.","reader.mode.double":"Разворот","reader.mode.auto":"Авто","reader.mode.vertical":"Лента","reader.dir":"Направление","reader.dir.rtl":"RTL","reader.dir.ltr":"LTR","reader.fit":"Масштаб","reader.fit.contain":"Вписать","reader.fit.width":"По ширине","reader.fit.height":"По высоте","reader.fit.original":"100%","reader.preload":"Предзагрузка стр.","reader.pageFill":"Сдвиг разворота","reader.filters":"Фильтры","reader.brightness":"Яркость","reader.contrast":"Контраст","reader.saturate":"Насыщенность","reader.autoScroll":"Автопрокрутка","reader.fullscreen":"Полный экран","reader.reload":"Перезагрузить","reader.jumpPrompt":"Перейти на страницу","reader.errorRetry":"Ошибка загрузки — нажмите для повтора","reader.quota509":"Достигнут лимит просмотров (509)","reader.resume":"Продолжить со стр.","fav.exportBtn":"Экспорт избранного","fav.title":"Экспорт всего избранного","fav.start":"Старт","fav.stop":"Стоп","fav.delay":"Пауза (мс)","fav.hideTable":"Скрыть таблицу во время сбора","fav.toggleTitles":"Заголовки вкл/выкл","fav.downloadTxt":"TXT","fav.downloadJson":"JSON","fav.downloadCsv":"CSV","fav.idle":"Готово к сбору с текущей страницы","fav.running":"Сбор","fav.stopped":"Остановлено","fav.done":"Готово","fav.warnOffset":"Внимание: сбор пойдёт с текущей страницы","fav.noHits":"На странице нет избранного","fav.items":"шт.","fav.pages":"стр.","antiban.title":"Антибан и лимиты","antiban.profile":"Профиль запросов","antiban.profile.safe":"Осторожный","antiban.profile.balanced":"Баланс","antiban.profile.fast":"Быстрый","antiban.status":"Статус","antiban.ok":"ОК","antiban.cooldown":"Пауза","antiban.reset":"Сбросить","antiban.toast":"Лимит запросов — пауза для защиты от бана","ap.delayMs":"Пауза между стр. (мс)","mod.app.shell.name":"SPA-навигация","mod.app.shell.desc":"Мгновенные переходы с LRU-кэшем (0 запросов на Назад/Вперёд)","shell.refresh":"Обновить страницу (без кэша)","shell.clearCache":"Очистить кэш страниц","shell.cacheCleared":"Кэш страниц очищен","settings.tab.general":"Общие и модули","settings.tab.shell":"SPA-навигация","settings.tab.tagSuggest":"Подсказки тегов","settings.tab.tracker":"Трекер и фильтры","settings.tab.autopager":"Автоподгрузка","settings.tab.enhancer":"Улучшатель страниц","settings.tab.favExport":"Экспорт избранного","tracker.showBar":"Показывать панель трекера","tracker.selectMode":"Выбор","tracker.openSelected":"Открыть выбранные","tracker.hideSelected":"Скрыть выбранные","tracker.showRelativeTime":"Показывать время просмотра","ts.bookmarksManage":"Сохранённые закладки","ts.importBookmarks":"Импорт закладок (JSON)","ts.noBookmarks":"Закладок пока нет (нажмите Alt+B в поиске)","enh.hoverDelayMs":"Задержка превью (мс)","mod.gallery.reader.name":"Просмотрщик (Lightbox)","mod.gallery.reader.desc":"Встроенный ридер на pinus-ui-kit с листанием колесом, ленивым showpage и антибан-префетчем","settings.tab.reader":"Просмотрщик","reader.openBtn":"Читать","reader.resumeBtn":"Продолжить со стр.","reader.lightboxBtn":"Lightbox","reader.interceptThumbs":"Открывать превью галереи в Lightbox","reader.wheelPaging":"Листание колесом мыши","reader.wheelAction":"Колесо мыши","reader.wheelZoom":"Зум","reader.wheelPage":"Страницы","reader.wheelToggleHint":"Колесо: Зум (Shift+колесо листает) / Страницы (Ctrl+колесо зумит)","reader.rtl":"Справа налево (Манга)","reader.prefetchNext":"Префетч след. стр. (0 в Safe)","reader.cacheImages":"Кэшировать изображения (IndexedDB)","reader.clearImageCache":"Очистить кэш изображений","reader.imageCacheCleared":"Кэш изображений очищен","reader.showThumbnails":"Показывать ленту превью","reader.animations":"Анимации","reader.loadingPage":"Загрузка стр.","reader.reloadNl":"Сменить сервер H@H (nl)","reader.openNative":"Открыть нативную страницу","reader.downloadPage":"Скачать / оригинал","reader.rtlToggle":"Режим RTL","reader.safePrefetchNote":"Чтобы не расходовать Image Viewing Limit, префетч ограничен 1 страницей вперёд и автоматически отключается в профиле Safe.","reader.viewMode":"Режим чтения","reader.modeSingle":"Одна","reader.modeDouble":"Разворот","reader.modeScroll":"Лента","reader.modeScrollV":"Верт. лента","reader.modeScrollH":"Гориз. лента","reader.firstPageSingle":"Обложка отдельно (в развороте)","reader.autoWideSingle":"Широкие сканы одной страницей","reader.offsetToggle":"Сдвиг пары (+1)","reader.lensTitle":"Переводчик Chrome Lens","reader.lensEnabled":"Включить переводчик Chrome Lens","reader.lensTargetLang":"Целевой язык","reader.lensSourceLang":"Исходный язык","reader.lensOcrLang":"Язык OCR","reader.lensTileLongImages":"Нарезка длинных стрипов (webtoon)","reader.lensMangaMode":"Режим манги (увеличение облаков)","reader.lensBubbleShape":"Вписывать в форму облака","reader.lensReflowHorizontal":"Перевёрстка гориз. текста","reader.lensMangaBoxGrowth":"Расширение облака","reader.lensMangaMinPx":"Мин. шрифт манги (px)","reader.lensVerticalText":"Вертикальный текст","reader.lensFitToBox":"Уменьшать, чтобы не наезжало","reader.lensKeepMinSize":"Держать мин. размер шрифта","reader.lensLineSpacing":"Межстрочный интервал","reader.lensTextAlign":"Выравнивание текста","reader.lensDrawBackground":"Стирать исходный текст","reader.lensEraseMode":"Режим затирания текста","reader.lensErasePatch":"Патч","reader.lensEraseHull":"Контур (Hull)","reader.lensEraseBlur":"Блюр","reader.lensEraseSolid":"Заливка","reader.lensHullPadding":"Отступ контура (Hull)","reader.lensPatchPadding":"Отступ патча","reader.lensFillColor":"Цвет заливки (hex)","reader.lensFontFamily":"Шрифт","reader.lensFontWeight":"Толщина шрифта","reader.lensTextColor":"Цвет текста (hex)","reader.lensOutlineColor":"Цвет обводки (hex)","reader.lensOutlineScale":"Толщина обводки","reader.lensMinReadablePx":"Мин. читаемый размер (px)","reader.lensSupersample":"Чёткость рендера","reader.lensJpegQuality":"Качество JPEG при загрузке","reader.lensMaxSide":"Макс. сторона при загрузке (px)","reader.lensPersistCache":"Кэш Lens на диске (IndexedDB)","reader.lensResetDefaults":"Сбросить настройки Lens","reader.lensTranslate":"Перевести","reader.lensTranslating":"Перевод...","reader.lensNoText":"Текст для перевода не найден","reader.lensClearCache":"Очистить кэш Lens","reader.lensCacheCleared":"Кэш Lens очищен","reader.panel.title":"Настройки перевода","reader.panel.reset":"Сброс","reader.panel.group.manga":"Манга и облака","reader.panel.group.paragraphs":"Абзацы и перевёрстка","reader.panel.group.erasing":"Затирание текста","reader.panel.group.text":"Типографика и качество","reader.opt.auto":"Авто","reader.opt.on":"Вкл","reader.opt.off":"Выкл","reader.opt.keep":"Оставить верт.","reader.opt.horizontal":"Горизонтально","reader.opt.left":"Слева","reader.opt.center":"По центру","reader.opt.right":"Справа","tx.title":"Переводчик текста (Комментарии)","tx.provider":"Провайдер","tx.language":"Целевой язык","tx.fallback":"Резервные провайдеры при ошибке","tx.fallbackOrder":"Порядок резервных (CSV)","tx.openaiPreset":"Пресет OpenAI","tx.baseUrl":"API Base URL","tx.apiKey":"API Key","tx.model":"Модель","tx.deeplTier":"Тариф DeepL","tag.copy":"Копировать тег","tag.copied":"Тег скопирован","stylus.title":"Предзагрузка без мигания (Stylus)","stylus.desc":"Убирает короткое мигание старого интерфейса до загрузки Tampermonkey (страховка 1.2с).","stylus.install":"Установить в Stylus","stylus.copyUrl":"Копировать URL","settings.example":"Живой пример","settings.regexExamples":"Быстрые примеры (клик для вставки)","settings.bubblePreview":"Предпросмотр облака манги","settings.bubbleSample":"Так будет выглядеть переведённый текст в облаке манги!","settings.auto":"Авто","comment.translate":"Перевести","comment.translating":"Перевод...","comment.showOriginal":"Скрыть перевод","comment.translatedTo":"Перевод на","comment.translateError":"Ошибка перевода","sp.backToGallery":"К галерее","sp.fitScreen":"В экран","sp.fitWidth":"Ширина","sp.fitHeight":"Высота","sp.fitOriginal":"Оригинал 1:1","sp.toggleStrip":"Показать / скрыть ленту превью","sp.similar":"Найти галереи с этой картинкой","sp.loadMore":"+ Ещё","sp.loadingStrip":"Загрузка превью галереи..."},ep="core.lang",ol=new Set;function al(){const e=$t(ep,"auto");return e==="ru"||e==="en"?e:"auto"}function De(e=al()){return e==="ru"||e==="en"?e:(typeof navigator<"u"&&navigator.language||"en").toLowerCase().startsWith("ru")?"ru":"en"}function I_(e){vt(ep,e);for(const t of ol)try{t()}catch{}try{Jx()}catch{}}function $o(e){return ol.add(e),()=>ol.delete(e)}function m(e,t){return De(t)==="ru"?Qu[e]:rl[e]}let tp=!1;function R_(){tp||(tp=!0,Zg({prefix:"ehx",strings:{close:()=>m("common.close"),dismiss:()=>m("common.close")},container:()=>document.documentElement}),jx("dark"))}const zn=new Map,rr=[],il=[],sl=new Set;function D_(){for(const e of sl)try{e()}catch{}}function np(e){return sl.add(e),()=>sl.delete(e)}function O_(e){const t=new Map(e.map(i=>[i.id,i])),n=new Map,r=new Map;for(const i of e)n.set(i.id,0),r.set(i.id,[]);for(const i of e){const s=new Set([...i.requires??[],...i.after??[]]);for(const l of s)!t.has(l)||l===i.id||(r.get(l)?.push(i.id),n.set(i.id,(n.get(i.id)??0)+1))}const o=[];for(const i of e)(n.get(i.id)??0)===0&&o.push(i.id);const a=[];for(;o.length>0;){const i=o.shift();if(i){a.push(i);for(const s of r.get(i)??[]){const l=(n.get(s)??0)-1;n.set(s,l),l===0&&o.push(s)}}}for(const i of e)a.includes(i.id)||a.push(i.id);return a}function B_(e){zn.clear(),rr.length=0;for(const t of e){const n=t.locked?!0:Nt(t.id,"enabled",t.defaultEnabled);zn.set(t.id,{module:t,enabled:n,setupDone:!1,mounted:!1,cleanups:[]})}rr.push(...O_(e))}function ll(){return rr.map(e=>zn.get(e)).filter(e=>!!e).map(e=>({id:e.module.id,name:e.module.name(),description:e.module.description?e.module.description():"",enabled:e.enabled,locked:!!e.module.locked}))}function yn(e){return zn.get(e)?.enabled??!1}function rp(e,t,n){return e.sites&&!e.sites.includes(t)?!1:e.pages==="any"?!0:e.pages.includes(n)}function cl(e,t,n){return{moduleId:e.module.id,site:t,page:n,onCleanup(r){e.cleanups.push(r)}}}function Gr(e,t,n){try{n()}catch(r){Kg(e,`${t} failed`,r)}}function q_(){const e=kt(),t=$r();for(const n of rr){const r=zn.get(n);!r||!r.enabled||rp(r.module,e,t)&&r.module.early&&Gr(n,"early",()=>r.module.early?.())}}function dl(e){const t=kt(),n=e??$r();for(const r of rr){const o=zn.get(r);if(!o)continue;const a=o.enabled&&rp(o.module,t,n);if(a&&!o.mounted){if(o.module.styles){const s=typeof o.module.styles=="function"?o.module.styles():o.module.styles;s.trim()&&Pt(`ehx-mod-${r}`,s)}const i=cl(o,t,n);!o.setupDone&&o.module.setup&&(Gr(r,"setup",()=>o.module.setup?.(i)),o.setupDone=!0),o.module.mount&&Gr(r,"mount",()=>o.module.mount?.(i)),o.mounted=!0}else if(a&&o.mounted&&o.module.update){const i=cl(o,t,n);Gr(r,"update",()=>o.module.update?.(i))}else!a&&o.mounted&&op(o,t,n)}}function op(e,t,n){for(;e.cleanups.length>0;){const r=e.cleanups.pop();r&&Gr(e.module.id,"cleanup",r)}if(e.module.unmount){const r=cl(e,t,n);Gr(e.module.id,"unmount",()=>e.module.unmount?.(r))}e.mounted=!1}function ap(e){const t=kt(),n=e??$r();for(let r=rr.length-1;r>=0;r-=1){const o=rr[r];if(!o)continue;const a=zn.get(o);!a||!a.mounted||a.module.persistent||op(a,t,n)}}function H_(e){ap(e),dl(e),ri()}function ip(e,t){const n=zn.get(e);!n||n.module.locked||(n.enabled=t,Dt(e,"enabled",t),dl(),ri(),D_())}function ri(){for(;il.length>0;)Wg(il.pop()??null);for(const e of rr){const t=zn.get(e);if(!(!t||!t.enabled||!t.module.menuCommands))for(const n of t.module.menuCommands())il.push(jg(n.label(),()=>void n.action()))}}const ul="core.updateCache.v1",U_=1440*60*1e3,F_="https://api.github.com/repos/bropines/ExDeck/releases/latest",oi="https://github.com/bropines/ExDeck/releases/latest/download/exdeck.user.js";function sp(e){return e.trim().replace(/^v/i,"").split(".").map(t=>Number.parseInt(t,10)||0)}function j_(e,t){const n=sp(e),r=sp(t),o=Math.max(n.length,r.length);for(let a=0;a<o;a+=1){const i=n[a]??0,s=r[a]??0;if(i!==s)return i>s}return!1}function pl(e,t){return{currentVersion:t,latestVersion:e.latestVersion,hasUpdate:j_(e.latestVersion,t),downloadUrl:e.downloadUrl||oi,releaseUrl:e.releaseUrl||oi}}function W_(e="2.3.0"){const t=$t(ul,null);return!t||typeof t.checkedAt!="number"?null:pl(t,e)}async function hl(e=!1,t="2.3.0"){const n=$t(ul,null);if(!e&&n&&typeof n.checkedAt=="number"&&Date.now()-n.checkedAt<U_)return pl(n,t);try{const r=await cn({method:"GET",url:F_,headers:{Accept:"application/vnd.github+json"},withCredentials:!1,timeout:1e4});if(r.status!==200)return null;const o=JSON.parse(r.responseText),a=(o.tag_name??"").replace(/^v/i,"").trim();if(!a)return null;const i=o.assets?.find(l=>l.name==="exdeck.user.js")??o.assets?.find(l=>l.name==="exhentai-auth.user.js"),s={checkedAt:Date.now(),latestVersion:a,downloadUrl:i?.browser_download_url||oi,releaseUrl:o.html_url||oi};return vt(ul,s),pl(s,t)}catch{return null}}function ml(e){if(!e.trim())return"";const t=new URL(e);if(t.username||t.password||t.pathname!=="/"||t.search||t.hash||!(t.protocol==="https:"||t.protocol==="http:"&&["localhost","127.0.0.1","[::1]"].includes(t.hostname)))throw Error("Invalid origin");return t.origin}function ai(e){try{return ml($t("clients."+e,""))}catch{return""}}function K_(e){const t=e.normalize("NFKC").toUpperCase().match(/(?<![A-Z0-9])(?:RJ|BJ)\d{6,8}(?![A-Z0-9])/g);return[...new Set(t)].slice(0,8)}function V_(e){const t=JSON.parse(e).data;if(!Array.isArray(t))throw Error("Unexpected search response");return t.filter(n=>n&&typeof n.arcid=="string"&&/^[a-f0-9]{40}$/i.test(n.arcid)&&typeof n.title=="string").slice(0,25).map(n=>({id:String(n.arcid),title:String(n.title)}))}function G_(e){if(!/^[a-f0-9]{40}$/i.test(e))throw Error("Invalid infohash");const t=new FormData;return t.set("urls","magnet:?xt=urn:btih:"+e.toLowerCase()),t.set("stopped","true"),t.set("paused","true"),t}const Y_=`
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

.__P__-hub-bm-pill[draggable=true] { cursor:grab; }
.__P__-hub-bm-pill[data-dragging] { opacity:.45; }
.__P__-hub-bm-pill[data-drop] { outline:2px solid var(--bm-tint); }
.__P__-hub-bm-del:disabled { opacity:.32; cursor:default; }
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

.__P__-hub-bm-del:enabled:is(:hover, :focus-visible) {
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
`;function fl(e){return e.replace(/\.(?:zip|rar|7z|cbz|cbr)$/i,"").replace(/^(?:\s*\([^()]{1,60}\)\s*)?(?:\s*\[[^\]]+\]\s*)?/,"").replace(/\s*\(オリジナル\)(?=\s*(?:\[|$))/g,"").replace(/(?:\s*\[[^\]]+\])+\s*$/,"").trim()||e.trim()}const Yr=new Map;function X_(e,t){const n=Yr.get(e)??[];n.some(r=>r.hash===t.hash)||n.push(t),Yr.set(e,n),Yr.size>12&&Yr.delete(Yr.keys().next().value)}function J_(e){return Yr.get(e)??[]}function Z_(e,t,n=""){const r=t||n,o=r?fl(r):"",a=fl(e),i=(r||e).match(/\[([^\]]+)\]/)?.[1]??"",s=i.match(/[(（]([^()（）]+)[)）]/)?.[1]??"",l=i.replace(/[(（].*$/,"").trim(),c=(o||a).match(/[\p{Script=Han}]{2,}|[\p{Script=Katakana}ー]{3,}|[A-Za-z0-9]{4,}/gu)??[],u=[...new Set(c)].sort((p,h)=>h.length-p.length).slice(0,2).join(" "),d=n.replace(/\.(?:zip|rar|7z|cbz|cbr)$/i,"");return{jp:o,short:a,artist:s,circle:l,keywords:u,archive:d}}function Q_(e,t,n){if(e.hash&&t.some(a=>a.hash.toLowerCase()===e.hash.toLowerCase()))return 2;const r=a=>a.normalize("NFKC").toLowerCase().replace(/[^\p{L}\p{N}]/gu,""),o=r(fl(e.title));return n.some(a=>{const i=r(a);return i.length>=5&&(o===i||o===i+"オリジナル")})?1:0}function lp(e,t,n=!0){const r=new URL("https://"+e+"/");return n&&r.searchParams.set("page","rss"),r.searchParams.set("q",t.trim()),r.href}function cp(e){const t=e.split(/\r?\n/).map(n=>n.trim()).filter(Boolean);if(t.length>10)throw Error("Too many catalogues");return t.map(n=>{const r=new URL(n);if(n.length>1024||r.protocol!=="https:"||r.username||r.password||n.split("{q}").length!==2||![...r.searchParams.values()].includes("{q}"))throw Error("Invalid template");return{label:r.hostname,build:o=>n.replace("{q}",encodeURIComponent(o))}})}function ev(){try{return cp(Nt("ui.shadcn","catalogues",""))}catch{return[]}}function tv(e,t){try{const n=new URL(e);return n.origin!=="https://"+t||n.username||n.password?null:/^\/view\/([1-9]\d{0,14})\/?$/.exec(n.pathname)?.[1]??null}catch{return null}}function nv(e,t){if(e.length>2e6||/<!DOCTYPE|<!ENTITY/i.test(e))throw Error("Unexpected XML");const n=new DOMParser().parseFromString(e,"application/xml");if(n.querySelector("parsererror")||!n.querySelector("rss > channel"))throw Error("Not RSS");const r=[];for(const o of n.querySelectorAll("rss > channel > item")){const a=d=>o.getElementsByTagNameNS("*",d)[0]?.textContent.trim()??"",i=tv(a("guid"),t),s=a("title").slice(0,350);if(!i||!s)continue;const l="https://"+t,c=a("infoHash")||a("link").match(/^magnet:.*?urn:btih:([a-f0-9]{40})(?:&|$)/i)?.[1]||"",u=d=>/^\d{1,10}$/.test(a(d))?Number(a(d)):0;if(r.push({title:s,hash:c,url:l+"/view/"+i,size:a("size").slice(0,25),torrent:a("link")===l+"/download/"+i+".torrent"?a("link"):"",magnet:/^[a-f0-9]{40}$/i.test(c)?"magnet:?xt=urn:btih:"+c+"&dn="+encodeURIComponent(s):"",seeds:u("seeders"),leeches:u("leechers")}),r.length===75)break}return r.sort((o,a)=>a.seeds-o.seeds)}function rv(e){const t=new Set;return e.map(n=>n.trim()).filter(n=>{const r=n.normalize("NFKC").toLowerCase().replace(/\s+/g," ");return!r||t.has(r)?!1:(t.add(r),!0)})}async function ov(e,t,n,r,o,a){const i=new Map;let s=[];for(const[l,c]of e.entries()){if(r.aborted)return;a(c,l+1,s,!1);const u=await o(c);if(r.aborted)return;for(const p of u){const h=/^[a-f0-9]{40}$/i.test(p.hash)?p.hash.toLowerCase():p.url,x=Q_(p,t,n),b=i.get(h);!b||x>b.rank||x===b.rank&&p.seeds>b.seeds?i.set(h,{...p,rank:x,torrent:p.torrent||b?.torrent||""}):!b.torrent&&p.torrent&&(b.torrent=p.torrent)}s=[...i.values()].sort((p,h)=>h.rank-p.rank||h.seeds-p.seeds);const d=t.length?2:1;if(l+1===e.length||(s[0]?.rank??0)>=d){a(c,l+1,s,!0);return}}}const av={safe:{pageIntervalMs:2e3,apiIntervalMs:600,jitterMaxMs:500,maxPerMinute:18,maxConcurrent:1},balanced:{pageIntervalMs:1200,apiIntervalMs:450,jitterMaxMs:350,maxPerMinute:28,maxConcurrent:1},fast:{pageIntervalMs:750,apiIntervalMs:300,jitterMaxMs:200,maxPerMinute:40,maxConcurrent:1}},dp="core.queue.profile",up="core.queue.lastReqTs",pp="core.queue.reqWindow",gl="core.queue.cooldownUntil",xl="core.queue.strikeState",hp=6e4,iv=15*6e4,sv=6e4,lv=3e5,cv=15e3;class Vt extends Error{retryAfterMs;constructor(t,n){const r=Math.max(1,Math.ceil(t/1e3));super(n??`Rate limited by server (retry after ${r}s)`),this.name="RateLimitError",this.retryAfterMs=Math.max(0,t)}}const dv=/Your IP address has been temporarily banned|This IP address has been temporarily banned|excessive pageloads|excessive request rate|opening pages too fast|temporarily banned|509\.gif|Image Viewing Limit|slow down/i,wn=[],bl=new Set;let _l=0,uv=0,mp=0,No=null,fp=0;function gp(e){return e==="safe"||e==="balanced"||e==="fast"}function zo(){const e=$t(dp,"balanced");return gp(e)?e:"balanced"}function pv(e){gp(e)&&(vt(dp,e),vl(),Ro())}function xp(){return av[zo()]}function hv(e){return e.length<6e3&&dv.test(e)}function mv(e,t){return e===429||e===503||e===509||hv(t)}function bp(e){const t=$t(pp,[]);if(!Array.isArray(t))return[];const n=e-hp;return t.filter(r=>typeof r=="number"&&Number.isFinite(r)&&r>n).sort((r,o)=>r-o)}function fv(e){mp=e,vt(up,e);const t=bp(e);t.push(e),vt(pp,t)}function gv(){const e=$t(gl,0);return typeof e=="number"&&Number.isFinite(e)?e:0}function Io(){const e=gv()-Date.now();return e>0?e:0}function ft(){return Io()>0}function vl(){for(const e of bl)try{e()}catch{}}function ii(e){return bl.add(e),()=>{bl.delete(e)}}function _p(){No!==null&&(clearTimeout(No),No=null)}function vp(e){for(_p();wn.length>0;)wn.shift()?.reject(e)}function xv(e){const t=Date.now();if(t-fp<cv)return;fp=t;const n=Math.max(1,Math.ceil(e/1e3));zd("queue",`Rate limit detected — pausing requests for ${n}s`);try{_e({title:`${m("antiban.toast")} (${n}s)`,variant:"destructive",duration:6e3})}catch{}}function yp(e){const t=Date.now();let n;{const o=$t(xl,{}),a=typeof o?.count=="number"&&Number.isFinite(o.count)?o.count:0,i=typeof o?.lastAt=="number"&&Number.isFinite(o.lastAt)?o.lastAt:0,s=t-i>iv?1:a+1;vt(xl,{count:s,lastAt:t}),n=Math.min(lv,sv*2**(s-1))}vt(gl,t+n);const r=new Vt(n);return vp(r),vl(),xv(n),n}function bv(){vt(gl,0),vt(xl,{count:0,lastAt:0}),vl(),Ro()}function wp(e){_p(),No=setTimeout(()=>{No=null,Ro()},Math.max(10,e))}function Ro(){for(let c=wn.length-1;c>=0;c--){const u=wn[c];u.opts.signal?.aborted&&(wn.splice(c,1),u.reject(new DOMException("Request cancelled","AbortError")))}if(wn.length===0)return;const e=Io();if(e>0){vp(new Vt(e));return}const t=xp();if(_l>=t.maxConcurrent)return;const n=Date.now(),r=bp(n);if(r.length>=t.maxPerMinute&&r[0]!==void 0){const c=r[0]+hp-n+150;if(c>0){wp(c);return}}wn.sort((c,u)=>u.priority-c.priority||c.seq-u.seq);const o=wn[0];if(!o)return;const a=$t(up,0),i=Math.max(mp,typeof a=="number"&&Number.isFinite(a)?a:0),s=o.opts.kind==="api"?t.apiIntervalMs:t.pageIntervalMs,l=Math.max(0,s+o.jitterMs-(n-i));if(l>0){wp(l);return}wn.shift(),_l+=1,fv(n),cn({method:o.opts.method??"GET",url:o.opts.url,headers:o.opts.headers,data:o.opts.data,withCredentials:o.opts.anonymous?!1:o.opts.withCredentials??!0,...o.opts.anonymous?{anonymous:!0}:{},...o.opts.redirect?{redirect:o.opts.redirect}:{},...o.opts.responseType?{responseType:o.opts.responseType}:{},timeout:o.opts.timeout??15e3}).then(async c=>{const u=o.opts.responseType==="blob",d=u&&c.response instanceof Blob?c.response:void 0,p=u?d&&d.size<=24e3?await d.text().catch(()=>""):"":c.responseText||"",h=c.finalUrl||o.opts.url;if(mv(c.status,p)||u&&/\/509\.gif(?:[?#]|$)/i.test(h)){const x=yp(),b=Math.max(1,Math.ceil(x/1e3)),f=c.status>=400?`Rate limited by server (HTTP ${c.status}, retry after ${b}s)`:void 0;o.reject(new Vt(x,f));return}o.resolve({status:c.status,text:p,finalUrl:h,...d?{blob:d}:{}})}).catch(c=>{o.reject(c instanceof Error?c:new Error("Request failed"))}).finally(()=>{_l-=1,Ro()})}function tt(e){const t=Io();if(t>0)return Promise.reject(new Vt(t));const n=xp(),r=n.jitterMaxMs>0?Math.floor(Math.random()*n.jitterMaxMs):0;return new Promise((o,a)=>{wn.push({opts:e,priority:e.priority??5,seq:++uv,jitterMs:r,resolve:o,reject:a}),Ro()})}function kn(e){return new DOMParser().parseFromString(e,"text/html")}const yl="core.translate",kp="settings",si=[{value:"auto",name:"Auto",code:""},{value:"russian",name:"Russian",code:"ru"},{value:"english",name:"English",code:"en"},{value:"ukrainian",name:"Ukrainian",code:"uk"},{value:"chinese",name:"Chinese (Simplified)",code:"zh-CN"},{value:"chinese_traditional",name:"Chinese (Traditional)",code:"zh-TW"},{value:"japanese",name:"Japanese",code:"ja"},{value:"korean",name:"Korean",code:"ko"},{value:"german",name:"German",code:"de"},{value:"french",name:"French",code:"fr"},{value:"spanish",name:"Spanish",code:"es"},{value:"portuguese",name:"Portuguese",code:"pt"},{value:"italian",name:"Italian",code:"it"},{value:"polish",name:"Polish",code:"pl"},{value:"turkish",name:"Turkish",code:"tr"},{value:"vietnamese",name:"Vietnamese",code:"vi"},{value:"indonesian",name:"Indonesian",code:"id"},{value:"thai",name:"Thai",code:"th"},{value:"arabic",name:"Arabic",code:"ar"}],li=["google","yandex","lara","deeplfree","openai","gemini","deepl"],Pp=[{id:"openai",name:"OpenAI",baseUrl:"https://api.openai.com/v1",model:"gpt-4o-mini"},{id:"gemini",name:"Google Gemini",baseUrl:"https://generativelanguage.googleapis.com/v1beta/openai",model:"gemini-2.5-flash"},{id:"openrouter",name:"OpenRouter",baseUrl:"https://openrouter.ai/api/v1",model:"google/gemini-2.5-flash"},{id:"deepseek",name:"DeepSeek",baseUrl:"https://api.deepseek.com/v1",model:"deepseek-chat"},{id:"groq",name:"Groq",baseUrl:"https://api.groq.com/openai/v1",model:"llama-3.3-70b-versatile"},{id:"mistral",name:"Mistral",baseUrl:"https://api.mistral.ai/v1",model:"mistral-small-latest"},{id:"ollama",name:"Ollama (local)",baseUrl:"http://localhost:11434/v1",model:""},{id:"lmstudio",name:"LM Studio (local)",baseUrl:"http://localhost:1234/v1",model:""}],In={provider:"google",language:"ru",fallback:!0,fallbackOrder:"yandex,lara,deeplfree",openaiBaseUrl:"https://api.openai.com/v1",openaiApiKey:"",openaiModel:"gpt-4o-mini",geminiApiKey:"",geminiModel:"gemini-2.5-flash",deeplApiKey:"",deeplTier:"free"},_v=new Set(["none",...li]);function Sp(e){if(!e||typeof e!="object")return{...In};const t=e,n=a=>typeof t[a]=="string"?t[a].trim():String(In[a]),r=typeof t.provider=="string"&&_v.has(t.provider)?t.provider:In.provider,o=t.deeplTier==="pro"?"pro":"free";return{provider:r,language:n("language")||In.language,fallback:typeof t.fallback=="boolean"?t.fallback:In.fallback,fallbackOrder:n("fallbackOrder"),openaiBaseUrl:n("openaiBaseUrl")||In.openaiBaseUrl,openaiApiKey:n("openaiApiKey"),openaiModel:n("openaiModel")||In.openaiModel,geminiApiKey:n("geminiApiKey"),geminiModel:n("geminiModel")||In.geminiModel,deeplApiKey:n("deeplApiKey"),deeplTier:o}}function Do(){const e=Nt(yl,kp,In);return Sp(e)}function Xt(e){const t=Sp({...Do(),...e});return Dt(yl,kp,t),t}const vv=e=>["google","yandex","lara","deeplfree"].includes(e);function yv(e,t){switch(e){case"gemini":return!!t.geminiApiKey;case"deepl":return!!t.deeplApiKey;case"openai":return!!(t.openaiBaseUrl&&t.openaiModel);default:return vv(e)}}function wv(e){const t=String(e.fallbackOrder||"").split(",").map(n=>n.trim());return[...new Set(t)].filter(n=>li.includes(n))}function kv(e){if(e.provider==="none")return[];const t=[e.provider,...e.fallback?wv(e):[]];return[...new Set(t)].filter(n=>yv(n,e))}function Cp(e){const t=(e||"").trim().toLowerCase(),n=si.find(o=>o.code&&(o.code.toLowerCase()===t||o.value===t));if(n)return n;const r=typeof navigator<"u"?[...navigator.languages||[],navigator.language]:["en"];for(const o of r){if(!o)continue;const a=o.toLowerCase().split(/[-_]/),i=a[0]==="zh"?a.some(l=>["hant","tw","hk","mo"].includes(l))?"zh-TW":"zh-CN":a[0],s=si.find(l=>l.code===i);if(s)return s}return si.find(o=>o.code==="en")}const ci=new Map;function wl(e,t){return ci.set(e,t),()=>{ci.get(e)===t&&ci.delete(e)}}function kl(e){for(const[t,n]of ci)if(t!==e)try{n()}catch{}}const Pv=`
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
`,Sv=`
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
`,Cv=`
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
`,Ev=`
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
`,Pl=":is(#lb,#coinselector,.ehx-directory,.ehx-news-choice,.ehx-portal-links,.ehx-portal-sections)",Ep=":is(#lb,#coinselector,.ehx-directory,.ehx-news-choice,.ehx-portal-links,.ehx-portal-sections,.ehx-record-groups,.ehx-cmt-modes,.ehx-seg-track,.ehx-sp-seg)",di=`body ${Ep} :is(button,a:not(:has(> div)),a > div)`,Av=`
body ${Ep} {
  border-radius:var(--ehx-radius) !important;
  background:color-mix(in srgb,var(--ehx-secondary) 82%,var(--ehx-card)) !important;
  padding:4px !important; gap:2px !important; border:0 !important;
  box-sizing:border-box; align-items:center;
}
body ${Pl} {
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
${di} {
  border-radius:max(3px,calc(var(--ehx-radius) - 3px)) !important;
  background:transparent !important; color:var(--ehx-muted-foreground) !important;
  border:0 !important; box-shadow:none !important; margin:0 !important;
  font-family:var(--ehx-font) !important; font-weight:600 !important;
  text-shadow:none !important; text-decoration:none !important;
  line-height:1.35; box-sizing:border-box; cursor:pointer;
  transition:background-color .12s ease,color .12s ease;
}
body ${Pl} :is(a:not(:has(> div)),a > div,button[type=button]) {
  display:inline-flex; align-items:center; justify-content:center;
  height:auto !important; min-height:30px !important; padding:6px 11px !important;
  font-size:13px !important; text-align:center;
}
${di}:hover, body #coinselector a > div:not([data-selected]):hover {
  background:color-mix(in srgb,var(--ehx-foreground) 7%,transparent) !important;
  color:var(--ehx-foreground) !important;
}
${di}:is([aria-pressed=true],[aria-current=page],[data-selected],[data-active="1"],[data-ehx-upload-current],[style*="bold"],.ehx-seg-btn--active),
body #nb a[data-ehx-nav-active="1"] {
  color:var(--ehx-foreground) !important; background:var(--ehx-background) !important;
  box-shadow:0 1px 3px rgb(0 0 0 / 16%) !important;
  border-color:transparent !important;
}
${di}:focus-visible {outline:2px solid var(--ehx-ring);outline-offset:-2px;}
body .ehx-sp-seg {padding:2px !important;}
body .ehx-portal:is([data-page=news],[data-page=home],[data-page=exchange]) {
  width:96vw; height:94dvh;
}
@media (max-width:760px) {
  body ${Pl} :is(a:not(:has(> div)),a > div,button[type=button]) {
    font-size:12px !important; padding:6px 8px !important;
  }
  body .ehx-portal .ehx-portal-links {justify-content:flex-start;}
}
`,Lv=`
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
`,Tv=`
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
`,Mv=`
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
`,$v=`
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
`,Nv=`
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
`,zv=`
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
`,Iv=`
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
`,Rv=`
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
`,Dv=`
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
`,Ov=`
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
`,Bv=`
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
`,Le=":where(:not(#ehx-root, #ehx-root *, .ehx-scope, .ehx-scope *, .ehx-tokens, .ehx-tokens *))",Oo=`button${Le}:where(:not(.jscolor, .ehx-hero-star-half, .ehx-cmt-btn, .ehx-sp-btn, .ehx-sp-seg-btn, .ehx-sp-more-btn, .ehx-seg-btn, .ehx-tt-btn, .ehx-tt-toggle, .ehx-tag-copy-btn, .ehx-tag-pop-btn, .ehx-hero-btn, .ehx-gtb-page, .ehx-arch-btn, .ehx-select-trigger, .ehx-select-option))`,qv=`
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

a${Le} {
  color: var(--ehx-link);
  text-decoration: none;
  transition: color 150ms ease, opacity 150ms ease;
}

a${Le}:hover {
  text-decoration: underline;
  text-underline-offset: 3px;
}

hr${Le} {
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
body :is(input,select,option,optgroup,textarea)${Le} {
  color: var(--ehx-foreground);
  background-color: var(--ehx-background);
}
body input[type="image"]${Le} { background-color: transparent; }
body :is(input,select,textarea,button)${Le}:focus-visible {
  outline: 2px solid var(--ehx-ring);
  outline-offset: 2px;
}

input${Le}:not([type="checkbox"]):not([type="radio"]):not([type="submit"]):not([type="button"]):not([type="reset"]):not([type="image"]):not([type="file"]),
select${Le},
textarea${Le} {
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

input[type="file"]${Le} {
  color: var(--ehx-foreground);
  background-color: transparent;
  font-family: var(--ehx-font);
  font-size: 12px;
}

input[type="file"]${Le}::file-selector-button {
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

input[type="file"]${Le}:enabled::file-selector-button:hover {
  background-color: var(--ehx-accent);
  color: var(--ehx-accent-foreground);
  border-color: var(--ehx-ring);
}
input[type="file"]${Le}:disabled::file-selector-button {
  color: var(--ehx-muted-foreground);
  cursor: not-allowed;
}

select${Le} {
  appearance: none;
  -webkit-appearance: none;
  padding: 6px 28px 6px 10px;
  background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='12' height='12' viewBox='0 0 24 24' fill='none' stroke='%23a1a1aa' stroke-width='2.2' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpath d='m6 9 6 6 6-6'/%3E%3C/svg%3E");
  background-repeat: no-repeat;
  background-position: right 8px center;
  background-size: 12px 12px;
  cursor: pointer;
}

body :is(option,optgroup)${Le} {
  background-color: var(--ehx-popover);
  color: var(--ehx-popover-foreground);
}
body :is(option,optgroup)${Le}:disabled {
  color: var(--ehx-muted-foreground);
}

input${Le}:not([type="checkbox"]):not([type="radio"]):not([type="submit"]):not([type="button"]):not([type="reset"]):not([type="image"]):not([type="file"]):hover,
select${Le}:hover,
textarea${Le}:hover {
  border-color: var(--ehx-ring) !important;
  background-color: var(--ehx-background) !important;
}

input${Le}:not([type="checkbox"]):not([type="radio"]):not([type="submit"]):not([type="button"]):not([type="reset"]):not([type="image"]):not([type="file"]):focus,
select${Le}:focus,
textarea${Le}:focus {
  border-color: var(--ehx-ring) !important;
  background-color: var(--ehx-background) !important;
  box-shadow: 0 0 0 2px color-mix(in srgb, var(--ehx-ring) 25%, transparent);
}

input${Le}:disabled,
select${Le}:disabled,
textarea${Le}:disabled {
  -webkit-text-fill-color: currentColor !important;
  opacity: 0.8;
  cursor: not-allowed;
}

body input${Le}::placeholder,
body textarea${Le}::placeholder,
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

input[type="checkbox"]${Le},
input[type="radio"]${Le} {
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

input[type="checkbox"]${Le} {
  border-radius: 4px;
}

input[type="radio"]${Le} {
  border-radius: 9999px;
}

input[type="checkbox"]${Le}:checked {
  background-color: var(--ehx-primary);
  border-color: var(--ehx-primary);
  background-image: var(--ehx-check);
  background-repeat: no-repeat;
  background-position: center;
  background-size: 12px 12px;
}

input[type="radio"]${Le}:checked {
  border-color: var(--ehx-primary);
  background-image: radial-gradient(circle, var(--ehx-primary) 0 4px, transparent 4.5px);
  background-repeat: no-repeat;
  background-position: center;
}

input[type="checkbox"]${Le}:focus-visible,
input[type="radio"]${Le}:focus-visible {
  box-shadow: 0 0 0 2px color-mix(in srgb, var(--ehx-ring) 35%, transparent);
}

input[type="checkbox"]${Le}:disabled,
input[type="radio"]${Le}:disabled {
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

${Oo},
input[type="submit"]${Le},
input[type="button"]${Le},
input[type="reset"]${Le} {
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

${Oo}:enabled:hover,
input[type="submit"]${Le}:enabled:hover,
input[type="button"]${Le}:enabled:hover,
input[type="reset"]${Le}:enabled:hover {
  background-color: var(--ehx-accent) !important;
  color: var(--ehx-accent-foreground) !important;
  border-color: var(--ehx-ring) !important;
}

${Oo}:enabled:active,
input[type="submit"]${Le}:enabled:active,
input[type="button"]${Le}:enabled:active,
input[type="reset"]${Le}:enabled:active {
  background: var(--ehx-accent) !important;
  border-color: var(--ehx-ring) !important;
}

/* Mouse focus also matches the site's !important cream focus background. */
body input:is([type="submit"],[type="button"])${Le}:enabled:focus:not(:active) {
  background-color:var(--ehx-accent) !important;
  color:var(--ehx-accent-foreground) !important;
  border-color:var(--ehx-ring) !important;
}
${Oo}:focus-visible,
input[type="submit"]${Le}:focus-visible,
input[type="reset"]${Le}:focus-visible,
input[type="button"]${Le}:focus-visible {
  background-color: var(--ehx-accent) !important;
  color: var(--ehx-accent-foreground) !important;
  border-color: var(--ehx-ring) !important;
  box-shadow: 0 0 0 2px color-mix(in srgb, var(--ehx-ring) 35%, transparent);
}

${Oo}:disabled,
input[type="submit"]${Le}:disabled,
input[type="button"]${Le}:disabled,
input[type="reset"]${Le}:disabled {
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
`,Hv=`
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
`,Uv=`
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
`,Fv=`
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
  padding: 0 !important;
  margin: 0 !important;
  text-align: start;
  line-height: 1.5;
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

.ehx-hero-head-meta .ehx-hero-copy {
  display:inline-grid; place-items:center; box-sizing:border-box; width:30px; height:30px;
  padding:0 !important; color:var(--ehx-foreground); cursor:pointer;
  border:1px solid var(--ehx-control-border); border-radius:var(--ehx-radius); background:var(--ehx-layer-2);
}
.ehx-hero-head-meta .ehx-hero-copy:is(:hover,:focus-visible) {background:var(--ehx-accent);}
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
`,jv={a:"artist",c:"character",co:"cosplayer",f:"female",g:"group",l:"language",m:"male",x:"mixed",mix:"mixed",o:"other",p:"parody",r:"reclass",t:"temp",mis:"temp"},Wv=new Set(["artist","character","cosplayer","female","group","language","male","mixed","other","parody","reclass","temp"]),Kv={tg:"tag",wk:"weak",tt:"title",ti:"title",up:"uploader",upd:"uploaduid",gd:"gid",cm:"comment",fv:"favnote",fav:"favnote"},Sl=new Set(["tag","weak","title","uploader","uploaduid","gid","comment","favnote"]);function Ap(e){const t=e.toLowerCase(),n=jv[t];return n||(Wv.has(t)?t:null)}function Lp(e){const t=e.toLowerCase(),n=Kv[t];return n||(Sl.has(t)?t:null)}function Tp(e){const t=e.trim().toLowerCase();return t===""||t==="tag"||t==="weak"}function Vv(e){return e===""?"-":e==="-"?"~":""}function Gv(e){let t=e,n=!1;return t.endsWith("$")&&(n=!0,t=t.slice(0,-1)),t.startsWith('"')&&(t=t.slice(1)),t.endsWith('"')&&(t=t.slice(0,-1)),t.endsWith("$")&&(n=!0,t=t.slice(0,-1)),{term:t,exact:n}}function Mp(e){const t=[],n=e.length;let r=0;for(;r<n;){for(;r<n&&/\s/.test(e.charAt(r));)r+=1;if(r>=n)break;const o=r;let a=!1;for(;r<n;){const i=e.charAt(r);if(i==='"')a=!a,r+=1;else{if(!a&&/\s/.test(i))break;r+=1}}t.push({start:o,end:r})}return t}function $p(e){let t="",n=e;n.startsWith("-")?(t="-",n=n.slice(1)):n.startsWith("~")&&(t="~",n=n.slice(1));let r="",o=n.indexOf(":"),a=n.indexOf('"');if(o>0&&(a===-1||o<a)){const c=n.slice(0,o),u=Lp(c);u&&(r=u,n=n.slice(o+1))}let i="";if(Tp(r)&&(o=n.indexOf(":"),a=n.indexOf('"'),o>0&&(a===-1||o<a))){const c=n.slice(0,o),u=Ap(c);u&&(i=u,n=n.slice(o+1))}const{term:s,exact:l}=Gv(n);return{raw:e,operator:t,qualifier:r,namespace:i,term:s,exact:l}}function Cl(e,t){const n=Math.max(0,Math.min(t,e.length)),o=Mp(e).find(l=>n>=l.start&&n<=l.end)??null;if(!o)return{start:n,end:n,raw:"",operator:"",qualifier:"",query:"",namespace:"",term:"",shouldAutocomplete:!0};const a=$p(e.slice(o.start,o.end)),i=Tp(a.qualifier),s=a.namespace?`${a.namespace}:${a.term}`:a.term;return{start:o.start,end:o.end,raw:a.raw,operator:a.operator,qualifier:a.qualifier,query:s,namespace:a.namespace,term:a.term,shouldAutocomplete:i}}function Xr(e){return Mp(e).map(t=>$p(e.slice(t.start,t.end)))}function ui(e){const t=e.qualifier?`${e.qualifier}:`:"",n=e.namespace?`${e.namespace}:`:"",r=e.exact?"$":"",a=/\s/.test(e.term)?`"${e.term}${r}"`:`${e.term}${r}`;return`${e.operator}${t}${n}${a}`}function Yv(e){return e.map(ui).filter(Boolean).join(" ")}function Xv(e,t,n="",r=""){const o=r.trim(),a=e.trim(),i=t.trim(),s=o?`${o}:`:"",l=a?`${a}:`:"",c=i.includes(" ")?`"${i}$"`:`${i}$`;return`${n}${s}${l}${c}`}const or={female:"#f472b6",male:"#60a5fa",artist:"#fbbf24",group:"#fbbf24",parody:"#a78bfa",character:"#a78bfa",language:"#34d399",mixed:"#fb923c",cosplayer:"#fb923c",reclass:"#2dd4bf",temp:"#94a3b8",other:"#a1a1aa"};function Bo(e){const t=e.trim().toLowerCase().replace(/:$/,"");return!/^[a-z][a-z0-9_-]{0,47}$/.test(t)||t in Object.prototype||t==="prototype"||t==="op-exclude"||t==="op-or"||Lp(t)?null:Ap(t)??t}function Jv(e,t){return!/^[a-z][a-z0-9_-]{0,47}$/.test(e)||!/^#[a-f0-9]{6}$/i.test(t)?"":`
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
`}function Zv(e){return Object.entries({...or,...e}).map(([t,n])=>Jv(t,n)).join(`
`)}const Qv=`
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

`,e0=`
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

`,t0=`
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
`,n0=`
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
`,r0=`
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
`,o0=`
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
`,bt='body[data-ehx-upload="manage"] #m',Oe=bt+" table.mt",a0=`
/* Upload manager, folder settings and gallery editor share native controls. */
body[data-ehx-upload] :is(#ui,#m,#o,#uploadform,#folderform) {
  width: auto !important;
  min-width: 0 !important;
  box-sizing: border-box;
}

body[data-ehx-upload] :where(#m,#folderform,#u) input[type="submit"],
${bt} .h .r a,
${Oe} .gtc5 a {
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

${bt} .h .r a,
${Oe} .gtc5 a {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  white-space: nowrap;
}

${bt} .h .r a:is(:hover,:focus-visible),
${Oe} .gtc5 a:is(:hover,:focus-visible) {
  background: var(--ehx-layer-3);
  border-color: var(--ehx-ring);
}

${Oe} .gtc5 a[href*="act=delete"]:is(:hover,:focus-visible) {
  border-color: var(--ehx-danger);
  background: color-mix(in srgb, var(--ehx-danger) 12%, var(--ehx-layer-1));
  color: var(--ehx-status-bad);
}

${bt} {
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

${bt} div.s,
${bt} .h {
  min-width: 0 !important;
  width: auto !important;
  height: auto !important;
  background: transparent !important;
}

${bt} .h,
.ehx-upload-search {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 8px 14px;
  margin-bottom: 12px;
}

${bt} .h { justify-content: space-between; }
${bt} .h .l { font-size: 15px; font-weight: 600; }
${bt} .h .r { display: flex; flex-wrap: wrap; gap: 6px; }
${bt} .h .c { display: none; }
${bt} .h :is(.l,.r) {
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

${Oe} {
  width: 100% !important;
  margin: 0 0 12px;
  border: 1px solid var(--ehx-border);
  background: var(--ehx-layer-1) !important;
  font-variant-numeric: tabular-nums;
}

${Oe} tr[data-ehx-upload-filtered] { display: none !important; }

/* The site paints alternating backgrounds on rows AND individual cells.
   Set just one opaque row surface, shared by the table and mobile cards. */
${Oe} tbody { background: transparent !important; }
${Oe} tr { background: var(--ehx-layer-1) !important; }
${Oe} tr:nth-child(even) { background: var(--ehx-layer-2) !important; }
${Oe} tr:is(.gtr,:has(th),:hover,:focus-within,:has(.gtc6 input:checked)) {
  background: var(--ehx-layer-3) !important;
}
${Oe} tr:has(.gtc6 input:checked) .gtc1 {
  box-shadow: inset 3px 0 var(--ehx-primary);
}

${Oe} tr > :is(th,td) {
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
${Oe} tr:last-child > td { border-bottom: 0 !important; }
${Oe} tr > th {
  font-size: 11px;
  color: var(--ehx-muted-foreground);
  font-weight: 600;
  text-transform: uppercase;
  letter-spacing: .04em;
}
${Oe} th img { vertical-align: middle; margin-inline-start: 4px; }
/* The bitmap arrows use the original site's dark red palette. Preserve native links and alt text. */
${Oe} th a:has(> img:is([src$="/menu_down.gif"],[src$="/menu_up.gif"])) {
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
${Oe} th a:has(> img:is([src$="/menu_down.gif"],[src$="/menu_up.gif"])):is(:hover,:focus-visible,:has(> img.s)) {
  background:var(--ehx-primary);
  color:var(--ehx-primary-foreground);
  border-color:var(--ehx-primary);
}
${Oe} th a > img:is([src$="/menu_down.gif"],[src$="/menu_up.gif"]) {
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
${Oe} th a > img[src$="/menu_up.gif"] { transform:rotate(180deg); }
${Oe} tr > :is(.gtc1,.h1,.l) {
  width: auto !important;
  overflow-wrap: anywhere;
  white-space: normal;
  text-align: left;
}
${Oe} tr > :is(.gtc2,.gtc3,.gtc4,.gtc5,.gtc6) { width: 1%; }
${Oe} .gtc1 a, ${Oe} tr.gtr td { font-weight: 500; }
${Oe} tr.gtr td.r { text-align: right; }
${Oe} .gtc4 .e { color: var(--ehx-status-bad); }
${Oe} .gtc5 a {
  min-height: 28px;
  padding: 4px 8px;
  font-size: 12px;
  border-radius: calc(var(--ehx-radius) - 2px);
  background: var(--ehx-background);
}
${Oe} .gtc5 a + a { margin-inline-start: 4px; }

/* Keep the two bulk actions in the same columns regardless of label length. */
${bt} form > #t {
  margin-left: auto;
  width: auto !important;
  max-width: 100%;
  border-spacing: 0;
}
${bt} form > #t td {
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
${bt} form > #t td :is(input,select,button) {
  width: 100% !important;
  min-width: 0;
  white-space: normal;
  box-sizing: border-box;
}

@media (max-width: 840px) {
  ${Oe}, ${Oe} > tbody {
    display: block;
    width: 100% !important;
    min-width: 0;
    box-sizing: border-box;
  }
  ${Oe} > tbody > tr {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    gap: 5px 12px;
    padding: 9px;
    border-bottom: 1px solid var(--ehx-border);
  }
  ${Oe} > tbody > tr:last-child { border-bottom: none; }
  ${Oe} > tbody > tr > :is(td,th) {
    padding: 0;
    width: auto !important;
    border-bottom: 0 !important;
    white-space: normal;
    min-width: 0;
  }
  ${Oe} tr > .gtc1 {
    flex: 1 1 calc(100% - 34px);
    font-size: 13px;
    line-height: 1.4;
  }
  ${Oe} tr:has(.gtc6 input:checked) .gtc1 {
    box-shadow: none;
    padding-left: 6px;
    border-left: 3px solid var(--ehx-primary) !important;
  }
  ${Oe} tr > :is(.gtc2,.gtc3,.gtc4) {
    order: 1;
    color: var(--ehx-muted-foreground);
  }
  ${Oe} tr > .gtc5 {
    order: 2;
    display: flex;
    flex-wrap: wrap;
    gap: 4px;
    flex-basis: 100%;
    text-align: left;
  }
  ${Oe} .gtc5 a + a { margin: 0; }
}
@media (max-width: 560px) {
  ${bt} form > #t { width: 100% !important; table-layout: fixed; }
  ${bt} form > #t td {
    grid-template-columns: repeat(2, minmax(0,1fr));
    text-align: left;
  }
  ${bt} form > #t td :is(select,button) { grid-column: 1; }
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
`;function i0(){return[qv,t0,Qv,Fv,$v,n0,Uv,o0,e0,r0,a0,Mv,Nv,Pv,Sv,Hv,Bv,Ov,zv,Iv,Rv,Dv,Lv,Tv,Ev,Cv,Av].join(`
`)}const ar="data-ehx-cloak",pi="data-ehx-ready",El="ehx-cloak-style",s0=4500,l0=[`html[${ar}],`,`html[${ar}] body {`,"  background-color: var(--ehx-background, #09090b) !important;","  background-image: none !important;","}",`html[${ar}] body > *:not(#ehx-root) {`,"  opacity: 0 !important;","  visibility: hidden !important;","  pointer-events: none !important;","}",`html[${ar}]::before {`,'  content: "";',"  position: fixed;","  top: 0;","  left: 0;","  right: 0;","  height: 2px;","  z-index: 2147483647;","  pointer-events: none;","  background-image: linear-gradient(90deg, transparent 0%, rgba(59,130,246,0.25) 28%, var(--ehx-primary, #3b82f6) 50%, rgba(59,130,246,0.25) 72%, transparent 100%);","  background-size: 200% 100%;","  animation: ehx-cloak-shimmer 1s linear infinite;","}",`html:is([${ar}], [${pi}]) body > *:not(#ehx-root),`,`html:is([${ar}], [${pi}]) body :is(a,button,input,textarea,select,td,.gt,.gtl,.gtw) {`,"  transition: none !important;","}","@keyframes ehx-cloak-shimmer {","  from { background-position: 200% 0; }","  to { background-position: -200% 0; }","}"].join(`
`);let qo=null,Ho=null,Jr=null;function Np(){qo!==null&&(clearTimeout(qo),qo=null),Ho!==null&&(clearTimeout(Ho),Ho=null),Jr!==null&&typeof cancelAnimationFrame=="function"&&(cancelAnimationFrame(Jr),Jr=null)}function zp(){Np();const e=document.documentElement;e&&(e.removeAttribute(ar),e.setAttribute(pi,""),Ho=setTimeout(()=>{Ho=null,document.getElementById(El)?.remove()},180))}function c0(){if(typeof document>"u")return;const e=document.documentElement;if(!(!e||e.hasAttribute(pi))){if(e.setAttribute(ar,""),!document.getElementById(El)){const t=document.createElement("style");t.id=El,t.textContent=l0,(document.head??e).appendChild(t)}Np(),qo=setTimeout(()=>{qo=null,hi()},s0)}}function hi(){if(!(typeof document>"u")){if(document.hidden||typeof requestAnimationFrame!="function"){zp();return}Jr===null&&(Jr=requestAnimationFrame(()=>{Jr=requestAnimationFrame(zp)}))}}function d0(e){const t=e.querySelector(".newstitle")?.textContent??"";return/\b(lottery|awards?|contest|festival|event|yuletide|celebration|anniversary)\b/i.test(t)?"events":/\b(servers?|maintenance|outage|updates?|downtime|uploader|network|security|storage|migration|release)\b/i.test(t)?"site":"other"}function Ip(e,t,n){const r=document.createElement("nav");r.className="ehx-news-choice",r.setAttribute("aria-label",t);for(const[o,a]of e){const i=document.createElement("button");i.type="button",i.textContent=a,i.onclick=()=>{for(const s of r.children)s.setAttribute("aria-pressed",String(s===i));n(o)},r.append(i)}return r.querySelector("button")?.click(),r}function Rp(e,t,n){const r=[...e.childNodes].map(s=>s instanceof Element&&s.matches("strike,s,del,br")?" ":s.textContent).join("").replace(/\s+/g," ").trim();if(r.length<=480)return;const o=document.createElement("div");o.className="ehx-news-preview",o.textContent=Array.from(r).slice(0,420).join("").replace(/\s+\S*$/,"")+"…";const a=document.createElement("button");a.type="button",a.className="ehx-news-expand";function i(s){e.toggleAttribute("data-ehx-news-hide",!s),o.hidden=s,a.setAttribute("aria-expanded",String(s)),a.textContent=s?t?"Свернуть":"Show less":t?"Читать полностью":"Show more"}a.onclick=()=>{i(!o.hidden),!o.hidden&&a.getBoundingClientRect().top<0&&o.scrollIntoView({block:"center"})},e.after(o,a),i(!1),n.push(()=>{e.removeAttribute("data-ehx-news-hide"),o.remove(),a.remove()})}function u0(e,t,n){const o=e[0].parentElement;if(o.setAttribute("data-ehx-news-grid",""),e.length<=8){n.push(()=>o.removeAttribute("data-ehx-news-grid"));return}const a=document.createElement("button");a.type="button",a.className="ehx-news-more",e.at(-1).after(a);let i=0;function s(){i=Math.min(i+8,e.length),e.forEach((l,c)=>l.toggleAttribute("data-ehx-news-hide",c>=i)),a.hidden=i===e.length,a.textContent=(t?"Показать ещё":"Load more")+" · "+i+" / "+e.length}a.onclick=s,s(),n.push(()=>{o.removeAttribute("data-ehx-news-grid"),a.remove();for(const l of e)l.removeAttribute("data-ehx-news-hide")})}function p0(e){const t=e.querySelector("#newsinner td.nd:first-child");if(!t||t.hasAttribute("data-ehx-news"))return()=>{};t.setAttribute("data-ehx-news","");const n=De()==="ru",r=[],o=[];for(const c of t.querySelectorAll(".nwo")){const u=c.querySelector(":scope > .nwi, :scope > div:has(> b)");if(!u)continue;let d=null;const p=/^\d{4}-\d{2}-\d{2}$/.test(u.querySelector("b")?.textContent.trim()??"");for(const h of[...u.childNodes]){if(h instanceof HTMLElement&&h.matches("b,strong")){const x=h.querySelector("span"),b=x?.dataset.ehxTone==="bad"||/^(red|rgb\(255, 0, 0\))$/i.test(x?.style.color??""),f=/^\d{4}-\d{2}-\d{2}$/.test(h.textContent.trim());(b||f||!p)&&(d=document.createElement("section"),d.className=b?"ehx-news-warning":f?"ehx-news-change":"ehx-news-status",h.before(d),o.push(d))}d?.append(h)}}const a=t.closest("table"),i=t.nextElementSibling,s=t.querySelector(".ehx-news-status, .ehx-news-warning")?.closest(".nwo"),l=t.querySelector(".ehx-news-change")?.closest(".nwo");if(a&&i&&s&&l&&s!==l&&i.querySelector(".newstable")){const c=i.querySelector('a[href*="showforum=2"]')?.parentElement;if(c&&!c.closest(".newstable")){c.classList.add("ehx-news-archive"),r.push(()=>c.classList.remove("ehx-news-archive"));for(const g of c.childNodes){if(!(g instanceof Text)||!/^\s*[\[\]]\s*$/.test(g.data))continue;const w=g.data;g.data="",r.push(()=>{g.data=w})}}const u=[...i.querySelectorAll(".newstable")].map(g=>({item:g,type:d0(g)}));for(const{item:g}of u){const w=g.querySelector(".newstext");w&&Rp(w,n,r)}const d=[...l.querySelectorAll(".ehx-news-change")];for(const g of d){const w=document.createElement("div");w.className="ehx-news-copy",w.append(...[...g.childNodes].slice(1)),g.append(w),Rp(w,n,r),r.push(()=>w.replaceWith(...w.childNodes))}u0(d,n,r);const p=u[0].item.parentElement;p.setAttribute("data-ehx-news-grid",""),r.push(()=>p.removeAttribute("data-ehx-news-grid"));const h=g=>{for(const{item:w,type:P}of u)w.toggleAttribute("data-ehx-news-hide",g!=="all"&&P!==g)},b=[["events",n?"События":"Events"],["site",n?"Работа сайта":"Site updates"],["other",n?"Прочее":"Other"]].filter(([g])=>u.some(w=>w.type===g));if(b.length>1){const g=Ip([["all",n?"Все":"All"],...b],n?"Категории":"Categories",h);i.prepend(g),r.push(()=>{g.remove();for(const w of u)w.item.removeAttribute("data-ehx-news-hide")})}const f=s.querySelector(".ehx-news-warning"),y=document.createElement("details");if(f){const g=document.createComment("warning");f.replaceWith(g);const w=document.createElement("summary");w.textContent=n?"Предупреждение сайта":"Site warning",y.className="ehx-news-notice",y.append(w,f),a.before(y),r.push(()=>{g.replaceWith(f),y.remove()})}const k=[s,l].map(g=>g.closest("details")??g);for(const g of k)if(g instanceof HTMLDetailsElement){const w=g.open;g.open=!0,r.push(()=>{g.open=w})}const v=Ip([["feed",n?"Новости":"News"],["status",n?"Состояние":"Status"],["changes",n?"Изменения":"Changelog"]],n?"Разделы новостей":"News sections",g=>{t.toggleAttribute("data-ehx-news-hide",g==="feed"),i.toggleAttribute("data-ehx-news-hide",g!=="feed"),k[0].toggleAttribute("data-ehx-news-hide",g!=="status"),k[1].toggleAttribute("data-ehx-news-hide",g!=="changes"),y.open=g==="status"});a.setAttribute("data-ehx-news-tabs",""),(f?y:a).before(v),r.push(()=>{v.remove(),a.removeAttribute("data-ehx-news-tabs");for(const g of[t,i,...k])g.removeAttribute("data-ehx-news-hide")})}return()=>{for(const c of r)c();for(const c of o)c.replaceWith(...c.childNodes);t.removeAttribute("data-ehx-news")}}function Dp(e,t,n){const r=document.createElement("nav");r.className="ehx-directory";const o=e.map(a=>a.hidden);e[0].before(r),e.forEach((a,i)=>{const s=document.createElement("button");s.type="button",s.textContent=t[i]||String(i+1),s.onclick=()=>{e.forEach(l=>{l.hidden=l!==a});for(const l of r.children)l.setAttribute("aria-pressed",String(l===s))},r.append(s)}),r.querySelector("button")?.click(),n.push(()=>{e.forEach((a,i)=>{a.hidden=o[i]}),r.remove()})}function h0(e,t){const n=[...e.rows].filter(p=>p.cells.length>1&&!p.querySelector("th")&&!p.hidden);if(n.length<=12)return;const r=De()==="ru",o=document.createElement("div");o.className="ehx-slice";const a=document.createElement("button"),i=document.createElement("button");a.type=i.type="button",a.textContent="←",i.textContent="→",a.setAttribute("aria-label",r?"Назад":"Previous"),i.setAttribute("aria-label",r?"Далее":"Next");const s=document.createElement("output"),l=document.createElement("button");l.type="button";let c=0,u=!1;function d(){n.forEach((p,h)=>{p.hidden=!u&&(h<c||h>=c+12)}),a.disabled=u||c===0,i.disabled=u||c+12>=n.length,s.textContent=u?String(n.length):c+1+"–"+Math.min(c+12,n.length)+" / "+n.length,l.textContent=u?r?"Свернуть":"Collapse":r?"Все строки":"All rows"}a.onclick=()=>{c-=12,d()},i.onclick=()=>{c+=12,d()},l.onclick=()=>{u=!u,d()},o.append(a,s,i,l),e.before(o),e.classList.add("ehx-sliced"),d(),t.push(()=>{n.forEach(p=>{p.hidden=!1}),o.remove(),e.classList.remove("ehx-sliced"),e.className||e.removeAttribute("class")})}function m0(e,t){const n=[],r=De()==="ru",o=t.pathname;if(o==="/toplist.php"){const a=Array.from(e.querySelectorAll(".ido > div:has(> .tdo)"));a.length>1&&Dp(a,a.map(i=>i.querySelector("h2")?.textContent?.replace(/ Toplists$/i,"")??""),n);for(const i of a){const s=i.getAttribute("class");i.classList.add("dc","ehx-ranking"),n.push(()=>s===null?i.removeAttribute("class"):i.setAttribute("class",s))}}if(o==="/bounty.php"){const a=e.querySelector("#b.stuffbox > #c");if(a){const s=Array.from(a.querySelectorAll(":scope > :is(#a,#g,#h)"));if(s.length>1){const l=r?{a:"Участие",g:"Награда",h:"Заявки"}:{a:"Participation",g:"Rewards",h:"Claims"};Dp(s,s.map(c=>l[c.id]),n)}}const i=e.querySelector("#b.stuffbox #x");if(i&&i.textContent.length>550){let s=function(c){i.toggleAttribute("data-ehx-short",c),l.setAttribute("aria-expanded",String(!c)),l.textContent=c?r?"Читать полностью":"Read more":r?"Свернуть":"Collapse"};const l=document.createElement("button");l.type="button",l.className="ehx-description-toggle",s(!0),l.onclick=()=>s(!i.hasAttribute("data-ehx-short")),i.after(l),n.push(()=>{l.remove(),i.removeAttribute("data-ehx-short")})}for(const s of e.querySelectorAll("#b.stuffbox #c table"))h0(s,n);for(const s of e.querySelectorAll("#t.stuffbox > .d1"))for(const[l,c]of[[".d2",".d4"],[".d6",".d5"]]){const u=s.querySelector(l),d=s.querySelector(c);if(!u||!d)continue;const p=document.createComment("cover");u.before(p),d.prepend(u),n.push(()=>p.replaceWith(u))}}return()=>{for(;n.length;)n.pop()()}}const Op="market.lastGpBid";function f0(e=Date.now()){const t=$t(Op,null);return!t||!Number.isSafeInteger(t.price)||t.price<=0||!Number.isSafeInteger(t.seenAt)||t.seenAt>e||e-t.seenAt>=864e5?null:t}function g0(e){if(e.length!==3||e[1]?.trim()!=="@")return null;const t=e[0]?.trim().match(/^(\d{1,3}(?:,\d{3})+|\d+)\s+(Hath|kGP)$/i),n=e[2]?.trim().match(/^(\d{1,3}(?:,\d{3})+|\d+)\s+Credits?$/i);if(!t?.[1]||!n?.[1])return null;const r=Number(t[1].replaceAll(",","")),o=Number(n[1].replaceAll(",",""));return[r,o].every(a=>Number.isSafeInteger(a)&&a>0)?{unit:t[2]?.toLowerCase()==="hath"?"Hath":"kGP",price:o,quantity:r}:null}function x0(e,t){const n=e[0]?.unit;if(!n||e.some(c=>c.unit!==n))return null;const r=e.map(c=>c.price).sort((c,u)=>c-u),o=r[t==="bid"?r.length-1:0],a=Math.floor(r.length/2),i=r.length%2?r[a]:(r[a-1]+r[a])/2,s=e.reduce((c,u)=>c+u.quantity,0);if(!Number.isSafeInteger(s))return null;const l=e.reduce((c,u)=>c+(u.price===o?u.quantity:0),0);return{unit:n,best:o,median:i,volume:s,bestVolume:l,difference:(o-i)/i}}function b0(e){const t=Array.from(e.rows);if(!t.length)return null;const n=[];for(const s of t){const l=g0(Array.from(s.cells,c=>c.textContent??""));if(!l)return null;n.push(l)}let r="";for(let s=e.previousSibling;s&&r.length<100&&!(s instanceof Element&&s.matches("table, :has(table)"));s=s.previousSibling)r=(s.textContent??"")+" "+r;const o=/\bBid\s*\(Buyers\)/i.test(r)?"bid":/\bAsk\s*\(Sellers\)/i.test(r)?"ask":null;if(!o)return null;const a=x0(n,o);if(!a)return null;const i=t.filter((s,l)=>n[l]?.price===a.best);return{table:e,side:o,stats:a,leaders:i}}function fn(e,t){const n=document.createElement(e);return n.textContent=t,n}function _0(e){const t=()=>{};if(e.querySelector(".ehx-market,[data-ehx-exchange]"))return t;const n=e.querySelector(".stuffbox:has(.outer)");n?.setAttribute("data-ehx-exchange","");const r=()=>n?.removeAttribute("data-ehx-exchange"),o=Array.from(e.querySelectorAll("table:not([id])")).filter(v=>!v.closest("#historytable")).map(b0).filter(v=>v!==null),a=o.find(v=>v.side==="bid"),i=o.find(v=>v.side==="ask");if(o.length!==2||!a||!i||a.stats.unit!==i.stats.unit)return r;const s=De()==="ru",l=s?"ru-RU":"en-US",c=new Intl.NumberFormat(l,{maximumFractionDigits:1}).format,u=new Intl.NumberFormat(l,{style:"percent",maximumFractionDigits:2,signDisplay:"exceptZero"}).format,d=a.stats.unit;d==="kGP"&&vt(Op,{price:a.stats.best,seenAt:Date.now()});const p=i.stats.best-a.stats.best,h=document.createElement("aside");h.className="ehx-market",h.setAttribute("aria-label",s?"Сводка заявок":"Order book summary");const x=fn("div",s?"Статистика только по показанным заявкам. Расчёт может содержать ошибки, а цены могут измениться.":"Statistics cover visible orders only. Calculations may contain errors and prices may change.");x.className="ehx-market-warning";const b=fn("strong",s?"Спред":"Spread"),f=fn("div","");f.className="ehx-market-spread",f.append(b,fn("b",c(p)+" Cr"),fn("small",u(p/a.stats.best)+(s?" от цены покупки":" of best bid")));for(const v of[a,i]){const{best:g,median:w,volume:P,bestVolume:C,difference:A}=v.stats,E=fn("div","");E.className="ehx-market-"+v.side;const L=v.side==="bid"?s?"Лучшая покупка":"Best bid":s?"Лучшая продажа":"Best ask";E.append(fn("strong",L),fn("b",c(g)+" Cr / "+d),fn("small",(s?"Медиана ":"Median ")+c(w)+" Cr · "+u(A)),fn("small",(s?"Объём по этой цене ":"At this price ")+c(C)+" "+d),fn("small",(s?"Всего ":"Total ")+c(P)+" "+d)),h.append(E),v===a&&h.append(f);for(const M of v.leaders)M.classList.add("ehx-market-"+v.side)}h.append(x);const y=o[0].table,k=y.closest(".outer")??y.closest(".stuffbox")?.querySelector("h1");return k?.matches("h1")?k.after(h):(k??y).before(h),()=>{r(),h.remove();for(const v of o)for(const g of v.leaders)g.classList.remove("ehx-market-"+v.side),g.className||g.removeAttribute("class")}}function ze(e,t,n){const r=document.createElement(e);return r.className=t,n&&(r.textContent=n),r}function _t(e){return e?.textContent?.trim().replace(/\s+/g," ")??""}function Uo(e){const t=e.trim();if(!/^(?:\d+|\d{1,3}(?:,\d{3})+|\d{1,3}(?:\s\d{3})+)$/.test(t))return null;const n=Number(t.replace(/[,\s]/g,""));return Number.isSafeInteger(n)?n:null}function Al(e){if(!e.length||e.some(r=>!Number.isSafeInteger(r)||r<0))return null;const t=e.reduce((r,o)=>r+o,0);if(!Number.isSafeInteger(t))return null;const n=Math.max(...e);return{total:t,mean:t/e.length,peak:n,peakIndex:e.indexOf(n)}}function v0(e,t,n){const r=/seed\s*min(?:utes?|s)?\b/i.test(t+" "+e),o=e.trim().replace(/\s*seed\s*min(?:utes?|s)?$/i,""),a=r?Uo(o):null,i=new Intl.NumberFormat(n?"ru-RU":"en-US",{maximumSignificantDigits:5}).format;if(a!==null){const c=Math.floor(a/1440),u=Math.floor(c/36500),d=Math.floor(c/365)%100,p=c%365,h=Math.floor(a/60)%24,x=new Intl.PluralRules(n?"ru":"en"),b=(f,y,k,v)=>{const g=x.select(f);return f+" "+(g==="one"?y:g==="few"?k:v)};return[u&&(n?b(u,"век","века","веков"):b(u,"century","","centuries")),d&&(n?b(d,"год","года","лет"):b(d,"year","","years")),p&&p+(n?" дн.":" d"),h&&h+(n?" ч":" h"),(!a||a%60)&&a%60+(n?" мин":" min")].filter(Boolean).join(" ")}const s=e.trim().match(/^((?:\d{1,3}(?:,\d{3})+|\d+)(?:\.\d+)?)\s*(GiB|TiB)$/i);if(!s)return null;const l=Number(s[1].replaceAll(",",""));return Number.isFinite(l)?s[2].toLowerCase()==="tib"?i(l*1024)+" GiB":i(l/1024)+" TiB":null}function Ll(e){const t=e.match(/^\s*([\d,\s]+)\s*GP\b/i);return t?Uo(t[1]):null}function y0(e,t,n){const r=De()==="ru",o=r?"ru-RU":"en-US",a=new Intl.NumberFormat(o,{maximumFractionDigits:3}).format;if(/Image Limits/i.test(t))for(const p of e.querySelectorAll("p")){const h=_t(p).match(/quota for (\d+) hours? by spending ([\d,]+) GP\b/i);if(!h)continue;const x=Uo(h[1]),b=Uo(h[2]);if(!x||!b)continue;const f=ze("small","ehx-unit-note",a(b/1e3)+" kGP · "+a(b/x)+(r?" GP в час":" GP per hour"));p.append(f),n.push(()=>f.remove())}if(/EHTracker/i.test(t))for(const p of e.querySelectorAll("td.c1,td.c2,.ehx-home-metrics dd")){const h=p.matches(".c1")?p.nextElementSibling:p.previousElementSibling,x=v0(_t(p),_t(h),r);if(!x)continue;const b=ze("small","ehx-unit-note",x);/seed\s*min/i.test(_t(h)+" "+_t(p))&&(b.title=r?"Суммарное время раздач. Год принят за 365 дней.":"Cumulative seeding time. One year equals 365 days."),p.append(b),n.push(()=>b.remove())}if(!/Total GP Gained/i.test(t))return;const s=Array.from(e.querySelectorAll("tr")).map(p=>{const h=Array.from(p.cells),x=h.find(b=>Ll(_t(b))!==null)??h[0];return{cell:x,amount:Ll(_t(x))??Ll(h.map(_t).join(" "))}});if(!s.length||s.some(p=>!p.cell||p.amount===null))return;const l=s.reduce((p,h)=>p+h.amount,0);if(!Number.isSafeInteger(l))return;const c=new Intl.NumberFormat(o,{style:"percent",maximumFractionDigits:1}).format,u=ze("div","ehx-gp-total");u.append(ze("b","",a(l/1e3)+" kGP"));const d=f0();if(d){const p=new Date(d.seenAt).toLocaleString(o,{dateStyle:"short",timeStyle:"short"}),h=new Intl.NumberFormat(o,{maximumFractionDigits:1}).format(l/1e3*d.price);u.append(ze("strong","","≈ "+h+" Cr")),u.append(ze("small","",(r?"Оценка по заявке на покупку ":"Estimate at the best bid of ")+a(d.price)+" Cr/kGP · "+p+(r?" · Цена могла измениться":" · Price may have changed")))}else u.append(ze("small","","1 kGP = 1"+(r?" 000 GP":",000 GP")));e.prepend(u),n.push(()=>u.remove());for(const{cell:p,amount:h}of s){const x=l?h/l:0,b=ze("small","ehx-unit-note",a(h/1e3)+" kGP"),f=ze("span","ehx-gp-share",c(x));f.style.setProperty("--ehx-share",100*x+"%"),p.append(b),p.parentElement?.lastElementChild?.append(f),n.push(()=>{b.remove(),f.remove()})}}function gn(e,t,n){const r=document.createComment("ehx-overview");e.before(r),t.append(e),n.push(()=>r.replaceWith(e))}function w0(e,t){const n=e.querySelectorAll(":scope > .homebox");if(!n.length)return;const r=ze("div","ehx-home-dashboard"),o=ze("div","ehx-home-account"),a=De()==="ru",i={"image limits":["quota","Лимиты изображений"],ehtracker:["tracker","EHTracker"],"total gp gained":["income","Получено GP"],toplists:["rank","Рейтинги"],"moderation power":["power","Сила модерации"]};(n[0].previousElementSibling??n[0]).before(r),t.push(()=>r.remove());for(const s of n){const l=s.previousElementSibling;if(!l?.matches("h2"))continue;const c=_t(l),u=i[c.toLowerCase()],d=u?.[0]??"other",p=ze("section","ehx-home-section ehx-home-"+d);if(d==="quota"||d==="rank"?(o.parentElement||r.append(o),o.append(p)):d==="tracker"?r.prepend(p):r.append(p),gn(l,p,t),gn(s,p,t),a&&u&&!l.children.length){const h=[...l.childNodes];l.textContent=u[1],t.push(()=>l.replaceChildren(...h))}if(d==="tracker"){const h=s.querySelector("table"),x=h?.querySelectorAll("td.c1");if(h&&x?.length&&[...x].every(b=>b.nextElementSibling?.matches("td.c2"))){const b=ze("dl","ehx-home-metrics");for(const f of x){const y=ze("div",""),k=f.nextElementSibling,v=/^[\d,.]+(?:\s|$)/.test(_t(f))?[k,f]:[f,k];for(const[g,w]of v.entries()){const P=ze(g?"dd":"dt",""),C=[...w.childNodes];P.append(...C),t.push(()=>w.append(...C)),y.append(P)}b.append(y)}h.before(b),t.push(()=>b.remove()),gn(h,document.createElement("div"),t)}}if(d==="power")for(const h of s.querySelectorAll("td table tr"))!_t(h)&&!h.querySelector("a,img,input,button")&&gn(h,document.createElement("div"),t);y0(s,c,t)}}function k0(e,t){const n=Array.from(e.querySelectorAll(".stdb")),r=n[0]?.parentElement?.nextElementSibling?.querySelectorAll(".stdk"),o=Array.from(e.rows).filter(E=>E.querySelector(".stdv"));if(!n.length||!r||r.length!==n.length||o.length!==2)return;const a=o.map(E=>({label:_t(E.querySelector(".stdk")),values:Array.from(E.querySelectorAll(".stdv"),_t)}));if(a.some(E=>!E.label||E.values.length!==r.length))return;const i=De()==="ru",s=n.map((E,L)=>{const M=a.map(U=>U.values[L]),q=M.map(U=>Uo(U)??NaN),D=E.querySelectorAll("img,.ehx-chart-bar"),V=Array.from(D,U=>{const F=U.style.getPropertyValue("--bar-height")||U.style.height||U.getAttribute("height");return Number.parseFloat(F??"")});return{date:_t(r[L]),data:M,values:q,heights:V}}),l=s.every(E=>E.values.every(L=>Number.isSafeInteger(L)&&L>=0)),c=s.map(E=>l?E.values:E.heights);if(c.some(E=>E.length!==2||E.some(L=>!Number.isFinite(L)||L<0)))return;const u=Math.max(1,...c.flat()),d=ze("section","ehx-stats-chart"),p=e.nextElementSibling,h=ze("h2","ehx-stats-heading",_t(p?.matches("p")?p:null)),x=ze("div","ehx-stats-summary"),b=a.findIndex(E=>/^visits\b/i.test(E.label)),f=a.findIndex(E=>/^hits\b/i.test(E.label)),y=new Intl.NumberFormat(i?"ru-RU":"en-US",{maximumFractionDigits:1}).format;if(l){for(const[E,L]of a.entries()){const M=Al(s.map(U=>U.values[E]));if(!M)continue;const q=ze("div","ehx-stats-stat"),D=ze("span","",(i?"Сумма · ":"Sum · ")+L.label),V=(i?"Пик ":"Peak ")+y(M.peak);q.append(D,ze("b","",y(M.total)),ze("small","",(i?"В среднем ":"Average ")+y(M.mean)),ze("small","",M.peak?V+" · "+s[M.peakIndex].date:V)),x.append(q)}if(b>=0&&f>=0){const E=Al(s.map(M=>M.values[b])),L=Al(s.map(M=>M.values[f]));if(E?.total&&L){const M=y(L.total/E.total);h.append(ze("small","ehx-stats-ratio",(i?"Обращений за визит · ":"Hits per visit · ")+M))}}}if(!l&&e.closest(".ehx-gallery-report")){const E=s[s.length-1];a.forEach((L,M)=>{const q=ze("div","ehx-stats-stat");q.append(ze("span","",E.date+" · "+L.label),ze("b","",E.data[M])),x.append(q)})}const k=ze("div","ehx-stats-value"),v=ze("div","ehx-stats-columns"),g=ze("div","ehx-stats-axis");g.append(ze("span","",s[0].date),ze("span","",s.at(-1).date)),v.setAttribute("role","slider"),v.tabIndex=0,v.setAttribute("aria-label",_t(h)||(i?"Период":"Period")),v.setAttribute("aria-valuemin","1"),v.setAttribute("aria-valuemax",String(s.length));let w=-1;function P(E){const L=s[E];if(!L||w===E)return;v.children[w]?.removeAttribute("data-current"),w=E,v.children[E]?.setAttribute("data-current",""),v.setAttribute("aria-valuenow",String(E+1));const M=a.map((q,D)=>q.label+" "+L.data[D]);v.setAttribute("aria-valuetext",[L.date,...M].join(", ")),k.replaceChildren(ze("strong","",L.date),...M.map(q=>ze("span","",q)))}for(const[E,L]of c.entries()){const M=ze("div","ehx-stats-column");for(const q of L){const D=ze("i","");D.style.height=q/u*100+"%",M.append(D)}M.addEventListener("pointerenter",()=>P(E)),M.addEventListener("click",()=>P(E)),v.append(M)}v.addEventListener("keydown",E=>{const L=new Map([["ArrowLeft",w-1],["ArrowDown",w-1],["ArrowRight",w+1],["ArrowUp",w+1],["Home",0],["End",s.length-1]]).get(E.key);L!==void 0&&(E.preventDefault(),E.stopPropagation(),P(Math.max(0,Math.min(s.length-1,L))))}),P(s.length-1);const C=ze("details","ehx-stats-data"),A=ze("div","ehx-report-scroll");C.append(ze("summary","",i?"Таблица значений":"Data table"),A),d.append(h,x,k,v,g,C),e.before(d),t.push(()=>d.remove()),gn(e,A,t),p?.matches("p")&&!p.querySelector("a,button,input")&&gn(p,document.createElement("div"),t)}function P0(e,t){const n=e.querySelector(":scope > h1:is(#gn,.ehx-report-title)"),r=n?.nextElementSibling,o=r?.nextElementSibling,a=e.querySelector(':scope > #graphs + p > a[href*="/g/"]');if(!n||!r?.matches("p")||!o?.matches("table")||!o.querySelector('a[href*="toplist.php"]'))return;const i=De()==="ru",s=ze("header","ehx-report-head"),l=ze("section","ehx-report-ranks"),c=ze("div","ehx-report-visits");if(e.classList.add("ehx-gallery-report"),n.before(s,l),t.push(()=>{s.remove(),l.remove(),e.classList.remove("ehx-gallery-report")}),gn(n,s,t),a){const p=a.parentElement;p.hidden=!0,t.push(()=>{p.hidden=!1}),gn(a,s,t)}const u=r.querySelector("strong");u&&/total of [\d,]+ visits?\./i.test(_t(r))?(c.append(ze("span","",i?"Всего визитов":"Total visits"),ze("b","",_t(u))),r.setAttribute("hidden",""),t.push(()=>r.removeAttribute("hidden"))):gn(r,c,t),l.append(c),gn(o,l,t);const d=o.querySelector("th");d&&!_t(d)&&(d.textContent=i?"Топ-листы":"Toplists",t.push(()=>{d.textContent=""}))}function S0(e,t){const n=/^\/(home|stats|hentaiathome)\.php(?:[?#]|$)/.exec(t)?.[1];if(!n)return()=>{};const r=n==="home"?".homebox":n==="stats"?"#graphs":"#hathstats, #hct, .infot",o=e.querySelector(r)?.closest(".stuffbox");if(!o||o.hasAttribute("data-ehx-overview"))return()=>{};const a=[];if(o.setAttribute("data-ehx-overview",n),n==="home"&&w0(o,a),n==="stats"){P0(o,a);for(const i of o.querySelectorAll("#graphs > div > table"))k0(i,a)}if(n==="hentaiathome")for(const i of o.querySelectorAll("#hathstats, #hct, table.infot")){const s=ze("div","ehx-report-scroll");i.before(s),a.push(()=>s.remove()),gn(i,s,a)}return()=>{for(;a.length;)a.pop()();o.removeAttribute("data-ehx-overview")}}function C0(e){const t=e.textContent.trim().replace(/−/g,"-");if(!/^[+-]?(?:\d+|\d{1,3}(?:,\d{3})+)$/.test(t))return null;const n=BigInt(t.replaceAll(",","")),r=e.querySelector("span");return(r?.dataset.ehxTone==="bad"||r?.style.color==="red")&&n>0n?-n:n}function E0(e){const t=e.textContent.trim().match(/^([\d,]+)\s+Hath\b/i);if(!t)return/\b(owned|purchased|active)\b/i.test(e.textContent)?"owned":"";const n=Number(t[1].replaceAll(",",""));return n<100?"low":n<1e3?"mid":"high"}function A0(e,t,n){const r=e.closest(".logbox")?.previousElementSibling,o=r?.textContent.trim().match(/^Total\s+Karma\s*:\s*([+−-]?[\d,. ]+)$/i)?.[1];if(!r||!o)return()=>{};const a=document.createComment("ehx-karma");r.replaceWith(a);const i=document.createElement("span");return i.className="ehx-karma-total",i.textContent=(n?"Всего кармы ":"Total Karma ")+o,t.append(i),()=>a.replaceWith(r)}function L0(e){return/^(More Thumbs|Thumbs Up|All Thumbs)$/.test(e)?"Thumbs":/^(More|Lots of|Too Many) Pages$/.test(e)?"Pages":e.replace(/ (?:[IVX]+|Mk\.\d+)$/,"")}function T0(e,t,n){const r=new Map,o=new Map;for(const i of t){const s=L0(i.cells[0].textContent.trim());r.has(s)||r.set(s,[]),r.get(s).push(i)}const a=[...r].map(([i,s],l)=>{const c=e.createTBody();c.className="ehx-perk-card";const u=document.createElement("button");u.type="button";const d=document.createElement("strong");d.textContent=i;const p=document.createElement("span");u.append(d,p),c.insertRow().insertCell().append(u);const h=e.createTBody();h.id="ehx-perks-"+l,h.className="ehx-perk-details",u.setAttribute("aria-controls",h.id);for(const b of s){const f=document.createComment("ehx-perk");o.set(b,f),b.replaceWith(f),h.append(b)}const x=b=>{u.setAttribute("aria-expanded",String(b)),h.hidden=!b};return u.onclick=()=>{const b=h.hidden;for(const f of a)f.expand(!1);x(b)},{head:c,members:s,panel:h,info:p,expand:x}});return{update(i){let s=!0;for(const l of a){const c=l.members.filter(b=>!b.hasAttribute("data-ehx-filtered"));if(l.head.hidden=!c.length,l.expand(i&&s&&!!c.length),!c.length)continue;s=!1;const u=c.flatMap(b=>{const f=b.cells[2].textContent.trim().match(/^([\d,]+)\s+Hath\b/i);return f?[Number(f[1].replaceAll(",",""))]:[]}),d=Math.min(...u),p=Math.max(...u),h=l.members.length>1?(n?"Уровней ":"Tiers ")+c.length:"",x=u.length?(d===p?d:d+"–"+p)+" Hath":c.every(b=>b.dataset.ehxGroup==="owned")?n?"Куплено":"Owned":"";l.info.textContent=[h,x].filter(Boolean).join(" · ")}},destroy(){for(const[i,s]of o)s.replaceWith(i);for(const{head:i,panel:s}of a)i.remove(),s.remove()}}}function M0(e,t){const n=()=>{},r=t==="/hathperks.php";if(!r&&t!=="/logs.php")return n;const o=[...e.querySelectorAll(r?".stuffbox table":".logbox table")].find(E=>{const L=E.rows[0]?.cells;return L&&(r?L[0]?.textContent.trim()==="Hath Perk":["Amount","Karma"].includes(L[1]?.textContent.trim()??""))});if(!o||o.hasAttribute("data-ehx-records"))return n;const a=De()==="ru",i=o.rows[0]?.cells[1]?.textContent.trim()==="Karma",s=r?"perks":i?"karma":"credits",l=r?"Hath Perks":i?a?"Карма":"Karma":a?"Кредиты":"Credits",c=[...o.rows].slice(1).filter(E=>E.cells.length>=3&&!E.hidden);o.dataset.ehxRecords=s;const u=[],d=c.map(E=>{const L=[...E.cells].map(V=>V.textContent.trim()),M=r?null:C0(E.cells[1]),q=r?E0(E.cells[2]):M===null||M===0n?"":M>0n?"gain":"loss",D=r?"":L[0]?.match(/^\d{4}-\d{2}-\d{2}/)?.[0];if(q&&(E.dataset.ehxGroup=q),r){const V=E.cells[2],U=V.dataset.ehxPerk;if(U==="enabled"||U==="disabled"){const F=document.createElement("small");if(F.className="ehx-perk-status",F.textContent=U==="enabled"?a?"В оригинале ↗":"On original ↗":a?"Недоступно":"Unavailable",U==="enabled"){const B=document.createElement("a");B.href="https://e-hentai.org/hathperks.php",B.rel="noopener noreferrer",B.target="_blank",B.textContent=F.textContent,F.replaceChildren(B)}u.push(F),V.append(F)}}return{row:E,date:D,group:q,delta:M,text:L.join(" ").toLowerCase()}}),p=r?T0(o,c,a):null,h=document.createElement("div");h.className="ehx-record-tools";const x=document.createElement("strong");x.textContent=l;const b=document.createElement("output");b.setAttribute("aria-live","polite");const f=document.createElement("input");f.type="search",f.autocomplete="off",f.placeholder=r?a?"Название или описание":"Name or description":a?"Дата, сумма или текст":"Date, amount or text",f.setAttribute("aria-label",f.placeholder),f.onkeydown=E=>{E.key==="Enter"&&E.preventDefault()};const y=document.createElement("div");y.className="ehx-record-groups";const k=r?{low:"<100 Hath",mid:"100–999",high:"1,000+",owned:a?"Куплено":"Owned"}:{gain:a?"Начисления":"Gains",loss:a?"Списания":"Losses"},v=new Map;let g="";for(const[E,L]of Object.entries({"":a?"Все":"All",...k})){if(E&&!d.some(q=>q.group===E))continue;const M=document.createElement("button");M.type="button",M.textContent=L,M.onclick=()=>{g=E,A()},v.set(E,M),y.append(M)}const w=document.createElement("div");w.className="ehx-record-empty",w.textContent=c.length?a?"Совпадений нет":"No matching entries":a?"Записей пока нет":"No entries yet",r||h.append(x);const P=i?A0(o,h,a):n;if(v.size>1&&h.append(y),c.length&&h.append(f),c.length)h.append(b);else if(o.setAttribute("data-ehx-empty",""),i){const E=document.createElement("strong");E.textContent=a?"История кармы пока пуста":"No karma history yet";const L=document.createElement("span");L.textContent=a?"Здесь появятся начисления и списания кармы.":"Karma gains and losses will appear here.",w.replaceChildren(E,L)}o.before(h),o.after(w);const C=new Intl.NumberFormat(a?"ru-RU":"en-US",{signDisplay:"exceptZero"});function A(){const E=f.value.toLowerCase().trim().split(/\s+/);let L=0n,M=!r,q=0,D;for(const{row:V,date:U,text:F,group:B,delta:G}of d){const J=(!g||g===B)&&E.every(te=>F.includes(te));V.toggleAttribute("data-ehx-filtered",!J),V.toggleAttribute("data-ehx-new-day",J&&!!U&&!!D&&D!==U),J&&(D=U,q++,G===null?M=!1:L+=G)}for(const[V,U]of v)U.setAttribute("aria-pressed",String(V===g));b.textContent=q+" / "+c.length+(M&&q?(a?" · Итого ":" · Net ")+C.format(L):""),w.hidden=q>0,p?.update(!!f.value.trim())}return f.oninput=A,A(),()=>{p?.destroy(),P(),h.remove(),w.remove();for(const E of u)E.remove();delete o.dataset.ehxRecords,delete o.dataset.ehxEmpty;for(const E of c)delete E.dataset.ehxGroup,delete E.dataset.ehxFiltered,delete E.dataset.ehxNewDay}}function $0(e){const t=e.querySelector("#coinselector"),n=t?.closest(".stuffbox");if(!t||!n||n.hasAttribute("data-ehx-donations"))return()=>{};const r=De()==="ru",o=[];n.setAttribute("data-ehx-donations","");const a=t.querySelector("a:has([data-selected]):not([aria-current])");a&&(a.setAttribute("aria-current","page"),o.push(()=>a.removeAttribute("aria-current")));const i=(l,c)=>{const u=n.querySelector(l);if(!u||u.previousElementSibling?.matches("h1,h2,h3"))return;const d=document.createElement("h2");d.className="ehx-donation-section",d.textContent=c,u.before(d),o.push(()=>d.remove())};i("#bal",r?"Баланс":"Balance"),i("#tdon",r?"Уровни и бонусы":"Donation tiers and benefits");const s=n.querySelector("#tdon");if(s){const l=[...s.rows[0]?.cells??[]].flatMap(c=>Array(c.colSpan).fill(c.textContent.trim()));for(const c of[...s.rows].slice(1))if(!(c.id==="dlvl"||c.cells.length!==l.length))for(const[u,d]of[...c.cells].entries()){if(u<2||!l[u])continue;const p=document.createElement("span");p.className="ehx-donation-label",p.setAttribute("aria-hidden","true"),p.textContent=l[u],d.prepend(p),o.push(()=>p.remove())}}return()=>{for(const l of o)l();n.removeAttribute("data-ehx-donations")}}function Bp(e,t){switch(t.pathname){case"/home.php":case"/stats.php":case"/hentaiathome.php":return S0(e,t.pathname);case"/logs.php":case"/hathperks.php":return M0(e,t.pathname);case"/bounty.php":case"/toplist.php":return m0(e,t);case"/exchange.php":return _0(e);case"/bitcoin.php":return $0(e);case"/news.php":return p0(e);default:return()=>{}}}function N0(){const e=()=>{};if(location.pathname!=="/bounty_post.php"||!["upld.e-hentai.org","upld.exhentai.org"].includes(location.hostname))return e;const t=document.querySelector("#b.stuffbox"),n=t?.querySelector(":scope > form"),r=n?.querySelector('input[name="btitle"]');if(!t||!n||!r||!n.querySelector('textarea[name="btext"]')||t.hasAttribute("data-ehx-native-bounty"))return e;const o=[],a=De()==="ru";t.setAttribute("data-ehx-native-bounty","");for(const l of n.querySelectorAll("td.l")){const c=l.querySelector(":scope > p:first-child");if(!c||l.querySelector("input,textarea,button,select,details"))continue;const u=[];for(let x=c.nextSibling;x;x=x.nextSibling)u.push(x);const d=u.map(x=>x.textContent).join("").trim();if(!d||d.length<175&&!l.parentElement?.querySelector("textarea"))continue;const p=document.createElement("details"),h=document.createElement("summary");h.textContent=a?"Показать инструкции":"View instructions",p.append(h,...u),c.after(p),o.push(()=>p.replaceWith(...u))}for(const l of n.querySelectorAll('input[type="radio"], input[type="checkbox"]')){const c=l.nextElementSibling;!l.id||!(c instanceof HTMLLabelElement)||c.hasAttribute("for")||(c.htmlFor=l.id,o.push(()=>c.removeAttribute("for")))}const i=document.createElement("span");i.className="ehx-bounty-count";function s(){i.textContent=r.value.length+" / "+r.maxLength}return r.maxLength>0&&(r.after(i),r.addEventListener("input",s),s()),()=>{r.removeEventListener("input",s),i.remove();for(const l of o)l();t.removeAttribute("data-ehx-native-bounty")}}function qp(e){const t=document.getSelection();return!t||t.isCollapsed||!t.rangeCount||!e.contains(t.anchorNode)||!e.contains(t.focusNode)?"":t.toString().trim()}function Hp(e){return e.replaceAll("[","［").replaceAll("]","］")}function z0(){const e=document.getElementById("cdiv"),t=document.querySelector("#formdiv textarea[name=commenttext_new], #formdiv textarea"),n=t?.closest("#formdiv");if(!e||!t||!n||t.readOnly||t.disabled||e.hasAttribute("data-ehx-quotes"))return()=>{};const r=De()==="ru",o=document.getElementById("postnewcomment"),a=new Set,i=new Map;e.setAttribute("data-ehx-quotes","");const s=c=>{const u=c.querySelector(".c2"),d=c.querySelector(".c6");if(!u||!d||u.querySelector(".ehx-quote-comment")||!d.textContent.trim())return;const p=document.createElement("button");p.type="button",p.className="ehx-quote-comment",p.textContent=r?"Цитировать":"Quote",p.title=r?"Цитировать выделенный текст или весь комментарий":"Quote selected text or the entire comment",p.onmousedown=h=>{h.button===0&&qp(d)&&h.preventDefault()},p.onclick=()=>{if(!t.isConnected||t.disabled||t.readOnly||d.querySelector("textarea"))return;const h=qp(d)||d.innerText.trim();if(!h)return;const x=u.querySelector(".c3 a")?.textContent.trim(),b=t.value.length,y=(b&&!t.value.endsWith(`
`)?`
`:"")+(x?Hp(x)+`:
`:"")+Hp(h).split(`
`).map(k=>"> "+k).join(`
`)+`
`;if(t.maxLength>=0&&b+y.length>t.maxLength){window.alert(r?"Цитата не помещается. Выделите более короткий фрагмент.":"The quote exceeds the character limit. Select a shorter passage.");return}for(const k of[n,t.form])!k||i.has(k)||(i.set(k,k.getAttribute("hidden")),k.hidden=!1,k.setAttribute("data-ehx-quote-open",""));o&&!o.contains(t)&&o.setAttribute("data-ehx-quote-hide",""),t.dispatchEvent(new Event("ehx:write")),t.setRangeText(y,b,b,"end"),t.dispatchEvent(new Event("input",{bubbles:!0})),t.focus({preventScroll:!0}),t.scrollIntoView({block:"center"})},u.insertBefore(p,u.querySelector(":scope > .c4, :scope > .c5")),a.add(p)};e.querySelectorAll(".c1").forEach(s);const l=new MutationObserver(c=>{for(const u of c)for(const d of u.addedNodes)d instanceof Element&&(d.matches(".c1")&&s(d),d.querySelectorAll(".c1").forEach(s))});return l.observe(e,{childList:!0,subtree:!0}),()=>{l.disconnect();for(const c of a)c.remove();for(const[c,u]of i)c.removeAttribute("data-ehx-quote-open"),u!==null&&c.setAttribute("hidden",u);o?.removeAttribute("data-ehx-quote-hide"),e.removeAttribute("data-ehx-quotes")}}const I0={b:"strong",i:"em",u:"u",s:"del",url:"span"};function Up(e){const t=e.trim().replace(/^"([^"]+)"$/,"$1");if(!/^https?:\/\//i.test(t)||/[\s\p{Cc}\p{Cf}]/u.test(t))return null;try{const n=new URL(t);return n.username||n.password||n.port?null:n.hostname==="forums.e-hentai.org"||/^(e-hentai|exhentai)\.org$/.test(n.hostname)&&/^\/g\/\d+\/[a-z0-9]+\/?$/i.test(n.pathname)?t:null}catch{return null}}function R0(e,t){const n=t.ownerDocument,r=n.createDocumentFragment(),o=[],a=u=>(o.at(-1)?.el??r).append(u);function i(u){if(o.some(p=>p.tag==="url")){a(u);return}let d=0;for(const p of u.matchAll(/https?:\/\/[^\s<>\[\]"]+/gi)){const h=p[0].replace(/[.,;!?]+$/,"");if(!URL.canParse(h))continue;const x=n.createElement("span");x.title=h,x.textContent=h,x.className="ehx-cmt-link",a(u.slice(d,p.index)),a(x),d=p.index+h.length}a(u.slice(d))}const s=e.replace(/\r\n?/g,`
`),l=/\[(\/?)(b|i|u|s|url)(?:=([^\[\]\n]*))?\]/gi;let c=0;for(let u=l.exec(s);u;u=l.exec(s)){const d=u[2].toLowerCase();if(u[3]!==void 0&&(u[1]||d!=="url"))continue;if(u[1]){const h=o.at(-1);if(!h||h.tag!==d)continue;if(i(s.slice(c,u.index)),c=l.lastIndex,o.pop(),d==="url"){const x=Up(h.url??h.el.textContent);if(!x){a(s.slice(h.start,c));continue}h.el.title=x,h.el.className="ehx-cmt-link"}a(h.el);continue}if(o.length>=24)break;a(s.slice(c,u.index)),c=l.lastIndex;const p=n.createElement(I0[d]);o.push({tag:d,start:u.index,el:p,url:u[3]})}o.length?r.append(s.slice(o[0].start)):i(s.slice(c)),t.replaceChildren(r)}function Jt(e,t=""){const n=document.createElement("div");return n.className="ehx-cmt-"+e,n.textContent=t,n}function Fo(e,t,n,r=t){const o=document.createElement("button");return o.type="button",o.className="ehx-cmt-btn ehx-cmt-"+e,o.textContent=t,o.title=r,o.setAttribute("aria-label",r),o.onclick=n,o}function Fp(e=document.querySelector('#formdiv textarea[name="commenttext_new"], #formdiv textarea')){if(!e?.parentNode||e.readOnly||e.disabled||e.closest(".ehx-cmt-editor"))return()=>{};const t=e,n=De()==="ru",r=!!t.closest("#formdiv"),o=Jt("editor"),a=Jt("header"),i=Jt("modes"),s=Jt("tools"),l=Jt("panes"),c=Jt("preview"),u=Jt("meta"),d=Jt("count"),p=Jt("status");p.setAttribute("role","status");const h=Jt("address"),x=document.createElement("input");x.type="text",x.placeholder="https://",x.autocomplete="off",x.setAttribute("aria-label",n?"Адрес ссылки":"Link address"),h.hidden=!0,c.tabIndex=0,c.setAttribute("role","region"),c.setAttribute("aria-label",n?"Предпросмотр":"Preview"),i.setAttribute("role","group"),i.setAttribute("aria-label",n?"Режим редактора":"Editor mode");let b="write";const f=new Map,y=new Map,k=n?"Локальный просмотр · На сайте оформление может отличаться":"Local preview · Formatting may differ on the site",v=r?n?"Ctrl+Enter для отправки":"Ctrl+Enter to post":"BBCode",g=()=>{const F=t.value,B=F.length,G=F.replace(/\[\/?(?:b|i|u|s|url)(?:=[^\]\n]+)?\]/gi," ").match(/\S+/g)?.length??0;if(d.textContent=G+(n?" сл.  ·  ":G===1?" word  ·  ":" words  ·  ")+B+(t.maxLength>=0?" / "+t.maxLength:n?" симв.":" chars"),p.textContent=b==="write"?v:k,b!=="write")if(F.trim())R0(F,c);else{const J=Jt("empty");J.append(Jt("empty-title",n?"Здесь появится комментарий":"Your preview will appear here"),Fo("start",n?"Начать писать":"Start writing",C)),c.replaceChildren(J)}};function w(){x.value="",x.removeAttribute("aria-invalid"),h.hidden=!0}function P(F){w(),b=F,o.dataset.mode=b;for(const[B,G]of f)G.setAttribute("aria-pressed",String(B===b));s.hidden=b==="preview",c.hidden=b==="write",g()}function C(){P("write"),t.focus({preventScroll:!0})}for(const[F,B]of[["write",n?"Текст":"Write"],["split",n?"Рядом":"Split"],["preview",n?"Просмотр":"Preview"]]){const G=Fo(F==="preview"?"toggle":F,B,()=>{P(F),F!=="preview"&&t.focus({preventScroll:!0})});f.set(F,G),i.append(G)}function A(F){const B=t.selectionStart,G=t.value.slice(0,B),J=F==="url"?G.match(/\[url(?:=[^\]\r\n]+)?\]$/i)?.[0]:"["+F+"]";return J&&G.endsWith(J)&&t.value.startsWith("[/"+F+"]",t.selectionEnd)?J:""}function E(){for(const[F,B]of y)B.setAttribute("aria-pressed",String(!!A(F)))}function L(F,B){if(t.disabled||t.readOnly||b==="preview")return;const{selectionStart:G,selectionEnd:J,value:te}=t,de=te.slice(G,J),S=A(F);if(!S&&F==="url"&&!B&&!/^https?:\/\/[^\s\[\]]+$/i.test(de)){h.hidden=!1,p.textContent=n?"BBCode только для галерей и форума. Остальные адреса вставляются текстом.":"BBCode for galleries and forums only. Other addresses are inserted as text.",x.focus();return}const z=F==="url"&&!S&&!Up(B||de),N=z?"":B&&de?"[url="+B+"]":"["+F+"]",W=z?"":"[/"+F+"]",$=z&&B&&de?de+" "+B:de||B||"",se=S?de:N+$+W,R=G-S.length,j=S?J+W.length:J;if(t.maxLength>=0&&te.length-(j-R)+se.length>t.maxLength){p.textContent=n?"Превышен лимит символов":"Character limit exceeded";return}w(),t.focus({preventScroll:!0}),t.setSelectionRange(R,j),(!se||!document.execCommand?.("insertText",!1,se))&&(t.setRangeText(se,R,j,"end"),t.dispatchEvent(new Event("input",{bubbles:!0})));const ne=S?R:G+N.length;t.setSelectionRange(ne,ne+$.length),E()}function M(){const F=x.value.trim();if(/^https?:\/\/[^\s\[\]]+$/i.test(F)&&URL.canParse(F)&&!new URL(F).username&&!new URL(F).password){L("url",F);return}x.setAttribute("aria-invalid","true"),p.textContent=n?"Нужен адрес http:// или https://":"Enter an http:// or https:// address",x.focus()}function q(){w(),g(),t.focus()}h.append(x,Fo("insert",n?"Вставить":"Insert",M),Fo("cancel",n?"Отмена":"Cancel",q)),x.onkeydown=F=>{F.key!=="Enter"&&F.key!=="Escape"||(F.preventDefault(),F.stopPropagation(),F.key==="Enter"?M():q())};const D=[["b","B",n?"Жирный":"Bold"],["i","I",n?"Курсив":"Italic"],["u","U",n?"Подчеркнуть":"Underline"],["s","S",n?"Зачеркнуть":"Strike"],["url",n?"Ссылка":"Link"]];for(const[F,B,G]of D){const J=F==="url"?"K":["b","i","u"].includes(F)?B:"",te=Fo(F,B,()=>L(F),(G??B)+(J?" · Ctrl+"+J:""));y.set(F,te),s.append(te)}const V=F=>{if(F.defaultPrevented||F.isComposing||F.altKey||F.shiftKey||!(F.ctrlKey||F.metaKey))return;const B=new Map([["KeyB","b"],["KeyI","i"],["KeyU","u"],["KeyK","url"]]).get(F.code);if(B)F.preventDefault(),F.repeat||L(B);else if(r&&F.key==="Enter"&&F.isTrusted){F.preventDefault();const G=t.form;if(!G||F.repeat||!t.value.trim())return;const J=G.querySelector('input[type="submit"],button[type="submit"]');J&&!J.disabled?G.requestSubmit(J):J||G.requestSubmit()}};t.before(o),a.append(i,s),l.append(t,c),u.append(p,d),o.append(a,h,l,u);const U=()=>queueMicrotask(g);return t.form?.addEventListener("reset",U),t.addEventListener("keydown",V),t.addEventListener("input",g),t.addEventListener("selectionchange",E),t.addEventListener("ehx:write",C),t.addEventListener("focus",w),P(b),()=>{t.form?.removeEventListener("reset",U),t.removeEventListener("keydown",V),t.removeEventListener("input",g),t.removeEventListener("selectionchange",E),t.removeEventListener("ehx:write",C),t.removeEventListener("focus",w),o.replaceWith(t)}}function Tl(e){const t=document.createElement("span");return t.className=e,t.setAttribute("role","status"),t}function D0(e,t){const n=[...e.querySelectorAll("table.mt tr:has(> .gtc1)")].map(l=>({row:l,title:l.querySelector(".gtc1").textContent.toLowerCase(),checkbox:l.querySelector('input[type="checkbox"]')}));if(!n.length)return()=>{};const r=document.createElement("div");r.className="ehx-upload-search";const o=document.createElement("input");o.type="search",o.placeholder=t?"Поиск по названиям на странице":"Find a title on this page",o.setAttribute("aria-label",o.placeholder);const a=Tl("ehx-upload-count"),i=()=>{const l=o.value.trim().toLowerCase();let c=0,u=0;for(const{row:p,title:h,checkbox:x}of n){const b=x?.checked,f=h.includes(l);b&&u++,f&&c++,p.toggleAttribute("data-ehx-upload-filtered",!f&&!b)}const d=c+" / "+n.length+(u?(t?" · выбрано ":" · selected ")+u:"");a.textContent!==d&&(a.textContent=d)},s=l=>{l.target instanceof Element&&l.target.closest("tr.gtr")&&i()};return o.addEventListener("input",i),e.addEventListener("change",i),e.addEventListener("click",s),r.append(o,a),e.prepend(r),i(),()=>{e.removeEventListener("change",i),e.removeEventListener("click",s),r.remove();for(const{row:l}of n)l.removeAttribute("data-ehx-upload-filtered")}}function O0(e,t){const n=e.querySelector("#m td#d"),r=e.querySelector("#ulcomment")?.closest("td"),o=e.querySelector("td#s"),a=n?.parentElement,i=n?.closest("#m");if(!a||!i||!n||!r||!o||a.children.length!==1||n.rowSpan!==2||r.rowSpan!==2||r.parentElement?.nextElementSibling!==a||o.parentElement?.previousElementSibling!==a)return()=>{};const s=document.createComment("gallery status"),l=document.createElement("details");l.className="ehx-gallery-status",l.open=window.matchMedia("(min-width: 1100px)").matches||new URLSearchParams(location.search).get("act")!=="new";const c=document.createElement("summary");c.textContent=t?"Состояние галереи":"Gallery status";const u=document.createElement("table"),d=[r.getAttribute("rowspan"),n.getAttribute("rowspan"),o.getAttribute("colspan")];return a.before(s),r.rowSpan=n.rowSpan=1,o.colSpan=2,u.createTBody().append(a),l.append(c,u),i.before(l),()=>{s.replaceWith(a),[r,n,o].forEach((p,h)=>{const x=h===2?"colspan":"rowspan";d[h]==null?p.removeAttribute(x):p.setAttribute(x,d[h])}),l.remove()}}function B0(e,t){const n=e.form,r=n?.querySelector("#gname_en"),o=n?.querySelector("#tos"),a=n?.querySelector("#u > h2");if(!n||!r||!o||!a)return()=>{};const i=document.createElement("div");i.className="ehx-upload-requirements";const s=Tl("ehx-upload-message"),l=(h,x)=>{const b=document.createElement("button");return b.type="button",b.textContent=x,b.onclick=()=>{h.closest("label")?.scrollIntoView({block:"center"}),h===r&&h.scrollIntoView({block:"center"}),h.focus({preventScroll:!0})},b},c=l(r,t?"Указать название":"Enter gallery title"),u=l(o,t?"Перейти к условиям":"Review terms"),d=()=>{i.hidden=!e.disabled,c.hidden=!!r.value,u.hidden=o.checked,s.textContent=c.hidden&&u.hidden?e.title:t?"Для выбора файлов заполните название и подтвердите условия.":"To choose files, enter a title and accept the Terms of Service.",s.textContent||(i.hidden=!0)};i.append(s,c,u),a.after(i);const p=new MutationObserver(d);return p.observe(e,{attributes:!0,attributeFilter:["disabled","title"]}),r.addEventListener("input",d),o.addEventListener("change",d),d(),()=>{p.disconnect(),r.removeEventListener("input",d),o.removeEventListener("change",d),i.remove()}}function q0(e,t){const n=Tl("ehx-upload-summary"),r=()=>{const i=e.files;if(!i?.length){n.textContent="";return}let s=0;for(const l of i)s+=l.size;n.textContent=(t?"Файлов — ":"Files — ")+i.length+" · "+(s/1048576).toFixed(2)+(t?" МиБ":" MiB")},o=()=>queueMicrotask(r),a=e.form;return e.after(n),e.addEventListener("change",r),a?.addEventListener("reset",o),r(),()=>{e.removeEventListener("change",r),a?.removeEventListener("reset",o),n.remove()}}function H0(){const e=()=>{};if(!["upld.e-hentai.org","upld.exhentai.org"].includes(location.hostname))return e;const t=location.pathname.match(/^\/(?:upld\/)?(manage|managefolders|managegallery)\/?$/)?.[1],n=document.body;if(!t||!n||n.hasAttribute("data-ehx-upload"))return e;n.dataset.ehxUpload=t;const r=De()==="ru",o=[];for(const i of n.querySelectorAll("#lb a[href]"))i.pathname!==location.pathname||i.search!==location.search||(i.setAttribute("data-ehx-upload-current",""),o.push(()=>i.removeAttribute("data-ehx-upload-current")));const a=document.getElementById("m");if(t==="manage"&&a&&o.push(D0(a,r)),t==="managegallery"){o.push(Fp(document.querySelector("#uploadform #ulcomment")));const i=document.querySelector("form#uploadform");i&&o.push(O0(i,r));const s=i?.querySelector('input[type="file"]#uploadfiles');s?.form&&o.push(B0(s,r),q0(s,r))}return()=>{for(const i of o)i();n.removeAttribute("data-ehx-upload")}}const U0={"/":"M3 3h7v7H3zM14 3h7v7h-7zM3 14h7v7H3zM14 14h7v7h-7z","/popular":"M12 22C2 22 2 11 8 7q0 4 2 4 4-4 2-9 10 6 8 14-1 6-8 6Z","/torrents.php":"M12 3v12m-5-5 5 5 5-5M3 16v5h18v-5","/favorites.php":"M12 21 4 13C-2 6 7 0 12 7c5-7 14-1 8 6Z","/mytags":"M3 3h9l10 10-9 9L3 12ZM8 7a1 1 0 1 0 0 2 1 1 0 1 0 0-2","/home.php":"M2 11 12 2l10 9M5 9v12h5v-7h4v7h5V9","/toplist.php":"M3 21V10h6v11m0 0V3h6v18m0 0v-7h6v7H3","/bounty.php":"M6 3h12v5a6 6 0 1 1-12 0ZM6 5H2q0 7 5 7m11-7h4q0 7-5 7m-5 2v6m-5 1h10","/news.php":"M5 3h16v16q0 2-2 2H5q-3 0-3-3V8h3Zm4 5h8M9 12h8m-8 4h5",upload:"M12 16V3M7 8l5-5 5 5M3 16v5h18v-5",switch:"M3 7h17l-4-4m5 14H4l4 4",forum:"M3 4h18v13H9l-6 4ZM7 9h10M7 13h6",wiki:"M12 6Q8 3 2 5v15q5-2 10 0 5-2 10 0V5q-6-2-10 1v14",game:"M3 3l5 1 12 15M21 3l-5 1L4 19M3 14l6 6m6 0 6-6M3 21l3-3m12 0 3 3",tor:"M12 2 3 6v5q0 7 9 11 9-4 9-11V6Z"};function F0(e){const t=e.hostname,n=t.includes(".onion")?"tor":t.startsWith("forums.")?"forum":t.includes("ehwiki")?"wiki":t.includes("hentaiverse")?"game":t.startsWith("upld.")||e.pathname.startsWith("/upld/")?"upload":e.closest("[data-ehx-nav]")?"switch":e.pathname;if(n==="/watched"||n==="/uconfig.php")return Ud(n==="/watched"?"eye":"settings","ehx-nav-icon");const r=U0[n];return r?mi(r,"ehx-nav-icon"):null}function mi(e,t){const n=document.createElementNS("http://www.w3.org/2000/svg","svg");n.setAttribute("viewBox","0 0 24 24"),n.setAttribute("aria-hidden","true"),n.classList.add(t);const r=document.createElementNS(n.namespaceURI,"path");return r.setAttribute("d",e),n.append(r),n}function j0(){const e=document.getElementById("nb");if(!e)return()=>{};const t=[];function n(){for(const o of e.querySelectorAll("a[href]")){if(o.querySelector(".ehx-nav-icon"))continue;const a=F0(o);if(!a)continue;const i=o.getAttribute("title"),s=o.textContent?.trim()||i;if(!s)continue;const l=o.getAttribute("aria-label");i||(o.title=s),l||o.setAttribute("aria-label",s),o.prepend(a),t.push(()=>{a.remove(),i||o.removeAttribute("title"),l||o.removeAttribute("aria-label")})}}n();const r=new MutationObserver(n);return r.observe(e,{childList:!0}),()=>{r.disconnect(),t.forEach(o=>o())}}const jo="ehx.hv.encounter",Ml="ehx.hv.nextCheck",fi="ehx:encounter",jp=30*6e4,Wp="https://e-hentai.org/news.php";function Kp(e){try{const t=new URL(e,"https://e-hentai.org/");if(t.origin==="https://hentaiverse.org"&&!t.username&&!t.password)return t.href}catch{}return""}function Vp(e){const t=Kp(e.querySelector("a[href]")?.getAttribute("href")??"");if(!t)return"";const n=Date.now()+jp;return Mr(jo,{href:t,expires:n}),Mr(Ml,n),window.dispatchEvent(new Event(fi)),t}function $l(e){if(!e.includes("eventpane"))return;const t=document.createElement("template");t.innerHTML=e;const n=t.content.querySelector("#eventpane");n&&Vp(n)}function Nl(e){za(jo,null)?.href===e&&(Mr(jo,null),window.dispatchEvent(new Event(fi)))}function W0(e){const t=()=>{};if(!["exhentai.org","e-hentai.org"].includes(location.hostname))return t;const n=document.querySelector("body > #eventpane");if(n){const c=Vp(n),u=n.querySelector("a");if(!c||!u)return t;const d=p=>{p.button!==2&&Nl(c)};return u.addEventListener("click",d),u.addEventListener("auxclick",d),()=>{u.removeEventListener("click",d),u.removeEventListener("auxclick",d)}}if(location.hostname!=="exhentai.org")return t;let r,o;function a(){if(!r?.isConnected)return;const c=document.querySelector("dialog.ehx-portal[open] > header")??document.querySelector("body > #nb");c&&r.previousElementSibling!==c&&c.after(r)}function i(){const c=za(jo,null);if(c&&c.expires>Date.now()&&r?.isConnected&&r.querySelector("a")?.href===c.href||(clearTimeout(o),r?.remove(),!c))return;const u=c.expires-Date.now(),d=Kp(c.href);if(!d||!(u>0&&u<=jp)){Mr(jo,null);return}const p=document.querySelector("body > #nb");if(!p||document.querySelector("#eventpane"))return;const h=De()==="ru";r=document.createElement("div"),r.id="eventpane",r.setAttribute("role","status");const x=document.createElement("div");x.textContent=h?"Вы встретили монстра!":"You have encountered a monster!";const b=document.createElement("div"),f=document.createElement("a");f.href=d,f.target="_blank",f.rel="noopener noreferrer",f.textContent=h?"В бой в HentaiVerse ↗":"Fight in the HentaiVerse ↗",f.addEventListener("click",()=>Nl(d)),f.addEventListener("auxclick",y=>{y.button===1&&Nl(d)}),b.append(f),r.append(x,b),p.after(r),a(),o=window.setTimeout(i,u)}let s=!0;function l(){document.hidden||(i(),!(!e||!s)&&(s=!1,!(r?.isConnected||za(Ml,0)>Date.now())&&(Mr(Ml,Date.now()+5*6e4),tt({url:Wp,priority:1,timeout:12e3,redirect:"error"}).then(c=>{c.status===200&&(!c.finalUrl||c.finalUrl===Wp)&&$l(c.text)}).catch(t))))}return window.addEventListener(fi,i),document.addEventListener("toggle",a,!0),window.addEventListener("focus",i),document.addEventListener("visibilitychange",l),l(),()=>{window.removeEventListener(fi,i),document.removeEventListener("toggle",a,!0),window.removeEventListener("focus",i),document.removeEventListener("visibilitychange",l),clearTimeout(o),r?.remove()}}function K0(e){const t=o=>Element.prototype.getAttribute.call(e,o);if(e.localName!=="form"||t("action")!==""||t("method")?.toUpperCase()!=="POST"||t("enctype")?.toLowerCase()!=="multipart/form-data")return!1;const n=new Set(["btitle:text","btext:textarea","bimage:file","reward_cred:text","reward_hath:text","btype:radio:0","btype:radio:1","btype:radio:2","minrank:radio:0","minrank:radio:1","minrank:radio:2","minrank:radio:3","minrank:radio:4","acceptable_1:checkbox:on","acceptable_4:checkbox:on","acceptable_8:checkbox:on","acceptable_16:checkbox:on","submit:submit:Post Bounty"]),r=Element.prototype.querySelectorAll.call(e,"input,textarea,button,select");for(const o of r){if(o.matches(":disabled,[disabled],[form],[formaction],[formenctype],[formmethod],[multiple]"))return!1;const a=o.getAttribute("name"),i=o.localName==="input"?(o.getAttribute("type")||"text").toLowerCase():o.localName==="button"?"submit":o.localName,s=o.getAttribute("value")??(i==="checkbox"?"on":""),l=["checkbox","radio","submit"].includes(i)?":"+s:"";if(!n.delete(a+":"+i+l))return!1}return n.size===0}function V0(e,t){if(!K0(e))return null;const n=De()==="ru",r=document.createElement("div");r.className="ehx-bounty-post";function o(A,E,L=!1){const M=document.createElement("label");return L&&(M.className="ehx-bounty-wide"),M.append(A,E),r.append(M),E}function a(A,E){const L=o(A,document.createElement("select"));return E.forEach((M,q)=>L.add(new Option(M,String(q)))),L}function i(A){const E=o(A,document.createElement("input"));return E.inputMode="numeric",E.maxLength=10,E.placeholder="0",E.autocomplete="off",E}const s=o(n?"Название":"Title",document.createElement("input"),!0);s.maxLength=80,s.required=!0;const l=o(n?"Описание":"Description",document.createElement("textarea"),!0);l.rows=5,l.required=!0;const c=a(n?"Тип задания":"Bounty type",n?["Обычное","Перевод","Редактирование"]:["Standard","Translation","Editing"]),u=a(n?"Минимальный ранг":"Minimum rank",[n?"Без ранга":"Unranked","C","B","A","S"]),d=i(n?"Кредиты":"Credits"),p=i("Hath"),h=document.createElement("small");h.textContent=n?"Минимальная награда — 25 000 кредитов или 5 Hath.":"Minimum reward — 25,000 Credits or 5 Hath.",r.append(h);const x=o(n?"Изображение JPG или PNG (необязательно)":"JPG or PNG image (optional)",document.createElement("input"),!0);x.type="file",x.accept="image/jpeg,image/png,.jpg,.jpeg,.png";const b=document.createElement("fieldset"),f=document.createElement("legend");f.textContent=n?"Как передать результат":"Accepted delivery methods",b.append(f);const k=[["acceptable_1",n?"Галереи":"Galleries"],["acceptable_4",n?"Файлообменник":"File locker"],["acceptable_8","BitTorrent"],["acceptable_16",n?"Другое":"Other"]].map(([A,E])=>{const L=document.createElement("input");L.type="checkbox",L.checked=A==="acceptable_1";const M=document.createElement("label");return M.append(L,E),b.append(M),{key:A,box:L}}),v=document.createElement("span");v.setAttribute("role","alert");const g=document.createElement("button");g.type="button",g.textContent=n?"Опубликовать задание…":"Post bounty…";const w=document.createElement("div");w.append(v,g),r.append(b,w);function P(A,E){v.textContent=E,A.focus()}let C=!1;return g.addEventListener("click",A=>{if(!A.isTrusted||C||!r.isConnected)return;v.textContent="";const E=s.value.trim(),L=l.value.trim(),M=/[\p{Cc}\u2028\u2029\u202a-\u202e\u2066-\u2069]/u;if(!E||E.length>80||M.test(E))return P(s,n?"Введите название до 80 символов.":"Enter a title of up to 80 characters.");if(!L)return P(l,n?"Добавьте описание.":"Enter a description.");if(!/^[0-2]$/.test(c.value)||!/^[0-4]$/.test(u.value))return;const q=d.value.trim()||"0",D=p.value.trim()||"0",V=/^(0|[1-9]\d{0,9})$/;if(!V.test(q)||!V.test(D))return P(V.test(D)?d:p,n?"Укажите целые неотрицательные числа.":"Use non-negative whole numbers.");if(Number(q)<25e3&&Number(D)<5)return P(D==="0"?d:p,h.textContent);const U=k.filter(J=>J.box.checked);if(!U.length)return P(b.querySelector("input"),n?"Выберите способ передачи.":"Choose a delivery method.");const F=x.files?.[0];if(F&&(!F.size||M.test(F.name)||!/\.(jpe?g|png)$/i.test(F.name)||F.type&&!["image/jpeg","image/png"].includes(F.type)))return P(x,n?"Выберите файл JPG или PNG.":"Choose a JPG or PNG file.");const B=new FormData;B.set("btitle",E),B.set("btext",L),B.set("btype",c.value),B.set("minrank",u.value),B.set("reward_cred",q),B.set("reward_hath",D),F&&B.set("bimage",F);for(const{key:J}of U)B.set(J,"on");B.set("submit","Post Bounty");const G=[n?"Опубликовать задание на E-Hentai и выделить награду?":"Publish this bounty on E-Hentai and commit the reward?",(n?"Общая награда — ":"Total reward — ")+q+" Credits + "+D+" Hath",(n?"Название — ":"Title — ")+E,(n?"Файл — ":"File — ")+(F?.name??(n?"нет":"none"))];window.confirm(G.join(`
`))&&(C=!0,g.disabled=!0,t(B))}),r}const G0=[{path:"/home.php",fields:"",button:"reset_imagelimit",value:"Unlock Quota"},{path:"/home.php",fields:"",button:"reset_torrent_key",value:"Reset Torrent Key"},{path:"/bitcoin.php",fields:"",button:"create",value:"Create wallet"},{path:"/bitcoin.php",fields:"sendtomember",button:"send",value:"Send"},{path:"/bitcoin.php",fields:"donation_amount",button:"donate",value:"Apply Donation"},{path:"/bitcoin.php",fields:"aas_slotcount aas_slottype",button:"aas",value:"Purchase Slots"},{path:"/exchange.php",fields:"bid_count bid_price",button:"",value:"Buy"},{path:"/exchange.php",fields:"ask_count ask_price",button:"",value:"Sell"},{path:"/bounty.php",fields:"search t s",button:"",value:"Search"},{path:"/bounty.php",fields:"grant_cred grant_hath",button:"addreward",value:"Submit Additional Reward"},{path:"/bounty.php",fields:"ctext",button:"claimbounty",value:"Accept Bounty"},{path:"/bounty.php",fields:"ctext",button:"claimbounty",value:"Claim Bounty"}];function Y0(e){return[...e.searchParams].every(([t,n])=>t==="act"?["topt","tops","tope"].includes(n):["t","s","search","p","page"].includes(t))}function X0(e,t,n,r){let o;try{o=new URL(t,e)}catch{return null}const a=e.pathname==="/bounty.php"&&/^\?bid=[1-9]\d*$/.test(e.search),i=e.pathname==="/bounty.php"&&!a,s=e.pathname==="/exchange.php",l=e.pathname==="/bitcoin.php";if([e,o].some(d=>d.origin!=="https://e-hentai.org"||d.username||d.password||d.pathname!==e.pathname||(s?!/^\?t=(gp|hath)$/.test(d.search):l?!/^(?:\?coin=(?:BTC|BCH))?$/.test(d.search):i?!Y0(d):a?d.search!==e.search:d.search))||n.toUpperCase()!==(i?"GET":"POST")||!i&&o.search!==e.search)return null;o.hash="";const c=new Map(r.map(d=>[d.name,d]));if(c.size!==r.length)return null;if(i)for(const[d,p]of[["dc1","Search Bounties"],["dc2","Clear"]]){const h=c.get(d);h?.type==="button"&&h.value===p&&c.delete(d)}const u=c.get("actionkey");if(s&&(u?.type!=="hidden"||!/^[a-zA-Z0-9_-]{1,256}$/.test(u.value)))return null;for(const d of G0){if(d.path!==e.pathname||i!==(d.value==="Search"))continue;const p=d.fields?d.fields.split(" "):[];if(p.length+ +!!d.button+Number(s)!==c.size)continue;const h=c.get(d.button);if(d.button==="create"){if(h?.type!=="hidden"||h.value!=="")continue}else if(d.button&&(h?.type!=="submit"||h.value!==d.value))continue;if(!p.every(b=>c.get(b)?.type===(b==="ctext"?"textarea":["t","s","aas_slottype"].includes(b)?"select":"text")))continue;const x=r.some(b=>b.disabled);return{keys:p,disabled:x,title:d.value,serialize(b){if(x||b.length!==p.length)return null;const f=new URLSearchParams;s&&u&&f.set("actionkey",u.value);for(const[v,g]of p.entries()){let w=b[v]?.trim()??"";if(/[\p{Cc}\p{Cf}]/u.test(g==="ctext"?w.replace(/[\r\n]/g,""):w))return null;switch(g){case"ctext":if(w.length>1e4)return null;w=w.replace(/\r\n?|\n/g,`\r
`);break;case"grant_cred":case"grant_hath":if(w||="0",!/^(?:0|[1-9]\d{0,9})$/.test(w))return null;break;case"search":if(w.length>256)return null;break;case"s":case"t":if(!/^[\w-]{0,32}$/.test(w))return null;break;case"sendtomember":if(!w||w.length>64)return null;break;case"aas_slottype":if(!/^[1-6]$/.test(w))return null;break;default:if(!/^[1-9]\d{0,8}$/.test(w)||g==="bid_price"&&Number(w)<101||g==="ask_price"&&Number(w)<100)return null}f.set(g,w)}if(d.button==="addreward"&&f.get("grant_cred")==="0"&&f.get("grant_hath")==="0")return null;const y=new URL(o.href);if(i)return y.search=f.toString(),{url:y,method:"GET",title:d.value};d.button&&f.set(d.button,d.button==="create"?"1":d.value);const k={url:y,method:"POST",data:f.toString(),title:d.value};return s&&(k.totalCredits=(BigInt(b[0])*BigInt(b[1])).toString()),k}}}return null}function J0(e,t,n,r){const o=r.filter(s=>s.name==="claimbounty");if(o.length===2&&o[0].value===o[1].value)return[];const i=(o.length===2?o.map(s=>r.filter(l=>l.name!=="claimbounty"||l===s)):[r]).map(s=>X0(e,t,n,s));return i.every(s=>s!==null)?i:[]}function Z0(e,t,n){const r=y=>Element.prototype.getAttribute.call(e,y),o=Element.prototype.querySelectorAll.call(e,"input,select,button,textarea"),a=[],i=new Map;for(const y of o){const k=y.getAttribute("name")??"",v=["select","textarea"].includes(y.localName)?y.localName:(y.getAttribute("type")||(y.localName==="button"?"submit":"text")).toLowerCase();if(!(!k&&["button","reset","submit"].includes(v))){if(y.matches("[form],[formaction],[formmethod],[multiple]"))return null;a.push({name:k,type:v,value:y.getAttribute("value")??"",disabled:y.matches(":disabled,[disabled]")}),i.set(k,y)}}const s=J0(t,r("action")||"",r("method")||"GET",a),l=s[0];if(!l||l.title==="Create wallet"&&r("id")!=="form_create")return null;const c=De()==="ru",u=t.searchParams.get("t")==="gp"?"kGP":"Hath",d={grant_cred:c?"Кредиты":"Credits",grant_hath:"Hath",ctext:c?"Комментарий":"Comment",search:c?"Поиск":"Search",t:c?"Тип":"Type",s:c?"Статус":"Status",sendtomember:c?"Имя получателя":"Member name",donation_amount:c?"Сумма пожертвования":"Donation amount",aas_slotcount:c?"Количество слотов":"Slot count",aas_slottype:c?"Тип слота":"Slot type",bid_count:u,ask_count:u,bid_price:c?"Цена покупки ≥ 101":"Bid price ≥ 101",ask_price:c?"Цена продажи ≥ 100":"Ask price ≥ 100"},p={"Unlock Quota":c?"Разблокировать квоту":"Unlock Quota","Reset Torrent Key":c?"Сбросить ключ торрентов":"Reset Torrent Key","Create wallet":c?"Создать кошелёк":"Create wallet",Send:c?"Отправить":"Send","Apply Donation":c?"Применить пожертвование":"Apply Donation","Purchase Slots":c?"Купить слоты":"Purchase Slots",Buy:c?"Заявка на покупку "+u:"Buy order for "+u,Sell:c?"Заявка на продажу "+u:"Sell order for "+u,Search:c?"Найти":"Search","Accept Bounty":c?"Принять заказ":"Accept Bounty","Claim Bounty":c?"Запросить награду":"Claim Bounty","Submit Additional Reward":c?"Добавить награду":"Submit Additional Reward"},h=document.createElement("div");h.className="ehx-portal-form";const x=l.keys.map(y=>{const k=i.get(y),v=document.createElement("label");v.textContent=d[y]??y;const g=k.localName==="select"?document.createElement("select"):y==="ctext"?document.createElement("textarea"):document.createElement("input");if(g.disabled=s.every(w=>w.disabled),g instanceof HTMLSelectElement)for(const w of k.querySelectorAll("option:not([disabled])")){const P=document.createElement("option");P.value=w.getAttribute("value")??w.textContent.trim(),P.textContent=w.textContent.trim(),P.selected=w.hasAttribute("selected"),g.append(P)}else g instanceof HTMLTextAreaElement?(g.rows=3,g.maxLength=Math.min(1e4,Number(k.getAttribute("maxlength"))||1e4)):(g.autocomplete="off",(y==="grant_cred"||y==="grant_hath")&&(g.maxLength=10,g.placeholder="0"),y==="search"?g.value=k.getAttribute("value")??"":y!=="sendtomember"&&(g.inputMode="numeric"));return v.append(g),h.append(v),g});let b=!1;function f(y,k){if(!y.isTrusted||b||!h.isConnected)return;const v=k.serialize(x.map(g=>g.value));if(!v){window.alert(c?"Проверьте значения полей.":"Check the field values.");return}if(v.method==="POST"){const g=x.map((A,E)=>{const L=A instanceof HTMLSelectElement?A.selectedOptions[0]?.textContent:"";return d[k.keys[E]]+": "+A.value.trim()+(L?" — "+L:"")});v.title==="Reset Torrent Key"&&g.push(c?"Старый ключ торрентов станет недействительным.":"The old torrent key will become invalid.");const w=v.url.searchParams.get("bid");if(w&&g.unshift((c?"Заказ №":"Bounty #")+w),v.title==="Submit Additional Reward"){const A=new URLSearchParams(v.data);g.splice(1,2,(c?"Всего к списанию: ":"Total to debit: ")+A.get("grant_cred")+(c?" кредитов и ":" credits and ")+A.get("grant_hath")+" Hath")}const P=v.url.searchParams.get("coin");P&&g.unshift(P),v.totalCredits&&g.push((c?"Сумма сделки в кредитах: ":"Order total in credits: ")+v.totalCredits);const C=c?"Подтвердите действие в E-Hentai. Оно может быть необратимым и привести к списанию средств.":"Confirm this action on E-Hentai. It may be irreversible and incur charges.";if(!window.confirm([C,p[v.title],...g].join(`
`)))return;b=!0;for(const A of h.querySelectorAll("button"))A.disabled=!0}n(v)}for(const y of s){const k=document.createElement("button");k.type="button",k.textContent=p[y.title]??y.title,k.disabled=y.disabled,k.addEventListener("click",v=>f(v,y)),h.append(k)}if(l.title==="Search"){x[0]?.addEventListener("keydown",k=>{k instanceof KeyboardEvent&&!k.isComposing&&k.key==="Enter"&&(k.preventDefault(),f(k,l))});const y=document.createElement("button");y.type="button",y.textContent=c?"Очистить":"Clear",y.disabled=l.disabled,y.addEventListener("click",k=>{!k.isTrusted||l.disabled||!h.isConnected||n({url:new URL("/bounty.php",t),method:"GET",title:l.title})}),h.append(y)}return h}const Q0=new Set(["home","stats","hentaiathome","bitcoin","hathperks","exchange","logs","bounty","toplist","news"].map(e=>"/"+e+".php"));function Wo(e){return e.username||e.password?!1:e.origin==="https://upld.e-hentai.org"?e.pathname==="/bounty_post.php"&&!e.search:e.searchParams.has("act")?e.origin==="https://e-hentai.org"&&e.pathname==="/bounty.php"&&/^\?act=(tops|topt|tope)$/.test(e.search):e.origin==="https://e-hentai.org"&&!e.username&&!e.password&&Q0.has(e.pathname)&&[...e.searchParams.keys()].every(t=>/^(tl|p|page|start|end|t|type|period|bid|gid|uid|u|coin|filter|search|f_search|s|sort|order|date|year|month)$/.test(t))}const ey=new Set("div span p h1 h2 h3 h4 h5 h6 table thead tbody tr th td tfoot caption ul ol li b strong em i u s del strike small pre code br hr a blockquote label".split(" ")),ty=new Set("title meta base script style link iframe object embed svg math template noscript input button textarea select".split(" "));function ny(e,t,n){const r=document.createElement("template");r.innerHTML=e;const o=document.createDocumentFragment();function a(i,s){if(i.nodeType===Node.TEXT_NODE){if(i.parentElement?.closest("#lb")&&/^[\s\[\]]+$/.test(i.textContent??""))return;s.append(i.textContent??"");return}if(!(i instanceof Element)||ty.has(i.localName)||i.matches('#nb,#eventpane:has(a[href*="hentaiverse.org" i]),.dp,ins,[hidden],.ehx-auth')||t.pathname==="/news.php"&&i.id==="botm")return;if(i.localName==="form"&&n){const c=t.pathname==="/bounty_post.php"?V0(i,u=>n({url:t,method:"POST",data:u,title:"Post Bounty"})):Z0(i,t,n);if(c){s.append(c);return}}if(i.matches('a[onclick*="create_new_wallet"]'))return;if(i.matches("#graphs img")){const c=document.createElement("span"),u=Number.parseFloat(i.style.height);c.className="ehx-chart-bar",c.dataset.series=i.getAttribute("src")?.endsWith("/h.png")?"h":"v",c.style.setProperty("--bar-height",Math.max(0,Math.min(202,u||0))+"px"),s.append(c);return}const l=document.createElement(ey.has(i.localName)?i.localName:"div");t.pathname==="/bounty.php"&&/^(b|t|b1|b2|d|x|c|a|g|h)$/.test(i.id)&&(l.id=i.id),t.pathname==="/news.php"&&i instanceof HTMLSpanElement&&i.style.color==="rgb(255, 0, 0)"&&(l.dataset.ehxTone="bad"),i.id==="lb"&&(l.className="ehx-portal-links"),t.pathname==="/stats.php"&&i.matches("h1#gn")&&(l.className="ehx-report-title");for(const c of i.classList)/^(ptds|ptdd|std[bkv]|infot[av]?|dc|tdo|pso|tun|ttl|nd|ndinfo|nwo|nwi|nwu|dwarning|dinfo|sc[rbgo])$/.test(c)&&l.classList.add(c),/^(stuffbox|outer|homebox|c[12]|logbox|news\w*|it[gd]|gl\w+|ptt|ptb|b[lr]|ido|d[0-9])$/.test(c)&&l.classList.add(c);if(/^(nt|dlvl|s|torrentinfo|wouter|aouter|cwallet|fpm|txouter)$/.test(i.id)&&(l.id=i.id),t.pathname==="/hathperks.php"&&i.localName==="td"){const c=i.querySelector('input[name="purchase"]');c&&(l.dataset.ehxPerk=c.matches(":disabled")?"disabled":"enabled")}if(i.matches("#coinselector [data-selected]")&&l.setAttribute("data-selected","1"),i.matches("span[style]")){const c=i.style.color;(c==="red"||c==="green")&&(l.dataset.ehxTone=c==="red"?"bad":"good")}/^(newsouter|newsinner|hathstats|graphs|historytable|hct|tdon|coinselector|douter|bal|currate|adon|rateinfo)$/.test(i.id)&&(l.id=i.id);for(const c of["rowspan","colspan"]){const u=i.getAttribute(c);u&&/^\d{1,2}$/.test(u)&&l.setAttribute(c,u)}if(l instanceof HTMLAnchorElement&&i.hasAttribute("href"))try{const c=new URL(i.getAttribute("href"),t);c.pathname==="/exchange.php"&&["gp","hath"].includes(c.searchParams.get("type")??"")&&(c.search="?t="+c.searchParams.get("type")),c.protocol==="https:"&&!c.username&&!c.password&&(c.origin===t.origin&&(["/mytags","/uconfig.php","/torrents.php"].includes(c.pathname)||/^\/g\/\d+\/[a-z0-9]+\/?$/i.test(c.pathname))&&(c.hostname="exhentai.org"),l.href=c.href,i.closest("#lb")&&c.hostname==="exhentai.org"&&/^\/(mytags\/?|uconfig\.php)$/.test(c.pathname)&&(l.classList.add("ehx-new-tab"),l.title=De()==="ru"?"Открыть в новой вкладке ExHentai":"Open in a new ExHentai tab",l.setAttribute("aria-label",i.textContent.trim()+" — "+l.title)),(c.href===t.href||i.closest("#lb")&&c.pathname===t.pathname&&!c.search&&!t.searchParams.has("act"))&&l.setAttribute("aria-current","page"),l.target="_blank",l.rel="noopener noreferrer")}catch{}if(i.localName==="img"){const c=i.getAttribute("alt")?.trim();c&&s.append(c);return}for(const c of i.childNodes)a(c,l);s.append(l)}if(!r.content.querySelector("#nb,.stuffbox,.logbox,#newsouter"))throw Error("Unexpected page");for(const i of r.content.childNodes)a(i,o);for(const i of o.querySelectorAll("table:is(.ptt,.ptb) td")){const s=i.querySelector("a"),l=i.textContent.trim();if(i.classList.contains("ptds")&&(s??i).setAttribute("aria-current","page"),l!=="<"&&l!==">")continue;const c=l===">",u=s??i;u.textContent=c?"→":"←",u.setAttribute("aria-label",De()==="ru"?c?"Следующая страница":"Предыдущая страница":c?"Next page":"Previous page")}if(t.pathname==="/bitcoin.php"){const i=o.querySelector(".stuffbox > .ehx-portal-form"),s=o.querySelector("#cwallet");s&&i&&s.append(i)}return o}function ry(){const e=document.getElementById("nb");if(!e||!["exhentai.org","upld.exhentai.org"].includes(location.hostname))return()=>{};const t=De()==="ru",n=document.createElement("dialog");n.className="ehx-portal",n.setAttribute("aria-label","E-Hentai");const r=document.createElement("header"),o=document.createElement("button"),a=document.createElement("button"),i=document.createElement("button"),s=document.createElement("a"),l=document.createElement("strong"),c=document.createElement("section");c.setAttribute("aria-live","polite"),o.textContent=t?"← Назад":"← Back";for(const[v,g,w]of[[i,t?"Обновить":"Refresh","M20 11a8 8 0 1 0-2 6M20 4v7h-7"],[s,t?"Открыть оригинал в новой вкладке":"Open original in a new tab","M14 4h6v6M20 4 10 14M10 5H5v14h14v-5"],[a,t?"Закрыть":"Close","M6 6l12 12M18 6 6 18"]])v.title=g,v.setAttribute("aria-label",g),v.className="ehx-portal-action",v.append(mi(w,"ehx-action-icon"));s.target="_blank",s.rel="noopener noreferrer",r.append(o,l,i,s,a);const u=document.createElement("nav");u.className="ehx-portal-sections";for(const[v,g]of[["home",t?"Кабинет":"My Home"],["toplist",t?"Рейтинги":"Toplists"],["bounty",t?"Заказы":"Bounties"],["news",t?"Новости":"News"]]){const w=document.createElement("a");w.href="https://e-hentai.org/"+v+".php",w.textContent=g,u.append(w)}n.append(r,u,c);const d=[];function p(){const v=c.querySelector(".ehx-portal-links"),g=v?.querySelector('a[aria-current="page"]');if(!v||!g||v.scrollWidth<=v.clientWidth)return;const w=g.getBoundingClientRect();v.scrollLeft+=w.left-v.getBoundingClientRect().left+(w.width-v.clientWidth)/2}let h=0,x=new URL("https://e-hentai.org/home.php");i.onclick=()=>void y(x,l.textContent??"",void 0,!0);function b(){i.disabled=!1,h++,d.length=0,c.replaceChildren(),n.remove()}n.onclose=b,a.onclick=()=>n.close();function f(v,g){x=v;const w=v.pathname==="/bounty_post.php"?"/bounty.php":["/news.php","/toplist.php","/bounty.php"].includes(v.pathname)?v.pathname:"/home.php";n.dataset.page=v.pathname.slice(1,-4);for(const P of u.querySelectorAll("a"))P.pathname===w?P.setAttribute("aria-current","page"):P.removeAttribute("aria-current");s.href=v.href,l.textContent=v.pathname==="/bounty.php"&&v.searchParams.has("p")?t?"Заказы":"Bounties":g,o.hidden=!d.length,c.scrollTop=0}o.onclick=()=>{const v=d.pop();v&&(h++,i.disabled=!1,c.replaceChildren(v.body),f(v.url,v.title),p(),c.scrollTop=v.scroll)};async function y(v,g,w,P=!1){if(!Wo(v))return;const C=++h,A=P?c.scrollTop:0;if(w!==void 0&&(d.length=0),n.open&&!P&&!i.disabled){const E=document.createDocumentFragment(),L=c.scrollTop;E.append(...c.childNodes),d.push({url:x,title:l.textContent??"",body:E,scroll:L}),d.length>10&&d.shift()}else n.open||(document.body.append(n),n.showModal());c.textContent=t?"Загрузка…":"Loading…",f(v,g),i.disabled=!0;try{const E=await tt({url:v.href,kind:"page",priority:15,timeout:2e4,...w===void 0?{}:{method:"POST",data:w,redirect:"error",...typeof w=="string"?{headers:{"Content-Type":"application/x-www-form-urlencoded; charset=UTF-8"}}:{}}}),L=new URL(E.finalUrl||v.href);if(E.status!==200||!Wo(L))throw Error("Unavailable");if(L.pathname==="/news.php"&&$l(E.text),C!==h)return;f(L,g);const M=ny(E.text,L,q=>{if(!n.open||i.disabled||x.href!==L.href)return;const D=q.method==="POST";D&&(q.url.origin!==L.origin||q.url.pathname!==L.pathname||q.url.search!==L.search||!q.data)||y(q.url,g,D?q.data:void 0,D)});Bp(M,L),c.replaceChildren(M),p(),c.scrollTop=A}catch{if(C!==h)return;w!==void 0?c.textContent=t?"Нет подтверждения от сервера. Обновите страницу и проверьте результат перед повторной отправкой.":"No confirmation from the server. Refresh and verify the result before submitting again.":c.textContent=t?"Страница недоступна. Откройте оригинал и проверьте вход на E-Hentai.":"Page unavailable. Open the original and check your E-Hentai login."}finally{C===h&&(i.disabled=!1)}}function k(v){if(v.defaultPrevented||v.button||v.ctrlKey||v.shiftKey||v.altKey||v.metaKey)return;const g=v.target instanceof Element&&v.target.closest("a[href]");if(!g||g===s||g.matches(".ehx-perk-status a")||!Wo(new URL(g.href))||(v.preventDefault(),g.closest(".ptds,.ptdd")||i.disabled))return;const w=g.closest(".ptt,.ptb")?l.textContent:g.textContent?.trim();y(new URL(g.href),w||"E-Hentai")}return e.addEventListener("click",k),u.addEventListener("click",k),c.addEventListener("click",k),()=>{e.removeEventListener("click",k),u.removeEventListener("click",k),c.removeEventListener("click",k),b()}}const oy=new Set(["/","/doujinshi","/manga","/artistcg","/gamecg","/western","/non-h","/imageset","/cosplay","/asianporn","/misc"]),ay=["/watched","/popular","/torrents.php","/favorites.php","/home.php","/toplist.php","/bounty.php","/news.php","/uconfig.php","/upld/","/mytags"],iy=["/home.php","/stats.php","/hentaiathome.php","/bitcoin.php","/hathperks.php","/exchange.php","/logs.php"];function sy(e){const t=e.toLowerCase();return!!(oy.has(t)||t.startsWith("/tag/")||t.startsWith("/uploader/"))}function ly(e,t){const n=e.toLowerCase(),r=t.toLowerCase();if(sy(n))return r==="/";if(iy.some(o=>n.startsWith(o)))return r==="/home.php";for(const o of ay)if(n===o||n.startsWith(`${o}/`))return r===o||r.startsWith(`${o}/`);return!1}function cy(){const e=[],t=document.querySelectorAll("#nb a[href]"),n=window.location.hostname,r=window.location.pathname||"/";for(const o of t){let a;try{a=new URL(o.href,window.location.href)}catch{continue}if(a.hostname===n&&ly(r,a.pathname||"/")){e.push({el:o,prevActive:o.getAttribute("data-ehx-nav-active"),prevCurrent:o.getAttribute("aria-current")}),o.setAttribute("data-ehx-nav-active","1"),o.setAttribute("aria-current","page");break}}return()=>{for(const o of e)o.prevActive===null?o.el.removeAttribute("data-ehx-nav-active"):o.el.setAttribute("data-ehx-nav-active",o.prevActive),o.prevCurrent===null?o.el.removeAttribute("aria-current"):o.el.setAttribute("aria-current",o.prevCurrent)}}const dy="http://exhentai55ld2wyap5juskbm67czulomrouspdacjamjeloj7ugjbsad.onion",Gp="ehx:onion-origin";function uy(){const e=document.getElementById("nb"),t=document.querySelector("h1.ih"),n=t?.querySelector('a[href*=".onion"]');let r="",o=null,a=!1;if(n?.href){try{const l=new URL(n.href).origin;sessionStorage.setItem(Gp,l)}catch{}t&&(r=t.style.display,o=t.getAttribute("data-ehx-replaced"),t.setAttribute("data-ehx-replaced","1"),t.style.display="none",a=!0)}let i=null;const s=location.hostname.endsWith("exhentai.org");if(e&&s&&!e.querySelector('[data-ehx-tor-btn="1"]')){let l=dy;try{const u=sessionStorage.getItem(Gp);u&&u.includes(".onion")&&(l=u)}catch{}i=document.createElement("div"),i.setAttribute("data-ehx-tor-btn","1"),i.setAttribute("data-ehx-nav-ext","1");const c=document.createElement("a");c.href=`${l}${location.pathname}${location.search}`,c.textContent="TOR mirror",c.title="ExHentai Onion / TOR Mirror",c.target="_blank",c.rel="noopener noreferrer",i.appendChild(c),e.appendChild(i)}return()=>{i?.remove(),a&&t&&(o===null?t.removeAttribute("data-ehx-replaced"):t.setAttribute("data-ehx-replaced",o),t.style.display=r)}}function py(){const e=document.getElementById("nb"),t=document.getElementById("newsouter");if(!e||!t||!t.contains(e)||!t.parentNode)return()=>{};const n=e.parentNode,r=e.nextSibling;return t.parentNode.insertBefore(e,t),()=>{n&&(r&&r.parentNode===n?n.insertBefore(e,r):n.appendChild(e))}}function hy(){const e=document.getElementById("nb");if(!e)return()=>{};const t=[],n=location.hostname.toLowerCase(),r=n==="e-hentai.org"||n==="upld.e-hentai.org",o=n==="exhentai.org"||n==="upld.exhentai.org",a=new Set(Array.from(e.querySelectorAll("a[href]:not([data-ehx-nav] a)"),l=>l.origin+l.pathname.replace(/\/+$/,""))),i=l=>a.has(l.replace(/\/+$/,"")),s=(l,c,u)=>{const d=document.createElement("div");d.setAttribute("data-ehx-unified-nav","1"),u&&d.setAttribute("data-ehx-nav-ext","1");const p=document.createElement("a");return p.href=c,p.textContent=l,u&&(p.target="_blank",p.rel="noopener noreferrer"),d.appendChild(p),t.push(d),d};if(r){let c=e.querySelector('a[href*="/favorites.php"]')?.closest("#nb > div")??null;if(!i("https://e-hentai.org/uconfig.php")){const u=s("Settings","https://e-hentai.org/uconfig.php",!1);c&&c.parentNode===e?(c.after(u),c=u):(e.appendChild(u),c=u)}if(!i("https://e-hentai.org/mytags")){const u=s("My Tags","https://e-hentai.org/mytags",!1);c&&c.parentNode===e?c.after(u):e.appendChild(u)}}else if(o){const l=[["My Home","https://e-hentai.org/home.php"],["Toplists","https://e-hentai.org/toplist.php"],["Bounties","https://e-hentai.org/bounty.php"],["News","https://e-hentai.org/news.php"],["HentaiVerse","https://hentaiverse.org/"]];for(const[c,u]of l)i(u)||e.appendChild(s(c,u,!Wo(new URL(u))))}return()=>{for(const l of t)l.remove()}}function my(){const e=document.getElementById("nb");if(!e)return()=>{};const t=[],n=[],r=[],o=new Set,a=c=>{n.push({el:c,prev:c.getAttribute("data-ehx-nav-ext")}),c.setAttribute("data-ehx-nav-ext","1")},i=Array.from(e.children).filter(c=>c instanceof HTMLElement);for(const c of i){if(c.hasAttribute("data-ehx-nav-sep")){c.remove();continue}const u=c.querySelector("a[href]");if(!u)continue;const d=u.getAttribute("href")??"";try{const f=new URL(d,location.href),y=`${f.origin}${f.pathname.replace(/\/+$/,"")}${f.search}`.toLowerCase();if(o.has(y)){r.push({el:c,prev:c.getAttribute("data-ehx-replaced")}),c.setAttribute("data-ehx-replaced","1");continue}if(o.add(y),location.hostname.endsWith("exhentai.org")&&Wo(f))continue}catch{}const p=/(?:^|\/\/)upld\./i.test(d)||d.includes("/upld/"),h=/^https?:/i.test(d)&&(()=>{try{return new URL(d,location.href).hostname!==location.hostname}catch{return!1}})(),x=c.hasAttribute("data-ehx-tor-btn"),b=c.hasAttribute("data-ehx-nav");(p||h||x||b)&&(a(c),c.parentNode===e&&t.push({el:c,parent:e,next:c.nextSibling}))}const s=Array.from(e.children).filter(c=>c instanceof HTMLElement&&c.getAttribute("data-ehx-nav-ext")==="1"&&c.getAttribute("data-ehx-replaced")!=="1");if(s.length===0)return()=>{for(const c of r)c.prev===null?c.el.removeAttribute("data-ehx-replaced"):c.el.setAttribute("data-ehx-replaced",c.prev);for(const c of n)c.prev===null?c.el.removeAttribute("data-ehx-nav-ext"):c.el.setAttribute("data-ehx-nav-ext",c.prev)};const l=document.createElement("div");l.setAttribute("data-ehx-nav-sep","1"),l.setAttribute("aria-hidden","true"),i.some(c=>!c.hasAttribute("data-ehx-nav-ext")&&!c.hasAttribute("data-ehx-replaced")&&c.querySelector("a[href]"))&&e.appendChild(l);for(const c of s)e.appendChild(c);return()=>{l.remove();for(const c of r)c.prev===null?c.el.removeAttribute("data-ehx-replaced"):c.el.setAttribute("data-ehx-replaced",c.prev);for(let c=t.length-1;c>=0;c-=1){const u=t[c];u&&(u.next&&u.next.parentNode===u.parent?u.parent.insertBefore(u.el,u.next):u.parent.appendChild(u.el))}for(const c of n)c.prev===null?c.el.removeAttribute("data-ehx-nav-ext"):c.el.setAttribute("data-ehx-nav-ext",c.prev)}}function fy(){const e=[py(),hy(),cy(),uy(),my(),j0()];return()=>{for(const t of e.reverse())t()}}const zl=new Map,Il=new Map,Yp="core.favcats.v1",gi=["#71717a","#ef4444","#f97316","#eab308","#22c55e","#84cc16","#06b6d4","#3b82f6","#a855f7","#ec4899"];function Xp(){return kt()==="exhentai"?"https://exhentai.org/api.php":"https://api.e-hentai.org/api.php"}function yt(e){const t=e.match(/\/(?:g|mpv)\/(\d+)\/([a-f0-9]+)/i);if(!t||!t[1]||!t[2])return null;const n=Number.parseInt(t[1],10);if(!Number.isFinite(n)||n<=0)return null;const r=t[2].toLowerCase();return{gid:n,token:r,key:`${n}.${r}`}}function Jp(e){const t=e.match(/(-?\d+)px\s+(-?\d+)px/);if(!t||!t[1]||!t[2])return null;const n=Number.parseInt(t[1],10),r=Number.parseInt(t[2],10);if(!Number.isFinite(n)||!Number.isFinite(r))return null;const o=Math.abs(r)>=15?.5:0,a=5-Math.abs(n)/16-o;return Math.max(0,Math.min(5,Math.round(a*2)/2))}function Zp(e,t){return zl.get(`${e}.${t.toLowerCase()}`)??null}async function xi(e){const t=new Map,n=[],r=[];for(const a of e){const i=`${a.gid}.${a.token.toLowerCase()}`,s=zl.get(i);if(s){t.set(i,s);continue}const l=Il.get(i);if(l){n.push({key:i,promise:l});continue}r.some(([c])=>c===a.gid)||r.push([a.gid,a.token])}const o=Xp();for(let a=0;a<r.length;a+=25){const i=r.slice(a,a+25),s=tt({method:"POST",url:o,headers:{"Content-Type":"application/json"},data:JSON.stringify({method:"gdata",gidlist:i,namespace:1}),priority:4,kind:"api"}).then(l=>{const c=new Map;if(l.status<200||l.status>=300)return c;try{const u=JSON.parse(l.text);for(const d of u.gmetadata??[]){if(!d||d.error||typeof d.gid!="number")continue;const p=`${d.gid}.${(d.token||"").toLowerCase()}`;zl.set(p,d),c.set(p,d)}}catch{}return c}).finally(()=>{for(const[l,c]of i)Il.delete(`${l}.${c.toLowerCase()}`)});for(const[l,c]of i){const u=`${l}.${c.toLowerCase()}`,d=s.then(p=>p.get(u)??null);Il.set(u,d),n.push({key:u,promise:d})}}if(n.length>0){const a=await Promise.allSettled(n.map(i=>i.promise));for(let i=0;i<a.length;i+=1){const s=a[i],l=n[i];s?.status==="fulfilled"&&s.value&&l&&t.set(l.key,s.value)}}return t}async function gy(e){const t=await tt({method:"POST",url:Xp(),headers:{"Content-Type":"application/json"},data:JSON.stringify({method:"showpage",gid:e.gid,page:e.page,imgkey:e.imgkey,showkey:e.showkey}),priority:8,kind:"api"});if(t.status<200||t.status>=300)throw new Error(`showpage HTTP ${t.status}`);return JSON.parse(t.text)}async function xy(e){const n=`${location.origin}/gallerypopups.php?gid=${e.gid}&t=${encodeURIComponent(e.token)}&act=addfav`,r=new URLSearchParams({favcat:String(e.favcat),favnote:e.favnote??"",apply:e.favcat==="favdel"?"Apply Changes":"Add to Favorites",update:"1"}),o=await tt({method:"POST",url:n,headers:{"Content-Type":"application/x-www-form-urlencoded"},data:r.toString(),priority:12});return{ok:o.status>=200&&o.status<400,html:o.text}}function Rl(){const e=Array.from({length:10},(n,r)=>`Favorites ${r}`),t=$t(Yp,e);return!Array.isArray(t)||t.length!==10?e:t.map((n,r)=>typeof n=="string"&&n.trim()?n.trim():`Favorites ${r}`)}function Qp(e){e.length===10&&vt(Yp,e)}function eh(e=document){const t=Array.from(e.querySelectorAll(".ido > .nosel > .fp"));if(t.length>=10){const r=t.slice(0,10).map((o,a)=>{const i=o.querySelectorAll("div");return i[i.length-1]?.textContent?.trim()||`Favorites ${a}`});return Qp(r),r}const n=Array.from({length:10},(r,o)=>e.querySelector(`input[name="favorite_${o}"]`));if(n.every(Boolean)){const r=n.map((o,a)=>o?.value.trim()||`Favorites ${a}`);return Qp(r),r}return null}function Zr(e){return!e.blocks.length&&e.ocr.some(t=>t.lines.length>0)}async function by(e,t,n){const r=await t(e);if(e.sourceLang||!Zr(r))return r;const o=r.contentLanguage.trim();if(!/^(?:[a-z]{2}|fil)(?:-[a-z0-9]+)*$/i.test(o))return r;const a=i=>i.toLowerCase().split("-")[0];if(a(o)===a(e.targetLang)||n)return r;try{const i=await t({...e,sourceLang:o,ocrLang:e.ocrLang||o});return i.blocks.length?i:r}catch{return r}}const _y=.3,vy=3,th=1,nh=/^#[0-9a-f]{6}$/i,rh=(e,t,n)=>Math.min(n,Math.max(t,e));function yy(e){if(!e)return null;if(e.original)return{original:!0};const t={};if(typeof e.text=="string"&&(t.text=e.text.slice(0,2e3)),typeof e.scale=="number"&&Number.isFinite(e.scale)){const n=rh(e.scale,_y,vy);Math.abs(n-1)>.005&&(t.scale=Math.round(n*100)/100)}typeof e.color=="string"&&nh.test(e.color)&&(t.color=e.color.toLowerCase()),typeof e.outline=="string"&&nh.test(e.outline)&&(t.outline=e.outline.toLowerCase());for(const n of["dx","dy"]){const r=e[n];typeof r=="number"&&Number.isFinite(r)&&Math.abs(r)>5e-4&&(t[n]=Math.round(rh(r,-th,th)*1e4)/1e4)}return e.hidden&&(t.hidden=!0),Object.keys(t).length?t:null}function oh(e,t){if(!e||typeof e!="object")return;const n={};for(const[r,o]of Object.entries(e)){const a=Number(r);if(!Number.isInteger(a)||a<0||a>=t)continue;const i=yy(o);i&&(n[a]=i)}return Object.keys(n).length?n:void 0}const wy=e=>!!(e&&(e.text!==void 0||e.scale!==void 0||e.dx||e.dy));function Dl(e){if(!e)return"";const t=Object.keys(e).sort((n,r)=>Number(n)-Number(r));return t.length?`|e=${JSON.stringify(t.map(n=>[n,e[Number(n)]]))}`:""}function ky(e){let t=0;for(const n of e){t+=n.translation.length*2;for(const r of n.lines)t+=r.background?.bytes.byteLength??0}return t}const Rn=new Map,Dn=new Map;let On=0,bi=0;const Py={name:/^(thumb|tiny|small|medium|large|orig|original|\d{2,4}x\d{2,4}|\d{2,4})$/i,format:/^(jpe?g|png|webp|avif|gif|auto)$/i,fm:/^(jpe?g|png|webp|avif|gif|auto)$/i,q:/^\d+$/,quality:/^\d+$/,dpr:/^\d+(\.\d+)?$/,auto:/^[a-z,]+$/i};function Sy(e){if(!e||e.startsWith("data:")||e.startsWith("blob:"))return e;try{const t=new URL(e,document.baseURI);for(const[r,o]of[...t.searchParams])Py[r.toLowerCase()]?.test(o)&&t.searchParams.delete(r);t.hash="";const n=t.searchParams.toString();return`${t.origin}${t.pathname}${n?`?${n}`:""}`}catch{return e}}function ah(e,t){if(!e||!t||!(e.width>0&&e.height>0&&t.width>0&&t.height>0))return!0;const n=e.width/e.height/(t.width/t.height);return Math.abs(n-1)<=.02}function _i(e,t){const n=[Sy(e),t.targetLang,t.sourceLang,t.ocrLang];return t.tileLongImages==="off"&&n.push("untiled"),n.join("\0")}function ih(e){for(;On>e&&Rn.size+Dn.size>1;){let t=null,n=1/0;for(const[r,o]of Rn)o.used<n&&(n=o.used,t={map:"response",key:r});for(const[r,o]of Dn)o.used<n&&(n=o.used,t={map:"render",key:r});if(!t)break;t.map==="response"?(On-=Rn.get(t.key)?.bytes??0,Rn.delete(t.key)):(On-=Dn.get(t.key)?.blob.size??0,Dn.delete(t.key))}}function sh(e,t,n){if(t.cacheBytes<=0)return null;const r=Rn.get(e);return!r||!ah(r.size,n)?null:(r.used=++bi,r.result)}function lh(e,t,n,r){const o=n.cacheBytes;if(o<=0||Zr(t))return;const a=ky(t.blocks);if(a>o)return;const i=Rn.get(e);i&&(On-=i.bytes),Rn.set(e,{result:t,bytes:a,used:++bi,size:r}),On+=a,ih(o)}const Cy="\0",Ey=Object.keys({fontFamily:0,fontWeight:0,textColor:0,outlineColor:0,fillColor:0,drawBackground:0,patchPadding:0,maxCanvasSide:0,mangaMinPx:0,verticalText:0,minReadablePx:0,supersample:0,mangaMode:0,mangaBoxGrowth:0,outlineScale:0,eraseMode:0,hullPadding:0,reflowHorizontal:0,bubbleShape:0,fitToBox:0,keepMinSize:0,lineSpacing:0,textAlign:0}).sort();function Ay(e,t,n,r){const o=[e];for(const a of Ey)o.push(`${a}=${String(t[a])}`);return o.push(`w=${Math.round(n/50)}`),o.join(Cy)+Dl(r)}function Ly(e,t,n){if(t.cacheBytes<=0)return null;const r=Dn.get(e);return!r||!ah(r.size,n)?null:(r.used=++bi,r.blob)}function Ty(e,t,n,r){const o=n.cacheBytes;if(o<=0||t.size>o)return;const a=Dn.get(e);a&&(On-=a.blob.size),Dn.set(e,{blob:t,used:++bi,size:r}),On+=t.size,ih(o)}function My(){const e=$y();return Rn.clear(),Dn.clear(),On=0,e}const $y=()=>({entries:Rn.size+Dn.size,bytes:On});function ch(){throw new Error("No transport is installed: call setTransport() before translating")}const xe={AppliedFilter:{filterType:1,translate:3},AppliedFilter_Translate:{targetLanguage:1,sourceLanguage:2},AppliedFilters:{filter:1},CenterRotatedBox:{centerX:1,centerY:2,width:3,height:4,rotationZ:5},DeepGleamData:{translation:10},Geometry:{boundingBox:1},ImageData:{payload:1,imageMetadata:3},ImageMetadata:{width:1,height:2},ImagePayload:{imageBytes:1},LensOverlayClientContext:{platform:1,surface:2,localeContext:4,clientFilters:17,renderingContext:20},LensOverlayObjectsRequest:{requestContext:1,imageData:3},LensOverlayObjectsResponse:{text:3,deepGleams:4},LensOverlayRequestContext:{requestId:3,clientContext:4},LensOverlayRequestId:{uuid:1,sequenceId:2,imageSequenceId:3},LensOverlayServerError:{errorType:1},LensOverlayServerRequest:{objectsRequest:1},LensOverlayServerResponse:{error:1,objectsResponse:2},LocaleContext:{language:1,region:2,timeZone:3},RenderingContext:{renderingEnvironment:2},Text:{textLayout:1,contentLanguage:2},TextLayout:{paragraphs:1},TextLayout_Line:{words:1,geometry:2},TextLayout_Paragraph:{lines:2,geometry:3,writingDirection:4},TextLayout_Word:{plainText:2,textSeparator:3,geometry:4,type:5,formulaMetadata:6},TextLayout_Word_FormulaMetadata:{latex:1},TranslationData:{status:1,targetLanguage:2,sourceLanguage:3,translation:4,line:5,writingDirection:7,alignment:8},TranslationData_BackgroundImageData:{backgroundImage:1,verticalPadding:4,horizontalPadding:5},TranslationData_Line:{style:3,word:5,backgroundImageData:9},TranslationData_Line_Word:{start:1,end:2},TranslationData_Status:{code:1},TranslationData_TextStyle:{textColor:1,backgroundPrimaryColor:2}},Bn={Varint:0,Fixed64:1,Length:2,Fixed32:5};function Ko(e){if(typeof e=="number"&&!Number.isInteger(e))throw new RangeError(`${e} is not an integer, so it has no varint encoding`);let t=BigInt.asUintN(64,BigInt(e));const n=[];for(;t>127n;)n.push(Number(t&127n)|128),t>>=7n;return n.push(Number(t)),n}function dh(){const e=[],t={raw(n){return e.push(n),t},tag(n,r){return t.raw(Ko(n*8+r))},int(n,r){return r?t.tag(n,Bn.Varint).raw(Ko(r)):t},str(n,r){if(!r)return t;const o=new TextEncoder().encode(r);return t.tag(n,Bn.Length).raw(Ko(o.length)).raw(o)},bytes(n,r){return!r||!r.length?t:t.tag(n,Bn.Length).raw(Ko(r.length)).raw(r)},float(n,r){if(!r)return t;const o=new Uint8Array(4);return new DataView(o.buffer).setFloat32(0,r,!0),t.tag(n,Bn.Fixed32).raw(o)},sub(n,r){const o=dh();r(o);const a=o.finish();return a.length?t.tag(n,Bn.Length).raw(Ko(a.length)).raw(a):t},finish(){let n=0;for(const a of e)n+=a.length;const r=new Uint8Array(n);let o=0;for(const a of e)r.set(a,o),o+=a.length;return r}};return t}const uh=10;function Ol(e){const t=new DataView(e.buffer,e.byteOffset,e.byteLength),n={};let r=0;const o=()=>{let i=0n,s=0n;for(let l=0;l<uh;l+=1){const c=e[r++];if(c===void 0)throw new Error("Truncated protobuf varint");if(s|=BigInt(c&127)<<i,!(c&128))return s;i+=7n}throw new Error(`Malformed protobuf varint at byte ${r}: longer than ${uh} bytes`)},a=(i,s)=>{if(i<0||r+i>e.length)throw new Error(`Truncated protobuf ${s}: needs ${i} bytes at byte ${r}, ${e.length-r} left`)};for(;r<e.length;){const i=Number(o()),s=i>>3,l=i&7;let c;switch(l){case Bn.Varint:c=o();break;case Bn.Fixed64:a(8,"fixed64"),c=t.getFloat64(r,!0),r+=8;break;case Bn.Length:{const u=Number(o());a(u,"length-delimited field"),c=e.subarray(r,r+u),r+=u;break}case Bn.Fixed32:a(4,"fixed32"),c=t.getFloat32(r,!0),r+=4;break;default:throw new Error(`Unsupported protobuf wire type ${l} at byte ${r}`)}(n[s]??=[]).push(c)}return n}function ph(e,t){return e?.[t]?.[0]}function Ny(e,t){return e?.[t]??[]}function Bl(e,t){const n=ph(e,t);return n instanceof Uint8Array?n:null}function Lt(e,t){const n=Bl(e,t);return n?Ol(n):null}function br(e,t){return Ny(e,t).filter(n=>n instanceof Uint8Array).map(Ol)}function _r(e,t){const n=Bl(e,t);return n?new TextDecoder().decode(n):""}function St(e,t,n=0){const r=ph(e,t);return r===void 0||r instanceof Uint8Array?n:Number(r)}const hh=3,mh=4,zy=2,Iy=7,fh=14;function gh(){const e=BigInt(Math.floor(Math.random()*1073741824)),t=BigInt(Math.floor(Math.random()*4294967296));return e<<32n|t}function Ry(e,t,n){e.int(xe.LensOverlayClientContext.platform,hh),e.int(xe.LensOverlayClientContext.surface,mh),e.sub(xe.LensOverlayClientContext.localeContext,r=>r.str(xe.LocaleContext.language,t.ocrLang||t.targetLang).str(xe.LocaleContext.region,t.region).str(xe.LocaleContext.timeZone,t.timeZone)),e.sub(xe.LensOverlayClientContext.clientFilters,r=>r.sub(xe.AppliedFilters.filter,o=>{if(!n){o.int(xe.AppliedFilter.filterType,Iy);return}o.int(xe.AppliedFilter.filterType,zy),o.sub(xe.AppliedFilter.translate,a=>a.str(xe.AppliedFilter_Translate.targetLanguage,t.targetLang).str(xe.AppliedFilter_Translate.sourceLanguage,t.sourceLang))})),e.sub(xe.LensOverlayClientContext.renderingContext,r=>r.int(xe.RenderingContext.renderingEnvironment,fh))}function Dy(e,t){e.sub(xe.ImageData.payload,n=>n.bytes(xe.ImagePayload.imageBytes,t.imageBytes)),e.sub(xe.ImageData.imageMetadata,n=>n.int(xe.ImageMetadata.width,t.width).int(xe.ImageMetadata.height,t.height))}function Oy(e,t){return dh().sub(xe.LensOverlayServerRequest.objectsRequest,n=>{n.sub(xe.LensOverlayObjectsRequest.requestContext,r=>{r.sub(xe.LensOverlayRequestContext.requestId,o=>o.int(xe.LensOverlayRequestId.uuid,gh()).int(xe.LensOverlayRequestId.sequenceId,1).int(xe.LensOverlayRequestId.imageSequenceId,1)),r.sub(xe.LensOverlayRequestContext.clientContext,o=>Ry(o,t,!!t.targetLang))}),n.sub(xe.LensOverlayObjectsRequest.imageData,r=>Dy(r,e))}).finish()}const By=1,qy=1;function Vo(e){const t=Lt(e,xe.Geometry.boundingBox);return t?{cx:St(t,xe.CenterRotatedBox.centerX),cy:St(t,xe.CenterRotatedBox.centerY),w:St(t,xe.CenterRotatedBox.width),h:St(t,xe.CenterRotatedBox.height),angle:St(t,xe.CenterRotatedBox.rotationZ)*180/Math.PI}:null}function Hy(e){const t={text:_r(e,xe.TextLayout_Word.plainText),separator:_r(e,xe.TextLayout_Word.textSeparator),geometry:Vo(Lt(e,xe.TextLayout_Word.geometry))};return St(e,xe.TextLayout_Word.type)===qy&&(t.type="FORMULA",t.latex=_r(Lt(e,xe.TextLayout_Word.formulaMetadata),xe.TextLayout_Word_FormulaMetadata.latex)),t}function xh(e){const t=Lt(Lt(e,xe.LensOverlayObjectsResponse.text),xe.Text.textLayout);return br(t,xe.TextLayout.paragraphs)}function Uy(e){return xh(e).map(t=>({writingDirection:St(t,xe.TextLayout_Paragraph.writingDirection),geometry:Vo(Lt(t,xe.TextLayout_Paragraph.geometry)),lines:br(t,xe.TextLayout_Paragraph.lines).map(n=>{const r=br(n,xe.TextLayout_Line.words).map(Hy);return{text:r.map(o=>o.text+o.separator).join("").trim(),words:r,geometry:Vo(Lt(n,xe.TextLayout_Line.geometry))}})}))}function Fy(e){const t=Lt(e,xe.TranslationData_Line.backgroundImageData);if(!t)return null;const n=Bl(t,xe.TranslationData_BackgroundImageData.backgroundImage);return n?{bytes:n,vPad:St(t,xe.TranslationData_BackgroundImageData.verticalPadding),hPad:St(t,xe.TranslationData_BackgroundImageData.horizontalPadding)}:null}function jy(e){const t=xh(e),n=br(e,xe.LensOverlayObjectsResponse.deepGleams),r=[];return t.forEach((o,a)=>{const i=n[a],s=i?Lt(i,xe.DeepGleamData.translation):null;if(!s||St(Lt(s,xe.TranslationData.status),xe.TranslationData_Status.code)!==By)return;const l=br(o,xe.TextLayout_Paragraph.lines),c=br(s,xe.TranslationData.line);if(l.length!==c.length)return;const u=c.map((d,p)=>{const h=Lt(d,xe.TranslationData_Line.style),x=l[p];return{words:br(d,xe.TranslationData_Line.word).map(b=>[St(b,xe.TranslationData_Line_Word.start),St(b,xe.TranslationData_Line_Word.end)]),textColor:St(h,xe.TranslationData_TextStyle.textColor),bgColor:St(h,xe.TranslationData_TextStyle.backgroundPrimaryColor),geometry:x?Vo(Lt(x,xe.TextLayout_Line.geometry)):null,background:Fy(d)}});r.push({translation:_r(s,xe.TranslationData.translation),geometry:Vo(Lt(o,xe.TextLayout_Paragraph.geometry)),sourceLang:_r(s,xe.TranslationData.sourceLanguage),targetLang:_r(s,xe.TranslationData.targetLanguage),writingDirection:St(s,xe.TranslationData.writingDirection),alignment:St(s,xe.TranslationData.alignment),lines:u})}),r}function Wy(e){const t=Ol(e),n=Lt(t,xe.LensOverlayServerResponse.error),r=n?St(n,xe.LensOverlayServerError.errorType):0;if(r)throw new Error(`Lens returned server error type ${r}`);const o=Lt(t,xe.LensOverlayServerResponse.objectsResponse);return o?{contentLanguage:_r(Lt(o,xe.LensOverlayObjectsResponse.text),xe.Text.contentLanguage),ocr:Uy(o),blocks:jy(o)}:{contentLanguage:"",ocr:[],blocks:[]}}const Ky=2,Vy=7;function bh(e,t,n,r){const o=!!r.targetLang,a=i=>Object.fromEntries(Object.entries(i).filter(([,s])=>s));return JSON.stringify({objectsRequest:{requestContext:{requestId:{uuid:gh().toString(),sequenceId:1,imageSequenceId:1},clientContext:{platform:hh,surface:mh,localeContext:a({language:r.ocrLang||r.targetLang,region:r.region,timeZone:r.timeZone}),clientFilters:{filter:[o?{filterType:Ky,translate:a({targetLanguage:r.targetLang,sourceLanguage:r.sourceLang})}:{filterType:Vy}]},renderingContext:{renderingEnvironment:fh}}},imageData:{payload:{imageBytes:e},imageMetadata:{width:t,height:n}}}})}function _h(e){let t="";for(let n=0;n<e.length;n+=32768)t+=String.fromCharCode(...e.subarray(n,n+32768));return btoa(t)}function Gy(e){const t=e.replace(/\s+/g,"").replace(/-/g,"+").replace(/_/g,"/"),n=atob(t),r=new Uint8Array(n.length);for(let o=0;o<n.length;o+=1)r[o]=n.charCodeAt(o);return r}function Yy(e){const t=e.subarray(0,256);if(!t.length)return!1;for(const n of t)if(!(n>=65&&n<=90||n>=97&&n<=122||n>=48&&n<=57||n===43||n===47||n===61||n===45||n===95||n===10||n===13))return!1;return!0}async function Xy(e,t,n,r,o){const a=await createImageBitmap(new Blob([e],{type:"image/jpeg"}));try{const i=Math.max(1,Math.round(t*r)),s=Math.max(1,Math.round(n*r)),l=document.createElement("canvas");l.width=i,l.height=s;const c=l.getContext("2d");if(!c)throw new Error("Could not get a 2d canvas context");c.drawImage(a,0,0,i,s);const u=await new Promise(d=>l.toBlob(d,"image/jpeg",o));if(!u)throw new Error("Could not encode the smaller picture");return{bytes:new Uint8Array(await u.arrayBuffer()),width:i,height:s}}finally{a.close()}}const Jy=[[1,.7],[1,.55],[.85,.55],[.72,.55],[.6,.5],[.5,.5],[.4,.45],[.3,.4]];function Zy(e,t,n){return{async build(r){const o=i=>({url:`${n}?%24alt=proto`,headers:{"Content-Type":"application/json","X-Goog-Api-Key":t.apiKey,"X-Goog-Encode-Response-If-Executable":"base64"},body:i}),a=bh(_h(e.imageBytes),e.width,e.height,t);if(r(a))return o(a);for(const[i,s]of Jy){const l=await Xy(e.imageBytes,e.width,e.height,i,s),c=bh(_h(l.bytes),l.width,l.height,t);if(r(c))return o(c)}throw new Error("The picture does not fit what this userscript host can send, even made small")},decode(r){return Yy(r)?Gy(new TextDecoder().decode(r)):r}}}const vh="https://lensfrontend-pa.googleapis.com/v1/crupload",Qy=3e4;async function yh(e,t){const n=await ch().post({url:vh,headers:{"Content-Type":"application/x-protobuf","X-Goog-Api-Key":t.apiKey},body:Oy(e,t),timeoutMs:t.timeoutMs,text:Zy(e,t,vh)});try{return Wy(n.bytes)}catch(r){throw new Error(`Could not parse the Lens response: ${r.message}`)}}async function ew(e){const t=ch();let n;try{n=await t.get(e,Qy,{...typeof location>"u"?{}:{referer:location.href}})}catch(r){const o=t.hint?.()??"";throw new Error(`Could not fetch the image (${r.message}).${o}`)}return new Blob([n.bytes],{type:n.contentType})}const tw=64;function nw(e,t,n,r,o=tw){if(t%o!==0||e.length<t*t*4||!(n>0)||!(r>0))return null;const a=t/o,i=new Float64Array(o*o);for(let c=0;c<t;c+=1){const u=Math.floor(c/a)*o;for(let d=0;d<t;d+=1){const p=(c*t+d)*4;i[u+Math.floor(d/a)]+=.299*e[p]+.587*e[p+1]+.114*e[p+2]}}const s=new Uint8Array(o*o),l=a*a;for(let c=0;c<s.length;c+=1)s[c]=Math.round(i[c]/l);return{gray:s,coarse:rw(s,o),aspect:n/r}}function rw(e,t){const n=t/8,r=[];for(let s=0;s<8;s+=1)for(let l=0;l<8;l+=1){let c=0;for(let u=0;u<n;u+=1)for(let d=0;d<n;d+=1)c+=e[(s*n+u)*t+l*n+d];r.push(c)}const o=r.reduce((s,l)=>s+l,0)/r.length;let a=0,i=0;for(let s=0;s<64;s+=1)r[s]<=o||(s<32?a|=1<<s:i|=1<<s-32);return[a>>>0,i>>>0]}const wh=e=>{let t=e>>>0,n=0;for(;t;)t&=t-1,n+=1;return n},ow=(e,t)=>wh(e[0]^t[0])+wh(e[1]^t[1]),aw=.02,iw=10,sw=24,lw=.01,cw=5;function dw(e,t){return Math.abs(e-t)<=aw*Math.max(e,t)}function kh(e,t){return dw(e.aspect,t.aspect)&&ow(e.coarse,t.coarse)<=iw}function uw(e,t){if(e.length!==t.length||!e.length)return{cells:1,mean:255};let n=0,r=0;for(let o=0;o<e.length;o+=1){const a=Math.abs(e[o]-t[o]);r+=a,a>sw&&(n+=1)}return{cells:n/e.length,mean:r/e.length}}function pw(e,t){if(!kh(e,t))return!1;const{cells:n,mean:r}=uw(e.gray,t.gray);return n<=lw&&r<=cw}const hw=.5,mw=(e,t)=>e>=hw*t,Go=12,fw=Go*16,gw=10,xw=.94,bw=24;function _w(e,t){const n=(r,o)=>Math.max(Go,Math.min(fw,Math.round(Go*r/Math.max(o,1e-9))));return e>=t?{w:n(e,t),h:Go}:{w:Go,h:n(t,e)}}function vw(e){const t=[];for(const n of e)for(const r of n.lines){const o=r.geometry;if(!o||!(o.w>0)||!(o.h>0))continue;const a=Math.max(0,o.cx-o.w/2),i=Math.max(0,o.cy-o.h/2),s=Math.min(1,o.cx+o.w/2)-a,l=Math.min(1,o.cy+o.h/2)-i;s>0&&l>0&&t.push({x:a,y:i,w:s,h:l})}return t.sort((n,r)=>r.w*r.h-n.w*n.h).slice(0,bw)}function yw(e,t){if(e.length!==t.length||!e.length)return-1;let n=0,r=0;for(let l=0;l<e.length;l+=1)n+=e[l],r+=t[l];n/=e.length,r/=t.length;let o=0,a=0,i=0;for(let l=0;l<e.length;l+=1){const c=e[l]-n,u=t[l]-r;o+=c*u,a+=c*c,i+=u*u}const s=16*e.length;return a<s&&i<s?Number.NaN:a<s||i<s?0:o/Math.sqrt(a*i)}function ww(e,t,n){let r=0;for(const[o,a]of e.entries()){const i=t[o];if(!i)return!1;if(Math.min(a.box.w*n.width,a.box.h*n.height)<gw)continue;const l=yw(a.gray,i);if(!Number.isNaN(l)){if(l<xw)return!1;r+=1}}return r>0}function ql(e,t,{maxArea:n,maxSide:r}){if(e*t<=n||e<=r&&t<=r)return{width:e,height:t};const o=Math.min(r/e,r/t);return{width:Math.max(1,Math.round(e*o)),height:Math.max(1,Math.round(t*o))}}function vi(e){return e instanceof HTMLImageElement?{width:e.naturalWidth,height:e.naturalHeight}:e instanceof HTMLVideoElement?{width:e.videoWidth,height:e.videoHeight}:{width:e.width,height:e.height}}function kw(e){{const t=e.element;return t.naturalWidth&&t.naturalHeight?t:null}}const vr=128;function Pw(e,t,n){const r=document.createElement("canvas");r.width=vr,r.height=vr;const o=r.getContext("2d",{willReadFrequently:!0});if(!o)return{hash:"",face:null};try{o.drawImage(e,0,0,vr,vr);const{data:a}=o.getImageData(0,0,vr,vr);let i=2166136261,s=16777619;for(let c=0;c<a.length;c+=1)i=Math.imul(i^a[c],16777619),s=Math.imul(s+a[c]+c,2246822507);const l=c=>(c>>>0).toString(36);return{hash:`${l(i)}.${l(s)}.${t}x${n}`,face:nw(a,vr,t,n)}}catch{return{hash:"",face:null}}}function Sw(e,t,n,r){const o=[],a=document.createElement("canvas"),i=a.getContext("2d",{willReadFrequently:!0});if(!i)return o;try{for(const s of r){const l=s.w*t,c=s.h*n,u=_w(l,c);a.width=u.w,a.height=u.h,i.imageSmoothingQuality="high",i.drawImage(e,s.x*t,s.y*n,l,c,0,0,u.w,u.h);const{data:d}=i.getImageData(0,0,u.w,u.h),p=new Uint8Array(u.w*u.h);for(let h=0;h<p.length;h+=1)p[h]=Math.round(.299*d[h*4]+.587*d[h*4+1]+.114*d[h*4+2]);o.push(p)}}catch{return[]}return o}async function Cw(e,t,n=()=>{}){const r=vi(e),{width:o,height:a}=ql(r.width,r.height,t),i=document.createElement("canvas");i.width=o,i.height=a;const s=i.getContext("2d");if(!s)throw new Error("Could not get a 2d canvas context");s.fillStyle="#ffffff",s.fillRect(0,0,o,a),s.drawImage(e,0,0,o,a);const l=await new Promise((c,u)=>{try{i.toBlob(c,"image/jpeg",t.jpegQuality)}catch(d){u(d)}});if(!l)throw new Error("Canvas is tainted");return{imageBytes:new Uint8Array(await l.arrayBuffer()),width:o,height:a,source:e,sourceWidth:r.width,sourceHeight:r.height,release:n}}async function Ew(e,t,n){const{width:r,height:o}=ql(t.width,t.height,n),a=document.createElement("canvas");a.width=r,a.height=o;const i=a.getContext("2d");if(!i)throw new Error("Could not get a 2d canvas context");i.fillStyle="#ffffff",i.fillRect(0,0,r,o),i.drawImage(e,t.x,t.y,t.width,t.height,0,0,r,o);const s=await new Promise((l,c)=>{try{a.toBlob(l,"image/jpeg",n.jpegQuality)}catch(u){c(u)}});if(!s)throw new Error("Canvas is tainted");return{bytes:new Uint8Array(await s.arrayBuffer()),width:r,height:o}}async function Aw(e){typeof e.decode=="function"&&await Promise.race([e.decode().catch(()=>{}),new Promise(t=>setTimeout(t,2e3))])}async function Ph(e){const t=await ew(e);try{const n=await createImageBitmap(t);return{source:n,width:n.width,height:n.height,release:()=>n.close()}}catch(n){const r=await Lw(t).catch(()=>null);if(!r)throw n;return{source:r.element,width:r.element.naturalWidth,height:r.element.naturalHeight,release:r.release}}}async function Lw(e){const t=URL.createObjectURL(e),n=new Image;n.src=t;try{await n.decode()}catch(r){throw URL.revokeObjectURL(t),r}if(!n.naturalWidth||!n.naturalHeight)throw URL.revokeObjectURL(t),new Error("The image has no size of its own");return{element:n,release:()=>URL.revokeObjectURL(t)}}function Tw(e){return new Promise((t,n)=>{const r=new Image;r.crossOrigin="anonymous",r.decoding="sync",r.onload=()=>t(r),r.onerror=()=>n(new Error("CORS load failed")),r.src=e})}function Sh(e){try{const t=document.createElement("canvas");t.width=1,t.height=1;const n=t.getContext("2d");return n?(n.drawImage(e,0,0,1,1),n.getImageData(0,0,1,1),!0):!1}catch{return!1}}async function Mw(e,t={}){if(t.bytes&&e.url)return Ph(e.url);const n=kw(e);if(n instanceof HTMLImageElement&&await Aw(n),n&&Sh(n)){const o=vi(n);return{source:n,...o,release:()=>{}}}const r=e.url;if(!r)throw new Error(n?"This element is drawn from another origin and cannot be read":"There is nothing to read from this element");try{const o=await Tw(r);if(Sh(o)){const a=vi(o);return{source:o,...a,release:()=>{}}}}catch{}return Ph(r)}const $w=.7,Nw=1.5,zw=4,Hl=.25,Ch=12;function Eh(e,t,n){if(n.tileLongImages==="off"||!(e>0&&t>0))return null;const{maxArea:r,maxSide:o}=n,a=Math.max(e,t),i=Math.min(e,t);if(e*t<=r||a<=o)return null;const s=o/a,l=Math.min(1,Math.sqrt(r/(e*t)));if(s>=$w*l)return null;const c=Math.min(o,Math.floor(r/i));let u=Math.round(Math.min(i*zw,Math.max(i*Nw,c)));if(u>=a)return null;let d=Math.ceil((a-u*Hl)/(u*(1-Hl)));if(d>Ch&&(d=Ch,u=Math.ceil(a/(d-(d-1)*Hl))),d<2)return null;const p=Array.from({length:d},(b,f)=>Math.round(f*(a-u)/(d-1))),h=t>=e,x=p.map((b,f)=>{const y=p[f-1],k=p[f+1],v=y===void 0?0:(b+y+u)/2,g=k===void 0?a:(k+b+u)/2;return h?{x:0,y:b,width:e,height:u,bandStart:v,bandEnd:g}:{x:b,y:0,width:u,height:t,bandStart:v,bandEnd:g}});return{width:e,height:t,vertical:h,tiles:x}}function Iw(e,t,n){return Eh(e,t,n)?".tiled":""}function Rw(e,t,n){return{cx:(t.x+e.cx*t.width)/n.width,cy:(t.y+e.cy*t.height)/n.height,w:e.w*t.width/n.width,h:e.h*t.height/n.height,angle:e.angle}}const Yo=(e,t,n)=>e?Rw(e,t,n):null;function Dw(e,t,n){return{contentLanguage:e.contentLanguage,ocr:e.ocr.map(r=>({...r,geometry:Yo(r.geometry,t,n),lines:r.lines.map(o=>({...o,geometry:Yo(o.geometry,t,n),words:o.words.map(a=>({...a,geometry:Yo(a.geometry,t,n)}))}))})),blocks:e.blocks.map(r=>({...r,geometry:Yo(r.geometry,t,n),lines:r.lines.map(o=>({...o,geometry:Yo(o.geometry,t,n)}))}))}}const Ah=Math.PI/180;function Ul(e,t){const n=e.w*t.width,r=e.h*t.height,o=Math.abs(Math.cos(e.angle*Ah)),a=Math.abs(Math.sin(e.angle*Ah)),i=(n*o+r*a)/2,s=(n*a+r*o)/2,l=e.cx*t.width,c=e.cy*t.height;return t.vertical?{a0:c-s,a1:c+s,c0:l-i,c1:l+i}:{a0:l-i,a1:l+i,c0:c-s,c1:c+s}}function Lh(e){const t=e[0];if(!t)return null;const n={...t};for(const r of e)n.a0=Math.min(n.a0,r.a0),n.a1=Math.max(n.a1,r.a1),n.c0=Math.min(n.c0,r.c0),n.c1=Math.max(n.c1,r.c1);return n}function Th(e,t){const n=[e.geometry,...e.lines.map(r=>r.geometry)];return Lh(n.flatMap(r=>r?[Ul(r,t)]:[]))}function Ow(e,t){const n=e.lines.flatMap(o=>o.geometry?[Math.min(o.geometry.w*t.width,o.geometry.h*t.height)]:[]).sort((o,a)=>o-a),r=n[Math.floor(n.length/2)]??0;return Math.max(4,r*1.5)}const Mh=(e,t)=>Math.max(0,t-e);function Bw(e,t){if(!e.extent||!t.extent)return null;const n=Mh(Math.max(e.extent.a0,t.extent.a0),Math.min(e.extent.a1,t.extent.a1)),r=Mh(Math.max(e.extent.c0,t.extent.c0),Math.min(e.extent.c1,t.extent.c1));if(n<=0||r<=0)return null;if(n*r>=.5*Math.min(e.area,t.area))return"same";const[o,a]=e.tile<t.tile?[e,t]:[t,e],i=o.cutEnd&&a.cutStart,s=Math.min(e.extent.c1-e.extent.c0,t.extent.c1-t.extent.c0);return i&&r>=.5*s?"pieces":null}function $h(e,t,n){const r=[];e.forEach((i,s)=>{const l=t.tiles[s];if(!l)return;const c=t.vertical?l.y:l.x,u=c+(t.vertical?l.height:l.width);i.forEach((d,p)=>{const h=Th(d,t),x=Ow(d,t),b=!!h&&s>0&&h.a0-c<=x,f=!!h&&s<t.tiles.length-1&&u-h.a1<=x,y=h?(h.a0+h.a1)/2:0,k=!h||y>=l.bandStart&&y<l.bandEnd;r.push({item:d,tile:s,index:p,extent:h,cutStart:b,cutEnd:f,rank:b||f?1:k?3:2,area:h?(h.a1-h.a0)*(h.c1-h.c0):0})})});const o=[...r].sort((i,s)=>s.rank-i.rank||s.area-i.area||i.tile-s.tile||i.index-s.index),a=[];for(const i of o){let s=i;for(const l of a){if(!s)break;if(l.tile===s.tile)continue;const c=Bw(s,l);if(!c)continue;const u=s.rank===1&&l.rank===1;if(c==="same"&&!u){s=null;break}const d=l.extent,p=[];s.item.lines.forEach((b,f)=>{if(!b.geometry)return;const y=Ul(b.geometry,t),k=(y.a0+y.a1)/2;(k<d.a0||k>d.a1)&&p.push(f)});const h=p.length?n(s.item,p):null;if(!h){s=null;break}const x=Th(h,t);s={...s,item:h,extent:x,area:x?(x.a1-x.a0)*(x.c1-x.c0):0}}s&&a.push(s)}return a.sort((i,s)=>i.tile-s.tile||i.index-s.index).map(i=>i.item)}function Nh(e,t,n){const r=e.geometry;if(!r||Math.abs(r.angle)>1)return r;const o=Lh(t.flatMap(c=>c.geometry?[Ul(c.geometry,n)]:[]));if(!o)return r;const[a,i,s,l]=n.vertical?[o.c0,o.c1,o.a0,o.a1]:[o.a0,o.a1,o.c0,o.c1];return{cx:(a+i)/2/n.width,cy:(s+l)/2/n.height,w:(i-a)/n.width,h:(l-s)/n.height,angle:0}}function qw(e,t,n){const r=t.flatMap(o=>e.lines[o]??[]);return{...e,lines:r,geometry:Nh(e,r,n)}}function Hw(e,t,n){const r=t.flatMap(s=>e.lines[s]??[]),o=r.flatMap(s=>s.words);if(!o.length)return null;const a=Math.min(...o.map(([s])=>s)),i=Math.max(...o.map(([,s])=>s));return{...e,translation:e.translation.slice(a,i),geometry:Nh(e,r,n),lines:r.map(s=>({...s,words:s.words.map(([l,c])=>[l-a,c-a])}))}}function Uw(e,t){const n=t.map((r,o)=>{const a=e.tiles[o];return a?Dw(r,a,e):{contentLanguage:"",ocr:[],blocks:[]}});return{contentLanguage:n.find(r=>r.contentLanguage)?.contentLanguage??"",ocr:$h(n.map(r=>r.ocr),e,(r,o)=>qw(r,o,e)),blocks:$h(n.map(r=>r.blocks),e,(r,o)=>Hw(r,o,e))}}const Fw=2;function jw(e){if(e?.name==="TimeoutError")return!1;const t=/\bHTTP (\d{3})\b/.exec(String(e?.message??""))?.[1];return t?t==="408"||t==="429"||!t.startsWith("4"):!0}async function Ww(e,t,n){const{width:r,height:o}=vi(e),a=Eh(r,o,t);if(!a){const p=await Cw(e,t);return by(t,h=>yh(p,h),n)}const i=a.tiles.length,s=new Array(i),l=async p=>{const h=a.tiles[p];if(!h)return;const x=async()=>{const b=await Ew(e,h,t);return yh({imageBytes:b.bytes,width:b.width,height:b.height},t)};try{try{s[p]=await x()}catch(b){if(!jw(b))throw b;s[p]=await x()}}catch(b){throw new Error(`part ${p+1} of ${i} of a long picture: ${b.message}`)}};await l(0);let c=1,u=null;const d=async()=>{for(;!u&&c<i;){const p=c;c+=1;try{await l(p)}catch(h){u??=h}}};if(await Promise.all(Array.from({length:Fw},d)),u)throw u;return Uw(a,s)}const zh={RightToLeft:1,TopToBottom:2},Fl={Left:0,Right:1,Center:2},qn=3,yi=150,jl=.02,Kw=new Set(["ar","bal","ckb","dv","fa","he","iw","ji","ks","ps","sd","ug","ur","yi"]),Ih=new Set(["ja","zh","ko","yue"]),Vw=Math.PI/180;let Wl;function Gw(){return Wl===void 0&&(Wl=typeof document>"u"?null:document.createElement("canvas").getContext("2d")),Wl}function wi(e,t,n=400){return n===400?`${e}px ${t}`:`${n} ${e}px ${t}`}const Kl=e=>e.split("-")[0]?.toLowerCase()??"";function Rh(e,t,n,r,o=yi,a=400){const i=Gw();if(!i)return qn;let s=qn,l=o;for(;s<=l;){const c=s+l>>1;i.font=wi(c,r,a);const u=i.measureText(e),d=u.fontBoundingBoxAscent+u.fontBoundingBoxDescent;u.width>=t||d>=n?l=c-1:s=c+1}return Math.max(qn,Math.min(s-1,o))}function Dh(e,t,n){let r="";return t.words.forEach(([o,a],i)=>{r+=e.slice(o,a);const s=t.words[i+1];s?r+=e.slice(a,s[0]):n?.words[0]&&(r+=e.slice(a,n.words[0][0]))}),r}function Xo(e,t,n,r=!1){const o=[];for(const a of t.split(`
`)){if(!a){o.push("");continue}const i=r?[...a]:a.split(/\s+/),s=r?"":" ";let l="";for(const c of i){const u=l?`${l}${s}${c}`:c;e(u)<=n||!l?l=u:(o.push(l),l=c)}l&&o.push(l)}return o}function Yw(e,t,n,r,o,a,i=!1,s=yi){let l=qn,c=s,u=[];for(;l<=c;){const p=l+c>>1;e(p);const h=Xo(t,r,o,i);h.reduce((b,f)=>Math.max(b,t(f)),0)>=o||h.length*n(p)>=a?c=p-1:(l=p+1,u=h)}const d=Math.max(qn,Math.min(l-1,s));return u.length||(e(d),u=Xo(t,r,o,i)),{size:d,lines:u}}function ir(e){const t=(e>>>24&255)/255;return`rgba(${e>>16&255}, ${e>>8&255}, ${e&255}, ${t})`}function Oh(e,t){return e.writingDirection!==zh.TopToBottom?!1:t==="keep"?!0:t==="horizontal"?!1:Ih.has(Kl(e.targetLang))}function Bh(e){return Ih.has(Kl(e.targetLang))}function yr(e){return e.writingDirection===zh.RightToLeft?!0:Kw.has(Kl(e.targetLang))}function qh(e,t,n="auto"){if(n!=="auto")return{left:"flex-start",center:"center",right:"flex-end"}[n];const o={[Fl.Left]:"flex-start",[Fl.Right]:"flex-end",[Fl.Center]:"center"}[e]??"center";return t&&o==="flex-start"?"flex-end":o}const Xw=[[4352,4607],[11904,12351],[12353,13311],[13312,19903],[19968,40959],[44032,55215],[63744,64255],[65040,65103],[65280,65376],[65504,65510]],Jw=e=>{const t=e.codePointAt(0)??0;return Xw.some(([n,r])=>t>=n&&t<=r)},Zw=new Set("、。，．"),Qw=new Set("ー〜～‐‑‒–—―－…‥（）｛｝〔〕［］【】「」『』〈〉《》");function Hh(e){const t=[];for(const n of e){let r=Jw(n);const o=t[t.length-1];/\s/.test(n)&&o&&(r=o[0]),o&&o[0]===r?o[1]+=n:t.push([r,n])}return t}function Uh(e,t,n){const r=e.angle*Vw,o=Math.abs(Math.cos(r)),a=Math.abs(Math.sin(r)),i=e.w*o+e.h*a,s=e.w*a+e.h*o,l=Math.min(1,t/i,n/s),c=e.w*l,u=e.h*l,d=(c*o+u*a)/2,p=(c*a+u*o)/2,h=(x,b,f)=>b*2>=f?f/2:Math.min(Math.max(x,b),f-b);return{cx:h(e.cx,d,t),cy:h(e.cy,p,n),w:c,h:u}}const Vl=(e,t,n)=>({left:(e.cx-e.w/2)*t,right:(e.cx+e.w/2)*t,top:(e.cy-e.h/2)*n,bottom:(e.cy+e.h/2)*n}),ki=2;function Gl(e,t,n,r,o){const a=(e.right-e.left)*(n-1)/2,i=(e.bottom-e.top)*(n-1)/2;let s=Math.max(0,e.left-a),l=Math.min(r,e.right+a),c=Math.max(0,e.top-i),u=Math.min(o,e.bottom+i);for(const d of t)d.bottom>e.top&&d.top<e.bottom&&(d.right<=e.left&&(s=Math.max(s,d.right+ki)),d.left>=e.right&&(l=Math.min(l,d.left-ki))),d.right>e.left&&d.left<e.right&&(d.bottom<=e.top&&(c=Math.max(c,d.bottom+ki)),d.top>=e.bottom&&(u=Math.min(u,d.top-ki)));return{left:Math.min(s,e.left),right:Math.max(l,e.right),top:Math.min(c,e.top),bottom:Math.max(u,e.bottom)}}function e1(e){return e===!0||e==="on"?"on":e===!1||e==="off"?"off":"auto"}const t1=3,n1=12,r1=2.5,o1=3.2,a1=4,i1=.15,Yl=e=>{const t=[...e].sort((n,r)=>n-r);return t[t.length>>1]??0};function s1(e,t,n=t1){if(e.length<Math.max(2,n))return!1;const r=t.right-t.left,o=t.bottom-t.top,a=e.length>=a1?o1:r1;if(!(r>0)||!(o>0)||r>a*o)return!1;const i=[...e].sort((u,d)=>u.top+u.bottom-(d.top+d.bottom));for(let u=1;u<i.length;u+=1){const d=i[u-1];if(i[u].top<(d.top+d.bottom)/2)return!1}const s=i.map(u=>(u.right-u.left)/Math.max(1,u.bottom-u.top));if(Yl(s)>n1)return!1;const l=i.map(u=>(u.left+u.right)/2),c=Yl(l);return l.every(u=>Math.abs(u-c)<=i1*r)}function Fh(e,t){return t>0&&e.some(n=>n<t)}function l1(e,t,n){if(e.length<2||e.length!==t.length||!Fh(t,n))return!1;const r=e.map((o,a)=>({cy:(o.top+o.bottom)/2,size:Math.max(t[a]??0,n)})).sort((o,a)=>o.cy-a.cy);for(let o=1;o<r.length;o+=1){const a=r[o-1],i=r[o];if(i.cy-a.cy<(a.size+i.size)/2)return!0}return!1}const c1=32,d1=.4,u1=.3,jh=(e,t,n)=>({x0:Math.max(0,Math.min(t,Math.floor(e.left))),y0:Math.max(0,Math.min(n,Math.floor(e.top))),x1:Math.max(0,Math.min(t,Math.ceil(e.right))),y1:Math.max(0,Math.min(n,Math.ceil(e.bottom)))});function p1(e,t,n,r,o=1/0){const{data:a,width:i,height:s}=e;if(i<1||s<1)return null;const l=t.map(S=>jh(S,i,s)).filter(S=>S.x1>S.x0&&S.y1>S.y0);if(!l.length)return null;const c=new Uint32Array(4096),u=S=>a[S]>>4<<8|a[S+1]>>4<<4|a[S+2]>>4;let d=0;for(const S of l)for(let z=S.y0;z<S.y1;z+=1)for(let N=S.x0;N<S.x1;N+=1){const W=u((z*i+N)*4);c[W]=c[W]+1,d+=1}let p=0;for(let S=1;S<c.length;S+=1)c[S]>c[p]&&(p=S);let h=0,x=0,b=0,f=0;for(const S of l)for(let z=S.y0;z<S.y1;z+=1)for(let N=S.x0;N<S.x1;N+=1){const W=(z*i+N)*4;u(W)===p&&(h+=a[W],x+=a[W+1],b+=a[W+2],f+=1)}if(!f)return null;h/=f,x/=f,b/=f;const y=new Uint8Array(i*s);for(let S=0,z=0;S<y.length;S+=1,z+=4)Math.max(Math.abs(a[z]-h),Math.abs(a[z+1]-x),Math.abs(a[z+2]-b))<=c1&&(y[S]=1);for(const S of n){const z=jh(S,i,s);for(let N=z.y0;N<z.y1;N+=1)y.fill(3,N*i+z.x0,N*i+z.x1)}const k=new Int32Array(i*s);let v=0,g=0;for(const S of l)for(let z=S.y0;z<S.y1;z+=1)for(let N=z*i+S.x0;N<z*i+S.x1;N+=1)y[N]===1&&(y[N]=2,k[v]=N,v+=1,g+=1);if(g<d*d1)return null;for(;v>0;){v-=1;const S=k[v],z=S%i;z>0&&y[S-1]===1&&(y[S-1]=2,k[v]=S-1,v+=1),z<i-1&&y[S+1]===1&&(y[S+1]=2,k[v]=S+1,v+=1),S>=i&&y[S-i]===1&&(y[S-i]=2,k[v]=S-i,v+=1),S+i<y.length&&y[S+i]===1&&(y[S+i]=2,k[v]=S+i,v+=1)}for(let S=0;S<s;S+=1)if(r.left&&y[S*i]===2||r.right&&y[S*i+i-1]===2)return null;for(let S=0;S<i;S+=1)if(r.top&&y[S]===2||r.bottom&&y[(s-1)*i+S]===2)return null;let w=s,P=0;const C=[];for(const S of l){for(let z=S.y0;z<S.y1;z+=1)y.fill(2,z*i+S.x0,z*i+S.x1);w=Math.min(w,S.y0),P=Math.max(P,S.y1),C.push(Math.min(S.x1-S.x0,S.y1-S.y0))}const A=Yl(C);for(let S=w;S<P;S+=1){let z=-1;for(let N=0;N<i;N+=1)if(y[S*i+N]===2){if(z>=0&&N-z>1&&N-z-1<=A){let W=!0;for(let $=z+1;$<N;$+=1)y[S*i+$]===3&&(W=!1);W&&y.fill(2,S*i+z+1,S*i+N)}z=N}}const E=new Int32Array(s).fill(-1),L=new Int32Array(s).fill(-1),M=[...l].sort((S,z)=>S.y0+S.y1-(z.y0+z.y1))[l.length>>1],q=Math.min(s-1,M.y0+M.y1>>1),D=Math.min(i-1,M.x0+M.x1>>1);let V=D,U=D+1;for(;V>0&&y[q*i+V-1]===2;)V-=1;for(;U<i&&y[q*i+U]===2;)U+=1;E[q]=V,L[q]=U;const F=(S,z,N)=>{let W=0,$=z;for(;$>0&&y[S*i+$]===2&&y[S*i+$-1]===2;)$-=1;for(;$<N;){if(y[S*i+$]!==2){$+=1;continue}let se=$;for(;se<i&&y[S*i+se]===2;)se+=1;const R=Math.min(se,N)-Math.max($,z);R>W&&(W=R,E[S]=$,L[S]=se),$=se}return W>0};let B=q,G=q+1;for(let S=q-1;S>=0&&F(S,E[S+1],L[S+1]);S-=1)B=S;for(let S=q+1;S<s&&F(S,E[S-1],L[S-1]);S+=1)G=S+1;let J=0;for(let S=B;S<G;S+=1)J=Math.max(J,L[S]-E[S]);const te=S=>L[S]-E[S]<J*u1;for(;B<w&&te(B);)B+=1;for(;G>P&&te(G-1);)G-=1;let de=0;for(let S=B;S<G;S+=1)de+=L[S]-E[S];return de>o?null:{width:i,height:s,top:B,bottom:G,left:E,right:L}}function h1(e,t,n,r,o){return{top:n+e.top*o,bottom:n+e.bottom*o,span(a,i){const s=Math.floor((a-n)/o),l=Math.ceil((i-n)/o);if(s<e.top||l>e.bottom||l<=s)return null;let c=-1/0,u=1/0;for(let d=s;d<l;d+=1)c=Math.max(c,e.left[d]),u=Math.min(u,e.right[d]);return u>c?[t+c*r,t+u*r]:null}}}function m1(e,t,n,r){return{top:t-r,bottom:t+r,span(o,a){const i=Math.max(Math.abs(o-t),Math.abs(a-t))/r;if(!(i<1)||!(n>0))return null;const s=n*Math.sqrt(1-i*i);return[e-s,e+s]}}}const f1=.25;function Wh(e,t,n,r,o){const a=r*o,i=r*f1,s=(n.top+n.bottom)/2,l=n.bottom-n.top;for(let c=1;c*a<=l&&c<=e.length;c+=1){const u=[];let d=0;const p=s-c*a/2;for(let h=0;h<c&&d<e.length;h+=1){const x=p+h*a+(a-r)/2,b=n.span(x-i,x+r+i);if(!b)break;const f=b[0]+i,y=b[1]-i,k=d;let v=0;for(;d<e.length;){const g=v+(d>k?t:0)+e[d];if(g>y-f)break;v=g,d+=1}if(d===k)break;u.push({from:k,to:d,left:f,right:y,y:x})}if(d>=e.length)return u}return null}function g1(e,t,n,r,o,a){const i=Wh(t.map(e),n?e(n):0,r,o,a);if(!i)return null;const s=[];for(const l of i){const c=t.slice(l.from,l.to).join(n);if(e(c)>l.right-l.left)return null;s.push({text:c,left:l.left,right:l.right,y:l.y})}return s}function x1(e,t,n,r,o,a=!1,i=yi){const s=n.trim().replace(/\s+/g," ");if(!s)return null;const l=a?[...s]:s.split(" "),c=a?"":" ",u=Math.max(qn,Math.floor(i));e(u);const d=l.map(t),p=c?t(c):0;for(let h=u;h>=qn;h-=1){const x=h/u;if(!Wh(d.map(f=>f*x),p*x,r,h,o))continue;e(h);const b=g1(t,l,c,r,h,o);if(b)return{size:h,lines:b}}return null}function b1(e,t,n){const r=e.cx*t,o=e.cy*n,a=e.w*t/2,i=e.h*n/2,s=e.angle*Math.PI/180,l=Math.cos(s),c=Math.sin(s);return[[-a,-i],[a,-i],[a,i],[-a,i]].map(([u,d])=>({x:r+u*l-d*c,y:o+u*c+d*l}))}const _1=(e,t,n)=>(t.x-e.x)*(n.y-e.y)-(t.y-e.y)*(n.x-e.x);function v1(e){if(e.length<3)return[...e];const t=[...e].sort((r,o)=>r.x-o.x||r.y-o.y),n=r=>{const o=[];for(const a of r){for(;o.length>=2;){const i=o[o.length-1],s=o[o.length-2];if(_1(s,i,a)>0)break;o.pop()}o.push(a)}return o.pop(),o};return[...n(t),...n([...t].reverse())]}function y1(e,t,n,r){if(t.length<3)return;e.save(),e.beginPath();const[o,...a]=t;e.moveTo(o.x,o.y);for(const i of a)e.lineTo(i.x,i.y);e.closePath(),e.fillStyle=n,r>0&&(e.strokeStyle=n,e.lineWidth=r*2,e.lineJoin="round",e.lineCap="round",e.stroke()),e.fill(),e.restore()}const Qr=Math.PI/180;function eo(e,t,n,r,o,a){o<=0||!a||(e.save(),e.strokeStyle=a,e.lineWidth=o*2,e.lineJoin="round",e.lineCap="round",e.miterLimit=2,e.strokeText(t,n,r),e.restore())}function w1({ctx:e},t,n,r,o,a,i,s){const l=o*1.16;let c=0;for(const[d,p]of Hh(t))c+=d?l*[...p].length:e.measureText(p).width;let u=(r-c)/2;e.textBaseline="top",e.textAlign="left";for(const[d,p]of Hh(t))if(d)for(const h of p){const x=e.measureText(h).width;if(Qw.has(h)){e.save(),e.translate(n/2,u+l/2),e.rotate(90*Qr),e.textAlign="center",e.textBaseline="middle",eo(e,h,0,0,i,s),e.fillStyle=a,e.fillText(h,0,0),e.restore(),u+=l;continue}const b=Zw.has(h),f=(n-x)/2+(b?x*.45:0),y=u-(b?l*.4:0);eo(e,h,f,y,i,s),e.fillStyle=a,e.fillText(h,f,y),u+=l}else{const h=e.measureText(p).width;e.save(),e.translate(n/2,u),e.rotate(90*Qr),eo(e,p,0,-o/2,i,s),e.fillStyle=a,e.fillText(p,0,-o/2),e.restore(),u+=h}}function k1(e,t,n,r){const o=t.geometry;if(!o||o.w<=0||o.h<=0)return;const{ctx:a,width:i,height:s,fontFamily:l,fontWeight:c}=e,u=Uh({cx:(r.left+r.right)/2,cy:(r.top+r.bottom)/2,w:r.right-r.left,h:r.bottom-r.top,angle:o.angle},i,s),d=u.w,p=u.h,h=t.lines[0];if(!h)return;const x=t.translation.trim();if(!x)return;a.save(),a.translate(u.cx,u.cy),a.rotate(o.angle*Qr),a.direction=yr(t)?"rtl":"ltr";const b=n.lineSpacing>0?n.lineSpacing:1.25,f=Bh(t),y=B=>a.measureText(B).width,k=B=>B.reduce((G,J)=>Math.max(G,y(J)),0),v=B=>{a.font=wi(B,l,c)},{size:g}=Yw(v,y,B=>B*b,x,d,p,f,e.maxFontPx),w=n.keepMinSize?Math.max(qn,e.minFontPx):qn;let P=Math.max(g,e.minFontPx);v(P);let C=Xo(y,x,d,f);const A=k(C);if(A>d&&P>w&&(P=Math.max(w,P*d/A),v(P),C=Xo(y,x,d,f)),n.fitToBox)for(let B=0;B<3;B+=1){const G=C.length*P*b;if(G<=p||P<=w)break;P=Math.max(w,P*p/G),v(P),C=Xo(y,x,d,f)}const E=P*b,L=Math.max(d,k(C)),M=C.length*E;(L>d||M>p)&&Vh(e,{w:L,h:M},{cx:u.cx,cy:u.cy,angle:o.angle,rtl:yr(t)}),a.textAlign="left",a.textBaseline="top";const q=n.textColor||ir(h.textColor),D=Math.max(0,Math.round(P*jl*2*n.outlineScale)),V=n.outlineColor||ir(h.bgColor),U=qh(t.alignment,yr(t),n.textAlign);let F=-M/2;for(const B of C){const G=a.measureText(B).width,J=U==="flex-start"?-L/2:U==="flex-end"?L/2-G:-G/2;eo(a,B,J,F,D,V),a.fillStyle=q,a.fillText(B,J,F),F+=E}a.restore()}const P1=1.5,S1=12e4,C1=.5,E1=1,A1=1.6;function L1(e,t,n,r,o,a,i){const s=Math.max(o.right-o.left,o.bottom-o.top)*P1;if(!(s>0))return null;const l=Gl(o,i,1e6,n,r),c={left:o.left-s>l.left,top:o.top-s>l.top,right:o.right+s<l.right,bottom:o.bottom+s<l.bottom},u=Math.floor(Math.max(l.left,o.left-s)/t),d=Math.floor(Math.max(l.top,o.top-s)/t),p=Math.ceil(Math.min(l.right,o.right+s)/t)-u,h=Math.ceil(Math.min(l.bottom,o.bottom+s)/t)-d;if(p<2||h<2)return null;const x=Math.min(1,Math.sqrt(S1/(p*h))),b=Math.max(1,Math.round(p*x)),f=Math.max(1,Math.round(h*x)),y=p/b*t,k=h/f*t,v=u*t,g=d*t;let w;try{const A=document.createElement("canvas");A.width=b,A.height=f;const E=A.getContext("2d",{willReadFrequently:!0});if(!E)return null;E.fillStyle="#ffffff",E.fillRect(0,0,b,f),E.imageSmoothingQuality="high",E.drawImage(e,u,d,p,h,0,0,b,f),w=E.getImageData(0,0,b,f)}catch{return null}const P=(A,E=0)=>({left:(A.left-E-v)/y,right:(A.right+E-v)/y,top:(A.top-E-g)/k,bottom:(A.bottom+E-g)/k}),C=p1(w,a.map(A=>P(A)),i.map(A=>P(A,2)),c,C1*n*r/(y*k));return C?{mask:C,x:v,y:g,scaleX:y,scaleY:k}:null}function Kh(e,t,n,r,o){const a=t.lines[0],i=t.translation.trim();if(!a||!i)return!1;const{ctx:s,fontFamily:l,fontWeight:c}=e,u=n.lineSpacing>0?n.lineSpacing:1.25,d=g=>s.measureText(g).width,p=g=>{s.font=wi(g,l,c)},h=t.lines.flatMap(g=>g.geometry?[Math.min(g.geometry.w*e.width,g.geometry.h*e.height)]:[]).sort((g,w)=>g-w),x=h[h.length>>1]??0,b=x>0?Math.min(e.maxFontPx,Math.max(x*A1,e.minFontPx)):e.maxFontPx;s.save(),s.translate(o.x,o.y),s.rotate(o.angle*Qr),s.direction=yr(t)?"rtl":"ltr";const f=x1(p,d,i,r,u,Bh(t),b);if(!f||f.size<e.minFontPx&&(!n.fitToBox||n.keepMinSize))return s.restore(),!1;s.textAlign="left",s.textBaseline="top";const y=n.textColor||ir(a.textColor),k=Math.max(0,Math.round(f.size*jl*2*n.outlineScale)),v=n.outlineColor||ir(a.bgColor);for(const g of f.lines){const w=d(g.text),P=n.textAlign==="left"?g.left:n.textAlign==="right"?g.right-w:(g.left+g.right-w)/2;eo(s,g.text,P,g.y,k,v),s.fillStyle=y,s.fillText(g.text,P,g.y)}return s.restore(),!0}function T1(e,t,n){const{ctx:r,width:o,height:a}=e,i=[];let s=1/0;for(const u of t.lines)u.geometry&&(i.push(...b1(u.geometry,o,a)),s=Math.min(s,u.geometry.w*o,u.geometry.h*a));if(i.length<3)return;const l=t.lines.find(u=>u.geometry)??t.lines[0];if(!l)return;const c=Number.isFinite(s)?s*n.hullPadding:0;y1(r,v1(i),n.fillColor||ir(l.bgColor),c)}function Vh(e,t,n){const r=n.angle*Qr,o=Math.abs(Math.cos(r)),a=Math.abs(Math.sin(r)),i=(t.w*o+t.h*a)/2,s=(t.w*a+t.h*o)/2,l=(h,x,b,f)=>x*2>=b?f?b-x-h:x-h:h-x<0?x-h:h+x>b?b-x-h:0,c=l(n.cx,i,e.width,n.rtl),u=l(n.cy,s,e.height,!1);if(c===0&&u===0)return;const d=Math.cos(r),p=Math.sin(r);e.ctx.translate(c*d+u*p,u*d-c*p)}const M1=8e6,$1=3e4,Pi=new Map;let Xl=0,Gh;async function N1(e){clearTimeout(Gh),Gh=setTimeout(()=>{Pi.clear(),Xl=0},$1);const t=Pi.get(e);if(t)return t;const n=await createImageBitmap(new Blob([e],{type:"image/webp"})),r=n.width*n.height;return!Pi.has(e)&&Xl+r<=M1&&(Pi.set(e,n),Xl+=r),n}async function Jl(e,t,n,r,o,a=!1,i=!1){const s=n.geometry;if(!s||s.w<=0||s.h<=0)return;const{ctx:l,width:c,height:u,fontFamily:d,fontWeight:p}=e,h=o.fillColor||ir(n.bgColor),x=s.w*c,b=s.h*u,f=s.cx*c,y=s.cy*u,k=o.drawBackground&&!i?n.background:null;if(l.save(),l.translate(f,y),l.rotate(s.angle*Qr),k){const g=k.hPad*b*o.patchPadding,w=k.vPad*b*o.patchPadding;try{const P=await N1(k.bytes);l.drawImage(P,-(x+g)/2,-(b+w)/2,x+g,b+w)}catch{l.fillStyle=h,l.fillRect(-x/2,-b/2,x,b)}}else o.drawBackground&&!i&&(l.fillStyle=h,l.fillRect(-x/2,-b/2,x,b));const v=a?"":Dh(t.translation,n,r);if(v.trim()){const g=Oh(t,o.verticalText),w=Rh(v,g?b:x,g?x:b,d,e.maxFontPx,p),P=Math.max(w,e.minFontPx);l.font=wi(P,d,p),l.direction=yr(t)?"rtl":"ltr";const C=o.textColor||ir(n.textColor),A=o.drawBackground,E=A&&o.outlineScale>0?Math.max(1,Math.round(P*jl*o.outlineScale)):0,L=A?o.outlineColor||ir(n.bgColor):null,M=P>w,q=l.measureText(v).width,D=M?Math.min(Math.max(x,q+P*.4),c):x,V=M?Math.min(Math.max(b,P*1.35),u):b;if(Vh(e,{w:D,h:V},{cx:f,cy:y,angle:s.angle,rtl:yr(t)}),M&&o.drawBackground&&!i&&(l.fillStyle=h,l.fillRect(-D/2,-V/2,D,V)),l.translate(-D/2,-V/2),g)w1(e,v,D,V,P,C,E,L);else{const U=qh(t.alignment,yr(t),o.textAlign),F=l.measureText(v).width,B=U==="flex-start"?0:U==="flex-end"?D-F:(D-F)/2;l.textAlign="left",l.textBaseline="middle",eo(l,v,B,V/2,E,L),l.fillStyle=C,l.fillText(v,B,V/2)}}l.restore()}async function z1(...e){const t=await Yh(...e),n=await new Promise(r=>t.toBlob(r,"image/png"));if(!n)throw new Error("Could not encode the translated image");return n}async function Yh(e,t,n,r,o,a=t,i){const s=Math.min(Math.max(1,Math.round(o.supersample)),Math.max(1,Math.floor(o.maxCanvasSide/Math.max(t,n)))),l=t*s,c=n*s,u=document.createElement("canvas");u.width=l,u.height=c;const d=u.getContext("2d");if(!d)throw new Error("Could not get a 2d canvas context");d.imageSmoothingQuality="high",d.drawImage(e,0,0,l,c);const p=o.fontFamily||"system-ui, -apple-system, sans-serif",h=l/Math.max(1,a),x=o.mangaMode?Math.max(o.minReadablePx,o.mangaMinPx):o.minReadablePx,b={ctx:d,width:l,height:c,fontFamily:p,fontWeight:o.fontWeight,minFontPx:x>0?x*h:0,maxFontPx:yi*s},f=r.map(g=>g.geometry?Vl(g.geometry,l,c):null),y=o.mangaMode?Math.max(1,o.mangaBoxGrowth):1,k=e1(o.reflowHorizontal),v=o;for(const[g,w]of r.entries()){const P=i?.[g];if(P?.original)continue;const C=P?.text!==void 0?{...w,translation:P.text}:w,A=P?.color||P?.outline?{...v,textColor:P.color||v.textColor,outlineColor:P.outline||v.outlineColor}:v,E=wy(P)&&!!C.geometry,L=C.writingDirection===2,M=!A.mangaMode&&Oh(C,A.verticalText),q=A.drawBackground&&(A.eraseMode==="hull"||A.mangaMode);if(q&&T1(b,C,A),P?.hidden){if(!q)for(const G of C.lines)await Jl(b,C,G,void 0,A,!0);continue}let D=E||!!C.geometry&&!M&&(L||k==="on"),V=A.mangaMode;const U=f[g],F=C.lines.flatMap(G=>G.geometry?[Vl(G.geometry,l,c)]:[]);if(!D&&!L&&k==="auto"&&U&&F.length>=2&&b.minFontPx>0){const G=[],J=[];for(const[te,de]of C.lines.entries()){if(!de.geometry)continue;const S=Dh(C.translation,de,C.lines[te+1]);J.push(Vl(de.geometry,l,c)),G.push(S.trim()?Rh(S,de.geometry.w*l,de.geometry.h*c,p,b.maxFontPx,A.fontWeight):b.minFontPx)}s1(F,U,A.mangaMode?2:void 0)?D=V=Fh(G,b.minFontPx):l1(J,G,b.minFontPx)&&(D=!0)}for(let G=0;G<C.lines.length;G+=1){const J=C.lines[G];J&&(D?q||await Jl(b,C,J,C.lines[G+1],A,!0):await Jl(b,C,J,C.lines[G+1],A,!1,q))}const B=E&&U&&(P?.scale!==void 0||P?.dx||P?.dy);if(B&&U){const G=(U.left+U.right)/2,J=(U.top+U.bottom)/2,te=P?.scale??1;d.save(),d.translate(G+(P?.dx??0)*l,J+(P?.dy??0)*c),d.scale(te,te),d.translate(-G,-J)}if(D&&U&&C.geometry){const G=f.filter((te,de)=>te!==null&&de!==g);let J=!1;if(A.bubbleShape){const te=C.geometry.angle,de=Math.abs(te)<=E1?L1(e,s,l,c,U,F,G):null;if(de){const S=h1(de.mask,de.x,de.y,de.scaleX,de.scaleY);J=Kh(b,C,A,S,{x:0,y:0,angle:0})}else if(V){const S=Gl(U,G,Math.max(y,Math.SQRT2),l,c),z=Uh({cx:(S.left+S.right)/2,cy:(S.top+S.bottom)/2,w:S.right-S.left,h:S.bottom-S.top,angle:te},l,c);J=Kh(b,C,A,m1(0,0,z.w/2,z.h/2),{x:z.cx,y:z.cy,angle:te})}}J||k1(b,C,A,Gl(U,G,y,l,c))}B&&d.restore()}return u}const I1="lens-translate",R1=3,Ot="responses",Bt="meta",xn="faces",D1=e=>e.gray.byteLength+e.marks.reduce((t,n)=>t+n.gray.byteLength+32,0);let Jo=null;function O1(){return Jo||(Jo=new Promise(e=>{let t;try{t=indexedDB.open(I1,R1)}catch{e(null);return}t.onupgradeneeded=n=>{const r=n.oldVersion,o=t.result;r<2&&(o.objectStoreNames.contains(Ot)&&o.deleteObjectStore(Ot),o.objectStoreNames.contains(Bt)&&o.deleteObjectStore(Bt)),o.objectStoreNames.contains(Ot)||o.createObjectStore(Ot,{keyPath:"key"}),o.objectStoreNames.contains(Bt)||o.createObjectStore(Bt,{keyPath:"key"}).createIndex("used","used"),o.objectStoreNames.contains(xn)||o.createObjectStore(xn,{keyPath:"key"})},t.onsuccess=()=>{const n=t.result;n.onversionchange=()=>{n.close(),Jo=null},e(n)},t.onerror=()=>e(null),t.onblocked=()=>e(null)}),Jo)}function sr(e,t,n){return O1().then(r=>new Promise(o=>{if(!r){o(!1);return}try{const a=r.transaction(t,e);a.oncomplete=()=>o(!0),a.onabort=()=>o(!1),a.onerror=()=>o(!1),n(a)}catch{o(!1)}}))}const Zl=e=>[e.targetLang,e.sourceLang,e.ocrLang].join("|"),Xh=(e,t)=>`${e}\0${Zl(t)}`;function B1(e){let t=0;for(const n of e.blocks){t+=n.translation.length*2;for(const r of n.lines)t+=r.background?.bytes.byteLength??0}return t}const q1=6e4,Zo=new Map;async function Ql(e){let t;return await sr("readonly",[Ot],n=>{const r=n.objectStore(Ot).get(e);r.onsuccess=()=>{t=r.result}}),t&&!Zr(t.result)?t:void 0}const ec=new WeakMap,Jh=(e,t)=>`${Zl(e)}\0${t}`;let lr=null,Zh=0;const H1=6e4;async function U1(){return(!lr||Date.now()-Zh>H1)&&(lr=(await tc()).filter(e=>e.near),Zh=Date.now()),lr}const F1=4;async function j1(e,t){const n=Jh(t,e.tag),r=(await U1()).filter(o=>o.near.ask===n&&mw(o.near.size,e.size)&&kh(e.face,o.near)).sort((o,a)=>a.near.size-o.near.size).slice(0,F1);for(const o of r){let a;if(await sr("readonly",[xn],l=>{const c=l.objectStore(xn).get(o.key);c.onsuccess=()=>{a=c.result}}),!a?.gray||!a.marks?.length||!pw(e.face,{gray:a.gray,coarse:o.near.coarse,aspect:o.near.aspect}))continue;const i=e.sample(a.marks.map(l=>l.box)),s=a.width*a.height<e.width*e.height?{width:a.width,height:a.height}:{width:e.width,height:e.height};if(ww(a.marks,i,s))return o.key}return null}async function W1(e,t,n){if(!e||!t.persistCache)return null;let r=Xh(e,t),o=await Ql(r);if(!o&&n){const s=await j1(n,t);s&&(r=s,o=await Ql(r))}if(!o)return null;const a=oh(o.result.edits,o.result.blocks?.length??0);if(a?o.result.edits=a:delete o.result.edits,o.result.ocrEdits){const s=o.result.ocrEdits;delete o.result.ocrEdits,o.result.ocr.forEach((l,c)=>{typeof s[c]=="string"&&((o.result.ocrEdits??={})[c]=s[c].slice(0,1e4))})}ec.set(o.result,r);const i=Date.now();if(i-(Zo.get(r)??0)>=q1){Zo.set(r,i);const s={key:r,used:i,bytes:o.bytes};sr("readwrite",[Bt],l=>{l.objectStore(Bt).put(s)})}return o.result}let Hn=null,Si=0;const K1=50;async function tc(){let e=[];return await sr("readonly",[Bt],t=>{const n=t.objectStore(Bt).getAll();n.onsuccess=()=>{e=n.result}}),e}const V1=e=>e.storeBytes??e.cacheBytes;async function G1(e,t,n,r){const o=V1(n);if(!e||!n.persistCache||o<=0||Zr(t))return;let a=null;if(r){const h=vw(t.ocr),x=h.length?r.sample(h):[];x.length===h.length&&h.length&&(a={key:"",gray:r.face.gray,width:r.width,height:r.height,marks:h.map((b,f)=>({box:b,gray:x[f]}))})}const i=B1(t)+(a?D1(a):0);if(i>o)return;const s=Xh(e,n),l=Date.now(),c={key:s,hash:e,languages:Zl(n),result:t,bytes:i};let u=i;const d={key:s,used:l,bytes:i};r&&a&&(d.near={ask:Jh(n,r.tag),aspect:r.face.aspect,coarse:r.face.coarse,size:r.size}),await sr("readwrite",[Ot,Bt,xn],h=>{const x=h.objectStore(Bt),b=x.get(s);b.onsuccess=()=>{u=i-(b.result?.bytes??0),h.objectStore(Ot).put(c),x.put(d),a?h.objectStore(xn).put({...a,key:s}):h.objectStore(xn).delete(s)}})&&(ec.set(t,s),lr&&(lr=[...lr.filter(h=>h.key!==s),...d.near?[d]:[]]),Zo.set(s,l),Si+=1,Si>=K1&&(Hn=null),Hn!==null&&(Hn+=u),await Y1(o))}async function Y1(e){if(Hn===null&&(Hn=(await tc()).reduce((r,o)=>r+o.bytes,0),Si=0),Hn<=e)return;let t=Hn;Hn=await sr("readwrite",[Ot,Bt,xn],r=>{const o=r.objectStore(Bt),a=r.objectStore(Ot),i=r.objectStore(xn),s=o.index("used").openCursor();s.onsuccess=()=>{const l=s.result;if(!l||t<=e)return;const c=l.value;t-=c.bytes,a.delete(c.key),i.delete(c.key),Zo.delete(c.key),l.delete(),l.continue()}})?t:null,lr=null}async function X1(e){const t=ec.get(e);if(!t)return!1;const n=await Ql(t);return n?(e.edits?n.result.edits=e.edits:delete n.result.edits,e.ocrEdits?n.result.ocrEdits=e.ocrEdits:delete n.result.ocrEdits,sr("readwrite",[Ot],r=>{r.objectStore(Ot).put(n)})):!1}async function J1(){await sr("readwrite",[Ot,Bt,xn],e=>{e.objectStore(Ot).clear(),e.objectStore(Bt).clear(),e.objectStore(xn).clear()}),Zo.clear(),lr=null,Hn=0,Si=0}async function Qh(){const e=await tc();return{entries:e.length,bytes:e.reduce((t,n)=>t+n.bytes,0)}}const Qo={left:"ArrowLeft",right:"ArrowRight",next:"Space",translate:"KeyT",autoScroll:"KeyA",vertical:"KeyV",horizontal:"KeyH",double:"KeyD"},Ci=Object.keys(Qo);function em(e){return/^(Key[A-Z]|Digit[2-9]|Space|Arrow(Left|Right|Up|Down)|Page(Up|Down))$/.test(e)&&!["KeyF","KeyR","KeyP"].includes(e)}function Z1(e){const t={...Qo};if(!e||typeof e!="object")return t;for(const r of Ci){const o=e[r];typeof o=="string"&&(o===""||em(o))&&(t[r]=o)}const n=Object.values(t).filter(Boolean);return new Set(n).size===n.length?t:{...Qo}}function Q1(e){return e.replace(/^Key|^Digit/,"")||"—"}function Ei(e,t){return e>0&&t>=e*3}function ek(e,t){return e*Math.max(0,Math.min(64,t))/1e3}function tk(e){const t=e.viewport;let n=null,r=0,o=0;function a(){n!==null&&(cancelAnimationFrame(n),n=null,e.onChange(!1))}function i(s){if(n===null)return;if(!e.canRun()||document.hidden||!t.isConnected)return a();const l=s-r;if(r=s,e.ready()){const c=e.horizontal(),u=c?t.scrollWidth-t.clientWidth:t.scrollHeight-t.clientHeight,d=c?Math.abs(t.scrollLeft):t.scrollTop;if(u-d<1)return a();if(o+=ek(e.speed(),l),o>=1){const p=Math.floor(o);o-=p,c?t.scrollLeft=(t.dir==="rtl"?-1:1)*(d+p):t.scrollTop=d+p}}n=requestAnimationFrame(i)}return{stop:a,running:()=>n!==null,start(){n!==null||!e.canRun()||document.hidden||(r=performance.now(),o=0,n=requestAnimationFrame(i),e.onChange(!0))}}}const ea="gallery.reader",tm="settings",ta={lensMangaMode:!0,lensBubbleShape:!0,lensReflowHorizontal:"auto",lensMangaBoxGrowth:1.45,lensMangaMinPx:14,lensVerticalText:"auto",lensFitToBox:!0,lensKeepMinSize:!1,lensLineSpacing:1.25,lensTextAlign:"auto",lensDrawBackground:!0,lensEraseMode:"patch",lensHullPadding:.45,lensPatchPadding:1,lensFillColor:"",lensFontFamily:"",lensFontWeight:400,lensTextColor:"",lensOutlineColor:"",lensOutlineScale:1,lensMinReadablePx:12,lensSupersample:2},nt={interceptThumbs:!0,wheelPaging:!0,wheelAction:"zoom",rtl:!1,prefetchNext:!0,cacheImages:!0,showThumbnails:!0,animations:!0,viewMode:"single",firstPageSingle:!0,autoWideSingle:!0,autoLongPages:!1,scrollSpeed:60,shortcuts:{...Qo},lensEnabled:!0,lensTargetLang:"ru",lensSourceLang:"",lensOcrLang:"",lensTileLongImages:"auto",lensJpegQuality:.4,lensMaxSide:1600,lensPersistCache:!0,...ta},nk=new Set(["single","double","scroll-v","scroll-h"]),rk=new Set(["zoom","page"]),ok=new Set(["patch","hull"]),ak=new Set(["off","auto","on"]),ik=new Set(["auto","keep","horizontal"]),sk=new Set(["auto","left","center","right"]),lk=new Set(["auto","off"]),ck=new Set([300,400,500,600,700,800]),dk=new Set([1,2,3]),uk=/^#[0-9a-f]{6}$/i;function Zt(e,t,n,r){const o=typeof e=="number"?e:typeof e=="string"?Number.parseFloat(e):Number.NaN;return Number.isFinite(o)?Math.max(n,Math.min(r,o)):t}function nc(e){if(typeof e!="string")return"";const t=e.trim();return uk.test(t)?t.toLowerCase():""}function rc(e){if(!e||typeof e!="object")return{...nt};const t=e,n=k=>typeof t[k]=="boolean"?t[k]:nt[k],r=t.viewMode==="scroll"?"scroll-v":typeof t.viewMode=="string"&&nk.has(t.viewMode)?t.viewMode:nt.viewMode,o=typeof t.wheelAction=="string"&&rk.has(t.wheelAction)?t.wheelAction:nt.wheelAction,a=t.lensEraseMode==="blur"||t.lensEraseMode==="solid"?"hull":typeof t.lensEraseMode=="string"&&ok.has(t.lensEraseMode)?t.lensEraseMode:nt.lensEraseMode,i=t.lensReflowHorizontal===!0?"on":t.lensReflowHorizontal===!1?"off":typeof t.lensReflowHorizontal=="string"&&ak.has(t.lensReflowHorizontal)?t.lensReflowHorizontal:nt.lensReflowHorizontal,s=typeof t.lensVerticalText=="string"&&ik.has(t.lensVerticalText)?t.lensVerticalText:nt.lensVerticalText,l=typeof t.lensTextAlign=="string"&&sk.has(t.lensTextAlign)?t.lensTextAlign:nt.lensTextAlign,c=typeof t.lensTileLongImages=="string"&&lk.has(t.lensTileLongImages)?t.lensTileLongImages:nt.lensTileLongImages,u=typeof t.lensTargetLang=="string"&&t.lensTargetLang.trim()?t.lensTargetLang.trim():nt.lensTargetLang,d=typeof t.lensSourceLang=="string"?t.lensSourceLang.trim():"",p=typeof t.lensOcrLang=="string"?t.lensOcrLang.trim():"",h=typeof t.lensFontFamily=="string"?t.lensFontFamily.trim():"",x=Math.round(Zt(t.lensFontWeight,nt.lensFontWeight,300,800)),b=ck.has(x)?x:nt.lensFontWeight,f=Math.round(Zt(t.lensSupersample,nt.lensSupersample,1,3)),y=dk.has(f)?f:nt.lensSupersample;return{interceptThumbs:n("interceptThumbs"),wheelPaging:n("wheelPaging"),wheelAction:o,rtl:n("rtl"),prefetchNext:n("prefetchNext"),cacheImages:n("cacheImages"),showThumbnails:n("showThumbnails"),animations:n("animations"),viewMode:r,firstPageSingle:n("firstPageSingle"),autoWideSingle:n("autoWideSingle"),autoLongPages:n("autoLongPages"),scrollSpeed:Math.round(Zt(t.scrollSpeed,nt.scrollSpeed,10,300)),shortcuts:Z1(t.shortcuts),lensEnabled:n("lensEnabled"),lensTargetLang:u,lensSourceLang:d,lensOcrLang:p,lensTileLongImages:c,lensMangaMode:n("lensMangaMode"),lensBubbleShape:n("lensBubbleShape"),lensReflowHorizontal:i,lensMangaBoxGrowth:Math.round(Zt(t.lensMangaBoxGrowth,nt.lensMangaBoxGrowth,1,3)*100)/100,lensMangaMinPx:Math.round(Zt(t.lensMangaMinPx,nt.lensMangaMinPx,0,64)),lensVerticalText:s,lensFitToBox:n("lensFitToBox"),lensKeepMinSize:n("lensKeepMinSize"),lensLineSpacing:Math.round(Zt(t.lensLineSpacing,nt.lensLineSpacing,.8,2)*100)/100,lensTextAlign:l,lensDrawBackground:n("lensDrawBackground"),lensEraseMode:a,lensHullPadding:Math.round(Zt(t.lensHullPadding,nt.lensHullPadding,0,2)*100)/100,lensPatchPadding:Math.round(Zt(t.lensPatchPadding,nt.lensPatchPadding,0,3)*100)/100,lensFillColor:nc(t.lensFillColor),lensFontFamily:h,lensFontWeight:b,lensTextColor:nc(t.lensTextColor),lensOutlineColor:nc(t.lensOutlineColor),lensOutlineScale:Math.round(Zt(t.lensOutlineScale,nt.lensOutlineScale,0,8)*10)/10,lensMinReadablePx:Math.round(Zt(t.lensMinReadablePx,nt.lensMinReadablePx,0,64)),lensSupersample:y,lensJpegQuality:Math.round(Zt(t.lensJpegQuality,nt.lensJpegQuality,.1,1)*100)/100,lensMaxSide:Math.round(Zt(t.lensMaxSide,nt.lensMaxSide,400,8e3)),lensPersistCache:n("lensPersistCache")}}function Qt(){const e=Nt(ea,tm,nt);return rc(e)}function He(e){const t=rc({...Qt(),...e});return Dt(ea,tm,t),t}const pk="AIzaSyDr2UxVnv_U85AbhhY8XSHSIavUW0DC-sY",nm=1024*1024;function oc(){const e=Qt();return{targetLang:e.lensTargetLang||"ru",sourceLang:e.lensSourceLang||"",ocrLang:e.lensOcrLang||"",region:"US",timeZone:"America/New_York",apiKey:pk,timeoutMs:6e4,maxArea:15e5,maxSide:e.lensMaxSide,tileLongImages:e.lensTileLongImages,jpegQuality:e.lensJpegQuality,fontFamily:e.lensFontFamily,fontWeight:e.lensFontWeight,textColor:e.lensTextColor,outlineColor:e.lensOutlineColor,fillColor:e.lensFillColor,drawBackground:e.lensDrawBackground,patchPadding:e.lensPatchPadding,verticalText:e.lensVerticalText,minReadablePx:e.lensMinReadablePx,supersample:e.lensSupersample,maxCanvasSide:8e3,mangaMinPx:e.lensMangaMinPx,mangaMode:e.lensMangaMode,mangaBoxGrowth:e.lensMangaBoxGrowth,outlineScale:e.lensOutlineScale,eraseMode:e.lensEraseMode,hullPadding:e.lensHullPadding,reflowHorizontal:e.lensReflowHorizontal,bubbleShape:e.lensBubbleShape,fitToBox:e.lensFitToBox,keepMinSize:e.lensKeepMinSize,lineSpacing:e.lensLineSpacing,textAlign:e.lensTextAlign,cacheBytes:32*nm,storeBytes:32*nm,persistCache:e.lensPersistCache}}const Ai=new Set;function hk(e){return Ai.add(e),()=>Ai.delete(e)}function mk(){for(const e of Ai)e(!0)}function rm(){for(const e of Ai)e(!1)}function fk(e){return new Promise((t,n)=>{const r=new Image;r.onload=()=>t(r),r.onerror=()=>n(new Error("Failed to load image for translation")),r.src=e})}const gk=2,Un=new Map,ac=new Map,wr=new Map,xk=24,Pn=new Map;function om(e){const t=Un.get(e);if(t)return Un.delete(e),Un.set(e,t),t;const n=fk(e).then(r=>Mw({element:r,url:e}));for(n.catch(()=>Un.delete(e)),Un.set(e,n);Un.size>gk;){const r=Un.keys().next();if(r.done)break;Un.get(r.value)?.then(o=>setTimeout(()=>o.release(),3e4),()=>{}),Un.delete(r.value)}return n}class na extends Error{}function am(e){return e&&Zr(e)?null:e}async function bk(e,t,n){const r=_i(e,t),o={width:n.width,height:n.height};let a=am(sh(r,t,o));const i=!a&&t.persistCache?Pw(n.source,n.width,n.height):null,s=Iw(n.width,n.height,t),l=i?.hash?i.hash+s:"",c=ql(o.width,o.height,t),u=i?.face?{...o,face:i.face,tag:s,size:Math.max(c.width,c.height),sample:d=>Sw(n.source,o.width,o.height,d)}:void 0;if(!a&&l&&t.persistCache&&(a=am(await W1(l,t,u)),a&&lh(r,a,t,o)),!a){if(a=await Ww(n.source,t),Zr(a))throw wr.has(r)||wr.set(r,a),wr.size>8&&wr.delete(wr.keys().next().value),new na("No translation returned");lh(r,a,t,o),t.persistCache&&l&&await G1(l,a,t,u).catch(()=>{})}if(!a.blocks.length)throw new na("No text detected");return a}function im(e,t,n){const r=_i(e,t),o=ac.get(r);if(o)return o;const a=bk(e,t,n).finally(()=>ac.delete(r));return ac.set(r,a),a}function sm(e,t){const n=window.innerWidth||1280,r=window.innerHeight||800,o=e*Math.min(1,n/e,r/t);return Math.max(100,Math.round(o/50)*50)}function _k(e){for(const t of Pn.values())if(t===e)return;URL.revokeObjectURL(e)}function lm(e){const t=Pn.get(e);return t&&(Pn.delete(e),Pn.set(e,t)),t}function cm(e,t){const n=lm(e);if(n)return n;const r=URL.createObjectURL(t);for(Pn.set(e,r);Pn.size>xk;){const o=Pn.entries().next();if(o.done)break;const[a,i]=o.value;Pn.delete(a),_k(i)}return r}function vk(e){const t=oc(),n=_i(e,t);return sh(n,t)??wr.get(n)}async function dm(e,t=!1){const n=oc();t&&(n.supersample=1);const r=await om(e),o=await im(e,n,r);return Yh(r.source,r.width,r.height,o.blocks,n,sm(r.width,r.height),o.edits)}async function um(e,t=!1){const n=oc(),r=await om(e),o={width:r.width,height:r.height},a=sm(r.width,r.height),i=await im(e,n,r),s=Ay(_i(e,n),n,a,i.edits);if(!t){const c=lm(s);if(c)return c;const u=Ly(s,n,o);if(u)return cm(s,u)}const l=await z1(r.source,r.width,r.height,i.blocks,n,a,i.edits);return Ty(s,l,n,o),cm(s,l)}function yk(){return Qh()}async function wk(){const e=await Qh();My(),wr.clear(),await J1();for(const t of Pn.values())URL.revokeObjectURL(t);return Pn.clear(),e}function pm(e){return e.replace(/&amp;/g,"&").replace(/&quot;/g,'"').replace(/&#39;|&apos;/g,"'").replace(/&lt;/g,"<").replace(/&gt;/g,">")}function hm(e){const t=e.match(/<img\b[^>]*\bid=["']img["'][^>]*>/i);if(!t)return null;const n=t[0].match(/\bsrc=["']([^"']+)["']/i);return n?.[1]?pm(n[1]):null}function mm(e){const t=e.match(/return\s+nl\(\s*['"]([^'"]+)['"]\s*\)/i);return t?.[1]?t[1].trim():null}function ic(e){const t=e.match(/<a\b[^>]*\bhref=["']([^"']*\/fullimg[^"']*)["']/i);return t?.[1]?pm(t[1]):null}function sc(e,t){try{return new URL(e,t).toString()}catch{return e}}function kr(e){const t=e.match(/\/s\/([a-f0-9]+)\/(\d+)-(\d+)/i);if(!t||!t[1]||!t[2]||!t[3])return null;const n=Number.parseInt(t[2],10),r=Number.parseInt(t[3],10);return!Number.isFinite(n)||n<=0||!Number.isFinite(r)||r<=0?null:{imgkey:t[1].toLowerCase(),gid:n,page:r}}function fm(e,t){const n=Array.from(e.querySelectorAll('#gdt a[href*="/s/"]')),r=new Map,o=t.match(/\/g\/(\d+)\//)?.[1];for(const a of n){const i=a.getAttribute("href")||"";if(!i)continue;const s=sc(i,t),l=kr(s);if(!l||o&&l.gid!==Number(o)||r.has(l.page))continue;let c;const u=a.querySelector("img");if(u){const d=u.getAttribute("src")||"";d&&!d.startsWith("data:")&&(c=sc(d,t))}r.set(l.page,{page:l.page,imgkey:l.imgkey,gid:l.gid,pageUrl:s,thumbSrc:c})}return Array.from(r.values()).sort((a,i)=>a.page-i.page)}function gm(e){const t=Array.from(e.querySelectorAll("#gdd td.gdt2"));for(const r of t){const a=(r.textContent||"").trim().match(/^(\d+)\s+pages?$/i);if(a?.[1]){const i=Number.parseInt(a[1],10);if(Number.isFinite(i)&&i>0)return i}}const n=e.querySelector(".gpc")?.textContent??"";return Number(n.match(/\bof\s+([\d,]+)\s+images?\b/i)?.[1]?.replaceAll(",",""))||0}function lc(e,t){const n=e.querySelector(".ptt td.ptds + td > a");if(!n)return null;const r=(n.getAttribute("href")||"").trim();if(!r||r==="#"||/^javascript:/i.test(r))return null;const o=sc(r,t);try{const a=new URL(t),i=new URL(o);if(i.origin!==a.origin||i.pathname!==a.pathname||!(Number(i.searchParams.get("p"))>Number(a.searchParams.get("p"))))return null}catch{return null}return o}function ra(e){return{showkey:e.match(/var\s+showkey\s*=\s*["']([^"']+)["']/i)?.[1]?.trim()||null,src:hm(e),nl:mm(e),fullImgUrl:ic(e)}}function kk(e){const t=e.i3||"",n=e.i6||"",r=e.i7||"";return{src:hm(t),nl:mm(n),fullImgUrl:ic(r)||ic(n),error:e.error}}const Pk="ehx-reader-cache",Sk=1,qt="pages",xm=80,bm=80*1024*1024,cc=10080*60*1e3,_m=900*1e3,Li=new Map,Sn=new Map,Pr=new Map;let Ti=null;function dc(e,t,n){return`${e}:${t}:${n}`}function Mi(e){const t=Li.get(e),n=Date.now();if(t&&n-t.updatedAt<=_m){for(const[o,a]of t.pages)n-a.cachedAt>_m&&t.pages.delete(o);return t}const r={showkey:null,pages:new Map,updatedAt:n};return Li.set(e,r),r}function vm(e,t){if(!t)return;const n=Mi(e);n.showkey=t,n.updatedAt=Date.now()}function Ck(e,t,n){if(!n.resolvedSrc||n.resolvedSrc.startsWith("blob:"))return;const r=Mi(e);r.pages.set(t,{resolvedSrc:n.resolvedSrc,nl:n.nl,fullImgUrl:n.fullImgUrl,cachedAt:Date.now()}),r.updatedAt=Date.now()}function ym(e,t){const n=Li.get(e);n&&(n.pages.delete(t),n.updatedAt=Date.now())}function Ek(){Li.clear()}function Ak(){return typeof indexedDB<"u"&&indexedDB!==null}function oa(){return Ak()?Ti||(Ti=new Promise(e=>{try{const t=indexedDB.open(Pk,Sk);t.onupgradeneeded=()=>{const n=t.result;n.objectStoreNames.contains(qt)||n.createObjectStore(qt,{keyPath:"key"})},t.onsuccess=()=>e(t.result),t.onerror=()=>e(null),t.onblocked=()=>e(null)}catch{e(null)}}),Ti):Promise.resolve(null)}function to(e){const t=Sn.get(e);if(t&&typeof URL<"u"&&typeof URL.revokeObjectURL=="function")try{URL.revokeObjectURL(t.url)}catch{}Sn.delete(e)}function no(e){const t=Sn.get(e);return t?Date.now()-t.cachedAt>cc?(to(e),null):(Sn.delete(e),Sn.set(e,t),t.url):null}function wm(e,t,n){const r=no(e);if(r)return r;if(typeof URL>"u"||typeof URL.createObjectURL!="function")return null;try{const o=URL.createObjectURL(t);let a=t.size;for(const i of Sn.values())a+=i.size;for(const[i,s]of Sn){if(Sn.size<xm&&a<=bm)break;a-=s.size,to(i)}return Sn.set(e,{url:o,size:t.size,cachedAt:n}),o}catch{return null}}async function Lk(e){const t=no(e);if(t)return t;const n=await oa();return n?new Promise(r=>{try{const a=n.transaction(qt,"readwrite").objectStore(qt),i=a.get(e);i.onsuccess=()=>{const s=i.result;if(!s||!km(s.blob)){r(null);return}if(Date.now()-s.cachedAt>cc){a.delete(e),r(null);return}s.lastUsed=Date.now(),a.put(s),r(wm(e,s.blob,s.cachedAt))},i.onerror=()=>r(null)}catch{r(null)}}):null}function km(e){return e instanceof Blob&&e.size>0&&/^(?:image\/(?:jpeg|jpg|gif|png|webp|avif|bmp)|application\/octet-stream)(?:;|$)/i.test(e.type)}async function Tk(e){const t=new URL(e);if(!/^https?:$/.test(t.protocol)||t.username||t.password||!/(^|\.)(?:hath\.network|ehgt\.org|e-hentai\.org|exhentai\.org)$/i.test(t.hostname))throw new Error("Unsupported gallery image URL");if(/\/509\.gif$/i.test(t.pathname))throw new Vt(yp());const{status:n,blob:r}=await tt({url:e,responseType:"blob",timeout:25e3,priority:8,withCredentials:/(^|\.)(?:e-hentai\.org|exhentai\.org)$/i.test(t.hostname)});if(n!==200||!km(r))throw new Error("Invalid gallery image (HTTP "+n+")");return r}async function Mk(e){return new Promise(t=>{try{const r=e.transaction(qt,"readwrite").objectStore(qt),o=r.getAll();o.onsuccess=()=>{const a=o.result??[],i=Date.now();let s=0;const l=[];for(const c of a)!c.blob||i-c.cachedAt>cc?(r.delete(c.key),to(c.key)):(s+=c.size||c.blob.size||0,l.push(c));for(l.sort((c,u)=>(c.lastUsed||0)-(u.lastUsed||0));l.length>xm||s>bm;){const c=l.shift();if(!c)break;s-=c.size||c.blob.size||0,r.delete(c.key),to(c.key)}t()},o.onerror=()=>t()}catch{t()}})}function Pm(e,t,n){const r=no(e);if(r)return Promise.resolve(r);const o=Pr.get(e);if(o)return o;const a=Tk(t).then(async i=>{const s=n&&i.size<=15728640?await oa():null;if(Pr.get(e)!==a)throw new Error("Page cache invalidated");const l=Date.now(),c=wm(e,i,l);if(!c)throw new Error("Could not create image URL");if(!s)return c;const u={key:e,blob:i,size:i.size,cachedAt:l,lastUsed:l};return await new Promise(d=>{try{const p=s.transaction(qt,"readwrite");p.objectStore(qt).put(u),p.oncomplete=()=>d(),p.onerror=()=>d(),p.onabort=()=>d()}catch{d()}}),await Mk(s),c}).finally(()=>{Pr.get(e)===a&&Pr.delete(e)});return Pr.set(e,a),a}async function $k(e){Pr.delete(e),to(e);const t=await oa();t&&await new Promise(n=>{try{const r=t.transaction(qt,"readwrite");r.objectStore(qt).delete(e),r.oncomplete=()=>n(),r.onerror=()=>n()}catch{n()}})}async function Nk(){const e=await oa();return e?new Promise(t=>{try{const r=e.transaction(qt,"readonly").objectStore(qt).getAll();r.onsuccess=()=>{const o=r.result??[];let a=0;for(const i of o)a+=i.size||i.blob?.size||0;t({count:o.length,bytes:a})},r.onerror=()=>t({count:0,bytes:0})}catch{t({count:0,bytes:0})}}):{count:0,bytes:0}}async function zk(){Pr.clear();for(const t of Array.from(Sn.keys()))to(t);Ek();const e=await oa();e&&await new Promise(t=>{try{const n=e.transaction(qt,"readwrite");n.objectStore(qt).clear(),n.oncomplete=()=>t(),n.onerror=()=>t()}catch{t()}})}function Ik(e,t){try{const n=new URL(e);return n.searchParams.set("nl",t),n.toString()}catch{const n=e.includes("?")?"&":"?";return`${e}${n}nl=${encodeURIComponent(t)}`}}function uc(e){const t=Mi(e.gid),n=e.cacheImages!==!1,r=e.pages.map(f=>({...f}));let o=Math.max(e.totalPages||0,r.at(-1)?.page??0,r.length),a=e.initialShowkey||t.showkey||null;e.initialShowkey&&vm(e.gid,e.initialShowkey);let i=e.nextThumbPageUrl,s=null;const l=new Map;let c=!1;function u(f){f.resolvedSrc&&Ck(f.gid,f.page,{resolvedSrc:f.resolvedSrc,nl:f.nl,fullImgUrl:f.fullImgUrl})}async function d(f,y){const k=y&&f.nl?Ik(f.pageUrl,f.nl):f.pageUrl,v=await tt({method:"GET",url:k,priority:10,kind:"page"}),g=ra(v.text);return g.showkey&&(a=g.showkey,vm(e.gid,g.showkey)),g.src&&(f.resolvedSrc=g.src),g.nl&&(f.nl=g.nl),g.fullImgUrl&&(f.fullImgUrl=g.fullImgUrl),u(f),f}async function p(f,y){const k=r[f];if(!k)throw new Error(`Page index ${f} out of range`);const v=dc(k.gid,k.page,k.imgkey);if(y)k.resolvedSrc=void 0,ym(k.gid,k.page),await $k(v);else{if(k.resolvedSrc?.startsWith("blob:")&&no(v)!==k.resolvedSrc&&(k.resolvedSrc=void 0),k.resolvedSrc)return k;const P=Mi(k.gid).pages.get(k.page);P&&(k.nl??=P.nl,k.fullImgUrl??=P.fullImgUrl);const C=n?await Lk(v):no(v);if(C)return k.resolvedSrc=C,k;if(P)return{...k,resolvedSrc:P.resolvedSrc}}if(y||!a)return d(k,y);const g=await gy({gid:k.gid,page:k.page,imgkey:k.imgkey,showkey:a}),w=kk(g);if(w.error&&/showkey/i.test(w.error))return a=null,d(k,!1);if(w.error)throw new Error(w.error);return w.src&&(k.resolvedSrc=w.src),w.nl&&(k.nl=w.nl),w.fullImgUrl&&(k.fullImgUrl=w.fullImgUrl),k.resolvedSrc?(u(k),k):d(k,!1)}function h(f,y){const k=!!y?.forceNl,v=l.get(f);if(v)return v;const g=p(f,k).then(async w=>{const P=r[f],C=w.resolvedSrc;if(!C)throw new Error("Missing gallery image");if(C.startsWith("blob:")||!k&&e.pages[f]?.resolvedSrc===C)return P;P.resolvedSrc=void 0;const A=dc(P.gid,P.page,P.imgkey);try{P.resolvedSrc=await Pm(A,C,n)}catch(E){throw ym(P.gid,P.page),E}return P}).finally(()=>{l.get(f)===g&&l.delete(f)});return l.set(f,g),g}function x(f,y,k){if(!y||zo()==="safe"||ft())return;const v=f+1,g=r[v];g&&(g.resolvedSrc||c||(c=!0,h(v).then(w=>k?.(v,w)).catch(()=>{}).finally(()=>{c=!1})))}async function b(f){if(r.length-1-f>3||!i||ft())return!1;if(s)return s;const y=i;return s=(async()=>{try{const k=await tt({method:"GET",url:y,priority:6,kind:"page"}),v=kn(k.text),g=k.finalUrl||y;if(k.status!==200||new URL(g).pathname!==new URL(y).pathname||new URL(g).origin!==new URL(y).origin)return!1;const w=fm(v,g),P=new Set(r.map(A=>A.page));let C=0;for(const A of w)A.gid!==e.gid||P.has(A.page)||(P.add(A.page),r.push(A),C+=1);return r.sort((A,E)=>A.page-E.page),o=Math.max(o,r.at(-1)?.page??0),i=lc(v,g),C>0}catch{return!1}finally{s=null}})(),s}return{gid:e.gid,token:e.token,pages:r,getTotalPages:()=>Math.max(o,r.length),resolvePage:h,prefetchNext:x,loadMoreThumbPagesIfNeeded:b}}const Rk="exdeck_tracker_v1",Dk=1,Cn="entries";let $i=null;function Ni(){return typeof indexedDB>"u"?Promise.resolve(null):$i||($i=new Promise(e=>{try{const t=indexedDB.open(Rk,Dk);t.onupgradeneeded=()=>{const n=t.result;n.objectStoreNames.contains(Cn)||n.createObjectStore(Cn,{keyPath:"id"})},t.onsuccess=()=>e(t.result),t.onerror=()=>e(null)}catch{e(null)}}),$i)}function pc(e,t,n){Ni().then(r=>{if(r)try{const o=r.transaction(Cn,"readwrite"),a={id:`${e}:${t}`,store:e,key:t,record:{...n}};o.objectStore(Cn).put(a)}catch{}})}function Sm(e,t){Ni().then(n=>{if(n)try{n.transaction(Cn,"readwrite").objectStore(Cn).delete(`${e}:${t}`)}catch{}})}function Ok(e){Ni().then(t=>{if(t)try{const o=t.transaction(Cn,"readwrite").objectStore(Cn).openCursor();o.onsuccess=()=>{const a=o.result;if(!a)return;a.value?.store===e&&a.delete(),a.continue()}}catch{}})}async function Bk(){const e=await Ni();return e?new Promise(t=>{const n={};try{const o=e.transaction(Cn,"readonly").objectStore(Cn).getAll();o.onsuccess=()=>{const a=o.result??[];for(const i of a){if(!i?.store||!i?.key||!i?.record)continue;const s=n[i.store]??={};s[i.key]=i.record}t(n)},o.onerror=()=>t({})}catch{t({})}}):{}}const Sr="gallery.tracker",hc=["visited","hidden","downloaded"],qk=/^(\d+)\.([a-f0-9]+)$/i,mc=/\/(?:g|mpv)\/(\d+)\/([a-f0-9]+)/gi,Cm=/\b(\d+)\.([a-f0-9]{2,16})(?::(\d+))?\b/gi,zi={};let Em=!1;function Hk(){Em||(Em=!0,Yg((e,t)=>{const n=`mod.${Sr}.`;if(!e.startsWith(n))return;const r=e.slice(n.length);hc.includes(r)&&(zi[r]=gc(t))}))}function fc(e){const t=e.trim(),n=qk.exec(t);if(!n||!n[1]||!n[2])return null;const r=Number.parseInt(n[1],10);if(!Number.isFinite(r)||r<=0)return null;const o=n[2].toLowerCase();return{gid:r,token:o,key:`${r}.${o}`}}function Fn(e){return fc(e)?.key??null}function Uk(e){if(typeof e=="number")return!Number.isFinite(e)||e<0?null:{ts:Math.floor(e)};if(!e||typeof e!="object"||Array.isArray(e))return null;const t=e,r={ts:typeof t.ts=="number"&&Number.isFinite(t.ts)&&t.ts>=0?Math.floor(t.ts):0};return typeof t.lastPage=="number"&&Number.isFinite(t.lastPage)&&t.lastPage>0&&(r.lastPage=Math.floor(t.lastPage)),typeof t.totalPages=="number"&&Number.isFinite(t.totalPages)&&t.totalPages>0&&(r.totalPages=Math.floor(t.totalPages)),r}function gc(e){const t={};if(!e||typeof e!="object"||Array.isArray(e))return t;for(const[n,r]of Object.entries(e)){const o=Fn(n);if(!o)continue;const a=Uk(r);a&&(t[o]=a)}return t}function Tt(e){Hk();const t=zi[e];if(t)return t;const n=Nt(Sr,e,{}),r=gc(n);return zi[e]=r,r}function jn(e,t){zi[e]=t,Dt(Sr,e,t)}function Cr(e,t){const n=Fn(e);if(!n)return null;const r=Tt("visited"),o=r[n],a={ts:Date.now()},i=t?.lastPage??o?.lastPage,s=t?.totalPages??o?.totalPages;return typeof i=="number"&&Number.isFinite(i)&&i>0&&(a.lastPage=Math.floor(i)),typeof s=="number"&&Number.isFinite(s)&&s>0&&(a.totalPages=Math.floor(s)),r[n]=a,jn("visited",r),pc("visited",n,a),{...a}}function xc(e){const t=Fn(e);return t?t in Tt("visited"):!1}function Ii(e){const t=Fn(e);if(!t)return null;const n=Tt("visited")[t];return n?{...n}:null}function bc(e){const t=Fn(e);if(!t)return!1;const n=Tt("hidden");if(t in n)return delete n[t],jn("hidden",n),Sm("hidden",t),!1;const r={ts:Date.now()};return n[t]=r,jn("hidden",n),pc("hidden",t,r),!0}function aa(e){const t=Fn(e);return t?t in Tt("hidden"):!1}function ro(e){const t=Fn(e);if(!t)return null;const n=Tt("downloaded"),r={ts:Date.now()};return n[t]=r,jn("downloaded",n),pc("downloaded",t,r),{...r}}function Am(e){const t=Fn(e);return t?t in Tt("downloaded"):!1}function Lm(e,t){const n=Fn(t);if(!n)return!1;const r=Tt(e);return n in r?(delete r[n],jn(e,r),Sm(e,n),!0):!1}function Wn(e){return Object.keys(Tt(e)).length}function _c(e){const t=Tt(e);return Object.entries(t).map(([n,r])=>({key:n,record:{...r}})).sort((n,r)=>r.record.ts-n.record.ts||n.key.localeCompare(r.key))}function Tm(e){jn(e,{}),Ok(e)}async function Fk(){const e=await Bk();let t=!1;for(const n of hc){const r=e[n];if(!r)continue;const o=Tt(n);let a=!1;for(const[i,s]of Object.entries(r)){const l=o[i];l?(s.ts>l.ts&&(l.ts=s.ts,a=!0),s.lastPage!==void 0&&(l.lastPage===void 0||s.lastPage>l.lastPage)&&(l.lastPage=s.lastPage,a=!0),s.totalPages!==void 0&&l.totalPages===void 0&&(l.totalPages=s.totalPages,a=!0)):(o[i]=s,a=!0)}a&&(jn(n,o),t=!0)}return t}function vc(e,t){if(!Number.isFinite(e)||e<=0)return"";const n=Math.max(0,Date.now()-e),r=Math.floor(n/1e3);if(r<60)return t==="ru"?"только что":"just now";const o=Math.floor(r/60);if(o<60)return t==="ru"?`${o}м назад`:`${o}m ago`;const a=Math.floor(o/60);if(a<24)return t==="ru"?`${a}ч назад`:`${a}h ago`;const i=Math.floor(a/24);if(i<30)return t==="ru"?`${i}д назад`:`${i}d ago`;if(i<365){const l=Math.min(11,Math.floor(i/30));return t==="ru"?`${l}мес назад`:`${l}mo ago`}const s=Math.floor(i/365);return t==="ru"?`${s}г назад`:`${s}y ago`}function Mm(e){return _c(e).map(({key:t,record:n})=>`${t}:${n.ts};`).join("")}function $m(e,t){if(typeof t!="string"||!t.trim())return 0;const n=Tt(e),r=Date.now();let o=0,a=!1;const i=(u,d,p)=>{const h=Number.parseInt(u,10);if(!Number.isFinite(h)||h<=0)return;const x=`${h}.${d.toLowerCase()}`,b=typeof p=="number"&&Number.isFinite(p)&&p>0?Math.floor(p):r,f=n[x];f?b>f.ts&&p!==void 0&&(f.ts=b,a=!0):(n[x]={ts:b},o+=1,a=!0)};mc.lastIndex=0;let s;for(;(s=mc.exec(t))!==null;)s[1]&&s[2]&&i(s[1],s[2]);const l=t.replace(mc," ");Cm.lastIndex=0;let c;for(;(c=Cm.exec(l))!==null;){const u=c[1],d=c[2],p=c[3];if(!u||!d)continue;const h=p?Number.parseInt(p,10):void 0;h===void 0&&/^\d+$/.test(d)&&d.length<4||i(u,d,h)}return a&&jn(e,n),o}function Nm(){return JSON.stringify({version:1,visited:Tt("visited"),hidden:Tt("hidden"),downloaded:Tt("downloaded")},null,2)}function yc(e){const t={visited:0,hidden:0,downloaded:0};if(typeof e!="string"||!e.trim())return t;let n;try{n=JSON.parse(e)}catch{return t}if(!n||typeof n!="object"||Array.isArray(n))return t;const r=n;for(const o of hc){const a=gc(r[o]),i=Object.entries(a);if(i.length===0)continue;const s=Tt(o);let l=!1;for(const[c,u]of i){const d=s[c];if(!d)s[c]=u,t[o]+=1,l=!0;else{let p=!1;u.ts>d.ts&&(d.ts=u.ts,p=!0),u.lastPage!==void 0&&(d.lastPage===void 0||u.lastPage>d.lastPage)&&(d.lastPage=u.lastPage,p=!0),u.totalPages!==void 0&&d.totalPages===void 0&&(d.totalPages=u.totalPages,p=!0),p&&(l=!0)}}l&&jn(o,s)}return t}const jk=Object.freeze(Object.defineProperty({__proto__:null,TRACKER_MODULE_ID:Sr,clearStore:Tm,countStore:Wn,deleteRecord:Lm,exportAllJson:Nm,exportStoreText:Mm,formatRelativeTime:vc,getVisit:Ii,hydrateTrackerFromIdb:Fk,importAllJson:yc,importStoreText:$m,isDownloaded:Am,isHidden:aa,isVisited:xc,listStoreEntries:_c,markDownloaded:ro,markVisited:Cr,parseKey:fc,toggleHidden:bc},Symbol.toStringTag,{value:"Module"})),zm=e=>e.lensMangaMode,Ri=e=>e.lensDrawBackground,Wk=[{title:"reader.panel.group.manga",controls:[{key:"lensMangaMode",label:"reader.lensMangaMode",type:"checkbox"},{key:"lensBubbleShape",label:"reader.lensBubbleShape",type:"checkbox"},{key:"lensMangaBoxGrowth",label:"reader.lensMangaBoxGrowth",type:"range",min:1,max:2.5,step:.05,unit:"x",activeWhen:zm},{key:"lensMangaMinPx",label:"reader.lensMangaMinPx",type:"range",min:0,max:32,step:1,unit:"px",activeWhen:zm},{key:"lensVerticalText",label:"reader.lensVerticalText",type:"select",options:[["auto","reader.opt.auto"],["keep","reader.opt.keep"],["horizontal","reader.opt.horizontal"]],activeWhen:e=>!e.lensMangaMode}]},{title:"reader.panel.group.paragraphs",controls:[{key:"lensReflowHorizontal",label:"reader.lensReflowHorizontal",type:"select",options:[["auto","reader.opt.auto"],["on","reader.opt.on"],["off","reader.opt.off"]]},{key:"lensTextAlign",label:"reader.lensTextAlign",type:"select",options:[["auto","reader.opt.auto"],["left","reader.opt.left"],["center","reader.opt.center"],["right","reader.opt.right"]]},{key:"lensLineSpacing",label:"reader.lensLineSpacing",type:"range",min:.8,max:2,step:.05,unit:"x"},{key:"lensFitToBox",label:"reader.lensFitToBox",type:"checkbox"},{key:"lensKeepMinSize",label:"reader.lensKeepMinSize",type:"checkbox"}]},{title:"reader.panel.group.erasing",controls:[{key:"lensDrawBackground",label:"reader.lensDrawBackground",type:"checkbox"},{key:"lensEraseMode",label:"reader.lensEraseMode",type:"select",activeWhen:Ri,options:[["patch","reader.lensErasePatch"],["hull","reader.lensEraseHull"]]},{key:"lensHullPadding",label:"reader.lensHullPadding",type:"range",min:0,max:2,step:.05,activeWhen:e=>Ri(e)&&(e.lensEraseMode==="hull"||e.lensMangaMode)},{key:"lensPatchPadding",label:"reader.lensPatchPadding",type:"range",min:0,max:3,step:.05,unit:"x",activeWhen:e=>Ri(e)&&e.lensEraseMode==="patch"},{key:"lensFillColor",label:"reader.lensFillColor",type:"text",placeholder:"#ffffff",activeWhen:Ri}]},{title:"reader.panel.group.text",controls:[{key:"lensFontFamily",label:"reader.lensFontFamily",type:"text",placeholder:"system-ui"},{key:"lensFontWeight",label:"reader.lensFontWeight",type:"select",options:[["300","300"],["400","400"],["500","500"],["600","600"],["700","700"],["800","800"]]},{key:"lensTextColor",label:"reader.lensTextColor",type:"text",placeholder:"#000000"},{key:"lensOutlineColor",label:"reader.lensOutlineColor",type:"text",placeholder:"#ffffff"},{key:"lensOutlineScale",label:"reader.lensOutlineScale",type:"range",min:0,max:8,step:.1,unit:"x"},{key:"lensMinReadablePx",label:"reader.lensMinReadablePx",type:"range",min:0,max:32,step:1,unit:"px"},{key:"lensSupersample",label:"reader.lensSupersample",type:"select",options:[["1","1x"],["2","2x"],["3","3x"]]}]}],Kk=200;function Vk(e,t){const n=Number(t),r=(e.step??1)<.1?2:(e.step??1)<1?1:0;return`${n.toFixed(r)}${e.unit??""}`}function Gk(e){return e.startsWith("reader.")?m(e):e}function Yk(e){let t=Qt(),n=null;const r=[],o=()=>{for(const{control:p,row:h}of r)h.classList.toggle("ehx-lens-row--inactive",!!(p.activeWhen&&!p.activeWhen(t)))},a=()=>{n=null,t=He(t),rm()},i=(p,h)=>{t[p]=h,He({[p]:h}),o(),mk(),n!==null&&clearTimeout(n),n=setTimeout(a,Kk)},s=p=>{const h=typeof ta[p.key]=="number",x=y=>h?Number.parseFloat(y):y;if(p.type==="checkbox"){const y=Qe({onChange:v=>i(p.key,v)}),k=er({label:m(p.label),control:y,orientation:"horizontal",className:"ehx-lens-row ehx-lens-row--check"});return r.push({control:p,row:k,sync:()=>Ao(y,!!t[p.key])}),k}if(p.type==="range"){const y=un("ehx-lens"),k=Va({id:y,min:p.min,max:p.max,step:p.step,showValue:g=>Vk(p,g),onInput:g=>i(p.key,x(String(g)))}),v=_("div",{className:"ehx-lens-row ehx-lens-row--range"},[Iu({text:m(p.label),htmlFor:y}),k]);return r.push({control:p,row:v,sync:()=>Us(k,Number(t[p.key]))}),v}const b=p.type==="select"?Eo({options:(p.options??[]).map(([y,k])=>({value:y,label:Gk(k)})),onChange:y=>i(p.key,x(y))}):ot({placeholder:p.placeholder??"",onInput:y=>i(p.key,y)}),f=er({label:m(p.label),control:b,className:"ehx-lens-row"});return r.push({control:p,row:f,sync:()=>{b.value=String(t[p.key]??"")}}),f},l=()=>{for(const p of r)p.sync();o()},c=xt(re({label:"↺",variant:"ghost",size:"icon",ariaLabel:m("reader.panel.reset"),className:"ehx-lens-panel-btn",onClick:()=>{t=He({...ta}),l(),rm()}}),{text:m("reader.panel.reset"),side:"bottom"}),u=xt(re({label:"×",variant:"ghost",size:"icon",ariaLabel:m("common.close"),className:"ehx-lens-panel-btn",onClick:e}),{text:m("common.close"),side:"bottom"}),d=_("div",{className:"ehx-lens-panel"},[_("div",{className:"ehx-lens-panel-header"},[_("strong",{textContent:m("reader.panel.title")}),_("div",{className:"ehx-lens-panel-actions"},[c,u])]),...Wk.map((p,h)=>_("section",{className:"ehx-lens-group"},[h>0?gb():null,_("h4",{textContent:m(p.title)}),...p.controls.map(s)]))]);return d.setAttribute("role","region"),d.setAttribute("aria-label",m("reader.panel.title")),l(),d}function Xk(e,t){const n={};return e.blocks.forEach((r,o)=>{const a={...e.edits?.[o]},i=t[o]??a.text??r.translation;i===r.translation?delete a.text:a.text=i,n[o]=a}),oh(n,e.blocks.length)}function Im(e){return e.ocr.map(t=>t.lines.map(n=>n.text).join(`
`))}function Jk(e,t){const n={};return Im(e).forEach((r,o)=>{const a=t[o]??e.ocrEdits?.[o]??r;a!==r&&(n[o]=a.slice(0,1e4))}),Object.keys(n).length?n:void 0}function Zk(e){return e.filter(t=>t.trim()).join(`

`)}function Qk(e,t,n,r=1){const o=De()==="ru",a=document.createElement("dialog"),i=o?"Правка перевода и OCR":"Edit translation and OCR";a.setAttribute("aria-label",i),a.style.cssText="margin:auto;padding:16px;width:min(500px,92vw);max-height:85dvh;box-sizing:border-box;border:1px solid var(--ehx-border,#414147);border-radius:12px;background:var(--ehx-card,#19191c);color:var(--ehx-foreground,#fafafa);text-align:left";const s=_("div");s.style.cssText="display:flex;align-items:center;gap:6px;flex-wrap:wrap;margin-top:12px";const l=_("div");l.style.cssText="max-height:52dvh;overflow:auto;margin:12px 0;padding:2px 6px 2px 2px";const c=_("small");c.setAttribute("role","status");const u=(w,P)=>{const C=_("div");w&&C.append(_("small",{textContent:o?"Правки OCR сохраняются локально. Перевод останется прежним.":"OCR edits are local. The translation stays unchanged."}));const A=P.map((E,L)=>{const M=document.createElement("textarea");M.value=(w?t.ocrEdits?.[L]:t.edits?.[L]?.text)??E,M.maxLength=Math.max(w?1e4:2e3,M.value.length),M.rows=Math.min(7,Math.max(2,M.value.split(`
`).length,Math.ceil(M.value.length/45))),M.dir="auto";const q=(w?"OCR ":o?"Реплика ":"Paragraph ")+(L+1);M.setAttribute("aria-label",q),M.style.cssText="display:block;width:100%;resize:vertical;box-sizing:border-box;border:1px solid var(--ehx-border,#444);border-radius:7px;padding:9px;background:var(--ehx-background,#111);color:inherit;font:inherit;line-height:1.45";const D=_("div");return D.style.cssText="display:flex;align-items:center;justify-content:space-between;margin-top:6px",D.append(q,re({label:o?"Сбросить":"Reset",variant:"ghost",size:"sm",onClick:()=>{M.value=E,M.focus()}})),C.append(D,M),M});return{panel:C,values:()=>A.map(E=>E.value)}},d=u(!1,t.blocks.map(w=>w.translation)),p=u(!0,Im(t));let h=t.blocks.length?d:p;const x=(w,P)=>re({label:w,variant:"secondary",size:"sm",onClick:()=>{h=P,y()}}),b=x(o?"Перевод":"Translation",d),f=x(o?"Исходник OCR":"Source OCR",p),y=()=>{l.replaceChildren(h.panel),l.scrollTop=0,c.textContent="";for(const[w,P]of[[b,d],[f,p]])w.setAttribute("aria-pressed",String(P===h)),w.style.boxShadow=P===h?"inset 0 -2px currentColor":""};t.blocks.length&&s.append(b),t.ocr.length&&s.append(f),y();const k=w=>{const P=Zk(h.values());if(!P){c.textContent=o?"Нет текста":"No text";return}if(w){const C=document.createElement("a");C.download="exdeck-"+(h===p?"ocr-":"translation-")+r+".txt",C.href=URL.createObjectURL(new Blob([P],{type:"text/plain;charset=utf-8"})),C.click(),setTimeout(()=>URL.revokeObjectURL(C.href),3e4);return}(async()=>{try{Wt(P)||await navigator.clipboard.writeText(P),c.textContent=o?"Скопировано":"Copied"}catch{c.textContent=o?"Нет доступа к буферу обмена":"Clipboard unavailable"}})()};s.append(re({label:o?"Копировать":"Copy",size:"sm",variant:"ghost",onClick:()=>k(!1)}),re({label:"↓ TXT",size:"sm",variant:"ghost",onClick:()=>k(!0)}));const v=_("div");v.style.cssText="display:flex;align-items:center;justify-content:flex-end;gap:8px;flex-wrap:wrap";const g=()=>{const w=Xk(t,d.values()),P=Dl(w)!==Dl(t.edits),C=Jk(t,p.values()),A=JSON.stringify(C)!==JSON.stringify(t.ocrEdits);C?t.ocrEdits=C:delete t.ocrEdits,w?t.edits=w:delete t.edits,a.close(),P&&n(),(P||A)&&X1(t).catch(()=>!1).then(E=>{E||_e({title:o?"Правки останутся только в памяти этой вкладки":"Edits kept in this tab only"})})};return v.append(c,re({label:o?"Отмена":"Cancel",variant:"secondary",onClick:()=>a.close()}),re({label:o?"Сохранить":"Save",onClick:g})),a.append(_("strong",{textContent:i}),s,l,v),a.onclose=()=>a.remove(),a.onkeydown=w=>w.stopPropagation(),e.append(a),a.showModal(),{dialog:a,save:g}}function e2(e,t,n){const r=t[0]?.gid,o=new Map(t.map((s,l)=>[s.page,l])),a=new Set,i=[];for(const{href:s,label:l}of e){let c;try{c=new URL(s)}catch{continue}if(!["https://exhentai.org","https://e-hentai.org"].includes(c.origin)||c.username||c.password||!/^\/s\/[a-f0-9]+\/\d+-\d+\/?$/i.test(c.pathname))continue;const u=kr(c.pathname);if(!u||u.gid!==r||u.page>n||a.has(u.page))continue;const d=o.get(u.page);if(d!==void 0&&t[d]?.imgkey.toLowerCase()!==u.imgkey)continue;const p=l.replace(/https?:\/\/\S+/gi,"").replace(/\s+/g," ").trim().slice(0,100);i.push({page:u.page,path:c.pathname,text:p,index:d}),a.add(u.page)}return i.sort((s,l)=>s.page-l.page)}function t2(e,t){const n=Array.from(document.querySelectorAll('#cdiv .c6 a[href*="/s/"]'),r=>{const o=r.textContent.trim(),a=r.nextSibling?.nodeType===Node.TEXT_NODE?r.nextSibling.textContent:"";return{href:r.href,label:/^https?:/i.test(o)?a??"":o}});return e2(n,e,t)}function Rm(e,t){return e>0&&t>0&&e>t*1.05}function n2(e,t,n){if(e<0||e>=t||n.currentIsWide||n.nextIsWide)return null;const r=n.offset&1;if(n.firstPageSingle&&e===0&&r===0)return null;const o=e-(n.firstPageSingle?1:0)+r;if(o<0||o%2!==0)return null;const a=e+1;return a<t?a:null}function r2(e,t,n,r){if(n<=0)return 0;const o=n-1;if(t>0){const i=r.hasPartner?2:1;return Math.min(o,e+i)}const a=r.offset&1;if(r.firstPageSingle&&a===0){if(e===1)return 0;if(e===2||e===3)return 1}return Math.max(0,e-2)}function Dm(e){return"naturalWidth"in e?{w:e.naturalWidth||e.width,h:e.naturalHeight||e.height}:{w:e.width,h:e.height}}function o2(e,t,n,r=0){const o=Dm(e),a=Dm(t),i=Math.max(1,o.h,a.h),s=Math.max(1,Math.round(o.w/Math.max(1,o.h)*i)),l=Math.max(1,Math.round(a.w/Math.max(1,a.h)*i)),c=Math.max(0,Math.round(r)),u=document.createElement("canvas");u.width=s+l+c,u.height=i;const d=u.getContext("2d");return d&&(n?(d.drawImage(t,0,0,l,i),d.drawImage(e,l+c,0,s,i)):(d.drawImage(e,0,0,s,i),d.drawImage(t,s+c,0,l,i))),u}function a2(e,t){let n=0,r=-1/0,o=!1;return a=>{const{ctrlKey:i,deltaMode:s,deltaY:l,timeStamp:c}=a;if(i||!l||Math.abs(a.deltaX)>Math.abs(l))return;a.preventDefault(),a.stopImmediatePropagation();const u=s!==0||Math.abs(l)>=100;(c-r>140||n*l<0)&&(n=0,o=!1),r=c,!(o&&!u)&&(n+=l,!(!u&&Math.abs(n)<48)&&(o=!0,l>0?t():e()))}}function i2(e){const{root:t,trigger:n,settings:r,start:o}=e,a=De()==="ru",i=a?{left:"Листать влево",right:"Листать вправо",next:"Следующая страница",autoScroll:"Автопрокрутка",vertical:"Вертикальная лента",horizontal:"Горизонтальная лента",double:"Разворот",translate:"Перевод"}:{left:"Page left",right:"Page right",next:"Next page",autoScroll:"Auto-scroll",vertical:"Vertical strip",horizontal:"Horizontal strip",double:"Two pages",translate:"Translate"},s=_("div",{className:"ehx-lens-panel ehx-reading-panel"}),l=a?"Управление чтением":"Reading controls";s.setAttribute("role","group"),s.setAttribute("aria-label",l);const c=re({icon:"x",ariaLabel:a?"Закрыть":"Close",size:"icon",variant:"ghost",className:"ehx-lens-panel-btn",onClick:()=>v()}),u=a?"Скорость прокрутки":"Scroll speed",d=a?"Длинные страницы в ленте":"Auto-detect long pages",p=(w,P)=>_("div",{className:"ehx-lens-row--check"},[_("span",{textContent:w}),P]),h=_("div",{className:"ehx-reading-hint"});h.setAttribute("aria-live","polite");let x;const b=new Map,f=w=>{h.textContent=w||(x?a?"Нажмите клавишу. Delete убирает привязку.":"Press a key. Delete clears the binding.":a?"Нажмите кнопку справа, чтобы сменить клавишу.":"Click a key to change its binding."),b.forEach((P,C)=>{P.textContent=C===x?"…":Q1(r.shortcuts[C]),P.setAttribute("aria-label",i[C]+" · "+P.textContent),ct(P,C===x)})},y=()=>{He({shortcuts:r.shortcuts}),x=void 0,f()};if(s.append(_("div",{className:"ehx-lens-panel-header"},[_("strong",{textContent:l}),c]),_("strong",{textContent:u}),Va({min:10,max:300,step:5,value:r.scrollSpeed,ariaLabel:u,showValue:w=>w+(a?" пкс/с":" px/s"),onChange:w=>{r.scrollSpeed=w,He({scrollSpeed:w})}}),re({label:a?"Запустить автопрокрутку":"Start auto-scroll",onClick:()=>{v(),o()}}),_("div",{className:"ehx-reading-hint",textContent:a?"Касание или колесо останавливают ленту.":"Tap the page or use the wheel to stop."}),p(d,Qe({ariaLabel:d,checked:r.autoLongPages,onChange:w=>{r.autoLongPages=w,He({autoLongPages:w})}})),_("div",{className:"ehx-lens-panel-header"},[_("strong",{textContent:a?"Горячие клавиши":"Keyboard shortcuts"}),re({label:a?"Сбросить":"Reset",size:"sm",variant:"secondary",onClick:()=>{r.shortcuts={...Qo},y()}})]),h),e.chapters.length){const w=document.createElement("details"),P=document.createElement("summary");P.textContent=(a?"Страницы из комментариев":"Pages from comments")+" · "+e.chapters.length,P.style.cursor="pointer";const C=_("div");C.style.cssText="display:grid;gap:4px;max-height:180px;overflow:auto;padding:6px 0";for(const{index:A,page:E,text:L,path:M}of e.chapters){const q=document.createElement("a");q.href=M,q.target="_blank",q.rel="noopener noreferrer",q.style.cssText="display:block;padding:6px;overflow-wrap:anywhere;border-radius:6px;color:inherit;background:var(--ehx-secondary)",q.textContent="#"+E+(L?" · "+L:"")+(A===void 0?" ↗":""),A!==void 0&&(q.onclick=D=>{D.ctrlKey||D.metaKey||D.shiftKey||D.altKey||(D.preventDefault(),v(),e.jump(A))}),C.append(q)}w.append(P,C),s.firstElementChild?.after(w)}for(const w of Ci){if(w==="translate"&&!r.lensEnabled)continue;const P=re({size:"sm",variant:"secondary",className:"ehx-key-binding",onClick:()=>{x=w===x?void 0:w,f()}});b.set(w,P),s.append(p(i[w],P))}f(),t.append(s);const k=Ua(s,{ignore:[n],onDismiss:w=>v(w==="escape")});c.focus({preventScroll:!0});function v(w=!0){k(),s.remove(),e.onClose(),w&&n.isConnected&&n.focus({preventScroll:!0})}function g(w){if(!x||w.key==="Tab"||w.ctrlKey||w.altKey||w.metaKey||(w.preventDefault(),w.repeat||w.isComposing))return;const P=["Delete","Backspace"].includes(w.code)?"":w.code;if(P&&!em(P)){f(a?"Выберите другую букву, стрелку или цифру 2–9.":"Try another letter, arrow or digit 2–9.");return}const C=Ci.find(A=>A!==x&&P&&r.shortcuts[A]===P);if(C){f((a?"Занято · ":"Already assigned · ")+i[C]);return}r.shortcuts={...r.shortcuts,[x]:P},y()}return{handleKey:g,close:v}}const s2="ehx-reader-lightbox",Di="data:image/svg+xml,"+encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" width="1" height="1"/>'),l2=`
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
.__P__-lb-scroll-canvas[data-layout="scroll-v"] .__P__-lb-slot[data-ehx-zoom="fit"] img[data-long] {
  max-height: none;
  width: min(100%, 940px);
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
.__P__-reading-panel {
  width: min(330px, calc(100vw - 32px));
  max-height: calc(100dvh - 82px);
  overscroll-behavior: contain;
  gap: 8px;
}
.__P__-reading-panel > * { flex-shrink: 0; }
.__P__-reading-panel .__P__-key-binding { min-width: 90px; }
.__P__-reading-hint { color: var(--__P__-muted-foreground); line-height: 1.4; }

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
`;function Ht(e){const t=mt("svg",{width:16,height:16,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor","stroke-width":2,"stroke-linecap":"round","stroke-linejoin":"round","aria-hidden":"true"});for(const[n,r]of e)t.appendChild(mt(n,r));return t}const Ut={keyboard:()=>Ht([["rect",{x:2,y:5,width:20,height:14,rx:2}],["path",{d:"M6 9h.1M10 9h.1M14 9h.1M18 9h.1M6 12h.1M10 12h.1M14 12h.1M18 12h.1M8 15h8"}]]),pause:()=>Ht([["path",{d:"M8 5v14M16 5v14","stroke-width":4}]]),double:()=>Ht([["path",{d:"M2 5h6a4 4 0 0 1 4 4v11a3 3 0 0 0-3-3H2z"}],["path",{d:"M22 5h-6a4 4 0 0 0-4 4v11a3 3 0 0 1 3-3h7z"}]]),offset:()=>Ht([["path",{d:"M5 12h14"}],["path",{d:"M12 5v14"}]]),scrollV:()=>Ht([["rect",{x:4,y:3,width:9,height:8,rx:1.5}],["rect",{x:4,y:13,width:9,height:8,rx:1.5}],["path",{d:"M18 4v16"}],["path",{d:"m15 17 3 3 3-3"}]]),scrollH:()=>Ht([["rect",{x:3,y:4,width:8,height:9,rx:1.5}],["rect",{x:13,y:4,width:8,height:9,rx:1.5}],["path",{d:"M4 18h16"}],["path",{d:"m17 15 3 3-3 3"}]]),translate:()=>Ht([["path",{d:"m5 8 6 6"}],["path",{d:"m4 14 6-6 2-3"}],["path",{d:"M2 5h12"}],["path",{d:"M7 2h1"}],["path",{d:"m22 22-5-10-5 10"}],["path",{d:"M14 18h6"}]]),sliders:()=>Ht([["line",{x1:4,y1:21,x2:4,y2:14}],["line",{x1:4,y1:10,x2:4,y2:3}],["line",{x1:12,y1:21,x2:12,y2:12}],["line",{x1:12,y1:8,x2:12,y2:3}],["line",{x1:20,y1:21,x2:20,y2:16}],["line",{x1:20,y1:12,x2:20,y2:3}],["line",{x1:1,y1:14,x2:7,y2:14}],["line",{x1:9,y1:8,x2:15,y2:8}],["line",{x1:17,y1:16,x2:23,y2:16}]]),wheel:()=>Ht([["rect",{x:6,y:2,width:12,height:20,rx:6}],["line",{x1:12,y1:6,x2:12,y2:10}]]),rtl:()=>Ht([["path",{d:"m17 2 4 4-4 4"}],["path",{d:"M3 11v-1a4 4 0 0 1 4-4h14"}],["path",{d:"m7 22-4-4 4-4"}],["path",{d:"M21 13v1a4 4 0 0 1-4 4H3"}]]),reload:()=>Ht([["path",{d:"M21 12a9 9 0 1 1-2.64-6.36"}],["path",{d:"M21 3v6h-6"}]]),external:()=>Ht([["path",{d:"M15 3h6v6"}],["path",{d:"M10 14 21 3"}],["path",{d:"M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"}]]),download:()=>Ht([["path",{d:"M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"}],["polyline",{points:"7 10 12 15 17 10"}],["line",{x1:12,y1:15,x2:12,y2:3}]])};function c2(e){return new Promise((t,n)=>{const r=new Image;r.onload=()=>t(r),r.onerror=()=>n(new Error("Image load failed")),r.src=e})}function Er(e){return{src:e.resolvedSrc||Di,thumb:e.thumbSrc,width:e.width,height:e.height,alt:`Page ${e.page}`,data:e}}let oo=null;function wc(){if(!oo)return;const e=oo;oo=null,e.close()}function kc(e){wc(),Pt(s2,l2);const{resolver:t,galleryKey:n,settings:r}=e;if(t.pages.length===0)return;let o=r.viewMode,a=r.wheelAction,i=r.rtl,s=0,l=!1,c=!1,u=0,d=!1,p=0,h=Math.max(0,Math.min(t.pages.length-1,e.startIndex)),x=null,b=null,f=!1,y=!1,k=!1;const v=De()==="ru",g=v?"Управление чтением":"Reading controls",w=v?"Слайд-шоу":"Slideshow";let P,C=null;const A=H=>H==="scroll-v"||H==="scroll-h",E=t.pages.map(Er),L=Math.max(0,Math.min(E.length-1,e.startIndex)),M=_("div",{className:"ehx-reader-status"});M.hidden=!0;const q=(H,Z=!1)=>{M.textContent=H,M.classList.toggle("ehx-reader-status--error",Z),M.hidden=!1},D=()=>{M.hidden=!0,M.classList.remove("ehx-reader-status--error")},V=_("div",{className:"ehx-lb-scroll-vp"}),U=_("div",{className:"ehx-lb-scroll-canvas"});V.hidden=!0,V.appendChild(U);const F=[],B=new Map,G=new Map,J=new Set,te=new Set,de=new Set,S=new Set;let z=!1,N=!1,W=!1,$=null,se=null,R=null,j=null,ne=null,ce=null,ie=null,oe=null,be=null,he=null,Ae,ve;const Ve=H=>{if(!(!ve?.dialog.open||H.isComposing)&&(H.stopImmediatePropagation(),H.key==="Escape"||(H.ctrlKey||H.metaKey)&&H.key==="Enter")){if(H.preventDefault(),H.repeat)return;H.key==="Escape"?ve.dialog.close():ve.save()}};let Je=null,it=null,lt=!1,ue=!1,fe=null,Se=null;const Q=tk({viewport:V,horizontal:()=>o==="scroll-h",speed:()=>r.scrollSpeed,canRun:()=>!y&&A(o)&&!te.has(h),ready:()=>!!B.get(h)?.naturalWidth,onChange:H=>{if(!C)return;const Z=H?v?"Остановить прокрутку":"Stop auto-scroll":g;C.querySelector("svg")?.replaceWith(H?Ut.pause():Ut.keyboard()),C.setAttribute("aria-label",Z),Sb(C,Z),ct(C,H)}}),le=H=>{H&&(se&&(se.href=H.pageUrl),R&&(R.href=H.fullImgUrl||H.resolvedSrc||H.pageUrl))},ye=H=>`${t.pages[H]?.page??H+1} / ${t.getTotalPages()}`,$e=H=>{const Z=$?.element()?.querySelector(".ehx-ui-lightbox__counter");Z&&(Z.textContent=ye(H),Z.hidden=t.getTotalPages()<2)},Pe=H=>{!n||H<=0||(b!==null&&clearTimeout(b),b=setTimeout(()=>{b=null,Cr(n,{lastPage:H,totalPages:t.getTotalPages()})},1500))},Te=H=>{p=H===0?0:Math.max(40,Math.min(200,Math.round(H)));const Z=p===0?"fit":"custom";U.style.setProperty("--ehx-scroll-max-w",p===0?"100%":`${p}vw`);for(const T of F)T.dataset.ehxZoom=Z},Ue=async(H,Z=!1)=>{if(!l||y)return;const T=B.get(H),O=G.get(H);if(!(!T||!O||de.has(H))){de.add(H);try{const K=await um(O,Z);if(y||!l)return;B.get(H)===T&&(T.src=K)}catch(K){K instanceof na||_e({title:K instanceof Error?K.message:m("reader.lensTranslate"),variant:"destructive",duration:2400})}finally{de.delete(H)}}},Ze=()=>{for(const[H,Z]of B.entries()){const T=G.get(H);T&&Z.src!==T&&(Z.src=T)}},Ce=async H=>{if(y||J.has(H)||B.has(H))return;const Z=F[H],T=t.pages[H];if(!(!Z||!T)){J.add(H);try{const O=await t.resolvePage(H);if(y||!O.resolvedSrc)return;E[H]=Er(O);const K=document.createElement("img");K.alt=`Page ${O.page}`,K.loading="eager";const ge=new Promise((pe,Me)=>{K.addEventListener("load",()=>pe(),{once:!0}),K.addEventListener("error",()=>Me(new Error("Invalid image")),{once:!0})});if(K.src=O.resolvedSrc,Z.replaceChildren(K),B.set(H,K),G.set(H,O.resolvedSrc),await ge,y||B.get(H)!==K)return;K.toggleAttribute("data-long",r.autoLongPages&&Ei(K.naturalWidth,K.naturalHeight)),Z.classList.add("ehx-lb-slot--loaded"),te.delete(H),l&&Ue(H)}catch(O){if(y)return;te.add(H),B.delete(H),G.delete(H),Z.classList.remove("ehx-lb-slot--loaded");const K=O instanceof Vt?O.message:`${m("reader.loadingPage")} ${T.page} failed`;Z.replaceChildren(_("div",{className:"ehx-lb-placeholder ehx-lb-error",textContent:K}))}finally{J.delete(H)}}},Fe=async()=>{if(!(z||y||!A(o))){z=!0;try{for(;!y&&A(o)&&!ft();){const H=zo()==="safe"?0:2,Z=new Set([h,...S]);for(let K=1;K<=H;K+=1){const ge=h+K;ge<t.pages.length&&Z.add(ge)}const O=Array.from(Z).filter(K=>K>=0&&K<t.pages.length&&Math.abs(K-h)<=3&&!te.has(K)&&!B.has(K)&&!J.has(K)).sort((K,ge)=>{const pe=K>=h?0:1,Me=ge>=h?0:1;return pe!==Me?pe-Me:Math.abs(K-h)-Math.abs(ge-h)})[0];if(O===void 0)break;await Ce(O),t.loadMoreThumbPagesIfNeeded(O).then(K=>{K&&!y&&(rt(),ae())})}}finally{z=!1}}},je=new IntersectionObserver(H=>{for(const Z of H){const T=Number.parseInt(Z.target.dataset.ehxIdx||"-1",10);T<0||(Z.isIntersecting?(S.add(T),te.delete(T)):S.delete(T))}A(o)&&S.size>0&&Fe()},{root:V,rootMargin:"250px 250px",threshold:.01}),Ye=new Set,gt=new IntersectionObserver(H=>{if(!A(o))return;for(const pe of H){const Me=Number.parseInt(pe.target.dataset.ehxIdx||"-1",10);Me<0||(pe.isIntersecting?Ye.add(Me):Ye.delete(Me))}const Z=o==="scroll-h",T=V.getBoundingClientRect();let O=h,K=0;for(const pe of Ye){const Me=F[pe]?.getBoundingClientRect();if(!Me)continue;const et=Z?Math.min(T.right,Me.right)-Math.max(T.left,Me.left):Math.min(T.bottom,Me.bottom)-Math.max(T.top,Me.top);et>K&&(K=et,O=pe)}if(!K)return;h=O,$e(O);const ge=t.pages[O];le(ge),ge&&Pe(ge.page),Fe()},{root:V,threshold:[0,.35,.5,.65]}),rt=()=>{for(let H=F.length;H<t.pages.length;H+=1){const Z=t.pages[H];if(!Z)continue;const T=_("div",{className:"ehx-lb-slot",dataset:{ehxIdx:String(H),ehxZoom:p===0?"fit":"custom"}},[_("div",{className:"ehx-lb-placeholder",textContent:`${m("reader.loadingPage")} ${Z.page}...`})]);F.push(T),U.appendChild(T),N&&(je.observe(T),gt.observe(T))}},It=()=>{const H=$?.element(),Z=A(o);H&&H.classList.toggle("ehx-reader-scroll-active",Z),V.hidden=!Z,j&&ct(j,o==="double"),ne&&(ne.hidden=o!=="double"),ce&&ct(ce,o==="scroll-v"),ie&&ct(ie,o==="scroll-h"),oe&&(oe.hidden=Z);const T=$?.toolbar()?.querySelector(`[aria-label="${w}"]`);T&&(T.hidden=Z)},jt=H=>{h=Math.max(0,Math.min(t.pages.length-1,H)),W||(W=!0,rt()),V.dataset.layout=o,V.dir=o==="scroll-h"&&i?"rtl":"ltr",U.dataset.layout=o,U.dataset.rtl=i?"1":"0",Te(p),D(),It(),$e(h);const Z=F[h];Z&&Z.scrollIntoView({block:"start",inline:"center"}),requestAnimationFrame(()=>{if(!(y||!A(o))){if(Z&&Z.scrollIntoView({block:"start",inline:"center"}),!N){N=!0;for(const T of F)je.observe(T),gt.observe(T)}l&&(Ue(h),Ue(h+1)),Fe()}})},ht=(H,Z=!0)=>{Q.stop(),$?.pause();const T=A(o),O=A(H),K=T?h:$?.index()??L;o=H,Z&&(k=!0,He({viewMode:H})),O?(u+=1,jt(K)):(Ye.clear(),It(),$&&$.isOpen()&&(T?($.go(K),$.view()?.resize()):Rt()))},wt=H=>{if(Q.stop(),!$||!$.isOpen())return;if(A(o)){const O=Math.max(0,Math.min(t.pages.length-1,h+H));h=O,F[O]?.scrollIntoView({behavior:"smooth",block:"start",inline:"center"}),$e(O);return}const Z=$.index(),T=E.length;if(o==="double"){const O=r2(Z,H,T,{firstPageSingle:r.firstPageSingle,offset:s,hasPartner:d});O!==Z&&$.go(O);return}H>0?$.next():$.prev()},Zn=async(H,Z,T=!1)=>{if(!$||!$.isOpen()||$.index()!==H||A(o))return;const O=++u;d=!1;const ge=t.pages[H]?.resolvedSrc||Z.src;if(!ge||ge===Di){$.setDisplay(null);return}const pe=o==="double",Me=r.autoWideSingle&&Rm(Z.naturalWidth,Z.naturalHeight),et=pe?n2(H,t.pages.length,{firstPageSingle:r.firstPageSingle,offset:s,currentIsWide:Me}):null;if(!pe&&(!l||ue)){c&&(c=!1,$.view()?.setSource(Z,{size:{width:Z.naturalWidth||Z.width,height:Z.naturalHeight||Z.height},transition:{type:"fade"}})),$.setDisplay(null);return}l&&!ue&&!T&&q(m("reader.lensTranslating"));let Gt=null,wo=null;if(et!==null)try{const An=await t.resolvePage(et);if(O!==u||!$.isOpen()||$.index()!==H)return;if(An.resolvedSrc){E[et]=Er(An);const $d=await c2(An.resolvedSrc);if(O!==u||!$.isOpen()||$.index()!==H)return;r.autoWideSingle&&Rm($d.naturalWidth,$d.naturalHeight)||(Gt=$d,wo=An.resolvedSrc,d=!0)}}catch{}let hs=Z,Md=Gt;if(l&&!ue){try{hs=await dm(ge,T)}catch(An){if(O!==u||!$.isOpen())return;if(An instanceof na&&!Gt){D(),_e({title:m("reader.lensNoText"),duration:2e3}),$.setDisplay(null);return}}if(Gt&&wo)try{Md=await dm(wo,T)}catch{}if(O!==u||!$.isOpen()||$.index()!==H)return;D()}if(Md){const An=o2(hs,Md,i);c=!0,$.setDisplay(null),$.view()?.setSource(An,{size:{width:An.width,height:An.height},transition:{type:"fade"}})}else c&&(c=!1,$.view()?.setSource(Z,{size:{width:Z.naturalWidth||Z.width,height:Z.naturalHeight||Z.height},transition:{type:"fade"}})),$.setDisplay(hs!==Z?hs:null)},Rt=(H=!1)=>{if(!$||!$.isOpen()||A(o))return;const Z=$.image();!Z||!$.loaded()||Z.src===Di||Zn($.index(),Z,H)},Y=H=>{if(!r.lensEnabled||!$)return;const Z=H!==void 0?H:!lt;lt=Z,Je&&ct(Je,Z),Z?(it||(it=Yk(()=>Y(!1)),$.element()?.appendChild(it)),it.hidden=!1):it&&(it.hidden=!0)},ee=async()=>{if(!$||!$.isOpen()||f)return;const H=A(o)?h:$.index(),Z=t.pages[H];if(Z){f=!0,q(`${m("reader.loadingPage")} ${Z.page}...`);try{const T=await t.resolvePage(H,{forceNl:!0});if(!$.isOpen())return;T.resolvedSrc&&(E[H]=Er(T),le(T),A(o)?(B.delete(H),G.delete(H),F[H]?.classList.remove("ehx-lb-slot--loaded"),Ce(H)):$.index()===H&&$.setItems(E,H)),D()}catch(T){const O=T instanceof Vt||T instanceof Error?T.message:m("reader.reloadNl");q(O,!0),_e({title:O,variant:"destructive"})}finally{f=!1}}},ae=()=>{if(!(!$||!$.isOpen())&&!(t.pages.length<=E.length)){for(let H=E.length;H<t.pages.length;H+=1){const Z=t.pages[H];Z&&E.push(Er(Z))}A(o)||$.setItems(E,$.index())}},me=()=>{r.lensEnabled&&(l=!l,Ae&&(Ae.hidden=!l),he&&ct(he,l),A(o)?l?(Ue(h),Ue(h+1)):Ze():Rt())},we=()=>{if(Q.running())return Q.stop();ft()||(A(o)||ht("scroll-v",!1),Q.start())},Ne=()=>{if(Q.running())return Q.stop();if(P)return P.close();const H=$?.element();if(!C||!H)return;Y(!1),$?.pause();const Z=r.autoLongPages;C.setAttribute("aria-expanded","true"),P=i2({root:H,trigger:C,settings:r,start:we,chapters:t2(t.pages,t.getTotalPages()),jump:T=>{if(!A(o))return $?.go(T);h=T,F[T]?.scrollIntoView({block:"start",inline:"center"})},onClose:()=>{if(P=void 0,C?.setAttribute("aria-expanded","false"),y||r.autoLongPages===Z)return;for(const O of B.values())O.toggleAttribute("data-long",r.autoLongPages&&Ei(O.naturalWidth,O.naturalHeight));const T=$?.image();r.autoLongPages&&T&&!A(o)&&Ei(T.naturalWidth,T.naturalHeight)&&(k=!1,ht("scroll-v",!1))}})};$=Xu({items:E,index:L,preload:0,loop:!1,counter:!0,labels:{position:H=>ye(H-1),slideshow:w},thumbnails:r.showThumbnails&&E.some(H=>!!H.thumb),animate:r.animations,controls:["zoom","rotate","fullscreen","slideshow"],actions:()=>{C=xt(re({icon:Ut.keyboard(),variant:"secondary",size:"icon",ariaLabel:g,onClick:Ne}),{text:g,side:"bottom"}),C.setAttribute("aria-expanded","false"),j=xt(re({icon:Ut.double(),variant:"secondary",size:"icon",ariaLabel:m("reader.modeDouble"),onClick:()=>ht(o==="double"?"single":"double")}),{text:m("reader.modeDouble"),side:"bottom"}),ct(j,o==="double"),ne=xt(re({icon:Ut.offset(),variant:"secondary",size:"icon",ariaLabel:m("reader.offsetToggle"),onClick:()=>{s=s?0:1,ne&&ct(ne,s===1),Rt()}}),{text:m("reader.offsetToggle"),side:"bottom"}),ne.hidden=o!=="double",ct(ne,s===1),ce=xt(re({icon:Ut.scrollV(),variant:"secondary",size:"icon",ariaLabel:m("reader.modeScrollV"),onClick:()=>ht(o==="scroll-v"?"single":"scroll-v")}),{text:m("reader.modeScrollV"),side:"bottom"}),ct(ce,o==="scroll-v"),ie=xt(re({icon:Ut.scrollH(),variant:"secondary",size:"icon",ariaLabel:m("reader.modeScrollH"),onClick:()=>ht(o==="scroll-h"?"single":"scroll-h")}),{text:m("reader.modeScrollH"),side:"bottom"}),ct(ie,o==="scroll-h");const H=v?"Правка перевода":"Edit translation";Ae=xt(re({icon:Ht([["path",{d:"M4 20l4-1L21 6l-3-3L5 16zM15 6l3 3"}]]),variant:"secondary",size:"icon",ariaLabel:H,onClick:()=>{const T=$?.element();if(!$||!T||ve?.dialog.open)return;const O=A(o),K=O?h:$.index(),ge=O?G.get(K):t.pages[K]?.resolvedSrc||$.image()?.src,pe=ge&&vk(ge);if(!pe||!pe.blocks.length&&!pe.ocr.length){_e({title:v?"У страницы пока нет перевода":"No translation available for this page yet"});return}Q.stop(),$.pause(),P?.close(!1),Y(!1),ve=Qk(T,pe,()=>{O?Ue(K,!0):Rt()},t.pages[K]?.page??K+1)}}),{text:H,side:"bottom"}),Ae.hidden=!l,he=r.lensEnabled?xt(re({icon:Ut.translate(),variant:"secondary",size:"icon",ariaLabel:m("reader.lensTranslate"),onClick:me}),{text:m("reader.lensTranslate"),side:"bottom"}):null,he&&ct(he,l),Je=r.lensEnabled?xt(re({icon:Ut.sliders(),variant:"secondary",size:"icon",ariaLabel:m("reader.panel.title"),onClick:()=>Y()}),{text:m("reader.panel.title"),side:"bottom"}):null,Je&&ct(Je,lt),oe=xt(re({icon:Ut.wheel(),variant:"secondary",size:"icon",ariaLabel:m("reader.wheelAction"),onClick:()=>{a=a==="zoom"?"page":"zoom",He({wheelAction:a}),oe&&ct(oe,a==="page"),_e({title:`${m("reader.wheelAction")}: ${m(a==="zoom"?"reader.wheelZoom":"reader.wheelPage")}`,duration:1500})}}),{text:m("reader.wheelToggleHint"),side:"bottom"}),oe.hidden=A(o),ct(oe,a==="page"),be=xt(re({icon:Ut.rtl(),variant:"secondary",size:"icon",ariaLabel:m("reader.rtlToggle"),onClick:()=>{i=!i,Q.stop(),V.dir=o==="scroll-h"&&i?"rtl":"ltr",be&&ct(be,i),He({rtl:i}),U.dataset.rtl=i?"1":"0",Rt()}}),{text:m("reader.rtlToggle"),side:"bottom"}),ct(be,i);const Z=xt(re({icon:Ut.reload(),variant:"secondary",size:"icon",ariaLabel:m("reader.reloadNl"),onClick:()=>{ee()}}),{text:m("reader.reloadNl"),side:"bottom"});return se=xt(re({href:t.pages[L]?.pageUrl||"#",target:"_blank",icon:Ut.external(),variant:"secondary",size:"icon",ariaLabel:m("reader.openNative")}),{text:m("reader.openNative"),side:"bottom"}),R=xt(re({href:t.pages[L]?.fullImgUrl||t.pages[L]?.resolvedSrc||"#",target:"_blank",icon:Ut.download(),variant:"secondary",size:"icon",ariaLabel:m("reader.downloadPage")}),{text:m("reader.downloadPage"),side:"bottom"}),[j,ne,ce,ie,C,...he?[he,Ae]:[],...Je?[Je]:[],oe,be,Z,se,R]},layer:()=>M,ownsKey:H=>{if(ve?.dialog.open)return!0;if(!$)return!1;if(P)return P.handleKey(H),!0;if(H.ctrlKey||H.metaKey||H.altKey||H.isComposing)return!0;const Z=H.composedPath()[0];if(H.code==="Space"&&Z instanceof Element&&Z.closest("button"))return!0;const T=Ci.find(O=>H.code&&r.shortcuts[O]===H.code);if(!T)return Q.stop(),H.key==="ArrowLeft"||H.key==="ArrowRight"||A(o)&&H.code==="KeyP";if(H.preventDefault(),H.repeat&&!["left","right","next"].includes(T))return!0;switch(T){case"left":wt(i?1:-1);break;case"right":wt(i?-1:1);break;case"next":wt(1);break;case"autoScroll":we();break;case"translate":me();break;case"vertical":ce?.click();break;case"horizontal":ie?.click();break;case"double":j?.click();break}return!0},onOpen:H=>{const Z=H.element(),T=H.view()?.element;Z&&T&&T.parentNode===Z&&Z.insertBefore(V,T.nextSibling),x=new AbortController;const O=ii(()=>{ft()&&Q.stop()});x.signal.addEventListener("abort",O,{once:!0});const K={signal:x.signal,passive:!0};document.addEventListener("visibilitychange",Q.stop,K),window.addEventListener("blur",Q.stop,K),window.addEventListener("pagehide",Q.stop,K),V.addEventListener("pointerdown",Q.stop,K),V.addEventListener("wheel",Q.stop,K);const ge=a2(()=>wt(i?1:-1),()=>wt(i?-1:1));T?.addEventListener("wheel",pe=>{if(a==="page"){if(pe.ctrlKey)return;ge(pe);return}pe.shiftKey&&ge(pe)},{capture:!0,passive:!1,signal:x.signal}),V.addEventListener("wheel",pe=>{if(A(o)){if(pe.ctrlKey){pe.preventDefault(),Te((p===0?100:p)+(pe.deltaY<0?10:-10));return}o==="scroll-h"&&Math.abs(pe.deltaY)>Math.abs(pe.deltaX)&&(pe.preventDefault(),V.scrollLeft+=i?-pe.deltaY:pe.deltaY)}},{passive:!1,signal:x.signal}),A(o)?jt(L):It(),r.lensEnabled&&(fe=hk(pe=>{if(!(!l||y))if(A(o)){if(!pe){const Me=new Set([h,...S]);for(const et of Me)Ue(et,!0)}}else Rt(pe)}),Se=new AbortController,window.addEventListener("keydown",pe=>{!ve?.dialog.open&&pe.code==="Backquote"&&!pe.repeat&&l&&!A(o)&&(ue=!0,Rt(!0))},{signal:Se.signal}),window.addEventListener("keyup",pe=>{pe.code==="Backquote"&&ue&&(ue=!1,Rt(!1))},{signal:Se.signal}))},onChange:(H,Z,T)=>{if(A(o))return;$e(H),u+=1,d=!1,c=!1;const O=Z.data??t.pages[H];O&&(le(O),Pe(O.page),t.loadMoreThumbPagesIfNeeded(H).then(K=>{K&&(ae(),W&&rt())}),O.resolvedSrc?.startsWith("blob:")&&no(dc(O.gid,O.page,O.imgkey))!==O.resolvedSrc&&(O.resolvedSrc=void 0),O.resolvedSrc?D():(q(`${m("reader.loadingPage")} ${O.page}...`),t.resolvePage(H).then(K=>{T.isOpen()&&(E[H]=Er(K),T.index()===H&&(le(K),D(),K.resolvedSrc&&T.setItems(E,H)))}).catch(K=>{if(!T.isOpen()||T.index()!==H)return;const ge=K instanceof Vt||K instanceof Error?K.message:`Failed to load page ${O.page}`;q(ge,!0)})))},onLoad:(H,Z,T)=>{if(A(o)||H.src===Di)return;D();const O=T.index();if(r.autoLongPages&&!k&&Ei(H.naturalWidth,H.naturalHeight)){ht("scroll-v",!1);return}const K=Z.data??t.pages[O];le(K),Zn(O,H),t.prefetchNext(O,r.prefetchNext,(ge,pe)=>{E[ge]=Er(pe)})},onClose:()=>{y=!0,window.removeEventListener("keydown",Ve,!0),ve?.dialog.close(),Q.stop(),P?.close(!1),u+=1,x?.abort(),x=null,Se?.abort(),Se=null,fe?.(),fe=null,it?.remove(),it=null,lt=!1,ue=!1,je.disconnect(),gt.disconnect(),V.remove(),b!==null&&(clearTimeout(b),b=null),oo===$&&(oo=null)}}),oo=$,window.addEventListener("keydown",Ve,!0),$.open(L,e.origin?{from:e.origin}:void 0)}const Om="ehx:sp-fit",Bm="ehx:sp-strip",qm="data-ehx-sp-fit",Pc="data-ehx-sp-zoom",Hm=new Map;function en(e,t=15){const n=mt("svg",{width:t,height:t,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor","stroke-width":2,"stroke-linecap":"round","stroke-linejoin":"round","aria-hidden":"true"});for(const[r,o]of e)n.appendChild(mt(r,o));return n}const tn={back:()=>en([["path",{d:"m15 18-6-6 6-6"}]],16),first:()=>en([["polyline",{points:"11 17 6 12 11 7"}],["polyline",{points:"18 17 13 12 18 7"}]]),prev:()=>en([["polyline",{points:"15 18 9 12 15 6"}]]),next:()=>en([["polyline",{points:"9 18 15 12 9 6"}]]),last:()=>en([["polyline",{points:"13 17 18 12 13 7"}],["polyline",{points:"6 17 11 12 6 7"}]]),translate:()=>en([["path",{d:"m5 8 6 6"}],["path",{d:"m4 14 6-6 2-3"}],["path",{d:"M2 5h12"}],["path",{d:"M7 2h1"}],["path",{d:"m22 22-5-10-5 10"}],["path",{d:"M14 18h6"}]]),lightbox:()=>en([["rect",{x:3,y:3,width:18,height:18,rx:2}],["path",{d:"M8 14l3-3 4 4 3-3"}]]),reload:()=>en([["path",{d:"M21 12a9 9 0 1 1-2.64-6.36"}],["path",{d:"M21 3v6h-6"}]]),download:()=>en([["path",{d:"M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"}],["polyline",{points:"7 10 12 15 17 10"}],["line",{x1:12,y1:15,x2:12,y2:3}]]),similar:()=>en([["circle",{cx:11,cy:11,r:8}],["path",{d:"m21 21-4.3-4.3"}]]),fullscreen:()=>en([["path",{d:"M8 3H5a2 2 0 0 0-2 2v3"}],["path",{d:"M21 8V5a2 2 0 0 0-2-2h-3"}],["path",{d:"M3 16v3a2 2 0 0 0 2 2h3"}],["path",{d:"M16 21h3a2 2 0 0 0 2-2v-3"}]]),strip:()=>en([["rect",{x:3,y:3,width:18,height:12,rx:2}],["rect",{x:3,y:18,width:5,height:3,rx:1}],["rect",{x:9.5,y:18,width:5,height:3,rx:1}],["rect",{x:16,y:18,width:5,height:3,rx:1}]])};function d2(e){return e instanceof HTMLElement?e.tagName==="INPUT"||e.tagName==="TEXTAREA"||e.tagName==="SELECT"||e.isContentEditable:!1}function u2(){try{const e=localStorage.getItem(Om);if(e==="screen"||e==="width"||e==="height"||e==="original")return e}catch{}return"screen"}function p2(){try{if(localStorage.getItem(Bm)==="0")return!1}catch{}return!0}function h2(e,t){const n=Array.from(e.querySelectorAll('#gdt a[href*="/s/"]')),r=new Set,o=[];for(const a of n){const i=a.getAttribute("href")||"";let s=i;try{s=new URL(i,t).toString()}catch{}const l=kr(s);if(!l||r.has(l.page))continue;r.add(l.page);const c={page:l.page,imgkey:l.imgkey,gid:l.gid,pageUrl:s},d=a.querySelector("img")?.getAttribute("src")||"";if(d&&!d.startsWith("data:"))try{c.thumbSrc=new URL(d,t).toString()}catch{c.thumbSrc=d}else{const p=a.querySelector('div[style*="background"]')||a.firstElementChild||a,h=p.style,x=p.getAttribute("style")||a.getAttribute("style")||"",f=(h?.backgroundImage||""||x).match(/url\(\s*['"]?([^'")]+)['"]?\s*\)/i),y=(h?.backgroundPosition||x).match(/(-?\d+(?:px)?\s+-?\d+(?:px)?)/i),k=Number.parseInt(h?.width||"",10)||Number.parseInt(x.match(/(?:^|;|\s)width\s*:\s*(\d+)px/i)?.[1]||"",10),v=Number.parseInt(h?.height||"",10)||Number.parseInt(x.match(/(?:^|;|\s)height\s*:\s*(\d+)px/i)?.[1]||"",10);f?.[1]&&(c.bgImage=`url("${f[1]}")`,y?.[1]&&(c.bgPosition=y[1]),Number.isFinite(k)&&k>0&&(c.thumbW=k),Number.isFinite(v)&&v>0&&(c.thumbH=v))}o.push(c)}return o.sort((a,i)=>a.page-i.page)}function m2(){for(const e of Array.from(document.querySelectorAll("script"))){const t=e.textContent||"";if(!t.includes("showkey"))continue;const n=ra(t);if(n.showkey)return n.showkey}return null}function f2(){const e=document.getElementById("i1");if(!e)return()=>{};if(document.querySelector(".ehx-sp-header"))return()=>{};const t=[],n=ue=>{ue instanceof HTMLElement&&(t.push({el:ue,prev:ue.getAttribute("data-ehx-replaced")}),ue.setAttribute("data-ehx-replaced","1"))};n(e.querySelector("h1")),n(document.getElementById("i2")),n(document.getElementById("i4")),n(document.getElementById("i5")),n(document.getElementById("i6")),n(document.getElementById("i7")),n(document.querySelector(".dp"));let r=u2(),o=100,a=p2(),i=!1,s=null,l=null,c=!1;const u=document.querySelector('#i5 a[href*="/g/"]'),d=u?.href||"/",p=(e.querySelector("h1")?.textContent||document.title||"").trim(),h=document.createElement("header");h.className="ehx-sp-header";const x=document.createElement("div");x.className="ehx-sp-group ehx-sp-left";const b=document.createElement("a");b.className="ehx-sp-btn ehx-sp-back",b.href=d,b.title=m("sp.backToGallery"),b.append(tn.back());const f=document.createElement("span");f.textContent=m("sp.backToGallery"),b.append(f);const y=document.createElement("div");y.className="ehx-sp-meta";const k=document.createElement("div");k.className="ehx-sp-title",k.textContent=p,k.title=p;const v=document.createElement("div");v.className="ehx-sp-info",y.append(k,v),x.append(b,y);const g=document.createElement("div");g.className="ehx-sp-group ehx-sp-nav";const w=(ue,fe,Se,Q="")=>{const le=document.createElement("button");return le.type="button",le.className=Q?`ehx-sp-btn ${Q}`:"ehx-sp-btn",le.title=fe,le.setAttribute("aria-label",fe),le.append(ue),le.addEventListener("click",ye=>{ye.preventDefault(),Se()}),le},P=ue=>{const fe=Array.from(document.querySelectorAll("#i2 .sn a"));ue===0?fe[0]?.click():ue===1?document.querySelector("#i2 #prev")?.click():ue===2?document.querySelector("#i2 #next")?.click():ue===3&&fe[fe.length-1]?.click()},C=w(tn.first(),"First",()=>P(0),"ehx-sp-icon-btn"),A=w(tn.prev(),"Prev",()=>P(1),"ehx-sp-icon-btn"),E=document.createElement("span");E.className="ehx-sp-counter",E.textContent="1 / 1";const L=w(tn.next(),"Next",()=>P(2),"ehx-sp-icon-btn"),M=w(tn.last(),"Last",()=>P(3),"ehx-sp-icon-btn");g.append(C,A,E,L,M);const q=document.createElement("div");q.className="ehx-sp-group ehx-sp-right";const D=document.createElement("div");D.className="ehx-sp-seg";const V=new Map,U=[{mode:"screen",label:m("sp.fitScreen"),title:`${m("sp.fitScreen")} (1)`},{mode:"width",label:m("sp.fitWidth"),title:`${m("sp.fitWidth")} (2)`},{mode:"height",label:m("sp.fitHeight"),title:`${m("sp.fitHeight")} (3)`},{mode:"original",label:"1:1",title:`${m("sp.fitOriginal")} (4)`}],F=()=>{const ue=a?116:0;document.documentElement.style.setProperty("--ehx-sp-chrome",`${56+ue}px`)},B=ue=>{o=Math.max(50,Math.min(250,Math.round(ue))),de.textContent=`${o}%`,o===100?(document.documentElement.removeAttribute(Pc),document.documentElement.style.removeProperty("--ehx-sp-zoom")):(document.documentElement.setAttribute(Pc,"custom"),document.documentElement.style.setProperty("--ehx-sp-zoom",String(o)))},G=ue=>{r=ue,B(100),document.documentElement.setAttribute(qm,ue);for(const[fe,Se]of V.entries())Se.dataset.active=fe===ue?"1":"0";try{localStorage.setItem(Om,ue)}catch{}};for(const ue of U){const fe=document.createElement("button");fe.type="button",fe.className="ehx-sp-seg-btn",fe.textContent=ue.label,fe.title=ue.title,fe.addEventListener("click",()=>G(ue.mode)),V.set(ue.mode,fe),D.append(fe)}const J=document.createElement("div");J.className="ehx-sp-seg";const te=document.createElement("button");te.type="button",te.className="ehx-sp-seg-btn",te.textContent="−",te.title="Zoom out",te.addEventListener("click",()=>B(o-15));const de=document.createElement("button");de.type="button",de.className="ehx-sp-seg-btn ehx-sp-zoom-lbl",de.textContent="100%",de.title="Reset zoom",de.addEventListener("click",()=>B(100));const S=document.createElement("button");S.type="button",S.className="ehx-sp-seg-btn",S.textContent="+",S.title="Zoom in",S.addEventListener("click",()=>B(o+15)),J.append(te,de,S);const z=w(tn.translate(),`${m("reader.lensTranslate")} (T)`,()=>{const ue=document.getElementById("img");if(!ue||i)return;if(s&&l&&ue.src!==l){ue.src=l,z.dataset.active="0";return}const fe=ue.currentSrc||ue.src;fe&&(l=fe,i=!0,z.dataset.active="1",um(fe).then(Se=>{if(c)return;const Q=document.getElementById("img");Q&&(s=Se,Q.src=Se)}).catch(Se=>{z.dataset.active="0",Se instanceof na?_e({title:m("reader.lensNoText"),duration:2e3}):_e({title:Se instanceof Error?Se.message:m("reader.lensTranslate"),variant:"destructive",duration:2400})}).finally(()=>{i=!1}))},"ehx-sp-icon-btn");let N=Hm.get(d)??{thumbs:[],totalPages:0,nextUrl:null};const W=()=>{const ue=kr(location.href),fe=document.getElementById("img"),Se=ra(document.documentElement.innerHTML||""),Q=l||fe?.currentSrc||fe?.src||Se.src||void 0,le=yt(d),ye=N.thumbs.length>0?N.thumbs.map(Te=>({page:Te.page,imgkey:Te.imgkey,gid:Te.gid,pageUrl:Te.pageUrl,thumbSrc:Te.thumbSrc,resolvedSrc:ue&&Te.page===ue.page?Q:void 0,nl:ue&&Te.page===ue.page&&Se.nl||void 0,fullImgUrl:ue&&Te.page===ue.page&&Se.fullImgUrl||void 0})):ue?[{page:ue.page,imgkey:ue.imgkey,gid:ue.gid,pageUrl:location.href,resolvedSrc:Q,nl:Se.nl||void 0,fullImgUrl:Se.fullImgUrl||void 0}]:[];if(ye.length===0)return;const $e=ue?Math.max(0,ye.findIndex(Te=>Te.page===ue.page)):0,Pe=uc({gid:le?.gid??ue?.gid??0,token:le?.token,pages:ye,totalPages:N.totalPages||ye.length,nextThumbPageUrl:N.nextUrl,initialShowkey:m2()||Se.showkey});kc({resolver:Pe,startIndex:$e,galleryKey:le?.key??null,origin:fe||void 0,settings:Qt()})},$=w(tn.lightbox(),"Lightbox (Double / Scroll)",W,"ehx-sp-icon-btn"),se=w(tn.reload(),`${m("reader.reloadNl")} (R)`,()=>{document.querySelector("#i6 #loadfail")?.click()},"ehx-sp-icon-btn"),R=document.createElement("a");R.className="ehx-sp-btn ehx-sp-icon-btn",R.target="_blank",R.rel="noopener noreferrer",R.title=m("reader.downloadPage"),R.append(tn.download());const j=document.createElement("a");j.className="ehx-sp-btn ehx-sp-icon-btn",j.title=m("sp.similar"),j.append(tn.similar());const ne=w(tn.fullscreen(),`${m("reader.fullscreen")} (F)`,()=>{document.fullscreenElement?document.exitFullscreen?.():document.documentElement.requestFullscreen?.()},"ehx-sp-icon-btn"),ce=w(tn.strip(),`${m("sp.toggleStrip")} (G)`,()=>{a=!a,ie.dataset.collapsed=a?"0":"1",ce.dataset.active=a?"1":"0",F();try{localStorage.setItem(Bm,a?"1":"0")}catch{}},"ehx-sp-icon-btn");ce.dataset.active=a?"1":"0",q.append(D,J,z,$,se,R,j,ne,ce),h.append(x,g,q);const ie=document.createElement("div");ie.className="ehx-sp-strip",ie.dataset.collapsed=a?"0":"1";const oe=document.createElement("div");oe.className="ehx-sp-strip-track",ie.append(oe),e.insertBefore(h,e.firstChild),document.body.appendChild(ie);const be=()=>{const ue=Array.from(document.querySelectorAll("#i2 .sn div span")),fe=ue[0]?.textContent?.trim()||"1",Se=ue[1]?.textContent?.trim()||"?",Q=`${fe} / ${Se}`;E.textContent!==Q&&(E.textContent=Q);const le=document.querySelector("#i4 > div:first-child")?.textContent?.trim()||"";v.textContent!==le&&(v.textContent=le);const ye=document.querySelector('#i7 a[href*="fullimg"]'),$e=document.getElementById("img");R.href=ye?.href||$e?.currentSrc||$e?.src||"#";const Pe=document.querySelector('#i6 a[href*="f_shash"]');Pe?.href?(j.href=Pe.href,j.hidden=!1):j.hidden=!0;const Te=Number.parseInt(fe,10),Ue=Array.from(oe.querySelectorAll(".ehx-sp-thumb"));let Ze=null;for(const Ce of Ue){const je=Number.parseInt(Ce.dataset.page||"0",10)===Te;Ce.dataset.active=je?"1":"0",je&&(Ze=Ce)}Ze&&Ze.scrollIntoView({behavior:"smooth",inline:"center",block:"nearest"}),$e&&$e.src!==s&&(l=$e.currentSrc||$e.src||null,s=null,z.dataset.active="0")};let he=!1,Ae=null;const ve=()=>{if(oe.replaceChildren(),N.thumbs.length===0){const fe=document.createElement("span");if(fe.className="ehx-sp-strip-msg",he)fe.textContent=m("sp.loadingStrip");else if(Ae){fe.textContent=Ae+" ";const Se=document.createElement("button");Se.type="button",Se.className="ehx-sp-btn",Se.textContent="Retry",Se.addEventListener("click",()=>{u?.href&&Ve(u.href)}),oe.append(fe,Se);return}oe.append(fe);return}const ue=kr(location.href);for(const fe of N.thumbs){const Se=document.createElement("a");if(Se.className="ehx-sp-thumb",Se.href=fe.pageUrl,Se.dataset.page=String(fe.page),Se.dataset.active=ue?.page===fe.page?"1":"0",Se.title=`Page ${fe.page}`,fe.thumbSrc){const le=document.createElement("img");le.src=fe.thumbSrc,le.alt=String(fe.page),le.loading="lazy",Se.append(le)}else if(fe.bgImage){const le=document.createElement("div");le.className="ehx-sp-thumb-sprite",le.style.backgroundImage=fe.bgImage,fe.bgPosition&&(le.style.backgroundPosition=fe.bgPosition),fe.thumbW&&(le.style.width=`${fe.thumbW}px`),fe.thumbH&&(le.style.height=`${fe.thumbH}px`),Se.append(le)}const Q=document.createElement("span");Q.className="ehx-sp-thumb-num",Q.textContent=String(fe.page),Se.append(Q),Se.addEventListener("click",le=>{le.ctrlKey||le.metaKey||le.shiftKey||le.button!==0||typeof window.load_image=="function"&&(le.preventDefault(),window.load_image(fe.page,fe.imgkey))}),oe.append(Se)}if(N.nextUrl){const fe=document.createElement("button");fe.type="button",fe.className="ehx-sp-more-btn",fe.textContent=m("sp.loadMore"),fe.addEventListener("click",()=>{N.nextUrl&&Ve(N.nextUrl)}),oe.append(fe)}be()},Ve=async ue=>{if(!(he||c)){he=!0,Ae=null,N.thumbs.length===0&&ve();try{const fe=await tt({method:"GET",url:ue,priority:6,kind:"page"});if(c)return;const Se=kn(fe.text),Q=fe.finalUrl||ue,le=h2(Se,Q),ye=new Set(N.thumbs.map(Pe=>Pe.page));for(const Pe of le)ye.has(Pe.page)||(ye.add(Pe.page),N.thumbs.push(Pe));N.thumbs.sort((Pe,Te)=>Pe.page-Te.page);const $e=gm(Se);$e>0&&(N.totalPages=$e),N.nextUrl=lc(Se,Q),Hm.set(d,N)}catch(fe){Ae=fe instanceof Error?fe.message:"Failed to load thumbnails"}finally{he=!1,c||ve()}}};G(r),F(),be(),N.thumbs.length>0?ve():u?.href&&Ve(u.href);const Je=ue=>{ue.ctrlKey&&(ue.preventDefault(),B(o+(ue.deltaY<0?10:-10)))},it=ue=>{if(!(ue.ctrlKey||ue.metaKey||ue.altKey||d2(ue.target)))switch(ue.key){case"1":ue.preventDefault(),G("screen");break;case"2":ue.preventDefault(),G("width");break;case"3":ue.preventDefault(),G("height");break;case"4":ue.preventDefault(),G("original");break;case"t":case"T":ue.preventDefault(),z.click();break;case"g":case"G":ue.preventDefault(),ce.click();break;case"f":case"F":ue.preventDefault(),ne.click();break;case"r":case"R":ue.preventDefault(),se.click();break}},lt=new MutationObserver(ue=>{if(!ue.every(fe=>h.contains(fe.target))){for(const fe of["i2","i4","i5","i6","i7"]){const Se=document.getElementById(fe);Se&&!Se.hasAttribute("data-ehx-replaced")&&n(Se)}be()}});return lt.observe(e,{childList:!0,subtree:!0}),window.addEventListener("wheel",Je,{passive:!1}),document.addEventListener("keydown",it),()=>{c=!0,lt.disconnect(),window.removeEventListener("wheel",Je),document.removeEventListener("keydown",it),h.remove(),ie.remove();for(const ue of t)ue.prev===null?ue.el.removeAttribute("data-ehx-replaced"):ue.el.setAttribute("data-ehx-replaced",ue.prev);document.documentElement.removeAttribute(qm),document.documentElement.removeAttribute(Pc),document.documentElement.style.removeProperty("--ehx-sp-zoom"),document.documentElement.style.removeProperty("--ehx-sp-chrome")}}const Sc=20,g2=300*1e3,x2=900*1e3,Cc="ehx-nav-progress",b2=new Set(["galleryList","favorites","galleryDetail","torrents","toplist","ehPage","uconfig","mytags"]);class _2{constructor(t=Sc){this.maxEntries=t}map=new Map;get(t,n=Date.now()){const r=this.map.get(t);if(!r)return null;const o=r.page==="galleryDetail"?x2:g2;return n-r.cachedAt>o?(this.map.delete(t),null):(this.map.delete(t),this.map.set(t,r),r)}put(t){for(this.map.delete(t.url),this.map.set(t.url,t);this.map.size>this.maxEntries;){const n=this.map.keys().next().value;if(n===void 0)break;this.map.delete(n)}}updateScroll(t,n){const r=this.map.get(t);r&&(r.scrollY=n)}delete(t){return this.map.delete(t)}clear(){this.map.clear()}get size(){return this.map.size}}const ia=new _2(Sc),Oi=new Set;let ao=0,Bi=null;const io=new Map;function v2(){return ia.size}function y2(){ia.clear()}function qi(e,t){try{const n=t??(typeof location<"u"?location.href:void 0),r=n?new URL(e,n):new URL(e);return r.hash="",r.toString()}catch{return null}}function so(e,t){const n=typeof location<"u"?location:void 0;if(!n)return!1;let r;try{r=new URL(e,n.origin+n.pathname+n.search)}catch{return!1}if(r.protocol!=="https:"||r.origin!==n.origin)return!1;const o=kt(r.hostname);if(o!=="exhentai"&&o!=="ehentai"||Rd({pathname:r.pathname})||/[?&](?:inline_set=|logout\b|act=Login\b)/i.test(r.search))return!1;const a=$r({hostname:r.hostname,pathname:r.pathname,search:r.search});return b2.has(a)}function sa(e){let t=document.getElementById(Cc);e?(t||(t=document.createElement("div"),t.id=Cc,t.setAttribute("data-ehx-persist","1"),t.style.cssText="position:fixed;top:0;left:0;height:2px;width:0;z-index:2147483640;background:var(--ehx-primary,#3b82f6);transition:width 220ms ease,opacity 180ms ease;pointer-events:none;",document.documentElement.appendChild(t)),t.style.opacity="1",t.style.width="30%",requestAnimationFrame(()=>{t&&(t.style.width="78%")})):t&&(t.style.width="100%",t.style.opacity="0",setTimeout(()=>{t&&t.style.opacity==="0"&&(t.style.width="0")},220))}function w2(e){return!!(/kokomade|sadpanda/i.test(e)&&e.length<4e3||/bounce_login\.php/i.test(e)&&!/id="nb"/i.test(e))}function k2(e,t,n){const r=[],o=[];for(const i of Array.from(t.querySelectorAll("script"))){const s=i.getAttribute("src");if(s){try{const c=new URL(s,e);c.pathname.startsWith("/z/")&&!c.username&&!c.password&&(c.origin===new URL(e).origin||c.origin==="https://ehgt.org")&&r.push(c.href)}catch{}continue}const l=i.textContent?.trim()??"";l&&(l.includes("messageID")||l.includes("__ehxUserscriptLoaded")||l.length>25e3||o.push(l))}const a=t.body.cloneNode(!0);for(const i of Array.from(a.querySelectorAll('script, #ehx-root, [data-ehx-persist="1"]')))i.remove();return{url:e,title:t.title,bodyHtml:a.innerHTML,page:n,scrollY:0,cachedAt:Date.now(),scripts:r,inlineScripts:o}}function P2(){for(const e of Array.from(document.querySelectorAll("script[src]")))e.src&&Oi.add(e.src)}async function S2(e){Oi.has(e)||(Oi.add(e),await new Promise(t=>{const n=document.createElement("script");n.src=e,n.async=!1,n.onload=()=>t(),n.onerror=()=>{Oi.delete(e),t()},(document.head??document.documentElement).appendChild(n)}))}async function C2(e){for(const n of e.scripts)await S2(n);if(e.inlineScripts.some(n=>n.includes("rangebar"))){const n=document.getElementById("rangebar");n&&(n.textContent="")}for(const n of e.inlineScripts)try{const r=document.createElement("script");r.textContent=n,document.body.appendChild(r),r.remove()}catch(r){zd("nav",`inline script hydration skipped: ${String(r)}`)}if(e.page==="mytags"){const n=window;try{n.jscolor?.install?.()}catch{}}}function E2(e){const t=document.body;if(!t)return;const n=[];for(const a of Array.from(t.childNodes))a instanceof HTMLElement&&(a.id==="ehx-root"||a.getAttribute("data-ehx-persist")==="1")||n.push(a);for(const a of n)t.removeChild(a);const r=document.createElement("template");r.innerHTML=e;const o=document.getElementById("ehx-root");o&&o.parentNode===t?t.insertBefore(r.content,o):t.appendChild(r.content)}function A2(){typeof document>"u"||!document.body||P2()}async function la(e,t={}){const n=qi(e);if(!n||!so(n))return location.href=e,!1;const r=t.restoreScroll?Bi:qi(location.href);r&&(ia.updateScroll(r,window.scrollY),io.delete(r),io.set(r,window.scrollY),io.size>Sc&&io.delete(io.keys().next().value));const o=++ao;let a=t.forceRefresh?null:ia.get(n);if(!a){sa(!0);try{const u=await tt({method:"GET",url:n,priority:15,kind:"page",timeout:2e4});if(o!==ao)return!1;if(u.status<200||u.status>=300||w2(u.text)||new URL(u.finalUrl||n).origin!==location.origin)return sa(!1),location.href=e,!1;const d=kn(u.text),p=new URL(n),h=$r({hostname:p.hostname,pathname:p.pathname,search:p.search});a=k2(n,d,h),ia.put(a)}catch(u){return o!==ao?!1:(sa(!1),u instanceof Vt?(_e({title:m("antiban.toast"),variant:"destructive"}),!1):(location.href=e,!1))}sa(!1)}if(o!==ao)return!1;ap(),t.pushState!==!1&&history.pushState({ehxSpa:!0,url:n},a.title,e),document.title=a.title,Bi=n;const i=document.documentElement,s=String(o),l=()=>{i.dataset.ehxSwap===s&&delete i.dataset.ehxSwap};i.matches('[data-ehx-ui~="shadcn"]')&&(i.dataset.ehxSwap=s);const c=setTimeout(l,4e3);try{if(E2(a.bodyHtml),await C2(a),o!==ao)return!1;H_(a.page),window.dispatchEvent(new CustomEvent("ehx:soft-nav",{detail:{url:n,page:a.page}})),window.scrollTo({top:t.restoreScroll?io.get(n)??a.scrollY:0,behavior:"instant"})}finally{clearTimeout(c),l()}return!0}function L2(){A2(),Bi=qi(location.href);const e=r=>{if(r.defaultPrevented||r.button!==0||r.ctrlKey||r.metaKey||r.shiftKey||r.altKey)return;const a=r.target?.closest("table.ptt td, table.ptb td");if(!a||a.classList.contains("ptds")||a.classList.contains("ptdd"))return;const i=a.querySelector("a[href]");i&&so(i.href)&&(r.preventDefault(),r.stopImmediatePropagation(),la(i.href,{pushState:!0}))},t=r=>{if(r.defaultPrevented||r.button!==0||r.ctrlKey||r.metaKey||r.shiftKey||r.altKey)return;const a=r.target?.closest("a[href]");if(!a||a.hasAttribute("download")||a.target&&a.target!=="_self")return;const i=a.getAttribute("onclick")?.trim()??"";if(i&&!/^return\s+false;?$/i.test(i))return;const s=a.getAttribute("href")??"";if(!(!s||s.startsWith("#")||/^javascript:/i.test(s))&&so(a.href)){try{const l=new URL(a.href);if(l.hash&&l.origin===location.origin&&l.pathname===location.pathname&&l.search===location.search)return}catch{return}r.preventDefault(),la(a.href,{pushState:!0})}},n=()=>{if(Bi===qi(location.href)){++ao,sa(!1);return}so(location.href)?la(location.href,{pushState:!1,restoreScroll:!0}):location.reload()};return document.addEventListener("click",e,!0),document.addEventListener("click",t),window.addEventListener("popstate",n),()=>{document.removeEventListener("click",e,!0),document.removeEventListener("click",t),window.removeEventListener("popstate",n),document.getElementById(Cc)?.remove()}}const Hi="data-ehx-tag-copy",T2=".gt, .gtl, .gtw, .ehx-hero-tag",Um=".gt, .gtl, .gtw";function Ui(e){const t=e.getAttribute("title")?.trim()??"";if(t){const s=t.indexOf(":");if(s>0){const l=t.slice(0,s).trim().toLowerCase(),c=t.slice(s+1).trim();if(c)return{ns:l,name:c,raw:`${l}:${c}`}}return{ns:"",name:t,raw:t}}const n=e.getAttribute("id")?.trim()??"";if(n.startsWith("td_")||n.startsWith("ta_")){const s=n.slice(3).replace(/_/g," "),l=s.indexOf(":");if(l>0){const c=s.slice(0,l).trim().toLowerCase(),u=s.slice(l+1).trim();if(u)return{ns:c,name:u,raw:`${c}:${u}`}}if(s)return{ns:"",name:s,raw:s}}const o=(e.getAttribute("href")??"").match(/\/tag\/([^?#]+)/i);if(o?.[1]){let s=o[1];try{s=decodeURIComponent(s.replace(/\+/g," "))}catch{s=s.replace(/\+/g," ")}const l=s.indexOf(":");if(l>0){const c=s.slice(0,l).trim().toLowerCase(),u=s.slice(l+1).trim();if(u)return{ns:c,name:u,raw:`${c}:${u}`}}if(s.trim())return{ns:"",name:s.trim(),raw:s.trim()}}const a=e.getAttribute("data-ehx-ns")?.trim().toLowerCase()??"",i=(e.textContent??"").replace(/[✓]/g,"").trim();return i?{ns:a,name:i,raw:a?`${a}:${i}`:i}:null}function Ec(e){const t=e.name.trim(),n=e.ns.trim(),o=/\s/.test(t)?`"${t}$"`:`${t}$`;return n?`${n}:${o}`:o}function M2(e,t){const n=e.ns?`${e.ns}:${e.name}`:e.name,r=encodeURIComponent(n).replace(/%20/g,"+").replace(/%3A/gi,":");return`${t.replace(/\/+$/,"")}/tag/${r}`}function Ac(e,t=!1){const n="http://www.w3.org/2000/svg",r=document.createElementNS(n,"svg");r.setAttribute("viewBox","0 0 16 16"),r.setAttribute("width","12"),r.setAttribute("height","12"),r.setAttribute("aria-hidden","true");const o=document.createElementNS(n,"path");o.setAttribute("fill","none"),o.setAttribute("stroke","currentColor"),o.setAttribute("stroke-width","1.6"),o.setAttribute("stroke-linejoin","round"),o.setAttribute("stroke-linecap","round"),o.setAttribute("d",t?"M2 8l4 4 8-8":"M6 6h8v8H6z M3 10H2V2h8v1"),r.append(o),e.replaceChildren(r)}function Fm(e,t){const n=()=>{_e({title:`${m("tag.copied")}: ${e}`,variant:"success",duration:1600}),t&&(Ac(t,!0),t.classList.add("ehx-tag-copy-btn--ok"),setTimeout(()=>{t.isConnected&&(Ac(t),t.classList.remove("ehx-tag-copy-btn--ok"))},900))};if(Wt(e)){n();return}navigator.clipboard?.writeText&&navigator.clipboard.writeText(e).then(n,()=>{})}function $2(e){const t=e==="galleryList"||e==="favorites",n=e==="galleryDetail";if(!t&&!n)return{apply:()=>{},cleanup:()=>{}};const r=[],o=()=>{const s=t?Um:".ehx-hero-tag",l=Array.from(document.querySelectorAll(s));for(const c of l){if(c.querySelector(`[${Hi}="1"]`)||c.parentElement?.querySelector(`[${Hi}="1"]`)&&n)continue;const u=Ui(c);if(!u)continue;const d=Ec(u),p=document.createElement("button");p.type="button",p.className="ehx-tag-copy-btn",p.setAttribute(Hi,"1"),p.title=`${m("tag.copy")}: ${d}`,p.setAttribute("aria-label",`${m("tag.copy")}: ${d}`),Ac(p),p.addEventListener("click",h=>{h.preventDefault(),h.stopPropagation(),h.stopImmediatePropagation(),Fm(d,p)}),c.appendChild(p),r.push(p)}},a=s=>{if(!t||s.button!==0||s.altKey||s.shiftKey)return;const l=s.target;if(!l||l.closest(`[${Hi}="1"]`))return;const c=l.closest(Um);if(!c)return;const u=Ui(c);if(!u)return;const d=M2(u,location.origin);if(s.preventDefault(),s.stopImmediatePropagation(),s.ctrlKey||s.metaKey){window.open(d,"_blank","noopener,noreferrer");return}if(so(d)){la(d,{pushState:!0});return}location.href=d},i=s=>{const c=s.target?.closest(T2);if(!c)return;const u=Ui(c);u&&(s.preventDefault(),s.stopPropagation(),Fm(Ec(u)))};return t&&document.addEventListener("click",a,!0),document.addEventListener("contextmenu",i,!0),o(),{apply:o,cleanup:()=>{t&&document.removeEventListener("click",a,!0),document.removeEventListener("contextmenu",i,!0);for(const s of r)s.remove();r.length=0}}}const ca="ehx:tag-colors-changed",nn="search.tagSuggest",da="cache",jm="settings",Wm=1440*60*1e3,N2=150,Km={showChips:!0,cacheTtlDays:1};function Vm(e){if(!e||typeof e!="object"||Array.isArray(e))return{};const t={};for(const[n,r]of Object.entries(e)){const o=Bo(n);o&&typeof r=="string"&&/^#[0-9a-f]{6}$/i.test(r.trim())&&(t[o]=r.trim().toLowerCase())}return t}function Gm(e){return typeof e!="number"||!Number.isFinite(e)?Km.cacheTtlDays:Math.max(1,Math.min(365,Math.round(e)))}function Ft(){const e=Nt(nn,jm,{});return{showChips:typeof e?.showChips=="boolean"?e.showChips:Km.showChips,cacheTtlDays:Gm(e?.cacheTtlDays),colors:Vm(e?.colors)}}function Lc(e){const t=Ft(),n={showChips:typeof e.showChips=="boolean"?e.showChips:t.showChips,cacheTtlDays:e.cacheTtlDays!==void 0?Gm(e.cacheTtlDays):t.cacheTtlDays,colors:e.colors!==void 0?Vm(e.colors):t.colors};return Dt(nn,jm,n),e.colors!==void 0&&typeof window<"u"&&window.dispatchEvent(new Event(ca)),n}function Tc(){return Ft().cacheTtlDays*Wm}let ua=null;function z2(e){let t=e;if(typeof t=="string")try{t=JSON.parse(t)}catch{return[]}if(!t||typeof t!="object"||!("tags"in t))return[];const n=t.tags;if(!n||typeof n!="object"||Array.isArray(n))return[];const r=[];for(const[o,a]of Object.entries(n)){if(!a||typeof a!="object")continue;const i=a;if(typeof i.tn!="string"||i.tn.length===0)continue;const s=typeof i.ns=="string"?i.ns:"",l={id:o,ns:s,tn:i.tn};typeof i.mid=="number"&&Number.isFinite(i.mid)&&(l.mid=i.mid),typeof i.mns=="string"&&i.mns.length>0&&(l.mns=i.mns),typeof i.mtn=="string"&&i.mtn.length>0&&(l.mtn=i.mtn),r.push(l)}return r}function Mc(e,t){if(ua)return ua;const n=Nt(nn,da,{}),r=new Map;if(n&&typeof n=="object")for(const[o,a]of Object.entries(n))a&&typeof a=="object"&&typeof a.ts=="number"&&Array.isArray(a.items)&&e-a.ts<t&&r.set(o,a);return Ym(r),ua=r,r}function Ym(e){for(;e.size>N2;){const t=e.keys().next().value;if(t===void 0)break;e.delete(t)}}function I2(e){const t={};for(const[n,r]of e.entries())t[n]=r;Dt(nn,da,t)}function R2(){ua=new Map,Dt(nn,da,{})}function D2(e){const t=Date.now(),n=Ft().cacheTtlDays*Wm,r=Nt(nn,da,{});let o=0;const a={};if(r&&typeof r=="object")for(const[i,s]of Object.entries(r))s&&typeof s=="object"&&typeof s.ts=="number"&&Array.isArray(s.items)&&t-s.ts<n?a[i]=s:o+=1;return ua=null,Dt(nn,da,a),o}function Xm(){const e=Date.now(),t=Tc(),n=Mc(e,t);let r=0;for(const o of n.values())e-o.ts<t&&(r+=1);return r}function O2(e,t=Tc()){const n=e.trim().toLowerCase();if(n.length<2)return!1;const r=Date.now(),a=Mc(r,t).get(n);return!!(a&&r-a.ts<t)}function B2(e=kt()){return e==="exhentai"?"https://exhentai.org/api.php":"https://api.e-hentai.org/api.php"}async function q2(e,t){const n=e.trim().toLowerCase();if(n.length<2)return[];const r=t?.ttlMs??Tc(),o=Date.now(),a=Mc(o,r);if(!t?.bypassCache){const c=a.get(n);if(c&&o-c.ts<r)return a.delete(n),a.set(n,c),[...c.items];c&&a.delete(n)}const i=B2(t?.site),s=await tt({method:"POST",url:i,headers:{"Content-Type":"application/json"},data:JSON.stringify({method:"tagsuggest",text:n}),kind:"api",priority:9});if(s.status<200||s.status>=300)throw new Error(`Tag suggest request failed with HTTP ${s.status}`);const l=z2(s.text);return a.delete(n),a.set(n,{ts:o,items:l}),Ym(a),I2(a),l}const Jm="bookmarks",pa="ehx:tag-bookmarks-changed",ha=50;function ma(e){return e.trim().toLowerCase()}function lo(e){return e.trim().toLowerCase()}function $c(e){return e==="-"||e==="~"?e:""}function Nc(e){const t=typeof e=="string"?e.trim().toLowerCase():"";return Sl.has(t)?t:""}function Zm(e){return(e.operator||"")+(e.qualifier?e.qualifier+":":"")}function Kn(e,t){return JSON.stringify([ma(e),lo(t)])}function Fi(e){Dt(nn,Jm,e),typeof window<"u"&&window.dispatchEvent(new Event(pa))}function Qm(e){const t=new Set(e.map(n=>Kn(n.ns,n.tn)));return(n,r)=>t.has(Kn(n,r))}function En(){const e=Nt(nn,Jm,[]);if(!Array.isArray(e))return[];const t=new Set,n=[];for(const r of e){if(!r||typeof r!="object")continue;const o=r;if(typeof o.tn!="string"||o.tn.trim().length===0)continue;const a=typeof o.ns=="string"?ma(o.ns):"",i=lo(o.tn),s=Kn(a,i);if(t.has(s))continue;t.add(s);const l=$c(o.operator),c=Nc(o.qualifier);if(n.push({ns:a,tn:i,addedAt:typeof o.addedAt=="number"?o.addedAt:0,...l?{operator:l}:{},...c?{qualifier:c}:{}}),n.length>=ha)break}return n}function ef(e,t){const n=Kn(e,t);return En().some(r=>Kn(r.ns,r.tn)===n)}function zc(e,t,n){const r=ma(e),o=lo(t);if(!o)return!1;const a=Kn(r,o),i=En(),s=i.findIndex(d=>Kn(d.ns,d.tn)===a);if(s>=0){const d=[...i.slice(0,s),...i.slice(s+1)];return Fi(d),!1}const l=$c(n?.operator),c=Nc(n?.qualifier),u=[{ns:r,tn:o,addedAt:Date.now(),...l?{operator:l}:{},...c?{qualifier:c}:{}},...i].slice(0,ha);return Fi(u),!0}function H2(e,t){const n=En();if(!Number.isInteger(e)||!Number.isInteger(t)||e===t||e<0||e>=n.length||t<0||t>=n.length)return n;const r=[...n],[o]=r.splice(e,1);return o?(r.splice(t,0,o),Fi(r),r):n}function U2(){const e=En().map(({ns:t,tn:n,operator:r,qualifier:o})=>({ns:t,tn:n,...r?{operator:r}:{},...o?{qualifier:o}:{}}));return JSON.stringify(e,null,2)}function F2(e){let t;try{t=JSON.parse(e)}catch{return 0}if(!Array.isArray(t))return 0;const n=En(),r=new Set(n.map(s=>Kn(s.ns,s.tn))),o=[...n],a=Date.now();let i=0;for(const s of t){if(o.length>=ha)break;let l="",c="";if(typeof s=="string"){const h=s.trim();if(!h)continue;const x=h.indexOf(":");x>=0?(l=ma(h.slice(0,x)),c=lo(h.slice(x+1))):c=lo(h)}else if(s&&typeof s=="object"){const h=s;if(typeof h.tn!="string")continue;l=typeof h.ns=="string"?ma(h.ns):"",c=lo(h.tn)}else continue;if(!c)continue;const u=Kn(l,c);if(r.has(u))continue;r.add(u);const d=$c(s?.operator),p=Nc(s?.qualifier);o.push({ns:l,tn:c,addedAt:a,...d?{operator:d}:{},...p?{qualifier:p}:{}}),i+=1}return i>0&&Fi(o.slice(0,ha)),i}const Ic=".gt, .gtl, .gtw, .ehx-hero-tag",Rc="data-ehx-bookmarked";function tf(e){let t=Qm(En());function n(i){const s=i.classList.contains("ehx-hero-tag")?{ns:i.getAttribute("data-ehx-ns")??"",name:i.textContent??""}:Ui(i);i.toggleAttribute(Rc,!!s&&t(s.ns,s.name))}function r(i){i.matches(Ic)&&n(i),i.querySelectorAll(Ic).forEach(n)}function o(){t=Qm(En()),r(e)}r(e);const a=new MutationObserver(i=>{for(const s of i){s.type==="attributes"&&s.target instanceof Element&&s.target.matches(Ic)&&n(s.target);for(const l of s.addedNodes)l instanceof Element&&r(l)}});return a.observe(e,{subtree:!0,childList:!0,attributes:!0,attributeFilter:["title","data-ehx-ns"]}),window.addEventListener(pa,o),()=>{window.removeEventListener(pa,o),a.disconnect(),e.querySelectorAll(`[${Rc}]`).forEach(i=>i.removeAttribute(Rc))}}function j2(){const e=new Map,t=document.querySelectorAll("#searchbox form > div, #searchbox .nopm, .searchtext p, p.ip, #postnewcomment, .c4, #torrentform p, #lb > div, #m .h .r, #m table.mt td, #uploadform #d td.n, .ehx-content-warning > p:has(a)");for(const n of t)for(let r=n.firstChild;r;r=r.nextSibling){if(r.nodeType!==Node.TEXT_NODE)continue;const o=r,a=o.nodeValue;if(a===null||!a.includes("[")&&!a.includes("]")||e.has(o))continue;let i=a;if(/^[\s\[\]]+$/.test(a))i="";else{const s=r.nextSibling instanceof Element?r.nextSibling:null,l=r.previousSibling instanceof Element?r.previousSibling:null;s&&(s.tagName==="A"||s.querySelector("a"))&&(i=i.replace(/\s*\[\s*$/," ")),l&&(l.tagName==="A"||l.querySelector("a"))&&(i=i.replace(/^\s*\]\s*/," "))}i!==a&&(e.set(o,a),o.nodeValue=i)}return()=>{for(const[n,r]of e)n.nodeValue=r;e.clear()}}function W2(e){for(let t=e.length-1;t>=0;t-=1){const n=e[t];if(!n||!n.wrapper.isConnected)continue;const r=n.wrapper.nextSibling;for(const o of n.children)n.parent.insertBefore(o,r??n.anchor);n.wrapper.remove()}}function K2(){const t=Array.from(document.querySelectorAll("#outer form")).find(o=>o.querySelector("h2")!==null)??document.querySelector("#outer > div > form")??document.querySelector("#outer");if(!t)return()=>{};if(t.querySelector(".ehx-uconfig-group"))return()=>{};const n=[],r=Array.from(t.children).filter(o=>o.tagName==="H2");for(const o of r){if(!o.parentNode||o.parentNode!==t)continue;const a=[o];let i=0,s=o.nextSibling;for(;s;){if(s.nodeType===Node.ELEMENT_NODE){const u=s;if(u.tagName==="A"&&u.hasAttribute("name")){a.push(u),s=s.nextSibling;continue}if(u.classList.contains("optouter")){a.push(u),i+=1,s=s.nextSibling;continue}break}if(s.nodeType===Node.TEXT_NODE&&!s.nodeValue?.trim()){s=s.nextSibling;continue}break}if(a.length<=1&&i===0)continue;const l=document.createElement("section");l.className="ehx-uconfig-group";const c=o;t.insertBefore(l,c);for(const u of a)l.appendChild(u);n.push({wrapper:l,parent:t,children:a,anchor:l.nextSibling})}return()=>W2(n)}function V2(){const e=[],t=r=>{e.push({el:r,width:r.style.width,float:r.style.float,padding:r.style.padding,height:r.style.height}),r.style.width="",r.style.float="",r.style.padding="",r.style.height=""},n=document.querySelector(".ido > .nosel");if(n){t(n);const r=n.querySelectorAll(".fp, .fps");for(const o of r){t(o);for(const a of Array.from(o.children))a instanceof HTMLElement&&!a.classList.contains("i")&&t(a)}}return()=>{for(let r=e.length-1;r>=0;r-=1){const o=e[r];o&&(o.el.style.width=o.width,o.el.style.float=o.float,o.el.style.padding=o.padding,o.el.style.height=o.height)}}}const G2='<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="17 8 12 3 7 8"/><line x1="12" y1="3" x2="12" y2="15"/></svg>';function Y2(){const e=document.getElementById("fsdiv");if(!e)return()=>{};let t=null,n=null;const r=()=>{t&&(URL.revokeObjectURL(t),t=null)},o=()=>{const i=e.querySelector("form");if(!i||i.hasAttribute("data-ehx-fs-enhanced"))return;const s=i.querySelector('input[type="file"][name="sfile"]'),l=i.querySelector('input[type="submit"]');if(!s||!l)return;i.setAttribute("data-ehx-fs-enhanced","1");const c=[],u=[],d=i.querySelector(".searchadv");for(const L of Array.from(i.children))L instanceof HTMLElement&&L!==d&&(c.push({el:L,prev:L.getAttribute("data-ehx-replaced")}),L.setAttribute("data-ehx-replaced","1"));const p=document.createElement("div");p.className="ehx-fs-dropzone",p.tabIndex=0;const h=document.createElement("div");h.className="ehx-fs-icon",h.innerHTML=G2;const x=document.createElement("div");x.className="ehx-fs-copy";const b=document.createElement("div");b.className="ehx-fs-title",b.textContent="Drop image, paste (Ctrl+V), or click to browse";const f=document.createElement("div");f.className="ehx-fs-sub",f.textContent="Exact & similarity lookup across public galleries",x.appendChild(b),x.appendChild(f),p.appendChild(h),p.appendChild(x),s.parentNode&&(u.push({el:s,parent:s.parentNode,next:s.nextSibling}),s.classList.add("ehx-fs-native-input"),p.appendChild(s));const y=document.createElement("div");y.className="ehx-fs-side",d&&d.parentNode&&(u.push({el:d,parent:d.parentNode,next:d.nextSibling}),y.appendChild(d)),l.parentNode&&(u.push({el:l,parent:l.parentNode,next:l.nextSibling}),y.appendChild(l)),i.appendChild(p),i.appendChild(y);const k=L=>{try{const q=new DataTransfer;q.items.add(L),s.files=q.files}catch{}const M=Math.max(1,Math.round(L.size/1024));if(b.textContent=`${L.name||"clipboard-image"} (${M} KB)`,f.textContent="Ready — click File Search or drop another image to replace",L.type.startsWith("image/")){r(),t=URL.createObjectURL(L);const q=document.createElement("img");q.src=t,q.alt="",h.textContent="",h.appendChild(q)}},v=()=>{const L=s.files?.[0];L&&k(L)},g=L=>{(L.key==="Enter"||L.key===" ")&&(L.preventDefault(),s.click())},w=L=>{L.preventDefault(),p.setAttribute("data-drag","1")},P=L=>{L.preventDefault(),p.setAttribute("data-drag","1")},C=L=>{L.target===p&&p.removeAttribute("data-drag")},A=L=>{L.preventDefault(),p.removeAttribute("data-drag");const M=L.dataTransfer?.files?.[0];M&&k(M)},E=L=>{if(e.offsetParent===null)return;const M=L.clipboardData?.items;if(M){for(const q of Array.from(M))if(q.type.startsWith("image/")){const D=q.getAsFile();if(D){L.preventDefault(),k(D);break}}}};p.addEventListener("keydown",g),p.addEventListener("dragenter",w),p.addEventListener("dragover",P),p.addEventListener("dragleave",C),p.addEventListener("drop",A),s.addEventListener("change",v),document.addEventListener("paste",E),n=()=>{r(),p.removeEventListener("keydown",g),p.removeEventListener("dragenter",w),p.removeEventListener("dragover",P),p.removeEventListener("dragleave",C),p.removeEventListener("drop",A),s.removeEventListener("change",v),document.removeEventListener("paste",E),s.classList.remove("ehx-fs-native-input");for(let L=u.length-1;L>=0;L-=1){const M=u[L];M&&(M.next&&M.next.parentNode===M.parent?M.parent.insertBefore(M.el,M.next):M.parent.appendChild(M.el))}for(const L of c)L.prev===null?L.el.removeAttribute("data-ehx-replaced"):L.el.setAttribute("data-ehx-replaced",L.prev);p.remove(),y.remove(),i.removeAttribute("data-ehx-fs-enhanced")}};o();const a=new MutationObserver(()=>o());return a.observe(e,{childList:!0,subtree:!0}),()=>{a.disconnect(),n?.(),n=null}}function nf(e){const t=[];if(t.push(fy(),ry(),H0()),t.push(W0(e==="galleryDetail")),t.push(Bp(document,new URL(location.href))),location.pathname==="/bounty_post.php"&&t.push(N0()),e==="galleryDetail"){const n=document.querySelector('body > div:has(> h1):has(> p > a[href*="nw=session"])');n&&(n.classList.add("ehx-content-warning"),t.push(()=>n.classList.remove("ehx-content-warning")))}t.push(j2());for(const n of document.querySelectorAll(".itg"))t.push(tf(n));return e==="galleryList"&&t.push(Y2()),e==="uconfig"&&t.push(K2()),e==="galleryDetail"&&t.push(Fp(),z0()),e==="favorites"&&t.push(V2()),e==="reader"&&t.push(f2()),()=>{for(let n=t.length-1;n>=0;n-=1)t[n]?.()}}const Dc="data-ehx-select-bound",rf="data-ehx-select-menu",X2='<svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m6 9 6 6 6-6"/></svg>',J2='<svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5"/></svg>',Oc={m:{hint:"Compact table rows",svg:'<svg viewBox="0 0 32 22" width="32" height="22" fill="currentColor" aria-hidden="true"><rect x="2" y="3" width="28" height="2" rx="1"/><rect x="2" y="7.5" width="28" height="2" rx="1" opacity=".75"/><rect x="2" y="12" width="28" height="2" rx="1" opacity=".75"/><rect x="2" y="16.5" width="28" height="2" rx="1" opacity=".75"/></svg>'},p:{hint:"Rows with key tags",svg:'<svg viewBox="0 0 32 22" width="32" height="22" fill="currentColor" aria-hidden="true"><rect x="2" y="3" width="18" height="2.5" rx="1"/><rect x="22" y="3" width="4" height="2.5" rx="1" opacity=".6"/><rect x="27" y="3" width="3" height="2.5" rx="1" opacity=".6"/><rect x="2" y="9.5" width="16" height="2.5" rx="1"/><rect x="20" y="9.5" width="5" height="2.5" rx="1" opacity=".6"/><rect x="26" y="9.5" width="4" height="2.5" rx="1" opacity=".6"/><rect x="2" y="16" width="19" height="2.5" rx="1"/><rect x="23" y="16" width="4" height="2.5" rx="1" opacity=".6"/><rect x="28" y="16" width="2" height="2.5" rx="1" opacity=".6"/></svg>'},l:{hint:"Category, title & tags",svg:'<svg viewBox="0 0 32 22" width="32" height="22" fill="currentColor" aria-hidden="true"><rect x="2" y="2.5" width="5" height="4" rx="1"/><rect x="8.5" y="2.5" width="14" height="2" rx="1"/><rect x="8.5" y="5.2" width="8" height="1.3" rx="0.6" opacity=".6"/><rect x="2" y="9" width="5" height="4" rx="1"/><rect x="8.5" y="9" width="16" height="2" rx="1"/><rect x="8.5" y="11.7" width="10" height="1.3" rx="0.6" opacity=".6"/><rect x="2" y="15.5" width="5" height="4" rx="1"/><rect x="8.5" y="15.5" width="12" height="2" rx="1"/><rect x="8.5" y="18.2" width="9" height="1.3" rx="0.6" opacity=".6"/></svg>'},e:{hint:"Large cover + all tags",svg:'<svg viewBox="0 0 32 22" width="32" height="22" fill="currentColor" aria-hidden="true"><rect x="2" y="2" width="7" height="8" rx="1"/><rect x="11" y="2.5" width="19" height="2" rx="1"/><rect x="11" y="5.6" width="12" height="1.5" rx="0.7" opacity=".65"/><rect x="11" y="8.2" width="15" height="1.5" rx="0.7" opacity=".5"/><rect x="2" y="12" width="7" height="8" rx="1"/><rect x="11" y="12.5" width="17" height="2" rx="1"/><rect x="11" y="15.6" width="14" height="1.5" rx="0.7" opacity=".65"/><rect x="11" y="18.2" width="10" height="1.5" rx="0.7" opacity=".5"/></svg>'},t:{hint:"Thumbnail card grid",svg:'<svg viewBox="0 0 32 22" width="32" height="22" fill="currentColor" aria-hidden="true"><rect x="2" y="2" width="8" height="8" rx="1"/><rect x="12" y="2" width="8" height="8" rx="1"/><rect x="22" y="2" width="8" height="8" rx="1"/><rect x="2" y="12" width="8" height="8" rx="1"/><rect x="12" y="12" width="8" height="8" rx="1"/><rect x="22" y="12" width="8" height="8" rx="1"/></svg>'}};function Bc(e){if(!e)return null;const t=e.value.trim().toLowerCase();if(t==="m"||t==="p"||t==="l"||t==="e"||t==="t")return t;const n=(e.textContent??"").trim().toLowerCase();return n==="minimal"?"m":n==="minimal+"?"p":n==="compact"?"l":n==="extended"?"e":n==="thumbnail"?"t":null}function Z2(e){if((e.getAttribute("onchange")??"").includes("inline_set=dm_"))return!0;if(e.options.length<4||e.options.length>6)return!1;let n=0;for(const r of Array.from(e.options))Bc(r)&&(n+=1);return n>=4}function Q2(e){const t=e.options[e.selectedIndex];return t?t.textContent?.trim()||t.label||t.value:""}function of(){const e=new Map;let t=null,n=null,r=null,o=-1;const a=()=>{t&&(t.remove(),t=null),r&&r.setAttribute("aria-expanded","false"),n=null,r=null,o=-1},i=f=>{if(f.labelSpan.textContent=Q2(f.select),f.trigger.disabled=f.select.disabled,f.previewSpan&&f.isDisplayMode){const y=Bc(f.select.options[f.select.selectedIndex]);f.previewSpan.innerHTML=y?Oc[y].svg:"",f.previewSpan.style.display=y?"inline-flex":"none"}},s=(f,y)=>{const k=y.getBoundingClientRect(),v=window.innerWidth,g=window.innerHeight,w=8,P=4,C=Math.min(v-w*2,Math.max(k.width,f.querySelector("input")?220:160));f.style.minWidth=`${Math.round(C)}px`,f.style.maxWidth=`${Math.min(360,v-w*2)}px`;const A=Math.min(Math.max(f.offsetWidth,C),v-w*2),E=Math.max(w,Math.min(k.left,v-A-w));f.style.left=`${Math.round(E)}px`;const L=Math.max(0,g-k.bottom-P-w),M=Math.max(0,k.top-P-w);L<180&&M>L?(f.style.maxHeight=`${Math.min(320,Math.max(80,M))}px`,f.style.top="",f.style.bottom=`${Math.round(g-k.top+P)}px`):(f.style.maxHeight=`${Math.min(320,Math.max(80,L))}px`,f.style.bottom="",f.style.top=`${Math.round(k.bottom+P)}px`)},l=f=>{Array.from(f.querySelectorAll(".ehx-select-option:not(:disabled):not([hidden])")).forEach((k,v)=>{const g=v===o;k.dataset.active=g?"1":"0",g&&k.scrollIntoView({block:"nearest"})})},c=f=>{if(f.select.disabled)return;if(n===f.select){a();return}a();const y=document.createElement("div");y.className="ehx-select-menu",y.setAttribute(rf,"1"),y.setAttribute("role","listbox");const k=(w,P)=>{const C=document.createElement("button");C.type="button",C.className="ehx-select-option",C.setAttribute("role","option"),C.disabled=w.disabled;const A=P===f.select.selectedIndex;C.dataset.selected=A?"1":"0",C.setAttribute("aria-selected",String(A));const E=f.isDisplayMode?Bc(w):null;if(E){const L=document.createElement("span");L.className="ehx-select-preview",L.innerHTML=Oc[E].svg,C.appendChild(L);const M=document.createElement("span");M.className="ehx-select-opt-main";const q=document.createElement("span");q.textContent=w.textContent?.trim()||w.label||w.value;const D=document.createElement("span");D.className="ehx-select-opt-hint",D.textContent=Oc[E].hint,M.appendChild(q),M.appendChild(D),C.appendChild(M)}else{const L=document.createElement("span");L.textContent=w.textContent?.trim()||w.label||w.value,C.appendChild(L)}if(A){const L=document.createElement("span");L.className="ehx-select-check",L.innerHTML=J2,C.appendChild(L)}C.addEventListener("click",L=>{if(L.preventDefault(),L.stopPropagation(),w.disabled)return;const M=f.select.selectedIndex!==P;f.select.selectedIndex=P,i(f);const q=f.trigger;a(),q.focus(),M&&f.select.dispatchEvent(new Event("change",{bubbles:!0}))}),y.appendChild(C)};let v=0;for(const w of Array.from(f.select.children))if(w instanceof HTMLOptGroupElement){const P=document.createElement("div");P.className="ehx-select-group",P.textContent=w.label,y.appendChild(P);for(const C of Array.from(w.children))C instanceof HTMLOptionElement&&k(C,v++)}else w instanceof HTMLOptionElement&&k(w,v++);if(f.select.id==="langtag"){const w=De()==="ru",P=document.createElement("input");P.type="search",P.className="ehx-select-search",P.placeholder=w?"Поиск языка":"Search languages",P.setAttribute("aria-label",P.placeholder);const C=document.createElement("div");C.className="ehx-select-empty",C.setAttribute("role","status"),C.textContent=w?"Язык не найден":"No languages found",C.hidden=!0;const A=Array.from(y.children);P.addEventListener("input",()=>{const E=P.value.trim().toLowerCase();let L=null,M=0;for(const q of A)q.classList.contains("ehx-select-group")?(L=q,L.hidden=!0):(q.hidden=!q.textContent?.toLowerCase().includes(E),q.hidden||(L&&(L.hidden=!1),q.matches(":disabled")||M++));C.hidden=M>0,y.scrollTop=0,o=M?0:-1,l(y)}),P.addEventListener("keydown",E=>{E.isComposing||(E.key==="Tab"?(a(),f.trigger.focus()):["Escape","ArrowDown","ArrowUp","Enter"].includes(E.key)&&(E.preventDefault(),d(E,f.trigger)))}),y.prepend(P),y.append(C)}document.body.appendChild(y),t=y,n=f.select,r=f.trigger,f.trigger.setAttribute("aria-expanded","true"),s(y,f.trigger),o=Array.from(y.querySelectorAll(".ehx-select-option:not(:disabled)")).findIndex(w=>w.dataset.selected==="1"),l(y),y.querySelector("input")?.focus({preventScroll:!0})},u=f=>{if(e.has(f)||f.hasAttribute(Dc)||f.closest("#ehx-root")||f.multiple||f.size>1||!f.parentNode)return;const y=Z2(f),k=document.createElement("button");k.type="button",k.className="ehx-select-trigger",k.setAttribute("aria-haspopup","listbox"),k.setAttribute("aria-expanded","false");let v=null;y&&(v=document.createElement("span"),v.className="ehx-select-preview ehx-select-preview--sm",k.appendChild(v));const g=document.createElement("span");g.className="ehx-select-label";const w=document.createElement("span");w.className="ehx-select-chevron",w.innerHTML=X2,k.appendChild(g),k.appendChild(w);const P=f.style.display,C={select:f,trigger:k,labelSpan:g,previewSpan:v,prevDisplay:P,isDisplayMode:y};i(C),f.setAttribute(Dc,"1"),f.style.display="none",f.insertAdjacentElement("afterend",k),k.addEventListener("click",A=>{A.preventDefault(),A.stopPropagation(),c(C)}),k.addEventListener("keydown",A=>{if((A.key==="Enter"||A.key===" "||A.key==="ArrowDown"||A.key==="ArrowUp")&&n!==f){A.preventDefault(),c(C);return}n!==f||!t||d(A,k)}),f.addEventListener("change",()=>i(C)),e.set(f,C)};function d(f,y){if(!t)return;const k=Array.from(t.querySelectorAll(".ehx-select-option:not(:disabled):not([hidden])"));if(f.key==="Escape")f.preventDefault(),a(),y.focus();else if(k.length)f.key==="ArrowDown"?(f.preventDefault(),o=(o+1)%k.length,l(t)):f.key==="ArrowUp"?(f.preventDefault(),o=o<=0?k.length-1:o-1,l(t)):f.key==="Enter"&&o>=0&&(f.preventDefault(),k[o]?.click());else return}const p=(f=document)=>{const y=f.querySelectorAll("select");for(const k of Array.from(y))u(k)},h=f=>{if(!t)return;const y=f.target;y&&(t.contains(y)||r?.contains(y)||a())},x=f=>{t&&(f.type==="scroll"&&f.target instanceof Node&&t.contains(f.target)||a())},b=new MutationObserver(f=>{for(const y of f)for(const k of Array.from(y.addedNodes))k instanceof Element&&(k.closest("#ehx-root")||k.hasAttribute(rf)||(k instanceof HTMLSelectElement?u(k):k.querySelector?.("select")&&p(k)))});return p(),document.addEventListener("mousedown",h,!0),window.addEventListener("resize",x,{passive:!0}),window.addEventListener("scroll",x,{passive:!0,capture:!0}),document.body&&b.observe(document.body,{childList:!0,subtree:!0}),()=>{b.disconnect(),a(),document.removeEventListener("mousedown",h,!0),window.removeEventListener("resize",x),window.removeEventListener("scroll",x,!0);for(const f of e.values())f.trigger.remove(),f.select.style.display=f.prevDisplay,f.select.removeAttribute(Dc);e.clear()}}function af(e,t,n){const r=ai("qb");if(!r||!/^[a-f0-9]{40}$/i.test(t))return;const o=De()==="ru",a=re({label:"qBittorrent",variant:"outline",size:"sm"});a.addEventListener("click",async i=>{if(!(!i.isTrusted||a.hasAttribute("disabled")||!window.confirm((o?"Добавить на паузе в ":"Add stopped magnet to ")+r+`?
`+n.slice(0,180)+`
`+t))){a.setAttribute("disabled","");try{const s=await tt({url:r+"/api/v2/torrents/add",method:"POST",redirect:"error",kind:"api",data:G_(t),withCredentials:!0});if(s.status!==200||s.text.trim()!=="Ok.")throw Error();_e({title:o?"qBittorrent принял запрос":"qBittorrent accepted the request"})}catch{_e({title:o?"Проверьте вход в Web UI и состояние задачи":"Check Web UI login and torrent status",variant:"destructive"}),a.removeAttribute("disabled")}}}),e.append(a)}function eP(e,t){const n=ai("lrr");if(!n)return;const r=De()==="ru",o=re({label:"LANraragi",variant:"outline",size:"sm"});o.addEventListener("click",async a=>{if(!a.isTrusted)return;const i=new AbortController,s=_("div",{textContent:r?"Поиск…":"Searching…"});s.style.cssText="display:grid;gap:12px;overflow-wrap:anywhere",Mn({title:"LANraragi",content:s,onClose:()=>i.abort()}).open();try{const l=await tt({url:n+"/api/search?filter="+encodeURIComponent(t),kind:"api",redirect:"error",withCredentials:!0,signal:i.signal});if(l.status!==200)throw Error();const c=V_(l.text);s.textContent=c.length?"":r?"Ничего не найдено":"No results";for(const u of c){const d=_("a",{textContent:u.title||u.id});d.href=n+"/reader?id="+u.id,d.target="_blank",d.rel="noopener noreferrer",s.append(d)}}catch{s.textContent=r?"Проверьте адрес и вход в LANraragi":"Check LANraragi address and login"}}),e.append(o)}const qc="https://nhentai.net";function tP(e){const t=new URL("/search/",qc);return t.searchParams.set("q",e.trim()),t.href}function nP(e){const t=new Map;for(const n of e){const r=/^(?:https:\/\/nhentai\.net)?\/g\/([1-9]\d{0,11})\/?$/.exec(n.href)?.[1],o=n.title.trim().slice(0,512);if(!r||!o||t.has(r))continue;const a=/^(?:https:)?\/\/t\d?\.nhentai\.net\/galleries\/\d+\/(?:thumb|cover)\.(?:jpg|jpeg|png|webp|avif)$/.test(n.cover)?new URL(n.cover,qc).href:"";if(t.set(r,{title:o,href:qc+"/g/"+r+"/",cover:a}),t.size===30)break}return[...t.values()]}function rP(e){const t=document.createElement("template");t.innerHTML=e;const n=t.content,r=nP([...n.querySelectorAll(".gallery a.cover[href]")].map(o=>{const a=o.querySelector("img");return{href:o.getAttribute("href")||"",title:o.querySelector(".caption")?.textContent||a?.getAttribute("alt")||"",cover:a?.getAttribute("data-src")||a?.getAttribute("src")||""}}));if(!r.length&&!/\b(?:no results|no galleries|0 results)\b/i.test(n.querySelector("#content")?.textContent||""))throw Error("Unrecognized search page");return r}async function oP(e,t){const n=new AbortController,r={anonymous:!0,redirect:"error",signal:n.signal,kind:"page"},o=tP(e),a=(u,d)=>{const p=_("a",{textContent:u});return p.href=d,p.target="_blank",p.rel="noopener noreferrer",p.style.cssText="color:var(--ehx-foreground);text-decoration:underline;text-underline-offset:3px;overflow-wrap:anywhere",p},i=_("div");i.style.cssText="display:grid;grid-template-columns:minmax(0,1fr);gap:10px";const s=_("small",{textContent:t?"Поиск…":"Searching…"});s.setAttribute("role","status");const l=_("div");l.style.cssText="display:grid;gap:8px;max-height:52dvh;overflow:auto",i.append(a(e+" ↗",o),s,l);const c=new Set;Mn({title:"nhentai",size:"lg",content:i,onClose:()=>{n.abort();for(const u of c)URL.revokeObjectURL(u);c.clear()}}).open();try{const u=await tt({...r,url:o});if(n.signal.aborted)return;if(u.status!==200||new URL(u.finalUrl).origin!=="https://nhentai.net")throw Error();const d=rP(u.text);s.textContent=d.length?(t?"На первой странице · ":"First page · ")+d.length:t?"Ничего не найдено":"No results";for(const p of d){const h=_("div");if(h.style.cssText="display:flex;align-items:center;gap:12px;padding:12px;border-radius:8px;background:var(--ehx-secondary)",h.append(a(p.title,p.href)),p.cover){const x=re({label:t?"Обложка":"Cover",variant:"outline",size:"sm",onClick:async()=>{x.disabled=!0;try{const{status:b,finalUrl:f,blob:y}=await tt({...r,url:p.cover,responseType:"blob"});if(n.signal.aborted)return;if(b!==200||f!==p.cover||!y||y.size>2e6||!/^image\/(?:jpeg|png|webp|avif)$/i.test(y.type))throw Error();const k=_("img");k.alt=p.title,k.style.cssText="width:80px;height:110px;object-fit:contain;flex:none;border-radius:5px";const v=URL.createObjectURL(y);c.add(v),k.src=v,await k.decode(),n.signal.aborted||x.replaceWith(k)}catch{x.textContent=t?"Недоступна":"Unavailable"}}});x.style.flex="none",h.prepend(x)}l.append(h)}}catch(u){n.signal.aborted||(s.textContent=u instanceof Vt?t?"Лимит запросов. Повторите позже.":"Rate limit reached. Try later.":t?"Поиск недоступен. Откройте ссылку выше в браузере.":"Search unavailable. Open the link above in your browser.")}}function co(e,t){const n=_("a",{textContent:e});return n.href=t,n.target="_blank",n.rel="noopener noreferrer",n.style.cssText="color:var(--ehx-foreground);text-decoration:underline;text-underline-offset:3px;overflow-wrap:anywhere",n}function sf(e,t,n){const r=De()==="ru",o=r?"Поиск по названию":"Find by title",a=ot({ariaLabel:o,autocomplete:"off"}),i=n?[n]:J_(location.pathname.split("/")[2]??""),{jp:s,short:l,artist:c,circle:u,keywords:d,archive:p}=Z_(e,t,i[0]?.name);a.value=s||l,a.maxLength=400,a.style.width="100%";const h=_("div");h.style.cssText="display:grid;grid-template-columns:minmax(0,1fr);gap:12px";const x=()=>{const J=_("div");return J.style.cssText="display:flex;flex-wrap:wrap;align-items:center;gap:8px",J},b=x(),f=x(),y=x(),k=_("small");k.setAttribute("role","status");const v=_("div");v.style.cssText="display:grid;gap:6px;max-height:42dvh;overflow:auto";let g=n||/doujinshi|manga|artist cg|game cg/i.test(document.querySelector("#gdc")?.textContent??"")?"sukebei.nyaa.si":"nyaa.si",w,P=!0;const C=re({label:r?"Найти раздачи":"Find torrents",size:"sm",onClick:()=>void F()}),A=re({label:r?"Стоп":"Stop",size:"sm",variant:"secondary",onClick:()=>{E(),k.textContent=(r?"Остановлено · Раздачи ":"Stopped · Torrents ")+v.childElementCount}});function E(){w?.abort(),w=void 0,A.style.display="none",C.style.display=""}const L=ev(),M=co("","#"),q=new Map;function D(){E(),v.replaceChildren(),k.textContent=P?r?"Переберу варианты на выбранном сайте до совпадения.":"Try variants on the selected site until a match is found.":r?"Поиск только по введённому запросу.":"Search only the current query.";const J=a.value.trim();C.disabled=!J;for(const[te,de]of q)de.setAttribute("aria-pressed",String(te===J)),de.style.boxShadow=te===J?"inset 0 0 0 1px var(--ehx-foreground)":"";if(M.textContent=g+" ↗",M.href=lp(g,J,!1),M.hidden=!J,y.replaceChildren(),!!J){y.append(M,re({label:r?"Найти в nhentai":"Search nhentai",variant:"secondary",size:"sm",onClick:()=>void oP(J,r)}),co("nhentai ↗","https://nhentai.net/search/?q="+encodeURIComponent(J))),eP(y,J);for(const{label:te,build:de}of L)y.append(co(te+" ↗",de(J)))}}const V=[[r?"Японское":"Japanese",s],[r?"Кратко":"Short",l],[r?"Фрагменты":"Keywords",d],[r?"Автор":"Artist",c],[r?"Круг":"Circle",u],[r?"Архив":"Archive",p],[r?"Полное":"Full title",e],[r?"Оригинал":"Original",t]],U=[...document.querySelectorAll("#cdiv .c6")].map(J=>J.textContent).join(" ");for(const J of K_([e,t,p,U].join(" ")))V.push([J,J]);for(const[J,te]of V){if(!te||q.has(te))continue;const de=re({label:J,variant:"secondary",size:"sm",onClick:()=>{a.value=te,D(),a.select()}});de.title=te,q.set(te,de),b.append(de)}async function F(){const J=a.value.trim();if(!J||w)return;const te=w=new AbortController,{signal:de}=te,S=g,z=rv(P?[J,s,l,p,t,e,d,c,u]:[J]);C.style.display="none",A.style.display="",v.replaceChildren();try{await ov(z,i,[s,l],de,async N=>{const W=await tt({url:lp(S,N),kind:"page",anonymous:!0,redirect:"error",timeout:15e3,signal:de});if(de.aborted)return[];if(W.status!==200||new URL(W.finalUrl).origin!=="https://"+S)throw Error("Unavailable");return nv(W.text,S)},(N,W,$,se)=>{const R=W+"/"+z.length+" · "+(q.get(N)?.textContent||(r?"Свой запрос":"Custom")),j=(r?"Раздачи":"Torrents")+" · "+$.length,ne=($[0]?.rank??0)>=(i.length?2:1);k.textContent=R+" · "+j+(se?ne?"":r?" · Совпадение не подтверждено":" · No confirmed match":" …"),v.replaceChildren();for(const ce of $){const ie=_("div");ie.style.cssText="display:grid;gap:7px;padding:12px;border-radius:8px;background:var(--ehx-secondary)";const oe=x();if(ce.rank){const be=ce.rank===2?r?"Совпал infohash":"Exact infohash":r?"Совпало название":"Title match",he=_("strong",{textContent:be});he.style.cssText="font-size:12px;padding:3px 6px;border-radius:5px;background:var(--ehx-background)",oe.append(he)}oe.append(_("small",{textContent:ce.size+"   ↑ "+ce.seeds+"   ↓ "+ce.leeches})),ce.torrent&&oe.append(co(".torrent",ce.torrent)),ce.magnet&&oe.append(co("Magnet",ce.magnet)),ie.append(co(ce.title,ce.url),oe),v.append(ie)}})}catch(N){de.aborted||(k.textContent=N instanceof Vt?r?"Достигнут лимит запросов. Повторите позже.":"Rate limit reached. Try again later.":r?"RSS недоступен. Можно открыть поиск на сайте.":"RSS unavailable. Open the search on the site instead.")}finally{w===te&&E()}}a.oninput=D,a.onkeydown=J=>{J.key==="Enter"&&!J.isComposing&&(J.preventDefault(),F())},f.append(At({value:g,options:[{value:"nyaa.si",label:"Nyaa"},{value:"sukebei.nyaa.si",label:"Sukebei"}],onChange:J=>{g=J==="nyaa.si"?J:"sukebei.nyaa.si",D()}}),C,A);const B=r?"Автопоиск":"Auto search";f.append(Qe({ariaLabel:B,checked:!0,onChange:J=>{P=J,D()}}),_("small",{textContent:B})),h.append(a,b,f,y,k,v),D();const G=Mn({title:o,size:"lg",content:h,onClose:E});return G.open(),G}const aP=/(?:^|[^a-f0-9])([a-f0-9]{40})(?:[^a-f0-9]|$)/i,lf=/https?:\/\/[^\s<>"'`]+/gi;function fa(e){if(!e)return null;const n=e.match(aP)?.[1];return n?`magnet:?xt=urn:btih:${n.toLowerCase()}`:null}function cf(e,t){if(!Number.isFinite(e)||!Number.isFinite(t)||t<=0||e<0)return null;const n=Math.round(e/t*1e3)/1e3;let r;return n>=10?r="masterwork":n>=5?r="excellent":n>=2.5?r="good":n>=1?r="average":r="low",{ratio:n,tier:r}}function df(e){return e?e.split(",").map(t=>t.trim().toLowerCase()).filter(Boolean):[]}function iP(e,t,n,r){const o=df(n);if(o.length>0){const i=e.trim().toLowerCase();if(i&&o.includes(i))return!0}const a=df(r);if(a.length>0){const i=t.toLowerCase();if(a.some(s=>i.includes(s)))return!0}return!1}function sP(e){let t=e,n="";for(;t.length>0;){const r=t[t.length-1];if(r==="."||r===","||r===";"||r===":"||r==="!"||r==="?"){n=r+n,t=t.slice(0,-1);continue}if(r===")"){const o=(t.match(/\(/g)??[]).length;if((t.match(/\)/g)??[]).length>o){n=r+n,t=t.slice(0,-1);continue}}break}return{clean:t,trailing:n}}function lP(e){if(!e)return[];const t=[];let n=0;lf.lastIndex=0;let r;for(;(r=lf.exec(e))!==null;){const o=r[0],a=r.index;a>n&&t.push({type:"text",value:e.slice(n,a)});const{clean:i,trailing:s}=sP(o);i.length>0&&/^https?:\/\/.+/.test(i)?(t.push({type:"url",value:i}),s&&t.push({type:"text",value:s})):t.push({type:"text",value:o}),n=a+o.length}return n<e.length&&t.push({type:"text",value:e.slice(n)}),t}const cP=["/home.php","/stats.php","/hentaiathome.php","/bitcoin.php","/hathperks.php","/exchange.php","/logs.php","/bounty.php","/toplist.php","/news.php"];function dP(e,t){const n=t==="exhentai"?"exhentai.org":"e-hentai.org";try{const r=new URL(e);return t==="exhentai"&&cP.some(o=>r.pathname.toLowerCase().startsWith(o))?`https://${n}/`:(r.protocol="https:",r.host=n,r.toString())}catch{return`https://${n}/`}}const uo="gallery.enhancer",uf="settings",pf={quickFavorite:!0,betterPopups:!0,copyMagnet:!0,quickSingleTorrent:!1,torrentTableActions:!0,japaneseTabTitle:!0,thumbHoverPreview:!1,hoverPreviewDelayMs:600,commentUrlLinks:!0,commentHideUsers:"",commentHideKeywords:"",alternativeRating:!0,jumpButtons:!0,openInNewTab:!1,improvedNavBar:!0,collectDawnReward:!0,keyboardNav:!0,mpvEnhancer:!0,galleryTagSearch:!0};function hf(e){return typeof e!="number"||!Number.isFinite(e)?pf.hoverPreviewDelayMs:Math.max(0,Math.min(5e3,Math.round(e)))}function Ke(e,t){return typeof e=="boolean"?e:t}function ji(e,t){return typeof e=="string"?e:t}function ga(){const e=Nt(uo,uf,{}),t=pf;return{quickFavorite:Ke(e?.quickFavorite,t.quickFavorite),betterPopups:Ke(e?.betterPopups,t.betterPopups),copyMagnet:Ke(e?.copyMagnet,t.copyMagnet),quickSingleTorrent:Ke(e?.quickSingleTorrent,t.quickSingleTorrent),torrentTableActions:Ke(e?.torrentTableActions,t.torrentTableActions),japaneseTabTitle:Ke(e?.japaneseTabTitle,t.japaneseTabTitle),thumbHoverPreview:Ke(e?.thumbHoverPreview,t.thumbHoverPreview),hoverPreviewDelayMs:hf(e?.hoverPreviewDelayMs),commentUrlLinks:Ke(e?.commentUrlLinks,t.commentUrlLinks),commentHideUsers:ji(e?.commentHideUsers,t.commentHideUsers),commentHideKeywords:ji(e?.commentHideKeywords,t.commentHideKeywords),alternativeRating:Ke(e?.alternativeRating,t.alternativeRating),jumpButtons:Ke(e?.jumpButtons,t.jumpButtons),openInNewTab:Ke(e?.openInNewTab,t.openInNewTab),improvedNavBar:Ke(e?.improvedNavBar,t.improvedNavBar),collectDawnReward:Ke(e?.collectDawnReward,t.collectDawnReward),keyboardNav:Ke(e?.keyboardNav,t.keyboardNav),mpvEnhancer:Ke(e?.mpvEnhancer,t.mpvEnhancer),galleryTagSearch:Ke(e?.galleryTagSearch,t.galleryTagSearch)}}function xa(e){const t=ga(),n={quickFavorite:Ke(e.quickFavorite,t.quickFavorite),betterPopups:Ke(e.betterPopups,t.betterPopups),copyMagnet:Ke(e.copyMagnet,t.copyMagnet),quickSingleTorrent:Ke(e.quickSingleTorrent,t.quickSingleTorrent),torrentTableActions:Ke(e.torrentTableActions,t.torrentTableActions),japaneseTabTitle:Ke(e.japaneseTabTitle,t.japaneseTabTitle),thumbHoverPreview:Ke(e.thumbHoverPreview,t.thumbHoverPreview),hoverPreviewDelayMs:e.hoverPreviewDelayMs!==void 0?hf(e.hoverPreviewDelayMs):t.hoverPreviewDelayMs,commentUrlLinks:Ke(e.commentUrlLinks,t.commentUrlLinks),commentHideUsers:ji(e.commentHideUsers,t.commentHideUsers),commentHideKeywords:ji(e.commentHideKeywords,t.commentHideKeywords),alternativeRating:Ke(e.alternativeRating,t.alternativeRating),jumpButtons:Ke(e.jumpButtons,t.jumpButtons),openInNewTab:Ke(e.openInNewTab,t.openInNewTab),improvedNavBar:Ke(e.improvedNavBar,t.improvedNavBar),collectDawnReward:Ke(e.collectDawnReward,t.collectDawnReward),keyboardNav:Ke(e.keyboardNav,t.keyboardNav),mpvEnhancer:Ke(e.mpvEnhancer,t.mpvEnhancer),galleryTagSearch:Ke(e.galleryTagSearch,t.galleryTagSearch)};return Dt(uo,uf,n),n}const mf="data-ehx-replaced";function ff(e){if(!e)return Number.NaN;const t=e.replace(/[^\d]/g,"");return t?Number.parseInt(t,10):Number.NaN}function uP(e){switch(e){case"masterwork":return m("enh.tierMasterwork");case"excellent":return m("enh.tierExcellent");case"good":return m("enh.tierGood");case"average":return m("enh.tierAverage");case"low":return m("enh.tierLow")}}function pP(){const e=document.querySelector("#gd1 > div");return e?(e.style.backgroundImage||e.style.background||"").match(/url\(["']?([^"')]+)["']?\)/)?.[1]??null:null}function hP(e){const t=e.trim(),n=t.match(/\d+(?:\.\d+)?/);return n?n[0]:t}function mP(e){const t=e?.querySelector("#fav > div.i, #fav .i");if(!t||t.style.visibility==="hidden"||t.style.display==="none")return null;const r=(t.style.backgroundPosition||"").match(/-?\d+(?:\.\d+)?px\s+(-?\d+(?:\.\d+)?)px/);if(!r?.[1])return null;const o=Number.parseFloat(r[1]);if(!Number.isFinite(o))return null;const a=Math.round((-o-2)/19);return a<0||a>=gi.length?null:gi[a]??null}function fP(e,t,n){const r=document.createElement("section");r.className="ehx-hero";const o=document.createElement("div");o.className="ehx-hero-cover";const a=pP(),i=document.getElementById("gn")?.textContent?.trim()??"";if(a){const z=document.createElement("img");z.className="ehx-hero-cover-img",z.src=a,z.alt=i;let N=null;z.addEventListener("click",()=>{N||(N=Xu({items:[{src:a,alt:i}],controls:["zoom","rotate","fullscreen"],closeOnBackdrop:!0})),N.open(0,{from:z})}),n.push(()=>{N?.isOpen()&&N.close(),N=null}),o.appendChild(z)}r.appendChild(o);const s=document.createElement("div");s.className="ehx-hero-main";const l=document.createElement("div");l.className="ehx-hero-head";const c=document.createElement("h1");c.className="ehx-hero-title",c.textContent=document.getElementById("gn")?.textContent?.trim()??"",l.appendChild(c);const u=document.getElementById("gj")?.textContent?.trim()??"";if(u){const z=document.createElement("p");z.className="ehx-hero-jp",z.lang="ja",z.textContent=u,l.appendChild(z)}const d=document.createElement("div");d.className="ehx-hero-head-meta";const p=document.querySelector("#gdc .cs, #gdc .cn, #gdc > div");p&&d.appendChild(p.cloneNode(!0));const h=document.querySelector("#gdn a");if(h){const z=document.createElement("span");z.className="ehx-hero-uploader";const N=document.createElement("span");N.className="ehx-hero-uploader-k",N.textContent="by",z.appendChild(N),z.appendChild(h.cloneNode(!0)),d.appendChild(z)}else{const z=document.getElementById("gdn")?.textContent?.trim()??"";if(z){const N=document.createElement("span");N.className="ehx-hero-uploader";const W=document.createElement("span");W.className="ehx-hero-uploader-k",W.textContent="by";const $=document.createElement("span");$.textContent=z,N.appendChild(W),N.appendChild($),d.appendChild(N)}}const x=document.createElement("button"),b=De()==="ru";x.type="button",x.className="ehx-hero-copy",x.title=b?"Скопировать названия, ссылку и теги":"Copy titles, link and tags",x.setAttribute("aria-label",x.title),x.append(mi("M8 8h12v13H8zM15 5V3H4v13h1","ehx-action-icon")),x.onclick=async()=>{const z=location.origin+location.pathname,N=[...document.querySelectorAll("#taglist tr")].map($=>{const se=$.querySelector("td.tc")?.textContent.trim(),R=[...$.querySelectorAll('td:not(.tc) a[id^="ta_"]')].map(j=>j.textContent.trim());return R.length?[se,R.join(", ")].filter(Boolean).join(" "):""}),W=[i,u===i?"":u,z,...N].filter(Boolean).join(`
`);try{Wt(W)||await navigator.clipboard.writeText(W),_e({title:b?"Сведения о галерее скопированы":"Gallery details copied",variant:"success"})}catch{window.prompt(x.title,W)}},d.append(x);const f=document.createElement("button");f.type="button",f.className="ehx-hero-copy",f.title=b?"Поиск по названию · Nyaa, nhentai":"Find by title · Nyaa, nhentai",f.setAttribute("aria-label",f.title),f.append(mi("M17 10a7 7 0 1 1-14 0 7 7 0 1 1 14 0M15 15l6 6","ehx-action-icon"));let y;f.onclick=()=>{y=sf(i,u)},n.push(()=>y?.close()),d.append(f),d.childNodes.length>0&&l.appendChild(d),s.appendChild(l);const k=document.createElement("div");k.className="ehx-hero-actions";const v=document.getElementById("gdf"),g=document.getElementById("favoritelink");if(g){const z=document.createElement("button");z.type="button",z.className="ehx-hero-btn ehx-hero-btn--fav";const N=document.createElement("span");N.className="ehx-hero-fav-dot",N.style.display="none";const W=document.createElement("span");W.className="ehx-hero-fav-label",z.appendChild(N),z.appendChild(W);const $=()=>{W.textContent=g.textContent?.trim()??"";const R=mP(v);R?(N.style.display="inline-block",N.style.backgroundColor=R):N.style.display="none"};$(),z.addEventListener("click",()=>{g.click()});const se=new MutationObserver($);se.observe(v??g,{childList:!0,characterData:!0,attributes:!0,subtree:!0}),t.push(se),k.appendChild(z)}const w=document.getElementById("rating_label"),P=document.getElementById("rating_count"),C=Array.from(document.querySelectorAll('map[name="rating"] area'));if(w||P){const z=document.createElement("div");z.className="ehx-hero-rating";let N=0;const W=oe=>{const be=oe.match(/(\d+(?:\.\d+)?)/),he=be?.[1]?Number.parseFloat(be[1]):0;return Number.isFinite(he)?Math.max(0,Math.min(5,he)):0};let $=null;const se=[],R=oe=>{for(let be=0;be<se.length;be+=1){const he=se[be];if(!he)continue;const Ae=Math.max(0,Math.min(1,oe-be));he.style.setProperty("--ehx-star-pct",`${Math.round(Ae*100)}%`)}};if(C.length>=10){$=document.createElement("div"),$.className="ehx-hero-stars",$.setAttribute("role","group"),$.setAttribute("aria-label","Rate gallery");for(let oe=0;oe<5;oe+=1){const be=document.createElement("span");be.className="ehx-hero-star",be.textContent="★";const he=document.createElement("button");he.type="button",he.className="ehx-hero-star-half ehx-hero-star-half--l";const Ae=oe*2+1;he.ariaLabel=`${(Ae/2).toFixed(1)} stars`,he.addEventListener("mouseenter",()=>R(Ae/2)),he.addEventListener("click",()=>{C[Ae-1]?.click()});const ve=document.createElement("button");ve.type="button",ve.className="ehx-hero-star-half ehx-hero-star-half--r";const Ve=oe*2+2;ve.ariaLabel=`${(Ve/2).toFixed(1)} stars`,ve.addEventListener("mouseenter",()=>R(Ve/2)),ve.addEventListener("click",()=>{C[Ve-1]?.click()}),be.appendChild(he),be.appendChild(ve),$.appendChild(be),se.push(be)}$.addEventListener("mouseleave",()=>R(N)),z.appendChild($)}const j=document.createElement("span");j.className="ehx-hero-rating-val",z.appendChild(j);const ne=document.createElement("span");ne.className="ehx-hero-rating-count",z.appendChild(ne);const ce=()=>{const oe=w?.textContent?.trim()??"";if(oe){const he=hP(oe);j.textContent=he;const Ae=W(he);(Ae>0||/not yet rated/i.test(oe))&&(N=Ae,R(N))}const be=P?.textContent?.trim()??"";ne.textContent=be?`(${be})`:""};ce();const ie=new MutationObserver(ce);if(w&&ie.observe(w,{childList:!0,characterData:!0,subtree:!0}),P&&ie.observe(P,{childList:!0,characterData:!0,subtree:!0}),t.push(ie),ga().alternativeRating){const oe=ff(document.getElementById("favcount")?.textContent),be=ff(P?.textContent),he=cf(oe,be);if(he){const Ae=he.ratio.toFixed(he.ratio>=10?1:2),ve=document.createElement("span");ve.className=`ehx-hero-rating-badge ehx-hero-rating-badge--${he.tier}`,ve.textContent=`${uP(he.tier)} · ${Ae}x`,ve.title=`Favs / Ratings = ${oe} / ${be} (${Ae})`,z.appendChild(ve)}}k.appendChild(z)}const A=document.querySelectorAll("#gd5 p.g2 a, #gd5 p.g3 a");if(A.length>0){const z=document.createElement("div");z.className="ehx-hero-action-links";const N=document.createElement("div");N.className="ehx-hero-mod-links";for(const W of A){const $=W.textContent?.trim()??"";if(!$)continue;const se=/archive/i.test($),R=/torrent/i.test($),j=/report/i.test($),ne=/expunge/i.test($),ce=/rename/i.test($),ie=se?"Archive":R?$.replace(/Torrent Download/i,"Torrents").trim():j?"Report":ne?"Expunge":ce?"Rename":$,oe=document.createElement("button");oe.type="button";const be=se||R;se?oe.className="ehx-hero-btn ehx-hero-btn--archive":R?oe.className=/\(0\)/.test($)?"ehx-hero-btn ehx-hero-btn--torrent ehx-hero-btn--muted":"ehx-hero-btn ehx-hero-btn--torrent":j||ne?oe.className="ehx-hero-btn ehx-hero-btn--ghost ehx-hero-btn--danger":oe.className="ehx-hero-btn ehx-hero-btn--ghost",oe.textContent=ie,oe.title=$,oe.addEventListener("click",()=>{W.click()}),be?z.appendChild(oe):N.appendChild(oe)}z.childNodes.length>0&&k.appendChild(z),N.childNodes.length>0&&k.appendChild(N)}k.childNodes.length>0&&s.appendChild(k);const E=document.querySelectorAll("#gdd tr");if(E.length>0){const z=document.createElement("div");z.className="ehx-hero-meta";for(const N of E){const W=N.querySelector("td.gdt1"),$=N.querySelector("td.gdt2");if(!W||!$)continue;const se=(W.textContent??"").trim().replace(/:+$/,"");if(!se||se.toLowerCase()==="visible")continue;const R=$.querySelector("a"),j=($.textContent??"").trim();if(!R&&!j)continue;const ne=document.createElement("span");ne.className="ehx-hero-chip";const ce=document.createElement("span");ce.className="ehx-hero-chip-k",ce.textContent=se;const ie=document.createElement("span");ie.className="ehx-hero-chip-v",R?ie.appendChild(R.cloneNode(!0)):ie.textContent=j,ne.appendChild(ce),ne.appendChild(ie),z.appendChild(ne)}z.childNodes.length>0&&s.appendChild(z)}for(const z of["gd6","gd7"]){const N=document.getElementById(z),W=N?.textContent?.trim()??"";if(!N||!W)continue;const $=document.createElement("div");$.className="ehx-hero-notice";for(const se of Array.from(N.childNodes))$.appendChild(se.cloneNode(!0));s.appendChild($)}const L=document.getElementById("taglist"),M=document.createElement("div");M.className="ehx-hero-tags";let q=null,D=null;const V=()=>{q?.remove(),q=null,D&&D.style.color!==""&&D.click(),D=null},U=z=>{if(!q)return;const N=z.target;N&&(q.contains(N)||N instanceof Element&&N.closest(".ehx-hero-tag"))||V()},F=z=>{z.key==="Escape"&&q&&V()};window.addEventListener("resize",V),document.addEventListener("click",U),document.addEventListener("keydown",F),n.push(()=>{V(),window.removeEventListener("resize",V),document.removeEventListener("click",U),document.removeEventListener("keydown",F)});const B=(z,N)=>{if(D===N&&q){V();return}V(),D=N,N.style.color===""&&N.click();const W=document.createElement("div");W.className="ehx-tag-popover";const $=document.createElement("a");$.className="ehx-tag-pop-btn",$.href=N.href,$.textContent="Search",$.addEventListener("click",()=>{V()}),W.appendChild($);const se=(oe,be,he)=>{const Ae=document.createElement("button");Ae.type="button",Ae.className=he?`ehx-tag-pop-btn ${he}`:"ehx-tag-pop-btn",Ae.textContent=be,Ae.addEventListener("click",()=>{N.style.color===""&&N.click();const ve=document.querySelector(`#tagmenu_act ${oe}`);ve&&ve.click(),V()}),W.appendChild(Ae)};se('a[onclick*="tag_vote_up"]',"+1","ehx-tag-pop-btn--up"),se('a[onclick*="tag_vote_down"]',"-1","ehx-tag-pop-btn--dn"),se('a[onclick*="tag_define"]',"Define");const R=document.createElement("button");R.type="button",R.className="ehx-tag-pop-btn",R.textContent=m("tag.copy"),R.addEventListener("click",async()=>{const oe=z.getAttribute("data-ehx-ns")??"",be=(z.textContent??"").replace(/[⧉✓]/g,"").trim(),he=Ec({ns:oe,name:be});V();try{Wt(he)||await navigator.clipboard.writeText(he),_e({title:`${m("tag.copied")}: ${he}`,variant:"success",duration:1500})}catch{window.prompt(m("tag.copy"),he)}}),W.appendChild(R);const j=document.createElement("button");j.type="button",j.className="ehx-tag-pop-btn",j.textContent="×",j.ariaLabel="Close",j.addEventListener("click",V),W.appendChild(j);const ne=z.parentElement;if(!ne)return;ne.appendChild(W);const ce=Math.max(0,Math.min(z.offsetLeft,ne.clientWidth-W.offsetWidth)),ie=z.offsetTop+z.offsetHeight+4;W.style.left=`${ce}px`,W.style.top=`${ie}px`,q=W},G=()=>{V(),M.textContent="";const z=document.querySelectorAll("#taglist tr");for(const N of z){const $=(N.querySelector("td.tc")?.textContent??"").trim().replace(/:+$/,""),se=N.querySelectorAll("td:not(.tc) a");if(se.length===0)continue;const R=document.createElement("div");R.className="ehx-hero-tagrow";const j=document.createElement("span");j.className="ehx-hero-tagns",j.textContent=$,R.appendChild(j);const ne=document.createElement("div");ne.className="ehx-hero-taglist";for(const ce of se){const ie=document.createElement("a");ie.className="ehx-hero-tag",ce.classList.contains("tup")&&ie.classList.add("tup"),ce.classList.contains("tdn")&&ie.classList.add("tdn"),ie.href=ce.href,$&&ie.setAttribute("data-ehx-ns",$),ie.textContent=ce.textContent?.trim()??"",(ce.hasAttribute("onclick")||ce.onclick)&&ie.addEventListener("click",oe=>{oe.altKey||oe.ctrlKey||oe.metaKey||oe.shiftKey||oe.button!==0||(oe.preventDefault(),oe.stopPropagation(),B(ie,ce))}),ne.appendChild(ie)}R.appendChild(ne),M.appendChild(R)}M.style.display=M.childNodes.length>0?"":"none"};if(G(),n.push(tf(M)),s.appendChild(M),L){const z=new MutationObserver(G);z.observe(L,{childList:!0,subtree:!0}),t.push(z)}const J=document.getElementById("newtagfield");let te=null;if(J){te=document.createElement("form"),te.className="ehx-hero-tagform";const z=document.createElement("input");z.type="text",z.className="ehx-hero-taginput",z.placeholder=J.placeholder||"";const N=document.createElement("button");N.type="submit",N.className="ehx-hero-btn",N.textContent="Tag",te.addEventListener("submit",W=>{W.preventDefault(),J.value=z.value,z.value="";const $=document.getElementById("newtagbutton");$?$.click():J.form&&J.form.submit()}),te.appendChild(z),te.appendChild(N)}r.appendChild(s),te&&r.appendChild(te),e.parentNode?.insertBefore(r,e);const de=()=>{const z=e.querySelector("#tagpopup");z&&z.parentElement!==r&&r.appendChild(z)};de();const S=new MutationObserver(de);return S.observe(e,{childList:!0,subtree:!0}),t.push(S),r}function gP(e,t){const n=document.createElement("div");n.className="ehx-gtoolbar";const r=e.querySelector("p.gpc")?.textContent?.trim()??"",o=document.createElement("span");o.className="ehx-gtoolbar-count",o.textContent=r,n.appendChild(o);const a=document.createElement("div");a.className="ehx-gtb-pages";const i=e.querySelectorAll("table.ptt td");for(const l of i){const c=l.querySelector("a"),u=l.textContent?.trim()??"";if(u)if(l.classList.contains("ptds")){const d=document.createElement("span");d.className="ehx-gtb-page ehx-gtb-page--active",d.textContent=u,a.appendChild(d)}else if(!c&&!l.classList.contains("ptdd")&&(l.hasAttribute("onclick")||typeof l.onclick=="function")){const d=document.createElement("button");d.type="button",d.className="ehx-gtb-page",d.textContent=u,d.addEventListener("click",()=>{l.click()}),a.appendChild(d)}else if(l.classList.contains("ptdd")||!c){const d=document.createElement("span");d.className="ehx-gtb-page ehx-gtb-page--disabled",d.textContent=u,a.appendChild(d)}else{const d=document.createElement("a");d.className="ehx-gtb-page",d.href=c.href,d.textContent=u,d.addEventListener("click",p=>{if(!(p.altKey||p.ctrlKey||p.metaKey||p.shiftKey||p.button!==0)){if(p.preventDefault(),so(c.href)){la(c.href,{pushState:!0});return}c.click()}}),a.appendChild(d)}}n.appendChild(a);const s=document.createElement("div");if(s.className="ehx-gtoolbar-controls",t){const l=document.getElementById("gdt"),c=l?.classList.contains("gt200")?"200x":l?.classList.contains("gt100")?"100x":null,u=t.querySelectorAll(":scope > div");for(const d of u){const p=d.querySelectorAll(".tha, .ths, .thd");if(p.length===0)continue;const h=document.createElement("div");h.className="ehx-seg-track";const x=d.querySelector(".ths")!==null;for(const b of p){const f=b.textContent?.trim()??"",y=document.createElement("button");y.type="button",y.className="ehx-seg-btn",b.classList.contains("ths")||!x&&c&&f.toLowerCase()===c?y.classList.add("ehx-seg-btn--active"):b.classList.contains("thd")?(y.classList.add("ehx-seg-btn--disabled"),y.disabled=!0):y.addEventListener("click",()=>{b.click()}),y.textContent=f,h.appendChild(y)}s.appendChild(h)}}return n.appendChild(s),e.parentNode?.insertBefore(n,e),n}function gf(){if(document.querySelector(".ehx-hero"))return()=>{};const e=document.querySelector("div.gm:not(#cdiv)");if(!e)return()=>{};const t=[],n=[],r=[],o=l=>{t.push({node:l,prevDisplay:l.style.display}),l.setAttribute(mf,"1"),l.style.display="none"};o(e);const a=fP(e,n,r);let i=null;const s=document.querySelector("div.gtb");if(s){o(s);const l=document.getElementById("gdo");l&&o(l),i=gP(s,l)}return()=>{for(const l of r)l();r.length=0;for(const l of n)l.disconnect();n.length=0,a.remove(),i?.remove();for(const l of t)l.node.removeAttribute(mf),l.node.style.display=l.prevDisplay;t.length=0}}const Wi=["zinc","slate","dark","midnight","dim","nord","dusk","forest","rose","coffee","sepia","paper"],Hc=["theme","zinc","blue","violet","rose","amber","emerald","cyan"],Uc=["sharp","small","default","round"],xf="ehx",bf={id:"zinc",label:"Zinc",bg:"#09090b",surface:"#18181b",text:"#fafafa",accent:"#fafafa",mono:!0,secondary:"#27272a",border:"#27272a",muted:"#a1a1aa"},xP={id:"slate",label:"Slate",bg:"#0f172a",surface:"#1e293b",text:"#f1f5f9",accent:"#38bdf8"},bP=new Map(Rx.map(e=>[e.id,e]));function _P(){const e={zinc:bf,slate:xP};for(const t of Wi){if(t==="zinc"||t==="slate")continue;const n=bP.get(t);n&&(e[t]={id:t,label:n.label,bg:n.bg,surface:n.surface,text:n.text,accent:n.accent})}return e}const _f=_P(),vf={blue:$s.blue,violet:$s.violet,rose:"#f43f5e",amber:"#f59e0b",emerald:"#10b981",cyan:$s.cyan},yf={sharp:"2px",small:"5px",default:"8px",round:"12px"},Fc=(e,t,n)=>n>=100?e:n<=0?t:`color-mix(in srgb, ${e} ${n}%, ${t})`;function wf(e){return _f[e]??bf}function vP(e,t){return t==="theme"?e.mono?null:e.accent:t==="zinc"?null:vf[t]??(e.mono?null:e.accent)}function yP(e){const t=wf(e.preset),n=su(t),r=t.secondary??Qn(t.surface,t.text,n?.1:.11),o=t.border??Qn(t.surface,t.text,n?.16:.13),a=t.muted??Qn(t.text,t.bg,.38),i=vP(t,e.accent),s=i??t.text,l=Qn(t.text,s,.18),c=i?Ix(i):t.surface,u=yf[e.radius]??yf.default,d=px(n?"dark":"light",xf),p=mx(c,a,xf);return{...d,"--ehx-background":t.bg,"--ehx-foreground":t.text,"--ehx-layer-1":Qn(t.surface,t.bg,.28),"--ehx-layer-2":Qn(t.surface,l,n?.065:.055),"--ehx-layer-3":Qn(t.surface,l,n?.14:.105),"--ehx-card":t.surface,"--ehx-card-foreground":t.text,"--ehx-popover":t.surface,"--ehx-popover-foreground":t.text,"--ehx-primary":s,"--ehx-primary-foreground":c,"--ehx-secondary":r,"--ehx-secondary-foreground":t.text,"--ehx-muted":r,"--ehx-muted-foreground":a,"--ehx-accent":i?Fc(s,r,14):Qn(r,t.text,n?.14:.1),"--ehx-accent-foreground":t.text,"--ehx-border":o,"--ehx-input":o,"--ehx-ring":i?s:Fc(a,t.text,60),"--ehx-link":i?Fc(s,t.text,n?75:55):n?"#7cb4ff":"#0a66c2","--ehx-radius":u,"--ehx-font":hx,...p}}const jc=':where(:not([data-theme="light"], .ehx-theme-light))';function wP(e,t){const n=wf(e.preset),r=yP(e),o=su(n)?"dark":"light",i=`${Object.entries(r).map(([s,l])=>`  ${s}: ${l};`).join(`
`)}
  color-scheme: ${o};`;return[`${t} {
${i}
}`,`${t} #ehx-root${jc},
${t} .ehx-scope${jc},
${t} .ehx-tokens${jc} {
${i}
}`].join(`

`)}const kP=new Set(["media","supports","container","layer","document","-moz-document","starting-style"]);function Ki(e,t){const n=e[t];let r=t+1;for(;r<e.length&&e[r]!==n;){if(e[r]==="\\")r++;else if(e[r]===`
`)break;r++}return r+1}function PP(e){let t="",n=0;for(;n<e.length;){const r=e[n];if(r==='"'||r==="'"){const o=Ki(e,n);t+=e.slice(n,o),n=o}else if(r==="/"&&e[n+1]==="*"){const o=e.indexOf("*/",n+2);n=o<0?e.length:o+2}else t+=r??"",n++}return t}function SP(e,t){let n=0;for(let r=t;r<e.length;r++){const o=e[r];if(o==='"'||o==="'")r=Ki(e,r)-1;else if(o==="("||o==="[")n++;else if(o===")"||o==="]")n=Math.max(0,n-1);else if(n===0&&(o==="{"||o===";"||o==="}"))return r}return e.length}function CP(e,t){let n=0;for(let r=t;r<e.length;r++){const o=e[r];if(o==='"'||o==="'")r=Ki(e,r)-1;else if(o==="{")n++;else if(o==="}"&&--n===0)return r+1}return e.length}function EP(e){const t=[];let n=0,r="";for(let o=0;o<e.length;o++){const a=e[o];if(a==='"'||a==="'"){const i=Ki(e,o);r+=e.slice(o,i),o=i-1;continue}a==="("||a==="["?n++:(a===")"||a==="]")&&(n=Math.max(0,n-1)),a===","&&n===0?(t.push(r),r=""):r+=a??""}return t.push(r),t.map(o=>o.trim()).filter(Boolean)}const kf=/^(?::root|html)(?![\w-])/i;function AP(e,t){return EP(e).map(n=>kf.test(n)?n.replace(kf,t):`${t} ${n}`).join(`,
`)}function Pf(e,t,n){let r="",o=0;for(;o<e.length;){for(;o<e.length;){const c=e[o];if(c===void 0||!/\s|;/.test(c))break;o++}if(o>=e.length)break;if(e[o]==="}"){o++;continue}const a=SP(e,o),i=e.slice(o,a).trim();if(a>=e.length||e[a]!=="{"){i.startsWith("@")&&n.push(`${i};`),o=a+1;continue}const s=CP(e,a),l=e.slice(a+1,Math.max(a+1,s-1));if(o=s,i.startsWith("@")){const c=(i.match(/^@([\w-]+)/)?.[1]??"").toLowerCase();r+=kP.has(c)?`${i} {
${Pf(l,t,n)}}
`:`${i} {${l}}
`}else i&&(r+=`${AP(i,t)} {${l}}
`)}return r}function LP(e,t){const n=[],r=Pf(PP(e),t,n);return{hoisted:n,body:r}}function Sf(e,t){const{hoisted:n,body:r}=LP(e,t);return(n.length?`${n.join(`
`)}
`:"")+r}const cr="ui.shadcn",ba=["text","icons","both"],_a="data-ehx-ui",Cf="data-ehx-nav-mode",Ef="(max-width: 760px)",Vi="shadcn",Wc=`html[${_a}~="${Vi}"]`,Gi="ehx-shadcn-base",Yi="ehx-shadcn-palette",Ar={preset:"zinc",accent:"theme",radius:"default",navMode:"text",mobileNavMode:"icons"};function va(e,t){return typeof t=="string"&&e.includes(t)}function Af(e){return{preset:va(Wi,e.preset)?e.preset:Ar.preset,accent:va(Hc,e.accent)?e.accent:Ar.accent,radius:va(Uc,e.radius)?e.radius:Ar.radius,navMode:va(ba,e.navMode)?e.navMode:Ar.navMode,mobileNavMode:va(ba,e.mobileNavMode)?e.mobileNavMode:Ar.mobileNavMode}}function Kc(){const e=Ia(cr,Ar);return Af(e)}function Xi(e){const t=Af(gs(cr,Ar,e));return(TP()||document.getElementById(Yi))&&po(),t}function TP(){const e=document.documentElement;return e?(e.getAttribute(_a)??"").split(/\s+/).filter(Boolean).includes(Vi):!1}function Lf(e){const t=document.documentElement;if(!t)return;const n=new Set((t.getAttribute(_a)??"").split(/\s+/).filter(Boolean));e?n.add(Vi):n.delete(Vi),n.size>0?t.setAttribute(_a,[...n].join(" ")):t.removeAttribute(_a)}function Tf(){return document.head??document.documentElement}let Vc=null;function MP(){return Vc===null&&(Vc=Sf(i0(),Wc)),Vc}function $P(){const e=Tf();if(!e)return null;let t=document.getElementById(Gi);return t?document.head&&t.parentElement!==document.head&&document.head.appendChild(t):(t=document.createElement("style"),t.id=Gi,t.textContent=MP(),e.appendChild(t)),t}function po(){const e=Tf();if(!e)return;const t=Kc();document.documentElement.setAttribute(Cf,window.matchMedia(Ef).matches?t.mobileNavMode:t.navMode);const{colors:n}=Ft(),r=`${t.preset}|${t.accent}|${t.radius}|${JSON.stringify(n)}`;let o=document.getElementById(Yi);o||(o=document.createElement("style"),o.id=Yi),o.dataset.key!==r&&(o.dataset.key=r,o.textContent=wP(t,Wc)+`
`+Sf(Zv(n),Wc));const a=document.getElementById(Gi);a&&a.parentNode?a.nextElementSibling!==o&&a.after(o):(!o.isConnected||document.head&&o.parentElement!==document.head)&&e.appendChild(o)}function Ji(){Lf(!0),$P(),po()}function Mf(){Lf(!1),document.documentElement?.removeAttribute(Cf),document.getElementById(Gi)?.remove(),document.getElementById(Yi)?.remove()}const NP={id:cr,name:()=>m("mod.ui.shadcn.name"),description:()=>m("mod.ui.shadcn.desc"),sites:["exhentai","ehentai"],pages:"any",defaultEnabled:!0,persistent:!0,early(){c0(),Ji()},mount(e){Ji();const t=window.matchMedia(Ef);t.addEventListener("change",po),e.onCleanup(()=>t.removeEventListener("change",po)),window.addEventListener(ca,po),e.onCleanup(()=>window.removeEventListener(ca,po));let n=nf(e.page),r=of(),o=e.page==="galleryDetail"?gf():()=>{};const a=s=>{const l=s.detail?.page??e.page;o(),r(),n(),Ji(),n=nf(l),r=of(),o=l==="galleryDetail"?gf():()=>{}};window.addEventListener("ehx:soft-nav",a);const i=s=>{s.persisted&&(Ji(),hi())};window.addEventListener("pageshow",i),e.onCleanup(()=>{window.removeEventListener("pageshow",i),window.removeEventListener("ehx:soft-nav",a),o(),r(),n(),Mf()})},unmount(){hi(),Mf()}},$f="auth",Gc=["ipb_member_id","ipb_pass_hash","igneous","nw","datatags"],Nf={ipb_member_id:"",ipb_pass_hash:"",igneous:"",nw:"1",datatags:"1",autoReload:!0,autoSyncEH:!0,syncFromExHentai:!0,autoOpenOnFail:!0,lastUpdatedAt:null},zP=new Set(["","mystery","deleted","null","undefined"]),IP=/^\d{1,20}$/,RP=/^[a-f0-9]{16,128}$/i;function dr(){return Ia($f,Nf)}function ho(e){return gs($f,Nf,{...e,lastUpdatedAt:Date.now()})}function rn(e){return typeof e!="string"?!1:!zP.has(e.trim().toLowerCase())}function on(e){return typeof e=="string"&&IP.test(e.trim())}function an(e){return typeof e=="string"&&RP.test(e.trim())}function DP(e){return e==="ipb_member_id"||e==="ipb_pass_hash"||e==="igneous"}function zf(e=document.cookie){const t={};if(!e)return t;for(const n of e.split(";")){const r=n.indexOf("=");if(r===-1)continue;const o=n.slice(0,r).trim(),a=n.slice(r+1).trim();if(o)try{t[o]=decodeURIComponent(a)}catch{t[o]=a}}return t}function If(e){const t={};if(!e)return t;for(const n of e.split(/\r?\n/)){const r=n.match(/^set-cookie:\s*([^=;\s]+)=([^;]*)/i);if(!r)continue;const o=r[1]?.trim()??"",a=r[2]?.trim()??"";!o||!a||a.toLowerCase()==="deleted"&&t[o]||(t[o]=a)}return t}async function OP(e=`${location.origin}/`){const t=await ms({url:e}),n={};if(t)for(const r of t)r?.name&&(n[r.name]=r.value);return{...zf(),...n}}async function mo(e,t,n){const r=n===".exhentai.org"?"https://exhentai.org/":"https://e-hentai.org/",o=Math.floor(Date.now()/1e3)+3600*24*365;if(await Fg({url:r,domain:n,name:e,value:t,path:"/",secure:!0,sameSite:"lax",expirationDate:o}))return!0;const i=location.hostname,s=n.slice(1);if(i===s||i.endsWith(`.${s}`)){const l=new Date(o*1e3).toUTCString(),c=encodeURIComponent(t);return document.cookie=`${e}=${c}; domain=${n}; path=/; expires=${l}; Secure; SameSite=Lax`,zf()[e]===t}return!1}async function fo(e){const t=[],n=[["ipb_member_id",on(e.ipb_member_id)?e.ipb_member_id:""],["ipb_pass_hash",an(e.ipb_pass_hash)?e.ipb_pass_hash:""],["igneous",rn(e.igneous)?e.igneous:""],["nw",e.nw],["datatags",e.datatags]];for(const[o,a]of n)a&&(t.push(mo(o,a,".exhentai.org").then(i=>({key:o,ok:i}))),(o==="ipb_member_id"||o==="ipb_pass_hash")&&t.push(mo(o,a,".e-hentai.org").then(i=>({key:`eh:${o}`,ok:i}))));return(await Promise.all(t)).filter(o=>o.ok).map(o=>o.key)}function BP(e){const t=e.trim();if(!t)return{};const n={},r=new Set(Gc);if(t.startsWith("[")||t.startsWith("{"))try{const s=JSON.parse(t),l=Array.isArray(s)?s:s&&typeof s=="object"&&"cookies"in s&&Array.isArray(s.cookies)?s.cookies:null;if(l){for(const c of l)c&&typeof c=="object"&&"name"in c&&"value"in c&&typeof c.name=="string"&&typeof c.value=="string"&&r.has(c.name)&&c.value.trim()&&(n[c.name]=c.value.trim());if(Object.keys(n).length>0)return n}else if(s&&typeof s=="object"){const c=s;for(const u of Gc){const d=c[u];typeof d=="string"&&d.trim()&&(n[u]=d.trim())}if(Object.keys(n).length>0)return n}}catch{}for(const s of t.split(/\r?\n/)){let l=s.trim();if(!l)continue;if(l.startsWith("#HttpOnly_"))l=l.slice(10);else if(l.startsWith("#"))continue;const c=l.split("	");if(c.length>=7){const u=c[5]?.trim()??"",d=c[6]?.trim()??"";r.has(u)&&d&&(n[u]=d)}}if(Object.keys(n).length>0)return n;const o=t.replace(/^\s*cookie\s*:\s*/i,""),a=/(?:^|[\s;,:"'])(ipb_member_id|ipb_pass_hash|igneous|nw|datatags)\s*[:=]\s*["']?([^\s;,"'}]+)["']?/gi;let i;for(;(i=a.exec(o))!==null;){const s=i[1]?.toLowerCase(),l=i[2]?.trim()??"";s&&r.has(s)&&l&&(n[s]=l)}return n}function Rf(e=dr()){const t=Math.floor(Date.now()/1e3)+31536e3,n=[];for(const r of Gc){const o=e[r];o&&(r==="igneous"&&!rn(o)||n.push({domain:".exhentai.org",expirationDate:t,hostOnly:!1,httpOnly:!1,name:r,path:"/",sameSite:"lax",secure:!0,session:!1,value:o}))}return JSON.stringify(n,null,2)}const Yc="mod.auth.returnUrl";function Xc(e){if(!e||!Od(e)){vt(Yc,"");return}vt(Yc,e)}function qP(){const e=$t(Yc,"");return e&&Od(e)?e:""}async function Df(e,t){try{const n=await cn({method:"GET",url:"https://exhentai.org/uconfig.php",headers:{Cookie:`ipb_member_id=${e}; ipb_pass_hash=${t}; nw=1`}}),o=If(n.responseHeaders).igneous;if(rn(o))return o??null;const i=(await ms({url:"https://exhentai.org/",name:"igneous"}))?.find(s=>s.name==="igneous")?.value;return rn(i)?i??null:null}catch{return null}}async function HP(e,t){const n=e.trim();if(!n||!t)return{ok:!1,needsBrowserLogin:!1,messageKey:"auth.msg.enterCreds"};try{const r=new URLSearchParams({CookieDate:"1",b:"d",bt:"1-1",UserName:n,PassWord:t,ipb_login_submit:"Login!"}),o=await cn({method:"POST",url:"https://forums.e-hentai.org/index.php?act=Login&CODE=01",headers:{"Content-Type":"application/x-www-form-urlencoded",Origin:"https://forums.e-hentai.org",Referer:"https://forums.e-hentai.org/index.php?act=Login"},data:r.toString()});if(o.status===403||o.status===503||o.responseText.includes("cf-turnstile")||o.responseText.includes("Just a moment..."))return{ok:!1,needsBrowserLogin:!0,messageKey:"auth.msg.verifyOnForum"};const a=If(o.responseHeaders);let i=a.ipb_member_id??"",s=a.ipb_pass_hash??"";if(!on(i)||!an(s)){const d=await ms({url:"https://forums.e-hentai.org/"});if(d){const p=d.find(x=>x.name==="ipb_member_id")?.value??"",h=d.find(x=>x.name==="ipb_pass_hash")?.value??"";on(p)&&(i=p),an(h)&&(s=h)}}if(!on(i)||!an(s)){const d=o.responseText.includes("errorwrap")||o.responseText.includes("Sorry, we could not find");return{ok:!1,needsBrowserLogin:!d,messageKey:d?"auth.msg.badCreds":"auth.msg.verifyOnForum"}}const l=await Df(i,s),c={ipb_member_id:i,ipb_pass_hash:s,nw:"1",datatags:"1"};l&&(c.igneous=l);const u=ho(c);return await fo(u),{ok:!0,state:u,igneousFound:!!(l||rn(u.igneous))}}catch{return{ok:!1,needsBrowserLogin:!0,messageKey:"auth.msg.networkError"}}}const Of="ehx-dark-fallback",Jc="ehx_auth_dismissed",Zc="ehx_auth_reloaded",Bf="core.dockPosition",UP=["br","bl","tr","tl"];function Qc(){const e=$t(Bf,"br");return UP.includes(e)?e:"br"}function FP(e){vt(Bf,e)}function ed(e){let t=document.getElementById(Of);e?t||(t=document.createElement("style"),t.id=Of,t.textContent="html, body { background: #09090b !important; color: #fafafa !important; }",(document.head||document.documentElement).appendChild(t)):t&&t.remove()}function ya(){sessionStorage.removeItem(Jc),sessionStorage.removeItem(Zc)}function jP(){return sessionStorage.getItem(Jc)==="1"}function WP(){return sessionStorage.getItem(Zc)==="1"}function KP(){sessionStorage.setItem(Zc,"1")}const VP=`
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
`;function GP(){Pt("ehx-auth-dock",VP);const e=Yt(),t=_("div",{className:"ehx-dock"}),n=_("button",{type:"button",className:"ehx-dot ehx-dot--ok"},[ut("settings")]);let r=!1,o=!1,a=!1,i=null,s=W_(),l=null,c=null,u=null,d=!1;function p(){return i!==null&&i!=="manual"}function h(){p()&&sessionStorage.setItem(Jc,"1"),P()}function x(C){C.key==="Escape"&&r&&h()}function b(C){if(!r||C.composedPath().includes(t))return;const E=C.target;E instanceof Node&&(t.contains(E)||E===Fx())||P()}function f(){const C=p();t.dataset.pos=Qc(),n.className=C?"ehx-dot ehx-dot--warn":"ehx-dot ehx-dot--ok",n.title=m(C?"auth.dotWarn":"auth.dotOk"),n.setAttribute("aria-label",n.title),n.setAttribute("aria-expanded",String(r))}function y(){if(c)if(s?.hasUpdate){const C=s.downloadUrl;c.hidden=!1,c.replaceChildren(Zu({variant:"warning",description:`${m("common.updateAvailable")} v${s.latestVersion}`,action:re({label:m("common.install"),variant:"secondary",size:"sm",onClick:()=>{window.open(C,"_blank","noopener,noreferrer")}})}))}else c.hidden=!0,c.replaceChildren()}function k(){const C=ot({type:"text",autocomplete:"username"}),A=ot({type:"password",autocomplete:"current-password"}),E=re({label:m("auth.signIn"),variant:"default",size:"sm",type:"submit"});return E.style.width="100%",_("form",{className:"ehx-auth-form",onSubmit:async L=>{L.preventDefault(),E.disabled=!0;try{const M=await HP(C.value,A.value);if(M.ok){ya(),ed(!1),_e({title:M.igneousFound?m("auth.msg.done"):m("auth.msg.doneNoToken"),variant:M.igneousFound?"success":"warning"}),window.setTimeout(()=>location.reload(),250);return}_e({title:m(M.messageKey),variant:M.needsBrowserLogin?"warning":"destructive"})}finally{E.disabled=!1}}},[er({label:m("auth.login"),control:C}),er({label:m("auth.password"),control:A}),E])}function v(){const C=dr(),A=ot({value:C.ipb_member_id,className:"ehx-auth-mono"}),E=ot({value:C.igneous,className:"ehx-auth-mono"}),L=ot({value:C.ipb_pass_hash,className:"ehx-auth-mono"}),M=Tn({className:"ehx-auth-mono",rows:2,onInput:()=>{const G=BP(M.value);let J=0;if(G.ipb_member_id&&(A.value=G.ipb_member_id,J+=1),G.ipb_pass_hash&&(L.value=G.ipb_pass_hash,J+=1),G.igneous)if(rn(G.igneous))E.value=G.igneous,J+=1;else{_e({title:`${m("auth.msg.rejectedToken")}: ${G.igneous}`,variant:"warning"});return}J>0&&_e({title:`${m("auth.msg.imported")}: ${J}`,variant:"success"})}}),q=Qe({checked:C.autoOpenOnFail}),D=Qe({checked:C.autoReload}),V=Qe({checked:C.autoSyncEH}),U=Qe({checked:C.syncFromExHentai}),F=re({label:m("common.save"),variant:"default",size:"sm",onClick:async()=>{const G=A.value.trim(),J=L.value.trim(),te=E.value.trim();if(G&&!on(G)){_e({title:m("auth.msg.badId"),variant:"destructive"});return}if(J&&!an(J)){_e({title:m("auth.msg.badHash"),variant:"destructive"});return}if(te&&!rn(te)){_e({title:`${m("auth.msg.badIgneous")}: ${te}`,variant:"destructive"});return}const de=ho({ipb_member_id:G,ipb_pass_hash:J,igneous:te,autoOpenOnFail:q.getAttribute("aria-checked")==="true",autoReload:D.getAttribute("aria-checked")==="true",autoSyncEH:V.getAttribute("aria-checked")==="true",syncFromExHentai:U.getAttribute("aria-checked")==="true"});await fo(de),ya(),ed(!1),_e({title:m("auth.msg.saved"),variant:"success"}),window.setTimeout(()=>location.reload(),200)}}),B=_("div",{className:"ehx-auth-actions-right"},[C.ipb_member_id?re({label:m("common.restore"),variant:"secondary",size:"sm",onClick:async()=>{await fo(C),ya(),_e({title:m("auth.msg.restored"),variant:"success"}),window.setTimeout(()=>location.reload(),200)}}):null,F]);return _("div",{className:"ehx-auth-adv"},[er({label:m("auth.importLabel"),control:M}),_("div",{className:"ehx-auth-grid2"},[er({label:m("auth.memberId"),control:A}),er({label:m("auth.igneous"),control:E})]),er({label:m("auth.passHash"),control:L}),_("div",{className:"ehx-auth-toggles"},[_("div",{className:"ehx-auth-row"},[_("span",{},[m("auth.autoOpen")]),q]),_("div",{className:"ehx-auth-row"},[_("span",{},[m("auth.autoReload")]),D]),_("div",{className:"ehx-auth-row"},[_("span",{},[m("auth.syncEH")]),V]),_("div",{className:"ehx-auth-row"},[_("span",{},[m("auth.syncEx")]),U])]),_("div",{className:"ehx-auth-actions"},[tl({text:()=>Rf({...dr(),ipb_member_id:A.value.trim(),ipb_pass_hash:L.value.trim(),igneous:E.value.trim()}),label:"JSON",write:G=>{Wt(G)}}),B])])}function g(){if(l&&(l.remove(),l=null),c=null,u=null,!r)return;const C=dr(),A=p(),E=i?`auth.status.${i}`:"auth.status.manual";c=_("div",{className:"ehx-auth-update-slot"}),y();const M=[_("div",{className:"ehx-auth-head"},[_("div",{},[_("div",{className:"ehx-auth-title-row"},[_("div",{className:"ehx-auth-title"},[m("auth.title")]),!A&&C.ipb_member_id?hn({text:`#${C.ipb_member_id}`,variant:"secondary"}):null]),_("div",{className:"ehx-auth-sub"},[m(A?E:"auth.status.manual")])]),re({label:"",icon:"x",variant:"ghost",size:"icon",ariaLabel:m("common.close"),onClick:h})])];if(A)M.push(k(),c,_("div",{className:"ehx-auth-links"},[re({label:m("auth.forum"),variant:"ghost",size:"sm",onClick:()=>{Xc(location.href),location.href="https://forums.e-hentai.org/index.php?act=Login"}}),C.ipb_member_id?re({label:m("common.restore"),variant:"ghost",size:"sm",onClick:async()=>{await fo(C),ya(),_e({title:m("auth.msg.restored"),variant:"success"}),window.setTimeout(()=>location.reload(),200)}}):null,re({label:m("settings.btn"),variant:"ghost",size:"sm",onClick:()=>{P(),Ld("appearance")}}),re({label:m("auth.advanced"),variant:"ghost",size:"sm",onClick:()=>{o=!o,g()}})])),o&&M.push(v());else{const q=kt()==="exhentai";u=Qe({checked:yn(cr),onChange:U=>{ip(cr,U)}});const D=re({label:m(q?"menu.toEH":"menu.toEx"),variant:"outline",size:"sm",onClick:()=>{const U=q?"e-hentai.org":"exhentai.org";location.href=`https://${U}${location.pathname}${location.search}${location.hash}`}});D.style.width="100%";const V=re({label:m("settings.openHub"),variant:"default",size:"sm",onClick:()=>{P(),Ld("appearance")}});if(V.style.width="100%",M.push(_("div",{className:"ehx-auth-quick"},[_("div",{className:"ehx-auth-row ehx-auth-row--strong"},[_("span",{},[m("settings.shadcn.enable")]),u]),D]),V,c,_("div",{className:"ehx-auth-links"},[re({label:m("auth.switchAccount"),variant:"ghost",size:"sm",onClick:()=>{a=!a,g()}}),re({label:m("auth.advanced"),variant:"ghost",size:"sm",onClick:()=>{o=!o,g()}})])),a){const U=re({label:m("auth.forum"),variant:"outline",size:"sm",onClick:()=>{Xc(location.href),location.href="https://forums.e-hentai.org/index.php?act=Login"}});U.style.width="100%",M.push(_("div",{className:"ehx-auth-relogin"},[k(),U]))}o&&M.push(v())}l=_("section",{className:"ehx-auth-panel",role:"dialog","aria-modal":"false"},M),t.insertBefore(l,n)}function w(C){C&&(i=C),kl("auth-dock"),r=!0,f(),g(),d||(window.addEventListener("keydown",x),document.addEventListener("pointerdown",b),d=!0)}function P(){r&&(r=!1,o=!1,a=!1,f(),g(),d&&(window.removeEventListener("keydown",x),document.removeEventListener("pointerdown",b),d=!1))}return wl("auth-dock",P),np(()=>{u&&u.isConnected&&Ao(u,yn(cr))}),n.addEventListener("click",()=>{r?h():w(i??"manual")}),t.appendChild(n),e.appendChild(t),f(),{setWarning(C){const A=i!==C;i=C,f(),r&&A&&g()},setUpdateInfo(C){s=C,r&&c&&y()},open:w,close:P,rerender(){f(),r&&g()}}}const Zi="gallery.autopager",bn={infiniteList:!0,moreThumbs:!0,commentPauseControl:!0,prefetchNext:!1,maxPages:15,delayMs:1500,liveUrlUpdate:!1,adsBeGone:!0,fullWidth:!1};function qf(e,t,n,r){return typeof e!="number"||!Number.isFinite(e)?r:Math.max(t,Math.min(n,Math.round(e)))}function Lr(e,t){return typeof e=="boolean"?e:t}function td(e){const t=e&&typeof e=="object"?e:{};return{infiniteList:Lr(t.infiniteList,bn.infiniteList),moreThumbs:Lr(t.moreThumbs,bn.moreThumbs),commentPauseControl:Lr(t.commentPauseControl,bn.commentPauseControl),prefetchNext:Lr(t.prefetchNext,bn.prefetchNext),maxPages:qf(t.maxPages,0,500,bn.maxPages),delayMs:qf(t.delayMs,500,1e4,bn.delayMs),liveUrlUpdate:Lr(t.liveUrlUpdate,bn.liveUrlUpdate),adsBeGone:Lr(t.adsBeGone,bn.adsBeGone),fullWidth:Lr(t.fullWidth,bn.fullWidth)}}function sn(){return td(Ia(Zi,bn))}function Vn(e){const t=td({...sn(),...e});return gs(Zi,bn,t),t}function YP(e){if(e)return e;if(typeof location<"u"&&typeof location.href=="string")return location.href}function XP(e,t){if(!e)return null;const n=e.trim();if(!n||n==="#"||/^javascript:/i.test(n))return null;const r=YP(t);if(r)try{const o=new URL(n,r);o.hash="";const a=new URL(r);return a.hash="",o.href===a.href?null:o.href}catch{}return t&&n===t.trim()?null:n}function Hf(e,t,n){for(const r of t){const o=e.querySelectorAll(r);for(let a=0;a<o.length;a+=1){const i=o[a];if(!i)continue;const s=typeof i.getAttribute=="function"?i.getAttribute("href"):i.href,l=XP(s,n);if(l)return l}}return null}const JP=["#dnext","#unext",'.searchnav a[href*="next="]',".ptt td.ptds + td > a",".ptt td:last-child > a"],ZP=[".ptt td.ptds + td > a",".ptt td:last-child > a"];function Uf(e,t){return Hf(e,JP,t)}function Ff(e,t){return Hf(e,ZP,t)}function QP(e,t){return t==="t"?Array.from(e.querySelectorAll(".itg.gld > .gl1t")):Array.from(e.querySelectorAll("table.itg > tbody > tr")).filter(r=>!(r.querySelector("th")||r.classList?.contains("itd")||r.querySelector(".itd")||!r.children||r.children.length<=1))}function jf(e){const t=Array.from(e.querySelectorAll("#gdt > a"));return t.length>0?t:Array.from(e.querySelectorAll("#gdt > .gdtm, #gdt > .gdtl"))}function nd(e){return e.querySelectorAll("#cdiv > .c1").length}function Wf(e){return/^#(?:comments|c\d+)$/i.test(e)}function eS(e,t){const n=/\/g\/(\d+)\/[a-f0-9]+/i.exec(e);if(!n||!n[1])return null;const r=Number(n[1]);if(!Number.isFinite(r)||r<=0)return null;try{const o=new URL(t);return o.searchParams.set("next",String(r+1)),o.searchParams.delete("prev"),o.href}catch{return null}}const Kf="settings",ln={softHide:!0,hideVisited:!1,showHidden:!1,filtersEnabled:!0,minPages:0,minRating:0,titleRegex:"",uploaderRegex:"",tagRegex:"",tagPreviewOnHover:!0,showRelativeTime:!0,showBar:!0};function Vf(e){const t=e&&typeof e=="object"?e:{},n=typeof t.minPages=="number"&&Number.isFinite(t.minPages)?Math.max(0,Math.floor(t.minPages)):ln.minPages,r=typeof t.minRating=="number"&&Number.isFinite(t.minRating)?Math.max(0,Math.min(5,t.minRating)):ln.minRating;return{softHide:typeof t.softHide=="boolean"?t.softHide:ln.softHide,hideVisited:typeof t.hideVisited=="boolean"?t.hideVisited:ln.hideVisited,showHidden:typeof t.showHidden=="boolean"?t.showHidden:ln.showHidden,filtersEnabled:typeof t.filtersEnabled=="boolean"?t.filtersEnabled:ln.filtersEnabled,minPages:n,minRating:r,titleRegex:typeof t.titleRegex=="string"?t.titleRegex:ln.titleRegex,uploaderRegex:typeof t.uploaderRegex=="string"?t.uploaderRegex:ln.uploaderRegex,tagRegex:typeof t.tagRegex=="string"?t.tagRegex:ln.tagRegex,tagPreviewOnHover:typeof t.tagPreviewOnHover=="boolean"?t.tagPreviewOnHover:ln.tagPreviewOnHover,showRelativeTime:typeof t.showRelativeTime=="boolean"?t.showRelativeTime:ln.showRelativeTime,showBar:typeof t.showBar=="boolean"?t.showBar:ln.showBar}}function Ct(){const e=Nt(Sr,Kf,{});return Vf(e)}function Qi(e){const t=Vf({...Ct(),...e});return Dt(Sr,Kf,t),t}function tS(e){if(typeof e!="string"||!e)return[];const t=[];for(const n of e.split(/\r?\n/)){const r=n.trim();if(!(!r||r.startsWith("#")))try{t.push(new RegExp(r,"i"))}catch{}}return t}const es=new Map,nS=32;function rd(e){if(!e)return[];const t=es.get(e);if(t)return t;const n=tS(e);return es.size>=nS&&es.clear(),es.set(e,n),n}function rS(e,t){if(e.isHidden&&!t.showHidden)return"hidden";if(e.isVisited&&t.hideVisited)return"visited";if(!t.filtersEnabled)return null;if(t.minPages>0&&e.pages>0&&e.pages<t.minPages)return"pages";if(t.minRating>0&&e.rating!==null&&e.rating<t.minRating)return"rating";if(rd(t.titleRegex).some(a=>a.test(e.title)))return"title";if(rd(t.uploaderRegex).some(a=>a.test(e.uploader)))return"uploader";const o=rd(t.tagRegex);return o.length>0&&e.tags.some(a=>o.some(i=>i.test(a)))?"tag":null}const od=512*1024,Gf="ExDeck.settings",Yf=1;function Xf(){const e=ll(),t=Nt("settings","hiddenModules",[]),{provider:n,language:r,fallback:o,fallbackOrder:a,deeplTier:i}=Do();return{format:Gf,version:Yf,language:al(),dock:Qc(),profile:zo(),modules:Object.fromEntries(e.filter(s=>!s.locked).map(s=>[s.id,s.enabled])),hidden:e.filter(s=>Array.isArray(t)&&t.includes(s.id)).map(s=>s.id),appearance:Kc(),autopager:sn(),enhancer:ga(),reader:Qt(),translation:{provider:n,language:r,fallback:o,fallbackOrder:a,deeplTier:i},tracker:Ct(),tags:Ft(),bookmarks:En()}}function qe(e){if(!e)throw new Error("Invalid ExDeck settings")}function ad(e){qe(e&&typeof e=="object"&&!Array.isArray(e))}function id(e,t,n=[]){ad(e),qe(Object.keys(e).length===Object.keys(t).length);for(const[r,o]of Object.entries(t)){if(qe(Object.hasOwn(e,r)),n.includes(r))continue;const a=e[r];qe(typeof a==typeof o),typeof a=="object"&&id(a,o),typeof a=="number"&&qe(Number.isFinite(a)),typeof a=="string"&&qe(a.length<=32768&&!a.includes("\0"))}}function sd(e,t){for(const[n,r]of Object.entries(t)){const o=e[n];typeof r=="object"?sd(o,r):qe(o===r)}}function ld(e){qe(e.length<=od&&new TextEncoder().encode(e).length<=od);const t=JSON.parse(e);id(t,Xf(),["hidden","bookmarks","tags"]),qe(t.format===Gf&&t.version===Yf),qe(["auto","ru","en"].includes(t.language)&&["br","bl","tr","tl"].includes(t.dock)),qe(["safe","balanced","fast"].includes(t.profile));const n=new Set(ll().map(d=>d.id));qe(Array.isArray(t.hidden)&&t.hidden.every(d=>n.has(d))),qe(new Set(t.hidden).size===t.hidden.length);const r=t.appearance;qe(Wi.includes(r.preset)&&Hc.includes(r.accent)),qe(Uc.includes(r.radius)&&ba.includes(r.navMode)),qe(ba.includes(r.mobileNavMode)),sd(t.autopager,td(t.autopager)),sd(t.reader,rc(t.reader));const o=/^[a-zA-Z]{2,8}(?:-[a-zA-Z0-9]{1,8}){0,2}$/,a=t.translation;qe(o.test(a.language)&&o.test(t.reader.lensTargetLang)),qe([t.reader.lensSourceLang,t.reader.lensOcrLang].every(d=>!d||o.test(d))),qe(t.reader.lensFontFamily.length<=256&&!/[;{}<>\r\n()]/.test(t.reader.lensFontFamily)),qe(a.provider==="none"||li.includes(a.provider)),qe(["free","pro"].includes(a.deeplTier)),qe(!a.fallbackOrder||a.fallbackOrder.split(",").every(d=>li.some(p=>p===d.trim())));const i=t.enhancer.hoverPreviewDelayMs;qe(Number.isInteger(i)&&i>=0&&i<=5e3);const s=t.tracker;qe(Number.isSafeInteger(s.minPages)&&s.minPages>=0),qe(s.minRating>=0&&s.minRating<=5);for(const d of[s.titleRegex,s.tagRegex,s.uploaderRegex])for(const p of d.split(/\r?\n/).map(h=>h.trim()))p&&p.startsWith("#");id(t.tags,Ft(),["colors"]);const{cacheTtlDays:l,colors:c}=t.tags;qe(Number.isInteger(l)&&l>=1&&l<=365),ad(c);for(const[d,p]of Object.entries(c))qe(Bo(d)===d&&typeof p=="string"&&/^#[\da-f]{6}$/i.test(p));qe(Array.isArray(t.bookmarks)&&t.bookmarks.length<=ha);const u=new Set;for(const d of t.bookmarks){ad(d),qe(Object.keys(d).every(h=>["ns","tn","addedAt","operator","qualifier"].includes(h))),qe(typeof d.ns=="string"&&typeof d.tn=="string"&&d.tn.trim()),qe(d.ns.length<=64&&d.tn.length<=1024&&!/[\r\n\0]/.test(d.ns+d.tn)),qe(Number.isSafeInteger(d.addedAt)&&d.addedAt>=0),qe(d.operator===void 0||d.operator==="-"||d.operator==="~"),qe(d.qualifier===void 0||Sl.has(d.qualifier));const p=JSON.stringify([d.ns.trim().toLowerCase(),d.tn.trim().toLowerCase()]);qe(!u.has(p)),u.add(p)}return t}function oS(){const e=JSON.stringify(Xf(),null,2);return ld(e),e}function aS(e){const t=ld(e),n=[["core.lang",t.language],["core.dockPosition",t.dock],["core.queue.profile",t.profile],["mod.settings.hiddenModules",t.hidden],["mod."+cr+".state",t.appearance],["mod."+Zi+".state",t.autopager],["mod."+uo+".settings",t.enhancer],["mod."+ea+".settings",t.reader],["mod."+Sr+".settings",t.tracker],["mod."+nn+".settings",t.tags],["mod."+nn+".bookmarks",t.bookmarks],["mod."+yl+".settings",{...Do(),...t.translation}]];for(const[o,a]of Object.entries(t.modules))n.push(["mod."+o+".enabled",a]);const r=new Map;try{for(const[o,a]of n){const i=typeof a=="object"?JSON.stringify(a):a,s=GM_getValue(o,null);if(s!==i&&(r.set(o,s),GM_setValue(o,i),GM_getValue(o,null)!==i))throw new Error("Write failed")}}catch(o){for(const[a,i]of r)try{GM_setValue(a,i)}catch{}throw o}}function Jf(e,t,n){const r=Math.max(e,t,n),o=r-Math.min(e,t,n);return{h:((o?r===e?(t-n)/o:r===t?2+(n-e)/o:4+(e-t)/o:0)*60+360)%360,s:r?o/r:0,v:r/255}}function Zf(e,t,n){return[5,3,1].map(r=>{const o=(r+e/60)%6;return Math.round(255*n*(1-t*Math.max(0,Math.min(o,4-o,1))))})}const iS=`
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
`,Qf=["#f472b6","#f87171","#fb923c","#fbbf24","#a3e635","#34d399","#2dd4bf","#22d3ee","#60a5fa","#818cf8","#a78bfa","#e879f9","#ffffff","#a1a1aa","#52525b","#000000"];function wa(e){return"#"+e.map(t=>t.toString(16).padStart(2,"0")).join("")}function sS(e,t,n,r){Pt("ehx-color-picker",iS);const o=_("span",{className:"ehx-color-chip"}),a=_("small"),i=_("button",{type:"button",title:e,className:"ehx-color-trigger"},[o,_("strong",{},[e]),a]);function s(u){t=u,o.style.backgroundColor=u,a.textContent=u.toUpperCase()}s(t);let l;const c=ab({trigger:i,ariaLabel:e,onOpenChange:u=>{u&&l?.render(t)},content:()=>(l=lS(e,n,u=>{u!==t&&(r(u),s(u)),c.close()}),l.panel)});return{trigger:i,setValue:s}}function lS(e,t,n){const r=De()==="ru",o=_("span",{className:"ehx-color-chip"}),a=ot({ariaLabel:e+" HEX",placeholder:"#RRGGBB",autocomplete:"off"});a.spellcheck=!1;const i=[0,0,0];let s=Jf(0,0,0);const l=_("div",{className:"ehx-color-wheel"});l.title=r?"Оттенок и насыщенность":"Hue and saturation";const c=r?"Яркость":"Brightness",u=Va({max:100,showValue:!0,ariaLabel:c,onInput:v=>{s.v=v/100,d()}});function d(){y(wa(Zf(s.h,s.s,s.v)),!1,!0)}function p(v){const g=l.getBoundingClientRect(),w=2*(v.clientX-g.left)/g.width-1,P=2*(v.clientY-g.top)/g.height-1;s.h=(Math.atan2(w,-P)*180/Math.PI+360)%360,s.s=Math.min(1,Math.hypot(w,P)),s.v||(s.v=1),d()}l.onpointerdown=v=>{v.button!==0||!v.isPrimary||(l.setPointerCapture(v.pointerId),p(v))},l.onpointermove=v=>{l.hasPointerCapture(v.pointerId)&&p(v)};const h=["R","G","B"].map((v,g)=>Va({max:255,showValue:!0,ariaLabel:e+" "+v,onInput:w=>{i[g]=w,y(wa(i))}})),x=Qf.map(v=>_("button",{type:"button",className:"ehx-color-chip",title:v,ariaLabel:v,style:{backgroundColor:v},onClick:()=>y(v)})),b=re({label:m("common.save"),size:"sm",onClick:()=>n(wa(i))}),f=re({label:r?"По умолчанию":"Default",variant:"outline",size:"sm",onClick:()=>y(t)});function y(v,g=!1,w=!1){const P=/^#?[0-9a-f]{6}$/i.test(v);if(b.disabled=!P,a.setAttribute("aria-invalid",String(!P)),!P)return;const C=v.replace(/^#/,"").toLowerCase();g||(a.value="#"+C.toUpperCase()),o.style.backgroundColor="#"+C,i.forEach((E,L)=>{i[L]=parseInt(C.slice(L*2,L*2+2),16)}),w||(s=Jf(i[0],i[1],i[2]));const A=s.h*Math.PI/180;l.style.setProperty("--x",50+50*s.s*Math.sin(A)+"%"),l.style.setProperty("--y",50-50*s.s*Math.cos(A)+"%"),l.style.setProperty("--shade",String(1-s.v)),Us(u,Math.round(s.v*100)),u.style.setProperty("--channel","linear-gradient(to right,#000,"+wa(Zf(s.h,s.s,1))+")"),h.forEach((E,L)=>{Us(E,i[L]);const M=q=>wa(i.map((D,V)=>L===V?q:D));E.style.setProperty("--channel","linear-gradient(to right,"+M(0)+","+M(255)+")")}),x.forEach((E,L)=>E.setAttribute("aria-pressed",String(Qf[L]==="#"+C)))}return a.addEventListener("input",()=>y(a.value.trim(),!0)),a.addEventListener("keydown",v=>{v.key==="Enter"&&!v.isComposing&&(v.preventDefault(),b.click())}),{panel:_("div",{className:"ehx-color-panel"},[_("strong",{},[e]),_("div",{className:"ehx-color-row"},[o,a]),l,_("div",{className:"ehx-color-row ehx-color-brightness"},[c,u]),_("div",{className:"ehx-color-presets"},x),...h.map((v,g)=>_("div",{className:"ehx-color-row"},["RGB"[g],v])),_("div",{className:"ehx-color-actions"},[f,b])]),render:y}}const ts=e=>e.trim().toLowerCase().replace(/ё/g,"е");function cS(e){const t=ts(e).split(/\s+/).filter(Boolean),n=o=>t.every(a=>o.includes(a)),r=new Set;for(const o of Object.keys(rl)){const a=ts(rl[o]),i=ts(Qu[o]);n(a+" "+i)&&(r.add(a),r.add(i))}return o=>{const a=ts(o);return!!t.length&&(n(a)||r.has(a))}}const eg="ehx-autopager",tg="ehx-ap-host",cd="ehx-abg",ng="ehx-fw-fallback",dd="data-ehx-fw",dS='iframe[src*="juicyads"] { display: none !important; visibility: hidden !important; }',uS='html[data-ehx-fw="1"] #gdt, html[data-ehx-fw="1"] div.ido { max-width: none !important; margin-left: 16px !important; margin-right: 16px !important; }',pS=`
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
`,rg=`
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
`;function hS(){return document.head??document.documentElement}function ud(e,t){const n=hS();if(!n)return;let r=document.getElementById(e);r?(r.textContent!==t&&(r.textContent=t),document.head&&r.parentElement!==document.head&&document.head.appendChild(r)):(r=document.createElement("style"),r.id=e,r.textContent=t,n.appendChild(r))}function ns(){if(typeof document>"u")return;const e=sn(),t=document.documentElement;t&&(e.fullWidth?t.setAttribute(dd,"1"):t.removeAttribute(dd)),e.adsBeGone?ud(cd,dS):document.getElementById(cd)?.remove(),ud(ng,uS)}function og(){typeof document>"u"||(document.documentElement?.removeAttribute(dd),document.getElementById(cd)?.remove(),document.getElementById(ng)?.remove())}function Mt(e){try{const t=new URL(e,location.href);return t.hash="",t.href}catch{return e}}function mS(e){const t=e.tagName==="TABLE"?e:e.closest("table"),n=t?Array.from(t.querySelectorAll("tr")):[];let r=0;for(const o of n){let a=0;for(let i=0;i<o.children.length;i+=1){const s=o.children[i];a+=s&&typeof s.colSpan=="number"&&s.colSpan>0?s.colSpan:1}if(a>r&&(r=a),r>=4&&o.querySelector("th"))break}return r>0?r:4}function ag(e){window.dispatchEvent(new CustomEvent("ehx:page-appended",{detail:{pageNum:e}}))}function fS(){const e=sn();if(!e.infiniteList)return()=>{};const t=Id(document);if(!t)return()=>{};const n=t,r=n==="t"?document.querySelector(".itg.gld"):document.querySelector("table.itg > tbody")??document.querySelector("table.itg");if(!r)return()=>{};const o=r;mr({mode:"adopted"}),Pt(eg,rg),ud(tg,pS);const a=n==="t"?o:o.closest("table")??o,i=_("div",{className:"ehx-ap-sentinel"});i.setAttribute("aria-hidden","true"),a.insertAdjacentElement("afterend",i);const s=new Set([Mt(location.href)]),l=[],c=[],u=new Set;let d=Uf(document,location.href),p=1,h=0,x=!1,b=!1,f=!d,y=!1,k=0,v=null,g=null,w=location.href,P=null,C=null,A=null;function E(){v!==null&&(window.clearTimeout(v),v=null)}function L(){g!==null&&(window.clearTimeout(g),g=null)}function M(){for(const $ of l)$.link.textContent=`${m("ap.page")} ${$.pageNum}`,$.btnTop.textContent=m("ap.top"),$.btnPrev.textContent=m("ap.prev"),$.btnNext.textContent=m("ap.next"),$.btnBottom.textContent=m("ap.bottom"),$.btnPause.textContent=m(x?"ap.resume":"ap.pause"),$.btnPause.setAttribute("aria-pressed",String(x)),$.btnPause.classList.toggle("ehx-ap-btn--primary",x)}function q($,se,R=!1){const j=_("a",{className:"ehx-ap-sep-link",href:se},[`${m("ap.page")} ${$}`]),ne=_("button",{type:"button",className:"ehx-ap-btn",onClick:()=>{window.scrollTo({top:0,behavior:"smooth"})}},[m("ap.top")]),ce=_("button",{type:"button",className:"ehx-ap-btn",onClick:()=>{const ve=l.findIndex(Je=>Je.pageNum===$),Ve=ve>0?l[ve-1]:void 0;Ve?Ve.wrapper.scrollIntoView({behavior:"smooth",block:"start"}):a.scrollIntoView({behavior:"smooth",block:"start"})}},[m("ap.prev")]),ie=_("button",{type:"button",className:"ehx-ap-btn",onClick:()=>{const ve=l.findIndex(Je=>Je.pageNum===$),Ve=ve>=0?l[ve+1]:void 0;Ve?Ve.wrapper.scrollIntoView({behavior:"smooth",block:"start"}):window.scrollTo({top:document.documentElement.scrollHeight,behavior:"smooth"})}},[m("ap.next")]),oe=_("button",{type:"button",className:"ehx-ap-btn",onClick:()=>{window.scrollTo({top:document.documentElement.scrollHeight,behavior:"smooth"})}},[m("ap.bottom")]),be=_("button",{type:"button",className:x?"ehx-ap-btn ehx-ap-btn--primary":"ehx-ap-btn",onClick:()=>{x=!x,M(),!x&&!f&&te()}},[m(x?"ap.resume":"ap.pause")]);be.setAttribute("aria-pressed",String(x));const he=Po([j,_("div",{className:"ehx-ap-sep-actions"},[ne,ce,ie,oe,be])],{theme:"dark",className:R?"ehx-ap-sep ehx-ap-sep--top":"ehx-ap-sep"});he.setAttribute("role","region"),he.setAttribute("aria-label",`${m("ap.page")} ${$}`);let Ae=he;if(n!=="t"&&!R){const ve=_("td",{className:"ehx-ap-sep-cell"},[he]);ve.colSpan=mS(o),Ae=_("tr",{},[ve])}return{wrapper:Ae,bar:he,link:j,btnTop:ne,btnPrev:ce,btnNext:ie,btnBottom:oe,btnPause:be,pageNum:$}}function D(){const $=sn();return $.maxPages>0&&h>=$.maxPages}function V($){if(!sn().prefetchNext||y||x||f||D()||document.hidden||ft())return;const R=Mt($);s.has(R)||P&&Mt(P.url)===R||C!==$&&(C=$,A=tt({url:$,priority:2}).then(j=>{if(y||j.status<200||j.status>=300)return null;const ne={url:$,html:j.text};return C===$&&(P=ne),ne}).catch(()=>null).finally(()=>{C===$&&(C=null,A=null)}))}let U=null;if(e.liveUrlUpdate&&typeof IntersectionObserver<"u"){const $=new Set,se=()=>{if(g=null,y||$.size===0)return;let j=null;for(const ce of $){if(!ce.isConnected){$.delete(ce);continue}const ie=ce.getBoundingClientRect();if(ie.bottom<0)continue;const oe=ce.getAttribute("href")??"";(!j||ie.top<j.top)&&(j={el:ce,top:ie.top,href:oe})}if(!j)return;const ne=eS(j.href,location.href);if(ne&&ne!==w){w=ne;try{history.replaceState(null,"",ne)}catch{}}};U=new IntersectionObserver(j=>{for(const ne of j)ne.isIntersecting?$.add(ne.target):$.delete(ne.target);g===null&&(g=window.setTimeout(se,200))},{threshold:.1});const R=j=>{if(!U)return;const ne=j.querySelectorAll('a[href*="/g/"]');for(let ce=0;ce<ne.length;ce+=1){const ie=ne[ce];!ie||u.has(ie)||(u.add(ie),U.observe(ie))}};R(o),o.__ehxObserveLinks=R}function F($){const se=o.__ehxObserveLinks;se&&se($)}async function B($){const se=Mt($);if(P&&Mt(P.url)===se){const j=P.html;return P=null,j}if(C===$&&A){const j=await A;if(j&&Mt(j.url)===se)return P=null,j.html}const R=await tt({url:$,priority:4});return R.status<200||R.status>=300?null:R.text}let G=!1;async function J(){if(y||x||b||f||!d||document.hidden||ft())return;if(D()){f=!0;return}const $=sn(),se=Math.max(0,$.delayMs-(Date.now()-k));if(se>0){v===null&&(v=window.setTimeout(()=>{v=null,J()},se));return}const R=d,j=Mt(R);if(s.has(j)){f=!0;return}b=!0,s.add(j);try{const ne=await B(R);if(y)return;if(!ne){f=!0;return}const ce=kn(ne),ie=QP(ce,n);if(ie.length===0){f=!0;return}p+=1,h+=1;const oe=q(p,R);l.push(oe),o.appendChild(oe.wrapper);for(const be of ie){const he=document.importNode(be,!0);o.appendChild(he),c.push(he),F(he)}d=Uf(ce,R),(!d||s.has(Mt(d))||D())&&(f=!0),ag(p),!f&&d&&V(d)}catch{s.delete(j),x=!0,M()}finally{b=!1,k=Date.now(),G&&!x&&!f&&!y&&te()}}function te(){if(!(y||x||b||f||!d)){if(D()){f=!0;return}J()}}let de=null;typeof IntersectionObserver<"u"&&(de=new IntersectionObserver($=>{for(const se of $)G=se.isIntersecting,se.isIntersecting&&te()},{rootMargin:"0px 0px 600px 0px"}),de.observe(i));const S=q(1,location.href,!0);l.push(S),a.insertAdjacentElement("beforebegin",S.wrapper),d&&!f&&e.prefetchNext&&V(d);const z=$o(M),N=ii(()=>{ft()&&(x=!0,E(),M())}),W=()=>{!document.hidden&&G&&!x&&!f&&!y&&te()};return document.addEventListener("visibilitychange",W),()=>{y=!0,E(),L(),z(),N(),document.removeEventListener("visibilitychange",W),de?.disconnect(),U?.disconnect(),delete o.__ehxObserveLinks,i.remove();for(const $ of l)$.wrapper.remove();for(const $ of c)$.remove();document.getElementById(tg)?.remove()}}function gS(){const e=sn();if(!e.moreThumbs&&!e.commentPauseControl)return()=>{};const t=document.querySelector("#gdt");if(!t)return()=>{};const n=document.querySelector("table.ptb"),r=new Set([Mt(location.href)]),o=[];let a=Ff(document,location.href),i=jf(document).length,s=nd(document);const l=document.querySelector("p.gpc")?.textContent??"",u=/of\s+([\d,]+)/i.exec(l)?.[1]??"";let d=1,p=0,h=Wf(location.hash),x=!1,b=!e.moreThumbs||!a,f=!1,y=0,k=null,v=null,g=null,w=null,P=null;function C(){k!==null&&(window.clearTimeout(k),k=null)}let A=null,E=null,L=null,M=null,q=null;function D(){if(!A||!E||!L||!M||!q)return;E.classList.remove("ehx-ap-dot--loading","ehx-ap-dot--paused","ehx-ap-dot--done");let j="";x?(E.classList.add("ehx-ap-dot--loading"),j=m("ap.loading")):h?(E.classList.add("ehx-ap-dot--paused"),j=m("ap.paused")):b?(E.classList.add("ehx-ap-dot--done"),j=m("ap.done")):j=m("ap.loading"),L.textContent=`${j} (${i})`,M.textContent=`${m("ap.comments")} (${s}) ↓`,q.textContent=`${m("ap.resume")} ↑`,q.hidden=!h}if(e.commentPauseControl){mr({mode:"adopted"}),Pt(eg,rg);const j=Yt();E=_("span",{className:"ehx-ap-dot"}),L=_("span",{});const ne=_("span",{className:"ehx-ap-pill-status"},[E,L]);ne.setAttribute("aria-live","polite"),M=_("button",{type:"button",className:"ehx-ap-btn",onClick:()=>{z()}},[`${m("ap.comments")} (${s}) ↓`]),q=_("button",{type:"button",className:"ehx-ap-btn ehx-ap-btn--primary",hidden:!h,onClick:()=>{N()}},[`${m("ap.resume")} ↑`]),A=_("div",{className:"ehx-ap-pill"},[ne,_("div",{className:"ehx-ap-pill-actions"},[M,q])]),A.setAttribute("role","status"),A.setAttribute("aria-label",m("mod.gallery.autopager.name")),j.appendChild(A),D()}function V(){const j=sn();return j.maxPages>0&&p>=j.maxPages}function U(j){const ne=sn();if(!ne.moreThumbs||!ne.prefetchNext||f||h||b||V()||document.hidden||ft())return;const ce=Mt(j);r.has(ce)||g&&Mt(g.url)===ce||w!==j&&(w=j,P=tt({url:j,priority:2}).then(ie=>{if(f||ie.status<200||ie.status>=300)return null;const oe={url:j,html:ie.text};return w===j&&(g=oe),oe}).catch(()=>null).finally(()=>{w===j&&(w=null,P=null)}))}async function F(j){const ne=Mt(j);if(g&&Mt(g.url)===ne){const ie=g.html;return g=null,ie}if(w===j&&P){const ie=await P;if(ie&&Mt(ie.url)===ne)return g=null,ie.html}const ce=await tt({url:j,priority:4});return ce.status<200||ce.status>=300?null:ce.text}function B(j){if(!t)return;const ne=t.querySelector(":scope > .c");for(const ce of j){const ie=document.importNode(ce,!0);ne?t.insertBefore(ie,ne):t.appendChild(ie),o.push(ie)}}let G=!1;async function J(){if(!e.moreThumbs||f||h||x||b||!a||document.hidden||ft())return;if(V()){b=!0,D();return}const j=sn(),ne=Math.max(0,j.delayMs-(Date.now()-y));if(ne>0){k===null&&(k=window.setTimeout(()=>{k=null,J()},ne));return}const ce=a,ie=Mt(ce);if(r.has(ie)){b=!0,D();return}x=!0,r.add(ie),D();const oe=(async()=>{try{const be=await F(ce);if(f)return;if(!be){b=!0;return}const he=kn(be),Ae=jf(he);if(Ae.length===0){b=!0;return}B(Ae),d+=1,p+=1,i+=Ae.length,s=nd(document);const ve=document.querySelector(".ehx-gtoolbar-count");ve&&u&&(ve.textContent=`Showing 1 - ${i} of ${u} images`),a=Ff(he,ce),(!a||r.has(Mt(a))||V())&&(b=!0),ag(d),!b&&a&&!h&&U(a)}catch{r.delete(ie),h=!0}finally{x=!1,v=null,y=Date.now(),D(),G&&!h&&!b&&!f&&J()}})();v=oe,await oe}let te=null;function de(){!e.moreThumbs||!n||te||typeof IntersectionObserver>"u"||(te=new IntersectionObserver(j=>{for(const ne of j)G=ne.isIntersecting,ne.isIntersecting&&J()},{rootMargin:"0px 0px 400px 0px"}),te.observe(n))}function S(){te&&(te.disconnect(),te=null),G=!1}async function z(){h=!0,C(),S(),D(),v&&await v,!f&&(s=nd(document),D(),document.getElementById("cdiv")?.scrollIntoView({behavior:"smooth",block:"start"}))}function N(){h=!1,D(),t?.scrollIntoView({behavior:"smooth",block:"start"}),b||(de(),a&&U(a))}function W(){Wf(location.hash)&&(h=!0,C(),S(),D())}window.addEventListener("hashchange",W);const $=$o(D),se=ii(()=>{ft()&&(h=!0,C(),D())}),R=()=>{!document.hidden&&G&&!h&&!b&&!f&&J()};return document.addEventListener("visibilitychange",R),e.moreThumbs&&!h&&!b&&(de(),a&&e.prefetchNext&&U(a)),()=>{f=!0,C(),S(),window.removeEventListener("hashchange",W),$(),se(),document.removeEventListener("visibilitychange",R);for(const j of o)j.remove();A?.remove()}}let Gn=null;function xS(){Gn&&(Gn(),Gn=null),og()}const bS={id:Zi,name:()=>m("mod.gallery.autopager.name"),description:()=>m("mod.gallery.autopager.desc"),sites:["exhentai","ehentai"],pages:["galleryList","favorites","galleryDetail"],defaultEnabled:!0,early(){ns()},mount(e){Gn&&(Gn(),Gn=null),ns();const t=Dd(e.page)?fS():e.page==="galleryDetail"?gS():()=>{};Gn=t,e.onCleanup(()=>{Gn===t&&(Gn=null),t(),og()})},unmount(){xS()}},_S="https://translate-pa.googleapis.com/v1/translateHtml",vS="AIzaSyATBXajvzQLTDHEQbcpq0Ihe0vWDHmO520",yS="https://browser.translate.yandex.net/api/v1/tr.json/translate",wS="Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/148.0.0.0 YaBrowser/26.6.0.0 Safari/537.36",kS="https://webapi.laratranslate.com/translate",PS="https://oneshot-free.www.deepl.com/v1/translate",SS=4500,CS=1500,ES=4e3,AS=100,LS=200,go=15e3,pd=12e4,TS={amp:"&",lt:"<",gt:">",quot:'"',apos:"'",nbsp:" "},ka=new Map,MS=e=>e.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;");function $S(e){return e.replace(/&(#x[0-9a-f]+|#\d+|[a-z]+);/gi,(t,n)=>{if(n[0]==="#"){const r=n[1]?.toLowerCase()==="x",o=Number.parseInt(r?n.slice(2):n.slice(1),r?16:10);return o>=0&&o<=1114111?String.fromCodePoint(o):t}return TS[n.toLowerCase()]??t})}const ig=e=>`You are a professional translator. Translate the text from the user into ${e}. Preserve line breaks, formatting, URLs, names and emoji. Reply with the translation only, without explanations or quotes.`;function NS(e,t){const n=[];let r=e;for(;r.length>t;){const o=r.slice(0,t);let a=o.lastIndexOf(`
`)+1;for(const i of[/[.!?。！？]+\s*/g,/\s+/g]){if(a)break;const s=[...o.matchAll(i)].pop();s&&s.index!==void 0&&(a=s.index+s[0].length)}a||(a=/[\uD800-\uDBFF]$/.test(o)?t-1:t),n.push(r.slice(0,a)),r=r.slice(a)}return r&&n.push(r),n}async function sg(e,t){const n=e.split(`
`),r=n.map((o,a)=>({line:o,index:a})).filter(({line:o})=>o.trim().length>0);for(let o=0;o<r.length;){let a=o,i=0;for(;a<r.length&&a-o<AS&&(a===o||i+(r[a]?.line.length??0)<=ES);)i+=r[a]?.line.length??0,a+=1;const s=r.slice(o,a),l=await t(s.map(({line:c})=>c));s.forEach(({index:c},u)=>{const d=l[u];d&&(n[c]=d)}),o=a}return n.join(`
`)}async function lg(e,t,n){let r="";for(const o of NS(e,t)){const a=o.trim();if(!a){r+=o;continue}const i=o.indexOf(a);r+=o.slice(0,i)+(await n(a)).trim()+o.slice(i+a.length)}return r}async function zS(e,t,n=go){const r=await cn({method:"POST",url:_S,headers:{"Content-Type":"application/json+protobuf","X-Goog-API-Key":vS},data:JSON.stringify([[e.map(MS),"auto",t],"wt_lib"]),withCredentials:!1,timeout:n}),o=JSON.parse(r.responseText),a=Array.isArray(o)?o[0]:null;if(!Array.isArray(a))throw new Error("Unexpected response from Google Translate");return a.map(i=>$S(String(i??"")))}async function IS(e,t,n=go){const r=t.split("-")[0]||t,o=await cn({method:"POST",url:`${yS}?srv=browser_video_translation&lang=${encodeURIComponent(r)}`,headers:{"Content-Type":"application/x-www-form-urlencoded","User-Agent":wS},data:new URLSearchParams(e.map(i=>["text",i])).toString(),withCredentials:!1,timeout:n}),a=JSON.parse(o.responseText);if(a?.code!==200||!Array.isArray(a.text))throw new Error(a?.message||`Yandex Translate error ${a?.code}`);return a.text.map(i=>String(i??""))}async function RS(e,t,n=go){const o=await cn({method:"POST",url:kS,headers:{Accept:"application/json","Content-Type":"application/json"},data:JSON.stringify({q:e,source:"",target:t==="zh-CN"?"zh-Hans":t==="zh-TW"?"zh-Hant":t,instructions:[]}),withCredentials:!1,timeout:n}),a=JSON.parse(o.responseText),i=a?.content?.translation;if(typeof i!="string"||!i)throw new Error(a?.error?.message||"Unexpected response from Lara");return i}const DS={en:"en-US",pt:"pt-PT","zh-CN":"zh-Hans","zh-TW":"zh-Hant"};async function OS(e,t,n=go){if(t==="th")throw new Error("Thai is not supported by DeepL Free");const r=await cn({method:"POST",url:PS,headers:{"Content-Type":"application/json"},data:JSON.stringify({text:[e],target_lang:DS[t]??t,usage_type:"translate"}),withCredentials:!1,timeout:n}),o=JSON.parse(r.responseText),a=o?.translations?.[0]?.text;if(typeof a!="string"||!a)throw new Error(o?.message||"Unexpected response from DeepL Free");return a}function BS(e){const t=e.toUpperCase();return t==="EN"?"EN-US":t==="PT"?"PT-PT":t.startsWith("ZH")?t==="ZH-TW"?"ZH-HANT":"ZH-HANS":t}async function qS(e,t,n,r=go){if(!n.deeplApiKey)throw new Error("DeepL API key is missing");const o=n.deeplTier==="pro"?"https://api.deepl.com":"https://api-free.deepl.com",a=await cn({method:"POST",url:`${o}/v2/translate`,headers:{Authorization:`DeepL-Auth-Key ${n.deeplApiKey}`,"Content-Type":"application/json"},data:JSON.stringify({text:[e],target_lang:BS(t)}),withCredentials:!1,timeout:r}),s=JSON.parse(a.responseText)?.translations?.[0]?.text;if(!s)throw new Error("Invalid response from DeepL API");return s.trim()}async function HS(e,t,n,r=pd){if(!n.geminiApiKey)throw new Error("Gemini API key is missing");const o=n.geminiModel||"gemini-2.5-flash",a=await cn({method:"POST",url:`https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(o)}:generateContent`,headers:{"Content-Type":"application/json","x-goog-api-key":n.geminiApiKey},data:JSON.stringify({systemInstruction:{parts:[{text:ig(t)}]},contents:[{role:"user",parts:[{text:e}]}]}),withCredentials:!1,timeout:r}),s=JSON.parse(a.responseText)?.candidates?.[0]?.content?.parts?.map(l=>l.text||"").join("");if(!s)throw new Error("Invalid response from Gemini API");return s.trim()}async function US(e,t,n,r=pd){const o=(n.openaiBaseUrl||"").trim().replace(/\/+$/,"");if(!o)throw new Error("OpenAI base URL is missing");if(!n.openaiModel)throw new Error("OpenAI model is missing");const a={"Content-Type":"application/json"};n.openaiApiKey&&(a.Authorization=`Bearer ${n.openaiApiKey}`);const i=await cn({method:"POST",url:`${o}/chat/completions`,headers:a,data:JSON.stringify({model:n.openaiModel,temperature:.2,messages:[{role:"system",content:ig(t)},{role:"user",content:e}]}),withCredentials:!1,timeout:r}),l=JSON.parse(i.responseText)?.choices?.[0]?.message?.content;if(typeof l!="string"||!l.trim())throw new Error("Invalid response from OpenAI-compatible API");return l.replace(/^\s*<think>[\s\S]*?<\/think>/i,"").trim()}function FS(e,t,n,r){const o=Cp(r||n.language),a=e==="openai"||e==="gemini"?pd:go;switch(e){case"google":return sg(t,i=>zS(i,o.code,a));case"yandex":return sg(t,i=>IS(i,o.code,a));case"lara":return lg(t,SS,i=>RS(i,o.code,a));case"deeplfree":return lg(t,CS,i=>OS(i,o.code,a));case"deepl":return qS(t,o.code,n,a);case"gemini":return HS(t,o.name,n,a);case"openai":return US(t,o.name,n,a)}}async function jS(e,t){const n=e.trim();if(!n)return e;const r=Do(),o=kv(r);if(o.length===0)throw new Error("No translation provider is configured");const a=Cp(t),i=`${o.join(",")}\0${a.code}\0${n}`,s=ka.get(i);if(s)return s;const l=[];for(const c of o)try{const u=await FS(c,e,r,a.code);if(u.trim()){if(ka.size>=LS){const d=ka.keys().next();d.done||ka.delete(d.value)}return ka.set(i,u),u}l.push(`${c}: empty response`)}catch(u){l.push(`${c}: ${u instanceof Error?u.message:String(u)}`)}throw new Error(l.join("; ")||"Translation failed")}const hd="data-ehx-linkified",WS=new Set(["A","SCRIPT","STYLE","CODE","PRE","TEXTAREA"]);function cg(e){if(!e)return Number.NaN;const t=e.replace(/[^\d]/g,"");return t?Number.parseInt(t,10):Number.NaN}function KS(e){switch(e){case"masterwork":return m("enh.tierMasterwork");case"excellent":return m("enh.tierExcellent");case"good":return m("enh.tierGood");case"average":return m("enh.tierAverage");case"low":return m("enh.tierLow")}}function VS(e){switch(e){case"masterwork":case"excellent":return"success";case"good":return"default";case"average":return"warning";case"low":return"destructive"}}function GS(e){const t=[],n=[],r=[],o=[];let a=null;const i=Array.from(document.querySelectorAll(".c1"));for(const s of i){const l=s.querySelector(".c2"),c=s.querySelector(".c6");if(!l||!c||l.querySelector('[data-ehx-cmt-tr="1"]'))continue;const u=(c.innerText||c.textContent||"").trim();if(!u)continue;const d=document.createElement("button");d.type="button",d.className="ehx-cmt-translate-btn",d.dataset.ehxCmtTr="1",d.textContent=m("comment.translate");let p=null,h=!1;d.addEventListener("click",()=>{if(h)return;if(p){p.hidden=!p.hidden,d.textContent=p.hidden?m("comment.translate"):m("comment.showOriginal");return}const b=Qt().lensTargetLang||"ru";h=!0,d.disabled=!0,d.textContent=m("comment.translating"),jS(u,b).then(f=>{const y=document.createElement("div");y.className="ehx-cmt-translated";const k=document.createElement("div");k.className="ehx-cmt-translated-head",k.textContent=`${m("comment.translatedTo")} ${b.toUpperCase()}`;const v=document.createElement("div");v.textContent=f,y.append(k,v),c.insertAdjacentElement("afterend",y),p=y,o.push(y),d.textContent=m("comment.showOriginal")}).catch(()=>{d.textContent=m("comment.translateError")}).finally(()=>{h=!1,d.disabled=!1})});const x=l.querySelector(".c4")||l.querySelector(".c5");x?l.insertBefore(d,x):l.appendChild(d),o.push(d)}if(e.commentUrlLinks){const s=Array.from(document.querySelectorAll(".c6"));for(const l of s){if(l.hasAttribute(hd))continue;l.setAttribute(hd,"1"),n.push(l);const c=document.createTreeWalker(l,NodeFilter.SHOW_TEXT),u=[];let d;for(;d=c.nextNode();){if(!(d instanceof Text)||!d.nodeValue||!/https?:\/\//i.test(d.nodeValue))continue;let p=d.parentElement,h=!1;for(;p&&p!==l;){if(WS.has(p.tagName)){h=!0;break}p=p.parentElement}h||u.push(d)}for(const p of u){const h=p.parentNode;if(!h)continue;const x=lP(p.nodeValue??"");if(!x.some(y=>y.type==="url"))continue;const b=[],f=document.createDocumentFragment();for(const y of x)if(y.type==="url"){const k=document.createElement("a");k.href=y.value,k.textContent=y.value,k.target="_blank",k.rel="noopener noreferrer",b.push(k),f.appendChild(k)}else{const k=document.createTextNode(y.value);b.push(k),f.appendChild(k)}h.replaceChild(f,p),t.push({parent:h,original:p,inserted:b})}}}if(e.commentHideUsers.trim()||e.commentHideKeywords.trim()){const s=Array.from(document.querySelectorAll(".c1"));for(const l of s){const c=l.querySelector(".c3 a")?.textContent??l.querySelector(".c3")?.textContent??"",u=l.querySelector(".c6")?.textContent??"";iP(c,u,e.commentHideUsers,e.commentHideKeywords)&&(r.push({node:l,prevDisplay:l.style.display}),l.style.display="none")}}if(e.alternativeRating&&!document.querySelector('.ehx-hero, div.gm[data-ehx-replaced="1"]')){const s=cg(document.getElementById("favcount")?.textContent),l=cg(document.getElementById("rating_count")?.textContent),c=document.getElementById("rating_label"),u=cf(s,l);if(c&&u){const d=u.ratio.toFixed(u.ratio>=10?1:2),p=`${KS(u.tier)} · ${d}x`,h=hn({text:p,variant:VS(u.tier),title:`Favs / Ratings = ${s} / ${l} (${d})`});a=Po([h],{theme:"dark"}),a.style.display="flex",a.style.justifyContent="center",a.style.marginTop="6px",(document.getElementById("gdr")??c.closest("table")?.parentElement??c.parentElement)?.appendChild(a)}}return()=>{for(const s of t){if(!s.parent.isConnected)continue;const l=s.inserted[0];if(!(!l||l.parentNode!==s.parent)){s.parent.insertBefore(s.original,l);for(const c of s.inserted)c.parentNode===s.parent&&s.parent.removeChild(c)}}for(const s of n)s.removeAttribute(hd);for(const s of r)s.node.style.display=s.prevDisplay;for(const s of o)s.remove();a?.remove(),a=null}}const YS="ehx-enh-hover",Tr=12,XS=.4,JS=4,ZS=`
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
`;function QS(e){const t=e.closest(".gl1t, #gdt > a, #gdt > div");if(!t)return null;const n=e instanceof HTMLImageElement?e:t.querySelector("img");if(n){const o=n.currentSrc||n.getAttribute("src")||"";if(o)return{src:o,host:t}}const r=t.matches('[style*="background"]')?t:t.querySelector('[style*="background"]');if(r){const a=(r.style.backgroundImage||r.style.background||"").match(/url\(["']?([^"')]+)["']?\)/i);if(a?.[1])return{src:a[1],host:t}}return null}function eC(e){Pt(YS,ZS);const t=Yt(),n=_("img",{className:"ehx-hp-img",alt:""}),r=_("div",{className:"ehx-hp-hud"}),o=_("div",{className:"ehx-hp-box",hidden:!0},[n,r]);t.appendChild(o);let a=null,i=null,s=null,l=!1,c=!1,u=1,d=340,p=440,h=0,x=0,b=0,f=0,y=!1,k=0,v=0,g=0,w=0,P=!1;const C=()=>{const N=Math.round(u*100);r.textContent=`${N}% · ${c?"Cover":"Contain"}`},A=()=>{const N=Math.max(120,window.innerWidth-Tr*2),W=Math.max(120,window.innerHeight-Tr*2),$=Math.min(N,Math.max(160,Math.round(d*u))),se=Math.min(W,Math.max(160,Math.round(p*u))),R=Math.max(Tr,Math.min(h,window.innerWidth-$-Tr)),j=Math.max(Tr,Math.min(x,window.innerHeight-se-Tr));o.style.width=`${$}px`,o.style.height=`${se}px`,o.style.left=`${Math.round(R)}px`,o.style.top=`${Math.round(j)}px`,h=R,x=j,C()},E=(N,W)=>{const se=Math.round(d*u),R=Math.round(p*u);h=N+18+se<window.innerWidth-Tr?N+18:N-18-se,x=W-Math.round(R/2),A()},L=()=>{a!==null&&(window.clearTimeout(a),a=null),i!==null&&(window.clearTimeout(i),i=null)},M=()=>{L(),l=!1,s=null,y=!1,o.classList.remove("ehx-hp-box--drag"),o.hidden=!0},q=(N,W)=>{s=W,u=1,c=!1,n.classList.remove("ehx-hp-img--cover"),n.src=N,o.hidden=!1,l=!0,E(b,f)},D=N=>{const W=N.target;if(!W)return;const $=QS(W);if(!$)return;if($.host===s&&l){i!==null&&(window.clearTimeout(i),i=null);return}if($.host===s&&a!==null)return;L(),s=$.host,b=N.clientX,f=N.clientY;const se=Math.max(0,e.hoverPreviewDelayMs);a=window.setTimeout(()=>{a=null,q($.src,$.host)},se)},V=N=>{b=N.clientX,f=N.clientY},U=N=>{if(!s)return;const W=N.relatedTarget;if(!(W&&s.contains(W))&&!P){if(!l){L(),s=null;return}i!==null&&window.clearTimeout(i),i=window.setTimeout(()=>{P||M()},120)}},F=N=>{if(!l)return;N.preventDefault();const W=N.deltaY<0?1:-1;u=Math.max(XS,Math.min(JS,u*Math.pow(1.2,W))),A()},B=N=>{if(l){if(N.key==="Escape"){N.preventDefault(),M();return}if(N.code==="Space"||N.key===" "){const W=document.activeElement;if(W instanceof HTMLInputElement||W instanceof HTMLTextAreaElement||W instanceof HTMLSelectElement||W instanceof HTMLElement&&W.isContentEditable)return;N.preventDefault(),c=!c,n.classList.toggle("ehx-hp-img--cover",c),C()}}},G=()=>{P=!0,i!==null&&(window.clearTimeout(i),i=null)},J=()=>{P=!1,l&&!y&&M()},te=N=>{N.button!==0||!l||(N.preventDefault(),y=!0,k=N.clientX,v=N.clientY,g=h,w=x,o.classList.add("ehx-hp-box--drag"),o.setPointerCapture?.(N.pointerId))},de=N=>{y&&(h=g+(N.clientX-k),x=w+(N.clientY-v),A())},S=N=>{y&&(y=!1,o.classList.remove("ehx-hp-box--drag"),o.releasePointerCapture?.(N.pointerId))},z=()=>{if(!l||n.naturalWidth<=0||n.naturalHeight<=0)return;const N=n.naturalWidth/n.naturalHeight;N>=1?(d=Math.min(480,Math.max(300,Math.round(320*N))),p=Math.round(d/N)):(p=Math.min(520,Math.max(320,440)),d=Math.round(p*N)),A()};return n.addEventListener("load",z),o.addEventListener("mouseenter",G),o.addEventListener("mouseleave",J),o.addEventListener("pointerdown",te),o.addEventListener("pointermove",de),o.addEventListener("pointerup",S),o.addEventListener("pointercancel",S),document.addEventListener("mouseover",D,!0),document.addEventListener("mousemove",V,!0),document.addEventListener("mouseout",U,!0),document.addEventListener("keydown",B,!0),window.addEventListener("wheel",F,{passive:!1}),()=>{M(),n.removeEventListener("load",z),o.removeEventListener("mouseenter",G),o.removeEventListener("mouseleave",J),o.removeEventListener("pointerdown",te),o.removeEventListener("pointermove",de),o.removeEventListener("pointerup",S),o.removeEventListener("pointercancel",S),document.removeEventListener("mouseover",D,!0),document.removeEventListener("mousemove",V,!0),document.removeEventListener("mouseout",U,!0),document.removeEventListener("keydown",B,!0),window.removeEventListener("wheel",F),o.remove()}}const tC="ehx-enh-mpv-light",nC="ehx-enh-mpv-shadow",Pa="data-ehx-mpv-fit",rC=`
html[${Pa}="height"] #pane_images img {
  max-height: 100vh !important;
  width: auto !important;
  max-width: 100vw !important;
  object-fit: contain;
}

html[${Pa}="width"] #pane_images img {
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
`,oC=`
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
`;function Sa(){const e=Array.from(document.querySelectorAll('#pane_images > .mi0, #pane_images > div[id^="image_"]'));return e.length>0?e:Array.from(document.querySelectorAll("#pane_images img"))}function rs(e,t=window.innerHeight){if(e.length===0)return 0;const n=t*.35;let r=0,o=Number.POSITIVE_INFINITY;for(let a=0;a<e.length;a++){const i=e[a];if(!i)continue;const s=i.getBoundingClientRect();if(s.bottom<=s.top)continue;const l=Math.min(Math.abs(s.top-n),Math.abs(s.bottom-n));if(s.top<=n&&s.bottom>=n)return a;l<o&&(o=l,r=a)}return r}function aC(e){if(!(e instanceof HTMLElement))return!1;const t=e.tagName;return t==="INPUT"||t==="TEXTAREA"||t==="SELECT"||t==="BUTTON"||t==="A"||e.isContentEditable}function md(e){return!e||/^data:/i.test(e)||/\/(?:blank|loading)\.(?:png|gif|webp)(?:[?#]|$)/i.test(e)}function iC(){Pt(nC,oC);const e=Yt(),t=document.createElement("style");t.id=tC,t.textContent=rC,(document.head??document.documentElement).appendChild(t);let n="height",r=100,o=!0;const a=new WeakMap,i=De()==="ru";document.documentElement.setAttribute(Pa,n);const s=yt(location.href),l=s?Ii(s.key):null;let c=null;const u=_("button",{type:"button",className:"ehx-mpv-page",textContent:"1 / 1"});u.title=m("reader.jumpPrompt");const d=_("button",{type:"button",className:"ehx-mpv-zoom-val",textContent:"100%"});d.title=m("reader.panel.reset");const p=S=>{r=Math.max(50,Math.min(200,Math.round(S))),d.textContent=`${r}%`,r===100?(document.documentElement.removeAttribute("data-ehx-mpv-zoom"),document.documentElement.style.removeProperty("--ehx-mpv-zoom")):(document.documentElement.setAttribute("data-ehx-mpv-zoom","custom"),document.documentElement.style.setProperty("--ehx-mpv-zoom",String(r)))};d.addEventListener("click",()=>p(100));const h=re({label:"-",variant:"ghost",size:"sm",ariaLabel:i?"Уменьшить":"Zoom out",onClick:()=>p(r-15)}),x=re({label:"+",variant:"ghost",size:"sm",ariaLabel:i?"Увеличить":"Zoom in",onClick:()=>p(r+15)}),b=i?"Хранить":"Keep",f=re({label:b,variant:"outline",size:"sm",ariaLabel:i?"Сохранять загруженные изображения":"Keep loaded images in DOM",onClick:()=>{o=!o;const S=f.querySelector("span");S&&(S.textContent=o?b:m("common.lang.auto")),f.setAttribute("aria-pressed",String(o))}});f.setAttribute("aria-pressed",String(o));const y=re({label:m("enh.fitHeight"),variant:"outline",size:"sm",onClick:()=>{p(100),n=n==="height"?"width":"height",document.documentElement.setAttribute(Pa,n);const S=y.querySelector("span");S&&(S.textContent=m(n==="height"?"enh.fitHeight":"enh.fitWidth"))}});let k=!1,v=!1;const g=new Map,w=async(S,z,N)=>{if(v||k||ft())return;const W=S.getAttribute("src");v=!0;try{const $=N?`mpv:${z}:${Date.now()}`:`mpv:${z}`,se=await Pm($,z,!1);if(k||!N&&!o||!S.isConnected||S.getAttribute("src")!==W)return;const R=g.get(S),j=R?.blob===W?R.original:W;g.set(S,{original:j,blob:se,url:z}),S.src=se}catch($){N&&!k&&$ instanceof Error&&_e({title:$.message,variant:"destructive"})}finally{v=!1}},P=()=>{if(v||ft())return;const S=Sa(),z=rs(S),N=S[z];if(!N)return;const W=N.querySelector('a[onclick*="reload"], .mimg ~ a, a.mr');if(W){W.click();return}const $=N instanceof HTMLImageElement?N:N.querySelector("img");if($){const se=/^https?:/.test($.src)&&!md($.src)?$.src:g.get($)?.url??a.get(N);se&&w($,se,!0)}},C=()=>{document.fullscreenElement?document.exitFullscreen?.().catch(()=>{}):document.documentElement.requestFullscreen?.().catch(()=>{})},A=re({label:m("reader.reload"),variant:"ghost",size:"sm",onClick:P}),E=re({label:m("reader.fullscreen"),variant:"ghost",size:"sm",onClick:C});let L=null;const M=_("div",{className:"ehx-mpv-bar"},[u,h,d,x,y,f,A,E]);e.appendChild(M);const q=(S,z)=>{!s||z<=0||(c!==null&&clearTimeout(c),c=setTimeout(()=>{c=null,Cr(s.key,{lastPage:S,totalPages:z})},2e3))},D=()=>{const S=Sa();if(!S.length){u.textContent="– / –";return}const z=S.length,N=rs(S)+1;J(S,N-1),u.textContent=`${N} / ${z}`,L&&l?.lastPage&&N>=l.lastPage&&(L.remove(),L=null),(!L||N>1)&&q(N,z)},V=S=>{const z=Sa();if(z.length===0)return;const N=Math.max(0,Math.min(z.length-1,S));z[N]?.scrollIntoView({behavior:"auto",block:"start"}),D()};if(l?.lastPage&&l.lastPage>1){const S=l.lastPage;L=re({label:`${m("reader.resume")} ${S}`,variant:"default",size:"sm",onClick:()=>{V(S-1),L?.remove(),L=null}}),M.insertBefore(L,M.firstChild)}u.addEventListener("click",()=>{const S=Sa(),z=Math.max(1,S.length),N=Math.min(z,rs(S)+1),W=document.createElement("input");W.type="number",W.min="1",W.max=String(z),W.value=String(N),W.className="ehx-mpv-jump-input";const $=()=>{W.parentNode===M&&M.replaceChild(u,W),D()};W.addEventListener("keydown",se=>{if(se.stopPropagation(),se.key==="Enter"){const R=Number.parseInt(W.value,10);$(),Number.isFinite(R)&&R>=1&&V(R-1)}else se.key==="Escape"&&$()}),W.addEventListener("blur",$),M.replaceChild(W,u),W.focus(),W.select()});const U=S=>{S.ctrlKey&&(S.preventDefault(),p(r+(S.deltaY<0?10:-10)))},F=S=>{if(S.defaultPrevented||S.ctrlKey||S.metaKey||S.altKey||aC(S.composedPath()[0]??S.target))return;const z=Sa(),N=rs(z);switch(S.key){case"ArrowRight":case" ":S.preventDefault(),z.length>0?V(N+1):window.scrollBy(0,window.innerHeight*.9);break;case"ArrowLeft":case"Backspace":S.preventDefault(),z.length>0?V(N-1):window.scrollBy(0,-window.innerHeight*.9);break;case"Home":S.preventDefault(),V(0);break;case"End":S.preventDefault(),V(z.length-1);break;case"f":case"F":S.preventDefault(),C();break;case"r":case"R":S.preventDefault(),S.repeat||P();break}};let B=null;const G=()=>{B===null&&(B=window.requestAnimationFrame(()=>{B=null,D()}))},J=(S,z)=>{for(const[N,W]of g)(!N.isConnected||N.src!==W.blob)&&g.delete(N);for(const N of S.slice(Math.max(0,z-1),z+2)){const W=N instanceof HTMLImageElement?N:N.querySelector("img");if(W){if(W.complete&&W.naturalWidth>0&&/^https?:/.test(W.src)&&!md(W.src))a.set(N,W.src);else if(o&&!v&&md(W.src)){const $=a.get(N);$&&N===S[z]&&!ft()&&(a.delete(N),w(W,$,!1))}}}},te=document.getElementById("pane_images"),de=te?new MutationObserver(G):null;return te&&de&&de.observe(te,{childList:!0,subtree:!0,attributes:!0,attributeFilter:["src"]}),window.addEventListener("scroll",G,{passive:!0}),te?.addEventListener("scroll",G,{passive:!0}),te?.addEventListener("load",G,!0),window.addEventListener("resize",G),window.addEventListener("wheel",U,{passive:!1}),document.addEventListener("keydown",F),D(),()=>{k=!0,window.removeEventListener("scroll",G),te?.removeEventListener("scroll",G),te?.removeEventListener("load",G,!0),window.removeEventListener("resize",G),window.removeEventListener("wheel",U),document.removeEventListener("keydown",F),B!==null&&(window.cancelAnimationFrame(B),B=null),c!==null&&(clearTimeout(c),c=null),de?.disconnect();for(const[S,{original:z,blob:N}]of g)!S.isConnected||S.src!==N||(z===null?S.removeAttribute("src"):S.setAttribute("src",z));g.clear(),M.remove(),t.remove(),document.documentElement.removeAttribute(Pa),document.documentElement.removeAttribute("data-ehx-mpv-zoom"),document.documentElement.style.removeProperty("--ehx-mpv-zoom")}}const sC="ehx-enh-quickfav",lC=`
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
`;function dg(e){Pt(sC,lC),eh(document);const t=Rl();let n=!1;const r=ot({placeholder:m("enh.favNote"),ariaLabel:m("enh.favNote")}),o=_("div",{className:"ehx-qf-grid"}),a=[];let i=null;const s=d=>{n=d;for(const p of a)p.disabled=d;c.disabled=d},l=async d=>{if(!n){s(!0);try{if(!(await xy({gid:e.gid,token:e.token,favcat:d,favnote:d==="favdel"?"":r.value.trim()})).ok){_e({title:m("enh.favFailed"),variant:"destructive"}),s(!1);return}const h=d==="favdel"?null:t[d]??`Favorites ${d}`;e.onUpdated?.(d,h),_e({title:h?`${m("enh.favSaved")}: ${h}`:m("enh.favSaved"),variant:"success"}),i?.close()}catch{_e({title:m("enh.favFailed"),variant:"destructive"}),s(!1)}}};t.forEach((d,p)=>{const h=_("span",{className:"ehx-qf-dot"});h.style.backgroundColor=gi[p]??"#71717a",h.setAttribute("aria-hidden","true");const x=_("button",{type:"button",className:"ehx-qf-cat",onClick:()=>{l(p)}},[h,_("span",{className:"ehx-qf-name",textContent:d})]);a.push(x),o.appendChild(x)});const c=re({label:m("enh.favRemove"),variant:"destructive",size:"sm",onClick:()=>{l("favdel")}}),u=_("div",{},[o,_("div",{className:"ehx-qf-note"},[r])]);return i=Mn({title:m("enh.favTitle"),size:"sm",content:u,footer:[c]}),i.open(),i}function cC(){const e=document.getElementById("gdf"),t=document.getElementById("favoritelink");if(!e&&!t)return()=>{};const n=yt(location.href);if(!n)return()=>{};let r=null;const o=i=>{if(i.button!==0||i.ctrlKey||i.shiftKey||i.altKey||i.metaKey)return;const s=i.target;s&&(!s.closest("#favoritelink")&&!s.closest("#gdf")||(i.preventDefault(),i.stopImmediatePropagation(),r?.close(),r=dg({gid:n.gid,token:n.token,onUpdated:(l,c)=>{const u=document.getElementById("favoritelink");u&&(u.textContent=c?` ${c}`:" Add to Favorites");const d=document.querySelector("#fav .i");d&&(l==="favdel"?(d.style.backgroundImage="",d.style.backgroundColor="",d.removeAttribute("title")):(d.style.backgroundColor=gi[l]??"",c&&(d.title=c)))}})))},a=e??t;return a.addEventListener("click",o,!0),()=>{a.removeEventListener("click",o,!0),r?.close(),r=null}}const dC="ehx-enh-popups",ug="ehx-enh-popups-light",pg="data-ehx-arch-btn",uC=`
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
`,pC=`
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
`;function hC(e){return e?e.match(/popUp\(\s*['"]([^'"]+)['"]/)?.[1]??null:null}function ur(e,t){if(!e.trim()||e.trim().startsWith("#"))return null;try{const n=new URL(e,t);return n.username||n.password||n.protocol!=="https:"&&n.protocol!=="http:"?null:n.toString()}catch{return null}}function xo(e){const{origin:t}=new URL(e);return t==="https://exhentai.org"||t==="https://e-hentai.org"}function hg(e){return Wt(e)?Promise.resolve():navigator.clipboard?.writeText?navigator.clipboard.writeText(e):Promise.reject(new Error("Clipboard unavailable"))}function mC(e){const t=document.createElement("a");t.href=e,t.target="_blank",t.rel="noopener noreferrer",t.setAttribute("download",""),document.body.appendChild(t),t.click(),t.remove()}function fd(e,t){const r=(e.getAttribute("onclick")??"").match(/document\.location\s*=\s*['"]([^'"]+)['"]/);if(r?.[1]){const o=ur(r[1],t);if(o)return o}return ur(e.getAttribute("href")??"",t)}function fC(e){try{const t=new URL(e,location.href),n=t.searchParams.get("gid"),r=t.searchParams.get("t");if(n&&r)return{gid:n,token:r,baseUrl:`${t.origin}/gallerytorrents.php?gid=${encodeURIComponent(n)}&t=${encodeURIComponent(r)}`}}catch{}return{gid:null,token:null,baseUrl:null}}function bo(e,t,n){const r=n==="ok"?"ehx-pop-stat-v ehx-pop-seed--ok":n==="zero"?"ehx-pop-stat-v ehx-pop-seed--zero":"ehx-pop-stat-v";return _("div",{className:"ehx-pop-stat-cell"},[_("span",{className:"ehx-pop-stat-k",textContent:e}),_("span",{className:r,textContent:t,title:t})])}function _o(e,t,n){return _("span",{className:n?"ehx-pop-pill --ok":"ehx-pop-pill"},[_("span",{textContent:e}),_("strong",{textContent:t})])}function gC(e,t,n,r){const o=_("div",{className:"ehx-pop-list"}),a=yt(location.href)?.key??null,i=fC(n),s=i.gid&&i.token?`${i.gid}:${i.token}`:a,l=()=>{s&&ro(s)},c=e.querySelector("#ett");if(c){const h=e.querySelector("#torrentinfo h1")?.textContent?.trim()||"Torrent",x=new Map;for(const E of Array.from(c.querySelectorAll("tr"))){const L=Array.from(E.querySelectorAll("td"));for(let M=0;M+1<L.length;M+=2){const q=L[M]?.textContent?.replace(/:\s*$/,"").trim().toLowerCase()??"",D=L[M+1]?.textContent?.replace(/\s+/g," ").trim()??"";q&&D&&x.set(q,D)}}const b=Array.from(e.querySelectorAll('#torrentinfo a[href*=".torrent"]'));let f=null,y=null;for(const E of b){const L=(E.textContent??"").toLowerCase(),M=ur(E.getAttribute("href")??"",n),q=fd(E,n);L.includes("redistributable")?y||(y=M||q):L.includes("personalized")?f||(f=q||M):f?y||(y=M||q):f=q||M}const k=f||y,v=(k?fa(k):null)||(y?fa(y):null),g=x.get("seeds")??"0",w=Number.parseInt(g,10)||0,P=[_("div",{className:"ehx-pop-torrent-name",textContent:h}),_("div",{className:"ehx-pop-stat-grid"},[bo("Size",x.get("size")??"—"),bo("Seeds",g,w>0?"ok":"zero"),bo("DLers",x.get("dlers")??"0"),bo("Posted",x.get("posted")??"—"),bo("Uploader",x.get("uploader")??"—"),bo("Completes",x.get("completes")??"0")])],C=e.querySelector("#etd")?.textContent?.trim()??"";C&&!/^no comments were given/i.test(C)&&P.push(_("div",{className:"ehx-pop-note",textContent:C}));const A=_("div",{className:"ehx-pop-actions"});if(k&&A.appendChild(re({label:"Download .torrent",href:k,target:"_blank",variant:"default",size:"sm",onClick:l})),y&&y!==k&&A.appendChild(re({label:"Redistributable",href:y,target:"_blank",variant:"outline",size:"sm",onClick:l})),v&&af(A,v.split(":").pop()??"",h),t&&v&&A.appendChild(tl({text:v,label:m("enh.magnet"),copiedLabel:m("common.copied"),variant:"outline",size:"sm",write:hg})),P.push(A),y&&y!==k&&P.push(_("p",{className:"ehx-pop-hint",textContent:"Personalized tracks your stats · Redistributable is shareable"})),i.baseUrl||i.gid&&i.token){const E=_("div",{className:"ehx-pop-footer-links"});i.baseUrl&&r?E.appendChild(re({label:"All gallery torrents",variant:"ghost",size:"sm",onClick:()=>r(i.baseUrl)})):E.appendChild(_("span")),i.gid&&i.token&&E.appendChild(re({label:"Open gallery ↗",href:`${location.origin}/g/${i.gid}/${i.token}/`,target:"_blank",variant:"ghost",size:"sm"})),P.push(E)}return o.appendChild(_("div",{className:"ehx-pop-card"},P)),o}const u=e.querySelector("#torrentinfo h1")?.textContent?.trim();u&&o.appendChild(_("p",{className:"ehx-pop-subtitle",textContent:u}));const d=Array.from(e.querySelectorAll("#torrentinfo form")).filter(h=>h.querySelector("table a[href]")),p=d.length>0?d:Array.from(e.querySelectorAll("#torrentinfo table"));for(const h of p){const x=h.querySelector('a[href*=".torrent"]')??h.querySelector("a[href]");if(!x)continue;const b=fd(x,n),f=x.textContent?.trim()||"Torrent",y=fa(b??"")?.split(":").pop()??"";y&&i.gid&&X_(String(i.gid),{name:f,hash:y});const k=h.querySelector('input[name="gtid"]')?.value?.trim()??"",v=h.textContent?.replace(/\s+/g," ").trim()??"",g=V=>v.match(V)?.[1]?.trim()??null,w=g(/Size:\s*([0-9.]+\s*[KMGT]?i?B)/i),P=g(/Seeds:\s*(\d+)/i),C=g(/Peers:\s*(\d+)/i),A=g(/Downloads:\s*(\d+)/i),E=g(/Posted:\s*(\d{4}-\d{2}-\d{2}\s+\d{2}:\d{2})/i),L=g(/Uploader:\s*(\S+)/i),M=_("div",{className:"ehx-pop-pills"});w&&M.appendChild(_o("Size",w)),P!==null&&M.appendChild(_o("Seeds",P,(Number.parseInt(P,10)||0)>0)),C!==null&&M.appendChild(_o("Peers",C)),A!==null&&M.appendChild(_o("DLs",A)),L&&M.appendChild(_o("By",L)),E&&M.appendChild(_o("Posted",E));const q=_("div",{className:"ehx-pop-actions"});if(b&&(q.appendChild(re({label:"Download .torrent",href:b,target:"_blank",variant:"default",size:"sm",onClick:l})),af(q,y,f),t)){const V=fa(b);V&&q.appendChild(tl({text:V,label:m("enh.magnet"),copiedLabel:m("common.copied"),variant:"outline",size:"sm",write:hg}))}if(y&&q.append(re({label:"Sukebei",size:"sm",variant:"outline",onClick:()=>sf(u??"","",{name:f,hash:y})})),k&&i.baseUrl&&r){const V=`${i.baseUrl}&gtid=${encodeURIComponent(k)}`;q.appendChild(re({label:"Details",variant:"ghost",size:"sm",onClick:()=>r(V)}))}const D=b?_("a",{href:b,target:"_blank",rel:"noopener noreferrer",className:"ehx-pop-title",textContent:f,onclick:l}):_("div",{className:"ehx-pop-title",textContent:f});o.appendChild(_("div",{className:"ehx-pop-card"},[D,M.childNodes.length>0?M:null,q]))}if(o.querySelectorAll(".ehx-pop-card").length===0){const h=e.querySelector("#torrentinfo")?.textContent?.trim()||m("tracker.emptyTitle");o.appendChild(_("p",{className:"ehx-pop-muted",textContent:h}))}return o}function mg(e,t,n){const r=_("div",{className:"ehx-pop-list"}),o=e.querySelector("#db")??e.body;if(!o)return r.appendChild(_("p",{className:"ehx-pop-muted",textContent:m("tracker.emptyTitle")})),r;const a=yt(t)?.key??yt(location.href)?.key??null,i=()=>{a&&ro(a)},s=d=>/click here to start downloading|already|free|continue/i.test(d),l=async(d,p,h)=>{const x=ur(d.getAttribute("action")||t,t);if(!x||!xo(x)||new URL(x).origin!==new URL(t).origin){n(_("p",{className:"ehx-pop-muted",textContent:m("auth.msg.networkError")}));return}const b=new URLSearchParams;for(const f of Array.from(d.querySelectorAll("input")))!f.name||f.disabled||(f.type==="radio"||f.type==="checkbox")&&!f.checked||f.type!=="submit"&&b.append(f.name,f.value);p&&b.append(p,h),n(_("div",{className:"ehx-pop-loading",textContent:m("ts.loading")}));try{const f=await tt({method:"POST",url:x,headers:{"Content-Type":"application/x-www-form-urlencoded"},data:b.toString(),priority:10});if(!xo(f.finalUrl||x))throw new Error("Unexpected archive origin");const y=kn(f.text);f.status>=200&&f.status<300&&i(),n(mg(y,f.finalUrl||x,n))}catch{n(_("p",{className:"ehx-pop-muted",textContent:m("auth.msg.networkError")}))}};for(const d of Array.from(o.querySelectorAll("p"))){const p=d.textContent?.replace(/\s+/g," ").trim();if(!p)continue;const h=d.querySelector("a[href]");if(h){const x=ur(h.getAttribute("href")??"",t);if(x){r.appendChild(re({label:h.textContent?.trim()||x,href:x,target:"_blank",variant:"default",size:"sm",onClick:i}));continue}}r.appendChild(_("p",{className:"ehx-pop-text",textContent:p}))}const c=Array.from(o.querySelectorAll("form"));if(c.length>0){const d=_("div",{className:"ehx-pop-arch-row"});for(const p of c){const h=_("div",{className:"ehx-pop-card"}),x=Array.from(p.querySelectorAll("strong, div")).map(k=>k.textContent?.replace(/\s+/g," ").trim()).filter((k,v,g)=>!!k&&k.length<120&&g.indexOf(k)===v).slice(0,3);for(const k of x)h.appendChild(_("span",{className:"ehx-pop-muted",textContent:k}));const b=_("div",{className:"ehx-pop-actions"}),f=Array.from(p.querySelectorAll('input[type="submit"]'));for(const k of f)k.disabled||b.appendChild(re({label:k.value||m("enh.archive"),variant:"default",size:"sm",onClick:()=>{l(p,k.name,k.value)}}));const y=Array.from(p.querySelectorAll("a[href]"));for(const k of y){const v=ur(k.getAttribute("href")??"",t);v&&b.appendChild(re({label:k.textContent?.trim()||"Open",href:v,target:"_blank",variant:"outline",size:"sm"}))}b.children.length>0&&(h.appendChild(b),d.appendChild(h))}d.children.length>0&&r.appendChild(d)}const u=Array.from(o.querySelectorAll("a[href]")).filter(d=>!d.closest("form")&&!d.closest("p"));for(const d of u){const p=ur(d.getAttribute("href")??"",t);if(!p)continue;const h=d.textContent?.trim()||p;/window\.close/i.test(d.getAttribute("onclick")??"")||r.appendChild(re({label:h,href:p,target:"_blank",variant:s(h)?"default":"outline",size:"sm",onClick:i}))}if(r.children.length===0){const d=o.textContent?.replace(/\s+/g," ").trim()||m("tracker.emptyTitle");r.appendChild(_("p",{className:"ehx-pop-text",textContent:d}))}return r}function xC(e,t){Pt(dC,uC);let n=null,r=null;const o=[],a=()=>{n?.isConnected||(n=document.getElementById(ug),n||(n=document.createElement("style"),n.id=ug,n.textContent=pC,(document.head??document.documentElement).appendChild(n)))},i=async(u,d,p,h)=>{r?.close();const x=_("div",{className:"ehx-pop-loading",textContent:m("ts.loading")}),b=Mn({title:u,size:"md",content:x});r=b,b.open();const f=k=>{b.body.replaceChildren(k)},y=async(k,v)=>{f(_("div",{className:"ehx-pop-loading",textContent:m("ts.loading")}));try{if(!xo(k))throw new Error("Unexpected popup origin");const g=v?null:await tt({url:k,priority:10});if(!b.isOpen())return;const w=g?.finalUrl||k;if(!xo(w))throw new Error("Unexpected popup origin");const P=v??kn(g?.text??"");f(p==="torrents"?gC(P,t.copyMagnet,w,C=>{y(C)}):mg(P,w,f))}catch{if(!b.isOpen())return;f(_("p",{className:"ehx-pop-muted",textContent:m("auth.msg.networkError")}))}};await y(d,h)},s=(u,d)=>{r?.close();const p=document.createElement("iframe");p.className="ehx-pop-iframe",p.src=d,p.setAttribute("loading","eager");const h=_("div",{className:"ehx-pop-frame-footer"},[re({label:"Open in new tab",href:d,target:"_blank",variant:"outline",size:"sm"})]),x=_("div",{className:"ehx-pop-list"},[p,h]),b=Mn({title:u,size:"lg",content:x});r=b,b.open()},l=u=>{if(u.button!==0||u.ctrlKey||u.shiftKey||u.altKey||u.metaKey)return;const p=u.target?.closest('a[onclick*="popUp("], a[href*="gallerytorrents.php"], a[href*="archiver.php"], a[href*="gallerypopups.php"]');if(!p||p.closest("#ehx-root"))return;const h=hC(p.getAttribute("onclick"))||p.getAttribute("href");if(!h||h==="#")return;const x=ur(h,location.href);if(!x||!xo(x))return;const b=new URL(x),f=b.pathname==="/archiver.php",y=b.pathname==="/gallerytorrents.php",k=b.pathname==="/gallerypopups.php"&&b.searchParams.get("act")==="addfav";if(y){const v=p.textContent?.trim()??"";if(e==="galleryDetail"&&t.quickSingleTorrent&&/\(1\)\s*$/.test(v)){u.preventDefault(),u.stopImmediatePropagation(),tt({url:x,priority:10}).then(g=>{const w=g.finalUrl||x;if(!xo(w))throw new Error("Unexpected torrent origin");const P=kn(g.text),C=P.querySelector('#torrentinfo a[href*=".torrent"]'),A=C&&fd(C,w);if(A&&/\.torrent$/i.test(new URL(A).pathname)){mC(A);return}i(m("enh.torrents"),w,"torrents",P)}).catch(()=>{_e({title:m("auth.msg.networkError"),variant:"destructive"})});return}(t.betterPopups||t.copyMagnet)&&(u.preventDefault(),u.stopImmediatePropagation(),i(m("enh.torrents"),x,"torrents"));return}if(f&&t.betterPopups){u.preventDefault(),u.stopImmediatePropagation(),i(m("enh.archive"),x,"archive");return}if(k&&t.betterPopups){let v=0,g="";try{const w=new URL(x);v=Number.parseInt(w.searchParams.get("gid")??"",10)||0,g=w.searchParams.get("t")??""}catch{}if(!v||!g){const w=yt(location.href);if(!w)return;v=w.gid,g=w.token}u.preventDefault(),u.stopImmediatePropagation(),r?.close(),r=dg({gid:v,token:g,onUpdated:(w,P)=>{const C=document.getElementById("favoritelink");C&&(C.textContent=P?` ${P}`:" Add to Favorites")}});return}if(t.betterPopups&&p.getAttribute("onclick")?.includes("popUp(")){u.preventDefault(),u.stopImmediatePropagation();const v=p.textContent?.trim()||"ExHentai";s(v,x)}};(t.betterPopups||t.copyMagnet||t.quickSingleTorrent)&&document.addEventListener("click",l,!0);const c=()=>{if(!t.betterPopups||e!=="galleryList"&&e!=="favorites")return;a();const u=Array.from(document.querySelectorAll(".gl1t"));for(const d of u){const p=d.querySelector(".gldown");if(!p||p.querySelector(`[${pg}]`))continue;const h=d.querySelector('a[href*="/g/"]'),x=h?yt(h.href):null;if(!x)continue;const b=document.createElement("button");b.type="button",b.className="ehx-arch-btn",b.textContent=m("enh.archiveBtn"),b.title=m("enh.archive"),b.setAttribute("aria-label",m("enh.archive")),b.setAttribute(pg,"1"),b.addEventListener("click",f=>{f.preventDefault(),f.stopPropagation(),!b.disabled&&(b.disabled=!0,xi([{gid:x.gid,token:x.token}]).then(y=>{const k=y.get(x.key);if(!k?.archiver_key){_e({title:m("auth.msg.networkError"),variant:"destructive"});return}const v=`${location.origin}/archiver.php?gid=${x.gid}&token=${encodeURIComponent(x.token)}&or=${encodeURIComponent(k.archiver_key)}`;i(m("enh.archive"),v,"archive")}).catch(()=>{_e({title:m("auth.msg.networkError"),variant:"destructive"})}).finally(()=>{b.disabled=!1}))}),p.appendChild(b),o.push(b)}};return c(),{bindCards:c,cleanup:()=>{document.removeEventListener("click",l,!0),r?.close(),r=null;for(const u of o)u.remove();o.length=0,n?.isConnected&&n.remove(),n=null}}}const fg="ehx-torrent-table-style",gg="data-ehx-tt-toggle",gd="ehx-tt-col",xd="ehx-tt-cell",bC=`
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
`;function xg(e,t){if(!e)return null;try{const n=new URL(e,t);return n.protocol!=="https:"&&n.protocol!=="http:"?null:n.toString()}catch{return null}}function _C(e,t,n){const r=Array.from(e.querySelectorAll("#torrentinfo table a[href]"));if(r.length===0)return null;const o=n?.trim().toLowerCase()??"";let a=null;if(o&&(a=r.find(l=>{const c=(l.textContent??"").trim().toLowerCase();return c&&(c===o||c.includes(o)||o.includes(c))})??null),a||(a=r[0]??null),!a)return null;const i=a.getAttribute("href")??"",s=xg(i,t);return s?{downloadUrl:s,magnet:fa(s)}:null}function vC(e){return Wt(e)?Promise.resolve():navigator.clipboard?.writeText?navigator.clipboard.writeText(e):Promise.reject(new Error("Clipboard unavailable"))}function yC(e){const t=document.createElement("a");t.href=e,t.target="_blank",t.rel="noopener noreferrer",t.setAttribute("download",""),document.body.appendChild(t),t.click(),t.remove()}function wC(e){const t=document.querySelector("table.itg");if(!t||!location.pathname.startsWith("/torrents.php"))return{apply:()=>{},cleanup:()=>{}};let n=e.torrentTableActions;const r=new Map;let o=document.getElementById(fg);o||(o=document.createElement("style"),o.id=fg,o.textContent=bC,(document.head??document.documentElement).appendChild(o));const a=(u,d)=>{const p=r.get(u);if(p)return p;const h=tt({url:u,priority:10}).then(x=>{const b=kn(x.text);return _C(b,u,d)}).catch(()=>(r.delete(u),null));return r.set(u,h),h},i=()=>{t.querySelectorAll(`.${gd}, .${xd}`).forEach(u=>u.remove())},s=()=>{if(!n){i();return}const u=Array.from(t.querySelectorAll("tr"));for(const d of u){if(d.querySelector("th")){if(!d.querySelector(`.${gd}`)){const g=document.createElement("th");g.className=gd,g.textContent=m("enh.torrentColActions"),d.appendChild(g)}continue}if(d.querySelector(`.${xd}`))continue;const p=d.querySelector('a[href*="gallerytorrents.php"]');if(!p)continue;const h=xg(p.getAttribute("href")??"",location.href);if(!h)continue;const x=d.querySelector('a[href*="/g/"]'),b=yt(x?.href??"")?.key??null,f=p.textContent?.trim()??"",y=document.createElement("td");y.className=`itd ${xd}`;const k=document.createElement("div");k.className="ehx-tt-actions";const v=document.createElement("button");if(v.type="button",v.className="ehx-tt-btn ehx-tt-btn--dl",v.textContent=m("enh.torrentDl"),v.title=m("enh.torrents"),v.addEventListener("click",g=>{if(g.preventDefault(),g.stopPropagation(),v.disabled)return;const w=v.textContent;v.disabled=!0,v.textContent="...",a(h,f).then(P=>{if(!P?.downloadUrl){_e({title:m("auth.msg.networkError"),variant:"destructive"});return}b&&ro(b),yC(P.downloadUrl)}).finally(()=>{v.disabled=!1,v.textContent=w})}),k.appendChild(v),e.copyMagnet){const g=document.createElement("button");g.type="button",g.className="ehx-tt-btn ehx-tt-btn--magnet",g.textContent=m("enh.magnet"),g.title=m("enh.copyMagnet"),g.addEventListener("click",w=>{if(w.preventDefault(),w.stopPropagation(),g.disabled)return;const P=g.textContent;g.disabled=!0,g.textContent="...",a(h,f).then(async C=>{if(!C?.magnet){_e({title:m("auth.msg.networkError"),variant:"destructive"});return}await vC(C.magnet),g.textContent="✓",_e({title:m("common.copied"),variant:"success",duration:1500}),setTimeout(()=>{g.isConnected&&(g.textContent=P)},1200)}).catch(()=>{_e({title:m("auth.msg.networkError"),variant:"destructive"})}).finally(()=>{g.disabled=!1,g.textContent==="..."&&(g.textContent=P)})}),k.appendChild(g)}y.appendChild(k),d.appendChild(y)}};let l=null;const c=document.querySelector("#torrentform p")??document.querySelector("#torrentform");if(c&&!document.querySelector(`[${gg}="1"]`)){l=document.createElement("button"),l.type="button",l.className="ehx-tt-toggle",l.setAttribute(gg,"1");const u=()=>{l&&(l.textContent=m("enh.torrentTableToggle"),l.dataset.active=n?"1":"0",l.setAttribute("aria-pressed",n?"true":"false"))};u(),l.addEventListener("click",()=>{n=!n,xa({torrentTableActions:n}),u(),s()}),c.appendChild(l)}return s(),{apply:s,cleanup:()=>{i(),l?.remove(),o?.remove(),o=null}}}const kC="ehx-enh-jump",PC="ehx-enh-light",bg="dawnDate",_g="data-ehx-nav",Ca="ehx-kb-active",SC='.gl1t a[href*="/g/"], .gl3c a[href*="/g/"], .gl3e a[href*="/g/"], .glname a[href*="/g/"], .glthumb a[href*="/g/"]',CC=".gl1t, table.itg.gltc tr, table.itg.glte tr, table.itg.gltm tr",EC=`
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
`,AC=`
.${Ca} {
  outline: 2px solid var(--ehx-primary, #3b82f6) !important;
  outline-offset: 2px !important;
}
`;function LC(e){if(!(e instanceof HTMLElement))return!1;const t=e.tagName;return t==="INPUT"||t==="TEXTAREA"||t==="SELECT"||e.isContentEditable}function TC(){return new Date().toISOString().slice(0,10)}function MC(e){const t=e.id||"";if(t.startsWith("ta_"))return t.slice(3).replace(/_/g," ").trim()||null;const r=(e.getAttribute("href")||"").match(/\/tag\/([^?#]+)/i);if(r?.[1])try{return decodeURIComponent(r[1].replace(/\+/g," ")).trim()||null}catch{return r[1].replace(/\+/g," ").trim()||null}return e.textContent?.trim()||null}function vg(e){if(e==="next"){const n=document.querySelector("a#unext, a#dnext, .searchnav a#unext");if(n?.href)return n}else{const n=document.querySelector("a#uprev, a#dprev, .searchnav a#uprev");if(n?.href)return n}const t=document.querySelectorAll(".ptt, .ptb");for(const n of Array.from(t)){const r=Array.from(n.querySelectorAll("a[href]"));for(const o of r){const a=o.textContent?.trim()??"";if(e==="next"&&(a===">"||a==="Next >"||/^next/i.test(a))||e==="prev"&&(a==="<"||a==="< Prev"||/^prev/i.test(a)))return o}}return null}let vo=null;function $C(e){const t=ga(),n=[];let r=!1;(e.page==="favorites"||e.page==="uconfig")&&eh(document),t.quickFavorite&&e.page==="galleryDetail"&&n.push(cC());let o=null;if(t.betterPopups||t.copyMagnet||t.quickSingleTorrent){const d=xC(e.page,t);o=d.bindCards,n.push(d.cleanup)}let a=null;if(e.page==="torrents"&&location.pathname.startsWith("/torrents.php")){const d=wC(t);a=d.apply,n.push(d.cleanup)}let i=null;if(e.page==="galleryList"||e.page==="favorites"||e.page==="galleryDetail"){const d=$2(e.page);i=d.apply,n.push(d.cleanup)}if(t.thumbHoverPreview&&(e.page==="galleryList"||e.page==="favorites"||e.page==="galleryDetail")&&n.push(eC(t)),e.page==="galleryDetail"&&(t.commentUrlLinks||t.commentHideUsers.trim()||t.commentHideKeywords.trim()||t.alternativeRating)&&n.push(GS(t)),t.mpvEnhancer&&e.page==="mpv"&&n.push(iC()),t.japaneseTabTitle&&(e.page==="galleryDetail"||e.page==="mpv")){const d=document.title,h=document.getElementById("gj")?.textContent?.trim();if(h)document.title=h;else{const x=yt(location.href);x&&xi([{gid:x.gid,token:x.token}]).then(b=>{if(r)return;const f=b.get(x.key)?.title_jpn?.trim();f&&(document.title=f)}).catch(()=>{})}n.push(()=>{document.title=d})}if(t.improvedNavBar){const d=document.getElementById("nb");if(d){d.querySelectorAll(`[${_g}="1"]`).forEach(b=>b.remove());const p=[],h=(b,f,y=!1)=>{const k=document.createElement("div");k.setAttribute(_g,"1"),k.setAttribute("data-ehx-nav-ext","1");const v=document.createElement("a");v.href=f,v.textContent=b,y&&(v.target="_blank",v.rel="noopener noreferrer"),k.appendChild(v),d.appendChild(k),p.push(k)},x=e.site==="exhentai"?"ehentai":"exhentai";h(m(x==="ehentai"?"enh.switchEH":"enh.switchEX"),dP(location.href,x)),e.site==="exhentai"&&(d.querySelector('a[href*="forums.e-hentai.org"]')||h(m("enh.forums"),"https://forums.e-hentai.org/",!0),d.querySelector('a[href*="ehwiki.org"]')||h(m("enh.wiki"),"https://ehwiki.org/",!0)),n.push(()=>{for(const b of p)b.remove()})}}if(t.jumpButtons){Pt(kC,EC);const d=Yt(),p=mt("svg",{width:14,height:14,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor","stroke-width":2.2,"stroke-linecap":"round","stroke-linejoin":"round","aria-hidden":"true"},[mt("path",{d:"M12 19V5"}),mt("path",{d:"m5 12 7-7 7 7"})]),h=mt("svg",{width:14,height:14,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor","stroke-width":2.2,"stroke-linecap":"round","stroke-linejoin":"round","aria-hidden":"true"},[mt("path",{d:"M12 5v14"}),mt("path",{d:"m19 12-7 7-7-7"})]),x=re({label:"",variant:"secondary",size:"sm",className:"ehx-enh-jump-btn",ariaLabel:m("ap.top"),onClick:()=>{window.scrollTo({top:0,behavior:"smooth"})}});x.title=m("ap.top"),x.appendChild(p);const b=re({label:"",variant:"secondary",size:"sm",className:"ehx-enh-jump-btn",ariaLabel:m("ap.bottom"),onClick:()=>{const y=Math.max(document.documentElement.scrollHeight,document.body?.scrollHeight??0);window.scrollTo({top:y,behavior:"smooth"})}});b.title=m("ap.bottom"),b.appendChild(h);const f=_("div",{className:"ehx-enh-jump"},[x,b]);d.appendChild(f),n.push(()=>f.remove())}const s=new Map,l=()=>{if(!t.openInNewTab)return;const d=Array.from(document.querySelectorAll(SC));for(const p of d)s.has(p)||(s.set(p,{target:p.getAttribute("target"),rel:p.getAttribute("rel")}),p.setAttribute("target","_blank"),p.setAttribute("rel","noopener noreferrer"))};t.openInNewTab&&(l(),n.push(()=>{for(const[d,p]of s)p.target===null?d.removeAttribute("target"):d.setAttribute("target",p.target),p.rel===null?d.removeAttribute("rel"):d.setAttribute("rel",p.rel);s.clear()}));let c=()=>{};if(t.keyboardNav&&(e.page==="galleryList"||e.page==="favorites"||e.page==="galleryDetail")){const d=document.createElement("style");d.id=PC,d.textContent=AC,(document.head??document.documentElement).appendChild(d);let p=[],h=-1;const x=()=>Array.from(document.querySelectorAll(CC)).filter(k=>!!k.querySelector('a[href*="/g/"]'));c=()=>{p=x()},c();const b=()=>{for(const v of p)v.classList.remove(Ca);const k=document.querySelectorAll(`.${Ca}`);for(const v of Array.from(k))v.classList.remove(Ca)},f=k=>{if(p.length===0&&c(),p.length===0)return;b(),h=Math.max(0,Math.min(p.length-1,k));const v=p[h];v&&(v.classList.add(Ca),v.scrollIntoView({behavior:"smooth",block:"center"}))},y=k=>{if(!(k.ctrlKey||k.metaKey||k.altKey)&&!LC(k.target)){if(e.page==="galleryList"||e.page==="favorites"){if(k.key==="j"||k.key==="J"){k.preventDefault(),f(h<0?0:h+1);return}if(k.key==="k"||k.key==="K"){k.preventDefault(),f(h<0?0:h-1);return}}if(k.key==="ArrowLeft"){const v=vg("prev");v?.href&&(k.preventDefault(),location.href=v.href)}else if(k.key==="ArrowRight"){const v=vg("next");v?.href&&(k.preventDefault(),location.href=v.href)}}};document.addEventListener("keydown",y),n.push(()=>{document.removeEventListener("keydown",y),b(),d.remove()})}if(t.galleryTagSearch&&e.page==="galleryDetail"){const d=p=>{if(!p.altKey||p.button!==0)return;const x=p.target?.closest("#taglist a, .ehx-hero-tag");if(!x)return;const b=MC(x);b&&(p.preventDefault(),p.stopImmediatePropagation(),location.href=`${location.origin}/?f_search=${encodeURIComponent(b)}`)};document.addEventListener("click",d,!0),n.push(()=>{document.removeEventListener("click",d,!0)})}if(t.collectDawnReward){const d=TC();Nt(uo,bg,"")!==d&&(Dt(uo,bg,d),tt({method:"GET",url:"https://e-hentai.org/news.php",priority:1}).then(h=>{h.status<200||h.status>=300||((!h.finalUrl||h.finalUrl==="https://e-hentai.org/news.php")&&$l(h.text),!r&&/eventpane|It is the dawn of a new day|Hath/i.test(h.text)&&_e({title:m("enh.dawnCollected"),variant:"success"}))}).catch(()=>{}))}const u=()=>{o?.(),a?.(),i?.(),l(),c()};return window.addEventListener("ehx:page-appended",u),n.push(()=>{window.removeEventListener("ehx:page-appended",u)}),()=>{r=!0;for(let d=n.length-1;d>=0;d--)try{n[d]?.()}catch{}}}const NC={id:uo,name:()=>m("mod.gallery.enhancer.name"),description:()=>m("mod.gallery.enhancer.desc"),sites:["exhentai","ehentai"],pages:"any",defaultEnabled:!0,mount(e){vo?.();const t=$C(e);vo=t,e.onCleanup(()=>{t(),vo===t&&(vo=null)})},unmount(){vo?.(),vo=null}};function zC(e){const t=new Map;let n=0;for(const{tags:o}of e){const a=new Set;for(const[i,s]of Object.entries(o))for(const l of s)l.trim()&&a.add(i.toLowerCase()+":"+l.trim().toLowerCase());a.size&&n++;for(const i of a)t.set(i,(t.get(i)??0)+1)}const r=[...t].sort(([o,a],[i,s])=>s-a||o.localeCompare(i));return{tagged:n,ranks:r}}function bd(e){return e.normalize("NFKC").toLowerCase().trim().replace(/\s+/g," ")}function IC(e){const t=JSON.parse(e);if(t?.source_script!=="exhentai-suite"||!Array.isArray(t.favorites)||t.count!==t.favorites.length)throw Error("Invalid export");const n=new Set,r=[];for(const o of t.favorites){if(!o||!Number.isSafeInteger(o.gid)||o.gid<=0||typeof o.token!="string"||!/^[a-f0-9]{1,32}$/i.test(o.token)||typeof o.title!="string"||typeof o.category!="string"||[o.uploader,o.dateUploaded,o.dateFavorited,o.favcatTitle,o.favnote].some(a=>a!=null&&typeof a!="string")||o.pages!=null&&(!Number.isSafeInteger(o.pages)||o.pages<0)||o.rating!=null&&(!Number.isFinite(o.rating)||o.rating<0||o.rating>5)||!o.tags||typeof o.tags!="object"||Array.isArray(o.tags)||Object.values(o.tags).some(a=>!Array.isArray(a)||a.some(i=>typeof i!="string")))throw Error("Invalid favorite");n.has(o.gid)||(n.add(o.gid),r.push(o))}return r}function yg(e){return JSON.stringify([e.token,e.title,e.category,e.uploader,e.pages,e.dateUploaded,e.favcatTitle,e.favnote,wg(e).sort()])}function wg(e){return Object.entries(e.tags).flatMap(([t,n])=>n.map(r=>t+":"+r))}function RC(e,t){const n=new Map(t?.map(i=>[i.gid,i])),r=new Map,o=[];function a(i,s){const l=bd(i.title),c=l.replace(/(?:\[(?:english|translated|digital|raw|v\d+)\]|\(v\d+\)|\sv\d+)$/i,"").trim();c&&r.set(c,(r.get(c)??0)+1);const u=bd([i.gid,l,i.category,i.uploader,i.favcatTitle,i.favnote,...wg(i)].join(" "));o.push({item:i,change:s,key:c,version:!1,search:u})}for(const i of e){const s=n.get(i.gid);a(i,s?yg(i)===yg(s)?"same":"changed":t?"added":"same"),n.delete(i.gid)}for(const i of n.values())a(i,"missing");for(const i of o)i.version=(r.get(i.key)??0)>1;return o}function DC(e,t,n,r){const o=bd(t).split(" ");return e.filter(a=>(n==="versions"?a.version:!n||a.change===n)&&o.every(i=>a.search.includes(i))).sort(({item:a,key:i},{item:s,key:l})=>{if(r==="title")return i.localeCompare(l);if(r==="rating")return(s.rating??-1)-(a.rating??-1);const c=r==="uploaded"?"dateUploaded":"dateFavorited";return(s[c]??"").localeCompare(a[c]??"")})}function OC(e){const t=document.createElement("details"),n=document.createElement("summary");n.textContent=e?"Локальная библиотека":"Local library",n.style.cursor="pointer";let r,o,a=[];const i=()=>_("div",{className:"ehx-favexp-controls"}),s=i(),l=i(),c=_("div"),u=_("div");u.setAttribute("role","alert");const d=_("div");d.setAttribute("aria-live","polite");const p=_("div");p.style.cssText="max-height:260px;overflow:auto;overflow-wrap:anywhere";const h=ot({ariaLabel:e?"Поиск в библиотеке":"Search library",placeholder:e?"Название, автор, тег, заметка":"Title, uploader, tag, note",autocomplete:"off"});h.style.cssText="min-width:120px;flex:1 1 190px";const x={added:e?"Новые":"New",changed:e?"Изменены":"Changed",missing:e?"Только в прошлом файле":"Previous only",same:""},b=Eo({ariaLabel:e?"Отбор":"Filter",value:"",options:[{value:"",label:e?"Все записи":"All entries"},{value:"versions",label:e?"Возможные версии":"Possible versions"},...["added","changed","missing"].map(D=>({value:D,label:x[D]}))],onChange:D=>{D==="versions"&&(f.value="title"),y()}}),f=Eo({ariaLabel:e?"Сортировка":"Sort",value:"favorited",options:[{value:"favorited",label:e?"По добавлению":"Favorited"},{value:"uploaded",label:e?"По публикации":"Uploaded"},{value:"rating",label:e?"По рейтингу":"Rating"},{value:"title",label:e?"По названию":"Title"}],onChange:()=>y()});b.style.width=f.style.width="auto",h.oninput=()=>y(),l.append(h,b,f);function y(){if(p.replaceChildren(),p.scrollTop=0,d.textContent="",l.style.display=r?"":"none",!r)return;if(!o&&b.value&&b.value!=="versions"){d.textContent=e?"Выберите прошлый JSON для сравнения.":"Choose a previous JSON to compare.";return}const D=DC(a,h.value,b.value,f.value);d.textContent=D.length+" / "+a.length;let V=0;const U=re({label:e?"Ещё":"Show more",size:"sm",variant:"outline"});function F(){U.remove();for(const{item:B,change:G,version:J}of D.slice(V,V+40)){const te=_("div");te.style.cssText="padding:8px 4px;border-top:1px solid var(--ehx-border)";const de=document.createElement("a");de.href="/g/"+B.gid+"/"+B.token+"/",de.target="_blank",de.rel="noopener noreferrer",de.style.color="var(--ehx-foreground)",de.textContent=B.title||"#"+B.gid;const S=_("div",{textContent:[x[G],J&&(e?"Похожее название":"Similar title"),B.uploader,B.pages!=null&&B.pages+(e?" стр.":" pp."),B.rating!=null&&"★ "+B.rating,B.dateUploaded,B.dateFavorited&&"♥ "+B.dateFavorited].filter(Boolean).join(" · ")});S.style.cssText="font-size:12px;color:var(--ehx-muted-foreground)",te.append(de,S),p.append(te),V++}V<D.length&&p.append(U)}U.onclick=F,F()}let k="",v="";function g(){if(!t.open){a=[],p.replaceChildren();return}c.textContent=[k,v].filter(Boolean).join(" ↔ "),a=r?RC(r,o):[],y()}t.ontoggle=g;let w=0;function P(D){const V=document.createElement("input");V.type="file",V.accept=".json,application/json",V.onchange=async()=>{const U=V.files?.[0];if(!U)return;const F=++w;u.textContent="";try{if(U.size>64*1024*1024)throw Error("Large file");const B=await U.text();if(F!==w)return;const G=IC(B);D?(o=G,v=U.name):(r=G,k=U.name),g()}catch{F===w&&(u.textContent=e?"Нужен JSON избранного ExDeck до 64 МБ.":"Choose an ExDeck favorites JSON up to 64 MB.")}},V.click()}const C=re({label:e?"Открыть JSON":"Open JSON",size:"sm",variant:"secondary"}),A=re({label:e?"Сравнить с прошлым JSON":"Compare with previous JSON",size:"sm",variant:"outline"}),E=re({label:e?"Сбросить":"Reset",size:"sm",variant:"outline"});C.onclick=()=>P(!1),A.onclick=()=>P(!0);let L;function M(D){w++,L=r=D,k=D?e?"Текущая выгрузка":"Current export":"",g()}E.onclick=()=>{o=void 0,v=h.value=b.value=u.textContent="",f.value="favorited",M(L)},s.append(C,A,E);const q=_("div",{className:"ehx-favexp-stack"},[_("small",{textContent:e?"Откройте выгрузку или запустите экспорт. Сравнивайте выборки с одинаковыми фильтрами. Файлы остаются в памяти до закрытия окна.":"Open a file or run an export. Compare exports with the same filters. Files stay in memory until the dialog closes."}),s,c,u,l,d,p]);return q.style.cssText="padding:10px 0;gap:6px;overflow-wrap:anywhere",t.append(n,q),y(),{panel:t,useExport:M}}const BC=["gid","token","url","title","category","uploader","rating","pages","dateUploaded","dateFavorited","favcat","favcatTitle","favnote","thumbnail","tags"],qC=/(\d+)\s+pages?\b/i,HC=/Favorited:\s*(\d{4}-\d{2}-\d{2}(?:\s+\d{2}:\d{2})?)/i,UC=/favcat=(\d)/i,FC=/^Note:\s*/i,kg=/^data:image\//i;function jC(e){return e.trim().replace(/\/+$/,"")}function WC(e){const n=(e.getAttribute("style")??"").match(/background-position\s*:\s*([^;]+)/i);if(n&&n[1])return n[1].trim();const r=e;return r.style&&typeof r.style.backgroundPosition=="string"?r.style.backgroundPosition:""}function KC(e){const t=e.querySelector("img");if(!t)return null;const n=t.getAttribute("data-src")?.trim()??"",r=t.getAttribute("src")?.trim()??"";return n&&!kg.test(n)?n:r&&!kg.test(r)?r:n||r||null}function VC(e,t){for(const n of t){const r=Array.from(e.querySelectorAll(n));for(const o of r){const i=(o.textContent??"").match(qC);if(i&&i[1]){const s=Number.parseInt(i[1],10);if(Number.isFinite(s)&&s>=0)return s}}}return null}function GC(e){const t=e.querySelector('[id^="favorited_"]');if(t){const a=t.textContent?.trim()??"";if(a)return a}const o=(e.querySelector(".gl3e")?.textContent??e.textContent??"").match(HC);return o&&o[1]?o[1].trim():null}function YC(e,t,n){const r=[t?.getAttribute("title"),e.querySelector(".glfav")?.getAttribute("title"),e.querySelector(".glfav")?.textContent,e.querySelector('[id^="posted_"]')?.getAttribute("title")];for(const o of r){const a=o?.trim();if(!a)continue;return{favcat:n.has(a)?n.get(a)??null:null,favcatTitle:a}}return{favcat:null,favcatTitle:null}}function XC(e){const t=e.querySelector('.glfnote, [id^="favnote_"]');return t&&(t.textContent??"").trim().replace(FC,"").trim()||null}function JC(e){const t={},n=Array.from(e.querySelectorAll(".gt, .gtl"));for(const r of n){const o=(r.getAttribute("title")||r.getAttribute("data-tag")||r.textContent||"").trim();if(!o)continue;const a=o.indexOf(":"),i=a>0?o.slice(0,a).trim().toLowerCase():"misc",s=a>0?o.slice(a+1).trim():o;if(!s)continue;const l=t[i]??(t[i]=[]);l.includes(s)||l.push(s)}return t}function ZC(e,t,n,r){const o=e.querySelector('a[href*="/g/"]');if(!o)return null;const a=o.getAttribute("href")??"",i=yt(a);if(!i)return null;const l=(e.querySelector(".glink")?.textContent??o.getAttribute("title")??o.textContent??"").trim(),c=(e.querySelector(".cn, .cs")?.textContent??"").trim(),u=e.querySelector('[id^="posted_"]'),d=u?.textContent?.trim()||null,p=GC(e),x=e.querySelector('a[href*="/uploader/"]')?.textContent?.trim()||null,b=e.querySelector(".ir"),f=b?Jp(WC(b)):null,{favcat:y,favcatTitle:k}=YC(e,u,t),v=XC(e),g=KC(e),w=VC(e,r),P=JC(e);return{gid:i.gid,token:i.token,url:`${n}/g/${i.gid}/${i.token}/`,title:l,dateUploaded:d,dateFavorited:p,category:c,uploader:x,rating:f,favcat:y,favcatTitle:k,favnote:v,thumbnail:g,pages:w,tags:P}}function Pg(e,t){const n=new Map;return t&&t.forEach((o,a)=>{const i=o.trim();i&&a>=0&&a<=9&&n.set(i,a)}),Array.from(e.querySelectorAll(".ido > .nosel > .fp")).forEach((o,a)=>{const s=(o.getAttribute("onclick")??"").match(UC);let l=null;if(s&&s[1]?l=Number.parseInt(s[1],10):a<10&&!/show\s+all/i.test(o.textContent??"")&&(l=a),l===null||l<0||l>9)return;const c=Array.from(o.querySelectorAll("div")),u=(c.length>0?c[c.length-1]?.textContent:o.textContent)?.trim();u&&n.set(u,l)}),n}function Sg(e,t,n){const r=jC(n),o=Id(e);let a=[],i=[".gl3e div",".gl4c div",".gl5t div",".gl4m div"];o==="t"?(a=Array.from(e.querySelectorAll("div.itg.gld > div.gl1t")),i=[".gl5t div",".gl5t",".gl6t div","div"]):o==="e"?(a=Array.from(e.querySelectorAll("table.itg.glte tr")),i=[".gl3e div",".gl3e","td.gl2e div"]):o==="l"?(a=Array.from(e.querySelectorAll("table.itg.gltc tr")),i=[".gl4c div",".gl4c","td.gl4c"]):o==="m"||o==="p"?(a=Array.from(e.querySelectorAll("table.itg.gltm tr")),i=[".gl4m div",".gl4m","td.gl4m","td"]):a=Array.from(e.querySelectorAll("div.itg.gld > div.gl1t, table.itg tr"));const s=[];for(const l of a){const c=ZC(l,t,r,i);c&&s.push(c)}return s}function Cg(e,t){const n=['.searchnav a[href*="next="]',"#dnext","#unext"];for(const r of n){const o=e.querySelector(r);if(!o)continue;const a=o.getAttribute("href")?.trim()??"";if(!(!a||a==="#"||/^javascript:/i.test(a)))try{const i=new URL(a,t).href;if(i===t)continue;return i}catch{continue}}return null}function _d(e,t){return e.map(n=>t?`${n.url} - ${n.title}`:n.url).join(`
`)}function QC(e,t){return JSON.stringify({source_script:"exhentai-suite",source_site:t,date_generated:new Date().toISOString(),count:e.length,favorites:e},null,2)}function zt(e){if(e==null)return"";const t=String(e);return/[",\r\n]/.test(t)?`"${t.replace(/"/g,'""')}"`:t}function eE(e){const t=[];for(const[n,r]of Object.entries(e))for(const o of r)t.push(n?`${n}:${o}`:o);return t.join("; ")}function tE(e){const t=[BC.join(",")];for(const n of e)t.push([zt(n.gid),zt(n.token),zt(n.url),zt(n.title),zt(n.category),zt(n.uploader),zt(n.rating),zt(n.pages),zt(n.dateUploaded),zt(n.dateFavorited),zt(n.favcat),zt(n.favcatTitle),zt(n.favnote),zt(n.thumbnail),zt(eE(n.tags))].join(","));return t.join(`\r
`)}function vd(e,t,n){const r=new Blob([t],{type:n}),o=URL.createObjectURL(r),a=document.createElement("a");a.href=o,a.download=e,a.style.display="none",document.body.appendChild(a);try{a.click()}finally{a.remove(),window.setTimeout(()=>URL.revokeObjectURL(o),1e3)}}const yd=10,nE=1500,rE=15e3;function oE(){try{const e=window,t=e.AudioContext??e.webkitAudioContext;if(!t)return null;const n=new t,r=n.createOscillator(),o=n.createGain();return o.gain.value=0,r.connect(o),o.connect(n.destination),r.start(),n.state==="suspended"&&n.resume().catch(()=>{}),{stop:()=>{try{r.stop()}catch{}try{r.disconnect(),o.disconnect()}catch{}n.close().catch(()=>{})}}}catch{return null}}function Eg(e,t){return e<=0||t.aborted?Promise.resolve():new Promise(n=>{const r=window.setTimeout(()=>{t.removeEventListener("abort",o),n()},e),o=()=>{window.clearTimeout(r),t.removeEventListener("abort",o),n()};t.addEventListener("abort",o,{once:!0})})}function Ag(e,t,n){let r=0;for(const o of n)t.has(o.gid)||(t.add(o.gid),e.push(o),r+=1);return r}async function aE(e,t,n,r,o){let a=new Error("Request failed");for(let i=1;i<=yd;i+=1){if(r.aborted)throw new Error("Aborted");if(ft())throw new Vt(Io());try{const s=await tt({method:"GET",url:e,priority:3,timeout:25e3});if(s.status>=200&&s.status<300)return{text:s.text,finalUrl:s.finalUrl||e};a=new Error(`HTTP ${s.status}`)}catch(s){if(s instanceof Vt)throw s;a=s instanceof Error?s:new Error("Request failed")}if(r.aborted)throw new Error("Aborted");if(i<yd){const s=Math.min(rE,nE*i);o({phase:"retrying",page:t,itemsCount:n,addedOnPage:0,currentUrl:e,message:`Retry ${i}/${yd} after ${a.message} (waiting ${Math.round(s/1e3)}s)`}),await Eg(s,r)}}throw a}async function iE(e){const{startUrl:t,delayMs:n,hideTable:r,signal:o,onProgress:a,onItems:i}=e,s=[],l=new Set,c=new Set([t]);let u=location.origin;try{u=new URL(t).origin}catch{}let d=null,p="";r&&(d=document.querySelector("table.itg, div.itg.gld"),d&&(p=d.style.display,d.style.display="none"));const h=oE();try{let x=Pg(document,Rl()),b=1;const f=Sg(document,x,u),y=Ag(s,l,f);if(i?.(s),a({phase:"running",page:b,itemsCount:s.length,addedOnPage:y,currentUrl:t,message:`Page ${b}: parsed ${y} items (total ${s.length})`}),o.aborted)return a({phase:"stopped",page:b,itemsCount:s.length,addedOnPage:0,currentUrl:t,message:`Stopped at page ${b} (${s.length} items)`}),s;let k=Cg(document,t);for(;k&&!o.aborted&&!(c.has(k)||(c.add(k),await Eg(n+Math.floor(Math.random()*400),o),o.aborted));){const v=b+1;let g;try{g=await aE(k,v,s.length,o,a)}catch(A){if(o.aborted)break;const E=A instanceof Error?A.message:"Request failed";return a({phase:"error",page:v,itemsCount:s.length,addedOnPage:0,currentUrl:k,message:`Failed on page ${v}: ${E}`}),s}if(o.aborted)break;const w=kn(g.text);x.size===0&&(x=Pg(w,Rl()));const P=Sg(w,x,u),C=Ag(s,l,P);if(b=v,i?.(s),a({phase:"running",page:b,itemsCount:s.length,addedOnPage:C,currentUrl:g.finalUrl,message:`Page ${b}: parsed ${C} items (total ${s.length})`}),P.length===0)break;k=Cg(w,g.finalUrl)}return o.aborted?a({phase:"stopped",page:b,itemsCount:s.length,addedOnPage:0,currentUrl:k??t,message:`Stopped at page ${b} (${s.length} items)`}):a({phase:"done",page:b,itemsCount:s.length,addedOnPage:0,currentUrl:t,message:`Completed ${b} pages (${s.length} items)`}),s}finally{h?.stop(),d&&(d.style.display=p)}}const sE="ehx-fav-export",lE=/[?&](page|prev|next|jump)=/i,cE=`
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
`;let pr=null,_n=null,Ea=null;function wd(){Ea!==null&&(window.clearTimeout(Ea),Ea=null)}function kd(e){const t=kt(),n=new Date().toISOString().slice(0,19).replace(/[:T]/g,"-");return`${t}-favorites-${n}.${e}`}function dE(){const e=new Date,t=String(e.getHours()).padStart(2,"0"),n=String(e.getMinutes()).padStart(2,"0"),r=String(e.getSeconds()).padStart(2,"0");return`${t}:${n}:${r}`}function Lg(){if(wd(),_n&&(_n.abort(),_n=null),pr){const e=pr;pr=null,e.isOpen()&&e.close()}}function os(){if(pr&&pr.isOpen())return;mr({mode:"adopted"}),Pt(sE,cE);let e=[];const t=De()==="ru",n=OC(t),r=document.createElement("details");r.hidden=!0;const o=document.createElement("summary");o.style.cursor="pointer",o.textContent=t?"Частые теги":"Top tags";const a=_("div");r.append(o,a),r.ontoggle=()=>{if(!r.open||!e.length)return;const{tagged:B,ranks:G}=zC(e);if(a.replaceChildren(_("p",{textContent:B?(t?"Галерей с видимыми тегами":"Galleries with visible tags")+" · "+B+" / "+e.length:t?"Включите режим Extended, чтобы видеть теги.":"Use Extended view to include tags."})),!B)return;const J=_("div");J.style.cssText="display:grid;grid-template-columns:1fr auto;gap:6px 12px;max-height:200px;overflow:auto;overflow-wrap:anywhere";const te=z=>{J.replaceChildren();for(const[N,W]of G.filter(([$])=>!z||$.startsWith(z+":")).slice(0,20))J.append(_("span",{textContent:N}),_("strong",{textContent:String(W)}))},de=[...new Set(G.map(([z])=>z.split(":")[0]))].sort(),S=Eo({options:[{value:"",label:t?"Все группы":"All namespaces"},...de.map(z=>({value:z,label:z}))],value:"",onChange:te});S.setAttribute("aria-label",t?"Группа тегов":"Tag namespace"),a.append(S,J),te("")};let i=!0,s=!1;const c=lE.test(location.search)?Zu({variant:"warning",title:m("fav.warnOffset")}):null,u=re({label:m("fav.start"),variant:"default",size:"sm"}),d=Eo({className:"ehx-favexp-select",ariaLabel:m("fav.delay"),value:"2000",options:[{value:"1500",label:"1500 ms"},{value:"2000",label:"2000 ms"},{value:"3000",label:"3000 ms"},{value:"5000",label:"5000 ms"}]}),p=Qe({id:"ehx-favexp-hide-table",checked:!1,ariaLabel:m("fav.hideTable")}),h=_("label",{className:"ehx-favexp-switch-label"},[p,_("span",{textContent:m("fav.hideTable")})]),x=Bb({value:0,max:100,ariaLabel:m("fav.title")}),b=_("span",{textContent:m("fav.idle")}),f=_("span",{textContent:`0 ${m("fav.pages")} / 0 ${m("fav.items")}`}),y=_("div",{className:"ehx-favexp-log"});y.setAttribute("role","log"),y.setAttribute("aria-live","polite");const k=Tn({rows:10,readOnly:!0,resize:"vertical",className:"ehx-favexp-preview",placeholder:m("fav.idle"),ariaLabel:m("fav.title")}),v=re({label:m("fav.toggleTitles"),variant:"outline",size:"sm",disabled:!0}),g=re({label:m("common.copy"),variant:"secondary",size:"sm",disabled:!0}),w=re({label:m("fav.downloadTxt"),variant:"default",size:"sm",disabled:!0}),P=re({label:m("fav.downloadJson"),variant:"default",size:"sm",disabled:!0}),C=re({label:m("fav.downloadCsv"),variant:"default",size:"sm",disabled:!0});function A(B){const G=_("div",{className:"ehx-favexp-log-line",textContent:`[${dE()}] ${B}`});y.appendChild(G),y.scrollTop=y.scrollHeight}function E(){const B=e.length>0;k.value=B?_d(e,i):"",v.disabled=!B,g.disabled=!B,w.disabled=!B,P.disabled=!B,C.disabled=!B}function L(B){s=B,d.disabled=B,p.disabled=B,u.textContent="",u.appendChild(_("span",{textContent:m(B?"fav.stop":"fav.start")})),u.className=B?"ehx-ui-btn ehx-ui-btn--destructive ehx-ui-btn--size-sm":"ehx-ui-btn ehx-ui-btn--default ehx-ui-btn--size-sm"}function M(B){f.textContent=`${B.page} ${m("fav.pages")} / ${B.itemsCount} ${m("fav.items")}`,A(B.message),B.phase==="running"||B.phase==="retrying"?(b.textContent=`${m("fav.running")}...`,qr(x,null)):B.phase==="done"?(b.textContent=m("fav.done"),qr(x,B.itemsCount>0?100:0),B.itemsCount===0&&A(m("fav.noHits"))):B.phase==="stopped"?(b.textContent=m("fav.stopped"),qr(x,0)):B.phase==="error"&&(b.textContent=B.message,qr(x,0))}function q(){if(s)return;e=[],r.open=!1,r.hidden=!0,a.replaceChildren(),y.textContent="",E();const B=new AbortController;_n=B,L(!0),qr(x,null);const G=Number.parseInt(d.value,10),J=Number.isFinite(G)?G:1500,te=Ka(p);iE({startUrl:location.href,delayMs:J,hideTable:te,signal:B.signal,onProgress:M,onItems:de=>{e=de.slice(),E()}}).finally(()=>{_n===B&&(_n=null),L(!1),r.hidden=!e.length,e.length&&n.useExport(e)})}function D(){_n&&_n.abort()}u.addEventListener("click",()=>{s?D():q()}),v.addEventListener("click",()=>{i=!i,E()}),g.addEventListener("click",()=>{if(e.length===0)return;Wt(_d(e,i))&&(_e({title:m("common.copied"),duration:2e3}),wd(),g.textContent="",g.appendChild(_("span",{textContent:m("common.copied")})),Ea=window.setTimeout(()=>{Ea=null,g.textContent="",g.appendChild(_("span",{textContent:m("common.copy")}))},1500))}),w.addEventListener("click",()=>{e.length!==0&&vd(kd("txt"),_d(e,i),"text/plain;charset=utf-8")}),P.addEventListener("click",()=>{e.length!==0&&vd(kd("json"),QC(e,kt()),"application/json;charset=utf-8")}),C.addEventListener("click",()=>{e.length!==0&&vd(kd("csv"),tE(e),"text/csv;charset=utf-8")});const V=_("div",{className:"ehx-favexp-stack"},[c,_("div",{className:"ehx-favexp-controls"},[u,_("div",{className:"ehx-favexp-field"},[_("span",{textContent:m("fav.delay")}),d]),h]),x,_("div",{className:"ehx-favexp-status"},[b,f]),y,n.panel,r,k]),U=_("div",{className:"ehx-favexp-footer"},[v,_("div",{className:"ehx-favexp-footer-spacer"}),g,w,P,C]),F=Mn({title:m("fav.title"),size:"lg",content:V,footer:[U],onClose:()=>{wd(),_n&&(_n.abort(),_n=null),pr===F&&(pr=null)}});pr=F,F.open()}function uE(e){document.querySelectorAll('[data-ehx-fav-export="1"]').forEach(r=>{const o=r.querySelector(".fp:not(:has(.i))");o&&r.parentNode&&r.parentNode.insertBefore(o,r),r.remove()});const t=document.querySelector(".ido > .nosel");if(t){const r=t.querySelector(".fp:not(:has(.i))"),o=document.createElement("button");if(o.type="button",o.className="ehx-fav-export-btn",o.dataset.ehxFavExportBtn="1",o.textContent=m("fav.exportBtn"),o.addEventListener("click",a=>{a.preventDefault(),os()}),r&&r.parentNode){const a=document.createElement("div");a.className="ehx-fav-nosel-actions",a.dataset.ehxFavExport="1",r.parentNode.insertBefore(a,r),a.appendChild(r),a.appendChild(o),e.onCleanup(()=>{a.parentNode&&a.parentNode.insertBefore(r,a),a.remove()});return}o.dataset.ehxFavExport="1",t.appendChild(o),e.onCleanup(()=>{o.remove()});return}const n=document.querySelector(".ido > .nosel");if(n){mr({mode:"adopted"});const r=re({label:m("fav.exportBtn"),size:"sm",variant:"outline",onClick:()=>os()}),o=Po([r],{theme:"dark"});o.dataset.ehxFavExport="1",o.style.display="inline-flex",o.style.margin="4px",n.appendChild(o),e.onCleanup(()=>{o.remove()})}}const pE={id:"favorites.export",name:()=>m("mod.favorites.export.name"),description:()=>m("mod.favorites.export.desc"),sites:["exhentai","ehentai"],pages:["favorites"],defaultEnabled:!0,mount(e){uE(e),e.onCleanup(()=>{Lg()})},unmount(){Lg()},menuCommands(){return[{id:"favorites.export.open",label:()=>m("fav.exportBtn"),action:os}]}},as="data-ehx-reader-btn";function hE(e){return e.button!==0||e.ctrlKey||e.metaKey||e.shiftKey||e.altKey||e.defaultPrevented}function mE(){const e=Array.from(document.querySelectorAll("script"));for(const t of e){const n=t.textContent||"";if(!n.includes("showkey"))continue;const r=ra(n);if(r.showkey)return r.showkey}return null}function fE(e){document.querySelectorAll(`[${as}="1"]`).forEach(s=>s.remove());const t=yt(location.href);if(!t)return;let n=null;const r=()=>{if(n)return n;const s=fm(document,location.href),l=gm(document),c=lc(document,location.href);return n=uc({gid:t.gid,token:t.token,pages:s,totalPages:l,nextThumbPageUrl:c,cacheImages:Qt().cacheImages}),n},o=(s,l)=>{const c=r();if(c.pages.length===0)return;const u=Qt();kc({resolver:c,startIndex:s,galleryKey:t.key,settings:u,origin:l?(d,p)=>{const h=p.data;return h&&document.querySelector(`#gdt a[href*="/s/${h.imgkey}/"] img`)||l}:void 0})},a=document.getElementById("gd2")||document.getElementById("gdo");if(a){const s=Ii(t.key),l=s?.lastPage&&s.lastPage>1?s.lastPage:0,c=document.createElement("button");c.type="button",c.setAttribute(as,"1"),c.textContent=l?`${m("reader.resumeBtn")} ${l}`:m("reader.openBtn"),c.style.cssText="margin: 6px 6px 0 0; padding: 4px 12px; font-size: 12px; font-weight: 600; cursor: pointer; border-radius: 6px; border: 1px solid var(--ehx-border, #52525b); background: var(--ehx-primary, #f4f4f5); color: var(--ehx-primary-foreground, #09090b);",c.addEventListener("click",u=>{u.preventDefault();const d=r();if(l>0){const p=d.pages.findIndex(h=>h.page===l);o(p>=0?p:0)}else o(0)}),a.appendChild(c),e.onCleanup(()=>c.remove())}const i=document.getElementById("gdt");if(i){const s=l=>{if(hE(l)||!Qt().interceptThumbs)return;const d=l.target?.closest('a[href*="/s/"]');if(!d||!i.contains(d))return;const p=kr(d.href);if(!p)return;const x=r().pages.findIndex(b=>b.page===p.page);x<0||(l.preventDefault(),o(x,d.querySelector("img")||d))};i.addEventListener("click",s),e.onCleanup(()=>i.removeEventListener("click",s))}}function gE(e){if(document.querySelectorAll(`[${as}="1"]`).forEach(o=>o.remove()),document.querySelector(".ehx-sp-header"))return;const t=kr(location.href);if(!t)return;const n=document.getElementById("i2")||document.getElementById("i1");if(!n)return;const r=document.createElement("button");r.type="button",r.setAttribute(as,"1"),r.textContent=m("reader.lightboxBtn"),r.style.cssText="margin: 4px 0 6px; padding: 3px 10px; font-size: 12px; font-weight: 600; cursor: pointer; border-radius: 6px; border: 1px solid var(--ehx-border, #52525b); background: var(--ehx-secondary, #27272a); color: var(--ehx-foreground, #fafafa);",r.addEventListener("click",o=>{o.preventDefault();const a=document.getElementById("img"),i=ra(document.documentElement.innerHTML||""),s={page:t.page,imgkey:t.imgkey,gid:t.gid,pageUrl:location.href,resolvedSrc:a?.currentSrc||a?.src||i.src||void 0,nl:i.nl||void 0,fullImgUrl:i.fullImgUrl||void 0},l=uc({gid:t.gid,pages:[s],totalPages:1,nextThumbPageUrl:null,initialShowkey:mE()||i.showkey,cacheImages:Qt().cacheImages});kc({resolver:l,startIndex:0,galleryKey:null,origin:a||void 0,settings:Qt()})}),n.appendChild(r),e.onCleanup(()=>r.remove())}const xE={id:ea,name:()=>m("mod.gallery.reader.name"),description:()=>m("mod.gallery.reader.desc"),sites:["exhentai","ehentai"],pages:["galleryDetail","reader"],defaultEnabled:!0,mount(e){e.page==="galleryDetail"?fE(e):e.page==="reader"&&gE(e),e.onCleanup(()=>{wc()})},unmount(){wc()}},Tg="app.shell",bE={id:Tg,name:()=>m("mod.app.shell.name"),description:()=>m("mod.app.shell.desc"),sites:["exhentai","ehentai"],pages:"any",defaultEnabled:!0,persistent:!0,after:["auth"],mount(e){const t=L2();e.onCleanup(()=>{t()})}},_E=300,vE=150,Mg=320,yE=180,is=4,Aa=8,wE="ehx-tagsuggest",kE=`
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
`,PE="ehx-tagsuggest-colors";function ss(){const{cosplayer:e,reclass:t,temp:n,other:r}=or,o={cosplayer:e,reclass:t,temp:n,other:r,...Ft().colors},a=[];for(const[i,s]of Object.entries(o))!s||!/^#[0-9a-f]{6}$/i.test(s)||a.push(`.ehx-ts-badge--${i}, .ehx-ts-chip--${i} {
        border-color: color-mix(in srgb, ${s} 45%, transparent) !important;
        background: color-mix(in srgb, ${s} 16%, transparent) !important;
        color: color-mix(in srgb, ${s} 70%, var(--ehx-foreground)) !important;
      }`);Pt(PE,a.join(`
`))}function SE(e){return mt("svg",{width:14,height:14,viewBox:"0 0 24 24",fill:e?"currentColor":"none",stroke:"currentColor","stroke-width":2,"stroke-linecap":"round","stroke-linejoin":"round","aria-hidden":"true"},[mt("polygon",{points:"12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"})])}function $g(e,t){e.classList.toggle("ehx-ts-star--saved",t);const n=m(t?"ts.unpin":"ts.pin");e.title=n,e.setAttribute("aria-label",n),e.setAttribute("aria-pressed",String(t)),e.textContent="",e.appendChild(SE(t))}function CE(e,t){const n=t.trim().toLowerCase();if(!n)return[document.createTextNode(e)];const r=e.toLowerCase().indexOf(n);if(r===-1)return[document.createTextNode(e)];const o=[];return r>0&&o.push(document.createTextNode(e.slice(0,r))),o.push(_("mark",{className:"ehx-ts-match"},[e.slice(r,r+n.length)])),r+n.length<e.length&&o.push(document.createTextNode(e.slice(r+n.length))),o}function ls(e,t,n){n===null?e.removeAttribute(t):e.setAttribute(t,n)}let Yn=null,cs=null;function EE(){cs?.()}function AE(e,t){mr({mode:"adopted"}),Pt(wE,kE);const n=Yt(),r=_("div",{className:"ehx-ts-menu",hidden:!0});r.setAttribute("role","listbox"),n.appendChild(r);const o=Po([],{theme:"dark",className:"ehx-ts-box"}),a=document.createElement("input");a.type="text",a.className="ehx-ts-inline-input",a.autocomplete="off",a.spellcheck=!1,a.setAttribute("role","combobox"),a.setAttribute("aria-autocomplete","list"),a.setAttribute("aria-expanded","false"),o.appendChild(a);const i=e.style.display,s=e.getAttribute("autocomplete"),l=e.getAttribute("role"),c=e.getAttribute("aria-autocomplete"),u=e.getAttribute("aria-expanded"),d=e.getAttribute("placeholder")||"Search Keywords";e.insertAdjacentElement("afterend",o);let p=Xr(e.value),h=null,x=Ft().showChips,b=x?a:e;const f=()=>{const Q=Ft().showChips;x=Q,Q?(e.style.display="none",o.hidden=!1,b=a):(e.style.display=i,o.hidden=!0,b=e,y())};function y(){const Q=[...p.map(ui)],le=a.value.trim();le&&Q.push(le),e.value=Q.filter(Boolean).join(" ")}function k(){a.placeholder=p.length===0?d:""}let v=!1,g=!1,w="bookmarks",P=[],C=-1,A=null,E="",L=null,M=null,q=null,D=0;function V(){L!==null&&(window.clearTimeout(L),L=null)}function U(){M!==null&&(window.clearTimeout(M),M=null)}function F(){q!==null&&(window.clearTimeout(q),q=null)}function B(Q){p=[...Q],x?y():e.value=Yv(p),te()}function G(Q=a.value){const le=Xr(Q);if(le.length===0)return!1;let ye=!1;for(const $e of le)p.some(Te=>Te.namespace.toLowerCase()===$e.namespace.toLowerCase()&&Te.term.toLowerCase()===$e.term.toLowerCase())||(p.push($e),ye=!0);return a.value="",y(),te(),ye}function J(Q,le){if(h===le){const Ce=document.createElement("input");Ce.type="text",Ce.className="ehx-ts-chip-editor",Ce.value=ui(Q);let Fe=!1;const je=Ye=>{if(!Fe){if(Fe=!0,h=null,Ye){const gt=Xr(Ce.value),rt=[...p.slice(0,le),...gt,...p.slice(le+1)];B(rt)}else te();a.focus()}};return Ce.addEventListener("keydown",Ye=>{Ye.key==="Enter"?(Ye.preventDefault(),je(!0)):Ye.key==="Escape"&&(Ye.preventDefault(),je(!1))}),Ce.addEventListener("blur",()=>je(!0)),requestAnimationFrame(()=>{Ce.focus(),Ce.select()}),Ce}const ye=["ehx-ts-chip"];if(Q.operator==="-")ye.push("ehx-ts-chip--op-exclude");else if(Q.operator==="~")ye.push("ehx-ts-chip--op-or");else{const Ce=Q.term.match(/^([^:]+):/)?.[1],Fe=Q.namespace||!Q.qualifier&&Ce&&Bo(Ce);Fe&&ye.push(`ehx-ts-chip--${Fe}`)}const $e=_("span",{className:ye.join(" "),title:m("ts.chipHint")}),Pe=document.createElement("button");Pe.type="button",Pe.className="ehx-ts-chip-op",Pe.textContent=Q.operator==="-"?"−":Q.operator==="~"?"~":"+",Pe.title="Toggle operator (+ / - / ~)",Pe.addEventListener("click",Ce=>{Ce.preventDefault(),Ce.stopPropagation();const Fe=p.map((je,Ye)=>Ye===le?{...je,operator:Vv(je.operator)}:je);B(Fe)}),$e.appendChild(Pe);const Te=[];Q.qualifier&&Te.push(Q.qualifier),Q.namespace&&Te.push(Q.namespace),Te.length>0&&Q.term&&$e.appendChild(_("span",{className:"ehx-ts-chip-ns",textContent:`${Te.join(":")}:`})),$e.appendChild(_("span",{className:"ehx-ts-chip-term",textContent:Q.term?`${Q.term}${Q.exact?"$":""}`:Q.raw}));const Ue=document.createElement("button");Ue.type="button",Ue.className="ehx-ts-chip-rm",Ue.textContent="×",Ue.title="Remove";const Ze=()=>{const Ce=p.filter((Fe,je)=>je!==le);B(Ce),a.focus()};return Ue.addEventListener("click",Ce=>{Ce.preventDefault(),Ce.stopPropagation(),Ze()}),$e.appendChild(Ue),$e.addEventListener("click",Ce=>{Ce.preventDefault(),Ce.stopPropagation(),N(),h=le,te()}),$e.addEventListener("auxclick",Ce=>{Ce.button===1&&(Ce.preventDefault(),Ze())}),$e.addEventListener("mousedown",Ce=>{Ce.button===1&&Ce.preventDefault()}),$e}function te(){if(!x){f();return}for(const Q of Array.from(o.children))Q!==a&&Q.remove();p.forEach((Q,le)=>{o.insertBefore(J(Q,le),a)}),k()}f();const de=()=>{ss();const Q=x;f(),!Q&&x&&(p=Xr(e.value),a.value=""),te()};cs=de,ss(),window.addEventListener(ca,ss);function S(){const le=(x?o:e).getBoundingClientRect(),ye=window.innerWidth,$e=window.innerHeight,Pe=Math.min(Math.max(le.width,280),Math.min(520,ye-Aa*2)),Te=Math.max(Aa,Math.min(le.left,ye-Pe-Aa)),Ue=Math.max(0,$e-le.bottom-is-Aa),Ze=Math.max(0,le.top-is-Aa),Ce=Ue<yE&&Ze>Ue;if(r.style.left=`${Math.round(Te)}px`,r.style.width=`${Math.round(Pe)}px`,Ce){const Fe=Math.max(80,Math.min(Mg,Ze));r.style.maxHeight=`${Math.round(Fe)}px`,r.style.top="",r.style.bottom=`${Math.round($e-le.top+is)}px`}else{const Fe=Math.max(80,Math.min(Mg,Ue));r.style.maxHeight=`${Math.round(Fe)}px`,r.style.bottom="",r.style.top=`${Math.round(le.bottom+is)}px`}}function z(){const Q=v;v=!0,r.hidden=!1,b.setAttribute("aria-expanded","true"),Q||kl("tag-suggest"),S()}function N(){U(),v=!1,C=-1,r.hidden=!0,b.setAttribute("aria-expanded","false")}const W=wl("tag-suggest",N);function $(Q){const le=b.selectionStart??b.value.length,ye=A??Cl(b.value,le),$e=Q.mtn?Q.mns??Q.ns:Q.ns,Pe=Q.mtn??Q.tn,Te=ye.operator||Q.operator||"",Ue=ye.qualifier||Q.qualifier||"",Ze=Xv($e,Pe,Te,Ue);if(x){const[rt]=Xr(Ze),It=$e.trim().toLowerCase(),jt=Pe.trim().toLowerCase();!p.some(wt=>wt.namespace.toLowerCase()===It&&wt.term.toLowerCase()===jt)&&rt&&(p=[...p,rt]),g=!0;try{a.value="",y()}finally{g=!1}te(),N(),a.focus();return}const Ce=Xr(e.value),Fe=$e.trim().toLowerCase(),je=Pe.trim().toLowerCase(),Ye=ye.raw.trim().toLowerCase(),gt=Ce.some(rt=>Ye&&rt.raw.trim().toLowerCase()===Ye?!1:rt.namespace.toLowerCase()===Fe&&rt.term.toLowerCase()===je);g=!0;try{if(gt)e.value=(e.value.slice(0,ye.start)+e.value.slice(ye.end)).replace(/\s{2,}/g," ").trimStart();else{const rt=e.value.slice(0,ye.start),It=e.value.slice(ye.end),jt=rt.length>0&&!/\s$/.test(rt)?`${rt} `:rt,ht=It.length>0&&/^\s/.test(It)?It:` ${It}`;e.value=`${jt}${Ze}${ht}`;const wt=Math.min(jt.length+Ze.length+1,e.value.length);e.setSelectionRange(wt,wt)}e.focus(),e.dispatchEvent(new Event("input",{bubbles:!0}))}finally{g=!1}N()}function se(Q,le=!1){U();const ye=++D;E=Q,!le&&O2(Q)||(M=window.setTimeout(()=>{M=null,ye===D&&document.activeElement===b&&(w="loading",P=[],C=-1,R())},vE)),q2(Q,{site:t.site,bypassCache:le}).then(Pe=>{U(),ye===D&&document.activeElement===b&&(Pe.length===0?(w="empty",P=[],C=-1):(w="suggestions",P=Pe.map(Te=>({ns:Te.ns,tn:Te.tn,mns:Te.mns,mtn:Te.mtn})),C=0),R())}).catch(()=>{U(),ye===D&&document.activeElement===b&&(w="error",P=[],C=-1,R())})}function R(){const Q=r.scrollTop;if(r.textContent="",w==="loading"){r.appendChild(_("div",{className:"ehx-ts-empty"},[m("ts.loading")])),z();return}if(w==="empty"){r.appendChild(_("div",{className:"ehx-ts-empty"},[m("ts.empty")])),z();return}if(w==="error"){const Pe=_("button",{type:"button",className:"ehx-ts-retry",onClick:Te=>{Te.preventDefault(),Te.stopPropagation(),b.focus(),E.trim().length>=2&&se(E,!0)}},[m("common.retry")]);r.appendChild(_("div",{className:"ehx-ts-error"},[_("span",{},[m("ts.error")]),Pe])),z();return}if(P.length===0){N();return}const le=m(w==="bookmarks"?"ts.bookmarks":"ts.tags");r.appendChild(_("div",{className:"ehx-ts-header"},[_("span",{},[le]),_("span",{},[String(P.length)])]));const ye=_("div",{className:"ehx-ts-list"}),$e=w==="suggestions"?A?.term??"":"";P.forEach((Pe,Te)=>{const Ue=ef(Pe.ns,Pe.tn),Ze=Pe.ns?`ehx-ts-badge ehx-ts-badge--${Pe.ns}`:"ehx-ts-badge",Ce=_("button",{type:"button",className:"ehx-ts-star",onClick:Ye=>{Ye.preventDefault(),Ye.stopPropagation(),zc(Pe.ns,Pe.tn,{operator:A?.operator,qualifier:A?.qualifier}),b.focus()}});$g(Ce,Ue);const Fe=Pe.mtn?`→ ${Pe.mns?`${Pe.mns}:`:""}${Pe.mtn}`:null,je=_("div",{className:Te===C?"ehx-ts-row ehx-ts-row--active":"ehx-ts-row",onMouseenter:()=>{C!==Te&&(C=Te,j())},onClick:Ye=>{Ye.preventDefault(),$(Pe)}},[Pe.ns||Pe.operator||Pe.qualifier?_("span",{className:Ze},[Zm(Pe)+Pe.ns]):null,_("div",{className:"ehx-ts-main"},[_("span",{className:"ehx-ts-name"},CE(Pe.tn,$e)),Fe?_("span",{className:"ehx-ts-alias"},[Fe]):null]),Ce]);je.setAttribute("role","option"),je.setAttribute("aria-selected",String(Te===C)),ye.appendChild(je)}),r.appendChild(ye),z(),r.scrollTop=Q}function j(){r.querySelectorAll(".ehx-ts-row").forEach((le,ye)=>{const $e=ye===C;le.classList.toggle("ehx-ts-row--active",$e),le.setAttribute("aria-selected",String($e)),$e&&le instanceof HTMLElement&&le.scrollIntoView({block:"nearest"})})}function ne(){U();const Q=En();if(Q.length===0){P=[],N();return}w="bookmarks",P=Q,C=-1,R()}function ce(){V(),U();const Q=b.selectionStart??b.value.length,le=Cl(b.value,Q);if(A=le,!le.shouldAutocomplete){D+=1,P=[],N();return}if(le.query.trim().length===0){D+=1,ne();return}if(le.query.trim().length<2){D+=1,P=[],N();return}const ye=le.query;L=window.setTimeout(()=>{L=null,se(ye)},_E)}function ie(){const Q=b.selectionStart??b.value.length;if(A=Cl(b.value,Q),!A.shouldAutocomplete){N();return}A.query.trim().length===0?ne():A.query.trim().length>=2&&ce()}function oe(){x&&y(),!g&&ce()}function be(){x||te()}function he(){x&&(F(),q=window.setTimeout(()=>{q=null;const Q=a.value;(Q.includes(":")||/\s/.test(Q.trim()))&&G(Q)},0))}function Ae(){N()}function ve(Q){Q.preventDefault()}function Ve(Q){Q.target===o&&a.focus()}function Je(){x&&y()}function it(Q){if(x&&Q.key==="Backspace"&&a.value.length===0&&(a.selectionStart??0)===0&&p.length>0){Q.preventDefault();const le=p[p.length-1];p=p.slice(0,-1),le&&(a.value=ui(le)),y(),te(),a.focus();return}if(x&&Q.key==="Enter"&&(!v||C<0)){if(a.value.trim().length>0){Q.preventDefault(),G(),N();return}y();return}if(v){if(Q.key==="Escape"){Q.preventDefault(),N();return}if(P.length!==0){if(Q.altKey&&!Q.ctrlKey&&!Q.metaKey&&(Q.key.toLowerCase()==="b"||Q.code==="KeyB")&&C>=0){const le=P[C];if(le){Q.preventDefault();const ye=zc(le.ns,le.tn,{operator:A?.operator,qualifier:A?.qualifier}),$e=le.ns?`${le.ns}:${le.tn}`:le.tn;_e({title:m(ye?"ts.pin":"ts.unpin"),description:$e,variant:ye?"success":"default",duration:2200})}return}if(Q.key==="ArrowDown"){Q.preventDefault(),C=(C+1)%P.length,j();return}if(Q.key==="ArrowUp"){Q.preventDefault(),C=C<=0?P.length-1:C-1,j();return}if(Q.key==="Tab"&&!Q.shiftKey){const le=P[C>=0?C:0];le&&(Q.preventDefault(),$(le));return}if(Q.key==="Enter"&&C>=0){const le=P[C];le&&(Q.preventDefault(),$(le))}}}}function lt(Q){if(!v)return;const le=Q.composedPath();le.includes(o)||le.includes(e)||le.includes(r)||N()}function ue(){v&&S()}const fe=$o(()=>{v&&R(),te()});function Se(){v&&(w==="bookmarks"?ne():w==="suggestions"&&r.querySelectorAll(".ehx-ts-star").forEach((Q,le)=>{const ye=P[le];ye&&$g(Q,ef(ye.ns,ye.tn))}))}return window.addEventListener(pa,Se),r.addEventListener("mousedown",ve),o.addEventListener("click",Ve),a.addEventListener("focus",ie),a.addEventListener("input",oe),a.addEventListener("paste",he),a.addEventListener("blur",Ae),a.addEventListener("keydown",it),e.addEventListener("focus",ie),e.addEventListener("input",oe),e.addEventListener("change",be),e.addEventListener("blur",Ae),e.addEventListener("keydown",it),e.form?.addEventListener("submit",Je),document.addEventListener("mousedown",lt,!0),window.addEventListener("resize",ue,{passive:!0}),window.addEventListener("scroll",ue,{passive:!0,capture:!0}),te(),()=>{V(),U(),F(),D+=1,fe(),W(),window.removeEventListener(ca,ss),window.removeEventListener(pa,Se),cs===de&&(cs=null),r.removeEventListener("mousedown",ve),o.removeEventListener("click",Ve),a.removeEventListener("focus",ie),a.removeEventListener("input",oe),a.removeEventListener("paste",he),a.removeEventListener("blur",Ae),a.removeEventListener("keydown",it),e.removeEventListener("focus",ie),e.removeEventListener("input",oe),e.removeEventListener("change",be),e.removeEventListener("blur",Ae),e.removeEventListener("keydown",it),e.form?.removeEventListener("submit",Je),document.removeEventListener("mousedown",lt,!0),window.removeEventListener("resize",ue),window.removeEventListener("scroll",ue,!0),e.style.display=i,ls(e,"autocomplete",s),ls(e,"role",l),ls(e,"aria-autocomplete",c),ls(e,"aria-expanded",u),r.remove(),o.remove()}}const LE={id:nn,name:()=>m("mod.search.tagSuggest.name"),description:()=>m("mod.search.tagSuggest.desc"),sites:["exhentai","ehentai"],pages:["galleryList","favorites"],defaultEnabled:!0,mount(e){Yn&&(Yn(),Yn=null);const t=document.querySelector('input[name="f_search"]');if(!t)return;const n=AE(t,e);Yn=n,e.onCleanup(()=>{Yn===n&&(Yn=null),n()})},unmount(){Yn&&(Yn(),Yn=null)}},TE="ehx-tracker-history",Pd=25,ME=3e3,$E=`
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
`,ds={visited:()=>m("tracker.visited"),hidden:()=>m("tracker.hidden"),downloaded:()=>m("tracker.downloaded")};function Sd(){window.dispatchEvent(new CustomEvent("ehx:tracker-changed"))}function Ng(e,t){const n=[],r=vc(e.ts,De());return r&&n.push(r),e.lastPage!==void 0&&n.push(e.totalPages!==void 0?`${e.lastPage}/${e.totalPages}`:`p.${e.lastPage}`),t&&(t.category&&n.push(t.category),t.filecount&&n.push(`${t.filecount}p`),t.rating&&n.push(`${t.rating}`),t.uploader&&n.push(t.uploader)),n.join(" | ")}let yo=null;function zg(e="visited"){mr({mode:"adopted"}),Pt(TE,$E),yo?.isOpen()&&yo.close();const t={visited:0,hidden:0,downloaded:0},n={visited:0,hidden:0,downloaded:0},r={},o={};let a=null;const i=()=>{for(const u of["visited","hidden","downloaded"]){const d=r[u];d!==void 0&&(window.clearTimeout(d),delete r[u])}},s=()=>{if(!a)return;const u=a.querySelectorAll('[role="tab"]');["visited","hidden","downloaded"].forEach((p,h)=>{const x=u[h];x&&(x.textContent=`${ds[p]()} (${Wn(p)})`)})},l=u=>{const d=_("div",{className:"ehx-trh-panel"}),p=_("span",{className:"ehx-trh-count"}),h=_("div",{className:"ehx-trh-list"}),x=_("div",{className:"ehx-trh-pager"}),b=Tn({rows:4,placeholder:"gid.token:ts; | /g/12345/abcdef/ | JSON"}),f=_("div",{className:"ehx-trh-import-box",hidden:!0},[b,_("div",{className:"ehx-trh-import-actions"},[re({label:m("common.close"),variant:"ghost",size:"sm",onClick:()=>{f.hidden=!0}}),re({label:m("tracker.import"),size:"sm",onClick:()=>{const w=b.value.trim();if(!w)return;let P=0;if(w.startsWith("{")){const C=yc(w);P=C.visited+C.hidden+C.downloaded}else P=$m(u,w);_e({title:`${m("tracker.imported")}: ${P}`,variant:P>0?"success":"warning"}),b.value="",f.hidden=!0,s(),g(),Sd()}})])]);let y=!1;const k=re({label:m("tracker.clear"),variant:"outline",size:"sm",onClick:()=>{if(!y){y=!0,k.textContent=`${m("tracker.clear")}?`,k.classList.add("ehx-ui-btn--destructive"),k.classList.remove("ehx-ui-btn--outline");const P=r[u];P!==void 0&&window.clearTimeout(P),r[u]=window.setTimeout(()=>{y=!1,delete r[u],k.textContent=m("tracker.clear"),k.classList.remove("ehx-ui-btn--destructive"),k.classList.add("ehx-ui-btn--outline")},ME);return}const w=r[u];w!==void 0&&(window.clearTimeout(w),delete r[u]),y=!1,k.textContent=m("tracker.clear"),k.classList.remove("ehx-ui-btn--destructive"),k.classList.add("ehx-ui-btn--outline"),Tm(u),t[u]=0,_e({title:m("tracker.cleared"),variant:"success"}),s(),g(),Sd()}}),v=_("div",{className:"ehx-trh-toolbar"},[re({label:m("tracker.export"),variant:"outline",size:"sm",onClick:()=>{const w=Mm(u);Wt(w)?_e({title:m("common.copied"),variant:"success"}):(b.value=w,f.hidden=!1,b.focus(),b.select())}}),re({label:m("tracker.import"),variant:"outline",size:"sm",onClick:()=>{f.hidden=!f.hidden,f.hidden||b.focus()}}),k,p]),g=()=>{const w=++n[u],P=_c(u),C=P.length,A=Math.max(1,Math.ceil(C/Pd));t[u]>=A&&(t[u]=A-1);const E=t[u];if(p.textContent=String(C),h.replaceChildren(),x.replaceChildren(),C===0){h.appendChild(qb({title:m("tracker.emptyTitle"),description:m("tracker.noRecords")}));return}const L=P.slice(E*Pd,(E+1)*Pd),M=new Map,q=[];for(const{key:D,record:V}of L){const U=fc(D);if(!U)continue;const F=Zp(U.gid,U.token),B=_("img",{className:"ehx-trh-thumb",alt:"",loading:"lazy"});F?.thumb&&(B.src=F.thumb);const G=_("a",{className:"ehx-trh-title",href:`${location.origin}/g/${U.gid}/${U.token}/`,target:"_blank",rel:"noopener noreferrer",textContent:F?.title||D});F?.title_jpn&&(G.title=F.title_jpn);const J=_("div",{className:"ehx-trh-meta",textContent:Ng(V,F)}),te=re({label:m("tracker.delete"),variant:"ghost",size:"sm",onClick:()=>{Lm(u,D),s(),g(),Sd()}}),de=_("div",{className:"ehx-trh-row"},[B,_("div",{className:"ehx-trh-info"},[G,J]),te]);h.appendChild(de),M.set(D,{thumb:B,title:G,meta:J,record:V}),F||q.push({gid:U.gid,token:U.token})}A>1&&x.append(re({label:m("ap.prev"),variant:"outline",size:"sm",disabled:E===0,onClick:()=>{t[u]=Math.max(0,E-1),g()}}),_("span",{textContent:`${E+1} / ${A}`}),re({label:m("ap.next"),variant:"outline",size:"sm",disabled:E>=A-1,onClick:()=>{t[u]=Math.min(A-1,E+1),g()}})),q.length>0&&xi(q).then(D=>{if(w===n[u]&&yo?.isOpen())for(const[V,U]of D){const F=M.get(V);F&&(U.thumb&&(F.thumb.src=U.thumb),U.title&&(F.title.textContent=U.title),U.title_jpn&&(F.title.title=U.title_jpn),F.meta.textContent=Ng(F.record,U))}}).catch(()=>{})};return o[u]=g,d.append(v,f,h,x),g(),d};a=yb({value:e,ariaLabel:m("tracker.history"),items:[{value:"visited",label:`${ds.visited()} (${Wn("visited")})`,content:()=>l("visited")},{value:"hidden",label:`${ds.hidden()} (${Wn("hidden")})`,content:()=>l("hidden")},{value:"downloaded",label:`${ds.downloaded()} (${Wn("downloaded")})`,content:()=>l("downloaded")}],onChange:u=>{o[u]?.()}});const c=Mn({title:m("tracker.history"),size:"lg",content:[a],onClose:()=>{i(),yo===c&&(yo=null)}});yo=c,c.open()}const NE="ehx-tracker-kit",Ig="ehx-tracker-page-styles",zE=180,IE=450,RE=5,Rg=1800,us=12,DE=`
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
`,OE=`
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
`,BE=/(\d+)\s*pages?/i;function Cd(e){const t=yt(e);if(t)return t.key;try{const n=new URL(e,location.origin),r=n.searchParams.get("gid"),o=n.searchParams.get("t")??n.searchParams.get("token");if(r&&o){const a=Number.parseInt(r,10);if(Number.isFinite(a)&&a>0&&/^[a-f0-9]+$/i.test(o))return`${a}.${o.toLowerCase()}`}}catch{}return null}function ps(e=document){const t=[],n=e.querySelectorAll(".itg");for(const r of n)if(r.matches("div.itg.gld"))for(const o of r.querySelectorAll(":scope > div.gl1t"))t.push(o);else if(r.matches("table.itg.gltm")||r.matches("table.itg.gltc")||r.matches("table.itg.glte"))for(const o of r.querySelectorAll("tr"))o.querySelector("th")||t.push(o);return t}function La(e){return e.querySelector('.glname a[href*="/g/"]')??e.querySelector('.gl3m a[href*="/g/"]')??e.querySelector('.gl3e a[href*="/g/"]')??e.querySelector('a[href*="/g/"]')}function qE(e,t){return e.querySelector(".gl3e")??e.querySelector(".gl5t")??e.querySelector(".gl4t")??e.querySelector(".gl3m")??e.querySelector(".glname")??e.querySelector(".gl2e")??t.parentElement??e}function HE(e,t){const r=(e.querySelector(".glink")?.textContent??La(e)?.textContent??"").trim(),a=(e.querySelector('.gl4m a, .gl5c a, .gl4c a, .gl3e a[href*="/uploader/"], a[href*="/uploader/"]')?.textContent??"").trim(),i=[],s=e.querySelectorAll(".gt, .gtl, .gtw");for(const p of s){const h=p.getAttribute("title");h&&h.includes(":")?i.push(h.trim()):p.textContent&&i.push(p.textContent.trim())}let l=0;const c=e.querySelectorAll(".gl3t, .gl5t, .gl4c, .gl5e, .gl3e, .gl4m, td");for(const p of c){const h=BE.exec(p.textContent??"");if(h&&h[1]){const x=Number.parseInt(h[1],10);if(Number.isFinite(x)&&x>0){l=x;break}}}const u=e.querySelector(".ir"),d=u?Jp(u.style.backgroundPosition||""):null;return{key:t,title:r,uploader:a,tags:i,pages:l,rating:d,isVisited:xc(t),isHidden:aa(t)}}function UE(e){const t=new Map;for(const n of e){const r=n.indexOf(":"),o=r>=0?n.slice(0,r):"misc",a=r>=0?n.slice(r+1):n;let i=t.get(o);i||(i=[],t.set(o,i)),i.push(a)}return Array.from(t.entries())}let Xn=null,Ed=null;function Dg(){Ed?.()}function FE(){mr({mode:"adopted"}),Pt(NE,DE);let e=document.getElementById(Ig);e||(e=_("style",{id:Ig,textContent:OE}),(document.head??document.documentElement).appendChild(e));const t=document.querySelector(".itg"),n=_("strong",{textContent:String(Wn("visited"))}),r=_("strong",{textContent:String(Wn("hidden"))}),o=_("strong",{textContent:"0"});let a=0,i=!1,s=null,l=null,c=null,u=null,d=0,p=0,h=0;const x=new Set,b=re({label:"",size:"sm",variant:"outline",onClick:()=>{const R=Ct();Qi({hideVisited:!R.hideVisited}),U()}}),f=re({label:"",size:"sm",variant:"outline",onClick:()=>{const R=Ct();Qi({showHidden:!R.showHidden}),U()}}),y=re({label:"",size:"sm",variant:"outline",onClick:()=>{const R=Ct();Qi({filtersEnabled:!R.filtersEnabled}),U()}}),k=re({label:m("tracker.history"),size:"sm",variant:"outline",onClick:()=>zg("visited")});let v=!1;const g=new Set;let w=null;const P=re({label:m("tracker.selectMode"),size:"sm",variant:"outline",onClick:()=>{v=!v,v||(g.clear(),w=null),U()}}),C=re({label:m("tracker.openSelected"),size:"sm",variant:"default",onClick:()=>{if(ft()){_e({title:m("antiban.toast"),variant:"destructive"});return}const R=[];for(const j of ps()){const ne=j.dataset.ehxKey;if(!ne||!g.has(ne))continue;const ce=La(j);ce&&R.push({key:ne,href:ce.href,card:j})}R.length!==0&&(_e({title:`${m("tracker.batchOpened")}: ${R.length}`,variant:"success"}),R.forEach((j,ne)=>{const ce=ne===0?0:Math.floor(Math.random()*350),ie=window.setTimeout(()=>{x.delete(ie),!ft()&&(Cr(j.key),window.open(j.href,"_blank","noopener,noreferrer"),D(j.card,Ct()),V(Ct()))},ne*Rg+ce);x.add(ie)}),g.clear(),w=null,v=!1,U())}});C.hidden=!0;const A=re({label:m("tracker.hideSelected"),size:"sm",variant:"outline",onClick:()=>{for(const R of g)aa(R)||bc(R);g.clear(),w=null,v=!1,U()}});A.hidden=!0;const E=re({label:m("tracker.batchOpen"),size:"sm",variant:"secondary",onClick:()=>F()});E.title="Open first 5 unvisited galleries on this page";const L=Po([_("div",{className:"ehx-tr-stats"},[_("span",{className:"ehx-tr-stat"},[`${m("tracker.visited")}: `,n]),_("span",{className:"ehx-tr-stat"},[`${m("tracker.hidden")}: `,r]),_("span",{className:"ehx-tr-stat"},[`${m("tracker.hiddenCount")}: `,o])]),_("div",{className:"ehx-tr-actions"},[b,f,y,k,P,C,A,E])],{theme:"dark",className:"ehx-tr-bar"});t&&(document.querySelectorAll(".ehx-tr-bar").forEach(R=>R.remove()),t.insertAdjacentElement("beforebegin",L));const M=_("div",{className:"ehx-tr-preview",hidden:!0});Yt().appendChild(M);const q=R=>{L.hidden=!R.showBar,n.textContent=String(Wn("visited")),r.textContent=String(Wn("hidden")),o.textContent=String(a),b.textContent=R.hideVisited?m("tracker.showVisited"):m("tracker.hideVisited"),f.textContent=R.showHidden?m("tracker.hideHidden"):m("tracker.showHidden"),y.textContent=R.filtersEnabled?m("tracker.filtersOn"):m("tracker.filtersOff"),P.textContent=m(v?"common.close":"tracker.selectMode");const j=g.size;C.hidden=!v||j===0,A.hidden=!v||j===0,C.textContent=`${m("tracker.openSelected")} (${j})`,A.textContent=`${m("tracker.hideSelected")} (${j})`,E.hidden=v},D=(R,j)=>{const ne=La(R);if(!ne)return!1;const ce=yt(ne.href);if(!ce)return!1;const ie=ce.key;R.dataset.ehxTracked="1",R.dataset.ehxKey=ie;let oe=R.querySelector(":scope .ehx-tr-meta");if(!oe){const Se=_("span",{className:"ehx-tr-badge ehx-tr-badge--visited",hidden:!0}),Q=_("span",{className:"ehx-tr-badge ehx-tr-badge--down",textContent:"DL",hidden:!0}),le=_("button",{type:"button",className:"ehx-tr-hide-btn",onClick:Pe=>{Pe.preventDefault(),Pe.stopPropagation(),bc(ie);const Te=Ct();D(R,Te),V(Te)}});le.innerHTML=`<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
        <g class="ehx-eye"><path d="M2 12Q6 4.5 12 4.5T22 12Q18 19.5 12 19.5T2 12Z"/><circle cx="12" cy="12" r="3.2"/></g>
        <g class="ehx-eye-off"><path d="M3 3l18 18M9.5 5Q17 3 22 12l-2.5 3.5M6 6.5Q3.5 9 2 12q5 9 14.5 6.5M9.7 9.7a3.25 3.25 0 0 0 4.6 4.6"/></g>
      </svg>`;const ye=document.createElement("input");ye.type="checkbox",ye.setAttribute("aria-label",m("tracker.selectMode")+" · "+(R.querySelector(".glink")?.textContent?.trim()||ie)),ye.className="ehx-tr-sel-cb",ye.dataset.ehxKey=ie,ye.hidden=!v,ye.addEventListener("click",Pe=>{if(Pe.stopPropagation(),Pe.shiftKey&&w&&w!==ie){const Te=Array.from(document.querySelectorAll(".ehx-tr-sel-cb")).filter(Ce=>!Ce.hidden&&Ce.offsetParent!==null),Ue=Te.findIndex(Ce=>Ce.dataset.ehxKey===w),Ze=Te.findIndex(Ce=>Ce.dataset.ehxKey===ie);if(Ue>=0&&Ze>=0){const[Ce,Fe]=Ue<Ze?[Ue,Ze]:[Ze,Ue],je=ye.checked;for(let Ye=Ce;Ye<=Fe;Ye+=1){const gt=Te[Ye];if(!gt)continue;gt.checked=je;const rt=gt.dataset.ehxKey;rt&&(je?g.add(rt):g.delete(rt))}q(Ct())}}w=ie}),ye.addEventListener("change",()=>{ye.checked?g.add(ie):g.delete(ie),q(Ct())}),oe=_("span",{className:"ehx-tr-meta"},[ye,Se,Q]),qE(R,ne).appendChild(oe),((R.matches(".gl1t")?R:R.querySelector(":scope > .gl2e"))??oe).appendChild(le)}const be=oe.querySelector(".ehx-tr-sel-cb");be&&(be.hidden=!v,be.checked=g.has(ie));const he=oe.querySelector(".ehx-tr-badge--visited"),Ae=oe.querySelector(".ehx-tr-badge--down"),ve=R.querySelector(".ehx-tr-hide-btn"),Ve=Ii(ie),Je=Ve!==null,it=Am(ie),lt=aa(ie);he&&(he.hidden=!Je,Je&&(he.textContent=j.showRelativeTime&&vc(Ve.ts,De())||m("tracker.visited"))),Ae&&(Ae.hidden=!it),ve&&(ve.title=m(lt?"tracker.unhide":"tracker.hide"),ve.setAttribute("aria-label",ve.title),ve.setAttribute("aria-pressed",String(lt)));const ue=HE(R,ie),fe=rS(ue,j);return R.dataset.ehxFilterReason=fe??"",R.classList.toggle("ehx-tr-visited",Je),R.classList.toggle("ehx-tr-down",it),fe!==null?(R.classList.toggle("ehx-tr-soft",j.softHide),R.classList.toggle("ehx-tr-hard",!j.softHide),!0):(R.classList.remove("ehx-tr-soft","ehx-tr-hard"),!1)},V=R=>{let j=0;for(const ne of ps())ne.dataset.ehxFilterReason&&(j+=1);a=j,q(R)},U=()=>{if(!i){i=!0;try{const R=Ct();let j=0;for(const ne of ps())D(ne,R)&&(j+=1);a=j,q(R)}finally{i=!1}}};Ed=U;const F=()=>{if(ft()){_e({title:m("antiban.toast"),variant:"destructive"});return}const R=Ct(),j=[];for(const ne of ps()){if(ne.classList.contains("ehx-tr-soft")||ne.classList.contains("ehx-tr-hard"))continue;const ce=La(ne);if(!ce)continue;const ie=yt(ce.href);if(!(!ie||xc(ie.key)||aa(ie.key))&&(j.push({key:ie.key,href:ce.href,card:ne}),j.length>=RE))break}if(j.length===0){_e({title:m("tracker.noRecords"),variant:"warning"});return}_e({title:`${m("tracker.batchOpened")}: ${j.length}`,variant:"success"}),j.forEach((ne,ce)=>{const ie=ce===0?0:Math.floor(Math.random()*350),oe=window.setTimeout(()=>{if(x.delete(oe),ft()){for(const be of x)window.clearTimeout(be);x.clear(),_e({title:m("antiban.toast"),variant:"destructive"});return}Cr(ne.key),window.open(ne.href,"_blank","noopener,noreferrer"),D(ne.card,Ct()),V(Ct())},ce*Rg+ie);x.add(oe)}),q(R)},B=(R,j)=>{const ne=window.innerWidth,ce=window.innerHeight,ie=M.getBoundingClientRect(),oe=ie.width||360,be=ie.height||200;let he=R+16;he+oe+us>ne&&(he=Math.max(us,R-oe-16));let Ae=j+16;Ae+be+us>ce&&(Ae=Math.max(us,j-be-16)),M.style.left=`${Math.round(he)}px`,M.style.top=`${Math.round(Ae)}px`},G=()=>{l!==null&&(window.clearTimeout(l),l=null),c=null,u=null,d+=1,M.hidden=!0},J=R=>{const j=[];R.category&&j.push(R.category),R.filecount&&j.push(`${R.filecount}p`),R.rating&&j.push(`rating ${R.rating}`),R.uploader&&j.push(R.uploader);const ce=UE(R.tags??[]).map(([ie,oe])=>_("div",{className:"ehx-tr-pv-group"},[_("span",{className:"ehx-tr-pv-ns",textContent:ie}),_("div",{className:"ehx-tr-pv-tags"},oe.map(be=>_("span",{className:`ehx-tr-pv-tag ehx-tr-pv-tag--${ie}`,textContent:be})))]));M.replaceChildren(_("div",{className:"ehx-tr-pv-title",textContent:R.title||""}),R.title_jpn&&R.title_jpn!==R.title?_("div",{className:"ehx-tr-pv-jp",textContent:R.title_jpn}):"",_("div",{className:"ehx-tr-pv-meta",textContent:j.join(" | ")}),_("div",{className:"ehx-tr-pv-groups"},ce)),M.hidden=!1,B(p,h)},te=R=>{if(!Ct().tagPreviewOnHover)return;const j=R.target;if(!(j instanceof Element))return;const ne=j.closest('[data-ehx-tracked="1"]');if(!ne||ne.closest("table.itg.glte")||ne===c)return;const ce=ne.dataset.ehxKey,ie=La(ne);if(!ce||!ie)return;const oe=yt(ie.href);if(!oe)return;G(),c=ne,u=ce,p=R.clientX,h=R.clientY;const be=++d;l=window.setTimeout(()=>{if(l=null,u!==ce||be!==d)return;const he=Zp(oe.gid,oe.token);if(he){J(he);return}ft()||xi([{gid:oe.gid,token:oe.token}]).then(Ae=>{if(u!==ce||be!==d)return;const ve=Ae.get(ce);ve&&J(ve)}).catch(()=>{})},IE)},de=R=>{p=R.clientX,h=R.clientY,M.hidden||B(R.clientX,R.clientY)},S=R=>{if(!c)return;const j=R.relatedTarget;j instanceof Node&&c.contains(j)||G()},z=R=>{R.key==="Escape"&&!M.hidden&&G()},N=R=>{if(R.type==="auxclick"&&R.button!==1)return;const j=R.target;if(!(j instanceof Element)||j.closest(".ehx-tr-hide-btn"))return;const ne=j.closest('a[href*="/g/"]');if(!ne)return;const ce=yt(ne.href);if(!ce)return;Cr(ce.key);const ie=ne.closest('[data-ehx-tracked="1"]'),oe=Ct();ie&&D(ie,oe),V(oe)},W=()=>{s!==null&&window.clearTimeout(s),s=window.setTimeout(()=>{s=null,U()},zE)},$=t?.parentElement??document.querySelector(".ido")??document.body,se=new MutationObserver(R=>{if(i)return;let j=!1;for(const ne of R)if(!(ne.type!=="childList"||ne.addedNodes.length===0)){for(const ce of ne.addedNodes)if(ce instanceof Element){if(ce.classList.contains("ehx-tr-meta")||ce.classList.contains("ehx-tr-bar"))continue;if(ce.matches(".itg, tr, .gl1t")||ce.querySelector('.itg, a[href*="/g/"]')){j=!0;break}}if(j)break}j&&W()});return $&&se.observe($,{childList:!0,subtree:!0}),document.addEventListener("click",N,!0),document.addEventListener("auxclick",N,!0),document.addEventListener("pointerover",te,!0),document.addEventListener("pointermove",de,{passive:!0}),document.addEventListener("pointerout",S,!0),window.addEventListener("scroll",G,{passive:!0}),window.addEventListener("keydown",z),window.addEventListener("ehx:page-appended",W),window.addEventListener("ehx:tracker-changed",U),U(),()=>{G(),se.disconnect(),s!==null&&(window.clearTimeout(s),s=null);for(const R of x)window.clearTimeout(R);x.clear(),document.removeEventListener("click",N,!0),document.removeEventListener("auxclick",N,!0),document.removeEventListener("pointerover",te,!0),document.removeEventListener("pointermove",de),document.removeEventListener("pointerout",S,!0),window.removeEventListener("scroll",G),window.removeEventListener("keydown",z),window.removeEventListener("ehx:page-appended",W),window.removeEventListener("ehx:tracker-changed",U),L.remove(),M.remove(),e?.remove();for(const R of document.querySelectorAll('[data-ehx-tracked="1"]'))R.removeAttribute("data-ehx-tracked"),R.removeAttribute("data-ehx-key"),R.removeAttribute("data-ehx-filter-reason"),R.classList.remove("ehx-tr-soft","ehx-tr-hard","ehx-tr-visited","ehx-tr-down");for(const R of document.querySelectorAll(".ehx-tr-meta,.ehx-tr-hide-btn"))R.remove();Ed=null}}function jE(){const e=r=>{if(r instanceof Element){const o=r.closest("a[href]");if(o){const i=Cd(o.href);if(i)return i}const a=r.closest("form[action]");if(a){const i=Cd(a.action);if(i)return i}}return Cd(location.href)},t=r=>{const o=r.target;if(!(o instanceof Element))return;const a=!!o.closest('a[href*="gettorrent"], a[href*=".torrent"], a[href*="magnet:"]'),i=!!o.closest('input[type="submit"], button[type="submit"], a[href*="hath"], a[href*="start="]');if(!a&&!i)return;const s=e(o);s&&ro(s)},n=r=>{const o=e(r.target);o&&ro(o)};return document.addEventListener("click",t,!0),document.addEventListener("submit",n,!0),()=>{document.removeEventListener("click",t,!0),document.removeEventListener("submit",n,!0)}}const WE={id:"gallery.tracker",name:()=>m("mod.gallery.tracker.name"),description:()=>m("mod.gallery.tracker.desc"),sites:["exhentai","ehentai"],pages:"any",defaultEnabled:!0,mount(e){Xn&&(Xn(),Xn=null),Promise.resolve().then(()=>jk).then(({hydrateTrackerFromIdb:o})=>o().then(a=>{a&&window.dispatchEvent(new CustomEvent("ehx:tracker-changed"))}));let t=null;const n=location.pathname.includes("/archiver.php"),r=e.page==="torrents"||location.pathname.includes("/gallerytorrents.php");if(e.page==="galleryDetail"){const o=yt(location.href);o&&!document.querySelector('body > div > p > a[href*="nw=session"]')&&Cr(o.key)}else r||n?t=jE():Dd(e.page)&&(t=FE());if(e.page==="favorites"){const o=document.getElementById("favform");if(o){let a=null;const i=s=>{const l=s.target;if(l instanceof HTMLInputElement&&!(l.type!=="checkbox"||l.name!=="modifygids[]")){if(s.shiftKey&&a&&a!==l){const c=Array.from(o.querySelectorAll('input[type="checkbox"][name="modifygids[]"]')),u=c.indexOf(a),d=c.indexOf(l);if(u>=0&&d>=0){const[p,h]=u<d?[u,d]:[d,u],x=l.checked;for(let b=p;b<=h;b+=1){const f=c[b];f&&(f.checked=x)}}}a=l}};o.addEventListener("click",i),e.onCleanup(()=>o.removeEventListener("click",i))}}t&&(Xn=t,e.onCleanup(()=>{Xn===t&&(t(),Xn=null)}))},unmount(){Xn&&(Xn(),Xn=null)}};function mA(e){return e}let hr=null,vn=null,Ta=null,Ma=null,$a=null,Na=null,Ad=!1;const Og="hiddenModules";function KE(){const e=Nt("settings",Og,[]);return new Set(Array.isArray(e)?e.filter(t=>typeof t=="string"):[])}function VE(e){Dt("settings",Og,Array.from(e))}function GE(){const e=document.createElement("input");e.type="file",e.hidden=!0,e.accept=".json,application/json";const t=re({label:m("backup.download"),variant:"outline",size:"sm",onClick:()=>{try{const r=URL.createObjectURL(new Blob([oS()],{type:"application/json"})),o=document.createElement("a");o.download="ExDeck-settings-"+new Date().toISOString().slice(0,10)+".json",o.href=r,o.click(),setTimeout(()=>URL.revokeObjectURL(r),3e4)}catch{_e({title:m("backup.exportError"),variant:"destructive"})}}}),n=re({label:m("backup.choose"),variant:"outline",size:"sm",onClick:()=>e.click()});return e.addEventListener("change",async()=>{const r=e.files?.[0];if(e.value="",!!r){n.disabled=!0;try{if(r.size>od)throw new Error("size");const o=await r.text(),a=ld(o);if(!e.isConnected||!window.confirm([m("backup.confirm"),m("ts.bookmarksManage")+" · "+a.bookmarks.length,m("antiban.profile")+" · "+a.profile,m("backup.warning")].join(`

`)))return;try{aS(o),location.reload()}catch{_e({title:m("backup.restoreError"),variant:"destructive"})}}catch{_e({title:m("backup.invalid"),variant:"destructive"})}finally{n.disabled=!1}}}),at({title:m("backup.title"),content:[_("div",{className:"ehx-hub-stack"},[_("p",{className:"ehx-hub-muted",textContent:m("backup.hint")}),_("div",{className:"ehx-hub-mod-right"},[t,n,e])])]})}function YE(e){const t=KE(),n=hn({text:"",variant:"outline"}),r=()=>{n.textContent=`${m("settings.modules.hiddenCount")}: ${t.size}`,n.hidden=t.size===0};r();const o=_("div",{className:"ehx-hub-mod-hint-bar"},[_("span",{textContent:m("settings.modules.ctrlHint")}),n]),a=ll().map(f=>{let y=t.has(f.id);const k=hn({text:m("settings.modules.hidden"),variant:"outline"});k.hidden=!y;const v=hn({text:f.locked?m("settings.modules.locked"):f.enabled?m("settings.modules.active"):m("settings.modules.off"),variant:f.locked?"secondary":f.enabled?"success":"outline"}),g=Qe({checked:f.enabled,disabled:f.locked,onChange:A=>{ip(f.id,A)}});let w,P;const C=()=>{y=!y,y?t.add(f.id):t.delete(f.id),VE(t),w.dataset.hidden=y?"1":"0",k.hidden=!y,P.textContent=m(y?"settings.modules.show":"settings.modules.hide"),r()};return P=re({label:m(y?"settings.modules.show":"settings.modules.hide"),variant:"outline",size:"sm",className:"ehx-hub-mod-hide-btn",onClick:A=>{A.stopPropagation(),C()}}),w=_("div",{className:"ehx-hub-mod-row",dataset:{hidden:y?"1":"0"},onClick:A=>{A.ctrlKey&&!A.target?.closest("button, input, label")&&(A.preventDefault(),C())}},[_("div",{className:"ehx-hub-mod-info"},[_("div",{className:"ehx-hub-mod-name",textContent:f.name}),f.description?_("div",{className:"ehx-hub-mod-desc",textContent:f.description}):null]),_("div",{className:"ehx-hub-mod-right"},[k,v,P,g])]),w}),i=at({title:m("settings.tab.modules"),content:[o,...a]}),s=At({value:al(),options:[{value:"auto",label:m("common.lang.auto")},{value:"ru",label:m("common.lang.ru")},{value:"en",label:m("common.lang.en")}],onChange:f=>{I_(f)}}),l=At({value:Qc(),options:["br","bl","tr","tl"].map(f=>({value:f,label:m(`settings.dockPos.${f}`)})),onChange:f=>{FP(f),Ug()?.rerender()}}),c=re({label:m("settings.updates.check"),variant:"outline",size:"sm",onClick:async()=>{c.disabled=!0;try{const f=await hl(!0);f?.hasUpdate?_e({title:`${m("common.updateAvailable")}: v${f.latestVersion}`,variant:"success"}):_e(f?{title:`${m("common.upToDate")}: v${f.currentVersion}`,variant:"success"}:{title:m("common.updateFailed"),variant:"destructive"})}finally{c.disabled=!1}}}),u=at({title:m("settings.general"),content:[_("div",{className:"ehx-hub-stack"},[ke({label:m("common.language"),control:s}),ke({label:m("settings.dockPos"),control:l}),_("div",{className:"ehx-hub-mod-right"},[c])])]}),d=hn({text:m("antiban.ok"),variant:"success"}),p=re({label:m("antiban.reset"),variant:"outline",size:"sm",onClick:()=>{bv(),h()}}),h=()=>{const f=Io();if(f>0){const y=Math.max(1,Math.ceil(f/1e3));d.textContent=`${m("antiban.cooldown")} ${y}s`,d.className="ehx-ui-badge ehx-ui-badge--destructive",p.hidden=!1}else d.textContent=m("antiban.ok"),d.className="ehx-ui-badge ehx-ui-badge--success",p.hidden=!0};e.updateAntibanStatus=h,h();const x=At({value:zo(),options:["safe","balanced","fast"].map(f=>({value:f,label:m(`antiban.profile.${f}`)})),onChange:f=>{pv(f)}}),b=at({title:m("antiban.title"),content:[_("div",{className:"ehx-hub-stack"},[ke({label:m("antiban.profile"),control:x}),ke({label:m("antiban.status"),control:_("div",{className:"ehx-hub-mod-right"},[d,p])})])]});return _("div",{className:"ehx-hub-stack"},[u,GE(),b,i])}function XE(){const e=De()==="ru",t=ot({ariaLabel:"qBittorrent",placeholder:"http://127.0.0.1:8080",autocomplete:"off"}),n=ot({ariaLabel:"LANraragi",placeholder:"http://127.0.0.1:3000",autocomplete:"off"});t.value=ai("qb"),n.value=ai("lrr");const r=_("small");r.setAttribute("role","status");const o=re({label:e?"Сохранить":"Save",size:"sm",onClick:()=>{try{const a=[ml(t.value),ml(n.value)];vt("clients.qb",a[0]),vt("clients.lrr",a[1]),r.textContent=e?"Сохранено":"Saved"}catch{r.textContent=e?"Нужен HTTPS или локальный HTTP без пути, пароля и параметров":"Use HTTPS or loopback HTTP without a path, credentials or parameters"}}});return at({title:"qBittorrent · LANraragi",content:[_("p",{className:"ehx-hub-muted",textContent:e?"Введите адрес доверенного сервера и войдите в него в браузере. В Torrents можно отправить magnet на паузе, в поиске по названию — найти архив. Очистите адрес для отключения.":"Enter a trusted server address and sign in through your browser. Send a stopped magnet from Torrents or search archives from Find by title. Clear an address to disable."}),_("strong",{textContent:"qBittorrent Web UI"}),t,_("strong",{textContent:"LANraragi"}),n,o,r]})}function JE(){const e=De()==="ru",t=e?"Поиск по другим каталогам":"Search other catalogues",n=Tn({rows:3,placeholder:"https://example.org/search?q={q}"});n.setAttribute("aria-label",t),n.value=Nt("ui.shadcn","catalogues","");const r=_("small");r.setAttribute("role","status");const o=re({label:e?"Сохранить":"Save",size:"sm",onClick:()=>{try{cp(n.value),Dt("ui.shadcn","catalogues",n.value.trim()),r.textContent=e?"Сохранено":"Saved"}catch{r.textContent=e?"Нужен HTTPS-адрес с параметром вида ?q={q}":"Use an HTTPS address with a parameter like ?q={q}"}}});return at({title:t,content:[_("p",{className:"ehx-hub-muted",textContent:e?"До 10 ссылок, каждая с новой строки. Вместо названия укажите {q}. Ссылки хранятся локально и не входят в резервную копию.":"Up to 10 links, one per line. Use {q} for the title. Links stay local and are excluded from backups."}),n,o,r]})}function ZE(){const e=Kc(),t=p=>At({value:e[p],options:ba.map(h=>({value:h,label:m(`settings.navMode.${h}`)})),onChange:h=>{Xi({[p]:h})}}),n=_("div",{className:"ehx-hub-grid"}),r=new Map,o=p=>{for(const[h,x]of r)x.dataset.active=h===p?"1":"0"};for(const p of Wi){const h=_f[p],x=jb({bg:h.bg,surface:h.surface,accent:h.accent}),b=_("button",{type:"button",className:"ehx-hub-swatch-btn",dataset:{active:p===e.preset?"1":"0"},onClick:()=>{const f=Xi({preset:p});o(f.preset)}},[x,_("span",{textContent:h.label})]);r.set(p,b),n.appendChild(b)}const a=_("div",{className:"ehx-hub-swatches"}),i=new Map,s=p=>{for(const[h,x]of i)x.dataset.active=h===p?"1":"0"};for(const p of Hc){const h=p==="theme"?"linear-gradient(135deg,#3b82f6,#f43f5e)":p==="zinc"?"#a1a1aa":vf[p],x=_("button",{type:"button",className:"ehx-hub-swatch-btn",dataset:{active:p===e.accent?"1":"0"},onClick:()=>{const b=Xi({accent:p});s(b.accent)}},[_("span",{className:"ehx-hub-dot",style:{background:h}}),_("span",{textContent:m(`settings.accent.${p}`)})]);i.set(p,x),a.appendChild(x)}const l=At({value:e.radius,options:Uc.map(p=>({value:p,label:m(`settings.radius.${p}`)})),onChange:p=>{Xi({radius:p})}}),c=_("div",{className:"ehx-hub-example"},[_("span",{className:"ehx-hub-example-k",textContent:m("settings.example")}),_("div",{className:"ehx-hub-preview"},[_("span",{className:"ehx-hub-label",textContent:m("settings.preview.title")}),hn({text:m("settings.preview.tag"),variant:"secondary"}),hn({text:"female:mind control",variant:"default"}),re({label:m("settings.preview.btn"),size:"sm",variant:"default"})])]),u="https://github.com/bropines/ExDeck/releases/latest/download/ehx-preload.user.css",d=at({title:m("stylus.title"),content:[_("div",{className:"ehx-hub-stack"},[_("p",{className:"ehx-hub-muted",textContent:m("stylus.desc")}),_("div",{className:"ehx-hub-mod-right"},[re({label:m("stylus.install"),href:u,target:"_blank",size:"sm",variant:"default"}),re({label:m("stylus.copyUrl"),size:"sm",variant:"outline",onClick:()=>{Wt(u),_e({title:m("common.copied"),variant:"success"})}})])])]});return _("div",{className:"ehx-hub-stack"},[at({title:m("settings.shadcn.preset"),content:[n]}),at({title:m("settings.shadcn.accent"),content:[_("div",{className:"ehx-hub-stack"},[a,ke({label:m("settings.shadcn.radius"),control:l}),ke({label:m("settings.shadcn.navMode"),control:t("navMode")}),ke({label:m("settings.shadcn.mobileNavMode"),control:t("mobileNavMode")}),c])]}),JE(),XE(),d])}function QE(){const e=re({label:`${m("shell.clearCache")} (${v2()})`,variant:"outline",size:"sm",onClick:()=>{y2(),e.textContent=`${m("shell.clearCache")} (0)`,_e({title:m("shell.cacheCleared"),variant:"success"})}});return _("div",{className:"ehx-hub-stack"},[at({title:m("mod.app.shell.name"),content:[_("div",{className:"ehx-hub-stack"},[_("p",{className:"ehx-hub-muted",textContent:m("mod.app.shell.desc")}),_("div",{className:"ehx-hub-mod-right"},[e])])]})])}function eA(){const e=Ft(),t=Qe({checked:e.showChips,onChange:g=>{Lc({showChips:g}),EE()}}),n=At({value:String(e.cacheTtlDays),options:[{value:"1",label:"1d"},{value:"7",label:"7d"},{value:"30",label:"30d"}],onChange:g=>{Lc({cacheTtlDays:Number(g)||1})}}),r=re({label:`${m("ts.clearCache")} (${Xm()})`,variant:"outline",size:"sm",onClick:()=>{R2(),r.textContent=`${m("ts.clearCache")} (0)`,_e({title:m("ts.cacheCleared"),variant:"success"})}}),o=re({label:"Purge expired",variant:"outline",size:"sm",onClick:()=>{const g=D2();r.textContent=`${m("ts.clearCache")} (${Xm()})`,_e({title:`Purged: ${g}`,variant:"success"})}}),a=De()==="ru",i="#818cf8",s=_("div",{className:"ehx-color-grid"}),l=ot({ariaLabel:a?"Пространство имён тегов":"Tag namespace",placeholder:a?"Имя категории тегов":"New namespace",autocomplete:"off"});l.spellcheck=!1;const c=_("small",{className:"ehx-color-error"});c.setAttribute("role","status");const u=g=>{Lc({colors:g}),f()},d=(g,w)=>{const P=Object.hasOwn(or,g),C=sS(g,w,or[g]??i,E=>{const L=Ft().colors;u({...L,[g]:E})}),A=_("div",{className:"ehx-color-item"},[C.trigger]);if(!P){const E=(a?"Удалить ":"Remove ")+g;A.append(re({label:"×",title:E,ariaLabel:E,size:"sm",variant:"ghost",onClick:()=>{const L={...Ft().colors};delete L[g],u(L),A.remove(),l.focus()}}))}return s.append(A),C.trigger};for(const[g,w]of Object.entries({...or,...e.colors}))d(g,w);const p=()=>{const g=Bo(l.value),w=Ft().colors;if(!g||Object.hasOwn(w,g)||Object.hasOwn(or,g)){c.textContent=g?a?"Такая категория уже есть.":"This namespace already exists.":a?"Начните с латинской буквы. Допустимы цифры, дефис и подчёркивание, до 48 знаков. Служебные имена заняты.":"Start with a letter. Use a–z, 0–9, - or _ (max 48). Reserved names are unavailable.",l.setAttribute("aria-invalid","true"),l.focus();return}u({...w,[g]:i}),l.value="",c.textContent="",l.removeAttribute("aria-invalid");const P=d(g,i);P.focus(),P.click()};l.addEventListener("input",()=>{c.textContent="",l.removeAttribute("aria-invalid")}),l.addEventListener("keydown",g=>{g.key==="Enter"&&!g.isComposing&&(g.preventDefault(),p())});const h=re({label:a?"Добавить":"Add",size:"sm",onClick:p}),x=re({label:a?"Сбросить цвета":"Reset colors",variant:"outline",size:"sm",onClick:()=>{u({}),s.replaceChildren();for(const[g,w]of Object.entries(or))d(g,w)}}),b=_("div",{className:"ehx-hub-bm-list"}),f=()=>{b.textContent="";const g=En();if(g.length===0){b.appendChild(_("p",{className:"ehx-hub-muted",textContent:m("ts.noBookmarks")}));return}const w={...or,...Ft().colors};let P=-1;for(const[C,A]of g.entries()){const E=Zm(A)+(A.ns?`${A.ns}:${A.tn}`:A.tn),L=(U,F)=>{H2(U,F),f();const B=b.children[F],G=F<U?"prev":"next";(B?.querySelector(`[data-move="${G}"]:enabled`)??B?.querySelector("[data-move]:enabled"))?.focus()},M=U=>{const F=C+U,B=U<0?m("ts.moveEarlier"):m("ts.moveLater");return _("button",{type:"button",className:"ehx-hub-bm-del",title:B,ariaLabel:B+" "+E,textContent:U<0?"←":"→",dataset:{move:U<0?"prev":"next"},disabled:F<0||F>=g.length,onClick:()=>L(C,F)})},q=_("button",{type:"button",className:"ehx-hub-bm-del",textContent:"×",title:m("ts.unpin"),ariaLabel:m("ts.unpin")+" "+E,onClick:()=>{zc(A.ns,A.tn),f()}}),D=_("span",{className:"ehx-hub-bm-pill"},[_("span",{textContent:E}),...g.length>1?[M(-1),M(1)]:[],q]);D.draggable=g.length>1,D.addEventListener("dragstart",U=>{U.dataTransfer&&(P=C,U.dataTransfer.effectAllowed="move",U.dataTransfer.setData("application/x-exdeck-position",String(C)),D.dataset.dragging="1")}),D.addEventListener("dragover",U=>{P<0||P===C||(U.preventDefault(),U.dataTransfer&&(U.dataTransfer.dropEffect="move"),D.dataset.drop="1")}),D.addEventListener("dragleave",U=>{U.relatedTarget instanceof Node&&D.contains(U.relatedTarget)||delete D.dataset.drop}),D.addEventListener("dragend",()=>{P=-1,delete D.dataset.dragging,b.querySelectorAll("[data-drop]").forEach(U=>U.removeAttribute("data-drop"))}),D.addEventListener("drop",U=>{P<0||P===C||(U.preventDefault(),L(P,C))});const V=Bo(A.ns);V&&w[V]&&D.style.setProperty("--bm-tint",w[V]),b.append(D)}};f();const y=Tn({placeholder:'[{"ns":"female","tn":"mind control"}]',rows:2}),k=re({label:m("tracker.import"),variant:"outline",size:"sm",onClick:()=>{const g=F2(y.value);g>0&&(y.value="",f(),_e({title:`${m("tracker.imported")}: ${g}`,variant:"success"}))}}),v=re({label:m("ts.copyBookmarks"),variant:"outline",size:"sm",onClick:()=>{Wt(U2()),_e({title:m("common.copied"),variant:"success"})}});return _("div",{className:"ehx-hub-stack"},[at({title:m("mod.search.tagSuggest.name"),content:[_("div",{className:"ehx-hub-stack"},[ke({label:m("ts.chipsToggle"),control:t}),ke({label:m("ts.cacheTtl"),control:n}),_("div",{className:"ehx-hub-mod-right"},[o,r])])]}),at({title:a?"Цвета тегов":"Tag colors",content:[_("div",{className:"ehx-hub-stack"},[s,_("div",{className:"ehx-color-add"},[l,h,x]),c])]}),at({title:m("ts.bookmarksManage"),content:[_("div",{className:"ehx-hub-stack"},[b,_("div",{className:"ehx-hub-block"},[_("span",{className:"ehx-hub-label",textContent:m("ts.importBookmarks")}),y]),_("div",{className:"ehx-hub-mod-right"},[v,k])])]})])}function tA(){const e=Ct(),t=l=>{Qi(l),Dg()},n=ot({type:"number",value:String(e.minPages),className:"ehx-hub-num",onChange:()=>t({minPages:Math.max(0,Number.parseInt(n.value,10)||0)})}),r=ot({type:"number",value:String(e.minRating),className:"ehx-hub-num",onChange:()=>t({minRating:Math.max(0,Math.min(5,Number.parseFloat(r.value)||0))})});r.setAttribute("step","0.5");const o=Tn({value:e.titleRegex,rows:2,onChange:()=>t({titleRegex:o.value})}),a=Tn({value:e.uploaderRegex,rows:2,onChange:()=>t({uploaderRegex:a.value})}),i=Tn({value:e.tagRegex,rows:2,onChange:()=>t({tagRegex:i.value})}),s=Tn({placeholder:"Paste exported JSON...",rows:2});return _("div",{className:"ehx-hub-stack"},[at({title:m("mod.gallery.tracker.name"),content:[_("div",{className:"ehx-hub-stack"},[ke({label:m("tracker.showBar"),control:Qe({checked:e.showBar,onChange:l=>t({showBar:l})})}),ke({label:m("tracker.softHide"),control:Qe({checked:e.softHide,onChange:l=>t({softHide:l})})}),ke({label:m("tracker.hideVisited"),control:Qe({checked:e.hideVisited,onChange:l=>t({hideVisited:l})})}),ke({label:m("tracker.showHidden"),control:Qe({checked:e.showHidden,onChange:l=>t({showHidden:l})})}),ke({label:m("tracker.showRelativeTime"),control:Qe({checked:e.showRelativeTime,onChange:l=>t({showRelativeTime:l})})}),ke({label:m("tracker.tagPreview"),control:Qe({checked:e.tagPreviewOnHover,onChange:l=>t({tagPreviewOnHover:l})})}),_("div",{className:"ehx-hub-mod-right"},[re({label:m("tracker.openHistory"),size:"sm",variant:"outline",onClick:()=>zg("visited")})])])]}),at({title:m("settings.tab.filters"),content:[_("div",{className:"ehx-hub-stack"},[ke({label:m("tracker.filtersEnabled"),control:Qe({checked:e.filtersEnabled,onChange:l=>t({filtersEnabled:l})})}),_("div",{className:"ehx-hub-two-col"},[ke({label:m("tracker.minPages"),control:n}),ke({label:m("tracker.minRating"),control:r})]),_("div",{className:"ehx-hub-block"},[_("span",{className:"ehx-hub-label",textContent:m("tracker.titleRegex")}),o]),_("div",{className:"ehx-hub-block"},[_("span",{className:"ehx-hub-label",textContent:m("tracker.uploaderRegex")}),a]),_("div",{className:"ehx-hub-block"},[_("span",{className:"ehx-hub-label",textContent:m("tracker.tagRegex")}),i,_("div",{className:"ehx-hub-preset-chips"},[_("span",{className:"ehx-hub-muted",textContent:m("settings.regexExamples")}),...["ai generated","chinese","sample|wip"].map(l=>_("button",{type:"button",className:"ehx-hub-preset-chip",textContent:l,onClick:()=>{const c=i.value.trim();i.value=c?`${c}
${l}`:l,i.dispatchEvent(new Event("change"))}}))])]),_("div",{className:"ehx-hub-block"},[s]),_("div",{className:"ehx-hub-mod-right"},[re({label:m("tracker.export"),size:"sm",variant:"outline",onClick:()=>{Wt(Nm()),_e({title:m("common.copied"),variant:"success"})}}),re({label:m("tracker.import"),size:"sm",variant:"outline",onClick:()=>{const l=yc(s.value),c=l.visited+l.hidden+l.downloaded;s.value="",Dg(),_e({title:`${m("tracker.imported")}: ${c}`,variant:"success"})}})])])]})])}function nA(){const e=(o,a,i)=>{const s=document.createElement("select");s.className="ehx-hub-select";for(const[l,c]of a){const u=document.createElement("option");u.value=l,u.textContent=c,s.appendChild(u)}return s.value=o,s.addEventListener("change",()=>i(s.value)),s},t=sn(),n=e(String(t.maxPages),[["0","Unlimited (0)"],["3","3 pages"],["5","5 pages"],["10","10 pages"],["20","20 pages"],["50","50 pages"]],o=>Vn({maxPages:Number.parseInt(o,10)||0})),r=e(String(t.delayMs),[["800","800 ms (Fast)"],["1500","1500 ms (Default)"],["2500","2500 ms (Safe)"],["4000","4000 ms (Ultra Safe)"]],o=>Vn({delayMs:Number.parseInt(o,10)||1500}));return _("div",{className:"ehx-hub-stack"},[at({title:m("mod.gallery.autopager.name"),content:[_("div",{className:"ehx-hub-stack"},[ke({label:m("ap.infiniteList"),control:Qe({checked:t.infiniteList,onChange:o=>Vn({infiniteList:o})})}),ke({label:m("ap.moreThumbs"),control:Qe({checked:t.moreThumbs,onChange:o=>Vn({moreThumbs:o})})}),ke({label:m("ap.commentPause"),control:Qe({checked:t.commentPauseControl,onChange:o=>Vn({commentPauseControl:o})})}),ke({label:m("ap.prefetchNext"),control:Qe({checked:t.prefetchNext,onChange:o=>Vn({prefetchNext:o})})}),ke({label:m("ap.liveUrl"),control:Qe({checked:t.liveUrlUpdate,onChange:o=>Vn({liveUrlUpdate:o})})}),_("div",{className:"ehx-hub-two-col"},[ke({label:m("ap.maxPages"),control:n}),ke({label:m("ap.delayMs"),control:r})]),ke({label:m("settings.fullWidth"),control:Qe({checked:t.fullWidth,onChange:o=>{Vn({fullWidth:o}),ns()}})}),ke({label:m("settings.adsBeGone"),control:Qe({checked:t.adsBeGone,onChange:o=>{Vn({adsBeGone:o}),ns()}})})])]})])}function rA(){const e=ga(),t=(i,s)=>ke({label:s,control:Qe({checked:!!e[i],onChange:l=>{xa({[i]:l})}})}),n=document.createElement("select");n.className="ehx-hub-select";for(const[i,s]of[["0","0 ms (Instant)"],["300","300 ms"],["600","600 ms (Default)"],["1000","1000 ms"]]){const l=document.createElement("option");l.value=i,l.textContent=s,n.appendChild(l)}n.value=String(e.hoverPreviewDelayMs),n.addEventListener("change",()=>{xa({hoverPreviewDelayMs:Number.parseInt(n.value,10)||600})});const r=ot({type:"text",value:e.commentHideUsers,placeholder:"spammer1, bot2",onChange:()=>xa({commentHideUsers:r.value})}),o=ot({type:"text",value:e.commentHideKeywords,placeholder:"promo, discord.gg",onChange:()=>xa({commentHideKeywords:o.value})}),a=_("div",{className:"ehx-hub-example"},[_("span",{className:"ehx-hub-example-k",textContent:m("settings.example")}),_("div",{className:"ehx-hub-preset-chips"},[hn({text:"Masterwork · 12.4x",variant:"success"}),hn({text:"mind control ⧉",variant:"secondary"}),hn({text:".torrent · Magnet",variant:"outline"})])]);return _("div",{className:"ehx-hub-stack"},[a,at({title:m("mod.gallery.enhancer.name"),content:[_("div",{className:"ehx-hub-stack"},[t("quickFavorite",m("enh.quickFav")),t("betterPopups",m("enh.betterPopups")),t("copyMagnet",m("enh.copyMagnet")),t("quickSingleTorrent",m("enh.quickTorrent")),t("torrentTableActions",m("enh.torrentTableActions")),t("alternativeRating",m("enh.altRating")),t("galleryTagSearch",m("enh.galleryTagSearch"))])]}),at({title:m("enh.hoverPreview"),content:[_("div",{className:"ehx-hub-stack"},[t("thumbHoverPreview",m("enh.hoverPreview")),ke({label:m("enh.hoverDelayMs"),control:n})])]}),at({title:m("ap.comments"),content:[_("div",{className:"ehx-hub-stack"},[t("commentUrlLinks",m("enh.commentLinks")),_("div",{className:"ehx-hub-block"},[_("span",{className:"ehx-hub-label",textContent:m("enh.commentHideUsers")}),r]),_("div",{className:"ehx-hub-block"},[_("span",{className:"ehx-hub-label",textContent:m("enh.commentHideKeywords")}),o])])]}),at({title:m("settings.general"),content:[_("div",{className:"ehx-hub-stack"},[t("japaneseTabTitle",m("enh.jpTitle")),t("jumpButtons",m("enh.jumpButtons")),t("openInNewTab",m("enh.openNewTab")),t("improvedNavBar",m("enh.improvedNav")),t("collectDawnReward",m("enh.dawnReward")),t("keyboardNav",m("enh.keyNav")),t("mpvEnhancer",m("enh.mpv"))])]})])}function oA(){const e=Qt(),t=(S,z)=>ke({label:z,control:Qe({checked:!!e[S],onChange:N=>{e[S]=N,He({[S]:N})}})}),n=At({value:e.viewMode,options:[{value:"single",label:m("reader.modeSingle")},{value:"double",label:m("reader.modeDouble")},{value:"scroll-v",label:m("reader.modeScrollV")},{value:"scroll-h",label:m("reader.modeScrollH")}],onChange:S=>{e.viewMode=S,He({viewMode:e.viewMode})}}),r=At({value:e.wheelAction,options:[{value:"zoom",label:m("reader.wheelZoom")},{value:"page",label:m("reader.wheelPage")}],onChange:S=>{e.wheelAction=S,He({wheelAction:e.wheelAction})}}),o=(S,z,N)=>{const W=document.createElement("select");if(W.className="ehx-hub-select",W.style.cssText="height:28px;padding:0 8px;border-radius:6px;border:1px solid var(--ehx-border);background:var(--ehx-background);color:var(--ehx-foreground);font-size:12px;",z!==null){const $=document.createElement("option");$.value="",$.textContent=z,W.appendChild($)}for(const $ of si){if(!$.code)continue;const se=document.createElement("option");se.value=$.code,se.textContent=`${$.name} (${$.code})`,W.appendChild(se)}return W.value=S,W.addEventListener("change",()=>N(W.value)),W},a=o(e.lensTargetLang,null,S=>{e.lensTargetLang=S||"ru",He({lensTargetLang:e.lensTargetLang})}),i=o(e.lensSourceLang,m("reader.opt.auto"),S=>{e.lensSourceLang=S,He({lensSourceLang:S})}),s=o(e.lensOcrLang,m("reader.opt.auto"),S=>{e.lensOcrLang=S,He({lensOcrLang:S})}),l=At({value:e.lensTileLongImages,options:[{value:"auto",label:m("reader.opt.auto")},{value:"off",label:m("reader.opt.off")}],onChange:S=>{e.lensTileLongImages=S,He({lensTileLongImages:e.lensTileLongImages})}}),c=At({value:e.lensReflowHorizontal,options:[{value:"auto",label:m("reader.opt.auto")},{value:"on",label:m("reader.opt.on")},{value:"off",label:m("reader.opt.off")}],onChange:S=>{e.lensReflowHorizontal=S,He({lensReflowHorizontal:e.lensReflowHorizontal})}}),u=At({value:e.lensVerticalText,options:[{value:"auto",label:m("reader.opt.auto")},{value:"keep",label:m("reader.opt.keep")},{value:"horizontal",label:m("reader.opt.horizontal")}],onChange:S=>{e.lensVerticalText=S,He({lensVerticalText:e.lensVerticalText})}}),d=At({value:e.lensTextAlign,options:[{value:"auto",label:m("reader.opt.auto")},{value:"left",label:m("reader.opt.left")},{value:"center",label:m("reader.opt.center")},{value:"right",label:m("reader.opt.right")}],onChange:S=>{e.lensTextAlign=S,He({lensTextAlign:e.lensTextAlign})}}),p=At({value:e.lensEraseMode,options:[{value:"patch",label:m("reader.lensErasePatch")},{value:"hull",label:m("reader.lensEraseHull")}],onChange:S=>{e.lensEraseMode=S,He({lensEraseMode:e.lensEraseMode})}}),h=At({value:String(e.lensSupersample),options:[{value:"1",label:"1x"},{value:"2",label:"2x"},{value:"3",label:"3x"}],onChange:S=>{e.lensSupersample=Number(S)||2,He({lensSupersample:e.lensSupersample})}}),x=(S,z,N)=>{const W=document.createElement("select");W.className="ehx-hub-select";for(const[$,se]of z){const R=document.createElement("option");R.value=$,R.textContent=se,W.appendChild(R)}return W.value=S,W.addEventListener("change",()=>N(W.value)),W},b=_("div",{className:"ehx-hub-manga-bubble",textContent:m("settings.bubbleSample")}),f=()=>{b.style.fontFamily=e.lensFontFamily||"system-ui, -apple-system, sans-serif",b.style.fontWeight=String(e.lensFontWeight),b.style.lineHeight=String(e.lensLineSpacing),b.style.fontSize=`${Math.max(12,Math.min(22,e.lensMangaMinPx||14))}px`,b.style.color=e.lensTextColor||"#09090b",b.style.background=e.lensFillColor||"#ffffff",b.style.textAlign=e.lensTextAlign==="auto"?"center":e.lensTextAlign;const S=Math.max(0,Math.min(4,e.lensOutlineScale*.6)),z=e.lensOutlineColor||"#ffffff";b.style.textShadow=S>0?`${S}px 0 ${z}, -${S}px 0 ${z}, 0 ${S}px ${z}, 0 -${S}px ${z}`:"none"};f();const y=x(e.lensFontFamily,[["","System UI (Default)"],['"Comic Sans MS", "CC Wild Words", cursive',"Comic / Manga"],['"Noto Sans", sans-serif',"Noto Sans"],["Inter, system-ui, sans-serif","Inter"],["Roboto, sans-serif","Roboto"],["Georgia, serif","Georgia (Serif)"],["ui-monospace, monospace","Monospace"]],S=>{e.lensFontFamily=S,He({lensFontFamily:S}),f()}),k=S=>{const z=["","#000000","#ffffff","#18181b","#fefce8","#facc15"],N=_("div",{className:"ehx-hub-swatch-row"}),W=[],$=()=>{W.forEach(se=>{se.dataset.active=se.dataset.color===e[S]?"1":"0"})};for(const se of z){const R=document.createElement("button");R.type="button",R.className="ehx-hub-color-chip",R.dataset.color=se,se?(R.style.background=se,R.title=se):R.textContent=m("settings.auto"),R.addEventListener("click",()=>{e[S]=se,He({[S]:se}),$(),f()}),W.push(R),N.appendChild(R)}return $(),N},v=re({label:m("reader.lensClearCache"),variant:"outline",size:"sm",onClick:()=>{wk().then(()=>{v.textContent=`${m("reader.lensClearCache")} (0, 0.0 MB)`,_e({title:m("reader.lensCacheCleared"),variant:"success"})})}});yk().then(S=>{const z=(S.bytes/1048576).toFixed(1);v.textContent=`${m("reader.lensClearCache")} (${S.entries}, ${z} MB)`});const g=Do(),w=document.createElement("select");w.style.cssText="height:28px;padding:0 8px;border-radius:6px;border:1px solid var(--ehx-border);background:var(--ehx-background);color:var(--ehx-foreground);font-size:12px;";for(const S of["google","yandex","lara","deeplfree","openai","gemini","deepl","none"]){const z=document.createElement("option");z.value=S,z.textContent=S==="none"?"Disabled":S.toUpperCase(),w.appendChild(z)}w.value=g.provider;const P=o(g.language,null,S=>{g.language=S||"ru",Xt({language:g.language})}),C=x(g.fallbackOrder,[["yandex,lara,deeplfree","Yandex → Lara → DeepL Free"],["yandex","Yandex only"],["google,yandex","Google → Yandex"],["lara,deeplfree","Lara → DeepL Free"],["","No fallback"]],S=>{g.fallbackOrder=S,Xt({fallbackOrder:S})}),A=ot({value:g.openaiBaseUrl,placeholder:"https://api.openai.com/v1",onChange:()=>Xt({openaiBaseUrl:A.value})}),E=ot({type:"password",value:g.openaiApiKey,onChange:()=>Xt({openaiApiKey:E.value})}),L=ot({value:g.openaiModel,placeholder:"gpt-4o-mini",onChange:()=>Xt({openaiModel:L.value})}),M=document.createElement("select");M.style.cssText=w.style.cssText;const q=document.createElement("option");q.value="",q.textContent="Custom",M.appendChild(q);for(const S of Pp){const z=document.createElement("option");z.value=S.id,z.textContent=S.name,M.appendChild(z)}M.addEventListener("change",()=>{const S=Pp.find(z=>z.id===M.value);S&&(A.value=S.baseUrl,L.value=S.model,Xt({openaiBaseUrl:S.baseUrl,openaiModel:S.model}))});const D=ot({type:"password",value:g.geminiApiKey,onChange:()=>Xt({geminiApiKey:D.value})}),V=ot({value:g.geminiModel,placeholder:"gemini-2.5-flash",onChange:()=>Xt({geminiModel:V.value})}),U=ot({type:"password",value:g.deeplApiKey,onChange:()=>Xt({deeplApiKey:U.value})}),F=At({value:g.deeplTier,options:[{value:"free",label:"Free"},{value:"pro",label:"Pro"}],onChange:S=>{g.deeplTier=S==="pro"?"pro":"free",Xt({deeplTier:g.deeplTier})}}),B=_("div",{className:"ehx-hub-stack"},[ke({label:m("tx.openaiPreset"),control:M}),ke({label:m("tx.baseUrl"),control:A}),ke({label:m("tx.apiKey"),control:E}),ke({label:m("tx.model"),control:L})]),G=_("div",{className:"ehx-hub-stack"},[ke({label:m("tx.apiKey"),control:D}),ke({label:m("tx.model"),control:V})]),J=_("div",{className:"ehx-hub-stack"},[ke({label:m("tx.apiKey"),control:U}),ke({label:m("tx.deeplTier"),control:F})]),te=()=>{const S=g.provider;B.style.display=S==="openai"?"":"none",G.style.display=S==="gemini"?"":"none",J.style.display=S==="deepl"?"":"none"};w.addEventListener("change",()=>{g.provider=w.value,Xt({provider:g.provider}),te()}),te();const de=re({label:m("reader.clearImageCache"),variant:"outline",size:"sm",onClick:()=>{zk().then(()=>{de.textContent=`${m("reader.clearImageCache")} (0, 0.0 MB)`,_e({title:m("reader.imageCacheCleared"),variant:"success"})})}});return Nk().then(S=>{const z=(S.bytes/1048576).toFixed(1);de.textContent=`${m("reader.clearImageCache")} (${S.count}, ${z} MB)`}),_("div",{className:"ehx-hub-stack"},[at({title:m("mod.gallery.reader.name"),content:[_("div",{className:"ehx-hub-stack"},[ke({label:m("reader.viewMode"),control:n}),ke({label:m("reader.wheelAction"),control:r}),_("div",{className:"ehx-hub-two-col"},[t("interceptThumbs",m("reader.interceptThumbs")),t("rtl",m("reader.rtl")),t("firstPageSingle",m("reader.firstPageSingle")),t("autoWideSingle",m("reader.autoWideSingle")),t("prefetchNext",m("reader.prefetchNext")),t("cacheImages",m("reader.cacheImages")),t("showThumbnails",m("reader.showThumbnails")),t("animations",m("reader.animations"))]),_("p",{className:"ehx-hub-muted",textContent:m("reader.safePrefetchNote")}),_("div",{className:"ehx-hub-mod-right"},[de])])]}),at({title:m("reader.lensTitle"),content:[_("div",{className:"ehx-hub-stack"},[_("div",{className:"ehx-hub-example"},[_("span",{className:"ehx-hub-example-k",textContent:m("settings.bubblePreview")}),b]),_("div",{className:"ehx-hub-two-col"},[t("lensEnabled",m("reader.lensEnabled")),t("lensMangaMode",m("reader.lensMangaMode")),t("lensBubbleShape",m("reader.lensBubbleShape")),t("lensFitToBox",m("reader.lensFitToBox")),t("lensKeepMinSize",m("reader.lensKeepMinSize")),t("lensDrawBackground",m("reader.lensDrawBackground")),t("lensPersistCache",m("reader.lensPersistCache"))]),_("div",{className:"ehx-hub-two-col"},[ke({label:m("reader.lensTargetLang"),control:a}),ke({label:m("reader.lensSourceLang"),control:i}),ke({label:m("reader.lensOcrLang"),control:s}),ke({label:m("reader.lensTileLongImages"),control:l})]),ke({label:m("reader.lensReflowHorizontal"),control:c}),ke({label:m("reader.lensVerticalText"),control:u}),ke({label:m("reader.lensTextAlign"),control:d}),ke({label:m("reader.lensEraseMode"),control:p}),ke({label:m("reader.lensSupersample"),control:h}),_("div",{className:"ehx-hub-two-col"},[ke({label:m("reader.lensMangaBoxGrowth"),control:x(String(e.lensMangaBoxGrowth),[["1","1.0x (Exact)"],["1.25","1.25x"],["1.45","1.45x (Default)"],["1.7","1.7x (Wide)"],["2","2.0x (Max)"]],S=>{e.lensMangaBoxGrowth=Number(S),He({lensMangaBoxGrowth:e.lensMangaBoxGrowth})})}),ke({label:m("reader.lensMangaMinPx"),control:x(String(e.lensMangaMinPx),[["0","Off (0px)"],["12","12 px"],["14","14 px (Default)"],["16","16 px"],["18","18 px"],["22","22 px"]],S=>{e.lensMangaMinPx=Number(S),He({lensMangaMinPx:e.lensMangaMinPx}),f()})}),ke({label:m("reader.lensLineSpacing"),control:x(String(e.lensLineSpacing),[["1","1.0x (Tight)"],["1.15","1.15x"],["1.25","1.25x (Default)"],["1.4","1.4x (Loose)"],["1.6","1.6x"]],S=>{e.lensLineSpacing=Number(S),He({lensLineSpacing:e.lensLineSpacing}),f()})}),ke({label:m("reader.lensHullPadding"),control:x(String(e.lensHullPadding),[["0.2","0.2 (Tight)"],["0.45","0.45 (Default)"],["0.75","0.75 (Wide)"],["1.1","1.1 (Full)"]],S=>{e.lensHullPadding=Number(S),He({lensHullPadding:e.lensHullPadding})})}),ke({label:m("reader.lensPatchPadding"),control:x(String(e.lensPatchPadding),[["0.8","0.8x"],["1","1.0x (Default)"],["1.3","1.3x"],["1.6","1.6x"],["2","2.0x"]],S=>{e.lensPatchPadding=Number(S),He({lensPatchPadding:e.lensPatchPadding})})}),ke({label:m("reader.lensOutlineScale"),control:x(String(e.lensOutlineScale),[["0","Off (0x)"],["0.5","0.5x (Subtle)"],["1","1.0x (Default)"],["2","2.0x (Bold)"],["3.5","3.5x (Heavy)"]],S=>{e.lensOutlineScale=Number(S),He({lensOutlineScale:e.lensOutlineScale}),f()})}),ke({label:m("reader.lensMinReadablePx"),control:x(String(e.lensMinReadablePx),[["0","Off (0px)"],["10","10 px"],["12","12 px (Default)"],["14","14 px"],["16","16 px"],["20","20 px"]],S=>{e.lensMinReadablePx=Number(S),He({lensMinReadablePx:e.lensMinReadablePx})})}),ke({label:m("reader.lensFontWeight"),control:x(String(e.lensFontWeight),[["300","300 (Light)"],["400","400 (Regular)"],["500","500 (Medium)"],["600","600 (Semibold)"],["700","700 (Bold)"],["800","800 (Extrabold)"]],S=>{e.lensFontWeight=Number(S),He({lensFontWeight:e.lensFontWeight}),f()})}),ke({label:m("reader.lensJpegQuality"),control:x(String(e.lensJpegQuality),[["0.4","0.4 (Fast)"],["0.6","0.6 (Balanced)"],["0.8","0.8 (High)"],["0.95","0.95 (Max)"]],S=>{e.lensJpegQuality=Number(S),He({lensJpegQuality:e.lensJpegQuality})})}),ke({label:m("reader.lensMaxSide"),control:x(String(e.lensMaxSide),[["1200","1200 px (Fast)"],["1600","1600 px (Default)"],["2400","2400 px (HD)"],["4000","4000 px (Max)"]],S=>{e.lensMaxSide=Number(S),He({lensMaxSide:e.lensMaxSide})})})]),ke({label:m("reader.lensFontFamily"),control:y}),_("div",{className:"ehx-hub-two-col"},[ke({label:m("reader.lensTextColor"),control:k("lensTextColor")}),ke({label:m("reader.lensOutlineColor"),control:k("lensOutlineColor")}),ke({label:m("reader.lensFillColor"),control:k("lensFillColor")})]),_("div",{className:"ehx-hub-mod-right"},[re({label:m("reader.lensResetDefaults"),variant:"outline",size:"sm",onClick:()=>{Object.assign(e,ta),He({...ta}),f(),_e({title:m("reader.lensResetDefaults"),variant:"success"})}}),v])])]}),at({title:m("tx.title"),content:[_("div",{className:"ehx-hub-stack"},[_("div",{className:"ehx-hub-two-col"},[ke({label:m("tx.provider"),control:w}),ke({label:m("tx.language"),control:P})]),ke({label:m("tx.fallback"),control:Qe({checked:g.fallback,onChange:S=>{g.fallback=S,Xt({fallback:S})}})}),ke({label:m("tx.fallbackOrder"),control:C}),B,G,J])]})])}function aA(){const e=$r()==="favorites";return _("div",{className:"ehx-hub-stack"},[at({title:m("mod.favorites.export.name"),content:[_("div",{className:"ehx-hub-stack"},[_("p",{className:"ehx-hub-muted",textContent:m("mod.favorites.export.desc")}),e?_("div",{className:"ehx-hub-mod-right"},[re({label:m("fav.exportBtn"),variant:"default",size:"sm",onClick:()=>{Bg(),os()}})]):_("p",{className:"ehx-hub-muted",textContent:"Open /favorites.php to launch the exporter."})])]})])}function iA(e){const t=[{value:"general",icon:"settings",label:m("settings.tab.general"),content:()=>YE(e)}];return yn(cr)&&t.push({value:"appearance",icon:"pipette",label:m("settings.tab.appearance"),content:()=>ZE()}),yn(Tg)&&t.push({value:"shell",icon:"panel-left",label:m("settings.tab.shell"),content:()=>QE()}),yn("search.tagSuggest")&&t.push({value:"tagSuggest",icon:"search",label:m("settings.tab.tagSuggest"),content:()=>eA()}),yn("gallery.tracker")&&t.push({value:"tracker",icon:"eye",label:m("settings.tab.tracker"),content:()=>tA()}),yn("gallery.autopager")&&t.push({value:"autopager",icon:"chevrons-up-down",label:m("settings.tab.autopager"),content:()=>nA()}),yn("gallery.enhancer")&&t.push({value:"enhancer",icon:"plus",label:m("settings.tab.enhancer"),content:()=>rA()}),yn(ea)&&t.push({value:"reader",icon:"image",label:m("settings.tab.reader"),content:()=>oA()}),yn("favorites.export")&&t.push({value:"favExport",icon:"copy",label:m("settings.tab.favExport"),content:()=>aA()}),t}function sA(e,t){const n=ot({type:"search",autocomplete:"off"}),r=_("output",{});r.setAttribute("aria-live","polite");const o=re({label:"↑",variant:"ghost",onClick:()=>u(-1)}),a=re({label:"↓",variant:"ghost",onClick:()=>u(1)});n.setAttribute("aria-keyshortcuts","Control+K Meta+K");const i=_("div",{className:"ehx-hub-search"},[ut("search"),n,r,o,a]),s=e.element.querySelector(".ehx-ui-dialog__title");s.after(i);let l=[],c=-1;function u(h){if(l[c]?.target.classList.remove("ehx-hub-match"),o.disabled=a.disabled=l.length<2,!l.length){r.textContent=n.value.trim()?"0":"",r.title=n.value.trim()?m("settings.noMatch"):"";return}c=(c+h+l.length)%l.length;const{tab:x,target:b}=l[c];vn?.select(x),r.textContent=`${c+1}/${l.length}`,r.title=b.textContent??"",b.classList.add("ehx-hub-match"),b.scrollIntoView({block:"center",inline:"nearest"})}function d(){if(l[c]?.target.classList.remove("ehx-hub-match"),c=-1,l=[],n.value.trim()&&vn){const h=cS(n.value);for(const x of t()){if(x.type==="group"||x.type==="separator"||!x.value)continue;const b=vn.panel(x.value);if(!b)continue;const f=b.querySelectorAll(".ehx-ui-sidetabs__title, .ehx-ui-card__title, .ehx-ui-set__label, .ehx-hub-mod-name, .ehx-ui-btn");for(const y of f){if(y.closest('[data-hidden="1"], .ehx-hub-mod-hide-btn')||y.hidden)continue;let k=y.parentElement;for(;k&&k!==b&&!k.hidden&&k.style.display!=="none";)k=k.parentElement;if(k!==b)continue;const v=(y.textContent??"").replace(/ \(\d[^)]*\)$/,"");h(v)&&l.push({tab:x.value,target:y})}}}u(1)}n.addEventListener("input",d),n.addEventListener("keydown",h=>{h.isComposing||(h.key==="Enter"||h.key==="ArrowDown"||h.key==="ArrowUp")&&(h.preventDefault(),u(h.key==="ArrowUp"||h.shiftKey?-1:1))});function p(){s.textContent=m("settings.title"),n.placeholder=m("settings.search"),n.setAttribute("aria-label",n.placeholder),o.title=m("settings.previousMatch"),a.title=m("settings.nextMatch"),o.setAttribute("aria-label",o.title),a.setAttribute("aria-label",a.title),d()}return p(),{refresh:p,field:n}}function Bg(){if(!hr)return;const e=hr;hr=null,vn?.destroy(),vn=null,Ta?.(),Ta=null,Ma?.(),Ma=null,$a?.(),$a=null,Na?.(),Na=null,e.close()}function Ld(e){Pt("ehx-settings-hub",Y_);const t=e;if(hr){vn?.select(t,!1);return}kl("settings-hub");const n={};let r=[];const o=(p,h)=>{vn?.destroy(),r=iA(n);const b=r.some(y=>y.type!=="group"&&y.type!=="separator"&&y.value===p)?p:"general",f=M_({items:r,value:b,className:"ehx-hub-sidetabs",ariaLabel:m("settings.title"),variant:"line",collapsible:!0,titles:!0,onChange:()=>h.querySelector(".ehx-ui-sidetabs__panels")?.scrollTo(0,0)});vn=f,h.replaceChildren(f.element)},a=_("div",{className:"ehx-hub-body"});a.tabIndex=-1,o(t,a);const i=Mn({title:m("settings.title"),initialFocus:a,className:"ehx-hub-dialog",content:a,onClose:()=>{hr=null,vn?.destroy(),vn=null,Ta?.(),Ta=null,Ma?.(),Ma=null,$a?.(),$a=null,Na?.(),Na=null}});hr=i;const s=sA(i,()=>r),l=p=>{if((p.ctrlKey||p.metaKey)&&!p.shiftKey&&!p.altKey&&p.code==="KeyK"&&p.composedPath().includes(i.element)){p.preventDefault(),s.field.focus(),s.field.select();return}if(p.key==="Escape"&&!p.isComposing&&s.field.value&&p.composedPath().includes(s.field)){p.preventDefault(),s.field.value="",s.refresh();return}(p.key==="Control"||p.ctrlKey)&&a.classList.add("ehx-hub-ctrl-mode")},c=p=>{p.ctrlKey||a.classList.remove("ehx-hub-ctrl-mode")},u=()=>{a.classList.remove("ehx-hub-ctrl-mode")};window.addEventListener("keydown",l,!0),window.addEventListener("keyup",c),window.addEventListener("blur",u),Na=()=>{window.removeEventListener("keydown",l,!0),window.removeEventListener("keyup",c),window.removeEventListener("blur",u),a.classList.remove("ehx-hub-ctrl-mode")};const d=()=>{Ad||!hr||(Ad=!0,queueMicrotask(()=>{if(Ad=!1,!hr)return;const p=vn?.value()||"general";o(p,a),s.refresh()}))};Ta=np(d),$a=$o(d),Ma=ii(()=>n.updateAntibanStatus?.()),i.open()}wl("settings-hub",Bg);function Td(){if(kt()!=="exhentai"||!document.body)return!1;const e=Array.from(document.querySelectorAll("img"));if(e.some(r=>{const o=r.src||"";return o.includes("kokomade")||o.includes("sadpanda")}))return!0;const t=(document.body.innerText||"").trim();return!!!document.querySelector("#nb, #toppane, .ido, #gdt, .itg, #i1")&&t.length===0&&e.length<=1}function lA(){return kt()==="forums"?(document.body?.innerHTML||"").includes("Welcome Guest"):location.pathname.includes("/bounce_login.php")}function cA(e,t){if(kt()==="exhentai"){if(Td())return"sad_panda";if(!((on(t.ipb_member_id)||on(e.ipb_member_id))&&(an(t.ipb_pass_hash)||an(e.ipb_pass_hash))))return"missing_credentials";const o=(t.igneous??"").toLowerCase();if(o==="mystery"||o==="deleted"){if(!rn(e.igneous))return"igneous_mystery"}else if(!o&&!rn(e.igneous))return"missing_igneous"}return lA()?"unauthenticated_page":null}let Jn=null,qg=null;async function Hg(){let e=dr();const t=await OP(),n=kt(),r=[];if(e.autoSyncEH&&(n==="ehentai"||n==="forums")){const o={};on(t.ipb_member_id)&&t.ipb_member_id!==e.ipb_member_id&&(o.ipb_member_id=t.ipb_member_id),an(t.ipb_pass_hash)&&t.ipb_pass_hash!==e.ipb_pass_hash&&(o.ipb_pass_hash=t.ipb_pass_hash),Object.keys(o).length>0&&(e=ho(o)),on(e.ipb_member_id)&&mo("ipb_member_id",e.ipb_member_id,".exhentai.org"),an(e.ipb_pass_hash)&&mo("ipb_pass_hash",e.ipb_pass_hash,".exhentai.org")}if(n==="exhentai"){if(e.syncFromExHentai){const s={};on(t.ipb_member_id)&&t.ipb_member_id!==e.ipb_member_id&&(s.ipb_member_id=t.ipb_member_id),an(t.ipb_pass_hash)&&t.ipb_pass_hash!==e.ipb_pass_hash&&(s.ipb_pass_hash=t.ipb_pass_hash),Object.keys(s).length>0&&(e=ho(s))}const o=[],a=t.igneous;rn(a)?a!==e.igneous&&(e=ho({igneous:a})):rn(e.igneous)&&o.push(mo("igneous",e.igneous,".exhentai.org").then(s=>({key:"igneous",ok:s})));for(const s of["ipb_member_id","ipb_pass_hash","nw","datatags"]){const l=e[s];!l||t[s]===l||s==="ipb_member_id"&&!on(l)||s==="ipb_pass_hash"&&!an(l)||o.push(mo(s,l,".exhentai.org").then(c=>({key:s,ok:c})))}const i=await Promise.all(o);for(const s of i)s.ok&&r.push(s.key)}return{restoredKeys:r,currentCookies:t}}function Ug(){return Jn}const dA=[{id:"auth",name:()=>m("auth.moduleName"),description:()=>m("auth.moduleDesc"),pages:"any",defaultEnabled:!0,locked:!0,persistent:!0,early(){qg=Hg()},mount(){!Rd()&&!Jn&&(Jn=GP()),(qg??Hg()).then(async({restoredKeys:n,currentCookies:r})=>{const o=dr(),a=kt(),i=qP();if(i&&(a==="forums"||a==="ehentai")&&on(r.ipb_member_id)&&an(r.ipb_pass_hash)){const c=r.ipb_member_id,u=r.ipb_pass_hash,d=await Df(c,u),p={ipb_member_id:c,ipb_pass_hash:u};d&&rn(d)&&(p.igneous=d);const h=ho(p);await fo(h),Xc(null),location.href=i;return}if(n.some(DP)&&o.autoReload&&Td()&&!WP()){KP(),location.reload();return}Td()||sessionStorage.removeItem("ehx_auth_reloaded");const l=cA(o,r);ed(l!==null&&a==="exhentai"),Jn?.setWarning(l),l&&o.autoOpenOnFail&&!jP()&&Jn?.open(l),hl(!1).then(c=>{c&&Jn?.setUpdateInfo(c)})})},menuCommands(){const e=kt()==="exhentai";return[{id:"auth.open",label:()=>m("menu.open"),action:()=>Jn?.open()},{id:"core.settings",label:()=>m("menu.settings"),action:()=>Ld("appearance")},{id:"auth.restore",label:()=>m("menu.restore"),action:async()=>{await fo(dr()),ya(),location.reload()}},{id:"auth.copy",label:()=>m("menu.copyJson"),action:()=>{Wt(Rf(dr())),_e({title:m("common.copied"),variant:"success"})}},{id:"auth.switchSite",label:()=>m(e?"menu.toEH":"menu.toEx"),action:()=>{const t=e?"e-hentai.org":"exhentai.org";location.href=`https://${t}${location.pathname}${location.search}${location.hash}`}},{id:"auth.checkUpdates",label:()=>m("menu.checkUpdates"),action:async()=>{const t=await hl(!0);Jn?.setUpdateInfo(t),t?.hasUpdate?Jn?.open():_e(t?{title:`${m("common.upToDate")}: v${t.currentVersion}`,variant:"success"}:{title:m("common.updateFailed"),variant:"destructive"})}}]}},bE,NP,LE,WE,bS,NC,xE,pE];function uA(){R_(),B_(dA),q_(),$o(()=>{ri(),Ug()?.rerender()});const e=()=>{dl(),ri(),hi()};document.readyState==="loading"?document.addEventListener("DOMContentLoaded",e,{once:!0}):e()}uA()})();

  } catch (error) {
    console.error("[ExDeck] failed to start", error);
  }
})();
