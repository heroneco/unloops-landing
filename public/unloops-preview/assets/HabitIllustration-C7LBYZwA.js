import{a as e,n as t,t as n}from"./jsx-runtime-B-hcVAMW.js";import{C as r,E as i,S as a,T as o,a as s,c,d as l,f as u,g as d,h as f,l as p,m,p as h,s as g,u as _,v,w as y,x as b}from"./ActivityIllustration-DaaTHYY2.js";import{G as x,Hn as S,Un as C,W as w,Wn as T,Y as E,gt as D,kn as O,lt as k,n as A,p as ee,t as te,ut as j,vt as ne,x as re,zn as M}from"./appRepository-CUgpLUsX.js";var N=O(`chevron-down`,[[`path`,{d:`m6 9 6 6 6-6`,key:`qrunsl`}]]),P=O(`loader-circle`,[[`path`,{d:`M21 12a9 9 0 1 1-6.219-8.56`,key:`13zald`}]]),ie=O(`rotate-ccw`,[[`path`,{d:`M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8`,key:`1357e3`}],[`path`,{d:`M3 3v5h5`,key:`1xhq8a`}]]),F=O(`x`,[[`path`,{d:`M18 6 6 18`,key:`1bl5f8`}],[`path`,{d:`m6 6 12 12`,key:`d8bk6v`}]]),I=e(t(),1),L=n();function R({inline:e=!1}){let{t}=M();return(0,L.jsxs)(`section`,{role:`status`,"aria-live":`polite`,className:`repository-loading${e?` repository-loading--inline`:``}`,children:[(0,L.jsx)(`span`,{className:`sr-only`,children:t(`cutover.loading`)}),(0,L.jsx)(`span`,{"aria-hidden":`true`,className:`repository-loading-spinner`,children:(0,L.jsx)(P,{className:`size-12 animate-spin motion-reduce:animate-none`})}),(0,L.jsx)(`div`,{"aria-hidden":`true`,className:`repository-loading-scene`,children:(0,L.jsx)(`div`,{className:`repository-loading-art`,children:(0,L.jsx)(`img`,{src:`/unloops-preview/images/squirrel.webp`,alt:``,width:`1200`,height:`800`,decoding:`async`,fetchPriority:`high`,className:`repository-loading-illustration`})})})]})}var z=(0,I.createContext)(!1),ae=()=>(0,I.useContext)(z);function B(e=A){return(0,I.useEffect)(()=>{e.initialize()},[e]),(0,I.useSyncExternalStore)(e.subscribe,e.getSnapshot,e.getServerSnapshot)}function oe(){return B().data!==null}function se(e,t,n=[]){let r=B();return(0,I.useMemo)(()=>r.data===null?t:e(),[r,...n])}var V=Object.defineProperty,H=(e,t)=>V(e,`name`,{value:t,configurable:!0}),ce=`Dialog`,[le,ue]=y(ce),[U,W]=le(ce),de=H(e=>{let{__scopeDialog:t,children:n,open:r,defaultOpen:i,onOpenChange:o,modal:s=!0}=e,c=I.useRef(null),l=I.useRef(null),[d,f]=a({prop:r,defaultProp:i??!1,onChange:o,caller:ce}),[p,m]=I.useState(0),[h,g]=I.useState(0);return(0,L.jsx)(U,{scope:t,triggerRef:c,contentRef:l,contentId:u(),titleId:u(),descriptionId:u(),titlePresent:p>0,descriptionPresent:h>0,setTitleCount:m,setDescriptionCount:g,open:d,onOpenChange:f,onOpenToggle:I.useCallback(()=>f(e=>!e),[f]),modal:s,children:n})},`Dialog`),fe=`DialogTrigger`,G=I.forwardRef(H(function(e,t){let{__scopeDialog:n,...r}=e,a=W(fe,n),s=o(t,a.triggerRef);return(0,L.jsx)(v.button,{type:`button`,"aria-haspopup":`dialog`,"aria-expanded":a.open,"aria-controls":a.open?a.contentId:void 0,"data-state":Ae(a.open),...r,ref:s,onClick:i(e.onClick,a.onOpenToggle)})},`DialogTrigger`)),pe=`DialogPortal`,[me,he]=le(pe,{forceMount:void 0}),ge=H(e=>{let{__scopeDialog:t,forceMount:n,children:r,container:i}=e,a=W(pe,t);return(0,L.jsx)(me,{scope:t,forceMount:n,children:I.Children.map(r,e=>(0,L.jsx)(_,{present:n||a.open,children:(0,L.jsx)(l,{asChild:!0,container:i,children:e})}))})},`DialogPortal`),K=`DialogOverlay`,_e=I.forwardRef(H(function(e,t){let n=he(K,e.__scopeDialog),{forceMount:r=n.forceMount,...i}=e,a=W(K,e.__scopeDialog);return a.modal?(0,L.jsx)(_,{present:r||a.open,children:(0,L.jsx)(ye,{...i,ref:t})}):null},`DialogOverlay`)),ve=b(`DialogOverlay.RemoveScroll`),ye=I.forwardRef(H(function(e,t){let{__scopeDialog:n,...r}=e,i=W(K,n),a=d(),s=o(t,a);return(0,L.jsx)(c,{as:ve,allowPinchZoom:!0,shards:[i.contentRef],children:(0,L.jsx)(v.div,{"data-state":Ae(i.open),...r,ref:s,style:{pointerEvents:`auto`,...r.style}})})},`DialogOverlayImpl`)),q=`DialogContent`,be=I.forwardRef(H(function(e,t){let n=he(q,e.__scopeDialog),{forceMount:r=n.forceMount,...i}=e,a=W(q,e.__scopeDialog);return(0,L.jsx)(_,{present:r||a.open,children:a.modal?(0,L.jsx)(xe,{...i,ref:t}):(0,L.jsx)(Se,{...i,ref:t})})},`DialogContent`)),xe=I.forwardRef(H(function(e,t){let n=W(q,e.__scopeDialog),r=I.useRef(null),a=o(t,n.contentRef,r);return I.useEffect(()=>{let e=r.current;if(e)return p(e)},[]),(0,L.jsx)(Ce,{...e,ref:a,trapFocus:n.open,disableOutsidePointerEvents:n.open,onCloseAutoFocus:i(e.onCloseAutoFocus,e=>{e.preventDefault(),n.triggerRef.current?.focus()}),onPointerDownOutside:i(e.onPointerDownOutside,e=>{let t=e.detail.originalEvent,n=t.button===0&&t.ctrlKey===!0;(t.button===2||n)&&e.preventDefault()}),onFocusOutside:i(e.onFocusOutside,e=>e.preventDefault())})},`DialogContentModal`)),Se=I.forwardRef(H(function(e,t){let n=W(q,e.__scopeDialog),r=I.useRef(!1),i=I.useRef(!1);return(0,L.jsx)(Ce,{...e,ref:t,trapFocus:!1,disableOutsidePointerEvents:!1,onCloseAutoFocus:t=>{e.onCloseAutoFocus?.(t),t.defaultPrevented||(r.current||n.triggerRef.current?.focus(),t.preventDefault()),r.current=!1,i.current=!1},onInteractOutside:t=>{e.onInteractOutside?.(t),t.defaultPrevented||(r.current=!0,t.detail.originalEvent.type===`pointerdown`&&(i.current=!0));let a=t.target;n.triggerRef.current?.contains(a)&&t.preventDefault(),t.detail.originalEvent.type===`focusin`&&i.current&&t.preventDefault()}})},`DialogContentNonModal`)),Ce=I.forwardRef(H(function(e,t){let{__scopeDialog:n,trapFocus:r,onOpenAutoFocus:i,onCloseAutoFocus:a,...o}=e,s=W(q,n);return m(),(0,L.jsx)(L.Fragment,{children:(0,L.jsx)(h,{asChild:!0,loop:!0,trapped:r,onMountAutoFocus:i,onUnmountAutoFocus:a,children:(0,L.jsx)(f,{role:`dialog`,id:s.contentId,"aria-describedby":s.descriptionPresent?s.descriptionId:void 0,"aria-labelledby":s.titlePresent?s.titleId:void 0,"data-state":Ae(s.open),...o,ref:t,deferPointerDownOutside:!0,onDismiss:()=>s.onOpenChange(!1)})})})},`DialogContentImpl`)),we=`DialogTitle`,Te=I.forwardRef(H(function(e,t){let{__scopeDialog:n,...i}=e,a=W(we,n),{setTitleCount:o}=a;return r(()=>(o(e=>e+1),()=>o(e=>e-1)),[o]),(0,L.jsx)(v.h2,{id:a.titleId,...i,ref:t})},`DialogTitle`)),Ee=`DialogDescription`,De=I.forwardRef(H(function(e,t){let{__scopeDialog:n,...i}=e,a=W(Ee,n),{setDescriptionCount:o}=a;return r(()=>(o(e=>e+1),()=>o(e=>e-1)),[o]),(0,L.jsx)(v.p,{id:a.descriptionId,...i,ref:t})},`DialogDescription`)),Oe=`DialogClose`,ke=I.forwardRef(H(function(e,t){let{__scopeDialog:n,...r}=e,a=W(Oe,n);return(0,L.jsx)(v.button,{type:`button`,...r,ref:t,onClick:i(e.onClick,()=>a.onOpenChange(!1))})},`DialogClose`));function Ae(e){return e?`open`:`closed`}H(Ae,`getState`);function je(e){if(!e||typeof document>`u`)return;let t=document.head||document.getElementsByTagName(`head`)[0],n=document.createElement(`style`);n.type=`text/css`,t.appendChild(n),n.styleSheet?n.styleSheet.cssText=e:n.appendChild(document.createTextNode(e))}var Me=I.createContext({drawerRef:{current:null},overlayRef:{current:null},onPress:()=>{},onRelease:()=>{},onDrag:()=>{},onNestedDrag:()=>{},onNestedOpenChange:()=>{},onNestedRelease:()=>{},openProp:void 0,dismissible:!1,isOpen:!1,isDragging:!1,keyboardIsOpen:{current:!1},snapPointsOffset:null,snapPoints:null,handleOnly:!1,modal:!1,shouldFade:!1,activeSnapPoint:null,onOpenChange:()=>{},setActiveSnapPoint:()=>{},closeDrawer:()=>{},direction:`bottom`,shouldAnimate:{current:!0},shouldScaleBackground:!1,setBackgroundColorOnScale:!0,noBodyStyles:!1,container:null,autoFocus:!1}),J=()=>{let e=I.useContext(Me);if(!e)throw Error(`useDrawerContext must be used within a Drawer.Root`);return e};je(`[data-vaul-drawer]{touch-action:none;will-change:transform;transition:transform .5s cubic-bezier(.32, .72, 0, 1);animation-duration:.5s;animation-timing-function:cubic-bezier(0.32,0.72,0,1)}[data-vaul-drawer][data-vaul-snap-points=false][data-vaul-drawer-direction=bottom][data-state=open]{animation-name:slideFromBottom}[data-vaul-drawer][data-vaul-snap-points=false][data-vaul-drawer-direction=bottom][data-state=closed]{animation-name:slideToBottom}[data-vaul-drawer][data-vaul-snap-points=false][data-vaul-drawer-direction=top][data-state=open]{animation-name:slideFromTop}[data-vaul-drawer][data-vaul-snap-points=false][data-vaul-drawer-direction=top][data-state=closed]{animation-name:slideToTop}[data-vaul-drawer][data-vaul-snap-points=false][data-vaul-drawer-direction=left][data-state=open]{animation-name:slideFromLeft}[data-vaul-drawer][data-vaul-snap-points=false][data-vaul-drawer-direction=left][data-state=closed]{animation-name:slideToLeft}[data-vaul-drawer][data-vaul-snap-points=false][data-vaul-drawer-direction=right][data-state=open]{animation-name:slideFromRight}[data-vaul-drawer][data-vaul-snap-points=false][data-vaul-drawer-direction=right][data-state=closed]{animation-name:slideToRight}[data-vaul-drawer][data-vaul-snap-points=true][data-vaul-drawer-direction=bottom]{transform:translate3d(0,var(--initial-transform,100%),0)}[data-vaul-drawer][data-vaul-snap-points=true][data-vaul-drawer-direction=top]{transform:translate3d(0,calc(var(--initial-transform,100%) * -1),0)}[data-vaul-drawer][data-vaul-snap-points=true][data-vaul-drawer-direction=left]{transform:translate3d(calc(var(--initial-transform,100%) * -1),0,0)}[data-vaul-drawer][data-vaul-snap-points=true][data-vaul-drawer-direction=right]{transform:translate3d(var(--initial-transform,100%),0,0)}[data-vaul-drawer][data-vaul-delayed-snap-points=true][data-vaul-drawer-direction=top]{transform:translate3d(0,var(--snap-point-height,0),0)}[data-vaul-drawer][data-vaul-delayed-snap-points=true][data-vaul-drawer-direction=bottom]{transform:translate3d(0,var(--snap-point-height,0),0)}[data-vaul-drawer][data-vaul-delayed-snap-points=true][data-vaul-drawer-direction=left]{transform:translate3d(var(--snap-point-height,0),0,0)}[data-vaul-drawer][data-vaul-delayed-snap-points=true][data-vaul-drawer-direction=right]{transform:translate3d(var(--snap-point-height,0),0,0)}[data-vaul-overlay][data-vaul-snap-points=false]{animation-duration:.5s;animation-timing-function:cubic-bezier(0.32,0.72,0,1)}[data-vaul-overlay][data-vaul-snap-points=false][data-state=open]{animation-name:fadeIn}[data-vaul-overlay][data-state=closed]{animation-name:fadeOut}[data-vaul-animate=false]{animation:none!important}[data-vaul-overlay][data-vaul-snap-points=true]{opacity:0;transition:opacity .5s cubic-bezier(.32, .72, 0, 1)}[data-vaul-overlay][data-vaul-snap-points=true]{opacity:1}[data-vaul-drawer]:not([data-vaul-custom-container=true])::after{content:'';position:absolute;background:inherit;background-color:inherit}[data-vaul-drawer][data-vaul-drawer-direction=top]::after{top:initial;bottom:100%;left:0;right:0;height:200%}[data-vaul-drawer][data-vaul-drawer-direction=bottom]::after{top:100%;bottom:initial;left:0;right:0;height:200%}[data-vaul-drawer][data-vaul-drawer-direction=left]::after{left:initial;right:100%;top:0;bottom:0;width:200%}[data-vaul-drawer][data-vaul-drawer-direction=right]::after{left:100%;right:initial;top:0;bottom:0;width:200%}[data-vaul-overlay][data-vaul-snap-points=true]:not([data-vaul-snap-points-overlay=true]):not(
[data-state=closed]
){opacity:0}[data-vaul-overlay][data-vaul-snap-points-overlay=true]{opacity:1}[data-vaul-handle]{display:block;position:relative;opacity:.7;background:#e2e2e4;margin-left:auto;margin-right:auto;height:5px;width:32px;border-radius:1rem;touch-action:pan-y}[data-vaul-handle]:active,[data-vaul-handle]:hover{opacity:1}[data-vaul-handle-hitarea]{position:absolute;left:50%;top:50%;transform:translate(-50%,-50%);width:max(100%,2.75rem);height:max(100%,2.75rem);touch-action:inherit}@media (hover:hover) and (pointer:fine){[data-vaul-drawer]{user-select:none}}@media (pointer:fine){[data-vaul-handle-hitarea]:{width:100%;height:100%}}@keyframes fadeIn{from{opacity:0}to{opacity:1}}@keyframes fadeOut{to{opacity:0}}@keyframes slideFromBottom{from{transform:translate3d(0,var(--initial-transform,100%),0)}to{transform:translate3d(0,0,0)}}@keyframes slideToBottom{to{transform:translate3d(0,var(--initial-transform,100%),0)}}@keyframes slideFromTop{from{transform:translate3d(0,calc(var(--initial-transform,100%) * -1),0)}to{transform:translate3d(0,0,0)}}@keyframes slideToTop{to{transform:translate3d(0,calc(var(--initial-transform,100%) * -1),0)}}@keyframes slideFromLeft{from{transform:translate3d(calc(var(--initial-transform,100%) * -1),0,0)}to{transform:translate3d(0,0,0)}}@keyframes slideToLeft{to{transform:translate3d(calc(var(--initial-transform,100%) * -1),0,0)}}@keyframes slideFromRight{from{transform:translate3d(var(--initial-transform,100%),0,0)}to{transform:translate3d(0,0,0)}}@keyframes slideToRight{to{transform:translate3d(var(--initial-transform,100%),0,0)}}`);function Ne(){let e=navigator.userAgent;return typeof window<`u`&&(/Firefox/.test(e)&&/Mobile/.test(e)||/FxiOS/.test(e))}function Pe(){return ze(/^Mac/)}function Fe(){return ze(/^iPhone/)}function Ie(){return/^((?!chrome|android).)*safari/i.test(navigator.userAgent)}function Le(){return ze(/^iPad/)||Pe()&&navigator.maxTouchPoints>1}function Re(){return Fe()||Le()}function ze(e){return typeof window<`u`&&window.navigator!=null?e.test(window.navigator.platform):void 0}var Be=24,Ve=typeof window<`u`?I.useLayoutEffect:I.useEffect;function He(...e){return(...t)=>{for(let n of e)typeof n==`function`&&n(...t)}}var Ue=typeof document<`u`&&window.visualViewport;function We(e){let t=window.getComputedStyle(e);return/(auto|scroll)/.test(t.overflow+t.overflowX+t.overflowY)}function Ge(e){for(We(e)&&(e=e.parentElement);e&&!We(e);)e=e.parentElement;return e||document.scrollingElement||document.documentElement}var Ke=new Set([`checkbox`,`radio`,`range`,`color`,`file`,`image`,`button`,`submit`,`reset`]),qe=0,Je;function Ye(e={}){let{isDisabled:t}=e;Ve(()=>{if(!t)return qe++,qe===1&&Re()&&(Je=Xe()),()=>{qe--,qe===0&&Je?.()}},[t])}function Xe(){let e,t=0,n=n=>{e=Ge(n.target),(e!==document.documentElement||e!==document.body)&&(t=n.changedTouches[0].pageY)},r=n=>{if(!e||e===document.documentElement||e===document.body){n.preventDefault();return}let r=n.changedTouches[0].pageY,i=e.scrollTop,a=e.scrollHeight-e.clientHeight;a!==0&&((i<=0&&r>t||i>=a&&r<t)&&n.preventDefault(),t=r)},i=e=>{let t=e.target;et(t)&&t!==document.activeElement&&(e.preventDefault(),t.style.transform=`translateY(-2000px)`,t.focus(),requestAnimationFrame(()=>{t.style.transform=``}))},a=e=>{let t=e.target;et(t)&&(t.style.transform=`translateY(-2000px)`,requestAnimationFrame(()=>{t.style.transform=``,Ue&&(Ue.height<window.innerHeight?requestAnimationFrame(()=>{$e(t)}):Ue.addEventListener(`resize`,()=>$e(t),{once:!0}))}))},o=()=>{window.scrollTo(0,0)},s=window.pageXOffset,c=window.pageYOffset,l=He(Ze(document.documentElement,`paddingRight`,`${window.innerWidth-document.documentElement.clientWidth}px`));window.scrollTo(0,0);let u=He(Qe(document,`touchstart`,n,{passive:!1,capture:!0}),Qe(document,`touchmove`,r,{passive:!1,capture:!0}),Qe(document,`touchend`,i,{passive:!1,capture:!0}),Qe(document,`focus`,a,!0),Qe(window,`scroll`,o));return()=>{l(),u(),window.scrollTo(s,c)}}function Ze(e,t,n){let r=e.style[t];return e.style[t]=n,()=>{e.style[t]=r}}function Qe(e,t,n,r){return e.addEventListener(t,n,r),()=>{e.removeEventListener(t,n,r)}}function $e(e){let t=document.scrollingElement||document.documentElement;for(;e&&e!==t;){let t=Ge(e);if(t!==document.documentElement&&t!==document.body&&t!==e){let n=t.getBoundingClientRect().top,r=e.getBoundingClientRect().top;e.getBoundingClientRect().bottom>t.getBoundingClientRect().bottom+Be&&(t.scrollTop+=r-n)}e=t.parentElement}}function et(e){return e instanceof HTMLInputElement&&!Ke.has(e.type)||e instanceof HTMLTextAreaElement||e instanceof HTMLElement&&e.isContentEditable}function tt(e,t){typeof e==`function`?e(t):e!=null&&(e.current=t)}function nt(...e){return t=>e.forEach(e=>tt(e,t))}function rt(...e){return I.useCallback(nt(...e),e)}var it=new WeakMap;function Y(e,t,n=!1){if(!e||!(e instanceof HTMLElement))return;let r={};Object.entries(t).forEach(([t,n])=>{if(t.startsWith(`--`)){e.style.setProperty(t,n);return}r[t]=e.style[t],e.style[t]=n}),!n&&it.set(e,r)}function at(e,t){if(!e||!(e instanceof HTMLElement))return;let n=it.get(e);n&&(e.style[t]=n[t])}var X=e=>{switch(e){case`top`:case`bottom`:return!0;case`left`:case`right`:return!1;default:return e}};function ot(e,t){if(!e)return null;let n=window.getComputedStyle(e),r=n.transform||n.webkitTransform||n.mozTransform,i=r.match(/^matrix3d\((.+)\)$/);return i?parseFloat(i[1].split(`, `)[X(t)?13:12]):(i=r.match(/^matrix\((.+)\)$/),i?parseFloat(i[1].split(`, `)[X(t)?5:4]):null)}function st(e){return 8*(Math.log(e+1)-2)}function ct(e,t){if(!e)return()=>{};let n=e.style.cssText;return Object.assign(e.style,t),()=>{e.style.cssText=n}}var Z={DURATION:.5,EASE:[.32,.72,0,1]},lt=.4,ut=.25,dt=100,ft=8,pt=16,mt=26,ht=`vaul-dragging`;function gt(e){let t=I.useRef(e);return I.useEffect(()=>{t.current=e}),I.useMemo(()=>(...e)=>t.current==null?void 0:t.current.call(t,...e),[])}function _t({defaultProp:e,onChange:t}){let n=I.useState(e),[r]=n,i=I.useRef(r),a=gt(t);return I.useEffect(()=>{i.current!==r&&(a(r),i.current=r)},[r,i,a]),n}function vt({prop:e,defaultProp:t,onChange:n=()=>{}}){let[r,i]=_t({defaultProp:t,onChange:n}),a=e!==void 0,o=a?e:r,s=gt(n);return[o,I.useCallback(t=>{if(a){let n=typeof t==`function`?t(e):t;n!==e&&s(n)}else i(t)},[a,e,i,s])]}function yt({activeSnapPointProp:e,setActiveSnapPointProp:t,snapPoints:n,drawerRef:r,overlayRef:i,fadeFromIndex:a,onSnapPointChange:o,direction:s=`bottom`,container:c,snapToSequentialPoint:l}){let[u,d]=vt({prop:e,defaultProp:n?.[0],onChange:t}),[f,p]=I.useState(typeof window<`u`?{innerWidth:window.innerWidth,innerHeight:window.innerHeight}:void 0);I.useEffect(()=>{function e(){p({innerWidth:window.innerWidth,innerHeight:window.innerHeight})}return window.addEventListener(`resize`,e),()=>window.removeEventListener(`resize`,e)},[]);let m=I.useMemo(()=>u===n?.[n.length-1]||null,[n,u]),h=I.useMemo(()=>n?.findIndex(e=>e===u)??null,[n,u]),g=n&&n.length>0&&(a||a===0)&&!Number.isNaN(a)&&n[a]===u||!n,_=I.useMemo(()=>{let e=c?{width:c.getBoundingClientRect().width,height:c.getBoundingClientRect().height}:typeof window<`u`?{width:window.innerWidth,height:window.innerHeight}:{width:0,height:0};return n?.map(t=>{let n=typeof t==`string`,r=0;if(n&&(r=parseInt(t,10)),X(s)){let i=n?r:f?t*e.height:0;return f?s===`bottom`?e.height-i:-e.height+i:i}let i=n?r:f?t*e.width:0;return f?s===`right`?e.width-i:-e.width+i:i})??[]},[n,f,c]),v=I.useMemo(()=>h===null?null:_?.[h],[_,h]),y=I.useCallback(e=>{let t=_?.findIndex(t=>t===e)??null;o(t),Y(r.current,{transition:`transform ${Z.DURATION}s cubic-bezier(${Z.EASE.join(`,`)})`,transform:X(s)?`translate3d(0, ${e}px, 0)`:`translate3d(${e}px, 0, 0)`}),_&&t!==_.length-1&&a!==void 0&&t!==a&&t<a?Y(i.current,{transition:`opacity ${Z.DURATION}s cubic-bezier(${Z.EASE.join(`,`)})`,opacity:`0`}):Y(i.current,{transition:`opacity ${Z.DURATION}s cubic-bezier(${Z.EASE.join(`,`)})`,opacity:`1`}),d(n?.[Math.max(t,0)])},[r.current,n,_,a,i,d]);I.useEffect(()=>{if(u||e){let t=n?.findIndex(t=>t===e||t===u)??-1;_&&t!==-1&&typeof _[t]==`number`&&y(_[t])}},[u,e,n,_,y]);function b({draggedDistance:e,closeDrawer:t,velocity:r,dismissible:o}){if(a===void 0)return;let c=s===`bottom`||s===`right`?(v??0)-e:(v??0)+e,u=h===a-1,d=h===0,f=e>0;if(u&&Y(i.current,{transition:`opacity ${Z.DURATION}s cubic-bezier(${Z.EASE.join(`,`)})`}),!l&&r>2&&!f){o?t():y(_[0]);return}if(!l&&r>2&&f&&_&&n){y(_[n.length-1]);return}let p=_?.reduce((e,t)=>typeof e!=`number`||typeof t!=`number`?e:Math.abs(t-c)<Math.abs(e-c)?t:e),g=X(s)?window.innerHeight:window.innerWidth;if(r>lt&&Math.abs(e)<g*.4){let e=f?1:-1;if(e>0&&m&&n){y(_[n.length-1]);return}if(d&&e<0&&o&&t(),h===null)return;y(_[h+e]);return}y(p)}function x({draggedDistance:e}){if(v===null)return;let t=s===`bottom`||s===`right`?v-e:v+e;(s===`bottom`||s===`right`)&&t<_[_.length-1]||(s===`top`||s===`left`)&&t>_[_.length-1]||Y(r.current,{transform:X(s)?`translate3d(0, ${t}px, 0)`:`translate3d(${t}px, 0, 0)`})}function S(e,t){if(!n||typeof h!=`number`||!_||a===void 0)return null;let r=h===a-1;if(h>=a&&t)return 0;if(r&&!t)return 1;if(!g&&!r)return null;let i=r?h+1:h-1,o=r?_[i]-_[i-1]:_[i+1]-_[i],s=e/Math.abs(o);return r?1-s:s}return{isLastSnapPoint:m,activeSnapPoint:u,shouldFade:g,getPercentageDragged:S,setActiveSnapPoint:d,activeSnapPointIndex:h,onRelease:b,onDrag:x,snapPointsOffset:_}}function bt(){let{direction:e,isOpen:t,shouldScaleBackground:n,setBackgroundColorOnScale:r,noBodyStyles:i}=J(),a=I.useRef(null),o=(0,I.useMemo)(()=>document.body.style.backgroundColor,[]);function s(){return(window.innerWidth-mt)/window.innerWidth}I.useEffect(()=>{if(t&&n){a.current&&clearTimeout(a.current);let t=document.querySelector(`[data-vaul-drawer-wrapper]`)||document.querySelector(`[vaul-drawer-wrapper]`);if(!t)return;r&&!i&&ct(document.body,{background:`black`}),ct(t,{transformOrigin:X(e)?`top`:`left`,transitionProperty:`transform, border-radius`,transitionDuration:`${Z.DURATION}s`,transitionTimingFunction:`cubic-bezier(${Z.EASE.join(`,`)})`});let n=ct(t,{borderRadius:`${ft}px`,overflow:`hidden`,...X(e)?{transform:`scale(${s()}) translate3d(0, calc(env(safe-area-inset-top) + 14px), 0)`}:{transform:`scale(${s()}) translate3d(calc(env(safe-area-inset-top) + 14px), 0, 0)`}});return()=>{n(),a.current=window.setTimeout(()=>{o?document.body.style.background=o:document.body.style.removeProperty(`background`)},Z.DURATION*1e3)}}},[t,n,o])}var xt=null;function St({isOpen:e,modal:t,nested:n,hasBeenOpened:r,preventScrollRestoration:i,noBodyStyles:a}){let[o,s]=I.useState(()=>typeof window<`u`?window.location.href:``),c=I.useRef(0),l=I.useCallback(()=>{if(Ie()&&xt===null&&e&&!a){xt={position:document.body.style.position,top:document.body.style.top,left:document.body.style.left,height:document.body.style.height,right:`unset`};let{scrollX:e,innerHeight:t}=window;document.body.style.setProperty(`position`,`fixed`,`important`),Object.assign(document.body.style,{top:`${-c.current}px`,left:`${-e}px`,right:`0px`,height:`auto`}),window.setTimeout(()=>window.requestAnimationFrame(()=>{let e=t-window.innerHeight;e&&c.current>=t&&(document.body.style.top=`${-(c.current+e)}px`)}),300)}},[e]),u=I.useCallback(()=>{if(Ie()&&xt!==null&&!a){let e=-parseInt(document.body.style.top,10),t=-parseInt(document.body.style.left,10);Object.assign(document.body.style,xt),window.requestAnimationFrame(()=>{if(i&&o!==window.location.href){s(window.location.href);return}window.scrollTo(t,e)}),xt=null}},[o]);return I.useEffect(()=>{function e(){c.current=window.scrollY}return e(),window.addEventListener(`scroll`,e),()=>{window.removeEventListener(`scroll`,e)}},[]),I.useEffect(()=>{if(t)return()=>{typeof document>`u`||document.querySelector(`[data-vaul-drawer]`)||u()}},[t,u]),I.useEffect(()=>{n||!r||(e?(!window.matchMedia(`(display-mode: standalone)`).matches&&l(),t||window.setTimeout(()=>{u()},500)):u())},[e,r,o,t,n,l,u]),{restorePositionSetting:u}}function Ct({open:e,onOpenChange:t,children:n,onDrag:r,onRelease:i,snapPoints:a,shouldScaleBackground:o=!1,setBackgroundColorOnScale:s=!0,closeThreshold:c=ut,scrollLockTimeout:l=dt,dismissible:u=!0,handleOnly:d=!1,fadeFromIndex:f=a&&a.length-1,activeSnapPoint:p,setActiveSnapPoint:m,fixed:h,modal:g=!0,onClose:_,nested:v,noBodyStyles:y=!1,direction:b=`bottom`,defaultOpen:x=!1,disablePreventScroll:S=!0,snapToSequentialPoint:C=!1,preventScrollRestoration:w=!1,repositionInputs:T=!0,onAnimationEnd:E,container:D,autoFocus:O=!1}){let[k=!1,A]=vt({defaultProp:x,prop:e,onChange:e=>{t?.(e),!e&&!v&&ge(),setTimeout(()=>{E?.(e)},Z.DURATION*1e3),e&&!g&&typeof window<`u`&&window.requestAnimationFrame(()=>{document.body.style.pointerEvents=`auto`}),e||(document.body.style.pointerEvents=`auto`)}}),[ee,te]=I.useState(!1),[j,ne]=I.useState(!1),[re,M]=I.useState(!1),N=I.useRef(null),P=I.useRef(null),ie=I.useRef(null),F=I.useRef(null),L=I.useRef(null),R=I.useRef(!1),z=I.useRef(null),ae=I.useRef(0),B=I.useRef(!1),oe=I.useRef(!x),se=I.useRef(0),V=I.useRef(null),H=I.useRef(V.current?.getBoundingClientRect().height||0),ce=I.useRef(V.current?.getBoundingClientRect().width||0),le=I.useRef(0),{activeSnapPoint:ue,activeSnapPointIndex:U,setActiveSnapPoint:W,onRelease:fe,snapPointsOffset:G,onDrag:pe,shouldFade:me,getPercentageDragged:he}=yt({snapPoints:a,activeSnapPointProp:p,setActiveSnapPointProp:m,drawerRef:V,fadeFromIndex:f,overlayRef:N,onSnapPointChange:I.useCallback(e=>{a&&e===G.length-1&&(P.current=new Date)},[]),direction:b,container:D,snapToSequentialPoint:C});Ye({isDisabled:!k||j||!g||re||!ee||!T||!S});let{restorePositionSetting:ge}=St({isOpen:k,modal:g,nested:v??!1,hasBeenOpened:ee,preventScrollRestoration:w,noBodyStyles:y});function K(){return(window.innerWidth-mt)/window.innerWidth}function _e(e){!u&&!a||V.current&&!V.current.contains(e.target)||(H.current=V.current?.getBoundingClientRect().height||0,ce.current=V.current?.getBoundingClientRect().width||0,ne(!0),ie.current=new Date,Re()&&window.addEventListener(`touchend`,()=>R.current=!1,{once:!0}),e.target.setPointerCapture(e.pointerId),ae.current=X(b)?e.pageY:e.pageX)}function ve(e,t){let n=e,r=window.getSelection()?.toString(),i=V.current?ot(V.current,b):null,a=new Date;if(n.tagName===`SELECT`||n.hasAttribute(`data-vaul-no-drag`)||n.closest(`[data-vaul-no-drag]`))return!1;if(b===`right`||b===`left`)return!0;if(P.current&&a.getTime()-P.current.getTime()<500)return!1;if(i!==null&&(b===`bottom`?i>0:i<0))return!0;if(r&&r.length>0)return!1;if(L.current&&a.getTime()-L.current.getTime()<l&&i===0||t)return L.current=a,!1;for(;n;){if(n.scrollHeight>n.clientHeight){if(n.scrollTop!==0)return L.current=new Date,!1;if(n.getAttribute(`role`)===`dialog`)return!0}n=n.parentNode}return!0}function ye(e){if(V.current&&j){let t=b===`bottom`||b===`right`?1:-1,n=(ae.current-(X(b)?e.pageY:e.pageX))*t,i=n>0,s=a&&!u&&!i;if(s&&U===0)return;let c=Math.abs(n),l=document.querySelector(`[data-vaul-drawer-wrapper]`),d=c/(b===`bottom`||b===`top`?H.current:ce.current),p=he(c,i);if(p!==null&&(d=p),s&&d>=1||!R.current&&!ve(e.target,i))return;if(V.current.classList.add(ht),R.current=!0,Y(V.current,{transition:`none`}),Y(N.current,{transition:`none`}),a&&pe({draggedDistance:n}),i&&!a){let e=st(n),r=Math.min(e*-1,0)*t;Y(V.current,{transform:X(b)?`translate3d(0, ${r}px, 0)`:`translate3d(${r}px, 0, 0)`});return}let m=1-d;if((me||f&&U===f-1)&&(r?.(e,d),Y(N.current,{opacity:`${m}`,transition:`none`},!0)),l&&N.current&&o){let e=Math.min(K()+d*(1-K()),1),t=8-d*8,n=Math.max(0,14-d*14);Y(l,{borderRadius:`${t}px`,transform:X(b)?`scale(${e}) translate3d(0, ${n}px, 0)`:`scale(${e}) translate3d(${n}px, 0, 0)`,transition:`none`},!0)}if(!a){let e=c*t;Y(V.current,{transform:X(b)?`translate3d(0, ${e}px, 0)`:`translate3d(${e}px, 0, 0)`})}}}I.useEffect(()=>{window.requestAnimationFrame(()=>{oe.current=!0})},[]),I.useEffect(()=>{var e;function t(){if(!V.current||!T)return;let e=document.activeElement;if(et(e)||B.current){let e=window.visualViewport?.height||0,t=window.innerHeight,n=t-e,r=V.current.getBoundingClientRect().height||0,i=r>t*.8;le.current||=r;let o=V.current.getBoundingClientRect().top;if(Math.abs(se.current-n)>60&&(B.current=!B.current),a&&a.length>0&&G&&U){let e=G[U]||0;n+=e}if(se.current=n,r>e||B.current){let t=V.current.getBoundingClientRect().height,r=t;t>e&&(r=e-(i?o:mt)),h?V.current.style.height=`${t-Math.max(n,0)}px`:V.current.style.height=`${Math.max(r,e-o)}px`}else Ne()||(V.current.style.height=`${le.current}px`);a&&a.length>0&&!B.current?V.current.style.bottom=`0px`:V.current.style.bottom=`${Math.max(n,0)}px`}}return(e=window.visualViewport)==null||e.addEventListener(`resize`,t),()=>window.visualViewport?.removeEventListener(`resize`,t)},[U,a,G]);function q(e){xe(),_?.(),e||A(!1),setTimeout(()=>{a&&W(a[0])},Z.DURATION*1e3)}function be(){if(!V.current)return;let e=document.querySelector(`[data-vaul-drawer-wrapper]`),t=ot(V.current,b);Y(V.current,{transform:`translate3d(0, 0, 0)`,transition:`transform ${Z.DURATION}s cubic-bezier(${Z.EASE.join(`,`)})`}),Y(N.current,{transition:`opacity ${Z.DURATION}s cubic-bezier(${Z.EASE.join(`,`)})`,opacity:`1`}),o&&t&&t>0&&k&&Y(e,{borderRadius:`${ft}px`,overflow:`hidden`,...X(b)?{transform:`scale(${K()}) translate3d(0, calc(env(safe-area-inset-top) + 14px), 0)`,transformOrigin:`top`}:{transform:`scale(${K()}) translate3d(calc(env(safe-area-inset-top) + 14px), 0, 0)`,transformOrigin:`left`},transitionProperty:`transform, border-radius`,transitionDuration:`${Z.DURATION}s`,transitionTimingFunction:`cubic-bezier(${Z.EASE.join(`,`)})`},!0)}function xe(){!j||!V.current||(V.current.classList.remove(ht),R.current=!1,ne(!1),F.current=new Date)}function Se(e){if(!j||!V.current)return;V.current.classList.remove(ht),R.current=!1,ne(!1),F.current=new Date;let t=ot(V.current,b);if(!e||!ve(e.target,!1)||!t||Number.isNaN(t)||ie.current===null)return;let n=F.current.getTime()-ie.current.getTime(),r=ae.current-(X(b)?e.pageY:e.pageX),o=Math.abs(r)/n;if(o>.05&&(M(!0),setTimeout(()=>{M(!1)},200)),a){fe({draggedDistance:r*(b===`bottom`||b===`right`?1:-1),closeDrawer:q,velocity:o,dismissible:u}),i?.(e,!0);return}if(b===`bottom`||b===`right`?r>0:r<0){be(),i?.(e,!0);return}if(o>lt){q(),i?.(e,!1);return}let s=Math.min(V.current.getBoundingClientRect().height??0,window.innerHeight),l=Math.min(V.current.getBoundingClientRect().width??0,window.innerWidth);if(Math.abs(t)>=(b===`left`||b===`right`?l:s)*c){q(),i?.(e,!1);return}i?.(e,!0),be()}I.useEffect(()=>(k&&(Y(document.documentElement,{scrollBehavior:`auto`}),P.current=new Date),()=>{at(document.documentElement,`scrollBehavior`)}),[k]);function Ce(e){let t=e?(window.innerWidth-pt)/window.innerWidth:1,n=e?-16:0;z.current&&window.clearTimeout(z.current),Y(V.current,{transition:`transform ${Z.DURATION}s cubic-bezier(${Z.EASE.join(`,`)})`,transform:X(b)?`scale(${t}) translate3d(0, ${n}px, 0)`:`scale(${t}) translate3d(${n}px, 0, 0)`}),!e&&V.current&&(z.current=setTimeout(()=>{let e=ot(V.current,b);Y(V.current,{transition:`none`,transform:X(b)?`translate3d(0, ${e}px, 0)`:`translate3d(${e}px, 0, 0)`})},500))}function we(e,t){if(t<0)return;let n=(window.innerWidth-pt)/window.innerWidth,r=n+t*(1-n),i=-16+t*pt;Y(V.current,{transform:X(b)?`scale(${r}) translate3d(0, ${i}px, 0)`:`scale(${r}) translate3d(${i}px, 0, 0)`,transition:`none`})}function Te(e,t){let n=X(b)?window.innerHeight:window.innerWidth,r=t?(n-pt)/n:1,i=t?-16:0;t&&Y(V.current,{transition:`transform ${Z.DURATION}s cubic-bezier(${Z.EASE.join(`,`)})`,transform:X(b)?`scale(${r}) translate3d(0, ${i}px, 0)`:`scale(${r}) translate3d(${i}px, 0, 0)`})}return I.useEffect(()=>{g||window.requestAnimationFrame(()=>{document.body.style.pointerEvents=`auto`})},[g]),I.createElement(de,{defaultOpen:x,onOpenChange:e=>{!u&&!e||(e?te(!0):q(!0),A(e))},open:k},I.createElement(Me.Provider,{value:{activeSnapPoint:ue,snapPoints:a,setActiveSnapPoint:W,drawerRef:V,overlayRef:N,onOpenChange:t,onPress:_e,onRelease:Se,onDrag:ye,dismissible:u,shouldAnimate:oe,handleOnly:d,isOpen:k,isDragging:j,shouldFade:me,closeDrawer:q,onNestedDrag:we,onNestedOpenChange:Ce,onNestedRelease:Te,keyboardIsOpen:B,modal:g,snapPointsOffset:G,activeSnapPointIndex:U,direction:b,shouldScaleBackground:o,setBackgroundColorOnScale:s,noBodyStyles:y,container:D,autoFocus:O}},n))}var wt=I.forwardRef(function({...e},t){let{overlayRef:n,snapPoints:r,onRelease:i,shouldFade:a,isOpen:o,modal:s,shouldAnimate:c}=J(),l=rt(t,n),u=r&&r.length>0;if(!s)return null;let d=I.useCallback(e=>i(e),[i]);return I.createElement(_e,{onMouseUp:d,ref:l,"data-vaul-overlay":``,"data-vaul-snap-points":o&&u?`true`:`false`,"data-vaul-snap-points-overlay":o&&a?`true`:`false`,"data-vaul-animate":c?.current?`true`:`false`,...e})});wt.displayName=`Drawer.Overlay`;var Tt=I.forwardRef(function({onPointerDownOutside:e,style:t,onOpenAutoFocus:n,...r},i){let{drawerRef:a,onPress:o,onRelease:s,onDrag:c,keyboardIsOpen:l,snapPointsOffset:u,activeSnapPointIndex:d,modal:f,isOpen:p,direction:m,snapPoints:h,container:g,handleOnly:_,shouldAnimate:v,autoFocus:y}=J(),[b,x]=I.useState(!1),S=rt(i,a),C=I.useRef(null),w=I.useRef(null),T=I.useRef(!1),E=h&&h.length>0;bt();let D=(e,t,n=0)=>{if(T.current)return!0;let r=Math.abs(e.y),i=Math.abs(e.x),a=i>r,o=[`bottom`,`right`].includes(t)?1:-1;if(t===`left`||t===`right`){if(!(e.x*o<0)&&i>=0&&i<=n)return a}else if(!(e.y*o<0)&&r>=0&&r<=n)return!a;return T.current=!0,!0};I.useEffect(()=>{E&&window.requestAnimationFrame(()=>{x(!0)})},[]);function O(e){C.current=null,T.current=!1,s(e)}return I.createElement(be,{"data-vaul-drawer-direction":m,"data-vaul-drawer":``,"data-vaul-delayed-snap-points":b?`true`:`false`,"data-vaul-snap-points":p&&E?`true`:`false`,"data-vaul-custom-container":g?`true`:`false`,"data-vaul-animate":v?.current?`true`:`false`,...r,ref:S,style:u&&u.length>0?{"--snap-point-height":`${u[d??0]}px`,...t}:t,onPointerDown:e=>{_||(r.onPointerDown==null||r.onPointerDown.call(r,e),C.current={x:e.pageX,y:e.pageY},o(e))},onOpenAutoFocus:e=>{n?.(e),y||e.preventDefault()},onPointerDownOutside:t=>{if(e?.(t),!f||t.defaultPrevented){t.preventDefault();return}l.current&&=!1},onFocusOutside:e=>{if(!f){e.preventDefault();return}},onPointerMove:e=>{if(w.current=e,_||(r.onPointerMove==null||r.onPointerMove.call(r,e),!C.current))return;let t=e.pageY-C.current.y,n=e.pageX-C.current.x,i=e.pointerType===`touch`?10:2;D({x:n,y:t},m,i)?c(e):(Math.abs(n)>i||Math.abs(t)>i)&&(C.current=null)},onPointerUp:e=>{r.onPointerUp==null||r.onPointerUp.call(r,e),C.current=null,T.current=!1,s(e)},onPointerOut:e=>{r.onPointerOut==null||r.onPointerOut.call(r,e),O(w.current)},onContextMenu:e=>{r.onContextMenu==null||r.onContextMenu.call(r,e),w.current&&O(w.current)}})});Tt.displayName=`Drawer.Content`;var Et=250,Dt=120,Ot=I.forwardRef(function({preventCycle:e=!1,children:t,...n},r){let{closeDrawer:i,isDragging:a,snapPoints:o,activeSnapPoint:s,setActiveSnapPoint:c,dismissible:l,handleOnly:u,isOpen:d,onPress:f,onDrag:p}=J(),m=I.useRef(null),h=I.useRef(!1);function g(){if(h.current){y();return}window.setTimeout(()=>{_()},Dt)}function _(){if(a||e||h.current){y();return}if(y(),!o||o.length===0){l||i();return}if(s===o[o.length-1]&&l){i();return}let t=o.findIndex(e=>e===s);if(t===-1)return;let n=o[t+1];c(n)}function v(){m.current=window.setTimeout(()=>{h.current=!0},Et)}function y(){m.current&&window.clearTimeout(m.current),h.current=!1}return I.createElement(`div`,{onClick:g,onPointerCancel:y,onPointerDown:e=>{u&&f(e),v()},onPointerMove:e=>{u&&p(e)},ref:r,"data-vaul-drawer-visible":d?`true`:`false`,"data-vaul-handle":``,"aria-hidden":`true`,...n},I.createElement(`span`,{"data-vaul-handle-hitarea":``,"aria-hidden":`true`},t))});Ot.displayName=`Drawer.Handle`;function kt({onDrag:e,onOpenChange:t,open:n,...r}){let{onNestedDrag:i,onNestedOpenChange:a,onNestedRelease:o}=J();if(!i)throw Error(`Drawer.NestedRoot must be placed in another drawer`);return I.createElement(Ct,{nested:!0,open:n,onClose:()=>{a(!1)},onDrag:(t,n)=>{i(t,n),e?.(t,n)},onOpenChange:e=>{e&&a(e),t?.(e)},onRelease:o,...r})}function At(e){let t=J(),{container:n=t.container,...r}=e;return I.createElement(ge,{container:n,...r})}var Q={Root:Ct,NestedRoot:kt,Content:Tt,Overlay:wt,Trigger:G,Portal:At,Handle:Ot,Close:ke,Title:Te,Description:De};function jt({title:e,description:t,children:n,footer:r,onClose:i,presentation:a=`sheet`,fullWidth:o=!1,closeDisabled:s=!1,keepFooterVisible:c=!1}){let l=g(),{t:u}=M(),d=(0,I.useRef)(null),f=(0,I.useRef)(null),p=(0,I.useRef)(null),m=(0,I.useRef)(null),h=(0,I.useRef)(e),[_,v]=(0,I.useState)();(0,I.useEffect)(()=>{h.current!==e&&(h.current=e,d.current?.focus({preventScroll:!0}),m.current?.scrollTo?.({top:0}))},[e]),(0,I.useEffect)(()=>{if(!l||a!==`modal`)return;let e=window.visualViewport;function t(){let t=l.getBoundingClientRect(),n=Math.max(t.top,e?.offsetTop??0),r=Math.min(t.bottom,(e?.offsetTop??0)+(e?.height??window.innerHeight)),i=Math.max(0,r-n);v({top:n-t.top+i/2,height:i})}return t(),e?.addEventListener(`resize`,t),e?.addEventListener(`scroll`,t),window.addEventListener(`resize`,t),()=>{e?.removeEventListener(`resize`,t),e?.removeEventListener(`scroll`,t),window.removeEventListener(`resize`,t)}},[l,a]),(0,I.useEffect)(()=>{if(a!==`modal`)return;let e=document.activeElement;e instanceof HTMLElement&&m.current?.contains(e)&&e.matches(`input, textarea, select, [contenteditable=true]`)&&e.scrollIntoView?.({block:`nearest`,inline:`nearest`})},[a,_?.height,_?.top]);let y=r!=null&&(0,L.jsx)(`div`,{className:S(`shrink-0 space-y-2 bg-card`,a===`modal`?`px-6 pb-[max(1.25rem,env(safe-area-inset-bottom))] pt-3`:`border-t border-[color:var(--soft-border)] p-4 pb-[max(1rem,env(safe-area-inset-bottom))]`),children:r});return l?(0,L.jsx)(Q.Root,{open:!0,container:l,shouldScaleBackground:!1,noBodyStyles:!0,handleOnly:!0,autoFocus:!0,dismissible:!s,repositionInputs:a!==`modal`,onOpenChange:e=>!e&&!s&&i(),children:(0,L.jsxs)(Q.Portal,{container:l,children:[(0,L.jsx)(Q.Overlay,{"data-app-frame-backdrop":``,className:`fixed inset-0 z-[210] bg-[color:var(--overlay)]`}),(0,L.jsxs)(Q.Content,{...a===`modal`?{"data-vaul-animate":`false`}:{},"data-repository-dialog":``,"data-state":`open`,className:S(`fixed z-[211] flex flex-col overflow-hidden bg-card text-foreground outline-none`,a===`modal`?`inset-x-5 top-1/2 mx-auto max-h-[min(38rem,calc(100cqh-3rem))] max-w-[30rem] -translate-y-1/2 rounded-[1.35rem] border border-[color:var(--control-border)] shadow-[0_24px_80px_rgba(15,23,42,0.22)] dark:shadow-[0_24px_80px_rgba(0,0,0,0.48)]`:`inset-x-0 bottom-0 max-h-[calc(100cqh-1rem)] rounded-t-[20px] border-2 border-[color:var(--control-border)] shadow-[0_-6px_0_var(--hard-shadow)]`,a===`sheet`&&(o?`motion-reduce:animate-none! motion-reduce:transition-none!`:`mx-2`)),style:a===`modal`&&_?{top:_.top,maxHeight:Math.max(0,Math.min(608,_.height-48))}:void 0,onOpenAutoFocus:e=>{f.current=document.activeElement instanceof HTMLElement?document.activeElement:null,p.current=f.current?.closest(`section`)?.querySelector(`h2`)??null,e.preventDefault(),d.current?.focus({preventScroll:!0})},onCloseAutoFocus:e=>{e.preventDefault();let t=f.current?.isConnected?f.current:p.current;t?.isConnected&&(!t.hasAttribute(`tabindex`)&&!t.matches(`button,a,input`)&&(t.tabIndex=-1),t.focus({preventScroll:!0}))},children:[(0,L.jsxs)(`div`,{className:S(`flex shrink-0 items-start justify-between gap-3`,a===`modal`?`px-6 pb-3 pt-5`:`border-b border-[color:var(--soft-border)] p-4`),children:[(0,L.jsx)(Q.Title,{ref:d,tabIndex:-1,className:S(`pt-2 text-lg leading-6 outline-none`,a===`modal`?`font-semibold tracking-tight`:`font-bold`),children:e}),(0,L.jsx)(Q.Description,{className:`sr-only`,children:C(t)}),(0,L.jsx)(Q.Close,{type:`button`,"aria-label":u(`common.closeDialog`),disabled:s,className:S(`grid h-11 w-11 shrink-0 cursor-pointer place-items-center border border-[color:var(--control-border)] transition-colors hover:bg-secondary active:translate-y-px focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-60`,a===`modal`?`rounded-full`:`rounded-xl`),children:(0,L.jsx)(F,{className:`app-icon-control`,"aria-hidden":`true`})})]}),(0,L.jsx)(`div`,{ref:m,"data-app-frame-dialog-scroll":``,className:S(`min-h-0 flex-1 overflow-y-auto overscroll-contain`,a===`modal`?`scroll-py-2`:`space-y-5 p-4`),children:a===`modal`?(0,L.jsxs)(L.Fragment,{children:[(0,L.jsx)(`div`,{className:`space-y-5 px-6 py-2`,children:n}),!c&&y]}):n}),(a===`sheet`||c)&&y]})]})}):null}function Mt({runtime:e,onClose:t}){let{t:n}=M(),r=(0,I.useId)(),[i,a]=(0,I.useState)(),[o,s]=(0,I.useState)([]),[c,l]=(0,I.useState)(!1),[u,d]=(0,I.useState)(!1),[f,p]=(0,I.useState)(!1),[m,h]=(0,I.useState)(!1),[g,_]=(0,I.useState)(!1),v=(0,I.useCallback)((e,t=!1)=>{let n=new Set(e.evidence.map(e=>e.id));a(e),s(e=>t?[...n]:e.filter(e=>n.has(e)))},[]);(0,I.useEffect)(()=>{let t=!0;return e.reviewLegacy().then(e=>{t&&v(e,!0)}).catch(()=>{t&&h(!0)}),()=>{t=!1}},[e,v]);async function y(t){if(!f){p(!0),h(!1),_(!1);try{await t(),v(await e.reviewLegacy()),l(!1),d(!1)}catch(t){h(!0),_(t instanceof w);try{v(await e.reviewLegacy()),l(!1),d(!1)}catch{}}finally{p(!1)}}}async function b(){if(!i)return;let t=await e.downloadLegacy(i,o),n=URL.createObjectURL(new Blob([t],{type:`application/json`})),r=document.createElement(`a`);r.href=n,r.download=`unloops-legacy-recovery-${new Date().toISOString().slice(0,10)}.json`,document.body.append(r),r.click(),r.remove(),setTimeout(()=>URL.revokeObjectURL(n),1e3)}let C=`min-h-11 cursor-pointer rounded-xl border border-[color:var(--control-border)] px-4 py-2 text-sm font-semibold transition-[background-color,box-shadow,transform] hover:bg-secondary active:translate-y-px focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50`,T=S(C,`border-destructive text-destructive hover:bg-destructive/10`),E=i?.evidence.filter(e=>e.kind!==`legacy-baseline`&&o.includes(e.id)).map(e=>e.id)??[],D=i?.meta.cleanup&&![`complete`,`review-required`].includes(i.meta.cleanup.phase),O=i?.meta.cleanup?.phase===`complete`&&i.current!==null&&!i.current.some(([,e])=>e!==null)&&!i.evidence.length,k=i?.evidence.find(e=>e.kind===`legacy-baseline`),A=k?.entries??i?.current;return(0,L.jsxs)(jt,{title:n(`legacy.review`),description:n(`legacy.summary`),onClose:t,footer:(0,L.jsxs)(L.Fragment,{children:[(0,L.jsx)(`button`,{"aria-describedby":r,className:`${C} w-full bg-secondary`,disabled:f||!i||!o.some(e=>i.evidence.some(t=>t.id===e)),onClick:()=>void y(b),children:n(`legacy.download`)}),(0,L.jsx)(`button`,{className:`${C} w-full`,onClick:t,children:n(`legacy.keep`)})]}),children:[(0,L.jsx)(`p`,{className:`text-sm leading-6 text-muted-foreground`,children:n(`legacy.summary`)}),m&&(0,L.jsx)(`p`,{role:`alert`,children:n(g?`legacy.changedAgain`:`legacy.failed`)}),!i&&!m&&(0,L.jsx)(`p`,{role:`status`,children:n(`cutover.loading`)}),i&&(0,L.jsxs)(`div`,{className:`space-y-5`,children:[i.meta.preservationError&&(0,L.jsx)(`p`,{role:`alert`,children:n(`legacy.preservation`)}),i.current===null&&(0,L.jsx)(`p`,{role:`alert`,children:n(`legacy.sourceUnavailable`)}),A&&(0,L.jsxs)(`section`,{className:`space-y-3`,"aria-label":n(k?`legacy.savedItems`:`legacy.deviceItems`),children:[(0,L.jsx)(`h3`,{className:`text-sm font-bold`,children:n(k?`legacy.savedItems`:`legacy.deviceItems`)}),(0,L.jsx)(`dl`,{className:`grid grid-cols-2 gap-2 text-sm`,children:x(A,A).filter(e=>e.name!==`activeUrge`).map((e,t)=>(0,L.jsxs)(`div`,{className:`rounded-xl border border-[color:var(--soft-border)] bg-secondary/50 p-3`,children:[(0,L.jsx)(`dt`,{className:`text-xs text-muted-foreground`,children:n(`legacy.${e.name}`)}),(0,L.jsx)(`dd`,{className:`mt-1 font-semibold`,children:e.classification===`malformed`?n(`legacy.needsReview`):e.count??(A[t][1]===null?0:n(`legacy.needsReview`))})]},e.key))})]}),(0,L.jsxs)(`details`,{className:`rounded-xl border border-[color:var(--control-border)] p-3`,children:[(0,L.jsx)(`summary`,{className:`min-h-11 cursor-pointer content-center rounded-lg text-sm font-semibold focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring`,children:n(`legacy.reviewDetails`)}),(0,L.jsxs)(`div`,{className:`mt-3 space-y-4 text-sm`,children:[(0,L.jsx)(`p`,{className:`leading-6 text-muted-foreground`,children:n(`legacy.explanation`)}),(0,L.jsxs)(`section`,{children:[(0,L.jsx)(`h3`,{className:`font-semibold`,children:n(`legacy.current`)}),i.current!==null&&(0,L.jsx)(`ul`,{children:x(i.meta.expected.entries,i.current).map(e=>(0,L.jsxs)(`li`,{children:[n(`legacy.${e.name}`),`:`,` `,n(`legacy.${e.classification}`),e.count===void 0?``:` (${e.count})`]},e.key))})]}),i.evidence.map(e=>(0,L.jsxs)(`section`,{className:`rounded-xl border border-[color:var(--soft-border)] p-3`,children:[(0,L.jsxs)(`label`,{className:`flex min-h-11 cursor-pointer items-start gap-3 py-2`,children:[(0,L.jsx)(`input`,{type:`checkbox`,disabled:f,className:`mt-1 h-5 w-5 shrink-0 cursor-pointer accent-[color:var(--settings-accent)] disabled:cursor-not-allowed`,checked:o.includes(e.id),onChange:t=>s(n=>t.target.checked?[...n,e.id]:n.filter(t=>t!==e.id))}),(0,L.jsxs)(`span`,{children:[n(e.kind===`legacy-baseline`?`legacy.baseline`:e.kind===`legacy-events`?`legacy.events`:`legacy.observation`),`: `,(0,L.jsx)(`time`,{children:e.capturedAt})]})]}),e.kind===`legacy-events`?(0,L.jsxs)(`p`,{children:[e.deltas.length,` `,n(`legacy.events`)]}):(0,L.jsx)(`ul`,{children:x(i.evidence.find(e=>e.kind===`legacy-baseline`)?.entries??i.meta.expected.entries,e.entries).filter(e=>e.classification!==`unchanged`).map(e=>(0,L.jsxs)(`li`,{children:[n(`legacy.${e.name}`),`:`,` `,n(`legacy.${e.classification}`)]},e.key))}),(0,L.jsxs)(`details`,{children:[(0,L.jsx)(`summary`,{className:`min-h-11 cursor-pointer content-center rounded focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring`,children:n(`legacy.details`)}),(0,L.jsx)(`pre`,{className:`max-h-56 overflow-auto whitespace-pre-wrap break-all text-xs`,children:JSON.stringify(e,null,2)})]})]},e.id))]})]}),(0,L.jsx)(`p`,{id:r,className:`text-sm leading-6 text-muted-foreground`,children:n(`legacy.sensitive`)}),(0,L.jsxs)(`section`,{className:`space-y-2`,children:[(0,L.jsx)(`h3`,{className:`text-sm font-bold`,children:n(`legacy.checkTitle`)}),(0,L.jsx)(`button`,{className:C,disabled:f,onClick:()=>void y(async()=>{await e.checkLegacy(),s([])}),children:n(`cutover.retryCheck`)})]}),(0,L.jsxs)(`section`,{className:`space-y-4 rounded-xl border border-destructive/50 p-3 text-sm`,children:[(0,L.jsx)(`h3`,{className:`font-bold`,children:n(`legacy.removeTitle`)}),!!E.length&&!u&&(0,L.jsxs)(`section`,{className:`space-y-3`,children:[(0,L.jsxs)(`label`,{className:`flex min-h-11 cursor-pointer items-start gap-3 py-2`,children:[(0,L.jsx)(`input`,{type:`checkbox`,disabled:f,className:`mt-1 h-5 w-5 shrink-0 cursor-pointer accent-[color:var(--settings-accent)] disabled:cursor-not-allowed`,checked:c,onChange:e=>l(e.target.checked)}),n(`legacy.discardConfirm`)]}),(0,L.jsx)(`button`,{className:T,disabled:f||!c||!i.current||i.meta.preservationError||!e.canMutateLegacy(),onClick:()=>void y(()=>e.discardLegacy(i,E,c)),children:n(`legacy.discard`)})]}),D?(0,L.jsxs)(`section`,{children:[(0,L.jsx)(`p`,{children:n(`legacy.interrupted`)}),(0,L.jsx)(`button`,{className:C,disabled:f||!i.current||i.meta.preservationError||!e.canMutateLegacy(),onClick:()=>void y(()=>e.resumeLegacyCleanup()),children:n(`legacy.resume`)})]}):(0,L.jsxs)(`section`,{className:`space-y-3`,children:[!u&&(0,L.jsx)(`button`,{className:T,disabled:f||!e.canCleanLegacy(i)||O,onClick:()=>{d(!0),l(!1)},children:n(`legacy.remove`)}),!e.canCleanLegacy(i)&&(0,L.jsx)(`p`,{children:n(`legacy.ineligible`)}),O&&(0,L.jsx)(`p`,{role:`status`,children:n(`legacy.complete`)}),u&&!O&&(0,L.jsxs)(L.Fragment,{children:[(0,L.jsx)(`p`,{children:n(`legacy.cleanupExplain`)}),(0,L.jsxs)(`label`,{className:`flex min-h-11 cursor-pointer items-start gap-3 py-2`,children:[(0,L.jsx)(`input`,{type:`checkbox`,disabled:f,className:`mt-1 h-5 w-5 shrink-0 cursor-pointer accent-destructive disabled:cursor-not-allowed`,checked:c,onChange:e=>l(e.target.checked)}),n(`legacy.cleanupConfirm`)]}),(0,L.jsxs)(`div`,{className:`flex flex-wrap gap-2`,children:[(0,L.jsx)(`button`,{className:T,disabled:f||!c||!e.canCleanLegacy(i),onClick:()=>void y(()=>e.cleanupLegacy(i,c)),children:n(`legacy.remove`)}),(0,L.jsx)(`button`,{className:C,disabled:f,onClick:()=>{d(!1),l(!1)},children:n(`legacy.cancel`)})]})]})]})]})]})]})}function Nt({runtime:e,children:t,inline:n=!1,requiresData:r=!0}){let{t:i}=M(),a=(0,I.useSyncExternalStore)(e.subscribeRuntime,e.getRuntimeSnapshot,e.getRuntimeServerSnapshot),o=(0,I.useSyncExternalStore)(e.subscribe,e.getSnapshot,e.getServerSnapshot),[s,c]=(0,I.useState)(!1),[l,u]=(0,I.useState)(!1),[d,f]=(0,I.useState)(a.monitoring),[p,m]=(0,I.useState)(null);d!==a.monitoring&&(f(a.monitoring),a.monitoring===`clean`&&(u(!1),p?.openedForDivergence&&m({openedForDivergence:!1})));let h=()=>m({openedForDivergence:a.monitoring===`diverged`}),g=a.status===`legacy-ready`||a.status===`idb-ready`,_=a.status===`migration-required`||a.status===`source-changed`,v=a.status===`loading`||a.status===`migrating`,y=`rounded-lg border px-4 py-2 text-sm font-medium`;return r?(0,L.jsxs)(L.Fragment,{children:[o.data!==null&&(0,L.jsx)(`div`,{className:n&&g?`contents`:void 0,inert:!g,hidden:!g,"aria-hidden":!g,children:t}),!g&&a.status===`loading`&&(0,L.jsx)(R,{inline:n}),!g&&a.status!==`loading`&&(0,L.jsx)(`section`,{role:`region`,"aria-label":i(`cutover.region`),className:`mx-auto max-w-lg space-y-4 p-6 ${n?``:`[body:has([data-repository-dialog][data-state=open])_&]:hidden`}`,children:_?(0,L.jsxs)(L.Fragment,{children:[(0,L.jsx)(`h1`,{className:`text-xl font-semibold`,children:i(`cutover.title`)}),(0,L.jsx)(`p`,{children:C(i(`cutover.description`))}),a.status===`source-changed`&&(0,L.jsx)(`p`,{role:`alert`,children:i(`cutover.sourceChanged`)}),(0,L.jsx)(`p`,{children:i(`cutover.closeWindows`)}),(0,L.jsxs)(`label`,{className:`flex items-start gap-3`,children:[(0,L.jsx)(`input`,{type:`checkbox`,checked:s,onChange:e=>c(e.target.checked)}),i(`cutover.confirm`)]}),(0,L.jsxs)(`div`,{className:`flex gap-3`,children:[(0,L.jsx)(`button`,{className:y,disabled:!s,onClick:()=>{c(!1),e.migrate(s)},children:i(`cutover.continue`)}),(0,L.jsx)(`button`,{className:y,onClick:()=>{c(!1),e.deferMigration()},children:i(`cutover.notNow`)})]})]}):(0,L.jsxs)(L.Fragment,{children:[(0,L.jsx)(`h1`,{role:v?`status`:`alert`,className:`text-xl font-semibold`,children:a.status===`migrating`||a.status===`migration-pending`?i(`cutover.finishing`):a.status===`marker-repair-required`?i(`cutover.verifying`):a.status===`recovery-required`?i(`cutover.recovery`):i(`cutover.unavailable`)}),a.status===`blocked-upgrade`&&(0,L.jsx)(`p`,{children:i(`cutover.blocked`)}),a.status===`recovery-required`&&(0,L.jsx)(`p`,{children:i(`cutover.retained`)}),!v&&(0,L.jsxs)(`div`,{className:`flex gap-3`,children:[e.canReviewLegacy()&&(0,L.jsx)(`button`,{className:y,onClick:h,children:i(`cutover.review`)}),(0,L.jsx)(`button`,{className:y,onClick:()=>void e.retry(),children:i(`cutover.retry`)})]})]})}),!n&&e.migrationRolloutEnabled&&a.status===`legacy-ready`&&(0,L.jsx)(`aside`,{className:`fixed inset-x-3 bottom-24 z-40 mx-auto max-w-lg rounded-xl border bg-card p-3 text-center shadow-lg`,children:(0,L.jsx)(`button`,{className:y,onClick:e.offerMigration,children:i(`cutover.offer`)})}),!n&&a.status===`idb-ready`&&a.monitoring!==`clean`&&!(l&&a.monitoring===`diverged`)&&(0,L.jsxs)(`aside`,{role:`status`,className:`fixed inset-x-3 bottom-24 z-[190] mx-auto max-w-lg space-y-3 rounded-xl border bg-card p-4 shadow-lg [body:has([data-repository-dialog][data-state=open])_&]:hidden`,children:[(0,L.jsx)(`p`,{children:a.monitoring===`diverged`?i(`cutover.diverged`):a.monitoring===`check-unavailable`?i(`cutover.checkUnavailable`):i(`cutover.preservationError`)}),a.monitoring===`diverged`?(0,L.jsxs)(`div`,{className:`flex gap-3`,children:[(0,L.jsx)(`button`,{className:y,onClick:h,children:i(`cutover.review`)}),(0,L.jsx)(`button`,{className:y,onClick:()=>u(!0),children:i(`cutover.snooze`)})]}):(0,L.jsxs)(`div`,{className:`flex gap-3`,children:[e.canReviewLegacy()&&(0,L.jsx)(`button`,{className:y,onClick:h,children:i(`cutover.review`)}),(0,L.jsx)(`button`,{className:y,onClick:()=>void e.checkLegacy(),children:i(`cutover.retryCheck`)})]})]}),p&&(0,L.jsx)(Mt,{runtime:e,onClose:()=>{m(null),p.openedForDivergence&&a.monitoring===`diverged`&&u(!0)}})]}):(0,L.jsx)(L.Fragment,{children:t})}var Pt=Object.freeze({pending:!1,failed:!1}),Ft=Pt,It=new Set;function Lt(e){Ft=Object.freeze(e),It.forEach(e=>e())}var $={getSnapshot:()=>Ft,getServerSnapshot:()=>Pt,subscribe:e=>(It.add(e),()=>{It.delete(e)}),dismissError:()=>Lt({...Ft,failed:!1})};function Rt(e){return async(...t)=>{if(t[0]?.preventDefault?.(),Ft.pending)return!1;Lt({pending:!0,failed:!1});try{if(await A.refresh(),A.getSnapshot().status!==`ready`)throw Error(`Repository is not ready.`);return await e(...t),Lt({pending:!1,failed:!1}),!0}catch(e){return Lt({pending:!1,failed:!0,conflict:e instanceof k}),!1}}}function zt({children:e,requiresData:t=!0}){let n=B(),r=(0,I.useSyncExternalStore)($.subscribe,$.getSnapshot,$.getServerSnapshot);return(0,I.useEffect)(()=>{let e=e=>{$.getSnapshot().pending&&(e.preventDefault(),e.stopPropagation())},t=[`pointerdown`,`touchstart`,`click`,`submit`,`keydown`,`beforeinput`];return t.forEach(t=>document.addEventListener(t,e,{capture:!0,passive:!1})),()=>t.forEach(t=>document.removeEventListener(t,e,!0))},[]),(0,L.jsxs)(z.Provider,{value:t,children:[(!t||n.data!==null)&&(0,L.jsx)(`div`,{"aria-busy":r.pending,children:e}),t&&n.data===null&&n.status===`loading`&&(0,L.jsx)(R,{}),(0,L.jsx)(Bt,{})]})}function Bt({inline:e=!1,quietPending:t=!1}){let n=(0,I.useContext)(z),r=(0,I.useSyncExternalStore)(A.subscribe,A.getSnapshot,A.getServerSnapshot),i=(0,I.useSyncExternalStore)($.subscribe,$.getSnapshot,$.getServerSnapshot),{t:a}=M(),o=n&&r.status===`unavailable`,s=n&&r.status===`migration-required`;return o||s||i.failed||i.pending?t&&i.pending&&!o&&!s&&!i.failed?(0,L.jsx)(`p`,{role:`status`,className:`sr-only`,children:a(`repository.saving`)}):(0,L.jsxs)(`div`,{role:i.pending?`status`:`alert`,className:`rounded-xl border border-[color:var(--soft-border)] bg-card p-4 text-foreground ${e?`mx-4 mt-4`:`fixed inset-x-4 top-4 z-[200] mx-auto max-w-lg shadow-lg [body:has([data-repository-dialog][data-state=open])_&]:hidden`}`,children:[(0,L.jsx)(`p`,{children:a(i.pending?`repository.saving`:s?`repository.migrationRequired`:o?`repository.unavailable`:i.conflict?`repository.conflict`:`repository.saveFailed`)}),o&&(0,L.jsx)(`button`,{className:`mt-3 underline`,onClick:()=>void A.refresh(),children:a(`repository.retry`)}),i.failed&&!o&&(0,L.jsx)(`button`,{className:`mt-3 underline`,onClick:$.dismissError,children:a(`common.closeDialog`)})]}):null}var Vt=({shouldScaleBackground:e=!1,...t})=>{let n=g();return(0,L.jsx)(Q.Root,{container:n,shouldScaleBackground:e,...t})};Vt.displayName=`Drawer`;var Ht=Q.Trigger,Ut=Q.Portal,Wt=Q.Close,Gt=I.forwardRef(({className:e,...t},n)=>(0,L.jsx)(Q.Overlay,{ref:n,className:S(`fixed inset-0 z-50 bg-[color:var(--overlay)]`,e),...t}));Gt.displayName=Q.Overlay.displayName;function Kt({children:e}){let t=ae();return re()?(0,L.jsx)(L.Fragment,{children:e}):te?(0,L.jsx)(Nt,{runtime:te,inline:!0,requiresData:t,children:e}):(0,L.jsx)(L.Fragment,{children:e})}function qt({runtime:e}){let{t}=M(),n=ae(),r=I.useSyncExternalStore(e.subscribeRuntime,e.getRuntimeSnapshot,e.getRuntimeServerSnapshot);return!n||r.status===`legacy-ready`||r.status===`idb-ready`?null:(0,L.jsx)(Q.Close,{type:`button`,"aria-label":t(`common.closeDialog`),className:`m-3 self-end rounded-lg border px-4 py-2`,children:t(`common.closeDialog`)})}var Jt=({className:e,...t})=>(0,L.jsx)(`div`,{"aria-hidden":`true`,className:S(`mx-auto mt-2 h-1.5 w-12 shrink-0 rounded-full border border-foreground bg-foreground`,e),...t});Jt.displayName=`DrawerHandle`;var Yt=I.forwardRef(({className:e,children:t,hideDefaultClose:n=!1,quietPendingFeedback:r=!1,overlayClassName:i,fullScreen:a=!1,...o},s)=>{let{t:c}=M();return(0,L.jsxs)(Ut,{children:[(0,L.jsx)(Gt,{className:i}),(0,L.jsxs)(Q.Content,{"data-repository-dialog":``,ref:s,className:S(a&&`fixed inset-0 z-50 m-0 flex h-full max-h-full w-full max-w-none flex-col overflow-hidden bg-card outline-none`,!a&&`desktop-dialog-drawer fixed inset-x-0 bottom-0 z-50 mt-24 flex h-auto flex-col rounded-t-[20px] border-2 border-[color:var(--control-border)] bg-card shadow-[0_-6px_0_var(--hard-shadow)]`,!a&&`md:inset-x-auto md:bottom-auto md:left-1/2 md:top-1/2 md:mt-0 md:max-h-[min(88cqh,48rem)] md:w-[min(calc(100cqw-3rem),42rem)] md:-translate-x-1/2 md:-translate-y-1/2 md:rounded-[20px] md:shadow-[6px_7px_0_var(--hard-shadow)]`,e),...o,children:[n&&te&&!re()&&(0,L.jsx)(qt,{runtime:te}),!n&&(0,L.jsxs)(Q.Close,{type:`button`,"aria-label":c(`common.closeDialog`),className:S(`mx-auto mt-2 grid h-11 w-20 shrink-0 cursor-pointer place-items-center rounded-full focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 md:absolute md:right-4 md:top-4 md:mt-0 md:h-11 md:w-11 md:rounded-xl md:border-2 md:border-[color:var(--control-border)] md:bg-[color:var(--paper-raised)] md:text-foreground md:shadow-[2px_2px_0_var(--hard-shadow)] md:hover:bg-secondary md:active:translate-x-px md:active:translate-y-px md:active:shadow-none`,a&&`absolute right-4 top-[calc(1rem+var(--app-safe-top))] z-10 m-0 h-11 w-11 rounded-xl border border-[color:var(--control-border)] bg-card text-foreground hover:bg-secondary md:top-[calc(1rem+var(--app-safe-top))]`),children:[(0,L.jsx)(Jt,{className:S(`mt-0 md:hidden`,a&&`hidden`)}),(0,L.jsx)(F,{className:S(`hidden app-icon-control md:block`,a&&`block`),"aria-hidden":`true`})]}),(0,L.jsxs)(Kt,{children:[(0,L.jsx)(Bt,{inline:!0,quietPending:r}),t]})]})]})});Yt.displayName=`DrawerContent`;var Xt=({className:e,...t})=>(0,L.jsx)(`div`,{className:S(`grid gap-1.5 p-4 text-center sm:text-left`,e),...t});Xt.displayName=`DrawerHeader`;var Zt=({className:e,...t})=>(0,L.jsx)(`div`,{className:S(`mt-auto flex flex-col gap-2 p-4`,e),...t});Zt.displayName=`DrawerFooter`;var Qt=I.forwardRef(({className:e,children:t,...n},r)=>(0,L.jsx)(Q.Title,{ref:r,className:S(`text-xl font-extrabold leading-tight tracking-[-0.02em]`,e),...n,children:typeof t==`string`?T(t):t}));Qt.displayName=Q.Title.displayName;var $t=I.forwardRef(({className:e,children:t,...n},r)=>(0,L.jsx)(Q.Description,{ref:r,className:S(`app-body mt-1 text-muted-foreground`,e),...n,children:typeof t==`string`?C(t):t}));$t.displayName=Q.Description.displayName;var en=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="-18.5 -12 88 88" fill="none" stroke-linecap="round" stroke-linejoin="round">
  <path d="M11 30 8 32 4 26 32 5 43 13V9H51V20L60 27 56 32 53 30V56H11Z" fill="#ffebc5" stroke="#fff6e8" stroke-width="4.800000000000001"/>
  <path d="M11 30 8 32 4 26 32 5 43 13V9H51V20L60 27 56 32 53 30V56H11Z" fill="#ffebc5" stroke="#482e26" stroke-width="2.2"/>
  <path d="M11 30 8 32 4 26 32 5 43 13V9H51V20L60 27 56 32 32 14Z" fill="#c6623d" stroke="#482e26" stroke-width="2.2"/>
  <path d="M17 56V37Q24 29 31 37V56Z" fill="#709373" stroke="#482e26" stroke-width="2.2"/>
  <path d="M37 33H47V44H37Z" fill="#82b8bd" stroke="#482e26" stroke-width="2.2"/>
  <circle cx="26" cy="46" r="1.5" fill="#f9cc79" stroke="#482e26" stroke-width="1"/>
