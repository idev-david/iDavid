const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["assets/PhoneDevice-Bc9dhK_5.js","assets/jsx-runtime-Cltr0gcK.js","assets/three.module-BRWwXI31.js","assets/RoomEnvironment-CU9julQp.js","assets/SoundwaveApp-yfCu38sj.js","assets/SoundwaveApp-dQXqgoHC.css","assets/StakewellApp-C-chq2P_.js","assets/StakewellApp-Ca81JPa7.css","assets/CampingPlanApp-DjSvEKm5.js","assets/CampingPlanApp-BLEYX8Ee.css","assets/ClassBridgeApp-CUbHfVn3.js","assets/ClassBridgeApp-B0m9P5a-.css","assets/DiceRollerApp-BNW7sdJf.js","assets/DiceRollerApp-B82LvGow.css","assets/InvoiceApp-DUPCA0I4.js","assets/InvoiceApp-V70V75lX.css","assets/QRStudioApp-C4QuJv2B.js","assets/QRStudioApp-JnW0co58.css","assets/DashApp-Dypil_ZY.js","assets/DashApp-BSo3xYT7.css","assets/GooeyTextApp-Cuy-j6md.js","assets/GooeyTextApp-D9wEVw3w.css","assets/EventsGuideApp-C5PYnGRj.js","assets/EventsGuideApp-BXL-cTPd.css","assets/VideoConverterApp-CICeeLGK.js","assets/VideoConverterApp-CtLT156g.css","assets/YoutubeDownloaderApp-Aa4DvdYt.js","assets/YoutubeDownloaderApp-CIvtcUMi.css","assets/DoodleQrApp-CooU2yhB.js","assets/DoodleQrApp-ZxqqZSUY.css"])))=>i.map(i=>d[i]);
import{i as e,n as t,r as n,t as r}from"./jsx-runtime-Cltr0gcK.js";import{$ as i,A as a,B as o,C as s,Ct as c,D as l,Dt as u,E as d,Et as f,F as p,G as m,H as h,I as g,J as _,K as v,L as y,M as b,N as x,O as S,Ot as C,P as w,Q as T,R as E,S as D,St as O,T as k,Tt as A,U as j,V as M,W as N,X as P,Y as F,Z as ee,_ as te,_t as I,a as ne,at as L,b as R,bt as re,c as ie,ct as ae,d as oe,dt as z,et as se,f as ce,ft as le,g as ue,gt as de,h as fe,ht as pe,i as me,it as he,j as ge,k as _e,l as ve,lt as ye,m as be,mt as xe,n as Se,nt as Ce,o as we,ot as B,p as Te,pt as Ee,q as De,r as Oe,rt as ke,s as Ae,st as je,t as Me,tt as Ne,u as Pe,ut as Fe,v as Ie,vt as Le,w as Re,wt as ze,x as Be,xt as Ve,y as He,yt as Ue,z as We}from"./single-value-vljokN-b.js";(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))n(e);new MutationObserver(e=>{for(let t of e)if(t.type===`childList`)for(let e of t.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&n(e)}).observe(document,{childList:!0,subtree:!0});function t(e){let t={};return e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),t.credentials=e.crossOrigin===`use-credentials`?`include`:e.crossOrigin===`anonymous`?`omit`:`same-origin`,t}function n(e){if(e.ep)return;e.ep=!0;let n=t(e);fetch(e.href,n)}})();var Ge=n((e=>{function t(e,t){var n=e.length;e.push(t);a:for(;0<n;){var r=n-1>>>1,a=e[r];if(0<i(a,t))e[r]=t,e[n]=a,n=r;else break a}}function n(e){return e.length===0?null:e[0]}function r(e){if(e.length===0)return null;var t=e[0],n=e.pop();if(n!==t){e[0]=n;a:for(var r=0,a=e.length,o=a>>>1;r<o;){var s=2*(r+1)-1,c=e[s],l=s+1,u=e[l];if(0>i(c,n))l<a&&0>i(u,c)?(e[r]=u,e[l]=n,r=l):(e[r]=c,e[s]=n,r=s);else if(l<a&&0>i(u,n))e[r]=u,e[l]=n,r=l;else break a}}return t}function i(e,t){var n=e.sortIndex-t.sortIndex;return n===0?e.id-t.id:n}if(e.unstable_now=void 0,typeof performance==`object`&&typeof performance.now==`function`){var a=performance;e.unstable_now=function(){return a.now()}}else{var o=Date,s=o.now();e.unstable_now=function(){return o.now()-s}}var c=[],l=[],u=1,d=null,f=3,p=!1,m=!1,h=!1,g=!1,_=typeof setTimeout==`function`?setTimeout:null,v=typeof clearTimeout==`function`?clearTimeout:null,y=typeof setImmediate<`u`?setImmediate:null;function b(e){for(var i=n(l);i!==null;){if(i.callback===null)r(l);else if(i.startTime<=e)r(l),i.sortIndex=i.expirationTime,t(c,i);else break;i=n(l)}}function x(e){if(h=!1,b(e),!m){if(n(c)!==null)m=!0,S||(S=!0,O());else{var t=n(l);t!==null&&j(x,t.startTime-e)}}}var S=!1,C=-1,w=5,T=-1;function E(){return g?!0:!(e.unstable_now()-T<w)}function D(){if(g=!1,S){var t=e.unstable_now();T=t;var i=!0;try{a:{m=!1,h&&(h=!1,v(C),C=-1),p=!0;var a=f;try{b:{for(b(t),d=n(c);d!==null&&!(d.expirationTime>t&&E());){var o=d.callback;if(typeof o==`function`){d.callback=null,f=d.priorityLevel;var s=o(d.expirationTime<=t);if(t=e.unstable_now(),typeof s==`function`){d.callback=s,b(t),i=!0;break b}d===n(c)&&r(c),b(t)}else r(c);d=n(c)}if(d!==null)i=!0;else{var u=n(l);u!==null&&j(x,u.startTime-t),i=!1}}break a}finally{d=null,f=a,p=!1}i=void 0}}finally{i?O():S=!1}}}var O;if(typeof y==`function`)O=function(){y(D)};else if(typeof MessageChannel<`u`){var k=new MessageChannel,A=k.port2;k.port1.onmessage=D,O=function(){A.postMessage(null)}}else O=function(){_(D,0)};function j(t,n){C=_(function(){t(e.unstable_now())},n)}e.unstable_IdlePriority=5,e.unstable_ImmediatePriority=1,e.unstable_LowPriority=4,e.unstable_NormalPriority=3,e.unstable_Profiling=null,e.unstable_UserBlockingPriority=2,e.unstable_cancelCallback=function(e){e.callback=null},e.unstable_forceFrameRate=function(e){0>e||125<e?console.error(`forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported`):w=0<e?Math.floor(1e3/e):5},e.unstable_getCurrentPriorityLevel=function(){return f},e.unstable_next=function(e){switch(f){case 1:case 2:case 3:var t=3;break;default:t=f}var n=f;f=t;try{return e()}finally{f=n}},e.unstable_requestPaint=function(){g=!0},e.unstable_runWithPriority=function(e,t){switch(e){case 1:case 2:case 3:case 4:case 5:break;default:e=3}var n=f;f=e;try{return t()}finally{f=n}},e.unstable_scheduleCallback=function(r,i,a){var o=e.unstable_now();switch(typeof a==`object`&&a?(a=a.delay,a=typeof a==`number`&&0<a?o+a:o):a=o,r){case 1:var s=-1;break;case 2:s=250;break;case 5:s=1073741823;break;case 4:s=1e4;break;default:s=5e3}return s=a+s,r={id:u++,callback:i,priorityLevel:r,startTime:a,expirationTime:s,sortIndex:-1},a>o?(r.sortIndex=a,t(l,r),n(c)===null&&r===n(l)&&(h?(v(C),C=-1):h=!0,j(x,a-o))):(r.sortIndex=s,t(c,r),m||p||(m=!0,S||(S=!0,O()))),r},e.unstable_shouldYield=E,e.unstable_wrapCallback=function(e){var t=f;return function(){var n=f;f=t;try{return e.apply(this,arguments)}finally{f=n}}}})),Ke=n(((e,t)=>{t.exports=Ge()})),qe=n((e=>{var n=t();function r(e){var t=`https://react.dev/errors/`+e;if(1<arguments.length){t+=`?args[]=`+encodeURIComponent(arguments[1]);for(var n=2;n<arguments.length;n++)t+=`&args[]=`+encodeURIComponent(arguments[n])}return`Minified React error #`+e+`; visit `+t+` for the full message or use the non-minified dev environment for full errors and additional helpful warnings.`}function i(){}var a={d:{f:i,r:function(){throw Error(r(522))},D:i,C:i,L:i,m:i,X:i,S:i,M:i},p:0,findDOMNode:null},o=Symbol.for(`react.portal`);function s(e,t,n){var r=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:o,key:r==null?null:``+r,children:e,containerInfo:t,implementation:n}}var c=n.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;function l(e,t){if(e===`font`)return``;if(typeof t==`string`)return t===`use-credentials`?t:``}e.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=a,e.createPortal=function(e,t){var n=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!t||t.nodeType!==1&&t.nodeType!==9&&t.nodeType!==11)throw Error(r(299));return s(e,t,null,n)},e.flushSync=function(e){var t=c.T,n=a.p;try{if(c.T=null,a.p=2,e)return e()}finally{c.T=t,a.p=n,a.d.f()}},e.preconnect=function(e,t){typeof e==`string`&&(t?(t=t.crossOrigin,t=typeof t==`string`?t===`use-credentials`?t:``:void 0):t=null,a.d.C(e,t))},e.prefetchDNS=function(e){typeof e==`string`&&a.d.D(e)},e.preinit=function(e,t){if(typeof e==`string`&&t&&typeof t.as==`string`){var n=t.as,r=l(n,t.crossOrigin),i=typeof t.integrity==`string`?t.integrity:void 0,o=typeof t.fetchPriority==`string`?t.fetchPriority:void 0;n===`style`?a.d.S(e,typeof t.precedence==`string`?t.precedence:void 0,{crossOrigin:r,integrity:i,fetchPriority:o}):n===`script`&&a.d.X(e,{crossOrigin:r,integrity:i,fetchPriority:o,nonce:typeof t.nonce==`string`?t.nonce:void 0})}},e.preinitModule=function(e,t){if(typeof e==`string`){if(typeof t==`object`&&t){if(t.as==null||t.as===`script`){var n=l(t.as,t.crossOrigin);a.d.M(e,{crossOrigin:n,integrity:typeof t.integrity==`string`?t.integrity:void 0,nonce:typeof t.nonce==`string`?t.nonce:void 0})}}else t??a.d.M(e)}},e.preload=function(e,t){if(typeof e==`string`&&typeof t==`object`&&t&&typeof t.as==`string`){var n=t.as,r=l(n,t.crossOrigin);a.d.L(e,n,{crossOrigin:r,integrity:typeof t.integrity==`string`?t.integrity:void 0,nonce:typeof t.nonce==`string`?t.nonce:void 0,type:typeof t.type==`string`?t.type:void 0,fetchPriority:typeof t.fetchPriority==`string`?t.fetchPriority:void 0,referrerPolicy:typeof t.referrerPolicy==`string`?t.referrerPolicy:void 0,imageSrcSet:typeof t.imageSrcSet==`string`?t.imageSrcSet:void 0,imageSizes:typeof t.imageSizes==`string`?t.imageSizes:void 0,media:typeof t.media==`string`?t.media:void 0})}},e.preloadModule=function(e,t){if(typeof e==`string`){if(t){var n=l(t.as,t.crossOrigin);a.d.m(e,{as:typeof t.as==`string`&&t.as!==`script`?t.as:void 0,crossOrigin:n,integrity:typeof t.integrity==`string`?t.integrity:void 0})}else a.d.m(e)}},e.requestFormReset=function(e){a.d.r(e)},e.unstable_batchedUpdates=function(e,t){return e(t)},e.useFormState=function(e,t,n){return c.H.useFormState(e,t,n)},e.useFormStatus=function(){return c.H.useHostTransitionStatus()},e.version=`19.2.8`})),Je=n(((e,t)=>{function n(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>`u`||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!=`function`))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(n)}catch(e){console.error(e)}}n(),t.exports=qe()})),Ye=n((e=>{var n=Ke(),r=t(),i=Je();function a(e){var t=`https://react.dev/errors/`+e;if(1<arguments.length){t+=`?args[]=`+encodeURIComponent(arguments[1]);for(var n=2;n<arguments.length;n++)t+=`&args[]=`+encodeURIComponent(arguments[n])}return`Minified React error #`+e+`; visit `+t+` for the full message or use the non-minified dev environment for full errors and additional helpful warnings.`}function o(e){return!(!e||e.nodeType!==1&&e.nodeType!==9&&e.nodeType!==11)}function s(e){var t=e,n=e;if(e.alternate)for(;t.return;)t=t.return;else{e=t;do t=e,t.flags&4098&&(n=t.return),e=t.return;while(e)}return t.tag===3?n:null}function c(e){if(e.tag===13){var t=e.memoizedState;if(t===null&&(e=e.alternate,e!==null&&(t=e.memoizedState)),t!==null)return t.dehydrated}return null}function l(e){if(e.tag===31){var t=e.memoizedState;if(t===null&&(e=e.alternate,e!==null&&(t=e.memoizedState)),t!==null)return t.dehydrated}return null}function u(e){if(s(e)!==e)throw Error(a(188))}function d(e){var t=e.alternate;if(!t){if(t=s(e),t===null)throw Error(a(188));return t===e?e:null}for(var n=e,r=t;;){var i=n.return;if(i===null)break;var o=i.alternate;if(o===null){if(r=i.return,r!==null){n=r;continue}break}if(i.child===o.child){for(o=i.child;o;){if(o===n)return u(i),e;if(o===r)return u(i),t;o=o.sibling}throw Error(a(188))}if(n.return!==r.return)n=i,r=o;else{for(var c=!1,l=i.child;l;){if(l===n){c=!0,n=i,r=o;break}if(l===r){c=!0,r=i,n=o;break}l=l.sibling}if(!c){for(l=o.child;l;){if(l===n){c=!0,n=o,r=i;break}if(l===r){c=!0,r=o,n=i;break}l=l.sibling}if(!c)throw Error(a(189))}}if(n.alternate!==r)throw Error(a(190))}if(n.tag!==3)throw Error(a(188));return n.stateNode.current===n?e:t}function f(e){var t=e.tag;if(t===5||t===26||t===27||t===6)return e;for(e=e.child;e!==null;){if(t=f(e),t!==null)return t;e=e.sibling}return null}var p=Object.assign,m=Symbol.for(`react.element`),h=Symbol.for(`react.transitional.element`),g=Symbol.for(`react.portal`),_=Symbol.for(`react.fragment`),v=Symbol.for(`react.strict_mode`),y=Symbol.for(`react.profiler`),b=Symbol.for(`react.consumer`),x=Symbol.for(`react.context`),S=Symbol.for(`react.forward_ref`),C=Symbol.for(`react.suspense`),w=Symbol.for(`react.suspense_list`),T=Symbol.for(`react.memo`),E=Symbol.for(`react.lazy`),D=Symbol.for(`react.activity`),O=Symbol.for(`react.memo_cache_sentinel`),k=Symbol.iterator;function A(e){return typeof e!=`object`||!e?null:(e=k&&e[k]||e[`@@iterator`],typeof e==`function`?e:null)}var j=Symbol.for(`react.client.reference`);function M(e){if(e==null)return null;if(typeof e==`function`)return e.$$typeof===j?null:e.displayName||e.name||null;if(typeof e==`string`)return e;switch(e){case _:return`Fragment`;case y:return`Profiler`;case v:return`StrictMode`;case C:return`Suspense`;case w:return`SuspenseList`;case D:return`Activity`}if(typeof e==`object`)switch(e.$$typeof){case g:return`Portal`;case x:return e.displayName||`Context`;case b:return(e._context.displayName||`Context`)+`.Consumer`;case S:var t=e.render;return e=e.displayName,e||=(e=t.displayName||t.name||``,e===``?`ForwardRef`:`ForwardRef(`+e+`)`),e;case T:return t=e.displayName||null,t===null?M(e.type)||`Memo`:t;case E:t=e._payload,e=e._init;try{return M(e(t))}catch{}}return null}var N=Array.isArray,P=r.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,F=i.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,ee={pending:!1,data:null,method:null,action:null},te=[],I=-1;function ne(e){return{current:e}}function L(e){0>I||(e.current=te[I],te[I]=null,I--)}function R(e,t){I++,te[I]=e.current,e.current=t}var re=ne(null),ie=ne(null),ae=ne(null),oe=ne(null);function z(e,t){switch(R(ae,t),R(ie,e),R(re,null),t.nodeType){case 9:case 11:e=(e=t.documentElement)&&(e=e.namespaceURI)?Hd(e):0;break;default:if(e=t.tagName,t=t.namespaceURI)t=Hd(t),e=Ud(t,e);else switch(e){case`svg`:e=1;break;case`math`:e=2;break;default:e=0}}L(re),R(re,e)}function se(){L(re),L(ie),L(ae)}function ce(e){e.memoizedState!==null&&R(oe,e);var t=re.current,n=Ud(t,e.type);t!==n&&(R(ie,e),R(re,n))}function le(e){ie.current===e&&(L(re),L(ie)),oe.current===e&&(L(oe),Qf._currentValue=ee)}var ue,de;function fe(e){if(ue===void 0)try{throw Error()}catch(e){var t=e.stack.trim().match(/\n( *(at )?)/);ue=t&&t[1]||``,de=-1<e.stack.indexOf(`
    at`)?` (<anonymous>)`:-1<e.stack.indexOf(`@`)?`@unknown:0:0`:``}return`
`+ue+e+de}var pe=!1;function me(e,t){if(!e||pe)return``;pe=!0;var n=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{var r={DetermineComponentFrameRoot:function(){try{if(t){var n=function(){throw Error()};if(Object.defineProperty(n.prototype,"props",{set:function(){throw Error()}}),typeof Reflect==`object`&&Reflect.construct){try{Reflect.construct(n,[])}catch(e){var r=e}Reflect.construct(e,[],n)}else{try{n.call()}catch(e){r=e}e.call(n.prototype)}}else{try{throw Error()}catch(e){r=e}(n=e())&&typeof n.catch==`function`&&n.catch(function(){})}}catch(e){if(e&&r&&typeof e.stack==`string`)return[e.stack,r.stack]}return[null,null]}};r.DetermineComponentFrameRoot.displayName=`DetermineComponentFrameRoot`;var i=Object.getOwnPropertyDescriptor(r.DetermineComponentFrameRoot,`name`);i&&i.configurable&&Object.defineProperty(r.DetermineComponentFrameRoot,"name",{value:`DetermineComponentFrameRoot`});var a=r.DetermineComponentFrameRoot(),o=a[0],s=a[1];if(o&&s){var c=o.split(`
`),l=s.split(`
`);for(i=r=0;r<c.length&&!c[r].includes(`DetermineComponentFrameRoot`);)r++;for(;i<l.length&&!l[i].includes(`DetermineComponentFrameRoot`);)i++;if(r===c.length||i===l.length)for(r=c.length-1,i=l.length-1;1<=r&&0<=i&&c[r]!==l[i];)i--;for(;1<=r&&0<=i;r--,i--)if(c[r]!==l[i]){if(r!==1||i!==1)do if(r--,i--,0>i||c[r]!==l[i]){var u=`
`+c[r].replace(` at new `,` at `);return e.displayName&&u.includes(`<anonymous>`)&&(u=u.replace(`<anonymous>`,e.displayName)),u}while(1<=r&&0<=i);break}}}finally{pe=!1,Error.prepareStackTrace=n}return(n=e?e.displayName||e.name:``)?fe(n):``}function he(e,t){switch(e.tag){case 26:case 27:case 5:return fe(e.type);case 16:return fe(`Lazy`);case 13:return e.child!==t&&t!==null?fe(`Suspense Fallback`):fe(`Suspense`);case 19:return fe(`SuspenseList`);case 0:case 15:return me(e.type,!1);case 11:return me(e.type.render,!1);case 1:return me(e.type,!0);case 31:return fe(`Activity`);default:return``}}function ge(e){try{var t=``,n=null;do t+=he(e,n),n=e,e=e.return;while(e);return t}catch(e){return`
Error generating stack: `+e.message+`
`+e.stack}}var _e=Object.prototype.hasOwnProperty,ve=n.unstable_scheduleCallback,ye=n.unstable_cancelCallback,be=n.unstable_shouldYield,xe=n.unstable_requestPaint,Se=n.unstable_now,Ce=n.unstable_getCurrentPriorityLevel,we=n.unstable_ImmediatePriority,B=n.unstable_UserBlockingPriority,Te=n.unstable_NormalPriority,Ee=n.unstable_LowPriority,De=n.unstable_IdlePriority,Oe=n.log,ke=n.unstable_setDisableYieldValue,Ae=null,je=null;function Me(e){if(typeof Oe==`function`&&ke(e),je&&typeof je.setStrictMode==`function`)try{je.setStrictMode(Ae,e)}catch{}}var Ne=Math.clz32?Math.clz32:Ie,Pe=Math.log,Fe=Math.LN2;function Ie(e){return e>>>=0,e===0?32:31-(Pe(e)/Fe|0)|0}var Le=256,Re=262144,ze=4194304;function Be(e){var t=e&42;if(t!==0)return t;switch(e&-e){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:return 64;case 128:return 128;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:return e&261888;case 262144:case 524288:case 1048576:case 2097152:return e&3932160;case 4194304:case 8388608:case 16777216:case 33554432:return e&62914560;case 67108864:return 67108864;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 0;default:return e}}function Ve(e,t,n){var r=e.pendingLanes;if(r===0)return 0;var i=0,a=e.suspendedLanes,o=e.pingedLanes;e=e.warmLanes;var s=r&134217727;return s===0?(s=r&~a,s===0?o===0?n||(n=r&~e,n!==0&&(i=Be(n))):i=Be(o):i=Be(s)):(r=s&~a,r===0?(o&=s,o===0?n||(n=s&~e,n!==0&&(i=Be(n))):i=Be(o)):i=Be(r)),i===0?0:t!==0&&t!==i&&(t&a)===0&&(a=i&-i,n=t&-t,a>=n||a===32&&n&4194048)?t:i}function He(e,t){return(e.pendingLanes&~(e.suspendedLanes&~e.pingedLanes)&t)===0}function Ue(e,t){switch(e){case 1:case 2:case 4:case 8:case 64:return t+250;case 16:case 32:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return t+5e3;case 4194304:case 8388608:case 16777216:case 33554432:return-1;case 67108864:case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function We(){var e=ze;return ze<<=1,!(ze&62914560)&&(ze=4194304),e}function Ge(e){for(var t=[],n=0;31>n;n++)t.push(e);return t}function qe(e,t){e.pendingLanes|=t,t!==268435456&&(e.suspendedLanes=0,e.pingedLanes=0,e.warmLanes=0)}function Ye(e,t,n,r,i,a){var o=e.pendingLanes;e.pendingLanes=n,e.suspendedLanes=0,e.pingedLanes=0,e.warmLanes=0,e.expiredLanes&=n,e.entangledLanes&=n,e.errorRecoveryDisabledLanes&=n,e.shellSuspendCounter=0;var s=e.entanglements,c=e.expirationTimes,l=e.hiddenUpdates;for(n=o&~n;0<n;){var u=31-Ne(n),d=1<<u;s[u]=0,c[u]=-1;var f=l[u];if(f!==null)for(l[u]=null,u=0;u<f.length;u++){var p=f[u];p!==null&&(p.lane&=-536870913)}n&=~d}r!==0&&Xe(e,r,0),a!==0&&i===0&&e.tag!==0&&(e.suspendedLanes|=a&~(o&~t))}function Xe(e,t,n){e.pendingLanes|=t,e.suspendedLanes&=~t;var r=31-Ne(t);e.entangledLanes|=t,e.entanglements[r]=e.entanglements[r]|1073741824|n&261930}function V(e,t){var n=e.entangledLanes|=t;for(e=e.entanglements;n;){var r=31-Ne(n),i=1<<r;i&t|e[r]&t&&(e[r]|=t),n&=~i}}function Ze(e,t){var n=t&-t;return n=n&42?1:Qe(n),(n&(e.suspendedLanes|t))===0?n:0}function Qe(e){switch(e){case 2:e=1;break;case 8:e=4;break;case 32:e=16;break;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:e=128;break;case 268435456:e=134217728;break;default:e=0}return e}function $e(e){return e&=-e,2<e?8<e?e&134217727?32:268435456:8:2}function et(){var e=F.p;return e===0?(e=window.event,e===void 0?32:mp(e.type)):e}function tt(e,t){var n=F.p;try{return F.p=e,t()}finally{F.p=n}}var nt=Math.random().toString(36).slice(2),rt=`__reactFiber$`+nt,it=`__reactProps$`+nt,at=`__reactContainer$`+nt,ot=`__reactEvents$`+nt,st=`__reactListeners$`+nt,ct=`__reactHandles$`+nt,lt=`__reactResources$`+nt,ut=`__reactMarker$`+nt;function dt(e){delete e[rt],delete e[it],delete e[ot],delete e[st],delete e[ct]}function ft(e){var t=e[rt];if(t)return t;for(var n=e.parentNode;n;){if(t=n[at]||n[rt]){if(n=t.alternate,t.child!==null||n!==null&&n.child!==null)for(e=ff(e);e!==null;){if(n=e[rt])return n;e=ff(e)}return t}e=n,n=e.parentNode}return null}function pt(e){if(e=e[rt]||e[at]){var t=e.tag;if(t===5||t===6||t===13||t===31||t===26||t===27||t===3)return e}return null}function mt(e){var t=e.tag;if(t===5||t===26||t===27||t===6)return e.stateNode;throw Error(a(33))}function ht(e){var t=e[lt];return t||=e[lt]={hoistableStyles:new Map,hoistableScripts:new Map},t}function gt(e){e[ut]=!0}var _t=new Set,vt={};function yt(e,t){bt(e,t),bt(e+`Capture`,t)}function bt(e,t){for(vt[e]=t,e=0;e<t.length;e++)_t.add(t[e])}var xt=RegExp(`^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$`),St={},Ct={};function wt(e){return _e.call(Ct,e)?!0:_e.call(St,e)?!1:xt.test(e)?Ct[e]=!0:(St[e]=!0,!1)}function Tt(e,t,n){if(wt(t)){if(n===null)e.removeAttribute(t);else{switch(typeof n){case`undefined`:case`function`:case`symbol`:e.removeAttribute(t);return;case`boolean`:var r=t.toLowerCase().slice(0,5);if(r!==`data-`&&r!==`aria-`){e.removeAttribute(t);return}}e.setAttribute(t,``+n)}}}function Et(e,t,n){if(n===null)e.removeAttribute(t);else{switch(typeof n){case`undefined`:case`function`:case`symbol`:case`boolean`:e.removeAttribute(t);return}e.setAttribute(t,``+n)}}function Dt(e,t,n,r){if(r===null)e.removeAttribute(n);else{switch(typeof r){case`undefined`:case`function`:case`symbol`:case`boolean`:e.removeAttribute(n);return}e.setAttributeNS(t,n,``+r)}}function Ot(e){switch(typeof e){case`bigint`:case`boolean`:case`number`:case`string`:case`undefined`:return e;case`object`:return e;default:return``}}function kt(e){var t=e.type;return(e=e.nodeName)&&e.toLowerCase()===`input`&&(t===`checkbox`||t===`radio`)}function At(e,t,n){var r=Object.getOwnPropertyDescriptor(e.constructor.prototype,t);if(!e.hasOwnProperty(t)&&r!==void 0&&typeof r.get==`function`&&typeof r.set==`function`){var i=r.get,a=r.set;return Object.defineProperty(e,t,{configurable:!0,get:function(){return i.call(this)},set:function(e){n=``+e,a.call(this,e)}}),Object.defineProperty(e,t,{enumerable:r.enumerable}),{getValue:function(){return n},setValue:function(e){n=``+e},stopTracking:function(){e._valueTracker=null,delete e[t]}}}}function jt(e){if(!e._valueTracker){var t=kt(e)?`checked`:`value`;e._valueTracker=At(e,t,``+e[t])}}function Mt(e){if(!e)return!1;var t=e._valueTracker;if(!t)return!0;var n=t.getValue(),r=``;return e&&(r=kt(e)?e.checked?`true`:`false`:e.value),e=r,e!==n&&(t.setValue(e),!0)}function Nt(e){if(e||=typeof document<`u`?document:void 0,e===void 0)return null;try{return e.activeElement||e.body}catch{return e.body}}var Pt=/[\n"\\]/g;function Ft(e){return e.replace(Pt,function(e){return`\\`+e.charCodeAt(0).toString(16)+` `})}function It(e,t,n,r,i,a,o,s){e.name=``,o!=null&&typeof o!=`function`&&typeof o!=`symbol`&&typeof o!=`boolean`?e.type=o:e.removeAttribute(`type`),t==null?o!==`submit`&&o!==`reset`||e.removeAttribute(`value`):o===`number`?(t===0&&e.value===``||e.value!=t)&&(e.value=``+Ot(t)):e.value!==``+Ot(t)&&(e.value=``+Ot(t)),t==null?n==null?r!=null&&e.removeAttribute(`value`):Rt(e,o,Ot(n)):Rt(e,o,Ot(t)),i==null&&a!=null&&(e.defaultChecked=!!a),i!=null&&(e.checked=i&&typeof i!=`function`&&typeof i!=`symbol`),s!=null&&typeof s!=`function`&&typeof s!=`symbol`&&typeof s!=`boolean`?e.name=``+Ot(s):e.removeAttribute(`name`)}function Lt(e,t,n,r,i,a,o,s){if(a!=null&&typeof a!=`function`&&typeof a!=`symbol`&&typeof a!=`boolean`&&(e.type=a),t!=null||n!=null){if(!(a!==`submit`&&a!==`reset`||t!=null)){jt(e);return}n=n==null?``:``+Ot(n),t=t==null?n:``+Ot(t),s||t===e.value||(e.value=t),e.defaultValue=t}r??=i,r=typeof r!=`function`&&typeof r!=`symbol`&&!!r,e.checked=s?e.checked:!!r,e.defaultChecked=!!r,o!=null&&typeof o!=`function`&&typeof o!=`symbol`&&typeof o!=`boolean`&&(e.name=o),jt(e)}function Rt(e,t,n){t===`number`&&Nt(e.ownerDocument)===e||e.defaultValue===``+n||(e.defaultValue=``+n)}function zt(e,t,n,r){if(e=e.options,t){t={};for(var i=0;i<n.length;i++)t[`$`+n[i]]=!0;for(n=0;n<e.length;n++)i=t.hasOwnProperty(`$`+e[n].value),e[n].selected!==i&&(e[n].selected=i),i&&r&&(e[n].defaultSelected=!0)}else{for(n=``+Ot(n),t=null,i=0;i<e.length;i++){if(e[i].value===n){e[i].selected=!0,r&&(e[i].defaultSelected=!0);return}t!==null||e[i].disabled||(t=e[i])}t!==null&&(t.selected=!0)}}function Bt(e,t,n){if(t!=null&&(t=``+Ot(t),t!==e.value&&(e.value=t),n==null)){e.defaultValue!==t&&(e.defaultValue=t);return}e.defaultValue=n==null?``:``+Ot(n)}function Vt(e,t,n,r){if(t==null){if(r!=null){if(n!=null)throw Error(a(92));if(N(r)){if(1<r.length)throw Error(a(93));r=r[0]}n=r}n??=``,t=n}n=Ot(t),e.defaultValue=n,r=e.textContent,r===n&&r!==``&&r!==null&&(e.value=r),jt(e)}function Ht(e,t){if(t){var n=e.firstChild;if(n&&n===e.lastChild&&n.nodeType===3){n.nodeValue=t;return}}e.textContent=t}var Ut=new Set(`animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp`.split(` `));function Wt(e,t,n){var r=t.indexOf(`--`)===0;n==null||typeof n==`boolean`||n===``?r?e.setProperty(t,``):t===`float`?e.cssFloat=``:e[t]=``:r?e.setProperty(t,n):typeof n!=`number`||n===0||Ut.has(t)?t===`float`?e.cssFloat=n:e[t]=(``+n).trim():e[t]=n+`px`}function Gt(e,t,n){if(t!=null&&typeof t!=`object`)throw Error(a(62));if(e=e.style,n!=null){for(var r in n)!n.hasOwnProperty(r)||t!=null&&t.hasOwnProperty(r)||(r.indexOf(`--`)===0?e.setProperty(r,``):r===`float`?e.cssFloat=``:e[r]=``);for(var i in t)r=t[i],t.hasOwnProperty(i)&&n[i]!==r&&Wt(e,i,r)}else for(var o in t)t.hasOwnProperty(o)&&Wt(e,o,t[o])}function Kt(e){if(e.indexOf(`-`)===-1)return!1;switch(e){case`annotation-xml`:case`color-profile`:case`font-face`:case`font-face-src`:case`font-face-uri`:case`font-face-format`:case`font-face-name`:case`missing-glyph`:return!1;default:return!0}}var qt=new Map([[`acceptCharset`,`accept-charset`],[`htmlFor`,`for`],[`httpEquiv`,`http-equiv`],[`crossOrigin`,`crossorigin`],[`accentHeight`,`accent-height`],[`alignmentBaseline`,`alignment-baseline`],[`arabicForm`,`arabic-form`],[`baselineShift`,`baseline-shift`],[`capHeight`,`cap-height`],[`clipPath`,`clip-path`],[`clipRule`,`clip-rule`],[`colorInterpolation`,`color-interpolation`],[`colorInterpolationFilters`,`color-interpolation-filters`],[`colorProfile`,`color-profile`],[`colorRendering`,`color-rendering`],[`dominantBaseline`,`dominant-baseline`],[`enableBackground`,`enable-background`],[`fillOpacity`,`fill-opacity`],[`fillRule`,`fill-rule`],[`floodColor`,`flood-color`],[`floodOpacity`,`flood-opacity`],[`fontFamily`,`font-family`],[`fontSize`,`font-size`],[`fontSizeAdjust`,`font-size-adjust`],[`fontStretch`,`font-stretch`],[`fontStyle`,`font-style`],[`fontVariant`,`font-variant`],[`fontWeight`,`font-weight`],[`glyphName`,`glyph-name`],[`glyphOrientationHorizontal`,`glyph-orientation-horizontal`],[`glyphOrientationVertical`,`glyph-orientation-vertical`],[`horizAdvX`,`horiz-adv-x`],[`horizOriginX`,`horiz-origin-x`],[`imageRendering`,`image-rendering`],[`letterSpacing`,`letter-spacing`],[`lightingColor`,`lighting-color`],[`markerEnd`,`marker-end`],[`markerMid`,`marker-mid`],[`markerStart`,`marker-start`],[`overlinePosition`,`overline-position`],[`overlineThickness`,`overline-thickness`],[`paintOrder`,`paint-order`],[`panose-1`,`panose-1`],[`pointerEvents`,`pointer-events`],[`renderingIntent`,`rendering-intent`],[`shapeRendering`,`shape-rendering`],[`stopColor`,`stop-color`],[`stopOpacity`,`stop-opacity`],[`strikethroughPosition`,`strikethrough-position`],[`strikethroughThickness`,`strikethrough-thickness`],[`strokeDasharray`,`stroke-dasharray`],[`strokeDashoffset`,`stroke-dashoffset`],[`strokeLinecap`,`stroke-linecap`],[`strokeLinejoin`,`stroke-linejoin`],[`strokeMiterlimit`,`stroke-miterlimit`],[`strokeOpacity`,`stroke-opacity`],[`strokeWidth`,`stroke-width`],[`textAnchor`,`text-anchor`],[`textDecoration`,`text-decoration`],[`textRendering`,`text-rendering`],[`transformOrigin`,`transform-origin`],[`underlinePosition`,`underline-position`],[`underlineThickness`,`underline-thickness`],[`unicodeBidi`,`unicode-bidi`],[`unicodeRange`,`unicode-range`],[`unitsPerEm`,`units-per-em`],[`vAlphabetic`,`v-alphabetic`],[`vHanging`,`v-hanging`],[`vIdeographic`,`v-ideographic`],[`vMathematical`,`v-mathematical`],[`vectorEffect`,`vector-effect`],[`vertAdvY`,`vert-adv-y`],[`vertOriginX`,`vert-origin-x`],[`vertOriginY`,`vert-origin-y`],[`wordSpacing`,`word-spacing`],[`writingMode`,`writing-mode`],[`xmlnsXlink`,`xmlns:xlink`],[`xHeight`,`x-height`]]),Jt=/^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i;function Yt(e){return Jt.test(``+e)?`javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')`:e}function Xt(){}var Zt=null;function Qt(e){return e=e.target||e.srcElement||window,e.correspondingUseElement&&(e=e.correspondingUseElement),e.nodeType===3?e.parentNode:e}var $t=null,en=null;function tn(e){var t=pt(e);if(t&&(e=t.stateNode)){var n=e[it]||null;a:switch(e=t.stateNode,t.type){case`input`:if(It(e,n.value,n.defaultValue,n.defaultValue,n.checked,n.defaultChecked,n.type,n.name),t=n.name,n.type===`radio`&&t!=null){for(n=e;n.parentNode;)n=n.parentNode;for(n=n.querySelectorAll(`input[name="`+Ft(``+t)+`"][type="radio"]`),t=0;t<n.length;t++){var r=n[t];if(r!==e&&r.form===e.form){var i=r[it]||null;if(!i)throw Error(a(90));It(r,i.value,i.defaultValue,i.defaultValue,i.checked,i.defaultChecked,i.type,i.name)}}for(t=0;t<n.length;t++)r=n[t],r.form===e.form&&Mt(r)}break a;case`textarea`:Bt(e,n.value,n.defaultValue);break a;case`select`:t=n.value,t!=null&&zt(e,!!n.multiple,t,!1)}}}var nn=!1;function rn(e,t,n){if(nn)return e(t,n);nn=!0;try{return e(t)}finally{if(nn=!1,($t!==null||en!==null)&&(yu(),$t&&(t=$t,e=en,en=$t=null,tn(t),e)))for(t=0;t<e.length;t++)tn(e[t])}}function an(e,t){var n=e.stateNode;if(n===null)return null;var r=n[it]||null;if(r===null)return null;n=r[t];a:switch(t){case`onClick`:case`onClickCapture`:case`onDoubleClick`:case`onDoubleClickCapture`:case`onMouseDown`:case`onMouseDownCapture`:case`onMouseMove`:case`onMouseMoveCapture`:case`onMouseUp`:case`onMouseUpCapture`:case`onMouseEnter`:(r=!r.disabled)||(e=e.type,r=e!==`button`&&e!==`input`&&e!==`select`&&e!==`textarea`),e=!r;break a;default:e=!1}if(e)return null;if(n&&typeof n!=`function`)throw Error(a(231,t,typeof n));return n}var on=!(typeof window>`u`||window.document===void 0||window.document.createElement===void 0),sn=!1;if(on)try{var cn={};Object.defineProperty(cn,"passive",{get:function(){sn=!0}}),window.addEventListener(`test`,cn,cn),window.removeEventListener(`test`,cn,cn)}catch{sn=!1}var ln=null,un=null,dn=null;function fn(){if(dn)return dn;var e,t=un,n=t.length,r,i=`value`in ln?ln.value:ln.textContent,a=i.length;for(e=0;e<n&&t[e]===i[e];e++);var o=n-e;for(r=1;r<=o&&t[n-r]===i[a-r];r++);return dn=i.slice(e,1<r?1-r:void 0)}function pn(e){var t=e.keyCode;return`charCode`in e?(e=e.charCode,e===0&&t===13&&(e=13)):e=t,e===10&&(e=13),32<=e||e===13?e:0}function mn(){return!0}function hn(){return!1}function gn(e){function t(t,n,r,i,a){for(var o in this._reactName=t,this._targetInst=r,this.type=n,this.nativeEvent=i,this.target=a,this.currentTarget=null,e)e.hasOwnProperty(o)&&(t=e[o],this[o]=t?t(i):i[o]);return this.isDefaultPrevented=(i.defaultPrevented==null?!1===i.returnValue:i.defaultPrevented)?mn:hn,this.isPropagationStopped=hn,this}return p(t.prototype,{preventDefault:function(){this.defaultPrevented=!0;var e=this.nativeEvent;e&&(e.preventDefault?e.preventDefault():typeof e.returnValue!=`unknown`&&(e.returnValue=!1),this.isDefaultPrevented=mn)},stopPropagation:function(){var e=this.nativeEvent;e&&(e.stopPropagation?e.stopPropagation():typeof e.cancelBubble!=`unknown`&&(e.cancelBubble=!0),this.isPropagationStopped=mn)},persist:function(){},isPersistent:mn}),t}var _n={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(e){return e.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},vn=gn(_n),yn=p({},_n,{view:0,detail:0}),bn=gn(yn),xn,Sn,Cn,wn=p({},yn,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:Fn,button:0,buttons:0,relatedTarget:function(e){return e.relatedTarget===void 0?e.fromElement===e.srcElement?e.toElement:e.fromElement:e.relatedTarget},movementX:function(e){return`movementX`in e?e.movementX:(e!==Cn&&(Cn&&e.type===`mousemove`?(xn=e.screenX-Cn.screenX,Sn=e.screenY-Cn.screenY):Sn=xn=0,Cn=e),xn)},movementY:function(e){return`movementY`in e?e.movementY:Sn}}),Tn=gn(wn),En=gn(p({},wn,{dataTransfer:0})),Dn=gn(p({},yn,{relatedTarget:0})),On=gn(p({},_n,{animationName:0,elapsedTime:0,pseudoElement:0})),kn=gn(p({},_n,{clipboardData:function(e){return`clipboardData`in e?e.clipboardData:window.clipboardData}})),An=gn(p({},_n,{data:0})),jn={Esc:`Escape`,Spacebar:` `,Left:`ArrowLeft`,Up:`ArrowUp`,Right:`ArrowRight`,Down:`ArrowDown`,Del:`Delete`,Win:`OS`,Menu:`ContextMenu`,Apps:`ContextMenu`,Scroll:`ScrollLock`,MozPrintableKey:`Unidentified`},Mn={8:`Backspace`,9:`Tab`,12:`Clear`,13:`Enter`,16:`Shift`,17:`Control`,18:`Alt`,19:`Pause`,20:`CapsLock`,27:`Escape`,32:` `,33:`PageUp`,34:`PageDown`,35:`End`,36:`Home`,37:`ArrowLeft`,38:`ArrowUp`,39:`ArrowRight`,40:`ArrowDown`,45:`Insert`,46:`Delete`,112:`F1`,113:`F2`,114:`F3`,115:`F4`,116:`F5`,117:`F6`,118:`F7`,119:`F8`,120:`F9`,121:`F10`,122:`F11`,123:`F12`,144:`NumLock`,145:`ScrollLock`,224:`Meta`},Nn={Alt:`altKey`,Control:`ctrlKey`,Meta:`metaKey`,Shift:`shiftKey`};function Pn(e){var t=this.nativeEvent;return t.getModifierState?t.getModifierState(e):(e=Nn[e])?!!t[e]:!1}function Fn(){return Pn}var In=gn(p({},yn,{key:function(e){if(e.key){var t=jn[e.key]||e.key;if(t!==`Unidentified`)return t}return e.type===`keypress`?(e=pn(e),e===13?`Enter`:String.fromCharCode(e)):e.type===`keydown`||e.type===`keyup`?Mn[e.keyCode]||`Unidentified`:``},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:Fn,charCode:function(e){return e.type===`keypress`?pn(e):0},keyCode:function(e){return e.type===`keydown`||e.type===`keyup`?e.keyCode:0},which:function(e){return e.type===`keypress`?pn(e):e.type===`keydown`||e.type===`keyup`?e.keyCode:0}})),Ln=gn(p({},wn,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0})),Rn=gn(p({},yn,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:Fn})),zn=gn(p({},_n,{propertyName:0,elapsedTime:0,pseudoElement:0})),Bn=gn(p({},wn,{deltaX:function(e){return`deltaX`in e?e.deltaX:`wheelDeltaX`in e?-e.wheelDeltaX:0},deltaY:function(e){return`deltaY`in e?e.deltaY:`wheelDeltaY`in e?-e.wheelDeltaY:`wheelDelta`in e?-e.wheelDelta:0},deltaZ:0,deltaMode:0})),Vn=gn(p({},_n,{newState:0,oldState:0})),Hn=[9,13,27,32],Un=on&&`CompositionEvent`in window,Wn=null;on&&`documentMode`in document&&(Wn=document.documentMode);var Gn=on&&`TextEvent`in window&&!Wn,Kn=on&&(!Un||Wn&&8<Wn&&11>=Wn),qn=` `,Jn=!1;function Yn(e,t){switch(e){case`keyup`:return Hn.indexOf(t.keyCode)!==-1;case`keydown`:return t.keyCode!==229;case`keypress`:case`mousedown`:case`focusout`:return!0;default:return!1}}function Xn(e){return e=e.detail,typeof e==`object`&&`data`in e?e.data:null}var Zn=!1;function Qn(e,t){switch(e){case`compositionend`:return Xn(t);case`keypress`:return t.which===32?(Jn=!0,qn):null;case`textInput`:return e=t.data,e===qn&&Jn?null:e;default:return null}}function $n(e,t){if(Zn)return e===`compositionend`||!Un&&Yn(e,t)?(e=fn(),dn=un=ln=null,Zn=!1,e):null;switch(e){case`paste`:return null;case`keypress`:if(!(t.ctrlKey||t.altKey||t.metaKey)||t.ctrlKey&&t.altKey){if(t.char&&1<t.char.length)return t.char;if(t.which)return String.fromCharCode(t.which)}return null;case`compositionend`:return Kn&&t.locale!==`ko`?null:t.data;default:return null}}var er={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function tr(e){var t=e&&e.nodeName&&e.nodeName.toLowerCase();return t===`input`?!!er[e.type]:t===`textarea`}function nr(e,t,n,r){$t?en?en.push(r):en=[r]:$t=r,t=Ed(t,`onChange`),0<t.length&&(n=new vn(`onChange`,`change`,null,n,r),e.push({event:n,listeners:t}))}var rr=null,ir=null;function ar(e){yd(e,0)}function or(e){if(Mt(mt(e)))return e}function sr(e,t){if(e===`change`)return t}var cr=!1;if(on){var lr;if(on){var ur=`oninput`in document;if(!ur){var dr=document.createElement(`div`);dr.setAttribute(`oninput`,`return;`),ur=typeof dr.oninput==`function`}lr=ur}else lr=!1;cr=lr&&(!document.documentMode||9<document.documentMode)}function fr(){rr&&(rr.detachEvent(`onpropertychange`,pr),ir=rr=null)}function pr(e){if(e.propertyName===`value`&&or(ir)){var t=[];nr(t,ir,e,Qt(e)),rn(ar,t)}}function mr(e,t,n){e===`focusin`?(fr(),rr=t,ir=n,rr.attachEvent(`onpropertychange`,pr)):e===`focusout`&&fr()}function hr(e){if(e===`selectionchange`||e===`keyup`||e===`keydown`)return or(ir)}function gr(e,t){if(e===`click`)return or(t)}function _r(e,t){if(e===`input`||e===`change`)return or(t)}function vr(e,t){return e===t&&(e!==0||1/e==1/t)||e!==e&&t!==t}var yr=typeof Object.is==`function`?Object.is:vr;function br(e,t){if(yr(e,t))return!0;if(typeof e!=`object`||!e||typeof t!=`object`||!t)return!1;var n=Object.keys(e),r=Object.keys(t);if(n.length!==r.length)return!1;for(r=0;r<n.length;r++){var i=n[r];if(!_e.call(t,i)||!yr(e[i],t[i]))return!1}return!0}function xr(e){for(;e&&e.firstChild;)e=e.firstChild;return e}function Sr(e,t){var n=xr(e);e=0;for(var r;n;){if(n.nodeType===3){if(r=e+n.textContent.length,e<=t&&r>=t)return{node:n,offset:t-e};e=r}a:{for(;n;){if(n.nextSibling){n=n.nextSibling;break a}n=n.parentNode}n=void 0}n=xr(n)}}function Cr(e,t){return e&&t?e===t?!0:e&&e.nodeType===3?!1:t&&t.nodeType===3?Cr(e,t.parentNode):`contains`in e?e.contains(t):e.compareDocumentPosition?!!(e.compareDocumentPosition(t)&16):!1:!1}function wr(e){e=e!=null&&e.ownerDocument!=null&&e.ownerDocument.defaultView!=null?e.ownerDocument.defaultView:window;for(var t=Nt(e.document);t instanceof e.HTMLIFrameElement;){try{var n=typeof t.contentWindow.location.href==`string`}catch{n=!1}if(n)e=t.contentWindow;else break;t=Nt(e.document)}return t}function Tr(e){var t=e&&e.nodeName&&e.nodeName.toLowerCase();return t&&(t===`input`&&(e.type===`text`||e.type===`search`||e.type===`tel`||e.type===`url`||e.type===`password`)||t===`textarea`||e.contentEditable===`true`)}var Er=on&&`documentMode`in document&&11>=document.documentMode,Dr=null,Or=null,kr=null,Ar=!1;function jr(e,t,n){var r=n.window===n?n.document:n.nodeType===9?n:n.ownerDocument;Ar||Dr==null||Dr!==Nt(r)||(r=Dr,`selectionStart`in r&&Tr(r)?r={start:r.selectionStart,end:r.selectionEnd}:(r=(r.ownerDocument&&r.ownerDocument.defaultView||window).getSelection(),r={anchorNode:r.anchorNode,anchorOffset:r.anchorOffset,focusNode:r.focusNode,focusOffset:r.focusOffset}),kr&&br(kr,r)||(kr=r,r=Ed(Or,`onSelect`),0<r.length&&(t=new vn(`onSelect`,`select`,null,t,n),e.push({event:t,listeners:r}),t.target=Dr)))}function Mr(e,t){var n={};return n[e.toLowerCase()]=t.toLowerCase(),n[`Webkit`+e]=`webkit`+t,n[`Moz`+e]=`moz`+t,n}var Nr={animationend:Mr(`Animation`,`AnimationEnd`),animationiteration:Mr(`Animation`,`AnimationIteration`),animationstart:Mr(`Animation`,`AnimationStart`),transitionrun:Mr(`Transition`,`TransitionRun`),transitionstart:Mr(`Transition`,`TransitionStart`),transitioncancel:Mr(`Transition`,`TransitionCancel`),transitionend:Mr(`Transition`,`TransitionEnd`)},Pr={},Fr={};on&&(Fr=document.createElement(`div`).style,`AnimationEvent`in window||(delete Nr.animationend.animation,delete Nr.animationiteration.animation,delete Nr.animationstart.animation),`TransitionEvent`in window||delete Nr.transitionend.transition);function Ir(e){if(Pr[e])return Pr[e];if(!Nr[e])return e;var t=Nr[e],n;for(n in t)if(t.hasOwnProperty(n)&&n in Fr)return Pr[e]=t[n];return e}var Lr=Ir(`animationend`),Rr=Ir(`animationiteration`),zr=Ir(`animationstart`),Br=Ir(`transitionrun`),Vr=Ir(`transitionstart`),Hr=Ir(`transitioncancel`),Ur=Ir(`transitionend`),H=new Map,Wr=`abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel`.split(` `);Wr.push(`scrollEnd`);function Gr(e,t){H.set(e,t),yt(t,[e])}var Kr=typeof reportError==`function`?reportError:function(e){if(typeof window==`object`&&typeof window.ErrorEvent==`function`){var t=new window.ErrorEvent(`error`,{bubbles:!0,cancelable:!0,message:typeof e==`object`&&e&&typeof e.message==`string`?String(e.message):String(e),error:e});if(!window.dispatchEvent(t))return}else if(typeof process==`object`&&typeof process.emit==`function`){process.emit(`uncaughtException`,e);return}console.error(e)},qr=[],Jr=0,Yr=0;function Xr(){for(var e=Jr,t=Yr=Jr=0;t<e;){var n=qr[t];qr[t++]=null;var r=qr[t];qr[t++]=null;var i=qr[t];qr[t++]=null;var a=qr[t];if(qr[t++]=null,r!==null&&i!==null){var o=r.pending;o===null?i.next=i:(i.next=o.next,o.next=i),r.pending=i}a!==0&&ei(n,i,a)}}function Zr(e,t,n,r){qr[Jr++]=e,qr[Jr++]=t,qr[Jr++]=n,qr[Jr++]=r,Yr|=r,e.lanes|=r,e=e.alternate,e!==null&&(e.lanes|=r)}function Qr(e,t,n,r){return Zr(e,t,n,r),ti(e)}function $r(e,t){return Zr(e,null,null,t),ti(e)}function ei(e,t,n){e.lanes|=n;var r=e.alternate;r!==null&&(r.lanes|=n);for(var i=!1,a=e.return;a!==null;)a.childLanes|=n,r=a.alternate,r!==null&&(r.childLanes|=n),a.tag===22&&(e=a.stateNode,e===null||e._visibility&1||(i=!0)),e=a,a=a.return;return e.tag===3?(a=e.stateNode,i&&t!==null&&(i=31-Ne(n),e=a.hiddenUpdates,r=e[i],r===null?e[i]=[t]:r.push(t),t.lane=n|536870912),a):null}function ti(e){if(50<uu)throw uu=0,du=null,Error(a(185));for(var t=e.return;t!==null;)e=t,t=e.return;return e.tag===3?e.stateNode:null}var ni={};function ri(e,t,n,r){this.tag=e,this.key=n,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.refCleanup=this.ref=null,this.pendingProps=t,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=r,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function ii(e,t,n,r){return new ri(e,t,n,r)}function ai(e){return e=e.prototype,!(!e||!e.isReactComponent)}function oi(e,t){var n=e.alternate;return n===null?(n=ii(e.tag,t,e.key,e.mode),n.elementType=e.elementType,n.type=e.type,n.stateNode=e.stateNode,n.alternate=e,e.alternate=n):(n.pendingProps=t,n.type=e.type,n.flags=0,n.subtreeFlags=0,n.deletions=null),n.flags=e.flags&65011712,n.childLanes=e.childLanes,n.lanes=e.lanes,n.child=e.child,n.memoizedProps=e.memoizedProps,n.memoizedState=e.memoizedState,n.updateQueue=e.updateQueue,t=e.dependencies,n.dependencies=t===null?null:{lanes:t.lanes,firstContext:t.firstContext},n.sibling=e.sibling,n.index=e.index,n.ref=e.ref,n.refCleanup=e.refCleanup,n}function si(e,t){e.flags&=65011714;var n=e.alternate;return n===null?(e.childLanes=0,e.lanes=t,e.child=null,e.subtreeFlags=0,e.memoizedProps=null,e.memoizedState=null,e.updateQueue=null,e.dependencies=null,e.stateNode=null):(e.childLanes=n.childLanes,e.lanes=n.lanes,e.child=n.child,e.subtreeFlags=0,e.deletions=null,e.memoizedProps=n.memoizedProps,e.memoizedState=n.memoizedState,e.updateQueue=n.updateQueue,e.type=n.type,t=n.dependencies,e.dependencies=t===null?null:{lanes:t.lanes,firstContext:t.firstContext}),e}function ci(e,t,n,r,i,o){var s=0;if(r=e,typeof e==`function`)ai(e)&&(s=1);else if(typeof e==`string`)s=Uf(e,n,re.current)?26:e===`html`||e===`head`||e===`body`?27:5;else a:switch(e){case D:return e=ii(31,n,t,i),e.elementType=D,e.lanes=o,e;case _:return li(n.children,i,o,t);case v:s=8,i|=24;break;case y:return e=ii(12,n,t,i|2),e.elementType=y,e.lanes=o,e;case C:return e=ii(13,n,t,i),e.elementType=C,e.lanes=o,e;case w:return e=ii(19,n,t,i),e.elementType=w,e.lanes=o,e;default:if(typeof e==`object`&&e)switch(e.$$typeof){case x:s=10;break a;case b:s=9;break a;case S:s=11;break a;case T:s=14;break a;case E:s=16,r=null;break a}s=29,n=Error(a(130,e===null?`null`:typeof e,``)),r=null}return t=ii(s,n,t,i),t.elementType=e,t.type=r,t.lanes=o,t}function li(e,t,n,r){return e=ii(7,e,r,t),e.lanes=n,e}function ui(e,t,n){return e=ii(6,e,null,t),e.lanes=n,e}function di(e){var t=ii(18,null,null,0);return t.stateNode=e,t}function fi(e,t,n){return t=ii(4,e.children===null?[]:e.children,e.key,t),t.lanes=n,t.stateNode={containerInfo:e.containerInfo,pendingChildren:null,implementation:e.implementation},t}var pi=new WeakMap;function mi(e,t){if(typeof e==`object`&&e){var n=pi.get(e);return n===void 0?(t={value:e,source:t,stack:ge(t)},pi.set(e,t),t):n}return{value:e,source:t,stack:ge(t)}}var hi=[],gi=0,_i=null,vi=0,yi=[],bi=0,xi=null,Si=1,Ci=``;function wi(e,t){hi[gi++]=vi,hi[gi++]=_i,_i=e,vi=t}function Ti(e,t,n){yi[bi++]=Si,yi[bi++]=Ci,yi[bi++]=xi,xi=e;var r=Si;e=Ci;var i=32-Ne(r)-1;r&=~(1<<i),n+=1;var a=32-Ne(t)+i;if(30<a){var o=i-i%5;a=(r&(1<<o)-1).toString(32),r>>=o,i-=o,Si=1<<32-Ne(t)+i|n<<i|r,Ci=a+e}else Si=1<<a|n<<i|r,Ci=e}function Ei(e){e.return!==null&&(wi(e,1),Ti(e,1,0))}function Di(e){for(;e===_i;)_i=hi[--gi],hi[gi]=null,vi=hi[--gi],hi[gi]=null;for(;e===xi;)xi=yi[--bi],yi[bi]=null,Ci=yi[--bi],yi[bi]=null,Si=yi[--bi],yi[bi]=null}function Oi(e,t){yi[bi++]=Si,yi[bi++]=Ci,yi[bi++]=xi,Si=t.id,Ci=t.overflow,xi=e}var ki=null,U=null,W=!1,Ai=null,ji=!1,Mi=Error(a(519));function Ni(e){throw zi(mi(Error(a(418,1<arguments.length&&arguments[1]!==void 0&&arguments[1]?`text`:`HTML`,``)),e)),Mi}function Pi(e){var t=e.stateNode,n=e.type,r=e.memoizedProps;switch(t[rt]=e,t[it]=r,n){case`dialog`:Q(`cancel`,t),Q(`close`,t);break;case`iframe`:case`object`:case`embed`:Q(`load`,t);break;case`video`:case`audio`:for(n=0;n<_d.length;n++)Q(_d[n],t);break;case`source`:Q(`error`,t);break;case`img`:case`image`:case`link`:Q(`error`,t),Q(`load`,t);break;case`details`:Q(`toggle`,t);break;case`input`:Q(`invalid`,t),Lt(t,r.value,r.defaultValue,r.checked,r.defaultChecked,r.type,r.name,!0);break;case`select`:Q(`invalid`,t);break;case`textarea`:Q(`invalid`,t),Vt(t,r.value,r.defaultValue,r.children)}n=r.children,typeof n!=`string`&&typeof n!=`number`&&typeof n!=`bigint`||t.textContent===``+n||!0===r.suppressHydrationWarning||Md(t.textContent,n)?(r.popover!=null&&(Q(`beforetoggle`,t),Q(`toggle`,t)),r.onScroll!=null&&Q(`scroll`,t),r.onScrollEnd!=null&&Q(`scrollend`,t),r.onClick!=null&&(t.onclick=Xt),t=!0):t=!1,t||Ni(e,!0)}function Fi(e){for(ki=e.return;ki;)switch(ki.tag){case 5:case 31:case 13:ji=!1;return;case 27:case 3:ji=!0;return;default:ki=ki.return}}function Ii(e){if(e!==ki)return!1;if(!W)return Fi(e),W=!0,!1;var t=e.tag,n;if((n=t!==3&&t!==27)&&((n=t===5)&&(n=e.type,n=n===`form`||n===`button`||Wd(e.type,e.memoizedProps)),n=!n),n&&U&&Ni(e),Fi(e),t===13){if(e=e.memoizedState,e=e===null?null:e.dehydrated,!e)throw Error(a(317));U=df(e)}else if(t===31){if(e=e.memoizedState,e=e===null?null:e.dehydrated,!e)throw Error(a(317));U=df(e)}else t===27?(t=U,Qd(e.type)?(e=uf,uf=null,U=e):U=t):U=ki?lf(e.stateNode.nextSibling):null;return!0}function Li(){U=ki=null,W=!1}function Ri(){var e=Ai;return e!==null&&(Xl===null?Xl=e:Xl.push.apply(Xl,e),Ai=null),e}function zi(e){Ai===null?Ai=[e]:Ai.push(e)}var Bi=ne(null),Vi=null,Hi=null;function Ui(e,t,n){R(Bi,t._currentValue),t._currentValue=n}function Wi(e){e._currentValue=Bi.current,L(Bi)}function Gi(e,t,n){for(;e!==null;){var r=e.alternate;if((e.childLanes&t)===t?r!==null&&(r.childLanes&t)!==t&&(r.childLanes|=t):(e.childLanes|=t,r!==null&&(r.childLanes|=t)),e===n)break;e=e.return}}function Ki(e,t,n,r){var i=e.child;for(i!==null&&(i.return=e);i!==null;){var o=i.dependencies;if(o!==null){var s=i.child;o=o.firstContext;a:for(;o!==null;){var c=o;o=i;for(var l=0;l<t.length;l++)if(c.context===t[l]){o.lanes|=n,c=o.alternate,c!==null&&(c.lanes|=n),Gi(o.return,n,e),r||(s=null);break a}o=c.next}}else if(i.tag===18){if(s=i.return,s===null)throw Error(a(341));s.lanes|=n,o=s.alternate,o!==null&&(o.lanes|=n),Gi(s,n,e),s=null}else s=i.child;if(s!==null)s.return=i;else for(s=i;s!==null;){if(s===e){s=null;break}if(i=s.sibling,i!==null){i.return=s.return,s=i;break}s=s.return}i=s}}function qi(e,t,n,r){e=null;for(var i=t,o=!1;i!==null;){if(!o){if(i.flags&524288)o=!0;else if(i.flags&262144)break}if(i.tag===10){var s=i.alternate;if(s===null)throw Error(a(387));if(s=s.memoizedProps,s!==null){var c=i.type;yr(i.pendingProps.value,s.value)||(e===null?e=[c]:e.push(c))}}else if(i===oe.current){if(s=i.alternate,s===null)throw Error(a(387));s.memoizedState.memoizedState!==i.memoizedState.memoizedState&&(e===null?e=[Qf]:e.push(Qf))}i=i.return}e!==null&&Ki(t,e,n,r),t.flags|=262144}function Ji(e){for(e=e.firstContext;e!==null;){if(!yr(e.context._currentValue,e.memoizedValue))return!0;e=e.next}return!1}function Yi(e){Vi=e,Hi=null,e=e.dependencies,e!==null&&(e.firstContext=null)}function Xi(e){return Qi(Vi,e)}function Zi(e,t){return Vi===null&&Yi(e),Qi(e,t)}function Qi(e,t){var n=t._currentValue;if(t={context:t,memoizedValue:n,next:null},Hi===null){if(e===null)throw Error(a(308));Hi=t,e.dependencies={lanes:0,firstContext:t},e.flags|=524288}else Hi=Hi.next=t;return n}var $i=typeof AbortController<`u`?AbortController:function(){var e=[],t=this.signal={aborted:!1,addEventListener:function(t,n){e.push(n)}};this.abort=function(){t.aborted=!0,e.forEach(function(e){return e()})}},ea=n.unstable_scheduleCallback,ta=n.unstable_NormalPriority,na={$$typeof:x,Consumer:null,Provider:null,_currentValue:null,_currentValue2:null,_threadCount:0};function ra(){return{controller:new $i,data:new Map,refCount:0}}function ia(e){e.refCount--,e.refCount===0&&ea(ta,function(){e.controller.abort()})}var aa=null,oa=0,sa=0,ca=null;function la(e,t){if(aa===null){var n=aa=[];oa=0,sa=dd(),ca={status:`pending`,value:void 0,then:function(e){n.push(e)}}}return oa++,t.then(ua,ua),t}function ua(){if(--oa===0&&aa!==null){ca!==null&&(ca.status=`fulfilled`);var e=aa;aa=null,sa=0,ca=null;for(var t=0;t<e.length;t++)(0,e[t])()}}function da(e,t){var n=[],r={status:`pending`,value:null,reason:null,then:function(e){n.push(e)}};return e.then(function(){r.status=`fulfilled`,r.value=t;for(var e=0;e<n.length;e++)(0,n[e])(t)},function(e){for(r.status=`rejected`,r.reason=e,e=0;e<n.length;e++)(0,n[e])(void 0)}),r}var fa=P.S;P.S=function(e,t){$l=Se(),typeof t==`object`&&t&&typeof t.then==`function`&&la(e,t),fa!==null&&fa(e,t)};var pa=ne(null);function ma(){var e=pa.current;return e===null?Il.pooledCache:e}function ha(e,t){t===null?R(pa,pa.current):R(pa,t.pool)}function ga(){var e=ma();return e===null?null:{parent:na._currentValue,pool:e}}var _a=Error(a(460)),va=Error(a(474)),ya=Error(a(542)),ba={then:function(){}};function xa(e){return e=e.status,e===`fulfilled`||e===`rejected`}function Sa(e,t,n){switch(n=e[n],n===void 0?e.push(t):n!==t&&(t.then(Xt,Xt),t=n),t.status){case`fulfilled`:return t.value;case`rejected`:throw e=t.reason,Ea(e),e;default:if(typeof t.status==`string`)t.then(Xt,Xt);else{if(e=Il,e!==null&&100<e.shellSuspendCounter)throw Error(a(482));e=t,e.status=`pending`,e.then(function(e){if(t.status===`pending`){var n=t;n.status=`fulfilled`,n.value=e}},function(e){if(t.status===`pending`){var n=t;n.status=`rejected`,n.reason=e}})}switch(t.status){case`fulfilled`:return t.value;case`rejected`:throw e=t.reason,Ea(e),e}throw wa=t,_a}}function Ca(e){try{var t=e._init;return t(e._payload)}catch(e){throw typeof e==`object`&&e&&typeof e.then==`function`?(wa=e,_a):e}}var wa=null;function Ta(){if(wa===null)throw Error(a(459));var e=wa;return wa=null,e}function Ea(e){if(e===_a||e===ya)throw Error(a(483))}var Da=null,Oa=0;function ka(e){var t=Oa;return Oa+=1,Da===null&&(Da=[]),Sa(Da,e,t)}function Aa(e,t){t=t.props.ref,e.ref=t===void 0?null:t}function ja(e,t){throw t.$$typeof===m?Error(a(525)):(e=Object.prototype.toString.call(t),Error(a(31,e===`[object Object]`?`object with keys {`+Object.keys(t).join(`, `)+`}`:e)))}function Ma(e){function t(t,n){if(e){var r=t.deletions;r===null?(t.deletions=[n],t.flags|=16):r.push(n)}}function n(n,r){if(!e)return null;for(;r!==null;)t(n,r),r=r.sibling;return null}function r(e){for(var t=new Map;e!==null;)e.key===null?t.set(e.index,e):t.set(e.key,e),e=e.sibling;return t}function i(e,t){return e=oi(e,t),e.index=0,e.sibling=null,e}function o(t,n,r){return t.index=r,e?(r=t.alternate,r===null?(t.flags|=67108866,n):(r=r.index,r<n?(t.flags|=67108866,n):r)):(t.flags|=1048576,n)}function s(t){return e&&t.alternate===null&&(t.flags|=67108866),t}function c(e,t,n,r){return t===null||t.tag!==6?(t=ui(n,e.mode,r),t.return=e,t):(t=i(t,n),t.return=e,t)}function l(e,t,n,r){var a=n.type;return a===_?d(e,t,n.props.children,r,n.key):t!==null&&(t.elementType===a||typeof a==`object`&&a&&a.$$typeof===E&&Ca(a)===t.type)?(t=i(t,n.props),Aa(t,n),t.return=e,t):(t=ci(n.type,n.key,n.props,null,e.mode,r),Aa(t,n),t.return=e,t)}function u(e,t,n,r){return t===null||t.tag!==4||t.stateNode.containerInfo!==n.containerInfo||t.stateNode.implementation!==n.implementation?(t=fi(n,e.mode,r),t.return=e,t):(t=i(t,n.children||[]),t.return=e,t)}function d(e,t,n,r,a){return t===null||t.tag!==7?(t=li(n,e.mode,r,a),t.return=e,t):(t=i(t,n),t.return=e,t)}function f(e,t,n){if(typeof t==`string`&&t!==``||typeof t==`number`||typeof t==`bigint`)return t=ui(``+t,e.mode,n),t.return=e,t;if(typeof t==`object`&&t){switch(t.$$typeof){case h:return n=ci(t.type,t.key,t.props,null,e.mode,n),Aa(n,t),n.return=e,n;case g:return t=fi(t,e.mode,n),t.return=e,t;case E:return t=Ca(t),f(e,t,n)}if(N(t)||A(t))return t=li(t,e.mode,n,null),t.return=e,t;if(typeof t.then==`function`)return f(e,ka(t),n);if(t.$$typeof===x)return f(e,Zi(e,t),n);ja(e,t)}return null}function p(e,t,n,r){var i=t===null?null:t.key;if(typeof n==`string`&&n!==``||typeof n==`number`||typeof n==`bigint`)return i===null?c(e,t,``+n,r):null;if(typeof n==`object`&&n){switch(n.$$typeof){case h:return n.key===i?l(e,t,n,r):null;case g:return n.key===i?u(e,t,n,r):null;case E:return n=Ca(n),p(e,t,n,r)}if(N(n)||A(n))return i===null?d(e,t,n,r,null):null;if(typeof n.then==`function`)return p(e,t,ka(n),r);if(n.$$typeof===x)return p(e,t,Zi(e,n),r);ja(e,n)}return null}function m(e,t,n,r,i){if(typeof r==`string`&&r!==``||typeof r==`number`||typeof r==`bigint`)return e=e.get(n)||null,c(t,e,``+r,i);if(typeof r==`object`&&r){switch(r.$$typeof){case h:return e=e.get(r.key===null?n:r.key)||null,l(t,e,r,i);case g:return e=e.get(r.key===null?n:r.key)||null,u(t,e,r,i);case E:return r=Ca(r),m(e,t,n,r,i)}if(N(r)||A(r))return e=e.get(n)||null,d(t,e,r,i,null);if(typeof r.then==`function`)return m(e,t,n,ka(r),i);if(r.$$typeof===x)return m(e,t,n,Zi(t,r),i);ja(t,r)}return null}function v(i,a,s,c){for(var l=null,u=null,d=a,h=a=0,g=null;d!==null&&h<s.length;h++){d.index>h?(g=d,d=null):g=d.sibling;var _=p(i,d,s[h],c);if(_===null){d===null&&(d=g);break}e&&d&&_.alternate===null&&t(i,d),a=o(_,a,h),u===null?l=_:u.sibling=_,u=_,d=g}if(h===s.length)return n(i,d),W&&wi(i,h),l;if(d===null){for(;h<s.length;h++)d=f(i,s[h],c),d!==null&&(a=o(d,a,h),u===null?l=d:u.sibling=d,u=d);return W&&wi(i,h),l}for(d=r(d);h<s.length;h++)g=m(d,i,h,s[h],c),g!==null&&(e&&g.alternate!==null&&d.delete(g.key===null?h:g.key),a=o(g,a,h),u===null?l=g:u.sibling=g,u=g);return e&&d.forEach(function(e){return t(i,e)}),W&&wi(i,h),l}function y(i,s,c,l){if(c==null)throw Error(a(151));for(var u=null,d=null,h=s,g=s=0,_=null,v=c.next();h!==null&&!v.done;g++,v=c.next()){h.index>g?(_=h,h=null):_=h.sibling;var y=p(i,h,v.value,l);if(y===null){h===null&&(h=_);break}e&&h&&y.alternate===null&&t(i,h),s=o(y,s,g),d===null?u=y:d.sibling=y,d=y,h=_}if(v.done)return n(i,h),W&&wi(i,g),u;if(h===null){for(;!v.done;g++,v=c.next())v=f(i,v.value,l),v!==null&&(s=o(v,s,g),d===null?u=v:d.sibling=v,d=v);return W&&wi(i,g),u}for(h=r(h);!v.done;g++,v=c.next())v=m(h,i,g,v.value,l),v!==null&&(e&&v.alternate!==null&&h.delete(v.key===null?g:v.key),s=o(v,s,g),d===null?u=v:d.sibling=v,d=v);return e&&h.forEach(function(e){return t(i,e)}),W&&wi(i,g),u}function b(e,r,o,c){if(typeof o==`object`&&o&&o.type===_&&o.key===null&&(o=o.props.children),typeof o==`object`&&o){switch(o.$$typeof){case h:a:{for(var l=o.key;r!==null;){if(r.key===l){if(l=o.type,l===_){if(r.tag===7){n(e,r.sibling),c=i(r,o.props.children),c.return=e,e=c;break a}}else if(r.elementType===l||typeof l==`object`&&l&&l.$$typeof===E&&Ca(l)===r.type){n(e,r.sibling),c=i(r,o.props),Aa(c,o),c.return=e,e=c;break a}n(e,r);break}t(e,r),r=r.sibling}o.type===_?(c=li(o.props.children,e.mode,c,o.key),c.return=e,e=c):(c=ci(o.type,o.key,o.props,null,e.mode,c),Aa(c,o),c.return=e,e=c)}return s(e);case g:a:{for(l=o.key;r!==null;){if(r.key===l){if(r.tag===4&&r.stateNode.containerInfo===o.containerInfo&&r.stateNode.implementation===o.implementation){n(e,r.sibling),c=i(r,o.children||[]),c.return=e,e=c;break a}n(e,r);break}t(e,r),r=r.sibling}c=fi(o,e.mode,c),c.return=e,e=c}return s(e);case E:return o=Ca(o),b(e,r,o,c)}if(N(o))return v(e,r,o,c);if(A(o)){if(l=A(o),typeof l!=`function`)throw Error(a(150));return o=l.call(o),y(e,r,o,c)}if(typeof o.then==`function`)return b(e,r,ka(o),c);if(o.$$typeof===x)return b(e,r,Zi(e,o),c);ja(e,o)}return typeof o==`string`&&o!==``||typeof o==`number`||typeof o==`bigint`?(o=``+o,r!==null&&r.tag===6?(n(e,r.sibling),c=i(r,o),c.return=e,e=c):(n(e,r),c=ui(o,e.mode,c),c.return=e,e=c),s(e)):n(e,r)}return function(e,t,n,r){try{Oa=0;var i=b(e,t,n,r);return Da=null,i}catch(t){if(t===_a||t===ya)throw t;var a=ii(29,t,null,e.mode);return a.lanes=r,a.return=e,a}}}var Na=Ma(!0),Pa=Ma(!1),Fa=!1;function Ia(e){e.updateQueue={baseState:e.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,lanes:0,hiddenCallbacks:null},callbacks:null}}function La(e,t){e=e.updateQueue,t.updateQueue===e&&(t.updateQueue={baseState:e.baseState,firstBaseUpdate:e.firstBaseUpdate,lastBaseUpdate:e.lastBaseUpdate,shared:e.shared,callbacks:null})}function Ra(e){return{lane:e,tag:0,payload:null,callback:null,next:null}}function za(e,t,n){var r=e.updateQueue;if(r===null)return null;if(r=r.shared,Y&2){var i=r.pending;return i===null?t.next=t:(t.next=i.next,i.next=t),r.pending=t,t=ti(e),ei(e,null,n),t}return Zr(e,r,t,n),ti(e)}function Ba(e,t,n){if(t=t.updateQueue,t!==null&&(t=t.shared,n&4194048)){var r=t.lanes;r&=e.pendingLanes,n|=r,t.lanes=n,V(e,n)}}function Va(e,t){var n=e.updateQueue,r=e.alternate;if(r!==null&&(r=r.updateQueue,n===r)){var i=null,a=null;if(n=n.firstBaseUpdate,n!==null){do{var o={lane:n.lane,tag:n.tag,payload:n.payload,callback:null,next:null};a===null?i=a=o:a=a.next=o,n=n.next}while(n!==null);a===null?i=a=t:a=a.next=t}else i=a=t;n={baseState:r.baseState,firstBaseUpdate:i,lastBaseUpdate:a,shared:r.shared,callbacks:r.callbacks},e.updateQueue=n;return}e=n.lastBaseUpdate,e===null?n.firstBaseUpdate=t:e.next=t,n.lastBaseUpdate=t}var Ha=!1;function Ua(){if(Ha){var e=ca;if(e!==null)throw e}}function Wa(e,t,n,r){Ha=!1;var i=e.updateQueue;Fa=!1;var a=i.firstBaseUpdate,o=i.lastBaseUpdate,s=i.shared.pending;if(s!==null){i.shared.pending=null;var c=s,l=c.next;c.next=null,o===null?a=l:o.next=l,o=c;var u=e.alternate;u!==null&&(u=u.updateQueue,s=u.lastBaseUpdate,s!==o&&(s===null?u.firstBaseUpdate=l:s.next=l,u.lastBaseUpdate=c))}if(a!==null){var d=i.baseState;o=0,u=l=c=null,s=a;do{var f=s.lane&-536870913,m=f!==s.lane;if(m?(Z&f)===f:(r&f)===f){f!==0&&f===sa&&(Ha=!0),u!==null&&(u=u.next={lane:0,tag:s.tag,payload:s.payload,callback:null,next:null});a:{var h=e,g=s;f=t;var _=n;switch(g.tag){case 1:if(h=g.payload,typeof h==`function`){d=h.call(_,d,f);break a}d=h;break a;case 3:h.flags=h.flags&-65537|128;case 0:if(h=g.payload,f=typeof h==`function`?h.call(_,d,f):h,f==null)break a;d=p({},d,f);break a;case 2:Fa=!0}}f=s.callback,f!==null&&(e.flags|=64,m&&(e.flags|=8192),m=i.callbacks,m===null?i.callbacks=[f]:m.push(f))}else m={lane:f,tag:s.tag,payload:s.payload,callback:s.callback,next:null},u===null?(l=u=m,c=d):u=u.next=m,o|=f;if(s=s.next,s===null){if(s=i.shared.pending,s===null)break;m=s,s=m.next,m.next=null,i.lastBaseUpdate=m,i.shared.pending=null}}while(1);u===null&&(c=d),i.baseState=c,i.firstBaseUpdate=l,i.lastBaseUpdate=u,a===null&&(i.shared.lanes=0),Wl|=o,e.lanes=o,e.memoizedState=d}}function Ga(e,t){if(typeof e!=`function`)throw Error(a(191,e));e.call(t)}function Ka(e,t){var n=e.callbacks;if(n!==null)for(e.callbacks=null,e=0;e<n.length;e++)Ga(n[e],t)}var qa=ne(null),Ja=ne(0);function Ya(e,t){e=Hl,R(Ja,e),R(qa,t),Hl=e|t.baseLanes}function Xa(){R(Ja,Hl),R(qa,qa.current)}function Za(){Hl=Ja.current,L(qa),L(Ja)}var Qa=ne(null),$a=null;function eo(e){var t=e.alternate;R(ao,ao.current&1),R(Qa,e),$a===null&&(t===null||qa.current!==null||t.memoizedState!==null)&&($a=e)}function to(e){R(ao,ao.current),R(Qa,e),$a===null&&($a=e)}function no(e){e.tag===22?(R(ao,ao.current),R(Qa,e),$a===null&&($a=e)):ro(e)}function ro(){R(ao,ao.current),R(Qa,Qa.current)}function io(e){L(Qa),$a===e&&($a=null),L(ao)}var ao=ne(0);function oo(e){for(var t=e;t!==null;){if(t.tag===13){var n=t.memoizedState;if(n!==null&&(n=n.dehydrated,n===null||of(n)||sf(n)))return t}else if(t.tag===19&&(t.memoizedProps.revealOrder===`forwards`||t.memoizedProps.revealOrder===`backwards`||t.memoizedProps.revealOrder===`unstable_legacy-backwards`||t.memoizedProps.revealOrder===`together`)){if(t.flags&128)return t}else if(t.child!==null){t.child.return=t,t=t.child;continue}if(t===e)break;for(;t.sibling===null;){if(t.return===null||t.return===e)return null;t=t.return}t.sibling.return=t.return,t=t.sibling}return null}var so=0,G=null,co=null,lo=null,uo=!1,fo=!1,po=!1,mo=0,ho=0,go=null,_o=0;function vo(){throw Error(a(321))}function yo(e,t){if(t===null)return!1;for(var n=0;n<t.length&&n<e.length;n++)if(!yr(e[n],t[n]))return!1;return!0}function bo(e,t,n,r,i,a){return so=a,G=t,t.memoizedState=null,t.updateQueue=null,t.lanes=0,P.H=e===null||e.memoizedState===null?Fs:Is,po=!1,a=n(r,i),po=!1,fo&&(a=So(t,n,r,i)),xo(e),a}function xo(e){P.H=Ps;var t=co!==null&&co.next!==null;if(so=0,lo=co=G=null,uo=!1,ho=0,go=null,t)throw Error(a(300));e===null||$s||(e=e.dependencies,e!==null&&Ji(e)&&($s=!0))}function So(e,t,n,r){G=e;var i=0;do{if(fo&&(go=null),ho=0,fo=!1,25<=i)throw Error(a(301));if(i+=1,lo=co=null,e.updateQueue!=null){var o=e.updateQueue;o.lastEffect=null,o.events=null,o.stores=null,o.memoCache!=null&&(o.memoCache.index=0)}P.H=Ls,o=t(n,r)}while(fo);return o}function Co(){var e=P.H,t=e.useState()[0];return t=typeof t.then==`function`?ko(t):t,e=e.useState()[0],(co===null?null:co.memoizedState)!==e&&(G.flags|=1024),t}function wo(){var e=mo!==0;return mo=0,e}function To(e,t,n){t.updateQueue=e.updateQueue,t.flags&=-2053,e.lanes&=~n}function Eo(e){if(uo){for(e=e.memoizedState;e!==null;){var t=e.queue;t!==null&&(t.pending=null),e=e.next}uo=!1}so=0,lo=co=G=null,fo=!1,ho=mo=0,go=null}function Do(){var e={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return lo===null?G.memoizedState=lo=e:lo=lo.next=e,lo}function K(){if(co===null){var e=G.alternate;e=e===null?null:e.memoizedState}else e=co.next;var t=lo===null?G.memoizedState:lo.next;if(t!==null)lo=t,co=e;else{if(e===null)throw G.alternate===null?Error(a(467)):Error(a(310));co=e,e={memoizedState:co.memoizedState,baseState:co.baseState,baseQueue:co.baseQueue,queue:co.queue,next:null},lo===null?G.memoizedState=lo=e:lo=lo.next=e}return lo}function Oo(){return{lastEffect:null,events:null,stores:null,memoCache:null}}function ko(e){var t=ho;return ho+=1,go===null&&(go=[]),e=Sa(go,e,t),t=G,(lo===null?t.memoizedState:lo.next)===null&&(t=t.alternate,P.H=t===null||t.memoizedState===null?Fs:Is),e}function q(e){if(typeof e==`object`&&e){if(typeof e.then==`function`)return ko(e);if(e.$$typeof===x)return Xi(e)}throw Error(a(438,String(e)))}function Ao(e){var t=null,n=G.updateQueue;if(n!==null&&(t=n.memoCache),t==null){var r=G.alternate;r!==null&&(r=r.updateQueue,r!==null&&(r=r.memoCache,r!=null&&(t={data:r.data.map(function(e){return e.slice()}),index:0})))}if(t??={data:[],index:0},n===null&&(n=Oo(),G.updateQueue=n),n.memoCache=t,n=t.data[t.index],n===void 0)for(n=t.data[t.index]=Array(e),r=0;r<e;r++)n[r]=O;return t.index++,n}function jo(e,t){return typeof t==`function`?t(e):t}function Mo(e){return No(K(),co,e)}function No(e,t,n){var r=e.queue;if(r===null)throw Error(a(311));r.lastRenderedReducer=n;var i=e.baseQueue,o=r.pending;if(o!==null){if(i!==null){var s=i.next;i.next=o.next,o.next=s}t.baseQueue=i=o,r.pending=null}if(o=e.baseState,i===null)e.memoizedState=o;else{t=i.next;var c=s=null,l=null,u=t,d=!1;do{var f=u.lane&-536870913;if(f===u.lane?(so&f)===f:(Z&f)===f){var p=u.revertLane;if(p===0)l!==null&&(l=l.next={lane:0,revertLane:0,gesture:null,action:u.action,hasEagerState:u.hasEagerState,eagerState:u.eagerState,next:null}),f===sa&&(d=!0);else if((so&p)===p){u=u.next,p===sa&&(d=!0);continue}else f={lane:0,revertLane:u.revertLane,gesture:null,action:u.action,hasEagerState:u.hasEagerState,eagerState:u.eagerState,next:null},l===null?(c=l=f,s=o):l=l.next=f,G.lanes|=p,Wl|=p;f=u.action,po&&n(o,f),o=u.hasEagerState?u.eagerState:n(o,f)}else p={lane:f,revertLane:u.revertLane,gesture:u.gesture,action:u.action,hasEagerState:u.hasEagerState,eagerState:u.eagerState,next:null},l===null?(c=l=p,s=o):l=l.next=p,G.lanes|=f,Wl|=f;u=u.next}while(u!==null&&u!==t);if(l===null?s=o:l.next=c,!yr(o,e.memoizedState)&&($s=!0,d&&(n=ca,n!==null)))throw n;e.memoizedState=o,e.baseState=s,e.baseQueue=l,r.lastRenderedState=o}return i===null&&(r.lanes=0),[e.memoizedState,r.dispatch]}function Po(e){var t=K(),n=t.queue;if(n===null)throw Error(a(311));n.lastRenderedReducer=e;var r=n.dispatch,i=n.pending,o=t.memoizedState;if(i!==null){n.pending=null;var s=i=i.next;do o=e(o,s.action),s=s.next;while(s!==i);yr(o,t.memoizedState)||($s=!0),t.memoizedState=o,t.baseQueue===null&&(t.baseState=o),n.lastRenderedState=o}return[o,r]}function Fo(e,t,n){var r=G,i=K(),o=W;if(o){if(n===void 0)throw Error(a(407));n=n()}else n=t();var s=!yr((co||i).memoizedState,n);if(s&&(i.memoizedState=n,$s=!0),i=i.queue,os(Ro.bind(null,r,i,e),[e]),i.getSnapshot!==t||s||lo!==null&&lo.memoizedState.tag&1){if(r.flags|=2048,ts(9,{destroy:void 0},Lo.bind(null,r,i,n,t),null),Il===null)throw Error(a(349));o||so&127||Io(r,t,n)}return n}function Io(e,t,n){e.flags|=16384,e={getSnapshot:t,value:n},t=G.updateQueue,t===null?(t=Oo(),G.updateQueue=t,t.stores=[e]):(n=t.stores,n===null?t.stores=[e]:n.push(e))}function Lo(e,t,n,r){t.value=n,t.getSnapshot=r,zo(t)&&Bo(e)}function Ro(e,t,n){return n(function(){zo(t)&&Bo(e)})}function zo(e){var t=e.getSnapshot;e=e.value;try{var n=t();return!yr(e,n)}catch{return!0}}function Bo(e){var t=$r(e,2);t!==null&&mu(t,e,2)}function Vo(e){var t=Do();if(typeof e==`function`){var n=e;if(e=n(),po){Me(!0);try{n()}finally{Me(!1)}}}return t.memoizedState=t.baseState=e,t.queue={pending:null,lanes:0,dispatch:null,lastRenderedReducer:jo,lastRenderedState:e},t}function Ho(e,t,n,r){return e.baseState=n,No(e,co,typeof r==`function`?r:jo)}function Uo(e,t,n,r,i){if(js(e))throw Error(a(485));if(e=t.action,e!==null){var o={payload:i,action:e,next:null,isTransition:!0,status:`pending`,value:null,reason:null,listeners:[],then:function(e){o.listeners.push(e)}};P.T===null?o.isTransition=!1:n(!0),r(o),n=t.pending,n===null?(o.next=t.pending=o,Wo(t,o)):(o.next=n.next,t.pending=n.next=o)}}function Wo(e,t){var n=t.action,r=t.payload,i=e.state;if(t.isTransition){var a=P.T,o={};P.T=o;try{var s=n(i,r),c=P.S;c!==null&&c(o,s),Go(e,t,s)}catch(n){qo(e,t,n)}finally{a!==null&&o.types!==null&&(a.types=o.types),P.T=a}}else try{a=n(i,r),Go(e,t,a)}catch(n){qo(e,t,n)}}function Go(e,t,n){typeof n==`object`&&n&&typeof n.then==`function`?n.then(function(n){Ko(e,t,n)},function(n){return qo(e,t,n)}):Ko(e,t,n)}function Ko(e,t,n){t.status=`fulfilled`,t.value=n,Jo(t),e.state=n,t=e.pending,t!==null&&(n=t.next,n===t?e.pending=null:(n=n.next,t.next=n,Wo(e,n)))}function qo(e,t,n){var r=e.pending;if(e.pending=null,r!==null){r=r.next;do t.status=`rejected`,t.reason=n,Jo(t),t=t.next;while(t!==r)}e.action=null}function Jo(e){e=e.listeners;for(var t=0;t<e.length;t++)(0,e[t])()}function Yo(e,t){return t}function Xo(e,t){if(W){var n=Il.formState;if(n!==null){a:{var r=G;if(W){if(U){b:{for(var i=U,a=ji;i.nodeType!==8;){if(!a){i=null;break b}if(i=lf(i.nextSibling),i===null){i=null;break b}}a=i.data,i=a===`F!`||a===`F`?i:null}if(i){U=lf(i.nextSibling),r=i.data===`F!`;break a}}Ni(r)}r=!1}r&&(t=n[0])}}return n=Do(),n.memoizedState=n.baseState=t,r={pending:null,lanes:0,dispatch:null,lastRenderedReducer:Yo,lastRenderedState:t},n.queue=r,n=Os.bind(null,G,r),r.dispatch=n,r=Vo(!1),a=As.bind(null,G,!1,r.queue),r=Do(),i={state:t,dispatch:null,action:e,pending:null},r.queue=i,n=Uo.bind(null,G,i,a,n),i.dispatch=n,r.memoizedState=e,[t,n,!1]}function Zo(e){return Qo(K(),co,e)}function Qo(e,t,n){if(t=No(e,t,Yo)[0],e=Mo(jo)[0],typeof t==`object`&&t&&typeof t.then==`function`)try{var r=ko(t)}catch(e){throw e===_a?ya:e}else r=t;t=K();var i=t.queue,a=i.dispatch;return n!==t.memoizedState&&(G.flags|=2048,ts(9,{destroy:void 0},$o.bind(null,i,n),null)),[r,a,e]}function $o(e,t){e.action=t}function es(e){var t=K(),n=co;if(n!==null)return Qo(t,n,e);K(),t=t.memoizedState,n=K();var r=n.queue.dispatch;return n.memoizedState=e,[t,r,!1]}function ts(e,t,n,r){return e={tag:e,create:n,deps:r,inst:t,next:null},t=G.updateQueue,t===null&&(t=Oo(),G.updateQueue=t),n=t.lastEffect,n===null?t.lastEffect=e.next=e:(r=n.next,n.next=e,e.next=r,t.lastEffect=e),e}function ns(){return K().memoizedState}function rs(e,t,n,r){var i=Do();G.flags|=e,i.memoizedState=ts(1|t,{destroy:void 0},n,r===void 0?null:r)}function is(e,t,n,r){var i=K();r=r===void 0?null:r;var a=i.memoizedState.inst;co!==null&&r!==null&&yo(r,co.memoizedState.deps)?i.memoizedState=ts(t,a,n,r):(G.flags|=e,i.memoizedState=ts(1|t,a,n,r))}function as(e,t){rs(8390656,8,e,t)}function os(e,t){is(2048,8,e,t)}function ss(e){G.flags|=4;var t=G.updateQueue;if(t===null)t=Oo(),G.updateQueue=t,t.events=[e];else{var n=t.events;n===null?t.events=[e]:n.push(e)}}function cs(e){var t=K().memoizedState;return ss({ref:t,nextImpl:e}),function(){if(Y&2)throw Error(a(440));return t.impl.apply(void 0,arguments)}}function ls(e,t){return is(4,2,e,t)}function us(e,t){return is(4,4,e,t)}function ds(e,t){if(typeof t==`function`){e=e();var n=t(e);return function(){typeof n==`function`?n():t(null)}}if(t!=null)return e=e(),t.current=e,function(){t.current=null}}function fs(e,t,n){n=n==null?null:n.concat([e]),is(4,4,ds.bind(null,t,e),n)}function ps(){}function ms(e,t){var n=K();t=t===void 0?null:t;var r=n.memoizedState;return t!==null&&yo(t,r[1])?r[0]:(n.memoizedState=[e,t],e)}function hs(e,t){var n=K();t=t===void 0?null:t;var r=n.memoizedState;if(t!==null&&yo(t,r[1]))return r[0];if(r=e(),po){Me(!0);try{e()}finally{Me(!1)}}return n.memoizedState=[r,t],r}function gs(e,t,n){return n===void 0||so&1073741824&&!(Z&261930)?e.memoizedState=t:(e.memoizedState=n,e=pu(),G.lanes|=e,Wl|=e,n)}function _s(e,t,n,r){return yr(n,t)?n:qa.current===null?!(so&42)||so&1073741824&&!(Z&261930)?($s=!0,e.memoizedState=n):(e=pu(),G.lanes|=e,Wl|=e,t):(e=gs(e,n,r),yr(e,t)||($s=!0),e)}function vs(e,t,n,r,i){var a=F.p;F.p=a!==0&&8>a?a:8;var o=P.T,s={};P.T=s,As(e,!1,t,n);try{var c=i(),l=P.S;l!==null&&l(s,c),typeof c==`object`&&c&&typeof c.then==`function`?ks(e,t,da(c,r),fu(e)):ks(e,t,r,fu(e))}catch(n){ks(e,t,{then:function(){},status:`rejected`,reason:n},fu())}finally{F.p=a,o!==null&&s.types!==null&&(o.types=s.types),P.T=o}}function ys(){}function bs(e,t,n,r){if(e.tag!==5)throw Error(a(476));var i=xs(e).queue;vs(e,i,t,ee,n===null?ys:function(){return Ss(e),n(r)})}function xs(e){var t=e.memoizedState;if(t!==null)return t;t={memoizedState:ee,baseState:ee,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:jo,lastRenderedState:ee},next:null};var n={};return t.next={memoizedState:n,baseState:n,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:jo,lastRenderedState:n},next:null},e.memoizedState=t,e=e.alternate,e!==null&&(e.memoizedState=t),t}function Ss(e){var t=xs(e);t.next===null&&(t=e.alternate.memoizedState),ks(e,t.next.queue,{},fu())}function Cs(){return Xi(Qf)}function ws(){return K().memoizedState}function Ts(){return K().memoizedState}function Es(e){for(var t=e.return;t!==null;){switch(t.tag){case 24:case 3:var n=fu();e=Ra(n);var r=za(t,e,n);r!==null&&(mu(r,t,n),Ba(r,t,n)),t={cache:ra()},e.payload=t;return}t=t.return}}function Ds(e,t,n){var r=fu();n={lane:r,revertLane:0,gesture:null,action:n,hasEagerState:!1,eagerState:null,next:null},js(e)?Ms(t,n):(n=Qr(e,t,n,r),n!==null&&(mu(n,e,r),Ns(n,t,r)))}function Os(e,t,n){ks(e,t,n,fu())}function ks(e,t,n,r){var i={lane:r,revertLane:0,gesture:null,action:n,hasEagerState:!1,eagerState:null,next:null};if(js(e))Ms(t,i);else{var a=e.alternate;if(e.lanes===0&&(a===null||a.lanes===0)&&(a=t.lastRenderedReducer,a!==null))try{var o=t.lastRenderedState,s=a(o,n);if(i.hasEagerState=!0,i.eagerState=s,yr(s,o))return Zr(e,t,i,0),Il===null&&Xr(),!1}catch{}if(n=Qr(e,t,i,r),n!==null)return mu(n,e,r),Ns(n,t,r),!0}return!1}function As(e,t,n,r){if(r={lane:2,revertLane:dd(),gesture:null,action:r,hasEagerState:!1,eagerState:null,next:null},js(e)){if(t)throw Error(a(479))}else t=Qr(e,n,r,2),t!==null&&mu(t,e,2)}function js(e){var t=e.alternate;return e===G||t!==null&&t===G}function Ms(e,t){fo=uo=!0;var n=e.pending;n===null?t.next=t:(t.next=n.next,n.next=t),e.pending=t}function Ns(e,t,n){if(n&4194048){var r=t.lanes;r&=e.pendingLanes,n|=r,t.lanes=n,V(e,n)}}var Ps={readContext:Xi,use:q,useCallback:vo,useContext:vo,useEffect:vo,useImperativeHandle:vo,useLayoutEffect:vo,useInsertionEffect:vo,useMemo:vo,useReducer:vo,useRef:vo,useState:vo,useDebugValue:vo,useDeferredValue:vo,useTransition:vo,useSyncExternalStore:vo,useId:vo,useHostTransitionStatus:vo,useFormState:vo,useActionState:vo,useOptimistic:vo,useMemoCache:vo,useCacheRefresh:vo};Ps.useEffectEvent=vo;var Fs={readContext:Xi,use:q,useCallback:function(e,t){return Do().memoizedState=[e,t===void 0?null:t],e},useContext:Xi,useEffect:as,useImperativeHandle:function(e,t,n){n=n==null?null:n.concat([e]),rs(4194308,4,ds.bind(null,t,e),n)},useLayoutEffect:function(e,t){return rs(4194308,4,e,t)},useInsertionEffect:function(e,t){rs(4,2,e,t)},useMemo:function(e,t){var n=Do();t=t===void 0?null:t;var r=e();if(po){Me(!0);try{e()}finally{Me(!1)}}return n.memoizedState=[r,t],r},useReducer:function(e,t,n){var r=Do();if(n!==void 0){var i=n(t);if(po){Me(!0);try{n(t)}finally{Me(!1)}}}else i=t;return r.memoizedState=r.baseState=i,e={pending:null,lanes:0,dispatch:null,lastRenderedReducer:e,lastRenderedState:i},r.queue=e,e=e.dispatch=Ds.bind(null,G,e),[r.memoizedState,e]},useRef:function(e){var t=Do();return e={current:e},t.memoizedState=e},useState:function(e){e=Vo(e);var t=e.queue,n=Os.bind(null,G,t);return t.dispatch=n,[e.memoizedState,n]},useDebugValue:ps,useDeferredValue:function(e,t){return gs(Do(),e,t)},useTransition:function(){var e=Vo(!1);return e=vs.bind(null,G,e.queue,!0,!1),Do().memoizedState=e,[!1,e]},useSyncExternalStore:function(e,t,n){var r=G,i=Do();if(W){if(n===void 0)throw Error(a(407));n=n()}else{if(n=t(),Il===null)throw Error(a(349));Z&127||Io(r,t,n)}i.memoizedState=n;var o={value:n,getSnapshot:t};return i.queue=o,as(Ro.bind(null,r,o,e),[e]),r.flags|=2048,ts(9,{destroy:void 0},Lo.bind(null,r,o,n,t),null),n},useId:function(){var e=Do(),t=Il.identifierPrefix;if(W){var n=Ci,r=Si;n=(r&~(1<<32-Ne(r)-1)).toString(32)+n,t=`_`+t+`R_`+n,n=mo++,0<n&&(t+=`H`+n.toString(32)),t+=`_`}else n=_o++,t=`_`+t+`r_`+n.toString(32)+`_`;return e.memoizedState=t},useHostTransitionStatus:Cs,useFormState:Xo,useActionState:Xo,useOptimistic:function(e){var t=Do();t.memoizedState=t.baseState=e;var n={pending:null,lanes:0,dispatch:null,lastRenderedReducer:null,lastRenderedState:null};return t.queue=n,t=As.bind(null,G,!0,n),n.dispatch=t,[e,t]},useMemoCache:Ao,useCacheRefresh:function(){return Do().memoizedState=Es.bind(null,G)},useEffectEvent:function(e){var t=Do(),n={impl:e};return t.memoizedState=n,function(){if(Y&2)throw Error(a(440));return n.impl.apply(void 0,arguments)}}},Is={readContext:Xi,use:q,useCallback:ms,useContext:Xi,useEffect:os,useImperativeHandle:fs,useInsertionEffect:ls,useLayoutEffect:us,useMemo:hs,useReducer:Mo,useRef:ns,useState:function(){return Mo(jo)},useDebugValue:ps,useDeferredValue:function(e,t){return _s(K(),co.memoizedState,e,t)},useTransition:function(){var e=Mo(jo)[0],t=K().memoizedState;return[typeof e==`boolean`?e:ko(e),t]},useSyncExternalStore:Fo,useId:ws,useHostTransitionStatus:Cs,useFormState:Zo,useActionState:Zo,useOptimistic:function(e,t){return Ho(K(),co,e,t)},useMemoCache:Ao,useCacheRefresh:Ts};Is.useEffectEvent=cs;var Ls={readContext:Xi,use:q,useCallback:ms,useContext:Xi,useEffect:os,useImperativeHandle:fs,useInsertionEffect:ls,useLayoutEffect:us,useMemo:hs,useReducer:Po,useRef:ns,useState:function(){return Po(jo)},useDebugValue:ps,useDeferredValue:function(e,t){var n=K();return co===null?gs(n,e,t):_s(n,co.memoizedState,e,t)},useTransition:function(){var e=Po(jo)[0],t=K().memoizedState;return[typeof e==`boolean`?e:ko(e),t]},useSyncExternalStore:Fo,useId:ws,useHostTransitionStatus:Cs,useFormState:es,useActionState:es,useOptimistic:function(e,t){var n=K();return co===null?(n.baseState=e,[e,n.queue.dispatch]):Ho(n,co,e,t)},useMemoCache:Ao,useCacheRefresh:Ts};Ls.useEffectEvent=cs;function Rs(e,t,n,r){t=e.memoizedState,n=n(r,t),n=n==null?t:p({},t,n),e.memoizedState=n,e.lanes===0&&(e.updateQueue.baseState=n)}var zs={enqueueSetState:function(e,t,n){e=e._reactInternals;var r=fu(),i=Ra(r);i.payload=t,n!=null&&(i.callback=n),t=za(e,i,r),t!==null&&(mu(t,e,r),Ba(t,e,r))},enqueueReplaceState:function(e,t,n){e=e._reactInternals;var r=fu(),i=Ra(r);i.tag=1,i.payload=t,n!=null&&(i.callback=n),t=za(e,i,r),t!==null&&(mu(t,e,r),Ba(t,e,r))},enqueueForceUpdate:function(e,t){e=e._reactInternals;var n=fu(),r=Ra(n);r.tag=2,t!=null&&(r.callback=t),t=za(e,r,n),t!==null&&(mu(t,e,n),Ba(t,e,n))}};function Bs(e,t,n,r,i,a,o){return e=e.stateNode,typeof e.shouldComponentUpdate==`function`?e.shouldComponentUpdate(r,a,o):t.prototype&&t.prototype.isPureReactComponent?!br(n,r)||!br(i,a):!0}function Vs(e,t,n,r){e=t.state,typeof t.componentWillReceiveProps==`function`&&t.componentWillReceiveProps(n,r),typeof t.UNSAFE_componentWillReceiveProps==`function`&&t.UNSAFE_componentWillReceiveProps(n,r),t.state!==e&&zs.enqueueReplaceState(t,t.state,null)}function Hs(e,t){var n=t;if(`ref`in t)for(var r in n={},t)r!==`ref`&&(n[r]=t[r]);if(e=e.defaultProps)for(var i in n===t&&(n=p({},n)),e)n[i]===void 0&&(n[i]=e[i]);return n}function Us(e){Kr(e)}function Ws(e){console.error(e)}function Gs(e){Kr(e)}function Ks(e,t){try{var n=e.onUncaughtError;n(t.value,{componentStack:t.stack})}catch(e){setTimeout(function(){throw e})}}function qs(e,t,n){try{var r=e.onCaughtError;r(n.value,{componentStack:n.stack,errorBoundary:t.tag===1?t.stateNode:null})}catch(e){setTimeout(function(){throw e})}}function Js(e,t,n){return n=Ra(n),n.tag=3,n.payload={element:null},n.callback=function(){Ks(e,t)},n}function Ys(e){return e=Ra(e),e.tag=3,e}function Xs(e,t,n,r){var i=n.type.getDerivedStateFromError;if(typeof i==`function`){var a=r.value;e.payload=function(){return i(a)},e.callback=function(){qs(t,n,r)}}var o=n.stateNode;o!==null&&typeof o.componentDidCatch==`function`&&(e.callback=function(){qs(t,n,r),typeof i!=`function`&&(nu===null?nu=new Set([this]):nu.add(this));var e=r.stack;this.componentDidCatch(r.value,{componentStack:e===null?``:e})})}function Zs(e,t,n,r,i){if(n.flags|=32768,typeof r==`object`&&r&&typeof r.then==`function`){if(t=n.alternate,t!==null&&qi(t,n,i,!0),n=Qa.current,n!==null){switch(n.tag){case 31:case 13:return $a===null?Eu():n.alternate===null&&Ul===0&&(Ul=3),n.flags&=-257,n.flags|=65536,n.lanes=i,r===ba?n.flags|=16384:(t=n.updateQueue,t===null?n.updateQueue=new Set([r]):t.add(r),Gu(e,r,i)),!1;case 22:return n.flags|=65536,r===ba?n.flags|=16384:(t=n.updateQueue,t===null?(t={transitions:null,markerInstances:null,retryQueue:new Set([r])},n.updateQueue=t):(n=t.retryQueue,n===null?t.retryQueue=new Set([r]):n.add(r)),Gu(e,r,i)),!1}throw Error(a(435,n.tag))}return Gu(e,r,i),Eu(),!1}if(W)return t=Qa.current,t===null?(r!==Mi&&(t=Error(a(423),{cause:r}),zi(mi(t,n))),e=e.current.alternate,e.flags|=65536,i&=-i,e.lanes|=i,r=mi(r,n),i=Js(e.stateNode,r,i),Va(e,i),Ul!==4&&(Ul=2)):(!(t.flags&65536)&&(t.flags|=256),t.flags|=65536,t.lanes=i,r!==Mi&&(e=Error(a(422),{cause:r}),zi(mi(e,n)))),!1;var o=Error(a(520),{cause:r});if(o=mi(o,n),Yl===null?Yl=[o]:Yl.push(o),Ul!==4&&(Ul=2),t===null)return!0;r=mi(r,n),n=t;do{switch(n.tag){case 3:return n.flags|=65536,e=i&-i,n.lanes|=e,e=Js(n.stateNode,r,e),Va(n,e),!1;case 1:if(t=n.type,o=n.stateNode,!(n.flags&128)&&(typeof t.getDerivedStateFromError==`function`||o!==null&&typeof o.componentDidCatch==`function`&&(nu===null||!nu.has(o))))return n.flags|=65536,i&=-i,n.lanes|=i,i=Ys(i),Xs(i,e,n,r),Va(n,i),!1}n=n.return}while(n!==null);return!1}var Qs=Error(a(461)),$s=!1;function ec(e,t,n,r){t.child=e===null?Pa(t,null,n,r):Na(t,e.child,n,r)}function tc(e,t,n,r,i){n=n.render;var a=t.ref;if(`ref`in r){var o={};for(var s in r)s!==`ref`&&(o[s]=r[s])}else o=r;return Yi(t),r=bo(e,t,n,o,a,i),s=wo(),e!==null&&!$s?(To(e,t,i),Tc(e,t,i)):(W&&s&&Ei(t),t.flags|=1,ec(e,t,r,i),t.child)}function nc(e,t,n,r,i){if(e===null){var a=n.type;return typeof a==`function`&&!ai(a)&&a.defaultProps===void 0&&n.compare===null?(t.tag=15,t.type=a,rc(e,t,a,r,i)):(e=ci(n.type,null,r,t,t.mode,i),e.ref=t.ref,e.return=t,t.child=e)}if(a=e.child,!Ec(e,i)){var o=a.memoizedProps;if(n=n.compare,n=n===null?br:n,n(o,r)&&e.ref===t.ref)return Tc(e,t,i)}return t.flags|=1,e=oi(a,r),e.ref=t.ref,e.return=t,t.child=e}function rc(e,t,n,r,i){if(e!==null){var a=e.memoizedProps;if(br(a,r)&&e.ref===t.ref){if($s=!1,t.pendingProps=r=a,Ec(e,i))e.flags&131072&&($s=!0);else return t.lanes=e.lanes,Tc(e,t,i)}}return dc(e,t,n,r,i)}function ic(e,t,n,r){var i=r.children,a=e===null?null:e.memoizedState;if(e===null&&t.stateNode===null&&(t.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),r.mode===`hidden`){if(t.flags&128){if(a=a===null?n:a.baseLanes|n,e!==null){for(r=t.child=e.child,i=0;r!==null;)i=i|r.lanes|r.childLanes,r=r.sibling;r=i&~a}else r=0,t.child=null;return oc(e,t,a,n,r)}if(n&536870912)t.memoizedState={baseLanes:0,cachePool:null},e!==null&&ha(t,a===null?null:a.cachePool),a===null?Xa():Ya(t,a),no(t);else return r=t.lanes=536870912,oc(e,t,a===null?n:a.baseLanes|n,n,r)}else a===null?(e!==null&&ha(t,null),Xa(),ro(t)):(ha(t,a.cachePool),Ya(t,a),ro(t),t.memoizedState=null);return ec(e,t,i,n),t.child}function ac(e,t){return e!==null&&e.tag===22||t.stateNode!==null||(t.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),t.sibling}function oc(e,t,n,r,i){var a=ma();return a=a===null?null:{parent:na._currentValue,pool:a},t.memoizedState={baseLanes:n,cachePool:a},e!==null&&ha(t,null),Xa(),no(t),e!==null&&qi(e,t,r,!0),t.childLanes=i,null}function sc(e,t){return t=bc({mode:t.mode,children:t.children},e.mode),t.ref=e.ref,e.child=t,t.return=e,t}function cc(e,t,n){return Na(t,e.child,null,n),e=sc(t,t.pendingProps),e.flags|=2,io(t),t.memoizedState=null,e}function lc(e,t,n){var r=t.pendingProps,i=!!(t.flags&128);if(t.flags&=-129,e===null){if(W){if(r.mode===`hidden`)return e=sc(t,r),t.lanes=536870912,ac(null,e);if(to(t),(e=U)?(e=af(e,ji),e=e!==null&&e.data===`&`?e:null,e!==null&&(t.memoizedState={dehydrated:e,treeContext:xi===null?null:{id:Si,overflow:Ci},retryLane:536870912,hydrationErrors:null},n=di(e),n.return=t,t.child=n,ki=t,U=null)):e=null,e===null)throw Ni(t);return t.lanes=536870912,null}return sc(t,r)}var o=e.memoizedState;if(o!==null){var s=o.dehydrated;if(to(t),i){if(t.flags&256)t.flags&=-257,t=cc(e,t,n);else if(t.memoizedState!==null)t.child=e.child,t.flags|=128,t=null;else throw Error(a(558))}else if($s||qi(e,t,n,!1),i=(n&e.childLanes)!==0,$s||i){if(r=Il,r!==null&&(s=Ze(r,n),s!==0&&s!==o.retryLane))throw o.retryLane=s,$r(e,s),mu(r,e,s),Qs;Eu(),t=cc(e,t,n)}else e=o.treeContext,U=lf(s.nextSibling),ki=t,W=!0,Ai=null,ji=!1,e!==null&&Oi(t,e),t=sc(t,r),t.flags|=4096;return t}return e=oi(e.child,{mode:r.mode,children:r.children}),e.ref=t.ref,t.child=e,e.return=t,e}function uc(e,t){var n=t.ref;if(n===null)e!==null&&e.ref!==null&&(t.flags|=4194816);else{if(typeof n!=`function`&&typeof n!=`object`)throw Error(a(284));(e===null||e.ref!==n)&&(t.flags|=4194816)}}function dc(e,t,n,r,i){return Yi(t),n=bo(e,t,n,r,void 0,i),r=wo(),e!==null&&!$s?(To(e,t,i),Tc(e,t,i)):(W&&r&&Ei(t),t.flags|=1,ec(e,t,n,i),t.child)}function fc(e,t,n,r,i,a){return Yi(t),t.updateQueue=null,n=So(t,r,n,i),xo(e),r=wo(),e!==null&&!$s?(To(e,t,a),Tc(e,t,a)):(W&&r&&Ei(t),t.flags|=1,ec(e,t,n,a),t.child)}function pc(e,t,n,r,i){if(Yi(t),t.stateNode===null){var a=ni,o=n.contextType;typeof o==`object`&&o&&(a=Xi(o)),a=new n(r,a),t.memoizedState=a.state!==null&&a.state!==void 0?a.state:null,a.updater=zs,t.stateNode=a,a._reactInternals=t,a=t.stateNode,a.props=r,a.state=t.memoizedState,a.refs={},Ia(t),o=n.contextType,a.context=typeof o==`object`&&o?Xi(o):ni,a.state=t.memoizedState,o=n.getDerivedStateFromProps,typeof o==`function`&&(Rs(t,n,o,r),a.state=t.memoizedState),typeof n.getDerivedStateFromProps==`function`||typeof a.getSnapshotBeforeUpdate==`function`||typeof a.UNSAFE_componentWillMount!=`function`&&typeof a.componentWillMount!=`function`||(o=a.state,typeof a.componentWillMount==`function`&&a.componentWillMount(),typeof a.UNSAFE_componentWillMount==`function`&&a.UNSAFE_componentWillMount(),o!==a.state&&zs.enqueueReplaceState(a,a.state,null),Wa(t,r,a,i),Ua(),a.state=t.memoizedState),typeof a.componentDidMount==`function`&&(t.flags|=4194308),r=!0}else if(e===null){a=t.stateNode;var s=t.memoizedProps,c=Hs(n,s);a.props=c;var l=a.context,u=n.contextType;o=ni,typeof u==`object`&&u&&(o=Xi(u));var d=n.getDerivedStateFromProps;u=typeof d==`function`||typeof a.getSnapshotBeforeUpdate==`function`,s=t.pendingProps!==s,u||typeof a.UNSAFE_componentWillReceiveProps!=`function`&&typeof a.componentWillReceiveProps!=`function`||(s||l!==o)&&Vs(t,a,r,o),Fa=!1;var f=t.memoizedState;a.state=f,Wa(t,r,a,i),Ua(),l=t.memoizedState,s||f!==l||Fa?(typeof d==`function`&&(Rs(t,n,d,r),l=t.memoizedState),(c=Fa||Bs(t,n,c,r,f,l,o))?(u||typeof a.UNSAFE_componentWillMount!=`function`&&typeof a.componentWillMount!=`function`||(typeof a.componentWillMount==`function`&&a.componentWillMount(),typeof a.UNSAFE_componentWillMount==`function`&&a.UNSAFE_componentWillMount()),typeof a.componentDidMount==`function`&&(t.flags|=4194308)):(typeof a.componentDidMount==`function`&&(t.flags|=4194308),t.memoizedProps=r,t.memoizedState=l),a.props=r,a.state=l,a.context=o,r=c):(typeof a.componentDidMount==`function`&&(t.flags|=4194308),r=!1)}else{a=t.stateNode,La(e,t),o=t.memoizedProps,u=Hs(n,o),a.props=u,d=t.pendingProps,f=a.context,l=n.contextType,c=ni,typeof l==`object`&&l&&(c=Xi(l)),s=n.getDerivedStateFromProps,(l=typeof s==`function`||typeof a.getSnapshotBeforeUpdate==`function`)||typeof a.UNSAFE_componentWillReceiveProps!=`function`&&typeof a.componentWillReceiveProps!=`function`||(o!==d||f!==c)&&Vs(t,a,r,c),Fa=!1,f=t.memoizedState,a.state=f,Wa(t,r,a,i),Ua();var p=t.memoizedState;o!==d||f!==p||Fa||e!==null&&e.dependencies!==null&&Ji(e.dependencies)?(typeof s==`function`&&(Rs(t,n,s,r),p=t.memoizedState),(u=Fa||Bs(t,n,u,r,f,p,c)||e!==null&&e.dependencies!==null&&Ji(e.dependencies))?(l||typeof a.UNSAFE_componentWillUpdate!=`function`&&typeof a.componentWillUpdate!=`function`||(typeof a.componentWillUpdate==`function`&&a.componentWillUpdate(r,p,c),typeof a.UNSAFE_componentWillUpdate==`function`&&a.UNSAFE_componentWillUpdate(r,p,c)),typeof a.componentDidUpdate==`function`&&(t.flags|=4),typeof a.getSnapshotBeforeUpdate==`function`&&(t.flags|=1024)):(typeof a.componentDidUpdate!=`function`||o===e.memoizedProps&&f===e.memoizedState||(t.flags|=4),typeof a.getSnapshotBeforeUpdate!=`function`||o===e.memoizedProps&&f===e.memoizedState||(t.flags|=1024),t.memoizedProps=r,t.memoizedState=p),a.props=r,a.state=p,a.context=c,r=u):(typeof a.componentDidUpdate!=`function`||o===e.memoizedProps&&f===e.memoizedState||(t.flags|=4),typeof a.getSnapshotBeforeUpdate!=`function`||o===e.memoizedProps&&f===e.memoizedState||(t.flags|=1024),r=!1)}return a=r,uc(e,t),r=!!(t.flags&128),a||r?(a=t.stateNode,n=r&&typeof n.getDerivedStateFromError!=`function`?null:a.render(),t.flags|=1,e!==null&&r?(t.child=Na(t,e.child,null,i),t.child=Na(t,null,n,i)):ec(e,t,n,i),t.memoizedState=a.state,e=t.child):e=Tc(e,t,i),e}function mc(e,t,n,r){return Li(),t.flags|=256,ec(e,t,n,r),t.child}var hc={dehydrated:null,treeContext:null,retryLane:0,hydrationErrors:null};function gc(e){return{baseLanes:e,cachePool:ga()}}function _c(e,t,n){return e=e===null?0:e.childLanes&~n,t&&(e|=ql),e}function vc(e,t,n){var r=t.pendingProps,i=!1,o=!!(t.flags&128),s;if((s=o)||(s=e!==null&&e.memoizedState===null?!1:!!(ao.current&2)),s&&(i=!0,t.flags&=-129),s=!!(t.flags&32),t.flags&=-33,e===null){if(W){if(i?eo(t):ro(t),(e=U)?(e=af(e,ji),e=e!==null&&e.data!==`&`?e:null,e!==null&&(t.memoizedState={dehydrated:e,treeContext:xi===null?null:{id:Si,overflow:Ci},retryLane:536870912,hydrationErrors:null},n=di(e),n.return=t,t.child=n,ki=t,U=null)):e=null,e===null)throw Ni(t);return sf(e)?t.lanes=32:t.lanes=536870912,null}var c=r.children;return r=r.fallback,i?(ro(t),i=t.mode,c=bc({mode:`hidden`,children:c},i),r=li(r,i,n,null),c.return=t,r.return=t,c.sibling=r,t.child=c,r=t.child,r.memoizedState=gc(n),r.childLanes=_c(e,s,n),t.memoizedState=hc,ac(null,r)):(eo(t),yc(t,c))}var l=e.memoizedState;if(l!==null&&(c=l.dehydrated,c!==null)){if(o)t.flags&256?(eo(t),t.flags&=-257,t=xc(e,t,n)):t.memoizedState===null?(ro(t),c=r.fallback,i=t.mode,r=bc({mode:`visible`,children:r.children},i),c=li(c,i,n,null),c.flags|=2,r.return=t,c.return=t,r.sibling=c,t.child=r,Na(t,e.child,null,n),r=t.child,r.memoizedState=gc(n),r.childLanes=_c(e,s,n),t.memoizedState=hc,t=ac(null,r)):(ro(t),t.child=e.child,t.flags|=128,t=null);else if(eo(t),sf(c)){if(s=c.nextSibling&&c.nextSibling.dataset,s)var u=s.dgst;s=u,r=Error(a(419)),r.stack=``,r.digest=s,zi({value:r,source:null,stack:null}),t=xc(e,t,n)}else if($s||qi(e,t,n,!1),s=(n&e.childLanes)!==0,$s||s){if(s=Il,s!==null&&(r=Ze(s,n),r!==0&&r!==l.retryLane))throw l.retryLane=r,$r(e,r),mu(s,e,r),Qs;of(c)||Eu(),t=xc(e,t,n)}else of(c)?(t.flags|=192,t.child=e.child,t=null):(e=l.treeContext,U=lf(c.nextSibling),ki=t,W=!0,Ai=null,ji=!1,e!==null&&Oi(t,e),t=yc(t,r.children),t.flags|=4096);return t}return i?(ro(t),c=r.fallback,i=t.mode,l=e.child,u=l.sibling,r=oi(l,{mode:`hidden`,children:r.children}),r.subtreeFlags=l.subtreeFlags&65011712,u===null?(c=li(c,i,n,null),c.flags|=2):c=oi(u,c),c.return=t,r.return=t,r.sibling=c,t.child=r,ac(null,r),r=t.child,c=e.child.memoizedState,c===null?c=gc(n):(i=c.cachePool,i===null?i=ga():(l=na._currentValue,i=i.parent===l?i:{parent:l,pool:l}),c={baseLanes:c.baseLanes|n,cachePool:i}),r.memoizedState=c,r.childLanes=_c(e,s,n),t.memoizedState=hc,ac(e.child,r)):(eo(t),n=e.child,e=n.sibling,n=oi(n,{mode:`visible`,children:r.children}),n.return=t,n.sibling=null,e!==null&&(s=t.deletions,s===null?(t.deletions=[e],t.flags|=16):s.push(e)),t.child=n,t.memoizedState=null,n)}function yc(e,t){return t=bc({mode:`visible`,children:t},e.mode),t.return=e,e.child=t}function bc(e,t){return e=ii(22,e,null,t),e.lanes=0,e}function xc(e,t,n){return Na(t,e.child,null,n),e=yc(t,t.pendingProps.children),e.flags|=2,t.memoizedState=null,e}function Sc(e,t,n){e.lanes|=t;var r=e.alternate;r!==null&&(r.lanes|=t),Gi(e.return,t,n)}function Cc(e,t,n,r,i,a){var o=e.memoizedState;o===null?e.memoizedState={isBackwards:t,rendering:null,renderingStartTime:0,last:r,tail:n,tailMode:i,treeForkCount:a}:(o.isBackwards=t,o.rendering=null,o.renderingStartTime=0,o.last=r,o.tail=n,o.tailMode=i,o.treeForkCount=a)}function wc(e,t,n){var r=t.pendingProps,i=r.revealOrder,a=r.tail;r=r.children;var o=ao.current,s=!!(o&2);if(s?(o=o&1|2,t.flags|=128):o&=1,R(ao,o),ec(e,t,r,n),r=W?vi:0,!s&&e!==null&&e.flags&128)a:for(e=t.child;e!==null;){if(e.tag===13)e.memoizedState!==null&&Sc(e,n,t);else if(e.tag===19)Sc(e,n,t);else if(e.child!==null){e.child.return=e,e=e.child;continue}if(e===t)break a;for(;e.sibling===null;){if(e.return===null||e.return===t)break a;e=e.return}e.sibling.return=e.return,e=e.sibling}switch(i){case`forwards`:for(n=t.child,i=null;n!==null;)e=n.alternate,e!==null&&oo(e)===null&&(i=n),n=n.sibling;n=i,n===null?(i=t.child,t.child=null):(i=n.sibling,n.sibling=null),Cc(t,!1,i,n,a,r);break;case`backwards`:case`unstable_legacy-backwards`:for(n=null,i=t.child,t.child=null;i!==null;){if(e=i.alternate,e!==null&&oo(e)===null){t.child=i;break}e=i.sibling,i.sibling=n,n=i,i=e}Cc(t,!0,n,null,a,r);break;case`together`:Cc(t,!1,null,null,void 0,r);break;default:t.memoizedState=null}return t.child}function Tc(e,t,n){if(e!==null&&(t.dependencies=e.dependencies),Wl|=t.lanes,(n&t.childLanes)===0){if(e!==null){if(qi(e,t,n,!1),(n&t.childLanes)===0)return null}else return null}if(e!==null&&t.child!==e.child)throw Error(a(153));if(t.child!==null){for(e=t.child,n=oi(e,e.pendingProps),t.child=n,n.return=t;e.sibling!==null;)e=e.sibling,n=n.sibling=oi(e,e.pendingProps),n.return=t;n.sibling=null}return t.child}function Ec(e,t){return(e.lanes&t)!==0||(e=e.dependencies,!!(e!==null&&Ji(e)))}function Dc(e,t,n){switch(t.tag){case 3:z(t,t.stateNode.containerInfo),Ui(t,na,e.memoizedState.cache),Li();break;case 27:case 5:ce(t);break;case 4:z(t,t.stateNode.containerInfo);break;case 10:Ui(t,t.type,t.memoizedProps.value);break;case 31:if(t.memoizedState!==null)return t.flags|=128,to(t),null;break;case 13:var r=t.memoizedState;if(r!==null)return r.dehydrated===null?(n&t.child.childLanes)===0?(eo(t),e=Tc(e,t,n),e===null?null:e.sibling):vc(e,t,n):(eo(t),t.flags|=128,null);eo(t);break;case 19:var i=!!(e.flags&128);if(r=(n&t.childLanes)!==0,r||=(qi(e,t,n,!1),(n&t.childLanes)!==0),i){if(r)return wc(e,t,n);t.flags|=128}if(i=t.memoizedState,i!==null&&(i.rendering=null,i.tail=null,i.lastEffect=null),R(ao,ao.current),r)break;return null;case 22:return t.lanes=0,ic(e,t,n,t.pendingProps);case 24:Ui(t,na,e.memoizedState.cache)}return Tc(e,t,n)}function Oc(e,t,n){if(e!==null){if(e.memoizedProps!==t.pendingProps)$s=!0;else{if(!Ec(e,n)&&!(t.flags&128))return $s=!1,Dc(e,t,n);$s=!!(e.flags&131072)}}else $s=!1,W&&t.flags&1048576&&Ti(t,vi,t.index);switch(t.lanes=0,t.tag){case 16:a:{var r=t.pendingProps;if(e=Ca(t.elementType),t.type=e,typeof e==`function`)ai(e)?(r=Hs(e,r),t.tag=1,t=pc(null,t,e,r,n)):(t.tag=0,t=dc(null,t,e,r,n));else{if(e!=null){var i=e.$$typeof;if(i===S){t.tag=11,t=tc(null,t,e,r,n);break a}if(i===T){t.tag=14,t=nc(null,t,e,r,n);break a}}throw t=M(e)||e,Error(a(306,t,``))}}return t;case 0:return dc(e,t,t.type,t.pendingProps,n);case 1:return r=t.type,i=Hs(r,t.pendingProps),pc(e,t,r,i,n);case 3:a:{if(z(t,t.stateNode.containerInfo),e===null)throw Error(a(387));r=t.pendingProps;var o=t.memoizedState;i=o.element,La(e,t),Wa(t,r,null,n);var s=t.memoizedState;if(r=s.cache,Ui(t,na,r),r!==o.cache&&Ki(t,[na],n,!0),Ua(),r=s.element,o.isDehydrated){if(o={element:r,isDehydrated:!1,cache:s.cache},t.updateQueue.baseState=o,t.memoizedState=o,t.flags&256){t=mc(e,t,r,n);break a}if(r!==i){i=mi(Error(a(424)),t),zi(i),t=mc(e,t,r,n);break a}switch(e=t.stateNode.containerInfo,e.nodeType){case 9:e=e.body;break;default:e=e.nodeName===`HTML`?e.ownerDocument.body:e}for(U=lf(e.firstChild),ki=t,W=!0,Ai=null,ji=!0,n=Pa(t,null,r,n),t.child=n;n;)n.flags=n.flags&-3|4096,n=n.sibling}else{if(Li(),r===i){t=Tc(e,t,n);break a}ec(e,t,r,n)}t=t.child}return t;case 26:return uc(e,t),e===null?(n=$(t.type,null,t.pendingProps,null))?t.memoizedState=n:W||(n=t.type,e=t.pendingProps,r=Vd(ae.current).createElement(n),r[rt]=t,r[it]=e,Fd(r,n,e),gt(r),t.stateNode=r):t.memoizedState=$(t.type,e.memoizedProps,t.pendingProps,e.memoizedState),null;case 27:return ce(t),e===null&&W&&(r=t.stateNode=pf(t.type,t.pendingProps,ae.current),ki=t,ji=!0,i=U,Qd(t.type)?(uf=i,U=lf(r.firstChild)):U=i),ec(e,t,t.pendingProps.children,n),uc(e,t),e===null&&(t.flags|=4194304),t.child;case 5:return e===null&&W&&((i=r=U)&&(r=nf(r,t.type,t.pendingProps,ji),r===null?i=!1:(t.stateNode=r,ki=t,U=lf(r.firstChild),ji=!1,i=!0)),i||Ni(t)),ce(t),i=t.type,o=t.pendingProps,s=e===null?null:e.memoizedProps,r=o.children,Wd(i,o)?r=null:s!==null&&Wd(i,s)&&(t.flags|=32),t.memoizedState!==null&&(i=bo(e,t,Co,null,null,n),Qf._currentValue=i),uc(e,t),ec(e,t,r,n),t.child;case 6:return e===null&&W&&((e=n=U)&&(n=rf(n,t.pendingProps,ji),n===null?e=!1:(t.stateNode=n,ki=t,U=null,e=!0)),e||Ni(t)),null;case 13:return vc(e,t,n);case 4:return z(t,t.stateNode.containerInfo),r=t.pendingProps,e===null?t.child=Na(t,null,r,n):ec(e,t,r,n),t.child;case 11:return tc(e,t,t.type,t.pendingProps,n);case 7:return ec(e,t,t.pendingProps,n),t.child;case 8:return ec(e,t,t.pendingProps.children,n),t.child;case 12:return ec(e,t,t.pendingProps.children,n),t.child;case 10:return r=t.pendingProps,Ui(t,t.type,r.value),ec(e,t,r.children,n),t.child;case 9:return i=t.type._context,r=t.pendingProps.children,Yi(t),i=Xi(i),r=r(i),t.flags|=1,ec(e,t,r,n),t.child;case 14:return nc(e,t,t.type,t.pendingProps,n);case 15:return rc(e,t,t.type,t.pendingProps,n);case 19:return wc(e,t,n);case 31:return lc(e,t,n);case 22:return ic(e,t,n,t.pendingProps);case 24:return Yi(t),r=Xi(na),e===null?(i=ma(),i===null&&(i=Il,o=ra(),i.pooledCache=o,o.refCount++,o!==null&&(i.pooledCacheLanes|=n),i=o),t.memoizedState={parent:r,cache:i},Ia(t),Ui(t,na,i)):((e.lanes&n)!==0&&(La(e,t),Wa(t,null,null,n),Ua()),i=e.memoizedState,o=t.memoizedState,i.parent===r?(r=o.cache,Ui(t,na,r),r!==i.cache&&Ki(t,[na],n,!0)):(i={parent:r,cache:r},t.memoizedState=i,t.lanes===0&&(t.memoizedState=t.updateQueue.baseState=i),Ui(t,na,r))),ec(e,t,t.pendingProps.children,n),t.child;case 29:throw t.pendingProps}throw Error(a(156,t.tag))}function kc(e){e.flags|=4}function Ac(e,t,n,r,i){if((t=!!(e.mode&32))&&(t=!1),t){if(e.flags|=16777216,(i&335544128)===i){if(e.stateNode.complete)e.flags|=8192;else if(Cu())e.flags|=8192;else throw wa=ba,va}}else e.flags&=-16777217}function jc(e,t){if(t.type!==`stylesheet`||t.state.loading&4)e.flags&=-16777217;else if(e.flags|=16777216,!Wf(t)){if(Cu())e.flags|=8192;else throw wa=ba,va}}function Mc(e,t){t!==null&&(e.flags|=4),e.flags&16384&&(t=e.tag===22?536870912:We(),e.lanes|=t,Jl|=t)}function Nc(e,t){if(!W)switch(e.tailMode){case`hidden`:t=e.tail;for(var n=null;t!==null;)t.alternate!==null&&(n=t),t=t.sibling;n===null?e.tail=null:n.sibling=null;break;case`collapsed`:n=e.tail;for(var r=null;n!==null;)n.alternate!==null&&(r=n),n=n.sibling;r===null?t||e.tail===null?e.tail=null:e.tail.sibling=null:r.sibling=null}}function Pc(e){var t=e.alternate!==null&&e.alternate.child===e.child,n=0,r=0;if(t)for(var i=e.child;i!==null;)n|=i.lanes|i.childLanes,r|=i.subtreeFlags&65011712,r|=i.flags&65011712,i.return=e,i=i.sibling;else for(i=e.child;i!==null;)n|=i.lanes|i.childLanes,r|=i.subtreeFlags,r|=i.flags,i.return=e,i=i.sibling;return e.subtreeFlags|=r,e.childLanes=n,t}function Fc(e,t,n){var r=t.pendingProps;switch(Di(t),t.tag){case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return Pc(t),null;case 1:return Pc(t),null;case 3:return n=t.stateNode,r=null,e!==null&&(r=e.memoizedState.cache),t.memoizedState.cache!==r&&(t.flags|=2048),Wi(na),se(),n.pendingContext&&(n.context=n.pendingContext,n.pendingContext=null),(e===null||e.child===null)&&(Ii(t)?kc(t):e===null||e.memoizedState.isDehydrated&&!(t.flags&256)||(t.flags|=1024,Ri())),Pc(t),null;case 26:var i=t.type,o=t.memoizedState;return e===null?(kc(t),o===null?(Pc(t),Ac(t,i,null,r,n)):(Pc(t),jc(t,o))):o?o===e.memoizedState?(Pc(t),t.flags&=-16777217):(kc(t),Pc(t),jc(t,o)):(e=e.memoizedProps,e!==r&&kc(t),Pc(t),Ac(t,i,e,r,n)),null;case 27:if(le(t),n=ae.current,i=t.type,e!==null&&t.stateNode!=null)e.memoizedProps!==r&&kc(t);else{if(!r){if(t.stateNode===null)throw Error(a(166));return Pc(t),null}e=re.current,Ii(t)?Pi(t,e):(e=pf(i,r,n),t.stateNode=e,kc(t))}return Pc(t),null;case 5:if(le(t),i=t.type,e!==null&&t.stateNode!=null)e.memoizedProps!==r&&kc(t);else{if(!r){if(t.stateNode===null)throw Error(a(166));return Pc(t),null}if(o=re.current,Ii(t))Pi(t,o);else{var s=Vd(ae.current);switch(o){case 1:o=s.createElementNS(`http://www.w3.org/2000/svg`,i);break;case 2:o=s.createElementNS(`http://www.w3.org/1998/Math/MathML`,i);break;default:switch(i){case`svg`:o=s.createElementNS(`http://www.w3.org/2000/svg`,i);break;case`math`:o=s.createElementNS(`http://www.w3.org/1998/Math/MathML`,i);break;case`script`:o=s.createElement(`div`),o.innerHTML=`<script><\/script>`,o=o.removeChild(o.firstChild);break;case`select`:o=typeof r.is==`string`?s.createElement(`select`,{is:r.is}):s.createElement(`select`),r.multiple?o.multiple=!0:r.size&&(o.size=r.size);break;default:o=typeof r.is==`string`?s.createElement(i,{is:r.is}):s.createElement(i)}}o[rt]=t,o[it]=r;a:for(s=t.child;s!==null;){if(s.tag===5||s.tag===6)o.appendChild(s.stateNode);else if(s.tag!==4&&s.tag!==27&&s.child!==null){s.child.return=s,s=s.child;continue}if(s===t)break a;for(;s.sibling===null;){if(s.return===null||s.return===t)break a;s=s.return}s.sibling.return=s.return,s=s.sibling}t.stateNode=o;a:switch(Fd(o,i,r),i){case`button`:case`input`:case`select`:case`textarea`:r=!!r.autoFocus;break a;case`img`:r=!0;break a;default:r=!1}r&&kc(t)}}return Pc(t),Ac(t,t.type,e===null?null:e.memoizedProps,t.pendingProps,n),null;case 6:if(e&&t.stateNode!=null)e.memoizedProps!==r&&kc(t);else{if(typeof r!=`string`&&t.stateNode===null)throw Error(a(166));if(e=ae.current,Ii(t)){if(e=t.stateNode,n=t.memoizedProps,r=null,i=ki,i!==null)switch(i.tag){case 27:case 5:r=i.memoizedProps}e[rt]=t,e=!!(e.nodeValue===n||r!==null&&!0===r.suppressHydrationWarning||Md(e.nodeValue,n)),e||Ni(t,!0)}else e=Vd(e).createTextNode(r),e[rt]=t,t.stateNode=e}return Pc(t),null;case 31:if(n=t.memoizedState,e===null||e.memoizedState!==null){if(r=Ii(t),n!==null){if(e===null){if(!r)throw Error(a(318));if(e=t.memoizedState,e=e===null?null:e.dehydrated,!e)throw Error(a(557));e[rt]=t}else Li(),!(t.flags&128)&&(t.memoizedState=null),t.flags|=4;Pc(t),e=!1}else n=Ri(),e!==null&&e.memoizedState!==null&&(e.memoizedState.hydrationErrors=n),e=!0;if(!e)return t.flags&256?(io(t),t):(io(t),null);if(t.flags&128)throw Error(a(558))}return Pc(t),null;case 13:if(r=t.memoizedState,e===null||e.memoizedState!==null&&e.memoizedState.dehydrated!==null){if(i=Ii(t),r!==null&&r.dehydrated!==null){if(e===null){if(!i)throw Error(a(318));if(i=t.memoizedState,i=i===null?null:i.dehydrated,!i)throw Error(a(317));i[rt]=t}else Li(),!(t.flags&128)&&(t.memoizedState=null),t.flags|=4;Pc(t),i=!1}else i=Ri(),e!==null&&e.memoizedState!==null&&(e.memoizedState.hydrationErrors=i),i=!0;if(!i)return t.flags&256?(io(t),t):(io(t),null)}return io(t),t.flags&128?(t.lanes=n,t):(n=r!==null,e=e!==null&&e.memoizedState!==null,n&&(r=t.child,i=null,r.alternate!==null&&r.alternate.memoizedState!==null&&r.alternate.memoizedState.cachePool!==null&&(i=r.alternate.memoizedState.cachePool.pool),o=null,r.memoizedState!==null&&r.memoizedState.cachePool!==null&&(o=r.memoizedState.cachePool.pool),o!==i&&(r.flags|=2048)),n!==e&&n&&(t.child.flags|=8192),Mc(t,t.updateQueue),Pc(t),null);case 4:return se(),e===null&&Sd(t.stateNode.containerInfo),Pc(t),null;case 10:return Wi(t.type),Pc(t),null;case 19:if(L(ao),r=t.memoizedState,r===null)return Pc(t),null;if(i=!!(t.flags&128),o=r.rendering,o===null){if(i)Nc(r,!1);else{if(Ul!==0||e!==null&&e.flags&128)for(e=t.child;e!==null;){if(o=oo(e),o!==null){for(t.flags|=128,Nc(r,!1),e=o.updateQueue,t.updateQueue=e,Mc(t,e),t.subtreeFlags=0,e=n,n=t.child;n!==null;)si(n,e),n=n.sibling;return R(ao,ao.current&1|2),W&&wi(t,r.treeForkCount),t.child}e=e.sibling}r.tail!==null&&Se()>eu&&(t.flags|=128,i=!0,Nc(r,!1),t.lanes=4194304)}}else{if(!i){if(e=oo(o),e!==null){if(t.flags|=128,i=!0,e=e.updateQueue,t.updateQueue=e,Mc(t,e),Nc(r,!0),r.tail===null&&r.tailMode===`hidden`&&!o.alternate&&!W)return Pc(t),null}else 2*Se()-r.renderingStartTime>eu&&n!==536870912&&(t.flags|=128,i=!0,Nc(r,!1),t.lanes=4194304)}r.isBackwards?(o.sibling=t.child,t.child=o):(e=r.last,e===null?t.child=o:e.sibling=o,r.last=o)}return r.tail===null?(Pc(t),null):(e=r.tail,r.rendering=e,r.tail=e.sibling,r.renderingStartTime=Se(),e.sibling=null,n=ao.current,R(ao,i?n&1|2:n&1),W&&wi(t,r.treeForkCount),e);case 22:case 23:return io(t),Za(),r=t.memoizedState!==null,e===null?r&&(t.flags|=8192):e.memoizedState!==null!==r&&(t.flags|=8192),r?n&536870912&&!(t.flags&128)&&(Pc(t),t.subtreeFlags&6&&(t.flags|=8192)):Pc(t),n=t.updateQueue,n!==null&&Mc(t,n.retryQueue),n=null,e!==null&&e.memoizedState!==null&&e.memoizedState.cachePool!==null&&(n=e.memoizedState.cachePool.pool),r=null,t.memoizedState!==null&&t.memoizedState.cachePool!==null&&(r=t.memoizedState.cachePool.pool),r!==n&&(t.flags|=2048),e!==null&&L(pa),null;case 24:return n=null,e!==null&&(n=e.memoizedState.cache),t.memoizedState.cache!==n&&(t.flags|=2048),Wi(na),Pc(t),null;case 25:return null;case 30:return null}throw Error(a(156,t.tag))}function Ic(e,t){switch(Di(t),t.tag){case 1:return e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 3:return Wi(na),se(),e=t.flags,e&65536&&!(e&128)?(t.flags=e&-65537|128,t):null;case 26:case 27:case 5:return le(t),null;case 31:if(t.memoizedState!==null){if(io(t),t.alternate===null)throw Error(a(340));Li()}return e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 13:if(io(t),e=t.memoizedState,e!==null&&e.dehydrated!==null){if(t.alternate===null)throw Error(a(340));Li()}return e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 19:return L(ao),null;case 4:return se(),null;case 10:return Wi(t.type),null;case 22:case 23:return io(t),Za(),e!==null&&L(pa),e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 24:return Wi(na),null;case 25:return null;default:return null}}function Lc(e,t){switch(Di(t),t.tag){case 3:Wi(na),se();break;case 26:case 27:case 5:le(t);break;case 4:se();break;case 31:t.memoizedState!==null&&io(t);break;case 13:io(t);break;case 19:L(ao);break;case 10:Wi(t.type);break;case 22:case 23:io(t),Za(),e!==null&&L(pa);break;case 24:Wi(na)}}function Rc(e,t){try{var n=t.updateQueue,r=n===null?null:n.lastEffect;if(r!==null){var i=r.next;n=i;do{if((n.tag&e)===e){r=void 0;var a=n.create,o=n.inst;r=a(),o.destroy=r}n=n.next}while(n!==i)}}catch(e){Wu(t,t.return,e)}}function zc(e,t,n){try{var r=t.updateQueue,i=r===null?null:r.lastEffect;if(i!==null){var a=i.next;r=a;do{if((r.tag&e)===e){var o=r.inst,s=o.destroy;if(s!==void 0){o.destroy=void 0,i=t;var c=n,l=s;try{l()}catch(e){Wu(i,c,e)}}}r=r.next}while(r!==a)}}catch(e){Wu(t,t.return,e)}}function Bc(e){var t=e.updateQueue;if(t!==null){var n=e.stateNode;try{Ka(t,n)}catch(t){Wu(e,e.return,t)}}}function Vc(e,t,n){n.props=Hs(e.type,e.memoizedProps),n.state=e.memoizedState;try{n.componentWillUnmount()}catch(n){Wu(e,t,n)}}function Hc(e,t){try{var n=e.ref;if(n!==null){switch(e.tag){case 26:case 27:case 5:var r=e.stateNode;break;case 30:r=e.stateNode;break;default:r=e.stateNode}typeof n==`function`?e.refCleanup=n(r):n.current=r}}catch(n){Wu(e,t,n)}}function Uc(e,t){var n=e.ref,r=e.refCleanup;if(n!==null){if(typeof r==`function`)try{r()}catch(n){Wu(e,t,n)}finally{e.refCleanup=null,e=e.alternate,e!=null&&(e.refCleanup=null)}else if(typeof n==`function`)try{n(null)}catch(n){Wu(e,t,n)}else n.current=null}}function Wc(e){var t=e.type,n=e.memoizedProps,r=e.stateNode;try{a:switch(t){case`button`:case`input`:case`select`:case`textarea`:n.autoFocus&&r.focus();break a;case`img`:n.src?r.src=n.src:n.srcSet&&(r.srcset=n.srcSet)}}catch(t){Wu(e,e.return,t)}}function Gc(e,t,n){try{var r=e.stateNode;Id(r,e.type,n,t),r[it]=t}catch(t){Wu(e,e.return,t)}}function Kc(e){return e.tag===5||e.tag===3||e.tag===26||e.tag===27&&Qd(e.type)||e.tag===4}function qc(e){a:for(;;){for(;e.sibling===null;){if(e.return===null||Kc(e.return))return null;e=e.return}for(e.sibling.return=e.return,e=e.sibling;e.tag!==5&&e.tag!==6&&e.tag!==18;){if(e.tag===27&&Qd(e.type)||e.flags&2||e.child===null||e.tag===4)continue a;e.child.return=e,e=e.child}if(!(e.flags&2))return e.stateNode}}function Jc(e,t,n){var r=e.tag;if(r===5||r===6)e=e.stateNode,t?(n.nodeType===9?n.body:n.nodeName===`HTML`?n.ownerDocument.body:n).insertBefore(e,t):(t=n.nodeType===9?n.body:n.nodeName===`HTML`?n.ownerDocument.body:n,t.appendChild(e),n=n._reactRootContainer,n!=null||t.onclick!==null||(t.onclick=Xt));else if(r!==4&&(r===27&&Qd(e.type)&&(n=e.stateNode,t=null),e=e.child,e!==null))for(Jc(e,t,n),e=e.sibling;e!==null;)Jc(e,t,n),e=e.sibling}function Yc(e,t,n){var r=e.tag;if(r===5||r===6)e=e.stateNode,t?n.insertBefore(e,t):n.appendChild(e);else if(r!==4&&(r===27&&Qd(e.type)&&(n=e.stateNode),e=e.child,e!==null))for(Yc(e,t,n),e=e.sibling;e!==null;)Yc(e,t,n),e=e.sibling}function Xc(e){var t=e.stateNode,n=e.memoizedProps;try{for(var r=e.type,i=t.attributes;i.length;)t.removeAttributeNode(i[0]);Fd(t,r,n),t[rt]=e,t[it]=n}catch(t){Wu(e,e.return,t)}}var Zc=!1,Qc=!1,$c=!1,el=typeof WeakSet==`function`?WeakSet:Set,tl=null;function nl(e,t){if(e=e.containerInfo,zd=sp,e=wr(e),Tr(e)){if(`selectionStart`in e)var n={start:e.selectionStart,end:e.selectionEnd};else a:{n=(n=e.ownerDocument)&&n.defaultView||window;var r=n.getSelection&&n.getSelection();if(r&&r.rangeCount!==0){n=r.anchorNode;var i=r.anchorOffset,o=r.focusNode;r=r.focusOffset;try{n.nodeType,o.nodeType}catch{n=null;break a}var s=0,c=-1,l=-1,u=0,d=0,f=e,p=null;b:for(;;){for(var m;f!==n||i!==0&&f.nodeType!==3||(c=s+i),f!==o||r!==0&&f.nodeType!==3||(l=s+r),f.nodeType===3&&(s+=f.nodeValue.length),(m=f.firstChild)!==null;)p=f,f=m;for(;;){if(f===e)break b;if(p===n&&++u===i&&(c=s),p===o&&++d===r&&(l=s),(m=f.nextSibling)!==null)break;f=p,p=f.parentNode}f=m}n=c===-1||l===-1?null:{start:c,end:l}}else n=null}n||={start:0,end:0}}else n=null;for(Bd={focusedElem:e,selectionRange:n},sp=!1,tl=t;tl!==null;)if(t=tl,e=t.child,t.subtreeFlags&1028&&e!==null)e.return=t,tl=e;else for(;tl!==null;){switch(t=tl,o=t.alternate,e=t.flags,t.tag){case 0:if(e&4&&(e=t.updateQueue,e=e===null?null:e.events,e!==null))for(n=0;n<e.length;n++)i=e[n],i.ref.impl=i.nextImpl;break;case 11:case 15:break;case 1:if(e&1024&&o!==null){e=void 0,n=t,i=o.memoizedProps,o=o.memoizedState,r=n.stateNode;try{var h=Hs(n.type,i);e=r.getSnapshotBeforeUpdate(h,o),r.__reactInternalSnapshotBeforeUpdate=e}catch(e){Wu(n,n.return,e)}}break;case 3:if(e&1024){if(e=t.stateNode.containerInfo,n=e.nodeType,n===9)tf(e);else if(n===1)switch(e.nodeName){case`HEAD`:case`HTML`:case`BODY`:tf(e);break;default:e.textContent=``}}break;case 5:case 26:case 27:case 6:case 4:case 17:break;default:if(e&1024)throw Error(a(163))}if(e=t.sibling,e!==null){e.return=t.return,tl=e;break}tl=t.return}}function J(e,t,n){var r=n.flags;switch(n.tag){case 0:case 11:case 15:_l(e,n),r&4&&Rc(5,n);break;case 1:if(_l(e,n),r&4){if(e=n.stateNode,t===null)try{e.componentDidMount()}catch(e){Wu(n,n.return,e)}else{var i=Hs(n.type,t.memoizedProps);t=t.memoizedState;try{e.componentDidUpdate(i,t,e.__reactInternalSnapshotBeforeUpdate)}catch(e){Wu(n,n.return,e)}}}r&64&&Bc(n),r&512&&Hc(n,n.return);break;case 3:if(_l(e,n),r&64&&(e=n.updateQueue,e!==null)){if(t=null,n.child!==null)switch(n.child.tag){case 27:case 5:t=n.child.stateNode;break;case 1:t=n.child.stateNode}try{Ka(e,t)}catch(e){Wu(n,n.return,e)}}break;case 27:t===null&&r&4&&Xc(n);case 26:case 5:_l(e,n),t===null&&r&4&&Wc(n),r&512&&Hc(n,n.return);break;case 12:_l(e,n);break;case 31:_l(e,n),r&4&&cl(e,n);break;case 13:_l(e,n),r&4&&ll(e,n),r&64&&(e=n.memoizedState,e!==null&&(e=e.dehydrated,e!==null&&(n=Ju.bind(null,n),cf(e,n))));break;case 22:if(r=n.memoizedState!==null||Zc,!r){t=t!==null&&t.memoizedState!==null||Qc,i=Zc;var a=Qc;Zc=r,(Qc=t)&&!a?yl(e,n,!!(n.subtreeFlags&8772)):_l(e,n),Zc=i,Qc=a}break;case 30:break;default:_l(e,n)}}function rl(e){var t=e.alternate;t!==null&&(e.alternate=null,rl(t)),e.child=null,e.deletions=null,e.sibling=null,e.tag===5&&(t=e.stateNode,t!==null&&dt(t)),e.stateNode=null,e.return=null,e.dependencies=null,e.memoizedProps=null,e.memoizedState=null,e.pendingProps=null,e.stateNode=null,e.updateQueue=null}var il=null,al=!1;function ol(e,t,n){for(n=n.child;n!==null;)sl(e,t,n),n=n.sibling}function sl(e,t,n){if(je&&typeof je.onCommitFiberUnmount==`function`)try{je.onCommitFiberUnmount(Ae,n)}catch{}switch(n.tag){case 26:Qc||Uc(n,t),ol(e,t,n),n.memoizedState?n.memoizedState.count--:n.stateNode&&(n=n.stateNode,n.parentNode.removeChild(n));break;case 27:Qc||Uc(n,t);var r=il,i=al;Qd(n.type)&&(il=n.stateNode,al=!1),ol(e,t,n),mf(n.stateNode),il=r,al=i;break;case 5:Qc||Uc(n,t);case 6:if(r=il,i=al,il=null,ol(e,t,n),il=r,al=i,il!==null){if(al)try{(il.nodeType===9?il.body:il.nodeName===`HTML`?il.ownerDocument.body:il).removeChild(n.stateNode)}catch(e){Wu(n,t,e)}else try{il.removeChild(n.stateNode)}catch(e){Wu(n,t,e)}}break;case 18:il!==null&&(al?(e=il,$d(e.nodeType===9?e.body:e.nodeName===`HTML`?e.ownerDocument.body:e,n.stateNode),Np(e)):$d(il,n.stateNode));break;case 4:r=il,i=al,il=n.stateNode.containerInfo,al=!0,ol(e,t,n),il=r,al=i;break;case 0:case 11:case 14:case 15:zc(2,n,t),Qc||zc(4,n,t),ol(e,t,n);break;case 1:Qc||(Uc(n,t),r=n.stateNode,typeof r.componentWillUnmount==`function`&&Vc(n,t,r)),ol(e,t,n);break;case 21:ol(e,t,n);break;case 22:Qc=(r=Qc)||n.memoizedState!==null,ol(e,t,n),Qc=r;break;default:ol(e,t,n)}}function cl(e,t){if(t.memoizedState===null&&(e=t.alternate,e!==null&&(e=e.memoizedState,e!==null))){e=e.dehydrated;try{Np(e)}catch(e){Wu(t,t.return,e)}}}function ll(e,t){if(t.memoizedState===null&&(e=t.alternate,e!==null&&(e=e.memoizedState,e!==null&&(e=e.dehydrated,e!==null))))try{Np(e)}catch(e){Wu(t,t.return,e)}}function ul(e){switch(e.tag){case 31:case 13:case 19:var t=e.stateNode;return t===null&&(t=e.stateNode=new el),t;case 22:return e=e.stateNode,t=e._retryCache,t===null&&(t=e._retryCache=new el),t;default:throw Error(a(435,e.tag))}}function dl(e,t){var n=ul(e);t.forEach(function(t){if(!n.has(t)){n.add(t);var r=Yu.bind(null,e,t);t.then(r,r)}})}function fl(e,t){var n=t.deletions;if(n!==null)for(var r=0;r<n.length;r++){var i=n[r],o=e,s=t,c=s;a:for(;c!==null;){switch(c.tag){case 27:if(Qd(c.type)){il=c.stateNode,al=!1;break a}break;case 5:il=c.stateNode,al=!1;break a;case 3:case 4:il=c.stateNode.containerInfo,al=!0;break a}c=c.return}if(il===null)throw Error(a(160));sl(o,s,i),il=null,al=!1,o=i.alternate,o!==null&&(o.return=null),i.return=null}if(t.subtreeFlags&13886)for(t=t.child;t!==null;)ml(t,e),t=t.sibling}var pl=null;function ml(e,t){var n=e.alternate,r=e.flags;switch(e.tag){case 0:case 11:case 14:case 15:fl(t,e),hl(e),r&4&&(zc(3,e,e.return),Rc(3,e),zc(5,e,e.return));break;case 1:fl(t,e),hl(e),r&512&&(Qc||n===null||Uc(n,n.return)),r&64&&Zc&&(e=e.updateQueue,e!==null&&(r=e.callbacks,r!==null&&(n=e.shared.hiddenCallbacks,e.shared.hiddenCallbacks=n===null?r:n.concat(r))));break;case 26:var i=pl;if(fl(t,e),hl(e),r&512&&(Qc||n===null||Uc(n,n.return)),r&4){var o=n===null?null:n.memoizedState;if(r=e.memoizedState,n===null){if(r===null){if(e.stateNode===null){a:{r=e.type,n=e.memoizedProps,i=i.ownerDocument||i;b:switch(r){case`title`:o=i.getElementsByTagName(`title`)[0],(!o||o[ut]||o[rt]||o.namespaceURI===`http://www.w3.org/2000/svg`||o.hasAttribute(`itemprop`))&&(o=i.createElement(r),i.head.insertBefore(o,i.querySelector(`head > title`))),Fd(o,r,n),o[rt]=e,gt(o),r=o;break a;case`link`:var s=Vf(`link`,`href`,i).get(r+(n.href||``));if(s){for(var c=0;c<s.length;c++)if(o=s[c],o.getAttribute(`href`)===(n.href==null||n.href===``?null:n.href)&&o.getAttribute(`rel`)===(n.rel==null?null:n.rel)&&o.getAttribute(`title`)===(n.title==null?null:n.title)&&o.getAttribute(`crossorigin`)===(n.crossOrigin==null?null:n.crossOrigin)){s.splice(c,1);break b}}o=i.createElement(r),Fd(o,r,n),i.head.appendChild(o);break;case`meta`:if(s=Vf(`meta`,`content`,i).get(r+(n.content||``))){for(c=0;c<s.length;c++)if(o=s[c],o.getAttribute(`content`)===(n.content==null?null:``+n.content)&&o.getAttribute(`name`)===(n.name==null?null:n.name)&&o.getAttribute(`property`)===(n.property==null?null:n.property)&&o.getAttribute(`http-equiv`)===(n.httpEquiv==null?null:n.httpEquiv)&&o.getAttribute(`charset`)===(n.charSet==null?null:n.charSet)){s.splice(c,1);break b}}o=i.createElement(r),Fd(o,r,n),i.head.appendChild(o);break;default:throw Error(a(468,r))}o[rt]=e,gt(o),r=o}e.stateNode=r}else Hf(i,e.type,e.stateNode)}else e.stateNode=If(i,r,e.memoizedProps)}else o===r?r===null&&e.stateNode!==null&&Gc(e,e.memoizedProps,n.memoizedProps):(o===null?n.stateNode!==null&&(n=n.stateNode,n.parentNode.removeChild(n)):o.count--,r===null?Hf(i,e.type,e.stateNode):If(i,r,e.memoizedProps))}break;case 27:fl(t,e),hl(e),r&512&&(Qc||n===null||Uc(n,n.return)),n!==null&&r&4&&Gc(e,e.memoizedProps,n.memoizedProps);break;case 5:if(fl(t,e),hl(e),r&512&&(Qc||n===null||Uc(n,n.return)),e.flags&32){i=e.stateNode;try{Ht(i,``)}catch(t){Wu(e,e.return,t)}}r&4&&e.stateNode!=null&&(i=e.memoizedProps,Gc(e,i,n===null?i:n.memoizedProps)),r&1024&&($c=!0);break;case 6:if(fl(t,e),hl(e),r&4){if(e.stateNode===null)throw Error(a(162));r=e.memoizedProps,n=e.stateNode;try{n.nodeValue=r}catch(t){Wu(e,e.return,t)}}break;case 3:if(Bf=null,i=pl,pl=_f(t.containerInfo),fl(t,e),pl=i,hl(e),r&4&&n!==null&&n.memoizedState.isDehydrated)try{Np(t.containerInfo)}catch(t){Wu(e,e.return,t)}$c&&($c=!1,gl(e));break;case 4:r=pl,pl=_f(e.stateNode.containerInfo),fl(t,e),hl(e),pl=r;break;case 12:fl(t,e),hl(e);break;case 31:fl(t,e),hl(e),r&4&&(r=e.updateQueue,r!==null&&(e.updateQueue=null,dl(e,r)));break;case 13:fl(t,e),hl(e),e.child.flags&8192&&e.memoizedState!==null!=(n!==null&&n.memoizedState!==null)&&(Ql=Se()),r&4&&(r=e.updateQueue,r!==null&&(e.updateQueue=null,dl(e,r)));break;case 22:i=e.memoizedState!==null;var l=n!==null&&n.memoizedState!==null,u=Zc,d=Qc;if(Zc=u||i,Qc=d||l,fl(t,e),Qc=d,Zc=u,hl(e),r&8192)a:for(t=e.stateNode,t._visibility=i?t._visibility&-2:t._visibility|1,i&&(n===null||l||Zc||Qc||vl(e)),n=null,t=e;;){if(t.tag===5||t.tag===26){if(n===null){l=n=t;try{if(o=l.stateNode,i)s=o.style,typeof s.setProperty==`function`?s.setProperty(`display`,`none`,`important`):s.display=`none`;else{c=l.stateNode;var f=l.memoizedProps.style,p=f!=null&&f.hasOwnProperty(`display`)?f.display:null;c.style.display=p==null||typeof p==`boolean`?``:(``+p).trim()}}catch(e){Wu(l,l.return,e)}}}else if(t.tag===6){if(n===null){l=t;try{l.stateNode.nodeValue=i?``:l.memoizedProps}catch(e){Wu(l,l.return,e)}}}else if(t.tag===18){if(n===null){l=t;try{var m=l.stateNode;i?ef(m,!0):ef(l.stateNode,!1)}catch(e){Wu(l,l.return,e)}}}else if((t.tag!==22&&t.tag!==23||t.memoizedState===null||t===e)&&t.child!==null){t.child.return=t,t=t.child;continue}if(t===e)break a;for(;t.sibling===null;){if(t.return===null||t.return===e)break a;n===t&&(n=null),t=t.return}n===t&&(n=null),t.sibling.return=t.return,t=t.sibling}r&4&&(r=e.updateQueue,r!==null&&(n=r.retryQueue,n!==null&&(r.retryQueue=null,dl(e,n))));break;case 19:fl(t,e),hl(e),r&4&&(r=e.updateQueue,r!==null&&(e.updateQueue=null,dl(e,r)));break;case 30:break;case 21:break;default:fl(t,e),hl(e)}}function hl(e){var t=e.flags;if(t&2){try{for(var n,r=e.return;r!==null;){if(Kc(r)){n=r;break}r=r.return}if(n==null)throw Error(a(160));switch(n.tag){case 27:var i=n.stateNode;Yc(e,qc(e),i);break;case 5:var o=n.stateNode;n.flags&32&&(Ht(o,``),n.flags&=-33),Yc(e,qc(e),o);break;case 3:case 4:var s=n.stateNode.containerInfo;Jc(e,qc(e),s);break;default:throw Error(a(161))}}catch(t){Wu(e,e.return,t)}e.flags&=-3}t&4096&&(e.flags&=-4097)}function gl(e){if(e.subtreeFlags&1024)for(e=e.child;e!==null;){var t=e;gl(t),t.tag===5&&t.flags&1024&&t.stateNode.reset(),e=e.sibling}}function _l(e,t){if(t.subtreeFlags&8772)for(t=t.child;t!==null;)J(e,t.alternate,t),t=t.sibling}function vl(e){for(e=e.child;e!==null;){var t=e;switch(t.tag){case 0:case 11:case 14:case 15:zc(4,t,t.return),vl(t);break;case 1:Uc(t,t.return);var n=t.stateNode;typeof n.componentWillUnmount==`function`&&Vc(t,t.return,n),vl(t);break;case 27:mf(t.stateNode);case 26:case 5:Uc(t,t.return),vl(t);break;case 22:t.memoizedState===null&&vl(t);break;case 30:vl(t);break;default:vl(t)}e=e.sibling}}function yl(e,t,n){for(n&&=!!(t.subtreeFlags&8772),t=t.child;t!==null;){var r=t.alternate,i=e,a=t,o=a.flags;switch(a.tag){case 0:case 11:case 15:yl(i,a,n),Rc(4,a);break;case 1:if(yl(i,a,n),r=a,i=r.stateNode,typeof i.componentDidMount==`function`)try{i.componentDidMount()}catch(e){Wu(r,r.return,e)}if(r=a,i=r.updateQueue,i!==null){var s=r.stateNode;try{var c=i.shared.hiddenCallbacks;if(c!==null)for(i.shared.hiddenCallbacks=null,i=0;i<c.length;i++)Ga(c[i],s)}catch(e){Wu(r,r.return,e)}}n&&o&64&&Bc(a),Hc(a,a.return);break;case 27:Xc(a);case 26:case 5:yl(i,a,n),n&&r===null&&o&4&&Wc(a),Hc(a,a.return);break;case 12:yl(i,a,n);break;case 31:yl(i,a,n),n&&o&4&&cl(i,a);break;case 13:yl(i,a,n),n&&o&4&&ll(i,a);break;case 22:a.memoizedState===null&&yl(i,a,n),Hc(a,a.return);break;case 30:break;default:yl(i,a,n)}t=t.sibling}}function bl(e,t){var n=null;e!==null&&e.memoizedState!==null&&e.memoizedState.cachePool!==null&&(n=e.memoizedState.cachePool.pool),e=null,t.memoizedState!==null&&t.memoizedState.cachePool!==null&&(e=t.memoizedState.cachePool.pool),e!==n&&(e!=null&&e.refCount++,n!=null&&ia(n))}function xl(e,t){e=null,t.alternate!==null&&(e=t.alternate.memoizedState.cache),t=t.memoizedState.cache,t!==e&&(t.refCount++,e!=null&&ia(e))}function Sl(e,t,n,r){if(t.subtreeFlags&10256)for(t=t.child;t!==null;)Cl(e,t,n,r),t=t.sibling}function Cl(e,t,n,r){var i=t.flags;switch(t.tag){case 0:case 11:case 15:Sl(e,t,n,r),i&2048&&Rc(9,t);break;case 1:Sl(e,t,n,r);break;case 3:Sl(e,t,n,r),i&2048&&(e=null,t.alternate!==null&&(e=t.alternate.memoizedState.cache),t=t.memoizedState.cache,t!==e&&(t.refCount++,e!=null&&ia(e)));break;case 12:if(i&2048){Sl(e,t,n,r),e=t.stateNode;try{var a=t.memoizedProps,o=a.id,s=a.onPostCommit;typeof s==`function`&&s(o,t.alternate===null?`mount`:`update`,e.passiveEffectDuration,-0)}catch(e){Wu(t,t.return,e)}}else Sl(e,t,n,r);break;case 31:Sl(e,t,n,r);break;case 13:Sl(e,t,n,r);break;case 23:break;case 22:a=t.stateNode,o=t.alternate,t.memoizedState===null?a._visibility&2?Sl(e,t,n,r):(a._visibility|=2,wl(e,t,n,r,!!(t.subtreeFlags&10256)||!1)):a._visibility&2?Sl(e,t,n,r):Tl(e,t),i&2048&&bl(o,t);break;case 24:Sl(e,t,n,r),i&2048&&xl(t.alternate,t);break;default:Sl(e,t,n,r)}}function wl(e,t,n,r,i){for(i&&=!!(t.subtreeFlags&10256)||!1,t=t.child;t!==null;){var a=e,o=t,s=n,c=r,l=o.flags;switch(o.tag){case 0:case 11:case 15:wl(a,o,s,c,i),Rc(8,o);break;case 23:break;case 22:var u=o.stateNode;o.memoizedState===null?(u._visibility|=2,wl(a,o,s,c,i)):u._visibility&2?wl(a,o,s,c,i):Tl(a,o),i&&l&2048&&bl(o.alternate,o);break;case 24:wl(a,o,s,c,i),i&&l&2048&&xl(o.alternate,o);break;default:wl(a,o,s,c,i)}t=t.sibling}}function Tl(e,t){if(t.subtreeFlags&10256)for(t=t.child;t!==null;){var n=e,r=t,i=r.flags;switch(r.tag){case 22:Tl(n,r),i&2048&&bl(r.alternate,r);break;case 24:Tl(n,r),i&2048&&xl(r.alternate,r);break;default:Tl(n,r)}t=t.sibling}}var El=8192;function Dl(e,t,n){if(e.subtreeFlags&El)for(e=e.child;e!==null;)Ol(e,t,n),e=e.sibling}function Ol(e,t,n){switch(e.tag){case 26:Dl(e,t,n),e.flags&El&&e.memoizedState!==null&&Gf(n,pl,e.memoizedState,e.memoizedProps);break;case 5:Dl(e,t,n);break;case 3:case 4:var r=pl;pl=_f(e.stateNode.containerInfo),Dl(e,t,n),pl=r;break;case 22:e.memoizedState===null&&(r=e.alternate,r!==null&&r.memoizedState!==null?(r=El,El=16777216,Dl(e,t,n),El=r):Dl(e,t,n));break;default:Dl(e,t,n)}}function kl(e){var t=e.alternate;if(t!==null&&(e=t.child,e!==null)){t.child=null;do t=e.sibling,e.sibling=null,e=t;while(e!==null)}}function Al(e){var t=e.deletions;if(e.flags&16){if(t!==null)for(var n=0;n<t.length;n++){var r=t[n];tl=r,Nl(r,e)}kl(e)}if(e.subtreeFlags&10256)for(e=e.child;e!==null;)jl(e),e=e.sibling}function jl(e){switch(e.tag){case 0:case 11:case 15:Al(e),e.flags&2048&&zc(9,e,e.return);break;case 3:Al(e);break;case 12:Al(e);break;case 22:var t=e.stateNode;e.memoizedState!==null&&t._visibility&2&&(e.return===null||e.return.tag!==13)?(t._visibility&=-3,Ml(e)):Al(e);break;default:Al(e)}}function Ml(e){var t=e.deletions;if(e.flags&16){if(t!==null)for(var n=0;n<t.length;n++){var r=t[n];tl=r,Nl(r,e)}kl(e)}for(e=e.child;e!==null;){switch(t=e,t.tag){case 0:case 11:case 15:zc(8,t,t.return),Ml(t);break;case 22:n=t.stateNode,n._visibility&2&&(n._visibility&=-3,Ml(t));break;default:Ml(t)}e=e.sibling}}function Nl(e,t){for(;tl!==null;){var n=tl;switch(n.tag){case 0:case 11:case 15:zc(8,n,t);break;case 23:case 22:if(n.memoizedState!==null&&n.memoizedState.cachePool!==null){var r=n.memoizedState.cachePool.pool;r!=null&&r.refCount++}break;case 24:ia(n.memoizedState.cache)}if(r=n.child,r!==null)r.return=n,tl=r;else a:for(n=e;tl!==null;){r=tl;var i=r.sibling,a=r.return;if(rl(r),r===n){tl=null;break a}if(i!==null){i.return=a,tl=i;break a}tl=a}}}var Pl={getCacheForType:function(e){var t=Xi(na),n=t.data.get(e);return n===void 0&&(n=e(),t.data.set(e,n)),n},cacheSignal:function(){return Xi(na).controller.signal}},Fl=typeof WeakMap==`function`?WeakMap:Map,Y=0,Il=null,X=null,Z=0,Ll=0,Rl=null,zl=!1,Bl=!1,Vl=!1,Hl=0,Ul=0,Wl=0,Gl=0,Kl=0,ql=0,Jl=0,Yl=null,Xl=null,Zl=!1,Ql=0,$l=0,eu=1/0,tu=null,nu=null,ru=0,iu=null,au=null,ou=0,su=0,cu=null,lu=null,uu=0,du=null;function fu(){return Y&2&&Z!==0?Z&-Z:P.T===null?et():dd()}function pu(){if(ql===0){if(!(Z&536870912)||W){var e=Re;Re<<=1,!(Re&3932160)&&(Re=262144),ql=e}else ql=536870912}return e=Qa.current,e!==null&&(e.flags|=32),ql}function mu(e,t,n){(e===Il&&(Ll===2||Ll===9)||e.cancelPendingCommit!==null)&&(xu(e,0),vu(e,Z,ql,!1)),qe(e,n),(!(Y&2)||e!==Il)&&(e===Il&&(!(Y&2)&&(Gl|=n),Ul===4&&vu(e,Z,ql,!1)),rd(e))}function hu(e,t,n){if(Y&6)throw Error(a(327));var r=!n&&!(t&127)&&(t&e.expiredLanes)===0||He(e,t),i=r?ku(e,t):Du(e,t,!0),o=r;do{if(i===0){Bl&&!r&&vu(e,t,0,!1);break}if(n=e.current.alternate,o&&!_u(n)){i=Du(e,t,!1),o=!1;continue}if(i===2){if(o=t,e.errorRecoveryDisabledLanes&o)var s=0;else s=e.pendingLanes&-536870913,s=s===0?s&536870912?536870912:0:s;if(s!==0){t=s;a:{var c=e;i=Yl;var l=c.current.memoizedState.isDehydrated;if(l&&(xu(c,s).flags|=256),s=Du(c,s,!1),s!==2){if(Vl&&!l){c.errorRecoveryDisabledLanes|=o,Gl|=o,i=4;break a}o=Xl,Xl=i,o!==null&&(Xl===null?Xl=o:Xl.push.apply(Xl,o))}i=s}if(o=!1,i!==2)continue}}if(i===1){xu(e,0),vu(e,t,0,!0);break}a:{switch(r=e,o=i,o){case 0:case 1:throw Error(a(345));case 4:if((t&4194048)!==t)break;case 6:vu(r,t,ql,!zl);break a;case 2:Xl=null;break;case 3:case 5:break;default:throw Error(a(329))}if((t&62914560)===t&&(i=Ql+300-Se(),10<i)){if(vu(r,t,ql,!zl),Ve(r,0,!0)!==0)break a;ou=t,r.timeoutHandle=qd(gu.bind(null,r,n,Xl,tu,Zl,t,ql,Gl,Jl,zl,o,`Throttled`,-0,0),i);break a}gu(r,n,Xl,tu,Zl,t,ql,Gl,Jl,zl,o,null,-0,0)}break}while(1);rd(e)}function gu(e,t,n,r,i,a,o,s,c,l,u,d,f,p){if(e.timeoutHandle=-1,d=t.subtreeFlags,d&8192||(d&16785408)==16785408){d={stylesheets:null,count:0,imgCount:0,imgBytes:0,suspenseyImages:[],waitingForImages:!0,waitingForViewTransition:!1,unsuspend:Xt},Ol(t,a,d);var m=(a&62914560)===a?Ql-Se():(a&4194048)===a?$l-Se():0;if(m=qf(d,m),m!==null){ou=a,e.cancelPendingCommit=m(Iu.bind(null,e,t,a,n,r,i,o,s,c,u,d,null,f,p)),vu(e,a,o,!l);return}}Iu(e,t,a,n,r,i,o,s,c)}function _u(e){for(var t=e;;){var n=t.tag;if((n===0||n===11||n===15)&&t.flags&16384&&(n=t.updateQueue,n!==null&&(n=n.stores,n!==null)))for(var r=0;r<n.length;r++){var i=n[r],a=i.getSnapshot;i=i.value;try{if(!yr(a(),i))return!1}catch{return!1}}if(n=t.child,t.subtreeFlags&16384&&n!==null)n.return=t,t=n;else{if(t===e)break;for(;t.sibling===null;){if(t.return===null||t.return===e)return!0;t=t.return}t.sibling.return=t.return,t=t.sibling}}return!0}function vu(e,t,n,r){t&=~Kl,t&=~Gl,e.suspendedLanes|=t,e.pingedLanes&=~t,r&&(e.warmLanes|=t),r=e.expirationTimes;for(var i=t;0<i;){var a=31-Ne(i),o=1<<a;r[a]=-1,i&=~o}n!==0&&Xe(e,n,t)}function yu(){return Y&6?!0:(id(0,!1),!1)}function bu(){if(X!==null){if(Ll===0)var e=X.return;else e=X,Hi=Vi=null,Eo(e),Da=null,Oa=0,e=X;for(;e!==null;)Lc(e.alternate,e),e=e.return;X=null}}function xu(e,t){var n=e.timeoutHandle;n!==-1&&(e.timeoutHandle=-1,Jd(n)),n=e.cancelPendingCommit,n!==null&&(e.cancelPendingCommit=null,n()),ou=0,bu(),Il=e,X=n=oi(e.current,null),Z=t,Ll=0,Rl=null,zl=!1,Bl=He(e,t),Vl=!1,Jl=ql=Kl=Gl=Wl=Ul=0,Xl=Yl=null,Zl=!1,t&8&&(t|=t&32);var r=e.entangledLanes;if(r!==0)for(e=e.entanglements,r&=t;0<r;){var i=31-Ne(r),a=1<<i;t|=e[i],r&=~a}return Hl=t,Xr(),n}function Su(e,t){G=null,P.H=Ps,t===_a||t===ya?(t=Ta(),Ll=3):t===va?(t=Ta(),Ll=4):Ll=t===Qs?8:typeof t==`object`&&t&&typeof t.then==`function`?6:1,Rl=t,X===null&&(Ul=1,Ks(e,mi(t,e.current)))}function Cu(){var e=Qa.current;return e===null?!0:(Z&4194048)===Z?$a===null:(Z&62914560)===Z||Z&536870912?e===$a:!1}function wu(){var e=P.H;return P.H=Ps,e===null?Ps:e}function Tu(){var e=P.A;return P.A=Pl,e}function Eu(){Ul=4,zl||(Z&4194048)!==Z&&Qa.current!==null||(Bl=!0),!(Wl&134217727)&&!(Gl&134217727)||Il===null||vu(Il,Z,ql,!1)}function Du(e,t,n){var r=Y;Y|=2;var i=wu(),a=Tu();(Il!==e||Z!==t)&&(tu=null,xu(e,t)),t=!1;var o=Ul;a:do try{if(Ll!==0&&X!==null){var s=X,c=Rl;switch(Ll){case 8:bu(),o=6;break a;case 3:case 2:case 9:case 6:Qa.current===null&&(t=!0);var l=Ll;if(Ll=0,Rl=null,Nu(e,s,c,l),n&&Bl){o=0;break a}break;default:l=Ll,Ll=0,Rl=null,Nu(e,s,c,l)}}Ou(),o=Ul;break}catch(t){Su(e,t)}while(1);return t&&e.shellSuspendCounter++,Hi=Vi=null,Y=r,P.H=i,P.A=a,X===null&&(Il=null,Z=0,Xr()),o}function Ou(){for(;X!==null;)ju(X)}function ku(e,t){var n=Y;Y|=2;var r=wu(),i=Tu();Il!==e||Z!==t?(tu=null,eu=Se()+500,xu(e,t)):Bl=He(e,t);a:do try{if(Ll!==0&&X!==null){t=X;var o=Rl;b:switch(Ll){case 1:Ll=0,Rl=null,Nu(e,t,o,1);break;case 2:case 9:if(xa(o)){Ll=0,Rl=null,Mu(t);break}t=function(){Ll!==2&&Ll!==9||Il!==e||(Ll=7),rd(e)},o.then(t,t);break a;case 3:Ll=7;break a;case 4:Ll=5;break a;case 7:xa(o)?(Ll=0,Rl=null,Mu(t)):(Ll=0,Rl=null,Nu(e,t,o,7));break;case 5:var s=null;switch(X.tag){case 26:s=X.memoizedState;case 5:case 27:var c=X;if(s?Wf(s):c.stateNode.complete){Ll=0,Rl=null;var l=c.sibling;if(l!==null)X=l;else{var u=c.return;u===null?X=null:(X=u,Pu(u))}break b}}Ll=0,Rl=null,Nu(e,t,o,5);break;case 6:Ll=0,Rl=null,Nu(e,t,o,6);break;case 8:bu(),Ul=6;break a;default:throw Error(a(462))}}Au();break}catch(t){Su(e,t)}while(1);return Hi=Vi=null,P.H=r,P.A=i,Y=n,X===null?(Il=null,Z=0,Xr(),Ul):0}function Au(){for(;X!==null&&!be();)ju(X)}function ju(e){var t=Oc(e.alternate,e,Hl);e.memoizedProps=e.pendingProps,t===null?Pu(e):X=t}function Mu(e){var t=e,n=t.alternate;switch(t.tag){case 15:case 0:t=fc(n,t,t.pendingProps,t.type,void 0,Z);break;case 11:t=fc(n,t,t.pendingProps,t.type.render,t.ref,Z);break;case 5:Eo(t);default:Lc(n,t),t=X=si(t,Hl),t=Oc(n,t,Hl)}e.memoizedProps=e.pendingProps,t===null?Pu(e):X=t}function Nu(e,t,n,r){Hi=Vi=null,Eo(t),Da=null,Oa=0;var i=t.return;try{if(Zs(e,i,t,n,Z)){Ul=1,Ks(e,mi(n,e.current)),X=null;return}}catch(t){if(i!==null)throw X=i,t;Ul=1,Ks(e,mi(n,e.current)),X=null;return}t.flags&32768?(W||r===1?e=!0:Bl||Z&536870912?e=!1:(zl=e=!0,(r===2||r===9||r===3||r===6)&&(r=Qa.current,r!==null&&r.tag===13&&(r.flags|=16384))),Fu(t,e)):Pu(t)}function Pu(e){var t=e;do{if(t.flags&32768){Fu(t,zl);return}e=t.return;var n=Fc(t.alternate,t,Hl);if(n!==null){X=n;return}if(t=t.sibling,t!==null){X=t;return}X=t=e}while(t!==null);Ul===0&&(Ul=5)}function Fu(e,t){do{var n=Ic(e.alternate,e);if(n!==null){n.flags&=32767,X=n;return}if(n=e.return,n!==null&&(n.flags|=32768,n.subtreeFlags=0,n.deletions=null),!t&&(e=e.sibling,e!==null)){X=e;return}X=e=n}while(e!==null);Ul=6,X=null}function Iu(e,t,n,r,i,o,s,c,l){e.cancelPendingCommit=null;do Vu();while(ru!==0);if(Y&6)throw Error(a(327));if(t!==null){if(t===e.current)throw Error(a(177));if(o=t.lanes|t.childLanes,o|=Yr,Ye(e,n,o,s,c,l),e===Il&&(X=Il=null,Z=0),au=t,iu=e,ou=n,su=o,cu=i,lu=r,t.subtreeFlags&10256||t.flags&10256?(e.callbackNode=null,e.callbackPriority=0,Xu(Te,function(){return Hu(),null})):(e.callbackNode=null,e.callbackPriority=0),r=!!(t.flags&13878),t.subtreeFlags&13878||r){r=P.T,P.T=null,i=F.p,F.p=2,s=Y,Y|=4;try{nl(e,t,n)}finally{Y=s,F.p=i,P.T=r}}ru=1,Lu(),Ru(),zu()}}function Lu(){if(ru===1){ru=0;var e=iu,t=au,n=!!(t.flags&13878);if(t.subtreeFlags&13878||n){n=P.T,P.T=null;var r=F.p;F.p=2;var i=Y;Y|=4;try{ml(t,e);var a=Bd,o=wr(e.containerInfo),s=a.focusedElem,c=a.selectionRange;if(o!==s&&s&&s.ownerDocument&&Cr(s.ownerDocument.documentElement,s)){if(c!==null&&Tr(s)){var l=c.start,u=c.end;if(u===void 0&&(u=l),`selectionStart`in s)s.selectionStart=l,s.selectionEnd=Math.min(u,s.value.length);else{var d=s.ownerDocument||document,f=d&&d.defaultView||window;if(f.getSelection){var p=f.getSelection(),m=s.textContent.length,h=Math.min(c.start,m),g=c.end===void 0?h:Math.min(c.end,m);!p.extend&&h>g&&(o=g,g=h,h=o);var _=Sr(s,h),v=Sr(s,g);if(_&&v&&(p.rangeCount!==1||p.anchorNode!==_.node||p.anchorOffset!==_.offset||p.focusNode!==v.node||p.focusOffset!==v.offset)){var y=d.createRange();y.setStart(_.node,_.offset),p.removeAllRanges(),h>g?(p.addRange(y),p.extend(v.node,v.offset)):(y.setEnd(v.node,v.offset),p.addRange(y))}}}}for(d=[],p=s;p=p.parentNode;)p.nodeType===1&&d.push({element:p,left:p.scrollLeft,top:p.scrollTop});for(typeof s.focus==`function`&&s.focus(),s=0;s<d.length;s++){var b=d[s];b.element.scrollLeft=b.left,b.element.scrollTop=b.top}}sp=!!zd,Bd=zd=null}finally{Y=i,F.p=r,P.T=n}}e.current=t,ru=2}}function Ru(){if(ru===2){ru=0;var e=iu,t=au,n=!!(t.flags&8772);if(t.subtreeFlags&8772||n){n=P.T,P.T=null;var r=F.p;F.p=2;var i=Y;Y|=4;try{J(e,t.alternate,t)}finally{Y=i,F.p=r,P.T=n}}ru=3}}function zu(){if(ru===4||ru===3){ru=0,xe();var e=iu,t=au,n=ou,r=lu;t.subtreeFlags&10256||t.flags&10256?ru=5:(ru=0,au=iu=null,Bu(e,e.pendingLanes));var i=e.pendingLanes;if(i===0&&(nu=null),$e(n),t=t.stateNode,je&&typeof je.onCommitFiberRoot==`function`)try{je.onCommitFiberRoot(Ae,t,void 0,(t.current.flags&128)==128)}catch{}if(r!==null){t=P.T,i=F.p,F.p=2,P.T=null;try{for(var a=e.onRecoverableError,o=0;o<r.length;o++){var s=r[o];a(s.value,{componentStack:s.stack})}}finally{P.T=t,F.p=i}}ou&3&&Vu(),rd(e),i=e.pendingLanes,n&261930&&i&42?e===du?uu++:(uu=0,du=e):uu=0,id(0,!1)}}function Bu(e,t){(e.pooledCacheLanes&=t)===0&&(t=e.pooledCache,t!=null&&(e.pooledCache=null,ia(t)))}function Vu(){return Lu(),Ru(),zu(),Hu()}function Hu(){if(ru!==5)return!1;var e=iu,t=su;su=0;var n=$e(ou),r=P.T,i=F.p;try{F.p=32>n?32:n,P.T=null,n=cu,cu=null;var o=iu,s=ou;if(ru=0,au=iu=null,ou=0,Y&6)throw Error(a(331));var c=Y;if(Y|=4,jl(o.current),Cl(o,o.current,s,n),Y=c,id(0,!1),je&&typeof je.onPostCommitFiberRoot==`function`)try{je.onPostCommitFiberRoot(Ae,o)}catch{}return!0}finally{F.p=i,P.T=r,Bu(e,t)}}function Uu(e,t,n){t=mi(n,t),t=Js(e.stateNode,t,2),e=za(e,t,2),e!==null&&(qe(e,2),rd(e))}function Wu(e,t,n){if(e.tag===3)Uu(e,e,n);else for(;t!==null;){if(t.tag===3){Uu(t,e,n);break}if(t.tag===1){var r=t.stateNode;if(typeof t.type.getDerivedStateFromError==`function`||typeof r.componentDidCatch==`function`&&(nu===null||!nu.has(r))){e=mi(n,e),n=Ys(2),r=za(t,n,2),r!==null&&(Xs(n,r,t,e),qe(r,2),rd(r));break}}t=t.return}}function Gu(e,t,n){var r=e.pingCache;if(r===null){r=e.pingCache=new Fl;var i=new Set;r.set(t,i)}else i=r.get(t),i===void 0&&(i=new Set,r.set(t,i));i.has(n)||(Vl=!0,i.add(n),e=Ku.bind(null,e,t,n),t.then(e,e))}function Ku(e,t,n){var r=e.pingCache;r!==null&&r.delete(t),e.pingedLanes|=e.suspendedLanes&n,e.warmLanes&=~n,Il===e&&(Z&n)===n&&(Ul===4||Ul===3&&(Z&62914560)===Z&&300>Se()-Ql?!(Y&2)&&xu(e,0):Kl|=n,Jl===Z&&(Jl=0)),rd(e)}function qu(e,t){t===0&&(t=We()),e=$r(e,t),e!==null&&(qe(e,t),rd(e))}function Ju(e){var t=e.memoizedState,n=0;t!==null&&(n=t.retryLane),qu(e,n)}function Yu(e,t){var n=0;switch(e.tag){case 31:case 13:var r=e.stateNode,i=e.memoizedState;i!==null&&(n=i.retryLane);break;case 19:r=e.stateNode;break;case 22:r=e.stateNode._retryCache;break;default:throw Error(a(314))}r!==null&&r.delete(t),qu(e,n)}function Xu(e,t){return ve(e,t)}var Zu=null,Qu=null,$u=!1,ed=!1,td=!1,nd=0;function rd(e){e!==Qu&&e.next===null&&(Qu===null?Zu=Qu=e:Qu=Qu.next=e),ed=!0,$u||($u=!0,ud())}function id(e,t){if(!td&&ed){td=!0;do for(var n=!1,r=Zu;r!==null;){if(!t){if(e!==0){var i=r.pendingLanes;if(i===0)var a=0;else{var o=r.suspendedLanes,s=r.pingedLanes;a=(1<<31-Ne(42|e)+1)-1,a&=i&~(o&~s),a=a&201326741?a&201326741|1:a?a|2:0}a!==0&&(n=!0,ld(r,a))}else a=Z,a=Ve(r,r===Il?a:0,r.cancelPendingCommit!==null||r.timeoutHandle!==-1),!(a&3)||He(r,a)||(n=!0,ld(r,a))}r=r.next}while(n);td=!1}}function ad(){od()}function od(){ed=$u=!1;var e=0;nd!==0&&Kd()&&(e=nd);for(var t=Se(),n=null,r=Zu;r!==null;){var i=r.next,a=sd(r,t);a===0?(r.next=null,n===null?Zu=i:n.next=i,i===null&&(Qu=n)):(n=r,(e!==0||a&3)&&(ed=!0)),r=i}ru!==0&&ru!==5||id(e,!1),nd!==0&&(nd=0)}function sd(e,t){for(var n=e.suspendedLanes,r=e.pingedLanes,i=e.expirationTimes,a=e.pendingLanes&-62914561;0<a;){var o=31-Ne(a),s=1<<o,c=i[o];c===-1?((s&n)===0||(s&r)!==0)&&(i[o]=Ue(s,t)):c<=t&&(e.expiredLanes|=s),a&=~s}if(t=Il,n=Z,n=Ve(e,e===t?n:0,e.cancelPendingCommit!==null||e.timeoutHandle!==-1),r=e.callbackNode,n===0||e===t&&(Ll===2||Ll===9)||e.cancelPendingCommit!==null)return r!==null&&r!==null&&ye(r),e.callbackNode=null,e.callbackPriority=0;if(!(n&3)||He(e,n)){if(t=n&-n,t===e.callbackPriority)return t;switch(r!==null&&ye(r),$e(n)){case 2:case 8:n=B;break;case 32:n=Te;break;case 268435456:n=De;break;default:n=Te}return r=cd.bind(null,e),n=ve(n,r),e.callbackPriority=t,e.callbackNode=n,t}return r!==null&&r!==null&&ye(r),e.callbackPriority=2,e.callbackNode=null,2}function cd(e,t){if(ru!==0&&ru!==5)return e.callbackNode=null,e.callbackPriority=0,null;var n=e.callbackNode;if(Vu()&&e.callbackNode!==n)return null;var r=Z;return r=Ve(e,e===Il?r:0,e.cancelPendingCommit!==null||e.timeoutHandle!==-1),r===0?null:(hu(e,r,t),sd(e,Se()),e.callbackNode!=null&&e.callbackNode===n?cd.bind(null,e):null)}function ld(e,t){if(Vu())return null;hu(e,t,!0)}function ud(){Xd(function(){Y&6?ve(we,ad):od()})}function dd(){if(nd===0){var e=sa;e===0&&(e=Le,Le<<=1,!(Le&261888)&&(Le=256)),nd=e}return nd}function fd(e){return e==null||typeof e==`symbol`||typeof e==`boolean`?null:typeof e==`function`?e:Yt(``+e)}function pd(e,t){var n=t.ownerDocument.createElement(`input`);return n.name=t.name,n.value=t.value,e.id&&n.setAttribute(`form`,e.id),t.parentNode.insertBefore(n,t),e=new FormData(e),n.parentNode.removeChild(n),e}function md(e,t,n,r,i){if(t===`submit`&&n&&n.stateNode===i){var a=fd((i[it]||null).action),o=r.submitter;o&&(t=(t=o[it]||null)?fd(t.formAction):o.getAttribute(`formAction`),t!==null&&(a=t,o=null));var s=new vn(`action`,`action`,null,r,i);e.push({event:s,listeners:[{instance:null,listener:function(){if(r.defaultPrevented){if(nd!==0){var e=o?pd(i,o):new FormData(i);bs(n,{pending:!0,data:e,method:i.method,action:a},null,e)}}else typeof a==`function`&&(s.preventDefault(),e=o?pd(i,o):new FormData(i),bs(n,{pending:!0,data:e,method:i.method,action:a},a,e))},currentTarget:i}]})}}for(var hd=0;hd<Wr.length;hd++){var gd=Wr[hd];Gr(gd.toLowerCase(),`on`+(gd[0].toUpperCase()+gd.slice(1)))}Gr(Lr,`onAnimationEnd`),Gr(Rr,`onAnimationIteration`),Gr(zr,`onAnimationStart`),Gr(`dblclick`,`onDoubleClick`),Gr(`focusin`,`onFocus`),Gr(`focusout`,`onBlur`),Gr(Br,`onTransitionRun`),Gr(Vr,`onTransitionStart`),Gr(Hr,`onTransitionCancel`),Gr(Ur,`onTransitionEnd`),bt(`onMouseEnter`,[`mouseout`,`mouseover`]),bt(`onMouseLeave`,[`mouseout`,`mouseover`]),bt(`onPointerEnter`,[`pointerout`,`pointerover`]),bt(`onPointerLeave`,[`pointerout`,`pointerover`]),yt(`onChange`,`change click focusin focusout input keydown keyup selectionchange`.split(` `)),yt(`onSelect`,`focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange`.split(` `)),yt(`onBeforeInput`,[`compositionend`,`keypress`,`textInput`,`paste`]),yt(`onCompositionEnd`,`compositionend focusout keydown keypress keyup mousedown`.split(` `)),yt(`onCompositionStart`,`compositionstart focusout keydown keypress keyup mousedown`.split(` `)),yt(`onCompositionUpdate`,`compositionupdate focusout keydown keypress keyup mousedown`.split(` `));var _d=`abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting`.split(` `),vd=new Set(`beforetoggle cancel close invalid load scroll scrollend toggle`.split(` `).concat(_d));function yd(e,t){t=!!(t&4);for(var n=0;n<e.length;n++){var r=e[n],i=r.event;r=r.listeners;a:{var a=void 0;if(t)for(var o=r.length-1;0<=o;o--){var s=r[o],c=s.instance,l=s.currentTarget;if(s=s.listener,c!==a&&i.isPropagationStopped())break a;a=s,i.currentTarget=l;try{a(i)}catch(e){Kr(e)}i.currentTarget=null,a=c}else for(o=0;o<r.length;o++){if(s=r[o],c=s.instance,l=s.currentTarget,s=s.listener,c!==a&&i.isPropagationStopped())break a;a=s,i.currentTarget=l;try{a(i)}catch(e){Kr(e)}i.currentTarget=null,a=c}}}}function Q(e,t){var n=t[ot];n===void 0&&(n=t[ot]=new Set);var r=e+`__bubble`;n.has(r)||(Cd(t,e,2,!1),n.add(r))}function bd(e,t,n){var r=0;t&&(r|=4),Cd(n,e,r,t)}var xd=`_reactListening`+Math.random().toString(36).slice(2);function Sd(e){if(!e[xd]){e[xd]=!0,_t.forEach(function(t){t!==`selectionchange`&&(vd.has(t)||bd(t,!1,e),bd(t,!0,e))});var t=e.nodeType===9?e:e.ownerDocument;t===null||t[xd]||(t[xd]=!0,bd(`selectionchange`,!1,t))}}function Cd(e,t,n,r){switch(mp(t)){case 2:var i=cp;break;case 8:i=lp;break;default:i=up}n=i.bind(null,t,n,e),i=void 0,!sn||t!==`touchstart`&&t!==`touchmove`&&t!==`wheel`||(i=!0),r?i===void 0?e.addEventListener(t,n,!0):e.addEventListener(t,n,{capture:!0,passive:i}):i===void 0?e.addEventListener(t,n,!1):e.addEventListener(t,n,{passive:i})}function wd(e,t,n,r,i){var a=r;if(!(t&1)&&!(t&2)&&r!==null)a:for(;;){if(r===null)return;var o=r.tag;if(o===3||o===4){var c=r.stateNode.containerInfo;if(c===i)break;if(o===4)for(o=r.return;o!==null;){var l=o.tag;if((l===3||l===4)&&o.stateNode.containerInfo===i)return;o=o.return}for(;c!==null;){if(o=ft(c),o===null)return;if(l=o.tag,l===5||l===6||l===26||l===27){r=a=o;continue a}c=c.parentNode}}r=r.return}rn(function(){var r=a,i=Qt(n),o=[];a:{var c=H.get(e);if(c!==void 0){var l=vn,u=e;switch(e){case`keypress`:if(pn(n)===0)break a;case`keydown`:case`keyup`:l=In;break;case`focusin`:u=`focus`,l=Dn;break;case`focusout`:u=`blur`,l=Dn;break;case`beforeblur`:case`afterblur`:l=Dn;break;case`click`:if(n.button===2)break a;case`auxclick`:case`dblclick`:case`mousedown`:case`mousemove`:case`mouseup`:case`mouseout`:case`mouseover`:case`contextmenu`:l=Tn;break;case`drag`:case`dragend`:case`dragenter`:case`dragexit`:case`dragleave`:case`dragover`:case`dragstart`:case`drop`:l=En;break;case`touchcancel`:case`touchend`:case`touchmove`:case`touchstart`:l=Rn;break;case Lr:case Rr:case zr:l=On;break;case Ur:l=zn;break;case`scroll`:case`scrollend`:l=bn;break;case`wheel`:l=Bn;break;case`copy`:case`cut`:case`paste`:l=kn;break;case`gotpointercapture`:case`lostpointercapture`:case`pointercancel`:case`pointerdown`:case`pointermove`:case`pointerout`:case`pointerover`:case`pointerup`:l=Ln;break;case`toggle`:case`beforetoggle`:l=Vn}var d=!!(t&4),f=!d&&(e===`scroll`||e===`scrollend`),p=d?c===null?null:c+`Capture`:c;d=[];for(var m=r,h;m!==null;){var g=m;if(h=g.stateNode,g=g.tag,g!==5&&g!==26&&g!==27||h===null||p===null||(g=an(m,p),g!=null&&d.push(Td(m,g,h))),f)break;m=m.return}0<d.length&&(c=new l(c,u,null,n,i),o.push({event:c,listeners:d}))}}if(!(t&7)){a:{if(c=e===`mouseover`||e===`pointerover`,l=e===`mouseout`||e===`pointerout`,c&&n!==Zt&&(u=n.relatedTarget||n.fromElement)&&(ft(u)||u[at]))break a;if((l||c)&&(c=i.window===i?i:(c=i.ownerDocument)?c.defaultView||c.parentWindow:window,l?(u=n.relatedTarget||n.toElement,l=r,u=u?ft(u):null,u!==null&&(f=s(u),d=u.tag,u!==f||d!==5&&d!==27&&d!==6)&&(u=null)):(l=null,u=r),l!==u)){if(d=Tn,g=`onMouseLeave`,p=`onMouseEnter`,m=`mouse`,(e===`pointerout`||e===`pointerover`)&&(d=Ln,g=`onPointerLeave`,p=`onPointerEnter`,m=`pointer`),f=l==null?c:mt(l),h=u==null?c:mt(u),c=new d(g,m+`leave`,l,n,i),c.target=f,c.relatedTarget=h,g=null,ft(i)===r&&(d=new d(p,m+`enter`,u,n,i),d.target=h,d.relatedTarget=f,g=d),f=g,l&&u)b:{for(d=Dd,p=l,m=u,h=0,g=p;g;g=d(g))h++;g=0;for(var _=m;_;_=d(_))g++;for(;0<h-g;)p=d(p),h--;for(;0<g-h;)m=d(m),g--;for(;h--;){if(p===m||m!==null&&p===m.alternate){d=p;break b}p=d(p),m=d(m)}d=null}else d=null;l!==null&&Od(o,c,l,d,!1),u!==null&&f!==null&&Od(o,f,u,d,!0)}}a:{if(c=r?mt(r):window,l=c.nodeName&&c.nodeName.toLowerCase(),l===`select`||l===`input`&&c.type===`file`)var v=sr;else if(tr(c)){if(cr)v=_r;else{v=hr;var y=mr}}else l=c.nodeName,!l||l.toLowerCase()!==`input`||c.type!==`checkbox`&&c.type!==`radio`?r&&Kt(r.elementType)&&(v=sr):v=gr;if(v&&=v(e,r)){nr(o,v,n,i);break a}y&&y(e,c,r),e===`focusout`&&r&&c.type===`number`&&r.memoizedProps.value!=null&&Rt(c,`number`,c.value)}switch(y=r?mt(r):window,e){case`focusin`:(tr(y)||y.contentEditable===`true`)&&(Dr=y,Or=r,kr=null);break;case`focusout`:kr=Or=Dr=null;break;case`mousedown`:Ar=!0;break;case`contextmenu`:case`mouseup`:case`dragend`:Ar=!1,jr(o,n,i);break;case`selectionchange`:if(Er)break;case`keydown`:case`keyup`:jr(o,n,i)}var b;if(Un)b:{switch(e){case`compositionstart`:var x=`onCompositionStart`;break b;case`compositionend`:x=`onCompositionEnd`;break b;case`compositionupdate`:x=`onCompositionUpdate`;break b}x=void 0}else Zn?Yn(e,n)&&(x=`onCompositionEnd`):e===`keydown`&&n.keyCode===229&&(x=`onCompositionStart`);x&&(Kn&&n.locale!==`ko`&&(Zn||x!==`onCompositionStart`?x===`onCompositionEnd`&&Zn&&(b=fn()):(ln=i,un=`value`in ln?ln.value:ln.textContent,Zn=!0)),y=Ed(r,x),0<y.length&&(x=new An(x,e,null,n,i),o.push({event:x,listeners:y}),b?x.data=b:(b=Xn(n),b!==null&&(x.data=b)))),(b=Gn?Qn(e,n):$n(e,n))&&(x=Ed(r,`onBeforeInput`),0<x.length&&(y=new An(`onBeforeInput`,`beforeinput`,null,n,i),o.push({event:y,listeners:x}),y.data=b)),md(o,e,r,n,i)}yd(o,t)})}function Td(e,t,n){return{instance:e,listener:t,currentTarget:n}}function Ed(e,t){for(var n=t+`Capture`,r=[];e!==null;){var i=e,a=i.stateNode;if(i=i.tag,i!==5&&i!==26&&i!==27||a===null||(i=an(e,n),i!=null&&r.unshift(Td(e,i,a)),i=an(e,t),i!=null&&r.push(Td(e,i,a))),e.tag===3)return r;e=e.return}return[]}function Dd(e){if(e===null)return null;do e=e.return;while(e&&e.tag!==5&&e.tag!==27);return e||null}function Od(e,t,n,r,i){for(var a=t._reactName,o=[];n!==null&&n!==r;){var s=n,c=s.alternate,l=s.stateNode;if(s=s.tag,c!==null&&c===r)break;s!==5&&s!==26&&s!==27||l===null||(c=l,i?(l=an(n,a),l!=null&&o.unshift(Td(n,l,c))):i||(l=an(n,a),l!=null&&o.push(Td(n,l,c)))),n=n.return}o.length!==0&&e.push({event:t,listeners:o})}var kd=/\r\n?/g,Ad=/\u0000|\uFFFD/g;function jd(e){return(typeof e==`string`?e:``+e).replace(kd,`
`).replace(Ad,``)}function Md(e,t){return t=jd(t),jd(e)===t}function Nd(e,t,n,r,i,o){switch(n){case`children`:typeof r==`string`?t===`body`||t===`textarea`&&r===``||Ht(e,r):(typeof r==`number`||typeof r==`bigint`)&&t!==`body`&&Ht(e,``+r);break;case`className`:Et(e,`class`,r);break;case`tabIndex`:Et(e,`tabindex`,r);break;case`dir`:case`role`:case`viewBox`:case`width`:case`height`:Et(e,n,r);break;case`style`:Gt(e,r,o);break;case`data`:if(t!==`object`){Et(e,`data`,r);break}case`src`:case`href`:if(r===``&&(t!==`a`||n!==`href`)){e.removeAttribute(n);break}if(r==null||typeof r==`function`||typeof r==`symbol`||typeof r==`boolean`){e.removeAttribute(n);break}r=Yt(``+r),e.setAttribute(n,r);break;case`action`:case`formAction`:if(typeof r==`function`){e.setAttribute(n,`javascript:throw new Error('A React form was unexpectedly submitted. If you called form.submit() manually, consider using form.requestSubmit() instead. If you\\'re trying to use event.stopPropagation() in a submit event handler, consider also calling event.preventDefault().')`);break}if(typeof o==`function`&&(n===`formAction`?(t!==`input`&&Nd(e,t,`name`,i.name,i,null),Nd(e,t,`formEncType`,i.formEncType,i,null),Nd(e,t,`formMethod`,i.formMethod,i,null),Nd(e,t,`formTarget`,i.formTarget,i,null)):(Nd(e,t,`encType`,i.encType,i,null),Nd(e,t,`method`,i.method,i,null),Nd(e,t,`target`,i.target,i,null))),r==null||typeof r==`symbol`||typeof r==`boolean`){e.removeAttribute(n);break}r=Yt(``+r),e.setAttribute(n,r);break;case`onClick`:r!=null&&(e.onclick=Xt);break;case`onScroll`:r!=null&&Q(`scroll`,e);break;case`onScrollEnd`:r!=null&&Q(`scrollend`,e);break;case`dangerouslySetInnerHTML`:if(r!=null){if(typeof r!=`object`||!(`__html`in r))throw Error(a(61));if(n=r.__html,n!=null){if(i.children!=null)throw Error(a(60));e.innerHTML=n}}break;case`multiple`:e.multiple=r&&typeof r!=`function`&&typeof r!=`symbol`;break;case`muted`:e.muted=r&&typeof r!=`function`&&typeof r!=`symbol`;break;case`suppressContentEditableWarning`:case`suppressHydrationWarning`:case`defaultValue`:case`defaultChecked`:case`innerHTML`:case`ref`:break;case`autoFocus`:break;case`xlinkHref`:if(r==null||typeof r==`function`||typeof r==`boolean`||typeof r==`symbol`){e.removeAttribute(`xlink:href`);break}n=Yt(``+r),e.setAttributeNS(`http://www.w3.org/1999/xlink`,`xlink:href`,n);break;case`contentEditable`:case`spellCheck`:case`draggable`:case`value`:case`autoReverse`:case`externalResourcesRequired`:case`focusable`:case`preserveAlpha`:r!=null&&typeof r!=`function`&&typeof r!=`symbol`?e.setAttribute(n,``+r):e.removeAttribute(n);break;case`inert`:case`allowFullScreen`:case`async`:case`autoPlay`:case`controls`:case`default`:case`defer`:case`disabled`:case`disablePictureInPicture`:case`disableRemotePlayback`:case`formNoValidate`:case`hidden`:case`loop`:case`noModule`:case`noValidate`:case`open`:case`playsInline`:case`readOnly`:case`required`:case`reversed`:case`scoped`:case`seamless`:case`itemScope`:r&&typeof r!=`function`&&typeof r!=`symbol`?e.setAttribute(n,``):e.removeAttribute(n);break;case`capture`:case`download`:!0===r?e.setAttribute(n,``):!1!==r&&r!=null&&typeof r!=`function`&&typeof r!=`symbol`?e.setAttribute(n,r):e.removeAttribute(n);break;case`cols`:case`rows`:case`size`:case`span`:r!=null&&typeof r!=`function`&&typeof r!=`symbol`&&!isNaN(r)&&1<=r?e.setAttribute(n,r):e.removeAttribute(n);break;case`rowSpan`:case`start`:r==null||typeof r==`function`||typeof r==`symbol`||isNaN(r)?e.removeAttribute(n):e.setAttribute(n,r);break;case`popover`:Q(`beforetoggle`,e),Q(`toggle`,e),Tt(e,`popover`,r);break;case`xlinkActuate`:Dt(e,`http://www.w3.org/1999/xlink`,`xlink:actuate`,r);break;case`xlinkArcrole`:Dt(e,`http://www.w3.org/1999/xlink`,`xlink:arcrole`,r);break;case`xlinkRole`:Dt(e,`http://www.w3.org/1999/xlink`,`xlink:role`,r);break;case`xlinkShow`:Dt(e,`http://www.w3.org/1999/xlink`,`xlink:show`,r);break;case`xlinkTitle`:Dt(e,`http://www.w3.org/1999/xlink`,`xlink:title`,r);break;case`xlinkType`:Dt(e,`http://www.w3.org/1999/xlink`,`xlink:type`,r);break;case`xmlBase`:Dt(e,`http://www.w3.org/XML/1998/namespace`,`xml:base`,r);break;case`xmlLang`:Dt(e,`http://www.w3.org/XML/1998/namespace`,`xml:lang`,r);break;case`xmlSpace`:Dt(e,`http://www.w3.org/XML/1998/namespace`,`xml:space`,r);break;case`is`:Tt(e,`is`,r);break;case`innerText`:case`textContent`:break;default:(!(2<n.length)||n[0]!==`o`&&n[0]!==`O`||n[1]!==`n`&&n[1]!==`N`)&&(n=qt.get(n)||n,Tt(e,n,r))}}function Pd(e,t,n,r,i,o){switch(n){case`style`:Gt(e,r,o);break;case`dangerouslySetInnerHTML`:if(r!=null){if(typeof r!=`object`||!(`__html`in r))throw Error(a(61));if(n=r.__html,n!=null){if(i.children!=null)throw Error(a(60));e.innerHTML=n}}break;case`children`:typeof r==`string`?Ht(e,r):(typeof r==`number`||typeof r==`bigint`)&&Ht(e,``+r);break;case`onScroll`:r!=null&&Q(`scroll`,e);break;case`onScrollEnd`:r!=null&&Q(`scrollend`,e);break;case`onClick`:r!=null&&(e.onclick=Xt);break;case`suppressContentEditableWarning`:case`suppressHydrationWarning`:case`innerHTML`:case`ref`:break;case`innerText`:case`textContent`:break;default:if(!vt.hasOwnProperty(n))a:{if(n[0]===`o`&&n[1]===`n`&&(i=n.endsWith(`Capture`),t=n.slice(2,i?n.length-7:void 0),o=e[it]||null,o=o==null?null:o[n],typeof o==`function`&&e.removeEventListener(t,o,i),typeof r==`function`)){typeof o!=`function`&&o!==null&&(n in e?e[n]=null:e.hasAttribute(n)&&e.removeAttribute(n)),e.addEventListener(t,r,i);break a}n in e?e[n]=r:!0===r?e.setAttribute(n,``):Tt(e,n,r)}}}function Fd(e,t,n){switch(t){case`div`:case`span`:case`svg`:case`path`:case`a`:case`g`:case`p`:case`li`:break;case`img`:Q(`error`,e),Q(`load`,e);var r=!1,i=!1,o;for(o in n)if(n.hasOwnProperty(o)){var s=n[o];if(s!=null)switch(o){case`src`:r=!0;break;case`srcSet`:i=!0;break;case`children`:case`dangerouslySetInnerHTML`:throw Error(a(137,t));default:Nd(e,t,o,s,n,null)}}i&&Nd(e,t,`srcSet`,n.srcSet,n,null),r&&Nd(e,t,`src`,n.src,n,null);return;case`input`:Q(`invalid`,e);var c=o=s=i=null,l=null,u=null;for(r in n)if(n.hasOwnProperty(r)){var d=n[r];if(d!=null)switch(r){case`name`:i=d;break;case`type`:s=d;break;case`checked`:l=d;break;case`defaultChecked`:u=d;break;case`value`:o=d;break;case`defaultValue`:c=d;break;case`children`:case`dangerouslySetInnerHTML`:if(d!=null)throw Error(a(137,t));break;default:Nd(e,t,r,d,n,null)}}Lt(e,o,c,l,u,s,i,!1);return;case`select`:for(i in Q(`invalid`,e),r=s=o=null,n)if(n.hasOwnProperty(i)&&(c=n[i],c!=null))switch(i){case`value`:o=c;break;case`defaultValue`:s=c;break;case`multiple`:r=c;default:Nd(e,t,i,c,n,null)}t=o,n=s,e.multiple=!!r,t==null?n!=null&&zt(e,!!r,n,!0):zt(e,!!r,t,!1);return;case`textarea`:for(s in Q(`invalid`,e),o=i=r=null,n)if(n.hasOwnProperty(s)&&(c=n[s],c!=null))switch(s){case`value`:r=c;break;case`defaultValue`:i=c;break;case`children`:o=c;break;case`dangerouslySetInnerHTML`:if(c!=null)throw Error(a(91));break;default:Nd(e,t,s,c,n,null)}Vt(e,r,i,o);return;case`option`:for(l in n)if(n.hasOwnProperty(l)&&(r=n[l],r!=null))switch(l){case`selected`:e.selected=r&&typeof r!=`function`&&typeof r!=`symbol`;break;default:Nd(e,t,l,r,n,null)}return;case`dialog`:Q(`beforetoggle`,e),Q(`toggle`,e),Q(`cancel`,e),Q(`close`,e);break;case`iframe`:case`object`:Q(`load`,e);break;case`video`:case`audio`:for(r=0;r<_d.length;r++)Q(_d[r],e);break;case`image`:Q(`error`,e),Q(`load`,e);break;case`details`:Q(`toggle`,e);break;case`embed`:case`source`:case`link`:Q(`error`,e),Q(`load`,e);case`area`:case`base`:case`br`:case`col`:case`hr`:case`keygen`:case`meta`:case`param`:case`track`:case`wbr`:case`menuitem`:for(u in n)if(n.hasOwnProperty(u)&&(r=n[u],r!=null))switch(u){case`children`:case`dangerouslySetInnerHTML`:throw Error(a(137,t));default:Nd(e,t,u,r,n,null)}return;default:if(Kt(t)){for(d in n)n.hasOwnProperty(d)&&(r=n[d],r!==void 0&&Pd(e,t,d,r,n,void 0));return}}for(c in n)n.hasOwnProperty(c)&&(r=n[c],r!=null&&Nd(e,t,c,r,n,null))}function Id(e,t,n,r){switch(t){case`div`:case`span`:case`svg`:case`path`:case`a`:case`g`:case`p`:case`li`:break;case`input`:var i=null,o=null,s=null,c=null,l=null,u=null,d=null;for(m in n){var f=n[m];if(n.hasOwnProperty(m)&&f!=null)switch(m){case`checked`:break;case`value`:break;case`defaultValue`:l=f;default:r.hasOwnProperty(m)||Nd(e,t,m,null,r,f)}}for(var p in r){var m=r[p];if(f=n[p],r.hasOwnProperty(p)&&(m!=null||f!=null))switch(p){case`type`:o=m;break;case`name`:i=m;break;case`checked`:u=m;break;case`defaultChecked`:d=m;break;case`value`:s=m;break;case`defaultValue`:c=m;break;case`children`:case`dangerouslySetInnerHTML`:if(m!=null)throw Error(a(137,t));break;default:m!==f&&Nd(e,t,p,m,r,f)}}It(e,s,c,l,u,d,o,i);return;case`select`:for(o in m=s=c=p=null,n)if(l=n[o],n.hasOwnProperty(o)&&l!=null)switch(o){case`value`:break;case`multiple`:m=l;default:r.hasOwnProperty(o)||Nd(e,t,o,null,r,l)}for(i in r)if(o=r[i],l=n[i],r.hasOwnProperty(i)&&(o!=null||l!=null))switch(i){case`value`:p=o;break;case`defaultValue`:c=o;break;case`multiple`:s=o;default:o!==l&&Nd(e,t,i,o,r,l)}t=c,n=s,r=m,p==null?!!r!=!!n&&(t==null?zt(e,!!n,n?[]:``,!1):zt(e,!!n,t,!0)):zt(e,!!n,p,!1);return;case`textarea`:for(c in m=p=null,n)if(i=n[c],n.hasOwnProperty(c)&&i!=null&&!r.hasOwnProperty(c))switch(c){case`value`:break;case`children`:break;default:Nd(e,t,c,null,r,i)}for(s in r)if(i=r[s],o=n[s],r.hasOwnProperty(s)&&(i!=null||o!=null))switch(s){case`value`:p=i;break;case`defaultValue`:m=i;break;case`children`:break;case`dangerouslySetInnerHTML`:if(i!=null)throw Error(a(91));break;default:i!==o&&Nd(e,t,s,i,r,o)}Bt(e,p,m);return;case`option`:for(var h in n)if(p=n[h],n.hasOwnProperty(h)&&p!=null&&!r.hasOwnProperty(h))switch(h){case`selected`:e.selected=!1;break;default:Nd(e,t,h,null,r,p)}for(l in r)if(p=r[l],m=n[l],r.hasOwnProperty(l)&&p!==m&&(p!=null||m!=null))switch(l){case`selected`:e.selected=p&&typeof p!=`function`&&typeof p!=`symbol`;break;default:Nd(e,t,l,p,r,m)}return;case`img`:case`link`:case`area`:case`base`:case`br`:case`col`:case`embed`:case`hr`:case`keygen`:case`meta`:case`param`:case`source`:case`track`:case`wbr`:case`menuitem`:for(var g in n)p=n[g],n.hasOwnProperty(g)&&p!=null&&!r.hasOwnProperty(g)&&Nd(e,t,g,null,r,p);for(u in r)if(p=r[u],m=n[u],r.hasOwnProperty(u)&&p!==m&&(p!=null||m!=null))switch(u){case`children`:case`dangerouslySetInnerHTML`:if(p!=null)throw Error(a(137,t));break;default:Nd(e,t,u,p,r,m)}return;default:if(Kt(t)){for(var _ in n)p=n[_],n.hasOwnProperty(_)&&p!==void 0&&!r.hasOwnProperty(_)&&Pd(e,t,_,void 0,r,p);for(d in r)p=r[d],m=n[d],!r.hasOwnProperty(d)||p===m||p===void 0&&m===void 0||Pd(e,t,d,p,r,m);return}}for(var v in n)p=n[v],n.hasOwnProperty(v)&&p!=null&&!r.hasOwnProperty(v)&&Nd(e,t,v,null,r,p);for(f in r)p=r[f],m=n[f],!r.hasOwnProperty(f)||p===m||p==null&&m==null||Nd(e,t,f,p,r,m)}function Ld(e){switch(e){case`css`:case`script`:case`font`:case`img`:case`image`:case`input`:case`link`:return!0;default:return!1}}function Rd(){if(typeof performance.getEntriesByType==`function`){for(var e=0,t=0,n=performance.getEntriesByType(`resource`),r=0;r<n.length;r++){var i=n[r],a=i.transferSize,o=i.initiatorType,s=i.duration;if(a&&s&&Ld(o)){for(o=0,s=i.responseEnd,r+=1;r<n.length;r++){var c=n[r],l=c.startTime;if(l>s)break;var u=c.transferSize,d=c.initiatorType;u&&Ld(d)&&(c=c.responseEnd,o+=u*(c<s?1:(s-l)/(c-l)))}if(--r,t+=8*(a+o)/(i.duration/1e3),e++,10<e)break}}if(0<e)return t/e/1e6}return navigator.connection&&(e=navigator.connection.downlink,typeof e==`number`)?e:5}var zd=null,Bd=null;function Vd(e){return e.nodeType===9?e:e.ownerDocument}function Hd(e){switch(e){case`http://www.w3.org/2000/svg`:return 1;case`http://www.w3.org/1998/Math/MathML`:return 2;default:return 0}}function Ud(e,t){if(e===0)switch(t){case`svg`:return 1;case`math`:return 2;default:return 0}return e===1&&t===`foreignObject`?0:e}function Wd(e,t){return e===`textarea`||e===`noscript`||typeof t.children==`string`||typeof t.children==`number`||typeof t.children==`bigint`||typeof t.dangerouslySetInnerHTML==`object`&&t.dangerouslySetInnerHTML!==null&&t.dangerouslySetInnerHTML.__html!=null}var Gd=null;function Kd(){var e=window.event;return e&&e.type===`popstate`?e!==Gd&&(Gd=e,!0):(Gd=null,!1)}var qd=typeof setTimeout==`function`?setTimeout:void 0,Jd=typeof clearTimeout==`function`?clearTimeout:void 0,Yd=typeof Promise==`function`?Promise:void 0,Xd=typeof queueMicrotask==`function`?queueMicrotask:Yd===void 0?qd:function(e){return Yd.resolve(null).then(e).catch(Zd)};function Zd(e){setTimeout(function(){throw e})}function Qd(e){return e===`head`}function $d(e,t){var n=t,r=0;do{var i=n.nextSibling;if(e.removeChild(n),i&&i.nodeType===8){if(n=i.data,n===`/$`||n===`/&`){if(r===0){e.removeChild(i),Np(t);return}r--}else if(n===`$`||n===`$?`||n===`$~`||n===`$!`||n===`&`)r++;else if(n===`html`)mf(e.ownerDocument.documentElement);else if(n===`head`){n=e.ownerDocument.head,mf(n);for(var a=n.firstChild;a;){var o=a.nextSibling,s=a.nodeName;a[ut]||s===`SCRIPT`||s===`STYLE`||s===`LINK`&&a.rel.toLowerCase()===`stylesheet`||n.removeChild(a),a=o}}else n===`body`&&mf(e.ownerDocument.body)}n=i}while(n);Np(t)}function ef(e,t){var n=e;e=0;do{var r=n.nextSibling;if(n.nodeType===1?t?(n._stashedDisplay=n.style.display,n.style.display=`none`):(n.style.display=n._stashedDisplay||``,n.getAttribute(`style`)===``&&n.removeAttribute(`style`)):n.nodeType===3&&(t?(n._stashedText=n.nodeValue,n.nodeValue=``):n.nodeValue=n._stashedText||``),r&&r.nodeType===8){if(n=r.data,n===`/$`){if(e===0)break;e--}else n!==`$`&&n!==`$?`&&n!==`$~`&&n!==`$!`||e++}n=r}while(n)}function tf(e){var t=e.firstChild;for(t&&t.nodeType===10&&(t=t.nextSibling);t;){var n=t;switch(t=t.nextSibling,n.nodeName){case`HTML`:case`HEAD`:case`BODY`:tf(n),dt(n);continue;case`SCRIPT`:case`STYLE`:continue;case`LINK`:if(n.rel.toLowerCase()===`stylesheet`)continue}e.removeChild(n)}}function nf(e,t,n,r){for(;e.nodeType===1;){var i=n;if(e.nodeName.toLowerCase()!==t.toLowerCase()){if(!r&&(e.nodeName!==`INPUT`||e.type!==`hidden`))break}else if(!r){if(t===`input`&&e.type===`hidden`){var a=i.name==null?null:``+i.name;if(i.type===`hidden`&&e.getAttribute(`name`)===a)return e}else return e}else if(!e[ut])switch(t){case`meta`:if(!e.hasAttribute(`itemprop`))break;return e;case`link`:if(a=e.getAttribute(`rel`),a===`stylesheet`&&e.hasAttribute(`data-precedence`)||a!==i.rel||e.getAttribute(`href`)!==(i.href==null||i.href===``?null:i.href)||e.getAttribute(`crossorigin`)!==(i.crossOrigin==null?null:i.crossOrigin)||e.getAttribute(`title`)!==(i.title==null?null:i.title))break;return e;case`style`:if(e.hasAttribute(`data-precedence`))break;return e;case`script`:if(a=e.getAttribute(`src`),(a!==(i.src==null?null:i.src)||e.getAttribute(`type`)!==(i.type==null?null:i.type)||e.getAttribute(`crossorigin`)!==(i.crossOrigin==null?null:i.crossOrigin))&&a&&e.hasAttribute(`async`)&&!e.hasAttribute(`itemprop`))break;return e;default:return e}if(e=lf(e.nextSibling),e===null)break}return null}function rf(e,t,n){if(t===``)return null;for(;e.nodeType!==3;)if((e.nodeType!==1||e.nodeName!==`INPUT`||e.type!==`hidden`)&&!n||(e=lf(e.nextSibling),e===null))return null;return e}function af(e,t){for(;e.nodeType!==8;)if((e.nodeType!==1||e.nodeName!==`INPUT`||e.type!==`hidden`)&&!t||(e=lf(e.nextSibling),e===null))return null;return e}function of(e){return e.data===`$?`||e.data===`$~`}function sf(e){return e.data===`$!`||e.data===`$?`&&e.ownerDocument.readyState!==`loading`}function cf(e,t){var n=e.ownerDocument;if(e.data===`$~`)e._reactRetry=t;else if(e.data!==`$?`||n.readyState!==`loading`)t();else{var r=function(){t(),n.removeEventListener(`DOMContentLoaded`,r)};n.addEventListener(`DOMContentLoaded`,r),e._reactRetry=r}}function lf(e){for(;e!=null;e=e.nextSibling){var t=e.nodeType;if(t===1||t===3)break;if(t===8){if(t=e.data,t===`$`||t===`$!`||t===`$?`||t===`$~`||t===`&`||t===`F!`||t===`F`)break;if(t===`/$`||t===`/&`)return null}}return e}var uf=null;function df(e){e=e.nextSibling;for(var t=0;e;){if(e.nodeType===8){var n=e.data;if(n===`/$`||n===`/&`){if(t===0)return lf(e.nextSibling);t--}else n!==`$`&&n!==`$!`&&n!==`$?`&&n!==`$~`&&n!==`&`||t++}e=e.nextSibling}return null}function ff(e){e=e.previousSibling;for(var t=0;e;){if(e.nodeType===8){var n=e.data;if(n===`$`||n===`$!`||n===`$?`||n===`$~`||n===`&`){if(t===0)return e;t--}else n!==`/$`&&n!==`/&`||t++}e=e.previousSibling}return null}function pf(e,t,n){switch(t=Vd(n),e){case`html`:if(e=t.documentElement,!e)throw Error(a(452));return e;case`head`:if(e=t.head,!e)throw Error(a(453));return e;case`body`:if(e=t.body,!e)throw Error(a(454));return e;default:throw Error(a(451))}}function mf(e){for(var t=e.attributes;t.length;)e.removeAttributeNode(t[0]);dt(e)}var hf=new Map,gf=new Set;function _f(e){return typeof e.getRootNode==`function`?e.getRootNode():e.nodeType===9?e:e.ownerDocument}var vf=F.d;F.d={f:yf,r:bf,D:Cf,C:wf,L:Tf,m:Ef,X:Of,S:Df,M:kf};function yf(){var e=vf.f(),t=yu();return e||t}function bf(e){var t=pt(e);t!==null&&t.tag===5&&t.type===`form`?Ss(t):vf.r(e)}var xf=typeof document>`u`?null:document;function Sf(e,t,n){var r=xf;if(r&&typeof t==`string`&&t){var i=Ft(t);i=`link[rel="`+e+`"][href="`+i+`"]`,typeof n==`string`&&(i+=`[crossorigin="`+n+`"]`),gf.has(i)||(gf.add(i),e={rel:e,crossOrigin:n,href:t},r.querySelector(i)===null&&(t=r.createElement(`link`),Fd(t,`link`,e),gt(t),r.head.appendChild(t)))}}function Cf(e){vf.D(e),Sf(`dns-prefetch`,e,null)}function wf(e,t){vf.C(e,t),Sf(`preconnect`,e,t)}function Tf(e,t,n){vf.L(e,t,n);var r=xf;if(r&&e&&t){var i=`link[rel="preload"][as="`+Ft(t)+`"]`;t===`image`&&n&&n.imageSrcSet?(i+=`[imagesrcset="`+Ft(n.imageSrcSet)+`"]`,typeof n.imageSizes==`string`&&(i+=`[imagesizes="`+Ft(n.imageSizes)+`"]`)):i+=`[href="`+Ft(e)+`"]`;var a=i;switch(t){case`style`:a=Af(e);break;case`script`:a=Pf(e)}hf.has(a)||(e=p({rel:`preload`,href:t===`image`&&n&&n.imageSrcSet?void 0:e,as:t},n),hf.set(a,e),r.querySelector(i)!==null||t===`style`&&r.querySelector(jf(a))||t===`script`&&r.querySelector(Ff(a))||(t=r.createElement(`link`),Fd(t,`link`,e),gt(t),r.head.appendChild(t)))}}function Ef(e,t){vf.m(e,t);var n=xf;if(n&&e){var r=t&&typeof t.as==`string`?t.as:`script`,i=`link[rel="modulepreload"][as="`+Ft(r)+`"][href="`+Ft(e)+`"]`,a=i;switch(r){case`audioworklet`:case`paintworklet`:case`serviceworker`:case`sharedworker`:case`worker`:case`script`:a=Pf(e)}if(!hf.has(a)&&(e=p({rel:`modulepreload`,href:e},t),hf.set(a,e),n.querySelector(i)===null)){switch(r){case`audioworklet`:case`paintworklet`:case`serviceworker`:case`sharedworker`:case`worker`:case`script`:if(n.querySelector(Ff(a)))return}r=n.createElement(`link`),Fd(r,`link`,e),gt(r),n.head.appendChild(r)}}}function Df(e,t,n){vf.S(e,t,n);var r=xf;if(r&&e){var i=ht(r).hoistableStyles,a=Af(e);t||=`default`;var o=i.get(a);if(!o){var s={loading:0,preload:null};if(o=r.querySelector(jf(a)))s.loading=5;else{e=p({rel:`stylesheet`,href:e,"data-precedence":t},n),(n=hf.get(a))&&Rf(e,n);var c=o=r.createElement(`link`);gt(c),Fd(c,`link`,e),c._p=new Promise(function(e,t){c.onload=e,c.onerror=t}),c.addEventListener(`load`,function(){s.loading|=1}),c.addEventListener(`error`,function(){s.loading|=2}),s.loading|=4,Lf(o,t,r)}o={type:`stylesheet`,instance:o,count:1,state:s},i.set(a,o)}}}function Of(e,t){vf.X(e,t);var n=xf;if(n&&e){var r=ht(n).hoistableScripts,i=Pf(e),a=r.get(i);a||(a=n.querySelector(Ff(i)),a||(e=p({src:e,async:!0},t),(t=hf.get(i))&&zf(e,t),a=n.createElement(`script`),gt(a),Fd(a,`link`,e),n.head.appendChild(a)),a={type:`script`,instance:a,count:1,state:null},r.set(i,a))}}function kf(e,t){vf.M(e,t);var n=xf;if(n&&e){var r=ht(n).hoistableScripts,i=Pf(e),a=r.get(i);a||(a=n.querySelector(Ff(i)),a||(e=p({src:e,async:!0,type:`module`},t),(t=hf.get(i))&&zf(e,t),a=n.createElement(`script`),gt(a),Fd(a,`link`,e),n.head.appendChild(a)),a={type:`script`,instance:a,count:1,state:null},r.set(i,a))}}function $(e,t,n,r){var i=(i=ae.current)?_f(i):null;if(!i)throw Error(a(446));switch(e){case`meta`:case`title`:return null;case`style`:return typeof n.precedence==`string`&&typeof n.href==`string`?(t=Af(n.href),n=ht(i).hoistableStyles,r=n.get(t),r||(r={type:`style`,instance:null,count:0,state:null},n.set(t,r)),r):{type:`void`,instance:null,count:0,state:null};case`link`:if(n.rel===`stylesheet`&&typeof n.href==`string`&&typeof n.precedence==`string`){e=Af(n.href);var o=ht(i).hoistableStyles,s=o.get(e);if(s||(i=i.ownerDocument||i,s={type:`stylesheet`,instance:null,count:0,state:{loading:0,preload:null}},o.set(e,s),(o=i.querySelector(jf(e)))&&!o._p&&(s.instance=o,s.state.loading=5),hf.has(e)||(n={rel:`preload`,as:`style`,href:n.href,crossOrigin:n.crossOrigin,integrity:n.integrity,media:n.media,hrefLang:n.hrefLang,referrerPolicy:n.referrerPolicy},hf.set(e,n),o||Nf(i,e,n,s.state))),t&&r===null)throw Error(a(528,``));return s}if(t&&r!==null)throw Error(a(529,``));return null;case`script`:return t=n.async,n=n.src,typeof n==`string`&&t&&typeof t!=`function`&&typeof t!=`symbol`?(t=Pf(n),n=ht(i).hoistableScripts,r=n.get(t),r||(r={type:`script`,instance:null,count:0,state:null},n.set(t,r)),r):{type:`void`,instance:null,count:0,state:null};default:throw Error(a(444,e))}}function Af(e){return`href="`+Ft(e)+`"`}function jf(e){return`link[rel="stylesheet"][`+e+`]`}function Mf(e){return p({},e,{"data-precedence":e.precedence,precedence:null})}function Nf(e,t,n,r){e.querySelector(`link[rel="preload"][as="style"][`+t+`]`)?r.loading=1:(t=e.createElement(`link`),r.preload=t,t.addEventListener(`load`,function(){return r.loading|=1}),t.addEventListener(`error`,function(){return r.loading|=2}),Fd(t,`link`,n),gt(t),e.head.appendChild(t))}function Pf(e){return`[src="`+Ft(e)+`"]`}function Ff(e){return`script[async]`+e}function If(e,t,n){if(t.count++,t.instance===null)switch(t.type){case`style`:var r=e.querySelector(`style[data-href~="`+Ft(n.href)+`"]`);if(r)return t.instance=r,gt(r),r;var i=p({},n,{"data-href":n.href,"data-precedence":n.precedence,href:null,precedence:null});return r=(e.ownerDocument||e).createElement(`style`),gt(r),Fd(r,`style`,i),Lf(r,n.precedence,e),t.instance=r;case`stylesheet`:i=Af(n.href);var o=e.querySelector(jf(i));if(o)return t.state.loading|=4,t.instance=o,gt(o),o;r=Mf(n),(i=hf.get(i))&&Rf(r,i),o=(e.ownerDocument||e).createElement(`link`),gt(o);var s=o;return s._p=new Promise(function(e,t){s.onload=e,s.onerror=t}),Fd(o,`link`,r),t.state.loading|=4,Lf(o,n.precedence,e),t.instance=o;case`script`:return o=Pf(n.src),(i=e.querySelector(Ff(o)))?(t.instance=i,gt(i),i):(r=n,(i=hf.get(o))&&(r=p({},n),zf(r,i)),e=e.ownerDocument||e,i=e.createElement(`script`),gt(i),Fd(i,`link`,r),e.head.appendChild(i),t.instance=i);case`void`:return null;default:throw Error(a(443,t.type))}else t.type===`stylesheet`&&!(t.state.loading&4)&&(r=t.instance,t.state.loading|=4,Lf(r,n.precedence,e));return t.instance}function Lf(e,t,n){for(var r=n.querySelectorAll(`link[rel="stylesheet"][data-precedence],style[data-precedence]`),i=r.length?r[r.length-1]:null,a=i,o=0;o<r.length;o++){var s=r[o];if(s.dataset.precedence===t)a=s;else if(a!==i)break}a?a.parentNode.insertBefore(e,a.nextSibling):(t=n.nodeType===9?n.head:n,t.insertBefore(e,t.firstChild))}function Rf(e,t){e.crossOrigin??=t.crossOrigin,e.referrerPolicy??=t.referrerPolicy,e.title??=t.title}function zf(e,t){e.crossOrigin??=t.crossOrigin,e.referrerPolicy??=t.referrerPolicy,e.integrity??=t.integrity}var Bf=null;function Vf(e,t,n){if(Bf===null){var r=new Map,i=Bf=new Map;i.set(n,r)}else i=Bf,r=i.get(n),r||(r=new Map,i.set(n,r));if(r.has(e))return r;for(r.set(e,null),n=n.getElementsByTagName(e),i=0;i<n.length;i++){var a=n[i];if(!(a[ut]||a[rt]||e===`link`&&a.getAttribute(`rel`)===`stylesheet`)&&a.namespaceURI!==`http://www.w3.org/2000/svg`){var o=a.getAttribute(t)||``;o=e+o;var s=r.get(o);s?s.push(a):r.set(o,[a])}}return r}function Hf(e,t,n){e=e.ownerDocument||e,e.head.insertBefore(n,t===`title`?e.querySelector(`head > title`):null)}function Uf(e,t,n){if(n===1||t.itemProp!=null)return!1;switch(e){case`meta`:case`title`:return!0;case`style`:if(typeof t.precedence!=`string`||typeof t.href!=`string`||t.href===``)break;return!0;case`link`:if(typeof t.rel!=`string`||typeof t.href!=`string`||t.href===``||t.onLoad||t.onError)break;switch(t.rel){case`stylesheet`:return e=t.disabled,typeof t.precedence==`string`&&e==null;default:return!0}case`script`:if(t.async&&typeof t.async!=`function`&&typeof t.async!=`symbol`&&!t.onLoad&&!t.onError&&t.src&&typeof t.src==`string`)return!0}return!1}function Wf(e){return!(e.type===`stylesheet`&&!(e.state.loading&3))}function Gf(e,t,n,r){if(n.type===`stylesheet`&&(typeof r.media!=`string`||!1!==matchMedia(r.media).matches)&&!(n.state.loading&4)){if(n.instance===null){var i=Af(r.href),a=t.querySelector(jf(i));if(a){t=a._p,typeof t==`object`&&t&&typeof t.then==`function`&&(e.count++,e=Jf.bind(e),t.then(e,e)),n.state.loading|=4,n.instance=a,gt(a);return}a=t.ownerDocument||t,r=Mf(r),(i=hf.get(i))&&Rf(r,i),a=a.createElement(`link`),gt(a);var o=a;o._p=new Promise(function(e,t){o.onload=e,o.onerror=t}),Fd(a,`link`,r),n.instance=a}e.stylesheets===null&&(e.stylesheets=new Map),e.stylesheets.set(n,t),(t=n.state.preload)&&!(n.state.loading&3)&&(e.count++,n=Jf.bind(e),t.addEventListener(`load`,n),t.addEventListener(`error`,n))}}var Kf=0;function qf(e,t){return e.stylesheets&&e.count===0&&Xf(e,e.stylesheets),0<e.count||0<e.imgCount?function(n){var r=setTimeout(function(){if(e.stylesheets&&Xf(e,e.stylesheets),e.unsuspend){var t=e.unsuspend;e.unsuspend=null,t()}},6e4+t);0<e.imgBytes&&Kf===0&&(Kf=62500*Rd());var i=setTimeout(function(){if(e.waitingForImages=!1,e.count===0&&(e.stylesheets&&Xf(e,e.stylesheets),e.unsuspend)){var t=e.unsuspend;e.unsuspend=null,t()}},(e.imgBytes>Kf?50:800)+t);return e.unsuspend=n,function(){e.unsuspend=null,clearTimeout(r),clearTimeout(i)}}:null}function Jf(){if(this.count--,this.count===0&&(this.imgCount===0||!this.waitingForImages)){if(this.stylesheets)Xf(this,this.stylesheets);else if(this.unsuspend){var e=this.unsuspend;this.unsuspend=null,e()}}}var Yf=null;function Xf(e,t){e.stylesheets=null,e.unsuspend!==null&&(e.count++,Yf=new Map,t.forEach(Zf,e),Yf=null,Jf.call(e))}function Zf(e,t){if(!(t.state.loading&4)){var n=Yf.get(e);if(n)var r=n.get(null);else{n=new Map,Yf.set(e,n);for(var i=e.querySelectorAll(`link[data-precedence],style[data-precedence]`),a=0;a<i.length;a++){var o=i[a];(o.nodeName===`LINK`||o.getAttribute(`media`)!==`not all`)&&(n.set(o.dataset.precedence,o),r=o)}r&&n.set(null,r)}i=t.instance,o=i.getAttribute(`data-precedence`),a=n.get(o)||r,a===r&&n.set(null,i),n.set(o,i),this.count++,r=Jf.bind(this),i.addEventListener(`load`,r),i.addEventListener(`error`,r),a?a.parentNode.insertBefore(i,a.nextSibling):(e=e.nodeType===9?e.head:e,e.insertBefore(i,e.firstChild)),t.state.loading|=4}}var Qf={$$typeof:x,Provider:null,Consumer:null,_currentValue:ee,_currentValue2:ee,_threadCount:0};function $f(e,t,n,r,i,a,o,s,c){this.tag=1,this.containerInfo=e,this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.next=this.pendingContext=this.context=this.cancelPendingCommit=null,this.callbackPriority=0,this.expirationTimes=Ge(-1),this.entangledLanes=this.shellSuspendCounter=this.errorRecoveryDisabledLanes=this.expiredLanes=this.warmLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=Ge(0),this.hiddenUpdates=Ge(null),this.identifierPrefix=r,this.onUncaughtError=i,this.onCaughtError=a,this.onRecoverableError=o,this.pooledCache=null,this.pooledCacheLanes=0,this.formState=c,this.incompleteTransitions=new Map}function ep(e,t,n,r,i,a,o,s,c,l,u,d){return e=new $f(e,t,n,o,c,l,u,d,s),t=1,!0===a&&(t|=24),a=ii(3,null,null,t),e.current=a,a.stateNode=e,t=ra(),t.refCount++,e.pooledCache=t,t.refCount++,a.memoizedState={element:r,isDehydrated:n,cache:t},Ia(a),e}function tp(e){return e?(e=ni,e):ni}function np(e,t,n,r,i,a){i=tp(i),r.context===null?r.context=i:r.pendingContext=i,r=Ra(t),r.payload={element:n},a=a===void 0?null:a,a!==null&&(r.callback=a),n=za(e,r,t),n!==null&&(mu(n,e,t),Ba(n,e,t))}function rp(e,t){if(e=e.memoizedState,e!==null&&e.dehydrated!==null){var n=e.retryLane;e.retryLane=n!==0&&n<t?n:t}}function ip(e,t){rp(e,t),(e=e.alternate)&&rp(e,t)}function ap(e){if(e.tag===13||e.tag===31){var t=$r(e,67108864);t!==null&&mu(t,e,67108864),ip(e,67108864)}}function op(e){if(e.tag===13||e.tag===31){var t=fu();t=Qe(t);var n=$r(e,t);n!==null&&mu(n,e,t),ip(e,t)}}var sp=!0;function cp(e,t,n,r){var i=P.T;P.T=null;var a=F.p;try{F.p=2,up(e,t,n,r)}finally{F.p=a,P.T=i}}function lp(e,t,n,r){var i=P.T;P.T=null;var a=F.p;try{F.p=8,up(e,t,n,r)}finally{F.p=a,P.T=i}}function up(e,t,n,r){if(sp){var i=dp(r);if(i===null)wd(e,t,r,fp,n),Cp(e,r);else if(Tp(i,e,t,n,r))r.stopPropagation();else if(Cp(e,r),t&4&&-1<Sp.indexOf(e)){for(;i!==null;){var a=pt(i);if(a!==null)switch(a.tag){case 3:if(a=a.stateNode,a.current.memoizedState.isDehydrated){var o=Be(a.pendingLanes);if(o!==0){var s=a;for(s.pendingLanes|=2,s.entangledLanes|=2;o;){var c=1<<31-Ne(o);s.entanglements[1]|=c,o&=~c}rd(a),!(Y&6)&&(eu=Se()+500,id(0,!1))}}break;case 31:case 13:s=$r(a,2),s!==null&&mu(s,a,2),yu(),ip(a,2)}if(a=dp(r),a===null&&wd(e,t,r,fp,n),a===i)break;i=a}i!==null&&r.stopPropagation()}else wd(e,t,r,null,n)}}function dp(e){return e=Qt(e),pp(e)}var fp=null;function pp(e){if(fp=null,e=ft(e),e!==null){var t=s(e);if(t===null)e=null;else{var n=t.tag;if(n===13){if(e=c(t),e!==null)return e;e=null}else if(n===31){if(e=l(t),e!==null)return e;e=null}else if(n===3){if(t.stateNode.current.memoizedState.isDehydrated)return t.tag===3?t.stateNode.containerInfo:null;e=null}else t!==e&&(e=null)}}return fp=e,null}function mp(e){switch(e){case`beforetoggle`:case`cancel`:case`click`:case`close`:case`contextmenu`:case`copy`:case`cut`:case`auxclick`:case`dblclick`:case`dragend`:case`dragstart`:case`drop`:case`focusin`:case`focusout`:case`input`:case`invalid`:case`keydown`:case`keypress`:case`keyup`:case`mousedown`:case`mouseup`:case`paste`:case`pause`:case`play`:case`pointercancel`:case`pointerdown`:case`pointerup`:case`ratechange`:case`reset`:case`resize`:case`seeked`:case`submit`:case`toggle`:case`touchcancel`:case`touchend`:case`touchstart`:case`volumechange`:case`change`:case`selectionchange`:case`textInput`:case`compositionstart`:case`compositionend`:case`compositionupdate`:case`beforeblur`:case`afterblur`:case`beforeinput`:case`blur`:case`fullscreenchange`:case`focus`:case`hashchange`:case`popstate`:case`select`:case`selectstart`:return 2;case`drag`:case`dragenter`:case`dragexit`:case`dragleave`:case`dragover`:case`mousemove`:case`mouseout`:case`mouseover`:case`pointermove`:case`pointerout`:case`pointerover`:case`scroll`:case`touchmove`:case`wheel`:case`mouseenter`:case`mouseleave`:case`pointerenter`:case`pointerleave`:return 8;case`message`:switch(Ce()){case we:return 2;case B:return 8;case Te:case Ee:return 32;case De:return 268435456;default:return 32}default:return 32}}var hp=!1,gp=null,_p=null,vp=null,yp=new Map,bp=new Map,xp=[],Sp=`mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset`.split(` `);function Cp(e,t){switch(e){case`focusin`:case`focusout`:gp=null;break;case`dragenter`:case`dragleave`:_p=null;break;case`mouseover`:case`mouseout`:vp=null;break;case`pointerover`:case`pointerout`:yp.delete(t.pointerId);break;case`gotpointercapture`:case`lostpointercapture`:bp.delete(t.pointerId)}}function wp(e,t,n,r,i,a){return e===null||e.nativeEvent!==a?(e={blockedOn:t,domEventName:n,eventSystemFlags:r,nativeEvent:a,targetContainers:[i]},t!==null&&(t=pt(t),t!==null&&ap(t)),e):(e.eventSystemFlags|=r,t=e.targetContainers,i!==null&&t.indexOf(i)===-1&&t.push(i),e)}function Tp(e,t,n,r,i){switch(t){case`focusin`:return gp=wp(gp,e,t,n,r,i),!0;case`dragenter`:return _p=wp(_p,e,t,n,r,i),!0;case`mouseover`:return vp=wp(vp,e,t,n,r,i),!0;case`pointerover`:var a=i.pointerId;return yp.set(a,wp(yp.get(a)||null,e,t,n,r,i)),!0;case`gotpointercapture`:return a=i.pointerId,bp.set(a,wp(bp.get(a)||null,e,t,n,r,i)),!0}return!1}function Ep(e){var t=ft(e.target);if(t!==null){var n=s(t);if(n!==null){if(t=n.tag,t===13){if(t=c(n),t!==null){e.blockedOn=t,tt(e.priority,function(){op(n)});return}}else if(t===31){if(t=l(n),t!==null){e.blockedOn=t,tt(e.priority,function(){op(n)});return}}else if(t===3&&n.stateNode.current.memoizedState.isDehydrated){e.blockedOn=n.tag===3?n.stateNode.containerInfo:null;return}}}e.blockedOn=null}function Dp(e){if(e.blockedOn!==null)return!1;for(var t=e.targetContainers;0<t.length;){var n=dp(e.nativeEvent);if(n===null){n=e.nativeEvent;var r=new n.constructor(n.type,n);Zt=r,n.target.dispatchEvent(r),Zt=null}else return t=pt(n),t!==null&&ap(t),e.blockedOn=n,!1;t.shift()}return!0}function Op(e,t,n){Dp(e)&&n.delete(t)}function kp(){hp=!1,gp!==null&&Dp(gp)&&(gp=null),_p!==null&&Dp(_p)&&(_p=null),vp!==null&&Dp(vp)&&(vp=null),yp.forEach(Op),bp.forEach(Op)}function Ap(e,t){e.blockedOn===t&&(e.blockedOn=null,hp||(hp=!0,n.unstable_scheduleCallback(n.unstable_NormalPriority,kp)))}var jp=null;function Mp(e){jp!==e&&(jp=e,n.unstable_scheduleCallback(n.unstable_NormalPriority,function(){jp===e&&(jp=null);for(var t=0;t<e.length;t+=3){var n=e[t],r=e[t+1],i=e[t+2];if(typeof r!=`function`){if(pp(r||n)===null)continue;break}var a=pt(n);a!==null&&(e.splice(t,3),t-=3,bs(a,{pending:!0,data:i,method:n.method,action:r},r,i))}}))}function Np(e){function t(t){return Ap(t,e)}gp!==null&&Ap(gp,e),_p!==null&&Ap(_p,e),vp!==null&&Ap(vp,e),yp.forEach(t),bp.forEach(t);for(var n=0;n<xp.length;n++){var r=xp[n];r.blockedOn===e&&(r.blockedOn=null)}for(;0<xp.length&&(n=xp[0],n.blockedOn===null);)Ep(n),n.blockedOn===null&&xp.shift();if(n=(e.ownerDocument||e).$$reactFormReplay,n!=null)for(r=0;r<n.length;r+=3){var i=n[r],a=n[r+1],o=i[it]||null;if(typeof a==`function`)o||Mp(n);else if(o){var s=null;if(a&&a.hasAttribute(`formAction`)){if(i=a,o=a[it]||null)s=o.formAction;else if(pp(i)!==null)continue}else s=o.action;typeof s==`function`?n[r+1]=s:(n.splice(r,3),r-=3),Mp(n)}}}function Pp(){function e(e){e.canIntercept&&e.info===`react-transition`&&e.intercept({handler:function(){return new Promise(function(e){return i=e})},focusReset:`manual`,scroll:`manual`})}function t(){i!==null&&(i(),i=null),r||setTimeout(n,20)}function n(){if(!r&&!navigation.transition){var e=navigation.currentEntry;e&&e.url!=null&&navigation.navigate(e.url,{state:e.getState(),info:`react-transition`,history:`replace`})}}if(typeof navigation==`object`){var r=!1,i=null;return navigation.addEventListener(`navigate`,e),navigation.addEventListener(`navigatesuccess`,t),navigation.addEventListener(`navigateerror`,t),setTimeout(n,100),function(){r=!0,navigation.removeEventListener(`navigate`,e),navigation.removeEventListener(`navigatesuccess`,t),navigation.removeEventListener(`navigateerror`,t),i!==null&&(i(),i=null)}}}function Fp(e){this._internalRoot=e}Ip.prototype.render=Fp.prototype.render=function(e){var t=this._internalRoot;if(t===null)throw Error(a(409));var n=t.current;np(n,fu(),e,t,null,null)},Ip.prototype.unmount=Fp.prototype.unmount=function(){var e=this._internalRoot;if(e!==null){this._internalRoot=null;var t=e.containerInfo;np(e.current,2,null,e,null,null),yu(),t[at]=null}};function Ip(e){this._internalRoot=e}Ip.prototype.unstable_scheduleHydration=function(e){if(e){var t=et();e={blockedOn:null,target:e,priority:t};for(var n=0;n<xp.length&&t!==0&&t<xp[n].priority;n++);xp.splice(n,0,e),n===0&&Ep(e)}};var Lp=r.version;if(Lp!==`19.2.8`)throw Error(a(527,Lp,`19.2.8`));F.findDOMNode=function(e){var t=e._reactInternals;if(t===void 0)throw typeof e.render==`function`?Error(a(188)):(e=Object.keys(e).join(`,`),Error(a(268,e)));return e=d(t),e=e===null?null:f(e),e=e===null?null:e.stateNode,e};var Rp={bundleType:0,version:`19.2.8`,rendererPackageName:`react-dom`,currentDispatcherRef:P,reconcilerVersion:`19.2.8`};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<`u`){var zp=__REACT_DEVTOOLS_GLOBAL_HOOK__;if(!zp.isDisabled&&zp.supportsFiber)try{Ae=zp.inject(Rp),je=zp}catch{}}e.createRoot=function(e,t){if(!o(e))throw Error(a(299));var n=!1,r=``,i=Us,s=Ws,c=Gs;return t!=null&&(!0===t.unstable_strictMode&&(n=!0),t.identifierPrefix!==void 0&&(r=t.identifierPrefix),t.onUncaughtError!==void 0&&(i=t.onUncaughtError),t.onCaughtError!==void 0&&(s=t.onCaughtError),t.onRecoverableError!==void 0&&(c=t.onRecoverableError)),t=ep(e,1,!1,null,null,n,r,null,i,s,c,Pp),e[at]=t.current,Sd(e),new Fp(t)}})),Xe=n(((e,t)=>{function n(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>`u`||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!=`function`))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(n)}catch(e){console.error(e)}}n(),t.exports=Ye()})),V=e(t(),1),Ze=(0,V.createContext)({});function Qe(e){let t=(0,V.useRef)(null);return t.current===null&&(t.current=e()),t.current}var $e=typeof window<`u`?V.useLayoutEffect:V.useEffect,et=(0,V.createContext)(null),tt=(e,t,n)=>{let r=t-e;return((n-e)%r+r)%r+e};function nt(e,t){return xe(e)?e[tt(0,e.length,t)]:e}var rt=class{constructor(e){this.stop=()=>this.runAll(`stop`),this.animations=e.filter(Boolean)}get finished(){return Promise.all(this.animations.map(e=>e.finished))}getAll(e){return this.animations[0][e]}setAll(e,t){for(let n=0;n<this.animations.length;n++)this.animations[n][e]=t}attachTimeline(e){let t=this.animations.map(t=>t.attachTimeline(e));return()=>{t.forEach((e,t)=>{e&&e(),this.animations[t].stop()})}}get time(){return this.getAll(`time`)}set time(e){this.setAll(`time`,e)}get speed(){return this.getAll(`speed`)}set speed(e){this.setAll(`speed`,e)}get state(){return this.getAll(`state`)}get startTime(){return this.getAll(`startTime`)}get duration(){return it(this.animations,`duration`)}get iterationDuration(){return it(this.animations,`iterationDuration`)}runAll(e){this.animations.forEach(t=>t[e]())}play(){this.runAll(`play`)}pause(){this.runAll(`pause`)}cancel(){this.runAll(`cancel`)}complete(){this.runAll(`complete`)}};function it(e,t){let n=0;for(let r=0;r<e.length;r++){let i=e[r][t];i!==null&&i>n&&(n=i)}return n}var at=class extends rt{then(e,t){return this.finished.finally(e).then(()=>{})}};function ot(e,t,n,r=0,i=1){let a=Array.from(e).sort((e,t)=>e.sortNodePosition(t)).indexOf(t),o=e.size,s=(o-1)*r;return typeof n==`function`?n(a,o):i===1?a*r:s-a*r}function st(e,t,n={}){let r=_(e,t,n.type===`exit`?e.presenceContext?.custom:void 0),{transition:i=e.getDefaultTransition()||{}}=r||{};n.transitionOverride&&(i=n.transitionOverride);let a=r?()=>Promise.all(h(e,r,n)):()=>Promise.resolve(),o=e.variantChildren&&e.variantChildren.size?(r=0)=>{let{delayChildren:a=0,staggerChildren:o,staggerDirection:s}=i;return ct(e,t,r,a,o,s,n)}:()=>Promise.resolve(),{when:s}=i;if(s){let[e,t]=s===`beforeChildren`?[a,o]:[o,a];return e().then(()=>t())}return Promise.all([a(),o(n.delay)])}function ct(e,t,n=0,r=0,i=0,a=1,o){let s=[];for(let c of e.variantChildren)c.notify(`AnimationStart`,t),s.push(st(c,t,{...o,delay:n+(typeof r==`function`?0:r)+ot(e.variantChildren,c,r,i,a)}).then(()=>c.notify(`AnimationComplete`,t)));return Promise.all(s)}function lt(e,t,n={}){e.notify(`AnimationStart`,t);let r;if(Array.isArray(t)){let i=t.map(t=>st(e,t,n));r=Promise.all(i)}else if(typeof t==`string`)r=st(e,t,n);else{let i=typeof t==`function`?_(e,t,n.custom):t;r=Promise.all(h(e,i,n))}return r.then(()=>{e.notify(`AnimationComplete`,t)})}var ut=[];function dt(e){ze(typeof e.test==`function`&&typeof e.read==`function`,`Effects passed to animate.addEffect() need test() and read().`,`effect-missing-test`),ft(e),ut.unshift(e)}function ft(e){C(ut,e)}function pt(e){return ut.find(t=>t.test(e))}function mt(e,t,n,r={}){let a=[];for(let o in n){let s=n[o],c=e.get(t,o);if(!c){let n=e.read(t,o,s)??ht(s);ze(n!==void 0,`"${o}" can't be read from the animated subject. Provide [from, to] keyframes.`,`effect-unreadable-value`),c=i(n),e(t,{[o]:c})}c.start(P(o,c,s,ee(r,o))),c.animation&&a.push(c.animation)}return a}function ht(e){let t=Array.isArray(e)?e[0]:void 0;return t===null?void 0:t}function gt(e){return c(e)&&`offsetHeight`in e&&!(`ownerSVGElement`in e)}var _t={x:!1,y:!1};function vt(){return _t.x||_t.y}function yt(e){return e===`x`||e===`y`?_t[e]?null:(_t[e]=!0,()=>{_t[e]=!1}):_t.x||_t.y?null:(_t.x=_t.y=!0,()=>{_t.x=_t.y=!1})}function bt(e,t){let n=o(e),r=new AbortController;return[n,{passive:!0,...t,signal:r.signal},()=>r.abort()]}function xt(e){return!(e.pointerType===`touch`||vt())}function St(e,t,n={}){let[r,i,a]=bt(e,n);return r.forEach(e=>{let n=!1,r=!1,a,o=()=>{e.removeEventListener(`pointerleave`,u)},s=e=>{a&&=(a(e),void 0),o()},c=e=>{n=!1,window.removeEventListener(`pointerup`,c),window.removeEventListener(`pointercancel`,c),r&&(r=!1,s(e))},l=()=>{n=!0,window.addEventListener(`pointerup`,c,i),window.addEventListener(`pointercancel`,c,i)},u=e=>{if(e.pointerType!==`touch`){if(n){r=!0;return}s(e)}};e.addEventListener(`pointerenter`,n=>{if(!xt(n))return;r=!1;let o=t(e,n);typeof o==`function`&&(a=o,e.addEventListener(`pointerleave`,u,i))},i),e.addEventListener(`pointerdown`,l,i)}),a}var Ct=(e,t)=>t?e===t||Ct(e,t.parentElement):!1,wt=e=>e.pointerType===`mouse`?typeof e.button!=`number`||e.button<=0:e.isPrimary!==!1,Tt=new Set([`BUTTON`,`INPUT`,`SELECT`,`TEXTAREA`,`A`]);function Et(e){return Tt.has(e.tagName)||e.isContentEditable===!0}var Dt=new Set([`INPUT`,`SELECT`,`TEXTAREA`]);function Ot(e){return Dt.has(e.tagName)||e.isContentEditable===!0}var kt=new WeakSet;function At(e){return t=>{t.key===`Enter`&&e(t)}}function jt(e,t){e.dispatchEvent(new PointerEvent(`pointer`+t,{isPrimary:!0,bubbles:!0}))}var Mt=(e,t)=>{let n=e.currentTarget;if(!n)return;let r=At(()=>{if(kt.has(n))return;jt(n,`down`);let e=At(()=>{jt(n,`up`)});n.addEventListener(`keyup`,e,t),n.addEventListener(`blur`,()=>jt(n,`cancel`),t)});n.addEventListener(`keydown`,r,t),n.addEventListener(`blur`,()=>n.removeEventListener(`keydown`,r),t)};function Nt(e){return wt(e)&&!vt()}var Pt=new WeakSet;function Ft(e,t,n={}){let[r,i,a]=bt(e,n),o=e=>{let r=e.currentTarget;if(!Nt(e)||Pt.has(e))return;kt.add(r),n.stopPropagation&&Pt.add(e);let a=t(r,e),o={...i,capture:!0},s=(e,t)=>{window.removeEventListener(`pointerup`,c,o),window.removeEventListener(`pointercancel`,l,o),kt.has(r)&&kt.delete(r),Nt(e)&&typeof a==`function`&&a(e,{success:t})},c=e=>{s(e,r===window||r===document||n.useGlobalTarget||Ct(r,e.target))},l=e=>{s(e,!1)};window.addEventListener(`pointerup`,c,o),window.addEventListener(`pointercancel`,l,o)};return r.forEach(e=>{(n.useGlobalTarget?window:e).addEventListener(`pointerdown`,o,i),gt(e)&&(e.addEventListener(`focus`,e=>Mt(e,i)),!Et(e)&&!e.hasAttribute(`tabindex`)&&(e.tabIndex=0))}),a}var It=new WeakMap,Lt,Rt=(e,t,n)=>(r,i)=>i&&i[0]?i[0][e+`Size`]:E(r)&&`getBBox`in r?r.getBBox()[t]:r[n],zt=Rt(`inline`,`width`,`offsetWidth`),Bt=Rt(`block`,`height`,`offsetHeight`);function Vt({target:e,borderBoxSize:t}){It.get(e)?.forEach(n=>{n(e,{get width(){return zt(e,t)},get height(){return Bt(e,t)}})})}function Ht(e){e.forEach(Vt)}function Ut(){typeof ResizeObserver>`u`||(Lt=new ResizeObserver(Ht))}function Wt(e,t){Lt||Ut();let n=o(e);return n.forEach(e=>{let n=It.get(e);n||(n=new Set,It.set(e,n)),n.add(t),Lt?.observe(e)}),()=>{n.forEach(e=>{let n=It.get(e);n?.delete(t),n?.size||Lt?.unobserve(e)})}}var Gt=new Set,Kt;function qt(){Kt=()=>{let e={get width(){return window.innerWidth},get height(){return window.innerHeight}};Gt.forEach(t=>t(e))},window.addEventListener(`resize`,Kt)}function Jt(e){return Gt.add(e),Kt||qt(),()=>{Gt.delete(e),!Gt.size&&typeof Kt==`function`&&(window.removeEventListener(`resize`,Kt),Kt=void 0)}}function Yt(e,t){return typeof e==`function`?Jt(e):Wt(e,t)}var Xt={value:null,addProjectionMetrics:null};function Zt(...e){let t=!Array.isArray(e[0]),n=t?0:-1,r=e[0+n],i=e[1+n],a=e[2+n],o=e[3+n],s=ke(i,a,o);return t?s(r):s}var Qt=class{constructor(e){this.isMounted=!1,this.node=e}update(){}};function $t(e,t){return e in t}var en=class extends D{constructor(){super(...arguments),this.type=`object`}readValueFromInstance(e,t){if($t(t,e)){let n=e[t];if(typeof n==`string`||typeof n==`number`)return n}}getBaseTargetFromProps(){}removeValueFromRenderState(e,t){delete t.output[e]}measureInstanceViewportBox(){return p()}build(e,t){Object.assign(e.output,t)}renderInstance(e,{output:t}){Object.assign(e,t)}sortInstanceNodePosition(){return 0}},tn=ge.length;function nn(e){if(!e)return;if(!e.isControllingVariants){let t=e.parent&&nn(e.parent)||{};return e.props.initial!==void 0&&(t.initial=e.props.initial),t}let t={};for(let n=0;n<tn;n++){let r=ge[n],i=e.props[r];(b(i)||i===!1)&&(t[r]=i)}return t}function rn(e,t){if(!Array.isArray(t))return!1;let n=t.length;if(n!==e.length)return!1;for(let r=0;r<n;r++)if(t[r]!==e[r])return!1;return!0}var an=[...a].reverse(),on=a.length;function sn(e){return t=>Promise.all(t.map(({animation:t,options:n})=>lt(e,t,n)))}function cn(e){let t=sn(e),n=dn(),r=!0,i=!1,a=t=>(n,r)=>{let i=_(e,r,t===`exit`?e.presenceContext?.custom:void 0);if(i){let{transition:e,transitionEnd:t,...r}=i;n={...n,...r,...t}}return n};function o(n){t=n(e)}function s(o){let{props:s}=e,c=nn(e.parent)||{},l=[],u=new Set,d={},f=1/0;for(let t=0;t<on;t++){let p=an[t],m=n[p],h=s[p]===void 0?c[p]:s[p],g=b(h),v=p===o?m.isActive:null;v===!1&&(f=t);let y=h===c[p]&&h!==s[p]&&g;if(y&&(r||i)&&e.manuallyAnimateOnMount&&(y=!1),m.protectedKeys={...d},!m.isActive&&v===null||!h&&!m.prevProp||x(h)||typeof h==`boolean`)continue;if(p===`exit`&&m.isActive&&v!==!0){m.prevResolvedValues&&(d={...d,...m.prevResolvedValues});continue}let S=ln(m.prevProp,h),C=S||p===o&&m.isActive&&!y&&g||t>f&&g,w=!1,T=Array.isArray(h)?h:[h],E=T.reduce(a(p),{});v===!1&&(E={});let{prevResolvedValues:D={}}=m,O={...D,...E},k=t=>{C=!0,u.has(t)&&(w=!0,u.delete(t)),m.needsAnimating[t]=!0;let n=e.getValue(t);n&&(n.liveStyle=!1)};for(let e in O){let t=E[e],n=D[e];if(d.hasOwnProperty(e))continue;let r=!1;r=De(t)&&De(n)?!rn(t,n)||S:t!==n,r?t==null?u.add(e):k(e):t!==void 0&&u.has(e)?k(e):m.protectedKeys[e]=!0}m.prevProp=h,m.prevResolvedValues=E,m.isActive&&(d={...d,...E}),(r||i)&&e.blockInitialAnimation&&(C=!1);let A=y&&S;C&&(!A||w)&&l.push(...T.map(t=>{let n={type:p};if(typeof t==`string`&&(r||i)&&!A&&e.manuallyAnimateOnMount&&e.parent){let{parent:r}=e,i=_(r,t);if(r.enteringChildren&&i){let{delayChildren:t}=i.transition||{};n.delay=ot(r.enteringChildren,e,t)}}return{animation:t,options:n}}))}if(u.size){let t={};if(typeof s.initial!=`boolean`){let n=_(e,Array.isArray(s.initial)?s.initial[0]:s.initial);n&&n.transition&&(t.transition=n.transition)}u.forEach(n=>{let r=e.getBaseTarget(n),i=e.getValue(n);i&&(i.liveStyle=!0),t[n]=r??null}),l.push({animation:t})}let p=!!l.length;return r&&(s.initial===!1||s.initial===s.animate)&&!e.manuallyAnimateOnMount&&(p=!1),r=!1,i=!1,p?t(l):Promise.resolve()}function c(t,r){if(n[t].isActive===r)return Promise.resolve();e.variantChildren?.forEach(e=>e.animationState?.setActive(t,r)),n[t].isActive=r;let i=s(t);for(let e in n)n[e].protectedKeys={};return i}return{animateChanges:s,setActive:c,setAnimateFunction:o,getState:()=>n,reset:()=>{n=dn(),i=!0}}}function ln(e,t){return typeof t==`string`?t!==e:Array.isArray(t)?!rn(t,e):!1}function un(e=!1){return{isActive:e,protectedKeys:{},needsAnimating:{},prevResolvedValues:{}}}function dn(){return{animate:un(!0),whileInView:un(),whileHover:un(),whileTap:un(),whileDrag:un(),whileFocus:un(),exit:un()}}function fn(e,t){e.min=t.min,e.max=t.max}function pn(e,t){fn(e.x,t.x),fn(e.y,t.y)}function mn(e,t){e.translate=t.translate,e.scale=t.scale,e.originPoint=t.originPoint,e.origin=t.origin}var hn=.9999,gn=1.0001,_n=-.01,vn=.01;function yn(e){return e.max-e.min}function bn(e,t,n){return Math.abs(e-t)<=n}function xn(e,t,n,r=.5){e.origin=r,e.originPoint=B(t.min,t.max,e.origin),e.scale=yn(n)/yn(t),e.translate=B(n.min,n.max,e.origin)-e.originPoint,(e.scale>=hn&&e.scale<=gn||isNaN(e.scale))&&(e.scale=1),(e.translate>=_n&&e.translate<=vn||isNaN(e.translate))&&(e.translate=0)}function Sn(e,t,n,r){xn(e.x,t.x,n.x,r?r.originX:void 0),xn(e.y,t.y,n.y,r?r.originY:void 0)}function Cn(e,t,n,r=0){e.min=(r?B(n.min,n.max,r):n.min)+t.min,e.max=e.min+yn(t)}function wn(e,t,n,r){Cn(e.x,t.x,n.x,r?.x),Cn(e.y,t.y,n.y,r?.y)}function Tn(e,t,n,r=0){let i=r?B(n.min,n.max,r):n.min;e.min=t.min-i,e.max=e.min+yn(t)}function En(e,t,n,r){Tn(e.x,t.x,n.x,r?.x),Tn(e.y,t.y,n.y,r?.y)}function Dn(e,t,n,r,i){return e-=t,e=be(e,1/n,r),i!==void 0&&(e=be(e,1/i,r)),e}function On(e,t=0,n=1,r=.5,i,a=e,o=e){if(je.test(t)&&(t=parseFloat(t),t=B(o.min,o.max,t/100)-o.min),typeof t!=`number`)return;let s=B(a.min,a.max,r);e===a&&(s-=t),e.min=Dn(e.min,t,n,s,i),e.max=Dn(e.max,t,n,s,i)}function kn(e,t,[n,r,i],a,o){On(e,t[n],t[r],t[i],t.scale,a,o)}var An=[`x`,`scaleX`,`originX`],jn=[`y`,`scaleY`,`originY`];function Mn(e,t,n,r){kn(e.x,t,An,n?n.x:void 0,r?r.x:void 0),kn(e.y,t,jn,n?n.y:void 0,r?r.y:void 0)}function Nn(e){return e.translate===0&&e.scale===1}function Pn(e){return Nn(e.x)&&Nn(e.y)}function Fn(e,t){return e.min===t.min&&e.max===t.max}function In(e,t){return Fn(e.x,t.x)&&Fn(e.y,t.y)}function Ln(e,t){return Math.round(e.min)===Math.round(t.min)&&Math.round(e.max)===Math.round(t.max)}function Rn(e,t){return Ln(e.x,t.x)&&Ln(e.y,t.y)}function zn(e){return yn(e.x)/yn(e.y)}function Bn(e,t){return e.translate===t.translate&&e.scale===t.scale&&e.originPoint===t.originPoint}function Vn(e){return[e(`x`),e(`y`)]}function Hn(e,t,n){let r=``,i=e.x.translate/t.x,a=e.y.translate/t.y,o=n?.z||0;if((i||a||o)&&(r=`translate3d(${i}px, ${a}px, ${o}px) `),(t.x!==1||t.y!==1)&&(r+=`scale(${1/t.x}, ${1/t.y}) `),n){let{transformPerspective:e,rotate:t,pathRotation:i,rotateX:a,rotateY:o,skewX:s,skewY:c}=n;e&&(r=`perspective(${e}px) ${r}`),t&&(r+=`rotate(${t}deg) `),i&&(r+=`rotate(${i}deg) `),a&&(r+=`rotateX(${a}deg) `),o&&(r+=`rotateY(${o}deg) `),s&&(r+=`skewX(${s}deg) `),c&&(r+=`skewY(${c}deg) `)}let s=e.x.scale*t.x,c=e.y.scale*t.y;return(s!==1||c!==1)&&(r+=`scale(${s}, ${c})`),r||`none`}var Un=M.length,Wn=e=>typeof e==`string`?parseFloat(e):e,Gn=e=>typeof e==`number`||ae.test(e);function Kn(e,t,n,r,i,a){i?(e.opacity=B(0,n.opacity??1,Jn(r)),e.opacityExit=B(t.opacity??1,0,Yn(r))):a&&(e.opacity=B(t.opacity??1,n.opacity??1,r));for(let i=0;i<Un;i++){let a=M[i],o=qn(t,a),s=qn(n,a);(o!==void 0||s!==void 0)&&(o||=0,s||=0,o===0||s===0||Gn(o)===Gn(s)?(e[a]=Math.max(B(Wn(o),Wn(s),r),0),(je.test(s)||je.test(o))&&(e[a]+=`%`)):e[a]=s)}(t.rotate||n.rotate)&&(e.rotate=B(t.rotate||0,n.rotate||0,r))}function qn(e,t){return e[t]===void 0?e.borderRadius:e[t]}var Jn=Xn(0,.5,pe),Yn=Xn(.5,.95,O);function Xn(e,t,n){return r=>r<e?0:r>t?1:n(re(e,t,r))}function Zn(e,t,n,r={passive:!0}){return e.addEventListener(t,n,r),()=>e.removeEventListener(t,n,r)}var Qn=(e,t)=>e.depth-t.depth,$n=class{constructor(){this.children=[],this.isDirty=!1}add(e){u(this.children,e),this.isDirty=!0}remove(e){C(this.children,e),this.isDirty=!0}forEach(e){this.isDirty&&this.children.sort(Qn),this.isDirty=!1,this.children.forEach(e)}};function er(e,t){let n=ye.now(),r=({timestamp:i})=>{let a=i-n;a>=t&&(Fe(r),e(a-t))};return z.setup(r,!0),()=>Fe(r)}function tr(e){return v(e)?e.get():e}var nr=class{constructor(){this.members=[]}add(e){u(this.members,e);for(let t=this.members.length-1;t>=0;t--){let n=this.members[t];if(n===e||n===this.lead||n===this.prevLead)continue;let r=n.instance;(!r||r.isConnected===!1)&&!n.snapshot&&(C(this.members,n),n.unmount())}e.scheduleRender()}remove(e){if(C(this.members,e),e===this.prevLead&&(this.prevLead=void 0),e===this.lead){let e=this.members[this.members.length-1];e&&this.promote(e)}}relegate(e){for(let t=this.members.indexOf(e)-1;t>=0;t--){let e=this.members[t];if(e.isPresent!==!1&&e.instance?.isConnected!==!1)return this.promote(e),!0}return!1}promote(e,t){let n=this.lead;if(e!==n&&(this.prevLead=n,this.lead=e,e.show(),n)){n.updateSnapshot(),e.scheduleRender();let{layoutDependency:r}=n.options,{layoutDependency:i}=e.options;(r===void 0||r!==i)&&(e.resumeFrom=n,t&&(n.preserveOpacity=!0),n.snapshot&&(e.snapshot=n.snapshot,e.snapshot.latestValues=n.animationValues||n.latestValues),e.root?.isUpdating&&(e.isLayoutDirty=!0)),e.options.crossfade===!1&&n.hide()}}exitAnimationComplete(){this.members.forEach(e=>{e.options.onExitComplete?.(),e.resumingFrom?.options.onExitComplete?.()})}scheduleRender(){this.members.forEach(e=>e.instance&&e.scheduleRender(!1))}removeLeadSnapshot(){this.lead?.snapshot&&(this.lead.snapshot=void 0)}},rr={hasAnimatedSinceResize:!0,hasEverUpdated:!1},ir={nodes:0,calculatedTargetDeltas:0,calculatedProjections:0},ar=[``,`X`,`Y`,`Z`],or=1e3,sr=0;function cr(e,t,n,r){let{latestValues:i}=t;i[e]&&(n[e]=i[e],t.setStaticValue(e,0),r&&(r[e]=0))}function lr(e){if(e.hasCheckedOptimisedAppear=!0,e.root===e)return;let{visualElement:t}=e.options;if(!t)return;let n=j(t);if(window.MotionHasOptimisedAnimation(n,`transform`)){let{layout:t,layoutId:r}=e.options;window.MotionCancelOptimisedAnimation(n,`transform`,z,!(t||r))}let{parent:r}=e;r&&!r.hasCheckedOptimisedAppear&&lr(r)}function ur({attachResizeListener:e,defaultParent:t,measureScroll:n,checkIsScrollRoot:r,resetTransform:a}){return class{constructor(e={},n=t?.()){this.id=sr++,this.animationId=0,this.animationCommitId=0,this.children=new Set,this.options={},this.isTreeAnimating=!1,this.isAnimationBlocked=!1,this.isLayoutDirty=!1,this.isProjectionDirty=!1,this.isSharedProjectionDirty=!1,this.isTransformDirty=!1,this.updateManuallyBlocked=!1,this.updateBlockedByResize=!1,this.isUpdating=!1,this.isSVG=!1,this.needsReset=!1,this.shouldResetTransform=!1,this.hasCheckedOptimisedAppear=!1,this.treeScale={x:1,y:1},this.eventHandlers=new Map,this.hasTreeAnimated=!1,this.layoutVersion=0,this.updateScheduled=!1,this.scheduleUpdate=()=>this.update(),this.projectionUpdateScheduled=!1,this.checkUpdateFailed=()=>{this.isUpdating&&(this.isUpdating=!1,this.clearAllSnapshots())},this.updateProjection=()=>{this.projectionUpdateScheduled=!1,Xt.value&&(ir.nodes=ir.calculatedTargetDeltas=ir.calculatedProjections=0),this.nodes.forEach(pr),this.nodes.forEach(Sr),this.nodes.forEach(Cr),this.nodes.forEach(mr),Xt.addProjectionMetrics&&Xt.addProjectionMetrics(ir)},this.resolvedRelativeTargetAt=0,this.linkedParentVersion=0,this.hasProjected=!1,this.isVisible=!0,this.animationProgress=0,this.sharedNodes=new Map,this.latestValues=e,this.root=n?n.root||n:this,this.path=n?[...n.path,n]:[],this.parent=n,this.depth=n?n.depth+1:0;for(let e=0;e<this.path.length;e++)this.path[e].shouldResetTransform=!0;this.root===this&&(this.nodes=new $n)}addEventListener(e,t){return this.eventHandlers.has(e)||this.eventHandlers.set(e,new Ue),this.eventHandlers.get(e).add(t)}notifyListeners(e,...t){let n=this.eventHandlers.get(e);n&&n.notify(...t)}hasListeners(e){return this.eventHandlers.has(e)}mount(t){if(this.instance)return;this.isSVG=E(t)&&!y(t),this.instance=t;let{layoutId:n,layout:r,visualElement:i}=this.options;if(i&&!i.current&&i.mount(t),this.root.nodes.add(this),this.parent&&this.parent.children.add(this),this.root.hasTreeAnimated&&(r||n)&&(this.isLayoutDirty=!0),e){let n,r=0,i=()=>this.root.updateBlockedByResize=!1;z.read(()=>{r=window.innerWidth}),e(t,()=>{let e=window.innerWidth;e!==r&&(r=e,this.root.updateBlockedByResize=!0,n&&n(),n=er(i,250),rr.hasAnimatedSinceResize&&(rr.hasAnimatedSinceResize=!1,this.nodes.forEach(xr)))})}n&&this.root.registerSharedNode(n,this),this.options.animate!==!1&&i&&(n||r)&&this.addEventListener(`didUpdate`,({delta:e,hasLayoutChanged:t,hasRelativeLayoutChanged:n,layout:r})=>{if(this.isTreeAnimationBlocked()){this.target=void 0,this.relativeTarget=void 0;return}let a=this.options.transition||i.getDefaultTransition()||Ar,{onLayoutAnimationStart:o,onLayoutAnimationComplete:s}=i.getProps(),c=!this.targetLayout||!Rn(this.targetLayout,r),l=!t&&n;if(this.options.layoutRoot||this.resumeFrom||l||t&&(c||!this.currentAnimation)){this.resumeFrom&&(this.resumingFrom=this.resumeFrom,this.resumingFrom.resumingFrom=void 0);let t={...ee(a,`layout`),onPlay:o,onComplete:s};(i.shouldReduceMotion||this.options.layoutRoot)&&(t.delay=0,t.type=!1),this.startAnimation(t),this.setAnimationOrigin(e,l,t.path)}else t||xr(this),this.isLead()&&this.options.onExitComplete&&this.options.onExitComplete();this.targetLayout=r})}unmount(){this.options.layoutId&&this.willUpdate(),this.root.nodes.remove(this);let e=this.getStack();e&&e.remove(this),this.parent&&this.parent.children.delete(this),this.instance=void 0,this.eventHandlers.clear(),Fe(this.updateProjection)}blockUpdate(){this.updateManuallyBlocked=!0}unblockUpdate(){this.updateManuallyBlocked=!1}isUpdateBlocked(){return this.updateManuallyBlocked||this.updateBlockedByResize}isTreeAnimationBlocked(){return this.isAnimationBlocked||this.parent&&this.parent.isTreeAnimationBlocked()||!1}startUpdate(){this.isUpdateBlocked()||(this.isUpdating=!0,this.nodes&&this.nodes.forEach(wr),this.animationId++)}getTransformTemplate(){let{visualElement:e}=this.options;return e&&e.getProps().transformTemplate}willUpdate(e=!0){if(this.root.hasTreeAnimated=!0,this.root.isUpdateBlocked()){this.options.onExitComplete&&this.options.onExitComplete();return}if(window.MotionCancelOptimisedAnimation&&!this.hasCheckedOptimisedAppear&&lr(this),!this.root.isUpdating&&this.root.startUpdate(),this.isLayoutDirty)return;this.isLayoutDirty=!0;for(let e=0;e<this.path.length;e++){let t=this.path[e];t.shouldResetTransform=!0,(typeof t.latestValues.x==`string`||typeof t.latestValues.y==`string`)&&(t.isLayoutDirty=!0),t.updateScroll(`snapshot`),t.options.layoutRoot&&t.willUpdate(!1)}let{layoutId:t,layout:n}=this.options;if(t===void 0&&!n)return;let r=this.getTransformTemplate();this.prevTransformTemplateValue=r?r(this.latestValues,``):void 0,this.updateSnapshot(),e&&this.notifyListeners(`willUpdate`)}update(){if(this.updateScheduled=!1,this.isUpdateBlocked()){let e=this.updateBlockedByResize;this.unblockUpdate(),this.updateBlockedByResize=!1,this.clearAllSnapshots(),e&&this.nodes.forEach(_r),this.nodes.forEach(gr);return}if(this.animationId<=this.animationCommitId){this.nodes.forEach(vr);return}this.animationCommitId=this.animationId,this.isUpdating?(this.isUpdating=!1,this.nodes.forEach(yr),this.nodes.forEach(br),this.nodes.forEach(dr),this.nodes.forEach(fr)):this.nodes.forEach(vr),this.clearAllSnapshots();let e=ye.now();le.delta=f(0,1e3/60,e-le.timestamp),le.timestamp=e,le.isProcessing=!0,Ee.update.process(le),Ee.preRender.process(le),Ee.render.process(le),le.isProcessing=!1}didUpdate(){this.updateScheduled||(this.updateScheduled=!0,We.read(this.scheduleUpdate))}clearAllSnapshots(){this.nodes.forEach(hr),this.sharedNodes.forEach(Tr)}scheduleUpdateProjection(){this.projectionUpdateScheduled||(this.projectionUpdateScheduled=!0,z.preRender(this.updateProjection,!1,!0))}scheduleCheckAfterUnmount(){z.postRender(()=>{this.isLayoutDirty?this.root.didUpdate():this.root.checkUpdateFailed()})}updateSnapshot(){!this.snapshot&&this.instance&&(this.snapshot=this.measure(),this.snapshot&&!yn(this.snapshot.measuredBox.x)&&!yn(this.snapshot.measuredBox.y)&&(this.snapshot=void 0))}updateLayout(){if(!this.instance||(this.updateScroll(),!(this.options.alwaysMeasureLayout&&this.isLead())&&!this.isLayoutDirty))return;if(this.resumeFrom&&!this.resumeFrom.instance)for(let e=0;e<this.path.length;e++)this.path[e].updateScroll();let e=this.layout;this.layout=this.measure(!1),this.layoutVersion++,this.layoutCorrected||=p(),this.isLayoutDirty=!1,this.projectionDelta=void 0,this.notifyListeners(`measure`,this.layout.layoutBox);let{visualElement:t}=this.options;t&&t.notify(`LayoutMeasure`,this.layout.layoutBox,e?e.layoutBox:void 0)}updateScroll(e=`measure`){let t=!!(this.options.layoutScroll&&this.instance);if(this.scroll&&this.scroll.animationId===this.root.animationId&&this.scroll.phase===e&&(t=!1),t&&this.instance){let t=r(this.instance);this.scroll={animationId:this.root.animationId,phase:e,isRoot:t,offset:n(this.instance),wasRoot:this.scroll?this.scroll.isRoot:t}}}resetTransform(){if(!a)return;let e=this.isLayoutDirty||this.shouldResetTransform||this.options.alwaysMeasureLayout,t=this.projectionDelta&&!Pn(this.projectionDelta),n=this.getTransformTemplate(),r=n?n(this.latestValues,``):void 0,i=r!==this.prevTransformTemplateValue;e&&this.instance&&(t||He(this.latestValues)||i)&&(a(this.instance,r),this.shouldResetTransform=!1,this.scheduleRender())}measure(e=!0){let t=this.measurePageBox(),n=this.removeElementScroll(t);return e&&(n=this.removeTransform(n)),Pr(n),{animationId:this.root.animationId,measuredBox:t,layoutBox:n,latestValues:{},source:this.id}}measurePageBox(){let{visualElement:e}=this.options;if(!e)return p();let t=e.measureViewportBox();if(!(this.scroll?.wasRoot||this.path.some(Ir))){let{scroll:e}=this.root;e&&(ue(t.x,e.offset.x),ue(t.y,e.offset.y))}return t}removeElementScroll(e){let t=p();if(pn(t,e),this.scroll?.wasRoot)return t;for(let n=0;n<this.path.length;n++){let r=this.path[n],{scroll:i,options:a}=r;r!==this.root&&i&&a.layoutScroll&&(i.wasRoot&&pn(t,e),ue(t.x,i.offset.x),ue(t.y,i.offset.y))}return t}applyTransform(e,t=!1,n){let r=n||p();pn(r,e);for(let e=0;e<this.path.length;e++){let n=this.path[e];!t&&n.options.layoutScroll&&n.scroll&&n!==n.root&&(ue(r.x,-n.scroll.offset.x),ue(r.y,-n.scroll.offset.y)),He(n.latestValues)&&fe(r,n.latestValues,n.layout?.layoutBox)}return He(this.latestValues)&&fe(r,this.latestValues,this.layout?.layoutBox),r}removeTransform(e){let t=p();pn(t,e);for(let e=0;e<this.path.length;e++){let n=this.path[e];if(!He(n.latestValues))continue;let r;n.instance&&(Ie(n.latestValues)&&n.updateSnapshot(),r=p(),pn(r,n.measurePageBox())),Mn(t,n.latestValues,n.snapshot?.layoutBox,r)}return He(this.latestValues)&&Mn(t,this.latestValues),t}setTargetDelta(e){this.targetDelta=e,this.root.scheduleUpdateProjection(),this.isProjectionDirty=!0}setOptions(e){this.options={...this.options,...e,crossfade:e.crossfade===void 0||e.crossfade}}clearMeasurements(){this.scroll=void 0,this.layout=void 0,this.snapshot=void 0,this.prevTransformTemplateValue=void 0,this.targetDelta=void 0,this.target=void 0,this.isLayoutDirty=!1}forceRelativeParentToResolveTarget(){this.relativeParent&&this.relativeParent.resolvedRelativeTargetAt!==le.timestamp&&this.relativeParent.resolveTargetDelta(!0)}resolveTargetDelta(e=!1){let t=this.getLead();this.isProjectionDirty||=t.isProjectionDirty,this.isTransformDirty||=t.isTransformDirty,this.isSharedProjectionDirty||=t.isSharedProjectionDirty;let n=!!this.resumingFrom||this!==t;if(!(e||n&&this.isSharedProjectionDirty||this.isProjectionDirty||this.parent?.isProjectionDirty||this.attemptToResolveRelativeTarget||this.root.updateBlockedByResize))return;let{layout:r,layoutId:i}=this.options;if(!this.layout||!(r||i))return;this.resolvedRelativeTargetAt=le.timestamp;let a=this.getClosestProjectingParent();a&&this.linkedParentVersion!==a.layoutVersion&&!a.options.layoutRoot&&this.removeRelativeTarget(),!this.targetDelta&&!this.relativeTarget&&(this.options.layoutAnchor!==!1&&a&&a.layout?this.createRelativeTarget(a,this.layout.layoutBox,a.layout.layoutBox):this.removeRelativeTarget()),(this.relativeTarget||this.targetDelta)&&(this.target||(this.target=p(),this.targetWithTransforms=p()),this.relativeTarget&&this.relativeTargetOrigin&&this.relativeParent&&this.relativeParent.target?(this.forceRelativeParentToResolveTarget(),wn(this.target,this.relativeTarget,this.relativeParent.target,this.options.layoutAnchor||void 0)):this.targetDelta?(this.resumingFrom?this.applyTransform(this.layout.layoutBox,!1,this.target):pn(this.target,this.layout.layoutBox),ce(this.target,this.targetDelta)):pn(this.target,this.layout.layoutBox),this.attemptToResolveRelativeTarget&&(this.attemptToResolveRelativeTarget=!1,this.options.layoutAnchor!==!1&&a&&!!a.resumingFrom==!!this.resumingFrom&&!a.options.layoutScroll&&a.target&&this.animationProgress!==1?this.createRelativeTarget(a,this.target,a.target):this.relativeParent=this.relativeTarget=void 0),Xt.value&&ir.calculatedTargetDeltas++)}getClosestProjectingParent(){if(!(!this.parent||Ie(this.parent.latestValues)||te(this.parent.latestValues)))return this.parent.isProjecting()?this.parent:this.parent.getClosestProjectingParent()}isProjecting(){return!!((this.relativeTarget||this.targetDelta||this.options.layoutRoot)&&this.layout)}createRelativeTarget(e,t,n){this.relativeParent=e,this.linkedParentVersion=e.layoutVersion,this.forceRelativeParentToResolveTarget(),this.relativeTarget=p(),this.relativeTargetOrigin=p(),En(this.relativeTargetOrigin,t,n,this.options.layoutAnchor||void 0),pn(this.relativeTarget,this.relativeTargetOrigin)}removeRelativeTarget(){this.relativeParent=this.relativeTarget=void 0}calcProjection(){let e=this.getLead(),t=!!this.resumingFrom||this!==e,n=!0;if((this.isProjectionDirty||this.parent?.isProjectionDirty)&&(n=!1),t&&(this.isSharedProjectionDirty||this.isTransformDirty)&&(n=!1),this.resolvedRelativeTargetAt===le.timestamp&&(n=!1),n)return;let{layout:r,layoutId:i}=this.options;if(this.isTreeAnimating=!!(this.parent&&this.parent.isTreeAnimating||this.currentAnimation||this.pendingAnimation),this.isTreeAnimating||(this.targetDelta=this.relativeTarget=void 0),!this.layout||!(r||i))return;pn(this.layoutCorrected,this.layout.layoutBox);let a=this.treeScale.x,o=this.treeScale.y;Te(this.layoutCorrected,this.treeScale,this.path,t),e.layout&&!e.target&&(this.treeScale.x!==1||this.treeScale.y!==1)&&(e.target=e.layout.layoutBox,e.targetWithTransforms=p());let{target:s}=e;if(!s){this.prevProjectionDelta&&(this.createProjectionDeltas(),this.scheduleRender());return}!this.projectionDelta||!this.prevProjectionDelta?this.createProjectionDeltas():(mn(this.prevProjectionDelta.x,this.projectionDelta.x),mn(this.prevProjectionDelta.y,this.projectionDelta.y)),Sn(this.projectionDelta,this.layoutCorrected,s,this.latestValues),(this.treeScale.x!==a||this.treeScale.y!==o||!Bn(this.projectionDelta.x,this.prevProjectionDelta.x)||!Bn(this.projectionDelta.y,this.prevProjectionDelta.y))&&(this.hasProjected=!0,this.scheduleRender(),this.notifyListeners(`projectionUpdate`,s)),Xt.value&&ir.calculatedProjections++}hide(){this.isVisible=!1}show(){this.isVisible=!0}scheduleRender(e=!0){if(this.options.visualElement?.scheduleRender(),e){let e=this.getStack();e&&e.scheduleRender()}this.resumingFrom&&!this.resumingFrom.instance&&(this.resumingFrom=void 0)}createProjectionDeltas(){this.prevProjectionDelta=g(),this.projectionDelta=g(),this.projectionDeltaWithTransform=g()}setAnimationOrigin(e,t=!1,n){let r=this.snapshot,i=r?r.latestValues:{},a={...this.latestValues},o=g();(!this.relativeParent||!this.relativeParent.options.layoutRoot)&&(this.relativeTarget=this.relativeTargetOrigin=void 0),this.attemptToResolveRelativeTarget=!t;let s=p(),c=(r?r.source:void 0)!==(this.layout?this.layout.source:void 0),l=this.getStack(),u=!l||l.members.length<=1,d=!(!c||u||this.options.crossfade!==!0||this.path.some(kr));this.animationProgress=0;let f,m=n?.interpolateProjection(e);this.mixTargetDelta=t=>{let n=t/1e3,r=m?.(n);r?(o.x.translate=r.x,o.x.scale=B(e.x.scale,1,n),o.x.origin=e.x.origin,o.x.originPoint=e.x.originPoint,o.y.translate=r.y,o.y.scale=B(e.y.scale,1,n),o.y.origin=e.y.origin,o.y.originPoint=e.y.originPoint):(Er(o.x,e.x,n),Er(o.y,e.y,n)),this.setTargetDelta(o),this.relativeTarget&&this.relativeTargetOrigin&&this.layout&&this.relativeParent&&this.relativeParent.layout&&(En(s,this.layout.layoutBox,this.relativeParent.layout.layoutBox,this.options.layoutAnchor||void 0),Or(this.relativeTarget,this.relativeTargetOrigin,s,n),f&&In(this.relativeTarget,f)&&(this.isProjectionDirty=!1),f||=p(),pn(f,this.relativeTarget)),c&&(this.animationValues=a,Kn(a,i,this.latestValues,n,d,u)),r&&r.rotate!==void 0&&(this.animationValues||=a,this.animationValues.pathRotation=r.rotate),this.root.scheduleUpdateProjection(),this.scheduleRender(),this.animationProgress=n},this.mixTargetDelta(this.options.layoutRoot?1e3:0)}startAnimation(e){this.notifyListeners(`animationStart`),this.currentAnimation?.stop(),this.resumingFrom?.currentAnimation?.stop(),this.pendingAnimation&&=(Fe(this.pendingAnimation),void 0),this.pendingAnimation=z.update(()=>{rr.hasAnimatedSinceResize=!0,this.motionValue||=i(0),this.motionValue.jump(0,!1),this.currentAnimation=Me(this.motionValue,[0,1e3],{...e,velocity:0,isSync:!0,onUpdate:t=>{this.mixTargetDelta(t),e.onUpdate&&e.onUpdate(t)},onComplete:()=>{e.onComplete&&e.onComplete(),this.completeAnimation()}}),this.resumingFrom&&(this.resumingFrom.currentAnimation=this.currentAnimation),this.pendingAnimation=void 0})}completeAnimation(){this.resumingFrom&&(this.resumingFrom.currentAnimation=void 0,this.resumingFrom.preserveOpacity=void 0);let e=this.getStack();e&&e.exitAnimationComplete(),this.resumingFrom=this.currentAnimation=this.animationValues=void 0,this.notifyListeners(`animationComplete`)}finishAnimation(){this.currentAnimation&&(this.mixTargetDelta&&this.mixTargetDelta(or),this.currentAnimation.stop()),this.completeAnimation()}applyTransformsToTarget(){let e=this.getLead(),{targetWithTransforms:t,target:n,layout:r,latestValues:i}=e;if(t&&n&&r){if(this!==e&&this.layout&&r&&Fr(this.options.animationType,this.layout.layoutBox,r.layoutBox)){n=this.target||p();let t=yn(this.layout.layoutBox.x);n.x.min=e.target.x.min,n.x.max=n.x.min+t;let r=yn(this.layout.layoutBox.y);n.y.min=e.target.y.min,n.y.max=n.y.min+r}pn(t,n),fe(t,i),Sn(this.projectionDeltaWithTransform,this.layoutCorrected,t,i)}}registerSharedNode(e,t){this.sharedNodes.has(e)||this.sharedNodes.set(e,new nr),this.sharedNodes.get(e).add(t);let n=t.options.initialPromotionConfig;t.promote({transition:n?n.transition:void 0,preserveFollowOpacity:n&&n.shouldPreserveFollowOpacity?n.shouldPreserveFollowOpacity(t):void 0})}isLead(){let e=this.getStack();return!e||e.lead===this}getLead(){let{layoutId:e}=this.options;return e&&this.getStack()?.lead||this}getPrevLead(){let{layoutId:e}=this.options;return e?this.getStack()?.prevLead:void 0}getStack(){let{layoutId:e}=this.options;if(e)return this.root.sharedNodes.get(e)}promote({needsReset:e,transition:t,preserveFollowOpacity:n}={}){let r=this.getStack();r&&r.promote(this,n),e&&(this.projectionDelta=void 0,this.needsReset=!0),t&&this.setOptions({transition:t})}relegate(){let e=this.getStack();return e?e.relegate(this):!1}resetSkewAndRotation(){let{visualElement:e}=this.options;if(!e)return;let t=!1,{latestValues:n}=e;if((n.z||n.rotate||n.rotateX||n.rotateY||n.rotateZ||n.skewX||n.skewY)&&(t=!0),!t)return;let r={};n.z&&cr(`z`,e,r,this.animationValues);for(let t=0;t<ar.length;t++)cr(`rotate${ar[t]}`,e,r,this.animationValues),cr(`skew${ar[t]}`,e,r,this.animationValues);e.render();for(let t in r)e.setStaticValue(t,r[t]),this.animationValues&&(this.animationValues[t]=r[t]);e.scheduleRender()}applyProjectionStyles(e,t){if(!this.instance||this.isSVG)return;if(!this.isVisible){e.visibility=`hidden`;return}let n=this.getTransformTemplate();if(this.needsReset){this.needsReset=!1,e.visibility=``,e.opacity=``,e.pointerEvents=tr(t?.pointerEvents)||``,e.transform=n?n(this.latestValues,``):`none`;return}let r=this.getLead();if(!this.projectionDelta||!this.layout||!r.target){this.options.layoutId&&(e.opacity=this.latestValues.opacity===void 0?1:this.latestValues.opacity,e.pointerEvents=tr(t?.pointerEvents)||``),this.hasProjected&&!He(this.latestValues)&&(e.transform=n?n({},``):`none`,this.hasProjected=!1);return}e.visibility=``;let i=r.animationValues||r.latestValues;this.applyTransformsToTarget();let a=Hn(this.projectionDeltaWithTransform,this.treeScale,i);n&&(a=n(i,a)),e.transform=a;let{x:o,y:s}=this.projectionDelta;e.transformOrigin=`${o.origin*100}% ${s.origin*100}% 0`,e.opacity=r.animationValues?r===this?i.opacity??this.latestValues.opacity??1:this.preserveOpacity?this.latestValues.opacity:i.opacityExit:r===this?i.opacity===void 0?``:i.opacity:i.opacityExit===void 0?0:i.opacityExit;for(let t in ve){if(i[t]===void 0)continue;let{correct:n,applyTo:o,isCSSVariable:s}=ve[t],c=a===`none`?i[t]:n(i[t],r);if(o){let t=o.length;for(let n=0;n<t;n++)e[o[n]]=c}else s?this.options.visualElement.renderState.vars[t]=c:e[t]=c}this.options.layoutId&&(e.pointerEvents=r===this?tr(t?.pointerEvents)||``:`none`)}clearSnapshot(){this.resumeFrom=this.snapshot=void 0}resetTree(){this.root.nodes.forEach(e=>e.currentAnimation?.stop()),this.root.nodes.forEach(gr),this.root.sharedNodes.clear()}}}function dr(e){e.updateLayout()}function fr(e){let t=e.resumeFrom?.snapshot||e.snapshot;if(e.isLead()&&e.layout&&t&&e.hasListeners(`didUpdate`)){let{layoutBox:n,measuredBox:r}=e.layout,{animationType:i}=e.options,a=t.source!==e.layout.source;if(i===`size`)Vn(e=>{let r=a?t.measuredBox[e]:t.layoutBox[e],i=yn(r);r.min=n[e].min,r.max=r.min+i});else if(i===`x`||i===`y`){let e=i===`x`?`y`:`x`;fn(a?t.measuredBox[e]:t.layoutBox[e],n[e])}else Fr(i,t.layoutBox,n)&&Vn(r=>{let i=a?t.measuredBox[r]:t.layoutBox[r],o=yn(n[r]);i.max=i.min+o,e.relativeTarget&&!e.currentAnimation&&(e.isProjectionDirty=!0,e.relativeTarget[r].max=e.relativeTarget[r].min+o)});let o=g();Sn(o,n,t.layoutBox);let s=g();a?Sn(s,e.applyTransform(r,!0),t.measuredBox):Sn(s,n,t.layoutBox);let c=!Pn(o),l=!1;if(!e.resumeFrom){let r=e.getClosestProjectingParent();if(r&&!r.resumeFrom){let{snapshot:i,layout:a}=r;if(i&&a){let o=e.options.layoutAnchor||void 0,s=p();En(s,t.layoutBox,i.layoutBox,o);let c=p();En(c,n,a.layoutBox,o),Rn(s,c)||(l=!0),r.options.layoutRoot&&(e.relativeTarget=c,e.relativeTargetOrigin=s,e.relativeParent=r)}}}e.notifyListeners(`didUpdate`,{layout:n,snapshot:t,delta:s,layoutDelta:o,hasLayoutChanged:c,hasRelativeLayoutChanged:l})}else if(e.isLead()){let{onExitComplete:t}=e.options;t&&t()}e.options.transition=void 0}function pr(e){Xt.value&&ir.nodes++,e.parent&&(e.isProjecting()||(e.isProjectionDirty=e.parent.isProjectionDirty),e.isSharedProjectionDirty||=!!(e.isProjectionDirty||e.parent.isProjectionDirty||e.parent.isSharedProjectionDirty),e.isTransformDirty||=e.parent.isTransformDirty)}function mr(e){e.isProjectionDirty=e.isSharedProjectionDirty=e.isTransformDirty=!1}function hr(e){e.clearSnapshot()}function gr(e){e.clearMeasurements()}function _r(e){e.isLayoutDirty=!0,e.updateLayout()}function vr(e){e.isLayoutDirty=!1}function yr(e){e.isAnimationBlocked&&e.layout&&!e.isLayoutDirty&&(e.snapshot=e.layout,e.isLayoutDirty=!0)}function br(e){let{visualElement:t}=e.options;t&&t.getProps().onBeforeLayoutMeasure&&t.notify(`BeforeLayoutMeasure`),e.resetTransform()}function xr(e){e.finishAnimation(),e.targetDelta=e.relativeTarget=e.target=void 0,e.isProjectionDirty=!0}function Sr(e){e.resolveTargetDelta()}function Cr(e){e.calcProjection()}function wr(e){e.resetSkewAndRotation()}function Tr(e){e.removeLeadSnapshot()}function Er(e,t,n){e.translate=B(t.translate,0,n),e.scale=B(t.scale,1,n),e.origin=t.origin,e.originPoint=t.originPoint}function Dr(e,t,n,r){e.min=B(t.min,n.min,r),e.max=B(t.max,n.max,r)}function Or(e,t,n,r){Dr(e.x,t.x,n.x,r),Dr(e.y,t.y,n.y,r)}function kr(e){return e.animationValues&&e.animationValues.opacityExit!==void 0}var Ar={duration:.45,ease:[.4,0,.1,1]},jr=e=>typeof navigator<`u`&&navigator.userAgent&&navigator.userAgent.toLowerCase().includes(e),Mr=jr(`applewebkit/`)&&!jr(`chrome/`)?Math.round:O;function Nr(e){e.min=Mr(e.min),e.max=Mr(e.max)}function Pr(e){Nr(e.x),Nr(e.y)}function Fr(e,t,n){return e===`position`||e===`preserve-aspect`&&!bn(zn(t),zn(n),.2)}function Ir(e){return e!==e.root&&e.scroll?.wasRoot}var Lr=ur({attachResizeListener:(e,t)=>Zn(e,`resize`,t),measureScroll:()=>({x:document.documentElement.scrollLeft||document.body?.scrollLeft||0,y:document.documentElement.scrollTop||document.body?.scrollTop||0}),checkIsScrollRoot:()=>!0}),Rr={current:void 0},zr=ur({measureScroll:e=>({x:e.scrollLeft,y:e.scrollTop}),defaultParent:()=>{if(!Rr.current){let e=new Lr({});e.mount(window),e.setOptions({layoutScroll:!0}),Rr.current=e}return Rr.current},resetTransform:(e,t)=>{e.style.transform=t===void 0?`none`:t},checkIsScrollRoot:e=>window.getComputedStyle(e).position===`fixed`}),Br=(0,V.createContext)({transformPagePoint:e=>e,isStatic:!1,reducedMotion:`never`});function Vr(e,t){if(typeof e==`function`)return e(t);e!=null&&(e.current=t)}function Hr(...e){return t=>{let n=!1,r=e.map(e=>{let r=Vr(e,t);return!n&&typeof r==`function`&&(n=!0),r});if(n)return()=>{for(let t=0;t<r.length;t++){let n=r[t];typeof n==`function`?n():Vr(e[t],null)}}}}function Ur(...e){return V.useCallback(Hr(...e),e)}var H=r(),Wr=class extends V.Component{getSnapshotBeforeUpdate(e){let t=this.props.childRef.current;if(gt(t)&&e.isPresent&&!this.props.isPresent&&this.props.pop!==!1){let e=t.offsetParent,n=gt(e)&&e.offsetWidth||0,r=gt(e)&&e.offsetHeight||0,i=getComputedStyle(t),a=this.props.sizeRef.current;a.height=parseFloat(i.height),a.width=parseFloat(i.width),a.top=t.offsetTop,a.left=t.offsetLeft,a.right=n-a.width-a.left,a.bottom=r-a.height-a.top,a.direction=i.direction}return null}componentDidUpdate(){}render(){return this.props.children}};function Gr({children:e,isPresent:t,anchorX:n,anchorY:r,root:i,pop:a}){let o=(0,V.useId)(),s=(0,V.useRef)(null),c=(0,V.useRef)({width:0,height:0,top:0,left:0,right:0,bottom:0,direction:`ltr`}),{nonce:l}=(0,V.useContext)(Br),u=Ur(s,a===!1?void 0:e.props?.ref??e?.ref);return(0,V.useInsertionEffect)(()=>{let{width:e,height:u,top:d,left:f,right:p,bottom:m,direction:h}=c.current;if(t||a===!1||!s.current||!e||!u)return;let g=h===`rtl`,_=n===`left`?g?`right: ${p}`:`left: ${f}`:g?`left: ${f}`:`right: ${p}`,v=r===`bottom`?`bottom: ${m}`:`top: ${d}`;s.current.dataset.motionPopId=o;let y=document.createElement(`style`);l&&(y.nonce=l);let b=i??document.head;return b.appendChild(y),y.sheet&&y.sheet.insertRule(`
          [data-motion-pop-id="${o}"] {
            position: absolute !important;
            width: ${e}px !important;
            height: ${u}px !important;
            ${_}px !important;
            ${v}px !important;
          }
        `),()=>{s.current?.removeAttribute(`data-motion-pop-id`),b.contains(y)&&b.removeChild(y)}},[t]),(0,H.jsx)(Wr,{isPresent:t,childRef:s,sizeRef:c,pop:a,children:a===!1?e:V.cloneElement(e,{ref:u})})}var Kr=({children:e,initial:t,isPresent:n,onExitComplete:r,custom:i,presenceAffectsLayout:a,mode:o,anchorX:s,anchorY:c,root:l})=>{let u=Qe(qr),d=(0,V.useId)(),f=(0,V.useRef)(n),p=(0,V.useRef)(r);$e(()=>{f.current=n,p.current=r});let m=!0,h=(0,V.useMemo)(()=>(m=!1,{id:d,initial:t,isPresent:n,custom:i,onExitComplete:e=>{u.set(e,!0);for(let e of u.values())if(!e)return;r&&r()},register:e=>(u.set(e,!1),()=>{u.delete(e),!f.current&&!u.size&&p.current?.()})}),[n,u,r]);return a&&m&&(h={...h}),(0,V.useMemo)(()=>{u.forEach((e,t)=>u.set(t,!1))},[n]),V.useEffect(()=>{!n&&!u.size&&r&&r()},[n]),e=(0,H.jsx)(Gr,{pop:o===`popLayout`,isPresent:n,anchorX:s,anchorY:c,root:l,children:e}),(0,H.jsx)(et.Provider,{value:h,children:e})};function qr(){return new Map}function Jr(e=!0){let t=(0,V.useContext)(et);if(t===null)return[!0,null];let{isPresent:n,onExitComplete:r,register:i}=t,a=(0,V.useId)();(0,V.useEffect)(()=>{if(e)return i(a)},[e]);let o=(0,V.useCallback)(()=>e&&r&&r(a),[a,r,e]);return!n&&r?[!1,o]:[!0]}var Yr=e=>e.key||``;function Xr(e){let t=[];return V.Children.forEach(e,e=>{(0,V.isValidElement)(e)&&t.push(e)}),t}var Zr=({children:e,custom:t,initial:n=!0,onExitComplete:r,presenceAffectsLayout:i=!0,mode:a=`sync`,propagate:o=!1,anchorX:s=`left`,anchorY:c=`top`,root:l})=>{let[u,d]=Jr(o),f=(0,V.useMemo)(()=>Xr(e),[e]),p=o&&!u?[]:f.map(Yr),m=(0,V.useRef)(!0),h=(0,V.useRef)(f),g=Qe(()=>new Map),_=(0,V.useRef)(new Set),[v,y]=(0,V.useState)(f),[b,x]=(0,V.useState)(f);$e(()=>{o&&!u&&!b.length&&d?.()},[u,o,b.length,d]),$e(()=>{m.current=!1,h.current=f;for(let e=0;e<b.length;e++){let t=Yr(b[e]);p.includes(t)?(g.delete(t),_.current.delete(t)):g.get(t)!==!0&&g.set(t,!1)}},[b,p.length,p.join(`-`)]);let S=[];if(f!==v){let e=[...f],t=0;for(let n of b){let r=p.indexOf(Yr(n));r===-1?(e.splice(t++,0,n),S.push(n)):t=r+S.length+1}return a===`wait`&&S.length&&(e=S),x(Xr(e)),y(f),null}let{forceRender:C}=(0,V.useContext)(Ze);return(0,H.jsx)(H.Fragment,{children:b.map(e=>{let v=Yr(e),y=o&&!u?!1:f===b||p.includes(v);return(0,H.jsx)(Kr,{isPresent:y,initial:!m.current||n?void 0:!1,custom:t,presenceAffectsLayout:i,mode:a,root:l,onExitComplete:y?void 0:()=>{if(_.current.has(v))return;if(g.has(v))_.current.add(v),g.set(v,!0);else return;let e=!0;g.forEach(t=>{t||(e=!1)}),e&&(C?.(),x(h.current),o&&d?.(),r&&r())},anchorX:s,anchorY:c,children:e},v)})})},Qr=(0,V.createContext)({strict:!1}),$r={animation:[`animate`,`variants`,`whileHover`,`whileTap`,`exit`,`whileInView`,`whileFocus`,`whileDrag`],exit:[`exit`],drag:[`drag`,`dragControls`],focus:[`whileFocus`],hover:[`whileHover`,`onHoverStart`,`onHoverEnd`],tap:[`whileTap`,`onTap`,`onTapStart`,`onTapCancel`],pan:[`onPan`,`onPanStart`,`onPanSessionStart`,`onPanEnd`],inView:[`whileInView`,`onViewportEnter`,`onViewportLeave`],layout:[`layout`,`layoutId`]},ei=!1;function ti(){if(ei)return;let e={};for(let t in $r)e[t]={isEnabled:e=>$r[t].some(t=>!!e[t])};Re(e),ei=!0}function ni(){return ti(),s()}function ri(e){let t=ni();for(let n in e)t[n]={...t[n],...e[n]};Re(t)}var ii=(0,V.createContext)({});function ai(e,t){if(S(e)){let{initial:t,animate:n}=e;return{initial:t===!1||b(t)?t:void 0,animate:b(n)?n:void 0}}return e.inherit===!1?{}:t}function oi(e){let{initial:t,animate:n}=ai(e,(0,V.useContext)(ii));return(0,V.useMemo)(()=>({initial:t,animate:n}),[si(t),si(n)])}function si(e){return Array.isArray(e)?e.join(` `):e}var ci=()=>({style:{},transform:{},transformOrigin:{},vars:{}});function li(e,t,n){for(let r in t)!v(t[r])&&!ie(r,n)&&(e[r]=t[r])}function ui({transformTemplate:e},t){return(0,V.useMemo)(()=>{let n=ci();return Pe(n,t,e),Object.assign({},n.vars,n.style)},[t])}function di(e,t){let n=e.style||{},r={};return li(r,n,e),Object.assign(r,ui(e,t)),r}function fi(e,t){let n={},r=di(e,t);return e.drag&&e.dragListener!==!1&&(n.draggable=!1,r.userSelect=r.WebkitUserSelect=r.WebkitTouchCallout=`none`,r.touchAction=e.drag===!0?`none`:`pan-${e.drag===`x`?`y`:`x`}`),e.tabIndex===void 0&&(e.onTap||e.onTapStart||e.whileTap)&&(n.tabIndex=0),n.style=r,n}var pi=()=>({...ci(),attrs:{}});function mi(e,t,n,r){let i=(0,V.useMemo)(()=>{let n=pi();return ne(n,t,me(r),e.transformTemplate,e.style),{...n.attrs,style:{...n.style}}},[t]);if(e.style){let t={};li(t,e.style,e),i.style={...t,...i.style}}return i}var hi=new Set(`animate.exit.variants.initial.style.values.variants.transition.transformTemplate.custom.inherit.onBeforeLayoutMeasure.onAnimationStart.onAnimationComplete.onUpdate.onDragStart.onDrag.onDragEnd.onMeasureDragConstraints.onDirectionLock.onDragTransitionEnd._dragX._dragY.onHoverStart.onHoverEnd.onViewportEnter.onViewportLeave.globalTapTarget.propagate.ignoreStrict.viewport`.split(`.`));function gi(e){return e.startsWith(`while`)||e.startsWith(`drag`)&&e!==`draggable`||e.startsWith(`layout`)||e.startsWith(`onTap`)||e.startsWith(`onPan`)||e.startsWith(`onLayout`)||hi.has(e)}function _i(e,t){return e.startsWith(`on`)?!gi(e):t?.(e)??!gi(e)}function vi(e,t,n,r){let i={};for(let a in e)(a!==`values`||typeof e.values!=`object`)&&(v(e[a])||(_i(a,r)||n===!0&&gi(a)||!t&&!gi(a)||e.draggable&&a.startsWith(`onDrag`))&&(i[a]=e[a]));return i}var yi=[`animate`,`circle`,`defs`,`desc`,`ellipse`,`g`,`image`,`line`,`filter`,`marker`,`mask`,`metadata`,`path`,`pattern`,`polygon`,`polyline`,`rect`,`stop`,`switch`,`symbol`,`svg`,`text`,`tspan`,`use`,`view`];function bi(e){return typeof e!=`string`||e.includes(`-`)?!1:!!(yi.indexOf(e)>-1||/[A-Z]/u.test(e))}function xi(e,t,n,{latestValues:r},i,a=!1,o,s){let c=(o??bi(e)?mi:fi)(t,r,i,e),l=vi(t,typeof e==`string`,a,s),u=e===V.Fragment?{}:{...l,...c,ref:n},{children:d}=t,f=(0,V.useMemo)(()=>v(d)?d.get():d,[d]);return(0,V.createElement)(e,{...u,children:f})}function Si({scrapeMotionValuesFromProps:e,createRenderState:t},n,r,i){return{latestValues:Ci(n,r,i,e),renderState:t()}}function Ci(e,t,n,r){let i={},a=r(e,{});for(let e in a)i[e]=tr(a[e]);let{initial:o,animate:s}=e,c=S(e),l=_e(e);t&&l&&!c&&e.inherit!==!1&&(o===void 0&&(o=t.initial),s===void 0&&(s=t.animate));let u=n?n.initial===!1:!1;u||=o===!1;let d=u?s:o;if(d&&typeof d!=`boolean`&&!x(d)){let t=Array.isArray(d)?d:[d];for(let n=0;n<t.length;n++){let r=F(e,t[n]);if(r){let{transitionEnd:e,transition:t,...n}=r;for(let e in n){let t=n[e];if(Array.isArray(t)){let e=u?t.length-1:0;t=t[e]}t!==null&&(i[e]=t)}for(let t in e)i[t]=e[t]}}}return i}var wi=e=>(t,n)=>{let r=(0,V.useContext)(ii),i=(0,V.useContext)(et),a=()=>Si(e,t,r,i);return n?a():Qe(a)},Ti=wi({scrapeMotionValuesFromProps:Ae,createRenderState:ci}),Ei=wi({scrapeMotionValuesFromProps:Oe,createRenderState:pi}),Di=Symbol.for(`motionComponentSymbol`);function Oi(e,t,n){let r=(0,V.useRef)(n);(0,V.useInsertionEffect)(()=>{r.current=n});let i=(0,V.useRef)(null);return(0,V.useCallback)(n=>{n&&e.onMount?.(n),t&&(n?t.mount(n):t.unmount());let a=r.current;if(typeof a==`function`){if(n){let e=a(n);typeof e==`function`&&(i.current=e)}else i.current?(i.current(),i.current=null):a(n)}else a&&(a.current=n)},[t])}var ki=(0,V.createContext)({});function U(e){return e&&typeof e==`object`&&Object.prototype.hasOwnProperty.call(e,`current`)}function W(e,t,n,r,i,a){let{visualElement:o}=(0,V.useContext)(ii),s=(0,V.useContext)(Qr),c=(0,V.useContext)(et),l=(0,V.useContext)(Br),u=l.reducedMotion,d=l.skipAnimations,f=(0,V.useRef)(null),p=(0,V.useRef)(!1);r||=s.renderer,!f.current&&r&&(f.current=r(e,{visualState:t,parent:o,props:n,presenceContext:c,blockInitialAnimation:c?c.initial===!1:!1,reducedMotionConfig:u,skipAnimations:d,isSVG:a}),p.current&&f.current&&(f.current.manuallyAnimateOnMount=!0));let m=f.current,h=(0,V.useContext)(ki);m&&!m.projection&&i&&(m.type===`html`||m.type===`svg`)&&Ai(f.current,n,i,h);let g=(0,V.useRef)(!1);(0,V.useInsertionEffect)(()=>{m&&g.current&&m.update(n,c)});let _=n[N],v=(0,V.useRef)(!!_&&typeof window<`u`&&!window.MotionHandoffIsComplete?.(_)&&window.MotionHasOptimisedAnimation?.(_));return $e(()=>{p.current=!0,m&&(g.current=!0,window.MotionIsMounted=!0,m.updateFeatures(),m.scheduleRenderMicrotask(),v.current&&m.animationState&&m.animationState.animateChanges())}),(0,V.useEffect)(()=>{m&&(!v.current&&m.animationState&&m.animationState.animateChanges(),v.current&&=(queueMicrotask(()=>{window.MotionHandoffMarkAsComplete?.(_)}),!1),m.enteringChildren=void 0)}),m}function Ai(e,t,n,r){let{layoutId:i,layout:a,drag:o,dragConstraints:s,layoutScroll:c,layoutRoot:l,layoutAnchor:u,layoutCrossfade:d}=t;e.projection=new n(e.latestValues,t[`data-framer-portal-id`]?void 0:ji(e.parent)),e.projection.setOptions({layoutId:i,layout:a,alwaysMeasureLayout:!!o||s&&U(s),visualElement:e,animationType:typeof a==`string`?a:`both`,initialPromotionConfig:r,crossfade:d,layoutScroll:c,layoutRoot:l,layoutAnchor:u})}function ji(e){if(e)return e.options.allowProjection===!1?ji(e.parent):e.projection}function Mi(e,{forwardMotionProps:t=!1,type:n}={},r,i){r&&ri(r);let a=n?n===`svg`:bi(e),o=a?Ei:Ti;function s(n,s){let c,l={...(0,V.useContext)(Br),...n,layoutId:Ni(n)},{isStatic:u,isValidProp:d}=l,f=oi(n),p=o(n,u);if(!u&&typeof window<`u`){Pi(l,r);let t=Fi(l);c=t.MeasureLayout,f.visualElement=W(e,p,l,i,t.ProjectionNode,a)}return(0,H.jsxs)(ii.Provider,{value:f,children:[c&&f.visualElement?(0,H.jsx)(c,{visualElement:f.visualElement,...l}):null,xi(e,n,Oi(p,f.visualElement,s),p,u,t,a,d)]})}s.displayName=`motion.${typeof e==`string`?e:`create(${e.displayName??e.name??``})`}`;let c=(0,V.forwardRef)(s);return c[Di]=e,c}function Ni({layoutId:e}){let t=(0,V.useContext)(Ze).id;return t&&e!==void 0?t+`-`+e:e}function Pi(e,t){(0,V.useContext)(Qr).strict}function Fi(e){let{drag:t,layout:n}=ni();if(!t&&!n)return{};let r={...t,...n};return{MeasureLayout:t?.isEnabled(e)||n?.isEnabled(e)?r.MeasureLayout:void 0,ProjectionNode:r.ProjectionNode}}function Ii(e,t){if(typeof Proxy>`u`)return Mi;let n=new Map,r=(n,r)=>Mi(n,r,e,t);return new Proxy((e,t)=>r(e,t),{get:(i,a)=>a===`create`?r:(n.has(a)||n.set(a,Mi(a,void 0,e,t)),n.get(a))})}var Li=(e,t)=>t.isSVG??bi(e)?new Se(t):new we(t,{allowProjection:e!==V.Fragment}),Ri=class extends Qt{constructor(e){super(e),e.animationState||=cn(e)}updateAnimationControlsSubscription(){let{animate:e}=this.node.getProps();x(e)&&(this.unmountControls=e.subscribe(this.node))}mount(){this.updateAnimationControlsSubscription()}update(){let{animate:e}=this.node.getProps(),{animate:t}=this.node.prevProps||{};e!==t&&this.updateAnimationControlsSubscription()}unmount(){this.node.animationState.reset(),this.unmountControls?.()}},zi=0,Bi={animation:{Feature:Ri},exit:{Feature:class extends Qt{constructor(){super(...arguments),this.id=zi++,this.isExitComplete=!1}update(){if(!this.node.presenceContext)return;let{isPresent:e,onExitComplete:t}=this.node.presenceContext,{isPresent:n}=this.node.prevPresenceContext||{};if(!this.node.animationState||e===n)return;if(e&&n===!1){if(this.isExitComplete){let{initial:e,custom:t}=this.node.getProps();if(typeof e==`string`||typeof e==`object`&&e&&!Array.isArray(e)){let n=_(this.node,e,t);if(n){let{transition:e,transitionEnd:t,...r}=n;for(let e in r)this.node.getValue(e)?.jump(r[e])}}this.node.animationState.reset(),this.node.animationState.animateChanges()}else this.node.animationState.setActive(`exit`,!1);this.isExitComplete=!1;return}let r=this.node.animationState.setActive(`exit`,!e);t&&!e&&r.then(()=>{this.isExitComplete=!0,t(this.id)})}mount(){let{register:e,onExitComplete:t}=this.node.presenceContext||{};t&&t(this.id),e&&(this.unmount=e(this.id))}unmount(){}}}};function Vi(e){return{point:{x:e.pageX,y:e.pageY}}}var Hi=e=>t=>wt(t)&&e(t,Vi(t));function Ui(e,t,n,r){return Zn(e,t,Hi(n),r)}var Wi=({current:e})=>e?e.ownerDocument.defaultView:null,Gi=(e,t)=>Math.abs(e-t);function Ki(e,t){let n=Gi(e.x,t.x),r=Gi(e.y,t.y);return Math.sqrt(n**2+r**2)}var qi=new Set([`auto`,`scroll`]),Ji=class{constructor(e,t,{transformPagePoint:n,contextWindow:r=window,dragSnapToOrigin:i=!1,distanceThreshold:a=3,element:o}={}){if(this.startEvent=null,this.lastMoveEvent=null,this.lastMoveEventInfo=null,this.lastRawMoveEventInfo=null,this.handlers={},this.contextWindow=window,this.scrollPositions=new Map,this.removeScrollListeners=null,this.onElementScroll=e=>{this.handleScroll(e.target)},this.onWindowScroll=()=>{this.handleScroll(window)},this.updatePoint=()=>{if(!(this.lastMoveEvent&&this.lastMoveEventInfo))return;this.lastRawMoveEventInfo&&(this.lastMoveEventInfo=Yi(this.lastRawMoveEventInfo,this.transformPagePoint));let e=Zi(this.lastMoveEventInfo,this.history),t=this.startEvent!==null,n=Ki(e.offset,{x:0,y:0})>=this.distanceThreshold;if(!t&&!n)return;let{point:r}=e,{timestamp:i}=le;this.history.push({...r,timestamp:i});let{onStart:a,onMove:o}=this.handlers;t||(a&&a(this.lastMoveEvent,e),this.startEvent=this.lastMoveEvent),o&&o(this.lastMoveEvent,e)},this.handlePointerMove=(e,t)=>{this.lastMoveEvent=e,this.lastRawMoveEventInfo=t,this.lastMoveEventInfo=Yi(t,this.transformPagePoint),z.update(this.updatePoint,!0)},this.handlePointerUp=(e,t)=>{this.end();let{onEnd:n,onSessionEnd:r,resumeAnimation:i}=this.handlers;if((this.dragSnapToOrigin||!this.startEvent)&&i&&i(),!(this.lastMoveEvent&&this.lastMoveEventInfo))return;let a=Zi(e.type===`pointercancel`?this.lastMoveEventInfo:Yi(t,this.transformPagePoint),this.history);this.startEvent&&n&&n(e,a),r&&r(e,a)},!wt(e))return;this.dragSnapToOrigin=i,this.handlers=t,this.transformPagePoint=n,this.distanceThreshold=a,this.contextWindow=r||window;let s=Yi(Vi(e),this.transformPagePoint),{point:c}=s,{timestamp:l}=le;this.history=[{...c,timestamp:l}];let{onSessionStart:u}=t;u&&u(e,Zi(s,this.history));let d={passive:!0,capture:!0};this.removeListeners=Ve(Ui(this.contextWindow,`pointermove`,this.handlePointerMove,d),Ui(this.contextWindow,`pointerup`,this.handlePointerUp,d),Ui(this.contextWindow,`pointercancel`,this.handlePointerUp,d)),o&&this.startScrollTracking(o)}startScrollTracking(e){let t=e.parentElement;for(;t;){let e=getComputedStyle(t);(qi.has(e.overflowX)||qi.has(e.overflowY))&&this.scrollPositions.set(t,{x:t.scrollLeft,y:t.scrollTop}),t=t.parentElement}this.scrollPositions.set(window,{x:window.scrollX,y:window.scrollY}),window.addEventListener(`scroll`,this.onElementScroll,{capture:!0}),window.addEventListener(`scroll`,this.onWindowScroll),this.removeScrollListeners=()=>{window.removeEventListener(`scroll`,this.onElementScroll,{capture:!0}),window.removeEventListener(`scroll`,this.onWindowScroll)}}handleScroll(e){let t=this.scrollPositions.get(e);if(!t)return;let n=e===window,r=n?{x:window.scrollX,y:window.scrollY}:{x:e.scrollLeft,y:e.scrollTop},i={x:r.x-t.x,y:r.y-t.y};(i.x!==0||i.y!==0)&&(n?this.lastMoveEventInfo&&(this.lastMoveEventInfo.point.x+=i.x,this.lastMoveEventInfo.point.y+=i.y):this.history.length>0&&(this.history[0].x-=i.x,this.history[0].y-=i.y),this.scrollPositions.set(e,r),z.update(this.updatePoint,!0))}updateHandlers(e){this.handlers=e}end(){this.removeListeners&&this.removeListeners(),this.removeScrollListeners&&this.removeScrollListeners(),this.scrollPositions.clear(),Fe(this.updatePoint)}};function Yi(e,t){return t?{point:t(e.point)}:e}function Xi(e,t){return{x:e.x-t.x,y:e.y-t.y}}function Zi({point:e},t){return{point:e,delta:Xi(e,$i(t)),offset:Xi(e,Qi(t)),velocity:ea(t,.1)}}function Qi(e){return e[0]}function $i(e){return e[e.length-1]}function ea(e,t){if(e.length<2)return{x:0,y:0};let n=e.length-1,r=null,i=$i(e);for(;n>=0&&(r=e[n],!(i.timestamp-r.timestamp>Le(t)));)n--;if(!r)return{x:0,y:0};r===e[0]&&e.length>2&&i.timestamp-r.timestamp>Le(t)*2&&(r=e[1]);let a=I(i.timestamp-r.timestamp);if(a===0)return{x:0,y:0};let o={x:(i.x-r.x)/a,y:(i.y-r.y)/a};return o.x===1/0&&(o.x=0),o.y===1/0&&(o.y=0),o}function ta(e,{min:t,max:n},r){return t!==void 0&&e<t?e=r?B(t,e,r.min):Math.max(e,t):n!==void 0&&e>n&&(e=r?B(n,e,r.max):Math.min(e,n)),e}function na(e,t,n){return{min:t===void 0?void 0:e.min+t,max:n===void 0?void 0:e.max+n-(e.max-e.min)}}function ra(e,{top:t,left:n,bottom:r,right:i}){return{x:na(e.x,n,i),y:na(e.y,t,r)}}function ia(e,t){let n=t.min-e.min,r=t.max-e.max;return t.max-t.min<e.max-e.min&&([n,r]=[r,n]),{min:n,max:r}}function aa(e,t){return{x:ia(e.x,t.x),y:ia(e.y,t.y)}}function oa(e,t){let n=.5,r=yn(e),i=yn(t);return i>r?n=re(t.min,t.max-r,e.min):r>i&&(n=re(e.min,e.max-i,t.min)),f(0,1,n)}function sa(e,t){let n={};return t.min!==void 0&&(n.min=t.min-e.min),t.max!==void 0&&(n.max=t.max-e.min),n}var ca=.35;function la(e=ca){return e===!1?e=0:e===!0&&(e=ca),{x:ua(e,`left`,`right`),y:ua(e,`top`,`bottom`)}}function ua(e,t,n){return{min:da(e,t),max:da(e,n)}}function da(e,t){return typeof e==`number`?e:e[t]||0}var fa=new WeakMap,pa=class{constructor(e){this.openDragLock=null,this.isDragging=!1,this.currentDirection=null,this.originPoint={x:0,y:0},this.constraints=!1,this.hasMutatedConstraints=!1,this.elastic=p(),this.latestPointerEvent=null,this.latestPanInfo=null,this.visualElement=e}start(e,{snapToCursor:t=!1,distanceThreshold:n}={}){let{presenceContext:r}=this.visualElement;if(r&&r.isPresent===!1)return;let i=e=>{t&&this.snapToCursor(Vi(e).point),this.stopAnimation()},a=(e,t)=>{let{drag:n,dragPropagation:r,onDragStart:i}=this.getProps();if(n&&!r&&(this.openDragLock&&this.openDragLock(),this.openDragLock=yt(n),!this.openDragLock))return;this.latestPointerEvent=e,this.latestPanInfo=t,this.isDragging=!0,this.currentDirection=null,this.resolveConstraints(),this.visualElement.projection&&(this.visualElement.projection.isAnimationBlocked=!0,this.visualElement.projection.target=void 0),Vn(e=>{let t=this.getAxisMotionValue(e).get()||0;if(je.test(t)){let{projection:n}=this.visualElement;if(n&&n.layout){let r=n.layout.layoutBox[e];r&&(t=yn(r)*(parseFloat(t)/100))}}this.originPoint[e]=t}),i&&z.update(()=>i(e,t),!1,!0),m(this.visualElement,`transform`);let{animationState:a}=this.visualElement;a&&a.setActive(`whileDrag`,!0)},o=(e,t)=>{this.latestPointerEvent=e,this.latestPanInfo=t;let{dragPropagation:n,dragDirectionLock:r,onDirectionLock:i,onDrag:a}=this.getProps();if(!n&&!this.openDragLock)return;let{offset:o}=t;if(r&&this.currentDirection===null){this.currentDirection=_a(o),this.currentDirection!==null&&i&&i(this.currentDirection);return}this.updateAxis(`x`,t.point,o),this.updateAxis(`y`,t.point,o),this.visualElement.render(),a&&z.update(()=>a(e,t),!1,!0)},s=(e,t)=>{this.latestPointerEvent=e,this.latestPanInfo=t,this.stop(e,t),this.latestPointerEvent=null,this.latestPanInfo=null},c=()=>{let{dragSnapToOrigin:e}=this.getProps();(e||this.constraints)&&this.startAnimation({x:0,y:0})},{dragSnapToOrigin:l}=this.getProps();this.panSession=new Ji(e,{onSessionStart:i,onStart:a,onMove:o,onSessionEnd:s,resumeAnimation:c},{transformPagePoint:this.visualElement.getTransformPagePoint(),dragSnapToOrigin:l,distanceThreshold:n,contextWindow:Wi(this.visualElement),element:this.visualElement.current})}stop(e,t){let n=e||this.latestPointerEvent,r=t||this.latestPanInfo,i=this.isDragging;if(this.cancel(),!i||!r||!n)return;let{velocity:a}=r;this.startAnimation(a);let{onDragEnd:o}=this.getProps();o&&z.postRender(()=>o(n,r))}cancel(){this.isDragging=!1;let{projection:e,animationState:t}=this.visualElement;e&&(e.isAnimationBlocked=!1),this.endPanSession();let{dragPropagation:n}=this.getProps();!n&&this.openDragLock&&(this.openDragLock(),this.openDragLock=null),t&&t.setActive(`whileDrag`,!1)}endPanSession(){this.panSession&&this.panSession.end(),this.panSession=void 0}updateAxis(e,t,n){let{drag:r}=this.getProps();if(!n||!ga(e,r,this.currentDirection))return;let i=this.getAxisMotionValue(e),a=this.originPoint[e]+n[e];this.constraints&&this.constraints[e]&&(a=ta(a,this.constraints[e],this.elastic[e])),i.set(a)}resolveConstraints(){let{dragConstraints:e,dragElastic:t}=this.getProps(),n=this.visualElement.projection&&!this.visualElement.projection.layout?this.visualElement.projection.measure(!1):this.visualElement.projection?.layout,r=this.constraints;e&&U(e)?this.constraints||=this.resolveRefConstraints():this.constraints=e&&n?ra(n.layoutBox,e):!1,this.elastic=la(t),r!==this.constraints&&!U(e)&&n&&this.constraints&&!this.hasMutatedConstraints&&Vn(e=>{this.constraints!==!1&&this.getAxisMotionValue(e)&&(this.constraints[e]=sa(n.layoutBox[e],this.constraints[e]))})}resolveRefConstraints(){let{dragConstraints:e,onMeasureDragConstraints:t}=this.getProps();if(!e||!U(e))return!1;let n=e.current;ze(n!==null,"If `dragConstraints` is set as a React ref, that ref must be passed to another component's `ref` prop.",`drag-constraints-ref`);let{projection:r}=this.visualElement;if(!r||!r.layout)return!1;r.root&&(r.root.scroll=void 0,r.root.updateScroll());let i=oe(n,r.root,this.visualElement.getTransformPagePoint()),a=aa(r.layout.layoutBox,i);if(t){let e=t(Be(a));this.hasMutatedConstraints=!!e,e&&(a=R(e))}return a}startAnimation(e){let{drag:t,dragMomentum:n,dragElastic:r,dragTransition:i,dragSnapToOrigin:a,onDragTransitionEnd:o}=this.getProps(),s=this.constraints||{},c=Vn(o=>{if(!ga(o,t,this.currentDirection))return;let c=s&&s[o]||{};(a===!0||a===o)&&(c={min:0,max:0});let l=r?200:1e6,u=r?40:1e7,d={type:`inertia`,velocity:n?e[o]:0,bounceStiffness:l,bounceDamping:u,timeConstant:750,restDelta:1,restSpeed:10,...i,...c};return this.startAxisValueAnimation(o,d)});return Promise.all(c).then(o)}startAxisValueAnimation(e,t){let n=this.getAxisMotionValue(e);return m(this.visualElement,e),n.start(P(e,n,0,t,this.visualElement,!1))}stopAnimation(){Vn(e=>this.getAxisMotionValue(e).stop())}getAxisMotionValue(e){let t=`_drag${e.toUpperCase()}`;return this.visualElement.getProps()[t]||this.visualElement.getValue(e,this.visualElement.latestValues[e]??0)}snapToCursor(e){Vn(t=>{let{drag:n}=this.getProps();if(!ga(t,n,this.currentDirection))return;let{projection:r}=this.visualElement,i=this.getAxisMotionValue(t);if(r&&r.layout){let{min:n,max:a}=r.layout.layoutBox[t],o=i.get()||0;i.set(e[t]-B(n,a,.5)+o)}})}scalePositionWithinConstraints(){if(!this.visualElement.current)return;let{drag:e,dragConstraints:t}=this.getProps(),{projection:n}=this.visualElement;if(!U(t)||!n||!this.constraints)return;this.stopAnimation();let r={x:0,y:0};Vn(e=>{let t=this.getAxisMotionValue(e);if(t&&this.constraints!==!1){let n=t.get();r[e]=oa({min:n,max:n},this.constraints[e])}});let{transformTemplate:i}=this.visualElement.getProps();this.visualElement.current.style.transform=i?i({},``):`none`,n.root&&n.root.updateScroll(),n.updateLayout(),this.constraints=!1,this.resolveConstraints(),Vn(t=>{if(!ga(t,e,null))return;let n=this.getAxisMotionValue(t),{min:i,max:a}=this.constraints[t];n.set(B(i,a,r[t]))}),this.visualElement.render()}addListeners(){if(!this.visualElement.current)return;fa.set(this.visualElement,this);let e=this.visualElement.current,t=Ui(e,`pointerdown`,t=>{let{drag:n,dragListener:r=!0}=this.getProps(),i=t.target,a=i!==e&&Ot(i);n&&r&&!a&&this.start(t)}),n,r=()=>{let{dragConstraints:t}=this.getProps();U(t)&&t.current&&(this.constraints=this.resolveRefConstraints(),n||=ha(e,t.current,()=>this.scalePositionWithinConstraints()))},{projection:i}=this.visualElement,a=i.addEventListener(`measure`,r);i&&!i.layout&&(i.root&&i.root.updateScroll(),i.updateLayout()),z.read(r);let o=Zn(window,`resize`,()=>this.scalePositionWithinConstraints()),s=i.addEventListener(`didUpdate`,(({delta:e,hasLayoutChanged:t})=>{this.isDragging&&t&&(Vn(t=>{let n=this.getAxisMotionValue(t);n&&(this.originPoint[t]+=e[t].translate,n.set(n.get()+e[t].translate))}),this.visualElement.render())}));return()=>{o(),t(),a(),s&&s(),n&&n()}}getProps(){let e=this.visualElement.getProps(),{drag:t=!1,dragDirectionLock:n=!1,dragPropagation:r=!1,dragConstraints:i=!1,dragElastic:a=ca,dragMomentum:o=!0}=e;return{...e,drag:t,dragDirectionLock:n,dragPropagation:r,dragConstraints:i,dragElastic:a,dragMomentum:o}}};function ma(e){let t=!0;return()=>{if(t){t=!1;return}e()}}function ha(e,t,n){let r=Yt(e,ma(n)),i=Yt(t,ma(n));return()=>{r(),i()}}function ga(e,t,n){return(t===!0||t===e)&&(n===null||n===e)}function _a(e,t=10){let n=null;return Math.abs(e.y)>t?n=`y`:Math.abs(e.x)>t&&(n=`x`),n}var va=class extends Qt{constructor(e){super(e),this.removeGroupControls=O,this.removeListeners=O,this.controls=new pa(e)}mount(){let{dragControls:e}=this.node.getProps();e&&(this.removeGroupControls=e.subscribe(this.controls)),this.removeListeners=this.controls.addListeners()||O}update(){let{dragControls:e}=this.node.getProps(),{dragControls:t}=this.node.prevProps||{};e!==t&&(this.removeGroupControls(),e&&(this.removeGroupControls=e.subscribe(this.controls)))}unmount(){this.removeGroupControls(),this.removeListeners(),this.controls.isDragging||this.controls.endPanSession()}},ya=e=>(t,n)=>{e&&z.update(()=>e(t,n),!1,!0)},ba=class extends Qt{constructor(){super(...arguments),this.removePointerDownListener=O}onPointerDown(e){this.session=new Ji(e,this.createPanHandlers(),{transformPagePoint:this.node.getTransformPagePoint(),contextWindow:Wi(this.node)})}createPanHandlers(){let{onPanSessionStart:e,onPanStart:t,onPan:n,onPanEnd:r}=this.node.getProps();return{onSessionStart:ya(e),onStart:ya(t),onMove:ya(n),onEnd:(e,t)=>{delete this.session,r&&z.postRender(()=>r(e,t))}}}mount(){this.removePointerDownListener=Ui(this.node.current,`pointerdown`,e=>this.onPointerDown(e))}update(){this.session&&this.session.updateHandlers(this.createPanHandlers())}unmount(){this.removePointerDownListener(),this.session&&this.session.end()}},xa=!1,Sa=class extends V.Component{componentDidMount(){let{visualElement:e,layoutGroup:t,switchLayoutGroup:n,layoutId:r}=this.props,{projection:i}=e;i&&(t.group&&t.group.add(i),n&&n.register&&r&&n.register(i),xa&&i.root.didUpdate(),i.addEventListener(`animationComplete`,()=>{this.safeToRemove()}),i.setOptions({...i.options,layoutDependency:this.props.layoutDependency,onExitComplete:()=>this.safeToRemove()})),rr.hasEverUpdated=!0}getSnapshotBeforeUpdate(e){let{layoutDependency:t,visualElement:n,drag:r,isPresent:i}=this.props,{projection:a}=n;return a?(a.isPresent=i,e.layoutDependency!==t&&a.setOptions({...a.options,layoutDependency:t}),xa=!0,r||e.layoutDependency!==t||t===void 0||e.isPresent!==i?a.willUpdate():this.safeToRemove(),e.isPresent!==i&&(i?a.promote():a.relegate()||z.postRender(()=>{let e=a.getStack();(!e||!e.members.length)&&this.safeToRemove()})),null):null}componentDidUpdate(){let{visualElement:e,layoutAnchor:t}=this.props,{projection:n}=e;n&&(n.options.layoutAnchor=t,n.root.didUpdate(),We.postRender(()=>{!n.currentAnimation&&n.isLead()&&this.safeToRemove()}))}componentWillUnmount(){let{visualElement:e,layoutGroup:t,switchLayoutGroup:n}=this.props,{projection:r}=e;xa=!0,r&&(r.scheduleCheckAfterUnmount(),t&&t.group&&t.group.remove(r),n&&n.deregister&&n.deregister(r))}safeToRemove(){let{safeToRemove:e}=this.props;e&&e()}render(){return null}};function Ca(e){let[t,n]=Jr(),r=(0,V.useContext)(Ze);return(0,H.jsx)(Sa,{...e,layoutGroup:r,switchLayoutGroup:(0,V.useContext)(ki),isPresent:t,safeToRemove:n})}var wa={pan:{Feature:ba},drag:{Feature:va,ProjectionNode:zr,MeasureLayout:Ca}};function Ta(e,t,n){let{props:r}=e;e.animationState&&r.whileHover&&e.animationState.setActive(`whileHover`,n===`Start`);let i=r[`onHover`+n];i&&z.postRender(()=>i(t,Vi(t)))}var Ea=class extends Qt{mount(){let{current:e}=this.node;e&&(this.unmount=St(e,(e,t)=>(Ta(this.node,t,`Start`),e=>Ta(this.node,e,`End`))))}unmount(){}},Da=class extends Qt{constructor(){super(...arguments),this.isActive=!1}onFocus(){let e=!1;try{e=this.node.current.matches(`:focus-visible`)}catch{e=!0}e&&this.node.animationState&&(this.node.animationState.setActive(`whileFocus`,!0),this.isActive=!0)}onBlur(){this.isActive&&this.node.animationState&&(this.node.animationState.setActive(`whileFocus`,!1),this.isActive=!1)}mount(){this.unmount=Ve(Zn(this.node.current,`focus`,()=>this.onFocus()),Zn(this.node.current,`blur`,()=>this.onBlur()))}unmount(){}};function Oa(e,t,n){let{props:r}=e;if(e.current instanceof HTMLButtonElement&&e.current.disabled)return;e.animationState&&r.whileTap&&e.animationState.setActive(`whileTap`,n===`Start`);let i=r[`onTap`+(n===`End`?``:n)];i&&z.postRender(()=>i(t,Vi(t)))}var ka=class extends Qt{mount(){let{current:e}=this.node;if(!e)return;let{globalTapTarget:t,propagate:n}=this.node.props;this.unmount=Ft(e,(e,t)=>(Oa(this.node,t,`Start`),(e,{success:t})=>Oa(this.node,e,t?`End`:`Cancel`)),{useGlobalTarget:t,stopPropagation:n?.tap===!1})}unmount(){}},Aa=new WeakMap,ja=new WeakMap,Ma=e=>{let t=Aa.get(e.target);t&&t(e)},Na=e=>{e.forEach(Ma)};function Pa({root:e,...t}){let n=e||document;ja.has(n)||ja.set(n,{});let r=ja.get(n),i=JSON.stringify(t);return r[i]||(r[i]=new IntersectionObserver(Na,{root:e,...t})),r[i]}function Fa(e,t,n){let r=Pa(t);return Aa.set(e,n),r.observe(e),()=>{Aa.delete(e),r.unobserve(e)}}var Ia={some:0,all:1},La=class extends Qt{constructor(){super(...arguments),this.hasEnteredView=!1,this.isInView=!1}startObserver(){this.stopObserver?.();let{viewport:e={}}=this.node.getProps(),{root:t,margin:n,amount:r=`some`,once:i}=e,a={root:t?t.current:void 0,rootMargin:n,threshold:typeof r==`number`?r:Ia[r]},o=e=>{let{isIntersecting:t}=e;if(this.isInView===t||(this.isInView=t,i&&!t&&this.hasEnteredView))return;t&&(this.hasEnteredView=!0),this.node.animationState&&this.node.animationState.setActive(`whileInView`,t);let{onViewportEnter:n,onViewportLeave:r}=this.node.getProps(),a=t?n:r;a&&a(e)};this.stopObserver=Fa(this.node.current,a,o)}mount(){this.startObserver()}update(){if(typeof IntersectionObserver>`u`)return;let{props:e,prevProps:t}=this.node;[`amount`,`margin`,`root`].some(Ra(e,t))&&this.startObserver()}unmount(){this.stopObserver?.(),this.hasEnteredView=!1,this.isInView=!1}};function Ra({viewport:e={}},{viewport:t={}}={}){return n=>e[n]!==t[n]}var za={inView:{Feature:La},tap:{Feature:ka},focus:{Feature:Da},hover:{Feature:Ea}},Ba={layout:{ProjectionNode:zr,MeasureLayout:Ca}},Va=Ii({...Bi,...za,...wa,...Ba},Li);function Ha(e,t,n){(0,V.useInsertionEffect)(()=>e.on(t,n),[e,t,n])}function Ua(e){let t=Qe(()=>i(e)),{isStatic:n}=(0,V.useContext)(Br);if(n){let[,n]=(0,V.useState)(e);(0,V.useEffect)(()=>t.on(`change`,n),[])}return t}function Wa(e,t){let n=Ua(t()),r=()=>n.set(t());return r(),$e(()=>{let t=()=>z.preRender(r,!1,!0),n=e.map(e=>e.on(`change`,t));return()=>{n.forEach(e=>e()),Fe(r)}}),n}function Ga(e){T.current=[],e();let t=Wa(T.current,e);return T.current=void 0,t}function Ka(e,t,n,r){if(typeof e==`function`)return Ga(e);if(n!==void 0&&!Array.isArray(n)&&typeof t!=`function`)return Ja(e,t,n,r);let i=typeof t==`function`?t:Zt(t,n,r),a=Array.isArray(e)?qa(e,i):qa([e],([e])=>i(e)),o=Array.isArray(e)?void 0:e.accelerate;return o&&!o.isTransformed&&typeof t!=`function`&&Array.isArray(n)&&r?.clamp!==!1&&(a.accelerate={...o,times:t,keyframes:n,isTransformed:!0,...r?.ease?{ease:r.ease}:{}}),a}function qa(e,t){let n=Qe(()=>[]);return Wa(e,()=>{n.length=0;let r=e.length;for(let t=0;t<r;t++)n[t]=e[t].get();return t(n)})}function Ja(e,t,n,r){let i=Qe(()=>Object.keys(n)),a=Qe(()=>({}));for(let o of i)a[o]=Ka(e,t,n[o],r);return a}function Ya(){!d.current&&k();let[e]=(0,V.useState)(l.current);return e}function Xa(e){return typeof e==`object`&&!Array.isArray(e)}function Za(e,t,n,r){return e==null?[]:typeof e==`string`&&Xa(t)?o(e,n,r):e instanceof NodeList?Array.from(e):Array.isArray(e)?e.filter(e=>e!=null):[e]}function Qa(e,t,n){return e*(t+1)+n*t}function $a(e,t,n,r){return typeof t==`number`?t:t.startsWith(`-`)||t.startsWith(`+`)?Math.max(0,e+parseFloat(t)):t===`<`?n:t.startsWith(`<`)?Math.max(0,n+parseFloat(t.slice(1))):r.get(t)??e}function eo(e,t,n){for(let r=0;r<e.length;r++){let i=e[r];i.at>t&&i.at<n&&(C(e,i),r--)}}function to(e,t,n,r,i,a){eo(e,i,a);for(let o=0;o<t.length;o++)e.push({value:t[o],at:B(i,a,r[o]),easing:nt(n,o)})}function no(e,t,n=0){let r=t+1+t*n;for(let t=0;t<e.length;t++)e[t]=e[t]/r}function ro(e,t){return e.at===t.at?e.value===null?1:t.value===null?-1:0:e.at-t.at}var io=`easeInOut`,ao=20;function oo(e,{defaultTransition:t={},...n}={},r,i){let a=t.duration||.3,o=new Map,s=new Map,c={},l=new Map,u=0,d=0,f=0;for(let n=0;n<e.length;n++){let o=e[n];if(typeof o==`string`){l.set(o,d);continue}if(!Array.isArray(o)){l.set(o.name,$a(d,o.at,u,l));continue}let[p,m,h={}]=o;h.at!==void 0&&(d=$a(d,h.at,u,l));let g=0,_=(e,n,r,o=0,s=0)=>{let c=co(e),{delay:l=0,times:u=Ne(c),type:p=t.type||`keyframes`,repeat:m,repeatType:h,repeatDelay:_=0,...v}=n,{ease:y=t.ease||`easeOut`,duration:b}=n,x=typeof l==`function`?l(o,s):l,S=c.length,C=se(p)?p:i?.[p||`keyframes`];if(S<=2&&C){let e=100;if(S===2&&fo(c)){let t=c[1]-c[0];e=Math.abs(t)}let n={...t,...v};b!==void 0&&(n.duration=Le(b));let r=L(n,e,C);y=r.ease,b=r.duration}b??=a;let w=d+x;u.length===1&&u[0]===0&&(u[1]=1);let T=u.length-c.length;if(T>0&&Ce(u,T),c.length===1&&c.unshift(null),m&&A(m<ao,`Sequence segments can't repeat ${m} times — ignoring repeat option. Use a value below ${ao} or apply repeat at the sequence level instead.`),m&&m<ao){let e=b>0?_/b:0;b=Qa(b,m,_);let t=[...c],n=[...u];y=Array.isArray(y)?[...y]:[y];let r=[...y],i=h===`reverse`||h===`mirror`,a=t,o=r;i&&(a=[...t].reverse(),h===`reverse`&&(o=[...r].reverse().map(e=>typeof e==`function`?de(e):e)));for(let s=0;s<m;s++){let l=i&&s%2==0,d=l?a:t,f=l?o:r,p=(s+1)*(1+e);e>0&&(c.push(c[c.length-1]),u.push(p),y.push(`linear`)),c.push(...d);for(let e=0;e<d.length;e++)u.push(n[e]+p),y.push(e===0?`linear`:nt(f,e-1))}no(u,m,e)}let E=w+b;to(r,c,y,u,w,E),g=Math.max(x+b,g),f=Math.max(E,f)};if(v(p)){let e=so(p,s);_(m,h,G(`default`,e))}else{let e=Za(p,m,r,c),t=e.length;for(let n=0;n<t;n++){m=m,h=h;let r=e[n],i=so(r,s);for(let e in m)_(m[e],lo(h,e),G(e,i),n,t)}}u=d,d+=g}return s.forEach((e,r)=>{for(let i in e){let a=e[i];a.sort(ro);let s=[],c=[],l=[];for(let e=0;e<a.length;e++){let{at:t,value:n,easing:r}=a[e];s.push(n),c.push(re(0,f,t)),l.push(r||`easeOut`)}c[0]!==0&&(c.unshift(0),s.unshift(s[0]),l.unshift(io)),c[c.length-1]!==1&&(c.push(1),s.push(null)),o.has(r)||o.set(r,{keyframes:{},transition:{}});let u=o.get(r);u.keyframes[i]=s;let{type:d,...p}=t;u.transition[i]={...p,duration:f,ease:l,times:c,...n}}}),o}function so(e,t){return!t.has(e)&&t.set(e,{}),t.get(e)}function G(e,t){return t[e]||(t[e]=[]),t[e]}function co(e){return Array.isArray(e)?e:[e]}function lo(e,t){return e&&e[t]?{...e,...e[t]}:{...e}}var uo=e=>typeof e==`number`,fo=e=>e.every(uo);function po(e){let t={presenceContext:null,props:{},visualState:{renderState:{transform:{},transformOrigin:{},style:{},vars:{},attrs:{}},latestValues:{}}},n=E(e)&&!y(e)?new Se(t):new we(t);n.mount(e),w.set(e,n)}function mo(e){let t=new en({presenceContext:null,props:{},visualState:{renderState:{output:{}},latestValues:{}}});t.mount(e),w.set(e,t)}function ho(e,t){return v(e)||typeof e==`number`||typeof e==`string`&&!Xa(t)}function go(e,t,n,r){let i=[];if(ho(e,t))i.push(Me(e,Xa(t)&&t.default||t,n&&(n.default||n)));else{if(e==null)return i;let a=Za(e,t,r),o=a.length;ze(!!o,`No valid elements provided.`,`no-valid-elements`);for(let e=0;e<o;e++){let r=a[e],s={...n};`delay`in s&&typeof s.delay==`function`&&(s.delay=s.delay(e,o));let c=r instanceof Element,l=c?void 0:pt(r);if(l){i.push(...mt(l,r,t,s));continue}let u=c?po:mo;w.has(r)||u(r);let d=w.get(r);i.push(...h(d,{...t,transition:s},{}))}}return i}function _o(e,t,n){let r=[];return oo(e.map(e=>{if(Array.isArray(e)&&typeof e[0]==`function`){let t=e[0],n=i(0);return n.on(`change`,t),e.length===1?[n,[0,1]]:e.length===2?[n,[0,1],e[1]]:[n,e[1],e[2]]}return e}),t,n,{spring:he}).forEach(({keyframes:e,transition:t},n)=>{r.push(...go(n,e,t))}),r}function vo(e){return Array.isArray(e)&&e.some(Array.isArray)}function yo(e={}){let{scope:t,reduceMotion:n,skipAnimations:r}=e;function i(e,i,a){let o=[],s,c={};if(n!==void 0&&(c.reduceMotion=n),r!==void 0&&(c.skipAnimations=r),vo(e)){let{onComplete:n,...r}=i||{};typeof n==`function`&&(s=n),o=_o(e,{...c,...r},t)}else{let{onComplete:n,...r}=a||{};typeof n==`function`&&(s=n),o=go(e,i,{...c,...r},t)}let l=new at(o);return s&&l.finished.then(s),t&&(t.animations.push(l),l.finished.then(()=>{C(t.animations,l)})),l}return i}var bo=Object.assign(yo(),{addEffect:dt,removeEffect:ft}),xo=Xe(),So=Va;function Co(e){if(e===void 0)throw ReferenceError(`this hasn't been initialised - super() hasn't been called`);return e}function wo(e,t){e.prototype=Object.create(t.prototype),e.prototype.constructor=e,e.__proto__=t}var To={autoSleep:120,force3D:`auto`,nullTargetWarn:1,units:{lineHeight:``}},Eo={duration:.5,overwrite:!1,delay:0},Do,K,Oo,ko=1e8,q=1/ko,Ao=Math.PI*2,jo=Ao/4,Mo=0,No=Math.sqrt,Po=Math.cos,Fo=Math.sin,Io=function(e){return typeof e==`string`},Lo=function(e){return typeof e==`function`},Ro=function(e){return typeof e==`number`},zo=function(e){return e===void 0},Bo=function(e){return typeof e==`object`},Vo=function(e){return e!==!1},Ho=function(){return typeof window<`u`},Uo=function(e){return Lo(e)||Io(e)},Wo=typeof ArrayBuffer==`function`&&ArrayBuffer.isView||function(){},Go=Array.isArray,Ko=/random\([^)]+\)/g,qo=/,\s*/g,Jo=/(?:-?\.?\d|\.)+/gi,Yo=/[-+=.]*\d+[.e\-+]*\d*[e\-+]*\d*/g,Xo=/[-+=.]*\d+[.e-]*\d*[a-z%]*/g,Zo=/[-+=.]*\d+\.?\d*(?:e-|e\+)?\d*/gi,Qo=/[+-]=-?[.\d]+/,$o=/[^,'"\[\]\s]+/gi,es=/^[+\-=e\s\d]*\d+[.\d]*([a-z]*|%)\s*$/i,ts,ns,rs,is,as={},os={},ss,cs=function(e){return(os=Bs(e,as))&&tu},ls=function(e,t){return console.warn(`Invalid property`,e,`set to`,t,`Missing plugin? gsap.registerPlugin()`)},us=function(e,t){return!t&&console.warn(e)},ds=function(e,t){return e&&(as[e]=t)&&os&&(os[e]=t)||as},fs=function(){return 0},ps={suppressEvents:!0,isStart:!0,kill:!1},ms={suppressEvents:!0,kill:!1},hs={suppressEvents:!0},gs={},_s=[],vs={},ys,bs={},xs={},Ss=30,Cs=[],ws=``,Ts=function(e){var t=e[0],n,r;if(Bo(t)||Lo(t)||(e=[e]),!(n=(t._gsap||{}).harness)){for(r=Cs.length;r--&&!Cs[r].targetTest(t););n=Cs[r]}for(r=e.length;r--;)e[r]&&(e[r]._gsap||(e[r]._gsap=new ml(e[r],n)))||e.splice(r,1);return e},Es=function(e){return e._gsap||Ts(Cc(e))[0]._gsap},Ds=function(e,t,n){return(n=e[t])&&Lo(n)?e[t]():zo(n)&&e.getAttribute&&e.getAttribute(t)||n},Os=function(e,t){return(e=e.split(`,`)).forEach(t)||e},ks=function(e){return Math.round(e*1e5)/1e5||0},As=function(e){return Math.round(e*1e7)/1e7||0},js=function(e,t){var n=t.charAt(0),r=parseFloat(t.substr(2));return e=parseFloat(e),n===`+`?e+r:n===`-`?e-r:n===`*`?e*r:e/r},Ms=function(e,t){for(var n=t.length,r=0;e.indexOf(t[r])<0&&++r<n;);return r<n},Ns=function(){var e=_s.length,t=_s.slice(0),n,r;for(vs={},_s.length=0,n=0;n<e;n++)r=t[n],r&&r._lazy&&(r.render(r._lazy[0],r._lazy[1],!0)._lazy=0)},Ps=function(e){return!!(e._initted||e._startAt||e.add)},Fs=function(e,t,n,r){_s.length&&!K&&Ns(),e.render(t,n,r||!!(K&&t<0&&Ps(e))),_s.length&&!K&&Ns()},Is=function(e){var t=parseFloat(e);return(t||t===0)&&(e+``).match($o).length<2?t:Io(e)?e.trim():e},Ls=function(e){return e},Rs=function(e,t){for(var n in t)n in e||(e[n]=t[n]);return e},zs=function(e){return function(t,n){for(var r in n)r in t||r===`duration`&&e||r===`ease`||(t[r]=n[r])}},Bs=function(e,t){for(var n in t)e[n]=t[n];return e},Vs=function e(t,n){for(var r in n)r!==`__proto__`&&r!==`constructor`&&r!==`prototype`&&(t[r]=Bo(n[r])?e(t[r]||(t[r]={}),n[r]):n[r]);return t},Hs=function(e,t){var n={},r;for(r in e)r in t||(n[r]=e[r]);return n},Us=function(e){var t=e.parent||ts,n=e.keyframes?zs(Go(e.keyframes)):Rs;if(Vo(e.inherit))for(;t;)n(e,t.vars.defaults),t=t.parent||t._dp;return e},Ws=function(e,t){for(var n=e.length,r=n===t.length;r&&n--&&e[n]===t[n];);return n<0},Gs=function(e,t,n,r,i){n===void 0&&(n=`_first`),r===void 0&&(r=`_last`);var a=e[r],o;if(i)for(o=t[i];a&&a[i]>o;)a=a._prev;return a?(t._next=a._next,a._next=t):(t._next=e[n],e[n]=t),t._next?t._next._prev=t:e[r]=t,t._prev=a,t.parent=t._dp=e,t},Ks=function(e,t,n,r){n===void 0&&(n=`_first`),r===void 0&&(r=`_last`);var i=t._prev,a=t._next;i?i._next=a:e[n]===t&&(e[n]=a),a?a._prev=i:e[r]===t&&(e[r]=i),t._next=t._prev=t.parent=null},qs=function(e,t){e.parent&&(!t||e.parent.autoRemoveChildren)&&e.parent.remove&&e.parent.remove(e),e._act=0},Js=function(e,t){if(e&&(!t||t._end>e._dur||t._start<0))for(var n=e;n;)n._dirty=1,n=n.parent;return e},Ys=function(e){for(var t=e.parent;t&&t.parent;)t._dirty=1,t.totalDuration(),t=t.parent;return e},Xs=function(e,t,n,r){return e._startAt&&(K?e._startAt.revert(ms):e.vars.immediateRender&&!e.vars.autoRevert||e._startAt.render(t,!0,r))},Zs=function e(t){return!t||t._ts&&e(t.parent)},Qs=function(e){return e._repeat?$s(e._tTime,e=e.duration()+e._rDelay)*e:0},$s=function(e,t){var n=Math.floor(e=As(e/t));return e&&n===e?n-1:n},ec=function(e,t){return(e-t._start)*t._ts+(t._ts>=0?0:t._dirty?t.totalDuration():t._tDur)},tc=function(e){return e._end=As(e._start+(e._tDur/Math.abs(e._ts||e._rts||q)||0))},nc=function(e,t){var n=e._dp;return n&&n.smoothChildTiming&&e._ts&&(e._start=As(n._time-(e._ts>0?t/e._ts:((e._dirty?e.totalDuration():e._tDur)-t)/-e._ts)),tc(e),n._dirty||Js(n,e)),e},rc=function(e,t){var n;if((t._time||!t._dur&&t._initted||t._start<e._time&&(t._dur||!t.add))&&(n=ec(e.rawTime(),t),(!t._dur||_c(0,t.totalDuration(),n)-t._tTime>q)&&t.render(n,!0)),Js(e,t)._dp&&e._initted&&e._time>=e._dur&&e._ts){if(e._dur<e.duration())for(n=e;n._dp;)n.rawTime()>=0&&n.totalTime(n._tTime),n=n._dp;e._zTime=-q}},ic=function(e,t,n,r){return t.parent&&qs(t),t._start=As((Ro(n)?n:!n&&cc(t)&&(!e._last||e._last._start>=e._time)?e._last?e._last._start:e._time:n||e!==ts?mc(e,n,t):e._time)+t._delay),t._end=As(t._start+(t.totalDuration()/Math.abs(t.timeScale())||0)),Gs(e,t,`_first`,`_last`,e._sort?`_start`:0),cc(t)||(e._recent=t),r||rc(e,t),e._ts<0&&nc(e,e._tTime),e},ac=function(e,t){return(as.ScrollTrigger||ls(`scrollTrigger`,t))&&as.ScrollTrigger.create(t,e)},oc=function(e,t,n,r,i){if(Cl(e,t,i),!e._initted)return 1;if(!n&&e._pt&&!K&&(e._dur&&e.vars.lazy!==!1||!e._dur&&e.vars.lazy)&&ys!==tl.frame)return _s.push(e),e._lazy=[i,r],1},sc=function e(t){var n=t.parent;return n&&n._ts&&n._initted&&!n._lock&&(n.rawTime()<0||e(n))},cc=function(e){var t=e.data;return t===`isFromStart`||t===`isStart`},lc=function(e,t,n,r){var i=e.ratio,a=t<0||!t&&(!e._start&&sc(e)&&(e._initted||!cc(e))||(e._ts<0||e._dp._ts<0)&&!cc(e))?0:1,o=e._rDelay,s=0,c,l,u;if(o&&e._repeat&&(s=_c(0,e._tDur,t),l=$s(s,o),e._yoyo&&l&1&&(a=1-a),l!==$s(e._tTime,o)&&(i=1-a,e.vars.repeatRefresh&&e._initted&&e.invalidate())),a!==i||K||r||e._zTime===q||!t&&e._zTime){if(!e._initted&&oc(e,t,r,n,s))return;for(u=e._zTime,e._zTime=t||(n?q:0),n||=t&&!u,e.ratio=a,e._from&&(a=1-a),e._time=0,e._tTime=s,c=e._pt;c;)c.r(a,c.d),c=c._next;t<0&&Xs(e,t,n,!0),e._onUpdate&&!n&&Bc(e,`onUpdate`),s&&e._repeat&&!n&&e.parent&&Bc(e,`onRepeat`),(t>=e._tDur||t<0)&&e.ratio===a&&(a&&qs(e,1),!n&&!K&&(Bc(e,a?`onComplete`:`onReverseComplete`,!0),e._prom&&e._prom()))}else e._zTime||=t},uc=function(e,t,n){var r;if(n>t)for(r=e._first;r&&r._start<=n;){if(r.data===`isPause`&&r._start>t)return r;r=r._next}else for(r=e._last;r&&r._start>=n;){if(r.data===`isPause`&&r._start<t)return r;r=r._prev}},dc=function(e,t,n,r){var i=e._repeat,a=As(t)||0,o=e._tTime/e._tDur;return o&&!r&&(e._time*=a/e._dur),e._dur=a,e._tDur=i?i<0?1e10:As(a*(i+1)+e._rDelay*i):a,o>0&&!r&&nc(e,e._tTime=e._tDur*o),e.parent&&tc(e),n||Js(e.parent,e),e},fc=function(e){return e instanceof gl?Js(e):dc(e,e._dur)},pc={_start:0,endTime:fs,totalDuration:fs},mc=function e(t,n,r){var i=t.labels,a=t._recent||pc,o=t.duration()>=ko?a.endTime(!1):t._dur,s,c,l;return Io(n)&&(isNaN(n)||n in i)?(c=n.charAt(0),l=n.substr(-1)===`%`,s=n.indexOf(`=`),c===`<`||c===`>`?(s>=0&&(n=n.replace(/=/,``)),(c===`<`?a._start:a.endTime(a._repeat>=0))+(parseFloat(n.substr(1))||0)*(l?(s<0?a:r).totalDuration()/100:1)):s<0?(n in i||(i[n]=o),i[n]):(c=parseFloat(n.charAt(s-1)+n.substr(s+1)),l&&r&&(c=c/100*(Go(r)?r[0]:r).totalDuration()),s>1?e(t,n.substr(0,s-1),r)+c:o+c)):n==null?o:+n},hc=function(e,t,n){var r=Ro(t[1]),i=(r?2:1)+(e<2?0:1),a=t[i],o,s;if(r&&(a.duration=t[1]),a.parent=n,e){for(o=a,s=n;s&&!(`immediateRender`in o);)o=s.vars.defaults||{},s=Vo(s.vars.inherit)&&s.parent;a.immediateRender=Vo(o.immediateRender),e<2?a.runBackwards=1:a.startAt=t[i-1]}return new Al(t[0],a,t[i+1])},gc=function(e,t){return e||e===0?t(e):t},_c=function(e,t,n){return n<e?e:n>t?t:n},vc=function(e,t){return!Io(e)||!(t=es.exec(e))?``:t[1]},yc=function(e,t,n){return gc(n,function(n){return _c(e,t,n)})},bc=[].slice,xc=function(e,t){return e&&Bo(e)&&`length`in e&&(!t&&!e.length||e.length-1 in e&&Bo(e[0]))&&!e.nodeType&&e!==ns},Sc=function(e,t,n){return n===void 0&&(n=[]),e.forEach(function(e){var r;return Io(e)&&!t||xc(e,1)?(r=n).push.apply(r,Cc(e)):n.push(e)})||n},Cc=function(e,t,n){return Oo&&!t&&Oo.selector?Oo.selector(e):Io(e)&&!n&&(rs||!nl())?bc.call((t||is).querySelectorAll(e),0):Go(e)?Sc(e,n):xc(e)?bc.call(e,0):e?[e]:[]},wc=function(e){return e=Cc(e)[0]||us(`Invalid scope`)||{},function(t){var n=e.current||e.nativeElement||e;return Cc(t,n.querySelectorAll?n:n===e?us(`Invalid scope`)||is.createElement(`div`):e)}},Tc=function(e){return e.sort(function(){return .5-Math.random()})},Ec=function(e){if(Lo(e))return e;var t=Bo(e)?e:{each:e},n=ll(t.ease),r=t.from||0,i=parseFloat(t.base)||0,a={},o=r>0&&r<1,s=isNaN(r)||o,c=t.axis,l=r,u=r;return Io(r)?l=u={center:.5,edges:.5,end:1}[r]||0:!o&&s&&(l=r[0],u=r[1]),function(e,o,d){var f=(d||t).length,p=a[f],m,h,g,_,v,y,b,x,S;if(!p){if(S=t.grid===`auto`?0:(t.grid||[1,ko])[1],!S){for(b=-ko;b<(b=d[S++].getBoundingClientRect().left)&&S<f;);S<f&&S--}for(p=a[f]=[],m=s?Math.min(S,f)*l-.5:r%S,h=S===ko?0:s?f*u/S-.5:r/S|0,b=0,x=ko,y=0;y<f;y++)g=y%S-m,_=h-(y/S|0),p[y]=v=c?Math.abs(c===`y`?_:g):No(g*g+_*_),v>b&&(b=v),v<x&&(x=v);r===`random`&&Tc(p),p.max=b-x,p.min=x,p.v=f=(parseFloat(t.amount)||parseFloat(t.each)*(S>f?f-1:c?c===`y`?f/S:S:Math.max(S,f/S))||0)*(r===`edges`?-1:1),p.b=f<0?i-f:i,p.u=vc(t.amount||t.each)||0,n=n&&f<0?cl(n):n}return f=(p[e]-p.min)/p.max||0,As(p.b+(n?n(f):f)*p.v)+p.u}},Dc=function(e){var t=10**((e+``).split(`.`)[1]||``).length;return function(n){var r=As(Math.round(parseFloat(n)/e)*e*t);return(r-r%1)/t+(Ro(n)?0:vc(n))}},Oc=function(e,t){var n=Go(e),r,i;return!n&&Bo(e)&&(r=n=e.radius||ko,e.values?(e=Cc(e.values),(i=!Ro(e[0]))&&(r*=r)):e=Dc(e.increment)),gc(t,n?Lo(e)?function(t){return i=e(t),Math.abs(i-t)<=r?i:t}:function(t){for(var n=parseFloat(i?t.x:t),a=parseFloat(i?t.y:0),o=ko,s=0,c=e.length,l,u;c--;)i?(l=e[c].x-n,u=e[c].y-a,l=l*l+u*u):l=Math.abs(e[c]-n),l<o&&(o=l,s=c);return s=!r||o<=r?e[s]:t,i||s===t||Ro(t)?s:s+vc(t)}:Dc(e))},kc=function(e,t,n,r){return gc(Go(e)?!t:n===!0?!!(n=0):!r,function(){return Go(e)?e[~~(Math.random()*e.length)]:(n||=1e-5)&&(r=n<1?10**((n+``).length-2):1)&&Math.floor(Math.round((e-n/2+Math.random()*(t-e+n*.99))/n)*n*r)/r})},Ac=function(){var e=[...arguments];return function(t){return e.reduce(function(e,t){return t(e)},t)}},jc=function(e,t){return function(n){return e(parseFloat(n))+(t||vc(n))}},Mc=function(e,t,n){return Lc(e,t,0,1,n)},Nc=function(e,t,n){return gc(n,function(n){return e[~~t(n)]})},Pc=function e(t,n,r){var i=n-t;return Go(t)?Nc(t,e(0,t.length),n):gc(r,function(e){return(i+(e-t)%i)%i+t})},Fc=function e(t,n,r){var i=n-t,a=i*2;return Go(t)?Nc(t,e(0,t.length-1),n):gc(r,function(e){return e=(a+(e-t)%a)%a||0,t+(e>i?a-e:e)})},Ic=function(e){return e.replace(Ko,function(e){var t=e.indexOf(`[`)+1,n=e.substring(t||7,t?e.indexOf(`]`):e.length-1).split(qo);return kc(t?n:+n[0],t?0:+n[1],+n[2]||1e-5)})},Lc=function(e,t,n,r,i){var a=t-e,o=r-n;return gc(i,function(t){return n+((t-e)/a*o||0)})},Rc=function e(t,n,r,i){var a=isNaN(t+n)?0:function(e){return(1-e)*t+e*n};if(!a){var o=Io(t),s={},c,l,u,d,f;if(r===!0&&(i=1)&&(r=null),o)t={p:t},n={p:n};else if(Go(t)&&!Go(n)){for(u=[],d=t.length,f=d-2,l=1;l<d;l++)u.push(e(t[l-1],t[l]));d--,a=function(e){e*=d;var t=Math.min(f,~~e);return u[t](e-t)},r=n}else i||(t=Bs(Go(t)?[]:{},t));if(!u){for(c in n)vl.call(s,t,c,`get`,n[c]);a=function(e){return Z(e,s)||(o?t.p:t)}}}return gc(r,a)},zc=function(e,t,n){var r=e.labels,i=ko,a,o,s;for(a in r)o=r[a]-t,o<0==!!n&&o&&i>(o=Math.abs(o))&&(s=a,i=o);return s},Bc=function(e,t,n){var r=e.vars,i=r[t],a=Oo,o=e._ctx,s,c,l;if(i)return s=r[t+`Params`],c=r.callbackScope||e,n&&_s.length&&Ns(),o&&(Oo=o),l=s?i.apply(c,s):i.call(c),Oo=a,l},Vc=function(e){return qs(e),e.scrollTrigger&&e.scrollTrigger.kill(!!K),e.progress()<1&&Bc(e,`onInterrupt`),e},Hc,Uc=[],Wc=function(e){if(e){if(e=!e.name&&e.default||e,Ho()||e.headless){var t=e.name,n=Lo(e),r=t&&!n&&e.init?function(){this._props=[]}:e,i={init:fs,render:Z,add:vl,kill:Rl,modifier:Ll,rawVars:0},a={targetTest:0,get:0,getSetter:Fl,aliases:{},register:0};if(nl(),e!==r){if(bs[t])return;Rs(r,Rs(Hs(e,i),a)),Bs(r.prototype,Bs(i,Hs(e,a))),bs[r.prop=t]=r,e.targetTest&&(Cs.push(r),gs[t]=1),t=(t===`css`?`CSS`:t.charAt(0).toUpperCase()+t.substr(1))+`Plugin`}ds(t,r),e.register&&e.register(tu,r,Vl)}else Uc.push(e)}},Gc=255,Kc={aqua:[0,Gc,Gc],lime:[0,Gc,0],silver:[192,192,192],black:[0,0,0],maroon:[128,0,0],teal:[0,128,128],blue:[0,0,Gc],navy:[0,0,128],white:[Gc,Gc,Gc],olive:[128,128,0],yellow:[Gc,Gc,0],orange:[Gc,165,0],gray:[128,128,128],purple:[128,0,128],green:[0,128,0],red:[Gc,0,0],pink:[Gc,192,203],cyan:[0,Gc,Gc],transparent:[Gc,Gc,Gc,0]},qc=function(e,t,n){return e+=e<0?1:e>1?-1:0,(e*6<1?t+(n-t)*e*6:e<.5?n:e*3<2?t+(n-t)*(2/3-e)*6:t)*Gc+.5|0},Jc=function(e,t,n){var r=e?Ro(e)?[e>>16,e>>8&Gc,e&Gc]:0:Kc.black,i,a,o,s,c,l,u,d,f,p;if(!r){if(e.substr(-1)===`,`&&(e=e.substr(0,e.length-1)),Kc[e])r=Kc[e];else if(e.charAt(0)===`#`){if(e.length<6&&(i=e.charAt(1),a=e.charAt(2),o=e.charAt(3),e=`#`+i+i+a+a+o+o+(e.length===5?e.charAt(4)+e.charAt(4):``)),e.length===9)return r=parseInt(e.substr(1,6),16),[r>>16,r>>8&Gc,r&Gc,parseInt(e.substr(7),16)/255];e=parseInt(e.substr(1),16),r=[e>>16,e>>8&Gc,e&Gc]}else if(e.substr(0,3)===`hsl`){if(r=p=e.match(Jo),!t)s=r[0]%360/360,c=r[1]/100,l=r[2]/100,a=l<=.5?l*(c+1):l+c-l*c,i=l*2-a,r.length>3&&(r[3]*=1),r[0]=qc(s+1/3,i,a),r[1]=qc(s,i,a),r[2]=qc(s-1/3,i,a);else if(~e.indexOf(`=`))return r=e.match(Yo),n&&r.length<4&&(r[3]=1),r}else r=e.match(Jo)||Kc.transparent;r=r.map(Number)}return t&&!p&&(i=r[0]/Gc,a=r[1]/Gc,o=r[2]/Gc,u=Math.max(i,a,o),d=Math.min(i,a,o),l=(u+d)/2,u===d?s=c=0:(f=u-d,c=l>.5?f/(2-u-d):f/(u+d),s=u===i?(a-o)/f+(a<o?6:0):u===a?(o-i)/f+2:(i-a)/f+4,s*=60),r[0]=~~(s+.5),r[1]=~~(c*100+.5),r[2]=~~(l*100+.5)),n&&r.length<4&&(r[3]=1),r},Yc=function(e){var t=[],n=[],r=-1;return e.split(Zc).forEach(function(e){var i=e.match(Xo)||[];t.push.apply(t,i),n.push(r+=i.length+1)}),t.c=n,t},Xc=function(e,t,n){var r=``,i=(e+r).match(Zc),a=t?`hsla(`:`rgba(`,o=0,s,c,l,u;if(!i)return e;if(i=i.map(function(e){return(e=Jc(e,t,1))&&a+(t?e[0]+`,`+e[1]+`%,`+e[2]+`%,`+e[3]:e.join(`,`))+`)`}),n&&(l=Yc(e),s=n.c,s.join(r)!==l.c.join(r)))for(c=e.replace(Zc,`1`).split(Xo),u=c.length-1;o<u;o++)r+=c[o]+(~s.indexOf(o)?i.shift()||a+`0,0,0,0)`:(l.length?l:i.length?i:n).shift());if(!c)for(c=e.split(Zc),u=c.length-1;o<u;o++)r+=c[o]+i[o];return r+c[u]},Zc=function(){var e=`(?:\\b(?:(?:rgb|rgba|hsl|hsla)\\(.+?\\))|\\B#(?:[0-9a-f]{3,4}){1,2}\\b`,t;for(t in Kc)e+=`|`+t+`\\b`;return RegExp(e+`)`,`gi`)}(),Qc=/hsl[a]?\(/,$c=function(e){var t=e.join(` `),n;if(Zc.lastIndex=0,Zc.test(t))return n=Qc.test(t),e[1]=Xc(e[1],n),e[0]=Xc(e[0],n,Yc(e[1])),!0},el,tl=function(){var e=Date.now,t=500,n=33,r=e(),i=r,a=1e3/240,o=a,s=[],c,l,u,d,f,p,m=function u(m){var h=e()-i,g=m===!0,_,v,y,b;if((h>t||h<0)&&(r+=h-n),i+=h,y=i-r,_=y-o,(_>0||g)&&(b=++d.frame,f=y-d.time*1e3,d.time=y/=1e3,o+=_+(_>=a?0:a-_),v=1),g||(c=l(u)),v)for(p=0;p<s.length;p++)s[p](y,f,b,m)};return d={time:0,frame:0,tick:function(){m(!0)},deltaRatio:function(e){return f/(1e3/(e||60))},wake:function(){ss&&(!rs&&Ho()&&(ns=rs=window,is=ns.document||{},as.gsap=tu,(ns.gsapVersions||(ns.gsapVersions=[])).push(tu.version),cs(os||ns.GreenSockGlobals||!ns.gsap&&ns||{}),Uc.forEach(Wc)),u=typeof requestAnimationFrame<`u`&&requestAnimationFrame,c&&d.sleep(),l=u||function(e){return setTimeout(e,o-d.time*1e3+1|0)},el=1,m(2))},sleep:function(){(u?cancelAnimationFrame:clearTimeout)(c),el=0,l=fs},lagSmoothing:function(e,r){t=e||1/0,n=Math.min(r||33,t)},fps:function(e){a=1e3/(e||240),o=d.time*1e3+a},add:function(e,t,n){var r=t?function(t,n,i,a){e(t,n,i,a),d.remove(r)}:e;return d.remove(e),s[n?`unshift`:`push`](r),nl(),r},remove:function(e,t){~(t=s.indexOf(e))&&s.splice(t,1)&&p>=t&&p--},_listeners:s},d}(),nl=function(){return!el&&tl.wake()},J={},rl=/^[\d.\-M][\d.\-,\s]/,il=/["']/g,al=function(e){for(var t={},n=e.substr(1,e.length-3).split(`:`),r=n[0],i=1,a=n.length,o,s,c;i<a;i++)s=n[i],o=i===a-1?s.length:s.lastIndexOf(`,`),c=s.substr(0,o),t[r]=isNaN(c)?c.replace(il,``).trim():+c,r=s.substr(o+1).trim();return t},ol=function(e){var t=e.indexOf(`(`)+1,n=e.indexOf(`)`),r=e.indexOf(`(`,t);return e.substring(t,~r&&r<n?e.indexOf(`)`,n+1):n)},sl=function(e){var t=(e+``).split(`(`),n=J[t[0]];return n&&t.length>1&&n.config?n.config.apply(null,~e.indexOf(`{`)?[al(t[1])]:ol(e).split(`,`).map(Is)):J._CE&&rl.test(e)?J._CE(``,e):n},cl=function(e){return function(t){return 1-e(1-t)}},ll=function(e,t){return e&&(Lo(e)?e:J[e]||sl(e))||t},ul=function(e,t,n,r){n===void 0&&(n=function(e){return 1-t(1-e)}),r===void 0&&(r=function(e){return e<.5?t(e*2)/2:1-t((1-e)*2)/2});var i={easeIn:t,easeOut:n,easeInOut:r},a;return Os(e,function(e){for(var t in J[e]=as[e]=i,J[a=e.toLowerCase()]=n,i)J[a+(t===`easeIn`?`.in`:t===`easeOut`?`.out`:`.inOut`)]=J[e+`.`+t]=i[t]}),i},dl=function(e){return function(t){return t<.5?(1-e(1-t*2))/2:.5+e((t-.5)*2)/2}},fl=function e(t,n,r){var i=n>=1?n:1,a=(r||(t?.3:.45))/(n<1?n:1),o=a/Ao*(Math.asin(1/i)||0),s=function(e){return e===1?1:i*2**(-10*e)*Fo((e-o)*a)+1},c=t===`out`?s:t===`in`?function(e){return 1-s(1-e)}:dl(s);return a=Ao/a,c.config=function(n,r){return e(t,n,r)},c},pl=function e(t,n){n===void 0&&(n=1.70158);var r=function(e){return e?--e*e*((n+1)*e+n)+1:0},i=t===`out`?r:t===`in`?function(e){return 1-r(1-e)}:dl(r);return i.config=function(n){return e(t,n)},i};Os(`Linear,Quad,Cubic,Quart,Quint,Strong`,function(e,t){var n=t<5?t+1:t;ul(e+`,Power`+(n-1),t?function(e){return e**+n}:function(e){return e},function(e){return 1-(1-e)**n},function(e){return e<.5?(e*2)**n/2:1-((1-e)*2)**n/2})}),J.Linear.easeNone=J.none=J.Linear.easeIn,ul(`Elastic`,fl(`in`),fl(`out`),fl()),(function(e,t){var n=1/t,r=2*n,i=2.5*n,a=function(a){return a<n?e*a*a:a<r?e*(a-1.5/t)**2+.75:a<i?e*(a-=2.25/t)*a+.9375:e*(a-2.625/t)**2+.984375};ul(`Bounce`,function(e){return 1-a(1-e)},a)})(7.5625,2.75),ul(`Expo`,function(e){return 2**(10*(e-1))*e+e*e*e*e*e*e*(1-e)}),ul(`Circ`,function(e){return-(No(1-e*e)-1)}),ul(`Sine`,function(e){return e===1?1:-Po(e*jo)+1}),ul(`Back`,pl(`in`),pl(`out`),pl()),J.SteppedEase=J.steps=as.SteppedEase={config:function(e,t){e===void 0&&(e=1);var n=1/e,r=e+ +!t,i=+!!t,a=1-q;return function(e){return((r*_c(0,a,e)|0)+i)*n}}},Eo.ease=J[`quad.out`],Os(`onComplete,onUpdate,onStart,onRepeat,onReverseComplete,onInterrupt`,function(e){return ws+=e+`,`+e+`Params,`});var ml=function(e,t){this.id=Mo++,e._gsap=this,this.target=e,this.harness=t,this.get=t?t.get:Ds,this.set=t?t.getSetter:Fl},hl=function(){function e(e){this.vars=e,this._delay=+e.delay||0,(this._repeat=e.repeat===1/0?-2:e.repeat||0)&&(this._rDelay=e.repeatDelay||0,this._yoyo=!!e.yoyo||!!e.yoyoEase),this._ts=1,dc(this,+e.duration,1,1),this.data=e.data,Oo&&(this._ctx=Oo,Oo.data.push(this)),el||tl.wake()}var t=e.prototype;return t.delay=function(e){return e||e===0?(this.parent&&this.parent.smoothChildTiming&&this.startTime(this._start+e-this._delay),this._delay=e,this):this._delay},t.duration=function(e){return arguments.length?this.totalDuration(this._repeat>0?e+(e+this._rDelay)*this._repeat:e):this.totalDuration()&&this._dur},t.totalDuration=function(e){return arguments.length?(this._dirty=0,dc(this,this._repeat<0?e:(e-this._repeat*this._rDelay)/(this._repeat+1))):this._tDur},t.totalTime=function(e,t){if(nl(),!arguments.length)return this._tTime;var n=this._dp;if(n&&n.smoothChildTiming&&this._ts){for(nc(this,e),!n._dp||n.parent||rc(n,this);n&&n.parent;)n.parent._time!==n._start+(n._ts>=0?n._tTime/n._ts:(n.totalDuration()-n._tTime)/-n._ts)&&n.totalTime(n._tTime,!0),n=n.parent;!this.parent&&this._dp.autoRemoveChildren&&(this._ts>0&&e<this._tDur||this._ts<0&&e>0||!this._tDur&&!e)&&ic(this._dp,this,this._start-this._delay)}return(this._tTime!==e||!this._dur&&!t||this._initted&&Math.abs(this._zTime)===q||!this._initted&&this._dur&&e||!e&&!this._initted&&(this.add||this._ptLookup))&&(this._ts||(this._pTime=e),Fs(this,e,t)),this},t.time=function(e,t){return arguments.length?this.totalTime(Math.min(this.totalDuration(),e+Qs(this))%(this._dur+this._rDelay)||(e?this._dur:0),t):this._time},t.totalProgress=function(e,t){return arguments.length?this.totalTime(this.totalDuration()*e,t):this.totalDuration()?Math.min(1,this._tTime/this._tDur):this.rawTime()>=0&&this._initted?1:0},t.progress=function(e,t){return arguments.length?this.totalTime(this.duration()*(this._yoyo&&!(this.iteration()&1)?1-e:e)+Qs(this),t):this.duration()?Math.min(1,this._time/this._dur):+(this.rawTime()>0)},t.iteration=function(e,t){var n=this.duration()+this._rDelay;return arguments.length?this.totalTime(this._time+(e-1)*n,t):this._repeat?$s(this._tTime,n)+1:1},t.timeScale=function(e,t){if(!arguments.length)return this._rts===-q?0:this._rts;if(this._rts===e)return this;var n=this.parent&&this._ts?ec(this.parent._time,this):this._tTime,r=this._rts<0;this._rts=+e||0,this._ts=this._ps||e===-q?0:this._rts;var i=this.totalDuration();return(r!==this._rts<0||n>0&&n<i)&&this.totalTime(_c(-Math.abs(this._delay),i,n),t!==!1),tc(this),Ys(this)},t.paused=function(e){if(!arguments.length)return this._ps;if(this._ps!==e){if(this._ps=e,e)this._pTime=this._tTime||Math.max(-this._delay,this.rawTime()),this._ts=this._act=0;else{nl(),this._ts=this._rts;var t=this.parent&&!this.parent.smoothChildTiming?this.rawTime():this._tTime||this._pTime,n=this.progress()===1&&Math.abs(this._zTime)!==q,r;if(n)for(this._tTime-=q,r=this._first;r;){if(!r._dur&&r._zTime<0&&r._ts&&r._start<=t+q){n=!1;break}r=r._next}this.totalTime(t,n)}}return this},t.startTime=function(e){if(arguments.length){this._start=As(e);var t=this.parent||this._dp;return t&&(t._sort||!this.parent)&&ic(t,this,this._start-this._delay),this}return this._start},t.endTime=function(e){return this._start+(Vo(e)?this.totalDuration():this.duration())/Math.abs(this._ts||1)},t.rawTime=function(e){var t=this.parent||this._dp;return t?e&&(!this._ts||this._repeat&&this._time&&this.totalProgress()<1)?this._tTime%(this._dur+this._rDelay):this._ts?ec(t.rawTime(e),this):this._tTime:this._tTime},t.revert=function(e){e===void 0&&(e=hs);var t=K;return K=e,Ps(this)&&(this.timeline&&this.timeline.revert(e),this.totalTime(-.01,e.suppressEvents)),this.data!==`nested`&&e.kill!==!1&&this.kill(),K=t,this},t.globalTime=function(e){for(var t=this,n=arguments.length?e:t.rawTime();t;)n=t._start+n/(Math.abs(t._ts)||1),t=t._dp;return!this.parent&&this._sat?this._sat.globalTime(e):n},t.repeat=function(e){return arguments.length?(this._repeat=e===1/0?-2:e,fc(this)):this._repeat===-2?1/0:this._repeat},t.repeatDelay=function(e){if(arguments.length){var t=this._time;return this._rDelay=e,fc(this),t?this.time(t):this}return this._rDelay},t.yoyo=function(e){return arguments.length?(this._yoyo=e,this):this._yoyo},t.seek=function(e,t){return this.totalTime(mc(this,e),Vo(t))},t.restart=function(e,t){return this.play().totalTime(e?-this._delay:0,Vo(t)),this._dur||(this._zTime=-q),this},t.play=function(e,t){return e!=null&&this.seek(e,t),this.reversed(!1).paused(!1)},t.reverse=function(e,t){return e!=null&&this.seek(e||this.totalDuration(),t),this.reversed(!0).paused(!1)},t.pause=function(e,t){return e!=null&&this.seek(e,t),this.paused(!0)},t.resume=function(){return this.paused(!1)},t.reversed=function(e){return arguments.length?(!!e!==this.reversed()&&this.timeScale(-this._rts||(e?-q:0)),this):this._rts<0},t.invalidate=function(){return this._initted=this._act=0,this._zTime=-q,this},t.isActive=function(){var e=this.parent||this._dp,t=this._start,n;return!!(!e||this._ts&&this._initted&&e.isActive()&&(n=e.rawTime(!0))>=t&&n<this.endTime(!0)-q)},t.eventCallback=function(e,t,n){var r=this.vars;return arguments.length>1?(t?(r[e]=t,n&&(r[e+`Params`]=n),e===`onUpdate`&&(this._onUpdate=t)):delete r[e],this):r[e]},t.then=function(e){var t=this,n=t._prom;return new Promise(function(r){var i=Lo(e)?e:Ls,a=function(){var e=t.then;t.then=null,n&&n(),Lo(i)&&(i=i(t))&&(i.then||i===t)&&(t.then=e),r(i),t.then=e};t._initted&&t.totalProgress()===1&&t._ts>=0||!t._tTime&&t._ts<0?a():t._prom=a})},t.kill=function(){Vc(this)},e}();Rs(hl.prototype,{_time:0,_start:0,_end:0,_tTime:0,_tDur:0,_dirty:0,_repeat:0,_yoyo:!1,parent:null,_initted:!1,_rDelay:0,_ts:1,_dp:0,ratio:0,_zTime:-q,_prom:0,_ps:!1,_rts:1});var gl=function(e){wo(t,e);function t(t,n){var r;return t===void 0&&(t={}),r=e.call(this,t)||this,r.labels={},r.smoothChildTiming=!!t.smoothChildTiming,r.autoRemoveChildren=!!t.autoRemoveChildren,r._sort=Vo(t.sortChildren),ts&&ic(t.parent||ts,Co(r),n),t.reversed&&r.reverse(),t.paused&&r.paused(!0),t.scrollTrigger&&ac(Co(r),t.scrollTrigger),r}var n=t.prototype;return n.to=function(e,t,n){return hc(0,arguments,this),this},n.from=function(e,t,n){return hc(1,arguments,this),this},n.fromTo=function(e,t,n,r){return hc(2,arguments,this),this},n.set=function(e,t,n){return t.duration=0,t.parent=this,Us(t).repeatDelay||(t.repeat=0),t.immediateRender=!!t.immediateRender,new Al(e,t,mc(this,n),1),this},n.call=function(e,t,n){return ic(this,Al.delayedCall(0,e,t),n)},n.staggerTo=function(e,t,n,r,i,a,o){return n.duration=t,n.stagger=n.stagger||r,n.onComplete=a,n.onCompleteParams=o,n.parent=this,new Al(e,n,mc(this,i)),this},n.staggerFrom=function(e,t,n,r,i,a,o){return n.runBackwards=1,Us(n).immediateRender=Vo(n.immediateRender),this.staggerTo(e,t,n,r,i,a,o)},n.staggerFromTo=function(e,t,n,r,i,a,o,s){return r.startAt=n,Us(r).immediateRender=Vo(r.immediateRender),this.staggerTo(e,t,r,i,a,o,s)},n.render=function(e,t,n){var r=this._time,i=this._dirty?this.totalDuration():this._tDur,a=this._dur,o=e<=0?0:As(e),s=this._zTime<0!=e<0&&(this._initted||!a),c,l,u,d,f,p,m,h,g,_,v,y;if(this!==ts&&o>i&&e>=0&&(o=i),o!==this._tTime||n||s){if(r!==this._time&&a&&(o+=this._time-r,e+=this._time-r),c=o,g=this._start,h=this._ts,p=!h,s&&(a||(r=this._zTime),(e||!t)&&(this._zTime=e)),this._repeat){if(v=this._yoyo,f=a+this._rDelay,this._repeat<-1&&e<0)return this.totalTime(f*100+e,t,n);if(c=As(o%f),o===i?(d=this._repeat,c=a):(_=As(o/f),d=~~_,d&&d===_&&(c=a,d--),c>a&&(c=a)),_=$s(this._tTime,f),!r&&this._tTime&&_!==d&&this._tTime-_*f-this._dur<=0&&(_=d),v&&d&1&&(c=a-c,y=1),d!==_&&!this._lock){var b=v&&_&1,x=b===(v&&d&1);if(d<_&&(b=!b),r=b?0:o%a?a:o,this._lock=1,this.render(r||(y?0:As(d*f)),t,!a)._lock=0,this._tTime=o,!t&&this.parent&&Bc(this,`onRepeat`),this.vars.repeatRefresh&&!y&&(this.invalidate()._lock=1,_=d),r&&r!==this._time||p!==!this._ts||this.vars.onRepeat&&!this.parent&&!this._act||(a=this._dur,i=this._tDur,x&&(this._lock=2,r=b?a:-1e-4,this.render(r,!0),this.vars.repeatRefresh&&!y&&this.invalidate()),this._lock=0,!this._ts&&!p))return this}}if(this._hasPause&&!this._forcing&&this._lock<2&&(m=uc(this,As(r),As(c)),m&&(o-=c-(c=m._start))),this._tTime=o,this._time=c,this._act=!!h,this._initted||(this._onUpdate=this.vars.onUpdate,this._initted=1,this._zTime=e,r=0),!r&&o&&a&&!t&&!_&&(Bc(this,`onStart`),this._tTime!==o))return this;if(c>=r&&e>=0)for(l=this._first;l;){if(u=l._next,(l._act||c>=l._start)&&l._ts&&m!==l){if(l.parent!==this)return this.render(e,t,n);if(l.render(l._ts>0?(c-l._start)*l._ts:(l._dirty?l.totalDuration():l._tDur)+(c-l._start)*l._ts,t,n),c!==this._time||!this._ts&&!p){m=0,u&&(o+=this._zTime=-q);break}}l=u}else{l=this._last;for(var S=e<0?e:c;l;){if(u=l._prev,(l._act||S<=l._end)&&l._ts&&m!==l){if(l.parent!==this)return this.render(e,t,n);if(l.render(l._ts>0?(S-l._start)*l._ts:(l._dirty?l.totalDuration():l._tDur)+(S-l._start)*l._ts,t,n||K&&Ps(l)),c!==this._time||!this._ts&&!p){m=0,u&&(o+=this._zTime=S?-q:q);break}}l=u}}if(m&&!t&&(this.pause(),m.render(c>=r?0:-q)._zTime=c>=r?1:-1,this._ts))return this._start=g,tc(this),this.render(e,t,n);this._onUpdate&&!t&&Bc(this,`onUpdate`,!0),(o===i&&this._tTime>=this.totalDuration()||!o&&r)&&(g===this._start||Math.abs(h)!==Math.abs(this._ts))&&(this._lock||((e||!a)&&(o===i&&this._ts>0||!o&&this._ts<0)&&qs(this,1),!t&&!(e<0&&!r)&&(o||r||!i)&&(Bc(this,o===i&&e>=0?`onComplete`:`onReverseComplete`,!0),this._prom&&!(o<i&&this.timeScale()>0)&&this._prom())))}return this},n.add=function(e,t){var n=this;if(Ro(t)||(t=mc(this,t,e)),!(e instanceof hl)){if(Go(e))return e.forEach(function(e){return n.add(e,t)}),this;if(Io(e))return this.addLabel(e,t);if(Lo(e))e=Al.delayedCall(0,e);else return this}return this===e?this:ic(this,e,t)},n.getChildren=function(e,t,n,r){e===void 0&&(e=!0),t===void 0&&(t=!0),n===void 0&&(n=!0),r===void 0&&(r=-ko);for(var i=[],a=this._first;a;)a._start>=r&&(a instanceof Al?t&&i.push(a):(n&&i.push(a),e&&i.push.apply(i,a.getChildren(!0,t,n)))),a=a._next;return i},n.getById=function(e){for(var t=this.getChildren(1,1,1),n=t.length;n--;)if(t[n].vars.id===e)return t[n]},n.remove=function(e){return Io(e)?this.removeLabel(e):Lo(e)?this.killTweensOf(e):(e.parent===this&&Ks(this,e),e===this._recent&&(this._recent=this._last),Js(this))},n.totalTime=function(t,n){return arguments.length?(this._forcing=1,!this._dp&&this._ts&&(this._start=As(tl.time-(this._ts>0?t/this._ts:(this.totalDuration()-t)/-this._ts))),e.prototype.totalTime.call(this,t,n),this._forcing=0,this):this._tTime},n.addLabel=function(e,t){return this.labels[e]=mc(this,t),this},n.removeLabel=function(e){return delete this.labels[e],this},n.addPause=function(e,t,n){var r=Al.delayedCall(0,t||fs,n);return r.data=`isPause`,this._hasPause=1,ic(this,r,mc(this,e))},n.removePause=function(e){var t=this._first;for(e=mc(this,e);t;)t._start===e&&t.data===`isPause`&&qs(t),t=t._next},n.killTweensOf=function(e,t,n){for(var r=this.getTweensOf(e,n),i=r.length;i--;)xl!==r[i]&&r[i].kill(e,t);return this},n.getTweensOf=function(e,t){for(var n=[],r=Cc(e),i=this._first,a=Ro(t),o;i;)i instanceof Al?Ms(i._targets,r)&&(a?(!xl||i._initted&&i._ts)&&i.globalTime(0)<=t&&i.globalTime(i.totalDuration())>t:!t||i.isActive())&&n.push(i):(o=i.getTweensOf(r,t)).length&&n.push.apply(n,o),i=i._next;return n},n.tweenTo=function(e,t){t||={};var n=this,r=mc(n,e),i=t,a=i.startAt,o=i.onStart,s=i.onStartParams,c=i.immediateRender,l,u=Al.to(n,Rs({ease:t.ease||`none`,lazy:!1,immediateRender:!1,time:r,overwrite:`auto`,duration:t.duration||Math.abs((r-(a&&`time`in a?a.time:n._time))/n.timeScale())||q,onStart:function(){if(n.pause(),!l){var e=t.duration||Math.abs((r-(a&&`time`in a?a.time:n._time))/n.timeScale());u._dur!==e&&dc(u,e,0,1).render(u._time,!0,!0),l=1}o&&o.apply(u,s||[])}},t));return c?u.render(0):u},n.tweenFromTo=function(e,t,n){return this.tweenTo(t,Rs({startAt:{time:mc(this,e)}},n))},n.recent=function(){return this._recent},n.nextLabel=function(e){return e===void 0&&(e=this._time),zc(this,mc(this,e))},n.previousLabel=function(e){return e===void 0&&(e=this._time),zc(this,mc(this,e),1)},n.currentLabel=function(e){return arguments.length?this.seek(e,!0):this.previousLabel(this._time+q)},n.shiftChildren=function(e,t,n){n===void 0&&(n=0);var r=this._first,i=this.labels,a;for(e=As(e);r;)r._start>=n&&(r._start+=e,r._end+=e),r=r._next;if(t)for(a in i)i[a]>=n&&(i[a]+=e);return Js(this)},n.invalidate=function(t){var n=this._first;for(this._lock=0;n;)n.invalidate(t),n=n._next;return e.prototype.invalidate.call(this,t)},n.clear=function(e){e===void 0&&(e=!0);for(var t=this._first,n;t;)n=t._next,this.remove(t),t=n;return this._dp&&(this._time=this._tTime=this._pTime=0),e&&(this.labels={}),Js(this)},n.totalDuration=function(e){var t=0,n=this,r=n._last,i=ko,a,o,s;if(arguments.length)return n.timeScale((n._repeat<0?n.duration():n.totalDuration())/(n.reversed()?-e:e));if(n._dirty){for(s=n.parent;r;)a=r._prev,r._dirty&&r.totalDuration(),o=r._start,o>i&&n._sort&&r._ts&&!n._lock?(n._lock=1,ic(n,r,o-r._delay,1)._lock=0):i=o,o<0&&r._ts&&(t-=o,(!s&&!n._dp||s&&s.smoothChildTiming)&&(n._start+=As(o/n._ts),n._time-=o,n._tTime-=o),n.shiftChildren(-o,!1,-1/0),i=0),r._end>t&&r._ts&&(t=r._end),r=a;dc(n,n===ts&&n._time>t?n._time:t,1,1),n._dirty=0}return n._tDur},t.updateRoot=function(e){if(ts._ts&&(Fs(ts,ec(e,ts)),ys=tl.frame),tl.frame>=Ss){Ss+=To.autoSleep||120;var t=ts._first;if((!t||!t._ts)&&To.autoSleep&&tl._listeners.length<2){for(;t&&!t._ts;)t=t._next;t||tl.sleep()}}},t}(hl);Rs(gl.prototype,{_lock:0,_hasPause:0,_forcing:0});var _l=function(e,t,n,r,i,a,o){var s=new Vl(this._pt,e,t,0,1,X,null,i),c=0,l=0,u,d,f,p,m,h,g,_;for(s.b=n,s.e=r,n+=``,r+=``,(g=~r.indexOf(`random(`))&&(r=Ic(r)),a&&(_=[n,r],a(_,e,t),n=_[0],r=_[1]),d=n.match(Zo)||[];u=Zo.exec(r);)p=u[0],m=r.substring(c,u.index),f?f=(f+1)%5:m.substr(-5)===`rgba(`&&(f=1),p!==d[l++]&&(h=parseFloat(d[l-1])||0,s._pt={_next:s._pt,p:m||l===1?m:`,`,s:h,c:p.charAt(1)===`=`?js(h,p)-h:parseFloat(p)-h,m:f&&f<4?Math.round:0},c=Zo.lastIndex);return s.c=c<r.length?r.substring(c,r.length):``,s.fp=o,(Qo.test(r)||g)&&(s.e=0),this._pt=s,s},vl=function(e,t,n,r,i,a,o,s,c,l){Lo(r)&&(r=r(i||0,e,a));var u=e[t],d=n===`get`?Lo(u)?c?e[t.indexOf(`set`)||!Lo(e[`get`+t.substr(3)])?t:`get`+t.substr(3)](c):e[t]():u:n,f=Lo(u)?c?Nl:Ml:jl,p;if(Io(r)&&(~r.indexOf(`random(`)&&(r=Ic(r)),r.charAt(1)===`=`&&(p=js(d,r)+(vc(d)||0),(p||p===0)&&(r=p))),!l||d!==r||Sl)return!isNaN(d*r)&&r!==``?(p=new Vl(this._pt,e,t,+d||0,r-(d||0),typeof u==`boolean`?Il:Y,0,f),c&&(p.fp=c),o&&p.modifier(o,this,e),this._pt=p):(!u&&!(t in e)&&ls(t,r),_l.call(this,e,t,d,r,f,s||To.stringFilter,c))},yl=function(e,t,n,r,i){if(Lo(e)&&(e=Dl(e,i,t,n,r)),!Bo(e)||e.style&&e.nodeType||Go(e)||Wo(e))return Io(e)?Dl(e,i,t,n,r):e;var a={},o;for(o in e)a[o]=Dl(e[o],i,t,n,r);return a},bl=function(e,t,n,r,i,a){var o,s,c,l;if(bs[e]&&(o=new bs[e]).init(i,o.rawVars?t[e]:yl(t[e],r,i,a,n),n,r,a)!==!1&&(n._pt=s=new Vl(n._pt,i,e,0,1,o.render,o,0,o.priority),n!==Hc))for(c=n._ptLookup[n._targets.indexOf(i)],l=o._props.length;l--;)c[o._props[l]]=s;return o},xl,Sl,Cl=function e(t,n,r){var i=t.vars,a=i.ease,o=i.startAt,s=i.immediateRender,c=i.lazy,l=i.onUpdate,u=i.runBackwards,d=i.yoyoEase,f=i.keyframes,p=i.autoRevert,m=t._dur,h=t._startAt,g=t._targets,_=t.parent,v=_&&_.data===`nested`?_.vars.targets:g,y=t._overwrite===`auto`&&!Do,b=t.timeline,x=i.easeReverse||d,S,C,w,T,E,D,O,k,A,j,M,N,P;if(b&&(!f||!a)&&(a=`none`),t._ease=ll(a,Eo.ease),t._rEase=x&&(ll(x)||t._ease),t._from=!b&&!!i.runBackwards,t._from&&(t.ratio=1),!b||f&&!i.stagger){if(k=g[0]?Es(g[0]).harness:0,N=k&&i[k.prop],S=Hs(i,gs),h&&(h._zTime<0&&h.progress(1),n<0&&u&&s&&!p?h.render(-1,!0):h.revert(u&&m?ms:ps),h._lazy=0),o){if(qs(t._startAt=Al.set(g,Rs({data:`isStart`,overwrite:!1,parent:_,immediateRender:!0,lazy:!h&&Vo(c),startAt:null,delay:0,onUpdate:l&&function(){return Bc(t,`onUpdate`)},stagger:0},o))),t._startAt._dp=0,t._startAt._sat=t,n<0&&(K||!s&&!p)&&t._startAt.revert(ms),s&&m&&n<=0&&r<=0){n&&(t._zTime=n);return}}else if(u&&m&&!h){if(n&&(s=!1),w=Rs({overwrite:!1,data:`isFromStart`,lazy:s&&!h&&Vo(c),immediateRender:s,stagger:0,parent:_},S),N&&(w[k.prop]=N),qs(t._startAt=Al.set(g,w)),t._startAt._dp=0,t._startAt._sat=t,n<0&&(K?t._startAt.revert(ms):t._startAt.render(-1,!0)),t._zTime=n,!s)e(t._startAt,q,q);else if(!n)return}for(t._pt=t._ptCache=0,c=m&&Vo(c)||c&&!m,C=0;C<g.length;C++){if(E=g[C],O=E._gsap||Ts(g)[C]._gsap,t._ptLookup[C]=j={},vs[O.id]&&_s.length&&Ns(),M=v===g?C:v.indexOf(E),k&&(A=new k).init(E,N||S,t,M,v)!==!1&&(t._pt=T=new Vl(t._pt,E,A.name,0,1,A.render,A,0,A.priority),A._props.forEach(function(e){j[e]=T}),A.priority&&(D=1)),!k||N)for(w in S)bs[w]&&(A=bl(w,S,t,M,E,v))?A.priority&&(D=1):j[w]=T=vl.call(t,E,w,`get`,S[w],M,v,0,i.stringFilter);t._op&&t._op[C]&&t.kill(E,t._op[C]),y&&t._pt&&(xl=t,ts.killTweensOf(E,j,t.globalTime(n)),P=!t.parent,xl=0),t._pt&&c&&(vs[O.id]=1)}D&&Bl(t),t._onInit&&t._onInit(t)}t._onUpdate=l,t._initted=(!t._op||t._pt)&&!P,f&&n<=0&&b.render(ko,!0,!0)},wl=function(e,t,n,r,i,a,o,s){var c=(e._pt&&e._ptCache||(e._ptCache={}))[t],l,u,d,f;if(!c)for(c=e._ptCache[t]=[],d=e._ptLookup,f=e._targets.length;f--;){if(l=d[f][t],l&&l.d&&l.d._pt)for(l=l.d._pt;l&&l.p!==t&&l.fp!==t;)l=l._next;if(!l)return Sl=1,e.vars[t]=`+=0`,Cl(e,o),Sl=0,s?us(t+` not eligible for reset. Try splitting into individual properties`):1;c.push(l)}for(f=c.length;f--;)u=c[f],l=u._pt||u,l.s=(r||r===0)&&!i?r:l.s+(r||0)+a*l.c,l.c=n-l.s,u.e&&(u.e=ks(n)+vc(u.e)),u.b&&(u.b=l.s+vc(u.b))},Tl=function(e,t){var n=e[0]?Es(e[0]).harness:0,r=n&&n.aliases,i,a,o,s;if(!r)return t;for(a in i=Bs({},t),r)if(a in i)for(s=r[a].split(`,`),o=s.length;o--;)i[s[o]]=i[a];return i},El=function(e,t,n,r){var i=t.ease||r||`power1.inOut`,a,o;if(Go(t))o=n[e]||(n[e]=[]),t.forEach(function(e,n){return o.push({t:n/(t.length-1)*100,v:e,e:i})});else for(a in t)o=n[a]||(n[a]=[]),a===`ease`||o.push({t:parseFloat(e),v:t[a],e:i})},Dl=function(e,t,n,r,i){return Lo(e)?e.call(t,n,r,i):Io(e)&&~e.indexOf(`random(`)?Ic(e):e},Ol=ws+`repeat,repeatDelay,yoyo,repeatRefresh,yoyoEase,easeReverse,autoRevert`,kl={};Os(Ol+`,id,stagger,delay,duration,paused,scrollTrigger`,function(e){return kl[e]=1}),Ol=Ol.split(`,`);var Al=function(e){wo(t,e);function t(t,n,r,i){var a;typeof n==`number`&&(r.duration=n,n=r,r=null),a=e.call(this,i?n:Us(n))||this;var o=a.vars,s=o.duration,c=o.delay,l=o.immediateRender,u=o.stagger,d=o.overwrite,f=o.keyframes,p=o.defaults,m=o.scrollTrigger,h=n.parent||ts,g=(Go(t)||Wo(t)?Ro(t[0]):`length`in n)?[t]:Cc(t),_,v,y,b,x,S,C,w;if(a._targets=g.length?Ts(g):us(`GSAP target `+t+` not found. https://gsap.com`,!To.nullTargetWarn)||[],a._ptLookup=[],a._overwrite=d,f||u||Uo(s)||Uo(c)){n=a.vars;var T=n.easeReverse||n.yoyoEase;if(_=a.timeline=new gl({data:`nested`,defaults:p||{},targets:h&&h.data===`nested`?h.vars.targets:g}),_.kill(),_.parent=_._dp=Co(a),_._start=0,u||Uo(s)||Uo(c)){if(b=g.length,C=u&&Ec(u),Bo(u))for(x in u)~Ol.indexOf(x)&&(w||={},w[x]=u[x]);for(v=0;v<b;v++)y=Hs(n,kl),y.stagger=0,T&&(y.easeReverse=T),w&&Bs(y,w),S=g[v],y.duration=+Dl(s,Co(a),v,S,g),y.delay=(+Dl(c,Co(a),v,S,g)||0)-a._delay,!u&&b===1&&y.delay&&(a._delay=c=y.delay,a._start+=c,y.delay=0),_.to(S,y,C?C(v,S,g):0),_._ease=J.none;_.duration()?s=c=0:a.timeline=0}else if(f){Us(Rs(_.vars.defaults,{ease:`none`})),_._ease=ll(f.ease||n.ease||`none`);var E=0,D,O,k;if(Go(f))f.forEach(function(e){return _.to(g,e,`>`)}),_.duration();else{for(x in y={},f)x===`ease`||x===`easeEach`||El(x,f[x],y,f.easeEach);for(x in y)for(D=y[x].sort(function(e,t){return e.t-t.t}),E=0,v=0;v<D.length;v++)O=D[v],k={ease:O.e,duration:(O.t-(v?D[v-1].t:0))/100*s},k[x]=O.v,_.to(g,k,E),E+=k.duration;_.duration()<s&&_.to({},{duration:s-_.duration()})}}s||a.duration(s=_.duration())}else a.timeline=0;return d===!0&&!Do&&(xl=Co(a),ts.killTweensOf(g),xl=0),ic(h,Co(a),r),n.reversed&&a.reverse(),n.paused&&a.paused(!0),(l||!s&&!f&&a._start===As(h._time)&&Vo(l)&&Zs(Co(a))&&h.data!==`nested`)&&(a._tTime=-q,a.render(Math.max(0,-c)||0)),m&&ac(Co(a),m),a}var n=t.prototype;return n.render=function(e,t,n){var r=this._time,i=this._tDur,a=this._dur,o=e<0,s=e>i-q&&!o?i:e<q?0:e,c,l,u,d,f,p,m,h;if(!a)lc(this,e,t,n);else if(s!==this._tTime||!e||n||!this._initted&&this._tTime||this._startAt&&this._zTime<0!==o||this._lazy){if(c=s,h=this.timeline,this._repeat){if(d=a+this._rDelay,this._repeat<-1&&o)return this.totalTime(d*100+e,t,n);if(c=As(s%d),s===i?(u=this._repeat,c=a):(f=As(s/d),u=~~f,u&&u===f?(c=a,u--):c>a&&(c=a)),p=this._yoyo&&u&1,p&&(c=a-c),f=$s(this._tTime,d),c===r&&!n&&this._initted&&u===f)return this._tTime=s,this;u!==f&&this.vars.repeatRefresh&&!p&&!this._lock&&c!==d&&this._initted&&(this._lock=n=1,this.render(As(d*u),!0).invalidate()._lock=0)}if(!this._initted){if(oc(this,o?e:c,n,t,s))return this._tTime=0,this;if(r!==this._time&&!(n&&this.vars.repeatRefresh&&u!==f))return this;if(a!==this._dur)return this.render(e,t,n)}if(this._rEase){var g=c<r;if(g!==this._inv){var _=g?r:a-r;this._inv=g,this._from&&(this.ratio=1-this.ratio),this._invRatio=this.ratio,this._invTime=r,this._invRecip=_?(g?-1:1)/_:0,this._invScale=g?-this.ratio:1-this.ratio,this._invEase=g?this._rEase:this._ease}this.ratio=m=this._invRatio+this._invScale*this._invEase((c-this._invTime)*this._invRecip)}else this.ratio=m=this._ease(c/a);if(this._from&&(this.ratio=m=1-m),this._tTime=s,this._time=c,!this._act&&this._ts&&(this._act=1,this._lazy=0),!r&&s&&!t&&!f&&(Bc(this,`onStart`),this._tTime!==s))return this;for(l=this._pt;l;)l.r(m,l.d),l=l._next;h&&h.render(e<0?e:h._dur*h._ease(c/this._dur),t,n)||this._startAt&&(this._zTime=e),this._onUpdate&&!t&&(o&&Xs(this,e,t,n),Bc(this,`onUpdate`)),this._repeat&&u!==f&&this.vars.onRepeat&&!t&&this.parent&&Bc(this,`onRepeat`),(s===this._tDur||!s)&&this._tTime===s&&(o&&!this._onUpdate&&Xs(this,e,!0,!0),(e||!a)&&(s===this._tDur&&this._ts>0||!s&&this._ts<0)&&qs(this,1),!t&&(!o||r)&&(s||r||p)&&(Bc(this,s===i?`onComplete`:`onReverseComplete`,!0),this._prom&&!(s<i&&this.timeScale()>0)&&this._prom()))}return this},n.targets=function(){return this._targets},n.invalidate=function(t){return(!t||!this.vars.runBackwards)&&(this._startAt=0),this._pt=this._op=this._onUpdate=this._lazy=this.ratio=0,this._ptLookup=[],this.timeline&&this.timeline.invalidate(t),e.prototype.invalidate.call(this,t)},n.resetTo=function(e,t,n,r,i){el||tl.wake(),this._ts||this.play();var a=Math.min(this._dur,(this._dp._time-this._start)*this._ts),o;return this._initted||Cl(this,a),o=this._ease(a/this._dur),wl(this,e,t,n,r,o,a,i)?this.resetTo(e,t,n,r,1):(nc(this,0),this.parent||Gs(this._dp,this,`_first`,`_last`,this._dp._sort?`_start`:0),this.render(0))},n.kill=function(e,t){if(t===void 0&&(t=`all`),!e&&(!t||t===`all`))return this._lazy=this._pt=0,this.parent?Vc(this):this.scrollTrigger&&this.scrollTrigger.kill(!!K),this;if(this.timeline){var n=this.timeline.totalDuration();return this.timeline.killTweensOf(e,t,xl&&xl.vars.overwrite!==!0)._first||Vc(this),this.parent&&n!==this.timeline.totalDuration()&&dc(this,this._dur*this.timeline._tDur/n,0,1),this}var r=this._targets,i=e?Cc(e):r,a=this._ptLookup,o=this._pt,s,c,l,u,d,f,p;if((!t||t===`all`)&&Ws(r,i))return t===`all`&&(this._pt=0),Vc(this);for(s=this._op=this._op||[],t!==`all`&&(Io(t)&&(d={},Os(t,function(e){return d[e]=1}),t=d),t=Tl(r,t)),p=r.length;p--;)if(~i.indexOf(r[p]))for(d in c=a[p],t===`all`?(s[p]=t,u=c,l={}):(l=s[p]=s[p]||{},u=t),u)f=c&&c[d],f&&((!(`kill`in f.d)||f.d.kill(d)===!0)&&Ks(this,f,`_pt`),delete c[d]),l!==`all`&&(l[d]=1);return this._initted&&!this._pt&&o&&Vc(this),this},t.to=function(e,n){return new t(e,n,arguments[2])},t.from=function(e,t){return hc(1,arguments)},t.delayedCall=function(e,n,r,i){return new t(n,0,{immediateRender:!1,lazy:!1,overwrite:!1,delay:e,onComplete:n,onReverseComplete:n,onCompleteParams:r,onReverseCompleteParams:r,callbackScope:i})},t.fromTo=function(e,t,n){return hc(2,arguments)},t.set=function(e,n){return n.duration=0,n.repeatDelay||(n.repeat=0),new t(e,n)},t.killTweensOf=function(e,t,n){return ts.killTweensOf(e,t,n)},t}(hl);Rs(Al.prototype,{_targets:[],_lazy:0,_startAt:0,_op:0,_onInit:0}),Os(`staggerTo,staggerFrom,staggerFromTo`,function(e){Al[e]=function(){var t=new gl,n=bc.call(arguments,0);return n.splice(e===`staggerFromTo`?5:4,0,0),t[e].apply(t,n)}});var jl=function(e,t,n){return e[t]=n},Ml=function(e,t,n){return e[t](n)},Nl=function(e,t,n,r){return e[t](r.fp,n)},Pl=function(e,t,n){return e.setAttribute(t,n)},Fl=function(e,t){return Lo(e[t])?Ml:zo(e[t])&&e.setAttribute?Pl:jl},Y=function(e,t){return t.set(t.t,t.p,Math.round((t.s+t.c*e)*1e6)/1e6,t)},Il=function(e,t){return t.set(t.t,t.p,!!(t.s+t.c*e),t)},X=function(e,t){var n=t._pt,r=``;if(!e&&t.b)r=t.b;else if(e===1&&t.e)r=t.e;else{for(;n;)r=n.p+(n.m?n.m(n.s+n.c*e):Math.round((n.s+n.c*e)*1e4)/1e4)+r,n=n._next;r+=t.c}t.set(t.t,t.p,r,t)},Z=function(e,t){for(var n=t._pt;n;)n.r(e,n.d),n=n._next},Ll=function(e,t,n,r){for(var i=this._pt,a;i;)a=i._next,i.p===r&&i.modifier(e,t,n),i=a},Rl=function(e){for(var t=this._pt,n,r;t;)r=t._next,t.p===e&&!t.op||t.op===e?Ks(this,t,`_pt`):t.dep||(n=1),t=r;return!n},zl=function(e,t,n,r){r.mSet(e,t,r.m.call(r.tween,n,r.mt),r)},Bl=function(e){for(var t=e._pt,n,r,i,a;t;){for(n=t._next,r=i;r&&r.pr>t.pr;)r=r._next;(t._prev=r?r._prev:a)?t._prev._next=t:i=t,(t._next=r)?r._prev=t:a=t,t=n}e._pt=i},Vl=function(){function e(e,t,n,r,i,a,o,s,c){this.t=t,this.s=r,this.c=i,this.p=n,this.r=a||Y,this.d=o||this,this.set=s||jl,this.pr=c||0,this._next=e,e&&(e._prev=this)}var t=e.prototype;return t.modifier=function(e,t,n){this.mSet=this.mSet||this.set,this.set=zl,this.m=e,this.mt=n,this.tween=t},e}();Os(ws+`parent,duration,ease,delay,overwrite,runBackwards,startAt,yoyo,immediateRender,repeat,repeatDelay,data,paused,reversed,lazy,callbackScope,stringFilter,id,yoyoEase,stagger,inherit,repeatRefresh,keyframes,autoRevert,scrollTrigger,easeReverse`,function(e){return gs[e]=1}),as.TweenMax=as.TweenLite=Al,as.TimelineLite=as.TimelineMax=gl,ts=new gl({sortChildren:!1,defaults:Eo,autoRemoveChildren:!0,id:`root`,smoothChildTiming:!0}),To.stringFilter=$c;var Hl=[],Ul={},Wl=[],Gl=0,Kl=0,ql=function(e){return(Ul[e]||Wl).map(function(e){return e()})},Jl=function(){var e=Date.now(),t=[];e-Gl>2&&(ql(`matchMediaInit`),Hl.forEach(function(e){var n=e.queries,r=e.conditions,i,a,o,s;for(a in n)i=ns.matchMedia(n[a]).matches,i&&(o=1),i!==r[a]&&(r[a]=i,s=1);s&&(e.revert(),o&&t.push(e))}),ql(`matchMediaRevert`),t.forEach(function(e){return e.onMatch(e,function(t){return e.add(null,t)})}),Gl=e,ql(`matchMedia`))},Yl=function(){function e(e,t){this.selector=t&&wc(t),this.data=[],this._r=[],this.isReverted=!1,this.id=Kl++,e&&this.add(e)}var t=e.prototype;return t.add=function(e,t,n){Lo(e)&&(n=t,t=e,e=Lo);var r=this,i=function(){var e=Oo,i=r.selector,a;return e&&e!==r&&e.data.push(r),n&&(r.selector=wc(n)),Oo=r,a=t.apply(r,arguments),Lo(a)&&r._r.push(a),Oo=e,r.selector=i,r.isReverted=!1,a};return r.last=i,e===Lo?i(r,function(e){return r.add(null,e)}):e?r[e]=i:i},t.ignore=function(e){var t=Oo;Oo=null,e(this),Oo=t},t.getTweens=function(){var t=[];return this.data.forEach(function(n){return n instanceof e?t.push.apply(t,n.getTweens()):n instanceof Al&&!(n.parent&&n.parent.data===`nested`)&&t.push(n)}),t},t.clear=function(){this._r.length=this.data.length=0},t.kill=function(e,t){var n=this;if(e?(function(){for(var t=n.getTweens(),r=n.data.length,i;r--;)i=n.data[r],i.data===`isFlip`&&(i.revert(),i.getChildren(!0,!0,!1).forEach(function(e){return t.splice(t.indexOf(e),1)}));for(t.map(function(e){return{g:e._dur||e._delay||e._sat&&!e._sat.vars.immediateRender?e.globalTime(0):-1/0,t:e}}).sort(function(e,t){return t.g-e.g||-1/0}).forEach(function(t){return t.t.revert(e)}),r=n.data.length;r--;)i=n.data[r],i instanceof gl?i.data!==`nested`&&(i.scrollTrigger&&i.scrollTrigger.revert(),i.kill()):!(i instanceof Al)&&i.revert&&i.revert(e);n._r.forEach(function(t){return t(e,n)}),n.isReverted=!0})():this.data.forEach(function(e){return e.kill&&e.kill()}),this.clear(),t){for(var r=Hl.length;r--;)Hl[r].id===this.id&&Hl.splice(r,1);this._mqs&&this._mqs.forEach(function(e){return e.removeListener?e.removeListener(Jl):e.removeEventListener(`change`,Jl)}),this._mqs=null}},t.revert=function(e){this.kill(e||{})},e}(),Xl=function(){function e(e){this.contexts=[],this.scope=e,Oo&&Oo.data.push(this)}var t=e.prototype;return t.add=function(e,t,n){Bo(e)||(e={matches:e});var r=new Yl(0,n||this.scope),i=r.conditions={},a,o,s;for(o in Oo&&!r.selector&&(r.selector=Oo.selector),this.contexts.push(r),t=r.add(`onMatch`,t),r.queries=e,e)o===`all`?s=1:(a=ns.matchMedia(e[o]),a&&(Hl.indexOf(r)<0&&Hl.push(r),(i[o]=a.matches)&&(s=1),a.addListener?a.addListener(Jl):a.addEventListener(`change`,Jl),(r._mqs||=[]).push(a)));return s&&t(r,function(e){return r.add(null,e)}),this},t.revert=function(e){this.kill(e||{})},t.kill=function(e){this.contexts.forEach(function(t){return t.kill(e,!0)})},e}(),Zl={registerPlugin:function(){[...arguments].forEach(function(e){return Wc(e)})},timeline:function(e){return new gl(e)},getTweensOf:function(e,t){return ts.getTweensOf(e,t)},getProperty:function(e,t,n,r){Io(e)&&(e=Cc(e)[0]);var i=Es(e||{}).get,a=n?Ls:Is;return n===`native`&&(n=``),e&&(t?a((bs[t]&&bs[t].get||i)(e,t,n,r)):function(t,n,r){return a((bs[t]&&bs[t].get||i)(e,t,n,r))})},quickSetter:function(e,t,n){if(e=Cc(e),e.length>1){var r=e.map(function(e){return tu.quickSetter(e,t,n)}),i=r.length;return function(e){for(var t=i;t--;)r[t](e)}}e=e[0]||{};var a=bs[t],o=Es(e),s=o.harness&&(o.harness.aliases||{})[t]||t,c=a?function(t){var r=new a;Hc._pt=0,r.init(e,n?t+n:t,Hc,0,[e]),r.render(1,r),Hc._pt&&Z(1,Hc)}:o.set(e,s);return a?c:function(t){return c(e,s,n?t+n:t,o,1)}},quickTo:function(e,t,n){var r,i=tu.to(e,Rs((r={},r[t]=`+=0.1`,r.paused=!0,r.stagger=0,r),n||{})),a=function(e,n,r){return i.resetTo(t,e,n,r)};return a.tween=i,a},isTweening:function(e){return ts.getTweensOf(e,!0).length>0},defaults:function(e){return e&&e.ease&&(e.ease=ll(e.ease,Eo.ease)),Vs(Eo,e||{})},config:function(e){return Vs(To,e||{})},registerEffect:function(e){var t=e.name,n=e.effect,r=e.plugins,i=e.defaults,a=e.extendTimeline;(r||``).split(`,`).forEach(function(e){return e&&!bs[e]&&!as[e]&&us(t+` effect requires `+e+` plugin.`)}),xs[t]=function(e,t,r){return n(Cc(e),Rs(t||{},i),r)},a&&(gl.prototype[t]=function(e,n,r){return this.add(xs[t](e,Bo(n)?n:(r=n)&&{},this),r)})},registerEase:function(e,t){J[e]=ll(t)},parseEase:function(e,t){return arguments.length?ll(e,t):J},getById:function(e){return ts.getById(e)},exportRoot:function(e,t){e===void 0&&(e={});var n=new gl(e),r,i;for(n.smoothChildTiming=Vo(e.smoothChildTiming),ts.remove(n),n._dp=0,n._time=n._tTime=ts._time,r=ts._first;r;)i=r._next,(t||!(!r._dur&&r instanceof Al&&r.vars.onComplete===r._targets[0]))&&ic(n,r,r._start-r._delay),r=i;return ic(ts,n,0),n},context:function(e,t){return e?new Yl(e,t):Oo},matchMedia:function(e){return new Xl(e)},matchMediaRefresh:function(){return Hl.forEach(function(e){var t=e.conditions,n,r;for(r in t)t[r]&&(t[r]=!1,n=1);n&&e.revert()})||Jl()},addEventListener:function(e,t){var n=Ul[e]||(Ul[e]=[]);~n.indexOf(t)||n.push(t)},removeEventListener:function(e,t){var n=Ul[e],r=n&&n.indexOf(t);r>=0&&n.splice(r,1)},utils:{wrap:Pc,wrapYoyo:Fc,distribute:Ec,random:kc,snap:Oc,normalize:Mc,getUnit:vc,clamp:yc,splitColor:Jc,toArray:Cc,selector:wc,mapRange:Lc,pipe:Ac,unitize:jc,interpolate:Rc,shuffle:Tc},install:cs,effects:xs,ticker:tl,updateRoot:gl.updateRoot,plugins:bs,globalTimeline:ts,core:{PropTween:Vl,globals:ds,Tween:Al,Timeline:gl,Animation:hl,getCache:Es,_removeLinkedListItem:Ks,reverting:function(){return K},context:function(e){return e&&Oo&&(Oo.data.push(e),e._ctx=Oo),Oo},suppressOverwrites:function(e){return Do=e}}};Os(`to,from,fromTo,delayedCall,set,killTweensOf`,function(e){return Zl[e]=Al[e]}),tl.add(gl.updateRoot),Hc=Zl.to({},{duration:0});var Ql=function(e,t){for(var n=e._pt;n&&n.p!==t&&n.op!==t&&n.fp!==t;)n=n._next;return n},$l=function(e,t){var n=e._targets,r,i,a;for(r in t)for(i=n.length;i--;)a=e._ptLookup[i][r],(a&&=a.d)&&(a._pt&&(a=Ql(a,r)),a&&a.modifier&&a.modifier(t[r],e,n[i],r))},eu=function(e,t){return{name:e,headless:1,rawVars:1,init:function(e,n,r){r._onInit=function(e){var r,i;if(Io(n)&&(r={},Os(n,function(e){return r[e]=1}),n=r),t){for(i in r={},n)r[i]=t(n[i]);n=r}$l(e,n)}}}},tu=Zl.registerPlugin({name:`attr`,init:function(e,t,n,r,i){var a,o,s;for(a in this.tween=n,t)s=e.getAttribute(a)||``,o=this.add(e,`setAttribute`,(s||0)+``,t[a],r,i,0,0,a),o.op=a,o.b=s,this._props.push(a)},render:function(e,t){for(var n=t._pt;n;)K?n.set(n.t,n.p,n.b,n):n.r(e,n.d),n=n._next}},{name:`endArray`,headless:1,init:function(e,t){for(var n=t.length;n--;)this.add(e,n,e[n]||0,t[n],0,0,0,0,0,1)}},eu(`roundProps`,Dc),eu(`modifiers`),eu(`snap`,Oc))||Zl;Al.version=gl.version=tu.version=`3.15.1`,ss=1,Ho()&&nl(),J.Power0,J.Power1,J.Power2,J.Power3,J.Power4,J.Linear,J.Quad,J.Cubic,J.Quart,J.Quint,J.Strong,J.Elastic,J.Back,J.SteppedEase,J.Bounce,J.Sine,J.Expo,J.Circ;var nu,ru,iu,au,ou,su,cu,lu=function(){return typeof window<`u`},uu={},du=180/Math.PI,fu=Math.PI/180,pu=Math.atan2,mu=1e8,hu=/([A-Z])/g,gu=/(left|right|width|margin|padding|x)/i,_u=/[\s,\(]\S/,vu={autoAlpha:`opacity,visibility`,scale:`scaleX,scaleY`,alpha:`opacity`},yu=function(e,t){return t.set(t.t,t.p,Math.round((t.s+t.c*e)*1e4)/1e4+t.u,t)},bu=function(e,t){return t.set(t.t,t.p,e===1?t.e:Math.round((t.s+t.c*e)*1e4)/1e4+t.u,t)},xu=function(e,t){return t.set(t.t,t.p,e?Math.round((t.s+t.c*e)*1e4)/1e4+t.u:t.b,t)},Su=function(e,t){return t.set(t.t,t.p,e===1?t.e:e?Math.round((t.s+t.c*e)*1e4)/1e4+t.u:t.b,t)},Cu=function(e,t){var n=t.s+t.c*e;t.set(t.t,t.p,~~(n+(n<0?-.5:.5))+t.u,t)},wu=function(e,t){return t.set(t.t,t.p,e?t.e:t.b,t)},Tu=function(e,t){return t.set(t.t,t.p,e===1?t.e:t.b,t)},Eu=function(e,t,n){return e.style[t]=n},Du=function(e,t,n){return e.style.setProperty(t,n)},Ou=function(e,t,n){return e._gsap[t]=n},ku=function(e,t,n){return e._gsap.scaleX=e._gsap.scaleY=n},Au=function(e,t,n,r,i){var a=e._gsap;a.scaleX=a.scaleY=n,a.renderTransform(i,a)},ju=function(e,t,n,r,i){var a=e._gsap;a[t]=n,a.renderTransform(i,a)},Mu=`transform`,Nu=Mu+`Origin`,Pu=function e(t,n){var r=this,i=this.target,a=i.style,o=i._gsap;if(t in uu&&a){if(this.tfm=this.tfm||{},t!==`transform`)t=vu[t]||t,~t.indexOf(`,`)?t.split(`,`).forEach(function(e){return r.tfm[e]=$u(i,e)}):this.tfm[t]=o.x?o[t]:$u(i,t),t===Nu&&(this.tfm.zOrigin=o.zOrigin);else return vu.transform.split(`,`).forEach(function(t){return e.call(r,t,n)});if(this.props.indexOf(Mu)>=0)return;o.svg&&(this.svgo=i.getAttribute(`data-svg-origin`),this.props.push(Nu,n,``)),t=Mu}(a||n)&&this.props.push(t,n,a[t])},Fu=function(e){e.translate&&(e.removeProperty(`translate`),e.removeProperty(`scale`),e.removeProperty(`rotate`))},Iu=function(){for(var e=this.props,t=this.target,n=t.style,r=t._gsap,i=0,a;i<e.length;i+=3)e[i+1]?e[i+1]===2?t[e[i]](e[i+2]):t[e[i]]=e[i+2]:e[i+2]?n[e[i]]=e[i+2]:n.removeProperty(e[i].substr(0,2)===`--`?e[i]:e[i].replace(hu,`-$1`).toLowerCase());if(this.tfm){for(a in this.tfm)r[a]=this.tfm[a];r.svg&&(r.renderTransform(),t.setAttribute(`data-svg-origin`,this.svgo||``)),i=cu(),(!i||!i.isStart)&&!n[Mu]&&(Fu(n),r.zOrigin&&n[Nu]&&(n[Nu]+=` `+r.zOrigin+`px`,r.zOrigin=0,r.renderTransform()),r.uncache=1)}},Lu=function(e,t){var n={target:e,props:[],revert:Iu,save:Pu};return e._gsap||tu.core.getCache(e),t&&e.style&&e.nodeType&&t.split(`,`).forEach(function(e){return n.save(e)}),n},Ru,zu=function(e,t){var n=ru.createElementNS?ru.createElementNS((t||`http://www.w3.org/1999/xhtml`).replace(/^https/,`http`),e):ru.createElement(e);return n&&n.style?n:ru.createElement(e)},Bu=function e(t,n,r){var i=getComputedStyle(t);return i[n]||i.getPropertyValue(n.replace(hu,`-$1`).toLowerCase())||i.getPropertyValue(n)||!r&&e(t,Hu(n)||n,1)||``},Vu=`O,Moz,ms,Ms,Webkit`.split(`,`),Hu=function(e,t,n){var r=(t||ou).style,i=5;if(e in r&&!n)return e;for(e=e.charAt(0).toUpperCase()+e.substr(1);i--&&!(Vu[i]+e in r););return i<0?null:(i===3?`ms`:i>=0?Vu[i]:``)+e},Uu=function(){lu()&&window.document&&(nu=window,ru=nu.document,iu=ru.documentElement,ou=zu(`div`)||{style:{}},zu(`div`),Mu=Hu(Mu),Nu=Mu+`Origin`,ou.style.cssText=`border-width:0;line-height:0;position:absolute;padding:0`,Ru=!!Hu(`perspective`),cu=tu.core.reverting,au=1)},Wu=function(e){var t=e.ownerSVGElement,n=zu(`svg`,t&&t.getAttribute(`xmlns`)||`http://www.w3.org/2000/svg`),r=e.cloneNode(!0),i;r.style.display=`block`,n.appendChild(r),iu.appendChild(n);try{i=r.getBBox()}catch{}return n.removeChild(r),iu.removeChild(n),i},Gu=function(e,t){for(var n=t.length;n--;)if(e.hasAttribute(t[n]))return e.getAttribute(t[n])},Ku=function(e){var t,n;try{t=e.getBBox()}catch{t=Wu(e),n=1}return t&&(t.width||t.height)||n||(t=Wu(e)),t&&!t.width&&!t.x&&!t.y?{x:+Gu(e,[`x`,`cx`,`x1`])||0,y:+Gu(e,[`y`,`cy`,`y1`])||0,width:0,height:0}:t},qu=function(e){return!(!e.getCTM||e.parentNode&&!e.ownerSVGElement||!Ku(e))},Ju=function(e,t){if(t){var n=e.style,r;t in uu&&t!==Nu&&(t=Mu),n.removeProperty?(r=t.substr(0,2),(r===`ms`||t.substr(0,6)===`webkit`)&&(t=`-`+t),n.removeProperty(r===`--`?t:t.replace(hu,`-$1`).toLowerCase())):n.removeAttribute(t)}},Yu=function(e,t,n,r,i,a){var o=new Vl(e._pt,t,n,0,1,a?Tu:wu);return e._pt=o,o.b=r,o.e=i,e._props.push(n),o},Xu={deg:1,rad:1,turn:1},Zu={grid:1,flex:1},Qu=function e(t,n,r,i){var a=parseFloat(r)||0,o=(r+``).trim().substr((a+``).length)||`px`,s=ou.style,c=gu.test(n),l=t.tagName.toLowerCase()===`svg`,u=(l?`client`:`offset`)+(c?`Width`:`Height`),d=100,f=i===`px`,p=i===`%`,m,h,g,_;if(i===o||!a||Xu[i]||Xu[o])return a;if(o!==`px`&&!f&&(a=e(t,n,r,`px`)),_=t.getCTM&&qu(t),(p||o===`%`)&&(uu[n]||~n.indexOf(`adius`)))return m=_?t.getBBox()[c?`width`:`height`]:t[u],ks(p?a/m*d:a/100*m);if(s[c?`width`:`height`]=d+(f?o:i),h=i!==`rem`&&~n.indexOf(`adius`)||i===`em`&&t.appendChild&&!l?t:t.parentNode,_&&(h=(t.ownerSVGElement||{}).parentNode),(!h||h===ru||!h.appendChild)&&(h=ru.body),g=h._gsap,g&&p&&g.width&&c&&g.time===tl.time&&!g.uncache)return ks(a/g.width*d);if(p&&(n===`height`||n===`width`)){var v=t.style[n];t.style[n]=d+i,m=t[u],v?t.style[n]=v:Ju(t,n)}else(p||o===`%`)&&!Zu[Bu(h,`display`)]&&(s.position=Bu(t,`position`)),h===t&&(s.position=`static`),h.appendChild(ou),m=ou[u],h.removeChild(ou),s.position=`absolute`;return c&&p&&(g=Es(h),g.time=tl.time,g.width=h[u]),ks(f?m*a/d:m&&a?d/m*a:0)},$u=function(e,t,n,r){var i;return au||Uu(),t in vu&&t!==`transform`&&(t=vu[t],~t.indexOf(`,`)&&(t=t.split(`,`)[0])),uu[t]&&t!==`transform`?(i=dd(e,r),i=t===`transformOrigin`?i.svg?i.origin:fd(Bu(e,Nu))+` `+i.zOrigin+`px`:i[t]):(i=e.style[t],(!i||i===`auto`||r||~(i+``).indexOf(`calc(`))&&(i=id[t]&&id[t](e,t,n)||Bu(e,t)||Ds(e,t)||+(t===`opacity`))),n&&!~(i+``).trim().indexOf(` `)?Qu(e,t,i,n)+n:i},ed=function(e,t,n,r){if(!n||n===`none`){var i=Hu(t,e,1),a=i&&Bu(e,i,1);a&&a!==n?(t=i,n=a):t===`borderColor`&&(n=Bu(e,`borderTopColor`))}var o=new Vl(this._pt,e.style,t,0,1,X),s=0,c=0,l,u,d,f,p,m,h,g,_,v,y,b;if(o.b=n,o.e=r,n+=``,r+=``,r.substring(0,6)===`var(--`&&(r=Bu(e,r.substring(4,r.indexOf(`)`)))),r===`auto`&&(m=e.style[t],e.style[t]=r,r=Bu(e,t)||r,m?e.style[t]=m:Ju(e,t)),l=[n,r],$c(l),n=l[0],r=l[1],d=n.match(Xo)||[],b=r.match(Xo)||[],b.length){for(;u=Xo.exec(r);)h=u[0],_=r.substring(s,u.index),p?p=(p+1)%5:(_.substr(-5)===`rgba(`||_.substr(-5)===`hsla(`)&&(p=1),h!==(m=d[c++]||``)&&(f=parseFloat(m)||0,y=m.substr((f+``).length),h.charAt(1)===`=`&&(h=js(f,h)+y),g=parseFloat(h),v=h.substr((g+``).length),s=Xo.lastIndex-v.length,v||(v=v||To.units[t]||y,s===r.length&&(r+=v,o.e+=v)),y!==v&&(f=Qu(e,t,m,v)||0),o._pt={_next:o._pt,p:_||c===1?_:`,`,s:f,c:g-f,m:p&&p<4||t===`zIndex`?Math.round:0});o.c=s<r.length?r.substring(s,r.length):``}else o.r=t===`display`&&r===`none`?Tu:wu;return Qo.test(r)&&(o.e=0),this._pt=o,o},td={top:`0%`,bottom:`100%`,left:`0%`,right:`100%`,center:`50%`},nd=function(e){var t=e.split(` `),n=t[0],r=t[1]||`50%`;return(n===`top`||n===`bottom`||r===`left`||r===`right`)&&(e=n,n=r,r=e),t[0]=td[n]||n,t[1]=td[r]||r,t.join(` `)},rd=function(e,t){if(t.tween&&t.tween._time===t.tween._dur){var n=t.t,r=n.style,i=t.u,a=n._gsap,o,s,c;if(i===`all`||i===!0)r.cssText=``,s=1;else for(i=i.split(`,`),c=i.length;--c>-1;)o=i[c],uu[o]&&(s=1,o=o===`transformOrigin`?Nu:Mu),Ju(n,o);s&&(Ju(n,Mu),a&&(a.svg&&n.removeAttribute(`transform`),r.scale=r.rotate=r.translate=`none`,dd(n,1),a.uncache=1,Fu(r)))}},id={clearProps:function(e,t,n,r,i){if(i.data!==`isFromStart`){var a=e._pt=new Vl(e._pt,t,n,0,0,rd);return a.u=r,a.pr=-10,a.tween=i,e._props.push(n),1}}},ad=[1,0,0,1,0,0],od={},sd=function(e){return e===`matrix(1, 0, 0, 1, 0, 0)`||e===`none`||!e},cd=function(e){var t=Bu(e,Mu);return sd(t)?ad:t.substr(7).match(Yo).map(ks)},ld=function(e,t){var n=e._gsap||Es(e),r=e.style,i=cd(e),a,o,s,c;return n.svg&&e.getAttribute(`transform`)?(s=e.transform.baseVal.consolidate().matrix,i=[s.a,s.b,s.c,s.d,s.e,s.f],i.join(`,`)===`1,0,0,1,0,0`?ad:i):(i===ad&&!e.offsetParent&&e!==iu&&!n.svg&&(s=r.display,r.display=`block`,a=e.parentNode,(!a||!e.offsetParent&&!e.getBoundingClientRect().width)&&(c=1,o=e.nextElementSibling,iu.appendChild(e)),i=cd(e),s?r.display=s:Ju(e,`display`),c&&(o?a.insertBefore(e,o):a?a.appendChild(e):iu.removeChild(e))),t&&i.length>6?[i[0],i[1],i[4],i[5],i[12],i[13]]:i)},ud=function(e,t,n,r,i,a){var o=e._gsap,s=i||ld(e,!0),c=o.xOrigin||0,l=o.yOrigin||0,u=o.xOffset||0,d=o.yOffset||0,f=s[0],p=s[1],m=s[2],h=s[3],g=s[4],_=s[5],v=t.split(` `),y=parseFloat(v[0])||0,b=parseFloat(v[1])||0,x,S,C,w;n?s!==ad&&(S=f*h-p*m)&&(C=h/S*y+b*(-m/S)+(m*_-h*g)/S,w=y*(-p/S)+f/S*b-(f*_-p*g)/S,y=C,b=w):(x=Ku(e),y=x.x+(~v[0].indexOf(`%`)?y/100*x.width:y),b=x.y+(~(v[1]||v[0]).indexOf(`%`)?b/100*x.height:b)),r||r!==!1&&o.smooth?(g=y-c,_=b-l,o.xOffset=u+(g*f+_*m)-g,o.yOffset=d+(g*p+_*h)-_):o.xOffset=o.yOffset=0,o.xOrigin=y,o.yOrigin=b,o.smooth=!!r,o.origin=t,o.originIsAbsolute=!!n,e.style[Nu]=`0px 0px`,a&&(Yu(a,o,`xOrigin`,c,y),Yu(a,o,`yOrigin`,l,b),Yu(a,o,`xOffset`,u,o.xOffset),Yu(a,o,`yOffset`,d,o.yOffset)),e.setAttribute(`data-svg-origin`,y+` `+b)},dd=function(e,t){var n=e._gsap||new ml(e);if(`x`in n&&!t&&!n.uncache)return n;var r=e.style,i=n.scaleX<0,a=`px`,o=`deg`,s=getComputedStyle(e),c=Bu(e,Nu)||`0`,l=u=d=m=h=g=_=v=y=0,u,d,f=p=1,p,m,h,g,_,v,y,b,x,S,C,w,T,E,D,O,k,A,j,M,N,P,F,ee,te,I,ne,L;return n.svg=!!(e.getCTM&&qu(e)),s.translate&&((s.translate!==`none`||s.scale!==`none`||s.rotate!==`none`)&&(r[Mu]=(s.translate===`none`?``:`translate3d(`+(s.translate+` 0 0`).split(` `).slice(0,3).join(`, `)+`) `)+(s.rotate===`none`?``:`rotate(`+s.rotate+`) `)+(s.scale===`none`?``:`scale(`+s.scale.split(` `).join(`,`)+`) `)+(s[Mu]===`none`?``:s[Mu])),r.scale=r.rotate=r.translate=`none`),S=ld(e,n.svg),n.svg&&(n.uncache?(N=e.getBBox(),c=n.xOrigin-N.x+`px `+(n.yOrigin-N.y)+`px`,M=``):M=!t&&e.getAttribute(`data-svg-origin`),ud(e,M||c,!!M||n.originIsAbsolute,n.smooth!==!1,S)),b=n.xOrigin||0,x=n.yOrigin||0,S!==ad&&(E=S[0],D=S[1],O=S[2],k=S[3],l=A=S[4],u=j=S[5],S.length===6?(f=Math.sqrt(E*E+D*D),p=Math.sqrt(k*k+O*O),m=E||D?pu(D,E)*du:0,_=O||k?pu(O,k)*du+m:0,_&&(p*=Math.abs(Math.cos(_*fu))),n.svg&&(l-=b-(b*E+x*O),u-=x-(b*D+x*k))):(L=S[6],I=S[7],F=S[8],ee=S[9],te=S[10],ne=S[11],l=S[12],u=S[13],d=S[14],C=pu(L,te),h=C*du,C&&(w=Math.cos(-C),T=Math.sin(-C),M=A*w+F*T,N=j*w+ee*T,P=L*w+te*T,F=A*-T+F*w,ee=j*-T+ee*w,te=L*-T+te*w,ne=I*-T+ne*w,A=M,j=N,L=P),C=pu(-O,te),g=C*du,C&&(w=Math.cos(-C),T=Math.sin(-C),M=E*w-F*T,N=D*w-ee*T,P=O*w-te*T,ne=k*T+ne*w,E=M,D=N,O=P),C=pu(D,E),m=C*du,C&&(w=Math.cos(C),T=Math.sin(C),M=E*w+D*T,N=A*w+j*T,D=D*w-E*T,j=j*w-A*T,E=M,A=N),h&&Math.abs(h)+Math.abs(m)>359.9&&(h=m=0,g=180-g),f=ks(Math.sqrt(E*E+D*D+O*O)),p=ks(Math.sqrt(j*j+L*L)),C=pu(A,j),_=Math.abs(C)>2e-4?C*du:0,y=ne?1/(ne<0?-ne:ne):0),n.svg&&(M=e.getAttribute(`transform`),n.forceCSS=e.setAttribute(`transform`,``)||!sd(Bu(e,Mu)),M&&e.setAttribute(`transform`,M))),Math.abs(_)>90&&Math.abs(_)<270&&(i?(f*=-1,_+=m<=0?180:-180,m+=m<=0?180:-180):(p*=-1,_+=_<=0?180:-180)),t||=n.uncache,n.x=l-((n.xPercent=l&&(!t&&n.xPercent||(Math.round(e.offsetWidth/2)===Math.round(-l)?-50:0)))?e.offsetWidth*n.xPercent/100:0)+a,n.y=u-((n.yPercent=u&&(!t&&n.yPercent||(Math.round(e.offsetHeight/2)===Math.round(-u)?-50:0)))?e.offsetHeight*n.yPercent/100:0)+a,n.z=d+a,n.scaleX=ks(f),n.scaleY=ks(p),n.rotation=ks(m)+o,n.rotationX=ks(h)+o,n.rotationY=ks(g)+o,n.skewX=_+o,n.skewY=v+o,n.transformPerspective=y+a,(n.zOrigin=parseFloat(c.split(` `)[2])||!t&&n.zOrigin||0)&&(r[Nu]=fd(c)),n.xOffset=n.yOffset=0,n.force3D=To.force3D,n.renderTransform=n.svg?yd:Ru?vd:md,n.uncache=0,n},fd=function(e){return(e=e.split(` `))[0]+` `+e[1]},pd=function(e,t,n){var r=vc(t);return ks(parseFloat(t)+parseFloat(Qu(e,`x`,n+`px`,r)))+r},md=function(e,t){t.z=`0px`,t.rotationY=t.rotationX=`0deg`,t.force3D=0,vd(e,t)},hd=`0deg`,gd=`0px`,_d=`) `,vd=function(e,t){var n=t||this,r=n.xPercent,i=n.yPercent,a=n.x,o=n.y,s=n.z,c=n.rotation,l=n.rotationY,u=n.rotationX,d=n.skewX,f=n.skewY,p=n.scaleX,m=n.scaleY,h=n.transformPerspective,g=n.force3D,_=n.target,v=n.zOrigin,y=``,b=g===`auto`&&e&&e!==1||g===!0;if(v&&(u!==hd||l!==hd)){var x=parseFloat(l)*fu,S=Math.sin(x),C=Math.cos(x),w;x=parseFloat(u)*fu,w=Math.cos(x),a=pd(_,a,S*w*-v),o=pd(_,o,-Math.sin(x)*-v),s=pd(_,s,C*w*-v+v)}h!==gd&&(y+=`perspective(`+h+_d),(r||i)&&(y+=`translate(`+r+`%, `+i+`%) `),(b||a!==gd||o!==gd||s!==gd)&&(y+=s!==gd||b?`translate3d(`+a+`, `+o+`, `+s+`) `:`translate(`+a+`, `+o+_d),c!==hd&&(y+=`rotate(`+c+_d),l!==hd&&(y+=`rotateY(`+l+_d),u!==hd&&(y+=`rotateX(`+u+_d),(d!==hd||f!==hd)&&(y+=`skew(`+d+`, `+f+_d),(p!==1||m!==1)&&(y+=`scale(`+p+`, `+m+_d),_.style[Mu]=y||`translate(0, 0)`},yd=function(e,t){var n=t||this,r=n.xPercent,i=n.yPercent,a=n.x,o=n.y,s=n.rotation,c=n.skewX,l=n.skewY,u=n.scaleX,d=n.scaleY,f=n.target,p=n.xOrigin,m=n.yOrigin,h=n.xOffset,g=n.yOffset,_=n.forceCSS,v=parseFloat(a),y=parseFloat(o),b,x,S,C,w;s=parseFloat(s),c=parseFloat(c),l=parseFloat(l),l&&(l=parseFloat(l),c+=l,s+=l),s||c?(s*=fu,c*=fu,b=Math.cos(s)*u,x=Math.sin(s)*u,S=Math.sin(s-c)*-d,C=Math.cos(s-c)*d,c&&(l*=fu,w=Math.tan(c-l),w=Math.sqrt(1+w*w),S*=w,C*=w,l&&(w=Math.tan(l),w=Math.sqrt(1+w*w),b*=w,x*=w)),b=ks(b),x=ks(x),S=ks(S),C=ks(C)):(b=u,C=d,x=S=0),(v&&!~(a+``).indexOf(`px`)||y&&!~(o+``).indexOf(`px`))&&(v=Qu(f,`x`,a,`px`),y=Qu(f,`y`,o,`px`)),(p||m||h||g)&&(v=ks(v+p-(p*b+m*S)+h),y=ks(y+m-(p*x+m*C)+g)),(r||i)&&(w=f.getBBox(),v=ks(v+r/100*w.width),y=ks(y+i/100*w.height)),w=`matrix(`+b+`,`+x+`,`+S+`,`+C+`,`+v+`,`+y+`)`,f.setAttribute(`transform`,w),_&&(f.style[Mu]=w)},Q=function(e,t,n,r,i){var a=360,o=Io(i),s=parseFloat(i)*(o&&~i.indexOf(`rad`)?du:1)-r,c=r+s+`deg`,l,u;return o&&(l=i.split(`_`)[1],l===`short`&&(s%=a,s!==s%(a/2)&&(s+=s<0?a:-a)),l===`cw`&&s<0?s=(s+a*mu)%a-~~(s/a)*a:l===`ccw`&&s>0&&(s=(s-a*mu)%a-~~(s/a)*a)),e._pt=u=new Vl(e._pt,t,n,r,s,bu),u.e=c,u.u=`deg`,e._props.push(n),u},bd=function(e,t){for(var n in t)e[n]=t[n];return e},xd=function(e,t,n){var r=bd({},n._gsap),i=`perspective,force3D,transformOrigin,svgOrigin`,a=n.style,o,s,c,l,u,d,f,p;for(s in r.svg?(c=n.getAttribute(`transform`),n.setAttribute(`transform`,``),a[Mu]=t,o=dd(n,1),Ju(n,Mu),n.setAttribute(`transform`,c)):(c=getComputedStyle(n)[Mu],a[Mu]=t,o=dd(n,1),a[Mu]=c),uu)c=r[s],l=o[s],c!==l&&i.indexOf(s)<0&&(f=vc(c),p=vc(l),u=f===p?parseFloat(c):Qu(n,s,c,p),d=parseFloat(l),e._pt=new Vl(e._pt,o,s,u,d-u,yu),e._pt.u=p||0,e._props.push(s));bd(o,r)};Os(`padding,margin,Width,Radius`,function(e,t){var n=`Top`,r=`Right`,i=`Bottom`,a=`Left`,o=(t<3?[n,r,i,a]:[n+a,n+r,i+r,i+a]).map(function(n){return t<2?e+n:`border`+n+e});id[t>1?`border`+e:e]=function(e,t,n,r,i){var a,s;if(arguments.length<4)return a=o.map(function(t){return $u(e,t,n)}),s=a.join(` `),s.split(a[0]).length===5?a[0]:s;a=(r+``).split(` `),s={},o.forEach(function(e,t){return s[e]=a[t]=a[t]||a[(t-1)/2|0]}),e.init(t,s,i)}});var Sd={name:`css`,register:Uu,targetTest:function(e){return e.style&&e.nodeType},init:function(e,t,n,r,i){var a=this._props,o=e.style,s=n.vars.startAt,c,l,u,d,f,p,m,h,g,_,v,y,b,x,S,C,w;for(m in au||Uu(),this.styles=this.styles||Lu(e),C=this.styles.props,this.tween=n,t)if(m!==`autoRound`&&(l=t[m],!(bs[m]&&bl(m,t,n,r,e,i)))){if(f=typeof l,p=id[m],f===`function`&&(l=l.call(n,r,e,i),f=typeof l),f===`string`&&~l.indexOf(`random(`)&&(l=Ic(l)),p)p(this,e,m,l,n)&&(S=1);else if(m.substr(0,2)===`--`)c=(getComputedStyle(e).getPropertyValue(m)+``).trim(),l+=``,Zc.lastIndex=0,Zc.test(c)||(h=vc(c),g=vc(l),g?h!==g&&(c=Qu(e,m,c,g)+g):h&&(l+=h)),this.add(o,`setProperty`,c,l,r,i,0,0,m),a.push(m),C.push(m,0,o[m]);else if(f!==`undefined`){if(s&&m in s?(c=typeof s[m]==`function`?s[m].call(n,r,e,i):s[m],Io(c)&&~c.indexOf(`random(`)&&(c=Ic(c)),vc(c+``)||c===`auto`||(c+=To.units[m]||vc($u(e,m))||``),(c+``).charAt(1)===`=`&&(c=$u(e,m))):c=$u(e,m),d=parseFloat(c),_=f===`string`&&l.charAt(1)===`=`&&l.substr(0,2),_&&(l=l.substr(2)),u=parseFloat(l),m in vu&&(m===`autoAlpha`&&(d===1&&$u(e,`visibility`)===`hidden`&&u&&(d=0),C.push(`visibility`,0,o.visibility),Yu(this,o,`visibility`,d?`inherit`:`hidden`,u?`inherit`:`hidden`,!u)),m!==`scale`&&m!==`transform`&&(m=vu[m],~m.indexOf(`,`)&&(m=m.split(`,`)[0]))),v=m in uu,v){if(this.styles.save(m),w=l,f===`string`&&l.substring(0,6)===`var(--`){if(l=Bu(e,l.substring(4,l.indexOf(`)`))),l.substring(0,5)===`calc(`){var T=e.style.perspective;e.style.perspective=l,l=Bu(e,`perspective`),T?e.style.perspective=T:Ju(e,`perspective`)}u=parseFloat(l)}if(y||(b=e._gsap,b.renderTransform&&!t.parseTransform||dd(e,t.parseTransform),x=t.smoothOrigin!==!1&&b.smooth,y=this._pt=new Vl(this._pt,o,Mu,0,1,b.renderTransform,b,0,-1),y.dep=1),m===`scale`)this._pt=new Vl(this._pt,b,`scaleY`,b.scaleY,(_?js(b.scaleY,_+u):u)-b.scaleY||0,yu),this._pt.u=0,a.push(`scaleY`,m),m+=`X`;else if(m===`transformOrigin`){C.push(Nu,0,o[Nu]),l=nd(l),b.svg?ud(e,l,0,x,0,this):(g=parseFloat(l.split(` `)[2])||0,g!==b.zOrigin&&Yu(this,b,`zOrigin`,b.zOrigin,g),Yu(this,o,m,fd(c),fd(l)));continue}else if(m===`svgOrigin`){ud(e,l,1,x,0,this);continue}else if(m in od){Q(this,b,m,d,_?js(d,_+l):l);continue}else if(m===`smoothOrigin`){Yu(this,b,`smooth`,b.smooth,l);continue}else if(m===`force3D`){b[m]=l;continue}else if(m===`transform`){xd(this,l,e);continue}}else m in o||(m=Hu(m)||m);if(v||(u||u===0)&&(d||d===0)&&!_u.test(l)&&m in o)h=(c+``).substr((d+``).length),u||=0,g=vc(l)||(m in To.units?To.units[m]:h),h!==g&&(d=Qu(e,m,c,g)),this._pt=new Vl(this._pt,v?b:o,m,d,(_?js(d,_+u):u)-d,!v&&(g===`px`||m===`zIndex`)&&t.autoRound!==!1?Cu:yu),this._pt.u=g||0,v&&w!==l?(this._pt.b=c,this._pt.e=w,this._pt.r=Su):h!==g&&g!==`%`&&(this._pt.b=c,this._pt.r=xu);else if(m in o)ed.call(this,e,m,c,_?_+l:l);else if(m in e)this.add(e,m,c||e[m],_?_+l:l,r,i);else if(m!==`parseTransform`){ls(m,l);continue}v||(m in o?C.push(m,0,o[m]):typeof e[m]==`function`?C.push(m,2,e[m]()):C.push(m,1,c||e[m])),a.push(m)}}S&&Bl(this)},render:function(e,t){if(t.tween._time||!cu())for(var n=t._pt;n;)n.r(e,n.d),n=n._next;else t.styles.revert()},get:$u,aliases:vu,getSetter:function(e,t,n){var r=vu[t];return r&&r.indexOf(`,`)<0&&(t=r),t in uu&&t!==Nu&&(e._gsap.x||$u(e,`x`))?n&&su===n?t===`scale`?ku:Ou:(su=n||{})&&(t===`scale`?Au:ju):e.style&&!zo(e.style[t])?Eu:~t.indexOf(`-`)?Du:Fl(e,t)},core:{_removeProperty:Ju,_getMatrix:ld}};tu.utils.checkPrefix=Hu,tu.core.getStyleSaver=Lu,(function(e,t,n,r){var i=Os(e+`,`+t+`,`+n,function(e){uu[e]=1});Os(t,function(e){To.units[e]=`deg`,od[e]=1}),vu[i[13]]=e+`,`+t,Os(r,function(e){var t=e.split(`:`);vu[t[1]]=i[t[0]]})})(`x,y,z,scale,scaleX,scaleY,xPercent,yPercent`,`rotation,rotationX,rotationY,skewX,skewY`,`transform,transformOrigin,svgOrigin,force3D,smoothOrigin,transformPerspective`,`0:translateX,1:translateY,2:translateZ,8:rotate,8:rotationZ,8:rotateZ,9:rotateX,10:rotateY`),Os(`x,y,z,top,right,bottom,left,width,height,fontSize,padding,margin,perspective`,function(e){To.units[e]=`px`}),tu.registerPlugin(Sd);var Cd=tu.registerPlugin(Sd)||tu;Cd.core.Tween;var wd=Array.from(`    <svg width="100%" id="hello-text" xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" viewBox="0 0 300 99.16">
    <title>hello</title>
    <defs>
      <style>
        .cls-1 {
          fill: url(#linear-gradient);
        }

        .cls-2 {
          fill: url(#linear-gradient-2);
        }

        .cls-3 {
          fill: url(#linear-gradient-3);
        }

        .cls-4 {
          fill: url(#linear-gradient-4);
        }

        .cls-5 {
          fill: url(#linear-gradient-5);
        }

        .cls-6 {
          fill: url(#linear-gradient-6);
        }

        .cls-7 {
          fill: url(#linear-gradient-7);
        }

        .cls-8 {
          fill: url(#linear-gradient-8);
        }

        .cls-9 {
          fill: url(#linear-gradient-9);
        }

        .cls-10 {
          fill: url(#linear-gradient-10);
        }

        .cls-11 {
          fill: url(#linear-gradient-11);
        }

        .cls-12 {
          fill: url(#linear-gradient-12);
        }

        .cls-13 {
          fill: url(#linear-gradient-13);
        }

        .cls-14 {
          fill: url(#linear-gradient-14);
        }

        .cls-15 {
          fill: url(#linear-gradient-15);
        }

        .cls-16 {
          fill: url(#linear-gradient-16);
        }

        .cls-17 {
          fill: url(#linear-gradient-17);
        }

        .cls-18 {
          fill: url(#linear-gradient-18);
        }

        .cls-19 {
          fill: url(#linear-gradient-19);
        }

        .cls-20 {
          fill: url(#linear-gradient-20);
        }

        .cls-21 {
          fill: url(#linear-gradient-21);
        }

        .cls-22 {
          fill: url(#linear-gradient-22);
        }

        .cls-23 {
          fill: url(#linear-gradient-23);
        }

        .cls-24 {
          fill: url(#linear-gradient-24);
        }

        .cls-25 {
          fill: url(#linear-gradient-25);
        }

        .cls-26 {
          fill: url(#linear-gradient-26);
        }

        .cls-27 {
          fill: url(#linear-gradient-27);
        }

        .cls-28 {
          fill: url(#linear-gradient-28);
        }

        .cls-29 {
          fill: url(#linear-gradient-29);
        }

        .cls-30 {
          fill: url(#linear-gradient-30);
        }

        .cls-31 {
          fill: url(#linear-gradient-31);
        }

        .cls-32 {
          fill: url(#linear-gradient-32);
        }

        .cls-33 {
          fill: url(#linear-gradient-33);
        }

        .cls-34 {
          fill: url(#linear-gradient-34);
        }

        .cls-35 {
          fill: url(#linear-gradient-35);
        }

        .cls-36 {
          fill: url(#linear-gradient-36);
        }

        .cls-37 {
          fill: url(#linear-gradient-37);
        }

        .cls-38 {
          fill: url(#linear-gradient-38);
        }

        .cls-39 {
          fill: url(#linear-gradient-39);
        }

        .cls-40 {
          fill: url(#linear-gradient-40);
        }

        .cls-41 {
          fill: url(#linear-gradient-41);
        }

        .cls-42 {
          fill: url(#linear-gradient-42);
        }

        .cls-43 {
          fill: url(#linear-gradient-43);
        }

        .cls-44 {
          fill: url(#linear-gradient-44);
        }

        .cls-45 {
          fill: url(#linear-gradient-45);
        }

        .cls-46 {
          fill: url(#linear-gradient-46);
        }

        .cls-47 {
          fill: url(#linear-gradient-47);
        }

        .cls-48 {
          fill: url(#linear-gradient-48);
        }

        .cls-49 {
          fill: url(#linear-gradient-49);
        }

        .cls-50 {
          fill: url(#linear-gradient-50);
        }

        .cls-51 {
          fill: url(#linear-gradient-51);
        }

        .cls-52 {
          fill: url(#linear-gradient-52);
        }

        .cls-53 {
          fill: url(#linear-gradient-53);
        }

        .cls-54 {
          fill: url(#linear-gradient-54);
        }

        .cls-55 {
          fill: url(#linear-gradient-55);
        }

        .cls-56 {
          fill: url(#linear-gradient-56);
        }

        .cls-57 {
          fill: url(#linear-gradient-57);
        }

        .cls-58 {
          fill: url(#linear-gradient-58);
        }

        .cls-59 {
          fill: url(#linear-gradient-59);
        }

        .cls-60 {
          fill: url(#linear-gradient-60);
        }

        .cls-61 {
          fill: url(#linear-gradient-61);
        }

        .cls-62 {
          fill: url(#linear-gradient-62);
        }

        .cls-63 {
          fill: url(#linear-gradient-63);
        }

        .cls-64 {
          fill: url(#linear-gradient-64);
        }

        .cls-65 {
          fill: url(#linear-gradient-65);
        }

        .cls-66 {
          fill: url(#linear-gradient-66);
        }

        .cls-67 {
          fill: url(#linear-gradient-67);
        }

        .cls-68 {
          fill: url(#linear-gradient-68);
        }

        .cls-69 {
          fill: url(#linear-gradient-69);
        }

        .cls-70 {
          fill: url(#linear-gradient-70);
        }

        .cls-71 {
          fill: url(#linear-gradient-71);
        }

        .cls-72 {
          fill: url(#linear-gradient-72);
        }

        .cls-73 {
          fill: url(#linear-gradient-73);
        }

        .cls-74 {
          fill: url(#linear-gradient-74);
        }

        .cls-75 {
          fill: url(#linear-gradient-75);
        }

        .cls-76 {
          fill: url(#linear-gradient-76);
        }

        .cls-77 {
          fill: url(#linear-gradient-77);
        }

        .cls-78 {
          fill: url(#linear-gradient-78);
        }

        .cls-79 {
          fill: url(#linear-gradient-79);
        }

        .cls-80 {
          fill: url(#linear-gradient-80);
        }

        .cls-81 {
          fill: url(#linear-gradient-81);
        }

        .cls-82 {
          fill: url(#linear-gradient-82);
        }

        .cls-83 {
          fill: url(#linear-gradient-83);
        }

        .cls-84 {
          fill: url(#linear-gradient-84);
        }

        .cls-85 {
          fill: url(#linear-gradient-85);
        }

        .cls-86 {
          fill: url(#linear-gradient-86);
        }

        .cls-87 {
          fill: url(#linear-gradient-87);
        }

        .cls-88 {
          fill: url(#linear-gradient-88);
        }

        .cls-89 {
          fill: url(#linear-gradient-89);
        }

        .cls-90 {
          fill: url(#linear-gradient-90);
        }

        .cls-91 {
          fill: url(#linear-gradient-91);
        }

        .cls-92 {
          fill: url(#linear-gradient-92);
        }

        .cls-93 {
          fill: url(#linear-gradient-93);
        }

        .cls-94 {
          fill: url(#linear-gradient-94);
        }

        .cls-95 {
          fill: url(#linear-gradient-95);
        }

        .cls-96 {
          fill: url(#linear-gradient-96);
        }

        .cls-97 {
          fill: url(#linear-gradient-97);
        }

        .cls-98 {
          fill: url(#linear-gradient-98);
        }

        .cls-99 {
          fill: url(#linear-gradient-99);
        }

        .cls-100 {
          fill: url(#linear-gradient-100);
        }

        .cls-101 {
          fill: url(#linear-gradient-101);
        }

        .cls-102 {
          fill: url(#linear-gradient-102);
        }

        .cls-103 {
          fill: url(#linear-gradient-103);
        }

        .cls-104 {
          fill: url(#linear-gradient-104);
        }

        .cls-105 {
          fill: url(#linear-gradient-105);
        }

        .cls-106 {
          fill: url(#linear-gradient-106);
        }

        .cls-107 {
          fill: url(#linear-gradient-107);
        }

        .cls-108 {
          fill: url(#linear-gradient-108);
        }

        .cls-109 {
          fill: url(#linear-gradient-109);
        }

        .cls-110 {
          fill: url(#linear-gradient-110);
        }

        .cls-111 {
          fill: url(#linear-gradient-111);
        }

        .cls-112 {
          fill: url(#linear-gradient-112);
        }

        .cls-113 {
          fill: url(#linear-gradient-113);
        }

        .cls-114 {
          fill: url(#linear-gradient-114);
        }

        .cls-115 {
          fill: url(#linear-gradient-115);
        }

        .cls-116 {
          fill: url(#linear-gradient-116);
        }

        .cls-117 {
          fill: url(#linear-gradient-117);
        }

        .cls-118 {
          fill: url(#linear-gradient-118);
        }

        .cls-119 {
          fill: url(#linear-gradient-119);
        }

        .cls-120 {
          fill: url(#linear-gradient-120);
        }

        .cls-121 {
          fill: url(#linear-gradient-121);
        }

        .cls-122 {
          fill: url(#linear-gradient-122);
        }

        .cls-123 {
          fill: url(#linear-gradient-123);
        }

        .cls-124 {
          fill: url(#linear-gradient-124);
        }

        .cls-125 {
          fill: url(#linear-gradient-125);
        }

        .cls-126 {
          fill: url(#linear-gradient-126);
        }

        .cls-127 {
          fill: url(#linear-gradient-127);
        }

        .cls-128 {
          fill: url(#linear-gradient-128);
        }

        .cls-129 {
          fill: url(#linear-gradient-129);
        }

        .cls-130 {
          fill: url(#linear-gradient-130);
        }

        .cls-131 {
          fill: url(#linear-gradient-131);
        }

        .cls-132 {
          fill: url(#linear-gradient-132);
        }

        .cls-133 {
          fill: url(#linear-gradient-133);
        }

        .cls-134 {
          fill: url(#linear-gradient-134);
        }

        .cls-135 {
          fill: url(#linear-gradient-135);
        }

        .cls-136 {
          fill: url(#linear-gradient-136);
        }

        .cls-137 {
          fill: url(#linear-gradient-137);
        }

        .cls-138 {
          fill: url(#linear-gradient-138);
        }

        .cls-139 {
          fill: url(#linear-gradient-139);
        }

        .cls-140 {
          fill: url(#linear-gradient-140);
        }

        .cls-141 {
          fill: url(#linear-gradient-141);
        }

        .cls-142 {
          fill: url(#linear-gradient-142);
        }

        .cls-143 {
          fill: url(#linear-gradient-143);
        }

        .cls-144 {
          fill: url(#linear-gradient-144);
        }

        .cls-145 {
          fill: url(#linear-gradient-145);
        }

        .cls-146 {
          fill: url(#linear-gradient-146);
        }

        .cls-147 {
          fill: url(#linear-gradient-147);
        }

        .cls-148 {
          fill: url(#linear-gradient-148);
        }

        .cls-149 {
          fill: url(#linear-gradient-149);
        }

        .cls-150 {
          fill: url(#linear-gradient-150);
        }

        .cls-151 {
          fill: url(#linear-gradient-151);
        }

        .cls-152 {
          fill: url(#linear-gradient-152);
        }

        .cls-153 {
          fill: url(#linear-gradient-153);
        }

        .cls-154 {
          fill: url(#linear-gradient-154);
        }

        .cls-155 {
          fill: url(#linear-gradient-155);
        }

        .cls-156 {
          fill: url(#linear-gradient-156);
        }

        .cls-157 {
          fill: url(#linear-gradient-157);
        }

        .cls-158 {
          fill: url(#linear-gradient-158);
        }

        .cls-159 {
          fill: url(#linear-gradient-159);
        }

        .cls-160 {
          fill: url(#linear-gradient-160);
        }

        .cls-161 {
          fill: url(#linear-gradient-161);
        }

        .cls-162 {
          fill: url(#linear-gradient-162);
        }

        .cls-163 {
          fill: url(#linear-gradient-163);
        }

        .cls-164 {
          fill: url(#linear-gradient-164);
        }

        .cls-165 {
          fill: url(#linear-gradient-165);
        }

        .cls-166 {
          fill: url(#linear-gradient-166);
        }

        .cls-167 {
          fill: url(#linear-gradient-167);
        }

        .cls-168 {
          fill: url(#linear-gradient-168);
        }

        .cls-169 {
          fill: url(#linear-gradient-169);
        }

        .cls-170 {
          fill: url(#linear-gradient-170);
        }

        .cls-171 {
          fill: url(#linear-gradient-171);
        }

        .cls-172 {
          fill: url(#linear-gradient-172);
        }

        .cls-173 {
          fill: url(#linear-gradient-173);
        }

        .cls-174 {
          fill: url(#linear-gradient-174);
        }

        .cls-175 {
          fill: url(#linear-gradient-175);
        }

        .cls-176 {
          fill: url(#linear-gradient-176);
        }

        .cls-177 {
          fill: url(#linear-gradient-177);
        }

        .cls-178 {
          fill: url(#linear-gradient-178);
        }

        .cls-179 {
          fill: url(#linear-gradient-179);
        }

        .cls-180 {
          fill: url(#linear-gradient-180);
        }

        .cls-181 {
          fill: url(#linear-gradient-181);
        }

        .cls-182 {
          fill: url(#linear-gradient-182);
        }

        .cls-183 {
          fill: url(#linear-gradient-183);
        }

        .cls-184 {
          fill: url(#linear-gradient-184);
        }

        .cls-185 {
          fill: url(#linear-gradient-185);
        }

        .cls-186 {
          fill: url(#linear-gradient-186);
        }

        .cls-187 {
          fill: url(#linear-gradient-187);
        }

        .cls-188 {
          fill: url(#linear-gradient-188);
        }

        .cls-189 {
          fill: url(#linear-gradient-189);
        }

        .cls-190 {
          fill: url(#linear-gradient-190);
        }

        .cls-191 {
          fill: url(#linear-gradient-191);
        }

        .cls-192 {
          fill: url(#linear-gradient-192);
        }

        .cls-193 {
          fill: url(#linear-gradient-193);
        }

        .cls-194 {
          fill: url(#linear-gradient-194);
        }

        .cls-195 {
          fill: url(#linear-gradient-195);
        }

        .cls-196 {
          fill: url(#linear-gradient-196);
        }

        .cls-197 {
          fill: url(#linear-gradient-197);
        }

        .cls-198 {
          fill: url(#linear-gradient-198);
        }

        .cls-199 {
          fill: url(#linear-gradient-199);
        }

        .cls-200 {
          fill: url(#linear-gradient-200);
        }

        .cls-201 {
          fill: url(#linear-gradient-201);
        }

        .cls-202 {
          fill: url(#linear-gradient-202);
        }

        .cls-203 {
          fill: url(#linear-gradient-203);
        }

        .cls-204 {
          fill: url(#linear-gradient-204);
        }

        .cls-205 {
          fill: url(#linear-gradient-205);
        }

        .cls-206 {
          fill: url(#linear-gradient-206);
        }

        .cls-207 {
          fill: url(#linear-gradient-207);
        }

        .cls-208 {
          fill: url(#linear-gradient-208);
        }

        .cls-209 {
          fill: url(#linear-gradient-209);
        }

        .cls-210 {
          fill: url(#linear-gradient-210);
        }

        .cls-211 {
          fill: url(#linear-gradient-211);
        }

        .cls-212 {
          fill: url(#linear-gradient-212);
        }

        .cls-213 {
          fill: url(#linear-gradient-213);
        }

        .cls-214 {
          fill: url(#linear-gradient-214);
        }

        .cls-215 {
          fill: url(#linear-gradient-215);
        }

        .cls-216 {
          fill: url(#linear-gradient-216);
        }

        .cls-217 {
          fill: url(#linear-gradient-217);
        }

        .cls-218 {
          fill: url(#linear-gradient-218);
        }

        .cls-219 {
          fill: url(#linear-gradient-219);
        }

        .cls-220 {
          fill: url(#linear-gradient-220);
        }

        .cls-221 {
          fill: url(#linear-gradient-221);
        }

        .cls-222 {
          fill: url(#linear-gradient-222);
        }

        .cls-223 {
          fill: url(#linear-gradient-223);
        }

        .cls-224 {
          fill: url(#linear-gradient-224);
        }

        .cls-225 {
          fill: url(#linear-gradient-225);
        }

        .cls-226 {
          fill: url(#linear-gradient-226);
        }

        .cls-227 {
          fill: url(#linear-gradient-227);
        }

        .cls-228 {
          fill: url(#linear-gradient-228);
        }

        .cls-229 {
          fill: url(#linear-gradient-229);
        }

        .cls-230 {
          fill: url(#linear-gradient-230);
        }

        .cls-231 {
          fill: url(#linear-gradient-231);
        }

        .cls-232 {
          fill: url(#linear-gradient-232);
        }

        .cls-233 {
          fill: url(#linear-gradient-233);
        }

        .cls-234 {
          fill: url(#linear-gradient-234);
        }

        .cls-235 {
          fill: url(#linear-gradient-235);
        }

        .cls-236 {
          fill: url(#linear-gradient-236);
        }

        .cls-237 {
          fill: url(#linear-gradient-237);
        }

        .cls-238 {
          fill: url(#linear-gradient-238);
        }

        .cls-239 {
          fill: url(#linear-gradient-239);
        }

        .cls-240 {
          fill: url(#linear-gradient-240);
        }

        .cls-241 {
          fill: url(#linear-gradient-241);
        }

        .cls-242 {
          fill: url(#linear-gradient-242);
        }

        .cls-243 {
          fill: url(#linear-gradient-243);
        }

        .cls-244 {
          fill: url(#linear-gradient-244);
        }

        .cls-245 {
          fill: url(#linear-gradient-245);
        }

        .cls-246 {
          fill: url(#linear-gradient-246);
        }

        .cls-247 {
          fill: url(#linear-gradient-247);
        }

        .cls-248 {
          fill: url(#linear-gradient-248);
        }

        .cls-249 {
          fill: url(#linear-gradient-249);
        }

        .cls-250 {
          fill: url(#linear-gradient-250);
        }

        .cls-251 {
          fill: url(#linear-gradient-251);
        }

        .cls-252 {
          fill: url(#linear-gradient-252);
        }

        .cls-253 {
          fill: url(#linear-gradient-253);
        }

        .cls-254 {
          fill: url(#linear-gradient-254);
        }

        .cls-255 {
          fill: url(#linear-gradient-255);
        }

        .cls-256 {
          fill: url(#linear-gradient-256);
        }

        .cls-257 {
          fill: url(#linear-gradient-257);
        }

        .cls-258 {
          fill: url(#linear-gradient-258);
        }

        .cls-259 {
          fill: url(#linear-gradient-259);
        }

        .cls-260 {
          fill: url(#linear-gradient-260);
        }

        .cls-261 {
          fill: url(#linear-gradient-261);
        }

        .cls-262 {
          fill: url(#linear-gradient-262);
        }

        .cls-263 {
          fill: url(#linear-gradient-263);
        }

        .cls-264 {
          fill: url(#linear-gradient-264);
        }

        .cls-265 {
          fill: url(#linear-gradient-265);
        }

        .cls-266 {
          fill: url(#linear-gradient-266);
        }

        .cls-267 {
          fill: url(#linear-gradient-267);
        }

        .cls-268 {
          fill: url(#linear-gradient-268);
        }

        .cls-269 {
          fill: url(#linear-gradient-269);
        }

        .cls-270 {
          fill: url(#linear-gradient-270);
        }

        .cls-271 {
          fill: url(#linear-gradient-271);
        }

        .cls-272 {
          fill: url(#linear-gradient-272);
        }

        .cls-273 {
          fill: url(#linear-gradient-273);
        }

        .cls-274 {
          fill: url(#linear-gradient-274);
        }

        .cls-275 {
          fill: url(#linear-gradient-275);
        }

        .cls-276 {
          fill: url(#linear-gradient-276);
        }

        .cls-277 {
          fill: url(#linear-gradient-277);
        }

        .cls-278 {
          fill: url(#linear-gradient-278);
        }

        .cls-279 {
          fill: url(#linear-gradient-279);
        }

        .cls-280 {
          fill: url(#linear-gradient-280);
        }

        .cls-281 {
          fill: url(#linear-gradient-281);
        }

        .cls-282 {
          fill: url(#linear-gradient-282);
        }

        .cls-283 {
          fill: url(#linear-gradient-283);
        }

        .cls-284 {
          fill: url(#linear-gradient-284);
        }

        .cls-285 {
          fill: url(#linear-gradient-285);
        }

        .cls-286 {
          fill: url(#linear-gradient-286);
        }

        .cls-287 {
          fill: url(#linear-gradient-287);
        }

        .cls-288 {
          fill: url(#linear-gradient-288);
        }

        .cls-289 {
          fill: url(#linear-gradient-289);
        }

        .cls-290 {
          fill: url(#linear-gradient-290);
        }

        .cls-291 {
          fill: url(#linear-gradient-291);
        }

        .cls-292 {
          fill: url(#linear-gradient-292);
        }

        .cls-293 {
          fill: url(#linear-gradient-293);
        }

        .cls-294 {
          fill: url(#linear-gradient-294);
        }

        .cls-295 {
          fill: url(#linear-gradient-295);
        }

        .cls-296 {
          fill: url(#linear-gradient-296);
        }

        .cls-297 {
          fill: url(#linear-gradient-297);
        }

        .cls-298 {
          fill: url(#linear-gradient-298);
        }

        .cls-299 {
          fill: url(#linear-gradient-299);
        }

        .cls-300 {
          fill: url(#linear-gradient-300);
        }

        .cls-301 {
          fill: url(#linear-gradient-301);
        }

        .cls-302 {
          fill: url(#linear-gradient-302);
        }

        .cls-303 {
          fill: url(#linear-gradient-303);
        }

        .cls-304 {
          fill: url(#linear-gradient-304);
        }

        .cls-305 {
          fill: url(#linear-gradient-305);
        }

        .cls-306 {
          fill: url(#linear-gradient-306);
        }

        .cls-307 {
          fill: url(#linear-gradient-307);
        }

        .cls-308 {
          fill: url(#linear-gradient-308);
        }

        .cls-309 {
          fill: url(#linear-gradient-309);
        }

        .cls-310 {
          fill: url(#linear-gradient-310);
        }

        .cls-311 {
          fill: url(#linear-gradient-311);
        }

        .cls-312 {
          fill: url(#linear-gradient-312);
        }

        .cls-313 {
          fill: url(#linear-gradient-313);
        }

        .cls-314 {
          fill: url(#linear-gradient-314);
        }

        .cls-315 {
          fill: url(#linear-gradient-315);
        }

        .cls-316 {
          fill: url(#linear-gradient-316);
        }

        .cls-317 {
          fill: url(#linear-gradient-317);
        }

        .cls-318 {
          fill: url(#linear-gradient-318);
        }

        .cls-319 {
          fill: url(#linear-gradient-319);
        }

        .cls-320 {
          fill: url(#linear-gradient-320);
        }

        .cls-321 {
          fill: url(#linear-gradient-321);
        }

        .cls-322 {
          fill: url(#linear-gradient-322);
        }

        .cls-323 {
          fill: url(#linear-gradient-323);
        }

        .cls-324 {
          fill: url(#linear-gradient-324);
        }

        .cls-325 {
          fill: url(#linear-gradient-325);
        }

        .cls-326 {
          fill: url(#linear-gradient-326);
        }

        .cls-327 {
          fill: url(#linear-gradient-327);
        }

        .cls-328 {
          fill: url(#linear-gradient-328);
        }

        .cls-329 {
          fill: url(#linear-gradient-329);
        }

        .cls-330 {
          fill: url(#linear-gradient-330);
        }

        .cls-331 {
          fill: url(#linear-gradient-331);
        }

        .cls-332 {
          fill: url(#linear-gradient-332);
        }

        .cls-333 {
          fill: url(#linear-gradient-333);
        }

        .cls-334 {
          fill: url(#linear-gradient-334);
        }

        .cls-335 {
          fill: url(#linear-gradient-335);
        }

        .cls-336 {
          fill: url(#linear-gradient-336);
        }

        .cls-337 {
          fill: url(#linear-gradient-337);
        }

        .cls-338 {
          fill: url(#linear-gradient-338);
        }

        .cls-339 {
          fill: url(#linear-gradient-339);
        }

        .cls-340 {
          fill: url(#linear-gradient-340);
        }

        .cls-341 {
          fill: url(#linear-gradient-341);
        }

        .cls-342 {
          fill: url(#linear-gradient-342);
        }

        .cls-343 {
          fill: url(#linear-gradient-343);
        }

        .cls-344 {
          fill: url(#linear-gradient-344);
        }

        .cls-345 {
          fill: url(#linear-gradient-345);
        }

        .cls-346 {
          fill: url(#linear-gradient-346);
        }

        .cls-347 {
          fill: url(#linear-gradient-347);
        }

        .cls-348 {
          fill: url(#linear-gradient-348);
        }

        .cls-349 {
          fill: url(#linear-gradient-349);
        }

        .cls-350 {
          fill: url(#linear-gradient-350);
        }

        .cls-351 {
          fill: url(#linear-gradient-351);
        }

        .cls-352 {
          fill: url(#linear-gradient-352);
        }

        .cls-353 {
          fill: url(#linear-gradient-353);
        }

        .cls-354 {
          fill: url(#linear-gradient-354);
        }

        .cls-355 {
          fill: url(#linear-gradient-355);
        }

        .cls-356 {
          fill: url(#linear-gradient-356);
        }

        .cls-357 {
          fill: url(#linear-gradient-357);
        }

        .cls-358 {
          fill: url(#linear-gradient-358);
        }

        .cls-359 {
          fill: url(#linear-gradient-359);
        }

        .cls-360 {
          fill: url(#linear-gradient-360);
        }

        .cls-361 {
          fill: url(#linear-gradient-361);
        }

        .cls-362 {
          fill: url(#linear-gradient-362);
        }

        .cls-363 {
          fill: url(#linear-gradient-363);
        }

        .cls-364 {
          fill: url(#linear-gradient-364);
        }

        .cls-365 {
          fill: url(#linear-gradient-365);
        }

        .cls-366 {
          fill: url(#linear-gradient-366);
        }

        .cls-367 {
          fill: url(#linear-gradient-367);
        }

        .cls-368 {
          fill: url(#linear-gradient-368);
        }

        .cls-369 {
          fill: url(#linear-gradient-369);
        }

        .cls-370 {
          fill: url(#linear-gradient-370);
        }

        .cls-371 {
          fill: url(#linear-gradient-371);
        }

        .cls-372 {
          fill: url(#linear-gradient-372);
        }

        .cls-373 {
          fill: url(#linear-gradient-373);
        }

        .cls-374 {
          fill: url(#linear-gradient-374);
        }

        .cls-375 {
          fill: url(#linear-gradient-375);
        }

        .cls-376 {
          fill: url(#linear-gradient-376);
        }

        .cls-377 {
          fill: url(#linear-gradient-377);
        }

        .cls-378 {
          fill: url(#linear-gradient-378);
        }

        .cls-379 {
          fill: url(#linear-gradient-379);
        }

        .cls-380 {
          fill: url(#linear-gradient-380);
        }

        .cls-381 {
          fill: url(#linear-gradient-381);
        }

        .cls-382 {
          fill: url(#linear-gradient-382);
        }

        .cls-383 {
          fill: url(#linear-gradient-383);
        }

        .cls-384 {
          fill: url(#linear-gradient-384);
        }

        .cls-385 {
          fill: url(#linear-gradient-385);
        }

        .cls-386 {
          fill: url(#linear-gradient-386);
        }

        .cls-387 {
          fill: url(#linear-gradient-387);
        }

        .cls-388 {
          fill: url(#linear-gradient-388);
        }

        .cls-389 {
          fill: url(#linear-gradient-389);
        }

        .cls-390 {
          fill: url(#linear-gradient-390);
        }

        .cls-391 {
          fill: url(#linear-gradient-391);
        }

        .cls-392 {
          fill: url(#linear-gradient-392);
        }

        .cls-393 {
          fill: url(#linear-gradient-393);
        }

        .cls-394 {
          fill: url(#linear-gradient-394);
        }

        .cls-395 {
          fill: url(#linear-gradient-395);
        }

        .cls-396 {
          fill: url(#linear-gradient-396);
        }

        .cls-397 {
          fill: url(#linear-gradient-397);
        }

        .cls-398 {
          fill: url(#linear-gradient-398);
        }

        .cls-399 {
          fill: url(#linear-gradient-399);
        }

        .cls-400 {
          fill: url(#linear-gradient-400);
        }

        .cls-401 {
          fill: url(#linear-gradient-401);
        }

        .cls-402 {
          fill: url(#linear-gradient-402);
        }

        .cls-403 {
          fill: url(#linear-gradient-403);
        }

        .cls-404 {
          fill: url(#linear-gradient-404);
        }

        .cls-405 {
          fill: url(#linear-gradient-405);
        }

        .cls-406 {
          fill: url(#linear-gradient-406);
        }

        .cls-407 {
          fill: url(#linear-gradient-407);
        }

        .cls-408 {
          fill: url(#linear-gradient-408);
        }

        .cls-409 {
          fill: url(#linear-gradient-409);
        }

        .cls-410 {
          fill: url(#linear-gradient-410);
        }

        .cls-411 {
          fill: url(#linear-gradient-411);
        }

        .cls-412 {
          fill: url(#linear-gradient-412);
        }

        .cls-413 {
          fill: url(#linear-gradient-413);
        }

        .cls-414 {
          fill: url(#linear-gradient-414);
        }

        .cls-415 {
          fill: url(#linear-gradient-415);
        }

        .cls-416 {
          fill: url(#linear-gradient-416);
        }

        .cls-417 {
          fill: url(#linear-gradient-417);
        }

        .cls-418 {
          fill: url(#linear-gradient-418);
        }

        .cls-419 {
          fill: url(#linear-gradient-419);
        }

        .cls-420 {
          fill: url(#linear-gradient-420);
        }

        .cls-421 {
          fill: url(#linear-gradient-421);
        }

        .cls-422 {
          fill: url(#linear-gradient-422);
        }

        .cls-423 {
          fill: url(#linear-gradient-423);
        }

        .cls-424 {
          fill: url(#linear-gradient-424);
        }

        .cls-425 {
          fill: url(#linear-gradient-425);
        }

        .cls-426 {
          fill: url(#linear-gradient-426);
        }

        .cls-427 {
          fill: url(#linear-gradient-427);
        }

        .cls-428 {
          fill: url(#linear-gradient-428);
        }

        .cls-429 {
          fill: url(#linear-gradient-429);
        }

        .cls-430 {
          fill: url(#linear-gradient-430);
        }

        .cls-431 {
          fill: url(#linear-gradient-431);
        }

        .cls-432 {
          fill: url(#linear-gradient-432);
        }

        .cls-433 {
          fill: url(#linear-gradient-433);
        }

        .cls-434 {
          fill: url(#linear-gradient-434);
        }

        .cls-435 {
          fill: url(#linear-gradient-435);
        }

        .cls-436 {
          fill: url(#linear-gradient-436);
        }

        .cls-437 {
          fill: url(#linear-gradient-437);
        }

        .cls-438 {
          fill: url(#linear-gradient-438);
        }

        .cls-439 {
          fill: url(#linear-gradient-439);
        }

        .cls-440 {
          fill: url(#linear-gradient-440);
        }

        .cls-441 {
          fill: url(#linear-gradient-441);
        }

        .cls-442 {
          fill: url(#linear-gradient-442);
        }

        .cls-443 {
          fill: url(#linear-gradient-443);
        }

        .cls-444 {
          fill: url(#linear-gradient-444);
        }

        .cls-445 {
          fill: url(#linear-gradient-445);
        }

        .cls-446 {
          fill: url(#linear-gradient-446);
        }

        .cls-447 {
          fill: url(#linear-gradient-447);
        }

        .cls-448 {
          fill: url(#linear-gradient-448);
        }

        .cls-449 {
          fill: url(#linear-gradient-449);
        }

        .cls-450 {
          fill: url(#linear-gradient-450);
        }

        .cls-451 {
          fill: url(#linear-gradient-451);
        }

        .cls-452 {
          fill: url(#linear-gradient-452);
        }

        .cls-453 {
          fill: url(#linear-gradient-453);
        }

        .cls-454 {
          fill: url(#linear-gradient-454);
        }

        .cls-455 {
          fill: url(#linear-gradient-455);
        }

        .cls-456 {
          fill: url(#linear-gradient-456);
        }

        .cls-457 {
          fill: url(#linear-gradient-457);
        }

        .cls-458 {
          fill: url(#linear-gradient-458);
        }

        .cls-459 {
          fill: url(#linear-gradient-459);
        }

        .cls-460 {
          fill: url(#linear-gradient-460);
        }

        .cls-461 {
          fill: url(#linear-gradient-461);
        }

        .cls-462 {
          fill: url(#linear-gradient-462);
        }

        .cls-463 {
          fill: url(#linear-gradient-463);
        }

        .cls-464 {
          fill: url(#linear-gradient-464);
        }

        .cls-465 {
          fill: url(#linear-gradient-465);
        }

        .cls-466 {
          fill: url(#linear-gradient-466);
        }

        .cls-467 {
          fill: url(#linear-gradient-467);
        }

        .cls-468 {
          fill: url(#linear-gradient-468);
        }

        .cls-469 {
          fill: url(#linear-gradient-469);
        }

        .cls-470 {
          fill: url(#linear-gradient-470);
        }

        .cls-471 {
          fill: url(#linear-gradient-471);
        }

        .cls-472 {
          fill: url(#linear-gradient-472);
        }

        .cls-473 {
          fill: url(#linear-gradient-473);
        }

        .cls-474 {
          fill: url(#linear-gradient-474);
        }

        .cls-475 {
          fill: url(#linear-gradient-475);
        }

        .cls-476 {
          fill: url(#linear-gradient-476);
        }

        .cls-477 {
          fill: url(#linear-gradient-477);
        }

        .cls-478 {
          fill: url(#linear-gradient-478);
        }

        .cls-479 {
          fill: url(#linear-gradient-479);
        }

        .cls-480 {
          fill: url(#linear-gradient-480);
        }

        .cls-481 {
          fill: url(#linear-gradient-481);
        }

        .cls-482 {
          fill: url(#linear-gradient-482);
        }

        .cls-483 {
          fill: url(#linear-gradient-483);
        }

        .cls-484 {
          fill: url(#linear-gradient-484);
        }

        .cls-485 {
          fill: url(#linear-gradient-485);
        }

        .cls-486 {
          fill: url(#linear-gradient-486);
        }

        .cls-487 {
          fill: url(#linear-gradient-487);
        }

        .cls-488 {
          fill: url(#linear-gradient-488);
        }

        .cls-489 {
          fill: url(#linear-gradient-489);
        }

        .cls-490 {
          fill: url(#linear-gradient-490);
        }

        .cls-491 {
          fill: url(#linear-gradient-491);
        }

        .cls-492 {
          fill: url(#linear-gradient-492);
        }

        .cls-493 {
          fill: url(#linear-gradient-493);
        }

        .cls-494 {
          fill: url(#linear-gradient-494);
        }

        .cls-495 {
          fill: url(#linear-gradient-495);
        }

        .cls-496 {
          fill: url(#linear-gradient-496);
        }

        .cls-497 {
          fill: url(#linear-gradient-497);
        }

        .cls-498 {
          fill: url(#linear-gradient-498);
        }

        .cls-499 {
          fill: url(#linear-gradient-499);
        }

        .cls-500 {
          fill: url(#linear-gradient-500);
        }

        .cls-501 {
          fill: url(#linear-gradient-501);
        }

        .cls-502 {
          fill: url(#linear-gradient-502);
        }

        .cls-503 {
          fill: url(#linear-gradient-503);
        }

        .cls-504 {
          fill: url(#linear-gradient-504);
        }

        .cls-505 {
          fill: url(#linear-gradient-505);
        }

        .cls-506 {
          fill: url(#linear-gradient-506);
        }

        .cls-507 {
          fill: url(#linear-gradient-507);
        }

        .cls-508 {
          fill: url(#linear-gradient-508);
        }

        .cls-509 {
          fill: url(#linear-gradient-509);
        }

        .cls-510 {
          fill: url(#linear-gradient-510);
        }

        .cls-511 {
          fill: url(#linear-gradient-511);
        }

        .cls-512 {
          fill: url(#linear-gradient-512);
        }

        .cls-513 {
          fill: url(#linear-gradient-513);
        }

        .cls-514 {
          fill: url(#linear-gradient-514);
        }

        .cls-515 {
          fill: url(#linear-gradient-515);
        }

        .cls-516 {
          fill: url(#linear-gradient-516);
        }

        .cls-517 {
          fill: url(#linear-gradient-517);
        }

        .cls-518 {
          fill: url(#linear-gradient-518);
        }

        .cls-519 {
          fill: url(#linear-gradient-519);
        }

        .cls-520 {
          fill: url(#linear-gradient-520);
        }

        .cls-521 {
          fill: url(#linear-gradient-521);
        }

        .cls-522 {
          fill: url(#linear-gradient-522);
        }

        .cls-523 {
          fill: url(#linear-gradient-523);
        }

        .cls-524 {
          fill: url(#linear-gradient-524);
        }

        .cls-525 {
          fill: url(#linear-gradient-525);
        }

        .cls-526 {
          fill: url(#linear-gradient-526);
        }

        .cls-527 {
          fill: url(#linear-gradient-527);
        }

        .cls-528 {
          fill: url(#linear-gradient-528);
        }

        .cls-529 {
          fill: url(#linear-gradient-529);
        }

        .cls-530 {
          fill: url(#linear-gradient-530);
        }

        .cls-531 {
          fill: url(#linear-gradient-531);
        }

        .cls-532 {
          fill: url(#linear-gradient-532);
        }

        .cls-533 {
          fill: url(#linear-gradient-533);
        }

        .cls-534 {
          fill: url(#linear-gradient-534);
        }

        .cls-535 {
          fill: url(#linear-gradient-535);
        }

        .cls-536 {
          fill: url(#linear-gradient-536);
        }

        .cls-537 {
          fill: url(#linear-gradient-537);
        }

        .cls-538 {
          fill: url(#linear-gradient-538);
        }

        .cls-539 {
          fill: url(#linear-gradient-539);
        }

        .cls-540 {
          fill: url(#linear-gradient-540);
        }

        .cls-541 {
          fill: url(#linear-gradient-541);
        }

        .cls-542 {
          fill: url(#linear-gradient-542);
        }

        .cls-543 {
          fill: url(#linear-gradient-543);
        }

        .cls-544 {
          fill: url(#linear-gradient-544);
        }

        .cls-545 {
          fill: url(#linear-gradient-545);
        }

        .cls-546 {
          fill: url(#linear-gradient-546);
        }

        .cls-547 {
          fill: url(#linear-gradient-547);
        }

        .cls-548 {
          fill: url(#linear-gradient-548);
        }

        .cls-549 {
          fill: url(#linear-gradient-549);
        }

        .cls-550 {
          fill: url(#linear-gradient-550);
        }

        .cls-551 {
          fill: url(#linear-gradient-551);
        }

        .cls-552 {
          fill: url(#linear-gradient-552);
        }

        .cls-553 {
          fill: url(#linear-gradient-553);
        }

        .cls-554 {
          fill: url(#linear-gradient-554);
        }

        .cls-555 {
          fill: url(#linear-gradient-555);
        }

        .cls-556 {
          fill: url(#linear-gradient-556);
        }

        .cls-557 {
          fill: url(#linear-gradient-557);
        }

        .cls-558 {
          fill: url(#linear-gradient-558);
        }

        .cls-559 {
          fill: url(#linear-gradient-559);
        }

        .cls-560 {
          fill: url(#linear-gradient-560);
        }

        .cls-561 {
          fill: url(#linear-gradient-561);
        }

        .cls-562 {
          fill: url(#linear-gradient-562);
        }

        .cls-563 {
          fill: url(#linear-gradient-563);
        }

        .cls-564 {
          fill: url(#linear-gradient-564);
        }

        .cls-565 {
          fill: url(#linear-gradient-565);
        }

        .cls-566 {
          fill: url(#linear-gradient-566);
        }

        .cls-567 {
          fill: url(#linear-gradient-567);
        }

        .cls-568 {
          fill: url(#linear-gradient-568);
        }

        .cls-569 {
          fill: url(#linear-gradient-569);
        }

        .cls-570 {
          fill: url(#linear-gradient-570);
        }

        .cls-571 {
          fill: url(#linear-gradient-571);
        }

        .cls-572 {
          fill: url(#linear-gradient-572);
        }

        .cls-573 {
          fill: url(#linear-gradient-573);
        }

        .cls-574 {
          fill: url(#linear-gradient-574);
        }

        .cls-575 {
          fill: url(#linear-gradient-575);
        }

        .cls-576 {
          fill: url(#linear-gradient-576);
        }

        .cls-577 {
          fill: url(#linear-gradient-577);
        }

        .cls-578 {
          fill: url(#linear-gradient-578);
        }
      </style>
      <linearGradient id="linear-gradient" x1="4.45" y1="94.71" x2="4.45" y2="85.24" gradientUnits="userSpaceOnUse">
        <stop offset="0" stop-color="#f15a24" />
        <stop offset="0.5" stop-color="#f17924" />
        <stop offset="1" stop-color="#f19d23" />
      </linearGradient>
      <linearGradient id="linear-gradient-2" x1="4.59" y1="94.63" x2="4.59" y2="85.16" xlink:href="#linear-gradient" />
      <linearGradient id="linear-gradient-3" x1="4.98" y1="94.41" x2="4.98" y2="84.94" xlink:href="#linear-gradient" />
      <linearGradient id="linear-gradient-4" x1="5.62" y1="94.04" x2="5.62" y2="84.57" xlink:href="#linear-gradient" />
      <linearGradient id="linear-gradient-5" x1="6.48" y1="93.53" x2="6.48" y2="84.07" xlink:href="#linear-gradient" />
      <linearGradient id="linear-gradient-6" x1="7.54" y1="92.9" x2="7.54" y2="83.44" xlink:href="#linear-gradient" />
      <linearGradient id="linear-gradient-7" x1="8.78" y1="92.15" x2="8.78" y2="82.68" xlink:href="#linear-gradient" />
      <linearGradient id="linear-gradient-8" x1="10.19" y1="91.28" x2="10.19" y2="81.81" xlink:href="#linear-gradient" />
      <linearGradient id="linear-gradient-9" x1="11.76" y1="90.3" x2="11.76" y2="80.83" xlink:href="#linear-gradient" />
      <linearGradient id="linear-gradient-10" x1="13.45" y1="89.22" x2="13.45" y2="79.76" xlink:href="#linear-gradient" />
      <linearGradient id="linear-gradient-11" x1="15.25" y1="88.05" x2="15.25" y2="78.58" xlink:href="#linear-gradient" />
      <linearGradient id="linear-gradient-12" x1="17.15" y1="86.78" x2="17.15" y2="77.32" xlink:href="#linear-gradient" />
      <linearGradient id="linear-gradient-13" x1="19.13" y1="85.44" x2="19.13" y2="75.97" xlink:href="#linear-gradient" />
      <linearGradient id="linear-gradient-14" x1="21.16" y1="84.02" x2="21.16" y2="74.55" xlink:href="#linear-gradient" />
      <linearGradient id="linear-gradient-15" x1="23.23" y1="82.53" x2="23.23" y2="73.07" xlink:href="#linear-gradient" />
      <linearGradient id="linear-gradient-16" x1="25.33" y1="80.99" x2="25.33" y2="71.52" xlink:href="#linear-gradient" />
      <linearGradient id="linear-gradient-17" x1="27.42" y1="79.38" x2="27.42" y2="69.92" xlink:href="#linear-gradient" />
      <linearGradient id="linear-gradient-18" x1="29.5" y1="77.73" x2="29.5" y2="68.26" xlink:href="#linear-gradient" />
      <linearGradient id="linear-gradient-19" x1="31.55" y1="76.04" x2="31.55" y2="66.57" xlink:href="#linear-gradient" />
      <linearGradient id="linear-gradient-20" x1="33.55" y1="74.31" x2="33.55" y2="64.85" xlink:href="#linear-gradient" />
      <linearGradient id="linear-gradient-21" x1="35.47" y1="72.56" x2="35.47" y2="63.09" xlink:href="#linear-gradient" />
      <linearGradient id="linear-gradient-22" x1="37.31" y1="70.78" x2="37.31" y2="61.32" xlink:href="#linear-gradient" />
      <linearGradient id="linear-gradient-23" x1="39.04" y1="69" x2="39.04" y2="59.53" xlink:href="#linear-gradient" />
      <linearGradient id="linear-gradient-24" x1="40.64" y1="67.2" x2="40.64" y2="57.73" xlink:href="#linear-gradient" />
      <linearGradient id="linear-gradient-25" x1="42.11" y1="65.4" x2="42.11" y2="55.94" xlink:href="#linear-gradient" />
      <linearGradient id="linear-gradient-26" x1="42.92" y1="64.32" x2="42.92" y2="54.86" xlink:href="#linear-gradient" />
      <linearGradient id="linear-gradient-27" x1="44.25" y1="62.56" x2="44.25" y2="53.09" xlink:href="#linear-gradient" />
      <linearGradient id="linear-gradient-28" x1="45.94" y1="60.31" x2="45.94" y2="50.84" xlink:href="#linear-gradient" />
      <linearGradient id="linear-gradient-29" x1="47.44" y1="58.33" x2="47.44" y2="48.86" xlink:href="#linear-gradient" />
      <linearGradient id="linear-gradient-30" x1="48.18" y1="57.35" x2="48.18" y2="47.89" xlink:href="#linear-gradient" />
      <linearGradient id="linear-gradient-31" x1="48.81" y1="56.55" x2="48.81" y2="47.09" xlink:href="#linear-gradient" />
      <linearGradient id="linear-gradient-32" x1="49.54" y1="55.58" x2="49.54" y2="46.11" xlink:href="#linear-gradient" />
      <linearGradient id="linear-gradient-33" x1="50.35" y1="54.45" x2="50.35" y2="44.99" xlink:href="#linear-gradient" />
      <linearGradient id="linear-gradient-34" x1="51.23" y1="53.18" x2="51.23" y2="43.71" xlink:href="#linear-gradient" />
      <linearGradient id="linear-gradient-35" x1="52.18" y1="51.76" x2="52.18" y2="42.3" xlink:href="#linear-gradient" />
      <linearGradient id="linear-gradient-36" x1="53.16" y1="50.22" x2="53.16" y2="40.75" xlink:href="#linear-gradient" />
      <linearGradient id="linear-gradient-37" x1="54.18" y1="48.56" x2="54.18" y2="39.09" xlink:href="#linear-gradient" />
      <linearGradient id="linear-gradient-38" x1="55.22" y1="46.79" x2="55.22" y2="37.32" xlink:href="#linear-gradient" />
      <linearGradient id="linear-gradient-39" x1="56.26" y1="44.92" x2="56.26" y2="35.46" xlink:href="#linear-gradient" />
      <linearGradient id="linear-gradient-40" x1="57.29" y1="42.97" x2="57.29" y2="33.5" xlink:href="#linear-gradient" />
      <linearGradient id="linear-gradient-41" x1="58.31" y1="40.94" x2="58.31" y2="31.47" xlink:href="#linear-gradient" />
      <linearGradient id="linear-gradient-42" x1="59.28" y1="38.83" x2="59.28" y2="29.37" xlink:href="#linear-gradient" />
      <linearGradient id="linear-gradient-43" x1="60.21" y1="36.68" x2="60.21" y2="27.21" xlink:href="#linear-gradient" />
      <linearGradient id="linear-gradient-44" x1="61.08" y1="34.47" x2="61.08" y2="25" xlink:href="#linear-gradient" />
      <linearGradient id="linear-gradient-45" x1="61.88" y1="32.22" x2="61.88" y2="22.75" xlink:href="#linear-gradient" />
      <linearGradient id="linear-gradient-46" x1="62.58" y1="29.95" x2="62.58" y2="20.48" xlink:href="#linear-gradient" />
      <linearGradient id="linear-gradient-47" x1="63.19" y1="27.65" x2="63.19" y2="18.19" xlink:href="#linear-gradient" />
      <linearGradient id="linear-gradient-48" x1="63.68" y1="25.35" x2="63.68" y2="15.88" xlink:href="#linear-gradient" />
      <linearGradient id="linear-gradient-49" x1="64.01" y1="23.12" x2="64.01" y2="13.65" xlink:href="#linear-gradient" />
      <linearGradient id="linear-gradient-50" x1="64.08" y1="20.91" x2="64.08" y2="11.44" xlink:href="#linear-gradient" />
      <linearGradient id="linear-gradient-51" x1="63.89" y1="18.7" x2="63.89" y2="9.23" xlink:href="#linear-gradient" />
      <linearGradient id="linear-gradient-52" x1="63.44" y1="16.58" x2="63.44" y2="7.11" xlink:href="#linear-gradient" />
      <linearGradient id="linear-gradient-53" x1="62.75" y1="14.63" x2="62.75" y2="5.17" xlink:href="#linear-gradient" />
      <linearGradient id="linear-gradient-54" x1="61.83" y1="12.95" x2="61.83" y2="3.48" xlink:href="#linear-gradient" />
      <linearGradient id="linear-gradient-55" x1="60.67" y1="11.62" x2="60.67" y2="2.15" xlink:href="#linear-gradient" />
      <linearGradient id="linear-gradient-56" x1="59.29" y1="10.72" x2="59.29" y2="1.26" xlink:href="#linear-gradient" />
      <linearGradient id="linear-gradient-57" x1="57.64" y1="10.2" x2="57.64" y2="0.73" xlink:href="#linear-gradient" />
      <linearGradient id="linear-gradient-58" x1="56" y1="9.91" x2="56" y2="0.44" xlink:href="#linear-gradient" />
      <linearGradient id="linear-gradient-59" x1="54.41" y1="9.89" x2="54.41" y2="0.42" xlink:href="#linear-gradient" />
      <linearGradient id="linear-gradient-60" x1="52.88" y1="10.17" x2="52.88" y2="0.71" xlink:href="#linear-gradient" />
      <linearGradient id="linear-gradient-61" x1="51.4" y1="10.8" x2="51.4" y2="1.33" xlink:href="#linear-gradient" />
      <linearGradient id="linear-gradient-62" x1="49.97" y1="11.8" x2="49.97" y2="2.33" xlink:href="#linear-gradient" />
      <linearGradient id="linear-gradient-63" x1="48.58" y1="13.21" x2="48.58" y2="3.74" xlink:href="#linear-gradient" />
      <linearGradient id="linear-gradient-64" x1="47.24" y1="15.06" x2="47.24" y2="5.6" xlink:href="#linear-gradient" />
      <linearGradient id="linear-gradient-65" x1="45.94" y1="17.4" x2="45.94" y2="7.93" xlink:href="#linear-gradient" />
      <linearGradient id="linear-gradient-66" x1="44.69" y1="20.2" x2="44.69" y2="10.74" xlink:href="#linear-gradient" />
      <linearGradient id="linear-gradient-67" x1="43.95" y1="22.14" x2="43.95" y2="12.68" xlink:href="#linear-gradient" />
      <linearGradient id="linear-gradient-68" x1="43.27" y1="24.11" x2="43.27" y2="14.64" xlink:href="#linear-gradient" />
      <linearGradient id="linear-gradient-69" x1="42.65" y1="26.11" x2="42.65" y2="16.64" xlink:href="#linear-gradient" />
      <linearGradient id="linear-gradient-70" x1="42.08" y1="28.12" x2="42.08" y2="18.65" xlink:href="#linear-gradient" />
      <linearGradient id="linear-gradient-71" x1="41.57" y1="30.15" x2="41.57" y2="20.68" xlink:href="#linear-gradient" />
      <linearGradient id="linear-gradient-72" x1="41.1" y1="32.19" x2="41.1" y2="22.73" xlink:href="#linear-gradient" />
      <linearGradient id="linear-gradient-73" x1="40.68" y1="34.24" x2="40.68" y2="24.77" xlink:href="#linear-gradient" />
      <linearGradient id="linear-gradient-74" x1="40.29" y1="36.29" x2="40.29" y2="26.83" xlink:href="#linear-gradient" />
      <linearGradient id="linear-gradient-75" x1="39.94" y1="38.34" x2="39.94" y2="28.88" xlink:href="#linear-gradient" />
      <linearGradient id="linear-gradient-76" x1="39.62" y1="40.39" x2="39.62" y2="30.92" xlink:href="#linear-gradient" />
      <linearGradient id="linear-gradient-77" x1="39.33" y1="42.42" x2="39.33" y2="32.96" xlink:href="#linear-gradient" />
      <linearGradient id="linear-gradient-78" x1="39.06" y1="44.44" x2="39.06" y2="34.98" xlink:href="#linear-gradient" />
      <linearGradient id="linear-gradient-79" x1="38.81" y1="46.44" x2="38.81" y2="36.98" xlink:href="#linear-gradient" />
      <linearGradient id="linear-gradient-80" x1="38.57" y1="48.42" x2="38.57" y2="38.95" xlink:href="#linear-gradient" />
      <linearGradient id="linear-gradient-81" x1="38.35" y1="50.37" x2="38.35" y2="40.9" xlink:href="#linear-gradient" />
      <linearGradient id="linear-gradient-82" x1="38.13" y1="52.28" x2="38.13" y2="42.82" xlink:href="#linear-gradient" />
      <linearGradient id="linear-gradient-83" x1="37.92" y1="54.16" x2="37.92" y2="44.7" xlink:href="#linear-gradient" />
      <linearGradient id="linear-gradient-84" x1="37.71" y1="56" x2="37.71" y2="46.54" xlink:href="#linear-gradient" />
      <linearGradient id="linear-gradient-85" x1="37.49" y1="57.8" x2="37.49" y2="48.33" xlink:href="#linear-gradient" />
      <linearGradient id="linear-gradient-86" x1="37.26" y1="59.54" x2="37.26" y2="50.07" xlink:href="#linear-gradient" />
      <linearGradient id="linear-gradient-87" x1="37" y1="61.4" x2="37" y2="51.93" xlink:href="#linear-gradient" />
      <linearGradient id="linear-gradient-88" x1="36.72" y1="63.55" x2="36.72" y2="54.08" xlink:href="#linear-gradient" />
      <linearGradient id="linear-gradient-89" x1="36.43" y1="65.86" x2="36.43" y2="56.39" xlink:href="#linear-gradient" />
      <linearGradient id="linear-gradient-90" x1="36.13" y1="68.3" x2="36.13" y2="58.83" xlink:href="#linear-gradient" />
      <linearGradient id="linear-gradient-91" x1="35.83" y1="70.84" x2="35.83" y2="61.37" xlink:href="#linear-gradient" />
      <linearGradient id="linear-gradient-92" x1="35.53" y1="73.44" x2="35.53" y2="63.97" xlink:href="#linear-gradient" />
      <linearGradient id="linear-gradient-93" x1="35.23" y1="76.07" x2="35.23" y2="66.6" xlink:href="#linear-gradient" />
      <linearGradient id="linear-gradient-94" x1="34.94" y1="78.7" x2="34.94" y2="69.23" xlink:href="#linear-gradient" />
      <linearGradient id="linear-gradient-95" x1="34.66" y1="81.29" x2="34.66" y2="71.82" xlink:href="#linear-gradient" />
      <linearGradient id="linear-gradient-96" x1="34.4" y1="83.81" x2="34.4" y2="74.35" xlink:href="#linear-gradient" />
      <linearGradient id="linear-gradient-97" x1="34.14" y1="86.23" x2="34.14" y2="76.77" xlink:href="#linear-gradient" />
      <linearGradient id="linear-gradient-98" x1="33.91" y1="88.51" x2="33.91" y2="79.05" xlink:href="#linear-gradient" />
      <linearGradient id="linear-gradient-99" x1="33.7" y1="90.63" x2="33.7" y2="81.16" xlink:href="#linear-gradient" />
      <linearGradient id="linear-gradient-100" x1="33.51" y1="92.53" x2="33.51" y2="83.07" xlink:href="#linear-gradient" />
      <linearGradient id="linear-gradient-101" x1="33.35" y1="94.2" x2="33.35" y2="84.74" xlink:href="#linear-gradient" />
      <linearGradient id="linear-gradient-102" x1="33.21" y1="95.6" x2="33.21" y2="86.14" xlink:href="#linear-gradient" />
      <linearGradient id="linear-gradient-103" x1="33.12" y1="96.7" x2="33.12" y2="87.23" xlink:href="#linear-gradient" />
      <linearGradient id="linear-gradient-104" x1="33.05" y1="97.46" x2="33.05" y2="87.99" xlink:href="#linear-gradient" />
      <linearGradient id="linear-gradient-105" x1="33.03" y1="97.84" x2="33.03" y2="88.38" xlink:href="#linear-gradient" />
      <linearGradient id="linear-gradient-106" x1="33.04" y1="97.83" x2="33.04" y2="88.36" xlink:href="#linear-gradient" />
      <linearGradient id="linear-gradient-107" x1="33.09" y1="97.45" x2="33.09" y2="87.99" xlink:href="#linear-gradient" />
      <linearGradient id="linear-gradient-108" x1="33.18" y1="96.75" x2="33.18" y2="87.29" xlink:href="#linear-gradient" />
      <linearGradient id="linear-gradient-109" x1="33.31" y1="95.76" x2="33.31" y2="86.29" xlink:href="#linear-gradient" />
      <linearGradient id="linear-gradient-110" x1="33.49" y1="94.5" x2="33.49" y2="85.03" xlink:href="#linear-gradient" />
      <linearGradient id="linear-gradient-111" x1="33.73" y1="92.99" x2="33.73" y2="83.52" xlink:href="#linear-gradient" />
      <linearGradient id="linear-gradient-112" x1="34.01" y1="91.27" x2="34.01" y2="81.81" xlink:href="#linear-gradient" />
      <linearGradient id="linear-gradient-113" x1="34.36" y1="89.37" x2="34.36" y2="79.9" xlink:href="#linear-gradient" />
      <linearGradient id="linear-gradient-114" x1="34.77" y1="87.3" x2="34.77" y2="77.84" xlink:href="#linear-gradient" />
      <linearGradient id="linear-gradient-115" x1="35.24" y1="85.11" x2="35.24" y2="75.64" xlink:href="#linear-gradient" />
      <linearGradient id="linear-gradient-116" x1="35.78" y1="82.81" x2="35.78" y2="73.34" xlink:href="#linear-gradient" />
      <linearGradient id="linear-gradient-117" x1="36.4" y1="80.44" x2="36.4" y2="70.97" xlink:href="#linear-gradient" />
      <linearGradient id="linear-gradient-118" x1="37.09" y1="78.01" x2="37.09" y2="68.55" xlink:href="#linear-gradient" />
      <linearGradient id="linear-gradient-119" x1="37.86" y1="75.57" x2="37.86" y2="66.1" xlink:href="#linear-gradient" />
      <linearGradient id="linear-gradient-120" x1="38.72" y1="73.13" x2="38.72" y2="63.66" xlink:href="#linear-gradient" />
      <linearGradient id="linear-gradient-121" x1="39.66" y1="70.73" x2="39.66" y2="61.26" xlink:href="#linear-gradient" />
      <linearGradient id="linear-gradient-122" x1="40.7" y1="68.39" x2="40.7" y2="58.92" xlink:href="#linear-gradient" />
      <linearGradient id="linear-gradient-123" x1="41.82" y1="66.13" x2="41.82" y2="56.67" xlink:href="#linear-gradient" />
      <linearGradient id="linear-gradient-124" x1="43.05" y1="64" x2="43.05" y2="54.53" xlink:href="#linear-gradient" />
      <linearGradient id="linear-gradient-125" x1="44.37" y1="62" x2="44.37" y2="52.54" xlink:href="#linear-gradient" />
      <linearGradient id="linear-gradient-126" x1="45.81" y1="60.18" x2="45.81" y2="50.72" xlink:href="#linear-gradient" />
      <linearGradient id="linear-gradient-127" x1="47.35" y1="58.56" x2="47.35" y2="49.1" xlink:href="#linear-gradient" />
      <linearGradient id="linear-gradient-128" x1="49" y1="57.17" x2="49" y2="47.7" xlink:href="#linear-gradient" />
      <linearGradient id="linear-gradient-129" x1="50.77" y1="56.03" x2="50.77" y2="46.56" xlink:href="#linear-gradient" />
      <linearGradient id="linear-gradient-130" x1="52.66" y1="55.17" x2="52.66" y2="45.7" xlink:href="#linear-gradient" />
      <linearGradient id="linear-gradient-131" x1="54.67" y1="54.62" x2="54.67" y2="45.15" xlink:href="#linear-gradient" />
      <linearGradient id="linear-gradient-132" x1="56.8" y1="54.41" x2="56.8" y2="44.94" xlink:href="#linear-gradient" />
      <linearGradient id="linear-gradient-133" x1="59.13" y1="54.57" x2="59.13" y2="45.1" xlink:href="#linear-gradient" />
      <linearGradient id="linear-gradient-134" x1="61.6" y1="55.1" x2="61.6" y2="45.63" xlink:href="#linear-gradient" />
      <linearGradient id="linear-gradient-135" x1="63.64" y1="55.91" x2="63.64" y2="46.44" xlink:href="#linear-gradient" />
      <linearGradient id="linear-gradient-136" x1="65.29" y1="56.97" x2="65.29" y2="47.5" xlink:href="#linear-gradient" />
      <linearGradient id="linear-gradient-137" x1="66.57" y1="58.26" x2="66.57" y2="48.79" xlink:href="#linear-gradient" />
      <linearGradient id="linear-gradient-138" x1="67.53" y1="59.75" x2="67.53" y2="50.29" xlink:href="#linear-gradient" />
      <linearGradient id="linear-gradient-139" x1="68.2" y1="61.43" x2="68.2" y2="51.96" xlink:href="#linear-gradient" />
      <linearGradient id="linear-gradient-140" x1="68.61" y1="63.26" x2="68.61" y2="53.79" xlink:href="#linear-gradient" />
      <linearGradient id="linear-gradient-141" x1="68.81" y1="65.22" x2="68.81" y2="55.75" xlink:href="#linear-gradient" />
      <linearGradient id="linear-gradient-142" x1="68.81" y1="67.29" x2="68.81" y2="57.82" xlink:href="#linear-gradient" />
      <linearGradient id="linear-gradient-143" x1="68.67" y1="69.45" x2="68.67" y2="59.98" xlink:href="#linear-gradient" />
      <linearGradient id="linear-gradient-144" x1="68.41" y1="71.66" x2="68.41" y2="62.19" xlink:href="#linear-gradient" />
      <linearGradient id="linear-gradient-145" x1="68.07" y1="73.91" x2="68.07" y2="64.45" xlink:href="#linear-gradient" />
      <linearGradient id="linear-gradient-146" x1="67.68" y1="76.18" x2="67.68" y2="66.71" xlink:href="#linear-gradient" />
      <linearGradient id="linear-gradient-147" x1="67.28" y1="78.43" x2="67.28" y2="68.96" xlink:href="#linear-gradient" />
      <linearGradient id="linear-gradient-148" x1="66.91" y1="80.64" x2="66.91" y2="71.17" xlink:href="#linear-gradient" />
      <linearGradient id="linear-gradient-149" x1="66.59" y1="82.8" x2="66.59" y2="73.33" xlink:href="#linear-gradient" />
      <linearGradient id="linear-gradient-150" x1="66.37" y1="84.87" x2="66.37" y2="75.4" xlink:href="#linear-gradient" />
      <linearGradient id="linear-gradient-151" x1="66.27" y1="86.83" x2="66.27" y2="77.36" xlink:href="#linear-gradient" />
      <linearGradient id="linear-gradient-152" x1="66.34" y1="88.66" x2="66.34" y2="79.19" xlink:href="#linear-gradient" />
      <linearGradient id="linear-gradient-153" x1="66.61" y1="90.33" x2="66.61" y2="80.86" xlink:href="#linear-gradient" />
      <linearGradient id="linear-gradient-154" x1="67.1" y1="91.82" x2="67.1" y2="82.35" xlink:href="#linear-gradient" />
      <linearGradient id="linear-gradient-155" x1="67.87" y1="93.11" x2="67.87" y2="83.64" xlink:href="#linear-gradient" />
      <linearGradient id="linear-gradient-156" x1="68.89" y1="94.13" x2="68.89" y2="84.66" xlink:href="#linear-gradient" />
      <linearGradient id="linear-gradient-157" x1="69.82" y1="94.79" x2="69.82" y2="85.32" xlink:href="#linear-gradient" />
      <linearGradient id="linear-gradient-158" x1="70.9" y1="95.42" x2="70.9" y2="85.95" xlink:href="#linear-gradient" />
      <linearGradient id="linear-gradient-159" x1="72.14" y1="96.01" x2="72.14" y2="86.54" xlink:href="#linear-gradient" />
      <linearGradient id="linear-gradient-160" x1="73.52" y1="96.54" x2="73.52" y2="87.07" xlink:href="#linear-gradient" />
      <linearGradient id="linear-gradient-161" x1="75.03" y1="97" x2="75.03" y2="87.53" xlink:href="#linear-gradient" />
      <linearGradient id="linear-gradient-162" x1="76.68" y1="97.38" x2="76.68" y2="87.91" xlink:href="#linear-gradient" />
      <linearGradient id="linear-gradient-163" x1="78.43" y1="97.66" x2="78.43" y2="88.19" xlink:href="#linear-gradient" />
      <linearGradient id="linear-gradient-164" x1="80.3" y1="97.82" x2="80.3" y2="88.35" xlink:href="#linear-gradient" />
      <linearGradient id="linear-gradient-165" x1="82.27" y1="97.86" x2="82.27" y2="88.39" xlink:href="#linear-gradient" />
      <linearGradient id="linear-gradient-166" x1="84.33" y1="97.76" x2="84.33" y2="88.29" xlink:href="#linear-gradient" />
      <linearGradient id="linear-gradient-167" x1="86.47" y1="97.5" x2="86.47" y2="88.03" xlink:href="#linear-gradient" />
      <linearGradient id="linear-gradient-168" x1="88.69" y1="97.07" x2="88.69" y2="87.6" xlink:href="#linear-gradient" />
      <linearGradient id="linear-gradient-169" x1="90.97" y1="96.46" x2="90.97" y2="87" xlink:href="#linear-gradient" />
      <linearGradient id="linear-gradient-170" x1="93.32" y1="95.66" x2="93.32" y2="86.19" xlink:href="#linear-gradient" />
      <linearGradient id="linear-gradient-171" x1="95.71" y1="94.64" x2="95.71" y2="85.17" xlink:href="#linear-gradient" />
      <linearGradient id="linear-gradient-172" x1="98.14" y1="93.4" x2="98.14" y2="83.93" xlink:href="#linear-gradient" />
      <linearGradient id="linear-gradient-173" x1="100.61" y1="91.92" x2="100.61" y2="82.45" xlink:href="#linear-gradient" />
      <linearGradient id="linear-gradient-174" x1="102.67" y1="90.5" x2="102.67" y2="81.03" xlink:href="#linear-gradient" />
      <linearGradient id="linear-gradient-175" x1="104.35" y1="89.24" x2="104.35" y2="79.77" xlink:href="#linear-gradient" />
      <linearGradient id="linear-gradient-176" x1="106.03" y1="87.89" x2="106.03" y2="78.42" xlink:href="#linear-gradient" />
      <linearGradient id="linear-gradient-177" x1="107.7" y1="86.45" x2="107.7" y2="76.98" xlink:href="#linear-gradient" />
      <linearGradient id="linear-gradient-178" x1="109.33" y1="84.93" x2="109.33" y2="75.46" xlink:href="#linear-gradient" />
      <linearGradient id="linear-gradient-179" x1="110.93" y1="83.34" x2="110.93" y2="73.87" xlink:href="#linear-gradient" />
      <linearGradient id="linear-gradient-180" x1="112.46" y1="81.7" x2="112.46" y2="72.23" xlink:href="#linear-gradient" />
      <linearGradient id="linear-gradient-181" x1="113.92" y1="80" x2="113.92" y2="70.54" xlink:href="#linear-gradient" />
      <linearGradient id="linear-gradient-182" x1="115.29" y1="78.27" x2="115.29" y2="68.8" xlink:href="#linear-gradient" />
      <linearGradient id="linear-gradient-183" x1="116.56" y1="76.5" x2="116.56" y2="67.03" xlink:href="#linear-gradient" />
      <linearGradient id="linear-gradient-184" x1="117.7" y1="74.71" x2="117.7" y2="65.25" xlink:href="#linear-gradient" />
      <linearGradient id="linear-gradient-185" x1="118.72" y1="72.91" x2="118.72" y2="63.44" xlink:href="#linear-gradient" />
      <linearGradient id="linear-gradient-186" x1="119.58" y1="71.1" x2="119.58" y2="61.63" xlink:href="#linear-gradient" />
      <linearGradient id="linear-gradient-187" x1="120.28" y1="69.3" x2="120.28" y2="59.83" xlink:href="#linear-gradient" />
      <linearGradient id="linear-gradient-188" x1="120.8" y1="67.51" x2="120.8" y2="58.04" xlink:href="#linear-gradient" />
      <linearGradient id="linear-gradient-189" x1="121.13" y1="65.74" x2="121.13" y2="56.28" xlink:href="#linear-gradient" />
      <linearGradient id="linear-gradient-190" x1="121.24" y1="64.01" x2="121.24" y2="54.54" xlink:href="#linear-gradient" />
      <linearGradient id="linear-gradient-191" x1="121.14" y1="62.31" x2="121.14" y2="52.85" xlink:href="#linear-gradient" />
      <linearGradient id="linear-gradient-192" x1="120.79" y1="60.67" x2="120.79" y2="51.2" xlink:href="#linear-gradient" />
      <linearGradient id="linear-gradient-193" x1="120.19" y1="59.08" x2="120.19" y2="49.61" xlink:href="#linear-gradient" />
      <linearGradient id="linear-gradient-194" x1="119.32" y1="57.56" x2="119.32" y2="48.09" xlink:href="#linear-gradient" />
      <linearGradient id="linear-gradient-195" x1="118.17" y1="56.12" x2="118.17" y2="46.65" xlink:href="#linear-gradient" />
      <linearGradient id="linear-gradient-196" x1="116.72" y1="54.78" x2="116.72" y2="45.31" xlink:href="#linear-gradient" />
      <linearGradient id="linear-gradient-197" x1="115.16" y1="53.73" x2="115.16" y2="44.26" xlink:href="#linear-gradient" />
      <linearGradient id="linear-gradient-198" x1="113.53" y1="53" x2="113.53" y2="43.53" xlink:href="#linear-gradient" />
      <linearGradient id="linear-gradient-199" x1="111.86" y1="52.58" x2="111.86" y2="43.11" xlink:href="#linear-gradient" />
      <linearGradient id="linear-gradient-200" x1="110.17" y1="52.47" x2="110.17" y2="43" xlink:href="#linear-gradient" />
      <linearGradient id="linear-gradient-201" x1="108.48" y1="52.65" x2="108.48" y2="43.19" xlink:href="#linear-gradient" />
      <linearGradient id="linear-gradient-202" x1="106.8" y1="53.13" x2="106.8" y2="43.67" xlink:href="#linear-gradient" />
      <linearGradient id="linear-gradient-203" x1="105.17" y1="53.9" x2="105.17" y2="44.43" xlink:href="#linear-gradient" />
      <linearGradient id="linear-gradient-204" x1="103.59" y1="54.94" x2="103.59" y2="45.48" xlink:href="#linear-gradient" />
      <linearGradient id="linear-gradient-205" x1="102.11" y1="56.26" x2="102.11" y2="46.79" xlink:href="#linear-gradient" />
      <linearGradient id="linear-gradient-206" x1="100.72" y1="57.85" x2="100.72" y2="48.38" xlink:href="#linear-gradient" />
      <linearGradient id="linear-gradient-207" x1="99.46" y1="59.7" x2="99.46" y2="50.23" xlink:href="#linear-gradient" />
      <linearGradient id="linear-gradient-208" x1="98.35" y1="61.8" x2="98.35" y2="52.33" xlink:href="#linear-gradient" />
      <linearGradient id="linear-gradient-209" x1="97.41" y1="64.15" x2="97.41" y2="54.68" xlink:href="#linear-gradient" />
      <linearGradient id="linear-gradient-210" x1="96.7" y1="66.56" x2="96.7" y2="57.09" xlink:href="#linear-gradient" />
      <linearGradient id="linear-gradient-211" x1="96.3" y1="68.37" x2="96.3" y2="58.9" xlink:href="#linear-gradient" />
      <linearGradient id="linear-gradient-212" x1="95.99" y1="70.24" x2="95.99" y2="60.78" xlink:href="#linear-gradient" />
      <linearGradient id="linear-gradient-213" x1="95.76" y1="72.16" x2="95.76" y2="62.7" xlink:href="#linear-gradient" />
      <linearGradient id="linear-gradient-214" x1="95.64" y1="74.12" x2="95.64" y2="64.65" xlink:href="#linear-gradient" />
      <linearGradient id="linear-gradient-215" x1="95.61" y1="76.09" x2="95.61" y2="66.62" xlink:href="#linear-gradient" />
      <linearGradient id="linear-gradient-216" x1="95.69" y1="78.06" x2="95.69" y2="68.6" xlink:href="#linear-gradient" />
      <linearGradient id="linear-gradient-217" x1="95.88" y1="80.03" x2="95.88" y2="70.56" xlink:href="#linear-gradient" />
      <linearGradient id="linear-gradient-218" x1="96.19" y1="81.96" x2="96.19" y2="72.5" xlink:href="#linear-gradient" />
      <linearGradient id="linear-gradient-219" x1="96.63" y1="83.86" x2="96.63" y2="74.4" xlink:href="#linear-gradient" />
      <linearGradient id="linear-gradient-220" x1="97.19" y1="85.71" x2="97.19" y2="76.24" xlink:href="#linear-gradient" />
      <linearGradient id="linear-gradient-221" x1="97.88" y1="87.48" x2="97.88" y2="78.02" xlink:href="#linear-gradient" />
      <linearGradient id="linear-gradient-222" x1="98.71" y1="89.18" x2="98.71" y2="79.71" xlink:href="#linear-gradient" />
      <linearGradient id="linear-gradient-223" x1="99.69" y1="90.77" x2="99.69" y2="81.31" xlink:href="#linear-gradient" />
      <linearGradient id="linear-gradient-224" x1="100.81" y1="92.26" x2="100.81" y2="82.79" xlink:href="#linear-gradient" />
      <linearGradient id="linear-gradient-225" x1="102.09" y1="93.62" x2="102.09" y2="84.15" xlink:href="#linear-gradient" />
      <linearGradient id="linear-gradient-226" x1="103.53" y1="94.84" x2="103.53" y2="85.37" xlink:href="#linear-gradient" />
      <linearGradient id="linear-gradient-227" x1="105.13" y1="95.9" x2="105.13" y2="86.43" xlink:href="#linear-gradient" />
      <linearGradient id="linear-gradient-228" x1="106.9" y1="96.8" x2="106.9" y2="87.33" xlink:href="#linear-gradient" />
      <linearGradient id="linear-gradient-229" x1="108.84" y1="97.51" x2="108.84" y2="88.04" xlink:href="#linear-gradient" />
      <linearGradient id="linear-gradient-230" x1="110.97" y1="98.02" x2="110.97" y2="88.56" xlink:href="#linear-gradient" />
      <linearGradient id="linear-gradient-231" x1="113.28" y1="98.33" x2="113.28" y2="88.86" xlink:href="#linear-gradient" />
      <linearGradient id="linear-gradient-232" x1="115.78" y1="98.4" x2="115.78" y2="88.93" xlink:href="#linear-gradient" />
      <linearGradient id="linear-gradient-233" x1="117.39" y1="98.33" x2="117.39" y2="88.86" xlink:href="#linear-gradient" />
      <linearGradient id="linear-gradient-234" x1="117.7" y1="98.31" x2="117.7" y2="88.84" xlink:href="#linear-gradient" />
      <linearGradient id="linear-gradient-235" x1="118.17" y1="98.26" x2="118.17" y2="88.8" xlink:href="#linear-gradient" />
      <linearGradient id="linear-gradient-236" x1="118.78" y1="98.19" x2="118.78" y2="88.72" xlink:href="#linear-gradient" />
      <linearGradient id="linear-gradient-237" x1="119.54" y1="98.09" x2="119.54" y2="88.62" xlink:href="#linear-gradient" />
      <linearGradient id="linear-gradient-238" x1="120.43" y1="97.94" x2="120.43" y2="88.47" xlink:href="#linear-gradient" />
      <linearGradient id="linear-gradient-239" x1="121.44" y1="97.74" x2="121.44" y2="88.27" xlink:href="#linear-gradient" />
      <linearGradient id="linear-gradient-240" x1="122.58" y1="97.49" x2="122.58" y2="88.02" xlink:href="#linear-gradient" />
      <linearGradient id="linear-gradient-241" x1="123.83" y1="97.17" x2="123.83" y2="87.71" xlink:href="#linear-gradient" />
      <linearGradient id="linear-gradient-242" x1="125.19" y1="96.79" x2="125.19" y2="87.32" xlink:href="#linear-gradient" />
      <linearGradient id="linear-gradient-243" x1="126.64" y1="96.32" x2="126.64" y2="86.86" xlink:href="#linear-gradient" />
      <linearGradient id="linear-gradient-244" x1="128.18" y1="95.77" x2="128.18" y2="86.31" xlink:href="#linear-gradient" />
      <linearGradient id="linear-gradient-245" x1="129.81" y1="95.13" x2="129.81" y2="85.67" xlink:href="#linear-gradient" />
      <linearGradient id="linear-gradient-246" x1="131.51" y1="94.39" x2="131.51" y2="84.93" xlink:href="#linear-gradient" />
      <linearGradient id="linear-gradient-247" x1="133.29" y1="93.55" x2="133.29" y2="84.08" xlink:href="#linear-gradient" />
      <linearGradient id="linear-gradient-248" x1="135.12" y1="92.59" x2="135.12" y2="83.12" xlink:href="#linear-gradient" />
      <linearGradient id="linear-gradient-249" x1="137" y1="91.51" x2="137" y2="82.05" xlink:href="#linear-gradient" />
      <linearGradient id="linear-gradient-250" x1="138.94" y1="90.31" x2="138.94" y2="80.84" xlink:href="#linear-gradient" />
      <linearGradient id="linear-gradient-251" x1="140.91" y1="88.97" x2="140.91" y2="79.5" xlink:href="#linear-gradient" />
      <linearGradient id="linear-gradient-252" x1="142.91" y1="87.48" x2="142.91" y2="78.02" xlink:href="#linear-gradient" />
      <linearGradient id="linear-gradient-253" x1="144.94" y1="85.85" x2="144.94" y2="76.38" xlink:href="#linear-gradient" />
      <linearGradient id="linear-gradient-254" x1="146.98" y1="84.06" x2="146.98" y2="74.6" xlink:href="#linear-gradient" />
      <linearGradient id="linear-gradient-255" x1="149.04" y1="82.11" x2="149.04" y2="72.65" xlink:href="#linear-gradient" />
      <linearGradient id="linear-gradient-256" x1="151.09" y1="79.99" x2="151.09" y2="70.53" xlink:href="#linear-gradient" />
      <linearGradient id="linear-gradient-257" x1="153.14" y1="77.69" x2="153.14" y2="68.23" xlink:href="#linear-gradient" />
      <linearGradient id="linear-gradient-258" x1="155.18" y1="75.21" x2="155.18" y2="65.74" xlink:href="#linear-gradient" />
      <linearGradient id="linear-gradient-259" x1="157.2" y1="72.54" x2="157.2" y2="63.07" xlink:href="#linear-gradient" />
      <linearGradient id="linear-gradient-260" x1="159.19" y1="69.66" x2="159.19" y2="60.2" xlink:href="#linear-gradient" />
      <linearGradient id="linear-gradient-261" x1="161.15" y1="66.58" x2="161.15" y2="57.12" xlink:href="#linear-gradient" />
      <linearGradient id="linear-gradient-262" x1="162.55" y1="64.2" x2="162.55" y2="54.73" xlink:href="#linear-gradient" />
      <linearGradient id="linear-gradient-263" x1="163.5" y1="62.49" x2="163.5" y2="53.02" xlink:href="#linear-gradient" />
      <linearGradient id="linear-gradient-264" x1="164.45" y1="60.69" x2="164.45" y2="51.23" xlink:href="#linear-gradient" />
      <linearGradient id="linear-gradient-265" x1="165.39" y1="58.83" x2="165.39" y2="49.36" xlink:href="#linear-gradient" />
      <linearGradient id="linear-gradient-266" x1="166.31" y1="56.91" x2="166.31" y2="47.44" xlink:href="#linear-gradient" />
      <linearGradient id="linear-gradient-267" x1="167.23" y1="54.93" x2="167.23" y2="45.46" xlink:href="#linear-gradient" />
      <linearGradient id="linear-gradient-268" x1="168.12" y1="52.91" x2="168.12" y2="43.44" xlink:href="#linear-gradient" />
      <linearGradient id="linear-gradient-269" x1="168.98" y1="50.85" x2="168.98" y2="41.39" xlink:href="#linear-gradient" />
      <linearGradient id="linear-gradient-270" x1="169.82" y1="48.77" x2="169.82" y2="39.3" xlink:href="#linear-gradient" />
      <linearGradient id="linear-gradient-271" x1="170.62" y1="46.67" x2="170.62" y2="37.2" xlink:href="#linear-gradient" />
      <linearGradient id="linear-gradient-272" x1="171.38" y1="44.55" x2="171.38" y2="35.09" xlink:href="#linear-gradient" />
      <linearGradient id="linear-gradient-273" x1="172.1" y1="42.44" x2="172.1" y2="32.97" xlink:href="#linear-gradient" />
      <linearGradient id="linear-gradient-274" x1="172.77" y1="40.33" x2="172.77" y2="30.87" xlink:href="#linear-gradient" />
      <linearGradient id="linear-gradient-275" x1="173.39" y1="38.25" x2="173.39" y2="28.78" xlink:href="#linear-gradient" />
      <linearGradient id="linear-gradient-276" x1="173.95" y1="36.18" x2="173.95" y2="26.71" xlink:href="#linear-gradient" />
      <linearGradient id="linear-gradient-277" x1="174.45" y1="34.15" x2="174.45" y2="24.68" xlink:href="#linear-gradient" />
      <linearGradient id="linear-gradient-278" x1="174.88" y1="32.16" x2="174.88" y2="22.69" xlink:href="#linear-gradient" />
      <linearGradient id="linear-gradient-279" x1="175.24" y1="30.22" x2="175.24" y2="20.75" xlink:href="#linear-gradient" />
      <linearGradient id="linear-gradient-280" x1="175.53" y1="28.34" x2="175.53" y2="18.88" xlink:href="#linear-gradient" />
      <linearGradient id="linear-gradient-281" x1="175.74" y1="26.53" x2="175.74" y2="17.06" xlink:href="#linear-gradient" />
      <linearGradient id="linear-gradient-282" x1="175.86" y1="24.8" x2="175.86" y2="15.33" xlink:href="#linear-gradient" />
      <linearGradient id="linear-gradient-283" x1="175.89" y1="23.15" x2="175.89" y2="13.68" xlink:href="#linear-gradient" />
      <linearGradient id="linear-gradient-284" x1="175.83" y1="21.59" x2="175.83" y2="12.12" xlink:href="#linear-gradient" />
      <linearGradient id="linear-gradient-285" x1="175.68" y1="20.14" x2="175.68" y2="10.67" xlink:href="#linear-gradient" />
      <linearGradient id="linear-gradient-286" x1="175.38" y1="18.63" x2="175.38" y2="9.16" xlink:href="#linear-gradient" />
      <linearGradient id="linear-gradient-287" x1="174.74" y1="16.76" x2="174.74" y2="7.3" xlink:href="#linear-gradient" />
      <linearGradient id="linear-gradient-288" x1="173.88" y1="15.1" x2="173.88" y2="5.63" xlink:href="#linear-gradient" />
      <linearGradient id="linear-gradient-289" x1="172.8" y1="13.65" x2="172.8" y2="4.19" xlink:href="#linear-gradient" />
      <linearGradient id="linear-gradient-290" x1="171.55" y1="12.46" x2="171.55" y2="2.99" xlink:href="#linear-gradient" />
      <linearGradient id="linear-gradient-291" x1="170.16" y1="11.54" x2="170.16" y2="2.07" xlink:href="#linear-gradient" />
      <linearGradient id="linear-gradient-292" x1="168.65" y1="10.92" x2="168.65" y2="1.46" xlink:href="#linear-gradient" />
      <linearGradient id="linear-gradient-293" x1="167.07" y1="10.63" x2="167.07" y2="1.16" xlink:href="#linear-gradient" />
      <linearGradient id="linear-gradient-294" x1="165.44" y1="10.69" x2="165.44" y2="1.23" xlink:href="#linear-gradient" />
      <linearGradient id="linear-gradient-295" x1="163.8" y1="11.13" x2="163.8" y2="1.67" xlink:href="#linear-gradient" />
      <linearGradient id="linear-gradient-296" x1="162.17" y1="11.98" x2="162.17" y2="2.51" xlink:href="#linear-gradient" />
      <linearGradient id="linear-gradient-297" x1="160.59" y1="13.25" x2="160.59" y2="3.78" xlink:href="#linear-gradient" />
      <linearGradient id="linear-gradient-298" x1="159.09" y1="14.97" x2="159.09" y2="5.51" xlink:href="#linear-gradient" />
      <linearGradient id="linear-gradient-299" x1="157.7" y1="17.18" x2="157.7" y2="7.71" xlink:href="#linear-gradient" />
      <linearGradient id="linear-gradient-300" x1="156.46" y1="19.89" x2="156.46" y2="10.42" xlink:href="#linear-gradient" />
      <linearGradient id="linear-gradient-301" x1="155.6" y1="22.37" x2="155.6" y2="12.9" xlink:href="#linear-gradient" />
      <linearGradient id="linear-gradient-302" x1="154.99" y1="24.27" x2="154.99" y2="14.81" xlink:href="#linear-gradient" />
      <linearGradient id="linear-gradient-303" x1="154.39" y1="26.2" x2="154.39" y2="16.73" xlink:href="#linear-gradient" />
      <linearGradient id="linear-gradient-304" x1="153.8" y1="28.13" x2="153.8" y2="18.66" xlink:href="#linear-gradient" />
      <linearGradient id="linear-gradient-305" x1="153.23" y1="30.08" x2="153.23" y2="20.61" xlink:href="#linear-gradient" />
      <linearGradient id="linear-gradient-306" x1="152.68" y1="32.04" x2="152.68" y2="22.57" xlink:href="#linear-gradient" />
      <linearGradient id="linear-gradient-307" x1="152.15" y1="34.01" x2="152.15" y2="24.54" xlink:href="#linear-gradient" />
      <linearGradient id="linear-gradient-308" x1="151.64" y1="35.98" x2="151.64" y2="26.52" xlink:href="#linear-gradient" />
      <linearGradient id="linear-gradient-309" x1="151.15" y1="37.96" x2="151.15" y2="28.5" xlink:href="#linear-gradient" />
      <linearGradient id="linear-gradient-310" x1="150.69" y1="39.95" x2="150.69" y2="30.49" xlink:href="#linear-gradient" />
      <linearGradient id="linear-gradient-311" x1="150.25" y1="41.95" x2="150.25" y2="32.48" xlink:href="#linear-gradient" />
      <linearGradient id="linear-gradient-312" x1="149.83" y1="43.94" x2="149.83" y2="34.47" xlink:href="#linear-gradient" />
      <linearGradient id="linear-gradient-313" x1="149.44" y1="45.94" x2="149.44" y2="36.47" xlink:href="#linear-gradient" />
      <linearGradient id="linear-gradient-314" x1="149.09" y1="47.93" x2="149.09" y2="38.46" xlink:href="#linear-gradient" />
      <linearGradient id="linear-gradient-315" x1="148.76" y1="49.92" x2="148.76" y2="40.46" xlink:href="#linear-gradient" />
      <linearGradient id="linear-gradient-316" x1="148.46" y1="51.91" x2="148.46" y2="42.45" xlink:href="#linear-gradient" />
      <linearGradient id="linear-gradient-317" x1="148.19" y1="53.9" x2="148.19" y2="44.43" xlink:href="#linear-gradient" />
      <linearGradient id="linear-gradient-318" x1="147.96" y1="55.88" x2="147.96" y2="46.41" xlink:href="#linear-gradient" />
      <linearGradient id="linear-gradient-319" x1="147.77" y1="57.85" x2="147.77" y2="48.38" xlink:href="#linear-gradient" />
      <linearGradient id="linear-gradient-320" x1="147.61" y1="59.81" x2="147.61" y2="50.35" xlink:href="#linear-gradient" />
      <linearGradient id="linear-gradient-321" x1="147.49" y1="61.77" x2="147.49" y2="52.3" xlink:href="#linear-gradient" />
      <linearGradient id="linear-gradient-322" x1="147.4" y1="63.71" x2="147.4" y2="54.24" xlink:href="#linear-gradient" />
      <linearGradient id="linear-gradient-323" x1="147.36" y1="65.64" x2="147.36" y2="56.17" xlink:href="#linear-gradient" />
      <linearGradient id="linear-gradient-324" x1="147.36" y1="67.55" x2="147.36" y2="58.08" xlink:href="#linear-gradient" />
      <linearGradient id="linear-gradient-325" x1="147.41" y1="69.48" x2="147.41" y2="60.01" xlink:href="#linear-gradient" />
      <linearGradient id="linear-gradient-326" x1="147.52" y1="71.61" x2="147.52" y2="62.14" xlink:href="#linear-gradient" />
      <linearGradient id="linear-gradient-327" x1="147.7" y1="73.78" x2="147.7" y2="64.31" xlink:href="#linear-gradient" />
      <linearGradient id="linear-gradient-328" x1="147.97" y1="75.96" x2="147.97" y2="66.5" xlink:href="#linear-gradient" />
      <linearGradient id="linear-gradient-329" x1="148.31" y1="78.15" x2="148.31" y2="68.68" xlink:href="#linear-gradient" />
      <linearGradient id="linear-gradient-330" x1="148.74" y1="80.31" x2="148.74" y2="70.85" xlink:href="#linear-gradient" />
      <linearGradient id="linear-gradient-331" x1="149.26" y1="82.44" x2="149.26" y2="72.98" xlink:href="#linear-gradient" />
      <linearGradient id="linear-gradient-332" x1="149.87" y1="84.52" x2="149.87" y2="75.05" xlink:href="#linear-gradient" />
      <linearGradient id="linear-gradient-333" x1="150.57" y1="86.52" x2="150.57" y2="77.05" xlink:href="#linear-gradient" />
      <linearGradient id="linear-gradient-334" x1="151.37" y1="88.43" x2="151.37" y2="78.97" xlink:href="#linear-gradient" />
      <linearGradient id="linear-gradient-335" x1="152.26" y1="90.24" x2="152.26" y2="80.77" xlink:href="#linear-gradient" />
      <linearGradient id="linear-gradient-336" x1="153.26" y1="91.91" x2="153.26" y2="82.45" xlink:href="#linear-gradient" />
      <linearGradient id="linear-gradient-337" x1="154.37" y1="93.44" x2="154.37" y2="83.98" xlink:href="#linear-gradient" />
      <linearGradient id="linear-gradient-338" x1="155.59" y1="94.81" x2="155.59" y2="85.35" xlink:href="#linear-gradient" />
      <linearGradient id="linear-gradient-339" x1="156.92" y1="96" x2="156.92" y2="86.53" xlink:href="#linear-gradient" />
      <linearGradient id="linear-gradient-340" x1="158.37" y1="96.99" x2="158.37" y2="87.52" xlink:href="#linear-gradient" />
      <linearGradient id="linear-gradient-341" x1="159.93" y1="97.76" x2="159.93" y2="88.3" xlink:href="#linear-gradient" />
      <linearGradient id="linear-gradient-342" x1="161.62" y1="98.3" x2="161.62" y2="88.83" xlink:href="#linear-gradient" />
      <linearGradient id="linear-gradient-343" x1="163.43" y1="98.58" x2="163.43" y2="89.12" xlink:href="#linear-gradient" />
      <linearGradient id="linear-gradient-344" x1="165.36" y1="98.6" x2="165.36" y2="89.13" xlink:href="#linear-gradient" />
      <linearGradient id="linear-gradient-345" x1="167.35" y1="98.46" x2="167.35" y2="88.99" xlink:href="#linear-gradient" />
      <linearGradient id="linear-gradient-346" x1="169.36" y1="98.19" x2="169.36" y2="88.73" xlink:href="#linear-gradient" />
      <linearGradient id="linear-gradient-347" x1="171.28" y1="97.69" x2="171.28" y2="88.22" xlink:href="#linear-gradient" />
      <linearGradient id="linear-gradient-348" x1="173.14" y1="96.99" x2="173.14" y2="87.52" xlink:href="#linear-gradient" />
      <linearGradient id="linear-gradient-349" x1="174.97" y1="96.18" x2="174.97" y2="86.71" xlink:href="#linear-gradient" />
      <linearGradient id="linear-gradient-350" x1="176.79" y1="95.32" x2="176.79" y2="85.85" xlink:href="#linear-gradient" />
      <linearGradient id="linear-gradient-351" x1="178.57" y1="94.49" x2="178.57" y2="85.03" xlink:href="#linear-gradient" />
      <linearGradient id="linear-gradient-352" x1="180.22" y1="93.66" x2="180.22" y2="84.2" xlink:href="#linear-gradient" />
      <linearGradient id="linear-gradient-353" x1="181.84" y1="92.74" x2="181.84" y2="83.27" xlink:href="#linear-gradient" />
      <linearGradient id="linear-gradient-354" x1="183.42" y1="91.73" x2="183.42" y2="82.26" xlink:href="#linear-gradient" />
      <linearGradient id="linear-gradient-355" x1="184.98" y1="90.63" x2="184.98" y2="81.16" xlink:href="#linear-gradient" />
      <linearGradient id="linear-gradient-356" x1="186.5" y1="89.44" x2="186.5" y2="79.98" xlink:href="#linear-gradient" />
      <linearGradient id="linear-gradient-357" x1="188" y1="88.19" x2="188" y2="78.72" xlink:href="#linear-gradient" />
      <linearGradient id="linear-gradient-358" x1="189.46" y1="86.86" x2="189.46" y2="77.39" xlink:href="#linear-gradient" />
      <linearGradient id="linear-gradient-359" x1="190.88" y1="85.47" x2="190.88" y2="76" xlink:href="#linear-gradient" />
      <linearGradient id="linear-gradient-360" x1="192.28" y1="84.02" x2="192.28" y2="74.55" xlink:href="#linear-gradient" />
      <linearGradient id="linear-gradient-361" x1="193.64" y1="82.51" x2="193.64" y2="73.04" xlink:href="#linear-gradient" />
      <linearGradient id="linear-gradient-362" x1="194.97" y1="80.95" x2="194.97" y2="71.48" xlink:href="#linear-gradient" />
      <linearGradient id="linear-gradient-363" x1="196.27" y1="79.34" x2="196.27" y2="69.87" xlink:href="#linear-gradient" />
      <linearGradient id="linear-gradient-364" x1="197.53" y1="77.7" x2="197.53" y2="68.23" xlink:href="#linear-gradient" />
      <linearGradient id="linear-gradient-365" x1="198.76" y1="76.01" x2="198.76" y2="66.55" xlink:href="#linear-gradient" />
      <linearGradient id="linear-gradient-366" x1="199.96" y1="74.3" x2="199.96" y2="64.84" xlink:href="#linear-gradient" />
      <linearGradient id="linear-gradient-367" x1="201.12" y1="72.56" x2="201.12" y2="63.1" xlink:href="#linear-gradient" />
      <linearGradient id="linear-gradient-368" x1="202.25" y1="70.81" x2="202.25" y2="61.34" xlink:href="#linear-gradient" />
      <linearGradient id="linear-gradient-369" x1="203.35" y1="69.03" x2="203.35" y2="59.56" xlink:href="#linear-gradient" />
      <linearGradient id="linear-gradient-370" x1="204.41" y1="67.25" x2="204.41" y2="57.78" xlink:href="#linear-gradient" />
      <linearGradient id="linear-gradient-371" x1="205.43" y1="65.46" x2="205.43" y2="55.99" xlink:href="#linear-gradient" />
      <linearGradient id="linear-gradient-372" x1="206.42" y1="63.66" x2="206.42" y2="54.2" xlink:href="#linear-gradient" />
      <linearGradient id="linear-gradient-373" x1="207.38" y1="61.88" x2="207.38" y2="52.41" xlink:href="#linear-gradient" />
      <linearGradient id="linear-gradient-374" x1="208.3" y1="60.1" x2="208.3" y2="50.63" xlink:href="#linear-gradient" />
      <linearGradient id="linear-gradient-375" x1="209.18" y1="58.34" x2="209.18" y2="48.87" xlink:href="#linear-gradient" />
      <linearGradient id="linear-gradient-376" x1="210.03" y1="56.59" x2="210.03" y2="47.12" xlink:href="#linear-gradient" />
      <linearGradient id="linear-gradient-377" x1="210.88" y1="54.78" x2="210.88" y2="45.31" xlink:href="#linear-gradient" />
      <linearGradient id="linear-gradient-378" x1="211.81" y1="52.75" x2="211.81" y2="43.29" xlink:href="#linear-gradient" />
      <linearGradient id="linear-gradient-379" x1="212.74" y1="50.66" x2="212.74" y2="41.2" xlink:href="#linear-gradient" />
      <linearGradient id="linear-gradient-380" x1="213.67" y1="48.52" x2="213.67" y2="39.06" xlink:href="#linear-gradient" />
      <linearGradient id="linear-gradient-381" x1="214.57" y1="46.34" x2="214.57" y2="36.87" xlink:href="#linear-gradient" />
      <linearGradient id="linear-gradient-382" x1="215.46" y1="44.12" x2="215.46" y2="34.65" xlink:href="#linear-gradient" />
      <linearGradient id="linear-gradient-383" x1="216.3" y1="41.88" x2="216.3" y2="32.41" xlink:href="#linear-gradient" />
      <linearGradient id="linear-gradient-384" x1="217.1" y1="39.63" x2="217.1" y2="30.16" xlink:href="#linear-gradient" />
      <linearGradient id="linear-gradient-385" x1="217.85" y1="37.38" x2="217.85" y2="27.92" xlink:href="#linear-gradient" />
      <linearGradient id="linear-gradient-386" x1="218.54" y1="35.15" x2="218.54" y2="25.68" xlink:href="#linear-gradient" />
      <linearGradient id="linear-gradient-387" x1="219.16" y1="32.93" x2="219.16" y2="23.46" xlink:href="#linear-gradient" />
      <linearGradient id="linear-gradient-388" x1="219.69" y1="30.75" x2="219.69" y2="21.28" xlink:href="#linear-gradient" />
      <linearGradient id="linear-gradient-389" x1="220.14" y1="28.61" x2="220.14" y2="19.14" xlink:href="#linear-gradient" />
      <linearGradient id="linear-gradient-390" x1="220.48" y1="26.53" x2="220.48" y2="17.06" xlink:href="#linear-gradient" />
      <linearGradient id="linear-gradient-391" x1="220.72" y1="24.51" x2="220.72" y2="15.04" xlink:href="#linear-gradient" />
      <linearGradient id="linear-gradient-392" x1="220.85" y1="22.56" x2="220.85" y2="13.1" xlink:href="#linear-gradient" />
      <linearGradient id="linear-gradient-393" x1="220.84" y1="20.71" x2="220.84" y2="11.24" xlink:href="#linear-gradient" />
      <linearGradient id="linear-gradient-394" x1="220.7" y1="18.95" x2="220.7" y2="9.48" xlink:href="#linear-gradient" />
      <linearGradient id="linear-gradient-395" x1="220.42" y1="17.3" x2="220.42" y2="7.83" xlink:href="#linear-gradient" />
      <linearGradient id="linear-gradient-396" x1="219.99" y1="15.77" x2="219.99" y2="6.3" xlink:href="#linear-gradient" />
      <linearGradient id="linear-gradient-397" x1="219.39" y1="14.36" x2="219.39" y2="4.9" xlink:href="#linear-gradient" />
      <linearGradient id="linear-gradient-398" x1="218.62" y1="13.1" x2="218.62" y2="3.64" xlink:href="#linear-gradient" />
      <linearGradient id="linear-gradient-399" x1="217.67" y1="11.99" x2="217.67" y2="2.53" xlink:href="#linear-gradient" />
      <linearGradient id="linear-gradient-400" x1="216.53" y1="11.05" x2="216.53" y2="1.58" xlink:href="#linear-gradient" />
      <linearGradient id="linear-gradient-401" x1="215.19" y1="10.27" x2="215.19" y2="0.8" xlink:href="#linear-gradient" />
      <linearGradient id="linear-gradient-402" x1="213.66" y1="9.68" x2="213.66" y2="0.22" xlink:href="#linear-gradient" />
      <linearGradient id="linear-gradient-403" x1="212.4" y1="9.47" x2="212.4" y2="0" xlink:href="#linear-gradient" />
      <linearGradient id="linear-gradient-404" x1="211.16" y1="9.55" x2="211.16" y2="0.09" xlink:href="#linear-gradient" />
      <linearGradient id="linear-gradient-405" x1="209.94" y1="9.93" x2="209.94" y2="0.46" xlink:href="#linear-gradient" />
      <linearGradient id="linear-gradient-406" x1="208.75" y1="10.57" x2="208.75" y2="1.1" xlink:href="#linear-gradient" />
      <linearGradient id="linear-gradient-407" x1="207.59" y1="11.46" x2="207.59" y2="1.99" xlink:href="#linear-gradient" />
      <linearGradient id="linear-gradient-408" x1="206.45" y1="12.58" x2="206.45" y2="3.12" xlink:href="#linear-gradient" />
      <linearGradient id="linear-gradient-409" x1="205.35" y1="13.92" x2="205.35" y2="4.45" xlink:href="#linear-gradient" />
      <linearGradient id="linear-gradient-410" x1="204.27" y1="15.46" x2="204.27" y2="5.99" xlink:href="#linear-gradient" />
      <linearGradient id="linear-gradient-411" x1="203.22" y1="17.17" x2="203.22" y2="7.7" xlink:href="#linear-gradient" />
      <linearGradient id="linear-gradient-412" x1="202.21" y1="19.04" x2="202.21" y2="9.57" xlink:href="#linear-gradient" />
      <linearGradient id="linear-gradient-413" x1="201.23" y1="21.05" x2="201.23" y2="11.58" xlink:href="#linear-gradient" />
      <linearGradient id="linear-gradient-414" x1="200.29" y1="23.19" x2="200.29" y2="13.72" xlink:href="#linear-gradient" />
      <linearGradient id="linear-gradient-415" x1="199.38" y1="25.43" x2="199.38" y2="15.96" xlink:href="#linear-gradient" />
      <linearGradient id="linear-gradient-416" x1="198.51" y1="27.76" x2="198.51" y2="18.29" xlink:href="#linear-gradient" />
      <linearGradient id="linear-gradient-417" x1="197.68" y1="30.16" x2="197.68" y2="20.69" xlink:href="#linear-gradient" />
      <linearGradient id="linear-gradient-418" x1="196.89" y1="32.6" x2="196.89" y2="23.14" xlink:href="#linear-gradient" />
      <linearGradient id="linear-gradient-419" x1="196.15" y1="35.09" x2="196.15" y2="25.62" xlink:href="#linear-gradient" />
      <linearGradient id="linear-gradient-420" x1="195.44" y1="37.58" x2="195.44" y2="28.12" xlink:href="#linear-gradient" />
      <linearGradient id="linear-gradient-421" x1="194.79" y1="40.08" x2="194.79" y2="30.61" xlink:href="#linear-gradient" />
      <linearGradient id="linear-gradient-422" x1="194.17" y1="42.55" x2="194.17" y2="33.08" xlink:href="#linear-gradient" />
      <linearGradient id="linear-gradient-423" x1="193.61" y1="44.98" x2="193.61" y2="35.51" xlink:href="#linear-gradient" />
      <linearGradient id="linear-gradient-424" x1="193.1" y1="47.35" x2="193.1" y2="37.89" xlink:href="#linear-gradient" />
      <linearGradient id="linear-gradient-425" x1="192.63" y1="49.65" x2="192.63" y2="40.18" xlink:href="#linear-gradient" />
      <linearGradient id="linear-gradient-426" x1="192.22" y1="51.85" x2="192.22" y2="42.39" xlink:href="#linear-gradient" />
      <linearGradient id="linear-gradient-427" x1="191.86" y1="53.95" x2="191.86" y2="44.48" xlink:href="#linear-gradient" />
      <linearGradient id="linear-gradient-428" x1="191.56" y1="55.91" x2="191.56" y2="46.44" xlink:href="#linear-gradient" />
      <linearGradient id="linear-gradient-429" x1="191.31" y1="57.72" x2="191.31" y2="48.25" xlink:href="#linear-gradient" />
      <linearGradient id="linear-gradient-430" x1="191.12" y1="59.37" x2="191.12" y2="49.9" xlink:href="#linear-gradient" />
      <linearGradient id="linear-gradient-431" x1="190.99" y1="60.83" x2="190.99" y2="51.36" xlink:href="#linear-gradient" />
      <linearGradient id="linear-gradient-432" x1="190.91" y1="62.09" x2="190.91" y2="52.62" xlink:href="#linear-gradient" />
      <linearGradient id="linear-gradient-433" x1="190.9" y1="63.28" x2="190.9" y2="53.82" xlink:href="#linear-gradient" />
      <linearGradient id="linear-gradient-434" x1="190.94" y1="64.86" x2="190.94" y2="55.39" xlink:href="#linear-gradient" />
      <linearGradient id="linear-gradient-435" x1="191.05" y1="66.6" x2="191.05" y2="57.14" xlink:href="#linear-gradient" />
      <linearGradient id="linear-gradient-436" x1="191.21" y1="68.49" x2="191.21" y2="59.02" xlink:href="#linear-gradient" />
      <linearGradient id="linear-gradient-437" x1="191.43" y1="70.49" x2="191.43" y2="61.03" xlink:href="#linear-gradient" />
      <linearGradient id="linear-gradient-438" x1="191.72" y1="72.59" x2="191.72" y2="63.12" xlink:href="#linear-gradient" />
      <linearGradient id="linear-gradient-439" x1="192.08" y1="74.76" x2="192.08" y2="65.29" xlink:href="#linear-gradient" />
      <linearGradient id="linear-gradient-440" x1="192.52" y1="76.96" x2="192.52" y2="67.5" xlink:href="#linear-gradient" />
      <linearGradient id="linear-gradient-441" x1="193.03" y1="79.19" x2="193.03" y2="69.72" xlink:href="#linear-gradient" />
      <linearGradient id="linear-gradient-442" x1="193.63" y1="81.4" x2="193.63" y2="71.94" xlink:href="#linear-gradient" />
      <linearGradient id="linear-gradient-443" x1="194.3" y1="83.58" x2="194.3" y2="74.12" xlink:href="#linear-gradient" />
      <linearGradient id="linear-gradient-444" x1="195.07" y1="85.71" x2="195.07" y2="76.24" xlink:href="#linear-gradient" />
      <linearGradient id="linear-gradient-445" x1="195.92" y1="87.75" x2="195.92" y2="78.28" xlink:href="#linear-gradient" />
      <linearGradient id="linear-gradient-446" x1="196.87" y1="89.68" x2="196.87" y2="80.21" xlink:href="#linear-gradient" />
      <linearGradient id="linear-gradient-447" x1="197.91" y1="91.47" x2="197.91" y2="82" xlink:href="#linear-gradient" />
      <linearGradient id="linear-gradient-448" x1="199.06" y1="93.11" x2="199.06" y2="83.64" xlink:href="#linear-gradient" />
      <linearGradient id="linear-gradient-449" x1="200.31" y1="94.56" x2="200.31" y2="85.09" xlink:href="#linear-gradient" />
      <linearGradient id="linear-gradient-450" x1="201.66" y1="95.8" x2="201.66" y2="86.33" xlink:href="#linear-gradient" />
      <linearGradient id="linear-gradient-451" x1="203.13" y1="96.8" x2="203.13" y2="87.34" xlink:href="#linear-gradient" />
      <linearGradient id="linear-gradient-452" x1="204.71" y1="97.55" x2="204.71" y2="88.08" xlink:href="#linear-gradient" />
      <linearGradient id="linear-gradient-453" x1="206.41" y1="98.01" x2="206.41" y2="88.54" xlink:href="#linear-gradient" />
      <linearGradient id="linear-gradient-454" x1="208.23" y1="98.16" x2="208.23" y2="88.69" xlink:href="#linear-gradient" />
      <linearGradient id="linear-gradient-455" x1="210.29" y1="98" x2="210.29" y2="88.53" xlink:href="#linear-gradient" />
      <linearGradient id="linear-gradient-456" x1="212.34" y1="97.63" x2="212.34" y2="88.17" xlink:href="#linear-gradient" />
      <linearGradient id="linear-gradient-457" x1="214.32" y1="97.08" x2="214.32" y2="87.62" xlink:href="#linear-gradient" />
      <linearGradient id="linear-gradient-458" x1="216.24" y1="96.38" x2="216.24" y2="86.91" xlink:href="#linear-gradient" />
      <linearGradient id="linear-gradient-459" x1="218.08" y1="95.53" x2="218.08" y2="86.07" xlink:href="#linear-gradient" />
      <linearGradient id="linear-gradient-460" x1="219.85" y1="94.58" x2="219.85" y2="85.11" xlink:href="#linear-gradient" />
      <linearGradient id="linear-gradient-461" x1="221.53" y1="93.53" x2="221.53" y2="84.07" xlink:href="#linear-gradient" />
      <linearGradient id="linear-gradient-462" x1="223.11" y1="92.42" x2="223.11" y2="82.96" xlink:href="#linear-gradient" />
      <linearGradient id="linear-gradient-463" x1="224.6" y1="91.27" x2="224.6" y2="81.8" xlink:href="#linear-gradient" />
      <linearGradient id="linear-gradient-464" x1="226.06" y1="90.03" x2="226.06" y2="80.57" xlink:href="#linear-gradient" />
      <linearGradient id="linear-gradient-465" x1="227.51" y1="88.65" x2="227.51" y2="79.18" xlink:href="#linear-gradient" />
      <linearGradient id="linear-gradient-466" x1="228.86" y1="87.18" x2="228.86" y2="77.71" xlink:href="#linear-gradient" />
      <linearGradient id="linear-gradient-467" x1="230.12" y1="85.63" x2="230.12" y2="76.16" xlink:href="#linear-gradient" />
      <linearGradient id="linear-gradient-468" x1="231.28" y1="84.01" x2="231.28" y2="74.54" xlink:href="#linear-gradient" />
      <linearGradient id="linear-gradient-469" x1="232.35" y1="82.32" x2="232.35" y2="72.85" xlink:href="#linear-gradient" />
      <linearGradient id="linear-gradient-470" x1="233.31" y1="80.56" x2="233.31" y2="71.1" xlink:href="#linear-gradient" />
      <linearGradient id="linear-gradient-471" x1="234.17" y1="78.75" x2="234.17" y2="69.29" xlink:href="#linear-gradient" />
      <linearGradient id="linear-gradient-472" x1="234.92" y1="76.89" x2="234.92" y2="67.42" xlink:href="#linear-gradient" />
      <linearGradient id="linear-gradient-473" x1="235.58" y1="75.07" x2="235.58" y2="65.6" xlink:href="#linear-gradient" />
      <linearGradient id="linear-gradient-474" x1="236.3" y1="73.17" x2="236.3" y2="63.7" xlink:href="#linear-gradient" />
      <linearGradient id="linear-gradient-475" x1="237.08" y1="71.21" x2="237.08" y2="61.75" xlink:href="#linear-gradient" />
      <linearGradient id="linear-gradient-476" x1="237.9" y1="69.27" x2="237.9" y2="59.8" xlink:href="#linear-gradient" />
      <linearGradient id="linear-gradient-477" x1="238.75" y1="67.38" x2="238.75" y2="57.92" xlink:href="#linear-gradient" />
      <linearGradient id="linear-gradient-478" x1="239.62" y1="65.62" x2="239.62" y2="56.15" xlink:href="#linear-gradient" />
      <linearGradient id="linear-gradient-479" x1="240.5" y1="64.03" x2="240.5" y2="54.56" xlink:href="#linear-gradient" />
      <linearGradient id="linear-gradient-480" x1="241.32" y1="62.71" x2="241.32" y2="53.24" xlink:href="#linear-gradient" />
      <linearGradient id="linear-gradient-481" x1="242.23" y1="61.38" x2="242.23" y2="51.91" xlink:href="#linear-gradient" />
      <linearGradient id="linear-gradient-482" x1="243.27" y1="60.04" x2="243.27" y2="50.57" xlink:href="#linear-gradient" />
      <linearGradient id="linear-gradient-483" x1="244.43" y1="58.73" x2="244.43" y2="49.26" xlink:href="#linear-gradient" />
      <linearGradient id="linear-gradient-484" x1="245.71" y1="57.48" x2="245.71" y2="48.01" xlink:href="#linear-gradient" />
      <linearGradient id="linear-gradient-485" x1="247.12" y1="56.32" x2="247.12" y2="46.85" xlink:href="#linear-gradient" />
      <linearGradient id="linear-gradient-486" x1="248.66" y1="55.29" x2="248.66" y2="45.82" xlink:href="#linear-gradient" />
      <linearGradient id="linear-gradient-487" x1="250.33" y1="54.42" x2="250.33" y2="44.96" xlink:href="#linear-gradient" />
      <linearGradient id="linear-gradient-488" x1="252.14" y1="53.75" x2="252.14" y2="44.28" xlink:href="#linear-gradient" />
      <linearGradient id="linear-gradient-489" x1="254.1" y1="53.31" x2="254.1" y2="43.84" xlink:href="#linear-gradient" />
      <linearGradient id="linear-gradient-490" x1="256.2" y1="53.13" x2="256.2" y2="43.66" xlink:href="#linear-gradient" />
      <linearGradient id="linear-gradient-491" x1="258.44" y1="53.24" x2="258.44" y2="43.78" xlink:href="#linear-gradient" />
      <linearGradient id="linear-gradient-492" x1="260.84" y1="53.69" x2="260.84" y2="44.22" xlink:href="#linear-gradient" />
      <linearGradient id="linear-gradient-493" x1="263.4" y1="54.5" x2="263.4" y2="45.03" xlink:href="#linear-gradient" />
      <linearGradient id="linear-gradient-494" x1="265.85" y1="55.59" x2="265.85" y2="46.12" xlink:href="#linear-gradient" />
      <linearGradient id="linear-gradient-495" x1="267.71" y1="56.71" x2="267.71" y2="47.24" xlink:href="#linear-gradient" />
      <linearGradient id="linear-gradient-496" x1="269.3" y1="57.99" x2="269.3" y2="48.53" xlink:href="#linear-gradient" />
      <linearGradient id="linear-gradient-497" x1="270.66" y1="59.43" x2="270.66" y2="49.96" xlink:href="#linear-gradient" />
      <linearGradient id="linear-gradient-498" x1="271.79" y1="61" x2="271.79" y2="51.54" xlink:href="#linear-gradient" />
      <linearGradient id="linear-gradient-499" x1="272.7" y1="62.7" x2="272.7" y2="53.23" xlink:href="#linear-gradient" />
      <linearGradient id="linear-gradient-500" x1="273.41" y1="64.49" x2="273.41" y2="55.02" xlink:href="#linear-gradient" />
      <linearGradient id="linear-gradient-501" x1="273.93" y1="66.37" x2="273.93" y2="56.91" xlink:href="#linear-gradient" />
      <linearGradient id="linear-gradient-502" x1="274.27" y1="68.32" x2="274.27" y2="58.85" xlink:href="#linear-gradient" />
      <linearGradient id="linear-gradient-503" x1="274.45" y1="70.32" x2="274.45" y2="60.86" xlink:href="#linear-gradient" />
      <linearGradient id="linear-gradient-504" x1="274.47" y1="72.36" x2="274.47" y2="62.89" xlink:href="#linear-gradient" />
      <linearGradient id="linear-gradient-505" x1="274.35" y1="74.42" x2="274.35" y2="64.95" xlink:href="#linear-gradient" />
      <linearGradient id="linear-gradient-506" x1="274.11" y1="76.47" x2="274.11" y2="67.01" xlink:href="#linear-gradient" />
      <linearGradient id="linear-gradient-507" x1="273.76" y1="78.52" x2="273.76" y2="69.05" xlink:href="#linear-gradient" />
      <linearGradient id="linear-gradient-508" x1="273.3" y1="80.53" x2="273.3" y2="71.07" xlink:href="#linear-gradient" />
      <linearGradient id="linear-gradient-509" x1="272.76" y1="82.5" x2="272.76" y2="73.03" xlink:href="#linear-gradient" />
      <linearGradient id="linear-gradient-510" x1="272.14" y1="84.41" x2="272.14" y2="74.94" xlink:href="#linear-gradient" />
      <linearGradient id="linear-gradient-511" x1="271.46" y1="86.23" x2="271.46" y2="76.76" xlink:href="#linear-gradient" />
      <linearGradient id="linear-gradient-512" x1="270.72" y1="87.95" x2="270.72" y2="78.49" xlink:href="#linear-gradient" />
      <linearGradient id="linear-gradient-513" x1="269.89" y1="89.69" x2="269.89" y2="80.23" xlink:href="#linear-gradient" />
      <linearGradient id="linear-gradient-514" x1="268.63" y1="91.8" x2="268.63" y2="82.33" xlink:href="#linear-gradient" />
      <linearGradient id="linear-gradient-515" x1="267.21" y1="93.61" x2="267.21" y2="84.14" xlink:href="#linear-gradient" />
      <linearGradient id="linear-gradient-516" x1="265.67" y1="95.13" x2="265.67" y2="85.66" xlink:href="#linear-gradient" />
      <linearGradient id="linear-gradient-517" x1="264.02" y1="96.39" x2="264.02" y2="86.92" xlink:href="#linear-gradient" />
      <linearGradient id="linear-gradient-518" x1="262.28" y1="97.39" x2="262.28" y2="87.92" xlink:href="#linear-gradient" />
      <linearGradient id="linear-gradient-519" x1="260.5" y1="98.15" x2="260.5" y2="88.69" xlink:href="#linear-gradient" />
      <linearGradient id="linear-gradient-520" x1="258.68" y1="98.69" x2="258.68" y2="89.23" xlink:href="#linear-gradient" />
      <linearGradient id="linear-gradient-521" x1="256.85" y1="99.02" x2="256.85" y2="89.56" xlink:href="#linear-gradient" />
      <linearGradient id="linear-gradient-522" x1="255.04" y1="99.16" x2="255.04" y2="89.7" xlink:href="#linear-gradient" />
      <linearGradient id="linear-gradient-523" x1="253.27" y1="99.12" x2="253.27" y2="89.65" xlink:href="#linear-gradient" />
      <linearGradient id="linear-gradient-524" x1="251.56" y1="98.91" x2="251.56" y2="89.45" xlink:href="#linear-gradient" />
      <linearGradient id="linear-gradient-525" x1="249.89" y1="98.53" x2="249.89" y2="89.06" xlink:href="#linear-gradient" />
      <linearGradient id="linear-gradient-526" x1="247.78" y1="97.85" x2="247.78" y2="88.38" xlink:href="#linear-gradient" />
      <linearGradient id="linear-gradient-527" x1="245.77" y1="97.02" x2="245.77" y2="87.56" xlink:href="#linear-gradient" />
      <linearGradient id="linear-gradient-528" x1="244.16" y1="96.01" x2="244.16" y2="86.54" xlink:href="#linear-gradient" />
      <linearGradient id="linear-gradient-529" x1="242.53" y1="94.7" x2="242.53" y2="85.23" xlink:href="#linear-gradient" />
      <linearGradient id="linear-gradient-530" x1="241.17" y1="93.38" x2="241.17" y2="83.91" xlink:href="#linear-gradient" />
      <linearGradient id="linear-gradient-531" x1="240.07" y1="91.99" x2="240.07" y2="82.53" xlink:href="#linear-gradient" />
      <linearGradient id="linear-gradient-532" x1="239.17" y1="90.51" x2="239.17" y2="81.04" xlink:href="#linear-gradient" />
      <linearGradient id="linear-gradient-533" x1="238.47" y1="88.87" x2="238.47" y2="79.41" xlink:href="#linear-gradient" />
      <linearGradient id="linear-gradient-534" x1="237.92" y1="87.05" x2="237.92" y2="77.59" xlink:href="#linear-gradient" />
      <linearGradient id="linear-gradient-535" x1="237.5" y1="85.01" x2="237.5" y2="75.54" xlink:href="#linear-gradient" />
      <linearGradient id="linear-gradient-536" x1="237.17" y1="82.68" x2="237.17" y2="73.22" xlink:href="#linear-gradient" />
      <linearGradient id="linear-gradient-537" x1="236.92" y1="80.03" x2="236.92" y2="70.56" xlink:href="#linear-gradient" />
      <linearGradient id="linear-gradient-538" x1="236.85" y1="77.37" x2="236.85" y2="67.9" xlink:href="#linear-gradient" />
      <linearGradient id="linear-gradient-539" x1="236.97" y1="74.86" x2="236.97" y2="65.39" xlink:href="#linear-gradient" />
      <linearGradient id="linear-gradient-540" x1="237.28" y1="72.5" x2="237.28" y2="63.03" xlink:href="#linear-gradient" />
      <linearGradient id="linear-gradient-541" x1="237.75" y1="70.27" x2="237.75" y2="60.81" xlink:href="#linear-gradient" />
      <linearGradient id="linear-gradient-542" x1="238.38" y1="68.19" x2="238.38" y2="58.73" xlink:href="#linear-gradient" />
      <linearGradient id="linear-gradient-543" x1="239.15" y1="66.25" x2="239.15" y2="56.78" xlink:href="#linear-gradient" />
      <linearGradient id="linear-gradient-544" x1="240.05" y1="64.45" x2="240.05" y2="54.98" xlink:href="#linear-gradient" />
      <linearGradient id="linear-gradient-545" x1="241.07" y1="62.78" x2="241.07" y2="53.32" xlink:href="#linear-gradient" />
      <linearGradient id="linear-gradient-546" x1="242.2" y1="61.25" x2="242.2" y2="51.79" xlink:href="#linear-gradient" />
      <linearGradient id="linear-gradient-547" x1="243.42" y1="59.86" x2="243.42" y2="50.39" xlink:href="#linear-gradient" />
      <linearGradient id="linear-gradient-548" x1="244.71" y1="58.59" x2="244.71" y2="49.13" xlink:href="#linear-gradient" />
      <linearGradient id="linear-gradient-549" x1="246.08" y1="57.46" x2="246.08" y2="47.99" xlink:href="#linear-gradient" />
      <linearGradient id="linear-gradient-550" x1="247.5" y1="56.46" x2="247.5" y2="46.99" xlink:href="#linear-gradient" />
      <linearGradient id="linear-gradient-551" x1="248.96" y1="55.58" x2="248.96" y2="46.11" xlink:href="#linear-gradient" />
      <linearGradient id="linear-gradient-552" x1="250.45" y1="54.83" x2="250.45" y2="45.36" xlink:href="#linear-gradient" />
      <linearGradient id="linear-gradient-553" x1="251.95" y1="54.21" x2="251.95" y2="44.74" xlink:href="#linear-gradient" />
      <linearGradient id="linear-gradient-554" x1="253.46" y1="53.7" x2="253.46" y2="44.24" xlink:href="#linear-gradient" />
      <linearGradient id="linear-gradient-555" x1="255.47" y1="53.24" x2="255.47" y2="43.77" xlink:href="#linear-gradient" />
      <linearGradient id="linear-gradient-556" x1="257.43" y1="53.06" x2="257.43" y2="43.6" xlink:href="#linear-gradient" />
      <linearGradient id="linear-gradient-557" x1="259.25" y1="53.17" x2="259.25" y2="43.7" xlink:href="#linear-gradient" />
      <linearGradient id="linear-gradient-558" x1="260.99" y1="53.5" x2="260.99" y2="44.03" xlink:href="#linear-gradient" />
      <linearGradient id="linear-gradient-559" x1="262.67" y1="54.02" x2="262.67" y2="44.56" xlink:href="#linear-gradient" />
      <linearGradient id="linear-gradient-560" x1="264.35" y1="54.69" x2="264.35" y2="45.22" xlink:href="#linear-gradient" />
      <linearGradient id="linear-gradient-561" x1="266.06" y1="55.45" x2="266.06" y2="45.98" xlink:href="#linear-gradient" />
      <linearGradient id="linear-gradient-562" x1="267.85" y1="56.26" x2="267.85" y2="46.79" xlink:href="#linear-gradient" />
      <linearGradient id="linear-gradient-563" x1="269.75" y1="57.08" x2="269.75" y2="47.61" xlink:href="#linear-gradient" />
      <linearGradient id="linear-gradient-564" x1="271.82" y1="57.85" x2="271.82" y2="48.38" xlink:href="#linear-gradient" />
      <linearGradient id="linear-gradient-565" x1="274.09" y1="58.54" x2="274.09" y2="49.07" xlink:href="#linear-gradient" />
      <linearGradient id="linear-gradient-566" x1="276.25" y1="59.03" x2="276.25" y2="49.57" xlink:href="#linear-gradient" />
      <linearGradient id="linear-gradient-567" x1="278.14" y1="59.33" x2="278.14" y2="49.86" xlink:href="#linear-gradient" />
      <linearGradient id="linear-gradient-568" x1="280" y1="59.48" x2="280" y2="50.02" xlink:href="#linear-gradient" />
      <linearGradient id="linear-gradient-569" x1="281.83" y1="59.47" x2="281.83" y2="50" xlink:href="#linear-gradient" />
      <linearGradient id="linear-gradient-570" x1="283.62" y1="59.27" x2="283.62" y2="49.81" xlink:href="#linear-gradient" />
      <linearGradient id="linear-gradient-571" x1="285.35" y1="58.87" x2="285.35" y2="49.4" xlink:href="#linear-gradient" />
      <linearGradient id="linear-gradient-572" x1="287.04" y1="58.25" x2="287.04" y2="48.78" xlink:href="#linear-gradient" />
      <linearGradient id="linear-gradient-573" x1="288.65" y1="57.38" x2="288.65" y2="47.91" xlink:href="#linear-gradient" />
      <linearGradient id="linear-gradient-574" x1="290.2" y1="56.25" x2="290.2" y2="46.78" xlink:href="#linear-gradient" />
      <linearGradient id="linear-gradient-575" x1="291.67" y1="54.84" x2="291.67" y2="45.37" xlink:href="#linear-gradient" />
      <linearGradient id="linear-gradient-576" x1="293.06" y1="53.13" x2="293.06" y2="43.66" xlink:href="#linear-gradient" />
      <linearGradient id="linear-gradient-577" x1="294.35" y1="51.1" x2="294.35" y2="41.63" xlink:href="#linear-gradient" />
      <linearGradient id="linear-gradient-578" x1="295.55" y1="48.73" x2="295.55" y2="39.26" xlink:href="#linear-gradient" />
    </defs>
    <ellipse class="cls-1" cx="4.45" cy="89.98" rx="4.45" ry="4.73" />
    <ellipse class="cls-2" cx="4.59" cy="89.9" rx="4.45" ry="4.73" />
    <ellipse class="cls-3" cx="4.98" cy="89.67" rx="4.45" ry="4.73" />
    <ellipse class="cls-4" cx="5.62" cy="89.3" rx="4.45" ry="4.73" />
    <ellipse class="cls-5" cx="6.48" cy="88.8" rx="4.45" ry="4.73" />
    <ellipse class="cls-6" cx="7.54" cy="88.17" rx="4.45" ry="4.73" />
    <ellipse class="cls-7" cx="8.78" cy="87.42" rx="4.45" ry="4.73" />
    <ellipse class="cls-8" cx="10.19" cy="86.55" rx="4.45" ry="4.73" />
    <ellipse class="cls-9" cx="11.76" cy="85.57" rx="4.45" ry="4.73" />
    <ellipse class="cls-10" cx="13.45" cy="84.49" rx="4.45" ry="4.73" />
    <ellipse class="cls-11" cx="15.25" cy="83.31" rx="4.45" ry="4.73" />
    <ellipse class="cls-12" cx="17.15" cy="82.05" rx="4.45" ry="4.73" />
    <ellipse class="cls-13" cx="19.13" cy="80.71" rx="4.45" ry="4.73" />
    <ellipse class="cls-14" cx="21.16" cy="79.29" rx="4.45" ry="4.73" />
    <ellipse class="cls-15" cx="23.23" cy="77.8" rx="4.45" ry="4.73" />
    <ellipse class="cls-16" cx="25.33" cy="76.25" rx="4.45" ry="4.73" />
    <ellipse class="cls-17" cx="27.42" cy="74.65" rx="4.45" ry="4.73" />
    <ellipse class="cls-18" cx="29.5" cy="73" rx="4.45" ry="4.73" />
    <ellipse class="cls-19" cx="31.55" cy="71.31" rx="4.45" ry="4.73" />
    <ellipse class="cls-20" cx="33.55" cy="69.58" rx="4.45" ry="4.73" />
    <ellipse class="cls-21" cx="35.47" cy="67.83" rx="4.45" ry="4.73" />
    <ellipse class="cls-22" cx="37.31" cy="66.05" rx="4.45" ry="4.73" />
    <ellipse class="cls-23" cx="39.04" cy="64.26" rx="4.45" ry="4.73" />
    <ellipse class="cls-24" cx="40.64" cy="62.47" rx="4.45" ry="4.73" />
    <ellipse class="cls-25" cx="42.11" cy="60.67" rx="4.45" ry="4.73" />
    <ellipse class="cls-26" cx="42.92" cy="59.59" rx="4.45" ry="4.73" />
    <ellipse class="cls-27" cx="44.25" cy="57.82" rx="4.45" ry="4.73" />
    <ellipse class="cls-28" cx="45.94" cy="55.58" rx="4.45" ry="4.73" />
    <ellipse class="cls-29" cx="47.44" cy="53.59" rx="4.45" ry="4.73" />
    <ellipse class="cls-30" cx="48.18" cy="52.62" rx="4.45" ry="4.73" />
    <ellipse class="cls-31" cx="48.81" cy="51.82" rx="4.45" ry="4.73" />
    <ellipse class="cls-32" cx="49.54" cy="50.85" rx="4.45" ry="4.73" />
    <ellipse class="cls-33" cx="50.35" cy="49.72" rx="4.45" ry="4.73" />
    <ellipse class="cls-34" cx="51.23" cy="48.44" rx="4.45" ry="4.73" />
    <ellipse class="cls-35" cx="52.18" cy="47.03" rx="4.45" ry="4.73" />
    <ellipse class="cls-36" cx="53.16" cy="45.49" rx="4.45" ry="4.73" />
    <ellipse class="cls-37" cx="54.18" cy="43.83" rx="4.45" ry="4.73" />
    <ellipse class="cls-38" cx="55.22" cy="42.06" rx="4.45" ry="4.73" />
    <ellipse class="cls-39" cx="56.26" cy="40.19" rx="4.45" ry="4.73" />
    <ellipse class="cls-40" cx="57.29" cy="38.24" rx="4.45" ry="4.73" />
    <ellipse class="cls-41" cx="58.31" cy="36.2" rx="4.45" ry="4.73" />
    <ellipse class="cls-42" cx="59.28" cy="34.1" rx="4.45" ry="4.73" />
    <ellipse class="cls-43" cx="60.21" cy="31.94" rx="4.45" ry="4.73" />
    <ellipse class="cls-44" cx="61.08" cy="29.73" rx="4.45" ry="4.73" />
    <ellipse class="cls-45" cx="61.88" cy="27.49" rx="4.45" ry="4.73" />
    <ellipse class="cls-46" cx="62.58" cy="25.21" rx="4.45" ry="4.73" />
    <ellipse class="cls-47" cx="63.19" cy="22.92" rx="4.45" ry="4.73" />
    <ellipse class="cls-48" cx="63.68" cy="20.62" rx="4.45" ry="4.73" />
    <ellipse class="cls-49" cx="64.01" cy="18.39" rx="4.45" ry="4.73" />
    <ellipse class="cls-50" cx="64.08" cy="16.18" rx="4.45" ry="4.73" />
    <ellipse class="cls-51" cx="63.89" cy="13.97" rx="4.45" ry="4.73" />
    <ellipse class="cls-52" cx="63.44" cy="11.84" rx="4.45" ry="4.73" />
    <ellipse class="cls-53" cx="62.75" cy="9.9" rx="4.45" ry="4.73" />
    <ellipse class="cls-54" cx="61.83" cy="8.22" rx="4.45" ry="4.73" />
    <ellipse class="cls-55" cx="60.67" cy="6.88" rx="4.45" ry="4.73" />
    <ellipse class="cls-56" cx="59.29" cy="5.99" rx="4.45" ry="4.73" />
    <ellipse class="cls-57" cx="57.64" cy="5.47" rx="4.45" ry="4.73" />
    <ellipse class="cls-58" cx="56" cy="5.18" rx="4.45" ry="4.73" />
    <ellipse class="cls-59" cx="54.41" cy="5.15" rx="4.45" ry="4.73" />
    <ellipse class="cls-60" cx="52.88" cy="5.44" rx="4.45" ry="4.73" />
    <ellipse class="cls-61" cx="51.4" cy="6.06" rx="4.45" ry="4.73" />
    <ellipse class="cls-62" cx="49.97" cy="7.06" rx="4.45" ry="4.73" />
    <ellipse class="cls-63" cx="48.58" cy="8.47" rx="4.45" ry="4.73" />
    <ellipse class="cls-64" cx="47.24" cy="10.33" rx="4.45" ry="4.73" />
    <ellipse class="cls-65" cx="45.94" cy="12.67" rx="4.45" ry="4.73" />
    <ellipse class="cls-66" cx="44.69" cy="15.47" rx="4.45" ry="4.73" />
    <ellipse class="cls-67" cx="43.95" cy="17.41" rx="4.45" ry="4.73" />
    <ellipse class="cls-68" cx="43.27" cy="19.38" rx="4.45" ry="4.73" />
    <ellipse class="cls-69" cx="42.65" cy="21.37" rx="4.45" ry="4.73" />
    <ellipse class="cls-70" cx="42.08" cy="23.39" rx="4.45" ry="4.73" />
    <ellipse class="cls-71" cx="41.57" cy="25.42" rx="4.45" ry="4.73" />
    <ellipse class="cls-72" cx="41.1" cy="27.46" rx="4.45" ry="4.73" />
    <ellipse class="cls-73" cx="40.68" cy="29.51" rx="4.45" ry="4.73" />
    <ellipse class="cls-74" cx="40.29" cy="31.56" rx="4.45" ry="4.73" />
    <ellipse class="cls-75" cx="39.94" cy="33.61" rx="4.45" ry="4.73" />
    <ellipse class="cls-76" cx="39.62" cy="35.66" rx="4.45" ry="4.73" />
    <ellipse class="cls-77" cx="39.33" cy="37.69" rx="4.45" ry="4.73" />
    <ellipse class="cls-78" cx="39.06" cy="39.71" rx="4.45" ry="4.73" />
    <ellipse class="cls-79" cx="38.81" cy="41.71" rx="4.45" ry="4.73" />
    <ellipse class="cls-80" cx="38.57" cy="43.69" rx="4.45" ry="4.73" />
    <ellipse class="cls-81" cx="38.35" cy="45.63" rx="4.45" ry="4.73" />
    <ellipse class="cls-82" cx="38.13" cy="47.55" rx="4.45" ry="4.73" />
    <ellipse class="cls-83" cx="37.92" cy="49.43" rx="4.45" ry="4.73" />
    <ellipse class="cls-84" cx="37.71" cy="51.27" rx="4.45" ry="4.73" />
    <ellipse class="cls-85" cx="37.49" cy="53.06" rx="4.45" ry="4.73" />
    <ellipse class="cls-86" cx="37.26" cy="54.81" rx="4.45" ry="4.73" />
    <ellipse class="cls-87" cx="37" cy="56.67" rx="4.45" ry="4.73" />
    <ellipse class="cls-88" cx="36.72" cy="58.81" rx="4.45" ry="4.73" />
    <ellipse class="cls-89" cx="36.43" cy="61.12" rx="4.45" ry="4.73" />
    <ellipse class="cls-90" cx="36.13" cy="63.56" rx="4.45" ry="4.73" />
    <ellipse class="cls-91" cx="35.83" cy="66.1" rx="4.45" ry="4.73" />
    <ellipse class="cls-92" cx="35.53" cy="68.7" rx="4.45" ry="4.73" />
    <ellipse class="cls-93" cx="35.23" cy="71.34" rx="4.45" ry="4.73" />
    <ellipse class="cls-94" cx="34.94" cy="73.97" rx="4.45" ry="4.73" />
    <ellipse class="cls-95" cx="34.66" cy="76.56" rx="4.45" ry="4.73" />
    <ellipse class="cls-96" cx="34.4" cy="79.08" rx="4.45" ry="4.73" />
    <ellipse class="cls-97" cx="34.14" cy="81.5" rx="4.45" ry="4.73" />
    <ellipse class="cls-98" cx="33.91" cy="83.78" rx="4.45" ry="4.73" />
    <ellipse class="cls-99" cx="33.7" cy="85.89" rx="4.45" ry="4.73" />
    <ellipse class="cls-100" cx="33.51" cy="87.8" rx="4.45" ry="4.73" />
    <ellipse class="cls-101" cx="33.35" cy="89.47" rx="4.45" ry="4.73" />
    <ellipse class="cls-102" cx="33.21" cy="90.87" rx="4.45" ry="4.73" />
    <ellipse class="cls-103" cx="33.12" cy="91.96" rx="4.45" ry="4.73" />
    <ellipse class="cls-104" cx="33.05" cy="92.72" rx="4.45" ry="4.73" />
    <ellipse class="cls-105" cx="33.03" cy="93.11" rx="4.45" ry="4.73" />
    <ellipse class="cls-106" cx="33.04" cy="93.09" rx="4.45" ry="4.73" />
    <ellipse class="cls-107" cx="33.09" cy="92.72" rx="4.45" ry="4.73" />
    <ellipse class="cls-108" cx="33.18" cy="92.02" rx="4.45" ry="4.73" />
    <ellipse class="cls-109" cx="33.31" cy="91.03" rx="4.45" ry="4.73" />
    <ellipse class="cls-110" cx="33.49" cy="89.76" rx="4.45" ry="4.73" />
    <ellipse class="cls-111" cx="33.73" cy="88.26" rx="4.45" ry="4.73" />
    <ellipse class="cls-112" cx="34.01" cy="86.54" rx="4.45" ry="4.73" />
    <ellipse class="cls-113" cx="34.36" cy="84.63" rx="4.45" ry="4.73" />
    <ellipse class="cls-114" cx="34.77" cy="82.57" rx="4.45" ry="4.73" />
    <ellipse class="cls-115" cx="35.24" cy="80.38" rx="4.45" ry="4.73" />
    <ellipse class="cls-116" cx="35.78" cy="78.08" rx="4.45" ry="4.73" />
    <ellipse class="cls-117" cx="36.4" cy="75.7" rx="4.45" ry="4.73" />
    <ellipse class="cls-118" cx="37.09" cy="73.28" rx="4.45" ry="4.73" />
    <ellipse class="cls-119" cx="37.86" cy="70.84" rx="4.45" ry="4.73" />
    <ellipse class="cls-120" cx="38.72" cy="68.4" rx="4.45" ry="4.73" />
    <ellipse class="cls-121" cx="39.66" cy="65.99" rx="4.45" ry="4.73" />
    <ellipse class="cls-122" cx="40.7" cy="63.65" rx="4.45" ry="4.73" />
    <ellipse class="cls-123" cx="41.82" cy="61.4" rx="4.45" ry="4.73" />
    <ellipse class="cls-124" cx="43.05" cy="59.26" rx="4.45" ry="4.73" />
    <ellipse class="cls-125" cx="44.37" cy="57.27" rx="4.45" ry="4.73" />
    <ellipse class="cls-126" cx="45.81" cy="55.45" rx="4.45" ry="4.73" />
    <ellipse class="cls-127" cx="47.35" cy="53.83" rx="4.45" ry="4.73" />
    <ellipse class="cls-128" cx="49" cy="52.43" rx="4.45" ry="4.73" />
    <ellipse class="cls-129" cx="50.77" cy="51.29" rx="4.45" ry="4.73" />
    <ellipse class="cls-130" cx="52.66" cy="50.44" rx="4.45" ry="4.73" />
    <ellipse class="cls-131" cx="54.67" cy="49.89" rx="4.45" ry="4.73" />
    <ellipse class="cls-132" cx="56.8" cy="49.67" rx="4.45" ry="4.73" />
    <ellipse class="cls-133" cx="59.13" cy="49.83" rx="4.45" ry="4.73" />
    <ellipse class="cls-134" cx="61.6" cy="50.37" rx="4.45" ry="4.73" />
    <ellipse class="cls-135" cx="63.64" cy="51.17" rx="4.45" ry="4.73" />
    <ellipse class="cls-136" cx="65.29" cy="52.24" rx="4.45" ry="4.73" />
    <ellipse class="cls-137" cx="66.57" cy="53.52" rx="4.45" ry="4.73" />
    <ellipse class="cls-138" cx="67.53" cy="55.02" rx="4.45" ry="4.73" />
    <ellipse class="cls-139" cx="68.2" cy="56.69" rx="4.45" ry="4.73" />
    <ellipse class="cls-140" cx="68.61" cy="58.52" rx="4.45" ry="4.73" />
    <ellipse class="cls-141" cx="68.81" cy="60.49" rx="4.45" ry="4.73" />
    <ellipse class="cls-142" cx="68.81" cy="62.56" rx="4.45" ry="4.73" />
    <ellipse class="cls-143" cx="68.67" cy="64.71" rx="4.45" ry="4.73" />
    <ellipse class="cls-144" cx="68.41" cy="66.93" rx="4.45" ry="4.73" />
    <ellipse class="cls-145" cx="68.07" cy="69.18" rx="4.45" ry="4.73" />
    <ellipse class="cls-146" cx="67.68" cy="71.44" rx="4.45" ry="4.73" />
    <ellipse class="cls-147" cx="67.28" cy="73.69" rx="4.45" ry="4.73" />
    <ellipse class="cls-148" cx="66.91" cy="75.91" rx="4.45" ry="4.73" />
    <ellipse class="cls-149" cx="66.59" cy="78.06" rx="4.45" ry="4.73" />
    <ellipse class="cls-150" cx="66.37" cy="80.13" rx="4.45" ry="4.73" />
    <ellipse class="cls-151" cx="66.27" cy="82.09" rx="4.45" ry="4.73" />
    <ellipse class="cls-152" cx="66.34" cy="83.92" rx="4.45" ry="4.73" />
    <ellipse class="cls-153" cx="66.61" cy="85.6" rx="4.45" ry="4.73" />
    <ellipse class="cls-154" cx="67.1" cy="87.09" rx="4.45" ry="4.73" />
    <ellipse class="cls-155" cx="67.87" cy="88.38" rx="4.45" ry="4.73" />
    <ellipse class="cls-156" cx="68.89" cy="89.4" rx="4.45" ry="4.73" />
    <ellipse class="cls-157" cx="69.82" cy="90.06" rx="4.45" ry="4.73" />
    <ellipse class="cls-158" cx="70.9" cy="90.69" rx="4.45" ry="4.73" />
    <ellipse class="cls-159" cx="72.14" cy="91.28" rx="4.45" ry="4.73" />
    <ellipse class="cls-160" cx="73.52" cy="91.81" rx="4.45" ry="4.73" />
    <ellipse class="cls-161" cx="75.03" cy="92.27" rx="4.45" ry="4.73" />
    <ellipse class="cls-162" cx="76.68" cy="92.64" rx="4.45" ry="4.73" />
    <ellipse class="cls-163" cx="78.43" cy="92.92" rx="4.45" ry="4.73" />
    <ellipse class="cls-164" cx="80.3" cy="93.09" rx="4.45" ry="4.73" />
    <ellipse class="cls-165" cx="82.27" cy="93.12" rx="4.45" ry="4.73" />
    <ellipse class="cls-166" cx="84.33" cy="93.02" rx="4.45" ry="4.73" />
    <ellipse class="cls-167" cx="86.47" cy="92.76" rx="4.45" ry="4.73" />
    <ellipse class="cls-168" cx="88.69" cy="92.34" rx="4.45" ry="4.73" />
    <ellipse class="cls-169" cx="90.97" cy="91.73" rx="4.45" ry="4.73" />
    <ellipse class="cls-170" cx="93.32" cy="90.92" rx="4.45" ry="4.73" />
    <ellipse class="cls-171" cx="95.71" cy="89.91" rx="4.45" ry="4.73" />
    <ellipse class="cls-172" cx="98.14" cy="88.66" rx="4.45" ry="4.73" />
    <ellipse class="cls-173" cx="100.61" cy="87.18" rx="4.45" ry="4.73" />
    <ellipse class="cls-174" cx="102.67" cy="85.77" rx="4.45" ry="4.73" />
    <ellipse class="cls-175" cx="104.35" cy="84.51" rx="4.45" ry="4.73" />
    <ellipse class="cls-176" cx="106.03" cy="83.15" rx="4.45" ry="4.73" />
    <ellipse class="cls-177" cx="107.7" cy="81.71" rx="4.45" ry="4.73" />
    <ellipse class="cls-178" cx="109.33" cy="80.19" rx="4.45" ry="4.73" />
    <ellipse class="cls-179" cx="110.93" cy="78.61" rx="4.45" ry="4.73" />
    <ellipse class="cls-180" cx="112.46" cy="76.96" rx="4.45" ry="4.73" />
    <ellipse class="cls-181" cx="113.92" cy="75.27" rx="4.45" ry="4.73" />
    <ellipse class="cls-182" cx="115.29" cy="73.53" rx="4.45" ry="4.73" />
    <ellipse class="cls-183" cx="116.56" cy="71.77" rx="4.45" ry="4.73" />
    <ellipse class="cls-184" cx="117.7" cy="69.98" rx="4.45" ry="4.73" />
    <ellipse class="cls-185" cx="118.72" cy="68.18" rx="4.45" ry="4.73" />
    <ellipse class="cls-186" cx="119.58" cy="66.37" rx="4.45" ry="4.73" />
    <ellipse class="cls-187" cx="120.28" cy="64.57" rx="4.45" ry="4.73" />
    <ellipse class="cls-188" cx="120.8" cy="62.78" rx="4.45" ry="4.73" />
    <ellipse class="cls-189" cx="121.13" cy="61.01" rx="4.45" ry="4.73" />
    <ellipse class="cls-190" cx="121.24" cy="59.27" rx="4.45" ry="4.73" />
    <ellipse class="cls-191" cx="121.14" cy="57.58" rx="4.45" ry="4.73" />
    <ellipse class="cls-192" cx="120.79" cy="55.93" rx="4.45" ry="4.73" />
    <ellipse class="cls-193" cx="120.19" cy="54.35" rx="4.45" ry="4.73" />
    <ellipse class="cls-194" cx="119.32" cy="52.83" rx="4.45" ry="4.73" />
    <ellipse class="cls-195" cx="118.17" cy="51.39" rx="4.45" ry="4.73" />
    <ellipse class="cls-196" cx="116.72" cy="50.04" rx="4.45" ry="4.73" />
    <ellipse class="cls-197" cx="115.16" cy="48.99" rx="4.45" ry="4.73" />
    <ellipse class="cls-198" cx="113.53" cy="48.26" rx="4.45" ry="4.73" />
    <ellipse class="cls-199" cx="111.86" cy="47.85" rx="4.45" ry="4.73" />
    <ellipse class="cls-200" cx="110.17" cy="47.73" rx="4.45" ry="4.73" />
    <ellipse class="cls-201" cx="108.48" cy="47.92" rx="4.45" ry="4.73" />
    <ellipse class="cls-202" cx="106.8" cy="48.4" rx="4.45" ry="4.73" />
    <ellipse class="cls-203" cx="105.17" cy="49.16" rx="4.45" ry="4.73" />
    <ellipse class="cls-204" cx="103.59" cy="50.21" rx="4.45" ry="4.73" />
    <ellipse class="cls-205" cx="102.11" cy="51.53" rx="4.45" ry="4.73" />
    <ellipse class="cls-206" cx="100.72" cy="53.11" rx="4.45" ry="4.73" />
    <ellipse class="cls-207" cx="99.46" cy="54.96" rx="4.45" ry="4.73" />
    <ellipse class="cls-208" cx="98.35" cy="57.07" rx="4.45" ry="4.73" />
    <ellipse class="cls-209" cx="97.41" cy="59.42" rx="4.45" ry="4.73" />
    <ellipse class="cls-210" cx="96.7" cy="61.82" rx="4.45" ry="4.73" />
    <ellipse class="cls-211" cx="96.3" cy="63.64" rx="4.45" ry="4.73" />
    <ellipse class="cls-212" cx="95.99" cy="65.51" rx="4.45" ry="4.73" />
    <ellipse class="cls-213" cx="95.76" cy="67.43" rx="4.45" ry="4.73" />
    <ellipse class="cls-214" cx="95.64" cy="69.38" rx="4.45" ry="4.73" />
    <ellipse class="cls-215" cx="95.61" cy="71.36" rx="4.45" ry="4.73" />
    <ellipse class="cls-216" cx="95.69" cy="73.33" rx="4.45" ry="4.73" />
    <ellipse class="cls-217" cx="95.88" cy="75.29" rx="4.45" ry="4.73" />
    <ellipse class="cls-218" cx="96.19" cy="77.23" rx="4.45" ry="4.73" />
    <ellipse class="cls-219" cx="96.63" cy="79.13" rx="4.45" ry="4.73" />
    <ellipse class="cls-220" cx="97.19" cy="80.97" rx="4.45" ry="4.73" />
    <ellipse class="cls-221" cx="97.88" cy="82.75" rx="4.45" ry="4.73" />
    <ellipse class="cls-222" cx="98.71" cy="84.44" rx="4.45" ry="4.73" />
    <ellipse class="cls-223" cx="99.69" cy="86.04" rx="4.45" ry="4.73" />
    <ellipse class="cls-224" cx="100.81" cy="87.53" rx="4.45" ry="4.73" />
    <ellipse class="cls-225" cx="102.09" cy="88.88" rx="4.45" ry="4.73" />
    <ellipse class="cls-226" cx="103.53" cy="90.1" rx="4.45" ry="4.73" />
    <ellipse class="cls-227" cx="105.13" cy="91.17" rx="4.45" ry="4.73" />
    <ellipse class="cls-228" cx="106.9" cy="92.06" rx="4.45" ry="4.73" />
    <ellipse class="cls-229" cx="108.84" cy="92.78" rx="4.45" ry="4.73" />
    <ellipse class="cls-230" cx="110.97" cy="93.29" rx="4.45" ry="4.73" />
    <ellipse class="cls-231" cx="113.28" cy="93.59" rx="4.45" ry="4.73" />
    <ellipse class="cls-232" cx="115.78" cy="93.67" rx="4.45" ry="4.73" />
    <ellipse class="cls-233" cx="117.39" cy="93.6" rx="4.45" ry="4.73" />
    <ellipse class="cls-234" cx="117.7" cy="93.57" rx="4.45" ry="4.73" />
    <ellipse class="cls-235" cx="118.17" cy="93.53" rx="4.45" ry="4.73" />
    <ellipse class="cls-236" cx="118.78" cy="93.46" rx="4.45" ry="4.73" />
    <ellipse class="cls-237" cx="119.54" cy="93.35" rx="4.45" ry="4.73" />
    <ellipse class="cls-238" cx="120.43" cy="93.2" rx="4.45" ry="4.73" />
    <ellipse class="cls-239" cx="121.44" cy="93.01" rx="4.45" ry="4.73" />
    <ellipse class="cls-240" cx="122.58" cy="92.76" rx="4.45" ry="4.73" />
    <ellipse class="cls-241" cx="123.83" cy="92.44" rx="4.45" ry="4.73" />
    <ellipse class="cls-242" cx="125.19" cy="92.05" rx="4.45" ry="4.73" />
    <ellipse class="cls-243" cx="126.64" cy="91.59" rx="4.45" ry="4.73" />
    <ellipse class="cls-244" cx="128.18" cy="91.04" rx="4.45" ry="4.73" />
    <ellipse class="cls-245" cx="129.81" cy="90.4" rx="4.45" ry="4.73" />
    <ellipse class="cls-246" cx="131.51" cy="89.66" rx="4.45" ry="4.73" />
    <ellipse class="cls-247" cx="133.29" cy="88.82" rx="4.45" ry="4.73" />
    <ellipse class="cls-248" cx="135.12" cy="87.86" rx="4.45" ry="4.73" />
    <ellipse class="cls-249" cx="137" cy="86.78" rx="4.45" ry="4.73" />
    <ellipse class="cls-250" cx="138.94" cy="85.57" rx="4.45" ry="4.73" />
    <ellipse class="cls-251" cx="140.91" cy="84.23" rx="4.45" ry="4.73" />
    <ellipse class="cls-252" cx="142.91" cy="82.75" rx="4.45" ry="4.73" />
    <ellipse class="cls-253" cx="144.94" cy="81.12" rx="4.45" ry="4.73" />
    <ellipse class="cls-254" cx="146.98" cy="79.33" rx="4.45" ry="4.73" />
    <ellipse class="cls-255" cx="149.04" cy="77.38" rx="4.45" ry="4.73" />
    <ellipse class="cls-256" cx="151.09" cy="75.26" rx="4.45" ry="4.73" />
    <ellipse class="cls-257" cx="153.14" cy="72.96" rx="4.45" ry="4.73" />
    <ellipse class="cls-258" cx="155.18" cy="70.48" rx="4.45" ry="4.73" />
    <ellipse class="cls-259" cx="157.2" cy="67.8" rx="4.45" ry="4.73" />
    <ellipse class="cls-260" cx="159.19" cy="64.93" rx="4.45" ry="4.73" />
    <ellipse class="cls-261" cx="161.15" cy="61.85" rx="4.45" ry="4.73" />
    <ellipse class="cls-262" cx="162.55" cy="59.47" rx="4.45" ry="4.73" />
    <ellipse class="cls-263" cx="163.5" cy="57.75" rx="4.45" ry="4.73" />
    <ellipse class="cls-264" cx="164.45" cy="55.96" rx="4.45" ry="4.73" />
    <ellipse class="cls-265" cx="165.39" cy="54.1" rx="4.45" ry="4.73" />
    <ellipse class="cls-266" cx="166.31" cy="52.17" rx="4.45" ry="4.73" />
    <ellipse class="cls-267" cx="167.23" cy="50.2" rx="4.45" ry="4.73" />
    <ellipse class="cls-268" cx="168.12" cy="48.18" rx="4.45" ry="4.73" />
    <ellipse class="cls-269" cx="168.98" cy="46.12" rx="4.45" ry="4.73" />
    <ellipse class="cls-270" cx="169.82" cy="44.03" rx="4.45" ry="4.73" />
    <ellipse class="cls-271" cx="170.62" cy="41.93" rx="4.45" ry="4.73" />
    <ellipse class="cls-272" cx="171.38" cy="39.82" rx="4.45" ry="4.73" />
    <ellipse class="cls-273" cx="172.1" cy="37.71" rx="4.45" ry="4.73" />
    <ellipse class="cls-274" cx="172.77" cy="35.6" rx="4.45" ry="4.73" />
    <ellipse class="cls-275" cx="173.39" cy="33.51" rx="4.45" ry="4.73" />
    <ellipse class="cls-276" cx="173.95" cy="31.45" rx="4.45" ry="4.73" />
    <ellipse class="cls-277" cx="174.45" cy="29.42" rx="4.45" ry="4.73" />
    <ellipse class="cls-278" cx="174.88" cy="27.43" rx="4.45" ry="4.73" />
    <ellipse class="cls-279" cx="175.24" cy="25.49" rx="4.45" ry="4.73" />
    <ellipse class="cls-280" cx="175.53" cy="23.61" rx="4.45" ry="4.73" />
    <ellipse class="cls-281" cx="175.74" cy="21.8" rx="4.45" ry="4.73" />
    <ellipse class="cls-282" cx="175.86" cy="20.06" rx="4.45" ry="4.73" />
    <ellipse class="cls-283" cx="175.89" cy="18.41" rx="4.45" ry="4.73" />
    <ellipse class="cls-284" cx="175.83" cy="16.86" rx="4.45" ry="4.73" />
    <ellipse class="cls-285" cx="175.68" cy="15.4" rx="4.45" ry="4.73" />
    <ellipse class="cls-286" cx="175.38" cy="13.9" rx="4.45" ry="4.73" />
    <ellipse class="cls-287" cx="174.74" cy="12.03" rx="4.45" ry="4.73" />
    <ellipse class="cls-288" cx="173.88" cy="10.36" rx="4.45" ry="4.73" />
    <ellipse class="cls-289" cx="172.8" cy="8.92" rx="4.45" ry="4.73" />
    <ellipse class="cls-290" cx="171.55" cy="7.73" rx="4.45" ry="4.73" />
    <ellipse class="cls-291" cx="170.16" cy="6.81" rx="4.45" ry="4.73" />
    <ellipse class="cls-292" cx="168.65" cy="6.19" rx="4.45" ry="4.73" />
    <ellipse class="cls-293" cx="167.07" cy="5.9" rx="4.45" ry="4.73" />
    <ellipse class="cls-294" cx="165.44" cy="5.96" rx="4.45" ry="4.73" />
    <ellipse class="cls-295" cx="163.8" cy="6.4" rx="4.45" ry="4.73" />
    <ellipse class="cls-296" cx="162.17" cy="7.24" rx="4.45" ry="4.73" />
    <ellipse class="cls-297" cx="160.59" cy="8.51" rx="4.45" ry="4.73" />
    <ellipse class="cls-298" cx="159.09" cy="10.24" rx="4.45" ry="4.73" />
    <ellipse class="cls-299" cx="157.7" cy="12.45" rx="4.45" ry="4.73" />
    <ellipse class="cls-300" cx="156.46" cy="15.16" rx="4.45" ry="4.73" />
    <ellipse class="cls-301" cx="155.6" cy="17.63" rx="4.45" ry="4.73" />
    <ellipse class="cls-302" cx="154.99" cy="19.54" rx="4.45" ry="4.73" />
    <ellipse class="cls-303" cx="154.39" cy="21.46" rx="4.45" ry="4.73" />
    <ellipse class="cls-304" cx="153.8" cy="23.4" rx="4.45" ry="4.73" />
    <ellipse class="cls-305" cx="153.23" cy="25.35" rx="4.45" ry="4.73" />
    <ellipse class="cls-306" cx="152.68" cy="27.3" rx="4.45" ry="4.73" />
    <ellipse class="cls-307" cx="152.15" cy="29.27" rx="4.45" ry="4.73" />
    <ellipse class="cls-308" cx="151.64" cy="31.25" rx="4.45" ry="4.73" />
    <ellipse class="cls-309" cx="151.15" cy="33.23" rx="4.45" ry="4.73" />
    <ellipse class="cls-310" cx="150.69" cy="35.22" rx="4.45" ry="4.73" />
    <ellipse class="cls-311" cx="150.25" cy="37.21" rx="4.45" ry="4.73" />
    <ellipse class="cls-312" cx="149.83" cy="39.21" rx="4.45" ry="4.73" />
    <ellipse class="cls-313" cx="149.44" cy="41.2" rx="4.45" ry="4.73" />
    <ellipse class="cls-314" cx="149.09" cy="43.2" rx="4.45" ry="4.73" />
    <ellipse class="cls-315" cx="148.76" cy="45.19" rx="4.45" ry="4.73" />
    <ellipse class="cls-316" cx="148.46" cy="47.18" rx="4.45" ry="4.73" />
    <ellipse class="cls-317" cx="148.19" cy="49.17" rx="4.45" ry="4.73" />
    <ellipse class="cls-318" cx="147.96" cy="51.15" rx="4.45" ry="4.73" />
    <ellipse class="cls-319" cx="147.77" cy="53.12" rx="4.45" ry="4.73" />
    <ellipse class="cls-320" cx="147.61" cy="55.08" rx="4.45" ry="4.73" />
    <ellipse class="cls-321" cx="147.49" cy="57.03" rx="4.45" ry="4.73" />
    <ellipse class="cls-322" cx="147.4" cy="58.98" rx="4.45" ry="4.73" />
    <ellipse class="cls-323" cx="147.36" cy="60.9" rx="4.45" ry="4.73" />
    <ellipse class="cls-324" cx="147.36" cy="62.82" rx="4.45" ry="4.73" />
    <ellipse class="cls-325" cx="147.41" cy="64.74" rx="4.45" ry="4.73" />
    <ellipse class="cls-326" cx="147.52" cy="66.88" rx="4.45" ry="4.73" />
    <ellipse class="cls-327" cx="147.7" cy="69.04" rx="4.45" ry="4.73" />
    <ellipse class="cls-328" cx="147.97" cy="71.23" rx="4.45" ry="4.73" />
    <ellipse class="cls-329" cx="148.31" cy="73.41" rx="4.45" ry="4.73" />
    <ellipse class="cls-330" cx="148.74" cy="75.58" rx="4.45" ry="4.73" />
    <ellipse class="cls-331" cx="149.26" cy="77.71" rx="4.45" ry="4.73" />
    <ellipse class="cls-332" cx="149.87" cy="79.79" rx="4.45" ry="4.73" />
    <ellipse class="cls-333" cx="150.57" cy="81.79" rx="4.45" ry="4.73" />
    <ellipse class="cls-334" cx="151.37" cy="83.7" rx="4.45" ry="4.73" />
    <ellipse class="cls-335" cx="152.26" cy="85.5" rx="4.45" ry="4.73" />
    <ellipse class="cls-336" cx="153.26" cy="87.18" rx="4.45" ry="4.73" />
    <ellipse class="cls-337" cx="154.37" cy="88.71" rx="4.45" ry="4.73" />
    <ellipse class="cls-338" cx="155.59" cy="90.08" rx="4.45" ry="4.73" />
    <ellipse class="cls-339" cx="156.92" cy="91.27" rx="4.45" ry="4.73" />
    <ellipse class="cls-340" cx="158.37" cy="92.26" rx="4.45" ry="4.73" />
    <ellipse class="cls-341" cx="159.93" cy="93.03" rx="4.45" ry="4.73" />
    <ellipse class="cls-342" cx="161.62" cy="93.57" rx="4.45" ry="4.73" />
    <ellipse class="cls-343" cx="163.43" cy="93.85" rx="4.45" ry="4.73" />
    <ellipse class="cls-344" cx="165.36" cy="93.87" rx="4.45" ry="4.73" />
    <ellipse class="cls-345" cx="167.35" cy="93.73" rx="4.45" ry="4.73" />
    <ellipse class="cls-346" cx="169.36" cy="93.46" rx="4.45" ry="4.73" />
    <ellipse class="cls-347" cx="171.28" cy="92.95" rx="4.45" ry="4.73" />
    <ellipse class="cls-348" cx="173.14" cy="92.26" rx="4.45" ry="4.73" />
    <ellipse class="cls-349" cx="174.97" cy="91.44" rx="4.45" ry="4.73" />
    <ellipse class="cls-350" cx="176.79" cy="90.58" rx="4.45" ry="4.73" />
    <ellipse class="cls-351" cx="178.57" cy="89.76" rx="4.45" ry="4.73" />
    <ellipse class="cls-352" cx="180.22" cy="88.93" rx="4.45" ry="4.73" />
    <ellipse class="cls-353" cx="181.84" cy="88.01" rx="4.45" ry="4.73" />
    <ellipse class="cls-354" cx="183.42" cy="86.99" rx="4.45" ry="4.73" />
    <ellipse class="cls-355" cx="184.98" cy="85.89" rx="4.45" ry="4.73" />
    <ellipse class="cls-356" cx="186.5" cy="84.71" rx="4.45" ry="4.73" />
    <ellipse class="cls-357" cx="188" cy="83.45" rx="4.45" ry="4.73" />
    <ellipse class="cls-358" cx="189.46" cy="82.13" rx="4.45" ry="4.73" />
    <ellipse class="cls-359" cx="190.88" cy="80.73" rx="4.45" ry="4.73" />
    <ellipse class="cls-360" cx="192.28" cy="79.28" rx="4.45" ry="4.73" />
    <ellipse class="cls-361" cx="193.64" cy="77.77" rx="4.45" ry="4.73" />
    <ellipse class="cls-362" cx="194.97" cy="76.21" rx="4.45" ry="4.73" />
    <ellipse class="cls-363" cx="196.27" cy="74.61" rx="4.45" ry="4.73" />
    <ellipse class="cls-364" cx="197.53" cy="72.96" rx="4.45" ry="4.73" />
    <ellipse class="cls-365" cx="198.76" cy="71.28" rx="4.45" ry="4.73" />
    <ellipse class="cls-366" cx="199.96" cy="69.57" rx="4.45" ry="4.73" />
    <ellipse class="cls-367" cx="201.12" cy="67.83" rx="4.45" ry="4.73" />
    <ellipse class="cls-368" cx="202.25" cy="66.07" rx="4.45" ry="4.73" />
    <ellipse class="cls-369" cx="203.35" cy="64.3" rx="4.45" ry="4.73" />
    <ellipse class="cls-370" cx="204.41" cy="62.51" rx="4.45" ry="4.73" />
    <ellipse class="cls-371" cx="205.43" cy="60.72" rx="4.45" ry="4.73" />
    <ellipse class="cls-372" cx="206.42" cy="58.93" rx="4.45" ry="4.73" />
    <ellipse class="cls-373" cx="207.38" cy="57.14" rx="4.45" ry="4.73" />
    <ellipse class="cls-374" cx="208.3" cy="55.37" rx="4.45" ry="4.73" />
    <ellipse class="cls-375" cx="209.18" cy="53.6" rx="4.45" ry="4.73" />
    <ellipse class="cls-376" cx="210.03" cy="51.86" rx="4.45" ry="4.73" />
    <ellipse class="cls-377" cx="210.88" cy="50.05" rx="4.45" ry="4.73" />
    <ellipse class="cls-378" cx="211.81" cy="48.02" rx="4.45" ry="4.73" />
    <ellipse class="cls-379" cx="212.74" cy="45.93" rx="4.45" ry="4.73" />
    <ellipse class="cls-380" cx="213.67" cy="43.79" rx="4.45" ry="4.73" />
    <ellipse class="cls-381" cx="214.57" cy="41.6" rx="4.45" ry="4.73" />
    <ellipse class="cls-382" cx="215.46" cy="39.39" rx="4.45" ry="4.73" />
    <ellipse class="cls-383" cx="216.3" cy="37.15" rx="4.45" ry="4.73" />
    <ellipse class="cls-384" cx="217.1" cy="34.9" rx="4.45" ry="4.73" />
    <ellipse class="cls-385" cx="217.85" cy="32.65" rx="4.45" ry="4.73" />
    <ellipse class="cls-386" cx="218.54" cy="30.41" rx="4.45" ry="4.73" />
    <ellipse class="cls-387" cx="219.16" cy="28.2" rx="4.45" ry="4.73" />
    <ellipse class="cls-388" cx="219.69" cy="26.01" rx="4.45" ry="4.73" />
    <ellipse class="cls-389" cx="220.14" cy="23.88" rx="4.45" ry="4.73" />
    <ellipse class="cls-390" cx="220.48" cy="21.79" rx="4.45" ry="4.73" />
    <ellipse class="cls-391" cx="220.72" cy="19.77" rx="4.45" ry="4.73" />
    <ellipse class="cls-392" cx="220.85" cy="17.83" rx="4.45" ry="4.73" />
    <ellipse class="cls-393" cx="220.84" cy="15.97" rx="4.45" ry="4.73" />
    <ellipse class="cls-394" cx="220.7" cy="14.21" rx="4.45" ry="4.73" />
    <ellipse class="cls-395" cx="220.42" cy="12.56" rx="4.45" ry="4.73" />
    <ellipse class="cls-396" cx="219.99" cy="11.03" rx="4.45" ry="4.73" />
    <ellipse class="cls-397" cx="219.39" cy="9.63" rx="4.45" ry="4.73" />
    <ellipse class="cls-398" cx="218.62" cy="8.37" rx="4.45" ry="4.73" />
    <ellipse class="cls-399" cx="217.67" cy="7.26" rx="4.45" ry="4.73" />
    <ellipse class="cls-400" cx="216.53" cy="6.31" rx="4.45" ry="4.73" />
    <ellipse class="cls-401" cx="215.19" cy="5.54" rx="4.45" ry="4.73" />
    <ellipse class="cls-402" cx="213.66" cy="4.95" rx="4.45" ry="4.73" />
    <ellipse class="cls-403" cx="212.4" cy="4.73" rx="4.45" ry="4.73" />
    <ellipse class="cls-404" cx="211.16" cy="4.82" rx="4.45" ry="4.73" />
    <ellipse class="cls-405" cx="209.94" cy="5.19" rx="4.45" ry="4.73" />
    <ellipse class="cls-406" cx="208.75" cy="5.83" rx="4.45" ry="4.73" />
    <ellipse class="cls-407" cx="207.59" cy="6.73" rx="4.45" ry="4.73" />
    <ellipse class="cls-408" cx="206.45" cy="7.85" rx="4.45" ry="4.73" />
    <ellipse class="cls-409" cx="205.35" cy="9.19" rx="4.45" ry="4.73" />
    <ellipse class="cls-410" cx="204.27" cy="10.72" rx="4.45" ry="4.73" />
    <ellipse class="cls-411" cx="203.22" cy="12.43" rx="4.45" ry="4.73" />
    <ellipse class="cls-412" cx="202.21" cy="14.3" rx="4.45" ry="4.73" />
    <ellipse class="cls-413" cx="201.23" cy="16.32" rx="4.45" ry="4.73" />
    <ellipse class="cls-414" cx="200.29" cy="18.45" rx="4.45" ry="4.73" />
    <ellipse class="cls-415" cx="199.38" cy="20.7" rx="4.45" ry="4.73" />
    <ellipse class="cls-416" cx="198.51" cy="23.02" rx="4.45" ry="4.73" />
    <ellipse class="cls-417" cx="197.68" cy="25.42" rx="4.45" ry="4.73" />
    <ellipse class="cls-418" cx="196.89" cy="27.87" rx="4.45" ry="4.73" />
    <ellipse class="cls-419" cx="196.15" cy="30.35" rx="4.45" ry="4.73" />
    <ellipse class="cls-420" cx="195.44" cy="32.85" rx="4.45" ry="4.73" />
    <ellipse class="cls-421" cx="194.79" cy="35.34" rx="4.45" ry="4.73" />
    <ellipse class="cls-422" cx="194.17" cy="37.81" rx="4.45" ry="4.73" />
    <ellipse class="cls-423" cx="193.61" cy="40.24" rx="4.45" ry="4.73" />
    <ellipse class="cls-424" cx="193.1" cy="42.62" rx="4.45" ry="4.73" />
    <ellipse class="cls-425" cx="192.63" cy="44.92" rx="4.45" ry="4.73" />
    <ellipse class="cls-426" cx="192.22" cy="47.12" rx="4.45" ry="4.73" />
    <ellipse class="cls-427" cx="191.86" cy="49.21" rx="4.45" ry="4.73" />
    <ellipse class="cls-428" cx="191.56" cy="51.17" rx="4.45" ry="4.73" />
    <ellipse class="cls-429" cx="191.31" cy="52.99" rx="4.45" ry="4.73" />
    <ellipse class="cls-430" cx="191.12" cy="54.64" rx="4.45" ry="4.73" />
    <ellipse class="cls-431" cx="190.99" cy="56.1" rx="4.45" ry="4.73" />
    <ellipse class="cls-432" cx="190.91" cy="57.36" rx="4.45" ry="4.73" />
    <ellipse class="cls-433" cx="190.9" cy="58.55" rx="4.45" ry="4.73" />
    <ellipse class="cls-434" cx="190.94" cy="60.13" rx="4.45" ry="4.73" />
    <ellipse class="cls-435" cx="191.05" cy="61.87" rx="4.45" ry="4.73" />
    <ellipse class="cls-436" cx="191.21" cy="63.76" rx="4.45" ry="4.73" />
    <ellipse class="cls-437" cx="191.43" cy="65.76" rx="4.45" ry="4.73" />
    <ellipse class="cls-438" cx="191.72" cy="67.86" rx="4.45" ry="4.73" />
    <ellipse class="cls-439" cx="192.08" cy="70.02" rx="4.45" ry="4.73" />
    <ellipse class="cls-440" cx="192.52" cy="72.23" rx="4.45" ry="4.73" />
    <ellipse class="cls-441" cx="193.03" cy="74.45" rx="4.45" ry="4.73" />
    <ellipse class="cls-442" cx="193.63" cy="76.67" rx="4.45" ry="4.73" />
    <ellipse class="cls-443" cx="194.3" cy="78.85" rx="4.45" ry="4.73" />
    <ellipse class="cls-444" cx="195.07" cy="80.97" rx="4.45" ry="4.73" />
    <ellipse class="cls-445" cx="195.92" cy="83.01" rx="4.45" ry="4.73" />
    <ellipse class="cls-446" cx="196.87" cy="84.94" rx="4.45" ry="4.73" />
    <ellipse class="cls-447" cx="197.91" cy="86.74" rx="4.45" ry="4.73" />
    <ellipse class="cls-448" cx="199.06" cy="88.37" rx="4.45" ry="4.73" />
    <ellipse class="cls-449" cx="200.31" cy="89.82" rx="4.45" ry="4.73" />
    <ellipse class="cls-450" cx="201.66" cy="91.07" rx="4.45" ry="4.73" />
    <ellipse class="cls-451" cx="203.13" cy="92.07" rx="4.45" ry="4.73" />
    <ellipse class="cls-452" cx="204.71" cy="92.82" rx="4.45" ry="4.73" />
    <ellipse class="cls-453" cx="206.41" cy="93.27" rx="4.45" ry="4.73" />
    <ellipse class="cls-454" cx="208.23" cy="93.42" rx="4.45" ry="4.73" />
    <ellipse class="cls-455" cx="210.29" cy="93.27" rx="4.45" ry="4.73" />
    <ellipse class="cls-456" cx="212.34" cy="92.9" rx="4.45" ry="4.73" />
    <ellipse class="cls-457" cx="214.32" cy="92.35" rx="4.45" ry="4.73" />
    <ellipse class="cls-458" cx="216.24" cy="91.64" rx="4.45" ry="4.73" />
    <ellipse class="cls-459" cx="218.08" cy="90.8" rx="4.45" ry="4.73" />
    <ellipse class="cls-460" cx="219.85" cy="89.85" rx="4.45" ry="4.73" />
    <ellipse class="cls-461" cx="221.53" cy="88.8" rx="4.45" ry="4.73" />
    <ellipse class="cls-462" cx="223.11" cy="87.69" rx="4.45" ry="4.73" />
    <ellipse class="cls-463" cx="224.6" cy="86.54" rx="4.45" ry="4.73" />
    <ellipse class="cls-464" cx="226.06" cy="85.3" rx="4.45" ry="4.73" />
    <ellipse class="cls-465" cx="227.51" cy="83.92" rx="4.45" ry="4.73" />
    <ellipse class="cls-466" cx="228.86" cy="82.45" rx="4.45" ry="4.73" />
    <ellipse class="cls-467" cx="230.12" cy="80.9" rx="4.45" ry="4.73" />
    <ellipse class="cls-468" cx="231.28" cy="79.27" rx="4.45" ry="4.73" />
    <ellipse class="cls-469" cx="232.35" cy="77.58" rx="4.45" ry="4.73" />
    <ellipse class="cls-470" cx="233.31" cy="75.83" rx="4.45" ry="4.73" />
    <ellipse class="cls-471" cx="234.17" cy="74.02" rx="4.45" ry="4.73" />
    <ellipse class="cls-472" cx="234.92" cy="72.16" rx="4.45" ry="4.73" />
    <ellipse class="cls-473" cx="235.58" cy="70.34" rx="4.45" ry="4.73" />
    <ellipse class="cls-474" cx="236.3" cy="68.43" rx="4.45" ry="4.73" />
    <ellipse class="cls-475" cx="237.08" cy="66.48" rx="4.45" ry="4.73" />
    <ellipse class="cls-476" cx="237.9" cy="64.54" rx="4.45" ry="4.73" />
    <ellipse class="cls-477" cx="238.75" cy="62.65" rx="4.45" ry="4.73" />
    <ellipse class="cls-478" cx="239.62" cy="60.88" rx="4.45" ry="4.73" />
    <ellipse class="cls-479" cx="240.5" cy="59.29" rx="4.45" ry="4.73" />
    <ellipse class="cls-480" cx="241.32" cy="57.98" rx="4.45" ry="4.73" />
    <ellipse class="cls-481" cx="242.23" cy="56.64" rx="4.45" ry="4.73" />
    <ellipse class="cls-482" cx="243.27" cy="55.31" rx="4.45" ry="4.73" />
    <ellipse class="cls-483" cx="244.43" cy="53.99" rx="4.45" ry="4.73" />
    <ellipse class="cls-484" cx="245.71" cy="52.74" rx="4.45" ry="4.73" />
    <ellipse class="cls-485" cx="247.12" cy="51.59" rx="4.45" ry="4.73" />
    <ellipse class="cls-486" cx="248.66" cy="50.56" rx="4.45" ry="4.73" />
    <ellipse class="cls-487" cx="250.33" cy="49.69" rx="4.45" ry="4.73" />
    <ellipse class="cls-488" cx="252.14" cy="49.02" rx="4.45" ry="4.73" />
    <ellipse class="cls-489" cx="254.1" cy="48.57" rx="4.45" ry="4.73" />
    <ellipse class="cls-490" cx="256.2" cy="48.39" rx="4.45" ry="4.73" />
    <ellipse class="cls-491" cx="258.44" cy="48.51" rx="4.45" ry="4.73" />
    <ellipse class="cls-492" cx="260.84" cy="48.95" rx="4.45" ry="4.73" />
    <ellipse class="cls-493" cx="263.4" cy="49.77" rx="4.45" ry="4.73" />
    <ellipse class="cls-494" cx="265.85" cy="50.85" rx="4.45" ry="4.73" />
    <ellipse class="cls-495" cx="267.71" cy="51.97" rx="4.45" ry="4.73" />
    <ellipse class="cls-496" cx="269.3" cy="53.26" rx="4.45" ry="4.73" />
    <ellipse class="cls-497" cx="270.66" cy="54.7" rx="4.45" ry="4.73" />
    <ellipse class="cls-498" cx="271.79" cy="56.27" rx="4.45" ry="4.73" />
    <ellipse class="cls-499" cx="272.7" cy="57.96" rx="4.45" ry="4.73" />
    <ellipse class="cls-500" cx="273.41" cy="59.76" rx="4.45" ry="4.73" />
    <ellipse class="cls-501" cx="273.93" cy="61.64" rx="4.45" ry="4.73" />
    <ellipse class="cls-502" cx="274.27" cy="63.59" rx="4.45" ry="4.73" />
    <ellipse class="cls-503" cx="274.45" cy="65.59" rx="4.45" ry="4.73" />
    <ellipse class="cls-504" cx="274.47" cy="67.63" rx="4.45" ry="4.73" />
    <ellipse class="cls-505" cx="274.35" cy="69.68" rx="4.45" ry="4.73" />
    <ellipse class="cls-506" cx="274.11" cy="71.74" rx="4.45" ry="4.73" />
    <ellipse class="cls-507" cx="273.76" cy="73.79" rx="4.45" ry="4.73" />
    <ellipse class="cls-508" cx="273.3" cy="75.8" rx="4.45" ry="4.73" />
    <ellipse class="cls-509" cx="272.76" cy="77.77" rx="4.45" ry="4.73" />
    <ellipse class="cls-510" cx="272.14" cy="79.67" rx="4.45" ry="4.73" />
    <ellipse class="cls-511" cx="271.46" cy="81.49" rx="4.45" ry="4.73" />
    <ellipse class="cls-512" cx="270.72" cy="83.22" rx="4.45" ry="4.73" />
    <ellipse class="cls-513" cx="269.89" cy="84.96" rx="4.45" ry="4.73" />
    <ellipse class="cls-514" cx="268.63" cy="87.06" rx="4.45" ry="4.73" />
    <ellipse class="cls-515" cx="267.21" cy="88.87" rx="4.45" ry="4.73" />
    <ellipse class="cls-516" cx="265.67" cy="90.4" rx="4.45" ry="4.73" />
    <ellipse class="cls-517" cx="264.02" cy="91.65" rx="4.45" ry="4.73" />
    <ellipse class="cls-518" cx="262.28" cy="92.65" rx="4.45" ry="4.73" />
    <ellipse class="cls-519" cx="260.5" cy="93.42" rx="4.45" ry="4.73" />
    <ellipse class="cls-520" cx="258.68" cy="93.96" rx="4.45" ry="4.73" />
    <ellipse class="cls-521" cx="256.85" cy="94.29" rx="4.45" ry="4.73" />
    <ellipse class="cls-522" cx="255.04" cy="94.43" rx="4.45" ry="4.73" />
    <ellipse class="cls-523" cx="253.27" cy="94.39" rx="4.45" ry="4.73" />
    <ellipse class="cls-524" cx="251.56" cy="94.18" rx="4.45" ry="4.73" />
    <ellipse class="cls-525" cx="249.89" cy="93.79" rx="4.45" ry="4.73" />
    <ellipse class="cls-526" cx="247.78" cy="93.12" rx="4.45" ry="4.73" />
    <ellipse class="cls-527" cx="245.77" cy="92.29" rx="4.45" ry="4.73" />
    <ellipse class="cls-528" cx="244.16" cy="91.28" rx="4.45" ry="4.73" />
    <ellipse class="cls-529" cx="242.53" cy="89.97" rx="4.45" ry="4.73" />
    <ellipse class="cls-530" cx="241.17" cy="88.64" rx="4.45" ry="4.73" />
    <ellipse class="cls-531" cx="240.07" cy="87.26" rx="4.45" ry="4.73" />
    <ellipse class="cls-532" cx="239.17" cy="85.77" rx="4.45" ry="4.73" />
    <ellipse class="cls-533" cx="238.47" cy="84.14" rx="4.45" ry="4.73" />
    <ellipse class="cls-534" cx="237.92" cy="82.32" rx="4.45" ry="4.73" />
    <ellipse class="cls-535" cx="237.5" cy="80.27" rx="4.45" ry="4.73" />
    <ellipse class="cls-536" cx="237.17" cy="77.95" rx="4.45" ry="4.73" />
    <ellipse class="cls-537" cx="236.92" cy="75.29" rx="4.45" ry="4.73" />
    <ellipse class="cls-538" cx="236.85" cy="72.64" rx="4.45" ry="4.73" />
    <ellipse class="cls-539" cx="236.97" cy="70.13" rx="4.45" ry="4.73" />
    <ellipse class="cls-540" cx="237.28" cy="67.76" rx="4.45" ry="4.73" />
    <ellipse class="cls-541" cx="237.75" cy="65.54" rx="4.45" ry="4.73" />
    <ellipse class="cls-542" cx="238.38" cy="63.46" rx="4.45" ry="4.73" />
    <ellipse class="cls-543" cx="239.15" cy="61.52" rx="4.45" ry="4.73" />
    <ellipse class="cls-544" cx="240.05" cy="59.72" rx="4.45" ry="4.73" />
    <ellipse class="cls-545" cx="241.07" cy="58.05" rx="4.45" ry="4.73" />
    <ellipse class="cls-546" cx="242.2" cy="56.52" rx="4.45" ry="4.73" />
    <ellipse class="cls-547" cx="243.42" cy="55.12" rx="4.45" ry="4.73" />
    <ellipse class="cls-548" cx="244.71" cy="53.86" rx="4.45" ry="4.73" />
    <ellipse class="cls-549" cx="246.08" cy="52.73" rx="4.45" ry="4.73" />
    <ellipse class="cls-550" cx="247.5" cy="51.72" rx="4.45" ry="4.73" />
    <ellipse class="cls-551" cx="248.96" cy="50.85" rx="4.45" ry="4.73" />
    <ellipse class="cls-552" cx="250.45" cy="50.1" rx="4.45" ry="4.73" />
    <ellipse class="cls-553" cx="251.95" cy="49.47" rx="4.45" ry="4.73" />
    <ellipse class="cls-554" cx="253.46" cy="48.97" rx="4.45" ry="4.73" />
    <ellipse class="cls-555" cx="255.47" cy="48.51" rx="4.45" ry="4.73" />
    <ellipse class="cls-556" cx="257.43" cy="48.33" rx="4.45" ry="4.73" />
    <ellipse class="cls-557" cx="259.25" cy="48.43" rx="4.45" ry="4.73" />
    <ellipse class="cls-558" cx="260.99" cy="48.77" rx="4.45" ry="4.73" />
    <ellipse class="cls-559" cx="262.67" cy="49.29" rx="4.45" ry="4.73" />
    <ellipse class="cls-560" cx="264.35" cy="49.95" rx="4.45" ry="4.73" />
    <ellipse class="cls-561" cx="266.06" cy="50.71" rx="4.45" ry="4.73" />
    <ellipse class="cls-562" cx="267.85" cy="51.53" rx="4.45" ry="4.73" />
    <ellipse class="cls-563" cx="269.75" cy="52.34" rx="4.45" ry="4.73" />
    <ellipse class="cls-564" cx="271.82" cy="53.12" rx="4.45" ry="4.73" />
    <ellipse class="cls-565" cx="274.09" cy="53.81" rx="4.45" ry="4.73" />
    <ellipse class="cls-566" cx="276.25" cy="54.3" rx="4.45" ry="4.73" />
    <ellipse class="cls-567" cx="278.14" cy="54.6" rx="4.45" ry="4.73" />
    <ellipse class="cls-568" cx="280" cy="54.75" rx="4.45" ry="4.73" />
    <ellipse class="cls-569" cx="281.83" cy="54.74" rx="4.45" ry="4.73" />
    <ellipse class="cls-570" cx="283.62" cy="54.54" rx="4.45" ry="4.73" />
    <ellipse class="cls-571" cx="285.35" cy="54.14" rx="4.45" ry="4.73" />
    <ellipse class="cls-572" cx="287.04" cy="53.51" rx="4.45" ry="4.73" />
    <ellipse class="cls-573" cx="288.65" cy="52.65" rx="4.45" ry="4.73" />
    <ellipse class="cls-574" cx="290.2" cy="51.52" rx="4.45" ry="4.73" />
    <ellipse class="cls-575" cx="291.67" cy="50.11" rx="4.45" ry="4.73" />
    <ellipse class="cls-576" cx="293.06" cy="48.39" rx="4.45" ry="4.73" />
    <ellipse class="cls-577" cx="294.35" cy="46.36" rx="4.45" ry="4.73" />
    <ellipse class="cls-578" cx="295.55" cy="43.99" rx="4.45" ry="4.73" />
  </svg>
`.matchAll(/<ellipse[^>]*>/g),e=>{let t=e[0],n=e=>t.match(RegExp(`${e}="([^"]+)"`))?.[1]??`0`;return{cx:n(`cx`),cy:n(`cy`),rx:n(`rx`),ry:n(`ry`)}}),Td=8,Ed=1/30,Dd=(0,V.memo)(function({leaving:e,onCycle:t}){let n=(0,V.useRef)(null),r=(0,V.useRef)(t);return r.current=t,(0,V.useEffect)(()=>{let e=n.current?.querySelector(`#hello-text`),t=n.current?.querySelectorAll(`#hello-text ellipse`);if(!e||!t?.length)return;let i=!1,a=0,o=0,s=()=>{i||(i=!0,window.clearTimeout(o),r.current())},c=Cd.context(()=>{if(window.matchMedia(`(prefers-reduced-motion: reduce)`).matches){Cd.set(t,{autoAlpha:1}),Cd.set(e,{scale:1,transformOrigin:`50% 50%`}),s();return}Cd.set(t,{autoAlpha:0}),Cd.set(e,{scale:.5,transformOrigin:`50% 50%`});let n=Cd.timeline({paused:!0}).to(t,{autoAlpha:1,duration:1,stagger:.05,ease:`power4.out`}).to(e,{scale:1,duration:50},`<`),r=n.totalDuration(),i=performance.now(),c=null,l=0;o=window.setTimeout(s,Math.ceil(r/Td*1e3)+50);let u=e=>{if(c===null)c=e;else{let t=(e-i)/1e3*Td,a=Math.min(Ed,Math.max(0,(e-c)/1e3));c=e,l=Math.min(r,Math.max(l+a*Td,t)),n.totalTime(l,!0)}if(l>=r){s();return}a=window.requestAnimationFrame(u)};a=window.requestAnimationFrame(u)},n);return()=>{window.cancelAnimationFrame(a),window.clearTimeout(o),c.revert()}},[]),(0,H.jsx)(`div`,{className:`hello-loader${e?` is-leaving`:``}`,"aria-label":`Loading iDavid portfolio`,children:(0,H.jsx)(`div`,{ref:n,className:`hello-loader-mark`,"aria-hidden":`true`,children:(0,H.jsxs)(`svg`,{width:`100%`,id:`hello-text`,xmlns:`http://www.w3.org/2000/svg`,viewBox:`0 0 300 99.16`,children:[(0,H.jsx)(`title`,{children:`hello`}),wd.map((e,t)=>(0,H.jsx)(`ellipse`,{cx:e.cx,cy:e.cy,rx:e.rx,ry:e.ry},t))]})})})}),Od=[.795,.654,.479,.47,.473,.447,.459,.427,.655,1,.465,.486,.51,.41,.51,.388,.483,.439,.445,.46,.434,.457,.446,.448,.46,.496,.523,.442,.48,.463,.43,.42,.427,.443,.478,.439,.498,.458,.443,.509,.416,.539,.452,.481,.502,.496,.419,.496,.444,.458,.449,.47,.502,.494,.448,.478,.455,.433,.443,.577,.437,.51,.405,.481,.433,.492,.437,.43,.409,.486,.453,.446,.472,.471,.528,.399,.546,.621,.593,.558,.581,.648,.632,.58,.559,.569,.63,.63],kd=[{start:4.5,end:25.1,paragraphs:[`Good day, and thanks for tuning in.`,`I'm David.`,`In today's episode, I'll be sharing a little about myself, my journey into software engineering, the experiences that have shaped how I build, and why I've developed such a strong appreciation for the details.`,`We'll explore a little bit of technology, product thinking, creativity and the occasional obsession with getting things just right.`,`This should take about four minutes, so get comfortable.`,`Let's get into it.`]},{start:31.4,end:239.2,paragraphs:[`I’m a software engineer with over a decade of experience turning ideas into working software. Somewhere along that journey, I developed a habit of questioning almost everything, especially the little details that determine whether a product feels thoughtfully made or simply put together.`,`My journey started with HTML and website templates. At university, I spent time creating blogs and experimenting with websites. What caught my attention wasn't how quickly I could put a page together, but the decisions behind its appearance and behaviour. I wanted to understand what made certain designs appealing, why some layouts felt natural and why others didn't.`,`I was developing an appreciation for the craft long before I knew what to call it.`,`During my first year at university, I met someone building a mobile application. Watching him work opened up a world I hadn't properly considered. I was curious about how an idea could become something people could hold, interact with and depend on. I asked him to teach me, and that eventually became my introduction to programming.`,`That experience changed the direction of my curiosity.`,`I started paying attention to the relationship between what engineers create and how people respond to it. A seemingly minor design decision could completely change how someone understood an application. It made me realise that the success of an interface isn't determined by the code alone. There's an entire human experience behind every interaction.`,`Learning alongside my friend also brought out my competitive side. I wanted to improve, understand more and build things I could genuinely be proud of. That mindset eventually became part of how I approach every project: I'm rarely satisfied simply because something works.`,`Over the years, I've built and contributed to products across different teams, businesses and industries. From web and mobile applications to backend infrastructure and integrations, I've had the opportunity to work through different stages of bringing software to life. Some of my work remains private under professional confidentiality agreements, but the experiences have all contributed to my growth.`,`I enjoy moving between understanding a problem, shaping a solution and engineering the details that make it possible. To me, product thinking, design and engineering belong in the same conversation.`,`I'm particularly interested in building software that combines thoughtful experiences with strong technical foundations. Performance, accessibility, maintainability, visual consistency and the smallest interaction details all matter to me.`,`My curiosity has also taken me into artificial intelligence, particularly intelligent agents and the new possibilities they introduce to software. I enjoy exploring emerging technologies, not just for the excitement of something new, but for the problems they might help us solve differently.`,`I still find the process of creating something from an idea incredibly rewarding. There's always another approach to explore, another detail to improve and another opportunity to make something better.`,`Ultimately, I want the things I build to be useful, dependable and enjoyable to experience. I want people to recognise the thought behind them, even when they never see the work that went into making them.`,`That's the kind of work I want my name associated with.`]},{start:240,end:274,paragraphs:[`And that's a little about me.`,`If you've made it this far, perhaps there's a reason our paths crossed.`,`I'm always interested in meeting people with ambitious ideas, challenging problems and a genuine appreciation for building great products.`,`Whether you're starting something new, rethinking an existing product or looking for someone who can bring a technical vision to life, I'd love to be part of that journey.`,`If you think we could build something meaningful together, I'd be glad to hear from you.`,`You can explore some of my work around here, find me on LinkedIn, or simply reach out.`,`Until then, keep building interesting things.`,`I'm David. It's been a pleasure having you here.`]}];function Ad(e){let t=Math.max(2,e.replace(/[^\w]/g,``).length);return/[.!?]$/.test(e)?t+=6:/[,;:—]$/.test(e)&&(t+=3.2),t}function jd(){let e=[],t=0;for(let n of kd){let r=n.paragraphs.map(e=>e.split(/\s+/).filter(Boolean)),i=r.map(e=>e.reduce((e,t)=>e+Ad(t),0)+5),a=i.reduce((e,t)=>e+t,0),o=n.end-n.start,s=n.start;r.forEach((n,r)=>{let c=i[r]/a*o,l=s,u=l+c,d=n.reduce((e,t)=>e+Ad(t),0),f=l,p=c*.94,m=n.map(e=>{let t=Ad(e)/d*p,n=f;return f+=t,{text:e,start:n,end:f}});e.push({id:t++,start:l,end:u,words:m}),s=u})}return e}jd();var Md=`-apple-system, BlinkMacSystemFont, "SF Pro Display", "Inter", "Helvetica Neue", Arial, sans-serif`;function Nd(e){return new Promise(t=>{let n=new Image;n.crossOrigin=`anonymous`,n.onload=()=>t(n),n.onerror=()=>t(null),n.src=e})}var Pd=null;function Fd(){return Pd||=Promise.all([Nd(`/illustrations/david-desk.png`),Nd(`/illustrations/david-lounge.png`)]),Pd}var Id=new WeakMap;function Ld(e){let t=Id.get(e);if(t)return t;let n=document.createElement(`canvas`);n.width=e.width,n.height=e.height;let r=n.getContext(`2d`);if(!r)return n;r.drawImage(e,0,0);let i=n.width,a=n.height,o=r.getImageData(0,0,i,a),s=o.data,c=new Float32Array(i*a);for(let e=0;e<i*a;e++){let t=e*4,n=.299*s[t]+.587*s[t+1]+.114*s[t+2];c[e]=Math.max(0,Math.min(1,(245-n)/225))*(s[t+3]/255)}let l=i+1,u=new Float32Array(l*(a+1));for(let e=0;e<a;e++){let t=0,n=(e+1)*l,r=e*l,a=e*i;for(let e=0;e<i;e++)t+=c[a+e],u[n+e+1]=u[r+e+1]+t}for(let e=0;e<a;e++){let t=Math.max(0,e-5),n=Math.min(a,e+5+1);for(let r=0;r<i;r++){let a=Math.max(0,r-5),o=Math.min(i,r+5+1),d=(o-a)*(n-t),f=(u[n*l+o]-u[t*l+o]-u[n*l+a]+u[t*l+a])/d,p=1-Math.max(0,Math.min(1,(f-.62)/.25)),m=c[e*i+r]*(.14+.86*p),h=(e*i+r)*4;s[h]=242,s[h+1]=242,s[h+2]=238,s[h+3]=Math.round(m*255)}}return r.putImageData(o,0,0),Id.set(e,n),n}function Rd(e,t,n,r,i){t.forEach((t,a)=>e.fillText(t,n,r+a*i))}function zd(e,t,n,r=!1){let i=2048,a=1440,o=document.createElement(`canvas`);o.width=i,o.height=a;let s=o.getContext(`2d`);if(!s)return``;let c=r?`#141413`:`#ffffff`,l=r?`#f5f5f7`:`#1d1d1f`,u=r?`#a1a1a6`:`#8e8e93`,d=r?`rgba(245,245,247,0.20)`:`rgba(29,29,31,0.18)`,f=r?`rgba(255,255,255,0.10)`:`rgba(0,0,0,0.08)`,p=r?`#232325`:`#f5f5f7`,m=r?`rgba(255,255,255,0.12)`:`rgba(0,0,0,0.08)`;s.fillStyle=c,s.fillRect(0,0,i,a);let h=s.createLinearGradient(i/2-2,0,1026,0);h.addColorStop(0,`rgba(0,0,0,0)`),h.addColorStop(.5,f),h.addColorStop(1,`rgba(0,0,0,0)`),s.fillStyle=h,s.fillRect(i/2-2,160,4,1120),s.fillStyle=l,s.beginPath(),s.roundRect(128,424,34,34,8),s.fill(),s.fillStyle=c,s.font=`700 16px ${Md}`,s.textAlign=`center`,s.fillText(`iD`,145,447),s.textAlign=`left`,s.fillStyle=u,s.font=`450 25px ${Md}`,s.fillText(`About ↗  ·  22 Dec 2026  ·  4 min listen`,176,450),s.fillStyle=l,s.font=`660 88px ${Md}`,Rd(s,[`A little more`,`about me`],128,558,94),s.strokeStyle=u,s.lineWidth=2.8,s.lineCap=`round`,s.lineJoin=`round`,s.beginPath(),s.moveTo(182,718),s.quadraticCurveTo(146,716,138,754),s.moveTo(138,754),s.lineTo(132,738),s.moveTo(138,754),s.lineTo(152,746),s.stroke(),s.fillStyle=u,s.font=`italic 400 26px Georgia, serif`,s.fillText(`you’re now listening to `,196,734);let g=s.measureText(`you’re now listening to `).width;s.fillStyle=l,s.font=`700 26px Georgia, serif`,s.fillText(`A Little About Me`,196+g,734),s.fillStyle=u,s.font=`italic 400 25px Georgia, serif`;let _=`let me know what you think`;s.fillText(_,196,770);let v=s.measureText(_).width;s.strokeStyle=u,s.lineWidth=1.6,s.beginPath(),s.moveTo(196,776),s.lineTo(196+v,776),s.stroke(),s.fillStyle=l,s.beginPath(),s.arc(176,860,46,0,Math.PI*2),s.fill(),s.fillStyle=c,s.beginPath(),s.moveTo(166,844),s.lineTo(194,860),s.lineTo(166,876),s.closePath(),s.fill();let y=Od.length,b=648/y;s.fillStyle=d;for(let e=0;e<y;e++){let t=Math.max(12,Math.min(82,Od[e]*82)),n=252+e*b;s.beginPath(),s.roundRect(n,860-t/2,Math.max(3,b*.52),t,3),s.fill()}s.fillStyle=l,s.font=`600 25px ${Md}`,s.fillText(`0:00`,252,962),s.fillStyle=u,s.font=`450 25px ${Md}`,s.fillText(` / 4:36`,310,962),s.fillStyle=p,s.strokeStyle=m,s.lineWidth=2,s.beginPath(),s.roundRect(790,924,110,56,28),s.fill(),s.stroke(),s.save(),s.beginPath(),s.arc(818,952,22,0,Math.PI*2),s.clip(),s.fillStyle=r?`#3a3a3c`:`#e5e5ea`,s.fillRect(796,930,44,44),n&&(r?s.drawImage(Ld(n),796,930,44,44):s.drawImage(n,796,930,44,44)),s.restore(),s.fillStyle=l,s.font=`560 25px ${Md}`,s.fillText(`1×`,852,961);let x=1134;return s.textAlign=`left`,s.fillStyle=l,s.font=`560 44px ${Md}`,s.fillText(`Good day, and thanks for tuning in.`,x,466),s.fillStyle=r?`rgba(245,245,247,0.34)`:`rgba(29,29,31,0.34)`,s.font=`520 42px ${Md}`,s.fillText(`I'm David.`,x,578),s.fillStyle=r?`rgba(245,245,247,0.18)`:`rgba(29,29,31,0.18)`,Rd(s,[`In today's episode, I'll be sharing a little`,`about myself, my journey into software`,`engineering, the experiences that have`,`shaped how I build, and why I have`,`developed such a strong appreciation`,`for the details.`],x,690,58),o.toDataURL(`image/png`)}function Bd(e,t){let n=new Intl.DateTimeFormat(`en-US`,{...t?{timeZone:t}:{},hour:`numeric`,minute:`2-digit`,hour12:!0}).formatToParts(e),r=n.find(e=>e.type===`hour`)?.value??`12`,i=n.find(e=>e.type===`minute`)?.value??`00`;return{hour:r,minute:i,period:(n.find(e=>e.type===`dayPeriod`)?.value??``).toUpperCase(),dateLabel:new Intl.DateTimeFormat(`en-US`,{...t?{timeZone:t}:{},weekday:`short`,month:`short`,day:`numeric`}).format(e),tzName:new Intl.DateTimeFormat(`en-US`,{...t?{timeZone:t}:{},timeZoneName:`short`}).formatToParts(e).find(e=>e.type===`timeZoneName`)?.value??``,hour24:Number(new Intl.DateTimeFormat(`en-GB`,{...t?{timeZone:t}:{},hour:`2-digit`,hour12:!1}).format(e))%24,minuteNum:Number(i),second:Number(n.find(e=>e.type===`second`)?.value??`0`)}}function Vd(e,t){let n=t?new Date(new Date(e).toLocaleString(`en-US`,{timeZone:t})):new Date(e),r=new Date(new Date(e).toLocaleString(`en-US`,{timeZone:`UTC`}));return Math.round((n.getTime()-r.getTime())/6e4)}function Hd(e){let t=Vd(e,`Africa/Lagos`)-Vd(e);if(t===0)return`Same time`;let n=Math.abs(t)/60,r=Number.isInteger(n)?`${n}h`:`${n.toFixed(1)}h`;return t>0?`+${r} ahead`:`−${r} behind`}function Ud(e,t,n,r){let i=e.createLinearGradient(0,0,0,n);r?(i.addColorStop(0,`#0f1c2e`),i.addColorStop(.28,`#192a40`),i.addColorStop(.5,`#2a3746`),i.addColorStop(.72,`#242322`),i.addColorStop(1,`#121110`)):(i.addColorStop(0,`#729bc4`),i.addColorStop(.26,`#9cb9d6`),i.addColorStop(.46,`#c7d3db`),i.addColorStop(.62,`#d9cfc0`),i.addColorStop(1,`#9b8368`)),e.fillStyle=i,e.fillRect(0,0,t,n);let a=e.createRadialGradient(t*.36,n*.56,30,t*.36,n*.56,t*.92);r?(a.addColorStop(0,`rgba(130, 165, 210, 0.16)`),a.addColorStop(1,`rgba(130, 165, 210, 0)`)):(a.addColorStop(0,`rgba(255, 246, 228, 0.52)`),a.addColorStop(1,`rgba(255, 246, 228, 0)`)),e.fillStyle=a,e.fillRect(0,0,t,n);let o=e.createLinearGradient(0,n*.56,t,n*.88);r?(o.addColorStop(0,`#2f2d2c`),o.addColorStop(.55,`#252220`),o.addColorStop(1,`#1a1816`)):(o.addColorStop(0,`#cbb79c`),o.addColorStop(.5,`#b69e80`),o.addColorStop(1,`#947c60`)),e.fillStyle=o,e.beginPath(),e.moveTo(0,n*.67),e.bezierCurveTo(t*.24,n*.59,t*.48,n*.62,t*.72,n*.69),e.bezierCurveTo(t*.84,n*.72,t*.93,n*.7,t,n*.67),e.lineTo(t,n),e.lineTo(0,n),e.closePath(),e.fill();let s=e.createLinearGradient(t*.12,n*.62,t*.88,n);r?(s.addColorStop(0,`#3a342e`),s.addColorStop(.42,`#28231e`),s.addColorStop(1,`#161412`)):(s.addColorStop(0,`#d8c2a5`),s.addColorStop(.44,`#bc9f7e`),s.addColorStop(1,`#8c7152`)),e.fillStyle=s,e.beginPath(),e.moveTo(0,n*.74),e.bezierCurveTo(t*.22,n*.68,t*.46,n*.79,t*.76,n*.73),e.bezierCurveTo(t*.88,n*.71,t*.95,n*.74,t,n*.76),e.lineTo(t,n),e.lineTo(0,n),e.closePath(),e.fill(),e.strokeStyle=r?`rgba(180, 196, 220, 0.14)`:`rgba(255, 248, 232, 0.42)`,e.lineWidth=3,e.beginPath(),e.moveTo(0,n*.74),e.bezierCurveTo(t*.22,n*.68,t*.46,n*.79,t*.76,n*.73),e.bezierCurveTo(t*.88,n*.71,t*.95,n*.74,t,n*.76),e.stroke();let c=e.createLinearGradient(0,n*.8,0,n);r?(c.addColorStop(0,`#1e1b19`),c.addColorStop(1,`#0d0c0b`)):(c.addColorStop(0,`#9d8263`),c.addColorStop(1,`#6f5941`)),e.fillStyle=c,e.beginPath(),e.moveTo(0,n*.86),e.bezierCurveTo(t*.28,n*.8,t*.56,n*.91,t,n*.84),e.lineTo(t,n),e.lineTo(0,n),e.closePath(),e.fill();let l=e.createLinearGradient(0,0,0,n);l.addColorStop(0,r?`rgba(0,0,0,0.28)`:`rgba(30,52,78,0.12)`),l.addColorStop(.5,`rgba(0,0,0,0)`),l.addColorStop(1,r?`rgba(0,0,0,0.34)`:`rgba(42,30,18,0.18)`),e.fillStyle=l,e.fillRect(0,0,t,n)}function Wd(e,t,n,r,i,a){e.beginPath(),e.roundRect(t,n,r,i,a)}function Gd(e,t,n,r,i,a){let o=r*.165,s=Bd(i),c=s.hour24<6||s.hour24>=18;e.save(),e.shadowColor=`rgba(0, 0, 0, 0.24)`,e.shadowBlur=28,e.shadowOffsetY=12,Wd(e,t,n,r,r,o);let l=e.createLinearGradient(t,n,t+r*.25,n+r);a?(l.addColorStop(0,`#1f3b68`),l.addColorStop(.55,`#132544`),l.addColorStop(1,`#0b1528`)):(l.addColorStop(0,`#2d7cd1`),l.addColorStop(.58,`#1e5ba6`),l.addColorStop(1,`#143f7a`)),e.fillStyle=l,e.fill(),e.restore(),e.save(),Wd(e,t,n,r,r,o),e.clip();let u=e.createRadialGradient(t+r*.82,n+r*.14,6,t+r*.82,n+r*.14,r*.72);u.addColorStop(0,`rgba(180, 222, 255, 0.26)`),u.addColorStop(1,`rgba(180, 222, 255, 0)`),e.fillStyle=u,e.fillRect(t,n,r,r),e.restore(),Wd(e,t+.75,n+.75,r-1.5,r-1.5,o),e.strokeStyle=`rgba(255, 255, 255, 0.20)`,e.lineWidth=1.5,e.stroke(),e.fillStyle=`rgba(255, 255, 255, 0.82)`,e.font=`600 18px ${Md}`,e.fillText(`YOURS`,t+28,n+28+18);let d=t+r-28-20,f=n+28+18;if(e.save(),c)e.fillStyle=`#fde68a`,e.beginPath(),e.arc(d,f,15,0,Math.PI*2),e.fill(),e.fillStyle=a?`#1b355e`:`#2972c4`,e.beginPath(),e.arc(d+7,f-5,13,0,Math.PI*2),e.fill();else{e.fillStyle=`#ffd54a`,e.beginPath(),e.arc(d,f,11,0,Math.PI*2),e.fill(),e.strokeStyle=`#ffd54a`,e.lineWidth=2.6,e.lineCap=`round`;for(let t=0;t<8;t++){let n=t*Math.PI/4;e.beginPath(),e.moveTo(d+Math.cos(n)*15,f+Math.sin(n)*15),e.lineTo(d+Math.cos(n)*19.5,f+Math.sin(n)*19.5),e.stroke()}}e.restore(),e.fillStyle=`#ffffff`,e.font=`300 78px ${Md}`;let p=`${s.hour}:${s.minute}`;e.fillText(p,t+28-3,n+28+114);let m=e.measureText(p).width;e.fillStyle=`rgba(255, 255, 255, 0.78)`,e.font=`600 22px ${Md}`,e.fillText(s.period,t+28+m+6,n+28+112),e.fillStyle=`rgba(255, 255, 255, 0.94)`,e.font=`600 22px ${Md}`,e.fillText(`Local Time`,t+28,n+r-28-32),e.fillStyle=`rgba(255, 255, 255, 0.74)`,e.font=`500 18px ${Md}`;let h=s.tzName?`${s.dateLabel} · ${s.tzName}`:s.dateLabel;e.fillText(h,t+28,n+r-28-4)}function Kd(e,t,n,r,i,a){let o=r*.165,s=Bd(i,`Africa/Lagos`),c=Hd(i);e.save(),e.shadowColor=`rgba(0, 0, 0, 0.22)`,e.shadowBlur=28,e.shadowOffsetY=12,Wd(e,t,n,r,r,o);let l=e.createLinearGradient(t,n,t+r,n+r);a?(l.addColorStop(0,`#26282e`),l.addColorStop(1,`#15161a`)):(l.addColorStop(0,`#fafbfd`),l.addColorStop(1,`#e8ecf1`)),e.fillStyle=l,e.fill(),e.restore(),e.save(),Wd(e,t,n,r,r,o),e.clip(),e.strokeStyle=a?`rgba(255,255,255,0.05)`:`rgba(17,24,39,0.045)`,e.lineWidth=2,e.beginPath(),e.arc(t+r*.88,n+r*.18,r*.56,0,Math.PI*2),e.stroke(),e.beginPath(),e.arc(t+r*.88,n+r*.18,r*.84,0,Math.PI*2),e.stroke(),e.restore(),Wd(e,t+.75,n+.75,r-1.5,r-1.5,o),e.strokeStyle=a?`rgba(255, 255, 255, 0.14)`:`rgba(255, 255, 255, 0.85)`,e.lineWidth=1.5,e.stroke();let u=a?`#f5f5f7`:`#1d1d1f`,d=a?`#9a9aa2`:`#6e6e73`;e.fillStyle=d,e.font=`600 18px ${Md}`,e.fillText(`MINE · WAT`,t+28,n+28+18);let f=t+r-28-24,p=n+28+24;e.save(),e.fillStyle=a?`#111216`:`#ffffff`,e.beginPath(),e.arc(f,p,24,0,Math.PI*2),e.fill(),e.strokeStyle=a?`rgba(255,255,255,0.22)`:`rgba(29,29,31,0.14)`,e.lineWidth=1.6,e.stroke(),e.strokeStyle=a?`#f5f5f7`:`#171719`,e.lineWidth=1.8,e.lineCap=`butt`;for(let t=0;t<12;t++){let n=t*Math.PI/6-Math.PI/2;e.beginPath(),e.moveTo(f+Math.cos(n)*19.68,p+Math.sin(n)*19.68),e.lineTo(f+Math.cos(n)*22.32,p+Math.sin(n)*22.32),e.stroke()}e.strokeStyle=a?`rgba(245,245,247,0.62)`:`rgba(23,23,25,0.62)`,e.lineWidth=.8;for(let t=0;t<60;t++){if(t%5==0)continue;let n=t*Math.PI/30-Math.PI/2;e.beginPath(),e.moveTo(f+Math.cos(n)*20.88,p+Math.sin(n)*20.88),e.lineTo(f+Math.cos(n)*22.32,p+Math.sin(n)*22.32),e.stroke()}let m=(s.hour24%12+s.minuteNum/60)*Math.PI/6-Math.PI/2;e.strokeStyle=u,e.lineWidth=2.7,e.lineCap=`round`,e.beginPath(),e.moveTo(f,p),e.lineTo(f+Math.cos(m)*11.52,p+Math.sin(m)*11.52),e.stroke();let h=(s.minuteNum+s.second/60)*Math.PI/30-Math.PI/2;e.lineWidth=1.9,e.beginPath(),e.moveTo(f,p),e.lineTo(f+24*.65*Math.cos(h),p+24*.65*Math.sin(h)),e.stroke();let g=s.second*Math.PI/30-Math.PI/2;e.strokeStyle=`#f97316`,e.lineWidth=1.1,e.beginPath(),e.moveTo(f-Math.cos(g)*4.32,p-Math.sin(g)*4.32),e.lineTo(f+24*.74*Math.cos(g),p+24*.74*Math.sin(g)),e.stroke(),e.fillStyle=`#ff9f0a`,e.beginPath(),e.arc(f,p,2.2,0,Math.PI*2),e.fill(),e.restore(),e.fillStyle=u,e.font=`300 78px ${Md}`;let _=`${s.hour}:${s.minute}`;e.fillText(_,t+28-3,n+28+114);let v=e.measureText(_).width;e.fillStyle=d,e.font=`600 22px ${Md}`,e.fillText(s.period,t+28+v+6,n+28+112),e.fillStyle=u,e.font=`600 22px ${Md}`,e.fillText(`David · UTC+1`,t+28,n+r-28-32),e.fillStyle=d,e.font=`500 18px ${Md}`,e.fillText(`${s.dateLabel} · ${c}`,t+28,n+r-28-4)}function qd(e,t){if(e>=60&&e<=408&&t>=126&&t<=474)return`visitor-time`;if(e>=436&&e<=784&&t>=126&&t<=474)return`david-time`;if(Math.hypot(e-897,t-224)<=42)return`status-time`;if(Math.hypot(e-897,t-286)<=40)return`wifi`;if(Math.hypot(e-897,t-1316)<=48)return`search`;if(Math.hypot(e-408,t-1316)<=18)return`pages-home`;if(Math.hypot(e-436,t-1316)<=18)return`pages-work`;let n=[`whatsapp`,`linkedin`,`github`,`x`,`notes`,`mail`],r=[606,906];for(let i=0;i<n.length;i++){let a=60+i%3*273,o=r[Math.floor(i/3)];if(e>=a-16&&e<=a+178+16&&t>=o-12&&t<=o+178+52)return n[i]}let i=[`sydhustle`,`homerun`,`spotify`];for(let n=0;n<i.length;n++){let r=628+n*162;if(e>=824&&e<=970&&t>=r-12&&t<=r+122+40)return i[n]}return null}function Jd(e,t,n,r,i,a){let o=i*.23,s=n+i/2,c=r+i/2;switch(e.save(),e.shadowColor=`rgba(0, 0, 0, 0.24)`,e.shadowBlur=i*.14,e.shadowOffsetY=i*.05,Wd(e,n,r,i,i,o),e.fillStyle=`#000`,e.fill(),e.restore(),e.save(),Wd(e,n,r,i,i,o),e.clip(),t){case`mail`:{let t=e.createLinearGradient(n,r,n+i*.2,r+i);t.addColorStop(0,`#2678f4`),t.addColorStop(.52,`#168ff4`),t.addColorStop(1,`#12c3ef`),e.fillStyle=t,e.fillRect(n,r,i,i);let a=i*.7,o=i*.45,c=n+i*.15,l=r+i*.28;e.fillStyle=`#ffffff`,e.beginPath(),e.roundRect(c,l,a,o,i*.065),e.fill(),e.strokeStyle=`#1689f5`,e.lineWidth=Math.max(2.5,i*.022),e.lineJoin=`round`,e.beginPath(),e.moveTo(c+a*.035,l+o*.055),e.lineTo(s,l+o*.62),e.lineTo(c+a*.965,l+o*.055),e.stroke(),e.strokeStyle=`#1689f5`,e.lineWidth=Math.max(2,i*.019),e.beginPath(),e.moveTo(c+a*.035,l+o*.93),e.lineTo(c+a*.32,l+o*.52),e.moveTo(c+a*.965,l+o*.93),e.lineTo(c+a*.68,l+o*.52),e.stroke();break}case`notes`:{e.fillStyle=`#fbfbfc`,e.fillRect(n,r,i,i);let t=i*.28,a=e.createLinearGradient(n,r,n,r+t);a.addColorStop(0,`#ffd84d`),a.addColorStop(1,`#f4b908`),e.fillStyle=a,e.fillRect(n,r,i,t),e.strokeStyle=`#d1d5db`,e.lineWidth=Math.max(2,i*.016),e.setLineDash([i*.045,i*.032]),e.beginPath(),e.moveTo(n+i*.08,r+t+i*.06),e.lineTo(n+i*.92,r+t+i*.06),e.stroke(),e.setLineDash([]),e.strokeStyle=`#e2e5ea`,e.lineWidth=Math.max(2,i*.014);for(let a=1;a<=3;a++){let o=r+t+i*(.08+a*.165);e.beginPath(),e.moveTo(n+i*.08,o),e.lineTo(n+i*.92,o),e.stroke()}break}case`photos`:{e.fillStyle=`#ffffff`,e.fillRect(n,r,i,i);let t=[`#ff9f0a`,`#ffd60a`,`#8cd138`,`#30c47a`,`#32ade6`,`#5856d6`,`#af52de`,`#ff375f`];e.save(),e.translate(s,c),e.globalCompositeOperation=`multiply`;for(let n=0;n<8;n++){e.save(),e.rotate(n*Math.PI/4),e.fillStyle=t[n],e.globalAlpha=.86;let r=i*.21,a=i*.34;e.beginPath(),e.roundRect(-r/2,-i*.39,r,a,r/2),e.fill(),e.restore()}e.restore();break}case`linkedin`:{e.fillStyle=`#117bb8`,e.fillRect(n,r,i,i),e.fillStyle=`#fff`,e.fillRect(n+110.63/404.81*i,r+157.29/404.81*i,41.89/404.81*i,135.33/404.81*i);let t=new Path2D(`M131.37,139.57c13.68,0,24.77-11.19,24.77-24.98s-11.09-24.97-24.77-24.97-24.77,11.18-24.77,24.97,11.09,24.98,24.77,24.98Z M219.48,221.58c0-19.02,8.76-30.36,25.52-30.36,15.4,0,22.81,10.88,22.81,30.36v71.04h41.69v-85.69c0-36.25-20.55-53.78-49.24-53.78s-40.78,22.36-40.78,22.36v-18.23h-40.18v135.33h40.18v-71.04Z`);e.save(),e.translate(n,r),e.scale(i/404.81,i/404.81),e.fill(t),e.restore();break}case`spotify`:{e.fillStyle=`#1ed760`,e.fillRect(n,r,i,i);let t=new Path2D(`M175.75,73c-56.75,0-102.75,46-102.75,102.75s46.01,102.75,102.75,102.75,102.75-46,102.75-102.75-46-102.75-102.75-102.75ZM223.02,221.47c-2.06,3.08-5.65,4.11-8.74,2.05-24.15-14.9-54.46-17.98-90.42-9.76-3.6,1.03-6.68-1.54-7.71-4.62-1.03-3.6,1.54-6.68,4.62-7.71,39.05-8.73,72.95-5.14,99.67,11.3,3.6,1.54,4.11,5.65,2.57,8.73ZM235.35,193.22c-2.57,3.6-7.19,5.14-10.79,2.57-27.74-16.96-69.87-22.09-102.24-11.82-4.11,1.03-8.73-1.03-9.76-5.14-1.03-4.11,1.03-8.73,5.14-9.76,37.5-11.3,83.74-5.65,115.6,13.87,3.08,1.54,4.62,6.68,2.05,10.27ZM236.37,164.45c-32.88-19.52-87.85-21.58-119.19-11.82-5.14,1.54-10.28-1.54-11.82-6.16-1.54-5.14,1.54-10.28,6.17-11.82,36.48-10.79,96.59-8.73,134.61,13.87,4.62,2.57,6.16,8.73,3.6,13.36-2.57,3.6-8.73,5.14-13.36,2.57Z`);e.save(),e.translate(n,r),e.scale(i/351.5,i/351.5),e.fillStyle=`#fff`,e.fill(t),e.restore();break}case`x`:{e.fillStyle=`#121214`,e.fillRect(n,r,i,i);let t=new Path2D(`M1105.09,832.46l466.98-499.47h-177.34l-366.53,392.05-280.68-392.05h-485.02l491,685.85-491,525.17h177.34l390.57-417.76,299.07,417.76h485.02l-509.41-711.55ZM512.41,461.43h169.1l683.08,954.14h-169.1L512.41,461.43Z`);e.save(),e.translate(n,r),e.scale(i/1877,i/1877),e.fillStyle=`#fff`,e.fill(t),e.restore();break}case`github`:{let t=e.createLinearGradient(n,r,n,r+i);t.addColorStop(0,`#2d333b`),t.addColorStop(1,`#101419`),e.fillStyle=t,e.fillRect(n,r,i,i);let a=i*.62/24;e.save(),e.translate(s-12*a,c-12*a),e.scale(a,a),e.fillStyle=`#ffffff`;let o=new Path2D(`M12 1.5C6.2 1.5 1.5 6.2 1.5 12c0 4.64 3.01 8.58 7.18 9.97.52.1.72-.23.72-.5v-1.76c-2.92.63-3.54-1.41-3.54-1.41-.48-1.22-1.17-1.54-1.17-1.54-.95-.65.07-.64.07-.64 1.05.07 1.61 1.08 1.61 1.08.94 1.6 2.46 1.14 3.06.87.1-.68.37-1.14.67-1.4-2.33-.26-4.78-1.16-4.78-5.18 0-1.14.41-2.08 1.08-2.81-.11-.27-.47-1.33.1-2.77 0 0 .88-.28 2.89 1.07a10.04 10.04 0 0 1 5.26 0c2-1.35 2.88-1.07 2.88-1.07.57 1.44.21 2.5.1 2.77.67.73 1.08 1.67 1.08 2.81 0 4.03-2.46 4.91-4.8 5.17.38.33.71.97.71 1.95v2.89c0 .28.19.61.73.5A10.5 10.5 0 0 0 22.5 12C22.5 6.2 17.8 1.5 12 1.5Z`);e.fill(o),e.restore();break}case`whatsapp`:{let t=new Path2D(`M356.46,427H70.54c-38.8,0-70.54-31.74-70.54-70.54V70.54C0,31.74,31.74,0,70.54,0h285.91c38.8,0,70.54,31.74,70.54,70.54v285.91c0,38.8-31.74,70.54-70.54,70.54Z`),a=new Path2D(`M359.08,209.76c0,78.32-63.99,141.82-142.92,141.82-25.07,0-48.62-6.4-69.09-17.65l-79.14,25.15,25.8-76.09c-13.02-21.38-20.5-46.44-20.5-73.23,0-78.33,63.99-141.83,142.93-141.83,78.93,0,142.92,63.5,142.92,141.83h0ZM216.15,90.51c-66.28,0-120.17,53.48-120.17,119.24,0,26.08,8.5,50.25,22.89,69.91l-15.01,44.28,46.17-14.67c18.97,12.45,41.7,19.71,66.12,19.71,66.25,0,120.16-53.49,120.16-119.23,0-65.76-53.91-119.24-120.16-119.24h0ZM288.33,242.42c-.89-1.45-3.22-2.32-6.71-4.06-3.51-1.73-20.74-10.15-23.95-11.31-3.21-1.16-5.56-1.74-7.88,1.73-2.34,3.48-9.05,11.31-11.1,13.63-2.04,2.32-4.08,2.61-7.58.87-3.51-1.73-14.8-5.42-28.18-17.25-10.41-9.23-17.44-20.6-19.49-24.08-2.03-3.47-.2-5.35,1.53-7.09,1.58-1.56,3.51-4.06,5.26-6.08,1.76-2.04,2.34-3.49,3.51-5.81,1.17-2.32.59-4.34-.3-6.08-.87-1.73-7.88-18.84-10.8-25.81-2.9-6.95-5.83-6.69-7.88-6.69s-5.82.61-5.82.61c0,0-7.02.87-10.23,4.35-3.21,3.47-12.26,11.89-12.26,28.98s12.54,33.64,14.29,35.95c1.76,2.32,24.23,38.57,59.85,52.49,35.62,13.91,35.62,9.27,42.05,8.69,6.41-.57,20.72-8.4,23.65-16.52,2.92-8.12,2.92-15.09,2.05-16.53h0Z`);e.save(),e.translate(n,r),e.scale(i/427,i/427),e.fillStyle=e.createLinearGradient(0,0,0,427);let o=e.fillStyle;o.addColorStop(0,`#06853a`),o.addColorStop(1,`#4ac14b`),e.fill(t),e.fillStyle=`#ffffff`,e.fill(a),e.restore();break}case`sydhustle`:{let t=e.createLinearGradient(n,r,n+i,r+i);t.addColorStop(0,`#f0824f`),t.addColorStop(.55,`#c9522e`),t.addColorStop(1,`#7c2b18`),e.fillStyle=t,e.fillRect(n,r,i,i);let a=e.createRadialGradient(s,r+i*.22,4,s,r+i*.22,i*.68);a.addColorStop(0,`rgba(255, 224, 180, 0.35)`),a.addColorStop(1,`rgba(255, 224, 180, 0)`),e.fillStyle=a,e.fillRect(n,r,i,i),e.fillStyle=`rgba(255, 255, 255, 0.92)`,e.beginPath();let o=n+i*.74,l=r+i*.27,u=i*.085;e.moveTo(o,l-u),e.quadraticCurveTo(o,l,o+u,l),e.quadraticCurveTo(o,l,o,l+u),e.quadraticCurveTo(o,l,o-u,l),e.quadraticCurveTo(o,l,o,l-u),e.fill(),e.fillStyle=`#ffffff`,e.font=`700 ${Math.round(i*.42)}px ${Md}`,e.textAlign=`center`,e.textBaseline=`middle`,e.fillText(`sH`,s-i*.03,c+i*.07),e.textAlign=`left`,e.textBaseline=`alphabetic`;break}case`growli`:{let t=e.createLinearGradient(n,r,n+i*.5,r+i);t.addColorStop(0,`#62cf72`),t.addColorStop(.55,`#2b7c4a`),t.addColorStop(1,`#123d24`),e.fillStyle=t,e.fillRect(n,r,i,i),e.save(),e.strokeStyle=`#ffffff`,e.lineWidth=Math.max(4,i*.055),e.lineCap=`round`,e.beginPath(),e.moveTo(s,c+i*.28),e.lineTo(s,c-i*.02),e.stroke(),e.fillStyle=`#e7ffea`,e.beginPath(),e.moveTo(s,c+i*.02),e.bezierCurveTo(s+i*.05,c-i*.22,s+i*.28,c-i*.26,s+i*.28,c-i*.1),e.bezierCurveTo(s+i*.28,c+i*.06,s+i*.12,c+i*.08,s,c+i*.02),e.fill(),e.beginPath(),e.moveTo(s,c+i*.1),e.bezierCurveTo(s-i*.04,c-i*.12,s-i*.24,c-i*.14,s-i*.24,c-i*.01),e.bezierCurveTo(s-i*.24,c+i*.12,s-i*.1,c+i*.14,s,c+i*.1),e.fill(),e.restore();break}case`homerun`:{let t=e.createLinearGradient(n,r,n+i,r+i);t.addColorStop(0,`#ff805d`),t.addColorStop(1,`#c8323e`),e.fillStyle=t,e.fillRect(n,r,i,i),e.save(),e.translate(s,c+i*.02),e.fillStyle=`#fff`,e.beginPath(),e.moveTo(-i*.34,-i*.04),e.lineTo(0,-i*.34),e.lineTo(i*.34,-i*.04),e.lineTo(i*.26,i*.04),e.lineTo(i*.26,i*.28),e.lineTo(-i*.26,i*.28),e.lineTo(-i*.26,i*.04),e.closePath(),e.fill(),e.fillStyle=`#d9494a`,e.beginPath(),e.arc(0,i*.08,i*.055,0,Math.PI*2),e.fill(),e.restore();break}}e.restore(),Wd(e,n+.75,r+.75,i-1.5,i-1.5,o),e.strokeStyle=`rgba(255, 255, 255, 0.22)`,e.lineWidth=1.5,e.stroke(),a&&(e.save(),e.font=`500 22px ${Md}`,e.textAlign=`center`,e.shadowColor=`rgba(0, 0, 0, 0.45)`,e.shadowBlur=10,e.shadowOffsetY=2,e.fillStyle=`#ffffff`,e.fillText(a,s,r+i+32),e.restore())}function Yd(e,t=!1){let n=1024,r=1488,i=document.createElement(`canvas`);i.width=n,i.height=r;let a=i.getContext(`2d`);if(!a)return``;Ud(a,n,r,t);let o=Bd(e,`Africa/Lagos`);a.save(),a.fillStyle=`#ffffff`,a.font=`600 22px ${Md}`,a.textAlign=`center`,a.shadowColor=`rgba(0,0,0,0.32)`,a.shadowBlur=8,a.fillText(`${o.hour}:${o.minute}`,897,224),a.restore(),a.save(),a.strokeStyle=`rgba(255, 255, 255, 0.34)`,a.lineWidth=4,a.beginPath(),a.arc(897,286,28,0,Math.PI*2),a.stroke(),a.strokeStyle=`rgba(255, 255, 255, 0.95)`,a.lineWidth=4,a.lineCap=`round`,a.setLineDash([7,7]),a.beginPath(),a.arc(897,286,28,-Math.PI*.72,Math.PI*.65),a.stroke(),a.setLineDash([]),a.strokeStyle=`#ffffff`,a.lineWidth=2.6;for(let e of[14,9])a.beginPath(),a.arc(897,293,e,Math.PI*1.24,Math.PI*1.76),a.stroke();a.fillStyle=`#ffffff`,a.beginPath(),a.arc(897,295,2.5,0,Math.PI*2),a.fill(),a.restore(),Gd(a,60,126,348,e,t),Kd(a,436,126,348,e,t),a.save(),a.font=`500 21px ${Md}`,a.textAlign=`center`,a.fillStyle=`#ffffff`,a.shadowColor=`rgba(0, 0, 0, 0.4)`,a.shadowBlur=10,a.fillText(`Yours`,234,506),a.fillText(`Mine`,610,506),a.restore();let s=[{id:`whatsapp`,label:`WhatsApp`},{id:`linkedin`,label:`LinkedIn`},{id:`github`,label:`GitHub`},{id:`x`,label:`X`},{id:`notes`,label:`Notes`},{id:`mail`,label:`Mail`}],c=[606,906];s.forEach((e,t)=>{let n=t%3,r=Math.floor(t/3),i=60+n*273,o=c[r];Jd(a,e.id,i,o,178,e.label)});let l=[`sydhustle`,`homerun`,`spotify`],u=52+122*l.length+40*(l.length-1);a.save(),a.shadowColor=`rgba(0, 0, 0, 0.22)`,a.shadowBlur=24,a.shadowOffsetY=8,Wd(a,818,602,158,u,52),a.fillStyle=t?`rgba(28, 30, 36, 0.56)`:`rgba(255, 255, 255, 0.30)`,a.fill(),a.restore(),Wd(a,818.75,602.75,156.5,u-1.5,52),a.strokeStyle=t?`rgba(255, 255, 255, 0.16)`:`rgba(255, 255, 255, 0.42)`,a.lineWidth=1.5,a.stroke(),l.forEach((e,t)=>{let n=628+t*162;Jd(a,e,836,n,122)});let d=1316;return a.save(),a.fillStyle=`#ffffff`,a.beginPath(),a.arc(408,d,7,0,Math.PI*2),a.fill(),a.fillStyle=`rgba(255, 255, 255, 0.45)`,a.beginPath(),a.arc(436,d,7,0,Math.PI*2),a.fill(),a.restore(),a.save(),a.fillStyle=t?`rgba(30, 32, 38, 0.62)`:`rgba(255, 255, 255, 0.30)`,a.beginPath(),a.arc(897,d,42,0,Math.PI*2),a.fill(),a.strokeStyle=t?`rgba(255, 255, 255, 0.18)`:`rgba(255, 255, 255, 0.44)`,a.lineWidth=1.6,a.stroke(),a.strokeStyle=`#ffffff`,a.lineWidth=4,a.lineCap=`round`,a.beginPath(),a.arc(894,1313,13,0,Math.PI*2),a.stroke(),a.beginPath(),a.moveTo(904,1323),a.lineTo(913,1332),a.stroke(),a.restore(),i.toDataURL(`image/png`)}function Xd(e){let t=Math.max(0,Math.min(1,e));return{angle:(1-Math.min(1,t/.96))*Math.PI,coverFocusEdge:1.25-Math.min(1,t/.45)*1.1,innerDefocus:(1-t)**.65}}var Zd=(0,V.createContext)(void 0);function Qd(){let e=(0,V.useContext)(Zd);if(!e)throw Error(`Foldable phone parts must be inside FoldablePhone.`);return e}function $d({value:e,defaultValue:t=0,onValueChange:n,duration:r=2,children:i,className:a=``,...o}){let s=Ua(e??t),c=Ua(0),l=Ya(),u=(0,V.useRef)(e??t),d=(0,V.useRef)(0),f=(0,V.useRef)(e??t),p=(0,V.useRef)(void 0),m=(0,V.useRef)(void 0);(0,V.useEffect)(()=>{e===void 0||Math.abs(e-f.current)<1e-6||(p.current?.stop(),u.current=Math.max(0,Math.min(1,e)),s.set(u.current))},[e,s]),(0,V.useEffect)(()=>{l&&(p.current?.stop(),m.current?.stop(),s.set(u.current),c.set(d.current))},[l,s,c]),(0,V.useEffect)(()=>()=>{p.current?.stop(),m.current?.stop()},[]),Ha(s,`change`,e=>{f.current=e,n?.(e)});function h(e){p.current?.stop(),u.current=Math.max(0,Math.min(1,e)),s.set(u.current)}function g(e,t=!1){let n=Math.max(0,Math.min(1,e));if(p.current?.stop(),u.current=n,t||l){s.set(n);return}let i=Math.abs(n-s.get());if(i<.001){s.set(n);return}p.current=bo(s,n,{duration:r*Math.max(.25,i),ease:`linear`})}function _(e=!1){g((p.current?.state===`running`?u.current:s.get())>=.5?0:1,e)}function v(e){m.current?.stop(),d.current=Math.max(0,Math.min(1,e)),c.set(d.current)}function y(e,t=!1){let n=Math.max(0,Math.min(1,e));if(m.current?.stop(),d.current=n,t||l){c.set(n);return}let r=Math.abs(n-c.get());if(r<.001){c.set(n);return}m.current=bo(c,n,{duration:.72*Math.max(.35,r),ease:[.22,1,.36,1]})}function b(e=!1){y((m.current?.state===`running`?d.current:c.get())>=.5?0:1,e)}return(0,H.jsx)(Zd.Provider,{value:{progress:s,orientation:c,setValue:h,toggle:_,goTo:g,setOrientation:v,goOrientation:y,toggleOrientation:b},children:(0,H.jsx)(`div`,{...o,className:`duo-root ${a}`,children:i})})}function ef({children:e,className:t=``,...n}){return(0,H.jsx)(`div`,{...n,className:`duo-background ${t}`,"aria-hidden":`true`,children:e})}function tf({sectionId:e,targetId:t,label:n,tone:r=`auto`,hideWhenVisible:i}){let[a,o]=(0,V.useState)(e===`top`),[s,c]=(0,V.useState)(!1);(0,V.useEffect)(()=>{let t=document.getElementById(e);if(!t||typeof IntersectionObserver>`u`){o(!0);return}let n=new IntersectionObserver(e=>{o(e[0]?.isIntersecting??!1)},{threshold:.35});return n.observe(t),()=>n.disconnect()},[e]),(0,V.useEffect)(()=>{if(!i||typeof IntersectionObserver>`u`){c(!1);return}let e=document.querySelector(i);if(!e)return;let t=new IntersectionObserver(e=>{c(e[0]?.isIntersecting??!1)},{threshold:.15});return t.observe(e),()=>t.disconnect()},[i]);let l=a&&!s;return(0,H.jsx)(`div`,{className:`scroll-cue-wrap${l?` is-visible`:``}${r===`light`?` is-light`:``}`,children:(0,H.jsx)(`a`,{className:`hero-scroll-cue`,href:`#${t}`,"aria-label":n,tabIndex:l?0:-1,onClick:e=>{e.preventDefault(),document.getElementById(t)?.scrollIntoView({behavior:`smooth`,block:`start`})},children:(0,H.jsx)(`svg`,{viewBox:`0 0 24 24`,"aria-hidden":`true`,children:(0,H.jsx)(`path`,{d:`M6.5 9.5 12 15l5.5-5.5`})})})})}var nf={zapiack:{artwork:`/work/zapiack.jpg`,gradient:`radial-gradient(circle at 30% 25%, #3d6bff 0%, #1c2463 48%, #0e102b 100%)`,scrim:`rgba(14, 18, 52, 0.72)`,badge:`Backend`,accent:`#6fa0ff`,icon:`signal`},growli:{artwork:`/work/growli.jpg`,gradient:`radial-gradient(circle at 65% 22%, #68b86b 0%, #1e4d32 50%, #0e2418 100%)`,scrim:`rgba(12, 34, 21, 0.72)`,badge:`Mobile`,accent:`#7cd986`,icon:`leaf`},mamba:{artwork:`/work/mamba.jpg`,gradient:`radial-gradient(circle at 35% 20%, #f05a8e 0%, #4e1c5c 52%, #190b24 100%)`,scrim:`rgba(32, 12, 46, 0.74)`,badge:`Full-Stack`,accent:`#ff85b1`,icon:`chart`},sydhustle:{artwork:`/work/sydhustle.jpg`,gradient:`radial-gradient(circle at 50% 22%, #cf6544 0%, #4f462d 52%, #1f1b13 100%)`,scrim:`rgba(36, 29, 20, 0.74)`,badge:`Live App`,accent:`#f2a17b`,icon:`spark`},homerun:{artwork:`/work/homerun.jpg`,gradient:`radial-gradient(circle at 45% 20%, #3ba3cc 0%, #244f69 48%, #10212b 100%)`,scrim:`rgba(14, 30, 40, 0.72)`,badge:`Mobile UI`,accent:`#7ed5f5`,icon:`compass`},kolomoni:{artwork:`/work/kolomoni.jpg`,gradient:`radial-gradient(circle at 42% 24%, #d99b2e 0%, #5c3a18 52%, #1f130a 100%)`,scrim:`rgba(33, 21, 10, 0.74)`,badge:`POS · QA`,accent:`#f7c566`,icon:`shield`},eposnow:{artwork:`/work/eposnow.jpg`,gradient:`radial-gradient(circle at 55% 22%, #3fb5a8 0%, #174d61 52%, #0b202b 100%)`,scrim:`rgba(10, 31, 41, 0.72)`,badge:`Remote QA`,accent:`#7be3d7`,icon:`check`},soundwave:{artwork:`/work/soundwave.jpg`,gradient:`radial-gradient(circle at 40% 22%, #ff5a79 0%, #591c4b 52%, #190a1f 100%)`,scrim:`rgba(28, 11, 34, 0.74)`,badge:`Streaming UI`,accent:`#ff8da3`,icon:`spark`},"events-guide":{artwork:`/work/events-guide.jpg`,gradient:`radial-gradient(circle at 60% 22%, #f59e0b 0%, #6b3410 52%, #1f1108 100%)`,scrim:`rgba(34, 18, 8, 0.74)`,badge:`Discovery`,accent:`#fbbf24`,icon:`compass`},"video-converter":{artwork:`/work/video-converter.jpg`,gradient:`radial-gradient(circle at 50% 20%, #38bdf8 0%, #1e1b4b 56%, #06070b 100%)`,scrim:`rgba(13, 5, 28, 0.74)`,badge:`WASM · Local`,accent:`#a78bfa`,icon:`cube`},"youtube-downloader":{artwork:`/work/youtube-downloader.jpg`,gradient:`radial-gradient(circle at 50% 20%, #fb7185 0%, #3f1224 56%, #07070b 100%)`,scrim:`rgba(15, 7, 14, 0.74)`,badge:`Python · VPS`,accent:`#fb7185`,icon:`spark`},"gooey-text":{artwork:`/work/gooey-text.jpg`,gradient:`radial-gradient(circle at 50% 24%, #8b5cf6 0%, #2e1d5c 52%, #110b24 100%)`,scrim:`rgba(18, 12, 38, 0.74)`,badge:`Creative Web`,accent:`#c4b5fd`,icon:`cube`},campingplan:{artwork:`/work/campingplan.jpg`,gradient:`radial-gradient(circle at 45% 20%, #34d399 0%, #14533c 52%, #092118 100%)`,scrim:`rgba(10, 34, 24, 0.74)`,badge:`Trip Planner`,accent:`#6ee7b7`,icon:`leaf`},stakewell:{artwork:`/work/stakewell.jpg`,gradient:`radial-gradient(circle at 38% 22%, #38bdf8 0%, #1d3a6b 52%, #0c172b 100%)`,scrim:`rgba(12, 23, 44, 0.74)`,badge:`Web3 · DeFi`,accent:`#7dd3fc`,icon:`chart`},"dash-3d":{artwork:`/work/dash-3d.jpg`,gradient:`radial-gradient(circle at 50% 24%, #f97316 0%, #6d2875 48%, #1a1033 100%)`,scrim:`rgba(18, 12, 34, 0.74)`,badge:`3D · Racing`,accent:`#fb923c`,icon:`spark`},"dice-simulator":{artwork:`/work/dice-simulator.jpg`,gradient:`radial-gradient(circle at 46% 24%, #10b981 0%, #065f46 50%, #042f2e 100%)`,scrim:`rgba(4, 47, 46, 0.74)`,badge:`3D · Physics`,accent:`#34d399`,icon:`cube`},careerflow:{artwork:`/work/careerflow.jpg`,gradient:`radial-gradient(circle at 44% 22%, #6366f1 0%, #3730a3 52%, #1e1b4b 100%)`,scrim:`rgba(24, 22, 62, 0.74)`,badge:`Next.js · AI`,accent:`#a5b4fc`,icon:`layers`},classbridge:{artwork:`/work/oakridge-portal.jpg`,gradient:`radial-gradient(circle at 42% 20%, #3b82f6 0%, #1e3a8a 52%, #0b1633 100%)`,scrim:`rgba(12, 24, 54, 0.74)`,badge:`EdTech · AI`,accent:`#93c5fd`,icon:`layers`},"mobile-dashboard":{artwork:`/work/mobile-dashboard.jpg`,gradient:`radial-gradient(circle at 55% 22%, #2dd4bf 0%, #134e4a 52%, #07201e 100%)`,scrim:`rgba(8, 34, 32, 0.74)`,badge:`Mobile UI`,accent:`#5eead4`,icon:`layers`},"web-dashboard":{artwork:`/assets/mamba-app-elON1has.png`,gradient:`radial-gradient(circle at 42% 24%, #60a5fa 0%, #1e3a8a 52%, #0b1636 100%)`,scrim:`rgba(12, 24, 56, 0.74)`,badge:`Admin UI`,accent:`#93c5fd`,icon:`chart`},"invoice-generator":{artwork:`/work/invoice-generator.jpg`,gradient:`radial-gradient(circle at 40% 22%, #6366f1 0%, #312e81 52%, #0f172a 100%)`,scrim:`rgba(15, 23, 42, 0.74)`,badge:`Python · PDF`,accent:`#a5b4fc`,icon:`layers`},"qr-studio":{artwork:`/work/qr-studio.jpg`,gradient:`radial-gradient(circle at 45% 24%, #10b981 0%, #1e293b 52%, #0f172a 100%)`,scrim:`rgba(15, 23, 42, 0.74)`,badge:`Python · SVG`,accent:`#6ee7b7`,icon:`cube`},pulsequeue:{artwork:`/work/pulsequeue.jpg`,gradient:`radial-gradient(circle at 50% 22%, #a78bfa 0%, #3b1f6e 52%, #140b29 100%)`,scrim:`rgba(22, 12, 44, 0.74)`,badge:`AI · Webhooks`,accent:`#c4b5fd`,icon:`signal`}},rf={"dice-simulator":`/work/landscape/dice-simulator.jpg`,classbridge:`/work/landscape/classbridge.jpg`,soundwave:`/work/landscape/soundwave.jpg`,stakewell:`/work/landscape/stakewell.jpg`,campingplan:`/work/landscape/campingplan.jpg`,"web-dashboard":`/work/landscape/web-dashboard.jpg`,"video-converter":`/work/landscape/video-converter.jpg`,"youtube-downloader":`/work/landscape/youtube-downloader.jpg`};function af(e){return nf[e]?.artwork||`/work/${e}.jpg`}var of=new Set([`web-dashboard`,`soundwave`,`stakewell`,`video-converter`]);function sf(e){return of.has(e)}function cf(e){return rf[e]??af(e)}var lf={artwork:``,gradient:`radial-gradient(circle at 50% 25%, #5b5d66 0%, #26272c 55%, #121316 100%)`,scrim:`rgba(18, 19, 22, 0.74)`,badge:`Project`,accent:`#d9dce6`,icon:`spark`};function uf(e){let t=e.toLowerCase();return t.includes(`javascript`)?{label:`JS`,bg:`#f5dc52`,color:`#1a1600`}:t.includes(`typescript`)?{label:`TS`,bg:`#3178c6`,color:`#fff`}:t.includes(`react native`)?{label:`RN`,bg:`#1c2a3a`,color:`#61dafb`}:t.includes(`flutter`)?{label:`Fl`,bg:`#0c2c4a`,color:`#47c5fb`}:t.includes(`react`)?{label:`Re`,bg:`#1d323e`,color:`#61dafb`}:t.includes(`next`)?{label:`Nx`,bg:`#111`,color:`#fff`}:t.includes(`node`)?{label:`Nd`,bg:`#2f6d37`,color:`#dff5e1`}:t.includes(`express`)?{label:`Ex`,bg:`#2b2b2b`,color:`#fff`}:t.includes(`python`)?{label:`Py`,bg:`#326692`,color:`#ffdf6b`}:t.includes(`expo`)?{label:`Xp`,bg:`#1c1d24`,color:`#fff`}:t.includes(`three`)?{label:`3D`,bg:`#1b1b1d`,color:`#f3f3f3`}:t.includes(`webgl`)?{label:`GL`,bg:`#6a1b2a`,color:`#ffd9e0`}:t.includes(`motion`)?{label:`Mo`,bg:`#ffe34a`,color:`#1b1700`}:t.includes(`vite`)?{label:`Vt`,bg:`#5a3ec8`,color:`#ffe57f`}:t.includes(`html`)?{label:`H5`,bg:`#e34f26`,color:`#fff`}:t.includes(`css`)?{label:`C3`,bg:`#264de4`,color:`#fff`}:t.includes(`openai`)?{label:`AI`,bg:`#1b1e23`,color:`#9ef0d0`}:t.includes(`webhook`)?{label:`WH`,bg:`#3f2e6b`,color:`#e2d4ff`}:t.includes(`api`)?{label:`API`,bg:`#203b54`,color:`#b5dcff`}:t.includes(`github`)?{label:`GH`,bg:`#161b22`,color:`#f0f6fc`}:t.includes(`git`)?{label:`Gt`,bg:`#c94a30`,color:`#fff`}:t.includes(`pos`)?{label:`POS`,bg:`#4a3216`,color:`#ffd68c`}:t.includes(`regression`)?{label:`RG`,bg:`#1d444d`,color:`#aef0ff`}:t.includes(`bug`)?{label:`QA`,bg:`#4a2030`,color:`#ffc2d6`}:t.includes(`functional`)?{label:`FT`,bg:`#1b4738`,color:`#b8f5dc`}:{label:e.slice(0,2).toUpperCase(),bg:`rgba(255,255,255,0.22)`,color:`#fff`}}function df({kind:e}){switch(e){case`signal`:return(0,H.jsxs)(`svg`,{viewBox:`0 0 16 16`,"aria-hidden":`true`,children:[(0,H.jsx)(`path`,{d:`M2.5 11.5c1.8-2.8 4-4.2 5.5-4.2s3.7 1.4 5.5 4.2M5 12.8c.9-1.4 1.9-2.1 3-2.1s2.1.7 3 2.1`}),(0,H.jsx)(`circle`,{cx:`8`,cy:`4.4`,r:`1.6`,fill:`currentColor`,stroke:`none`})]});case`leaf`:return(0,H.jsx)(`svg`,{viewBox:`0 0 16 16`,"aria-hidden":`true`,children:(0,H.jsx)(`path`,{d:`M13 3C7.2 3 3 6.2 3 12c5.8 0 10-3.2 10-9ZM3.2 12.5 8.8 7`})});case`chart`:return(0,H.jsx)(`svg`,{viewBox:`0 0 16 16`,"aria-hidden":`true`,children:(0,H.jsx)(`path`,{d:`M2.5 12.5h11M4.5 10V7.5M8 10V4.5M11.5 10V6`})});case`layers`:return(0,H.jsx)(`svg`,{viewBox:`0 0 16 16`,"aria-hidden":`true`,children:(0,H.jsx)(`path`,{d:`m8 2.5 5.5 3L8 8.5l-5.5-3 5.5-3ZM2.5 8.5 8 11.5l5.5-3M2.5 11.2 8 14.2l5.5-3`})});case`compass`:return(0,H.jsxs)(`svg`,{viewBox:`0 0 16 16`,"aria-hidden":`true`,children:[(0,H.jsx)(`circle`,{cx:`8`,cy:`8`,r:`5.5`}),(0,H.jsx)(`path`,{d:`m10.5 5.5-1.6 3.4-3.4 1.6 1.6-3.4 3.4-1.6Z`})]});case`cube`:return(0,H.jsx)(`svg`,{viewBox:`0 0 16 16`,"aria-hidden":`true`,children:(0,H.jsx)(`path`,{d:`m8 2 5 2.9v6.2L8 14l-5-2.9V4.9L8 2Zm0 6L3 5m5 3 5-3M8 8v6`})});case`shield`:return(0,H.jsxs)(`svg`,{viewBox:`0 0 16 16`,"aria-hidden":`true`,children:[(0,H.jsx)(`path`,{d:`M8 2 13 4v4c0 3.2-2.2 5.2-5 6-2.8-.8-5-2.8-5-6V4l5-2Z`}),(0,H.jsx)(`path`,{d:`m6 8 1.4 1.4L10.3 6.5`})]});case`check`:return(0,H.jsxs)(`svg`,{viewBox:`0 0 16 16`,"aria-hidden":`true`,children:[(0,H.jsx)(`circle`,{cx:`8`,cy:`8`,r:`5.5`}),(0,H.jsx)(`path`,{d:`m5.7 8.1 1.6 1.6 3.2-3.3`})]});default:return(0,H.jsx)(`svg`,{viewBox:`0 0 16 16`,"aria-hidden":`true`,children:(0,H.jsx)(`path`,{d:`M8 2.2 9.4 6.6 13.8 8 9.4 9.4 8 13.8 6.6 9.4 2.2 8l4.4-1.4L8 2.2Z`,fill:`currentColor`,stroke:`none`})})}}function ff(e){return nf[e.id]??lf}function pf(e,t,n){let r=n/2;return((e-t+r)%n+n)%n-r}function mf(e){return 1-(1-e)**5}function hf({projects:e,selectedSkill:t,onClearFilter:n}){let r=e.length,i=r>=3,a=(0,V.useMemo)(()=>{let t=[];if(!i)return t;let n=Math.max(1,Math.ceil(7/r));for(let r=0;r<n;r++)e.forEach((e,n)=>{t.push({project:e,slotKey:`${e.id}-${r}`,baseIndex:n})});return t},[i,r,e]),o=(0,V.useMemo)(()=>{if(!i)return Math.max(0,(r-1)/2);let t=e.findIndex(e=>e.id===`sydhustle`);return t>=0?t:0},[i,r,e]),[s,c]=(0,V.useState)(()=>r?o%r:0),[l,u]=(0,V.useState)(!1),[d,f]=(0,V.useState)(null),[p,m]=(0,V.useState)({}),h=(0,V.useRef)(null),g=(0,V.useRef)([]),_=(0,V.useRef)(360),v=(0,V.useRef)(o),y=(0,V.useRef)(r?o%r:0),b=(0,V.useRef)(i?a.length:r),x=(0,V.useRef)(!0),S=(0,V.useRef)(!1),C=(0,V.useRef)(null),w=(0,V.useRef)(!1);w.current=d!==null;let T=(0,V.useRef)(!1),E=(0,V.useRef)(0),D=(0,V.useRef)(null),O=(0,V.useRef)(0),k=(0,V.useRef)(null),A=(0,V.useRef)(null),j=(0,V.useCallback)(()=>{let e=g.current,t=_.current,n=v.current,o=i?a.length:r;if(!o)return;for(let r=0;r<o;r++){let a=e[r];if(!a)continue;let s=i?pf(r,n,o):r-n,c=Math.abs(s);if(i&&c>3.6){a.style.opacity=`0`,a.style.pointerEvents=`none`,a.style.visibility=`hidden`;continue}let l=s*t,u=c**1.35*20,d=Math.max(.84,1-Math.min(c,2.5)*.045),f=Math.max(-14,Math.min(14,s*5.2)),p=c<=1.35?1:Math.max(.16,1-(c-1.35)*.34);a.style.visibility=`visible`,a.style.pointerEvents=c<2.6?`auto`:`none`,a.style.opacity=p.toFixed(3),a.style.zIndex=String(Math.round(100-c*10)),a.style.transform=`translate3d(${l.toFixed(1)}px, ${u.toFixed(1)}px, 0) rotate(${f.toFixed(2)}deg) scale(${d.toFixed(4)})`}let s=Math.round(n),l=i?(s%r+r)%r:Math.max(0,Math.min(r-1,s));l!==y.current&&(y.current=l,c(l))},[i,r,a.length]),M=(0,V.useCallback)((e,t=900)=>{let n=i?e:Math.max(0,Math.min(r-1,e));if(T.current||t<=0){k.current=null,v.current=n,j();return}k.current={from:v.current,to:n,start:performance.now(),duration:t}},[i,r,j]),N=(0,V.useCallback)(e=>{if(r<=1)return;let t=k.current?k.current.to:Math.round(v.current);E.current=0,M(t+e,850),O.current=performance.now()+1400},[M,r]),P=(0,V.useCallback)(e=>{if(r<=1)return;if(E.current=0,!i){M(e,750),O.current=performance.now()+1400;return}let t=v.current,n=e-(t%r+r)%r;n>r/2&&(n-=r),n<-r/2&&(n+=r),M(Math.round(t+n),850),O.current=performance.now()+1400},[M,i,r]);(0,V.useLayoutEffect)(()=>{let e=i?a.length:r;b.current=e,g.current.length=e,k.current=null,A.current=null,E.current=0,v.current=o;let t=r?Math.round(o)%r:0;y.current=t,c(t),O.current=performance.now()+450,j();let n=window.requestAnimationFrame(j);return()=>window.cancelAnimationFrame(n)},[i,r,o,e,a.length,j]),(0,V.useLayoutEffect)(()=>{let e=h.current;if(!e)return;let t=()=>{let e=g.current.find(Boolean)?.offsetWidth||Math.min(330,Math.max(238,window.innerHeight*.54*.61)),t=window.innerWidth<640?22:34;_.current=e+t,j()};t();let n=new ResizeObserver(t);return n.observe(e),()=>n.disconnect()},[r,j]),(0,V.useEffect)(()=>{let e=C.current;if(window.matchMedia(`(prefers-reduced-motion: reduce)`).matches&&u(!0),!e||typeof IntersectionObserver>`u`){u(!0);return}let t=new IntersectionObserver(e=>{let t=e[0]?.isIntersecting??!1;x.current=t,t&&(u(!0),O.current=Math.min(O.current,performance.now()+300))},{threshold:.16});return t.observe(e),()=>t.disconnect()},[]),(0,V.useEffect)(()=>{T.current=window.matchMedia(`(prefers-reduced-motion: reduce)`).matches;let e=0,t=n=>{let r=D.current===null?0:Math.min(.05,Math.max(0,(n-D.current)/1e3));D.current=n;let a=k.current;if(a){let e=Math.min(1,(n-a.start)/a.duration),t=mf(e);if(v.current=a.from+(a.to-a.from)*t,e>=1){let e=b.current;i&&e>0?v.current=(a.to%e+e)%e:v.current=a.to,k.current=null}j()}else if(i&&!A.current&&!T.current){let e=x.current&&!w.current&&n>=O.current,t=e?.145:0,i=e?2.4:4.2;if(E.current+=(t-E.current)*Math.min(1,r*i),Math.abs(E.current)>4e-4){let e=b.current,t=v.current+E.current*r;e>0&&(t=(t%e+e)%e),v.current=t,j()}else e||(E.current=0)}e=window.requestAnimationFrame(t)};return e=window.requestAnimationFrame(t),()=>{window.cancelAnimationFrame(e),D.current=null}},[i,j]),(0,V.useEffect)(()=>{if(!d)return;let t=t=>{if(t.key===`Escape`&&f(null),t.key===`ArrowRight`&&r>1){let t=(e.findIndex(e=>e.id===d.id)+1)%r;f(e[t]),P(t)}if(t.key===`ArrowLeft`&&r>1){let t=(e.findIndex(e=>e.id===d.id)-1+r)%r;f(e[t]),P(t)}};return window.addEventListener(`keydown`,t),()=>window.removeEventListener(`keydown`,t)},[r,P,d,e]);let F=e[s]??e[0],ee=F?ff(F):lf,te=(0,V.useMemo)(()=>i?a:e.map((e,t)=>({project:e,slotKey:e.id,baseIndex:t})),[i,e,a]),I=(0,V.useCallback)(e=>{m(t=>t[e]?t:{...t,[e]:!0})},[]);return(0,H.jsxs)(`section`,{ref:C,className:`invites-section`,id:`work`,"aria-label":`Selected work`,onKeyDown:e=>{d||(e.key===`ArrowRight`&&(e.preventDefault(),N(1)),e.key===`ArrowLeft`&&(e.preventDefault(),N(-1)))},children:[(0,H.jsxs)(`div`,{className:`invites-backdrop`,"aria-hidden":`true`,children:[(0,H.jsx)(Zr,{mode:`wait`,children:F&&(0,H.jsx)(So.div,{className:`invites-backdrop-layer`,initial:{opacity:.45},animate:{opacity:1},exit:{opacity:.45},transition:{duration:.35,ease:[.22,1,.36,1]},style:{background:ee.gradient},children:ee.artwork&&p[F.id]&&(0,H.jsx)(`img`,{src:ee.artwork,alt:``,className:`invites-backdrop-img`})},F.id)}),(0,H.jsx)(`div`,{className:`invites-backdrop-vignette`})]}),(0,H.jsxs)(So.div,{className:`invites-topbar`,initial:{opacity:0,y:-22},animate:l?{opacity:1,y:0}:{opacity:0,y:-22},transition:{duration:.65,ease:[.22,1,.36,1]},children:[(0,H.jsx)(`h2`,{className:`invites-eyebrow`,children:t?`${t} work`:`Selected work`}),(0,H.jsx)(`span`,{className:`invites-counter`,children:r?`${String(s+1).padStart(2,`0`)} / ${String(r).padStart(2,`0`)}`:`00`}),t&&(0,H.jsxs)(`button`,{className:`invites-filter-pill`,type:`button`,onClick:n,children:[`Show all projects `,(0,H.jsx)(`span`,{children:`×`})]})]}),r===0?(0,H.jsxs)(`div`,{className:`invites-empty`,children:[(0,H.jsx)(`h2`,{children:`No matching projects yet`}),(0,H.jsx)(`p`,{children:`This skill is in David’s toolkit, though no named CV project is tagged with it yet.`}),(0,H.jsx)(`button`,{className:`invites-cta`,type:`button`,onClick:n,children:`Show all projects`})]}):(0,H.jsxs)(H.Fragment,{children:[(0,H.jsx)(`div`,{ref:h,className:`invites-stage`,role:`region`,"aria-roledescription":`carousel`,"aria-label":`Project showcase carousel`,onPointerDown:e=>{e.button!==0||r<=1||(k.current=null,A.current={pointerId:e.pointerId,startX:e.clientX,startOffset:v.current,lastX:e.clientX,lastTime:performance.now(),velocity:0,moved:!1})},onPointerMove:e=>{let t=A.current;if(!t||t.pointerId!==e.pointerId)return;let n=e.clientX-t.startX;if(!t.moved&&Math.abs(n)<6)return;if(!t.moved){t.moved=!0;try{e.currentTarget.setPointerCapture(e.pointerId)}catch{}}let a=Math.max(180,_.current),o=performance.now(),s=Math.max(8,o-t.lastTime),c=-(e.clientX-t.lastX)/a/(s/1e3);t.velocity=t.velocity*.6+c*.4,t.lastX=e.clientX,t.lastTime=o;let l=t.startOffset-n/a;v.current=i?l:Math.max(-.35,Math.min(r-.65,l)),j()},onPointerUp:e=>{let t=A.current;if(t&&t.pointerId===e.pointerId){S.current=t.moved,A.current=null;try{e.currentTarget.hasPointerCapture(e.pointerId)&&e.currentTarget.releasePointerCapture(e.pointerId)}catch{}if(t.moved){let e=Math.max(-1.4,Math.min(1.4,t.velocity*.22));E.current=0,M(Math.round(v.current+e),720),O.current=performance.now()+1600}}},onPointerCancel:()=>{A.current&&(S.current=A.current.moved,A.current=null,E.current=0,M(Math.round(v.current),620),O.current=performance.now()+1200)},onWheel:e=>{r<=1||Math.abs(e.deltaX)<=Math.abs(e.deltaY)||Math.abs(e.deltaX)<16||(e.preventDefault(),!k.current&&N(e.deltaX>0?1:-1))},children:te.map(({project:e,slotKey:t,baseIndex:n},r)=>{let c=ff(e),u=e.stack.slice(0,6),d=n===s,m=Math.abs(i?pf(r,o,a.length):r-o),h=Math.min(.26,m*.075);return(0,H.jsx)(`button`,{ref:e=>{g.current[r]=e},type:`button`,id:r===n?e.id:void 0,className:`invites-card${d?` is-active`:``}`,"aria-label":`${e.title}: ${e.subtitle}`,"aria-current":d?`true`:void 0,onClick:t=>{if(S.current){S.current=!1;return}let n=i?pf(r,v.current,a.length):r-v.current;Math.abs(n)<.35&&t.detail!==0||t.detail===0&&d?f(e):(E.current=0,M(i?Math.round(v.current+n):r,820),O.current=performance.now()+1600)},children:(0,H.jsxs)(So.div,{className:`invites-card-inner`,initial:{y:-96,opacity:0},animate:l?{y:0,opacity:1}:{y:-96,opacity:0},transition:{duration:.9,delay:l?h:0,ease:[.22,1,.36,1]},children:[(0,H.jsx)(`div`,{className:`invites-card-media`,style:{background:c.gradient},children:c.artwork&&(0,H.jsx)(`img`,{src:c.artwork,alt:``,loading:`eager`,decoding:`async`,onLoad:()=>I(e.id),className:p[e.id]?`is-loaded`:``})}),(0,H.jsxs)(`span`,{className:`invites-card-pill`,children:[(0,H.jsx)(`span`,{className:`invites-card-pill-icon`,style:{color:c.accent},children:(0,H.jsx)(df,{kind:c.icon})}),c.badge]}),(0,H.jsx)(`div`,{className:`invites-card-blur`,"aria-hidden":`true`}),(0,H.jsx)(`div`,{className:`invites-card-scrim`,style:{background:`linear-gradient(to top, ${c.scrim} 0%, ${c.scrim.replace(/[\d.]+\)$/,`0.35)`)} 48%, transparent 100%)`},"aria-hidden":`true`}),(0,H.jsxs)(`div`,{className:`invites-card-content`,children:[(0,H.jsx)(`div`,{className:`invites-avatar-cluster`,"aria-hidden":`true`,children:u.map((e,t)=>{let n=uf(e);return(0,H.jsx)(`span`,{className:`invites-avatar invites-avatar-${t}`,style:{background:n.bg,color:n.color},title:e,children:n.label},e)})}),(0,H.jsx)(`h3`,{className:`invites-card-title`,children:e.title}),(0,H.jsx)(`p`,{className:`invites-card-meta`,children:e.type}),(0,H.jsx)(`p`,{className:`invites-card-sub`,children:e.subtitle.split(`·`)[0].trim()})]})]})},t)})}),(0,H.jsxs)(`div`,{className:`invites-footer`,children:[(0,H.jsx)(Zr,{mode:`wait`,children:(0,H.jsxs)(So.div,{className:`invites-copy`,initial:{opacity:0,y:12,filter:`blur(6px)`},animate:{opacity:1,y:0,filter:`blur(0px)`},exit:{opacity:0,y:-10,filter:`blur(6px)`},transition:{duration:.62,ease:[.22,1,.36,1]},children:[(0,H.jsx)(`h2`,{className:`invites-headline`,children:F?.title}),(0,H.jsx)(`p`,{className:`invites-description`,children:F?.description})]},F?.id)}),(0,H.jsx)(`div`,{className:`invites-actions`,children:(0,H.jsx)(`button`,{className:`invites-cta`,type:`button`,onClick:()=>F&&f(F),children:`View Project`})}),r>1&&(0,H.jsxs)(`div`,{className:`invites-nav`,"aria-label":`Carousel pagination`,children:[(0,H.jsx)(`button`,{type:`button`,className:`invites-arrow`,"aria-label":`Previous project`,onClick:()=>N(-1),children:(0,H.jsx)(`svg`,{viewBox:`0 0 16 16`,"aria-hidden":`true`,children:(0,H.jsx)(`path`,{d:`M10 3.5 5.5 8 10 12.5`})})}),(0,H.jsx)(`div`,{className:`invites-dots`,role:`tablist`,"aria-label":`Choose a project`,children:e.map((e,t)=>(0,H.jsx)(`button`,{type:`button`,role:`tab`,"aria-selected":t===s,"aria-label":`Show ${e.title}`,className:`invites-dot${t===s?` is-active`:``}`,onClick:()=>P(t)},e.id))}),(0,H.jsx)(`button`,{type:`button`,className:`invites-arrow`,"aria-label":`Next project`,onClick:()=>N(1),children:(0,H.jsx)(`svg`,{viewBox:`0 0 16 16`,"aria-hidden":`true`,children:(0,H.jsx)(`path`,{d:`M6 3.5 10.5 8 6 12.5`})})})]})]})]}),(0,H.jsx)(`div`,{className:`invites-scroll-cue`,children:(0,H.jsx)(tf,{sectionId:`work`,targetId:`contact`,label:`Scroll down to contact`,tone:`light`,hideWhenVisible:`#contact`})}),(0,H.jsx)(Zr,{children:d&&(()=>{let t=ff(d),n=e.findIndex(e=>e.id===d.id);return(0,H.jsx)(So.div,{className:`invites-modal-backdrop`,initial:{opacity:0},animate:{opacity:1},exit:{opacity:0},transition:{duration:.28},onClick:()=>f(null),children:(0,H.jsxs)(So.article,{className:`invites-modal`,role:`dialog`,"aria-modal":`true`,"aria-labelledby":`invites-modal-title`,initial:{opacity:0,y:28,scale:.94},animate:{opacity:1,y:0,scale:1},exit:{opacity:0,y:18,scale:.96},transition:{duration:.62,ease:[.22,1,.36,1]},onClick:e=>e.stopPropagation(),children:[(0,H.jsxs)(`div`,{className:`invites-modal-hero`,style:{background:t.gradient},children:[t.artwork&&p[d.id]&&(0,H.jsx)(`img`,{src:t.artwork,alt:``}),(0,H.jsx)(`div`,{className:`invites-modal-hero-scrim`}),(0,H.jsx)(`button`,{type:`button`,className:`invites-modal-close`,"aria-label":`Close project details`,onClick:()=>f(null),children:`×`}),(0,H.jsxs)(`span`,{className:`invites-card-pill`,children:[(0,H.jsx)(`span`,{className:`invites-card-pill-icon`,style:{color:t.accent},children:(0,H.jsx)(df,{kind:t.icon})}),t.badge]}),(0,H.jsxs)(`div`,{className:`invites-modal-hero-copy`,children:[(0,H.jsx)(`p`,{children:d.subtitle}),(0,H.jsx)(`h3`,{id:`invites-modal-title`,children:d.title})]})]}),(0,H.jsxs)(`div`,{className:`invites-modal-body`,children:[(0,H.jsx)(`p`,{className:`invites-modal-description`,children:d.description}),(0,H.jsx)(`ul`,{className:`invites-modal-tags`,"aria-label":`Technologies used`,children:d.stack.map(e=>(0,H.jsx)(`li`,{children:e},e))}),d.url&&(0,H.jsxs)(`a`,{className:`invites-modal-link`,href:d.url,target:`_blank`,rel:`noreferrer`,children:[d.url.replace(/^https?:\/\//,``),` ↗`]}),r>1&&(0,H.jsxs)(`div`,{className:`invites-modal-footer`,children:[(0,H.jsx)(`button`,{type:`button`,onClick:()=>{let t=e[(n-1+r)%r];f(t),P((n-1+r)%r)},children:`← Previous`}),(0,H.jsxs)(`span`,{children:[String(n+1).padStart(2,`0`),` / `,String(r).padStart(2,`0`)]}),(0,H.jsx)(`button`,{type:`button`,onClick:()=>{let t=e[(n+1)%r];f(t),P((n+1)%r)},children:`Next →`})]})]})]})})})()})]})}function gf({tool:e}){let t=e.toLowerCase();return t===`javascript`?(0,H.jsxs)(`svg`,{viewBox:`0 0 24 24`,"aria-hidden":`true`,children:[(0,H.jsx)(`rect`,{width:`24`,height:`24`,fill:`#F7DF1E`}),(0,H.jsx)(`path`,{d:`M10.4 16.9c0 1.45-.85 2.15-2.1 2.15-.95 0-1.58-.48-1.92-1.15l1.36-.82c.2.35.42.62.82.62.42 0 .68-.18.68-.86V11.6h1.16v5.3Zm2.2-.02c.35.62.9 1.04 1.85 1.04.76 0 1.24-.38 1.24-.9 0-.62-.5-.84-1.34-1.2l-.46-.2c-1.32-.56-2.2-1.26-2.2-2.74 0-1.36 1.04-2.4 2.66-2.4 1.15 0 1.98.4 2.58 1.44l-1.4.9c-.3-.55-.64-.77-1.18-.77-.54 0-.88.34-.88.77 0 .54.34.76 1.14 1.1l.46.2c1.56.66 2.44 1.34 2.44 2.86 0 1.64-1.28 2.54-3 2.54-1.68 0-2.76-.8-3.28-1.84l1.42-.8Z`,fill:`#1A1600`})]}):t===`typescript`?(0,H.jsxs)(`svg`,{viewBox:`0 0 24 24`,"aria-hidden":`true`,children:[(0,H.jsx)(`rect`,{width:`24`,height:`24`,fill:`#3178C6`}),(0,H.jsx)(`path`,{d:`M10.9 12.6H8.6v6.2H6.9v-6.2H4.6v-1.4h6.3v1.4Zm1.5 4.45c.46.32 1.14.62 1.92.62.82 0 1.28-.32 1.28-.8 0-.46-.34-.72-1.32-1.08-1.32-.48-2.06-1.14-2.06-2.3 0-1.32 1.08-2.28 2.82-2.28.88 0 1.54.2 2.02.46l-.48 1.38c-.36-.2-.9-.4-1.56-.4-.76 0-1.16.34-1.16.72 0 .48.4.7 1.42 1.08 1.36.5 1.96 1.18 1.96 2.34 0 1.32-.98 2.36-3.02 2.36-.96 0-1.86-.26-2.34-.56l.52-1.54Z`,fill:`#fff`})]}):t===`react`||t===`react native`?(0,H.jsxs)(`svg`,{viewBox:`0 0 24 24`,"aria-hidden":`true`,children:[(0,H.jsx)(`rect`,{width:`24`,height:`24`,fill:`#182026`}),(0,H.jsx)(`circle`,{cx:`12`,cy:`12`,r:`1.7`,fill:`#61DAFB`}),(0,H.jsxs)(`g`,{fill:`none`,stroke:`#61DAFB`,strokeWidth:`1.2`,children:[(0,H.jsx)(`ellipse`,{cx:`12`,cy:`12`,rx:`7.6`,ry:`3`}),(0,H.jsx)(`ellipse`,{cx:`12`,cy:`12`,rx:`7.6`,ry:`3`,transform:`rotate(60 12 12)`}),(0,H.jsx)(`ellipse`,{cx:`12`,cy:`12`,rx:`7.6`,ry:`3`,transform:`rotate(120 12 12)`})]})]}):t===`next.js`?(0,H.jsxs)(`svg`,{viewBox:`0 0 24 24`,"aria-hidden":`true`,children:[(0,H.jsx)(`rect`,{width:`24`,height:`24`,fill:`#111113`}),(0,H.jsx)(`circle`,{cx:`12`,cy:`12`,r:`8.5`,fill:`none`,stroke:`rgba(255,255,255,0.2)`,strokeWidth:`1`}),(0,H.jsx)(`path`,{d:`M8.8 16.2V7.8l7.8 9.8`,stroke:`#fff`,strokeWidth:`1.7`,strokeLinecap:`round`,strokeLinejoin:`round`,fill:`none`}),(0,H.jsx)(`path`,{d:`M15.2 7.8v5.2`,stroke:`#fff`,strokeWidth:`1.7`,strokeLinecap:`round`})]}):t===`vite`?(0,H.jsxs)(`svg`,{viewBox:`0 0 24 24`,"aria-hidden":`true`,children:[(0,H.jsx)(`rect`,{width:`24`,height:`24`,fill:`#231D3A`}),(0,H.jsx)(`path`,{d:`M18.6 6.2 12.3 18.4c-.16.3-.58.3-.74 0L5.4 6.2c-.2-.36.12-.78.52-.7l6.08 1.24 6.08-1.24c.4-.08.72.34.52.7Z`,fill:`#646CFF`}),(0,H.jsx)(`path`,{d:`M14.7 5.2 10.4 6.1l-.5 5.4 2.1-.5-.6 3.5 3.6-5.2-2.1.4 1.8-4.5Z`,fill:`#FFCE2D`})]}):t===`html`?(0,H.jsxs)(`svg`,{viewBox:`0 0 24 24`,"aria-hidden":`true`,children:[(0,H.jsx)(`rect`,{width:`24`,height:`24`,fill:`#FFF4F0`}),(0,H.jsx)(`path`,{d:`M5 3.6h14l-1.3 14.5L12 20l-5.7-1.9L5 3.6Z`,fill:`#E34F26`}),(0,H.jsx)(`path`,{d:`M12 4.9v13.8l4.6-1.5 1.1-12.3H12Z`,fill:`#EF652A`}),(0,H.jsx)(`path`,{d:`M8 7.5h8l-.2 1.9H10l.2 1.8h5.4l-.5 4.6-3.1.9-3.1-.9-.2-2.2h1.8l.1.9 1.4.4 1.4-.4.2-1.7H8.4L8 7.5Z`,fill:`#fff`})]}):t===`css`?(0,H.jsxs)(`svg`,{viewBox:`0 0 24 24`,"aria-hidden":`true`,children:[(0,H.jsx)(`rect`,{width:`24`,height:`24`,fill:`#EFF7FF`}),(0,H.jsx)(`path`,{d:`M5 3.6h14l-1.3 14.5L12 20l-5.7-1.9L5 3.6Z`,fill:`#1572B6`}),(0,H.jsx)(`path`,{d:`M12 4.9v13.8l4.6-1.5 1.1-12.3H12Z`,fill:`#33A9DC`}),(0,H.jsx)(`path`,{d:`M8.1 7.5h7.8l-.2 1.9h-5.5l.2 1.7h5.1l-.4 4.6-3.1.9-3.1-.9-.2-2h1.8l.1.8 1.4.4 1.4-.4.2-1.7H8.6l-.5-5.3Z`,fill:`#fff`})]}):t===`node.js`?(0,H.jsxs)(`svg`,{viewBox:`0 0 24 24`,"aria-hidden":`true`,children:[(0,H.jsx)(`rect`,{width:`24`,height:`24`,fill:`#1A2E1C`}),(0,H.jsx)(`path`,{d:`M12 4.2 18.6 8v8L12 19.8 5.4 16V8L12 4.2Z`,fill:`#3C873A`}),(0,H.jsx)(`path`,{d:`M9.6 15V9l4.8 6V9`,fill:`none`,stroke:`#fff`,strokeWidth:`1.6`,strokeLinecap:`round`,strokeLinejoin:`round`})]}):t===`express`?(0,H.jsxs)(`svg`,{viewBox:`0 0 24 24`,"aria-hidden":`true`,children:[(0,H.jsx)(`rect`,{width:`24`,height:`24`,fill:`#232325`}),(0,H.jsx)(`text`,{x:`12`,y:`15.2`,textAnchor:`middle`,fill:`#fff`,fontSize:`10`,fontWeight:`600`,fontFamily:`-apple-system, sans-serif`,children:`ex`})]}):t===`python`?(0,H.jsxs)(`svg`,{viewBox:`0 0 24 24`,"aria-hidden":`true`,children:[(0,H.jsx)(`rect`,{width:`24`,height:`24`,fill:`#F4F7FB`}),(0,H.jsx)(`path`,{d:`M11.9 4.2c-2.8 0-2.6 1.2-2.6 1.2v1.3h2.7v.4H8.2S6.2 6.85 6.2 9.7c0 2.85 1.8 2.75 1.8 2.75h1.1v-1.32s-.05-1.8 1.78-1.8h3.06s1.72.03 1.72-1.66V5.78s.26-1.58-3.76-1.58Zm-1.58.9a.56.56 0 1 1 0 1.12.56.56 0 0 1 0-1.12Z`,fill:`#3776AB`}),(0,H.jsx)(`path`,{d:`M12.1 19.8c2.8 0 2.6-1.2 2.6-1.2v-1.3h-2.7v-.4h3.8s2 .22 2-2.63c0-2.85-1.8-2.75-1.8-2.75h-1.1v1.32s.05 1.8-1.78 1.8h-3.06s-1.72-.03-1.72 1.66v1.89s-.26 1.61 3.76 1.61Zm1.58-.9a.56.56 0 1 1 0-1.12.56.56 0 0 1 0 1.12Z`,fill:`#FFD43B`})]}):t===`rest apis`?(0,H.jsxs)(`svg`,{viewBox:`0 0 24 24`,"aria-hidden":`true`,children:[(0,H.jsx)(`rect`,{width:`24`,height:`24`,fill:`#1D4ED8`}),(0,H.jsx)(`path`,{d:`M8.5 7.5c-1.1 0-1.5.7-1.5 1.7v1.4c0 .7-.4 1.2-1 1.4.6.2 1 .7 1 1.4v1.4c0 1 .4 1.7 1.5 1.7M15.5 7.5c1.1 0 1.5.7 1.5 1.7v1.4c0 .7.4 1.2 1 1.4-.6.2-1 .7-1 1.4v1.4c0 1-.4 1.7-1.5 1.7`,fill:`none`,stroke:`#fff`,strokeWidth:`1.6`,strokeLinecap:`round`})]}):t===`api integration`?(0,H.jsxs)(`svg`,{viewBox:`0 0 24 24`,"aria-hidden":`true`,children:[(0,H.jsx)(`rect`,{width:`24`,height:`24`,fill:`#0F766E`}),(0,H.jsx)(`path`,{d:`M9.5 14.5 14.5 9.5M8.2 11.2 6.8 12.6a2.6 2.6 0 0 0 3.7 3.7l1.4-1.4M15.8 12.8l1.4-1.4a2.6 2.6 0 0 0-3.7-3.7l-1.4 1.4`,fill:`none`,stroke:`#fff`,strokeWidth:`1.7`,strokeLinecap:`round`})]}):t===`webhooks`?(0,H.jsxs)(`svg`,{viewBox:`0 0 24 24`,"aria-hidden":`true`,children:[(0,H.jsx)(`rect`,{width:`24`,height:`24`,fill:`#6D28D9`}),(0,H.jsx)(`circle`,{cx:`12`,cy:`7.5`,r:`2.1`,fill:`#fff`}),(0,H.jsx)(`circle`,{cx:`7.6`,cy:`15.4`,r:`2.1`,fill:`#fff`}),(0,H.jsx)(`circle`,{cx:`16.4`,cy:`15.4`,r:`2.1`,fill:`#fff`}),(0,H.jsx)(`path`,{d:`M12 7.5 7.6 15.4h8.8L12 7.5Z`,fill:`none`,stroke:`#fff`,strokeWidth:`1.4`,strokeLinejoin:`round`})]}):t===`expo`?(0,H.jsxs)(`svg`,{viewBox:`0 0 24 24`,"aria-hidden":`true`,children:[(0,H.jsx)(`rect`,{width:`24`,height:`24`,fill:`#111116`}),(0,H.jsx)(`path`,{d:`M6.8 16.5 11.2 8c.36-.68 1.24-.68 1.6 0l4.4 8.5`,fill:`none`,stroke:`#fff`,strokeWidth:`2.1`,strokeLinecap:`round`,strokeLinejoin:`round`})]}):t===`flutter`?(0,H.jsxs)(`svg`,{viewBox:`0 0 24 24`,"aria-hidden":`true`,children:[(0,H.jsx)(`rect`,{width:`24`,height:`24`,fill:`#ffffff`}),(0,H.jsx)(`path`,{d:`M13.6 3.5 5.2 11.9l2.6 2.6L18.8 3.5h-5.2Z`,fill:`#47C5FB`}),(0,H.jsx)(`path`,{d:`m13.6 11.4-4.5 4.5 2.6 2.6 2-2 5.1-5.1h-5.2Z`,fill:`#47C5FB`}),(0,H.jsx)(`path`,{d:`m11.7 18.5 1.9 1.9h5.2l-4.5-4.5-2.6 2.6Z`,fill:`#00569E`}),(0,H.jsx)(`path`,{d:`m9.1 15.9 2.6-2.6 2.6 2.6-2.6 2.6-2.6-2.6Z`,fill:`#00B5F8`})]}):t===`three.js`?(0,H.jsxs)(`svg`,{viewBox:`0 0 24 24`,"aria-hidden":`true`,children:[(0,H.jsx)(`rect`,{width:`24`,height:`24`,fill:`#ffffff`}),(0,H.jsxs)(`g`,{fill:`none`,stroke:`#111113`,strokeWidth:`1.15`,strokeLinejoin:`round`,strokeLinecap:`round`,children:[(0,H.jsx)(`path`,{d:`M4.6 4.8 19.6 8.8 8.6 19.8Z`}),(0,H.jsx)(`path`,{d:`M8.35 5.8 11.35 17.05M12.1 6.8 14.1 14.3M15.85 7.8 16.85 11.55`}),(0,H.jsx)(`path`,{d:`M5.6 8.55 16.85 11.55M6.6 12.3 14.1 14.3M7.6 16.05 11.35 17.05`}),(0,H.jsx)(`path`,{d:`M5.6 8.55 8.35 5.8M6.6 12.3 12.1 6.8M7.6 16.05 15.85 7.8`})]})]}):t===`motion`?(0,H.jsxs)(`svg`,{viewBox:`0 0 24 24`,"aria-hidden":`true`,children:[(0,H.jsx)(`rect`,{width:`24`,height:`24`,fill:`#FFF312`}),(0,H.jsx)(`path`,{d:`M5.5 16.5 9.2 7.5l2.8 5.2 2.8-5.2 3.7 9`,fill:`none`,stroke:`#111`,strokeWidth:`2`,strokeLinecap:`round`,strokeLinejoin:`round`})]}):t===`webgl`?(0,H.jsxs)(`svg`,{viewBox:`0 0 24 24`,"aria-hidden":`true`,children:[(0,H.jsx)(`rect`,{width:`24`,height:`24`,fill:`#ffffff`}),(0,H.jsx)(`path`,{d:`M15.6 7.4C13.6 5.9 10.6 5.7 8 6.8 4.4 8.3 2.7 11.7 4 14.6c1.2 2.7 4.7 3.8 8.3 2.7 1.3-.4 2.4-1 3.3-1.8-1.1.6-2.4.9-3.7.8-2.9-.2-5.1-2.1-5-4.4.1-2.2 2.4-4 5.3-4.1 1.2 0 2.4.2 3.4.6Z`,fill:`#990000`}),(0,H.jsx)(`text`,{x:`14.2`,y:`13.8`,textAnchor:`middle`,fill:`#990000`,fontSize:`5.4`,fontWeight:`750`,letterSpacing:`-0.03em`,fontFamily:`-apple-system, sans-serif`,children:`WebGL`})]}):t===`git`?(0,H.jsxs)(`svg`,{viewBox:`0 0 24 24`,"aria-hidden":`true`,children:[(0,H.jsx)(`rect`,{width:`24`,height:`24`,fill:`#FFF4F1`}),(0,H.jsx)(`rect`,{x:`5`,y:`5`,width:`14`,height:`14`,rx:`2.8`,transform:`rotate(45 12 12)`,fill:`#F05032`}),(0,H.jsx)(`circle`,{cx:`10.4`,cy:`9.6`,r:`1.25`,fill:`#fff`}),(0,H.jsx)(`circle`,{cx:`10.4`,cy:`14.4`,r:`1.25`,fill:`#fff`}),(0,H.jsx)(`circle`,{cx:`14.4`,cy:`12`,r:`1.25`,fill:`#fff`}),(0,H.jsx)(`path`,{d:`M10.4 9.6v4.8M10.4 9.6l4 2.4`,stroke:`#fff`,strokeWidth:`1.3`})]}):t===`github`?(0,H.jsxs)(`svg`,{viewBox:`0 0 24 24`,"aria-hidden":`true`,children:[(0,H.jsx)(`rect`,{width:`24`,height:`24`,fill:`#161B22`}),(0,H.jsx)(`path`,{d:`M12 5.4a6.6 6.6 0 0 0-2.1 12.86c.33.06.45-.14.45-.32v-1.15c-1.83.4-2.22-.88-2.22-.88-.3-.76-.73-.96-.73-.96-.6-.41.05-.4.05-.4.66.05 1.01.68 1.01.68.59 1 1.54.72 1.92.55.06-.43.23-.72.42-.88-1.46-.17-3-.73-3-3.25 0-.72.26-1.3.68-1.76-.07-.17-.3-.84.06-1.75 0 0 .56-.18 1.82.68a6.3 6.3 0 0 1 3.3 0c1.26-.86 1.82-.68 1.82-.68.36.91.13 1.58.06 1.75.42.46.68 1.04.68 1.76 0 2.53-1.54 3.08-3.01 3.24.24.2.45.6.45 1.22v1.8c0 .18.12.39.46.32A6.6 6.6 0 0 0 12 5.4Z`,fill:`#fff`})]}):t===`claude code`?(0,H.jsxs)(`svg`,{viewBox:`0 0 24 24`,"aria-hidden":`true`,children:[(0,H.jsx)(`rect`,{width:`24`,height:`24`,fill:`#D97757`}),(0,H.jsx)(`path`,{d:`M12 5.5v13M5.5 12h13M7.4 7.4l9.2 9.2M16.6 7.4l-9.2 9.2`,stroke:`#fff`,strokeWidth:`1.9`,strokeLinecap:`round`})]}):t===`openai moderation api`?(0,H.jsxs)(`svg`,{viewBox:`0 0 24 24`,"aria-hidden":`true`,children:[(0,H.jsx)(`rect`,{width:`24`,height:`24`,fill:`#ffffff`}),(0,H.jsx)(`path`,{d:`M22.282 9.821a5.985 5.985 0 0 0-.516-4.91 6.046 6.046 0 0 0-6.51-2.9A6.065 6.065 0 0 0 4.981 4.18a5.985 5.985 0 0 0-3.998 2.9 6.046 6.046 0 0 0 .743 7.097 5.98 5.98 0 0 0 .51 4.911 6.051 6.051 0 0 0 6.515 2.9A5.985 5.985 0 0 0 13.26 24a6.056 6.056 0 0 0 5.772-4.206 5.99 5.99 0 0 0 3.997-2.9 6.056 6.056 0 0 0-.747-7.073zM13.26 22.43a4.476 4.476 0 0 1-2.876-1.04l.141-.081 4.779-2.758a.795.795 0 0 0 .392-.681v-6.737l2.02 1.168a.071.071 0 0 1 .038.052v5.583a4.504 4.504 0 0 1-4.494 4.494zM3.6 18.304a4.47 4.47 0 0 1-.535-3.014l.142.085 4.783 2.759a.771.771 0 0 0 .78 0l5.843-3.369v2.332a.08.08 0 0 1-.033.062L9.74 19.95a4.5 4.5 0 0 1-6.14-1.646zM2.34 7.896a4.485 4.485 0 0 1 2.366-1.973V11.6a.766.766 0 0 0 .388.676l5.815 3.355-2.02 1.168a.076.076 0 0 1-.071 0l-4.83-2.786A4.504 4.504 0 0 1 2.34 7.872zm16.597 3.855l-5.833-3.387L15.119 7.2a.076.076 0 0 1 .071 0l4.83 2.791a4.494 4.494 0 0 1-.676 8.105v-5.678a.79.79 0 0 0-.407-.667zm2.01-3.023l-.141-.085-4.774-2.782a.776.776 0 0 0-.785 0L9.409 9.23V6.897a.066.066 0 0 1 .028-.061l4.83-2.787a4.5 4.5 0 0 1 6.68 4.66zm-12.64 4.135l-2.02-1.164a.08.08 0 0 1-.038-.057V6.075a4.5 4.5 0 0 1 7.375-3.453l-.142.08L8.704 5.46a.795.795 0 0 0-.393.681zm1.097-2.365l2.602-1.5 2.607 1.5v2.999l-2.597 1.5-2.607-1.5Z`,fill:`#111113`,transform:`translate(2.4 2.4) scale(0.8)`})]}):t===`ai agent workflows`?(0,H.jsxs)(`svg`,{viewBox:`0 0 24 24`,"aria-hidden":`true`,children:[(0,H.jsx)(`rect`,{width:`24`,height:`24`,fill:`#4338CA`}),(0,H.jsx)(`circle`,{cx:`7.5`,cy:`8.5`,r:`2`,fill:`#fff`}),(0,H.jsx)(`circle`,{cx:`16.5`,cy:`8.5`,r:`2`,fill:`#fff`}),(0,H.jsx)(`circle`,{cx:`12`,cy:`16`,r:`2.2`,fill:`#A5B4FC`}),(0,H.jsx)(`path`,{d:`M9.4 9.6 12 14l2.6-4.4M9.5 8.5h5`,stroke:`#fff`,strokeWidth:`1.4`,strokeLinecap:`round`})]}):t===`fastapi`?(0,H.jsxs)(`svg`,{viewBox:`0 0 256 256`,"aria-hidden":`true`,children:[(0,H.jsx)(`rect`,{width:`256`,height:`256`,fill:`#ffffff`}),(0,H.jsx)(`path`,{transform:`translate(24 24) scale(0.8125)`,fill:`#009688`,d:`M128 0C57.33 0 0 57.33 0 128s57.33 128 128 128s128-57.33 128-128S198.67 0 128 0m-6.67 230.605v-80.288H76.699l64.128-124.922v80.288h42.966z`})]}):t===`flask`?(0,H.jsxs)(`svg`,{viewBox:`0 0 24 24`,"aria-hidden":`true`,children:[(0,H.jsx)(`rect`,{width:`24`,height:`24`,fill:`#ffffff`}),(0,H.jsx)(`path`,{transform:`translate(2.4 2.4) scale(0.8)`,fill:`#111113`,d:`M10.773 2.878c-.013 1.434.322 4.624.445 5.734l-8.558 3.83c-.56-.959-.98-2.304-1.237-3.38l-.06.027c-.205.09-.406.053-.494-.088l-.011-.018l-.82-1.506c-.058-.105-.05-.252.024-.392a.78.78 0 0 1 .358-.331l9.824-4.207c.146-.064.299-.063.4.004c.106.062.127.128.13.327Zm.68 7c.523 1.97.675 2.412.832 2.818l-7.263 3.7a19.4 19.4 0 0 1-1.81-2.83zm12.432 8.786h.003c.283.402-.047.657-.153.698l-.947.37c.037.125.035.319-.217.414l-.736.287c-.229.09-.398-.059-.42-.2l-.025-.125c-4.427 1.784-7.94 1.685-10.696.647c-1.981-.745-3.576-1.983-4.846-3.379l6.948-3.54c.721 1.431 1.586 2.454 2.509 3.178c2.086 1.638 4.415 1.712 5.793 1.563l-.047-.233c-.015-.077.007-.135.086-.165l.734-.288a.3.3 0 0 1 .342.086l.748-.288a.31.31 0 0 1 .341.086z`})]}):t===`django`?(0,H.jsxs)(`svg`,{viewBox:`0 0 24 24`,"aria-hidden":`true`,children:[(0,H.jsx)(`rect`,{width:`24`,height:`24`,fill:`#092E20`}),(0,H.jsx)(`path`,{transform:`translate(2.9 2.6) scale(0.76)`,fill:`#ffffff`,d:`M11.146 0h3.924v18.165c-2.013.382-3.491.535-5.096.535-4.791 0-7.288-2.166-7.288-6.32 0-4.001 2.65-6.6 6.753-6.6.637 0 1.121.051 1.707.204V0zm0 9.143a3.894 3.894 0 0 0-1.325-.204c-1.988 0-3.134 1.223-3.134 3.364 0 2.09 1.096 3.236 3.109 3.236.433 0 .79-.025 1.35-.102V9.142zM21.314 6.06v9.097c0 3.134-.229 4.638-.917 5.937-.637 1.249-1.478 2.039-3.211 2.905l-3.644-1.733c1.733-.815 2.574-1.529 3.109-2.625.561-1.121.739-2.421.739-5.835V6.059h3.924zM17.39.021h3.924v4.026H17.39V.021z`})]}):t===`php`?(0,H.jsxs)(`svg`,{viewBox:`0 0 24 24`,"aria-hidden":`true`,children:[(0,H.jsx)(`rect`,{width:`24`,height:`24`,fill:`#4F5B93`}),(0,H.jsx)(`ellipse`,{cx:`12`,cy:`12`,rx:`9`,ry:`5.5`,fill:`#777BB4`,stroke:`#fff`,strokeWidth:`1`}),(0,H.jsx)(`text`,{x:`12`,y:`14.2`,textAnchor:`middle`,fill:`#fff`,fontSize:`7`,fontWeight:`750`,fontStyle:`italic`,letterSpacing:`-0.02em`,fontFamily:`-apple-system, sans-serif`,children:`php`})]}):t===`functional testing`?(0,H.jsxs)(`svg`,{viewBox:`0 0 24 24`,"aria-hidden":`true`,children:[(0,H.jsx)(`rect`,{width:`24`,height:`24`,fill:`#16A34A`}),(0,H.jsx)(`path`,{d:`m7.2 12.2 3.1 3.1 6.5-6.6`,fill:`none`,stroke:`#fff`,strokeWidth:`2.1`,strokeLinecap:`round`,strokeLinejoin:`round`})]}):t===`regression testing`?(0,H.jsxs)(`svg`,{viewBox:`0 0 24 24`,"aria-hidden":`true`,children:[(0,H.jsx)(`rect`,{width:`24`,height:`24`,fill:`#0891B2`}),(0,H.jsx)(`path`,{d:`M16.5 9.5A5.2 5.2 0 0 0 7.4 9M7.5 14.5a5.2 5.2 0 0 0 9.1.5`,fill:`none`,stroke:`#fff`,strokeWidth:`1.8`,strokeLinecap:`round`}),(0,H.jsx)(`path`,{d:`M16.8 6.8v2.9h-2.9M7.2 17.2v-2.9h2.9`,fill:`none`,stroke:`#fff`,strokeWidth:`1.8`,strokeLinecap:`round`,strokeLinejoin:`round`})]}):t===`pos testing`?(0,H.jsxs)(`svg`,{viewBox:`0 0 24 24`,"aria-hidden":`true`,children:[(0,H.jsx)(`rect`,{width:`24`,height:`24`,fill:`#D97706`}),(0,H.jsx)(`rect`,{x:`6.5`,y:`7.5`,width:`11`,height:`9`,rx:`2`,fill:`none`,stroke:`#fff`,strokeWidth:`1.7`}),(0,H.jsx)(`path`,{d:`M6.8 11h10.4`,stroke:`#fff`,strokeWidth:`1.7`})]}):(0,H.jsxs)(`svg`,{viewBox:`0 0 24 24`,"aria-hidden":`true`,children:[(0,H.jsx)(`rect`,{width:`24`,height:`24`,fill:`#E11D48`}),(0,H.jsx)(`rect`,{x:`8.5`,y:`8`,width:`7`,height:`9`,rx:`3.5`,fill:`#fff`}),(0,H.jsx)(`path`,{d:`M6.5 10.5h2M15.5 10.5h2M6.5 14.5h2M15.5 14.5h2M9.5 6.5l1.2 1.5M14.5 6.5l-1.2 1.5`,stroke:`#fff`,strokeWidth:`1.4`,strokeLinecap:`round`})]})}var _f=[`Web App / SaaS`,`Mobile App (iOS / Android)`,`AI / Automation`,`3D / Interactive Web`,`Other`];function vf({open:e,onClose:t}){let[n,r]=(0,V.useState)(``),[i,a]=(0,V.useState)(``),[o,s]=(0,V.useState)(_f[0]),[c,l]=(0,V.useState)(``),[u,d]=(0,V.useState)(!1),[f,p]=(0,V.useState)(!1),[m,h]=(0,V.useState)(``),[g,_]=(0,V.useState)(null);return(0,V.useEffect)(()=>{if(!e)return;let n=e=>{e.key===`Escape`&&t()};return window.addEventListener(`keydown`,n),()=>window.removeEventListener(`keydown`,n)},[e,t]),(0,H.jsx)(Zr,{children:e&&(0,H.jsx)(So.div,{className:`inquiry-backdrop`,initial:{opacity:0},animate:{opacity:1},exit:{opacity:0},onClick:t,children:(0,H.jsxs)(So.div,{className:`inquiry-modal`,role:`dialog`,"aria-modal":`true`,"aria-labelledby":`inquiry-title`,initial:{opacity:0,y:18,scale:.97},animate:{opacity:1,y:0,scale:1},exit:{opacity:0,y:12,scale:.97},transition:{duration:.24,ease:[.22,1,.36,1]},onClick:e=>e.stopPropagation(),children:[(0,H.jsxs)(`div`,{className:`inquiry-head`,children:[(0,H.jsxs)(`div`,{children:[(0,H.jsxs)(`p`,{className:`inquiry-eyebrow`,children:[`Direct to `,(0,H.jsx)(`span`,{className:`inquiry-email-highlight`,children:`HELLO@IDAVID.DEV`})]}),(0,H.jsx)(`h3`,{id:`inquiry-title`,children:`Let’s build your project`})]}),(0,H.jsx)(`button`,{type:`button`,className:`inquiry-close`,onClick:t,"aria-label":`Close modal`,children:`×`})]}),f?(0,H.jsxs)(`div`,{className:`inquiry-success`,children:[(0,H.jsx)(`div`,{className:`inquiry-success-icon`,"aria-hidden":`true`,children:`✓`}),(0,H.jsx)(`h4`,{children:`Inquiry sent`}),(0,H.jsx)(`p`,{children:`Thanks for reaching out, your message has been delivered to hello@idavid.dev. I’ll reply soon.`}),(0,H.jsx)(`button`,{type:`button`,className:`built-btn built-btn-primary`,onClick:()=>{p(!1),t()},children:`Done`})]}):(0,H.jsxs)(`form`,{className:`inquiry-form`,onSubmit:async e=>{if(e.preventDefault(),n.trim()&&i.trim()&&c.trim()){d(!0),h(``),_(null);try{let e=await fetch(`/api/contact`,{method:`POST`,headers:{"Content-Type":`application/json`},body:JSON.stringify({name:n.trim(),email:i.trim(),projectType:o,message:c.trim()})}),t=await e.json().catch(()=>({}));if(!e.ok)throw t.fallbackMailto&&_(t.fallbackMailto),Error(t.error||`Could not send inquiry.`);p(!0),r(``),a(``),l(``)}catch(e){h(e instanceof Error?e.message:`Something went wrong.`)}finally{d(!1)}}},children:[(0,H.jsxs)(`div`,{className:`inquiry-row`,children:[(0,H.jsxs)(`label`,{className:`inquiry-field`,children:[(0,H.jsx)(`span`,{children:`Your Name`}),(0,H.jsx)(`input`,{type:`text`,required:!0,value:n,onChange:e=>r(e.target.value),placeholder:`Alex Morgan`})]}),(0,H.jsxs)(`label`,{className:`inquiry-field`,children:[(0,H.jsx)(`span`,{children:`Your Email`}),(0,H.jsx)(`input`,{type:`email`,required:!0,value:i,onChange:e=>a(e.target.value),placeholder:`you@company.com`})]})]}),(0,H.jsxs)(`label`,{className:`inquiry-field`,children:[(0,H.jsx)(`span`,{children:`Project Type`}),(0,H.jsx)(`select`,{value:o,onChange:e=>s(e.target.value),children:_f.map(e=>(0,H.jsx)(`option`,{value:e,children:e},e))})]}),(0,H.jsxs)(`label`,{className:`inquiry-field`,children:[(0,H.jsx)(`span`,{children:`Tell me about your project`}),(0,H.jsx)(`textarea`,{rows:5,required:!0,value:c,onChange:e=>l(e.target.value),placeholder:`What are we building, timeline, and key goals...`})]}),m&&(0,H.jsxs)(`div`,{className:`inquiry-error`,children:[(0,H.jsx)(`span`,{children:m}),g&&(0,H.jsx)(`a`,{href:g,className:`inquiry-fallback-link`,children:`Open in Mail app instead ↗`})]}),(0,H.jsx)(`button`,{type:`submit`,className:`built-btn built-btn-primary inquiry-submit`,disabled:u,children:u?`Sending to hello@idavid.dev…`:`Send Inquiry ↗`}),(0,H.jsxs)(`div`,{className:`inquiry-alt-contacts`,children:[(0,H.jsx)(`span`,{className:`inquiry-alt-label`,children:`Or reach me directly`}),(0,H.jsxs)(`div`,{className:`inquiry-alt-grid`,children:[(0,H.jsxs)(`a`,{className:`inquiry-alt-pill is-whatsapp`,href:`https://wa.me/2349162825597`,target:`_blank`,rel:`noreferrer`,children:[(0,H.jsx)(`svg`,{className:`inquiry-alt-icon`,viewBox:`0 0 24 24`,"aria-hidden":`true`,children:(0,H.jsx)(`path`,{fill:`#22c55e`,d:`M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2Zm5.5 14.1c-.2.6-1.3 1.2-1.8 1.3-.5.1-1.1.1-1.8-.1-.4-.1-1-.3-1.7-.7-3-1.3-5-4.3-5.1-4.5-.2-.2-1.2-1.6-1.2-3.1s.8-2.2 1.1-2.5c.3-.3.6-.4.8-.4h.6c.2 0 .4 0 .6.5.2.6.8 2 .9 2.1.1.2.1.3 0 .5-.1.2-.2.3-.3.5l-.4.5c-.2.2-.3.4-.1.7.2.3.8 1.4 1.8 2.2 1.2 1.1 2.2 1.4 2.5 1.6.3.1.5.1.7-.1.2-.2.8-1 1-1.3.2-.3.4-.3.7-.2.3.1 1.8.9 2.1 1 .3.2.5.2.6.4.1.2.1.9-.1 1.5Z`})}),`WhatsApp `,(0,H.jsx)(`span`,{children:`↗`})]}),(0,H.jsxs)(`a`,{className:`inquiry-alt-pill is-mail`,href:`mailto:hello@idavid.dev`,children:[(0,H.jsx)(`svg`,{className:`inquiry-alt-icon`,viewBox:`0 0 24 24`,"aria-hidden":`true`,children:(0,H.jsx)(`path`,{fill:`none`,stroke:`#8b5cf6`,strokeWidth:`2`,strokeLinecap:`round`,strokeLinejoin:`round`,d:`M4 6h16a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2Zm18 2-10 6L2 8`})}),`Mail `,(0,H.jsx)(`span`,{children:`↗`})]}),(0,H.jsxs)(`a`,{className:`inquiry-alt-pill is-telegram`,href:`https://t.me/iamdaviid`,target:`_blank`,rel:`noreferrer`,children:[(0,H.jsx)(`svg`,{className:`inquiry-alt-icon`,viewBox:`0 0 24 24`,"aria-hidden":`true`,children:(0,H.jsx)(`path`,{fill:`#0ea5e9`,d:`M12 2a10 10 0 1 0 10 10A10 10 0 0 0 12 2Zm4.6 6.8-1.6 7.5c-.1.5-.4.7-.9.4l-2.5-1.8-1.2 1.2c-.1.1-.3.3-.6.3l.2-2.6 4.7-4.2c.2-.2 0-.3-.3-.1l-5.8 3.6-2.5-.8c-.5-.2-.6-.5.1-.8l9.8-3.8c.4-.2.8.1.6.1Z`})}),`Telegram `,(0,H.jsx)(`span`,{children:`↗`})]})]})]})]})]})})})}var yf={soundwave:`/soundwave`,stakewell:`/stakewell`,campingplan:`/campingplan`,classbridge:`/schoolportal`,"dice-simulator":`/dice`,careerflow:`/careerflow`,"dash-3d":`/dash`,"gooey-text":`/gooey-text`,"invoice-generator":`/invoiceGenerator`,"qr-studio":`/qr`,"events-guide":`/eventguide`,"video-converter":`/videoconverter`,"youtube-downloader":`/youtube`};function bf({projects:e,onInspectProject:t,onOpenInquiry:n}){let[r,i]=(0,V.useState)(`all`),[a,o]=(0,V.useState)(!1),[s,c]=(0,V.useState)(!1),l=e.filter(e=>r===`all`?!0:r===`live`?!!yf[e.id]||e.id===`mamba`:r===`mobile`?sf(e.id)||e.stack.some(e=>[`React Native`,`Expo`,`Flutter`].includes(e)):e.stack.some(e=>[`Python`,`Node.js`,`Express`,`REST APIs`,`Webhooks`,`AI agent workflows`].includes(e)));return(0,H.jsxs)(`section`,{className:`built-section section-shell`,id:`built`,children:[(0,H.jsxs)(`div`,{className:`section-heading built-heading`,children:[(0,H.jsxs)(`div`,{children:[(0,H.jsx)(`p`,{className:`eyebrow`,children:`Selected builds`}),(0,H.jsxs)(`h2`,{children:[`Some projects I have built`,(0,H.jsx)(`span`,{children:`.`})]})]}),(0,H.jsxs)(`div`,{className:`built-header-right`,children:[(0,H.jsx)(`p`,{className:`section-aside`,children:`Every project crafted end to end. Inspect the artwork, tools used, and live builds.`}),(0,H.jsx)(`div`,{className:`built-filter-bar`,role:`tablist`,"aria-label":`Filter projects`,children:[[`all`,`All (${e.length})`],[`live`,`Live Apps`],[`mobile`,`Mobile`],[`backend`,`Backend & AI`]].map(([e,t])=>(0,H.jsx)(`button`,{type:`button`,role:`tab`,"aria-selected":r===e,className:`built-filter-pill${r===e?` is-active`:``}`,onClick:()=>i(e),children:t},e))})]})]}),(0,H.jsx)(`div`,{className:`built-list`,children:l.map((e,n)=>{let r=cf(e.id),i=yf[e.id],a=!(!e.url||i||e.url.startsWith(`https://idavid.dev/`));return(0,H.jsxs)(`article`,{className:`built-row`,id:`built-${e.id}`,children:[(0,H.jsxs)(`div`,{className:`built-media`,children:[(0,H.jsx)(`div`,{className:`built-media-frame`,children:(0,H.jsx)(`img`,{src:r,alt:`${e.title} preview`,loading:`lazy`})}),(0,H.jsx)(`span`,{className:`built-type-badge`,children:e.type})]}),(0,H.jsxs)(`div`,{className:`built-content`,children:[(0,H.jsxs)(`div`,{className:`built-meta-line`,children:[(0,H.jsx)(`span`,{className:`built-index`,children:String(n+1).padStart(2,`0`)}),(0,H.jsx)(`span`,{className:`built-subtitle`,children:e.subtitle})]}),(0,H.jsx)(`h3`,{className:`built-title`,children:e.title}),(0,H.jsx)(`p`,{className:`built-description`,children:e.description}),(0,H.jsxs)(`div`,{className:`built-tools-block`,children:[(0,H.jsx)(`span`,{className:`built-tools-label`,children:`Tools used`}),(0,H.jsx)(`ul`,{className:`built-tools-list`,"aria-label":`Tools used to create ${e.title}`,children:e.stack.map(e=>(0,H.jsxs)(`li`,{className:`built-tool-chip`,children:[(0,H.jsx)(`span`,{className:`built-tool-icon`,"aria-hidden":`true`,children:(0,H.jsx)(gf,{tool:e})}),(0,H.jsx)(`span`,{children:e})]},e))})]}),(0,H.jsxs)(`div`,{className:`built-actions`,children:[i?(0,H.jsxs)(`a`,{className:`built-btn built-btn-primary`,href:i,children:[`Open Live App `,(0,H.jsx)(`span`,{"aria-hidden":`true`,children:`↗`})]}):a?(0,H.jsxs)(`a`,{className:`built-btn built-btn-primary`,href:e.url,target:`_blank`,rel:`noreferrer`,children:[`Visit Live Site `,(0,H.jsx)(`span`,{"aria-hidden":`true`,children:`↗`})]}):(0,H.jsxs)(`button`,{type:`button`,className:`built-btn built-btn-primary`,onClick:()=>t(e),children:[`Preview Project `,(0,H.jsx)(`span`,{"aria-hidden":`true`,children:`↗`})]}),(i||a)&&(0,H.jsx)(`button`,{type:`button`,className:`built-btn built-btn-secondary`,onClick:()=>t(e),children:`Details`})]})]})]},e.id)})}),(0,H.jsxs)(So.div,{className:`built-closing-note${a?` is-cta-hovered`:``}`,initial:{opacity:0,y:26,scale:.985},whileInView:{opacity:1,y:0,scale:1},viewport:{once:!0,amount:.25},transition:{duration:.65,ease:[.22,1,.36,1]},onPointerMove:e=>{let t=e.currentTarget.getBoundingClientRect(),n=(e.clientX-t.left)/t.width*100,r=(e.clientY-t.top)/t.height*100;e.currentTarget.style.setProperty(`--mx`,`${n.toFixed(1)}%`),e.currentTarget.style.setProperty(`--my`,`${r.toFixed(1)}%`)},onPointerLeave:e=>{e.currentTarget.style.setProperty(`--mx`,`50%`),e.currentTarget.style.setProperty(`--my`,`30%`)},children:[(0,H.jsx)(`div`,{className:`built-closing-border`,"aria-hidden":`true`}),(0,H.jsx)(`div`,{className:`built-closing-grid`,"aria-hidden":`true`}),(0,H.jsx)(`div`,{className:`built-closing-aurora`,"aria-hidden":`true`}),(0,H.jsxs)(`div`,{className:`built-closing-inner`,children:[(0,H.jsx)(`p`,{className:`built-closing-eyebrow`,children:`Beyond this list`}),(0,H.jsx)(`h3`,{children:`This isn’t the end of what I’ve built.`}),(0,H.jsx)(`p`,{children:`Most of my work is confidential under NDA, still evolving privately on GitHub, archived, or retired, yet every build sharpened how I engineer. Reach out and let’s create something remarkable for your project too.`}),(0,H.jsx)(`span`,{className:`built-closing-cta-spacer`,"aria-hidden":`true`})]}),(0,H.jsxs)(`div`,{className:`built-closing-portal`,"aria-hidden":`true`,children:[(0,H.jsx)(`div`,{className:`built-closing-portal-mesh`}),(0,H.jsxs)(`div`,{className:`built-closing-inner is-portal`,children:[(0,H.jsx)(`p`,{className:`built-closing-eyebrow`,children:`Great decision`}),(0,H.jsx)(`h3`,{children:`YES, that’s the right choice to make.`}),(0,H.jsx)(`p`,{children:`Let’s turn your idea into something fast, refined, and built to stand out. Send a message and let’s make magic happen.`}),(0,H.jsx)(`span`,{className:`built-closing-cta-spacer`,"aria-hidden":`true`})]})]}),(0,H.jsxs)(`button`,{type:`button`,className:`built-btn built-btn-primary built-closing-cta`,onClick:()=>n?n():c(!0),onMouseEnter:()=>o(!0),onMouseLeave:()=>o(!1),onFocus:()=>o(!0),onBlur:()=>o(!1),children:[`Let’s build your project `,(0,H.jsx)(`span`,{"aria-hidden":`true`,children:`↗`})]})]}),!n&&(0,H.jsx)(vf,{open:s,onClose:()=>c(!1)}),(0,H.jsx)(`div`,{className:`section-scroll-cue`,children:(0,H.jsx)(tf,{sectionId:`built`,targetId:`skills`,label:`Scroll down to expertise`})})]})}var xf=[[5.7,7.98,[[`Hello,`,5.7,6.3],[`and`,6.3,6.6],[`thanks`,6.6,6.84],[`for`,6.84,7],[`tuning`,7,7.44],[`in.`,7.44,7.98]]],[7.98,9.06,[[`I'm`,7.98,8.18],[`David.`,8.18,9.06]]],[9.06,22.38,[[`In`,9.06,9.12],[`the`,9.12,9.3],[`next`,9.3,9.58],[`two`,9.58,9.82],[`minutes,`,9.82,10.38],[`I'll`,10.38,10.6],[`take`,10.6,10.76],[`you`,10.76,10.94],[`through`,10.94,11.18],[`a`,11.18,11.38],[`little`,11.38,11.64],[`of`,11.64,11.84],[`who`,11.84,11.98],[`I`,11.98,12.24],[`am,`,12.24,12.78],[`how`,12.84,13.26],[`curiosity`,13.26,13.82],[`led`,13.82,14.04],[`me`,14.04,14.22],[`into`,14.22,14.48],[`software`,14.48,14.94],[`engineering,`,14.94,15.7],[`what`,15.7,16],[`inspires`,16,16.56],[`the`,16.56,16.74],[`way`,16.74,16.86],[`I`,16.86,17.12],[`build`,17.12,17.48],[`digital`,17.48,17.92],[`products,`,17.92,18.58],[`and`,18.58,18.7],[`the`,18.7,19],[`things`,19,19.18],[`that`,19.18,19.38],[`keep`,19.38,19.58],[`me`,19.58,20.02],[`exploring`,20.02,20.58],[`beyond`,20.58,20.98],[`just`,20.98,21.28],[`writing`,21.28,21.7],[`code.`,21.7,22.38]]],[22.48,25.16,[[`So,`,22.48,23],[`get`,23,23.28],[`comfortable.`,23.28,24.16],[`Let's`,24.16,24.36],[`get`,24.36,24.62],[`into`,24.62,24.8],[`it.`,24.8,25.16]]],[30.92,40.78,[[`I’m`,30.92,31.06],[`a`,31.06,31.24],[`software`,31.24,31.76],[`engineer`,31.76,32.24],[`with`,32.24,32.52],[`close`,32.52,32.74],[`to`,32.74,32.8],[`a`,32.8,33.22],[`decade`,33.22,33.44],[`of`,33.44,33.96],[`experience`,33.96,34.42],[`building`,34.42,34.86],[`digital`,34.86,35.28],[`products,`,35.28,36.02],[`from`,36.04,36.34],[`web`,36.34,36.6],[`and`,36.6,36.82],[`mobile`,36.82,37.42],[`applications`,37.42,37.98],[`to`,37.98,38.22],[`backend`,38.22,38.82],[`systems`,38.82,39.16],[`and`,39.16,39.38],[`integrations.`,39.38,40.78]]],[40.78,51.74,[[`I've`,40.78,41.18],[`always`,41.18,41.42],[`been`,41.42,42.08],[`fascinated`,42.08,42.44],[`by`,42.44,42.66],[`how`,42.66,42.8],[`an`,42.8,43.1],[`idea`,43.1,43.38],[`can`,43.38,43.6],[`go`,43.6,43.8],[`from`,43.8,44.02],[`being`,44.02,44.42],[`just`,44.42,44.56],[`a`,44.56,44.9],[`thought`,44.9,45.54],[`to`,45.54,45.74],[`something`,45.74,46.2],[`people`,46.2,46.36],[`can`,46.36,46.88],[`actually`,46.88,47.3],[`interact`,47.3,47.72],[`with.`,47.72,48.58],[`I`,48.58,48.7],[`guess`,48.7,49.02],[`that's`,49.02,49.3],[`where`,49.3,49.46],[`my`,49.46,49.78],[`story`,49.78,50.04],[`with`,50.04,50.34],[`technology`,50.34,50.9],[`began.`,50.9,51.74]]],[51.74,65.86,[[`But`,51.74,51.88],[`for`,51.88,52.08],[`me,`,52.08,52.64],[`it's`,52.64,52.9],[`never`,52.9,53.16],[`been`,53.16,53.5],[`just`,53.5,53.76],[`about`,53.76,54.24],[`writing`,54.24,54.56],[`code.`,54.56,55.38],[`I'm`,55.38,55.72],[`equally`,55.72,56.14],[`interested`,56.14,56.54],[`in`,56.54,56.68],[`the`,56.68,57.04],[`thinking`,57.04,57.5],[`behind`,57.5,57.66],[`a`,57.66,57.88],[`product,`,57.88,58.66],[`how`,58.66,58.78],[`it`,58.78,59.08],[`looks,`,59.08,59.68],[`how`,59.68,59.8],[`it`,59.8,60.16],[`feels,`,60.16,60.9],[`how`,60.9,61.1],[`people`,61.1,61.46],[`interact`,61.46,61.88],[`with`,61.88,62.02],[`it,`,62.02,62.58],[`and`,62.58,62.68],[`those`,62.68,62.9],[`little`,62.9,63.48],[`details`,63.48,63.8],[`that`,63.8,63.96],[`make`,63.96,64.34],[`all`,64.34,64.52],[`the`,64.52,64.82],[`difference.`,64.82,65.86]]],[65.86,76.22,[[`I'm`,65.86,66.32],[`constantly`,66.32,66.98],[`exploring`,66.98,67.24],[`new`,67.24,67.7],[`technologies,`,67.7,68.42],[`especially`,68.72,69.12],[`artificial`,69.12,69.96],[`intelligence`,69.96,70.28],[`and`,70.28,70.66],[`intelligent`,70.66,71.38],[`agents,`,71.38,71.98],[`discovering`,72.08,72.54],[`new`,72.54,72.9],[`ways`,72.9,73.1],[`to`,73.1,73.3],[`turn`,73.3,73.68],[`ideas`,73.68,74.2],[`into`,74.2,74.62],[`useful`,74.62,75.36],[`experiences.`,75.36,76.22]]],[76.22,84.66,[[`And`,76.22,76.28],[`when`,76.28,76.36],[`I'm`,76.36,76.58],[`not`,76.58,76.9],[`coding,`,76.9,77.46],[`you'll`,77.46,77.78],[`probably`,77.78,78.16],[`find`,78.16,78.36],[`me`,78.36,78.54],[`having`,78.54,78.72],[`a`,78.72,78.94],[`good`,78.94,79.2],[`time`,79.2,79.36],[`with`,79.36,79.68],[`friends`,79.68,80.34],[`or`,80.34,80.46],[`enjoying`,80.46,80.84],[`some`,80.84,81.16],[`quiet`,81.16,81.6],[`time`,81.6,81.82],[`with`,81.82,81.84],[`a`,81.84,82.12],[`soulful`,82.12,82.6],[`tune`,82.6,83.04],[`playing`,83.04,83.26],[`in`,83.26,83.34],[`the`,83.34,83.58],[`background.`,83.58,84.66]]],[84.66,91.3,[[`I'm`,84.66,84.94],[`curious`,84.94,85.36],[`by`,85.36,85.7],[`nature,`,85.7,86.58],[`passionate`,86.58,87.02],[`about`,87.02,87.36],[`creating,`,87.36,88.18],[`and`,88.18,88.58],[`always`,88.58,88.98],[`excited`,88.98,89.42],[`about`,89.42,89.58],[`the`,89.58,89.82],[`next`,89.82,90.1],[`thing`,90.1,90.24],[`I`,90.24,90.4],[`get`,90.4,90.56],[`to`,90.56,90.8],[`build.`,90.8,91.3]]],[93.16,95.06,[[`And`,93.16,93.32],[`that's`,93.32,93.5],[`a`,93.5,93.62],[`little`,93.62,93.94],[`about`,93.94,94.16],[`me.`,94.16,95.06]]],[95.06,99.26,[[`If`,95.06,95.12],[`you've`,95.12,95.3],[`made`,95.3,95.46],[`it`,95.46,95.66],[`this`,95.66,95.98],[`far,`,95.98,96.62],[`perhaps`,96.68,97.06],[`there's`,97.06,97.22],[`a`,97.22,97.54],[`reason`,97.54,97.72],[`our`,97.72,97.94],[`paths`,97.94,98.32],[`crossed.`,98.32,99.26]]],[99.26,107.78,[[`I'm`,99.26,99.66],[`always`,99.66,100.02],[`interested`,100.02,100.34],[`in`,100.34,100.52],[`meeting`,100.52,101],[`people`,101,101.22],[`with`,101.22,101.4],[`ambitious`,101.4,102.3],[`ideas,`,102.3,102.92],[`challenging`,102.92,103.4],[`problems,`,103.4,104.1],[`and`,104.1,104.14],[`a`,104.14,104.58],[`genuine`,104.58,105.2],[`appreciation`,105.2,105.68],[`for`,105.68,105.98],[`building`,105.98,106.38],[`great`,106.38,106.84],[`products.`,106.84,107.78]]],[107.78,112.18,[[`If`,107.78,107.86],[`you`,107.86,108.06],[`think`,108.06,108.2],[`we`,108.2,108.34],[`could`,108.34,108.58],[`build`,108.58,108.82],[`something`,108.82,109.2],[`meaningful`,109.2,109.8],[`together,`,109.8,110.42],[`I'd`,110.42,110.48],[`be`,110.48,110.72],[`glad`,110.72,110.94],[`to`,110.94,111.1],[`hear`,111.1,111.32],[`from`,111.32,111.52],[`you.`,111.52,112.18]]],[112.18,117.3,[[`You`,112.18,112.24],[`can`,112.24,112.52],[`explore`,112.52,112.8],[`some`,112.8,112.9],[`of`,112.9,113.06],[`my`,113.06,113.32],[`work`,113.32,113.58],[`around`,113.58,113.9],[`here,`,113.9,114.46],[`find`,114.52,114.7],[`me`,114.7,114.78],[`on`,114.78,115],[`LinkedIn,`,115,115.66],[`or`,115.66,116],[`simply`,116,116.36],[`reach`,116.36,116.56],[`out.`,116.56,117.3]]],[117.4,123.5,[[`Until`,117.4,117.7],[`then,`,117.7,118.32],[`keep`,118.32,118.76],[`building`,118.76,119.22],[`interesting`,119.22,119.94],[`things.`,119.94,120.66],[`I'm`,120.66,120.86],[`David.`,120.86,121.7],[`It's`,121.7,121.84],[`been`,121.84,121.94],[`a`,121.94,122.34],[`pleasure`,122.34,122.64],[`having`,122.64,122.88],[`you`,122.88,123.06],[`here.`,123.06,123.5]]]].map(([e,t,n],r)=>({id:r,start:e,end:t,words:n.map(([e,t,n])=>({text:e,start:t,end:n}))})),Sf=2048,Cf=1440,wf=`/audio/a-little-about-me.mp3`,Tf=124.9,Ef=[1,1.25,1.5,2],Df=`-apple-system, BlinkMacSystemFont, "SF Pro Display", "Inter", "Helvetica Neue", Arial, sans-serif`,Of=[.651,.658,.628,.491,.685,.461,.52,.511,.499,.556,.449,.586,.507,.49,.502,.496,.497,.436,.532,.602,1,.518,.536,.513,.46,.571,.568,.452,.475,.546,.526,.441,.474,.425,.544,.485,.519,.502,.381,.56,.447,.485,.529,.461,.514,.456,.504,.479,.49,.468,.481,.526,.459,.5,.501,.505,.459,.495,.442,.498,.485,.453,.524,.396,.558,.601,.495,.532,.536,.478,.617,.563,.59,.585,.509,.475,.679,.498,.573,.618,.586,.533,.611,.48,.47,.543,.524,.459];function kf(e){let t=Math.max(0,Math.floor(e)),n=Math.floor(t/60),r=t%60;return`${n}:${String(r).padStart(2,`0`)}`}var $={playCx:176,playCy:768,playR:54,waveX0:244,waveX1:908,waveY0:702,waveY1:834,speedX0:804,speedX1:908,speedY0:822,speedY1:896,noteLinkX0:190,noteLinkX1:520,noteLinkY0:654,noteLinkY1:698,dockY0:1160,dockY1:1330,nowX0:1456,nowX1:1624,nowY0:1280,nowY1:1364,playPillX0:1402,playPillX1:1570,floatFsIdleCx:1628,floatFsRightCx:1880,floatFsCy:1322,floatFsR:42,rightX0:1030,rightX1:2048},Af=[{id:`cv`,label:`My Resume`,cx:214},{id:`whatsapp`,label:`WhatsApp`,cx:414},{id:`mail`,label:`Mail`,cx:614},{id:`work`,label:`My Works`,cx:814}],jf=1130,Mf=790,Nf=`520 42px ${Df}`,Pf=58,Ff=62,If=540;function Lf(e,t){let n=document.createElement(`canvas`);n.width=Sf,n.height=Cf;let r=n.getContext(`2d`);r.font=Nf;let i=r.measureText(` `).width,a=[],o=0;for(let e of xf){let t=[],n=0,s=o;for(let a of e.words){let e=r.measureText(a.text).width;n>0&&n+e>Mf&&(n=0,s+=Pf),t.push({...a,x:jf+n,y:s}),n+=e+i}let c=o-40,l=s+18;a.push({id:e.id,start:e.start,end:e.end,top:c,bottom:l,centerY:(c+l)/2,words:t}),o=s+Pf+Ff}let s=-500,c=Math.max(0,(a[a.length-1]?.bottom??0)-240),l=new Audio(wf);l.preload=`auto`,l.muted=!1,l.volume=1;let u=1.5,d=!1,f=!1,p=!1,m=!1,h=!1,g=0,_=0,v=0,y=Tf,b=null,x=Math.max(s,Math.min(c,(a[4]?.top??0)-210)),S=x,C=!1,w=1,T=0,E=0,D=-1/0,O=!0,k=0,A=-1,j=performance.now(),M=-1/0,N=4,P=Math.floor(Date.now()/1e3),F=-1/0;function ee(e,t){let n={hour:`2-digit`,minute:`2-digit`,second:`2-digit`,hour12:!0,...t?{timeZone:t}:{}},r=new Intl.DateTimeFormat(`en-US`,n).formatToParts(e),i=r.find(e=>e.type===`hour`)?.value??`12`,a=r.find(e=>e.type===`minute`)?.value??`00`,o=r.find(e=>e.type===`second`)?.value??`00`,s=(r.find(e=>e.type===`dayPeriod`)?.value??``).toUpperCase(),c=new Intl.DateTimeFormat(`en-US`,{timeZoneName:`short`,...t?{timeZone:t}:{}}).formatToParts(e).find(e=>e.type===`timeZoneName`)?.value??``;return{clock:`${i}:${a}:${o}`,period:s,zone:c}}function te(){let e=l.currentTime||0;for(let t=0;t<l.buffered.length;t++){let n=l.buffered.start(t),r=l.buffered.end(t);if(e>=n-.05&&e<=r+.05)return Math.max(0,r-e)}return 0}function I(e=u){if(l.readyState>=4)return!0;let t=Number.isFinite(l.duration)&&l.duration>0?l.duration:Tf,n=Math.max(0,t-(l.currentTime||0)),r=Math.min(e,Math.max(.25,n));return l.readyState>=3&&te()>=r}function ne(){h&&I(u)&&(h=!1,l.play().then(()=>{p=!0,m=!1,O=!0}).catch(()=>{p=!1,m=!1,O=!0}))}function L(){if(I(u)){h=!1,m=!1,l.play().then(()=>{p=!0,m=!1,O=!0}).catch(()=>{p=!1,m=!1,O=!0});return}m=!0,h=!0,l.paused||l.pause(),l.load(),O=!0}l.addEventListener(`loadedmetadata`,()=>{Number.isFinite(l.duration)&&l.duration>0&&(y=l.duration,O=!0)}),l.addEventListener(`play`,()=>{if(!I(.35)){m=!0,h=!0,l.pause(),O=!0;return}p=!0,m=!1,C=!1,O=!0}),l.addEventListener(`playing`,()=>{p=!0,m=!1,h=!1,O=!0}),l.addEventListener(`waiting`,()=>{(!l.paused||h)&&(m=!0,h=!0,l.paused||l.pause(),O=!0)}),l.addEventListener(`stalled`,()=>{(!l.paused||h)&&!I(.35)&&(m=!0,h=!0,l.paused||l.pause(),O=!0)}),l.addEventListener(`progress`,ne),l.addEventListener(`canplay`,()=>{ne(),m&&!h&&I(.5)&&(m=!1,O=!0)}),l.addEventListener(`canplaythrough`,ne),l.addEventListener(`pause`,()=>{p=!1,h||(m=!1),O=!0}),l.addEventListener(`error`,()=>{p=!1,m=!1,h=!1,O=!0}),l.addEventListener(`seeked`,()=>{v=l.currentTime,N=R(v),C||ae(v),h&&ne(),O=!0}),l.addEventListener(`ended`,()=>{p=!1,m=!1,h=!1,C=!1,O=!0});function R(e){for(let t=0;t<a.length;t++)if(e<a[t].end)return t;return a.length-1}function re(){return!p&&v===0?4:R(v)}function ie(e){let t=R(e),n=a[t];if(!n||!n.words.length)return null;for(let t=0;t<n.words.length;t++){let r=n.words[t];if(e<=r.end)return r.y}return n.words[n.words.length-1].y}function ae(e){if(!p&&e===0){oe(4);return}let t=ie(e);t===null?oe(R(e)):S=Math.max(s,Math.min(c,t-If))}function oe(e){let t=a[e];if(t){if(!p&&v===0&&e===4){S=Math.max(s,Math.min(c,t.top-210));return}S=Math.max(s,Math.min(c,(t.words[0]?.y??t.centerY)-If))}}function z(){let e=Sf,t=Cf,n=d?`#141413`:`#ffffff`,i=d?`rgba(20,20,19,0)`:`rgba(255,255,255,0)`,o=d?`#f5f5f7`:`#1d1d1f`,u=d?`#a1a1a6`:`#8e8e93`,b=d?`rgba(245,245,247,0.20)`:`rgba(29,29,31,0.18)`,S=d?`rgba(255,255,255,0.10)`:`rgba(0,0,0,0.08)`,E=d?`#232325`:`#f5f5f7`,D=d?`rgba(255,255,255,0.12)`:`rgba(0,0,0,0.08)`;r.fillStyle=n,r.fillRect(0,0,e,t);let O=r.createLinearGradient(e/2-2,0,1026,0);O.addColorStop(0,`rgba(0,0,0,0)`),O.addColorStop(.5,S),O.addColorStop(1,`rgba(0,0,0,0)`),r.fillStyle=O,r.fillRect(e/2-2,140,4,1160);let k=!p&&!h&&v===0,A=p&&!m&&!h&&l.readyState>=3,j=k?4:R(v);r.save(),r.beginPath(),r.rect(1026,0,e/2-2,t),r.clip(),r.font=Nf,r.textAlign=`left`,r.textBaseline=`alphabetic`;for(let e=0;e<a.length;e++){let t=a[e],n=t.top-x;if(t.bottom-x<-60||n>1500)continue;let i=Math.abs(e-j),s=e===j,c=A?e<=j?1:i===1?.34:.18:1;for(let e of t.words){let t=e.y-x;if(!(t<-60||t>1500)){if(s&&A){if(v>=e.start&&v<e.end){r.font=`620 42px ${Df}`;let t=Math.max(12,r.measureText(e.text).width),n=Math.max(0,Math.min(1,(v-e.start)/Math.max(.06,e.end-e.start))),i=d?`rgba(245,245,247,0.34)`:`rgba(29,29,31,0.34)`,a=Math.max(0,Math.min(1,n-.16)),s=Math.max(a+.001,Math.min(1,n+.16)),c=r.createLinearGradient(e.x,0,e.x+t,0);c.addColorStop(0,o),c.addColorStop(a,o),c.addColorStop(s,i),c.addColorStop(1,i),r.fillStyle=c,r.globalAlpha=1}else v>=e.end?(r.fillStyle=o,r.globalAlpha=1,r.font=Nf):(r.fillStyle=o,r.globalAlpha=.34,r.font=Nf)}else r.fillStyle=o,r.globalAlpha=c,r.font=Nf;r.fillText(e.text,e.x,t)}}}r.globalAlpha=1;let M=r.createLinearGradient(0,0,0,245);M.addColorStop(0,n),M.addColorStop(.58,n),M.addColorStop(1,i),r.fillStyle=M,r.fillRect(1026,0,e/2-2,245);let N=r.createLinearGradient(0,1080,0,t);if(N.addColorStop(0,i),N.addColorStop(.65,n),N.addColorStop(1,n),r.fillStyle=N,r.fillRect(1026,1080,e/2-2,360),k&&w>.03){let e=$.playPillX1-$.playPillX0,t=$.nowY1-$.nowY0,i=$.playPillX0+e/2,a=$.nowY0+t/2;r.save(),r.globalAlpha=w,r.translate(i,a),r.scale(w,w),r.translate(-i,-a),r.shadowColor=d?`rgba(0,0,0,0.45)`:`rgba(0,0,0,0.22)`,r.shadowBlur=24,r.shadowOffsetY=8,r.fillStyle=o,r.beginPath(),r.roundRect($.playPillX0,$.nowY0,e,t,t/2),r.fill(),r.restore(),r.save(),r.globalAlpha=w,r.translate(i,a),r.scale(w,w),r.translate(-i,-a),r.fillStyle=n,r.beginPath(),r.moveTo($.playPillX0+38,a-11),r.lineTo($.playPillX0+55,a),r.lineTo($.playPillX0+38,a+11),r.closePath(),r.fill(),r.font=`600 28px ${Df}`,r.fillText(`Play`,$.playPillX0+72,$.nowY0+52),r.restore()}else if(!k&&C){let e=$.nowX1-$.nowX0,t=$.nowY1-$.nowY0;r.save(),r.shadowColor=d?`rgba(0,0,0,0.45)`:`rgba(0,0,0,0.22)`,r.shadowBlur=24,r.shadowOffsetY=8,r.fillStyle=o,r.beginPath(),r.roundRect($.nowX0,$.nowY0,e,t,t/2),r.fill(),r.restore();let i=ie(v),l=i===null?Math.max(s,Math.min(c,(a[j]?.centerY??0)-If)):Math.max(s,Math.min(c,i-If)),u=x>l;r.strokeStyle=n,r.lineWidth=3.6,r.lineCap=`round`,r.lineJoin=`round`;let f=$.nowX0+46,p=$.nowY0+t/2;r.beginPath(),r.moveTo(f,p-10),r.lineTo(f,p+10),u?(r.moveTo(f-8,p-2),r.lineTo(f,p-10),r.lineTo(f+8,p-2)):(r.moveTo(f-8,p+2),r.lineTo(f,p+10),r.lineTo(f+8,p+2)),r.stroke(),r.fillStyle=n,r.font=`600 28px ${Df}`,r.fillText(`Now`,$.nowX0+74,$.nowY0+52)}let P=p?1:k?w:1;if(P>.03){let e=$.floatFsIdleCx+($.floatFsRightCx-$.floatFsIdleCx)*T,t=$.floatFsCy;r.save(),r.globalAlpha=P,r.translate(e,t),r.scale(P,P),r.translate(-e,-t),r.shadowColor=d?`rgba(0,0,0,0.45)`:`rgba(0,0,0,0.18)`,r.shadowBlur=22,r.shadowOffsetY=8,r.fillStyle=E,r.strokeStyle=D,r.lineWidth=2.5,r.beginPath(),r.arc(e,t,$.floatFsR,0,Math.PI*2),r.fill(),r.stroke(),r.restore(),r.save(),r.globalAlpha=P,r.translate(e,t),r.scale(P,P),r.translate(-e,-t),r.strokeStyle=o,r.lineWidth=3.6,r.lineCap=`round`,r.lineJoin=`round`,r.beginPath(),f?(r.moveTo(e-14,t-5),r.lineTo(e-5,t-5),r.lineTo(e-5,t-14),r.moveTo(e+14,t-5),r.lineTo(e+5,t-5),r.lineTo(e+5,t-14),r.moveTo(e-14,t+5),r.lineTo(e-5,t+5),r.lineTo(e-5,t+14),r.moveTo(e+14,t+5),r.lineTo(e+5,t+5),r.lineTo(e+5,t+14)):(r.moveTo(e-14,t-5),r.lineTo(e-14,t-14),r.lineTo(e-5,t-14),r.moveTo(e+5,t-14),r.lineTo(e+14,t-14),r.lineTo(e+14,t-5),r.moveTo(e-14,t+5),r.lineTo(e-14,t+14),r.lineTo(e-5,t+14),r.moveTo(e+5,t+14),r.lineTo(e+14,t+14),r.lineTo(e+14,t+5)),r.stroke(),r.restore()}r.restore();let F=Date.now(),te=ee(F),I=ee(F,`Africa/Lagos`),ne=te.clock===I.clock&&te.period===I.period,L=(e,t,n)=>{r.textAlign=`center`,r.fillStyle=u,r.font=`600 17px ${Df}`,r.fillText(t,e,166),r.font=`650 44px ui-monospace, SFMono-Regular, Menlo, monospace`;let i=r.measureText(n.clock).width;r.font=`600 18px ${Df}`;let a=e-(i+(n.period?r.measureText(n.period).width+8:0))/2;r.textAlign=`left`,r.fillStyle=o,r.font=`650 44px ui-monospace, SFMono-Regular, Menlo, monospace`,r.fillText(n.clock,a,218),n.period&&(r.fillStyle=u,r.font=`600 18px ${Df}`,r.fillText(n.period,a+i+8,218))},re=e=>{let t=`Timezone is not a limit for me.`;r.textAlign=`center`,r.font=`600 20px ${Df}`;let n=r.measureText(t).width,i=n*2.2,a=(performance.now()/3600%1+1)%1,o=512-n*1.1+a*i-n*.6,s=r.createLinearGradient(o,0,o+n*1.2,0);d?(s.addColorStop(0,`#a1a1aa`),s.addColorStop(.28,`#60a5fa`),s.addColorStop(.5,`#34d399`),s.addColorStop(.72,`#a78bfa`),s.addColorStop(1,`#a1a1aa`)):(s.addColorStop(0,`#4b5563`),s.addColorStop(.28,`#0a84ff`),s.addColorStop(.5,`#1c7c6c`),s.addColorStop(.72,`#6366f1`),s.addColorStop(1,`#4b5563`)),r.fillStyle=s,r.fillText(t,512,e),r.textAlign=`left`};ne?(L(512,`SAME TIME ZONE · ${I.zone||`WAT`}`,I),r.textAlign=`center`,r.fillStyle=u,r.font=`450 18px ${Df}`,r.fillText(`You and I share the same time zone.`,512,260),re(290)):(L(352,`YOURS${te.zone?` · ${te.zone}`:``}`,te),r.strokeStyle=d?`rgba(255,255,255,0.12)`:`rgba(29,29,31,0.12)`,r.lineWidth=1.5,r.beginPath(),r.moveTo(512,154),r.lineTo(512,226),r.stroke(),L(672,`MINE · ${I.zone||`WAT`}`,I),re(264));let ae=ne?320:294;r.strokeStyle=d?`rgba(255,255,255,0.08)`:`rgba(29,29,31,0.08)`,r.lineWidth=1.5,r.beginPath(),r.moveTo(232,ae),r.lineTo(792,ae),r.stroke(),r.fillStyle=o,r.font=`680 82px ${Df}`,r.fillText(`A little About Me`,128,546),r.strokeStyle=u,r.lineWidth=2.8,r.lineCap=`round`,r.lineJoin=`round`,r.beginPath(),r.moveTo(182,626),r.quadraticCurveTo(146,624,138,662),r.moveTo(138,662),r.lineTo(132,646),r.moveTo(138,662),r.lineTo(152,654),r.stroke(),r.fillStyle=u,r.font=`italic 400 26px Georgia, serif`,r.fillText(`you’re now listening to `,196,642);let oe=r.measureText(`you’re now listening to `).width;r.fillStyle=o,r.font=`700 26px Georgia, serif`,r.fillText(`A Little About Me`,196+oe,642),r.fillStyle=u,r.font=`italic 400 25px Georgia, serif`;let z=`let me know what you think`;r.fillText(z,196,678);let se=r.measureText(z).width;r.strokeStyle=u,r.lineWidth=1.6,r.beginPath(),r.moveTo(196,684),r.lineTo(196+se,684),r.stroke(),r.save(),r.shadowColor=d?`rgba(0,0,0,0.45)`:`rgba(0,0,0,0.16)`,r.shadowBlur=22,r.shadowOffsetY=8,r.fillStyle=o,r.beginPath(),r.arc($.playCx,$.playCy,46,0,Math.PI*2),r.fill(),r.restore(),r.fillStyle=n,m?(r.save(),r.lineWidth=5,r.lineCap=`round`,r.strokeStyle=d?`rgba(20,20,19,0.22)`:`rgba(255,255,255,0.24)`,r.beginPath(),r.arc($.playCx,$.playCy,18,0,Math.PI*2),r.stroke(),r.strokeStyle=n,r.beginPath(),r.arc($.playCx,$.playCy,18,g,g+Math.PI*1.35),r.stroke(),r.restore()):p?(r.beginPath(),r.roundRect($.playCx-14,$.playCy-17,10,34,3),r.roundRect($.playCx+4,$.playCy-17,10,34,3),r.fill()):(r.beginPath(),r.moveTo($.playCx-10,$.playCy-16),r.lineTo($.playCx+18,$.playCy),r.lineTo($.playCx-10,$.playCy+16),r.closePath(),r.fill());let ce=$.waveX0+4,le=($.waveX1-4-ce)/Of.length,ue=Math.max(0,Math.min(1,v/(y||Tf)));for(let e=0;e<Of.length;e++){let t=e/(Of.length-1);r.fillStyle=t<=ue?o:b;let n=Math.max(12,Math.min(82,Of[e]*82));r.beginPath(),r.roundRect(ce+e*le,$.playCy-n/2,Math.max(3,le*.54),n,3),r.fill()}r.fillStyle=o,r.font=`600 25px ${Df}`;let de=kf(v);r.fillText(de,ce,870);let fe=r.measureText(de).width;r.fillStyle=u,r.font=`450 25px ${Df}`,r.fillText(` / ${kf(y)}`,ce+fe,870),r.fillStyle=E,r.strokeStyle=D,r.lineWidth=2,r.beginPath(),r.roundRect(812,834,88,52,26),r.fill(),r.stroke(),r.fillStyle=o,r.font=`600 25px ${Df}`,r.textAlign=`center`,r.fillText(`${Ef[_]}×`,856,868),r.textAlign=`left`;for(let e of Af){let t=e.cx-52,n=1170;if(e.id===`cv`){r.save(),r.shadowColor=`rgba(43, 148, 224, 0.24)`,r.shadowBlur=18,r.shadowOffsetY=6;let e=r.createLinearGradient(t,1176,t,1274);e.addColorStop(0,`#44b1f2`),e.addColorStop(1,`#268cd6`),r.fillStyle=e,r.beginPath(),r.moveTo(t+12,1178),r.lineTo(t+34,1178),r.quadraticCurveTo(t+42,1178,t+48,1185),r.quadraticCurveTo(t+52,1190,t+60,1190),r.lineTo(t+104-12,1190),r.quadraticCurveTo(t+104,1190,t+104,1202),r.lineTo(t+104,1260),r.quadraticCurveTo(t+104,1274,t+104-14,1274),r.lineTo(t+14,1274),r.quadraticCurveTo(t,1274,t,1260),r.lineTo(t,1190),r.quadraticCurveTo(t,1178,t+12,1178),r.closePath(),r.fill(),r.restore(),r.fillStyle=`#ffffff`,r.beginPath(),r.roundRect(t+5,1195,94,26,6),r.fill();let n=r.createLinearGradient(t,1203,t,1274);n.addColorStop(0,`#72c9f9`),n.addColorStop(.55,`#49b4f3`),n.addColorStop(1,`#319be5`),r.fillStyle=n,r.beginPath(),r.roundRect(t,1203,104,71,14),r.fill(),r.strokeStyle=`rgba(255, 255, 255, 0.42)`,r.lineWidth=1.6,r.beginPath(),r.moveTo(t+12,1204),r.lineTo(t+104-12,1204),r.stroke()}else if(e.id===`whatsapp`){let e=new Path2D(`M356.46,427H70.54c-38.8,0-70.54-31.74-70.54-70.54V70.54C0,31.74,31.74,0,70.54,0h285.91c38.8,0,70.54,31.74,70.54,70.54v285.91c0,38.8-31.74,70.54-70.54,70.54Z`),i=new Path2D(`M359.08,209.76c0,78.32-63.99,141.82-142.92,141.82-25.07,0-48.62-6.4-69.09-17.65l-79.14,25.15,25.8-76.09c-13.02-21.38-20.5-46.44-20.5-73.23,0-78.33,63.99-141.83,142.93-141.83,78.93,0,142.92,63.5,142.92,141.83h0ZM216.15,90.51c-66.28,0-120.17,53.48-120.17,119.24,0,26.08,8.5,50.25,22.89,69.91l-15.01,44.28,46.17-14.67c18.97,12.45,41.7,19.71,66.12,19.71,66.25,0,120.16-53.49,120.16-119.23,0-65.76-53.91-119.24-120.16-119.24h0ZM288.33,242.42c-.89-1.45-3.22-2.32-6.71-4.06-3.51-1.73-20.74-10.15-23.95-11.31-3.21-1.16-5.56-1.74-7.88,1.73-2.34,3.48-9.05,11.31-11.1,13.63-2.04,2.32-4.08,2.61-7.58.87-3.51-1.73-14.8-5.42-28.18-17.25-10.41-9.23-17.44-20.6-19.49-24.08-2.03-3.47-.2-5.35,1.53-7.09,1.58-1.56,3.51-4.06,5.26-6.08,1.76-2.04,2.34-3.49,3.51-5.81,1.17-2.32.59-4.34-.3-6.08-.87-1.73-7.88-18.84-10.8-25.81-2.9-6.95-5.83-6.69-7.88-6.69s-5.82.61-5.82.61c0,0-7.02.87-10.23,4.35-3.21,3.47-12.26,11.89-12.26,28.98s12.54,33.64,14.29,35.95c1.76,2.32,24.23,38.57,59.85,52.49,35.62,13.91,35.62,9.27,42.05,8.69,6.41-.57,20.72-8.4,23.65-16.52,2.92-8.12,2.92-15.09,2.05-16.53h0Z`);r.save(),r.shadowColor=`rgba(6, 133, 58, 0.24)`,r.shadowBlur=18,r.shadowOffsetY=6,r.translate(t,n),r.scale(104/427,104/427);let a=r.createLinearGradient(0,0,0,427);a.addColorStop(0,`#06853a`),a.addColorStop(1,`#4ac14b`),r.fillStyle=a,r.fill(e),r.restore(),r.save(),r.translate(t,n),r.scale(104/427,104/427),r.fillStyle=`#ffffff`,r.fill(i),r.restore()}else if(e.id===`mail`){let i=r.createLinearGradient(t,n,t,1274);i.addColorStop(0,`#5ac8fa`),i.addColorStop(1,`#0a84ff`),r.save(),r.shadowColor=`rgba(10,132,255,0.22)`,r.shadowBlur=18,r.shadowOffsetY=6,r.fillStyle=i,r.beginPath(),r.roundRect(t,n,104,104,24),r.fill(),r.restore(),r.fillStyle=`#ffffff`,r.beginPath(),r.roundRect(e.cx-28,1202,56,40,8),r.fill(),r.strokeStyle=`#0a84ff`,r.lineWidth=3.6,r.lineCap=`round`,r.lineJoin=`round`,r.beginPath(),r.moveTo(e.cx-25,1206),r.lineTo(e.cx,1225),r.lineTo(e.cx+25,1206),r.stroke()}else e.id===`work`&&(r.save(),r.shadowColor=d?`rgba(0,0,0,0.45)`:`rgba(0,0,0,0.18)`,r.shadowBlur=18,r.shadowOffsetY=6,r.fillStyle=d?`#2c2c2e`:`#1d1d1f`,r.beginPath(),r.roundRect(t,n,104,104,24),r.fill(),r.restore(),r.strokeStyle=`#ffffff`,r.lineWidth=4,r.lineCap=`round`,r.lineJoin=`round`,r.beginPath(),r.roundRect(e.cx-22,1197,44,30,7),r.moveTo(e.cx,1235),r.lineTo(e.cx,1251),r.moveTo(e.cx-8,1243),r.lineTo(e.cx,1251),r.lineTo(e.cx+8,1243),r.stroke());r.fillStyle=u,r.font=`500 22px ${Df}`,r.textAlign=`center`,r.fillText(e.label,e.cx,1308),r.textAlign=`left`}}z(),k++;function se(e){let t=Math.max(0,Math.min(1,(e-$.waveX0)/($.waveX1-$.waveX0)))*(y||Tf);l.currentTime=t,v=t,C=!1,N=R(t),ae(t),O=!0}let ce=!1;return{canvas:n,getVersion(){return k},tick(){let e=performance.now();if(e-M<6)return!1;M=e;let t=Math.min(.05,Math.max(.001,(e-j)/1e3));j=e;let n=Math.floor(Date.now()/1e3);n!==P&&(P=n,O=!0),e-F>=33&&(F=e,O=!0);let r=!l.paused&&!l.ended&&!h;if(r!==p&&(p=r,O=!0),m&&(g=(g+t*Math.PI*2.4)%(Math.PI*2),O=!0),p&&!m&&!h){if(!I(.15))m=!0,h=!0,l.pause(),O=!0;else{v=l.currentTime,Math.abs(v-A)>.015&&(O=!0);let e=R(v);e!==N&&(N=e,O=!0),C||ae(v)}}let i=S-x;Math.abs(i)>.3?(x+=i*Math.min(1,t*8.5),O=!0):i!==0&&(x=S,O=!0);let a=!p&&v===0,o=e-D>=2e3&&Math.abs(S-x)<=1;o&&(E=0);let s=a?o?1:Math.max(0,Math.min(1,1-E/180)):0,c=s-w;Math.abs(c)>.004?(w+=c*Math.min(1,t*12),O=!0):w!==s&&(w=s,O=!0);let u=p||!a&&C?1:0,d=u-T;return Math.abs(d)>.003?(T+=d*Math.min(1,t*9),O=!0):T!==u&&(T=u,O=!0),O?(O=!1,A=v,z(),k++,!0):!1},isInteractiveAt(e,t){if(Math.hypot(e-$.playCx,t-$.playCy)<=$.playR||e>=$.waveX0&&e<=$.waveX1&&t>=$.waveY0&&t<=$.waveY1||e>=$.speedX0&&e<=$.speedX1&&t>=$.speedY0&&t<=$.speedY1||e>=$.noteLinkX0&&e<=$.noteLinkX1&&t>=$.noteLinkY0&&t<=$.noteLinkY1||t>=$.dockY0&&t<=$.dockY1&&Af.some(t=>Math.abs(e-t.cx)<=64))return!0;let n=!p&&v===0,r=n&&w>.25,i=p?1:n?w:1,o=$.floatFsIdleCx+($.floatFsRightCx-$.floatFsIdleCx)*T;if(i>.25&&Math.hypot(e-o,t-$.floatFsCy)<=$.floatFsR+8||r&&e>=$.playPillX0&&e<=$.playPillX1&&t>=$.nowY0&&t<=$.nowY1||!n&&C&&e>=$.nowX0&&e<=$.nowX1&&t>=$.nowY0&&t<=$.nowY1)return!0;if(e>=$.rightX0&&e<=$.rightX1){let e=t+x;return a.some(t=>e>=t.top&&e<=t.bottom)}return!1},startScrub(e,t){return e>=$.waveX0&&e<=$.waveX1&&t>=$.waveY0&&t<=$.waveY1&&(ce=!0,se(e),!0)},moveScrub(e){ce&&se(e)},endScrub(){ce=!1},handleTap(n,r){if(Math.hypot(n-$.playCx,r-$.playCy)<=$.playR){if(l.paused&&!h){(l.ended||l.currentTime>=(l.duration||Tf)-.2)&&(l.currentTime=0,v=0),C=!1;let e=R(l.currentTime);N=e,S=Math.max(s,Math.min(c,(a[e]?.centerY??0)-If)),L()}else h=!1,l.pause(),p=!1,m=!1;return O=!0,!0}if(n>=$.waveX0&&n<=$.waveX1&&r>=$.waveY0&&r<=$.waveY1){let e=Math.max(0,Math.min(1,(n-$.waveX0)/($.waveX1-$.waveX0)))*(y||Tf);l.currentTime=e,v=e,C=!1;let t=R(e);return N=t,oe(t),O=!0,!0}if(n>=$.speedX0&&n<=$.speedX1&&r>=$.speedY0&&r<=$.speedY1)return _=(_+1)%Ef.length,l.playbackRate=Ef[_],O=!0,!0;if(n>=$.noteLinkX0&&n<=$.noteLinkX1&&r>=$.noteLinkY0&&r<=$.noteLinkY1)return e?e():document.getElementById(`contact`)?.scrollIntoView({behavior:`smooth`}),!0;if(r>=$.dockY0&&r<=$.dockY1){let e=Af.find(e=>Math.abs(n-e.cx)<=64);if(e)return e.id===`cv`?window.open(`/cv/Alatise_David_Professional_CV.pdf`,`_blank`,`noopener,noreferrer`):e.id===`whatsapp`?window.open(`https://wa.me/2349162825597`,`_blank`,`noopener,noreferrer`):e.id===`mail`?window.location.href=`mailto:hello@idavid.dev`:e.id===`work`&&(f&&t?.(),document.getElementById(`built`)?.scrollIntoView({behavior:`smooth`})),!0}let i=!p&&v===0,o=p?1:i?w:1,u=$.floatFsIdleCx+($.floatFsRightCx-$.floatFsIdleCx)*T;if(o>.25&&Math.hypot(n-u,r-$.floatFsCy)<=$.floatFsR+8)return t?.(),O=!0,!0;if(i&&w>.25&&n>=$.playPillX0&&n<=$.playPillX1&&r>=$.nowY0&&r<=$.nowY1)return l.currentTime=0,v=0,C=!1,N=0,S=Math.max(s,Math.min(c,(a[0]?.centerY??0)-If)),l.readyState<3&&(m=!0),l.play().then(()=>{p=!0,l.readyState>=3&&(m=!1),O=!0}).catch(()=>{p=!1,m=!1,O=!0}),O=!0,!0;if(!i&&C&&n>=$.nowX0&&n<=$.nowX1&&r>=$.nowY0&&r<=$.nowY1)return C=!1,oe(re()),O=!0,!0;if(n>=$.rightX0&&n<=$.rightX1){let e=r+x,t=a.find(t=>e>=t.top&&e<=t.bottom);if(t)return l.currentTime=t.start,v=t.start,N=t.id,C=!1,oe(t.id),l.paused&&(l.readyState<3&&(m=!0),l.play().then(()=>{p=!0,l.readyState>=3&&(m=!1),O=!0}).catch(()=>{m=!1,O=!0})),O=!0,!0}return!1},handleWheel(e,t,n){if(e<$.rightX0||e>$.rightX1)return!1;if(D=performance.now(),E=Math.min(220,E+Math.abs(n)*1.45),S=Math.max(s,Math.min(c,S+n*1.45)),!p&&v===0)C=!1;else{let e=re(),t=a[e];if(t){let e=Math.max(s,Math.min(c,t.centerY-If));C=Math.abs(S-e)>150}}return O=!0,!0},setDark(e){d!==e&&(d=e,O=!0)},setOpen(e){!e&&!l.paused&&(l.pause(),p=!1,O=!0)},setFullscreen(e){f!==e&&(f=e,O=!0)},setAvatar(e){b!==e&&(b=e,O=!0)},dispose(){l.pause()}}}function Rf({liveScreen:e,visible:t,fullscreen:n=!1}){let r=(0,V.useRef)(null),i=(0,V.useRef)(!1);(0,V.useEffect)(()=>{if(!t)return;let n=r.current;if(!n)return;let i=n.getContext(`2d`);if(!i)return;let a=-1,o=()=>{i.drawImage(e.canvas,0,0,n.width,n.height),a=e.getVersion()};o();let s=0,c=()=>{e.tick(),e.getVersion()!==a&&o(),s=window.requestAnimationFrame(c)};return s=window.requestAnimationFrame(c),()=>window.cancelAnimationFrame(s)},[e,t]),(0,V.useEffect)(()=>{let n=r.current;if(!n||!t)return;let i=t=>{let r=n.getBoundingClientRect();if(r.width<=0||r.height<=0)return;let i=(t.clientX-r.left)/r.width*e.canvas.width,a=(t.clientY-r.top)/r.height*e.canvas.height;e.handleWheel(i,a,t.deltaY)&&t.preventDefault()};return n.addEventListener(`wheel`,i,{passive:!1}),()=>n.removeEventListener(`wheel`,i)},[e,t]);let a=(t,n)=>{let i=r.current;if(!i)return null;let a=i.getBoundingClientRect();return a.width<=0||a.height<=0?null:{x:(t-a.left)/a.width*e.canvas.width,y:(n-a.top)/a.height*e.canvas.height}};return(0,H.jsx)(`div`,{className:`duo-fallback-shell${t?` is-visible`:``}${n?` is-fullscreen`:``}`,"aria-hidden":!t,children:(0,H.jsxs)(`div`,{className:`duo-fallback-frame`,children:[(0,H.jsx)(`span`,{className:`duo-fallback-hinge is-top`,"aria-hidden":`true`}),(0,H.jsx)(`span`,{className:`duo-fallback-hinge is-bottom`,"aria-hidden":`true`}),(0,H.jsx)(`canvas`,{ref:r,width:e.canvas.width,height:e.canvas.height,className:`duo-fallback-canvas`,onPointerDown:t=>{if(t.button!==0)return;let n=a(t.clientX,t.clientY);n&&e.startScrub(n.x,n.y)&&(i.current=!0,t.currentTarget.setPointerCapture(t.pointerId))},onPointerMove:t=>{let n=a(t.clientX,t.clientY);if(n){if(i.current){e.moveScrub(n.x);return}t.currentTarget.style.cursor=e.isInteractiveAt(n.x,n.y)?`pointer`:`default`}},onPointerUp:t=>{if(i.current){i.current=!1,e.endScrub(),t.currentTarget.hasPointerCapture(t.pointerId)&&t.currentTarget.releasePointerCapture(t.pointerId);return}let n=a(t.clientX,t.clientY);n&&e.handleTap(n.x,n.y)},onPointerCancel:()=>{i.current&&(i.current=!1,e.endScrub())}})]})})}var zf=`/audio/a-little-about-me.mp3`,Bf=124.9,Vf=[1,1.25,1.5,2],Hf=[.789,.672,.705,.604,.621,.618,.582,.582,.541,.675,1,.616,.611,.605,.6,.566,.518,.604,.597,.567,.539,.58,.565,.572,.555,.589,.557,.587,.553,.545,.542,.542,.69,.601,.594,.704,.699,.573,.717,.711,.663,.653,.594,.574];function Uf({dark:e}){let t=(0,V.useRef)(null),n=(0,V.useRef)(!1),r=(0,V.useRef)(null),i=(0,V.useRef)([]),a=(0,V.useRef)(!1),o=(0,V.useRef)(!1),s=(0,V.useRef)(!1),c=(0,V.useRef)(null),l=(0,V.useRef)(null),[u,d]=(0,V.useState)(!1),[f,p]=(0,V.useState)(!1),[m,h]=(0,V.useState)(0),[g,_]=(0,V.useState)(Bf),[v,y]=(0,V.useState)(0),[b,x]=(0,V.useState)(!1),[S,C]=(0,V.useState)(!0),[w,T]=(0,V.useState)(1),[E,D]=(0,V.useState)(!1);(0,V.useEffect)(()=>{if(!E)return;let e=document.body.style.overflow;document.body.style.overflow=`hidden`;let t=e=>{e.key===`Escape`&&D(!1)};return window.addEventListener(`keydown`,t),()=>{document.body.style.overflow=e,window.removeEventListener(`keydown`,t)}},[E]);let O=Vf[v],k=!u&&m===0,A=(0,V.useMemo)(()=>{if(k)return 4;for(let e=0;e<xf.length;e++)if(m<xf[e].end)return e;return xf.length-1},[m,k]);(0,V.useEffect)(()=>{let e=r.current,t=i.current[4];if(!e||!t)return;o.current=!0,e.scrollTop=Math.max(0,t.offsetTop-10);let n=window.setTimeout(()=>{o.current=!1},100);return()=>window.clearTimeout(n)},[]),(0,V.useEffect)(()=>{t.current&&(t.current.playbackRate=O)},[O]);let j=(0,V.useCallback)(e=>{let t=e.currentTime||0;for(let n=0;n<e.buffered.length;n++){let r=e.buffered.start(n),i=e.buffered.end(n);if(t>=r-.05&&t<=i+.05)return Math.max(0,i-t)}return 0},[]),M=(0,V.useCallback)((e,t=1.5)=>{if(e.readyState>=4)return!0;let n=Number.isFinite(e.duration)&&e.duration>0?e.duration:Bf,r=Math.max(0,n-(e.currentTime||0)),i=Math.min(t,Math.max(.25,r));return e.readyState>=3&&j(e)>=i},[j]),N=(0,V.useCallback)(()=>{let e=t.current;e&&n.current&&M(e,1.5)&&(n.current=!1,e.play().then(()=>{d(!0),p(!1)}).catch(()=>{d(!1),p(!1)}))},[M]),P=(0,V.useCallback)(()=>{let e=t.current;if(e){if(M(e,1.5)){n.current=!1,p(!1),e.play().then(()=>{d(!0),p(!1)}).catch(()=>{d(!1),p(!1)});return}n.current=!0,p(!0),e.paused||e.pause(),e.load()}},[M]);(0,V.useEffect)(()=>{if(!u)return;let e=0,r=()=>{let i=t.current;if(i){if(!M(i,.15)){n.current=!0,p(!0),d(!1),i.pause();return}h(i.currentTime)}e=window.requestAnimationFrame(r)};return e=window.requestAnimationFrame(r),()=>window.cancelAnimationFrame(e)},[u,M]);let F=(0,V.useCallback)((e,t=!0)=>{let n=r.current,a=i.current[e];if(!n||!a)return;let s=Math.max(0,a.offsetTop-n.clientHeight*.28);o.current=!0,n.scrollTo({top:s,behavior:t?`smooth`:`auto`}),window.setTimeout(()=>{o.current=!1},500)},[]);(0,V.useEffect)(()=>{u&&!s.current&&F(A,!0)},[A,u,F]);let ee=(0,V.useCallback)(()=>{let e=t.current;e&&(e.currentTime=0,h(0),s.current=!1,x(!1),F(0,!0),P())},[F,P]),te=(0,V.useCallback)(()=>{let e=t.current;if(e){if(e.paused&&!n.current){if(e.ended||e.currentTime>=(e.duration||Bf)-.2||e.currentTime===0){ee();return}s.current=!1,x(!1),P()}else n.current=!1,e.pause(),d(!1),p(!1)}},[ee,P]),I=(0,V.useCallback)((e,n)=>{let r=n.getBoundingClientRect();if(r.width<=0)return;let i=Math.max(0,Math.min(1,(e-r.left)/r.width))*(g||Bf);t.current&&(t.current.currentTime=i),h(i),s.current=!1,x(!1)},[g]),ne=Math.max(0,Math.min(1,m/(g||Bf)));return(0,H.jsxs)(`div`,{className:`mobile-story${e?` is-dark`:``}`,children:[(0,H.jsx)(`audio`,{ref:t,src:zf,preload:`auto`,onLoadedMetadata:e=>{Number.isFinite(e.currentTarget.duration)&&e.currentTarget.duration>0&&_(e.currentTarget.duration)},onPlay:()=>{let e=t.current;if(!e||!M(e,.35)){n.current=!0,p(!0),d(!1),e?.pause();return}d(!0),p(!1)},onPlaying:()=>{n.current=!1,d(!0),p(!1)},onWaiting:()=>{(!t.current?.paused||n.current)&&(n.current=!0,p(!0),d(!1),t.current?.pause())},onStalled:()=>{let e=t.current;e&&(!e.paused||n.current)&&!M(e,.35)&&(n.current=!0,p(!0),d(!1),e.pause())},onProgress:N,onCanPlay:()=>{N();let e=t.current;e&&!n.current&&M(e,.5)&&p(!1)},onCanPlayThrough:N,onSeeked:()=>{t.current&&h(t.current.currentTime),n.current&&N()},onPause:()=>{d(!1),n.current||p(!1)},onEnded:()=>{n.current=!1,d(!1),p(!1),x(!1)},onError:()=>{n.current=!1,d(!1),p(!1)}}),(0,H.jsx)(`div`,{className:`mobile-story-ring${E?` is-fullscreen`:``}`,children:(0,H.jsxs)(`div`,{className:`mobile-story-card`,children:[(0,H.jsxs)(`div`,{className:`mobile-story-head`,children:[(0,H.jsxs)(`div`,{className:`mobile-story-toprow`,children:[(0,H.jsx)(`h2`,{className:`mobile-story-title`,children:`A little About Me`}),(0,H.jsx)(`div`,{className:`mobile-story-topmeta`,children:(0,H.jsx)(`button`,{type:`button`,className:`mobile-story-speed`,onClick:()=>y(e=>(e+1)%Vf.length),"aria-label":`Playback speed ${O}x`,children:(0,H.jsxs)(`span`,{children:[O,`×`]})})})]}),(0,H.jsxs)(`div`,{className:`mobile-story-player`,children:[(0,H.jsx)(`button`,{type:`button`,className:`mobile-story-play`,onClick:te,"aria-busy":f,"aria-label":f?`Loading audio`:u?`Pause A Little About Me`:`Play A Little About Me`,children:f?(0,H.jsx)(`span`,{className:`mobile-story-spinner`,"aria-hidden":`true`}):u?(0,H.jsxs)(`svg`,{viewBox:`0 0 20 20`,"aria-hidden":`true`,children:[(0,H.jsx)(`rect`,{x:`5`,y:`4`,width:`3.6`,height:`12`,rx:`1`}),(0,H.jsx)(`rect`,{x:`11.4`,y:`4`,width:`3.6`,height:`12`,rx:`1`})]}):(0,H.jsx)(`svg`,{viewBox:`0 0 20 20`,"aria-hidden":`true`,children:(0,H.jsx)(`path`,{d:`M6.2 4.2 15.6 10l-9.4 5.8V4.2Z`})})}),(0,H.jsx)(`div`,{className:`mobile-story-wave`,role:`slider`,tabIndex:0,"aria-label":`Audio playback position`,"aria-valuemin":0,"aria-valuemax":Math.round(g),"aria-valuenow":Math.round(m),onPointerDown:e=>{a.current=!0;try{e.currentTarget.setPointerCapture(e.pointerId)}catch{}I(e.clientX,e.currentTarget)},onPointerMove:e=>{a.current&&I(e.clientX,e.currentTarget)},onPointerUp:e=>{a.current=!1;try{e.currentTarget.hasPointerCapture(e.pointerId)&&e.currentTarget.releasePointerCapture(e.pointerId)}catch{}},onPointerCancel:()=>{a.current=!1},children:Hf.map((e,t)=>(0,H.jsx)(`span`,{className:`mobile-story-bar${t/(Hf.length-1)<=ne?` is-played`:``}`,style:{height:`${Math.round(e*100)}%`}},t))})]})]}),(0,H.jsxs)(`div`,{className:`mobile-story-lyrics-wrap`,children:[(0,H.jsx)(`div`,{ref:r,className:`mobile-story-lyrics`,onScroll:()=>{if(o.current)return;let e=r.current;if(!e)return;if(k){l.current===null&&(l.current=e.scrollTop);let t=Math.abs(e.scrollTop-l.current);T(Math.max(0,Math.min(1,1-t/110))),c.current!==null&&window.clearTimeout(c.current),c.current=window.setTimeout(()=>{l.current=e.scrollTop,T(1)},2e3);return}let t=i.current[A];if(!t)return;let n=Math.max(0,t.offsetTop-e.clientHeight*.28),a=e.scrollTop-n,u=Math.abs(a)>e.clientHeight*.24;s.current=u,x(u),C(a>0)},children:xf.map((e,n)=>{let r=n===A,a=u?n<=A?`is-solid`:n===A+1?`is-near`:`is-far`:`is-solid`;return(0,H.jsx)(`p`,{ref:e=>{i.current[n]=e},className:`mobile-story-para ${a}`,children:e.words.map((e,n)=>{let i=u&&!f,a=r&&i&&m>=e.start&&m<e.end,o=a?Math.round(Math.max(0,Math.min(1,(m-e.start)/Math.max(.06,e.end-e.start)))*100):0,c=i?r?a?`mobile-word is-current`:m>=e.end?`mobile-word is-solid`:`mobile-word is-dim`:`mobile-word`:`mobile-word is-solid`;return(0,H.jsxs)(`span`,{className:c,style:a?{"--word-fill":`${o}%`}:void 0,onClick:()=>{t.current&&(t.current.currentTime=e.start),h(e.start),s.current=!1,x(!1),u||P()},children:[e.text,` `]},n)})},e.id)})}),!k&&b?(0,H.jsxs)(`button`,{type:`button`,className:`mobile-story-pill`,onClick:()=>{s.current=!1,x(!1),F(A,!0)},children:[(0,H.jsx)(`svg`,{viewBox:`0 0 16 16`,"aria-hidden":`true`,children:S?(0,H.jsx)(`path`,{d:`M8 12.5V3.5M4.5 7 8 3.5 11.5 7`}):(0,H.jsx)(`path`,{d:`M8 3.5v9M4.5 9 8 12.5 11.5 9`})}),`Now`]}):(!k||w>.04)&&(0,H.jsx)(`button`,{type:`button`,className:`mobile-story-pill`,style:k?{opacity:w,transform:`translateX(-50%) scale(${w})`}:void 0,onClick:te,children:u||f?(0,H.jsxs)(H.Fragment,{children:[(0,H.jsxs)(`svg`,{viewBox:`0 0 16 16`,"aria-hidden":`true`,children:[(0,H.jsx)(`rect`,{x:`4`,y:`3.5`,width:`2.8`,height:`9`,rx:`0.8`,fill:`currentColor`,stroke:`none`}),(0,H.jsx)(`rect`,{x:`9.2`,y:`3.5`,width:`2.8`,height:`9`,rx:`0.8`,fill:`currentColor`,stroke:`none`})]}),`Pause`]}):(0,H.jsxs)(H.Fragment,{children:[(0,H.jsx)(`svg`,{viewBox:`0 0 16 16`,"aria-hidden":`true`,children:(0,H.jsx)(`path`,{d:`M5 3.5 12.5 8 5 12.5V3.5Z`,fill:`currentColor`,stroke:`none`})}),`Play`]})}),(0,H.jsx)(`button`,{type:`button`,className:`mobile-story-fs-btn`,onClick:()=>D(e=>!e),"aria-pressed":E,"aria-label":E?`Exit fullscreen`:`Open fullscreen`,title:E?`Exit fullscreen`:`Fullscreen`,children:E?(0,H.jsx)(`svg`,{viewBox:`0 0 16 16`,"aria-hidden":`true`,children:(0,H.jsx)(`path`,{d:`M6 2.5V6H2.5M10 2.5V6h3.5M6 13.5V10H2.5M10 13.5V10h3.5`})}):(0,H.jsx)(`svg`,{viewBox:`0 0 16 16`,"aria-hidden":`true`,children:(0,H.jsx)(`path`,{d:`M2.5 6V2.5H6M13.5 6V2.5H10M2.5 10v3.5H6M13.5 10v3.5H10`})})})]})]})}),(0,H.jsxs)(`div`,{className:`mobile-story-dock`,"aria-label":`Quick actions`,children:[(0,H.jsxs)(`a`,{href:`/cv/Alatise_David_Professional_CV.pdf`,target:`_blank`,rel:`noreferrer`,className:`mobile-dock-item`,children:[(0,H.jsx)(`span`,{className:`mobile-dock-icon is-cv`,"aria-hidden":`true`,children:(0,H.jsxs)(`svg`,{viewBox:`0 0 40 40`,children:[(0,H.jsx)(`path`,{d:`M5 9.5A3.5 3.5 0 0 1 8.5 6h6.4c1.5 0 2.6.6 3.5 1.8.8 1 1.7 1.4 3 1.4h10.1A3.5 3.5 0 0 1 35 12.7v18.8A3.5 3.5 0 0 1 31.5 35h-23A3.5 3.5 0 0 1 5 31.5V9.5Z`,fill:`#3da5ec`}),(0,H.jsx)(`rect`,{x:`7`,y:`11.5`,width:`26`,height:`8`,rx:`2`,fill:`#fff`}),(0,H.jsx)(`rect`,{x:`5`,y:`14.5`,width:`30`,height:`20.5`,rx:`4.5`,fill:`url(#cvFolderGrad)`}),(0,H.jsx)(`defs`,{children:(0,H.jsxs)(`linearGradient`,{id:`cvFolderGrad`,x1:`0`,y1:`14`,x2:`0`,y2:`35`,gradientUnits:`userSpaceOnUse`,children:[(0,H.jsx)(`stop`,{offset:`0`,stopColor:`#72c9f9`}),(0,H.jsx)(`stop`,{offset:`1`,stopColor:`#319be5`})]})})]})}),(0,H.jsx)(`span`,{children:`My Resume`})]}),(0,H.jsxs)(`a`,{href:`https://wa.me/2349162825597`,target:`_blank`,rel:`noreferrer`,className:`mobile-dock-item`,children:[(0,H.jsx)(`span`,{className:`mobile-dock-icon is-wa`,"aria-hidden":`true`,children:(0,H.jsxs)(`svg`,{viewBox:`0 0 427 427`,children:[(0,H.jsx)(`defs`,{children:(0,H.jsxs)(`linearGradient`,{id:`waGrad`,x1:`0`,y1:`0`,x2:`0`,y2:`427`,gradientUnits:`userSpaceOnUse`,children:[(0,H.jsx)(`stop`,{offset:`0`,stopColor:`#06853a`}),(0,H.jsx)(`stop`,{offset:`1`,stopColor:`#4ac14b`})]})}),(0,H.jsx)(`path`,{d:`M356.46,427H70.54c-38.8,0-70.54-31.74-70.54-70.54V70.54C0,31.74,31.74,0,70.54,0h285.91c38.8,0,70.54,31.74,70.54,70.54v285.91c0,38.8-31.74,70.54-70.54,70.54Z`,fill:`url(#waGrad)`}),(0,H.jsx)(`path`,{d:`M359.08,209.76c0,78.32-63.99,141.82-142.92,141.82-25.07,0-48.62-6.4-69.09-17.65l-79.14,25.15,25.8-76.09c-13.02-21.38-20.5-46.44-20.5-73.23,0-78.33,63.99-141.83,142.93-141.83,78.93,0,142.92,63.5,142.92,141.83h0ZM216.15,90.51c-66.28,0-120.17,53.48-120.17,119.24,0,26.08,8.5,50.25,22.89,69.91l-15.01,44.28,46.17-14.67c18.97,12.45,41.7,19.71,66.12,19.71,66.25,0,120.16-53.49,120.16-119.23,0-65.76-53.91-119.24-120.16-119.24h0ZM288.33,242.42c-.89-1.45-3.22-2.32-6.71-4.06-3.51-1.73-20.74-10.15-23.95-11.31-3.21-1.16-5.56-1.74-7.88,1.73-2.34,3.48-9.05,11.31-11.1,13.63-2.04,2.32-4.08,2.61-7.58.87-3.51-1.73-14.8-5.42-28.18-17.25-10.41-9.23-17.44-20.6-19.49-24.08-2.03-3.47-.2-5.35,1.53-7.09,1.58-1.56,3.51-4.06,5.26-6.08,1.76-2.04,2.34-3.49,3.51-5.81,1.17-2.32.59-4.34-.3-6.08-.87-1.73-7.88-18.84-10.8-25.81-2.9-6.95-5.83-6.69-7.88-6.69s-5.82.61-5.82.61c0,0-7.02.87-10.23,4.35-3.21,3.47-12.26,11.89-12.26,28.98s12.54,33.64,14.29,35.95c1.76,2.32,24.23,38.57,59.85,52.49,35.62,13.91,35.62,9.27,42.05,8.69,6.41-.57,20.72-8.4,23.65-16.52,2.92-8.12,2.92-15.09,2.05-16.53h0Z`,fill:`#fff`})]})}),(0,H.jsx)(`span`,{children:`WhatsApp`})]}),(0,H.jsxs)(`a`,{href:`mailto:hello@idavid.dev`,className:`mobile-dock-item`,children:[(0,H.jsx)(`span`,{className:`mobile-dock-icon is-mail`,"aria-hidden":`true`,children:(0,H.jsxs)(`svg`,{viewBox:`0 0 40 40`,children:[(0,H.jsx)(`defs`,{children:(0,H.jsxs)(`linearGradient`,{id:`mailGrad`,x1:`0`,y1:`0`,x2:`0`,y2:`40`,gradientUnits:`userSpaceOnUse`,children:[(0,H.jsx)(`stop`,{offset:`0`,stopColor:`#5ac8fa`}),(0,H.jsx)(`stop`,{offset:`1`,stopColor:`#0a84ff`})]})}),(0,H.jsx)(`rect`,{width:`40`,height:`40`,rx:`10`,fill:`url(#mailGrad)`}),(0,H.jsx)(`rect`,{x:`8.5`,y:`12`,width:`23`,height:`16`,rx:`3`,fill:`#fff`}),(0,H.jsx)(`path`,{d:`M10 13.8 20 21.2l10-7.4`,fill:`none`,stroke:`#0a84ff`,strokeWidth:`1.9`,strokeLinecap:`round`,strokeLinejoin:`round`})]})}),(0,H.jsx)(`span`,{children:`Mail`})]}),(0,H.jsxs)(`button`,{type:`button`,className:`mobile-dock-item`,onClick:()=>document.getElementById(`built`)?.scrollIntoView({behavior:`smooth`}),children:[(0,H.jsx)(`span`,{className:`mobile-dock-icon is-work`,"aria-hidden":`true`,children:(0,H.jsxs)(`svg`,{viewBox:`0 0 40 40`,children:[(0,H.jsx)(`rect`,{width:`40`,height:`40`,rx:`10`,fill:e?`#2c2c2e`:`#1d1d1f`}),(0,H.jsx)(`rect`,{x:`11`,y:`10`,width:`18`,height:`12`,rx:`3`,fill:`none`,stroke:`#fff`,strokeWidth:`1.8`}),(0,H.jsx)(`path`,{d:`M20 25v6M16.5 28 20 31.5 23.5 28`,fill:`none`,stroke:`#fff`,strokeWidth:`1.8`,strokeLinecap:`round`,strokeLinejoin:`round`})]})}),(0,H.jsx)(`span`,{children:`My Works`})]})]}),(0,H.jsx)(tf,{sectionId:`top`,targetId:`built`,label:`Scroll down to projects I have built`})]})}var Wf=`modulepreload`,Gf=function(e){return`/`+e},Kf={},qf=function(e,t,n){let r=Promise.resolve();if(t&&t.length>0){let e=document.getElementsByTagName(`link`),i=document.querySelector(`meta[property=csp-nonce]`),a=i?.nonce||i?.getAttribute(`nonce`);function o(e){return Promise.all(e.map(e=>Promise.resolve(e).then(e=>({status:`fulfilled`,value:e}),e=>({status:`rejected`,reason:e}))))}function s(e){return import.meta.resolve?import.meta.resolve(e):new URL(e,import.meta.url).href}r=o(t.map(t=>{if(t=Gf(t,n),t=s(t),t in Kf)return;Kf[t]=!0;let r=t.endsWith(`.css`);for(let n=e.length-1;n>=0;n--){let i=e[n];if(i.href===t&&(!r||i.rel===`stylesheet`))return}let i=document.createElement(`link`);if(i.rel=r?`stylesheet`:Wf,r||(i.as=`script`),i.crossOrigin=``,i.href=t,a&&i.setAttribute(`nonce`,a),document.head.appendChild(i),r)return new Promise((e,n)=>{i.addEventListener(`load`,e),i.addEventListener(`error`,()=>n(Error(`Unable to preload CSS for ${t}`)))})}))}function i(e){let t=new Event(`vite:preloadError`,{cancelable:!0});if(t.payload=e,window.dispatchEvent(t),!t.defaultPrevented)throw e}return r.then(t=>{for(let e of t||[])e.status===`rejected`&&i(e.reason);return e().catch(i)})},Jf=(0,V.lazy)(()=>qf(()=>import(`./PhoneDevice-Bc9dhK_5.js`).then(e=>({default:e.PhoneDevice})),__vite__mapDeps([0,1,2,3]))),Yf=[{id:`careerflow`,title:`Careerflow`,subtitle:`AI Resume & Application Tailoring Workspace`,description:`An AI-powered job application workspace built with Next.js, Supabase, and OpenAI, parsing uploaded PDF/DOCX CVs, matching requirements against job descriptions, and drafting role-specific resumes and cover letters without inventing experience.`,stack:[`Next.js`,`TypeScript`,`React`,`REST APIs`,`AI agent workflows`],type:`Full-Stack · AI`,url:`https://idavid.dev/careerflow`},{id:`youtube-downloader`,title:`YTDL: YouTube Downloader`,subtitle:`FastAPI · yt-dlp · FFmpeg on VPS`,description:`Full-stack YouTube video and audio extractor backed by a Python FastAPI + yt-dlp + FFmpeg worker running on a dedicated VPS, streaming 1080p/4K MP4 and 192kbps MP3 directly to the browser.`,stack:[`Python`,`FastAPI`,`REST APIs`,`TypeScript`,`React`],type:`Media utility`,url:`https://idavid.dev/youtube`},{id:`classbridge`,title:`Oakridge Portal`,subtitle:`Secondary School Portal · Student, Parent & Teacher Views`,description:`A secondary school portal for class groups, subject results, attendance, timetables, assignments, and communication between students, parents, teachers, and the principal.`,stack:[`TypeScript`,`React`,`Python`,`REST API`,`CSS`,`Motion`],type:`SaaS Portal`,url:`https://idavid.dev/schoolportal`},{id:`dash-3d`,title:`Dash 3D`,subtitle:`3D Arcade Highway Racer · Three.js & WebGL`,description:`A lightweight 3D reimagining of the OutRun-inspired Dash highway racer featuring a sculpted 3D sports coupe, curved and hilly procedural tarmac, 3-lane traffic, nitro boost, dynamic skies, and procedural Web Audio engine synthesis.`,stack:[`Three.js`,`Motion`,`WebGL`,`TypeScript`,`React`],type:`3D WebGL Game`,url:`https://idavid.dev/dash`},{id:`soundwave`,title:`Soundwave`,subtitle:`Music streaming · Live audio & playlists`,description:`A live music streaming web application with curated playlists, real-time artist & track search, liked songs persistence, and a persistent audio player with shuffle, repeat, and seek controls.`,stack:[`TypeScript`,`React`,`Motion`,`HTML`,`CSS`,`API integration`],type:`Web application`,url:`https://idavid.dev/soundwave`},{id:`growli`,title:`Growli`,subtitle:`iOS plant care companion · AI diagnosis`,description:`An intelligent plant care mobile experience featuring AI-powered diagnosis, species identification, daily care routines, and a light meter built for practical, ongoing plant maintenance.`,stack:[`React Native`,`Expo`,`OpenAI Moderation API`,`AI agent workflows`],type:`Mobile application`,url:`https://www.getgrowli.app/`},{id:`dice-simulator`,title:`RollCraft 3D`,subtitle:`3D Dice Rolling Simulator · Three.js & Motion`,description:`A real-time 3D WebGL 6-sided dice rolling simulator with custom rigid-body physics, felt & wall collisions, synthesized Web Audio clatter, material presets, and session roll analytics.`,stack:[`Three.js`,`Motion`,`WebGL`,`TypeScript`,`React`],type:`3D WebGL Studio`,url:`https://idavid.dev/dice`},{id:`invoice-generator`,title:`Invoice Generator`,subtitle:`Python Invoice Generator · Decimal & PDF Engine`,description:`A clean, interactive invoice studio backed by a Python REST API, supporting logo uploads, customizable header designs, multi-currency billing, flexible %/flat tax & discounts, and pure-Python binary PDF generation.`,stack:[`Python`,`REST APIs`,`TypeScript`,`React`,`HTML`,`CSS`],type:`SaaS Tool · Python`,url:`https://idavid.dev/invoiceGenerator`},{id:`qr-studio`,title:`QR Studio`,subtitle:`Python Vector QR Encoder · ISO/IEC 18004`,description:`A customizable QR code studio powered by a zero-dependency Python Reed-Solomon encoder, supporting URL, Wi-Fi, vCard, and Email payloads with styled modules, gradients, center logo cutouts, and SVG/PNG exports.`,stack:[`Python`,`REST APIs`,`TypeScript`,`React`,`HTML`,`CSS`],type:`SaaS Tool · Python`,url:`https://idavid.dev/qr`},{id:`sydhustle`,title:`sydHustle`,subtitle:`Service marketplace · iOS, Android & Backend`,description:`A two-sided mobile marketplace for getting tasks done and finding paid work: post requests, discover skilled providers nearby, chat in-app, moderate content, and settle payments through an integrated wallet.`,stack:[`React Native`,`Expo`,`Node.js`,`Express`,`REST APIs`,`Webhooks`,`OpenAI Moderation API`],type:`Live marketplace`,url:`https://sydhustle.com`},{id:`homerun`,title:`Homerun`,subtitle:`Cross-platform mobile app · Product engineering`,description:`End-to-end mobile product experience with intuitive user flows, deliberate visual hierarchy, and clean API integrations tailored to how real users complete core daily tasks.`,stack:[`Flutter`,`REST APIs`,`API integration`],type:`Mobile application`,url:`https://idavid.dev/homerun`},{id:`stakewell`,title:`Stakewell`,subtitle:`Prediction markets & Python quant forecaster`,description:`A real-time prediction market and quantitative forecasting platform powered by Python, combining live Polymarket YES/NO odds, interactive USDC order tickets, and 90-day Bear/Base/Bull volatility cones.`,stack:[`Python`,`REST APIs`,`TypeScript`,`React`,`Motion`,`API integration`],type:`Web3 · Quant`,url:`https://idavid.dev/stakewell`},{id:`campingplan`,title:`CampingPlan`,subtitle:`Outdoor trip planner · Live weather & gear`,description:`An interactive outdoor trip planner combining real-time 7-day park weather forecasts, trail & campsite maps, day-by-day itineraries, and smart weather-aware packing checklists.`,stack:[`TypeScript`,`React`,`HTML`,`CSS`,`REST APIs`,`API integration`,`Motion`],type:`Web application`,url:`https://idavid.dev/campingplan`},{id:`gooey-text`,title:`Gooey Text`,subtitle:`Interactive typography · Fluid WebGL motion`,description:`An interactive typography experiment exploring fluid, morphing letterforms, combining creative shader motion with smooth 60fps front-end engineering.`,stack:[`HTML`,`CSS`,`Three.js`,`Motion`,`WebGL`],type:`Creative engineering`,url:`https://idavid.dev/gooey-text`},{id:`web-dashboard`,title:`Mamba.app`,subtitle:`TikTok Shop analytics · Profit reporting`,description:`An analytics dashboard for TikTok Shop sellers to track gross merchandise value, net profit, order trends, and creator campaign performance.`,stack:[`TypeScript`,`React`,`Next.js`,`REST APIs`],type:`E-commerce analytics`,url:`https://mamba.app`},{id:`events-guide`,title:`LUMO-lumaReplica`,subtitle:`Delightful events platform · Luma replica`,description:`A Luma-inspired event hosting and community discovery platform featuring floating event posters, global communities, category browsing, live event creation, one-click RSVP passes, and .ics calendar exports.`,stack:[`TypeScript`,`React`,`Next.js`,`HTML`,`CSS`],type:`Discovery platform`,url:`https://idavid.dev/eventguide`},{id:`video-converter`,title:`LocalMux: MKV to MP4`,subtitle:`100% local in-browser video converter · WebAssembly`,description:`Privacy-first client-side video converter powered by FFmpeg WebAssembly in a Web Worker. Remuxes MKV, WebM, MOV, and AVI streams to MP4 losslessly on-device so videos never leave your browser.`,stack:[`TypeScript`,`React`,`Vite`,`HTML`,`CSS`],type:`Browser utility`,url:`https://idavid.dev/videoconverter`}],Xf=`JavaScript,React,Next.js,HTML,CSS,TypeScript,React Native,Expo,Flutter,Node.js,Express,PHP,Python,FastAPI,Flask,Django,REST APIs,API integration,Webhooks,Three.js,Motion,WebGL,Vite,Git,GitHub,Claude Code,OpenAI Moderation API,AI agent workflows`.split(`,`),Zf=[{name:`TypeScript · React · Next.js`,tools:[`TypeScript`,`React`,`Next.js`],priority:[`classbridge`,`web-dashboard`,`events-guide`,`careerflow`]},{name:`Node.js · Express · API Integration`,tools:[`Node.js`,`Express`,`API integration`],priority:[`stakewell`,`sydhustle`,`campingplan`,`soundwave`,`homerun`]},{name:`React Native · Expo · Flutter`,tools:[`React Native`,`Expo`,`Flutter`],priority:[`growli`,`homerun`,`sydhustle`]},{name:`Three.js · Motion · WebGL`,tools:[`Three.js`,`Motion`,`WebGL`],priority:[`dash-3d`,`dice-simulator`,`gooey-text`,`soundwave`]},{name:`Python · FastAPI · Flask · Django`,tools:[`Python`,`FastAPI`,`Flask`,`Django`],priority:[`youtube-downloader`,`invoice-generator`,`qr-studio`,`stakewell`,`classbridge`]},{name:`HTML · CSS · JavaScript`,tools:[`HTML`,`CSS`,`JavaScript`],priority:[`events-guide`,`soundwave`,`gooey-text`,`campingplan`]},{name:`REST APIs · Webhooks · PHP`,tools:[`REST APIs`,`Webhooks`,`PHP`],priority:[`campingplan`,`careerflow`,`sydhustle`,`stakewell`,`homerun`]},{name:`AI Engineering · OpenAI · Agents`,tools:[`OpenAI Moderation API`,`AI agent workflows`],priority:[`careerflow`,`growli`,`sydhustle`]}];function Qf(e){return[...Yf.filter(t=>e.tools.some(e=>t.stack.includes(e)))].sort((t,n)=>{let r=e.priority.indexOf(t.id),i=e.priority.indexOf(n.id);return r!==-1&&i!==-1?r-i:r===-1?i===-1?0:1:-1})}function $f(){let{progress:e,setValue:t,goTo:n}=Qd(),[r,i]=(0,V.useState)(e.get()>=.5),[a,o]=(0,V.useState)(()=>Math.round(e.get()*180)),s=(0,V.useRef)(null),c=(0,V.useRef)({active:!1}),l=Ka(e,[0,1],[`0%`,`100%`]),u=Ka(e,[0,1],[0,1]);Ha(e,`change`,e=>{i(e>=.5),o(Math.round(Math.max(0,Math.min(1,e))*180))});let d=e=>{let t=s.current?.getBoundingClientRect();return!t||t.width<=0?0:Math.max(0,Math.min(1,(e-t.left)/t.width))};return(0,H.jsxs)(`div`,{className:`duo-hinge-dock`,role:`group`,"aria-label":`iPhone Duo fold control`,children:[(0,H.jsxs)(`div`,{className:`duo-hinge-bar`,children:[(0,H.jsxs)(`button`,{type:`button`,className:`duo-hinge-btn${r?``:` is-active`}`,"aria-pressed":!r,onClick:e=>n(0,e.detail===0),children:[(0,H.jsx)(`span`,{className:`duo-mode-icon duo-mode-icon-closed`,"aria-hidden":`true`}),(0,H.jsx)(`span`,{children:`Closed`})]}),(0,H.jsxs)(`div`,{ref:s,className:`duo-hinge-track`,role:`slider`,tabIndex:0,"aria-label":`Fold angle`,"aria-valuemin":0,"aria-valuemax":180,"aria-valuenow":a,"aria-valuetext":`${a} degrees open`,onPointerDown:e=>{e.button===0&&(c.current.active=!0,e.currentTarget.setPointerCapture(e.pointerId),t(d(e.clientX)))},onPointerMove:e=>{c.current.active&&t(d(e.clientX))},onPointerUp:e=>{c.current.active&&(c.current.active=!1,e.currentTarget.hasPointerCapture(e.pointerId)&&e.currentTarget.releasePointerCapture(e.pointerId))},onPointerCancel:()=>{c.current.active=!1},onKeyDown:r=>{r.key===`ArrowRight`||r.key===`ArrowUp`?(r.preventDefault(),t(e.get()+.08)):r.key===`ArrowLeft`||r.key===`ArrowDown`?(r.preventDefault(),t(e.get()-.08)):r.key===`Home`?(r.preventDefault(),n(0,!0)):r.key===`End`&&(r.preventDefault(),n(1,!0))},children:[(0,H.jsx)(`span`,{className:`duo-hinge-rail`,"aria-hidden":`true`,children:(0,H.jsx)(So.span,{className:`duo-hinge-fill`,style:{scaleX:u}})}),(0,H.jsxs)(`span`,{className:`duo-hinge-ticks`,"aria-hidden":`true`,children:[(0,H.jsx)(`i`,{}),(0,H.jsx)(`i`,{}),(0,H.jsx)(`i`,{}),(0,H.jsx)(`i`,{}),(0,H.jsx)(`i`,{})]}),(0,H.jsx)(So.span,{className:`duo-hinge-knob`,"aria-hidden":`true`,style:{left:l}})]}),(0,H.jsxs)(`button`,{type:`button`,className:`duo-hinge-btn${r?` is-active`:``}`,"aria-pressed":r,onClick:e=>n(1,e.detail===0),children:[(0,H.jsx)(`span`,{className:`duo-mode-icon duo-mode-icon-open`,"aria-hidden":`true`}),(0,H.jsx)(`span`,{children:`Open`})]})]}),(0,H.jsxs)(`p`,{className:`duo-hinge-readout`,"aria-hidden":`true`,children:[(0,H.jsxs)(`span`,{children:[a,`°`]}),` · `,a===0?`Folded`:a===180?`Fully open`:`Unfolding`,` · Drag phone or slide`]}),(0,H.jsx)(tf,{sectionId:`top`,targetId:`built`,label:`Scroll down to projects I have built`})]})}function ep({active:e}){let{toggle:t}=Qd(),n=(0,V.useRef)(!1),r=(0,V.useRef)(t);return r.current=t,(0,V.useEffect)(()=>{if(!e||n.current)return;n.current=!0;let t=window.setTimeout(()=>r.current(),120);return()=>window.clearTimeout(t)},[e]),null}var tp={open:`/sounds/UIAlert.mp3`,closed:`/sounds/UIClick.mp3`};function np(){if(!(typeof window>`u`))return window.AudioContext??window.webkitAudioContext}function rp({onSelect:e}){return(0,H.jsxs)(`div`,{className:`nav-dropdown-menu`,role:`menu`,"aria-label":`Contact options`,children:[(0,H.jsxs)(`a`,{role:`menuitem`,href:`mailto:hello@idavid.dev`,onClick:e,children:[(0,H.jsx)(`span`,{children:`Mail`}),(0,H.jsx)(`small`,{children:`hello@idavid.dev`})]}),(0,H.jsxs)(`a`,{role:`menuitem`,href:`https://wa.me/2349162825597`,target:`_blank`,rel:`noreferrer`,onClick:e,children:[(0,H.jsx)(`span`,{children:`WhatsApp`}),(0,H.jsx)(`small`,{children:`↗`})]}),(0,H.jsxs)(`a`,{role:`menuitem`,href:`https://t.me/iamdaviid`,target:`_blank`,rel:`noreferrer`,onClick:e,children:[(0,H.jsx)(`span`,{children:`Telegram`}),(0,H.jsx)(`small`,{children:`↗`})]}),(0,H.jsxs)(`a`,{role:`menuitem`,href:`https://www.linkedin.com/in/idevdavid`,target:`_blank`,rel:`noreferrer`,onClick:e,children:[(0,H.jsx)(`span`,{children:`LinkedIn`}),(0,H.jsx)(`small`,{children:`↗`})]})]})}function ip(){let[e,t]=(0,V.useState)(!1),[n,r]=(0,V.useState)(()=>typeof window<`u`&&window.matchMedia(`(max-width: 800px)`).matches),[i,a]=(0,V.useState)(!1),o=(0,V.useRef)(null),[s,c]=(0,V.useState)(null),l=(0,V.useRef)(null),u=(0,V.useRef)(null),d=(0,V.useRef)(null),f=(0,V.useCallback)(e=>{d.current!==null&&(window.clearTimeout(d.current),d.current=null),c(e)},[]),p=(0,V.useCallback)(()=>{d.current!==null&&window.clearTimeout(d.current),d.current=window.setTimeout(()=>{d.current=null,c(null)},120)},[]),[m,h]=(0,V.useState)(null),[g,_]=(0,V.useState)(null),[v,y]=(0,V.useState)(null),[b,x]=(0,V.useState)(null),[S,C]=(0,V.useState)(()=>new Date),[w,T]=(0,V.useState)(``),E=(0,V.useRef)(null),[D,O]=(0,V.useState)(!1),[k,A]=(0,V.useState)(!1),[j,M]=(0,V.useState)(!1),[N,P]=(0,V.useState)(!1),F=(()=>{if(typeof window>`u`)return!1;if(document.wasDiscarded)return!0;try{if(window.sessionStorage.getItem(`idavid-hello-seen`)===`1`||document.referrer&&new URL(document.referrer).origin===window.location.origin)return!0}catch{}return!1})(),[ee,te]=(0,V.useState)(F),I=(0,V.useRef)(null);!I.current&&typeof document<`u`&&(I.current=Lf(()=>{M(!1),document.getElementById(`contact`)?.scrollIntoView({behavior:`smooth`})},()=>M(e=>!e)));let[ne,L]=(0,V.useState)(F),[R,re]=(0,V.useState)(!F),[ie,ae]=(0,V.useState)(!0),[oe,z]=(0,V.useState)(!1),se=(0,V.useRef)(!0);se.current=ie;let ce=(0,V.useRef)(!1);ce.current=oe;let[le,ue]=(0,V.useState)(()=>Math.floor(Date.now()/6e4)),[de,fe]=(0,V.useState)(null),[pe,me]=(0,V.useState)(``),[he,ge]=(0,V.useState)(``),_e=(0,V.useRef)(null),ve=(0,V.useRef)({}),ye=(0,V.useRef)({}),be=(0,V.useRef)({}),xe=(0,V.useRef)(null),Se=(0,V.useRef)(`closed`),Ce=(0,V.useCallback)(()=>{let e=xe.current;if(e){xe.current=null;try{e.stop()}catch{}e.disconnect()}},[]),we=(0,V.useCallback)(()=>{if(_e.current&&_e.current.state!==`closed`)return _e.current;let e=np();if(!e)return null;let t=new e;return _e.current=t,t},[]),B=(0,V.useCallback)(e=>{let t=ye.current[e];if(t)return Promise.resolve(t);let n=be.current[e];if(n)return n;let r=(async()=>{let t=we();if(!t)return null;let n=ve.current[e];if(!n){let t=await fetch(tp[e]);if(!t.ok)return null;n=await t.arrayBuffer(),ve.current[e]=n}let r=await t.decodeAudioData(n.slice(0));return t.state===`closed`||_e.current!==t?null:(ye.current[e]=r,r)})().catch(()=>null).finally(()=>{delete be.current[e]});return be.current[e]=r,r},[we]),Te=(0,V.useCallback)((e,t)=>{Ce();let n=e.createBufferSource();n.buffer=t,n.connect(e.destination),xe.current=n,n.onended=()=>{xe.current===n&&(xe.current=null),n.disconnect()},n.start(0,0,Math.min(2,t.duration))},[Ce]),Ee=(0,V.useCallback)((e,t=!1)=>{if(!se.current&&!t)return;let n=we();if(!n)return;let r=ye.current[e];if(n.state===`running`&&r){z(!1),Te(n,r);return}if(n.state!==`running`){n.resume().then(()=>{n.state===`running`?(z(!1),t&&B(e).then(e=>{e&&n.state===`running`&&Te(n,e)})):z(!0)}).catch(()=>z(!0));return}B(e).then(e=>{(se.current||t)&&e&&n.state===`running`&&(z(!1),Te(n,e))})},[B,we,Te]),De=(0,V.useCallback)(e=>{if(I.current?.setOpen(e>=.5),e>.001&&e<.999){Se.current=null;return}let t=e>=.999?`open`:`closed`;Se.current!==t&&(Se.current=t,Ee(t))},[Ee]),Oe=(0,V.useCallback)(()=>{if(se.current&&!ce.current){ae(!1),z(!1),Ce();return}ae(!0);let e=we();e&&e.state===`suspended`?e.resume().then(()=>{e.state===`running`&&z(!1)}).catch(()=>void 0):e&&e.state===`running`&&z(!1),B(`open`),B(`closed`)},[B,we,Ce]);(0,V.useEffect)(()=>{for(let e of[`open`,`closed`])B(e)},[B]),(0,V.useEffect)(()=>{let e=e=>{if(!se.current)return;let t=e.target;if(t instanceof Element&&t.closest(`[data-sound-toggle]`))return;let n=we();n&&n.state!==`running`&&n.resume().then(()=>{n.state===`running`&&z(!1)}).catch(()=>void 0)},t={capture:!0,passive:!0};return window.addEventListener(`pointerdown`,e,t),window.addEventListener(`touchstart`,e,t),window.addEventListener(`keydown`,e,t),()=>{window.removeEventListener(`pointerdown`,e,t),window.removeEventListener(`touchstart`,e,t),window.removeEventListener(`keydown`,e,t)}},[we,Ee]),(0,V.useEffect)(()=>()=>{Ce(),be.current={},ye.current={};let e=_e.current;_e.current=null,e&&e.state!==`closed`&&e.close().catch(()=>void 0)},[Ce]),(0,V.useEffect)(()=>{let e=!0;return Fd().then(t=>{e&&fe(t)}),()=>{e=!1}},[]),(0,V.useEffect)(()=>{if(R)return;ue(Math.floor(Date.now()/6e4));let e=window.setInterval(()=>ue(Math.floor(Date.now()/6e4)),15e3);return()=>window.clearInterval(e)},[R]),(0,V.useEffect)(()=>{let t=le*6e4,[n,r]=de??[null,null];I.current?.setDark(e),I.current?.setAvatar(r),me(zd(t,n,r,e)),ge(Yd(t,e))},[le,de,e]),(0,V.useEffect)(()=>{if(I.current?.setFullscreen(j),!j)return;let e=document.body.style.overflow;document.body.style.overflow=`hidden`;let t=e=>{e.key===`Escape`&&M(!1)};return window.addEventListener(`keydown`,t),()=>{document.body.style.overflow=e,window.removeEventListener(`keydown`,t)}},[j]),(0,V.useEffect)(()=>()=>{I.current?.dispose(),I.current=null},[]),(0,V.useEffect)(()=>{n||(qf(()=>import(`./PhoneDevice-Bc9dhK_5.js`),__vite__mapDeps([0,1,2,3])),fetch(`/models/iphone-duo.glb`).catch(()=>void 0))},[n]),(0,V.useEffect)(()=>{if(n||D)return;let e=window.setTimeout(()=>A(!0),3e3);return()=>window.clearTimeout(e)},[n,D]),(0,V.useEffect)(()=>{if(!ee)return;L(!0);let e=window.setTimeout(()=>re(!1),220);return()=>window.clearTimeout(e)},[ee]),(0,V.useEffect)(()=>{let e=window.matchMedia(`(max-width: 800px)`),t=()=>{r(e.matches),e.matches||a(!1)};return t(),e.addEventListener(`change`,t),()=>e.removeEventListener(`change`,t)},[]),(0,V.useEffect)(()=>{if(!i)return;let e=e=>{o.current&&!o.current.contains(e.target)&&a(!1)},t=e=>{e.key===`Escape`&&a(!1)};return window.addEventListener(`pointerdown`,e),window.addEventListener(`keydown`,t),()=>{window.removeEventListener(`pointerdown`,e),window.removeEventListener(`keydown`,t)}},[i]),(0,V.useEffect)(()=>{if(!s)return;let e=e=>{let t=e.target,n=l.current?.contains(t),r=u.current?.contains(t);!n&&!r&&c(null)},t=e=>{e.key===`Escape`&&c(null)};return window.addEventListener(`pointerdown`,e),window.addEventListener(`keydown`,t),()=>{window.removeEventListener(`pointerdown`,e),window.removeEventListener(`keydown`,t)}},[s]),(0,V.useEffect)(()=>{if(!g&&!v)return;let e=e=>{if(e.key===`Escape`)_(null),y(null);else if(v&&(e.key===`ArrowLeft`||e.key===`ArrowRight`)){let t=Zf.find(e=>e.name===v),n=t?Qf(t):[];if(n.length>1){e.preventDefault();let t=(Math.max(0,n.findIndex(e=>e.id===b))+(e.key===`ArrowRight`?1:-1)+n.length)%n.length;x(n[t].id)}}};return window.addEventListener(`keydown`,e),()=>window.removeEventListener(`keydown`,e)},[g,v,b]),(0,V.useEffect)(()=>{if(g!==`time`)return;let e=()=>C(new Date);e();let t=window.setInterval(e,1e3);return()=>window.clearInterval(t)},[g]),(0,V.useEffect)(()=>{if(g!==`search`)return;let e=window.setTimeout(()=>E.current?.focus(),40);return()=>window.clearTimeout(e)},[g]);let ke=(0,V.useCallback)(()=>{try{window.sessionStorage.setItem(`idavid-hello-seen`,`1`)}catch{}te(!0)},[]),Ae=[`campingplan`,`gooey-text`,`events-guide`,`dash-3d`,`growli`,`dice-simulator`,`soundwave`,`video-converter`,`youtube-downloader`].map(e=>Yf.find(t=>t.id===e)).filter(e=>!!e),je=Zf.find(e=>e.name===m),Me=je?Qf(je):Ae,Ne=Zf.find(e=>e.name===v),Pe=Ne?Qf(Ne):[],Fe=Math.max(0,Pe.findIndex(e=>e.id===b)),Ie=e=>{if(!Pe.length)return;let t=(Fe+e+Pe.length)%Pe.length;x(Pe[t].id)},Le=w.trim().toLocaleLowerCase(),Re=Le?[...Yf.filter(e=>`${e.title} ${e.subtitle} ${e.description} ${e.type} ${e.stack.join(` `)}`.toLocaleLowerCase().includes(Le)).map(e=>({title:e.title,detail:`${e.type} · ${e.stack.slice(0,3).join(`, `)}`,target:e.id,kind:`Project`})),...Xf.filter(e=>e.toLocaleLowerCase().includes(Le)).map(e=>({title:e,detail:`${Yf.filter(t=>t.stack.includes(e)).length} associated projects`,target:`skills`,kind:`Skill`})),...[{title:`Work`,detail:`Selected projects and experience`,target:`work`,kind:`Section`},{title:`Expertise`,detail:`Languages and technologies`,target:`skills`,kind:`Section`},{title:`Contact`,detail:`Start a conversation`,target:`contact`,kind:`Section`},{title:`David - Software Engineer`,detail:`Independent software engineer`,target:`contact`,kind:`Profile`},{title:`Email`,detail:`hello@idavid.dev`,target:`mailto:hello@idavid.dev`,kind:`Link`},{title:`LinkedIn`,detail:`Professional profile`,target:`https://www.linkedin.com/in/idevdavid`,kind:`Link`},{title:`GitHub`,detail:`Code and repositories`,target:`https://github.com/ozoneeT`,kind:`Link`},{title:`WhatsApp`,detail:`Message David`,target:`https://wa.me/2349162825597`,kind:`Link`},{title:`Telegram`,detail:`Direct message @iamdaviid`,target:`https://t.me/iamdaviid`,kind:`Link`},{title:`Spotify`,detail:`Spotify profile`,target:`https://open.spotify.com/`,kind:`Link`},{title:`X`,detail:`Social profile`,target:`https://x.com/`,kind:`Link`}].filter(e=>`${e.title} ${e.detail}`.toLocaleLowerCase().includes(Le))].slice(0,12):[],ze=(e,t,n)=>{if(_(null),t===`Link`){e.startsWith(`mailto:`)?window.location.href=e:window.open(e,`_blank`,`noopener,noreferrer`);return}t===`Skill`?h(n):e===`work`&&h(null),window.setTimeout(()=>document.getElementById(e)?.scrollIntoView({behavior:`smooth`,block:e===`skills`?`start`:`center`}),80)},Be=e=>{let t=(t={})=>new Intl.DateTimeFormat(void 0,{...e?{timeZone:e}:{},...t});return{date:t({weekday:`long`,year:`numeric`,month:`long`,day:`numeric`}).format(S),time:t({hour:`numeric`,minute:`2-digit`,second:`2-digit`,hour12:!0}).format(S),zone:t({timeZoneName:`long`}).formatToParts(S).find(e=>e.type===`timeZoneName`)?.value??`Local time zone`,offset:t({timeZoneName:`longOffset`}).formatToParts(S).find(e=>e.type===`timeZoneName`)?.value??``,id:e??Intl.DateTimeFormat().resolvedOptions().timeZone}},Ve=Be(),He=Be(`Africa/Lagos`);return(0,H.jsxs)(`main`,{className:`portfolio ${e?`portfolio-dark`:``}`,children:[(0,H.jsxs)(`header`,{className:`site-header`,children:[(0,H.jsxs)(`a`,{className:`wordmark`,href:`#top`,"aria-label":`iDavid home`,children:[(0,H.jsx)(`img`,{src:`/id-logo.svg`,alt:``}),(0,H.jsx)(`span`,{children:`iDavid`})]}),(0,H.jsxs)(`nav`,{className:`desktop-nav`,"aria-label":`Main navigation`,children:[(0,H.jsx)(`a`,{href:`#built`,children:`My Works`}),(0,H.jsx)(`a`,{href:`#skills`,children:`My Expertise`}),(0,H.jsx)(`a`,{href:`/cv/Alatise_David_Professional_CV.pdf`,target:`_blank`,rel:`noreferrer`,children:`My Resume`}),(0,H.jsxs)(`div`,{className:`nav-dropdown`,ref:l,onPointerEnter:e=>{e.pointerType===`mouse`&&f(`contact`)},onPointerLeave:e=>{e.pointerType===`mouse`&&p()},children:[(0,H.jsxs)(`button`,{type:`button`,className:`nav-dropdown-trigger nav-contact-cta${s===`contact`?` is-open`:``}`,"aria-expanded":s===`contact`,"aria-haspopup":`menu`,onClick:()=>s===`contact`?c(null):f(`contact`),children:[(0,H.jsx)(`span`,{children:`Contact Me`}),(0,H.jsx)(`svg`,{viewBox:`0 0 12 12`,"aria-hidden":`true`,children:(0,H.jsx)(`path`,{d:`M2.5 4.5 6 8l3.5-3.5`})})]}),s===`contact`&&(0,H.jsx)(rp,{onSelect:()=>c(null)})]})]}),(0,H.jsxs)(`div`,{className:`site-header-actions`,children:[(0,H.jsxs)(`div`,{className:`nav-dropdown`,ref:u,onPointerEnter:e=>{e.pointerType===`mouse`&&f(`available`)},onPointerLeave:e=>{e.pointerType===`mouse`&&p()},children:[(0,H.jsxs)(`button`,{type:`button`,className:`availability${s===`available`?` is-open`:``}`,"aria-expanded":s===`available`,"aria-haspopup":`menu`,onClick:()=>s===`available`?c(null):f(`available`),children:[(0,H.jsx)(`span`,{}),` Available`]}),s===`available`&&(0,H.jsx)(rp,{onSelect:()=>c(null)})]}),(0,H.jsx)(`button`,{className:`header-icon-btn header-sound-btn`,type:`button`,"data-sound-toggle":!0,onClick:Oe,"aria-pressed":ie&&!oe,"aria-label":ie?oe?`Tap to enable phone sounds`:`Turn phone sounds off`:`Turn phone sounds on`,title:ie?oe?`Enable sound`:`Sound on`:`Sound off`,children:(0,H.jsxs)(`svg`,{viewBox:`0 0 20 20`,"aria-hidden":`true`,children:[(0,H.jsx)(`path`,{d:`M3 8h3l4-3v10l-4-3H3z`}),ie?(0,H.jsx)(`path`,{className:oe?`sound-wave`:`sound-wave is-on`,d:`M13 7a4 4 0 0 1 0 6m2-8a7 7 0 0 1 0 10`}):(0,H.jsx)(`path`,{d:`M13 8l4 4m0-4l-4 4`})]})}),(0,H.jsx)(`button`,{className:`header-icon-btn`,type:`button`,onClick:()=>t(!e),"aria-label":e?`Switch to light theme`:`Switch to dark theme`,title:e?`Light mode`:`Dark mode`,children:e?(0,H.jsxs)(`svg`,{viewBox:`0 0 20 20`,"aria-hidden":`true`,children:[(0,H.jsx)(`circle`,{cx:`10`,cy:`10`,r:`3.6`}),(0,H.jsx)(`path`,{d:`M10 2.5v1.8M10 15.7v1.8M2.5 10h1.8M15.7 10h1.8M4.7 4.7l1.3 1.3M14 14l1.3 1.3M15.3 4.7 14 6M6 14l-1.3 1.3`})]}):(0,H.jsx)(`svg`,{viewBox:`0 0 20 20`,"aria-hidden":`true`,children:(0,H.jsx)(`path`,{d:`M15.8 11.8A6.2 6.2 0 0 1 8.2 4.2a6.4 6.4 0 1 0 7.6 7.6Z`})})}),(0,H.jsxs)(`div`,{className:`mobile-menu-wrap`,ref:o,children:[(0,H.jsx)(`button`,{className:`header-icon-btn mobile-menu-btn${i?` is-open`:``}`,type:`button`,"aria-expanded":i,"aria-label":i?`Close navigation menu`:`Open navigation menu`,onClick:()=>a(e=>!e),children:i?(0,H.jsx)(`svg`,{viewBox:`0 0 20 20`,"aria-hidden":`true`,children:(0,H.jsx)(`path`,{d:`M5 5l10 10M15 5L5 15`})}):(0,H.jsx)(`svg`,{viewBox:`0 0 20 20`,"aria-hidden":`true`,children:(0,H.jsx)(`path`,{d:`M3.5 6.5h13M3.5 10h13M3.5 13.5h13`})})}),i&&(0,H.jsxs)(`div`,{className:`mobile-nav-drawer`,role:`menu`,"aria-label":`Mobile navigation`,children:[(0,H.jsxs)(`a`,{role:`menuitem`,href:`#built`,onClick:()=>a(!1),children:[`My Works `,(0,H.jsx)(`span`,{children:`↓`})]}),(0,H.jsxs)(`a`,{role:`menuitem`,href:`#skills`,onClick:()=>a(!1),children:[`My Expertise `,(0,H.jsx)(`span`,{children:`↓`})]}),(0,H.jsxs)(`a`,{role:`menuitem`,href:`/cv/Alatise_David_Professional_CV.pdf`,target:`_blank`,rel:`noreferrer`,onClick:()=>a(!1),children:[`My Resume `,(0,H.jsx)(`span`,{children:`↗`})]}),(0,H.jsx)(`div`,{className:`mobile-nav-divider`}),(0,H.jsxs)(`a`,{role:`menuitem`,href:`mailto:hello@idavid.dev`,onClick:()=>a(!1),children:[`Mail `,(0,H.jsx)(`span`,{children:`hello@idavid.dev`})]}),(0,H.jsxs)(`a`,{role:`menuitem`,href:`https://wa.me/2349162825597`,target:`_blank`,rel:`noreferrer`,onClick:()=>a(!1),children:[`WhatsApp `,(0,H.jsx)(`span`,{children:`↗`})]}),(0,H.jsxs)(`a`,{role:`menuitem`,href:`https://t.me/iamdaviid`,target:`_blank`,rel:`noreferrer`,onClick:()=>a(!1),children:[`Telegram `,(0,H.jsx)(`span`,{children:`↗`})]}),(0,H.jsxs)(`a`,{role:`menuitem`,href:`https://www.linkedin.com/in/idevdavid`,target:`_blank`,rel:`noreferrer`,onClick:()=>a(!1),children:[`LinkedIn `,(0,H.jsx)(`span`,{children:`↗`})]})]})]})]})]}),(0,H.jsx)(`section`,{className:`hero`,id:`top`,"aria-label":`Interactive iPhone Duo`,children:n?(0,H.jsx)(Uf,{dark:e}):(0,H.jsx)(`div`,{className:`device-stage`,"aria-label":`Interactive iPhone Duo project preview`,children:(0,H.jsxs)($d,{defaultValue:0,duration:3.1,className:`portfolio-phone`,onValueChange:De,children:[(0,H.jsx)(ep,{active:D&&!R}),(0,H.jsx)(ef,{"data-background":`Studio`}),(0,H.jsxs)(`div`,{className:`duo-stage-frame`,children:[I.current&&(0,H.jsx)(Rf,{liveScreen:I.current,visible:!D&&k}),(0,H.jsx)(V.Suspense,{fallback:(0,H.jsx)(`div`,{className:`duo-device`,"aria-hidden":`true`}),children:he&&(0,H.jsx)(Jf,{modelSrc:`/models/iphone-duo.glb`,screenSrc:pe||he,coverSrc:he,liveScreen:I.current??void 0,className:D?``:`is-preloading`,rotation:0,exposure:1.12,blur:44,parallax:1,onReady:()=>O(!0),isScreenIconAt:(e,t,n)=>n?qd(e*1024,t*1488)!==null:I.current?.isInteractiveAt(e*2048,t*1440)??!1,onScreenIconTap:(e,t,n)=>{if(!n)return I.current?.handleTap(e*2048,t*1440)??!1;let r=qd(e*1024,t*1488);if(!r)return!1;if(r===`visitor-time`||r===`david-time`||r===`status-time`)return C(new Date),_(`time`),!0;if(r===`search`)return T(``),_(`search`),!0;if(r===`wifi`)return _(`wifi`),!0;if(r===`pages-home`||r===`pages-work`){let e=r===`pages-home`?`top`:`built`;return document.getElementById(e)?.scrollIntoView({behavior:`smooth`,block:`start`}),!0}let i=r===`sydhustle`?`sydhustle`:r===`homerun`?`homerun`:null;if(i)return document.getElementById(i)?.scrollIntoView({behavior:`smooth`,block:`center`}),!0;if(r===`notes`)return document.getElementById(`work`)?.scrollIntoView({behavior:`smooth`,block:`start`}),!0;let a={whatsapp:`https://wa.me/2349162825597`,linkedin:`https://www.linkedin.com/in/idevdavid`,github:`https://github.com/ozoneeT`,x:`https://x.com/`,mail:`mailto:hello@idavid.dev`,spotify:`https://open.spotify.com/`}[r];return a?(a.startsWith(`mailto:`)?window.location.href=a:window.open(a,`_blank`,`noopener,noreferrer`),!0):!1}})})]}),D?(0,H.jsx)($f,{}):(0,H.jsxs)(`div`,{className:`duo-hinge-dock`,children:[(0,H.jsx)(`p`,{className:`duo-hinge-readout`,children:`Lightweight device mounted · Slow connection detected, 3D device loading in background…`}),(0,H.jsx)(tf,{sectionId:`top`,targetId:`built`,label:`Scroll down to projects I have built`})]})]})})}),(0,H.jsx)(bf,{projects:Yf,onOpenInquiry:()=>P(!0),onInspectProject:e=>{let t=Zf.find(t=>t.tools.some(t=>e.stack.includes(t)));t?(x(e.id),y(t.name)):document.getElementById(`work`)?.scrollIntoView({behavior:`smooth`,block:`start`})}}),(0,H.jsxs)(`section`,{className:`skills-section section-shell`,id:`skills`,children:[(0,H.jsxs)(`div`,{className:`section-heading`,children:[(0,H.jsxs)(`div`,{children:[(0,H.jsx)(`p`,{className:`eyebrow`,children:`The tools behind the work`}),(0,H.jsxs)(`h2`,{children:[`Grouped by tools used`,(0,H.jsx)(`span`,{children:`.`})]})]}),(0,H.jsx)(`p`,{className:`section-aside`,children:`Open a folder to explore projects built with those tools.`})]}),(0,H.jsx)(`div`,{className:`skill-folder-grid`,"aria-label":`Languages and technologies`,children:Zf.map(e=>{let t=Qf(e),n=t.slice(0,3);return(0,H.jsxs)(`button`,{className:`skill-folder${m===e.name?` active`:``}`,type:`button`,"aria-label":`Open ${e.name} folder, ${t.length} associated projects`,"aria-haspopup":`dialog`,onClick:()=>{x(t[0]?.id??null),y(e.name)},children:[(0,H.jsx)(`span`,{className:`skill-folder-art`,"aria-hidden":`true`,children:(0,H.jsxs)(`span`,{className:`skill-folder-body`,children:[(0,H.jsx)(`svg`,{className:`skill-folder-back`,viewBox:`0 0 456 386`,"aria-hidden":`true`,children:(0,H.jsx)(`path`,{d:`M0 34C0 15.222 15.222 0 34 0h112c20 0 28 6 35 16s15 16 34 16h209c17.673 0 32 14.327 32 32v290c0 17.673-14.327 32-32 32H32c-17.673 0-32-14.327-32-32Z`})}),(0,H.jsx)(`span`,{className:`skill-folder-tab-logos count-${e.tools.length}`,"aria-hidden":`true`,children:e.tools.map(e=>(0,H.jsx)(`span`,{className:`skill-folder-tab-logo`,title:e,children:(0,H.jsx)(gf,{tool:e})},e))}),(0,H.jsx)(`span`,{className:`skill-folder-preview count-${n.length}`,children:n.map((e,t)=>(0,H.jsx)(`span`,{className:`skill-folder-thumb thumb-${t+1}`,children:(0,H.jsx)(`img`,{className:sf(e.id)?`is-phone`:void 0,src:af(e.id),alt:``})},e.id))}),(0,H.jsx)(`span`,{className:`skill-folder-front`,children:(0,H.jsxs)(`svg`,{className:`skill-folder-glyph`,viewBox:`0 0 48 40`,"aria-hidden":`true`,children:[(0,H.jsx)(`rect`,{className:`glyph-back`,x:`5`,y:`7`,width:`23`,height:`18`,rx:`5`,transform:`rotate(-9 16.5 16)`}),(0,H.jsx)(`rect`,{className:`glyph-front`,x:`19`,y:`13`,width:`23`,height:`18`,rx:`5`})]})})]})}),(0,H.jsx)(`span`,{className:`skill-folder-label`,children:e.name}),(0,H.jsxs)(`span`,{className:`skill-folder-count`,children:[t.length,` `,t.length===1?`project`:`projects`]})]},e.name)})}),(0,H.jsxs)(`p`,{className:`skill-hint`,children:[`Each folder groups related tools `,(0,H.jsx)(`span`,{children:`·`}),` Open one to explore the work`]}),(0,H.jsx)(`div`,{className:`section-scroll-cue`,children:(0,H.jsx)(tf,{sectionId:`skills`,targetId:`work`,label:`Scroll down to selected work`})})]}),(0,H.jsx)(hf,{projects:Me,selectedSkill:m,onClearFilter:()=>h(null)}),(0,H.jsxs)(`section`,{className:`contact-section`,id:`contact`,children:[(0,H.jsxs)(`div`,{className:`contact-inner`,children:[(0,H.jsx)(`p`,{className:`eyebrow`,children:`Have something in mind?`}),(0,H.jsxs)(`h2`,{children:[`Let’s make it`,(0,H.jsx)(`br`,{}),(0,H.jsx)(`span`,{children:`mean something.`})]}),(0,H.jsxs)(`a`,{className:`contact-link`,href:`#contact`,onClick:e=>{e.preventDefault(),P(!0)},children:[`Start a conversation `,(0,H.jsx)(`span`,{children:`↗`})]})]}),(0,H.jsxs)(`div`,{className:`contact-bottom`,children:[(0,H.jsx)(`span`,{children:`David - software engineer`}),(0,H.jsxs)(`div`,{className:`footer-links`,children:[(0,H.jsx)(`a`,{href:`mailto:hello@idavid.dev`,children:`Email`}),(0,H.jsx)(`a`,{href:`https://t.me/iamdaviid`,target:`_blank`,rel:`noreferrer`,children:`Telegram`}),(0,H.jsx)(`a`,{href:`https://www.linkedin.com/in/idevdavid`,target:`_blank`,rel:`noreferrer`,children:`LinkedIn`}),(0,H.jsx)(`a`,{href:`https://github.com/ozoneeT`,target:`_blank`,rel:`noreferrer`,children:`GitHub`}),(0,H.jsx)(`a`,{href:`#top`,children:`Back to top ↑`})]})]})]}),(0,H.jsx)(vf,{open:N,onClose:()=>P(!1)}),(0,H.jsxs)(`footer`,{className:`site-footer`,children:[(0,H.jsxs)(`span`,{children:[`© `,new Date().getFullYear(),` iDavid`]}),(0,H.jsx)(`span`,{children:`Made with curiosity and care.`}),(0,H.jsx)(`span`,{children:`Designed for people, not just pixels.`})]}),j&&I.current&&(0,H.jsx)(`div`,{className:`duo-fullscreen-backdrop`,role:`dialog`,"aria-modal":`true`,"aria-label":`A little About Me fullscreen`,onClick:()=>M(!1),children:(0,H.jsx)(`div`,{className:`duo-fullscreen-modal`,onClick:e=>e.stopPropagation(),children:(0,H.jsx)(Rf,{liveScreen:I.current,visible:!0,fullscreen:!0})})}),v&&(()=>{let e=Math.max(0,Pe.findIndex(e=>e.id===b)),t=Pe[e]??Pe[0];return(0,H.jsx)(`div`,{className:`skill-folder-backdrop`,onClick:()=>y(null),children:(0,H.jsxs)(`section`,{className:`skill-folder-modal`,role:`dialog`,"aria-modal":`true`,"aria-labelledby":`skill-folder-title`,onClick:e=>e.stopPropagation(),children:[t&&(0,H.jsx)(`div`,{className:`skill-folder-gallery-ambient`,"aria-hidden":`true`,children:(0,H.jsx)(`img`,{src:cf(t.id),alt:``},t.id)}),(0,H.jsxs)(`header`,{className:`skill-folder-gallery-header`,children:[(0,H.jsxs)(`div`,{className:`skill-folder-gallery-heading`,children:[(0,H.jsx)(`h2`,{id:`skill-folder-title`,children:v}),(0,H.jsxs)(`p`,{children:[Pe.length,` `,Pe.length===1?`project`:`projects`,Pe.length>1&&t&&(0,H.jsxs)(`span`,{children:[` · `,String(e+1).padStart(2,`0`),` / `,String(Pe.length).padStart(2,`0`)]})]})]}),(0,H.jsx)(`button`,{className:`skill-folder-close`,type:`button`,onClick:()=>y(null),"aria-label":`Close folder preview`,children:(0,H.jsx)(`svg`,{viewBox:`0 0 20 20`,"aria-hidden":`true`,children:(0,H.jsx)(`path`,{d:`M5 5l10 10M15 5L5 15`})})})]}),t?(0,H.jsxs)(H.Fragment,{children:[(0,H.jsx)(`div`,{className:`skill-folder-gallery-stage`,children:(0,H.jsxs)(`div`,{className:`skill-folder-gallery-frame`,children:[Pe.length>1&&(0,H.jsx)(`button`,{className:`skill-folder-gallery-arrow is-left`,type:`button`,onClick:()=>Ie(-1),"aria-label":`Previous project`,children:(0,H.jsx)(`svg`,{viewBox:`0 0 20 20`,"aria-hidden":`true`,children:(0,H.jsx)(`path`,{d:`M12.5 4.5 7 10l5.5 5.5`})})}),(0,H.jsxs)(`div`,{className:`skill-folder-gallery-split`,children:[(0,H.jsx)(`div`,{className:`skill-folder-gallery-media`,children:(0,H.jsx)(`div`,{className:`skill-folder-gallery-card${sf(t.id)?` is-phone`:``}`,children:(0,H.jsx)(`img`,{className:`skill-folder-gallery-image`,src:af(t.id),alt:`${t.title} project preview`})})}),(0,H.jsxs)(`div`,{className:`skill-folder-gallery-details`,children:[(0,H.jsx)(`p`,{className:`skill-folder-gallery-kicker`,children:t.type}),(0,H.jsx)(`h3`,{className:`skill-folder-gallery-title`,children:t.title}),(0,H.jsx)(`p`,{className:`skill-folder-gallery-subtitle`,children:t.subtitle}),(0,H.jsx)(`p`,{className:`skill-folder-gallery-description`,children:t.description}),t.url&&(0,H.jsxs)(`a`,{className:`skill-folder-gallery-link`,href:t.url,target:`_blank`,rel:`noreferrer`,children:[t.url.replace(/^https?:\/\//,``),` `,(0,H.jsx)(`span`,{children:`↗`})]}),(0,H.jsxs)(`div`,{className:`skill-folder-gallery-meta`,children:[(0,H.jsx)(`span`,{className:`skill-folder-gallery-meta-label`,children:`Built with`}),(0,H.jsx)(`ul`,{className:`skill-folder-gallery-tags`,"aria-label":`Technologies used`,children:t.stack.map(e=>(0,H.jsx)(`li`,{children:e},e))})]})]})]},t.id),Pe.length>1&&(0,H.jsx)(`button`,{className:`skill-folder-gallery-arrow is-right`,type:`button`,onClick:()=>Ie(1),"aria-label":`Next project`,children:(0,H.jsx)(`svg`,{viewBox:`0 0 20 20`,"aria-hidden":`true`,children:(0,H.jsx)(`path`,{d:`M7.5 4.5 13 10l-5.5 5.5`})})})]})}),(0,H.jsx)(`div`,{className:`skill-folder-gallery-thumbnails`,"aria-label":`Projects in this folder`,children:Pe.map(e=>(0,H.jsx)(`button`,{type:`button`,className:`skill-folder-gallery-thumb${t.id===e.id?` active`:``}`,onClick:()=>x(e.id),"aria-label":`Preview ${e.title}`,"aria-pressed":t.id===e.id,children:(0,H.jsx)(`img`,{className:sf(e.id)?`is-phone`:void 0,src:af(e.id),alt:``,loading:`lazy`})},e.id))})]}):(0,H.jsx)(`div`,{className:`skill-folder-gallery-empty`,children:`No projects in this folder yet.`}),(0,H.jsxs)(`button`,{className:`skill-folder-gallery-action`,type:`button`,onClick:()=>{h(Pe.length?v:null),y(null),document.getElementById(`work`)?.scrollIntoView({behavior:`smooth`,block:`start`})},children:[Pe.length?`View ${v} projects`:`Browse all projects`,` `,(0,H.jsx)(`span`,{"aria-hidden":`true`,children:`↗`})]})]})})})(),g&&(0,H.jsx)(`div`,{className:`phone-overlay-backdrop`,onClick:()=>_(null),children:(0,H.jsxs)(`section`,{className:`phone-overlay`,role:`dialog`,"aria-modal":`true`,"aria-labelledby":`phone-overlay-title`,onClick:e=>e.stopPropagation(),children:[(0,H.jsx)(`button`,{className:`phone-overlay-close`,type:`button`,onClick:()=>_(null),"aria-label":`Close`,children:`×`}),g===`time`&&(0,H.jsxs)(H.Fragment,{children:[(0,H.jsx)(`p`,{className:`phone-overlay-kicker`,children:`World clock · Live details`}),(0,H.jsx)(`h2`,{id:`phone-overlay-title`,children:`Time, fully explained.`}),(0,H.jsx)(`p`,{className:`phone-overlay-intro`,children:`Both clocks update live. Yours follows this browser’s time zone; Mine stays on David’s West Africa Time.`}),(0,H.jsx)(`div`,{className:`time-detail-grid`,children:[{label:`Yours · visitor local time`,data:Ve},{label:`Mine · David’s time`,data:He}].map(({label:e,data:t})=>(0,H.jsxs)(`article`,{className:`time-detail-card`,children:[(0,H.jsx)(`span`,{children:e}),(0,H.jsx)(`strong`,{children:t.time}),(0,H.jsx)(`b`,{children:t.date}),(0,H.jsxs)(`dl`,{children:[(0,H.jsxs)(`div`,{children:[(0,H.jsx)(`dt`,{children:`Time zone`}),(0,H.jsx)(`dd`,{children:t.zone})]}),(0,H.jsxs)(`div`,{children:[(0,H.jsx)(`dt`,{children:`Zone ID`}),(0,H.jsx)(`dd`,{children:t.id})]}),(0,H.jsxs)(`div`,{children:[(0,H.jsx)(`dt`,{children:`UTC offset`}),(0,H.jsx)(`dd`,{children:t.offset||`UTC offset unavailable`})]})]})]},e))}),(0,H.jsx)(`p`,{className:`phone-overlay-footnote`,children:`Current date and time are read from your device clock. Daylight saving time is applied automatically where relevant.`})]}),g===`search`&&(0,H.jsxs)(H.Fragment,{children:[(0,H.jsx)(`p`,{className:`phone-overlay-kicker`,children:`iDavid · Portfolio search`}),(0,H.jsx)(`h2`,{id:`phone-overlay-title`,children:`Find something.`}),(0,H.jsxs)(`label`,{className:`portfolio-search-box`,children:[(0,H.jsx)(`span`,{"aria-hidden":`true`,children:`⌕`}),(0,H.jsx)(`input`,{ref:E,value:w,onChange:e=>T(e.target.value),placeholder:`Search projects, skills, and sections`,"aria-label":`Search the portfolio`}),(0,H.jsx)(`kbd`,{children:`ESC`})]}),(0,H.jsxs)(`div`,{className:`portfolio-search-results`,"aria-live":`polite`,children:[!Le&&(0,H.jsx)(`p`,{className:`search-empty`,children:`Search across projects, tools, experience, and portfolio sections.`}),Le&&Re.length===0&&(0,H.jsxs)(`p`,{className:`search-empty`,children:[`No matches for “`,w.trim(),`”. Try a project, skill, or section name.`]}),Re.map((e,t)=>(0,H.jsxs)(`button`,{type:`button`,className:`portfolio-search-result`,onClick:()=>ze(e.target,e.kind,e.title),children:[(0,H.jsx)(`span`,{className:`search-result-kind`,children:e.kind}),(0,H.jsxs)(`span`,{className:`search-result-copy`,children:[(0,H.jsx)(`strong`,{children:e.title}),(0,H.jsx)(`small`,{children:e.detail})]}),(0,H.jsx)(`span`,{"aria-hidden":`true`,children:`↗`})]},`${e.kind}-${e.title}-${t}`))]})]}),g===`wifi`&&(0,H.jsxs)(H.Fragment,{children:[(0,H.jsx)(`p`,{className:`phone-overlay-kicker`,children:`Device status`}),(0,H.jsx)(`h2`,{id:`phone-overlay-title`,children:`You’re connected.`}),(0,H.jsx)(`p`,{className:`phone-overlay-intro`,children:`The Wi-Fi and page indicators are part of the iPhone Duo preview. The portfolio itself is ready to explore.`}),(0,H.jsxs)(`div`,{className:`status-detail`,children:[(0,H.jsx)(`span`,{className:`status-detail-dot`}),`Portfolio preview online`,(0,H.jsx)(`span`,{children:`Interactive device · 2 screens`})]})]})]})}),R&&(0,H.jsx)(Dd,{leaving:ne,onCycle:ke})]})}var ap=(0,V.lazy)(()=>qf(()=>import(`./SoundwaveApp-yfCu38sj.js`),__vite__mapDeps([4,1,5]))),op=(0,V.lazy)(()=>qf(()=>import(`./StakewellApp-C-chq2P_.js`),__vite__mapDeps([6,1,7]))),sp=(0,V.lazy)(()=>qf(()=>import(`./CampingPlanApp-DjSvEKm5.js`),__vite__mapDeps([8,1,9]))),cp=(0,V.lazy)(()=>qf(()=>import(`./ClassBridgeApp-CUbHfVn3.js`),__vite__mapDeps([10,1,11]))),lp=(0,V.lazy)(()=>qf(()=>import(`./DiceRollerApp-BNW7sdJf.js`),__vite__mapDeps([12,1,2,13]))),up=(0,V.lazy)(()=>qf(()=>import(`./InvoiceApp-DUPCA0I4.js`),__vite__mapDeps([14,1,15]))),dp=(0,V.lazy)(()=>qf(()=>import(`./QRStudioApp-C4QuJv2B.js`),__vite__mapDeps([16,1,17]))),fp=(0,V.lazy)(()=>qf(()=>import(`./DashApp-Dypil_ZY.js`),__vite__mapDeps([18,1,2,3,19]))),pp=(0,V.lazy)(()=>qf(()=>import(`./GooeyTextApp-Cuy-j6md.js`),__vite__mapDeps([20,1,21]))),mp=(0,V.lazy)(()=>qf(()=>import(`./EventsGuideApp-C5PYnGRj.js`),__vite__mapDeps([22,1,23]))),hp=(0,V.lazy)(()=>qf(()=>import(`./VideoConverterApp-CICeeLGK.js`),__vite__mapDeps([24,1,25]))),gp=(0,V.lazy)(()=>qf(()=>import(`./YoutubeDownloaderApp-Aa4DvdYt.js`),__vite__mapDeps([26,1,27]))),_p=(0,V.lazy)(()=>qf(()=>import(`./DoodleQrApp-CooU2yhB.js`),__vite__mapDeps([28,1,29]))),vp=typeof window<`u`?window.location.pathname.replace(/\/+$/,``):``,yp=vp===`/soundwave`,bp=vp===`/stakewell`,xp=vp===`/campingplan`,Sp=vp===`/schoolportal`,Cp=vp===`/dice`,wp=vp===`/invoiceGenerator`,Tp=vp===`/qr`,Ep=vp===`/dash`,Dp=vp===`/gooey-text`,Op=vp===`/eventguide`,kp=vp===`/videoconverter`,Ap=vp===`/youtube`,jp=vp===`/doodleqr`,Mp=document.getElementById(`root`);if(!Mp)throw Error(`Missing application root`);(0,xo.createRoot)(Mp).render((0,H.jsx)(V.StrictMode,{children:yp?(0,H.jsx)(V.Suspense,{fallback:(0,H.jsx)(`div`,{style:{minHeight:`100dvh`,background:`#0b0b0e`}}),children:(0,H.jsx)(ap,{})}):bp?(0,H.jsx)(V.Suspense,{fallback:(0,H.jsx)(`div`,{style:{minHeight:`100dvh`,background:`#ffffff`}}),children:(0,H.jsx)(op,{})}):xp?(0,H.jsx)(V.Suspense,{fallback:(0,H.jsx)(`div`,{style:{minHeight:`100dvh`,background:`#f6f5f0`}}),children:(0,H.jsx)(sp,{})}):Sp?(0,H.jsx)(V.Suspense,{fallback:(0,H.jsx)(`div`,{style:{minHeight:`100dvh`,background:`#f6f6f3`}}),children:(0,H.jsx)(cp,{})}):Cp?(0,H.jsx)(V.Suspense,{fallback:(0,H.jsx)(`div`,{style:{minHeight:`100dvh`,background:`#d40000`}}),children:(0,H.jsx)(lp,{})}):wp?(0,H.jsx)(V.Suspense,{fallback:(0,H.jsx)(`div`,{style:{minHeight:`100dvh`,background:`#f1f3f6`}}),children:(0,H.jsx)(up,{})}):Tp?(0,H.jsx)(V.Suspense,{fallback:(0,H.jsx)(`div`,{style:{minHeight:`100dvh`,background:`#f5f5f3`}}),children:(0,H.jsx)(dp,{})}):Ep?(0,H.jsx)(V.Suspense,{fallback:(0,H.jsx)(`div`,{style:{minHeight:`100dvh`,background:`#1f1538`}}),children:(0,H.jsx)(fp,{})}):Dp?(0,H.jsx)(V.Suspense,{fallback:(0,H.jsx)(`div`,{style:{minHeight:`100dvh`,background:`#040406`}}),children:(0,H.jsx)(pp,{})}):Op?(0,H.jsx)(V.Suspense,{fallback:(0,H.jsx)(`div`,{style:{minHeight:`100dvh`,background:`#f6f6f3`}}),children:(0,H.jsx)(mp,{})}):kp?(0,H.jsx)(V.Suspense,{fallback:(0,H.jsx)(`div`,{style:{minHeight:`100dvh`,background:`#0d051c`}}),children:(0,H.jsx)(hp,{})}):Ap?(0,H.jsx)(V.Suspense,{fallback:(0,H.jsx)(`div`,{style:{minHeight:`100dvh`,background:`#07070b`}}),children:(0,H.jsx)(gp,{})}):jp?(0,H.jsx)(V.Suspense,{fallback:(0,H.jsx)(`div`,{style:{minHeight:`100dvh`,background:`#faf9fd`}}),children:(0,H.jsx)(_p,{})}):(0,H.jsx)(ip,{})}));export{Ya as a,bo as i,Xd as n,Ha as o,So as r,Zr as s,Qd as t};