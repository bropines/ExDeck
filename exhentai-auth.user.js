// ==UserScript==
// @name         ExHentai Auth Guard
// @namespace    https://github.com/bropines/exhentai-auth-userscript
// @version      1.1.0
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
(function(){"use strict";function Mo(){return typeof GM_cookie<"u"&&typeof GM_cookie.list=="function"&&typeof GM_cookie.set=="function"}function Ws(e,t){try{return typeof GM_getValue!="function"?t:GM_getValue(e,t)}catch{return t}}function Ks(e,t){try{typeof GM_setValue=="function"&&GM_setValue(e,t)}catch{}}function pt(e){try{if(typeof GM_setClipboard=="function")return GM_setClipboard(e),!0}catch{}return!1}function Hn(e){return new Promise(t=>{if(!Mo()||!GM_cookie){t(null);return}try{GM_cookie.list(e,(n,r)=>{if(r||!Array.isArray(n)){t(null);return}t(n)})}catch{t(null)}})}function Vs(e){return new Promise(t=>{if(!Mo()||!GM_cookie){t(!1);return}try{GM_cookie.set(e,n=>t(!n))}catch{t(!1)}})}function nn(e){return new Promise((t,n)=>{if(typeof GM_xmlhttpRequest!="function"){n(new Error("GM_xmlhttpRequest unavailable"));return}GM_xmlhttpRequest({withCredentials:!0,timeout:15e3,...e,onload:r=>t(r),onerror:()=>n(new Error("Network request failed")),ontimeout:()=>n(new Error("Request timed out"))})})}function Gs(e,t){try{if(typeof GM_registerMenuCommand=="function")return GM_registerMenuCommand(e,t)}catch{}return null}function Ys(e){if(e!==null)try{typeof GM_unregisterMenuCommand=="function"&&GM_unregisterMenuCommand(e)}catch{}}function Xs(e,t){console.warn(`[EHX:${e}] ${t}`)}function Js(e,t,n){n!==void 0?console.error(`[EHX:${e}] ${t}`,n):console.error(`[EHX:${e}] ${t}`)}function be(e=location.hostname){const t=e.toLowerCase();return t==="exhentai.org"||t.endsWith(".exhentai.org")?"exhentai":t==="forums.e-hentai.org"?"forums":t==="e-hentai.org"||t.endsWith(".e-hentai.org")?"ehentai":"other"}const Qs=new Set(["/doujinshi","/manga","/artistcg","/gamecg","/western","/non-h","/imageset","/cosplay","/asianporn","/misc"]);function Ro(e=location){const t=be(e.hostname),n=e.pathname;if(n.includes("/bounce_login.php"))return"bounceLogin";if(n.startsWith("/uconfig.php"))return"uconfig";if(n.startsWith("/mytags"))return"mytags";if(n.startsWith("/favorites.php"))return"favorites";if(n.startsWith("/torrents.php")||n.startsWith("/gallerytorrents.php"))return"torrents";if(n.startsWith("/toplist.php"))return"toplist";if(t==="forums")return/[?&]act=Login/i.test(e.search)?"forumLogin":"forum";if(t==="exhentai"||t==="ehentai"){if(/^\/g\/\d+\/[a-f0-9]+/i.test(n))return"galleryDetail";if(/^\/s\/[a-f0-9]+\/\d+-\d+/i.test(n))return"reader";if(/^\/mpv\/\d+\/[a-f0-9]+/i.test(n))return"mpv";if(n==="/"||n==="/watched"||n==="/popular"||Qs.has(n.toLowerCase())||n.startsWith("/tag/")||n.startsWith("/uploader/"))return"galleryList"}return"other"}function Io(e=document){return e.querySelector("div.itg.gld")?"t":e.querySelector("table.itg.glte")?"e":e.querySelector("table.itg.gltc")?"l":e.querySelector("table.itg.gltm")?e.querySelector('.searchnav select option[selected], [onchange*="inline_set=dm_"] option:checked')?.value==="p"?"p":"m":null}function Do(e){return e==="galleryList"||e==="favorites"}function Ho(e){try{const t=new URL(e);if(t.protocol!=="https:")return!1;const n=be(t.hostname);return n==="exhentai"||n==="ehentai"||n==="forums"}catch{return!1}}const On=new Set;function ke(e,t){const n=Ws(e,void 0);if(n==null)return t;if(typeof n=="string"&&typeof t!="string")try{return JSON.parse(n)}catch{return t}return n}function xe(e,t){Ks(e,t===null||typeof t=="string"||typeof t=="number"||typeof t=="boolean"?t:JSON.stringify(t));for(const r of On)try{r(e,t)}catch{}}function Zs(e){return On.add(e),()=>On.delete(e)}function ot(e,t,n){return ke(`mod.${e}.${t}`,n)}function Fe(e,t,n){xe(`mod.${e}.${t}`,n)}function rn(e,t){const n=ke(`mod.${e}.state`,{});return{...t,...n&&typeof n=="object"?n:{}}}function zn(e,t,n){const r={...rn(e,t),...n};return xe(`mod.${e}.state`,r),r}const el={close:"Close",dismiss:"Dismiss",notifications:"Notifications",search:"Search",noResults:"Nothing found",colorShade:"Shade",colorHue:"Hue",colorPick:"Pick from the screen",preview:"Preview",viewer:"Image viewer",previous:"Previous image",next:"Next image",imageFailed:"The image did not load",expand:"Show labels",collapse:"Icons only",sections:"Sections"};let b="uik";const on={prefix:b,strings:{},icons:null,root:null,container:null,followFullscreen:!0,hostZIndex:2147483e3},tl=/^[a-z][a-z0-9]*$/;function nl(e){if(e.prefix!==void 0){if(!tl.test(e.prefix))throw new Error(`pinus-ui-kit: bad prefix "${e.prefix}"`);b=e.prefix}Object.assign(on,e,{prefix:b,strings:{...on.strings,...e.strings??{}}})}function It(){return on}function Re(e){return e==null?"":typeof e=="function"?e():e}function Dt(e){return Re(on.strings[e]??el[e])}const rl="__P__",ol=e=>e.startsWith("--")?e:e.replace(/[A-Z]/g,t=>`-${t.toLowerCase()}`);function Oo(e,t,n){let r=`${n}${e} {
`;for(const[o,a]of Object.entries(t))r+=`${n}  ${ol(o)}: ${a};
`;return`${r}${n}}
`}function re(e){let t="";for(const[n,r]of Object.entries(e))if(n.startsWith("@media")||n.startsWith("@supports")||n.startsWith("@keyframes")||n.startsWith("@container")){t+=`${n} {
`;for(const[o,a]of Object.entries(r))t+=Oo(o,a,"  ");t+=`}
`}else t+=Oo(n,r,"");return t}function qn(e,t){return e.split(rl).join(t)}const al=e=>/HTML$/.test(e);function zo(e,t){for(const n of t)n==null||n===!1||n===""||e.appendChild(typeof n=="string"?document.createTextNode(n):n)}function p(e,t={},n=[]){const r=document.createElement(e);for(const[o,a]of Object.entries(t))if(a!==void 0){if(al(o))throw new Error(`pinus-ui-kit: el() does not take ${o}`);if(o==="style"&&typeof a=="object"&&a!==null)Object.assign(r.style,a);else if(o==="dataset"&&typeof a=="object"&&a!==null)for(const[i,s]of Object.entries(a))r.dataset[i]=String(s);else o.startsWith("on")&&typeof a=="function"?r.addEventListener(o.slice(2).toLowerCase(),a):r[o]=a}return zo(r,n),r}const il="http://www.w3.org/2000/svg";function at(e,t={},n=[]){const r=document.createElementNS(il,e);for(const[o,a]of Object.entries(t))if(a!==void 0){if(o==="style")throw new Error("pinus-ui-kit: svgEl() does not take a style attribute");r.setAttribute(o,String(a))}return zo(r,n),r}const Bn=e=>!!e&&e.nodeType===1,Z=e=>["path",{d:e}],sl={x:[Z("M18 6 6 18"),Z("m6 6 12 12")],check:[Z("M20 6 9 17l-5-5")],"chevron-down":[Z("m6 9 6 6 6-6")],"chevron-up":[Z("m18 15-6-6-6 6")],"chevron-left":[Z("m15 18-6-6 6-6")],"chevron-right":[Z("m9 18 6-6-6-6")],"chevrons-up-down":[Z("m7 15 5 5 5-5"),Z("m7 9 5-5 5 5")],search:[["circle",{cx:11,cy:11,r:8}],Z("m21 21-4.3-4.3")],"loader-circle":[Z("M21 12a9 9 0 1 1-6.219-8.56")],"circle-x":[["circle",{cx:12,cy:12,r:10}],Z("m15 9-6 6"),Z("m9 9 6 6")],"triangle-alert":[Z("m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3"),Z("M12 9v4"),Z("M12 17h.01")],info:[["circle",{cx:12,cy:12,r:10}],Z("M12 16v-4"),Z("M12 8h.01")],pipette:[Z("m2 22 1-1h3l9-9"),Z("M3 21v-3l9-9"),Z("m15 6 3.4-3.4a2.1 2.1 0 1 1 3 3L18 9l.4.4a2.1 2.1 0 1 1-3 3l-3.8-3.8a2.1 2.1 0 1 1 3-3l.4.4Z")],copy:[["rect",{width:14,height:14,x:8,y:8,rx:2,ry:2}],Z("M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2")],plus:[Z("M5 12h14"),Z("M12 5v14")],minus:[Z("M5 12h14")],eye:[Z("M2.062 12.348a1 1 0 0 1 0-.696 10.75 10.75 0 0 1 19.876 0 1 1 0 0 1 0 .696 10.75 10.75 0 0 1-19.876 0"),["circle",{cx:12,cy:12,r:3}]],menu:[Z("M4 12h16"),Z("M4 6h16"),Z("M4 18h16")],"panel-left":[["rect",{width:18,height:18,x:3,y:3,rx:2}],Z("M9 3v18")],image:[["rect",{width:18,height:18,x:3,y:3,rx:2,ry:2}],["circle",{cx:9,cy:9,r:2}],Z("m21 15-3.086-3.086a2 2 0 0 0-2.828 0L6 21")]};function ll(e,t){const n=sl[e];if(!n)return null;const r=at("svg",{class:t,xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor","stroke-width":2,"stroke-linecap":"round","stroke-linejoin":"round","aria-hidden":"true"});for(const[o,a]of n)r.appendChild(at(o,a));return r}function cl(e,t){for(const n of t.split(/\s+/))n&&e.classList.add(n)}function he(e,t){const n=[`${b}-ui-icon`,t].filter(Boolean).join(" "),r=It().icons?.(e,n);return r?(cl(r,n),r):ll(e,n)??at("svg",{class:n,viewBox:"0 0 24 24","aria-hidden":"true"})}function J(e,t,n){return{id:e,order:t,css:n}}const Fn=new Map,Un=new Map,jn=new Set;let dl=1e4;function qo(){jn.forEach(e=>e.update())}function ae(...e){let t=!1;for(const n of e)Fn.has(n.id)||(Fn.set(n.id,n),t=!0);t&&qo()}function ul(e,t){const n=Un.get(e);n?.css!==t&&(Un.set(e,{id:e,order:n?.order??dl++,css:t}),qo())}function Bo(){const e=[...Fn.values()].sort((n,r)=>n.order-r.order).map(n=>n.css),t=[...Un.values()].sort((n,r)=>n.order-r.order).map(n=>n.css);return qn([...e,...t].join(`
`),b)}function Fo(e){return jn.add(e),e.update(),()=>jn.delete(e)}function ce(...e){return e.filter(Boolean).join(" ")}let pl=0;function Wn(e="ui"){return`${e}-${++pl}`}function Kn(e){const t=typeof e=="function"?e():e;return Array.isArray(t)?t:[t]}function _l(e){return Kn(e).filter(t=>!!t)}function Uo(){let e=document.activeElement;for(;e?.shadowRoot?.activeElement;)e=e.shadowRoot.activeElement;return e}function fl(){return typeof window.matchMedia=="function"&&window.matchMedia("(prefers-reduced-motion: reduce)").matches}function hl(e){const t=[];let n=0,r=0;for(let o=0;o<e.length;o++){const a=e[o];a==="("?n++:a===")"?n--:a===","&&n===0&&(t.push(e.slice(r,o).trim()),r=o+1)}return t.push(e.slice(r).trim()),t}function gl(e,t=b){const n=`.${t}-ui-`,r=qn(":is(.__P__-scope, .__P__-scope *)",t);return e.replace(/([^{};]+)\{/g,(o,a)=>{const i=/^(\s*)([\s\S]*?)(\s*)$/.exec(a),s=i?.[1]??"",u=i?.[2]??"",c=i?.[3]??"";if(!u||u.startsWith("@")||!u.includes(n))return o;const d=hl(u).map(_=>_.startsWith(n)?_.replace(/^\.[\w-]+/,f=>f+r):_);return`${s}${d.join(", ")}${c}{`})}const Ke=(e,t,n=2)=>`url("data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="${t}" stroke-width="${n}" stroke-linecap="round" stroke-linejoin="round">${e}</svg>`)}")`,Vn='<path d="m6 9 6 6 6-6"/>',Gn='<path d="M20 6 9 17l-5-5"/>',Yn='<path d="M5 12h14"/>',jo="Inter, ui-sans-serif, system-ui, -apple-system, 'Segoe UI', Roboto, 'Helvetica Neue', Arial, 'Noto Sans', sans-serif",an={"--__P__-background":"#09090b","--__P__-foreground":"#fafafa","--__P__-card":"#09090b","--__P__-card-foreground":"#fafafa","--__P__-popover":"#09090b","--__P__-popover-foreground":"#fafafa","--__P__-primary":"#fafafa","--__P__-primary-foreground":"#18181b","--__P__-secondary":"#27272a","--__P__-secondary-foreground":"#fafafa","--__P__-muted":"#27272a","--__P__-muted-foreground":"#a1a1aa","--__P__-accent":"#27272a","--__P__-accent-foreground":"#fafafa","--__P__-destructive":"#7f1d1d","--__P__-destructive-foreground":"#fafafa","--__P__-danger":"#f87171","--__P__-success":"#22c55e","--__P__-warning":"#f59e0b","--__P__-border":"#27272a","--__P__-input":"#27272a","--__P__-ring":"#d4d4d8","--__P__-overlay":"rgba(0, 0, 0, 0.8)","--__P__-shadow":"0 10px 15px -3px rgba(0,0,0,0.4), 0 4px 6px -4px rgba(0,0,0,0.4)","--__P__-chevron":Ke(Vn,"#a1a1aa"),"--__P__-check":Ke(Gn,"#18181b",3),"--__P__-dash":Ke(Yn,"#18181b",3),colorScheme:"dark"},Xn={"--__P__-background":"#ffffff","--__P__-foreground":"#09090b","--__P__-card":"#ffffff","--__P__-card-foreground":"#09090b","--__P__-popover":"#ffffff","--__P__-popover-foreground":"#09090b","--__P__-primary":"#18181b","--__P__-primary-foreground":"#fafafa","--__P__-secondary":"#f4f4f5","--__P__-secondary-foreground":"#18181b","--__P__-muted":"#f4f4f5","--__P__-muted-foreground":"#71717a","--__P__-accent":"#f4f4f5","--__P__-accent-foreground":"#18181b","--__P__-destructive":"#ef4444","--__P__-destructive-foreground":"#fafafa","--__P__-danger":"#dc2626","--__P__-success":"#16a34a","--__P__-warning":"#d97706","--__P__-border":"#e4e4e7","--__P__-input":"#e4e4e7","--__P__-ring":"#18181b","--__P__-overlay":"rgba(0, 0, 0, 0.5)","--__P__-shadow":"0 10px 15px -3px rgba(0,0,0,0.1), 0 4px 6px -4px rgba(0,0,0,0.1)","--__P__-chevron":Ke(Vn,"#71717a"),"--__P__-check":Ke(Gn,"#fafafa",3),"--__P__-dash":Ke(Yn,"#fafafa",3),colorScheme:"light"},Wo=(e,t)=>{const n={};for(const[r,o]of Object.entries(e))r.startsWith("--")&&(n[qn(r,t)]=o);return n};function ml(e,t=b){return Wo(e==="light"?Xn:an,t)}const bl=jo;function xl(e,t,n=b){return Wo({"--__P__-chevron":Ke(Vn,t),"--__P__-check":Ke(Gn,e,3),"--__P__-dash":Ke(Yn,e,3)},n)}const vl=J("token",10,re({":host, .__P__-scope, .__P__-tokens":{...an,"--__P__-radius":"8px","--__P__-font":jo},':host([data-theme="light"]), :is(.__P__-scope, .__P__-tokens):is([data-theme="light"], .__P__-theme-light)':Xn,':is(.__P__-scope, .__P__-tokens):is([data-theme="dark"], .__P__-theme-dark)':an})),yl=J("theme-extra",15,re({':host([data-theme="dark"])':an,"@media (prefers-color-scheme: light)":{':host([data-theme="system"]), :is(.__P__-scope, .__P__-tokens)[data-theme="system"]':Xn}})),ue=e=>`:host ${e}, .__P__-scope ${e}`,Ko=`${ue("*")}, ${ue("*::before")}, ${ue("*::after")}`,wl=J("base",20,re({":host":{all:"initial"},":host, .__P__-scope":{fontFamily:"var(--__P__-font)",fontSize:"14px",fontWeight:400,lineHeight:1.5,letterSpacing:"normal",textAlign:"left",textTransform:"none",color:"var(--__P__-foreground)",WebkitFontSmoothing:"antialiased",MozOsxFontSmoothing:"grayscale"},[Ko]:{boxSizing:"border-box",borderWidth:0,borderStyle:"solid",borderColor:"var(--__P__-border)"},[ue("*")]:{scrollbarWidth:"thin",scrollbarColor:"var(--__P__-border) transparent"},[ue("*::-webkit-scrollbar")]:{width:"10px",height:"10px"},[ue("*::-webkit-scrollbar-track")]:{background:"transparent"},[ue("*::-webkit-scrollbar-button")]:{display:"none"},[ue("*::-webkit-scrollbar-thumb")]:{background:"var(--__P__-border)",borderRadius:"9999px",border:"3px solid transparent",backgroundClip:"padding-box"},[ue("*::-webkit-scrollbar-thumb:hover")]:{backgroundColor:"var(--__P__-muted-foreground)"},[ue(":where(button, input, select, textarea)")]:{font:"inherit",color:"inherit",letterSpacing:"inherit",textTransform:"none",textShadow:"none",boxShadow:"none",margin:0,padding:0,background:"transparent",minWidth:0,minHeight:0,maxWidth:"none",float:"none"},[ue(":where(button)")]:{cursor:"pointer",lineHeight:"inherit"},[ue(":where(h1, h2, h3, h4, h5, h6, p, ul, ol, figure)")]:{margin:0,padding:0,font:"inherit"},[ue(":where(a)")]:{color:"inherit",textDecoration:"inherit"},[ue(":focus-visible")]:{outline:"2px solid var(--__P__-ring)",outlineOffset:"2px"},[ue(":focus:not(:focus-visible)")]:{outline:"none"},[ue("svg.__P__-ui-icon")]:{display:"inline-block",width:"16px",height:"16px",flexShrink:0,fill:"none",stroke:"currentColor",pointerEvents:"none"},[ue(".__P__-ui-spin")]:{animation:"__P__-ui-spin 1s linear infinite"},[ue(".__P__-ui-sr-only")]:{position:"absolute",width:"1px",height:"1px",padding:0,margin:"-1px",overflow:"hidden",clip:"rect(0, 0, 0, 0)",whiteSpace:"nowrap"},[ue(".__P__-ui-muted")]:{color:"var(--__P__-muted-foreground)"},[ue(".__P__-ui-stack")]:{display:"flex",flexDirection:"column",gap:"16px"},[ue(".__P__-ui-row")]:{display:"flex",alignItems:"center",flexWrap:"wrap",gap:"8px"},"@keyframes __P__-ui-spin":{to:{transform:"rotate(360deg)"}},"@keyframes __P__-ui-fade-in":{from:{opacity:0},to:{opacity:1}},"@keyframes __P__-ui-pop-in":{from:{opacity:0,transform:"scale(0.96)"},to:{opacity:1,transform:"scale(1)"}},"@keyframes __P__-ui-slide-up":{from:{opacity:0,transform:"translateY(16px)"},to:{opacity:1,transform:"translateY(0)"}},"@media (prefers-reduced-motion: reduce)":{[Ko]:{animationDuration:"0.01ms !important",transitionDuration:"0.01ms !important"}}})),Vo=[J("viewport",0,`:host, :root { --__P__-vh: 1vh; }
@supports (height: 1dvh) {
  :host, :root { --__P__-vh: 1dvh; }
}
`),vl,yl,wl],Jn=(e,t)=>`color-mix(in srgb, var(${e}) ${t}%, transparent)`,Go=J("button",100,re({".__P__-ui-btn":{display:"inline-flex",alignItems:"center",justifyContent:"center",gap:"8px",height:"36px",padding:"0 16px",borderRadius:"calc(var(--__P__-radius) - 2px)",border:"1px solid transparent",fontSize:"14px",fontWeight:500,lineHeight:1,whiteSpace:"nowrap",textDecoration:"none",userSelect:"none",cursor:"pointer",transition:"background-color 0.15s, color 0.15s, border-color 0.15s, opacity 0.15s"},'.__P__-ui-btn:disabled, .__P__-ui-btn[aria-disabled="true"]':{opacity:.5,pointerEvents:"none"},".__P__-ui-btn[data-loading]":{opacity:.7},".__P__-ui-btn--default":{background:"var(--__P__-primary)",color:"var(--__P__-primary-foreground)",boxShadow:"0 1px 2px rgba(0,0,0,0.1)"},".__P__-ui-btn--default:hover":{background:Jn("--__P__-primary",90)},".__P__-ui-btn--secondary":{background:"var(--__P__-secondary)",color:"var(--__P__-secondary-foreground)"},".__P__-ui-btn--secondary:hover":{background:Jn("--__P__-secondary",80)},".__P__-ui-btn--outline":{background:"var(--__P__-background)",color:"var(--__P__-foreground)",borderColor:"var(--__P__-input)",boxShadow:"0 1px 2px rgba(0,0,0,0.05)"},".__P__-ui-btn--outline:hover, .__P__-ui-btn--ghost:hover":{background:"var(--__P__-accent)",color:"var(--__P__-accent-foreground)"},".__P__-ui-btn--ghost":{background:"transparent",color:"var(--__P__-foreground)"},".__P__-ui-btn--destructive":{background:"var(--__P__-destructive)",color:"var(--__P__-destructive-foreground)"},".__P__-ui-btn--destructive:hover":{background:Jn("--__P__-destructive",90)},".__P__-ui-btn--link":{background:"transparent",color:"var(--__P__-primary)",textUnderlineOffset:"4px",padding:"0 4px"},".__P__-ui-btn--link:hover":{textDecoration:"underline"},".__P__-ui-btn--size-sm":{height:"32px",padding:"0 12px",fontSize:"13px",gap:"6px"},".__P__-ui-btn--size-lg":{height:"40px",padding:"0 32px"},".__P__-ui-btn--size-icon":{width:"36px",padding:0},".__P__-ui-btn__spinner + .__P__-ui-icon":{display:"none"}})),Qn={display:"flex",width:"100%",height:"36px",padding:"4px 12px",border:"1px solid var(--__P__-input)",borderRadius:"calc(var(--__P__-radius) - 2px)",background:"transparent",color:"var(--__P__-foreground)",fontSize:"14px",lineHeight:"20px",boxShadow:"0 1px 2px rgba(0,0,0,0.05)",outline:"none",transition:"border-color 0.15s, box-shadow 0.15s"},Zn=e=>({[`${e}::placeholder`]:{color:"var(--__P__-muted-foreground)",opacity:1},[`${e}:focus-visible`]:{outline:"none",borderColor:"var(--__P__-ring)",boxShadow:"0 0 0 1px var(--__P__-ring)"},[`${e}:disabled`]:{cursor:"not-allowed",opacity:.5},[`${e}[aria-invalid="true"]`]:{borderColor:"var(--__P__-danger)"},[`${e}[aria-invalid="true"]:focus-visible`]:{boxShadow:"0 0 0 1px var(--__P__-danger)"}}),er=J("input",110,re({".__P__-ui-input":Qn,...Zn(".__P__-ui-input"),'.__P__-ui-input[type="file"]':{padding:"6px 12px",fontSize:"13px"},".__P__-ui-input::file-selector-button":{border:0,background:"transparent",color:"var(--__P__-foreground)",fontWeight:500,marginRight:"8px"}})),Pl=J("textarea",120,re({".__P__-ui-textarea":{...Qn,height:"auto",minHeight:"60px",padding:"8px 12px",resize:"vertical",fontFamily:"inherit"},...Zn(".__P__-ui-textarea")})),kl=J("select",130,re({".__P__-ui-select":{...Qn,appearance:"none",WebkitAppearance:"none",paddingRight:"32px",backgroundImage:"var(--__P__-chevron)",backgroundRepeat:"no-repeat",backgroundPosition:"right 10px center",backgroundSize:"16px",cursor:"pointer",textOverflow:"ellipsis",whiteSpace:"nowrap",overflow:"hidden",minWidth:0},...Zn(".__P__-ui-select"),".__P__-ui-select option":{background:"var(--__P__-popover)",color:"var(--__P__-popover-foreground)"},"@supports (appearance: base-select)":{".__P__-ui-select, .__P__-ui-select::picker(select)":{appearance:"base-select"},".__P__-ui-select":{display:"flex",alignItems:"center"},".__P__-ui-select selectedcontent, .__P__-ui-select > button":{display:"block",minWidth:0,overflow:"hidden",textOverflow:"ellipsis",whiteSpace:"nowrap"},".__P__-ui-select::picker-icon":{display:"none"},".__P__-ui-select::picker(select)":{marginBlock:"4px",padding:"4px",border:"1px solid var(--__P__-border)",borderRadius:"var(--__P__-radius)",background:"var(--__P__-popover)",color:"var(--__P__-popover-foreground)",boxShadow:"var(--__P__-shadow)",maxHeight:"min(320px, calc(60 * var(--__P__-vh, 1vh)))",overflowY:"auto",scrollbarWidth:"thin"},".__P__-ui-select option":{display:"flex",alignItems:"center",gap:"8px",minHeight:"32px",padding:"6px 8px",borderRadius:"calc(var(--__P__-radius) - 2px)",background:"transparent",fontSize:"14px",cursor:"pointer"},".__P__-ui-select option:is(:hover, :focus-visible)":{background:"var(--__P__-accent)",color:"var(--__P__-accent-foreground)",outline:"none"},".__P__-ui-select option:checked":{fontWeight:500},".__P__-ui-select option::checkmark":{order:1,marginLeft:"auto",color:"var(--__P__-primary)"},".__P__-ui-select option:disabled":{opacity:.5,cursor:"default"}}})),Sl=J("switch",150,re({".__P__-ui-switch":{display:"inline-flex",alignItems:"center",flexShrink:0,width:"36px",height:"20px",border:"2px solid transparent",borderRadius:"9999px",background:"var(--__P__-input)",boxShadow:"0 1px 2px rgba(0,0,0,0.05)",cursor:"pointer",transition:"background-color 0.15s"},'.__P__-ui-switch[aria-checked="true"]':{background:"var(--__P__-primary)"},".__P__-ui-switch:disabled":{cursor:"not-allowed",opacity:.5},".__P__-ui-switch__thumb":{display:"block",width:"16px",height:"16px",borderRadius:"9999px",background:"var(--__P__-background)",boxShadow:"0 1px 3px rgba(0,0,0,0.3)",pointerEvents:"none",transition:"transform 0.15s"},'.__P__-ui-switch[aria-checked="true"] .__P__-ui-switch__thumb':{transform:"translateX(16px)"}})),Yo=J("field",170,re({".__P__-ui-label":{display:"inline-block",fontSize:"14px",fontWeight:500,lineHeight:1,color:"var(--__P__-foreground)",cursor:"default"},".__P__-ui-label[for]":{cursor:"pointer"},".__P__-ui-label__required":{color:"var(--__P__-danger)"},".__P__-ui-field":{display:"flex",flexDirection:"column",gap:"8px"},".__P__-ui-field--horizontal":{flexDirection:"row",alignItems:"flex-start",gap:"12px"},".__P__-ui-field--horizontal > .__P__-ui-checkbox":{marginTop:"1px"},".__P__-ui-field__text":{display:"flex",flexDirection:"column",gap:"6px",minWidth:0,paddingTop:"1px"},".__P__-ui-field__description":{fontSize:"13px",lineHeight:1.4,color:"var(--__P__-muted-foreground)"},".__P__-ui-field__error":{fontSize:"13px",fontWeight:500,lineHeight:1.4,color:"var(--__P__-danger)"},".__P__-ui-field__error[hidden]":{display:"none"}})),Xo=J("card",180,re({".__P__-ui-card":{display:"flex",flexDirection:"column",border:"1px solid var(--__P__-border)",borderRadius:"calc(var(--__P__-radius) + 4px)",background:"var(--__P__-card)",color:"var(--__P__-card-foreground)",boxShadow:"0 1px 3px rgba(0,0,0,0.1)"},".__P__-ui-card__header":{display:"flex",alignItems:"flex-start",justifyContent:"space-between",gap:"12px",padding:"24px"},".__P__-ui-card__heading":{display:"flex",flexDirection:"column",gap:"6px",minWidth:0},".__P__-ui-card__title":{fontSize:"16px",fontWeight:600,lineHeight:1.2,letterSpacing:"-0.01em"},".__P__-ui-card__description":{fontSize:"14px",color:"var(--__P__-muted-foreground)"},".__P__-ui-card__content":{padding:"0 24px 24px"},".__P__-ui-card__footer":{display:"flex",alignItems:"center",gap:"8px",padding:"0 24px 24px"},".__P__-ui-card > .__P__-ui-card__content:first-child":{paddingTop:"24px"}})),Jo=e=>({background:`color-mix(in srgb, var(${e}) 15%, transparent)`,color:`var(${e})`,borderColor:`color-mix(in srgb, var(${e}) 30%, transparent)`}),Cl=J("badge",190,re({".__P__-ui-badge":{display:"inline-flex",alignItems:"center",gap:"4px",padding:"2px 10px",border:"1px solid transparent",borderRadius:"calc(var(--__P__-radius) - 2px)",fontSize:"12px",fontWeight:600,lineHeight:"16px",whiteSpace:"nowrap"},".__P__-ui-badge svg.__P__-ui-icon":{width:"12px",height:"12px"},".__P__-ui-badge--default":{background:"var(--__P__-primary)",color:"var(--__P__-primary-foreground)"},".__P__-ui-badge--secondary":{background:"var(--__P__-secondary)",color:"var(--__P__-secondary-foreground)"},".__P__-ui-badge--outline":{borderColor:"var(--__P__-border)",color:"var(--__P__-foreground)"},".__P__-ui-badge--destructive":{background:"var(--__P__-destructive)",color:"var(--__P__-destructive-foreground)"},".__P__-ui-badge--success":Jo("--__P__-success"),".__P__-ui-badge--warning":Jo("--__P__-warning")})),$l=J("tabs",210,re({".__P__-ui-tabs":{display:"flex",flexDirection:"column",gap:"8px"},".__P__-ui-tabs__list":{display:"inline-flex",alignItems:"center",alignSelf:"flex-start",maxWidth:"100%",overflowX:"auto",height:"36px",padding:"4px",borderRadius:"var(--__P__-radius)",background:"var(--__P__-muted)",color:"var(--__P__-muted-foreground)"},".__P__-ui-tabs__trigger":{display:"inline-flex",alignItems:"center",justifyContent:"center",height:"100%",padding:"0 12px",borderRadius:"calc(var(--__P__-radius) - 2px)",fontSize:"14px",fontWeight:500,whiteSpace:"nowrap",transition:"background-color 0.15s, color 0.15s"},".__P__-ui-tabs__trigger:hover":{color:"var(--__P__-foreground)"},'.__P__-ui-tabs__trigger[aria-selected="true"]':{background:"var(--__P__-background)",color:"var(--__P__-foreground)",boxShadow:"0 1px 3px rgba(0,0,0,0.2)"},".__P__-ui-tabs__trigger:disabled":{opacity:.5,pointerEvents:"none"},".__P__-ui-tabs__panel":{outline:"none"},".__P__-ui-tabs__panel:focus-visible":{outline:"2px solid var(--__P__-ring)",outlineOffset:"2px"},".__P__-ui-tabs__panel[hidden]":{display:"none"}})),tr={overlay:100,modal:110,toast:200},El=J("dialog",220,re({".__P__-ui-overlay":{position:"fixed",inset:0,zIndex:tr.overlay,background:"var(--__P__-overlay)",animation:"__P__-ui-fade-in 0.15s ease-out"},".__P__-ui-dialog":{position:"fixed",inset:0,zIndex:tr.modal,display:"flex",flexDirection:"column",gap:"16px",width:"calc(100% - 32px)",height:"fit-content",maxHeight:"calc(calc(100 * var(--__P__-vh, 1vh)) - 32px)",margin:"auto",padding:"24px",border:"1px solid var(--__P__-border)",borderRadius:"var(--__P__-radius)",background:"var(--__P__-background)",color:"var(--__P__-foreground)",boxShadow:"var(--__P__-shadow)",outline:"none",animation:"__P__-ui-pop-in 0.15s ease-out"},".__P__-ui-dialog--sm":{maxWidth:"400px"},".__P__-ui-dialog--md":{maxWidth:"512px"},".__P__-ui-dialog--lg":{maxWidth:"720px"},".__P__-ui-dialog--xl":{maxWidth:"960px"},".__P__-ui-dialog__header":{display:"flex",flexDirection:"column",gap:"6px",paddingRight:"24px"},".__P__-ui-dialog__title":{fontSize:"18px",fontWeight:600,lineHeight:1.2,letterSpacing:"-0.01em"},".__P__-ui-dialog__description":{fontSize:"14px",color:"var(--__P__-muted-foreground)"},".__P__-ui-dialog__body":{flex:"1 1 auto",minHeight:0,overflowY:"auto",margin:"0 -4px",padding:"0 4px"},".__P__-ui-dialog__footer":{display:"flex",flexWrap:"wrap",justifyContent:"flex-end",gap:"8px"},".__P__-ui-dialog__footer[hidden]":{display:"none"},".__P__-ui-dialog__close":{position:"absolute",top:"16px",right:"16px",display:"inline-flex",padding:"2px",borderRadius:"4px",color:"var(--__P__-foreground)",opacity:.7,transition:"opacity 0.15s"},".__P__-ui-dialog__close:hover":{opacity:1},"@media (max-width: 640px)":{".__P__-ui-dialog__footer":{flexDirection:"column-reverse",alignItems:"stretch"}}})),Tl=J("toast",260,re({".__P__-ui-toaster":{position:"fixed",right:"16px",bottom:"16px",zIndex:tr.toast,display:"flex",flexDirection:"column",gap:"8px",width:"360px",maxWidth:"calc(100vw - 32px)",margin:0,padding:0,listStyle:"none",pointerEvents:"none"},".__P__-ui-toast":{position:"relative",display:"flex",alignItems:"flex-start",gap:"12px",padding:"14px 36px 14px 16px",border:"1px solid var(--__P__-border)",borderRadius:"var(--__P__-radius)",background:"var(--__P__-background)",color:"var(--__P__-foreground)",boxShadow:"var(--__P__-shadow)",pointerEvents:"auto",animation:"__P__-ui-slide-up 0.2s ease-out",transition:"opacity 0.15s, transform 0.15s"},'.__P__-ui-toast[data-state="closed"]':{opacity:0,transform:"translateX(16px)"},".__P__-ui-toast--destructive":{background:"var(--__P__-destructive)",color:"var(--__P__-destructive-foreground)",borderColor:"var(--__P__-destructive)"},".__P__-ui-toast__icon":{marginTop:"2px"},".__P__-ui-toast--success .__P__-ui-toast__icon":{color:"var(--__P__-success)"},".__P__-ui-toast--warning .__P__-ui-toast__icon":{color:"var(--__P__-warning)"},".__P__-ui-toast__text":{display:"flex",flexDirection:"column",gap:"2px",flex:1,minWidth:0},".__P__-ui-toast__title":{fontSize:"14px",fontWeight:600},".__P__-ui-toast__description":{fontSize:"13px",opacity:.85,overflowWrap:"anywhere"},".__P__-ui-toast__close":{position:"absolute",top:"8px",right:"8px",display:"inline-flex",padding:"2px",borderRadius:"4px",opacity:.6},".__P__-ui-toast__close:hover":{opacity:1},".__P__-ui-toast__close svg.__P__-ui-icon":{width:"14px",height:"14px"},"@media (max-width: 640px)":{".__P__-ui-toaster":{left:"16px",right:"16px",width:"auto"}}})),Al=J("progress",270,re({".__P__-ui-progress":{position:"relative",width:"100%",height:"8px",overflow:"hidden",borderRadius:"9999px",background:"color-mix(in srgb, var(--__P__-primary) 20%, transparent)"},".__P__-ui-progress__indicator":{width:"100%",height:"100%",background:"var(--__P__-primary)",transition:"transform 0.3s ease"},'.__P__-ui-progress[data-state="indeterminate"] .__P__-ui-progress__indicator':{width:"40%",animation:"__P__-ui-progress-slide 1.2s ease-in-out infinite"},"@keyframes __P__-ui-progress-slide":{from:{transform:"translateX(-100%)"},to:{transform:"translateX(250%)"}}})),Nl=J("emptyState",300,re({".__P__-ui-empty":{display:"flex",flexDirection:"column",alignItems:"center",justifyContent:"center",gap:"8px",padding:"32px 24px",border:"1px dashed var(--__P__-border)",borderRadius:"var(--__P__-radius)",textAlign:"center"},".__P__-ui-empty__icon":{display:"flex",alignItems:"center",justifyContent:"center",width:"48px",height:"48px",marginBottom:"8px",borderRadius:"9999px",background:"var(--__P__-muted)",color:"var(--__P__-muted-foreground)"},".__P__-ui-empty__icon svg.__P__-ui-icon":{width:"24px",height:"24px"},".__P__-ui-empty__title":{fontSize:"16px",fontWeight:600},".__P__-ui-empty__description":{maxWidth:"360px",fontSize:"14px",color:"var(--__P__-muted-foreground)"},".__P__-ui-empty__action":{marginTop:"8px"}}));function Qo(e){return e.nodeType===9}function Zo(e){return Qo(e)?e:e.ownerDocument}function Ll(e){if(!Array.isArray(e.adoptedStyleSheets))return null;const t=Zo(e).defaultView?.CSSStyleSheet;for(const n of[t,typeof CSSStyleSheet>"u"?void 0:CSSStyleSheet])if(n)try{const r=new n;if(typeof r.replaceSync=="function")return r}catch{}return null}function Ml(e,t,n){try{t.replaceSync(n);const r=e;return r.adoptedStyleSheets.includes(t)||(r.adoptedStyleSheets=[t,...r.adoptedStyleSheets]),!0}catch{return!1}}function Rl(e){return Qo(e)?e.head??e.documentElement:e}function ea(e,t,n="adopted",r){let o=null,a=null,i="none",s=!1;const u=d=>{const _=Zo(e);return a||(a=_.createElement("style"),a.id=t,r?.(a)),a.textContent!==d&&(a.textContent=d),a.isConnected||Rl(e).prepend(a),!0},c=d=>(o||(o=Ll(e)),!!o&&Ml(e,o,d));return{get via(){return i},write(d){if(n==="style-first"&&!s){u(d);const _=a?.sheet;if(d.trim()&&(!_||_.cssRules.length===0)&&c(d)){s=!0,a?.remove(),i="adopted";return}i="style";return}if(c(d)){i="adopted";return}u(d),i="style"}}}const Il=(e,t=0,n=1)=>Math.min(n,Math.max(t,e));function ta(e){const t=/^#?([0-9a-f]{3,8})$/i.exec(e.trim());if(!t||!t[1])return null;let n=t[1];if((n.length===3||n.length===4)&&(n=[...n].map(o=>o+o).join("")),n.length!==6&&n.length!==8)return null;const r=o=>parseInt(n.slice(o,o+2),16);return{r:r(0),g:r(2),b:r(4),a:n.length===8?r(6)/255:1}}function nr(e){const t=e.trim().toLowerCase();if(t==="white")return{r:255,g:255,b:255,a:1};if(t==="black")return{r:0,g:0,b:0,a:1};if(t.startsWith("#"))return ta(t);const n=/^rgba?\(\s*([\d.]+)(%?)\s*[,\s]\s*([\d.]+)(%?)\s*[,\s]\s*([\d.]+)(%?)\s*(?:[,/]\s*([\d.]+%?))?\s*\)$/.exec(t);if(!n)return null;const r=(i,s)=>Math.round(s?parseFloat(i??"0")*255/100:parseFloat(i??"0")),o=n[7];let a=o?o.endsWith("%")?parseFloat(o)/100:parseFloat(o):1;return Number.isFinite(a)||(a=1),{r:r(n[1],n[2]),g:r(n[3],n[4]),b:r(n[5],n[6]),a}}function na({r:e,g:t,b:n}){const r=o=>{const a=o/255;return a<=.03928?a/12.92:((a+.055)/1.055)**2.4};return .2126*r(e)+.7152*r(t)+.0722*r(n)}const rr=e=>Math.round(Il(e,0,255)).toString(16).padStart(2,"0");function or(e,t,n){const r=nr(e)??{r:0,g:0,b:0},o=nr(t)??{r:0,g:0,b:0};return`#${rr(r.r+(o.r-r.r)*n)}${rr(r.g+(o.g-r.g)*n)}${rr(r.b+(o.b-r.b)*n)}`}function Dl(e){const t=nr(e);return t&&na(t)>.4?"#111111":"#ffffff"}const Hl=[{id:"dark",label:"Dark",bg:"#111113",surface:"#1b1b1f",text:"#e6e6ea",accent:"#3ea6ff"},{id:"midnight",label:"Midnight (OLED black)",bg:"#000000",surface:"#0d0d0f",text:"#e4e4e7",accent:"#4cc2ff"},{id:"dim",label:"Dim blue",bg:"#15202b",surface:"#1c2a38",text:"#e1e8ed",accent:"#1d9bf0"},{id:"nord",label:"Nord",bg:"#2e3440",surface:"#3b4252",text:"#eceff4",accent:"#88c0d0"},{id:"dusk",label:"Dusk (violet)",bg:"#17141f",surface:"#221d2d",text:"#ece6f5",accent:"#c084fc"},{id:"forest",label:"Forest",bg:"#0f1712",surface:"#17221b",text:"#e3efe6",accent:"#4ade80"},{id:"rose",label:"Rose",bg:"#1a1215",surface:"#251a1e",text:"#f3e6ea",accent:"#fb7185"},{id:"coffee",label:"Coffee",bg:"#1c1714",surface:"#27201b",text:"#efe5da",accent:"#f0a35e"},{id:"sepia",label:"Sepia (light)",bg:"#efe6d6",surface:"#faf5eb",text:"#3d3326",accent:"#b5651d"},{id:"paper",label:"Soft light",bg:"#e9ecf0",surface:"#f6f7f9",text:"#1f2328",accent:"#0a7fd0"}],ar={blue:"#3b82f6",cyan:"#06b6d4",violet:"#8b5cf6"};function ra(e){const t=ta(e.bg);return t?na(t)<.3:!0}function oa(){return`${b}-root`}let Ie=null,ir=null;const Ol=new Map,aa=new WeakSet;let ia=!1;function zl(){return["all: initial","display: block","position: fixed","top: 0","left: 0","width: 0","height: 0","overflow: visible",`z-index: ${It().hostZIndex}`,`font: 400 14px/1.5 var(--${b}-font, system-ui, sans-serif)`,`color: var(--${b}-foreground, #fafafa)`].map(t=>`${t} !important`).join("; ")}function ql(){const e=document.createElement("div");return e.id=oa(),e.style.cssText=zl(),e}const Bl=new Set(["VIDEO","IMG","CANVAS","IFRAME","EMBED","OBJECT","AUDIO"]);function Fl(){const e=document,t=e.fullscreenElement??e.webkitFullscreenElement??null;return t&&!Bl.has(t.tagName)?t:null}function Ul(){const e=It();if(e.followFullscreen){const t=Fl();if(t)return t}return e.container?.()??document.documentElement}let sr=!1;function sn(){if(!Ie)return;const e=Ul();if(!e){if(!sr){sr=!0;const t=new MutationObserver(()=>{document.documentElement&&(t.disconnect(),sr=!1,sn())});t.observe(document,{childList:!0})}return}Ie.parentNode!==e&&e.appendChild(Ie)}function ln(){const e=window.visualViewport,t=sa();if(!t||!e)return;const r=typeof e.scale=="number"&&Math.abs(e.scale-1)>.01?0:Math.max(0,Math.round(window.innerHeight-e.height-e.offsetTop));t.style.setProperty(`--${b}-kb`,`${r}px`)}function sa(){const e=It().root;return e?e().host:Ie}function la(){ia||(ia=!0,document.addEventListener("fullscreenchange",sn),document.addEventListener("webkitfullscreenchange",sn),window.visualViewport?.addEventListener("resize",ln),window.visualViewport?.addEventListener("scroll",ln))}function ca(e){if(ae(...Vo),aa.has(e))return e;aa.add(e);const t=ea(e,`${b}-kit-shadow-styles`);return Fo({update:()=>t.write(Bo())}),e}function $e(){const e=It().root;if(e){const r=ca(e());return la(),ln(),r}const t=document.getElementById(oa());t&&t!==Ie&&t.shadowRoot?Ie=t:t&&t!==Ie&&t.remove(),Ie||(Ie=ql()),sn(),la();const n=Ie.shadowRoot??Ie.attachShadow({mode:"open"});return ca(n),da(),ln(),n}function jl(){return $e().host}function da(){const e=sa();e&&(ir?e.dataset.theme=ir:delete e.dataset.theme,delete e.dataset.accent,Ol.forEach((t,n)=>e.dataset[n]=t))}function we(e,t){return ul(e,t),$e()}function lr(e){return $e().appendChild(e),e}function Wl(e){ir=e,$e(),da()}let ua=!1;function _t(e={}){if(!ua){ua=!0,ae(...Vo);const t=ea(document,`${b}-kit-styles`,e.mode??"style-first",e.onStyleElement);Fo({update:()=>t.write(gl(Bo()))})}return $e()}function Ht(e=[],t={}){const n=p(t.tag??"div",{className:ce(`${b}-scope`,t.className)},e);return t.theme&&(n.dataset.theme=t.theme),n}const Kl=["a[href]","button:not([disabled])",'input:not([disabled]):not([type="hidden"])',"select:not([disabled])","textarea:not([disabled])",'[tabindex]:not([tabindex="-1"])'].join(",");function pa(e){return Array.from(e.querySelectorAll(Kl)).filter(t=>t.getClientRects().length>0&&!t.closest("[inert]"))}function Vl(e,t={}){const n=Uo(),r=o=>{if(o.key!=="Tab")return;const a=pa(e);if(!a.length){o.preventDefault(),e.focus();return}const i=a[0],s=a[a.length-1],u=Uo(),c=!!u&&e.contains(u);o.shiftKey&&(u===i||!c)?(o.preventDefault(),s?.focus()):!o.shiftKey&&(u===s||!c)&&(o.preventDefault(),i?.focus())};return e.addEventListener("keydown",r),e.hasAttribute("tabindex")||(e.tabIndex=-1),requestAnimationFrame(()=>{(t.initialFocus??pa(e)[0]??e).focus({preventScroll:!0})}),()=>{e.removeEventListener("keydown",r),t.restoreFocus!==!1&&n?.isConnected&&n.focus({preventScroll:!0})}}const xt=[];let cn=!1;function _a(){return xt[xt.length-1]}function fa(e){const t=_a();!t||e.key!=="Escape"||t.escape===!1||e.defaultPrevented||(e.stopPropagation(),e.preventDefault(),t.onDismiss("escape"))}function dn(e){const t=_a();if(!t||t.outside===!1||(t.outsideEvent??"pointerdown")!==e.type)return;const n=e.composedPath(),r=[t.element,...t.ignore??[]].some(a=>a&&n.includes(a)),o=n.some(a=>Bn(a)&&a.hasAttribute(`data-${b}-dismiss-ignore`));!r&&!o&&t.onDismiss("outside")}function Gl(e,t){const n={element:e,...t};return xt.push(n),cn||(document.addEventListener("keydown",fa,!0),document.addEventListener("pointerdown",dn,!0),document.addEventListener("click",dn,!0),cn=!0),()=>{const r=xt.indexOf(n);r>=0&&xt.splice(r,1),!xt.length&&cn&&(document.removeEventListener("keydown",fa,!0),document.removeEventListener("pointerdown",dn,!0),document.removeEventListener("click",dn,!0),cn=!1)}}let cr=0,ha="";function ga(e){const t=document.documentElement;e&&cr++===0?(ha=t.style.overflow,t.style.overflow="hidden"):!e&&cr>0&&--cr===0&&(t.style.overflow=ha)}function Yl(e,t={}){const n=p("div",{className:`${b}-ui-overlay`});n.setAttribute("aria-hidden","true"),n.addEventListener("click",s=>{s.target===n&&t.closeOnOverlay!==!1&&a()});let r=[],o=!1;const a=()=>{o&&(o=!1,r.forEach(s=>s()),r=[],n.remove(),e.remove(),ga(!1),t.onClose?.())};return{open:()=>{o||(o=!0,lr(n),lr(e),ga(!0),r.push(Vl(e,t.initialFocus?{initialFocus:t.initialFocus}:{}),Gl(e,{escape:t.closeOnEscape!==!1,outside:!1,onDismiss:a})),t.onOpen?.())},close:a,isOpen:()=>o}}const Xl=new WeakMap;function ma(e,t){Xl.set(e,t)}const Jl=new Set,Ql=new Set;function Zl(){Jl.forEach(e=>e.redraw()),Ql.forEach(e=>e())}const dr=":host, .__P__-scope, .__P__-tokens",un=e=>`:host([data-motion="${e}"]), .__P__-scope[data-motion="${e}"]`,ec="linear(0, 0.04, 0.139, 0.271, 0.417, 0.561, 0.693, 0.807, 0.9, 0.971, 1.023, 1.056, 1.076, 1.083, 1.082, 1.075, 1.065, 1.053, 1.041, 1.029, 1.019, 1.011, 1.004, 0.999, 1)",ba="cubic-bezier(0.34, 1.56, 0.64, 1)",ur="cubic-bezier(0.22, 1, 0.36, 1)",C={spring:`var(--__P__-ease-spring, ${ba})`,out:`var(--__P__-ease-out, ${ur})`,in:"var(--__P__-ease-in, cubic-bezier(0.4, 0, 1, 1))",fast:"var(--__P__-dur-fast, 140ms)",dur:"var(--__P__-dur, 240ms)",slow:"var(--__P__-dur-slow, 420ms)",k:"var(--__P__-motion, 1)"},xa={"--__P__-dur-fast":"0s","--__P__-dur":"0s","--__P__-dur-slow":"0s","--__P__-motion":0},it=J("motion-tokens",19,re({[dr]:{"--__P__-ease-spring":ba,"--__P__-ease-out":ur,"--__P__-ease-in":"cubic-bezier(0.4, 0, 1, 1)","--__P__-dur-fast":"140ms","--__P__-dur":"240ms","--__P__-dur-slow":"420ms","--__P__-motion":1},"@supports (transition-timing-function: linear(0, 1))":{[dr]:{"--__P__-ease-spring":ec}},[un("subtle")]:{"--__P__-ease-spring":ur,"--__P__-motion":.4},[un("off")]:xa,"@media (prefers-reduced-motion: reduce)":{[`${dr}, ${un("full")}, ${un("subtle")}`]:xa},"@keyframes __P__-ui-m-pop-in":{from:{opacity:0,transform:"translate(calc(var(--__P__-m-dx, 0px) * var(--__P__-motion, 1)), calc(var(--__P__-m-dy, 0px) * var(--__P__-motion, 1))) scale(calc(1 - 0.1 * var(--__P__-motion, 1)))"}},"@keyframes __P__-ui-m-pop-out":{to:{opacity:0,transform:"scale(calc(1 - 0.05 * var(--__P__-motion, 1)))"}},"@keyframes __P__-ui-m-fade-in":{from:{opacity:0}},"@keyframes __P__-ui-m-fade-out":{to:{opacity:0}},"@keyframes __P__-ui-m-draw":{to:{strokeDashoffset:0}}})),va=':not(:disabled):not([aria-disabled="true"])',tc=J("button-motion",105,re({".__P__-ui-btn":{transition:`background-color 0.15s, color 0.15s, border-color 0.15s, opacity 0.15s, box-shadow ${C.fast}, transform ${C.dur} ${C.spring}`,WebkitTapHighlightColor:"transparent"},"@media (hover: hover)":{[`.__P__-ui-btn${va}:not(.__P__-ui-btn--link):hover`]:{transform:`translateY(calc(-1px * ${C.k}))`}},[`.__P__-ui-btn${va}:active`]:{transform:`scale(calc(1 - 0.04 * ${C.k}))`,transitionDuration:`0.15s, 0.15s, 0.15s, 0.15s, ${C.fast}, 60ms`},".__P__-ui-btn > .__P__-ui-btn__spinner.__P__-ui-spin":{animation:`__P__-ui-spin 0.8s linear infinite, __P__-ui-m-pop-in ${C.dur} ${C.spring}`},".__P__-ui-btn > *":{transition:`opacity ${C.fast} ${C.out}, transform ${C.dur} ${C.spring}`},".__P__-ui-btn[data-success]":{position:"relative"},'.__P__-ui-btn[data-success="in"]':{background:"var(--__P__-success)",borderColor:"transparent",color:"#ffffff",opacity:1},'.__P__-ui-btn[data-success="in"] > :not(.__P__-ui-btn__check)':{opacity:0,transform:`scale(calc(1 - 0.4 * ${C.k}))`},".__P__-ui-btn > .__P__-ui-btn__check":{position:"absolute",inset:0,margin:"auto",animation:`__P__-ui-m-pop-in ${C.slow} ${C.spring}`},".__P__-ui-btn > .__P__-ui-btn__check path":{strokeDasharray:24,strokeDashoffset:24,animation:`__P__-ui-m-draw ${C.dur} ${C.out} calc(${C.fast} / 2) forwards`},'.__P__-ui-btn[data-success="out"] > .__P__-ui-btn__check':{animation:`__P__-ui-m-pop-out ${C.fast} ${C.in} forwards`}})),nc=["full","subtle","off"];function rc(){return"full"}function ya(e){if(fl())return"off";let t=e??null;for(;t;){const n=t.closest("[data-motion]")?.getAttribute("data-motion");if(n&&nc.includes(n))return n;const r=t.getRootNode();t=r.nodeType===11&&"host"in r?r.host:null}return rc()}const wa=160,pn=new WeakMap,Pa=new WeakSet;function ka(e){e.dataset.state==="closed"&&delete e.dataset.state,e.inert=!1}function pr(e){const t=pn.get(e);return t===void 0?!1:(clearTimeout(t),pn.delete(e),ka(e),!0)}function oc(e,t,n=wa){if(pr(e),!e.isConnected||ya(e)==="off"){t();return}e.dataset.state="closed",e.inert=!0,pn.set(e,window.setTimeout(()=>{pn.delete(e),ka(e),t()},n))}function Sa(e,t=wa){Pa.has(e)||(Pa.add(e),e.remove=()=>oc(e,()=>Element.prototype.remove.call(e),t))}function ac(e){let t=null;return Sa(e),{options:n=>({...n,onOpen:()=>{const r=e.previousElementSibling;r?.classList.contains(`${b}-ui-overlay`)&&(t=r,Sa(t)),n.onOpen?.()}}),open:n=>()=>{pr(e),t&&pr(t),n()}}}function O(e={}){ae(Go,it,tc);const{variant:t="default",size:n="default"}=e,r=ce(`${b}-ui-btn`,`${b}-ui-btn--${t}`,`${b}-ui-btn--size-${n}`,e.className);let o;if("href"in e&&e.href!==void 0){const a=p("a",{href:e.href,className:r});e.target&&(a.target=e.target),e.target==="_blank"&&(a.rel="noopener noreferrer"),e.download&&a.setAttribute("download",e.download===!0?"":e.download),e.disabled&&a.setAttribute("aria-disabled","true"),o=a}else{const a=e;o=p("button",{type:a.type??"button",className:r,disabled:!!a.disabled})}return e.id&&(o.id=e.id),e.title&&(o.title=e.title),e.ariaLabel&&o.setAttribute("aria-label",e.ariaLabel),e.onClick&&o.addEventListener("click",e.onClick),e.icon&&o.append(typeof e.icon=="string"?he(e.icon):e.icon),e.label&&o.append(p("span",{textContent:e.label})),e.iconRight&&o.append(he(e.iconRight)),o instanceof HTMLButtonElement&&e.loading&&ic(o,!0),o}function ic(e,t){e.querySelector(`:scope > .${b}-ui-btn__spinner`)||(e.dataset.wasDisabled=String(e.disabled),e.prepend(he("loader-circle",`${b}-ui-spin ${b}-ui-btn__spinner`)),e.disabled=!0),e.toggleAttribute("data-loading",t),e.setAttribute("aria-busy",String(t))}function _r(e,t){t.id&&(e.id=t.id),t.name&&(e.name=t.name),t.value!==void 0&&(e.value=t.value),t.disabled&&(e.disabled=!0),t.required&&(e.required=!0),t.readOnly&&!(e instanceof HTMLSelectElement)&&(e.readOnly=!0),t.placeholder&&!(e instanceof HTMLSelectElement)&&(e.placeholder=t.placeholder),t.invalid&&e.setAttribute("aria-invalid","true"),t.ariaLabel&&e.setAttribute("aria-label",t.ariaLabel),t.key&&(e.dataset.key=t.key),t.onInput&&e.addEventListener("input",n=>t.onInput(e.value,n)),t.onChange&&e.addEventListener("change",n=>t.onChange(e.value,n))}function Ue(e={}){ae(er);const t=p("input",{type:e.type??"text",className:ce(`${b}-ui-input`,e.className)});return e.min!==void 0&&(t.min=String(e.min)),e.max!==void 0&&(t.max=String(e.max)),e.step!==void 0&&(t.step=String(e.step)),e.autocomplete&&(t.autocomplete=e.autocomplete),_r(t,e),t}function ft(e={}){ae(er,Pl);const t=p("textarea",{className:ce(`${b}-ui-textarea`,e.className),rows:e.rows??3});return e.resize&&(t.style.resize=e.resize),_r(t,e),t}function sc(e){ae(er,kl);const t=p("select",{className:ce(`${b}-ui-select`,e.className)},e.options.map(n=>{const r=typeof n=="string"?{value:n}:n;return p("option",{value:r.value,textContent:r.label??r.value,disabled:!!r.disabled})}));return _r(t,e),t}function Ca(e,t){return{[e]:{position:"relative",isolation:"isolate"},[`${e}[data-pill]::before`]:{content:'""',position:"absolute",top:0,left:0,zIndex:-1,width:"var(--__P__-pill-w, 0px)",height:"var(--__P__-pill-h, 0px)",translate:"var(--__P__-pill-x, 0px) var(--__P__-pill-y, 0px)",borderRadius:"calc(var(--__P__-radius) - 2px)",background:"var(--__P__-background)",boxShadow:"0 1px 3px rgba(0,0,0,0.2)",pointerEvents:"none"},[`${e}[data-pill="on"]::before`]:{transition:`translate ${C.slow} ${C.spring}, width ${C.slow} ${C.spring}, height ${C.slow} ${C.spring}`},[`${e}[data-pill] ${t}`]:{background:"transparent",boxShadow:"none"}}}const $a=`scaleX(calc(1 + 0.25 * ${C.k}))`,lc=J("switch-motion",155,re({".__P__-ui-switch":{transition:`background-color ${C.dur} ${C.out}`,WebkitTapHighlightColor:"transparent"},".__P__-ui-switch__thumb":{transformOrigin:"left center",transition:`transform ${C.slow} ${C.spring}`},'.__P__-ui-switch[aria-checked="true"] .__P__-ui-switch__thumb':{transformOrigin:"right center"},".__P__-ui-switch:active:not(:disabled) .__P__-ui-switch__thumb":{transform:$a,transitionDuration:C.dur},'.__P__-ui-switch[aria-checked="true"]:active:not(:disabled) .__P__-ui-switch__thumb':{transform:`translateX(16px) ${$a}`}}));function pe(e={}){ae(Sl,it,lc);const t=p("button",{type:"button",className:ce(`${b}-ui-switch`,e.className),disabled:!!e.disabled},[p("span",{className:`${b}-ui-switch__thumb`})]);return t.setAttribute("role","switch"),e.id&&(t.id=e.id),e.ariaLabel&&t.setAttribute("aria-label",e.ariaLabel),vt(t,!!e.checked),e.key&&(t.dataset.key=e.key),ma(t,{get:()=>String(_n(t)),set:n=>vt(t,n==="true")}),t.addEventListener("click",()=>{vt(t,!_n(t)),e.onChange?.(_n(t))}),t}function _n(e){return e.getAttribute("aria-checked")==="true"}function vt(e,t){e.setAttribute("aria-checked",String(t)),e.dataset.state=t?"checked":"unchecked"}function cc(e){ae(Yo);const t=p("label",{className:ce(`${b}-ui-label`,e.className)},[e.text]);return e.htmlFor&&(t.htmlFor=e.htmlFor),e.required&&t.append(p("span",{className:`${b}-ui-label__required`,textContent:" *"})),t}function dc(e){return e.matches("input, select, textarea, button")?e:e.querySelector("input, select, textarea, button")??e}function yt(e){ae(Yo);const t=e.group?e.control:dc(e.control);t.id||(t.id=Wn(`${b}-ui-field`));const n=`${t.id}-desc`,r=`${t.id}-err`,o=e.label?cc({text:e.label,htmlFor:e.group?void 0:t.id,required:e.required}):null;e.group?(t.setAttribute("role",t.getAttribute("role")||"group"),o&&(o.id=`${t.id}-label`,t.setAttribute("aria-labelledby",o.id))):o&&t.tagName==="BUTTON"&&(o.id=`${t.id}-label`,t.setAttribute("aria-labelledby",o.id));const a=e.description?p("p",{id:n,className:`${b}-ui-field__description`,textContent:e.description}):null,i=p("p",{id:r,className:`${b}-ui-field__error`});i.setAttribute("role","alert");const s=e.orientation==="horizontal",u=s?p("div",{className:`${b}-ui-field__text`},[o,a,i]):null,c=p("div",{className:ce(`${b}-ui-field`,s&&`${b}-ui-field--horizontal`,e.className)},s?[e.control,u]:[o,e.control,a,i]);return c.dataset.control=t.id,uc(c,e.error??null),c}function uc(e,t){const n=e.dataset.control?e.querySelector(`#${CSS.escape(e.dataset.control)}`):null,r=e.querySelector(`.${b}-ui-field__error`);if(!n||!r)return;r.textContent=t??"",r.hidden=!t;const o=[e.querySelector(`.${b}-ui-field__description`)?.id,t?r.id:null].filter(Boolean);o.length?n.setAttribute("aria-describedby",o.join(" ")):n.removeAttribute("aria-describedby"),t?n.setAttribute("aria-invalid","true"):n.removeAttribute("aria-invalid")}const Ot=(e,t)=>(n=[],r={})=>(ae(Xo),p(e,{className:ce(`${b}-ui-card__${t}`,r.className)},typeof n=="string"?[n]:n)),pc=Ot("div","header"),_c=Ot("h3","title"),fc=Ot("p","description"),hc=Ot("div","content"),gc=Ot("div","footer");function Ve(e={}){ae(Xo);const n=e.title||e.description||e.headerAction?pc([p("div",{className:`${b}-ui-card__heading`},[e.title?_c(e.title):null,e.description?fc(e.description):null]),e.headerAction]):null;return p("div",{className:ce(`${b}-ui-card`,e.className)},[n,e.content?hc(e.content):null,e.footer?gc(e.footer):null])}function wt(e){ae(Cl);const t=p("span",{className:ce(`${b}-ui-badge`,`${b}-ui-badge--${e.variant??"default"}`,e.className)},[e.icon?he(e.icon,e.iconClassName):null,e.text]);return e.title&&(t.title=e.title),t}const mc=J("tabs-motion",215,re({...Ca(".__P__-ui-tabs__list",'.__P__-ui-tabs__trigger[aria-selected="true"]'),".__P__-ui-tabs__trigger":{transition:`color 0.15s, transform ${C.dur} ${C.spring}`},".__P__-ui-tabs__trigger:active":{transform:`scale(calc(1 - 0.04 * ${C.k}))`},".__P__-ui-tabs__panel:not([hidden])":{animation:`__P__-ui-m-fade-in ${C.dur} ${C.out}`}}));function bc(e,t){let n=0,r=0,o=e;for(;o&&o!==t;){n+=o.offsetLeft,r+=o.offsetTop;const a=o.offsetParent;a&&a!==t&&(n+=a.clientLeft,r+=a.clientTop),o=a}return[n,r]}function Ea(e,t,n=[]){let r=null;const o=()=>{const i=t();if(!i){delete e.dataset.pill;return}if(!i.offsetWidth)return;const s=(d,_)=>e.style.setProperty(`--${b}-pill-${d}`,`${_}px`);e.dataset.pill==="on"&&i!==r&&(e.dataset.pillMove=e.dataset.pillMove==="a"?"b":"a"),r=i;const[u,c]=bc(i,e);s("x",u),s("y",c),s("w",i.offsetWidth),s("h",i.offsetHeight),e.dataset.pill!=="on"&&(e.dataset.pill="still",e.offsetWidth,e.dataset.pill="on")};let a=null;return typeof ResizeObserver=="function"&&(a=new ResizeObserver(()=>o()),a.observe(e),n.forEach(i=>a?.observe(i))),Object.assign(o,{disconnect:()=>a?.disconnect()})}const xc={box:e=>`.__P__-ui-seg--${e}`,item:".__P__-ui-seg__item",active:'[aria-checked="true"]'},vc={box:e=>`.__P__-ui-tabs--${e} > .__P__-ui-tabs__list`,item:".__P__-ui-tabs__trigger",active:'[aria-selected="true"]'};function Ta(e){const t=r=>`${e.box(r)} ${e.item}${e.active}`,n=r=>`${e.box(r)}[data-pill]::before`;return String.raw`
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
`}const Aa=e=>String.raw`
@keyframes ${e} {
  0% { scale: 1 1; }
  35% { scale: var(--__P__-pill-sx) var(--__P__-pill-sy); }
  100% { scale: 1 1; }
}`,Na=J("switch-looks",325,String.raw`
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
${Aa("__P__-ui-pill-squash-a")}
${Aa("__P__-ui-pill-squash-b")}

.__P__-ui-seg--vertical { flex-direction: column; align-items: stretch; height: auto; }
.__P__-ui-seg--vertical .__P__-ui-seg__item { justify-content: flex-start; min-height: 30px; height: auto; flex: 0 0 auto; }

/* The chosen item's icon pops once when it is picked */
:is(.__P__-ui-seg__item[aria-checked="true"], .__P__-ui-tabs__trigger[aria-selected="true"]) > .__P__-ui-icon { animation: __P__-ui-look-pop ${C.dur} ${C.spring}; }
@keyframes __P__-ui-look-pop { 40% { scale: calc(1 + 0.22 * ${C.k}); } }
.__P__-ui-tabs__trigger { gap: 6px; }
.__P__-ui-tabs__trigger > .__P__-ui-icon { width: 16px; height: 16px; flex-shrink: 0; }
${Ta(xc)}
${Ta(vc)}
`);function La(e){ae($l,it,mc,Na);const t=Wn(`${b}-ui-tabs`),n=p("div",{className:`${b}-ui-tabs__list`});n.setAttribute("role","tablist"),e.ariaLabel&&n.setAttribute("aria-label",e.ariaLabel);const r=p("div",{className:ce(`${b}-ui-tabs`,e.variant&&e.variant!=="pill"&&`${b}-ui-tabs--${e.variant}`,e.className)},[n]),o=e.items.map((u,c)=>{const d=p("button",{type:"button",id:`${t}-tab-${c}`,className:`${b}-ui-tabs__trigger`,textContent:u.label,disabled:!!u.disabled});u.icon&&d.prepend(he(u.icon));const _=p("div",{id:`${t}-panel-${c}`,className:`${b}-ui-tabs__panel`,tabIndex:0});return d.setAttribute("role","tab"),d.setAttribute("aria-controls",_.id),_.setAttribute("role","tabpanel"),_.setAttribute("aria-labelledby",d.id),n.append(d),r.append(_),{item:u,tab:d,panel:_,rendered:!1}}),a=(u,c=!1,d=!0)=>{for(const _ of o){const f=_.item.value===u;_.tab.setAttribute("aria-selected",String(f)),_.tab.tabIndex=f?0:-1,_.tab.dataset.state=f?"active":"inactive",_.panel.hidden=!f,f&&!_.rendered&&(_.panel.append(...Kn(_.item.content).filter(h=>!!h)),_.rendered=!0),f&&c&&_.tab.focus()}r.dataset.value=u,i(),d&&e.onChange?.(u)},i=Ea(n,()=>o.find(u=>u.item.value===r.dataset.value)?.tab,o.map(u=>u.tab));o.forEach(({item:u,tab:c})=>c.addEventListener("click",()=>a(u.value))),n.addEventListener("keydown",u=>{const c=o.filter(h=>!h.item.disabled),d=c.findIndex(h=>h.tab===u.target);if(d<0)return;const _={ArrowRight:(d+1)%c.length,ArrowLeft:(d-1+c.length)%c.length,Home:0,End:c.length-1};if(!(u.key in _))return;u.preventDefault();const f=c[_[u.key]??0];f&&a(f.item.value,!0)});const s=e.value??e.items.find(u=>!u.disabled)?.value;return s!==void 0&&a(s,!1,!1),r}const yc=J("dialog-motion",225,re({".__P__-ui-overlay":{animation:`__P__-ui-m-fade-in ${C.dur} ${C.out}`},'.__P__-ui-overlay[data-state="closed"]':{animation:`__P__-ui-m-fade-out ${C.fast} ${C.in} forwards`},".__P__-ui-dialog":{"--__P__-m-dy":"12px",animation:`__P__-ui-m-pop-in ${C.slow} ${C.spring}`},'.__P__-ui-dialog[data-state="closed"]':{animation:`__P__-ui-m-pop-out ${C.fast} ${C.in} forwards`,pointerEvents:"none"}}));function wc(e,t,n){const r=Wn(`${b}-ui-dialog`);e.setAttribute("role","dialog"),e.setAttribute("aria-modal","true"),e.setAttribute("aria-labelledby",`${r}-title`);const o=t.description?p("p",{id:`${r}-desc`,className:`${b}-ui-dialog__description`,textContent:t.description}):null;o&&e.setAttribute("aria-describedby",o.id);const a=p("div",{className:`${b}-ui-dialog__body`},t.content?Kn(t.content):[]),i=p("div",{className:`${b}-ui-dialog__footer`},t.footer??[]);t.footer||(i.hidden=!0);const s=t.showClose===!1?null:p("button",{type:"button",className:`${b}-ui-dialog__close`,onClick:n},[he("x")]);return s?.setAttribute("aria-label",Dt("close")),e.append(p("div",{className:`${b}-ui-dialog__header`},[p("h2",{id:`${r}-title`,className:`${b}-ui-dialog__title`,textContent:t.title}),o]),a,i,...s?[s]:[]),{body:a,footer:i}}function zt(e){ae(El,it,yc);const t=p("div",{className:ce(`${b}-ui-dialog`,`${b}-ui-dialog--${e.size??"md"}`,e.className)}),n=ac(t),r=Yl(t,n.options(e)),{body:o,footer:a}=wc(t,e,r.close);return{...r,open:n.open(r.open),element:t,body:o,footer:a}}const Pt="var(--__P__-toast-i, 0)",fr="var(--__P__-toast-dx, 0px)",Pc=`translateX(${fr}) translateY(calc(${Pt} * -10px)) scale(calc(1 - ${Pt} * 0.05))`,kc=`translateX(${fr}) translateY(calc(var(--__P__-toast-y, 0px) * -1))`,Ma=`translateX(calc(${fr} + var(--__P__-toast-out, 16px)))`,Ra=".__P__-ui-toaster:is(:hover, :focus-within)",Sc=J("toast-motion",265,re({".__P__-ui-toaster":{display:"grid",alignItems:"end",gap:0},".__P__-ui-toast":{gridArea:"1 / 1",zIndex:`calc(100 - ${Pt})`,transformOrigin:"bottom center",transform:Pc,opacity:`clamp(0, calc(3 - ${Pt}), 1)`,touchAction:"pan-y",animation:`__P__-ui-m-toast-in ${C.slow} ${C.spring}`,transition:`transform ${C.slow} ${C.spring}, opacity ${C.dur} ${C.out}`},".__P__-ui-toast::after":{content:'""',position:"absolute",left:0,right:0,top:"100%",height:"8px"},[`${Ra} .__P__-ui-toast:not([data-state="closed"])`]:{transform:kc,opacity:1},'.__P__-ui-toaster .__P__-ui-toast[data-state="closed"]':{opacity:0,transform:`${Ma} translateY(calc(${Pt} * -10px)) scale(calc(0.95 - ${Pt} * 0.05))`,transition:`transform ${C.dur} ${C.in}, opacity ${C.fast} ${C.in}`},[`${Ra} .__P__-ui-toast[data-state="closed"]`]:{transform:`${Ma} translateY(calc(var(--__P__-toast-y, 0px) * -1)) scale(0.95)`},".__P__-ui-toaster .__P__-ui-toast[data-swiping]":{transition:"none",animation:"none"},"@keyframes __P__-ui-m-toast-in":{from:{opacity:0,transform:`translateY(calc(100% * ${C.k})) scale(calc(1 - 0.1 * ${C.k}))`}}})),Cc=4,$c={success:"check",destructive:"circle-x",warning:"triangle-alert",loading:"loader-circle"};let kt=null;function Ec(){return kt?.isConnected?kt:(kt=p("ol",{className:`${b}-ui-toaster`}),kt.setAttribute("aria-label",Dt("notifications")),kt.setAttribute(`data-${b}-dismiss-ignore`,""),lr(kt))}function Tc(e,t){const n=p("a",{href:e.href,target:"_blank",rel:"noopener noreferrer",className:`${b}-ui-btn ${b}-ui-btn--outline ${b}-ui-btn--size-sm`,textContent:e.label});return n.addEventListener("click",t),n}const Ac=8;function hr(e){let t=0,n=0;for(const r of Array.from(e.children))r.dataset.state!=="closed"&&(r.style.setProperty(`--${b}-toast-i`,String(n++)),r.style.setProperty(`--${b}-toast-y`,`${t}px`),t+=r.offsetHeight+Ac)}function Nc(e,t){const n=`--${b}-toast-dx`;let r=0,o=0,a=0,i=null;e.addEventListener("pointerdown",u=>{u.pointerType==="mouse"||e.dataset.state==="closed"||u.target.closest("button, a")||(i=u.pointerId,r=u.clientX,o=u.timeStamp,a=0)}),e.addEventListener("pointermove",u=>{u.pointerId===i&&(a=u.clientX-r,!("swiping"in e.dataset)&&Math.abs(a)>6&&(e.dataset.swiping="",e.setPointerCapture?.(u.pointerId)),"swiping"in e.dataset&&e.style.setProperty(n,`${a}px`))});const s=u=>{if(u.pointerId!==i||(i=null,!("swiping"in e.dataset)))return;delete e.dataset.swiping;const c=Math.abs(a)/Math.max(1,u.timeStamp-o);u.type==="pointerup"&&(Math.abs(a)>80||Math.abs(a)>24&&c>.5)?(e.style.setProperty(`--${b}-toast-out`,a>0?"110%":"-110%"),t()):e.style.setProperty(n,"0px")};e.addEventListener("pointerup",s),e.addEventListener("pointercancel",s)}function K(e){ae(Go,Tl,it,Sc);const t=Ec(),n=p("li",{className:`${b}-ui-toast`});let r={...e},o=0,a=0,i=0;const s=()=>{clearTimeout(o),n.isConnected&&(n.dataset.state="closed",hr(t),setTimeout(()=>n.remove(),ya(n)==="off"?150:240))},u=d=>{clearTimeout(o),a=d,i=Date.now(),d>0&&(o=window.setTimeout(s,d))},c=()=>{const d=r.variant??"default";n.className=ce(`${b}-ui-toast`,`${b}-ui-toast--${d}`,r.className),n.setAttribute("role",d==="destructive"?"alert":"status"),n.setAttribute("aria-live",d==="destructive"?"assertive":"polite");const _=$c[d],f=p("button",{type:"button",className:`${b}-ui-toast__close`,onClick:s},[he("x")]);f.setAttribute("aria-label",Dt("dismiss")),n.replaceChildren(...[_?he(_,ce(`${b}-ui-toast__icon`,d==="loading"&&`${b}-ui-spin`)):null,p("div",{className:`${b}-ui-toast__text`},[p("div",{className:`${b}-ui-toast__title`,textContent:r.title}),r.description?p("div",{className:`${b}-ui-toast__description`,textContent:r.description}):null]),r.action?p("button",{type:"button",className:`${b}-ui-btn ${b}-ui-btn--outline ${b}-ui-btn--size-sm`,textContent:r.action.label,onClick:()=>{r.action.onClick(),s()}}):null,r.link?Tc(r.link,s):null,f].filter(m=>!!m));const h=d==="loading"?0:d==="destructive"?6e3:4e3;u(r.duration??h)};return n.addEventListener("mouseenter",()=>{a&&(clearTimeout(o),a=Math.max(0,a-(Date.now()-i)))}),n.addEventListener("mouseleave",()=>a&&u(a)),Nc(n,s),c(),t.prepend(n),Array.from(t.children).slice(Cc).forEach(d=>d.remove()),hr(t),{element:n,dismiss:s,update:d=>{r={...r,...d},c(),hr(t)}}}const Ge=".__P__-ui-progress.__P__-ui-progress--circle",Lc=J("progress-circle",277,String.raw`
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
`),Mc=J("progress-motion",275,re({".__P__-ui-progress__indicator":{transition:`transform ${C.slow} ${C.out}`}})),fn=20,Ia=8/(2*Math.PI*fn)*100;function Rc(){const e=Math.round(2*Math.PI*fn/15),t=[];for(let n=0;n<=360;n+=2){const r=n*Math.PI/180,o=fn+1.6*Math.sin(e*r);t.push(`${(24+o*Math.cos(r)).toFixed(2)} ${(24+o*Math.sin(r)).toFixed(2)}`)}return`M${t.join("L")}`}function Ic(){const e=t=>at("circle",{class:`${b}-ui-progress__${t}`,cx:24,cy:24,r:fn,pathLength:100});return at("svg",{class:`${b}-ui-progress__ring`,viewBox:"0 0 48 48","aria-hidden":"true",focusable:"false"},[e("track"),at("path",{class:`${b}-ui-progress__wave`,d:Rc(),pathLength:100}),e("arc")])}function Dc(e={}){const t=e.shape==="circle";ae(Al,it,Mc),t&&ae(Lc);const n=p("div",{className:ce(`${b}-ui-progress`,t&&`${b}-ui-progress--circle`,e.className)},[t?Ic():p("div",{className:`${b}-ui-progress__indicator`})]);return n.setAttribute("role","progressbar"),n.setAttribute("aria-valuemin","0"),n.setAttribute("aria-valuemax",String(e.max??100)),e.ariaLabel&&n.setAttribute("aria-label",e.ariaLabel),t&&e.size&&n.style.setProperty(`--${b}-ui-ring-size`,`${e.size}px`),St(n,e.value??null),n}function St(e,t){const n=Number(e.getAttribute("aria-valuemax"))||100,r=e.firstElementChild,o=e.classList.contains(`${b}-ui-progress--circle`);if(t===null){e.removeAttribute("aria-valuenow"),e.dataset.state="indeterminate",delete e.dataset.edge,r&&!o&&(r.style.transform="");return}const a=Math.max(0,Math.min(n,t));e.setAttribute("aria-valuenow",String(a)),e.dataset.state=a>=n?"complete":"loading";const i=a/n;if(i<=.1?e.dataset.edge="start":i>=.95?e.dataset.edge="end":delete e.dataset.edge,o){const s=i*100,u=Math.max(0,100-s-2*Ia);e.style.setProperty(`--${b}-ui-arc`,`${s.toFixed(2)} 100`),e.style.setProperty(`--${b}-ui-rest`,`${u.toFixed(2)} 100`),e.style.setProperty(`--${b}-ui-rest-offset`,`${(-(s+Ia)).toFixed(2)}`)}else r&&(r.style.transform=`translateX(-${100-i*100}%)`)}function Hc(e){return ae(Nl),p("div",{className:ce(`${b}-ui-empty`,e.className)},[e.icon?p("div",{className:`${b}-ui-empty__icon`},[he(e.icon)]):null,p("p",{className:`${b}-ui-empty__title`,textContent:e.title}),e.description?p("p",{className:`${b}-ui-empty__description`,textContent:e.description}):null,e.action?p("div",{className:`${b}-ui-empty__action`},[e.action]):null])}const Oc=J("set-row",410,String.raw`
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
`),zc=J("swatches",420,String.raw`
.__P__-ui-sw { display: block; width: 100%; height: 100%; }
.__P__-ui-sw-dot { display: block; width: 18px; height: 18px; border-radius: 999px; box-shadow: 0 0 0 2px rgba(255,255,255,.18), 0 1px 3px rgba(0,0,0,.3); }
.__P__-ui-sw-dot--none { background: transparent; border: 1.5px dashed var(--__P__-muted-foreground); box-shadow: none; }
.__P__-ui-sw-text { font-size: 18px; line-height: 1; color: var(--__P__-muted-foreground); }
.__P__-ui-sw-corner { display: block; width: 26px; height: 26px; background: var(--__P__-primary); opacity: .85; }
.__P__-ui-sw-backdrop { display: grid; place-items: center; color: var(--__P__-t-text); }
.__P__-ui-sw-backdrop .__P__-ui-icon { width: 18px; height: 18px; opacity: .7; }
.__P__-ui-sw-font { font-size: 17px; line-height: 1; color: var(--__P__-foreground); }
`);function ie(e){ae(Oc);const t=p("div",{className:`${b}-ui-set__example`});t.setAttribute("aria-live","polite");const n=p("div",{className:ce(`${b}-ui-set`,e.stacked&&`${b}-ui-set--stack`,e.className)},[p("div",{className:`${b}-ui-set__label`},[Re(e.label),e.badge?p("span",{className:`${b}-ui-set__badge`,textContent:Re(e.badge)}):null]),p("div",{className:`${b}-ui-set__control`},[e.control,e.unit?p("span",{className:`${b}-ui-set__unit`,textContent:Re(e.unit)}):null]),e.hint?p("div",{className:`${b}-ui-set__hint`,textContent:Re(e.hint)}):null,t]);return qc(n,e.example??null),n}function qc(e,t){const n=e.querySelector(`:scope > .${b}-ui-set__example`);if(!n)return;const r=Re(t);n.textContent=r,n.hidden=!r}function Bc(e){ae(zc);const t=p("span",{className:`${b}-ui-sw`});return t.style.background=`linear-gradient(90deg, ${e.bg} 0 42%, ${e.surface} 42% 76%, ${e.accent} 76%)`,t}const Fc=J("segmented",320,re({...Ca(".__P__-ui-seg",'.__P__-ui-seg__item[aria-checked="true"]'),".__P__-ui-seg":{position:"relative",isolation:"isolate",display:"inline-flex",alignItems:"center",gap:"2px",maxWidth:"100%",height:"36px",padding:"4px",borderRadius:"var(--__P__-radius)",background:"var(--__P__-muted)",color:"var(--__P__-muted-foreground)"},".__P__-ui-seg--full":{display:"flex",width:"100%"},".__P__-ui-seg--sm":{height:"32px",padding:"3px"},".__P__-ui-seg__item":{display:"inline-flex",alignItems:"center",justifyContent:"center",gap:"6px",flex:"1 0 auto",height:"100%",padding:"0 12px",borderRadius:"calc(var(--__P__-radius) - 2px)",fontSize:"14px",fontWeight:500,whiteSpace:"nowrap",WebkitTapHighlightColor:"transparent",transition:`color 0.15s, background-color 0.15s, box-shadow 0.15s, transform ${C.dur} ${C.spring}`},".__P__-ui-seg--sm .__P__-ui-seg__item":{padding:"0 10px",fontSize:"13px"},'.__P__-ui-seg__item:hover, .__P__-ui-seg__item[aria-checked="true"]':{color:"var(--__P__-foreground)"},'.__P__-ui-seg__item[aria-checked="true"]':{background:"var(--__P__-background)",boxShadow:"0 1px 3px rgba(0,0,0,0.2)"},".__P__-ui-seg__item:active:not(:disabled)":{transform:`scale(calc(1 - 0.05 * ${C.k}))`},".__P__-ui-seg__item:disabled":{opacity:.5,pointerEvents:"none"}})),Uc=new WeakMap;function qt(e){ae(it,Fc,Na);const t=p("div",{className:ce(`${b}-ui-seg`,e.size==="sm"&&`${b}-ui-seg--sm`,e.fullWidth&&`${b}-ui-seg--full`,e.variant&&e.variant!=="pill"&&`${b}-ui-seg--${e.variant}`,e.orientation==="vertical"&&`${b}-ui-seg--vertical`,e.className)});t.setAttribute("role","radiogroup"),e.ariaLabel&&t.setAttribute("aria-label",e.ariaLabel),e.orientation==="vertical"&&t.setAttribute("aria-orientation","vertical"),e.key&&(t.dataset.key=e.key);const n=e.options.map(s=>{const u=typeof s=="string"?{value:s,label:s}:s,c=u.label===void 0?"":Re(u.label),d=p("button",{type:"button",className:`${b}-ui-seg__item`,disabled:!!(u.disabled||e.disabled)},[u.icon?he(u.icon):null,c?p("span",{textContent:c}):null]);return d.setAttribute("role","radio"),d.dataset.value=u.value,u.ariaLabel&&d.setAttribute("aria-label",u.ariaLabel),d.addEventListener("click",()=>a(u.value,!0)),d});t.append(...n);const r=()=>n.find(s=>s.dataset.value===t.dataset.value),o=Ea(t,r,n);function a(s,u,c=!1){const d=n.find(f=>f.dataset.value===s);if(!d)return;const _=t.dataset.value!==s;t.dataset.value=s;for(const f of n)f.setAttribute("aria-checked",String(f===d)),f.tabIndex=f===d?0:-1;c&&d.focus(),o(),u&&_&&e.onChange?.(s)}t.addEventListener("keydown",s=>{const u=n.filter(m=>!m.disabled),c=u.indexOf(s.target);if(c<0)return;const d=u.length-1,f={ArrowRight:c===d?0:c+1,ArrowDown:c===d?0:c+1,ArrowLeft:c===0?d:c-1,ArrowUp:c===0?d:c-1,Home:0,End:d}[s.key];if(f===void 0)return;s.preventDefault();const h=u[f];h?.dataset.value!==void 0&&a(h.dataset.value,!0,!0)});const i=e.value??n.find(s=>!s.disabled)?.dataset.value;return i!==void 0&&a(i,!1),!r()&&n[0]&&(n[0].tabIndex=0),Uc.set(t,s=>a(s,!1)),ma(t,{get:()=>t.dataset.value??"",set:s=>a(s,!1)}),t}const Ct=".__P__-ui-copy__icons",jc=J("copy-button",330,re({[Ct]:{display:"inline-grid",placeItems:"center",flexShrink:0},[`${Ct} > svg`]:{gridArea:"1 / 1",transition:`opacity ${C.fast} ${C.out}, transform ${C.slow} ${C.spring}`},[`${Ct} > svg + svg`]:{opacity:0,transform:`scale(0.5) rotate(calc(-45deg * ${C.k}))`},[`.__P__-ui-copy[data-copied] ${Ct} > svg:first-child`]:{opacity:0,transform:`scale(0.5) rotate(calc(45deg * ${C.k}))`},[`.__P__-ui-copy[data-copied] ${Ct} > svg + svg`]:{opacity:1,transform:"none",color:"var(--__P__-success)"},[`.__P__-ui-copy[data-copied] ${Ct} > svg + svg path`]:{strokeDasharray:24,strokeDashoffset:24,animation:`__P__-ui-m-draw ${C.dur} ${C.out} calc(${C.fast} / 2) forwards`}})),Da=new WeakMap;async function Wc(e){const t=typeof navigator>"u"?void 0:navigator.clipboard;if(!t?.writeText)throw new Error("pinus-ui-kit: no clipboard API here; pass copyButton({ write })");await t.writeText(e)}function Kc(e,t,n,r){clearTimeout(Da.get(e)),e.removeAttribute("data-copied"),e.offsetWidth,e.setAttribute("data-copied",""),t.textContent=n,Da.set(e,window.setTimeout(()=>{e.removeAttribute("data-copied"),t.textContent=""},r))}function Ha(e){ae(it,jc);const t=O({...e.label?{label:e.label}:{},variant:e.variant??"outline",size:e.size??(e.label?"default":"icon"),className:ce(`${b}-ui-copy`,e.className)}),n=p("span",{className:`${b}-ui-copy__icons`},[he("copy"),he("check")]);n.setAttribute("aria-hidden","true");const r=p("span",{className:`${b}-ui-sr-only`});r.setAttribute("role","status"),t.prepend(n),t.append(r);const o=e.ariaLabel??e.label;return o&&t.setAttribute("aria-label",o),t.addEventListener("click",()=>{const a=typeof e.text=="function"?e.text():e.text;Promise.resolve().then(()=>(e.write??Wc)(a)).then(()=>{Kc(t,r,e.copiedLabel??"Copied",e.duration??1500),e.onCopy?.(a)},i=>e.onError?.(i))}),t}const gr=e=>({background:`color-mix(in srgb, var(${e}) 10%, var(--__P__-card))`,borderColor:`color-mix(in srgb, var(${e}) 35%, transparent)`,color:`var(${e})`}),Vc=J("alert",385,re({".__P__-ui-alert":{position:"relative",display:"flex",alignItems:"flex-start",gap:"12px",padding:"12px 16px",border:"1px solid var(--__P__-border)",borderRadius:"var(--__P__-radius)",background:"var(--__P__-card)",color:"var(--__P__-card-foreground)",fontSize:"14px",lineHeight:"20px"},".__P__-ui-alert svg.__P__-ui-alert__icon":{width:"16px",height:"16px",marginTop:"2px",flexShrink:0,color:"currentColor"},".__P__-ui-alert__body":{display:"flex",flexDirection:"column",gap:"2px",flex:1,minWidth:0},".__P__-ui-alert__title":{fontSize:"14px",fontWeight:600,lineHeight:"20px",letterSpacing:"-0.01em"},".__P__-ui-alert__description":{fontSize:"13px",lineHeight:"19px",color:"var(--__P__-muted-foreground)",overflowWrap:"anywhere"},".__P__-ui-alert__action":{display:"flex",alignItems:"center",gap:"8px",flexShrink:0,alignSelf:"center"},".__P__-ui-alert__close":{display:"inline-flex",alignItems:"center",justifyContent:"center",width:"24px",height:"24px",padding:0,margin:"-2px -6px -2px 0",border:"none",borderRadius:"calc(var(--__P__-radius) - 4px)",background:"transparent",color:"currentColor",opacity:.6,cursor:"pointer",flexShrink:0,transition:"opacity 0.15s, background 0.15s"},".__P__-ui-alert__close:hover":{opacity:1,background:"color-mix(in srgb, currentColor 10%, transparent)"},".__P__-ui-alert__close:focus-visible":{outline:"2px solid var(--__P__-ring)",outlineOffset:"2px",opacity:1},".__P__-ui-alert__close svg.__P__-ui-icon":{width:"14px",height:"14px"},".__P__-ui-alert--destructive":gr("--__P__-danger"),".__P__-ui-alert--warning":gr("--__P__-warning"),".__P__-ui-alert--success":gr("--__P__-success"),".__P__-ui-alert--destructive .__P__-ui-alert__description, .__P__-ui-alert--warning .__P__-ui-alert__description, .__P__-ui-alert--success .__P__-ui-alert__description":{color:"color-mix(in srgb, currentColor 82%, var(--__P__-foreground))"}})),Gc={default:"info",destructive:"circle-x",warning:"triangle-alert",success:"check"};function Yc(e,t){return e===!1?null:e===void 0||typeof e=="string"?he(e??Gc[t],`${b}-ui-alert__icon`):Bn(e)?(e.classList.add(`${b}-ui-icon`,`${b}-ui-alert__icon`),e.hasAttribute("aria-hidden")||e.setAttribute("aria-hidden","true"),e):null}function Oa(e){ae(Vc);const t=e.variant??"default",n=Re(e.title),r=e.description!==void 0?_l(e.description):[],o=p("div",{className:`${b}-ui-alert__body`},[n?p("div",{className:`${b}-ui-alert__title`,textContent:n}):null,r.length>0?p("div",{className:`${b}-ui-alert__description`},r):null]),a=p("div",{className:ce(`${b}-ui-alert`,`${b}-ui-alert--${t}`,e.className)});a.setAttribute("role",t==="destructive"||t==="warning"?"alert":"status");const i=Yc(e.icon,t);if(i&&a.append(i),a.append(o),e.action&&a.append(p("div",{className:`${b}-ui-alert__action`},[e.action])),e.dismissible){const s=p("button",{type:"button",className:`${b}-ui-alert__close`,onClick:()=>{a.remove(),e.onDismiss?.()}},[he("x")]);s.setAttribute("aria-label",Dt("dismiss")),a.append(s)}return a}const za=e=>({background:`color-mix(in srgb, var(${e}) 15%, transparent)`,color:`var(${e})`,borderColor:`color-mix(in srgb, var(${e}) 30%, transparent)`}),Xc=J("chip",390,re({".__P__-ui-chip":{display:"inline-flex",alignItems:"center",border:"1px solid transparent",borderRadius:"9999px",fontSize:"12px",fontWeight:500,lineHeight:"16px",whiteSpace:"nowrap",userSelect:"none",transition:"background 0.15s, border-color 0.15s, color 0.15s, box-shadow 0.15s"},".__P__-ui-chip__body":{display:"inline-flex",alignItems:"center",gap:"4px",padding:"3px 10px",border:"none",borderRadius:"9999px",background:"transparent",color:"inherit",font:"inherit",lineHeight:"inherit"},"button.__P__-ui-chip__body":{cursor:"pointer"},"button.__P__-ui-chip__body:focus-visible":{outline:"2px solid var(--__P__-ring)",outlineOffset:"1px"},".__P__-ui-chip--removable .__P__-ui-chip__body":{paddingRight:"4px"},".__P__-ui-chip__body svg.__P__-ui-icon":{width:"12px",height:"12px",flexShrink:0},".__P__-ui-chip__prefix":{opacity:.65,fontWeight:400},".__P__-ui-chip__remove":{display:"inline-flex",alignItems:"center",justifyContent:"center",width:"18px",height:"18px",marginRight:"3px",padding:0,border:"none",borderRadius:"9999px",background:"transparent",color:"currentColor",opacity:.7,cursor:"pointer",flexShrink:0,transition:"opacity 0.15s, background 0.15s"},".__P__-ui-chip__remove:hover":{opacity:1,background:"color-mix(in srgb, currentColor 15%, transparent)"},".__P__-ui-chip__remove:focus-visible":{outline:"2px solid var(--__P__-ring)",outlineOffset:"1px",opacity:1},".__P__-ui-chip__remove svg.__P__-ui-icon":{width:"11px",height:"11px"},".__P__-ui-chip--default":{background:"var(--__P__-primary)",color:"var(--__P__-primary-foreground)"},".__P__-ui-chip--clickable.__P__-ui-chip--default:hover":{background:"color-mix(in srgb, var(--__P__-primary) 90%, transparent)"},".__P__-ui-chip--secondary":{background:"var(--__P__-secondary)",color:"var(--__P__-secondary-foreground)"},".__P__-ui-chip--clickable.__P__-ui-chip--secondary:hover":{background:"color-mix(in srgb, var(--__P__-secondary) 82%, var(--__P__-foreground))"},".__P__-ui-chip--outline":{background:"transparent",borderColor:"var(--__P__-border)",color:"var(--__P__-foreground)"},".__P__-ui-chip--clickable.__P__-ui-chip--outline:hover":{background:"var(--__P__-accent)",color:"var(--__P__-accent-foreground)"},".__P__-ui-chip--destructive":{background:"var(--__P__-destructive)",color:"var(--__P__-destructive-foreground)"},".__P__-ui-chip--clickable.__P__-ui-chip--destructive:hover":{background:"color-mix(in srgb, var(--__P__-destructive) 88%, transparent)"},".__P__-ui-chip--success":za("--__P__-success"),".__P__-ui-chip--clickable.__P__-ui-chip--success:hover":{background:"color-mix(in srgb, var(--__P__-success) 24%, transparent)"},".__P__-ui-chip--warning":za("--__P__-warning"),".__P__-ui-chip--clickable.__P__-ui-chip--warning:hover":{background:"color-mix(in srgb, var(--__P__-warning) 24%, transparent)"},".__P__-ui-chip--active.__P__-ui-chip--outline, .__P__-ui-chip--active.__P__-ui-chip--secondary":{background:"var(--__P__-primary)",color:"var(--__P__-primary-foreground)",borderColor:"var(--__P__-primary)"},".__P__-ui-chip--active:not(.__P__-ui-chip--outline):not(.__P__-ui-chip--secondary)":{boxShadow:"0 0 0 2px var(--__P__-ring)"}}));function Jc(e){return e?typeof e=="string"?he(e):Bn(e)?(e.classList.add(`${b}-ui-icon`),e.hasAttribute("aria-hidden")||e.setAttribute("aria-hidden","true"),e):null:null}function Qc(e){ae(Xc);const t=e.variant??"default",n=Re(e.label),r=Re(e.prefix),o=typeof e.onClick=="function",a=typeof e.onRemove=="function",i=[Jc(e.icon),r?p("span",{className:`${b}-ui-chip__prefix`,textContent:r}):null,p("span",{className:`${b}-ui-chip__label`,textContent:n})],s=o?p("button",{type:"button",className:`${b}-ui-chip__body`},i):p("span",{className:`${b}-ui-chip__body`},i);o&&e.active!==void 0&&s.setAttribute("aria-pressed",String(e.active));const u=p("span",{className:ce(`${b}-ui-chip`,`${b}-ui-chip--${t}`,o&&`${b}-ui-chip--clickable`,a&&`${b}-ui-chip--removable`,e.active&&`${b}-ui-chip--active`,e.className)},[s]);if(e.active!==void 0&&(u.dataset.state=e.active?"active":"inactive"),e.title&&(u.title=e.title),o&&u.addEventListener("click",c=>{e.onClick?.(c)}),a){const c=p("button",{type:"button",className:`${b}-ui-chip__remove`,onClick:_=>{_.stopPropagation(),e.onRemove?.(_)}},[he("x")]),d=e.removeLabel!==void 0?Re(e.removeLabel):`${Dt("dismiss")} ${r}${n}`.trim();c.setAttribute("aria-label",d),u.append(c)}return u}const Zc={"common.close":"Close","common.save":"Save","common.copy":"Copy","common.copied":"Copied","common.restore":"Restore","common.retry":"Retry","common.language":"Language","common.lang.auto":"Auto","common.lang.ru":"RU","common.lang.en":"EN","common.updateAvailable":"Update available","common.install":"Install","common.upToDate":"Up to date","common.updateFailed":"Update check failed","menu.open":"Open ExHentai Hub","menu.settings":"Settings & Modules","menu.restore":"Restore session","menu.copyJson":"Copy JSON","menu.toEH":"Open E-Hentai","menu.toEx":"Open ExHentai","menu.checkUpdates":"Check updates","auth.title":"ExHentai","auth.moduleName":"Auth & Session","auth.moduleDesc":"Auto login, cookie guard, and incognito sync","auth.login":"Login","auth.password":"Password","auth.signIn":"Sign in","auth.forum":"Forum","auth.advanced":"Advanced","auth.switchAccount":"Switch account","auth.sessionActive":"Session active","auth.importLabel":"Import (header / JSON / Netscape)","auth.memberId":"Member ID","auth.igneous":"Igneous","auth.passHash":"Pass hash","auth.autoOpen":"Auto-open dialog","auth.autoReload":"Auto-reload page","auth.syncEH":"Sync E-Hentai","auth.syncEx":"Sync ExHentai","auth.dotOk":"ExHentai: signed in","auth.dotWarn":"ExHentai: sign in required","auth.status.manual":"Signed in","auth.status.sad_panda":"Session expired","auth.status.missing_credentials":"Sign in required","auth.status.unauthenticated_page":"Sign in required","auth.status.igneous_mystery":"Token rejected","auth.status.missing_igneous":"Missing token","auth.msg.enterCreds":"Enter login and password","auth.msg.verifyOnForum":"Verify on forum","auth.msg.badCreds":"Wrong login or password","auth.msg.networkError":"Network error","auth.msg.done":"Done","auth.msg.doneNoToken":"Signed in, no token","auth.msg.imported":"Imported","auth.msg.rejectedToken":"Rejected","auth.msg.badId":"Invalid ID","auth.msg.badHash":"Invalid hash","auth.msg.badIgneous":"Invalid igneous","auth.msg.saved":"Saved","auth.msg.restored":"Restored","settings.title":"ExHentai Settings","settings.btn":"Settings","settings.openHub":"Settings & Modules","settings.tab.appearance":"Appearance","settings.tab.modules":"Modules","settings.general":"General","settings.shadcn.enable":"Shadcn UI theme","settings.shadcn.preset":"Theme preset","settings.shadcn.accent":"Accent color","settings.shadcn.radius":"Corners","settings.dockPos":"Corner button position","settings.dockPos.br":"Bottom-right","settings.dockPos.bl":"Bottom-left","settings.dockPos.tr":"Top-right","settings.dockPos.tl":"Top-left","settings.preview.title":"Preview","settings.preview.tag":"female:tag","settings.preview.btn":"Action","settings.accent.theme":"Theme","settings.accent.zinc":"Zinc","settings.accent.blue":"Blue","settings.accent.violet":"Violet","settings.accent.rose":"Rose","settings.accent.amber":"Amber","settings.accent.emerald":"Emerald","settings.accent.cyan":"Cyan","settings.radius.sharp":"2px","settings.radius.small":"5px","settings.radius.default":"8px","settings.radius.round":"12px","settings.modules.locked":"Core","settings.modules.active":"Enabled","settings.modules.off":"Off","settings.updates.check":"Check updates","mod.ui.shadcn.name":"Shadcn UI Theme","mod.ui.shadcn.desc":"Full ExHentai restyle with presets, accents, and light themes","mod.search.tagSuggest.name":"Tag Autocomplete","mod.search.tagSuggest.desc":"Live tag suggestions, short namespaces, and synced bookmarks","ts.bookmarks":"Bookmarks","ts.tags":"Tags","ts.loading":"Loading...","ts.empty":"No matching tags","ts.error":"Failed to load tags","ts.pin":"Bookmark tag","ts.unpin":"Remove bookmark","ts.chipsToggle":"Interactive tag chips bar","ts.cacheTtl":"Cache TTL","ts.clearCache":"Clear cache","ts.cacheCleared":"Tag cache cleared","ts.copyBookmarks":"Copy bookmarks","ts.chipHint":"Click: cycle - / ~ · Middle-click: remove","settings.tab.filters":"Filters & Tracker","settings.tab.tools":"Tools","settings.fullWidth":"Full width layout","settings.adsBeGone":"Hide ad iframes","mod.gallery.tracker.name":"Tracker & Filters","mod.gallery.tracker.desc":"Visited history, hidden galleries, regex filters, and tag preview","mod.gallery.autopager.name":"Autopager & Perks","mod.gallery.autopager.desc":"Infinite scroll, lazy thumbnails with comment pause, full width, ad block","mod.gallery.enhancer.name":"Page Enhancer","mod.gallery.enhancer.desc":"Quick favorites, in-page popups, magnet copy, hover preview, MPV & hotkeys","mod.reader.comic.name":"Comic Reader","mod.reader.comic.desc":"Fullscreen reader with single/double/vertical modes, RTL/LTR, zoom & filters","mod.favorites.export.name":"Favorites Export","mod.favorites.export.desc":"Crawl and export favorites to TXT, JSON, or CSV","tracker.visited":"Visited","tracker.hidden":"Hidden","tracker.downloaded":"Downloaded","tracker.hideVisited":"Hide visited","tracker.showVisited":"Show visited","tracker.showHidden":"Show hidden","tracker.hideHidden":"Hide hidden","tracker.filtersOn":"Filters on","tracker.filtersOff":"Filters off","tracker.history":"History","tracker.batchOpen":"Open batch","tracker.softHide":"Soft hide (dim instead of remove)","tracker.filtersEnabled":"Enable client-side filters","tracker.tagPreview":"Tag preview on hover","tracker.minPages":"Minimum pages","tracker.minRating":"Minimum rating","tracker.titleRegex":"Title regex (one per line)","tracker.uploaderRegex":"Uploader regex (one per line)","tracker.tagRegex":"Tag regex (one per line)","tracker.never":"Never visited","tracker.hide":"Hide","tracker.unhide":"Unhide","tracker.delete":"Delete","tracker.export":"Export","tracker.import":"Import","tracker.clear":"Clear","tracker.openHistory":"Open history","tracker.noRecords":"No records yet","tracker.emptyTitle":"No items","tracker.hiddenCount":"Filtered on page","tracker.batchOpened":"Opened galleries","tracker.imported":"Imported entries","tracker.cleared":"Store cleared","ap.infiniteList":"Infinite scroll on lists","ap.moreThumbs":"Load more thumbnails on gallery page","ap.commentPause":"Pause thumbnails for comments","ap.prefetchNext":"Prefetch next page in background","ap.liveUrl":"Update URL while scrolling","ap.maxPages":"Max auto-loaded pages (0 = unlimited)","ap.page":"Page","ap.loading":"Loading...","ap.paused":"Paused","ap.done":"End","ap.pause":"Pause","ap.resume":"Resume","ap.comments":"Comments","ap.top":"Top","ap.bottom":"Bottom","ap.prev":"Prev","ap.next":"Next","ap.loadMore":"Load more","enh.quickFav":"Quick favorites picker","enh.betterPopups":"In-page archive/torrent/fav popups","enh.copyMagnet":"Copy magnet button on torrents","enh.quickTorrent":"Direct download single torrent","enh.jpTitle":"Japanese tab title","enh.hoverPreview":"Thumbnail hover preview","enh.commentLinks":"Linkify URLs in comments","enh.altRating":"Alternative fav/rating ratio","enh.jumpButtons":"Top / Bottom jump buttons","enh.openNewTab":"Open galleries in new tab","enh.improvedNav":"Extra navigation links","enh.dawnReward":"Collect daily Dawn reward","enh.keyNav":"Keyboard navigation (J/K, Arrows)","enh.mpv":"MPV viewer enhancements","enh.galleryTagSearch":"Alt-click tag search on gallery","enh.favTitle":"Quick Favorite","enh.favNote":"Note (optional)","enh.favRemove":"Remove from Favorites","enh.favSaved":"Favorite updated","enh.favFailed":"Favorite request failed","enh.magnet":"Magnet","enh.archive":"Archive","enh.torrents":"Torrents","enh.forums":"Forums","enh.wiki":"Wiki","enh.switchEH":"E-Hentai","enh.switchEX":"ExHentai","enh.fitHeight":"Fit height","enh.fitWidth":"Fit width","enh.commentHideUsers":"Hide comments by users (CSV)","enh.commentHideKeywords":"Hide comments by keywords (CSV)","enh.dawnCollected":"Daily Dawn reward checked","enh.archiveBtn":"A","enh.tierMasterwork":"Masterwork","enh.tierExcellent":"Excellent","enh.tierGood":"Good","enh.tierAverage":"Average","enh.tierLow":"Low","reader.launch":"Read Comic","reader.open":"Open Reader","reader.fitScreen":"Fit screen","reader.fitOriginal":"Original","reader.mode":"Reader mode","reader.mode.single":"Single","reader.mode.double":"Double","reader.mode.auto":"Auto","reader.mode.vertical":"Vertical","reader.dir":"Direction","reader.dir.rtl":"RTL","reader.dir.ltr":"LTR","reader.fit":"Image fit","reader.fit.contain":"Contain","reader.fit.width":"Width","reader.fit.height":"Height","reader.fit.original":"Original","reader.preload":"Preload pages","reader.pageFill":"Page fill","reader.filters":"Filters","reader.brightness":"Brightness","reader.contrast":"Contrast","reader.saturate":"Saturation","reader.autoScroll":"Auto-scroll","reader.fullscreen":"Fullscreen","reader.reload":"Reload","reader.jumpPrompt":"Jump to page","reader.errorRetry":"Failed to load — click to retry","reader.quota509":"Image viewing limit reached (509)","reader.resume":"Resume page","fav.exportBtn":"Export Favorites","fav.title":"Export All Favorites","fav.start":"Start","fav.stop":"Stop","fav.delay":"Delay (ms)","fav.hideTable":"Hide page table while crawling","fav.toggleTitles":"Toggle titles","fav.downloadTxt":"TXT","fav.downloadJson":"JSON","fav.downloadCsv":"CSV","fav.idle":"Ready to crawl from current page","fav.running":"Crawling","fav.stopped":"Stopped","fav.done":"Completed","fav.warnOffset":"Warning: URL is paginated — crawl starts from this page","fav.noHits":"No favorites found on this page","fav.items":"items","fav.pages":"pages","antiban.title":"Anti-ban guard","antiban.profile":"Request profile","antiban.profile.safe":"Safe","antiban.profile.balanced":"Balanced","antiban.profile.fast":"Fast","antiban.status":"Status","antiban.ok":"OK","antiban.cooldown":"Cooldown","antiban.reset":"Reset","antiban.toast":"Rate limit detected — requests paused","ap.delayMs":"Page delay (ms)"},ed={"common.close":"Закрыть","common.save":"Сохранить","common.copy":"Копировать","common.copied":"Скопировано","common.restore":"Восстановить","common.retry":"Повторить","common.language":"Язык","common.lang.auto":"Авто","common.lang.ru":"RU","common.lang.en":"EN","common.updateAvailable":"Доступна","common.install":"Обновить","common.upToDate":"Актуальная версия","common.updateFailed":"Ошибка проверки обновлений","menu.open":"Открыть ExHentai Hub","menu.settings":"Настройки и модули","menu.restore":"Восстановить сессию","menu.copyJson":"Копировать JSON","menu.toEH":"Открыть E-Hentai","menu.toEx":"Открыть ExHentai","menu.checkUpdates":"Проверить обновления","auth.title":"ExHentai","auth.moduleName":"Вход и сессия","auth.moduleDesc":"Автовход, защита кук и синк в инкогнито","auth.login":"Логин","auth.password":"Пароль","auth.signIn":"Войти","auth.forum":"Форум","auth.advanced":"Дополнительно","auth.switchAccount":"Сменить аккаунт","auth.sessionActive":"Сессия активна","auth.importLabel":"Импорт (header / JSON / Netscape)","auth.memberId":"Member ID","auth.igneous":"Igneous","auth.passHash":"Pass hash","auth.autoOpen":"Автооткрытие окна","auth.autoReload":"Автообновление страницы","auth.syncEH":"Синк с E-Hentai","auth.syncEx":"Синк с ExHentai","auth.dotOk":"ExHentai: вход выполнен","auth.dotWarn":"ExHentai: нужен вход","auth.status.manual":"Вход выполнен","auth.status.sad_panda":"Сессия истекла","auth.status.missing_credentials":"Нужен вход","auth.status.unauthenticated_page":"Нужен вход","auth.status.igneous_mystery":"Токен отклонён","auth.status.missing_igneous":"Нет токена","auth.msg.enterCreds":"Введите логин и пароль","auth.msg.verifyOnForum":"Нужна проверка на форуме","auth.msg.badCreds":"Неверный логин или пароль","auth.msg.networkError":"Ошибка сети","auth.msg.done":"Готово","auth.msg.doneNoToken":"Вошёл, но токена нет","auth.msg.imported":"Импортировано","auth.msg.rejectedToken":"Отклонён","auth.msg.badId":"Некорректный ID","auth.msg.badHash":"Некорректный hash","auth.msg.badIgneous":"Недопустимый igneous","auth.msg.saved":"Сохранено","auth.msg.restored":"Восстановлено","settings.title":"Настройки ExHentai","settings.btn":"Настройки","settings.openHub":"Настройки и модули","settings.tab.appearance":"Оформление","settings.tab.modules":"Модули","settings.general":"Общие","settings.shadcn.enable":"Тема shadcn/ui","settings.shadcn.preset":"Пресет темы","settings.shadcn.accent":"Акцент","settings.shadcn.radius":"Скругление","settings.dockPos":"Позиция кнопки в углу","settings.dockPos.br":"Снизу справа","settings.dockPos.bl":"Снизу слева","settings.dockPos.tr":"Сверху справа","settings.dockPos.tl":"Сверху слева","settings.preview.title":"Превью","settings.preview.tag":"female:tag","settings.preview.btn":"Кнопка","settings.accent.theme":"По теме","settings.accent.zinc":"Цинк","settings.accent.blue":"Синий","settings.accent.violet":"Фиолетовый","settings.accent.rose":"Розовый","settings.accent.amber":"Янтарный","settings.accent.emerald":"Изумрудный","settings.accent.cyan":"Бирюзовый","settings.radius.sharp":"2px","settings.radius.small":"5px","settings.radius.default":"8px","settings.radius.round":"12px","settings.modules.locked":"Базовый","settings.modules.active":"Вкл","settings.modules.off":"Выкл","settings.updates.check":"Проверить обновления","mod.ui.shadcn.name":"Тема shadcn/ui","mod.ui.shadcn.desc":"Редизайн ExHentai с пресетами, акцентами и светлыми темами","mod.search.tagSuggest.name":"Подсказки тегов","mod.search.tagSuggest.desc":"Автодополнение, короткие неймспейсы и закладки тегов","ts.bookmarks":"Закладки","ts.tags":"Теги","ts.loading":"Загрузка...","ts.empty":"Ничего не найдено","ts.error":"Не удалось загрузить теги","ts.pin":"В закладки","ts.unpin":"Убрать из закладок","ts.chipsToggle":"Панель чипов тегов","ts.cacheTtl":"Кэш подсказок","ts.clearCache":"Очистить кэш","ts.cacheCleared":"Кэш тегов очищен","ts.copyBookmarks":"Копировать закладки","ts.chipHint":"Клик: - / ~ · Средняя кнопка: удалить","settings.tab.filters":"Фильтры и история","settings.tab.tools":"Инструменты","settings.fullWidth":"Во всю ширину экрана","settings.adsBeGone":"Скрыть рекламу (iframe)","mod.gallery.tracker.name":"Трекер и фильтры","mod.gallery.tracker.desc":"История просмотров, скрытые галереи, regex-фильтры и превью тегов","mod.gallery.autopager.name":"Автоподгрузка и Perks","mod.gallery.autopager.desc":"Бесконечная лента, ленивые миниатюры с паузой на комменты, полная ширина","mod.gallery.enhancer.name":"Улучшатель страниц","mod.gallery.enhancer.desc":"Быстрое избранное, попапы, magnet, превью, MPV и горячие клавиши","mod.reader.comic.name":"Читалка манги","mod.reader.comic.desc":"Полноэкранный ридер: 1/2 страницы, вертикальный режим, RTL/LTR, зум и фильтры","mod.favorites.export.name":"Экспорт избранного","mod.favorites.export.desc":"Сбор и выгрузка избранного в TXT, JSON и CSV","tracker.visited":"Просмотрено","tracker.hidden":"Скрыто","tracker.downloaded":"Скачано","tracker.hideVisited":"Скрыть просм.","tracker.showVisited":"Показать просм.","tracker.showHidden":"Показать скрытые","tracker.hideHidden":"Спрятать скрытые","tracker.filtersOn":"Фильтры вкл","tracker.filtersOff":"Фильтры выкл","tracker.history":"История","tracker.batchOpen":"Открыть пачку","tracker.softHide":"Мягкое скрытие (затемнение вместо удаления)","tracker.filtersEnabled":"Включить фильтры на клиенте","tracker.tagPreview":"Превью тегов при наведении","tracker.minPages":"Минимум страниц","tracker.minRating":"Минимальный рейтинг","tracker.titleRegex":"Regex по названию (по строке)","tracker.uploaderRegex":"Regex по автору (по строке)","tracker.tagRegex":"Regex по тегам (по строке)","tracker.never":"Не открывалось","tracker.hide":"Скрыть","tracker.unhide":"Показать","tracker.delete":"Удалить","tracker.export":"Экспорт","tracker.import":"Импорт","tracker.clear":"Очистить","tracker.openHistory":"Открыть историю","tracker.noRecords":"Записей пока нет","tracker.emptyTitle":"Пусто","tracker.hiddenCount":"Скрыто на странице","tracker.batchOpened":"Открыто галерей","tracker.imported":"Импортировано записей","tracker.cleared":"Список очищен","ap.infiniteList":"Бесконечная прокрутка списков","ap.moreThumbs":"Догрузка миниатюр на странице галереи","ap.commentPause":"Пауза миниатюр при переходе к комментам","ap.prefetchNext":"Предзагрузка следующей страницы","ap.liveUrl":"Обновлять URL при прокрутке","ap.maxPages":"Макс. страниц (0 = без лимита)","ap.page":"Страница","ap.loading":"Загрузка...","ap.paused":"Пауза","ap.done":"Конец","ap.pause":"Пауза","ap.resume":"Продолжить","ap.comments":"Комментарии","ap.top":"Наверх","ap.bottom":"Вниз","ap.prev":"Назад","ap.next":"Далее","ap.loadMore":"Загрузить ещё","enh.quickFav":"Быстрое избранное","enh.betterPopups":"Встроенные попапы (архив, торренты, избранное)","enh.copyMagnet":"Кнопка Magnet для торрентов","enh.quickTorrent":"Сразу качать единственный торрент","enh.jpTitle":"Японский заголовок вкладки","enh.hoverPreview":"Превью миниатюр при наведении","enh.commentLinks":"Кликабельные ссылки в комментариях","enh.altRating":"Рейтинг избранное/оценки","enh.jumpButtons":"Кнопки Вверх / Вниз","enh.openNewTab":"Открывать галереи в новой вкладке","enh.improvedNav":"Доп. ссылки в верхнем меню","enh.dawnReward":"Ежедневная награда Dawn","enh.keyNav":"Навигация клавишами (J/K, стрелки)","enh.mpv":"Улучшения MPV-ридера","enh.galleryTagSearch":"Alt+клик по тегу для поиска","enh.favTitle":"В избранное","enh.favNote":"Заметка (необязательно)","enh.favRemove":"Удалить из избранного","enh.favSaved":"Избранное обновлено","enh.favFailed":"Ошибка избранного","enh.magnet":"Magnet","enh.archive":"Архив","enh.torrents":"Торренты","enh.forums":"Форум","enh.wiki":"Вики","enh.switchEH":"E-Hentai","enh.switchEX":"ExHentai","enh.fitHeight":"По высоте","enh.fitWidth":"По ширине","enh.commentHideUsers":"Скрыть комменты от (CSV)","enh.commentHideKeywords":"Скрыть комменты со словами (CSV)","enh.dawnCollected":"Награда Dawn проверена","enh.archiveBtn":"A","enh.tierMasterwork":"Шедевр","enh.tierExcellent":"Отлично","enh.tierGood":"Хорошо","enh.tierAverage":"Средне","enh.tierLow":"Низкий","reader.launch":"Читать мангу","reader.open":"Открыть ридер","reader.fitScreen":"Вписать в экран","reader.fitOriginal":"Оригинал","reader.mode":"Режим чтения","reader.mode.single":"1 стр.","reader.mode.double":"Разворот","reader.mode.auto":"Авто","reader.mode.vertical":"Лента","reader.dir":"Направление","reader.dir.rtl":"RTL","reader.dir.ltr":"LTR","reader.fit":"Масштаб","reader.fit.contain":"Вписать","reader.fit.width":"По ширине","reader.fit.height":"По высоте","reader.fit.original":"100%","reader.preload":"Предзагрузка стр.","reader.pageFill":"Сдвиг разворота","reader.filters":"Фильтры","reader.brightness":"Яркость","reader.contrast":"Контраст","reader.saturate":"Насыщенность","reader.autoScroll":"Автопрокрутка","reader.fullscreen":"Полный экран","reader.reload":"Перезагрузить","reader.jumpPrompt":"Перейти на страницу","reader.errorRetry":"Ошибка загрузки — нажмите для повтора","reader.quota509":"Достигнут лимит просмотров (509)","reader.resume":"Продолжить со стр.","fav.exportBtn":"Экспорт избранного","fav.title":"Экспорт всего избранного","fav.start":"Старт","fav.stop":"Стоп","fav.delay":"Пауза (мс)","fav.hideTable":"Скрыть таблицу во время сбора","fav.toggleTitles":"Заголовки вкл/выкл","fav.downloadTxt":"TXT","fav.downloadJson":"JSON","fav.downloadCsv":"CSV","fav.idle":"Готово к сбору с текущей страницы","fav.running":"Сбор","fav.stopped":"Остановлено","fav.done":"Готово","fav.warnOffset":"Внимание: сбор пойдёт с текущей страницы","fav.noHits":"На странице нет избранного","fav.items":"шт.","fav.pages":"стр.","antiban.title":"Антибан и лимиты","antiban.profile":"Профиль запросов","antiban.profile.safe":"Осторожный","antiban.profile.balanced":"Баланс","antiban.profile.fast":"Быстрый","antiban.status":"Статус","antiban.ok":"ОК","antiban.cooldown":"Пауза","antiban.reset":"Сбросить","antiban.toast":"Лимит запросов — пауза для защиты от бана","ap.delayMs":"Пауза между стр. (мс)"},qa="core.lang",mr=new Set;function Ba(){const e=ke(qa,"auto");return e==="ru"||e==="en"?e:"auto"}function br(e=Ba()){return e==="ru"||e==="en"?e:(typeof navigator<"u"&&navigator.language||"en").toLowerCase().startsWith("ru")?"ru":"en"}function td(e){xe(qa,e);for(const t of mr)try{t()}catch{}try{Zl()}catch{}}function Bt(e){return mr.add(e),()=>mr.delete(e)}function l(e,t){return br(t)==="ru"?ed[e]:Zc[e]}let Fa=!1;function nd(){Fa||(Fa=!0,nl({prefix:"ehx",strings:{close:()=>l("common.close"),dismiss:()=>l("common.close")},container:()=>document.documentElement}),Wl("dark"))}const st=new Map,$t=[],xr=[],vr=new Set;function rd(){for(const e of vr)try{e()}catch{}}function Ua(e){return vr.add(e),()=>vr.delete(e)}function od(e){const t=new Map(e.map(i=>[i.id,i])),n=new Map,r=new Map;for(const i of e)n.set(i.id,0),r.set(i.id,[]);for(const i of e){const s=new Set([...i.requires??[],...i.after??[]]);for(const u of s)!t.has(u)||u===i.id||(r.get(u)?.push(i.id),n.set(i.id,(n.get(i.id)??0)+1))}const o=[];for(const i of e)(n.get(i.id)??0)===0&&o.push(i.id);const a=[];for(;o.length>0;){const i=o.shift();if(i){a.push(i);for(const s of r.get(i)??[]){const u=(n.get(s)??0)-1;n.set(s,u),u===0&&o.push(s)}}}for(const i of e)a.includes(i.id)||a.push(i.id);return a}function ad(e){st.clear(),$t.length=0;for(const t of e){const n=t.locked?!0:ot(t.id,"enabled",t.defaultEnabled);st.set(t.id,{module:t,enabled:n,setupDone:!1,mounted:!1,cleanups:[]})}$t.push(...od(e))}function id(){return $t.map(e=>st.get(e)).filter(e=>!!e).map(e=>({id:e.module.id,name:e.module.name(),description:e.module.description?e.module.description():"",enabled:e.enabled,locked:!!e.module.locked}))}function Ft(e){return st.get(e)?.enabled??!1}function ja(e,t,n){return e.sites&&!e.sites.includes(t)?!1:e.pages==="any"?!0:e.pages.includes(n)}function yr(e,t,n){return{moduleId:e.module.id,site:t,page:n,onCleanup(r){e.cleanups.push(r)}}}function Et(e,t,n){try{n()}catch(r){Js(e,`${t} failed`,r)}}function sd(){const e=be(),t=Ro();for(const n of $t){const r=st.get(n);!r||!r.enabled||ja(r.module,e,t)&&r.module.early&&Et(n,"early",()=>r.module.early?.())}}function Wa(e){const t=be(),n=Ro();for(const r of $t){const o=st.get(r);if(!o)continue;const a=o.enabled&&ja(o.module,t,n);if(a&&!o.mounted){if(o.module.styles){const s=typeof o.module.styles=="function"?o.module.styles():o.module.styles;s.trim()&&we(`ehx-mod-${r}`,s)}const i=yr(o,t,n);!o.setupDone&&o.module.setup&&(Et(r,"setup",()=>o.module.setup?.(i)),o.setupDone=!0),o.module.mount&&Et(r,"mount",()=>o.module.mount?.(i)),o.mounted=!0}else if(a&&o.mounted&&o.module.update){const i=yr(o,t,n);Et(r,"update",()=>o.module.update?.(i))}else!a&&o.mounted&&ld(o,t,n)}}function ld(e,t,n){for(;e.cleanups.length>0;){const r=e.cleanups.pop();r&&Et(e.module.id,"cleanup",r)}if(e.module.unmount){const r=yr(e,t,n);Et(e.module.id,"unmount",()=>e.module.unmount?.(r))}e.mounted=!1}function wr(e,t){const n=st.get(e);!n||n.module.locked||(n.enabled=t,Fe(e,"enabled",t),Wa(),Pr(),rd())}function Pr(){for(;xr.length>0;)Ys(xr.pop()??null);for(const e of $t){const t=st.get(e);if(!(!t||!t.enabled||!t.module.menuCommands))for(const n of t.module.menuCommands())xr.push(Gs(n.label(),()=>void n.action()))}}const kr="core.updateCache.v1",cd=1440*60*1e3,dd="https://api.github.com/repos/bropines/exhentai-auth-userscript/releases/latest",hn="https://github.com/bropines/exhentai-auth-userscript/releases/latest/download/exhentai-auth.user.js";function Ka(e){return e.trim().replace(/^v/i,"").split(".").map(t=>Number.parseInt(t,10)||0)}function ud(e,t){const n=Ka(e),r=Ka(t),o=Math.max(n.length,r.length);for(let a=0;a<o;a+=1){const i=n[a]??0,s=r[a]??0;if(i!==s)return i>s}return!1}function Sr(e,t){return{currentVersion:t,latestVersion:e.latestVersion,hasUpdate:ud(e.latestVersion,t),downloadUrl:e.downloadUrl||hn,releaseUrl:e.releaseUrl||hn}}function pd(e="1.1.0"){const t=ke(kr,null);return!t||typeof t.checkedAt!="number"?null:Sr(t,e)}async function Cr(e=!1,t="1.1.0"){const n=ke(kr,null);if(!e&&n&&typeof n.checkedAt=="number"&&Date.now()-n.checkedAt<cd)return Sr(n,t);try{const r=await nn({method:"GET",url:dd,headers:{Accept:"application/vnd.github+json"},withCredentials:!1,timeout:1e4});if(r.status!==200)return null;const o=JSON.parse(r.responseText),a=(o.tag_name??"").replace(/^v/i,"").trim();if(!a)return null;const i=o.assets?.find(u=>u.name==="exhentai-auth.user.js"),s={checkedAt:Date.now(),latestVersion:a,downloadUrl:i?.browser_download_url||hn,releaseUrl:o.html_url||hn};return xe(kr,s),Sr(s,t)}catch{return null}}const gn=new Map;function $r(e,t){return gn.set(e,t),()=>{gn.get(e)===t&&gn.delete(e)}}function Er(e){for(const[t,n]of gn)if(t!==e)try{n()}catch{}}const _d={safe:{pageIntervalMs:2e3,apiIntervalMs:600,jitterMaxMs:500,maxPerMinute:18,maxConcurrent:1},balanced:{pageIntervalMs:1200,apiIntervalMs:450,jitterMaxMs:350,maxPerMinute:28,maxConcurrent:1},fast:{pageIntervalMs:750,apiIntervalMs:300,jitterMaxMs:200,maxPerMinute:40,maxConcurrent:1}},Va="core.queue.profile",Ga="core.queue.lastReqTs",Ya="core.queue.reqWindow",Tr="core.queue.cooldownUntil",Ar="core.queue.strikeState",Xa=6e4,fd=15*6e4,hd=6e4,gd=3e5,md=15e3;class Tt extends Error{retryAfterMs;constructor(t,n){const r=Math.max(1,Math.ceil(t/1e3));super(n??`Rate limited by server (retry after ${r}s)`),this.name="RateLimitError",this.retryAfterMs=Math.max(0,t)}}const bd=/Your IP address has been temporarily banned|This IP address has been temporarily banned|excessive pageloads|excessive request rate|opening pages too fast|temporarily banned|509\.gif|Image Viewing Limit|slow down/i,ht=[],Nr=new Set;let Lr=0,xd=0,Ja=0,Ut=null,Qa=0;function Za(e){return e==="safe"||e==="balanced"||e==="fast"}function ei(){const e=ke(Va,"balanced");return Za(e)?e:"balanced"}function vd(e){Za(e)&&(xe(Va,e),Mr(),Wt())}function ti(){return _d[ei()]}function yd(e){return e.length<6e3&&bd.test(e)}function wd(e,t){return e===429||e===503||e===509||yd(t)}function ni(e){const t=ke(Ya,[]);if(!Array.isArray(t))return[];const n=e-Xa;return t.filter(r=>typeof r=="number"&&Number.isFinite(r)&&r>n).sort((r,o)=>r-o)}function Pd(e){Ja=e,xe(Ga,e);const t=ni(e);t.push(e),xe(Ya,t)}function kd(){const e=ke(Tr,0);return typeof e=="number"&&Number.isFinite(e)?e:0}function jt(){const e=kd()-Date.now();return e>0?e:0}function je(){return jt()>0}function Mr(){for(const e of Nr)try{e()}catch{}}function Rr(e){return Nr.add(e),()=>{Nr.delete(e)}}function ri(){Ut!==null&&(clearTimeout(Ut),Ut=null)}function oi(e){for(ri();ht.length>0;)ht.shift()?.reject(e)}function Sd(e){const t=Date.now();if(t-Qa<md)return;Qa=t;const n=Math.max(1,Math.ceil(e/1e3));Xs("queue",`Rate limit detected — pausing requests for ${n}s`);try{K({title:`${l("antiban.toast")} (${n}s)`,variant:"destructive",duration:6e3})}catch{}}function Cd(e){const t=Date.now();let n;{const o=ke(Ar,{}),a=typeof o?.count=="number"&&Number.isFinite(o.count)?o.count:0,i=typeof o?.lastAt=="number"&&Number.isFinite(o.lastAt)?o.lastAt:0,s=t-i>fd?1:a+1;xe(Ar,{count:s,lastAt:t}),n=Math.min(gd,hd*2**(s-1))}xe(Tr,t+n);const r=new Tt(n);return oi(r),Mr(),Sd(n),n}function $d(){xe(Tr,0),xe(Ar,{count:0,lastAt:0}),Mr(),Wt()}function ai(e){ri(),Ut=setTimeout(()=>{Ut=null,Wt()},Math.max(10,e))}function Wt(){if(ht.length===0)return;const e=jt();if(e>0){oi(new Tt(e));return}const t=ti();if(Lr>=t.maxConcurrent)return;const n=Date.now(),r=ni(n);if(r.length>=t.maxPerMinute&&r[0]!==void 0){const c=r[0]+Xa-n+150;if(c>0){ai(c);return}}ht.sort((c,d)=>d.priority-c.priority||c.seq-d.seq);const o=ht[0];if(!o)return;const a=ke(Ga,0),i=Math.max(Ja,typeof a=="number"&&Number.isFinite(a)?a:0),s=o.opts.kind==="api"?t.apiIntervalMs:t.pageIntervalMs,u=Math.max(0,s+o.jitterMs-(n-i));if(u>0){ai(u);return}ht.shift(),Lr+=1,Pd(n),nn({method:o.opts.method??"GET",url:o.opts.url,headers:o.opts.headers,data:o.opts.data,withCredentials:o.opts.withCredentials??!0,timeout:o.opts.timeout??15e3}).then(c=>{const d=c.responseText||"";if(wd(c.status,d)){const _=Cd(),f=Math.max(1,Math.ceil(_/1e3)),h=c.status>=400?`Rate limited by server (HTTP ${c.status}, retry after ${f}s)`:void 0;o.reject(new Tt(_,h));return}o.resolve({status:c.status,text:d,finalUrl:c.finalUrl||o.opts.url})}).catch(c=>{o.reject(c instanceof Error?c:new Error("Request failed"))}).finally(()=>{Lr-=1,Wt()})}function Ee(e){const t=jt();if(t>0)return Promise.reject(new Tt(t));const n=ti(),r=n.jitterMaxMs>0?Math.floor(Math.random()*n.jitterMaxMs):0;return new Promise((o,a)=>{ht.push({opts:e,priority:e.priority??5,seq:++xd,jitterMs:r,resolve:o,reject:a}),Wt()})}function At(e){return new DOMParser().parseFromString(e,"text/html")}const se=":where(:not(#ehx-root, #ehx-root *, .ehx-scope, .ehx-scope *, .ehx-tokens, .ehx-tokens *))";function Ed(){return`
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

a${se} {
  color: var(--ehx-link);
  text-decoration: none;
  transition: color 150ms ease, opacity 150ms ease;
}

a${se}:hover {
  text-decoration: underline;
  text-underline-offset: 3px;
}

hr${se} {
  border: none;
  border-top: 1px solid var(--ehx-border);
  margin: 14px 0;
}

input${se}:not([type="checkbox"]):not([type="radio"]):not([type="submit"]):not([type="button"]):not([type="reset"]):not([type="image"]),
select${se},
textarea${se} {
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

input${se}:not([type="checkbox"]):not([type="radio"]):not([type="submit"]):not([type="button"]):not([type="reset"]):not([type="image"]):focus,
select${se}:focus,
textarea${se}:focus {
  border-color: var(--ehx-ring);
  box-shadow: 0 0 0 2px color-mix(in srgb, var(--ehx-ring) 25%, transparent);
}

input${se}::placeholder,
textarea${se}::placeholder {
  color: var(--ehx-muted-foreground);
}

input[type="checkbox"]${se},
input[type="radio"]${se} {
  accent-color: var(--ehx-primary);
  cursor: pointer;
}

button${se},
input[type="submit"]${se},
input[type="button"]${se},
input[type="reset"]${se} {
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

button${se}:hover,
input[type="submit"]${se}:hover,
input[type="button"]${se}:hover,
input[type="reset"]${se}:hover {
  background-color: var(--ehx-accent);
  color: var(--ehx-accent-foreground);
  border-color: var(--ehx-ring);
}

button${se}:focus-visible,
input[type="submit"]${se}:focus-visible,
input[type="button"]${se}:focus-visible {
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
}

#nb > div > img {
  display: none;
}

#nb a {
  display: inline-flex;
  align-items: center;
  padding: 6px 11px;
  border-radius: var(--ehx-radius);
  color: var(--ehx-muted-foreground);
  font-size: 13px;
  font-weight: 500;
  text-decoration: none;
  transition: background-color 150ms ease, color 150ms ease;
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
  max-width: 760px;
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
  gap: 6px;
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
  min-width: 280px;
  width: min(460px, 100%);
  height: 34px;
  padding: 6px 12px;
}

#searchbox input[type="submit"],
#searchbox button[type="submit"] {
  background-color: var(--ehx-primary);
  color: var(--ehx-primary-foreground);
  border-color: var(--ehx-primary);
  height: 34px;
  padding: 0 14px;
}

#searchbox input[type="submit"]:hover,
#searchbox button[type="submit"]:hover {
  background-color: color-mix(in srgb, var(--ehx-primary) 88%, var(--ehx-background));
  color: var(--ehx-primary-foreground);
  border-color: var(--ehx-primary);
}

#searchbox p.nopm,
.nopm {
  margin: 8px 0 0;
  color: var(--ehx-muted-foreground);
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
  padding: 0;
}

.searchnav > div {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  padding: 0;
  margin: 0;
  color: var(--ehx-muted-foreground);
  font-size: 13px;
}

.searchnav a {
  display: inline-flex;
  align-items: center;
  padding: 5px 12px;
  background-color: var(--ehx-card);
  border: 1px solid var(--ehx-border);
  border-radius: var(--ehx-radius);
  color: var(--ehx-foreground);
  font-size: 13px;
  font-weight: 500;
  text-decoration: none;
  transition: background-color 150ms ease, border-color 150ms ease;
}

.searchnav a:hover {
  background-color: var(--ehx-accent);
  border-color: var(--ehx-ring);
  text-decoration: none;
}

.searchnav select {
  height: 32px;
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

div.gm {
  background-color: var(--ehx-card);
  border: 1px solid var(--ehx-border);
  border-radius: var(--ehx-radius);
  max-width: 1220px;
  width: auto;
  margin: 16px auto;
  padding: 16px;
  box-sizing: border-box;
}

#gleft {
  margin-right: 16px;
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
  background: transparent;
  border-bottom: 1px solid var(--ehx-border);
  padding: 0 0 10px;
  margin: 0 0 12px;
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
  border-right: 1px solid var(--ehx-border);
  padding-right: 12px;
}

#gdn {
  color: var(--ehx-muted-foreground);
  font-size: 12px;
  margin: 6px 0;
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
  margin-top: 8px;
  padding-top: 8px;
  border-top: 1px solid var(--ehx-border);
  color: var(--ehx-muted-foreground);
}

#gd4 {
  border: none;
  padding: 0 12px;
  box-sizing: border-box;
}

#taglist {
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

#gd5 {
  background-color: var(--ehx-secondary);
  border: 1px solid var(--ehx-border);
  border-radius: var(--ehx-radius);
  padding: 10px 12px;
  box-sizing: border-box;
}

#gd5 p.g2,
#gd5 p.g3 {
  margin: 4px 0;
  padding: 2px 0;
}

#gd5 a {
  color: var(--ehx-foreground);
  font-size: 12px;
  font-weight: 500;
}

#gd5 a:hover {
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

#cdiv {
  background-color: var(--ehx-card);
  border: 1px solid var(--ehx-border);
  border-radius: var(--ehx-radius);
  max-width: 1220px;
  width: auto;
  margin: 14px auto;
  padding: 14px 16px;
  box-sizing: border-box;
}

.c1 {
  background-color: var(--ehx-background);
  border: 1px solid var(--ehx-border);
  border-radius: var(--ehx-radius);
  margin: 0 0 10px;
  padding: 10px 14px;
  width: auto;
  box-sizing: border-box;
}

.c2 {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  border-bottom: 1px solid var(--ehx-border);
  padding-bottom: 6px;
  margin-bottom: 8px;
}

.c3,
.c4,
.c5 {
  color: var(--ehx-muted-foreground);
  font-size: 12px;
}

.c6 {
  color: var(--ehx-foreground);
  font-size: 13px;
  line-height: 1.55;
  padding: 4px 0;
}

.c7,
.c8 {
  color: var(--ehx-muted-foreground);
  font-size: 11px;
  margin-top: 6px;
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
   Settings Page (uconfig.php: #outer, .optouter)
   ========================================================================== */

#outer {
  background-color: var(--ehx-card);
  border: 1px solid var(--ehx-border);
  border-radius: var(--ehx-radius);
  max-width: 960px;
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

#apply {
  margin-top: 16px;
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

div.gtb {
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
  color: var(--ehx-muted-foreground);
  font-size: 12px;
}

.ths,
.tha {
  display: inline-flex;
  align-items: center;
  padding: 2px 8px;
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

#tagmenu_act,
#tagmenu_new {
  background-color: var(--ehx-secondary);
  border: 1px solid var(--ehx-border);
  border-radius: var(--ehx-radius);
  color: var(--ehx-foreground);
  padding: 8px 10px;
  margin-top: 8px;
  box-sizing: border-box;
}

#gdf,
#gd6,
#gd7 {
  color: var(--ehx-muted-foreground);
  font-size: 12px;
}

#gdf a,
#gd6 a,
#gd7 a {
  color: var(--ehx-link);
}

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

#profile_outer {
  background-color: var(--ehx-secondary);
  border: 1px solid var(--ehx-border);
  border-radius: var(--ehx-radius);
  color: var(--ehx-foreground);
  padding: 12px 14px;
  margin: 0 0 14px;
  box-sizing: border-box;
}

#profile_select {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 8px;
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
`}const Ir=["zinc","slate","dark","midnight","dim","nord","dusk","forest","rose","coffee","sepia","paper"],ii=["theme","zinc","blue","violet","rose","amber","emerald","cyan"],si=["sharp","small","default","round"],li="ehx",ci={id:"zinc",label:"Zinc",bg:"#09090b",surface:"#18181b",text:"#fafafa",accent:"#fafafa",mono:!0,secondary:"#27272a",border:"#27272a",muted:"#a1a1aa"},Td={id:"slate",label:"Slate",bg:"#0f172a",surface:"#1e293b",text:"#f1f5f9",accent:"#38bdf8"},Ad=new Map(Hl.map(e=>[e.id,e]));function Nd(){const e={zinc:ci,slate:Td};for(const t of Ir){if(t==="zinc"||t==="slate")continue;const n=Ad.get(t);n&&(e[t]={id:t,label:n.label,bg:n.bg,surface:n.surface,text:n.text,accent:n.accent})}return e}const mn=Nd(),di={blue:ar.blue,violet:ar.violet,rose:"#f43f5e",amber:"#f59e0b",emerald:"#10b981",cyan:ar.cyan},ui={sharp:"2px",small:"5px",default:"8px",round:"12px"},Dr=(e,t,n)=>n>=100?e:n<=0?t:`color-mix(in srgb, ${e} ${n}%, ${t})`;function pi(e){return mn[e]??ci}function Ld(e,t){return t==="theme"?e.mono?null:e.accent:t==="zinc"?null:di[t]??(e.mono?null:e.accent)}function Md(e){const t=pi(e.preset),n=ra(t),r=t.secondary??or(t.surface,t.text,n?.1:.11),o=t.border??or(t.surface,t.text,n?.16:.13),a=t.muted??or(t.text,t.bg,.38),i=Ld(t,e.accent),s=i??t.text,u=i?Dl(i):t.surface,c=ui[e.radius]??ui.default,d=ml(n?"dark":"light",li),_=xl(u,a,li);return{...d,"--ehx-background":t.bg,"--ehx-foreground":t.text,"--ehx-card":t.surface,"--ehx-card-foreground":t.text,"--ehx-popover":t.surface,"--ehx-popover-foreground":t.text,"--ehx-primary":s,"--ehx-primary-foreground":u,"--ehx-secondary":r,"--ehx-secondary-foreground":t.text,"--ehx-muted":r,"--ehx-muted-foreground":a,"--ehx-accent":i?Dr(s,r,14):r,"--ehx-accent-foreground":t.text,"--ehx-border":o,"--ehx-input":o,"--ehx-ring":i?s:Dr(a,t.text,60),"--ehx-link":i?Dr(s,t.text,n?75:55):n?"#7cb4ff":"#0a66c2","--ehx-radius":c,"--ehx-font":bl,..._}}const Hr=':where(:not([data-theme="light"], .ehx-theme-light))';function Rd(e,t){const n=pi(e.preset),r=Md(e),o=ra(n)?"dark":"light",i=`${Object.entries(r).map(([s,u])=>`  ${s}: ${u};`).join(`
`)}
  color-scheme: ${o};`;return[`${t} {
${i}
}`,`${t} #ehx-root${Hr},
${t} .ehx-scope${Hr},
${t} .ehx-tokens${Hr} {
${i}
}`].join(`

`)}const Id=new Set(["media","supports","container","layer","document","-moz-document","starting-style"]);function bn(e,t){const n=e[t];let r=t+1;for(;r<e.length&&e[r]!==n;){if(e[r]==="\\")r++;else if(e[r]===`
`)break;r++}return r+1}function Dd(e){let t="",n=0;for(;n<e.length;){const r=e[n];if(r==='"'||r==="'"){const o=bn(e,n);t+=e.slice(n,o),n=o}else if(r==="/"&&e[n+1]==="*"){const o=e.indexOf("*/",n+2);n=o<0?e.length:o+2}else t+=r??"",n++}return t}function Hd(e,t){let n=0;for(let r=t;r<e.length;r++){const o=e[r];if(o==='"'||o==="'")r=bn(e,r)-1;else if(o==="("||o==="[")n++;else if(o===")"||o==="]")n=Math.max(0,n-1);else if(n===0&&(o==="{"||o===";"||o==="}"))return r}return e.length}function Od(e,t){let n=0;for(let r=t;r<e.length;r++){const o=e[r];if(o==='"'||o==="'")r=bn(e,r)-1;else if(o==="{")n++;else if(o==="}"&&--n===0)return r+1}return e.length}function zd(e){const t=[];let n=0,r="";for(let o=0;o<e.length;o++){const a=e[o];if(a==='"'||a==="'"){const i=bn(e,o);r+=e.slice(o,i),o=i-1;continue}a==="("||a==="["?n++:(a===")"||a==="]")&&(n=Math.max(0,n-1)),a===","&&n===0?(t.push(r),r=""):r+=a??""}return t.push(r),t.map(o=>o.trim()).filter(Boolean)}const _i=/^(?::root|html)(?![\w-])/i;function qd(e,t){return zd(e).map(n=>_i.test(n)?n.replace(_i,t):`${t} ${n}`).join(`,
`)}function fi(e,t,n){let r="",o=0;for(;o<e.length;){for(;o<e.length;){const c=e[o];if(c===void 0||!/\s|;/.test(c))break;o++}if(o>=e.length)break;if(e[o]==="}"){o++;continue}const a=Hd(e,o),i=e.slice(o,a).trim();if(a>=e.length||e[a]!=="{"){i.startsWith("@")&&n.push(`${i};`),o=a+1;continue}const s=Od(e,a),u=e.slice(a+1,Math.max(a+1,s-1));if(o=s,i.startsWith("@")){const c=(i.match(/^@([\w-]+)/)?.[1]??"").toLowerCase();r+=Id.has(c)?`${i} {
${fi(u,t,n)}}
`:`${i} {${u}}
`}else i&&(r+=`${qd(i,t)} {${u}}
`)}return r}function Bd(e,t){const n=[],r=fi(Dd(e),t,n);return{hoisted:n,body:r}}function Fd(e,t){const{hoisted:n,body:r}=Bd(e,t);return(n.length?`${n.join(`
`)}
`:"")+r}const Ye="ui.shadcn",Kt="data-ehx-ui",xn="shadcn",hi=`html[${Kt}~="${xn}"]`,vn="ehx-shadcn-base",yn="ehx-shadcn-palette",Vt={preset:"zinc",accent:"theme",radius:"default"};function Or(e,t){return typeof t=="string"&&e.includes(t)}function gi(e){return{preset:Or(Ir,e.preset)?e.preset:Vt.preset,accent:Or(ii,e.accent)?e.accent:Vt.accent,radius:Or(si,e.radius)?e.radius:Vt.radius}}function mi(){const e=rn(Ye,Vt);return gi(e)}function zr(e){const t=gi(zn(Ye,Vt,e));return(Ud()||document.getElementById(yn))&&vi(),t}function Ud(){const e=document.documentElement;return e?(e.getAttribute(Kt)??"").split(/\s+/).filter(Boolean).includes(xn):!1}function bi(e){const t=document.documentElement;if(!t)return;const n=new Set((t.getAttribute(Kt)??"").split(/\s+/).filter(Boolean));e?n.add(xn):n.delete(xn),n.size>0?t.setAttribute(Kt,[...n].join(" ")):t.removeAttribute(Kt)}function xi(){return document.head??document.documentElement}let qr=null;function jd(){return qr===null&&(qr=Fd(Ed(),hi)),qr}function Wd(){const e=xi();if(!e)return null;let t=document.getElementById(vn);return t?document.head&&t.parentElement!==document.head&&document.head.appendChild(t):(t=document.createElement("style"),t.id=vn,t.textContent=jd(),e.appendChild(t)),t}function vi(){const e=xi();if(!e)return;const t=mi(),n=`${t.preset}|${t.accent}|${t.radius}`;let r=document.getElementById(yn);r||(r=document.createElement("style"),r.id=yn),r.dataset.key!==n&&(r.dataset.key=n,r.textContent=Rd(t,hi));const o=document.getElementById(vn);o&&o.parentNode?o.nextElementSibling!==r&&o.after(r):(!r.isConnected||document.head&&r.parentElement!==document.head)&&e.appendChild(r)}function yi(){bi(!0),Wd(),vi()}function wi(){bi(!1),document.getElementById(vn)?.remove(),document.getElementById(yn)?.remove()}const Kd={id:Ye,name:()=>l("mod.ui.shadcn.name"),description:()=>l("mod.ui.shadcn.desc"),sites:["exhentai","ehentai"],pages:"any",defaultEnabled:!0,early(){yi()},mount(e){yi(),e.onCleanup(()=>{wi()})},unmount(){wi()}},Pi="auth",Br=["ipb_member_id","ipb_pass_hash","igneous","nw","datatags"],ki={ipb_member_id:"",ipb_pass_hash:"",igneous:"",nw:"1",datatags:"1",autoReload:!0,autoSyncEH:!0,syncFromExHentai:!0,autoOpenOnFail:!0,lastUpdatedAt:null},Vd=new Set(["","mystery","deleted","null","undefined"]),Gd=/^\d{1,20}$/,Yd=/^[a-f0-9]{16,128}$/i;function lt(){return rn(Pi,ki)}function Nt(e){return zn(Pi,ki,{...e,lastUpdatedAt:Date.now()})}function Te(e){return typeof e!="string"?!1:!Vd.has(e.trim().toLowerCase())}function De(e){return typeof e=="string"&&Gd.test(e.trim())}function He(e){return typeof e=="string"&&Yd.test(e.trim())}function Xd(e){return e==="ipb_member_id"||e==="ipb_pass_hash"||e==="igneous"}function Si(e=document.cookie){const t={};if(!e)return t;for(const n of e.split(";")){const r=n.indexOf("=");if(r===-1)continue;const o=n.slice(0,r).trim(),a=n.slice(r+1).trim();if(o)try{t[o]=decodeURIComponent(a)}catch{t[o]=a}}return t}function Ci(e){const t={};if(!e)return t;for(const n of e.split(/\r?\n/)){const r=n.match(/^set-cookie:\s*([^=;\s]+)=([^;]*)/i);if(!r)continue;const o=r[1]?.trim()??"",a=r[2]?.trim()??"";!o||!a||a.toLowerCase()==="deleted"&&t[o]||(t[o]=a)}return t}async function Jd(e=`${location.origin}/`){const t=await Hn({url:e}),n={};if(t)for(const r of t)r?.name&&(n[r.name]=r.value);return{...Si(),...n}}async function Fr(e,t,n){const r="https://exhentai.org/",o=Math.floor(Date.now()/1e3)+31536e3;if(await Vs({url:r,domain:n,name:e,value:t,path:"/",secure:!0,sameSite:"lax",expirationDate:o}))return!0;const i=location.hostname,s=n.slice(1);if(i===s||i.endsWith(`.${s}`)){const u=new Date(o*1e3).toUTCString(),c=encodeURIComponent(t);return document.cookie=`${e}=${c}; domain=${n}; path=/; expires=${u}; Secure; SameSite=Lax`,Si()[e]===t}return!1}async function Lt(e){const t=[],n=[["ipb_member_id",De(e.ipb_member_id)?e.ipb_member_id:""],["ipb_pass_hash",He(e.ipb_pass_hash)?e.ipb_pass_hash:""],["igneous",Te(e.igneous)?e.igneous:""],["nw",e.nw],["datatags",e.datatags]];for(const[o,a]of n)a&&t.push(Fr(o,a,".exhentai.org").then(i=>({key:o,ok:i})));return(await Promise.all(t)).filter(o=>o.ok).map(o=>o.key)}function Qd(e){const t=e.trim();if(!t)return{};const n={},r=new Set(Br);if(t.startsWith("[")||t.startsWith("{"))try{const s=JSON.parse(t),u=Array.isArray(s)?s:s&&typeof s=="object"&&"cookies"in s&&Array.isArray(s.cookies)?s.cookies:null;if(u){for(const c of u)c&&typeof c=="object"&&"name"in c&&"value"in c&&typeof c.name=="string"&&typeof c.value=="string"&&r.has(c.name)&&c.value.trim()&&(n[c.name]=c.value.trim());if(Object.keys(n).length>0)return n}else if(s&&typeof s=="object"){const c=s;for(const d of Br){const _=c[d];typeof _=="string"&&_.trim()&&(n[d]=_.trim())}if(Object.keys(n).length>0)return n}}catch{}for(const s of t.split(/\r?\n/)){let u=s.trim();if(!u)continue;if(u.startsWith("#HttpOnly_"))u=u.slice(10);else if(u.startsWith("#"))continue;const c=u.split("	");if(c.length>=7){const d=c[5]?.trim()??"",_=c[6]?.trim()??"";r.has(d)&&_&&(n[d]=_)}}if(Object.keys(n).length>0)return n;const o=t.replace(/^\s*cookie\s*:\s*/i,""),a=/(?:^|[\s;,:"'])(ipb_member_id|ipb_pass_hash|igneous|nw|datatags)\s*[:=]\s*["']?([^\s;,"'}]+)["']?/gi;let i;for(;(i=a.exec(o))!==null;){const s=i[1]?.toLowerCase(),u=i[2]?.trim()??"";s&&r.has(s)&&u&&(n[s]=u)}return n}function $i(e=lt()){const t=Math.floor(Date.now()/1e3)+31536e3,n=[];for(const r of Br){const o=e[r];o&&(r==="igneous"&&!Te(o)||n.push({domain:".exhentai.org",expirationDate:t,hostOnly:!1,httpOnly:!1,name:r,path:"/",sameSite:"lax",secure:!0,session:!1,value:o}))}return JSON.stringify(n,null,2)}const Ur="mod.auth.returnUrl";function jr(e){if(!e||!Ho(e)){xe(Ur,"");return}xe(Ur,e)}function Zd(){const e=ke(Ur,"");return e&&Ho(e)?e:""}async function Ei(e,t){try{const n=await nn({method:"GET",url:"https://exhentai.org/uconfig.php",headers:{Cookie:`ipb_member_id=${e}; ipb_pass_hash=${t}; nw=1`}}),o=Ci(n.responseHeaders).igneous;if(Te(o))return o??null;const i=(await Hn({url:"https://exhentai.org/",name:"igneous"}))?.find(s=>s.name==="igneous")?.value;return Te(i)?i??null:null}catch{return null}}async function eu(e,t){const n=e.trim();if(!n||!t)return{ok:!1,needsBrowserLogin:!1,messageKey:"auth.msg.enterCreds"};try{const r=new URLSearchParams({CookieDate:"1",b:"d",bt:"1-1",UserName:n,PassWord:t,ipb_login_submit:"Login!"}),o=await nn({method:"POST",url:"https://forums.e-hentai.org/index.php?act=Login&CODE=01",headers:{"Content-Type":"application/x-www-form-urlencoded",Origin:"https://forums.e-hentai.org",Referer:"https://forums.e-hentai.org/index.php?act=Login"},data:r.toString()});if(o.status===403||o.status===503||o.responseText.includes("cf-turnstile")||o.responseText.includes("Just a moment..."))return{ok:!1,needsBrowserLogin:!0,messageKey:"auth.msg.verifyOnForum"};const a=Ci(o.responseHeaders);let i=a.ipb_member_id??"",s=a.ipb_pass_hash??"";if(!De(i)||!He(s)){const _=await Hn({url:"https://forums.e-hentai.org/"});if(_){const f=_.find(m=>m.name==="ipb_member_id")?.value??"",h=_.find(m=>m.name==="ipb_pass_hash")?.value??"";De(f)&&(i=f),He(h)&&(s=h)}}if(!De(i)||!He(s)){const _=o.responseText.includes("errorwrap")||o.responseText.includes("Sorry, we could not find");return{ok:!1,needsBrowserLogin:!_,messageKey:_?"auth.msg.badCreds":"auth.msg.verifyOnForum"}}const u=await Ei(i,s),c={ipb_member_id:i,ipb_pass_hash:s,nw:"1",datatags:"1"};u&&(c.igneous=u);const d=Nt(c);return await Lt(d),{ok:!0,state:d,igneousFound:!!(u||Te(d.igneous))}}catch{return{ok:!1,needsBrowserLogin:!0,messageKey:"auth.msg.networkError"}}}const Ti="ehx-dark-fallback",Wr="ehx_auth_dismissed",Kr="ehx_auth_reloaded",Ai="core.dockPosition",tu=["br","bl","tr","tl"];function Ni(){const e=ke(Ai,"br");return tu.includes(e)?e:"br"}function nu(e){xe(Ai,e)}function Vr(e){let t=document.getElementById(Ti);e?t||(t=document.createElement("style"),t.id=Ti,t.textContent="html, body { background: #09090b !important; color: #fafafa !important; }",(document.head||document.documentElement).appendChild(t)):t&&t.remove()}function Gt(){sessionStorage.removeItem(Wr),sessionStorage.removeItem(Kr)}function ru(){return sessionStorage.getItem(Wr)==="1"}function ou(){return sessionStorage.getItem(Kr)==="1"}function au(){sessionStorage.setItem(Kr,"1")}const iu=`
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
  width: 28px;
  height: 28px;
  padding: 0;
  border: none;
  border-radius: 9999px;
  background: transparent;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
}

.__P__-dot::after {
  content: '';
  width: 12px;
  height: 12px;
  border-radius: 9999px;
  border: 1px solid rgba(255, 255, 255, 0.28);
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.55);
  transition: transform 140ms ease, opacity 140ms ease;
}

.__P__-dot:hover::after {
  transform: scale(1.22);
}

.__P__-dot--ok::after {
  background: #22c55e;
  opacity: 0.78;
}

.__P__-dot--ok:hover::after {
  opacity: 1;
}

.__P__-dot--warn::after {
  background: #f97316;
  opacity: 1;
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
`;function su(){we("ehx-auth-dock",iu);const e=$e(),t=p("div",{className:"ehx-dock"}),n=p("button",{type:"button",className:"ehx-dot ehx-dot--ok"});let r=!1,o=!1,a=!1,i=null,s=pd(),u=null,c=null,d=null,_=!1;function f(){return i!==null&&i!=="manual"}function h(){f()&&sessionStorage.setItem(Wr,"1"),R()}function m(N){N.key==="Escape"&&r&&h()}function x(N){if(!r||N.composedPath().includes(t))return;const H=N.target;H instanceof Node&&(t.contains(H)||H===jl())||R()}function v(){const N=f();t.dataset.pos=Ni(),n.className=N?"ehx-dot ehx-dot--warn":"ehx-dot ehx-dot--ok",n.title=l(N?"auth.dotWarn":"auth.dotOk"),n.setAttribute("aria-label",n.title),n.setAttribute("aria-expanded",String(r))}function g(){if(c)if(s?.hasUpdate){const N=s.downloadUrl;c.hidden=!1,c.replaceChildren(Oa({variant:"warning",description:`${l("common.updateAvailable")} v${s.latestVersion}`,action:O({label:l("common.install"),variant:"secondary",size:"sm",onClick:()=>{window.open(N,"_blank","noopener,noreferrer")}})}))}else c.hidden=!0,c.replaceChildren()}function T(){const N=Ue({type:"text",autocomplete:"username"}),B=Ue({type:"password",autocomplete:"current-password"}),H=O({label:l("auth.signIn"),variant:"default",size:"sm",type:"submit"});return H.style.width="100%",p("form",{className:"ehx-auth-form",onSubmit:async Y=>{Y.preventDefault(),H.disabled=!0;try{const U=await eu(N.value,B.value);if(U.ok){Gt(),Vr(!1),K({title:U.igneousFound?l("auth.msg.done"):l("auth.msg.doneNoToken"),variant:U.igneousFound?"success":"warning"}),window.setTimeout(()=>location.reload(),250);return}K({title:l(U.messageKey),variant:U.needsBrowserLogin?"warning":"destructive"})}finally{H.disabled=!1}}},[yt({label:l("auth.login"),control:N}),yt({label:l("auth.password"),control:B}),H])}function P(){const N=lt(),B=Ue({value:N.ipb_member_id,className:"ehx-auth-mono"}),H=Ue({value:N.igneous,className:"ehx-auth-mono"}),Y=Ue({value:N.ipb_pass_hash,className:"ehx-auth-mono"}),U=ft({className:"ehx-auth-mono",rows:2,onInput:()=>{const W=Qd(U.value);let ne=0;if(W.ipb_member_id&&(B.value=W.ipb_member_id,ne+=1),W.ipb_pass_hash&&(Y.value=W.ipb_pass_hash,ne+=1),W.igneous)if(Te(W.igneous))H.value=W.igneous,ne+=1;else{K({title:`${l("auth.msg.rejectedToken")}: ${W.igneous}`,variant:"warning"});return}ne>0&&K({title:`${l("auth.msg.imported")}: ${ne}`,variant:"success"})}}),M=pe({checked:N.autoOpenOnFail}),Q=pe({checked:N.autoReload}),oe=pe({checked:N.autoSyncEH}),F=pe({checked:N.syncFromExHentai}),V=O({label:l("common.save"),variant:"default",size:"sm",onClick:async()=>{const W=B.value.trim(),ne=Y.value.trim(),de=H.value.trim();if(W&&!De(W)){K({title:l("auth.msg.badId"),variant:"destructive"});return}if(ne&&!He(ne)){K({title:l("auth.msg.badHash"),variant:"destructive"});return}if(de&&!Te(de)){K({title:`${l("auth.msg.badIgneous")}: ${de}`,variant:"destructive"});return}const fe=Nt({ipb_member_id:W,ipb_pass_hash:ne,igneous:de,autoOpenOnFail:M.getAttribute("aria-checked")==="true",autoReload:Q.getAttribute("aria-checked")==="true",autoSyncEH:oe.getAttribute("aria-checked")==="true",syncFromExHentai:F.getAttribute("aria-checked")==="true"});await Lt(fe),Gt(),Vr(!1),K({title:l("auth.msg.saved"),variant:"success"}),window.setTimeout(()=>location.reload(),200)}}),le=p("div",{className:"ehx-auth-actions-right"},[N.ipb_member_id?O({label:l("common.restore"),variant:"secondary",size:"sm",onClick:async()=>{await Lt(N),Gt(),K({title:l("auth.msg.restored"),variant:"success"}),window.setTimeout(()=>location.reload(),200)}}):null,V]);return p("div",{className:"ehx-auth-adv"},[yt({label:l("auth.importLabel"),control:U}),p("div",{className:"ehx-auth-grid2"},[yt({label:l("auth.memberId"),control:B}),yt({label:l("auth.igneous"),control:H})]),yt({label:l("auth.passHash"),control:Y}),p("div",{className:"ehx-auth-toggles"},[p("div",{className:"ehx-auth-row"},[p("span",{},[l("auth.autoOpen")]),M]),p("div",{className:"ehx-auth-row"},[p("span",{},[l("auth.autoReload")]),Q]),p("div",{className:"ehx-auth-row"},[p("span",{},[l("auth.syncEH")]),oe]),p("div",{className:"ehx-auth-row"},[p("span",{},[l("auth.syncEx")]),F])]),p("div",{className:"ehx-auth-actions"},[Ha({text:()=>$i({...lt(),ipb_member_id:B.value.trim(),ipb_pass_hash:Y.value.trim(),igneous:H.value.trim()}),label:"JSON",write:W=>{pt(W)}}),le])])}function A(){if(u&&(u.remove(),u=null),c=null,d=null,!r)return;const N=lt(),B=f(),H=i?`auth.status.${i}`:"auth.status.manual";c=p("div",{className:"ehx-auth-update-slot"}),g();const U=[p("div",{className:"ehx-auth-head"},[p("div",{},[p("div",{className:"ehx-auth-title-row"},[p("div",{className:"ehx-auth-title"},[l("auth.title")]),!B&&N.ipb_member_id?wt({text:`#${N.ipb_member_id}`,variant:"secondary"}):null]),p("div",{className:"ehx-auth-sub"},[l(B?H:"auth.status.manual")])]),O({label:"",icon:"x",variant:"ghost",size:"icon",ariaLabel:l("common.close"),onClick:h})])];if(B)U.push(T(),c,p("div",{className:"ehx-auth-links"},[O({label:l("auth.forum"),variant:"ghost",size:"sm",onClick:()=>{jr(location.href),location.href="https://forums.e-hentai.org/index.php?act=Login"}}),N.ipb_member_id?O({label:l("common.restore"),variant:"ghost",size:"sm",onClick:async()=>{await Lt(N),Gt(),K({title:l("auth.msg.restored"),variant:"success"}),window.setTimeout(()=>location.reload(),200)}}):null,O({label:l("settings.btn"),variant:"ghost",size:"sm",onClick:()=>{R(),ko("appearance")}}),O({label:l("auth.advanced"),variant:"ghost",size:"sm",onClick:()=>{o=!o,A()}})])),o&&U.push(P());else{const M=be()==="exhentai";d=pe({checked:Ft(Ye),onChange:F=>{wr(Ye,F)}});const Q=O({label:l(M?"menu.toEH":"menu.toEx"),variant:"outline",size:"sm",onClick:()=>{const F=M?"e-hentai.org":"exhentai.org";location.href=`https://${F}${location.pathname}${location.search}${location.hash}`}});Q.style.width="100%";const oe=O({label:l("settings.openHub"),variant:"default",size:"sm",onClick:()=>{R(),ko("appearance")}});if(oe.style.width="100%",U.push(p("div",{className:"ehx-auth-quick"},[p("div",{className:"ehx-auth-row ehx-auth-row--strong"},[p("span",{},[l("settings.shadcn.enable")]),d]),Q]),oe,c,p("div",{className:"ehx-auth-links"},[O({label:l("auth.switchAccount"),variant:"ghost",size:"sm",onClick:()=>{a=!a,A()}}),O({label:l("auth.advanced"),variant:"ghost",size:"sm",onClick:()=>{o=!o,A()}})])),a){const F=O({label:l("auth.forum"),variant:"outline",size:"sm",onClick:()=>{jr(location.href),location.href="https://forums.e-hentai.org/index.php?act=Login"}});F.style.width="100%",U.push(p("div",{className:"ehx-auth-relogin"},[T(),F]))}o&&U.push(P())}u=p("section",{className:"ehx-auth-panel",role:"dialog","aria-modal":"false"},U),t.insertBefore(u,n)}function I(N){N&&(i=N),Er("auth-dock"),r=!0,v(),A(),_||(window.addEventListener("keydown",m),document.addEventListener("pointerdown",x),_=!0)}function R(){r&&(r=!1,o=!1,a=!1,v(),A(),_&&(window.removeEventListener("keydown",m),document.removeEventListener("pointerdown",x),_=!1))}return $r("auth-dock",R),Ua(()=>{d&&d.isConnected&&vt(d,Ft(Ye))}),n.addEventListener("click",()=>{r?h():I(i??"manual")}),t.appendChild(n),e.appendChild(t),v(),{setWarning(N){const B=i!==N;i=N,v(),r&&B&&A()},setUpdateInfo(N){s=N,r&&c&&g()},open:I,close:R,rerender(){v(),r&&A()}}}const Gr="gallery.autopager",Oe={infiniteList:!0,moreThumbs:!0,commentPauseControl:!0,prefetchNext:!1,maxPages:15,delayMs:1500,liveUrlUpdate:!1,adsBeGone:!0,fullWidth:!1};function Li(e,t,n,r){return typeof e!="number"||!Number.isFinite(e)?r:Math.max(t,Math.min(n,Math.round(e)))}function gt(e,t){return typeof e=="boolean"?e:t}function Mi(e){const t=e&&typeof e=="object"?e:{};return{infiniteList:gt(t.infiniteList,Oe.infiniteList),moreThumbs:gt(t.moreThumbs,Oe.moreThumbs),commentPauseControl:gt(t.commentPauseControl,Oe.commentPauseControl),prefetchNext:gt(t.prefetchNext,Oe.prefetchNext),maxPages:Li(t.maxPages,0,500,Oe.maxPages),delayMs:Li(t.delayMs,500,1e4,Oe.delayMs),liveUrlUpdate:gt(t.liveUrlUpdate,Oe.liveUrlUpdate),adsBeGone:gt(t.adsBeGone,Oe.adsBeGone),fullWidth:gt(t.fullWidth,Oe.fullWidth)}}function Ae(){return Mi(rn(Gr,Oe))}function Xe(e){const t=Mi({...Ae(),...e});return zn(Gr,Oe,t),t}function lu(e){if(e)return e;if(typeof location<"u"&&typeof location.href=="string")return location.href}function cu(e,t){if(!e)return null;const n=e.trim();if(!n||n==="#"||/^javascript:/i.test(n))return null;const r=lu(t);if(r)try{const o=new URL(n,r);o.hash="";const a=new URL(r);return a.hash="",o.href===a.href?null:o.href}catch{}return t&&n===t.trim()?null:n}function Ri(e,t,n){for(const r of t){const o=e.querySelectorAll(r);for(let a=0;a<o.length;a+=1){const i=o[a];if(!i)continue;const s=typeof i.getAttribute=="function"?i.getAttribute("href"):i.href,u=cu(s,n);if(u)return u}}return null}const du=["#dnext","#unext",'.searchnav a[href*="next="]',".ptt td.ptds + td > a",".ptt td:last-child > a"],uu=[".ptt td.ptds + td > a",".ptt td:last-child > a"];function Ii(e,t){return Ri(e,du,t)}function Di(e,t){return Ri(e,uu,t)}function pu(e,t){return t==="t"?Array.from(e.querySelectorAll(".itg.gld > .gl1t")):Array.from(e.querySelectorAll("table.itg > tbody > tr")).filter(r=>!(r.querySelector("th")||r.classList?.contains("itd")||r.querySelector(".itd")||!r.children||r.children.length<=1))}function Hi(e){const t=Array.from(e.querySelectorAll("#gdt > a"));return t.length>0?t:Array.from(e.querySelectorAll("#gdt > .gdtm, #gdt > .gdtl"))}function Yr(e){return e.querySelectorAll("#cdiv > .c1").length}function Oi(e){return/^#(?:comments|c\d+)$/i.test(e)}function _u(e,t){const n=/\/g\/(\d+)\/[a-f0-9]+/i.exec(e);if(!n||!n[1])return null;const r=Number(n[1]);if(!Number.isFinite(r)||r<=0)return null;try{const o=new URL(t);return o.searchParams.set("next",String(r+1)),o.searchParams.delete("prev"),o.href}catch{return null}}const zi="ehx-autopager",qi="ehx-ap-host",Xr="ehx-abg",Bi="ehx-fw-fallback",Jr="data-ehx-fw",fu='iframe[src*="juicyads"] { display: none !important; visibility: hidden !important; }',hu='html[data-ehx-fw="1"] #gdt, html[data-ehx-fw="1"] div.ido { max-width: none !important; margin-left: 16px !important; margin-right: 16px !important; }',gu=`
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
`,Fi=`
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
`;function mu(){return document.head??document.documentElement}function Qr(e,t){const n=mu();if(!n)return;let r=document.getElementById(e);r?(r.textContent!==t&&(r.textContent=t),document.head&&r.parentElement!==document.head&&document.head.appendChild(r)):(r=document.createElement("style"),r.id=e,r.textContent=t,n.appendChild(r))}function wn(){if(typeof document>"u")return;const e=Ae(),t=document.documentElement;t&&(e.fullWidth?t.setAttribute(Jr,"1"):t.removeAttribute(Jr)),e.adsBeGone?Qr(Xr,fu):document.getElementById(Xr)?.remove(),Qr(Bi,hu)}function Ui(){typeof document>"u"||(document.documentElement?.removeAttribute(Jr),document.getElementById(Xr)?.remove(),document.getElementById(Bi)?.remove())}function ge(e){try{const t=new URL(e,location.href);return t.hash="",t.href}catch{return e}}function bu(e){const t=e.tagName==="TABLE"?e:e.closest("table"),n=t?Array.from(t.querySelectorAll("tr")):[];let r=0;for(const o of n){let a=0;for(let i=0;i<o.children.length;i+=1){const s=o.children[i];a+=s&&typeof s.colSpan=="number"&&s.colSpan>0?s.colSpan:1}if(a>r&&(r=a),r>=4&&o.querySelector("th"))break}return r>0?r:4}function ji(e){window.dispatchEvent(new CustomEvent("ehx:page-appended",{detail:{pageNum:e}}))}function xu(){const e=Ae();if(!e.infiniteList)return()=>{};const t=Io(document);if(!t)return()=>{};const n=t,r=n==="t"?document.querySelector(".itg.gld"):document.querySelector("table.itg > tbody")??document.querySelector("table.itg");if(!r)return()=>{};const o=r;_t({mode:"adopted"}),we(zi,Fi),Qr(qi,gu);const a=n==="t"?o:o.closest("table")??o,i=p("div",{className:"ehx-ap-sentinel"});i.setAttribute("aria-hidden","true"),a.insertAdjacentElement("afterend",i);const s=new Set([ge(location.href)]),u=[],c=[],d=new Set;let _=Ii(document,location.href),f=1,h=0,m=!1,x=!1,v=!_,g=!1,T=0,P=null,A=null,I=location.href,R=null,N=null,B=null;function H(){P!==null&&(window.clearTimeout(P),P=null)}function Y(){A!==null&&(window.clearTimeout(A),A=null)}function U(){for(const y of u)y.link.textContent=`${l("ap.page")} ${y.pageNum}`,y.btnTop.textContent=l("ap.top"),y.btnPrev.textContent=l("ap.prev"),y.btnNext.textContent=l("ap.next"),y.btnBottom.textContent=l("ap.bottom"),y.btnPause.textContent=l(m?"ap.resume":"ap.pause"),y.btnPause.setAttribute("aria-pressed",String(m)),y.btnPause.classList.toggle("ehx-ap-btn--primary",m)}function M(y,S){const L=p("a",{className:"ehx-ap-sep-link",href:S},[`${l("ap.page")} ${y}`]),D=p("button",{type:"button",className:"ehx-ap-btn",onClick:()=>{window.scrollTo({top:0,behavior:"smooth"})}},[l("ap.top")]),z=p("button",{type:"button",className:"ehx-ap-btn",onClick:()=>{const X=u.findIndex(Me=>Me.pageNum===y),_e=X>0?u[X-1]:void 0;_e?_e.wrapper.scrollIntoView({behavior:"smooth",block:"start"}):a.scrollIntoView({behavior:"smooth",block:"start"})}},[l("ap.prev")]),w=p("button",{type:"button",className:"ehx-ap-btn",onClick:()=>{const X=u.findIndex(Me=>Me.pageNum===y),_e=X>=0?u[X+1]:void 0;_e?_e.wrapper.scrollIntoView({behavior:"smooth",block:"start"}):window.scrollTo({top:document.documentElement.scrollHeight,behavior:"smooth"})}},[l("ap.next")]),E=p("button",{type:"button",className:"ehx-ap-btn",onClick:()=>{window.scrollTo({top:document.documentElement.scrollHeight,behavior:"smooth"})}},[l("ap.bottom")]),j=p("button",{type:"button",className:m?"ehx-ap-btn ehx-ap-btn--primary":"ehx-ap-btn",onClick:()=>{m=!m,U(),!m&&!v&&de()}},[l(m?"ap.resume":"ap.pause")]);j.setAttribute("aria-pressed",String(m));const te=Ht([L,p("div",{className:"ehx-ap-sep-actions"},[D,z,w,E,j])],{theme:"dark",className:"ehx-ap-sep"});te.setAttribute("role","region"),te.setAttribute("aria-label",`${l("ap.page")} ${y}`);let G=te;if(n!=="t"){const X=p("td",{className:"ehx-ap-sep-cell"},[te]);X.colSpan=bu(o),G=p("tr",{},[X])}return{wrapper:G,bar:te,link:L,btnTop:D,btnPrev:z,btnNext:w,btnBottom:E,btnPause:j,pageNum:y}}function Q(){const y=Ae();return y.maxPages>0&&h>=y.maxPages}function oe(y){if(!Ae().prefetchNext||g||m||v||Q()||document.hidden||je())return;const L=ge(y);s.has(L)||R&&ge(R.url)===L||N!==y&&(N=y,B=Ee({url:y,priority:2}).then(D=>{if(g||D.status<200||D.status>=300)return null;const z={url:y,html:D.text};return N===y&&(R=z),z}).catch(()=>null).finally(()=>{N===y&&(N=null,B=null)}))}let F=null;if(e.liveUrlUpdate&&typeof IntersectionObserver<"u"){const y=new Set,S=()=>{if(A=null,g||y.size===0)return;let D=null;for(const w of y){if(!w.isConnected){y.delete(w);continue}const E=w.getBoundingClientRect();if(E.bottom<0)continue;const j=w.getAttribute("href")??"";(!D||E.top<D.top)&&(D={el:w,top:E.top,href:j})}if(!D)return;const z=_u(D.href,location.href);if(z&&z!==I){I=z;try{history.replaceState(null,"",z)}catch{}}};F=new IntersectionObserver(D=>{for(const z of D)z.isIntersecting?y.add(z.target):y.delete(z.target);A===null&&(A=window.setTimeout(S,200))},{threshold:.1});const L=D=>{if(!F)return;const z=D.querySelectorAll('a[href*="/g/"]');for(let w=0;w<z.length;w+=1){const E=z[w];!E||d.has(E)||(d.add(E),F.observe(E))}};L(o),o.__ehxObserveLinks=L}function V(y){const S=o.__ehxObserveLinks;S&&S(y)}async function le(y){const S=ge(y);if(R&&ge(R.url)===S){const D=R.html;return R=null,D}if(N===y&&B){const D=await B;if(D&&ge(D.url)===S)return R=null,D.html}const L=await Ee({url:y,priority:4});return L.status<200||L.status>=300?null:L.text}let W=!1;async function ne(){if(g||m||x||v||!_||document.hidden||je())return;if(Q()){v=!0;return}const y=Ae(),S=Math.max(0,y.delayMs-(Date.now()-T));if(S>0){P===null&&(P=window.setTimeout(()=>{P=null,ne()},S));return}const L=_,D=ge(L);if(s.has(D)){v=!0;return}x=!0,s.add(D);try{const z=await le(L);if(g)return;if(!z){v=!0;return}const w=At(z),E=pu(w,n);if(E.length===0){v=!0;return}f+=1,h+=1;const j=M(f,L);u.push(j),o.appendChild(j.wrapper);for(const te of E){const G=document.importNode(te,!0);o.appendChild(G),c.push(G),V(G)}_=Ii(w,L),(!_||s.has(ge(_))||Q())&&(v=!0),ji(f),!v&&_&&oe(_)}catch{s.delete(D),m=!0,U()}finally{x=!1,T=Date.now(),W&&!m&&!v&&!g&&de()}}function de(){if(!(g||m||x||v||!_)){if(Q()){v=!0;return}ne()}}let fe=null;typeof IntersectionObserver<"u"&&(fe=new IntersectionObserver(y=>{for(const S of y)W=S.isIntersecting,S.isIntersecting&&de()},{rootMargin:"0px 0px 600px 0px"}),fe.observe(i)),_&&!v&&e.prefetchNext&&oe(_);const k=Bt(U),q=Rr(()=>{je()&&(m=!0,H(),U())}),$=()=>{!document.hidden&&W&&!m&&!v&&!g&&de()};return document.addEventListener("visibilitychange",$),()=>{g=!0,H(),Y(),k(),q(),document.removeEventListener("visibilitychange",$),fe?.disconnect(),F?.disconnect(),delete o.__ehxObserveLinks,i.remove();for(const y of u)y.wrapper.remove();for(const y of c)y.remove();document.getElementById(qi)?.remove()}}function vu(){const e=Ae();if(!e.moreThumbs&&!e.commentPauseControl)return()=>{};const t=document.querySelector("#gdt");if(!t)return()=>{};const n=document.querySelector("table.ptb"),r=new Set([ge(location.href)]),o=[];let a=Di(document,location.href),i=Hi(document).length,s=Yr(document),u=1,c=0,d=Oi(location.hash),_=!1,f=!e.moreThumbs||!a,h=!1,m=0,x=null,v=null,g=null,T=null,P=null;function A(){x!==null&&(window.clearTimeout(x),x=null)}let I=null,R=null,N=null,B=null,H=null;function Y(){if(!I||!R||!N||!B||!H)return;R.classList.remove("ehx-ap-dot--loading","ehx-ap-dot--paused","ehx-ap-dot--done");let S="";_?(R.classList.add("ehx-ap-dot--loading"),S=l("ap.loading")):d?(R.classList.add("ehx-ap-dot--paused"),S=l("ap.paused")):f?(R.classList.add("ehx-ap-dot--done"),S=l("ap.done")):S=l("ap.loading"),N.textContent=`${S} (${i})`,B.textContent=`${l("ap.comments")} (${s}) ↓`,H.textContent=`${l("ap.resume")} ↑`,H.hidden=!d}if(e.commentPauseControl){_t({mode:"adopted"}),we(zi,Fi);const S=$e();R=p("span",{className:"ehx-ap-dot"}),N=p("span",{});const L=p("span",{className:"ehx-ap-pill-status"},[R,N]);L.setAttribute("aria-live","polite"),B=p("button",{type:"button",className:"ehx-ap-btn",onClick:()=>{de()}},[`${l("ap.comments")} (${s}) ↓`]),H=p("button",{type:"button",className:"ehx-ap-btn ehx-ap-btn--primary",hidden:!d,onClick:()=>{fe()}},[`${l("ap.resume")} ↑`]),I=p("div",{className:"ehx-ap-pill"},[L,p("div",{className:"ehx-ap-pill-actions"},[B,H])]),I.setAttribute("role","status"),I.setAttribute("aria-label",l("mod.gallery.autopager.name")),S.appendChild(I),Y()}function U(){const S=Ae();return S.maxPages>0&&c>=S.maxPages}function M(S){const L=Ae();if(!L.moreThumbs||!L.prefetchNext||h||d||f||U()||document.hidden||je())return;const D=ge(S);r.has(D)||g&&ge(g.url)===D||T!==S&&(T=S,P=Ee({url:S,priority:2}).then(z=>{if(h||z.status<200||z.status>=300)return null;const w={url:S,html:z.text};return T===S&&(g=w),w}).catch(()=>null).finally(()=>{T===S&&(T=null,P=null)}))}async function Q(S){const L=ge(S);if(g&&ge(g.url)===L){const z=g.html;return g=null,z}if(T===S&&P){const z=await P;if(z&&ge(z.url)===L)return g=null,z.html}const D=await Ee({url:S,priority:4});return D.status<200||D.status>=300?null:D.text}function oe(S){if(!t)return;const L=t.querySelector(":scope > .c");for(const D of S){const z=document.importNode(D,!0);L?t.insertBefore(z,L):t.appendChild(z),o.push(z)}}let F=!1;async function V(){if(!e.moreThumbs||h||d||_||f||!a||document.hidden||je())return;if(U()){f=!0,Y();return}const S=Ae(),L=Math.max(0,S.delayMs-(Date.now()-m));if(L>0){x===null&&(x=window.setTimeout(()=>{x=null,V()},L));return}const D=a,z=ge(D);if(r.has(z)){f=!0,Y();return}_=!0,r.add(z),Y();const w=(async()=>{try{const E=await Q(D);if(h)return;if(!E){f=!0;return}const j=At(E),te=Hi(j);if(te.length===0){f=!0;return}oe(te),u+=1,c+=1,i+=te.length,s=Yr(document),a=Di(j,D),(!a||r.has(ge(a))||U())&&(f=!0),ji(u),!f&&a&&!d&&M(a)}catch{r.delete(z),d=!0}finally{_=!1,v=null,m=Date.now(),Y(),F&&!d&&!f&&!h&&V()}})();v=w,await w}let le=null;function W(){!e.moreThumbs||!n||le||typeof IntersectionObserver>"u"||(le=new IntersectionObserver(S=>{for(const L of S)F=L.isIntersecting,L.isIntersecting&&V()},{rootMargin:"0px 0px 400px 0px"}),le.observe(n))}function ne(){le&&(le.disconnect(),le=null),F=!1}async function de(){d=!0,A(),ne(),Y(),v&&await v,!h&&(s=Yr(document),Y(),document.getElementById("cdiv")?.scrollIntoView({behavior:"smooth",block:"start"}))}function fe(){d=!1,Y(),t?.scrollIntoView({behavior:"smooth",block:"start"}),f||(W(),a&&M(a))}function k(){Oi(location.hash)&&(d=!0,A(),ne(),Y())}window.addEventListener("hashchange",k);const q=Bt(Y),$=Rr(()=>{je()&&(d=!0,A(),Y())}),y=()=>{!document.hidden&&F&&!d&&!f&&!h&&V()};return document.addEventListener("visibilitychange",y),e.moreThumbs&&!d&&!f&&(W(),a&&e.prefetchNext&&M(a)),()=>{h=!0,A(),ne(),window.removeEventListener("hashchange",k),q(),$(),document.removeEventListener("visibilitychange",y);for(const S of o)S.remove();I?.remove()}}let Je=null;function yu(){Je&&(Je(),Je=null),Ui()}const wu={id:Gr,name:()=>l("mod.gallery.autopager.name"),description:()=>l("mod.gallery.autopager.desc"),sites:["exhentai","ehentai"],pages:["galleryList","favorites","galleryDetail"],defaultEnabled:!0,early(){wn()},mount(e){Je&&(Je(),Je=null),wn();const t=Do(e.page)?xu():e.page==="galleryDetail"?vu():()=>{};Je=t,e.onCleanup(()=>{Je===t&&(Je=null),t(),Ui()})},unmount(){yu()}},Zr=new Map,eo=new Map,Wi="core.favcats.v1",Ki=["#71717a","#ef4444","#f97316","#eab308","#22c55e","#84cc16","#06b6d4","#3b82f6","#a855f7","#ec4899"];function Pu(){return be()==="exhentai"?"https://exhentai.org/api.php":"https://api.e-hentai.org/api.php"}function ze(e){const t=e.match(/\/(?:g|mpv)\/(\d+)\/([a-f0-9]+)/i);if(!t||!t[1]||!t[2])return null;const n=Number.parseInt(t[1],10);if(!Number.isFinite(n)||n<=0)return null;const r=t[2].toLowerCase();return{gid:n,token:r,key:`${n}.${r}`}}function Vi(e){const t=e.match(/(-?\d+)px\s+(-?\d+)px/);if(!t||!t[1]||!t[2])return null;const n=Number.parseInt(t[1],10),r=Number.parseInt(t[2],10);if(!Number.isFinite(n)||!Number.isFinite(r))return null;const o=Math.abs(r)>=15?.5:0,a=5-Math.abs(n)/16-o;return Math.max(0,Math.min(5,Math.round(a*2)/2))}function Gi(e,t){return Zr.get(`${e}.${t.toLowerCase()}`)??null}async function Pn(e){const t=new Map,n=[],r=[];for(const a of e){const i=`${a.gid}.${a.token.toLowerCase()}`,s=Zr.get(i);if(s){t.set(i,s);continue}const u=eo.get(i);if(u){n.push({key:i,promise:u});continue}r.some(([c])=>c===a.gid)||r.push([a.gid,a.token])}const o=Pu();for(let a=0;a<r.length;a+=25){const i=r.slice(a,a+25),s=Ee({method:"POST",url:o,headers:{"Content-Type":"application/json"},data:JSON.stringify({method:"gdata",gidlist:i,namespace:1}),priority:4,kind:"api"}).then(u=>{const c=new Map;if(u.status<200||u.status>=300)return c;try{const d=JSON.parse(u.text);for(const _ of d.gmetadata??[]){if(!_||_.error||typeof _.gid!="number")continue;const f=`${_.gid}.${(_.token||"").toLowerCase()}`;Zr.set(f,_),c.set(f,_)}}catch{}return c}).finally(()=>{for(const[u,c]of i)eo.delete(`${u}.${c.toLowerCase()}`)});for(const[u,c]of i){const d=`${u}.${c.toLowerCase()}`,_=s.then(f=>f.get(d)??null);eo.set(d,_),n.push({key:d,promise:_})}}if(n.length>0){const a=await Promise.allSettled(n.map(i=>i.promise));for(let i=0;i<a.length;i+=1){const s=a[i],u=n[i];s?.status==="fulfilled"&&s.value&&u&&t.set(u.key,s.value)}}return t}async function ku(e){const n=`${location.origin}/gallerypopups.php?gid=${e.gid}&t=${encodeURIComponent(e.token)}&act=addfav`,r=new URLSearchParams({favcat:String(e.favcat),favnote:e.favnote??"",apply:e.favcat==="favdel"?"Apply Changes":"Add to Favorites",update:"1"}),o=await Ee({method:"POST",url:n,headers:{"Content-Type":"application/x-www-form-urlencoded"},data:r.toString(),priority:12});return{ok:o.status>=200&&o.status<400,html:o.text}}function to(){const e=Array.from({length:10},(n,r)=>`Favorites ${r}`),t=ke(Wi,e);return!Array.isArray(t)||t.length!==10?e:t.map((n,r)=>typeof n=="string"&&n.trim()?n.trim():`Favorites ${r}`)}function Yi(e){e.length===10&&xe(Wi,e)}function Xi(e=document){const t=Array.from(e.querySelectorAll(".ido > .nosel > .fp"));if(t.length>=10){const r=t.slice(0,10).map((o,a)=>{const i=o.querySelectorAll("div");return i[i.length-1]?.textContent?.trim()||`Favorites ${a}`});return Yi(r),r}const n=Array.from({length:10},(r,o)=>e.querySelector(`input[name="favorite_${o}"]`));if(n.every(Boolean)){const r=n.map((o,a)=>o?.value.trim()||`Favorites ${a}`);return Yi(r),r}return null}const Su=/(?:^|[^a-f0-9])([a-f0-9]{40})(?:[^a-f0-9]|$)/i,Ji=/https?:\/\/[^\s<>"'`]+/gi;function Cu(e){if(!e)return null;const n=e.match(Su)?.[1];return n?`magnet:?xt=urn:btih:${n.toLowerCase()}`:null}function $u(e,t){if(!Number.isFinite(e)||!Number.isFinite(t)||t<=0||e<0)return null;const n=Math.round(e/t*1e3)/1e3;let r;return n>=10?r="masterwork":n>=5?r="excellent":n>=2.5?r="good":n>=1?r="average":r="low",{ratio:n,tier:r}}function Qi(e){return e?e.split(",").map(t=>t.trim().toLowerCase()).filter(Boolean):[]}function Eu(e,t,n,r){const o=Qi(n);if(o.length>0){const i=e.trim().toLowerCase();if(i&&o.includes(i))return!0}const a=Qi(r);if(a.length>0){const i=t.toLowerCase();if(a.some(s=>i.includes(s)))return!0}return!1}function Tu(e){let t=e,n="";for(;t.length>0;){const r=t[t.length-1];if(r==="."||r===","||r===";"||r===":"||r==="!"||r==="?"){n=r+n,t=t.slice(0,-1);continue}if(r===")"){const o=(t.match(/\(/g)??[]).length;if((t.match(/\)/g)??[]).length>o){n=r+n,t=t.slice(0,-1);continue}}break}return{clean:t,trailing:n}}function Au(e){if(!e)return[];const t=[];let n=0;Ji.lastIndex=0;let r;for(;(r=Ji.exec(e))!==null;){const o=r[0],a=r.index;a>n&&t.push({type:"text",value:e.slice(n,a)});const{clean:i,trailing:s}=Tu(o);i.length>0&&/^https?:\/\/.+/.test(i)?(t.push({type:"url",value:i}),s&&t.push({type:"text",value:s})):t.push({type:"text",value:o}),n=a+o.length}return n<e.length&&t.push({type:"text",value:e.slice(n)}),t}function Nu(e,t){const n=t==="exhentai"?"exhentai.org":"e-hentai.org";try{const r=new URL(e);return r.protocol="https:",r.host=n,r.toString()}catch{return`https://${n}/`}}const no="data-ehx-linkified",Lu=new Set(["A","SCRIPT","STYLE","CODE","PRE","TEXTAREA"]);function Zi(e){if(!e)return Number.NaN;const t=e.replace(/[^\d]/g,"");return t?Number.parseInt(t,10):Number.NaN}function Mu(e){switch(e){case"masterwork":return l("enh.tierMasterwork");case"excellent":return l("enh.tierExcellent");case"good":return l("enh.tierGood");case"average":return l("enh.tierAverage");case"low":return l("enh.tierLow")}}function Ru(e){switch(e){case"masterwork":case"excellent":return"success";case"good":return"default";case"average":return"warning";case"low":return"destructive"}}function Iu(e){const t=[],n=[],r=[];let o=null;if(e.commentUrlLinks){const a=Array.from(document.querySelectorAll(".c6"));for(const i of a){if(i.hasAttribute(no))continue;i.setAttribute(no,"1"),n.push(i);const s=document.createTreeWalker(i,NodeFilter.SHOW_TEXT),u=[];let c;for(;c=s.nextNode();){if(!(c instanceof Text)||!c.nodeValue||!/https?:\/\//i.test(c.nodeValue))continue;let d=c.parentElement,_=!1;for(;d&&d!==i;){if(Lu.has(d.tagName)){_=!0;break}d=d.parentElement}_||u.push(c)}for(const d of u){const _=d.parentNode;if(!_)continue;const f=Au(d.nodeValue??"");if(!f.some(x=>x.type==="url"))continue;const h=[],m=document.createDocumentFragment();for(const x of f)if(x.type==="url"){const v=document.createElement("a");v.href=x.value,v.textContent=x.value,v.target="_blank",v.rel="noopener noreferrer",h.push(v),m.appendChild(v)}else{const v=document.createTextNode(x.value);h.push(v),m.appendChild(v)}_.replaceChild(m,d),t.push({parent:_,original:d,inserted:h})}}}if(e.commentHideUsers.trim()||e.commentHideKeywords.trim()){const a=Array.from(document.querySelectorAll(".c1"));for(const i of a){const s=i.querySelector(".c3 a")?.textContent??i.querySelector(".c3")?.textContent??"",u=i.querySelector(".c6")?.textContent??"";Eu(s,u,e.commentHideUsers,e.commentHideKeywords)&&(r.push({node:i,prevDisplay:i.style.display}),i.style.display="none")}}if(e.alternativeRating){const a=Zi(document.getElementById("favcount")?.textContent),i=Zi(document.getElementById("rating_count")?.textContent),s=document.getElementById("rating_label"),u=$u(a,i);if(s&&u){const c=u.ratio.toFixed(u.ratio>=10?1:2),d=`${Mu(u.tier)} · ${c}x`,_=wt({text:d,variant:Ru(u.tier),title:`Favs / Ratings = ${a} / ${i} (${c})`});o=Ht([_],{theme:"dark"}),o.style.display="inline-flex",o.style.marginLeft="6px",o.style.verticalAlign="middle",s.insertAdjacentElement("afterend",o)}}return()=>{for(const a of t){if(!a.parent.isConnected)continue;const i=a.inserted[0];if(!(!i||i.parentNode!==a.parent)){a.parent.insertBefore(a.original,i);for(const s of a.inserted)s.parentNode===a.parent&&a.parent.removeChild(s)}}for(const a of n)a.removeAttribute(no);for(const a of r)a.node.style.display=a.prevDisplay;o?.remove(),o=null}}const Du="ehx-enh-hover",mt=12,Hu=.4,Ou=4,zu=`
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
`;function qu(e){const t=e.closest(".gl1t, #gdt > a, #gdt > div");if(!t)return null;const n=e instanceof HTMLImageElement?e:t.querySelector("img");if(n){const o=n.currentSrc||n.getAttribute("src")||"";if(o)return{src:o,host:t}}const r=t.matches('[style*="background"]')?t:t.querySelector('[style*="background"]');if(r){const a=(r.style.backgroundImage||r.style.background||"").match(/url\(["']?([^"')]+)["']?\)/i);if(a?.[1])return{src:a[1],host:t}}return null}function Bu(e){we(Du,zu);const t=$e(),n=p("img",{className:"ehx-hp-img",alt:""}),r=p("div",{className:"ehx-hp-hud"}),o=p("div",{className:"ehx-hp-box",hidden:!0},[n,r]);t.appendChild(o);let a=null,i=null,s=null,u=!1,c=!1,d=1,_=340,f=440,h=0,m=0,x=0,v=0,g=!1,T=0,P=0,A=0,I=0,R=!1;const N=()=>{const $=Math.round(d*100);r.textContent=`${$}% · ${c?"Cover":"Contain"}`},B=()=>{const $=Math.max(120,window.innerWidth-mt*2),y=Math.max(120,window.innerHeight-mt*2),S=Math.min($,Math.max(160,Math.round(_*d))),L=Math.min(y,Math.max(160,Math.round(f*d))),D=Math.max(mt,Math.min(h,window.innerWidth-S-mt)),z=Math.max(mt,Math.min(m,window.innerHeight-L-mt));o.style.width=`${S}px`,o.style.height=`${L}px`,o.style.left=`${Math.round(D)}px`,o.style.top=`${Math.round(z)}px`,h=D,m=z,N()},H=($,y)=>{const L=Math.round(_*d),D=Math.round(f*d);h=$+18+L<window.innerWidth-mt?$+18:$-18-L,m=y-Math.round(D/2),B()},Y=()=>{a!==null&&(window.clearTimeout(a),a=null),i!==null&&(window.clearTimeout(i),i=null)},U=()=>{Y(),u=!1,s=null,g=!1,o.classList.remove("ehx-hp-box--drag"),o.hidden=!0},M=($,y)=>{s=y,d=1,c=!1,n.classList.remove("ehx-hp-img--cover"),n.src=$,o.hidden=!1,u=!0,H(x,v)},Q=$=>{const y=$.target;if(!y)return;const S=qu(y);if(!S)return;if(S.host===s&&u){i!==null&&(window.clearTimeout(i),i=null);return}if(S.host===s&&a!==null)return;Y(),s=S.host,x=$.clientX,v=$.clientY;const L=Math.max(0,e.hoverPreviewDelayMs);a=window.setTimeout(()=>{a=null,M(S.src,S.host)},L)},oe=$=>{x=$.clientX,v=$.clientY},F=$=>{if(!s)return;const y=$.relatedTarget;if(!(y&&s.contains(y))&&!R){if(!u){Y(),s=null;return}i!==null&&window.clearTimeout(i),i=window.setTimeout(()=>{R||U()},120)}},V=$=>{if(!u)return;$.preventDefault();const y=$.deltaY<0?1:-1;d=Math.max(Hu,Math.min(Ou,d*Math.pow(1.2,y))),B()},le=$=>{if(u){if($.key==="Escape"){$.preventDefault(),U();return}if($.code==="Space"||$.key===" "){const y=document.activeElement;if(y instanceof HTMLInputElement||y instanceof HTMLTextAreaElement||y instanceof HTMLSelectElement||y instanceof HTMLElement&&y.isContentEditable)return;$.preventDefault(),c=!c,n.classList.toggle("ehx-hp-img--cover",c),N()}}},W=()=>{R=!0,i!==null&&(window.clearTimeout(i),i=null)},ne=()=>{R=!1,u&&!g&&U()},de=$=>{$.button!==0||!u||($.preventDefault(),g=!0,T=$.clientX,P=$.clientY,A=h,I=m,o.classList.add("ehx-hp-box--drag"),o.setPointerCapture?.($.pointerId))},fe=$=>{g&&(h=A+($.clientX-T),m=I+($.clientY-P),B())},k=$=>{g&&(g=!1,o.classList.remove("ehx-hp-box--drag"),o.releasePointerCapture?.($.pointerId))},q=()=>{if(!u||n.naturalWidth<=0||n.naturalHeight<=0)return;const $=n.naturalWidth/n.naturalHeight;$>=1?(_=Math.min(480,Math.max(300,Math.round(320*$))),f=Math.round(_/$)):(f=Math.min(520,Math.max(320,440)),_=Math.round(f*$)),B()};return n.addEventListener("load",q),o.addEventListener("mouseenter",W),o.addEventListener("mouseleave",ne),o.addEventListener("pointerdown",de),o.addEventListener("pointermove",fe),o.addEventListener("pointerup",k),o.addEventListener("pointercancel",k),document.addEventListener("mouseover",Q,!0),document.addEventListener("mousemove",oe,!0),document.addEventListener("mouseout",F,!0),document.addEventListener("keydown",le,!0),window.addEventListener("wheel",V,{passive:!1}),()=>{U(),n.removeEventListener("load",q),o.removeEventListener("mouseenter",W),o.removeEventListener("mouseleave",ne),o.removeEventListener("pointerdown",de),o.removeEventListener("pointermove",fe),o.removeEventListener("pointerup",k),o.removeEventListener("pointercancel",k),document.removeEventListener("mouseover",Q,!0),document.removeEventListener("mousemove",oe,!0),document.removeEventListener("mouseout",F,!0),document.removeEventListener("keydown",le,!0),window.removeEventListener("wheel",V),o.remove()}}const Fu="ehx-enh-mpv-light",Uu="ehx-enh-mpv-shadow",Yt="data-ehx-mpv-fit",ju=`
html[${Yt}="height"] #pane_images img {
  max-height: 100vh !important;
  width: auto !important;
  max-width: 100vw !important;
  object-fit: contain;
}

html[${Yt}="width"] #pane_images img {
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
`,Wu=`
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
`;function kn(){const e=Array.from(document.querySelectorAll('#pane_images > .mi0, #pane_images > div[id^="image_"]'));return e.length>0?e:Array.from(document.querySelectorAll("#pane_images img"))}function ro(e){if(e.length===0)return 0;const t=window.innerHeight*.35;let n=0,r=Number.POSITIVE_INFINITY;for(let o=0;o<e.length;o++){const a=e[o];if(!a)continue;const i=a.getBoundingClientRect(),s=Math.abs(i.top-t);if(i.top<=t&&i.bottom>=t)return o;s<r&&(r=s,n=o)}return n}function Ku(e){if(!(e instanceof HTMLElement))return!1;const t=e.tagName;return t==="INPUT"||t==="TEXTAREA"||t==="SELECT"||e.isContentEditable}function Vu(){we(Uu,Wu);const e=$e(),t=document.createElement("style");t.id=Fu,t.textContent=ju,(document.head??document.documentElement).appendChild(t);let n="height";document.documentElement.setAttribute(Yt,n);const r=p("span",{className:"ehx-mpv-page",textContent:"1 / 1"}),o=O({label:l("enh.fitHeight"),variant:"outline",size:"sm",onClick:()=>{n=n==="height"?"width":"height",document.documentElement.setAttribute(Yt,n);const g=o.querySelector("span");g&&(g.textContent=l(n==="height"?"enh.fitHeight":"enh.fitWidth"))}}),a=()=>{const g=kn(),T=ro(g),P=g[T];if(!P)return;const A=P.querySelector('a[onclick*="reload"], .mimg ~ a, a.mr');if(A){A.click();return}const I=P instanceof HTMLImageElement?P:P.querySelector("img");if(I?.src)try{const R=new URL(I.src);R.searchParams.set("ehx_r",String(Date.now())),I.src=R.toString()}catch{}},i=()=>{document.fullscreenElement?document.exitFullscreen?.():document.documentElement.requestFullscreen?.()},s=O({label:l("reader.reload"),variant:"ghost",size:"sm",onClick:a}),u=O({label:l("reader.fullscreen"),variant:"ghost",size:"sm",onClick:i}),c=p("div",{className:"ehx-mpv-bar"},[r,o,s,u]);e.appendChild(c);const d=()=>{const g=kn(),T=Math.max(1,g.length),P=Math.min(T,ro(g)+1);r.textContent=`${P} / ${T}`},_=g=>{const T=kn();if(T.length===0)return;const P=Math.max(0,Math.min(T.length-1,g));T[P]?.scrollIntoView({behavior:"auto",block:"start"}),d()},f=g=>{if(g.ctrlKey||g.metaKey||g.altKey||Ku(g.target))return;const T=kn(),P=ro(T);switch(g.key){case"ArrowRight":case" ":g.preventDefault(),T.length>0?_(P+1):window.scrollBy(0,window.innerHeight*.9);break;case"ArrowLeft":case"Backspace":g.preventDefault(),T.length>0?_(P-1):window.scrollBy(0,-window.innerHeight*.9);break;case"Home":g.preventDefault(),_(0);break;case"End":g.preventDefault(),_(T.length-1);break;case"f":case"F":g.preventDefault(),i();break;case"r":case"R":g.preventDefault(),a();break}};let h=null;const m=()=>{h===null&&(h=window.requestAnimationFrame(()=>{h=null,d()}))},x=document.getElementById("pane_images"),v=x?new MutationObserver(()=>{d()}):null;return x&&v&&v.observe(x,{childList:!0}),window.addEventListener("scroll",m,{passive:!0}),document.addEventListener("keydown",f),d(),()=>{window.removeEventListener("scroll",m),document.removeEventListener("keydown",f),h!==null&&(window.cancelAnimationFrame(h),h=null),v?.disconnect(),c.remove(),t.remove(),document.documentElement.removeAttribute(Yt)}}const Gu="ehx-enh-quickfav",Yu=`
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
`;function es(e){we(Gu,Yu),Xi(document);const t=to();let n=!1;const r=Ue({placeholder:l("enh.favNote"),ariaLabel:l("enh.favNote")}),o=p("div",{className:"ehx-qf-grid"}),a=[];let i=null;const s=_=>{n=_;for(const f of a)f.disabled=_;c.disabled=_},u=async _=>{if(!n){s(!0);try{if(!(await ku({gid:e.gid,token:e.token,favcat:_,favnote:_==="favdel"?"":r.value.trim()})).ok){K({title:l("enh.favFailed"),variant:"destructive"}),s(!1);return}const h=_==="favdel"?null:t[_]??`Favorites ${_}`;e.onUpdated?.(_,h),K({title:h?`${l("enh.favSaved")}: ${h}`:l("enh.favSaved"),variant:"success"}),i?.close()}catch{K({title:l("enh.favFailed"),variant:"destructive"}),s(!1)}}};t.forEach((_,f)=>{const h=p("span",{className:"ehx-qf-dot"});h.style.backgroundColor=Ki[f]??"#71717a",h.setAttribute("aria-hidden","true");const m=p("button",{type:"button",className:"ehx-qf-cat",onClick:()=>{u(f)}},[h,p("span",{className:"ehx-qf-name",textContent:_})]);a.push(m),o.appendChild(m)});const c=O({label:l("enh.favRemove"),variant:"destructive",size:"sm",onClick:()=>{u("favdel")}}),d=p("div",{},[o,p("div",{className:"ehx-qf-note"},[r])]);return i=zt({title:l("enh.favTitle"),size:"sm",content:d,footer:[c]}),i.open(),i}function Xu(){const e=document.getElementById("gdf"),t=document.getElementById("favoritelink");if(!e&&!t)return()=>{};const n=ze(location.href);if(!n)return()=>{};let r=null;const o=i=>{if(i.button!==0||i.ctrlKey||i.shiftKey||i.altKey||i.metaKey)return;const s=i.target;s&&(!s.closest("#favoritelink")&&!s.closest("#gdf")||(i.preventDefault(),i.stopImmediatePropagation(),r?.close(),r=es({gid:n.gid,token:n.token,onUpdated:(u,c)=>{const d=document.getElementById("favoritelink");d&&(d.textContent=c?` ${c}`:" Add to Favorites");const _=document.querySelector("#fav .i");_&&(u==="favdel"?(_.style.backgroundImage="",_.style.backgroundColor="",_.removeAttribute("title")):(_.style.backgroundColor=Ki[u]??"",c&&(_.title=c)))}})))},a=e??t;return a.addEventListener("click",o,!0),()=>{a.removeEventListener("click",o,!0),r?.close(),r=null}}const Ju="ehx-enh-popups",ts="ehx-enh-popups-light",ns="data-ehx-arch-btn",Qu=`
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
`,Zu=`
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
`;function ep(e){return e?e.match(/popUp\(\s*['"]([^'"]+)['"]/)?.[1]??null:null}function bt(e){try{const t=new URL(e,location.href);return t.protocol!=="https:"&&t.protocol!=="http:"?null:t.toString()}catch{return null}}function tp(e){return pt(e)?Promise.resolve():navigator.clipboard?.writeText?navigator.clipboard.writeText(e):Promise.reject(new Error("Clipboard unavailable"))}function np(e){const t=document.createElement("a");t.href=e,t.target="_blank",t.rel="noopener noreferrer",t.setAttribute("download",""),document.body.appendChild(t),t.click(),t.remove()}function rp(e,t){const n=Array.from(e.querySelectorAll("#torrentinfo table")),r=p("div",{className:"ehx-pop-list"});for(const o of n){const a=o.querySelector("a[href]"),i=a?.getAttribute("href")??"",s=bt(i),u=a?.textContent?.trim()||i||"Torrent",c=[];for(const f of Array.from(o.querySelectorAll("td"))){if(f.querySelector("a"))continue;const h=f.textContent?.replace(/\s+/g," ").trim();h&&c.push(h)}const d=p("div",{className:"ehx-pop-actions"});if(s&&(d.appendChild(O({label:l("enh.torrents"),href:s,target:"_blank",variant:"default",size:"sm"})),t)){const f=Cu(s);f&&d.appendChild(Ha({text:f,label:l("enh.magnet"),copiedLabel:l("common.copied"),variant:"outline",size:"sm",write:tp}))}const _=s?p("a",{href:s,target:"_blank",rel:"noopener noreferrer",className:"ehx-pop-title",textContent:u}):p("div",{className:"ehx-pop-title",textContent:u});r.appendChild(p("div",{className:"ehx-pop-card"},[_,c.length>0?p("div",{className:"ehx-pop-meta"},[...c.map(f=>p("span",{textContent:f}))]):null,d]))}if(r.children.length===0){const o=e.querySelector("#torrentinfo")?.textContent?.trim()||l("tracker.emptyTitle");r.appendChild(p("p",{className:"ehx-pop-muted",textContent:o}))}return r}function rs(e,t,n){const r=p("div",{className:"ehx-pop-list"}),o=e.querySelector("#db")??e.body;if(!o)return r.appendChild(p("p",{className:"ehx-pop-muted",textContent:l("tracker.emptyTitle")})),r;const a=async(u,c,d)=>{const _=bt(u.getAttribute("action")||t)??t,f=new URLSearchParams;for(const h of Array.from(u.querySelectorAll("input")))h.name&&((h.type==="radio"||h.type==="checkbox")&&!h.checked||h.type!=="submit"&&f.append(h.name,h.value));c&&f.append(c,d),n(p("div",{className:"ehx-pop-loading",textContent:l("ts.loading")}));try{const h=await Ee({method:"POST",url:_,headers:{"Content-Type":"application/x-www-form-urlencoded"},data:f.toString(),priority:10}),m=At(h.text);n(rs(m,h.finalUrl||_,n))}catch{n(p("p",{className:"ehx-pop-muted",textContent:l("auth.msg.networkError")}))}};for(const u of Array.from(o.querySelectorAll("p"))){const c=u.textContent?.replace(/\s+/g," ").trim();if(!c)continue;const d=u.querySelector("a[href]");if(d){const _=bt(d.getAttribute("href")??"");if(_){r.appendChild(O({label:d.textContent?.trim()||_,href:_,target:"_blank",variant:"default",size:"sm"}));continue}}r.appendChild(p("p",{className:"ehx-pop-text",textContent:c}))}const i=Array.from(o.querySelectorAll("form"));if(i.length>0){const u=p("div",{className:"ehx-pop-arch-row"});for(const c of i){const d=p("div",{className:"ehx-pop-card"}),_=Array.from(c.querySelectorAll("strong, div")).map(x=>x.textContent?.replace(/\s+/g," ").trim()).filter((x,v,g)=>!!x&&x.length<120&&g.indexOf(x)===v).slice(0,3);for(const x of _)d.appendChild(p("span",{className:"ehx-pop-muted",textContent:x}));const f=p("div",{className:"ehx-pop-actions"}),h=Array.from(c.querySelectorAll('input[type="submit"]'));for(const x of h)f.appendChild(O({label:x.value||l("enh.archive"),variant:"default",size:"sm",onClick:()=>{a(c,x.name,x.value)}}));const m=Array.from(c.querySelectorAll("a[href]"));for(const x of m){const v=bt(x.getAttribute("href")??"");v&&f.appendChild(O({label:x.textContent?.trim()||"Open",href:v,target:"_blank",variant:"outline",size:"sm"}))}f.children.length>0&&(d.appendChild(f),u.appendChild(d))}u.children.length>0&&r.appendChild(u)}const s=Array.from(o.querySelectorAll("a[href]")).filter(u=>!u.closest("form")&&!u.closest("p"));for(const u of s){const c=bt(u.getAttribute("href")??"");if(!c)continue;const d=u.textContent?.trim()||c;/window\.close/i.test(u.getAttribute("onclick")??"")||r.appendChild(O({label:d,href:c,target:"_blank",variant:"outline",size:"sm"}))}if(r.children.length===0){const u=o.textContent?.replace(/\s+/g," ").trim()||l("tracker.emptyTitle");r.appendChild(p("p",{className:"ehx-pop-text",textContent:u}))}return r}function op(e,t){we(Ju,Qu);let n=null,r=null;const o=[],a=()=>{n?.isConnected||(n=document.getElementById(ts),n||(n=document.createElement("style"),n.id=ts,n.textContent=Zu,(document.head??document.documentElement).appendChild(n)))},i=async(c,d,_)=>{r?.close();const f=p("div",{className:"ehx-pop-loading",textContent:l("ts.loading")}),h=zt({title:c,size:"md",content:f});r=h,h.open();const m=x=>{h.body.replaceChildren(x)};try{const x=await Ee({url:d,priority:10});if(!h.isOpen())return;const v=At(x.text);m(_==="torrents"?rp(v,t.copyMagnet):rs(v,x.finalUrl||d,m))}catch{if(!h.isOpen())return;m(p("p",{className:"ehx-pop-muted",textContent:l("auth.msg.networkError")}))}},s=c=>{if(c.button!==0||c.ctrlKey||c.shiftKey||c.altKey||c.metaKey)return;const _=c.target?.closest('a[onclick*="popUp("]');if(!_)return;const f=ep(_.getAttribute("onclick"));if(!f)return;const h=bt(f);if(!h)return;const m=/archiver\.php/i.test(h),x=/gallerytorrents\.php/i.test(h),v=/gallerypopups\.php/i.test(h)&&/act=addfav/i.test(h);if(x){const g=_.textContent?.trim()??"";if(t.quickSingleTorrent&&/\(1\)\s*$/.test(g)){c.preventDefault(),c.stopImmediatePropagation(),Ee({url:h,priority:10}).then(T=>{const A=At(T.text).querySelector("#torrentinfo table a[href]"),I=bt(A?.getAttribute("href")??"");if(I){np(I);return}i(l("enh.torrents"),h,"torrents")}).catch(()=>{K({title:l("auth.msg.networkError"),variant:"destructive"})});return}(t.betterPopups||t.copyMagnet)&&(c.preventDefault(),c.stopImmediatePropagation(),i(l("enh.torrents"),h,"torrents"));return}if(m&&t.betterPopups){c.preventDefault(),c.stopImmediatePropagation(),i(l("enh.archive"),h,"archive");return}if(v&&t.betterPopups){const g=ze(location.href);if(!g)return;c.preventDefault(),c.stopImmediatePropagation(),r?.close(),r=es({gid:g.gid,token:g.token,onUpdated:(T,P)=>{const A=document.getElementById("favoritelink");A&&(A.textContent=P?` ${P}`:" Add to Favorites")}})}};e==="galleryDetail"&&(t.betterPopups||t.copyMagnet||t.quickSingleTorrent)&&document.addEventListener("click",s,!0);const u=()=>{if(!t.betterPopups||e!=="galleryList"&&e!=="favorites")return;a();const c=Array.from(document.querySelectorAll(".gl1t"));for(const d of c){const _=d.querySelector(".gldown");if(!_||_.querySelector(`[${ns}]`))continue;const f=d.querySelector('a[href*="/g/"]'),h=f?ze(f.href):null;if(!h)continue;const m=document.createElement("button");m.type="button",m.className="ehx-arch-btn",m.textContent=l("enh.archiveBtn"),m.title=l("enh.archive"),m.setAttribute("aria-label",l("enh.archive")),m.setAttribute(ns,"1"),m.addEventListener("click",x=>{x.preventDefault(),x.stopPropagation(),!m.disabled&&(m.disabled=!0,Pn([{gid:h.gid,token:h.token}]).then(v=>{const g=v.get(h.key);if(!g?.archiver_key){K({title:l("auth.msg.networkError"),variant:"destructive"});return}const T=`${location.origin}/archiver.php?gid=${h.gid}&token=${encodeURIComponent(h.token)}&or=${encodeURIComponent(g.archiver_key)}`;i(l("enh.archive"),T,"archive")}).catch(()=>{K({title:l("auth.msg.networkError"),variant:"destructive"})}).finally(()=>{m.disabled=!1}))}),_.appendChild(m),o.push(m)}};return u(),{bindCards:u,cleanup:()=>{document.removeEventListener("click",s,!0),r?.close(),r=null;for(const c of o)c.remove();o.length=0,n?.isConnected&&n.remove(),n=null}}}const Xt="gallery.enhancer",os="settings",as={quickFavorite:!0,betterPopups:!0,copyMagnet:!0,quickSingleTorrent:!1,japaneseTabTitle:!0,thumbHoverPreview:!0,hoverPreviewDelayMs:600,commentUrlLinks:!0,commentHideUsers:"",commentHideKeywords:"",alternativeRating:!0,jumpButtons:!0,openInNewTab:!1,improvedNavBar:!0,collectDawnReward:!0,keyboardNav:!0,mpvEnhancer:!0,galleryTagSearch:!0};function is(e){return typeof e!="number"||!Number.isFinite(e)?as.hoverPreviewDelayMs:Math.max(0,Math.min(5e3,Math.round(e)))}function ee(e,t){return typeof e=="boolean"?e:t}function Sn(e,t){return typeof e=="string"?e:t}function oo(){const e=ot(Xt,os,{}),t=as;return{quickFavorite:ee(e?.quickFavorite,t.quickFavorite),betterPopups:ee(e?.betterPopups,t.betterPopups),copyMagnet:ee(e?.copyMagnet,t.copyMagnet),quickSingleTorrent:ee(e?.quickSingleTorrent,t.quickSingleTorrent),japaneseTabTitle:ee(e?.japaneseTabTitle,t.japaneseTabTitle),thumbHoverPreview:ee(e?.thumbHoverPreview,t.thumbHoverPreview),hoverPreviewDelayMs:is(e?.hoverPreviewDelayMs),commentUrlLinks:ee(e?.commentUrlLinks,t.commentUrlLinks),commentHideUsers:Sn(e?.commentHideUsers,t.commentHideUsers),commentHideKeywords:Sn(e?.commentHideKeywords,t.commentHideKeywords),alternativeRating:ee(e?.alternativeRating,t.alternativeRating),jumpButtons:ee(e?.jumpButtons,t.jumpButtons),openInNewTab:ee(e?.openInNewTab,t.openInNewTab),improvedNavBar:ee(e?.improvedNavBar,t.improvedNavBar),collectDawnReward:ee(e?.collectDawnReward,t.collectDawnReward),keyboardNav:ee(e?.keyboardNav,t.keyboardNav),mpvEnhancer:ee(e?.mpvEnhancer,t.mpvEnhancer),galleryTagSearch:ee(e?.galleryTagSearch,t.galleryTagSearch)}}function ap(e){const t=oo(),n={quickFavorite:ee(e.quickFavorite,t.quickFavorite),betterPopups:ee(e.betterPopups,t.betterPopups),copyMagnet:ee(e.copyMagnet,t.copyMagnet),quickSingleTorrent:ee(e.quickSingleTorrent,t.quickSingleTorrent),japaneseTabTitle:ee(e.japaneseTabTitle,t.japaneseTabTitle),thumbHoverPreview:ee(e.thumbHoverPreview,t.thumbHoverPreview),hoverPreviewDelayMs:e.hoverPreviewDelayMs!==void 0?is(e.hoverPreviewDelayMs):t.hoverPreviewDelayMs,commentUrlLinks:ee(e.commentUrlLinks,t.commentUrlLinks),commentHideUsers:Sn(e.commentHideUsers,t.commentHideUsers),commentHideKeywords:Sn(e.commentHideKeywords,t.commentHideKeywords),alternativeRating:ee(e.alternativeRating,t.alternativeRating),jumpButtons:ee(e.jumpButtons,t.jumpButtons),openInNewTab:ee(e.openInNewTab,t.openInNewTab),improvedNavBar:ee(e.improvedNavBar,t.improvedNavBar),collectDawnReward:ee(e.collectDawnReward,t.collectDawnReward),keyboardNav:ee(e.keyboardNav,t.keyboardNav),mpvEnhancer:ee(e.mpvEnhancer,t.mpvEnhancer),galleryTagSearch:ee(e.galleryTagSearch,t.galleryTagSearch)};return Fe(Xt,os,n),n}const ip="ehx-enh-jump",sp="ehx-enh-light",ss="dawnDate",lp="data-ehx-nav",Jt="ehx-kb-active",cp='.gl1t a[href*="/g/"], .gl3c a[href*="/g/"], .gl3e a[href*="/g/"], .glname a[href*="/g/"], .glthumb a[href*="/g/"]',dp=".gl1t, table.itg.gltc tr, table.itg.glte tr, table.itg.gltm tr",up=`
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
`,pp=`
.${Jt} {
  outline: 2px solid #3b82f6 !important;
  outline-offset: 2px !important;
}
`;function _p(e){if(!(e instanceof HTMLElement))return!1;const t=e.tagName;return t==="INPUT"||t==="TEXTAREA"||t==="SELECT"||e.isContentEditable}function fp(){return new Date().toISOString().slice(0,10)}function hp(e){const t=e.id||"";if(t.startsWith("ta_"))return t.slice(3).replace(/_/g," ").trim()||null;const r=(e.getAttribute("href")||"").match(/\/tag\/([^?#]+)/i);if(r?.[1])try{return decodeURIComponent(r[1].replace(/\+/g," ")).trim()||null}catch{return r[1].replace(/\+/g," ").trim()||null}return e.textContent?.trim()||null}function ls(e){if(e==="next"){const n=document.querySelector("a#unext, a#dnext, .searchnav a#unext");if(n?.href)return n}else{const n=document.querySelector("a#uprev, a#dprev, .searchnav a#uprev");if(n?.href)return n}const t=document.querySelectorAll(".ptt, .ptb");for(const n of Array.from(t)){const r=Array.from(n.querySelectorAll("a[href]"));for(const o of r){const a=o.textContent?.trim()??"";if(e==="next"&&(a===">"||a==="Next >"||/^next/i.test(a))||e==="prev"&&(a==="<"||a==="< Prev"||/^prev/i.test(a)))return o}}return null}let Mt=null;function gp(e){const t=oo(),n=[];let r=!1;(e.page==="favorites"||e.page==="uconfig")&&Xi(document),t.quickFavorite&&e.page==="galleryDetail"&&n.push(Xu());let o=null;if((t.betterPopups||t.copyMagnet||t.quickSingleTorrent)&&(e.page==="galleryDetail"||e.page==="galleryList"||e.page==="favorites")){const c=op(e.page,t);o=c.bindCards,n.push(c.cleanup)}if(t.thumbHoverPreview&&(e.page==="galleryList"||e.page==="favorites"||e.page==="galleryDetail")&&n.push(Bu(t)),e.page==="galleryDetail"&&(t.commentUrlLinks||t.commentHideUsers.trim()||t.commentHideKeywords.trim()||t.alternativeRating)&&n.push(Iu(t)),t.mpvEnhancer&&e.page==="mpv"&&n.push(Vu()),t.japaneseTabTitle&&(e.page==="galleryDetail"||e.page==="mpv")){const c=document.title,_=document.getElementById("gj")?.textContent?.trim();if(_)document.title=_;else{const f=ze(location.href);f&&Pn([{gid:f.gid,token:f.token}]).then(h=>{if(r)return;const m=h.get(f.key)?.title_jpn?.trim();m&&(document.title=m)}).catch(()=>{})}n.push(()=>{document.title=c})}if(t.improvedNavBar){const c=document.getElementById("nb");if(c){const d=[],_=(h,m,x=!1)=>{const v=document.createElement("div");v.setAttribute(lp,"1");const g=document.createElement("a");g.href=m,g.textContent=h,x&&(g.target="_blank",g.rel="noopener noreferrer"),v.appendChild(g),c.appendChild(v),d.push(v)},f=e.site==="exhentai"?"ehentai":"exhentai";_(l(f==="ehentai"?"enh.switchEH":"enh.switchEX"),Nu(location.href,f)),e.site==="exhentai"&&(c.querySelector('a[href*="forums.e-hentai.org"]')||_(l("enh.forums"),"https://forums.e-hentai.org/",!0),c.querySelector('a[href*="ehwiki.org"]')||_(l("enh.wiki"),"https://ehwiki.org/",!0)),n.push(()=>{for(const h of d)h.remove()})}}if(t.jumpButtons){we(ip,up);const c=$e(),d=O({label:l("ap.top"),variant:"secondary",size:"sm",className:"ehx-enh-jump-btn",ariaLabel:l("ap.top"),onClick:()=>{window.scrollTo({top:0,behavior:"smooth"})}}),_=O({label:l("ap.bottom"),variant:"secondary",size:"sm",className:"ehx-enh-jump-btn",ariaLabel:l("ap.bottom"),onClick:()=>{const h=Math.max(document.documentElement.scrollHeight,document.body?.scrollHeight??0);window.scrollTo({top:h,behavior:"smooth"})}}),f=p("div",{className:"ehx-enh-jump"},[d,_]);c.appendChild(f),n.push(()=>f.remove())}const a=new Map,i=()=>{if(!t.openInNewTab)return;const c=Array.from(document.querySelectorAll(cp));for(const d of c)a.has(d)||(a.set(d,{target:d.getAttribute("target"),rel:d.getAttribute("rel")}),d.setAttribute("target","_blank"),d.setAttribute("rel","noopener noreferrer"))};t.openInNewTab&&(i(),n.push(()=>{for(const[c,d]of a)d.target===null?c.removeAttribute("target"):c.setAttribute("target",d.target),d.rel===null?c.removeAttribute("rel"):c.setAttribute("rel",d.rel);a.clear()}));let s=()=>{};if(t.keyboardNav&&(e.page==="galleryList"||e.page==="favorites"||e.page==="galleryDetail")){const c=document.createElement("style");c.id=sp,c.textContent=pp,(document.head??document.documentElement).appendChild(c);let d=[],_=-1;const f=()=>Array.from(document.querySelectorAll(dp)).filter(v=>!!v.querySelector('a[href*="/g/"]'));s=()=>{d=f()},s();const h=()=>{for(const g of d)g.classList.remove(Jt);const v=document.querySelectorAll(`.${Jt}`);for(const g of Array.from(v))g.classList.remove(Jt)},m=v=>{if(d.length===0&&s(),d.length===0)return;h(),_=Math.max(0,Math.min(d.length-1,v));const g=d[_];g&&(g.classList.add(Jt),g.scrollIntoView({behavior:"smooth",block:"center"}))},x=v=>{if(!(v.ctrlKey||v.metaKey||v.altKey)&&!_p(v.target)){if(e.page==="galleryList"||e.page==="favorites"){if(v.key==="j"||v.key==="J"){v.preventDefault(),m(_<0?0:_+1);return}if(v.key==="k"||v.key==="K"){v.preventDefault(),m(_<0?0:_-1);return}}if(v.key==="ArrowLeft"){const g=ls("prev");g?.href&&(v.preventDefault(),location.href=g.href)}else if(v.key==="ArrowRight"){const g=ls("next");g?.href&&(v.preventDefault(),location.href=g.href)}}};document.addEventListener("keydown",x),n.push(()=>{document.removeEventListener("keydown",x),h(),c.remove()})}if(t.galleryTagSearch&&e.page==="galleryDetail"){const c=document.getElementById("taglist");if(c){const d=_=>{if(!_.altKey||_.button!==0)return;const h=_.target?.closest("a");if(!h)return;const m=hp(h);m&&(_.preventDefault(),_.stopImmediatePropagation(),location.href=`${location.origin}/?f_search=${encodeURIComponent(m)}`)};c.addEventListener("click",d,!0),n.push(()=>{c.removeEventListener("click",d,!0)})}}if(t.collectDawnReward){const c=fp();ot(Xt,ss,"")!==c&&(Fe(Xt,ss,c),Ee({method:"GET",url:"https://e-hentai.org/news.php",priority:1}).then(_=>{r||_.status<200||_.status>=300||/eventpane|It is the dawn of a new day|Hath/i.test(_.text)&&K({title:l("enh.dawnCollected"),variant:"success"})}).catch(()=>{}))}const u=()=>{o?.(),i(),s()};return document.addEventListener("ehx:page-appended",u),n.push(()=>{document.removeEventListener("ehx:page-appended",u)}),()=>{r=!0;for(let c=n.length-1;c>=0;c--)try{n[c]?.()}catch{}}}const mp={id:Xt,name:()=>l("mod.gallery.enhancer.name"),description:()=>l("mod.gallery.enhancer.desc"),sites:["exhentai","ehentai"],pages:"any",defaultEnabled:!0,mount(e){Mt?.();const t=gp(e);Mt=t,e.onCleanup(()=>{t(),Mt===t&&(Mt=null)})},unmount(){Mt?.(),Mt=null}},Qe="search.tagSuggest",ao="cache",cs="settings",bp=1440*60*1e3,xp=150,ds={showChips:!0,cacheTtlDays:1};function us(e){return typeof e!="number"||!Number.isFinite(e)?ds.cacheTtlDays:Math.max(1,Math.min(365,Math.round(e)))}function Cn(){const e=ot(Qe,cs,{});return{showChips:typeof e?.showChips=="boolean"?e.showChips:ds.showChips,cacheTtlDays:us(e?.cacheTtlDays)}}function ps(e){const t=Cn(),n={showChips:typeof e.showChips=="boolean"?e.showChips:t.showChips,cacheTtlDays:e.cacheTtlDays!==void 0?us(e.cacheTtlDays):t.cacheTtlDays};return Fe(Qe,cs,n),n}function io(){return Cn().cacheTtlDays*bp}let $n=null;function vp(e){let t=e;if(typeof t=="string")try{t=JSON.parse(t)}catch{return[]}if(!t||typeof t!="object"||!("tags"in t))return[];const n=t.tags;if(!n||typeof n!="object"||Array.isArray(n))return[];const r=[];for(const[o,a]of Object.entries(n)){if(!a||typeof a!="object")continue;const i=a;if(typeof i.tn!="string"||i.tn.length===0)continue;const s=typeof i.ns=="string"?i.ns:"",u={id:o,ns:s,tn:i.tn};typeof i.mid=="number"&&Number.isFinite(i.mid)&&(u.mid=i.mid),typeof i.mns=="string"&&i.mns.length>0&&(u.mns=i.mns),typeof i.mtn=="string"&&i.mtn.length>0&&(u.mtn=i.mtn),r.push(u)}return r}function so(e,t){if($n)return $n;const n=ot(Qe,ao,{}),r=new Map;if(n&&typeof n=="object")for(const[o,a]of Object.entries(n))a&&typeof a=="object"&&typeof a.ts=="number"&&Array.isArray(a.items)&&e-a.ts<t&&r.set(o,a);return _s(r),$n=r,r}function _s(e){for(;e.size>xp;){const t=e.keys().next().value;if(t===void 0)break;e.delete(t)}}function yp(e){const t={};for(const[n,r]of e.entries())t[n]=r;Fe(Qe,ao,t)}function wp(){$n=new Map,Fe(Qe,ao,{})}function Pp(){const e=Date.now(),t=io(),n=so(e,t);let r=0;for(const o of n.values())e-o.ts<t&&(r+=1);return r}function kp(e,t=io()){const n=e.trim().toLowerCase();if(n.length<2)return!1;const r=Date.now(),a=so(r,t).get(n);return!!(a&&r-a.ts<t)}function Sp(e=be()){return e==="exhentai"?"https://exhentai.org/api.php":"https://api.e-hentai.org/api.php"}async function Cp(e,t){const n=e.trim().toLowerCase();if(n.length<2)return[];const r=t?.ttlMs??io(),o=Date.now(),a=so(o,r);if(!t?.bypassCache){const c=a.get(n);if(c&&o-c.ts<r)return a.delete(n),a.set(n,c),[...c.items];c&&a.delete(n)}const i=Sp(t?.site),s=await Ee({method:"POST",url:i,headers:{"Content-Type":"application/json"},data:JSON.stringify({method:"tagsuggest",text:n}),kind:"api",priority:9});if(s.status<200||s.status>=300)throw new Error(`Tag suggest request failed with HTTP ${s.status}`);const u=vp(s.text);return a.delete(n),a.set(n,{ts:o,items:u}),_s(a),yp(a),u}const lo="bookmarks",fs=50;function co(e){return e.trim().toLowerCase()}function uo(e){return e.trim().toLowerCase()}function Qt(e,t){return`${co(e)}:${uo(t)}`}function En(){const e=ot(Qe,lo,[]);if(!Array.isArray(e))return[];const t=new Set,n=[];for(const r of e){if(!r||typeof r!="object")continue;const o=r;if(typeof o.tn!="string"||o.tn.trim().length===0)continue;const a=typeof o.ns=="string"?co(o.ns):"",i=uo(o.tn),s=Qt(a,i);if(!t.has(s)&&(t.add(s),n.push({ns:a,tn:i,addedAt:typeof o.addedAt=="number"?o.addedAt:0}),n.length>=fs))break}return n}function $p(e,t){const n=Qt(e,t);return En().some(r=>Qt(r.ns,r.tn)===n)}function hs(e,t){const n=co(e),r=uo(t);if(!r)return!1;const o=Qt(n,r),a=En(),i=a.findIndex(u=>Qt(u.ns,u.tn)===o);if(i>=0){const u=[...a.slice(0,i),...a.slice(i+1)];return Fe(Qe,lo,u),!1}const s=[{ns:n,tn:r,addedAt:Date.now()},...a].slice(0,fs);return Fe(Qe,lo,s),!0}function Ep(){const e=En().map(({ns:t,tn:n})=>({ns:t,tn:n}));return JSON.stringify(e,null,2)}const Tp={a:"artist",c:"character",co:"cosplayer",f:"female",g:"group",l:"language",m:"male",x:"mixed",mix:"mixed",o:"other",p:"parody",r:"reclass",t:"temp",mis:"temp"},Ap=new Set(["artist","character","cosplayer","female","group","language","male","mixed","other","parody","reclass","temp"]),Np={tg:"tag",wk:"weak",tt:"title",ti:"title",up:"uploader",upd:"uploaduid",gd:"gid",cm:"comment",fv:"favnote",fav:"favnote"},Lp=new Set(["tag","weak","title","uploader","uploaduid","gid","comment","favnote"]);function Mp(e){const t=e.toLowerCase(),n=Tp[t];return n||(Ap.has(t)?t:null)}function Rp(e){const t=e.toLowerCase(),n=Np[t];return n||(Lp.has(t)?t:null)}function gs(e){const t=e.trim().toLowerCase();return t===""||t==="tag"||t==="weak"}function Ip(e){return e===""?"-":e==="-"?"~":""}function Dp(e){let t=e,n=!1;return t.endsWith("$")&&(n=!0,t=t.slice(0,-1)),t.startsWith('"')&&(t=t.slice(1)),t.endsWith('"')&&(t=t.slice(0,-1)),t.endsWith("$")&&(n=!0,t=t.slice(0,-1)),{term:t,exact:n}}function ms(e){const t=[],n=e.length;let r=0;for(;r<n;){for(;r<n&&/\s/.test(e.charAt(r));)r+=1;if(r>=n)break;const o=r;let a=!1;for(;r<n;){const i=e.charAt(r);if(i==='"')a=!a,r+=1;else{if(!a&&/\s/.test(i))break;r+=1}}t.push({start:o,end:r})}return t}function bs(e){let t="",n=e;n.startsWith("-")?(t="-",n=n.slice(1)):n.startsWith("~")&&(t="~",n=n.slice(1));let r="",o=n.indexOf(":"),a=n.indexOf('"');if(o>0&&(a===-1||o<a)){const c=n.slice(0,o),d=Rp(c);d&&(r=d,n=n.slice(o+1))}let i="";if(gs(r)&&(o=n.indexOf(":"),a=n.indexOf('"'),o>0&&(a===-1||o<a))){const c=n.slice(0,o),d=Mp(c);d&&(i=d,n=n.slice(o+1))}const{term:s,exact:u}=Dp(n);return{raw:e,operator:t,qualifier:r,namespace:i,term:s,exact:u}}function po(e,t){const n=Math.max(0,Math.min(t,e.length)),o=ms(e).find(u=>n>=u.start&&n<=u.end)??null;if(!o)return{start:n,end:n,raw:"",operator:"",qualifier:"",query:"",namespace:"",term:"",shouldAutocomplete:!0};const a=bs(e.slice(o.start,o.end)),i=gs(a.qualifier),s=a.namespace?`${a.namespace}:${a.term}`:a.term;return{start:o.start,end:o.end,raw:a.raw,operator:a.operator,qualifier:a.qualifier,query:s,namespace:a.namespace,term:a.term,shouldAutocomplete:i}}function Hp(e){return ms(e).map(t=>bs(e.slice(t.start,t.end)))}function Op(e){const t=e.qualifier?`${e.qualifier}:`:"",n=e.namespace?`${e.namespace}:`:"",r=e.exact?"$":"",a=/\s/.test(e.term)?`"${e.term}${r}"`:`${e.term}${r}`;return`${e.operator}${t}${n}${a}`}function zp(e){return e.map(Op).filter(Boolean).join(" ")}function qp(e,t,n="",r=""){const o=r.trim(),a=e.trim(),i=t.trim(),s=o?`${o}:`:"",u=a?`${a}:`:"",c=i.includes(" ")?`"${i}$"`:`${i}$`;return`${n}${s}${u}${c}`}function Bp(e,t,n,r){const o=Math.max(0,Math.min(t,e.length)),a=Math.max(o,Math.min(n,e.length)),i=e.slice(0,o),s=e.slice(a),u=i.length>0&&!/\s$/.test(i),c=s.length>0&&/^\s/.test(s),d=u?`${i} `:i,_=c?s:` ${s}`,f=`${d}${r}${_}`,h=d.length+r.length+1;return{value:f,cursor:Math.min(h,f.length)}}const Fp=300,Up=150,xs=320,jp=180,Tn=4,Zt=8,Wp="ehx-tagsuggest",Kp=`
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
`;function Vp(e){return at("svg",{width:14,height:14,viewBox:"0 0 24 24",fill:e?"currentColor":"none",stroke:"currentColor","stroke-width":2,"stroke-linecap":"round","stroke-linejoin":"round","aria-hidden":"true"},[at("polygon",{points:"12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"})])}function _o(e,t){e.classList.toggle("ehx-ts-star--saved",t);const n=l(t?"ts.unpin":"ts.pin");e.title=n,e.setAttribute("aria-label",n),e.setAttribute("aria-pressed",String(t)),e.textContent="",e.appendChild(Vp(t))}function Gp(e,t){const n=t.trim().toLowerCase();if(!n)return[document.createTextNode(e)];const r=e.toLowerCase().indexOf(n);if(r===-1)return[document.createTextNode(e)];const o=[];return r>0&&o.push(document.createTextNode(e.slice(0,r))),o.push(p("mark",{className:"ehx-ts-match"},[e.slice(r,r+n.length)])),r+n.length<e.length&&o.push(document.createTextNode(e.slice(r+n.length))),o}function An(e,t,n){n===null?e.removeAttribute(t):e.setAttribute(t,n)}let Ze=null,Nn=null;function Yp(){Nn?.()}function Xp(e,t){_t({mode:"adopted"}),we(Wp,Kp);const n=$e(),r=p("div",{className:"ehx-ts-menu",hidden:!0});r.setAttribute("role","listbox"),n.appendChild(r);const o=Ht([],{theme:"dark",className:"ehx-ts-chips"});o.hidden=!0,(e.parentElement&&e.parentElement.tagName==="DIV"&&e.parentElement.parentElement?e.parentElement:e).insertAdjacentElement("afterend",o);const i=e.getAttribute("autocomplete"),s=e.getAttribute("role"),u=e.getAttribute("aria-autocomplete"),c=e.getAttribute("aria-expanded");e.setAttribute("autocomplete","off"),e.setAttribute("role","combobox"),e.setAttribute("aria-autocomplete","list"),e.setAttribute("aria-expanded","false");let d=!1,_=!1,f="bookmarks",h=[],m=-1,x=null,v="",g=null,T=null,P=null,A=0;function I(){g!==null&&(window.clearTimeout(g),g=null)}function R(){T!==null&&(window.clearTimeout(T),T=null)}function N(){P!==null&&(window.clearTimeout(P),P=null)}function B(w){const E=zp(w);_=!0;try{e.value=E,e.dispatchEvent(new Event("input",{bubbles:!0}))}finally{_=!1}H()}function H(){if(!Cn().showChips){o.hidden=!0,o.textContent="";return}const w=Hp(e.value);if(w.length===0){o.hidden=!0,o.textContent="";return}o.textContent="",o.hidden=!1,w.forEach((E,j)=>{const te=`${E.operator}${E.qualifier?`${E.qualifier}:`:""}${E.namespace?`${E.namespace}:`:""}`,G=E.term||E.raw,X=E.operator==="-"?"destructive":E.operator==="~"?"warning":"secondary",_e=E.operator===""&&E.namespace?`ehx-ts-chip--${E.namespace}`:void 0,Me=()=>{const me=w.filter((rt,Ce)=>Ce!==j);B(me)},Se=Qc({prefix:E.term?te:void 0,label:G,variant:X,title:l("ts.chipHint"),className:_e,onClick:me=>{me.preventDefault();const rt=w.map((Ce,Lo)=>Lo===j?{...Ce,operator:Ip(Ce.operator)}:Ce);B(rt)},onRemove:me=>{me.preventDefault(),Me()}});Se.addEventListener("auxclick",me=>{me.button===1&&(me.preventDefault(),Me())}),Se.addEventListener("mousedown",me=>{me.button===1&&me.preventDefault()}),o.appendChild(Se)})}Nn=H;function Y(){const w=e.getBoundingClientRect(),E=window.innerWidth,j=window.innerHeight,te=Math.min(Math.max(w.width,280),Math.min(520,E-Zt*2)),G=Math.max(Zt,Math.min(w.left,E-te-Zt)),X=Math.max(0,j-w.bottom-Tn-Zt),_e=Math.max(0,w.top-Tn-Zt),Me=X<jp&&_e>X;if(r.style.left=`${Math.round(G)}px`,r.style.width=`${Math.round(te)}px`,Me){const Se=Math.max(80,Math.min(xs,_e));r.style.maxHeight=`${Math.round(Se)}px`,r.style.top="",r.style.bottom=`${Math.round(j-w.top+Tn)}px`}else{const Se=Math.max(80,Math.min(xs,X));r.style.maxHeight=`${Math.round(Se)}px`,r.style.bottom="",r.style.top=`${Math.round(w.bottom+Tn)}px`}}function U(){const w=d;d=!0,r.hidden=!1,e.setAttribute("aria-expanded","true"),w||Er("tag-suggest"),Y()}function M(){R(),d=!1,m=-1,r.hidden=!0,e.setAttribute("aria-expanded","false")}const Q=$r("tag-suggest",M);function oe(w){const E=e.selectionStart??e.value.length,j=x??po(e.value,E),te=w.mtn?w.mns??w.ns:w.ns,G=w.mtn??w.tn,X=qp(te,G,j.operator,j.qualifier),_e=Bp(e.value,j.start,j.end,X);_=!0;try{e.value=_e.value,e.focus(),e.setSelectionRange(_e.cursor,_e.cursor),e.dispatchEvent(new Event("input",{bubbles:!0}))}finally{_=!1}H(),M()}function F(w,E=!1){R();const j=++A;v=w,!E&&kp(w)||(T=window.setTimeout(()=>{T=null,j===A&&document.activeElement===e&&(f="loading",h=[],m=-1,V())},Up)),Cp(w,{site:t.site,bypassCache:E}).then(G=>{R(),j===A&&document.activeElement===e&&(G.length===0?(f="empty",h=[],m=-1):(f="suggestions",h=G.map(X=>({ns:X.ns,tn:X.tn,mns:X.mns,mtn:X.mtn})),m=0),V())}).catch(()=>{R(),j===A&&document.activeElement===e&&(f="error",h=[],m=-1,V())})}function V(){const w=r.scrollTop;if(r.textContent="",f==="loading"){r.appendChild(p("div",{className:"ehx-ts-empty"},[l("ts.loading")])),U();return}if(f==="empty"){r.appendChild(p("div",{className:"ehx-ts-empty"},[l("ts.empty")])),U();return}if(f==="error"){const G=p("button",{type:"button",className:"ehx-ts-retry",onClick:X=>{X.preventDefault(),X.stopPropagation(),e.focus(),v.trim().length>=2&&F(v,!0)}},[l("common.retry")]);r.appendChild(p("div",{className:"ehx-ts-error"},[p("span",{},[l("ts.error")]),G])),U();return}if(h.length===0){M();return}const E=l(f==="bookmarks"?"ts.bookmarks":"ts.tags");r.appendChild(p("div",{className:"ehx-ts-header"},[p("span",{},[E]),p("span",{},[String(h.length)])]));const j=p("div",{className:"ehx-ts-list"}),te=f==="suggestions"?x?.term??"":"";h.forEach((G,X)=>{const _e=$p(G.ns,G.tn),Me=G.ns?`ehx-ts-badge ehx-ts-badge--${G.ns}`:"ehx-ts-badge",Se=p("button",{type:"button",className:"ehx-ts-star",onClick:Ce=>{Ce.preventDefault(),Ce.stopPropagation();const Lo=hs(G.ns,G.tn);f==="bookmarks"?W():_o(Se,Lo),e.focus()}});_o(Se,_e);const me=G.mtn?`→ ${G.mns?`${G.mns}:`:""}${G.mtn}`:null,rt=p("div",{className:X===m?"ehx-ts-row ehx-ts-row--active":"ehx-ts-row",onMouseenter:()=>{m!==X&&(m=X,le())},onClick:Ce=>{Ce.preventDefault(),oe(G)}},[G.ns?p("span",{className:Me},[G.ns]):null,p("div",{className:"ehx-ts-main"},[p("span",{className:"ehx-ts-name"},Gp(G.tn,te)),me?p("span",{className:"ehx-ts-alias"},[me]):null]),Se]);rt.setAttribute("role","option"),rt.setAttribute("aria-selected",String(X===m)),j.appendChild(rt)}),r.appendChild(j),U(),r.scrollTop=w}function le(){r.querySelectorAll(".ehx-ts-row").forEach((E,j)=>{const te=j===m;E.classList.toggle("ehx-ts-row--active",te),E.setAttribute("aria-selected",String(te)),te&&E instanceof HTMLElement&&E.scrollIntoView({block:"nearest"})})}function W(){R();const w=En();if(w.length===0){h=[],M();return}f="bookmarks",h=w.map(E=>({ns:E.ns,tn:E.tn})),m=-1,V()}function ne(){I(),R();const w=e.selectionStart??e.value.length,E=po(e.value,w);if(x=E,!E.shouldAutocomplete){A+=1,h=[],M();return}if(E.query.trim().length===0){A+=1,W();return}if(E.query.trim().length<2){A+=1,h=[],M();return}const j=E.query;g=window.setTimeout(()=>{g=null,F(j)},Fp)}function de(){const w=e.selectionStart??e.value.length;if(x=po(e.value,w),!x.shouldAutocomplete){M();return}x.query.trim().length===0?W():x.query.trim().length>=2&&ne()}function fe(){H(),!_&&ne()}function k(){H()}function q(){N(),P=window.setTimeout(()=>{P=null,H()},0)}function $(){M()}function y(w){w.preventDefault()}function S(w){if(d){if(w.key==="Escape"){w.preventDefault(),M();return}if(h.length!==0){if(w.altKey&&!w.ctrlKey&&!w.metaKey&&(w.key.toLowerCase()==="b"||w.code==="KeyB")&&m>=0){const E=h[m];if(E){w.preventDefault();const j=hs(E.ns,E.tn),te=E.ns?`${E.ns}:${E.tn}`:E.tn;if(f==="bookmarks")W();else{const X=r.querySelectorAll(".ehx-ts-row")[m]?.querySelector(".ehx-ts-star");X&&_o(X,j)}K({title:l(j?"ts.pin":"ts.unpin"),description:te,variant:j?"success":"default",duration:2200})}return}if(w.key==="ArrowDown"){w.preventDefault(),m=(m+1)%h.length,le();return}if(w.key==="ArrowUp"){w.preventDefault(),m=m<=0?h.length-1:m-1,le();return}if(w.key==="Tab"&&!w.shiftKey){const E=h[m>=0?m:0];E&&(w.preventDefault(),oe(E));return}if(w.key==="Enter"&&m>=0){const E=h[m];E&&(w.preventDefault(),oe(E))}}}}function L(w){if(!d)return;const E=w.composedPath();E.includes(e)||E.includes(r)||M()}function D(){d&&Y()}const z=Bt(()=>{d&&V(),H()});return r.addEventListener("mousedown",y),e.addEventListener("focus",de),e.addEventListener("input",fe),e.addEventListener("change",k),e.addEventListener("paste",q),e.addEventListener("blur",$),e.addEventListener("keydown",S),document.addEventListener("mousedown",L,!0),window.addEventListener("resize",D,{passive:!0}),window.addEventListener("scroll",D,{passive:!0,capture:!0}),H(),()=>{I(),R(),N(),A+=1,z(),Q(),Nn===H&&(Nn=null),r.removeEventListener("mousedown",y),e.removeEventListener("focus",de),e.removeEventListener("input",fe),e.removeEventListener("change",k),e.removeEventListener("paste",q),e.removeEventListener("blur",$),e.removeEventListener("keydown",S),document.removeEventListener("mousedown",L,!0),window.removeEventListener("resize",D),window.removeEventListener("scroll",D,!0),An(e,"autocomplete",i),An(e,"role",s),An(e,"aria-autocomplete",u),An(e,"aria-expanded",c),r.remove(),o.remove()}}const Jp={id:Qe,name:()=>l("mod.search.tagSuggest.name"),description:()=>l("mod.search.tagSuggest.desc"),sites:["exhentai","ehentai"],pages:["galleryList","favorites"],defaultEnabled:!0,mount(e){Ze&&(Ze(),Ze=null);const t=document.querySelector('input[name="f_search"]');if(!t)return;const n=Xp(t,e);Ze=n,e.onCleanup(()=>{Ze===n&&(Ze=null),n()})},unmount(){Ze&&(Ze(),Ze=null)}},en="gallery.tracker",vs=["visited","hidden","downloaded"],Qp=/^(\d+)\.([a-f0-9]+)$/i,fo=/\/(?:g|mpv)\/(\d+)\/([a-f0-9]+)/gi,ys=/(\d+)\.([a-f0-9]+)(?::(\d+))?/gi,Ln={};let ws=!1;function Zp(){ws||(ws=!0,Zs((e,t)=>{const n=`mod.${en}.`;if(!e.startsWith(n))return;const r=e.slice(n.length);vs.includes(r)&&(Ln[r]=ho(t))}))}function Ps(e){const t=e.trim(),n=Qp.exec(t);if(!n||!n[1]||!n[2])return null;const r=Number.parseInt(n[1],10);if(!Number.isFinite(r)||r<=0)return null;const o=n[2].toLowerCase();return{gid:r,token:o,key:`${r}.${o}`}}function et(e){return Ps(e)?.key??null}function e_(e){if(typeof e=="number")return!Number.isFinite(e)||e<0?null:{ts:Math.floor(e)};if(!e||typeof e!="object"||Array.isArray(e))return null;const t=e,r={ts:typeof t.ts=="number"&&Number.isFinite(t.ts)&&t.ts>=0?Math.floor(t.ts):0};return typeof t.lastPage=="number"&&Number.isFinite(t.lastPage)&&t.lastPage>0&&(r.lastPage=Math.floor(t.lastPage)),typeof t.totalPages=="number"&&Number.isFinite(t.totalPages)&&t.totalPages>0&&(r.totalPages=Math.floor(t.totalPages)),r}function ho(e){const t={};if(!e||typeof e!="object"||Array.isArray(e))return t;for(const[n,r]of Object.entries(e)){const o=et(n);if(!o)continue;const a=e_(r);a&&(t[o]=a)}return t}function ve(e){Zp();const t=Ln[e];if(t)return t;const n=ot(en,e,{}),r=ho(n);return Ln[e]=r,r}function ct(e,t){Ln[e]=t,Fe(en,e,t)}function go(e,t){const n=et(e);if(!n)return null;const r=ve("visited"),o=r[n],a={ts:Date.now()},i=o?.lastPage,s=o?.totalPages;return typeof i=="number"&&Number.isFinite(i)&&i>0&&(a.lastPage=Math.floor(i)),typeof s=="number"&&Number.isFinite(s)&&s>0&&(a.totalPages=Math.floor(s)),r[n]=a,ct("visited",r),{...a}}function ks(e){const t=et(e);return t?t in ve("visited"):!1}function t_(e){const t=et(e);if(!t)return null;const n=ve("visited")[t];return n?{...n}:null}function n_(e){const t=et(e);if(!t)return!1;const n=ve("hidden");return t in n?(delete n[t],ct("hidden",n),!1):(n[t]={ts:Date.now()},ct("hidden",n),!0)}function mo(e){const t=et(e);return t?t in ve("hidden"):!1}function Ss(e){const t=et(e);if(!t)return null;const n=ve("downloaded"),r={ts:Date.now()};return n[t]=r,ct("downloaded",n),{...r}}function r_(e){const t=et(e);return t?t in ve("downloaded"):!1}function o_(e,t){const n=et(t);if(!n)return!1;const r=ve(e);return n in r?(delete r[n],ct(e,r),!0):!1}function dt(e){return Object.keys(ve(e)).length}function Cs(e){const t=ve(e);return Object.entries(t).map(([n,r])=>({key:n,record:{...r}})).sort((n,r)=>r.record.ts-n.record.ts||n.key.localeCompare(r.key))}function a_(e){ct(e,{})}function $s(e,t){if(!Number.isFinite(e)||e<=0)return"";const n=Math.max(0,Date.now()-e),r=Math.floor(n/1e3);if(r<60)return t==="ru"?"только что":"just now";const o=Math.floor(r/60);if(o<60)return t==="ru"?`${o}м назад`:`${o}m ago`;const a=Math.floor(o/60);if(a<24)return t==="ru"?`${a}ч назад`:`${a}h ago`;const i=Math.floor(a/24);if(i<30)return t==="ru"?`${i}д назад`:`${i}d ago`;const s=Math.floor(i/30);if(s<12)return t==="ru"?`${s}мес назад`:`${s}mo ago`;const u=Math.floor(i/365);return t==="ru"?`${u}г назад`:`${u}y ago`}function i_(e){return Cs(e).map(({key:t,record:n})=>`${t}:${n.ts};`).join("")}function s_(e,t){if(typeof t!="string"||!t.trim())return 0;const n=ve(e),r=Date.now();let o=0,a=!1;const i=(d,_,f)=>{const h=Number.parseInt(d,10);if(!Number.isFinite(h)||h<=0)return;const m=`${h}.${_.toLowerCase()}`,x=typeof f=="number"&&Number.isFinite(f)&&f>0?Math.floor(f):r,v=n[m];v?x>v.ts&&f!==void 0&&(v.ts=x,a=!0):(n[m]={ts:x},o+=1,a=!0)};fo.lastIndex=0;let s;for(;(s=fo.exec(t))!==null;)s[1]&&s[2]&&i(s[1],s[2]);const u=t.replace(fo," ");ys.lastIndex=0;let c;for(;(c=ys.exec(u))!==null;){const d=c[1],_=c[2],f=c[3];if(!d||!_)continue;const h=f?Number.parseInt(f,10):void 0;i(d,_,h)}return a&&ct(e,n),o}function l_(){return JSON.stringify({version:1,visited:ve("visited"),hidden:ve("hidden"),downloaded:ve("downloaded")},null,2)}function Es(e){const t={visited:0,hidden:0,downloaded:0};if(typeof e!="string"||!e.trim())return t;let n;try{n=JSON.parse(e)}catch{return t}if(!n||typeof n!="object"||Array.isArray(n))return t;const r=n;for(const o of vs){const a=ho(r[o]),i=Object.entries(a);if(i.length===0)continue;const s=ve(o);let u=!1;for(const[c,d]of i){const _=s[c];if(!_)s[c]=d,t[o]+=1,u=!0;else{let f=!1;d.ts>_.ts&&(_.ts=d.ts,f=!0),d.lastPage!==void 0&&(_.lastPage===void 0||d.lastPage>_.lastPage)&&(_.lastPage=d.lastPage,f=!0),d.totalPages!==void 0&&_.totalPages===void 0&&(_.totalPages=d.totalPages,f=!0),f&&(u=!0)}}u&&ct(o,s)}return t}const Ts="settings",qe={softHide:!0,hideVisited:!1,showHidden:!1,filtersEnabled:!0,minPages:0,minRating:0,titleRegex:"",uploaderRegex:"",tagRegex:"",tagPreviewOnHover:!0,showRelativeTime:!0};function As(e){const t=e&&typeof e=="object"?e:{},n=typeof t.minPages=="number"&&Number.isFinite(t.minPages)?Math.max(0,Math.floor(t.minPages)):qe.minPages,r=typeof t.minRating=="number"&&Number.isFinite(t.minRating)?Math.max(0,Math.min(5,t.minRating)):qe.minRating;return{softHide:typeof t.softHide=="boolean"?t.softHide:qe.softHide,hideVisited:typeof t.hideVisited=="boolean"?t.hideVisited:qe.hideVisited,showHidden:typeof t.showHidden=="boolean"?t.showHidden:qe.showHidden,filtersEnabled:typeof t.filtersEnabled=="boolean"?t.filtersEnabled:qe.filtersEnabled,minPages:n,minRating:r,titleRegex:typeof t.titleRegex=="string"?t.titleRegex:qe.titleRegex,uploaderRegex:typeof t.uploaderRegex=="string"?t.uploaderRegex:qe.uploaderRegex,tagRegex:typeof t.tagRegex=="string"?t.tagRegex:qe.tagRegex,tagPreviewOnHover:typeof t.tagPreviewOnHover=="boolean"?t.tagPreviewOnHover:qe.tagPreviewOnHover,showRelativeTime:typeof t.showRelativeTime=="boolean"?t.showRelativeTime:qe.showRelativeTime}}function Ne(){const e=ot(en,Ts,{});return As(e)}function Le(e){const t=As({...Ne(),...e});return Fe(en,Ts,t),t}function c_(e){if(typeof e!="string"||!e)return[];const t=[];for(const n of e.split(/\r?\n/)){const r=n.trim();if(!(!r||r.startsWith("#")))try{t.push(new RegExp(r,"i"))}catch{}}return t}const Mn=new Map,d_=32;function bo(e){if(!e)return[];const t=Mn.get(e);if(t)return t;const n=c_(e);return Mn.size>=d_&&Mn.clear(),Mn.set(e,n),n}function u_(e,t){if(e.isHidden&&!t.showHidden)return"hidden";if(e.isVisited&&t.hideVisited)return"visited";if(!t.filtersEnabled)return null;if(t.minPages>0&&e.pages>0&&e.pages<t.minPages)return"pages";if(t.minRating>0&&e.rating!==null&&e.rating<t.minRating)return"rating";if(bo(t.titleRegex).some(a=>a.test(e.title)))return"title";if(bo(t.uploaderRegex).some(a=>a.test(e.uploader)))return"uploader";const o=bo(t.tagRegex);return o.length>0&&e.tags.some(a=>o.some(i=>i.test(a)))?"tag":null}const p_="ehx-tracker-history",xo=25,__=3e3,f_=`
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
`,Rn={visited:()=>l("tracker.visited"),hidden:()=>l("tracker.hidden"),downloaded:()=>l("tracker.downloaded")};function vo(){window.dispatchEvent(new CustomEvent("ehx:tracker-changed"))}function Ns(e,t){const n=[],r=$s(e.ts,br());return r&&n.push(r),e.lastPage!==void 0&&n.push(e.totalPages!==void 0?`${e.lastPage}/${e.totalPages}`:`p.${e.lastPage}`),t&&(t.category&&n.push(t.category),t.filecount&&n.push(`${t.filecount}p`),t.rating&&n.push(`${t.rating}`),t.uploader&&n.push(t.uploader)),n.join(" | ")}let Rt=null;function Ls(e="visited"){_t({mode:"adopted"}),we(p_,f_),Rt?.isOpen()&&Rt.close();const t={visited:0,hidden:0,downloaded:0},n={visited:0,hidden:0,downloaded:0},r={},o={};let a=null;const i=()=>{for(const d of["visited","hidden","downloaded"]){const _=r[d];_!==void 0&&(window.clearTimeout(_),delete r[d])}},s=()=>{if(!a)return;const d=a.querySelectorAll('[role="tab"]');["visited","hidden","downloaded"].forEach((f,h)=>{const m=d[h];m&&(m.textContent=`${Rn[f]()} (${dt(f)})`)})},u=d=>{const _=p("div",{className:"ehx-trh-panel"}),f=p("span",{className:"ehx-trh-count"}),h=p("div",{className:"ehx-trh-list"}),m=p("div",{className:"ehx-trh-pager"}),x=ft({rows:4,placeholder:"gid.token:ts; | /g/12345/abcdef/ | JSON"}),v=p("div",{className:"ehx-trh-import-box",hidden:!0},[x,p("div",{className:"ehx-trh-import-actions"},[O({label:l("common.close"),variant:"ghost",size:"sm",onClick:()=>{v.hidden=!0}}),O({label:l("tracker.import"),size:"sm",onClick:()=>{const I=x.value.trim();if(!I)return;let R=0;if(I.startsWith("{")){const N=Es(I);R=N.visited+N.hidden+N.downloaded}else R=s_(d,I);K({title:`${l("tracker.imported")}: ${R}`,variant:R>0?"success":"warning"}),x.value="",v.hidden=!0,s(),A(),vo()}})])]);let g=!1;const T=O({label:l("tracker.clear"),variant:"outline",size:"sm",onClick:()=>{if(!g){g=!0,T.textContent=`${l("tracker.clear")}?`,T.classList.add("ehx-ui-btn--destructive"),T.classList.remove("ehx-ui-btn--outline");const R=r[d];R!==void 0&&window.clearTimeout(R),r[d]=window.setTimeout(()=>{g=!1,delete r[d],T.textContent=l("tracker.clear"),T.classList.remove("ehx-ui-btn--destructive"),T.classList.add("ehx-ui-btn--outline")},__);return}const I=r[d];I!==void 0&&(window.clearTimeout(I),delete r[d]),g=!1,T.textContent=l("tracker.clear"),T.classList.remove("ehx-ui-btn--destructive"),T.classList.add("ehx-ui-btn--outline"),a_(d),t[d]=0,K({title:l("tracker.cleared"),variant:"success"}),s(),A(),vo()}}),P=p("div",{className:"ehx-trh-toolbar"},[O({label:l("tracker.export"),variant:"outline",size:"sm",onClick:()=>{const I=i_(d);pt(I)?K({title:l("common.copied"),variant:"success"}):(x.value=I,v.hidden=!1,x.focus(),x.select())}}),O({label:l("tracker.import"),variant:"outline",size:"sm",onClick:()=>{v.hidden=!v.hidden,v.hidden||x.focus()}}),T,f]),A=()=>{const I=++n[d],R=Cs(d),N=R.length,B=Math.max(1,Math.ceil(N/xo));t[d]>=B&&(t[d]=B-1);const H=t[d];if(f.textContent=String(N),h.replaceChildren(),m.replaceChildren(),N===0){h.appendChild(Hc({title:l("tracker.emptyTitle"),description:l("tracker.noRecords")}));return}const Y=R.slice(H*xo,(H+1)*xo),U=new Map,M=[];for(const{key:Q,record:oe}of Y){const F=Ps(Q);if(!F)continue;const V=Gi(F.gid,F.token),le=p("img",{className:"ehx-trh-thumb",alt:"",loading:"lazy"});V?.thumb&&(le.src=V.thumb);const W=p("a",{className:"ehx-trh-title",href:`${location.origin}/g/${F.gid}/${F.token}/`,target:"_blank",rel:"noopener noreferrer",textContent:V?.title||Q});V?.title_jpn&&(W.title=V.title_jpn);const ne=p("div",{className:"ehx-trh-meta",textContent:Ns(oe,V)}),de=O({label:l("tracker.delete"),variant:"ghost",size:"sm",onClick:()=>{o_(d,Q),s(),A(),vo()}}),fe=p("div",{className:"ehx-trh-row"},[le,p("div",{className:"ehx-trh-info"},[W,ne]),de]);h.appendChild(fe),U.set(Q,{thumb:le,title:W,meta:ne,record:oe}),V||M.push({gid:F.gid,token:F.token})}B>1&&m.append(O({label:l("ap.prev"),variant:"outline",size:"sm",disabled:H===0,onClick:()=>{t[d]=Math.max(0,H-1),A()}}),p("span",{textContent:`${H+1} / ${B}`}),O({label:l("ap.next"),variant:"outline",size:"sm",disabled:H>=B-1,onClick:()=>{t[d]=Math.min(B-1,H+1),A()}})),M.length>0&&Pn(M).then(Q=>{if(I===n[d]&&Rt?.isOpen())for(const[oe,F]of Q){const V=U.get(oe);V&&(F.thumb&&(V.thumb.src=F.thumb),F.title&&(V.title.textContent=F.title),F.title_jpn&&(V.title.title=F.title_jpn),V.meta.textContent=Ns(V.record,F))}}).catch(()=>{})};return o[d]=A,_.append(P,v,h,m),A(),_};a=La({value:e,ariaLabel:l("tracker.history"),items:[{value:"visited",label:`${Rn.visited()} (${dt("visited")})`,content:()=>u("visited")},{value:"hidden",label:`${Rn.hidden()} (${dt("hidden")})`,content:()=>u("hidden")},{value:"downloaded",label:`${Rn.downloaded()} (${dt("downloaded")})`,content:()=>u("downloaded")}],onChange:d=>{o[d]?.()}});const c=zt({title:l("tracker.history"),size:"lg",content:[a],onClose:()=>{i(),Rt===c&&(Rt=null)}});Rt=c,c.open()}const h_="ehx-tracker-kit",Ms="ehx-tracker-page-styles",g_=180,m_=450,b_=5,x_=1800,In=12,v_=`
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
`,y_=`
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
`,w_=/(\d+)\s*pages?/i;function yo(e){const t=ze(e);if(t)return t.key;try{const n=new URL(e,location.origin),r=n.searchParams.get("gid"),o=n.searchParams.get("t")??n.searchParams.get("token");if(r&&o){const a=Number.parseInt(r,10);if(Number.isFinite(a)&&a>0&&/^[a-f0-9]+$/i.test(o))return`${a}.${o.toLowerCase()}`}}catch{}return null}function wo(e=document){const t=[],n=e.querySelectorAll(".itg");for(const r of n)if(r.matches("div.itg.gld"))for(const o of r.querySelectorAll(":scope > div.gl1t"))t.push(o);else if(r.matches("table.itg.gltm")||r.matches("table.itg.gltc")||r.matches("table.itg.glte"))for(const o of r.querySelectorAll("tr"))o.querySelector("th")||t.push(o);return t}function Dn(e){return e.querySelector('.glname a[href*="/g/"]')??e.querySelector('.gl3m a[href*="/g/"]')??e.querySelector('.gl3e a[href*="/g/"]')??e.querySelector('a[href*="/g/"]')}function P_(e,t){return e.querySelector(".gl4t")??e.querySelector(".gl5t")??e.querySelector(".glname")??e.querySelector(".gl3m")??e.querySelector(".gl3e > div")??e.querySelector(".gl2e")??t.parentElement??e}function k_(e,t){const r=(e.querySelector(".glink")?.textContent??Dn(e)?.textContent??"").trim(),a=(e.querySelector('.gl4m a, .gl5c a, .gl4c a, .gl3e a[href*="/uploader/"], a[href*="/uploader/"]')?.textContent??"").trim(),i=[],s=e.querySelectorAll(".gt, .gtl, .gtw");for(const f of s){const h=f.getAttribute("title");h&&h.includes(":")?i.push(h.trim()):f.textContent&&i.push(f.textContent.trim())}let u=0;const c=e.querySelectorAll(".gl3t, .gl5t, .gl4c, .gl5e, .gl3e, .gl4m, td");for(const f of c){const h=w_.exec(f.textContent??"");if(h&&h[1]){const m=Number.parseInt(h[1],10);if(Number.isFinite(m)&&m>0){u=m;break}}}const d=e.querySelector(".ir"),_=d?Vi(d.style.backgroundPosition||""):null;return{key:t,title:r,uploader:a,tags:i,pages:u,rating:_,isVisited:ks(t),isHidden:mo(t)}}function S_(e){const t=new Map;for(const n of e){const r=n.indexOf(":"),o=r>=0?n.slice(0,r):"misc",a=r>=0?n.slice(r+1):n;let i=t.get(o);i||(i=[],t.set(o,i)),i.push(a)}return Array.from(t.entries())}let tt=null,Po=null;function We(){Po?.()}function C_(){_t({mode:"adopted"}),we(h_,v_);let e=document.getElementById(Ms);e||(e=p("style",{id:Ms,textContent:y_}),(document.head??document.documentElement).appendChild(e));const t=document.querySelector(".itg"),n=p("strong",{textContent:String(dt("visited"))}),r=p("strong",{textContent:String(dt("hidden"))}),o=p("strong",{textContent:"0"});let a=0,i=!1,s=null,u=null,c=null,d=null,_=0,f=0,h=0;const m=new Set,x=O({label:"",size:"sm",variant:"outline",onClick:()=>{const k=Ne();Le({hideVisited:!k.hideVisited}),H()}}),v=O({label:"",size:"sm",variant:"outline",onClick:()=>{const k=Ne();Le({showHidden:!k.showHidden}),H()}}),g=O({label:"",size:"sm",variant:"outline",onClick:()=>{const k=Ne();Le({filtersEnabled:!k.filtersEnabled}),H()}}),T=O({label:l("tracker.history"),size:"sm",variant:"outline",onClick:()=>Ls("visited")}),P=O({label:l("tracker.batchOpen"),size:"sm",variant:"secondary",onClick:()=>Y()}),A=Ht([p("div",{className:"ehx-tr-stats"},[p("span",{className:"ehx-tr-stat"},[`${l("tracker.visited")}: `,n]),p("span",{className:"ehx-tr-stat"},[`${l("tracker.hidden")}: `,r]),p("span",{className:"ehx-tr-stat"},[`${l("tracker.hiddenCount")}: `,o])]),p("div",{className:"ehx-tr-actions"},[x,v,g,T,P])],{theme:"dark",className:"ehx-tr-bar"});t&&t.insertAdjacentElement("beforebegin",A);const I=p("div",{className:"ehx-tr-preview",hidden:!0});$e().appendChild(I);const R=k=>{n.textContent=String(dt("visited")),r.textContent=String(dt("hidden")),o.textContent=String(a),x.textContent=k.hideVisited?l("tracker.showVisited"):l("tracker.hideVisited"),v.textContent=k.showHidden?l("tracker.hideHidden"):l("tracker.showHidden"),g.textContent=k.filtersEnabled?l("tracker.filtersOn"):l("tracker.filtersOff")},N=(k,q)=>{const $=Dn(k);if(!$)return!1;const y=ze($.href);if(!y)return!1;const S=y.key;k.dataset.ehxTracked="1",k.dataset.ehxKey=S;let L=k.querySelector(":scope .ehx-tr-meta");if(!L){const Me=p("span",{className:"ehx-tr-badge ehx-tr-badge--visited",hidden:!0}),Se=p("span",{className:"ehx-tr-badge ehx-tr-badge--down",textContent:"DL",hidden:!0}),me=p("button",{type:"button",className:"ehx-tr-hide-btn",onClick:rt=>{rt.preventDefault(),rt.stopPropagation(),n_(S);const Ce=Ne();N(k,Ce),B(Ce)}});L=p("span",{className:"ehx-tr-meta"},[Me,Se,me]),P_(k,$).appendChild(L)}const D=L.querySelector(".ehx-tr-badge--visited"),z=L.querySelector(".ehx-tr-badge--down"),w=L.querySelector(".ehx-tr-hide-btn"),E=t_(S),j=E!==null,te=r_(S),G=mo(S);D&&(D.hidden=!j,j&&(D.textContent=q.showRelativeTime&&$s(E.ts,br())||l("tracker.visited"))),z&&(z.hidden=!te),w&&(w.textContent=l(G?"tracker.unhide":"tracker.hide"),w.setAttribute("aria-pressed",String(G)));const X=k_(k,S),_e=u_(X,q);return k.dataset.ehxFilterReason=_e??"",k.classList.toggle("ehx-tr-visited",j),k.classList.toggle("ehx-tr-down",te),_e!==null?(k.classList.toggle("ehx-tr-soft",q.softHide),k.classList.toggle("ehx-tr-hard",!q.softHide),!0):(k.classList.remove("ehx-tr-soft","ehx-tr-hard"),!1)},B=k=>{let q=0;for(const $ of wo())$.dataset.ehxFilterReason&&(q+=1);a=q,R(k)},H=()=>{if(!i){i=!0;try{const k=Ne();let q=0;for(const $ of wo())N($,k)&&(q+=1);a=q,R(k)}finally{i=!1}}};Po=H;const Y=()=>{if(je()){K({title:l("antiban.toast"),variant:"destructive"});return}const k=Ne(),q=[];for(const $ of wo()){if($.classList.contains("ehx-tr-soft")||$.classList.contains("ehx-tr-hard"))continue;const y=Dn($);if(!y)continue;const S=ze(y.href);if(!(!S||ks(S.key)||mo(S.key))&&(q.push({key:S.key,href:y.href,card:$}),q.length>=b_))break}if(q.length===0){K({title:l("tracker.noRecords"),variant:"warning"});return}K({title:`${l("tracker.batchOpened")}: ${q.length}`,variant:"success"}),q.forEach(($,y)=>{const S=y===0?0:Math.floor(Math.random()*350),L=window.setTimeout(()=>{if(m.delete(L),je()){for(const D of m)window.clearTimeout(D);m.clear(),K({title:l("antiban.toast"),variant:"destructive"});return}go($.key),window.open($.href,"_blank","noopener,noreferrer"),N($.card,Ne()),B(Ne())},y*x_+S);m.add(L)}),R(k)},U=(k,q)=>{const $=window.innerWidth,y=window.innerHeight,S=I.getBoundingClientRect(),L=S.width||360,D=S.height||200;let z=k+16;z+L+In>$&&(z=Math.max(In,k-L-16));let w=q+16;w+D+In>y&&(w=Math.max(In,q-D-16)),I.style.left=`${Math.round(z)}px`,I.style.top=`${Math.round(w)}px`},M=()=>{u!==null&&(window.clearTimeout(u),u=null),c=null,d=null,_+=1,I.hidden=!0},Q=k=>{const q=[];k.category&&q.push(k.category),k.filecount&&q.push(`${k.filecount}p`),k.rating&&q.push(`rating ${k.rating}`),k.uploader&&q.push(k.uploader);const y=S_(k.tags??[]).map(([S,L])=>p("div",{className:"ehx-tr-pv-group"},[p("span",{className:"ehx-tr-pv-ns",textContent:S}),p("div",{className:"ehx-tr-pv-tags"},L.map(D=>p("span",{className:`ehx-tr-pv-tag ehx-tr-pv-tag--${S}`,textContent:D})))]));I.replaceChildren(p("div",{className:"ehx-tr-pv-title",textContent:k.title||""}),k.title_jpn&&k.title_jpn!==k.title?p("div",{className:"ehx-tr-pv-jp",textContent:k.title_jpn}):"",p("div",{className:"ehx-tr-pv-meta",textContent:q.join(" | ")}),p("div",{className:"ehx-tr-pv-groups"},y)),I.hidden=!1,U(f,h)},oe=k=>{if(!Ne().tagPreviewOnHover)return;const q=k.target;if(!(q instanceof Element))return;const $=q.closest('[data-ehx-tracked="1"]');if(!$||$.closest("table.itg.glte")||$===c)return;const y=$.dataset.ehxKey,S=Dn($);if(!y||!S)return;const L=ze(S.href);if(!L)return;M(),c=$,d=y,f=k.clientX,h=k.clientY;const D=++_;u=window.setTimeout(()=>{if(u=null,d!==y||D!==_)return;const z=Gi(L.gid,L.token);if(z){Q(z);return}je()||Pn([{gid:L.gid,token:L.token}]).then(w=>{if(d!==y||D!==_)return;const E=w.get(y);E&&Q(E)}).catch(()=>{})},m_)},F=k=>{f=k.clientX,h=k.clientY,I.hidden||U(k.clientX,k.clientY)},V=k=>{if(!c)return;const q=k.relatedTarget;q instanceof Node&&c.contains(q)||M()},le=k=>{k.key==="Escape"&&!I.hidden&&M()},W=k=>{if(k.type==="auxclick"&&k.button!==1)return;const q=k.target;if(!(q instanceof Element)||q.closest(".ehx-tr-hide-btn"))return;const $=q.closest('a[href*="/g/"]');if(!$)return;const y=ze($.href);if(!y)return;go(y.key);const S=$.closest('[data-ehx-tracked="1"]'),L=Ne();S&&N(S,L),B(L)},ne=()=>{s!==null&&window.clearTimeout(s),s=window.setTimeout(()=>{s=null,H()},g_)},de=t?.parentElement??document.querySelector(".ido")??document.body,fe=new MutationObserver(k=>{if(i)return;let q=!1;for(const $ of k)if(!($.type!=="childList"||$.addedNodes.length===0)){for(const y of $.addedNodes)if(y instanceof Element){if(y.classList.contains("ehx-tr-meta")||y.classList.contains("ehx-tr-bar"))continue;if(y.matches(".itg, tr, .gl1t")||y.querySelector('.itg, a[href*="/g/"]')){q=!0;break}}if(q)break}q&&ne()});return de&&fe.observe(de,{childList:!0,subtree:!0}),document.addEventListener("click",W,!0),document.addEventListener("auxclick",W,!0),document.addEventListener("pointerover",oe,!0),document.addEventListener("pointermove",F,{passive:!0}),document.addEventListener("pointerout",V,!0),window.addEventListener("scroll",M,{passive:!0}),window.addEventListener("keydown",le),window.addEventListener("ehx:page-appended",ne),window.addEventListener("ehx:tracker-changed",H),H(),()=>{M(),fe.disconnect(),s!==null&&(window.clearTimeout(s),s=null);for(const k of m)window.clearTimeout(k);m.clear(),document.removeEventListener("click",W,!0),document.removeEventListener("auxclick",W,!0),document.removeEventListener("pointerover",oe,!0),document.removeEventListener("pointermove",F),document.removeEventListener("pointerout",V,!0),window.removeEventListener("scroll",M),window.removeEventListener("keydown",le),window.removeEventListener("ehx:page-appended",ne),window.removeEventListener("ehx:tracker-changed",H),A.remove(),I.remove(),e?.remove();for(const k of document.querySelectorAll('[data-ehx-tracked="1"]'))k.removeAttribute("data-ehx-tracked"),k.removeAttribute("data-ehx-key"),k.removeAttribute("data-ehx-filter-reason"),k.classList.remove("ehx-tr-soft","ehx-tr-hard","ehx-tr-visited","ehx-tr-down");for(const k of document.querySelectorAll(".ehx-tr-meta"))k.remove();Po=null}}function $_(){const e=r=>{if(r instanceof Element){const o=r.closest("a[href]");if(o){const i=yo(o.href);if(i)return i}const a=r.closest("form[action]");if(a){const i=yo(a.action);if(i)return i}}return yo(location.href)},t=r=>{const o=r.target;if(!(o instanceof Element))return;const a=!!o.closest('a[href*="gettorrent"], a[href*=".torrent"], a[href*="magnet:"]'),i=!!o.closest('input[type="submit"], button[type="submit"], a[href*="hath"], a[href*="start="]');if(!a&&!i)return;const s=e(o);s&&Ss(s)},n=r=>{const o=e(r.target);o&&Ss(o)};return document.addEventListener("click",t,!0),document.addEventListener("submit",n,!0),()=>{document.removeEventListener("click",t,!0),document.removeEventListener("submit",n,!0)}}const E_={id:"gallery.tracker",name:()=>l("mod.gallery.tracker.name"),description:()=>l("mod.gallery.tracker.desc"),sites:["exhentai","ehentai"],pages:"any",defaultEnabled:!0,mount(e){tt&&(tt(),tt=null);let t=null;const n=location.pathname.includes("/archiver.php"),r=e.page==="torrents"||location.pathname.includes("/gallerytorrents.php");if(e.page==="galleryDetail"){const o=ze(location.href);o&&go(o.key)}else r||n?t=$_():Do(e.page)&&(t=C_());t&&(tt=t,e.onCleanup(()=>{tt===t&&(t(),tt=null)}))},unmount(){tt&&(tt(),tt=null)}},T_=`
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
`;let Pe=null;$r("settings-hub",()=>{Pe?.close()});function Rs(e,t){e.textContent=l(t?"settings.modules.active":"settings.modules.off"),e.className=`ehx-ui-badge ehx-ui-badge--${t?"success":"outline"}`}function A_(e){const t=mi(),n=Ae(),r=Ft(Ye);let o=null,a=null;const i=pe({checked:r,onChange:g=>{wr(Ye,g),o?.classList.toggle("ehx-hub-disabled",!g)}}),s=p("div",{className:"ehx-hub-preview"},[p("div",{className:"ehx-hub-preview-left"},[p("span",{className:"ehx-hub-preview-link"},[l("settings.preview.title")]),wt({text:l("settings.preview.tag"),variant:"secondary"})]),p("span",{className:"ehx-hub-preview-btn"},[l("settings.preview.btn")])]),u=new Map,c=p("div",{className:"ehx-hub-grid"},Ir.map(g=>{const T=mn[g],P=Bc({bg:T.bg,surface:T.surface,accent:T.accent}),A=p("button",{type:"button",className:"ehx-hub-tile",onClick:()=>{zr({preset:g});for(const[I,R]of u)R.setAttribute("aria-checked",String(I===g));a&&(a.style.backgroundColor=mn[g].accent)}},[P,p("span",{className:"ehx-hub-tile-label"},[T.label])]);return A.setAttribute("role","radio"),A.setAttribute("aria-checked",String(t.preset===g)),u.set(g,A),A}));c.setAttribute("role","radiogroup");const d=new Map,_=p("div",{className:"ehx-hub-grid"},ii.map(g=>{const T=p("span",{className:"ehx-hub-dot"}),P=g==="theme"?mn[t.preset].accent:g==="zinc"?"#e4e4e7":di[g];T.style.backgroundColor=P,g==="theme"&&(a=T);const A=p("button",{type:"button",className:"ehx-hub-tile ehx-hub-tile--accent",onClick:()=>{zr({accent:g});for(const[I,R]of d)R.setAttribute("aria-checked",String(I===g))}},[T,p("span",{className:"ehx-hub-tile-label"},[l(`settings.accent.${g}`)])]);return A.setAttribute("role","radio"),A.setAttribute("aria-checked",String(t.accent===g)),d.set(g,A),A}));_.setAttribute("role","radiogroup");const f=qt({value:t.radius,options:si.map(g=>({value:g,label:l(`settings.radius.${g}`)})),onChange:g=>{zr({radius:g})}}),h=qt({value:Ni(),size:"sm",fullWidth:!0,options:["br","bl","tr","tl"].map(g=>({value:g,label:l(`settings.dockPos.${g}`)})),onChange:g=>{nu(g),Hs()?.rerender()}}),m=pe({checked:n.fullWidth,onChange:g=>{Xe({fullWidth:g}),wn()}}),x=pe({checked:n.adsBeGone,onChange:g=>{Xe({adsBeGone:g}),wn()}});o=p("div",{className:r?"ehx-hub-stack":"ehx-hub-stack ehx-hub-disabled"},[s,p("div",{className:"ehx-hub-block"},[p("div",{className:"ehx-hub-label"},[l("settings.shadcn.preset")]),c]),p("div",{className:"ehx-hub-block"},[p("div",{className:"ehx-hub-label"},[l("settings.shadcn.accent")]),_]),ie({label:l("settings.shadcn.radius"),control:f})]),e.masterSwitch=i,e.themeControlsWrap=o;const v=Ve({content:[p("div",{className:"ehx-hub-stack"},[ie({label:l("settings.shadcn.enable"),control:i}),o,ie({label:l("settings.fullWidth"),control:m}),ie({label:l("settings.adsBeGone"),control:x}),p("div",{className:"ehx-hub-block"},[p("div",{className:"ehx-hub-label"},[l("settings.dockPos")]),h])])]});return p("div",{className:"ehx-hub-stack"},[v])}function N_(e){e.moduleRows.clear();const n=id().map(s=>{const u=p("div",{className:"ehx-hub-mod-info"},[p("span",{className:"ehx-hub-mod-name"},[s.name]),s.description?p("span",{className:"ehx-hub-mod-desc"},[s.description]):null]);if(s.locked){const _=wt({text:l("settings.modules.locked"),variant:"secondary"});return p("div",{className:"ehx-hub-mod-row"},[u,p("div",{className:"ehx-hub-mod-right"},[_])])}const c=wt({text:s.enabled?l("settings.modules.active"):l("settings.modules.off"),variant:s.enabled?"success":"outline"}),d=pe({checked:s.enabled,onChange:_=>{wr(s.id,_),Rs(c,_)}});return e.moduleRows.set(s.id,{sw:d,badgeEl:c}),p("div",{className:"ehx-hub-mod-row"},[u,p("div",{className:"ehx-hub-mod-right"},[c,d])])}),r=qt({value:Ba(),options:[{value:"auto",label:l("common.lang.auto")},{value:"ru",label:l("common.lang.ru")},{value:"en",label:l("common.lang.en")}],onChange:s=>{td(s)}}),o=O({label:l("settings.updates.check"),variant:"outline",size:"sm",onClick:async()=>{const s=await Cr(!0);s?s.hasUpdate?K({title:`${l("common.updateAvailable")} v${s.latestVersion}`,variant:"warning",action:{label:l("common.install"),onClick:()=>window.open(s.downloadUrl,"_blank","noopener,noreferrer")}}):K({title:`${l("common.upToDate")}: v${s.currentVersion}`,variant:"success"}):K({title:l("common.updateFailed"),variant:"destructive"})}}),a=Ve({content:[p("div",{className:"ehx-hub-stack"},n)]}),i=Ve({title:l("settings.general"),content:[p("div",{className:"ehx-hub-stack"},[ie({label:l("common.language"),control:r}),ie({label:l("settings.updates.check"),control:o})])]});return p("div",{className:"ehx-hub-stack"},[a,i])}function L_(){const e=Ne(),t=pe({checked:e.filtersEnabled,onChange:x=>{Le({filtersEnabled:x}),We()}}),n=pe({checked:e.softHide,onChange:x=>{Le({softHide:x}),We()}}),r=pe({checked:e.hideVisited,onChange:x=>{Le({hideVisited:x}),We()}}),o=pe({checked:e.tagPreviewOnHover,onChange:x=>{Le({tagPreviewOnHover:x}),We()}}),a=Ue({type:"number",value:String(e.minPages),className:"ehx-hub-num",onChange:()=>{const x=Math.max(0,Number.parseInt(a.value,10)||0);a.value=String(x),Le({minPages:x}),We()}}),i=Ue({type:"number",value:String(e.minRating),className:"ehx-hub-num",onChange:()=>{const x=Math.max(0,Math.min(5,Number.parseFloat(i.value)||0));i.value=String(x),Le({minRating:x}),We()}});i.setAttribute("step","0.5");const s=ft({value:e.titleRegex,rows:2,className:"ehx-hub-mono",onChange:()=>{Le({titleRegex:s.value}),We()}}),u=ft({value:e.uploaderRegex,rows:2,className:"ehx-hub-mono",onChange:()=>{Le({uploaderRegex:u.value}),We()}}),c=ft({value:e.tagRegex,rows:2,className:"ehx-hub-mono",onChange:()=>{Le({tagRegex:c.value}),We()}});let d=null;const _=ft({rows:3,className:"ehx-hub-mono"}),f=Ve({content:[p("div",{className:"ehx-hub-stack"},[ie({label:l("tracker.filtersEnabled"),control:t}),ie({label:l("tracker.softHide"),control:n}),ie({label:l("tracker.hideVisited"),control:r}),ie({label:l("tracker.tagPreview"),control:o}),p("div",{className:"ehx-hub-grid2"},[ie({label:l("tracker.minPages"),control:a}),ie({label:l("tracker.minRating"),control:i})]),p("div",{className:"ehx-hub-block"},[p("div",{className:"ehx-hub-label"},[l("tracker.titleRegex")]),s]),p("div",{className:"ehx-hub-block"},[p("div",{className:"ehx-hub-label"},[l("tracker.uploaderRegex")]),u]),p("div",{className:"ehx-hub-block"},[p("div",{className:"ehx-hub-label"},[l("tracker.tagRegex")]),c])])]}),h=O({label:l("common.save"),variant:"default",size:"sm",onClick:()=>{const x=Es(_.value);K({title:`${l("tracker.imported")}: ${x}`,variant:"success"}),_.value="",d&&(d.hidden=!0),We()}});d=p("div",{className:"ehx-hub-block"},[_,p("div",{className:"ehx-hub-mod-right"},[h])]),d.hidden=!0;const m=Ve({title:l("tracker.history"),content:[p("div",{className:"ehx-hub-stack"},[p("div",{className:"ehx-hub-mod-right"},[O({label:l("tracker.openHistory"),variant:"secondary",size:"sm",onClick:()=>{Pe?.close(),Ls("visited")}}),O({label:l("tracker.export"),variant:"outline",size:"sm",onClick:()=>{pt(l_()),K({title:l("common.copied"),variant:"success"})}}),O({label:l("tracker.import"),variant:"outline",size:"sm",onClick:()=>{d&&(d.hidden=!d.hidden)}})]),d])]});return p("div",{className:"ehx-hub-stack"},[f,m])}function M_(e){const t=wt({text:l("antiban.ok"),variant:"success"}),n=O({label:l("antiban.reset"),variant:"outline",size:"sm",onClick:()=>{$d(),r()}}),r=()=>{const P=jt();if(P>0){const A=Math.max(1,Math.ceil(P/1e3));t.textContent=`${l("antiban.cooldown")} ${A}s`,t.className="ehx-ui-badge ehx-ui-badge--destructive",n.hidden=!1}else t.textContent=l("antiban.ok"),t.className="ehx-ui-badge ehx-ui-badge--success",n.hidden=!0};e.updateAntibanStatus=r,r();const o=qt({value:ei(),options:["safe","balanced","fast"].map(P=>({value:P,label:l(`antiban.profile.${P}`)})),onChange:P=>{vd(P)}}),a=Ve({title:l("antiban.title"),content:[p("div",{className:"ehx-hub-stack"},[ie({label:l("antiban.profile"),control:o}),ie({label:l("antiban.status"),control:p("div",{className:"ehx-hub-mod-right"},[t,n])})])]}),i=Cn(),s=pe({checked:i.showChips,onChange:P=>{ps({showChips:P}),Yp()}}),u=qt({value:String(i.cacheTtlDays),options:[{value:"1",label:"1d"},{value:"7",label:"7d"},{value:"30",label:"30d"}],onChange:P=>{ps({cacheTtlDays:Number(P)||1})}}),c=O({label:`${l("ts.clearCache")} (${Pp()})`,variant:"outline",size:"sm",onClick:()=>{wp(),c.textContent=`${l("ts.clearCache")} (0)`,K({title:l("ts.cacheCleared"),variant:"success"})}}),d=O({label:l("ts.copyBookmarks"),variant:"outline",size:"sm",onClick:()=>{pt(Ep()),K({title:l("common.copied"),variant:"success"})}}),_=Ve({title:l("mod.search.tagSuggest.name"),content:[p("div",{className:"ehx-hub-stack"},[ie({label:l("ts.chipsToggle"),control:s}),ie({label:l("ts.cacheTtl"),control:u}),p("div",{className:"ehx-hub-mod-right"},[c,d])])]}),f=Ae(),h=Ue({type:"number",value:String(f.maxPages),className:"ehx-hub-num",onChange:()=>{const P=Math.max(0,Math.min(500,Number.parseInt(h.value,10)||0));h.value=String(P),Xe({maxPages:P})}}),m=Ue({type:"number",value:String(f.delayMs),className:"ehx-hub-num",onChange:()=>{const P=Number.parseInt(m.value,10),A=Number.isFinite(P)?Math.max(500,Math.min(1e4,P)):f.delayMs;m.value=String(A),Xe({delayMs:A})}});m.setAttribute("min","500"),m.setAttribute("max","10000"),m.setAttribute("step","100");const x=Ve({title:l("mod.gallery.autopager.name"),content:[p("div",{className:"ehx-hub-stack"},[ie({label:l("ap.infiniteList"),control:pe({checked:f.infiniteList,onChange:P=>Xe({infiniteList:P})})}),ie({label:l("ap.moreThumbs"),control:pe({checked:f.moreThumbs,onChange:P=>Xe({moreThumbs:P})})}),ie({label:l("ap.commentPause"),control:pe({checked:f.commentPauseControl,onChange:P=>Xe({commentPauseControl:P})})}),ie({label:l("ap.prefetchNext"),control:pe({checked:f.prefetchNext,onChange:P=>Xe({prefetchNext:P})})}),ie({label:l("ap.liveUrl"),control:pe({checked:f.liveUrlUpdate,onChange:P=>Xe({liveUrlUpdate:P})})}),ie({label:l("ap.maxPages"),control:h}),ie({label:l("ap.delayMs"),control:m})])]}),v=oo(),g=(P,A)=>ie({label:A,control:pe({checked:!!v[P],onChange:I=>{ap({[P]:I})}})}),T=Ve({title:l("mod.gallery.enhancer.name"),content:[p("div",{className:"ehx-hub-stack"},[g("quickFavorite",l("enh.quickFav")),g("betterPopups",l("enh.betterPopups")),g("copyMagnet",l("enh.copyMagnet")),g("quickSingleTorrent",l("enh.quickTorrent")),g("japaneseTabTitle",l("enh.jpTitle")),g("thumbHoverPreview",l("enh.hoverPreview")),g("commentUrlLinks",l("enh.commentLinks")),g("alternativeRating",l("enh.altRating")),g("jumpButtons",l("enh.jumpButtons")),g("openInNewTab",l("enh.openNewTab")),g("improvedNavBar",l("enh.improvedNav")),g("collectDawnReward",l("enh.dawnReward")),g("keyboardNav",l("enh.keyNav")),g("mpvEnhancer",l("enh.mpv")),g("galleryTagSearch",l("enh.galleryTagSearch"))])]});return p("div",{className:"ehx-hub-stack"},[a,_,x,T])}function ko(e="appearance"){we("ehx-settings-hub",T_),Er("settings-hub"),Pe?.isOpen()&&Pe.close();let t=e,n=null,r=null,o=null;const a={masterSwitch:null,themeControlsWrap:null,moduleRows:new Map,updateAntibanStatus:null};function i(){return a.masterSwitch=null,a.themeControlsWrap=null,a.moduleRows.clear(),a.updateAntibanStatus=null,La({value:t,onChange:c=>{(c==="appearance"||c==="modules"||c==="filters"||c==="tools")&&(t=c)},items:[{value:"appearance",label:l("settings.tab.appearance"),content:()=>A_(a)},{value:"modules",label:l("settings.tab.modules"),content:()=>N_(a)},{value:"filters",label:l("settings.tab.filters"),content:()=>L_()},{value:"tools",label:l("settings.tab.tools"),content:()=>M_(a)}]})}const s=p("span",{className:"ehx-hub-version"},["v1.1.0"]),u=O({label:l("common.close"),variant:"secondary",size:"sm",onClick:()=>Pe?.close()});Pe=zt({title:l("settings.title"),size:"lg",content:()=>[i()],footer:[s,u],onClose:()=>{n?.(),n=null,r?.(),r=null,o?.(),o=null,Pe=null}}),Pe.open(),o=Rr(()=>{Pe?.isOpen()&&a.updateAntibanStatus?.()}),n=Ua(()=>{if(!Pe?.isOpen())return;const c=Ft(Ye);a.masterSwitch&&a.masterSwitch.isConnected&&vt(a.masterSwitch,c),a.themeControlsWrap&&a.themeControlsWrap.isConnected&&a.themeControlsWrap.classList.toggle("ehx-hub-disabled",!c);for(const[d,_]of a.moduleRows){if(!_.sw.isConnected)continue;const f=Ft(d);vt(_.sw,f),Rs(_.badgeEl,f)}}),r=Bt(()=>{if(!Pe?.isOpen())return;const c=Pe.element.querySelector(".ehx-ui-dialog__title");c&&(c.textContent=l("settings.title"));const d=Pe.element.querySelector(".ehx-ui-dialog__close");d&&d.setAttribute("aria-label",l("common.close")),u.textContent=l("common.close"),Pe.body.replaceChildren(i())})}function So(){if(be()!=="exhentai"||!document.body)return!1;const e=Array.from(document.querySelectorAll("img"));if(e.some(r=>{const o=r.src||"";return o.includes("kokomade")||o.includes("sadpanda")}))return!0;const t=(document.body.innerText||"").trim();return!!!document.querySelector("#nb, #toppane, .ido, .gdt, .itg, #i1")&&t.length===0&&e.length<=1}function R_(){return be()==="forums"?(document.body?.innerHTML||"").includes("Welcome Guest"):location.pathname.includes("/bounce_login.php")}function I_(e,t){if(be()==="exhentai"){if(So())return"sad_panda";if(!((De(t.ipb_member_id)||De(e.ipb_member_id))&&(He(t.ipb_pass_hash)||He(e.ipb_pass_hash))))return"missing_credentials";const o=(t.igneous??"").toLowerCase();if(o==="mystery"||o==="deleted"){if(!Te(e.igneous))return"igneous_mystery"}else if(!o&&!Te(e.igneous))return"missing_igneous"}return R_()?"unauthenticated_page":null}let nt=null,Is=null;async function Ds(){let e=lt();const t=await Jd(),n=be(),r=[];if(e.autoSyncEH&&(n==="ehentai"||n==="forums")){const o={};De(t.ipb_member_id)&&t.ipb_member_id!==e.ipb_member_id&&(o.ipb_member_id=t.ipb_member_id),He(t.ipb_pass_hash)&&t.ipb_pass_hash!==e.ipb_pass_hash&&(o.ipb_pass_hash=t.ipb_pass_hash),Object.keys(o).length>0&&(e=Nt(o))}if(n==="exhentai"){if(e.syncFromExHentai){const s={};De(t.ipb_member_id)&&t.ipb_member_id!==e.ipb_member_id&&(s.ipb_member_id=t.ipb_member_id),He(t.ipb_pass_hash)&&t.ipb_pass_hash!==e.ipb_pass_hash&&(s.ipb_pass_hash=t.ipb_pass_hash),Object.keys(s).length>0&&(e=Nt(s))}const o=[],a=t.igneous;Te(a)?a!==e.igneous&&(e=Nt({igneous:a})):Te(e.igneous)&&o.push(Fr("igneous",e.igneous,".exhentai.org").then(s=>({key:"igneous",ok:s})));for(const s of["ipb_member_id","ipb_pass_hash","nw","datatags"]){const u=e[s];!u||t[s]===u||s==="ipb_member_id"&&!De(u)||s==="ipb_pass_hash"&&!He(u)||o.push(Fr(s,u,".exhentai.org").then(c=>({key:s,ok:c})))}const i=await Promise.all(o);for(const s of i)s.ok&&r.push(s.key)}return{restoredKeys:r,currentCookies:t}}function Hs(){return nt}const D_={id:"auth",name:()=>l("auth.moduleName"),description:()=>l("auth.moduleDesc"),pages:"any",defaultEnabled:!0,locked:!0,early(){Is=Ds()},mount(){nt||(nt=su()),(Is??Ds()).then(async({restoredKeys:t,currentCookies:n})=>{const r=lt(),o=be(),a=Zd();if(a&&(o==="forums"||o==="ehentai")&&De(n.ipb_member_id)&&He(n.ipb_pass_hash)){const u=n.ipb_member_id,c=n.ipb_pass_hash,d=await Ei(u,c),_={ipb_member_id:u,ipb_pass_hash:c};d&&Te(d)&&(_.igneous=d);const f=Nt(_);await Lt(f),jr(null),location.href=a;return}if(t.some(Xd)&&r.autoReload&&So()&&!ou()){au(),location.reload();return}So()||sessionStorage.removeItem("ehx_auth_reloaded");const s=I_(r,n);Vr(s!==null&&o==="exhentai"),nt?.setWarning(s),s&&r.autoOpenOnFail&&!ru()&&nt?.open(s),Cr(!1).then(u=>{u&&nt?.setUpdateInfo(u)})})},menuCommands(){const e=be()==="exhentai";return[{id:"auth.open",label:()=>l("menu.open"),action:()=>nt?.open()},{id:"core.settings",label:()=>l("menu.settings"),action:()=>ko("appearance")},{id:"auth.restore",label:()=>l("menu.restore"),action:async()=>{await Lt(lt()),Gt(),location.reload()}},{id:"auth.copy",label:()=>l("menu.copyJson"),action:()=>{pt($i(lt())),K({title:l("common.copied"),variant:"success"})}},{id:"auth.switchSite",label:()=>l(e?"menu.toEH":"menu.toEx"),action:()=>{const t=e?"e-hentai.org":"exhentai.org";location.href=`https://${t}${location.pathname}${location.search}${location.hash}`}},{id:"auth.checkUpdates",label:()=>l("menu.checkUpdates"),action:async()=>{const t=await Cr(!0);nt?.setUpdateInfo(t),t?.hasUpdate?nt?.open():K(t?{title:`${l("common.upToDate")}: v${t.currentVersion}`,variant:"success"}:{title:l("common.updateFailed"),variant:"destructive"})}}]}},H_=["gid","token","url","title","category","uploader","rating","pages","dateUploaded","dateFavorited","favcat","favcatTitle","favnote","thumbnail","tags"],O_=/(\d+)\s+pages?\b/i,z_=/Favorited:\s*(\d{4}-\d{2}-\d{2}(?:\s+\d{2}:\d{2})?)/i,q_=/favcat=(\d)/i,B_=/^Note:\s*/i,Os=/^data:image\//i;function F_(e){return e.trim().replace(/\/+$/,"")}function U_(e){const n=(e.getAttribute("style")??"").match(/background-position\s*:\s*([^;]+)/i);if(n&&n[1])return n[1].trim();const r=e;return r.style&&typeof r.style.backgroundPosition=="string"?r.style.backgroundPosition:""}function j_(e){const t=e.querySelector("img");if(!t)return null;const n=t.getAttribute("data-src")?.trim()??"",r=t.getAttribute("src")?.trim()??"";return n&&!Os.test(n)?n:r&&!Os.test(r)?r:n||r||null}function W_(e,t){for(const n of t){const r=Array.from(e.querySelectorAll(n));for(const o of r){const i=(o.textContent??"").match(O_);if(i&&i[1]){const s=Number.parseInt(i[1],10);if(Number.isFinite(s)&&s>=0)return s}}}return null}function K_(e){const t=e.querySelector('[id^="favorited_"]');if(t){const a=t.textContent?.trim()??"";if(a)return a}const o=(e.querySelector(".gl3e")?.textContent??e.textContent??"").match(z_);return o&&o[1]?o[1].trim():null}function V_(e,t,n){const r=[t?.getAttribute("title"),e.querySelector(".glfav")?.getAttribute("title"),e.querySelector(".glfav")?.textContent,e.querySelector('[id^="posted_"]')?.getAttribute("title")];for(const o of r){const a=o?.trim();if(!a)continue;return{favcat:n.has(a)?n.get(a)??null:null,favcatTitle:a}}return{favcat:null,favcatTitle:null}}function G_(e){const t=e.querySelector('.glfnote, [id^="favnote_"]');return t&&(t.textContent??"").trim().replace(B_,"").trim()||null}function Y_(e){const t={},n=Array.from(e.querySelectorAll(".gt, .gtl"));for(const r of n){const o=(r.getAttribute("title")||r.getAttribute("data-tag")||r.textContent||"").trim();if(!o)continue;const a=o.indexOf(":"),i=a>0?o.slice(0,a).trim().toLowerCase():"misc",s=a>0?o.slice(a+1).trim():o;if(!s)continue;const u=t[i]??(t[i]=[]);u.includes(s)||u.push(s)}return t}function X_(e,t,n,r){const o=e.querySelector('a[href*="/g/"]');if(!o)return null;const a=o.getAttribute("href")??"",i=ze(a);if(!i)return null;const u=(e.querySelector(".glink")?.textContent??o.getAttribute("title")??o.textContent??"").trim(),c=(e.querySelector(".cn, .cs")?.textContent??"").trim(),d=e.querySelector('[id^="posted_"]'),_=d?.textContent?.trim()||null,f=K_(e),m=e.querySelector('a[href*="/uploader/"]')?.textContent?.trim()||null,x=e.querySelector(".ir"),v=x?Vi(U_(x)):null,{favcat:g,favcatTitle:T}=V_(e,d,t),P=G_(e),A=j_(e),I=W_(e,r),R=Y_(e);return{gid:i.gid,token:i.token,url:`${n}/g/${i.gid}/${i.token}/`,title:u,dateUploaded:_,dateFavorited:f,category:c,uploader:m,rating:v,favcat:g,favcatTitle:T,favnote:P,thumbnail:A,pages:I,tags:R}}function zs(e,t){const n=new Map;return t&&t.forEach((o,a)=>{const i=o.trim();i&&a>=0&&a<=9&&n.set(i,a)}),Array.from(e.querySelectorAll(".ido > .nosel > .fp")).forEach((o,a)=>{const s=(o.getAttribute("onclick")??"").match(q_);let u=null;if(s&&s[1]?u=Number.parseInt(s[1],10):a<10&&!/show\s+all/i.test(o.textContent??"")&&(u=a),u===null||u<0||u>9)return;const c=Array.from(o.querySelectorAll("div")),d=(c.length>0?c[c.length-1]?.textContent:o.textContent)?.trim();d&&n.set(d,u)}),n}function qs(e,t,n){const r=F_(n),o=Io(e);let a=[],i=[".gl3e div",".gl4c div",".gl5t div",".gl4m div"];o==="t"?(a=Array.from(e.querySelectorAll("div.itg.gld > div.gl1t")),i=[".gl5t div",".gl5t",".gl6t div","div"]):o==="e"?(a=Array.from(e.querySelectorAll("table.itg.glte tr")),i=[".gl3e div",".gl3e","td.gl2e div"]):o==="l"?(a=Array.from(e.querySelectorAll("table.itg.gltc tr")),i=[".gl4c div",".gl4c","td.gl4c"]):o==="m"||o==="p"?(a=Array.from(e.querySelectorAll("table.itg.gltm tr")),i=[".gl4m div",".gl4m","td.gl4m","td"]):a=Array.from(e.querySelectorAll("div.itg.gld > div.gl1t, table.itg tr"));const s=[];for(const u of a){const c=X_(u,t,r,i);c&&s.push(c)}return s}function Bs(e,t){const n=['.searchnav a[href*="next="]',"#dnext","#unext"];for(const r of n){const o=e.querySelector(r);if(!o)continue;const a=o.getAttribute("href")?.trim()??"";if(!(!a||a==="#"||/^javascript:/i.test(a)))try{const i=new URL(a,t).href;if(i===t)continue;return i}catch{continue}}return null}function Co(e,t){return e.map(n=>t?`${n.url} - ${n.title}`:n.url).join(`
`)}function J_(e,t){return JSON.stringify({source_script:"exhentai-suite",source_site:t,date_generated:new Date().toISOString(),count:e.length,favorites:e},null,2)}function ye(e){if(e==null)return"";const t=String(e);return/[",\r\n]/.test(t)?`"${t.replace(/"/g,'""')}"`:t}function Q_(e){const t=[];for(const[n,r]of Object.entries(e))for(const o of r)t.push(n?`${n}:${o}`:o);return t.join("; ")}function Z_(e){const t=[H_.join(",")];for(const n of e)t.push([ye(n.gid),ye(n.token),ye(n.url),ye(n.title),ye(n.category),ye(n.uploader),ye(n.rating),ye(n.pages),ye(n.dateUploaded),ye(n.dateFavorited),ye(n.favcat),ye(n.favcatTitle),ye(n.favnote),ye(n.thumbnail),ye(Q_(n.tags))].join(","));return t.join(`\r
`)}function $o(e,t,n){const r=new Blob([t],{type:n}),o=URL.createObjectURL(r),a=document.createElement("a");a.href=o,a.download=e,a.style.display="none",document.body.appendChild(a);try{a.click()}finally{a.remove(),window.setTimeout(()=>URL.revokeObjectURL(o),1e3)}}const Eo=10,ef=1500,tf=15e3;function nf(){try{const e=window,t=e.AudioContext??e.webkitAudioContext;if(!t)return null;const n=new t,r=n.createOscillator(),o=n.createGain();return o.gain.value=0,r.connect(o),o.connect(n.destination),r.start(),n.state==="suspended"&&n.resume().catch(()=>{}),{stop:()=>{try{r.stop()}catch{}try{r.disconnect(),o.disconnect()}catch{}n.close().catch(()=>{})}}}catch{return null}}function Fs(e,t){return e<=0||t.aborted?Promise.resolve():new Promise(n=>{const r=window.setTimeout(()=>{t.removeEventListener("abort",o),n()},e),o=()=>{window.clearTimeout(r),t.removeEventListener("abort",o),n()};t.addEventListener("abort",o,{once:!0})})}function Us(e,t,n){let r=0;for(const o of n)t.has(o.gid)||(t.add(o.gid),e.push(o),r+=1);return r}async function rf(e,t,n,r,o){let a=new Error("Request failed");for(let i=1;i<=Eo;i+=1){if(r.aborted)throw new Error("Aborted");if(je())throw new Tt(jt());try{const s=await Ee({method:"GET",url:e,priority:3,timeout:25e3});if(s.status>=200&&s.status<300)return{text:s.text,finalUrl:s.finalUrl||e};a=new Error(`HTTP ${s.status}`)}catch(s){if(s instanceof Tt)throw s;a=s instanceof Error?s:new Error("Request failed")}if(r.aborted)throw new Error("Aborted");if(i<Eo){const s=Math.min(tf,ef*i);o({phase:"retrying",page:t,itemsCount:n,addedOnPage:0,currentUrl:e,message:`Retry ${i}/${Eo} after ${a.message} (waiting ${Math.round(s/1e3)}s)`}),await Fs(s,r)}}throw a}async function of(e){const{startUrl:t,delayMs:n,hideTable:r,signal:o,onProgress:a,onItems:i}=e,s=[],u=new Set,c=new Set([t]);let d=location.origin;try{d=new URL(t).origin}catch{}let _=null,f="";r&&(_=document.querySelector("table.itg, div.itg.gld"),_&&(f=_.style.display,_.style.display="none"));const h=nf();try{let m=zs(document,to()),x=1;const v=qs(document,m,d),g=Us(s,u,v);if(i?.(s),a({phase:"running",page:x,itemsCount:s.length,addedOnPage:g,currentUrl:t,message:`Page ${x}: parsed ${g} items (total ${s.length})`}),o.aborted)return a({phase:"stopped",page:x,itemsCount:s.length,addedOnPage:0,currentUrl:t,message:`Stopped at page ${x} (${s.length} items)`}),s;let T=Bs(document,t);for(;T&&!o.aborted&&!(c.has(T)||(c.add(T),await Fs(n+Math.floor(Math.random()*400),o),o.aborted));){const P=x+1;let A;try{A=await rf(T,P,s.length,o,a)}catch(B){if(o.aborted)break;const H=B instanceof Error?B.message:"Request failed";return a({phase:"error",page:P,itemsCount:s.length,addedOnPage:0,currentUrl:T,message:`Failed on page ${P}: ${H}`}),s}if(o.aborted)break;const I=At(A.text);m.size===0&&(m=zs(I,to()));const R=qs(I,m,d),N=Us(s,u,R);if(x=P,i?.(s),a({phase:"running",page:x,itemsCount:s.length,addedOnPage:N,currentUrl:A.finalUrl,message:`Page ${x}: parsed ${N} items (total ${s.length})`}),R.length===0)break;T=Bs(I,A.finalUrl)}return o.aborted?a({phase:"stopped",page:x,itemsCount:s.length,addedOnPage:0,currentUrl:T??t,message:`Stopped at page ${x} (${s.length} items)`}):a({phase:"done",page:x,itemsCount:s.length,addedOnPage:0,currentUrl:t,message:`Completed ${x} pages (${s.length} items)`}),s}finally{h?.stop(),_&&(_.style.display=f)}}const af="ehx-fav-export",sf=/[?&](page|prev|next|jump)=/i,lf=`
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
`;let ut=null,Be=null,tn=null;function To(){tn!==null&&(window.clearTimeout(tn),tn=null)}function Ao(e){const t=be(),n=new Date().toISOString().slice(0,19).replace(/[:T]/g,"-");return`${t}-favorites-${n}.${e}`}function cf(){const e=new Date,t=String(e.getHours()).padStart(2,"0"),n=String(e.getMinutes()).padStart(2,"0"),r=String(e.getSeconds()).padStart(2,"0");return`${t}:${n}:${r}`}function js(){if(To(),Be&&(Be.abort(),Be=null),ut){const e=ut;ut=null,e.isOpen()&&e.close()}}function No(){if(ut&&ut.isOpen())return;_t({mode:"adopted"}),we(af,lf);let e=[],t=!0,n=!1;const o=sf.test(location.search)?Oa({variant:"warning",title:l("fav.warnOffset")}):null,a=O({label:l("fav.start"),variant:"default",size:"sm"}),i=sc({className:"ehx-favexp-select",ariaLabel:l("fav.delay"),value:"2000",options:[{value:"1500",label:"1500 ms"},{value:"2000",label:"2000 ms"},{value:"3000",label:"3000 ms"},{value:"5000",label:"5000 ms"}]}),s=pe({id:"ehx-favexp-hide-table",checked:!1,ariaLabel:l("fav.hideTable")}),u=p("label",{className:"ehx-favexp-switch-label"},[s,p("span",{textContent:l("fav.hideTable")})]),c=Dc({value:0,max:100,ariaLabel:l("fav.title")}),d=p("span",{textContent:l("fav.idle")}),_=p("span",{textContent:`0 ${l("fav.pages")} / 0 ${l("fav.items")}`}),f=p("div",{className:"ehx-favexp-log"});f.setAttribute("role","log"),f.setAttribute("aria-live","polite");const h=ft({rows:10,readOnly:!0,resize:"vertical",className:"ehx-favexp-preview",placeholder:l("fav.idle"),ariaLabel:l("fav.title")}),m=O({label:l("fav.toggleTitles"),variant:"outline",size:"sm",disabled:!0}),x=O({label:l("common.copy"),variant:"secondary",size:"sm",disabled:!0}),v=O({label:l("fav.downloadTxt"),variant:"default",size:"sm",disabled:!0}),g=O({label:l("fav.downloadJson"),variant:"default",size:"sm",disabled:!0}),T=O({label:l("fav.downloadCsv"),variant:"default",size:"sm",disabled:!0});function P(M){const Q=p("div",{className:"ehx-favexp-log-line",textContent:`[${cf()}] ${M}`});f.appendChild(Q),f.scrollTop=f.scrollHeight}function A(){const M=e.length>0;h.value=M?Co(e,t):"",m.disabled=!M,x.disabled=!M,v.disabled=!M,g.disabled=!M,T.disabled=!M}function I(M){n=M,i.disabled=M,s.disabled=M,a.textContent="",a.appendChild(p("span",{textContent:l(M?"fav.stop":"fav.start")})),a.className=M?"ehx-ui-btn ehx-ui-btn--destructive ehx-ui-btn--size-sm":"ehx-ui-btn ehx-ui-btn--default ehx-ui-btn--size-sm"}function R(M){_.textContent=`${M.page} ${l("fav.pages")} / ${M.itemsCount} ${l("fav.items")}`,P(M.message),M.phase==="running"||M.phase==="retrying"?(d.textContent=`${l("fav.running")}...`,St(c,null)):M.phase==="done"?(d.textContent=l("fav.done"),St(c,M.itemsCount>0?100:0),M.itemsCount===0&&P(l("fav.noHits"))):M.phase==="stopped"?(d.textContent=l("fav.stopped"),St(c,0)):M.phase==="error"&&(d.textContent=M.message,St(c,0))}function N(){if(n)return;e=[],f.textContent="",A();const M=new AbortController;Be=M,I(!0),St(c,null);const Q=Number.parseInt(i.value,10),oe=Number.isFinite(Q)?Q:1500,F=_n(s);of({startUrl:location.href,delayMs:oe,hideTable:F,signal:M.signal,onProgress:R,onItems:V=>{e=V.slice(),A()}}).finally(()=>{Be===M&&(Be=null),I(!1)})}function B(){Be&&Be.abort()}a.addEventListener("click",()=>{n?B():N()}),m.addEventListener("click",()=>{t=!t,A()}),x.addEventListener("click",()=>{if(e.length===0)return;pt(Co(e,t))&&(K({title:l("common.copied"),duration:2e3}),To(),x.textContent="",x.appendChild(p("span",{textContent:l("common.copied")})),tn=window.setTimeout(()=>{tn=null,x.textContent="",x.appendChild(p("span",{textContent:l("common.copy")}))},1500))}),v.addEventListener("click",()=>{e.length!==0&&$o(Ao("txt"),Co(e,t),"text/plain;charset=utf-8")}),g.addEventListener("click",()=>{e.length!==0&&$o(Ao("json"),J_(e,be()),"application/json;charset=utf-8")}),T.addEventListener("click",()=>{e.length!==0&&$o(Ao("csv"),Z_(e),"text/csv;charset=utf-8")});const H=p("div",{className:"ehx-favexp-stack"},[o,p("div",{className:"ehx-favexp-controls"},[a,p("div",{className:"ehx-favexp-field"},[p("span",{textContent:l("fav.delay")}),i]),u]),c,p("div",{className:"ehx-favexp-status"},[d,_]),f,h]),Y=p("div",{className:"ehx-favexp-footer"},[m,p("div",{className:"ehx-favexp-footer-spacer"}),x,v,g,T]),U=zt({title:l("fav.title"),size:"lg",content:H,footer:[Y],onClose:()=>{To(),Be&&(Be.abort(),Be=null),ut===U&&(ut=null)}});ut=U,U.open()}function df(e){const t=document.querySelector("#nb");if(t){const r=p("a",{href:"#",textContent:l("fav.exportBtn"),onClick:a=>{a.preventDefault(),No()}});r.setAttribute("role","button");const o=p("div",{dataset:{ehxFavExport:"1"}},[r]);t.appendChild(o),e.onCleanup(()=>{o.remove()});return}const n=document.querySelector(".ido > .nosel");if(n){_t({mode:"adopted"});const r=O({label:l("fav.exportBtn"),size:"sm",variant:"outline",onClick:()=>No()}),o=Ht([r],{theme:"dark"});o.dataset.ehxFavExport="1",o.style.display="inline-flex",o.style.margin="4px",n.appendChild(o),e.onCleanup(()=>{o.remove()})}}const uf=[D_,Kd,Jp,E_,wu,mp,{id:"favorites.export",name:()=>l("mod.favorites.export.name"),description:()=>l("mod.favorites.export.desc"),sites:["exhentai","ehentai"],pages:["favorites"],defaultEnabled:!0,mount(e){df(e),e.onCleanup(()=>{js()})},unmount(){js()},menuCommands(){return[{id:"favorites.export.open",label:()=>l("fav.exportBtn"),action:No}]}}];function pf(){nd(),ad(uf),sd(),Bt(()=>{Pr(),Hs()?.rerender()});const e=()=>{Wa(),Pr()};document.readyState==="loading"?document.addEventListener("DOMContentLoaded",e,{once:!0}):e()}pf()})();

  } catch (error) {
    console.error("[EHX] failed to start", error);
  }
})();
