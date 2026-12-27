// ==UserScript==
// @name         ExHentai Auth Guard
// @namespace    https://github.com/bropines/exhentai-auth-userscript
// @version      1.0.0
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
(function(){"use strict";function Po(){return typeof GM_cookie<"u"&&typeof GM_cookie.list=="function"&&typeof GM_cookie.set=="function"}function ks(e,t){try{return typeof GM_getValue!="function"?t:GM_getValue(e,t)}catch{return t}}function Ss(e,t){try{typeof GM_setValue=="function"&&GM_setValue(e,t)}catch{}}function ut(e){try{if(typeof GM_setClipboard=="function")return GM_setClipboard(e),!0}catch{}return!1}function Ln(e){return new Promise(t=>{if(!Po()||!GM_cookie){t(null);return}try{GM_cookie.list(e,(n,r)=>{if(r||!Array.isArray(n)){t(null);return}t(n)})}catch{t(null)}})}function Cs(e){return new Promise(t=>{if(!Po()||!GM_cookie){t(!1);return}try{GM_cookie.set(e,n=>t(!n))}catch{t(!1)}})}function Nt(e){return new Promise((t,n)=>{if(typeof GM_xmlhttpRequest!="function"){n(new Error("GM_xmlhttpRequest unavailable"));return}GM_xmlhttpRequest({withCredentials:!0,timeout:15e3,...e,onload:r=>t(r),onerror:()=>n(new Error("Network request failed")),ontimeout:()=>n(new Error("Request timed out"))})})}function $s(e,t){try{if(typeof GM_registerMenuCommand=="function")return GM_registerMenuCommand(e,t)}catch{}return null}function Es(e){if(e!==null)try{typeof GM_unregisterMenuCommand=="function"&&GM_unregisterMenuCommand(e)}catch{}}function Ts(e,t){console.warn(`[EHX:${e}] ${t}`)}function As(e,t,n){n!==void 0?console.error(`[EHX:${e}] ${t}`,n):console.error(`[EHX:${e}] ${t}`)}function me(e=location.hostname){const t=e.toLowerCase();return t==="exhentai.org"||t.endsWith(".exhentai.org")?"exhentai":t==="forums.e-hentai.org"?"forums":t==="e-hentai.org"||t.endsWith(".e-hentai.org")?"ehentai":"other"}const Ns=new Set(["/doujinshi","/manga","/artistcg","/gamecg","/western","/non-h","/imageset","/cosplay","/asianporn","/misc"]);function ko(e=location){const t=me(e.hostname),n=e.pathname;if(n.includes("/bounce_login.php"))return"bounceLogin";if(n.startsWith("/uconfig.php"))return"uconfig";if(n.startsWith("/mytags"))return"mytags";if(n.startsWith("/favorites.php"))return"favorites";if(n.startsWith("/torrents.php")||n.startsWith("/gallerytorrents.php"))return"torrents";if(n.startsWith("/toplist.php"))return"toplist";if(t==="forums")return/[?&]act=Login/i.test(e.search)?"forumLogin":"forum";if(t==="exhentai"||t==="ehentai"){if(/^\/g\/\d+\/[a-f0-9]+/i.test(n))return"galleryDetail";if(/^\/s\/[a-f0-9]+\/\d+-\d+/i.test(n))return"reader";if(/^\/mpv\/\d+\/[a-f0-9]+/i.test(n))return"mpv";if(n==="/"||n==="/watched"||n==="/popular"||Ns.has(n.toLowerCase())||n.startsWith("/tag/")||n.startsWith("/uploader/"))return"galleryList"}return"other"}function So(e=document){return e.querySelector("div.itg.gld")?"t":e.querySelector("table.itg.glte")?"e":e.querySelector("table.itg.gltc")?"l":e.querySelector("table.itg.gltm")?e.querySelector('.searchnav select option[selected], [onchange*="inline_set=dm_"] option:checked')?.value==="p"?"p":"m":null}function Co(e){return e==="galleryList"||e==="favorites"}function $o(e){try{const t=new URL(e);if(t.protocol!=="https:")return!1;const n=me(t.hostname);return n==="exhentai"||n==="ehentai"||n==="forums"}catch{return!1}}const Mn=new Set;function Qe(e,t){const n=ks(e,void 0);if(n==null)return t;if(typeof n=="string"&&typeof t!="string")try{return JSON.parse(n)}catch{return t}return n}function Ze(e,t){Ss(e,t===null||typeof t=="string"||typeof t=="number"||typeof t=="boolean"?t:JSON.stringify(t));for(const r of Mn)try{r(e,t)}catch{}}function Ls(e){return Mn.add(e),()=>Mn.delete(e)}function et(e,t,n){return Qe(`mod.${e}.${t}`,n)}function Oe(e,t,n){Ze(`mod.${e}.${t}`,n)}function Xt(e,t){const n=Qe(`mod.${e}.state`,{});return{...t,...n&&typeof n=="object"?n:{}}}function In(e,t,n){const r={...Xt(e,t),...n};return Ze(`mod.${e}.state`,r),r}const Ms={close:"Close",dismiss:"Dismiss",notifications:"Notifications",search:"Search",noResults:"Nothing found",colorShade:"Shade",colorHue:"Hue",colorPick:"Pick from the screen",preview:"Preview",viewer:"Image viewer",previous:"Previous image",next:"Next image",imageFailed:"The image did not load",expand:"Show labels",collapse:"Icons only",sections:"Sections"};let b="uik";const Jt={prefix:b,strings:{},icons:null,root:null,container:null,followFullscreen:!0,hostZIndex:2147483e3},Is=/^[a-z][a-z0-9]*$/;function Rs(e){if(e.prefix!==void 0){if(!Is.test(e.prefix))throw new Error(`pinus-ui-kit: bad prefix "${e.prefix}"`);b=e.prefix}Object.assign(Jt,e,{prefix:b,strings:{...Jt.strings,...e.strings??{}}})}function Lt(){return Jt}function Ae(e){return e==null?"":typeof e=="function"?e():e}function Mt(e){return Ae(Jt.strings[e]??Ms[e])}const Ds="__P__",Hs=e=>e.startsWith("--")?e:e.replace(/[A-Z]/g,t=>`-${t.toLowerCase()}`);function Eo(e,t,n){let r=`${n}${e} {
`;for(const[o,a]of Object.entries(t))r+=`${n}  ${Hs(o)}: ${a};
`;return`${r}${n}}
`}function ne(e){let t="";for(const[n,r]of Object.entries(e))if(n.startsWith("@media")||n.startsWith("@supports")||n.startsWith("@keyframes")||n.startsWith("@container")){t+=`${n} {
`;for(const[o,a]of Object.entries(r))t+=Eo(o,a,"  ");t+=`}
`}else t+=Eo(n,r,"");return t}function Rn(e,t){return e.split(Ds).join(t)}const zs=e=>/HTML$/.test(e);function To(e,t){for(const n of t)n==null||n===!1||n===""||e.appendChild(typeof n=="string"?document.createTextNode(n):n)}function p(e,t={},n=[]){const r=document.createElement(e);for(const[o,a]of Object.entries(t))if(a!==void 0){if(zs(o))throw new Error(`pinus-ui-kit: el() does not take ${o}`);if(o==="style"&&typeof a=="object"&&a!==null)Object.assign(r.style,a);else if(o==="dataset"&&typeof a=="object"&&a!==null)for(const[i,s]of Object.entries(a))r.dataset[i]=String(s);else o.startsWith("on")&&typeof a=="function"?r.addEventListener(o.slice(2).toLowerCase(),a):r[o]=a}return To(r,n),r}const Os="http://www.w3.org/2000/svg";function tt(e,t={},n=[]){const r=document.createElementNS(Os,e);for(const[o,a]of Object.entries(t))if(a!==void 0){if(o==="style")throw new Error("pinus-ui-kit: svgEl() does not take a style attribute");r.setAttribute(o,String(a))}return To(r,n),r}const Dn=e=>!!e&&e.nodeType===1,Q=e=>["path",{d:e}],qs={x:[Q("M18 6 6 18"),Q("m6 6 12 12")],check:[Q("M20 6 9 17l-5-5")],"chevron-down":[Q("m6 9 6 6 6-6")],"chevron-up":[Q("m18 15-6-6-6 6")],"chevron-left":[Q("m15 18-6-6 6-6")],"chevron-right":[Q("m9 18 6-6-6-6")],"chevrons-up-down":[Q("m7 15 5 5 5-5"),Q("m7 9 5-5 5 5")],search:[["circle",{cx:11,cy:11,r:8}],Q("m21 21-4.3-4.3")],"loader-circle":[Q("M21 12a9 9 0 1 1-6.219-8.56")],"circle-x":[["circle",{cx:12,cy:12,r:10}],Q("m15 9-6 6"),Q("m9 9 6 6")],"triangle-alert":[Q("m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3"),Q("M12 9v4"),Q("M12 17h.01")],info:[["circle",{cx:12,cy:12,r:10}],Q("M12 16v-4"),Q("M12 8h.01")],pipette:[Q("m2 22 1-1h3l9-9"),Q("M3 21v-3l9-9"),Q("m15 6 3.4-3.4a2.1 2.1 0 1 1 3 3L18 9l.4.4a2.1 2.1 0 1 1-3 3l-3.8-3.8a2.1 2.1 0 1 1 3-3l.4.4Z")],copy:[["rect",{width:14,height:14,x:8,y:8,rx:2,ry:2}],Q("M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2")],plus:[Q("M5 12h14"),Q("M12 5v14")],minus:[Q("M5 12h14")],eye:[Q("M2.062 12.348a1 1 0 0 1 0-.696 10.75 10.75 0 0 1 19.876 0 1 1 0 0 1 0 .696 10.75 10.75 0 0 1-19.876 0"),["circle",{cx:12,cy:12,r:3}]],menu:[Q("M4 12h16"),Q("M4 6h16"),Q("M4 18h16")],"panel-left":[["rect",{width:18,height:18,x:3,y:3,rx:2}],Q("M9 3v18")],image:[["rect",{width:18,height:18,x:3,y:3,rx:2,ry:2}],["circle",{cx:9,cy:9,r:2}],Q("m21 15-3.086-3.086a2 2 0 0 0-2.828 0L6 21")]};function Bs(e,t){const n=qs[e];if(!n)return null;const r=tt("svg",{class:t,xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor","stroke-width":2,"stroke-linecap":"round","stroke-linejoin":"round","aria-hidden":"true"});for(const[o,a]of n)r.appendChild(tt(o,a));return r}function Fs(e,t){for(const n of t.split(/\s+/))n&&e.classList.add(n)}function fe(e,t){const n=[`${b}-ui-icon`,t].filter(Boolean).join(" "),r=Lt().icons?.(e,n);return r?(Fs(r,n),r):Bs(e,n)??tt("svg",{class:n,viewBox:"0 0 24 24","aria-hidden":"true"})}function X(e,t,n){return{id:e,order:t,css:n}}const Hn=new Map,zn=new Map,On=new Set;let Us=1e4;function Ao(){On.forEach(e=>e.update())}function ae(...e){let t=!1;for(const n of e)Hn.has(n.id)||(Hn.set(n.id,n),t=!0);t&&Ao()}function js(e,t){const n=zn.get(e);n?.css!==t&&(zn.set(e,{id:e,order:n?.order??Us++,css:t}),Ao())}function No(){const e=[...Hn.values()].sort((n,r)=>n.order-r.order).map(n=>n.css),t=[...zn.values()].sort((n,r)=>n.order-r.order).map(n=>n.css);return Rn([...e,...t].join(`
`),b)}function Lo(e){return On.add(e),e.update(),()=>On.delete(e)}function le(...e){return e.filter(Boolean).join(" ")}let Ws=0;function qn(e="ui"){return`${e}-${++Ws}`}function Bn(e){const t=typeof e=="function"?e():e;return Array.isArray(t)?t:[t]}function Ks(e){return Bn(e).filter(t=>!!t)}function Mo(){let e=document.activeElement;for(;e?.shadowRoot?.activeElement;)e=e.shadowRoot.activeElement;return e}function Gs(){return typeof window.matchMedia=="function"&&window.matchMedia("(prefers-reduced-motion: reduce)").matches}function Vs(e){const t=[];let n=0,r=0;for(let o=0;o<e.length;o++){const a=e[o];a==="("?n++:a===")"?n--:a===","&&n===0&&(t.push(e.slice(r,o).trim()),r=o+1)}return t.push(e.slice(r).trim()),t}function Ys(e,t=b){const n=`.${t}-ui-`,r=Rn(":is(.__P__-scope, .__P__-scope *)",t);return e.replace(/([^{};]+)\{/g,(o,a)=>{const i=/^(\s*)([\s\S]*?)(\s*)$/.exec(a),s=i?.[1]??"",c=i?.[2]??"",u=i?.[3]??"";if(!c||c.startsWith("@")||!c.includes(n))return o;const d=Vs(c).map(_=>_.startsWith(n)?_.replace(/^\.[\w-]+/,f=>f+r):_);return`${s}${d.join(", ")}${u}{`})}const Be=(e,t,n=2)=>`url("data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="${t}" stroke-width="${n}" stroke-linecap="round" stroke-linejoin="round">${e}</svg>`)}")`,Fn='<path d="m6 9 6 6 6-6"/>',Un='<path d="M20 6 9 17l-5-5"/>',jn='<path d="M5 12h14"/>',Io="Inter, ui-sans-serif, system-ui, -apple-system, 'Segoe UI', Roboto, 'Helvetica Neue', Arial, 'Noto Sans', sans-serif",Qt={"--__P__-background":"#09090b","--__P__-foreground":"#fafafa","--__P__-card":"#09090b","--__P__-card-foreground":"#fafafa","--__P__-popover":"#09090b","--__P__-popover-foreground":"#fafafa","--__P__-primary":"#fafafa","--__P__-primary-foreground":"#18181b","--__P__-secondary":"#27272a","--__P__-secondary-foreground":"#fafafa","--__P__-muted":"#27272a","--__P__-muted-foreground":"#a1a1aa","--__P__-accent":"#27272a","--__P__-accent-foreground":"#fafafa","--__P__-destructive":"#7f1d1d","--__P__-destructive-foreground":"#fafafa","--__P__-danger":"#f87171","--__P__-success":"#22c55e","--__P__-warning":"#f59e0b","--__P__-border":"#27272a","--__P__-input":"#27272a","--__P__-ring":"#d4d4d8","--__P__-overlay":"rgba(0, 0, 0, 0.8)","--__P__-shadow":"0 10px 15px -3px rgba(0,0,0,0.4), 0 4px 6px -4px rgba(0,0,0,0.4)","--__P__-chevron":Be(Fn,"#a1a1aa"),"--__P__-check":Be(Un,"#18181b",3),"--__P__-dash":Be(jn,"#18181b",3),colorScheme:"dark"},Wn={"--__P__-background":"#ffffff","--__P__-foreground":"#09090b","--__P__-card":"#ffffff","--__P__-card-foreground":"#09090b","--__P__-popover":"#ffffff","--__P__-popover-foreground":"#09090b","--__P__-primary":"#18181b","--__P__-primary-foreground":"#fafafa","--__P__-secondary":"#f4f4f5","--__P__-secondary-foreground":"#18181b","--__P__-muted":"#f4f4f5","--__P__-muted-foreground":"#71717a","--__P__-accent":"#f4f4f5","--__P__-accent-foreground":"#18181b","--__P__-destructive":"#ef4444","--__P__-destructive-foreground":"#fafafa","--__P__-danger":"#dc2626","--__P__-success":"#16a34a","--__P__-warning":"#d97706","--__P__-border":"#e4e4e7","--__P__-input":"#e4e4e7","--__P__-ring":"#18181b","--__P__-overlay":"rgba(0, 0, 0, 0.5)","--__P__-shadow":"0 10px 15px -3px rgba(0,0,0,0.1), 0 4px 6px -4px rgba(0,0,0,0.1)","--__P__-chevron":Be(Fn,"#71717a"),"--__P__-check":Be(Un,"#fafafa",3),"--__P__-dash":Be(jn,"#fafafa",3),colorScheme:"light"},Ro=(e,t)=>{const n={};for(const[r,o]of Object.entries(e))r.startsWith("--")&&(n[Rn(r,t)]=o);return n};function Xs(e,t=b){return Ro(e==="light"?Wn:Qt,t)}const Js=Io;function Qs(e,t,n=b){return Ro({"--__P__-chevron":Be(Fn,t),"--__P__-check":Be(Un,e,3),"--__P__-dash":Be(jn,e,3)},n)}const Zs=X("token",10,ne({":host, .__P__-scope, .__P__-tokens":{...Qt,"--__P__-radius":"8px","--__P__-font":Io},':host([data-theme="light"]), :is(.__P__-scope, .__P__-tokens):is([data-theme="light"], .__P__-theme-light)':Wn,':is(.__P__-scope, .__P__-tokens):is([data-theme="dark"], .__P__-theme-dark)':Qt})),el=X("theme-extra",15,ne({':host([data-theme="dark"])':Qt,"@media (prefers-color-scheme: light)":{':host([data-theme="system"]), :is(.__P__-scope, .__P__-tokens)[data-theme="system"]':Wn}})),ce=e=>`:host ${e}, .__P__-scope ${e}`,Do=`${ce("*")}, ${ce("*::before")}, ${ce("*::after")}`,tl=X("base",20,ne({":host":{all:"initial"},":host, .__P__-scope":{fontFamily:"var(--__P__-font)",fontSize:"14px",fontWeight:400,lineHeight:1.5,letterSpacing:"normal",textAlign:"left",textTransform:"none",color:"var(--__P__-foreground)",WebkitFontSmoothing:"antialiased",MozOsxFontSmoothing:"grayscale"},[Do]:{boxSizing:"border-box",borderWidth:0,borderStyle:"solid",borderColor:"var(--__P__-border)"},[ce("*")]:{scrollbarWidth:"thin",scrollbarColor:"var(--__P__-border) transparent"},[ce("*::-webkit-scrollbar")]:{width:"10px",height:"10px"},[ce("*::-webkit-scrollbar-track")]:{background:"transparent"},[ce("*::-webkit-scrollbar-button")]:{display:"none"},[ce("*::-webkit-scrollbar-thumb")]:{background:"var(--__P__-border)",borderRadius:"9999px",border:"3px solid transparent",backgroundClip:"padding-box"},[ce("*::-webkit-scrollbar-thumb:hover")]:{backgroundColor:"var(--__P__-muted-foreground)"},[ce(":where(button, input, select, textarea)")]:{font:"inherit",color:"inherit",letterSpacing:"inherit",textTransform:"none",textShadow:"none",boxShadow:"none",margin:0,padding:0,background:"transparent",minWidth:0,minHeight:0,maxWidth:"none",float:"none"},[ce(":where(button)")]:{cursor:"pointer",lineHeight:"inherit"},[ce(":where(h1, h2, h3, h4, h5, h6, p, ul, ol, figure)")]:{margin:0,padding:0,font:"inherit"},[ce(":where(a)")]:{color:"inherit",textDecoration:"inherit"},[ce(":focus-visible")]:{outline:"2px solid var(--__P__-ring)",outlineOffset:"2px"},[ce(":focus:not(:focus-visible)")]:{outline:"none"},[ce("svg.__P__-ui-icon")]:{display:"inline-block",width:"16px",height:"16px",flexShrink:0,fill:"none",stroke:"currentColor",pointerEvents:"none"},[ce(".__P__-ui-spin")]:{animation:"__P__-ui-spin 1s linear infinite"},[ce(".__P__-ui-sr-only")]:{position:"absolute",width:"1px",height:"1px",padding:0,margin:"-1px",overflow:"hidden",clip:"rect(0, 0, 0, 0)",whiteSpace:"nowrap"},[ce(".__P__-ui-muted")]:{color:"var(--__P__-muted-foreground)"},[ce(".__P__-ui-stack")]:{display:"flex",flexDirection:"column",gap:"16px"},[ce(".__P__-ui-row")]:{display:"flex",alignItems:"center",flexWrap:"wrap",gap:"8px"},"@keyframes __P__-ui-spin":{to:{transform:"rotate(360deg)"}},"@keyframes __P__-ui-fade-in":{from:{opacity:0},to:{opacity:1}},"@keyframes __P__-ui-pop-in":{from:{opacity:0,transform:"scale(0.96)"},to:{opacity:1,transform:"scale(1)"}},"@keyframes __P__-ui-slide-up":{from:{opacity:0,transform:"translateY(16px)"},to:{opacity:1,transform:"translateY(0)"}},"@media (prefers-reduced-motion: reduce)":{[Do]:{animationDuration:"0.01ms !important",transitionDuration:"0.01ms !important"}}})),Ho=[X("viewport",0,`:host, :root { --__P__-vh: 1vh; }
@supports (height: 1dvh) {
  :host, :root { --__P__-vh: 1dvh; }
}
`),Zs,el,tl],Kn=(e,t)=>`color-mix(in srgb, var(${e}) ${t}%, transparent)`,zo=X("button",100,ne({".__P__-ui-btn":{display:"inline-flex",alignItems:"center",justifyContent:"center",gap:"8px",height:"36px",padding:"0 16px",borderRadius:"calc(var(--__P__-radius) - 2px)",border:"1px solid transparent",fontSize:"14px",fontWeight:500,lineHeight:1,whiteSpace:"nowrap",textDecoration:"none",userSelect:"none",cursor:"pointer",transition:"background-color 0.15s, color 0.15s, border-color 0.15s, opacity 0.15s"},'.__P__-ui-btn:disabled, .__P__-ui-btn[aria-disabled="true"]':{opacity:.5,pointerEvents:"none"},".__P__-ui-btn[data-loading]":{opacity:.7},".__P__-ui-btn--default":{background:"var(--__P__-primary)",color:"var(--__P__-primary-foreground)",boxShadow:"0 1px 2px rgba(0,0,0,0.1)"},".__P__-ui-btn--default:hover":{background:Kn("--__P__-primary",90)},".__P__-ui-btn--secondary":{background:"var(--__P__-secondary)",color:"var(--__P__-secondary-foreground)"},".__P__-ui-btn--secondary:hover":{background:Kn("--__P__-secondary",80)},".__P__-ui-btn--outline":{background:"var(--__P__-background)",color:"var(--__P__-foreground)",borderColor:"var(--__P__-input)",boxShadow:"0 1px 2px rgba(0,0,0,0.05)"},".__P__-ui-btn--outline:hover, .__P__-ui-btn--ghost:hover":{background:"var(--__P__-accent)",color:"var(--__P__-accent-foreground)"},".__P__-ui-btn--ghost":{background:"transparent",color:"var(--__P__-foreground)"},".__P__-ui-btn--destructive":{background:"var(--__P__-destructive)",color:"var(--__P__-destructive-foreground)"},".__P__-ui-btn--destructive:hover":{background:Kn("--__P__-destructive",90)},".__P__-ui-btn--link":{background:"transparent",color:"var(--__P__-primary)",textUnderlineOffset:"4px",padding:"0 4px"},".__P__-ui-btn--link:hover":{textDecoration:"underline"},".__P__-ui-btn--size-sm":{height:"32px",padding:"0 12px",fontSize:"13px",gap:"6px"},".__P__-ui-btn--size-lg":{height:"40px",padding:"0 32px"},".__P__-ui-btn--size-icon":{width:"36px",padding:0},".__P__-ui-btn__spinner + .__P__-ui-icon":{display:"none"}})),Gn={display:"flex",width:"100%",height:"36px",padding:"4px 12px",border:"1px solid var(--__P__-input)",borderRadius:"calc(var(--__P__-radius) - 2px)",background:"transparent",color:"var(--__P__-foreground)",fontSize:"14px",lineHeight:"20px",boxShadow:"0 1px 2px rgba(0,0,0,0.05)",outline:"none",transition:"border-color 0.15s, box-shadow 0.15s"},Vn=e=>({[`${e}::placeholder`]:{color:"var(--__P__-muted-foreground)",opacity:1},[`${e}:focus-visible`]:{outline:"none",borderColor:"var(--__P__-ring)",boxShadow:"0 0 0 1px var(--__P__-ring)"},[`${e}:disabled`]:{cursor:"not-allowed",opacity:.5},[`${e}[aria-invalid="true"]`]:{borderColor:"var(--__P__-danger)"},[`${e}[aria-invalid="true"]:focus-visible`]:{boxShadow:"0 0 0 1px var(--__P__-danger)"}}),Yn=X("input",110,ne({".__P__-ui-input":Gn,...Vn(".__P__-ui-input"),'.__P__-ui-input[type="file"]':{padding:"6px 12px",fontSize:"13px"},".__P__-ui-input::file-selector-button":{border:0,background:"transparent",color:"var(--__P__-foreground)",fontWeight:500,marginRight:"8px"}})),nl=X("textarea",120,ne({".__P__-ui-textarea":{...Gn,height:"auto",minHeight:"60px",padding:"8px 12px",resize:"vertical",fontFamily:"inherit"},...Vn(".__P__-ui-textarea")})),rl=X("select",130,ne({".__P__-ui-select":{...Gn,appearance:"none",WebkitAppearance:"none",paddingRight:"32px",backgroundImage:"var(--__P__-chevron)",backgroundRepeat:"no-repeat",backgroundPosition:"right 10px center",backgroundSize:"16px",cursor:"pointer",textOverflow:"ellipsis",whiteSpace:"nowrap",overflow:"hidden",minWidth:0},...Vn(".__P__-ui-select"),".__P__-ui-select option":{background:"var(--__P__-popover)",color:"var(--__P__-popover-foreground)"},"@supports (appearance: base-select)":{".__P__-ui-select, .__P__-ui-select::picker(select)":{appearance:"base-select"},".__P__-ui-select":{display:"flex",alignItems:"center"},".__P__-ui-select selectedcontent, .__P__-ui-select > button":{display:"block",minWidth:0,overflow:"hidden",textOverflow:"ellipsis",whiteSpace:"nowrap"},".__P__-ui-select::picker-icon":{display:"none"},".__P__-ui-select::picker(select)":{marginBlock:"4px",padding:"4px",border:"1px solid var(--__P__-border)",borderRadius:"var(--__P__-radius)",background:"var(--__P__-popover)",color:"var(--__P__-popover-foreground)",boxShadow:"var(--__P__-shadow)",maxHeight:"min(320px, calc(60 * var(--__P__-vh, 1vh)))",overflowY:"auto",scrollbarWidth:"thin"},".__P__-ui-select option":{display:"flex",alignItems:"center",gap:"8px",minHeight:"32px",padding:"6px 8px",borderRadius:"calc(var(--__P__-radius) - 2px)",background:"transparent",fontSize:"14px",cursor:"pointer"},".__P__-ui-select option:is(:hover, :focus-visible)":{background:"var(--__P__-accent)",color:"var(--__P__-accent-foreground)",outline:"none"},".__P__-ui-select option:checked":{fontWeight:500},".__P__-ui-select option::checkmark":{order:1,marginLeft:"auto",color:"var(--__P__-primary)"},".__P__-ui-select option:disabled":{opacity:.5,cursor:"default"}}})),ol=X("switch",150,ne({".__P__-ui-switch":{display:"inline-flex",alignItems:"center",flexShrink:0,width:"36px",height:"20px",border:"2px solid transparent",borderRadius:"9999px",background:"var(--__P__-input)",boxShadow:"0 1px 2px rgba(0,0,0,0.05)",cursor:"pointer",transition:"background-color 0.15s"},'.__P__-ui-switch[aria-checked="true"]':{background:"var(--__P__-primary)"},".__P__-ui-switch:disabled":{cursor:"not-allowed",opacity:.5},".__P__-ui-switch__thumb":{display:"block",width:"16px",height:"16px",borderRadius:"9999px",background:"var(--__P__-background)",boxShadow:"0 1px 3px rgba(0,0,0,0.3)",pointerEvents:"none",transition:"transform 0.15s"},'.__P__-ui-switch[aria-checked="true"] .__P__-ui-switch__thumb':{transform:"translateX(16px)"}})),Oo=X("field",170,ne({".__P__-ui-label":{display:"inline-block",fontSize:"14px",fontWeight:500,lineHeight:1,color:"var(--__P__-foreground)",cursor:"default"},".__P__-ui-label[for]":{cursor:"pointer"},".__P__-ui-label__required":{color:"var(--__P__-danger)"},".__P__-ui-field":{display:"flex",flexDirection:"column",gap:"8px"},".__P__-ui-field--horizontal":{flexDirection:"row",alignItems:"flex-start",gap:"12px"},".__P__-ui-field--horizontal > .__P__-ui-checkbox":{marginTop:"1px"},".__P__-ui-field__text":{display:"flex",flexDirection:"column",gap:"6px",minWidth:0,paddingTop:"1px"},".__P__-ui-field__description":{fontSize:"13px",lineHeight:1.4,color:"var(--__P__-muted-foreground)"},".__P__-ui-field__error":{fontSize:"13px",fontWeight:500,lineHeight:1.4,color:"var(--__P__-danger)"},".__P__-ui-field__error[hidden]":{display:"none"}})),qo=X("card",180,ne({".__P__-ui-card":{display:"flex",flexDirection:"column",border:"1px solid var(--__P__-border)",borderRadius:"calc(var(--__P__-radius) + 4px)",background:"var(--__P__-card)",color:"var(--__P__-card-foreground)",boxShadow:"0 1px 3px rgba(0,0,0,0.1)"},".__P__-ui-card__header":{display:"flex",alignItems:"flex-start",justifyContent:"space-between",gap:"12px",padding:"24px"},".__P__-ui-card__heading":{display:"flex",flexDirection:"column",gap:"6px",minWidth:0},".__P__-ui-card__title":{fontSize:"16px",fontWeight:600,lineHeight:1.2,letterSpacing:"-0.01em"},".__P__-ui-card__description":{fontSize:"14px",color:"var(--__P__-muted-foreground)"},".__P__-ui-card__content":{padding:"0 24px 24px"},".__P__-ui-card__footer":{display:"flex",alignItems:"center",gap:"8px",padding:"0 24px 24px"},".__P__-ui-card > .__P__-ui-card__content:first-child":{paddingTop:"24px"}})),Bo=e=>({background:`color-mix(in srgb, var(${e}) 15%, transparent)`,color:`var(${e})`,borderColor:`color-mix(in srgb, var(${e}) 30%, transparent)`}),al=X("badge",190,ne({".__P__-ui-badge":{display:"inline-flex",alignItems:"center",gap:"4px",padding:"2px 10px",border:"1px solid transparent",borderRadius:"calc(var(--__P__-radius) - 2px)",fontSize:"12px",fontWeight:600,lineHeight:"16px",whiteSpace:"nowrap"},".__P__-ui-badge svg.__P__-ui-icon":{width:"12px",height:"12px"},".__P__-ui-badge--default":{background:"var(--__P__-primary)",color:"var(--__P__-primary-foreground)"},".__P__-ui-badge--secondary":{background:"var(--__P__-secondary)",color:"var(--__P__-secondary-foreground)"},".__P__-ui-badge--outline":{borderColor:"var(--__P__-border)",color:"var(--__P__-foreground)"},".__P__-ui-badge--destructive":{background:"var(--__P__-destructive)",color:"var(--__P__-destructive-foreground)"},".__P__-ui-badge--success":Bo("--__P__-success"),".__P__-ui-badge--warning":Bo("--__P__-warning")})),il=X("tabs",210,ne({".__P__-ui-tabs":{display:"flex",flexDirection:"column",gap:"8px"},".__P__-ui-tabs__list":{display:"inline-flex",alignItems:"center",alignSelf:"flex-start",maxWidth:"100%",overflowX:"auto",height:"36px",padding:"4px",borderRadius:"var(--__P__-radius)",background:"var(--__P__-muted)",color:"var(--__P__-muted-foreground)"},".__P__-ui-tabs__trigger":{display:"inline-flex",alignItems:"center",justifyContent:"center",height:"100%",padding:"0 12px",borderRadius:"calc(var(--__P__-radius) - 2px)",fontSize:"14px",fontWeight:500,whiteSpace:"nowrap",transition:"background-color 0.15s, color 0.15s"},".__P__-ui-tabs__trigger:hover":{color:"var(--__P__-foreground)"},'.__P__-ui-tabs__trigger[aria-selected="true"]':{background:"var(--__P__-background)",color:"var(--__P__-foreground)",boxShadow:"0 1px 3px rgba(0,0,0,0.2)"},".__P__-ui-tabs__trigger:disabled":{opacity:.5,pointerEvents:"none"},".__P__-ui-tabs__panel":{outline:"none"},".__P__-ui-tabs__panel:focus-visible":{outline:"2px solid var(--__P__-ring)",outlineOffset:"2px"},".__P__-ui-tabs__panel[hidden]":{display:"none"}})),Xn={overlay:100,modal:110,toast:200},sl=X("dialog",220,ne({".__P__-ui-overlay":{position:"fixed",inset:0,zIndex:Xn.overlay,background:"var(--__P__-overlay)",animation:"__P__-ui-fade-in 0.15s ease-out"},".__P__-ui-dialog":{position:"fixed",inset:0,zIndex:Xn.modal,display:"flex",flexDirection:"column",gap:"16px",width:"calc(100% - 32px)",height:"fit-content",maxHeight:"calc(calc(100 * var(--__P__-vh, 1vh)) - 32px)",margin:"auto",padding:"24px",border:"1px solid var(--__P__-border)",borderRadius:"var(--__P__-radius)",background:"var(--__P__-background)",color:"var(--__P__-foreground)",boxShadow:"var(--__P__-shadow)",outline:"none",animation:"__P__-ui-pop-in 0.15s ease-out"},".__P__-ui-dialog--sm":{maxWidth:"400px"},".__P__-ui-dialog--md":{maxWidth:"512px"},".__P__-ui-dialog--lg":{maxWidth:"720px"},".__P__-ui-dialog--xl":{maxWidth:"960px"},".__P__-ui-dialog__header":{display:"flex",flexDirection:"column",gap:"6px",paddingRight:"24px"},".__P__-ui-dialog__title":{fontSize:"18px",fontWeight:600,lineHeight:1.2,letterSpacing:"-0.01em"},".__P__-ui-dialog__description":{fontSize:"14px",color:"var(--__P__-muted-foreground)"},".__P__-ui-dialog__body":{flex:"1 1 auto",minHeight:0,overflowY:"auto",margin:"0 -4px",padding:"0 4px"},".__P__-ui-dialog__footer":{display:"flex",flexWrap:"wrap",justifyContent:"flex-end",gap:"8px"},".__P__-ui-dialog__footer[hidden]":{display:"none"},".__P__-ui-dialog__close":{position:"absolute",top:"16px",right:"16px",display:"inline-flex",padding:"2px",borderRadius:"4px",color:"var(--__P__-foreground)",opacity:.7,transition:"opacity 0.15s"},".__P__-ui-dialog__close:hover":{opacity:1},"@media (max-width: 640px)":{".__P__-ui-dialog__footer":{flexDirection:"column-reverse",alignItems:"stretch"}}})),ll=X("toast",260,ne({".__P__-ui-toaster":{position:"fixed",right:"16px",bottom:"16px",zIndex:Xn.toast,display:"flex",flexDirection:"column",gap:"8px",width:"360px",maxWidth:"calc(100vw - 32px)",margin:0,padding:0,listStyle:"none",pointerEvents:"none"},".__P__-ui-toast":{position:"relative",display:"flex",alignItems:"flex-start",gap:"12px",padding:"14px 36px 14px 16px",border:"1px solid var(--__P__-border)",borderRadius:"var(--__P__-radius)",background:"var(--__P__-background)",color:"var(--__P__-foreground)",boxShadow:"var(--__P__-shadow)",pointerEvents:"auto",animation:"__P__-ui-slide-up 0.2s ease-out",transition:"opacity 0.15s, transform 0.15s"},'.__P__-ui-toast[data-state="closed"]':{opacity:0,transform:"translateX(16px)"},".__P__-ui-toast--destructive":{background:"var(--__P__-destructive)",color:"var(--__P__-destructive-foreground)",borderColor:"var(--__P__-destructive)"},".__P__-ui-toast__icon":{marginTop:"2px"},".__P__-ui-toast--success .__P__-ui-toast__icon":{color:"var(--__P__-success)"},".__P__-ui-toast--warning .__P__-ui-toast__icon":{color:"var(--__P__-warning)"},".__P__-ui-toast__text":{display:"flex",flexDirection:"column",gap:"2px",flex:1,minWidth:0},".__P__-ui-toast__title":{fontSize:"14px",fontWeight:600},".__P__-ui-toast__description":{fontSize:"13px",opacity:.85,overflowWrap:"anywhere"},".__P__-ui-toast__close":{position:"absolute",top:"8px",right:"8px",display:"inline-flex",padding:"2px",borderRadius:"4px",opacity:.6},".__P__-ui-toast__close:hover":{opacity:1},".__P__-ui-toast__close svg.__P__-ui-icon":{width:"14px",height:"14px"},"@media (max-width: 640px)":{".__P__-ui-toaster":{left:"16px",right:"16px",width:"auto"}}})),cl=X("progress",270,ne({".__P__-ui-progress":{position:"relative",width:"100%",height:"8px",overflow:"hidden",borderRadius:"9999px",background:"color-mix(in srgb, var(--__P__-primary) 20%, transparent)"},".__P__-ui-progress__indicator":{width:"100%",height:"100%",background:"var(--__P__-primary)",transition:"transform 0.3s ease"},'.__P__-ui-progress[data-state="indeterminate"] .__P__-ui-progress__indicator':{width:"40%",animation:"__P__-ui-progress-slide 1.2s ease-in-out infinite"},"@keyframes __P__-ui-progress-slide":{from:{transform:"translateX(-100%)"},to:{transform:"translateX(250%)"}}})),dl=X("emptyState",300,ne({".__P__-ui-empty":{display:"flex",flexDirection:"column",alignItems:"center",justifyContent:"center",gap:"8px",padding:"32px 24px",border:"1px dashed var(--__P__-border)",borderRadius:"var(--__P__-radius)",textAlign:"center"},".__P__-ui-empty__icon":{display:"flex",alignItems:"center",justifyContent:"center",width:"48px",height:"48px",marginBottom:"8px",borderRadius:"9999px",background:"var(--__P__-muted)",color:"var(--__P__-muted-foreground)"},".__P__-ui-empty__icon svg.__P__-ui-icon":{width:"24px",height:"24px"},".__P__-ui-empty__title":{fontSize:"16px",fontWeight:600},".__P__-ui-empty__description":{maxWidth:"360px",fontSize:"14px",color:"var(--__P__-muted-foreground)"},".__P__-ui-empty__action":{marginTop:"8px"}}));function Fo(e){return e.nodeType===9}function Uo(e){return Fo(e)?e:e.ownerDocument}function ul(e){if(!Array.isArray(e.adoptedStyleSheets))return null;const t=Uo(e).defaultView?.CSSStyleSheet;for(const n of[t,typeof CSSStyleSheet>"u"?void 0:CSSStyleSheet])if(n)try{const r=new n;if(typeof r.replaceSync=="function")return r}catch{}return null}function pl(e,t,n){try{t.replaceSync(n);const r=e;return r.adoptedStyleSheets.includes(t)||(r.adoptedStyleSheets=[t,...r.adoptedStyleSheets]),!0}catch{return!1}}function _l(e){return Fo(e)?e.head??e.documentElement:e}function jo(e,t,n="adopted",r){let o=null,a=null,i="none",s=!1;const c=d=>{const _=Uo(e);return a||(a=_.createElement("style"),a.id=t,r?.(a)),a.textContent!==d&&(a.textContent=d),a.isConnected||_l(e).prepend(a),!0},u=d=>(o||(o=ul(e)),!!o&&pl(e,o,d));return{get via(){return i},write(d){if(n==="style-first"&&!s){c(d);const _=a?.sheet;if(d.trim()&&(!_||_.cssRules.length===0)&&u(d)){s=!0,a?.remove(),i="adopted";return}i="style";return}if(u(d)){i="adopted";return}c(d),i="style"}}}const fl=(e,t=0,n=1)=>Math.min(n,Math.max(t,e));function Wo(e){const t=/^#?([0-9a-f]{3,8})$/i.exec(e.trim());if(!t||!t[1])return null;let n=t[1];if((n.length===3||n.length===4)&&(n=[...n].map(o=>o+o).join("")),n.length!==6&&n.length!==8)return null;const r=o=>parseInt(n.slice(o,o+2),16);return{r:r(0),g:r(2),b:r(4),a:n.length===8?r(6)/255:1}}function Jn(e){const t=e.trim().toLowerCase();if(t==="white")return{r:255,g:255,b:255,a:1};if(t==="black")return{r:0,g:0,b:0,a:1};if(t.startsWith("#"))return Wo(t);const n=/^rgba?\(\s*([\d.]+)(%?)\s*[,\s]\s*([\d.]+)(%?)\s*[,\s]\s*([\d.]+)(%?)\s*(?:[,/]\s*([\d.]+%?))?\s*\)$/.exec(t);if(!n)return null;const r=(i,s)=>Math.round(s?parseFloat(i??"0")*255/100:parseFloat(i??"0")),o=n[7];let a=o?o.endsWith("%")?parseFloat(o)/100:parseFloat(o):1;return Number.isFinite(a)||(a=1),{r:r(n[1],n[2]),g:r(n[3],n[4]),b:r(n[5],n[6]),a}}function Ko({r:e,g:t,b:n}){const r=o=>{const a=o/255;return a<=.03928?a/12.92:((a+.055)/1.055)**2.4};return .2126*r(e)+.7152*r(t)+.0722*r(n)}const Qn=e=>Math.round(fl(e,0,255)).toString(16).padStart(2,"0");function Zn(e,t,n){const r=Jn(e)??{r:0,g:0,b:0},o=Jn(t)??{r:0,g:0,b:0};return`#${Qn(r.r+(o.r-r.r)*n)}${Qn(r.g+(o.g-r.g)*n)}${Qn(r.b+(o.b-r.b)*n)}`}function hl(e){const t=Jn(e);return t&&Ko(t)>.4?"#111111":"#ffffff"}const gl=[{id:"dark",label:"Dark",bg:"#111113",surface:"#1b1b1f",text:"#e6e6ea",accent:"#3ea6ff"},{id:"midnight",label:"Midnight (OLED black)",bg:"#000000",surface:"#0d0d0f",text:"#e4e4e7",accent:"#4cc2ff"},{id:"dim",label:"Dim blue",bg:"#15202b",surface:"#1c2a38",text:"#e1e8ed",accent:"#1d9bf0"},{id:"nord",label:"Nord",bg:"#2e3440",surface:"#3b4252",text:"#eceff4",accent:"#88c0d0"},{id:"dusk",label:"Dusk (violet)",bg:"#17141f",surface:"#221d2d",text:"#ece6f5",accent:"#c084fc"},{id:"forest",label:"Forest",bg:"#0f1712",surface:"#17221b",text:"#e3efe6",accent:"#4ade80"},{id:"rose",label:"Rose",bg:"#1a1215",surface:"#251a1e",text:"#f3e6ea",accent:"#fb7185"},{id:"coffee",label:"Coffee",bg:"#1c1714",surface:"#27201b",text:"#efe5da",accent:"#f0a35e"},{id:"sepia",label:"Sepia (light)",bg:"#efe6d6",surface:"#faf5eb",text:"#3d3326",accent:"#b5651d"},{id:"paper",label:"Soft light",bg:"#e9ecf0",surface:"#f6f7f9",text:"#1f2328",accent:"#0a7fd0"}],er={blue:"#3b82f6",cyan:"#06b6d4",violet:"#8b5cf6"};function Go(e){const t=Wo(e.bg);return t?Ko(t)<.3:!0}function Vo(){return`${b}-root`}let Ne=null,tr=null;const ml=new Map,Yo=new WeakSet;let Xo=!1;function bl(){return["all: initial","display: block","position: fixed","top: 0","left: 0","width: 0","height: 0","overflow: visible",`z-index: ${Lt().hostZIndex}`,`font: 400 14px/1.5 var(--${b}-font, system-ui, sans-serif)`,`color: var(--${b}-foreground, #fafafa)`].map(t=>`${t} !important`).join("; ")}function xl(){const e=document.createElement("div");return e.id=Vo(),e.style.cssText=bl(),e}const vl=new Set(["VIDEO","IMG","CANVAS","IFRAME","EMBED","OBJECT","AUDIO"]);function yl(){const e=document,t=e.fullscreenElement??e.webkitFullscreenElement??null;return t&&!vl.has(t.tagName)?t:null}function wl(){const e=Lt();if(e.followFullscreen){const t=yl();if(t)return t}return e.container?.()??document.documentElement}let nr=!1;function Zt(){if(!Ne)return;const e=wl();if(!e){if(!nr){nr=!0;const t=new MutationObserver(()=>{document.documentElement&&(t.disconnect(),nr=!1,Zt())});t.observe(document,{childList:!0})}return}Ne.parentNode!==e&&e.appendChild(Ne)}function en(){const e=window.visualViewport,t=Jo();if(!t||!e)return;const r=typeof e.scale=="number"&&Math.abs(e.scale-1)>.01?0:Math.max(0,Math.round(window.innerHeight-e.height-e.offsetTop));t.style.setProperty(`--${b}-kb`,`${r}px`)}function Jo(){const e=Lt().root;return e?e().host:Ne}function Qo(){Xo||(Xo=!0,document.addEventListener("fullscreenchange",Zt),document.addEventListener("webkitfullscreenchange",Zt),window.visualViewport?.addEventListener("resize",en),window.visualViewport?.addEventListener("scroll",en))}function Zo(e){if(ae(...Ho),Yo.has(e))return e;Yo.add(e);const t=jo(e,`${b}-kit-shadow-styles`);return Lo({update:()=>t.write(No())}),e}function Se(){const e=Lt().root;if(e){const r=Zo(e());return Qo(),en(),r}const t=document.getElementById(Vo());t&&t!==Ne&&t.shadowRoot?Ne=t:t&&t!==Ne&&t.remove(),Ne||(Ne=xl()),Zt(),Qo();const n=Ne.shadowRoot??Ne.attachShadow({mode:"open"});return Zo(n),ea(),en(),n}function Pl(){return Se().host}function ea(){const e=Jo();e&&(tr?e.dataset.theme=tr:delete e.dataset.theme,delete e.dataset.accent,ml.forEach((t,n)=>e.dataset[n]=t))}function ve(e,t){return js(e,t),Se()}function rr(e){return Se().appendChild(e),e}function kl(e){tr=e,Se(),ea()}let ta=!1;function pt(e={}){if(!ta){ta=!0,ae(...Ho);const t=jo(document,`${b}-kit-styles`,e.mode??"style-first",e.onStyleElement);Lo({update:()=>t.write(Ys(No()))})}return Se()}function It(e=[],t={}){const n=p(t.tag??"div",{className:le(`${b}-scope`,t.className)},e);return t.theme&&(n.dataset.theme=t.theme),n}const Sl=["a[href]","button:not([disabled])",'input:not([disabled]):not([type="hidden"])',"select:not([disabled])","textarea:not([disabled])",'[tabindex]:not([tabindex="-1"])'].join(",");function na(e){return Array.from(e.querySelectorAll(Sl)).filter(t=>t.getClientRects().length>0&&!t.closest("[inert]"))}function Cl(e,t={}){const n=Mo(),r=o=>{if(o.key!=="Tab")return;const a=na(e);if(!a.length){o.preventDefault(),e.focus();return}const i=a[0],s=a[a.length-1],c=Mo(),u=!!c&&e.contains(c);o.shiftKey&&(c===i||!u)?(o.preventDefault(),s?.focus()):!o.shiftKey&&(c===s||!u)&&(o.preventDefault(),i?.focus())};return e.addEventListener("keydown",r),e.hasAttribute("tabindex")||(e.tabIndex=-1),requestAnimationFrame(()=>{(t.initialFocus??na(e)[0]??e).focus({preventScroll:!0})}),()=>{e.removeEventListener("keydown",r),t.restoreFocus!==!1&&n?.isConnected&&n.focus({preventScroll:!0})}}const mt=[];let tn=!1;function ra(){return mt[mt.length-1]}function oa(e){const t=ra();!t||e.key!=="Escape"||t.escape===!1||e.defaultPrevented||(e.stopPropagation(),e.preventDefault(),t.onDismiss("escape"))}function nn(e){const t=ra();if(!t||t.outside===!1||(t.outsideEvent??"pointerdown")!==e.type)return;const n=e.composedPath(),r=[t.element,...t.ignore??[]].some(a=>a&&n.includes(a)),o=n.some(a=>Dn(a)&&a.hasAttribute(`data-${b}-dismiss-ignore`));!r&&!o&&t.onDismiss("outside")}function $l(e,t){const n={element:e,...t};return mt.push(n),tn||(document.addEventListener("keydown",oa,!0),document.addEventListener("pointerdown",nn,!0),document.addEventListener("click",nn,!0),tn=!0),()=>{const r=mt.indexOf(n);r>=0&&mt.splice(r,1),!mt.length&&tn&&(document.removeEventListener("keydown",oa,!0),document.removeEventListener("pointerdown",nn,!0),document.removeEventListener("click",nn,!0),tn=!1)}}let or=0,aa="";function ia(e){const t=document.documentElement;e&&or++===0?(aa=t.style.overflow,t.style.overflow="hidden"):!e&&or>0&&--or===0&&(t.style.overflow=aa)}function El(e,t={}){const n=p("div",{className:`${b}-ui-overlay`});n.setAttribute("aria-hidden","true"),n.addEventListener("click",s=>{s.target===n&&t.closeOnOverlay!==!1&&a()});let r=[],o=!1;const a=()=>{o&&(o=!1,r.forEach(s=>s()),r=[],n.remove(),e.remove(),ia(!1),t.onClose?.())};return{open:()=>{o||(o=!0,rr(n),rr(e),ia(!0),r.push(Cl(e,t.initialFocus?{initialFocus:t.initialFocus}:{}),$l(e,{escape:t.closeOnEscape!==!1,outside:!1,onDismiss:a})),t.onOpen?.())},close:a,isOpen:()=>o}}const Tl=new WeakMap;function sa(e,t){Tl.set(e,t)}const Al=new Set,Nl=new Set;function Ll(){Al.forEach(e=>e.redraw()),Nl.forEach(e=>e())}const ar=":host, .__P__-scope, .__P__-tokens",rn=e=>`:host([data-motion="${e}"]), .__P__-scope[data-motion="${e}"]`,Ml="linear(0, 0.04, 0.139, 0.271, 0.417, 0.561, 0.693, 0.807, 0.9, 0.971, 1.023, 1.056, 1.076, 1.083, 1.082, 1.075, 1.065, 1.053, 1.041, 1.029, 1.019, 1.011, 1.004, 0.999, 1)",la="cubic-bezier(0.34, 1.56, 0.64, 1)",ir="cubic-bezier(0.22, 1, 0.36, 1)",k={spring:`var(--__P__-ease-spring, ${la})`,out:`var(--__P__-ease-out, ${ir})`,in:"var(--__P__-ease-in, cubic-bezier(0.4, 0, 1, 1))",fast:"var(--__P__-dur-fast, 140ms)",dur:"var(--__P__-dur, 240ms)",slow:"var(--__P__-dur-slow, 420ms)",k:"var(--__P__-motion, 1)"},ca={"--__P__-dur-fast":"0s","--__P__-dur":"0s","--__P__-dur-slow":"0s","--__P__-motion":0},nt=X("motion-tokens",19,ne({[ar]:{"--__P__-ease-spring":la,"--__P__-ease-out":ir,"--__P__-ease-in":"cubic-bezier(0.4, 0, 1, 1)","--__P__-dur-fast":"140ms","--__P__-dur":"240ms","--__P__-dur-slow":"420ms","--__P__-motion":1},"@supports (transition-timing-function: linear(0, 1))":{[ar]:{"--__P__-ease-spring":Ml}},[rn("subtle")]:{"--__P__-ease-spring":ir,"--__P__-motion":.4},[rn("off")]:ca,"@media (prefers-reduced-motion: reduce)":{[`${ar}, ${rn("full")}, ${rn("subtle")}`]:ca},"@keyframes __P__-ui-m-pop-in":{from:{opacity:0,transform:"translate(calc(var(--__P__-m-dx, 0px) * var(--__P__-motion, 1)), calc(var(--__P__-m-dy, 0px) * var(--__P__-motion, 1))) scale(calc(1 - 0.1 * var(--__P__-motion, 1)))"}},"@keyframes __P__-ui-m-pop-out":{to:{opacity:0,transform:"scale(calc(1 - 0.05 * var(--__P__-motion, 1)))"}},"@keyframes __P__-ui-m-fade-in":{from:{opacity:0}},"@keyframes __P__-ui-m-fade-out":{to:{opacity:0}},"@keyframes __P__-ui-m-draw":{to:{strokeDashoffset:0}}})),da=':not(:disabled):not([aria-disabled="true"])',Il=X("button-motion",105,ne({".__P__-ui-btn":{transition:`background-color 0.15s, color 0.15s, border-color 0.15s, opacity 0.15s, box-shadow ${k.fast}, transform ${k.dur} ${k.spring}`,WebkitTapHighlightColor:"transparent"},"@media (hover: hover)":{[`.__P__-ui-btn${da}:not(.__P__-ui-btn--link):hover`]:{transform:`translateY(calc(-1px * ${k.k}))`}},[`.__P__-ui-btn${da}:active`]:{transform:`scale(calc(1 - 0.04 * ${k.k}))`,transitionDuration:`0.15s, 0.15s, 0.15s, 0.15s, ${k.fast}, 60ms`},".__P__-ui-btn > .__P__-ui-btn__spinner.__P__-ui-spin":{animation:`__P__-ui-spin 0.8s linear infinite, __P__-ui-m-pop-in ${k.dur} ${k.spring}`},".__P__-ui-btn > *":{transition:`opacity ${k.fast} ${k.out}, transform ${k.dur} ${k.spring}`},".__P__-ui-btn[data-success]":{position:"relative"},'.__P__-ui-btn[data-success="in"]':{background:"var(--__P__-success)",borderColor:"transparent",color:"#ffffff",opacity:1},'.__P__-ui-btn[data-success="in"] > :not(.__P__-ui-btn__check)':{opacity:0,transform:`scale(calc(1 - 0.4 * ${k.k}))`},".__P__-ui-btn > .__P__-ui-btn__check":{position:"absolute",inset:0,margin:"auto",animation:`__P__-ui-m-pop-in ${k.slow} ${k.spring}`},".__P__-ui-btn > .__P__-ui-btn__check path":{strokeDasharray:24,strokeDashoffset:24,animation:`__P__-ui-m-draw ${k.dur} ${k.out} calc(${k.fast} / 2) forwards`},'.__P__-ui-btn[data-success="out"] > .__P__-ui-btn__check':{animation:`__P__-ui-m-pop-out ${k.fast} ${k.in} forwards`}})),Rl=["full","subtle","off"];function Dl(){return"full"}function ua(e){if(Gs())return"off";let t=e??null;for(;t;){const n=t.closest("[data-motion]")?.getAttribute("data-motion");if(n&&Rl.includes(n))return n;const r=t.getRootNode();t=r.nodeType===11&&"host"in r?r.host:null}return Dl()}const pa=160,on=new WeakMap,_a=new WeakSet;function fa(e){e.dataset.state==="closed"&&delete e.dataset.state,e.inert=!1}function sr(e){const t=on.get(e);return t===void 0?!1:(clearTimeout(t),on.delete(e),fa(e),!0)}function Hl(e,t,n=pa){if(sr(e),!e.isConnected||ua(e)==="off"){t();return}e.dataset.state="closed",e.inert=!0,on.set(e,window.setTimeout(()=>{on.delete(e),fa(e),t()},n))}function ha(e,t=pa){_a.has(e)||(_a.add(e),e.remove=()=>Hl(e,()=>Element.prototype.remove.call(e),t))}function zl(e){let t=null;return ha(e),{options:n=>({...n,onOpen:()=>{const r=e.previousElementSibling;r?.classList.contains(`${b}-ui-overlay`)&&(t=r,ha(t)),n.onOpen?.()}}),open:n=>()=>{sr(e),t&&sr(t),n()}}}function z(e={}){ae(zo,nt,Il);const{variant:t="default",size:n="default"}=e,r=le(`${b}-ui-btn`,`${b}-ui-btn--${t}`,`${b}-ui-btn--size-${n}`,e.className);let o;if("href"in e&&e.href!==void 0){const a=p("a",{href:e.href,className:r});e.target&&(a.target=e.target),e.target==="_blank"&&(a.rel="noopener noreferrer"),e.download&&a.setAttribute("download",e.download===!0?"":e.download),e.disabled&&a.setAttribute("aria-disabled","true"),o=a}else{const a=e;o=p("button",{type:a.type??"button",className:r,disabled:!!a.disabled})}return e.id&&(o.id=e.id),e.title&&(o.title=e.title),e.ariaLabel&&o.setAttribute("aria-label",e.ariaLabel),e.onClick&&o.addEventListener("click",e.onClick),e.icon&&o.append(typeof e.icon=="string"?fe(e.icon):e.icon),e.label&&o.append(p("span",{textContent:e.label})),e.iconRight&&o.append(fe(e.iconRight)),o instanceof HTMLButtonElement&&e.loading&&Ol(o,!0),o}function Ol(e,t){e.querySelector(`:scope > .${b}-ui-btn__spinner`)||(e.dataset.wasDisabled=String(e.disabled),e.prepend(fe("loader-circle",`${b}-ui-spin ${b}-ui-btn__spinner`)),e.disabled=!0),e.toggleAttribute("data-loading",t),e.setAttribute("aria-busy",String(t))}function lr(e,t){t.id&&(e.id=t.id),t.name&&(e.name=t.name),t.value!==void 0&&(e.value=t.value),t.disabled&&(e.disabled=!0),t.required&&(e.required=!0),t.readOnly&&!(e instanceof HTMLSelectElement)&&(e.readOnly=!0),t.placeholder&&!(e instanceof HTMLSelectElement)&&(e.placeholder=t.placeholder),t.invalid&&e.setAttribute("aria-invalid","true"),t.ariaLabel&&e.setAttribute("aria-label",t.ariaLabel),t.key&&(e.dataset.key=t.key),t.onInput&&e.addEventListener("input",n=>t.onInput(e.value,n)),t.onChange&&e.addEventListener("change",n=>t.onChange(e.value,n))}function Fe(e={}){ae(Yn);const t=p("input",{type:e.type??"text",className:le(`${b}-ui-input`,e.className)});return e.min!==void 0&&(t.min=String(e.min)),e.max!==void 0&&(t.max=String(e.max)),e.step!==void 0&&(t.step=String(e.step)),e.autocomplete&&(t.autocomplete=e.autocomplete),lr(t,e),t}function _t(e={}){ae(Yn,nl);const t=p("textarea",{className:le(`${b}-ui-textarea`,e.className),rows:e.rows??3});return e.resize&&(t.style.resize=e.resize),lr(t,e),t}function ql(e){ae(Yn,rl);const t=p("select",{className:le(`${b}-ui-select`,e.className)},e.options.map(n=>{const r=typeof n=="string"?{value:n}:n;return p("option",{value:r.value,textContent:r.label??r.value,disabled:!!r.disabled})}));return lr(t,e),t}function ga(e,t){return{[e]:{position:"relative",isolation:"isolate"},[`${e}[data-pill]::before`]:{content:'""',position:"absolute",top:0,left:0,zIndex:-1,width:"var(--__P__-pill-w, 0px)",height:"var(--__P__-pill-h, 0px)",translate:"var(--__P__-pill-x, 0px) var(--__P__-pill-y, 0px)",borderRadius:"calc(var(--__P__-radius) - 2px)",background:"var(--__P__-background)",boxShadow:"0 1px 3px rgba(0,0,0,0.2)",pointerEvents:"none"},[`${e}[data-pill="on"]::before`]:{transition:`translate ${k.slow} ${k.spring}, width ${k.slow} ${k.spring}, height ${k.slow} ${k.spring}`},[`${e}[data-pill] ${t}`]:{background:"transparent",boxShadow:"none"}}}const ma=`scaleX(calc(1 + 0.25 * ${k.k}))`,Bl=X("switch-motion",155,ne({".__P__-ui-switch":{transition:`background-color ${k.dur} ${k.out}`,WebkitTapHighlightColor:"transparent"},".__P__-ui-switch__thumb":{transformOrigin:"left center",transition:`transform ${k.slow} ${k.spring}`},'.__P__-ui-switch[aria-checked="true"] .__P__-ui-switch__thumb':{transformOrigin:"right center"},".__P__-ui-switch:active:not(:disabled) .__P__-ui-switch__thumb":{transform:ma,transitionDuration:k.dur},'.__P__-ui-switch[aria-checked="true"]:active:not(:disabled) .__P__-ui-switch__thumb':{transform:`translateX(16px) ${ma}`}}));function de(e={}){ae(ol,nt,Bl);const t=p("button",{type:"button",className:le(`${b}-ui-switch`,e.className),disabled:!!e.disabled},[p("span",{className:`${b}-ui-switch__thumb`})]);return t.setAttribute("role","switch"),e.id&&(t.id=e.id),e.ariaLabel&&t.setAttribute("aria-label",e.ariaLabel),bt(t,!!e.checked),e.key&&(t.dataset.key=e.key),sa(t,{get:()=>String(an(t)),set:n=>bt(t,n==="true")}),t.addEventListener("click",()=>{bt(t,!an(t)),e.onChange?.(an(t))}),t}function an(e){return e.getAttribute("aria-checked")==="true"}function bt(e,t){e.setAttribute("aria-checked",String(t)),e.dataset.state=t?"checked":"unchecked"}function Fl(e){ae(Oo);const t=p("label",{className:le(`${b}-ui-label`,e.className)},[e.text]);return e.htmlFor&&(t.htmlFor=e.htmlFor),e.required&&t.append(p("span",{className:`${b}-ui-label__required`,textContent:" *"})),t}function Ul(e){return e.matches("input, select, textarea, button")?e:e.querySelector("input, select, textarea, button")??e}function xt(e){ae(Oo);const t=e.group?e.control:Ul(e.control);t.id||(t.id=qn(`${b}-ui-field`));const n=`${t.id}-desc`,r=`${t.id}-err`,o=e.label?Fl({text:e.label,htmlFor:e.group?void 0:t.id,required:e.required}):null;e.group?(t.setAttribute("role",t.getAttribute("role")||"group"),o&&(o.id=`${t.id}-label`,t.setAttribute("aria-labelledby",o.id))):o&&t.tagName==="BUTTON"&&(o.id=`${t.id}-label`,t.setAttribute("aria-labelledby",o.id));const a=e.description?p("p",{id:n,className:`${b}-ui-field__description`,textContent:e.description}):null,i=p("p",{id:r,className:`${b}-ui-field__error`});i.setAttribute("role","alert");const s=e.orientation==="horizontal",c=s?p("div",{className:`${b}-ui-field__text`},[o,a,i]):null,u=p("div",{className:le(`${b}-ui-field`,s&&`${b}-ui-field--horizontal`,e.className)},s?[e.control,c]:[o,e.control,a,i]);return u.dataset.control=t.id,jl(u,e.error??null),u}function jl(e,t){const n=e.dataset.control?e.querySelector(`#${CSS.escape(e.dataset.control)}`):null,r=e.querySelector(`.${b}-ui-field__error`);if(!n||!r)return;r.textContent=t??"",r.hidden=!t;const o=[e.querySelector(`.${b}-ui-field__description`)?.id,t?r.id:null].filter(Boolean);o.length?n.setAttribute("aria-describedby",o.join(" ")):n.removeAttribute("aria-describedby"),t?n.setAttribute("aria-invalid","true"):n.removeAttribute("aria-invalid")}const Rt=(e,t)=>(n=[],r={})=>(ae(qo),p(e,{className:le(`${b}-ui-card__${t}`,r.className)},typeof n=="string"?[n]:n)),Wl=Rt("div","header"),Kl=Rt("h3","title"),Gl=Rt("p","description"),Vl=Rt("div","content"),Yl=Rt("div","footer");function rt(e={}){ae(qo);const n=e.title||e.description||e.headerAction?Wl([p("div",{className:`${b}-ui-card__heading`},[e.title?Kl(e.title):null,e.description?Gl(e.description):null]),e.headerAction]):null;return p("div",{className:le(`${b}-ui-card`,e.className)},[n,e.content?Vl(e.content):null,e.footer?Yl(e.footer):null])}function Dt(e){ae(al);const t=p("span",{className:le(`${b}-ui-badge`,`${b}-ui-badge--${e.variant??"default"}`,e.className)},[e.icon?fe(e.icon,e.iconClassName):null,e.text]);return e.title&&(t.title=e.title),t}const Xl=X("tabs-motion",215,ne({...ga(".__P__-ui-tabs__list",'.__P__-ui-tabs__trigger[aria-selected="true"]'),".__P__-ui-tabs__trigger":{transition:`color 0.15s, transform ${k.dur} ${k.spring}`},".__P__-ui-tabs__trigger:active":{transform:`scale(calc(1 - 0.04 * ${k.k}))`},".__P__-ui-tabs__panel:not([hidden])":{animation:`__P__-ui-m-fade-in ${k.dur} ${k.out}`}}));function Jl(e,t){let n=0,r=0,o=e;for(;o&&o!==t;){n+=o.offsetLeft,r+=o.offsetTop;const a=o.offsetParent;a&&a!==t&&(n+=a.clientLeft,r+=a.clientTop),o=a}return[n,r]}function ba(e,t,n=[]){let r=null;const o=()=>{const i=t();if(!i){delete e.dataset.pill;return}if(!i.offsetWidth)return;const s=(d,_)=>e.style.setProperty(`--${b}-pill-${d}`,`${_}px`);e.dataset.pill==="on"&&i!==r&&(e.dataset.pillMove=e.dataset.pillMove==="a"?"b":"a"),r=i;const[c,u]=Jl(i,e);s("x",c),s("y",u),s("w",i.offsetWidth),s("h",i.offsetHeight),e.dataset.pill!=="on"&&(e.dataset.pill="still",e.offsetWidth,e.dataset.pill="on")};let a=null;return typeof ResizeObserver=="function"&&(a=new ResizeObserver(()=>o()),a.observe(e),n.forEach(i=>a?.observe(i))),Object.assign(o,{disconnect:()=>a?.disconnect()})}const Ql={box:e=>`.__P__-ui-seg--${e}`,item:".__P__-ui-seg__item",active:'[aria-checked="true"]'},Zl={box:e=>`.__P__-ui-tabs--${e} > .__P__-ui-tabs__list`,item:".__P__-ui-tabs__trigger",active:'[aria-selected="true"]'};function xa(e){const t=r=>`${e.box(r)} ${e.item}${e.active}`,n=r=>`${e.box(r)}[data-pill]::before`;return String.raw`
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
`}const va=e=>String.raw`
@keyframes ${e} {
  0% { scale: 1 1; }
  35% { scale: var(--__P__-pill-sx) var(--__P__-pill-sy); }
  100% { scale: 1 1; }
}`,ya=X("switch-looks",325,String.raw`
:is(.__P__-ui-seg, .__P__-ui-tabs__list, .__P__-ui-nav__list) {
  --__P__-pill-sx: calc(1 + 0.1 * ${k.k});
  --__P__-pill-sy: calc(1 - 0.12 * ${k.k});
}
:is(.__P__-ui-seg--vertical, .__P__-ui-nav__list) {
  --__P__-pill-sx: calc(1 - 0.05 * ${k.k});
  --__P__-pill-sy: calc(1 + 0.12 * ${k.k});
}
:is(.__P__-ui-seg, .__P__-ui-tabs__list, .__P__-ui-nav__list)[data-pill-move="a"]::before { animation: __P__-ui-pill-squash-a ${k.slow} ${k.out}; }
:is(.__P__-ui-seg, .__P__-ui-tabs__list, .__P__-ui-nav__list)[data-pill-move="b"]::before { animation: __P__-ui-pill-squash-b ${k.slow} ${k.out}; }
${va("__P__-ui-pill-squash-a")}
${va("__P__-ui-pill-squash-b")}

.__P__-ui-seg--vertical { flex-direction: column; align-items: stretch; height: auto; }
.__P__-ui-seg--vertical .__P__-ui-seg__item { justify-content: flex-start; min-height: 30px; height: auto; flex: 0 0 auto; }

/* The chosen item's icon pops once when it is picked */
:is(.__P__-ui-seg__item[aria-checked="true"], .__P__-ui-tabs__trigger[aria-selected="true"]) > .__P__-ui-icon { animation: __P__-ui-look-pop ${k.dur} ${k.spring}; }
@keyframes __P__-ui-look-pop { 40% { scale: calc(1 + 0.22 * ${k.k}); } }
.__P__-ui-tabs__trigger { gap: 6px; }
.__P__-ui-tabs__trigger > .__P__-ui-icon { width: 16px; height: 16px; flex-shrink: 0; }
${xa(Ql)}
${xa(Zl)}
`);function wa(e){ae(il,nt,Xl,ya);const t=qn(`${b}-ui-tabs`),n=p("div",{className:`${b}-ui-tabs__list`});n.setAttribute("role","tablist"),e.ariaLabel&&n.setAttribute("aria-label",e.ariaLabel);const r=p("div",{className:le(`${b}-ui-tabs`,e.variant&&e.variant!=="pill"&&`${b}-ui-tabs--${e.variant}`,e.className)},[n]),o=e.items.map((c,u)=>{const d=p("button",{type:"button",id:`${t}-tab-${u}`,className:`${b}-ui-tabs__trigger`,textContent:c.label,disabled:!!c.disabled});c.icon&&d.prepend(fe(c.icon));const _=p("div",{id:`${t}-panel-${u}`,className:`${b}-ui-tabs__panel`,tabIndex:0});return d.setAttribute("role","tab"),d.setAttribute("aria-controls",_.id),_.setAttribute("role","tabpanel"),_.setAttribute("aria-labelledby",d.id),n.append(d),r.append(_),{item:c,tab:d,panel:_,rendered:!1}}),a=(c,u=!1,d=!0)=>{for(const _ of o){const f=_.item.value===c;_.tab.setAttribute("aria-selected",String(f)),_.tab.tabIndex=f?0:-1,_.tab.dataset.state=f?"active":"inactive",_.panel.hidden=!f,f&&!_.rendered&&(_.panel.append(...Bn(_.item.content).filter(h=>!!h)),_.rendered=!0),f&&u&&_.tab.focus()}r.dataset.value=c,i(),d&&e.onChange?.(c)},i=ba(n,()=>o.find(c=>c.item.value===r.dataset.value)?.tab,o.map(c=>c.tab));o.forEach(({item:c,tab:u})=>u.addEventListener("click",()=>a(c.value))),n.addEventListener("keydown",c=>{const u=o.filter(h=>!h.item.disabled),d=u.findIndex(h=>h.tab===c.target);if(d<0)return;const _={ArrowRight:(d+1)%u.length,ArrowLeft:(d-1+u.length)%u.length,Home:0,End:u.length-1};if(!(c.key in _))return;c.preventDefault();const f=u[_[c.key]??0];f&&a(f.item.value,!0)});const s=e.value??e.items.find(c=>!c.disabled)?.value;return s!==void 0&&a(s,!1,!1),r}const ec=X("dialog-motion",225,ne({".__P__-ui-overlay":{animation:`__P__-ui-m-fade-in ${k.dur} ${k.out}`},'.__P__-ui-overlay[data-state="closed"]':{animation:`__P__-ui-m-fade-out ${k.fast} ${k.in} forwards`},".__P__-ui-dialog":{"--__P__-m-dy":"12px",animation:`__P__-ui-m-pop-in ${k.slow} ${k.spring}`},'.__P__-ui-dialog[data-state="closed"]':{animation:`__P__-ui-m-pop-out ${k.fast} ${k.in} forwards`,pointerEvents:"none"}}));function tc(e,t,n){const r=qn(`${b}-ui-dialog`);e.setAttribute("role","dialog"),e.setAttribute("aria-modal","true"),e.setAttribute("aria-labelledby",`${r}-title`);const o=t.description?p("p",{id:`${r}-desc`,className:`${b}-ui-dialog__description`,textContent:t.description}):null;o&&e.setAttribute("aria-describedby",o.id);const a=p("div",{className:`${b}-ui-dialog__body`},t.content?Bn(t.content):[]),i=p("div",{className:`${b}-ui-dialog__footer`},t.footer??[]);t.footer||(i.hidden=!0);const s=t.showClose===!1?null:p("button",{type:"button",className:`${b}-ui-dialog__close`,onClick:n},[fe("x")]);return s?.setAttribute("aria-label",Mt("close")),e.append(p("div",{className:`${b}-ui-dialog__header`},[p("h2",{id:`${r}-title`,className:`${b}-ui-dialog__title`,textContent:t.title}),o]),a,i,...s?[s]:[]),{body:a,footer:i}}function Ht(e){ae(sl,nt,ec);const t=p("div",{className:le(`${b}-ui-dialog`,`${b}-ui-dialog--${e.size??"md"}`,e.className)}),n=zl(t),r=El(t,n.options(e)),{body:o,footer:a}=tc(t,e,r.close);return{...r,open:n.open(r.open),element:t,body:o,footer:a}}const vt="var(--__P__-toast-i, 0)",cr="var(--__P__-toast-dx, 0px)",nc=`translateX(${cr}) translateY(calc(${vt} * -10px)) scale(calc(1 - ${vt} * 0.05))`,rc=`translateX(${cr}) translateY(calc(var(--__P__-toast-y, 0px) * -1))`,Pa=`translateX(calc(${cr} + var(--__P__-toast-out, 16px)))`,ka=".__P__-ui-toaster:is(:hover, :focus-within)",oc=X("toast-motion",265,ne({".__P__-ui-toaster":{display:"grid",alignItems:"end",gap:0},".__P__-ui-toast":{gridArea:"1 / 1",zIndex:`calc(100 - ${vt})`,transformOrigin:"bottom center",transform:nc,opacity:`clamp(0, calc(3 - ${vt}), 1)`,touchAction:"pan-y",animation:`__P__-ui-m-toast-in ${k.slow} ${k.spring}`,transition:`transform ${k.slow} ${k.spring}, opacity ${k.dur} ${k.out}`},".__P__-ui-toast::after":{content:'""',position:"absolute",left:0,right:0,top:"100%",height:"8px"},[`${ka} .__P__-ui-toast:not([data-state="closed"])`]:{transform:rc,opacity:1},'.__P__-ui-toaster .__P__-ui-toast[data-state="closed"]':{opacity:0,transform:`${Pa} translateY(calc(${vt} * -10px)) scale(calc(0.95 - ${vt} * 0.05))`,transition:`transform ${k.dur} ${k.in}, opacity ${k.fast} ${k.in}`},[`${ka} .__P__-ui-toast[data-state="closed"]`]:{transform:`${Pa} translateY(calc(var(--__P__-toast-y, 0px) * -1)) scale(0.95)`},".__P__-ui-toaster .__P__-ui-toast[data-swiping]":{transition:"none",animation:"none"},"@keyframes __P__-ui-m-toast-in":{from:{opacity:0,transform:`translateY(calc(100% * ${k.k})) scale(calc(1 - 0.1 * ${k.k}))`}}})),ac=4,ic={success:"check",destructive:"circle-x",warning:"triangle-alert",loading:"loader-circle"};let yt=null;function sc(){return yt?.isConnected?yt:(yt=p("ol",{className:`${b}-ui-toaster`}),yt.setAttribute("aria-label",Mt("notifications")),yt.setAttribute(`data-${b}-dismiss-ignore`,""),rr(yt))}function lc(e,t){const n=p("a",{href:e.href,target:"_blank",rel:"noopener noreferrer",className:`${b}-ui-btn ${b}-ui-btn--outline ${b}-ui-btn--size-sm`,textContent:e.label});return n.addEventListener("click",t),n}const cc=8;function dr(e){let t=0,n=0;for(const r of Array.from(e.children))r.dataset.state!=="closed"&&(r.style.setProperty(`--${b}-toast-i`,String(n++)),r.style.setProperty(`--${b}-toast-y`,`${t}px`),t+=r.offsetHeight+cc)}function dc(e,t){const n=`--${b}-toast-dx`;let r=0,o=0,a=0,i=null;e.addEventListener("pointerdown",c=>{c.pointerType==="mouse"||e.dataset.state==="closed"||c.target.closest("button, a")||(i=c.pointerId,r=c.clientX,o=c.timeStamp,a=0)}),e.addEventListener("pointermove",c=>{c.pointerId===i&&(a=c.clientX-r,!("swiping"in e.dataset)&&Math.abs(a)>6&&(e.dataset.swiping="",e.setPointerCapture?.(c.pointerId)),"swiping"in e.dataset&&e.style.setProperty(n,`${a}px`))});const s=c=>{if(c.pointerId!==i||(i=null,!("swiping"in e.dataset)))return;delete e.dataset.swiping;const u=Math.abs(a)/Math.max(1,c.timeStamp-o);c.type==="pointerup"&&(Math.abs(a)>80||Math.abs(a)>24&&u>.5)?(e.style.setProperty(`--${b}-toast-out`,a>0?"110%":"-110%"),t()):e.style.setProperty(n,"0px")};e.addEventListener("pointerup",s),e.addEventListener("pointercancel",s)}function K(e){ae(zo,ll,nt,oc);const t=sc(),n=p("li",{className:`${b}-ui-toast`});let r={...e},o=0,a=0,i=0;const s=()=>{clearTimeout(o),n.isConnected&&(n.dataset.state="closed",dr(t),setTimeout(()=>n.remove(),ua(n)==="off"?150:240))},c=d=>{clearTimeout(o),a=d,i=Date.now(),d>0&&(o=window.setTimeout(s,d))},u=()=>{const d=r.variant??"default";n.className=le(`${b}-ui-toast`,`${b}-ui-toast--${d}`,r.className),n.setAttribute("role",d==="destructive"?"alert":"status"),n.setAttribute("aria-live",d==="destructive"?"assertive":"polite");const _=ic[d],f=p("button",{type:"button",className:`${b}-ui-toast__close`,onClick:s},[fe("x")]);f.setAttribute("aria-label",Mt("dismiss")),n.replaceChildren(...[_?fe(_,le(`${b}-ui-toast__icon`,d==="loading"&&`${b}-ui-spin`)):null,p("div",{className:`${b}-ui-toast__text`},[p("div",{className:`${b}-ui-toast__title`,textContent:r.title}),r.description?p("div",{className:`${b}-ui-toast__description`,textContent:r.description}):null]),r.action?p("button",{type:"button",className:`${b}-ui-btn ${b}-ui-btn--outline ${b}-ui-btn--size-sm`,textContent:r.action.label,onClick:()=>{r.action.onClick(),s()}}):null,r.link?lc(r.link,s):null,f].filter(g=>!!g));const h=d==="loading"?0:d==="destructive"?6e3:4e3;c(r.duration??h)};return n.addEventListener("mouseenter",()=>{a&&(clearTimeout(o),a=Math.max(0,a-(Date.now()-i)))}),n.addEventListener("mouseleave",()=>a&&c(a)),dc(n,s),u(),t.prepend(n),Array.from(t.children).slice(ac).forEach(d=>d.remove()),dr(t),{element:n,dismiss:s,update:d=>{r={...r,...d},u(),dr(t)}}}const Ue=".__P__-ui-progress.__P__-ui-progress--circle",uc=X("progress-circle",277,String.raw`
${Ue} { display: inline-block; flex: none; width: var(--__P__-ui-ring-size, 40px); height: var(--__P__-ui-ring-size, 40px); overflow: visible; border-radius: 0; background: none; vertical-align: middle; }
${Ue} .__P__-ui-progress__ring { display: block; width: 100%; height: 100%; overflow: visible; rotate: -90deg; }
${Ue} :is(.__P__-ui-progress__track, .__P__-ui-progress__arc, .__P__-ui-progress__wave) { fill: none; stroke-width: 4px; }
${Ue} .__P__-ui-progress__track { stroke: color-mix(in srgb, var(--__P__-primary) 20%, transparent); }
${Ue} .__P__-ui-progress__arc { stroke: var(--__P__-primary); stroke-linecap: round; stroke-dasharray: var(--__P__-ui-arc, 0 100); transition: stroke-dasharray ${k.slow} ${k.out}, opacity ${k.fast} ${k.out}; }
${Ue}[aria-valuenow="0"] .__P__-ui-progress__arc { opacity: 0; }
${Ue} .__P__-ui-progress__wave { display: none; }
${Ue}[data-state="indeterminate"] .__P__-ui-progress__ring { animation: __P__-ui-ring-spin 1.4s linear infinite; }
${Ue}[data-state="indeterminate"] .__P__-ui-progress__arc { transition: none; animation: __P__-ui-ring-dash 1.4s ease-in-out infinite; }
@keyframes __P__-ui-ring-spin { from { rotate: -90deg; } to { rotate: 270deg; } }
@keyframes __P__-ui-ring-dash {
  0% { stroke-dasharray: 1 100; stroke-dashoffset: 0; }
  50% { stroke-dasharray: 65 100; stroke-dashoffset: -12; }
  100% { stroke-dasharray: 1 100; stroke-dashoffset: -99; }
}
`),pc=X("progress-motion",275,ne({".__P__-ui-progress__indicator":{transition:`transform ${k.slow} ${k.out}`}})),sn=20,Sa=8/(2*Math.PI*sn)*100;function _c(){const e=Math.round(2*Math.PI*sn/15),t=[];for(let n=0;n<=360;n+=2){const r=n*Math.PI/180,o=sn+1.6*Math.sin(e*r);t.push(`${(24+o*Math.cos(r)).toFixed(2)} ${(24+o*Math.sin(r)).toFixed(2)}`)}return`M${t.join("L")}`}function fc(){const e=t=>tt("circle",{class:`${b}-ui-progress__${t}`,cx:24,cy:24,r:sn,pathLength:100});return tt("svg",{class:`${b}-ui-progress__ring`,viewBox:"0 0 48 48","aria-hidden":"true",focusable:"false"},[e("track"),tt("path",{class:`${b}-ui-progress__wave`,d:_c(),pathLength:100}),e("arc")])}function hc(e={}){const t=e.shape==="circle";ae(cl,nt,pc),t&&ae(uc);const n=p("div",{className:le(`${b}-ui-progress`,t&&`${b}-ui-progress--circle`,e.className)},[t?fc():p("div",{className:`${b}-ui-progress__indicator`})]);return n.setAttribute("role","progressbar"),n.setAttribute("aria-valuemin","0"),n.setAttribute("aria-valuemax",String(e.max??100)),e.ariaLabel&&n.setAttribute("aria-label",e.ariaLabel),t&&e.size&&n.style.setProperty(`--${b}-ui-ring-size`,`${e.size}px`),wt(n,e.value??null),n}function wt(e,t){const n=Number(e.getAttribute("aria-valuemax"))||100,r=e.firstElementChild,o=e.classList.contains(`${b}-ui-progress--circle`);if(t===null){e.removeAttribute("aria-valuenow"),e.dataset.state="indeterminate",delete e.dataset.edge,r&&!o&&(r.style.transform="");return}const a=Math.max(0,Math.min(n,t));e.setAttribute("aria-valuenow",String(a)),e.dataset.state=a>=n?"complete":"loading";const i=a/n;if(i<=.1?e.dataset.edge="start":i>=.95?e.dataset.edge="end":delete e.dataset.edge,o){const s=i*100,c=Math.max(0,100-s-2*Sa);e.style.setProperty(`--${b}-ui-arc`,`${s.toFixed(2)} 100`),e.style.setProperty(`--${b}-ui-rest`,`${c.toFixed(2)} 100`),e.style.setProperty(`--${b}-ui-rest-offset`,`${(-(s+Sa)).toFixed(2)}`)}else r&&(r.style.transform=`translateX(-${100-i*100}%)`)}function gc(e){return ae(dl),p("div",{className:le(`${b}-ui-empty`,e.className)},[e.icon?p("div",{className:`${b}-ui-empty__icon`},[fe(e.icon)]):null,p("p",{className:`${b}-ui-empty__title`,textContent:e.title}),e.description?p("p",{className:`${b}-ui-empty__description`,textContent:e.description}):null,e.action?p("div",{className:`${b}-ui-empty__action`},[e.action]):null])}const mc=X("set-row",410,String.raw`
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
`),bc=X("swatches",420,String.raw`
.__P__-ui-sw { display: block; width: 100%; height: 100%; }
.__P__-ui-sw-dot { display: block; width: 18px; height: 18px; border-radius: 999px; box-shadow: 0 0 0 2px rgba(255,255,255,.18), 0 1px 3px rgba(0,0,0,.3); }
.__P__-ui-sw-dot--none { background: transparent; border: 1.5px dashed var(--__P__-muted-foreground); box-shadow: none; }
.__P__-ui-sw-text { font-size: 18px; line-height: 1; color: var(--__P__-muted-foreground); }
.__P__-ui-sw-corner { display: block; width: 26px; height: 26px; background: var(--__P__-primary); opacity: .85; }
.__P__-ui-sw-backdrop { display: grid; place-items: center; color: var(--__P__-t-text); }
.__P__-ui-sw-backdrop .__P__-ui-icon { width: 18px; height: 18px; opacity: .7; }
.__P__-ui-sw-font { font-size: 17px; line-height: 1; color: var(--__P__-foreground); }
`);function ue(e){ae(mc);const t=p("div",{className:`${b}-ui-set__example`});t.setAttribute("aria-live","polite");const n=p("div",{className:le(`${b}-ui-set`,e.stacked&&`${b}-ui-set--stack`,e.className)},[p("div",{className:`${b}-ui-set__label`},[Ae(e.label),e.badge?p("span",{className:`${b}-ui-set__badge`,textContent:Ae(e.badge)}):null]),p("div",{className:`${b}-ui-set__control`},[e.control,e.unit?p("span",{className:`${b}-ui-set__unit`,textContent:Ae(e.unit)}):null]),e.hint?p("div",{className:`${b}-ui-set__hint`,textContent:Ae(e.hint)}):null,t]);return xc(n,e.example??null),n}function xc(e,t){const n=e.querySelector(`:scope > .${b}-ui-set__example`);if(!n)return;const r=Ae(t);n.textContent=r,n.hidden=!r}function vc(e){ae(bc);const t=p("span",{className:`${b}-ui-sw`});return t.style.background=`linear-gradient(90deg, ${e.bg} 0 42%, ${e.surface} 42% 76%, ${e.accent} 76%)`,t}const yc=X("segmented",320,ne({...ga(".__P__-ui-seg",'.__P__-ui-seg__item[aria-checked="true"]'),".__P__-ui-seg":{position:"relative",isolation:"isolate",display:"inline-flex",alignItems:"center",gap:"2px",maxWidth:"100%",height:"36px",padding:"4px",borderRadius:"var(--__P__-radius)",background:"var(--__P__-muted)",color:"var(--__P__-muted-foreground)"},".__P__-ui-seg--full":{display:"flex",width:"100%"},".__P__-ui-seg--sm":{height:"32px",padding:"3px"},".__P__-ui-seg__item":{display:"inline-flex",alignItems:"center",justifyContent:"center",gap:"6px",flex:"1 0 auto",height:"100%",padding:"0 12px",borderRadius:"calc(var(--__P__-radius) - 2px)",fontSize:"14px",fontWeight:500,whiteSpace:"nowrap",WebkitTapHighlightColor:"transparent",transition:`color 0.15s, background-color 0.15s, box-shadow 0.15s, transform ${k.dur} ${k.spring}`},".__P__-ui-seg--sm .__P__-ui-seg__item":{padding:"0 10px",fontSize:"13px"},'.__P__-ui-seg__item:hover, .__P__-ui-seg__item[aria-checked="true"]':{color:"var(--__P__-foreground)"},'.__P__-ui-seg__item[aria-checked="true"]':{background:"var(--__P__-background)",boxShadow:"0 1px 3px rgba(0,0,0,0.2)"},".__P__-ui-seg__item:active:not(:disabled)":{transform:`scale(calc(1 - 0.05 * ${k.k}))`},".__P__-ui-seg__item:disabled":{opacity:.5,pointerEvents:"none"}})),wc=new WeakMap;function ln(e){ae(nt,yc,ya);const t=p("div",{className:le(`${b}-ui-seg`,e.size==="sm"&&`${b}-ui-seg--sm`,e.fullWidth&&`${b}-ui-seg--full`,e.variant&&e.variant!=="pill"&&`${b}-ui-seg--${e.variant}`,e.orientation==="vertical"&&`${b}-ui-seg--vertical`,e.className)});t.setAttribute("role","radiogroup"),e.ariaLabel&&t.setAttribute("aria-label",e.ariaLabel),e.orientation==="vertical"&&t.setAttribute("aria-orientation","vertical"),e.key&&(t.dataset.key=e.key);const n=e.options.map(s=>{const c=typeof s=="string"?{value:s,label:s}:s,u=c.label===void 0?"":Ae(c.label),d=p("button",{type:"button",className:`${b}-ui-seg__item`,disabled:!!(c.disabled||e.disabled)},[c.icon?fe(c.icon):null,u?p("span",{textContent:u}):null]);return d.setAttribute("role","radio"),d.dataset.value=c.value,c.ariaLabel&&d.setAttribute("aria-label",c.ariaLabel),d.addEventListener("click",()=>a(c.value,!0)),d});t.append(...n);const r=()=>n.find(s=>s.dataset.value===t.dataset.value),o=ba(t,r,n);function a(s,c,u=!1){const d=n.find(f=>f.dataset.value===s);if(!d)return;const _=t.dataset.value!==s;t.dataset.value=s;for(const f of n)f.setAttribute("aria-checked",String(f===d)),f.tabIndex=f===d?0:-1;u&&d.focus(),o(),c&&_&&e.onChange?.(s)}t.addEventListener("keydown",s=>{const c=n.filter(g=>!g.disabled),u=c.indexOf(s.target);if(u<0)return;const d=c.length-1,f={ArrowRight:u===d?0:u+1,ArrowDown:u===d?0:u+1,ArrowLeft:u===0?d:u-1,ArrowUp:u===0?d:u-1,Home:0,End:d}[s.key];if(f===void 0)return;s.preventDefault();const h=c[f];h?.dataset.value!==void 0&&a(h.dataset.value,!0,!0)});const i=e.value??n.find(s=>!s.disabled)?.dataset.value;return i!==void 0&&a(i,!1),!r()&&n[0]&&(n[0].tabIndex=0),wc.set(t,s=>a(s,!1)),sa(t,{get:()=>t.dataset.value??"",set:s=>a(s,!1)}),t}const Pt=".__P__-ui-copy__icons",Pc=X("copy-button",330,ne({[Pt]:{display:"inline-grid",placeItems:"center",flexShrink:0},[`${Pt} > svg`]:{gridArea:"1 / 1",transition:`opacity ${k.fast} ${k.out}, transform ${k.slow} ${k.spring}`},[`${Pt} > svg + svg`]:{opacity:0,transform:`scale(0.5) rotate(calc(-45deg * ${k.k}))`},[`.__P__-ui-copy[data-copied] ${Pt} > svg:first-child`]:{opacity:0,transform:`scale(0.5) rotate(calc(45deg * ${k.k}))`},[`.__P__-ui-copy[data-copied] ${Pt} > svg + svg`]:{opacity:1,transform:"none",color:"var(--__P__-success)"},[`.__P__-ui-copy[data-copied] ${Pt} > svg + svg path`]:{strokeDasharray:24,strokeDashoffset:24,animation:`__P__-ui-m-draw ${k.dur} ${k.out} calc(${k.fast} / 2) forwards`}})),Ca=new WeakMap;async function kc(e){const t=typeof navigator>"u"?void 0:navigator.clipboard;if(!t?.writeText)throw new Error("pinus-ui-kit: no clipboard API here; pass copyButton({ write })");await t.writeText(e)}function Sc(e,t,n,r){clearTimeout(Ca.get(e)),e.removeAttribute("data-copied"),e.offsetWidth,e.setAttribute("data-copied",""),t.textContent=n,Ca.set(e,window.setTimeout(()=>{e.removeAttribute("data-copied"),t.textContent=""},r))}function $a(e){ae(nt,Pc);const t=z({...e.label?{label:e.label}:{},variant:e.variant??"outline",size:e.size??(e.label?"default":"icon"),className:le(`${b}-ui-copy`,e.className)}),n=p("span",{className:`${b}-ui-copy__icons`},[fe("copy"),fe("check")]);n.setAttribute("aria-hidden","true");const r=p("span",{className:`${b}-ui-sr-only`});r.setAttribute("role","status"),t.prepend(n),t.append(r);const o=e.ariaLabel??e.label;return o&&t.setAttribute("aria-label",o),t.addEventListener("click",()=>{const a=typeof e.text=="function"?e.text():e.text;Promise.resolve().then(()=>(e.write??kc)(a)).then(()=>{Sc(t,r,e.copiedLabel??"Copied",e.duration??1500),e.onCopy?.(a)},i=>e.onError?.(i))}),t}const ur=e=>({background:`color-mix(in srgb, var(${e}) 10%, var(--__P__-card))`,borderColor:`color-mix(in srgb, var(${e}) 35%, transparent)`,color:`var(${e})`}),Cc=X("alert",385,ne({".__P__-ui-alert":{position:"relative",display:"flex",alignItems:"flex-start",gap:"12px",padding:"12px 16px",border:"1px solid var(--__P__-border)",borderRadius:"var(--__P__-radius)",background:"var(--__P__-card)",color:"var(--__P__-card-foreground)",fontSize:"14px",lineHeight:"20px"},".__P__-ui-alert svg.__P__-ui-alert__icon":{width:"16px",height:"16px",marginTop:"2px",flexShrink:0,color:"currentColor"},".__P__-ui-alert__body":{display:"flex",flexDirection:"column",gap:"2px",flex:1,minWidth:0},".__P__-ui-alert__title":{fontSize:"14px",fontWeight:600,lineHeight:"20px",letterSpacing:"-0.01em"},".__P__-ui-alert__description":{fontSize:"13px",lineHeight:"19px",color:"var(--__P__-muted-foreground)",overflowWrap:"anywhere"},".__P__-ui-alert__action":{display:"flex",alignItems:"center",gap:"8px",flexShrink:0,alignSelf:"center"},".__P__-ui-alert__close":{display:"inline-flex",alignItems:"center",justifyContent:"center",width:"24px",height:"24px",padding:0,margin:"-2px -6px -2px 0",border:"none",borderRadius:"calc(var(--__P__-radius) - 4px)",background:"transparent",color:"currentColor",opacity:.6,cursor:"pointer",flexShrink:0,transition:"opacity 0.15s, background 0.15s"},".__P__-ui-alert__close:hover":{opacity:1,background:"color-mix(in srgb, currentColor 10%, transparent)"},".__P__-ui-alert__close:focus-visible":{outline:"2px solid var(--__P__-ring)",outlineOffset:"2px",opacity:1},".__P__-ui-alert__close svg.__P__-ui-icon":{width:"14px",height:"14px"},".__P__-ui-alert--destructive":ur("--__P__-danger"),".__P__-ui-alert--warning":ur("--__P__-warning"),".__P__-ui-alert--success":ur("--__P__-success"),".__P__-ui-alert--destructive .__P__-ui-alert__description, .__P__-ui-alert--warning .__P__-ui-alert__description, .__P__-ui-alert--success .__P__-ui-alert__description":{color:"color-mix(in srgb, currentColor 82%, var(--__P__-foreground))"}})),$c={default:"info",destructive:"circle-x",warning:"triangle-alert",success:"check"};function Ec(e,t){return e===!1?null:e===void 0||typeof e=="string"?fe(e??$c[t],`${b}-ui-alert__icon`):Dn(e)?(e.classList.add(`${b}-ui-icon`,`${b}-ui-alert__icon`),e.hasAttribute("aria-hidden")||e.setAttribute("aria-hidden","true"),e):null}function Ea(e){ae(Cc);const t=e.variant??"default",n=Ae(e.title),r=e.description!==void 0?Ks(e.description):[],o=p("div",{className:`${b}-ui-alert__body`},[n?p("div",{className:`${b}-ui-alert__title`,textContent:n}):null,r.length>0?p("div",{className:`${b}-ui-alert__description`},r):null]),a=p("div",{className:le(`${b}-ui-alert`,`${b}-ui-alert--${t}`,e.className)});a.setAttribute("role",t==="destructive"||t==="warning"?"alert":"status");const i=Ec(e.icon,t);if(i&&a.append(i),a.append(o),e.action&&a.append(p("div",{className:`${b}-ui-alert__action`},[e.action])),e.dismissible){const s=p("button",{type:"button",className:`${b}-ui-alert__close`,onClick:()=>{a.remove(),e.onDismiss?.()}},[fe("x")]);s.setAttribute("aria-label",Mt("dismiss")),a.append(s)}return a}const Ta=e=>({background:`color-mix(in srgb, var(${e}) 15%, transparent)`,color:`var(${e})`,borderColor:`color-mix(in srgb, var(${e}) 30%, transparent)`}),Tc=X("chip",390,ne({".__P__-ui-chip":{display:"inline-flex",alignItems:"center",border:"1px solid transparent",borderRadius:"9999px",fontSize:"12px",fontWeight:500,lineHeight:"16px",whiteSpace:"nowrap",userSelect:"none",transition:"background 0.15s, border-color 0.15s, color 0.15s, box-shadow 0.15s"},".__P__-ui-chip__body":{display:"inline-flex",alignItems:"center",gap:"4px",padding:"3px 10px",border:"none",borderRadius:"9999px",background:"transparent",color:"inherit",font:"inherit",lineHeight:"inherit"},"button.__P__-ui-chip__body":{cursor:"pointer"},"button.__P__-ui-chip__body:focus-visible":{outline:"2px solid var(--__P__-ring)",outlineOffset:"1px"},".__P__-ui-chip--removable .__P__-ui-chip__body":{paddingRight:"4px"},".__P__-ui-chip__body svg.__P__-ui-icon":{width:"12px",height:"12px",flexShrink:0},".__P__-ui-chip__prefix":{opacity:.65,fontWeight:400},".__P__-ui-chip__remove":{display:"inline-flex",alignItems:"center",justifyContent:"center",width:"18px",height:"18px",marginRight:"3px",padding:0,border:"none",borderRadius:"9999px",background:"transparent",color:"currentColor",opacity:.7,cursor:"pointer",flexShrink:0,transition:"opacity 0.15s, background 0.15s"},".__P__-ui-chip__remove:hover":{opacity:1,background:"color-mix(in srgb, currentColor 15%, transparent)"},".__P__-ui-chip__remove:focus-visible":{outline:"2px solid var(--__P__-ring)",outlineOffset:"1px",opacity:1},".__P__-ui-chip__remove svg.__P__-ui-icon":{width:"11px",height:"11px"},".__P__-ui-chip--default":{background:"var(--__P__-primary)",color:"var(--__P__-primary-foreground)"},".__P__-ui-chip--clickable.__P__-ui-chip--default:hover":{background:"color-mix(in srgb, var(--__P__-primary) 90%, transparent)"},".__P__-ui-chip--secondary":{background:"var(--__P__-secondary)",color:"var(--__P__-secondary-foreground)"},".__P__-ui-chip--clickable.__P__-ui-chip--secondary:hover":{background:"color-mix(in srgb, var(--__P__-secondary) 82%, var(--__P__-foreground))"},".__P__-ui-chip--outline":{background:"transparent",borderColor:"var(--__P__-border)",color:"var(--__P__-foreground)"},".__P__-ui-chip--clickable.__P__-ui-chip--outline:hover":{background:"var(--__P__-accent)",color:"var(--__P__-accent-foreground)"},".__P__-ui-chip--destructive":{background:"var(--__P__-destructive)",color:"var(--__P__-destructive-foreground)"},".__P__-ui-chip--clickable.__P__-ui-chip--destructive:hover":{background:"color-mix(in srgb, var(--__P__-destructive) 88%, transparent)"},".__P__-ui-chip--success":Ta("--__P__-success"),".__P__-ui-chip--clickable.__P__-ui-chip--success:hover":{background:"color-mix(in srgb, var(--__P__-success) 24%, transparent)"},".__P__-ui-chip--warning":Ta("--__P__-warning"),".__P__-ui-chip--clickable.__P__-ui-chip--warning:hover":{background:"color-mix(in srgb, var(--__P__-warning) 24%, transparent)"},".__P__-ui-chip--active.__P__-ui-chip--outline, .__P__-ui-chip--active.__P__-ui-chip--secondary":{background:"var(--__P__-primary)",color:"var(--__P__-primary-foreground)",borderColor:"var(--__P__-primary)"},".__P__-ui-chip--active:not(.__P__-ui-chip--outline):not(.__P__-ui-chip--secondary)":{boxShadow:"0 0 0 2px var(--__P__-ring)"}}));function Ac(e){return e?typeof e=="string"?fe(e):Dn(e)?(e.classList.add(`${b}-ui-icon`),e.hasAttribute("aria-hidden")||e.setAttribute("aria-hidden","true"),e):null:null}function Nc(e){ae(Tc);const t=e.variant??"default",n=Ae(e.label),r=Ae(e.prefix),o=typeof e.onClick=="function",a=typeof e.onRemove=="function",i=[Ac(e.icon),r?p("span",{className:`${b}-ui-chip__prefix`,textContent:r}):null,p("span",{className:`${b}-ui-chip__label`,textContent:n})],s=o?p("button",{type:"button",className:`${b}-ui-chip__body`},i):p("span",{className:`${b}-ui-chip__body`},i);o&&e.active!==void 0&&s.setAttribute("aria-pressed",String(e.active));const c=p("span",{className:le(`${b}-ui-chip`,`${b}-ui-chip--${t}`,o&&`${b}-ui-chip--clickable`,a&&`${b}-ui-chip--removable`,e.active&&`${b}-ui-chip--active`,e.className)},[s]);if(e.active!==void 0&&(c.dataset.state=e.active?"active":"inactive"),e.title&&(c.title=e.title),o&&c.addEventListener("click",u=>{e.onClick?.(u)}),a){const u=p("button",{type:"button",className:`${b}-ui-chip__remove`,onClick:_=>{_.stopPropagation(),e.onRemove?.(_)}},[fe("x")]),d=e.removeLabel!==void 0?Ae(e.removeLabel):`${Mt("dismiss")} ${r}${n}`.trim();u.setAttribute("aria-label",d),c.append(u)}return c}const Lc={"common.close":"Close","common.save":"Save","common.copy":"Copy","common.copied":"Copied","common.restore":"Restore","common.retry":"Retry","common.language":"Language","common.lang.auto":"Auto","common.lang.ru":"RU","common.lang.en":"EN","common.updateAvailable":"Update available","common.install":"Install","common.upToDate":"Up to date","common.updateFailed":"Update check failed","menu.open":"Open ExHentai Hub","menu.settings":"Settings & Modules","menu.restore":"Restore session","menu.copyJson":"Copy JSON","menu.toEH":"Open E-Hentai","menu.toEx":"Open ExHentai","menu.checkUpdates":"Check updates","auth.title":"ExHentai","auth.moduleName":"Auth & Session","auth.moduleDesc":"Auto login, cookie guard, and incognito sync","auth.login":"Login","auth.password":"Password","auth.signIn":"Sign in","auth.forum":"Forum","auth.advanced":"Advanced","auth.switchAccount":"Switch account","auth.sessionActive":"Session active","auth.importLabel":"Import (header / JSON / Netscape)","auth.memberId":"Member ID","auth.igneous":"Igneous","auth.passHash":"Pass hash","auth.autoOpen":"Auto-open dialog","auth.autoReload":"Auto-reload page","auth.syncEH":"Sync E-Hentai","auth.syncEx":"Sync ExHentai","auth.dotOk":"ExHentai: signed in","auth.dotWarn":"ExHentai: sign in required","auth.status.manual":"Signed in","auth.status.sad_panda":"Session expired","auth.status.missing_credentials":"Sign in required","auth.status.unauthenticated_page":"Sign in required","auth.status.igneous_mystery":"Token rejected","auth.status.missing_igneous":"Missing token","auth.msg.enterCreds":"Enter login and password","auth.msg.verifyOnForum":"Verify on forum","auth.msg.badCreds":"Wrong login or password","auth.msg.networkError":"Network error","auth.msg.done":"Done","auth.msg.doneNoToken":"Signed in, no token","auth.msg.imported":"Imported","auth.msg.rejectedToken":"Rejected","auth.msg.badId":"Invalid ID","auth.msg.badHash":"Invalid hash","auth.msg.badIgneous":"Invalid igneous","auth.msg.saved":"Saved","auth.msg.restored":"Restored","settings.title":"ExHentai Settings","settings.btn":"Settings","settings.openHub":"Settings & Modules","settings.tab.appearance":"Appearance","settings.tab.modules":"Modules","settings.general":"General","settings.shadcn.enable":"Shadcn UI theme","settings.shadcn.preset":"Theme preset","settings.shadcn.accent":"Accent color","settings.shadcn.radius":"Corners","settings.dockPos":"Corner button position","settings.dockPos.br":"Bottom-right","settings.dockPos.bl":"Bottom-left","settings.dockPos.tr":"Top-right","settings.dockPos.tl":"Top-left","settings.preview.title":"Preview","settings.preview.tag":"female:tag","settings.preview.btn":"Action","settings.accent.theme":"Theme","settings.accent.zinc":"Zinc","settings.accent.blue":"Blue","settings.accent.violet":"Violet","settings.accent.rose":"Rose","settings.accent.amber":"Amber","settings.accent.emerald":"Emerald","settings.accent.cyan":"Cyan","settings.radius.sharp":"2px","settings.radius.small":"5px","settings.radius.default":"8px","settings.radius.round":"12px","settings.modules.locked":"Core","settings.modules.active":"Enabled","settings.modules.off":"Off","settings.updates.check":"Check updates","mod.ui.shadcn.name":"Shadcn UI Theme","mod.ui.shadcn.desc":"Full ExHentai restyle with presets, accents, and light themes","mod.search.tagSuggest.name":"Tag Autocomplete","mod.search.tagSuggest.desc":"Live tag suggestions, short namespaces, and synced bookmarks","ts.bookmarks":"Bookmarks","ts.tags":"Tags","ts.loading":"Loading...","ts.empty":"No matching tags","ts.error":"Failed to load tags","ts.pin":"Bookmark tag","ts.unpin":"Remove bookmark","ts.chipsToggle":"Interactive tag chips bar","ts.cacheTtl":"Cache TTL","ts.clearCache":"Clear cache","ts.cacheCleared":"Tag cache cleared","ts.copyBookmarks":"Copy bookmarks","ts.chipHint":"Click: cycle - / ~ · Middle-click: remove","settings.tab.filters":"Filters & Tracker","settings.tab.tools":"Tools","settings.fullWidth":"Full width layout","settings.adsBeGone":"Hide ad iframes","mod.gallery.tracker.name":"Tracker & Filters","mod.gallery.tracker.desc":"Visited history, hidden galleries, regex filters, and tag preview","mod.gallery.autopager.name":"Autopager & Perks","mod.gallery.autopager.desc":"Infinite scroll, lazy thumbnails with comment pause, full width, ad block","mod.gallery.enhancer.name":"Page Enhancer","mod.gallery.enhancer.desc":"Quick favorites, in-page popups, magnet copy, hover preview, MPV & hotkeys","mod.reader.comic.name":"Comic Reader","mod.reader.comic.desc":"Fullscreen reader with single/double/vertical modes, RTL/LTR, zoom & filters","mod.favorites.export.name":"Favorites Export","mod.favorites.export.desc":"Crawl and export favorites to TXT, JSON, or CSV","tracker.visited":"Visited","tracker.hidden":"Hidden","tracker.downloaded":"Downloaded","tracker.hideVisited":"Hide visited","tracker.showVisited":"Show visited","tracker.showHidden":"Show hidden","tracker.hideHidden":"Hide hidden","tracker.filtersOn":"Filters on","tracker.filtersOff":"Filters off","tracker.history":"History","tracker.batchOpen":"Open batch","tracker.softHide":"Soft hide (dim instead of remove)","tracker.filtersEnabled":"Enable client-side filters","tracker.tagPreview":"Tag preview on hover","tracker.minPages":"Minimum pages","tracker.minRating":"Minimum rating","tracker.titleRegex":"Title regex (one per line)","tracker.uploaderRegex":"Uploader regex (one per line)","tracker.tagRegex":"Tag regex (one per line)","tracker.never":"Never visited","tracker.hide":"Hide","tracker.unhide":"Unhide","tracker.delete":"Delete","tracker.export":"Export","tracker.import":"Import","tracker.clear":"Clear","tracker.openHistory":"Open history","tracker.noRecords":"No records yet","tracker.emptyTitle":"No items","tracker.hiddenCount":"Filtered on page","tracker.batchOpened":"Opened galleries","tracker.imported":"Imported entries","tracker.cleared":"Store cleared","ap.infiniteList":"Infinite scroll on lists","ap.moreThumbs":"Load more thumbnails on gallery page","ap.commentPause":"Pause thumbnails for comments","ap.prefetchNext":"Prefetch next page in background","ap.liveUrl":"Update URL while scrolling","ap.maxPages":"Max auto-loaded pages (0 = unlimited)","ap.page":"Page","ap.loading":"Loading...","ap.paused":"Paused","ap.done":"End","ap.pause":"Pause","ap.resume":"Resume","ap.comments":"Comments","ap.top":"Top","ap.bottom":"Bottom","ap.prev":"Prev","ap.next":"Next","ap.loadMore":"Load more","enh.quickFav":"Quick favorites picker","enh.betterPopups":"In-page archive/torrent/fav popups","enh.copyMagnet":"Copy magnet button on torrents","enh.quickTorrent":"Direct download single torrent","enh.jpTitle":"Japanese tab title","enh.hoverPreview":"Thumbnail hover preview","enh.commentLinks":"Linkify URLs in comments","enh.altRating":"Alternative fav/rating ratio","enh.jumpButtons":"Top / Bottom jump buttons","enh.openNewTab":"Open galleries in new tab","enh.improvedNav":"Extra navigation links","enh.dawnReward":"Collect daily Dawn reward","enh.keyNav":"Keyboard navigation (J/K, Arrows)","enh.mpv":"MPV viewer enhancements","enh.galleryTagSearch":"Alt-click tag search on gallery","enh.favTitle":"Quick Favorite","enh.favNote":"Note (optional)","enh.favRemove":"Remove from Favorites","enh.favSaved":"Favorite updated","enh.favFailed":"Favorite request failed","enh.magnet":"Magnet","enh.archive":"Archive","enh.torrents":"Torrents","enh.forums":"Forums","enh.wiki":"Wiki","enh.switchEH":"E-Hentai","enh.switchEX":"ExHentai","enh.fitHeight":"Fit height","enh.fitWidth":"Fit width","enh.commentHideUsers":"Hide comments by users (CSV)","enh.commentHideKeywords":"Hide comments by keywords (CSV)","enh.dawnCollected":"Daily Dawn reward checked","enh.archiveBtn":"A","enh.tierMasterwork":"Masterwork","enh.tierExcellent":"Excellent","enh.tierGood":"Good","enh.tierAverage":"Average","enh.tierLow":"Low","reader.launch":"Read Comic","reader.open":"Open Reader","reader.fitScreen":"Fit screen","reader.fitOriginal":"Original","reader.mode":"Reader mode","reader.mode.single":"Single","reader.mode.double":"Double","reader.mode.auto":"Auto","reader.mode.vertical":"Vertical","reader.dir":"Direction","reader.dir.rtl":"RTL","reader.dir.ltr":"LTR","reader.fit":"Image fit","reader.fit.contain":"Contain","reader.fit.width":"Width","reader.fit.height":"Height","reader.fit.original":"Original","reader.preload":"Preload pages","reader.pageFill":"Page fill","reader.filters":"Filters","reader.brightness":"Brightness","reader.contrast":"Contrast","reader.saturate":"Saturation","reader.autoScroll":"Auto-scroll","reader.fullscreen":"Fullscreen","reader.reload":"Reload","reader.jumpPrompt":"Jump to page","reader.errorRetry":"Failed to load — click to retry","reader.quota509":"Image viewing limit reached (509)","reader.resume":"Resume page","fav.exportBtn":"Export Favorites","fav.title":"Export All Favorites","fav.start":"Start","fav.stop":"Stop","fav.delay":"Delay (ms)","fav.hideTable":"Hide page table while crawling","fav.toggleTitles":"Toggle titles","fav.downloadTxt":"TXT","fav.downloadJson":"JSON","fav.downloadCsv":"CSV","fav.idle":"Ready to crawl from current page","fav.running":"Crawling","fav.stopped":"Stopped","fav.done":"Completed","fav.warnOffset":"Warning: URL is paginated — crawl starts from this page","fav.noHits":"No favorites found on this page","fav.items":"items","fav.pages":"pages"},Mc={"common.close":"Закрыть","common.save":"Сохранить","common.copy":"Копировать","common.copied":"Скопировано","common.restore":"Восстановить","common.retry":"Повторить","common.language":"Язык","common.lang.auto":"Авто","common.lang.ru":"RU","common.lang.en":"EN","common.updateAvailable":"Доступна","common.install":"Обновить","common.upToDate":"Актуальная версия","common.updateFailed":"Ошибка проверки обновлений","menu.open":"Открыть ExHentai Hub","menu.settings":"Настройки и модули","menu.restore":"Восстановить сессию","menu.copyJson":"Копировать JSON","menu.toEH":"Открыть E-Hentai","menu.toEx":"Открыть ExHentai","menu.checkUpdates":"Проверить обновления","auth.title":"ExHentai","auth.moduleName":"Вход и сессия","auth.moduleDesc":"Автовход, защита кук и синк в инкогнито","auth.login":"Логин","auth.password":"Пароль","auth.signIn":"Войти","auth.forum":"Форум","auth.advanced":"Дополнительно","auth.switchAccount":"Сменить аккаунт","auth.sessionActive":"Сессия активна","auth.importLabel":"Импорт (header / JSON / Netscape)","auth.memberId":"Member ID","auth.igneous":"Igneous","auth.passHash":"Pass hash","auth.autoOpen":"Автооткрытие окна","auth.autoReload":"Автообновление страницы","auth.syncEH":"Синк с E-Hentai","auth.syncEx":"Синк с ExHentai","auth.dotOk":"ExHentai: вход выполнен","auth.dotWarn":"ExHentai: нужен вход","auth.status.manual":"Вход выполнен","auth.status.sad_panda":"Сессия истекла","auth.status.missing_credentials":"Нужен вход","auth.status.unauthenticated_page":"Нужен вход","auth.status.igneous_mystery":"Токен отклонён","auth.status.missing_igneous":"Нет токена","auth.msg.enterCreds":"Введите логин и пароль","auth.msg.verifyOnForum":"Нужна проверка на форуме","auth.msg.badCreds":"Неверный логин или пароль","auth.msg.networkError":"Ошибка сети","auth.msg.done":"Готово","auth.msg.doneNoToken":"Вошёл, но токена нет","auth.msg.imported":"Импортировано","auth.msg.rejectedToken":"Отклонён","auth.msg.badId":"Некорректный ID","auth.msg.badHash":"Некорректный hash","auth.msg.badIgneous":"Недопустимый igneous","auth.msg.saved":"Сохранено","auth.msg.restored":"Восстановлено","settings.title":"Настройки ExHentai","settings.btn":"Настройки","settings.openHub":"Настройки и модули","settings.tab.appearance":"Оформление","settings.tab.modules":"Модули","settings.general":"Общие","settings.shadcn.enable":"Тема shadcn/ui","settings.shadcn.preset":"Пресет темы","settings.shadcn.accent":"Акцент","settings.shadcn.radius":"Скругление","settings.dockPos":"Позиция кнопки в углу","settings.dockPos.br":"Снизу справа","settings.dockPos.bl":"Снизу слева","settings.dockPos.tr":"Сверху справа","settings.dockPos.tl":"Сверху слева","settings.preview.title":"Превью","settings.preview.tag":"female:tag","settings.preview.btn":"Кнопка","settings.accent.theme":"По теме","settings.accent.zinc":"Цинк","settings.accent.blue":"Синий","settings.accent.violet":"Фиолетовый","settings.accent.rose":"Розовый","settings.accent.amber":"Янтарный","settings.accent.emerald":"Изумрудный","settings.accent.cyan":"Бирюзовый","settings.radius.sharp":"2px","settings.radius.small":"5px","settings.radius.default":"8px","settings.radius.round":"12px","settings.modules.locked":"Базовый","settings.modules.active":"Вкл","settings.modules.off":"Выкл","settings.updates.check":"Проверить обновления","mod.ui.shadcn.name":"Тема shadcn/ui","mod.ui.shadcn.desc":"Редизайн ExHentai с пресетами, акцентами и светлыми темами","mod.search.tagSuggest.name":"Подсказки тегов","mod.search.tagSuggest.desc":"Автодополнение, короткие неймспейсы и закладки тегов","ts.bookmarks":"Закладки","ts.tags":"Теги","ts.loading":"Загрузка...","ts.empty":"Ничего не найдено","ts.error":"Не удалось загрузить теги","ts.pin":"В закладки","ts.unpin":"Убрать из закладок","ts.chipsToggle":"Панель чипов тегов","ts.cacheTtl":"Кэш подсказок","ts.clearCache":"Очистить кэш","ts.cacheCleared":"Кэш тегов очищен","ts.copyBookmarks":"Копировать закладки","ts.chipHint":"Клик: - / ~ · Средняя кнопка: удалить","settings.tab.filters":"Фильтры и история","settings.tab.tools":"Инструменты","settings.fullWidth":"Во всю ширину экрана","settings.adsBeGone":"Скрыть рекламу (iframe)","mod.gallery.tracker.name":"Трекер и фильтры","mod.gallery.tracker.desc":"История просмотров, скрытые галереи, regex-фильтры и превью тегов","mod.gallery.autopager.name":"Автоподгрузка и Perks","mod.gallery.autopager.desc":"Бесконечная лента, ленивые миниатюры с паузой на комменты, полная ширина","mod.gallery.enhancer.name":"Улучшатель страниц","mod.gallery.enhancer.desc":"Быстрое избранное, попапы, magnet, превью, MPV и горячие клавиши","mod.reader.comic.name":"Читалка манги","mod.reader.comic.desc":"Полноэкранный ридер: 1/2 страницы, вертикальный режим, RTL/LTR, зум и фильтры","mod.favorites.export.name":"Экспорт избранного","mod.favorites.export.desc":"Сбор и выгрузка избранного в TXT, JSON и CSV","tracker.visited":"Просмотрено","tracker.hidden":"Скрыто","tracker.downloaded":"Скачано","tracker.hideVisited":"Скрыть просм.","tracker.showVisited":"Показать просм.","tracker.showHidden":"Показать скрытые","tracker.hideHidden":"Спрятать скрытые","tracker.filtersOn":"Фильтры вкл","tracker.filtersOff":"Фильтры выкл","tracker.history":"История","tracker.batchOpen":"Открыть пачку","tracker.softHide":"Мягкое скрытие (затемнение вместо удаления)","tracker.filtersEnabled":"Включить фильтры на клиенте","tracker.tagPreview":"Превью тегов при наведении","tracker.minPages":"Минимум страниц","tracker.minRating":"Минимальный рейтинг","tracker.titleRegex":"Regex по названию (по строке)","tracker.uploaderRegex":"Regex по автору (по строке)","tracker.tagRegex":"Regex по тегам (по строке)","tracker.never":"Не открывалось","tracker.hide":"Скрыть","tracker.unhide":"Показать","tracker.delete":"Удалить","tracker.export":"Экспорт","tracker.import":"Импорт","tracker.clear":"Очистить","tracker.openHistory":"Открыть историю","tracker.noRecords":"Записей пока нет","tracker.emptyTitle":"Пусто","tracker.hiddenCount":"Скрыто на странице","tracker.batchOpened":"Открыто галерей","tracker.imported":"Импортировано записей","tracker.cleared":"Список очищен","ap.infiniteList":"Бесконечная прокрутка списков","ap.moreThumbs":"Догрузка миниатюр на странице галереи","ap.commentPause":"Пауза миниатюр при переходе к комментам","ap.prefetchNext":"Предзагрузка следующей страницы","ap.liveUrl":"Обновлять URL при прокрутке","ap.maxPages":"Макс. страниц (0 = без лимита)","ap.page":"Страница","ap.loading":"Загрузка...","ap.paused":"Пауза","ap.done":"Конец","ap.pause":"Пауза","ap.resume":"Продолжить","ap.comments":"Комментарии","ap.top":"Наверх","ap.bottom":"Вниз","ap.prev":"Назад","ap.next":"Далее","ap.loadMore":"Загрузить ещё","enh.quickFav":"Быстрое избранное","enh.betterPopups":"Встроенные попапы (архив, торренты, избранное)","enh.copyMagnet":"Кнопка Magnet для торрентов","enh.quickTorrent":"Сразу качать единственный торрент","enh.jpTitle":"Японский заголовок вкладки","enh.hoverPreview":"Превью миниатюр при наведении","enh.commentLinks":"Кликабельные ссылки в комментариях","enh.altRating":"Рейтинг избранное/оценки","enh.jumpButtons":"Кнопки Вверх / Вниз","enh.openNewTab":"Открывать галереи в новой вкладке","enh.improvedNav":"Доп. ссылки в верхнем меню","enh.dawnReward":"Ежедневная награда Dawn","enh.keyNav":"Навигация клавишами (J/K, стрелки)","enh.mpv":"Улучшения MPV-ридера","enh.galleryTagSearch":"Alt+клик по тегу для поиска","enh.favTitle":"В избранное","enh.favNote":"Заметка (необязательно)","enh.favRemove":"Удалить из избранного","enh.favSaved":"Избранное обновлено","enh.favFailed":"Ошибка избранного","enh.magnet":"Magnet","enh.archive":"Архив","enh.torrents":"Торренты","enh.forums":"Форум","enh.wiki":"Вики","enh.switchEH":"E-Hentai","enh.switchEX":"ExHentai","enh.fitHeight":"По высоте","enh.fitWidth":"По ширине","enh.commentHideUsers":"Скрыть комменты от (CSV)","enh.commentHideKeywords":"Скрыть комменты со словами (CSV)","enh.dawnCollected":"Награда Dawn проверена","enh.archiveBtn":"A","enh.tierMasterwork":"Шедевр","enh.tierExcellent":"Отлично","enh.tierGood":"Хорошо","enh.tierAverage":"Средне","enh.tierLow":"Низкий","reader.launch":"Читать мангу","reader.open":"Открыть ридер","reader.fitScreen":"Вписать в экран","reader.fitOriginal":"Оригинал","reader.mode":"Режим чтения","reader.mode.single":"1 стр.","reader.mode.double":"Разворот","reader.mode.auto":"Авто","reader.mode.vertical":"Лента","reader.dir":"Направление","reader.dir.rtl":"RTL","reader.dir.ltr":"LTR","reader.fit":"Масштаб","reader.fit.contain":"Вписать","reader.fit.width":"По ширине","reader.fit.height":"По высоте","reader.fit.original":"100%","reader.preload":"Предзагрузка стр.","reader.pageFill":"Сдвиг разворота","reader.filters":"Фильтры","reader.brightness":"Яркость","reader.contrast":"Контраст","reader.saturate":"Насыщенность","reader.autoScroll":"Автопрокрутка","reader.fullscreen":"Полный экран","reader.reload":"Перезагрузить","reader.jumpPrompt":"Перейти на страницу","reader.errorRetry":"Ошибка загрузки — нажмите для повтора","reader.quota509":"Достигнут лимит просмотров (509)","reader.resume":"Продолжить со стр.","fav.exportBtn":"Экспорт избранного","fav.title":"Экспорт всего избранного","fav.start":"Старт","fav.stop":"Стоп","fav.delay":"Пауза (мс)","fav.hideTable":"Скрыть таблицу во время сбора","fav.toggleTitles":"Заголовки вкл/выкл","fav.downloadTxt":"TXT","fav.downloadJson":"JSON","fav.downloadCsv":"CSV","fav.idle":"Готово к сбору с текущей страницы","fav.running":"Сбор","fav.stopped":"Остановлено","fav.done":"Готово","fav.warnOffset":"Внимание: сбор пойдёт с текущей страницы","fav.noHits":"На странице нет избранного","fav.items":"шт.","fav.pages":"стр."},Aa="core.lang",pr=new Set;function Na(){const e=Qe(Aa,"auto");return e==="ru"||e==="en"?e:"auto"}function _r(e=Na()){return e==="ru"||e==="en"?e:(typeof navigator<"u"&&navigator.language||"en").toLowerCase().startsWith("ru")?"ru":"en"}function Ic(e){Ze(Aa,e);for(const t of pr)try{t()}catch{}try{Ll()}catch{}}function zt(e){return pr.add(e),()=>pr.delete(e)}function l(e,t){return _r(t)==="ru"?Mc[e]:Lc[e]}let La=!1;function Rc(){La||(La=!0,Rs({prefix:"ehx",strings:{close:()=>l("common.close"),dismiss:()=>l("common.close")},container:()=>document.documentElement}),kl("dark"))}const ot=new Map,kt=[],fr=[],hr=new Set;function Dc(){for(const e of hr)try{e()}catch{}}function Ma(e){return hr.add(e),()=>hr.delete(e)}function Hc(e){const t=new Map(e.map(i=>[i.id,i])),n=new Map,r=new Map;for(const i of e)n.set(i.id,0),r.set(i.id,[]);for(const i of e){const s=new Set([...i.requires??[],...i.after??[]]);for(const c of s)!t.has(c)||c===i.id||(r.get(c)?.push(i.id),n.set(i.id,(n.get(i.id)??0)+1))}const o=[];for(const i of e)(n.get(i.id)??0)===0&&o.push(i.id);const a=[];for(;o.length>0;){const i=o.shift();if(i){a.push(i);for(const s of r.get(i)??[]){const c=(n.get(s)??0)-1;n.set(s,c),c===0&&o.push(s)}}}for(const i of e)a.includes(i.id)||a.push(i.id);return a}function zc(e){ot.clear(),kt.length=0;for(const t of e){const n=t.locked?!0:et(t.id,"enabled",t.defaultEnabled);ot.set(t.id,{module:t,enabled:n,setupDone:!1,mounted:!1,cleanups:[]})}kt.push(...Hc(e))}function Oc(){return kt.map(e=>ot.get(e)).filter(e=>!!e).map(e=>({id:e.module.id,name:e.module.name(),description:e.module.description?e.module.description():"",enabled:e.enabled,locked:!!e.module.locked}))}function Ot(e){return ot.get(e)?.enabled??!1}function Ia(e,t,n){return e.sites&&!e.sites.includes(t)?!1:e.pages==="any"?!0:e.pages.includes(n)}function gr(e,t,n){return{moduleId:e.module.id,site:t,page:n,onCleanup(r){e.cleanups.push(r)}}}function St(e,t,n){try{n()}catch(r){As(e,`${t} failed`,r)}}function qc(){const e=me(),t=ko();for(const n of kt){const r=ot.get(n);!r||!r.enabled||Ia(r.module,e,t)&&r.module.early&&St(n,"early",()=>r.module.early?.())}}function Ra(e){const t=me(),n=ko();for(const r of kt){const o=ot.get(r);if(!o)continue;const a=o.enabled&&Ia(o.module,t,n);if(a&&!o.mounted){if(o.module.styles){const s=typeof o.module.styles=="function"?o.module.styles():o.module.styles;s.trim()&&ve(`ehx-mod-${r}`,s)}const i=gr(o,t,n);!o.setupDone&&o.module.setup&&(St(r,"setup",()=>o.module.setup?.(i)),o.setupDone=!0),o.module.mount&&St(r,"mount",()=>o.module.mount?.(i)),o.mounted=!0}else if(a&&o.mounted&&o.module.update){const i=gr(o,t,n);St(r,"update",()=>o.module.update?.(i))}else!a&&o.mounted&&Bc(o,t,n)}}function Bc(e,t,n){for(;e.cleanups.length>0;){const r=e.cleanups.pop();r&&St(e.module.id,"cleanup",r)}if(e.module.unmount){const r=gr(e,t,n);St(e.module.id,"unmount",()=>e.module.unmount?.(r))}e.mounted=!1}function mr(e,t){const n=ot.get(e);!n||n.module.locked||(n.enabled=t,Oe(e,"enabled",t),Ra(),br(),Dc())}function br(){for(;fr.length>0;)Es(fr.pop()??null);for(const e of kt){const t=ot.get(e);if(!(!t||!t.enabled||!t.module.menuCommands))for(const n of t.module.menuCommands())fr.push($s(n.label(),()=>void n.action()))}}const xr="core.updateCache.v1",Fc=1440*60*1e3,Uc="https://api.github.com/repos/bropines/exhentai-auth-userscript/releases/latest",cn="https://github.com/bropines/exhentai-auth-userscript/releases/latest/download/exhentai-auth.user.js";function Da(e){return e.trim().replace(/^v/i,"").split(".").map(t=>Number.parseInt(t,10)||0)}function jc(e,t){const n=Da(e),r=Da(t),o=Math.max(n.length,r.length);for(let a=0;a<o;a+=1){const i=n[a]??0,s=r[a]??0;if(i!==s)return i>s}return!1}function vr(e,t){return{currentVersion:t,latestVersion:e.latestVersion,hasUpdate:jc(e.latestVersion,t),downloadUrl:e.downloadUrl||cn,releaseUrl:e.releaseUrl||cn}}function Wc(e="1.0.0"){const t=Qe(xr,null);return!t||typeof t.checkedAt!="number"?null:vr(t,e)}async function yr(e=!1,t="1.0.0"){const n=Qe(xr,null);if(!e&&n&&typeof n.checkedAt=="number"&&Date.now()-n.checkedAt<Fc)return vr(n,t);try{const r=await Nt({method:"GET",url:Uc,headers:{Accept:"application/vnd.github+json"},withCredentials:!1,timeout:1e4});if(r.status!==200)return null;const o=JSON.parse(r.responseText),a=(o.tag_name??"").replace(/^v/i,"").trim();if(!a)return null;const i=o.assets?.find(c=>c.name==="exhentai-auth.user.js"),s={checkedAt:Date.now(),latestVersion:a,downloadUrl:i?.browser_download_url||cn,releaseUrl:o.html_url||cn};return Ze(xr,s),vr(s,t)}catch{return null}}const dn=new Map;function wr(e,t){return dn.set(e,t),()=>{dn.get(e)===t&&dn.delete(e)}}function Pr(e){for(const[t,n]of dn)if(t!==e)try{n()}catch{}}const ie=":where(:not(#ehx-root, #ehx-root *, .ehx-scope, .ehx-scope *, .ehx-tokens, .ehx-tokens *))";function Kc(){return`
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

a${ie} {
  color: var(--ehx-link);
  text-decoration: none;
  transition: color 150ms ease, opacity 150ms ease;
}

a${ie}:hover {
  text-decoration: underline;
  text-underline-offset: 3px;
}

hr${ie} {
  border: none;
  border-top: 1px solid var(--ehx-border);
  margin: 14px 0;
}

input${ie}:not([type="checkbox"]):not([type="radio"]):not([type="submit"]):not([type="button"]):not([type="reset"]):not([type="image"]),
select${ie},
textarea${ie} {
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

input${ie}:not([type="checkbox"]):not([type="radio"]):not([type="submit"]):not([type="button"]):not([type="reset"]):not([type="image"]):focus,
select${ie}:focus,
textarea${ie}:focus {
  border-color: var(--ehx-ring);
  box-shadow: 0 0 0 2px color-mix(in srgb, var(--ehx-ring) 25%, transparent);
}

input${ie}::placeholder,
textarea${ie}::placeholder {
  color: var(--ehx-muted-foreground);
}

input[type="checkbox"]${ie},
input[type="radio"]${ie} {
  accent-color: var(--ehx-primary);
  cursor: pointer;
}

button${ie},
input[type="submit"]${ie},
input[type="button"]${ie},
input[type="reset"]${ie} {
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

button${ie}:hover,
input[type="submit"]${ie}:hover,
input[type="button"]${ie}:hover,
input[type="reset"]${ie}:hover {
  background-color: var(--ehx-accent);
  color: var(--ehx-accent-foreground);
  border-color: var(--ehx-ring);
}

button${ie}:focus-visible,
input[type="submit"]${ie}:focus-visible,
input[type="button"]${ie}:focus-visible {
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
`}const kr=["zinc","slate","dark","midnight","dim","nord","dusk","forest","rose","coffee","sepia","paper"],Ha=["theme","zinc","blue","violet","rose","amber","emerald","cyan"],za=["sharp","small","default","round"],Oa="ehx",qa={id:"zinc",label:"Zinc",bg:"#09090b",surface:"#18181b",text:"#fafafa",accent:"#fafafa",mono:!0,secondary:"#27272a",border:"#27272a",muted:"#a1a1aa"},Gc={id:"slate",label:"Slate",bg:"#0f172a",surface:"#1e293b",text:"#f1f5f9",accent:"#38bdf8"},Vc=new Map(gl.map(e=>[e.id,e]));function Yc(){const e={zinc:qa,slate:Gc};for(const t of kr){if(t==="zinc"||t==="slate")continue;const n=Vc.get(t);n&&(e[t]={id:t,label:n.label,bg:n.bg,surface:n.surface,text:n.text,accent:n.accent})}return e}const un=Yc(),Ba={blue:er.blue,violet:er.violet,rose:"#f43f5e",amber:"#f59e0b",emerald:"#10b981",cyan:er.cyan},Fa={sharp:"2px",small:"5px",default:"8px",round:"12px"},Sr=(e,t,n)=>n>=100?e:n<=0?t:`color-mix(in srgb, ${e} ${n}%, ${t})`;function Ua(e){return un[e]??qa}function Xc(e,t){return t==="theme"?e.mono?null:e.accent:t==="zinc"?null:Ba[t]??(e.mono?null:e.accent)}function Jc(e){const t=Ua(e.preset),n=Go(t),r=t.secondary??Zn(t.surface,t.text,n?.1:.11),o=t.border??Zn(t.surface,t.text,n?.16:.13),a=t.muted??Zn(t.text,t.bg,.38),i=Xc(t,e.accent),s=i??t.text,c=i?hl(i):t.surface,u=Fa[e.radius]??Fa.default,d=Xs(n?"dark":"light",Oa),_=Qs(c,a,Oa);return{...d,"--ehx-background":t.bg,"--ehx-foreground":t.text,"--ehx-card":t.surface,"--ehx-card-foreground":t.text,"--ehx-popover":t.surface,"--ehx-popover-foreground":t.text,"--ehx-primary":s,"--ehx-primary-foreground":c,"--ehx-secondary":r,"--ehx-secondary-foreground":t.text,"--ehx-muted":r,"--ehx-muted-foreground":a,"--ehx-accent":i?Sr(s,r,14):r,"--ehx-accent-foreground":t.text,"--ehx-border":o,"--ehx-input":o,"--ehx-ring":i?s:Sr(a,t.text,60),"--ehx-link":i?Sr(s,t.text,n?75:55):n?"#7cb4ff":"#0a66c2","--ehx-radius":u,"--ehx-font":Js,..._}}const Cr=':where(:not([data-theme="light"], .ehx-theme-light))';function Qc(e,t){const n=Ua(e.preset),r=Jc(e),o=Go(n)?"dark":"light",i=`${Object.entries(r).map(([s,c])=>`  ${s}: ${c};`).join(`
`)}
  color-scheme: ${o};`;return[`${t} {
${i}
}`,`${t} #ehx-root${Cr},
${t} .ehx-scope${Cr},
${t} .ehx-tokens${Cr} {
${i}
}`].join(`

`)}const Zc=new Set(["media","supports","container","layer","document","-moz-document","starting-style"]);function pn(e,t){const n=e[t];let r=t+1;for(;r<e.length&&e[r]!==n;){if(e[r]==="\\")r++;else if(e[r]===`
`)break;r++}return r+1}function ed(e){let t="",n=0;for(;n<e.length;){const r=e[n];if(r==='"'||r==="'"){const o=pn(e,n);t+=e.slice(n,o),n=o}else if(r==="/"&&e[n+1]==="*"){const o=e.indexOf("*/",n+2);n=o<0?e.length:o+2}else t+=r??"",n++}return t}function td(e,t){let n=0;for(let r=t;r<e.length;r++){const o=e[r];if(o==='"'||o==="'")r=pn(e,r)-1;else if(o==="("||o==="[")n++;else if(o===")"||o==="]")n=Math.max(0,n-1);else if(n===0&&(o==="{"||o===";"||o==="}"))return r}return e.length}function nd(e,t){let n=0;for(let r=t;r<e.length;r++){const o=e[r];if(o==='"'||o==="'")r=pn(e,r)-1;else if(o==="{")n++;else if(o==="}"&&--n===0)return r+1}return e.length}function rd(e){const t=[];let n=0,r="";for(let o=0;o<e.length;o++){const a=e[o];if(a==='"'||a==="'"){const i=pn(e,o);r+=e.slice(o,i),o=i-1;continue}a==="("||a==="["?n++:(a===")"||a==="]")&&(n=Math.max(0,n-1)),a===","&&n===0?(t.push(r),r=""):r+=a??""}return t.push(r),t.map(o=>o.trim()).filter(Boolean)}const ja=/^(?::root|html)(?![\w-])/i;function od(e,t){return rd(e).map(n=>ja.test(n)?n.replace(ja,t):`${t} ${n}`).join(`,
`)}function Wa(e,t,n){let r="",o=0;for(;o<e.length;){for(;o<e.length;){const u=e[o];if(u===void 0||!/\s|;/.test(u))break;o++}if(o>=e.length)break;if(e[o]==="}"){o++;continue}const a=td(e,o),i=e.slice(o,a).trim();if(a>=e.length||e[a]!=="{"){i.startsWith("@")&&n.push(`${i};`),o=a+1;continue}const s=nd(e,a),c=e.slice(a+1,Math.max(a+1,s-1));if(o=s,i.startsWith("@")){const u=(i.match(/^@([\w-]+)/)?.[1]??"").toLowerCase();r+=Zc.has(u)?`${i} {
${Wa(c,t,n)}}
`:`${i} {${c}}
`}else i&&(r+=`${od(i,t)} {${c}}
`)}return r}function ad(e,t){const n=[],r=Wa(ed(e),t,n);return{hoisted:n,body:r}}function id(e,t){const{hoisted:n,body:r}=ad(e,t);return(n.length?`${n.join(`
`)}
`:"")+r}const je="ui.shadcn",qt="data-ehx-ui",_n="shadcn",Ka=`html[${qt}~="${_n}"]`,fn="ehx-shadcn-base",hn="ehx-shadcn-palette",Bt={preset:"zinc",accent:"theme",radius:"default"};function $r(e,t){return typeof t=="string"&&e.includes(t)}function Ga(e){return{preset:$r(kr,e.preset)?e.preset:Bt.preset,accent:$r(Ha,e.accent)?e.accent:Bt.accent,radius:$r(za,e.radius)?e.radius:Bt.radius}}function Va(){const e=Xt(je,Bt);return Ga(e)}function Er(e){const t=Ga(In(je,Bt,e));return(sd()||document.getElementById(hn))&&Ja(),t}function sd(){const e=document.documentElement;return e?(e.getAttribute(qt)??"").split(/\s+/).filter(Boolean).includes(_n):!1}function Ya(e){const t=document.documentElement;if(!t)return;const n=new Set((t.getAttribute(qt)??"").split(/\s+/).filter(Boolean));e?n.add(_n):n.delete(_n),n.size>0?t.setAttribute(qt,[...n].join(" ")):t.removeAttribute(qt)}function Xa(){return document.head??document.documentElement}let Tr=null;function ld(){return Tr===null&&(Tr=id(Kc(),Ka)),Tr}function cd(){const e=Xa();if(!e)return null;let t=document.getElementById(fn);return t?document.head&&t.parentElement!==document.head&&document.head.appendChild(t):(t=document.createElement("style"),t.id=fn,t.textContent=ld(),e.appendChild(t)),t}function Ja(){const e=Xa();if(!e)return;const t=Va(),n=`${t.preset}|${t.accent}|${t.radius}`;let r=document.getElementById(hn);r||(r=document.createElement("style"),r.id=hn),r.dataset.key!==n&&(r.dataset.key=n,r.textContent=Qc(t,Ka));const o=document.getElementById(fn);o&&o.parentNode?o.nextElementSibling!==r&&o.after(r):(!r.isConnected||document.head&&r.parentElement!==document.head)&&e.appendChild(r)}function Qa(){Ya(!0),cd(),Ja()}function Za(){Ya(!1),document.getElementById(fn)?.remove(),document.getElementById(hn)?.remove()}const dd={id:je,name:()=>l("mod.ui.shadcn.name"),description:()=>l("mod.ui.shadcn.desc"),sites:["exhentai","ehentai"],pages:"any",defaultEnabled:!0,early(){Qa()},mount(e){Qa(),e.onCleanup(()=>{Za()})},unmount(){Za()}},ei="auth",Ar=["ipb_member_id","ipb_pass_hash","igneous","nw","datatags"],ti={ipb_member_id:"",ipb_pass_hash:"",igneous:"",nw:"1",datatags:"1",autoReload:!0,autoSyncEH:!0,syncFromExHentai:!0,autoOpenOnFail:!0,lastUpdatedAt:null},ud=new Set(["","mystery","deleted","null","undefined"]),pd=/^\d{1,20}$/,_d=/^[a-f0-9]{16,128}$/i;function at(){return Xt(ei,ti)}function Ct(e){return In(ei,ti,{...e,lastUpdatedAt:Date.now()})}function Ce(e){return typeof e!="string"?!1:!ud.has(e.trim().toLowerCase())}function Le(e){return typeof e=="string"&&pd.test(e.trim())}function Me(e){return typeof e=="string"&&_d.test(e.trim())}function fd(e){return e==="ipb_member_id"||e==="ipb_pass_hash"||e==="igneous"}function ni(e=document.cookie){const t={};if(!e)return t;for(const n of e.split(";")){const r=n.indexOf("=");if(r===-1)continue;const o=n.slice(0,r).trim(),a=n.slice(r+1).trim();if(o)try{t[o]=decodeURIComponent(a)}catch{t[o]=a}}return t}function ri(e){const t={};if(!e)return t;for(const n of e.split(/\r?\n/)){const r=n.match(/^set-cookie:\s*([^=;\s]+)=([^;]*)/i);if(!r)continue;const o=r[1]?.trim()??"",a=r[2]?.trim()??"";!o||!a||a.toLowerCase()==="deleted"&&t[o]||(t[o]=a)}return t}async function hd(e=`${location.origin}/`){const t=await Ln({url:e}),n={};if(t)for(const r of t)r?.name&&(n[r.name]=r.value);return{...ni(),...n}}async function Nr(e,t,n){const r="https://exhentai.org/",o=Math.floor(Date.now()/1e3)+31536e3;if(await Cs({url:r,domain:n,name:e,value:t,path:"/",secure:!0,sameSite:"lax",expirationDate:o}))return!0;const i=location.hostname,s=n.slice(1);if(i===s||i.endsWith(`.${s}`)){const c=new Date(o*1e3).toUTCString(),u=encodeURIComponent(t);return document.cookie=`${e}=${u}; domain=${n}; path=/; expires=${c}; Secure; SameSite=Lax`,ni()[e]===t}return!1}async function $t(e){const t=[],n=[["ipb_member_id",Le(e.ipb_member_id)?e.ipb_member_id:""],["ipb_pass_hash",Me(e.ipb_pass_hash)?e.ipb_pass_hash:""],["igneous",Ce(e.igneous)?e.igneous:""],["nw",e.nw],["datatags",e.datatags]];for(const[o,a]of n)a&&t.push(Nr(o,a,".exhentai.org").then(i=>({key:o,ok:i})));return(await Promise.all(t)).filter(o=>o.ok).map(o=>o.key)}function gd(e){const t=e.trim();if(!t)return{};const n={},r=new Set(Ar);if(t.startsWith("[")||t.startsWith("{"))try{const s=JSON.parse(t),c=Array.isArray(s)?s:s&&typeof s=="object"&&"cookies"in s&&Array.isArray(s.cookies)?s.cookies:null;if(c){for(const u of c)u&&typeof u=="object"&&"name"in u&&"value"in u&&typeof u.name=="string"&&typeof u.value=="string"&&r.has(u.name)&&u.value.trim()&&(n[u.name]=u.value.trim());if(Object.keys(n).length>0)return n}else if(s&&typeof s=="object"){const u=s;for(const d of Ar){const _=u[d];typeof _=="string"&&_.trim()&&(n[d]=_.trim())}if(Object.keys(n).length>0)return n}}catch{}for(const s of t.split(/\r?\n/)){let c=s.trim();if(!c)continue;if(c.startsWith("#HttpOnly_"))c=c.slice(10);else if(c.startsWith("#"))continue;const u=c.split("	");if(u.length>=7){const d=u[5]?.trim()??"",_=u[6]?.trim()??"";r.has(d)&&_&&(n[d]=_)}}if(Object.keys(n).length>0)return n;const o=t.replace(/^\s*cookie\s*:\s*/i,""),a=/(?:^|[\s;,:"'])(ipb_member_id|ipb_pass_hash|igneous|nw|datatags)\s*[:=]\s*["']?([^\s;,"'}]+)["']?/gi;let i;for(;(i=a.exec(o))!==null;){const s=i[1]?.toLowerCase(),c=i[2]?.trim()??"";s&&r.has(s)&&c&&(n[s]=c)}return n}function oi(e=at()){const t=Math.floor(Date.now()/1e3)+31536e3,n=[];for(const r of Ar){const o=e[r];o&&(r==="igneous"&&!Ce(o)||n.push({domain:".exhentai.org",expirationDate:t,hostOnly:!1,httpOnly:!1,name:r,path:"/",sameSite:"lax",secure:!0,session:!1,value:o}))}return JSON.stringify(n,null,2)}const Lr="mod.auth.returnUrl";function Mr(e){if(!e||!$o(e)){Ze(Lr,"");return}Ze(Lr,e)}function md(){const e=Qe(Lr,"");return e&&$o(e)?e:""}async function ai(e,t){try{const n=await Nt({method:"GET",url:"https://exhentai.org/uconfig.php",headers:{Cookie:`ipb_member_id=${e}; ipb_pass_hash=${t}; nw=1`}}),o=ri(n.responseHeaders).igneous;if(Ce(o))return o??null;const i=(await Ln({url:"https://exhentai.org/",name:"igneous"}))?.find(s=>s.name==="igneous")?.value;return Ce(i)?i??null:null}catch{return null}}async function bd(e,t){const n=e.trim();if(!n||!t)return{ok:!1,needsBrowserLogin:!1,messageKey:"auth.msg.enterCreds"};try{const r=new URLSearchParams({CookieDate:"1",b:"d",bt:"1-1",UserName:n,PassWord:t,ipb_login_submit:"Login!"}),o=await Nt({method:"POST",url:"https://forums.e-hentai.org/index.php?act=Login&CODE=01",headers:{"Content-Type":"application/x-www-form-urlencoded",Origin:"https://forums.e-hentai.org",Referer:"https://forums.e-hentai.org/index.php?act=Login"},data:r.toString()});if(o.status===403||o.status===503||o.responseText.includes("cf-turnstile")||o.responseText.includes("Just a moment..."))return{ok:!1,needsBrowserLogin:!0,messageKey:"auth.msg.verifyOnForum"};const a=ri(o.responseHeaders);let i=a.ipb_member_id??"",s=a.ipb_pass_hash??"";if(!Le(i)||!Me(s)){const _=await Ln({url:"https://forums.e-hentai.org/"});if(_){const f=_.find(g=>g.name==="ipb_member_id")?.value??"",h=_.find(g=>g.name==="ipb_pass_hash")?.value??"";Le(f)&&(i=f),Me(h)&&(s=h)}}if(!Le(i)||!Me(s)){const _=o.responseText.includes("errorwrap")||o.responseText.includes("Sorry, we could not find");return{ok:!1,needsBrowserLogin:!_,messageKey:_?"auth.msg.badCreds":"auth.msg.verifyOnForum"}}const c=await ai(i,s),u={ipb_member_id:i,ipb_pass_hash:s,nw:"1",datatags:"1"};c&&(u.igneous=c);const d=Ct(u);return await $t(d),{ok:!0,state:d,igneousFound:!!(c||Ce(d.igneous))}}catch{return{ok:!1,needsBrowserLogin:!0,messageKey:"auth.msg.networkError"}}}const ii="ehx-dark-fallback",Ir="ehx_auth_dismissed",Rr="ehx_auth_reloaded",si="core.dockPosition",xd=["br","bl","tr","tl"];function li(){const e=Qe(si,"br");return xd.includes(e)?e:"br"}function vd(e){Ze(si,e)}function Dr(e){let t=document.getElementById(ii);e?t||(t=document.createElement("style"),t.id=ii,t.textContent="html, body { background: #09090b !important; color: #fafafa !important; }",(document.head||document.documentElement).appendChild(t)):t&&t.remove()}function Ft(){sessionStorage.removeItem(Ir),sessionStorage.removeItem(Rr)}function yd(){return sessionStorage.getItem(Ir)==="1"}function wd(){return sessionStorage.getItem(Rr)==="1"}function Pd(){sessionStorage.setItem(Rr,"1")}const kd=`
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
`;function Sd(){ve("ehx-auth-dock",kd);const e=Se(),t=p("div",{className:"ehx-dock"}),n=p("button",{type:"button",className:"ehx-dot ehx-dot--ok"});let r=!1,o=!1,a=!1,i=null,s=Wc(),c=null,u=null,d=null,_=!1;function f(){return i!==null&&i!=="manual"}function h(){f()&&sessionStorage.setItem(Ir,"1"),I()}function g(A){A.key==="Escape"&&r&&h()}function v(A){if(!r||A.composedPath().includes(t))return;const H=A.target;H instanceof Node&&(t.contains(H)||H===Pl())||I()}function y(){const A=f();t.dataset.pos=li(),n.className=A?"ehx-dot ehx-dot--warn":"ehx-dot ehx-dot--ok",n.title=l(A?"auth.dotWarn":"auth.dotOk"),n.setAttribute("aria-label",n.title),n.setAttribute("aria-expanded",String(r))}function m(){if(u)if(s?.hasUpdate){const A=s.downloadUrl;u.hidden=!1,u.replaceChildren(Ea({variant:"warning",description:`${l("common.updateAvailable")} v${s.latestVersion}`,action:z({label:l("common.install"),variant:"secondary",size:"sm",onClick:()=>{window.open(A,"_blank","noopener,noreferrer")}})}))}else u.hidden=!0,u.replaceChildren()}function E(){const A=Fe({type:"text",autocomplete:"username"}),O=Fe({type:"password",autocomplete:"current-password"}),H=z({label:l("auth.signIn"),variant:"default",size:"sm",type:"submit"});return H.style.width="100%",p("form",{className:"ehx-auth-form",onSubmit:async V=>{V.preventDefault(),H.disabled=!0;try{const B=await bd(A.value,O.value);if(B.ok){Ft(),Dr(!1),K({title:B.igneousFound?l("auth.msg.done"):l("auth.msg.doneNoToken"),variant:B.igneousFound?"success":"warning"}),window.setTimeout(()=>location.reload(),250);return}K({title:l(B.messageKey),variant:B.needsBrowserLogin?"warning":"destructive"})}finally{H.disabled=!1}}},[xt({label:l("auth.login"),control:A}),xt({label:l("auth.password"),control:O}),H])}function D(){const A=at(),O=Fe({value:A.ipb_member_id,className:"ehx-auth-mono"}),H=Fe({value:A.igneous,className:"ehx-auth-mono"}),V=Fe({value:A.ipb_pass_hash,className:"ehx-auth-mono"}),B=_t({className:"ehx-auth-mono",rows:2,onInput:()=>{const U=gd(B.value);let ee=0;if(U.ipb_member_id&&(O.value=U.ipb_member_id,ee+=1),U.ipb_pass_hash&&(V.value=U.ipb_pass_hash,ee+=1),U.igneous)if(Ce(U.igneous))H.value=U.igneous,ee+=1;else{K({title:`${l("auth.msg.rejectedToken")}: ${U.igneous}`,variant:"warning"});return}ee>0&&K({title:`${l("auth.msg.imported")}: ${ee}`,variant:"success"})}}),M=de({checked:A.autoOpenOnFail}),J=de({checked:A.autoReload}),re=de({checked:A.autoSyncEH}),q=de({checked:A.syncFromExHentai}),j=z({label:l("common.save"),variant:"default",size:"sm",onClick:async()=>{const U=O.value.trim(),ee=V.value.trim(),pe=H.value.trim();if(U&&!Le(U)){K({title:l("auth.msg.badId"),variant:"destructive"});return}if(ee&&!Me(ee)){K({title:l("auth.msg.badHash"),variant:"destructive"});return}if(pe&&!Ce(pe)){K({title:`${l("auth.msg.badIgneous")}: ${pe}`,variant:"destructive"});return}const _e=Ct({ipb_member_id:U,ipb_pass_hash:ee,igneous:pe,autoOpenOnFail:M.getAttribute("aria-checked")==="true",autoReload:J.getAttribute("aria-checked")==="true",autoSyncEH:re.getAttribute("aria-checked")==="true",syncFromExHentai:q.getAttribute("aria-checked")==="true"});await $t(_e),Ft(),Dr(!1),K({title:l("auth.msg.saved"),variant:"success"}),window.setTimeout(()=>location.reload(),200)}}),se=p("div",{className:"ehx-auth-actions-right"},[A.ipb_member_id?z({label:l("common.restore"),variant:"secondary",size:"sm",onClick:async()=>{await $t(A),Ft(),K({title:l("auth.msg.restored"),variant:"success"}),window.setTimeout(()=>location.reload(),200)}}):null,j]);return p("div",{className:"ehx-auth-adv"},[xt({label:l("auth.importLabel"),control:B}),p("div",{className:"ehx-auth-grid2"},[xt({label:l("auth.memberId"),control:O}),xt({label:l("auth.igneous"),control:H})]),xt({label:l("auth.passHash"),control:V}),p("div",{className:"ehx-auth-toggles"},[p("div",{className:"ehx-auth-row"},[p("span",{},[l("auth.autoOpen")]),M]),p("div",{className:"ehx-auth-row"},[p("span",{},[l("auth.autoReload")]),J]),p("div",{className:"ehx-auth-row"},[p("span",{},[l("auth.syncEH")]),re]),p("div",{className:"ehx-auth-row"},[p("span",{},[l("auth.syncEx")]),q])]),p("div",{className:"ehx-auth-actions"},[$a({text:()=>oi({...at(),ipb_member_id:O.value.trim(),ipb_pass_hash:V.value.trim(),igneous:H.value.trim()}),label:"JSON",write:U=>{ut(U)}}),se])])}function N(){if(c&&(c.remove(),c=null),u=null,d=null,!r)return;const A=at(),O=f(),H=i?`auth.status.${i}`:"auth.status.manual";u=p("div",{className:"ehx-auth-update-slot"}),m();const B=[p("div",{className:"ehx-auth-head"},[p("div",{},[p("div",{className:"ehx-auth-title-row"},[p("div",{className:"ehx-auth-title"},[l("auth.title")]),!O&&A.ipb_member_id?Dt({text:`#${A.ipb_member_id}`,variant:"secondary"}):null]),p("div",{className:"ehx-auth-sub"},[l(O?H:"auth.status.manual")])]),z({label:"",icon:"x",variant:"ghost",size:"icon",ariaLabel:l("common.close"),onClick:h})])];if(O)B.push(E(),u,p("div",{className:"ehx-auth-links"},[z({label:l("auth.forum"),variant:"ghost",size:"sm",onClick:()=>{Mr(location.href),location.href="https://forums.e-hentai.org/index.php?act=Login"}}),A.ipb_member_id?z({label:l("common.restore"),variant:"ghost",size:"sm",onClick:async()=>{await $t(A),Ft(),K({title:l("auth.msg.restored"),variant:"success"}),window.setTimeout(()=>location.reload(),200)}}):null,z({label:l("settings.btn"),variant:"ghost",size:"sm",onClick:()=>{I(),fo("appearance")}}),z({label:l("auth.advanced"),variant:"ghost",size:"sm",onClick:()=>{o=!o,N()}})])),o&&B.push(D());else{const M=me()==="exhentai";d=de({checked:Ot(je),onChange:q=>{mr(je,q)}});const J=z({label:l(M?"menu.toEH":"menu.toEx"),variant:"outline",size:"sm",onClick:()=>{const q=M?"e-hentai.org":"exhentai.org";location.href=`https://${q}${location.pathname}${location.search}${location.hash}`}});J.style.width="100%";const re=z({label:l("settings.openHub"),variant:"default",size:"sm",onClick:()=>{I(),fo("appearance")}});if(re.style.width="100%",B.push(p("div",{className:"ehx-auth-quick"},[p("div",{className:"ehx-auth-row ehx-auth-row--strong"},[p("span",{},[l("settings.shadcn.enable")]),d]),J]),re,u,p("div",{className:"ehx-auth-links"},[z({label:l("auth.switchAccount"),variant:"ghost",size:"sm",onClick:()=>{a=!a,N()}}),z({label:l("auth.advanced"),variant:"ghost",size:"sm",onClick:()=>{o=!o,N()}})])),a){const q=z({label:l("auth.forum"),variant:"outline",size:"sm",onClick:()=>{Mr(location.href),location.href="https://forums.e-hentai.org/index.php?act=Login"}});q.style.width="100%",B.push(p("div",{className:"ehx-auth-relogin"},[E(),q]))}o&&B.push(D())}c=p("section",{className:"ehx-auth-panel",role:"dialog","aria-modal":"false"},B),t.insertBefore(c,n)}function R(A){A&&(i=A),Pr("auth-dock"),r=!0,y(),N(),_||(window.addEventListener("keydown",g),document.addEventListener("pointerdown",v),_=!0)}function I(){r&&(r=!1,o=!1,a=!1,y(),N(),_&&(window.removeEventListener("keydown",g),document.removeEventListener("pointerdown",v),_=!1))}return wr("auth-dock",I),Ma(()=>{d&&d.isConnected&&bt(d,Ot(je))}),n.addEventListener("click",()=>{r?h():R(i??"manual")}),t.appendChild(n),e.appendChild(t),y(),{setWarning(A){const O=i!==A;i=A,y(),r&&O&&N()},setUpdateInfo(A){s=A,r&&u&&m()},open:R,close:I,rerender(){y(),r&&N()}}}const Cd=/Your IP address has been temporarily banned|This IP address has been temporarily banned|excessive request rate/i,gn=[];let Hr=0,$d=0,ci=0,Ed=500,Td=2,di=0;function Ad(e){return e.length<4e3&&Cd.test(e)}function Nd(){const e=Date.now();if(!(e-di<15e3)){di=e,Ts("queue","Rate limit or temporary IP ban response detected");try{K({title:"ExHentai rate limit detected — slowing requests",variant:"destructive",duration:6e3})}catch{}}}function zr(){if(Hr>=Td||gn.length===0)return;const e=Date.now(),t=Math.max(0,Ed-(e-ci));if(t>0){window.setTimeout(zr,t);return}gn.sort((r,o)=>o.priority-r.priority||r.seq-o.seq);const n=gn.shift();n&&(Hr+=1,ci=Date.now(),Nt({method:n.opts.method??"GET",url:n.opts.url,headers:n.opts.headers,data:n.opts.data,withCredentials:n.opts.withCredentials??!0,timeout:n.opts.timeout??15e3}).then(r=>{const o=r.responseText||"";if(Ad(o)){Nd(),n.reject(new Error("Rate limited by server"));return}n.resolve({status:r.status,text:o,finalUrl:r.finalUrl||n.opts.url})}).catch(r=>{n.reject(r instanceof Error?r:new Error("Request failed"))}).finally(()=>{Hr-=1,zr()}))}function Ie(e){return new Promise((t,n)=>{gn.push({opts:e,priority:e.priority??5,seq:++$d,resolve:t,reject:n}),zr()})}function Et(e){return new DOMParser().parseFromString(e,"text/html")}const Or="gallery.autopager",Re={infiniteList:!0,moreThumbs:!0,commentPauseControl:!0,prefetchNext:!0,maxPages:0,delayMs:400,liveUrlUpdate:!1,adsBeGone:!0,fullWidth:!1};function ui(e,t,n,r){return typeof e!="number"||!Number.isFinite(e)?r:Math.max(t,Math.min(n,Math.round(e)))}function ft(e,t){return typeof e=="boolean"?e:t}function pi(e){const t=e&&typeof e=="object"?e:{};return{infiniteList:ft(t.infiniteList,Re.infiniteList),moreThumbs:ft(t.moreThumbs,Re.moreThumbs),commentPauseControl:ft(t.commentPauseControl,Re.commentPauseControl),prefetchNext:ft(t.prefetchNext,Re.prefetchNext),maxPages:ui(t.maxPages,0,500,Re.maxPages),delayMs:ui(t.delayMs,150,5e3,Re.delayMs),liveUrlUpdate:ft(t.liveUrlUpdate,Re.liveUrlUpdate),adsBeGone:ft(t.adsBeGone,Re.adsBeGone),fullWidth:ft(t.fullWidth,Re.fullWidth)}}function $e(){return pi(Xt(Or,Re))}function it(e){const t=pi({...$e(),...e});return In(Or,Re,t),t}function Ld(e){if(e)return e;if(typeof location<"u"&&typeof location.href=="string")return location.href}function Md(e,t){if(!e)return null;const n=e.trim();if(!n||n==="#"||/^javascript:/i.test(n))return null;const r=Ld(t);if(r)try{const o=new URL(n,r);o.hash="";const a=new URL(r);return a.hash="",o.href===a.href?null:o.href}catch{}return t&&n===t.trim()?null:n}function _i(e,t,n){for(const r of t){const o=e.querySelectorAll(r);for(let a=0;a<o.length;a+=1){const i=o[a];if(!i)continue;const s=typeof i.getAttribute=="function"?i.getAttribute("href"):i.href,c=Md(s,n);if(c)return c}}return null}const Id=["#dnext","#unext",'.searchnav a[href*="next="]',".ptt td.ptds + td > a",".ptt td:last-child > a"],Rd=[".ptt td.ptds + td > a",".ptt td:last-child > a"];function fi(e,t){return _i(e,Id,t)}function hi(e,t){return _i(e,Rd,t)}function Dd(e,t){return t==="t"?Array.from(e.querySelectorAll(".itg.gld > .gl1t")):Array.from(e.querySelectorAll("table.itg > tbody > tr")).filter(r=>!(r.querySelector("th")||r.classList?.contains("itd")||r.querySelector(".itd")||!r.children||r.children.length<=1))}function gi(e){const t=Array.from(e.querySelectorAll("#gdt > a"));return t.length>0?t:Array.from(e.querySelectorAll("#gdt > .gdtm, #gdt > .gdtl"))}function qr(e){return e.querySelectorAll("#cdiv > .c1").length}function mi(e){return/^#(?:comments|c\d+)$/i.test(e)}function Hd(e,t){const n=/\/g\/(\d+)\/[a-f0-9]+/i.exec(e);if(!n||!n[1])return null;const r=Number(n[1]);if(!Number.isFinite(r)||r<=0)return null;try{const o=new URL(t);return o.searchParams.set("next",String(r+1)),o.searchParams.delete("prev"),o.href}catch{return null}}const bi="ehx-autopager",xi="ehx-ap-host",Br="ehx-abg",vi="ehx-fw-fallback",Fr="data-ehx-fw",zd='iframe[src*="juicyads"] { display: none !important; visibility: hidden !important; }',Od='html[data-ehx-fw="1"] #gdt, html[data-ehx-fw="1"] div.ido { max-width: none !important; margin-left: 16px !important; margin-right: 16px !important; }',qd=`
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
`,yi=`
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
`;function Bd(){return document.head??document.documentElement}function Ur(e,t){const n=Bd();if(!n)return;let r=document.getElementById(e);r?(r.textContent!==t&&(r.textContent=t),document.head&&r.parentElement!==document.head&&document.head.appendChild(r)):(r=document.createElement("style"),r.id=e,r.textContent=t,n.appendChild(r))}function mn(){if(typeof document>"u")return;const e=$e(),t=document.documentElement;t&&(e.fullWidth?t.setAttribute(Fr,"1"):t.removeAttribute(Fr)),e.adsBeGone?Ur(Br,zd):document.getElementById(Br)?.remove(),Ur(vi,Od)}function wi(){typeof document>"u"||(document.documentElement?.removeAttribute(Fr),document.getElementById(Br)?.remove(),document.getElementById(vi)?.remove())}function he(e){try{const t=new URL(e,location.href);return t.hash="",t.href}catch{return e}}function Fd(e){const t=e.tagName==="TABLE"?e:e.closest("table"),n=t?Array.from(t.querySelectorAll("tr")):[];let r=0;for(const o of n){let a=0;for(let i=0;i<o.children.length;i+=1){const s=o.children[i];a+=s&&typeof s.colSpan=="number"&&s.colSpan>0?s.colSpan:1}if(a>r&&(r=a),r>=4&&o.querySelector("th"))break}return r>0?r:4}function Pi(e){window.dispatchEvent(new CustomEvent("ehx:page-appended",{detail:{pageNum:e}}))}function Ud(){const e=$e();if(!e.infiniteList)return()=>{};const t=So(document);if(!t)return()=>{};const n=t,r=n==="t"?document.querySelector(".itg.gld"):document.querySelector("table.itg > tbody")??document.querySelector("table.itg");if(!r)return()=>{};const o=r;pt({mode:"adopted"}),ve(bi,yi),Ur(xi,qd);const a=n==="t"?o:o.closest("table")??o,i=p("div",{className:"ehx-ap-sentinel"});i.setAttribute("aria-hidden","true"),a.insertAdjacentElement("afterend",i);const s=new Set([he(location.href)]),c=[],u=[],d=new Set;let _=fi(document,location.href),f=1,h=0,g=!1,v=!1,y=!_,m=!1,E=0,D=null,N=null,R=location.href,I=null,A=null,O=null;function H(){D!==null&&(window.clearTimeout(D),D=null)}function V(){N!==null&&(window.clearTimeout(N),N=null)}function B(){for(const w of c)w.link.textContent=`${l("ap.page")} ${w.pageNum}`,w.btnTop.textContent=l("ap.top"),w.btnPrev.textContent=l("ap.prev"),w.btnNext.textContent=l("ap.next"),w.btnBottom.textContent=l("ap.bottom"),w.btnPause.textContent=l(g?"ap.resume":"ap.pause"),w.btnPause.setAttribute("aria-pressed",String(g)),w.btnPause.classList.toggle("ehx-ap-btn--primary",g)}function M(w,x){const S=p("a",{className:"ehx-ap-sep-link",href:x},[`${l("ap.page")} ${w}`]),C=p("button",{type:"button",className:"ehx-ap-btn",onClick:()=>{window.scrollTo({top:0,behavior:"smooth"})}},[l("ap.top")]),L=p("button",{type:"button",className:"ehx-ap-btn",onClick:()=>{const oe=c.findIndex(te=>te.pageNum===w),G=oe>0?c[oe-1]:void 0;G?G.wrapper.scrollIntoView({behavior:"smooth",block:"start"}):a.scrollIntoView({behavior:"smooth",block:"start"})}},[l("ap.prev")]),F=p("button",{type:"button",className:"ehx-ap-btn",onClick:()=>{const oe=c.findIndex(te=>te.pageNum===w),G=oe>=0?c[oe+1]:void 0;G?G.wrapper.scrollIntoView({behavior:"smooth",block:"start"}):window.scrollTo({top:document.documentElement.scrollHeight,behavior:"smooth"})}},[l("ap.next")]),Y=p("button",{type:"button",className:"ehx-ap-btn",onClick:()=>{window.scrollTo({top:document.documentElement.scrollHeight,behavior:"smooth"})}},[l("ap.bottom")]),$=p("button",{type:"button",className:g?"ehx-ap-btn ehx-ap-btn--primary":"ehx-ap-btn",onClick:()=>{g=!g,B(),!g&&!y&&pe()}},[l(g?"ap.resume":"ap.pause")]);$.setAttribute("aria-pressed",String(g));const T=It([S,p("div",{className:"ehx-ap-sep-actions"},[C,L,F,Y,$])],{theme:"dark",className:"ehx-ap-sep"});T.setAttribute("role","region"),T.setAttribute("aria-label",`${l("ap.page")} ${w}`);let W=T;if(n!=="t"){const oe=p("td",{className:"ehx-ap-sep-cell"},[T]);oe.colSpan=Fd(o),W=p("tr",{},[oe])}return{wrapper:W,bar:T,link:S,btnTop:C,btnPrev:L,btnNext:F,btnBottom:Y,btnPause:$,pageNum:w}}function J(){const w=$e();return w.maxPages>0&&h>=w.maxPages}function re(w){if(!$e().prefetchNext||m||g||y||J())return;const S=he(w);s.has(S)||I&&he(I.url)===S||A!==w&&(A=w,O=Ie({url:w,priority:2}).then(C=>{if(m||C.status<200||C.status>=300)return null;const L={url:w,html:C.text};return A===w&&(I=L),L}).catch(()=>null).finally(()=>{A===w&&(A=null,O=null)}))}let q=null;if(e.liveUrlUpdate&&typeof IntersectionObserver<"u"){const w=new Set,x=()=>{if(N=null,m||w.size===0)return;let C=null;for(const F of w){if(!F.isConnected){w.delete(F);continue}const Y=F.getBoundingClientRect();if(Y.bottom<0)continue;const $=F.getAttribute("href")??"";(!C||Y.top<C.top)&&(C={el:F,top:Y.top,href:$})}if(!C)return;const L=Hd(C.href,location.href);if(L&&L!==R){R=L;try{history.replaceState(null,"",L)}catch{}}};q=new IntersectionObserver(C=>{for(const L of C)L.isIntersecting?w.add(L.target):w.delete(L.target);N===null&&(N=window.setTimeout(x,200))},{threshold:.1});const S=C=>{if(!q)return;const L=C.querySelectorAll('a[href*="/g/"]');for(let F=0;F<L.length;F+=1){const Y=L[F];!Y||d.has(Y)||(d.add(Y),q.observe(Y))}};S(o),o.__ehxObserveLinks=S}function j(w){const x=o.__ehxObserveLinks;x&&x(w)}async function se(w){const x=he(w);if(I&&he(I.url)===x){const C=I.html;return I=null,C}if(A===w&&O){const C=await O;if(C&&he(C.url)===x)return I=null,C.html}const S=await Ie({url:w,priority:4});return S.status<200||S.status>=300?null:S.text}let U=!1;async function ee(){if(m||g||v||y||!_)return;if(J()){y=!0;return}const w=$e(),x=Math.max(0,w.delayMs-(Date.now()-E));if(x>0){D===null&&(D=window.setTimeout(()=>{D=null,ee()},x));return}const S=_,C=he(S);if(s.has(C)){y=!0;return}v=!0,s.add(C);try{const L=await se(S);if(m)return;if(!L){y=!0;return}const F=Et(L),Y=Dd(F,n);if(Y.length===0){y=!0;return}f+=1,h+=1;const $=M(f,S);c.push($),o.appendChild($.wrapper);for(const T of Y){const W=document.importNode(T,!0);o.appendChild(W),u.push(W),j(W)}_=fi(F,S),(!_||s.has(he(_))||J())&&(y=!0),Pi(f),!y&&_&&re(_)}catch{s.delete(C),g=!0,B()}finally{v=!1,E=Date.now(),U&&!g&&!y&&!m&&pe()}}function pe(){if(!(m||g||v||y||!_)){if(J()){y=!0;return}ee()}}let _e=null;typeof IntersectionObserver<"u"&&(_e=new IntersectionObserver(w=>{for(const x of w)U=x.isIntersecting,x.isIntersecting&&pe()},{rootMargin:"0px 0px 600px 0px"}),_e.observe(i)),_&&!y&&e.prefetchNext&&re(_);const P=zt(B);return()=>{m=!0,H(),V(),P(),_e?.disconnect(),q?.disconnect(),delete o.__ehxObserveLinks,i.remove();for(const w of c)w.wrapper.remove();for(const w of u)w.remove();document.getElementById(xi)?.remove()}}function jd(){const e=$e();if(!e.moreThumbs&&!e.commentPauseControl)return()=>{};const t=document.querySelector("#gdt");if(!t)return()=>{};const n=document.querySelector("table.ptb"),r=new Set([he(location.href)]),o=[];let a=hi(document,location.href),i=gi(document).length,s=qr(document),c=1,u=0,d=mi(location.hash),_=!1,f=!e.moreThumbs||!a,h=!1,g=0,v=null,y=null,m=null,E=null,D=null;function N(){v!==null&&(window.clearTimeout(v),v=null)}let R=null,I=null,A=null,O=null,H=null;function V(){if(!R||!I||!A||!O||!H)return;I.classList.remove("ehx-ap-dot--loading","ehx-ap-dot--paused","ehx-ap-dot--done");let x="";_?(I.classList.add("ehx-ap-dot--loading"),x=l("ap.loading")):d?(I.classList.add("ehx-ap-dot--paused"),x=l("ap.paused")):f?(I.classList.add("ehx-ap-dot--done"),x=l("ap.done")):x=l("ap.loading"),A.textContent=`${x} (${i})`,O.textContent=`${l("ap.comments")} (${s}) ↓`,H.textContent=`${l("ap.resume")} ↑`,H.hidden=!d}if(e.commentPauseControl){pt({mode:"adopted"}),ve(bi,yi);const x=Se();I=p("span",{className:"ehx-ap-dot"}),A=p("span",{});const S=p("span",{className:"ehx-ap-pill-status"},[I,A]);S.setAttribute("aria-live","polite"),O=p("button",{type:"button",className:"ehx-ap-btn",onClick:()=>{pe()}},[`${l("ap.comments")} (${s}) ↓`]),H=p("button",{type:"button",className:"ehx-ap-btn ehx-ap-btn--primary",hidden:!d,onClick:()=>{_e()}},[`${l("ap.resume")} ↑`]),R=p("div",{className:"ehx-ap-pill"},[S,p("div",{className:"ehx-ap-pill-actions"},[O,H])]),R.setAttribute("role","status"),R.setAttribute("aria-label",l("mod.gallery.autopager.name")),x.appendChild(R),V()}function B(){const x=$e();return x.maxPages>0&&u>=x.maxPages}function M(x){const S=$e();if(!S.moreThumbs||!S.prefetchNext||h||d||f||B())return;const C=he(x);r.has(C)||m&&he(m.url)===C||E!==x&&(E=x,D=Ie({url:x,priority:2}).then(L=>{if(h||L.status<200||L.status>=300)return null;const F={url:x,html:L.text};return E===x&&(m=F),F}).catch(()=>null).finally(()=>{E===x&&(E=null,D=null)}))}async function J(x){const S=he(x);if(m&&he(m.url)===S){const L=m.html;return m=null,L}if(E===x&&D){const L=await D;if(L&&he(L.url)===S)return m=null,L.html}const C=await Ie({url:x,priority:4});return C.status<200||C.status>=300?null:C.text}function re(x){if(!t)return;const S=t.querySelector(":scope > .c");for(const C of x){const L=document.importNode(C,!0);S?t.insertBefore(L,S):t.appendChild(L),o.push(L)}}let q=!1;async function j(){if(!e.moreThumbs||h||d||_||f||!a)return;if(B()){f=!0,V();return}const x=$e(),S=Math.max(0,x.delayMs-(Date.now()-g));if(S>0){v===null&&(v=window.setTimeout(()=>{v=null,j()},S));return}const C=a,L=he(C);if(r.has(L)){f=!0,V();return}_=!0,r.add(L),V();const F=(async()=>{try{const Y=await J(C);if(h)return;if(!Y){f=!0;return}const $=Et(Y),T=gi($);if(T.length===0){f=!0;return}re(T),c+=1,u+=1,i+=T.length,s=qr(document),a=hi($,C),(!a||r.has(he(a))||B())&&(f=!0),Pi(c),!f&&a&&!d&&M(a)}catch{r.delete(L),d=!0}finally{_=!1,y=null,g=Date.now(),V(),q&&!d&&!f&&!h&&j()}})();y=F,await F}let se=null;function U(){!e.moreThumbs||!n||se||typeof IntersectionObserver>"u"||(se=new IntersectionObserver(x=>{for(const S of x)q=S.isIntersecting,S.isIntersecting&&j()},{rootMargin:"0px 0px 400px 0px"}),se.observe(n))}function ee(){se&&(se.disconnect(),se=null),q=!1}async function pe(){d=!0,N(),ee(),V(),y&&await y,!h&&(s=qr(document),V(),document.getElementById("cdiv")?.scrollIntoView({behavior:"smooth",block:"start"}))}function _e(){d=!1,V(),t?.scrollIntoView({behavior:"smooth",block:"start"}),f||(U(),a&&M(a))}function P(){mi(location.hash)&&(d=!0,N(),ee(),V())}window.addEventListener("hashchange",P);const w=zt(V);return e.moreThumbs&&!d&&!f&&(U(),a&&e.prefetchNext&&M(a)),()=>{h=!0,N(),ee(),window.removeEventListener("hashchange",P),w();for(const x of o)x.remove();R?.remove()}}let We=null;function Wd(){We&&(We(),We=null),wi()}const Kd={id:Or,name:()=>l("mod.gallery.autopager.name"),description:()=>l("mod.gallery.autopager.desc"),sites:["exhentai","ehentai"],pages:["galleryList","favorites","galleryDetail"],defaultEnabled:!0,early(){mn()},mount(e){We&&(We(),We=null),mn();const t=Co(e.page)?Ud():e.page==="galleryDetail"?jd():()=>{};We=t,e.onCleanup(()=>{We===t&&(We=null),t(),wi()})},unmount(){Wd()}},jr=new Map,ki="core.favcats.v1",Si=["#71717a","#ef4444","#f97316","#eab308","#22c55e","#84cc16","#06b6d4","#3b82f6","#a855f7","#ec4899"];function Gd(){return me()==="exhentai"?"https://exhentai.org/api.php":"https://api.e-hentai.org/api.php"}function De(e){const t=e.match(/\/(?:g|mpv)\/(\d+)\/([a-f0-9]+)/i);if(!t||!t[1]||!t[2])return null;const n=Number.parseInt(t[1],10);if(!Number.isFinite(n)||n<=0)return null;const r=t[2].toLowerCase();return{gid:n,token:r,key:`${n}.${r}`}}function Ci(e){const t=e.match(/(-?\d+)px\s+(-?\d+)px/);if(!t||!t[1]||!t[2])return null;const n=Number.parseInt(t[1],10),r=Number.parseInt(t[2],10);if(!Number.isFinite(n)||!Number.isFinite(r))return null;const o=Math.abs(r)>=15?.5:0,a=5-Math.abs(n)/16-o;return Math.max(0,Math.min(5,Math.round(a*2)/2))}function $i(e,t){return jr.get(`${e}.${t.toLowerCase()}`)??null}async function bn(e){const t=new Map,n=[];for(const o of e){const a=`${o.gid}.${o.token.toLowerCase()}`,i=jr.get(a);i?t.set(a,i):n.some(([s])=>s===o.gid)||n.push([o.gid,o.token])}const r=Gd();for(let o=0;o<n.length;o+=25){const a=n.slice(o,o+25),i=await Ie({method:"POST",url:r,headers:{"Content-Type":"application/json"},data:JSON.stringify({method:"gdata",gidlist:a,namespace:1}),priority:4});if(!(i.status<200||i.status>=300))try{const s=JSON.parse(i.text);for(const c of s.gmetadata??[]){if(!c||c.error||typeof c.gid!="number")continue;const u=`${c.gid}.${(c.token||"").toLowerCase()}`;jr.set(u,c),t.set(u,c)}}catch{}}return t}async function Vd(e){const n=`${location.origin}/gallerypopups.php?gid=${e.gid}&t=${encodeURIComponent(e.token)}&act=addfav`,r=new URLSearchParams({favcat:String(e.favcat),favnote:e.favnote??"",apply:e.favcat==="favdel"?"Apply Changes":"Add to Favorites",update:"1"}),o=await Ie({method:"POST",url:n,headers:{"Content-Type":"application/x-www-form-urlencoded"},data:r.toString(),priority:12});return{ok:o.status>=200&&o.status<400,html:o.text}}function Wr(){const e=Array.from({length:10},(n,r)=>`Favorites ${r}`),t=Qe(ki,e);return!Array.isArray(t)||t.length!==10?e:t.map((n,r)=>typeof n=="string"&&n.trim()?n.trim():`Favorites ${r}`)}function Ei(e){e.length===10&&Ze(ki,e)}function Ti(e=document){const t=Array.from(e.querySelectorAll(".ido > .nosel > .fp"));if(t.length>=10){const r=t.slice(0,10).map((o,a)=>{const i=o.querySelectorAll("div");return i[i.length-1]?.textContent?.trim()||`Favorites ${a}`});return Ei(r),r}const n=Array.from({length:10},(r,o)=>e.querySelector(`input[name="favorite_${o}"]`));if(n.every(Boolean)){const r=n.map((o,a)=>o?.value.trim()||`Favorites ${a}`);return Ei(r),r}return null}const Yd=/(?:^|[^a-f0-9])([a-f0-9]{40})(?:[^a-f0-9]|$)/i,Ai=/https?:\/\/[^\s<>"'`]+/gi;function Xd(e){if(!e)return null;const n=e.match(Yd)?.[1];return n?`magnet:?xt=urn:btih:${n.toLowerCase()}`:null}function Jd(e,t){if(!Number.isFinite(e)||!Number.isFinite(t)||t<=0||e<0)return null;const n=Math.round(e/t*1e3)/1e3;let r;return n>=10?r="masterwork":n>=5?r="excellent":n>=2.5?r="good":n>=1?r="average":r="low",{ratio:n,tier:r}}function Ni(e){return e?e.split(",").map(t=>t.trim().toLowerCase()).filter(Boolean):[]}function Qd(e,t,n,r){const o=Ni(n);if(o.length>0){const i=e.trim().toLowerCase();if(i&&o.includes(i))return!0}const a=Ni(r);if(a.length>0){const i=t.toLowerCase();if(a.some(s=>i.includes(s)))return!0}return!1}function Zd(e){let t=e,n="";for(;t.length>0;){const r=t[t.length-1];if(r==="."||r===","||r===";"||r===":"||r==="!"||r==="?"){n=r+n,t=t.slice(0,-1);continue}if(r===")"){const o=(t.match(/\(/g)??[]).length;if((t.match(/\)/g)??[]).length>o){n=r+n,t=t.slice(0,-1);continue}}break}return{clean:t,trailing:n}}function eu(e){if(!e)return[];const t=[];let n=0;Ai.lastIndex=0;let r;for(;(r=Ai.exec(e))!==null;){const o=r[0],a=r.index;a>n&&t.push({type:"text",value:e.slice(n,a)});const{clean:i,trailing:s}=Zd(o);i.length>0&&/^https?:\/\/.+/.test(i)?(t.push({type:"url",value:i}),s&&t.push({type:"text",value:s})):t.push({type:"text",value:o}),n=a+o.length}return n<e.length&&t.push({type:"text",value:e.slice(n)}),t}function tu(e,t){const n=t==="exhentai"?"exhentai.org":"e-hentai.org";try{const r=new URL(e);return r.protocol="https:",r.host=n,r.toString()}catch{return`https://${n}/`}}const Kr="data-ehx-linkified",nu=new Set(["A","SCRIPT","STYLE","CODE","PRE","TEXTAREA"]);function Li(e){if(!e)return Number.NaN;const t=e.replace(/[^\d]/g,"");return t?Number.parseInt(t,10):Number.NaN}function ru(e){switch(e){case"masterwork":return l("enh.tierMasterwork");case"excellent":return l("enh.tierExcellent");case"good":return l("enh.tierGood");case"average":return l("enh.tierAverage");case"low":return l("enh.tierLow")}}function ou(e){switch(e){case"masterwork":case"excellent":return"success";case"good":return"default";case"average":return"warning";case"low":return"destructive"}}function au(e){const t=[],n=[],r=[];let o=null;if(e.commentUrlLinks){const a=Array.from(document.querySelectorAll(".c6"));for(const i of a){if(i.hasAttribute(Kr))continue;i.setAttribute(Kr,"1"),n.push(i);const s=document.createTreeWalker(i,NodeFilter.SHOW_TEXT),c=[];let u;for(;u=s.nextNode();){if(!(u instanceof Text)||!u.nodeValue||!/https?:\/\//i.test(u.nodeValue))continue;let d=u.parentElement,_=!1;for(;d&&d!==i;){if(nu.has(d.tagName)){_=!0;break}d=d.parentElement}_||c.push(u)}for(const d of c){const _=d.parentNode;if(!_)continue;const f=eu(d.nodeValue??"");if(!f.some(v=>v.type==="url"))continue;const h=[],g=document.createDocumentFragment();for(const v of f)if(v.type==="url"){const y=document.createElement("a");y.href=v.value,y.textContent=v.value,y.target="_blank",y.rel="noopener noreferrer",h.push(y),g.appendChild(y)}else{const y=document.createTextNode(v.value);h.push(y),g.appendChild(y)}_.replaceChild(g,d),t.push({parent:_,original:d,inserted:h})}}}if(e.commentHideUsers.trim()||e.commentHideKeywords.trim()){const a=Array.from(document.querySelectorAll(".c1"));for(const i of a){const s=i.querySelector(".c3 a")?.textContent??i.querySelector(".c3")?.textContent??"",c=i.querySelector(".c6")?.textContent??"";Qd(s,c,e.commentHideUsers,e.commentHideKeywords)&&(r.push({node:i,prevDisplay:i.style.display}),i.style.display="none")}}if(e.alternativeRating){const a=Li(document.getElementById("favcount")?.textContent),i=Li(document.getElementById("rating_count")?.textContent),s=document.getElementById("rating_label"),c=Jd(a,i);if(s&&c){const u=c.ratio.toFixed(c.ratio>=10?1:2),d=`${ru(c.tier)} · ${u}x`,_=Dt({text:d,variant:ou(c.tier),title:`Favs / Ratings = ${a} / ${i} (${u})`});o=It([_],{theme:"dark"}),o.style.display="inline-flex",o.style.marginLeft="6px",o.style.verticalAlign="middle",s.insertAdjacentElement("afterend",o)}}return()=>{for(const a of t){if(!a.parent.isConnected)continue;const i=a.inserted[0];if(!(!i||i.parentNode!==a.parent)){a.parent.insertBefore(a.original,i);for(const s of a.inserted)s.parentNode===a.parent&&a.parent.removeChild(s)}}for(const a of n)a.removeAttribute(Kr);for(const a of r)a.node.style.display=a.prevDisplay;o?.remove(),o=null}}const iu="ehx-enh-hover",ht=12,su=.4,lu=4,cu=`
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
`;function du(e){const t=e.closest(".gl1t, #gdt > a, #gdt > div");if(!t)return null;const n=e instanceof HTMLImageElement?e:t.querySelector("img");if(n){const o=n.currentSrc||n.getAttribute("src")||"";if(o)return{src:o,host:t}}const r=t.matches('[style*="background"]')?t:t.querySelector('[style*="background"]');if(r){const a=(r.style.backgroundImage||r.style.background||"").match(/url\(["']?([^"')]+)["']?\)/i);if(a?.[1])return{src:a[1],host:t}}return null}function uu(e){ve(iu,cu);const t=Se(),n=p("img",{className:"ehx-hp-img",alt:""}),r=p("div",{className:"ehx-hp-hud"}),o=p("div",{className:"ehx-hp-box",hidden:!0},[n,r]);t.appendChild(o);let a=null,i=null,s=null,c=!1,u=!1,d=1,_=340,f=440,h=0,g=0,v=0,y=0,m=!1,E=0,D=0,N=0,R=0,I=!1;const A=()=>{const x=Math.round(d*100);r.textContent=`${x}% · ${u?"Cover":"Contain"}`},O=()=>{const x=Math.max(120,window.innerWidth-ht*2),S=Math.max(120,window.innerHeight-ht*2),C=Math.min(x,Math.max(160,Math.round(_*d))),L=Math.min(S,Math.max(160,Math.round(f*d))),F=Math.max(ht,Math.min(h,window.innerWidth-C-ht)),Y=Math.max(ht,Math.min(g,window.innerHeight-L-ht));o.style.width=`${C}px`,o.style.height=`${L}px`,o.style.left=`${Math.round(F)}px`,o.style.top=`${Math.round(Y)}px`,h=F,g=Y,A()},H=(x,S)=>{const L=Math.round(_*d),F=Math.round(f*d);h=x+18+L<window.innerWidth-ht?x+18:x-18-L,g=S-Math.round(F/2),O()},V=()=>{a!==null&&(window.clearTimeout(a),a=null),i!==null&&(window.clearTimeout(i),i=null)},B=()=>{V(),c=!1,s=null,m=!1,o.classList.remove("ehx-hp-box--drag"),o.hidden=!0},M=(x,S)=>{s=S,d=1,u=!1,n.classList.remove("ehx-hp-img--cover"),n.src=x,o.hidden=!1,c=!0,H(v,y)},J=x=>{const S=x.target;if(!S)return;const C=du(S);if(!C)return;if(C.host===s&&c){i!==null&&(window.clearTimeout(i),i=null);return}if(C.host===s&&a!==null)return;V(),s=C.host,v=x.clientX,y=x.clientY;const L=Math.max(0,e.hoverPreviewDelayMs);a=window.setTimeout(()=>{a=null,M(C.src,C.host)},L)},re=x=>{v=x.clientX,y=x.clientY},q=x=>{if(!s)return;const S=x.relatedTarget;if(!(S&&s.contains(S))&&!I){if(!c){V(),s=null;return}i!==null&&window.clearTimeout(i),i=window.setTimeout(()=>{I||B()},120)}},j=x=>{if(!c)return;x.preventDefault();const S=x.deltaY<0?1:-1;d=Math.max(su,Math.min(lu,d*Math.pow(1.2,S))),O()},se=x=>{if(c){if(x.key==="Escape"){x.preventDefault(),B();return}if(x.code==="Space"||x.key===" "){const S=document.activeElement;if(S instanceof HTMLInputElement||S instanceof HTMLTextAreaElement||S instanceof HTMLSelectElement||S instanceof HTMLElement&&S.isContentEditable)return;x.preventDefault(),u=!u,n.classList.toggle("ehx-hp-img--cover",u),A()}}},U=()=>{I=!0,i!==null&&(window.clearTimeout(i),i=null)},ee=()=>{I=!1,c&&!m&&B()},pe=x=>{x.button!==0||!c||(x.preventDefault(),m=!0,E=x.clientX,D=x.clientY,N=h,R=g,o.classList.add("ehx-hp-box--drag"),o.setPointerCapture?.(x.pointerId))},_e=x=>{m&&(h=N+(x.clientX-E),g=R+(x.clientY-D),O())},P=x=>{m&&(m=!1,o.classList.remove("ehx-hp-box--drag"),o.releasePointerCapture?.(x.pointerId))},w=()=>{if(!c||n.naturalWidth<=0||n.naturalHeight<=0)return;const x=n.naturalWidth/n.naturalHeight;x>=1?(_=Math.min(480,Math.max(300,Math.round(320*x))),f=Math.round(_/x)):(f=Math.min(520,Math.max(320,440)),_=Math.round(f*x)),O()};return n.addEventListener("load",w),o.addEventListener("mouseenter",U),o.addEventListener("mouseleave",ee),o.addEventListener("pointerdown",pe),o.addEventListener("pointermove",_e),o.addEventListener("pointerup",P),o.addEventListener("pointercancel",P),document.addEventListener("mouseover",J,!0),document.addEventListener("mousemove",re,!0),document.addEventListener("mouseout",q,!0),document.addEventListener("keydown",se,!0),window.addEventListener("wheel",j,{passive:!1}),()=>{B(),n.removeEventListener("load",w),o.removeEventListener("mouseenter",U),o.removeEventListener("mouseleave",ee),o.removeEventListener("pointerdown",pe),o.removeEventListener("pointermove",_e),o.removeEventListener("pointerup",P),o.removeEventListener("pointercancel",P),document.removeEventListener("mouseover",J,!0),document.removeEventListener("mousemove",re,!0),document.removeEventListener("mouseout",q,!0),document.removeEventListener("keydown",se,!0),window.removeEventListener("wheel",j),o.remove()}}const pu="ehx-enh-mpv-light",_u="ehx-enh-mpv-shadow",Ut="data-ehx-mpv-fit",fu=`
html[${Ut}="height"] #pane_images img {
  max-height: 100vh !important;
  width: auto !important;
  max-width: 100vw !important;
  object-fit: contain;
}

html[${Ut}="width"] #pane_images img {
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
`,hu=`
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
`;function xn(){const e=Array.from(document.querySelectorAll('#pane_images > .mi0, #pane_images > div[id^="image_"]'));return e.length>0?e:Array.from(document.querySelectorAll("#pane_images img"))}function Gr(e){if(e.length===0)return 0;const t=window.innerHeight*.35;let n=0,r=Number.POSITIVE_INFINITY;for(let o=0;o<e.length;o++){const a=e[o];if(!a)continue;const i=a.getBoundingClientRect(),s=Math.abs(i.top-t);if(i.top<=t&&i.bottom>=t)return o;s<r&&(r=s,n=o)}return n}function gu(e){if(!(e instanceof HTMLElement))return!1;const t=e.tagName;return t==="INPUT"||t==="TEXTAREA"||t==="SELECT"||e.isContentEditable}function mu(){ve(_u,hu);const e=Se(),t=document.createElement("style");t.id=pu,t.textContent=fu,(document.head??document.documentElement).appendChild(t);let n="height";document.documentElement.setAttribute(Ut,n);const r=p("span",{className:"ehx-mpv-page",textContent:"1 / 1"}),o=z({label:l("enh.fitHeight"),variant:"outline",size:"sm",onClick:()=>{n=n==="height"?"width":"height",document.documentElement.setAttribute(Ut,n);const m=o.querySelector("span");m&&(m.textContent=l(n==="height"?"enh.fitHeight":"enh.fitWidth"))}}),a=()=>{const m=xn(),E=Gr(m),D=m[E];if(!D)return;const N=D.querySelector('a[onclick*="reload"], .mimg ~ a, a.mr');if(N){N.click();return}const R=D instanceof HTMLImageElement?D:D.querySelector("img");if(R?.src)try{const I=new URL(R.src);I.searchParams.set("ehx_r",String(Date.now())),R.src=I.toString()}catch{}},i=()=>{document.fullscreenElement?document.exitFullscreen?.():document.documentElement.requestFullscreen?.()},s=z({label:l("reader.reload"),variant:"ghost",size:"sm",onClick:a}),c=z({label:l("reader.fullscreen"),variant:"ghost",size:"sm",onClick:i}),u=p("div",{className:"ehx-mpv-bar"},[r,o,s,c]);e.appendChild(u);const d=()=>{const m=xn(),E=Math.max(1,m.length),D=Math.min(E,Gr(m)+1);r.textContent=`${D} / ${E}`},_=m=>{const E=xn();if(E.length===0)return;const D=Math.max(0,Math.min(E.length-1,m));E[D]?.scrollIntoView({behavior:"auto",block:"start"}),d()},f=m=>{if(m.ctrlKey||m.metaKey||m.altKey||gu(m.target))return;const E=xn(),D=Gr(E);switch(m.key){case"ArrowRight":case" ":m.preventDefault(),E.length>0?_(D+1):window.scrollBy(0,window.innerHeight*.9);break;case"ArrowLeft":case"Backspace":m.preventDefault(),E.length>0?_(D-1):window.scrollBy(0,-window.innerHeight*.9);break;case"Home":m.preventDefault(),_(0);break;case"End":m.preventDefault(),_(E.length-1);break;case"f":case"F":m.preventDefault(),i();break;case"r":case"R":m.preventDefault(),a();break}};let h=null;const g=()=>{h===null&&(h=window.requestAnimationFrame(()=>{h=null,d()}))},v=document.getElementById("pane_images"),y=v?new MutationObserver(()=>{d()}):null;return v&&y&&y.observe(v,{childList:!0}),window.addEventListener("scroll",g,{passive:!0}),document.addEventListener("keydown",f),d(),()=>{window.removeEventListener("scroll",g),document.removeEventListener("keydown",f),h!==null&&(window.cancelAnimationFrame(h),h=null),y?.disconnect(),u.remove(),t.remove(),document.documentElement.removeAttribute(Ut)}}const bu="ehx-enh-quickfav",xu=`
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
`;function Mi(e){ve(bu,xu),Ti(document);const t=Wr();let n=!1;const r=Fe({placeholder:l("enh.favNote"),ariaLabel:l("enh.favNote")}),o=p("div",{className:"ehx-qf-grid"}),a=[];let i=null;const s=_=>{n=_;for(const f of a)f.disabled=_;u.disabled=_},c=async _=>{if(!n){s(!0);try{if(!(await Vd({gid:e.gid,token:e.token,favcat:_,favnote:_==="favdel"?"":r.value.trim()})).ok){K({title:l("enh.favFailed"),variant:"destructive"}),s(!1);return}const h=_==="favdel"?null:t[_]??`Favorites ${_}`;e.onUpdated?.(_,h),K({title:h?`${l("enh.favSaved")}: ${h}`:l("enh.favSaved"),variant:"success"}),i?.close()}catch{K({title:l("enh.favFailed"),variant:"destructive"}),s(!1)}}};t.forEach((_,f)=>{const h=p("span",{className:"ehx-qf-dot"});h.style.backgroundColor=Si[f]??"#71717a",h.setAttribute("aria-hidden","true");const g=p("button",{type:"button",className:"ehx-qf-cat",onClick:()=>{c(f)}},[h,p("span",{className:"ehx-qf-name",textContent:_})]);a.push(g),o.appendChild(g)});const u=z({label:l("enh.favRemove"),variant:"destructive",size:"sm",onClick:()=>{c("favdel")}}),d=p("div",{},[o,p("div",{className:"ehx-qf-note"},[r])]);return i=Ht({title:l("enh.favTitle"),size:"sm",content:d,footer:[u]}),i.open(),i}function vu(){const e=document.getElementById("gdf"),t=document.getElementById("favoritelink");if(!e&&!t)return()=>{};const n=De(location.href);if(!n)return()=>{};let r=null;const o=i=>{if(i.button!==0||i.ctrlKey||i.shiftKey||i.altKey||i.metaKey)return;const s=i.target;s&&(!s.closest("#favoritelink")&&!s.closest("#gdf")||(i.preventDefault(),i.stopImmediatePropagation(),r?.close(),r=Mi({gid:n.gid,token:n.token,onUpdated:(c,u)=>{const d=document.getElementById("favoritelink");d&&(d.textContent=u?` ${u}`:" Add to Favorites");const _=document.querySelector("#fav .i");_&&(c==="favdel"?(_.style.backgroundImage="",_.style.backgroundColor="",_.removeAttribute("title")):(_.style.backgroundColor=Si[c]??"",u&&(_.title=u)))}})))},a=e??t;return a.addEventListener("click",o,!0),()=>{a.removeEventListener("click",o,!0),r?.close(),r=null}}const yu="ehx-enh-popups",Ii="ehx-enh-popups-light",Ri="data-ehx-arch-btn",wu=`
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
`,Pu=`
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
`;function ku(e){return e?e.match(/popUp\(\s*['"]([^'"]+)['"]/)?.[1]??null:null}function gt(e){try{const t=new URL(e,location.href);return t.protocol!=="https:"&&t.protocol!=="http:"?null:t.toString()}catch{return null}}function Su(e){return ut(e)?Promise.resolve():navigator.clipboard?.writeText?navigator.clipboard.writeText(e):Promise.reject(new Error("Clipboard unavailable"))}function Cu(e){const t=document.createElement("a");t.href=e,t.target="_blank",t.rel="noopener noreferrer",t.setAttribute("download",""),document.body.appendChild(t),t.click(),t.remove()}function $u(e,t){const n=Array.from(e.querySelectorAll("#torrentinfo table")),r=p("div",{className:"ehx-pop-list"});for(const o of n){const a=o.querySelector("a[href]"),i=a?.getAttribute("href")??"",s=gt(i),c=a?.textContent?.trim()||i||"Torrent",u=[];for(const f of Array.from(o.querySelectorAll("td"))){if(f.querySelector("a"))continue;const h=f.textContent?.replace(/\s+/g," ").trim();h&&u.push(h)}const d=p("div",{className:"ehx-pop-actions"});if(s&&(d.appendChild(z({label:l("enh.torrents"),href:s,target:"_blank",variant:"default",size:"sm"})),t)){const f=Xd(s);f&&d.appendChild($a({text:f,label:l("enh.magnet"),copiedLabel:l("common.copied"),variant:"outline",size:"sm",write:Su}))}const _=s?p("a",{href:s,target:"_blank",rel:"noopener noreferrer",className:"ehx-pop-title",textContent:c}):p("div",{className:"ehx-pop-title",textContent:c});r.appendChild(p("div",{className:"ehx-pop-card"},[_,u.length>0?p("div",{className:"ehx-pop-meta"},[...u.map(f=>p("span",{textContent:f}))]):null,d]))}if(r.children.length===0){const o=e.querySelector("#torrentinfo")?.textContent?.trim()||l("tracker.emptyTitle");r.appendChild(p("p",{className:"ehx-pop-muted",textContent:o}))}return r}function Di(e,t,n){const r=p("div",{className:"ehx-pop-list"}),o=e.querySelector("#db")??e.body;if(!o)return r.appendChild(p("p",{className:"ehx-pop-muted",textContent:l("tracker.emptyTitle")})),r;const a=async(c,u,d)=>{const _=gt(c.getAttribute("action")||t)??t,f=new URLSearchParams;for(const h of Array.from(c.querySelectorAll("input")))h.name&&((h.type==="radio"||h.type==="checkbox")&&!h.checked||h.type!=="submit"&&f.append(h.name,h.value));u&&f.append(u,d),n(p("div",{className:"ehx-pop-loading",textContent:l("ts.loading")}));try{const h=await Ie({method:"POST",url:_,headers:{"Content-Type":"application/x-www-form-urlencoded"},data:f.toString(),priority:10}),g=Et(h.text);n(Di(g,h.finalUrl||_,n))}catch{n(p("p",{className:"ehx-pop-muted",textContent:l("auth.msg.networkError")}))}};for(const c of Array.from(o.querySelectorAll("p"))){const u=c.textContent?.replace(/\s+/g," ").trim();if(!u)continue;const d=c.querySelector("a[href]");if(d){const _=gt(d.getAttribute("href")??"");if(_){r.appendChild(z({label:d.textContent?.trim()||_,href:_,target:"_blank",variant:"default",size:"sm"}));continue}}r.appendChild(p("p",{className:"ehx-pop-text",textContent:u}))}const i=Array.from(o.querySelectorAll("form"));if(i.length>0){const c=p("div",{className:"ehx-pop-arch-row"});for(const u of i){const d=p("div",{className:"ehx-pop-card"}),_=Array.from(u.querySelectorAll("strong, div")).map(v=>v.textContent?.replace(/\s+/g," ").trim()).filter((v,y,m)=>!!v&&v.length<120&&m.indexOf(v)===y).slice(0,3);for(const v of _)d.appendChild(p("span",{className:"ehx-pop-muted",textContent:v}));const f=p("div",{className:"ehx-pop-actions"}),h=Array.from(u.querySelectorAll('input[type="submit"]'));for(const v of h)f.appendChild(z({label:v.value||l("enh.archive"),variant:"default",size:"sm",onClick:()=>{a(u,v.name,v.value)}}));const g=Array.from(u.querySelectorAll("a[href]"));for(const v of g){const y=gt(v.getAttribute("href")??"");y&&f.appendChild(z({label:v.textContent?.trim()||"Open",href:y,target:"_blank",variant:"outline",size:"sm"}))}f.children.length>0&&(d.appendChild(f),c.appendChild(d))}c.children.length>0&&r.appendChild(c)}const s=Array.from(o.querySelectorAll("a[href]")).filter(c=>!c.closest("form")&&!c.closest("p"));for(const c of s){const u=gt(c.getAttribute("href")??"");if(!u)continue;const d=c.textContent?.trim()||u;/window\.close/i.test(c.getAttribute("onclick")??"")||r.appendChild(z({label:d,href:u,target:"_blank",variant:"outline",size:"sm"}))}if(r.children.length===0){const c=o.textContent?.replace(/\s+/g," ").trim()||l("tracker.emptyTitle");r.appendChild(p("p",{className:"ehx-pop-text",textContent:c}))}return r}function Eu(e,t){ve(yu,wu);let n=null,r=null;const o=[],a=()=>{n?.isConnected||(n=document.getElementById(Ii),n||(n=document.createElement("style"),n.id=Ii,n.textContent=Pu,(document.head??document.documentElement).appendChild(n)))},i=async(u,d,_)=>{r?.close();const f=p("div",{className:"ehx-pop-loading",textContent:l("ts.loading")}),h=Ht({title:u,size:"md",content:f});r=h,h.open();const g=v=>{h.body.replaceChildren(v)};try{const v=await Ie({url:d,priority:10});if(!h.isOpen())return;const y=Et(v.text);g(_==="torrents"?$u(y,t.copyMagnet):Di(y,v.finalUrl||d,g))}catch{if(!h.isOpen())return;g(p("p",{className:"ehx-pop-muted",textContent:l("auth.msg.networkError")}))}},s=u=>{if(u.button!==0||u.ctrlKey||u.shiftKey||u.altKey||u.metaKey)return;const _=u.target?.closest('a[onclick*="popUp("]');if(!_)return;const f=ku(_.getAttribute("onclick"));if(!f)return;const h=gt(f);if(!h)return;const g=/archiver\.php/i.test(h),v=/gallerytorrents\.php/i.test(h),y=/gallerypopups\.php/i.test(h)&&/act=addfav/i.test(h);if(v){const m=_.textContent?.trim()??"";if(t.quickSingleTorrent&&/\(1\)\s*$/.test(m)){u.preventDefault(),u.stopImmediatePropagation(),Ie({url:h,priority:10}).then(E=>{const N=Et(E.text).querySelector("#torrentinfo table a[href]"),R=gt(N?.getAttribute("href")??"");if(R){Cu(R);return}i(l("enh.torrents"),h,"torrents")}).catch(()=>{K({title:l("auth.msg.networkError"),variant:"destructive"})});return}(t.betterPopups||t.copyMagnet)&&(u.preventDefault(),u.stopImmediatePropagation(),i(l("enh.torrents"),h,"torrents"));return}if(g&&t.betterPopups){u.preventDefault(),u.stopImmediatePropagation(),i(l("enh.archive"),h,"archive");return}if(y&&t.betterPopups){const m=De(location.href);if(!m)return;u.preventDefault(),u.stopImmediatePropagation(),r?.close(),r=Mi({gid:m.gid,token:m.token,onUpdated:(E,D)=>{const N=document.getElementById("favoritelink");N&&(N.textContent=D?` ${D}`:" Add to Favorites")}})}};e==="galleryDetail"&&(t.betterPopups||t.copyMagnet||t.quickSingleTorrent)&&document.addEventListener("click",s,!0);const c=()=>{if(!t.betterPopups||e!=="galleryList"&&e!=="favorites")return;a();const u=Array.from(document.querySelectorAll(".gl1t"));for(const d of u){const _=d.querySelector(".gldown");if(!_||_.querySelector(`[${Ri}]`))continue;const f=d.querySelector('a[href*="/g/"]'),h=f?De(f.href):null;if(!h)continue;const g=document.createElement("button");g.type="button",g.className="ehx-arch-btn",g.textContent=l("enh.archiveBtn"),g.title=l("enh.archive"),g.setAttribute("aria-label",l("enh.archive")),g.setAttribute(Ri,"1"),g.addEventListener("click",v=>{v.preventDefault(),v.stopPropagation(),!g.disabled&&(g.disabled=!0,bn([{gid:h.gid,token:h.token}]).then(y=>{const m=y.get(h.key);if(!m?.archiver_key){K({title:l("auth.msg.networkError"),variant:"destructive"});return}const E=`${location.origin}/archiver.php?gid=${h.gid}&token=${encodeURIComponent(h.token)}&or=${encodeURIComponent(m.archiver_key)}`;i(l("enh.archive"),E,"archive")}).catch(()=>{K({title:l("auth.msg.networkError"),variant:"destructive"})}).finally(()=>{g.disabled=!1}))}),_.appendChild(g),o.push(g)}};return c(),{bindCards:c,cleanup:()=>{document.removeEventListener("click",s,!0),r?.close(),r=null;for(const u of o)u.remove();o.length=0,n?.isConnected&&n.remove(),n=null}}}const jt="gallery.enhancer",Hi="settings",zi={quickFavorite:!0,betterPopups:!0,copyMagnet:!0,quickSingleTorrent:!1,japaneseTabTitle:!0,thumbHoverPreview:!0,hoverPreviewDelayMs:600,commentUrlLinks:!0,commentHideUsers:"",commentHideKeywords:"",alternativeRating:!0,jumpButtons:!0,openInNewTab:!1,improvedNavBar:!0,collectDawnReward:!0,keyboardNav:!0,mpvEnhancer:!0,galleryTagSearch:!0};function Oi(e){return typeof e!="number"||!Number.isFinite(e)?zi.hoverPreviewDelayMs:Math.max(0,Math.min(5e3,Math.round(e)))}function Z(e,t){return typeof e=="boolean"?e:t}function vn(e,t){return typeof e=="string"?e:t}function Vr(){const e=et(jt,Hi,{}),t=zi;return{quickFavorite:Z(e?.quickFavorite,t.quickFavorite),betterPopups:Z(e?.betterPopups,t.betterPopups),copyMagnet:Z(e?.copyMagnet,t.copyMagnet),quickSingleTorrent:Z(e?.quickSingleTorrent,t.quickSingleTorrent),japaneseTabTitle:Z(e?.japaneseTabTitle,t.japaneseTabTitle),thumbHoverPreview:Z(e?.thumbHoverPreview,t.thumbHoverPreview),hoverPreviewDelayMs:Oi(e?.hoverPreviewDelayMs),commentUrlLinks:Z(e?.commentUrlLinks,t.commentUrlLinks),commentHideUsers:vn(e?.commentHideUsers,t.commentHideUsers),commentHideKeywords:vn(e?.commentHideKeywords,t.commentHideKeywords),alternativeRating:Z(e?.alternativeRating,t.alternativeRating),jumpButtons:Z(e?.jumpButtons,t.jumpButtons),openInNewTab:Z(e?.openInNewTab,t.openInNewTab),improvedNavBar:Z(e?.improvedNavBar,t.improvedNavBar),collectDawnReward:Z(e?.collectDawnReward,t.collectDawnReward),keyboardNav:Z(e?.keyboardNav,t.keyboardNav),mpvEnhancer:Z(e?.mpvEnhancer,t.mpvEnhancer),galleryTagSearch:Z(e?.galleryTagSearch,t.galleryTagSearch)}}function Tu(e){const t=Vr(),n={quickFavorite:Z(e.quickFavorite,t.quickFavorite),betterPopups:Z(e.betterPopups,t.betterPopups),copyMagnet:Z(e.copyMagnet,t.copyMagnet),quickSingleTorrent:Z(e.quickSingleTorrent,t.quickSingleTorrent),japaneseTabTitle:Z(e.japaneseTabTitle,t.japaneseTabTitle),thumbHoverPreview:Z(e.thumbHoverPreview,t.thumbHoverPreview),hoverPreviewDelayMs:e.hoverPreviewDelayMs!==void 0?Oi(e.hoverPreviewDelayMs):t.hoverPreviewDelayMs,commentUrlLinks:Z(e.commentUrlLinks,t.commentUrlLinks),commentHideUsers:vn(e.commentHideUsers,t.commentHideUsers),commentHideKeywords:vn(e.commentHideKeywords,t.commentHideKeywords),alternativeRating:Z(e.alternativeRating,t.alternativeRating),jumpButtons:Z(e.jumpButtons,t.jumpButtons),openInNewTab:Z(e.openInNewTab,t.openInNewTab),improvedNavBar:Z(e.improvedNavBar,t.improvedNavBar),collectDawnReward:Z(e.collectDawnReward,t.collectDawnReward),keyboardNav:Z(e.keyboardNav,t.keyboardNav),mpvEnhancer:Z(e.mpvEnhancer,t.mpvEnhancer),galleryTagSearch:Z(e.galleryTagSearch,t.galleryTagSearch)};return Oe(jt,Hi,n),n}const Au="ehx-enh-jump",Nu="ehx-enh-light",qi="dawnDate",Lu="data-ehx-nav",Wt="ehx-kb-active",Mu='.gl1t a[href*="/g/"], .gl3c a[href*="/g/"], .gl3e a[href*="/g/"], .glname a[href*="/g/"], .glthumb a[href*="/g/"]',Iu=".gl1t, table.itg.gltc tr, table.itg.glte tr, table.itg.gltm tr",Ru=`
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
`,Du=`
.${Wt} {
  outline: 2px solid #3b82f6 !important;
  outline-offset: 2px !important;
}
`;function Hu(e){if(!(e instanceof HTMLElement))return!1;const t=e.tagName;return t==="INPUT"||t==="TEXTAREA"||t==="SELECT"||e.isContentEditable}function zu(){return new Date().toISOString().slice(0,10)}function Ou(e){const t=e.id||"";if(t.startsWith("ta_"))return t.slice(3).replace(/_/g," ").trim()||null;const r=(e.getAttribute("href")||"").match(/\/tag\/([^?#]+)/i);if(r?.[1])try{return decodeURIComponent(r[1].replace(/\+/g," ")).trim()||null}catch{return r[1].replace(/\+/g," ").trim()||null}return e.textContent?.trim()||null}function Bi(e){if(e==="next"){const n=document.querySelector("a#unext, a#dnext, .searchnav a#unext");if(n?.href)return n}else{const n=document.querySelector("a#uprev, a#dprev, .searchnav a#uprev");if(n?.href)return n}const t=document.querySelectorAll(".ptt, .ptb");for(const n of Array.from(t)){const r=Array.from(n.querySelectorAll("a[href]"));for(const o of r){const a=o.textContent?.trim()??"";if(e==="next"&&(a===">"||a==="Next >"||/^next/i.test(a))||e==="prev"&&(a==="<"||a==="< Prev"||/^prev/i.test(a)))return o}}return null}let Tt=null;function qu(e){const t=Vr(),n=[];let r=!1;(e.page==="favorites"||e.page==="uconfig")&&Ti(document),t.quickFavorite&&e.page==="galleryDetail"&&n.push(vu());let o=null;if((t.betterPopups||t.copyMagnet||t.quickSingleTorrent)&&(e.page==="galleryDetail"||e.page==="galleryList"||e.page==="favorites")){const u=Eu(e.page,t);o=u.bindCards,n.push(u.cleanup)}if(t.thumbHoverPreview&&(e.page==="galleryList"||e.page==="favorites"||e.page==="galleryDetail")&&n.push(uu(t)),e.page==="galleryDetail"&&(t.commentUrlLinks||t.commentHideUsers.trim()||t.commentHideKeywords.trim()||t.alternativeRating)&&n.push(au(t)),t.mpvEnhancer&&e.page==="mpv"&&n.push(mu()),t.japaneseTabTitle&&(e.page==="galleryDetail"||e.page==="mpv")){const u=document.title,_=document.getElementById("gj")?.textContent?.trim();if(_)document.title=_;else{const f=De(location.href);f&&bn([{gid:f.gid,token:f.token}]).then(h=>{if(r)return;const g=h.get(f.key)?.title_jpn?.trim();g&&(document.title=g)}).catch(()=>{})}n.push(()=>{document.title=u})}if(t.improvedNavBar){const u=document.getElementById("nb");if(u){const d=[],_=(h,g,v=!1)=>{const y=document.createElement("div");y.setAttribute(Lu,"1");const m=document.createElement("a");m.href=g,m.textContent=h,v&&(m.target="_blank",m.rel="noopener noreferrer"),y.appendChild(m),u.appendChild(y),d.push(y)},f=e.site==="exhentai"?"ehentai":"exhentai";_(l(f==="ehentai"?"enh.switchEH":"enh.switchEX"),tu(location.href,f)),e.site==="exhentai"&&(u.querySelector('a[href*="forums.e-hentai.org"]')||_(l("enh.forums"),"https://forums.e-hentai.org/",!0),u.querySelector('a[href*="ehwiki.org"]')||_(l("enh.wiki"),"https://ehwiki.org/",!0)),n.push(()=>{for(const h of d)h.remove()})}}if(t.jumpButtons){ve(Au,Ru);const u=Se(),d=z({label:l("ap.top"),variant:"secondary",size:"sm",className:"ehx-enh-jump-btn",ariaLabel:l("ap.top"),onClick:()=>{window.scrollTo({top:0,behavior:"smooth"})}}),_=z({label:l("ap.bottom"),variant:"secondary",size:"sm",className:"ehx-enh-jump-btn",ariaLabel:l("ap.bottom"),onClick:()=>{const h=Math.max(document.documentElement.scrollHeight,document.body?.scrollHeight??0);window.scrollTo({top:h,behavior:"smooth"})}}),f=p("div",{className:"ehx-enh-jump"},[d,_]);u.appendChild(f),n.push(()=>f.remove())}const a=new Map,i=()=>{if(!t.openInNewTab)return;const u=Array.from(document.querySelectorAll(Mu));for(const d of u)a.has(d)||(a.set(d,{target:d.getAttribute("target"),rel:d.getAttribute("rel")}),d.setAttribute("target","_blank"),d.setAttribute("rel","noopener noreferrer"))};t.openInNewTab&&(i(),n.push(()=>{for(const[u,d]of a)d.target===null?u.removeAttribute("target"):u.setAttribute("target",d.target),d.rel===null?u.removeAttribute("rel"):u.setAttribute("rel",d.rel);a.clear()}));let s=()=>{};if(t.keyboardNav&&(e.page==="galleryList"||e.page==="favorites"||e.page==="galleryDetail")){const u=document.createElement("style");u.id=Nu,u.textContent=Du,(document.head??document.documentElement).appendChild(u);let d=[],_=-1;const f=()=>Array.from(document.querySelectorAll(Iu)).filter(y=>!!y.querySelector('a[href*="/g/"]'));s=()=>{d=f()},s();const h=()=>{for(const m of d)m.classList.remove(Wt);const y=document.querySelectorAll(`.${Wt}`);for(const m of Array.from(y))m.classList.remove(Wt)},g=y=>{if(d.length===0&&s(),d.length===0)return;h(),_=Math.max(0,Math.min(d.length-1,y));const m=d[_];m&&(m.classList.add(Wt),m.scrollIntoView({behavior:"smooth",block:"center"}))},v=y=>{if(!(y.ctrlKey||y.metaKey||y.altKey)&&!Hu(y.target)){if(e.page==="galleryList"||e.page==="favorites"){if(y.key==="j"||y.key==="J"){y.preventDefault(),g(_<0?0:_+1);return}if(y.key==="k"||y.key==="K"){y.preventDefault(),g(_<0?0:_-1);return}}if(y.key==="ArrowLeft"){const m=Bi("prev");m?.href&&(y.preventDefault(),location.href=m.href)}else if(y.key==="ArrowRight"){const m=Bi("next");m?.href&&(y.preventDefault(),location.href=m.href)}}};document.addEventListener("keydown",v),n.push(()=>{document.removeEventListener("keydown",v),h(),u.remove()})}if(t.galleryTagSearch&&e.page==="galleryDetail"){const u=document.getElementById("taglist");if(u){const d=_=>{if(!_.altKey||_.button!==0)return;const h=_.target?.closest("a");if(!h)return;const g=Ou(h);g&&(_.preventDefault(),_.stopImmediatePropagation(),location.href=`${location.origin}/?f_search=${encodeURIComponent(g)}`)};u.addEventListener("click",d,!0),n.push(()=>{u.removeEventListener("click",d,!0)})}}if(t.collectDawnReward){const u=zu();et(jt,qi,"")!==u&&(Oe(jt,qi,u),Ie({method:"GET",url:"https://e-hentai.org/news.php",priority:1}).then(_=>{r||_.status<200||_.status>=300||/eventpane|It is the dawn of a new day|Hath/i.test(_.text)&&K({title:l("enh.dawnCollected"),variant:"success"})}).catch(()=>{}))}const c=()=>{o?.(),i(),s()};return document.addEventListener("ehx:page-appended",c),n.push(()=>{document.removeEventListener("ehx:page-appended",c)}),()=>{r=!0;for(let u=n.length-1;u>=0;u--)try{n[u]?.()}catch{}}}const Bu={id:jt,name:()=>l("mod.gallery.enhancer.name"),description:()=>l("mod.gallery.enhancer.desc"),sites:["exhentai","ehentai"],pages:"any",defaultEnabled:!0,mount(e){Tt?.();const t=qu(e);Tt=t,e.onCleanup(()=>{t(),Tt===t&&(Tt=null)})},unmount(){Tt?.(),Tt=null}},Ke="search.tagSuggest",Yr="cache",Fi="settings",Fu=1440*60*1e3,Uu=150,Ui={showChips:!0,cacheTtlDays:1};function ji(e){return typeof e!="number"||!Number.isFinite(e)?Ui.cacheTtlDays:Math.max(1,Math.min(365,Math.round(e)))}function yn(){const e=et(Ke,Fi,{});return{showChips:typeof e?.showChips=="boolean"?e.showChips:Ui.showChips,cacheTtlDays:ji(e?.cacheTtlDays)}}function Wi(e){const t=yn(),n={showChips:typeof e.showChips=="boolean"?e.showChips:t.showChips,cacheTtlDays:e.cacheTtlDays!==void 0?ji(e.cacheTtlDays):t.cacheTtlDays};return Oe(Ke,Fi,n),n}function Xr(){return yn().cacheTtlDays*Fu}let wn=null;function ju(e){let t=e;if(typeof t=="string")try{t=JSON.parse(t)}catch{return[]}if(!t||typeof t!="object"||!("tags"in t))return[];const n=t.tags;if(!n||typeof n!="object"||Array.isArray(n))return[];const r=[];for(const[o,a]of Object.entries(n)){if(!a||typeof a!="object")continue;const i=a;if(typeof i.tn!="string"||i.tn.length===0)continue;const s=typeof i.ns=="string"?i.ns:"",c={id:o,ns:s,tn:i.tn};typeof i.mid=="number"&&Number.isFinite(i.mid)&&(c.mid=i.mid),typeof i.mns=="string"&&i.mns.length>0&&(c.mns=i.mns),typeof i.mtn=="string"&&i.mtn.length>0&&(c.mtn=i.mtn),r.push(c)}return r}function Jr(e,t){if(wn)return wn;const n=et(Ke,Yr,{}),r=new Map;if(n&&typeof n=="object")for(const[o,a]of Object.entries(n))a&&typeof a=="object"&&typeof a.ts=="number"&&Array.isArray(a.items)&&e-a.ts<t&&r.set(o,a);return Ki(r),wn=r,r}function Ki(e){for(;e.size>Uu;){const t=e.keys().next().value;if(t===void 0)break;e.delete(t)}}function Wu(e){const t={};for(const[n,r]of e.entries())t[n]=r;Oe(Ke,Yr,t)}function Ku(){wn=new Map,Oe(Ke,Yr,{})}function Gu(){const e=Date.now(),t=Xr(),n=Jr(e,t);let r=0;for(const o of n.values())e-o.ts<t&&(r+=1);return r}function Vu(e,t=Xr()){const n=e.trim().toLowerCase();if(n.length<2)return!1;const r=Date.now(),a=Jr(r,t).get(n);return!!(a&&r-a.ts<t)}function Yu(e=me()){return e==="exhentai"?"https://exhentai.org/api.php":"https://api.e-hentai.org/api.php"}async function Xu(e,t){const n=e.trim().toLowerCase();if(n.length<2)return[];const r=t?.ttlMs??Xr(),o=Date.now(),a=Jr(o,r);if(!t?.bypassCache){const u=a.get(n);if(u&&o-u.ts<r)return a.delete(n),a.set(n,u),[...u.items];u&&a.delete(n)}const i=Yu(t?.site),s=await Nt({method:"POST",url:i,headers:{"Content-Type":"application/json"},data:JSON.stringify({method:"tagsuggest",text:n})});if(s.status<200||s.status>=300)throw new Error(`Tag suggest request failed with HTTP ${s.status}`);const c=ju(s.responseText);return a.delete(n),a.set(n,{ts:o,items:c}),Ki(a),Wu(a),c}const Qr="bookmarks",Gi=50;function Zr(e){return e.trim().toLowerCase()}function eo(e){return e.trim().toLowerCase()}function Kt(e,t){return`${Zr(e)}:${eo(t)}`}function Pn(){const e=et(Ke,Qr,[]);if(!Array.isArray(e))return[];const t=new Set,n=[];for(const r of e){if(!r||typeof r!="object")continue;const o=r;if(typeof o.tn!="string"||o.tn.trim().length===0)continue;const a=typeof o.ns=="string"?Zr(o.ns):"",i=eo(o.tn),s=Kt(a,i);if(!t.has(s)&&(t.add(s),n.push({ns:a,tn:i,addedAt:typeof o.addedAt=="number"?o.addedAt:0}),n.length>=Gi))break}return n}function Ju(e,t){const n=Kt(e,t);return Pn().some(r=>Kt(r.ns,r.tn)===n)}function Vi(e,t){const n=Zr(e),r=eo(t);if(!r)return!1;const o=Kt(n,r),a=Pn(),i=a.findIndex(c=>Kt(c.ns,c.tn)===o);if(i>=0){const c=[...a.slice(0,i),...a.slice(i+1)];return Oe(Ke,Qr,c),!1}const s=[{ns:n,tn:r,addedAt:Date.now()},...a].slice(0,Gi);return Oe(Ke,Qr,s),!0}function Qu(){const e=Pn().map(({ns:t,tn:n})=>({ns:t,tn:n}));return JSON.stringify(e,null,2)}const Zu={a:"artist",c:"character",co:"cosplayer",f:"female",g:"group",l:"language",m:"male",x:"mixed",mix:"mixed",o:"other",p:"parody",r:"reclass",t:"temp",mis:"temp"},ep=new Set(["artist","character","cosplayer","female","group","language","male","mixed","other","parody","reclass","temp"]),tp={tg:"tag",wk:"weak",tt:"title",ti:"title",up:"uploader",upd:"uploaduid",gd:"gid",cm:"comment",fv:"favnote",fav:"favnote"},np=new Set(["tag","weak","title","uploader","uploaduid","gid","comment","favnote"]);function rp(e){const t=e.toLowerCase(),n=Zu[t];return n||(ep.has(t)?t:null)}function op(e){const t=e.toLowerCase(),n=tp[t];return n||(np.has(t)?t:null)}function Yi(e){const t=e.trim().toLowerCase();return t===""||t==="tag"||t==="weak"}function ap(e){return e===""?"-":e==="-"?"~":""}function ip(e){let t=e,n=!1;return t.endsWith("$")&&(n=!0,t=t.slice(0,-1)),t.startsWith('"')&&(t=t.slice(1)),t.endsWith('"')&&(t=t.slice(0,-1)),t.endsWith("$")&&(n=!0,t=t.slice(0,-1)),{term:t,exact:n}}function Xi(e){const t=[],n=e.length;let r=0;for(;r<n;){for(;r<n&&/\s/.test(e.charAt(r));)r+=1;if(r>=n)break;const o=r;let a=!1;for(;r<n;){const i=e.charAt(r);if(i==='"')a=!a,r+=1;else{if(!a&&/\s/.test(i))break;r+=1}}t.push({start:o,end:r})}return t}function Ji(e){let t="",n=e;n.startsWith("-")?(t="-",n=n.slice(1)):n.startsWith("~")&&(t="~",n=n.slice(1));let r="",o=n.indexOf(":"),a=n.indexOf('"');if(o>0&&(a===-1||o<a)){const u=n.slice(0,o),d=op(u);d&&(r=d,n=n.slice(o+1))}let i="";if(Yi(r)&&(o=n.indexOf(":"),a=n.indexOf('"'),o>0&&(a===-1||o<a))){const u=n.slice(0,o),d=rp(u);d&&(i=d,n=n.slice(o+1))}const{term:s,exact:c}=ip(n);return{raw:e,operator:t,qualifier:r,namespace:i,term:s,exact:c}}function to(e,t){const n=Math.max(0,Math.min(t,e.length)),o=Xi(e).find(c=>n>=c.start&&n<=c.end)??null;if(!o)return{start:n,end:n,raw:"",operator:"",qualifier:"",query:"",namespace:"",term:"",shouldAutocomplete:!0};const a=Ji(e.slice(o.start,o.end)),i=Yi(a.qualifier),s=a.namespace?`${a.namespace}:${a.term}`:a.term;return{start:o.start,end:o.end,raw:a.raw,operator:a.operator,qualifier:a.qualifier,query:s,namespace:a.namespace,term:a.term,shouldAutocomplete:i}}function sp(e){return Xi(e).map(t=>Ji(e.slice(t.start,t.end)))}function lp(e){const t=e.qualifier?`${e.qualifier}:`:"",n=e.namespace?`${e.namespace}:`:"",r=e.exact?"$":"",a=/\s/.test(e.term)?`"${e.term}${r}"`:`${e.term}${r}`;return`${e.operator}${t}${n}${a}`}function cp(e){return e.map(lp).filter(Boolean).join(" ")}function dp(e,t,n="",r=""){const o=r.trim(),a=e.trim(),i=t.trim(),s=o?`${o}:`:"",c=a?`${a}:`:"",u=i.includes(" ")?`"${i}$"`:`${i}$`;return`${n}${s}${c}${u}`}function up(e,t,n,r){const o=Math.max(0,Math.min(t,e.length)),a=Math.max(o,Math.min(n,e.length)),i=e.slice(0,o),s=e.slice(a),c=i.length>0&&!/\s$/.test(i),u=s.length>0&&/^\s/.test(s),d=c?`${i} `:i,_=u?s:` ${s}`,f=`${d}${r}${_}`,h=d.length+r.length+1;return{value:f,cursor:Math.min(h,f.length)}}const pp=300,_p=150,Qi=320,fp=180,kn=4,Gt=8,hp="ehx-tagsuggest",gp=`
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
`;function mp(e){return tt("svg",{width:14,height:14,viewBox:"0 0 24 24",fill:e?"currentColor":"none",stroke:"currentColor","stroke-width":2,"stroke-linecap":"round","stroke-linejoin":"round","aria-hidden":"true"},[tt("polygon",{points:"12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"})])}function no(e,t){e.classList.toggle("ehx-ts-star--saved",t);const n=l(t?"ts.unpin":"ts.pin");e.title=n,e.setAttribute("aria-label",n),e.setAttribute("aria-pressed",String(t)),e.textContent="",e.appendChild(mp(t))}function bp(e,t){const n=t.trim().toLowerCase();if(!n)return[document.createTextNode(e)];const r=e.toLowerCase().indexOf(n);if(r===-1)return[document.createTextNode(e)];const o=[];return r>0&&o.push(document.createTextNode(e.slice(0,r))),o.push(p("mark",{className:"ehx-ts-match"},[e.slice(r,r+n.length)])),r+n.length<e.length&&o.push(document.createTextNode(e.slice(r+n.length))),o}function Sn(e,t,n){n===null?e.removeAttribute(t):e.setAttribute(t,n)}let Ge=null,Cn=null;function xp(){Cn?.()}function vp(e,t){pt({mode:"adopted"}),ve(hp,gp);const n=Se(),r=p("div",{className:"ehx-ts-menu",hidden:!0});r.setAttribute("role","listbox"),n.appendChild(r);const o=It([],{theme:"dark",className:"ehx-ts-chips"});o.hidden=!0,(e.parentElement&&e.parentElement.tagName==="DIV"&&e.parentElement.parentElement?e.parentElement:e).insertAdjacentElement("afterend",o);const i=e.getAttribute("autocomplete"),s=e.getAttribute("role"),c=e.getAttribute("aria-autocomplete"),u=e.getAttribute("aria-expanded");e.setAttribute("autocomplete","off"),e.setAttribute("role","combobox"),e.setAttribute("aria-autocomplete","list"),e.setAttribute("aria-expanded","false");let d=!1,_=!1,f="bookmarks",h=[],g=-1,v=null,y="",m=null,E=null,D=null,N=0;function R(){m!==null&&(window.clearTimeout(m),m=null)}function I(){E!==null&&(window.clearTimeout(E),E=null)}function A(){D!==null&&(window.clearTimeout(D),D=null)}function O($){const T=cp($);_=!0;try{e.value=T,e.dispatchEvent(new Event("input",{bubbles:!0}))}finally{_=!1}H()}function H(){if(!yn().showChips){o.hidden=!0,o.textContent="";return}const $=sp(e.value);if($.length===0){o.hidden=!0,o.textContent="";return}o.textContent="",o.hidden=!1,$.forEach((T,W)=>{const oe=`${T.operator}${T.qualifier?`${T.qualifier}:`:""}${T.namespace?`${T.namespace}:`:""}`,G=T.term||T.raw,te=T.operator==="-"?"destructive":T.operator==="~"?"warning":"secondary",we=T.operator===""&&T.namespace?`ehx-ts-chip--${T.namespace}`:void 0,dt=()=>{const ge=$.filter((Je,ke)=>ke!==W);O(ge)},Pe=Nc({prefix:T.term?oe:void 0,label:G,variant:te,title:l("ts.chipHint"),className:we,onClick:ge=>{ge.preventDefault();const Je=$.map((ke,wo)=>wo===W?{...ke,operator:ap(ke.operator)}:ke);O(Je)},onRemove:ge=>{ge.preventDefault(),dt()}});Pe.addEventListener("auxclick",ge=>{ge.button===1&&(ge.preventDefault(),dt())}),Pe.addEventListener("mousedown",ge=>{ge.button===1&&ge.preventDefault()}),o.appendChild(Pe)})}Cn=H;function V(){const $=e.getBoundingClientRect(),T=window.innerWidth,W=window.innerHeight,oe=Math.min(Math.max($.width,280),Math.min(520,T-Gt*2)),G=Math.max(Gt,Math.min($.left,T-oe-Gt)),te=Math.max(0,W-$.bottom-kn-Gt),we=Math.max(0,$.top-kn-Gt),dt=te<fp&&we>te;if(r.style.left=`${Math.round(G)}px`,r.style.width=`${Math.round(oe)}px`,dt){const Pe=Math.max(80,Math.min(Qi,we));r.style.maxHeight=`${Math.round(Pe)}px`,r.style.top="",r.style.bottom=`${Math.round(W-$.top+kn)}px`}else{const Pe=Math.max(80,Math.min(Qi,te));r.style.maxHeight=`${Math.round(Pe)}px`,r.style.bottom="",r.style.top=`${Math.round($.bottom+kn)}px`}}function B(){const $=d;d=!0,r.hidden=!1,e.setAttribute("aria-expanded","true"),$||Pr("tag-suggest"),V()}function M(){I(),d=!1,g=-1,r.hidden=!0,e.setAttribute("aria-expanded","false")}const J=wr("tag-suggest",M);function re($){const T=e.selectionStart??e.value.length,W=v??to(e.value,T),oe=$.mtn?$.mns??$.ns:$.ns,G=$.mtn??$.tn,te=dp(oe,G,W.operator,W.qualifier),we=up(e.value,W.start,W.end,te);_=!0;try{e.value=we.value,e.focus(),e.setSelectionRange(we.cursor,we.cursor),e.dispatchEvent(new Event("input",{bubbles:!0}))}finally{_=!1}H(),M()}function q($,T=!1){I();const W=++N;y=$,!T&&Vu($)||(E=window.setTimeout(()=>{E=null,W===N&&document.activeElement===e&&(f="loading",h=[],g=-1,j())},_p)),Xu($,{site:t.site,bypassCache:T}).then(G=>{I(),W===N&&document.activeElement===e&&(G.length===0?(f="empty",h=[],g=-1):(f="suggestions",h=G.map(te=>({ns:te.ns,tn:te.tn,mns:te.mns,mtn:te.mtn})),g=0),j())}).catch(()=>{I(),W===N&&document.activeElement===e&&(f="error",h=[],g=-1,j())})}function j(){const $=r.scrollTop;if(r.textContent="",f==="loading"){r.appendChild(p("div",{className:"ehx-ts-empty"},[l("ts.loading")])),B();return}if(f==="empty"){r.appendChild(p("div",{className:"ehx-ts-empty"},[l("ts.empty")])),B();return}if(f==="error"){const G=p("button",{type:"button",className:"ehx-ts-retry",onClick:te=>{te.preventDefault(),te.stopPropagation(),e.focus(),y.trim().length>=2&&q(y,!0)}},[l("common.retry")]);r.appendChild(p("div",{className:"ehx-ts-error"},[p("span",{},[l("ts.error")]),G])),B();return}if(h.length===0){M();return}const T=l(f==="bookmarks"?"ts.bookmarks":"ts.tags");r.appendChild(p("div",{className:"ehx-ts-header"},[p("span",{},[T]),p("span",{},[String(h.length)])]));const W=p("div",{className:"ehx-ts-list"}),oe=f==="suggestions"?v?.term??"":"";h.forEach((G,te)=>{const we=Ju(G.ns,G.tn),dt=G.ns?`ehx-ts-badge ehx-ts-badge--${G.ns}`:"ehx-ts-badge",Pe=p("button",{type:"button",className:"ehx-ts-star",onClick:ke=>{ke.preventDefault(),ke.stopPropagation();const wo=Vi(G.ns,G.tn);f==="bookmarks"?U():no(Pe,wo),e.focus()}});no(Pe,we);const ge=G.mtn?`→ ${G.mns?`${G.mns}:`:""}${G.mtn}`:null,Je=p("div",{className:te===g?"ehx-ts-row ehx-ts-row--active":"ehx-ts-row",onMouseenter:()=>{g!==te&&(g=te,se())},onClick:ke=>{ke.preventDefault(),re(G)}},[G.ns?p("span",{className:dt},[G.ns]):null,p("div",{className:"ehx-ts-main"},[p("span",{className:"ehx-ts-name"},bp(G.tn,oe)),ge?p("span",{className:"ehx-ts-alias"},[ge]):null]),Pe]);Je.setAttribute("role","option"),Je.setAttribute("aria-selected",String(te===g)),W.appendChild(Je)}),r.appendChild(W),B(),r.scrollTop=$}function se(){r.querySelectorAll(".ehx-ts-row").forEach((T,W)=>{const oe=W===g;T.classList.toggle("ehx-ts-row--active",oe),T.setAttribute("aria-selected",String(oe)),oe&&T instanceof HTMLElement&&T.scrollIntoView({block:"nearest"})})}function U(){I();const $=Pn();if($.length===0){h=[],M();return}f="bookmarks",h=$.map(T=>({ns:T.ns,tn:T.tn})),g=-1,j()}function ee(){R(),I();const $=e.selectionStart??e.value.length,T=to(e.value,$);if(v=T,!T.shouldAutocomplete){N+=1,h=[],M();return}if(T.query.trim().length===0){N+=1,U();return}if(T.query.trim().length<2){N+=1,h=[],M();return}const W=T.query;m=window.setTimeout(()=>{m=null,q(W)},pp)}function pe(){const $=e.selectionStart??e.value.length;if(v=to(e.value,$),!v.shouldAutocomplete){M();return}v.query.trim().length===0?U():v.query.trim().length>=2&&ee()}function _e(){H(),!_&&ee()}function P(){H()}function w(){A(),D=window.setTimeout(()=>{D=null,H()},0)}function x(){M()}function S($){$.preventDefault()}function C($){if(d){if($.key==="Escape"){$.preventDefault(),M();return}if(h.length!==0){if($.altKey&&!$.ctrlKey&&!$.metaKey&&($.key.toLowerCase()==="b"||$.code==="KeyB")&&g>=0){const T=h[g];if(T){$.preventDefault();const W=Vi(T.ns,T.tn),oe=T.ns?`${T.ns}:${T.tn}`:T.tn;if(f==="bookmarks")U();else{const te=r.querySelectorAll(".ehx-ts-row")[g]?.querySelector(".ehx-ts-star");te&&no(te,W)}K({title:l(W?"ts.pin":"ts.unpin"),description:oe,variant:W?"success":"default",duration:2200})}return}if($.key==="ArrowDown"){$.preventDefault(),g=(g+1)%h.length,se();return}if($.key==="ArrowUp"){$.preventDefault(),g=g<=0?h.length-1:g-1,se();return}if($.key==="Tab"&&!$.shiftKey){const T=h[g>=0?g:0];T&&($.preventDefault(),re(T));return}if($.key==="Enter"&&g>=0){const T=h[g];T&&($.preventDefault(),re(T))}}}}function L($){if(!d)return;const T=$.composedPath();T.includes(e)||T.includes(r)||M()}function F(){d&&V()}const Y=zt(()=>{d&&j(),H()});return r.addEventListener("mousedown",S),e.addEventListener("focus",pe),e.addEventListener("input",_e),e.addEventListener("change",P),e.addEventListener("paste",w),e.addEventListener("blur",x),e.addEventListener("keydown",C),document.addEventListener("mousedown",L,!0),window.addEventListener("resize",F,{passive:!0}),window.addEventListener("scroll",F,{passive:!0,capture:!0}),H(),()=>{R(),I(),A(),N+=1,Y(),J(),Cn===H&&(Cn=null),r.removeEventListener("mousedown",S),e.removeEventListener("focus",pe),e.removeEventListener("input",_e),e.removeEventListener("change",P),e.removeEventListener("paste",w),e.removeEventListener("blur",x),e.removeEventListener("keydown",C),document.removeEventListener("mousedown",L,!0),window.removeEventListener("resize",F),window.removeEventListener("scroll",F,!0),Sn(e,"autocomplete",i),Sn(e,"role",s),Sn(e,"aria-autocomplete",c),Sn(e,"aria-expanded",u),r.remove(),o.remove()}}const yp={id:Ke,name:()=>l("mod.search.tagSuggest.name"),description:()=>l("mod.search.tagSuggest.desc"),sites:["exhentai","ehentai"],pages:["galleryList","favorites"],defaultEnabled:!0,mount(e){Ge&&(Ge(),Ge=null);const t=document.querySelector('input[name="f_search"]');if(!t)return;const n=vp(t,e);Ge=n,e.onCleanup(()=>{Ge===n&&(Ge=null),n()})},unmount(){Ge&&(Ge(),Ge=null)}},Vt="gallery.tracker",Zi=["visited","hidden","downloaded"],wp=/^(\d+)\.([a-f0-9]+)$/i,ro=/\/(?:g|mpv)\/(\d+)\/([a-f0-9]+)/gi,es=/(\d+)\.([a-f0-9]+)(?::(\d+))?/gi,$n={};let ts=!1;function Pp(){ts||(ts=!0,Ls((e,t)=>{const n=`mod.${Vt}.`;if(!e.startsWith(n))return;const r=e.slice(n.length);Zi.includes(r)&&($n[r]=oo(t))}))}function ns(e){const t=e.trim(),n=wp.exec(t);if(!n||!n[1]||!n[2])return null;const r=Number.parseInt(n[1],10);if(!Number.isFinite(r)||r<=0)return null;const o=n[2].toLowerCase();return{gid:r,token:o,key:`${r}.${o}`}}function Ve(e){return ns(e)?.key??null}function kp(e){if(typeof e=="number")return!Number.isFinite(e)||e<0?null:{ts:Math.floor(e)};if(!e||typeof e!="object"||Array.isArray(e))return null;const t=e,r={ts:typeof t.ts=="number"&&Number.isFinite(t.ts)&&t.ts>=0?Math.floor(t.ts):0};return typeof t.lastPage=="number"&&Number.isFinite(t.lastPage)&&t.lastPage>0&&(r.lastPage=Math.floor(t.lastPage)),typeof t.totalPages=="number"&&Number.isFinite(t.totalPages)&&t.totalPages>0&&(r.totalPages=Math.floor(t.totalPages)),r}function oo(e){const t={};if(!e||typeof e!="object"||Array.isArray(e))return t;for(const[n,r]of Object.entries(e)){const o=Ve(n);if(!o)continue;const a=kp(r);a&&(t[o]=a)}return t}function be(e){Pp();const t=$n[e];if(t)return t;const n=et(Vt,e,{}),r=oo(n);return $n[e]=r,r}function st(e,t){$n[e]=t,Oe(Vt,e,t)}function ao(e,t){const n=Ve(e);if(!n)return null;const r=be("visited"),o=r[n],a={ts:Date.now()},i=o?.lastPage,s=o?.totalPages;return typeof i=="number"&&Number.isFinite(i)&&i>0&&(a.lastPage=Math.floor(i)),typeof s=="number"&&Number.isFinite(s)&&s>0&&(a.totalPages=Math.floor(s)),r[n]=a,st("visited",r),{...a}}function rs(e){const t=Ve(e);return t?t in be("visited"):!1}function Sp(e){const t=Ve(e);if(!t)return null;const n=be("visited")[t];return n?{...n}:null}function Cp(e){const t=Ve(e);if(!t)return!1;const n=be("hidden");return t in n?(delete n[t],st("hidden",n),!1):(n[t]={ts:Date.now()},st("hidden",n),!0)}function io(e){const t=Ve(e);return t?t in be("hidden"):!1}function os(e){const t=Ve(e);if(!t)return null;const n=be("downloaded"),r={ts:Date.now()};return n[t]=r,st("downloaded",n),{...r}}function $p(e){const t=Ve(e);return t?t in be("downloaded"):!1}function Ep(e,t){const n=Ve(t);if(!n)return!1;const r=be(e);return n in r?(delete r[n],st(e,r),!0):!1}function lt(e){return Object.keys(be(e)).length}function as(e){const t=be(e);return Object.entries(t).map(([n,r])=>({key:n,record:{...r}})).sort((n,r)=>r.record.ts-n.record.ts||n.key.localeCompare(r.key))}function Tp(e){st(e,{})}function is(e,t){if(!Number.isFinite(e)||e<=0)return"";const n=Math.max(0,Date.now()-e),r=Math.floor(n/1e3);if(r<60)return t==="ru"?"только что":"just now";const o=Math.floor(r/60);if(o<60)return t==="ru"?`${o}м назад`:`${o}m ago`;const a=Math.floor(o/60);if(a<24)return t==="ru"?`${a}ч назад`:`${a}h ago`;const i=Math.floor(a/24);if(i<30)return t==="ru"?`${i}д назад`:`${i}d ago`;const s=Math.floor(i/30);if(s<12)return t==="ru"?`${s}мес назад`:`${s}mo ago`;const c=Math.floor(i/365);return t==="ru"?`${c}г назад`:`${c}y ago`}function Ap(e){return as(e).map(({key:t,record:n})=>`${t}:${n.ts};`).join("")}function Np(e,t){if(typeof t!="string"||!t.trim())return 0;const n=be(e),r=Date.now();let o=0,a=!1;const i=(d,_,f)=>{const h=Number.parseInt(d,10);if(!Number.isFinite(h)||h<=0)return;const g=`${h}.${_.toLowerCase()}`,v=typeof f=="number"&&Number.isFinite(f)&&f>0?Math.floor(f):r,y=n[g];y?v>y.ts&&f!==void 0&&(y.ts=v,a=!0):(n[g]={ts:v},o+=1,a=!0)};ro.lastIndex=0;let s;for(;(s=ro.exec(t))!==null;)s[1]&&s[2]&&i(s[1],s[2]);const c=t.replace(ro," ");es.lastIndex=0;let u;for(;(u=es.exec(c))!==null;){const d=u[1],_=u[2],f=u[3];if(!d||!_)continue;const h=f?Number.parseInt(f,10):void 0;i(d,_,h)}return a&&st(e,n),o}function Lp(){return JSON.stringify({version:1,visited:be("visited"),hidden:be("hidden"),downloaded:be("downloaded")},null,2)}function ss(e){const t={visited:0,hidden:0,downloaded:0};if(typeof e!="string"||!e.trim())return t;let n;try{n=JSON.parse(e)}catch{return t}if(!n||typeof n!="object"||Array.isArray(n))return t;const r=n;for(const o of Zi){const a=oo(r[o]),i=Object.entries(a);if(i.length===0)continue;const s=be(o);let c=!1;for(const[u,d]of i){const _=s[u];if(!_)s[u]=d,t[o]+=1,c=!0;else{let f=!1;d.ts>_.ts&&(_.ts=d.ts,f=!0),d.lastPage!==void 0&&(_.lastPage===void 0||d.lastPage>_.lastPage)&&(_.lastPage=d.lastPage,f=!0),d.totalPages!==void 0&&_.totalPages===void 0&&(_.totalPages=d.totalPages,f=!0),f&&(c=!0)}}c&&st(o,s)}return t}const ls="settings",He={softHide:!0,hideVisited:!1,showHidden:!1,filtersEnabled:!0,minPages:0,minRating:0,titleRegex:"",uploaderRegex:"",tagRegex:"",tagPreviewOnHover:!0,showRelativeTime:!0};function cs(e){const t=e&&typeof e=="object"?e:{},n=typeof t.minPages=="number"&&Number.isFinite(t.minPages)?Math.max(0,Math.floor(t.minPages)):He.minPages,r=typeof t.minRating=="number"&&Number.isFinite(t.minRating)?Math.max(0,Math.min(5,t.minRating)):He.minRating;return{softHide:typeof t.softHide=="boolean"?t.softHide:He.softHide,hideVisited:typeof t.hideVisited=="boolean"?t.hideVisited:He.hideVisited,showHidden:typeof t.showHidden=="boolean"?t.showHidden:He.showHidden,filtersEnabled:typeof t.filtersEnabled=="boolean"?t.filtersEnabled:He.filtersEnabled,minPages:n,minRating:r,titleRegex:typeof t.titleRegex=="string"?t.titleRegex:He.titleRegex,uploaderRegex:typeof t.uploaderRegex=="string"?t.uploaderRegex:He.uploaderRegex,tagRegex:typeof t.tagRegex=="string"?t.tagRegex:He.tagRegex,tagPreviewOnHover:typeof t.tagPreviewOnHover=="boolean"?t.tagPreviewOnHover:He.tagPreviewOnHover,showRelativeTime:typeof t.showRelativeTime=="boolean"?t.showRelativeTime:He.showRelativeTime}}function Ee(){const e=et(Vt,ls,{});return cs(e)}function Te(e){const t=cs({...Ee(),...e});return Oe(Vt,ls,t),t}function Mp(e){if(typeof e!="string"||!e)return[];const t=[];for(const n of e.split(/\r?\n/)){const r=n.trim();if(!(!r||r.startsWith("#")))try{t.push(new RegExp(r,"i"))}catch{}}return t}const En=new Map,Ip=32;function so(e){if(!e)return[];const t=En.get(e);if(t)return t;const n=Mp(e);return En.size>=Ip&&En.clear(),En.set(e,n),n}function Rp(e,t){if(e.isHidden&&!t.showHidden)return"hidden";if(e.isVisited&&t.hideVisited)return"visited";if(!t.filtersEnabled)return null;if(t.minPages>0&&e.pages>0&&e.pages<t.minPages)return"pages";if(t.minRating>0&&e.rating!==null&&e.rating<t.minRating)return"rating";if(so(t.titleRegex).some(a=>a.test(e.title)))return"title";if(so(t.uploaderRegex).some(a=>a.test(e.uploader)))return"uploader";const o=so(t.tagRegex);return o.length>0&&e.tags.some(a=>o.some(i=>i.test(a)))?"tag":null}const Dp="ehx-tracker-history",lo=25,Hp=3e3,zp=`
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
`,Tn={visited:()=>l("tracker.visited"),hidden:()=>l("tracker.hidden"),downloaded:()=>l("tracker.downloaded")};function co(){window.dispatchEvent(new CustomEvent("ehx:tracker-changed"))}function ds(e,t){const n=[],r=is(e.ts,_r());return r&&n.push(r),e.lastPage!==void 0&&n.push(e.totalPages!==void 0?`${e.lastPage}/${e.totalPages}`:`p.${e.lastPage}`),t&&(t.category&&n.push(t.category),t.filecount&&n.push(`${t.filecount}p`),t.rating&&n.push(`${t.rating}`),t.uploader&&n.push(t.uploader)),n.join(" | ")}let At=null;function us(e="visited"){pt({mode:"adopted"}),ve(Dp,zp),At?.isOpen()&&At.close();const t={visited:0,hidden:0,downloaded:0},n={visited:0,hidden:0,downloaded:0},r={},o={};let a=null;const i=()=>{for(const d of["visited","hidden","downloaded"]){const _=r[d];_!==void 0&&(window.clearTimeout(_),delete r[d])}},s=()=>{if(!a)return;const d=a.querySelectorAll('[role="tab"]');["visited","hidden","downloaded"].forEach((f,h)=>{const g=d[h];g&&(g.textContent=`${Tn[f]()} (${lt(f)})`)})},c=d=>{const _=p("div",{className:"ehx-trh-panel"}),f=p("span",{className:"ehx-trh-count"}),h=p("div",{className:"ehx-trh-list"}),g=p("div",{className:"ehx-trh-pager"}),v=_t({rows:4,placeholder:"gid.token:ts; | /g/12345/abcdef/ | JSON"}),y=p("div",{className:"ehx-trh-import-box",hidden:!0},[v,p("div",{className:"ehx-trh-import-actions"},[z({label:l("common.close"),variant:"ghost",size:"sm",onClick:()=>{y.hidden=!0}}),z({label:l("tracker.import"),size:"sm",onClick:()=>{const R=v.value.trim();if(!R)return;let I=0;if(R.startsWith("{")){const A=ss(R);I=A.visited+A.hidden+A.downloaded}else I=Np(d,R);K({title:`${l("tracker.imported")}: ${I}`,variant:I>0?"success":"warning"}),v.value="",y.hidden=!0,s(),N(),co()}})])]);let m=!1;const E=z({label:l("tracker.clear"),variant:"outline",size:"sm",onClick:()=>{if(!m){m=!0,E.textContent=`${l("tracker.clear")}?`,E.classList.add("ehx-ui-btn--destructive"),E.classList.remove("ehx-ui-btn--outline");const I=r[d];I!==void 0&&window.clearTimeout(I),r[d]=window.setTimeout(()=>{m=!1,delete r[d],E.textContent=l("tracker.clear"),E.classList.remove("ehx-ui-btn--destructive"),E.classList.add("ehx-ui-btn--outline")},Hp);return}const R=r[d];R!==void 0&&(window.clearTimeout(R),delete r[d]),m=!1,E.textContent=l("tracker.clear"),E.classList.remove("ehx-ui-btn--destructive"),E.classList.add("ehx-ui-btn--outline"),Tp(d),t[d]=0,K({title:l("tracker.cleared"),variant:"success"}),s(),N(),co()}}),D=p("div",{className:"ehx-trh-toolbar"},[z({label:l("tracker.export"),variant:"outline",size:"sm",onClick:()=>{const R=Ap(d);ut(R)?K({title:l("common.copied"),variant:"success"}):(v.value=R,y.hidden=!1,v.focus(),v.select())}}),z({label:l("tracker.import"),variant:"outline",size:"sm",onClick:()=>{y.hidden=!y.hidden,y.hidden||v.focus()}}),E,f]),N=()=>{const R=++n[d],I=as(d),A=I.length,O=Math.max(1,Math.ceil(A/lo));t[d]>=O&&(t[d]=O-1);const H=t[d];if(f.textContent=String(A),h.replaceChildren(),g.replaceChildren(),A===0){h.appendChild(gc({title:l("tracker.emptyTitle"),description:l("tracker.noRecords")}));return}const V=I.slice(H*lo,(H+1)*lo),B=new Map,M=[];for(const{key:J,record:re}of V){const q=ns(J);if(!q)continue;const j=$i(q.gid,q.token),se=p("img",{className:"ehx-trh-thumb",alt:"",loading:"lazy"});j?.thumb&&(se.src=j.thumb);const U=p("a",{className:"ehx-trh-title",href:`${location.origin}/g/${q.gid}/${q.token}/`,target:"_blank",rel:"noopener noreferrer",textContent:j?.title||J});j?.title_jpn&&(U.title=j.title_jpn);const ee=p("div",{className:"ehx-trh-meta",textContent:ds(re,j)}),pe=z({label:l("tracker.delete"),variant:"ghost",size:"sm",onClick:()=>{Ep(d,J),s(),N(),co()}}),_e=p("div",{className:"ehx-trh-row"},[se,p("div",{className:"ehx-trh-info"},[U,ee]),pe]);h.appendChild(_e),B.set(J,{thumb:se,title:U,meta:ee,record:re}),j||M.push({gid:q.gid,token:q.token})}O>1&&g.append(z({label:l("ap.prev"),variant:"outline",size:"sm",disabled:H===0,onClick:()=>{t[d]=Math.max(0,H-1),N()}}),p("span",{textContent:`${H+1} / ${O}`}),z({label:l("ap.next"),variant:"outline",size:"sm",disabled:H>=O-1,onClick:()=>{t[d]=Math.min(O-1,H+1),N()}})),M.length>0&&bn(M).then(J=>{if(R===n[d]&&At?.isOpen())for(const[re,q]of J){const j=B.get(re);j&&(q.thumb&&(j.thumb.src=q.thumb),q.title&&(j.title.textContent=q.title),q.title_jpn&&(j.title.title=q.title_jpn),j.meta.textContent=ds(j.record,q))}}).catch(()=>{})};return o[d]=N,_.append(D,y,h,g),N(),_};a=wa({value:e,ariaLabel:l("tracker.history"),items:[{value:"visited",label:`${Tn.visited()} (${lt("visited")})`,content:()=>c("visited")},{value:"hidden",label:`${Tn.hidden()} (${lt("hidden")})`,content:()=>c("hidden")},{value:"downloaded",label:`${Tn.downloaded()} (${lt("downloaded")})`,content:()=>c("downloaded")}],onChange:d=>{o[d]?.()}});const u=Ht({title:l("tracker.history"),size:"lg",content:[a],onClose:()=>{i(),At===u&&(At=null)}});At=u,u.open()}const Op="ehx-tracker-kit",ps="ehx-tracker-page-styles",qp=180,Bp=220,Fp=10,Up=400,An=12,jp=`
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
`,Wp=`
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
`,Kp=/(\d+)\s*pages?/i;function uo(e){const t=De(e);if(t)return t.key;try{const n=new URL(e,location.origin),r=n.searchParams.get("gid"),o=n.searchParams.get("t")??n.searchParams.get("token");if(r&&o){const a=Number.parseInt(r,10);if(Number.isFinite(a)&&a>0&&/^[a-f0-9]+$/i.test(o))return`${a}.${o.toLowerCase()}`}}catch{}return null}function po(e=document){const t=[],n=e.querySelectorAll(".itg");for(const r of n)if(r.matches("div.itg.gld"))for(const o of r.querySelectorAll(":scope > div.gl1t"))t.push(o);else if(r.matches("table.itg.gltm")||r.matches("table.itg.gltc")||r.matches("table.itg.glte"))for(const o of r.querySelectorAll("tr"))o.querySelector("th")||t.push(o);return t}function Nn(e){return e.querySelector('.glname a[href*="/g/"]')??e.querySelector('.gl3m a[href*="/g/"]')??e.querySelector('.gl3e a[href*="/g/"]')??e.querySelector('a[href*="/g/"]')}function Gp(e,t){return e.querySelector(".gl4t")??e.querySelector(".gl5t")??e.querySelector(".glname")??e.querySelector(".gl3m")??e.querySelector(".gl3e > div")??e.querySelector(".gl2e")??t.parentElement??e}function Vp(e,t){const r=(e.querySelector(".glink")?.textContent??Nn(e)?.textContent??"").trim(),a=(e.querySelector('.gl4m a, .gl5c a, .gl4c a, .gl3e a[href*="/uploader/"], a[href*="/uploader/"]')?.textContent??"").trim(),i=[],s=e.querySelectorAll(".gt, .gtl, .gtw");for(const f of s){const h=f.getAttribute("title");h&&h.includes(":")?i.push(h.trim()):f.textContent&&i.push(f.textContent.trim())}let c=0;const u=e.querySelectorAll(".gl3t, .gl5t, .gl4c, .gl5e, .gl3e, .gl4m, td");for(const f of u){const h=Kp.exec(f.textContent??"");if(h&&h[1]){const g=Number.parseInt(h[1],10);if(Number.isFinite(g)&&g>0){c=g;break}}}const d=e.querySelector(".ir"),_=d?Ci(d.style.backgroundPosition||""):null;return{key:t,title:r,uploader:a,tags:i,pages:c,rating:_,isVisited:rs(t),isHidden:io(t)}}function Yp(e){const t=new Map;for(const n of e){const r=n.indexOf(":"),o=r>=0?n.slice(0,r):"misc",a=r>=0?n.slice(r+1):n;let i=t.get(o);i||(i=[],t.set(o,i)),i.push(a)}return Array.from(t.entries())}let Ye=null,_o=null;function qe(){_o?.()}function Xp(){pt({mode:"adopted"}),ve(Op,jp);let e=document.getElementById(ps);e||(e=p("style",{id:ps,textContent:Wp}),(document.head??document.documentElement).appendChild(e));const t=document.querySelector(".itg"),n=p("strong",{textContent:String(lt("visited"))}),r=p("strong",{textContent:String(lt("hidden"))}),o=p("strong",{textContent:"0"});let a=0,i=!1,s=null,c=null,u=null,d=null,_=0,f=0,h=0;const g=new Set,v=z({label:"",size:"sm",variant:"outline",onClick:()=>{const P=Ee();Te({hideVisited:!P.hideVisited}),H()}}),y=z({label:"",size:"sm",variant:"outline",onClick:()=>{const P=Ee();Te({showHidden:!P.showHidden}),H()}}),m=z({label:"",size:"sm",variant:"outline",onClick:()=>{const P=Ee();Te({filtersEnabled:!P.filtersEnabled}),H()}}),E=z({label:l("tracker.history"),size:"sm",variant:"outline",onClick:()=>us("visited")}),D=z({label:l("tracker.batchOpen"),size:"sm",variant:"secondary",onClick:()=>V()}),N=It([p("div",{className:"ehx-tr-stats"},[p("span",{className:"ehx-tr-stat"},[`${l("tracker.visited")}: `,n]),p("span",{className:"ehx-tr-stat"},[`${l("tracker.hidden")}: `,r]),p("span",{className:"ehx-tr-stat"},[`${l("tracker.hiddenCount")}: `,o])]),p("div",{className:"ehx-tr-actions"},[v,y,m,E,D])],{theme:"dark",className:"ehx-tr-bar"});t&&t.insertAdjacentElement("beforebegin",N);const R=p("div",{className:"ehx-tr-preview",hidden:!0});Se().appendChild(R);const I=P=>{n.textContent=String(lt("visited")),r.textContent=String(lt("hidden")),o.textContent=String(a),v.textContent=P.hideVisited?l("tracker.showVisited"):l("tracker.hideVisited"),y.textContent=P.showHidden?l("tracker.hideHidden"):l("tracker.showHidden"),m.textContent=P.filtersEnabled?l("tracker.filtersOn"):l("tracker.filtersOff")},A=(P,w)=>{const x=Nn(P);if(!x)return!1;const S=De(x.href);if(!S)return!1;const C=S.key;P.dataset.ehxTracked="1",P.dataset.ehxKey=C;let L=P.querySelector(":scope .ehx-tr-meta");if(!L){const dt=p("span",{className:"ehx-tr-badge ehx-tr-badge--visited",hidden:!0}),Pe=p("span",{className:"ehx-tr-badge ehx-tr-badge--down",textContent:"DL",hidden:!0}),ge=p("button",{type:"button",className:"ehx-tr-hide-btn",onClick:Je=>{Je.preventDefault(),Je.stopPropagation(),Cp(C);const ke=Ee();A(P,ke),O(ke)}});L=p("span",{className:"ehx-tr-meta"},[dt,Pe,ge]),Gp(P,x).appendChild(L)}const F=L.querySelector(".ehx-tr-badge--visited"),Y=L.querySelector(".ehx-tr-badge--down"),$=L.querySelector(".ehx-tr-hide-btn"),T=Sp(C),W=T!==null,oe=$p(C),G=io(C);F&&(F.hidden=!W,W&&(F.textContent=w.showRelativeTime&&is(T.ts,_r())||l("tracker.visited"))),Y&&(Y.hidden=!oe),$&&($.textContent=l(G?"tracker.unhide":"tracker.hide"),$.setAttribute("aria-pressed",String(G)));const te=Vp(P,C),we=Rp(te,w);return P.dataset.ehxFilterReason=we??"",P.classList.toggle("ehx-tr-visited",W),P.classList.toggle("ehx-tr-down",oe),we!==null?(P.classList.toggle("ehx-tr-soft",w.softHide),P.classList.toggle("ehx-tr-hard",!w.softHide),!0):(P.classList.remove("ehx-tr-soft","ehx-tr-hard"),!1)},O=P=>{let w=0;for(const x of po())x.dataset.ehxFilterReason&&(w+=1);a=w,I(P)},H=()=>{if(!i){i=!0;try{const P=Ee();let w=0;for(const x of po())A(x,P)&&(w+=1);a=w,I(P)}finally{i=!1}}};_o=H;const V=()=>{const P=Ee(),w=[];for(const x of po()){if(x.classList.contains("ehx-tr-soft")||x.classList.contains("ehx-tr-hard"))continue;const S=Nn(x);if(!S)continue;const C=De(S.href);if(!(!C||rs(C.key)||io(C.key))&&(w.push({key:C.key,href:S.href,card:x}),w.length>=Fp))break}if(w.length===0){K({title:l("tracker.noRecords"),variant:"warning"});return}K({title:`${l("tracker.batchOpened")}: ${w.length}`,variant:"success"}),w.forEach((x,S)=>{const C=window.setTimeout(()=>{g.delete(C),ao(x.key),window.open(x.href,"_blank","noopener,noreferrer"),A(x.card,Ee()),O(Ee())},S*Up);g.add(C)}),I(P)},B=(P,w)=>{const x=window.innerWidth,S=window.innerHeight,C=R.getBoundingClientRect(),L=C.width||360,F=C.height||200;let Y=P+16;Y+L+An>x&&(Y=Math.max(An,P-L-16));let $=w+16;$+F+An>S&&($=Math.max(An,w-F-16)),R.style.left=`${Math.round(Y)}px`,R.style.top=`${Math.round($)}px`},M=()=>{c!==null&&(window.clearTimeout(c),c=null),u=null,d=null,_+=1,R.hidden=!0},J=P=>{const w=[];P.category&&w.push(P.category),P.filecount&&w.push(`${P.filecount}p`),P.rating&&w.push(`rating ${P.rating}`),P.uploader&&w.push(P.uploader);const S=Yp(P.tags??[]).map(([C,L])=>p("div",{className:"ehx-tr-pv-group"},[p("span",{className:"ehx-tr-pv-ns",textContent:C}),p("div",{className:"ehx-tr-pv-tags"},L.map(F=>p("span",{className:`ehx-tr-pv-tag ehx-tr-pv-tag--${C}`,textContent:F})))]));R.replaceChildren(p("div",{className:"ehx-tr-pv-title",textContent:P.title||""}),P.title_jpn&&P.title_jpn!==P.title?p("div",{className:"ehx-tr-pv-jp",textContent:P.title_jpn}):"",p("div",{className:"ehx-tr-pv-meta",textContent:w.join(" | ")}),p("div",{className:"ehx-tr-pv-groups"},S)),R.hidden=!1,B(f,h)},re=P=>{if(!Ee().tagPreviewOnHover)return;const w=P.target;if(!(w instanceof Element))return;const x=w.closest('[data-ehx-tracked="1"]');if(!x||x.closest("table.itg.glte")||x===u)return;const S=x.dataset.ehxKey,C=Nn(x);if(!S||!C)return;const L=De(C.href);if(!L)return;M(),u=x,d=S,f=P.clientX,h=P.clientY;const F=++_;c=window.setTimeout(()=>{if(c=null,d!==S||F!==_)return;const Y=$i(L.gid,L.token);if(Y){J(Y);return}bn([{gid:L.gid,token:L.token}]).then($=>{if(d!==S||F!==_)return;const T=$.get(S);T&&J(T)}).catch(()=>{})},Bp)},q=P=>{f=P.clientX,h=P.clientY,R.hidden||B(P.clientX,P.clientY)},j=P=>{if(!u)return;const w=P.relatedTarget;w instanceof Node&&u.contains(w)||M()},se=P=>{P.key==="Escape"&&!R.hidden&&M()},U=P=>{if(P.type==="auxclick"&&P.button!==1)return;const w=P.target;if(!(w instanceof Element)||w.closest(".ehx-tr-hide-btn"))return;const x=w.closest('a[href*="/g/"]');if(!x)return;const S=De(x.href);if(!S)return;ao(S.key);const C=x.closest('[data-ehx-tracked="1"]'),L=Ee();C&&A(C,L),O(L)},ee=()=>{s!==null&&window.clearTimeout(s),s=window.setTimeout(()=>{s=null,H()},qp)},pe=t?.parentElement??document.querySelector(".ido")??document.body,_e=new MutationObserver(P=>{if(i)return;let w=!1;for(const x of P)if(!(x.type!=="childList"||x.addedNodes.length===0)){for(const S of x.addedNodes)if(S instanceof Element){if(S.classList.contains("ehx-tr-meta")||S.classList.contains("ehx-tr-bar"))continue;if(S.matches(".itg, tr, .gl1t")||S.querySelector('.itg, a[href*="/g/"]')){w=!0;break}}if(w)break}w&&ee()});return pe&&_e.observe(pe,{childList:!0,subtree:!0}),document.addEventListener("click",U,!0),document.addEventListener("auxclick",U,!0),document.addEventListener("pointerover",re,!0),document.addEventListener("pointermove",q,{passive:!0}),document.addEventListener("pointerout",j,!0),window.addEventListener("scroll",M,{passive:!0}),window.addEventListener("keydown",se),window.addEventListener("ehx:page-appended",ee),window.addEventListener("ehx:tracker-changed",H),H(),()=>{M(),_e.disconnect(),s!==null&&(window.clearTimeout(s),s=null);for(const P of g)window.clearTimeout(P);g.clear(),document.removeEventListener("click",U,!0),document.removeEventListener("auxclick",U,!0),document.removeEventListener("pointerover",re,!0),document.removeEventListener("pointermove",q),document.removeEventListener("pointerout",j,!0),window.removeEventListener("scroll",M),window.removeEventListener("keydown",se),window.removeEventListener("ehx:page-appended",ee),window.removeEventListener("ehx:tracker-changed",H),N.remove(),R.remove(),e?.remove();for(const P of document.querySelectorAll('[data-ehx-tracked="1"]'))P.removeAttribute("data-ehx-tracked"),P.removeAttribute("data-ehx-key"),P.removeAttribute("data-ehx-filter-reason"),P.classList.remove("ehx-tr-soft","ehx-tr-hard","ehx-tr-visited","ehx-tr-down");for(const P of document.querySelectorAll(".ehx-tr-meta"))P.remove();_o=null}}function Jp(){const e=r=>{if(r instanceof Element){const o=r.closest("a[href]");if(o){const i=uo(o.href);if(i)return i}const a=r.closest("form[action]");if(a){const i=uo(a.action);if(i)return i}}return uo(location.href)},t=r=>{const o=r.target;if(!(o instanceof Element))return;const a=!!o.closest('a[href*="gettorrent"], a[href*=".torrent"], a[href*="magnet:"]'),i=!!o.closest('input[type="submit"], button[type="submit"], a[href*="hath"], a[href*="start="]');if(!a&&!i)return;const s=e(o);s&&os(s)},n=r=>{const o=e(r.target);o&&os(o)};return document.addEventListener("click",t,!0),document.addEventListener("submit",n,!0),()=>{document.removeEventListener("click",t,!0),document.removeEventListener("submit",n,!0)}}const Qp={id:"gallery.tracker",name:()=>l("mod.gallery.tracker.name"),description:()=>l("mod.gallery.tracker.desc"),sites:["exhentai","ehentai"],pages:"any",defaultEnabled:!0,mount(e){Ye&&(Ye(),Ye=null);let t=null;const n=location.pathname.includes("/archiver.php"),r=e.page==="torrents"||location.pathname.includes("/gallerytorrents.php");if(e.page==="galleryDetail"){const o=De(location.href);o&&ao(o.key)}else r||n?t=Jp():Co(e.page)&&(t=Xp());t&&(Ye=t,e.onCleanup(()=>{Ye===t&&(t(),Ye=null)}))},unmount(){Ye&&(Ye(),Ye=null)}},Zp=`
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
`;let ye=null;wr("settings-hub",()=>{ye?.close()});function _s(e,t){e.textContent=l(t?"settings.modules.active":"settings.modules.off"),e.className=`ehx-ui-badge ehx-ui-badge--${t?"success":"outline"}`}function e_(e){const t=Va(),n=$e(),r=Ot(je);let o=null,a=null;const i=de({checked:r,onChange:m=>{mr(je,m),o?.classList.toggle("ehx-hub-disabled",!m)}}),s=p("div",{className:"ehx-hub-preview"},[p("div",{className:"ehx-hub-preview-left"},[p("span",{className:"ehx-hub-preview-link"},[l("settings.preview.title")]),Dt({text:l("settings.preview.tag"),variant:"secondary"})]),p("span",{className:"ehx-hub-preview-btn"},[l("settings.preview.btn")])]),c=new Map,u=p("div",{className:"ehx-hub-grid"},kr.map(m=>{const E=un[m],D=vc({bg:E.bg,surface:E.surface,accent:E.accent}),N=p("button",{type:"button",className:"ehx-hub-tile",onClick:()=>{Er({preset:m});for(const[R,I]of c)I.setAttribute("aria-checked",String(R===m));a&&(a.style.backgroundColor=un[m].accent)}},[D,p("span",{className:"ehx-hub-tile-label"},[E.label])]);return N.setAttribute("role","radio"),N.setAttribute("aria-checked",String(t.preset===m)),c.set(m,N),N}));u.setAttribute("role","radiogroup");const d=new Map,_=p("div",{className:"ehx-hub-grid"},Ha.map(m=>{const E=p("span",{className:"ehx-hub-dot"}),D=m==="theme"?un[t.preset].accent:m==="zinc"?"#e4e4e7":Ba[m];E.style.backgroundColor=D,m==="theme"&&(a=E);const N=p("button",{type:"button",className:"ehx-hub-tile ehx-hub-tile--accent",onClick:()=>{Er({accent:m});for(const[R,I]of d)I.setAttribute("aria-checked",String(R===m))}},[E,p("span",{className:"ehx-hub-tile-label"},[l(`settings.accent.${m}`)])]);return N.setAttribute("role","radio"),N.setAttribute("aria-checked",String(t.accent===m)),d.set(m,N),N}));_.setAttribute("role","radiogroup");const f=ln({value:t.radius,options:za.map(m=>({value:m,label:l(`settings.radius.${m}`)})),onChange:m=>{Er({radius:m})}}),h=ln({value:li(),size:"sm",fullWidth:!0,options:["br","bl","tr","tl"].map(m=>({value:m,label:l(`settings.dockPos.${m}`)})),onChange:m=>{vd(m),gs()?.rerender()}}),g=de({checked:n.fullWidth,onChange:m=>{it({fullWidth:m}),mn()}}),v=de({checked:n.adsBeGone,onChange:m=>{it({adsBeGone:m}),mn()}});o=p("div",{className:r?"ehx-hub-stack":"ehx-hub-stack ehx-hub-disabled"},[s,p("div",{className:"ehx-hub-block"},[p("div",{className:"ehx-hub-label"},[l("settings.shadcn.preset")]),u]),p("div",{className:"ehx-hub-block"},[p("div",{className:"ehx-hub-label"},[l("settings.shadcn.accent")]),_]),ue({label:l("settings.shadcn.radius"),control:f})]),e.masterSwitch=i,e.themeControlsWrap=o;const y=rt({content:[p("div",{className:"ehx-hub-stack"},[ue({label:l("settings.shadcn.enable"),control:i}),o,ue({label:l("settings.fullWidth"),control:g}),ue({label:l("settings.adsBeGone"),control:v}),p("div",{className:"ehx-hub-block"},[p("div",{className:"ehx-hub-label"},[l("settings.dockPos")]),h])])]});return p("div",{className:"ehx-hub-stack"},[y])}function t_(e){e.moduleRows.clear();const n=Oc().map(s=>{const c=p("div",{className:"ehx-hub-mod-info"},[p("span",{className:"ehx-hub-mod-name"},[s.name]),s.description?p("span",{className:"ehx-hub-mod-desc"},[s.description]):null]);if(s.locked){const _=Dt({text:l("settings.modules.locked"),variant:"secondary"});return p("div",{className:"ehx-hub-mod-row"},[c,p("div",{className:"ehx-hub-mod-right"},[_])])}const u=Dt({text:s.enabled?l("settings.modules.active"):l("settings.modules.off"),variant:s.enabled?"success":"outline"}),d=de({checked:s.enabled,onChange:_=>{mr(s.id,_),_s(u,_)}});return e.moduleRows.set(s.id,{sw:d,badgeEl:u}),p("div",{className:"ehx-hub-mod-row"},[c,p("div",{className:"ehx-hub-mod-right"},[u,d])])}),r=ln({value:Na(),options:[{value:"auto",label:l("common.lang.auto")},{value:"ru",label:l("common.lang.ru")},{value:"en",label:l("common.lang.en")}],onChange:s=>{Ic(s)}}),o=z({label:l("settings.updates.check"),variant:"outline",size:"sm",onClick:async()=>{const s=await yr(!0);s?s.hasUpdate?K({title:`${l("common.updateAvailable")} v${s.latestVersion}`,variant:"warning",action:{label:l("common.install"),onClick:()=>window.open(s.downloadUrl,"_blank","noopener,noreferrer")}}):K({title:`${l("common.upToDate")}: v${s.currentVersion}`,variant:"success"}):K({title:l("common.updateFailed"),variant:"destructive"})}}),a=rt({content:[p("div",{className:"ehx-hub-stack"},n)]}),i=rt({title:l("settings.general"),content:[p("div",{className:"ehx-hub-stack"},[ue({label:l("common.language"),control:r}),ue({label:l("settings.updates.check"),control:o})])]});return p("div",{className:"ehx-hub-stack"},[a,i])}function n_(){const e=Ee(),t=de({checked:e.filtersEnabled,onChange:v=>{Te({filtersEnabled:v}),qe()}}),n=de({checked:e.softHide,onChange:v=>{Te({softHide:v}),qe()}}),r=de({checked:e.hideVisited,onChange:v=>{Te({hideVisited:v}),qe()}}),o=de({checked:e.tagPreviewOnHover,onChange:v=>{Te({tagPreviewOnHover:v}),qe()}}),a=Fe({type:"number",value:String(e.minPages),className:"ehx-hub-num",onChange:()=>{const v=Math.max(0,Number.parseInt(a.value,10)||0);a.value=String(v),Te({minPages:v}),qe()}}),i=Fe({type:"number",value:String(e.minRating),className:"ehx-hub-num",onChange:()=>{const v=Math.max(0,Math.min(5,Number.parseFloat(i.value)||0));i.value=String(v),Te({minRating:v}),qe()}});i.setAttribute("step","0.5");const s=_t({value:e.titleRegex,rows:2,className:"ehx-hub-mono",onChange:()=>{Te({titleRegex:s.value}),qe()}}),c=_t({value:e.uploaderRegex,rows:2,className:"ehx-hub-mono",onChange:()=>{Te({uploaderRegex:c.value}),qe()}}),u=_t({value:e.tagRegex,rows:2,className:"ehx-hub-mono",onChange:()=>{Te({tagRegex:u.value}),qe()}});let d=null;const _=_t({rows:3,className:"ehx-hub-mono"}),f=rt({content:[p("div",{className:"ehx-hub-stack"},[ue({label:l("tracker.filtersEnabled"),control:t}),ue({label:l("tracker.softHide"),control:n}),ue({label:l("tracker.hideVisited"),control:r}),ue({label:l("tracker.tagPreview"),control:o}),p("div",{className:"ehx-hub-grid2"},[ue({label:l("tracker.minPages"),control:a}),ue({label:l("tracker.minRating"),control:i})]),p("div",{className:"ehx-hub-block"},[p("div",{className:"ehx-hub-label"},[l("tracker.titleRegex")]),s]),p("div",{className:"ehx-hub-block"},[p("div",{className:"ehx-hub-label"},[l("tracker.uploaderRegex")]),c]),p("div",{className:"ehx-hub-block"},[p("div",{className:"ehx-hub-label"},[l("tracker.tagRegex")]),u])])]}),h=z({label:l("common.save"),variant:"default",size:"sm",onClick:()=>{const v=ss(_.value);K({title:`${l("tracker.imported")}: ${v}`,variant:"success"}),_.value="",d&&(d.hidden=!0),qe()}});d=p("div",{className:"ehx-hub-block"},[_,p("div",{className:"ehx-hub-mod-right"},[h])]),d.hidden=!0;const g=rt({title:l("tracker.history"),content:[p("div",{className:"ehx-hub-stack"},[p("div",{className:"ehx-hub-mod-right"},[z({label:l("tracker.openHistory"),variant:"secondary",size:"sm",onClick:()=>{ye?.close(),us("visited")}}),z({label:l("tracker.export"),variant:"outline",size:"sm",onClick:()=>{ut(Lp()),K({title:l("common.copied"),variant:"success"})}}),z({label:l("tracker.import"),variant:"outline",size:"sm",onClick:()=>{d&&(d.hidden=!d.hidden)}})]),d])]});return p("div",{className:"ehx-hub-stack"},[f,g])}function r_(){const e=yn(),t=de({checked:e.showChips,onChange:f=>{Wi({showChips:f}),xp()}}),n=ln({value:String(e.cacheTtlDays),options:[{value:"1",label:"1d"},{value:"7",label:"7d"},{value:"30",label:"30d"}],onChange:f=>{Wi({cacheTtlDays:Number(f)||1})}}),r=z({label:`${l("ts.clearCache")} (${Gu()})`,variant:"outline",size:"sm",onClick:()=>{Ku(),r.textContent=`${l("ts.clearCache")} (0)`,K({title:l("ts.cacheCleared"),variant:"success"})}}),o=z({label:l("ts.copyBookmarks"),variant:"outline",size:"sm",onClick:()=>{ut(Qu()),K({title:l("common.copied"),variant:"success"})}}),a=rt({title:l("mod.search.tagSuggest.name"),content:[p("div",{className:"ehx-hub-stack"},[ue({label:l("ts.chipsToggle"),control:t}),ue({label:l("ts.cacheTtl"),control:n}),p("div",{className:"ehx-hub-mod-right"},[r,o])])]}),i=$e(),s=Fe({type:"number",value:String(i.maxPages),className:"ehx-hub-num",onChange:()=>{const f=Math.max(0,Math.min(500,Number.parseInt(s.value,10)||0));s.value=String(f),it({maxPages:f})}}),c=rt({title:l("mod.gallery.autopager.name"),content:[p("div",{className:"ehx-hub-stack"},[ue({label:l("ap.infiniteList"),control:de({checked:i.infiniteList,onChange:f=>it({infiniteList:f})})}),ue({label:l("ap.moreThumbs"),control:de({checked:i.moreThumbs,onChange:f=>it({moreThumbs:f})})}),ue({label:l("ap.commentPause"),control:de({checked:i.commentPauseControl,onChange:f=>it({commentPauseControl:f})})}),ue({label:l("ap.prefetchNext"),control:de({checked:i.prefetchNext,onChange:f=>it({prefetchNext:f})})}),ue({label:l("ap.liveUrl"),control:de({checked:i.liveUrlUpdate,onChange:f=>it({liveUrlUpdate:f})})}),ue({label:l("ap.maxPages"),control:s})])]}),u=Vr(),d=(f,h)=>ue({label:h,control:de({checked:!!u[f],onChange:g=>{Tu({[f]:g})}})}),_=rt({title:l("mod.gallery.enhancer.name"),content:[p("div",{className:"ehx-hub-stack"},[d("quickFavorite",l("enh.quickFav")),d("betterPopups",l("enh.betterPopups")),d("copyMagnet",l("enh.copyMagnet")),d("quickSingleTorrent",l("enh.quickTorrent")),d("japaneseTabTitle",l("enh.jpTitle")),d("thumbHoverPreview",l("enh.hoverPreview")),d("commentUrlLinks",l("enh.commentLinks")),d("alternativeRating",l("enh.altRating")),d("jumpButtons",l("enh.jumpButtons")),d("openInNewTab",l("enh.openNewTab")),d("improvedNavBar",l("enh.improvedNav")),d("collectDawnReward",l("enh.dawnReward")),d("keyboardNav",l("enh.keyNav")),d("mpvEnhancer",l("enh.mpv")),d("galleryTagSearch",l("enh.galleryTagSearch"))])]});return p("div",{className:"ehx-hub-stack"},[a,c,_])}function fo(e="appearance"){ve("ehx-settings-hub",Zp),Pr("settings-hub"),ye?.isOpen()&&ye.close();let t=e,n=null,r=null;const o={masterSwitch:null,themeControlsWrap:null,moduleRows:new Map};function a(){return o.masterSwitch=null,o.themeControlsWrap=null,o.moduleRows.clear(),wa({value:t,onChange:c=>{(c==="appearance"||c==="modules"||c==="filters"||c==="tools")&&(t=c)},items:[{value:"appearance",label:l("settings.tab.appearance"),content:()=>e_(o)},{value:"modules",label:l("settings.tab.modules"),content:()=>t_(o)},{value:"filters",label:l("settings.tab.filters"),content:()=>n_()},{value:"tools",label:l("settings.tab.tools"),content:()=>r_()}]})}const i=p("span",{className:"ehx-hub-version"},["v1.0.0"]),s=z({label:l("common.close"),variant:"secondary",size:"sm",onClick:()=>ye?.close()});ye=Ht({title:l("settings.title"),size:"lg",content:()=>[a()],footer:[i,s],onClose:()=>{n?.(),n=null,r?.(),r=null,ye=null}}),ye.open(),n=Ma(()=>{if(!ye?.isOpen())return;const c=Ot(je);o.masterSwitch&&o.masterSwitch.isConnected&&bt(o.masterSwitch,c),o.themeControlsWrap&&o.themeControlsWrap.isConnected&&o.themeControlsWrap.classList.toggle("ehx-hub-disabled",!c);for(const[u,d]of o.moduleRows){if(!d.sw.isConnected)continue;const _=Ot(u);bt(d.sw,_),_s(d.badgeEl,_)}}),r=zt(()=>{if(!ye?.isOpen())return;const c=ye.element.querySelector(".ehx-ui-dialog__title");c&&(c.textContent=l("settings.title"));const u=ye.element.querySelector(".ehx-ui-dialog__close");u&&u.setAttribute("aria-label",l("common.close")),s.textContent=l("common.close"),ye.body.replaceChildren(a())})}function ho(){if(me()!=="exhentai"||!document.body)return!1;const e=Array.from(document.querySelectorAll("img"));if(e.some(r=>{const o=r.src||"";return o.includes("kokomade")||o.includes("sadpanda")}))return!0;const t=(document.body.innerText||"").trim();return!!!document.querySelector("#nb, #toppane, .ido, .gdt, .itg, #i1")&&t.length===0&&e.length<=1}function o_(){return me()==="forums"?(document.body?.innerHTML||"").includes("Welcome Guest"):location.pathname.includes("/bounce_login.php")}function a_(e,t){if(me()==="exhentai"){if(ho())return"sad_panda";if(!((Le(t.ipb_member_id)||Le(e.ipb_member_id))&&(Me(t.ipb_pass_hash)||Me(e.ipb_pass_hash))))return"missing_credentials";const o=(t.igneous??"").toLowerCase();if(o==="mystery"||o==="deleted"){if(!Ce(e.igneous))return"igneous_mystery"}else if(!o&&!Ce(e.igneous))return"missing_igneous"}return o_()?"unauthenticated_page":null}let Xe=null,fs=null;async function hs(){let e=at();const t=await hd(),n=me(),r=[];if(e.autoSyncEH&&(n==="ehentai"||n==="forums")){const o={};Le(t.ipb_member_id)&&t.ipb_member_id!==e.ipb_member_id&&(o.ipb_member_id=t.ipb_member_id),Me(t.ipb_pass_hash)&&t.ipb_pass_hash!==e.ipb_pass_hash&&(o.ipb_pass_hash=t.ipb_pass_hash),Object.keys(o).length>0&&(e=Ct(o))}if(n==="exhentai"){if(e.syncFromExHentai){const s={};Le(t.ipb_member_id)&&t.ipb_member_id!==e.ipb_member_id&&(s.ipb_member_id=t.ipb_member_id),Me(t.ipb_pass_hash)&&t.ipb_pass_hash!==e.ipb_pass_hash&&(s.ipb_pass_hash=t.ipb_pass_hash),Object.keys(s).length>0&&(e=Ct(s))}const o=[],a=t.igneous;Ce(a)?a!==e.igneous&&(e=Ct({igneous:a})):Ce(e.igneous)&&o.push(Nr("igneous",e.igneous,".exhentai.org").then(s=>({key:"igneous",ok:s})));for(const s of["ipb_member_id","ipb_pass_hash","nw","datatags"]){const c=e[s];!c||t[s]===c||s==="ipb_member_id"&&!Le(c)||s==="ipb_pass_hash"&&!Me(c)||o.push(Nr(s,c,".exhentai.org").then(u=>({key:s,ok:u})))}const i=await Promise.all(o);for(const s of i)s.ok&&r.push(s.key)}return{restoredKeys:r,currentCookies:t}}function gs(){return Xe}const i_={id:"auth",name:()=>l("auth.moduleName"),description:()=>l("auth.moduleDesc"),pages:"any",defaultEnabled:!0,locked:!0,early(){fs=hs()},mount(){Xe||(Xe=Sd()),(fs??hs()).then(async({restoredKeys:t,currentCookies:n})=>{const r=at(),o=me(),a=md();if(a&&(o==="forums"||o==="ehentai")&&Le(n.ipb_member_id)&&Me(n.ipb_pass_hash)){const c=n.ipb_member_id,u=n.ipb_pass_hash,d=await ai(c,u),_={ipb_member_id:c,ipb_pass_hash:u};d&&Ce(d)&&(_.igneous=d);const f=Ct(_);await $t(f),Mr(null),location.href=a;return}if(t.some(fd)&&r.autoReload&&ho()&&!wd()){Pd(),location.reload();return}ho()||sessionStorage.removeItem("ehx_auth_reloaded");const s=a_(r,n);Dr(s!==null&&o==="exhentai"),Xe?.setWarning(s),s&&r.autoOpenOnFail&&!yd()&&Xe?.open(s),yr(!1).then(c=>{c&&Xe?.setUpdateInfo(c)})})},menuCommands(){const e=me()==="exhentai";return[{id:"auth.open",label:()=>l("menu.open"),action:()=>Xe?.open()},{id:"core.settings",label:()=>l("menu.settings"),action:()=>fo("appearance")},{id:"auth.restore",label:()=>l("menu.restore"),action:async()=>{await $t(at()),Ft(),location.reload()}},{id:"auth.copy",label:()=>l("menu.copyJson"),action:()=>{ut(oi(at())),K({title:l("common.copied"),variant:"success"})}},{id:"auth.switchSite",label:()=>l(e?"menu.toEH":"menu.toEx"),action:()=>{const t=e?"e-hentai.org":"exhentai.org";location.href=`https://${t}${location.pathname}${location.search}${location.hash}`}},{id:"auth.checkUpdates",label:()=>l("menu.checkUpdates"),action:async()=>{const t=await yr(!0);Xe?.setUpdateInfo(t),t?.hasUpdate?Xe?.open():K(t?{title:`${l("common.upToDate")}: v${t.currentVersion}`,variant:"success"}:{title:l("common.updateFailed"),variant:"destructive"})}}]}},s_=["gid","token","url","title","category","uploader","rating","pages","dateUploaded","dateFavorited","favcat","favcatTitle","favnote","thumbnail","tags"],l_=/(\d+)\s+pages?\b/i,c_=/Favorited:\s*(\d{4}-\d{2}-\d{2}(?:\s+\d{2}:\d{2})?)/i,d_=/favcat=(\d)/i,u_=/^Note:\s*/i,ms=/^data:image\//i;function p_(e){return e.trim().replace(/\/+$/,"")}function __(e){const n=(e.getAttribute("style")??"").match(/background-position\s*:\s*([^;]+)/i);if(n&&n[1])return n[1].trim();const r=e;return r.style&&typeof r.style.backgroundPosition=="string"?r.style.backgroundPosition:""}function f_(e){const t=e.querySelector("img");if(!t)return null;const n=t.getAttribute("data-src")?.trim()??"",r=t.getAttribute("src")?.trim()??"";return n&&!ms.test(n)?n:r&&!ms.test(r)?r:n||r||null}function h_(e,t){for(const n of t){const r=Array.from(e.querySelectorAll(n));for(const o of r){const i=(o.textContent??"").match(l_);if(i&&i[1]){const s=Number.parseInt(i[1],10);if(Number.isFinite(s)&&s>=0)return s}}}return null}function g_(e){const t=e.querySelector('[id^="favorited_"]');if(t){const a=t.textContent?.trim()??"";if(a)return a}const o=(e.querySelector(".gl3e")?.textContent??e.textContent??"").match(c_);return o&&o[1]?o[1].trim():null}function m_(e,t,n){const r=[t?.getAttribute("title"),e.querySelector(".glfav")?.getAttribute("title"),e.querySelector(".glfav")?.textContent,e.querySelector('[id^="posted_"]')?.getAttribute("title")];for(const o of r){const a=o?.trim();if(!a)continue;return{favcat:n.has(a)?n.get(a)??null:null,favcatTitle:a}}return{favcat:null,favcatTitle:null}}function b_(e){const t=e.querySelector('.glfnote, [id^="favnote_"]');return t&&(t.textContent??"").trim().replace(u_,"").trim()||null}function x_(e){const t={},n=Array.from(e.querySelectorAll(".gt, .gtl"));for(const r of n){const o=(r.getAttribute("title")||r.getAttribute("data-tag")||r.textContent||"").trim();if(!o)continue;const a=o.indexOf(":"),i=a>0?o.slice(0,a).trim().toLowerCase():"misc",s=a>0?o.slice(a+1).trim():o;if(!s)continue;const c=t[i]??(t[i]=[]);c.includes(s)||c.push(s)}return t}function v_(e,t,n,r){const o=e.querySelector('a[href*="/g/"]');if(!o)return null;const a=o.getAttribute("href")??"",i=De(a);if(!i)return null;const c=(e.querySelector(".glink")?.textContent??o.getAttribute("title")??o.textContent??"").trim(),u=(e.querySelector(".cn, .cs")?.textContent??"").trim(),d=e.querySelector('[id^="posted_"]'),_=d?.textContent?.trim()||null,f=g_(e),g=e.querySelector('a[href*="/uploader/"]')?.textContent?.trim()||null,v=e.querySelector(".ir"),y=v?Ci(__(v)):null,{favcat:m,favcatTitle:E}=m_(e,d,t),D=b_(e),N=f_(e),R=h_(e,r),I=x_(e);return{gid:i.gid,token:i.token,url:`${n}/g/${i.gid}/${i.token}/`,title:c,dateUploaded:_,dateFavorited:f,category:u,uploader:g,rating:y,favcat:m,favcatTitle:E,favnote:D,thumbnail:N,pages:R,tags:I}}function bs(e,t){const n=new Map;return t&&t.forEach((o,a)=>{const i=o.trim();i&&a>=0&&a<=9&&n.set(i,a)}),Array.from(e.querySelectorAll(".ido > .nosel > .fp")).forEach((o,a)=>{const s=(o.getAttribute("onclick")??"").match(d_);let c=null;if(s&&s[1]?c=Number.parseInt(s[1],10):a<10&&!/show\s+all/i.test(o.textContent??"")&&(c=a),c===null||c<0||c>9)return;const u=Array.from(o.querySelectorAll("div")),d=(u.length>0?u[u.length-1]?.textContent:o.textContent)?.trim();d&&n.set(d,c)}),n}function xs(e,t,n){const r=p_(n),o=So(e);let a=[],i=[".gl3e div",".gl4c div",".gl5t div",".gl4m div"];o==="t"?(a=Array.from(e.querySelectorAll("div.itg.gld > div.gl1t")),i=[".gl5t div",".gl5t",".gl6t div","div"]):o==="e"?(a=Array.from(e.querySelectorAll("table.itg.glte tr")),i=[".gl3e div",".gl3e","td.gl2e div"]):o==="l"?(a=Array.from(e.querySelectorAll("table.itg.gltc tr")),i=[".gl4c div",".gl4c","td.gl4c"]):o==="m"||o==="p"?(a=Array.from(e.querySelectorAll("table.itg.gltm tr")),i=[".gl4m div",".gl4m","td.gl4m","td"]):a=Array.from(e.querySelectorAll("div.itg.gld > div.gl1t, table.itg tr"));const s=[];for(const c of a){const u=v_(c,t,r,i);u&&s.push(u)}return s}function vs(e,t){const n=['.searchnav a[href*="next="]',"#dnext","#unext"];for(const r of n){const o=e.querySelector(r);if(!o)continue;const a=o.getAttribute("href")?.trim()??"";if(!(!a||a==="#"||/^javascript:/i.test(a)))try{const i=new URL(a,t).href;if(i===t)continue;return i}catch{continue}}return null}function go(e,t){return e.map(n=>t?`${n.url} - ${n.title}`:n.url).join(`
`)}function y_(e,t){return JSON.stringify({source_script:"exhentai-suite",source_site:t,date_generated:new Date().toISOString(),count:e.length,favorites:e},null,2)}function xe(e){if(e==null)return"";const t=String(e);return/[",\r\n]/.test(t)?`"${t.replace(/"/g,'""')}"`:t}function w_(e){const t=[];for(const[n,r]of Object.entries(e))for(const o of r)t.push(n?`${n}:${o}`:o);return t.join("; ")}function P_(e){const t=[s_.join(",")];for(const n of e)t.push([xe(n.gid),xe(n.token),xe(n.url),xe(n.title),xe(n.category),xe(n.uploader),xe(n.rating),xe(n.pages),xe(n.dateUploaded),xe(n.dateFavorited),xe(n.favcat),xe(n.favcatTitle),xe(n.favnote),xe(n.thumbnail),xe(w_(n.tags))].join(","));return t.join(`\r
`)}function mo(e,t,n){const r=new Blob([t],{type:n}),o=URL.createObjectURL(r),a=document.createElement("a");a.href=o,a.download=e,a.style.display="none",document.body.appendChild(a);try{a.click()}finally{a.remove(),window.setTimeout(()=>URL.revokeObjectURL(o),1e3)}}const bo=10,k_=1500,S_=15e3;function C_(){try{const e=window,t=e.AudioContext??e.webkitAudioContext;if(!t)return null;const n=new t,r=n.createOscillator(),o=n.createGain();return o.gain.value=0,r.connect(o),o.connect(n.destination),r.start(),n.state==="suspended"&&n.resume().catch(()=>{}),{stop:()=>{try{r.stop()}catch{}try{r.disconnect(),o.disconnect()}catch{}n.close().catch(()=>{})}}}catch{return null}}function ys(e,t){return e<=0||t.aborted?Promise.resolve():new Promise(n=>{const r=window.setTimeout(()=>{t.removeEventListener("abort",o),n()},e),o=()=>{window.clearTimeout(r),t.removeEventListener("abort",o),n()};t.addEventListener("abort",o,{once:!0})})}function ws(e,t,n){let r=0;for(const o of n)t.has(o.gid)||(t.add(o.gid),e.push(o),r+=1);return r}async function $_(e,t,n,r,o){let a=new Error("Request failed");for(let i=1;i<=bo;i+=1){if(r.aborted)throw new Error("Aborted");try{const s=await Ie({method:"GET",url:e,priority:3,timeout:25e3});if(s.status>=200&&s.status<300)return{text:s.text,finalUrl:s.finalUrl||e};a=new Error(`HTTP ${s.status}`)}catch(s){a=s instanceof Error?s:new Error("Request failed")}if(r.aborted)throw new Error("Aborted");if(i<bo){const s=Math.min(S_,k_*i);o({phase:"retrying",page:t,itemsCount:n,addedOnPage:0,currentUrl:e,message:`Retry ${i}/${bo} after ${a.message} (waiting ${Math.round(s/1e3)}s)`}),await ys(s,r)}}throw a}async function E_(e){const{startUrl:t,delayMs:n,hideTable:r,signal:o,onProgress:a,onItems:i}=e,s=[],c=new Set,u=new Set([t]);let d=location.origin;try{d=new URL(t).origin}catch{}let _=null,f="";r&&(_=document.querySelector("table.itg, div.itg.gld"),_&&(f=_.style.display,_.style.display="none"));const h=C_();try{let g=bs(document,Wr()),v=1;const y=xs(document,g,d),m=ws(s,c,y);if(i?.(s),a({phase:"running",page:v,itemsCount:s.length,addedOnPage:m,currentUrl:t,message:`Page ${v}: parsed ${m} items (total ${s.length})`}),o.aborted)return a({phase:"stopped",page:v,itemsCount:s.length,addedOnPage:0,currentUrl:t,message:`Stopped at page ${v} (${s.length} items)`}),s;let E=vs(document,t);for(;E&&!o.aborted&&!(u.has(E)||(u.add(E),await ys(n,o),o.aborted));){const D=v+1;let N;try{N=await $_(E,D,s.length,o,a)}catch(O){if(o.aborted)break;const H=O instanceof Error?O.message:"Request failed";return a({phase:"error",page:D,itemsCount:s.length,addedOnPage:0,currentUrl:E,message:`Failed on page ${D}: ${H}`}),s}if(o.aborted)break;const R=Et(N.text);g.size===0&&(g=bs(R,Wr()));const I=xs(R,g,d),A=ws(s,c,I);if(v=D,i?.(s),a({phase:"running",page:v,itemsCount:s.length,addedOnPage:A,currentUrl:N.finalUrl,message:`Page ${v}: parsed ${A} items (total ${s.length})`}),I.length===0)break;E=vs(R,N.finalUrl)}return o.aborted?a({phase:"stopped",page:v,itemsCount:s.length,addedOnPage:0,currentUrl:E??t,message:`Stopped at page ${v} (${s.length} items)`}):a({phase:"done",page:v,itemsCount:s.length,addedOnPage:0,currentUrl:t,message:`Completed ${v} pages (${s.length} items)`}),s}finally{h?.stop(),_&&(_.style.display=f)}}const T_="ehx-fav-export",A_=/[?&](page|prev|next|jump)=/i,N_=`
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
`;let ct=null,ze=null,Yt=null;function xo(){Yt!==null&&(window.clearTimeout(Yt),Yt=null)}function vo(e){const t=me(),n=new Date().toISOString().slice(0,19).replace(/[:T]/g,"-");return`${t}-favorites-${n}.${e}`}function L_(){const e=new Date,t=String(e.getHours()).padStart(2,"0"),n=String(e.getMinutes()).padStart(2,"0"),r=String(e.getSeconds()).padStart(2,"0");return`${t}:${n}:${r}`}function Ps(){if(xo(),ze&&(ze.abort(),ze=null),ct){const e=ct;ct=null,e.isOpen()&&e.close()}}function yo(){if(ct&&ct.isOpen())return;pt({mode:"adopted"}),ve(T_,N_);let e=[],t=!0,n=!1;const o=A_.test(location.search)?Ea({variant:"warning",title:l("fav.warnOffset")}):null,a=z({label:l("fav.start"),variant:"default",size:"sm"}),i=ql({className:"ehx-favexp-select",ariaLabel:l("fav.delay"),value:"1500",options:[{value:"1000",label:"1000 ms"},{value:"1500",label:"1500 ms"},{value:"3000",label:"3000 ms"}]}),s=de({id:"ehx-favexp-hide-table",checked:!1,ariaLabel:l("fav.hideTable")}),c=p("label",{className:"ehx-favexp-switch-label"},[s,p("span",{textContent:l("fav.hideTable")})]),u=hc({value:0,max:100,ariaLabel:l("fav.title")}),d=p("span",{textContent:l("fav.idle")}),_=p("span",{textContent:`0 ${l("fav.pages")} / 0 ${l("fav.items")}`}),f=p("div",{className:"ehx-favexp-log"});f.setAttribute("role","log"),f.setAttribute("aria-live","polite");const h=_t({rows:10,readOnly:!0,resize:"vertical",className:"ehx-favexp-preview",placeholder:l("fav.idle"),ariaLabel:l("fav.title")}),g=z({label:l("fav.toggleTitles"),variant:"outline",size:"sm",disabled:!0}),v=z({label:l("common.copy"),variant:"secondary",size:"sm",disabled:!0}),y=z({label:l("fav.downloadTxt"),variant:"default",size:"sm",disabled:!0}),m=z({label:l("fav.downloadJson"),variant:"default",size:"sm",disabled:!0}),E=z({label:l("fav.downloadCsv"),variant:"default",size:"sm",disabled:!0});function D(M){const J=p("div",{className:"ehx-favexp-log-line",textContent:`[${L_()}] ${M}`});f.appendChild(J),f.scrollTop=f.scrollHeight}function N(){const M=e.length>0;h.value=M?go(e,t):"",g.disabled=!M,v.disabled=!M,y.disabled=!M,m.disabled=!M,E.disabled=!M}function R(M){n=M,i.disabled=M,s.disabled=M,a.textContent="",a.appendChild(p("span",{textContent:l(M?"fav.stop":"fav.start")})),a.className=M?"ehx-ui-btn ehx-ui-btn--destructive ehx-ui-btn--size-sm":"ehx-ui-btn ehx-ui-btn--default ehx-ui-btn--size-sm"}function I(M){_.textContent=`${M.page} ${l("fav.pages")} / ${M.itemsCount} ${l("fav.items")}`,D(M.message),M.phase==="running"||M.phase==="retrying"?(d.textContent=`${l("fav.running")}...`,wt(u,null)):M.phase==="done"?(d.textContent=l("fav.done"),wt(u,M.itemsCount>0?100:0),M.itemsCount===0&&D(l("fav.noHits"))):M.phase==="stopped"?(d.textContent=l("fav.stopped"),wt(u,0)):M.phase==="error"&&(d.textContent=M.message,wt(u,0))}function A(){if(n)return;e=[],f.textContent="",N();const M=new AbortController;ze=M,R(!0),wt(u,null);const J=Number.parseInt(i.value,10),re=Number.isFinite(J)?J:1500,q=an(s);E_({startUrl:location.href,delayMs:re,hideTable:q,signal:M.signal,onProgress:I,onItems:j=>{e=j.slice(),N()}}).finally(()=>{ze===M&&(ze=null),R(!1)})}function O(){ze&&ze.abort()}a.addEventListener("click",()=>{n?O():A()}),g.addEventListener("click",()=>{t=!t,N()}),v.addEventListener("click",()=>{if(e.length===0)return;ut(go(e,t))&&(K({title:l("common.copied"),duration:2e3}),xo(),v.textContent="",v.appendChild(p("span",{textContent:l("common.copied")})),Yt=window.setTimeout(()=>{Yt=null,v.textContent="",v.appendChild(p("span",{textContent:l("common.copy")}))},1500))}),y.addEventListener("click",()=>{e.length!==0&&mo(vo("txt"),go(e,t),"text/plain;charset=utf-8")}),m.addEventListener("click",()=>{e.length!==0&&mo(vo("json"),y_(e,me()),"application/json;charset=utf-8")}),E.addEventListener("click",()=>{e.length!==0&&mo(vo("csv"),P_(e),"text/csv;charset=utf-8")});const H=p("div",{className:"ehx-favexp-stack"},[o,p("div",{className:"ehx-favexp-controls"},[a,p("div",{className:"ehx-favexp-field"},[p("span",{textContent:l("fav.delay")}),i]),c]),u,p("div",{className:"ehx-favexp-status"},[d,_]),f,h]),V=p("div",{className:"ehx-favexp-footer"},[g,p("div",{className:"ehx-favexp-footer-spacer"}),v,y,m,E]),B=Ht({title:l("fav.title"),size:"lg",content:H,footer:[V],onClose:()=>{xo(),ze&&(ze.abort(),ze=null),ct===B&&(ct=null)}});ct=B,B.open()}function M_(e){const t=document.querySelector("#nb");if(t){const r=p("a",{href:"#",textContent:l("fav.exportBtn"),onClick:a=>{a.preventDefault(),yo()}});r.setAttribute("role","button");const o=p("div",{dataset:{ehxFavExport:"1"}},[r]);t.appendChild(o),e.onCleanup(()=>{o.remove()});return}const n=document.querySelector(".ido > .nosel");if(n){pt({mode:"adopted"});const r=z({label:l("fav.exportBtn"),size:"sm",variant:"outline",onClick:()=>yo()}),o=It([r],{theme:"dark"});o.dataset.ehxFavExport="1",o.style.display="inline-flex",o.style.margin="4px",n.appendChild(o),e.onCleanup(()=>{o.remove()})}}const I_=[i_,dd,yp,Qp,Kd,Bu,{id:"favorites.export",name:()=>l("mod.favorites.export.name"),description:()=>l("mod.favorites.export.desc"),sites:["exhentai","ehentai"],pages:["favorites"],defaultEnabled:!0,mount(e){M_(e),e.onCleanup(()=>{Ps()})},unmount(){Ps()},menuCommands(){return[{id:"favorites.export.open",label:()=>l("fav.exportBtn"),action:yo}]}}];function R_(){Rc(),zc(I_),qc(),zt(()=>{br(),gs()?.rerender()});const e=()=>{Ra(),br()};document.readyState==="loading"?document.addEventListener("DOMContentLoaded",e,{once:!0}):e()}R_()})();

  } catch (error) {
    console.error("[EHX] failed to start", error);
  }
})();