</svg>
`,tn=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="-14 -12 88 88" fill="none" stroke-linecap="round" stroke-linejoin="round">
  <path d="M9 10 32 7 35 31Q39 39 52 41Q59 43 58 55L39 57H9L7 48Q13 37 9 10Z" fill="#b47746" stroke="#fff6e8" stroke-width="4.800000000000001"/>
  <path d="M9 10 32 7 35 31Q39 39 52 41Q59 43 58 55L39 57H9L7 48Q13 37 9 10Z" fill="#b47746" stroke="#482e26" stroke-width="2.2"/>
  <path d="M7 48Q31 52 58 48V56H7Z" fill="#50677d" stroke="#283946" stroke-width="2.2"/>
  <path d="M9 10 32 7 33 15 10 18Z" fill="#82b8bd" stroke="#482e26" stroke-width="2.2"/>
  <path d="M24 23l10-2m-9 9 10-2m-7 9 9-3" fill="none" stroke="#ffebc5" stroke-width="3"/>
  <path d="M13 53v3m8-3v3m8-3v3m8-3v3m8-3v3m8-3v3" fill="none" stroke="#482e26" stroke-width="1.65"/>
</svg>
`,nn=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="-12.5 -12 88 88" fill="none" stroke-linecap="round" stroke-linejoin="round">
  <path d="M10 26H54Q63 27 57 41Q55 46 45 47L39 56H17Q10 51 10 26ZM49 31L47 42Q55 40 54 31Z" fill="#82b8bd" stroke="#fff6e8" stroke-width="4.800000000000001"/>
  <path d="M10 26H54Q63 27 57 41Q55 46 45 47L39 56H17Q10 51 10 26ZM49 31L47 42Q55 40 54 31Z" fill="#82b8bd" stroke="#283946" stroke-width="2.2"/>
  <path d="M10 25Q28 19 49 25 33 32 10 25Z" fill="#b47746" stroke="#482e26" stroke-width="1.7"/>
  <path d="M18 45Q15 41 15 33" fill="none" stroke="#bfe0df" stroke-width="2.5"/>
  <path d="M21 17q5-3 1-8m10 8q-5-4 1-11" fill="none" stroke="#dfa04a" stroke-width="3"/>
  <path d="M39 25V37L35 40V48H44V40L39 37" fill="#f9cc79" stroke="#482e26" stroke-width="1.8"/>
