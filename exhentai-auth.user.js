// ==UserScript==
// @name         ExHentai Auth Guard
// @namespace    https://github.com/bropines/exhentai-auth-userscript
// @version      1.4.3
// @description  Modular ExHentai / E-Hentai suite: auth & cookie guard, shadcn/ui theme, tag autocomplete & chips, visited tracker & regex filters, infinite scroll & perks, page enhancer, and favorites export.
// @author       bropines
// @homepageURL  https://github.com/bropines/exhentai-auth-userscript
// @supportURL   https://github.com/bropines/exhentai-auth-userscript/issues
// @updateURL    https://raw.githubusercontent.com/bropines/exhentai-auth-userscript/main/exhentai-auth.user.js
// @downloadURL  https://raw.githubusercontent.com/bropines/exhentai-auth-userscript/main/exhentai-auth.user.js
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
// ==/UserScript==

;(function () {
  if (window.__ehxUserscriptLoaded) return;
  window.__ehxUserscriptLoaded = true;
  try {
(function(){"use strict";function zo(){return typeof GM_cookie<"u"&&typeof GM_cookie.list=="function"&&typeof GM_cookie.set=="function"}function nl(e,t){try{return typeof GM_getValue!="function"?t:GM_getValue(e,t)}catch{return t}}function rl(e,t){try{typeof GM_setValue=="function"&&GM_setValue(e,t)}catch{}}function pt(e){try{if(typeof GM_setClipboard=="function")return GM_setClipboard(e),!0}catch{}return!1}function Bn(e){return new Promise(t=>{if(!zo()||!GM_cookie){t(null);return}try{GM_cookie.list(e,(n,r)=>{if(r||!Array.isArray(n)){t(null);return}t(n)})}catch{t(null)}})}function ol(e){return new Promise(t=>{if(!zo()||!GM_cookie){t(!1);return}try{GM_cookie.set(e,n=>t(!n))}catch{t(!1)}})}function an(e){return new Promise((t,n)=>{if(typeof GM_xmlhttpRequest!="function"){n(new Error("GM_xmlhttpRequest unavailable"));return}GM_xmlhttpRequest({withCredentials:!0,timeout:15e3,...e,onload:r=>t(r),onerror:()=>n(new Error("Network request failed")),ontimeout:()=>n(new Error("Request timed out"))})})}function al(e,t){try{if(typeof GM_registerMenuCommand=="function")return GM_registerMenuCommand(e,t)}catch{}return null}function il(e){if(e!==null)try{typeof GM_unregisterMenuCommand=="function"&&GM_unregisterMenuCommand(e)}catch{}}function sl(e,t){console.warn(`[EHX:${e}] ${t}`)}function ll(e,t,n){n!==void 0?console.error(`[EHX:${e}] ${t}`,n):console.error(`[EHX:${e}] ${t}`)}function xe(e=location.hostname){const t=e.toLowerCase();return t==="exhentai.org"||t.endsWith(".exhentai.org")?"exhentai":t==="forums.e-hentai.org"?"forums":t==="e-hentai.org"||t.endsWith(".e-hentai.org")?"ehentai":"other"}const cl=new Set(["/doujinshi","/manga","/artistcg","/gamecg","/western","/non-h","/imageset","/cosplay","/asianporn","/misc"]);function Oo(e=location){const t=xe(e.hostname),n=e.pathname;if(n.includes("/bounce_login.php"))return"bounceLogin";if(n.startsWith("/uconfig.php"))return"uconfig";if(n.startsWith("/mytags"))return"mytags";if(n.startsWith("/favorites.php"))return"favorites";if(n.startsWith("/torrents.php")||n.startsWith("/gallerytorrents.php"))return"torrents";if(n.startsWith("/toplist.php"))return"toplist";if(t==="forums")return/[?&]act=Login/i.test(e.search)?"forumLogin":"forum";if(t==="exhentai"||t==="ehentai"){if(/^\/g\/\d+\/[a-f0-9]+/i.test(n))return"galleryDetail";if(/^\/s\/[a-f0-9]+\/\d+-\d+/i.test(n))return"reader";if(/^\/mpv\/\d+\/[a-f0-9]+/i.test(n))return"mpv";if(n==="/"||n==="/watched"||n==="/popular"||cl.has(n.toLowerCase())||n.startsWith("/tag/")||n.startsWith("/uploader/"))return"galleryList"}return"other"}function Ho(e=document){return e.querySelector("div.itg.gld")?"t":e.querySelector("table.itg.glte")?"e":e.querySelector("table.itg.gltc")?"l":e.querySelector("table.itg.gltm")?e.querySelector('.searchnav select option[selected], [onchange*="inline_set=dm_"] option:checked')?.value==="p"?"p":"m":null}function qo(e){return e==="galleryList"||e==="favorites"}function Bo(e){try{const t=new URL(e);if(t.protocol!=="https:")return!1;const n=xe(t.hostname);return n==="exhentai"||n==="ehentai"||n==="forums"}catch{return!1}}const Fn=new Set;function Ce(e,t){const n=nl(e,void 0);if(n==null)return t;if(typeof n=="string"&&typeof t!="string")try{return JSON.parse(n)}catch{return t}return n}function be(e,t){rl(e,t===null||typeof t=="string"||typeof t=="number"||typeof t=="boolean"?t:JSON.stringify(t));for(const r of Fn)try{r(e,t)}catch{}}function dl(e){return Fn.add(e),()=>Fn.delete(e)}function ot(e,t,n){return Ce(`mod.${e}.${t}`,n)}function Fe(e,t,n){be(`mod.${e}.${t}`,n)}function sn(e,t){const n=Ce(`mod.${e}.state`,{});return{...t,...n&&typeof n=="object"?n:{}}}function jn(e,t,n){const r={...sn(e,t),...n};return be(`mod.${e}.state`,r),r}const ul={close:"Close",dismiss:"Dismiss",notifications:"Notifications",search:"Search",noResults:"Nothing found",colorShade:"Shade",colorHue:"Hue",colorPick:"Pick from the screen",preview:"Preview",viewer:"Image viewer",previous:"Previous image",next:"Next image",imageFailed:"The image did not load",expand:"Show labels",collapse:"Icons only",sections:"Sections"};let x="uik";const ln={prefix:x,strings:{},icons:null,root:null,container:null,followFullscreen:!0,hostZIndex:2147483e3},pl=/^[a-z][a-z0-9]*$/;function hl(e){if(e.prefix!==void 0){if(!pl.test(e.prefix))throw new Error(`pinus-ui-kit: bad prefix "${e.prefix}"`);x=e.prefix}Object.assign(ln,e,{prefix:x,strings:{...ln.strings,...e.strings??{}}})}function It(){return ln}function Re(e){return e==null?"":typeof e=="function"?e():e}function Dt(e){return Re(ln.strings[e]??ul[e])}const fl="__P__",gl=e=>e.startsWith("--")?e:e.replace(/[A-Z]/g,t=>`-${t.toLowerCase()}`);function Fo(e,t,n){let r=`${n}${e} {
`;for(const[o,a]of Object.entries(t))r+=`${n}  ${gl(o)}: ${a};
`;return`${r}${n}}
`}function ae(e){let t="";for(const[n,r]of Object.entries(e))if(n.startsWith("@media")||n.startsWith("@supports")||n.startsWith("@keyframes")||n.startsWith("@container")){t+=`${n} {
`;for(const[o,a]of Object.entries(r))t+=Fo(o,a,"  ");t+=`}
`}else t+=Fo(n,r,"");return t}function Un(e,t){return e.split(fl).join(t)}const _l=e=>/HTML$/.test(e);function jo(e,t){for(const n of t)n==null||n===!1||n===""||e.appendChild(typeof n=="string"?document.createTextNode(n):n)}function h(e,t={},n=[]){const r=document.createElement(e);for(const[o,a]of Object.entries(t))if(a!==void 0){if(_l(o))throw new Error(`pinus-ui-kit: el() does not take ${o}`);if(o==="style"&&typeof a=="object"&&a!==null)Object.assign(r.style,a);else if(o==="dataset"&&typeof a=="object"&&a!==null)for(const[i,s]of Object.entries(a))r.dataset[i]=String(s);else o.startsWith("on")&&typeof a=="function"?r.addEventListener(o.slice(2).toLowerCase(),a):r[o]=a}return jo(r,n),r}const ml="http://www.w3.org/2000/svg";function at(e,t={},n=[]){const r=document.createElementNS(ml,e);for(const[o,a]of Object.entries(t))if(a!==void 0){if(o==="style")throw new Error("pinus-ui-kit: svgEl() does not take a style attribute");r.setAttribute(o,String(a))}return jo(r,n),r}const Wn=e=>!!e&&e.nodeType===1,ee=e=>["path",{d:e}],xl={x:[ee("M18 6 6 18"),ee("m6 6 12 12")],check:[ee("M20 6 9 17l-5-5")],"chevron-down":[ee("m6 9 6 6 6-6")],"chevron-up":[ee("m18 15-6-6-6 6")],"chevron-left":[ee("m15 18-6-6 6-6")],"chevron-right":[ee("m9 18 6-6-6-6")],"chevrons-up-down":[ee("m7 15 5 5 5-5"),ee("m7 9 5-5 5 5")],search:[["circle",{cx:11,cy:11,r:8}],ee("m21 21-4.3-4.3")],"loader-circle":[ee("M21 12a9 9 0 1 1-6.219-8.56")],"circle-x":[["circle",{cx:12,cy:12,r:10}],ee("m15 9-6 6"),ee("m9 9 6 6")],"triangle-alert":[ee("m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3"),ee("M12 9v4"),ee("M12 17h.01")],info:[["circle",{cx:12,cy:12,r:10}],ee("M12 16v-4"),ee("M12 8h.01")],pipette:[ee("m2 22 1-1h3l9-9"),ee("M3 21v-3l9-9"),ee("m15 6 3.4-3.4a2.1 2.1 0 1 1 3 3L18 9l.4.4a2.1 2.1 0 1 1-3 3l-3.8-3.8a2.1 2.1 0 1 1 3-3l.4.4Z")],copy:[["rect",{width:14,height:14,x:8,y:8,rx:2,ry:2}],ee("M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2")],plus:[ee("M5 12h14"),ee("M12 5v14")],minus:[ee("M5 12h14")],eye:[ee("M2.062 12.348a1 1 0 0 1 0-.696 10.75 10.75 0 0 1 19.876 0 1 1 0 0 1 0 .696 10.75 10.75 0 0 1-19.876 0"),["circle",{cx:12,cy:12,r:3}]],menu:[ee("M4 12h16"),ee("M4 6h16"),ee("M4 18h16")],"panel-left":[["rect",{width:18,height:18,x:3,y:3,rx:2}],ee("M9 3v18")],image:[["rect",{width:18,height:18,x:3,y:3,rx:2,ry:2}],["circle",{cx:9,cy:9,r:2}],ee("m21 15-3.086-3.086a2 2 0 0 0-2.828 0L6 21")],settings:[ee("M12.22 2h-.44a2 2 0 0 0-2 2v.18a2 2 0 0 1-1 1.73l-.43.25a2 2 0 0 1-2 0l-.15-.08a2 2 0 0 0-2.73.73l-.22.38a2 2 0 0 0 .73 2.73l.15.1a2 2 0 0 1 1 1.72v.51a2 2 0 0 1-1 1.74l-.15.09a2 2 0 0 0-.73 2.73l.22.38a2 2 0 0 0 2.73.73l.15-.08a2 2 0 0 1 2 0l.43.25a2 2 0 0 1 1 1.73V20a2 2 0 0 0 2 2h.44a2 2 0 0 0 2-2v-.18a2 2 0 0 1 1-1.73l.43-.25a2 2 0 0 1 2 0l.15.08a2 2 0 0 0 2.73-.73l.22-.39a2 2 0 0 0-.73-2.73l-.15-.08a2 2 0 0 1-1-1.74v-.5a2 2 0 0 1 1-1.74l.15-.09a2 2 0 0 0 .73-2.73l-.22-.38a2 2 0 0 0-2.73-.73l-.15.08a2 2 0 0 1-2 0l-.43-.25a2 2 0 0 1-1-1.73V4a2 2 0 0 0-2-2z"),["circle",{cx:12,cy:12,r:3}]]};function bl(e,t){const n=xl[e];if(!n)return null;const r=at("svg",{class:t,xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor","stroke-width":2,"stroke-linecap":"round","stroke-linejoin":"round","aria-hidden":"true"});for(const[o,a]of n)r.appendChild(at(o,a));return r}function vl(e,t){for(const n of t.split(/\s+/))n&&e.classList.add(n)}function ge(e,t){const n=[`${x}-ui-icon`,t].filter(Boolean).join(" "),r=It().icons?.(e,n);return r?(vl(r,n),r):bl(e,n)??at("svg",{class:n,viewBox:"0 0 24 24","aria-hidden":"true"})}function te(e,t,n){return{id:e,order:t,css:n}}const Kn=new Map,Vn=new Map,Gn=new Set;let yl=1e4;function Uo(){Gn.forEach(e=>e.update())}function se(...e){let t=!1;for(const n of e)Kn.has(n.id)||(Kn.set(n.id,n),t=!0);t&&Uo()}function wl(e,t){const n=Vn.get(e);n?.css!==t&&(Vn.set(e,{id:e,order:n?.order??yl++,css:t}),Uo())}function Wo(){const e=[...Kn.values()].sort((n,r)=>n.order-r.order).map(n=>n.css),t=[...Vn.values()].sort((n,r)=>n.order-r.order).map(n=>n.css);return Un([...e,...t].join(`
`),x)}function Ko(e){return Gn.add(e),e.update(),()=>Gn.delete(e)}function de(...e){return e.filter(Boolean).join(" ")}let kl=0;function Yn(e="ui"){return`${e}-${++kl}`}function Xn(e){const t=typeof e=="function"?e():e;return Array.isArray(t)?t:[t]}function Pl(e){return Xn(e).filter(t=>!!t)}function Vo(){let e=document.activeElement;for(;e?.shadowRoot?.activeElement;)e=e.shadowRoot.activeElement;return e}function Cl(){return typeof window.matchMedia=="function"&&window.matchMedia("(prefers-reduced-motion: reduce)").matches}function Sl(e){const t=[];let n=0,r=0;for(let o=0;o<e.length;o++){const a=e[o];a==="("?n++:a===")"?n--:a===","&&n===0&&(t.push(e.slice(r,o).trim()),r=o+1)}return t.push(e.slice(r).trim()),t}function El(e,t=x){const n=`.${t}-ui-`,r=Un(":is(.__P__-scope, .__P__-scope *)",t);return e.replace(/([^{};]+)\{/g,(o,a)=>{const i=/^(\s*)([\s\S]*?)(\s*)$/.exec(a),s=i?.[1]??"",d=i?.[2]??"",c=i?.[3]??"";if(!d||d.startsWith("@")||!d.includes(n))return o;const u=Sl(d).map(p=>p.startsWith(n)?p.replace(/^\.[\w-]+/,f=>f+r):p);return`${s}${u.join(", ")}${c}{`})}const Ke=(e,t,n=2)=>`url("data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="${t}" stroke-width="${n}" stroke-linecap="round" stroke-linejoin="round">${e}</svg>`)}")`,Jn='<path d="m6 9 6 6 6-6"/>',Qn='<path d="M20 6 9 17l-5-5"/>',Zn='<path d="M5 12h14"/>',Go="Inter, ui-sans-serif, system-ui, -apple-system, 'Segoe UI', Roboto, 'Helvetica Neue', Arial, 'Noto Sans', sans-serif",cn={"--__P__-background":"#09090b","--__P__-foreground":"#fafafa","--__P__-card":"#09090b","--__P__-card-foreground":"#fafafa","--__P__-popover":"#09090b","--__P__-popover-foreground":"#fafafa","--__P__-primary":"#fafafa","--__P__-primary-foreground":"#18181b","--__P__-secondary":"#27272a","--__P__-secondary-foreground":"#fafafa","--__P__-muted":"#27272a","--__P__-muted-foreground":"#a1a1aa","--__P__-accent":"#27272a","--__P__-accent-foreground":"#fafafa","--__P__-destructive":"#7f1d1d","--__P__-destructive-foreground":"#fafafa","--__P__-danger":"#f87171","--__P__-success":"#22c55e","--__P__-warning":"#f59e0b","--__P__-border":"#27272a","--__P__-input":"#27272a","--__P__-ring":"#d4d4d8","--__P__-overlay":"rgba(0, 0, 0, 0.8)","--__P__-shadow":"0 10px 15px -3px rgba(0,0,0,0.4), 0 4px 6px -4px rgba(0,0,0,0.4)","--__P__-chevron":Ke(Jn,"#a1a1aa"),"--__P__-check":Ke(Qn,"#18181b",3),"--__P__-dash":Ke(Zn,"#18181b",3),colorScheme:"dark"},er={"--__P__-background":"#ffffff","--__P__-foreground":"#09090b","--__P__-card":"#ffffff","--__P__-card-foreground":"#09090b","--__P__-popover":"#ffffff","--__P__-popover-foreground":"#09090b","--__P__-primary":"#18181b","--__P__-primary-foreground":"#fafafa","--__P__-secondary":"#f4f4f5","--__P__-secondary-foreground":"#18181b","--__P__-muted":"#f4f4f5","--__P__-muted-foreground":"#71717a","--__P__-accent":"#f4f4f5","--__P__-accent-foreground":"#18181b","--__P__-destructive":"#ef4444","--__P__-destructive-foreground":"#fafafa","--__P__-danger":"#dc2626","--__P__-success":"#16a34a","--__P__-warning":"#d97706","--__P__-border":"#e4e4e7","--__P__-input":"#e4e4e7","--__P__-ring":"#18181b","--__P__-overlay":"rgba(0, 0, 0, 0.5)","--__P__-shadow":"0 10px 15px -3px rgba(0,0,0,0.1), 0 4px 6px -4px rgba(0,0,0,0.1)","--__P__-chevron":Ke(Jn,"#71717a"),"--__P__-check":Ke(Qn,"#fafafa",3),"--__P__-dash":Ke(Zn,"#fafafa",3),colorScheme:"light"},Yo=(e,t)=>{const n={};for(const[r,o]of Object.entries(e))r.startsWith("--")&&(n[Un(r,t)]=o);return n};function $l(e,t=x){return Yo(e==="light"?er:cn,t)}const Al=Go;function Tl(e,t,n=x){return Yo({"--__P__-chevron":Ke(Jn,t),"--__P__-check":Ke(Qn,e,3),"--__P__-dash":Ke(Zn,e,3)},n)}const Nl=te("token",10,ae({":host, .__P__-scope, .__P__-tokens":{...cn,"--__P__-radius":"8px","--__P__-font":Go},':host([data-theme="light"]), :is(.__P__-scope, .__P__-tokens):is([data-theme="light"], .__P__-theme-light)':er,':is(.__P__-scope, .__P__-tokens):is([data-theme="dark"], .__P__-theme-dark)':cn})),Ll=te("theme-extra",15,ae({':host([data-theme="dark"])':cn,"@media (prefers-color-scheme: light)":{':host([data-theme="system"]), :is(.__P__-scope, .__P__-tokens)[data-theme="system"]':er}})),ue=e=>`:host ${e}, .__P__-scope ${e}`,Xo=`${ue("*")}, ${ue("*::before")}, ${ue("*::after")}`,Ml=te("base",20,ae({":host":{all:"initial"},":host, .__P__-scope":{fontFamily:"var(--__P__-font)",fontSize:"14px",fontWeight:400,lineHeight:1.5,letterSpacing:"normal",textAlign:"left",textTransform:"none",color:"var(--__P__-foreground)",WebkitFontSmoothing:"antialiased",MozOsxFontSmoothing:"grayscale"},[Xo]:{boxSizing:"border-box",borderWidth:0,borderStyle:"solid",borderColor:"var(--__P__-border)"},[ue("*")]:{scrollbarWidth:"thin",scrollbarColor:"var(--__P__-border) transparent"},[ue("*::-webkit-scrollbar")]:{width:"10px",height:"10px"},[ue("*::-webkit-scrollbar-track")]:{background:"transparent"},[ue("*::-webkit-scrollbar-button")]:{display:"none"},[ue("*::-webkit-scrollbar-thumb")]:{background:"var(--__P__-border)",borderRadius:"9999px",border:"3px solid transparent",backgroundClip:"padding-box"},[ue("*::-webkit-scrollbar-thumb:hover")]:{backgroundColor:"var(--__P__-muted-foreground)"},[ue(":where(button, input, select, textarea)")]:{font:"inherit",color:"inherit",letterSpacing:"inherit",textTransform:"none",textShadow:"none",boxShadow:"none",margin:0,padding:0,background:"transparent",minWidth:0,minHeight:0,maxWidth:"none",float:"none"},[ue(":where(button)")]:{cursor:"pointer",lineHeight:"inherit"},[ue(":where(h1, h2, h3, h4, h5, h6, p, ul, ol, figure)")]:{margin:0,padding:0,font:"inherit"},[ue(":where(a)")]:{color:"inherit",textDecoration:"inherit"},[ue(":focus-visible")]:{outline:"2px solid var(--__P__-ring)",outlineOffset:"2px"},[ue(":focus:not(:focus-visible)")]:{outline:"none"},[ue("svg.__P__-ui-icon")]:{display:"inline-block",width:"16px",height:"16px",flexShrink:0,fill:"none",stroke:"currentColor",pointerEvents:"none"},[ue(".__P__-ui-spin")]:{animation:"__P__-ui-spin 1s linear infinite"},[ue(".__P__-ui-sr-only")]:{position:"absolute",width:"1px",height:"1px",padding:0,margin:"-1px",overflow:"hidden",clip:"rect(0, 0, 0, 0)",whiteSpace:"nowrap"},[ue(".__P__-ui-muted")]:{color:"var(--__P__-muted-foreground)"},[ue(".__P__-ui-stack")]:{display:"flex",flexDirection:"column",gap:"16px"},[ue(".__P__-ui-row")]:{display:"flex",alignItems:"center",flexWrap:"wrap",gap:"8px"},"@keyframes __P__-ui-spin":{to:{transform:"rotate(360deg)"}},"@keyframes __P__-ui-fade-in":{from:{opacity:0},to:{opacity:1}},"@keyframes __P__-ui-pop-in":{from:{opacity:0,transform:"scale(0.96)"},to:{opacity:1,transform:"scale(1)"}},"@keyframes __P__-ui-slide-up":{from:{opacity:0,transform:"translateY(16px)"},to:{opacity:1,transform:"translateY(0)"}},"@media (prefers-reduced-motion: reduce)":{[Xo]:{animationDuration:"0.01ms !important",transitionDuration:"0.01ms !important"}}})),Jo=[te("viewport",0,`:host, :root { --__P__-vh: 1vh; }
@supports (height: 1dvh) {
  :host, :root { --__P__-vh: 1dvh; }
}
`),Nl,Ll,Ml],tr=(e,t)=>`color-mix(in srgb, var(${e}) ${t}%, transparent)`,Qo=te("button",100,ae({".__P__-ui-btn":{display:"inline-flex",alignItems:"center",justifyContent:"center",gap:"8px",height:"36px",padding:"0 16px",borderRadius:"calc(var(--__P__-radius) - 2px)",border:"1px solid transparent",fontSize:"14px",fontWeight:500,lineHeight:1,whiteSpace:"nowrap",textDecoration:"none",userSelect:"none",cursor:"pointer",transition:"background-color 0.15s, color 0.15s, border-color 0.15s, opacity 0.15s"},'.__P__-ui-btn:disabled, .__P__-ui-btn[aria-disabled="true"]':{opacity:.5,pointerEvents:"none"},".__P__-ui-btn[data-loading]":{opacity:.7},".__P__-ui-btn--default":{background:"var(--__P__-primary)",color:"var(--__P__-primary-foreground)",boxShadow:"0 1px 2px rgba(0,0,0,0.1)"},".__P__-ui-btn--default:hover":{background:tr("--__P__-primary",90)},".__P__-ui-btn--secondary":{background:"var(--__P__-secondary)",color:"var(--__P__-secondary-foreground)"},".__P__-ui-btn--secondary:hover":{background:tr("--__P__-secondary",80)},".__P__-ui-btn--outline":{background:"var(--__P__-background)",color:"var(--__P__-foreground)",borderColor:"var(--__P__-input)",boxShadow:"0 1px 2px rgba(0,0,0,0.05)"},".__P__-ui-btn--outline:hover, .__P__-ui-btn--ghost:hover":{background:"var(--__P__-accent)",color:"var(--__P__-accent-foreground)"},".__P__-ui-btn--ghost":{background:"transparent",color:"var(--__P__-foreground)"},".__P__-ui-btn--destructive":{background:"var(--__P__-destructive)",color:"var(--__P__-destructive-foreground)"},".__P__-ui-btn--destructive:hover":{background:tr("--__P__-destructive",90)},".__P__-ui-btn--link":{background:"transparent",color:"var(--__P__-primary)",textUnderlineOffset:"4px",padding:"0 4px"},".__P__-ui-btn--link:hover":{textDecoration:"underline"},".__P__-ui-btn--size-sm":{height:"32px",padding:"0 12px",fontSize:"13px",gap:"6px"},".__P__-ui-btn--size-lg":{height:"40px",padding:"0 32px"},".__P__-ui-btn--size-icon":{width:"36px",padding:0},".__P__-ui-btn__spinner + .__P__-ui-icon":{display:"none"}})),nr={display:"flex",width:"100%",height:"36px",padding:"4px 12px",border:"1px solid var(--__P__-input)",borderRadius:"calc(var(--__P__-radius) - 2px)",background:"transparent",color:"var(--__P__-foreground)",fontSize:"14px",lineHeight:"20px",boxShadow:"0 1px 2px rgba(0,0,0,0.05)",outline:"none",transition:"border-color 0.15s, box-shadow 0.15s"},rr=e=>({[`${e}::placeholder`]:{color:"var(--__P__-muted-foreground)",opacity:1},[`${e}:focus-visible`]:{outline:"none",borderColor:"var(--__P__-ring)",boxShadow:"0 0 0 1px var(--__P__-ring)"},[`${e}:disabled`]:{cursor:"not-allowed",opacity:.5},[`${e}[aria-invalid="true"]`]:{borderColor:"var(--__P__-danger)"},[`${e}[aria-invalid="true"]:focus-visible`]:{boxShadow:"0 0 0 1px var(--__P__-danger)"}}),or=te("input",110,ae({".__P__-ui-input":nr,...rr(".__P__-ui-input"),'.__P__-ui-input[type="file"]':{padding:"6px 12px",fontSize:"13px"},".__P__-ui-input::file-selector-button":{border:0,background:"transparent",color:"var(--__P__-foreground)",fontWeight:500,marginRight:"8px"}})),Rl=te("textarea",120,ae({".__P__-ui-textarea":{...nr,height:"auto",minHeight:"60px",padding:"8px 12px",resize:"vertical",fontFamily:"inherit"},...rr(".__P__-ui-textarea")})),Il=te("select",130,ae({".__P__-ui-select":{...nr,appearance:"none",WebkitAppearance:"none",paddingRight:"32px",backgroundImage:"var(--__P__-chevron)",backgroundRepeat:"no-repeat",backgroundPosition:"right 10px center",backgroundSize:"16px",cursor:"pointer",textOverflow:"ellipsis",whiteSpace:"nowrap",overflow:"hidden",minWidth:0},...rr(".__P__-ui-select"),".__P__-ui-select option":{background:"var(--__P__-popover)",color:"var(--__P__-popover-foreground)"},"@supports (appearance: base-select)":{".__P__-ui-select, .__P__-ui-select::picker(select)":{appearance:"base-select"},".__P__-ui-select":{display:"flex",alignItems:"center"},".__P__-ui-select selectedcontent, .__P__-ui-select > button":{display:"block",minWidth:0,overflow:"hidden",textOverflow:"ellipsis",whiteSpace:"nowrap"},".__P__-ui-select::picker-icon":{display:"none"},".__P__-ui-select::picker(select)":{marginBlock:"4px",padding:"4px",border:"1px solid var(--__P__-border)",borderRadius:"var(--__P__-radius)",background:"var(--__P__-popover)",color:"var(--__P__-popover-foreground)",boxShadow:"var(--__P__-shadow)",maxHeight:"min(320px, calc(60 * var(--__P__-vh, 1vh)))",overflowY:"auto",scrollbarWidth:"thin"},".__P__-ui-select option":{display:"flex",alignItems:"center",gap:"8px",minHeight:"32px",padding:"6px 8px",borderRadius:"calc(var(--__P__-radius) - 2px)",background:"transparent",fontSize:"14px",cursor:"pointer"},".__P__-ui-select option:is(:hover, :focus-visible)":{background:"var(--__P__-accent)",color:"var(--__P__-accent-foreground)",outline:"none"},".__P__-ui-select option:checked":{fontWeight:500},".__P__-ui-select option::checkmark":{order:1,marginLeft:"auto",color:"var(--__P__-primary)"},".__P__-ui-select option:disabled":{opacity:.5,cursor:"default"}}})),Dl=te("switch",150,ae({".__P__-ui-switch":{display:"inline-flex",alignItems:"center",flexShrink:0,width:"36px",height:"20px",border:"2px solid transparent",borderRadius:"9999px",background:"var(--__P__-input)",boxShadow:"0 1px 2px rgba(0,0,0,0.05)",cursor:"pointer",transition:"background-color 0.15s"},'.__P__-ui-switch[aria-checked="true"]':{background:"var(--__P__-primary)"},".__P__-ui-switch:disabled":{cursor:"not-allowed",opacity:.5},".__P__-ui-switch__thumb":{display:"block",width:"16px",height:"16px",borderRadius:"9999px",background:"var(--__P__-background)",boxShadow:"0 1px 3px rgba(0,0,0,0.3)",pointerEvents:"none",transition:"transform 0.15s"},'.__P__-ui-switch[aria-checked="true"] .__P__-ui-switch__thumb':{transform:"translateX(16px)"}})),Zo=te("field",170,ae({".__P__-ui-label":{display:"inline-block",fontSize:"14px",fontWeight:500,lineHeight:1,color:"var(--__P__-foreground)",cursor:"default"},".__P__-ui-label[for]":{cursor:"pointer"},".__P__-ui-label__required":{color:"var(--__P__-danger)"},".__P__-ui-field":{display:"flex",flexDirection:"column",gap:"8px"},".__P__-ui-field--horizontal":{flexDirection:"row",alignItems:"flex-start",gap:"12px"},".__P__-ui-field--horizontal > .__P__-ui-checkbox":{marginTop:"1px"},".__P__-ui-field__text":{display:"flex",flexDirection:"column",gap:"6px",minWidth:0,paddingTop:"1px"},".__P__-ui-field__description":{fontSize:"13px",lineHeight:1.4,color:"var(--__P__-muted-foreground)"},".__P__-ui-field__error":{fontSize:"13px",fontWeight:500,lineHeight:1.4,color:"var(--__P__-danger)"},".__P__-ui-field__error[hidden]":{display:"none"}})),ea=te("card",180,ae({".__P__-ui-card":{display:"flex",flexDirection:"column",border:"1px solid var(--__P__-border)",borderRadius:"calc(var(--__P__-radius) + 4px)",background:"var(--__P__-card)",color:"var(--__P__-card-foreground)",boxShadow:"0 1px 3px rgba(0,0,0,0.1)"},".__P__-ui-card__header":{display:"flex",alignItems:"flex-start",justifyContent:"space-between",gap:"12px",padding:"24px"},".__P__-ui-card__heading":{display:"flex",flexDirection:"column",gap:"6px",minWidth:0},".__P__-ui-card__title":{fontSize:"16px",fontWeight:600,lineHeight:1.2,letterSpacing:"-0.01em"},".__P__-ui-card__description":{fontSize:"14px",color:"var(--__P__-muted-foreground)"},".__P__-ui-card__content":{padding:"0 24px 24px"},".__P__-ui-card__footer":{display:"flex",alignItems:"center",gap:"8px",padding:"0 24px 24px"},".__P__-ui-card > .__P__-ui-card__content:first-child":{paddingTop:"24px"}})),ta=e=>({background:`color-mix(in srgb, var(${e}) 15%, transparent)`,color:`var(${e})`,borderColor:`color-mix(in srgb, var(${e}) 30%, transparent)`}),zl=te("badge",190,ae({".__P__-ui-badge":{display:"inline-flex",alignItems:"center",gap:"4px",padding:"2px 10px",border:"1px solid transparent",borderRadius:"calc(var(--__P__-radius) - 2px)",fontSize:"12px",fontWeight:600,lineHeight:"16px",whiteSpace:"nowrap"},".__P__-ui-badge svg.__P__-ui-icon":{width:"12px",height:"12px"},".__P__-ui-badge--default":{background:"var(--__P__-primary)",color:"var(--__P__-primary-foreground)"},".__P__-ui-badge--secondary":{background:"var(--__P__-secondary)",color:"var(--__P__-secondary-foreground)"},".__P__-ui-badge--outline":{borderColor:"var(--__P__-border)",color:"var(--__P__-foreground)"},".__P__-ui-badge--destructive":{background:"var(--__P__-destructive)",color:"var(--__P__-destructive-foreground)"},".__P__-ui-badge--success":ta("--__P__-success"),".__P__-ui-badge--warning":ta("--__P__-warning")})),Ol=te("tabs",210,ae({".__P__-ui-tabs":{display:"flex",flexDirection:"column",gap:"8px"},".__P__-ui-tabs__list":{display:"inline-flex",alignItems:"center",alignSelf:"flex-start",maxWidth:"100%",overflowX:"auto",height:"36px",padding:"4px",borderRadius:"var(--__P__-radius)",background:"var(--__P__-muted)",color:"var(--__P__-muted-foreground)"},".__P__-ui-tabs__trigger":{display:"inline-flex",alignItems:"center",justifyContent:"center",height:"100%",padding:"0 12px",borderRadius:"calc(var(--__P__-radius) - 2px)",fontSize:"14px",fontWeight:500,whiteSpace:"nowrap",transition:"background-color 0.15s, color 0.15s"},".__P__-ui-tabs__trigger:hover":{color:"var(--__P__-foreground)"},'.__P__-ui-tabs__trigger[aria-selected="true"]':{background:"var(--__P__-background)",color:"var(--__P__-foreground)",boxShadow:"0 1px 3px rgba(0,0,0,0.2)"},".__P__-ui-tabs__trigger:disabled":{opacity:.5,pointerEvents:"none"},".__P__-ui-tabs__panel":{outline:"none"},".__P__-ui-tabs__panel:focus-visible":{outline:"2px solid var(--__P__-ring)",outlineOffset:"2px"},".__P__-ui-tabs__panel[hidden]":{display:"none"}})),ar={overlay:100,modal:110,toast:200},Hl=te("dialog",220,ae({".__P__-ui-overlay":{position:"fixed",inset:0,zIndex:ar.overlay,background:"var(--__P__-overlay)",animation:"__P__-ui-fade-in 0.15s ease-out"},".__P__-ui-dialog":{position:"fixed",inset:0,zIndex:ar.modal,display:"flex",flexDirection:"column",gap:"16px",width:"calc(100% - 32px)",height:"fit-content",maxHeight:"calc(calc(100 * var(--__P__-vh, 1vh)) - 32px)",margin:"auto",padding:"24px",border:"1px solid var(--__P__-border)",borderRadius:"var(--__P__-radius)",background:"var(--__P__-background)",color:"var(--__P__-foreground)",boxShadow:"var(--__P__-shadow)",outline:"none",animation:"__P__-ui-pop-in 0.15s ease-out"},".__P__-ui-dialog--sm":{maxWidth:"400px"},".__P__-ui-dialog--md":{maxWidth:"512px"},".__P__-ui-dialog--lg":{maxWidth:"720px"},".__P__-ui-dialog--xl":{maxWidth:"960px"},".__P__-ui-dialog__header":{display:"flex",flexDirection:"column",gap:"6px",paddingRight:"24px"},".__P__-ui-dialog__title":{fontSize:"18px",fontWeight:600,lineHeight:1.2,letterSpacing:"-0.01em"},".__P__-ui-dialog__description":{fontSize:"14px",color:"var(--__P__-muted-foreground)"},".__P__-ui-dialog__body":{flex:"1 1 auto",minHeight:0,overflowY:"auto",margin:"0 -4px",padding:"0 4px"},".__P__-ui-dialog__footer":{display:"flex",flexWrap:"wrap",justifyContent:"flex-end",gap:"8px"},".__P__-ui-dialog__footer[hidden]":{display:"none"},".__P__-ui-dialog__close":{position:"absolute",top:"16px",right:"16px",display:"inline-flex",padding:"2px",borderRadius:"4px",color:"var(--__P__-foreground)",opacity:.7,transition:"opacity 0.15s"},".__P__-ui-dialog__close:hover":{opacity:1},"@media (max-width: 640px)":{".__P__-ui-dialog__footer":{flexDirection:"column-reverse",alignItems:"stretch"}}})),ql=te("toast",260,ae({".__P__-ui-toaster":{position:"fixed",right:"16px",bottom:"16px",zIndex:ar.toast,display:"flex",flexDirection:"column",gap:"8px",width:"360px",maxWidth:"calc(100vw - 32px)",margin:0,padding:0,listStyle:"none",pointerEvents:"none"},".__P__-ui-toast":{position:"relative",display:"flex",alignItems:"flex-start",gap:"12px",padding:"14px 36px 14px 16px",border:"1px solid var(--__P__-border)",borderRadius:"var(--__P__-radius)",background:"var(--__P__-background)",color:"var(--__P__-foreground)",boxShadow:"var(--__P__-shadow)",pointerEvents:"auto",animation:"__P__-ui-slide-up 0.2s ease-out",transition:"opacity 0.15s, transform 0.15s"},'.__P__-ui-toast[data-state="closed"]':{opacity:0,transform:"translateX(16px)"},".__P__-ui-toast--destructive":{background:"var(--__P__-destructive)",color:"var(--__P__-destructive-foreground)",borderColor:"var(--__P__-destructive)"},".__P__-ui-toast__icon":{marginTop:"2px"},".__P__-ui-toast--success .__P__-ui-toast__icon":{color:"var(--__P__-success)"},".__P__-ui-toast--warning .__P__-ui-toast__icon":{color:"var(--__P__-warning)"},".__P__-ui-toast__text":{display:"flex",flexDirection:"column",gap:"2px",flex:1,minWidth:0},".__P__-ui-toast__title":{fontSize:"14px",fontWeight:600},".__P__-ui-toast__description":{fontSize:"13px",opacity:.85,overflowWrap:"anywhere"},".__P__-ui-toast__close":{position:"absolute",top:"8px",right:"8px",display:"inline-flex",padding:"2px",borderRadius:"4px",opacity:.6},".__P__-ui-toast__close:hover":{opacity:1},".__P__-ui-toast__close svg.__P__-ui-icon":{width:"14px",height:"14px"},"@media (max-width: 640px)":{".__P__-ui-toaster":{left:"16px",right:"16px",width:"auto"}}})),Bl=te("progress",270,ae({".__P__-ui-progress":{position:"relative",width:"100%",height:"8px",overflow:"hidden",borderRadius:"9999px",background:"color-mix(in srgb, var(--__P__-primary) 20%, transparent)"},".__P__-ui-progress__indicator":{width:"100%",height:"100%",background:"var(--__P__-primary)",transition:"transform 0.3s ease"},'.__P__-ui-progress[data-state="indeterminate"] .__P__-ui-progress__indicator':{width:"40%",animation:"__P__-ui-progress-slide 1.2s ease-in-out infinite"},"@keyframes __P__-ui-progress-slide":{from:{transform:"translateX(-100%)"},to:{transform:"translateX(250%)"}}})),Fl=te("emptyState",300,ae({".__P__-ui-empty":{display:"flex",flexDirection:"column",alignItems:"center",justifyContent:"center",gap:"8px",padding:"32px 24px",border:"1px dashed var(--__P__-border)",borderRadius:"var(--__P__-radius)",textAlign:"center"},".__P__-ui-empty__icon":{display:"flex",alignItems:"center",justifyContent:"center",width:"48px",height:"48px",marginBottom:"8px",borderRadius:"9999px",background:"var(--__P__-muted)",color:"var(--__P__-muted-foreground)"},".__P__-ui-empty__icon svg.__P__-ui-icon":{width:"24px",height:"24px"},".__P__-ui-empty__title":{fontSize:"16px",fontWeight:600},".__P__-ui-empty__description":{maxWidth:"360px",fontSize:"14px",color:"var(--__P__-muted-foreground)"},".__P__-ui-empty__action":{marginTop:"8px"}}));function na(e){return e.nodeType===9}function ra(e){return na(e)?e:e.ownerDocument}function jl(e){if(!Array.isArray(e.adoptedStyleSheets))return null;const t=ra(e).defaultView?.CSSStyleSheet;for(const n of[t,typeof CSSStyleSheet>"u"?void 0:CSSStyleSheet])if(n)try{const r=new n;if(typeof r.replaceSync=="function")return r}catch{}return null}function Ul(e,t,n){try{t.replaceSync(n);const r=e;return r.adoptedStyleSheets.includes(t)||(r.adoptedStyleSheets=[t,...r.adoptedStyleSheets]),!0}catch{return!1}}function Wl(e){return na(e)?e.head??e.documentElement:e}function oa(e,t,n="adopted",r){let o=null,a=null,i="none",s=!1;const d=u=>{const p=ra(e);return a||(a=p.createElement("style"),a.id=t,r?.(a)),a.textContent!==u&&(a.textContent=u),a.isConnected||Wl(e).prepend(a),!0},c=u=>(o||(o=jl(e)),!!o&&Ul(e,o,u));return{get via(){return i},write(u){if(n==="style-first"&&!s){d(u);const p=a?.sheet;if(u.trim()&&(!p||p.cssRules.length===0)&&c(u)){s=!0,a?.remove(),i="adopted";return}i="style";return}if(c(u)){i="adopted";return}d(u),i="style"}}}const Kl=(e,t=0,n=1)=>Math.min(n,Math.max(t,e));function aa(e){const t=/^#?([0-9a-f]{3,8})$/i.exec(e.trim());if(!t||!t[1])return null;let n=t[1];if((n.length===3||n.length===4)&&(n=[...n].map(o=>o+o).join("")),n.length!==6&&n.length!==8)return null;const r=o=>parseInt(n.slice(o,o+2),16);return{r:r(0),g:r(2),b:r(4),a:n.length===8?r(6)/255:1}}function ir(e){const t=e.trim().toLowerCase();if(t==="white")return{r:255,g:255,b:255,a:1};if(t==="black")return{r:0,g:0,b:0,a:1};if(t.startsWith("#"))return aa(t);const n=/^rgba?\(\s*([\d.]+)(%?)\s*[,\s]\s*([\d.]+)(%?)\s*[,\s]\s*([\d.]+)(%?)\s*(?:[,/]\s*([\d.]+%?))?\s*\)$/.exec(t);if(!n)return null;const r=(i,s)=>Math.round(s?parseFloat(i??"0")*255/100:parseFloat(i??"0")),o=n[7];let a=o?o.endsWith("%")?parseFloat(o)/100:parseFloat(o):1;return Number.isFinite(a)||(a=1),{r:r(n[1],n[2]),g:r(n[3],n[4]),b:r(n[5],n[6]),a}}function ia({r:e,g:t,b:n}){const r=o=>{const a=o/255;return a<=.03928?a/12.92:((a+.055)/1.055)**2.4};return .2126*r(e)+.7152*r(t)+.0722*r(n)}const sr=e=>Math.round(Kl(e,0,255)).toString(16).padStart(2,"0");function lr(e,t,n){const r=ir(e)??{r:0,g:0,b:0},o=ir(t)??{r:0,g:0,b:0};return`#${sr(r.r+(o.r-r.r)*n)}${sr(r.g+(o.g-r.g)*n)}${sr(r.b+(o.b-r.b)*n)}`}function Vl(e){const t=ir(e);return t&&ia(t)>.4?"#111111":"#ffffff"}const Gl=[{id:"dark",label:"Dark",bg:"#111113",surface:"#1b1b1f",text:"#e6e6ea",accent:"#3ea6ff"},{id:"midnight",label:"Midnight (OLED black)",bg:"#000000",surface:"#0d0d0f",text:"#e4e4e7",accent:"#4cc2ff"},{id:"dim",label:"Dim blue",bg:"#15202b",surface:"#1c2a38",text:"#e1e8ed",accent:"#1d9bf0"},{id:"nord",label:"Nord",bg:"#2e3440",surface:"#3b4252",text:"#eceff4",accent:"#88c0d0"},{id:"dusk",label:"Dusk (violet)",bg:"#17141f",surface:"#221d2d",text:"#ece6f5",accent:"#c084fc"},{id:"forest",label:"Forest",bg:"#0f1712",surface:"#17221b",text:"#e3efe6",accent:"#4ade80"},{id:"rose",label:"Rose",bg:"#1a1215",surface:"#251a1e",text:"#f3e6ea",accent:"#fb7185"},{id:"coffee",label:"Coffee",bg:"#1c1714",surface:"#27201b",text:"#efe5da",accent:"#f0a35e"},{id:"sepia",label:"Sepia (light)",bg:"#efe6d6",surface:"#faf5eb",text:"#3d3326",accent:"#b5651d"},{id:"paper",label:"Soft light",bg:"#e9ecf0",surface:"#f6f7f9",text:"#1f2328",accent:"#0a7fd0"}],cr={blue:"#3b82f6",cyan:"#06b6d4",violet:"#8b5cf6"};function sa(e){const t=aa(e.bg);return t?ia(t)<.3:!0}function la(){return`${x}-root`}let Ie=null,dr=null;const Yl=new Map,ca=new WeakSet;let da=!1;function Xl(){return["all: initial","display: block","position: fixed","top: 0","left: 0","width: 0","height: 0","overflow: visible",`z-index: ${It().hostZIndex}`,`font: 400 14px/1.5 var(--${x}-font, system-ui, sans-serif)`,`color: var(--${x}-foreground, #fafafa)`].map(t=>`${t} !important`).join("; ")}function Jl(){const e=document.createElement("div");return e.id=la(),e.style.cssText=Xl(),e}const Ql=new Set(["VIDEO","IMG","CANVAS","IFRAME","EMBED","OBJECT","AUDIO"]);function Zl(){const e=document,t=e.fullscreenElement??e.webkitFullscreenElement??null;return t&&!Ql.has(t.tagName)?t:null}function ec(){const e=It();if(e.followFullscreen){const t=Zl();if(t)return t}return e.container?.()??document.documentElement}let ur=!1;function dn(){if(!Ie)return;const e=ec();if(!e){if(!ur){ur=!0;const t=new MutationObserver(()=>{document.documentElement&&(t.disconnect(),ur=!1,dn())});t.observe(document,{childList:!0})}return}Ie.parentNode!==e&&e.appendChild(Ie)}function un(){const e=window.visualViewport,t=ua();if(!t||!e)return;const r=typeof e.scale=="number"&&Math.abs(e.scale-1)>.01?0:Math.max(0,Math.round(window.innerHeight-e.height-e.offsetTop));t.style.setProperty(`--${x}-kb`,`${r}px`)}function ua(){const e=It().root;return e?e().host:Ie}function pa(){da||(da=!0,document.addEventListener("fullscreenchange",dn),document.addEventListener("webkitfullscreenchange",dn),window.visualViewport?.addEventListener("resize",un),window.visualViewport?.addEventListener("scroll",un))}function ha(e){if(se(...Jo),ca.has(e))return e;ca.add(e);const t=oa(e,`${x}-kit-shadow-styles`);return Ko({update:()=>t.write(Wo())}),e}function $e(){const e=It().root;if(e){const r=ha(e());return pa(),un(),r}const t=document.getElementById(la());t&&t!==Ie&&t.shadowRoot?Ie=t:t&&t!==Ie&&t.remove(),Ie||(Ie=Jl()),dn(),pa();const n=Ie.shadowRoot??Ie.attachShadow({mode:"open"});return ha(n),fa(),un(),n}function tc(){return $e().host}function fa(){const e=ua();e&&(dr?e.dataset.theme=dr:delete e.dataset.theme,delete e.dataset.accent,Yl.forEach((t,n)=>e.dataset[n]=t))}function ke(e,t){return wl(e,t),$e()}function pr(e){return $e().appendChild(e),e}function nc(e){dr=e,$e(),fa()}let ga=!1;function ht(e={}){if(!ga){ga=!0,se(...Jo);const t=oa(document,`${x}-kit-styles`,e.mode??"style-first",e.onStyleElement);Ko({update:()=>t.write(El(Wo()))})}return $e()}function zt(e=[],t={}){const n=h(t.tag??"div",{className:de(`${x}-scope`,t.className)},e);return t.theme&&(n.dataset.theme=t.theme),n}const rc=["a[href]","button:not([disabled])",'input:not([disabled]):not([type="hidden"])',"select:not([disabled])","textarea:not([disabled])",'[tabindex]:not([tabindex="-1"])'].join(",");function _a(e){return Array.from(e.querySelectorAll(rc)).filter(t=>t.getClientRects().length>0&&!t.closest("[inert]"))}function oc(e,t={}){const n=Vo(),r=o=>{if(o.key!=="Tab")return;const a=_a(e);if(!a.length){o.preventDefault(),e.focus();return}const i=a[0],s=a[a.length-1],d=Vo(),c=!!d&&e.contains(d);o.shiftKey&&(d===i||!c)?(o.preventDefault(),s?.focus()):!o.shiftKey&&(d===s||!c)&&(o.preventDefault(),i?.focus())};return e.addEventListener("keydown",r),e.hasAttribute("tabindex")||(e.tabIndex=-1),requestAnimationFrame(()=>{(t.initialFocus??_a(e)[0]??e).focus({preventScroll:!0})}),()=>{e.removeEventListener("keydown",r),t.restoreFocus!==!1&&n?.isConnected&&n.focus({preventScroll:!0})}}const bt=[];let pn=!1;function ma(){return bt[bt.length-1]}function xa(e){const t=ma();!t||e.key!=="Escape"||t.escape===!1||e.defaultPrevented||(e.stopPropagation(),e.preventDefault(),t.onDismiss("escape"))}function hn(e){const t=ma();if(!t||t.outside===!1||(t.outsideEvent??"pointerdown")!==e.type)return;const n=e.composedPath(),r=[t.element,...t.ignore??[]].some(a=>a&&n.includes(a)),o=n.some(a=>Wn(a)&&a.hasAttribute(`data-${x}-dismiss-ignore`));!r&&!o&&t.onDismiss("outside")}function ac(e,t){const n={element:e,...t};return bt.push(n),pn||(document.addEventListener("keydown",xa,!0),document.addEventListener("pointerdown",hn,!0),document.addEventListener("click",hn,!0),pn=!0),()=>{const r=bt.indexOf(n);r>=0&&bt.splice(r,1),!bt.length&&pn&&(document.removeEventListener("keydown",xa,!0),document.removeEventListener("pointerdown",hn,!0),document.removeEventListener("click",hn,!0),pn=!1)}}let hr=0,ba="";function va(e){const t=document.documentElement;e&&hr++===0?(ba=t.style.overflow,t.style.overflow="hidden"):!e&&hr>0&&--hr===0&&(t.style.overflow=ba)}function ic(e,t={}){const n=h("div",{className:`${x}-ui-overlay`});n.setAttribute("aria-hidden","true"),n.addEventListener("click",s=>{s.target===n&&t.closeOnOverlay!==!1&&a()});let r=[],o=!1;const a=()=>{o&&(o=!1,r.forEach(s=>s()),r=[],n.remove(),e.remove(),va(!1),t.onClose?.())};return{open:()=>{o||(o=!0,pr(n),pr(e),va(!0),r.push(oc(e,t.initialFocus?{initialFocus:t.initialFocus}:{}),ac(e,{escape:t.closeOnEscape!==!1,outside:!1,onDismiss:a})),t.onOpen?.())},close:a,isOpen:()=>o}}const sc=new WeakMap;function ya(e,t){sc.set(e,t)}const lc=new Set,cc=new Set;function dc(){lc.forEach(e=>e.redraw()),cc.forEach(e=>e())}const fr=":host, .__P__-scope, .__P__-tokens",fn=e=>`:host([data-motion="${e}"]), .__P__-scope[data-motion="${e}"]`,uc="linear(0, 0.04, 0.139, 0.271, 0.417, 0.561, 0.693, 0.807, 0.9, 0.971, 1.023, 1.056, 1.076, 1.083, 1.082, 1.075, 1.065, 1.053, 1.041, 1.029, 1.019, 1.011, 1.004, 0.999, 1)",wa="cubic-bezier(0.34, 1.56, 0.64, 1)",gr="cubic-bezier(0.22, 1, 0.36, 1)",T={spring:`var(--__P__-ease-spring, ${wa})`,out:`var(--__P__-ease-out, ${gr})`,in:"var(--__P__-ease-in, cubic-bezier(0.4, 0, 1, 1))",fast:"var(--__P__-dur-fast, 140ms)",dur:"var(--__P__-dur, 240ms)",slow:"var(--__P__-dur-slow, 420ms)",k:"var(--__P__-motion, 1)"},ka={"--__P__-dur-fast":"0s","--__P__-dur":"0s","--__P__-dur-slow":"0s","--__P__-motion":0},it=te("motion-tokens",19,ae({[fr]:{"--__P__-ease-spring":wa,"--__P__-ease-out":gr,"--__P__-ease-in":"cubic-bezier(0.4, 0, 1, 1)","--__P__-dur-fast":"140ms","--__P__-dur":"240ms","--__P__-dur-slow":"420ms","--__P__-motion":1},"@supports (transition-timing-function: linear(0, 1))":{[fr]:{"--__P__-ease-spring":uc}},[fn("subtle")]:{"--__P__-ease-spring":gr,"--__P__-motion":.4},[fn("off")]:ka,"@media (prefers-reduced-motion: reduce)":{[`${fr}, ${fn("full")}, ${fn("subtle")}`]:ka},"@keyframes __P__-ui-m-pop-in":{from:{opacity:0,transform:"translate(calc(var(--__P__-m-dx, 0px) * var(--__P__-motion, 1)), calc(var(--__P__-m-dy, 0px) * var(--__P__-motion, 1))) scale(calc(1 - 0.1 * var(--__P__-motion, 1)))"}},"@keyframes __P__-ui-m-pop-out":{to:{opacity:0,transform:"scale(calc(1 - 0.05 * var(--__P__-motion, 1)))"}},"@keyframes __P__-ui-m-fade-in":{from:{opacity:0}},"@keyframes __P__-ui-m-fade-out":{to:{opacity:0}},"@keyframes __P__-ui-m-draw":{to:{strokeDashoffset:0}}})),Pa=':not(:disabled):not([aria-disabled="true"])',pc=te("button-motion",105,ae({".__P__-ui-btn":{transition:`background-color 0.15s, color 0.15s, border-color 0.15s, opacity 0.15s, box-shadow ${T.fast}, transform ${T.dur} ${T.spring}`,WebkitTapHighlightColor:"transparent"},"@media (hover: hover)":{[`.__P__-ui-btn${Pa}:not(.__P__-ui-btn--link):hover`]:{transform:`translateY(calc(-1px * ${T.k}))`}},[`.__P__-ui-btn${Pa}:active`]:{transform:`scale(calc(1 - 0.04 * ${T.k}))`,transitionDuration:`0.15s, 0.15s, 0.15s, 0.15s, ${T.fast}, 60ms`},".__P__-ui-btn > .__P__-ui-btn__spinner.__P__-ui-spin":{animation:`__P__-ui-spin 0.8s linear infinite, __P__-ui-m-pop-in ${T.dur} ${T.spring}`},".__P__-ui-btn > *":{transition:`opacity ${T.fast} ${T.out}, transform ${T.dur} ${T.spring}`},".__P__-ui-btn[data-success]":{position:"relative"},'.__P__-ui-btn[data-success="in"]':{background:"var(--__P__-success)",borderColor:"transparent",color:"#ffffff",opacity:1},'.__P__-ui-btn[data-success="in"] > :not(.__P__-ui-btn__check)':{opacity:0,transform:`scale(calc(1 - 0.4 * ${T.k}))`},".__P__-ui-btn > .__P__-ui-btn__check":{position:"absolute",inset:0,margin:"auto",animation:`__P__-ui-m-pop-in ${T.slow} ${T.spring}`},".__P__-ui-btn > .__P__-ui-btn__check path":{strokeDasharray:24,strokeDashoffset:24,animation:`__P__-ui-m-draw ${T.dur} ${T.out} calc(${T.fast} / 2) forwards`},'.__P__-ui-btn[data-success="out"] > .__P__-ui-btn__check':{animation:`__P__-ui-m-pop-out ${T.fast} ${T.in} forwards`}})),hc=["full","subtle","off"];function fc(){return"full"}function Ca(e){if(Cl())return"off";let t=e??null;for(;t;){const n=t.closest("[data-motion]")?.getAttribute("data-motion");if(n&&hc.includes(n))return n;const r=t.getRootNode();t=r.nodeType===11&&"host"in r?r.host:null}return fc()}const Sa=160,gn=new WeakMap,Ea=new WeakSet;function $a(e){e.dataset.state==="closed"&&delete e.dataset.state,e.inert=!1}function _r(e){const t=gn.get(e);return t===void 0?!1:(clearTimeout(t),gn.delete(e),$a(e),!0)}function gc(e,t,n=Sa){if(_r(e),!e.isConnected||Ca(e)==="off"){t();return}e.dataset.state="closed",e.inert=!0,gn.set(e,window.setTimeout(()=>{gn.delete(e),$a(e),t()},n))}function Aa(e,t=Sa){Ea.has(e)||(Ea.add(e),e.remove=()=>gc(e,()=>Element.prototype.remove.call(e),t))}function _c(e){let t=null;return Aa(e),{options:n=>({...n,onOpen:()=>{const r=e.previousElementSibling;r?.classList.contains(`${x}-ui-overlay`)&&(t=r,Aa(t)),n.onOpen?.()}}),open:n=>()=>{_r(e),t&&_r(t),n()}}}function F(e={}){se(Qo,it,pc);const{variant:t="default",size:n="default"}=e,r=de(`${x}-ui-btn`,`${x}-ui-btn--${t}`,`${x}-ui-btn--size-${n}`,e.className);let o;if("href"in e&&e.href!==void 0){const a=h("a",{href:e.href,className:r});e.target&&(a.target=e.target),e.target==="_blank"&&(a.rel="noopener noreferrer"),e.download&&a.setAttribute("download",e.download===!0?"":e.download),e.disabled&&a.setAttribute("aria-disabled","true"),o=a}else{const a=e;o=h("button",{type:a.type??"button",className:r,disabled:!!a.disabled})}return e.id&&(o.id=e.id),e.title&&(o.title=e.title),e.ariaLabel&&o.setAttribute("aria-label",e.ariaLabel),e.onClick&&o.addEventListener("click",e.onClick),e.icon&&o.append(typeof e.icon=="string"?ge(e.icon):e.icon),e.label&&o.append(h("span",{textContent:e.label})),e.iconRight&&o.append(ge(e.iconRight)),o instanceof HTMLButtonElement&&e.loading&&mc(o,!0),o}function mc(e,t){e.querySelector(`:scope > .${x}-ui-btn__spinner`)||(e.dataset.wasDisabled=String(e.disabled),e.prepend(ge("loader-circle",`${x}-ui-spin ${x}-ui-btn__spinner`)),e.disabled=!0),e.toggleAttribute("data-loading",t),e.setAttribute("aria-busy",String(t))}function mr(e,t){t.id&&(e.id=t.id),t.name&&(e.name=t.name),t.value!==void 0&&(e.value=t.value),t.disabled&&(e.disabled=!0),t.required&&(e.required=!0),t.readOnly&&!(e instanceof HTMLSelectElement)&&(e.readOnly=!0),t.placeholder&&!(e instanceof HTMLSelectElement)&&(e.placeholder=t.placeholder),t.invalid&&e.setAttribute("aria-invalid","true"),t.ariaLabel&&e.setAttribute("aria-label",t.ariaLabel),t.key&&(e.dataset.key=t.key),t.onInput&&e.addEventListener("input",n=>t.onInput(e.value,n)),t.onChange&&e.addEventListener("change",n=>t.onChange(e.value,n))}function je(e={}){se(or);const t=h("input",{type:e.type??"text",className:de(`${x}-ui-input`,e.className)});return e.min!==void 0&&(t.min=String(e.min)),e.max!==void 0&&(t.max=String(e.max)),e.step!==void 0&&(t.step=String(e.step)),e.autocomplete&&(t.autocomplete=e.autocomplete),mr(t,e),t}function ft(e={}){se(or,Rl);const t=h("textarea",{className:de(`${x}-ui-textarea`,e.className),rows:e.rows??3});return e.resize&&(t.style.resize=e.resize),mr(t,e),t}function xc(e){se(or,Il);const t=h("select",{className:de(`${x}-ui-select`,e.className)},e.options.map(n=>{const r=typeof n=="string"?{value:n}:n;return h("option",{value:r.value,textContent:r.label??r.value,disabled:!!r.disabled})}));return mr(t,e),t}function Ta(e,t){return{[e]:{position:"relative",isolation:"isolate"},[`${e}[data-pill]::before`]:{content:'""',position:"absolute",top:0,left:0,zIndex:-1,width:"var(--__P__-pill-w, 0px)",height:"var(--__P__-pill-h, 0px)",translate:"var(--__P__-pill-x, 0px) var(--__P__-pill-y, 0px)",borderRadius:"calc(var(--__P__-radius) - 2px)",background:"var(--__P__-background)",boxShadow:"0 1px 3px rgba(0,0,0,0.2)",pointerEvents:"none"},[`${e}[data-pill="on"]::before`]:{transition:`translate ${T.slow} ${T.spring}, width ${T.slow} ${T.spring}, height ${T.slow} ${T.spring}`},[`${e}[data-pill] ${t}`]:{background:"transparent",boxShadow:"none"}}}const Na=`scaleX(calc(1 + 0.25 * ${T.k}))`,bc=te("switch-motion",155,ae({".__P__-ui-switch":{transition:`background-color ${T.dur} ${T.out}`,WebkitTapHighlightColor:"transparent"},".__P__-ui-switch__thumb":{transformOrigin:"left center",transition:`transform ${T.slow} ${T.spring}`},'.__P__-ui-switch[aria-checked="true"] .__P__-ui-switch__thumb':{transformOrigin:"right center"},".__P__-ui-switch:active:not(:disabled) .__P__-ui-switch__thumb":{transform:Na,transitionDuration:T.dur},'.__P__-ui-switch[aria-checked="true"]:active:not(:disabled) .__P__-ui-switch__thumb':{transform:`translateX(16px) ${Na}`}}));function pe(e={}){se(Dl,it,bc);const t=h("button",{type:"button",className:de(`${x}-ui-switch`,e.className),disabled:!!e.disabled},[h("span",{className:`${x}-ui-switch__thumb`})]);return t.setAttribute("role","switch"),e.id&&(t.id=e.id),e.ariaLabel&&t.setAttribute("aria-label",e.ariaLabel),vt(t,!!e.checked),e.key&&(t.dataset.key=e.key),ya(t,{get:()=>String(_n(t)),set:n=>vt(t,n==="true")}),t.addEventListener("click",()=>{vt(t,!_n(t)),e.onChange?.(_n(t))}),t}function _n(e){return e.getAttribute("aria-checked")==="true"}function vt(e,t){e.setAttribute("aria-checked",String(t)),e.dataset.state=t?"checked":"unchecked"}function vc(e){se(Zo);const t=h("label",{className:de(`${x}-ui-label`,e.className)},[e.text]);return e.htmlFor&&(t.htmlFor=e.htmlFor),e.required&&t.append(h("span",{className:`${x}-ui-label__required`,textContent:" *"})),t}function yc(e){return e.matches("input, select, textarea, button")?e:e.querySelector("input, select, textarea, button")??e}function yt(e){se(Zo);const t=e.group?e.control:yc(e.control);t.id||(t.id=Yn(`${x}-ui-field`));const n=`${t.id}-desc`,r=`${t.id}-err`,o=e.label?vc({text:e.label,htmlFor:e.group?void 0:t.id,required:e.required}):null;e.group?(t.setAttribute("role",t.getAttribute("role")||"group"),o&&(o.id=`${t.id}-label`,t.setAttribute("aria-labelledby",o.id))):o&&t.tagName==="BUTTON"&&(o.id=`${t.id}-label`,t.setAttribute("aria-labelledby",o.id));const a=e.description?h("p",{id:n,className:`${x}-ui-field__description`,textContent:e.description}):null,i=h("p",{id:r,className:`${x}-ui-field__error`});i.setAttribute("role","alert");const s=e.orientation==="horizontal",d=s?h("div",{className:`${x}-ui-field__text`},[o,a,i]):null,c=h("div",{className:de(`${x}-ui-field`,s&&`${x}-ui-field--horizontal`,e.className)},s?[e.control,d]:[o,e.control,a,i]);return c.dataset.control=t.id,wc(c,e.error??null),c}function wc(e,t){const n=e.dataset.control?e.querySelector(`#${CSS.escape(e.dataset.control)}`):null,r=e.querySelector(`.${x}-ui-field__error`);if(!n||!r)return;r.textContent=t??"",r.hidden=!t;const o=[e.querySelector(`.${x}-ui-field__description`)?.id,t?r.id:null].filter(Boolean);o.length?n.setAttribute("aria-describedby",o.join(" ")):n.removeAttribute("aria-describedby"),t?n.setAttribute("aria-invalid","true"):n.removeAttribute("aria-invalid")}const Ot=(e,t)=>(n=[],r={})=>(se(ea),h(e,{className:de(`${x}-ui-card__${t}`,r.className)},typeof n=="string"?[n]:n)),kc=Ot("div","header"),Pc=Ot("h3","title"),Cc=Ot("p","description"),Sc=Ot("div","content"),Ec=Ot("div","footer");function Ve(e={}){se(ea);const n=e.title||e.description||e.headerAction?kc([h("div",{className:`${x}-ui-card__heading`},[e.title?Pc(e.title):null,e.description?Cc(e.description):null]),e.headerAction]):null;return h("div",{className:de(`${x}-ui-card`,e.className)},[n,e.content?Sc(e.content):null,e.footer?Ec(e.footer):null])}function wt(e){se(zl);const t=h("span",{className:de(`${x}-ui-badge`,`${x}-ui-badge--${e.variant??"default"}`,e.className)},[e.icon?ge(e.icon,e.iconClassName):null,e.text]);return e.title&&(t.title=e.title),t}const $c=te("tabs-motion",215,ae({...Ta(".__P__-ui-tabs__list",'.__P__-ui-tabs__trigger[aria-selected="true"]'),".__P__-ui-tabs__trigger":{transition:`color 0.15s, transform ${T.dur} ${T.spring}`},".__P__-ui-tabs__trigger:active":{transform:`scale(calc(1 - 0.04 * ${T.k}))`},".__P__-ui-tabs__panel:not([hidden])":{animation:`__P__-ui-m-fade-in ${T.dur} ${T.out}`}}));function Ac(e,t){let n=0,r=0,o=e;for(;o&&o!==t;){n+=o.offsetLeft,r+=o.offsetTop;const a=o.offsetParent;a&&a!==t&&(n+=a.clientLeft,r+=a.clientTop),o=a}return[n,r]}function La(e,t,n=[]){let r=null;const o=()=>{const i=t();if(!i){delete e.dataset.pill;return}if(!i.offsetWidth)return;const s=(u,p)=>e.style.setProperty(`--${x}-pill-${u}`,`${p}px`);e.dataset.pill==="on"&&i!==r&&(e.dataset.pillMove=e.dataset.pillMove==="a"?"b":"a"),r=i;const[d,c]=Ac(i,e);s("x",d),s("y",c),s("w",i.offsetWidth),s("h",i.offsetHeight),e.dataset.pill!=="on"&&(e.dataset.pill="still",e.offsetWidth,e.dataset.pill="on")};let a=null;return typeof ResizeObserver=="function"&&(a=new ResizeObserver(()=>o()),a.observe(e),n.forEach(i=>a?.observe(i))),Object.assign(o,{disconnect:()=>a?.disconnect()})}const Tc={box:e=>`.__P__-ui-seg--${e}`,item:".__P__-ui-seg__item",active:'[aria-checked="true"]'},Nc={box:e=>`.__P__-ui-tabs--${e} > .__P__-ui-tabs__list`,item:".__P__-ui-tabs__trigger",active:'[aria-selected="true"]'};function Ma(e){const t=r=>`${e.box(r)} ${e.item}${e.active}`,n=r=>`${e.box(r)}[data-pill]::before`;return String.raw`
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
`}const Ra=e=>String.raw`
@keyframes ${e} {
  0% { scale: 1 1; }
  35% { scale: var(--__P__-pill-sx) var(--__P__-pill-sy); }
  100% { scale: 1 1; }
}`,Ia=te("switch-looks",325,String.raw`
:is(.__P__-ui-seg, .__P__-ui-tabs__list, .__P__-ui-nav__list) {
  --__P__-pill-sx: calc(1 + 0.1 * ${T.k});
  --__P__-pill-sy: calc(1 - 0.12 * ${T.k});
}
:is(.__P__-ui-seg--vertical, .__P__-ui-nav__list) {
  --__P__-pill-sx: calc(1 - 0.05 * ${T.k});
  --__P__-pill-sy: calc(1 + 0.12 * ${T.k});
}
:is(.__P__-ui-seg, .__P__-ui-tabs__list, .__P__-ui-nav__list)[data-pill-move="a"]::before { animation: __P__-ui-pill-squash-a ${T.slow} ${T.out}; }
:is(.__P__-ui-seg, .__P__-ui-tabs__list, .__P__-ui-nav__list)[data-pill-move="b"]::before { animation: __P__-ui-pill-squash-b ${T.slow} ${T.out}; }
${Ra("__P__-ui-pill-squash-a")}
${Ra("__P__-ui-pill-squash-b")}

.__P__-ui-seg--vertical { flex-direction: column; align-items: stretch; height: auto; }
.__P__-ui-seg--vertical .__P__-ui-seg__item { justify-content: flex-start; min-height: 30px; height: auto; flex: 0 0 auto; }

/* The chosen item's icon pops once when it is picked */
:is(.__P__-ui-seg__item[aria-checked="true"], .__P__-ui-tabs__trigger[aria-selected="true"]) > .__P__-ui-icon { animation: __P__-ui-look-pop ${T.dur} ${T.spring}; }
@keyframes __P__-ui-look-pop { 40% { scale: calc(1 + 0.22 * ${T.k}); } }
.__P__-ui-tabs__trigger { gap: 6px; }
.__P__-ui-tabs__trigger > .__P__-ui-icon { width: 16px; height: 16px; flex-shrink: 0; }
${Ma(Tc)}
${Ma(Nc)}
`);function Da(e){se(Ol,it,$c,Ia);const t=Yn(`${x}-ui-tabs`),n=h("div",{className:`${x}-ui-tabs__list`});n.setAttribute("role","tablist"),e.ariaLabel&&n.setAttribute("aria-label",e.ariaLabel);const r=h("div",{className:de(`${x}-ui-tabs`,e.variant&&e.variant!=="pill"&&`${x}-ui-tabs--${e.variant}`,e.className)},[n]),o=e.items.map((d,c)=>{const u=h("button",{type:"button",id:`${t}-tab-${c}`,className:`${x}-ui-tabs__trigger`,textContent:d.label,disabled:!!d.disabled});d.icon&&u.prepend(ge(d.icon));const p=h("div",{id:`${t}-panel-${c}`,className:`${x}-ui-tabs__panel`,tabIndex:0});return u.setAttribute("role","tab"),u.setAttribute("aria-controls",p.id),p.setAttribute("role","tabpanel"),p.setAttribute("aria-labelledby",u.id),n.append(u),r.append(p),{item:d,tab:u,panel:p,rendered:!1}}),a=(d,c=!1,u=!0)=>{for(const p of o){const f=p.item.value===d;p.tab.setAttribute("aria-selected",String(f)),p.tab.tabIndex=f?0:-1,p.tab.dataset.state=f?"active":"inactive",p.panel.hidden=!f,f&&!p.rendered&&(p.panel.append(...Xn(p.item.content).filter(g=>!!g)),p.rendered=!0),f&&c&&p.tab.focus()}r.dataset.value=d,i(),u&&e.onChange?.(d)},i=La(n,()=>o.find(d=>d.item.value===r.dataset.value)?.tab,o.map(d=>d.tab));o.forEach(({item:d,tab:c})=>c.addEventListener("click",()=>a(d.value))),n.addEventListener("keydown",d=>{const c=o.filter(g=>!g.item.disabled),u=c.findIndex(g=>g.tab===d.target);if(u<0)return;const p={ArrowRight:(u+1)%c.length,ArrowLeft:(u-1+c.length)%c.length,Home:0,End:c.length-1};if(!(d.key in p))return;d.preventDefault();const f=c[p[d.key]??0];f&&a(f.item.value,!0)});const s=e.value??e.items.find(d=>!d.disabled)?.value;return s!==void 0&&a(s,!1,!1),r}const Lc=te("dialog-motion",225,ae({".__P__-ui-overlay":{animation:`__P__-ui-m-fade-in ${T.dur} ${T.out}`},'.__P__-ui-overlay[data-state="closed"]':{animation:`__P__-ui-m-fade-out ${T.fast} ${T.in} forwards`},".__P__-ui-dialog":{"--__P__-m-dy":"12px",animation:`__P__-ui-m-pop-in ${T.slow} ${T.spring}`},'.__P__-ui-dialog[data-state="closed"]':{animation:`__P__-ui-m-pop-out ${T.fast} ${T.in} forwards`,pointerEvents:"none"}}));function Mc(e,t,n){const r=Yn(`${x}-ui-dialog`);e.setAttribute("role","dialog"),e.setAttribute("aria-modal","true"),e.setAttribute("aria-labelledby",`${r}-title`);const o=t.description?h("p",{id:`${r}-desc`,className:`${x}-ui-dialog__description`,textContent:t.description}):null;o&&e.setAttribute("aria-describedby",o.id);const a=h("div",{className:`${x}-ui-dialog__body`},t.content?Xn(t.content):[]),i=h("div",{className:`${x}-ui-dialog__footer`},t.footer??[]);t.footer||(i.hidden=!0);const s=t.showClose===!1?null:h("button",{type:"button",className:`${x}-ui-dialog__close`,onClick:n},[ge("x")]);return s?.setAttribute("aria-label",Dt("close")),e.append(h("div",{className:`${x}-ui-dialog__header`},[h("h2",{id:`${r}-title`,className:`${x}-ui-dialog__title`,textContent:t.title}),o]),a,i,...s?[s]:[]),{body:a,footer:i}}function Ht(e){se(Hl,it,Lc);const t=h("div",{className:de(`${x}-ui-dialog`,`${x}-ui-dialog--${e.size??"md"}`,e.className)}),n=_c(t),r=ic(t,n.options(e)),{body:o,footer:a}=Mc(t,e,r.close);return{...r,open:n.open(r.open),element:t,body:o,footer:a}}const kt="var(--__P__-toast-i, 0)",xr="var(--__P__-toast-dx, 0px)",Rc=`translateX(${xr}) translateY(calc(${kt} * -10px)) scale(calc(1 - ${kt} * 0.05))`,Ic=`translateX(${xr}) translateY(calc(var(--__P__-toast-y, 0px) * -1))`,za=`translateX(calc(${xr} + var(--__P__-toast-out, 16px)))`,Oa=".__P__-ui-toaster:is(:hover, :focus-within)",Dc=te("toast-motion",265,ae({".__P__-ui-toaster":{display:"grid",alignItems:"end",gap:0},".__P__-ui-toast":{gridArea:"1 / 1",zIndex:`calc(100 - ${kt})`,transformOrigin:"bottom center",transform:Rc,opacity:`clamp(0, calc(3 - ${kt}), 1)`,touchAction:"pan-y",animation:`__P__-ui-m-toast-in ${T.slow} ${T.spring}`,transition:`transform ${T.slow} ${T.spring}, opacity ${T.dur} ${T.out}`},".__P__-ui-toast::after":{content:'""',position:"absolute",left:0,right:0,top:"100%",height:"8px"},[`${Oa} .__P__-ui-toast:not([data-state="closed"])`]:{transform:Ic,opacity:1},'.__P__-ui-toaster .__P__-ui-toast[data-state="closed"]':{opacity:0,transform:`${za} translateY(calc(${kt} * -10px)) scale(calc(0.95 - ${kt} * 0.05))`,transition:`transform ${T.dur} ${T.in}, opacity ${T.fast} ${T.in}`},[`${Oa} .__P__-ui-toast[data-state="closed"]`]:{transform:`${za} translateY(calc(var(--__P__-toast-y, 0px) * -1)) scale(0.95)`},".__P__-ui-toaster .__P__-ui-toast[data-swiping]":{transition:"none",animation:"none"},"@keyframes __P__-ui-m-toast-in":{from:{opacity:0,transform:`translateY(calc(100% * ${T.k})) scale(calc(1 - 0.1 * ${T.k}))`}}})),zc=4,Oc={success:"check",destructive:"circle-x",warning:"triangle-alert",loading:"loader-circle"};let Pt=null;function Hc(){return Pt?.isConnected?Pt:(Pt=h("ol",{className:`${x}-ui-toaster`}),Pt.setAttribute("aria-label",Dt("notifications")),Pt.setAttribute(`data-${x}-dismiss-ignore`,""),pr(Pt))}function qc(e,t){const n=h("a",{href:e.href,target:"_blank",rel:"noopener noreferrer",className:`${x}-ui-btn ${x}-ui-btn--outline ${x}-ui-btn--size-sm`,textContent:e.label});return n.addEventListener("click",t),n}const Bc=8;function br(e){let t=0,n=0;for(const r of Array.from(e.children))r.dataset.state!=="closed"&&(r.style.setProperty(`--${x}-toast-i`,String(n++)),r.style.setProperty(`--${x}-toast-y`,`${t}px`),t+=r.offsetHeight+Bc)}function Fc(e,t){const n=`--${x}-toast-dx`;let r=0,o=0,a=0,i=null;e.addEventListener("pointerdown",d=>{d.pointerType==="mouse"||e.dataset.state==="closed"||d.target.closest("button, a")||(i=d.pointerId,r=d.clientX,o=d.timeStamp,a=0)}),e.addEventListener("pointermove",d=>{d.pointerId===i&&(a=d.clientX-r,!("swiping"in e.dataset)&&Math.abs(a)>6&&(e.dataset.swiping="",e.setPointerCapture?.(d.pointerId)),"swiping"in e.dataset&&e.style.setProperty(n,`${a}px`))});const s=d=>{if(d.pointerId!==i||(i=null,!("swiping"in e.dataset)))return;delete e.dataset.swiping;const c=Math.abs(a)/Math.max(1,d.timeStamp-o);d.type==="pointerup"&&(Math.abs(a)>80||Math.abs(a)>24&&c>.5)?(e.style.setProperty(`--${x}-toast-out`,a>0?"110%":"-110%"),t()):e.style.setProperty(n,"0px")};e.addEventListener("pointerup",s),e.addEventListener("pointercancel",s)}function X(e){se(Qo,ql,it,Dc);const t=Hc(),n=h("li",{className:`${x}-ui-toast`});let r={...e},o=0,a=0,i=0;const s=()=>{clearTimeout(o),n.isConnected&&(n.dataset.state="closed",br(t),setTimeout(()=>n.remove(),Ca(n)==="off"?150:240))},d=u=>{clearTimeout(o),a=u,i=Date.now(),u>0&&(o=window.setTimeout(s,u))},c=()=>{const u=r.variant??"default";n.className=de(`${x}-ui-toast`,`${x}-ui-toast--${u}`,r.className),n.setAttribute("role",u==="destructive"?"alert":"status"),n.setAttribute("aria-live",u==="destructive"?"assertive":"polite");const p=Oc[u],f=h("button",{type:"button",className:`${x}-ui-toast__close`,onClick:s},[ge("x")]);f.setAttribute("aria-label",Dt("dismiss")),n.replaceChildren(...[p?ge(p,de(`${x}-ui-toast__icon`,u==="loading"&&`${x}-ui-spin`)):null,h("div",{className:`${x}-ui-toast__text`},[h("div",{className:`${x}-ui-toast__title`,textContent:r.title}),r.description?h("div",{className:`${x}-ui-toast__description`,textContent:r.description}):null]),r.action?h("button",{type:"button",className:`${x}-ui-btn ${x}-ui-btn--outline ${x}-ui-btn--size-sm`,textContent:r.action.label,onClick:()=>{r.action.onClick(),s()}}):null,r.link?qc(r.link,s):null,f].filter(_=>!!_));const g=u==="loading"?0:u==="destructive"?6e3:4e3;d(r.duration??g)};return n.addEventListener("mouseenter",()=>{a&&(clearTimeout(o),a=Math.max(0,a-(Date.now()-i)))}),n.addEventListener("mouseleave",()=>a&&d(a)),Fc(n,s),c(),t.prepend(n),Array.from(t.children).slice(zc).forEach(u=>u.remove()),br(t),{element:n,dismiss:s,update:u=>{r={...r,...u},c(),br(t)}}}const Ge=".__P__-ui-progress.__P__-ui-progress--circle",jc=te("progress-circle",277,String.raw`
${Ge} { display: inline-block; flex: none; width: var(--__P__-ui-ring-size, 40px); height: var(--__P__-ui-ring-size, 40px); overflow: visible; border-radius: 0; background: none; vertical-align: middle; }
${Ge} .__P__-ui-progress__ring { display: block; width: 100%; height: 100%; overflow: visible; rotate: -90deg; }
${Ge} :is(.__P__-ui-progress__track, .__P__-ui-progress__arc, .__P__-ui-progress__wave) { fill: none; stroke-width: 4px; }
${Ge} .__P__-ui-progress__track { stroke: color-mix(in srgb, var(--__P__-primary) 20%, transparent); }
${Ge} .__P__-ui-progress__arc { stroke: var(--__P__-primary); stroke-linecap: round; stroke-dasharray: var(--__P__-ui-arc, 0 100); transition: stroke-dasharray ${T.slow} ${T.out}, opacity ${T.fast} ${T.out}; }
${Ge}[aria-valuenow="0"] .__P__-ui-progress__arc { opacity: 0; }
${Ge} .__P__-ui-progress__wave { display: none; }
${Ge}[data-state="indeterminate"] .__P__-ui-progress__ring { animation: __P__-ui-ring-spin 1.4s linear infinite; }
${Ge}[data-state="indeterminate"] .__P__-ui-progress__arc { transition: none; animation: __P__-ui-ring-dash 1.4s ease-in-out infinite; }
@keyframes __P__-ui-ring-spin { from { rotate: -90deg; } to { rotate: 270deg; } }
@keyframes __P__-ui-ring-dash {
  0% { stroke-dasharray: 1 100; stroke-dashoffset: 0; }
  50% { stroke-dasharray: 65 100; stroke-dashoffset: -12; }
  100% { stroke-dasharray: 1 100; stroke-dashoffset: -99; }
}
`),Uc=te("progress-motion",275,ae({".__P__-ui-progress__indicator":{transition:`transform ${T.slow} ${T.out}`}})),mn=20,Ha=8/(2*Math.PI*mn)*100;function Wc(){const e=Math.round(2*Math.PI*mn/15),t=[];for(let n=0;n<=360;n+=2){const r=n*Math.PI/180,o=mn+1.6*Math.sin(e*r);t.push(`${(24+o*Math.cos(r)).toFixed(2)} ${(24+o*Math.sin(r)).toFixed(2)}`)}return`M${t.join("L")}`}function Kc(){const e=t=>at("circle",{class:`${x}-ui-progress__${t}`,cx:24,cy:24,r:mn,pathLength:100});return at("svg",{class:`${x}-ui-progress__ring`,viewBox:"0 0 48 48","aria-hidden":"true",focusable:"false"},[e("track"),at("path",{class:`${x}-ui-progress__wave`,d:Wc(),pathLength:100}),e("arc")])}function Vc(e={}){const t=e.shape==="circle";se(Bl,it,Uc),t&&se(jc);const n=h("div",{className:de(`${x}-ui-progress`,t&&`${x}-ui-progress--circle`,e.className)},[t?Kc():h("div",{className:`${x}-ui-progress__indicator`})]);return n.setAttribute("role","progressbar"),n.setAttribute("aria-valuemin","0"),n.setAttribute("aria-valuemax",String(e.max??100)),e.ariaLabel&&n.setAttribute("aria-label",e.ariaLabel),t&&e.size&&n.style.setProperty(`--${x}-ui-ring-size`,`${e.size}px`),Ct(n,e.value??null),n}function Ct(e,t){const n=Number(e.getAttribute("aria-valuemax"))||100,r=e.firstElementChild,o=e.classList.contains(`${x}-ui-progress--circle`);if(t===null){e.removeAttribute("aria-valuenow"),e.dataset.state="indeterminate",delete e.dataset.edge,r&&!o&&(r.style.transform="");return}const a=Math.max(0,Math.min(n,t));e.setAttribute("aria-valuenow",String(a)),e.dataset.state=a>=n?"complete":"loading";const i=a/n;if(i<=.1?e.dataset.edge="start":i>=.95?e.dataset.edge="end":delete e.dataset.edge,o){const s=i*100,d=Math.max(0,100-s-2*Ha);e.style.setProperty(`--${x}-ui-arc`,`${s.toFixed(2)} 100`),e.style.setProperty(`--${x}-ui-rest`,`${d.toFixed(2)} 100`),e.style.setProperty(`--${x}-ui-rest-offset`,`${(-(s+Ha)).toFixed(2)}`)}else r&&(r.style.transform=`translateX(-${100-i*100}%)`)}function Gc(e){return se(Fl),h("div",{className:de(`${x}-ui-empty`,e.className)},[e.icon?h("div",{className:`${x}-ui-empty__icon`},[ge(e.icon)]):null,h("p",{className:`${x}-ui-empty__title`,textContent:e.title}),e.description?h("p",{className:`${x}-ui-empty__description`,textContent:e.description}):null,e.action?h("div",{className:`${x}-ui-empty__action`},[e.action]):null])}const Yc=te("set-row",410,String.raw`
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
`),Xc=te("swatches",420,String.raw`
.__P__-ui-sw { display: block; width: 100%; height: 100%; }
.__P__-ui-sw-dot { display: block; width: 18px; height: 18px; border-radius: 999px; box-shadow: 0 0 0 2px rgba(255,255,255,.18), 0 1px 3px rgba(0,0,0,.3); }
.__P__-ui-sw-dot--none { background: transparent; border: 1.5px dashed var(--__P__-muted-foreground); box-shadow: none; }
.__P__-ui-sw-text { font-size: 18px; line-height: 1; color: var(--__P__-muted-foreground); }
.__P__-ui-sw-corner { display: block; width: 26px; height: 26px; background: var(--__P__-primary); opacity: .85; }
.__P__-ui-sw-backdrop { display: grid; place-items: center; color: var(--__P__-t-text); }
.__P__-ui-sw-backdrop .__P__-ui-icon { width: 18px; height: 18px; opacity: .7; }
.__P__-ui-sw-font { font-size: 17px; line-height: 1; color: var(--__P__-foreground); }
`);function le(e){se(Yc);const t=h("div",{className:`${x}-ui-set__example`});t.setAttribute("aria-live","polite");const n=h("div",{className:de(`${x}-ui-set`,e.stacked&&`${x}-ui-set--stack`,e.className)},[h("div",{className:`${x}-ui-set__label`},[Re(e.label),e.badge?h("span",{className:`${x}-ui-set__badge`,textContent:Re(e.badge)}):null]),h("div",{className:`${x}-ui-set__control`},[e.control,e.unit?h("span",{className:`${x}-ui-set__unit`,textContent:Re(e.unit)}):null]),e.hint?h("div",{className:`${x}-ui-set__hint`,textContent:Re(e.hint)}):null,t]);return Jc(n,e.example??null),n}function Jc(e,t){const n=e.querySelector(`:scope > .${x}-ui-set__example`);if(!n)return;const r=Re(t);n.textContent=r,n.hidden=!r}function Qc(e){se(Xc);const t=h("span",{className:`${x}-ui-sw`});return t.style.background=`linear-gradient(90deg, ${e.bg} 0 42%, ${e.surface} 42% 76%, ${e.accent} 76%)`,t}const Zc=te("segmented",320,ae({...Ta(".__P__-ui-seg",'.__P__-ui-seg__item[aria-checked="true"]'),".__P__-ui-seg":{position:"relative",isolation:"isolate",display:"inline-flex",alignItems:"center",gap:"2px",maxWidth:"100%",height:"36px",padding:"4px",borderRadius:"var(--__P__-radius)",background:"var(--__P__-muted)",color:"var(--__P__-muted-foreground)"},".__P__-ui-seg--full":{display:"flex",width:"100%"},".__P__-ui-seg--sm":{height:"32px",padding:"3px"},".__P__-ui-seg__item":{display:"inline-flex",alignItems:"center",justifyContent:"center",gap:"6px",flex:"1 0 auto",height:"100%",padding:"0 12px",borderRadius:"calc(var(--__P__-radius) - 2px)",fontSize:"14px",fontWeight:500,whiteSpace:"nowrap",WebkitTapHighlightColor:"transparent",transition:`color 0.15s, background-color 0.15s, box-shadow 0.15s, transform ${T.dur} ${T.spring}`},".__P__-ui-seg--sm .__P__-ui-seg__item":{padding:"0 10px",fontSize:"13px"},'.__P__-ui-seg__item:hover, .__P__-ui-seg__item[aria-checked="true"]':{color:"var(--__P__-foreground)"},'.__P__-ui-seg__item[aria-checked="true"]':{background:"var(--__P__-background)",boxShadow:"0 1px 3px rgba(0,0,0,0.2)"},".__P__-ui-seg__item:active:not(:disabled)":{transform:`scale(calc(1 - 0.05 * ${T.k}))`},".__P__-ui-seg__item:disabled":{opacity:.5,pointerEvents:"none"}})),ed=new WeakMap;function qt(e){se(it,Zc,Ia);const t=h("div",{className:de(`${x}-ui-seg`,e.size==="sm"&&`${x}-ui-seg--sm`,e.fullWidth&&`${x}-ui-seg--full`,e.variant&&e.variant!=="pill"&&`${x}-ui-seg--${e.variant}`,e.orientation==="vertical"&&`${x}-ui-seg--vertical`,e.className)});t.setAttribute("role","radiogroup"),e.ariaLabel&&t.setAttribute("aria-label",e.ariaLabel),e.orientation==="vertical"&&t.setAttribute("aria-orientation","vertical"),e.key&&(t.dataset.key=e.key);const n=e.options.map(s=>{const d=typeof s=="string"?{value:s,label:s}:s,c=d.label===void 0?"":Re(d.label),u=h("button",{type:"button",className:`${x}-ui-seg__item`,disabled:!!(d.disabled||e.disabled)},[d.icon?ge(d.icon):null,c?h("span",{textContent:c}):null]);return u.setAttribute("role","radio"),u.dataset.value=d.value,d.ariaLabel&&u.setAttribute("aria-label",d.ariaLabel),u.addEventListener("click",()=>a(d.value,!0)),u});t.append(...n);const r=()=>n.find(s=>s.dataset.value===t.dataset.value),o=La(t,r,n);function a(s,d,c=!1){const u=n.find(f=>f.dataset.value===s);if(!u)return;const p=t.dataset.value!==s;t.dataset.value=s;for(const f of n)f.setAttribute("aria-checked",String(f===u)),f.tabIndex=f===u?0:-1;c&&u.focus(),o(),d&&p&&e.onChange?.(s)}t.addEventListener("keydown",s=>{const d=n.filter(_=>!_.disabled),c=d.indexOf(s.target);if(c<0)return;const u=d.length-1,f={ArrowRight:c===u?0:c+1,ArrowDown:c===u?0:c+1,ArrowLeft:c===0?u:c-1,ArrowUp:c===0?u:c-1,Home:0,End:u}[s.key];if(f===void 0)return;s.preventDefault();const g=d[f];g?.dataset.value!==void 0&&a(g.dataset.value,!0,!0)});const i=e.value??n.find(s=>!s.disabled)?.dataset.value;return i!==void 0&&a(i,!1),!r()&&n[0]&&(n[0].tabIndex=0),ed.set(t,s=>a(s,!1)),ya(t,{get:()=>t.dataset.value??"",set:s=>a(s,!1)}),t}const St=".__P__-ui-copy__icons",td=te("copy-button",330,ae({[St]:{display:"inline-grid",placeItems:"center",flexShrink:0},[`${St} > svg`]:{gridArea:"1 / 1",transition:`opacity ${T.fast} ${T.out}, transform ${T.slow} ${T.spring}`},[`${St} > svg + svg`]:{opacity:0,transform:`scale(0.5) rotate(calc(-45deg * ${T.k}))`},[`.__P__-ui-copy[data-copied] ${St} > svg:first-child`]:{opacity:0,transform:`scale(0.5) rotate(calc(45deg * ${T.k}))`},[`.__P__-ui-copy[data-copied] ${St} > svg + svg`]:{opacity:1,transform:"none",color:"var(--__P__-success)"},[`.__P__-ui-copy[data-copied] ${St} > svg + svg path`]:{strokeDasharray:24,strokeDashoffset:24,animation:`__P__-ui-m-draw ${T.dur} ${T.out} calc(${T.fast} / 2) forwards`}})),qa=new WeakMap;async function nd(e){const t=typeof navigator>"u"?void 0:navigator.clipboard;if(!t?.writeText)throw new Error("pinus-ui-kit: no clipboard API here; pass copyButton({ write })");await t.writeText(e)}function rd(e,t,n,r){clearTimeout(qa.get(e)),e.removeAttribute("data-copied"),e.offsetWidth,e.setAttribute("data-copied",""),t.textContent=n,qa.set(e,window.setTimeout(()=>{e.removeAttribute("data-copied"),t.textContent=""},r))}function Ba(e){se(it,td);const t=F({...e.label?{label:e.label}:{},variant:e.variant??"outline",size:e.size??(e.label?"default":"icon"),className:de(`${x}-ui-copy`,e.className)}),n=h("span",{className:`${x}-ui-copy__icons`},[ge("copy"),ge("check")]);n.setAttribute("aria-hidden","true");const r=h("span",{className:`${x}-ui-sr-only`});r.setAttribute("role","status"),t.prepend(n),t.append(r);const o=e.ariaLabel??e.label;return o&&t.setAttribute("aria-label",o),t.addEventListener("click",()=>{const a=typeof e.text=="function"?e.text():e.text;Promise.resolve().then(()=>(e.write??nd)(a)).then(()=>{rd(t,r,e.copiedLabel??"Copied",e.duration??1500),e.onCopy?.(a)},i=>e.onError?.(i))}),t}const vr=e=>({background:`color-mix(in srgb, var(${e}) 10%, var(--__P__-card))`,borderColor:`color-mix(in srgb, var(${e}) 35%, transparent)`,color:`var(${e})`}),od=te("alert",385,ae({".__P__-ui-alert":{position:"relative",display:"flex",alignItems:"flex-start",gap:"12px",padding:"12px 16px",border:"1px solid var(--__P__-border)",borderRadius:"var(--__P__-radius)",background:"var(--__P__-card)",color:"var(--__P__-card-foreground)",fontSize:"14px",lineHeight:"20px"},".__P__-ui-alert svg.__P__-ui-alert__icon":{width:"16px",height:"16px",marginTop:"2px",flexShrink:0,color:"currentColor"},".__P__-ui-alert__body":{display:"flex",flexDirection:"column",gap:"2px",flex:1,minWidth:0},".__P__-ui-alert__title":{fontSize:"14px",fontWeight:600,lineHeight:"20px",letterSpacing:"-0.01em"},".__P__-ui-alert__description":{fontSize:"13px",lineHeight:"19px",color:"var(--__P__-muted-foreground)",overflowWrap:"anywhere"},".__P__-ui-alert__action":{display:"flex",alignItems:"center",gap:"8px",flexShrink:0,alignSelf:"center"},".__P__-ui-alert__close":{display:"inline-flex",alignItems:"center",justifyContent:"center",width:"24px",height:"24px",padding:0,margin:"-2px -6px -2px 0",border:"none",borderRadius:"calc(var(--__P__-radius) - 4px)",background:"transparent",color:"currentColor",opacity:.6,cursor:"pointer",flexShrink:0,transition:"opacity 0.15s, background 0.15s"},".__P__-ui-alert__close:hover":{opacity:1,background:"color-mix(in srgb, currentColor 10%, transparent)"},".__P__-ui-alert__close:focus-visible":{outline:"2px solid var(--__P__-ring)",outlineOffset:"2px",opacity:1},".__P__-ui-alert__close svg.__P__-ui-icon":{width:"14px",height:"14px"},".__P__-ui-alert--destructive":vr("--__P__-danger"),".__P__-ui-alert--warning":vr("--__P__-warning"),".__P__-ui-alert--success":vr("--__P__-success"),".__P__-ui-alert--destructive .__P__-ui-alert__description, .__P__-ui-alert--warning .__P__-ui-alert__description, .__P__-ui-alert--success .__P__-ui-alert__description":{color:"color-mix(in srgb, currentColor 82%, var(--__P__-foreground))"}})),ad={default:"info",destructive:"circle-x",warning:"triangle-alert",success:"check"};function id(e,t){return e===!1?null:e===void 0||typeof e=="string"?ge(e??ad[t],`${x}-ui-alert__icon`):Wn(e)?(e.classList.add(`${x}-ui-icon`,`${x}-ui-alert__icon`),e.hasAttribute("aria-hidden")||e.setAttribute("aria-hidden","true"),e):null}function Fa(e){se(od);const t=e.variant??"default",n=Re(e.title),r=e.description!==void 0?Pl(e.description):[],o=h("div",{className:`${x}-ui-alert__body`},[n?h("div",{className:`${x}-ui-alert__title`,textContent:n}):null,r.length>0?h("div",{className:`${x}-ui-alert__description`},r):null]),a=h("div",{className:de(`${x}-ui-alert`,`${x}-ui-alert--${t}`,e.className)});a.setAttribute("role",t==="destructive"||t==="warning"?"alert":"status");const i=id(e.icon,t);if(i&&a.append(i),a.append(o),e.action&&a.append(h("div",{className:`${x}-ui-alert__action`},[e.action])),e.dismissible){const s=h("button",{type:"button",className:`${x}-ui-alert__close`,onClick:()=>{a.remove(),e.onDismiss?.()}},[ge("x")]);s.setAttribute("aria-label",Dt("dismiss")),a.append(s)}return a}const ja=e=>({background:`color-mix(in srgb, var(${e}) 15%, transparent)`,color:`var(${e})`,borderColor:`color-mix(in srgb, var(${e}) 30%, transparent)`}),sd=te("chip",390,ae({".__P__-ui-chip":{display:"inline-flex",alignItems:"center",border:"1px solid transparent",borderRadius:"9999px",fontSize:"12px",fontWeight:500,lineHeight:"16px",whiteSpace:"nowrap",userSelect:"none",transition:"background 0.15s, border-color 0.15s, color 0.15s, box-shadow 0.15s"},".__P__-ui-chip__body":{display:"inline-flex",alignItems:"center",gap:"4px",padding:"3px 10px",border:"none",borderRadius:"9999px",background:"transparent",color:"inherit",font:"inherit",lineHeight:"inherit"},"button.__P__-ui-chip__body":{cursor:"pointer"},"button.__P__-ui-chip__body:focus-visible":{outline:"2px solid var(--__P__-ring)",outlineOffset:"1px"},".__P__-ui-chip--removable .__P__-ui-chip__body":{paddingRight:"4px"},".__P__-ui-chip__body svg.__P__-ui-icon":{width:"12px",height:"12px",flexShrink:0},".__P__-ui-chip__prefix":{opacity:.65,fontWeight:400},".__P__-ui-chip__remove":{display:"inline-flex",alignItems:"center",justifyContent:"center",width:"18px",height:"18px",marginRight:"3px",padding:0,border:"none",borderRadius:"9999px",background:"transparent",color:"currentColor",opacity:.7,cursor:"pointer",flexShrink:0,transition:"opacity 0.15s, background 0.15s"},".__P__-ui-chip__remove:hover":{opacity:1,background:"color-mix(in srgb, currentColor 15%, transparent)"},".__P__-ui-chip__remove:focus-visible":{outline:"2px solid var(--__P__-ring)",outlineOffset:"1px",opacity:1},".__P__-ui-chip__remove svg.__P__-ui-icon":{width:"11px",height:"11px"},".__P__-ui-chip--default":{background:"var(--__P__-primary)",color:"var(--__P__-primary-foreground)"},".__P__-ui-chip--clickable.__P__-ui-chip--default:hover":{background:"color-mix(in srgb, var(--__P__-primary) 90%, transparent)"},".__P__-ui-chip--secondary":{background:"var(--__P__-secondary)",color:"var(--__P__-secondary-foreground)"},".__P__-ui-chip--clickable.__P__-ui-chip--secondary:hover":{background:"color-mix(in srgb, var(--__P__-secondary) 82%, var(--__P__-foreground))"},".__P__-ui-chip--outline":{background:"transparent",borderColor:"var(--__P__-border)",color:"var(--__P__-foreground)"},".__P__-ui-chip--clickable.__P__-ui-chip--outline:hover":{background:"var(--__P__-accent)",color:"var(--__P__-accent-foreground)"},".__P__-ui-chip--destructive":{background:"var(--__P__-destructive)",color:"var(--__P__-destructive-foreground)"},".__P__-ui-chip--clickable.__P__-ui-chip--destructive:hover":{background:"color-mix(in srgb, var(--__P__-destructive) 88%, transparent)"},".__P__-ui-chip--success":ja("--__P__-success"),".__P__-ui-chip--clickable.__P__-ui-chip--success:hover":{background:"color-mix(in srgb, var(--__P__-success) 24%, transparent)"},".__P__-ui-chip--warning":ja("--__P__-warning"),".__P__-ui-chip--clickable.__P__-ui-chip--warning:hover":{background:"color-mix(in srgb, var(--__P__-warning) 24%, transparent)"},".__P__-ui-chip--active.__P__-ui-chip--outline, .__P__-ui-chip--active.__P__-ui-chip--secondary":{background:"var(--__P__-primary)",color:"var(--__P__-primary-foreground)",borderColor:"var(--__P__-primary)"},".__P__-ui-chip--active:not(.__P__-ui-chip--outline):not(.__P__-ui-chip--secondary)":{boxShadow:"0 0 0 2px var(--__P__-ring)"}}));function ld(e){return e?typeof e=="string"?ge(e):Wn(e)?(e.classList.add(`${x}-ui-icon`),e.hasAttribute("aria-hidden")||e.setAttribute("aria-hidden","true"),e):null:null}function cd(e){se(sd);const t=e.variant??"default",n=Re(e.label),r=Re(e.prefix),o=typeof e.onClick=="function",a=typeof e.onRemove=="function",i=[ld(e.icon),r?h("span",{className:`${x}-ui-chip__prefix`,textContent:r}):null,h("span",{className:`${x}-ui-chip__label`,textContent:n})],s=o?h("button",{type:"button",className:`${x}-ui-chip__body`},i):h("span",{className:`${x}-ui-chip__body`},i);o&&e.active!==void 0&&s.setAttribute("aria-pressed",String(e.active));const d=h("span",{className:de(`${x}-ui-chip`,`${x}-ui-chip--${t}`,o&&`${x}-ui-chip--clickable`,a&&`${x}-ui-chip--removable`,e.active&&`${x}-ui-chip--active`,e.className)},[s]);if(e.active!==void 0&&(d.dataset.state=e.active?"active":"inactive"),e.title&&(d.title=e.title),o&&d.addEventListener("click",c=>{e.onClick?.(c)}),a){const c=h("button",{type:"button",className:`${x}-ui-chip__remove`,onClick:p=>{p.stopPropagation(),e.onRemove?.(p)}},[ge("x")]),u=e.removeLabel!==void 0?Re(e.removeLabel):`${Dt("dismiss")} ${r}${n}`.trim();c.setAttribute("aria-label",u),d.append(c)}return d}const dd={"common.close":"Close","common.save":"Save","common.copy":"Copy","common.copied":"Copied","common.restore":"Restore","common.retry":"Retry","common.language":"Language","common.lang.auto":"Auto","common.lang.ru":"RU","common.lang.en":"EN","common.updateAvailable":"Update available","common.install":"Install","common.upToDate":"Up to date","common.updateFailed":"Update check failed","menu.open":"Open ExHentai Hub","menu.settings":"Settings & Modules","menu.restore":"Restore session","menu.copyJson":"Copy JSON","menu.toEH":"Open E-Hentai","menu.toEx":"Open ExHentai","menu.checkUpdates":"Check updates","auth.title":"ExHentai","auth.moduleName":"Auth & Session","auth.moduleDesc":"Auto login, cookie guard, and incognito sync","auth.login":"Login","auth.password":"Password","auth.signIn":"Sign in","auth.forum":"Forum","auth.advanced":"Advanced","auth.switchAccount":"Switch account","auth.sessionActive":"Session active","auth.importLabel":"Import (header / JSON / Netscape)","auth.memberId":"Member ID","auth.igneous":"Igneous","auth.passHash":"Pass hash","auth.autoOpen":"Auto-open dialog","auth.autoReload":"Auto-reload page","auth.syncEH":"Sync E-Hentai","auth.syncEx":"Sync ExHentai","auth.dotOk":"ExHentai: signed in","auth.dotWarn":"ExHentai: sign in required","auth.status.manual":"Signed in","auth.status.sad_panda":"Session expired","auth.status.missing_credentials":"Sign in required","auth.status.unauthenticated_page":"Sign in required","auth.status.igneous_mystery":"Token rejected","auth.status.missing_igneous":"Missing token","auth.msg.enterCreds":"Enter login and password","auth.msg.verifyOnForum":"Verify on forum","auth.msg.badCreds":"Wrong login or password","auth.msg.networkError":"Network error","auth.msg.done":"Done","auth.msg.doneNoToken":"Signed in, no token","auth.msg.imported":"Imported","auth.msg.rejectedToken":"Rejected","auth.msg.badId":"Invalid ID","auth.msg.badHash":"Invalid hash","auth.msg.badIgneous":"Invalid igneous","auth.msg.saved":"Saved","auth.msg.restored":"Restored","settings.title":"ExHentai Settings","settings.btn":"Settings","settings.openHub":"Settings & Modules","settings.tab.appearance":"Appearance","settings.tab.modules":"Modules","settings.general":"General","settings.shadcn.enable":"Shadcn UI theme","settings.shadcn.preset":"Theme preset","settings.shadcn.accent":"Accent color","settings.shadcn.radius":"Corners","settings.dockPos":"Corner button position","settings.dockPos.br":"Bottom-right","settings.dockPos.bl":"Bottom-left","settings.dockPos.tr":"Top-right","settings.dockPos.tl":"Top-left","settings.preview.title":"Preview","settings.preview.tag":"female:tag","settings.preview.btn":"Action","settings.accent.theme":"Theme","settings.accent.zinc":"Zinc","settings.accent.blue":"Blue","settings.accent.violet":"Violet","settings.accent.rose":"Rose","settings.accent.amber":"Amber","settings.accent.emerald":"Emerald","settings.accent.cyan":"Cyan","settings.radius.sharp":"2px","settings.radius.small":"5px","settings.radius.default":"8px","settings.radius.round":"12px","settings.modules.locked":"Core","settings.modules.active":"Enabled","settings.modules.off":"Off","settings.updates.check":"Check updates","mod.ui.shadcn.name":"Shadcn UI Theme","mod.ui.shadcn.desc":"Full ExHentai restyle with presets, accents, and light themes","mod.search.tagSuggest.name":"Tag Autocomplete","mod.search.tagSuggest.desc":"Live tag suggestions, short namespaces, and synced bookmarks","ts.bookmarks":"Bookmarks","ts.tags":"Tags","ts.loading":"Loading...","ts.empty":"No matching tags","ts.error":"Failed to load tags","ts.pin":"Bookmark tag","ts.unpin":"Remove bookmark","ts.chipsToggle":"Interactive tag chips bar","ts.cacheTtl":"Cache TTL","ts.clearCache":"Clear cache","ts.cacheCleared":"Tag cache cleared","ts.copyBookmarks":"Copy bookmarks","ts.chipHint":"Click: cycle - / ~ · Middle-click: remove","settings.tab.filters":"Filters & Tracker","settings.tab.tools":"Tools","settings.fullWidth":"Full width layout","settings.adsBeGone":"Hide ad iframes","mod.gallery.tracker.name":"Tracker & Filters","mod.gallery.tracker.desc":"Visited history, hidden galleries, regex filters, and tag preview","mod.gallery.autopager.name":"Autopager & Perks","mod.gallery.autopager.desc":"Infinite scroll, lazy thumbnails with comment pause, full width, ad block","mod.gallery.enhancer.name":"Page Enhancer","mod.gallery.enhancer.desc":"Quick favorites, in-page popups, magnet copy, hover preview, MPV & hotkeys","mod.reader.comic.name":"Comic Reader","mod.reader.comic.desc":"Fullscreen reader with single/double/vertical modes, RTL/LTR, zoom & filters","mod.favorites.export.name":"Favorites Export","mod.favorites.export.desc":"Crawl and export favorites to TXT, JSON, or CSV","tracker.visited":"Visited","tracker.hidden":"Hidden","tracker.downloaded":"Downloaded","tracker.hideVisited":"Hide visited","tracker.showVisited":"Show visited","tracker.showHidden":"Show hidden","tracker.hideHidden":"Hide hidden","tracker.filtersOn":"Filters on","tracker.filtersOff":"Filters off","tracker.history":"History","tracker.batchOpen":"Open batch","tracker.softHide":"Soft hide (dim instead of remove)","tracker.filtersEnabled":"Enable client-side filters","tracker.tagPreview":"Tag preview on hover","tracker.minPages":"Minimum pages","tracker.minRating":"Minimum rating","tracker.titleRegex":"Title regex (one per line)","tracker.uploaderRegex":"Uploader regex (one per line)","tracker.tagRegex":"Tag regex (one per line)","tracker.never":"Never visited","tracker.hide":"Hide","tracker.unhide":"Unhide","tracker.delete":"Delete","tracker.export":"Export","tracker.import":"Import","tracker.clear":"Clear","tracker.openHistory":"Open history","tracker.noRecords":"No records yet","tracker.emptyTitle":"No items","tracker.hiddenCount":"Filtered on page","tracker.batchOpened":"Opened galleries","tracker.imported":"Imported entries","tracker.cleared":"Store cleared","ap.infiniteList":"Infinite scroll on lists","ap.moreThumbs":"Load more thumbnails on gallery page","ap.commentPause":"Pause thumbnails for comments","ap.prefetchNext":"Prefetch next page in background","ap.liveUrl":"Update URL while scrolling","ap.maxPages":"Max auto-loaded pages (0 = unlimited)","ap.page":"Page","ap.loading":"Loading...","ap.paused":"Paused","ap.done":"End","ap.pause":"Pause","ap.resume":"Resume","ap.comments":"Comments","ap.top":"Top","ap.bottom":"Bottom","ap.prev":"Prev","ap.next":"Next","ap.loadMore":"Load more","enh.quickFav":"Quick favorites picker","enh.betterPopups":"In-page archive/torrent/fav popups","enh.copyMagnet":"Copy magnet button on torrents","enh.quickTorrent":"Direct download single torrent","enh.jpTitle":"Japanese tab title","enh.hoverPreview":"Thumbnail hover preview","enh.commentLinks":"Linkify URLs in comments","enh.altRating":"Alternative fav/rating ratio","enh.jumpButtons":"Top / Bottom jump buttons","enh.openNewTab":"Open galleries in new tab","enh.improvedNav":"Extra navigation links","enh.dawnReward":"Collect daily Dawn reward","enh.keyNav":"Keyboard navigation (J/K, Arrows)","enh.mpv":"MPV viewer enhancements","enh.galleryTagSearch":"Alt-click tag search on gallery","enh.favTitle":"Quick Favorite","enh.favNote":"Note (optional)","enh.favRemove":"Remove from Favorites","enh.favSaved":"Favorite updated","enh.favFailed":"Favorite request failed","enh.magnet":"Magnet","enh.archive":"Archive","enh.torrents":"Torrents","enh.forums":"Forums","enh.wiki":"Wiki","enh.switchEH":"E-Hentai","enh.switchEX":"ExHentai","enh.fitHeight":"Fit height","enh.fitWidth":"Fit width","enh.commentHideUsers":"Hide comments by users (CSV)","enh.commentHideKeywords":"Hide comments by keywords (CSV)","enh.dawnCollected":"Daily Dawn reward checked","enh.archiveBtn":"A","enh.tierMasterwork":"Masterwork","enh.tierExcellent":"Excellent","enh.tierGood":"Good","enh.tierAverage":"Average","enh.tierLow":"Low","reader.launch":"Read Comic","reader.open":"Open Reader","reader.fitScreen":"Fit screen","reader.fitOriginal":"Original","reader.mode":"Reader mode","reader.mode.single":"Single","reader.mode.double":"Double","reader.mode.auto":"Auto","reader.mode.vertical":"Vertical","reader.dir":"Direction","reader.dir.rtl":"RTL","reader.dir.ltr":"LTR","reader.fit":"Image fit","reader.fit.contain":"Contain","reader.fit.width":"Width","reader.fit.height":"Height","reader.fit.original":"Original","reader.preload":"Preload pages","reader.pageFill":"Page fill","reader.filters":"Filters","reader.brightness":"Brightness","reader.contrast":"Contrast","reader.saturate":"Saturation","reader.autoScroll":"Auto-scroll","reader.fullscreen":"Fullscreen","reader.reload":"Reload","reader.jumpPrompt":"Jump to page","reader.errorRetry":"Failed to load — click to retry","reader.quota509":"Image viewing limit reached (509)","reader.resume":"Resume page","fav.exportBtn":"Export Favorites","fav.title":"Export All Favorites","fav.start":"Start","fav.stop":"Stop","fav.delay":"Delay (ms)","fav.hideTable":"Hide page table while crawling","fav.toggleTitles":"Toggle titles","fav.downloadTxt":"TXT","fav.downloadJson":"JSON","fav.downloadCsv":"CSV","fav.idle":"Ready to crawl from current page","fav.running":"Crawling","fav.stopped":"Stopped","fav.done":"Completed","fav.warnOffset":"Warning: URL is paginated — crawl starts from this page","fav.noHits":"No favorites found on this page","fav.items":"items","fav.pages":"pages","antiban.title":"Anti-ban guard","antiban.profile":"Request profile","antiban.profile.safe":"Safe","antiban.profile.balanced":"Balanced","antiban.profile.fast":"Fast","antiban.status":"Status","antiban.ok":"OK","antiban.cooldown":"Cooldown","antiban.reset":"Reset","antiban.toast":"Rate limit detected — requests paused","ap.delayMs":"Page delay (ms)"},ud={"common.close":"Закрыть","common.save":"Сохранить","common.copy":"Копировать","common.copied":"Скопировано","common.restore":"Восстановить","common.retry":"Повторить","common.language":"Язык","common.lang.auto":"Авто","common.lang.ru":"RU","common.lang.en":"EN","common.updateAvailable":"Доступна","common.install":"Обновить","common.upToDate":"Актуальная версия","common.updateFailed":"Ошибка проверки обновлений","menu.open":"Открыть ExHentai Hub","menu.settings":"Настройки и модули","menu.restore":"Восстановить сессию","menu.copyJson":"Копировать JSON","menu.toEH":"Открыть E-Hentai","menu.toEx":"Открыть ExHentai","menu.checkUpdates":"Проверить обновления","auth.title":"ExHentai","auth.moduleName":"Вход и сессия","auth.moduleDesc":"Автовход, защита кук и синк в инкогнито","auth.login":"Логин","auth.password":"Пароль","auth.signIn":"Войти","auth.forum":"Форум","auth.advanced":"Дополнительно","auth.switchAccount":"Сменить аккаунт","auth.sessionActive":"Сессия активна","auth.importLabel":"Импорт (header / JSON / Netscape)","auth.memberId":"Member ID","auth.igneous":"Igneous","auth.passHash":"Pass hash","auth.autoOpen":"Автооткрытие окна","auth.autoReload":"Автообновление страницы","auth.syncEH":"Синк с E-Hentai","auth.syncEx":"Синк с ExHentai","auth.dotOk":"ExHentai: вход выполнен","auth.dotWarn":"ExHentai: нужен вход","auth.status.manual":"Вход выполнен","auth.status.sad_panda":"Сессия истекла","auth.status.missing_credentials":"Нужен вход","auth.status.unauthenticated_page":"Нужен вход","auth.status.igneous_mystery":"Токен отклонён","auth.status.missing_igneous":"Нет токена","auth.msg.enterCreds":"Введите логин и пароль","auth.msg.verifyOnForum":"Нужна проверка на форуме","auth.msg.badCreds":"Неверный логин или пароль","auth.msg.networkError":"Ошибка сети","auth.msg.done":"Готово","auth.msg.doneNoToken":"Вошёл, но токена нет","auth.msg.imported":"Импортировано","auth.msg.rejectedToken":"Отклонён","auth.msg.badId":"Некорректный ID","auth.msg.badHash":"Некорректный hash","auth.msg.badIgneous":"Недопустимый igneous","auth.msg.saved":"Сохранено","auth.msg.restored":"Восстановлено","settings.title":"Настройки ExHentai","settings.btn":"Настройки","settings.openHub":"Настройки и модули","settings.tab.appearance":"Оформление","settings.tab.modules":"Модули","settings.general":"Общие","settings.shadcn.enable":"Тема shadcn/ui","settings.shadcn.preset":"Пресет темы","settings.shadcn.accent":"Акцент","settings.shadcn.radius":"Скругление","settings.dockPos":"Позиция кнопки в углу","settings.dockPos.br":"Снизу справа","settings.dockPos.bl":"Снизу слева","settings.dockPos.tr":"Сверху справа","settings.dockPos.tl":"Сверху слева","settings.preview.title":"Превью","settings.preview.tag":"female:tag","settings.preview.btn":"Кнопка","settings.accent.theme":"По теме","settings.accent.zinc":"Цинк","settings.accent.blue":"Синий","settings.accent.violet":"Фиолетовый","settings.accent.rose":"Розовый","settings.accent.amber":"Янтарный","settings.accent.emerald":"Изумрудный","settings.accent.cyan":"Бирюзовый","settings.radius.sharp":"2px","settings.radius.small":"5px","settings.radius.default":"8px","settings.radius.round":"12px","settings.modules.locked":"Базовый","settings.modules.active":"Вкл","settings.modules.off":"Выкл","settings.updates.check":"Проверить обновления","mod.ui.shadcn.name":"Тема shadcn/ui","mod.ui.shadcn.desc":"Редизайн ExHentai с пресетами, акцентами и светлыми темами","mod.search.tagSuggest.name":"Подсказки тегов","mod.search.tagSuggest.desc":"Автодополнение, короткие неймспейсы и закладки тегов","ts.bookmarks":"Закладки","ts.tags":"Теги","ts.loading":"Загрузка...","ts.empty":"Ничего не найдено","ts.error":"Не удалось загрузить теги","ts.pin":"В закладки","ts.unpin":"Убрать из закладок","ts.chipsToggle":"Панель чипов тегов","ts.cacheTtl":"Кэш подсказок","ts.clearCache":"Очистить кэш","ts.cacheCleared":"Кэш тегов очищен","ts.copyBookmarks":"Копировать закладки","ts.chipHint":"Клик: - / ~ · Средняя кнопка: удалить","settings.tab.filters":"Фильтры и история","settings.tab.tools":"Инструменты","settings.fullWidth":"Во всю ширину экрана","settings.adsBeGone":"Скрыть рекламу (iframe)","mod.gallery.tracker.name":"Трекер и фильтры","mod.gallery.tracker.desc":"История просмотров, скрытые галереи, regex-фильтры и превью тегов","mod.gallery.autopager.name":"Автоподгрузка и Perks","mod.gallery.autopager.desc":"Бесконечная лента, ленивые миниатюры с паузой на комменты, полная ширина","mod.gallery.enhancer.name":"Улучшатель страниц","mod.gallery.enhancer.desc":"Быстрое избранное, попапы, magnet, превью, MPV и горячие клавиши","mod.reader.comic.name":"Читалка манги","mod.reader.comic.desc":"Полноэкранный ридер: 1/2 страницы, вертикальный режим, RTL/LTR, зум и фильтры","mod.favorites.export.name":"Экспорт избранного","mod.favorites.export.desc":"Сбор и выгрузка избранного в TXT, JSON и CSV","tracker.visited":"Просмотрено","tracker.hidden":"Скрыто","tracker.downloaded":"Скачано","tracker.hideVisited":"Скрыть просм.","tracker.showVisited":"Показать просм.","tracker.showHidden":"Показать скрытые","tracker.hideHidden":"Спрятать скрытые","tracker.filtersOn":"Фильтры вкл","tracker.filtersOff":"Фильтры выкл","tracker.history":"История","tracker.batchOpen":"Открыть пачку","tracker.softHide":"Мягкое скрытие (затемнение вместо удаления)","tracker.filtersEnabled":"Включить фильтры на клиенте","tracker.tagPreview":"Превью тегов при наведении","tracker.minPages":"Минимум страниц","tracker.minRating":"Минимальный рейтинг","tracker.titleRegex":"Regex по названию (по строке)","tracker.uploaderRegex":"Regex по автору (по строке)","tracker.tagRegex":"Regex по тегам (по строке)","tracker.never":"Не открывалось","tracker.hide":"Скрыть","tracker.unhide":"Показать","tracker.delete":"Удалить","tracker.export":"Экспорт","tracker.import":"Импорт","tracker.clear":"Очистить","tracker.openHistory":"Открыть историю","tracker.noRecords":"Записей пока нет","tracker.emptyTitle":"Пусто","tracker.hiddenCount":"Скрыто на странице","tracker.batchOpened":"Открыто галерей","tracker.imported":"Импортировано записей","tracker.cleared":"Список очищен","ap.infiniteList":"Бесконечная прокрутка списков","ap.moreThumbs":"Догрузка миниатюр на странице галереи","ap.commentPause":"Пауза миниатюр при переходе к комментам","ap.prefetchNext":"Предзагрузка следующей страницы","ap.liveUrl":"Обновлять URL при прокрутке","ap.maxPages":"Макс. страниц (0 = без лимита)","ap.page":"Страница","ap.loading":"Загрузка...","ap.paused":"Пауза","ap.done":"Конец","ap.pause":"Пауза","ap.resume":"Продолжить","ap.comments":"Комментарии","ap.top":"Наверх","ap.bottom":"Вниз","ap.prev":"Назад","ap.next":"Далее","ap.loadMore":"Загрузить ещё","enh.quickFav":"Быстрое избранное","enh.betterPopups":"Встроенные попапы (архив, торренты, избранное)","enh.copyMagnet":"Кнопка Magnet для торрентов","enh.quickTorrent":"Сразу качать единственный торрент","enh.jpTitle":"Японский заголовок вкладки","enh.hoverPreview":"Превью миниатюр при наведении","enh.commentLinks":"Кликабельные ссылки в комментариях","enh.altRating":"Рейтинг избранное/оценки","enh.jumpButtons":"Кнопки Вверх / Вниз","enh.openNewTab":"Открывать галереи в новой вкладке","enh.improvedNav":"Доп. ссылки в верхнем меню","enh.dawnReward":"Ежедневная награда Dawn","enh.keyNav":"Навигация клавишами (J/K, стрелки)","enh.mpv":"Улучшения MPV-ридера","enh.galleryTagSearch":"Alt+клик по тегу для поиска","enh.favTitle":"В избранное","enh.favNote":"Заметка (необязательно)","enh.favRemove":"Удалить из избранного","enh.favSaved":"Избранное обновлено","enh.favFailed":"Ошибка избранного","enh.magnet":"Magnet","enh.archive":"Архив","enh.torrents":"Торренты","enh.forums":"Форум","enh.wiki":"Вики","enh.switchEH":"E-Hentai","enh.switchEX":"ExHentai","enh.fitHeight":"По высоте","enh.fitWidth":"По ширине","enh.commentHideUsers":"Скрыть комменты от (CSV)","enh.commentHideKeywords":"Скрыть комменты со словами (CSV)","enh.dawnCollected":"Награда Dawn проверена","enh.archiveBtn":"A","enh.tierMasterwork":"Шедевр","enh.tierExcellent":"Отлично","enh.tierGood":"Хорошо","enh.tierAverage":"Средне","enh.tierLow":"Низкий","reader.launch":"Читать мангу","reader.open":"Открыть ридер","reader.fitScreen":"Вписать в экран","reader.fitOriginal":"Оригинал","reader.mode":"Режим чтения","reader.mode.single":"1 стр.","reader.mode.double":"Разворот","reader.mode.auto":"Авто","reader.mode.vertical":"Лента","reader.dir":"Направление","reader.dir.rtl":"RTL","reader.dir.ltr":"LTR","reader.fit":"Масштаб","reader.fit.contain":"Вписать","reader.fit.width":"По ширине","reader.fit.height":"По высоте","reader.fit.original":"100%","reader.preload":"Предзагрузка стр.","reader.pageFill":"Сдвиг разворота","reader.filters":"Фильтры","reader.brightness":"Яркость","reader.contrast":"Контраст","reader.saturate":"Насыщенность","reader.autoScroll":"Автопрокрутка","reader.fullscreen":"Полный экран","reader.reload":"Перезагрузить","reader.jumpPrompt":"Перейти на страницу","reader.errorRetry":"Ошибка загрузки — нажмите для повтора","reader.quota509":"Достигнут лимит просмотров (509)","reader.resume":"Продолжить со стр.","fav.exportBtn":"Экспорт избранного","fav.title":"Экспорт всего избранного","fav.start":"Старт","fav.stop":"Стоп","fav.delay":"Пауза (мс)","fav.hideTable":"Скрыть таблицу во время сбора","fav.toggleTitles":"Заголовки вкл/выкл","fav.downloadTxt":"TXT","fav.downloadJson":"JSON","fav.downloadCsv":"CSV","fav.idle":"Готово к сбору с текущей страницы","fav.running":"Сбор","fav.stopped":"Остановлено","fav.done":"Готово","fav.warnOffset":"Внимание: сбор пойдёт с текущей страницы","fav.noHits":"На странице нет избранного","fav.items":"шт.","fav.pages":"стр.","antiban.title":"Антибан и лимиты","antiban.profile":"Профиль запросов","antiban.profile.safe":"Осторожный","antiban.profile.balanced":"Баланс","antiban.profile.fast":"Быстрый","antiban.status":"Статус","antiban.ok":"ОК","antiban.cooldown":"Пауза","antiban.reset":"Сбросить","antiban.toast":"Лимит запросов — пауза для защиты от бана","ap.delayMs":"Пауза между стр. (мс)"},Ua="core.lang",yr=new Set;function Wa(){const e=Ce(Ua,"auto");return e==="ru"||e==="en"?e:"auto"}function wr(e=Wa()){return e==="ru"||e==="en"?e:(typeof navigator<"u"&&navigator.language||"en").toLowerCase().startsWith("ru")?"ru":"en"}function pd(e){be(Ua,e);for(const t of yr)try{t()}catch{}try{dc()}catch{}}function Bt(e){return yr.add(e),()=>yr.delete(e)}function l(e,t){return wr(t)==="ru"?ud[e]:dd[e]}let Ka=!1;function hd(){Ka||(Ka=!0,hl({prefix:"ehx",strings:{close:()=>l("common.close"),dismiss:()=>l("common.close")},container:()=>document.documentElement}),nc("dark"))}const st=new Map,Et=[],kr=[],Pr=new Set;function fd(){for(const e of Pr)try{e()}catch{}}function Va(e){return Pr.add(e),()=>Pr.delete(e)}function gd(e){const t=new Map(e.map(i=>[i.id,i])),n=new Map,r=new Map;for(const i of e)n.set(i.id,0),r.set(i.id,[]);for(const i of e){const s=new Set([...i.requires??[],...i.after??[]]);for(const d of s)!t.has(d)||d===i.id||(r.get(d)?.push(i.id),n.set(i.id,(n.get(i.id)??0)+1))}const o=[];for(const i of e)(n.get(i.id)??0)===0&&o.push(i.id);const a=[];for(;o.length>0;){const i=o.shift();if(i){a.push(i);for(const s of r.get(i)??[]){const d=(n.get(s)??0)-1;n.set(s,d),d===0&&o.push(s)}}}for(const i of e)a.includes(i.id)||a.push(i.id);return a}function _d(e){st.clear(),Et.length=0;for(const t of e){const n=t.locked?!0:ot(t.id,"enabled",t.defaultEnabled);st.set(t.id,{module:t,enabled:n,setupDone:!1,mounted:!1,cleanups:[]})}Et.push(...gd(e))}function md(){return Et.map(e=>st.get(e)).filter(e=>!!e).map(e=>({id:e.module.id,name:e.module.name(),description:e.module.description?e.module.description():"",enabled:e.enabled,locked:!!e.module.locked}))}function Ft(e){return st.get(e)?.enabled??!1}function Ga(e,t,n){return e.sites&&!e.sites.includes(t)?!1:e.pages==="any"?!0:e.pages.includes(n)}function Cr(e,t,n){return{moduleId:e.module.id,site:t,page:n,onCleanup(r){e.cleanups.push(r)}}}function $t(e,t,n){try{n()}catch(r){ll(e,`${t} failed`,r)}}function xd(){const e=xe(),t=Oo();for(const n of Et){const r=st.get(n);!r||!r.enabled||Ga(r.module,e,t)&&r.module.early&&$t(n,"early",()=>r.module.early?.())}}function Ya(e){const t=xe(),n=Oo();for(const r of Et){const o=st.get(r);if(!o)continue;const a=o.enabled&&Ga(o.module,t,n);if(a&&!o.mounted){if(o.module.styles){const s=typeof o.module.styles=="function"?o.module.styles():o.module.styles;s.trim()&&ke(`ehx-mod-${r}`,s)}const i=Cr(o,t,n);!o.setupDone&&o.module.setup&&($t(r,"setup",()=>o.module.setup?.(i)),o.setupDone=!0),o.module.mount&&$t(r,"mount",()=>o.module.mount?.(i)),o.mounted=!0}else if(a&&o.mounted&&o.module.update){const i=Cr(o,t,n);$t(r,"update",()=>o.module.update?.(i))}else!a&&o.mounted&&bd(o,t,n)}}function bd(e,t,n){for(;e.cleanups.length>0;){const r=e.cleanups.pop();r&&$t(e.module.id,"cleanup",r)}if(e.module.unmount){const r=Cr(e,t,n);$t(e.module.id,"unmount",()=>e.module.unmount?.(r))}e.mounted=!1}function Sr(e,t){const n=st.get(e);!n||n.module.locked||(n.enabled=t,Fe(e,"enabled",t),Ya(),Er(),fd())}function Er(){for(;kr.length>0;)il(kr.pop()??null);for(const e of Et){const t=st.get(e);if(!(!t||!t.enabled||!t.module.menuCommands))for(const n of t.module.menuCommands())kr.push(al(n.label(),()=>void n.action()))}}const $r="core.updateCache.v1",vd=1440*60*1e3,yd="https://api.github.com/repos/bropines/exhentai-auth-userscript/releases/latest",xn="https://github.com/bropines/exhentai-auth-userscript/releases/latest/download/exhentai-auth.user.js";function Xa(e){return e.trim().replace(/^v/i,"").split(".").map(t=>Number.parseInt(t,10)||0)}function wd(e,t){const n=Xa(e),r=Xa(t),o=Math.max(n.length,r.length);for(let a=0;a<o;a+=1){const i=n[a]??0,s=r[a]??0;if(i!==s)return i>s}return!1}function Ar(e,t){return{currentVersion:t,latestVersion:e.latestVersion,hasUpdate:wd(e.latestVersion,t),downloadUrl:e.downloadUrl||xn,releaseUrl:e.releaseUrl||xn}}function kd(e="1.4.3"){const t=Ce($r,null);return!t||typeof t.checkedAt!="number"?null:Ar(t,e)}async function Tr(e=!1,t="1.4.3"){const n=Ce($r,null);if(!e&&n&&typeof n.checkedAt=="number"&&Date.now()-n.checkedAt<vd)return Ar(n,t);try{const r=await an({method:"GET",url:yd,headers:{Accept:"application/vnd.github+json"},withCredentials:!1,timeout:1e4});if(r.status!==200)return null;const o=JSON.parse(r.responseText),a=(o.tag_name??"").replace(/^v/i,"").trim();if(!a)return null;const i=o.assets?.find(d=>d.name==="exhentai-auth.user.js"),s={checkedAt:Date.now(),latestVersion:a,downloadUrl:i?.browser_download_url||xn,releaseUrl:o.html_url||xn};return be($r,s),Ar(s,t)}catch{return null}}const bn=new Map;function Nr(e,t){return bn.set(e,t),()=>{bn.get(e)===t&&bn.delete(e)}}function Lr(e){for(const[t,n]of bn)if(t!==e)try{n()}catch{}}const Pd={safe:{pageIntervalMs:2e3,apiIntervalMs:600,jitterMaxMs:500,maxPerMinute:18,maxConcurrent:1},balanced:{pageIntervalMs:1200,apiIntervalMs:450,jitterMaxMs:350,maxPerMinute:28,maxConcurrent:1},fast:{pageIntervalMs:750,apiIntervalMs:300,jitterMaxMs:200,maxPerMinute:40,maxConcurrent:1}},Ja="core.queue.profile",Qa="core.queue.lastReqTs",Za="core.queue.reqWindow",Mr="core.queue.cooldownUntil",Rr="core.queue.strikeState",ei=6e4,Cd=15*6e4,Sd=6e4,Ed=3e5,$d=15e3;class At extends Error{retryAfterMs;constructor(t,n){const r=Math.max(1,Math.ceil(t/1e3));super(n??`Rate limited by server (retry after ${r}s)`),this.name="RateLimitError",this.retryAfterMs=Math.max(0,t)}}const Ad=/Your IP address has been temporarily banned|This IP address has been temporarily banned|excessive pageloads|excessive request rate|opening pages too fast|temporarily banned|509\.gif|Image Viewing Limit|slow down/i,gt=[],Ir=new Set;let Dr=0,Td=0,ti=0,jt=null,ni=0;function ri(e){return e==="safe"||e==="balanced"||e==="fast"}function oi(){const e=Ce(Ja,"balanced");return ri(e)?e:"balanced"}function Nd(e){ri(e)&&(be(Ja,e),zr(),Wt())}function ai(){return Pd[oi()]}function Ld(e){return e.length<6e3&&Ad.test(e)}function Md(e,t){return e===429||e===503||e===509||Ld(t)}function ii(e){const t=Ce(Za,[]);if(!Array.isArray(t))return[];const n=e-ei;return t.filter(r=>typeof r=="number"&&Number.isFinite(r)&&r>n).sort((r,o)=>r-o)}function Rd(e){ti=e,be(Qa,e);const t=ii(e);t.push(e),be(Za,t)}function Id(){const e=Ce(Mr,0);return typeof e=="number"&&Number.isFinite(e)?e:0}function Ut(){const e=Id()-Date.now();return e>0?e:0}function Ue(){return Ut()>0}function zr(){for(const e of Ir)try{e()}catch{}}function Or(e){return Ir.add(e),()=>{Ir.delete(e)}}function si(){jt!==null&&(clearTimeout(jt),jt=null)}function li(e){for(si();gt.length>0;)gt.shift()?.reject(e)}function Dd(e){const t=Date.now();if(t-ni<$d)return;ni=t;const n=Math.max(1,Math.ceil(e/1e3));sl("queue",`Rate limit detected — pausing requests for ${n}s`);try{X({title:`${l("antiban.toast")} (${n}s)`,variant:"destructive",duration:6e3})}catch{}}function zd(e){const t=Date.now();let n;{const o=Ce(Rr,{}),a=typeof o?.count=="number"&&Number.isFinite(o.count)?o.count:0,i=typeof o?.lastAt=="number"&&Number.isFinite(o.lastAt)?o.lastAt:0,s=t-i>Cd?1:a+1;be(Rr,{count:s,lastAt:t}),n=Math.min(Ed,Sd*2**(s-1))}be(Mr,t+n);const r=new At(n);return li(r),zr(),Dd(n),n}function Od(){be(Mr,0),be(Rr,{count:0,lastAt:0}),zr(),Wt()}function ci(e){si(),jt=setTimeout(()=>{jt=null,Wt()},Math.max(10,e))}function Wt(){if(gt.length===0)return;const e=Ut();if(e>0){li(new At(e));return}const t=ai();if(Dr>=t.maxConcurrent)return;const n=Date.now(),r=ii(n);if(r.length>=t.maxPerMinute&&r[0]!==void 0){const c=r[0]+ei-n+150;if(c>0){ci(c);return}}gt.sort((c,u)=>u.priority-c.priority||c.seq-u.seq);const o=gt[0];if(!o)return;const a=Ce(Qa,0),i=Math.max(ti,typeof a=="number"&&Number.isFinite(a)?a:0),s=o.opts.kind==="api"?t.apiIntervalMs:t.pageIntervalMs,d=Math.max(0,s+o.jitterMs-(n-i));if(d>0){ci(d);return}gt.shift(),Dr+=1,Rd(n),an({method:o.opts.method??"GET",url:o.opts.url,headers:o.opts.headers,data:o.opts.data,withCredentials:o.opts.withCredentials??!0,timeout:o.opts.timeout??15e3}).then(c=>{const u=c.responseText||"";if(Md(c.status,u)){const p=zd(),f=Math.max(1,Math.ceil(p/1e3)),g=c.status>=400?`Rate limited by server (HTTP ${c.status}, retry after ${f}s)`:void 0;o.reject(new At(p,g));return}o.resolve({status:c.status,text:u,finalUrl:c.finalUrl||o.opts.url})}).catch(c=>{o.reject(c instanceof Error?c:new Error("Request failed"))}).finally(()=>{Dr-=1,Wt()})}function Ae(e){const t=Ut();if(t>0)return Promise.reject(new At(t));const n=ai(),r=n.jitterMaxMs>0?Math.floor(Math.random()*n.jitterMaxMs):0;return new Promise((o,a)=>{gt.push({opts:e,priority:e.priority??5,seq:++Td,jitterMs:r,resolve:o,reject:a}),Wt()})}function Tt(e){return new DOMParser().parseFromString(e,"text/html")}const Z=":where(:not(#ehx-root, #ehx-root *, .ehx-scope, .ehx-scope *, .ehx-tokens, .ehx-tokens *))";function Hd(){return`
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
  display: none;
}

body {
  background-color: var(--ehx-background);
  color: var(--ehx-foreground);
  font-family: var(--ehx-font);
  font-size: 13px;
  line-height: 1.5;
  margin: 0;
  padding: 0 0 32px;
  -webkit-font-smoothing: antialiased;
  -moz-osx-font-smoothing: grayscale;
}

a${Z} {
  color: var(--ehx-link);
  text-decoration: none;
  transition: color 150ms ease, opacity 150ms ease;
}

a${Z}:hover {
  text-decoration: underline;
  text-underline-offset: 3px;
}

hr${Z} {
  border: none;
  border-top: 1px solid var(--ehx-border);
  margin: 14px 0;
}

input${Z}:not([type="checkbox"]):not([type="radio"]):not([type="submit"]):not([type="button"]):not([type="reset"]):not([type="image"]),
select${Z},
textarea${Z} {
  background-color: var(--ehx-background);
  color: var(--ehx-foreground);
  border: 1px solid var(--ehx-input);
  border-radius: var(--ehx-radius);
  font-family: var(--ehx-font);
  font-size: 13px;
  padding: 6px 10px;
  outline: none;
  box-sizing: border-box;
  transition: border-color 150ms ease, box-shadow 150ms ease, background-color 150ms ease;
}

select${Z} {
  padding-right: 26px;
}

input${Z}:not([type="checkbox"]):not([type="radio"]):not([type="submit"]):not([type="button"]):not([type="reset"]):not([type="image"]):focus,
select${Z}:focus,
textarea${Z}:focus {
  border-color: var(--ehx-ring);
  box-shadow: 0 0 0 2px color-mix(in srgb, var(--ehx-ring) 25%, transparent);
}

input${Z}::placeholder,
textarea${Z}::placeholder {
  color: var(--ehx-muted-foreground);
}

input[type="checkbox"]${Z},
input[type="radio"]${Z} {
  appearance: none;
  -webkit-appearance: none;
  display: inline-grid;
  place-content: center;
  width: 16px;
  height: 16px;
  min-width: 16px;
  min-height: 16px;
  margin: 0;
  padding: 0;
  vertical-align: middle;
  background-color: var(--ehx-background);
  border: 1px solid color-mix(in srgb, var(--ehx-primary) 55%, var(--ehx-input));
  cursor: pointer;
  box-sizing: border-box;
  transition: background-color 150ms ease, border-color 150ms ease, box-shadow 150ms ease;
}

input[type="checkbox"]${Z} {
  border-radius: 4px;
}

input[type="radio"]${Z} {
  border-radius: 9999px;
}

input[type="checkbox"]${Z}:checked {
  background-color: var(--ehx-primary);
  border-color: var(--ehx-primary);
  background-image: var(--ehx-check);
  background-repeat: no-repeat;
  background-position: center;
  background-size: 12px 12px;
}

input[type="radio"]${Z}:checked {
  border-color: var(--ehx-primary);
  background-image: radial-gradient(circle, var(--ehx-primary) 0 4px, transparent 4.5px);
  background-repeat: no-repeat;
  background-position: center;
}

input[type="checkbox"]${Z}:focus-visible,
input[type="radio"]${Z}:focus-visible {
  outline: none;
  box-shadow: 0 0 0 2px color-mix(in srgb, var(--ehx-ring) 35%, transparent);
}

input[type="checkbox"]${Z}:disabled,
input[type="radio"]${Z}:disabled {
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

button${Z},
input[type="submit"]${Z},
input[type="button"]${Z},
input[type="reset"]${Z} {
  background-color: var(--ehx-secondary);
  color: var(--ehx-secondary-foreground);
  border: 1px solid var(--ehx-border);
  border-radius: var(--ehx-radius);
  font-family: var(--ehx-font);
  font-size: 13px;
  font-weight: 500;
  padding: 6px 12px;
  cursor: pointer;
  line-height: 1.3;
  transition: background-color 150ms ease, border-color 150ms ease, color 150ms ease, box-shadow 150ms ease;
}

button${Z}:hover,
input[type="submit"]${Z}:hover,
input[type="button"]${Z}:hover,
input[type="reset"]${Z}:hover {
  background-color: var(--ehx-accent);
  color: var(--ehx-accent-foreground);
  border-color: var(--ehx-ring);
}

button${Z}:focus-visible,
input[type="submit"]${Z}:focus-visible,
input[type="button"]${Z}:focus-visible {
  outline: none;
  box-shadow: 0 0 0 2px color-mix(in srgb, var(--ehx-ring) 35%, transparent);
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

/* ==========================================================================
   Top Navigation Bar (#nb)
   ========================================================================== */

#nb {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: center;
  gap: 4px;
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
  padding: 6px 11px;
  border-radius: var(--ehx-radius);
  border: 1px solid transparent;
  color: var(--ehx-muted-foreground);
  font-size: 13px;
  font-weight: 500;
  line-height: 1.4;
  vertical-align: middle;
  text-decoration: none;
  transition: background-color 150ms ease, color 150ms ease, border-color 150ms ease, box-shadow 150ms ease;
}

#nb a:hover {
  background-color: var(--ehx-accent);
  color: var(--ehx-accent-foreground);
  text-decoration: none;
}

#nb a.nbw {
  color: var(--ehx-foreground);
  font-weight: 600;
}

#nb a[data-ehx-nav-active="1"] {
  background-color: var(--ehx-secondary);
  color: var(--ehx-foreground);
  border: 1px solid var(--ehx-border);
  box-shadow: inset 0 -2px 0 var(--ehx-primary);
  font-weight: 600;
}

/* ==========================================================================
   Main Container (.ido) & Search Box (#searchbox, .cs, #advdiv)
   ========================================================================== */

div.ido {
  background-color: var(--ehx-background);
  border: none;
  border-radius: var(--ehx-radius);
  max-width: 1260px;
  width: auto;
  margin: 16px auto;
  padding: 16px 20px;
  box-sizing: border-box;
}

h1.ih {
  color: var(--ehx-foreground);
  font-size: 20px;
  font-weight: 600;
  letter-spacing: -0.01em;
  margin: 0 0 14px;
  padding: 0;
  border: none;
}

#searchbox {
  background-color: var(--ehx-card);
  border: 1px solid var(--ehx-border);
  border-radius: var(--ehx-radius);
  width: 100%;
  max-width: 1220px;
  margin: 0 auto 16px;
  padding: 14px 16px;
  box-sizing: border-box;
}

#searchbox form > div {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: center;
  gap: 8px;
}

#searchbox table.itc {
  margin: 0 auto 10px;
  border-collapse: separate;
  border-spacing: 5px;
}

#searchbox table.itc td {
  padding: 0;
}

.cs {
  border-radius: calc(var(--ehx-radius) - 2px);
  font-family: var(--ehx-font);
  font-size: 11px;
  font-weight: 600;
  letter-spacing: 0.02em;
  padding: 4px 10px;
  height: auto;
  line-height: 1.4;
  border: 1px solid color-mix(in srgb, currentColor 20%, transparent);
  box-shadow: none;
  text-shadow: 0 1px 1px rgba(0, 0, 0, 0.35);
  transition: transform 120ms ease, filter 150ms ease, box-shadow 150ms ease;
}

.cs:hover {
  filter: brightness(1.08);
}

#searchbox input[name="f_search"],
#f_search {
  flex: 1 1 320px;
  width: auto;
  min-width: 240px;
  max-width: 620px;
  height: 36px;
  padding: 6px 12px;
}

#searchbox input[type="submit"],
#searchbox button[type="submit"],
#searchbox input[type="button"] {
  height: 36px;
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
  background-color: color-mix(in srgb, var(--ehx-primary) 88%, var(--ehx-background));
  color: var(--ehx-primary-foreground);
  border-color: var(--ehx-primary);
}

#searchbox p.nopm,
#searchbox .nopm {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: center;
  gap: 8px;
  margin: 10px 0 0;
  color: var(--ehx-muted-foreground);
}

#searchbox form > div > a,
#searchbox p.nopm a,
#searchbox .nopm a,
.searchtext a,
p.ip a {
  display: inline-flex;
  align-items: center;
  height: 28px;
  padding: 0 11px;
  margin: 2px 4px;
  border: 1px solid var(--ehx-border);
  border-radius: var(--ehx-radius);
  background-color: var(--ehx-secondary);
  color: var(--ehx-foreground);
  font-size: 12px;
  font-weight: 500;
  text-decoration: none;
  transition: background-color 150ms ease, border-color 150ms ease;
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

#torrentsearch,
div.ido form[action*="torrents.php"] {
  background-color: var(--ehx-card);
  border: 1px solid var(--ehx-border);
  border-radius: var(--ehx-radius);
  width: 100%;
  max-width: 1220px;
  margin: 0 auto 14px;
  padding: 14px 16px;
  box-sizing: border-box;
}

form[action*="torrents"] a,
#torrentsearch a,
.ido > div > p a[href*="torrents.php"] {
  display: inline-flex;
  align-items: center;
  height: 28px;
  padding: 0 11px;
  margin: 2px 4px;
  border: 1px solid var(--ehx-border);
  border-radius: var(--ehx-radius);
  background-color: var(--ehx-secondary);
  color: var(--ehx-foreground);
  font-size: 12px;
  font-weight: 500;
  text-decoration: none;
  transition: background-color 150ms ease, border-color 150ms ease;
}

form[action*="torrents"] a:hover,
#torrentsearch a:hover,
.ido > div > p a[href*="torrents.php"]:hover {
  background-color: var(--ehx-accent);
  border-color: var(--ehx-ring);
  text-decoration: none;
}

#advdiv {
  background-color: var(--ehx-background);
  border: 1px solid var(--ehx-border);
  border-radius: var(--ehx-radius);
  margin: 12px auto 0;
  padding: 12px 14px;
  color: var(--ehx-foreground);
  box-sizing: border-box;
}

#advdiv table {
  margin: 0 auto;
  border-spacing: 6px;
}

#advdiv td {
  color: var(--ehx-foreground);
  font-size: 12px;
}

#fsdiv,
.searchtext,
.searchwarn {
  color: var(--ehx-muted-foreground);
  font-size: 12px;
}

/* ==========================================================================
   Favorites Category Pills (.ido > .nosel)
   ========================================================================== */

.ido > .nosel {
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: 6px;
  width: 100%;
  max-width: 1220px;
  margin: 0 auto 14px;
  padding: 10px 12px;
  background-color: var(--ehx-card);
  border: 1px solid var(--ehx-border);
  border-radius: var(--ehx-radius);
  box-sizing: border-box;
}

.ido > .nosel > br,
.ido > .nosel > .c {
  display: none;
}

.ido > .nosel > .fp,
.ido > .nosel > .fps {
  float: none;
  width: auto;
  min-width: 150px;
  height: auto;
  min-height: 30px;
  margin: 0;
  padding: 5px 10px;
  display: inline-flex;
  align-items: center;
  gap: 6px;
  cursor: pointer;
  background-color: var(--ehx-background);
  border: 1px solid var(--ehx-border);
  border-radius: var(--ehx-radius);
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
}

.ido > .nosel > .fp > div.i,
.ido > .nosel > .fps > div.i {
  width: 16px;
  height: 16px;
  flex-shrink: 0;
}

.ido > .nosel > .fp:not(:has(.i)) {
  min-width: auto;
  padding: 5px 14px;
  font-weight: 500;
  background-color: var(--ehx-secondary);
  border-color: var(--ehx-border);
  justify-content: center;
}

/* ==========================================================================
   Pagination (.ptt, .ptb, .searchnav)
   ========================================================================== */

table.ptt,
table.ptb {
  margin: 14px auto;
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
  min-width: 34px;
  height: 32px;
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
  padding: 0 10px;
  color: var(--ehx-foreground);
  font-weight: 500;
  font-size: 13px;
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
  justify-content: flex-start;
  gap: 8px;
  width: 100%;
  max-width: 1220px;
  margin: 12px auto;
  padding: 8px 12px;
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
  padding: 0;
  margin: 0;
  width: auto;
  min-width: 0;
  max-width: none;
  color: var(--ehx-muted-foreground);
  font-size: 13px;
}

body .searchnav > div:first-child:empty {
  display: none;
}

body .searchnav > div:last-child {
  margin-left: auto;
}

body .searchnav a,
body .searchnav span {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  height: 32px;
  padding: 0 12px;
  border-radius: var(--ehx-radius);
  white-space: nowrap;
  font-size: 13px;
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

body .searchnav span {
  background-color: var(--ehx-background);
  border: 1px solid var(--ehx-border);
  color: var(--ehx-muted-foreground);
  opacity: 0.55;
  cursor: default;
}

body .searchnav select {
  width: auto;
  min-width: 120px;
  max-width: 220px;
  height: 32px;
  padding: 0 24px 0 10px;
}

body #rangebar {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 4px;
  width: 100%;
  max-width: 1220px;
  height: auto;
  margin: 0 auto 10px;
  padding: 8px 12px;
  background-color: var(--ehx-card);
  border: 1px solid var(--ehx-border);
  border-radius: var(--ehx-radius);
  box-sizing: border-box;
}

body #rangebar a {
  flex: 1 1 0;
  height: 14px;
  display: flex;
  align-items: center;
  justify-content: center;
  margin: 0;
  padding: 0;
  border-radius: 9999px;
}

body #rangebar a > div {
  width: 100%;
  height: 6px;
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

.gl4t a:hover,
.glname a:hover {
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
  background-color: var(--ehx-secondary);
  color: var(--ehx-secondary-foreground);
  border: 1px solid var(--ehx-border);
  border-radius: 9999px;
  padding: 1px 8px;
  margin: 2px 3px 2px 0;
  font-size: 11px;
  font-weight: 500;
  line-height: 1.5;
  transition: background-color 120ms ease, border-color 120ms ease;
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

/* ==========================================================================
   Gallery Detail Page (.gm, #gd1–#gd5, #taglist, #gdt, #cdiv, .c1)
   ========================================================================== */

#gd5 p.g2 img,
#gd5 p.g3 img,
#gdf img[src*="mr.gif"],
#gd6 img[src*="mr.gif"] {
  display: none;
}

div.gm:not(#cdiv) {
  display: grid;
  grid-template-columns: auto minmax(0, 1fr);
  grid-template-rows: auto 1fr;
  gap: 12px 16px;
  align-items: start;
  max-width: 1220px;
  width: auto;
  height: auto;
  margin: 16px auto;
  padding: 16px;
  background-color: var(--ehx-card);
  border: 1px solid var(--ehx-border);
  border-radius: var(--ehx-radius);
  box-sizing: border-box;
}

div.gm > .c,
#gmid > .c {
  display: none;
}

#gleft {
  position: static;
  float: none;
  grid-column: 1;
  grid-row: 1 / span 2;
  margin: 0;
  width: auto;
  height: auto;
  background: transparent;
}

#gmid {
  position: static;
  float: none;
  grid-column: 2;
  grid-row: 2;
  width: auto;
  height: auto;
  min-height: 0;
  margin: 0;
  padding: 0;
  background: transparent;
  border: none;
  display: flex;
  flex-direction: column;
  gap: 12px;
  min-width: 0;
}

.ehx-gm-cols {
  display: grid;
  grid-template-columns: minmax(200px, 230px) minmax(0, 1fr) minmax(175px, 195px);
  gap: 14px;
  align-items: stretch;
  width: 100%;
}

@media (max-width: 1020px) {
  div.gm:not(#cdiv) {
    grid-template-columns: 1fr;
  }

  #gleft,
  #gd2,
  #gmid {
    grid-column: 1;
    grid-row: auto;
  }

  .ehx-gm-cols {
    grid-template-columns: 1fr;
  }
}

#gd1 {
  border-radius: calc(var(--ehx-radius) - 2px);
  overflow: hidden;
  border: 1px solid var(--ehx-border);
  background-color: var(--ehx-background);
}

#gd1 > div {
  border-radius: calc(var(--ehx-radius) - 2px);
}

#gd2 {
  position: static;
  float: none;
  grid-column: 2;
  grid-row: 1;
  width: auto;
  height: auto;
  min-height: 0;
  background: transparent;
  border-bottom: 1px solid var(--ehx-border);
  padding: 0 0 10px;
  margin: 0;
}

#gd2 h1#gn {
  color: var(--ehx-foreground);
  font-size: 18px;
  font-weight: 600;
  line-height: 1.35;
  margin: 0 0 4px;
}

#gd2 h1#gj {
  color: var(--ehx-muted-foreground);
  font-size: 13px;
  font-weight: 400;
  line-height: 1.4;
  margin: 0;
}

#gd3 {
  float: none;
  width: auto;
  height: 100%;
  margin: 0;
  padding: 0 12px 0 0;
  background: transparent;
  border-right: 1px solid var(--ehx-border);
  display: flex;
  flex-direction: column;
  gap: 8px;
  box-sizing: border-box;
}

#gdd,
#gdr,
#gdf,
#gd6,
#gd7 {
  float: none;
  width: auto;
  height: auto;
  margin: 0;
  background: transparent;
}

#gdn {
  color: var(--ehx-muted-foreground);
  font-size: 12px;
  margin: 0;
}

#gdd table {
  width: 100%;
  border-collapse: collapse;
}

#gdd td.gdt1 {
  color: var(--ehx-muted-foreground);
  font-size: 12px;
  padding: 2px 6px 2px 0;
}

#gdd td.gdt2 {
  color: var(--ehx-foreground);
  font-size: 12px;
  padding: 2px 0;
}

#gdr {
  padding-top: 8px;
  border-top: 1px solid var(--ehx-border);
  color: var(--ehx-muted-foreground);
}

#gd4 {
  float: none;
  width: auto;
  height: 100%;
  min-height: 0;
  margin: 0;
  padding: 0;
  background: transparent;
  border: none;
  overflow: visible;
  display: flex;
  flex-direction: column;
  box-sizing: border-box;
}

#taglist {
  flex: 1 1 auto;
  height: auto;
  max-height: none;
  overflow: visible;
  background: transparent;
  color: var(--ehx-foreground);
}

#taglist table {
  width: 100%;
  border-collapse: collapse;
}

#taglist td.tc {
  color: var(--ehx-muted-foreground);
  font-size: 12px;
  font-weight: 600;
  padding: 4px 8px 4px 0;
  vertical-align: top;
  white-space: nowrap;
}

#taglist td {
  padding: 3px 0;
}

#tagmenu_act,
#tagmenu_new {
  position: static;
  float: none;
  width: auto;
  height: auto;
  background-color: var(--ehx-background);
  border: 1px solid var(--ehx-border);
  border-radius: var(--ehx-radius);
  color: var(--ehx-foreground);
  padding: 8px 10px;
  margin-top: 8px;
  box-sizing: border-box;
}

#tagmenu_new form {
  display: flex;
  align-items: center;
  gap: 6px;
  width: 100%;
}

#tagmenu_new input[type="text"] {
  flex: 1 1 auto;
  min-width: 0;
  width: auto;
}

table.itg.glte td.tc {
  white-space: nowrap;
}

#gd5 {
  float: none;
  align-self: start;
  width: auto;
  height: auto;
  margin: 0;
  padding: 10px;
  background-color: var(--ehx-background);
  border: 1px solid var(--ehx-border);
  border-radius: var(--ehx-radius);
  display: flex;
  flex-direction: column;
  gap: 6px;
  box-sizing: border-box;
}

#gd5 p.g2,
#gd5 p.g3 {
  margin: 0;
  padding: 0;
}

#gd5 p.g2 a,
#gd5 p.g3 a {
  display: flex;
  align-items: center;
  width: 100%;
  padding: 6px 10px;
  border: 1px solid var(--ehx-border);
  border-radius: calc(var(--ehx-radius) - 2px);
  background-color: var(--ehx-secondary);
  color: var(--ehx-foreground);
  font-size: 12px;
  font-weight: 500;
  text-decoration: none;
  box-sizing: border-box;
  transition: background-color 150ms ease, border-color 150ms ease;
}

#gd5 p.g2 a:hover,
#gd5 p.g3 a:hover {
  background-color: var(--ehx-accent);
  border-color: var(--ehx-ring);
  text-decoration: none;
}

#gdf,
#gd6,
#gd7 {
  color: var(--ehx-muted-foreground);
  font-size: 12px;
}

#gdf {
  margin-top: auto;
  padding-top: 8px;
  display: flex;
  justify-content: center;
}

#gdf a,
#favoritelink {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  padding: 5px 10px;
  border: 1px solid var(--ehx-border);
  border-radius: var(--ehx-radius);
  background-color: var(--ehx-secondary);
  color: var(--ehx-foreground);
  font-size: 12px;
  font-weight: 500;
  text-decoration: none;
  transition: background-color 150ms ease, border-color 150ms ease;
}

#gdf a:hover,
#favoritelink:hover {
  background-color: var(--ehx-accent);
  border-color: var(--ehx-ring);
  text-decoration: none;
}

#gd6 a,
#gd7 a {
  color: var(--ehx-link);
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

#gdo {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  max-width: 1220px;
  width: auto;
  height: auto;
  margin: 8px auto;
  padding: 0 4px;
  float: none;
  position: static;
  color: var(--ehx-muted-foreground);
  font-size: 12px;
  box-sizing: border-box;
}

#gdo > div {
  position: static;
  float: none;
  width: auto;
  height: auto;
  margin: 0;
  padding: 0;
}

#gdo > div > div,
#gdo2,
#gdo4 {
  position: static;
  top: auto;
  left: auto;
  right: auto;
  display: inline-flex;
  flex-wrap: nowrap;
  align-items: center;
  gap: 4px;
  width: auto;
  height: auto;
  float: none;
  margin: 0;
  padding: 0;
}

.ths,
.tha {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  min-width: 36px;
  height: 26px;
  padding: 0 9px;
  margin: 0;
  float: none;
  white-space: nowrap;
  border-radius: calc(var(--ehx-radius) - 2px);
  border: 1px solid var(--ehx-border);
  background-color: var(--ehx-secondary);
  color: var(--ehx-foreground);
  font-size: 12px;
  transition: background-color 120ms ease, border-color 120ms ease;
}

.ths {
  background-color: var(--ehx-primary);
  border-color: var(--ehx-primary);
  color: var(--ehx-primary-foreground);
  font-weight: 600;
}

.tha:hover {
  background-color: var(--ehx-accent);
  border-color: var(--ehx-ring);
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

#cdiv > a {
  display: none;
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
  justify-content: space-between;
  gap: 8px;
  background-color: var(--ehx-secondary);
  border: none;
  border-bottom: 1px solid var(--ehx-border);
  padding: 8px 14px;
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

.c4 a {
  display: inline-flex;
  align-items: center;
  padding: 2px 8px;
  border: 1px solid var(--ehx-border);
  border-radius: calc(var(--ehx-radius) - 2px);
  background-color: var(--ehx-background);
  color: var(--ehx-foreground);
  font-size: 11px;
  font-weight: 500;
  text-decoration: none;
  transition: background-color 150ms ease, border-color 150ms ease;
}

.c4 a:hover {
  background-color: var(--ehx-accent);
  border-color: var(--ehx-ring);
  text-decoration: none;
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

/* ==========================================================================
   Reader Page (#i1 – #i7)
   ========================================================================== */

#i1 {
  background-color: var(--ehx-card);
  border: 1px solid var(--ehx-border);
  border-radius: var(--ehx-radius);
  margin: 12px auto;
  padding: 14px 16px;
  max-width: calc(100vw - 24px);
  box-sizing: border-box;
}

#i1 h1 {
  color: var(--ehx-foreground);
  font-size: 16px;
  font-weight: 600;
  margin: 0 0 10px;
}

#i2,
#i4 {
  background-color: var(--ehx-secondary);
  border: 1px solid var(--ehx-border);
  border-radius: var(--ehx-radius);
  padding: 8px 12px;
  margin: 8px auto;
  color: var(--ehx-foreground);
  box-sizing: border-box;
}

#i3 {
  margin: 12px auto;
  text-align: center;
}

#i3 img {
  border-radius: calc(var(--ehx-radius) - 2px);
  max-width: 100%;
  height: auto !important;
  box-shadow: var(--ehx-shadow);
}

#i5 {
  margin: 10px auto 6px;
}

#i5 a {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  padding: 6px 12px;
  background-color: var(--ehx-secondary);
  border: 1px solid var(--ehx-border);
  border-radius: var(--ehx-radius);
  color: var(--ehx-foreground);
}

#i5 a:hover {
  background-color: var(--ehx-accent);
  border-color: var(--ehx-ring);
}

#i6,
#i7 {
  color: var(--ehx-muted-foreground);
  font-size: 12px;
  margin: 8px auto 0;
  padding: 6px 0 0;
  border-top: 1px solid var(--ehx-border);
}

#i6 a,
#i7 a {
  color: var(--ehx-muted-foreground);
}

#i6 a:hover,
#i7 a:hover {
  color: var(--ehx-link);
}

/* ==========================================================================
   Settings Page (uconfig.php: #outer, .ehx-uconfig-group, .optouter)
   ========================================================================== */

#outer {
  background-color: var(--ehx-card);
  border: 1px solid var(--ehx-border);
  border-radius: var(--ehx-radius);
  max-width: 1220px;
  width: auto;
  margin: 16px auto;
  padding: 20px;
  box-sizing: border-box;
  color: var(--ehx-foreground);
}

#outer h1,
#outer h2 {
  color: var(--ehx-foreground);
  font-weight: 600;
  border-bottom: 1px solid var(--ehx-border);
  padding-bottom: 6px;
  margin: 0 0 12px;
}

#outer > div > form:has(h2) {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 14px;
  align-items: start;
}

#outer > div > form:has(h2) > a[name] {
  display: none;
}

@media (max-width: 920px) {
  #outer > div > form:has(h2) {
    grid-template-columns: 1fr;
  }
}

#profile_outer,
#apply,
.ehx-uconfig-group[data-ehx-wide="1"] {
  grid-column: 1 / -1;
}

.ehx-uconfig-group {
  background-color: var(--ehx-background);
  border: 1px solid var(--ehx-border);
  border-radius: var(--ehx-radius);
  padding: 14px 16px;
  display: flex;
  flex-direction: column;
  gap: 10px;
  box-sizing: border-box;
  min-width: 0;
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
  background-color: var(--ehx-background);
  border: 1px solid var(--ehx-border);
  border-radius: var(--ehx-radius);
  padding: 14px 16px;
  margin: 0 0 14px;
  box-sizing: border-box;
}

.optmain {
  color: var(--ehx-foreground);
}

.optsub {
  color: var(--ehx-muted-foreground);
  font-size: 12px;
  margin-top: 6px;
}

body #profile_outer {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
  width: 100%;
  max-width: none;
  height: auto;
  min-height: 48px;
  background-color: var(--ehx-background);
  border: 1px solid var(--ehx-border);
  border-radius: var(--ehx-radius);
  color: var(--ehx-foreground);
  padding: 12px 14px;
  margin: 0 0 16px;
  box-sizing: border-box;
}

body #profile_select,
body #profile_action {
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

#catset {
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
}

#catset .cs {
  margin: 0;
}

#apply {
  margin-top: 4px;
  padding-top: 14px;
  border-top: 1px solid var(--ehx-border);
  text-align: center;
}

#apply input[type="submit"] {
  background-color: var(--ehx-primary);
  color: var(--ehx-primary-foreground);
  border-color: var(--ehx-primary);
  padding: 8px 20px;
}

/* ==========================================================================
   Additional ExHentai Containers (Light/Dark Parity)
   ========================================================================== */

#formdiv {
  background-color: var(--ehx-background);
  border: 1px solid var(--ehx-border);
  border-radius: var(--ehx-radius);
  color: var(--ehx-foreground);
  padding: 12px 14px;
  margin-top: 12px;
  box-sizing: border-box;
}

#commenttext {
  background-color: var(--ehx-background);
  color: var(--ehx-foreground);
  border: 1px solid var(--ehx-input);
  border-radius: var(--ehx-radius);
  width: 100%;
  max-width: 100%;
  box-sizing: border-box;
}

.fp,
.fps {
  background-color: var(--ehx-card);
  border: 1px solid var(--ehx-border);
  border-radius: var(--ehx-radius);
  color: var(--ehx-foreground);
  padding: 6px 10px;
  box-sizing: border-box;
  transition: background-color 120ms ease, border-color 120ms ease;
}

.fp:hover {
  background-color: var(--ehx-accent);
  border-color: var(--ehx-ring);
}

.fps {
  background-color: var(--ehx-secondary);
  border-color: var(--ehx-ring);
  font-weight: 600;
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

#favform {
  background: transparent;
  border: none;
  padding: 0;
  margin: 0;
}

div.ido form[action*="favorites.php"]:has(input[name="favsearch"]) {
  width: 100%;
  max-width: 1220px;
  margin: 0 auto 14px;
  box-sizing: border-box;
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

#ddact {
  background-color: var(--ehx-background);
  border: 1px solid var(--ehx-border);
  border-radius: var(--ehx-radius);
  color: var(--ehx-foreground);
  padding: 8px 12px;
  margin: 10px auto;
  box-sizing: border-box;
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

.sn {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 6px;
  color: var(--ehx-foreground);
}

.optrow {
  color: var(--ehx-foreground);
  border-bottom: 1px solid var(--ehx-border);
  padding: 6px 0;
}

.optrow:last-child {
  border-bottom: none;
}

:root[data-ehx-fw="1"] #gdt,
:root[data-ehx-fw="1"] div.ido,
:root[data-ehx-fw="1"] #searchbox,
:root[data-ehx-fw="1"] .ido > .nosel,
:root[data-ehx-fw="1"] .searchnav,
:root[data-ehx-fw="1"] #rangebar,
:root[data-ehx-fw="1"] table.itg,
:root[data-ehx-fw="1"] .itg.gld,
:root[data-ehx-fw="1"] .ehx-hero,
:root[data-ehx-fw="1"] .ehx-gtoolbar,
:root[data-ehx-fw="1"] #cdiv,
:root[data-ehx-fw="1"] #torrentsearch,
:root[data-ehx-fw="1"] div.ido form[action*="torrents.php"] {
  max-width: none;
}

:root[data-ehx-fw="1"] #gdt,
:root[data-ehx-fw="1"] div.ido {
  margin-left: 16px;
  margin-right: 16px;
}

/* My Tags (/mytags) */
body #tagset_outer,
body #usertags_outer,
body #usertags_mass {
  width: 100%;
  max-width: none;
  box-sizing: border-box;
}

#tagset_outer,
#usertags_outer {
  background-color: var(--ehx-card);
  border: 1px solid var(--ehx-border);
  border-radius: var(--ehx-radius);
  color: var(--ehx-foreground);
  padding: 12px 14px;
  margin: 12px auto;
  box-sizing: border-box;
}

body #tagset_outer,
body #usertags_outer > div,
body #usertags_mass {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 10px;
  width: auto;
  height: auto;
  float: none;
}

body #tagset_outer,
body #usertags_outer > div {
  justify-content: flex-start;
}

body #usertags_outer > div > div:first-child {
  flex: 1 1 260px;
  min-width: 220px;
  justify-content: flex-start;
}

body #tagset_outer > div,
body #usertags_outer > div > div,
body #usertags_mass > div {
  float: none;
  width: auto;
  height: auto;
  margin: 0;
  padding: 0;
  display: inline-flex;
  align-items: center;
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
  background-color: color-mix(in srgb, var(--ehx-primary) 16%, var(--ehx-secondary));
  border-color: color-mix(in srgb, var(--ehx-primary) 45%, var(--ehx-border));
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
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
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

.ehx-gtoolbar-count {
  font-size: 12px;
  color: var(--ehx-muted-foreground);
  white-space: nowrap;
}

.ehx-gtb-pages {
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
  background-color: color-mix(in srgb, var(--ehx-foreground) 12%, var(--ehx-secondary));
  border-color: var(--ehx-ring);
  color: var(--ehx-foreground);
  font-weight: 600;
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

[data-ehx-replaced="1"],
div.gm[data-ehx-replaced="1"],
div.gtb[data-ehx-replaced="1"],
#gdo[data-ehx-replaced="1"] {
  display: none;
}
`}const Kt="data-ehx-cloak",di="data-ehx-ready",ui="ehx-cloak-style",qd=1500,Bd=[`html[${Kt}],`,`html[${Kt}] body {`,"  background-color: var(--ehx-background, #09090b) !important;","}",`html[${Kt}] body > *:not(#ehx-root) {`,"  opacity: 0 !important;","  pointer-events: none !important;","}",`html[${di}] body > *:not(#ehx-root) {`,"  transition: opacity 120ms ease-out;","}"].join(`
`);let Vt=null,Gt=null;function pi(){Vt!==null&&(clearTimeout(Vt),Vt=null),Gt!==null&&typeof cancelAnimationFrame=="function"&&(cancelAnimationFrame(Gt),Gt=null)}function hi(){pi();const e=document.documentElement;e&&(e.removeAttribute(Kt),e.setAttribute(di,""))}function Fd(){if(typeof document>"u"||document.readyState!=="loading"||document.body)return;const e=document.documentElement;if(e){if(e.setAttribute(Kt,""),!document.getElementById(ui)){const t=document.createElement("style");t.id=ui,t.textContent=Bd,(document.head??e).appendChild(t)}pi(),Vt=setTimeout(()=>{Vt=null,Hr()},qd)}}function Hr(){if(!(typeof document>"u")){if(document.hidden||typeof requestAnimationFrame!="function"){hi();return}Gt===null&&(Gt=requestAnimationFrame(hi))}}const jd=new Set(["/","/doujinshi","/manga","/artistcg","/gamecg","/western","/non-h","/imageset","/cosplay","/asianporn","/misc"]),Ud=["/watched","/popular","/torrents.php","/favorites.php","/uconfig.php","/upld/","/mytags"];function Wd(e){const t=e.toLowerCase();return!!(jd.has(t)||t.startsWith("/tag/")||t.startsWith("/uploader/"))}function Kd(e,t){const n=e.toLowerCase(),r=t.toLowerCase();if(Wd(n))return r==="/";for(const o of Ud)if(n===o||n.startsWith(`${o}/`))return r===o||r.startsWith(`${o}/`);return!1}function Vd(){const e=[],t=document.querySelectorAll("#nb a[href]"),n=window.location.hostname,r=window.location.pathname||"/";for(const o of t){let a;try{a=new URL(o.href,window.location.href)}catch{continue}if(a.hostname===n&&Kd(r,a.pathname||"/")){e.push({el:o,prevActive:o.getAttribute("data-ehx-nav-active"),prevCurrent:o.getAttribute("aria-current")}),o.setAttribute("data-ehx-nav-active","1"),o.setAttribute("aria-current","page");break}}return()=>{for(const o of e)o.prevActive===null?o.el.removeAttribute("data-ehx-nav-active"):o.el.setAttribute("data-ehx-nav-active",o.prevActive),o.prevCurrent===null?o.el.removeAttribute("aria-current"):o.el.setAttribute("aria-current",o.prevCurrent)}}function Gd(){const e=new Map,t=document.querySelectorAll("#searchbox form > div, #searchbox .nopm, .searchtext p, p.ip, #postnewcomment, .c4, #torrentsearch");for(const n of t)for(let r=n.firstChild;r;r=r.nextSibling){if(r.nodeType!==Node.TEXT_NODE)continue;const o=r,a=o.nodeValue;if(a===null)continue;const i=a.trim();if(!i.includes("[")&&!i.includes("]")||e.has(o))continue;e.set(o,a);const s=a.replace(/[\[\]]/g,"");o.nodeValue=s.trim()?s:""}return()=>{for(const[n,r]of e)n.nodeValue=r;e.clear()}}function Yd(e){for(let t=e.length-1;t>=0;t-=1){const n=e[t];if(!n||!n.wrapper.isConnected)continue;const r=n.wrapper.nextSibling;for(const o of n.children)n.parent.insertBefore(o,r??n.anchor);n.wrapper.remove()}}function Xd(){const t=Array.from(document.querySelectorAll("#outer form")).find(o=>o.querySelector("h2")!==null)??document.querySelector("#outer > div > form")??document.querySelector("#outer");if(!t)return()=>{};if(t.querySelector(".ehx-uconfig-group"))return()=>{};const n=[],r=Array.from(t.children).filter(o=>o.tagName==="H2");for(const o of r){if(!o.parentNode||o.parentNode!==t)continue;const a=[o];let i=0,s=o.nextSibling;for(;s;){if(s.nodeType===Node.ELEMENT_NODE){const p=s;if(p.tagName==="A"&&p.hasAttribute("name")){a.push(p),s=s.nextSibling;continue}if(p.classList.contains("optouter")){a.push(p),i+=1,s=s.nextSibling;continue}break}if(s.nodeType===Node.TEXT_NODE&&!s.nodeValue?.trim()){s=s.nextSibling;continue}break}if(a.length<=1&&i===0)continue;const d=document.createElement("section");d.className="ehx-uconfig-group";const c=o;t.insertBefore(d,c);for(const p of a)d.appendChild(p);(i>=2||d.querySelector("#catset, textarea, table, .optrow")!==null)&&d.setAttribute("data-ehx-wide","1"),n.push({wrapper:d,parent:t,children:a,anchor:d.nextSibling})}return()=>Yd(n)}function Jd(e){const t=[];return t.push(Vd()),t.push(Gd()),e==="uconfig"&&t.push(Xd()),()=>{for(let n=t.length-1;n>=0;n-=1)t[n]?.()}}const Qd=/(?:^|[^a-f0-9])([a-f0-9]{40})(?:[^a-f0-9]|$)/i,fi=/https?:\/\/[^\s<>"'`]+/gi;function Zd(e){if(!e)return null;const n=e.match(Qd)?.[1];return n?`magnet:?xt=urn:btih:${n.toLowerCase()}`:null}function gi(e,t){if(!Number.isFinite(e)||!Number.isFinite(t)||t<=0||e<0)return null;const n=Math.round(e/t*1e3)/1e3;let r;return n>=10?r="masterwork":n>=5?r="excellent":n>=2.5?r="good":n>=1?r="average":r="low",{ratio:n,tier:r}}function _i(e){return e?e.split(",").map(t=>t.trim().toLowerCase()).filter(Boolean):[]}function eu(e,t,n,r){const o=_i(n);if(o.length>0){const i=e.trim().toLowerCase();if(i&&o.includes(i))return!0}const a=_i(r);if(a.length>0){const i=t.toLowerCase();if(a.some(s=>i.includes(s)))return!0}return!1}function tu(e){let t=e,n="";for(;t.length>0;){const r=t[t.length-1];if(r==="."||r===","||r===";"||r===":"||r==="!"||r==="?"){n=r+n,t=t.slice(0,-1);continue}if(r===")"){const o=(t.match(/\(/g)??[]).length;if((t.match(/\)/g)??[]).length>o){n=r+n,t=t.slice(0,-1);continue}}break}return{clean:t,trailing:n}}function nu(e){if(!e)return[];const t=[];let n=0;fi.lastIndex=0;let r;for(;(r=fi.exec(e))!==null;){const o=r[0],a=r.index;a>n&&t.push({type:"text",value:e.slice(n,a)});const{clean:i,trailing:s}=tu(o);i.length>0&&/^https?:\/\/.+/.test(i)?(t.push({type:"url",value:i}),s&&t.push({type:"text",value:s})):t.push({type:"text",value:o}),n=a+o.length}return n<e.length&&t.push({type:"text",value:e.slice(n)}),t}function ru(e,t){const n=t==="exhentai"?"exhentai.org":"e-hentai.org";try{const r=new URL(e);return r.protocol="https:",r.host=n,r.toString()}catch{return`https://${n}/`}}const Yt="gallery.enhancer",mi="settings",xi={quickFavorite:!0,betterPopups:!0,copyMagnet:!0,quickSingleTorrent:!1,japaneseTabTitle:!0,thumbHoverPreview:!0,hoverPreviewDelayMs:600,commentUrlLinks:!0,commentHideUsers:"",commentHideKeywords:"",alternativeRating:!0,jumpButtons:!0,openInNewTab:!1,improvedNavBar:!0,collectDawnReward:!0,keyboardNav:!0,mpvEnhancer:!0,galleryTagSearch:!0};function bi(e){return typeof e!="number"||!Number.isFinite(e)?xi.hoverPreviewDelayMs:Math.max(0,Math.min(5e3,Math.round(e)))}function re(e,t){return typeof e=="boolean"?e:t}function vn(e,t){return typeof e=="string"?e:t}function yn(){const e=ot(Yt,mi,{}),t=xi;return{quickFavorite:re(e?.quickFavorite,t.quickFavorite),betterPopups:re(e?.betterPopups,t.betterPopups),copyMagnet:re(e?.copyMagnet,t.copyMagnet),quickSingleTorrent:re(e?.quickSingleTorrent,t.quickSingleTorrent),japaneseTabTitle:re(e?.japaneseTabTitle,t.japaneseTabTitle),thumbHoverPreview:re(e?.thumbHoverPreview,t.thumbHoverPreview),hoverPreviewDelayMs:bi(e?.hoverPreviewDelayMs),commentUrlLinks:re(e?.commentUrlLinks,t.commentUrlLinks),commentHideUsers:vn(e?.commentHideUsers,t.commentHideUsers),commentHideKeywords:vn(e?.commentHideKeywords,t.commentHideKeywords),alternativeRating:re(e?.alternativeRating,t.alternativeRating),jumpButtons:re(e?.jumpButtons,t.jumpButtons),openInNewTab:re(e?.openInNewTab,t.openInNewTab),improvedNavBar:re(e?.improvedNavBar,t.improvedNavBar),collectDawnReward:re(e?.collectDawnReward,t.collectDawnReward),keyboardNav:re(e?.keyboardNav,t.keyboardNav),mpvEnhancer:re(e?.mpvEnhancer,t.mpvEnhancer),galleryTagSearch:re(e?.galleryTagSearch,t.galleryTagSearch)}}function ou(e){const t=yn(),n={quickFavorite:re(e.quickFavorite,t.quickFavorite),betterPopups:re(e.betterPopups,t.betterPopups),copyMagnet:re(e.copyMagnet,t.copyMagnet),quickSingleTorrent:re(e.quickSingleTorrent,t.quickSingleTorrent),japaneseTabTitle:re(e.japaneseTabTitle,t.japaneseTabTitle),thumbHoverPreview:re(e.thumbHoverPreview,t.thumbHoverPreview),hoverPreviewDelayMs:e.hoverPreviewDelayMs!==void 0?bi(e.hoverPreviewDelayMs):t.hoverPreviewDelayMs,commentUrlLinks:re(e.commentUrlLinks,t.commentUrlLinks),commentHideUsers:vn(e.commentHideUsers,t.commentHideUsers),commentHideKeywords:vn(e.commentHideKeywords,t.commentHideKeywords),alternativeRating:re(e.alternativeRating,t.alternativeRating),jumpButtons:re(e.jumpButtons,t.jumpButtons),openInNewTab:re(e.openInNewTab,t.openInNewTab),improvedNavBar:re(e.improvedNavBar,t.improvedNavBar),collectDawnReward:re(e.collectDawnReward,t.collectDawnReward),keyboardNav:re(e.keyboardNav,t.keyboardNav),mpvEnhancer:re(e.mpvEnhancer,t.mpvEnhancer),galleryTagSearch:re(e.galleryTagSearch,t.galleryTagSearch)};return Fe(Yt,mi,n),n}const vi="data-ehx-replaced";function yi(e){if(!e)return Number.NaN;const t=e.replace(/[^\d]/g,"");return t?Number.parseInt(t,10):Number.NaN}function au(e){switch(e){case"masterwork":return l("enh.tierMasterwork");case"excellent":return l("enh.tierExcellent");case"good":return l("enh.tierGood");case"average":return l("enh.tierAverage");case"low":return l("enh.tierLow")}}function iu(){const e=document.querySelector("#gd1 > div");return e?(e.style.backgroundImage||e.style.background||"").match(/url\(["']?([^"')]+)["']?\)/)?.[1]??null:null}function su(e){const t=e.trim(),n=t.match(/\d+(?:\.\d+)?/);return n?n[0]:t}function lu(e,t){const n=document.createElement("section");n.className="ehx-hero";const r=document.createElement("div");r.className="ehx-hero-cover";const o=iu();if(o){const y=document.createElement("img");y.className="ehx-hero-cover-img",y.src=o,y.alt="",r.appendChild(y)}n.appendChild(r);const a=document.createElement("div");a.className="ehx-hero-main";const i=document.createElement("div");i.className="ehx-hero-head";const s=document.createElement("h1");s.className="ehx-hero-title",s.textContent=document.getElementById("gn")?.textContent?.trim()??"",i.appendChild(s);const d=document.getElementById("gj")?.textContent?.trim()??"";if(d){const y=document.createElement("p");y.className="ehx-hero-jp",y.textContent=d,i.appendChild(y)}const c=document.createElement("div");c.className="ehx-hero-head-meta";const u=document.querySelector("#gdc .cs, #gdc .cn, #gdc > div");u&&c.appendChild(u.cloneNode(!0));const p=document.querySelector("#gdn a");if(p)c.appendChild(p.cloneNode(!0));else{const y=document.getElementById("gdn")?.textContent?.trim()??"";if(y){const A=document.createElement("span");A.textContent=y,c.appendChild(A)}}c.childNodes.length>0&&i.appendChild(c),a.appendChild(i);const f=document.createElement("div");f.className="ehx-hero-actions";const g=document.getElementById("favoritelink");if(g){const y=document.createElement("button");y.type="button",y.className="ehx-hero-btn ehx-hero-btn--fav";const A=()=>{y.textContent=g.textContent?.trim()??""};A(),y.addEventListener("click",()=>{g.click()});const C=new MutationObserver(A);C.observe(g,{childList:!0,characterData:!0,subtree:!0}),t.push(C),f.appendChild(y)}const _=document.getElementById("rating_label"),b=document.getElementById("rating_count");if(_||b){const y=document.createElement("div");if(y.className="ehx-hero-rating",_){const C=document.createElement("span");C.className="ehx-hero-rating-val",C.textContent=su(_.textContent??""),y.appendChild(C)}const A=b?.textContent?.trim()??"";if(A){const C=document.createElement("span");C.className="ehx-hero-rating-count",C.textContent=`(${A})`,y.appendChild(C)}if(yn().alternativeRating){const C=yi(document.getElementById("favcount")?.textContent),I=yi(b?.textContent),R=gi(C,I);if(R){const V=R.ratio.toFixed(R.ratio>=10?1:2),O=document.createElement("span");O.className=`ehx-hero-rating-badge ehx-hero-rating-badge--${R.tier}`,O.textContent=`${au(R.tier)} · ${V}x`,O.title=`Favs / Ratings = ${C} / ${I} (${V})`,y.appendChild(O)}}f.appendChild(y)}const v=document.querySelectorAll("#gd5 p.g2 a, #gd5 p.g3 a");if(v.length>0){const y=document.createElement("div");y.className="ehx-hero-action-links";const A=document.createElement("div");A.className="ehx-hero-mod-links";for(const C of v){const I=C.textContent?.trim()??"";if(!I)continue;const R=/archive/i.test(I),V=/torrent/i.test(I),O=/report/i.test(I),M=/expunge/i.test(I),q=/rename/i.test(I),K=R?"Archive":V?I.replace(/Torrent Download/i,"Torrents").trim():O?"Report":M?"Expunge":q?"Rename":I,z=document.createElement("button");z.type="button";const J=R||V;z.className=J?"ehx-hero-btn":"ehx-hero-btn ehx-hero-btn--ghost",z.textContent=K,z.title=I,z.addEventListener("click",()=>{C.click()}),J?y.appendChild(z):A.appendChild(z)}y.childNodes.length>0&&f.appendChild(y),A.childNodes.length>0&&f.appendChild(A)}f.childNodes.length>0&&a.appendChild(f);const m=document.querySelectorAll("#gdd tr");if(m.length>0){const y=document.createElement("div");y.className="ehx-hero-meta";for(const A of m){const C=A.querySelector("td.gdt1"),I=A.querySelector("td.gdt2");if(!C||!I)continue;const R=(C.textContent??"").trim().replace(/:+$/,"");if(!R||R.toLowerCase()==="visible")continue;const V=I.querySelector("a"),O=(I.textContent??"").trim();if(!V&&!O)continue;const M=document.createElement("span");M.className="ehx-hero-chip";const q=document.createElement("span");q.className="ehx-hero-chip-k",q.textContent=R;const K=document.createElement("span");K.className="ehx-hero-chip-v",V?K.appendChild(V.cloneNode(!0)):K.textContent=O,M.appendChild(q),M.appendChild(K),y.appendChild(M)}y.childNodes.length>0&&a.appendChild(y)}const L=document.querySelectorAll("#taglist tr");if(L.length>0){const y=document.createElement("div");y.className="ehx-hero-tags";for(const A of L){const I=(A.querySelector("td.tc")?.textContent??"").trim().replace(/:+$/,""),R=A.querySelectorAll("td:not(.tc) a");if(R.length===0)continue;const V=document.createElement("div");V.className="ehx-hero-tagrow";const O=document.createElement("span");O.className="ehx-hero-tagns",O.textContent=I,V.appendChild(O);const M=document.createElement("div");M.className="ehx-hero-taglist";for(const q of R){const K=document.createElement("a");K.className="ehx-hero-tag",q.classList.contains("tup")&&K.classList.add("tup"),q.classList.contains("tdn")&&K.classList.add("tdn"),K.href=q.href,I&&K.setAttribute("data-ehx-ns",I),K.textContent=q.textContent?.trim()??"",(q.hasAttribute("onclick")||q.onclick)&&K.addEventListener("click",z=>{z.altKey||z.ctrlKey||z.metaKey||z.shiftKey||z.button!==0||(z.preventDefault(),q.click())}),M.appendChild(K)}V.appendChild(M),y.appendChild(V)}y.childNodes.length>0&&a.appendChild(y)}const P=document.getElementById("newtagfield");let S=null;if(P){S=document.createElement("form"),S.className="ehx-hero-tagform";const y=document.createElement("input");y.type="text",y.className="ehx-hero-taginput",y.placeholder=P.placeholder||"";const A=document.createElement("button");A.type="submit",A.className="ehx-hero-btn",A.textContent="Tag",S.addEventListener("submit",C=>{C.preventDefault(),P.value=y.value,y.value="";const I=document.getElementById("newtagbutton");I?I.click():P.form&&P.form.submit()}),S.appendChild(y),S.appendChild(A)}return n.appendChild(a),S&&n.appendChild(S),e.parentNode?.insertBefore(n,e),n}function cu(e,t){const n=document.createElement("div");n.className="ehx-gtoolbar";const r=e.querySelector("p.gpc")?.textContent?.trim()??"",o=document.createElement("span");o.className="ehx-gtoolbar-count",o.textContent=r,n.appendChild(o);const a=document.createElement("div");a.className="ehx-gtb-pages";const i=e.querySelectorAll("table.ptt td");for(const d of i){const c=d.querySelector("a"),u=d.textContent?.trim()??"";if(u)if(d.classList.contains("ptds")){const p=document.createElement("span");p.className="ehx-gtb-page ehx-gtb-page--active",p.textContent=u,a.appendChild(p)}else if(d.classList.contains("ptdd")||!c){const p=document.createElement("span");p.className="ehx-gtb-page ehx-gtb-page--disabled",p.textContent=u,a.appendChild(p)}else{const p=document.createElement("a");p.className="ehx-gtb-page",p.href=c.href,p.textContent=u,p.addEventListener("click",f=>{f.altKey||f.ctrlKey||f.metaKey||f.shiftKey||f.button!==0||(f.preventDefault(),c.click())}),a.appendChild(p)}}n.appendChild(a);const s=document.createElement("div");if(s.className="ehx-gtoolbar-controls",t){const d=t.querySelectorAll(":scope > div");for(const c of d){const u=c.querySelectorAll(".tha, .ths, .thd");if(u.length===0)continue;const p=document.createElement("div");p.className="ehx-seg-track";for(const f of u){const g=document.createElement("button");g.type="button",g.className="ehx-seg-btn",f.classList.contains("ths")?g.classList.add("ehx-seg-btn--active"):f.classList.contains("thd")?(g.classList.add("ehx-seg-btn--disabled"),g.disabled=!0):g.addEventListener("click",()=>{f.click()}),g.textContent=f.textContent?.trim()??"",p.appendChild(g)}s.appendChild(p)}}return n.appendChild(s),e.parentNode?.insertBefore(n,e),n}function du(){if(document.querySelector(".ehx-hero"))return()=>{};const e=document.querySelector("div.gm:not(#cdiv)");if(!e)return()=>{};const t=[],n=[],r=s=>{t.push({node:s,prevDisplay:s.style.display}),s.setAttribute(vi,"1"),s.style.display="none"};r(e);const o=lu(e,n);let a=null;const i=document.querySelector("div.gtb");if(i){r(i);const s=document.getElementById("gdo");s&&r(s),a=cu(i,s)}return()=>{for(const s of n)s.disconnect();n.length=0,o.remove(),a?.remove();for(const s of t)s.node.removeAttribute(vi),s.node.style.display=s.prevDisplay;t.length=0}}const qr=["zinc","slate","dark","midnight","dim","nord","dusk","forest","rose","coffee","sepia","paper"],wi=["theme","zinc","blue","violet","rose","amber","emerald","cyan"],ki=["sharp","small","default","round"],Pi="ehx",Ci={id:"zinc",label:"Zinc",bg:"#09090b",surface:"#18181b",text:"#fafafa",accent:"#fafafa",mono:!0,secondary:"#27272a",border:"#27272a",muted:"#a1a1aa"},uu={id:"slate",label:"Slate",bg:"#0f172a",surface:"#1e293b",text:"#f1f5f9",accent:"#38bdf8"},pu=new Map(Gl.map(e=>[e.id,e]));function hu(){const e={zinc:Ci,slate:uu};for(const t of qr){if(t==="zinc"||t==="slate")continue;const n=pu.get(t);n&&(e[t]={id:t,label:n.label,bg:n.bg,surface:n.surface,text:n.text,accent:n.accent})}return e}const wn=hu(),Si={blue:cr.blue,violet:cr.violet,rose:"#f43f5e",amber:"#f59e0b",emerald:"#10b981",cyan:cr.cyan},Ei={sharp:"2px",small:"5px",default:"8px",round:"12px"},Br=(e,t,n)=>n>=100?e:n<=0?t:`color-mix(in srgb, ${e} ${n}%, ${t})`;function $i(e){return wn[e]??Ci}function fu(e,t){return t==="theme"?e.mono?null:e.accent:t==="zinc"?null:Si[t]??(e.mono?null:e.accent)}function gu(e){const t=$i(e.preset),n=sa(t),r=t.secondary??lr(t.surface,t.text,n?.1:.11),o=t.border??lr(t.surface,t.text,n?.16:.13),a=t.muted??lr(t.text,t.bg,.38),i=fu(t,e.accent),s=i??t.text,d=i?Vl(i):t.surface,c=Ei[e.radius]??Ei.default,u=$l(n?"dark":"light",Pi),p=Tl(d,a,Pi);return{...u,"--ehx-background":t.bg,"--ehx-foreground":t.text,"--ehx-card":t.surface,"--ehx-card-foreground":t.text,"--ehx-popover":t.surface,"--ehx-popover-foreground":t.text,"--ehx-primary":s,"--ehx-primary-foreground":d,"--ehx-secondary":r,"--ehx-secondary-foreground":t.text,"--ehx-muted":r,"--ehx-muted-foreground":a,"--ehx-accent":i?Br(s,r,14):r,"--ehx-accent-foreground":t.text,"--ehx-border":o,"--ehx-input":o,"--ehx-ring":i?s:Br(a,t.text,60),"--ehx-link":i?Br(s,t.text,n?75:55):n?"#7cb4ff":"#0a66c2","--ehx-radius":c,"--ehx-font":Al,...p}}const Fr=':where(:not([data-theme="light"], .ehx-theme-light))';function _u(e,t){const n=$i(e.preset),r=gu(e),o=sa(n)?"dark":"light",i=`${Object.entries(r).map(([s,d])=>`  ${s}: ${d};`).join(`
`)}
  color-scheme: ${o};`;return[`${t} {
${i}
}`,`${t} #ehx-root${Fr},
${t} .ehx-scope${Fr},
${t} .ehx-tokens${Fr} {
${i}
}`].join(`

`)}const mu=new Set(["media","supports","container","layer","document","-moz-document","starting-style"]);function kn(e,t){const n=e[t];let r=t+1;for(;r<e.length&&e[r]!==n;){if(e[r]==="\\")r++;else if(e[r]===`
`)break;r++}return r+1}function xu(e){let t="",n=0;for(;n<e.length;){const r=e[n];if(r==='"'||r==="'"){const o=kn(e,n);t+=e.slice(n,o),n=o}else if(r==="/"&&e[n+1]==="*"){const o=e.indexOf("*/",n+2);n=o<0?e.length:o+2}else t+=r??"",n++}return t}function bu(e,t){let n=0;for(let r=t;r<e.length;r++){const o=e[r];if(o==='"'||o==="'")r=kn(e,r)-1;else if(o==="("||o==="[")n++;else if(o===")"||o==="]")n=Math.max(0,n-1);else if(n===0&&(o==="{"||o===";"||o==="}"))return r}return e.length}function vu(e,t){let n=0;for(let r=t;r<e.length;r++){const o=e[r];if(o==='"'||o==="'")r=kn(e,r)-1;else if(o==="{")n++;else if(o==="}"&&--n===0)return r+1}return e.length}function yu(e){const t=[];let n=0,r="";for(let o=0;o<e.length;o++){const a=e[o];if(a==='"'||a==="'"){const i=kn(e,o);r+=e.slice(o,i),o=i-1;continue}a==="("||a==="["?n++:(a===")"||a==="]")&&(n=Math.max(0,n-1)),a===","&&n===0?(t.push(r),r=""):r+=a??""}return t.push(r),t.map(o=>o.trim()).filter(Boolean)}const Ai=/^(?::root|html)(?![\w-])/i;function wu(e,t){return yu(e).map(n=>Ai.test(n)?n.replace(Ai,t):`${t} ${n}`).join(`,
`)}function Ti(e,t,n){let r="",o=0;for(;o<e.length;){for(;o<e.length;){const c=e[o];if(c===void 0||!/\s|;/.test(c))break;o++}if(o>=e.length)break;if(e[o]==="}"){o++;continue}const a=bu(e,o),i=e.slice(o,a).trim();if(a>=e.length||e[a]!=="{"){i.startsWith("@")&&n.push(`${i};`),o=a+1;continue}const s=vu(e,a),d=e.slice(a+1,Math.max(a+1,s-1));if(o=s,i.startsWith("@")){const c=(i.match(/^@([\w-]+)/)?.[1]??"").toLowerCase();r+=mu.has(c)?`${i} {
${Ti(d,t,n)}}
`:`${i} {${d}}
`}else i&&(r+=`${wu(i,t)} {${d}}
`)}return r}function ku(e,t){const n=[],r=Ti(xu(e),t,n);return{hoisted:n,body:r}}function Pu(e,t){const{hoisted:n,body:r}=ku(e,t);return(n.length?`${n.join(`
`)}
`:"")+r}const Ye="ui.shadcn",Xt="data-ehx-ui",Pn="shadcn",Ni=`html[${Xt}~="${Pn}"]`,Cn="ehx-shadcn-base",Sn="ehx-shadcn-palette",Jt={preset:"zinc",accent:"theme",radius:"default"};function jr(e,t){return typeof t=="string"&&e.includes(t)}function Li(e){return{preset:jr(qr,e.preset)?e.preset:Jt.preset,accent:jr(wi,e.accent)?e.accent:Jt.accent,radius:jr(ki,e.radius)?e.radius:Jt.radius}}function Mi(){const e=sn(Ye,Jt);return Li(e)}function Ur(e){const t=Li(jn(Ye,Jt,e));return(Cu()||document.getElementById(Sn))&&Di(),t}function Cu(){const e=document.documentElement;return e?(e.getAttribute(Xt)??"").split(/\s+/).filter(Boolean).includes(Pn):!1}function Ri(e){const t=document.documentElement;if(!t)return;const n=new Set((t.getAttribute(Xt)??"").split(/\s+/).filter(Boolean));e?n.add(Pn):n.delete(Pn),n.size>0?t.setAttribute(Xt,[...n].join(" ")):t.removeAttribute(Xt)}function Ii(){return document.head??document.documentElement}let Wr=null;function Su(){return Wr===null&&(Wr=Pu(Hd(),Ni)),Wr}function Eu(){const e=Ii();if(!e)return null;let t=document.getElementById(Cn);return t?document.head&&t.parentElement!==document.head&&document.head.appendChild(t):(t=document.createElement("style"),t.id=Cn,t.textContent=Su(),e.appendChild(t)),t}function Di(){const e=Ii();if(!e)return;const t=Mi(),n=`${t.preset}|${t.accent}|${t.radius}`;let r=document.getElementById(Sn);r||(r=document.createElement("style"),r.id=Sn),r.dataset.key!==n&&(r.dataset.key=n,r.textContent=_u(t,Ni));const o=document.getElementById(Cn);o&&o.parentNode?o.nextElementSibling!==r&&o.after(r):(!r.isConnected||document.head&&r.parentElement!==document.head)&&e.appendChild(r)}function zi(){Ri(!0),Eu(),Di()}function Oi(){Ri(!1),document.getElementById(Cn)?.remove(),document.getElementById(Sn)?.remove()}const $u={id:Ye,name:()=>l("mod.ui.shadcn.name"),description:()=>l("mod.ui.shadcn.desc"),sites:["exhentai","ehentai"],pages:"any",defaultEnabled:!0,early(){Fd(),zi()},mount(e){zi();const t=Jd(e.page),n=e.page==="galleryDetail"?du():()=>{};e.onCleanup(()=>{n(),t(),Oi()})},unmount(){Hr(),Oi()}},Hi="auth",Kr=["ipb_member_id","ipb_pass_hash","igneous","nw","datatags"],qi={ipb_member_id:"",ipb_pass_hash:"",igneous:"",nw:"1",datatags:"1",autoReload:!0,autoSyncEH:!0,syncFromExHentai:!0,autoOpenOnFail:!0,lastUpdatedAt:null},Au=new Set(["","mystery","deleted","null","undefined"]),Tu=/^\d{1,20}$/,Nu=/^[a-f0-9]{16,128}$/i;function lt(){return sn(Hi,qi)}function Nt(e){return jn(Hi,qi,{...e,lastUpdatedAt:Date.now()})}function Te(e){return typeof e!="string"?!1:!Au.has(e.trim().toLowerCase())}function De(e){return typeof e=="string"&&Tu.test(e.trim())}function ze(e){return typeof e=="string"&&Nu.test(e.trim())}function Lu(e){return e==="ipb_member_id"||e==="ipb_pass_hash"||e==="igneous"}function Bi(e=document.cookie){const t={};if(!e)return t;for(const n of e.split(";")){const r=n.indexOf("=");if(r===-1)continue;const o=n.slice(0,r).trim(),a=n.slice(r+1).trim();if(o)try{t[o]=decodeURIComponent(a)}catch{t[o]=a}}return t}function Fi(e){const t={};if(!e)return t;for(const n of e.split(/\r?\n/)){const r=n.match(/^set-cookie:\s*([^=;\s]+)=([^;]*)/i);if(!r)continue;const o=r[1]?.trim()??"",a=r[2]?.trim()??"";!o||!a||a.toLowerCase()==="deleted"&&t[o]||(t[o]=a)}return t}async function Mu(e=`${location.origin}/`){const t=await Bn({url:e}),n={};if(t)for(const r of t)r?.name&&(n[r.name]=r.value);return{...Bi(),...n}}async function Vr(e,t,n){const r="https://exhentai.org/",o=Math.floor(Date.now()/1e3)+31536e3;if(await ol({url:r,domain:n,name:e,value:t,path:"/",secure:!0,sameSite:"lax",expirationDate:o}))return!0;const i=location.hostname,s=n.slice(1);if(i===s||i.endsWith(`.${s}`)){const d=new Date(o*1e3).toUTCString(),c=encodeURIComponent(t);return document.cookie=`${e}=${c}; domain=${n}; path=/; expires=${d}; Secure; SameSite=Lax`,Bi()[e]===t}return!1}async function Lt(e){const t=[],n=[["ipb_member_id",De(e.ipb_member_id)?e.ipb_member_id:""],["ipb_pass_hash",ze(e.ipb_pass_hash)?e.ipb_pass_hash:""],["igneous",Te(e.igneous)?e.igneous:""],["nw",e.nw],["datatags",e.datatags]];for(const[o,a]of n)a&&t.push(Vr(o,a,".exhentai.org").then(i=>({key:o,ok:i})));return(await Promise.all(t)).filter(o=>o.ok).map(o=>o.key)}function Ru(e){const t=e.trim();if(!t)return{};const n={},r=new Set(Kr);if(t.startsWith("[")||t.startsWith("{"))try{const s=JSON.parse(t),d=Array.isArray(s)?s:s&&typeof s=="object"&&"cookies"in s&&Array.isArray(s.cookies)?s.cookies:null;if(d){for(const c of d)c&&typeof c=="object"&&"name"in c&&"value"in c&&typeof c.name=="string"&&typeof c.value=="string"&&r.has(c.name)&&c.value.trim()&&(n[c.name]=c.value.trim());if(Object.keys(n).length>0)return n}else if(s&&typeof s=="object"){const c=s;for(const u of Kr){const p=c[u];typeof p=="string"&&p.trim()&&(n[u]=p.trim())}if(Object.keys(n).length>0)return n}}catch{}for(const s of t.split(/\r?\n/)){let d=s.trim();if(!d)continue;if(d.startsWith("#HttpOnly_"))d=d.slice(10);else if(d.startsWith("#"))continue;const c=d.split("	");if(c.length>=7){const u=c[5]?.trim()??"",p=c[6]?.trim()??"";r.has(u)&&p&&(n[u]=p)}}if(Object.keys(n).length>0)return n;const o=t.replace(/^\s*cookie\s*:\s*/i,""),a=/(?:^|[\s;,:"'])(ipb_member_id|ipb_pass_hash|igneous|nw|datatags)\s*[:=]\s*["']?([^\s;,"'}]+)["']?/gi;let i;for(;(i=a.exec(o))!==null;){const s=i[1]?.toLowerCase(),d=i[2]?.trim()??"";s&&r.has(s)&&d&&(n[s]=d)}return n}function ji(e=lt()){const t=Math.floor(Date.now()/1e3)+31536e3,n=[];for(const r of Kr){const o=e[r];o&&(r==="igneous"&&!Te(o)||n.push({domain:".exhentai.org",expirationDate:t,hostOnly:!1,httpOnly:!1,name:r,path:"/",sameSite:"lax",secure:!0,session:!1,value:o}))}return JSON.stringify(n,null,2)}const Gr="mod.auth.returnUrl";function Yr(e){if(!e||!Bo(e)){be(Gr,"");return}be(Gr,e)}function Iu(){const e=Ce(Gr,"");return e&&Bo(e)?e:""}async function Ui(e,t){try{const n=await an({method:"GET",url:"https://exhentai.org/uconfig.php",headers:{Cookie:`ipb_member_id=${e}; ipb_pass_hash=${t}; nw=1`}}),o=Fi(n.responseHeaders).igneous;if(Te(o))return o??null;const i=(await Bn({url:"https://exhentai.org/",name:"igneous"}))?.find(s=>s.name==="igneous")?.value;return Te(i)?i??null:null}catch{return null}}async function Du(e,t){const n=e.trim();if(!n||!t)return{ok:!1,needsBrowserLogin:!1,messageKey:"auth.msg.enterCreds"};try{const r=new URLSearchParams({CookieDate:"1",b:"d",bt:"1-1",UserName:n,PassWord:t,ipb_login_submit:"Login!"}),o=await an({method:"POST",url:"https://forums.e-hentai.org/index.php?act=Login&CODE=01",headers:{"Content-Type":"application/x-www-form-urlencoded",Origin:"https://forums.e-hentai.org",Referer:"https://forums.e-hentai.org/index.php?act=Login"},data:r.toString()});if(o.status===403||o.status===503||o.responseText.includes("cf-turnstile")||o.responseText.includes("Just a moment..."))return{ok:!1,needsBrowserLogin:!0,messageKey:"auth.msg.verifyOnForum"};const a=Fi(o.responseHeaders);let i=a.ipb_member_id??"",s=a.ipb_pass_hash??"";if(!De(i)||!ze(s)){const p=await Bn({url:"https://forums.e-hentai.org/"});if(p){const f=p.find(_=>_.name==="ipb_member_id")?.value??"",g=p.find(_=>_.name==="ipb_pass_hash")?.value??"";De(f)&&(i=f),ze(g)&&(s=g)}}if(!De(i)||!ze(s)){const p=o.responseText.includes("errorwrap")||o.responseText.includes("Sorry, we could not find");return{ok:!1,needsBrowserLogin:!p,messageKey:p?"auth.msg.badCreds":"auth.msg.verifyOnForum"}}const d=await Ui(i,s),c={ipb_member_id:i,ipb_pass_hash:s,nw:"1",datatags:"1"};d&&(c.igneous=d);const u=Nt(c);return await Lt(u),{ok:!0,state:u,igneousFound:!!(d||Te(u.igneous))}}catch{return{ok:!1,needsBrowserLogin:!0,messageKey:"auth.msg.networkError"}}}const Wi="ehx-dark-fallback",Xr="ehx_auth_dismissed",Jr="ehx_auth_reloaded",Ki="core.dockPosition",zu=["br","bl","tr","tl"];function Vi(){const e=Ce(Ki,"br");return zu.includes(e)?e:"br"}function Ou(e){be(Ki,e)}function Qr(e){let t=document.getElementById(Wi);e?t||(t=document.createElement("style"),t.id=Wi,t.textContent="html, body { background: #09090b !important; color: #fafafa !important; }",(document.head||document.documentElement).appendChild(t)):t&&t.remove()}function Qt(){sessionStorage.removeItem(Xr),sessionStorage.removeItem(Jr)}function Hu(){return sessionStorage.getItem(Xr)==="1"}function qu(){return sessionStorage.getItem(Jr)==="1"}function Bu(){sessionStorage.setItem(Jr,"1")}const Fu=`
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
`;function ju(){ke("ehx-auth-dock",Fu);const e=$e(),t=h("div",{className:"ehx-dock"}),n=h("button",{type:"button",className:"ehx-dot ehx-dot--ok"},[ge("settings")]);let r=!1,o=!1,a=!1,i=null,s=kd(),d=null,c=null,u=null,p=!1;function f(){return i!==null&&i!=="manual"}function g(){f()&&sessionStorage.setItem(Xr,"1"),A()}function _(C){C.key==="Escape"&&r&&g()}function b(C){if(!r||C.composedPath().includes(t))return;const R=C.target;R instanceof Node&&(t.contains(R)||R===tc())||A()}function v(){const C=f();t.dataset.pos=Vi(),n.className=C?"ehx-dot ehx-dot--warn":"ehx-dot ehx-dot--ok",n.title=l(C?"auth.dotWarn":"auth.dotOk"),n.setAttribute("aria-label",n.title),n.setAttribute("aria-expanded",String(r))}function m(){if(c)if(s?.hasUpdate){const C=s.downloadUrl;c.hidden=!1,c.replaceChildren(Fa({variant:"warning",description:`${l("common.updateAvailable")} v${s.latestVersion}`,action:F({label:l("common.install"),variant:"secondary",size:"sm",onClick:()=>{window.open(C,"_blank","noopener,noreferrer")}})}))}else c.hidden=!0,c.replaceChildren()}function L(){const C=je({type:"text",autocomplete:"username"}),I=je({type:"password",autocomplete:"current-password"}),R=F({label:l("auth.signIn"),variant:"default",size:"sm",type:"submit"});return R.style.width="100%",h("form",{className:"ehx-auth-form",onSubmit:async V=>{V.preventDefault(),R.disabled=!0;try{const O=await Du(C.value,I.value);if(O.ok){Qt(),Qr(!1),X({title:O.igneousFound?l("auth.msg.done"):l("auth.msg.doneNoToken"),variant:O.igneousFound?"success":"warning"}),window.setTimeout(()=>location.reload(),250);return}X({title:l(O.messageKey),variant:O.needsBrowserLogin?"warning":"destructive"})}finally{R.disabled=!1}}},[yt({label:l("auth.login"),control:C}),yt({label:l("auth.password"),control:I}),R])}function P(){const C=lt(),I=je({value:C.ipb_member_id,className:"ehx-auth-mono"}),R=je({value:C.igneous,className:"ehx-auth-mono"}),V=je({value:C.ipb_pass_hash,className:"ehx-auth-mono"}),O=ft({className:"ehx-auth-mono",rows:2,onInput:()=>{const G=Ru(O.value);let oe=0;if(G.ipb_member_id&&(I.value=G.ipb_member_id,oe+=1),G.ipb_pass_hash&&(V.value=G.ipb_pass_hash,oe+=1),G.igneous)if(Te(G.igneous))R.value=G.igneous,oe+=1;else{X({title:`${l("auth.msg.rejectedToken")}: ${G.igneous}`,variant:"warning"});return}oe>0&&X({title:`${l("auth.msg.imported")}: ${oe}`,variant:"success"})}}),M=pe({checked:C.autoOpenOnFail}),q=pe({checked:C.autoReload}),K=pe({checked:C.autoSyncEH}),z=pe({checked:C.syncFromExHentai}),J=F({label:l("common.save"),variant:"default",size:"sm",onClick:async()=>{const G=I.value.trim(),oe=V.value.trim(),ie=R.value.trim();if(G&&!De(G)){X({title:l("auth.msg.badId"),variant:"destructive"});return}if(oe&&!ze(oe)){X({title:l("auth.msg.badHash"),variant:"destructive"});return}if(ie&&!Te(ie)){X({title:`${l("auth.msg.badIgneous")}: ${ie}`,variant:"destructive"});return}const fe=Nt({ipb_member_id:G,ipb_pass_hash:oe,igneous:ie,autoOpenOnFail:M.getAttribute("aria-checked")==="true",autoReload:q.getAttribute("aria-checked")==="true",autoSyncEH:K.getAttribute("aria-checked")==="true",syncFromExHentai:z.getAttribute("aria-checked")==="true"});await Lt(fe),Qt(),Qr(!1),X({title:l("auth.msg.saved"),variant:"success"}),window.setTimeout(()=>location.reload(),200)}}),he=h("div",{className:"ehx-auth-actions-right"},[C.ipb_member_id?F({label:l("common.restore"),variant:"secondary",size:"sm",onClick:async()=>{await Lt(C),Qt(),X({title:l("auth.msg.restored"),variant:"success"}),window.setTimeout(()=>location.reload(),200)}}):null,J]);return h("div",{className:"ehx-auth-adv"},[yt({label:l("auth.importLabel"),control:O}),h("div",{className:"ehx-auth-grid2"},[yt({label:l("auth.memberId"),control:I}),yt({label:l("auth.igneous"),control:R})]),yt({label:l("auth.passHash"),control:V}),h("div",{className:"ehx-auth-toggles"},[h("div",{className:"ehx-auth-row"},[h("span",{},[l("auth.autoOpen")]),M]),h("div",{className:"ehx-auth-row"},[h("span",{},[l("auth.autoReload")]),q]),h("div",{className:"ehx-auth-row"},[h("span",{},[l("auth.syncEH")]),K]),h("div",{className:"ehx-auth-row"},[h("span",{},[l("auth.syncEx")]),z])]),h("div",{className:"ehx-auth-actions"},[Ba({text:()=>ji({...lt(),ipb_member_id:I.value.trim(),ipb_pass_hash:V.value.trim(),igneous:R.value.trim()}),label:"JSON",write:G=>{pt(G)}}),he])])}function S(){if(d&&(d.remove(),d=null),c=null,u=null,!r)return;const C=lt(),I=f(),R=i?`auth.status.${i}`:"auth.status.manual";c=h("div",{className:"ehx-auth-update-slot"}),m();const O=[h("div",{className:"ehx-auth-head"},[h("div",{},[h("div",{className:"ehx-auth-title-row"},[h("div",{className:"ehx-auth-title"},[l("auth.title")]),!I&&C.ipb_member_id?wt({text:`#${C.ipb_member_id}`,variant:"secondary"}):null]),h("div",{className:"ehx-auth-sub"},[l(I?R:"auth.status.manual")])]),F({label:"",icon:"x",variant:"ghost",size:"icon",ariaLabel:l("common.close"),onClick:g})])];if(I)O.push(L(),c,h("div",{className:"ehx-auth-links"},[F({label:l("auth.forum"),variant:"ghost",size:"sm",onClick:()=>{Yr(location.href),location.href="https://forums.e-hentai.org/index.php?act=Login"}}),C.ipb_member_id?F({label:l("common.restore"),variant:"ghost",size:"sm",onClick:async()=>{await Lt(C),Qt(),X({title:l("auth.msg.restored"),variant:"success"}),window.setTimeout(()=>location.reload(),200)}}):null,F({label:l("settings.btn"),variant:"ghost",size:"sm",onClick:()=>{A(),$o("appearance")}}),F({label:l("auth.advanced"),variant:"ghost",size:"sm",onClick:()=>{o=!o,S()}})])),o&&O.push(P());else{const M=xe()==="exhentai";u=pe({checked:Ft(Ye),onChange:z=>{Sr(Ye,z)}});const q=F({label:l(M?"menu.toEH":"menu.toEx"),variant:"outline",size:"sm",onClick:()=>{const z=M?"e-hentai.org":"exhentai.org";location.href=`https://${z}${location.pathname}${location.search}${location.hash}`}});q.style.width="100%";const K=F({label:l("settings.openHub"),variant:"default",size:"sm",onClick:()=>{A(),$o("appearance")}});if(K.style.width="100%",O.push(h("div",{className:"ehx-auth-quick"},[h("div",{className:"ehx-auth-row ehx-auth-row--strong"},[h("span",{},[l("settings.shadcn.enable")]),u]),q]),K,c,h("div",{className:"ehx-auth-links"},[F({label:l("auth.switchAccount"),variant:"ghost",size:"sm",onClick:()=>{a=!a,S()}}),F({label:l("auth.advanced"),variant:"ghost",size:"sm",onClick:()=>{o=!o,S()}})])),a){const z=F({label:l("auth.forum"),variant:"outline",size:"sm",onClick:()=>{Yr(location.href),location.href="https://forums.e-hentai.org/index.php?act=Login"}});z.style.width="100%",O.push(h("div",{className:"ehx-auth-relogin"},[L(),z]))}o&&O.push(P())}d=h("section",{className:"ehx-auth-panel",role:"dialog","aria-modal":"false"},O),t.insertBefore(d,n)}function y(C){C&&(i=C),Lr("auth-dock"),r=!0,v(),S(),p||(window.addEventListener("keydown",_),document.addEventListener("pointerdown",b),p=!0)}function A(){r&&(r=!1,o=!1,a=!1,v(),S(),p&&(window.removeEventListener("keydown",_),document.removeEventListener("pointerdown",b),p=!1))}return Nr("auth-dock",A),Va(()=>{u&&u.isConnected&&vt(u,Ft(Ye))}),n.addEventListener("click",()=>{r?g():y(i??"manual")}),t.appendChild(n),e.appendChild(t),v(),{setWarning(C){const I=i!==C;i=C,v(),r&&I&&S()},setUpdateInfo(C){s=C,r&&c&&m()},open:y,close:A,rerender(){v(),r&&S()}}}const Zr="gallery.autopager",Oe={infiniteList:!0,moreThumbs:!0,commentPauseControl:!0,prefetchNext:!1,maxPages:15,delayMs:1500,liveUrlUpdate:!1,adsBeGone:!0,fullWidth:!1};function Gi(e,t,n,r){return typeof e!="number"||!Number.isFinite(e)?r:Math.max(t,Math.min(n,Math.round(e)))}function _t(e,t){return typeof e=="boolean"?e:t}function Yi(e){const t=e&&typeof e=="object"?e:{};return{infiniteList:_t(t.infiniteList,Oe.infiniteList),moreThumbs:_t(t.moreThumbs,Oe.moreThumbs),commentPauseControl:_t(t.commentPauseControl,Oe.commentPauseControl),prefetchNext:_t(t.prefetchNext,Oe.prefetchNext),maxPages:Gi(t.maxPages,0,500,Oe.maxPages),delayMs:Gi(t.delayMs,500,1e4,Oe.delayMs),liveUrlUpdate:_t(t.liveUrlUpdate,Oe.liveUrlUpdate),adsBeGone:_t(t.adsBeGone,Oe.adsBeGone),fullWidth:_t(t.fullWidth,Oe.fullWidth)}}function Ne(){return Yi(sn(Zr,Oe))}function Xe(e){const t=Yi({...Ne(),...e});return jn(Zr,Oe,t),t}function Uu(e){if(e)return e;if(typeof location<"u"&&typeof location.href=="string")return location.href}function Wu(e,t){if(!e)return null;const n=e.trim();if(!n||n==="#"||/^javascript:/i.test(n))return null;const r=Uu(t);if(r)try{const o=new URL(n,r);o.hash="";const a=new URL(r);return a.hash="",o.href===a.href?null:o.href}catch{}return t&&n===t.trim()?null:n}function Xi(e,t,n){for(const r of t){const o=e.querySelectorAll(r);for(let a=0;a<o.length;a+=1){const i=o[a];if(!i)continue;const s=typeof i.getAttribute=="function"?i.getAttribute("href"):i.href,d=Wu(s,n);if(d)return d}}return null}const Ku=["#dnext","#unext",'.searchnav a[href*="next="]',".ptt td.ptds + td > a",".ptt td:last-child > a"],Vu=[".ptt td.ptds + td > a",".ptt td:last-child > a"];function Ji(e,t){return Xi(e,Ku,t)}function Qi(e,t){return Xi(e,Vu,t)}function Gu(e,t){return t==="t"?Array.from(e.querySelectorAll(".itg.gld > .gl1t")):Array.from(e.querySelectorAll("table.itg > tbody > tr")).filter(r=>!(r.querySelector("th")||r.classList?.contains("itd")||r.querySelector(".itd")||!r.children||r.children.length<=1))}function Zi(e){const t=Array.from(e.querySelectorAll("#gdt > a"));return t.length>0?t:Array.from(e.querySelectorAll("#gdt > .gdtm, #gdt > .gdtl"))}function eo(e){return e.querySelectorAll("#cdiv > .c1").length}function es(e){return/^#(?:comments|c\d+)$/i.test(e)}function Yu(e,t){const n=/\/g\/(\d+)\/[a-f0-9]+/i.exec(e);if(!n||!n[1])return null;const r=Number(n[1]);if(!Number.isFinite(r)||r<=0)return null;try{const o=new URL(t);return o.searchParams.set("next",String(r+1)),o.searchParams.delete("prev"),o.href}catch{return null}}const ts="ehx-autopager",ns="ehx-ap-host",to="ehx-abg",rs="ehx-fw-fallback",no="data-ehx-fw",Xu='iframe[src*="juicyads"] { display: none !important; visibility: hidden !important; }',Ju='html[data-ehx-fw="1"] #gdt, html[data-ehx-fw="1"] div.ido { max-width: none !important; margin-left: 16px !important; margin-right: 16px !important; }',Qu=`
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
`,os=`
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
`;function Zu(){return document.head??document.documentElement}function ro(e,t){const n=Zu();if(!n)return;let r=document.getElementById(e);r?(r.textContent!==t&&(r.textContent=t),document.head&&r.parentElement!==document.head&&document.head.appendChild(r)):(r=document.createElement("style"),r.id=e,r.textContent=t,n.appendChild(r))}function En(){if(typeof document>"u")return;const e=Ne(),t=document.documentElement;t&&(e.fullWidth?t.setAttribute(no,"1"):t.removeAttribute(no)),e.adsBeGone?ro(to,Xu):document.getElementById(to)?.remove(),ro(rs,Ju)}function as(){typeof document>"u"||(document.documentElement?.removeAttribute(no),document.getElementById(to)?.remove(),document.getElementById(rs)?.remove())}function _e(e){try{const t=new URL(e,location.href);return t.hash="",t.href}catch{return e}}function ep(e){const t=e.tagName==="TABLE"?e:e.closest("table"),n=t?Array.from(t.querySelectorAll("tr")):[];let r=0;for(const o of n){let a=0;for(let i=0;i<o.children.length;i+=1){const s=o.children[i];a+=s&&typeof s.colSpan=="number"&&s.colSpan>0?s.colSpan:1}if(a>r&&(r=a),r>=4&&o.querySelector("th"))break}return r>0?r:4}function is(e){window.dispatchEvent(new CustomEvent("ehx:page-appended",{detail:{pageNum:e}}))}function tp(){const e=Ne();if(!e.infiniteList)return()=>{};const t=Ho(document);if(!t)return()=>{};const n=t,r=n==="t"?document.querySelector(".itg.gld"):document.querySelector("table.itg > tbody")??document.querySelector("table.itg");if(!r)return()=>{};const o=r;ht({mode:"adopted"}),ke(ts,os),ro(ns,Qu);const a=n==="t"?o:o.closest("table")??o,i=h("div",{className:"ehx-ap-sentinel"});i.setAttribute("aria-hidden","true"),a.insertAdjacentElement("afterend",i);const s=new Set([_e(location.href)]),d=[],c=[],u=new Set;let p=Ji(document,location.href),f=1,g=0,_=!1,b=!1,v=!p,m=!1,L=0,P=null,S=null,y=location.href,A=null,C=null,I=null;function R(){P!==null&&(window.clearTimeout(P),P=null)}function V(){S!==null&&(window.clearTimeout(S),S=null)}function O(){for(const k of d)k.link.textContent=`${l("ap.page")} ${k.pageNum}`,k.btnTop.textContent=l("ap.top"),k.btnPrev.textContent=l("ap.prev"),k.btnNext.textContent=l("ap.next"),k.btnBottom.textContent=l("ap.bottom"),k.btnPause.textContent=l(_?"ap.resume":"ap.pause"),k.btnPause.setAttribute("aria-pressed",String(_)),k.btnPause.classList.toggle("ehx-ap-btn--primary",_)}function M(k,H){const j=h("a",{className:"ehx-ap-sep-link",href:H},[`${l("ap.page")} ${k}`]),U=h("button",{type:"button",className:"ehx-ap-btn",onClick:()=>{window.scrollTo({top:0,behavior:"smooth"})}},[l("ap.top")]),D=h("button",{type:"button",className:"ehx-ap-btn",onClick:()=>{const Q=d.findIndex(we=>we.pageNum===k),ce=Q>0?d[Q-1]:void 0;ce?ce.wrapper.scrollIntoView({behavior:"smooth",block:"start"}):a.scrollIntoView({behavior:"smooth",block:"start"})}},[l("ap.prev")]),w=h("button",{type:"button",className:"ehx-ap-btn",onClick:()=>{const Q=d.findIndex(we=>we.pageNum===k),ce=Q>=0?d[Q+1]:void 0;ce?ce.wrapper.scrollIntoView({behavior:"smooth",block:"start"}):window.scrollTo({top:document.documentElement.scrollHeight,behavior:"smooth"})}},[l("ap.next")]),$=h("button",{type:"button",className:"ehx-ap-btn",onClick:()=>{window.scrollTo({top:document.documentElement.scrollHeight,behavior:"smooth"})}},[l("ap.bottom")]),B=h("button",{type:"button",className:_?"ehx-ap-btn ehx-ap-btn--primary":"ehx-ap-btn",onClick:()=>{_=!_,O(),!_&&!v&&ie()}},[l(_?"ap.resume":"ap.pause")]);B.setAttribute("aria-pressed",String(_));const ne=zt([j,h("div",{className:"ehx-ap-sep-actions"},[U,D,w,$,B])],{theme:"dark",className:"ehx-ap-sep"});ne.setAttribute("role","region"),ne.setAttribute("aria-label",`${l("ap.page")} ${k}`);let Y=ne;if(n!=="t"){const Q=h("td",{className:"ehx-ap-sep-cell"},[ne]);Q.colSpan=ep(o),Y=h("tr",{},[Q])}return{wrapper:Y,bar:ne,link:j,btnTop:U,btnPrev:D,btnNext:w,btnBottom:$,btnPause:B,pageNum:k}}function q(){const k=Ne();return k.maxPages>0&&g>=k.maxPages}function K(k){if(!Ne().prefetchNext||m||_||v||q()||document.hidden||Ue())return;const j=_e(k);s.has(j)||A&&_e(A.url)===j||C!==k&&(C=k,I=Ae({url:k,priority:2}).then(U=>{if(m||U.status<200||U.status>=300)return null;const D={url:k,html:U.text};return C===k&&(A=D),D}).catch(()=>null).finally(()=>{C===k&&(C=null,I=null)}))}let z=null;if(e.liveUrlUpdate&&typeof IntersectionObserver<"u"){const k=new Set,H=()=>{if(S=null,m||k.size===0)return;let U=null;for(const w of k){if(!w.isConnected){k.delete(w);continue}const $=w.getBoundingClientRect();if($.bottom<0)continue;const B=w.getAttribute("href")??"";(!U||$.top<U.top)&&(U={el:w,top:$.top,href:B})}if(!U)return;const D=Yu(U.href,location.href);if(D&&D!==y){y=D;try{history.replaceState(null,"",D)}catch{}}};z=new IntersectionObserver(U=>{for(const D of U)D.isIntersecting?k.add(D.target):k.delete(D.target);S===null&&(S=window.setTimeout(H,200))},{threshold:.1});const j=U=>{if(!z)return;const D=U.querySelectorAll('a[href*="/g/"]');for(let w=0;w<D.length;w+=1){const $=D[w];!$||u.has($)||(u.add($),z.observe($))}};j(o),o.__ehxObserveLinks=j}function J(k){const H=o.__ehxObserveLinks;H&&H(k)}async function he(k){const H=_e(k);if(A&&_e(A.url)===H){const U=A.html;return A=null,U}if(C===k&&I){const U=await I;if(U&&_e(U.url)===H)return A=null,U.html}const j=await Ae({url:k,priority:4});return j.status<200||j.status>=300?null:j.text}let G=!1;async function oe(){if(m||_||b||v||!p||document.hidden||Ue())return;if(q()){v=!0;return}const k=Ne(),H=Math.max(0,k.delayMs-(Date.now()-L));if(H>0){P===null&&(P=window.setTimeout(()=>{P=null,oe()},H));return}const j=p,U=_e(j);if(s.has(U)){v=!0;return}b=!0,s.add(U);try{const D=await he(j);if(m)return;if(!D){v=!0;return}const w=Tt(D),$=Gu(w,n);if($.length===0){v=!0;return}f+=1,g+=1;const B=M(f,j);d.push(B),o.appendChild(B.wrapper);for(const ne of $){const Y=document.importNode(ne,!0);o.appendChild(Y),c.push(Y),J(Y)}p=Ji(w,j),(!p||s.has(_e(p))||q())&&(v=!0),is(f),!v&&p&&K(p)}catch{s.delete(U),_=!0,O()}finally{b=!1,L=Date.now(),G&&!_&&!v&&!m&&ie()}}function ie(){if(!(m||_||b||v||!p)){if(q()){v=!0;return}oe()}}let fe=null;typeof IntersectionObserver<"u"&&(fe=new IntersectionObserver(k=>{for(const H of k)G=H.isIntersecting,H.isIntersecting&&ie()},{rootMargin:"0px 0px 600px 0px"}),fe.observe(i)),p&&!v&&e.prefetchNext&&K(p);const E=Bt(O),W=Or(()=>{Ue()&&(_=!0,R(),O())}),N=()=>{!document.hidden&&G&&!_&&!v&&!m&&ie()};return document.addEventListener("visibilitychange",N),()=>{m=!0,R(),V(),E(),W(),document.removeEventListener("visibilitychange",N),fe?.disconnect(),z?.disconnect(),delete o.__ehxObserveLinks,i.remove();for(const k of d)k.wrapper.remove();for(const k of c)k.remove();document.getElementById(ns)?.remove()}}function np(){const e=Ne();if(!e.moreThumbs&&!e.commentPauseControl)return()=>{};const t=document.querySelector("#gdt");if(!t)return()=>{};const n=document.querySelector("table.ptb"),r=new Set([_e(location.href)]),o=[];let a=Qi(document,location.href),i=Zi(document).length,s=eo(document);const d=document.querySelector("p.gpc")?.textContent??"",u=/of\s+([\d,]+)/i.exec(d)?.[1]??"";let p=1,f=0,g=es(location.hash),_=!1,b=!e.moreThumbs||!a,v=!1,m=0,L=null,P=null,S=null,y=null,A=null;function C(){L!==null&&(window.clearTimeout(L),L=null)}let I=null,R=null,V=null,O=null,M=null;function q(){if(!I||!R||!V||!O||!M)return;R.classList.remove("ehx-ap-dot--loading","ehx-ap-dot--paused","ehx-ap-dot--done");let D="";_?(R.classList.add("ehx-ap-dot--loading"),D=l("ap.loading")):g?(R.classList.add("ehx-ap-dot--paused"),D=l("ap.paused")):b?(R.classList.add("ehx-ap-dot--done"),D=l("ap.done")):D=l("ap.loading"),V.textContent=`${D} (${i})`,O.textContent=`${l("ap.comments")} (${s}) ↓`,M.textContent=`${l("ap.resume")} ↑`,M.hidden=!g}if(e.commentPauseControl){ht({mode:"adopted"}),ke(ts,os);const D=$e();R=h("span",{className:"ehx-ap-dot"}),V=h("span",{});const w=h("span",{className:"ehx-ap-pill-status"},[R,V]);w.setAttribute("aria-live","polite"),O=h("button",{type:"button",className:"ehx-ap-btn",onClick:()=>{W()}},[`${l("ap.comments")} (${s}) ↓`]),M=h("button",{type:"button",className:"ehx-ap-btn ehx-ap-btn--primary",hidden:!g,onClick:()=>{N()}},[`${l("ap.resume")} ↑`]),I=h("div",{className:"ehx-ap-pill"},[w,h("div",{className:"ehx-ap-pill-actions"},[O,M])]),I.setAttribute("role","status"),I.setAttribute("aria-label",l("mod.gallery.autopager.name")),D.appendChild(I),q()}function K(){const D=Ne();return D.maxPages>0&&f>=D.maxPages}function z(D){const w=Ne();if(!w.moreThumbs||!w.prefetchNext||v||g||b||K()||document.hidden||Ue())return;const $=_e(D);r.has($)||S&&_e(S.url)===$||y!==D&&(y=D,A=Ae({url:D,priority:2}).then(B=>{if(v||B.status<200||B.status>=300)return null;const ne={url:D,html:B.text};return y===D&&(S=ne),ne}).catch(()=>null).finally(()=>{y===D&&(y=null,A=null)}))}async function J(D){const w=_e(D);if(S&&_e(S.url)===w){const B=S.html;return S=null,B}if(y===D&&A){const B=await A;if(B&&_e(B.url)===w)return S=null,B.html}const $=await Ae({url:D,priority:4});return $.status<200||$.status>=300?null:$.text}function he(D){if(!t)return;const w=t.querySelector(":scope > .c");for(const $ of D){const B=document.importNode($,!0);w?t.insertBefore(B,w):t.appendChild(B),o.push(B)}}let G=!1;async function oe(){if(!e.moreThumbs||v||g||_||b||!a||document.hidden||Ue())return;if(K()){b=!0,q();return}const D=Ne(),w=Math.max(0,D.delayMs-(Date.now()-m));if(w>0){L===null&&(L=window.setTimeout(()=>{L=null,oe()},w));return}const $=a,B=_e($);if(r.has(B)){b=!0,q();return}_=!0,r.add(B),q();const ne=(async()=>{try{const Y=await J($);if(v)return;if(!Y){b=!0;return}const Q=Tt(Y),ce=Zi(Q);if(ce.length===0){b=!0;return}he(ce),p+=1,f+=1,i+=ce.length,s=eo(document);const we=document.querySelector(".ehx-gtoolbar-count");we&&u&&(we.textContent=`Showing 1 - ${i} of ${u} images`),a=Qi(Q,$),(!a||r.has(_e(a))||K())&&(b=!0),is(p),!b&&a&&!g&&z(a)}catch{r.delete(B),g=!0}finally{_=!1,P=null,m=Date.now(),q(),G&&!g&&!b&&!v&&oe()}})();P=ne,await ne}let ie=null;function fe(){!e.moreThumbs||!n||ie||typeof IntersectionObserver>"u"||(ie=new IntersectionObserver(D=>{for(const w of D)G=w.isIntersecting,w.isIntersecting&&oe()},{rootMargin:"0px 0px 400px 0px"}),ie.observe(n))}function E(){ie&&(ie.disconnect(),ie=null),G=!1}async function W(){g=!0,C(),E(),q(),P&&await P,!v&&(s=eo(document),q(),document.getElementById("cdiv")?.scrollIntoView({behavior:"smooth",block:"start"}))}function N(){g=!1,q(),t?.scrollIntoView({behavior:"smooth",block:"start"}),b||(fe(),a&&z(a))}function k(){es(location.hash)&&(g=!0,C(),E(),q())}window.addEventListener("hashchange",k);const H=Bt(q),j=Or(()=>{Ue()&&(g=!0,C(),q())}),U=()=>{!document.hidden&&G&&!g&&!b&&!v&&oe()};return document.addEventListener("visibilitychange",U),e.moreThumbs&&!g&&!b&&(fe(),a&&e.prefetchNext&&z(a)),()=>{v=!0,C(),E(),window.removeEventListener("hashchange",k),H(),j(),document.removeEventListener("visibilitychange",U);for(const D of o)D.remove();I?.remove()}}let Je=null;function rp(){Je&&(Je(),Je=null),as()}const op={id:Zr,name:()=>l("mod.gallery.autopager.name"),description:()=>l("mod.gallery.autopager.desc"),sites:["exhentai","ehentai"],pages:["galleryList","favorites","galleryDetail"],defaultEnabled:!0,early(){En()},mount(e){Je&&(Je(),Je=null),En();const t=qo(e.page)?tp():e.page==="galleryDetail"?np():()=>{};Je=t,e.onCleanup(()=>{Je===t&&(Je=null),t(),as()})},unmount(){rp()}},oo=new Map,ao=new Map,ss="core.favcats.v1",ls=["#71717a","#ef4444","#f97316","#eab308","#22c55e","#84cc16","#06b6d4","#3b82f6","#a855f7","#ec4899"];function ap(){return xe()==="exhentai"?"https://exhentai.org/api.php":"https://api.e-hentai.org/api.php"}function He(e){const t=e.match(/\/(?:g|mpv)\/(\d+)\/([a-f0-9]+)/i);if(!t||!t[1]||!t[2])return null;const n=Number.parseInt(t[1],10);if(!Number.isFinite(n)||n<=0)return null;const r=t[2].toLowerCase();return{gid:n,token:r,key:`${n}.${r}`}}function cs(e){const t=e.match(/(-?\d+)px\s+(-?\d+)px/);if(!t||!t[1]||!t[2])return null;const n=Number.parseInt(t[1],10),r=Number.parseInt(t[2],10);if(!Number.isFinite(n)||!Number.isFinite(r))return null;const o=Math.abs(r)>=15?.5:0,a=5-Math.abs(n)/16-o;return Math.max(0,Math.min(5,Math.round(a*2)/2))}function ds(e,t){return oo.get(`${e}.${t.toLowerCase()}`)??null}async function $n(e){const t=new Map,n=[],r=[];for(const a of e){const i=`${a.gid}.${a.token.toLowerCase()}`,s=oo.get(i);if(s){t.set(i,s);continue}const d=ao.get(i);if(d){n.push({key:i,promise:d});continue}r.some(([c])=>c===a.gid)||r.push([a.gid,a.token])}const o=ap();for(let a=0;a<r.length;a+=25){const i=r.slice(a,a+25),s=Ae({method:"POST",url:o,headers:{"Content-Type":"application/json"},data:JSON.stringify({method:"gdata",gidlist:i,namespace:1}),priority:4,kind:"api"}).then(d=>{const c=new Map;if(d.status<200||d.status>=300)return c;try{const u=JSON.parse(d.text);for(const p of u.gmetadata??[]){if(!p||p.error||typeof p.gid!="number")continue;const f=`${p.gid}.${(p.token||"").toLowerCase()}`;oo.set(f,p),c.set(f,p)}}catch{}return c}).finally(()=>{for(const[d,c]of i)ao.delete(`${d}.${c.toLowerCase()}`)});for(const[d,c]of i){const u=`${d}.${c.toLowerCase()}`,p=s.then(f=>f.get(u)??null);ao.set(u,p),n.push({key:u,promise:p})}}if(n.length>0){const a=await Promise.allSettled(n.map(i=>i.promise));for(let i=0;i<a.length;i+=1){const s=a[i],d=n[i];s?.status==="fulfilled"&&s.value&&d&&t.set(d.key,s.value)}}return t}async function ip(e){const n=`${location.origin}/gallerypopups.php?gid=${e.gid}&t=${encodeURIComponent(e.token)}&act=addfav`,r=new URLSearchParams({favcat:String(e.favcat),favnote:e.favnote??"",apply:e.favcat==="favdel"?"Apply Changes":"Add to Favorites",update:"1"}),o=await Ae({method:"POST",url:n,headers:{"Content-Type":"application/x-www-form-urlencoded"},data:r.toString(),priority:12});return{ok:o.status>=200&&o.status<400,html:o.text}}function io(){const e=Array.from({length:10},(n,r)=>`Favorites ${r}`),t=Ce(ss,e);return!Array.isArray(t)||t.length!==10?e:t.map((n,r)=>typeof n=="string"&&n.trim()?n.trim():`Favorites ${r}`)}function us(e){e.length===10&&be(ss,e)}function ps(e=document){const t=Array.from(e.querySelectorAll(".ido > .nosel > .fp"));if(t.length>=10){const r=t.slice(0,10).map((o,a)=>{const i=o.querySelectorAll("div");return i[i.length-1]?.textContent?.trim()||`Favorites ${a}`});return us(r),r}const n=Array.from({length:10},(r,o)=>e.querySelector(`input[name="favorite_${o}"]`));if(n.every(Boolean)){const r=n.map((o,a)=>o?.value.trim()||`Favorites ${a}`);return us(r),r}return null}const so="data-ehx-linkified",sp=new Set(["A","SCRIPT","STYLE","CODE","PRE","TEXTAREA"]);function hs(e){if(!e)return Number.NaN;const t=e.replace(/[^\d]/g,"");return t?Number.parseInt(t,10):Number.NaN}function lp(e){switch(e){case"masterwork":return l("enh.tierMasterwork");case"excellent":return l("enh.tierExcellent");case"good":return l("enh.tierGood");case"average":return l("enh.tierAverage");case"low":return l("enh.tierLow")}}function cp(e){switch(e){case"masterwork":case"excellent":return"success";case"good":return"default";case"average":return"warning";case"low":return"destructive"}}function dp(e){const t=[],n=[],r=[];let o=null;if(e.commentUrlLinks){const a=Array.from(document.querySelectorAll(".c6"));for(const i of a){if(i.hasAttribute(so))continue;i.setAttribute(so,"1"),n.push(i);const s=document.createTreeWalker(i,NodeFilter.SHOW_TEXT),d=[];let c;for(;c=s.nextNode();){if(!(c instanceof Text)||!c.nodeValue||!/https?:\/\//i.test(c.nodeValue))continue;let u=c.parentElement,p=!1;for(;u&&u!==i;){if(sp.has(u.tagName)){p=!0;break}u=u.parentElement}p||d.push(c)}for(const u of d){const p=u.parentNode;if(!p)continue;const f=nu(u.nodeValue??"");if(!f.some(b=>b.type==="url"))continue;const g=[],_=document.createDocumentFragment();for(const b of f)if(b.type==="url"){const v=document.createElement("a");v.href=b.value,v.textContent=b.value,v.target="_blank",v.rel="noopener noreferrer",g.push(v),_.appendChild(v)}else{const v=document.createTextNode(b.value);g.push(v),_.appendChild(v)}p.replaceChild(_,u),t.push({parent:p,original:u,inserted:g})}}}if(e.commentHideUsers.trim()||e.commentHideKeywords.trim()){const a=Array.from(document.querySelectorAll(".c1"));for(const i of a){const s=i.querySelector(".c3 a")?.textContent??i.querySelector(".c3")?.textContent??"",d=i.querySelector(".c6")?.textContent??"";eu(s,d,e.commentHideUsers,e.commentHideKeywords)&&(r.push({node:i,prevDisplay:i.style.display}),i.style.display="none")}}if(e.alternativeRating&&!document.querySelector('.ehx-hero, div.gm[data-ehx-replaced="1"]')){const a=hs(document.getElementById("favcount")?.textContent),i=hs(document.getElementById("rating_count")?.textContent),s=document.getElementById("rating_label"),d=gi(a,i);if(s&&d){const c=d.ratio.toFixed(d.ratio>=10?1:2),u=`${lp(d.tier)} · ${c}x`,p=wt({text:u,variant:cp(d.tier),title:`Favs / Ratings = ${a} / ${i} (${c})`});o=zt([p],{theme:"dark"}),o.style.display="flex",o.style.justifyContent="center",o.style.marginTop="6px",(document.getElementById("gdr")??s.closest("table")?.parentElement??s.parentElement)?.appendChild(o)}}return()=>{for(const a of t){if(!a.parent.isConnected)continue;const i=a.inserted[0];if(!(!i||i.parentNode!==a.parent)){a.parent.insertBefore(a.original,i);for(const s of a.inserted)s.parentNode===a.parent&&a.parent.removeChild(s)}}for(const a of n)a.removeAttribute(so);for(const a of r)a.node.style.display=a.prevDisplay;o?.remove(),o=null}}const up="ehx-enh-hover",mt=12,pp=.4,hp=4,fp=`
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
`;function gp(e){const t=e.closest(".gl1t, #gdt > a, #gdt > div");if(!t)return null;const n=e instanceof HTMLImageElement?e:t.querySelector("img");if(n){const o=n.currentSrc||n.getAttribute("src")||"";if(o)return{src:o,host:t}}const r=t.matches('[style*="background"]')?t:t.querySelector('[style*="background"]');if(r){const a=(r.style.backgroundImage||r.style.background||"").match(/url\(["']?([^"')]+)["']?\)/i);if(a?.[1])return{src:a[1],host:t}}return null}function _p(e){ke(up,fp);const t=$e(),n=h("img",{className:"ehx-hp-img",alt:""}),r=h("div",{className:"ehx-hp-hud"}),o=h("div",{className:"ehx-hp-box",hidden:!0},[n,r]);t.appendChild(o);let a=null,i=null,s=null,d=!1,c=!1,u=1,p=340,f=440,g=0,_=0,b=0,v=0,m=!1,L=0,P=0,S=0,y=0,A=!1;const C=()=>{const N=Math.round(u*100);r.textContent=`${N}% · ${c?"Cover":"Contain"}`},I=()=>{const N=Math.max(120,window.innerWidth-mt*2),k=Math.max(120,window.innerHeight-mt*2),H=Math.min(N,Math.max(160,Math.round(p*u))),j=Math.min(k,Math.max(160,Math.round(f*u))),U=Math.max(mt,Math.min(g,window.innerWidth-H-mt)),D=Math.max(mt,Math.min(_,window.innerHeight-j-mt));o.style.width=`${H}px`,o.style.height=`${j}px`,o.style.left=`${Math.round(U)}px`,o.style.top=`${Math.round(D)}px`,g=U,_=D,C()},R=(N,k)=>{const j=Math.round(p*u),U=Math.round(f*u);g=N+18+j<window.innerWidth-mt?N+18:N-18-j,_=k-Math.round(U/2),I()},V=()=>{a!==null&&(window.clearTimeout(a),a=null),i!==null&&(window.clearTimeout(i),i=null)},O=()=>{V(),d=!1,s=null,m=!1,o.classList.remove("ehx-hp-box--drag"),o.hidden=!0},M=(N,k)=>{s=k,u=1,c=!1,n.classList.remove("ehx-hp-img--cover"),n.src=N,o.hidden=!1,d=!0,R(b,v)},q=N=>{const k=N.target;if(!k)return;const H=gp(k);if(!H)return;if(H.host===s&&d){i!==null&&(window.clearTimeout(i),i=null);return}if(H.host===s&&a!==null)return;V(),s=H.host,b=N.clientX,v=N.clientY;const j=Math.max(0,e.hoverPreviewDelayMs);a=window.setTimeout(()=>{a=null,M(H.src,H.host)},j)},K=N=>{b=N.clientX,v=N.clientY},z=N=>{if(!s)return;const k=N.relatedTarget;if(!(k&&s.contains(k))&&!A){if(!d){V(),s=null;return}i!==null&&window.clearTimeout(i),i=window.setTimeout(()=>{A||O()},120)}},J=N=>{if(!d)return;N.preventDefault();const k=N.deltaY<0?1:-1;u=Math.max(pp,Math.min(hp,u*Math.pow(1.2,k))),I()},he=N=>{if(d){if(N.key==="Escape"){N.preventDefault(),O();return}if(N.code==="Space"||N.key===" "){const k=document.activeElement;if(k instanceof HTMLInputElement||k instanceof HTMLTextAreaElement||k instanceof HTMLSelectElement||k instanceof HTMLElement&&k.isContentEditable)return;N.preventDefault(),c=!c,n.classList.toggle("ehx-hp-img--cover",c),C()}}},G=()=>{A=!0,i!==null&&(window.clearTimeout(i),i=null)},oe=()=>{A=!1,d&&!m&&O()},ie=N=>{N.button!==0||!d||(N.preventDefault(),m=!0,L=N.clientX,P=N.clientY,S=g,y=_,o.classList.add("ehx-hp-box--drag"),o.setPointerCapture?.(N.pointerId))},fe=N=>{m&&(g=S+(N.clientX-L),_=y+(N.clientY-P),I())},E=N=>{m&&(m=!1,o.classList.remove("ehx-hp-box--drag"),o.releasePointerCapture?.(N.pointerId))},W=()=>{if(!d||n.naturalWidth<=0||n.naturalHeight<=0)return;const N=n.naturalWidth/n.naturalHeight;N>=1?(p=Math.min(480,Math.max(300,Math.round(320*N))),f=Math.round(p/N)):(f=Math.min(520,Math.max(320,440)),p=Math.round(f*N)),I()};return n.addEventListener("load",W),o.addEventListener("mouseenter",G),o.addEventListener("mouseleave",oe),o.addEventListener("pointerdown",ie),o.addEventListener("pointermove",fe),o.addEventListener("pointerup",E),o.addEventListener("pointercancel",E),document.addEventListener("mouseover",q,!0),document.addEventListener("mousemove",K,!0),document.addEventListener("mouseout",z,!0),document.addEventListener("keydown",he,!0),window.addEventListener("wheel",J,{passive:!1}),()=>{O(),n.removeEventListener("load",W),o.removeEventListener("mouseenter",G),o.removeEventListener("mouseleave",oe),o.removeEventListener("pointerdown",ie),o.removeEventListener("pointermove",fe),o.removeEventListener("pointerup",E),o.removeEventListener("pointercancel",E),document.removeEventListener("mouseover",q,!0),document.removeEventListener("mousemove",K,!0),document.removeEventListener("mouseout",z,!0),document.removeEventListener("keydown",he,!0),window.removeEventListener("wheel",J),o.remove()}}const mp="ehx-enh-mpv-light",xp="ehx-enh-mpv-shadow",Zt="data-ehx-mpv-fit",bp=`
html[${Zt}="height"] #pane_images img {
  max-height: 100vh !important;
  width: auto !important;
  max-width: 100vw !important;
  object-fit: contain;
}

html[${Zt}="width"] #pane_images img {
  width: 100% !important;
  max-width: 100vw !important;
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
`,vp=`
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
}
`;function An(){const e=Array.from(document.querySelectorAll('#pane_images > .mi0, #pane_images > div[id^="image_"]'));return e.length>0?e:Array.from(document.querySelectorAll("#pane_images img"))}function lo(e){if(e.length===0)return 0;const t=window.innerHeight*.35;let n=0,r=Number.POSITIVE_INFINITY;for(let o=0;o<e.length;o++){const a=e[o];if(!a)continue;const i=a.getBoundingClientRect(),s=Math.abs(i.top-t);if(i.top<=t&&i.bottom>=t)return o;s<r&&(r=s,n=o)}return n}function yp(e){if(!(e instanceof HTMLElement))return!1;const t=e.tagName;return t==="INPUT"||t==="TEXTAREA"||t==="SELECT"||e.isContentEditable}function wp(){ke(xp,vp);const e=$e(),t=document.createElement("style");t.id=mp,t.textContent=bp,(document.head??document.documentElement).appendChild(t);let n="height";document.documentElement.setAttribute(Zt,n);const r=h("span",{className:"ehx-mpv-page",textContent:"1 / 1"}),o=F({label:l("enh.fitHeight"),variant:"outline",size:"sm",onClick:()=>{n=n==="height"?"width":"height",document.documentElement.setAttribute(Zt,n);const m=o.querySelector("span");m&&(m.textContent=l(n==="height"?"enh.fitHeight":"enh.fitWidth"))}}),a=()=>{const m=An(),L=lo(m),P=m[L];if(!P)return;const S=P.querySelector('a[onclick*="reload"], .mimg ~ a, a.mr');if(S){S.click();return}const y=P instanceof HTMLImageElement?P:P.querySelector("img");if(y?.src)try{const A=new URL(y.src);A.searchParams.set("ehx_r",String(Date.now())),y.src=A.toString()}catch{}},i=()=>{document.fullscreenElement?document.exitFullscreen?.():document.documentElement.requestFullscreen?.()},s=F({label:l("reader.reload"),variant:"ghost",size:"sm",onClick:a}),d=F({label:l("reader.fullscreen"),variant:"ghost",size:"sm",onClick:i}),c=h("div",{className:"ehx-mpv-bar"},[r,o,s,d]);e.appendChild(c);const u=()=>{const m=An(),L=Math.max(1,m.length),P=Math.min(L,lo(m)+1);r.textContent=`${P} / ${L}`},p=m=>{const L=An();if(L.length===0)return;const P=Math.max(0,Math.min(L.length-1,m));L[P]?.scrollIntoView({behavior:"auto",block:"start"}),u()},f=m=>{if(m.ctrlKey||m.metaKey||m.altKey||yp(m.target))return;const L=An(),P=lo(L);switch(m.key){case"ArrowRight":case" ":m.preventDefault(),L.length>0?p(P+1):window.scrollBy(0,window.innerHeight*.9);break;case"ArrowLeft":case"Backspace":m.preventDefault(),L.length>0?p(P-1):window.scrollBy(0,-window.innerHeight*.9);break;case"Home":m.preventDefault(),p(0);break;case"End":m.preventDefault(),p(L.length-1);break;case"f":case"F":m.preventDefault(),i();break;case"r":case"R":m.preventDefault(),a();break}};let g=null;const _=()=>{g===null&&(g=window.requestAnimationFrame(()=>{g=null,u()}))},b=document.getElementById("pane_images"),v=b?new MutationObserver(()=>{u()}):null;return b&&v&&v.observe(b,{childList:!0}),window.addEventListener("scroll",_,{passive:!0}),document.addEventListener("keydown",f),u(),()=>{window.removeEventListener("scroll",_),document.removeEventListener("keydown",f),g!==null&&(window.cancelAnimationFrame(g),g=null),v?.disconnect(),c.remove(),t.remove(),document.documentElement.removeAttribute(Zt)}}const kp="ehx-enh-quickfav",Pp=`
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
`;function fs(e){ke(kp,Pp),ps(document);const t=io();let n=!1;const r=je({placeholder:l("enh.favNote"),ariaLabel:l("enh.favNote")}),o=h("div",{className:"ehx-qf-grid"}),a=[];let i=null;const s=p=>{n=p;for(const f of a)f.disabled=p;c.disabled=p},d=async p=>{if(!n){s(!0);try{if(!(await ip({gid:e.gid,token:e.token,favcat:p,favnote:p==="favdel"?"":r.value.trim()})).ok){X({title:l("enh.favFailed"),variant:"destructive"}),s(!1);return}const g=p==="favdel"?null:t[p]??`Favorites ${p}`;e.onUpdated?.(p,g),X({title:g?`${l("enh.favSaved")}: ${g}`:l("enh.favSaved"),variant:"success"}),i?.close()}catch{X({title:l("enh.favFailed"),variant:"destructive"}),s(!1)}}};t.forEach((p,f)=>{const g=h("span",{className:"ehx-qf-dot"});g.style.backgroundColor=ls[f]??"#71717a",g.setAttribute("aria-hidden","true");const _=h("button",{type:"button",className:"ehx-qf-cat",onClick:()=>{d(f)}},[g,h("span",{className:"ehx-qf-name",textContent:p})]);a.push(_),o.appendChild(_)});const c=F({label:l("enh.favRemove"),variant:"destructive",size:"sm",onClick:()=>{d("favdel")}}),u=h("div",{},[o,h("div",{className:"ehx-qf-note"},[r])]);return i=Ht({title:l("enh.favTitle"),size:"sm",content:u,footer:[c]}),i.open(),i}function Cp(){const e=document.getElementById("gdf"),t=document.getElementById("favoritelink");if(!e&&!t)return()=>{};const n=He(location.href);if(!n)return()=>{};let r=null;const o=i=>{if(i.button!==0||i.ctrlKey||i.shiftKey||i.altKey||i.metaKey)return;const s=i.target;s&&(!s.closest("#favoritelink")&&!s.closest("#gdf")||(i.preventDefault(),i.stopImmediatePropagation(),r?.close(),r=fs({gid:n.gid,token:n.token,onUpdated:(d,c)=>{const u=document.getElementById("favoritelink");u&&(u.textContent=c?` ${c}`:" Add to Favorites");const p=document.querySelector("#fav .i");p&&(d==="favdel"?(p.style.backgroundImage="",p.style.backgroundColor="",p.removeAttribute("title")):(p.style.backgroundColor=ls[d]??"",c&&(p.title=c)))}})))},a=e??t;return a.addEventListener("click",o,!0),()=>{a.removeEventListener("click",o,!0),r?.close(),r=null}}const Sp="ehx-enh-popups",gs="ehx-enh-popups-light",_s="data-ehx-arch-btn",Ep=`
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
`,$p=`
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
`;function Ap(e){return e?e.match(/popUp\(\s*['"]([^'"]+)['"]/)?.[1]??null:null}function xt(e){try{const t=new URL(e,location.href);return t.protocol!=="https:"&&t.protocol!=="http:"?null:t.toString()}catch{return null}}function Tp(e){return pt(e)?Promise.resolve():navigator.clipboard?.writeText?navigator.clipboard.writeText(e):Promise.reject(new Error("Clipboard unavailable"))}function Np(e){const t=document.createElement("a");t.href=e,t.target="_blank",t.rel="noopener noreferrer",t.setAttribute("download",""),document.body.appendChild(t),t.click(),t.remove()}function Lp(e,t){const n=Array.from(e.querySelectorAll("#torrentinfo table")),r=h("div",{className:"ehx-pop-list"});for(const o of n){const a=o.querySelector("a[href]"),i=a?.getAttribute("href")??"",s=xt(i),d=a?.textContent?.trim()||i||"Torrent",c=[];for(const f of Array.from(o.querySelectorAll("td"))){if(f.querySelector("a"))continue;const g=f.textContent?.replace(/\s+/g," ").trim();g&&c.push(g)}const u=h("div",{className:"ehx-pop-actions"});if(s&&(u.appendChild(F({label:l("enh.torrents"),href:s,target:"_blank",variant:"default",size:"sm"})),t)){const f=Zd(s);f&&u.appendChild(Ba({text:f,label:l("enh.magnet"),copiedLabel:l("common.copied"),variant:"outline",size:"sm",write:Tp}))}const p=s?h("a",{href:s,target:"_blank",rel:"noopener noreferrer",className:"ehx-pop-title",textContent:d}):h("div",{className:"ehx-pop-title",textContent:d});r.appendChild(h("div",{className:"ehx-pop-card"},[p,c.length>0?h("div",{className:"ehx-pop-meta"},[...c.map(f=>h("span",{textContent:f}))]):null,u]))}if(r.children.length===0){const o=e.querySelector("#torrentinfo")?.textContent?.trim()||l("tracker.emptyTitle");r.appendChild(h("p",{className:"ehx-pop-muted",textContent:o}))}return r}function ms(e,t,n){const r=h("div",{className:"ehx-pop-list"}),o=e.querySelector("#db")??e.body;if(!o)return r.appendChild(h("p",{className:"ehx-pop-muted",textContent:l("tracker.emptyTitle")})),r;const a=async(d,c,u)=>{const p=xt(d.getAttribute("action")||t)??t,f=new URLSearchParams;for(const g of Array.from(d.querySelectorAll("input")))g.name&&((g.type==="radio"||g.type==="checkbox")&&!g.checked||g.type!=="submit"&&f.append(g.name,g.value));c&&f.append(c,u),n(h("div",{className:"ehx-pop-loading",textContent:l("ts.loading")}));try{const g=await Ae({method:"POST",url:p,headers:{"Content-Type":"application/x-www-form-urlencoded"},data:f.toString(),priority:10}),_=Tt(g.text);n(ms(_,g.finalUrl||p,n))}catch{n(h("p",{className:"ehx-pop-muted",textContent:l("auth.msg.networkError")}))}};for(const d of Array.from(o.querySelectorAll("p"))){const c=d.textContent?.replace(/\s+/g," ").trim();if(!c)continue;const u=d.querySelector("a[href]");if(u){const p=xt(u.getAttribute("href")??"");if(p){r.appendChild(F({label:u.textContent?.trim()||p,href:p,target:"_blank",variant:"default",size:"sm"}));continue}}r.appendChild(h("p",{className:"ehx-pop-text",textContent:c}))}const i=Array.from(o.querySelectorAll("form"));if(i.length>0){const d=h("div",{className:"ehx-pop-arch-row"});for(const c of i){const u=h("div",{className:"ehx-pop-card"}),p=Array.from(c.querySelectorAll("strong, div")).map(b=>b.textContent?.replace(/\s+/g," ").trim()).filter((b,v,m)=>!!b&&b.length<120&&m.indexOf(b)===v).slice(0,3);for(const b of p)u.appendChild(h("span",{className:"ehx-pop-muted",textContent:b}));const f=h("div",{className:"ehx-pop-actions"}),g=Array.from(c.querySelectorAll('input[type="submit"]'));for(const b of g)f.appendChild(F({label:b.value||l("enh.archive"),variant:"default",size:"sm",onClick:()=>{a(c,b.name,b.value)}}));const _=Array.from(c.querySelectorAll("a[href]"));for(const b of _){const v=xt(b.getAttribute("href")??"");v&&f.appendChild(F({label:b.textContent?.trim()||"Open",href:v,target:"_blank",variant:"outline",size:"sm"}))}f.children.length>0&&(u.appendChild(f),d.appendChild(u))}d.children.length>0&&r.appendChild(d)}const s=Array.from(o.querySelectorAll("a[href]")).filter(d=>!d.closest("form")&&!d.closest("p"));for(const d of s){const c=xt(d.getAttribute("href")??"");if(!c)continue;const u=d.textContent?.trim()||c;/window\.close/i.test(d.getAttribute("onclick")??"")||r.appendChild(F({label:u,href:c,target:"_blank",variant:"outline",size:"sm"}))}if(r.children.length===0){const d=o.textContent?.replace(/\s+/g," ").trim()||l("tracker.emptyTitle");r.appendChild(h("p",{className:"ehx-pop-text",textContent:d}))}return r}function Mp(e,t){ke(Sp,Ep);let n=null,r=null;const o=[],a=()=>{n?.isConnected||(n=document.getElementById(gs),n||(n=document.createElement("style"),n.id=gs,n.textContent=$p,(document.head??document.documentElement).appendChild(n)))},i=async(c,u,p)=>{r?.close();const f=h("div",{className:"ehx-pop-loading",textContent:l("ts.loading")}),g=Ht({title:c,size:"md",content:f});r=g,g.open();const _=b=>{g.body.replaceChildren(b)};try{const b=await Ae({url:u,priority:10});if(!g.isOpen())return;const v=Tt(b.text);_(p==="torrents"?Lp(v,t.copyMagnet):ms(v,b.finalUrl||u,_))}catch{if(!g.isOpen())return;_(h("p",{className:"ehx-pop-muted",textContent:l("auth.msg.networkError")}))}},s=c=>{if(c.button!==0||c.ctrlKey||c.shiftKey||c.altKey||c.metaKey)return;const p=c.target?.closest('a[onclick*="popUp("]');if(!p)return;const f=Ap(p.getAttribute("onclick"));if(!f)return;const g=xt(f);if(!g)return;const _=/archiver\.php/i.test(g),b=/gallerytorrents\.php/i.test(g),v=/gallerypopups\.php/i.test(g)&&/act=addfav/i.test(g);if(b){const m=p.textContent?.trim()??"";if(t.quickSingleTorrent&&/\(1\)\s*$/.test(m)){c.preventDefault(),c.stopImmediatePropagation(),Ae({url:g,priority:10}).then(L=>{const S=Tt(L.text).querySelector("#torrentinfo table a[href]"),y=xt(S?.getAttribute("href")??"");if(y){Np(y);return}i(l("enh.torrents"),g,"torrents")}).catch(()=>{X({title:l("auth.msg.networkError"),variant:"destructive"})});return}(t.betterPopups||t.copyMagnet)&&(c.preventDefault(),c.stopImmediatePropagation(),i(l("enh.torrents"),g,"torrents"));return}if(_&&t.betterPopups){c.preventDefault(),c.stopImmediatePropagation(),i(l("enh.archive"),g,"archive");return}if(v&&t.betterPopups){const m=He(location.href);if(!m)return;c.preventDefault(),c.stopImmediatePropagation(),r?.close(),r=fs({gid:m.gid,token:m.token,onUpdated:(L,P)=>{const S=document.getElementById("favoritelink");S&&(S.textContent=P?` ${P}`:" Add to Favorites")}})}};e==="galleryDetail"&&(t.betterPopups||t.copyMagnet||t.quickSingleTorrent)&&document.addEventListener("click",s,!0);const d=()=>{if(!t.betterPopups||e!=="galleryList"&&e!=="favorites")return;a();const c=Array.from(document.querySelectorAll(".gl1t"));for(const u of c){const p=u.querySelector(".gldown");if(!p||p.querySelector(`[${_s}]`))continue;const f=u.querySelector('a[href*="/g/"]'),g=f?He(f.href):null;if(!g)continue;const _=document.createElement("button");_.type="button",_.className="ehx-arch-btn",_.textContent=l("enh.archiveBtn"),_.title=l("enh.archive"),_.setAttribute("aria-label",l("enh.archive")),_.setAttribute(_s,"1"),_.addEventListener("click",b=>{b.preventDefault(),b.stopPropagation(),!_.disabled&&(_.disabled=!0,$n([{gid:g.gid,token:g.token}]).then(v=>{const m=v.get(g.key);if(!m?.archiver_key){X({title:l("auth.msg.networkError"),variant:"destructive"});return}const L=`${location.origin}/archiver.php?gid=${g.gid}&token=${encodeURIComponent(g.token)}&or=${encodeURIComponent(m.archiver_key)}`;i(l("enh.archive"),L,"archive")}).catch(()=>{X({title:l("auth.msg.networkError"),variant:"destructive"})}).finally(()=>{_.disabled=!1}))}),p.appendChild(_),o.push(_)}};return d(),{bindCards:d,cleanup:()=>{document.removeEventListener("click",s,!0),r?.close(),r=null;for(const c of o)c.remove();o.length=0,n?.isConnected&&n.remove(),n=null}}}const Rp="ehx-enh-jump",Ip="ehx-enh-light",xs="dawnDate",Dp="data-ehx-nav",en="ehx-kb-active",zp='.gl1t a[href*="/g/"], .gl3c a[href*="/g/"], .gl3e a[href*="/g/"], .glname a[href*="/g/"], .glthumb a[href*="/g/"]',Op=".gl1t, table.itg.gltc tr, table.itg.glte tr, table.itg.gltm tr",Hp=`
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
  min-width: 34px;
  height: 28px;
  padding: 0 7px;
  border-radius: 6px;
  font-size: 11px;
  font-weight: 600;
  opacity: 0.78;
  transition: opacity 120ms ease;
}

.__P__-enh-jump-btn:hover {
  opacity: 1;
}
`,qp=`
.${en} {
  outline: 2px solid var(--ehx-primary, #3b82f6) !important;
  outline-offset: 2px !important;
}
`;function Bp(e){if(!(e instanceof HTMLElement))return!1;const t=e.tagName;return t==="INPUT"||t==="TEXTAREA"||t==="SELECT"||e.isContentEditable}function Fp(){return new Date().toISOString().slice(0,10)}function jp(e){const t=e.id||"";if(t.startsWith("ta_"))return t.slice(3).replace(/_/g," ").trim()||null;const r=(e.getAttribute("href")||"").match(/\/tag\/([^?#]+)/i);if(r?.[1])try{return decodeURIComponent(r[1].replace(/\+/g," ")).trim()||null}catch{return r[1].replace(/\+/g," ").trim()||null}return e.textContent?.trim()||null}function bs(e){if(e==="next"){const n=document.querySelector("a#unext, a#dnext, .searchnav a#unext");if(n?.href)return n}else{const n=document.querySelector("a#uprev, a#dprev, .searchnav a#uprev");if(n?.href)return n}const t=document.querySelectorAll(".ptt, .ptb");for(const n of Array.from(t)){const r=Array.from(n.querySelectorAll("a[href]"));for(const o of r){const a=o.textContent?.trim()??"";if(e==="next"&&(a===">"||a==="Next >"||/^next/i.test(a))||e==="prev"&&(a==="<"||a==="< Prev"||/^prev/i.test(a)))return o}}return null}let Mt=null;function Up(e){const t=yn(),n=[];let r=!1;(e.page==="favorites"||e.page==="uconfig")&&ps(document),t.quickFavorite&&e.page==="galleryDetail"&&n.push(Cp());let o=null;if((t.betterPopups||t.copyMagnet||t.quickSingleTorrent)&&(e.page==="galleryDetail"||e.page==="galleryList"||e.page==="favorites")){const c=Mp(e.page,t);o=c.bindCards,n.push(c.cleanup)}if(t.thumbHoverPreview&&(e.page==="galleryList"||e.page==="favorites"||e.page==="galleryDetail")&&n.push(_p(t)),e.page==="galleryDetail"&&(t.commentUrlLinks||t.commentHideUsers.trim()||t.commentHideKeywords.trim()||t.alternativeRating)&&n.push(dp(t)),t.mpvEnhancer&&e.page==="mpv"&&n.push(wp()),t.japaneseTabTitle&&(e.page==="galleryDetail"||e.page==="mpv")){const c=document.title,p=document.getElementById("gj")?.textContent?.trim();if(p)document.title=p;else{const f=He(location.href);f&&$n([{gid:f.gid,token:f.token}]).then(g=>{if(r)return;const _=g.get(f.key)?.title_jpn?.trim();_&&(document.title=_)}).catch(()=>{})}n.push(()=>{document.title=c})}if(t.improvedNavBar){const c=document.getElementById("nb");if(c){const u=[],p=(g,_,b=!1)=>{const v=document.createElement("div");v.setAttribute(Dp,"1");const m=document.createElement("a");m.href=_,m.textContent=g,b&&(m.target="_blank",m.rel="noopener noreferrer"),v.appendChild(m),c.appendChild(v),u.push(v)},f=e.site==="exhentai"?"ehentai":"exhentai";p(l(f==="ehentai"?"enh.switchEH":"enh.switchEX"),ru(location.href,f)),e.site==="exhentai"&&(c.querySelector('a[href*="forums.e-hentai.org"]')||p(l("enh.forums"),"https://forums.e-hentai.org/",!0),c.querySelector('a[href*="ehwiki.org"]')||p(l("enh.wiki"),"https://ehwiki.org/",!0)),n.push(()=>{for(const g of u)g.remove()})}}if(t.jumpButtons){ke(Rp,Hp);const c=$e(),u=F({label:l("ap.top"),variant:"secondary",size:"sm",className:"ehx-enh-jump-btn",ariaLabel:l("ap.top"),onClick:()=>{window.scrollTo({top:0,behavior:"smooth"})}}),p=F({label:l("ap.bottom"),variant:"secondary",size:"sm",className:"ehx-enh-jump-btn",ariaLabel:l("ap.bottom"),onClick:()=>{const g=Math.max(document.documentElement.scrollHeight,document.body?.scrollHeight??0);window.scrollTo({top:g,behavior:"smooth"})}}),f=h("div",{className:"ehx-enh-jump"},[u,p]);c.appendChild(f),n.push(()=>f.remove())}const a=new Map,i=()=>{if(!t.openInNewTab)return;const c=Array.from(document.querySelectorAll(zp));for(const u of c)a.has(u)||(a.set(u,{target:u.getAttribute("target"),rel:u.getAttribute("rel")}),u.setAttribute("target","_blank"),u.setAttribute("rel","noopener noreferrer"))};t.openInNewTab&&(i(),n.push(()=>{for(const[c,u]of a)u.target===null?c.removeAttribute("target"):c.setAttribute("target",u.target),u.rel===null?c.removeAttribute("rel"):c.setAttribute("rel",u.rel);a.clear()}));let s=()=>{};if(t.keyboardNav&&(e.page==="galleryList"||e.page==="favorites"||e.page==="galleryDetail")){const c=document.createElement("style");c.id=Ip,c.textContent=qp,(document.head??document.documentElement).appendChild(c);let u=[],p=-1;const f=()=>Array.from(document.querySelectorAll(Op)).filter(v=>!!v.querySelector('a[href*="/g/"]'));s=()=>{u=f()},s();const g=()=>{for(const m of u)m.classList.remove(en);const v=document.querySelectorAll(`.${en}`);for(const m of Array.from(v))m.classList.remove(en)},_=v=>{if(u.length===0&&s(),u.length===0)return;g(),p=Math.max(0,Math.min(u.length-1,v));const m=u[p];m&&(m.classList.add(en),m.scrollIntoView({behavior:"smooth",block:"center"}))},b=v=>{if(!(v.ctrlKey||v.metaKey||v.altKey)&&!Bp(v.target)){if(e.page==="galleryList"||e.page==="favorites"){if(v.key==="j"||v.key==="J"){v.preventDefault(),_(p<0?0:p+1);return}if(v.key==="k"||v.key==="K"){v.preventDefault(),_(p<0?0:p-1);return}}if(v.key==="ArrowLeft"){const m=bs("prev");m?.href&&(v.preventDefault(),location.href=m.href)}else if(v.key==="ArrowRight"){const m=bs("next");m?.href&&(v.preventDefault(),location.href=m.href)}}};document.addEventListener("keydown",b),n.push(()=>{document.removeEventListener("keydown",b),g(),c.remove()})}if(t.galleryTagSearch&&e.page==="galleryDetail"){const c=document.getElementById("taglist");if(c){const u=p=>{if(!p.altKey||p.button!==0)return;const g=p.target?.closest("a");if(!g)return;const _=jp(g);_&&(p.preventDefault(),p.stopImmediatePropagation(),location.href=`${location.origin}/?f_search=${encodeURIComponent(_)}`)};c.addEventListener("click",u,!0),n.push(()=>{c.removeEventListener("click",u,!0)})}}if(t.collectDawnReward){const c=Fp();ot(Yt,xs,"")!==c&&(Fe(Yt,xs,c),Ae({method:"GET",url:"https://e-hentai.org/news.php",priority:1}).then(p=>{r||p.status<200||p.status>=300||/eventpane|It is the dawn of a new day|Hath/i.test(p.text)&&X({title:l("enh.dawnCollected"),variant:"success"})}).catch(()=>{}))}const d=()=>{o?.(),i(),s()};return document.addEventListener("ehx:page-appended",d),n.push(()=>{document.removeEventListener("ehx:page-appended",d)}),()=>{r=!0;for(let c=n.length-1;c>=0;c--)try{n[c]?.()}catch{}}}const Wp={id:Yt,name:()=>l("mod.gallery.enhancer.name"),description:()=>l("mod.gallery.enhancer.desc"),sites:["exhentai","ehentai"],pages:"any",defaultEnabled:!0,mount(e){Mt?.();const t=Up(e);Mt=t,e.onCleanup(()=>{t(),Mt===t&&(Mt=null)})},unmount(){Mt?.(),Mt=null}},Qe="search.tagSuggest",co="cache",vs="settings",Kp=1440*60*1e3,Vp=150,ys={showChips:!0,cacheTtlDays:1};function ws(e){return typeof e!="number"||!Number.isFinite(e)?ys.cacheTtlDays:Math.max(1,Math.min(365,Math.round(e)))}function Tn(){const e=ot(Qe,vs,{});return{showChips:typeof e?.showChips=="boolean"?e.showChips:ys.showChips,cacheTtlDays:ws(e?.cacheTtlDays)}}function ks(e){const t=Tn(),n={showChips:typeof e.showChips=="boolean"?e.showChips:t.showChips,cacheTtlDays:e.cacheTtlDays!==void 0?ws(e.cacheTtlDays):t.cacheTtlDays};return Fe(Qe,vs,n),n}function uo(){return Tn().cacheTtlDays*Kp}let Nn=null;function Gp(e){let t=e;if(typeof t=="string")try{t=JSON.parse(t)}catch{return[]}if(!t||typeof t!="object"||!("tags"in t))return[];const n=t.tags;if(!n||typeof n!="object"||Array.isArray(n))return[];const r=[];for(const[o,a]of Object.entries(n)){if(!a||typeof a!="object")continue;const i=a;if(typeof i.tn!="string"||i.tn.length===0)continue;const s=typeof i.ns=="string"?i.ns:"",d={id:o,ns:s,tn:i.tn};typeof i.mid=="number"&&Number.isFinite(i.mid)&&(d.mid=i.mid),typeof i.mns=="string"&&i.mns.length>0&&(d.mns=i.mns),typeof i.mtn=="string"&&i.mtn.length>0&&(d.mtn=i.mtn),r.push(d)}return r}function po(e,t){if(Nn)return Nn;const n=ot(Qe,co,{}),r=new Map;if(n&&typeof n=="object")for(const[o,a]of Object.entries(n))a&&typeof a=="object"&&typeof a.ts=="number"&&Array.isArray(a.items)&&e-a.ts<t&&r.set(o,a);return Ps(r),Nn=r,r}function Ps(e){for(;e.size>Vp;){const t=e.keys().next().value;if(t===void 0)break;e.delete(t)}}function Yp(e){const t={};for(const[n,r]of e.entries())t[n]=r;Fe(Qe,co,t)}function Xp(){Nn=new Map,Fe(Qe,co,{})}function Jp(){const e=Date.now(),t=uo(),n=po(e,t);let r=0;for(const o of n.values())e-o.ts<t&&(r+=1);return r}function Qp(e,t=uo()){const n=e.trim().toLowerCase();if(n.length<2)return!1;const r=Date.now(),a=po(r,t).get(n);return!!(a&&r-a.ts<t)}function Zp(e=xe()){return e==="exhentai"?"https://exhentai.org/api.php":"https://api.e-hentai.org/api.php"}async function eh(e,t){const n=e.trim().toLowerCase();if(n.length<2)return[];const r=t?.ttlMs??uo(),o=Date.now(),a=po(o,r);if(!t?.bypassCache){const c=a.get(n);if(c&&o-c.ts<r)return a.delete(n),a.set(n,c),[...c.items];c&&a.delete(n)}const i=Zp(t?.site),s=await Ae({method:"POST",url:i,headers:{"Content-Type":"application/json"},data:JSON.stringify({method:"tagsuggest",text:n}),kind:"api",priority:9});if(s.status<200||s.status>=300)throw new Error(`Tag suggest request failed with HTTP ${s.status}`);const d=Gp(s.text);return a.delete(n),a.set(n,{ts:o,items:d}),Ps(a),Yp(a),d}const ho="bookmarks",Cs=50;function fo(e){return e.trim().toLowerCase()}function go(e){return e.trim().toLowerCase()}function tn(e,t){return`${fo(e)}:${go(t)}`}function Ln(){const e=ot(Qe,ho,[]);if(!Array.isArray(e))return[];const t=new Set,n=[];for(const r of e){if(!r||typeof r!="object")continue;const o=r;if(typeof o.tn!="string"||o.tn.trim().length===0)continue;const a=typeof o.ns=="string"?fo(o.ns):"",i=go(o.tn),s=tn(a,i);if(!t.has(s)&&(t.add(s),n.push({ns:a,tn:i,addedAt:typeof o.addedAt=="number"?o.addedAt:0}),n.length>=Cs))break}return n}function th(e,t){const n=tn(e,t);return Ln().some(r=>tn(r.ns,r.tn)===n)}function Ss(e,t){const n=fo(e),r=go(t);if(!r)return!1;const o=tn(n,r),a=Ln(),i=a.findIndex(d=>tn(d.ns,d.tn)===o);if(i>=0){const d=[...a.slice(0,i),...a.slice(i+1)];return Fe(Qe,ho,d),!1}const s=[{ns:n,tn:r,addedAt:Date.now()},...a].slice(0,Cs);return Fe(Qe,ho,s),!0}function nh(){const e=Ln().map(({ns:t,tn:n})=>({ns:t,tn:n}));return JSON.stringify(e,null,2)}const rh={a:"artist",c:"character",co:"cosplayer",f:"female",g:"group",l:"language",m:"male",x:"mixed",mix:"mixed",o:"other",p:"parody",r:"reclass",t:"temp",mis:"temp"},oh=new Set(["artist","character","cosplayer","female","group","language","male","mixed","other","parody","reclass","temp"]),ah={tg:"tag",wk:"weak",tt:"title",ti:"title",up:"uploader",upd:"uploaduid",gd:"gid",cm:"comment",fv:"favnote",fav:"favnote"},ih=new Set(["tag","weak","title","uploader","uploaduid","gid","comment","favnote"]);function sh(e){const t=e.toLowerCase(),n=rh[t];return n||(oh.has(t)?t:null)}function lh(e){const t=e.toLowerCase(),n=ah[t];return n||(ih.has(t)?t:null)}function Es(e){const t=e.trim().toLowerCase();return t===""||t==="tag"||t==="weak"}function ch(e){return e===""?"-":e==="-"?"~":""}function dh(e){let t=e,n=!1;return t.endsWith("$")&&(n=!0,t=t.slice(0,-1)),t.startsWith('"')&&(t=t.slice(1)),t.endsWith('"')&&(t=t.slice(0,-1)),t.endsWith("$")&&(n=!0,t=t.slice(0,-1)),{term:t,exact:n}}function $s(e){const t=[],n=e.length;let r=0;for(;r<n;){for(;r<n&&/\s/.test(e.charAt(r));)r+=1;if(r>=n)break;const o=r;let a=!1;for(;r<n;){const i=e.charAt(r);if(i==='"')a=!a,r+=1;else{if(!a&&/\s/.test(i))break;r+=1}}t.push({start:o,end:r})}return t}function As(e){let t="",n=e;n.startsWith("-")?(t="-",n=n.slice(1)):n.startsWith("~")&&(t="~",n=n.slice(1));let r="",o=n.indexOf(":"),a=n.indexOf('"');if(o>0&&(a===-1||o<a)){const c=n.slice(0,o),u=lh(c);u&&(r=u,n=n.slice(o+1))}let i="";if(Es(r)&&(o=n.indexOf(":"),a=n.indexOf('"'),o>0&&(a===-1||o<a))){const c=n.slice(0,o),u=sh(c);u&&(i=u,n=n.slice(o+1))}const{term:s,exact:d}=dh(n);return{raw:e,operator:t,qualifier:r,namespace:i,term:s,exact:d}}function _o(e,t){const n=Math.max(0,Math.min(t,e.length)),o=$s(e).find(d=>n>=d.start&&n<=d.end)??null;if(!o)return{start:n,end:n,raw:"",operator:"",qualifier:"",query:"",namespace:"",term:"",shouldAutocomplete:!0};const a=As(e.slice(o.start,o.end)),i=Es(a.qualifier),s=a.namespace?`${a.namespace}:${a.term}`:a.term;return{start:o.start,end:o.end,raw:a.raw,operator:a.operator,qualifier:a.qualifier,query:s,namespace:a.namespace,term:a.term,shouldAutocomplete:i}}function uh(e){return $s(e).map(t=>As(e.slice(t.start,t.end)))}function ph(e){const t=e.qualifier?`${e.qualifier}:`:"",n=e.namespace?`${e.namespace}:`:"",r=e.exact?"$":"",a=/\s/.test(e.term)?`"${e.term}${r}"`:`${e.term}${r}`;return`${e.operator}${t}${n}${a}`}function hh(e){return e.map(ph).filter(Boolean).join(" ")}function fh(e,t,n="",r=""){const o=r.trim(),a=e.trim(),i=t.trim(),s=o?`${o}:`:"",d=a?`${a}:`:"",c=i.includes(" ")?`"${i}$"`:`${i}$`;return`${n}${s}${d}${c}`}function gh(e,t,n,r){const o=Math.max(0,Math.min(t,e.length)),a=Math.max(o,Math.min(n,e.length)),i=e.slice(0,o),s=e.slice(a),d=i.length>0&&!/\s$/.test(i),c=s.length>0&&/^\s/.test(s),u=d?`${i} `:i,p=c?s:` ${s}`,f=`${u}${r}${p}`,g=u.length+r.length+1;return{value:f,cursor:Math.min(g,f.length)}}const _h=300,mh=150,Ts=320,xh=180,Mn=4,nn=8,bh="ehx-tagsuggest",vh=`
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

.__P__-ts-chips {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: center;
  gap: 5px;
  margin: 6px auto 2px;
  padding: 2px 4px;
  max-width: 720px;
}

.__P__-ts-chips[hidden] {
  display: none;
}

.__P__-ts-chip--female {
  border-color: rgba(244, 114, 182, 0.35);
}

.__P__-ts-chip--male {
  border-color: rgba(96, 165, 250, 0.35);
}

.__P__-ts-chip--artist,
.__P__-ts-chip--group {
  border-color: rgba(251, 191, 36, 0.35);
}

.__P__-ts-chip--parody,
.__P__-ts-chip--character {
  border-color: rgba(167, 139, 250, 0.35);
}

.__P__-ts-chip--language {
  border-color: rgba(52, 211, 153, 0.35);
}

.__P__-ts-chip--mixed {
  border-color: rgba(251, 146, 60, 0.35);
}
`;function yh(e){return at("svg",{width:14,height:14,viewBox:"0 0 24 24",fill:e?"currentColor":"none",stroke:"currentColor","stroke-width":2,"stroke-linecap":"round","stroke-linejoin":"round","aria-hidden":"true"},[at("polygon",{points:"12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"})])}function mo(e,t){e.classList.toggle("ehx-ts-star--saved",t);const n=l(t?"ts.unpin":"ts.pin");e.title=n,e.setAttribute("aria-label",n),e.setAttribute("aria-pressed",String(t)),e.textContent="",e.appendChild(yh(t))}function wh(e,t){const n=t.trim().toLowerCase();if(!n)return[document.createTextNode(e)];const r=e.toLowerCase().indexOf(n);if(r===-1)return[document.createTextNode(e)];const o=[];return r>0&&o.push(document.createTextNode(e.slice(0,r))),o.push(h("mark",{className:"ehx-ts-match"},[e.slice(r,r+n.length)])),r+n.length<e.length&&o.push(document.createTextNode(e.slice(r+n.length))),o}function Rn(e,t,n){n===null?e.removeAttribute(t):e.setAttribute(t,n)}let Ze=null,In=null;function kh(){In?.()}function Ph(e,t){ht({mode:"adopted"}),ke(bh,vh);const n=$e(),r=h("div",{className:"ehx-ts-menu",hidden:!0});r.setAttribute("role","listbox"),n.appendChild(r);const o=zt([],{theme:"dark",className:"ehx-ts-chips"});o.hidden=!0,(e.parentElement&&e.parentElement.tagName==="DIV"&&e.parentElement.parentElement?e.parentElement:e).insertAdjacentElement("afterend",o);const i=e.getAttribute("autocomplete"),s=e.getAttribute("role"),d=e.getAttribute("aria-autocomplete"),c=e.getAttribute("aria-expanded");e.setAttribute("autocomplete","off"),e.setAttribute("role","combobox"),e.setAttribute("aria-autocomplete","list"),e.setAttribute("aria-expanded","false");let u=!1,p=!1,f="bookmarks",g=[],_=-1,b=null,v="",m=null,L=null,P=null,S=0;function y(){m!==null&&(window.clearTimeout(m),m=null)}function A(){L!==null&&(window.clearTimeout(L),L=null)}function C(){P!==null&&(window.clearTimeout(P),P=null)}function I(w){const $=hh(w);p=!0;try{e.value=$,e.dispatchEvent(new Event("input",{bubbles:!0}))}finally{p=!1}R()}function R(){if(!Tn().showChips){o.hidden=!0,o.textContent="";return}const w=uh(e.value);if(w.length===0){o.hidden=!0,o.textContent="";return}o.textContent="",o.hidden=!1,w.forEach(($,B)=>{const ne=`${$.operator}${$.qualifier?`${$.qualifier}:`:""}${$.namespace?`${$.namespace}:`:""}`,Y=$.term||$.raw,Q=$.operator==="-"?"destructive":$.operator==="~"?"warning":"secondary",ce=$.operator===""&&$.namespace?`ehx-ts-chip--${$.namespace}`:void 0,we=()=>{const me=w.filter((rt,Ee)=>Ee!==B);I(me)},Se=cd({prefix:$.term?ne:void 0,label:Y,variant:Q,title:l("ts.chipHint"),className:ce,onClick:me=>{me.preventDefault();const rt=w.map((Ee,Do)=>Do===B?{...Ee,operator:ch(Ee.operator)}:Ee);I(rt)},onRemove:me=>{me.preventDefault(),we()}});Se.addEventListener("auxclick",me=>{me.button===1&&(me.preventDefault(),we())}),Se.addEventListener("mousedown",me=>{me.button===1&&me.preventDefault()}),o.appendChild(Se)})}In=R;function V(){const w=e.getBoundingClientRect(),$=window.innerWidth,B=window.innerHeight,ne=Math.min(Math.max(w.width,280),Math.min(520,$-nn*2)),Y=Math.max(nn,Math.min(w.left,$-ne-nn)),Q=Math.max(0,B-w.bottom-Mn-nn),ce=Math.max(0,w.top-Mn-nn),we=Q<xh&&ce>Q;if(r.style.left=`${Math.round(Y)}px`,r.style.width=`${Math.round(ne)}px`,we){const Se=Math.max(80,Math.min(Ts,ce));r.style.maxHeight=`${Math.round(Se)}px`,r.style.top="",r.style.bottom=`${Math.round(B-w.top+Mn)}px`}else{const Se=Math.max(80,Math.min(Ts,Q));r.style.maxHeight=`${Math.round(Se)}px`,r.style.bottom="",r.style.top=`${Math.round(w.bottom+Mn)}px`}}function O(){const w=u;u=!0,r.hidden=!1,e.setAttribute("aria-expanded","true"),w||Lr("tag-suggest"),V()}function M(){A(),u=!1,_=-1,r.hidden=!0,e.setAttribute("aria-expanded","false")}const q=Nr("tag-suggest",M);function K(w){const $=e.selectionStart??e.value.length,B=b??_o(e.value,$),ne=w.mtn?w.mns??w.ns:w.ns,Y=w.mtn??w.tn,Q=fh(ne,Y,B.operator,B.qualifier),ce=gh(e.value,B.start,B.end,Q);p=!0;try{e.value=ce.value,e.focus(),e.setSelectionRange(ce.cursor,ce.cursor),e.dispatchEvent(new Event("input",{bubbles:!0}))}finally{p=!1}R(),M()}function z(w,$=!1){A();const B=++S;v=w,!$&&Qp(w)||(L=window.setTimeout(()=>{L=null,B===S&&document.activeElement===e&&(f="loading",g=[],_=-1,J())},mh)),eh(w,{site:t.site,bypassCache:$}).then(Y=>{A(),B===S&&document.activeElement===e&&(Y.length===0?(f="empty",g=[],_=-1):(f="suggestions",g=Y.map(Q=>({ns:Q.ns,tn:Q.tn,mns:Q.mns,mtn:Q.mtn})),_=0),J())}).catch(()=>{A(),B===S&&document.activeElement===e&&(f="error",g=[],_=-1,J())})}function J(){const w=r.scrollTop;if(r.textContent="",f==="loading"){r.appendChild(h("div",{className:"ehx-ts-empty"},[l("ts.loading")])),O();return}if(f==="empty"){r.appendChild(h("div",{className:"ehx-ts-empty"},[l("ts.empty")])),O();return}if(f==="error"){const Y=h("button",{type:"button",className:"ehx-ts-retry",onClick:Q=>{Q.preventDefault(),Q.stopPropagation(),e.focus(),v.trim().length>=2&&z(v,!0)}},[l("common.retry")]);r.appendChild(h("div",{className:"ehx-ts-error"},[h("span",{},[l("ts.error")]),Y])),O();return}if(g.length===0){M();return}const $=l(f==="bookmarks"?"ts.bookmarks":"ts.tags");r.appendChild(h("div",{className:"ehx-ts-header"},[h("span",{},[$]),h("span",{},[String(g.length)])]));const B=h("div",{className:"ehx-ts-list"}),ne=f==="suggestions"?b?.term??"":"";g.forEach((Y,Q)=>{const ce=th(Y.ns,Y.tn),we=Y.ns?`ehx-ts-badge ehx-ts-badge--${Y.ns}`:"ehx-ts-badge",Se=h("button",{type:"button",className:"ehx-ts-star",onClick:Ee=>{Ee.preventDefault(),Ee.stopPropagation();const Do=Ss(Y.ns,Y.tn);f==="bookmarks"?G():mo(Se,Do),e.focus()}});mo(Se,ce);const me=Y.mtn?`→ ${Y.mns?`${Y.mns}:`:""}${Y.mtn}`:null,rt=h("div",{className:Q===_?"ehx-ts-row ehx-ts-row--active":"ehx-ts-row",onMouseenter:()=>{_!==Q&&(_=Q,he())},onClick:Ee=>{Ee.preventDefault(),K(Y)}},[Y.ns?h("span",{className:we},[Y.ns]):null,h("div",{className:"ehx-ts-main"},[h("span",{className:"ehx-ts-name"},wh(Y.tn,ne)),me?h("span",{className:"ehx-ts-alias"},[me]):null]),Se]);rt.setAttribute("role","option"),rt.setAttribute("aria-selected",String(Q===_)),B.appendChild(rt)}),r.appendChild(B),O(),r.scrollTop=w}function he(){r.querySelectorAll(".ehx-ts-row").forEach(($,B)=>{const ne=B===_;$.classList.toggle("ehx-ts-row--active",ne),$.setAttribute("aria-selected",String(ne)),ne&&$ instanceof HTMLElement&&$.scrollIntoView({block:"nearest"})})}function G(){A();const w=Ln();if(w.length===0){g=[],M();return}f="bookmarks",g=w.map($=>({ns:$.ns,tn:$.tn})),_=-1,J()}function oe(){y(),A();const w=e.selectionStart??e.value.length,$=_o(e.value,w);if(b=$,!$.shouldAutocomplete){S+=1,g=[],M();return}if($.query.trim().length===0){S+=1,G();return}if($.query.trim().length<2){S+=1,g=[],M();return}const B=$.query;m=window.setTimeout(()=>{m=null,z(B)},_h)}function ie(){const w=e.selectionStart??e.value.length;if(b=_o(e.value,w),!b.shouldAutocomplete){M();return}b.query.trim().length===0?G():b.query.trim().length>=2&&oe()}function fe(){R(),!p&&oe()}function E(){R()}function W(){C(),P=window.setTimeout(()=>{P=null,R()},0)}function N(){M()}function k(w){w.preventDefault()}function H(w){if(u){if(w.key==="Escape"){w.preventDefault(),M();return}if(g.length!==0){if(w.altKey&&!w.ctrlKey&&!w.metaKey&&(w.key.toLowerCase()==="b"||w.code==="KeyB")&&_>=0){const $=g[_];if($){w.preventDefault();const B=Ss($.ns,$.tn),ne=$.ns?`${$.ns}:${$.tn}`:$.tn;if(f==="bookmarks")G();else{const Q=r.querySelectorAll(".ehx-ts-row")[_]?.querySelector(".ehx-ts-star");Q&&mo(Q,B)}X({title:l(B?"ts.pin":"ts.unpin"),description:ne,variant:B?"success":"default",duration:2200})}return}if(w.key==="ArrowDown"){w.preventDefault(),_=(_+1)%g.length,he();return}if(w.key==="ArrowUp"){w.preventDefault(),_=_<=0?g.length-1:_-1,he();return}if(w.key==="Tab"&&!w.shiftKey){const $=g[_>=0?_:0];$&&(w.preventDefault(),K($));return}if(w.key==="Enter"&&_>=0){const $=g[_];$&&(w.preventDefault(),K($))}}}}function j(w){if(!u)return;const $=w.composedPath();$.includes(e)||$.includes(r)||M()}function U(){u&&V()}const D=Bt(()=>{u&&J(),R()});return r.addEventListener("mousedown",k),e.addEventListener("focus",ie),e.addEventListener("input",fe),e.addEventListener("change",E),e.addEventListener("paste",W),e.addEventListener("blur",N),e.addEventListener("keydown",H),document.addEventListener("mousedown",j,!0),window.addEventListener("resize",U,{passive:!0}),window.addEventListener("scroll",U,{passive:!0,capture:!0}),R(),()=>{y(),A(),C(),S+=1,D(),q(),In===R&&(In=null),r.removeEventListener("mousedown",k),e.removeEventListener("focus",ie),e.removeEventListener("input",fe),e.removeEventListener("change",E),e.removeEventListener("paste",W),e.removeEventListener("blur",N),e.removeEventListener("keydown",H),document.removeEventListener("mousedown",j,!0),window.removeEventListener("resize",U),window.removeEventListener("scroll",U,!0),Rn(e,"autocomplete",i),Rn(e,"role",s),Rn(e,"aria-autocomplete",d),Rn(e,"aria-expanded",c),r.remove(),o.remove()}}const Ch={id:Qe,name:()=>l("mod.search.tagSuggest.name"),description:()=>l("mod.search.tagSuggest.desc"),sites:["exhentai","ehentai"],pages:["galleryList","favorites"],defaultEnabled:!0,mount(e){Ze&&(Ze(),Ze=null);const t=document.querySelector('input[name="f_search"]');if(!t)return;const n=Ph(t,e);Ze=n,e.onCleanup(()=>{Ze===n&&(Ze=null),n()})},unmount(){Ze&&(Ze(),Ze=null)}},rn="gallery.tracker",Ns=["visited","hidden","downloaded"],Sh=/^(\d+)\.([a-f0-9]+)$/i,xo=/\/(?:g|mpv)\/(\d+)\/([a-f0-9]+)/gi,Ls=/(\d+)\.([a-f0-9]+)(?::(\d+))?/gi,Dn={};let Ms=!1;function Eh(){Ms||(Ms=!0,dl((e,t)=>{const n=`mod.${rn}.`;if(!e.startsWith(n))return;const r=e.slice(n.length);Ns.includes(r)&&(Dn[r]=bo(t))}))}function Rs(e){const t=e.trim(),n=Sh.exec(t);if(!n||!n[1]||!n[2])return null;const r=Number.parseInt(n[1],10);if(!Number.isFinite(r)||r<=0)return null;const o=n[2].toLowerCase();return{gid:r,token:o,key:`${r}.${o}`}}function et(e){return Rs(e)?.key??null}function $h(e){if(typeof e=="number")return!Number.isFinite(e)||e<0?null:{ts:Math.floor(e)};if(!e||typeof e!="object"||Array.isArray(e))return null;const t=e,r={ts:typeof t.ts=="number"&&Number.isFinite(t.ts)&&t.ts>=0?Math.floor(t.ts):0};return typeof t.lastPage=="number"&&Number.isFinite(t.lastPage)&&t.lastPage>0&&(r.lastPage=Math.floor(t.lastPage)),typeof t.totalPages=="number"&&Number.isFinite(t.totalPages)&&t.totalPages>0&&(r.totalPages=Math.floor(t.totalPages)),r}function bo(e){const t={};if(!e||typeof e!="object"||Array.isArray(e))return t;for(const[n,r]of Object.entries(e)){const o=et(n);if(!o)continue;const a=$h(r);a&&(t[o]=a)}return t}function ve(e){Eh();const t=Dn[e];if(t)return t;const n=ot(rn,e,{}),r=bo(n);return Dn[e]=r,r}function ct(e,t){Dn[e]=t,Fe(rn,e,t)}function vo(e,t){const n=et(e);if(!n)return null;const r=ve("visited"),o=r[n],a={ts:Date.now()},i=o?.lastPage,s=o?.totalPages;return typeof i=="number"&&Number.isFinite(i)&&i>0&&(a.lastPage=Math.floor(i)),typeof s=="number"&&Number.isFinite(s)&&s>0&&(a.totalPages=Math.floor(s)),r[n]=a,ct("visited",r),{...a}}function Is(e){const t=et(e);return t?t in ve("visited"):!1}function Ah(e){const t=et(e);if(!t)return null;const n=ve("visited")[t];return n?{...n}:null}function Th(e){const t=et(e);if(!t)return!1;const n=ve("hidden");return t in n?(delete n[t],ct("hidden",n),!1):(n[t]={ts:Date.now()},ct("hidden",n),!0)}function yo(e){const t=et(e);return t?t in ve("hidden"):!1}function Ds(e){const t=et(e);if(!t)return null;const n=ve("downloaded"),r={ts:Date.now()};return n[t]=r,ct("downloaded",n),{...r}}function Nh(e){const t=et(e);return t?t in ve("downloaded"):!1}function Lh(e,t){const n=et(t);if(!n)return!1;const r=ve(e);return n in r?(delete r[n],ct(e,r),!0):!1}function dt(e){return Object.keys(ve(e)).length}function zs(e){const t=ve(e);return Object.entries(t).map(([n,r])=>({key:n,record:{...r}})).sort((n,r)=>r.record.ts-n.record.ts||n.key.localeCompare(r.key))}function Mh(e){ct(e,{})}function Os(e,t){if(!Number.isFinite(e)||e<=0)return"";const n=Math.max(0,Date.now()-e),r=Math.floor(n/1e3);if(r<60)return t==="ru"?"только что":"just now";const o=Math.floor(r/60);if(o<60)return t==="ru"?`${o}м назад`:`${o}m ago`;const a=Math.floor(o/60);if(a<24)return t==="ru"?`${a}ч назад`:`${a}h ago`;const i=Math.floor(a/24);if(i<30)return t==="ru"?`${i}д назад`:`${i}d ago`;const s=Math.floor(i/30);if(s<12)return t==="ru"?`${s}мес назад`:`${s}mo ago`;const d=Math.floor(i/365);return t==="ru"?`${d}г назад`:`${d}y ago`}function Rh(e){return zs(e).map(({key:t,record:n})=>`${t}:${n.ts};`).join("")}function Ih(e,t){if(typeof t!="string"||!t.trim())return 0;const n=ve(e),r=Date.now();let o=0,a=!1;const i=(u,p,f)=>{const g=Number.parseInt(u,10);if(!Number.isFinite(g)||g<=0)return;const _=`${g}.${p.toLowerCase()}`,b=typeof f=="number"&&Number.isFinite(f)&&f>0?Math.floor(f):r,v=n[_];v?b>v.ts&&f!==void 0&&(v.ts=b,a=!0):(n[_]={ts:b},o+=1,a=!0)};xo.lastIndex=0;let s;for(;(s=xo.exec(t))!==null;)s[1]&&s[2]&&i(s[1],s[2]);const d=t.replace(xo," ");Ls.lastIndex=0;let c;for(;(c=Ls.exec(d))!==null;){const u=c[1],p=c[2],f=c[3];if(!u||!p)continue;const g=f?Number.parseInt(f,10):void 0;i(u,p,g)}return a&&ct(e,n),o}function Dh(){return JSON.stringify({version:1,visited:ve("visited"),hidden:ve("hidden"),downloaded:ve("downloaded")},null,2)}function Hs(e){const t={visited:0,hidden:0,downloaded:0};if(typeof e!="string"||!e.trim())return t;let n;try{n=JSON.parse(e)}catch{return t}if(!n||typeof n!="object"||Array.isArray(n))return t;const r=n;for(const o of Ns){const a=bo(r[o]),i=Object.entries(a);if(i.length===0)continue;const s=ve(o);let d=!1;for(const[c,u]of i){const p=s[c];if(!p)s[c]=u,t[o]+=1,d=!0;else{let f=!1;u.ts>p.ts&&(p.ts=u.ts,f=!0),u.lastPage!==void 0&&(p.lastPage===void 0||u.lastPage>p.lastPage)&&(p.lastPage=u.lastPage,f=!0),u.totalPages!==void 0&&p.totalPages===void 0&&(p.totalPages=u.totalPages,f=!0),f&&(d=!0)}}d&&ct(o,s)}return t}const qs="settings",qe={softHide:!0,hideVisited:!1,showHidden:!1,filtersEnabled:!0,minPages:0,minRating:0,titleRegex:"",uploaderRegex:"",tagRegex:"",tagPreviewOnHover:!0,showRelativeTime:!0};function Bs(e){const t=e&&typeof e=="object"?e:{},n=typeof t.minPages=="number"&&Number.isFinite(t.minPages)?Math.max(0,Math.floor(t.minPages)):qe.minPages,r=typeof t.minRating=="number"&&Number.isFinite(t.minRating)?Math.max(0,Math.min(5,t.minRating)):qe.minRating;return{softHide:typeof t.softHide=="boolean"?t.softHide:qe.softHide,hideVisited:typeof t.hideVisited=="boolean"?t.hideVisited:qe.hideVisited,showHidden:typeof t.showHidden=="boolean"?t.showHidden:qe.showHidden,filtersEnabled:typeof t.filtersEnabled=="boolean"?t.filtersEnabled:qe.filtersEnabled,minPages:n,minRating:r,titleRegex:typeof t.titleRegex=="string"?t.titleRegex:qe.titleRegex,uploaderRegex:typeof t.uploaderRegex=="string"?t.uploaderRegex:qe.uploaderRegex,tagRegex:typeof t.tagRegex=="string"?t.tagRegex:qe.tagRegex,tagPreviewOnHover:typeof t.tagPreviewOnHover=="boolean"?t.tagPreviewOnHover:qe.tagPreviewOnHover,showRelativeTime:typeof t.showRelativeTime=="boolean"?t.showRelativeTime:qe.showRelativeTime}}function Le(){const e=ot(rn,qs,{});return Bs(e)}function Me(e){const t=Bs({...Le(),...e});return Fe(rn,qs,t),t}function zh(e){if(typeof e!="string"||!e)return[];const t=[];for(const n of e.split(/\r?\n/)){const r=n.trim();if(!(!r||r.startsWith("#")))try{t.push(new RegExp(r,"i"))}catch{}}return t}const zn=new Map,Oh=32;function wo(e){if(!e)return[];const t=zn.get(e);if(t)return t;const n=zh(e);return zn.size>=Oh&&zn.clear(),zn.set(e,n),n}function Hh(e,t){if(e.isHidden&&!t.showHidden)return"hidden";if(e.isVisited&&t.hideVisited)return"visited";if(!t.filtersEnabled)return null;if(t.minPages>0&&e.pages>0&&e.pages<t.minPages)return"pages";if(t.minRating>0&&e.rating!==null&&e.rating<t.minRating)return"rating";if(wo(t.titleRegex).some(a=>a.test(e.title)))return"title";if(wo(t.uploaderRegex).some(a=>a.test(e.uploader)))return"uploader";const o=wo(t.tagRegex);return o.length>0&&e.tags.some(a=>o.some(i=>i.test(a)))?"tag":null}const qh="ehx-tracker-history",ko=25,Bh=3e3,Fh=`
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
`,On={visited:()=>l("tracker.visited"),hidden:()=>l("tracker.hidden"),downloaded:()=>l("tracker.downloaded")};function Po(){window.dispatchEvent(new CustomEvent("ehx:tracker-changed"))}function Fs(e,t){const n=[],r=Os(e.ts,wr());return r&&n.push(r),e.lastPage!==void 0&&n.push(e.totalPages!==void 0?`${e.lastPage}/${e.totalPages}`:`p.${e.lastPage}`),t&&(t.category&&n.push(t.category),t.filecount&&n.push(`${t.filecount}p`),t.rating&&n.push(`${t.rating}`),t.uploader&&n.push(t.uploader)),n.join(" | ")}let Rt=null;function js(e="visited"){ht({mode:"adopted"}),ke(qh,Fh),Rt?.isOpen()&&Rt.close();const t={visited:0,hidden:0,downloaded:0},n={visited:0,hidden:0,downloaded:0},r={},o={};let a=null;const i=()=>{for(const u of["visited","hidden","downloaded"]){const p=r[u];p!==void 0&&(window.clearTimeout(p),delete r[u])}},s=()=>{if(!a)return;const u=a.querySelectorAll('[role="tab"]');["visited","hidden","downloaded"].forEach((f,g)=>{const _=u[g];_&&(_.textContent=`${On[f]()} (${dt(f)})`)})},d=u=>{const p=h("div",{className:"ehx-trh-panel"}),f=h("span",{className:"ehx-trh-count"}),g=h("div",{className:"ehx-trh-list"}),_=h("div",{className:"ehx-trh-pager"}),b=ft({rows:4,placeholder:"gid.token:ts; | /g/12345/abcdef/ | JSON"}),v=h("div",{className:"ehx-trh-import-box",hidden:!0},[b,h("div",{className:"ehx-trh-import-actions"},[F({label:l("common.close"),variant:"ghost",size:"sm",onClick:()=>{v.hidden=!0}}),F({label:l("tracker.import"),size:"sm",onClick:()=>{const y=b.value.trim();if(!y)return;let A=0;if(y.startsWith("{")){const C=Hs(y);A=C.visited+C.hidden+C.downloaded}else A=Ih(u,y);X({title:`${l("tracker.imported")}: ${A}`,variant:A>0?"success":"warning"}),b.value="",v.hidden=!0,s(),S(),Po()}})])]);let m=!1;const L=F({label:l("tracker.clear"),variant:"outline",size:"sm",onClick:()=>{if(!m){m=!0,L.textContent=`${l("tracker.clear")}?`,L.classList.add("ehx-ui-btn--destructive"),L.classList.remove("ehx-ui-btn--outline");const A=r[u];A!==void 0&&window.clearTimeout(A),r[u]=window.setTimeout(()=>{m=!1,delete r[u],L.textContent=l("tracker.clear"),L.classList.remove("ehx-ui-btn--destructive"),L.classList.add("ehx-ui-btn--outline")},Bh);return}const y=r[u];y!==void 0&&(window.clearTimeout(y),delete r[u]),m=!1,L.textContent=l("tracker.clear"),L.classList.remove("ehx-ui-btn--destructive"),L.classList.add("ehx-ui-btn--outline"),Mh(u),t[u]=0,X({title:l("tracker.cleared"),variant:"success"}),s(),S(),Po()}}),P=h("div",{className:"ehx-trh-toolbar"},[F({label:l("tracker.export"),variant:"outline",size:"sm",onClick:()=>{const y=Rh(u);pt(y)?X({title:l("common.copied"),variant:"success"}):(b.value=y,v.hidden=!1,b.focus(),b.select())}}),F({label:l("tracker.import"),variant:"outline",size:"sm",onClick:()=>{v.hidden=!v.hidden,v.hidden||b.focus()}}),L,f]),S=()=>{const y=++n[u],A=zs(u),C=A.length,I=Math.max(1,Math.ceil(C/ko));t[u]>=I&&(t[u]=I-1);const R=t[u];if(f.textContent=String(C),g.replaceChildren(),_.replaceChildren(),C===0){g.appendChild(Gc({title:l("tracker.emptyTitle"),description:l("tracker.noRecords")}));return}const V=A.slice(R*ko,(R+1)*ko),O=new Map,M=[];for(const{key:q,record:K}of V){const z=Rs(q);if(!z)continue;const J=ds(z.gid,z.token),he=h("img",{className:"ehx-trh-thumb",alt:"",loading:"lazy"});J?.thumb&&(he.src=J.thumb);const G=h("a",{className:"ehx-trh-title",href:`${location.origin}/g/${z.gid}/${z.token}/`,target:"_blank",rel:"noopener noreferrer",textContent:J?.title||q});J?.title_jpn&&(G.title=J.title_jpn);const oe=h("div",{className:"ehx-trh-meta",textContent:Fs(K,J)}),ie=F({label:l("tracker.delete"),variant:"ghost",size:"sm",onClick:()=>{Lh(u,q),s(),S(),Po()}}),fe=h("div",{className:"ehx-trh-row"},[he,h("div",{className:"ehx-trh-info"},[G,oe]),ie]);g.appendChild(fe),O.set(q,{thumb:he,title:G,meta:oe,record:K}),J||M.push({gid:z.gid,token:z.token})}I>1&&_.append(F({label:l("ap.prev"),variant:"outline",size:"sm",disabled:R===0,onClick:()=>{t[u]=Math.max(0,R-1),S()}}),h("span",{textContent:`${R+1} / ${I}`}),F({label:l("ap.next"),variant:"outline",size:"sm",disabled:R>=I-1,onClick:()=>{t[u]=Math.min(I-1,R+1),S()}})),M.length>0&&$n(M).then(q=>{if(y===n[u]&&Rt?.isOpen())for(const[K,z]of q){const J=O.get(K);J&&(z.thumb&&(J.thumb.src=z.thumb),z.title&&(J.title.textContent=z.title),z.title_jpn&&(J.title.title=z.title_jpn),J.meta.textContent=Fs(J.record,z))}}).catch(()=>{})};return o[u]=S,p.append(P,v,g,_),S(),p};a=Da({value:e,ariaLabel:l("tracker.history"),items:[{value:"visited",label:`${On.visited()} (${dt("visited")})`,content:()=>d("visited")},{value:"hidden",label:`${On.hidden()} (${dt("hidden")})`,content:()=>d("hidden")},{value:"downloaded",label:`${On.downloaded()} (${dt("downloaded")})`,content:()=>d("downloaded")}],onChange:u=>{o[u]?.()}});const c=Ht({title:l("tracker.history"),size:"lg",content:[a],onClose:()=>{i(),Rt===c&&(Rt=null)}});Rt=c,c.open()}const jh="ehx-tracker-kit",Us="ehx-tracker-page-styles",Uh=180,Wh=450,Kh=5,Vh=1800,Hn=12,Gh=`
.__P__-tr-bar {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 8px;
  margin: 8px auto;
  padding: 6px 10px;
  width: 100%;
  max-width: 1220px;
  border-radius: var(--__P__-radius);
  border: 1px solid var(--__P__-border);
  background: var(--__P__-card);
  color: var(--__P__-card-foreground);
  font-family: var(--__P__-font);
  font-size: 12px;
  box-sizing: border-box;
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
`,Yh=`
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
  align-items: center;
  gap: 4px;
  margin-left: 6px;
  margin-top: 2px;
  vertical-align: middle;
  font-family: system-ui, -apple-system, sans-serif;
  font-size: 10px;
  line-height: 1;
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
`,Xh=/(\d+)\s*pages?/i;function Co(e){const t=He(e);if(t)return t.key;try{const n=new URL(e,location.origin),r=n.searchParams.get("gid"),o=n.searchParams.get("t")??n.searchParams.get("token");if(r&&o){const a=Number.parseInt(r,10);if(Number.isFinite(a)&&a>0&&/^[a-f0-9]+$/i.test(o))return`${a}.${o.toLowerCase()}`}}catch{}return null}function So(e=document){const t=[],n=e.querySelectorAll(".itg");for(const r of n)if(r.matches("div.itg.gld"))for(const o of r.querySelectorAll(":scope > div.gl1t"))t.push(o);else if(r.matches("table.itg.gltm")||r.matches("table.itg.gltc")||r.matches("table.itg.glte"))for(const o of r.querySelectorAll("tr"))o.querySelector("th")||t.push(o);return t}function qn(e){return e.querySelector('.glname a[href*="/g/"]')??e.querySelector('.gl3m a[href*="/g/"]')??e.querySelector('.gl3e a[href*="/g/"]')??e.querySelector('a[href*="/g/"]')}function Jh(e,t){return e.querySelector(".gl4t")??e.querySelector(".gl5t")??e.querySelector(".glname")??e.querySelector(".gl3m")??e.querySelector(".gl3e > div")??e.querySelector(".gl2e")??t.parentElement??e}function Qh(e,t){const r=(e.querySelector(".glink")?.textContent??qn(e)?.textContent??"").trim(),a=(e.querySelector('.gl4m a, .gl5c a, .gl4c a, .gl3e a[href*="/uploader/"], a[href*="/uploader/"]')?.textContent??"").trim(),i=[],s=e.querySelectorAll(".gt, .gtl, .gtw");for(const f of s){const g=f.getAttribute("title");g&&g.includes(":")?i.push(g.trim()):f.textContent&&i.push(f.textContent.trim())}let d=0;const c=e.querySelectorAll(".gl3t, .gl5t, .gl4c, .gl5e, .gl3e, .gl4m, td");for(const f of c){const g=Xh.exec(f.textContent??"");if(g&&g[1]){const _=Number.parseInt(g[1],10);if(Number.isFinite(_)&&_>0){d=_;break}}}const u=e.querySelector(".ir"),p=u?cs(u.style.backgroundPosition||""):null;return{key:t,title:r,uploader:a,tags:i,pages:d,rating:p,isVisited:Is(t),isHidden:yo(t)}}function Zh(e){const t=new Map;for(const n of e){const r=n.indexOf(":"),o=r>=0?n.slice(0,r):"misc",a=r>=0?n.slice(r+1):n;let i=t.get(o);i||(i=[],t.set(o,i)),i.push(a)}return Array.from(t.entries())}let tt=null,Eo=null;function We(){Eo?.()}function ef(){ht({mode:"adopted"}),ke(jh,Gh);let e=document.getElementById(Us);e||(e=h("style",{id:Us,textContent:Yh}),(document.head??document.documentElement).appendChild(e));const t=document.querySelector(".itg"),n=h("strong",{textContent:String(dt("visited"))}),r=h("strong",{textContent:String(dt("hidden"))}),o=h("strong",{textContent:"0"});let a=0,i=!1,s=null,d=null,c=null,u=null,p=0,f=0,g=0;const _=new Set,b=F({label:"",size:"sm",variant:"outline",onClick:()=>{const E=Le();Me({hideVisited:!E.hideVisited}),R()}}),v=F({label:"",size:"sm",variant:"outline",onClick:()=>{const E=Le();Me({showHidden:!E.showHidden}),R()}}),m=F({label:"",size:"sm",variant:"outline",onClick:()=>{const E=Le();Me({filtersEnabled:!E.filtersEnabled}),R()}}),L=F({label:l("tracker.history"),size:"sm",variant:"outline",onClick:()=>js("visited")}),P=F({label:l("tracker.batchOpen"),size:"sm",variant:"secondary",onClick:()=>V()}),S=zt([h("div",{className:"ehx-tr-stats"},[h("span",{className:"ehx-tr-stat"},[`${l("tracker.visited")}: `,n]),h("span",{className:"ehx-tr-stat"},[`${l("tracker.hidden")}: `,r]),h("span",{className:"ehx-tr-stat"},[`${l("tracker.hiddenCount")}: `,o])]),h("div",{className:"ehx-tr-actions"},[b,v,m,L,P])],{theme:"dark",className:"ehx-tr-bar"});t&&t.insertAdjacentElement("beforebegin",S);const y=h("div",{className:"ehx-tr-preview",hidden:!0});$e().appendChild(y);const A=E=>{n.textContent=String(dt("visited")),r.textContent=String(dt("hidden")),o.textContent=String(a),b.textContent=E.hideVisited?l("tracker.showVisited"):l("tracker.hideVisited"),v.textContent=E.showHidden?l("tracker.hideHidden"):l("tracker.showHidden"),m.textContent=E.filtersEnabled?l("tracker.filtersOn"):l("tracker.filtersOff")},C=(E,W)=>{const N=qn(E);if(!N)return!1;const k=He(N.href);if(!k)return!1;const H=k.key;E.dataset.ehxTracked="1",E.dataset.ehxKey=H;let j=E.querySelector(":scope .ehx-tr-meta");if(!j){const we=h("span",{className:"ehx-tr-badge ehx-tr-badge--visited",hidden:!0}),Se=h("span",{className:"ehx-tr-badge ehx-tr-badge--down",textContent:"DL",hidden:!0}),me=h("button",{type:"button",className:"ehx-tr-hide-btn",onClick:rt=>{rt.preventDefault(),rt.stopPropagation(),Th(H);const Ee=Le();C(E,Ee),I(Ee)}});j=h("span",{className:"ehx-tr-meta"},[we,Se,me]),Jh(E,N).appendChild(j)}const U=j.querySelector(".ehx-tr-badge--visited"),D=j.querySelector(".ehx-tr-badge--down"),w=j.querySelector(".ehx-tr-hide-btn"),$=Ah(H),B=$!==null,ne=Nh(H),Y=yo(H);U&&(U.hidden=!B,B&&(U.textContent=W.showRelativeTime&&Os($.ts,wr())||l("tracker.visited"))),D&&(D.hidden=!ne),w&&(w.textContent=l(Y?"tracker.unhide":"tracker.hide"),w.setAttribute("aria-pressed",String(Y)));const Q=Qh(E,H),ce=Hh(Q,W);return E.dataset.ehxFilterReason=ce??"",E.classList.toggle("ehx-tr-visited",B),E.classList.toggle("ehx-tr-down",ne),ce!==null?(E.classList.toggle("ehx-tr-soft",W.softHide),E.classList.toggle("ehx-tr-hard",!W.softHide),!0):(E.classList.remove("ehx-tr-soft","ehx-tr-hard"),!1)},I=E=>{let W=0;for(const N of So())N.dataset.ehxFilterReason&&(W+=1);a=W,A(E)},R=()=>{if(!i){i=!0;try{const E=Le();let W=0;for(const N of So())C(N,E)&&(W+=1);a=W,A(E)}finally{i=!1}}};Eo=R;const V=()=>{if(Ue()){X({title:l("antiban.toast"),variant:"destructive"});return}const E=Le(),W=[];for(const N of So()){if(N.classList.contains("ehx-tr-soft")||N.classList.contains("ehx-tr-hard"))continue;const k=qn(N);if(!k)continue;const H=He(k.href);if(!(!H||Is(H.key)||yo(H.key))&&(W.push({key:H.key,href:k.href,card:N}),W.length>=Kh))break}if(W.length===0){X({title:l("tracker.noRecords"),variant:"warning"});return}X({title:`${l("tracker.batchOpened")}: ${W.length}`,variant:"success"}),W.forEach((N,k)=>{const H=k===0?0:Math.floor(Math.random()*350),j=window.setTimeout(()=>{if(_.delete(j),Ue()){for(const U of _)window.clearTimeout(U);_.clear(),X({title:l("antiban.toast"),variant:"destructive"});return}vo(N.key),window.open(N.href,"_blank","noopener,noreferrer"),C(N.card,Le()),I(Le())},k*Vh+H);_.add(j)}),A(E)},O=(E,W)=>{const N=window.innerWidth,k=window.innerHeight,H=y.getBoundingClientRect(),j=H.width||360,U=H.height||200;let D=E+16;D+j+Hn>N&&(D=Math.max(Hn,E-j-16));let w=W+16;w+U+Hn>k&&(w=Math.max(Hn,W-U-16)),y.style.left=`${Math.round(D)}px`,y.style.top=`${Math.round(w)}px`},M=()=>{d!==null&&(window.clearTimeout(d),d=null),c=null,u=null,p+=1,y.hidden=!0},q=E=>{const W=[];E.category&&W.push(E.category),E.filecount&&W.push(`${E.filecount}p`),E.rating&&W.push(`rating ${E.rating}`),E.uploader&&W.push(E.uploader);const k=Zh(E.tags??[]).map(([H,j])=>h("div",{className:"ehx-tr-pv-group"},[h("span",{className:"ehx-tr-pv-ns",textContent:H}),h("div",{className:"ehx-tr-pv-tags"},j.map(U=>h("span",{className:`ehx-tr-pv-tag ehx-tr-pv-tag--${H}`,textContent:U})))]));y.replaceChildren(h("div",{className:"ehx-tr-pv-title",textContent:E.title||""}),E.title_jpn&&E.title_jpn!==E.title?h("div",{className:"ehx-tr-pv-jp",textContent:E.title_jpn}):"",h("div",{className:"ehx-tr-pv-meta",textContent:W.join(" | ")}),h("div",{className:"ehx-tr-pv-groups"},k)),y.hidden=!1,O(f,g)},K=E=>{if(!Le().tagPreviewOnHover)return;const W=E.target;if(!(W instanceof Element))return;const N=W.closest('[data-ehx-tracked="1"]');if(!N||N.closest("table.itg.glte")||N===c)return;const k=N.dataset.ehxKey,H=qn(N);if(!k||!H)return;const j=He(H.href);if(!j)return;M(),c=N,u=k,f=E.clientX,g=E.clientY;const U=++p;d=window.setTimeout(()=>{if(d=null,u!==k||U!==p)return;const D=ds(j.gid,j.token);if(D){q(D);return}Ue()||$n([{gid:j.gid,token:j.token}]).then(w=>{if(u!==k||U!==p)return;const $=w.get(k);$&&q($)}).catch(()=>{})},Wh)},z=E=>{f=E.clientX,g=E.clientY,y.hidden||O(E.clientX,E.clientY)},J=E=>{if(!c)return;const W=E.relatedTarget;W instanceof Node&&c.contains(W)||M()},he=E=>{E.key==="Escape"&&!y.hidden&&M()},G=E=>{if(E.type==="auxclick"&&E.button!==1)return;const W=E.target;if(!(W instanceof Element)||W.closest(".ehx-tr-hide-btn"))return;const N=W.closest('a[href*="/g/"]');if(!N)return;const k=He(N.href);if(!k)return;vo(k.key);const H=N.closest('[data-ehx-tracked="1"]'),j=Le();H&&C(H,j),I(j)},oe=()=>{s!==null&&window.clearTimeout(s),s=window.setTimeout(()=>{s=null,R()},Uh)},ie=t?.parentElement??document.querySelector(".ido")??document.body,fe=new MutationObserver(E=>{if(i)return;let W=!1;for(const N of E)if(!(N.type!=="childList"||N.addedNodes.length===0)){for(const k of N.addedNodes)if(k instanceof Element){if(k.classList.contains("ehx-tr-meta")||k.classList.contains("ehx-tr-bar"))continue;if(k.matches(".itg, tr, .gl1t")||k.querySelector('.itg, a[href*="/g/"]')){W=!0;break}}if(W)break}W&&oe()});return ie&&fe.observe(ie,{childList:!0,subtree:!0}),document.addEventListener("click",G,!0),document.addEventListener("auxclick",G,!0),document.addEventListener("pointerover",K,!0),document.addEventListener("pointermove",z,{passive:!0}),document.addEventListener("pointerout",J,!0),window.addEventListener("scroll",M,{passive:!0}),window.addEventListener("keydown",he),window.addEventListener("ehx:page-appended",oe),window.addEventListener("ehx:tracker-changed",R),R(),()=>{M(),fe.disconnect(),s!==null&&(window.clearTimeout(s),s=null);for(const E of _)window.clearTimeout(E);_.clear(),document.removeEventListener("click",G,!0),document.removeEventListener("auxclick",G,!0),document.removeEventListener("pointerover",K,!0),document.removeEventListener("pointermove",z),document.removeEventListener("pointerout",J,!0),window.removeEventListener("scroll",M),window.removeEventListener("keydown",he),window.removeEventListener("ehx:page-appended",oe),window.removeEventListener("ehx:tracker-changed",R),S.remove(),y.remove(),e?.remove();for(const E of document.querySelectorAll('[data-ehx-tracked="1"]'))E.removeAttribute("data-ehx-tracked"),E.removeAttribute("data-ehx-key"),E.removeAttribute("data-ehx-filter-reason"),E.classList.remove("ehx-tr-soft","ehx-tr-hard","ehx-tr-visited","ehx-tr-down");for(const E of document.querySelectorAll(".ehx-tr-meta"))E.remove();Eo=null}}function tf(){const e=r=>{if(r instanceof Element){const o=r.closest("a[href]");if(o){const i=Co(o.href);if(i)return i}const a=r.closest("form[action]");if(a){const i=Co(a.action);if(i)return i}}return Co(location.href)},t=r=>{const o=r.target;if(!(o instanceof Element))return;const a=!!o.closest('a[href*="gettorrent"], a[href*=".torrent"], a[href*="magnet:"]'),i=!!o.closest('input[type="submit"], button[type="submit"], a[href*="hath"], a[href*="start="]');if(!a&&!i)return;const s=e(o);s&&Ds(s)},n=r=>{const o=e(r.target);o&&Ds(o)};return document.addEventListener("click",t,!0),document.addEventListener("submit",n,!0),()=>{document.removeEventListener("click",t,!0),document.removeEventListener("submit",n,!0)}}const nf={id:"gallery.tracker",name:()=>l("mod.gallery.tracker.name"),description:()=>l("mod.gallery.tracker.desc"),sites:["exhentai","ehentai"],pages:"any",defaultEnabled:!0,mount(e){tt&&(tt(),tt=null);let t=null;const n=location.pathname.includes("/archiver.php"),r=e.page==="torrents"||location.pathname.includes("/gallerytorrents.php");if(e.page==="galleryDetail"){const o=He(location.href);o&&vo(o.key)}else r||n?t=tf():qo(e.page)&&(t=ef());t&&(tt=t,e.onCleanup(()=>{tt===t&&(t(),tt=null)}))},unmount(){tt&&(tt(),tt=null)}},rf=`
.__P__-hub-stack {
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.__P__-hub-disabled {
  opacity: 0.45;
  pointer-events: none;
  transition: opacity 150ms ease;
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

.__P__-hub-grid {
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: 6px;
  width: 100%;
}

.__P__-hub-grid2 {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 8px;
  width: 100%;
}

@media (max-width: 520px) {
  .__P__-hub-grid,
  .__P__-hub-grid2 {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
}

.__P__-hub-tile {
  display: flex;
  flex-direction: column;
  align-items: stretch;
  gap: 6px;
  height: auto;
  min-height: 50px;
  padding: 7px 8px;
  border-radius: 6px;
  border: 1px solid var(--__P__-border);
  background: var(--__P__-background);
  color: var(--__P__-foreground);
  font-size: 11px;
  font-weight: 500;
  line-height: 1.25;
  cursor: pointer;
  transition: border-color 140ms ease, background-color 140ms ease;
  text-align: left;
  min-width: 0;
  overflow: visible;
}

.__P__-hub-tile--accent {
  flex-direction: row;
  align-items: center;
  min-height: 30px;
  gap: 7px;
  padding: 6px 8px;
}

.__P__-hub-tile > :first-child {
  height: 16px;
  flex-shrink: 0;
}

.__P__-hub-tile--accent > :first-child {
  height: 12px;
}

.__P__-hub-tile-label {
  display: block;
  width: 100%;
  flex-shrink: 0;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.__P__-hub-tile:hover {
  background: var(--__P__-accent);
}

.__P__-hub-tile[aria-checked="true"] {
  border-color: var(--__P__-primary);
  box-shadow: 0 0 0 1px var(--__P__-primary);
}

.__P__-hub-dot {
  width: 12px;
  height: 12px;
  border-radius: 9999px;
  border: 1px solid rgba(255, 255, 255, 0.2);
  flex-shrink: 0;
}

.__P__-hub-preview {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
  padding: 10px 12px;
  border-radius: var(--__P__-radius);
  border: 1px solid var(--__P__-border);
  background: var(--__P__-background);
  color: var(--__P__-foreground);
}

.__P__-hub-preview-left {
  display: flex;
  align-items: center;
  gap: 8px;
  min-width: 0;
}

.__P__-hub-preview-link {
  font-size: 12px;
  font-weight: 600;
  color: var(--__P__-link, var(--__P__-primary));
}

.__P__-hub-preview-btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  height: 26px;
  padding: 0 10px;
  border-radius: var(--__P__-radius);
  background: var(--__P__-primary);
  color: var(--__P__-primary-foreground);
  font-size: 11px;
  font-weight: 500;
  flex-shrink: 0;
}

.__P__-hub-mod-row {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  padding: 9px 10px;
  border-radius: 6px;
  border: 1px solid var(--__P__-border);
  background: var(--__P__-background);
}

.__P__-hub-mod-info {
  display: flex;
  flex-direction: column;
  gap: 2px;
  min-width: 0;
}

.__P__-hub-mod-name {
  font-size: 12px;
  font-weight: 500;
  color: var(--__P__-foreground);
}

.__P__-hub-mod-desc {
  font-size: 11px;
  color: var(--__P__-muted-foreground);
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

.__P__-hub-mod-right {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 8px;
  flex-shrink: 0;
}

.__P__-hub-mono {
  font-family: ui-monospace, SFMono-Regular, Menlo, Consolas, monospace;
  font-size: 11px;
}

.__P__-hub-num {
  width: 84px;
  height: 28px;
  font-size: 12px;
}

.__P__-hub-version {
  margin-right: auto;
  font-size: 11px;
  color: var(--__P__-muted-foreground);
  font-variant-numeric: tabular-nums;
}
`;let Pe=null;Nr("settings-hub",()=>{Pe?.close()});function Ws(e,t){e.textContent=l(t?"settings.modules.active":"settings.modules.off"),e.className=`ehx-ui-badge ehx-ui-badge--${t?"success":"outline"}`}function of(e){const t=Mi(),n=Ne(),r=Ft(Ye);let o=null,a=null;const i=pe({checked:r,onChange:m=>{Sr(Ye,m),o?.classList.toggle("ehx-hub-disabled",!m)}}),s=h("div",{className:"ehx-hub-preview"},[h("div",{className:"ehx-hub-preview-left"},[h("span",{className:"ehx-hub-preview-link"},[l("settings.preview.title")]),wt({text:l("settings.preview.tag"),variant:"secondary"})]),h("span",{className:"ehx-hub-preview-btn"},[l("settings.preview.btn")])]),d=new Map,c=h("div",{className:"ehx-hub-grid"},qr.map(m=>{const L=wn[m],P=Qc({bg:L.bg,surface:L.surface,accent:L.accent}),S=h("button",{type:"button",className:"ehx-hub-tile",onClick:()=>{Ur({preset:m});for(const[y,A]of d)A.setAttribute("aria-checked",String(y===m));a&&(a.style.backgroundColor=wn[m].accent)}},[P,h("span",{className:"ehx-hub-tile-label"},[L.label])]);return S.setAttribute("role","radio"),S.setAttribute("aria-checked",String(t.preset===m)),d.set(m,S),S}));c.setAttribute("role","radiogroup");const u=new Map,p=h("div",{className:"ehx-hub-grid"},wi.map(m=>{const L=h("span",{className:"ehx-hub-dot"}),P=m==="theme"?wn[t.preset].accent:m==="zinc"?"#e4e4e7":Si[m];L.style.backgroundColor=P,m==="theme"&&(a=L);const S=h("button",{type:"button",className:"ehx-hub-tile ehx-hub-tile--accent",onClick:()=>{Ur({accent:m});for(const[y,A]of u)A.setAttribute("aria-checked",String(y===m))}},[L,h("span",{className:"ehx-hub-tile-label"},[l(`settings.accent.${m}`)])]);return S.setAttribute("role","radio"),S.setAttribute("aria-checked",String(t.accent===m)),u.set(m,S),S}));p.setAttribute("role","radiogroup");const f=qt({value:t.radius,options:ki.map(m=>({value:m,label:l(`settings.radius.${m}`)})),onChange:m=>{Ur({radius:m})}}),g=qt({value:Vi(),size:"sm",fullWidth:!0,options:["br","bl","tr","tl"].map(m=>({value:m,label:l(`settings.dockPos.${m}`)})),onChange:m=>{Ou(m),Gs()?.rerender()}}),_=pe({checked:n.fullWidth,onChange:m=>{Xe({fullWidth:m}),En()}}),b=pe({checked:n.adsBeGone,onChange:m=>{Xe({adsBeGone:m}),En()}});o=h("div",{className:r?"ehx-hub-stack":"ehx-hub-stack ehx-hub-disabled"},[s,h("div",{className:"ehx-hub-block"},[h("div",{className:"ehx-hub-label"},[l("settings.shadcn.preset")]),c]),h("div",{className:"ehx-hub-block"},[h("div",{className:"ehx-hub-label"},[l("settings.shadcn.accent")]),p]),le({label:l("settings.shadcn.radius"),control:f})]),e.masterSwitch=i,e.themeControlsWrap=o;const v=Ve({content:[h("div",{className:"ehx-hub-stack"},[le({label:l("settings.shadcn.enable"),control:i}),o,le({label:l("settings.fullWidth"),control:_}),le({label:l("settings.adsBeGone"),control:b}),h("div",{className:"ehx-hub-block"},[h("div",{className:"ehx-hub-label"},[l("settings.dockPos")]),g])])]});return h("div",{className:"ehx-hub-stack"},[v])}function af(e){e.moduleRows.clear();const n=md().map(s=>{const d=h("div",{className:"ehx-hub-mod-info"},[h("span",{className:"ehx-hub-mod-name"},[s.name]),s.description?h("span",{className:"ehx-hub-mod-desc"},[s.description]):null]);if(s.locked){const p=wt({text:l("settings.modules.locked"),variant:"secondary"});return h("div",{className:"ehx-hub-mod-row"},[d,h("div",{className:"ehx-hub-mod-right"},[p])])}const c=wt({text:s.enabled?l("settings.modules.active"):l("settings.modules.off"),variant:s.enabled?"success":"outline"}),u=pe({checked:s.enabled,onChange:p=>{Sr(s.id,p),Ws(c,p)}});return e.moduleRows.set(s.id,{sw:u,badgeEl:c}),h("div",{className:"ehx-hub-mod-row"},[d,h("div",{className:"ehx-hub-mod-right"},[c,u])])}),r=qt({value:Wa(),options:[{value:"auto",label:l("common.lang.auto")},{value:"ru",label:l("common.lang.ru")},{value:"en",label:l("common.lang.en")}],onChange:s=>{pd(s)}}),o=F({label:l("settings.updates.check"),variant:"outline",size:"sm",onClick:async()=>{const s=await Tr(!0);s?s.hasUpdate?X({title:`${l("common.updateAvailable")} v${s.latestVersion}`,variant:"warning",action:{label:l("common.install"),onClick:()=>window.open(s.downloadUrl,"_blank","noopener,noreferrer")}}):X({title:`${l("common.upToDate")}: v${s.currentVersion}`,variant:"success"}):X({title:l("common.updateFailed"),variant:"destructive"})}}),a=Ve({content:[h("div",{className:"ehx-hub-stack"},n)]}),i=Ve({title:l("settings.general"),content:[h("div",{className:"ehx-hub-stack"},[le({label:l("common.language"),control:r}),le({label:l("settings.updates.check"),control:o})])]});return h("div",{className:"ehx-hub-stack"},[a,i])}function sf(){const e=Le(),t=pe({checked:e.filtersEnabled,onChange:b=>{Me({filtersEnabled:b}),We()}}),n=pe({checked:e.softHide,onChange:b=>{Me({softHide:b}),We()}}),r=pe({checked:e.hideVisited,onChange:b=>{Me({hideVisited:b}),We()}}),o=pe({checked:e.tagPreviewOnHover,onChange:b=>{Me({tagPreviewOnHover:b}),We()}}),a=je({type:"number",value:String(e.minPages),className:"ehx-hub-num",onChange:()=>{const b=Math.max(0,Number.parseInt(a.value,10)||0);a.value=String(b),Me({minPages:b}),We()}}),i=je({type:"number",value:String(e.minRating),className:"ehx-hub-num",onChange:()=>{const b=Math.max(0,Math.min(5,Number.parseFloat(i.value)||0));i.value=String(b),Me({minRating:b}),We()}});i.setAttribute("step","0.5");const s=ft({value:e.titleRegex,rows:2,className:"ehx-hub-mono",onChange:()=>{Me({titleRegex:s.value}),We()}}),d=ft({value:e.uploaderRegex,rows:2,className:"ehx-hub-mono",onChange:()=>{Me({uploaderRegex:d.value}),We()}}),c=ft({value:e.tagRegex,rows:2,className:"ehx-hub-mono",onChange:()=>{Me({tagRegex:c.value}),We()}});let u=null;const p=ft({rows:3,className:"ehx-hub-mono"}),f=Ve({content:[h("div",{className:"ehx-hub-stack"},[le({label:l("tracker.filtersEnabled"),control:t}),le({label:l("tracker.softHide"),control:n}),le({label:l("tracker.hideVisited"),control:r}),le({label:l("tracker.tagPreview"),control:o}),h("div",{className:"ehx-hub-grid2"},[le({label:l("tracker.minPages"),control:a}),le({label:l("tracker.minRating"),control:i})]),h("div",{className:"ehx-hub-block"},[h("div",{className:"ehx-hub-label"},[l("tracker.titleRegex")]),s]),h("div",{className:"ehx-hub-block"},[h("div",{className:"ehx-hub-label"},[l("tracker.uploaderRegex")]),d]),h("div",{className:"ehx-hub-block"},[h("div",{className:"ehx-hub-label"},[l("tracker.tagRegex")]),c])])]}),g=F({label:l("common.save"),variant:"default",size:"sm",onClick:()=>{const b=Hs(p.value);X({title:`${l("tracker.imported")}: ${b}`,variant:"success"}),p.value="",u&&(u.hidden=!0),We()}});u=h("div",{className:"ehx-hub-block"},[p,h("div",{className:"ehx-hub-mod-right"},[g])]),u.hidden=!0;const _=Ve({title:l("tracker.history"),content:[h("div",{className:"ehx-hub-stack"},[h("div",{className:"ehx-hub-mod-right"},[F({label:l("tracker.openHistory"),variant:"secondary",size:"sm",onClick:()=>{Pe?.close(),js("visited")}}),F({label:l("tracker.export"),variant:"outline",size:"sm",onClick:()=>{pt(Dh()),X({title:l("common.copied"),variant:"success"})}}),F({label:l("tracker.import"),variant:"outline",size:"sm",onClick:()=>{u&&(u.hidden=!u.hidden)}})]),u])]});return h("div",{className:"ehx-hub-stack"},[f,_])}function lf(e){const t=wt({text:l("antiban.ok"),variant:"success"}),n=F({label:l("antiban.reset"),variant:"outline",size:"sm",onClick:()=>{Od(),r()}}),r=()=>{const P=Ut();if(P>0){const S=Math.max(1,Math.ceil(P/1e3));t.textContent=`${l("antiban.cooldown")} ${S}s`,t.className="ehx-ui-badge ehx-ui-badge--destructive",n.hidden=!1}else t.textContent=l("antiban.ok"),t.className="ehx-ui-badge ehx-ui-badge--success",n.hidden=!0};e.updateAntibanStatus=r,r();const o=qt({value:oi(),options:["safe","balanced","fast"].map(P=>({value:P,label:l(`antiban.profile.${P}`)})),onChange:P=>{Nd(P)}}),a=Ve({title:l("antiban.title"),content:[h("div",{className:"ehx-hub-stack"},[le({label:l("antiban.profile"),control:o}),le({label:l("antiban.status"),control:h("div",{className:"ehx-hub-mod-right"},[t,n])})])]}),i=Tn(),s=pe({checked:i.showChips,onChange:P=>{ks({showChips:P}),kh()}}),d=qt({value:String(i.cacheTtlDays),options:[{value:"1",label:"1d"},{value:"7",label:"7d"},{value:"30",label:"30d"}],onChange:P=>{ks({cacheTtlDays:Number(P)||1})}}),c=F({label:`${l("ts.clearCache")} (${Jp()})`,variant:"outline",size:"sm",onClick:()=>{Xp(),c.textContent=`${l("ts.clearCache")} (0)`,X({title:l("ts.cacheCleared"),variant:"success"})}}),u=F({label:l("ts.copyBookmarks"),variant:"outline",size:"sm",onClick:()=>{pt(nh()),X({title:l("common.copied"),variant:"success"})}}),p=Ve({title:l("mod.search.tagSuggest.name"),content:[h("div",{className:"ehx-hub-stack"},[le({label:l("ts.chipsToggle"),control:s}),le({label:l("ts.cacheTtl"),control:d}),h("div",{className:"ehx-hub-mod-right"},[c,u])])]}),f=Ne(),g=je({type:"number",value:String(f.maxPages),className:"ehx-hub-num",onChange:()=>{const P=Math.max(0,Math.min(500,Number.parseInt(g.value,10)||0));g.value=String(P),Xe({maxPages:P})}}),_=je({type:"number",value:String(f.delayMs),className:"ehx-hub-num",onChange:()=>{const P=Number.parseInt(_.value,10),S=Number.isFinite(P)?Math.max(500,Math.min(1e4,P)):f.delayMs;_.value=String(S),Xe({delayMs:S})}});_.setAttribute("min","500"),_.setAttribute("max","10000"),_.setAttribute("step","100");const b=Ve({title:l("mod.gallery.autopager.name"),content:[h("div",{className:"ehx-hub-stack"},[le({label:l("ap.infiniteList"),control:pe({checked:f.infiniteList,onChange:P=>Xe({infiniteList:P})})}),le({label:l("ap.moreThumbs"),control:pe({checked:f.moreThumbs,onChange:P=>Xe({moreThumbs:P})})}),le({label:l("ap.commentPause"),control:pe({checked:f.commentPauseControl,onChange:P=>Xe({commentPauseControl:P})})}),le({label:l("ap.prefetchNext"),control:pe({checked:f.prefetchNext,onChange:P=>Xe({prefetchNext:P})})}),le({label:l("ap.liveUrl"),control:pe({checked:f.liveUrlUpdate,onChange:P=>Xe({liveUrlUpdate:P})})}),le({label:l("ap.maxPages"),control:g}),le({label:l("ap.delayMs"),control:_})])]}),v=yn(),m=(P,S)=>le({label:S,control:pe({checked:!!v[P],onChange:y=>{ou({[P]:y})}})}),L=Ve({title:l("mod.gallery.enhancer.name"),content:[h("div",{className:"ehx-hub-stack"},[m("quickFavorite",l("enh.quickFav")),m("betterPopups",l("enh.betterPopups")),m("copyMagnet",l("enh.copyMagnet")),m("quickSingleTorrent",l("enh.quickTorrent")),m("japaneseTabTitle",l("enh.jpTitle")),m("thumbHoverPreview",l("enh.hoverPreview")),m("commentUrlLinks",l("enh.commentLinks")),m("alternativeRating",l("enh.altRating")),m("jumpButtons",l("enh.jumpButtons")),m("openInNewTab",l("enh.openNewTab")),m("improvedNavBar",l("enh.improvedNav")),m("collectDawnReward",l("enh.dawnReward")),m("keyboardNav",l("enh.keyNav")),m("mpvEnhancer",l("enh.mpv")),m("galleryTagSearch",l("enh.galleryTagSearch"))])]});return h("div",{className:"ehx-hub-stack"},[a,p,b,L])}function $o(e="appearance"){ke("ehx-settings-hub",rf),Lr("settings-hub"),Pe?.isOpen()&&Pe.close();let t=e,n=null,r=null,o=null;const a={masterSwitch:null,themeControlsWrap:null,moduleRows:new Map,updateAntibanStatus:null};function i(){return a.masterSwitch=null,a.themeControlsWrap=null,a.moduleRows.clear(),a.updateAntibanStatus=null,Da({value:t,onChange:c=>{(c==="appearance"||c==="modules"||c==="filters"||c==="tools")&&(t=c)},items:[{value:"appearance",label:l("settings.tab.appearance"),content:()=>of(a)},{value:"modules",label:l("settings.tab.modules"),content:()=>af(a)},{value:"filters",label:l("settings.tab.filters"),content:()=>sf()},{value:"tools",label:l("settings.tab.tools"),content:()=>lf(a)}]})}const s=h("span",{className:"ehx-hub-version"},["v1.4.3"]),d=F({label:l("common.close"),variant:"secondary",size:"sm",onClick:()=>Pe?.close()});Pe=Ht({title:l("settings.title"),size:"lg",content:()=>[i()],footer:[s,d],onClose:()=>{n?.(),n=null,r?.(),r=null,o?.(),o=null,Pe=null}}),Pe.open(),o=Or(()=>{Pe?.isOpen()&&a.updateAntibanStatus?.()}),n=Va(()=>{if(!Pe?.isOpen())return;const c=Ft(Ye);a.masterSwitch&&a.masterSwitch.isConnected&&vt(a.masterSwitch,c),a.themeControlsWrap&&a.themeControlsWrap.isConnected&&a.themeControlsWrap.classList.toggle("ehx-hub-disabled",!c);for(const[u,p]of a.moduleRows){if(!p.sw.isConnected)continue;const f=Ft(u);vt(p.sw,f),Ws(p.badgeEl,f)}}),r=Bt(()=>{if(!Pe?.isOpen())return;const c=Pe.element.querySelector(".ehx-ui-dialog__title");c&&(c.textContent=l("settings.title"));const u=Pe.element.querySelector(".ehx-ui-dialog__close");u&&u.setAttribute("aria-label",l("common.close")),d.textContent=l("common.close"),Pe.body.replaceChildren(i())})}function Ao(){if(xe()!=="exhentai"||!document.body)return!1;const e=Array.from(document.querySelectorAll("img"));if(e.some(r=>{const o=r.src||"";return o.includes("kokomade")||o.includes("sadpanda")}))return!0;const t=(document.body.innerText||"").trim();return!!!document.querySelector("#nb, #toppane, .ido, .gdt, .itg, #i1")&&t.length===0&&e.length<=1}function cf(){return xe()==="forums"?(document.body?.innerHTML||"").includes("Welcome Guest"):location.pathname.includes("/bounce_login.php")}function df(e,t){if(xe()==="exhentai"){if(Ao())return"sad_panda";if(!((De(t.ipb_member_id)||De(e.ipb_member_id))&&(ze(t.ipb_pass_hash)||ze(e.ipb_pass_hash))))return"missing_credentials";const o=(t.igneous??"").toLowerCase();if(o==="mystery"||o==="deleted"){if(!Te(e.igneous))return"igneous_mystery"}else if(!o&&!Te(e.igneous))return"missing_igneous"}return cf()?"unauthenticated_page":null}let nt=null,Ks=null;async function Vs(){let e=lt();const t=await Mu(),n=xe(),r=[];if(e.autoSyncEH&&(n==="ehentai"||n==="forums")){const o={};De(t.ipb_member_id)&&t.ipb_member_id!==e.ipb_member_id&&(o.ipb_member_id=t.ipb_member_id),ze(t.ipb_pass_hash)&&t.ipb_pass_hash!==e.ipb_pass_hash&&(o.ipb_pass_hash=t.ipb_pass_hash),Object.keys(o).length>0&&(e=Nt(o))}if(n==="exhentai"){if(e.syncFromExHentai){const s={};De(t.ipb_member_id)&&t.ipb_member_id!==e.ipb_member_id&&(s.ipb_member_id=t.ipb_member_id),ze(t.ipb_pass_hash)&&t.ipb_pass_hash!==e.ipb_pass_hash&&(s.ipb_pass_hash=t.ipb_pass_hash),Object.keys(s).length>0&&(e=Nt(s))}const o=[],a=t.igneous;Te(a)?a!==e.igneous&&(e=Nt({igneous:a})):Te(e.igneous)&&o.push(Vr("igneous",e.igneous,".exhentai.org").then(s=>({key:"igneous",ok:s})));for(const s of["ipb_member_id","ipb_pass_hash","nw","datatags"]){const d=e[s];!d||t[s]===d||s==="ipb_member_id"&&!De(d)||s==="ipb_pass_hash"&&!ze(d)||o.push(Vr(s,d,".exhentai.org").then(c=>({key:s,ok:c})))}const i=await Promise.all(o);for(const s of i)s.ok&&r.push(s.key)}return{restoredKeys:r,currentCookies:t}}function Gs(){return nt}const uf={id:"auth",name:()=>l("auth.moduleName"),description:()=>l("auth.moduleDesc"),pages:"any",defaultEnabled:!0,locked:!0,early(){Ks=Vs()},mount(){nt||(nt=ju()),(Ks??Vs()).then(async({restoredKeys:t,currentCookies:n})=>{const r=lt(),o=xe(),a=Iu();if(a&&(o==="forums"||o==="ehentai")&&De(n.ipb_member_id)&&ze(n.ipb_pass_hash)){const d=n.ipb_member_id,c=n.ipb_pass_hash,u=await Ui(d,c),p={ipb_member_id:d,ipb_pass_hash:c};u&&Te(u)&&(p.igneous=u);const f=Nt(p);await Lt(f),Yr(null),location.href=a;return}if(t.some(Lu)&&r.autoReload&&Ao()&&!qu()){Bu(),location.reload();return}Ao()||sessionStorage.removeItem("ehx_auth_reloaded");const s=df(r,n);Qr(s!==null&&o==="exhentai"),nt?.setWarning(s),s&&r.autoOpenOnFail&&!Hu()&&nt?.open(s),Tr(!1).then(d=>{d&&nt?.setUpdateInfo(d)})})},menuCommands(){const e=xe()==="exhentai";return[{id:"auth.open",label:()=>l("menu.open"),action:()=>nt?.open()},{id:"core.settings",label:()=>l("menu.settings"),action:()=>$o("appearance")},{id:"auth.restore",label:()=>l("menu.restore"),action:async()=>{await Lt(lt()),Qt(),location.reload()}},{id:"auth.copy",label:()=>l("menu.copyJson"),action:()=>{pt(ji(lt())),X({title:l("common.copied"),variant:"success"})}},{id:"auth.switchSite",label:()=>l(e?"menu.toEH":"menu.toEx"),action:()=>{const t=e?"e-hentai.org":"exhentai.org";location.href=`https://${t}${location.pathname}${location.search}${location.hash}`}},{id:"auth.checkUpdates",label:()=>l("menu.checkUpdates"),action:async()=>{const t=await Tr(!0);nt?.setUpdateInfo(t),t?.hasUpdate?nt?.open():X(t?{title:`${l("common.upToDate")}: v${t.currentVersion}`,variant:"success"}:{title:l("common.updateFailed"),variant:"destructive"})}}]}},pf=["gid","token","url","title","category","uploader","rating","pages","dateUploaded","dateFavorited","favcat","favcatTitle","favnote","thumbnail","tags"],hf=/(\d+)\s+pages?\b/i,ff=/Favorited:\s*(\d{4}-\d{2}-\d{2}(?:\s+\d{2}:\d{2})?)/i,gf=/favcat=(\d)/i,_f=/^Note:\s*/i,Ys=/^data:image\//i;function mf(e){return e.trim().replace(/\/+$/,"")}function xf(e){const n=(e.getAttribute("style")??"").match(/background-position\s*:\s*([^;]+)/i);if(n&&n[1])return n[1].trim();const r=e;return r.style&&typeof r.style.backgroundPosition=="string"?r.style.backgroundPosition:""}function bf(e){const t=e.querySelector("img");if(!t)return null;const n=t.getAttribute("data-src")?.trim()??"",r=t.getAttribute("src")?.trim()??"";return n&&!Ys.test(n)?n:r&&!Ys.test(r)?r:n||r||null}function vf(e,t){for(const n of t){const r=Array.from(e.querySelectorAll(n));for(const o of r){const i=(o.textContent??"").match(hf);if(i&&i[1]){const s=Number.parseInt(i[1],10);if(Number.isFinite(s)&&s>=0)return s}}}return null}function yf(e){const t=e.querySelector('[id^="favorited_"]');if(t){const a=t.textContent?.trim()??"";if(a)return a}const o=(e.querySelector(".gl3e")?.textContent??e.textContent??"").match(ff);return o&&o[1]?o[1].trim():null}function wf(e,t,n){const r=[t?.getAttribute("title"),e.querySelector(".glfav")?.getAttribute("title"),e.querySelector(".glfav")?.textContent,e.querySelector('[id^="posted_"]')?.getAttribute("title")];for(const o of r){const a=o?.trim();if(!a)continue;return{favcat:n.has(a)?n.get(a)??null:null,favcatTitle:a}}return{favcat:null,favcatTitle:null}}function kf(e){const t=e.querySelector('.glfnote, [id^="favnote_"]');return t&&(t.textContent??"").trim().replace(_f,"").trim()||null}function Pf(e){const t={},n=Array.from(e.querySelectorAll(".gt, .gtl"));for(const r of n){const o=(r.getAttribute("title")||r.getAttribute("data-tag")||r.textContent||"").trim();if(!o)continue;const a=o.indexOf(":"),i=a>0?o.slice(0,a).trim().toLowerCase():"misc",s=a>0?o.slice(a+1).trim():o;if(!s)continue;const d=t[i]??(t[i]=[]);d.includes(s)||d.push(s)}return t}function Cf(e,t,n,r){const o=e.querySelector('a[href*="/g/"]');if(!o)return null;const a=o.getAttribute("href")??"",i=He(a);if(!i)return null;const d=(e.querySelector(".glink")?.textContent??o.getAttribute("title")??o.textContent??"").trim(),c=(e.querySelector(".cn, .cs")?.textContent??"").trim(),u=e.querySelector('[id^="posted_"]'),p=u?.textContent?.trim()||null,f=yf(e),_=e.querySelector('a[href*="/uploader/"]')?.textContent?.trim()||null,b=e.querySelector(".ir"),v=b?cs(xf(b)):null,{favcat:m,favcatTitle:L}=wf(e,u,t),P=kf(e),S=bf(e),y=vf(e,r),A=Pf(e);return{gid:i.gid,token:i.token,url:`${n}/g/${i.gid}/${i.token}/`,title:d,dateUploaded:p,dateFavorited:f,category:c,uploader:_,rating:v,favcat:m,favcatTitle:L,favnote:P,thumbnail:S,pages:y,tags:A}}function Xs(e,t){const n=new Map;return t&&t.forEach((o,a)=>{const i=o.trim();i&&a>=0&&a<=9&&n.set(i,a)}),Array.from(e.querySelectorAll(".ido > .nosel > .fp")).forEach((o,a)=>{const s=(o.getAttribute("onclick")??"").match(gf);let d=null;if(s&&s[1]?d=Number.parseInt(s[1],10):a<10&&!/show\s+all/i.test(o.textContent??"")&&(d=a),d===null||d<0||d>9)return;const c=Array.from(o.querySelectorAll("div")),u=(c.length>0?c[c.length-1]?.textContent:o.textContent)?.trim();u&&n.set(u,d)}),n}function Js(e,t,n){const r=mf(n),o=Ho(e);let a=[],i=[".gl3e div",".gl4c div",".gl5t div",".gl4m div"];o==="t"?(a=Array.from(e.querySelectorAll("div.itg.gld > div.gl1t")),i=[".gl5t div",".gl5t",".gl6t div","div"]):o==="e"?(a=Array.from(e.querySelectorAll("table.itg.glte tr")),i=[".gl3e div",".gl3e","td.gl2e div"]):o==="l"?(a=Array.from(e.querySelectorAll("table.itg.gltc tr")),i=[".gl4c div",".gl4c","td.gl4c"]):o==="m"||o==="p"?(a=Array.from(e.querySelectorAll("table.itg.gltm tr")),i=[".gl4m div",".gl4m","td.gl4m","td"]):a=Array.from(e.querySelectorAll("div.itg.gld > div.gl1t, table.itg tr"));const s=[];for(const d of a){const c=Cf(d,t,r,i);c&&s.push(c)}return s}function Qs(e,t){const n=['.searchnav a[href*="next="]',"#dnext","#unext"];for(const r of n){const o=e.querySelector(r);if(!o)continue;const a=o.getAttribute("href")?.trim()??"";if(!(!a||a==="#"||/^javascript:/i.test(a)))try{const i=new URL(a,t).href;if(i===t)continue;return i}catch{continue}}return null}function To(e,t){return e.map(n=>t?`${n.url} - ${n.title}`:n.url).join(`
`)}function Sf(e,t){return JSON.stringify({source_script:"exhentai-suite",source_site:t,date_generated:new Date().toISOString(),count:e.length,favorites:e},null,2)}function ye(e){if(e==null)return"";const t=String(e);return/[",\r\n]/.test(t)?`"${t.replace(/"/g,'""')}"`:t}function Ef(e){const t=[];for(const[n,r]of Object.entries(e))for(const o of r)t.push(n?`${n}:${o}`:o);return t.join("; ")}function $f(e){const t=[pf.join(",")];for(const n of e)t.push([ye(n.gid),ye(n.token),ye(n.url),ye(n.title),ye(n.category),ye(n.uploader),ye(n.rating),ye(n.pages),ye(n.dateUploaded),ye(n.dateFavorited),ye(n.favcat),ye(n.favcatTitle),ye(n.favnote),ye(n.thumbnail),ye(Ef(n.tags))].join(","));return t.join(`\r
`)}function No(e,t,n){const r=new Blob([t],{type:n}),o=URL.createObjectURL(r),a=document.createElement("a");a.href=o,a.download=e,a.style.display="none",document.body.appendChild(a);try{a.click()}finally{a.remove(),window.setTimeout(()=>URL.revokeObjectURL(o),1e3)}}const Lo=10,Af=1500,Tf=15e3;function Nf(){try{const e=window,t=e.AudioContext??e.webkitAudioContext;if(!t)return null;const n=new t,r=n.createOscillator(),o=n.createGain();return o.gain.value=0,r.connect(o),o.connect(n.destination),r.start(),n.state==="suspended"&&n.resume().catch(()=>{}),{stop:()=>{try{r.stop()}catch{}try{r.disconnect(),o.disconnect()}catch{}n.close().catch(()=>{})}}}catch{return null}}function Zs(e,t){return e<=0||t.aborted?Promise.resolve():new Promise(n=>{const r=window.setTimeout(()=>{t.removeEventListener("abort",o),n()},e),o=()=>{window.clearTimeout(r),t.removeEventListener("abort",o),n()};t.addEventListener("abort",o,{once:!0})})}function el(e,t,n){let r=0;for(const o of n)t.has(o.gid)||(t.add(o.gid),e.push(o),r+=1);return r}async function Lf(e,t,n,r,o){let a=new Error("Request failed");for(let i=1;i<=Lo;i+=1){if(r.aborted)throw new Error("Aborted");if(Ue())throw new At(Ut());try{const s=await Ae({method:"GET",url:e,priority:3,timeout:25e3});if(s.status>=200&&s.status<300)return{text:s.text,finalUrl:s.finalUrl||e};a=new Error(`HTTP ${s.status}`)}catch(s){if(s instanceof At)throw s;a=s instanceof Error?s:new Error("Request failed")}if(r.aborted)throw new Error("Aborted");if(i<Lo){const s=Math.min(Tf,Af*i);o({phase:"retrying",page:t,itemsCount:n,addedOnPage:0,currentUrl:e,message:`Retry ${i}/${Lo} after ${a.message} (waiting ${Math.round(s/1e3)}s)`}),await Zs(s,r)}}throw a}async function Mf(e){const{startUrl:t,delayMs:n,hideTable:r,signal:o,onProgress:a,onItems:i}=e,s=[],d=new Set,c=new Set([t]);let u=location.origin;try{u=new URL(t).origin}catch{}let p=null,f="";r&&(p=document.querySelector("table.itg, div.itg.gld"),p&&(f=p.style.display,p.style.display="none"));const g=Nf();try{let _=Xs(document,io()),b=1;const v=Js(document,_,u),m=el(s,d,v);if(i?.(s),a({phase:"running",page:b,itemsCount:s.length,addedOnPage:m,currentUrl:t,message:`Page ${b}: parsed ${m} items (total ${s.length})`}),o.aborted)return a({phase:"stopped",page:b,itemsCount:s.length,addedOnPage:0,currentUrl:t,message:`Stopped at page ${b} (${s.length} items)`}),s;let L=Qs(document,t);for(;L&&!o.aborted&&!(c.has(L)||(c.add(L),await Zs(n+Math.floor(Math.random()*400),o),o.aborted));){const P=b+1;let S;try{S=await Lf(L,P,s.length,o,a)}catch(I){if(o.aborted)break;const R=I instanceof Error?I.message:"Request failed";return a({phase:"error",page:P,itemsCount:s.length,addedOnPage:0,currentUrl:L,message:`Failed on page ${P}: ${R}`}),s}if(o.aborted)break;const y=Tt(S.text);_.size===0&&(_=Xs(y,io()));const A=Js(y,_,u),C=el(s,d,A);if(b=P,i?.(s),a({phase:"running",page:b,itemsCount:s.length,addedOnPage:C,currentUrl:S.finalUrl,message:`Page ${b}: parsed ${C} items (total ${s.length})`}),A.length===0)break;L=Qs(y,S.finalUrl)}return o.aborted?a({phase:"stopped",page:b,itemsCount:s.length,addedOnPage:0,currentUrl:L??t,message:`Stopped at page ${b} (${s.length} items)`}):a({phase:"done",page:b,itemsCount:s.length,addedOnPage:0,currentUrl:t,message:`Completed ${b} pages (${s.length} items)`}),s}finally{g?.stop(),p&&(p.style.display=f)}}const Rf="ehx-fav-export",If=/[?&](page|prev|next|jump)=/i,Df=`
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
`;let ut=null,Be=null,on=null;function Mo(){on!==null&&(window.clearTimeout(on),on=null)}function Ro(e){const t=xe(),n=new Date().toISOString().slice(0,19).replace(/[:T]/g,"-");return`${t}-favorites-${n}.${e}`}function zf(){const e=new Date,t=String(e.getHours()).padStart(2,"0"),n=String(e.getMinutes()).padStart(2,"0"),r=String(e.getSeconds()).padStart(2,"0");return`${t}:${n}:${r}`}function tl(){if(Mo(),Be&&(Be.abort(),Be=null),ut){const e=ut;ut=null,e.isOpen()&&e.close()}}function Io(){if(ut&&ut.isOpen())return;ht({mode:"adopted"}),ke(Rf,Df);let e=[],t=!0,n=!1;const o=If.test(location.search)?Fa({variant:"warning",title:l("fav.warnOffset")}):null,a=F({label:l("fav.start"),variant:"default",size:"sm"}),i=xc({className:"ehx-favexp-select",ariaLabel:l("fav.delay"),value:"2000",options:[{value:"1500",label:"1500 ms"},{value:"2000",label:"2000 ms"},{value:"3000",label:"3000 ms"},{value:"5000",label:"5000 ms"}]}),s=pe({id:"ehx-favexp-hide-table",checked:!1,ariaLabel:l("fav.hideTable")}),d=h("label",{className:"ehx-favexp-switch-label"},[s,h("span",{textContent:l("fav.hideTable")})]),c=Vc({value:0,max:100,ariaLabel:l("fav.title")}),u=h("span",{textContent:l("fav.idle")}),p=h("span",{textContent:`0 ${l("fav.pages")} / 0 ${l("fav.items")}`}),f=h("div",{className:"ehx-favexp-log"});f.setAttribute("role","log"),f.setAttribute("aria-live","polite");const g=ft({rows:10,readOnly:!0,resize:"vertical",className:"ehx-favexp-preview",placeholder:l("fav.idle"),ariaLabel:l("fav.title")}),_=F({label:l("fav.toggleTitles"),variant:"outline",size:"sm",disabled:!0}),b=F({label:l("common.copy"),variant:"secondary",size:"sm",disabled:!0}),v=F({label:l("fav.downloadTxt"),variant:"default",size:"sm",disabled:!0}),m=F({label:l("fav.downloadJson"),variant:"default",size:"sm",disabled:!0}),L=F({label:l("fav.downloadCsv"),variant:"default",size:"sm",disabled:!0});function P(M){const q=h("div",{className:"ehx-favexp-log-line",textContent:`[${zf()}] ${M}`});f.appendChild(q),f.scrollTop=f.scrollHeight}function S(){const M=e.length>0;g.value=M?To(e,t):"",_.disabled=!M,b.disabled=!M,v.disabled=!M,m.disabled=!M,L.disabled=!M}function y(M){n=M,i.disabled=M,s.disabled=M,a.textContent="",a.appendChild(h("span",{textContent:l(M?"fav.stop":"fav.start")})),a.className=M?"ehx-ui-btn ehx-ui-btn--destructive ehx-ui-btn--size-sm":"ehx-ui-btn ehx-ui-btn--default ehx-ui-btn--size-sm"}function A(M){p.textContent=`${M.page} ${l("fav.pages")} / ${M.itemsCount} ${l("fav.items")}`,P(M.message),M.phase==="running"||M.phase==="retrying"?(u.textContent=`${l("fav.running")}...`,Ct(c,null)):M.phase==="done"?(u.textContent=l("fav.done"),Ct(c,M.itemsCount>0?100:0),M.itemsCount===0&&P(l("fav.noHits"))):M.phase==="stopped"?(u.textContent=l("fav.stopped"),Ct(c,0)):M.phase==="error"&&(u.textContent=M.message,Ct(c,0))}function C(){if(n)return;e=[],f.textContent="",S();const M=new AbortController;Be=M,y(!0),Ct(c,null);const q=Number.parseInt(i.value,10),K=Number.isFinite(q)?q:1500,z=_n(s);Mf({startUrl:location.href,delayMs:K,hideTable:z,signal:M.signal,onProgress:A,onItems:J=>{e=J.slice(),S()}}).finally(()=>{Be===M&&(Be=null),y(!1)})}function I(){Be&&Be.abort()}a.addEventListener("click",()=>{n?I():C()}),_.addEventListener("click",()=>{t=!t,S()}),b.addEventListener("click",()=>{if(e.length===0)return;pt(To(e,t))&&(X({title:l("common.copied"),duration:2e3}),Mo(),b.textContent="",b.appendChild(h("span",{textContent:l("common.copied")})),on=window.setTimeout(()=>{on=null,b.textContent="",b.appendChild(h("span",{textContent:l("common.copy")}))},1500))}),v.addEventListener("click",()=>{e.length!==0&&No(Ro("txt"),To(e,t),"text/plain;charset=utf-8")}),m.addEventListener("click",()=>{e.length!==0&&No(Ro("json"),Sf(e,xe()),"application/json;charset=utf-8")}),L.addEventListener("click",()=>{e.length!==0&&No(Ro("csv"),$f(e),"text/csv;charset=utf-8")});const R=h("div",{className:"ehx-favexp-stack"},[o,h("div",{className:"ehx-favexp-controls"},[a,h("div",{className:"ehx-favexp-field"},[h("span",{textContent:l("fav.delay")}),i]),d]),c,h("div",{className:"ehx-favexp-status"},[u,p]),f,g]),V=h("div",{className:"ehx-favexp-footer"},[_,h("div",{className:"ehx-favexp-footer-spacer"}),b,v,m,L]),O=Ht({title:l("fav.title"),size:"lg",content:R,footer:[V],onClose:()=>{Mo(),Be&&(Be.abort(),Be=null),ut===O&&(ut=null)}});ut=O,O.open()}function Of(e){const t=document.querySelector("#nb");if(t){const r=h("a",{href:"#",textContent:l("fav.exportBtn"),onClick:a=>{a.preventDefault(),Io()}});r.setAttribute("role","button");const o=h("div",{dataset:{ehxFavExport:"1"}},[r]);t.appendChild(o),e.onCleanup(()=>{o.remove()});return}const n=document.querySelector(".ido > .nosel");if(n){ht({mode:"adopted"});const r=F({label:l("fav.exportBtn"),size:"sm",variant:"outline",onClick:()=>Io()}),o=zt([r],{theme:"dark"});o.dataset.ehxFavExport="1",o.style.display="inline-flex",o.style.margin="4px",n.appendChild(o),e.onCleanup(()=>{o.remove()})}}const Hf=[uf,$u,Ch,nf,op,Wp,{id:"favorites.export",name:()=>l("mod.favorites.export.name"),description:()=>l("mod.favorites.export.desc"),sites:["exhentai","ehentai"],pages:["favorites"],defaultEnabled:!0,mount(e){Of(e),e.onCleanup(()=>{tl()})},unmount(){tl()},menuCommands(){return[{id:"favorites.export.open",label:()=>l("fav.exportBtn"),action:Io}]}}];function qf(){hd(),_d(Hf),xd(),Bt(()=>{Er(),Gs()?.rerender()});const e=()=>{Ya(),Er(),Hr()};document.readyState==="loading"?document.addEventListener("DOMContentLoaded",e,{once:!0}):e()}qf()})();

  } catch (error) {
    console.error("[EHX] failed to start", error);
  }
})();
