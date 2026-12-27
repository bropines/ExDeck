// ==UserScript==
// @name         ExHentai Auth Guard
// @namespace    https://github.com/bropines/exhentai-auth-userscript
// @version      1.2.1
// @description  Modular ExHentai / E-Hentai suite: auth & cookie guard, shadcn/ui theme, tag autocomplete & chips, visited tracker & regex filters, infinite scroll & perks, page enhancer, and favorites export.
// @author       bropines
// @homepageURL  https://github.com/bropines/exhentai-auth-userscript
// @supportURL   https://github.com/bropines/exhentai-auth-userscript/issues
// @updateURL    https://raw.githubusercontent.com/bropines/exhentai-auth-userscript/main/exhentai-auth.user.js
// @downloadURL  https://raw.githubusercontent.com/bropines/exhentai-auth-userscript/main/exhentai-auth.user.js
// @match        https://exhentai.org/*
// @match        https://e-hentai.org/*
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
(function(){"use strict";function zo(){return typeof GM_cookie<"u"&&typeof GM_cookie.list=="function"&&typeof GM_cookie.set=="function"}function el(e,t){try{return typeof GM_getValue!="function"?t:GM_getValue(e,t)}catch{return t}}function tl(e,t){try{typeof GM_setValue=="function"&&GM_setValue(e,t)}catch{}}function pt(e){try{if(typeof GM_setClipboard=="function")return GM_setClipboard(e),!0}catch{}return!1}function qn(e){return new Promise(t=>{if(!zo()||!GM_cookie){t(null);return}try{GM_cookie.list(e,(n,r)=>{if(r||!Array.isArray(n)){t(null);return}t(n)})}catch{t(null)}})}function nl(e){return new Promise(t=>{if(!zo()||!GM_cookie){t(!1);return}try{GM_cookie.set(e,n=>t(!n))}catch{t(!1)}})}function an(e){return new Promise((t,n)=>{if(typeof GM_xmlhttpRequest!="function"){n(new Error("GM_xmlhttpRequest unavailable"));return}GM_xmlhttpRequest({withCredentials:!0,timeout:15e3,...e,onload:r=>t(r),onerror:()=>n(new Error("Network request failed")),ontimeout:()=>n(new Error("Request timed out"))})})}function rl(e,t){try{if(typeof GM_registerMenuCommand=="function")return GM_registerMenuCommand(e,t)}catch{}return null}function ol(e){if(e!==null)try{typeof GM_unregisterMenuCommand=="function"&&GM_unregisterMenuCommand(e)}catch{}}function al(e,t){console.warn(`[EHX:${e}] ${t}`)}function il(e,t,n){n!==void 0?console.error(`[EHX:${e}] ${t}`,n):console.error(`[EHX:${e}] ${t}`)}function be(e=location.hostname){const t=e.toLowerCase();return t==="exhentai.org"||t.endsWith(".exhentai.org")?"exhentai":t==="forums.e-hentai.org"?"forums":t==="e-hentai.org"||t.endsWith(".e-hentai.org")?"ehentai":"other"}const sl=new Set(["/doujinshi","/manga","/artistcg","/gamecg","/western","/non-h","/imageset","/cosplay","/asianporn","/misc"]);function Oo(e=location){const t=be(e.hostname),n=e.pathname;if(n.includes("/bounce_login.php"))return"bounceLogin";if(n.startsWith("/uconfig.php"))return"uconfig";if(n.startsWith("/mytags"))return"mytags";if(n.startsWith("/favorites.php"))return"favorites";if(n.startsWith("/torrents.php")||n.startsWith("/gallerytorrents.php"))return"torrents";if(n.startsWith("/toplist.php"))return"toplist";if(t==="forums")return/[?&]act=Login/i.test(e.search)?"forumLogin":"forum";if(t==="exhentai"||t==="ehentai"){if(/^\/g\/\d+\/[a-f0-9]+/i.test(n))return"galleryDetail";if(/^\/s\/[a-f0-9]+\/\d+-\d+/i.test(n))return"reader";if(/^\/mpv\/\d+\/[a-f0-9]+/i.test(n))return"mpv";if(n==="/"||n==="/watched"||n==="/popular"||sl.has(n.toLowerCase())||n.startsWith("/tag/")||n.startsWith("/uploader/"))return"galleryList"}return"other"}function Ho(e=document){return e.querySelector("div.itg.gld")?"t":e.querySelector("table.itg.glte")?"e":e.querySelector("table.itg.gltc")?"l":e.querySelector("table.itg.gltm")?e.querySelector('.searchnav select option[selected], [onchange*="inline_set=dm_"] option:checked')?.value==="p"?"p":"m":null}function qo(e){return e==="galleryList"||e==="favorites"}function Bo(e){try{const t=new URL(e);if(t.protocol!=="https:")return!1;const n=be(t.hostname);return n==="exhentai"||n==="ehentai"||n==="forums"}catch{return!1}}const Bn=new Set;function Pe(e,t){const n=el(e,void 0);if(n==null)return t;if(typeof n=="string"&&typeof t!="string")try{return JSON.parse(n)}catch{return t}return n}function xe(e,t){tl(e,t===null||typeof t=="string"||typeof t=="number"||typeof t=="boolean"?t:JSON.stringify(t));for(const r of Bn)try{r(e,t)}catch{}}function ll(e){return Bn.add(e),()=>Bn.delete(e)}function ot(e,t,n){return Pe(`mod.${e}.${t}`,n)}function Fe(e,t,n){xe(`mod.${e}.${t}`,n)}function sn(e,t){const n=Pe(`mod.${e}.state`,{});return{...t,...n&&typeof n=="object"?n:{}}}function Fn(e,t,n){const r={...sn(e,t),...n};return xe(`mod.${e}.state`,r),r}const cl={close:"Close",dismiss:"Dismiss",notifications:"Notifications",search:"Search",noResults:"Nothing found",colorShade:"Shade",colorHue:"Hue",colorPick:"Pick from the screen",preview:"Preview",viewer:"Image viewer",previous:"Previous image",next:"Next image",imageFailed:"The image did not load",expand:"Show labels",collapse:"Icons only",sections:"Sections"};let b="uik";const ln={prefix:b,strings:{},icons:null,root:null,container:null,followFullscreen:!0,hostZIndex:2147483e3},dl=/^[a-z][a-z0-9]*$/;function ul(e){if(e.prefix!==void 0){if(!dl.test(e.prefix))throw new Error(`pinus-ui-kit: bad prefix "${e.prefix}"`);b=e.prefix}Object.assign(ln,e,{prefix:b,strings:{...ln.strings,...e.strings??{}}})}function It(){return ln}function Re(e){return e==null?"":typeof e=="function"?e():e}function Dt(e){return Re(ln.strings[e]??cl[e])}const pl="__P__",_l=e=>e.startsWith("--")?e:e.replace(/[A-Z]/g,t=>`-${t.toLowerCase()}`);function Fo(e,t,n){let r=`${n}${e} {
`;for(const[o,a]of Object.entries(t))r+=`${n}  ${_l(o)}: ${a};
`;return`${r}${n}}
`}function oe(e){let t="";for(const[n,r]of Object.entries(e))if(n.startsWith("@media")||n.startsWith("@supports")||n.startsWith("@keyframes")||n.startsWith("@container")){t+=`${n} {
`;for(const[o,a]of Object.entries(r))t+=Fo(o,a,"  ");t+=`}
`}else t+=Fo(n,r,"");return t}function Un(e,t){return e.split(pl).join(t)}const fl=e=>/HTML$/.test(e);function Uo(e,t){for(const n of t)n==null||n===!1||n===""||e.appendChild(typeof n=="string"?document.createTextNode(n):n)}function p(e,t={},n=[]){const r=document.createElement(e);for(const[o,a]of Object.entries(t))if(a!==void 0){if(fl(o))throw new Error(`pinus-ui-kit: el() does not take ${o}`);if(o==="style"&&typeof a=="object"&&a!==null)Object.assign(r.style,a);else if(o==="dataset"&&typeof a=="object"&&a!==null)for(const[i,s]of Object.entries(a))r.dataset[i]=String(s);else o.startsWith("on")&&typeof a=="function"?r.addEventListener(o.slice(2).toLowerCase(),a):r[o]=a}return Uo(r,n),r}const hl="http://www.w3.org/2000/svg";function at(e,t={},n=[]){const r=document.createElementNS(hl,e);for(const[o,a]of Object.entries(t))if(a!==void 0){if(o==="style")throw new Error("pinus-ui-kit: svgEl() does not take a style attribute");r.setAttribute(o,String(a))}return Uo(r,n),r}const jn=e=>!!e&&e.nodeType===1,Q=e=>["path",{d:e}],gl={x:[Q("M18 6 6 18"),Q("m6 6 12 12")],check:[Q("M20 6 9 17l-5-5")],"chevron-down":[Q("m6 9 6 6 6-6")],"chevron-up":[Q("m18 15-6-6-6 6")],"chevron-left":[Q("m15 18-6-6 6-6")],"chevron-right":[Q("m9 18 6-6-6-6")],"chevrons-up-down":[Q("m7 15 5 5 5-5"),Q("m7 9 5-5 5 5")],search:[["circle",{cx:11,cy:11,r:8}],Q("m21 21-4.3-4.3")],"loader-circle":[Q("M21 12a9 9 0 1 1-6.219-8.56")],"circle-x":[["circle",{cx:12,cy:12,r:10}],Q("m15 9-6 6"),Q("m9 9 6 6")],"triangle-alert":[Q("m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3"),Q("M12 9v4"),Q("M12 17h.01")],info:[["circle",{cx:12,cy:12,r:10}],Q("M12 16v-4"),Q("M12 8h.01")],pipette:[Q("m2 22 1-1h3l9-9"),Q("M3 21v-3l9-9"),Q("m15 6 3.4-3.4a2.1 2.1 0 1 1 3 3L18 9l.4.4a2.1 2.1 0 1 1-3 3l-3.8-3.8a2.1 2.1 0 1 1 3-3l.4.4Z")],copy:[["rect",{width:14,height:14,x:8,y:8,rx:2,ry:2}],Q("M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2")],plus:[Q("M5 12h14"),Q("M12 5v14")],minus:[Q("M5 12h14")],eye:[Q("M2.062 12.348a1 1 0 0 1 0-.696 10.75 10.75 0 0 1 19.876 0 1 1 0 0 1 0 .696 10.75 10.75 0 0 1-19.876 0"),["circle",{cx:12,cy:12,r:3}]],menu:[Q("M4 12h16"),Q("M4 6h16"),Q("M4 18h16")],"panel-left":[["rect",{width:18,height:18,x:3,y:3,rx:2}],Q("M9 3v18")],image:[["rect",{width:18,height:18,x:3,y:3,rx:2,ry:2}],["circle",{cx:9,cy:9,r:2}],Q("m21 15-3.086-3.086a2 2 0 0 0-2.828 0L6 21")],settings:[Q("M12.22 2h-.44a2 2 0 0 0-2 2v.18a2 2 0 0 1-1 1.73l-.43.25a2 2 0 0 1-2 0l-.15-.08a2 2 0 0 0-2.73.73l-.22.38a2 2 0 0 0 .73 2.73l.15.1a2 2 0 0 1 1 1.72v.51a2 2 0 0 1-1 1.74l-.15.09a2 2 0 0 0-.73 2.73l.22.38a2 2 0 0 0 2.73.73l.15-.08a2 2 0 0 1 2 0l.43.25a2 2 0 0 1 1 1.73V20a2 2 0 0 0 2 2h.44a2 2 0 0 0 2-2v-.18a2 2 0 0 1 1-1.73l.43-.25a2 2 0 0 1 2 0l.15.08a2 2 0 0 0 2.73-.73l.22-.39a2 2 0 0 0-.73-2.73l-.15-.08a2 2 0 0 1-1-1.74v-.5a2 2 0 0 1 1-1.74l.15-.09a2 2 0 0 0 .73-2.73l-.22-.38a2 2 0 0 0-2.73-.73l-.15.08a2 2 0 0 1-2 0l-.43-.25a2 2 0 0 1-1-1.73V4a2 2 0 0 0-2-2z"),["circle",{cx:12,cy:12,r:3}]]};function ml(e,t){const n=gl[e];if(!n)return null;const r=at("svg",{class:t,xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor","stroke-width":2,"stroke-linecap":"round","stroke-linejoin":"round","aria-hidden":"true"});for(const[o,a]of n)r.appendChild(at(o,a));return r}function bl(e,t){for(const n of t.split(/\s+/))n&&e.classList.add(n)}function he(e,t){const n=[`${b}-ui-icon`,t].filter(Boolean).join(" "),r=It().icons?.(e,n);return r?(bl(r,n),r):ml(e,n)??at("svg",{class:n,viewBox:"0 0 24 24","aria-hidden":"true"})}function Z(e,t,n){return{id:e,order:t,css:n}}const Wn=new Map,Kn=new Map,Vn=new Set;let xl=1e4;function jo(){Vn.forEach(e=>e.update())}function ie(...e){let t=!1;for(const n of e)Wn.has(n.id)||(Wn.set(n.id,n),t=!0);t&&jo()}function vl(e,t){const n=Kn.get(e);n?.css!==t&&(Kn.set(e,{id:e,order:n?.order??xl++,css:t}),jo())}function Wo(){const e=[...Wn.values()].sort((n,r)=>n.order-r.order).map(n=>n.css),t=[...Kn.values()].sort((n,r)=>n.order-r.order).map(n=>n.css);return Un([...e,...t].join(`
`),b)}function Ko(e){return Vn.add(e),e.update(),()=>Vn.delete(e)}function ce(...e){return e.filter(Boolean).join(" ")}let yl=0;function Gn(e="ui"){return`${e}-${++yl}`}function Yn(e){const t=typeof e=="function"?e():e;return Array.isArray(t)?t:[t]}function wl(e){return Yn(e).filter(t=>!!t)}function Vo(){let e=document.activeElement;for(;e?.shadowRoot?.activeElement;)e=e.shadowRoot.activeElement;return e}function kl(){return typeof window.matchMedia=="function"&&window.matchMedia("(prefers-reduced-motion: reduce)").matches}function Pl(e){const t=[];let n=0,r=0;for(let o=0;o<e.length;o++){const a=e[o];a==="("?n++:a===")"?n--:a===","&&n===0&&(t.push(e.slice(r,o).trim()),r=o+1)}return t.push(e.slice(r).trim()),t}function Sl(e,t=b){const n=`.${t}-ui-`,r=Un(":is(.__P__-scope, .__P__-scope *)",t);return e.replace(/([^{};]+)\{/g,(o,a)=>{const i=/^(\s*)([\s\S]*?)(\s*)$/.exec(a),s=i?.[1]??"",d=i?.[2]??"",c=i?.[3]??"";if(!d||d.startsWith("@")||!d.includes(n))return o;const u=Pl(d).map(_=>_.startsWith(n)?_.replace(/^\.[\w-]+/,f=>f+r):_);return`${s}${u.join(", ")}${c}{`})}const Ke=(e,t,n=2)=>`url("data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="${t}" stroke-width="${n}" stroke-linecap="round" stroke-linejoin="round">${e}</svg>`)}")`,Xn='<path d="m6 9 6 6 6-6"/>',Jn='<path d="M20 6 9 17l-5-5"/>',Qn='<path d="M5 12h14"/>',Go="Inter, ui-sans-serif, system-ui, -apple-system, 'Segoe UI', Roboto, 'Helvetica Neue', Arial, 'Noto Sans', sans-serif",cn={"--__P__-background":"#09090b","--__P__-foreground":"#fafafa","--__P__-card":"#09090b","--__P__-card-foreground":"#fafafa","--__P__-popover":"#09090b","--__P__-popover-foreground":"#fafafa","--__P__-primary":"#fafafa","--__P__-primary-foreground":"#18181b","--__P__-secondary":"#27272a","--__P__-secondary-foreground":"#fafafa","--__P__-muted":"#27272a","--__P__-muted-foreground":"#a1a1aa","--__P__-accent":"#27272a","--__P__-accent-foreground":"#fafafa","--__P__-destructive":"#7f1d1d","--__P__-destructive-foreground":"#fafafa","--__P__-danger":"#f87171","--__P__-success":"#22c55e","--__P__-warning":"#f59e0b","--__P__-border":"#27272a","--__P__-input":"#27272a","--__P__-ring":"#d4d4d8","--__P__-overlay":"rgba(0, 0, 0, 0.8)","--__P__-shadow":"0 10px 15px -3px rgba(0,0,0,0.4), 0 4px 6px -4px rgba(0,0,0,0.4)","--__P__-chevron":Ke(Xn,"#a1a1aa"),"--__P__-check":Ke(Jn,"#18181b",3),"--__P__-dash":Ke(Qn,"#18181b",3),colorScheme:"dark"},Zn={"--__P__-background":"#ffffff","--__P__-foreground":"#09090b","--__P__-card":"#ffffff","--__P__-card-foreground":"#09090b","--__P__-popover":"#ffffff","--__P__-popover-foreground":"#09090b","--__P__-primary":"#18181b","--__P__-primary-foreground":"#fafafa","--__P__-secondary":"#f4f4f5","--__P__-secondary-foreground":"#18181b","--__P__-muted":"#f4f4f5","--__P__-muted-foreground":"#71717a","--__P__-accent":"#f4f4f5","--__P__-accent-foreground":"#18181b","--__P__-destructive":"#ef4444","--__P__-destructive-foreground":"#fafafa","--__P__-danger":"#dc2626","--__P__-success":"#16a34a","--__P__-warning":"#d97706","--__P__-border":"#e4e4e7","--__P__-input":"#e4e4e7","--__P__-ring":"#18181b","--__P__-overlay":"rgba(0, 0, 0, 0.5)","--__P__-shadow":"0 10px 15px -3px rgba(0,0,0,0.1), 0 4px 6px -4px rgba(0,0,0,0.1)","--__P__-chevron":Ke(Xn,"#71717a"),"--__P__-check":Ke(Jn,"#fafafa",3),"--__P__-dash":Ke(Qn,"#fafafa",3),colorScheme:"light"},Yo=(e,t)=>{const n={};for(const[r,o]of Object.entries(e))r.startsWith("--")&&(n[Un(r,t)]=o);return n};function Cl(e,t=b){return Yo(e==="light"?Zn:cn,t)}const $l=Go;function El(e,t,n=b){return Yo({"--__P__-chevron":Ke(Xn,t),"--__P__-check":Ke(Jn,e,3),"--__P__-dash":Ke(Qn,e,3)},n)}const Al=Z("token",10,oe({":host, .__P__-scope, .__P__-tokens":{...cn,"--__P__-radius":"8px","--__P__-font":Go},':host([data-theme="light"]), :is(.__P__-scope, .__P__-tokens):is([data-theme="light"], .__P__-theme-light)':Zn,':is(.__P__-scope, .__P__-tokens):is([data-theme="dark"], .__P__-theme-dark)':cn})),Tl=Z("theme-extra",15,oe({':host([data-theme="dark"])':cn,"@media (prefers-color-scheme: light)":{':host([data-theme="system"]), :is(.__P__-scope, .__P__-tokens)[data-theme="system"]':Zn}})),ue=e=>`:host ${e}, .__P__-scope ${e}`,Xo=`${ue("*")}, ${ue("*::before")}, ${ue("*::after")}`,Nl=Z("base",20,oe({":host":{all:"initial"},":host, .__P__-scope":{fontFamily:"var(--__P__-font)",fontSize:"14px",fontWeight:400,lineHeight:1.5,letterSpacing:"normal",textAlign:"left",textTransform:"none",color:"var(--__P__-foreground)",WebkitFontSmoothing:"antialiased",MozOsxFontSmoothing:"grayscale"},[Xo]:{boxSizing:"border-box",borderWidth:0,borderStyle:"solid",borderColor:"var(--__P__-border)"},[ue("*")]:{scrollbarWidth:"thin",scrollbarColor:"var(--__P__-border) transparent"},[ue("*::-webkit-scrollbar")]:{width:"10px",height:"10px"},[ue("*::-webkit-scrollbar-track")]:{background:"transparent"},[ue("*::-webkit-scrollbar-button")]:{display:"none"},[ue("*::-webkit-scrollbar-thumb")]:{background:"var(--__P__-border)",borderRadius:"9999px",border:"3px solid transparent",backgroundClip:"padding-box"},[ue("*::-webkit-scrollbar-thumb:hover")]:{backgroundColor:"var(--__P__-muted-foreground)"},[ue(":where(button, input, select, textarea)")]:{font:"inherit",color:"inherit",letterSpacing:"inherit",textTransform:"none",textShadow:"none",boxShadow:"none",margin:0,padding:0,background:"transparent",minWidth:0,minHeight:0,maxWidth:"none",float:"none"},[ue(":where(button)")]:{cursor:"pointer",lineHeight:"inherit"},[ue(":where(h1, h2, h3, h4, h5, h6, p, ul, ol, figure)")]:{margin:0,padding:0,font:"inherit"},[ue(":where(a)")]:{color:"inherit",textDecoration:"inherit"},[ue(":focus-visible")]:{outline:"2px solid var(--__P__-ring)",outlineOffset:"2px"},[ue(":focus:not(:focus-visible)")]:{outline:"none"},[ue("svg.__P__-ui-icon")]:{display:"inline-block",width:"16px",height:"16px",flexShrink:0,fill:"none",stroke:"currentColor",pointerEvents:"none"},[ue(".__P__-ui-spin")]:{animation:"__P__-ui-spin 1s linear infinite"},[ue(".__P__-ui-sr-only")]:{position:"absolute",width:"1px",height:"1px",padding:0,margin:"-1px",overflow:"hidden",clip:"rect(0, 0, 0, 0)",whiteSpace:"nowrap"},[ue(".__P__-ui-muted")]:{color:"var(--__P__-muted-foreground)"},[ue(".__P__-ui-stack")]:{display:"flex",flexDirection:"column",gap:"16px"},[ue(".__P__-ui-row")]:{display:"flex",alignItems:"center",flexWrap:"wrap",gap:"8px"},"@keyframes __P__-ui-spin":{to:{transform:"rotate(360deg)"}},"@keyframes __P__-ui-fade-in":{from:{opacity:0},to:{opacity:1}},"@keyframes __P__-ui-pop-in":{from:{opacity:0,transform:"scale(0.96)"},to:{opacity:1,transform:"scale(1)"}},"@keyframes __P__-ui-slide-up":{from:{opacity:0,transform:"translateY(16px)"},to:{opacity:1,transform:"translateY(0)"}},"@media (prefers-reduced-motion: reduce)":{[Xo]:{animationDuration:"0.01ms !important",transitionDuration:"0.01ms !important"}}})),Jo=[Z("viewport",0,`:host, :root { --__P__-vh: 1vh; }
@supports (height: 1dvh) {
  :host, :root { --__P__-vh: 1dvh; }
}
`),Al,Tl,Nl],er=(e,t)=>`color-mix(in srgb, var(${e}) ${t}%, transparent)`,Qo=Z("button",100,oe({".__P__-ui-btn":{display:"inline-flex",alignItems:"center",justifyContent:"center",gap:"8px",height:"36px",padding:"0 16px",borderRadius:"calc(var(--__P__-radius) - 2px)",border:"1px solid transparent",fontSize:"14px",fontWeight:500,lineHeight:1,whiteSpace:"nowrap",textDecoration:"none",userSelect:"none",cursor:"pointer",transition:"background-color 0.15s, color 0.15s, border-color 0.15s, opacity 0.15s"},'.__P__-ui-btn:disabled, .__P__-ui-btn[aria-disabled="true"]':{opacity:.5,pointerEvents:"none"},".__P__-ui-btn[data-loading]":{opacity:.7},".__P__-ui-btn--default":{background:"var(--__P__-primary)",color:"var(--__P__-primary-foreground)",boxShadow:"0 1px 2px rgba(0,0,0,0.1)"},".__P__-ui-btn--default:hover":{background:er("--__P__-primary",90)},".__P__-ui-btn--secondary":{background:"var(--__P__-secondary)",color:"var(--__P__-secondary-foreground)"},".__P__-ui-btn--secondary:hover":{background:er("--__P__-secondary",80)},".__P__-ui-btn--outline":{background:"var(--__P__-background)",color:"var(--__P__-foreground)",borderColor:"var(--__P__-input)",boxShadow:"0 1px 2px rgba(0,0,0,0.05)"},".__P__-ui-btn--outline:hover, .__P__-ui-btn--ghost:hover":{background:"var(--__P__-accent)",color:"var(--__P__-accent-foreground)"},".__P__-ui-btn--ghost":{background:"transparent",color:"var(--__P__-foreground)"},".__P__-ui-btn--destructive":{background:"var(--__P__-destructive)",color:"var(--__P__-destructive-foreground)"},".__P__-ui-btn--destructive:hover":{background:er("--__P__-destructive",90)},".__P__-ui-btn--link":{background:"transparent",color:"var(--__P__-primary)",textUnderlineOffset:"4px",padding:"0 4px"},".__P__-ui-btn--link:hover":{textDecoration:"underline"},".__P__-ui-btn--size-sm":{height:"32px",padding:"0 12px",fontSize:"13px",gap:"6px"},".__P__-ui-btn--size-lg":{height:"40px",padding:"0 32px"},".__P__-ui-btn--size-icon":{width:"36px",padding:0},".__P__-ui-btn__spinner + .__P__-ui-icon":{display:"none"}})),tr={display:"flex",width:"100%",height:"36px",padding:"4px 12px",border:"1px solid var(--__P__-input)",borderRadius:"calc(var(--__P__-radius) - 2px)",background:"transparent",color:"var(--__P__-foreground)",fontSize:"14px",lineHeight:"20px",boxShadow:"0 1px 2px rgba(0,0,0,0.05)",outline:"none",transition:"border-color 0.15s, box-shadow 0.15s"},nr=e=>({[`${e}::placeholder`]:{color:"var(--__P__-muted-foreground)",opacity:1},[`${e}:focus-visible`]:{outline:"none",borderColor:"var(--__P__-ring)",boxShadow:"0 0 0 1px var(--__P__-ring)"},[`${e}:disabled`]:{cursor:"not-allowed",opacity:.5},[`${e}[aria-invalid="true"]`]:{borderColor:"var(--__P__-danger)"},[`${e}[aria-invalid="true"]:focus-visible`]:{boxShadow:"0 0 0 1px var(--__P__-danger)"}}),rr=Z("input",110,oe({".__P__-ui-input":tr,...nr(".__P__-ui-input"),'.__P__-ui-input[type="file"]':{padding:"6px 12px",fontSize:"13px"},".__P__-ui-input::file-selector-button":{border:0,background:"transparent",color:"var(--__P__-foreground)",fontWeight:500,marginRight:"8px"}})),Ll=Z("textarea",120,oe({".__P__-ui-textarea":{...tr,height:"auto",minHeight:"60px",padding:"8px 12px",resize:"vertical",fontFamily:"inherit"},...nr(".__P__-ui-textarea")})),Ml=Z("select",130,oe({".__P__-ui-select":{...tr,appearance:"none",WebkitAppearance:"none",paddingRight:"32px",backgroundImage:"var(--__P__-chevron)",backgroundRepeat:"no-repeat",backgroundPosition:"right 10px center",backgroundSize:"16px",cursor:"pointer",textOverflow:"ellipsis",whiteSpace:"nowrap",overflow:"hidden",minWidth:0},...nr(".__P__-ui-select"),".__P__-ui-select option":{background:"var(--__P__-popover)",color:"var(--__P__-popover-foreground)"},"@supports (appearance: base-select)":{".__P__-ui-select, .__P__-ui-select::picker(select)":{appearance:"base-select"},".__P__-ui-select":{display:"flex",alignItems:"center"},".__P__-ui-select selectedcontent, .__P__-ui-select > button":{display:"block",minWidth:0,overflow:"hidden",textOverflow:"ellipsis",whiteSpace:"nowrap"},".__P__-ui-select::picker-icon":{display:"none"},".__P__-ui-select::picker(select)":{marginBlock:"4px",padding:"4px",border:"1px solid var(--__P__-border)",borderRadius:"var(--__P__-radius)",background:"var(--__P__-popover)",color:"var(--__P__-popover-foreground)",boxShadow:"var(--__P__-shadow)",maxHeight:"min(320px, calc(60 * var(--__P__-vh, 1vh)))",overflowY:"auto",scrollbarWidth:"thin"},".__P__-ui-select option":{display:"flex",alignItems:"center",gap:"8px",minHeight:"32px",padding:"6px 8px",borderRadius:"calc(var(--__P__-radius) - 2px)",background:"transparent",fontSize:"14px",cursor:"pointer"},".__P__-ui-select option:is(:hover, :focus-visible)":{background:"var(--__P__-accent)",color:"var(--__P__-accent-foreground)",outline:"none"},".__P__-ui-select option:checked":{fontWeight:500},".__P__-ui-select option::checkmark":{order:1,marginLeft:"auto",color:"var(--__P__-primary)"},".__P__-ui-select option:disabled":{opacity:.5,cursor:"default"}}})),Rl=Z("switch",150,oe({".__P__-ui-switch":{display:"inline-flex",alignItems:"center",flexShrink:0,width:"36px",height:"20px",border:"2px solid transparent",borderRadius:"9999px",background:"var(--__P__-input)",boxShadow:"0 1px 2px rgba(0,0,0,0.05)",cursor:"pointer",transition:"background-color 0.15s"},'.__P__-ui-switch[aria-checked="true"]':{background:"var(--__P__-primary)"},".__P__-ui-switch:disabled":{cursor:"not-allowed",opacity:.5},".__P__-ui-switch__thumb":{display:"block",width:"16px",height:"16px",borderRadius:"9999px",background:"var(--__P__-background)",boxShadow:"0 1px 3px rgba(0,0,0,0.3)",pointerEvents:"none",transition:"transform 0.15s"},'.__P__-ui-switch[aria-checked="true"] .__P__-ui-switch__thumb':{transform:"translateX(16px)"}})),Zo=Z("field",170,oe({".__P__-ui-label":{display:"inline-block",fontSize:"14px",fontWeight:500,lineHeight:1,color:"var(--__P__-foreground)",cursor:"default"},".__P__-ui-label[for]":{cursor:"pointer"},".__P__-ui-label__required":{color:"var(--__P__-danger)"},".__P__-ui-field":{display:"flex",flexDirection:"column",gap:"8px"},".__P__-ui-field--horizontal":{flexDirection:"row",alignItems:"flex-start",gap:"12px"},".__P__-ui-field--horizontal > .__P__-ui-checkbox":{marginTop:"1px"},".__P__-ui-field__text":{display:"flex",flexDirection:"column",gap:"6px",minWidth:0,paddingTop:"1px"},".__P__-ui-field__description":{fontSize:"13px",lineHeight:1.4,color:"var(--__P__-muted-foreground)"},".__P__-ui-field__error":{fontSize:"13px",fontWeight:500,lineHeight:1.4,color:"var(--__P__-danger)"},".__P__-ui-field__error[hidden]":{display:"none"}})),ea=Z("card",180,oe({".__P__-ui-card":{display:"flex",flexDirection:"column",border:"1px solid var(--__P__-border)",borderRadius:"calc(var(--__P__-radius) + 4px)",background:"var(--__P__-card)",color:"var(--__P__-card-foreground)",boxShadow:"0 1px 3px rgba(0,0,0,0.1)"},".__P__-ui-card__header":{display:"flex",alignItems:"flex-start",justifyContent:"space-between",gap:"12px",padding:"24px"},".__P__-ui-card__heading":{display:"flex",flexDirection:"column",gap:"6px",minWidth:0},".__P__-ui-card__title":{fontSize:"16px",fontWeight:600,lineHeight:1.2,letterSpacing:"-0.01em"},".__P__-ui-card__description":{fontSize:"14px",color:"var(--__P__-muted-foreground)"},".__P__-ui-card__content":{padding:"0 24px 24px"},".__P__-ui-card__footer":{display:"flex",alignItems:"center",gap:"8px",padding:"0 24px 24px"},".__P__-ui-card > .__P__-ui-card__content:first-child":{paddingTop:"24px"}})),ta=e=>({background:`color-mix(in srgb, var(${e}) 15%, transparent)`,color:`var(${e})`,borderColor:`color-mix(in srgb, var(${e}) 30%, transparent)`}),Il=Z("badge",190,oe({".__P__-ui-badge":{display:"inline-flex",alignItems:"center",gap:"4px",padding:"2px 10px",border:"1px solid transparent",borderRadius:"calc(var(--__P__-radius) - 2px)",fontSize:"12px",fontWeight:600,lineHeight:"16px",whiteSpace:"nowrap"},".__P__-ui-badge svg.__P__-ui-icon":{width:"12px",height:"12px"},".__P__-ui-badge--default":{background:"var(--__P__-primary)",color:"var(--__P__-primary-foreground)"},".__P__-ui-badge--secondary":{background:"var(--__P__-secondary)",color:"var(--__P__-secondary-foreground)"},".__P__-ui-badge--outline":{borderColor:"var(--__P__-border)",color:"var(--__P__-foreground)"},".__P__-ui-badge--destructive":{background:"var(--__P__-destructive)",color:"var(--__P__-destructive-foreground)"},".__P__-ui-badge--success":ta("--__P__-success"),".__P__-ui-badge--warning":ta("--__P__-warning")})),Dl=Z("tabs",210,oe({".__P__-ui-tabs":{display:"flex",flexDirection:"column",gap:"8px"},".__P__-ui-tabs__list":{display:"inline-flex",alignItems:"center",alignSelf:"flex-start",maxWidth:"100%",overflowX:"auto",height:"36px",padding:"4px",borderRadius:"var(--__P__-radius)",background:"var(--__P__-muted)",color:"var(--__P__-muted-foreground)"},".__P__-ui-tabs__trigger":{display:"inline-flex",alignItems:"center",justifyContent:"center",height:"100%",padding:"0 12px",borderRadius:"calc(var(--__P__-radius) - 2px)",fontSize:"14px",fontWeight:500,whiteSpace:"nowrap",transition:"background-color 0.15s, color 0.15s"},".__P__-ui-tabs__trigger:hover":{color:"var(--__P__-foreground)"},'.__P__-ui-tabs__trigger[aria-selected="true"]':{background:"var(--__P__-background)",color:"var(--__P__-foreground)",boxShadow:"0 1px 3px rgba(0,0,0,0.2)"},".__P__-ui-tabs__trigger:disabled":{opacity:.5,pointerEvents:"none"},".__P__-ui-tabs__panel":{outline:"none"},".__P__-ui-tabs__panel:focus-visible":{outline:"2px solid var(--__P__-ring)",outlineOffset:"2px"},".__P__-ui-tabs__panel[hidden]":{display:"none"}})),or={overlay:100,modal:110,toast:200},zl=Z("dialog",220,oe({".__P__-ui-overlay":{position:"fixed",inset:0,zIndex:or.overlay,background:"var(--__P__-overlay)",animation:"__P__-ui-fade-in 0.15s ease-out"},".__P__-ui-dialog":{position:"fixed",inset:0,zIndex:or.modal,display:"flex",flexDirection:"column",gap:"16px",width:"calc(100% - 32px)",height:"fit-content",maxHeight:"calc(calc(100 * var(--__P__-vh, 1vh)) - 32px)",margin:"auto",padding:"24px",border:"1px solid var(--__P__-border)",borderRadius:"var(--__P__-radius)",background:"var(--__P__-background)",color:"var(--__P__-foreground)",boxShadow:"var(--__P__-shadow)",outline:"none",animation:"__P__-ui-pop-in 0.15s ease-out"},".__P__-ui-dialog--sm":{maxWidth:"400px"},".__P__-ui-dialog--md":{maxWidth:"512px"},".__P__-ui-dialog--lg":{maxWidth:"720px"},".__P__-ui-dialog--xl":{maxWidth:"960px"},".__P__-ui-dialog__header":{display:"flex",flexDirection:"column",gap:"6px",paddingRight:"24px"},".__P__-ui-dialog__title":{fontSize:"18px",fontWeight:600,lineHeight:1.2,letterSpacing:"-0.01em"},".__P__-ui-dialog__description":{fontSize:"14px",color:"var(--__P__-muted-foreground)"},".__P__-ui-dialog__body":{flex:"1 1 auto",minHeight:0,overflowY:"auto",margin:"0 -4px",padding:"0 4px"},".__P__-ui-dialog__footer":{display:"flex",flexWrap:"wrap",justifyContent:"flex-end",gap:"8px"},".__P__-ui-dialog__footer[hidden]":{display:"none"},".__P__-ui-dialog__close":{position:"absolute",top:"16px",right:"16px",display:"inline-flex",padding:"2px",borderRadius:"4px",color:"var(--__P__-foreground)",opacity:.7,transition:"opacity 0.15s"},".__P__-ui-dialog__close:hover":{opacity:1},"@media (max-width: 640px)":{".__P__-ui-dialog__footer":{flexDirection:"column-reverse",alignItems:"stretch"}}})),Ol=Z("toast",260,oe({".__P__-ui-toaster":{position:"fixed",right:"16px",bottom:"16px",zIndex:or.toast,display:"flex",flexDirection:"column",gap:"8px",width:"360px",maxWidth:"calc(100vw - 32px)",margin:0,padding:0,listStyle:"none",pointerEvents:"none"},".__P__-ui-toast":{position:"relative",display:"flex",alignItems:"flex-start",gap:"12px",padding:"14px 36px 14px 16px",border:"1px solid var(--__P__-border)",borderRadius:"var(--__P__-radius)",background:"var(--__P__-background)",color:"var(--__P__-foreground)",boxShadow:"var(--__P__-shadow)",pointerEvents:"auto",animation:"__P__-ui-slide-up 0.2s ease-out",transition:"opacity 0.15s, transform 0.15s"},'.__P__-ui-toast[data-state="closed"]':{opacity:0,transform:"translateX(16px)"},".__P__-ui-toast--destructive":{background:"var(--__P__-destructive)",color:"var(--__P__-destructive-foreground)",borderColor:"var(--__P__-destructive)"},".__P__-ui-toast__icon":{marginTop:"2px"},".__P__-ui-toast--success .__P__-ui-toast__icon":{color:"var(--__P__-success)"},".__P__-ui-toast--warning .__P__-ui-toast__icon":{color:"var(--__P__-warning)"},".__P__-ui-toast__text":{display:"flex",flexDirection:"column",gap:"2px",flex:1,minWidth:0},".__P__-ui-toast__title":{fontSize:"14px",fontWeight:600},".__P__-ui-toast__description":{fontSize:"13px",opacity:.85,overflowWrap:"anywhere"},".__P__-ui-toast__close":{position:"absolute",top:"8px",right:"8px",display:"inline-flex",padding:"2px",borderRadius:"4px",opacity:.6},".__P__-ui-toast__close:hover":{opacity:1},".__P__-ui-toast__close svg.__P__-ui-icon":{width:"14px",height:"14px"},"@media (max-width: 640px)":{".__P__-ui-toaster":{left:"16px",right:"16px",width:"auto"}}})),Hl=Z("progress",270,oe({".__P__-ui-progress":{position:"relative",width:"100%",height:"8px",overflow:"hidden",borderRadius:"9999px",background:"color-mix(in srgb, var(--__P__-primary) 20%, transparent)"},".__P__-ui-progress__indicator":{width:"100%",height:"100%",background:"var(--__P__-primary)",transition:"transform 0.3s ease"},'.__P__-ui-progress[data-state="indeterminate"] .__P__-ui-progress__indicator':{width:"40%",animation:"__P__-ui-progress-slide 1.2s ease-in-out infinite"},"@keyframes __P__-ui-progress-slide":{from:{transform:"translateX(-100%)"},to:{transform:"translateX(250%)"}}})),ql=Z("emptyState",300,oe({".__P__-ui-empty":{display:"flex",flexDirection:"column",alignItems:"center",justifyContent:"center",gap:"8px",padding:"32px 24px",border:"1px dashed var(--__P__-border)",borderRadius:"var(--__P__-radius)",textAlign:"center"},".__P__-ui-empty__icon":{display:"flex",alignItems:"center",justifyContent:"center",width:"48px",height:"48px",marginBottom:"8px",borderRadius:"9999px",background:"var(--__P__-muted)",color:"var(--__P__-muted-foreground)"},".__P__-ui-empty__icon svg.__P__-ui-icon":{width:"24px",height:"24px"},".__P__-ui-empty__title":{fontSize:"16px",fontWeight:600},".__P__-ui-empty__description":{maxWidth:"360px",fontSize:"14px",color:"var(--__P__-muted-foreground)"},".__P__-ui-empty__action":{marginTop:"8px"}}));function na(e){return e.nodeType===9}function ra(e){return na(e)?e:e.ownerDocument}function Bl(e){if(!Array.isArray(e.adoptedStyleSheets))return null;const t=ra(e).defaultView?.CSSStyleSheet;for(const n of[t,typeof CSSStyleSheet>"u"?void 0:CSSStyleSheet])if(n)try{const r=new n;if(typeof r.replaceSync=="function")return r}catch{}return null}function Fl(e,t,n){try{t.replaceSync(n);const r=e;return r.adoptedStyleSheets.includes(t)||(r.adoptedStyleSheets=[t,...r.adoptedStyleSheets]),!0}catch{return!1}}function Ul(e){return na(e)?e.head??e.documentElement:e}function oa(e,t,n="adopted",r){let o=null,a=null,i="none",s=!1;const d=u=>{const _=ra(e);return a||(a=_.createElement("style"),a.id=t,r?.(a)),a.textContent!==u&&(a.textContent=u),a.isConnected||Ul(e).prepend(a),!0},c=u=>(o||(o=Bl(e)),!!o&&Fl(e,o,u));return{get via(){return i},write(u){if(n==="style-first"&&!s){d(u);const _=a?.sheet;if(u.trim()&&(!_||_.cssRules.length===0)&&c(u)){s=!0,a?.remove(),i="adopted";return}i="style";return}if(c(u)){i="adopted";return}d(u),i="style"}}}const jl=(e,t=0,n=1)=>Math.min(n,Math.max(t,e));function aa(e){const t=/^#?([0-9a-f]{3,8})$/i.exec(e.trim());if(!t||!t[1])return null;let n=t[1];if((n.length===3||n.length===4)&&(n=[...n].map(o=>o+o).join("")),n.length!==6&&n.length!==8)return null;const r=o=>parseInt(n.slice(o,o+2),16);return{r:r(0),g:r(2),b:r(4),a:n.length===8?r(6)/255:1}}function ar(e){const t=e.trim().toLowerCase();if(t==="white")return{r:255,g:255,b:255,a:1};if(t==="black")return{r:0,g:0,b:0,a:1};if(t.startsWith("#"))return aa(t);const n=/^rgba?\(\s*([\d.]+)(%?)\s*[,\s]\s*([\d.]+)(%?)\s*[,\s]\s*([\d.]+)(%?)\s*(?:[,/]\s*([\d.]+%?))?\s*\)$/.exec(t);if(!n)return null;const r=(i,s)=>Math.round(s?parseFloat(i??"0")*255/100:parseFloat(i??"0")),o=n[7];let a=o?o.endsWith("%")?parseFloat(o)/100:parseFloat(o):1;return Number.isFinite(a)||(a=1),{r:r(n[1],n[2]),g:r(n[3],n[4]),b:r(n[5],n[6]),a}}function ia({r:e,g:t,b:n}){const r=o=>{const a=o/255;return a<=.03928?a/12.92:((a+.055)/1.055)**2.4};return .2126*r(e)+.7152*r(t)+.0722*r(n)}const ir=e=>Math.round(jl(e,0,255)).toString(16).padStart(2,"0");function sr(e,t,n){const r=ar(e)??{r:0,g:0,b:0},o=ar(t)??{r:0,g:0,b:0};return`#${ir(r.r+(o.r-r.r)*n)}${ir(r.g+(o.g-r.g)*n)}${ir(r.b+(o.b-r.b)*n)}`}function Wl(e){const t=ar(e);return t&&ia(t)>.4?"#111111":"#ffffff"}const Kl=[{id:"dark",label:"Dark",bg:"#111113",surface:"#1b1b1f",text:"#e6e6ea",accent:"#3ea6ff"},{id:"midnight",label:"Midnight (OLED black)",bg:"#000000",surface:"#0d0d0f",text:"#e4e4e7",accent:"#4cc2ff"},{id:"dim",label:"Dim blue",bg:"#15202b",surface:"#1c2a38",text:"#e1e8ed",accent:"#1d9bf0"},{id:"nord",label:"Nord",bg:"#2e3440",surface:"#3b4252",text:"#eceff4",accent:"#88c0d0"},{id:"dusk",label:"Dusk (violet)",bg:"#17141f",surface:"#221d2d",text:"#ece6f5",accent:"#c084fc"},{id:"forest",label:"Forest",bg:"#0f1712",surface:"#17221b",text:"#e3efe6",accent:"#4ade80"},{id:"rose",label:"Rose",bg:"#1a1215",surface:"#251a1e",text:"#f3e6ea",accent:"#fb7185"},{id:"coffee",label:"Coffee",bg:"#1c1714",surface:"#27201b",text:"#efe5da",accent:"#f0a35e"},{id:"sepia",label:"Sepia (light)",bg:"#efe6d6",surface:"#faf5eb",text:"#3d3326",accent:"#b5651d"},{id:"paper",label:"Soft light",bg:"#e9ecf0",surface:"#f6f7f9",text:"#1f2328",accent:"#0a7fd0"}],lr={blue:"#3b82f6",cyan:"#06b6d4",violet:"#8b5cf6"};function sa(e){const t=aa(e.bg);return t?ia(t)<.3:!0}function la(){return`${b}-root`}let Ie=null,cr=null;const Vl=new Map,ca=new WeakSet;let da=!1;function Gl(){return["all: initial","display: block","position: fixed","top: 0","left: 0","width: 0","height: 0","overflow: visible",`z-index: ${It().hostZIndex}`,`font: 400 14px/1.5 var(--${b}-font, system-ui, sans-serif)`,`color: var(--${b}-foreground, #fafafa)`].map(t=>`${t} !important`).join("; ")}function Yl(){const e=document.createElement("div");return e.id=la(),e.style.cssText=Gl(),e}const Xl=new Set(["VIDEO","IMG","CANVAS","IFRAME","EMBED","OBJECT","AUDIO"]);function Jl(){const e=document,t=e.fullscreenElement??e.webkitFullscreenElement??null;return t&&!Xl.has(t.tagName)?t:null}function Ql(){const e=It();if(e.followFullscreen){const t=Jl();if(t)return t}return e.container?.()??document.documentElement}let dr=!1;function dn(){if(!Ie)return;const e=Ql();if(!e){if(!dr){dr=!0;const t=new MutationObserver(()=>{document.documentElement&&(t.disconnect(),dr=!1,dn())});t.observe(document,{childList:!0})}return}Ie.parentNode!==e&&e.appendChild(Ie)}function un(){const e=window.visualViewport,t=ua();if(!t||!e)return;const r=typeof e.scale=="number"&&Math.abs(e.scale-1)>.01?0:Math.max(0,Math.round(window.innerHeight-e.height-e.offsetTop));t.style.setProperty(`--${b}-kb`,`${r}px`)}function ua(){const e=It().root;return e?e().host:Ie}function pa(){da||(da=!0,document.addEventListener("fullscreenchange",dn),document.addEventListener("webkitfullscreenchange",dn),window.visualViewport?.addEventListener("resize",un),window.visualViewport?.addEventListener("scroll",un))}function _a(e){if(ie(...Jo),ca.has(e))return e;ca.add(e);const t=oa(e,`${b}-kit-shadow-styles`);return Ko({update:()=>t.write(Wo())}),e}function $e(){const e=It().root;if(e){const r=_a(e());return pa(),un(),r}const t=document.getElementById(la());t&&t!==Ie&&t.shadowRoot?Ie=t:t&&t!==Ie&&t.remove(),Ie||(Ie=Yl()),dn(),pa();const n=Ie.shadowRoot??Ie.attachShadow({mode:"open"});return _a(n),fa(),un(),n}function Zl(){return $e().host}function fa(){const e=ua();e&&(cr?e.dataset.theme=cr:delete e.dataset.theme,delete e.dataset.accent,Vl.forEach((t,n)=>e.dataset[n]=t))}function we(e,t){return vl(e,t),$e()}function ur(e){return $e().appendChild(e),e}function ec(e){cr=e,$e(),fa()}let ha=!1;function _t(e={}){if(!ha){ha=!0,ie(...Jo);const t=oa(document,`${b}-kit-styles`,e.mode??"style-first",e.onStyleElement);Ko({update:()=>t.write(Sl(Wo()))})}return $e()}function zt(e=[],t={}){const n=p(t.tag??"div",{className:ce(`${b}-scope`,t.className)},e);return t.theme&&(n.dataset.theme=t.theme),n}const tc=["a[href]","button:not([disabled])",'input:not([disabled]):not([type="hidden"])',"select:not([disabled])","textarea:not([disabled])",'[tabindex]:not([tabindex="-1"])'].join(",");function ga(e){return Array.from(e.querySelectorAll(tc)).filter(t=>t.getClientRects().length>0&&!t.closest("[inert]"))}function nc(e,t={}){const n=Vo(),r=o=>{if(o.key!=="Tab")return;const a=ga(e);if(!a.length){o.preventDefault(),e.focus();return}const i=a[0],s=a[a.length-1],d=Vo(),c=!!d&&e.contains(d);o.shiftKey&&(d===i||!c)?(o.preventDefault(),s?.focus()):!o.shiftKey&&(d===s||!c)&&(o.preventDefault(),i?.focus())};return e.addEventListener("keydown",r),e.hasAttribute("tabindex")||(e.tabIndex=-1),requestAnimationFrame(()=>{(t.initialFocus??ga(e)[0]??e).focus({preventScroll:!0})}),()=>{e.removeEventListener("keydown",r),t.restoreFocus!==!1&&n?.isConnected&&n.focus({preventScroll:!0})}}const xt=[];let pn=!1;function ma(){return xt[xt.length-1]}function ba(e){const t=ma();!t||e.key!=="Escape"||t.escape===!1||e.defaultPrevented||(e.stopPropagation(),e.preventDefault(),t.onDismiss("escape"))}function _n(e){const t=ma();if(!t||t.outside===!1||(t.outsideEvent??"pointerdown")!==e.type)return;const n=e.composedPath(),r=[t.element,...t.ignore??[]].some(a=>a&&n.includes(a)),o=n.some(a=>jn(a)&&a.hasAttribute(`data-${b}-dismiss-ignore`));!r&&!o&&t.onDismiss("outside")}function rc(e,t){const n={element:e,...t};return xt.push(n),pn||(document.addEventListener("keydown",ba,!0),document.addEventListener("pointerdown",_n,!0),document.addEventListener("click",_n,!0),pn=!0),()=>{const r=xt.indexOf(n);r>=0&&xt.splice(r,1),!xt.length&&pn&&(document.removeEventListener("keydown",ba,!0),document.removeEventListener("pointerdown",_n,!0),document.removeEventListener("click",_n,!0),pn=!1)}}let pr=0,xa="";function va(e){const t=document.documentElement;e&&pr++===0?(xa=t.style.overflow,t.style.overflow="hidden"):!e&&pr>0&&--pr===0&&(t.style.overflow=xa)}function oc(e,t={}){const n=p("div",{className:`${b}-ui-overlay`});n.setAttribute("aria-hidden","true"),n.addEventListener("click",s=>{s.target===n&&t.closeOnOverlay!==!1&&a()});let r=[],o=!1;const a=()=>{o&&(o=!1,r.forEach(s=>s()),r=[],n.remove(),e.remove(),va(!1),t.onClose?.())};return{open:()=>{o||(o=!0,ur(n),ur(e),va(!0),r.push(nc(e,t.initialFocus?{initialFocus:t.initialFocus}:{}),rc(e,{escape:t.closeOnEscape!==!1,outside:!1,onDismiss:a})),t.onOpen?.())},close:a,isOpen:()=>o}}const ac=new WeakMap;function ya(e,t){ac.set(e,t)}const ic=new Set,sc=new Set;function lc(){ic.forEach(e=>e.redraw()),sc.forEach(e=>e())}const _r=":host, .__P__-scope, .__P__-tokens",fn=e=>`:host([data-motion="${e}"]), .__P__-scope[data-motion="${e}"]`,cc="linear(0, 0.04, 0.139, 0.271, 0.417, 0.561, 0.693, 0.807, 0.9, 0.971, 1.023, 1.056, 1.076, 1.083, 1.082, 1.075, 1.065, 1.053, 1.041, 1.029, 1.019, 1.011, 1.004, 0.999, 1)",wa="cubic-bezier(0.34, 1.56, 0.64, 1)",fr="cubic-bezier(0.22, 1, 0.36, 1)",C={spring:`var(--__P__-ease-spring, ${wa})`,out:`var(--__P__-ease-out, ${fr})`,in:"var(--__P__-ease-in, cubic-bezier(0.4, 0, 1, 1))",fast:"var(--__P__-dur-fast, 140ms)",dur:"var(--__P__-dur, 240ms)",slow:"var(--__P__-dur-slow, 420ms)",k:"var(--__P__-motion, 1)"},ka={"--__P__-dur-fast":"0s","--__P__-dur":"0s","--__P__-dur-slow":"0s","--__P__-motion":0},it=Z("motion-tokens",19,oe({[_r]:{"--__P__-ease-spring":wa,"--__P__-ease-out":fr,"--__P__-ease-in":"cubic-bezier(0.4, 0, 1, 1)","--__P__-dur-fast":"140ms","--__P__-dur":"240ms","--__P__-dur-slow":"420ms","--__P__-motion":1},"@supports (transition-timing-function: linear(0, 1))":{[_r]:{"--__P__-ease-spring":cc}},[fn("subtle")]:{"--__P__-ease-spring":fr,"--__P__-motion":.4},[fn("off")]:ka,"@media (prefers-reduced-motion: reduce)":{[`${_r}, ${fn("full")}, ${fn("subtle")}`]:ka},"@keyframes __P__-ui-m-pop-in":{from:{opacity:0,transform:"translate(calc(var(--__P__-m-dx, 0px) * var(--__P__-motion, 1)), calc(var(--__P__-m-dy, 0px) * var(--__P__-motion, 1))) scale(calc(1 - 0.1 * var(--__P__-motion, 1)))"}},"@keyframes __P__-ui-m-pop-out":{to:{opacity:0,transform:"scale(calc(1 - 0.05 * var(--__P__-motion, 1)))"}},"@keyframes __P__-ui-m-fade-in":{from:{opacity:0}},"@keyframes __P__-ui-m-fade-out":{to:{opacity:0}},"@keyframes __P__-ui-m-draw":{to:{strokeDashoffset:0}}})),Pa=':not(:disabled):not([aria-disabled="true"])',dc=Z("button-motion",105,oe({".__P__-ui-btn":{transition:`background-color 0.15s, color 0.15s, border-color 0.15s, opacity 0.15s, box-shadow ${C.fast}, transform ${C.dur} ${C.spring}`,WebkitTapHighlightColor:"transparent"},"@media (hover: hover)":{[`.__P__-ui-btn${Pa}:not(.__P__-ui-btn--link):hover`]:{transform:`translateY(calc(-1px * ${C.k}))`}},[`.__P__-ui-btn${Pa}:active`]:{transform:`scale(calc(1 - 0.04 * ${C.k}))`,transitionDuration:`0.15s, 0.15s, 0.15s, 0.15s, ${C.fast}, 60ms`},".__P__-ui-btn > .__P__-ui-btn__spinner.__P__-ui-spin":{animation:`__P__-ui-spin 0.8s linear infinite, __P__-ui-m-pop-in ${C.dur} ${C.spring}`},".__P__-ui-btn > *":{transition:`opacity ${C.fast} ${C.out}, transform ${C.dur} ${C.spring}`},".__P__-ui-btn[data-success]":{position:"relative"},'.__P__-ui-btn[data-success="in"]':{background:"var(--__P__-success)",borderColor:"transparent",color:"#ffffff",opacity:1},'.__P__-ui-btn[data-success="in"] > :not(.__P__-ui-btn__check)':{opacity:0,transform:`scale(calc(1 - 0.4 * ${C.k}))`},".__P__-ui-btn > .__P__-ui-btn__check":{position:"absolute",inset:0,margin:"auto",animation:`__P__-ui-m-pop-in ${C.slow} ${C.spring}`},".__P__-ui-btn > .__P__-ui-btn__check path":{strokeDasharray:24,strokeDashoffset:24,animation:`__P__-ui-m-draw ${C.dur} ${C.out} calc(${C.fast} / 2) forwards`},'.__P__-ui-btn[data-success="out"] > .__P__-ui-btn__check':{animation:`__P__-ui-m-pop-out ${C.fast} ${C.in} forwards`}})),uc=["full","subtle","off"];function pc(){return"full"}function Sa(e){if(kl())return"off";let t=e??null;for(;t;){const n=t.closest("[data-motion]")?.getAttribute("data-motion");if(n&&uc.includes(n))return n;const r=t.getRootNode();t=r.nodeType===11&&"host"in r?r.host:null}return pc()}const Ca=160,hn=new WeakMap,$a=new WeakSet;function Ea(e){e.dataset.state==="closed"&&delete e.dataset.state,e.inert=!1}function hr(e){const t=hn.get(e);return t===void 0?!1:(clearTimeout(t),hn.delete(e),Ea(e),!0)}function _c(e,t,n=Ca){if(hr(e),!e.isConnected||Sa(e)==="off"){t();return}e.dataset.state="closed",e.inert=!0,hn.set(e,window.setTimeout(()=>{hn.delete(e),Ea(e),t()},n))}function Aa(e,t=Ca){$a.has(e)||($a.add(e),e.remove=()=>_c(e,()=>Element.prototype.remove.call(e),t))}function fc(e){let t=null;return Aa(e),{options:n=>({...n,onOpen:()=>{const r=e.previousElementSibling;r?.classList.contains(`${b}-ui-overlay`)&&(t=r,Aa(t)),n.onOpen?.()}}),open:n=>()=>{hr(e),t&&hr(t),n()}}}function H(e={}){ie(Qo,it,dc);const{variant:t="default",size:n="default"}=e,r=ce(`${b}-ui-btn`,`${b}-ui-btn--${t}`,`${b}-ui-btn--size-${n}`,e.className);let o;if("href"in e&&e.href!==void 0){const a=p("a",{href:e.href,className:r});e.target&&(a.target=e.target),e.target==="_blank"&&(a.rel="noopener noreferrer"),e.download&&a.setAttribute("download",e.download===!0?"":e.download),e.disabled&&a.setAttribute("aria-disabled","true"),o=a}else{const a=e;o=p("button",{type:a.type??"button",className:r,disabled:!!a.disabled})}return e.id&&(o.id=e.id),e.title&&(o.title=e.title),e.ariaLabel&&o.setAttribute("aria-label",e.ariaLabel),e.onClick&&o.addEventListener("click",e.onClick),e.icon&&o.append(typeof e.icon=="string"?he(e.icon):e.icon),e.label&&o.append(p("span",{textContent:e.label})),e.iconRight&&o.append(he(e.iconRight)),o instanceof HTMLButtonElement&&e.loading&&hc(o,!0),o}function hc(e,t){e.querySelector(`:scope > .${b}-ui-btn__spinner`)||(e.dataset.wasDisabled=String(e.disabled),e.prepend(he("loader-circle",`${b}-ui-spin ${b}-ui-btn__spinner`)),e.disabled=!0),e.toggleAttribute("data-loading",t),e.setAttribute("aria-busy",String(t))}function gr(e,t){t.id&&(e.id=t.id),t.name&&(e.name=t.name),t.value!==void 0&&(e.value=t.value),t.disabled&&(e.disabled=!0),t.required&&(e.required=!0),t.readOnly&&!(e instanceof HTMLSelectElement)&&(e.readOnly=!0),t.placeholder&&!(e instanceof HTMLSelectElement)&&(e.placeholder=t.placeholder),t.invalid&&e.setAttribute("aria-invalid","true"),t.ariaLabel&&e.setAttribute("aria-label",t.ariaLabel),t.key&&(e.dataset.key=t.key),t.onInput&&e.addEventListener("input",n=>t.onInput(e.value,n)),t.onChange&&e.addEventListener("change",n=>t.onChange(e.value,n))}function Ue(e={}){ie(rr);const t=p("input",{type:e.type??"text",className:ce(`${b}-ui-input`,e.className)});return e.min!==void 0&&(t.min=String(e.min)),e.max!==void 0&&(t.max=String(e.max)),e.step!==void 0&&(t.step=String(e.step)),e.autocomplete&&(t.autocomplete=e.autocomplete),gr(t,e),t}function ft(e={}){ie(rr,Ll);const t=p("textarea",{className:ce(`${b}-ui-textarea`,e.className),rows:e.rows??3});return e.resize&&(t.style.resize=e.resize),gr(t,e),t}function gc(e){ie(rr,Ml);const t=p("select",{className:ce(`${b}-ui-select`,e.className)},e.options.map(n=>{const r=typeof n=="string"?{value:n}:n;return p("option",{value:r.value,textContent:r.label??r.value,disabled:!!r.disabled})}));return gr(t,e),t}function Ta(e,t){return{[e]:{position:"relative",isolation:"isolate"},[`${e}[data-pill]::before`]:{content:'""',position:"absolute",top:0,left:0,zIndex:-1,width:"var(--__P__-pill-w, 0px)",height:"var(--__P__-pill-h, 0px)",translate:"var(--__P__-pill-x, 0px) var(--__P__-pill-y, 0px)",borderRadius:"calc(var(--__P__-radius) - 2px)",background:"var(--__P__-background)",boxShadow:"0 1px 3px rgba(0,0,0,0.2)",pointerEvents:"none"},[`${e}[data-pill="on"]::before`]:{transition:`translate ${C.slow} ${C.spring}, width ${C.slow} ${C.spring}, height ${C.slow} ${C.spring}`},[`${e}[data-pill] ${t}`]:{background:"transparent",boxShadow:"none"}}}const Na=`scaleX(calc(1 + 0.25 * ${C.k}))`,mc=Z("switch-motion",155,oe({".__P__-ui-switch":{transition:`background-color ${C.dur} ${C.out}`,WebkitTapHighlightColor:"transparent"},".__P__-ui-switch__thumb":{transformOrigin:"left center",transition:`transform ${C.slow} ${C.spring}`},'.__P__-ui-switch[aria-checked="true"] .__P__-ui-switch__thumb':{transformOrigin:"right center"},".__P__-ui-switch:active:not(:disabled) .__P__-ui-switch__thumb":{transform:Na,transitionDuration:C.dur},'.__P__-ui-switch[aria-checked="true"]:active:not(:disabled) .__P__-ui-switch__thumb':{transform:`translateX(16px) ${Na}`}}));function pe(e={}){ie(Rl,it,mc);const t=p("button",{type:"button",className:ce(`${b}-ui-switch`,e.className),disabled:!!e.disabled},[p("span",{className:`${b}-ui-switch__thumb`})]);return t.setAttribute("role","switch"),e.id&&(t.id=e.id),e.ariaLabel&&t.setAttribute("aria-label",e.ariaLabel),vt(t,!!e.checked),e.key&&(t.dataset.key=e.key),ya(t,{get:()=>String(gn(t)),set:n=>vt(t,n==="true")}),t.addEventListener("click",()=>{vt(t,!gn(t)),e.onChange?.(gn(t))}),t}function gn(e){return e.getAttribute("aria-checked")==="true"}function vt(e,t){e.setAttribute("aria-checked",String(t)),e.dataset.state=t?"checked":"unchecked"}function bc(e){ie(Zo);const t=p("label",{className:ce(`${b}-ui-label`,e.className)},[e.text]);return e.htmlFor&&(t.htmlFor=e.htmlFor),e.required&&t.append(p("span",{className:`${b}-ui-label__required`,textContent:" *"})),t}function xc(e){return e.matches("input, select, textarea, button")?e:e.querySelector("input, select, textarea, button")??e}function yt(e){ie(Zo);const t=e.group?e.control:xc(e.control);t.id||(t.id=Gn(`${b}-ui-field`));const n=`${t.id}-desc`,r=`${t.id}-err`,o=e.label?bc({text:e.label,htmlFor:e.group?void 0:t.id,required:e.required}):null;e.group?(t.setAttribute("role",t.getAttribute("role")||"group"),o&&(o.id=`${t.id}-label`,t.setAttribute("aria-labelledby",o.id))):o&&t.tagName==="BUTTON"&&(o.id=`${t.id}-label`,t.setAttribute("aria-labelledby",o.id));const a=e.description?p("p",{id:n,className:`${b}-ui-field__description`,textContent:e.description}):null,i=p("p",{id:r,className:`${b}-ui-field__error`});i.setAttribute("role","alert");const s=e.orientation==="horizontal",d=s?p("div",{className:`${b}-ui-field__text`},[o,a,i]):null,c=p("div",{className:ce(`${b}-ui-field`,s&&`${b}-ui-field--horizontal`,e.className)},s?[e.control,d]:[o,e.control,a,i]);return c.dataset.control=t.id,vc(c,e.error??null),c}function vc(e,t){const n=e.dataset.control?e.querySelector(`#${CSS.escape(e.dataset.control)}`):null,r=e.querySelector(`.${b}-ui-field__error`);if(!n||!r)return;r.textContent=t??"",r.hidden=!t;const o=[e.querySelector(`.${b}-ui-field__description`)?.id,t?r.id:null].filter(Boolean);o.length?n.setAttribute("aria-describedby",o.join(" ")):n.removeAttribute("aria-describedby"),t?n.setAttribute("aria-invalid","true"):n.removeAttribute("aria-invalid")}const Ot=(e,t)=>(n=[],r={})=>(ie(ea),p(e,{className:ce(`${b}-ui-card__${t}`,r.className)},typeof n=="string"?[n]:n)),yc=Ot("div","header"),wc=Ot("h3","title"),kc=Ot("p","description"),Pc=Ot("div","content"),Sc=Ot("div","footer");function Ve(e={}){ie(ea);const n=e.title||e.description||e.headerAction?yc([p("div",{className:`${b}-ui-card__heading`},[e.title?wc(e.title):null,e.description?kc(e.description):null]),e.headerAction]):null;return p("div",{className:ce(`${b}-ui-card`,e.className)},[n,e.content?Pc(e.content):null,e.footer?Sc(e.footer):null])}function wt(e){ie(Il);const t=p("span",{className:ce(`${b}-ui-badge`,`${b}-ui-badge--${e.variant??"default"}`,e.className)},[e.icon?he(e.icon,e.iconClassName):null,e.text]);return e.title&&(t.title=e.title),t}const Cc=Z("tabs-motion",215,oe({...Ta(".__P__-ui-tabs__list",'.__P__-ui-tabs__trigger[aria-selected="true"]'),".__P__-ui-tabs__trigger":{transition:`color 0.15s, transform ${C.dur} ${C.spring}`},".__P__-ui-tabs__trigger:active":{transform:`scale(calc(1 - 0.04 * ${C.k}))`},".__P__-ui-tabs__panel:not([hidden])":{animation:`__P__-ui-m-fade-in ${C.dur} ${C.out}`}}));function $c(e,t){let n=0,r=0,o=e;for(;o&&o!==t;){n+=o.offsetLeft,r+=o.offsetTop;const a=o.offsetParent;a&&a!==t&&(n+=a.clientLeft,r+=a.clientTop),o=a}return[n,r]}function La(e,t,n=[]){let r=null;const o=()=>{const i=t();if(!i){delete e.dataset.pill;return}if(!i.offsetWidth)return;const s=(u,_)=>e.style.setProperty(`--${b}-pill-${u}`,`${_}px`);e.dataset.pill==="on"&&i!==r&&(e.dataset.pillMove=e.dataset.pillMove==="a"?"b":"a"),r=i;const[d,c]=$c(i,e);s("x",d),s("y",c),s("w",i.offsetWidth),s("h",i.offsetHeight),e.dataset.pill!=="on"&&(e.dataset.pill="still",e.offsetWidth,e.dataset.pill="on")};let a=null;return typeof ResizeObserver=="function"&&(a=new ResizeObserver(()=>o()),a.observe(e),n.forEach(i=>a?.observe(i))),Object.assign(o,{disconnect:()=>a?.disconnect()})}const Ec={box:e=>`.__P__-ui-seg--${e}`,item:".__P__-ui-seg__item",active:'[aria-checked="true"]'},Ac={box:e=>`.__P__-ui-tabs--${e} > .__P__-ui-tabs__list`,item:".__P__-ui-tabs__trigger",active:'[aria-selected="true"]'};function Ma(e){const t=r=>`${e.box(r)} ${e.item}${e.active}`,n=r=>`${e.box(r)}[data-pill]::before`;return String.raw`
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
}`,Ia=Z("switch-looks",325,String.raw`
:is(.__P__-ui-seg, .__P__-ui-tabs__list, .__P__-ui-nav__list) {
  --__P__-pill-sx: calc(1 + 0.1 * ${C.k});
  --__P__-pill-sy: calc(1 - 0.12 * ${C.k});
}
:is(.__P__-ui-seg--vertical, .__P__-ui-nav__list) {
  --__P__-pill-sx: calc(1 - 0.05 * ${C.k});
  --__P__-pill-sy: calc(1 + 0.12 * ${C.k});
}
:is(.__P__-ui-seg, .__P__-ui-tabs__list, .__P__-ui-nav__list)[data-pill-move="a"]::before { animation: __P__-ui-pill-squash-a ${C.slow} ${C.out}; }
:is(.__P__-ui-seg, .__P__-ui-tabs__list, .__P__-ui-nav__list)[data-pill-move="b"]::before { animation: __P__-ui-pill-squash-b ${C.slow} ${C.out}; }
${Ra("__P__-ui-pill-squash-a")}
${Ra("__P__-ui-pill-squash-b")}

.__P__-ui-seg--vertical { flex-direction: column; align-items: stretch; height: auto; }
.__P__-ui-seg--vertical .__P__-ui-seg__item { justify-content: flex-start; min-height: 30px; height: auto; flex: 0 0 auto; }

/* The chosen item's icon pops once when it is picked */
:is(.__P__-ui-seg__item[aria-checked="true"], .__P__-ui-tabs__trigger[aria-selected="true"]) > .__P__-ui-icon { animation: __P__-ui-look-pop ${C.dur} ${C.spring}; }
@keyframes __P__-ui-look-pop { 40% { scale: calc(1 + 0.22 * ${C.k}); } }
.__P__-ui-tabs__trigger { gap: 6px; }
.__P__-ui-tabs__trigger > .__P__-ui-icon { width: 16px; height: 16px; flex-shrink: 0; }
${Ma(Ec)}
${Ma(Ac)}
`);function Da(e){ie(Dl,it,Cc,Ia);const t=Gn(`${b}-ui-tabs`),n=p("div",{className:`${b}-ui-tabs__list`});n.setAttribute("role","tablist"),e.ariaLabel&&n.setAttribute("aria-label",e.ariaLabel);const r=p("div",{className:ce(`${b}-ui-tabs`,e.variant&&e.variant!=="pill"&&`${b}-ui-tabs--${e.variant}`,e.className)},[n]),o=e.items.map((d,c)=>{const u=p("button",{type:"button",id:`${t}-tab-${c}`,className:`${b}-ui-tabs__trigger`,textContent:d.label,disabled:!!d.disabled});d.icon&&u.prepend(he(d.icon));const _=p("div",{id:`${t}-panel-${c}`,className:`${b}-ui-tabs__panel`,tabIndex:0});return u.setAttribute("role","tab"),u.setAttribute("aria-controls",_.id),_.setAttribute("role","tabpanel"),_.setAttribute("aria-labelledby",u.id),n.append(u),r.append(_),{item:d,tab:u,panel:_,rendered:!1}}),a=(d,c=!1,u=!0)=>{for(const _ of o){const f=_.item.value===d;_.tab.setAttribute("aria-selected",String(f)),_.tab.tabIndex=f?0:-1,_.tab.dataset.state=f?"active":"inactive",_.panel.hidden=!f,f&&!_.rendered&&(_.panel.append(...Yn(_.item.content).filter(h=>!!h)),_.rendered=!0),f&&c&&_.tab.focus()}r.dataset.value=d,i(),u&&e.onChange?.(d)},i=La(n,()=>o.find(d=>d.item.value===r.dataset.value)?.tab,o.map(d=>d.tab));o.forEach(({item:d,tab:c})=>c.addEventListener("click",()=>a(d.value))),n.addEventListener("keydown",d=>{const c=o.filter(h=>!h.item.disabled),u=c.findIndex(h=>h.tab===d.target);if(u<0)return;const _={ArrowRight:(u+1)%c.length,ArrowLeft:(u-1+c.length)%c.length,Home:0,End:c.length-1};if(!(d.key in _))return;d.preventDefault();const f=c[_[d.key]??0];f&&a(f.item.value,!0)});const s=e.value??e.items.find(d=>!d.disabled)?.value;return s!==void 0&&a(s,!1,!1),r}const Tc=Z("dialog-motion",225,oe({".__P__-ui-overlay":{animation:`__P__-ui-m-fade-in ${C.dur} ${C.out}`},'.__P__-ui-overlay[data-state="closed"]':{animation:`__P__-ui-m-fade-out ${C.fast} ${C.in} forwards`},".__P__-ui-dialog":{"--__P__-m-dy":"12px",animation:`__P__-ui-m-pop-in ${C.slow} ${C.spring}`},'.__P__-ui-dialog[data-state="closed"]':{animation:`__P__-ui-m-pop-out ${C.fast} ${C.in} forwards`,pointerEvents:"none"}}));function Nc(e,t,n){const r=Gn(`${b}-ui-dialog`);e.setAttribute("role","dialog"),e.setAttribute("aria-modal","true"),e.setAttribute("aria-labelledby",`${r}-title`);const o=t.description?p("p",{id:`${r}-desc`,className:`${b}-ui-dialog__description`,textContent:t.description}):null;o&&e.setAttribute("aria-describedby",o.id);const a=p("div",{className:`${b}-ui-dialog__body`},t.content?Yn(t.content):[]),i=p("div",{className:`${b}-ui-dialog__footer`},t.footer??[]);t.footer||(i.hidden=!0);const s=t.showClose===!1?null:p("button",{type:"button",className:`${b}-ui-dialog__close`,onClick:n},[he("x")]);return s?.setAttribute("aria-label",Dt("close")),e.append(p("div",{className:`${b}-ui-dialog__header`},[p("h2",{id:`${r}-title`,className:`${b}-ui-dialog__title`,textContent:t.title}),o]),a,i,...s?[s]:[]),{body:a,footer:i}}function Ht(e){ie(zl,it,Tc);const t=p("div",{className:ce(`${b}-ui-dialog`,`${b}-ui-dialog--${e.size??"md"}`,e.className)}),n=fc(t),r=oc(t,n.options(e)),{body:o,footer:a}=Nc(t,e,r.close);return{...r,open:n.open(r.open),element:t,body:o,footer:a}}const kt="var(--__P__-toast-i, 0)",mr="var(--__P__-toast-dx, 0px)",Lc=`translateX(${mr}) translateY(calc(${kt} * -10px)) scale(calc(1 - ${kt} * 0.05))`,Mc=`translateX(${mr}) translateY(calc(var(--__P__-toast-y, 0px) * -1))`,za=`translateX(calc(${mr} + var(--__P__-toast-out, 16px)))`,Oa=".__P__-ui-toaster:is(:hover, :focus-within)",Rc=Z("toast-motion",265,oe({".__P__-ui-toaster":{display:"grid",alignItems:"end",gap:0},".__P__-ui-toast":{gridArea:"1 / 1",zIndex:`calc(100 - ${kt})`,transformOrigin:"bottom center",transform:Lc,opacity:`clamp(0, calc(3 - ${kt}), 1)`,touchAction:"pan-y",animation:`__P__-ui-m-toast-in ${C.slow} ${C.spring}`,transition:`transform ${C.slow} ${C.spring}, opacity ${C.dur} ${C.out}`},".__P__-ui-toast::after":{content:'""',position:"absolute",left:0,right:0,top:"100%",height:"8px"},[`${Oa} .__P__-ui-toast:not([data-state="closed"])`]:{transform:Mc,opacity:1},'.__P__-ui-toaster .__P__-ui-toast[data-state="closed"]':{opacity:0,transform:`${za} translateY(calc(${kt} * -10px)) scale(calc(0.95 - ${kt} * 0.05))`,transition:`transform ${C.dur} ${C.in}, opacity ${C.fast} ${C.in}`},[`${Oa} .__P__-ui-toast[data-state="closed"]`]:{transform:`${za} translateY(calc(var(--__P__-toast-y, 0px) * -1)) scale(0.95)`},".__P__-ui-toaster .__P__-ui-toast[data-swiping]":{transition:"none",animation:"none"},"@keyframes __P__-ui-m-toast-in":{from:{opacity:0,transform:`translateY(calc(100% * ${C.k})) scale(calc(1 - 0.1 * ${C.k}))`}}})),Ic=4,Dc={success:"check",destructive:"circle-x",warning:"triangle-alert",loading:"loader-circle"};let Pt=null;function zc(){return Pt?.isConnected?Pt:(Pt=p("ol",{className:`${b}-ui-toaster`}),Pt.setAttribute("aria-label",Dt("notifications")),Pt.setAttribute(`data-${b}-dismiss-ignore`,""),ur(Pt))}function Oc(e,t){const n=p("a",{href:e.href,target:"_blank",rel:"noopener noreferrer",className:`${b}-ui-btn ${b}-ui-btn--outline ${b}-ui-btn--size-sm`,textContent:e.label});return n.addEventListener("click",t),n}const Hc=8;function br(e){let t=0,n=0;for(const r of Array.from(e.children))r.dataset.state!=="closed"&&(r.style.setProperty(`--${b}-toast-i`,String(n++)),r.style.setProperty(`--${b}-toast-y`,`${t}px`),t+=r.offsetHeight+Hc)}function qc(e,t){const n=`--${b}-toast-dx`;let r=0,o=0,a=0,i=null;e.addEventListener("pointerdown",d=>{d.pointerType==="mouse"||e.dataset.state==="closed"||d.target.closest("button, a")||(i=d.pointerId,r=d.clientX,o=d.timeStamp,a=0)}),e.addEventListener("pointermove",d=>{d.pointerId===i&&(a=d.clientX-r,!("swiping"in e.dataset)&&Math.abs(a)>6&&(e.dataset.swiping="",e.setPointerCapture?.(d.pointerId)),"swiping"in e.dataset&&e.style.setProperty(n,`${a}px`))});const s=d=>{if(d.pointerId!==i||(i=null,!("swiping"in e.dataset)))return;delete e.dataset.swiping;const c=Math.abs(a)/Math.max(1,d.timeStamp-o);d.type==="pointerup"&&(Math.abs(a)>80||Math.abs(a)>24&&c>.5)?(e.style.setProperty(`--${b}-toast-out`,a>0?"110%":"-110%"),t()):e.style.setProperty(n,"0px")};e.addEventListener("pointerup",s),e.addEventListener("pointercancel",s)}function V(e){ie(Qo,Ol,it,Rc);const t=zc(),n=p("li",{className:`${b}-ui-toast`});let r={...e},o=0,a=0,i=0;const s=()=>{clearTimeout(o),n.isConnected&&(n.dataset.state="closed",br(t),setTimeout(()=>n.remove(),Sa(n)==="off"?150:240))},d=u=>{clearTimeout(o),a=u,i=Date.now(),u>0&&(o=window.setTimeout(s,u))},c=()=>{const u=r.variant??"default";n.className=ce(`${b}-ui-toast`,`${b}-ui-toast--${u}`,r.className),n.setAttribute("role",u==="destructive"?"alert":"status"),n.setAttribute("aria-live",u==="destructive"?"assertive":"polite");const _=Dc[u],f=p("button",{type:"button",className:`${b}-ui-toast__close`,onClick:s},[he("x")]);f.setAttribute("aria-label",Dt("dismiss")),n.replaceChildren(...[_?he(_,ce(`${b}-ui-toast__icon`,u==="loading"&&`${b}-ui-spin`)):null,p("div",{className:`${b}-ui-toast__text`},[p("div",{className:`${b}-ui-toast__title`,textContent:r.title}),r.description?p("div",{className:`${b}-ui-toast__description`,textContent:r.description}):null]),r.action?p("button",{type:"button",className:`${b}-ui-btn ${b}-ui-btn--outline ${b}-ui-btn--size-sm`,textContent:r.action.label,onClick:()=>{r.action.onClick(),s()}}):null,r.link?Oc(r.link,s):null,f].filter(m=>!!m));const h=u==="loading"?0:u==="destructive"?6e3:4e3;d(r.duration??h)};return n.addEventListener("mouseenter",()=>{a&&(clearTimeout(o),a=Math.max(0,a-(Date.now()-i)))}),n.addEventListener("mouseleave",()=>a&&d(a)),qc(n,s),c(),t.prepend(n),Array.from(t.children).slice(Ic).forEach(u=>u.remove()),br(t),{element:n,dismiss:s,update:u=>{r={...r,...u},c(),br(t)}}}const Ge=".__P__-ui-progress.__P__-ui-progress--circle",Bc=Z("progress-circle",277,String.raw`
${Ge} { display: inline-block; flex: none; width: var(--__P__-ui-ring-size, 40px); height: var(--__P__-ui-ring-size, 40px); overflow: visible; border-radius: 0; background: none; vertical-align: middle; }
${Ge} .__P__-ui-progress__ring { display: block; width: 100%; height: 100%; overflow: visible; rotate: -90deg; }
${Ge} :is(.__P__-ui-progress__track, .__P__-ui-progress__arc, .__P__-ui-progress__wave) { fill: none; stroke-width: 4px; }
${Ge} .__P__-ui-progress__track { stroke: color-mix(in srgb, var(--__P__-primary) 20%, transparent); }
${Ge} .__P__-ui-progress__arc { stroke: var(--__P__-primary); stroke-linecap: round; stroke-dasharray: var(--__P__-ui-arc, 0 100); transition: stroke-dasharray ${C.slow} ${C.out}, opacity ${C.fast} ${C.out}; }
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
`),Fc=Z("progress-motion",275,oe({".__P__-ui-progress__indicator":{transition:`transform ${C.slow} ${C.out}`}})),mn=20,Ha=8/(2*Math.PI*mn)*100;function Uc(){const e=Math.round(2*Math.PI*mn/15),t=[];for(let n=0;n<=360;n+=2){const r=n*Math.PI/180,o=mn+1.6*Math.sin(e*r);t.push(`${(24+o*Math.cos(r)).toFixed(2)} ${(24+o*Math.sin(r)).toFixed(2)}`)}return`M${t.join("L")}`}function jc(){const e=t=>at("circle",{class:`${b}-ui-progress__${t}`,cx:24,cy:24,r:mn,pathLength:100});return at("svg",{class:`${b}-ui-progress__ring`,viewBox:"0 0 48 48","aria-hidden":"true",focusable:"false"},[e("track"),at("path",{class:`${b}-ui-progress__wave`,d:Uc(),pathLength:100}),e("arc")])}function Wc(e={}){const t=e.shape==="circle";ie(Hl,it,Fc),t&&ie(Bc);const n=p("div",{className:ce(`${b}-ui-progress`,t&&`${b}-ui-progress--circle`,e.className)},[t?jc():p("div",{className:`${b}-ui-progress__indicator`})]);return n.setAttribute("role","progressbar"),n.setAttribute("aria-valuemin","0"),n.setAttribute("aria-valuemax",String(e.max??100)),e.ariaLabel&&n.setAttribute("aria-label",e.ariaLabel),t&&e.size&&n.style.setProperty(`--${b}-ui-ring-size`,`${e.size}px`),St(n,e.value??null),n}function St(e,t){const n=Number(e.getAttribute("aria-valuemax"))||100,r=e.firstElementChild,o=e.classList.contains(`${b}-ui-progress--circle`);if(t===null){e.removeAttribute("aria-valuenow"),e.dataset.state="indeterminate",delete e.dataset.edge,r&&!o&&(r.style.transform="");return}const a=Math.max(0,Math.min(n,t));e.setAttribute("aria-valuenow",String(a)),e.dataset.state=a>=n?"complete":"loading";const i=a/n;if(i<=.1?e.dataset.edge="start":i>=.95?e.dataset.edge="end":delete e.dataset.edge,o){const s=i*100,d=Math.max(0,100-s-2*Ha);e.style.setProperty(`--${b}-ui-arc`,`${s.toFixed(2)} 100`),e.style.setProperty(`--${b}-ui-rest`,`${d.toFixed(2)} 100`),e.style.setProperty(`--${b}-ui-rest-offset`,`${(-(s+Ha)).toFixed(2)}`)}else r&&(r.style.transform=`translateX(-${100-i*100}%)`)}function Kc(e){return ie(ql),p("div",{className:ce(`${b}-ui-empty`,e.className)},[e.icon?p("div",{className:`${b}-ui-empty__icon`},[he(e.icon)]):null,p("p",{className:`${b}-ui-empty__title`,textContent:e.title}),e.description?p("p",{className:`${b}-ui-empty__description`,textContent:e.description}):null,e.action?p("div",{className:`${b}-ui-empty__action`},[e.action]):null])}const Vc=Z("set-row",410,String.raw`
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
`),Gc=Z("swatches",420,String.raw`
.__P__-ui-sw { display: block; width: 100%; height: 100%; }
.__P__-ui-sw-dot { display: block; width: 18px; height: 18px; border-radius: 999px; box-shadow: 0 0 0 2px rgba(255,255,255,.18), 0 1px 3px rgba(0,0,0,.3); }
.__P__-ui-sw-dot--none { background: transparent; border: 1.5px dashed var(--__P__-muted-foreground); box-shadow: none; }
.__P__-ui-sw-text { font-size: 18px; line-height: 1; color: var(--__P__-muted-foreground); }
.__P__-ui-sw-corner { display: block; width: 26px; height: 26px; background: var(--__P__-primary); opacity: .85; }
.__P__-ui-sw-backdrop { display: grid; place-items: center; color: var(--__P__-t-text); }
.__P__-ui-sw-backdrop .__P__-ui-icon { width: 18px; height: 18px; opacity: .7; }
.__P__-ui-sw-font { font-size: 17px; line-height: 1; color: var(--__P__-foreground); }
`);function se(e){ie(Vc);const t=p("div",{className:`${b}-ui-set__example`});t.setAttribute("aria-live","polite");const n=p("div",{className:ce(`${b}-ui-set`,e.stacked&&`${b}-ui-set--stack`,e.className)},[p("div",{className:`${b}-ui-set__label`},[Re(e.label),e.badge?p("span",{className:`${b}-ui-set__badge`,textContent:Re(e.badge)}):null]),p("div",{className:`${b}-ui-set__control`},[e.control,e.unit?p("span",{className:`${b}-ui-set__unit`,textContent:Re(e.unit)}):null]),e.hint?p("div",{className:`${b}-ui-set__hint`,textContent:Re(e.hint)}):null,t]);return Yc(n,e.example??null),n}function Yc(e,t){const n=e.querySelector(`:scope > .${b}-ui-set__example`);if(!n)return;const r=Re(t);n.textContent=r,n.hidden=!r}function Xc(e){ie(Gc);const t=p("span",{className:`${b}-ui-sw`});return t.style.background=`linear-gradient(90deg, ${e.bg} 0 42%, ${e.surface} 42% 76%, ${e.accent} 76%)`,t}const Jc=Z("segmented",320,oe({...Ta(".__P__-ui-seg",'.__P__-ui-seg__item[aria-checked="true"]'),".__P__-ui-seg":{position:"relative",isolation:"isolate",display:"inline-flex",alignItems:"center",gap:"2px",maxWidth:"100%",height:"36px",padding:"4px",borderRadius:"var(--__P__-radius)",background:"var(--__P__-muted)",color:"var(--__P__-muted-foreground)"},".__P__-ui-seg--full":{display:"flex",width:"100%"},".__P__-ui-seg--sm":{height:"32px",padding:"3px"},".__P__-ui-seg__item":{display:"inline-flex",alignItems:"center",justifyContent:"center",gap:"6px",flex:"1 0 auto",height:"100%",padding:"0 12px",borderRadius:"calc(var(--__P__-radius) - 2px)",fontSize:"14px",fontWeight:500,whiteSpace:"nowrap",WebkitTapHighlightColor:"transparent",transition:`color 0.15s, background-color 0.15s, box-shadow 0.15s, transform ${C.dur} ${C.spring}`},".__P__-ui-seg--sm .__P__-ui-seg__item":{padding:"0 10px",fontSize:"13px"},'.__P__-ui-seg__item:hover, .__P__-ui-seg__item[aria-checked="true"]':{color:"var(--__P__-foreground)"},'.__P__-ui-seg__item[aria-checked="true"]':{background:"var(--__P__-background)",boxShadow:"0 1px 3px rgba(0,0,0,0.2)"},".__P__-ui-seg__item:active:not(:disabled)":{transform:`scale(calc(1 - 0.05 * ${C.k}))`},".__P__-ui-seg__item:disabled":{opacity:.5,pointerEvents:"none"}})),Qc=new WeakMap;function qt(e){ie(it,Jc,Ia);const t=p("div",{className:ce(`${b}-ui-seg`,e.size==="sm"&&`${b}-ui-seg--sm`,e.fullWidth&&`${b}-ui-seg--full`,e.variant&&e.variant!=="pill"&&`${b}-ui-seg--${e.variant}`,e.orientation==="vertical"&&`${b}-ui-seg--vertical`,e.className)});t.setAttribute("role","radiogroup"),e.ariaLabel&&t.setAttribute("aria-label",e.ariaLabel),e.orientation==="vertical"&&t.setAttribute("aria-orientation","vertical"),e.key&&(t.dataset.key=e.key);const n=e.options.map(s=>{const d=typeof s=="string"?{value:s,label:s}:s,c=d.label===void 0?"":Re(d.label),u=p("button",{type:"button",className:`${b}-ui-seg__item`,disabled:!!(d.disabled||e.disabled)},[d.icon?he(d.icon):null,c?p("span",{textContent:c}):null]);return u.setAttribute("role","radio"),u.dataset.value=d.value,d.ariaLabel&&u.setAttribute("aria-label",d.ariaLabel),u.addEventListener("click",()=>a(d.value,!0)),u});t.append(...n);const r=()=>n.find(s=>s.dataset.value===t.dataset.value),o=La(t,r,n);function a(s,d,c=!1){const u=n.find(f=>f.dataset.value===s);if(!u)return;const _=t.dataset.value!==s;t.dataset.value=s;for(const f of n)f.setAttribute("aria-checked",String(f===u)),f.tabIndex=f===u?0:-1;c&&u.focus(),o(),d&&_&&e.onChange?.(s)}t.addEventListener("keydown",s=>{const d=n.filter(m=>!m.disabled),c=d.indexOf(s.target);if(c<0)return;const u=d.length-1,f={ArrowRight:c===u?0:c+1,ArrowDown:c===u?0:c+1,ArrowLeft:c===0?u:c-1,ArrowUp:c===0?u:c-1,Home:0,End:u}[s.key];if(f===void 0)return;s.preventDefault();const h=d[f];h?.dataset.value!==void 0&&a(h.dataset.value,!0,!0)});const i=e.value??n.find(s=>!s.disabled)?.dataset.value;return i!==void 0&&a(i,!1),!r()&&n[0]&&(n[0].tabIndex=0),Qc.set(t,s=>a(s,!1)),ya(t,{get:()=>t.dataset.value??"",set:s=>a(s,!1)}),t}const Ct=".__P__-ui-copy__icons",Zc=Z("copy-button",330,oe({[Ct]:{display:"inline-grid",placeItems:"center",flexShrink:0},[`${Ct} > svg`]:{gridArea:"1 / 1",transition:`opacity ${C.fast} ${C.out}, transform ${C.slow} ${C.spring}`},[`${Ct} > svg + svg`]:{opacity:0,transform:`scale(0.5) rotate(calc(-45deg * ${C.k}))`},[`.__P__-ui-copy[data-copied] ${Ct} > svg:first-child`]:{opacity:0,transform:`scale(0.5) rotate(calc(45deg * ${C.k}))`},[`.__P__-ui-copy[data-copied] ${Ct} > svg + svg`]:{opacity:1,transform:"none",color:"var(--__P__-success)"},[`.__P__-ui-copy[data-copied] ${Ct} > svg + svg path`]:{strokeDasharray:24,strokeDashoffset:24,animation:`__P__-ui-m-draw ${C.dur} ${C.out} calc(${C.fast} / 2) forwards`}})),qa=new WeakMap;async function ed(e){const t=typeof navigator>"u"?void 0:navigator.clipboard;if(!t?.writeText)throw new Error("pinus-ui-kit: no clipboard API here; pass copyButton({ write })");await t.writeText(e)}function td(e,t,n,r){clearTimeout(qa.get(e)),e.removeAttribute("data-copied"),e.offsetWidth,e.setAttribute("data-copied",""),t.textContent=n,qa.set(e,window.setTimeout(()=>{e.removeAttribute("data-copied"),t.textContent=""},r))}function Ba(e){ie(it,Zc);const t=H({...e.label?{label:e.label}:{},variant:e.variant??"outline",size:e.size??(e.label?"default":"icon"),className:ce(`${b}-ui-copy`,e.className)}),n=p("span",{className:`${b}-ui-copy__icons`},[he("copy"),he("check")]);n.setAttribute("aria-hidden","true");const r=p("span",{className:`${b}-ui-sr-only`});r.setAttribute("role","status"),t.prepend(n),t.append(r);const o=e.ariaLabel??e.label;return o&&t.setAttribute("aria-label",o),t.addEventListener("click",()=>{const a=typeof e.text=="function"?e.text():e.text;Promise.resolve().then(()=>(e.write??ed)(a)).then(()=>{td(t,r,e.copiedLabel??"Copied",e.duration??1500),e.onCopy?.(a)},i=>e.onError?.(i))}),t}const xr=e=>({background:`color-mix(in srgb, var(${e}) 10%, var(--__P__-card))`,borderColor:`color-mix(in srgb, var(${e}) 35%, transparent)`,color:`var(${e})`}),nd=Z("alert",385,oe({".__P__-ui-alert":{position:"relative",display:"flex",alignItems:"flex-start",gap:"12px",padding:"12px 16px",border:"1px solid var(--__P__-border)",borderRadius:"var(--__P__-radius)",background:"var(--__P__-card)",color:"var(--__P__-card-foreground)",fontSize:"14px",lineHeight:"20px"},".__P__-ui-alert svg.__P__-ui-alert__icon":{width:"16px",height:"16px",marginTop:"2px",flexShrink:0,color:"currentColor"},".__P__-ui-alert__body":{display:"flex",flexDirection:"column",gap:"2px",flex:1,minWidth:0},".__P__-ui-alert__title":{fontSize:"14px",fontWeight:600,lineHeight:"20px",letterSpacing:"-0.01em"},".__P__-ui-alert__description":{fontSize:"13px",lineHeight:"19px",color:"var(--__P__-muted-foreground)",overflowWrap:"anywhere"},".__P__-ui-alert__action":{display:"flex",alignItems:"center",gap:"8px",flexShrink:0,alignSelf:"center"},".__P__-ui-alert__close":{display:"inline-flex",alignItems:"center",justifyContent:"center",width:"24px",height:"24px",padding:0,margin:"-2px -6px -2px 0",border:"none",borderRadius:"calc(var(--__P__-radius) - 4px)",background:"transparent",color:"currentColor",opacity:.6,cursor:"pointer",flexShrink:0,transition:"opacity 0.15s, background 0.15s"},".__P__-ui-alert__close:hover":{opacity:1,background:"color-mix(in srgb, currentColor 10%, transparent)"},".__P__-ui-alert__close:focus-visible":{outline:"2px solid var(--__P__-ring)",outlineOffset:"2px",opacity:1},".__P__-ui-alert__close svg.__P__-ui-icon":{width:"14px",height:"14px"},".__P__-ui-alert--destructive":xr("--__P__-danger"),".__P__-ui-alert--warning":xr("--__P__-warning"),".__P__-ui-alert--success":xr("--__P__-success"),".__P__-ui-alert--destructive .__P__-ui-alert__description, .__P__-ui-alert--warning .__P__-ui-alert__description, .__P__-ui-alert--success .__P__-ui-alert__description":{color:"color-mix(in srgb, currentColor 82%, var(--__P__-foreground))"}})),rd={default:"info",destructive:"circle-x",warning:"triangle-alert",success:"check"};function od(e,t){return e===!1?null:e===void 0||typeof e=="string"?he(e??rd[t],`${b}-ui-alert__icon`):jn(e)?(e.classList.add(`${b}-ui-icon`,`${b}-ui-alert__icon`),e.hasAttribute("aria-hidden")||e.setAttribute("aria-hidden","true"),e):null}function Fa(e){ie(nd);const t=e.variant??"default",n=Re(e.title),r=e.description!==void 0?wl(e.description):[],o=p("div",{className:`${b}-ui-alert__body`},[n?p("div",{className:`${b}-ui-alert__title`,textContent:n}):null,r.length>0?p("div",{className:`${b}-ui-alert__description`},r):null]),a=p("div",{className:ce(`${b}-ui-alert`,`${b}-ui-alert--${t}`,e.className)});a.setAttribute("role",t==="destructive"||t==="warning"?"alert":"status");const i=od(e.icon,t);if(i&&a.append(i),a.append(o),e.action&&a.append(p("div",{className:`${b}-ui-alert__action`},[e.action])),e.dismissible){const s=p("button",{type:"button",className:`${b}-ui-alert__close`,onClick:()=>{a.remove(),e.onDismiss?.()}},[he("x")]);s.setAttribute("aria-label",Dt("dismiss")),a.append(s)}return a}const Ua=e=>({background:`color-mix(in srgb, var(${e}) 15%, transparent)`,color:`var(${e})`,borderColor:`color-mix(in srgb, var(${e}) 30%, transparent)`}),ad=Z("chip",390,oe({".__P__-ui-chip":{display:"inline-flex",alignItems:"center",border:"1px solid transparent",borderRadius:"9999px",fontSize:"12px",fontWeight:500,lineHeight:"16px",whiteSpace:"nowrap",userSelect:"none",transition:"background 0.15s, border-color 0.15s, color 0.15s, box-shadow 0.15s"},".__P__-ui-chip__body":{display:"inline-flex",alignItems:"center",gap:"4px",padding:"3px 10px",border:"none",borderRadius:"9999px",background:"transparent",color:"inherit",font:"inherit",lineHeight:"inherit"},"button.__P__-ui-chip__body":{cursor:"pointer"},"button.__P__-ui-chip__body:focus-visible":{outline:"2px solid var(--__P__-ring)",outlineOffset:"1px"},".__P__-ui-chip--removable .__P__-ui-chip__body":{paddingRight:"4px"},".__P__-ui-chip__body svg.__P__-ui-icon":{width:"12px",height:"12px",flexShrink:0},".__P__-ui-chip__prefix":{opacity:.65,fontWeight:400},".__P__-ui-chip__remove":{display:"inline-flex",alignItems:"center",justifyContent:"center",width:"18px",height:"18px",marginRight:"3px",padding:0,border:"none",borderRadius:"9999px",background:"transparent",color:"currentColor",opacity:.7,cursor:"pointer",flexShrink:0,transition:"opacity 0.15s, background 0.15s"},".__P__-ui-chip__remove:hover":{opacity:1,background:"color-mix(in srgb, currentColor 15%, transparent)"},".__P__-ui-chip__remove:focus-visible":{outline:"2px solid var(--__P__-ring)",outlineOffset:"1px",opacity:1},".__P__-ui-chip__remove svg.__P__-ui-icon":{width:"11px",height:"11px"},".__P__-ui-chip--default":{background:"var(--__P__-primary)",color:"var(--__P__-primary-foreground)"},".__P__-ui-chip--clickable.__P__-ui-chip--default:hover":{background:"color-mix(in srgb, var(--__P__-primary) 90%, transparent)"},".__P__-ui-chip--secondary":{background:"var(--__P__-secondary)",color:"var(--__P__-secondary-foreground)"},".__P__-ui-chip--clickable.__P__-ui-chip--secondary:hover":{background:"color-mix(in srgb, var(--__P__-secondary) 82%, var(--__P__-foreground))"},".__P__-ui-chip--outline":{background:"transparent",borderColor:"var(--__P__-border)",color:"var(--__P__-foreground)"},".__P__-ui-chip--clickable.__P__-ui-chip--outline:hover":{background:"var(--__P__-accent)",color:"var(--__P__-accent-foreground)"},".__P__-ui-chip--destructive":{background:"var(--__P__-destructive)",color:"var(--__P__-destructive-foreground)"},".__P__-ui-chip--clickable.__P__-ui-chip--destructive:hover":{background:"color-mix(in srgb, var(--__P__-destructive) 88%, transparent)"},".__P__-ui-chip--success":Ua("--__P__-success"),".__P__-ui-chip--clickable.__P__-ui-chip--success:hover":{background:"color-mix(in srgb, var(--__P__-success) 24%, transparent)"},".__P__-ui-chip--warning":Ua("--__P__-warning"),".__P__-ui-chip--clickable.__P__-ui-chip--warning:hover":{background:"color-mix(in srgb, var(--__P__-warning) 24%, transparent)"},".__P__-ui-chip--active.__P__-ui-chip--outline, .__P__-ui-chip--active.__P__-ui-chip--secondary":{background:"var(--__P__-primary)",color:"var(--__P__-primary-foreground)",borderColor:"var(--__P__-primary)"},".__P__-ui-chip--active:not(.__P__-ui-chip--outline):not(.__P__-ui-chip--secondary)":{boxShadow:"0 0 0 2px var(--__P__-ring)"}}));function id(e){return e?typeof e=="string"?he(e):jn(e)?(e.classList.add(`${b}-ui-icon`),e.hasAttribute("aria-hidden")||e.setAttribute("aria-hidden","true"),e):null:null}function sd(e){ie(ad);const t=e.variant??"default",n=Re(e.label),r=Re(e.prefix),o=typeof e.onClick=="function",a=typeof e.onRemove=="function",i=[id(e.icon),r?p("span",{className:`${b}-ui-chip__prefix`,textContent:r}):null,p("span",{className:`${b}-ui-chip__label`,textContent:n})],s=o?p("button",{type:"button",className:`${b}-ui-chip__body`},i):p("span",{className:`${b}-ui-chip__body`},i);o&&e.active!==void 0&&s.setAttribute("aria-pressed",String(e.active));const d=p("span",{className:ce(`${b}-ui-chip`,`${b}-ui-chip--${t}`,o&&`${b}-ui-chip--clickable`,a&&`${b}-ui-chip--removable`,e.active&&`${b}-ui-chip--active`,e.className)},[s]);if(e.active!==void 0&&(d.dataset.state=e.active?"active":"inactive"),e.title&&(d.title=e.title),o&&d.addEventListener("click",c=>{e.onClick?.(c)}),a){const c=p("button",{type:"button",className:`${b}-ui-chip__remove`,onClick:_=>{_.stopPropagation(),e.onRemove?.(_)}},[he("x")]),u=e.removeLabel!==void 0?Re(e.removeLabel):`${Dt("dismiss")} ${r}${n}`.trim();c.setAttribute("aria-label",u),d.append(c)}return d}const ld={"common.close":"Close","common.save":"Save","common.copy":"Copy","common.copied":"Copied","common.restore":"Restore","common.retry":"Retry","common.language":"Language","common.lang.auto":"Auto","common.lang.ru":"RU","common.lang.en":"EN","common.updateAvailable":"Update available","common.install":"Install","common.upToDate":"Up to date","common.updateFailed":"Update check failed","menu.open":"Open ExHentai Hub","menu.settings":"Settings & Modules","menu.restore":"Restore session","menu.copyJson":"Copy JSON","menu.toEH":"Open E-Hentai","menu.toEx":"Open ExHentai","menu.checkUpdates":"Check updates","auth.title":"ExHentai","auth.moduleName":"Auth & Session","auth.moduleDesc":"Auto login, cookie guard, and incognito sync","auth.login":"Login","auth.password":"Password","auth.signIn":"Sign in","auth.forum":"Forum","auth.advanced":"Advanced","auth.switchAccount":"Switch account","auth.sessionActive":"Session active","auth.importLabel":"Import (header / JSON / Netscape)","auth.memberId":"Member ID","auth.igneous":"Igneous","auth.passHash":"Pass hash","auth.autoOpen":"Auto-open dialog","auth.autoReload":"Auto-reload page","auth.syncEH":"Sync E-Hentai","auth.syncEx":"Sync ExHentai","auth.dotOk":"ExHentai: signed in","auth.dotWarn":"ExHentai: sign in required","auth.status.manual":"Signed in","auth.status.sad_panda":"Session expired","auth.status.missing_credentials":"Sign in required","auth.status.unauthenticated_page":"Sign in required","auth.status.igneous_mystery":"Token rejected","auth.status.missing_igneous":"Missing token","auth.msg.enterCreds":"Enter login and password","auth.msg.verifyOnForum":"Verify on forum","auth.msg.badCreds":"Wrong login or password","auth.msg.networkError":"Network error","auth.msg.done":"Done","auth.msg.doneNoToken":"Signed in, no token","auth.msg.imported":"Imported","auth.msg.rejectedToken":"Rejected","auth.msg.badId":"Invalid ID","auth.msg.badHash":"Invalid hash","auth.msg.badIgneous":"Invalid igneous","auth.msg.saved":"Saved","auth.msg.restored":"Restored","settings.title":"ExHentai Settings","settings.btn":"Settings","settings.openHub":"Settings & Modules","settings.tab.appearance":"Appearance","settings.tab.modules":"Modules","settings.general":"General","settings.shadcn.enable":"Shadcn UI theme","settings.shadcn.preset":"Theme preset","settings.shadcn.accent":"Accent color","settings.shadcn.radius":"Corners","settings.dockPos":"Corner button position","settings.dockPos.br":"Bottom-right","settings.dockPos.bl":"Bottom-left","settings.dockPos.tr":"Top-right","settings.dockPos.tl":"Top-left","settings.preview.title":"Preview","settings.preview.tag":"female:tag","settings.preview.btn":"Action","settings.accent.theme":"Theme","settings.accent.zinc":"Zinc","settings.accent.blue":"Blue","settings.accent.violet":"Violet","settings.accent.rose":"Rose","settings.accent.amber":"Amber","settings.accent.emerald":"Emerald","settings.accent.cyan":"Cyan","settings.radius.sharp":"2px","settings.radius.small":"5px","settings.radius.default":"8px","settings.radius.round":"12px","settings.modules.locked":"Core","settings.modules.active":"Enabled","settings.modules.off":"Off","settings.updates.check":"Check updates","mod.ui.shadcn.name":"Shadcn UI Theme","mod.ui.shadcn.desc":"Full ExHentai restyle with presets, accents, and light themes","mod.search.tagSuggest.name":"Tag Autocomplete","mod.search.tagSuggest.desc":"Live tag suggestions, short namespaces, and synced bookmarks","ts.bookmarks":"Bookmarks","ts.tags":"Tags","ts.loading":"Loading...","ts.empty":"No matching tags","ts.error":"Failed to load tags","ts.pin":"Bookmark tag","ts.unpin":"Remove bookmark","ts.chipsToggle":"Interactive tag chips bar","ts.cacheTtl":"Cache TTL","ts.clearCache":"Clear cache","ts.cacheCleared":"Tag cache cleared","ts.copyBookmarks":"Copy bookmarks","ts.chipHint":"Click: cycle - / ~ · Middle-click: remove","settings.tab.filters":"Filters & Tracker","settings.tab.tools":"Tools","settings.fullWidth":"Full width layout","settings.adsBeGone":"Hide ad iframes","mod.gallery.tracker.name":"Tracker & Filters","mod.gallery.tracker.desc":"Visited history, hidden galleries, regex filters, and tag preview","mod.gallery.autopager.name":"Autopager & Perks","mod.gallery.autopager.desc":"Infinite scroll, lazy thumbnails with comment pause, full width, ad block","mod.gallery.enhancer.name":"Page Enhancer","mod.gallery.enhancer.desc":"Quick favorites, in-page popups, magnet copy, hover preview, MPV & hotkeys","mod.reader.comic.name":"Comic Reader","mod.reader.comic.desc":"Fullscreen reader with single/double/vertical modes, RTL/LTR, zoom & filters","mod.favorites.export.name":"Favorites Export","mod.favorites.export.desc":"Crawl and export favorites to TXT, JSON, or CSV","tracker.visited":"Visited","tracker.hidden":"Hidden","tracker.downloaded":"Downloaded","tracker.hideVisited":"Hide visited","tracker.showVisited":"Show visited","tracker.showHidden":"Show hidden","tracker.hideHidden":"Hide hidden","tracker.filtersOn":"Filters on","tracker.filtersOff":"Filters off","tracker.history":"History","tracker.batchOpen":"Open batch","tracker.softHide":"Soft hide (dim instead of remove)","tracker.filtersEnabled":"Enable client-side filters","tracker.tagPreview":"Tag preview on hover","tracker.minPages":"Minimum pages","tracker.minRating":"Minimum rating","tracker.titleRegex":"Title regex (one per line)","tracker.uploaderRegex":"Uploader regex (one per line)","tracker.tagRegex":"Tag regex (one per line)","tracker.never":"Never visited","tracker.hide":"Hide","tracker.unhide":"Unhide","tracker.delete":"Delete","tracker.export":"Export","tracker.import":"Import","tracker.clear":"Clear","tracker.openHistory":"Open history","tracker.noRecords":"No records yet","tracker.emptyTitle":"No items","tracker.hiddenCount":"Filtered on page","tracker.batchOpened":"Opened galleries","tracker.imported":"Imported entries","tracker.cleared":"Store cleared","ap.infiniteList":"Infinite scroll on lists","ap.moreThumbs":"Load more thumbnails on gallery page","ap.commentPause":"Pause thumbnails for comments","ap.prefetchNext":"Prefetch next page in background","ap.liveUrl":"Update URL while scrolling","ap.maxPages":"Max auto-loaded pages (0 = unlimited)","ap.page":"Page","ap.loading":"Loading...","ap.paused":"Paused","ap.done":"End","ap.pause":"Pause","ap.resume":"Resume","ap.comments":"Comments","ap.top":"Top","ap.bottom":"Bottom","ap.prev":"Prev","ap.next":"Next","ap.loadMore":"Load more","enh.quickFav":"Quick favorites picker","enh.betterPopups":"In-page archive/torrent/fav popups","enh.copyMagnet":"Copy magnet button on torrents","enh.quickTorrent":"Direct download single torrent","enh.jpTitle":"Japanese tab title","enh.hoverPreview":"Thumbnail hover preview","enh.commentLinks":"Linkify URLs in comments","enh.altRating":"Alternative fav/rating ratio","enh.jumpButtons":"Top / Bottom jump buttons","enh.openNewTab":"Open galleries in new tab","enh.improvedNav":"Extra navigation links","enh.dawnReward":"Collect daily Dawn reward","enh.keyNav":"Keyboard navigation (J/K, Arrows)","enh.mpv":"MPV viewer enhancements","enh.galleryTagSearch":"Alt-click tag search on gallery","enh.favTitle":"Quick Favorite","enh.favNote":"Note (optional)","enh.favRemove":"Remove from Favorites","enh.favSaved":"Favorite updated","enh.favFailed":"Favorite request failed","enh.magnet":"Magnet","enh.archive":"Archive","enh.torrents":"Torrents","enh.forums":"Forums","enh.wiki":"Wiki","enh.switchEH":"E-Hentai","enh.switchEX":"ExHentai","enh.fitHeight":"Fit height","enh.fitWidth":"Fit width","enh.commentHideUsers":"Hide comments by users (CSV)","enh.commentHideKeywords":"Hide comments by keywords (CSV)","enh.dawnCollected":"Daily Dawn reward checked","enh.archiveBtn":"A","enh.tierMasterwork":"Masterwork","enh.tierExcellent":"Excellent","enh.tierGood":"Good","enh.tierAverage":"Average","enh.tierLow":"Low","reader.launch":"Read Comic","reader.open":"Open Reader","reader.fitScreen":"Fit screen","reader.fitOriginal":"Original","reader.mode":"Reader mode","reader.mode.single":"Single","reader.mode.double":"Double","reader.mode.auto":"Auto","reader.mode.vertical":"Vertical","reader.dir":"Direction","reader.dir.rtl":"RTL","reader.dir.ltr":"LTR","reader.fit":"Image fit","reader.fit.contain":"Contain","reader.fit.width":"Width","reader.fit.height":"Height","reader.fit.original":"Original","reader.preload":"Preload pages","reader.pageFill":"Page fill","reader.filters":"Filters","reader.brightness":"Brightness","reader.contrast":"Contrast","reader.saturate":"Saturation","reader.autoScroll":"Auto-scroll","reader.fullscreen":"Fullscreen","reader.reload":"Reload","reader.jumpPrompt":"Jump to page","reader.errorRetry":"Failed to load — click to retry","reader.quota509":"Image viewing limit reached (509)","reader.resume":"Resume page","fav.exportBtn":"Export Favorites","fav.title":"Export All Favorites","fav.start":"Start","fav.stop":"Stop","fav.delay":"Delay (ms)","fav.hideTable":"Hide page table while crawling","fav.toggleTitles":"Toggle titles","fav.downloadTxt":"TXT","fav.downloadJson":"JSON","fav.downloadCsv":"CSV","fav.idle":"Ready to crawl from current page","fav.running":"Crawling","fav.stopped":"Stopped","fav.done":"Completed","fav.warnOffset":"Warning: URL is paginated — crawl starts from this page","fav.noHits":"No favorites found on this page","fav.items":"items","fav.pages":"pages","antiban.title":"Anti-ban guard","antiban.profile":"Request profile","antiban.profile.safe":"Safe","antiban.profile.balanced":"Balanced","antiban.profile.fast":"Fast","antiban.status":"Status","antiban.ok":"OK","antiban.cooldown":"Cooldown","antiban.reset":"Reset","antiban.toast":"Rate limit detected — requests paused","ap.delayMs":"Page delay (ms)"},cd={"common.close":"Закрыть","common.save":"Сохранить","common.copy":"Копировать","common.copied":"Скопировано","common.restore":"Восстановить","common.retry":"Повторить","common.language":"Язык","common.lang.auto":"Авто","common.lang.ru":"RU","common.lang.en":"EN","common.updateAvailable":"Доступна","common.install":"Обновить","common.upToDate":"Актуальная версия","common.updateFailed":"Ошибка проверки обновлений","menu.open":"Открыть ExHentai Hub","menu.settings":"Настройки и модули","menu.restore":"Восстановить сессию","menu.copyJson":"Копировать JSON","menu.toEH":"Открыть E-Hentai","menu.toEx":"Открыть ExHentai","menu.checkUpdates":"Проверить обновления","auth.title":"ExHentai","auth.moduleName":"Вход и сессия","auth.moduleDesc":"Автовход, защита кук и синк в инкогнито","auth.login":"Логин","auth.password":"Пароль","auth.signIn":"Войти","auth.forum":"Форум","auth.advanced":"Дополнительно","auth.switchAccount":"Сменить аккаунт","auth.sessionActive":"Сессия активна","auth.importLabel":"Импорт (header / JSON / Netscape)","auth.memberId":"Member ID","auth.igneous":"Igneous","auth.passHash":"Pass hash","auth.autoOpen":"Автооткрытие окна","auth.autoReload":"Автообновление страницы","auth.syncEH":"Синк с E-Hentai","auth.syncEx":"Синк с ExHentai","auth.dotOk":"ExHentai: вход выполнен","auth.dotWarn":"ExHentai: нужен вход","auth.status.manual":"Вход выполнен","auth.status.sad_panda":"Сессия истекла","auth.status.missing_credentials":"Нужен вход","auth.status.unauthenticated_page":"Нужен вход","auth.status.igneous_mystery":"Токен отклонён","auth.status.missing_igneous":"Нет токена","auth.msg.enterCreds":"Введите логин и пароль","auth.msg.verifyOnForum":"Нужна проверка на форуме","auth.msg.badCreds":"Неверный логин или пароль","auth.msg.networkError":"Ошибка сети","auth.msg.done":"Готово","auth.msg.doneNoToken":"Вошёл, но токена нет","auth.msg.imported":"Импортировано","auth.msg.rejectedToken":"Отклонён","auth.msg.badId":"Некорректный ID","auth.msg.badHash":"Некорректный hash","auth.msg.badIgneous":"Недопустимый igneous","auth.msg.saved":"Сохранено","auth.msg.restored":"Восстановлено","settings.title":"Настройки ExHentai","settings.btn":"Настройки","settings.openHub":"Настройки и модули","settings.tab.appearance":"Оформление","settings.tab.modules":"Модули","settings.general":"Общие","settings.shadcn.enable":"Тема shadcn/ui","settings.shadcn.preset":"Пресет темы","settings.shadcn.accent":"Акцент","settings.shadcn.radius":"Скругление","settings.dockPos":"Позиция кнопки в углу","settings.dockPos.br":"Снизу справа","settings.dockPos.bl":"Снизу слева","settings.dockPos.tr":"Сверху справа","settings.dockPos.tl":"Сверху слева","settings.preview.title":"Превью","settings.preview.tag":"female:tag","settings.preview.btn":"Кнопка","settings.accent.theme":"По теме","settings.accent.zinc":"Цинк","settings.accent.blue":"Синий","settings.accent.violet":"Фиолетовый","settings.accent.rose":"Розовый","settings.accent.amber":"Янтарный","settings.accent.emerald":"Изумрудный","settings.accent.cyan":"Бирюзовый","settings.radius.sharp":"2px","settings.radius.small":"5px","settings.radius.default":"8px","settings.radius.round":"12px","settings.modules.locked":"Базовый","settings.modules.active":"Вкл","settings.modules.off":"Выкл","settings.updates.check":"Проверить обновления","mod.ui.shadcn.name":"Тема shadcn/ui","mod.ui.shadcn.desc":"Редизайн ExHentai с пресетами, акцентами и светлыми темами","mod.search.tagSuggest.name":"Подсказки тегов","mod.search.tagSuggest.desc":"Автодополнение, короткие неймспейсы и закладки тегов","ts.bookmarks":"Закладки","ts.tags":"Теги","ts.loading":"Загрузка...","ts.empty":"Ничего не найдено","ts.error":"Не удалось загрузить теги","ts.pin":"В закладки","ts.unpin":"Убрать из закладок","ts.chipsToggle":"Панель чипов тегов","ts.cacheTtl":"Кэш подсказок","ts.clearCache":"Очистить кэш","ts.cacheCleared":"Кэш тегов очищен","ts.copyBookmarks":"Копировать закладки","ts.chipHint":"Клик: - / ~ · Средняя кнопка: удалить","settings.tab.filters":"Фильтры и история","settings.tab.tools":"Инструменты","settings.fullWidth":"Во всю ширину экрана","settings.adsBeGone":"Скрыть рекламу (iframe)","mod.gallery.tracker.name":"Трекер и фильтры","mod.gallery.tracker.desc":"История просмотров, скрытые галереи, regex-фильтры и превью тегов","mod.gallery.autopager.name":"Автоподгрузка и Perks","mod.gallery.autopager.desc":"Бесконечная лента, ленивые миниатюры с паузой на комменты, полная ширина","mod.gallery.enhancer.name":"Улучшатель страниц","mod.gallery.enhancer.desc":"Быстрое избранное, попапы, magnet, превью, MPV и горячие клавиши","mod.reader.comic.name":"Читалка манги","mod.reader.comic.desc":"Полноэкранный ридер: 1/2 страницы, вертикальный режим, RTL/LTR, зум и фильтры","mod.favorites.export.name":"Экспорт избранного","mod.favorites.export.desc":"Сбор и выгрузка избранного в TXT, JSON и CSV","tracker.visited":"Просмотрено","tracker.hidden":"Скрыто","tracker.downloaded":"Скачано","tracker.hideVisited":"Скрыть просм.","tracker.showVisited":"Показать просм.","tracker.showHidden":"Показать скрытые","tracker.hideHidden":"Спрятать скрытые","tracker.filtersOn":"Фильтры вкл","tracker.filtersOff":"Фильтры выкл","tracker.history":"История","tracker.batchOpen":"Открыть пачку","tracker.softHide":"Мягкое скрытие (затемнение вместо удаления)","tracker.filtersEnabled":"Включить фильтры на клиенте","tracker.tagPreview":"Превью тегов при наведении","tracker.minPages":"Минимум страниц","tracker.minRating":"Минимальный рейтинг","tracker.titleRegex":"Regex по названию (по строке)","tracker.uploaderRegex":"Regex по автору (по строке)","tracker.tagRegex":"Regex по тегам (по строке)","tracker.never":"Не открывалось","tracker.hide":"Скрыть","tracker.unhide":"Показать","tracker.delete":"Удалить","tracker.export":"Экспорт","tracker.import":"Импорт","tracker.clear":"Очистить","tracker.openHistory":"Открыть историю","tracker.noRecords":"Записей пока нет","tracker.emptyTitle":"Пусто","tracker.hiddenCount":"Скрыто на странице","tracker.batchOpened":"Открыто галерей","tracker.imported":"Импортировано записей","tracker.cleared":"Список очищен","ap.infiniteList":"Бесконечная прокрутка списков","ap.moreThumbs":"Догрузка миниатюр на странице галереи","ap.commentPause":"Пауза миниатюр при переходе к комментам","ap.prefetchNext":"Предзагрузка следующей страницы","ap.liveUrl":"Обновлять URL при прокрутке","ap.maxPages":"Макс. страниц (0 = без лимита)","ap.page":"Страница","ap.loading":"Загрузка...","ap.paused":"Пауза","ap.done":"Конец","ap.pause":"Пауза","ap.resume":"Продолжить","ap.comments":"Комментарии","ap.top":"Наверх","ap.bottom":"Вниз","ap.prev":"Назад","ap.next":"Далее","ap.loadMore":"Загрузить ещё","enh.quickFav":"Быстрое избранное","enh.betterPopups":"Встроенные попапы (архив, торренты, избранное)","enh.copyMagnet":"Кнопка Magnet для торрентов","enh.quickTorrent":"Сразу качать единственный торрент","enh.jpTitle":"Японский заголовок вкладки","enh.hoverPreview":"Превью миниатюр при наведении","enh.commentLinks":"Кликабельные ссылки в комментариях","enh.altRating":"Рейтинг избранное/оценки","enh.jumpButtons":"Кнопки Вверх / Вниз","enh.openNewTab":"Открывать галереи в новой вкладке","enh.improvedNav":"Доп. ссылки в верхнем меню","enh.dawnReward":"Ежедневная награда Dawn","enh.keyNav":"Навигация клавишами (J/K, стрелки)","enh.mpv":"Улучшения MPV-ридера","enh.galleryTagSearch":"Alt+клик по тегу для поиска","enh.favTitle":"В избранное","enh.favNote":"Заметка (необязательно)","enh.favRemove":"Удалить из избранного","enh.favSaved":"Избранное обновлено","enh.favFailed":"Ошибка избранного","enh.magnet":"Magnet","enh.archive":"Архив","enh.torrents":"Торренты","enh.forums":"Форум","enh.wiki":"Вики","enh.switchEH":"E-Hentai","enh.switchEX":"ExHentai","enh.fitHeight":"По высоте","enh.fitWidth":"По ширине","enh.commentHideUsers":"Скрыть комменты от (CSV)","enh.commentHideKeywords":"Скрыть комменты со словами (CSV)","enh.dawnCollected":"Награда Dawn проверена","enh.archiveBtn":"A","enh.tierMasterwork":"Шедевр","enh.tierExcellent":"Отлично","enh.tierGood":"Хорошо","enh.tierAverage":"Средне","enh.tierLow":"Низкий","reader.launch":"Читать мангу","reader.open":"Открыть ридер","reader.fitScreen":"Вписать в экран","reader.fitOriginal":"Оригинал","reader.mode":"Режим чтения","reader.mode.single":"1 стр.","reader.mode.double":"Разворот","reader.mode.auto":"Авто","reader.mode.vertical":"Лента","reader.dir":"Направление","reader.dir.rtl":"RTL","reader.dir.ltr":"LTR","reader.fit":"Масштаб","reader.fit.contain":"Вписать","reader.fit.width":"По ширине","reader.fit.height":"По высоте","reader.fit.original":"100%","reader.preload":"Предзагрузка стр.","reader.pageFill":"Сдвиг разворота","reader.filters":"Фильтры","reader.brightness":"Яркость","reader.contrast":"Контраст","reader.saturate":"Насыщенность","reader.autoScroll":"Автопрокрутка","reader.fullscreen":"Полный экран","reader.reload":"Перезагрузить","reader.jumpPrompt":"Перейти на страницу","reader.errorRetry":"Ошибка загрузки — нажмите для повтора","reader.quota509":"Достигнут лимит просмотров (509)","reader.resume":"Продолжить со стр.","fav.exportBtn":"Экспорт избранного","fav.title":"Экспорт всего избранного","fav.start":"Старт","fav.stop":"Стоп","fav.delay":"Пауза (мс)","fav.hideTable":"Скрыть таблицу во время сбора","fav.toggleTitles":"Заголовки вкл/выкл","fav.downloadTxt":"TXT","fav.downloadJson":"JSON","fav.downloadCsv":"CSV","fav.idle":"Готово к сбору с текущей страницы","fav.running":"Сбор","fav.stopped":"Остановлено","fav.done":"Готово","fav.warnOffset":"Внимание: сбор пойдёт с текущей страницы","fav.noHits":"На странице нет избранного","fav.items":"шт.","fav.pages":"стр.","antiban.title":"Антибан и лимиты","antiban.profile":"Профиль запросов","antiban.profile.safe":"Осторожный","antiban.profile.balanced":"Баланс","antiban.profile.fast":"Быстрый","antiban.status":"Статус","antiban.ok":"ОК","antiban.cooldown":"Пауза","antiban.reset":"Сбросить","antiban.toast":"Лимит запросов — пауза для защиты от бана","ap.delayMs":"Пауза между стр. (мс)"},ja="core.lang",vr=new Set;function Wa(){const e=Pe(ja,"auto");return e==="ru"||e==="en"?e:"auto"}function yr(e=Wa()){return e==="ru"||e==="en"?e:(typeof navigator<"u"&&navigator.language||"en").toLowerCase().startsWith("ru")?"ru":"en"}function dd(e){xe(ja,e);for(const t of vr)try{t()}catch{}try{lc()}catch{}}function Bt(e){return vr.add(e),()=>vr.delete(e)}function l(e,t){return yr(t)==="ru"?cd[e]:ld[e]}let Ka=!1;function ud(){Ka||(Ka=!0,ul({prefix:"ehx",strings:{close:()=>l("common.close"),dismiss:()=>l("common.close")},container:()=>document.documentElement}),ec("dark"))}const st=new Map,$t=[],wr=[],kr=new Set;function pd(){for(const e of kr)try{e()}catch{}}function Va(e){return kr.add(e),()=>kr.delete(e)}function _d(e){const t=new Map(e.map(i=>[i.id,i])),n=new Map,r=new Map;for(const i of e)n.set(i.id,0),r.set(i.id,[]);for(const i of e){const s=new Set([...i.requires??[],...i.after??[]]);for(const d of s)!t.has(d)||d===i.id||(r.get(d)?.push(i.id),n.set(i.id,(n.get(i.id)??0)+1))}const o=[];for(const i of e)(n.get(i.id)??0)===0&&o.push(i.id);const a=[];for(;o.length>0;){const i=o.shift();if(i){a.push(i);for(const s of r.get(i)??[]){const d=(n.get(s)??0)-1;n.set(s,d),d===0&&o.push(s)}}}for(const i of e)a.includes(i.id)||a.push(i.id);return a}function fd(e){st.clear(),$t.length=0;for(const t of e){const n=t.locked?!0:ot(t.id,"enabled",t.defaultEnabled);st.set(t.id,{module:t,enabled:n,setupDone:!1,mounted:!1,cleanups:[]})}$t.push(..._d(e))}function hd(){return $t.map(e=>st.get(e)).filter(e=>!!e).map(e=>({id:e.module.id,name:e.module.name(),description:e.module.description?e.module.description():"",enabled:e.enabled,locked:!!e.module.locked}))}function Ft(e){return st.get(e)?.enabled??!1}function Ga(e,t,n){return e.sites&&!e.sites.includes(t)?!1:e.pages==="any"?!0:e.pages.includes(n)}function Pr(e,t,n){return{moduleId:e.module.id,site:t,page:n,onCleanup(r){e.cleanups.push(r)}}}function Et(e,t,n){try{n()}catch(r){il(e,`${t} failed`,r)}}function gd(){const e=be(),t=Oo();for(const n of $t){const r=st.get(n);!r||!r.enabled||Ga(r.module,e,t)&&r.module.early&&Et(n,"early",()=>r.module.early?.())}}function Ya(e){const t=be(),n=Oo();for(const r of $t){const o=st.get(r);if(!o)continue;const a=o.enabled&&Ga(o.module,t,n);if(a&&!o.mounted){if(o.module.styles){const s=typeof o.module.styles=="function"?o.module.styles():o.module.styles;s.trim()&&we(`ehx-mod-${r}`,s)}const i=Pr(o,t,n);!o.setupDone&&o.module.setup&&(Et(r,"setup",()=>o.module.setup?.(i)),o.setupDone=!0),o.module.mount&&Et(r,"mount",()=>o.module.mount?.(i)),o.mounted=!0}else if(a&&o.mounted&&o.module.update){const i=Pr(o,t,n);Et(r,"update",()=>o.module.update?.(i))}else!a&&o.mounted&&md(o,t,n)}}function md(e,t,n){for(;e.cleanups.length>0;){const r=e.cleanups.pop();r&&Et(e.module.id,"cleanup",r)}if(e.module.unmount){const r=Pr(e,t,n);Et(e.module.id,"unmount",()=>e.module.unmount?.(r))}e.mounted=!1}function Sr(e,t){const n=st.get(e);!n||n.module.locked||(n.enabled=t,Fe(e,"enabled",t),Ya(),Cr(),pd())}function Cr(){for(;wr.length>0;)ol(wr.pop()??null);for(const e of $t){const t=st.get(e);if(!(!t||!t.enabled||!t.module.menuCommands))for(const n of t.module.menuCommands())wr.push(rl(n.label(),()=>void n.action()))}}const $r="core.updateCache.v1",bd=1440*60*1e3,xd="https://api.github.com/repos/bropines/exhentai-auth-userscript/releases/latest",bn="https://github.com/bropines/exhentai-auth-userscript/releases/latest/download/exhentai-auth.user.js";function Xa(e){return e.trim().replace(/^v/i,"").split(".").map(t=>Number.parseInt(t,10)||0)}function vd(e,t){const n=Xa(e),r=Xa(t),o=Math.max(n.length,r.length);for(let a=0;a<o;a+=1){const i=n[a]??0,s=r[a]??0;if(i!==s)return i>s}return!1}function Er(e,t){return{currentVersion:t,latestVersion:e.latestVersion,hasUpdate:vd(e.latestVersion,t),downloadUrl:e.downloadUrl||bn,releaseUrl:e.releaseUrl||bn}}function yd(e="1.2.1"){const t=Pe($r,null);return!t||typeof t.checkedAt!="number"?null:Er(t,e)}async function Ar(e=!1,t="1.2.1"){const n=Pe($r,null);if(!e&&n&&typeof n.checkedAt=="number"&&Date.now()-n.checkedAt<bd)return Er(n,t);try{const r=await an({method:"GET",url:xd,headers:{Accept:"application/vnd.github+json"},withCredentials:!1,timeout:1e4});if(r.status!==200)return null;const o=JSON.parse(r.responseText),a=(o.tag_name??"").replace(/^v/i,"").trim();if(!a)return null;const i=o.assets?.find(d=>d.name==="exhentai-auth.user.js"),s={checkedAt:Date.now(),latestVersion:a,downloadUrl:i?.browser_download_url||bn,releaseUrl:o.html_url||bn};return xe($r,s),Er(s,t)}catch{return null}}const xn=new Map;function Tr(e,t){return xn.set(e,t),()=>{xn.get(e)===t&&xn.delete(e)}}function Nr(e){for(const[t,n]of xn)if(t!==e)try{n()}catch{}}const wd={safe:{pageIntervalMs:2e3,apiIntervalMs:600,jitterMaxMs:500,maxPerMinute:18,maxConcurrent:1},balanced:{pageIntervalMs:1200,apiIntervalMs:450,jitterMaxMs:350,maxPerMinute:28,maxConcurrent:1},fast:{pageIntervalMs:750,apiIntervalMs:300,jitterMaxMs:200,maxPerMinute:40,maxConcurrent:1}},Ja="core.queue.profile",Qa="core.queue.lastReqTs",Za="core.queue.reqWindow",Lr="core.queue.cooldownUntil",Mr="core.queue.strikeState",ei=6e4,kd=15*6e4,Pd=6e4,Sd=3e5,Cd=15e3;class At extends Error{retryAfterMs;constructor(t,n){const r=Math.max(1,Math.ceil(t/1e3));super(n??`Rate limited by server (retry after ${r}s)`),this.name="RateLimitError",this.retryAfterMs=Math.max(0,t)}}const $d=/Your IP address has been temporarily banned|This IP address has been temporarily banned|excessive pageloads|excessive request rate|opening pages too fast|temporarily banned|509\.gif|Image Viewing Limit|slow down/i,ht=[],Rr=new Set;let Ir=0,Ed=0,ti=0,Ut=null,ni=0;function ri(e){return e==="safe"||e==="balanced"||e==="fast"}function oi(){const e=Pe(Ja,"balanced");return ri(e)?e:"balanced"}function Ad(e){ri(e)&&(xe(Ja,e),Dr(),Wt())}function ai(){return wd[oi()]}function Td(e){return e.length<6e3&&$d.test(e)}function Nd(e,t){return e===429||e===503||e===509||Td(t)}function ii(e){const t=Pe(Za,[]);if(!Array.isArray(t))return[];const n=e-ei;return t.filter(r=>typeof r=="number"&&Number.isFinite(r)&&r>n).sort((r,o)=>r-o)}function Ld(e){ti=e,xe(Qa,e);const t=ii(e);t.push(e),xe(Za,t)}function Md(){const e=Pe(Lr,0);return typeof e=="number"&&Number.isFinite(e)?e:0}function jt(){const e=Md()-Date.now();return e>0?e:0}function je(){return jt()>0}function Dr(){for(const e of Rr)try{e()}catch{}}function zr(e){return Rr.add(e),()=>{Rr.delete(e)}}function si(){Ut!==null&&(clearTimeout(Ut),Ut=null)}function li(e){for(si();ht.length>0;)ht.shift()?.reject(e)}function Rd(e){const t=Date.now();if(t-ni<Cd)return;ni=t;const n=Math.max(1,Math.ceil(e/1e3));al("queue",`Rate limit detected — pausing requests for ${n}s`);try{V({title:`${l("antiban.toast")} (${n}s)`,variant:"destructive",duration:6e3})}catch{}}function Id(e){const t=Date.now();let n;{const o=Pe(Mr,{}),a=typeof o?.count=="number"&&Number.isFinite(o.count)?o.count:0,i=typeof o?.lastAt=="number"&&Number.isFinite(o.lastAt)?o.lastAt:0,s=t-i>kd?1:a+1;xe(Mr,{count:s,lastAt:t}),n=Math.min(Sd,Pd*2**(s-1))}xe(Lr,t+n);const r=new At(n);return li(r),Dr(),Rd(n),n}function Dd(){xe(Lr,0),xe(Mr,{count:0,lastAt:0}),Dr(),Wt()}function ci(e){si(),Ut=setTimeout(()=>{Ut=null,Wt()},Math.max(10,e))}function Wt(){if(ht.length===0)return;const e=jt();if(e>0){li(new At(e));return}const t=ai();if(Ir>=t.maxConcurrent)return;const n=Date.now(),r=ii(n);if(r.length>=t.maxPerMinute&&r[0]!==void 0){const c=r[0]+ei-n+150;if(c>0){ci(c);return}}ht.sort((c,u)=>u.priority-c.priority||c.seq-u.seq);const o=ht[0];if(!o)return;const a=Pe(Qa,0),i=Math.max(ti,typeof a=="number"&&Number.isFinite(a)?a:0),s=o.opts.kind==="api"?t.apiIntervalMs:t.pageIntervalMs,d=Math.max(0,s+o.jitterMs-(n-i));if(d>0){ci(d);return}ht.shift(),Ir+=1,Ld(n),an({method:o.opts.method??"GET",url:o.opts.url,headers:o.opts.headers,data:o.opts.data,withCredentials:o.opts.withCredentials??!0,timeout:o.opts.timeout??15e3}).then(c=>{const u=c.responseText||"";if(Nd(c.status,u)){const _=Id(),f=Math.max(1,Math.ceil(_/1e3)),h=c.status>=400?`Rate limited by server (HTTP ${c.status}, retry after ${f}s)`:void 0;o.reject(new At(_,h));return}o.resolve({status:c.status,text:u,finalUrl:c.finalUrl||o.opts.url})}).catch(c=>{o.reject(c instanceof Error?c:new Error("Request failed"))}).finally(()=>{Ir-=1,Wt()})}function Ee(e){const t=jt();if(t>0)return Promise.reject(new At(t));const n=ai(),r=n.jitterMaxMs>0?Math.floor(Math.random()*n.jitterMaxMs):0;return new Promise((o,a)=>{ht.push({opts:e,priority:e.priority??5,seq:++Ed,jitterMs:r,resolve:o,reject:a}),Wt()})}function Tt(e){return new DOMParser().parseFromString(e,"text/html")}const D=":where(:not(#ehx-root, #ehx-root *, .ehx-scope, .ehx-scope *, .ehx-tokens, .ehx-tokens *))";function zd(){return`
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

a${D} {
  color: var(--ehx-link);
  text-decoration: none;
  transition: color 150ms ease, opacity 150ms ease;
}

a${D}:hover {
  text-decoration: underline;
  text-underline-offset: 3px;
}

hr${D} {
  border: none;
  border-top: 1px solid var(--ehx-border);
  margin: 14px 0;
}

input${D}:not([type="checkbox"]):not([type="radio"]):not([type="submit"]):not([type="button"]):not([type="reset"]):not([type="image"]),
select${D},
textarea${D} {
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

select${D} {
  padding-right: 26px;
}

input${D}:not([type="checkbox"]):not([type="radio"]):not([type="submit"]):not([type="button"]):not([type="reset"]):not([type="image"]):focus,
select${D}:focus,
textarea${D}:focus {
  border-color: var(--ehx-ring);
  box-shadow: 0 0 0 2px color-mix(in srgb, var(--ehx-ring) 25%, transparent);
}

input${D}::placeholder,
textarea${D}::placeholder {
  color: var(--ehx-muted-foreground);
}

input[type="checkbox"]${D},
input[type="radio"]${D} {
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

input[type="checkbox"]${D} {
  border-radius: 4px;
}

input[type="radio"]${D} {
  border-radius: 9999px;
}

input[type="checkbox"]${D}:checked {
  background-color: var(--ehx-primary);
  border-color: var(--ehx-primary);
  background-image: var(--ehx-check);
  background-repeat: no-repeat;
  background-position: center;
  background-size: 12px 12px;
}

input[type="radio"]${D}:checked {
  border-color: var(--ehx-primary);
  background-image: radial-gradient(circle, var(--ehx-primary) 0 4px, transparent 4.5px);
  background-repeat: no-repeat;
  background-position: center;
}

input[type="checkbox"]${D}:focus-visible,
input[type="radio"]${D}:focus-visible {
  outline: none;
  box-shadow: 0 0 0 2px color-mix(in srgb, var(--ehx-ring) 35%, transparent);
}

input[type="checkbox"]${D}:disabled,
input[type="radio"]${D}:disabled {
  opacity: 0.45;
  cursor: not-allowed;
}

label.lc {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  cursor: pointer;
  vertical-align: middle;
  margin: 2px 10px 2px 0;
  padding-left: 0;
  text-indent: 0;
}

label.lc > span {
  display: none;
}

label.lc > input[type="checkbox"],
label.lc > input[type="radio"] {
  display: inline-grid;
  flex-shrink: 0;
  opacity: 1;
  position: static;
  width: 16px;
  height: 16px;
  margin: 0;
}

button${D},
input[type="submit"]${D},
input[type="button"]${D},
input[type="reset"]${D} {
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

button${D}:hover,
input[type="submit"]${D}:hover,
input[type="button"]${D}:hover,
input[type="reset"]${D}:hover {
  background-color: var(--ehx-accent);
  color: var(--ehx-accent-foreground);
  border-color: var(--ehx-ring);
}

button${D}:focus-visible,
input[type="submit"]${D}:focus-visible,
input[type="button"]${D}:focus-visible {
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
  display: inline-flex;
  align-items: center;
  padding: 6px 11px;
  border-radius: var(--ehx-radius);
  border: 1px solid transparent;
  color: var(--ehx-muted-foreground);
  font-size: 13px;
  font-weight: 500;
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
  max-width: 1380px;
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
  max-width: 960px;
  width: auto;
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

#searchbox p.nopm a,
#searchbox .nopm a {
  display: inline-flex;
  align-items: center;
  height: 28px;
  padding: 0 11px;
  border: 1px solid var(--ehx-border);
  border-radius: var(--ehx-radius);
  background-color: var(--ehx-secondary);
  color: var(--ehx-foreground);
  font-size: 12px;
  font-weight: 500;
  text-decoration: none;
  transition: background-color 150ms ease, border-color 150ms ease;
}

#searchbox p.nopm a:hover,
#searchbox .nopm a:hover {
  background-color: var(--ehx-accent);
  border-color: var(--ehx-ring);
  text-decoration: none;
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
  background-color: var(--ehx-secondary);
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
  max-width: 960px;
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
  border: 1px solid var(--ehx-border);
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
  background-color: var(--ehx-primary);
  border-color: var(--ehx-primary);
}

table.ptt td.ptds a,
table.ptb td.ptds a {
  color: var(--ehx-primary-foreground);
  font-weight: 600;
}

table.ptt td.ptdd,
table.ptb td.ptdd {
  opacity: 0.45;
  color: var(--ehx-muted-foreground);
  cursor: default;
}

.searchnav {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: center;
  gap: 8px;
  margin: 12px auto;
  padding: 8px 12px;
  background-color: var(--ehx-card);
  border: 1px solid var(--ehx-border);
  border-radius: var(--ehx-radius);
  box-sizing: border-box;
}

.searchnav > div {
  display: inline-flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 6px;
  padding: 0;
  margin: 0;
  width: auto;
  color: var(--ehx-muted-foreground);
  font-size: 13px;
}

.searchnav a,
.searchnav span {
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

.searchnav a {
  background-color: var(--ehx-background);
  border: 1px solid var(--ehx-border);
  color: var(--ehx-foreground);
  text-decoration: none;
  transition: background-color 150ms ease, border-color 150ms ease;
}

.searchnav a:hover {
  background-color: var(--ehx-accent);
  border-color: var(--ehx-ring);
  text-decoration: none;
}

.searchnav span {
  background-color: var(--ehx-background);
  border: 1px solid var(--ehx-border);
  color: var(--ehx-muted-foreground);
  opacity: 0.45;
  cursor: default;
}

.searchnav select {
  width: auto;
  min-width: 120px;
  max-width: 220px;
  height: 32px;
  padding: 0 24px 0 10px;
}

/* ==========================================================================
   Gallery List Views (table.itg, .gltc, .glte, .gltm, .gld, .gl1t)
   ========================================================================== */

table.itg {
  width: 100%;
  background-color: var(--ehx-card);
  border: 1px solid var(--ehx-border);
  border-radius: var(--ehx-radius);
  border-collapse: separate;
  border-spacing: 0;
  margin: 12px auto;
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
  max-width: none;
  margin: 14px auto;
  padding: 0;
  background: transparent;
  border: none;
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
  align-items: start;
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
  height: auto;
  margin: 0;
  padding: 0 12px 0 0;
  background: transparent;
  border-right: 1px solid var(--ehx-border);
  display: flex;
  flex-direction: column;
  gap: 8px;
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
  height: auto;
  min-height: 0;
  margin: 0;
  padding: 0;
  background: transparent;
  border: none;
  overflow: visible;
  box-sizing: border-box;
}

#taglist {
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
  background-color: var(--ehx-secondary);
  border: 1px solid var(--ehx-border);
  border-radius: var(--ehx-radius);
  color: var(--ehx-foreground);
  padding: 8px 10px;
  margin-top: 10px;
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

#profile_outer button${D},
#profile_outer input[type="submit"]${D},
#profile_outer input[type="button"]${D},
#tagmenu_act button${D},
#tagmenu_act input[type="submit"]${D},
#tagmenu_act input[type="button"]${D},
#tagmenu_new button${D},
#tagmenu_new input[type="submit"]${D},
#tagmenu_new input[type="button"]${D},
#advdiv button${D},
#advdiv input[type="submit"]${D},
#advdiv input[type="button"]${D},
#ddact button${D},
#ddact input[type="submit"]${D},
#ddact input[type="button"]${D} {
  background-color: var(--ehx-background);
  border-color: color-mix(in srgb, var(--ehx-foreground) 18%, var(--ehx-border));
}

#profile_outer button${D}:hover,
#profile_outer input[type="submit"]${D}:hover,
#profile_outer input[type="button"]${D}:hover,
#tagmenu_act button${D}:hover,
#tagmenu_act input[type="submit"]${D}:hover,
#tagmenu_act input[type="button"]${D}:hover,
#tagmenu_new button${D}:hover,
#tagmenu_new input[type="submit"]${D}:hover,
#tagmenu_new input[type="button"]${D}:hover,
#advdiv button${D}:hover,
#advdiv input[type="submit"]${D}:hover,
#advdiv input[type="button"]${D}:hover,
#ddact button${D}:hover,
#ddact input[type="submit"]${D}:hover,
#ddact input[type="button"]${D}:hover {
  background-color: var(--ehx-accent);
  border-color: var(--ehx-ring);
}

#gd5 {
  float: none;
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
  background-color: var(--ehx-card);
  border: 1px solid var(--ehx-border);
  border-radius: var(--ehx-radius);
  max-width: 1220px;
  width: auto;
  margin: 14px auto;
  padding: 14px;
  box-sizing: border-box;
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
  max-width: 1260px;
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

#profile_outer {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
  background-color: var(--ehx-secondary);
  border: 1px solid var(--ehx-border);
  border-radius: var(--ehx-radius);
  color: var(--ehx-foreground);
  padding: 12px 14px;
  margin: 0;
  box-sizing: border-box;
}

#profile_select,
#profile_action {
  display: inline-flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 8px;
  float: none;
  width: auto;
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

#favform,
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
  background-color: var(--ehx-secondary);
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
:root[data-ehx-fw="1"] div.ido {
  max-width: none;
  margin-left: 16px;
  margin-right: 16px;
}

/* My Tags (/mytags) */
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

#bar3 {
  background-color: var(--ehx-card);
  border: 1px solid var(--ehx-border);
  border-radius: var(--ehx-radius);
  box-shadow: var(--ehx-shadow);
}
`}const Kt="data-ehx-cloak",di="data-ehx-ready",ui="ehx-cloak-style",Od=1500,Hd=[`html[${Kt}],`,`html[${Kt}] body {`,"  background-color: var(--ehx-background, #09090b) !important;","}",`html[${Kt}] body > *:not(#ehx-root) {`,"  opacity: 0 !important;","  pointer-events: none !important;","}",`html[${di}] body > *:not(#ehx-root) {`,"  transition: opacity 120ms ease-out;","}"].join(`
`);let Vt=null,Gt=null;function pi(){Vt!==null&&(clearTimeout(Vt),Vt=null),Gt!==null&&typeof cancelAnimationFrame=="function"&&(cancelAnimationFrame(Gt),Gt=null)}function _i(){pi();const e=document.documentElement;e&&(e.removeAttribute(Kt),e.setAttribute(di,""))}function qd(){if(typeof document>"u"||document.readyState!=="loading"||document.body)return;const e=document.documentElement;if(e){if(e.setAttribute(Kt,""),!document.getElementById(ui)){const t=document.createElement("style");t.id=ui,t.textContent=Hd,(document.head??e).appendChild(t)}pi(),Vt=setTimeout(()=>{Vt=null,Or()},Od)}}function Or(){if(!(typeof document>"u")){if(document.hidden||typeof requestAnimationFrame!="function"){_i();return}Gt===null&&(Gt=requestAnimationFrame(_i))}}const Bd=new Set(["/","/doujinshi","/manga","/artistcg","/gamecg","/western","/non-h","/imageset","/cosplay","/asianporn","/misc"]),Fd=["/watched","/popular","/torrents.php","/favorites.php","/uconfig.php","/upld/","/mytags"];function Ud(e){const t=e.toLowerCase();return!!(Bd.has(t)||t.startsWith("/tag/")||t.startsWith("/uploader/"))}function jd(e,t){const n=e.toLowerCase(),r=t.toLowerCase();if(Ud(n))return r==="/";for(const o of Fd)if(n===o||n.startsWith(`${o}/`))return r===o||r.startsWith(`${o}/`);return!1}function Wd(){const e=[],t=document.querySelectorAll("#nb a[href]"),n=window.location.hostname,r=window.location.pathname||"/";for(const o of t){let a;try{a=new URL(o.href,window.location.href)}catch{continue}if(a.hostname===n&&jd(r,a.pathname||"/")){e.push({el:o,prevActive:o.getAttribute("data-ehx-nav-active"),prevCurrent:o.getAttribute("aria-current")}),o.setAttribute("data-ehx-nav-active","1"),o.setAttribute("aria-current","page");break}}return()=>{for(const o of e)o.prevActive===null?o.el.removeAttribute("data-ehx-nav-active"):o.el.setAttribute("data-ehx-nav-active",o.prevActive),o.prevCurrent===null?o.el.removeAttribute("aria-current"):o.el.setAttribute("aria-current",o.prevCurrent)}}function Kd(){const e=new Map,t=document.querySelectorAll("#searchbox .nopm, #postnewcomment, .c4, #torrentsearch");for(const n of t)for(let r=n.firstChild;r;r=r.nextSibling){if(r.nodeType!==Node.TEXT_NODE)continue;const o=r,a=o.nodeValue;if(a===null)continue;const i=a.trim();if(!i.includes("[")&&!i.includes("]")||e.has(o))continue;e.set(o,a);const s=a.replace(/[\[\]]/g,"");o.nodeValue=s.trim()?s:""}return()=>{for(const[n,r]of e)n.nodeValue=r;e.clear()}}function fi(e){for(let t=e.length-1;t>=0;t-=1){const n=e[t];if(!n||!n.wrapper.isConnected)continue;const r=n.wrapper.nextSibling;for(const o of n.children)n.parent.insertBefore(o,r??n.anchor);n.wrapper.remove()}}function Vd(){const t=Array.from(document.querySelectorAll("#outer form")).find(o=>o.querySelector("h2")!==null)??document.querySelector("#outer > div > form")??document.querySelector("#outer");if(!t)return()=>{};if(t.querySelector(".ehx-uconfig-group"))return()=>{};const n=[],r=Array.from(t.children).filter(o=>o.tagName==="H2");for(const o of r){if(!o.parentNode||o.parentNode!==t)continue;const a=[o];let i=0,s=o.nextSibling;for(;s;){if(s.nodeType===Node.ELEMENT_NODE){const _=s;if(_.classList.contains("optouter")){a.push(_),i+=1,s=s.nextSibling;continue}break}if(s.nodeType===Node.TEXT_NODE&&!s.nodeValue?.trim()){s=s.nextSibling;continue}break}if(a.length<=1&&i===0)continue;const d=document.createElement("section");d.className="ehx-uconfig-group";const c=o;t.insertBefore(d,c);for(const _ of a)d.appendChild(_);(i>=2||d.querySelector("#catset, textarea, table, .optrow")!==null)&&d.setAttribute("data-ehx-wide","1"),n.push({wrapper:d,parent:t,children:a,anchor:d.nextSibling})}return()=>fi(n)}function Gd(){const e=document.getElementById("gmid");if(!e)return()=>{};if(e.querySelector(".ehx-gm-cols"))return()=>{};const t=document.getElementById("gd3"),n=document.getElementById("gd4"),r=document.getElementById("gd5");if(!t||!n||!r||t.parentElement!==e||n.parentElement!==e||r.parentElement!==e)return()=>{};const o=document.createElement("div");o.className="ehx-gm-cols";const a=document.getElementById("gd2"),i=a&&a.parentElement===e?a.nextSibling:t;e.insertBefore(o,i);const s=[t,n,r];for(const c of s)o.appendChild(c);const d={wrapper:o,parent:e,children:s,anchor:o.nextSibling};return()=>fi([d])}function Yd(e){const t=[];return t.push(Wd()),t.push(Kd()),e==="uconfig"?t.push(Vd()):e==="galleryDetail"&&t.push(Gd()),()=>{for(let n=t.length-1;n>=0;n-=1)t[n]?.()}}const Hr=["zinc","slate","dark","midnight","dim","nord","dusk","forest","rose","coffee","sepia","paper"],hi=["theme","zinc","blue","violet","rose","amber","emerald","cyan"],gi=["sharp","small","default","round"],mi="ehx",bi={id:"zinc",label:"Zinc",bg:"#09090b",surface:"#18181b",text:"#fafafa",accent:"#fafafa",mono:!0,secondary:"#27272a",border:"#27272a",muted:"#a1a1aa"},Xd={id:"slate",label:"Slate",bg:"#0f172a",surface:"#1e293b",text:"#f1f5f9",accent:"#38bdf8"},Jd=new Map(Kl.map(e=>[e.id,e]));function Qd(){const e={zinc:bi,slate:Xd};for(const t of Hr){if(t==="zinc"||t==="slate")continue;const n=Jd.get(t);n&&(e[t]={id:t,label:n.label,bg:n.bg,surface:n.surface,text:n.text,accent:n.accent})}return e}const vn=Qd(),xi={blue:lr.blue,violet:lr.violet,rose:"#f43f5e",amber:"#f59e0b",emerald:"#10b981",cyan:lr.cyan},vi={sharp:"2px",small:"5px",default:"8px",round:"12px"},qr=(e,t,n)=>n>=100?e:n<=0?t:`color-mix(in srgb, ${e} ${n}%, ${t})`;function yi(e){return vn[e]??bi}function Zd(e,t){return t==="theme"?e.mono?null:e.accent:t==="zinc"?null:xi[t]??(e.mono?null:e.accent)}function eu(e){const t=yi(e.preset),n=sa(t),r=t.secondary??sr(t.surface,t.text,n?.1:.11),o=t.border??sr(t.surface,t.text,n?.16:.13),a=t.muted??sr(t.text,t.bg,.38),i=Zd(t,e.accent),s=i??t.text,d=i?Wl(i):t.surface,c=vi[e.radius]??vi.default,u=Cl(n?"dark":"light",mi),_=El(d,a,mi);return{...u,"--ehx-background":t.bg,"--ehx-foreground":t.text,"--ehx-card":t.surface,"--ehx-card-foreground":t.text,"--ehx-popover":t.surface,"--ehx-popover-foreground":t.text,"--ehx-primary":s,"--ehx-primary-foreground":d,"--ehx-secondary":r,"--ehx-secondary-foreground":t.text,"--ehx-muted":r,"--ehx-muted-foreground":a,"--ehx-accent":i?qr(s,r,14):r,"--ehx-accent-foreground":t.text,"--ehx-border":o,"--ehx-input":o,"--ehx-ring":i?s:qr(a,t.text,60),"--ehx-link":i?qr(s,t.text,n?75:55):n?"#7cb4ff":"#0a66c2","--ehx-radius":c,"--ehx-font":$l,..._}}const Br=':where(:not([data-theme="light"], .ehx-theme-light))';function tu(e,t){const n=yi(e.preset),r=eu(e),o=sa(n)?"dark":"light",i=`${Object.entries(r).map(([s,d])=>`  ${s}: ${d};`).join(`
`)}
  color-scheme: ${o};`;return[`${t} {
${i}
}`,`${t} #ehx-root${Br},
${t} .ehx-scope${Br},
${t} .ehx-tokens${Br} {
${i}
}`].join(`

`)}const nu=new Set(["media","supports","container","layer","document","-moz-document","starting-style"]);function yn(e,t){const n=e[t];let r=t+1;for(;r<e.length&&e[r]!==n;){if(e[r]==="\\")r++;else if(e[r]===`
`)break;r++}return r+1}function ru(e){let t="",n=0;for(;n<e.length;){const r=e[n];if(r==='"'||r==="'"){const o=yn(e,n);t+=e.slice(n,o),n=o}else if(r==="/"&&e[n+1]==="*"){const o=e.indexOf("*/",n+2);n=o<0?e.length:o+2}else t+=r??"",n++}return t}function ou(e,t){let n=0;for(let r=t;r<e.length;r++){const o=e[r];if(o==='"'||o==="'")r=yn(e,r)-1;else if(o==="("||o==="[")n++;else if(o===")"||o==="]")n=Math.max(0,n-1);else if(n===0&&(o==="{"||o===";"||o==="}"))return r}return e.length}function au(e,t){let n=0;for(let r=t;r<e.length;r++){const o=e[r];if(o==='"'||o==="'")r=yn(e,r)-1;else if(o==="{")n++;else if(o==="}"&&--n===0)return r+1}return e.length}function iu(e){const t=[];let n=0,r="";for(let o=0;o<e.length;o++){const a=e[o];if(a==='"'||a==="'"){const i=yn(e,o);r+=e.slice(o,i),o=i-1;continue}a==="("||a==="["?n++:(a===")"||a==="]")&&(n=Math.max(0,n-1)),a===","&&n===0?(t.push(r),r=""):r+=a??""}return t.push(r),t.map(o=>o.trim()).filter(Boolean)}const wi=/^(?::root|html)(?![\w-])/i;function su(e,t){return iu(e).map(n=>wi.test(n)?n.replace(wi,t):`${t} ${n}`).join(`,
`)}function ki(e,t,n){let r="",o=0;for(;o<e.length;){for(;o<e.length;){const c=e[o];if(c===void 0||!/\s|;/.test(c))break;o++}if(o>=e.length)break;if(e[o]==="}"){o++;continue}const a=ou(e,o),i=e.slice(o,a).trim();if(a>=e.length||e[a]!=="{"){i.startsWith("@")&&n.push(`${i};`),o=a+1;continue}const s=au(e,a),d=e.slice(a+1,Math.max(a+1,s-1));if(o=s,i.startsWith("@")){const c=(i.match(/^@([\w-]+)/)?.[1]??"").toLowerCase();r+=nu.has(c)?`${i} {
${ki(d,t,n)}}
`:`${i} {${d}}
`}else i&&(r+=`${su(i,t)} {${d}}
`)}return r}function lu(e,t){const n=[],r=ki(ru(e),t,n);return{hoisted:n,body:r}}function cu(e,t){const{hoisted:n,body:r}=lu(e,t);return(n.length?`${n.join(`
`)}
`:"")+r}const Ye="ui.shadcn",Yt="data-ehx-ui",wn="shadcn",Pi=`html[${Yt}~="${wn}"]`,kn="ehx-shadcn-base",Pn="ehx-shadcn-palette",Xt={preset:"zinc",accent:"theme",radius:"default"};function Fr(e,t){return typeof t=="string"&&e.includes(t)}function Si(e){return{preset:Fr(Hr,e.preset)?e.preset:Xt.preset,accent:Fr(hi,e.accent)?e.accent:Xt.accent,radius:Fr(gi,e.radius)?e.radius:Xt.radius}}function Ci(){const e=sn(Ye,Xt);return Si(e)}function Ur(e){const t=Si(Fn(Ye,Xt,e));return(du()||document.getElementById(Pn))&&Ai(),t}function du(){const e=document.documentElement;return e?(e.getAttribute(Yt)??"").split(/\s+/).filter(Boolean).includes(wn):!1}function $i(e){const t=document.documentElement;if(!t)return;const n=new Set((t.getAttribute(Yt)??"").split(/\s+/).filter(Boolean));e?n.add(wn):n.delete(wn),n.size>0?t.setAttribute(Yt,[...n].join(" ")):t.removeAttribute(Yt)}function Ei(){return document.head??document.documentElement}let jr=null;function uu(){return jr===null&&(jr=cu(zd(),Pi)),jr}function pu(){const e=Ei();if(!e)return null;let t=document.getElementById(kn);return t?document.head&&t.parentElement!==document.head&&document.head.appendChild(t):(t=document.createElement("style"),t.id=kn,t.textContent=uu(),e.appendChild(t)),t}function Ai(){const e=Ei();if(!e)return;const t=Ci(),n=`${t.preset}|${t.accent}|${t.radius}`;let r=document.getElementById(Pn);r||(r=document.createElement("style"),r.id=Pn),r.dataset.key!==n&&(r.dataset.key=n,r.textContent=tu(t,Pi));const o=document.getElementById(kn);o&&o.parentNode?o.nextElementSibling!==r&&o.after(r):(!r.isConnected||document.head&&r.parentElement!==document.head)&&e.appendChild(r)}function Ti(){$i(!0),pu(),Ai()}function Ni(){$i(!1),document.getElementById(kn)?.remove(),document.getElementById(Pn)?.remove()}const _u={id:Ye,name:()=>l("mod.ui.shadcn.name"),description:()=>l("mod.ui.shadcn.desc"),sites:["exhentai","ehentai"],pages:"any",defaultEnabled:!0,early(){qd(),Ti()},mount(e){Ti();const t=Yd(e.page);e.onCleanup(()=>{t(),Ni()})},unmount(){Or(),Ni()}},Li="auth",Wr=["ipb_member_id","ipb_pass_hash","igneous","nw","datatags"],Mi={ipb_member_id:"",ipb_pass_hash:"",igneous:"",nw:"1",datatags:"1",autoReload:!0,autoSyncEH:!0,syncFromExHentai:!0,autoOpenOnFail:!0,lastUpdatedAt:null},fu=new Set(["","mystery","deleted","null","undefined"]),hu=/^\d{1,20}$/,gu=/^[a-f0-9]{16,128}$/i;function lt(){return sn(Li,Mi)}function Nt(e){return Fn(Li,Mi,{...e,lastUpdatedAt:Date.now()})}function Ae(e){return typeof e!="string"?!1:!fu.has(e.trim().toLowerCase())}function De(e){return typeof e=="string"&&hu.test(e.trim())}function ze(e){return typeof e=="string"&&gu.test(e.trim())}function mu(e){return e==="ipb_member_id"||e==="ipb_pass_hash"||e==="igneous"}function Ri(e=document.cookie){const t={};if(!e)return t;for(const n of e.split(";")){const r=n.indexOf("=");if(r===-1)continue;const o=n.slice(0,r).trim(),a=n.slice(r+1).trim();if(o)try{t[o]=decodeURIComponent(a)}catch{t[o]=a}}return t}function Ii(e){const t={};if(!e)return t;for(const n of e.split(/\r?\n/)){const r=n.match(/^set-cookie:\s*([^=;\s]+)=([^;]*)/i);if(!r)continue;const o=r[1]?.trim()??"",a=r[2]?.trim()??"";!o||!a||a.toLowerCase()==="deleted"&&t[o]||(t[o]=a)}return t}async function bu(e=`${location.origin}/`){const t=await qn({url:e}),n={};if(t)for(const r of t)r?.name&&(n[r.name]=r.value);return{...Ri(),...n}}async function Kr(e,t,n){const r="https://exhentai.org/",o=Math.floor(Date.now()/1e3)+31536e3;if(await nl({url:r,domain:n,name:e,value:t,path:"/",secure:!0,sameSite:"lax",expirationDate:o}))return!0;const i=location.hostname,s=n.slice(1);if(i===s||i.endsWith(`.${s}`)){const d=new Date(o*1e3).toUTCString(),c=encodeURIComponent(t);return document.cookie=`${e}=${c}; domain=${n}; path=/; expires=${d}; Secure; SameSite=Lax`,Ri()[e]===t}return!1}async function Lt(e){const t=[],n=[["ipb_member_id",De(e.ipb_member_id)?e.ipb_member_id:""],["ipb_pass_hash",ze(e.ipb_pass_hash)?e.ipb_pass_hash:""],["igneous",Ae(e.igneous)?e.igneous:""],["nw",e.nw],["datatags",e.datatags]];for(const[o,a]of n)a&&t.push(Kr(o,a,".exhentai.org").then(i=>({key:o,ok:i})));return(await Promise.all(t)).filter(o=>o.ok).map(o=>o.key)}function xu(e){const t=e.trim();if(!t)return{};const n={},r=new Set(Wr);if(t.startsWith("[")||t.startsWith("{"))try{const s=JSON.parse(t),d=Array.isArray(s)?s:s&&typeof s=="object"&&"cookies"in s&&Array.isArray(s.cookies)?s.cookies:null;if(d){for(const c of d)c&&typeof c=="object"&&"name"in c&&"value"in c&&typeof c.name=="string"&&typeof c.value=="string"&&r.has(c.name)&&c.value.trim()&&(n[c.name]=c.value.trim());if(Object.keys(n).length>0)return n}else if(s&&typeof s=="object"){const c=s;for(const u of Wr){const _=c[u];typeof _=="string"&&_.trim()&&(n[u]=_.trim())}if(Object.keys(n).length>0)return n}}catch{}for(const s of t.split(/\r?\n/)){let d=s.trim();if(!d)continue;if(d.startsWith("#HttpOnly_"))d=d.slice(10);else if(d.startsWith("#"))continue;const c=d.split("	");if(c.length>=7){const u=c[5]?.trim()??"",_=c[6]?.trim()??"";r.has(u)&&_&&(n[u]=_)}}if(Object.keys(n).length>0)return n;const o=t.replace(/^\s*cookie\s*:\s*/i,""),a=/(?:^|[\s;,:"'])(ipb_member_id|ipb_pass_hash|igneous|nw|datatags)\s*[:=]\s*["']?([^\s;,"'}]+)["']?/gi;let i;for(;(i=a.exec(o))!==null;){const s=i[1]?.toLowerCase(),d=i[2]?.trim()??"";s&&r.has(s)&&d&&(n[s]=d)}return n}function Di(e=lt()){const t=Math.floor(Date.now()/1e3)+31536e3,n=[];for(const r of Wr){const o=e[r];o&&(r==="igneous"&&!Ae(o)||n.push({domain:".exhentai.org",expirationDate:t,hostOnly:!1,httpOnly:!1,name:r,path:"/",sameSite:"lax",secure:!0,session:!1,value:o}))}return JSON.stringify(n,null,2)}const Vr="mod.auth.returnUrl";function Gr(e){if(!e||!Bo(e)){xe(Vr,"");return}xe(Vr,e)}function vu(){const e=Pe(Vr,"");return e&&Bo(e)?e:""}async function zi(e,t){try{const n=await an({method:"GET",url:"https://exhentai.org/uconfig.php",headers:{Cookie:`ipb_member_id=${e}; ipb_pass_hash=${t}; nw=1`}}),o=Ii(n.responseHeaders).igneous;if(Ae(o))return o??null;const i=(await qn({url:"https://exhentai.org/",name:"igneous"}))?.find(s=>s.name==="igneous")?.value;return Ae(i)?i??null:null}catch{return null}}async function yu(e,t){const n=e.trim();if(!n||!t)return{ok:!1,needsBrowserLogin:!1,messageKey:"auth.msg.enterCreds"};try{const r=new URLSearchParams({CookieDate:"1",b:"d",bt:"1-1",UserName:n,PassWord:t,ipb_login_submit:"Login!"}),o=await an({method:"POST",url:"https://forums.e-hentai.org/index.php?act=Login&CODE=01",headers:{"Content-Type":"application/x-www-form-urlencoded",Origin:"https://forums.e-hentai.org",Referer:"https://forums.e-hentai.org/index.php?act=Login"},data:r.toString()});if(o.status===403||o.status===503||o.responseText.includes("cf-turnstile")||o.responseText.includes("Just a moment..."))return{ok:!1,needsBrowserLogin:!0,messageKey:"auth.msg.verifyOnForum"};const a=Ii(o.responseHeaders);let i=a.ipb_member_id??"",s=a.ipb_pass_hash??"";if(!De(i)||!ze(s)){const _=await qn({url:"https://forums.e-hentai.org/"});if(_){const f=_.find(m=>m.name==="ipb_member_id")?.value??"",h=_.find(m=>m.name==="ipb_pass_hash")?.value??"";De(f)&&(i=f),ze(h)&&(s=h)}}if(!De(i)||!ze(s)){const _=o.responseText.includes("errorwrap")||o.responseText.includes("Sorry, we could not find");return{ok:!1,needsBrowserLogin:!_,messageKey:_?"auth.msg.badCreds":"auth.msg.verifyOnForum"}}const d=await zi(i,s),c={ipb_member_id:i,ipb_pass_hash:s,nw:"1",datatags:"1"};d&&(c.igneous=d);const u=Nt(c);return await Lt(u),{ok:!0,state:u,igneousFound:!!(d||Ae(u.igneous))}}catch{return{ok:!1,needsBrowserLogin:!0,messageKey:"auth.msg.networkError"}}}const Oi="ehx-dark-fallback",Yr="ehx_auth_dismissed",Xr="ehx_auth_reloaded",Hi="core.dockPosition",wu=["br","bl","tr","tl"];function qi(){const e=Pe(Hi,"br");return wu.includes(e)?e:"br"}function ku(e){xe(Hi,e)}function Jr(e){let t=document.getElementById(Oi);e?t||(t=document.createElement("style"),t.id=Oi,t.textContent="html, body { background: #09090b !important; color: #fafafa !important; }",(document.head||document.documentElement).appendChild(t)):t&&t.remove()}function Jt(){sessionStorage.removeItem(Yr),sessionStorage.removeItem(Xr)}function Pu(){return sessionStorage.getItem(Yr)==="1"}function Su(){return sessionStorage.getItem(Xr)==="1"}function Cu(){sessionStorage.setItem(Xr,"1")}const $u=`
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
  border-color: #f97316;
  color: #f97316;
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
  background: #f97316;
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
`;function Eu(){we("ehx-auth-dock",$u);const e=$e(),t=p("div",{className:"ehx-dock"}),n=p("button",{type:"button",className:"ehx-dot ehx-dot--ok"},[he("settings")]);let r=!1,o=!1,a=!1,i=null,s=yd(),d=null,c=null,u=null,_=!1;function f(){return i!==null&&i!=="manual"}function h(){f()&&sessionStorage.setItem(Yr,"1"),R()}function m(N){N.key==="Escape"&&r&&h()}function x(N){if(!r||N.composedPath().includes(t))return;const O=N.target;O instanceof Node&&(t.contains(O)||O===Zl())||R()}function v(){const N=f();t.dataset.pos=qi(),n.className=N?"ehx-dot ehx-dot--warn":"ehx-dot ehx-dot--ok",n.title=l(N?"auth.dotWarn":"auth.dotOk"),n.setAttribute("aria-label",n.title),n.setAttribute("aria-expanded",String(r))}function g(){if(c)if(s?.hasUpdate){const N=s.downloadUrl;c.hidden=!1,c.replaceChildren(Fa({variant:"warning",description:`${l("common.updateAvailable")} v${s.latestVersion}`,action:H({label:l("common.install"),variant:"secondary",size:"sm",onClick:()=>{window.open(N,"_blank","noopener,noreferrer")}})}))}else c.hidden=!0,c.replaceChildren()}function A(){const N=Ue({type:"text",autocomplete:"username"}),F=Ue({type:"password",autocomplete:"current-password"}),O=H({label:l("auth.signIn"),variant:"default",size:"sm",type:"submit"});return O.style.width="100%",p("form",{className:"ehx-auth-form",onSubmit:async X=>{X.preventDefault(),O.disabled=!0;try{const j=await yu(N.value,F.value);if(j.ok){Jt(),Jr(!1),V({title:j.igneousFound?l("auth.msg.done"):l("auth.msg.doneNoToken"),variant:j.igneousFound?"success":"warning"}),window.setTimeout(()=>location.reload(),250);return}V({title:l(j.messageKey),variant:j.needsBrowserLogin?"warning":"destructive"})}finally{O.disabled=!1}}},[yt({label:l("auth.login"),control:N}),yt({label:l("auth.password"),control:F}),O])}function k(){const N=lt(),F=Ue({value:N.ipb_member_id,className:"ehx-auth-mono"}),O=Ue({value:N.igneous,className:"ehx-auth-mono"}),X=Ue({value:N.ipb_pass_hash,className:"ehx-auth-mono"}),j=ft({className:"ehx-auth-mono",rows:2,onInput:()=>{const K=xu(j.value);let re=0;if(K.ipb_member_id&&(F.value=K.ipb_member_id,re+=1),K.ipb_pass_hash&&(X.value=K.ipb_pass_hash,re+=1),K.igneous)if(Ae(K.igneous))O.value=K.igneous,re+=1;else{V({title:`${l("auth.msg.rejectedToken")}: ${K.igneous}`,variant:"warning"});return}re>0&&V({title:`${l("auth.msg.imported")}: ${re}`,variant:"success"})}}),M=pe({checked:N.autoOpenOnFail}),ee=pe({checked:N.autoReload}),ae=pe({checked:N.autoSyncEH}),U=pe({checked:N.syncFromExHentai}),G=H({label:l("common.save"),variant:"default",size:"sm",onClick:async()=>{const K=F.value.trim(),re=X.value.trim(),de=O.value.trim();if(K&&!De(K)){V({title:l("auth.msg.badId"),variant:"destructive"});return}if(re&&!ze(re)){V({title:l("auth.msg.badHash"),variant:"destructive"});return}if(de&&!Ae(de)){V({title:`${l("auth.msg.badIgneous")}: ${de}`,variant:"destructive"});return}const fe=Nt({ipb_member_id:K,ipb_pass_hash:re,igneous:de,autoOpenOnFail:M.getAttribute("aria-checked")==="true",autoReload:ee.getAttribute("aria-checked")==="true",autoSyncEH:ae.getAttribute("aria-checked")==="true",syncFromExHentai:U.getAttribute("aria-checked")==="true"});await Lt(fe),Jt(),Jr(!1),V({title:l("auth.msg.saved"),variant:"success"}),window.setTimeout(()=>location.reload(),200)}}),le=p("div",{className:"ehx-auth-actions-right"},[N.ipb_member_id?H({label:l("common.restore"),variant:"secondary",size:"sm",onClick:async()=>{await Lt(N),Jt(),V({title:l("auth.msg.restored"),variant:"success"}),window.setTimeout(()=>location.reload(),200)}}):null,G]);return p("div",{className:"ehx-auth-adv"},[yt({label:l("auth.importLabel"),control:j}),p("div",{className:"ehx-auth-grid2"},[yt({label:l("auth.memberId"),control:F}),yt({label:l("auth.igneous"),control:O})]),yt({label:l("auth.passHash"),control:X}),p("div",{className:"ehx-auth-toggles"},[p("div",{className:"ehx-auth-row"},[p("span",{},[l("auth.autoOpen")]),M]),p("div",{className:"ehx-auth-row"},[p("span",{},[l("auth.autoReload")]),ee]),p("div",{className:"ehx-auth-row"},[p("span",{},[l("auth.syncEH")]),ae]),p("div",{className:"ehx-auth-row"},[p("span",{},[l("auth.syncEx")]),U])]),p("div",{className:"ehx-auth-actions"},[Ba({text:()=>Di({...lt(),ipb_member_id:F.value.trim(),ipb_pass_hash:X.value.trim(),igneous:O.value.trim()}),label:"JSON",write:K=>{pt(K)}}),le])])}function T(){if(d&&(d.remove(),d=null),c=null,u=null,!r)return;const N=lt(),F=f(),O=i?`auth.status.${i}`:"auth.status.manual";c=p("div",{className:"ehx-auth-update-slot"}),g();const j=[p("div",{className:"ehx-auth-head"},[p("div",{},[p("div",{className:"ehx-auth-title-row"},[p("div",{className:"ehx-auth-title"},[l("auth.title")]),!F&&N.ipb_member_id?wt({text:`#${N.ipb_member_id}`,variant:"secondary"}):null]),p("div",{className:"ehx-auth-sub"},[l(F?O:"auth.status.manual")])]),H({label:"",icon:"x",variant:"ghost",size:"icon",ariaLabel:l("common.close"),onClick:h})])];if(F)j.push(A(),c,p("div",{className:"ehx-auth-links"},[H({label:l("auth.forum"),variant:"ghost",size:"sm",onClick:()=>{Gr(location.href),location.href="https://forums.e-hentai.org/index.php?act=Login"}}),N.ipb_member_id?H({label:l("common.restore"),variant:"ghost",size:"sm",onClick:async()=>{await Lt(N),Jt(),V({title:l("auth.msg.restored"),variant:"success"}),window.setTimeout(()=>location.reload(),200)}}):null,H({label:l("settings.btn"),variant:"ghost",size:"sm",onClick:()=>{R(),Eo("appearance")}}),H({label:l("auth.advanced"),variant:"ghost",size:"sm",onClick:()=>{o=!o,T()}})])),o&&j.push(k());else{const M=be()==="exhentai";u=pe({checked:Ft(Ye),onChange:U=>{Sr(Ye,U)}});const ee=H({label:l(M?"menu.toEH":"menu.toEx"),variant:"outline",size:"sm",onClick:()=>{const U=M?"e-hentai.org":"exhentai.org";location.href=`https://${U}${location.pathname}${location.search}${location.hash}`}});ee.style.width="100%";const ae=H({label:l("settings.openHub"),variant:"default",size:"sm",onClick:()=>{R(),Eo("appearance")}});if(ae.style.width="100%",j.push(p("div",{className:"ehx-auth-quick"},[p("div",{className:"ehx-auth-row ehx-auth-row--strong"},[p("span",{},[l("settings.shadcn.enable")]),u]),ee]),ae,c,p("div",{className:"ehx-auth-links"},[H({label:l("auth.switchAccount"),variant:"ghost",size:"sm",onClick:()=>{a=!a,T()}}),H({label:l("auth.advanced"),variant:"ghost",size:"sm",onClick:()=>{o=!o,T()}})])),a){const U=H({label:l("auth.forum"),variant:"outline",size:"sm",onClick:()=>{Gr(location.href),location.href="https://forums.e-hentai.org/index.php?act=Login"}});U.style.width="100%",j.push(p("div",{className:"ehx-auth-relogin"},[A(),U]))}o&&j.push(k())}d=p("section",{className:"ehx-auth-panel",role:"dialog","aria-modal":"false"},j),t.insertBefore(d,n)}function I(N){N&&(i=N),Nr("auth-dock"),r=!0,v(),T(),_||(window.addEventListener("keydown",m),document.addEventListener("pointerdown",x),_=!0)}function R(){r&&(r=!1,o=!1,a=!1,v(),T(),_&&(window.removeEventListener("keydown",m),document.removeEventListener("pointerdown",x),_=!1))}return Tr("auth-dock",R),Va(()=>{u&&u.isConnected&&vt(u,Ft(Ye))}),n.addEventListener("click",()=>{r?h():I(i??"manual")}),t.appendChild(n),e.appendChild(t),v(),{setWarning(N){const F=i!==N;i=N,v(),r&&F&&T()},setUpdateInfo(N){s=N,r&&c&&g()},open:I,close:R,rerender(){v(),r&&T()}}}const Qr="gallery.autopager",Oe={infiniteList:!0,moreThumbs:!0,commentPauseControl:!0,prefetchNext:!1,maxPages:15,delayMs:1500,liveUrlUpdate:!1,adsBeGone:!0,fullWidth:!1};function Bi(e,t,n,r){return typeof e!="number"||!Number.isFinite(e)?r:Math.max(t,Math.min(n,Math.round(e)))}function gt(e,t){return typeof e=="boolean"?e:t}function Fi(e){const t=e&&typeof e=="object"?e:{};return{infiniteList:gt(t.infiniteList,Oe.infiniteList),moreThumbs:gt(t.moreThumbs,Oe.moreThumbs),commentPauseControl:gt(t.commentPauseControl,Oe.commentPauseControl),prefetchNext:gt(t.prefetchNext,Oe.prefetchNext),maxPages:Bi(t.maxPages,0,500,Oe.maxPages),delayMs:Bi(t.delayMs,500,1e4,Oe.delayMs),liveUrlUpdate:gt(t.liveUrlUpdate,Oe.liveUrlUpdate),adsBeGone:gt(t.adsBeGone,Oe.adsBeGone),fullWidth:gt(t.fullWidth,Oe.fullWidth)}}function Te(){return Fi(sn(Qr,Oe))}function Xe(e){const t=Fi({...Te(),...e});return Fn(Qr,Oe,t),t}function Au(e){if(e)return e;if(typeof location<"u"&&typeof location.href=="string")return location.href}function Tu(e,t){if(!e)return null;const n=e.trim();if(!n||n==="#"||/^javascript:/i.test(n))return null;const r=Au(t);if(r)try{const o=new URL(n,r);o.hash="";const a=new URL(r);return a.hash="",o.href===a.href?null:o.href}catch{}return t&&n===t.trim()?null:n}function Ui(e,t,n){for(const r of t){const o=e.querySelectorAll(r);for(let a=0;a<o.length;a+=1){const i=o[a];if(!i)continue;const s=typeof i.getAttribute=="function"?i.getAttribute("href"):i.href,d=Tu(s,n);if(d)return d}}return null}const Nu=["#dnext","#unext",'.searchnav a[href*="next="]',".ptt td.ptds + td > a",".ptt td:last-child > a"],Lu=[".ptt td.ptds + td > a",".ptt td:last-child > a"];function ji(e,t){return Ui(e,Nu,t)}function Wi(e,t){return Ui(e,Lu,t)}function Mu(e,t){return t==="t"?Array.from(e.querySelectorAll(".itg.gld > .gl1t")):Array.from(e.querySelectorAll("table.itg > tbody > tr")).filter(r=>!(r.querySelector("th")||r.classList?.contains("itd")||r.querySelector(".itd")||!r.children||r.children.length<=1))}function Ki(e){const t=Array.from(e.querySelectorAll("#gdt > a"));return t.length>0?t:Array.from(e.querySelectorAll("#gdt > .gdtm, #gdt > .gdtl"))}function Zr(e){return e.querySelectorAll("#cdiv > .c1").length}function Vi(e){return/^#(?:comments|c\d+)$/i.test(e)}function Ru(e,t){const n=/\/g\/(\d+)\/[a-f0-9]+/i.exec(e);if(!n||!n[1])return null;const r=Number(n[1]);if(!Number.isFinite(r)||r<=0)return null;try{const o=new URL(t);return o.searchParams.set("next",String(r+1)),o.searchParams.delete("prev"),o.href}catch{return null}}const Gi="ehx-autopager",Yi="ehx-ap-host",eo="ehx-abg",Xi="ehx-fw-fallback",to="data-ehx-fw",Iu='iframe[src*="juicyads"] { display: none !important; visibility: hidden !important; }',Du='html[data-ehx-fw="1"] #gdt, html[data-ehx-fw="1"] div.ido { max-width: none !important; margin-left: 16px !important; margin-right: 16px !important; }',zu=`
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
`,Ji=`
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
  gap: 8px;
  padding: 6px 10px;
  border-radius: var(--__P__-radius);
  border: 1px solid var(--__P__-border);
  background: var(--__P__-card);
  color: var(--__P__-foreground);
  box-shadow: var(--__P__-shadow);
  font-family: var(--__P__-font);
  font-size: 12px;
  line-height: 1.2;
  box-sizing: border-box;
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
  background: #3b82f6;
}

.__P__-ap-dot--paused {
  background: #f59e0b;
}

.__P__-ap-dot--done {
  background: #22c55e;
}

.__P__-ap-pill-actions {
  display: inline-flex;
  align-items: center;
  gap: 4px;
}
`;function Ou(){return document.head??document.documentElement}function no(e,t){const n=Ou();if(!n)return;let r=document.getElementById(e);r?(r.textContent!==t&&(r.textContent=t),document.head&&r.parentElement!==document.head&&document.head.appendChild(r)):(r=document.createElement("style"),r.id=e,r.textContent=t,n.appendChild(r))}function Sn(){if(typeof document>"u")return;const e=Te(),t=document.documentElement;t&&(e.fullWidth?t.setAttribute(to,"1"):t.removeAttribute(to)),e.adsBeGone?no(eo,Iu):document.getElementById(eo)?.remove(),no(Xi,Du)}function Qi(){typeof document>"u"||(document.documentElement?.removeAttribute(to),document.getElementById(eo)?.remove(),document.getElementById(Xi)?.remove())}function ge(e){try{const t=new URL(e,location.href);return t.hash="",t.href}catch{return e}}function Hu(e){const t=e.tagName==="TABLE"?e:e.closest("table"),n=t?Array.from(t.querySelectorAll("tr")):[];let r=0;for(const o of n){let a=0;for(let i=0;i<o.children.length;i+=1){const s=o.children[i];a+=s&&typeof s.colSpan=="number"&&s.colSpan>0?s.colSpan:1}if(a>r&&(r=a),r>=4&&o.querySelector("th"))break}return r>0?r:4}function Zi(e){window.dispatchEvent(new CustomEvent("ehx:page-appended",{detail:{pageNum:e}}))}function qu(){const e=Te();if(!e.infiniteList)return()=>{};const t=Ho(document);if(!t)return()=>{};const n=t,r=n==="t"?document.querySelector(".itg.gld"):document.querySelector("table.itg > tbody")??document.querySelector("table.itg");if(!r)return()=>{};const o=r;_t({mode:"adopted"}),we(Gi,Ji),no(Yi,zu);const a=n==="t"?o:o.closest("table")??o,i=p("div",{className:"ehx-ap-sentinel"});i.setAttribute("aria-hidden","true"),a.insertAdjacentElement("afterend",i);const s=new Set([ge(location.href)]),d=[],c=[],u=new Set;let _=ji(document,location.href),f=1,h=0,m=!1,x=!1,v=!_,g=!1,A=0,k=null,T=null,I=location.href,R=null,N=null,F=null;function O(){k!==null&&(window.clearTimeout(k),k=null)}function X(){T!==null&&(window.clearTimeout(T),T=null)}function j(){for(const y of d)y.link.textContent=`${l("ap.page")} ${y.pageNum}`,y.btnTop.textContent=l("ap.top"),y.btnPrev.textContent=l("ap.prev"),y.btnNext.textContent=l("ap.next"),y.btnBottom.textContent=l("ap.bottom"),y.btnPause.textContent=l(m?"ap.resume":"ap.pause"),y.btnPause.setAttribute("aria-pressed",String(m)),y.btnPause.classList.toggle("ehx-ap-btn--primary",m)}function M(y,S){const L=p("a",{className:"ehx-ap-sep-link",href:S},[`${l("ap.page")} ${y}`]),z=p("button",{type:"button",className:"ehx-ap-btn",onClick:()=>{window.scrollTo({top:0,behavior:"smooth"})}},[l("ap.top")]),q=p("button",{type:"button",className:"ehx-ap-btn",onClick:()=>{const J=d.findIndex(Me=>Me.pageNum===y),_e=J>0?d[J-1]:void 0;_e?_e.wrapper.scrollIntoView({behavior:"smooth",block:"start"}):a.scrollIntoView({behavior:"smooth",block:"start"})}},[l("ap.prev")]),w=p("button",{type:"button",className:"ehx-ap-btn",onClick:()=>{const J=d.findIndex(Me=>Me.pageNum===y),_e=J>=0?d[J+1]:void 0;_e?_e.wrapper.scrollIntoView({behavior:"smooth",block:"start"}):window.scrollTo({top:document.documentElement.scrollHeight,behavior:"smooth"})}},[l("ap.next")]),E=p("button",{type:"button",className:"ehx-ap-btn",onClick:()=>{window.scrollTo({top:document.documentElement.scrollHeight,behavior:"smooth"})}},[l("ap.bottom")]),W=p("button",{type:"button",className:m?"ehx-ap-btn ehx-ap-btn--primary":"ehx-ap-btn",onClick:()=>{m=!m,j(),!m&&!v&&de()}},[l(m?"ap.resume":"ap.pause")]);W.setAttribute("aria-pressed",String(m));const ne=zt([L,p("div",{className:"ehx-ap-sep-actions"},[z,q,w,E,W])],{theme:"dark",className:"ehx-ap-sep"});ne.setAttribute("role","region"),ne.setAttribute("aria-label",`${l("ap.page")} ${y}`);let Y=ne;if(n!=="t"){const J=p("td",{className:"ehx-ap-sep-cell"},[ne]);J.colSpan=Hu(o),Y=p("tr",{},[J])}return{wrapper:Y,bar:ne,link:L,btnTop:z,btnPrev:q,btnNext:w,btnBottom:E,btnPause:W,pageNum:y}}function ee(){const y=Te();return y.maxPages>0&&h>=y.maxPages}function ae(y){if(!Te().prefetchNext||g||m||v||ee()||document.hidden||je())return;const L=ge(y);s.has(L)||R&&ge(R.url)===L||N!==y&&(N=y,F=Ee({url:y,priority:2}).then(z=>{if(g||z.status<200||z.status>=300)return null;const q={url:y,html:z.text};return N===y&&(R=q),q}).catch(()=>null).finally(()=>{N===y&&(N=null,F=null)}))}let U=null;if(e.liveUrlUpdate&&typeof IntersectionObserver<"u"){const y=new Set,S=()=>{if(T=null,g||y.size===0)return;let z=null;for(const w of y){if(!w.isConnected){y.delete(w);continue}const E=w.getBoundingClientRect();if(E.bottom<0)continue;const W=w.getAttribute("href")??"";(!z||E.top<z.top)&&(z={el:w,top:E.top,href:W})}if(!z)return;const q=Ru(z.href,location.href);if(q&&q!==I){I=q;try{history.replaceState(null,"",q)}catch{}}};U=new IntersectionObserver(z=>{for(const q of z)q.isIntersecting?y.add(q.target):y.delete(q.target);T===null&&(T=window.setTimeout(S,200))},{threshold:.1});const L=z=>{if(!U)return;const q=z.querySelectorAll('a[href*="/g/"]');for(let w=0;w<q.length;w+=1){const E=q[w];!E||u.has(E)||(u.add(E),U.observe(E))}};L(o),o.__ehxObserveLinks=L}function G(y){const S=o.__ehxObserveLinks;S&&S(y)}async function le(y){const S=ge(y);if(R&&ge(R.url)===S){const z=R.html;return R=null,z}if(N===y&&F){const z=await F;if(z&&ge(z.url)===S)return R=null,z.html}const L=await Ee({url:y,priority:4});return L.status<200||L.status>=300?null:L.text}let K=!1;async function re(){if(g||m||x||v||!_||document.hidden||je())return;if(ee()){v=!0;return}const y=Te(),S=Math.max(0,y.delayMs-(Date.now()-A));if(S>0){k===null&&(k=window.setTimeout(()=>{k=null,re()},S));return}const L=_,z=ge(L);if(s.has(z)){v=!0;return}x=!0,s.add(z);try{const q=await le(L);if(g)return;if(!q){v=!0;return}const w=Tt(q),E=Mu(w,n);if(E.length===0){v=!0;return}f+=1,h+=1;const W=M(f,L);d.push(W),o.appendChild(W.wrapper);for(const ne of E){const Y=document.importNode(ne,!0);o.appendChild(Y),c.push(Y),G(Y)}_=ji(w,L),(!_||s.has(ge(_))||ee())&&(v=!0),Zi(f),!v&&_&&ae(_)}catch{s.delete(z),m=!0,j()}finally{x=!1,A=Date.now(),K&&!m&&!v&&!g&&de()}}function de(){if(!(g||m||x||v||!_)){if(ee()){v=!0;return}re()}}let fe=null;typeof IntersectionObserver<"u"&&(fe=new IntersectionObserver(y=>{for(const S of y)K=S.isIntersecting,S.isIntersecting&&de()},{rootMargin:"0px 0px 600px 0px"}),fe.observe(i)),_&&!v&&e.prefetchNext&&ae(_);const P=Bt(j),B=zr(()=>{je()&&(m=!0,O(),j())}),$=()=>{!document.hidden&&K&&!m&&!v&&!g&&de()};return document.addEventListener("visibilitychange",$),()=>{g=!0,O(),X(),P(),B(),document.removeEventListener("visibilitychange",$),fe?.disconnect(),U?.disconnect(),delete o.__ehxObserveLinks,i.remove();for(const y of d)y.wrapper.remove();for(const y of c)y.remove();document.getElementById(Yi)?.remove()}}function Bu(){const e=Te();if(!e.moreThumbs&&!e.commentPauseControl)return()=>{};const t=document.querySelector("#gdt");if(!t)return()=>{};const n=document.querySelector("table.ptb"),r=new Set([ge(location.href)]),o=[];let a=Wi(document,location.href),i=Ki(document).length,s=Zr(document),d=1,c=0,u=Vi(location.hash),_=!1,f=!e.moreThumbs||!a,h=!1,m=0,x=null,v=null,g=null,A=null,k=null;function T(){x!==null&&(window.clearTimeout(x),x=null)}let I=null,R=null,N=null,F=null,O=null;function X(){if(!I||!R||!N||!F||!O)return;R.classList.remove("ehx-ap-dot--loading","ehx-ap-dot--paused","ehx-ap-dot--done");let S="";_?(R.classList.add("ehx-ap-dot--loading"),S=l("ap.loading")):u?(R.classList.add("ehx-ap-dot--paused"),S=l("ap.paused")):f?(R.classList.add("ehx-ap-dot--done"),S=l("ap.done")):S=l("ap.loading"),N.textContent=`${S} (${i})`,F.textContent=`${l("ap.comments")} (${s}) ↓`,O.textContent=`${l("ap.resume")} ↑`,O.hidden=!u}if(e.commentPauseControl){_t({mode:"adopted"}),we(Gi,Ji);const S=$e();R=p("span",{className:"ehx-ap-dot"}),N=p("span",{});const L=p("span",{className:"ehx-ap-pill-status"},[R,N]);L.setAttribute("aria-live","polite"),F=p("button",{type:"button",className:"ehx-ap-btn",onClick:()=>{de()}},[`${l("ap.comments")} (${s}) ↓`]),O=p("button",{type:"button",className:"ehx-ap-btn ehx-ap-btn--primary",hidden:!u,onClick:()=>{fe()}},[`${l("ap.resume")} ↑`]),I=p("div",{className:"ehx-ap-pill"},[L,p("div",{className:"ehx-ap-pill-actions"},[F,O])]),I.setAttribute("role","status"),I.setAttribute("aria-label",l("mod.gallery.autopager.name")),S.appendChild(I),X()}function j(){const S=Te();return S.maxPages>0&&c>=S.maxPages}function M(S){const L=Te();if(!L.moreThumbs||!L.prefetchNext||h||u||f||j()||document.hidden||je())return;const z=ge(S);r.has(z)||g&&ge(g.url)===z||A!==S&&(A=S,k=Ee({url:S,priority:2}).then(q=>{if(h||q.status<200||q.status>=300)return null;const w={url:S,html:q.text};return A===S&&(g=w),w}).catch(()=>null).finally(()=>{A===S&&(A=null,k=null)}))}async function ee(S){const L=ge(S);if(g&&ge(g.url)===L){const q=g.html;return g=null,q}if(A===S&&k){const q=await k;if(q&&ge(q.url)===L)return g=null,q.html}const z=await Ee({url:S,priority:4});return z.status<200||z.status>=300?null:z.text}function ae(S){if(!t)return;const L=t.querySelector(":scope > .c");for(const z of S){const q=document.importNode(z,!0);L?t.insertBefore(q,L):t.appendChild(q),o.push(q)}}let U=!1;async function G(){if(!e.moreThumbs||h||u||_||f||!a||document.hidden||je())return;if(j()){f=!0,X();return}const S=Te(),L=Math.max(0,S.delayMs-(Date.now()-m));if(L>0){x===null&&(x=window.setTimeout(()=>{x=null,G()},L));return}const z=a,q=ge(z);if(r.has(q)){f=!0,X();return}_=!0,r.add(q),X();const w=(async()=>{try{const E=await ee(z);if(h)return;if(!E){f=!0;return}const W=Tt(E),ne=Ki(W);if(ne.length===0){f=!0;return}ae(ne),d+=1,c+=1,i+=ne.length,s=Zr(document),a=Wi(W,z),(!a||r.has(ge(a))||j())&&(f=!0),Zi(d),!f&&a&&!u&&M(a)}catch{r.delete(q),u=!0}finally{_=!1,v=null,m=Date.now(),X(),U&&!u&&!f&&!h&&G()}})();v=w,await w}let le=null;function K(){!e.moreThumbs||!n||le||typeof IntersectionObserver>"u"||(le=new IntersectionObserver(S=>{for(const L of S)U=L.isIntersecting,L.isIntersecting&&G()},{rootMargin:"0px 0px 400px 0px"}),le.observe(n))}function re(){le&&(le.disconnect(),le=null),U=!1}async function de(){u=!0,T(),re(),X(),v&&await v,!h&&(s=Zr(document),X(),document.getElementById("cdiv")?.scrollIntoView({behavior:"smooth",block:"start"}))}function fe(){u=!1,X(),t?.scrollIntoView({behavior:"smooth",block:"start"}),f||(K(),a&&M(a))}function P(){Vi(location.hash)&&(u=!0,T(),re(),X())}window.addEventListener("hashchange",P);const B=Bt(X),$=zr(()=>{je()&&(u=!0,T(),X())}),y=()=>{!document.hidden&&U&&!u&&!f&&!h&&G()};return document.addEventListener("visibilitychange",y),e.moreThumbs&&!u&&!f&&(K(),a&&e.prefetchNext&&M(a)),()=>{h=!0,T(),re(),window.removeEventListener("hashchange",P),B(),$(),document.removeEventListener("visibilitychange",y);for(const S of o)S.remove();I?.remove()}}let Je=null;function Fu(){Je&&(Je(),Je=null),Qi()}const Uu={id:Qr,name:()=>l("mod.gallery.autopager.name"),description:()=>l("mod.gallery.autopager.desc"),sites:["exhentai","ehentai"],pages:["galleryList","favorites","galleryDetail"],defaultEnabled:!0,early(){Sn()},mount(e){Je&&(Je(),Je=null),Sn();const t=qo(e.page)?qu():e.page==="galleryDetail"?Bu():()=>{};Je=t,e.onCleanup(()=>{Je===t&&(Je=null),t(),Qi()})},unmount(){Fu()}},ro=new Map,oo=new Map,es="core.favcats.v1",ts=["#71717a","#ef4444","#f97316","#eab308","#22c55e","#84cc16","#06b6d4","#3b82f6","#a855f7","#ec4899"];function ju(){return be()==="exhentai"?"https://exhentai.org/api.php":"https://api.e-hentai.org/api.php"}function He(e){const t=e.match(/\/(?:g|mpv)\/(\d+)\/([a-f0-9]+)/i);if(!t||!t[1]||!t[2])return null;const n=Number.parseInt(t[1],10);if(!Number.isFinite(n)||n<=0)return null;const r=t[2].toLowerCase();return{gid:n,token:r,key:`${n}.${r}`}}function ns(e){const t=e.match(/(-?\d+)px\s+(-?\d+)px/);if(!t||!t[1]||!t[2])return null;const n=Number.parseInt(t[1],10),r=Number.parseInt(t[2],10);if(!Number.isFinite(n)||!Number.isFinite(r))return null;const o=Math.abs(r)>=15?.5:0,a=5-Math.abs(n)/16-o;return Math.max(0,Math.min(5,Math.round(a*2)/2))}function rs(e,t){return ro.get(`${e}.${t.toLowerCase()}`)??null}async function Cn(e){const t=new Map,n=[],r=[];for(const a of e){const i=`${a.gid}.${a.token.toLowerCase()}`,s=ro.get(i);if(s){t.set(i,s);continue}const d=oo.get(i);if(d){n.push({key:i,promise:d});continue}r.some(([c])=>c===a.gid)||r.push([a.gid,a.token])}const o=ju();for(let a=0;a<r.length;a+=25){const i=r.slice(a,a+25),s=Ee({method:"POST",url:o,headers:{"Content-Type":"application/json"},data:JSON.stringify({method:"gdata",gidlist:i,namespace:1}),priority:4,kind:"api"}).then(d=>{const c=new Map;if(d.status<200||d.status>=300)return c;try{const u=JSON.parse(d.text);for(const _ of u.gmetadata??[]){if(!_||_.error||typeof _.gid!="number")continue;const f=`${_.gid}.${(_.token||"").toLowerCase()}`;ro.set(f,_),c.set(f,_)}}catch{}return c}).finally(()=>{for(const[d,c]of i)oo.delete(`${d}.${c.toLowerCase()}`)});for(const[d,c]of i){const u=`${d}.${c.toLowerCase()}`,_=s.then(f=>f.get(u)??null);oo.set(u,_),n.push({key:u,promise:_})}}if(n.length>0){const a=await Promise.allSettled(n.map(i=>i.promise));for(let i=0;i<a.length;i+=1){const s=a[i],d=n[i];s?.status==="fulfilled"&&s.value&&d&&t.set(d.key,s.value)}}return t}async function Wu(e){const n=`${location.origin}/gallerypopups.php?gid=${e.gid}&t=${encodeURIComponent(e.token)}&act=addfav`,r=new URLSearchParams({favcat:String(e.favcat),favnote:e.favnote??"",apply:e.favcat==="favdel"?"Apply Changes":"Add to Favorites",update:"1"}),o=await Ee({method:"POST",url:n,headers:{"Content-Type":"application/x-www-form-urlencoded"},data:r.toString(),priority:12});return{ok:o.status>=200&&o.status<400,html:o.text}}function ao(){const e=Array.from({length:10},(n,r)=>`Favorites ${r}`),t=Pe(es,e);return!Array.isArray(t)||t.length!==10?e:t.map((n,r)=>typeof n=="string"&&n.trim()?n.trim():`Favorites ${r}`)}function os(e){e.length===10&&xe(es,e)}function as(e=document){const t=Array.from(e.querySelectorAll(".ido > .nosel > .fp"));if(t.length>=10){const r=t.slice(0,10).map((o,a)=>{const i=o.querySelectorAll("div");return i[i.length-1]?.textContent?.trim()||`Favorites ${a}`});return os(r),r}const n=Array.from({length:10},(r,o)=>e.querySelector(`input[name="favorite_${o}"]`));if(n.every(Boolean)){const r=n.map((o,a)=>o?.value.trim()||`Favorites ${a}`);return os(r),r}return null}const Ku=/(?:^|[^a-f0-9])([a-f0-9]{40})(?:[^a-f0-9]|$)/i,is=/https?:\/\/[^\s<>"'`]+/gi;function Vu(e){if(!e)return null;const n=e.match(Ku)?.[1];return n?`magnet:?xt=urn:btih:${n.toLowerCase()}`:null}function Gu(e,t){if(!Number.isFinite(e)||!Number.isFinite(t)||t<=0||e<0)return null;const n=Math.round(e/t*1e3)/1e3;let r;return n>=10?r="masterwork":n>=5?r="excellent":n>=2.5?r="good":n>=1?r="average":r="low",{ratio:n,tier:r}}function ss(e){return e?e.split(",").map(t=>t.trim().toLowerCase()).filter(Boolean):[]}function Yu(e,t,n,r){const o=ss(n);if(o.length>0){const i=e.trim().toLowerCase();if(i&&o.includes(i))return!0}const a=ss(r);if(a.length>0){const i=t.toLowerCase();if(a.some(s=>i.includes(s)))return!0}return!1}function Xu(e){let t=e,n="";for(;t.length>0;){const r=t[t.length-1];if(r==="."||r===","||r===";"||r===":"||r==="!"||r==="?"){n=r+n,t=t.slice(0,-1);continue}if(r===")"){const o=(t.match(/\(/g)??[]).length;if((t.match(/\)/g)??[]).length>o){n=r+n,t=t.slice(0,-1);continue}}break}return{clean:t,trailing:n}}function Ju(e){if(!e)return[];const t=[];let n=0;is.lastIndex=0;let r;for(;(r=is.exec(e))!==null;){const o=r[0],a=r.index;a>n&&t.push({type:"text",value:e.slice(n,a)});const{clean:i,trailing:s}=Xu(o);i.length>0&&/^https?:\/\/.+/.test(i)?(t.push({type:"url",value:i}),s&&t.push({type:"text",value:s})):t.push({type:"text",value:o}),n=a+o.length}return n<e.length&&t.push({type:"text",value:e.slice(n)}),t}function Qu(e,t){const n=t==="exhentai"?"exhentai.org":"e-hentai.org";try{const r=new URL(e);return r.protocol="https:",r.host=n,r.toString()}catch{return`https://${n}/`}}const io="data-ehx-linkified",Zu=new Set(["A","SCRIPT","STYLE","CODE","PRE","TEXTAREA"]);function ls(e){if(!e)return Number.NaN;const t=e.replace(/[^\d]/g,"");return t?Number.parseInt(t,10):Number.NaN}function ep(e){switch(e){case"masterwork":return l("enh.tierMasterwork");case"excellent":return l("enh.tierExcellent");case"good":return l("enh.tierGood");case"average":return l("enh.tierAverage");case"low":return l("enh.tierLow")}}function tp(e){switch(e){case"masterwork":case"excellent":return"success";case"good":return"default";case"average":return"warning";case"low":return"destructive"}}function np(e){const t=[],n=[],r=[];let o=null;if(e.commentUrlLinks){const a=Array.from(document.querySelectorAll(".c6"));for(const i of a){if(i.hasAttribute(io))continue;i.setAttribute(io,"1"),n.push(i);const s=document.createTreeWalker(i,NodeFilter.SHOW_TEXT),d=[];let c;for(;c=s.nextNode();){if(!(c instanceof Text)||!c.nodeValue||!/https?:\/\//i.test(c.nodeValue))continue;let u=c.parentElement,_=!1;for(;u&&u!==i;){if(Zu.has(u.tagName)){_=!0;break}u=u.parentElement}_||d.push(c)}for(const u of d){const _=u.parentNode;if(!_)continue;const f=Ju(u.nodeValue??"");if(!f.some(x=>x.type==="url"))continue;const h=[],m=document.createDocumentFragment();for(const x of f)if(x.type==="url"){const v=document.createElement("a");v.href=x.value,v.textContent=x.value,v.target="_blank",v.rel="noopener noreferrer",h.push(v),m.appendChild(v)}else{const v=document.createTextNode(x.value);h.push(v),m.appendChild(v)}_.replaceChild(m,u),t.push({parent:_,original:u,inserted:h})}}}if(e.commentHideUsers.trim()||e.commentHideKeywords.trim()){const a=Array.from(document.querySelectorAll(".c1"));for(const i of a){const s=i.querySelector(".c3 a")?.textContent??i.querySelector(".c3")?.textContent??"",d=i.querySelector(".c6")?.textContent??"";Yu(s,d,e.commentHideUsers,e.commentHideKeywords)&&(r.push({node:i,prevDisplay:i.style.display}),i.style.display="none")}}if(e.alternativeRating){const a=ls(document.getElementById("favcount")?.textContent),i=ls(document.getElementById("rating_count")?.textContent),s=document.getElementById("rating_label"),d=Gu(a,i);if(s&&d){const c=d.ratio.toFixed(d.ratio>=10?1:2),u=`${ep(d.tier)} · ${c}x`,_=wt({text:u,variant:tp(d.tier),title:`Favs / Ratings = ${a} / ${i} (${c})`});o=zt([_],{theme:"dark"}),o.style.display="inline-flex",o.style.marginLeft="6px",o.style.verticalAlign="middle",s.insertAdjacentElement("afterend",o)}}return()=>{for(const a of t){if(!a.parent.isConnected)continue;const i=a.inserted[0];if(!(!i||i.parentNode!==a.parent)){a.parent.insertBefore(a.original,i);for(const s of a.inserted)s.parentNode===a.parent&&a.parent.removeChild(s)}}for(const a of n)a.removeAttribute(io);for(const a of r)a.node.style.display=a.prevDisplay;o?.remove(),o=null}}const rp="ehx-enh-hover",mt=12,op=.4,ap=4,ip=`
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
  background: #09090b;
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
  background: rgba(9, 9, 11, 0.78);
  color: #e4e4e7;
  font-family: var(--__P__-font);
  font-size: 10px;
  font-weight: 600;
  pointer-events: none;
}
`;function sp(e){const t=e.closest(".gl1t, #gdt > a, #gdt > div");if(!t)return null;const n=e instanceof HTMLImageElement?e:t.querySelector("img");if(n){const o=n.currentSrc||n.getAttribute("src")||"";if(o)return{src:o,host:t}}const r=t.matches('[style*="background"]')?t:t.querySelector('[style*="background"]');if(r){const a=(r.style.backgroundImage||r.style.background||"").match(/url\(["']?([^"')]+)["']?\)/i);if(a?.[1])return{src:a[1],host:t}}return null}function lp(e){we(rp,ip);const t=$e(),n=p("img",{className:"ehx-hp-img",alt:""}),r=p("div",{className:"ehx-hp-hud"}),o=p("div",{className:"ehx-hp-box",hidden:!0},[n,r]);t.appendChild(o);let a=null,i=null,s=null,d=!1,c=!1,u=1,_=340,f=440,h=0,m=0,x=0,v=0,g=!1,A=0,k=0,T=0,I=0,R=!1;const N=()=>{const $=Math.round(u*100);r.textContent=`${$}% · ${c?"Cover":"Contain"}`},F=()=>{const $=Math.max(120,window.innerWidth-mt*2),y=Math.max(120,window.innerHeight-mt*2),S=Math.min($,Math.max(160,Math.round(_*u))),L=Math.min(y,Math.max(160,Math.round(f*u))),z=Math.max(mt,Math.min(h,window.innerWidth-S-mt)),q=Math.max(mt,Math.min(m,window.innerHeight-L-mt));o.style.width=`${S}px`,o.style.height=`${L}px`,o.style.left=`${Math.round(z)}px`,o.style.top=`${Math.round(q)}px`,h=z,m=q,N()},O=($,y)=>{const L=Math.round(_*u),z=Math.round(f*u);h=$+18+L<window.innerWidth-mt?$+18:$-18-L,m=y-Math.round(z/2),F()},X=()=>{a!==null&&(window.clearTimeout(a),a=null),i!==null&&(window.clearTimeout(i),i=null)},j=()=>{X(),d=!1,s=null,g=!1,o.classList.remove("ehx-hp-box--drag"),o.hidden=!0},M=($,y)=>{s=y,u=1,c=!1,n.classList.remove("ehx-hp-img--cover"),n.src=$,o.hidden=!1,d=!0,O(x,v)},ee=$=>{const y=$.target;if(!y)return;const S=sp(y);if(!S)return;if(S.host===s&&d){i!==null&&(window.clearTimeout(i),i=null);return}if(S.host===s&&a!==null)return;X(),s=S.host,x=$.clientX,v=$.clientY;const L=Math.max(0,e.hoverPreviewDelayMs);a=window.setTimeout(()=>{a=null,M(S.src,S.host)},L)},ae=$=>{x=$.clientX,v=$.clientY},U=$=>{if(!s)return;const y=$.relatedTarget;if(!(y&&s.contains(y))&&!R){if(!d){X(),s=null;return}i!==null&&window.clearTimeout(i),i=window.setTimeout(()=>{R||j()},120)}},G=$=>{if(!d)return;$.preventDefault();const y=$.deltaY<0?1:-1;u=Math.max(op,Math.min(ap,u*Math.pow(1.2,y))),F()},le=$=>{if(d){if($.key==="Escape"){$.preventDefault(),j();return}if($.code==="Space"||$.key===" "){const y=document.activeElement;if(y instanceof HTMLInputElement||y instanceof HTMLTextAreaElement||y instanceof HTMLSelectElement||y instanceof HTMLElement&&y.isContentEditable)return;$.preventDefault(),c=!c,n.classList.toggle("ehx-hp-img--cover",c),N()}}},K=()=>{R=!0,i!==null&&(window.clearTimeout(i),i=null)},re=()=>{R=!1,d&&!g&&j()},de=$=>{$.button!==0||!d||($.preventDefault(),g=!0,A=$.clientX,k=$.clientY,T=h,I=m,o.classList.add("ehx-hp-box--drag"),o.setPointerCapture?.($.pointerId))},fe=$=>{g&&(h=T+($.clientX-A),m=I+($.clientY-k),F())},P=$=>{g&&(g=!1,o.classList.remove("ehx-hp-box--drag"),o.releasePointerCapture?.($.pointerId))},B=()=>{if(!d||n.naturalWidth<=0||n.naturalHeight<=0)return;const $=n.naturalWidth/n.naturalHeight;$>=1?(_=Math.min(480,Math.max(300,Math.round(320*$))),f=Math.round(_/$)):(f=Math.min(520,Math.max(320,440)),_=Math.round(f*$)),F()};return n.addEventListener("load",B),o.addEventListener("mouseenter",K),o.addEventListener("mouseleave",re),o.addEventListener("pointerdown",de),o.addEventListener("pointermove",fe),o.addEventListener("pointerup",P),o.addEventListener("pointercancel",P),document.addEventListener("mouseover",ee,!0),document.addEventListener("mousemove",ae,!0),document.addEventListener("mouseout",U,!0),document.addEventListener("keydown",le,!0),window.addEventListener("wheel",G,{passive:!1}),()=>{j(),n.removeEventListener("load",B),o.removeEventListener("mouseenter",K),o.removeEventListener("mouseleave",re),o.removeEventListener("pointerdown",de),o.removeEventListener("pointermove",fe),o.removeEventListener("pointerup",P),o.removeEventListener("pointercancel",P),document.removeEventListener("mouseover",ee,!0),document.removeEventListener("mousemove",ae,!0),document.removeEventListener("mouseout",U,!0),document.removeEventListener("keydown",le,!0),window.removeEventListener("wheel",G),o.remove()}}const cp="ehx-enh-mpv-light",dp="ehx-enh-mpv-shadow",Qt="data-ehx-mpv-fit",up=`
html[${Qt}="height"] #pane_images img {
  max-height: 100vh !important;
  width: auto !important;
  max-width: 100vw !important;
  object-fit: contain;
}

html[${Qt}="width"] #pane_images img {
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
`,pp=`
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
  background: rgba(24, 24, 27, 0.88);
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
`;function $n(){const e=Array.from(document.querySelectorAll('#pane_images > .mi0, #pane_images > div[id^="image_"]'));return e.length>0?e:Array.from(document.querySelectorAll("#pane_images img"))}function so(e){if(e.length===0)return 0;const t=window.innerHeight*.35;let n=0,r=Number.POSITIVE_INFINITY;for(let o=0;o<e.length;o++){const a=e[o];if(!a)continue;const i=a.getBoundingClientRect(),s=Math.abs(i.top-t);if(i.top<=t&&i.bottom>=t)return o;s<r&&(r=s,n=o)}return n}function _p(e){if(!(e instanceof HTMLElement))return!1;const t=e.tagName;return t==="INPUT"||t==="TEXTAREA"||t==="SELECT"||e.isContentEditable}function fp(){we(dp,pp);const e=$e(),t=document.createElement("style");t.id=cp,t.textContent=up,(document.head??document.documentElement).appendChild(t);let n="height";document.documentElement.setAttribute(Qt,n);const r=p("span",{className:"ehx-mpv-page",textContent:"1 / 1"}),o=H({label:l("enh.fitHeight"),variant:"outline",size:"sm",onClick:()=>{n=n==="height"?"width":"height",document.documentElement.setAttribute(Qt,n);const g=o.querySelector("span");g&&(g.textContent=l(n==="height"?"enh.fitHeight":"enh.fitWidth"))}}),a=()=>{const g=$n(),A=so(g),k=g[A];if(!k)return;const T=k.querySelector('a[onclick*="reload"], .mimg ~ a, a.mr');if(T){T.click();return}const I=k instanceof HTMLImageElement?k:k.querySelector("img");if(I?.src)try{const R=new URL(I.src);R.searchParams.set("ehx_r",String(Date.now())),I.src=R.toString()}catch{}},i=()=>{document.fullscreenElement?document.exitFullscreen?.():document.documentElement.requestFullscreen?.()},s=H({label:l("reader.reload"),variant:"ghost",size:"sm",onClick:a}),d=H({label:l("reader.fullscreen"),variant:"ghost",size:"sm",onClick:i}),c=p("div",{className:"ehx-mpv-bar"},[r,o,s,d]);e.appendChild(c);const u=()=>{const g=$n(),A=Math.max(1,g.length),k=Math.min(A,so(g)+1);r.textContent=`${k} / ${A}`},_=g=>{const A=$n();if(A.length===0)return;const k=Math.max(0,Math.min(A.length-1,g));A[k]?.scrollIntoView({behavior:"auto",block:"start"}),u()},f=g=>{if(g.ctrlKey||g.metaKey||g.altKey||_p(g.target))return;const A=$n(),k=so(A);switch(g.key){case"ArrowRight":case" ":g.preventDefault(),A.length>0?_(k+1):window.scrollBy(0,window.innerHeight*.9);break;case"ArrowLeft":case"Backspace":g.preventDefault(),A.length>0?_(k-1):window.scrollBy(0,-window.innerHeight*.9);break;case"Home":g.preventDefault(),_(0);break;case"End":g.preventDefault(),_(A.length-1);break;case"f":case"F":g.preventDefault(),i();break;case"r":case"R":g.preventDefault(),a();break}};let h=null;const m=()=>{h===null&&(h=window.requestAnimationFrame(()=>{h=null,u()}))},x=document.getElementById("pane_images"),v=x?new MutationObserver(()=>{u()}):null;return x&&v&&v.observe(x,{childList:!0}),window.addEventListener("scroll",m,{passive:!0}),document.addEventListener("keydown",f),u(),()=>{window.removeEventListener("scroll",m),document.removeEventListener("keydown",f),h!==null&&(window.cancelAnimationFrame(h),h=null),v?.disconnect(),c.remove(),t.remove(),document.documentElement.removeAttribute(Qt)}}const hp="ehx-enh-quickfav",gp=`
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
`;function cs(e){we(hp,gp),as(document);const t=ao();let n=!1;const r=Ue({placeholder:l("enh.favNote"),ariaLabel:l("enh.favNote")}),o=p("div",{className:"ehx-qf-grid"}),a=[];let i=null;const s=_=>{n=_;for(const f of a)f.disabled=_;c.disabled=_},d=async _=>{if(!n){s(!0);try{if(!(await Wu({gid:e.gid,token:e.token,favcat:_,favnote:_==="favdel"?"":r.value.trim()})).ok){V({title:l("enh.favFailed"),variant:"destructive"}),s(!1);return}const h=_==="favdel"?null:t[_]??`Favorites ${_}`;e.onUpdated?.(_,h),V({title:h?`${l("enh.favSaved")}: ${h}`:l("enh.favSaved"),variant:"success"}),i?.close()}catch{V({title:l("enh.favFailed"),variant:"destructive"}),s(!1)}}};t.forEach((_,f)=>{const h=p("span",{className:"ehx-qf-dot"});h.style.backgroundColor=ts[f]??"#71717a",h.setAttribute("aria-hidden","true");const m=p("button",{type:"button",className:"ehx-qf-cat",onClick:()=>{d(f)}},[h,p("span",{className:"ehx-qf-name",textContent:_})]);a.push(m),o.appendChild(m)});const c=H({label:l("enh.favRemove"),variant:"destructive",size:"sm",onClick:()=>{d("favdel")}}),u=p("div",{},[o,p("div",{className:"ehx-qf-note"},[r])]);return i=Ht({title:l("enh.favTitle"),size:"sm",content:u,footer:[c]}),i.open(),i}function mp(){const e=document.getElementById("gdf"),t=document.getElementById("favoritelink");if(!e&&!t)return()=>{};const n=He(location.href);if(!n)return()=>{};let r=null;const o=i=>{if(i.button!==0||i.ctrlKey||i.shiftKey||i.altKey||i.metaKey)return;const s=i.target;s&&(!s.closest("#favoritelink")&&!s.closest("#gdf")||(i.preventDefault(),i.stopImmediatePropagation(),r?.close(),r=cs({gid:n.gid,token:n.token,onUpdated:(d,c)=>{const u=document.getElementById("favoritelink");u&&(u.textContent=c?` ${c}`:" Add to Favorites");const _=document.querySelector("#fav .i");_&&(d==="favdel"?(_.style.backgroundImage="",_.style.backgroundColor="",_.removeAttribute("title")):(_.style.backgroundColor=ts[d]??"",c&&(_.title=c)))}})))},a=e??t;return a.addEventListener("click",o,!0),()=>{a.removeEventListener("click",o,!0),r?.close(),r=null}}const bp="ehx-enh-popups",ds="ehx-enh-popups-light",us="data-ehx-arch-btn",xp=`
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
`,vp=`
.ehx-arch-btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 18px;
  height: 18px;
  margin-left: 4px;
  padding: 0;
  border-radius: 50%;
  border: 1px solid rgba(255, 255, 255, 0.25);
  background: rgba(24, 24, 27, 0.85);
  color: #e4e4e7;
  font-size: 10px;
  font-weight: 700;
  line-height: 1;
  cursor: pointer;
  vertical-align: middle;
  transition: background-color 120ms ease, border-color 120ms ease;
}

.ehx-arch-btn:hover:not(:disabled) {
  background: #3f3f46;
  border-color: #a1a1aa;
}

.ehx-arch-btn:disabled {
  opacity: 0.5;
  cursor: wait;
}
`;function yp(e){return e?e.match(/popUp\(\s*['"]([^'"]+)['"]/)?.[1]??null:null}function bt(e){try{const t=new URL(e,location.href);return t.protocol!=="https:"&&t.protocol!=="http:"?null:t.toString()}catch{return null}}function wp(e){return pt(e)?Promise.resolve():navigator.clipboard?.writeText?navigator.clipboard.writeText(e):Promise.reject(new Error("Clipboard unavailable"))}function kp(e){const t=document.createElement("a");t.href=e,t.target="_blank",t.rel="noopener noreferrer",t.setAttribute("download",""),document.body.appendChild(t),t.click(),t.remove()}function Pp(e,t){const n=Array.from(e.querySelectorAll("#torrentinfo table")),r=p("div",{className:"ehx-pop-list"});for(const o of n){const a=o.querySelector("a[href]"),i=a?.getAttribute("href")??"",s=bt(i),d=a?.textContent?.trim()||i||"Torrent",c=[];for(const f of Array.from(o.querySelectorAll("td"))){if(f.querySelector("a"))continue;const h=f.textContent?.replace(/\s+/g," ").trim();h&&c.push(h)}const u=p("div",{className:"ehx-pop-actions"});if(s&&(u.appendChild(H({label:l("enh.torrents"),href:s,target:"_blank",variant:"default",size:"sm"})),t)){const f=Vu(s);f&&u.appendChild(Ba({text:f,label:l("enh.magnet"),copiedLabel:l("common.copied"),variant:"outline",size:"sm",write:wp}))}const _=s?p("a",{href:s,target:"_blank",rel:"noopener noreferrer",className:"ehx-pop-title",textContent:d}):p("div",{className:"ehx-pop-title",textContent:d});r.appendChild(p("div",{className:"ehx-pop-card"},[_,c.length>0?p("div",{className:"ehx-pop-meta"},[...c.map(f=>p("span",{textContent:f}))]):null,u]))}if(r.children.length===0){const o=e.querySelector("#torrentinfo")?.textContent?.trim()||l("tracker.emptyTitle");r.appendChild(p("p",{className:"ehx-pop-muted",textContent:o}))}return r}function ps(e,t,n){const r=p("div",{className:"ehx-pop-list"}),o=e.querySelector("#db")??e.body;if(!o)return r.appendChild(p("p",{className:"ehx-pop-muted",textContent:l("tracker.emptyTitle")})),r;const a=async(d,c,u)=>{const _=bt(d.getAttribute("action")||t)??t,f=new URLSearchParams;for(const h of Array.from(d.querySelectorAll("input")))h.name&&((h.type==="radio"||h.type==="checkbox")&&!h.checked||h.type!=="submit"&&f.append(h.name,h.value));c&&f.append(c,u),n(p("div",{className:"ehx-pop-loading",textContent:l("ts.loading")}));try{const h=await Ee({method:"POST",url:_,headers:{"Content-Type":"application/x-www-form-urlencoded"},data:f.toString(),priority:10}),m=Tt(h.text);n(ps(m,h.finalUrl||_,n))}catch{n(p("p",{className:"ehx-pop-muted",textContent:l("auth.msg.networkError")}))}};for(const d of Array.from(o.querySelectorAll("p"))){const c=d.textContent?.replace(/\s+/g," ").trim();if(!c)continue;const u=d.querySelector("a[href]");if(u){const _=bt(u.getAttribute("href")??"");if(_){r.appendChild(H({label:u.textContent?.trim()||_,href:_,target:"_blank",variant:"default",size:"sm"}));continue}}r.appendChild(p("p",{className:"ehx-pop-text",textContent:c}))}const i=Array.from(o.querySelectorAll("form"));if(i.length>0){const d=p("div",{className:"ehx-pop-arch-row"});for(const c of i){const u=p("div",{className:"ehx-pop-card"}),_=Array.from(c.querySelectorAll("strong, div")).map(x=>x.textContent?.replace(/\s+/g," ").trim()).filter((x,v,g)=>!!x&&x.length<120&&g.indexOf(x)===v).slice(0,3);for(const x of _)u.appendChild(p("span",{className:"ehx-pop-muted",textContent:x}));const f=p("div",{className:"ehx-pop-actions"}),h=Array.from(c.querySelectorAll('input[type="submit"]'));for(const x of h)f.appendChild(H({label:x.value||l("enh.archive"),variant:"default",size:"sm",onClick:()=>{a(c,x.name,x.value)}}));const m=Array.from(c.querySelectorAll("a[href]"));for(const x of m){const v=bt(x.getAttribute("href")??"");v&&f.appendChild(H({label:x.textContent?.trim()||"Open",href:v,target:"_blank",variant:"outline",size:"sm"}))}f.children.length>0&&(u.appendChild(f),d.appendChild(u))}d.children.length>0&&r.appendChild(d)}const s=Array.from(o.querySelectorAll("a[href]")).filter(d=>!d.closest("form")&&!d.closest("p"));for(const d of s){const c=bt(d.getAttribute("href")??"");if(!c)continue;const u=d.textContent?.trim()||c;/window\.close/i.test(d.getAttribute("onclick")??"")||r.appendChild(H({label:u,href:c,target:"_blank",variant:"outline",size:"sm"}))}if(r.children.length===0){const d=o.textContent?.replace(/\s+/g," ").trim()||l("tracker.emptyTitle");r.appendChild(p("p",{className:"ehx-pop-text",textContent:d}))}return r}function Sp(e,t){we(bp,xp);let n=null,r=null;const o=[],a=()=>{n?.isConnected||(n=document.getElementById(ds),n||(n=document.createElement("style"),n.id=ds,n.textContent=vp,(document.head??document.documentElement).appendChild(n)))},i=async(c,u,_)=>{r?.close();const f=p("div",{className:"ehx-pop-loading",textContent:l("ts.loading")}),h=Ht({title:c,size:"md",content:f});r=h,h.open();const m=x=>{h.body.replaceChildren(x)};try{const x=await Ee({url:u,priority:10});if(!h.isOpen())return;const v=Tt(x.text);m(_==="torrents"?Pp(v,t.copyMagnet):ps(v,x.finalUrl||u,m))}catch{if(!h.isOpen())return;m(p("p",{className:"ehx-pop-muted",textContent:l("auth.msg.networkError")}))}},s=c=>{if(c.button!==0||c.ctrlKey||c.shiftKey||c.altKey||c.metaKey)return;const _=c.target?.closest('a[onclick*="popUp("]');if(!_)return;const f=yp(_.getAttribute("onclick"));if(!f)return;const h=bt(f);if(!h)return;const m=/archiver\.php/i.test(h),x=/gallerytorrents\.php/i.test(h),v=/gallerypopups\.php/i.test(h)&&/act=addfav/i.test(h);if(x){const g=_.textContent?.trim()??"";if(t.quickSingleTorrent&&/\(1\)\s*$/.test(g)){c.preventDefault(),c.stopImmediatePropagation(),Ee({url:h,priority:10}).then(A=>{const T=Tt(A.text).querySelector("#torrentinfo table a[href]"),I=bt(T?.getAttribute("href")??"");if(I){kp(I);return}i(l("enh.torrents"),h,"torrents")}).catch(()=>{V({title:l("auth.msg.networkError"),variant:"destructive"})});return}(t.betterPopups||t.copyMagnet)&&(c.preventDefault(),c.stopImmediatePropagation(),i(l("enh.torrents"),h,"torrents"));return}if(m&&t.betterPopups){c.preventDefault(),c.stopImmediatePropagation(),i(l("enh.archive"),h,"archive");return}if(v&&t.betterPopups){const g=He(location.href);if(!g)return;c.preventDefault(),c.stopImmediatePropagation(),r?.close(),r=cs({gid:g.gid,token:g.token,onUpdated:(A,k)=>{const T=document.getElementById("favoritelink");T&&(T.textContent=k?` ${k}`:" Add to Favorites")}})}};e==="galleryDetail"&&(t.betterPopups||t.copyMagnet||t.quickSingleTorrent)&&document.addEventListener("click",s,!0);const d=()=>{if(!t.betterPopups||e!=="galleryList"&&e!=="favorites")return;a();const c=Array.from(document.querySelectorAll(".gl1t"));for(const u of c){const _=u.querySelector(".gldown");if(!_||_.querySelector(`[${us}]`))continue;const f=u.querySelector('a[href*="/g/"]'),h=f?He(f.href):null;if(!h)continue;const m=document.createElement("button");m.type="button",m.className="ehx-arch-btn",m.textContent=l("enh.archiveBtn"),m.title=l("enh.archive"),m.setAttribute("aria-label",l("enh.archive")),m.setAttribute(us,"1"),m.addEventListener("click",x=>{x.preventDefault(),x.stopPropagation(),!m.disabled&&(m.disabled=!0,Cn([{gid:h.gid,token:h.token}]).then(v=>{const g=v.get(h.key);if(!g?.archiver_key){V({title:l("auth.msg.networkError"),variant:"destructive"});return}const A=`${location.origin}/archiver.php?gid=${h.gid}&token=${encodeURIComponent(h.token)}&or=${encodeURIComponent(g.archiver_key)}`;i(l("enh.archive"),A,"archive")}).catch(()=>{V({title:l("auth.msg.networkError"),variant:"destructive"})}).finally(()=>{m.disabled=!1}))}),_.appendChild(m),o.push(m)}};return d(),{bindCards:d,cleanup:()=>{document.removeEventListener("click",s,!0),r?.close(),r=null;for(const c of o)c.remove();o.length=0,n?.isConnected&&n.remove(),n=null}}}const Zt="gallery.enhancer",_s="settings",fs={quickFavorite:!0,betterPopups:!0,copyMagnet:!0,quickSingleTorrent:!1,japaneseTabTitle:!0,thumbHoverPreview:!0,hoverPreviewDelayMs:600,commentUrlLinks:!0,commentHideUsers:"",commentHideKeywords:"",alternativeRating:!0,jumpButtons:!0,openInNewTab:!1,improvedNavBar:!0,collectDawnReward:!0,keyboardNav:!0,mpvEnhancer:!0,galleryTagSearch:!0};function hs(e){return typeof e!="number"||!Number.isFinite(e)?fs.hoverPreviewDelayMs:Math.max(0,Math.min(5e3,Math.round(e)))}function te(e,t){return typeof e=="boolean"?e:t}function En(e,t){return typeof e=="string"?e:t}function lo(){const e=ot(Zt,_s,{}),t=fs;return{quickFavorite:te(e?.quickFavorite,t.quickFavorite),betterPopups:te(e?.betterPopups,t.betterPopups),copyMagnet:te(e?.copyMagnet,t.copyMagnet),quickSingleTorrent:te(e?.quickSingleTorrent,t.quickSingleTorrent),japaneseTabTitle:te(e?.japaneseTabTitle,t.japaneseTabTitle),thumbHoverPreview:te(e?.thumbHoverPreview,t.thumbHoverPreview),hoverPreviewDelayMs:hs(e?.hoverPreviewDelayMs),commentUrlLinks:te(e?.commentUrlLinks,t.commentUrlLinks),commentHideUsers:En(e?.commentHideUsers,t.commentHideUsers),commentHideKeywords:En(e?.commentHideKeywords,t.commentHideKeywords),alternativeRating:te(e?.alternativeRating,t.alternativeRating),jumpButtons:te(e?.jumpButtons,t.jumpButtons),openInNewTab:te(e?.openInNewTab,t.openInNewTab),improvedNavBar:te(e?.improvedNavBar,t.improvedNavBar),collectDawnReward:te(e?.collectDawnReward,t.collectDawnReward),keyboardNav:te(e?.keyboardNav,t.keyboardNav),mpvEnhancer:te(e?.mpvEnhancer,t.mpvEnhancer),galleryTagSearch:te(e?.galleryTagSearch,t.galleryTagSearch)}}function Cp(e){const t=lo(),n={quickFavorite:te(e.quickFavorite,t.quickFavorite),betterPopups:te(e.betterPopups,t.betterPopups),copyMagnet:te(e.copyMagnet,t.copyMagnet),quickSingleTorrent:te(e.quickSingleTorrent,t.quickSingleTorrent),japaneseTabTitle:te(e.japaneseTabTitle,t.japaneseTabTitle),thumbHoverPreview:te(e.thumbHoverPreview,t.thumbHoverPreview),hoverPreviewDelayMs:e.hoverPreviewDelayMs!==void 0?hs(e.hoverPreviewDelayMs):t.hoverPreviewDelayMs,commentUrlLinks:te(e.commentUrlLinks,t.commentUrlLinks),commentHideUsers:En(e.commentHideUsers,t.commentHideUsers),commentHideKeywords:En(e.commentHideKeywords,t.commentHideKeywords),alternativeRating:te(e.alternativeRating,t.alternativeRating),jumpButtons:te(e.jumpButtons,t.jumpButtons),openInNewTab:te(e.openInNewTab,t.openInNewTab),improvedNavBar:te(e.improvedNavBar,t.improvedNavBar),collectDawnReward:te(e.collectDawnReward,t.collectDawnReward),keyboardNav:te(e.keyboardNav,t.keyboardNav),mpvEnhancer:te(e.mpvEnhancer,t.mpvEnhancer),galleryTagSearch:te(e.galleryTagSearch,t.galleryTagSearch)};return Fe(Zt,_s,n),n}const $p="ehx-enh-jump",Ep="ehx-enh-light",gs="dawnDate",Ap="data-ehx-nav",en="ehx-kb-active",Tp='.gl1t a[href*="/g/"], .gl3c a[href*="/g/"], .gl3e a[href*="/g/"], .glname a[href*="/g/"], .glthumb a[href*="/g/"]',Np=".gl1t, table.itg.gltc tr, table.itg.glte tr, table.itg.gltm tr",Lp=`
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
`,Mp=`
.${en} {
  outline: 2px solid #3b82f6 !important;
  outline-offset: 2px !important;
}
`;function Rp(e){if(!(e instanceof HTMLElement))return!1;const t=e.tagName;return t==="INPUT"||t==="TEXTAREA"||t==="SELECT"||e.isContentEditable}function Ip(){return new Date().toISOString().slice(0,10)}function Dp(e){const t=e.id||"";if(t.startsWith("ta_"))return t.slice(3).replace(/_/g," ").trim()||null;const r=(e.getAttribute("href")||"").match(/\/tag\/([^?#]+)/i);if(r?.[1])try{return decodeURIComponent(r[1].replace(/\+/g," ")).trim()||null}catch{return r[1].replace(/\+/g," ").trim()||null}return e.textContent?.trim()||null}function ms(e){if(e==="next"){const n=document.querySelector("a#unext, a#dnext, .searchnav a#unext");if(n?.href)return n}else{const n=document.querySelector("a#uprev, a#dprev, .searchnav a#uprev");if(n?.href)return n}const t=document.querySelectorAll(".ptt, .ptb");for(const n of Array.from(t)){const r=Array.from(n.querySelectorAll("a[href]"));for(const o of r){const a=o.textContent?.trim()??"";if(e==="next"&&(a===">"||a==="Next >"||/^next/i.test(a))||e==="prev"&&(a==="<"||a==="< Prev"||/^prev/i.test(a)))return o}}return null}let Mt=null;function zp(e){const t=lo(),n=[];let r=!1;(e.page==="favorites"||e.page==="uconfig")&&as(document),t.quickFavorite&&e.page==="galleryDetail"&&n.push(mp());let o=null;if((t.betterPopups||t.copyMagnet||t.quickSingleTorrent)&&(e.page==="galleryDetail"||e.page==="galleryList"||e.page==="favorites")){const c=Sp(e.page,t);o=c.bindCards,n.push(c.cleanup)}if(t.thumbHoverPreview&&(e.page==="galleryList"||e.page==="favorites"||e.page==="galleryDetail")&&n.push(lp(t)),e.page==="galleryDetail"&&(t.commentUrlLinks||t.commentHideUsers.trim()||t.commentHideKeywords.trim()||t.alternativeRating)&&n.push(np(t)),t.mpvEnhancer&&e.page==="mpv"&&n.push(fp()),t.japaneseTabTitle&&(e.page==="galleryDetail"||e.page==="mpv")){const c=document.title,_=document.getElementById("gj")?.textContent?.trim();if(_)document.title=_;else{const f=He(location.href);f&&Cn([{gid:f.gid,token:f.token}]).then(h=>{if(r)return;const m=h.get(f.key)?.title_jpn?.trim();m&&(document.title=m)}).catch(()=>{})}n.push(()=>{document.title=c})}if(t.improvedNavBar){const c=document.getElementById("nb");if(c){const u=[],_=(h,m,x=!1)=>{const v=document.createElement("div");v.setAttribute(Ap,"1");const g=document.createElement("a");g.href=m,g.textContent=h,x&&(g.target="_blank",g.rel="noopener noreferrer"),v.appendChild(g),c.appendChild(v),u.push(v)},f=e.site==="exhentai"?"ehentai":"exhentai";_(l(f==="ehentai"?"enh.switchEH":"enh.switchEX"),Qu(location.href,f)),e.site==="exhentai"&&(c.querySelector('a[href*="forums.e-hentai.org"]')||_(l("enh.forums"),"https://forums.e-hentai.org/",!0),c.querySelector('a[href*="ehwiki.org"]')||_(l("enh.wiki"),"https://ehwiki.org/",!0)),n.push(()=>{for(const h of u)h.remove()})}}if(t.jumpButtons){we($p,Lp);const c=$e(),u=H({label:l("ap.top"),variant:"secondary",size:"sm",className:"ehx-enh-jump-btn",ariaLabel:l("ap.top"),onClick:()=>{window.scrollTo({top:0,behavior:"smooth"})}}),_=H({label:l("ap.bottom"),variant:"secondary",size:"sm",className:"ehx-enh-jump-btn",ariaLabel:l("ap.bottom"),onClick:()=>{const h=Math.max(document.documentElement.scrollHeight,document.body?.scrollHeight??0);window.scrollTo({top:h,behavior:"smooth"})}}),f=p("div",{className:"ehx-enh-jump"},[u,_]);c.appendChild(f),n.push(()=>f.remove())}const a=new Map,i=()=>{if(!t.openInNewTab)return;const c=Array.from(document.querySelectorAll(Tp));for(const u of c)a.has(u)||(a.set(u,{target:u.getAttribute("target"),rel:u.getAttribute("rel")}),u.setAttribute("target","_blank"),u.setAttribute("rel","noopener noreferrer"))};t.openInNewTab&&(i(),n.push(()=>{for(const[c,u]of a)u.target===null?c.removeAttribute("target"):c.setAttribute("target",u.target),u.rel===null?c.removeAttribute("rel"):c.setAttribute("rel",u.rel);a.clear()}));let s=()=>{};if(t.keyboardNav&&(e.page==="galleryList"||e.page==="favorites"||e.page==="galleryDetail")){const c=document.createElement("style");c.id=Ep,c.textContent=Mp,(document.head??document.documentElement).appendChild(c);let u=[],_=-1;const f=()=>Array.from(document.querySelectorAll(Np)).filter(v=>!!v.querySelector('a[href*="/g/"]'));s=()=>{u=f()},s();const h=()=>{for(const g of u)g.classList.remove(en);const v=document.querySelectorAll(`.${en}`);for(const g of Array.from(v))g.classList.remove(en)},m=v=>{if(u.length===0&&s(),u.length===0)return;h(),_=Math.max(0,Math.min(u.length-1,v));const g=u[_];g&&(g.classList.add(en),g.scrollIntoView({behavior:"smooth",block:"center"}))},x=v=>{if(!(v.ctrlKey||v.metaKey||v.altKey)&&!Rp(v.target)){if(e.page==="galleryList"||e.page==="favorites"){if(v.key==="j"||v.key==="J"){v.preventDefault(),m(_<0?0:_+1);return}if(v.key==="k"||v.key==="K"){v.preventDefault(),m(_<0?0:_-1);return}}if(v.key==="ArrowLeft"){const g=ms("prev");g?.href&&(v.preventDefault(),location.href=g.href)}else if(v.key==="ArrowRight"){const g=ms("next");g?.href&&(v.preventDefault(),location.href=g.href)}}};document.addEventListener("keydown",x),n.push(()=>{document.removeEventListener("keydown",x),h(),c.remove()})}if(t.galleryTagSearch&&e.page==="galleryDetail"){const c=document.getElementById("taglist");if(c){const u=_=>{if(!_.altKey||_.button!==0)return;const h=_.target?.closest("a");if(!h)return;const m=Dp(h);m&&(_.preventDefault(),_.stopImmediatePropagation(),location.href=`${location.origin}/?f_search=${encodeURIComponent(m)}`)};c.addEventListener("click",u,!0),n.push(()=>{c.removeEventListener("click",u,!0)})}}if(t.collectDawnReward){const c=Ip();ot(Zt,gs,"")!==c&&(Fe(Zt,gs,c),Ee({method:"GET",url:"https://e-hentai.org/news.php",priority:1}).then(_=>{r||_.status<200||_.status>=300||/eventpane|It is the dawn of a new day|Hath/i.test(_.text)&&V({title:l("enh.dawnCollected"),variant:"success"})}).catch(()=>{}))}const d=()=>{o?.(),i(),s()};return document.addEventListener("ehx:page-appended",d),n.push(()=>{document.removeEventListener("ehx:page-appended",d)}),()=>{r=!0;for(let c=n.length-1;c>=0;c--)try{n[c]?.()}catch{}}}const Op={id:Zt,name:()=>l("mod.gallery.enhancer.name"),description:()=>l("mod.gallery.enhancer.desc"),sites:["exhentai","ehentai"],pages:"any",defaultEnabled:!0,mount(e){Mt?.();const t=zp(e);Mt=t,e.onCleanup(()=>{t(),Mt===t&&(Mt=null)})},unmount(){Mt?.(),Mt=null}},Qe="search.tagSuggest",co="cache",bs="settings",Hp=1440*60*1e3,qp=150,xs={showChips:!0,cacheTtlDays:1};function vs(e){return typeof e!="number"||!Number.isFinite(e)?xs.cacheTtlDays:Math.max(1,Math.min(365,Math.round(e)))}function An(){const e=ot(Qe,bs,{});return{showChips:typeof e?.showChips=="boolean"?e.showChips:xs.showChips,cacheTtlDays:vs(e?.cacheTtlDays)}}function ys(e){const t=An(),n={showChips:typeof e.showChips=="boolean"?e.showChips:t.showChips,cacheTtlDays:e.cacheTtlDays!==void 0?vs(e.cacheTtlDays):t.cacheTtlDays};return Fe(Qe,bs,n),n}function uo(){return An().cacheTtlDays*Hp}let Tn=null;function Bp(e){let t=e;if(typeof t=="string")try{t=JSON.parse(t)}catch{return[]}if(!t||typeof t!="object"||!("tags"in t))return[];const n=t.tags;if(!n||typeof n!="object"||Array.isArray(n))return[];const r=[];for(const[o,a]of Object.entries(n)){if(!a||typeof a!="object")continue;const i=a;if(typeof i.tn!="string"||i.tn.length===0)continue;const s=typeof i.ns=="string"?i.ns:"",d={id:o,ns:s,tn:i.tn};typeof i.mid=="number"&&Number.isFinite(i.mid)&&(d.mid=i.mid),typeof i.mns=="string"&&i.mns.length>0&&(d.mns=i.mns),typeof i.mtn=="string"&&i.mtn.length>0&&(d.mtn=i.mtn),r.push(d)}return r}function po(e,t){if(Tn)return Tn;const n=ot(Qe,co,{}),r=new Map;if(n&&typeof n=="object")for(const[o,a]of Object.entries(n))a&&typeof a=="object"&&typeof a.ts=="number"&&Array.isArray(a.items)&&e-a.ts<t&&r.set(o,a);return ws(r),Tn=r,r}function ws(e){for(;e.size>qp;){const t=e.keys().next().value;if(t===void 0)break;e.delete(t)}}function Fp(e){const t={};for(const[n,r]of e.entries())t[n]=r;Fe(Qe,co,t)}function Up(){Tn=new Map,Fe(Qe,co,{})}function jp(){const e=Date.now(),t=uo(),n=po(e,t);let r=0;for(const o of n.values())e-o.ts<t&&(r+=1);return r}function Wp(e,t=uo()){const n=e.trim().toLowerCase();if(n.length<2)return!1;const r=Date.now(),a=po(r,t).get(n);return!!(a&&r-a.ts<t)}function Kp(e=be()){return e==="exhentai"?"https://exhentai.org/api.php":"https://api.e-hentai.org/api.php"}async function Vp(e,t){const n=e.trim().toLowerCase();if(n.length<2)return[];const r=t?.ttlMs??uo(),o=Date.now(),a=po(o,r);if(!t?.bypassCache){const c=a.get(n);if(c&&o-c.ts<r)return a.delete(n),a.set(n,c),[...c.items];c&&a.delete(n)}const i=Kp(t?.site),s=await Ee({method:"POST",url:i,headers:{"Content-Type":"application/json"},data:JSON.stringify({method:"tagsuggest",text:n}),kind:"api",priority:9});if(s.status<200||s.status>=300)throw new Error(`Tag suggest request failed with HTTP ${s.status}`);const d=Bp(s.text);return a.delete(n),a.set(n,{ts:o,items:d}),ws(a),Fp(a),d}const _o="bookmarks",ks=50;function fo(e){return e.trim().toLowerCase()}function ho(e){return e.trim().toLowerCase()}function tn(e,t){return`${fo(e)}:${ho(t)}`}function Nn(){const e=ot(Qe,_o,[]);if(!Array.isArray(e))return[];const t=new Set,n=[];for(const r of e){if(!r||typeof r!="object")continue;const o=r;if(typeof o.tn!="string"||o.tn.trim().length===0)continue;const a=typeof o.ns=="string"?fo(o.ns):"",i=ho(o.tn),s=tn(a,i);if(!t.has(s)&&(t.add(s),n.push({ns:a,tn:i,addedAt:typeof o.addedAt=="number"?o.addedAt:0}),n.length>=ks))break}return n}function Gp(e,t){const n=tn(e,t);return Nn().some(r=>tn(r.ns,r.tn)===n)}function Ps(e,t){const n=fo(e),r=ho(t);if(!r)return!1;const o=tn(n,r),a=Nn(),i=a.findIndex(d=>tn(d.ns,d.tn)===o);if(i>=0){const d=[...a.slice(0,i),...a.slice(i+1)];return Fe(Qe,_o,d),!1}const s=[{ns:n,tn:r,addedAt:Date.now()},...a].slice(0,ks);return Fe(Qe,_o,s),!0}function Yp(){const e=Nn().map(({ns:t,tn:n})=>({ns:t,tn:n}));return JSON.stringify(e,null,2)}const Xp={a:"artist",c:"character",co:"cosplayer",f:"female",g:"group",l:"language",m:"male",x:"mixed",mix:"mixed",o:"other",p:"parody",r:"reclass",t:"temp",mis:"temp"},Jp=new Set(["artist","character","cosplayer","female","group","language","male","mixed","other","parody","reclass","temp"]),Qp={tg:"tag",wk:"weak",tt:"title",ti:"title",up:"uploader",upd:"uploaduid",gd:"gid",cm:"comment",fv:"favnote",fav:"favnote"},Zp=new Set(["tag","weak","title","uploader","uploaduid","gid","comment","favnote"]);function e_(e){const t=e.toLowerCase(),n=Xp[t];return n||(Jp.has(t)?t:null)}function t_(e){const t=e.toLowerCase(),n=Qp[t];return n||(Zp.has(t)?t:null)}function Ss(e){const t=e.trim().toLowerCase();return t===""||t==="tag"||t==="weak"}function n_(e){return e===""?"-":e==="-"?"~":""}function r_(e){let t=e,n=!1;return t.endsWith("$")&&(n=!0,t=t.slice(0,-1)),t.startsWith('"')&&(t=t.slice(1)),t.endsWith('"')&&(t=t.slice(0,-1)),t.endsWith("$")&&(n=!0,t=t.slice(0,-1)),{term:t,exact:n}}function Cs(e){const t=[],n=e.length;let r=0;for(;r<n;){for(;r<n&&/\s/.test(e.charAt(r));)r+=1;if(r>=n)break;const o=r;let a=!1;for(;r<n;){const i=e.charAt(r);if(i==='"')a=!a,r+=1;else{if(!a&&/\s/.test(i))break;r+=1}}t.push({start:o,end:r})}return t}function $s(e){let t="",n=e;n.startsWith("-")?(t="-",n=n.slice(1)):n.startsWith("~")&&(t="~",n=n.slice(1));let r="",o=n.indexOf(":"),a=n.indexOf('"');if(o>0&&(a===-1||o<a)){const c=n.slice(0,o),u=t_(c);u&&(r=u,n=n.slice(o+1))}let i="";if(Ss(r)&&(o=n.indexOf(":"),a=n.indexOf('"'),o>0&&(a===-1||o<a))){const c=n.slice(0,o),u=e_(c);u&&(i=u,n=n.slice(o+1))}const{term:s,exact:d}=r_(n);return{raw:e,operator:t,qualifier:r,namespace:i,term:s,exact:d}}function go(e,t){const n=Math.max(0,Math.min(t,e.length)),o=Cs(e).find(d=>n>=d.start&&n<=d.end)??null;if(!o)return{start:n,end:n,raw:"",operator:"",qualifier:"",query:"",namespace:"",term:"",shouldAutocomplete:!0};const a=$s(e.slice(o.start,o.end)),i=Ss(a.qualifier),s=a.namespace?`${a.namespace}:${a.term}`:a.term;return{start:o.start,end:o.end,raw:a.raw,operator:a.operator,qualifier:a.qualifier,query:s,namespace:a.namespace,term:a.term,shouldAutocomplete:i}}function o_(e){return Cs(e).map(t=>$s(e.slice(t.start,t.end)))}function a_(e){const t=e.qualifier?`${e.qualifier}:`:"",n=e.namespace?`${e.namespace}:`:"",r=e.exact?"$":"",a=/\s/.test(e.term)?`"${e.term}${r}"`:`${e.term}${r}`;return`${e.operator}${t}${n}${a}`}function i_(e){return e.map(a_).filter(Boolean).join(" ")}function s_(e,t,n="",r=""){const o=r.trim(),a=e.trim(),i=t.trim(),s=o?`${o}:`:"",d=a?`${a}:`:"",c=i.includes(" ")?`"${i}$"`:`${i}$`;return`${n}${s}${d}${c}`}function l_(e,t,n,r){const o=Math.max(0,Math.min(t,e.length)),a=Math.max(o,Math.min(n,e.length)),i=e.slice(0,o),s=e.slice(a),d=i.length>0&&!/\s$/.test(i),c=s.length>0&&/^\s/.test(s),u=d?`${i} `:i,_=c?s:` ${s}`,f=`${u}${r}${_}`,h=u.length+r.length+1;return{value:f,cursor:Math.min(h,f.length)}}const c_=300,d_=150,Es=320,u_=180,Ln=4,nn=8,p_="ehx-tagsuggest",__=`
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
`;function f_(e){return at("svg",{width:14,height:14,viewBox:"0 0 24 24",fill:e?"currentColor":"none",stroke:"currentColor","stroke-width":2,"stroke-linecap":"round","stroke-linejoin":"round","aria-hidden":"true"},[at("polygon",{points:"12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"})])}function mo(e,t){e.classList.toggle("ehx-ts-star--saved",t);const n=l(t?"ts.unpin":"ts.pin");e.title=n,e.setAttribute("aria-label",n),e.setAttribute("aria-pressed",String(t)),e.textContent="",e.appendChild(f_(t))}function h_(e,t){const n=t.trim().toLowerCase();if(!n)return[document.createTextNode(e)];const r=e.toLowerCase().indexOf(n);if(r===-1)return[document.createTextNode(e)];const o=[];return r>0&&o.push(document.createTextNode(e.slice(0,r))),o.push(p("mark",{className:"ehx-ts-match"},[e.slice(r,r+n.length)])),r+n.length<e.length&&o.push(document.createTextNode(e.slice(r+n.length))),o}function Mn(e,t,n){n===null?e.removeAttribute(t):e.setAttribute(t,n)}let Ze=null,Rn=null;function g_(){Rn?.()}function m_(e,t){_t({mode:"adopted"}),we(p_,__);const n=$e(),r=p("div",{className:"ehx-ts-menu",hidden:!0});r.setAttribute("role","listbox"),n.appendChild(r);const o=zt([],{theme:"dark",className:"ehx-ts-chips"});o.hidden=!0,(e.parentElement&&e.parentElement.tagName==="DIV"&&e.parentElement.parentElement?e.parentElement:e).insertAdjacentElement("afterend",o);const i=e.getAttribute("autocomplete"),s=e.getAttribute("role"),d=e.getAttribute("aria-autocomplete"),c=e.getAttribute("aria-expanded");e.setAttribute("autocomplete","off"),e.setAttribute("role","combobox"),e.setAttribute("aria-autocomplete","list"),e.setAttribute("aria-expanded","false");let u=!1,_=!1,f="bookmarks",h=[],m=-1,x=null,v="",g=null,A=null,k=null,T=0;function I(){g!==null&&(window.clearTimeout(g),g=null)}function R(){A!==null&&(window.clearTimeout(A),A=null)}function N(){k!==null&&(window.clearTimeout(k),k=null)}function F(w){const E=i_(w);_=!0;try{e.value=E,e.dispatchEvent(new Event("input",{bubbles:!0}))}finally{_=!1}O()}function O(){if(!An().showChips){o.hidden=!0,o.textContent="";return}const w=o_(e.value);if(w.length===0){o.hidden=!0,o.textContent="";return}o.textContent="",o.hidden=!1,w.forEach((E,W)=>{const ne=`${E.operator}${E.qualifier?`${E.qualifier}:`:""}${E.namespace?`${E.namespace}:`:""}`,Y=E.term||E.raw,J=E.operator==="-"?"destructive":E.operator==="~"?"warning":"secondary",_e=E.operator===""&&E.namespace?`ehx-ts-chip--${E.namespace}`:void 0,Me=()=>{const me=w.filter((rt,Ce)=>Ce!==W);F(me)},Se=sd({prefix:E.term?ne:void 0,label:Y,variant:J,title:l("ts.chipHint"),className:_e,onClick:me=>{me.preventDefault();const rt=w.map((Ce,Do)=>Do===W?{...Ce,operator:n_(Ce.operator)}:Ce);F(rt)},onRemove:me=>{me.preventDefault(),Me()}});Se.addEventListener("auxclick",me=>{me.button===1&&(me.preventDefault(),Me())}),Se.addEventListener("mousedown",me=>{me.button===1&&me.preventDefault()}),o.appendChild(Se)})}Rn=O;function X(){const w=e.getBoundingClientRect(),E=window.innerWidth,W=window.innerHeight,ne=Math.min(Math.max(w.width,280),Math.min(520,E-nn*2)),Y=Math.max(nn,Math.min(w.left,E-ne-nn)),J=Math.max(0,W-w.bottom-Ln-nn),_e=Math.max(0,w.top-Ln-nn),Me=J<u_&&_e>J;if(r.style.left=`${Math.round(Y)}px`,r.style.width=`${Math.round(ne)}px`,Me){const Se=Math.max(80,Math.min(Es,_e));r.style.maxHeight=`${Math.round(Se)}px`,r.style.top="",r.style.bottom=`${Math.round(W-w.top+Ln)}px`}else{const Se=Math.max(80,Math.min(Es,J));r.style.maxHeight=`${Math.round(Se)}px`,r.style.bottom="",r.style.top=`${Math.round(w.bottom+Ln)}px`}}function j(){const w=u;u=!0,r.hidden=!1,e.setAttribute("aria-expanded","true"),w||Nr("tag-suggest"),X()}function M(){R(),u=!1,m=-1,r.hidden=!0,e.setAttribute("aria-expanded","false")}const ee=Tr("tag-suggest",M);function ae(w){const E=e.selectionStart??e.value.length,W=x??go(e.value,E),ne=w.mtn?w.mns??w.ns:w.ns,Y=w.mtn??w.tn,J=s_(ne,Y,W.operator,W.qualifier),_e=l_(e.value,W.start,W.end,J);_=!0;try{e.value=_e.value,e.focus(),e.setSelectionRange(_e.cursor,_e.cursor),e.dispatchEvent(new Event("input",{bubbles:!0}))}finally{_=!1}O(),M()}function U(w,E=!1){R();const W=++T;v=w,!E&&Wp(w)||(A=window.setTimeout(()=>{A=null,W===T&&document.activeElement===e&&(f="loading",h=[],m=-1,G())},d_)),Vp(w,{site:t.site,bypassCache:E}).then(Y=>{R(),W===T&&document.activeElement===e&&(Y.length===0?(f="empty",h=[],m=-1):(f="suggestions",h=Y.map(J=>({ns:J.ns,tn:J.tn,mns:J.mns,mtn:J.mtn})),m=0),G())}).catch(()=>{R(),W===T&&document.activeElement===e&&(f="error",h=[],m=-1,G())})}function G(){const w=r.scrollTop;if(r.textContent="",f==="loading"){r.appendChild(p("div",{className:"ehx-ts-empty"},[l("ts.loading")])),j();return}if(f==="empty"){r.appendChild(p("div",{className:"ehx-ts-empty"},[l("ts.empty")])),j();return}if(f==="error"){const Y=p("button",{type:"button",className:"ehx-ts-retry",onClick:J=>{J.preventDefault(),J.stopPropagation(),e.focus(),v.trim().length>=2&&U(v,!0)}},[l("common.retry")]);r.appendChild(p("div",{className:"ehx-ts-error"},[p("span",{},[l("ts.error")]),Y])),j();return}if(h.length===0){M();return}const E=l(f==="bookmarks"?"ts.bookmarks":"ts.tags");r.appendChild(p("div",{className:"ehx-ts-header"},[p("span",{},[E]),p("span",{},[String(h.length)])]));const W=p("div",{className:"ehx-ts-list"}),ne=f==="suggestions"?x?.term??"":"";h.forEach((Y,J)=>{const _e=Gp(Y.ns,Y.tn),Me=Y.ns?`ehx-ts-badge ehx-ts-badge--${Y.ns}`:"ehx-ts-badge",Se=p("button",{type:"button",className:"ehx-ts-star",onClick:Ce=>{Ce.preventDefault(),Ce.stopPropagation();const Do=Ps(Y.ns,Y.tn);f==="bookmarks"?K():mo(Se,Do),e.focus()}});mo(Se,_e);const me=Y.mtn?`→ ${Y.mns?`${Y.mns}:`:""}${Y.mtn}`:null,rt=p("div",{className:J===m?"ehx-ts-row ehx-ts-row--active":"ehx-ts-row",onMouseenter:()=>{m!==J&&(m=J,le())},onClick:Ce=>{Ce.preventDefault(),ae(Y)}},[Y.ns?p("span",{className:Me},[Y.ns]):null,p("div",{className:"ehx-ts-main"},[p("span",{className:"ehx-ts-name"},h_(Y.tn,ne)),me?p("span",{className:"ehx-ts-alias"},[me]):null]),Se]);rt.setAttribute("role","option"),rt.setAttribute("aria-selected",String(J===m)),W.appendChild(rt)}),r.appendChild(W),j(),r.scrollTop=w}function le(){r.querySelectorAll(".ehx-ts-row").forEach((E,W)=>{const ne=W===m;E.classList.toggle("ehx-ts-row--active",ne),E.setAttribute("aria-selected",String(ne)),ne&&E instanceof HTMLElement&&E.scrollIntoView({block:"nearest"})})}function K(){R();const w=Nn();if(w.length===0){h=[],M();return}f="bookmarks",h=w.map(E=>({ns:E.ns,tn:E.tn})),m=-1,G()}function re(){I(),R();const w=e.selectionStart??e.value.length,E=go(e.value,w);if(x=E,!E.shouldAutocomplete){T+=1,h=[],M();return}if(E.query.trim().length===0){T+=1,K();return}if(E.query.trim().length<2){T+=1,h=[],M();return}const W=E.query;g=window.setTimeout(()=>{g=null,U(W)},c_)}function de(){const w=e.selectionStart??e.value.length;if(x=go(e.value,w),!x.shouldAutocomplete){M();return}x.query.trim().length===0?K():x.query.trim().length>=2&&re()}function fe(){O(),!_&&re()}function P(){O()}function B(){N(),k=window.setTimeout(()=>{k=null,O()},0)}function $(){M()}function y(w){w.preventDefault()}function S(w){if(u){if(w.key==="Escape"){w.preventDefault(),M();return}if(h.length!==0){if(w.altKey&&!w.ctrlKey&&!w.metaKey&&(w.key.toLowerCase()==="b"||w.code==="KeyB")&&m>=0){const E=h[m];if(E){w.preventDefault();const W=Ps(E.ns,E.tn),ne=E.ns?`${E.ns}:${E.tn}`:E.tn;if(f==="bookmarks")K();else{const J=r.querySelectorAll(".ehx-ts-row")[m]?.querySelector(".ehx-ts-star");J&&mo(J,W)}V({title:l(W?"ts.pin":"ts.unpin"),description:ne,variant:W?"success":"default",duration:2200})}return}if(w.key==="ArrowDown"){w.preventDefault(),m=(m+1)%h.length,le();return}if(w.key==="ArrowUp"){w.preventDefault(),m=m<=0?h.length-1:m-1,le();return}if(w.key==="Tab"&&!w.shiftKey){const E=h[m>=0?m:0];E&&(w.preventDefault(),ae(E));return}if(w.key==="Enter"&&m>=0){const E=h[m];E&&(w.preventDefault(),ae(E))}}}}function L(w){if(!u)return;const E=w.composedPath();E.includes(e)||E.includes(r)||M()}function z(){u&&X()}const q=Bt(()=>{u&&G(),O()});return r.addEventListener("mousedown",y),e.addEventListener("focus",de),e.addEventListener("input",fe),e.addEventListener("change",P),e.addEventListener("paste",B),e.addEventListener("blur",$),e.addEventListener("keydown",S),document.addEventListener("mousedown",L,!0),window.addEventListener("resize",z,{passive:!0}),window.addEventListener("scroll",z,{passive:!0,capture:!0}),O(),()=>{I(),R(),N(),T+=1,q(),ee(),Rn===O&&(Rn=null),r.removeEventListener("mousedown",y),e.removeEventListener("focus",de),e.removeEventListener("input",fe),e.removeEventListener("change",P),e.removeEventListener("paste",B),e.removeEventListener("blur",$),e.removeEventListener("keydown",S),document.removeEventListener("mousedown",L,!0),window.removeEventListener("resize",z),window.removeEventListener("scroll",z,!0),Mn(e,"autocomplete",i),Mn(e,"role",s),Mn(e,"aria-autocomplete",d),Mn(e,"aria-expanded",c),r.remove(),o.remove()}}const b_={id:Qe,name:()=>l("mod.search.tagSuggest.name"),description:()=>l("mod.search.tagSuggest.desc"),sites:["exhentai","ehentai"],pages:["galleryList","favorites"],defaultEnabled:!0,mount(e){Ze&&(Ze(),Ze=null);const t=document.querySelector('input[name="f_search"]');if(!t)return;const n=m_(t,e);Ze=n,e.onCleanup(()=>{Ze===n&&(Ze=null),n()})},unmount(){Ze&&(Ze(),Ze=null)}},rn="gallery.tracker",As=["visited","hidden","downloaded"],x_=/^(\d+)\.([a-f0-9]+)$/i,bo=/\/(?:g|mpv)\/(\d+)\/([a-f0-9]+)/gi,Ts=/(\d+)\.([a-f0-9]+)(?::(\d+))?/gi,In={};let Ns=!1;function v_(){Ns||(Ns=!0,ll((e,t)=>{const n=`mod.${rn}.`;if(!e.startsWith(n))return;const r=e.slice(n.length);As.includes(r)&&(In[r]=xo(t))}))}function Ls(e){const t=e.trim(),n=x_.exec(t);if(!n||!n[1]||!n[2])return null;const r=Number.parseInt(n[1],10);if(!Number.isFinite(r)||r<=0)return null;const o=n[2].toLowerCase();return{gid:r,token:o,key:`${r}.${o}`}}function et(e){return Ls(e)?.key??null}function y_(e){if(typeof e=="number")return!Number.isFinite(e)||e<0?null:{ts:Math.floor(e)};if(!e||typeof e!="object"||Array.isArray(e))return null;const t=e,r={ts:typeof t.ts=="number"&&Number.isFinite(t.ts)&&t.ts>=0?Math.floor(t.ts):0};return typeof t.lastPage=="number"&&Number.isFinite(t.lastPage)&&t.lastPage>0&&(r.lastPage=Math.floor(t.lastPage)),typeof t.totalPages=="number"&&Number.isFinite(t.totalPages)&&t.totalPages>0&&(r.totalPages=Math.floor(t.totalPages)),r}function xo(e){const t={};if(!e||typeof e!="object"||Array.isArray(e))return t;for(const[n,r]of Object.entries(e)){const o=et(n);if(!o)continue;const a=y_(r);a&&(t[o]=a)}return t}function ve(e){v_();const t=In[e];if(t)return t;const n=ot(rn,e,{}),r=xo(n);return In[e]=r,r}function ct(e,t){In[e]=t,Fe(rn,e,t)}function vo(e,t){const n=et(e);if(!n)return null;const r=ve("visited"),o=r[n],a={ts:Date.now()},i=o?.lastPage,s=o?.totalPages;return typeof i=="number"&&Number.isFinite(i)&&i>0&&(a.lastPage=Math.floor(i)),typeof s=="number"&&Number.isFinite(s)&&s>0&&(a.totalPages=Math.floor(s)),r[n]=a,ct("visited",r),{...a}}function Ms(e){const t=et(e);return t?t in ve("visited"):!1}function w_(e){const t=et(e);if(!t)return null;const n=ve("visited")[t];return n?{...n}:null}function k_(e){const t=et(e);if(!t)return!1;const n=ve("hidden");return t in n?(delete n[t],ct("hidden",n),!1):(n[t]={ts:Date.now()},ct("hidden",n),!0)}function yo(e){const t=et(e);return t?t in ve("hidden"):!1}function Rs(e){const t=et(e);if(!t)return null;const n=ve("downloaded"),r={ts:Date.now()};return n[t]=r,ct("downloaded",n),{...r}}function P_(e){const t=et(e);return t?t in ve("downloaded"):!1}function S_(e,t){const n=et(t);if(!n)return!1;const r=ve(e);return n in r?(delete r[n],ct(e,r),!0):!1}function dt(e){return Object.keys(ve(e)).length}function Is(e){const t=ve(e);return Object.entries(t).map(([n,r])=>({key:n,record:{...r}})).sort((n,r)=>r.record.ts-n.record.ts||n.key.localeCompare(r.key))}function C_(e){ct(e,{})}function Ds(e,t){if(!Number.isFinite(e)||e<=0)return"";const n=Math.max(0,Date.now()-e),r=Math.floor(n/1e3);if(r<60)return t==="ru"?"только что":"just now";const o=Math.floor(r/60);if(o<60)return t==="ru"?`${o}м назад`:`${o}m ago`;const a=Math.floor(o/60);if(a<24)return t==="ru"?`${a}ч назад`:`${a}h ago`;const i=Math.floor(a/24);if(i<30)return t==="ru"?`${i}д назад`:`${i}d ago`;const s=Math.floor(i/30);if(s<12)return t==="ru"?`${s}мес назад`:`${s}mo ago`;const d=Math.floor(i/365);return t==="ru"?`${d}г назад`:`${d}y ago`}function $_(e){return Is(e).map(({key:t,record:n})=>`${t}:${n.ts};`).join("")}function E_(e,t){if(typeof t!="string"||!t.trim())return 0;const n=ve(e),r=Date.now();let o=0,a=!1;const i=(u,_,f)=>{const h=Number.parseInt(u,10);if(!Number.isFinite(h)||h<=0)return;const m=`${h}.${_.toLowerCase()}`,x=typeof f=="number"&&Number.isFinite(f)&&f>0?Math.floor(f):r,v=n[m];v?x>v.ts&&f!==void 0&&(v.ts=x,a=!0):(n[m]={ts:x},o+=1,a=!0)};bo.lastIndex=0;let s;for(;(s=bo.exec(t))!==null;)s[1]&&s[2]&&i(s[1],s[2]);const d=t.replace(bo," ");Ts.lastIndex=0;let c;for(;(c=Ts.exec(d))!==null;){const u=c[1],_=c[2],f=c[3];if(!u||!_)continue;const h=f?Number.parseInt(f,10):void 0;i(u,_,h)}return a&&ct(e,n),o}function A_(){return JSON.stringify({version:1,visited:ve("visited"),hidden:ve("hidden"),downloaded:ve("downloaded")},null,2)}function zs(e){const t={visited:0,hidden:0,downloaded:0};if(typeof e!="string"||!e.trim())return t;let n;try{n=JSON.parse(e)}catch{return t}if(!n||typeof n!="object"||Array.isArray(n))return t;const r=n;for(const o of As){const a=xo(r[o]),i=Object.entries(a);if(i.length===0)continue;const s=ve(o);let d=!1;for(const[c,u]of i){const _=s[c];if(!_)s[c]=u,t[o]+=1,d=!0;else{let f=!1;u.ts>_.ts&&(_.ts=u.ts,f=!0),u.lastPage!==void 0&&(_.lastPage===void 0||u.lastPage>_.lastPage)&&(_.lastPage=u.lastPage,f=!0),u.totalPages!==void 0&&_.totalPages===void 0&&(_.totalPages=u.totalPages,f=!0),f&&(d=!0)}}d&&ct(o,s)}return t}const Os="settings",qe={softHide:!0,hideVisited:!1,showHidden:!1,filtersEnabled:!0,minPages:0,minRating:0,titleRegex:"",uploaderRegex:"",tagRegex:"",tagPreviewOnHover:!0,showRelativeTime:!0};function Hs(e){const t=e&&typeof e=="object"?e:{},n=typeof t.minPages=="number"&&Number.isFinite(t.minPages)?Math.max(0,Math.floor(t.minPages)):qe.minPages,r=typeof t.minRating=="number"&&Number.isFinite(t.minRating)?Math.max(0,Math.min(5,t.minRating)):qe.minRating;return{softHide:typeof t.softHide=="boolean"?t.softHide:qe.softHide,hideVisited:typeof t.hideVisited=="boolean"?t.hideVisited:qe.hideVisited,showHidden:typeof t.showHidden=="boolean"?t.showHidden:qe.showHidden,filtersEnabled:typeof t.filtersEnabled=="boolean"?t.filtersEnabled:qe.filtersEnabled,minPages:n,minRating:r,titleRegex:typeof t.titleRegex=="string"?t.titleRegex:qe.titleRegex,uploaderRegex:typeof t.uploaderRegex=="string"?t.uploaderRegex:qe.uploaderRegex,tagRegex:typeof t.tagRegex=="string"?t.tagRegex:qe.tagRegex,tagPreviewOnHover:typeof t.tagPreviewOnHover=="boolean"?t.tagPreviewOnHover:qe.tagPreviewOnHover,showRelativeTime:typeof t.showRelativeTime=="boolean"?t.showRelativeTime:qe.showRelativeTime}}function Ne(){const e=ot(rn,Os,{});return Hs(e)}function Le(e){const t=Hs({...Ne(),...e});return Fe(rn,Os,t),t}function T_(e){if(typeof e!="string"||!e)return[];const t=[];for(const n of e.split(/\r?\n/)){const r=n.trim();if(!(!r||r.startsWith("#")))try{t.push(new RegExp(r,"i"))}catch{}}return t}const Dn=new Map,N_=32;function wo(e){if(!e)return[];const t=Dn.get(e);if(t)return t;const n=T_(e);return Dn.size>=N_&&Dn.clear(),Dn.set(e,n),n}function L_(e,t){if(e.isHidden&&!t.showHidden)return"hidden";if(e.isVisited&&t.hideVisited)return"visited";if(!t.filtersEnabled)return null;if(t.minPages>0&&e.pages>0&&e.pages<t.minPages)return"pages";if(t.minRating>0&&e.rating!==null&&e.rating<t.minRating)return"rating";if(wo(t.titleRegex).some(a=>a.test(e.title)))return"title";if(wo(t.uploaderRegex).some(a=>a.test(e.uploader)))return"uploader";const o=wo(t.tagRegex);return o.length>0&&e.tags.some(a=>o.some(i=>i.test(a)))?"tag":null}const M_="ehx-tracker-history",ko=25,R_=3e3,I_=`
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
`,zn={visited:()=>l("tracker.visited"),hidden:()=>l("tracker.hidden"),downloaded:()=>l("tracker.downloaded")};function Po(){window.dispatchEvent(new CustomEvent("ehx:tracker-changed"))}function qs(e,t){const n=[],r=Ds(e.ts,yr());return r&&n.push(r),e.lastPage!==void 0&&n.push(e.totalPages!==void 0?`${e.lastPage}/${e.totalPages}`:`p.${e.lastPage}`),t&&(t.category&&n.push(t.category),t.filecount&&n.push(`${t.filecount}p`),t.rating&&n.push(`${t.rating}`),t.uploader&&n.push(t.uploader)),n.join(" | ")}let Rt=null;function Bs(e="visited"){_t({mode:"adopted"}),we(M_,I_),Rt?.isOpen()&&Rt.close();const t={visited:0,hidden:0,downloaded:0},n={visited:0,hidden:0,downloaded:0},r={},o={};let a=null;const i=()=>{for(const u of["visited","hidden","downloaded"]){const _=r[u];_!==void 0&&(window.clearTimeout(_),delete r[u])}},s=()=>{if(!a)return;const u=a.querySelectorAll('[role="tab"]');["visited","hidden","downloaded"].forEach((f,h)=>{const m=u[h];m&&(m.textContent=`${zn[f]()} (${dt(f)})`)})},d=u=>{const _=p("div",{className:"ehx-trh-panel"}),f=p("span",{className:"ehx-trh-count"}),h=p("div",{className:"ehx-trh-list"}),m=p("div",{className:"ehx-trh-pager"}),x=ft({rows:4,placeholder:"gid.token:ts; | /g/12345/abcdef/ | JSON"}),v=p("div",{className:"ehx-trh-import-box",hidden:!0},[x,p("div",{className:"ehx-trh-import-actions"},[H({label:l("common.close"),variant:"ghost",size:"sm",onClick:()=>{v.hidden=!0}}),H({label:l("tracker.import"),size:"sm",onClick:()=>{const I=x.value.trim();if(!I)return;let R=0;if(I.startsWith("{")){const N=zs(I);R=N.visited+N.hidden+N.downloaded}else R=E_(u,I);V({title:`${l("tracker.imported")}: ${R}`,variant:R>0?"success":"warning"}),x.value="",v.hidden=!0,s(),T(),Po()}})])]);let g=!1;const A=H({label:l("tracker.clear"),variant:"outline",size:"sm",onClick:()=>{if(!g){g=!0,A.textContent=`${l("tracker.clear")}?`,A.classList.add("ehx-ui-btn--destructive"),A.classList.remove("ehx-ui-btn--outline");const R=r[u];R!==void 0&&window.clearTimeout(R),r[u]=window.setTimeout(()=>{g=!1,delete r[u],A.textContent=l("tracker.clear"),A.classList.remove("ehx-ui-btn--destructive"),A.classList.add("ehx-ui-btn--outline")},R_);return}const I=r[u];I!==void 0&&(window.clearTimeout(I),delete r[u]),g=!1,A.textContent=l("tracker.clear"),A.classList.remove("ehx-ui-btn--destructive"),A.classList.add("ehx-ui-btn--outline"),C_(u),t[u]=0,V({title:l("tracker.cleared"),variant:"success"}),s(),T(),Po()}}),k=p("div",{className:"ehx-trh-toolbar"},[H({label:l("tracker.export"),variant:"outline",size:"sm",onClick:()=>{const I=$_(u);pt(I)?V({title:l("common.copied"),variant:"success"}):(x.value=I,v.hidden=!1,x.focus(),x.select())}}),H({label:l("tracker.import"),variant:"outline",size:"sm",onClick:()=>{v.hidden=!v.hidden,v.hidden||x.focus()}}),A,f]),T=()=>{const I=++n[u],R=Is(u),N=R.length,F=Math.max(1,Math.ceil(N/ko));t[u]>=F&&(t[u]=F-1);const O=t[u];if(f.textContent=String(N),h.replaceChildren(),m.replaceChildren(),N===0){h.appendChild(Kc({title:l("tracker.emptyTitle"),description:l("tracker.noRecords")}));return}const X=R.slice(O*ko,(O+1)*ko),j=new Map,M=[];for(const{key:ee,record:ae}of X){const U=Ls(ee);if(!U)continue;const G=rs(U.gid,U.token),le=p("img",{className:"ehx-trh-thumb",alt:"",loading:"lazy"});G?.thumb&&(le.src=G.thumb);const K=p("a",{className:"ehx-trh-title",href:`${location.origin}/g/${U.gid}/${U.token}/`,target:"_blank",rel:"noopener noreferrer",textContent:G?.title||ee});G?.title_jpn&&(K.title=G.title_jpn);const re=p("div",{className:"ehx-trh-meta",textContent:qs(ae,G)}),de=H({label:l("tracker.delete"),variant:"ghost",size:"sm",onClick:()=>{S_(u,ee),s(),T(),Po()}}),fe=p("div",{className:"ehx-trh-row"},[le,p("div",{className:"ehx-trh-info"},[K,re]),de]);h.appendChild(fe),j.set(ee,{thumb:le,title:K,meta:re,record:ae}),G||M.push({gid:U.gid,token:U.token})}F>1&&m.append(H({label:l("ap.prev"),variant:"outline",size:"sm",disabled:O===0,onClick:()=>{t[u]=Math.max(0,O-1),T()}}),p("span",{textContent:`${O+1} / ${F}`}),H({label:l("ap.next"),variant:"outline",size:"sm",disabled:O>=F-1,onClick:()=>{t[u]=Math.min(F-1,O+1),T()}})),M.length>0&&Cn(M).then(ee=>{if(I===n[u]&&Rt?.isOpen())for(const[ae,U]of ee){const G=j.get(ae);G&&(U.thumb&&(G.thumb.src=U.thumb),U.title&&(G.title.textContent=U.title),U.title_jpn&&(G.title.title=U.title_jpn),G.meta.textContent=qs(G.record,U))}}).catch(()=>{})};return o[u]=T,_.append(k,v,h,m),T(),_};a=Da({value:e,ariaLabel:l("tracker.history"),items:[{value:"visited",label:`${zn.visited()} (${dt("visited")})`,content:()=>d("visited")},{value:"hidden",label:`${zn.hidden()} (${dt("hidden")})`,content:()=>d("hidden")},{value:"downloaded",label:`${zn.downloaded()} (${dt("downloaded")})`,content:()=>d("downloaded")}],onChange:u=>{o[u]?.()}});const c=Ht({title:l("tracker.history"),size:"lg",content:[a],onClose:()=>{i(),Rt===c&&(Rt=null)}});Rt=c,c.open()}const D_="ehx-tracker-kit",Fs="ehx-tracker-page-styles",z_=180,O_=450,H_=5,q_=1800,On=12,B_=`
.__P__-tr-bar {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 8px;
  margin: 8px auto;
  padding: 6px 10px;
  max-width: 1200px;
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
`,F_=`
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
  box-shadow: inset 3px 0 0 #3b82f6;
}

.ehx-tr-down {
  box-shadow: inset 3px 0 0 #22c55e;
}

.ehx-tr-visited.ehx-tr-down {
  box-shadow: inset 3px 0 0 #22c55e;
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
  border: 1px solid rgba(255, 255, 255, 0.18);
  background: rgba(24, 24, 27, 0.86);
  color: #e4e4e7;
}

.ehx-tr-badge[hidden] {
  display: none;
}

.ehx-tr-badge--visited {
  border-color: rgba(59, 130, 246, 0.45);
  background: rgba(59, 130, 246, 0.2);
  color: #93c5fd;
}

.ehx-tr-badge--down {
  border-color: rgba(34, 197, 94, 0.45);
  background: rgba(34, 197, 94, 0.2);
  color: #86efac;
}

.ehx-tr-hide-btn {
  padding: 2px 6px;
  border-radius: 3px;
  border: 1px solid rgba(255, 255, 255, 0.22);
  background: rgba(39, 39, 42, 0.9);
  color: #d4d4d8;
  font-family: inherit;
  font-size: 10px;
  line-height: 1;
  cursor: pointer;
}

.ehx-tr-hide-btn:hover {
  background: rgba(82, 82, 91, 0.95);
  color: #ffffff;
}
`,U_=/(\d+)\s*pages?/i;function So(e){const t=He(e);if(t)return t.key;try{const n=new URL(e,location.origin),r=n.searchParams.get("gid"),o=n.searchParams.get("t")??n.searchParams.get("token");if(r&&o){const a=Number.parseInt(r,10);if(Number.isFinite(a)&&a>0&&/^[a-f0-9]+$/i.test(o))return`${a}.${o.toLowerCase()}`}}catch{}return null}function Co(e=document){const t=[],n=e.querySelectorAll(".itg");for(const r of n)if(r.matches("div.itg.gld"))for(const o of r.querySelectorAll(":scope > div.gl1t"))t.push(o);else if(r.matches("table.itg.gltm")||r.matches("table.itg.gltc")||r.matches("table.itg.glte"))for(const o of r.querySelectorAll("tr"))o.querySelector("th")||t.push(o);return t}function Hn(e){return e.querySelector('.glname a[href*="/g/"]')??e.querySelector('.gl3m a[href*="/g/"]')??e.querySelector('.gl3e a[href*="/g/"]')??e.querySelector('a[href*="/g/"]')}function j_(e,t){return e.querySelector(".gl4t")??e.querySelector(".gl5t")??e.querySelector(".glname")??e.querySelector(".gl3m")??e.querySelector(".gl3e > div")??e.querySelector(".gl2e")??t.parentElement??e}function W_(e,t){const r=(e.querySelector(".glink")?.textContent??Hn(e)?.textContent??"").trim(),a=(e.querySelector('.gl4m a, .gl5c a, .gl4c a, .gl3e a[href*="/uploader/"], a[href*="/uploader/"]')?.textContent??"").trim(),i=[],s=e.querySelectorAll(".gt, .gtl, .gtw");for(const f of s){const h=f.getAttribute("title");h&&h.includes(":")?i.push(h.trim()):f.textContent&&i.push(f.textContent.trim())}let d=0;const c=e.querySelectorAll(".gl3t, .gl5t, .gl4c, .gl5e, .gl3e, .gl4m, td");for(const f of c){const h=U_.exec(f.textContent??"");if(h&&h[1]){const m=Number.parseInt(h[1],10);if(Number.isFinite(m)&&m>0){d=m;break}}}const u=e.querySelector(".ir"),_=u?ns(u.style.backgroundPosition||""):null;return{key:t,title:r,uploader:a,tags:i,pages:d,rating:_,isVisited:Ms(t),isHidden:yo(t)}}function K_(e){const t=new Map;for(const n of e){const r=n.indexOf(":"),o=r>=0?n.slice(0,r):"misc",a=r>=0?n.slice(r+1):n;let i=t.get(o);i||(i=[],t.set(o,i)),i.push(a)}return Array.from(t.entries())}let tt=null,$o=null;function We(){$o?.()}function V_(){_t({mode:"adopted"}),we(D_,B_);let e=document.getElementById(Fs);e||(e=p("style",{id:Fs,textContent:F_}),(document.head??document.documentElement).appendChild(e));const t=document.querySelector(".itg"),n=p("strong",{textContent:String(dt("visited"))}),r=p("strong",{textContent:String(dt("hidden"))}),o=p("strong",{textContent:"0"});let a=0,i=!1,s=null,d=null,c=null,u=null,_=0,f=0,h=0;const m=new Set,x=H({label:"",size:"sm",variant:"outline",onClick:()=>{const P=Ne();Le({hideVisited:!P.hideVisited}),O()}}),v=H({label:"",size:"sm",variant:"outline",onClick:()=>{const P=Ne();Le({showHidden:!P.showHidden}),O()}}),g=H({label:"",size:"sm",variant:"outline",onClick:()=>{const P=Ne();Le({filtersEnabled:!P.filtersEnabled}),O()}}),A=H({label:l("tracker.history"),size:"sm",variant:"outline",onClick:()=>Bs("visited")}),k=H({label:l("tracker.batchOpen"),size:"sm",variant:"secondary",onClick:()=>X()}),T=zt([p("div",{className:"ehx-tr-stats"},[p("span",{className:"ehx-tr-stat"},[`${l("tracker.visited")}: `,n]),p("span",{className:"ehx-tr-stat"},[`${l("tracker.hidden")}: `,r]),p("span",{className:"ehx-tr-stat"},[`${l("tracker.hiddenCount")}: `,o])]),p("div",{className:"ehx-tr-actions"},[x,v,g,A,k])],{theme:"dark",className:"ehx-tr-bar"});t&&t.insertAdjacentElement("beforebegin",T);const I=p("div",{className:"ehx-tr-preview",hidden:!0});$e().appendChild(I);const R=P=>{n.textContent=String(dt("visited")),r.textContent=String(dt("hidden")),o.textContent=String(a),x.textContent=P.hideVisited?l("tracker.showVisited"):l("tracker.hideVisited"),v.textContent=P.showHidden?l("tracker.hideHidden"):l("tracker.showHidden"),g.textContent=P.filtersEnabled?l("tracker.filtersOn"):l("tracker.filtersOff")},N=(P,B)=>{const $=Hn(P);if(!$)return!1;const y=He($.href);if(!y)return!1;const S=y.key;P.dataset.ehxTracked="1",P.dataset.ehxKey=S;let L=P.querySelector(":scope .ehx-tr-meta");if(!L){const Me=p("span",{className:"ehx-tr-badge ehx-tr-badge--visited",hidden:!0}),Se=p("span",{className:"ehx-tr-badge ehx-tr-badge--down",textContent:"DL",hidden:!0}),me=p("button",{type:"button",className:"ehx-tr-hide-btn",onClick:rt=>{rt.preventDefault(),rt.stopPropagation(),k_(S);const Ce=Ne();N(P,Ce),F(Ce)}});L=p("span",{className:"ehx-tr-meta"},[Me,Se,me]),j_(P,$).appendChild(L)}const z=L.querySelector(".ehx-tr-badge--visited"),q=L.querySelector(".ehx-tr-badge--down"),w=L.querySelector(".ehx-tr-hide-btn"),E=w_(S),W=E!==null,ne=P_(S),Y=yo(S);z&&(z.hidden=!W,W&&(z.textContent=B.showRelativeTime&&Ds(E.ts,yr())||l("tracker.visited"))),q&&(q.hidden=!ne),w&&(w.textContent=l(Y?"tracker.unhide":"tracker.hide"),w.setAttribute("aria-pressed",String(Y)));const J=W_(P,S),_e=L_(J,B);return P.dataset.ehxFilterReason=_e??"",P.classList.toggle("ehx-tr-visited",W),P.classList.toggle("ehx-tr-down",ne),_e!==null?(P.classList.toggle("ehx-tr-soft",B.softHide),P.classList.toggle("ehx-tr-hard",!B.softHide),!0):(P.classList.remove("ehx-tr-soft","ehx-tr-hard"),!1)},F=P=>{let B=0;for(const $ of Co())$.dataset.ehxFilterReason&&(B+=1);a=B,R(P)},O=()=>{if(!i){i=!0;try{const P=Ne();let B=0;for(const $ of Co())N($,P)&&(B+=1);a=B,R(P)}finally{i=!1}}};$o=O;const X=()=>{if(je()){V({title:l("antiban.toast"),variant:"destructive"});return}const P=Ne(),B=[];for(const $ of Co()){if($.classList.contains("ehx-tr-soft")||$.classList.contains("ehx-tr-hard"))continue;const y=Hn($);if(!y)continue;const S=He(y.href);if(!(!S||Ms(S.key)||yo(S.key))&&(B.push({key:S.key,href:y.href,card:$}),B.length>=H_))break}if(B.length===0){V({title:l("tracker.noRecords"),variant:"warning"});return}V({title:`${l("tracker.batchOpened")}: ${B.length}`,variant:"success"}),B.forEach(($,y)=>{const S=y===0?0:Math.floor(Math.random()*350),L=window.setTimeout(()=>{if(m.delete(L),je()){for(const z of m)window.clearTimeout(z);m.clear(),V({title:l("antiban.toast"),variant:"destructive"});return}vo($.key),window.open($.href,"_blank","noopener,noreferrer"),N($.card,Ne()),F(Ne())},y*q_+S);m.add(L)}),R(P)},j=(P,B)=>{const $=window.innerWidth,y=window.innerHeight,S=I.getBoundingClientRect(),L=S.width||360,z=S.height||200;let q=P+16;q+L+On>$&&(q=Math.max(On,P-L-16));let w=B+16;w+z+On>y&&(w=Math.max(On,B-z-16)),I.style.left=`${Math.round(q)}px`,I.style.top=`${Math.round(w)}px`},M=()=>{d!==null&&(window.clearTimeout(d),d=null),c=null,u=null,_+=1,I.hidden=!0},ee=P=>{const B=[];P.category&&B.push(P.category),P.filecount&&B.push(`${P.filecount}p`),P.rating&&B.push(`rating ${P.rating}`),P.uploader&&B.push(P.uploader);const y=K_(P.tags??[]).map(([S,L])=>p("div",{className:"ehx-tr-pv-group"},[p("span",{className:"ehx-tr-pv-ns",textContent:S}),p("div",{className:"ehx-tr-pv-tags"},L.map(z=>p("span",{className:`ehx-tr-pv-tag ehx-tr-pv-tag--${S}`,textContent:z})))]));I.replaceChildren(p("div",{className:"ehx-tr-pv-title",textContent:P.title||""}),P.title_jpn&&P.title_jpn!==P.title?p("div",{className:"ehx-tr-pv-jp",textContent:P.title_jpn}):"",p("div",{className:"ehx-tr-pv-meta",textContent:B.join(" | ")}),p("div",{className:"ehx-tr-pv-groups"},y)),I.hidden=!1,j(f,h)},ae=P=>{if(!Ne().tagPreviewOnHover)return;const B=P.target;if(!(B instanceof Element))return;const $=B.closest('[data-ehx-tracked="1"]');if(!$||$.closest("table.itg.glte")||$===c)return;const y=$.dataset.ehxKey,S=Hn($);if(!y||!S)return;const L=He(S.href);if(!L)return;M(),c=$,u=y,f=P.clientX,h=P.clientY;const z=++_;d=window.setTimeout(()=>{if(d=null,u!==y||z!==_)return;const q=rs(L.gid,L.token);if(q){ee(q);return}je()||Cn([{gid:L.gid,token:L.token}]).then(w=>{if(u!==y||z!==_)return;const E=w.get(y);E&&ee(E)}).catch(()=>{})},O_)},U=P=>{f=P.clientX,h=P.clientY,I.hidden||j(P.clientX,P.clientY)},G=P=>{if(!c)return;const B=P.relatedTarget;B instanceof Node&&c.contains(B)||M()},le=P=>{P.key==="Escape"&&!I.hidden&&M()},K=P=>{if(P.type==="auxclick"&&P.button!==1)return;const B=P.target;if(!(B instanceof Element)||B.closest(".ehx-tr-hide-btn"))return;const $=B.closest('a[href*="/g/"]');if(!$)return;const y=He($.href);if(!y)return;vo(y.key);const S=$.closest('[data-ehx-tracked="1"]'),L=Ne();S&&N(S,L),F(L)},re=()=>{s!==null&&window.clearTimeout(s),s=window.setTimeout(()=>{s=null,O()},z_)},de=t?.parentElement??document.querySelector(".ido")??document.body,fe=new MutationObserver(P=>{if(i)return;let B=!1;for(const $ of P)if(!($.type!=="childList"||$.addedNodes.length===0)){for(const y of $.addedNodes)if(y instanceof Element){if(y.classList.contains("ehx-tr-meta")||y.classList.contains("ehx-tr-bar"))continue;if(y.matches(".itg, tr, .gl1t")||y.querySelector('.itg, a[href*="/g/"]')){B=!0;break}}if(B)break}B&&re()});return de&&fe.observe(de,{childList:!0,subtree:!0}),document.addEventListener("click",K,!0),document.addEventListener("auxclick",K,!0),document.addEventListener("pointerover",ae,!0),document.addEventListener("pointermove",U,{passive:!0}),document.addEventListener("pointerout",G,!0),window.addEventListener("scroll",M,{passive:!0}),window.addEventListener("keydown",le),window.addEventListener("ehx:page-appended",re),window.addEventListener("ehx:tracker-changed",O),O(),()=>{M(),fe.disconnect(),s!==null&&(window.clearTimeout(s),s=null);for(const P of m)window.clearTimeout(P);m.clear(),document.removeEventListener("click",K,!0),document.removeEventListener("auxclick",K,!0),document.removeEventListener("pointerover",ae,!0),document.removeEventListener("pointermove",U),document.removeEventListener("pointerout",G,!0),window.removeEventListener("scroll",M),window.removeEventListener("keydown",le),window.removeEventListener("ehx:page-appended",re),window.removeEventListener("ehx:tracker-changed",O),T.remove(),I.remove(),e?.remove();for(const P of document.querySelectorAll('[data-ehx-tracked="1"]'))P.removeAttribute("data-ehx-tracked"),P.removeAttribute("data-ehx-key"),P.removeAttribute("data-ehx-filter-reason"),P.classList.remove("ehx-tr-soft","ehx-tr-hard","ehx-tr-visited","ehx-tr-down");for(const P of document.querySelectorAll(".ehx-tr-meta"))P.remove();$o=null}}function G_(){const e=r=>{if(r instanceof Element){const o=r.closest("a[href]");if(o){const i=So(o.href);if(i)return i}const a=r.closest("form[action]");if(a){const i=So(a.action);if(i)return i}}return So(location.href)},t=r=>{const o=r.target;if(!(o instanceof Element))return;const a=!!o.closest('a[href*="gettorrent"], a[href*=".torrent"], a[href*="magnet:"]'),i=!!o.closest('input[type="submit"], button[type="submit"], a[href*="hath"], a[href*="start="]');if(!a&&!i)return;const s=e(o);s&&Rs(s)},n=r=>{const o=e(r.target);o&&Rs(o)};return document.addEventListener("click",t,!0),document.addEventListener("submit",n,!0),()=>{document.removeEventListener("click",t,!0),document.removeEventListener("submit",n,!0)}}const Y_={id:"gallery.tracker",name:()=>l("mod.gallery.tracker.name"),description:()=>l("mod.gallery.tracker.desc"),sites:["exhentai","ehentai"],pages:"any",defaultEnabled:!0,mount(e){tt&&(tt(),tt=null);let t=null;const n=location.pathname.includes("/archiver.php"),r=e.page==="torrents"||location.pathname.includes("/gallerytorrents.php");if(e.page==="galleryDetail"){const o=He(location.href);o&&vo(o.key)}else r||n?t=G_():qo(e.page)&&(t=V_());t&&(tt=t,e.onCleanup(()=>{tt===t&&(t(),tt=null)}))},unmount(){tt&&(tt(),tt=null)}},X_=`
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
`;let ke=null;Tr("settings-hub",()=>{ke?.close()});function Us(e,t){e.textContent=l(t?"settings.modules.active":"settings.modules.off"),e.className=`ehx-ui-badge ehx-ui-badge--${t?"success":"outline"}`}function J_(e){const t=Ci(),n=Te(),r=Ft(Ye);let o=null,a=null;const i=pe({checked:r,onChange:g=>{Sr(Ye,g),o?.classList.toggle("ehx-hub-disabled",!g)}}),s=p("div",{className:"ehx-hub-preview"},[p("div",{className:"ehx-hub-preview-left"},[p("span",{className:"ehx-hub-preview-link"},[l("settings.preview.title")]),wt({text:l("settings.preview.tag"),variant:"secondary"})]),p("span",{className:"ehx-hub-preview-btn"},[l("settings.preview.btn")])]),d=new Map,c=p("div",{className:"ehx-hub-grid"},Hr.map(g=>{const A=vn[g],k=Xc({bg:A.bg,surface:A.surface,accent:A.accent}),T=p("button",{type:"button",className:"ehx-hub-tile",onClick:()=>{Ur({preset:g});for(const[I,R]of d)R.setAttribute("aria-checked",String(I===g));a&&(a.style.backgroundColor=vn[g].accent)}},[k,p("span",{className:"ehx-hub-tile-label"},[A.label])]);return T.setAttribute("role","radio"),T.setAttribute("aria-checked",String(t.preset===g)),d.set(g,T),T}));c.setAttribute("role","radiogroup");const u=new Map,_=p("div",{className:"ehx-hub-grid"},hi.map(g=>{const A=p("span",{className:"ehx-hub-dot"}),k=g==="theme"?vn[t.preset].accent:g==="zinc"?"#e4e4e7":xi[g];A.style.backgroundColor=k,g==="theme"&&(a=A);const T=p("button",{type:"button",className:"ehx-hub-tile ehx-hub-tile--accent",onClick:()=>{Ur({accent:g});for(const[I,R]of u)R.setAttribute("aria-checked",String(I===g))}},[A,p("span",{className:"ehx-hub-tile-label"},[l(`settings.accent.${g}`)])]);return T.setAttribute("role","radio"),T.setAttribute("aria-checked",String(t.accent===g)),u.set(g,T),T}));_.setAttribute("role","radiogroup");const f=qt({value:t.radius,options:gi.map(g=>({value:g,label:l(`settings.radius.${g}`)})),onChange:g=>{Ur({radius:g})}}),h=qt({value:qi(),size:"sm",fullWidth:!0,options:["br","bl","tr","tl"].map(g=>({value:g,label:l(`settings.dockPos.${g}`)})),onChange:g=>{ku(g),Ks()?.rerender()}}),m=pe({checked:n.fullWidth,onChange:g=>{Xe({fullWidth:g}),Sn()}}),x=pe({checked:n.adsBeGone,onChange:g=>{Xe({adsBeGone:g}),Sn()}});o=p("div",{className:r?"ehx-hub-stack":"ehx-hub-stack ehx-hub-disabled"},[s,p("div",{className:"ehx-hub-block"},[p("div",{className:"ehx-hub-label"},[l("settings.shadcn.preset")]),c]),p("div",{className:"ehx-hub-block"},[p("div",{className:"ehx-hub-label"},[l("settings.shadcn.accent")]),_]),se({label:l("settings.shadcn.radius"),control:f})]),e.masterSwitch=i,e.themeControlsWrap=o;const v=Ve({content:[p("div",{className:"ehx-hub-stack"},[se({label:l("settings.shadcn.enable"),control:i}),o,se({label:l("settings.fullWidth"),control:m}),se({label:l("settings.adsBeGone"),control:x}),p("div",{className:"ehx-hub-block"},[p("div",{className:"ehx-hub-label"},[l("settings.dockPos")]),h])])]});return p("div",{className:"ehx-hub-stack"},[v])}function Q_(e){e.moduleRows.clear();const n=hd().map(s=>{const d=p("div",{className:"ehx-hub-mod-info"},[p("span",{className:"ehx-hub-mod-name"},[s.name]),s.description?p("span",{className:"ehx-hub-mod-desc"},[s.description]):null]);if(s.locked){const _=wt({text:l("settings.modules.locked"),variant:"secondary"});return p("div",{className:"ehx-hub-mod-row"},[d,p("div",{className:"ehx-hub-mod-right"},[_])])}const c=wt({text:s.enabled?l("settings.modules.active"):l("settings.modules.off"),variant:s.enabled?"success":"outline"}),u=pe({checked:s.enabled,onChange:_=>{Sr(s.id,_),Us(c,_)}});return e.moduleRows.set(s.id,{sw:u,badgeEl:c}),p("div",{className:"ehx-hub-mod-row"},[d,p("div",{className:"ehx-hub-mod-right"},[c,u])])}),r=qt({value:Wa(),options:[{value:"auto",label:l("common.lang.auto")},{value:"ru",label:l("common.lang.ru")},{value:"en",label:l("common.lang.en")}],onChange:s=>{dd(s)}}),o=H({label:l("settings.updates.check"),variant:"outline",size:"sm",onClick:async()=>{const s=await Ar(!0);s?s.hasUpdate?V({title:`${l("common.updateAvailable")} v${s.latestVersion}`,variant:"warning",action:{label:l("common.install"),onClick:()=>window.open(s.downloadUrl,"_blank","noopener,noreferrer")}}):V({title:`${l("common.upToDate")}: v${s.currentVersion}`,variant:"success"}):V({title:l("common.updateFailed"),variant:"destructive"})}}),a=Ve({content:[p("div",{className:"ehx-hub-stack"},n)]}),i=Ve({title:l("settings.general"),content:[p("div",{className:"ehx-hub-stack"},[se({label:l("common.language"),control:r}),se({label:l("settings.updates.check"),control:o})])]});return p("div",{className:"ehx-hub-stack"},[a,i])}function Z_(){const e=Ne(),t=pe({checked:e.filtersEnabled,onChange:x=>{Le({filtersEnabled:x}),We()}}),n=pe({checked:e.softHide,onChange:x=>{Le({softHide:x}),We()}}),r=pe({checked:e.hideVisited,onChange:x=>{Le({hideVisited:x}),We()}}),o=pe({checked:e.tagPreviewOnHover,onChange:x=>{Le({tagPreviewOnHover:x}),We()}}),a=Ue({type:"number",value:String(e.minPages),className:"ehx-hub-num",onChange:()=>{const x=Math.max(0,Number.parseInt(a.value,10)||0);a.value=String(x),Le({minPages:x}),We()}}),i=Ue({type:"number",value:String(e.minRating),className:"ehx-hub-num",onChange:()=>{const x=Math.max(0,Math.min(5,Number.parseFloat(i.value)||0));i.value=String(x),Le({minRating:x}),We()}});i.setAttribute("step","0.5");const s=ft({value:e.titleRegex,rows:2,className:"ehx-hub-mono",onChange:()=>{Le({titleRegex:s.value}),We()}}),d=ft({value:e.uploaderRegex,rows:2,className:"ehx-hub-mono",onChange:()=>{Le({uploaderRegex:d.value}),We()}}),c=ft({value:e.tagRegex,rows:2,className:"ehx-hub-mono",onChange:()=>{Le({tagRegex:c.value}),We()}});let u=null;const _=ft({rows:3,className:"ehx-hub-mono"}),f=Ve({content:[p("div",{className:"ehx-hub-stack"},[se({label:l("tracker.filtersEnabled"),control:t}),se({label:l("tracker.softHide"),control:n}),se({label:l("tracker.hideVisited"),control:r}),se({label:l("tracker.tagPreview"),control:o}),p("div",{className:"ehx-hub-grid2"},[se({label:l("tracker.minPages"),control:a}),se({label:l("tracker.minRating"),control:i})]),p("div",{className:"ehx-hub-block"},[p("div",{className:"ehx-hub-label"},[l("tracker.titleRegex")]),s]),p("div",{className:"ehx-hub-block"},[p("div",{className:"ehx-hub-label"},[l("tracker.uploaderRegex")]),d]),p("div",{className:"ehx-hub-block"},[p("div",{className:"ehx-hub-label"},[l("tracker.tagRegex")]),c])])]}),h=H({label:l("common.save"),variant:"default",size:"sm",onClick:()=>{const x=zs(_.value);V({title:`${l("tracker.imported")}: ${x}`,variant:"success"}),_.value="",u&&(u.hidden=!0),We()}});u=p("div",{className:"ehx-hub-block"},[_,p("div",{className:"ehx-hub-mod-right"},[h])]),u.hidden=!0;const m=Ve({title:l("tracker.history"),content:[p("div",{className:"ehx-hub-stack"},[p("div",{className:"ehx-hub-mod-right"},[H({label:l("tracker.openHistory"),variant:"secondary",size:"sm",onClick:()=>{ke?.close(),Bs("visited")}}),H({label:l("tracker.export"),variant:"outline",size:"sm",onClick:()=>{pt(A_()),V({title:l("common.copied"),variant:"success"})}}),H({label:l("tracker.import"),variant:"outline",size:"sm",onClick:()=>{u&&(u.hidden=!u.hidden)}})]),u])]});return p("div",{className:"ehx-hub-stack"},[f,m])}function ef(e){const t=wt({text:l("antiban.ok"),variant:"success"}),n=H({label:l("antiban.reset"),variant:"outline",size:"sm",onClick:()=>{Dd(),r()}}),r=()=>{const k=jt();if(k>0){const T=Math.max(1,Math.ceil(k/1e3));t.textContent=`${l("antiban.cooldown")} ${T}s`,t.className="ehx-ui-badge ehx-ui-badge--destructive",n.hidden=!1}else t.textContent=l("antiban.ok"),t.className="ehx-ui-badge ehx-ui-badge--success",n.hidden=!0};e.updateAntibanStatus=r,r();const o=qt({value:oi(),options:["safe","balanced","fast"].map(k=>({value:k,label:l(`antiban.profile.${k}`)})),onChange:k=>{Ad(k)}}),a=Ve({title:l("antiban.title"),content:[p("div",{className:"ehx-hub-stack"},[se({label:l("antiban.profile"),control:o}),se({label:l("antiban.status"),control:p("div",{className:"ehx-hub-mod-right"},[t,n])})])]}),i=An(),s=pe({checked:i.showChips,onChange:k=>{ys({showChips:k}),g_()}}),d=qt({value:String(i.cacheTtlDays),options:[{value:"1",label:"1d"},{value:"7",label:"7d"},{value:"30",label:"30d"}],onChange:k=>{ys({cacheTtlDays:Number(k)||1})}}),c=H({label:`${l("ts.clearCache")} (${jp()})`,variant:"outline",size:"sm",onClick:()=>{Up(),c.textContent=`${l("ts.clearCache")} (0)`,V({title:l("ts.cacheCleared"),variant:"success"})}}),u=H({label:l("ts.copyBookmarks"),variant:"outline",size:"sm",onClick:()=>{pt(Yp()),V({title:l("common.copied"),variant:"success"})}}),_=Ve({title:l("mod.search.tagSuggest.name"),content:[p("div",{className:"ehx-hub-stack"},[se({label:l("ts.chipsToggle"),control:s}),se({label:l("ts.cacheTtl"),control:d}),p("div",{className:"ehx-hub-mod-right"},[c,u])])]}),f=Te(),h=Ue({type:"number",value:String(f.maxPages),className:"ehx-hub-num",onChange:()=>{const k=Math.max(0,Math.min(500,Number.parseInt(h.value,10)||0));h.value=String(k),Xe({maxPages:k})}}),m=Ue({type:"number",value:String(f.delayMs),className:"ehx-hub-num",onChange:()=>{const k=Number.parseInt(m.value,10),T=Number.isFinite(k)?Math.max(500,Math.min(1e4,k)):f.delayMs;m.value=String(T),Xe({delayMs:T})}});m.setAttribute("min","500"),m.setAttribute("max","10000"),m.setAttribute("step","100");const x=Ve({title:l("mod.gallery.autopager.name"),content:[p("div",{className:"ehx-hub-stack"},[se({label:l("ap.infiniteList"),control:pe({checked:f.infiniteList,onChange:k=>Xe({infiniteList:k})})}),se({label:l("ap.moreThumbs"),control:pe({checked:f.moreThumbs,onChange:k=>Xe({moreThumbs:k})})}),se({label:l("ap.commentPause"),control:pe({checked:f.commentPauseControl,onChange:k=>Xe({commentPauseControl:k})})}),se({label:l("ap.prefetchNext"),control:pe({checked:f.prefetchNext,onChange:k=>Xe({prefetchNext:k})})}),se({label:l("ap.liveUrl"),control:pe({checked:f.liveUrlUpdate,onChange:k=>Xe({liveUrlUpdate:k})})}),se({label:l("ap.maxPages"),control:h}),se({label:l("ap.delayMs"),control:m})])]}),v=lo(),g=(k,T)=>se({label:T,control:pe({checked:!!v[k],onChange:I=>{Cp({[k]:I})}})}),A=Ve({title:l("mod.gallery.enhancer.name"),content:[p("div",{className:"ehx-hub-stack"},[g("quickFavorite",l("enh.quickFav")),g("betterPopups",l("enh.betterPopups")),g("copyMagnet",l("enh.copyMagnet")),g("quickSingleTorrent",l("enh.quickTorrent")),g("japaneseTabTitle",l("enh.jpTitle")),g("thumbHoverPreview",l("enh.hoverPreview")),g("commentUrlLinks",l("enh.commentLinks")),g("alternativeRating",l("enh.altRating")),g("jumpButtons",l("enh.jumpButtons")),g("openInNewTab",l("enh.openNewTab")),g("improvedNavBar",l("enh.improvedNav")),g("collectDawnReward",l("enh.dawnReward")),g("keyboardNav",l("enh.keyNav")),g("mpvEnhancer",l("enh.mpv")),g("galleryTagSearch",l("enh.galleryTagSearch"))])]});return p("div",{className:"ehx-hub-stack"},[a,_,x,A])}function Eo(e="appearance"){we("ehx-settings-hub",X_),Nr("settings-hub"),ke?.isOpen()&&ke.close();let t=e,n=null,r=null,o=null;const a={masterSwitch:null,themeControlsWrap:null,moduleRows:new Map,updateAntibanStatus:null};function i(){return a.masterSwitch=null,a.themeControlsWrap=null,a.moduleRows.clear(),a.updateAntibanStatus=null,Da({value:t,onChange:c=>{(c==="appearance"||c==="modules"||c==="filters"||c==="tools")&&(t=c)},items:[{value:"appearance",label:l("settings.tab.appearance"),content:()=>J_(a)},{value:"modules",label:l("settings.tab.modules"),content:()=>Q_(a)},{value:"filters",label:l("settings.tab.filters"),content:()=>Z_()},{value:"tools",label:l("settings.tab.tools"),content:()=>ef(a)}]})}const s=p("span",{className:"ehx-hub-version"},["v1.2.1"]),d=H({label:l("common.close"),variant:"secondary",size:"sm",onClick:()=>ke?.close()});ke=Ht({title:l("settings.title"),size:"lg",content:()=>[i()],footer:[s,d],onClose:()=>{n?.(),n=null,r?.(),r=null,o?.(),o=null,ke=null}}),ke.open(),o=zr(()=>{ke?.isOpen()&&a.updateAntibanStatus?.()}),n=Va(()=>{if(!ke?.isOpen())return;const c=Ft(Ye);a.masterSwitch&&a.masterSwitch.isConnected&&vt(a.masterSwitch,c),a.themeControlsWrap&&a.themeControlsWrap.isConnected&&a.themeControlsWrap.classList.toggle("ehx-hub-disabled",!c);for(const[u,_]of a.moduleRows){if(!_.sw.isConnected)continue;const f=Ft(u);vt(_.sw,f),Us(_.badgeEl,f)}}),r=Bt(()=>{if(!ke?.isOpen())return;const c=ke.element.querySelector(".ehx-ui-dialog__title");c&&(c.textContent=l("settings.title"));const u=ke.element.querySelector(".ehx-ui-dialog__close");u&&u.setAttribute("aria-label",l("common.close")),d.textContent=l("common.close"),ke.body.replaceChildren(i())})}function Ao(){if(be()!=="exhentai"||!document.body)return!1;const e=Array.from(document.querySelectorAll("img"));if(e.some(r=>{const o=r.src||"";return o.includes("kokomade")||o.includes("sadpanda")}))return!0;const t=(document.body.innerText||"").trim();return!!!document.querySelector("#nb, #toppane, .ido, .gdt, .itg, #i1")&&t.length===0&&e.length<=1}function tf(){return be()==="forums"?(document.body?.innerHTML||"").includes("Welcome Guest"):location.pathname.includes("/bounce_login.php")}function nf(e,t){if(be()==="exhentai"){if(Ao())return"sad_panda";if(!((De(t.ipb_member_id)||De(e.ipb_member_id))&&(ze(t.ipb_pass_hash)||ze(e.ipb_pass_hash))))return"missing_credentials";const o=(t.igneous??"").toLowerCase();if(o==="mystery"||o==="deleted"){if(!Ae(e.igneous))return"igneous_mystery"}else if(!o&&!Ae(e.igneous))return"missing_igneous"}return tf()?"unauthenticated_page":null}let nt=null,js=null;async function Ws(){let e=lt();const t=await bu(),n=be(),r=[];if(e.autoSyncEH&&(n==="ehentai"||n==="forums")){const o={};De(t.ipb_member_id)&&t.ipb_member_id!==e.ipb_member_id&&(o.ipb_member_id=t.ipb_member_id),ze(t.ipb_pass_hash)&&t.ipb_pass_hash!==e.ipb_pass_hash&&(o.ipb_pass_hash=t.ipb_pass_hash),Object.keys(o).length>0&&(e=Nt(o))}if(n==="exhentai"){if(e.syncFromExHentai){const s={};De(t.ipb_member_id)&&t.ipb_member_id!==e.ipb_member_id&&(s.ipb_member_id=t.ipb_member_id),ze(t.ipb_pass_hash)&&t.ipb_pass_hash!==e.ipb_pass_hash&&(s.ipb_pass_hash=t.ipb_pass_hash),Object.keys(s).length>0&&(e=Nt(s))}const o=[],a=t.igneous;Ae(a)?a!==e.igneous&&(e=Nt({igneous:a})):Ae(e.igneous)&&o.push(Kr("igneous",e.igneous,".exhentai.org").then(s=>({key:"igneous",ok:s})));for(const s of["ipb_member_id","ipb_pass_hash","nw","datatags"]){const d=e[s];!d||t[s]===d||s==="ipb_member_id"&&!De(d)||s==="ipb_pass_hash"&&!ze(d)||o.push(Kr(s,d,".exhentai.org").then(c=>({key:s,ok:c})))}const i=await Promise.all(o);for(const s of i)s.ok&&r.push(s.key)}return{restoredKeys:r,currentCookies:t}}function Ks(){return nt}const rf={id:"auth",name:()=>l("auth.moduleName"),description:()=>l("auth.moduleDesc"),pages:"any",defaultEnabled:!0,locked:!0,early(){js=Ws()},mount(){nt||(nt=Eu()),(js??Ws()).then(async({restoredKeys:t,currentCookies:n})=>{const r=lt(),o=be(),a=vu();if(a&&(o==="forums"||o==="ehentai")&&De(n.ipb_member_id)&&ze(n.ipb_pass_hash)){const d=n.ipb_member_id,c=n.ipb_pass_hash,u=await zi(d,c),_={ipb_member_id:d,ipb_pass_hash:c};u&&Ae(u)&&(_.igneous=u);const f=Nt(_);await Lt(f),Gr(null),location.href=a;return}if(t.some(mu)&&r.autoReload&&Ao()&&!Su()){Cu(),location.reload();return}Ao()||sessionStorage.removeItem("ehx_auth_reloaded");const s=nf(r,n);Jr(s!==null&&o==="exhentai"),nt?.setWarning(s),s&&r.autoOpenOnFail&&!Pu()&&nt?.open(s),Ar(!1).then(d=>{d&&nt?.setUpdateInfo(d)})})},menuCommands(){const e=be()==="exhentai";return[{id:"auth.open",label:()=>l("menu.open"),action:()=>nt?.open()},{id:"core.settings",label:()=>l("menu.settings"),action:()=>Eo("appearance")},{id:"auth.restore",label:()=>l("menu.restore"),action:async()=>{await Lt(lt()),Jt(),location.reload()}},{id:"auth.copy",label:()=>l("menu.copyJson"),action:()=>{pt(Di(lt())),V({title:l("common.copied"),variant:"success"})}},{id:"auth.switchSite",label:()=>l(e?"menu.toEH":"menu.toEx"),action:()=>{const t=e?"e-hentai.org":"exhentai.org";location.href=`https://${t}${location.pathname}${location.search}${location.hash}`}},{id:"auth.checkUpdates",label:()=>l("menu.checkUpdates"),action:async()=>{const t=await Ar(!0);nt?.setUpdateInfo(t),t?.hasUpdate?nt?.open():V(t?{title:`${l("common.upToDate")}: v${t.currentVersion}`,variant:"success"}:{title:l("common.updateFailed"),variant:"destructive"})}}]}},of=["gid","token","url","title","category","uploader","rating","pages","dateUploaded","dateFavorited","favcat","favcatTitle","favnote","thumbnail","tags"],af=/(\d+)\s+pages?\b/i,sf=/Favorited:\s*(\d{4}-\d{2}-\d{2}(?:\s+\d{2}:\d{2})?)/i,lf=/favcat=(\d)/i,cf=/^Note:\s*/i,Vs=/^data:image\//i;function df(e){return e.trim().replace(/\/+$/,"")}function uf(e){const n=(e.getAttribute("style")??"").match(/background-position\s*:\s*([^;]+)/i);if(n&&n[1])return n[1].trim();const r=e;return r.style&&typeof r.style.backgroundPosition=="string"?r.style.backgroundPosition:""}function pf(e){const t=e.querySelector("img");if(!t)return null;const n=t.getAttribute("data-src")?.trim()??"",r=t.getAttribute("src")?.trim()??"";return n&&!Vs.test(n)?n:r&&!Vs.test(r)?r:n||r||null}function _f(e,t){for(const n of t){const r=Array.from(e.querySelectorAll(n));for(const o of r){const i=(o.textContent??"").match(af);if(i&&i[1]){const s=Number.parseInt(i[1],10);if(Number.isFinite(s)&&s>=0)return s}}}return null}function ff(e){const t=e.querySelector('[id^="favorited_"]');if(t){const a=t.textContent?.trim()??"";if(a)return a}const o=(e.querySelector(".gl3e")?.textContent??e.textContent??"").match(sf);return o&&o[1]?o[1].trim():null}function hf(e,t,n){const r=[t?.getAttribute("title"),e.querySelector(".glfav")?.getAttribute("title"),e.querySelector(".glfav")?.textContent,e.querySelector('[id^="posted_"]')?.getAttribute("title")];for(const o of r){const a=o?.trim();if(!a)continue;return{favcat:n.has(a)?n.get(a)??null:null,favcatTitle:a}}return{favcat:null,favcatTitle:null}}function gf(e){const t=e.querySelector('.glfnote, [id^="favnote_"]');return t&&(t.textContent??"").trim().replace(cf,"").trim()||null}function mf(e){const t={},n=Array.from(e.querySelectorAll(".gt, .gtl"));for(const r of n){const o=(r.getAttribute("title")||r.getAttribute("data-tag")||r.textContent||"").trim();if(!o)continue;const a=o.indexOf(":"),i=a>0?o.slice(0,a).trim().toLowerCase():"misc",s=a>0?o.slice(a+1).trim():o;if(!s)continue;const d=t[i]??(t[i]=[]);d.includes(s)||d.push(s)}return t}function bf(e,t,n,r){const o=e.querySelector('a[href*="/g/"]');if(!o)return null;const a=o.getAttribute("href")??"",i=He(a);if(!i)return null;const d=(e.querySelector(".glink")?.textContent??o.getAttribute("title")??o.textContent??"").trim(),c=(e.querySelector(".cn, .cs")?.textContent??"").trim(),u=e.querySelector('[id^="posted_"]'),_=u?.textContent?.trim()||null,f=ff(e),m=e.querySelector('a[href*="/uploader/"]')?.textContent?.trim()||null,x=e.querySelector(".ir"),v=x?ns(uf(x)):null,{favcat:g,favcatTitle:A}=hf(e,u,t),k=gf(e),T=pf(e),I=_f(e,r),R=mf(e);return{gid:i.gid,token:i.token,url:`${n}/g/${i.gid}/${i.token}/`,title:d,dateUploaded:_,dateFavorited:f,category:c,uploader:m,rating:v,favcat:g,favcatTitle:A,favnote:k,thumbnail:T,pages:I,tags:R}}function Gs(e,t){const n=new Map;return t&&t.forEach((o,a)=>{const i=o.trim();i&&a>=0&&a<=9&&n.set(i,a)}),Array.from(e.querySelectorAll(".ido > .nosel > .fp")).forEach((o,a)=>{const s=(o.getAttribute("onclick")??"").match(lf);let d=null;if(s&&s[1]?d=Number.parseInt(s[1],10):a<10&&!/show\s+all/i.test(o.textContent??"")&&(d=a),d===null||d<0||d>9)return;const c=Array.from(o.querySelectorAll("div")),u=(c.length>0?c[c.length-1]?.textContent:o.textContent)?.trim();u&&n.set(u,d)}),n}function Ys(e,t,n){const r=df(n),o=Ho(e);let a=[],i=[".gl3e div",".gl4c div",".gl5t div",".gl4m div"];o==="t"?(a=Array.from(e.querySelectorAll("div.itg.gld > div.gl1t")),i=[".gl5t div",".gl5t",".gl6t div","div"]):o==="e"?(a=Array.from(e.querySelectorAll("table.itg.glte tr")),i=[".gl3e div",".gl3e","td.gl2e div"]):o==="l"?(a=Array.from(e.querySelectorAll("table.itg.gltc tr")),i=[".gl4c div",".gl4c","td.gl4c"]):o==="m"||o==="p"?(a=Array.from(e.querySelectorAll("table.itg.gltm tr")),i=[".gl4m div",".gl4m","td.gl4m","td"]):a=Array.from(e.querySelectorAll("div.itg.gld > div.gl1t, table.itg tr"));const s=[];for(const d of a){const c=bf(d,t,r,i);c&&s.push(c)}return s}function Xs(e,t){const n=['.searchnav a[href*="next="]',"#dnext","#unext"];for(const r of n){const o=e.querySelector(r);if(!o)continue;const a=o.getAttribute("href")?.trim()??"";if(!(!a||a==="#"||/^javascript:/i.test(a)))try{const i=new URL(a,t).href;if(i===t)continue;return i}catch{continue}}return null}function To(e,t){return e.map(n=>t?`${n.url} - ${n.title}`:n.url).join(`
`)}function xf(e,t){return JSON.stringify({source_script:"exhentai-suite",source_site:t,date_generated:new Date().toISOString(),count:e.length,favorites:e},null,2)}function ye(e){if(e==null)return"";const t=String(e);return/[",\r\n]/.test(t)?`"${t.replace(/"/g,'""')}"`:t}function vf(e){const t=[];for(const[n,r]of Object.entries(e))for(const o of r)t.push(n?`${n}:${o}`:o);return t.join("; ")}function yf(e){const t=[of.join(",")];for(const n of e)t.push([ye(n.gid),ye(n.token),ye(n.url),ye(n.title),ye(n.category),ye(n.uploader),ye(n.rating),ye(n.pages),ye(n.dateUploaded),ye(n.dateFavorited),ye(n.favcat),ye(n.favcatTitle),ye(n.favnote),ye(n.thumbnail),ye(vf(n.tags))].join(","));return t.join(`\r
`)}function No(e,t,n){const r=new Blob([t],{type:n}),o=URL.createObjectURL(r),a=document.createElement("a");a.href=o,a.download=e,a.style.display="none",document.body.appendChild(a);try{a.click()}finally{a.remove(),window.setTimeout(()=>URL.revokeObjectURL(o),1e3)}}const Lo=10,wf=1500,kf=15e3;function Pf(){try{const e=window,t=e.AudioContext??e.webkitAudioContext;if(!t)return null;const n=new t,r=n.createOscillator(),o=n.createGain();return o.gain.value=0,r.connect(o),o.connect(n.destination),r.start(),n.state==="suspended"&&n.resume().catch(()=>{}),{stop:()=>{try{r.stop()}catch{}try{r.disconnect(),o.disconnect()}catch{}n.close().catch(()=>{})}}}catch{return null}}function Js(e,t){return e<=0||t.aborted?Promise.resolve():new Promise(n=>{const r=window.setTimeout(()=>{t.removeEventListener("abort",o),n()},e),o=()=>{window.clearTimeout(r),t.removeEventListener("abort",o),n()};t.addEventListener("abort",o,{once:!0})})}function Qs(e,t,n){let r=0;for(const o of n)t.has(o.gid)||(t.add(o.gid),e.push(o),r+=1);return r}async function Sf(e,t,n,r,o){let a=new Error("Request failed");for(let i=1;i<=Lo;i+=1){if(r.aborted)throw new Error("Aborted");if(je())throw new At(jt());try{const s=await Ee({method:"GET",url:e,priority:3,timeout:25e3});if(s.status>=200&&s.status<300)return{text:s.text,finalUrl:s.finalUrl||e};a=new Error(`HTTP ${s.status}`)}catch(s){if(s instanceof At)throw s;a=s instanceof Error?s:new Error("Request failed")}if(r.aborted)throw new Error("Aborted");if(i<Lo){const s=Math.min(kf,wf*i);o({phase:"retrying",page:t,itemsCount:n,addedOnPage:0,currentUrl:e,message:`Retry ${i}/${Lo} after ${a.message} (waiting ${Math.round(s/1e3)}s)`}),await Js(s,r)}}throw a}async function Cf(e){const{startUrl:t,delayMs:n,hideTable:r,signal:o,onProgress:a,onItems:i}=e,s=[],d=new Set,c=new Set([t]);let u=location.origin;try{u=new URL(t).origin}catch{}let _=null,f="";r&&(_=document.querySelector("table.itg, div.itg.gld"),_&&(f=_.style.display,_.style.display="none"));const h=Pf();try{let m=Gs(document,ao()),x=1;const v=Ys(document,m,u),g=Qs(s,d,v);if(i?.(s),a({phase:"running",page:x,itemsCount:s.length,addedOnPage:g,currentUrl:t,message:`Page ${x}: parsed ${g} items (total ${s.length})`}),o.aborted)return a({phase:"stopped",page:x,itemsCount:s.length,addedOnPage:0,currentUrl:t,message:`Stopped at page ${x} (${s.length} items)`}),s;let A=Xs(document,t);for(;A&&!o.aborted&&!(c.has(A)||(c.add(A),await Js(n+Math.floor(Math.random()*400),o),o.aborted));){const k=x+1;let T;try{T=await Sf(A,k,s.length,o,a)}catch(F){if(o.aborted)break;const O=F instanceof Error?F.message:"Request failed";return a({phase:"error",page:k,itemsCount:s.length,addedOnPage:0,currentUrl:A,message:`Failed on page ${k}: ${O}`}),s}if(o.aborted)break;const I=Tt(T.text);m.size===0&&(m=Gs(I,ao()));const R=Ys(I,m,u),N=Qs(s,d,R);if(x=k,i?.(s),a({phase:"running",page:x,itemsCount:s.length,addedOnPage:N,currentUrl:T.finalUrl,message:`Page ${x}: parsed ${N} items (total ${s.length})`}),R.length===0)break;A=Xs(I,T.finalUrl)}return o.aborted?a({phase:"stopped",page:x,itemsCount:s.length,addedOnPage:0,currentUrl:A??t,message:`Stopped at page ${x} (${s.length} items)`}):a({phase:"done",page:x,itemsCount:s.length,addedOnPage:0,currentUrl:t,message:`Completed ${x} pages (${s.length} items)`}),s}finally{h?.stop(),_&&(_.style.display=f)}}const $f="ehx-fav-export",Ef=/[?&](page|prev|next|jump)=/i,Af=`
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
`;let ut=null,Be=null,on=null;function Mo(){on!==null&&(window.clearTimeout(on),on=null)}function Ro(e){const t=be(),n=new Date().toISOString().slice(0,19).replace(/[:T]/g,"-");return`${t}-favorites-${n}.${e}`}function Tf(){const e=new Date,t=String(e.getHours()).padStart(2,"0"),n=String(e.getMinutes()).padStart(2,"0"),r=String(e.getSeconds()).padStart(2,"0");return`${t}:${n}:${r}`}function Zs(){if(Mo(),Be&&(Be.abort(),Be=null),ut){const e=ut;ut=null,e.isOpen()&&e.close()}}function Io(){if(ut&&ut.isOpen())return;_t({mode:"adopted"}),we($f,Af);let e=[],t=!0,n=!1;const o=Ef.test(location.search)?Fa({variant:"warning",title:l("fav.warnOffset")}):null,a=H({label:l("fav.start"),variant:"default",size:"sm"}),i=gc({className:"ehx-favexp-select",ariaLabel:l("fav.delay"),value:"2000",options:[{value:"1500",label:"1500 ms"},{value:"2000",label:"2000 ms"},{value:"3000",label:"3000 ms"},{value:"5000",label:"5000 ms"}]}),s=pe({id:"ehx-favexp-hide-table",checked:!1,ariaLabel:l("fav.hideTable")}),d=p("label",{className:"ehx-favexp-switch-label"},[s,p("span",{textContent:l("fav.hideTable")})]),c=Wc({value:0,max:100,ariaLabel:l("fav.title")}),u=p("span",{textContent:l("fav.idle")}),_=p("span",{textContent:`0 ${l("fav.pages")} / 0 ${l("fav.items")}`}),f=p("div",{className:"ehx-favexp-log"});f.setAttribute("role","log"),f.setAttribute("aria-live","polite");const h=ft({rows:10,readOnly:!0,resize:"vertical",className:"ehx-favexp-preview",placeholder:l("fav.idle"),ariaLabel:l("fav.title")}),m=H({label:l("fav.toggleTitles"),variant:"outline",size:"sm",disabled:!0}),x=H({label:l("common.copy"),variant:"secondary",size:"sm",disabled:!0}),v=H({label:l("fav.downloadTxt"),variant:"default",size:"sm",disabled:!0}),g=H({label:l("fav.downloadJson"),variant:"default",size:"sm",disabled:!0}),A=H({label:l("fav.downloadCsv"),variant:"default",size:"sm",disabled:!0});function k(M){const ee=p("div",{className:"ehx-favexp-log-line",textContent:`[${Tf()}] ${M}`});f.appendChild(ee),f.scrollTop=f.scrollHeight}function T(){const M=e.length>0;h.value=M?To(e,t):"",m.disabled=!M,x.disabled=!M,v.disabled=!M,g.disabled=!M,A.disabled=!M}function I(M){n=M,i.disabled=M,s.disabled=M,a.textContent="",a.appendChild(p("span",{textContent:l(M?"fav.stop":"fav.start")})),a.className=M?"ehx-ui-btn ehx-ui-btn--destructive ehx-ui-btn--size-sm":"ehx-ui-btn ehx-ui-btn--default ehx-ui-btn--size-sm"}function R(M){_.textContent=`${M.page} ${l("fav.pages")} / ${M.itemsCount} ${l("fav.items")}`,k(M.message),M.phase==="running"||M.phase==="retrying"?(u.textContent=`${l("fav.running")}...`,St(c,null)):M.phase==="done"?(u.textContent=l("fav.done"),St(c,M.itemsCount>0?100:0),M.itemsCount===0&&k(l("fav.noHits"))):M.phase==="stopped"?(u.textContent=l("fav.stopped"),St(c,0)):M.phase==="error"&&(u.textContent=M.message,St(c,0))}function N(){if(n)return;e=[],f.textContent="",T();const M=new AbortController;Be=M,I(!0),St(c,null);const ee=Number.parseInt(i.value,10),ae=Number.isFinite(ee)?ee:1500,U=gn(s);Cf({startUrl:location.href,delayMs:ae,hideTable:U,signal:M.signal,onProgress:R,onItems:G=>{e=G.slice(),T()}}).finally(()=>{Be===M&&(Be=null),I(!1)})}function F(){Be&&Be.abort()}a.addEventListener("click",()=>{n?F():N()}),m.addEventListener("click",()=>{t=!t,T()}),x.addEventListener("click",()=>{if(e.length===0)return;pt(To(e,t))&&(V({title:l("common.copied"),duration:2e3}),Mo(),x.textContent="",x.appendChild(p("span",{textContent:l("common.copied")})),on=window.setTimeout(()=>{on=null,x.textContent="",x.appendChild(p("span",{textContent:l("common.copy")}))},1500))}),v.addEventListener("click",()=>{e.length!==0&&No(Ro("txt"),To(e,t),"text/plain;charset=utf-8")}),g.addEventListener("click",()=>{e.length!==0&&No(Ro("json"),xf(e,be()),"application/json;charset=utf-8")}),A.addEventListener("click",()=>{e.length!==0&&No(Ro("csv"),yf(e),"text/csv;charset=utf-8")});const O=p("div",{className:"ehx-favexp-stack"},[o,p("div",{className:"ehx-favexp-controls"},[a,p("div",{className:"ehx-favexp-field"},[p("span",{textContent:l("fav.delay")}),i]),d]),c,p("div",{className:"ehx-favexp-status"},[u,_]),f,h]),X=p("div",{className:"ehx-favexp-footer"},[m,p("div",{className:"ehx-favexp-footer-spacer"}),x,v,g,A]),j=Ht({title:l("fav.title"),size:"lg",content:O,footer:[X],onClose:()=>{Mo(),Be&&(Be.abort(),Be=null),ut===j&&(ut=null)}});ut=j,j.open()}function Nf(e){const t=document.querySelector("#nb");if(t){const r=p("a",{href:"#",textContent:l("fav.exportBtn"),onClick:a=>{a.preventDefault(),Io()}});r.setAttribute("role","button");const o=p("div",{dataset:{ehxFavExport:"1"}},[r]);t.appendChild(o),e.onCleanup(()=>{o.remove()});return}const n=document.querySelector(".ido > .nosel");if(n){_t({mode:"adopted"});const r=H({label:l("fav.exportBtn"),size:"sm",variant:"outline",onClick:()=>Io()}),o=zt([r],{theme:"dark"});o.dataset.ehxFavExport="1",o.style.display="inline-flex",o.style.margin="4px",n.appendChild(o),e.onCleanup(()=>{o.remove()})}}const Lf=[rf,_u,b_,Y_,Uu,Op,{id:"favorites.export",name:()=>l("mod.favorites.export.name"),description:()=>l("mod.favorites.export.desc"),sites:["exhentai","ehentai"],pages:["favorites"],defaultEnabled:!0,mount(e){Nf(e),e.onCleanup(()=>{Zs()})},unmount(){Zs()},menuCommands(){return[{id:"favorites.export.open",label:()=>l("fav.exportBtn"),action:Io}]}}];function Mf(){ud(),fd(Lf),gd(),Bt(()=>{Cr(),Ks()?.rerender()});const e=()=>{Ya(),Cr(),Or()};document.readyState==="loading"?document.addEventListener("DOMContentLoaded",e,{once:!0}):e()}Mf()})();

  } catch (error) {
    console.error("[EHX] failed to start", error);
  }
})();