</svg>
`,rn=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="-19.5 -12 88 88" fill="none" stroke-linecap="round" stroke-linejoin="round">
  <path d="M24 17C9 1-12 30 25 51 60 26 39 1 24 17Z" fill="#ba8390" stroke="#fff6e8" stroke-width="4.800000000000001"/>
  <path d="M24 17C9 1-12 30 25 51 60 26 39 1 24 17Z" fill="#ba8390" stroke="#482e26" stroke-width="2.2"/>
  <path d="M39 26C26 12 9 38 40 56 73 35 54 12 39 26Z" fill="#c6623d" stroke="#fff6e8" stroke-width="4.800000000000001"/>
  <path d="M39 26C26 12 9 38 40 56 73 35 54 12 39 26Z" fill="#c6623d" stroke="#482e26" stroke-width="2.2"/>
  <path d="M9 26q0-9 7-9m11 18q0-8 7-8" fill="none" stroke="#ffebc5" stroke-width="2.4"/>
</svg>
`,an=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="-15.5 -12 88 88" fill="none" stroke-linecap="round" stroke-linejoin="round">
  <path d="M7 42V31C7-2 57-2 57 31V42H51V31C51 6 13 6 13 31V42Z" fill="#dfa04a" stroke="#fff6e8" stroke-width="4.800000000000001"/>
  <path d="M7 42V31C7-2 57-2 57 31V42H51V31C51 6 13 6 13 31V42Z" fill="#dfa04a" stroke="#283946" stroke-width="2.2"/>
  <g transform="translate(0 0)">
  <path d="M9 34 17 32 22 51Q11 56 7 47L5 40Z" fill="#82b8bd" stroke="#fff6e8" stroke-width="4.800000000000001"/>
  <path d="M9 34 17 32 22 51Q11 56 7 47L5 40Z" fill="#82b8bd" stroke="#283946" stroke-width="2.2"/>
  <path d="M14 33Q17 28 22 31L26 49Q24 56 19 54Z" fill="#50677d" stroke="#283946" stroke-width="2.2"/>
  </g>
  <g transform="translate(64 0) scale(-1 1)">
  <path d="M9 34 17 32 22 51Q11 56 7 47L5 40Z" fill="#82b8bd" stroke="#fff6e8" stroke-width="4.800000000000001"/>
  <path d="M9 34 17 32 22 51Q11 56 7 47L5 40Z" fill="#82b8bd" stroke="#283946" stroke-width="2.2"/>
  <path d="M14 33Q17 28 22 31L26 49Q24 56 19 54Z" fill="#50677d" stroke="#283946" stroke-width="2.2"/>
  </g>
</svg>
`,on=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="-17 -12 88 88" fill="none" stroke-linecap="round" stroke-linejoin="round">
  <path d="M7 17Q7 12 12 12H52Q57 12 57 17V51Q57 56 52 56H12Q7 56 7 51Z" fill="#ffebc5" stroke="#fff6e8" stroke-width="4.800000000000001"/>
  <path d="M7 17Q7 12 12 12H52Q57 12 57 17V51Q57 56 52 56H12Q7 56 7 51Z" fill="#ffebc5" stroke="#482e26" stroke-width="2.2"/>
  <path d="M7 23V17Q7 12 12 12H52Q57 12 57 17V23Z" fill="#c6623d" stroke="#482e26" stroke-width="2.2"/>
  <path d="M19 8v9M45 8v9" fill="none" stroke="#482e26" stroke-width="5"/>
  <path d="M19 8v8M45 8v8" fill="none" stroke="#fff6e8" stroke-width="1.3"/>
  <path d="M33 28a11 11 0 1 0 10 14Q27 44 33 28Z" fill="#50677d" stroke="#283946" stroke-width="1.7"/>
</svg>
`,sn=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="-15.5 -12 88 88" fill="none" stroke-linecap="round" stroke-linejoin="round">
  <g transform="rotate(-38 32 32)">
  <path d="M7 16Q32 9 57 16Q61 17 61 24V44Q59 50 55 44V24H10V44Q7 50 4 44V23Q4 19 7 16Z" fill="#dfa04a" stroke="#fff6e8" stroke-width="4.800000000000001"/>
  <path d="M7 16Q32 9 57 16Q61 17 61 24V44Q59 50 55 44V24H10V44Q7 50 4 44V23Q4 19 7 16Z" fill="#dfa04a" stroke="#482e26" stroke-width="2.2"/>
  <path d="M15 24v20q2 5 3 0V24" fill="#f9cc79" stroke="#482e26" stroke-width="1.6"/>
  <path d="M22 24v20q2 5 3 0V24" fill="#f9cc79" stroke="#482e26" stroke-width="1.6"/>
  <path d="M29 24v20q2 5 3 0V24" fill="#f9cc79" stroke="#482e26" stroke-width="1.6"/>
  <path d="M36 24v20q2 5 3 0V24" fill="#f9cc79" stroke="#482e26" stroke-width="1.6"/>
  <path d="M43 24v20q2 5 3 0V24" fill="#f9cc79" stroke="#482e26" stroke-width="1.6"/>
  <path d="M50 24v20q2 5 3 0V24" fill="#f9cc79" stroke="#482e26" stroke-width="1.6"/>
  <path d="M13 18Q27 14 40 17" fill="none" stroke="#ffebc5" stroke-width="2.4"/>
  </g>
</svg>
`,cn=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="-8 -12 88 88" fill="none" stroke-linecap="round" stroke-linejoin="round">
  <g transform="rotate(23 32 32)">
  <path d="M27 29H37L36 56Q32 63 28 56Z" fill="#b47746" stroke="#fff6e8" stroke-width="4.800000000000001"/>
  <path d="M27 29H37L36 56Q32 63 28 56Z" fill="#b47746" stroke="#482e26" stroke-width="2.2"/>
  <circle cx="32" cy="24" r="19" fill="#dfa04a" stroke="#fff6e8" stroke-width="5"/>
  <circle cx="32" cy="24" r="19" fill="#dfa04a" stroke="#482e26" stroke-width="2.2"/>
  <circle cx="32" cy="24" r="14" fill="#bfe0df" stroke="#482e26" stroke-width="2"/>
  <path d="M24 24 31 16M28 30 39 18" fill="none" stroke="#fff6e8" stroke-width="2.8"/>
  </g>
</svg>
`,ln=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="-4.5 -12 88 88" fill="none" stroke-linecap="round" stroke-linejoin="round">
  <g transform="rotate(10 32 32)">
  <path d="M23 27V7H41V27Q50 29 50 38V51Q50 57 43 57H21Q14 57 14 51V38Q14 29 23 27Z" fill="#ecb5aa" stroke="#fff6e8" stroke-width="4.800000000000001"/>
  <path d="M23 27V7H41V27Q50 29 50 38V51Q50 57 43 57H21Q14 57 14 51V38Q14 29 23 27Z" fill="#ecb5aa" stroke="#482e26" stroke-width="2.2"/>
  <path d="M23 7H41V27H23Z" fill="#50677d" stroke="#283946" stroke-width="2.2"/>
  <path d="M28 11v12" fill="none" stroke="#bfe0df" stroke-width="2.5"/>
  <path d="M18 37H46V50Q46 53 42 53H22Q18 53 18 49Z" fill="#ba8390" stroke="#482e26" stroke-width="1.5"/>
  <path d="M22 40v8" fill="none" stroke="#fff6e8" stroke-width="2.6"/>
  </g>
</svg>
`,un=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="-14.5 -12 88 88" fill="none" stroke-linecap="round" stroke-linejoin="round">
  <circle cx="30" cy="34" r="23" fill="#ba8390" stroke="#fff6e8" stroke-width="5"/>
  <circle cx="30" cy="34" r="23" fill="#ba8390" stroke="#482e26" stroke-width="2.2"/>
  <path d="M8 28Q33 22 48 48Q40 60 23 56Q9 51 8 28Z" fill="#ecb5aa" stroke="#482e26" stroke-width="2.2"/>
  <path d="M11 30Q34 31 44 51M10 36Q30 37 39 54M12 43Q24 42 32 56M14 25Q29 15 34 12M25 25Q35 16 41 15M32 29Q39 20 46 19M39 32Q47 27 50 25M44 38 52 33M47 42 52 40" fill="none" stroke="#482e26" stroke-width="1.6"/>
  <path d="M30 56Q48 58 51 52Q57 43 60 54" fill="none" stroke="#482e26" stroke-width="4"/>
  <path d="M30 56Q48 58 51 52Q57 43 60 54" fill="none" stroke="#ecb5aa" stroke-width="1.9"/>
</svg>
`,dn=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="-6 -9.5 83 83" fill="none" stroke="#482e26" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">
  <g transform="rotate(7 32 32)">
    <path d="M32 5C29 16 12 27 12 39C12 63 52 63 52 39C52 27 35 16 32 5Z" fill="none" stroke="#fff6e8" stroke-width="5.5"/>
    <path d="M32 5C29 16 12 27 12 39C12 63 52 63 52 39C52 27 35 16 32 5Z" fill="#82b8bd"/>
    <path d="M16 41Q31 54 48 37C47 57 20 59 16 41Z" fill="#436c73" stroke="none"/>
    <path d="M20 37Q21 31 27 25" fill="none" stroke="#fff6e8" stroke-width="3"/>
  </g>
</svg>
`,fn=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="-15.5 -12 88 88" fill="none" stroke-linecap="round" stroke-linejoin="round">
  <circle cx="32" cy="32" r="25" fill="#82b8bd" stroke="#fff6e8" stroke-width="5"/>
  <circle cx="32" cy="32" r="25" fill="#82b8bd" stroke="#283946" stroke-width="2.2"/>
  <path d="M9 34Q30 66 55 30Q54 53 33 55Q13 55 9 34" fill="#50677d" stroke="none" stroke-width="2.2"/>
  <g transform="translate(32 32) scale(1)">
  <path d="M0-5C-11-18-22-1 0 12 22-1 11-18 0-5Z" fill="#ecb5aa" stroke="#482e26" stroke-width="2.4"/>
  </g>
  <path d="M16 21Q19 14 27 13" fill="none" stroke="#fff6e8" stroke-width="3.2"/>
</svg>
`,pn=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="-12.5 -12 88 88" fill="none" stroke-linecap="round" stroke-linejoin="round">
  <g transform="rotate(-43 32 32)">
  <path d="M27 29Q27 21 18 21H9C-6 21-6 43 9 43H18Q27 43 27 35L20 34Q20 37 17 37H9C2 37 2 27 9 27H17Q21 27 20 30Z" fill="#82b8bd" stroke="#fff6e8" stroke-width="4.800000000000001"/>
  <path d="M27 29Q27 21 18 21H9C-6 21-6 43 9 43H18Q27 43 27 35L20 34Q20 37 17 37H9C2 37 2 27 9 27H17Q21 27 20 30Z" fill="#82b8bd" stroke="#283946" stroke-width="2.2"/>
  <path d="M4 26Q6 24 11 24H16" fill="none" stroke="#bfe0df" stroke-width="2.1"/>
  <g transform="rotate(180 32 32)">
  <path d="M27 29Q27 21 18 21H9C-6 21-6 43 9 43H18Q27 43 27 35L20 34Q20 37 17 37H9C2 37 2 27 9 27H17Q21 27 20 30Z" fill="#82b8bd" stroke="#fff6e8" stroke-width="4.800000000000001"/>
  <path d="M27 29Q27 21 18 21H9C-6 21-6 43 9 43H18Q27 43 27 35L20 34Q20 37 17 37H9C2 37 2 27 9 27H17Q21 27 20 30Z" fill="#82b8bd" stroke="#283946" stroke-width="2.2"/>
  <path d="M4 26Q6 24 11 24H16" fill="none" stroke="#bfe0df" stroke-width="2.1"/>
  </g>
  <path d="M32 20V11M26 16 22 11M38 16 42 11M32 44V53M26 48 22 53M38 48 42 53" fill="none" stroke="#dfa04a" stroke-width="3.2"/>
  </g>
</svg>
`,mn=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64" fill="none" stroke="#482e26" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">
  <g transform="translate(-2 0) rotate(10 32 32)">
    <path d="M8 46V27C8 14 21 11 26 21V16C26 1 47 1 47 16V23C51 17 61 20 61 30V46C61 55 54 59 44 59H24C14 59 8 55 8 46Z" stroke="#fff6e8" stroke-width="5.5"/>
    <path d="M8 46V27C8 14 21 11 26 21V16C26 1 47 1 47 16V23C51 17 61 20 61 30V46C61 55 54 59 44 59H24C14 59 8 55 8 46Z" fill="#f3bd88"/>
    <path d="M10 50Q14 54 23 54H44Q56 54 60 47Q58 58 45 58H24Q14 58 10 50Z" fill="#db895c" stroke="none"/>
    <path d="M26 21V46M47 23V46"/>
    <path d="M12 28Q12 21 18 21Q24 21 24 28V34Q18 38 12 34Z M30 17Q30 10 36.5 10Q43 10 43 17V26Q36 30 30 26Z M50 30Q50 24 54 24Q59 24 59 30V35Q55 39 50 35Z" fill="#ef9e94" stroke-width="1.8"/>
    <path d="M15 28Q15 25 18 25M33 18Q33 14 37 14M53 30L54 28" stroke="#fff6e8" stroke-width="2.6"/>
    <path d="M15 43H21M33 37H40M52 44H56" stroke="#b86944" stroke-width="2"/>
  </g>
</svg>
`,hn=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="-18 -12 88 88" stroke="#482e26" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M37 9C20-1 0 16 8 34Q14 48 34 44L47 57Q52 62 57 56Q61 51 56 47L43 35Q49 18 37 9Z" fill="none" stroke="#fff6e8" stroke-width="5.5"/><path d="M37 9C20-1 0 16 8 34Q14 48 34 44L47 57Q52 62 57 56Q61 51 56 47L43 35Q49 18 37 9Z" fill="#50677d"/><path d="M34 44l9-9 13 12q5 5 1 9-5 6-10 1Z" fill="#dfa04a"/><path d="M39 48l8-8" fill="none" stroke="#482e26" stroke-width="2.2"/><circle cx="26" cy="26" r="15" fill="#ffebc5"/><circle cx="26" cy="26" r="9" fill="#82b8bd"/><circle cx="26" cy="26" r="3" fill="#c6623d"/><path d="M14 24q1-6 7-8" fill="none" stroke="#fff6e8" stroke-width="2.4"/></svg>
`,gn=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="-9.5 -12 88 88" stroke="#482e26" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><g transform="rotate(7 32 32)"><path d="M11 7Q32 4 53 7V14H49Q49 25 38 32Q50 40 49 51H53V57Q32 60 11 57V51H15Q15 39 26 32Q15 24 15 14H11Z" fill="none" stroke="#fff6e8" stroke-width="5.5"/><path d="M11 7Q32 4 53 7V14H49Q49 25 38 32Q50 40 49 51H53V57Q32 60 11 57V51H15Q15 39 26 32Q15 24 15 14H11Z" fill="#82b8bd"/><path d="M11 7Q32 4 53 7V14H11ZM11 51H53V57Q32 60 11 57Z" fill="#c6623d"/><path d="M20 20h24q-2 6-12 11-10-5-12-11ZM19 50q13-19 26 0Z" fill="#ffdc87" stroke="none"/><path d="M32 31v4m0 4v1" fill="none" stroke="#dfa04a" stroke-width="2.8"/><path d="M20 17l2 5m-2 25 2-4" fill="none" stroke="#fff6e8" stroke-width="2.6"/></g></svg>
`,_n=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="-17 -12 88 88" stroke="#482e26" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M7 25Q7 13 19 13H46Q59 13 59 26V43H37V58H28V43H18L10 54H4L7 43Z" fill="none" stroke="#fff6e8" stroke-width="5.5"/><path d="M7 25Q7 13 19 13H46Q59 13 59 26V43H37V58H28V43H18L10 54H4L7 43Z" fill="#82b8bd"/><path d="M7 25Q7 13 19 13Q31 13 31 25V43H7Z" fill="#50677d"/><path d="M10 29h17v13H10Z" fill="#ffebc5"/><path d="M11 30l8 7 7-7" fill="none" stroke="#482e26" stroke-width="2.2"/><path d="M7 43h24l-8 11H4Z" fill="#82b8bd"/><path d="M40 30V6H55V16H44V30Z" fill="#c6623d"/><circle cx="42" cy="30" r="3" fill="#dfa04a"/><path d="M35 17h-5m10 21h14" fill="none" stroke="#fff6e8" stroke-width="2.6"/></svg>
`,vn=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="-18.5 -12 88 88" stroke="#482e26" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><g transform="rotate(-6 32 32)"><path d="M14 21Q4 19 9 11Q16 3 23 10L26 14Q32 12 38 14L43 8Q53 3 57 15Q57 21 51 22Q61 35 48 49L52 57L44 57L40 53Q32 56 24 53L20 58H13L17 49Q4 36 14 21Z" fill="none" stroke="#fff6e8" stroke-width="5.5"/><path d="M14 21Q4 19 9 11Q16 3 23 10L26 14Q32 12 38 14L43 8Q53 3 57 15Q57 21 51 22Q61 35 48 49L52 57L44 57L40 53Q32 56 24 53L20 58H13L17 49Q4 36 14 21Z" fill="#c6623d"/><circle cx="32" cy="34" r="21" fill="#82b8bd"/><circle cx="32" cy="34" r="16" fill="#ffebc5"/><path d="M32 23v11l9 4m-9 8v1M20 34h1m22 0h1" fill="none" stroke="#482e26" stroke-width="2.8"/><circle cx="32" cy="34" r="2" fill="#c6623d"/><path d="M13 14l3-2m32-1 3 3" fill="none" stroke="#fff6e8" stroke-width="2.6"/></g></svg>
`,yn=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="-14.5 -12 88 88" stroke="#482e26" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><g transform="rotate(6 32 32)"><path d="M14 9H49Q55 9 55 15V52Q55 58 48 58H14Q9 58 9 52V15Q9 9 14 9Z" fill="none" stroke="#fff6e8" stroke-width="5.5"/><path d="M14 9H49Q55 9 55 15V52Q55 58 48 58H14Q9 58 9 52V15Q9 9 14 9Z" fill="#50677d"/><path d="M10 15Q10 10 15 10H51V52H10Z" fill="#ffebc5"/><path d="M18 6v9M27 6v9M36 6v9M45 6v9" fill="none" stroke="#fff6e8" stroke-width="5"/><path d="M18 6v9M27 6v9M36 6v9M45 6v9" fill="none" stroke="#482e26" stroke-width="2.8"/><path d="M37 17h10v20l-5-4-5 4Z" fill="#c6623d"/><path d="M17 24h14M17 32h11M17 41h18" fill="none" stroke="#50677d" stroke-width="2.8"/></g></svg>
`,bn=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="-6 -12 88 88" stroke="#482e26" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M9 42L42 8Q46 4 50 7L57 14Q61 18 56 23L23 55L5 59Z" fill="none" stroke="#fff6e8" stroke-width="5.5"/><path d="M9 42L42 8Q46 4 50 7L57 14Q61 18 56 23L23 55L5 59Z" fill="#dfa04a"/><path d="M34 16l8-8q4-4 8-1l7 7q4 4-1 9l-7 7Z" fill="#aa7988"/><path d="M32 18l6-6 14 15-6 6Z" fill="#82b8bd"/><path d="M9 42l8 1 1 5 5 1v6L5 59Z" fill="#ffebc5"/><path d="M7 51l6 6-8 2Z" fill="#50677d"/><path d="M17 43l18-20m-14 25 19-20" fill="none" stroke="#482e26" stroke-width="2.2"/><path d="M49 13l4 4" fill="none" stroke="#ffebc5" stroke-width="2.6"/></svg>
`,xn=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="-17.5 -12 88 88" stroke="#482e26" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><g transform="rotate(-4 32 32)"><path d="M8 16Q8 10 12 10H26L31 16H51Q56 16 56 22V31H59L55 52Q55 56 48 56H12Q7 56 7 51Z" fill="none" stroke="#fff6e8" stroke-width="5.5"/><path d="M8 16Q8 10 12 10H26L31 16H51Q56 16 56 22V31H59L55 52Q55 56 48 56H12Q7 56 7 51Z" fill="#dfa04a"/><path d="M14 40V18H34L39 23H52V43Z" fill="#82b8bd"/><path d="M17 46V27H27L31 21H41L46 27H55V45Z" fill="#aa7988"/><path d="M14 32L59 31L55 52Q55 56 48 56H12Q6 56 8 51Z" fill="#ffdc87"/><path d="M22 40h20l-4-4m3 11H22l4 4" fill="none" stroke="#50677d" stroke-width="2.7"/></g></svg>
`,Sn=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="-16 -12 88 88" stroke="#482e26" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><g transform="rotate(2 32 32)"><path d="M8 24Q8 16 45 21L47 25Q58 22 59 34Q59 45 44 47Q42 55 35 56Q12 61 9 44Z" fill="none" stroke="#fff6e8" stroke-width="5.5"/><path d="M8 24Q8 16 45 21L47 25Q58 22 59 34Q59 45 44 47Q42 55 35 56Q12 61 9 44Z" fill="#aa7988"/><path d="M46 31q9-3 7 4-1 5-8 6Z" fill="#fff6e8"/><path d="M47 25l-3 22" fill="none" stroke="#482e26" stroke-width="2.2"/><path d="M8 24C9 17 47 17 47 24S9 31 8 24Z" fill="#8a5138"/><path d="M17 25q9-3 19-1" fill="none" stroke="#ffebc5" stroke-width="2.2"/><path d="M19 14q-4-4 1-7m10 7q-4-6 1-9m9 10q-3-3 1-6" fill="none" stroke="#fff6e8" stroke-width="5"/><path d="M19 14q-4-4 1-7m10 7q-4-6 1-9m9 10q-3-3 1-6" fill="none" stroke="#482e26" stroke-width="2.2"/><path d="M15 34q0 12 6 15" fill="none" stroke="#ffebc5" stroke-width="3"/><path d="M30 35c-12 5-5 18 3 12s4-15-3-12Z" fill="#dfa04a"/><path d="M29 44q4-2 4-6" fill="none" stroke="#482e26" stroke-width="2.2"/></g></svg>
`,Cn=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="-15.5 -12 88 88" stroke="#482e26" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><g transform="rotate(3 32 32)"><path d="M6 31Q6 24 19 24L12 12Q10 6 16 6Q19 6 21 11L27 23Q43 18 48 11Q52 15 50 24Q59 26 58 32Q56 47 44 52L43 56Q33 60 21 56L20 52Q7 46 6 31Z" fill="none" stroke="#fff6e8" stroke-width="5.5"/><path d="M6 31Q6 24 19 24L12 12Q10 6 16 6Q19 6 21 11L27 23Q43 18 48 11Q52 15 50 24Q59 26 58 32Q56 47 44 52L43 56Q33 60 21 56L20 52Q7 46 6 31Z" fill="#82b8bd"/><path d="M6 31C6 19 58 19 58 31C58 41 6 41 6 31Z" fill="#ffdc87"/><path d="M23 34L12 12Q10 6 16 6Q19 6 21 11L32 32" fill="#50677d"/><path d="M32 29Q30 19 48 11Q56 30 32 29Z" fill="#709373"/><path d="M32 29l11-10M20 52q12 4 24 0" fill="none" stroke="#482e26" stroke-width="2.2"/><path d="M14 40q3 6 10 8" fill="none" stroke="#fff6e8" stroke-width="2.7"/><circle cx="44" cy="31" r="2.5" fill="#c6623d"/></g></svg>
`,wn=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="-18.5 -12 88 88" stroke="#482e26" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><g transform="rotate(-4 32 32)"><path d="M11 28C3 23 6 14 15 15Q16 6 25 10Q32 2 38 9Q47 5 49 15Q62 14 54 28L48 56Q32 59 16 56Z" fill="none" stroke="#fff6e8" stroke-width="5.5"/><path d="M11 28C3 23 6 14 15 15Q16 6 25 10Q32 2 38 9Q47 5 49 15Q62 14 54 28L48 56Q32 59 16 56Z" fill="#ffebc5"/><path d="M11 28Q33 24 54 28L48 56Q32 59 16 56Z" fill="#c6623d"/><path d="M19 28h7l1 28-5-1ZM38 27l7 1-3 28h-6Z" fill="#ffebc5" stroke="none"/><path d="M13 20q4-3 8 2m4-12q5 1 4 6m20-1q-5-2-7 3m-12 5q0-5 6-4" fill="none" stroke="#482e26" stroke-width="2.2"/><path d="M20 14l2 1m15-2h1m11 7h1" fill="none" stroke="#dfa04a" stroke-width="3"/></g></svg>
`,Tn=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="-12 -12 88 88" stroke="#482e26" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><g transform="rotate(4 32 32)"><path d="M14 37Q3 32 16 24Q14 15 27 15Q31 5 38 6Q35 11 44 17Q51 19 49 25Q60 31 51 37L46 55Q32 61 19 56Z" fill="none" stroke="#fff6e8" stroke-width="5.5"/><path d="M14 37Q3 32 16 24Q14 15 27 15Q31 5 38 6Q35 11 44 17Q51 19 49 25Q60 31 51 37L46 55Q32 61 19 56Z" fill="#ffebc5"/><path d="M14 37q7 3 12-1q6 5 13 0q6 4 12 1l-5 18q-14 6-27 1Z" fill="#aa7988"/><path d="M16 24q16 5 28-4M27 15l4 1" fill="none" stroke="#482e26" stroke-width="2.2"/><path d="M23 43l2 9m7-8v10m9-12-2 10" fill="none" stroke="#ffebc5" stroke-width="2.2"/><path d="M22 30l2 1m11-2 2-1m6 3h2" fill="none" stroke="#c6623d" stroke-width="3"/></g></svg>
`,En=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="-20 -12 88 88" stroke="#482e26" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><g transform="rotate(-4 32 32)"><path d="M9 15Q32 10 54 14Q59 15 59 21L57 49Q57 55 50 55L13 56Q6 56 6 48L5 22Q5 16 9 15Z" fill="none" stroke="#fff6e8" stroke-width="5.5"/><path d="M9 15Q32 10 54 14Q59 15 59 21L57 49Q57 55 50 55L13 56Q6 56 6 48L5 22Q5 16 9 15Z" fill="#709373"/><path d="M11 21Q31 17 53 20L52 47Q32 51 12 49Z" fill="#ffebc5"/><path d="M34 20v27m1-14h17" fill="none" stroke="#482e26" stroke-width="2.2"/><circle cx="22" cy="33" r="8" fill="#fff6e8"/><circle cx="22" cy="33" r="3" fill="#dfa04a"/><path d="M39 27q1-6 9-4q-1 8-9 4Z" fill="#709373"/><circle cx="43" cy="41" r="4" fill="#c6623d"/><path d="M11 14l41-7" fill="none" stroke="#fff6e8" stroke-width="6"/><path d="M11 14l41-7" fill="none" stroke="#482e26" stroke-width="3"/></g></svg>
`,Dn=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="-16.5 -12 88 88" stroke="#482e26" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M32 6Q51 4 57 21Q61 30 55 42Q52 56 34 58Q18 59 10 46Q2 36 8 22Q14 7 32 6Z" fill="none" stroke="#fff6e8" stroke-width="5.5"/><path d="M32 6Q51 4 57 21Q61 30 55 42Q52 56 34 58Q18 59 10 46Q2 36 8 22Q14 7 32 6Z" fill="#dfa04a"/><path d="M9 34q12 26 40 11l9-13q-4 26-26 25Q14 58 9 34Z" fill="#b76838" stroke="none"/><path d="M21 17l7 1-3 7-7-2Zm18 5 6-4 4 6-6 4ZM26 38l4-6 5 6-4 4Zm16 6 3-6 5 2-2 6ZM14 34l5-3 2 6-6 1Z" fill="#774038"/><path d="M14 23q3-8 13-11m7 4h1" fill="none" stroke="#ffebc5" stroke-width="3"/><path d="M33 25h1M24 48l2 1m15-16h1" fill="none" stroke="#482e26" stroke-width="2.4"/></svg>
`,On=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="-10.5 -12 88 88" stroke="#482e26" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><g transform="rotate(7 32 32)"><path d="M16 8Q32 3 48 8L48 13L51 18V51L47 56Q33 60 17 56L13 51V18L16 13Z" fill="none" stroke="#fff6e8" stroke-width="5.5"/><path d="M16 8Q32 3 48 8L48 13L51 18V51L47 56Q33 60 17 56L13 51V18L16 13Z" fill="#c6623d"/><path d="M16 8Q32 3 48 8V13Q34 16 16 13Z" fill="#82b8bd"/><path d="M13 51Q32 55 51 51L47 56Q33 60 17 56Z" fill="#82b8bd"/><path d="M14 34q20-11 36-14v10Q35 31 14 46Z" fill="#ffebc5" stroke="none"/><circle cx="32" cy="34" r="11" fill="#dfa04a"/><path d="M32 27v14m-6-10 12 6m-12 0 12-6" fill="none" stroke="#ffebc5" stroke-width="2.4"/><path d="M23 10h10M18 20v6m27 15v4" fill="none" stroke="#fff6e8" stroke-width="2.2"/></g></svg>
`,kn=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="-16 -12 88 88" fill="none" stroke-linecap="round" stroke-linejoin="round">
  <path d="M32 5Q44 13 56 13Q56 45 32 58Q8 46 8 13Q21 13 32 5Z" fill="#82b8bd" stroke="#fff6e8" stroke-width="4.800000000000001"/>
  <path d="M32 5Q44 13 56 13Q56 45 32 58Q8 46 8 13Q21 13 32 5Z" fill="#82b8bd" stroke="#283946" stroke-width="2.2"/>
  <path d="M32 12Q41 18 49 18Q47 39 32 50Z" fill="#50677d" stroke="none" stroke-width="2.2"/>
  <path d="M20 30l9 9 15-18" fill="none" stroke="#283946" stroke-width="7"/>
  <path d="M20 30l9 9 15-18" fill="none" stroke="#fff6e8" stroke-width="3.8"/>
</svg>
`,An=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="-12 -12 88 88" fill="none" stroke-linecap="round" stroke-linejoin="round">
  <path d="M24 15V10Q24 4 30 4Q36 4 36 11V17H24Z" fill="#50677d" stroke="#fff6e8" stroke-width="4.800000000000001"/>
  <path d="M24 15V10Q24 4 30 4Q36 4 36 11V17H24Z" fill="#50677d" stroke="#283946" stroke-width="2.2"/>
  <path d="M9 34A21 21 0 1 0 51 34A21 21 0 1 0 9 34Z" fill="#82b8bd" stroke="#fff6e8" stroke-width="4.800000000000001"/>
  <path d="M9 34A21 21 0 1 0 51 34A21 21 0 1 0 9 34Z" fill="#82b8bd" stroke="#283946" stroke-width="2.2"/>
  <circle cx="30" cy="34" r="15" fill="#ffebc5" stroke="#283946" stroke-width="2"/>
  <path d="M40 23 34 38 20 44 26 30Z" fill="#c6623d" stroke="#283946" stroke-width="1.5"/>
  <circle cx="30" cy="34" r="2" fill="#fff6e8" stroke="#283946" stroke-width="1"/>
</svg>
`,jn=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="-10 -12 88 88" fill="none" stroke-linecap="round" stroke-linejoin="round">
  <path d="M14 14H50Q47 24 37 32Q47 37 50 51H14Q17 39 27 32Q17 24 14 14Z" fill="#bfe0df" stroke="#fff6e8" stroke-width="4.800000000000001"/>
  <path d="M14 14H50Q47 24 37 32Q47 37 50 51H14Q17 39 27 32Q17 24 14 14Z" fill="#bfe0df" stroke="#482e26" stroke-width="2.2"/>
  <path d="M20 21H44Q39 29 32 31Q25 29 20 21ZM17 50Q32 37 47 50Z" fill="#dfa04a" stroke="#482e26" stroke-width="1.4"/>
  <path d="M32 34V39" fill="none" stroke="#dfa04a" stroke-width="2.6"/>
  <path d="M12 7H52V14H12ZM12 51H52V58H12Z" fill="#b47746" stroke="#482e26" stroke-width="2.2"/>
</svg>
`,Mn=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="-11 -12 88 88" fill="none" stroke-linecap="round" stroke-linejoin="round">
  <path d="M14 15H50L49 22Q55 26 55 34V51Q53 57 45 57H19Q9 57 9 49V33Q9 27 15 22Z" fill="#bfe0df" stroke="#fff6e8" stroke-width="4.800000000000001"/>
  <path d="M14 15H50L49 22Q55 26 55 34V51Q53 57 45 57H19Q9 57 9 49V33Q9 27 15 22Z" fill="#bfe0df" stroke="#482e26" stroke-width="2.2"/>
  <path d="M12 11Q12 7 17 7H48Q52 7 52 11V17H12Z" fill="#b47746" stroke="#482e26" stroke-width="2.2"/>
  <path d="M18 29H46V49H18Z" fill="#ffebc5" stroke="#283946" stroke-width="1.6"/>
  <path d="M31 43Q19 41 22 33Q31 34 32 39Q32 29 43 31Q42 40 34 41L32 46Z" fill="#709373" stroke="#482e26" stroke-width="1.4"/>
</svg>
`,Nn=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="-10 -12 88 88" fill="none" stroke-linecap="round" stroke-linejoin="round">
  <path d="M20 8H44Q50 8 50 15V49Q50 56 44 56H20Q14 56 14 49V15Q14 8 20 8Z" fill="#50677d" stroke="#fff6e8" stroke-width="4.800000000000001"/>
  <path d="M20 8H44Q50 8 50 15V49Q50 56 44 56H20Q14 56 14 49V15Q14 8 20 8Z" fill="#50677d" stroke="#283946" stroke-width="2.2"/>
  <path d="M18 14H46V48H18Z" fill="#ffebc5" stroke="#283946" stroke-width="1.7"/>
  <path d="M26 29V25Q26 14 37 20Q40 21 39 29H35V24Q32 20 30 24V29Z" fill="#dfa04a" stroke="#482e26" stroke-width="2.2"/>
  <path d="M23 28H41V42H23Z" fill="#709373" stroke="#482e26" stroke-width="2.2"/>
  <circle cx="32" cy="34" r="2" fill="#482e26" stroke="#482e26" stroke-width="2"/>
  <path d="M28 52h8" fill="none" stroke="#fff6e8" stroke-width="1.6"/>
</svg>
`,Pn=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="-16 -12 88 88" fill="none" stroke-linecap="round" stroke-linejoin="round">
  <circle cx="32" cy="32" r="26" fill="#c6623d" stroke="#fff6e8" stroke-width="5"/>
  <circle cx="32" cy="32" r="26" fill="#c6623d" stroke="#482e26" stroke-width="2.2"/>
  <path d="M7 32H57M32 6V58M15 13Q32 32 15 51M49 13Q32 32 49 51" fill="none" stroke="#482e26" stroke-width="2.5"/>
  <path d="M11 26Q12 21 15 19" fill="none" stroke="#f9cc79" stroke-width="2.6"/>
</svg>
`,Fn=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="-17 -12 88 88" fill="none" stroke-linecap="round" stroke-linejoin="round">
  <path d="M30 37Q32 26 26 25C16 29 8 22 6 12Q22 9 29 20L32 23Q33 12 41 8Q48 4 58 5C56 21 46 27 36 24Q34 28 35 37Z" fill="#709373" stroke="#fff6e8" stroke-width="4.800000000000001"/>
  <path d="M30 37Q32 26 26 25C16 29 8 22 6 12Q22 9 29 20L32 23Q33 12 41 8Q48 4 58 5C56 21 46 27 36 24Q34 28 35 37Z" fill="#709373" stroke="#482e26" stroke-width="2.2"/>
  <path d="M35 20Q39 7 55 7Q41 13 35 20ZM9 14Q23 11 27 22Q20 16 9 14Z" fill="#b6cf97" stroke="none" stroke-width="2.2"/>
  <path d="M31 30Q28 22 16 17M33 28Q35 19 48 12" fill="none" stroke="#482e26" stroke-width="1.8"/>
  <path d="M15 35H50L46 55Q45 58 41 58H24Q20 58 19 54Z" fill="#c6623d" stroke="#fff6e8" stroke-width="4.800000000000001"/>
  <path d="M15 35H50L46 55Q45 58 41 58H24Q20 58 19 54Z" fill="#c6623d" stroke="#482e26" stroke-width="2.2"/>
  <path d="M17 40H48L47 45Q34 42 18 44Z" fill="#994c32" stroke="none" stroke-width="2.2"/>
  <path d="M14 32Q32 31 51 32Q54 32 53 36L52 40H13L12 36Q11 32 14 32Z" fill="#df8652" stroke="#482e26" stroke-width="2.2"/>
  <path d="M17 35H31M22 46 24 53" fill="none" stroke="#ffebc5" stroke-width="2.2"/>
</svg>
`,In=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="-14 -10.5 85 85" fill="none" stroke="#482e26" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">
  <g transform="rotate(-4 32 32)">
    <path d="M6 29H16L23 9Q24 5 28 6Q31 6 32 10L39 42L44 24Q45 20 49 23L53 29H58Q63 34 58 38H49L42 56Q41 59 37 59Q33 59 32 55L25 25L22 35Q21 38 18 38H6Q1 33 6 29Z" fill="none" stroke="#fff6e8" stroke-width="5.5"/>
    <path d="M6 29H16L23 9Q24 5 28 6Q31 6 32 10L39 42L44 24Q45 20 49 23L53 29H58Q63 34 58 38H49L42 56Q41 59 37 59Q33 59 32 55L25 25L22 35Q21 38 18 38H6Q1 33 6 29Z" fill="#c6623d"/>
    <path d="M26 12L30 28" fill="none" stroke="#ffebc5" stroke-width="2.6"/>
  </g>
</svg>
`,Ln=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="-15.5 -12 88 88" fill="none" stroke="#482e26" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">
  <g transform="rotate(6 32 32)">
    <path d="M32 17C17 8 3 22 9 39Q17 64 32 55Q48 64 55 39C61 20 46 10 32 17Z" fill="none" stroke="#fff6e8" stroke-width="5.5"/>
    <path d="M32 17C17 8 3 22 9 39Q17 64 32 55Q48 64 55 39C61 20 46 10 32 17Z" fill="#c6623d"/>
    <path d="M15 43Q29 55 51 40Q43 60 32 52Q23 56 15 43Z" fill="#9c4939" stroke="none"/>
    <path d="M16 32Q16 24 23 23" fill="none" stroke="#fff6e8" stroke-width="3"/>
    <path d="M32 21Q33 12 27 7" fill="none" stroke-width="3.5"/>
    <path d="M32 15Q34 2 49 6Q45 18 32 15Z" fill="none" stroke="#fff6e8" stroke-width="5.5"/>
    <path d="M32 15Q34 2 49 6Q45 18 32 15Z" fill="#709373"/>
  </g>
</svg>
`,Rn=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="-18 -14 92 92" fill="none" stroke="#482e26" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">
  <g transform="rotate(7 32 32)">
    <path d="M22 10Q32 0 42 10Q55 8 54 22Q65 32 54 42Q55 55 42 54Q32 64 22 54Q9 55 10 42Q0 32 10 22Q9 8 22 10Z" fill="none" stroke="#fff6e8" stroke-width="5.5"/>
    <path d="M22 10Q32 0 42 10Q55 8 54 22Q65 32 54 42Q55 55 42 54Q32 64 22 54Q9 55 10 42Q0 32 10 22Q9 8 22 10Z" fill="#dfa04a"/>
    <circle cx="32" cy="32" r="18" fill="#ffebc5"/>
    <path d="M38 24C33 20 24 22 25 28Q25 32 32 32C43 32 41 46 26 41M32 18V22M32 42V46" fill="none" stroke-width="3"/>
  </g>
</svg>
`,zn=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="-15.5 -12 88 88" fill="none" stroke="#482e26" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">
  <circle cx="32" cy="32" r="25" fill="#c6623d" stroke="#fff6e8" stroke-width="5.5"/>
  <circle cx="32" cy="32" r="25" fill="#c6623d"/>
  <path d="M16 42Q8 16 32 14Q37 14 42 17ZM48 22Q57 48 32 50Q26 50 22 47Z" fill="#ffebc5"/>
  <path d="M15 20Q20 13 27 11" fill="none" stroke="#fff6e8" stroke-width="3"/>
</svg>
`,Bn=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="-21.5 -14 92 92" fill="none" stroke="#482e26" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">
  <g transform="rotate(-8 32 32)">
    <path d="M6 15Q6 12 9 12H55Q59 12 59 16V48Q59 52 55 52H9Q6 52 6 49Z" fill="none" stroke="#fff6e8" stroke-width="5.5"/>
    <path d="M6 15Q6 12 9 12H55Q59 12 59 16V48Q59 52 55 52H9Q6 52 6 49Z" fill="#709373"/>
    <path d="M17 18H48Q48 24 54 24V40Q48 40 48 46H17Q17 40 11 40V24Q17 24 17 18Z" fill="#b6cf97"/>
    <circle cx="32" cy="32" r="10" fill="#ffebc5"/>
    <circle cx="18" cy="32" r="2" fill="#482e26" stroke="none"/>
    <circle cx="47" cy="32" r="2" fill="#482e26" stroke="none"/>
    <path d="M32 27V37" fill="none" stroke-width="3"/>
  </g>
</svg>
`,Vn=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="-20 -12 88 88" fill="none" stroke="#482e26" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">
  <g transform="rotate(-5 32 32)">
    <path d="M11 15H49Q54 15 54 20V25H59V39H54V44Q54 49 49 49H11Q5 49 5 44V20Q5 15 11 15Z" fill="none" stroke="#fff6e8" stroke-width="5.5"/>
    <path d="M11 15H49Q54 15 54 20V25H59V39H54V44Q54 49 49 49H11Q5 49 5 44V20Q5 15 11 15Z" fill="#82b8bd"/>
    <path d="M11 21H48V43H11Z" fill="#709373"/>
    <path d="M34 7L19 34H29L26 56L45 28H34L39 8Z" fill="none" stroke="#fff6e8" stroke-width="5.5"/>
    <path d="M34 7L19 34H29L26 56L45 28H34L39 8Z" fill="#f9cc79"/>
  </g>
</svg>
`,Hn=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="-17.5 -12 88 88" fill="none" stroke="#482e26" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">
  <g transform="rotate(4 32 32)">
    <path d="M6 14Q6 8 15 12V28H51Q59 28 59 35V53H52V47H13V53H6Z" fill="none" stroke="#fff6e8" stroke-width="5.5"/>
    <path d="M6 14Q6 8 15 12V28H51Q59 28 59 35V53H52V47H13V53H6Z" fill="#b47746"/>
    <path d="M14 30Q13 17 21 17Q30 16 30 30Z" fill="#ffebc5"/>
    <path d="M15 30H52Q58 30 58 38V41H15Z" fill="#c8e2d9"/>
    <path d="M30 23Q44 21 54 25Q59 27 59 32V42H30Z" fill="#82b8bd"/>
    <path d="M36 24V41" fill="none"/>
    <path d="M42 27H49" fill="none" stroke="#fff6e8" stroke-width="3"/>
  </g>
</svg>
`,Un=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="-13.5 -12 88 88" fill="none" stroke="#482e26" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">
  <g transform="rotate(-10 32 32)">
    <path d="M7 39Q9 10 36 8C54 6 68 27 52 40L30 55Q5 68 7 39Z" fill="none" stroke="#fff6e8" stroke-width="5.5"/>
    <path d="M7 39Q9 10 36 8C54 6 68 27 52 40L30 55Q5 68 7 39Z" fill="#ffebc5"/>
    <path d="M12 38Q15 12 38 13C53 13 60 28 47 36L28 50Q9 59 12 38Z" fill="#c6623d"/>
    <circle cx="40" cy="25" r="7" fill="#ffebc5"/>
    <path d="M18 37L24 41M23 27L32 35" fill="none" stroke="#ecb5aa" stroke-width="3"/>
  </g>
</svg>
`,Wn=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="-10.5 -12 88 88" fill="none" stroke="#482e26" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">
  <g transform="rotate(-5 32 32)">
    <circle cx="15" cy="43" r="11" fill="#50677d" stroke="#fff6e8" stroke-width="5.5"/>
    <circle cx="15" cy="43" r="11" fill="#50677d"/>
    <circle cx="15" cy="43" r="6" fill="#ffebc5"/>
    <circle cx="50" cy="43" r="11" fill="#50677d" stroke="#fff6e8" stroke-width="5.5"/>
    <circle cx="50" cy="43" r="11" fill="#50677d"/>
    <circle cx="50" cy="43" r="6" fill="#ffebc5"/>
    <path d="M15 43L25 25H44L32 43H15M21 17L32 43M50 43L41 12H49" fill="none" stroke="#fff6e8" stroke-width="10.1"/>
    <path d="M15 43L25 25H44L32 43H15M21 17L32 43M50 43L41 12H49" fill="none" stroke-width="6.9"/>
    <path d="M15 43L25 25H44L32 43H15M21 17L32 43M50 43L41 12H49" fill="none" stroke="#82b8bd" stroke-width="2.5"/>
    <path d="M16 17H26" fill="none" stroke-width="5"/>
    <circle cx="32" cy="43" r="4" fill="#482e26" stroke="none"/>
    <circle cx="32" cy="43" r="2" fill="#dfa04a" stroke="none"/>
  </g>
</svg>
`,Gn=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="-10.5 -12 88 88" fill="none" stroke="#482e26" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">
  <g transform="rotate(7 32 32)">
    <path d="M13 13Q13 6 21 6H51V57H20Q13 57 13 50Z" fill="none" stroke="#fff6e8" stroke-width="5.5"/>
    <path d="M13 13Q13 6 21 6H51V57H20Q13 57 13 50Z" fill="#709373"/>
    <path d="M19 46H50V57H19Q11 54 15 49Z" fill="#ffebc5"/>
    <path d="M21 7V45" fill="none"/>
    <path d="M33 6H44V29L38 24L33 29Z" fill="#c6623d"/>
    <path d="M22 52H42" fill="none" stroke="#b47746" stroke-width="2"/>
  </g>
</svg>
`,Kn=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="-15.5 -13.5 91 91" fill="none" stroke="#482e26" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">
  <g transform="rotate(5 32 32)">
    <path d="M32 10Q41 2 47 14Q57 16 54 27Q64 37 53 44Q53 53 44 53Q38 62 32 54Q26 62 19 53Q10 53 10 43Q0 35 10 27Q8 16 18 14Q24 2 32 10Z" fill="none" stroke="#fff6e8" stroke-width="5.5"/>
    <path d="M32 10Q41 2 47 14Q57 16 54 27Q64 37 53 44Q53 53 44 53Q38 62 32 54Q26 62 19 53Q10 53 10 43Q0 35 10 27Q8 16 18 14Q24 2 32 10Z" fill="#ecb5aa"/>
    <path d="M32 11V54M19 14Q17 22 24 24M10 28Q20 25 19 34M32 34Q22 32 22 43M47 14Q49 22 42 23M54 27Q46 25 46 34M32 39Q43 37 42 46" fill="none" stroke-width="2.5"/>
    <path d="M13 38L15 41M37 15L39 14" fill="none" stroke="#fff6e8" stroke-width="3"/>
  </g>
</svg>
`,qn=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="-14.5 -12 88 88" fill="none" stroke="#482e26" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">
  <g transform="rotate(4 32 32)">
    <path d="M7 30L42 11Q57 15 58 26V50H7Z" fill="none" stroke="#fff6e8" stroke-width="5.5"/>
    <path d="M7 30L42 11Q57 15 58 26V50H7Z" fill="#dfa04a"/>
    <path d="M7 30L42 11Q57 15 58 26L56 35Q51 38 49 32H27Q23 43 18 33L7 34Z" fill="#ffebc5"/>
    <path d="M7 39H58V45H7Z" fill="#ecb5aa"/>
    <circle cx="40" cy="16" r="8" fill="#c6623d" stroke="#fff6e8" stroke-width="5.5"/>
    <circle cx="40" cy="16" r="8" fill="#c6623d"/>
    <path d="M36 15L37 13" fill="none" stroke="#fff6e8" stroke-width="3"/>
  </g>
</svg>
`,Jn=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="-21 -15 94 94" fill="none" stroke="#482e26" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">
  <g transform="rotate(-5 32 32)">
    <path d="M11 12H53Q58 12 58 18V51Q58 56 53 56H11Q6 56 6 51V18Q6 12 11 12Z" fill="none" stroke="#fff6e8" stroke-width="5.5"/>
    <path d="M11 12H53Q58 12 58 18V51Q58 56 53 56H11Q6 56 6 51V18Q6 12 11 12Z" fill="#ffebc5"/>
    <path d="M6 24V17Q6 12 11 12H53Q58 12 58 17V24Z" fill="#c6623d"/>
    <path d="M18 7V17M46 7V17" fill="none" stroke="#fff6e8" stroke-width="9.8"/>
    <path d="M18 7V17M46 7V17" fill="none" stroke-width="6.6"/>
    <path d="M18 7V17M46 7V17" fill="none" stroke="#c8e2d9"/>
    <path d="M21 38L29 46L44 31" fill="none" stroke="#709373" stroke-width="6"/>
  </g>
</svg>
`,Yn=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="-19 -15 94 94" fill="none" stroke="#482e26" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">
  <g transform="rotate(5 32 32)">
    <path d="M11 12H53Q58 12 58 18V51Q58 56 53 56H11Q6 56 6 51V18Q6 12 11 12Z" fill="none" stroke="#fff6e8" stroke-width="5.5"/>
    <path d="M11 12H53Q58 12 58 18V51Q58 56 53 56H11Q6 56 6 51V18Q6 12 11 12Z" fill="#ffebc5"/>
    <path d="M6 24V17Q6 12 11 12H53Q58 12 58 17V24Z" fill="#c6623d"/>
    <path d="M18 7V17M46 7V17" fill="none" stroke="#fff6e8" stroke-width="9.8"/>
    <path d="M18 7V17M46 7V17" fill="none" stroke-width="6.6"/>
    <path d="M18 7V17M46 7V17" fill="none" stroke="#c8e2d9"/>
    <circle cx="18" cy="33" r="3" fill="#50677d" stroke="none"/>
    <circle cx="18" cy="46" r="3" fill="#50677d" stroke="none"/>
    <circle cx="32" cy="33" r="3" fill="#50677d" stroke="none"/>
    <circle cx="32" cy="46" r="3" fill="#c6623d" stroke="none"/>
    <circle cx="46" cy="33" r="3" fill="#50677d" stroke="none"/>
    <circle cx="46" cy="46" r="3" fill="#50677d" stroke="none"/>
  </g>
</svg>
`,Xn=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="-18 -13.5 91 91" fill="none" stroke="#482e26" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">
  <g transform="rotate(6 32 32)">
    <path d="M6 22Q6 17 10 17H20L24 10H40L44 17H55Q59 17 59 22V48Q59 53 54 53H11Q6 53 6 48Z" fill="none" stroke="#fff6e8" stroke-width="5.5"/>
    <path d="M6 22Q6 17 10 17H20L24 10H40L44 17H55Q59 17 59 22V48Q59 53 54 53H11Q6 53 6 48Z" fill="#50677d"/>
    <path d="M6 22Q6 17 10 17H20L24 10H40L44 17H55Q59 17 59 22V27H6Z" fill="#f9cc79"/>
    <circle cx="32" cy="35" r="14" fill="#ffebc5"/>
    <circle cx="32" cy="35" r="10" fill="#436c73"/>
    <path d="M27 33L30 30" fill="none" stroke="#fff6e8" stroke-width="3"/>
    <circle cx="51" cy="22" r="2.4" fill="#c6623d" stroke="none"/>
  </g>
</svg>
`,Zn=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="-4.5 -10.5 85 85" fill="none" stroke="#482e26" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">
  <g transform="rotate(-6 32 32)">
    <path d="M42 25Q30 5 38 5Q44 4 46 15Q52 0 57 8Q60 12 51 18Q66 17 58 26Q52 30 42 25Z" fill="none" stroke="#fff6e8" stroke-width="5.5"/>
    <path d="M42 25Q30 5 38 5Q44 4 46 15Q52 0 57 8Q60 12 51 18Q66 17 58 26Q52 30 42 25Z" fill="#709373"/>
    <path d="M9 55Q7 48 19 24Q30 4 45 21Q59 38 33 47Q15 58 9 55Z" fill="none" stroke="#fff6e8" stroke-width="5.5"/>
    <path d="M9 55Q7 48 19 24Q30 4 45 21Q59 38 33 47Q15 58 9 55Z" fill="#dfa04a"/>
    <path d="M22 22L30 29M16 36L21 40M30 43L34 47" fill="none" stroke="#b47746" stroke-width="3"/>
    <path d="M37 23L41 27" fill="none" stroke="#fff6e8" stroke-width="3"/>
  </g>
</svg>
`,Qn=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="-14.5 -12 88 88" fill="none" stroke="#482e26" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">
  <g transform="rotate(-5 32 32)">
    <circle cx="32" cy="32" r="24" fill="#709373" stroke="#fff6e8" stroke-width="5.5"/>
    <circle cx="32" cy="32" r="24" fill="#709373"/>
    <path d="M18 32L28 42L47 23" fill="none" stroke-width="9"/>
    <path d="M18 32L28 42L47 23" fill="none" stroke="#ffebc5" stroke-width="5"/>
    <path d="M15 24Q19 17 25 15" fill="none" stroke="#fff6e8" stroke-width="3"/>
  </g>
</svg>
`,$n=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="-13.5 -12 88 88" fill="none" stroke="#482e26" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">
  <g transform="rotate(6 32 32)">
    <path d="M18 42Q18 20 34 8Q46 18 46 36" fill="none" stroke="#fff6e8" stroke-width="9.6"/>
    <path d="M18 42Q18 20 34 8Q46 18 46 36" fill="none" stroke-width="6.4"/>
    <path d="M18 42Q18 20 34 8Q46 18 46 36" fill="none" stroke="#709373" stroke-width="2"/>
    <path d="M32 10Q15 2 9 18Q24 23 32 10Z" fill="none" stroke="#fff6e8" stroke-width="5.5"/>
    <path d="M32 10Q15 2 9 18Q24 23 32 10Z" fill="#709373"/>
    <circle cx="19" cy="43" r="12" fill="#c6623d" stroke="#fff6e8" stroke-width="5.5"/>
    <circle cx="19" cy="43" r="12" fill="#c6623d"/>
    <circle cx="45" cy="40" r="12" fill="#c6623d" stroke="#fff6e8" stroke-width="5.5"/>
    <circle cx="45" cy="40" r="12" fill="#c6623d"/>
    <path d="M12 41L15 38M38 37L41 35" fill="none" stroke="#fff6e8" stroke-width="3"/>
  </g>
</svg>
`,er=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="-8.5 -7 78 78" fill="none" stroke="#482e26" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">
  <g transform="rotate(-18 32 32)">
    <path d="M7 29H56V43H7Z" fill="none" stroke="#fff6e8" stroke-width="5.5"/>
    <path d="M7 29H56V43H7Z" fill="#ffebc5"/>
    <path d="M7 29H22V43H7Z" fill="#dfa04a"/>
    <path d="M50 29H56V43H50Z" fill="#50677d"/>
    <path d="M27 30V42" fill="none" stroke="#b47746"/>
    <path d="M51 22Q56 19 51 15T52 6" fill="none" stroke="#fff6e8" stroke-width="9.5"/>
    <path d="M51 22Q56 19 51 15T52 6" fill="none" stroke-width="6.3"/>
    <path d="M51 22Q56 19 51 15T52 6" fill="none" stroke="#82b8bd" stroke-width="1.9"/>
  </g>
</svg>
`,tr=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="-14.5 -12 88 88" fill="none" stroke="#482e26" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">
  <circle cx="32" cy="32" r="24" fill="#c8e2d9" stroke="#fff6e8" stroke-width="5.5"/>
  <circle cx="32" cy="32" r="24" fill="#c8e2d9"/>
  <path d="M26 24V40M38 24V40" fill="none" stroke="#50677d" stroke-width="6"/>
  <path d="M32 13A19 19 0 1 1 31.9 13" fill="none" stroke="#436c73" stroke-width="3" stroke-dasharray="5 7"/>
</svg>
`,nr=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="-14.5 -12 88 88" fill="none" stroke="#482e26" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">
  <g transform="rotate(-6 32 32)">
    <circle cx="32" cy="32" r="24" fill="#dfa04a" stroke="#fff6e8" stroke-width="5.5"/>
    <circle cx="32" cy="32" r="24" fill="#dfa04a"/>
    <circle cx="32" cy="32" r="18" fill="#f9cc79"/>
    <path d="M38 24C33 20 24 22 25 28Q25 32 32 32C43 32 41 46 26 41M32 18V22M32 42V46" fill="none" stroke-width="3"/>
    <path d="M16 19Q19 15 24 13" fill="none" stroke="#fff6e8" stroke-width="3"/>
  </g>
</svg>
`,rr=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="-15.5 -12 88 88" fill="none" stroke="#482e26" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">
  <g transform="rotate(-7 32 32)">
    <circle cx="32" cy="32" r="25" fill="#82b8bd" stroke="#fff6e8" stroke-width="5.5"/>
    <circle cx="32" cy="32" r="25" fill="#82b8bd"/>
    <circle cx="32" cy="32" r="19" fill="#ffebc5"/>
    <path d="M32 17V19M47 32H45M17 32H19M32 47V45" fill="none" stroke="#b47746" stroke-width="2.5"/>
    <path d="M32 23V32L40 36" fill="none" stroke-width="3.4"/>
    <circle cx="32" cy="32" r="2.7" fill="#c6623d"/>
    <path d="M16 17L20 14" fill="none" stroke="#fff6e8" stroke-width="3"/>
  </g>
</svg>
`,ir=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="-12 -12 88 88" fill="none" stroke="#482e26" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">
  <g transform="rotate(-5 32 32)">
    <path d="M16 50C2 50 0 30 14 29C15 6 48 6 49 28C65 27 64 50 49 50Z" fill="none" stroke="#fff6e8" stroke-width="5.5"/>
    <path d="M16 50C2 50 0 30 14 29C15 6 48 6 49 28C65 27 64 50 49 50Z" fill="#c8e2d9"/>
    <path d="M11 43Q14 46 20 45H45Q54 44 56 38Q57 46 48 48H17Q12 48 11 43Z" fill="#82b8bd" stroke="none"/>
    <path d="M21 27Q23 20 30 20" fill="none" stroke="#fff6e8" stroke-width="3"/>
  </g>
</svg>
`,ar=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="-22 -13.5 91 91" fill="none" stroke="#482e26" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">
  <g transform="rotate(-8 32 32)">
    <path d="M5 18Q5 13 10 13H54Q59 13 59 18V46Q59 51 54 51H10Q5 51 5 46Z" fill="none" stroke="#fff6e8" stroke-width="5.5"/>
    <path d="M5 18Q5 13 10 13H54Q59 13 59 18V46Q59 51 54 51H10Q5 51 5 46Z" fill="#82b8bd"/>
    <path d="M5 21H59V29H5Z" fill="#50677d"/>
    <path d="M12 35H24V44H12Z" fill="#f9cc79"/>
    <path d="M37 42H51" fill="none" stroke="#ffebc5" stroke-width="3"/>
  </g>
</svg>
`,or=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="-18.5 -12 88 88" fill="none" stroke="#482e26" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">
  <g transform="rotate(5 32 32)">
    <circle cx="32" cy="32" r="21" fill="#c8e2d9" stroke="#fff6e8" stroke-width="5.5"/>
    <circle cx="32" cy="32" r="21" fill="#c8e2d9"/>
    <circle cx="32" cy="32" r="8" fill="#c6623d"/>
    <path d="M32 5V19M32 45V59M5 32H19M45 32H59" fill="none" stroke="#fff6e8" stroke-width="10.6"/>
    <path d="M32 5V19M32 45V59M5 32H19M45 32H59" fill="none" stroke-width="7.4"/>
    <path d="M32 5V19M32 45V59M5 32H19M45 32H59" fill="none" stroke="#f9cc79" stroke-width="3"/>
  </g>
</svg>
`,sr=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="-14 -12 88 88" fill="none" stroke="#482e26" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">
  <g transform="rotate(-5 32 32)">
    <path d="M25 10Q25 6 29 6H52Q57 6 57 10V33Q57 37 52 37H29Q25 37 25 33Z" fill="none" stroke="#fff6e8" stroke-width="5.5"/>
    <path d="M25 10Q25 6 29 6H52Q57 6 57 10V33Q57 37 52 37H29Q25 37 25 33Z" fill="#c6623d"/>
    <circle cx="49" cy="14" r="3" fill="#ffebc5" stroke="none"/>
    <circle cx="41" cy="22" r="3" fill="#ffebc5" stroke="none"/>
    <circle cx="33" cy="14" r="3" fill="#ffebc5" stroke="none"/>
    <circle cx="49" cy="30" r="3" fill="#ffebc5" stroke="none"/>
    <path d="M7 30Q7 25 12 25H35Q40 25 40 30V53Q40 58 35 58H12Q7 58 7 53Z" fill="none" stroke="#fff6e8" stroke-width="5.5"/>
    <path d="M7 30Q7 25 12 25H35Q40 25 40 30V53Q40 58 35 58H12Q7 58 7 53Z" fill="#ffebc5"/>
    <circle cx="15" cy="33" r="3.2" fill="#482e26" stroke="none"/>
    <circle cx="15" cy="50" r="3.2" fill="#482e26" stroke="none"/>
    <circle cx="32" cy="33" r="3.2" fill="#482e26" stroke="none"/>
    <circle cx="32" cy="50" r="3.2" fill="#482e26" stroke="none"/>
    <circle cx="23.5" cy="41.5" r="3.2" fill="#c6623d" stroke="none"/>
  </g>
</svg>
`,cr=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="-12 -12 88 88" fill="none" stroke="#482e26" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">
  <g transform="rotate(8 32 32)">
    <path d="M19 38L30 46L19 54C19 63 7 62 8 54C0 50 6 41 13 44Z" fill="none" stroke="#fff6e8" stroke-width="5.5"/>
    <path d="M19 38L30 46L19 54C19 63 7 62 8 54C0 50 6 41 13 44Z" fill="#ffebc5"/>
    <path d="M18 33Q26 4 43 7C63 10 65 34 48 40L30 47C21 49 14 42 18 33Z" fill="none" stroke="#fff6e8" stroke-width="5.5"/>
    <path d="M18 33Q26 4 43 7C63 10 65 34 48 40L30 47C21 49 14 42 18 33Z" fill="#b47746"/>
    <path d="M25 41Q44 38 55 25Q55 34 42 39L29 44Z" fill="#9c4939" stroke="none"/>
    <path d="M29 24Q33 16 40 16" fill="none" stroke="#fff6e8" stroke-width="3"/>
  </g>
</svg>
`,lr=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="-12 -12 88 88" fill="none" stroke="#482e26" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">
  <g transform="rotate(7 32 32)">
    <path d="M11 25C10-4 58 0 53 27C51 37 42 39 40 48C37 65 14 60 15 44Z" fill="none" stroke="#fff6e8" stroke-width="5.5"/>
    <path d="M11 25C10-4 58 0 53 27C51 37 42 39 40 48C37 65 14 60 15 44Z" fill="#ecb5aa"/>
    <path d="M20 23C20 9 44 9 44 24Q44 29 38 32Q32 34 31 42Q30 49 24 47" fill="none" stroke="#9c4939" stroke-width="3"/>
    <path d="M21 21Q32 23 30 31" fill="none" stroke="#9c4939" stroke-width="2.5"/>
    <path d="M16 19Q18 13 24 12" fill="none" stroke="#fff6e8" stroke-width="3"/>
  </g>
</svg>
`,ur=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="-16 -12 88 88" fill="none" stroke="#482e26" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">
  <g transform="rotate(-6 32 32)">
    <path d="M3 32Q31-9 61 32Q32 72 3 32Z" fill="none" stroke="#fff6e8" stroke-width="5.5"/>
    <path d="M3 32Q31-9 61 32Q32 72 3 32Z" fill="#ffebc5"/>
    <circle cx="32" cy="32" r="14" fill="#82b8bd"/>
    <circle cx="32" cy="32" r="7" fill="#436c73" stroke="none"/>
    <circle cx="28" cy="27" r="3.8" fill="#fff6e8" stroke="none"/>
    <path d="M13 11L52 53" fill="none" stroke="#fff6e8" stroke-width="12.6"/>
    <path d="M13 11L52 53" fill="none" stroke-width="9.4"/>
    <path d="M13 11L52 53" fill="none" stroke="#c6623d" stroke-width="5"/>
  </g>
</svg>
`,dr=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="-14.5 -12 88 88" fill="none" stroke="#482e26" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">
  <g transform="rotate(-6 32 32)">
    <path d="M3 32Q31-9 61 32Q32 72 3 32Z" fill="none" stroke="#fff6e8" stroke-width="5.5"/>
    <path d="M3 32Q31-9 61 32Q32 72 3 32Z" fill="#ffebc5"/>
    <circle cx="32" cy="32" r="14" fill="#82b8bd"/>
    <circle cx="32" cy="32" r="7" fill="#436c73" stroke="none"/>
    <circle cx="28" cy="27" r="3.8" fill="#fff6e8" stroke="none"/>
  </g>
</svg>
`,fr=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="-11.5 -12 88 88" fill="none" stroke="#482e26" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">
  <g transform="rotate(6 32 32)">
    <path d="M16 20Q16 29 22 30C20 19 34 16 30 4Q45 13 44 26Q50 23 51 20C70 62 19 72 10 46Q6 35 16 20Z" fill="none" stroke="#fff6e8" stroke-width="5.5"/>
    <path d="M16 20Q16 29 22 30C20 19 34 16 30 4Q45 13 44 26Q50 23 51 20C70 62 19 72 10 46Q6 35 16 20Z" fill="#c6623d"/>
    <path d="M32 57Q15 53 25 37L29 41Q34 38 34 30Q54 52 32 57Z" fill="#f9cc79" stroke="#9c4939"/>
    <path d="M15 35Q13 39 16 45" fill="none" stroke="#fff6e8" stroke-width="3"/>
  </g>
</svg>
`,pr=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="-18.5 -12 88 88" fill="none" stroke="#482e26" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">
  <g transform="rotate(7 32 32)">
    <path d="M22 18C18 1 46 1 42 18C59 11 67 34 49 36C64 50 41 65 32 48C24 65 0 51 15 36C-3 34 5 11 22 18Z" fill="none" stroke="#fff6e8" stroke-width="5.5"/>
    <path d="M22 18C18 1 46 1 42 18C59 11 67 34 49 36C64 50 41 65 32 48C24 65 0 51 15 36C-3 34 5 11 22 18Z" fill="#ecb5aa"/>
    <circle cx="32" cy="31" r="11" fill="#f9cc79"/>
    <path d="M27 29Q28 26 31 26" fill="none" stroke="#fff6e8" stroke-width="3"/>
    <path d="M13 25L16 23M27 13L30 11" fill="none" stroke="#fff6e8" stroke-width="3"/>
  </g>
</svg>
`,mr=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="-15.5 -12 88 88" fill="none" stroke="#482e26" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">
  <g transform="rotate(7 32 32)">
    <path d="M9 33Q4 14 17 10Q30 8 27 25L23 43Q13 48 9 33Z" fill="none" stroke="#fff6e8" stroke-width="5.5"/>
    <path d="M9 33Q4 14 17 10Q30 8 27 25L23 43Q13 48 9 33Z" fill="#50677d"/>
    <path d="M9 33Q4 14 17 10Q29 9 27 24L24 31Z" fill="#82b8bd"/>
    <path d="M13 22L15 18" fill="none" stroke="#fff6e8" stroke-width="3"/>
    <path d="M55 25Q59 7 47 5Q35 4 37 19L41 37Q52 42 55 25Z" fill="none" stroke="#fff6e8" stroke-width="5.5"/>
    <path d="M55 25Q59 7 47 5Q35 4 37 19L41 37Q52 42 55 25Z" fill="#50677d"/>
    <path d="M55 25Q59 7 47 5Q35 4 37 19L39 26Z" fill="#82b8bd"/>
    <path d="M43 13L44 11" fill="none" stroke="#fff6e8" stroke-width="3"/>
    <path d="M12 48L23 46Q27 56 21 58Q13 60 12 48Z" fill="none" stroke="#fff6e8" stroke-width="5.5"/>
    <path d="M12 48L23 46Q27 56 21 58Q13 60 12 48Z" fill="#50677d"/>
    <path d="M41 40L53 42Q51 54 44 51Q39 50 41 40Z" fill="none" stroke="#fff6e8" stroke-width="5.5"/>
    <path d="M41 40L53 42Q51 54 44 51Q39 50 41 40Z" fill="#50677d"/>
  </g>
</svg>
`,hr=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="-16 -12 88 88" fill="none" stroke="#482e26" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">
  <g transform="rotate(-8 32 32)">
    <path d="M5 38L9 22Q12 11 24 14L40 14Q53 11 56 24L60 43C62 57 51 56 42 43H22C10 58 0 54 5 38Z" fill="none" stroke="#fff6e8" stroke-width="5.5"/>
    <path d="M5 38L9 22Q12 11 24 14L40 14Q53 11 56 24L60 43C62 57 51 56 42 43H22C10 58 0 54 5 38Z" fill="#82b8bd"/>
    <path d="M20 22V36M13 29H27" fill="none" stroke-width="5"/>
    <circle cx="41" cy="32" r="3.9" fill="#c6623d" stroke="none"/>
    <circle cx="48" cy="25" r="3.9" fill="#ffebc5" stroke="none"/>
    <path d="M13 22L15 19M30 19H37" fill="none" stroke="#fff6e8" stroke-width="3"/>
  </g>
</svg>
`,gr=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="-17.5 -10.5 85 85" fill="none" stroke="#482e26" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">
  <g transform="rotate(7 32 32)">
    <path d="M5 24L18 9H46L59 24L32 56Z" fill="none" stroke="#fff6e8" stroke-width="5.5"/>
    <path d="M5 24L18 9H46L59 24L32 56Z" fill="#82b8bd"/>
    <path d="M20 24L32 9L44 24L32 56Z" fill="#c8e2d9"/>
    <path d="M18 9L20 24H44L46 9Z" fill="#82b8bd"/>
    <path d="M20 24L32 9L44 24Z" fill="#fff6e8"/>
    <path d="M5 24H59" fill="none"/>
    <path d="M12 22L16 17" fill="none" stroke="#fff6e8" stroke-width="3"/>
  </g>
</svg>
`,_r=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="-19.5 -14 92 92" fill="none" stroke="#482e26" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">
  <g transform="rotate(-6 32 32)">
    <path d="M31 19C5 23 14-7 32 14C47-8 60 22 31 19Z" fill="none" stroke="#fff6e8" stroke-width="5.5"/>
    <path d="M31 19C5 23 14-7 32 14C47-8 60 22 31 19Z" fill="#f9cc79"/>
    <path d="M9 20H55V52Q55 56 51 56H13Q9 56 9 52Z" fill="none" stroke="#fff6e8" stroke-width="5.5"/>
    <path d="M9 20H55V52Q55 56 51 56H13Q9 56 9 52Z" fill="#c6623d"/>
    <path d="M5 19H59V31H5Z" fill="#ecb5aa"/>
    <path d="M27 19H37V56H27Z" fill="#f9cc79"/>
    <path d="M12 24H20" fill="none" stroke="#fff6e8" stroke-width="3"/>
  </g>
</svg>
`,vr=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="-11 -12 88 88" fill="none" stroke="#482e26" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">
  <g transform="rotate(-7 32 32)">
    <path d="M33 35C-4 11 27-4 33 11C40-4 70 11 33 35Z" fill="none" stroke="#fff6e8" stroke-width="5.5"/>
    <path d="M33 35C-4 11 27-4 33 11C40-4 70 11 33 35Z" fill="#c6623d"/>
    <path d="M21 16Q21 12 24 12" fill="none" stroke="#fff6e8" stroke-width="3"/>
    <path d="M5 36H16Q23 31 30 35L40 38Q44 39 43 43L53 37C60 33 63 40 57 45L41 55Q36 58 29 56L15 52H5Z" fill="none" stroke="#fff6e8" stroke-width="5.5"/>
    <path d="M5 36H16Q23 31 30 35L40 38Q44 39 43 43L53 37C60 33 63 40 57 45L41 55Q36 58 29 56L15 52H5Z" fill="#ffe1a0"/>
    <path d="M5 35H16V55H5Z" fill="#82b8bd"/>
    <path d="M29 43L39 46Q42 47 43 43" fill="none" stroke="#b47746"/>
  </g>
</svg>
`,yr=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="-14.5 -12 88 88" fill="none" stroke="#482e26" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">
  <g transform="rotate(-8 32 32)">
    <path d="M16 37L12 11C11 4 21 3 22 10L26 26Q31 20 35 25Q38 22 41 25L46 12C48 5 56 9 55 16L51 43Q50 57 34 57Q19 57 14 43L10 36Q10 32 16 31Z" fill="none" stroke="#fff6e8" stroke-width="5.5"/>
    <path d="M16 37L12 11C11 4 21 3 22 10L26 26Q31 20 35 25Q38 22 41 25L46 12C48 5 56 9 55 16L51 43Q50 57 34 57Q19 57 14 43L10 36Q10 32 16 31Z" fill="#ffe1a0"/>
    <path d="M26 26L27 36Q30 42 35 36L35 25M35 36Q40 41 43 35L41 25" fill="none" stroke="#b47746" stroke-width="2.4"/>
    <path d="M14 43L10 36Q9 30 16 31L28 35Q33 40 25 42H22" fill="#ffe1a0"/>
    <path d="M23 48L28 51" fill="none" stroke="#fff6e8" stroke-width="3"/>
  </g>
</svg>
`,br=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="-16.5 -12 88 88" fill="none" stroke="#482e26" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">
  <g transform="rotate(8 32 32)">
    <path d="M20 31V16C20 10 27 10 28 16V10C28 4 36 4 36 10V14C36 7 44 7 44 14V21C44 15 52 15 52 21V39Q52 58 34 58Q22 58 16 46L7 31C4 25 11 22 15 26Z" fill="none" stroke="#fff6e8" stroke-width="5.5"/>
    <path d="M20 31V16C20 10 27 10 28 16V10C28 4 36 4 36 10V14C36 7 44 7 44 14V21C44 15 52 15 52 21V39Q52 58 34 58Q22 58 16 46L7 31C4 25 11 22 15 26Z" fill="#ffe1a0"/>
    <path d="M28 16V26M36 14V26M44 21V28M20 31L24 36Q32 33 37 37" fill="none" stroke="#b47746" stroke-width="2.6"/>
    <path d="M23 45Q27 51 31 51" fill="none" stroke="#fff6e8" stroke-width="3"/>
  </g>
</svg>
`,xr=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="-18 -12 88 88" fill="none" stroke="#482e26" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">
  <g transform="rotate(5 32 32)">
    <path d="M32 56C-20 23 18-6 32 18C46-6 84 23 32 56Z" fill="none" stroke="#fff6e8" stroke-width="5.5"/>
    <path d="M32 56C-20 23 18-6 32 18C46-6 84 23 32 56Z" fill="#c6623d"/>
    <path d="M13 25Q13 17 21 17" fill="none" stroke="#fff6e8" stroke-width="3"/>
    <path d="M8 32L19 25L31 28L44 24L57 31L49 41L44 39L39 44L33 47L14 38Z" fill="#ffebc5"/>
    <path d="M44 24L34 23L24 31Q26 37 32 34L36 32L44 39L49 41L57 31Z" fill="#ffe1a0"/>
    <path d="M39 44L35 40" fill="none"/>
    <path d="M7 29L15 25L22 38L15 42Z" fill="#436c73"/>
    <path d="M47 24L57 28L50 42L43 38Z" fill="#436c73"/>
  </g>
</svg>
`,Sr=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="-19.5 -12 88 88" fill="none" stroke="#482e26" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">
  <g transform="rotate(-5 32 32)">
    <path d="M32 56C-20 23 18-6 32 18C46-6 84 23 32 56Z" fill="none" stroke="#fff6e8" stroke-width="5.5"/>
    <path d="M32 56C-20 23 18-6 32 18C46-6 84 23 32 56Z" fill="#c6623d"/>
    <path d="M13 25Q13 17 21 17" fill="none" stroke="#fff6e8" stroke-width="3"/>
    <path d="M12 32H24L29 22L35 43L40 32H52" fill="none" stroke="#fff6e8" stroke-width="3.9"/>
  </g>
</svg>
`,Cr=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="-17.5 -12 88 88" fill="none" stroke="#482e26" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">
  <g transform="rotate(7 32 32)">
    <path d="M32 56C-20 23 18-6 32 18C46-6 84 23 32 56Z" fill="none" stroke="#fff6e8" stroke-width="5.5"/>
    <path d="M32 56C-20 23 18-6 32 18C46-6 84 23 32 56Z" fill="#c6623d"/>
    <path d="M13 25Q13 17 21 17" fill="none" stroke="#fff6e8" stroke-width="3"/>
    <path d="M35 47Q47 38 49 32" fill="none" stroke="#9c4939" stroke-width="3"/>
  </g>
</svg>
`,wr=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="-9 -12 88 88" fill="none" stroke="#482e26" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">
  <g transform="rotate(6 32 32)">
    <path d="M32 29A16 16 0 1 1 39 36L31 44H24V51H18V57H7V46Z" fill="none" stroke="#fff6e8" stroke-width="5.5"/>
    <path d="M32 29A16 16 0 1 1 39 36L31 44H24V51H18V57H7V46Z" fill="#f9cc79"/>
    <circle cx="45" cy="18" r="6" fill="#ffebc5"/>
    <path d="M12 49L29 32" fill="none" stroke="#dfa04a" stroke-width="3"/>
    <path d="M31 19Q32 13 37 11" fill="none" stroke="#fff6e8" stroke-width="3"/>
  </g>
</svg>
`,Tr=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="-18 -14 92 92" fill="none" stroke="#482e26" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">
  <g transform="rotate(-5 32 32)">
    <path d="M9 43V15Q9 11 14 11H50Q55 11 55 15V43L60 49Q60 54 54 54H10Q4 54 4 49Z" fill="none" stroke="#fff6e8" stroke-width="5.5"/>
    <path d="M9 43V15Q9 11 14 11H50Q55 11 55 15V43L60 49Q60 54 54 54H10Q4 54 4 49Z" fill="#50677d"/>
    <path d="M14 16H50V41H14Z" fill="#c8e2d9"/>
    <path d="M9 44H55L60 49H4Z" fill="#82b8bd"/>
    <path d="M26 46H38" fill="none" stroke="#436c73" stroke-width="2.5"/>
    <path d="M20 29L28 21M28 31L32 27" fill="none" stroke="#fff6e8" stroke-width="3"/>
  </g>
</svg>
`,Er=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="-12.5 -12 88 88" fill="none" stroke="#482e26" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">
  <g transform="rotate(6 32 32)">
    <path d="M23 45C23 38 11 35 11 23C11-2 53-2 53 23C53 35 42 38 42 45L40 53Q32 63 24 53Z" fill="none" stroke="#fff6e8" stroke-width="5.5"/>
    <path d="M23 45C23 38 11 35 11 23C11-2 53-2 53 23C53 35 42 38 42 45L40 53Q32 63 24 53Z" fill="#f9cc79"/>
    <path d="M23 43H42L40 53Q32 63 24 53Z" fill="#50677d"/>
    <path d="M30 43L25 25L32 30L39 25L35 43" fill="none" stroke="#b47746" stroke-width="2.5"/>
    <path d="M24 49H40" fill="none" stroke="#c8e2d9" stroke-width="3"/>
    <path d="M18 22Q18 14 26 12" fill="none" stroke="#fff6e8" stroke-width="3"/>
  </g>
</svg>
`,Dr=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="-20 -15.5 95 95" fill="none" stroke="#482e26" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">
  <g transform="rotate(-6 32 32)">
    <path d="M11 7H53Q56 7 56 12V52Q56 57 51 57H13Q8 57 8 52V12Q8 7 11 7Z" fill="none" stroke="#fff6e8" stroke-width="5.5"/>
    <path d="M11 7H53Q56 7 56 12V52Q56 57 51 57H13Q8 57 8 52V12Q8 7 11 7Z" fill="#ffebc5"/>
    <path d="M15 19L19 23L26 15M15 32L19 36L26 28M15 45L19 49L26 41" fill="none" stroke="#709373" stroke-width="4.4"/>
    <path d="M33 19H47M33 32H47M33 45H43" fill="none" stroke="#b47746" stroke-width="4"/>
  </g>
</svg>
`,Or=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="-14 -13.5 91 91" fill="none" stroke="#482e26" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">
  <g transform="rotate(6 32 32)">
    <path d="M17 31V22C17 3 47 3 47 22V31" fill="none" stroke="#fff6e8" stroke-width="13.6"/>
    <path d="M17 31V22C17 3 47 3 47 22V31" fill="none" stroke-width="10.4"/>
    <path d="M17 31V22C17 3 47 3 47 22V31" fill="none" stroke="#c8e2d9" stroke-width="6"/>
    <path d="M14 25H50Q55 25 55 30V50Q55 56 49 56H15Q9 56 9 50V30Q9 25 14 25Z" fill="none" stroke="#fff6e8" stroke-width="5.5"/>
    <path d="M14 25H50Q55 25 55 30V50Q55 56 49 56H15Q9 56 9 50V30Q9 25 14 25Z" fill="#f9cc79"/>
    <circle cx="32" cy="38" r="5.5" fill="#482e26" stroke="none"/>
    <path d="M32 39V46" fill="none" stroke-width="5"/>
    <path d="M15 36V33Q15 31 18 31H21" fill="none" stroke="#fff6e8" stroke-width="3"/>
  </g>
</svg>
`,kr=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="-13.5 -12 88 88" fill="none" stroke="#482e26" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">
  <g transform="rotate(5 32 32)">
    <path d="M32 59Q10 41 10 26A22 21 0 1 1 54 26Q54 41 32 59Z" fill="none" stroke="#fff6e8" stroke-width="5.5"/>
    <path d="M32 59Q10 41 10 26A22 21 0 1 1 54 26Q54 41 32 59Z" fill="#c6623d"/>
    <circle cx="32" cy="26" r="10" fill="#ffebc5"/>
    <path d="M15 24Q16 17 22 14" fill="none" stroke="#fff6e8" stroke-width="3"/>
    <path d="M36 47L41 40" fill="none" stroke="#9c4939" stroke-width="3"/>
  </g>
</svg>
`,Ar=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="-15 -12 88 88" fill="none" stroke="#482e26" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">
  <g transform="rotate(-7 32 32)">
    <path d="M14 36L26 36L32 51Q32 57 23 57Q20 57 19 54Z" fill="none" stroke="#fff6e8" stroke-width="5.5"/>
    <path d="M14 36L26 36L32 51Q32 57 23 57Q20 57 19 54Z" fill="#82b8bd"/>
    <path d="M9 23H24Q41 18 49 9C60 6 62 52 50 49L24 40H10Q2 34 9 23Z" fill="none" stroke="#fff6e8" stroke-width="5.5"/>
    <path d="M9 23H24Q41 18 49 9C60 6 62 52 50 49L24 40H10Q2 34 9 23Z" fill="#ffebc5"/>
    <path d="M9 23H24V40H10Q2 34 9 23Z" fill="#c6623d"/>
    <path d="M49 9C60 6 62 52 50 49C45 47 42 12 49 9Z" fill="#c6623d"/>
    <path d="M11 29H18" fill="none" stroke="#fff6e8" stroke-width="3"/>
  </g>
</svg>
`,jr=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="-9.5 -12 88 88" fill="none" stroke="#482e26" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">
  <g transform="rotate(-6 32 32)">
    <path d="M16 20L23 10V5H44V10L50 20V55Q50 58 47 58H19Q16 58 16 55Z" fill="none" stroke="#fff6e8" stroke-width="5.5"/>
    <path d="M16 20L23 10V5H44V10L50 20V55Q50 58 47 58H19Q16 58 16 55Z" fill="#c8e2d9"/>
    <path d="M16 20H39L44 10H23Z" fill="#82b8bd"/>
    <path d="M39 20H50V54L39 58Z" fill="#82b8bd"/>
    <path d="M16 27H39V50H16Z" fill="#fff6e8"/>
    <path d="M28 31C27 34 21 38 22 42C23 49 34 48 34 42Q34 39 28 31Z" fill="#82b8bd" stroke="#436c73"/>
    <path d="M23 10H44" fill="none"/>
  </g>
</svg>
`,Mr=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="-20 -15.5 95 95" fill="none" stroke="#482e26" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">
  <g transform="rotate(5 32 32)">
    <path d="M9 8H55Q59 8 59 13V42Q59 46 54 46H38L40 52H45Q51 56 45 58H19Q13 56 19 52H24L26 46H10Q5 46 5 41V13Q5 8 9 8Z" fill="none" stroke="#fff6e8" stroke-width="5.5"/>
    <path d="M9 8H55Q59 8 59 13V42Q59 46 54 46H38L40 52H45Q51 56 45 58H19Q13 56 19 52H24L26 46H10Q5 46 5 41V13Q5 8 9 8Z" fill="#50677d"/>
    <path d="M10 13H54V39H10Z" fill="#82b8bd"/>
    <path d="M24 52H40" fill="none"/>
    <circle cx="32" cy="43" r="1.8" fill="#fff6e8" stroke="none"/>
    <path d="M16 27L24 19M25 29L30 24" fill="none" stroke="#fff6e8" stroke-width="3"/>
  </g>
</svg>
`,Nr=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="-7.5 -10.5 85 85" fill="none" stroke="#482e26" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">
  <g transform="rotate(-7 32 32)">
    <path d="M18 39V14L54 8V43C54 55 31 56 35 44Q37 37 47 38V23L25 27V49C23 60 3 60 6 47Q8 39 18 39Z" fill="none" stroke="#fff6e8" stroke-width="5.5"/>
    <path d="M18 39V14L54 8V43C54 55 31 56 35 44Q37 37 47 38V23L25 27V49C23 60 3 60 6 47Q8 39 18 39Z" fill="#82b8bd"/>
    <path d="M18 14L54 8V21L18 27Z" fill="#436c73"/>
    <path d="M11 47L15 45M40 45L44 43M24 18L41 15" fill="none" stroke="#fff6e8" stroke-width="3"/>
  </g>
</svg>
`,Pr=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="-18.5 -14 92 92" fill="none" stroke="#482e26" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">
  <g transform="rotate(6 32 32)">
    <path d="M6 11H48V21H58V48Q58 54 51 54H13Q6 54 6 47Z" fill="none" stroke="#fff6e8" stroke-width="5.5"/>
    <path d="M6 11H48V21H58V48Q58 54 51 54H13Q6 54 6 47Z" fill="#ffebc5"/>
    <path d="M48 21H58V48Q58 54 52 54Q48 54 48 49Z" fill="#82b8bd"/>
    <path d="M12 27H26V40H12Z" fill="#c6623d"/>
    <path d="M14 19H40" fill="none" stroke="#436c73" stroke-width="5"/>
    <path d="M32 29H41M32 37H41M13 46H41" fill="none" stroke="#b47746" stroke-width="3"/>
  </g>
</svg>
`,Fr=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="-16.5 -12 88 88" fill="none" stroke="#482e26" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">
  <g transform="rotate(7 32 32)">
    <path d="M7 27C18-8 66 8 58 35C53 53 34 34 37 48C43 66-2 57 7 27Z" fill="none" stroke="#fff6e8" stroke-width="5.5"/>
    <path d="M7 27C18-8 66 8 58 35C53 53 34 34 37 48C43 66-2 57 7 27Z" fill="#ffe1a0"/>
    <circle cx="17" cy="34" r="4.6" fill="#82b8bd"/>
    <circle cx="24" cy="21" r="4.6" fill="#c6623d"/>
    <circle cx="37" cy="17" r="4.6" fill="#709373"/>
    <circle cx="48" cy="27" r="4.6" fill="#aa7988"/>
    <circle cx="25" cy="46" r="4" fill="#fff6e8"/>
    <path d="M11 39L14 44" fill="none" stroke="#fff6e8" stroke-width="3"/>
  </g>
</svg>
`,Ir=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="-5 -10 84 84" fill="none" stroke="#482e26" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">
  <g transform="rotate(5 32 32)">
    <path d="M6 57L19 21L44 45L7 58Z" fill="none" stroke="#fff6e8" stroke-width="5.5"/>
    <path d="M6 57L19 21L44 45L7 58Z" fill="#f9cc79"/>
    <path d="M12 41L16 32L33 49L23 53Z" fill="#c6623d"/>
    <path d="M19 21C22 14 51 41 44 45C38 50 14 26 19 21Z" fill="#aa7988"/>
    <path d="M32 31Q43 21 39 11L43 7" fill="none" stroke="#fff6e8" stroke-width="10.6"/>
    <path d="M32 31Q43 21 39 11L43 7" fill="none" stroke-width="7.4"/>
    <path d="M32 31Q43 21 39 11L43 7" fill="none" stroke="#82b8bd" stroke-width="3"/>
    <path d="M44 32Q52 25 57 28" fill="none" stroke="#fff6e8" stroke-width="10.6"/>
    <path d="M44 32Q52 25 57 28" fill="none" stroke-width="7.4"/>
    <path d="M44 32Q52 25 57 28" fill="none" stroke="#c6623d" stroke-width="3"/>
    <circle cx="25" cy="11" r="3.8" fill="#dfa04a" stroke="#fff6e8" stroke-width="5.5"/>
    <circle cx="25" cy="11" r="3.8" fill="#dfa04a"/>
    <circle cx="54" cy="16" r="3.6" fill="#aa7988" stroke="#fff6e8" stroke-width="5.5"/>
    <circle cx="54" cy="16" r="3.6" fill="#aa7988"/>
    <path d="M13 51L14 48" fill="none" stroke="#fff6e8" stroke-width="3"/>
  </g>
</svg>
`,Lr=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="-8.5 -12 88 88" fill="none" stroke="#482e26" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">
  <g transform="rotate(-5 32 32)">
    <path d="M11 33L33 11C48-3 67 18 53 31L31 53C15 68-4 47 11 33Z" fill="none" stroke="#fff6e8" stroke-width="5.5"/>
    <path d="M11 33L33 11C48-3 67 18 53 31L31 53C15 68-4 47 11 33Z" fill="#ffebc5"/>
    <path d="M22 22L33 11C48-3 67 18 53 31L42 42Z" fill="#c6623d"/>
    <path d="M33 19L37 15Q41 11 45 13" fill="none" stroke="#fff6e8" stroke-width="3"/>
  </g>
</svg>
`,Rr=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="-13 -12.5 83 83" fill="none" stroke="#482e26" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">
  <g transform="rotate(6 32 32)">
    <path d="M8 16Q32-4 56 16L32 58Z" fill="none" stroke="#fff6e8" stroke-width="5.5"/>
    <path d="M8 16Q32-4 56 16L32 58Z" fill="#f9cc79"/>
    <path d="M8 16Q32-4 56 16L52 24Q32 10 12 24Z" fill="#b47746"/>
    <circle cx="25" cy="26" r="4.8" fill="#c6623d"/>
    <circle cx="41" cy="25" r="4.5" fill="#c6623d"/>
    <circle cx="32" cy="39" r="4.6" fill="#c6623d"/>
    <path d="M17 14Q23 10 29 10" fill="none" stroke="#fff6e8" stroke-width="3"/>
  </g>
</svg>
`,zr=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="-17.5 -12 88 88" fill="none" stroke="#482e26" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">
  <g transform="rotate(3 32 32)">
    <path d="M6 22L13 16L32 20L44 8Q53 0 58 7Q61 11 54 19L43 31L47 51L40 58L32 39L20 49L20 56L14 60L11 51L4 48L8 42L15 43L24 31Z" fill="none" stroke="#fff6e8" stroke-width="5.5"/>
    <path d="M6 22L13 16L32 20L44 8Q53 0 58 7Q61 11 54 19L43 31L47 51L40 58L32 39L20 49L20 56L14 60L11 51L4 48L8 42L15 43L24 31Z" fill="#c8e2d9"/>
    <path d="M6 22L13 16L32 20L24 31Z" fill="#82b8bd"/>
    <path d="M43 31L47 51L40 58L32 39Z" fill="#82b8bd"/>
    <path d="M28 34L49 12" fill="none" stroke="#fff6e8" stroke-width="3"/>
  </g>
</svg>
`,Br=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="-15.5 -10 84 84" fill="none" stroke="#482e26" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">
  <g transform="rotate(5 32 32)">
    <path d="M44 16Q30 5 17 20C3 40 28 64 46 43L54 48C31 78-8 43 12 15Q29-4 50 10L56 5L57 26L37 22Z" fill="none" stroke="#fff6e8" stroke-width="5.5"/>
    <path d="M44 16Q30 5 17 20C3 40 28 64 46 43L54 48C31 78-8 43 12 15Q29-4 50 10L56 5L57 26L37 22Z" fill="#82b8bd"/>
    <path d="M14 23L18 18" fill="none" stroke="#fff6e8" stroke-width="3"/>
  </g>
</svg>
`,Vr=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="-18 -10.5 85 85" fill="none" stroke="#482e26" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">
  <g transform="rotate(-6 32 32)">
    <path d="M6 30V23Q6 13 17 13H40V6L57 17L40 29V22H20Q15 22 15 26V30Z" fill="none" stroke="#fff6e8" stroke-width="5.5"/>
    <path d="M6 30V23Q6 13 17 13H40V6L57 17L40 29V22H20Q15 22 15 26V30Z" fill="#709373"/>
    <path d="M58 34V41Q58 51 47 51H24V58L7 47L24 35V42H44Q49 42 49 38V34Z" fill="none" stroke="#fff6e8" stroke-width="5.5"/>
    <path d="M58 34V41Q58 51 47 51H24V58L7 47L24 35V42H44Q49 42 49 38V34Z" fill="#82b8bd"/>
    <path d="M16 17H25M44 46H48" fill="none" stroke="#fff6e8" stroke-width="3"/>
  </g>
</svg>
`,Hr=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="-14.5 -12 88 88" fill="none" stroke="#482e26" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">
  <g transform="rotate(7 32 32)">
    <path d="M14 39Q6 46 6 59Q20 57 25 50Z" fill="none" stroke="#fff6e8" stroke-width="5.5"/>
    <path d="M14 39Q6 46 6 59Q20 57 25 50Z" fill="#f9cc79"/>
    <path d="M26 23Q12 21 5 34L20 37L27 44L30 59Q46 51 41 36Z" fill="none" stroke="#fff6e8" stroke-width="5.5"/>
    <path d="M26 23Q12 21 5 34L20 37L27 44L30 59Q46 51 41 36Z" fill="#c6623d"/>
    <path d="M14 34C22 17 37 4 57 7C60 27 47 44 31 50Z" fill="none" stroke="#fff6e8" stroke-width="5.5"/>
    <path d="M14 34C22 17 37 4 57 7C60 27 47 44 31 50Z" fill="#ffebc5"/>
    <path d="M37 10Q44 6 57 7Q60 17 54 27Z" fill="#c6623d"/>
    <circle cx="34" cy="30" r="7.5" fill="#82b8bd"/>
    <circle cx="32" cy="28" r="2.4" fill="#fff6e8" stroke="none"/>
    <path d="M20 30L34 44" fill="none" stroke="#436c73" stroke-width="3"/>
  </g>
</svg>
`,Ur=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="-19 -13.5 91 91" fill="none" stroke="#482e26" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">
  <g transform="rotate(6 32 32)">
    <path d="M17 49H47C60 49 58 32 46 32H18C5 32 5 16 18 16H43" fill="none" stroke="#fff6e8" stroke-width="12.6"/>
    <path d="M17 49H47C60 49 58 32 46 32H18C5 32 5 16 18 16H43" fill="none" stroke-width="9.4"/>
    <path d="M17 49H47C60 49 58 32 46 32H18C5 32 5 16 18 16H43" fill="none" stroke="#ffebc5" stroke-width="5"/>
    <circle cx="14" cy="49" r="9" fill="#436c73" stroke="#fff6e8" stroke-width="5.5"/>
    <circle cx="14" cy="49" r="9" fill="#436c73"/>
    <circle cx="14" cy="49" r="3.8" fill="#fff6e8" stroke="none"/>
    <path d="M46 32Q34 22 34 15C34 0 58 0 58 15Q58 22 46 32Z" fill="none" stroke="#fff6e8" stroke-width="5.5"/>
    <path d="M46 32Q34 22 34 15C34 0 58 0 58 15Q58 22 46 32Z" fill="#c6623d"/>
    <circle cx="46" cy="15" r="4" fill="#fff6e8" stroke="none"/>
  </g>
</svg>
`,Wr=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="-17 -12 88 88" fill="none" stroke="#482e26" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">
  <g transform="rotate(-6 32 32)">
    <path d="M12 38Q0 24 12 20Q16 9 28 17Q35 1 43 14Q55 9 54 21Q64 28 50 38Z" fill="none" stroke="#fff6e8" stroke-width="5.5"/>
    <path d="M12 38Q0 24 12 20Q16 9 28 17Q35 1 43 14Q55 9 54 21Q64 28 50 38Z" fill="#b6cf97"/>
    <path d="M33 35L41 19L40 27L50 24L45 35Z" fill="#709373" stroke="#709373"/>
    <circle cx="23" cy="29" r="9" fill="#c6623d"/>
    <path d="M20 26L22 25" fill="none" stroke="#fff6e8" stroke-width="3"/>
    <path d="M5 32H59Q56 54 37 55H27Q7 51 5 32Z" fill="none" stroke="#fff6e8" stroke-width="5.5"/>
    <path d="M5 32H59Q56 54 37 55H27Q7 51 5 32Z" fill="#82b8bd"/>
    <path d="M15 40Q17 45 24 46" fill="none" stroke="#fff6e8" stroke-width="3"/>
  </g>
</svg>
`,Gr=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="-15.5 -12 88 88" fill="none" stroke="#482e26" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">
  <path d="M32 9V53M21 54H43" fill="none" stroke="#fff6e8" stroke-width="12.6"/>
  <path d="M32 9V53M21 54H43" fill="none" stroke-width="9.4"/>
  <path d="M32 9V53M21 54H43" fill="none" stroke="#b47746" stroke-width="5"/>
  <path d="M12 17Q21 20 32 14Q41 20 52 17" fill="none" stroke="#fff6e8" stroke-width="11.6"/>
  <path d="M12 17Q21 20 32 14Q41 20 52 17" fill="none" stroke-width="8.4"/>
  <path d="M12 17Q21 20 32 14Q41 20 52 17" fill="none" stroke="#f9cc79" stroke-width="4"/>
  <circle cx="32" cy="14" r="5" fill="#dfa04a" stroke="#fff6e8" stroke-width="5.5"/>
  <circle cx="32" cy="14" r="5" fill="#dfa04a"/>
  <path d="M4 35L14 17L24 35M40 35L50 17L60 35" fill="none" stroke="#fff6e8" stroke-width="5"/>
  <path d="M4 35L14 17L24 35M40 35L50 17L60 35" fill="none"/>
  <path d="M3 34H25C24 48 5 48 3 34Z" fill="none" stroke="#fff6e8" stroke-width="5.5"/>
  <path d="M3 34H25C24 48 5 48 3 34Z" fill="#82b8bd"/>
  <path d="M39 34H61C60 48 41 48 39 34Z" fill="none" stroke="#fff6e8" stroke-width="5.5"/>
  <path d="M39 34H61C60 48 41 48 39 34Z" fill="#82b8bd"/>
</svg>
`,Kr=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="-15 -14 92 92" fill="none" stroke="#482e26" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">
  <g transform="rotate(-7 32 32)">
    <path d="M21 25V17C21 3 43 3 43 17V25" fill="none" stroke="#fff6e8" stroke-width="12.6"/>
    <path d="M21 25V17C21 3 43 3 43 17V25" fill="none" stroke-width="9.4"/>
    <path d="M21 25V17C21 3 43 3 43 17V25" fill="none" stroke="#f9cc79" stroke-width="5"/>
    <path d="M11 20H53L57 53Q57 58 51 58H13Q7 58 7 53Z" fill="none" stroke="#fff6e8" stroke-width="5.5"/>
    <path d="M11 20H53L57 53Q57 58 51 58H13Q7 58 7 53Z" fill="#c6623d"/>
    <circle cx="21" cy="27" r="2.6" fill="#482e26" stroke="none"/>
    <circle cx="43" cy="27" r="2.6" fill="#482e26" stroke="none"/>
    <path d="M33 50C13 37 29 30 33 37C40 30 53 37 33 50Z" fill="#ffebc5" stroke="#ffebc5"/>
    <path d="M15 28L14 40" fill="none" stroke="#fff6e8" stroke-width="3"/>
  </g>
</svg>
`,qr=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="-21 -12 88 88" fill="none" stroke="#482e26" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">
  <g transform="rotate(-7 32 32)">
    <path d="M8 52V20C8 3 37 1 38 18" fill="none" stroke="#fff6e8" stroke-width="12.6"/>
    <path d="M8 52V20C8 3 37 1 38 18" fill="none" stroke-width="9.4"/>
    <path d="M8 52V20C8 3 37 1 38 18" fill="none" stroke="#82b8bd" stroke-width="5"/>
    <path d="M20 31C20 11 55 11 55 31L58 34H17Z" fill="none" stroke="#fff6e8" stroke-width="5.5"/>
    <path d="M20 31C20 11 55 11 55 31L58 34H17Z" fill="#c8e2d9"/>
    <path d="M17 34H58L55 28H20Z" fill="#50677d"/>
    <path d="M22 43L20 49M37 44V55M52 43L54 49" fill="none" stroke="#fff6e8" stroke-width="11.4"/>
    <path d="M22 43L20 49M37 44V55M52 43L54 49" fill="none" stroke-width="8.2"/>
    <path d="M22 43L20 49M37 44V55M52 43L54 49" fill="none" stroke="#82b8bd" stroke-width="3.8"/>
  </g>
</svg>
`,Jr=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="-11 -13.5 91 91" fill="none" stroke="#482e26" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">
  <g transform="rotate(7 32 32)">
    <path d="M20 5H44Q51 5 51 12V52Q51 59 44 59H20Q13 59 13 52V12Q13 5 20 5Z" fill="none" stroke="#fff6e8" stroke-width="5.5"/>
    <path d="M20 5H44Q51 5 51 12V52Q51 59 44 59H20Q13 59 13 52V12Q13 5 20 5Z" fill="#50677d"/>
    <path d="M18 11H46V48H18Z" fill="#82b8bd"/>
    <path d="M28 54H36" fill="none" stroke="#fff6e8" stroke-width="3"/>
    <path d="M24 28L34 18M31 31L38 24" fill="none" stroke="#fff6e8" stroke-width="3"/>
  </g>
</svg>
`,Yr=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="-15.5 -12 88 88" fill="none" stroke="#482e26" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">
  <g transform="rotate(-7 32 32)">
    <circle cx="32" cy="32" r="25" fill="#f9cc79" stroke="#fff6e8" stroke-width="5.5"/>
    <circle cx="32" cy="32" r="25" fill="#f9cc79"/>
    <circle cx="24" cy="27" r="3" fill="#482e26" stroke="none"/>
    <circle cx="40" cy="27" r="3" fill="#482e26" stroke="none"/>
    <path d="M20 36C25 49 39 49 45 36" fill="none" stroke-width="3.4"/>
    <path d="M15 24Q17 19 22 16" fill="none" stroke="#fff6e8" stroke-width="3"/>
  </g>
</svg>
`,Xr=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="-13.5 -10.5 85 85" fill="none" stroke="#482e26" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">
  <g transform="rotate(6 32 32)">
    <path d="M27 8Q30 31 49 34Q30 37 27 58Q23 38 5 34Q24 31 27 8Z" fill="none" stroke="#fff6e8" stroke-width="5.5"/>
    <path d="M27 8Q30 31 49 34Q30 37 27 58Q23 38 5 34Q24 31 27 8Z" fill="#f9cc79"/>
    <path d="M49 4Q51 14 60 15Q51 18 49 26Q48 18 38 15Q48 14 49 4Z" fill="none" stroke="#fff6e8" stroke-width="5.5"/>
    <path d="M49 4Q51 14 60 15Q51 18 49 26Q48 18 38 15Q48 14 49 4Z" fill="#82b8bd"/>
    <circle cx="51" cy="50" r="5" fill="#ecb5aa" stroke="#fff6e8" stroke-width="5.5"/>
    <circle cx="51" cy="50" r="5" fill="#ecb5aa"/>
    <path d="M20 34Q25 32 27 27" fill="none" stroke="#fff6e8" stroke-width="3"/>
  </g>
</svg>
`,Zr=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="-17 -12 88 88" fill="none" stroke="#482e26" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">
  <g transform="rotate(-5 32 32)">
    <path d="M32 6V12M13 15L17 19M51 15L47 19M7 28L11 29M57 28L53 29" fill="none" stroke="#fff6e8" stroke-width="11.2"/>
    <path d="M32 6V12M13 15L17 19M51 15L47 19M7 28L11 29M57 28L53 29" fill="none" stroke-width="8"/>
    <path d="M32 6V12M13 15L17 19M51 15L47 19M7 28L11 29M57 28L53 29" fill="none" stroke="#f9cc79" stroke-width="3.6"/>
    <path d="M14 40A18 18 0 1 1 50 40Z" fill="none" stroke="#fff6e8" stroke-width="5.5"/>
    <path d="M14 40A18 18 0 1 1 50 40Z" fill="#f9cc79"/>
    <path d="M20 33Q22 28 27 27" fill="none" stroke="#fff6e8" stroke-width="3"/>
    <path d="M6 41H58" fill="none" stroke="#fff6e8" stroke-width="11.6"/>
    <path d="M6 41H58" fill="none" stroke-width="8.4"/>
    <path d="M6 41H58" fill="none" stroke="#436c73" stroke-width="4"/>
    <path d="M16 53H48" fill="none" stroke="#fff6e8" stroke-width="11.6"/>
    <path d="M16 53H48" fill="none" stroke-width="8.4"/>
    <path d="M16 53H48" fill="none" stroke="#82b8bd" stroke-width="4"/>
  </g>
</svg>
`,Qr=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="-17.5 -14 92 92" fill="none" stroke="#482e26" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">
  <g transform="rotate(-6 32 32)">
    <circle cx="30" cy="34" r="25" fill="#c6623d" stroke="#fff6e8" stroke-width="5.5"/>
    <circle cx="30" cy="34" r="25" fill="#c6623d"/>
    <circle cx="30" cy="34" r="18" fill="#ffebc5"/>
    <circle cx="30" cy="34" r="10" fill="#c6623d"/>
    <path d="M30 34L49 15" fill="none" stroke-width="4.4"/>
    <path d="M43 21L44 12L53 4L54 11L61 12L53 20Z" fill="none" stroke="#fff6e8" stroke-width="5.5"/>
    <path d="M43 21L44 12L53 4L54 11L61 12L53 20Z" fill="#82b8bd"/>
    <path d="M31 33L44 20" fill="none" stroke="#fff6e8" stroke-width="1.7"/>
  </g>
</svg>
`,$r=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="-13.5 -12 88 88" fill="none" stroke="#482e26" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">
  <g transform="rotate(5 32 32)">
    <path d="M13 44H4L13 32H7L21 10L35 32H29L38 44H26V54H13Z" fill="none" stroke="#fff6e8" stroke-width="5.5"/>
    <path d="M13 44H4L13 32H7L21 10L35 32H29L38 44H26V54H13Z" fill="#b6cf97"/>
    <path d="M16 45H23V54H16Z" fill="#b47746"/>
    <path d="M35 57V48H21L31 34H25L34 21H29L41 6L53 21H48L57 34H51L61 48H47V57Z" fill="none" stroke="#fff6e8" stroke-width="5.5"/>
    <path d="M35 57V48H21L31 34H25L34 21H29L41 6L53 21H48L57 34H51L61 48H47V57Z" fill="#709373"/>
    <path d="M35 48H47V57H35Z" fill="#b47746"/>
    <path d="M36 19L41 13M34 30L37 26" fill="none" stroke="#fff6e8" stroke-width="3"/>
  </g>
</svg>
`,ei=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="-4.5 -7 78 78" fill="none" stroke="#482e26" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">
  <g transform="rotate(-5 32 32)">
    <path d="M5 44L23 24L33 33L45 20L37 13L58 10V32L52 26L33 46L24 37L12 52Z" fill="none" stroke="#fff6e8" stroke-width="5.5"/>
    <path d="M5 44L23 24L33 33L45 20L37 13L58 10V32L52 26L33 46L24 37L12 52Z" fill="#709373"/>
    <path d="M13 42L22 32M36 37L45 28" fill="none" stroke="#fff6e8" stroke-width="3"/>
  </g>
</svg>
`,ti=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="-19.5 -12 88 88" fill="none" stroke="#482e26" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">
  <g transform="rotate(5 32 32)">
    <path d="M21 15H7Q7 34 22 34M43 15H57Q57 34 42 34" fill="none" stroke="#fff6e8" stroke-width="12.6"/>
    <path d="M21 15H7Q7 34 22 34M43 15H57Q57 34 42 34" fill="none" stroke-width="9.4"/>
    <path d="M21 15H7Q7 34 22 34M43 15H57Q57 34 42 34" fill="none" stroke="#f9cc79" stroke-width="5"/>
    <path d="M15 8H49Q49 36 36 39V48H44Q48 48 48 56H16Q16 48 21 48H28V39Q15 36 15 8Z" fill="none" stroke="#fff6e8" stroke-width="5.5"/>
    <path d="M15 8H49Q49 36 36 39V48H44Q48 48 48 56H16Q16 48 21 48H28V39Q15 36 15 8Z" fill="#f9cc79"/>
    <path d="M16 56Q16 48 21 48H44Q48 48 48 56Z" fill="#b47746"/>
    <path d="M32 14L35 20L42 21L37 26L38 33L32 30L26 33L27 26L22 21L29 20Z" fill="#dfa04a" stroke="#b47746" stroke-width="1.5"/>
    <path d="M20 14L21 20" fill="none" stroke="#fff6e8" stroke-width="3"/>
  </g>
</svg>
`,ni=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="-16.5 -13.5 91 91" fill="none" stroke="#482e26" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">
  <g transform="rotate(-5 32 32)">
    <path d="M30 52Q29 36 42 34C31 29 34 13 45 13C59 13 59 29 50 34Q61 37 60 49Q60 52 56 52Z" fill="none" stroke="#fff6e8" stroke-width="5.5"/>
    <path d="M30 52Q29 36 42 34C31 29 34 13 45 13C59 13 59 29 50 34Q61 37 60 49Q60 52 56 52Z" fill="#ecb5aa"/>
    <path d="M30 52Q29 36 42 34Q46 36 50 34Q61 37 60 49Q60 52 56 52Z" fill="#aa7988"/>
    <path d="M8 55Q1 55 5 45Q8 35 17 33C4 27 9 8 22 8C36 8 40 27 28 33Q41 36 41 50Q41 55 36 55Z" fill="none" stroke="#fff6e8" stroke-width="5.5"/>
    <path d="M8 55Q1 55 5 45Q8 35 17 33C4 27 9 8 22 8C36 8 40 27 28 33Q41 36 41 50Q41 55 36 55Z" fill="#ffe1a0"/>
    <path d="M8 55Q1 55 5 45Q8 35 17 33Q22 36 28 33Q41 36 41 50Q41 55 36 55Z" fill="#82b8bd"/>
    <path d="M11 45Q13 41 17 40" fill="none" stroke="#fff6e8" stroke-width="3"/>
  </g>
</svg>
`,ri=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="-17.5 -12 88 88" fill="none" stroke="#482e26" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">
  <g transform="rotate(-5 32 32)">
    <path d="M9 7Q18 7 28 20L54 48Q60 55 53 58Q50 60 46 56L24 33L17 36Q5 20 9 7Z" fill="none" stroke="#fff6e8" stroke-width="5.5"/>
    <path d="M9 7Q18 7 28 20L54 48Q60 55 53 58Q50 60 46 56L24 33L17 36Q5 20 9 7Z" fill="#c8e2d9"/>
    <path d="M35 44L43 36L55 49Q60 56 53 58Q50 60 46 56Z" fill="#c6623d"/>
    <path d="M42 6Q45 4 46 9L39 18L42 20L51 11Q55 10 55 15L46 24L49 26L57 18Q61 17 61 22L52 33Q48 36 40 33L17 58Q10 63 7 56Q5 53 9 49L33 26Q30 20 33 16Z" fill="none" stroke="#fff6e8" stroke-width="5.5"/>
    <path d="M42 6Q45 4 46 9L39 18L42 20L51 11Q55 10 55 15L46 24L49 26L57 18Q61 17 61 22L52 33Q48 36 40 33L17 58Q10 63 7 56Q5 53 9 49L33 26Q30 20 33 16Z" fill="#c8e2d9"/>
    <path d="M9 49L23 36L31 43L17 58Q10 63 7 56Q5 53 9 49Z" fill="#82b8bd"/>
    <circle cx="14" cy="53" r="1.8" fill="#fff6e8" stroke="none"/>
  </g>
</svg>
`,ii=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="-15 -12 88 88" fill="none" stroke="#482e26" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">
  <g transform="rotate(8 32 32)">
    <path d="M9 8Q11 4 14 7L15 20H18V7Q20 4 23 7V20H26L27 7Q30 4 32 8V23Q32 29 24 31L26 53Q26 59 20 59Q14 59 14 53L16 31Q8 29 8 23Z" fill="none" stroke="#fff6e8" stroke-width="5.5"/>
    <path d="M9 8Q11 4 14 7L15 20H18V7Q20 4 23 7V20H26L27 7Q30 4 32 8V23Q32 29 24 31L26 53Q26 59 20 59Q14 59 14 53L16 31Q8 29 8 23Z" fill="#c8e2d9"/>
    <path d="M15 35H25L26 53Q26 59 20 59Q14 59 14 53Z" fill="#c6623d"/>
    <circle cx="20" cy="52" r="1.8" fill="#ffebc5" stroke="none"/>
    <path d="M51 5Q53 5 53 9V53Q53 59 47 59Q41 59 41 53L43 34H37Q36 10 51 5Z" fill="none" stroke="#fff6e8" stroke-width="5.5"/>
    <path d="M51 5Q53 5 53 9V53Q53 59 47 59Q41 59 41 53L43 34H37Q36 10 51 5Z" fill="#c8e2d9"/>
    <path d="M43 34H53V53Q53 59 47 59Q41 59 41 53Z" fill="#82b8bd"/>
    <circle cx="47" cy="52" r="1.8" fill="#fff6e8" stroke="none"/>
    <path d="M43 25Q43 19 47 14" fill="none" stroke="#fff6e8" stroke-width="3"/>
  </g>
</svg>
`,ai=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="-15.5 -12 88 88" fill="none" stroke="#482e26" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">
  <g transform="rotate(-6 32 32)">
    <circle cx="32" cy="32" r="25" fill="#c8e2d9" stroke="#fff6e8" stroke-width="5.5"/>
    <circle cx="32" cy="32" r="25" fill="#c8e2d9"/>
    <path d="M33 46Q28 21 49 17Q52 36 33 46Z" fill="#709373"/>
    <path d="M32 43Q14 39 14 23Q30 24 32 43Z" fill="#b6cf97"/>
    <path d="M32 49Q31 40 41 28M32 43L22 32" fill="none" stroke="#436c73" stroke-width="2.5"/>
    <path d="M18 18L25 14" fill="none" stroke="#fff6e8" stroke-width="3"/>
  </g>
</svg>
`,oi=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="-9.5 -12 88 88" fill="none" stroke="#482e26" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">
  <g transform="rotate(7 32 32)">
    <path d="M21 5H43L46 23V42L43 59H21L18 42V23Z" fill="none" stroke="#fff6e8" stroke-width="5.5"/>
    <path d="M21 5H43L46 23V42L43 59H21L18 42V23Z" fill="#436c73"/>
    <path d="M48 27H56V37H48Z" fill="#f9cc79"/>
    <circle cx="32" cy="32" r="21" fill="#f9cc79"/>
    <circle cx="32" cy="32" r="16" fill="#ffebc5"/>
    <path d="M32 21V32L41 36" fill="none" stroke-width="3.3"/>
    <circle cx="32" cy="32" r="2.7" fill="#c6623d" stroke="none"/>
    <path d="M22 18L26 16" fill="none" stroke="#fff6e8" stroke-width="3"/>
  </g>
</svg>
`,si=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="-14.5 -12 88 88" fill="none" stroke="#482e26" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">
  <g transform="rotate(7 32 32)">
    <path d="M11 55L40 25" fill="none" stroke="#fff6e8" stroke-width="11.1"/>
    <path d="M11 55L40 25" fill="none" stroke-width="7.9"/>
    <path d="M11 55L40 25" fill="none" stroke="#b47746" stroke-width="3.5"/>
    <path d="M37 27Q35 8 53 5Q57 22 37 27Z" fill="none" stroke="#fff6e8" stroke-width="5.5"/>
    <path d="M37 27Q35 8 53 5Q57 22 37 27Z" fill="#f9cc79"/>
    <path d="M29 36Q12 23 25 8Q39 20 29 36Z" fill="none" stroke="#fff6e8" stroke-width="5.5"/>
    <path d="M29 36Q12 23 25 8Q39 20 29 36Z" fill="#f9cc79"/>
    <path d="M29 36Q44 19 58 31Q46 46 29 36Z" fill="none" stroke="#fff6e8" stroke-width="5.5"/>
    <path d="M29 36Q44 19 58 31Q46 46 29 36Z" fill="#f9cc79"/>
    <path d="M17 49Q1 39 11 22Q27 30 17 49Z" fill="none" stroke="#fff6e8" stroke-width="5.5"/>
    <path d="M17 49Q1 39 11 22Q27 30 17 49Z" fill="#dfa04a"/>
    <path d="M17 49Q34 37 46 51Q29 62 17 49Z" fill="none" stroke="#fff6e8" stroke-width="5.5"/>
    <path d="M17 49Q34 37 46 51Q29 62 17 49Z" fill="#dfa04a"/>
    <path d="M44 17L48 13" fill="none" stroke="#fff6e8" stroke-width="3"/>
  </g>
</svg>
`,ci=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="-20.5 -12 88 88" fill="none" stroke="#482e26" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">
  <g transform="rotate(-4 32 32)">
    <path d="M8 22Q32 3 56 22M17 34Q32 22 47 34" fill="none" stroke="#fff6e8" stroke-width="13.6"/>
    <path d="M8 22Q32 3 56 22M17 34Q32 22 47 34" fill="none" stroke-width="10.4"/>
    <path d="M8 22Q32 3 56 22M17 34Q32 22 47 34" fill="none" stroke="#82b8bd" stroke-width="6"/>
    <circle cx="32" cy="46" r="6" fill="#436c73" stroke="#fff6e8" stroke-width="5.5"/>
    <circle cx="32" cy="46" r="6" fill="#436c73"/>
    <path d="M12 8L53 56" fill="none" stroke="#fff6e8" stroke-width="12.3"/>
    <path d="M12 8L53 56" fill="none" stroke-width="9.1"/>
    <path d="M12 8L53 56" fill="none" stroke="#c6623d" stroke-width="4.7"/>
  </g>
</svg>
`,li=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="-7.5 -10 84 84" fill="none" stroke="#482e26" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">
  <g transform="rotate(6 32 32)">
    <path d="M15 6H49C53 24 53 33 35 37V51Q51 52 48 57H16Q13 52 29 51V37Q11 34 15 6Z" fill="none" stroke="#fff6e8" stroke-width="5.5"/>
    <path d="M15 6H49C53 24 53 33 35 37V51Q51 52 48 57H16Q13 52 29 51V37Q11 34 15 6Z" fill="#c8e2d9"/>
    <path d="M14 20Q23 15 32 20Q41 25 50 19Q50 36 32 37Q15 35 14 20Z" fill="#aa7988"/>
    <path d="M20 12Q18 22 22 27" fill="none" stroke="#fff6e8" stroke-width="3"/>
  </g>
</svg>
`,ui=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="-7 -7.5 79 79" fill="none" stroke="#482e26" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">
  <g transform="rotate(5 32 32)">
    <path d="M31 6H51L36 27H53L18 59L26 36H10Z" fill="none" stroke="#fff6e8" stroke-width="5.5"/>
    <path d="M31 6H51L36 27H53L18 59L26 36H10Z" fill="#f9cc79"/>
    <path d="M20 30L33 13" fill="none" stroke="#fff6e8" stroke-width="3"/>
  </g>
</svg>
`,di=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="-12 -12 88 88" fill="none" stroke="#283946" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><g><path d="M18 36L11 12Q10 7 16 7H23Q28 7 29 13L34 32H49Q54 32 54 38Q54 44 46 44H38V51L50 54V58H19V54L31 51V44H26Q19 44 18 36Z" fill="#50677d" stroke="#fff6e8" stroke-width="5.6"/><path d="M18 36L11 12Q10 7 16 7H23Q28 7 29 13L34 32H49Q54 32 54 38Q54 44 46 44H38V51L50 54V58H19V54L31 51V44H26Q19 44 18 36Z" fill="#50677d"/><path d="M11 12Q10 7 16 7H23Q28 7 29 13L33 30L16 32Z" fill="#82b8bd"/><path d="M18 38Q18 32 25 32H49Q54 32 54 38Q54 43 47 43H24Q18 43 18 38Z" fill="#82b8bd"/><path d="M17 13L19 24M25 36H42" fill="none" stroke="#fff6e8" stroke-width="2"/><path d="M42 25Q37 20 43 15M50 25Q45 20 51 15" fill="none" stroke="#fff6e8" stroke-width="5"/><path d="M42 25Q37 20 43 15M50 25Q45 20 51 15" fill="none" stroke="#c6623d" stroke-width="2.7"/></g></svg>
`,fi=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="-6 -12 88 88" fill="none" stroke="#283946" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><g><path d="M6 50Q5 42 22 39Q8 31 21 24L28 22Q20 7 36 7Q50 9 41 22Q50 26 46 34L42 39Q57 39 58 50Q57 58 32 58Q6 58 6 50Z" fill="#50677d" stroke="#fff6e8" stroke-width="5.6"/><path d="M6 50Q5 42 22 39Q8 31 21 24L28 22Q20 7 36 7Q50 9 41 22Q50 26 46 34L42 39Q57 39 58 50Q57 58 32 58Q6 58 6 50Z" fill="#50677d"/><path d="M23 39Q8 33 21 24Q43 16 47 29Q49 36 42 39Q33 42 23 39Z" fill="#82b8bd"/><path d="M28 22Q21 10 34 7Q48 6 43 18Q39 25 28 22Z" fill="#dfa04a"/><path d="M14 48Q19 45 24 45M22 30L28 27M31 14L35 12" fill="none" stroke="#fff6e8" stroke-width="2.4"/></g></svg>
`,pi=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="-8.5 -12 88 88" fill="none" stroke="#482e26" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><g transform="rotate(-6 32 32)"><path d="M8 57L13 43C7 20 31 5 56 5Q56 28 44 35L35 36L40 40Q30 49 17 47L12 59Z" fill="#709373" stroke="#fff6e8" stroke-width="5.6"/><path d="M8 57L13 43C7 20 31 5 56 5Q56 28 44 35L35 36L40 40Q30 49 17 47L12 59Z" fill="#709373"/><path d="M16 42Q28 23 54 8Q53 24 43 33L29 35L37 39Q26 46 16 45Z" fill="#435e4d" stroke="none"/><path d="M11 56Q17 35 46 16" fill="none" stroke="#ffebc5" stroke-width="2.6"/><path d="M20 36L19 27M31 25L33 17M25 31L38 30" fill="none" stroke="#ffebc5" stroke-width="1.75"/></g></svg>
`,mi=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="-6 -12 88 88" fill="none" stroke="#283946" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><g transform="rotate(12 32 32)"><path d="M17 7Q31 4 47 7L45 19Q51 31 47 41L44 56Q31 60 17 56L20 41Q14 30 18 21Z" fill="#50677d" stroke="#fff6e8" stroke-width="5.6"/><path d="M17 7Q31 4 47 7L45 19Q51 31 47 41L44 56Q31 60 17 56L20 41Q14 30 18 21Z" fill="#50677d"/><path d="M16 12Q31 15 47 12V20Q30 24 17 20Z" fill="#82b8bd"/><path d="M18 44Q29 48 47 44L46 52Q34 55 17 52Z" fill="#82b8bd"/><circle cx="34" cy="33" r="10" fill="#c8e2d9"/><circle cx="34" cy="33" r="6" fill="#ffebc5"/><path d="M24 17h6M34 49h6" fill="none" stroke="#283946" stroke-width="2"/></g></svg>
`,hi=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="-11.5 -12 88 88" fill="none" stroke="#283946" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><g transform="rotate(9 32 32)"><path d="M15 22L10 17L15 12L21 18Q24 16 29 16V12H25V6H39V12H35V16Q40 16 44 19L49 13L54 18L49 23A22 22 0 1 1 15 22Z" fill="#82b8bd" stroke="#fff6e8" stroke-width="5.6"/><path d="M15 22L10 17L15 12L21 18Q24 16 29 16V12H25V6H39V12H35V16Q40 16 44 19L49 13L54 18L49 23A22 22 0 1 1 15 22Z" fill="#82b8bd"/><circle cx="32" cy="38" r="17" fill="#ffebc5"/><path d="M32 23A15 15 0 0 1 46 44L32 38Z" fill="#dfa04a" stroke="none"/><path d="M32 22v3m15 13h-2M32 53v-2M17 38h2" fill="none" stroke="#283946" stroke-width="2"/><path d="M32 38L40 29" fill="none" stroke="#c6623d" stroke-width="3.2"/><circle cx="32" cy="38" r="3" fill="#283946" stroke="none"/></g></svg>
`,gi=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="-12 -12 88 88" fill="none" stroke="#482e26" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><g transform="rotate(7 32 32)"><path d="M18 10H23Q24 5 32 5Q40 5 41 10H48Q53 10 53 15V54Q53 59 48 59H16Q11 59 11 54V15Q11 10 18 10Z" fill="#b3794e" stroke="#fff6e8" stroke-width="5.6"/><path d="M18 10H23Q24 5 32 5Q40 5 41 10H48Q53 10 53 15V54Q53 59 48 59H16Q11 59 11 54V15Q11 10 18 10Z" fill="#b3794e"/><path d="M16 16H48V53H16Z" fill="#ffebc5"/><path d="M23 11Q23 5 32 5Q41 5 41 11V17H23Z" fill="#82b8bd"/><path d="M32 39Q15 28 25 23Q29 21 32 26Q36 21 40 23Q49 29 32 39Z" fill="#c6623d"/><path d="M22 45H37M22 49H32" fill="none" stroke="#b3794e" stroke-width="1.6"/><circle cx="32" cy="10" r="1.7" fill="#482e26" stroke="none"/></g></svg>
`,_i=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="-20 -12 88 88" fill="none" stroke-linecap="round" stroke-linejoin="round">
  <path d="M13 26v18q18 17 38 0V26Z" fill="#50677d" stroke="#fff6e8" stroke-width="5.5"/>
  <path d="M13 26v18q18 17 38 0V26Z" fill="#50677d" stroke="#482e26" stroke-width="2"/>
  <path d="M17 33q5 14 29 11l-2-8Z" fill="#395267" stroke="#395267" stroke-width="2"/>
  <path d="M4 23 32 10l28 13-28 14Z" fill="#50677d" stroke="#fff6e8" stroke-width="5.5"/>
  <path d="M4 23 32 10l28 13-28 14Z" fill="#50677d" stroke="#482e26" stroke-width="2"/>
  <path d="M33 24 55 31v15" fill="none" stroke="#df9f46" stroke-width="2.7"/>
  <path d="M52 51l1-8q3-4 5 0l2 8Z" fill="#df9f46" stroke="#482e26" stroke-width="2"/>
  <circle cx="32" cy="23" r="3" fill="#df9f46"/>
</svg>
`,vi=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="-14 -12 88 88" fill="none" stroke-linecap="round" stroke-linejoin="round">
  <path d="M11 24 48 15l4 12-39 9Z" fill="#ffebc5" stroke="#fff6e8" stroke-width="5.5"/>
  <path d="M11 24 48 15l4 12-39 9Z" fill="#ffebc5" stroke="#482e26" stroke-width="2"/>
  <path d="m50 14-40 9q-4 3 1 14l42-10" fill="none" stroke="#853f31" stroke-width="4"/>
  <path d="M52 30H15v11h37q5-5 0-11Z" fill="#ffebc5" stroke="#fff6e8" stroke-width="5.5"/>
  <path d="M52 30H15v11h37q5-5 0-11Z" fill="#ffebc5" stroke="#482e26" stroke-width="2"/>
  <path d="M13 29h41q5 8-1 13H14" fill="none" stroke="#729775" stroke-width="4"/>
  <path d="M11 44h43v12H12q-5-6-1-12Z" fill="#ffebc5" stroke="#fff6e8" stroke-width="5.5"/>
  <path d="M11 44h43v12H12q-5-6-1-12Z" fill="#ffebc5" stroke="#482e26" stroke-width="2"/>
  <path d="M55 43H9q-6 7 0 14h46" fill="none" stroke="#50677d" stroke-width="4"/>
  <path d="M31 34v12l4-3 4 3V34Z" fill="#cc6341" stroke="#482e26" stroke-width="2"/>
  <path d="M18 50h9m11 1h9" fill="none" stroke="#b99976" stroke-width="1.5"/>
</svg>
`,yi=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="-18 -12 88 88" fill="none" stroke-linecap="round" stroke-linejoin="round">
  <path d="M30 58c-30 0-35-43-6-50 37-8 43 48 6 50Z" fill="#86b9ae" stroke="#fff6e8" stroke-width="5.5"/>
  <path d="M30 58c-30 0-35-43-6-50 37-8 43 48 6 50Z" fill="#86b9ae" stroke="#482e26" stroke-width="2"/>
  <path d="M19 11q-8 8-7 16 6-6 12 0l6-6-4-8Zm22 12q-7 1-7 6t7 8l-1 11q5-1 10-13m-33-2 10 3-5 13-6-8Z" fill="#729775" stroke="#304940" stroke-width="1.8"/>
  <path d="M36 8q18-8 24 3 4 14-11 14l-7 6v-8q-16-4-6-15Z" fill="#ffebc5" stroke="#fff6e8" stroke-width="5.5"/>
  <path d="M36 8q18-8 24 3 4 14-11 14l-7 6v-8q-16-4-6-15Z" fill="#ffebc5" stroke="#482e26" stroke-width="2"/>
  <path d="M40 13h13m-12 5h8" fill="none" stroke="#50677d" stroke-width="2"/>
</svg>
`,bi=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="-21.5 -14 92 92" fill="none" stroke="#482e26" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">
  <g transform="rotate(-6 32 32)">
    <path d="M5 16L10 15V11Q21 9 32 16Q43 9 54 11V15L59 16L58 52Q43 48 32 55Q21 48 6 52Z" fill="none" stroke="#fff6e8" stroke-width="5.5"/>
    <path d="M5 16L10 15V11Q21 9 32 16Q43 9 54 11V15L59 16L58 52Q43 48 32 55Q21 48 6 52Z" fill="#b47746"/>
    <path d="M9 11Q21 9 32 16Q43 9 55 11L54 46Q43 44 32 51Q21 44 10 46Z" fill="#ffebc5"/>
    <path d="M32 16V50M16 21Q21 20 26 23M16 29Q21 28 26 31M38 23Q43 20 48 21" fill="none" stroke="#b47746" stroke-width="2.3"/>
    <path d="M41 11V29L45 25L49 28V10Z" fill="#c6623d"/>
  </g>
</svg>
`,xi=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="-14.5 -12 88 88" fill="none" stroke-linecap="round" stroke-linejoin="round">
  <path d="M10 17h15c-10-16 22-18 13 0h12v13c17-9 17 19 0 11v15H35c9-16-18-15-11 0H10V42c17 9 17-20 0-12Z" fill="#df9f46" stroke="#fff6e8" stroke-width="5.5"/>
  <path d="M10 17h15c-10-16 22-18 13 0h12v13c17-9 17 19 0 11v15H35c9-16-18-15-11 0H10V42c17 9 17-20 0-12Z" fill="#df9f46" stroke="#482e26" stroke-width="2"/>
  <path d="M14 25v-4h14m0-9q-1-3 3-3" fill="none" stroke="#ffebc5" stroke-width="2.8"/>
  <path d="M40 52h6v-8" fill="none" stroke="#cc6341" stroke-width="3.8"/>
</svg>
`,Si=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="-17 -12 88 88" fill="none" stroke-linecap="round" stroke-linejoin="round">
  <path d="M7 25h23c13 0 12-16 2-16q-7 0-7 6M5 34h43c14 0 11-16 3-16q-5 0-6 6M13 43h19q11 0 10 7t-11 5" fill="none" stroke="#fff6e8" stroke-width="7"/>
  <path d="M7 25h23c13 0 12-16 2-16q-7 0-7 6M5 34h43c14 0 11-16 3-16q-5 0-6 6M13 43h19q11 0 10 7t-11 5" fill="none" stroke="#366474" stroke-width="3.3"/>
  <path d="M44 40q16-2 15 14-14 0-15-14Z" fill="#729775" stroke="#fff6e8" stroke-width="5.5"/>
  <path d="M44 40q16-2 15 14-14 0-15-14Z" fill="#729775" stroke="#482e26" stroke-width="2"/>
  <path d="M44 41l8 6" fill="none" stroke="#482e26" stroke-width="1.5"/>
</svg>
`,Ci=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="-15.5 -12 88 88" fill="none" stroke-linecap="round" stroke-linejoin="round">
  <path d="M32 38 31 21M30 33C18 36 11 28 9 19q17-1 21 14Zm2-1q8-14 23-10-6 13-23 10Z" fill="#729775" stroke="#fff6e8" stroke-width="5.5"/>
  <path d="M32 38 31 21M30 33C18 36 11 28 9 19q17-1 21 14Zm2-1q8-14 23-10-6 13-23 10Z" fill="#729775" stroke="#482e26" stroke-width="2"/>
  <g transform="translate(32 15) rotate(0) scale(0.9) translate(-32 -32)">
  <path d="M32 44C22 37 15 33 18 26c2-6 10-7 14-1 5-7 13-5 15 1 2 7-5 12-15 18Z" fill="#bc7481" stroke="#fff6e8" stroke-width="5.5"/>
  <path d="M32 44C22 37 15 33 18 26c2-6 10-7 14-1 5-7 13-5 15 1 2 7-5 12-15 18Z" fill="#bc7481" stroke="#482e26" stroke-width="2"/>
  </g>
  <path d="M15 37h34l-4 19q-13 5-26 0Z" fill="#cc6341" stroke="#fff6e8" stroke-width="5.5"/>
  <path d="M15 37h34l-4 19q-13 5-26 0Z" fill="#cc6341" stroke="#482e26" stroke-width="2"/>
  <path d="M13 35h38v7H13Z" fill="#df9f46" stroke="#482e26" stroke-width="2"/>
  <path d="M23 47l1 5" fill="none" stroke="#ffebc5" stroke-width="2.4"/>
</svg>
`,wi=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="-19.5 -12 88 88" fill="none" stroke-linecap="round" stroke-linejoin="round">
  <path d="M10 10 41 6l5 45-33 6q-5 0-5-6L5 16q0-5 5-6Z" fill="#cc6341" stroke="#fff6e8" stroke-width="5.5"/>
  <path d="M10 10 41 6l5 45-33 6q-5 0-5-6L5 16q0-5 5-6Z" fill="#cc6341" stroke="#482e26" stroke-width="2"/>
  <path d="M12 11l4 44m2-36 17-2 1 10-17 2Z" fill="#ffebc5" stroke="#482e26" stroke-width="2"/>
  <path d="M23 23l8-1" fill="none" stroke="#482e26" stroke-width="2"/>
  <path d="M41 54 40 44 51 9q1-5 6-3t3 7L49 48Z" fill="#df9f46" stroke="#fff6e8" stroke-width="5.5"/>
  <path d="M41 54 40 44 51 9q1-5 6-3t3 7L49 48Z" fill="#df9f46" stroke="#482e26" stroke-width="2"/>
  <path d="m41 43 8 3m0-31 9 3M43 40l6-20" fill="none" stroke="#482e26" stroke-width="1.8"/>
  <path d="m42 51 3-2-3-2Z" fill="#482e26" stroke="#482e26" stroke-width="2"/>
</svg>
`,Ti=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="-5.5 -12 88 88" fill="none" stroke-linecap="round" stroke-linejoin="round">
  <path d="M11 45Q6 48 7 53q2 6 24 6t25-7q1-7-13-10Z" fill="#50677d" stroke="#fff6e8" stroke-width="5.5"/>
  <path d="M11 45Q6 48 7 53q2 6 24 6t25-7q1-7-13-10Z" fill="#50677d" stroke="#482e26" stroke-width="2"/>
  <path d="M16 43c-8-3-4-10 5-13 12-4 30-1 30 6s-24 10-35 7Z" fill="#86b9ae" stroke="#fff6e8" stroke-width="5.5"/>
  <path d="M16 43c-8-3-4-10 5-13 12-4 30-1 30 6s-24 10-35 7Z" fill="#86b9ae" stroke="#482e26" stroke-width="2"/>
  <path d="M21 27c-4-6 7-12 16-10s10 9 2 12q-14 3-18-2Z" fill="#ffebc5" stroke="#fff6e8" stroke-width="5.5"/>
  <path d="M21 27c-4-6 7-12 16-10s10 9 2 12q-14 3-18-2Z" fill="#ffebc5" stroke="#482e26" stroke-width="2"/>
  <path d="M35 17Q39 5 54 6q-4 14-19 11Z" fill="#729775" stroke="#fff6e8" stroke-width="5.5"/>
  <path d="M35 17Q39 5 54 6q-4 14-19 11Z" fill="#729775" stroke="#482e26" stroke-width="2"/>
  <path d="M18 37q4-3 10-3m-14 17 9-2" fill="none" stroke="#ffebc5" stroke-width="2.1"/>
</svg>
`,Ei=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="-19 -12 88 88" fill="none" stroke-linecap="round" stroke-linejoin="round">
  <path d="M50 47q-7 4-22 3l-14 8 2-12C-4 34 3 6 31 6s37 28 19 41Z" fill="#86b9ae" stroke="#fff6e8" stroke-width="5.5"/>
  <path d="M50 47q-7 4-22 3l-14 8 2-12C-4 34 3 6 31 6s37 28 19 41Z" fill="#86b9ae" stroke="#482e26" stroke-width="2"/>
  <path d="M18 26q3-6 6 0m14 0q3-6 6 0M24 33q7 8 15 0" fill="none" stroke="#482e26" stroke-width="2.8"/>
  <circle cx="17" cy="32" r="3" fill="#bc7481"/>
  <circle cx="46" cy="32" r="3" fill="#bc7481"/>
</svg>
`,Di=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="-16 -12 88 88" fill="none" stroke="#283946" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><g transform="rotate(7 32 32)"><path d="M6 48Q3 45 7 28L9 17Q10 14 13 17Q20 25 26 19L29 14Q31 12 33 16C41 29 44 31 54 34Q60 36 59 45Q58 52 41 52H12Q7 52 6 48Z" fill="#82b8bd" stroke="#fff6e8" stroke-width="5.6"/><path d="M6 48Q3 45 7 28L9 17Q10 14 13 17Q20 25 26 19L29 14Q31 12 33 16C41 29 44 31 54 34Q60 36 59 45Q58 52 41 52H12Q7 52 6 48Z" fill="#82b8bd"/><path d="M6 42Q37 45 59 40V45Q58 52 41 52H12Q6 52 6 47Z" fill="#ffebc5"/><path d="M8 29Q20 27 23 43L6 42Z" fill="#50677d"/><path d="M20 30L23 27L34 42H27Z" fill="#c6623d"/><path d="M28 23L34 20M33 27L39 24M38 31L43 28" fill="none" stroke="#fff6e8" stroke-width="3"/><path d="M11 47h13" fill="none" stroke="#b3794e" stroke-width="1.4"/></g></svg>
`,Oi=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="-6.5 -12 88 88" fill="none" stroke="#283946" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><g transform="rotate(6 32 32)"><path d="M20 27Q10 5 32 5Q54 5 44 27Q61 39 45 57H19Q3 40 20 27Z" fill="#50677d" stroke="#fff6e8" stroke-width="5.6"/><path d="M20 27Q10 5 32 5Q54 5 44 27Q61 39 45 57H19Q3 40 20 27Z" fill="#50677d"/><path d="M26 26Q19 12 32 12Q45 12 38 26Q32 24 26 26Z" fill="#fff6e8"/><path d="M19 28Q33 21 45 28" fill="none" stroke="#283946" stroke-width="2"/><path d="M18 45Q14 36 23 31" fill="none" stroke="#c8e2d9" stroke-width="2.6"/><path d="M33 31L25 42H32L30 50L40 37H34L36 31Z" fill="#dfa04a"/></g></svg>
`,ki=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="-20.5 -12 88 88" fill="none" stroke="#482e26" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><g transform="rotate(-10 32 32)"><path d="M17 8C3 9 2 28 11 32L40 53C53 61 66 44 54 33L33 13Q25 6 17 8Z" fill="#aa7988" stroke="#fff6e8" stroke-width="5.6"/><path d="M17 8C3 9 2 28 11 32L40 53C53 61 66 44 54 33L33 13Q25 6 17 8Z" fill="#aa7988"/><path d="M20 17Q13 17 15 24Q16 27 44 45C49 48 53 43 48 38L29 21Q24 17 20 17Z" fill="#ffebc5"/><path d="M34 14L41 21L35 26L28 20Z" fill="#dfa04a"/><path d="M19 38L25 43L31 36L24 31Z" fill="#dfa04a"/><path d="M10 21Q11 14 18 13" fill="none" stroke="#ffebc5" stroke-width="1.7"/><path d="M54 43Q54 51 46 50" fill="none" stroke="#754755" stroke-width="2"/></g></svg>
`,Ai=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="-9.5 -12 88 88" fill="none" stroke="#283946" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><g transform="rotate(-5 32 32)"><path d="M9 34L21 25C10 2 47 -3 44 22L48 23L55 34Q58 37 58 45Q58 55 46 55H17Q4 55 5 42Q5 37 9 34Z" fill="#dfa04a" stroke="#fff6e8" stroke-width="5.6"/><path d="M9 34L21 25C10 2 47 -3 44 22L48 23L55 34Q58 37 58 45Q58 55 46 55H17Q4 55 5 42Q5 37 9 34Z" fill="#dfa04a"/><path d="M13 35L30 22Q39 16 48 23L55 34Q58 37 58 47L48 55L18 55Z" fill="#709373"/><path d="M35 23L55 46" fill="none" stroke="#435e4d" stroke-width="3"/><path d="M17 32H45Q58 32 58 44Q58 55 46 55H17Q5 55 5 44Q5 32 17 32Z" fill="#82b8bd"/><circle cx="18" cy="44" r="11" fill="#c8e2d9"/><path d="M8 48Q5 38 16 37Q24 36 24 44Q24 50 18 50Q13 50 13 45Q13 41 18 42" fill="none" stroke="#50677d" stroke-width="2"/><path d="M35 32Q39 41 35 55H42Q47 43 42 32Z" fill="#c6623d"/><path d="M24 16q0-5 5-6" fill="none" stroke="#ffebc5" stroke-width="2.4"/></g></svg>
`,ji=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="-16 -10 84 84" fill="none" stroke="#482e26" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">
  <g transform="rotate(-19 32 32)">
    <path d="M5 25H10V19Q10 15 14 15H20Q24 15 24 19V28H40V19Q40 15 44 15H50Q54 15 54 19V25H59V39H54V45Q54 49 50 49H44Q40 49 40 45V36H24V45Q24 49 20 49H14Q10 49 10 45V39H5Z" fill="none" stroke="#fff6e8" stroke-width="5.5"/>
    <path d="M5 25H10V19Q10 15 14 15H20Q24 15 24 19V28H40V19Q40 15 44 15H50Q54 15 54 19V25H59V39H54V45Q54 49 50 49H44Q40 49 40 45V36H24V45Q24 49 20 49H14Q10 49 10 45V39H5Z" fill="#50677d"/>
    <path d="M24 28H40V36H24ZM5 25H10V39H5ZM54 25H59V39H54Z" fill="#c8e2d9"/>
    <path d="M10 24V40M54 24V40" fill="none"/>
    <path d="M15 21V30M45 21V30" fill="none" stroke="#82b8bd" stroke-width="3"/>
  </g>
</svg>
`,Mi=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="-14 -12 88 88" fill="none" stroke="#482e26" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><g transform="rotate(-4 32 32)"><path d="M11 26Q14 15 27 15V10H37V15Q50 16 53 26V33H60V41H53V48Q53 56 46 56H18Q11 56 11 48V41H4V33H11Z" fill="#c6623d" stroke="#fff6e8" stroke-width="5.6"/><path d="M11 26Q14 15 27 15V10H37V15Q50 16 53 26V33H60V41H53V48Q53 56 46 56H18Q11 56 11 48V41H4V33H11Z" fill="#c6623d"/><path d="M9 25Q15 14 32 15Q49 15 55 25V29H9Z" fill="#82b8bd"/><path d="M25 14V9H39V14Z" fill="#b3794e"/><path d="M11 32v9m42-9v9" fill="none" stroke="#482e26" stroke-width="2"/><path d="M17 35V46Q17 50 23 50M18 23L25 20" fill="none" stroke="#ffebc5" stroke-width="2.5"/></g></svg>
`,Ni=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="-15.5 -12 88 88" fill="none" stroke="#482e26" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><g transform="rotate(7 32 32)"><path d="M8 23Q8 17 15 17H22Q22 7 29 7H36Q43 7 43 17H49Q56 17 56 24V49Q56 56 49 56H15Q8 56 8 49Z" fill="#709373" stroke="#fff6e8" stroke-width="5.6"/><path d="M8 23Q8 17 15 17H22Q22 7 29 7H36Q43 7 43 17H49Q56 17 56 24V49Q56 56 49 56H15Q8 56 8 49Z" fill="#709373"/><path d="M28 17V12H37V17Z" fill="#ffebc5"/><path d="M8 23Q8 17 15 17H49Q56 17 56 24V33H8Z" fill="#82b8bd"/><path d="M25 28H39V39Q32 44 25 39Z" fill="#dfa04a"/><path d="M29 34H35" fill="none" stroke="#482e26" stroke-width="2"/><path d="M14 24H30M15 39V48" fill="none" stroke="#ffebc5" stroke-width="2.4"/></g></svg>
`,Pi=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="-15.5 -12 88 88" fill="none" stroke="#482e26" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><g><path d="M7 31C6 22 14 18 21 18C29 1 50 6 50 23C64 26 60 47 48 49C45 60 23 61 19 51C9 50 1 40 7 31Z" fill="#ffebc5" stroke="#fff6e8" stroke-width="5.6"/><path d="M7 31C6 22 14 18 21 18C29 1 50 6 50 23C64 26 60 47 48 49C45 60 23 61 19 51C9 50 1 40 7 31Z" fill="#ffebc5"/><path d="M10 28Q21 17 38 16C47 17 45 27 52 31C59 43 40 55 27 51C12 46 8 41 10 28Z" fill="#fff6e8" stroke="none"/><circle cx="33" cy="32" r="13" fill="#dfa04a"/><path d="M26 31Q29 25 34 25" fill="none" stroke="#ffebc5" stroke-width="3"/><circle cx="17" cy="34" r="1.1" fill="#b3794e" stroke="none"/><circle cx="44" cy="46" r="1.4" fill="#b3794e" stroke="none"/></g></svg>
`,Fi=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="-8 -12 88 88" fill="none" stroke="#482e26" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><g transform="rotate(20 32 32)"><path d="M29 38V8Q32 3 35 8V38L48 42L53 57H11L16 42Z" fill="#dfa04a" stroke="#fff6e8" stroke-width="5.6"/><path d="M29 38V8Q32 3 35 8V38L48 42L53 57H11L16 42Z" fill="#dfa04a"/><path d="M16 41L28 35H36L48 41V46H16Z" fill="#82b8bd"/><path d="M20 56l2-7m6 7 1-7m7 7-1-7m9 7-2-7" fill="none" stroke="#b3794e" stroke-width="2"/><path d="M32 11V31" fill="none" stroke="#ffebc5" stroke-width="1.7"/></g></svg>
`,Ii=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="-11 -12 88 88" fill="none" stroke="#482e26" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">
  <g transform="rotate(5 32 32)">
    <path d="M11 8Q31 4 53 8L47 55Q32 61 17 55Z" fill="none" stroke="#fff6e8" stroke-width="5.5"/>
    <path d="M11 8Q31 4 53 8L47 55Q32 61 17 55Z" fill="#c8e2d9"/>
    <path d="M13 25Q23 29 32 25T51 25L47 55Q32 61 17 55Z" fill="#82b8bd"/>
    <path d="M12 12Q32 16 52 12" fill="none"/>
    <path d="M43 32L41 47" fill="none" stroke="#fff6e8" stroke-width="3"/>
  </g>
</svg>
`,Li=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="-16 -12 88 88" fill="none" stroke-linecap="round" stroke-linejoin="round">
  <circle cx="32" cy="32" r="26" fill="#50677d" stroke="#fff6e8" stroke-width="5"/>
  <circle cx="32" cy="32" r="26" fill="#50677d" stroke="#283946" stroke-width="2.2"/>
  <circle cx="32" cy="32" r="20" fill="#ffebc5" stroke="#283946" stroke-width="2"/>
  <path d="M17 33Q17 22 26 19" fill="none" stroke="#82b8bd" stroke-width="4"/>
  <path d="M31 17Q44 17 47 32" fill="none" stroke="#709373" stroke-width="4"/>
  <path d="M28 36 37 22 36 39Z" fill="#c6623d" stroke="#482e26" stroke-width="2.2"/>
  <circle cx="32" cy="38" r="4" fill="#dfa04a" stroke="#482e26" stroke-width="2"/>
  <path d="M27 46h10" fill="none" stroke="#283946" stroke-width="2.3"/>
</svg>
`,Ri=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="-14 -12 88 88" fill="none" stroke-linecap="round" stroke-linejoin="round">
  <path d="M12 12Q12 6 25 6H39Q52 6 52 12V28Q62 27 59 38L55 52H51V58H45L43 52H21L19 58H13V52H9L5 38Q2 27 12 28Z" fill="#82b8bd" stroke="#fff6e8" stroke-width="4.800000000000001"/>
  <path d="M12 12Q12 6 25 6H39Q52 6 52 12V28Q62 27 59 38L55 52H51V58H45L43 52H21L19 58H13V52H9L5 38Q2 27 12 28Z" fill="#82b8bd" stroke="#283946" stroke-width="2.2"/>
  <path d="M12 28Q19 28 18 37V43H46V37Q45 28 52 28" fill="#bfe0df" stroke="#283946" stroke-width="2.2"/>
  <path d="M18 44Q14 35 23 35H41Q50 35 46 44Z" fill="#f9cc79" stroke="#482e26" stroke-width="2.2"/>
  <path d="M12 52h40M23 17l2 2m14-2-2 2" fill="none" stroke="#283946" stroke-width="2.4"/>
</svg>
`,zi=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="-16 -12 88 88" fill="none" stroke-linecap="round" stroke-linejoin="round">
  <g transform="rotate(8 32 32)">
  <path d="M8 21Q2 6 16 13Q30 9 48 13Q62 5 56 21Q60 31 56 43Q62 59 48 51Q31 54 16 51Q2 59 8 43Q4 32 8 21Z" fill="#b6cf97" stroke="#fff6e8" stroke-width="4.800000000000001"/>
  <path d="M8 21Q2 6 16 13Q30 9 48 13Q62 5 56 21Q60 31 56 43Q62 59 48 51Q31 54 16 51Q2 59 8 43Q4 32 8 21Z" fill="#b6cf97" stroke="#482e26" stroke-width="2.2"/>
  <path d="M10 35Q27 54 53 32V45Q30 51 12 46Z" fill="#709373" stroke="none" stroke-width="2.2"/>
  <path d="M11 17l5 4M52 17l-5 4M12 47l5-4M52 48l-4-4" fill="none" stroke="#482e26" stroke-width="1.65"/>
  <circle cx="32" cy="32" r="4" fill="#f9cc79" stroke="#482e26" stroke-width="2"/>
  </g>
</svg>
`,Bi=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="-11 -12 88 88" fill="none" stroke-linecap="round" stroke-linejoin="round">
  <path d="M15 30C0-2 64-2 49 30H40C53 7 11 7 24 30Z" fill="#82b8bd" stroke="#fff6e8" stroke-width="4.800000000000001"/>
  <path d="M15 30C0-2 64-2 49 30H40C53 7 11 7 24 30Z" fill="#82b8bd" stroke="#283946" stroke-width="2.2"/>
  <path d="M18 57Q2 43 15 28Q32 17 49 28Q62 43 46 57Z" fill="#50677d" stroke="#fff6e8" stroke-width="4.800000000000001"/>
  <path d="M18 57Q2 43 15 28Q32 17 49 28Q62 43 46 57Z" fill="#50677d" stroke="#283946" stroke-width="2.2"/>
  <circle cx="32" cy="40" r="9" fill="#dfa04a" stroke="#283946" stroke-width="2"/>
  <path d="M16 39Q16 32 23 30" fill="none" stroke="#bfe0df" stroke-width="2.6"/>
</svg>
`,Vi=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="-14 -12 88 88" fill="none" stroke-linecap="round" stroke-linejoin="round">
  <g transform="rotate(6 32 32)">
  <path d="M12 9H52Q55 9 55 13V54Q55 58 50 58H14Q9 58 9 54V13Q9 9 12 9Z" fill="#b47746" stroke="#fff6e8" stroke-width="4.800000000000001"/>
  <path d="M12 9H52Q55 9 55 13V54Q55 58 50 58H14Q9 58 9 54V13Q9 9 12 9Z" fill="#b47746" stroke="#482e26" stroke-width="2.2"/>
  <path d="M14 14H50V52H14Z" fill="#ffebc5" stroke="#482e26" stroke-width="2.2"/>
  <path d="M22 9H27Q32-1 37 9H42V17H22Z" fill="#82b8bd" stroke="#283946" stroke-width="2.2"/>
  <path d="M19 27l4 4 6-8m-10 18 4 4 6-8" fill="none" stroke="#709373" stroke-width="3.3"/>
  <path d="M34 28h10M34 41h10" fill="none" stroke="#b47746" stroke-width="2.4"/>
  </g>
</svg>
`,Hi=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="-17.5 -12 88 88" fill="none" stroke-linecap="round" stroke-linejoin="round">
  <g transform="rotate(12 32 32)">
  <path d="M5 19Q8 14 12 16Q20 23 28 12L43 28Q64 30 59 46Q31 54 5 48Z" fill="#709373" stroke="#fff6e8" stroke-width="4.800000000000001"/>
  <path d="M5 19Q8 14 12 16Q20 23 28 12L43 28Q64 30 59 46Q31 54 5 48Z" fill="#709373" stroke="#482e26" stroke-width="2.2"/>
  <path d="M5 40Q31 46 59 38V46Q31 54 5 48Z" fill="#ffebc5" stroke="#482e26" stroke-width="2.2"/>
  <path d="M12 25 23 31 34 23 39 28 24 39 12 33Z" fill="#f9cc79" stroke="#482e26" stroke-width="1.6"/>
  <path d="M27 20l5-3m1 9 5-4m1 8 4-3" fill="none" stroke="#fff6e8" stroke-width="2.7"/>
  </g>
</svg>
`,Ui=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="-13.5 -12 88 88" fill="none" stroke="#482e26" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><g transform="rotate(-21 32 32)"><path d="M27 40C8 36 9 7 31 5C55 4 58 34 37 40L38 54Q38 59 32 59Q26 59 26 54Z" fill="#aa7988" stroke="#fff6e8" stroke-width="5.6"/><path d="M27 40C8 36 9 7 31 5C55 4 58 34 37 40L38 54Q38 59 32 59Q26 59 26 54Z" fill="#aa7988"/><circle cx="32" cy="23" r="14" fill="#c8e2d9"/><path d="M24 24L33 13M28 30L39 17" fill="none" stroke="#fff6e8" stroke-width="2.8"/><path d="M28 44H36" fill="none" stroke="#482e26" stroke-width="2"/><circle cx="32" cy="53" r="2" fill="#ffebc5" stroke="none"/></g></svg>
`,Wi=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="-4 -12 88 88" fill="none" stroke="#482e26" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><g transform="rotate(24 32 32)"><path d="M28 37Q14 31 16 17Q18 4 32 4Q48 4 48 21Q48 32 37 37L38 53Q38 59 32 59Q26 59 26 53Z" fill="#b3794e" stroke="#fff6e8" stroke-width="5.6"/><path d="M28 37Q14 31 16 17Q18 4 32 4Q48 4 48 21Q48 32 37 37L38 53Q38 59 32 59Q26 59 26 53Z" fill="#b3794e"/><path d="M20 20Q20 9 32 9Q44 9 44 20Q44 33 32 33Q20 33 20 20Z" fill="#ffebc5"/><circle cx="26" cy="14" r="1.8" fill="#754755" stroke="none"/><circle cx="32" cy="14" r="1.8" fill="#754755" stroke="none"/><circle cx="38" cy="14" r="1.8" fill="#754755" stroke="none"/><circle cx="26" cy="21" r="1.8" fill="#754755" stroke="none"/><circle cx="32" cy="21" r="1.8" fill="#754755" stroke="none"/><circle cx="38" cy="21" r="1.8" fill="#754755" stroke="none"/><circle cx="26" cy="28" r="1.8" fill="#754755" stroke="none"/><circle cx="32" cy="28" r="1.8" fill="#754755" stroke="none"/><circle cx="38" cy="28" r="1.8" fill="#754755" stroke="none"/><path d="M31 40v9" fill="none" stroke="#ffebc5" stroke-width="2"/><circle cx="32" cy="54" r="1.9" fill="#482e26" stroke="none"/></g></svg>
`,Gi=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="-9 -12 88 88" fill="none" stroke="#283946" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><g transform="rotate(14 32 32)"><path d="M9 49Q9 37 26 41L18 6Q25 6 33 28Q40 6 49 6L38 41Q54 37 54 50Q47 64 36 53L32 44L28 54Q19 64 9 49Z" fill="none" stroke="#fff6e8" stroke-width="5"/><path d="M24 44L41 10L49 6Q44 32 28 46Z" fill="#c8e2d9"/><path d="M41 43L25 12L17 6Q18 29 36 45Z" fill="#82b8bd"/><circle cx="21" cy="48" r="10" fill="#c6623d"/><circle cx="21" cy="48" r="5" fill="#ffebc5"/><circle cx="45" cy="48" r="10" fill="#c6623d"/><circle cx="45" cy="48" r="5" fill="#ffebc5"/><circle cx="33" cy="34" r="3" fill="#dfa04a"/></g></svg>
`,Ki=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="-8.5 -12 88 88" fill="none" stroke="#283946" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><g transform="rotate(7 32 32)"><path d="M16 55V31Q16 24 26 22V15H29V11H19Q15 11 15 13L10 11Q10 6 16 6H39V11H35V15H39V22Q48 24 48 30V55Q48 59 32 59Q16 59 16 55Z" fill="#82b8bd" stroke="#fff6e8" stroke-width="5.6"/><path d="M16 55V31Q16 24 26 22V15H29V11H19Q15 11 15 13L10 11Q10 6 16 6H39V11H35V15H39V22Q48 24 48 30V55Q48 59 32 59Q16 59 16 55Z" fill="#82b8bd"/><path d="M26 15H39V22H26Z" fill="#dfa04a"/><path d="M16 33Q32 36 48 33V51Q32 55 16 51Z" fill="#ffebc5"/><path d="M32 37Q23 46 32 49Q41 47 32 37Z" fill="#50677d"/><path d="M22 31L24 27" fill="none" stroke="#fff6e8" stroke-width="2.2"/></g></svg>
`,qi=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="-6 -12 88 88" fill="none" stroke="#482e26" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><g transform="rotate(8 32 32)"><path d="M24 28L23 7Q32 5 41 7L40 28Q51 30 51 36V53Q51 59 45 59H19Q13 59 13 53V36Q13 31 24 28Z" fill="#aa7988" stroke="#fff6e8" stroke-width="5.6"/><path d="M24 28L23 7Q32 5 41 7L40 28Q51 30 51 36V53Q51 59 45 59H19Q13 59 13 53V36Q13 31 24 28Z" fill="#aa7988"/><path d="M24 28L23 7Q32 5 41 7L40 28Z" fill="#754755"/><path d="M18 37Q34 34 46 37V53H18Z" fill="#c6623d"/><path d="M29 11v13M22 41v7" fill="none" stroke="#ffebc5" stroke-width="2.4"/><path d="M19 56h24" fill="none" stroke="#ffebc5" stroke-width="1.5"/></g></svg>
`,Ji=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="-12.5 -12 88 88" fill="none" stroke="#482e26" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><g transform="rotate(-5 32 32)"><path d="M7 49Q7 42 13 40Q8 31 15 26Q10 19 17 14Q20 12 48 13Q55 13 54 20Q54 24 51 26Q60 31 52 41Q61 44 57 53Q55 57 45 57H15Q7 57 7 49Z" fill="#82b8bd" stroke="#fff6e8" stroke-width="5.6"/><path d="M7 49Q7 42 13 40Q8 31 15 26Q10 19 17 14Q20 12 48 13Q55 13 54 20Q54 24 51 26Q60 31 52 41Q61 44 57 53Q55 57 45 57H15Q7 57 7 49Z" fill="#82b8bd"/><path d="M15 26Q12 24 12 20Q12 13 19 13H47Q54 13 54 20Q54 26 48 26Z" fill="#aa7988"/><path d="M16 26H49Q57 26 56 34Q56 41 48 41H16Q10 41 10 34Q10 28 16 26Z" fill="#ffebc5"/><path d="M17 20H39M27 33H49M13 49H39" fill="none" stroke="#b3794e" stroke-width="2"/><path d="M22 13Q21 5 31 5L36 13Z" fill="#709373"/><path d="M46 46v7M50 46v7" fill="none" stroke="#c8e2d9" stroke-width="2"/></g></svg>
`,Yi=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="-11 -12 88 88" fill="none" stroke="#482e26" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><g transform="rotate(5 32 32)"><path d="M12 32L19 24L14 17L41 6L49 22L54 33L52 50Q51 57 32 57Q13 57 12 50L10 35Z" fill="#709373" stroke="#fff6e8" stroke-width="5.6"/><path d="M12 32L19 24L14 17L41 6L49 22L54 33L52 50Q51 57 32 57Q13 57 12 50L10 35Z" fill="#709373"/><path d="M10 34Q13 26 33 26Q51 26 54 34Q54 42 32 42Q10 42 10 34Z" fill="#ffebc5"/><path d="M18 34Q15 29 24 26Q33 24 33 18Q38 25 43 27Q50 34 43 36Z" fill="#fff6e8"/><path d="M10 17L43 5L47 14L14 26Z" fill="#dfa04a"/><path d="M17 19L37 12M18 43V49" fill="none" stroke="#ffebc5" stroke-width="2.3"/></g></svg>
`,Xi=Object.assign({"../../assets/habits/alcohol.alone.svg":en,"../../assets/habits/alcohol.binge.svg":tn,"../../assets/habits/alcohol.drinking-to-sleep.svg":nn,"../../assets/habits/alcohol.social-pressure.svg":rn,"../../assets/habits/alcohol.stress.svg":an,"../../assets/habits/alcohol.weeknight.svg":on,"../../assets/habits/bfrb.hair.svg":sn,"../../assets/habits/bfrb.mirror-checking.svg":cn,"../../assets/habits/bfrb.nails.svg":ln,"../../assets/habits/bfrb.scrolling.svg":un,"../../assets/habits/bfrb.skin.svg":dn,"../../assets/habits/bfrb.stress.svg":fn,"../../assets/habits/custom.manual.svg":pn,"../../assets/habits/fingernails.svg":mn,"../../assets/habits/focus.avoiding-deep-work.svg":hn,"../../assets/habits/focus.delaying.svg":gn,"../../assets/habits/focus.email-refresh.svg":_n,"../../assets/habits/focus.late-start.svg":vn,"../../assets/habits/focus.overplanning.svg":yn,"../../assets/habits/focus.perfectionism.svg":bn,"../../assets/habits/focus.task-switching.svg":xn,"../../assets/habits/food.afternoon-caffeine.svg":Sn,"../../assets/habits/food.binge.svg":Cn,"../../assets/habits/food.boredom-eating.svg":wn,"../../assets/habits/food.late-night-sugar.svg":Tn,"../../assets/habits/food.skipping-meals.svg":En,"../../assets/habits/food.stress-snacking.svg":Dn,"../../assets/habits/food.sugary-drinks.svg":On,"../../assets/habits/gambling.casino.svg":kn,"../../assets/habits/gambling.chasing.svg":An,"../../assets/habits/gambling.crypto.svg":jn,"../../assets/habits/gambling.lottery.svg":Mn,"../../assets/habits/gambling.odds-checking.svg":Nn,"../../assets/habits/gambling.sports.svg":Pn,"../../assets/habits/good.custom.manual.svg":Fn,"../../assets/habits/icons/activity.svg":In,"../../assets/habits/icons/apple.svg":Ln,"../../assets/habits/icons/badge-dollar-sign.svg":Rn,"../../assets/habits/icons/ban.svg":zn,"../../assets/habits/icons/banknote.svg":Bn,"../../assets/habits/icons/battery-charging.svg":Vn,"../../assets/habits/icons/bed.svg":Hn,"../../assets/habits/icons/beef.svg":Un,"../../assets/habits/icons/bike.svg":Wn,"../../assets/habits/icons/book-marked.svg":Gn,"../../assets/habits/icons/brain.svg":Kn,"../../assets/habits/icons/cake-slice.svg":qn,"../../assets/habits/icons/calendar-check.svg":Jn,"../../assets/habits/icons/calendar-days.svg":Yn,"../../assets/habits/icons/camera.svg":Xn,"../../assets/habits/icons/carrot.svg":Zn,"../../assets/habits/icons/check-circle.svg":Qn,"../../assets/habits/icons/cherry.svg":$n,"../../assets/habits/icons/cigarette.svg":er,"../../assets/habits/icons/circle-dashed.svg":tr,"../../assets/habits/icons/circle-dollar-sign.svg":nr,"../../assets/habits/icons/clock.svg":rr,"../../assets/habits/icons/cloud.svg":ir,"../../assets/habits/icons/credit-card.svg":ar,"../../assets/habits/icons/crosshair.svg":or,"../../assets/habits/icons/dices.svg":sr,"../../assets/habits/icons/drumstick.svg":cr,"../../assets/habits/icons/ear.svg":lr,"../../assets/habits/icons/eye-off.svg":ur,"../../assets/habits/icons/eye.svg":dr,"../../assets/habits/icons/flame.svg":fr,"../../assets/habits/icons/flower-2.svg":pr,"../../assets/habits/icons/footprints.svg":mr,"../../assets/habits/icons/gamepad-2.svg":hr,"../../assets/habits/icons/gem.svg":gr,"../../assets/habits/icons/gift.svg":_r,"../../assets/habits/icons/hand-heart.svg":vr,"../../assets/habits/icons/hand-metal.svg":yr,"../../assets/habits/icons/hand.svg":br,"../../assets/habits/icons/heart-handshake.svg":xr,"../../assets/habits/icons/heart-pulse.svg":Sr,"../../assets/habits/icons/heart.svg":Cr,"../../assets/habits/icons/key-round.svg":wr,"../../assets/habits/icons/laptop.svg":Tr,"../../assets/habits/icons/lightbulb.svg":Er,"../../assets/habits/icons/list-checks.svg":Dr,"../../assets/habits/icons/lock.svg":Or,"../../assets/habits/icons/map-pin.svg":kr,"../../assets/habits/icons/megaphone.svg":Ar,"../../assets/habits/icons/milk.svg":jr,"../../assets/habits/icons/monitor.svg":Mr,"../../assets/habits/icons/music.svg":Nr,"../../assets/habits/icons/newspaper.svg":Pr,"../../assets/habits/icons/palette.svg":Fr,"../../assets/habits/icons/party-popper.svg":Ir,"../../assets/habits/icons/pill.svg":Lr,"../../assets/habits/icons/pizza.svg":Rr,"../../assets/habits/icons/plane.svg":zr,"../../assets/habits/icons/refresh-cw.svg":Br,"../../assets/habits/icons/repeat-2.svg":Vr,"../../assets/habits/icons/rocket.svg":Hr,"../../assets/habits/icons/route.svg":Ur,"../../assets/habits/icons/salad.svg":Wr,"../../assets/habits/icons/scale.svg":Gr,"../../assets/habits/icons/shopping-bag.svg":Kr,"../../assets/habits/icons/shower-head.svg":qr,"../../assets/habits/icons/smartphone.svg":Jr,"../../assets/habits/icons/smile.svg":Yr,"../../assets/habits/icons/sparkles.svg":Xr,"../../assets/habits/icons/sunrise.svg":Zr,"../../assets/habits/icons/target.svg":Qr,"../../assets/habits/icons/trees.svg":$r,"../../assets/habits/icons/trending-up.svg":ei,"../../assets/habits/icons/trophy.svg":ti,"../../assets/habits/icons/users.svg":ni,"../../assets/habits/icons/utensils-crossed.svg":ri,"../../assets/habits/icons/utensils.svg":ii,"../../assets/habits/icons/vegan.svg":ai,"../../assets/habits/icons/watch.svg":oi,"../../assets/habits/icons/wheat.svg":si,"../../assets/habits/icons/wifi-off.svg":ci,"../../assets/habits/icons/wine.svg":li,"../../assets/habits/icons/zap.svg":ui,"../../assets/habits/injury-care.back-movement-breaks.svg":di,"../../assets/habits/injury-care.balance-practice.svg":fi,"../../assets/habits/injury-care.gentle-mobility.svg":pi,"../../assets/habits/injury-care.knee-strength.svg":mi,"../../assets/habits/injury-care.pacing-plan.svg":hi,"../../assets/habits/injury-care.recovery-check-in.svg":gi,"../../assets/habits/learning.course-lesson.svg":_i,"../../assets/habits/learning.deep-reading.svg":vi,"../../assets/habits/learning.language.svg":yi,"../../assets/habits/learning.reading.svg":bi,"../../assets/habits/learning.skill-practice.svg":xi,"../../assets/habits/mindfulness.breathing-break.svg":Si,"../../assets/habits/mindfulness.gratitude.svg":Ci,"../../assets/habits/mindfulness.journaling.svg":wi,"../../assets/habits/mindfulness.meditation.svg":Ti,"../../assets/habits/mindfulness.name-the-feeling.svg":Ei,"../../assets/habits/movement.daily-walk.svg":Di,"../../assets/habits/movement.micro-workout.svg":Oi,"../../assets/habits/movement.mobility.svg":ki,"../../assets/habits/movement.morning-stretch.svg":Ai,"../../assets/habits/movement.strength-training.svg":ji,"../../assets/habits/nourishment.meal-prep.svg":Mi,"../../assets/habits/nourishment.pack-lunch.svg":Ni,"../../assets/habits/nourishment.protein-breakfast.svg":Pi,"../../assets/habits/nourishment.tidy-reset.svg":Fi,"../../assets/habits/nourishment.water.svg":Ii,"../../assets/habits/pain.boom-bust-activity.svg":Li,"../../assets/habits/pain.long-static-sitting.svg":Ri,"../../assets/habits/pain.pushing-through-pain.svg":zi,"../../assets/habits/pain.rushing-lifts.svg":Bi,"../../assets/habits/pain.skipping-rehab.svg":Vi,"../../assets/habits/pain.skipping-warmups.svg":Hi,"../../assets/habits/personal-care.grooming-reset.svg":Ui,"../../assets/habits/personal-care.hair-growth.svg":Wi,"../../assets/habits/personal-care.hair-trim.svg":Gi,"../../assets/habits/personal-care.hair-wash.svg":Ki,"../../assets/habits/personal-care.nail-growth.svg":qi,"../../assets/habits/personal-care.self-care-routine.svg":Ji,"../../assets/habits/personal-care.skincare.svg":Yi,"../../assets/habits/phone-clock.svg":`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64">
  <path d="M15.1 2.6 C12 3.6 10.5 5.7 9.8 9.8 C8.9 15 5.4 37.6 4.4 44.7 C3.4 51.6 4.5 54.3 8.8 55.8 C9.8 56.1 29.2 58.6 30.9 58.6 C31.1 58.6 32.1 59 32.9 59.6 C44.5 66.5 59.8 57.8 60.2 44.1 C60.4 37.3 57.4 31.4 52.1 28 L50.6 27 51.2 26.7 C53.2 25.7 53.8 22.7 52.4 21.1 C51.4 20 50.8 19.8 46.9 19.3 C45 19 43.3 18.8 43.3 18.7 C43.2 18.7 43.4 17.3 43.6 15.8 C44.3 11 43.8 8.6 41.8 6.7 C40 5.1 40.3 5.2 28 3.5 C17.7 2.1 16.6 2 15.1 2.6 M47.7 13 C45.5 14.3 46.8 16.8 49.6 16.8 C51.8 16.8 53.7 18.2 54.2 20 C54.9 22.5 58.3 22.3 58.3 19.8 C58.2 18 56.3 15.1 54.4 13.9 C52.4 12.6 49 12.2 47.7 13" fill="#fff6e8" fill-rule="evenodd"/>
  <path d="M15.2 3.1 C12 4.3 11 5.9 10 12.3 C9.2 17.2 5.8 39.4 4.9 45.3 C3.8 52.5 5.6 55 12.2 55.9 C17.3 56.5 30.3 58 30.9 58 C31.3 58 31.9 58.3 32.6 58.7 C40.5 64 52.1 61.1 57.2 52.6 C62.4 44 59.1 32.2 50.5 27.7 C49 27 48.3 26.4 49.2 26.6 C51 27 52.9 24.7 52.5 22.7 C52.2 20.8 51.2 20.4 46.3 19.8 L42.5 19.3 43 16.3 C43.9 10.3 43 7.6 39.7 6 C38.7 5.6 39.1 5.6 28 4.1 C18.3 2.8 16.5 2.6 15.2 3.1 M21 13.8 C18.5 14.6 17.5 16.1 16.8 20.4 C16.4 23.1 16.5 23.7 17.3 24 C18.6 24.7 19.1 24 19.6 20.7 C20.1 17.2 20.7 16.4 22.7 16.4 C24.1 16.4 24.7 14.9 23.7 14 C23.1 13.6 22 13.5 21 13.8 M39.6 32.1 C31.5 34.1 27.9 43.6 32.7 50.3 C38.5 58.4 50.4 56.3 53.4 46.5 C55.9 38.1 48.1 29.9 39.6 32.1 M35 37.2 C34.6 37.5 34.5 37.8 34.6 38.4 C34.6 38.6 35.9 39.8 37.4 41.1 C39.2 42.6 40.2 43.6 40.2 43.8 C40.2 44.4 41.2 45.4 42 45.5 C42.9 45.6 43.9 45 44.3 44.2 C44.5 43.7 45.2 43.2 47.8 41.7 C49.6 40.7 51.1 39.7 51.2 39.6 C51.7 38.8 51.1 37.8 50.2 37.8 C50 37.8 48.4 38.6 46.7 39.7 C44.6 41 43.6 41.5 43.4 41.4 C43.2 41.3 42.7 41.2 42.2 41.2 C41.4 41.2 41.2 41.1 39.2 39.3 C36.1 36.6 35.8 36.5 35 37.2 M15.4 43.7 C14.9 44.1 14.8 45.2 15.4 45.7 C15.7 46 24.3 47.1 24.6 46.9 C24.6 46.8 24.6 46.2 24.5 45.6 L24.3 44.3 20.4 43.9 C15.6 43.3 16 43.3 15.4 43.7" fill="#482e26" fill-rule="evenodd"/>
  <path d="M15.8 4.9 C13.3 5.8 12.8 6.8 11.8 12.6 C11.1 17.1 8.2 35.2 7 43.5 C6 50.4 6.3 51.9 9.1 53.4 C9.8 53.7 27.5 56 29.3 56 C29.5 56 29.2 55.5 28.7 54.9 C28.2 54.3 27.5 53.3 27.2 52.7 C26.7 51.8 26.4 51.6 25.9 51.5 C25.6 51.4 22.3 51 18.6 50.6 C11.2 49.7 10.9 49.6 9.7 48.1 C8.7 46.8 8.7 46.4 11.2 30 C14.2 10 13.9 11.6 15.1 10.3 C16.7 8.8 16.7 8.7 26.3 10 C37.2 11.5 36.7 11.3 37.8 12.5 C39.2 14.1 39.3 14.9 38.2 21.6 C37.8 24.3 37.5 26.5 37.5 26.6 C37.6 26.7 38.9 26.4 39.2 26.2 C39.5 26 39.8 24.1 39.6 23.8 C39.2 23.2 39.4 21.7 40 20.8 C41.1 19 41.9 11.6 41.1 10 C40.1 8 39.2 7.6 34.7 6.9 C18.3 4.6 17 4.4 15.8 4.9" fill="#60758e" fill-rule="evenodd"/>
  <path d="M17 11.2 C16 11.7 15.7 12.4 15.2 15.3 C13.9 24 11 43.7 10.9 45 C10.7 46.7 11.1 47.5 12.3 48 C13 48.2 25.2 49.7 25.3 49.5 C25.4 49.5 25.3 49 25.1 48.5 C24.9 48 24.8 47.3 24.8 47 C24.8 46.7 24.7 46.6 24.6 46.7 C24.4 47.1 15.8 46.1 15.4 45.7 C14.8 45.2 14.9 44.1 15.5 43.7 C15.9 43.4 16.3 43.4 20.1 43.9 L24.3 44.3 24.4 42.7 C24.9 36.5 29.1 30.4 34.8 27.7 L35.5 27.4 36.4 21.8 C37.3 15.6 37.4 14.7 36.5 13.8 C35.8 13.1 36.4 13.2 26.7 11.9 C17.1 10.6 17.9 10.7 17 11.2 M21 13.8 C18.5 14.6 17.5 16.1 16.8 20.4 C16.4 23.1 16.5 23.7 17.3 24 C18.6 24.7 19.1 24 19.6 20.7 C20.1 17.2 20.7 16.4 22.7 16.4 C24.1 16.4 24.7 14.9 23.7 14 C23.1 13.6 22 13.5 21 13.8" fill="#88c9bf" fill-rule="evenodd"/>
  <path d="M41.7 21.7 C40.8 22.6 41.5 24 42.7 24 C44 24 44.2 24.2 44.2 25.1 L44.2 25.9 45.6 26.1 C47 26.4 47.2 26.3 47.2 25.5 C47.2 24.8 47.6 24.6 48.8 24.7 C50.1 24.9 50.8 24.4 50.8 23.4 C50.8 22.3 50.2 22.1 46.3 21.6 C41.9 21.1 42.3 21.1 41.7 21.7 M40.1 27.9 C33.4 29.2 28.2 34 26.6 40.3 C24.2 50 33 60.6 42.9 59.7 C54.5 58.7 61.3 46.9 56.3 36.3 C53.4 30.1 46.7 26.6 40.1 27.9 M39.5 30.5 C32.1 32.1 27 40.7 29.4 47.4 C32.9 57.4 44 60.2 51.3 52.9 C60.9 43.3 52.6 27.6 39.5 30.5" fill="#f9b547" fill-rule="evenodd"/>
  <path d="M47.9 13.6 C46.5 14.7 47.5 16.2 49.7 16.2 C51.1 16.2 52.2 16.6 53.1 17.3 C53.8 17.9 54.8 19.4 54.8 19.8 C54.8 20.4 55.7 21.2 56.3 21.2 C58.9 21.2 57.4 16.5 54.1 14.4 C52.1 13.2 49 12.8 47.9 13.6" fill="#fa8067" fill-rule="evenodd"/>
</svg>
`,"../../assets/habits/phone.after-hours-email.svg":`<svg xmlns="http://www.w3.org/2000/svg" viewBox="-18 -12 88 88" stroke="#482e26" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><g transform="rotate(4 32 32)"><path d="M6 22L29 6Q32 4 36 7L58 23V50Q58 56 52 56H12Q5 56 5 50Z" fill="none" stroke="#fff6e8" stroke-width="5.5"/><path d="M6 22L29 6Q32 4 36 7L58 23V50Q58 56 52 56H12Q5 56 5 50Z" fill="#ffebc5"/><path d="M6 22L29 6Q32 4 36 7L58 23L32 44Z" fill="#50677d"/><path d="M12 17H52V28L32 42L12 27Z" fill="#fff6e8"/><path d="M20 23h15m-15 5h9" fill="none" stroke="#50677d" stroke-width="2.2"/><path d="M7 53l17-17m16 0 16 17" fill="none" stroke="#482e26" stroke-width="2.2"/><circle cx="33" cy="38" r="10" fill="#aa7988"/><path d="M33 31C24 34 28 49 39 40Q30 39 33 31Z" fill="#ffdc87" stroke="none"/></g></svg>
`,"../../assets/habits/phone.doomscrolling.svg":`<svg xmlns="http://www.w3.org/2000/svg" viewBox="-11.5 -14 92 92" fill="none" stroke="#482e26" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">
  <g transform="rotate(8 32 32)">
    <path d="M19 5H45Q51 5 51 12V52Q51 59 45 59H19Q13 59 13 52V12Q13 5 19 5Z" fill="none" stroke="#fff6e8" stroke-width="5.5"/>
    <path d="M19 5H45Q51 5 51 12V52Q51 59 45 59H19Q13 59 13 52V12Q13 5 19 5Z" fill="#50677d"/>
    <path d="M18 13H46V49H18Z" fill="#c8e2d9"/>
    <path d="M28 9h8M28 54h8" fill="none" stroke="#ffebc5" stroke-width="2.6"/>
    <path d="M23 18H41V26H23Z" fill="#c6623d"/>
    <path d="M23 32H41M23 38H35" fill="none" stroke="#436c73" stroke-width="3"/>
    <circle cx="46" cy="45" r="11" fill="#f9cc79" stroke="#fff6e8" stroke-width="5.5"/>
    <circle cx="46" cy="45" r="11" fill="#f9cc79"/>
    <path d="M46 40V50M41 45L46 50L51 45" fill="none" stroke-width="2.8"/>
  </g>
</svg>
`,"../../assets/habits/phone.in-bed.svg":`<svg xmlns="http://www.w3.org/2000/svg" viewBox="-10 -12 88 88" stroke="#482e26" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><g transform="rotate(9 32 32)"><path d="M19 5H44Q51 5 51 13L50 51Q50 58 44 58H20Q13 58 13 52V13Q13 5 19 5Z" fill="none" stroke="#fff6e8" stroke-width="5.5"/><path d="M19 5H44Q51 5 51 13L50 51Q50 58 44 58H20Q13 58 13 52V13Q13 5 19 5Z" fill="#50677d"/><path d="M18 14H46L45 47H18Z" fill="#334257"/><path d="M33 20C19 22 20 41 34 40Q41 38 41 33Q26 35 33 20Z" fill="#ffdc87"/><path d="M28 10h8m-7 43h6" fill="none" stroke="#ffebc5" stroke-width="2.5"/></g></svg>
`,"../../assets/habits/phone.morning.svg":`<svg xmlns="http://www.w3.org/2000/svg" viewBox="-12.5 -12 88 88" stroke="#482e26" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><g transform="rotate(4 32 32)"><path d="M21 21H44Q50 21 50 28V52Q50 58 44 58H20Q13 58 13 52V29Q13 21 21 21Z" fill="none" stroke="#fff6e8" stroke-width="5.5"/><path d="M21 21H44Q50 21 50 28V52Q50 58 44 58H20Q13 58 13 52V29Q13 21 21 21Z" fill="#82b8bd"/><circle cx="32" cy="23" r="12" fill="#dfa04a"/><path d="M32 4v3M16 10l3 3m26 0 3-3M10 23h4m36 0h4" fill="none" stroke="#482e26" stroke-width="3"/><path d="M13 28H50V52Q50 58 44 58H20Q13 58 13 52Z" fill="#82b8bd"/><path d="M19 34H45V48H19Z" fill="#ffebc5"/><path d="M20 43q7-6 13-1t11-3v8H20Z" fill="#709373" stroke="none"/><path d="M28 53h7" fill="none" stroke="#482e26" stroke-width="3"/></g></svg>
`,"../../assets/habits/phone.notification-checking.svg":`<svg xmlns="http://www.w3.org/2000/svg" viewBox="-9 -12 88 88" stroke="#482e26" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><g transform="rotate(9 32 32)"><path d="M27 13Q26 5 32 5Q38 5 37 13Q48 17 49 34Q50 40 56 44Q58 50 40 50Q38 58 32 58Q27 58 24 50Q4 50 9 44Q15 38 15 31Q15 16 27 13Z" fill="none" stroke="#fff6e8" stroke-width="5.5"/><path d="M27 13Q26 5 32 5Q38 5 37 13Q48 17 49 34Q50 40 56 44Q58 50 40 50Q38 58 32 58Q27 58 24 50Q4 50 9 44Q15 38 15 31Q15 16 27 13Z" fill="#dfa04a"/><path d="M38 17q12 18-2 31l19-2Q49 41 47 30Z" fill="#c27c35" stroke="none"/><path d="M27 13h10M14 39q19 4 36 0M24 50h16" fill="none" stroke="#482e26" stroke-width="2.2"/><path d="M21 30q0-9 8-11m-8 15v1" fill="none" stroke="#ffebc5" stroke-width="3"/><circle cx="48" cy="17" r="9" fill="#c6623d"/><path d="M45 15l2-1" fill="none" stroke="#fff6e8" stroke-width="2.2"/></g></svg>
`,"../../assets/habits/phone.short-video.svg":`<svg xmlns="http://www.w3.org/2000/svg" viewBox="-20 -12 88 88" stroke="#482e26" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><g transform="rotate(-3 32 32)"><path d="M7 25L5 15L53 5L56 15L9 25L56 24L57 50Q57 56 50 56H14Q7 56 7 50Z" fill="none" stroke="#fff6e8" stroke-width="5.5"/><path d="M7 25L5 15L53 5L56 15L9 25L56 24L57 50Q57 56 50 56H14Q7 56 7 50Z" fill="#50677d"/><path d="M7 25L5 15L53 5L56 15Z" fill="#ffebc5"/><path d="M15 13l7-1 7 8-8 2Zm17-3 7-2 6 9-7 1Z" fill="#50677d"/><path d="M8 25l48-1v9H8Z" fill="#ffebc5"/><path d="M16 25h8l-6 8h-8Zm17 0h8l-6 8h-8Zm16 0h7l-6 8h-7Z" fill="#50677d"/><path d="M27 37l13 7-13 7Z" fill="#ffdc87"/></g></svg>
`,"../../assets/habits/phone.social-checking.svg":`<svg xmlns="http://www.w3.org/2000/svg" viewBox="-20 -12 88 88" stroke="#482e26" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><g transform="rotate(-5 32 32)"><path d="M16 10Q28 8 47 10Q59 11 59 23L58 35Q59 47 47 47H34L18 57L20 47Q5 47 5 35V22Q5 10 16 10Z" fill="none" stroke="#fff6e8" stroke-width="5.5"/><path d="M16 10Q28 8 47 10Q59 11 59 23L58 35Q59 47 47 47H34L18 57L20 47Q5 47 5 35V22Q5 10 16 10Z" fill="#82b8bd"/><path d="M32 40C12 28 23 12 32 22C42 11 54 28 32 40Z" fill="#c6623d"/><path d="M11 25q-2-9 10-10M25 25l2-2" fill="none" stroke="#fff6e8" stroke-width="2.5"/></g></svg>
`,"../../assets/habits/porn.boredom.svg":`<svg xmlns="http://www.w3.org/2000/svg" viewBox="-15.5 -12 88 88" stroke="#482e26" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><g transform="rotate(-10 32 32)"><path d="M11 18H26C15 0 49 0 38 18H50V31C64 20 64 54 50 43V56H11V43C26 53 26 21 11 31Z" fill="none" stroke="#fff6e8" stroke-width="5.5"/><path d="M11 18H26C15 0 49 0 38 18H50V31C64 20 64 54 50 43V56H11V43C26 53 26 21 11 31Z" fill="#709373"/><path d="M12 53h35V43q-7 9-35 6Z" fill="#53795f" stroke="none"/><path d="M16 23h18m-5-12q3-4 7 0M16 46v3" fill="none" stroke="#ffebc5" stroke-width="2.6"/><circle cx="34" cy="37" r="8" fill="#dfa04a"/><path d="M32 34l-2 2" fill="none" stroke="#fff6e8" stroke-width="2.6"/></g></svg>
`,"../../assets/habits/porn.compulsive-browsing.svg":`<svg xmlns="http://www.w3.org/2000/svg" viewBox="-20.5 -12 88 88" stroke="#482e26" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><g transform="rotate(-5 32 32)"><path d="M12 9H51Q59 9 59 16V49Q59 55 52 55H12Q5 55 5 48V16Q5 9 12 9Z" fill="none" stroke="#fff6e8" stroke-width="5.5"/><path d="M12 9H51Q59 9 59 16V49Q59 55 52 55H12Q5 55 5 48V16Q5 9 12 9Z" fill="#ffebc5"/><path d="M12 9H51Q59 9 59 16V22H5V16Q5 9 12 9Z" fill="#50677d"/><path d="M12 16h1m6 0h1m6 0h1" fill="none" stroke="#ffebc5" stroke-width="3.4"/><path d="M45 16h7" fill="none" stroke="#ffebc5" stroke-width="2.2"/><circle cx="32" cy="38" r="12" fill="#82b8bd"/><path d="M29 33v10m6-10v10" fill="none" stroke="#482e26" stroke-width="3.7"/></g></svg>
`,"../../assets/habits/porn.late-night.svg":`<svg xmlns="http://www.w3.org/2000/svg" viewBox="-10 -12 88 88" stroke="#482e26" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><g transform="rotate(-4 32 32)"><path d="M22 8Q32 5 43 8L54 32Q53 36 37 36V47Q49 50 49 56Q32 60 15 56Q15 49 27 47V36Q11 36 10 32Z" fill="none" stroke="#fff6e8" stroke-width="5.5"/><path d="M22 8Q32 5 43 8L54 32Q53 36 37 36V47Q49 50 49 56Q32 60 15 56Q15 49 27 47V36Q11 36 10 32Z" fill="#aa7988"/><path d="M27 33h10v14Q49 50 49 56Q32 60 15 56Q15 49 27 47Z" fill="#709373"/><path d="M10 32Q32 25 54 32Q53 40 10 32Z" fill="#ffdc87"/><path d="M29 12l-4 14m11-14 3 14" fill="none" stroke="#ffebc5" stroke-width="2.7"/><path d="M45 35v9M24 50h5" fill="none" stroke="#482e26" stroke-width="2.2"/><circle cx="45" cy="44" r="2.5" fill="#dfa04a"/></g></svg>
`,"../../assets/habits/porn.phone-in-bed.svg":`<svg xmlns="http://www.w3.org/2000/svg" viewBox="-21.5 -12 88 88" stroke="#482e26" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><g transform="rotate(-8 32 32)"><path d="M12 13Q20 9 33 12Q42 14 52 10Q64 8 56 24Q52 32 58 47Q60 57 45 52Q30 49 16 55Q4 57 8 44Q12 31 6 22Q1 10 12 13Z" fill="none" stroke="#fff6e8" stroke-width="5.5"/><path d="M12 13Q20 9 33 12Q42 14 52 10Q64 8 56 24Q52 32 58 47Q60 57 45 52Q30 49 16 55Q4 57 8 44Q12 31 6 22Q1 10 12 13Z" fill="#aa7988"/><path d="M13 18Q32 21 50 16Q46 35 52 47Q34 43 14 49Q19 31 13 18Z" fill="#d2a5a9"/><path d="M13 18l7 6m30-8-7 8M14 49l7-7m31 5-7-6" fill="none" stroke="#50677d" stroke-width="2.2"/><path d="M36 22C18 27 26 49 43 35Q29 36 36 22Z" fill="#ffdc87"/></g></svg>
`,"../../assets/habits/porn.porn.svg":`<svg xmlns="http://www.w3.org/2000/svg" viewBox="-14 -12 88 88" stroke="#482e26" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><g transform="rotate(4 32 32)"><path d="M32 5Q42 12 55 13L54 30Q53 49 32 59Q11 50 10 30L9 13Q23 12 32 5Z" fill="none" stroke="#fff6e8" stroke-width="5.5"/><path d="M32 5Q42 12 55 13L54 30Q53 49 32 59Q11 50 10 30L9 13Q23 12 32 5Z" fill="#82b8bd"/><path d="M32 11Q43 17 49 17Q51 42 32 52Q13 42 15 17Q23 16 32 11Z" fill="#50677d"/><path d="M25 29V25a7 7 0 0 1 14 0v4" fill="none" stroke="#482e26" stroke-width="6"/><path d="M25 29V25a7 7 0 0 1 14 0v4" fill="none" stroke="#ffebc5" stroke-width="2.4"/><path d="M21 27H43V41H21Z" fill="#dfa04a"/><path d="M32 32v5" fill="none" stroke="#482e26" stroke-width="3.8"/></g></svg>
`,"../../assets/habits/porn.social-media-triggers.svg":`<svg xmlns="http://www.w3.org/2000/svg" viewBox="-16.5 -12 88 88" stroke="#482e26" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><g transform="rotate(4 32 32)"><path d="M7 17Q7 6 17 6H49Q57 6 57 16V39Q57 47 49 47H43L30 58L29 47H15Q7 47 7 39Z" fill="none" stroke="#fff6e8" stroke-width="5.5"/><path d="M7 17Q7 6 17 6H49Q57 6 57 16V39Q57 47 49 47H43L30 58L29 47H15Q7 47 7 39Z" fill="#50677d"/><path d="M15 15H49L37 29V37L28 42V29Z" fill="#82b8bd"/><path d="M23 20h17" fill="none" stroke="#ffebc5" stroke-width="3.1"/><circle cx="48" cy="43" r="10" fill="#709373"/><path d="M43 43l4 4 6-8" fill="none" stroke="#fff6e8" stroke-width="2.9"/></g></svg>
`,"../../assets/habits/relationships.call-a-friend.svg":`<svg xmlns="http://www.w3.org/2000/svg" viewBox="-19.5 -12 88 88" fill="none" stroke-linecap="round" stroke-linejoin="round">
  <path d="M20 24q-2 10-9 17L7 55h50l-5-14Q43 30 45 24Z" fill="#cc6341" stroke="#fff6e8" stroke-width="5.5"/>
  <path d="M20 24q-2 10-9 17L7 55h50l-5-14Q43 30 45 24Z" fill="#cc6341" stroke="#482e26" stroke-width="2"/>
  <path d="M5 25C0 4 64 3 59 25l-13 2q-2-12-14-10-12-2-14 10Z" fill="#9c4939" stroke="#fff6e8" stroke-width="5.5"/>
  <path d="M5 25C0 4 64 3 59 25l-13 2q-2-12-14-10-12-2-14 10Z" fill="#9c4939" stroke="#482e26" stroke-width="2"/>
  <circle cx="32" cy="41" r="12" fill="#482e26"/>
  <circle cx="32" cy="41" r="10" fill="#ffebc5"/>
  <circle cx="32" cy="41" r="4" fill="#cc6341"/>
  <circle cx="39" cy="41" r="1.28" fill="#482e26"/>
  <circle cx="37" cy="46" r="1.28" fill="#482e26"/>
  <circle cx="32" cy="48" r="1.28" fill="#482e26"/>
  <circle cx="27" cy="46" r="1.28" fill="#482e26"/>
  <circle cx="25" cy="41" r="1.28" fill="#482e26"/>
  <circle cx="27" cy="36" r="1.28" fill="#482e26"/>
  <circle cx="32" cy="34" r="1.28" fill="#482e26"/>
  <circle cx="37" cy="36" r="1.28" fill="#482e26"/>
</svg>
`,"../../assets/habits/relationships.family-check-in.svg":`<svg xmlns="http://www.w3.org/2000/svg" viewBox="-18 -12 88 88" fill="none" stroke-linecap="round" stroke-linejoin="round">
  <path d="M6 24 31 6l27 18v30H6Z" fill="#df9f46" stroke="#fff6e8" stroke-width="5.5"/>
  <path d="M6 24 31 6l27 18v30H6Z" fill="#df9f46" stroke="#482e26" stroke-width="2"/>
  <path d="M13 15h38v32H13Z" fill="#ffebc5" stroke="#482e26" stroke-width="2"/>
  <g transform="translate(32 27) rotate(0) scale(0.73) translate(-32 -32)">
  <path d="M32 44C22 37 15 33 18 26c2-6 10-7 14-1 5-7 13-5 15 1 2 7-5 12-15 18Z" fill="#cc6341" stroke="#482e26" stroke-width="2"/>
  </g>
  <path d="m6 24 26 17 26-17v30H6Z" fill="#86b9ae" stroke="#482e26" stroke-width="2"/>
  <path d="M7 53l20-15m10 0 20 15" fill="none" stroke="#482e26" stroke-width="2"/>
</svg>
`,"../../assets/habits/relationships.family-dinner.svg":`<svg xmlns="http://www.w3.org/2000/svg" viewBox="-15.5 -12 88 88" fill="none" stroke-linecap="round" stroke-linejoin="round">
  <path d="M24 29Q3 15 11 7q8-4 11 9l8 14M39 32 51 6l4 2-10 26" fill="#df9f46" stroke="#fff6e8" stroke-width="5.5"/>
  <path d="M24 29Q3 15 11 7q8-4 11 9l8 14M39 32 51 6l4 2-10 26" fill="#df9f46" stroke="#482e26" stroke-width="2"/>
  <path d="M5 29q25-9 54 0-2 20-20 24v4H24v-4Q8 49 5 29Z" fill="#cc6341" stroke="#fff6e8" stroke-width="5.5"/>
  <path d="M5 29q25-9 54 0-2 20-20 24v4H24v-4Q8 49 5 29Z" fill="#cc6341" stroke="#482e26" stroke-width="2"/>
  <path d="M6 29q25 12 52 0-24-11-52 0Z" fill="#ffebc5" stroke="#482e26" stroke-width="2"/>
  <path d="M13 39q19 10 37 0" fill="none" stroke="#df9f46" stroke-width="3.8"/>
  <path d="M25 29l5 1m5-2 5 1" fill="none" stroke="#729775" stroke-width="3"/>
</svg>
`,"../../assets/habits/relationships.partner-time.svg":`<svg xmlns="http://www.w3.org/2000/svg" viewBox="-20.5 -12 88 88" fill="none" stroke-linecap="round" stroke-linejoin="round">
  <g transform="translate(25 28) rotate(-14) scale(1.37) translate(-32 -32)">
  <path d="M32 44C22 37 15 33 18 26c2-6 10-7 14-1 5-7 13-5 15 1 2 7-5 12-15 18Z" fill="#cc6341" stroke="#fff6e8" stroke-width="5.5"/>
  <path d="M32 44C22 37 15 33 18 26c2-6 10-7 14-1 5-7 13-5 15 1 2 7-5 12-15 18Z" fill="#cc6341" stroke="#482e26" stroke-width="2"/>
  </g>
  <g transform="translate(43 39) rotate(12) scale(1.12) translate(-32 -32)">
  <path d="M32 44C22 37 15 33 18 26c2-6 10-7 14-1 5-7 13-5 15 1 2 7-5 12-15 18Z" fill="#bc7481" stroke="#fff6e8" stroke-width="5.5"/>
  <path d="M32 44C22 37 15 33 18 26c2-6 10-7 14-1 5-7 13-5 15 1 2 7-5 12-15 18Z" fill="#bc7481" stroke="#482e26" stroke-width="2"/>
  </g>
  <path d="M12 25q0-6 6-6m17 17q1-4 5-4" fill="none" stroke="#ffebc5" stroke-width="2.5"/>
</svg>
`,"../../assets/habits/relationships.plan-social-time.svg":`<svg xmlns="http://www.w3.org/2000/svg" viewBox="-18.5 -12 88 88" fill="none" stroke-linecap="round" stroke-linejoin="round">
  <path d="M11 11h42q5 0 5 6v34q0 6-6 6H12q-6 0-6-6V17q0-6 5-6Z" fill="#ffebc5" stroke="#fff6e8" stroke-width="5.5"/>
  <path d="M11 11h42q5 0 5 6v34q0 6-6 6H12q-6 0-6-6V17q0-6 5-6Z" fill="#ffebc5" stroke="#482e26" stroke-width="2"/>
  <path d="M6 24v-7q0-6 5-6h42q5 0 5 6v7Z" fill="#729775" stroke="#482e26" stroke-width="2"/>
  <path d="M18 6v10M45 6v10" fill="none" stroke="#482e26" stroke-width="5"/>
  <g transform="translate(32 40) rotate(0) scale(0.93) translate(-32 -32)">
  <path d="M32 44C22 37 15 33 18 26c2-6 10-7 14-1 5-7 13-5 15 1 2 7-5 12-15 18Z" fill="#bc7481" stroke="#482e26" stroke-width="2"/>
  </g>
</svg>
`,"../../assets/habits/sleep.consistent-bedtime.svg":`<svg xmlns="http://www.w3.org/2000/svg" viewBox="-16 -12 88 88" fill="none" stroke="#482e26" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><g transform="rotate(9 32 32)"><path d="M9 21C3 9 14 9 19 15Q32 11 46 15C56 8 62 14 56 23Q60 33 56 44C62 54 54 60 46 53Q32 57 18 53C7 59 2 52 9 44Q4 33 9 21Z" fill="#aa7988" stroke="#fff6e8" stroke-width="5.6"/><path d="M9 21C3 9 14 9 19 15Q32 11 46 15C56 8 62 14 56 23Q60 33 56 44C62 54 54 60 46 53Q32 57 18 53C7 59 2 52 9 44Q4 33 9 21Z" fill="#aa7988"/><path d="M12 19Q29 19 50 18Q55 33 51 49Q33 47 14 49Q10 36 12 19Z" fill="#ffebc5"/><path d="M36 23Q29 34 42 37C31 51 15 28 36 23Z" fill="#dfa04a"/><path d="M9 21L15 25M49 22L56 19M55 44L50 40M10 45L15 40" fill="none" stroke="#754755" stroke-width="2"/></g></svg>
`,"../../assets/habits/sleep.morning-light.svg":`<svg xmlns="http://www.w3.org/2000/svg" viewBox="-15.5 -12 88 88" fill="none" stroke="#482e26" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><g transform="rotate(-8 32 32)"><path d="M32 5v54M5 32h54M13 13L51 51M13 51L51 13" fill="none" stroke="#fff6e8" stroke-width="9"/><path d="M32 5v54M5 32h54M13 13L51 51M13 51L51 13" fill="none" stroke="#482e26" stroke-width="5.5"/><path d="M32 5v54M5 32h54M13 13L51 51M13 51L51 13" fill="none" stroke="#dfa04a" stroke-width="2.5"/><circle cx="32" cy="32" r="17" fill="#dfa04a" stroke="#fff6e8" stroke-width="5.6"/><circle cx="32" cy="32" r="17" fill="#dfa04a"/><path d="M21 31Q22 23 30 21" fill="none" stroke="#ffebc5" stroke-width="3.8"/><path d="M36 44L42 39" fill="none" stroke="#c6623d" stroke-width="2.2"/></g></svg>
`,"../../assets/habits/sleep.no-snooze.svg":`<svg xmlns="http://www.w3.org/2000/svg" viewBox="-17 -12 88 88" fill="none" stroke="#283946" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><g transform="rotate(6 32 32)"><path d="M15 57L21 48M48 57L42 48" fill="none" stroke="#fff6e8" stroke-width="9"/><path d="M15 57L21 48M48 57L42 48" fill="none" stroke="#283946" stroke-width="5"/><path d="M6 22Q5 6 22 6L26 11L11 26Z" fill="#c6623d" stroke="#fff6e8" stroke-width="5.6"/><path d="M6 22Q5 6 22 6L26 11L11 26Z" fill="#c6623d"/><path d="M38 11L43 6Q59 7 58 22L53 26Z" fill="#c6623d" stroke="#fff6e8" stroke-width="5.6"/><path d="M38 11L43 6Q59 7 58 22L53 26Z" fill="#c6623d"/><circle cx="32" cy="34" r="21" fill="#82b8bd" stroke="#fff6e8" stroke-width="5.6"/><circle cx="32" cy="34" r="21" fill="#82b8bd"/><circle cx="32" cy="34" r="16" fill="#ffebc5"/><path d="M32 21v13l7 4" fill="none" stroke="#283946" stroke-width="2.7"/><circle cx="32" cy="34" r="2.4" fill="#c6623d" stroke="none"/></g></svg>
`,"../../assets/habits/sleep.screen-free-last-30.svg":`<svg xmlns="http://www.w3.org/2000/svg" viewBox="-13 -12 88 88" fill="none" stroke="#283946" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><g transform="rotate(-12 32 32)"><path d="M15 12Q15 5 22 5H43Q49 5 49 12V52Q49 59 42 59H22Q15 59 15 52Z" fill="#50677d" stroke="#fff6e8" stroke-width="5.6"/><path d="M15 12Q15 5 22 5H43Q49 5 49 12V52Q49 59 42 59H22Q15 59 15 52Z" fill="#50677d"/><path d="M19 12H45V50H19Z" fill="#c8e2d9"/><path d="M29 54H35" fill="none" stroke="#ffebc5" stroke-width="2.5"/><circle cx="32" cy="31" r="9" fill="#709373"/><path d="M32 22V31" fill="none" stroke="#c8e2d9" stroke-width="6"/><path d="M32 22V31" fill="none" stroke="#283946" stroke-width="3"/></g></svg>
`,"../../assets/habits/sleep.wind-down.svg":`<svg xmlns="http://www.w3.org/2000/svg" viewBox="-13.5 -12 88 88" fill="none" stroke="#482e26" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">
  <g transform="rotate(-6 32 32)">
    <path d="M40 7C15 4 3 28 11 45C21 65 50 60 57 40C34 48 22 21 40 7Z" fill="none" stroke="#fff6e8" stroke-width="5.5"/>
    <path d="M40 7C15 4 3 28 11 45C21 65 50 60 57 40C34 48 22 21 40 7Z" fill="#f9cc79"/>
    <path d="M14 39Q27 56 50 45Q28 65 14 39Z" fill="#dfa04a" stroke="none"/>
    <path d="M15 30Q17 21 23 18" fill="none" stroke="#fff6e8" stroke-width="3"/>
    <path d="M49 10L52 19L59 22L52 25L49 33L46 25L38 22L46 19Z" fill="none" stroke="#fff6e8" stroke-width="5.5"/>
    <path d="M49 10L52 19L59 22L52 25L49 33L46 25L38 22L46 19Z" fill="#dfa04a"/>
  </g>
</svg>
`,"../../assets/habits/smoking.after-meals.svg":`<svg xmlns="http://www.w3.org/2000/svg" viewBox="-17 -12 88 88" fill="none" stroke-linecap="round" stroke-linejoin="round">
  <g transform="translate(5 5) scale(.84) rotate(-27 32 32)">
  <path d="M14 23 7 25 9 9 24 15 39 15 56 8 55 24 50 23 50 40 56 43 55 55 39 48 24 48 8 55 8 41 14 39Z" fill="#82b8bd" stroke="#fff6e8" stroke-width="4.800000000000001"/>
  <path d="M14 23 7 25 9 9 24 15 39 15 56 8 55 24 50 23 50 40 56 43 55 55 39 48 24 48 8 55 8 41 14 39Z" fill="#82b8bd" stroke="#482e26" stroke-width="2.2"/>
  <circle cx="32" cy="32" r="18" fill="#fff6e8" stroke="#482e26" stroke-width="2"/>
  <path d="M31 32Q39 25 32 16L25 18Q35 21 31 32ZM31 32Q23 24 16 32L18 39Q22 29 31 32ZM31 32Q25 37 31 48L38 46Q28 43 31 32ZM31 32Q41 38 48 32L45 25Q42 36 31 32Z" fill="#709373" stroke="none" stroke-width="2.2"/>
  <path d="M13 16l5 4m34-4-5 5M13 47l5-4m34 4-5-4" fill="none" stroke="#283946" stroke-width="1.65"/>
  </g>
</svg>
`,"../../assets/habits/smoking.cigarettes.svg":`<svg xmlns="http://www.w3.org/2000/svg" viewBox="-10 -12 88 88" fill="none" stroke-linecap="round" stroke-linejoin="round">
  <path d="M13 47Q2 20 34 15Q48 12 54 6C61 31 43 59 17 51L9 59 6 55Z" fill="#709373" stroke="#fff6e8" stroke-width="4.800000000000001"/>
  <path d="M13 47Q2 20 34 15Q48 12 54 6C61 31 43 59 17 51L9 59 6 55Z" fill="#709373" stroke="#482e26" stroke-width="2.2"/>
  <path d="M12 43Q9 23 36 17L50 12Q30 25 12 43" fill="#b6cf97" stroke="none" stroke-width="2.2"/>
  <path d="M10 55 46 20M20 45 21 29M28 37 40 37M33 32 34 24" fill="none" stroke="#482e26" stroke-width="1.65"/>
</svg>
`,"../../assets/habits/smoking.morning.svg":`<svg xmlns="http://www.w3.org/2000/svg" viewBox="-18 -12 88 88" fill="none" stroke-linecap="round" stroke-linejoin="round">
  <path d="M21 28C12 0 52-1 46 27L42 26C45 4 18 7 25 28Z" fill="#b47746" stroke="#fff6e8" stroke-width="4.800000000000001"/>
  <path d="M21 28C12 0 52-1 46 27L42 26C45 4 18 7 25 28Z" fill="#b47746" stroke="#482e26" stroke-width="2.2"/>
  <path d="M20 31 11 22 5 25 17 46C22 65 61 63 58 43Q57 31 46 26H24Z" fill="#dfa04a" stroke="#fff6e8" stroke-width="4.800000000000001"/>
  <path d="M20 31 11 22 5 25 17 46C22 65 61 63 58 43Q57 31 46 26H24Z" fill="#dfa04a" stroke="#482e26" stroke-width="2.2"/>
  <path d="M21 29Q33 35 48 28L46 24H23Z" fill="#82b8bd" stroke="#482e26" stroke-width="2.2"/>
  <circle cx="35" cy="21" r="4" fill="#c6623d" stroke="#482e26" stroke-width="2"/>
  <path d="M24 37Q19 50 32 53" fill="none" stroke="#ffebc5" stroke-width="3"/>
  <path d="M47 36v8m5-7v6" fill="none" stroke="#b47746" stroke-width="1.65"/>
</svg>
`,"../../assets/habits/smoking.social.svg":`<svg xmlns="http://www.w3.org/2000/svg" viewBox="-18.5 -12 88 88" fill="none" stroke-linecap="round" stroke-linejoin="round">
  <path d="M28 44C-4 42-1 7 28 7C52 6 59 35 33 43L20 52Z" fill="#82b8bd" stroke="#fff6e8" stroke-width="4.800000000000001"/>
  <path d="M28 44C-4 42-1 7 28 7C52 6 59 35 33 43L20 52Z" fill="#82b8bd" stroke="#283946" stroke-width="2.2"/>
  <path d="M44 50C19 51 18 24 41 23C63 22 65 43 54 49L57 57Z" fill="#ffebc5" stroke="#fff6e8" stroke-width="4.800000000000001"/>
  <path d="M44 50C19 51 18 24 41 23C63 22 65 43 54 49L57 57Z" fill="#ffebc5" stroke="#482e26" stroke-width="2.2"/>
  <path d="M16 20h15M16 26h6" fill="none" stroke="#283946" stroke-width="2.5"/>
  <g transform="translate(41 36) scale(0.63)">
  <path d="M0-5C-11-18-22-1 0 12 22-1 11-18 0-5Z" fill="#c6623d" stroke="#482e26" stroke-width="2.4"/>
  </g>
</svg>
`,"../../assets/habits/smoking.stress.svg":`<svg xmlns="http://www.w3.org/2000/svg" viewBox="-15.5 -12 88 88" fill="none" stroke-linecap="round" stroke-linejoin="round">
  <path d="M30 30H35L32 58H28Z" fill="#b47746" stroke="#fff6e8" stroke-width="4.800000000000001"/>
  <path d="M30 30H35L32 58H28Z" fill="#b47746" stroke="#482e26" stroke-width="2.2"/>
  <g transform="translate(32 30) rotate(12)">
  <g transform="rotate(0)">
  <path d="M0 0 -18-17 -1-25Q11-26 0 0Z" fill="#c6623d" stroke="#fff6e8" stroke-width="4.800000000000001"/>
  <path d="M0 0 -18-17 -1-25Q11-26 0 0Z" fill="#c6623d" stroke="#482e26" stroke-width="2.2"/>
  </g>
  <g transform="rotate(90)">
  <path d="M0 0 -18-17 -1-25Q11-26 0 0Z" fill="#f9cc79" stroke="#fff6e8" stroke-width="4.800000000000001"/>
  <path d="M0 0 -18-17 -1-25Q11-26 0 0Z" fill="#f9cc79" stroke="#482e26" stroke-width="2.2"/>
  </g>
  <g transform="rotate(180)">
  <path d="M0 0 -18-17 -1-25Q11-26 0 0Z" fill="#82b8bd" stroke="#fff6e8" stroke-width="4.800000000000001"/>
  <path d="M0 0 -18-17 -1-25Q11-26 0 0Z" fill="#82b8bd" stroke="#482e26" stroke-width="2.2"/>
  </g>
  <g transform="rotate(270)">
  <path d="M0 0 -18-17 -1-25Q11-26 0 0Z" fill="#b6cf97" stroke="#fff6e8" stroke-width="4.800000000000001"/>
  <path d="M0 0 -18-17 -1-25Q11-26 0 0Z" fill="#b6cf97" stroke="#482e26" stroke-width="2.2"/>
  </g>
  <circle cx="0" cy="0" r="5" fill="#ffebc5" stroke="#482e26" stroke-width="2"/>
  </g>
</svg>
`,"../../assets/habits/smoking.vaping.svg":`<svg xmlns="http://www.w3.org/2000/svg" viewBox="-9.5 -12 88 88" fill="none" stroke-linecap="round" stroke-linejoin="round">
  <path d="M27 21C22 10 5 31 6 50Q6 58 16 54L24 51Q29 49 29 44Z" fill="#ecb5aa" stroke="#fff6e8" stroke-width="4.800000000000001"/>
  <path d="M27 21C22 10 5 31 6 50Q6 58 16 54L24 51Q29 49 29 44Z" fill="#ecb5aa" stroke="#482e26" stroke-width="2.2"/>
  <path d="M23 23Q12 30 10 47" fill="none" stroke="#ffebc5" stroke-width="2.4"/>
  <g transform="translate(64 0) scale(-1 1)">
  <path d="M27 21C22 10 5 31 6 50Q6 58 16 54L24 51Q29 49 29 44Z" fill="#ecb5aa" stroke="#fff6e8" stroke-width="4.800000000000001"/>
  <path d="M27 21C22 10 5 31 6 50Q6 58 16 54L24 51Q29 49 29 44Z" fill="#ecb5aa" stroke="#482e26" stroke-width="2.2"/>
  <path d="M23 23Q12 30 10 47" fill="none" stroke="#ffebc5" stroke-width="2.4"/>
  </g>
  <path d="M32 6V25M19 38 32 25 45 38" fill="none" stroke="#283946" stroke-width="7"/>
  <path d="M32 6V25M19 38 32 25 45 38" fill="none" stroke="#82b8bd" stroke-width="3.2"/>
  <path d="M21 36 22 43M43 36 42 43" fill="none" stroke="#283946" stroke-width="2"/>
</svg>
`,"../../assets/habits/spending.delivery.svg":`<svg xmlns="http://www.w3.org/2000/svg" viewBox="-11.5 -12 88 88" fill="none" stroke-linecap="round" stroke-linejoin="round">
  <path d="M6 37Q8 26 19 26H47Q58 27 58 36V49Q56 55 50 55H14Q7 55 6 49Z" fill="#82b8bd" stroke="#fff6e8" stroke-width="4.800000000000001"/>
  <path d="M6 37Q8 26 19 26H47Q58 27 58 36V49Q56 55 50 55H14Q7 55 6 49Z" fill="#82b8bd" stroke="#283946" stroke-width="2.2"/>
  <path d="M6 36Q33 40 58 36V41H6Z" fill="#bfe0df" stroke="#283946" stroke-width="2.2"/>
  <path d="M26 37H38V45H26Z" fill="#dfa04a" stroke="#482e26" stroke-width="2.2"/>
  <path d="M13 26Q8 19 16 13 32 1 48 13Q56 19 51 26Z" fill="#f9cc79" stroke="#482e26" stroke-width="2.2"/>
  <path d="M21 13l6 7m5-9 5 7m5-6 5 6" fill="none" stroke="#b47746" stroke-width="2.4"/>
</svg>
`,"../../assets/habits/spending.emotional.svg":`<svg xmlns="http://www.w3.org/2000/svg" viewBox="-14.5 -12 88 88" fill="none" stroke-linecap="round" stroke-linejoin="round">
  <path d="M10 15H54L57 47Q57 55 49 55H15Q7 55 7 47Z" fill="#ba8390" stroke="#fff6e8" stroke-width="4.800000000000001"/>
  <path d="M10 15H54L57 47Q57 55 49 55H15Q7 55 7 47Z" fill="#ba8390" stroke="#482e26" stroke-width="2.2"/>
  <path d="M8 16Q8 10 14 10H50Q56 10 56 16L37 33H26Z" fill="#ffebc5" stroke="#482e26" stroke-width="2.2"/>
  <g transform="translate(32 34) scale(0.92)">
  <path d="M0-5C-11-18-22-1 0 12 22-1 11-18 0-5Z" fill="#c6623d" stroke="#482e26" stroke-width="2.4"/>
  </g>
  <path d="M12 48l10-9m30 9L42 39" fill="none" stroke="#482e26" stroke-width="1.65"/>
</svg>
`,"../../assets/habits/spending.impulse.svg":`<svg xmlns="http://www.w3.org/2000/svg" viewBox="-18 -12 88 88" fill="none" stroke-linecap="round" stroke-linejoin="round">
  <path d="M6 22Q5 16 11 15L46 8Q50 7 50 14V19H55V54H13Q6 54 6 46Z" fill="#b47746" stroke="#fff6e8" stroke-width="4.800000000000001"/>
  <path d="M6 22Q5 16 11 15L46 8Q50 7 50 14V19H55V54H13Q6 54 6 46Z" fill="#b47746" stroke="#482e26" stroke-width="2.2"/>
  <path d="M6 21Q7 24 16 23L55 19V53H13Q6 53 6 46Z" fill="#c6623d" stroke="#482e26" stroke-width="2.2"/>
  <path d="M58 29 43 30Q32 37 43 43H58Z" fill="#dfa04a" stroke="#482e26" stroke-width="2.2"/>
  <circle cx="45" cy="37" r="3" fill="#ffebc5" stroke="#482e26" stroke-width="2"/>
  <path d="M14 48h18M11 28v14" fill="none" stroke="#f9cc79" stroke-width="1.65"/>
</svg>
`,"../../assets/habits/spending.online.svg":`<svg xmlns="http://www.w3.org/2000/svg" viewBox="-17 -12 88 88" fill="none" stroke-linecap="round" stroke-linejoin="round">
  <path d="M7 18 31 6 56 16 57 47 33 58 8 48Z" fill="#dfa04a" stroke="#fff6e8" stroke-width="4.800000000000001"/>
  <path d="M7 18 31 6 56 16 57 47 33 58 8 48Z" fill="#dfa04a" stroke="#482e26" stroke-width="2.2"/>
  <path d="M7 18 31 6 56 16 33 29Z" fill="#f9cc79" stroke="#482e26" stroke-width="2.2"/>
  <path d="M33 29 56 16 57 47 33 58Z" fill="#b47746" stroke="#482e26" stroke-width="2.2"/>
  <path d="M17 13 25 9 50 20 50 34 44 37 44 23Z" fill="#82b8bd" stroke="#482e26" stroke-width="1.5"/>
  <path d="M13 30 25 35V43L13 38Z" fill="#ffebc5" stroke="#482e26" stroke-width="1.3"/>
</svg>
`,"../../assets/habits/spending.payday.svg":`<svg xmlns="http://www.w3.org/2000/svg" viewBox="-12.5 -12 88 88" fill="none" stroke-linecap="round" stroke-linejoin="round">
  <circle cx="34" cy="12" r="7" fill="#f9cc79" stroke="#482e26" stroke-width="2"/>
  <path d="M10 35Q14 15 43 23L55 16 52 31 58 34V45L50 47 46 56H38L36 51 25 52 22 56H14L15 48Q9 45 10 35Z" fill="#ecb5aa" stroke="#fff6e8" stroke-width="4.800000000000001"/>
  <path d="M10 35Q14 15 43 23L55 16 52 31 58 34V45L50 47 46 56H38L36 51 25 52 22 56H14L15 48Q9 45 10 35Z" fill="#ecb5aa" stroke="#482e26" stroke-width="2.2"/>
  <path d="M10 37C-2 32 12 23 7 34M23 27q6-3 15-1" fill="none" stroke="#482e26" stroke-width="2.6"/>
  <path d="M45 31 51 23 49 31Z" fill="#ba8390" stroke="none" stroke-width="2.2"/>
  <path d="M24 13h8" fill="none" stroke="#dfa04a" stroke-width="1.5"/>
</svg>
`,"../../assets/habits/spending.subscriptions.svg":`<svg xmlns="http://www.w3.org/2000/svg" viewBox="-16 -12 88 88" fill="none" stroke-linecap="round" stroke-linejoin="round">
  <g transform="rotate(8 32 32)">
  <path d="M12 6H49V47L42 43 36 48 29 43 23 48 12 43Z" fill="#82b8bd" stroke="#fff6e8" stroke-width="4.800000000000001"/>
  <path d="M12 6H49V47L42 43 36 48 29 43 23 48 12 43Z" fill="#82b8bd" stroke="#283946" stroke-width="2.2"/>
  </g>
  <g transform="rotate(-7 32 32)">
  <path d="M10 12H46V56L40 52 34 56 28 52 22 56 16 52 10 56Z" fill="#ffebc5" stroke="#fff6e8" stroke-width="4.800000000000001"/>
  <path d="M10 12H46V56L40 52 34 56 28 52 22 56 16 52 10 56Z" fill="#ffebc5" stroke="#482e26" stroke-width="2.2"/>
  <path d="M18 21h20M18 29h10m7 0h3m-20 7h10m7 0h3m-20 7h20" fill="none" stroke="#b47746" stroke-width="2.4"/>
  </g>
  <path d="M37 18V10Q40 4 44 9V21Q40 25 40 19V12" fill="none" stroke="#283946" stroke-width="2.7"/>
</svg>
`,"../../assets/habits/work.always-on-chat.svg":`<svg xmlns="http://www.w3.org/2000/svg" viewBox="-17 -12 88 88" stroke="#482e26" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><g transform="rotate(6 32 32)"><path d="M6 31Q6 6 32 6Q58 6 58 31V43Q58 50 51 50L44 56H29V51H41Q45 50 45 45V31H51Q50 13 32 13Q13 13 13 31H18V48H10Q6 48 6 41Z" fill="none" stroke="#fff6e8" stroke-width="5.5"/><path d="M6 31Q6 6 32 6Q58 6 58 31V43Q58 50 51 50L44 56H29V51H41Q45 50 45 45V31H51Q50 13 32 13Q13 13 13 31H18V48H10Q6 48 6 41Z" fill="#50677d"/><path d="M8 28Q5 28 5 35V41Q5 47 10 47H20V28Z" fill="#dfa04a"/><path d="M55 28Q59 28 59 35V41Q59 47 54 47H44V28Z" fill="#dfa04a"/><path d="M27 50h10q5 4 0 8H27q-5-4 0-8Z" fill="#82b8bd"/><path d="M15 30v15m34-15v15" fill="none" stroke="#482e26" stroke-width="2.2"/><path d="M17 15q8-7 19-5" fill="none" stroke="#ffebc5" stroke-width="2.2"/></g></svg>
`,"../../assets/habits/work.skipping-breaks.svg":`<svg xmlns="http://www.w3.org/2000/svg" viewBox="-19 -12 88 88" stroke="#482e26" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><g transform="rotate(-3 32 32)"><path d="M21 25Q3 10 23 6Q43 1 50 17Q62 28 54 46Q49 59 27 57Q14 55 15 42L4 25L14 23L21 30Z" fill="none" stroke="#fff6e8" stroke-width="5.5"/><path d="M21 25Q3 10 23 6Q43 1 50 17Q62 28 54 46Q49 59 27 57Q14 55 15 42L4 25L14 23L21 30Z" fill="#82b8bd"/><path d="M25 25Q12 10 29 11Q43 11 44 25Z" fill="#fff6e8"/><path d="M20 27Q25 16 33 16V13H39V16Q48 17 51 27Z" fill="#dfa04a"/><path d="M21 27Q36 30 51 27M6 28l10-2M19 48q15 7 33 0" fill="none" stroke="#482e26" stroke-width="2.2"/><path d="M47 34q3 6-1 10" fill="none" stroke="#fff6e8" stroke-width="3.8"/><path d="M32 46v-9l7-3v11Z" fill="#ffebc5"/></g></svg>
`,"../../assets/habits/work.weekend-catchup.svg":`<svg xmlns="http://www.w3.org/2000/svg" viewBox="-16.5 -12 88 88" stroke="#482e26" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><g transform="rotate(5 32 32)"><path d="M13 11H51Q57 11 57 17V51Q57 57 51 57H13Q7 57 7 51V17Q7 11 13 11Z" fill="none" stroke="#fff6e8" stroke-width="5.5"/><path d="M13 11H51Q57 11 57 17V51Q57 57 51 57H13Q7 57 7 51V17Q7 11 13 11Z" fill="#ffebc5"/><path d="M13 11H51Q57 11 57 17V25H7V17Q7 11 13 11Z" fill="#c6623d"/><path d="M19 6v10M45 6v10" fill="none" stroke="#fff6e8" stroke-width="6"/><path d="M19 6v10M45 6v10" fill="none" stroke="#482e26" stroke-width="3.4"/><circle cx="32" cy="41" r="7" fill="#dfa04a"/><path d="M32 29v2m11 10h2m-26 0h2m11 10v2M23 32l1 2m17-2-1 2M23 50l1-2m17 2-1-2" fill="none" stroke="#c6623d" stroke-width="2.4"/></g></svg>
`,"../../assets/habits/work.workaholism.svg":`<svg xmlns="http://www.w3.org/2000/svg" viewBox="-18.5 -12 88 88" stroke="#482e26" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><g transform="rotate(4 32 32)"><path d="M11 18H20V12Q20 7 25 7H39Q44 7 44 12V18H53Q59 18 59 25V50Q59 56 53 56H11Q5 56 5 50V25Q5 18 11 18Z" fill="none" stroke="#fff6e8" stroke-width="5.5"/><path d="M11 18H20V12Q20 7 25 7H39Q44 7 44 12V18H53Q59 18 59 25V50Q59 56 53 56H11Q5 56 5 50V25Q5 18 11 18Z" fill="#c6623d"/><path d="M11 18H53Q59 18 59 25V31Q31 43 5 31V25Q5 18 11 18Z" fill="#d58d59"/><path d="M26 18V12H38V18Z" fill="#fff6e8"/><path d="M16 20v33m32-33v33" fill="none" stroke="#482e26" stroke-width="3"/><path d="M26 32H38V42H26Z" fill="#dfa04a"/><path d="M30 37h4m-19-12h2" fill="none" stroke="#ffebc5" stroke-width="2.2"/></g></svg>
`,"../../assets/habits/work.working-through-meals.svg":`<svg xmlns="http://www.w3.org/2000/svg" viewBox="-12 -12 88 88" stroke="#482e26" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><g transform="rotate(-5 32 32)"><path d="M6 32L29 10Q32 7 35 10L58 32V50Q58 55 53 55H11Q6 55 6 50Z" fill="none" stroke="#fff6e8" stroke-width="5.5"/><path d="M6 32L29 10Q32 7 35 10L58 32V50Q58 55 53 55H11Q6 55 6 50Z" fill="#dfa04a"/><path d="M6 32L29 10Q32 7 35 10L58 32Z" fill="#ffebc5"/><path d="M6 37q4 6 9 2l9-2 8 4 12-4 7 3 7-3v8l-9-1-8 3-10-3-7 5-10-5-8 1Z" fill="#709373"/><path d="M17 45l13 11 13-10-11-3-8 5Z" fill="#aa7988"/><path d="M25 23l3-3m5 5 1-1m6 3h2" fill="none" stroke="#dfa04a" stroke-width="2.8"/></g></svg>
`}),Zi={"alarm-clock":`focus.late-start`,armchair:`pain.long-static-sitting`,bell:`phone.notification-checking`,"book-open":`learning.reading`,briefcase:`work.workaholism`,brush:`nourishment.tidy-reset`,candy:`smoking.after-meals`,clapperboard:`phone.short-video`,"clipboard-check":`pain.skipping-rehab`,coffee:`food.afternoon-caffeine`,compass:`gambling.chasing`,cookie:`food.stress-snacking`,"cup-soda":`food.sugary-drinks`,droplets:`bfrb.skin`,dumbbell:`movement.strength-training`,"egg-fried":`nourishment.protein-breakfast`,gauge:`pain.boom-bust-activity`,"glass-water":`nourishment.water`,"graduation-cap":`learning.course-lesson`,headphones:`alcohol.stress`,home:`alcohol.alone`,languages:`learning.language`,leaf:`injury-care.gentle-mobility`,mail:`relationships.family-check-in`,"message-circle":`phone.social-checking`,moon:`sleep.wind-down`,"notebook-pen":`mindfulness.journaling`,"pen-line":`focus.perfectionism`,phone:`relationships.call-a-friend`,"piggy-bank":`spending.payday`,puzzle:`learning.skill-practice`,sandwich:`work.working-through-meals`,scissors:`personal-care.hair-trim`,search:`focus.avoiding-deep-work`,"shield-check":`gambling.casino`,soup:`relationships.family-dinner`,sprout:`good.custom.manual`,sun:`sleep.morning-light`,ticket:`gambling.lottery`,"timer-reset":`injury-care.pacing-plan`,"wallet-cards":`spending.impulse`,waves:`mindfulness.breathing-break`,weight:`pain.rushing-lifts`};function Qi(e){return Xi[`../../assets/habits/${Zi[e]??`unloops-preview/icons/${e}`}.svg`]}var $i={smartphone:`phone-clock`,"hand-metal":`fingernails`};function ea({icon:e}){let t=$i[e],n=(t?Xi[`../../assets/habits/${t}.svg`]:Qi(e)).replace(/viewBox="[^"]+"/,`viewBox="-3 -3 70 70"`);return(0,L.jsx)(`img`,{"data-wizard-category-icon":t??e,src:`data:image/svg+xml;charset=utf-8,${encodeURIComponent(n)}`,className:`size-11 shrink-0`,alt:``,draggable:!1})}function ta({icon:e,templateId:t}){let n=t&&Xi[`../../assets/habits/${t}.svg`];if(t&&n&&(t.endsWith(`custom.manual`)||e===E({templateId:t}))){let e=t.startsWith(`sleep.`)||t.startsWith(`mindfulness.`);return(0,L.jsx)(na,{object:n,resting:e})}return(0,L.jsx)(na,{object:Qi(e),resting:e===`bed`||e===`moon`})}function na({object:e,resting:t=!1}){return(0,L.jsxs)(`g`,{transform:`translate(0 1) scale(.96)`,children:[(0,L.jsx)(`image`,{href:`data:image/svg+xml;charset=utf-8,${encodeURIComponent(e)}`,x:`34`,y:`24`,width:`70.4`,height:`70.4`}),(0,L.jsx)(s,{x:1,y:15,width:56,tilt:-14,expression:t?`resting`:`glasses`})]})}function ra(e){let{illustrationId:t,type:n=`bad`}=e;if(t?.startsWith(`icon:`)){let e=D(t,n);if(ne(e)===t)return{icon:e}}else if(t&&ee(t))return{icon:E({templateId:t}),templateId:t};let r=e.icon?.trim()?D(e.icon,n):E({...e,type:n}),i=e.iconSource===`system`||!e.icon?.trim();return!e.templateId&&i&&r===j[n]?{icon:r,templateId:n===`good`?`good.custom.manual`:`custom.manual`}:{icon:r,templateId:e.templateId}}function ia({habit:e,className:t}){let n=ra(e);return(0,L.jsx)(`svg`,{"aria-hidden":`true`,"data-habit-art":n.icon,viewBox:`0 0 100 100`,className:t,fill:`none`,strokeLinecap:`round`,strokeLinejoin:`round`,children:(0,L.jsx)(ta,{...n})})}export{Mt as A,Xt as C,$ as D,zt as E,R as F,F as I,ie as L,B as M,oe as N,Rt as O,se as P,P as R,Jt as S,Ht as T,Vt as _,Yi as a,$t as b,Ai as c,mi as d,fn as f,nn as g,sn as h,ta as i,jt as j,Nt as k,Di as l,cn as m,ea as n,Ni as o,ln as p,na as r,Mi as s,ia as t,Ti as u,Wt as v,Qt as w,Zt as x,Yt as y,N as z};