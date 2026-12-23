var e=Object.create,t=Object.defineProperty,n=Object.getOwnPropertyDescriptor,r=Object.getOwnPropertyNames,i=Object.getPrototypeOf,a=Object.prototype.hasOwnProperty,o=(e,t)=>()=>(t||(e((t={exports:{}}).exports,t),e=null),t.exports),s=(e,i,o,s)=>{if(i&&typeof i==`object`||typeof i==`function`)for(var c=r(i),l=0,u=c.length,d;l<u;l++)d=c[l],!a.call(e,d)&&d!==o&&t(e,d,{get:(e=>i[e]).bind(null,d),enumerable:!(s=n(i,d))||s.enumerable});return e},c=(n,r,o)=>(o=n==null?{}:e(i(n)),s(r||!n||!n.__esModule||!a.call(n,`default`)?t(o,`default`,{value:n,enumerable:!0}):o,n));(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))n(e);new MutationObserver(e=>{for(let t of e)if(t.type===`childList`)for(let e of t.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&n(e)}).observe(document,{childList:!0,subtree:!0});function t(e){let t={};return e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),t.credentials=e.crossOrigin===`use-credentials`?`include`:e.crossOrigin===`anonymous`?`omit`:`same-origin`,t}function n(e){if(e.ep)return;e.ep=!0;let n=t(e);fetch(e.href,n)}})();var l=o((e=>{var t=Symbol.for(`react.transitional.element`),n=Symbol.for(`react.portal`),r=Symbol.for(`react.fragment`),i=Symbol.for(`react.strict_mode`),a=Symbol.for(`react.profiler`),o=Symbol.for(`react.consumer`),s=Symbol.for(`react.context`),c=Symbol.for(`react.forward_ref`),l=Symbol.for(`react.suspense`),u=Symbol.for(`react.memo`),d=Symbol.for(`react.lazy`),f=Symbol.for(`react.activity`),p=Symbol.iterator;function m(e){return typeof e!=`object`||!e?null:(e=p&&e[p]||e[`@@iterator`],typeof e==`function`?e:null)}var h={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},g=Object.assign,_={};function v(e,t,n){this.props=e,this.context=t,this.refs=_,this.updater=n||h}v.prototype.isReactComponent={},v.prototype.setState=function(e,t){if(typeof e!=`object`&&typeof e!=`function`&&e!=null)throw Error(`takes an object of state variables to update or a function which returns an object of state variables.`);this.updater.enqueueSetState(this,e,t,`setState`)},v.prototype.forceUpdate=function(e){this.updater.enqueueForceUpdate(this,e,`forceUpdate`)};function y(){}y.prototype=v.prototype;function b(e,t,n){this.props=e,this.context=t,this.refs=_,this.updater=n||h}var x=b.prototype=new y;x.constructor=b,g(x,v.prototype),x.isPureReactComponent=!0;var S=Array.isArray;function C(){}var w={H:null,A:null,T:null,S:null},T=Object.prototype.hasOwnProperty;function E(e,n,r){var i=r.ref;return{$$typeof:t,type:e,key:n,ref:i===void 0?null:i,props:r}}function D(e,t){return E(e.type,t,e.props)}function O(e){return typeof e==`object`&&!!e&&e.$$typeof===t}function k(e){var t={"=":`=0`,":":`=2`};return`$`+e.replace(/[=:]/g,function(e){return t[e]})}var A=/\/+/g;function j(e,t){return typeof e==`object`&&e&&e.key!=null?k(``+e.key):t.toString(36)}function M(e){switch(e.status){case`fulfilled`:return e.value;case`rejected`:throw e.reason;default:switch(typeof e.status==`string`?e.then(C,C):(e.status=`pending`,e.then(function(t){e.status===`pending`&&(e.status=`fulfilled`,e.value=t)},function(t){e.status===`pending`&&(e.status=`rejected`,e.reason=t)})),e.status){case`fulfilled`:return e.value;case`rejected`:throw e.reason}}throw e}function N(e,r,i,a,o){var s=typeof e;(s===`undefined`||s===`boolean`)&&(e=null);var c=!1;if(e===null)c=!0;else switch(s){case`bigint`:case`string`:case`number`:c=!0;break;case`object`:switch(e.$$typeof){case t:case n:c=!0;break;case d:return c=e._init,N(c(e._payload),r,i,a,o)}}if(c)return o=o(e),c=a===``?`.`+j(e,0):a,S(o)?(i=``,c!=null&&(i=c.replace(A,`$&/`)+`/`),N(o,r,i,``,function(e){return e})):o!=null&&(O(o)&&(o=D(o,i+(o.key==null||e&&e.key===o.key?``:(``+o.key).replace(A,`$&/`)+`/`)+c)),r.push(o)),1;c=0;var l=a===``?`.`:a+`:`;if(S(e))for(var u=0;u<e.length;u++)a=e[u],s=l+j(a,u),c+=N(a,r,i,s,o);else if(u=m(e),typeof u==`function`)for(e=u.call(e),u=0;!(a=e.next()).done;)a=a.value,s=l+j(a,u++),c+=N(a,r,i,s,o);else if(s===`object`){if(typeof e.then==`function`)return N(M(e),r,i,a,o);throw r=String(e),Error(`Objects are not valid as a React child (found: `+(r===`[object Object]`?`object with keys {`+Object.keys(e).join(`, `)+`}`:r)+`). If you meant to render a collection of children, use an array instead.`)}return c}function ee(e,t,n){if(e==null)return e;var r=[],i=0;return N(e,r,``,``,function(e){return t.call(n,e,i++)}),r}function P(e){if(e._status===-1){var t=e._result;t=t(),t.then(function(t){(e._status===0||e._status===-1)&&(e._status=1,e._result=t)},function(t){(e._status===0||e._status===-1)&&(e._status=2,e._result=t)}),e._status===-1&&(e._status=0,e._result=t)}if(e._status===1)return e._result.default;throw e._result}var F=typeof reportError==`function`?reportError:function(e){if(typeof window==`object`&&typeof window.ErrorEvent==`function`){var t=new window.ErrorEvent(`error`,{bubbles:!0,cancelable:!0,message:typeof e==`object`&&e&&typeof e.message==`string`?String(e.message):String(e),error:e});if(!window.dispatchEvent(t))return}else if(typeof process==`object`&&typeof process.emit==`function`){process.emit(`uncaughtException`,e);return}console.error(e)},I={map:ee,forEach:function(e,t,n){ee(e,function(){t.apply(this,arguments)},n)},count:function(e){var t=0;return ee(e,function(){t++}),t},toArray:function(e){return ee(e,function(e){return e})||[]},only:function(e){if(!O(e))throw Error(`React.Children.only expected to receive a single React element child.`);return e}};e.Activity=f,e.Children=I,e.Component=v,e.Fragment=r,e.Profiler=a,e.PureComponent=b,e.StrictMode=i,e.Suspense=l,e.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=w,e.__COMPILER_RUNTIME={__proto__:null,c:function(e){return w.H.useMemoCache(e)}},e.cache=function(e){return function(){return e.apply(null,arguments)}},e.cacheSignal=function(){return null},e.cloneElement=function(e,t,n){if(e==null)throw Error(`The argument must be a React element, but you passed `+e+`.`);var r=g({},e.props),i=e.key;if(t!=null)for(a in t.key!==void 0&&(i=``+t.key),t)!T.call(t,a)||a===`key`||a===`__self`||a===`__source`||a===`ref`&&t.ref===void 0||(r[a]=t[a]);var a=arguments.length-2;if(a===1)r.children=n;else if(1<a){for(var o=Array(a),s=0;s<a;s++)o[s]=arguments[s+2];r.children=o}return E(e.type,i,r)},e.createContext=function(e){return e={$$typeof:s,_currentValue:e,_currentValue2:e,_threadCount:0,Provider:null,Consumer:null},e.Provider=e,e.Consumer={$$typeof:o,_context:e},e},e.createElement=function(e,t,n){var r,i={},a=null;if(t!=null)for(r in t.key!==void 0&&(a=``+t.key),t)T.call(t,r)&&r!==`key`&&r!==`__self`&&r!==`__source`&&(i[r]=t[r]);var o=arguments.length-2;if(o===1)i.children=n;else if(1<o){for(var s=Array(o),c=0;c<o;c++)s[c]=arguments[c+2];i.children=s}if(e&&e.defaultProps)for(r in o=e.defaultProps,o)i[r]===void 0&&(i[r]=o[r]);return E(e,a,i)},e.createRef=function(){return{current:null}},e.forwardRef=function(e){return{$$typeof:c,render:e}},e.isValidElement=O,e.lazy=function(e){return{$$typeof:d,_payload:{_status:-1,_result:e},_init:P}},e.memo=function(e,t){return{$$typeof:u,type:e,compare:t===void 0?null:t}},e.startTransition=function(e){var t=w.T,n={};w.T=n;try{var r=e(),i=w.S;i!==null&&i(n,r),typeof r==`object`&&r&&typeof r.then==`function`&&r.then(C,F)}catch(e){F(e)}finally{t!==null&&n.types!==null&&(t.types=n.types),w.T=t}},e.unstable_useCacheRefresh=function(){return w.H.useCacheRefresh()},e.use=function(e){return w.H.use(e)},e.useActionState=function(e,t,n){return w.H.useActionState(e,t,n)},e.useCallback=function(e,t){return w.H.useCallback(e,t)},e.useContext=function(e){return w.H.useContext(e)},e.useDebugValue=function(){},e.useDeferredValue=function(e,t){return w.H.useDeferredValue(e,t)},e.useEffect=function(e,t){return w.H.useEffect(e,t)},e.useEffectEvent=function(e){return w.H.useEffectEvent(e)},e.useId=function(){return w.H.useId()},e.useImperativeHandle=function(e,t,n){return w.H.useImperativeHandle(e,t,n)},e.useInsertionEffect=function(e,t){return w.H.useInsertionEffect(e,t)},e.useLayoutEffect=function(e,t){return w.H.useLayoutEffect(e,t)},e.useMemo=function(e,t){return w.H.useMemo(e,t)},e.useOptimistic=function(e,t){return w.H.useOptimistic(e,t)},e.useReducer=function(e,t,n){return w.H.useReducer(e,t,n)},e.useRef=function(e){return w.H.useRef(e)},e.useState=function(e){return w.H.useState(e)},e.useSyncExternalStore=function(e,t,n){return w.H.useSyncExternalStore(e,t,n)},e.useTransition=function(){return w.H.useTransition()},e.version=`19.2.8`})),u=o(((e,t)=>{t.exports=l()})),d=o((e=>{function t(e,t){var n=e.length;e.push(t);a:for(;0<n;){var r=n-1>>>1,a=e[r];if(0<i(a,t))e[r]=t,e[n]=a,n=r;else break a}}function n(e){return e.length===0?null:e[0]}function r(e){if(e.length===0)return null;var t=e[0],n=e.pop();if(n!==t){e[0]=n;a:for(var r=0,a=e.length,o=a>>>1;r<o;){var s=2*(r+1)-1,c=e[s],l=s+1,u=e[l];if(0>i(c,n))l<a&&0>i(u,c)?(e[r]=u,e[l]=n,r=l):(e[r]=c,e[s]=n,r=s);else if(l<a&&0>i(u,n))e[r]=u,e[l]=n,r=l;else break a}}return t}function i(e,t){var n=e.sortIndex-t.sortIndex;return n===0?e.id-t.id:n}if(e.unstable_now=void 0,typeof performance==`object`&&typeof performance.now==`function`){var a=performance;e.unstable_now=function(){return a.now()}}else{var o=Date,s=o.now();e.unstable_now=function(){return o.now()-s}}var c=[],l=[],u=1,d=null,f=3,p=!1,m=!1,h=!1,g=!1,_=typeof setTimeout==`function`?setTimeout:null,v=typeof clearTimeout==`function`?clearTimeout:null,y=typeof setImmediate<`u`?setImmediate:null;function b(e){for(var i=n(l);i!==null;){if(i.callback===null)r(l);else if(i.startTime<=e)r(l),i.sortIndex=i.expirationTime,t(c,i);else break;i=n(l)}}function x(e){if(h=!1,b(e),!m){if(n(c)!==null)m=!0,S||(S=!0,O());else{var t=n(l);t!==null&&j(x,t.startTime-e)}}}var S=!1,C=-1,w=5,T=-1;function E(){return g?!0:!(e.unstable_now()-T<w)}function D(){if(g=!1,S){var t=e.unstable_now();T=t;var i=!0;try{a:{m=!1,h&&(h=!1,v(C),C=-1),p=!0;var a=f;try{b:{for(b(t),d=n(c);d!==null&&!(d.expirationTime>t&&E());){var o=d.callback;if(typeof o==`function`){d.callback=null,f=d.priorityLevel;var s=o(d.expirationTime<=t);if(t=e.unstable_now(),typeof s==`function`){d.callback=s,b(t),i=!0;break b}d===n(c)&&r(c),b(t)}else r(c);d=n(c)}if(d!==null)i=!0;else{var u=n(l);u!==null&&j(x,u.startTime-t),i=!1}}break a}finally{d=null,f=a,p=!1}i=void 0}}finally{i?O():S=!1}}}var O;if(typeof y==`function`)O=function(){y(D)};else if(typeof MessageChannel<`u`){var k=new MessageChannel,A=k.port2;k.port1.onmessage=D,O=function(){A.postMessage(null)}}else O=function(){_(D,0)};function j(t,n){C=_(function(){t(e.unstable_now())},n)}e.unstable_IdlePriority=5,e.unstable_ImmediatePriority=1,e.unstable_LowPriority=4,e.unstable_NormalPriority=3,e.unstable_Profiling=null,e.unstable_UserBlockingPriority=2,e.unstable_cancelCallback=function(e){e.callback=null},e.unstable_forceFrameRate=function(e){0>e||125<e?console.error(`forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported`):w=0<e?Math.floor(1e3/e):5},e.unstable_getCurrentPriorityLevel=function(){return f},e.unstable_next=function(e){switch(f){case 1:case 2:case 3:var t=3;break;default:t=f}var n=f;f=t;try{return e()}finally{f=n}},e.unstable_requestPaint=function(){g=!0},e.unstable_runWithPriority=function(e,t){switch(e){case 1:case 2:case 3:case 4:case 5:break;default:e=3}var n=f;f=e;try{return t()}finally{f=n}},e.unstable_scheduleCallback=function(r,i,a){var o=e.unstable_now();switch(typeof a==`object`&&a?(a=a.delay,a=typeof a==`number`&&0<a?o+a:o):a=o,r){case 1:var s=-1;break;case 2:s=250;break;case 5:s=1073741823;break;case 4:s=1e4;break;default:s=5e3}return s=a+s,r={id:u++,callback:i,priorityLevel:r,startTime:a,expirationTime:s,sortIndex:-1},a>o?(r.sortIndex=a,t(l,r),n(c)===null&&r===n(l)&&(h?(v(C),C=-1):h=!0,j(x,a-o))):(r.sortIndex=s,t(c,r),m||p||(m=!0,S||(S=!0,O()))),r},e.unstable_shouldYield=E,e.unstable_wrapCallback=function(e){var t=f;return function(){var n=f;f=t;try{return e.apply(this,arguments)}finally{f=n}}}})),f=o(((e,t)=>{t.exports=d()})),p=o((e=>{var t=u();function n(e){var t=`https://react.dev/errors/`+e;if(1<arguments.length){t+=`?args[]=`+encodeURIComponent(arguments[1]);for(var n=2;n<arguments.length;n++)t+=`&args[]=`+encodeURIComponent(arguments[n])}return`Minified React error #`+e+`; visit `+t+` for the full message or use the non-minified dev environment for full errors and additional helpful warnings.`}function r(){}var i={d:{f:r,r:function(){throw Error(n(522))},D:r,C:r,L:r,m:r,X:r,S:r,M:r},p:0,findDOMNode:null},a=Symbol.for(`react.portal`);function o(e,t,n){var r=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:a,key:r==null?null:``+r,children:e,containerInfo:t,implementation:n}}var s=t.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;function c(e,t){if(e===`font`)return``;if(typeof t==`string`)return t===`use-credentials`?t:``}e.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=i,e.createPortal=function(e,t){var r=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!t||t.nodeType!==1&&t.nodeType!==9&&t.nodeType!==11)throw Error(n(299));return o(e,t,null,r)},e.flushSync=function(e){var t=s.T,n=i.p;try{if(s.T=null,i.p=2,e)return e()}finally{s.T=t,i.p=n,i.d.f()}},e.preconnect=function(e,t){typeof e==`string`&&(t?(t=t.crossOrigin,t=typeof t==`string`?t===`use-credentials`?t:``:void 0):t=null,i.d.C(e,t))},e.prefetchDNS=function(e){typeof e==`string`&&i.d.D(e)},e.preinit=function(e,t){if(typeof e==`string`&&t&&typeof t.as==`string`){var n=t.as,r=c(n,t.crossOrigin),a=typeof t.integrity==`string`?t.integrity:void 0,o=typeof t.fetchPriority==`string`?t.fetchPriority:void 0;n===`style`?i.d.S(e,typeof t.precedence==`string`?t.precedence:void 0,{crossOrigin:r,integrity:a,fetchPriority:o}):n===`script`&&i.d.X(e,{crossOrigin:r,integrity:a,fetchPriority:o,nonce:typeof t.nonce==`string`?t.nonce:void 0})}},e.preinitModule=function(e,t){if(typeof e==`string`){if(typeof t==`object`&&t){if(t.as==null||t.as===`script`){var n=c(t.as,t.crossOrigin);i.d.M(e,{crossOrigin:n,integrity:typeof t.integrity==`string`?t.integrity:void 0,nonce:typeof t.nonce==`string`?t.nonce:void 0})}}else t??i.d.M(e)}},e.preload=function(e,t){if(typeof e==`string`&&typeof t==`object`&&t&&typeof t.as==`string`){var n=t.as,r=c(n,t.crossOrigin);i.d.L(e,n,{crossOrigin:r,integrity:typeof t.integrity==`string`?t.integrity:void 0,nonce:typeof t.nonce==`string`?t.nonce:void 0,type:typeof t.type==`string`?t.type:void 0,fetchPriority:typeof t.fetchPriority==`string`?t.fetchPriority:void 0,referrerPolicy:typeof t.referrerPolicy==`string`?t.referrerPolicy:void 0,imageSrcSet:typeof t.imageSrcSet==`string`?t.imageSrcSet:void 0,imageSizes:typeof t.imageSizes==`string`?t.imageSizes:void 0,media:typeof t.media==`string`?t.media:void 0})}},e.preloadModule=function(e,t){if(typeof e==`string`){if(t){var n=c(t.as,t.crossOrigin);i.d.m(e,{as:typeof t.as==`string`&&t.as!==`script`?t.as:void 0,crossOrigin:n,integrity:typeof t.integrity==`string`?t.integrity:void 0})}else i.d.m(e)}},e.requestFormReset=function(e){i.d.r(e)},e.unstable_batchedUpdates=function(e,t){return e(t)},e.useFormState=function(e,t,n){return s.H.useFormState(e,t,n)},e.useFormStatus=function(){return s.H.useHostTransitionStatus()},e.version=`19.2.8`})),m=o(((e,t)=>{function n(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>`u`||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!=`function`))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(n)}catch(e){console.error(e)}}n(),t.exports=p()})),h=o((e=>{var t=f(),n=u(),r=m();function i(e){var t=`https://react.dev/errors/`+e;if(1<arguments.length){t+=`?args[]=`+encodeURIComponent(arguments[1]);for(var n=2;n<arguments.length;n++)t+=`&args[]=`+encodeURIComponent(arguments[n])}return`Minified React error #`+e+`; visit `+t+` for the full message or use the non-minified dev environment for full errors and additional helpful warnings.`}function a(e){return!(!e||e.nodeType!==1&&e.nodeType!==9&&e.nodeType!==11)}function o(e){var t=e,n=e;if(e.alternate)for(;t.return;)t=t.return;else{e=t;do t=e,t.flags&4098&&(n=t.return),e=t.return;while(e)}return t.tag===3?n:null}function s(e){if(e.tag===13){var t=e.memoizedState;if(t===null&&(e=e.alternate,e!==null&&(t=e.memoizedState)),t!==null)return t.dehydrated}return null}function c(e){if(e.tag===31){var t=e.memoizedState;if(t===null&&(e=e.alternate,e!==null&&(t=e.memoizedState)),t!==null)return t.dehydrated}return null}function l(e){if(o(e)!==e)throw Error(i(188))}function d(e){var t=e.alternate;if(!t){if(t=o(e),t===null)throw Error(i(188));return t===e?e:null}for(var n=e,r=t;;){var a=n.return;if(a===null)break;var s=a.alternate;if(s===null){if(r=a.return,r!==null){n=r;continue}break}if(a.child===s.child){for(s=a.child;s;){if(s===n)return l(a),e;if(s===r)return l(a),t;s=s.sibling}throw Error(i(188))}if(n.return!==r.return)n=a,r=s;else{for(var c=!1,u=a.child;u;){if(u===n){c=!0,n=a,r=s;break}if(u===r){c=!0,r=a,n=s;break}u=u.sibling}if(!c){for(u=s.child;u;){if(u===n){c=!0,n=s,r=a;break}if(u===r){c=!0,r=s,n=a;break}u=u.sibling}if(!c)throw Error(i(189))}}if(n.alternate!==r)throw Error(i(190))}if(n.tag!==3)throw Error(i(188));return n.stateNode.current===n?e:t}function p(e){var t=e.tag;if(t===5||t===26||t===27||t===6)return e;for(e=e.child;e!==null;){if(t=p(e),t!==null)return t;e=e.sibling}return null}var h=Object.assign,g=Symbol.for(`react.element`),_=Symbol.for(`react.transitional.element`),v=Symbol.for(`react.portal`),y=Symbol.for(`react.fragment`),b=Symbol.for(`react.strict_mode`),x=Symbol.for(`react.profiler`),S=Symbol.for(`react.consumer`),C=Symbol.for(`react.context`),w=Symbol.for(`react.forward_ref`),T=Symbol.for(`react.suspense`),E=Symbol.for(`react.suspense_list`),D=Symbol.for(`react.memo`),O=Symbol.for(`react.lazy`),k=Symbol.for(`react.activity`),A=Symbol.for(`react.memo_cache_sentinel`),j=Symbol.iterator;function M(e){return typeof e!=`object`||!e?null:(e=j&&e[j]||e[`@@iterator`],typeof e==`function`?e:null)}var N=Symbol.for(`react.client.reference`);function ee(e){if(e==null)return null;if(typeof e==`function`)return e.$$typeof===N?null:e.displayName||e.name||null;if(typeof e==`string`)return e;switch(e){case y:return`Fragment`;case x:return`Profiler`;case b:return`StrictMode`;case T:return`Suspense`;case E:return`SuspenseList`;case k:return`Activity`}if(typeof e==`object`)switch(e.$$typeof){case v:return`Portal`;case C:return e.displayName||`Context`;case S:return(e._context.displayName||`Context`)+`.Consumer`;case w:var t=e.render;return e=e.displayName,e||=(e=t.displayName||t.name||``,e===``?`ForwardRef`:`ForwardRef(`+e+`)`),e;case D:return t=e.displayName||null,t===null?ee(e.type)||`Memo`:t;case O:t=e._payload,e=e._init;try{return ee(e(t))}catch{}}return null}var P=Array.isArray,F=n.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,I=r.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,te={pending:!1,data:null,method:null,action:null},ne=[],re=-1;function ie(e){return{current:e}}function ae(e){0>re||(e.current=ne[re],ne[re]=null,re--)}function L(e,t){re++,ne[re]=e.current,e.current=t}var oe=ie(null),se=ie(null),ce=ie(null),le=ie(null);function ue(e,t){switch(L(ce,t),L(se,e),L(oe,null),t.nodeType){case 9:case 11:e=(e=t.documentElement)&&(e=e.namespaceURI)?Wd(e):0;break;default:if(e=t.tagName,t=t.namespaceURI)t=Wd(t),e=Gd(t,e);else switch(e){case`svg`:e=1;break;case`math`:e=2;break;default:e=0}}ae(oe),L(oe,e)}function de(){ae(oe),ae(se),ae(ce)}function fe(e){e.memoizedState!==null&&L(le,e);var t=oe.current,n=Gd(t,e.type);t!==n&&(L(se,e),L(oe,n))}function pe(e){se.current===e&&(ae(oe),ae(se)),le.current===e&&(ae(le),ep._currentValue=te)}var me,he;function ge(e){if(me===void 0)try{throw Error()}catch(e){var t=e.stack.trim().match(/\n( *(at )?)/);me=t&&t[1]||``,he=-1<e.stack.indexOf(`
    at`)?` (<anonymous>)`:-1<e.stack.indexOf(`@`)?`@unknown:0:0`:``}return`
`+me+e+he}var _e=!1;function ve(e,t){if(!e||_e)return``;_e=!0;var n=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{var r={DetermineComponentFrameRoot:function(){try{if(t){var n=function(){throw Error()};if(Object.defineProperty(n.prototype,"props",{set:function(){throw Error()}}),typeof Reflect==`object`&&Reflect.construct){try{Reflect.construct(n,[])}catch(e){var r=e}Reflect.construct(e,[],n)}else{try{n.call()}catch(e){r=e}e.call(n.prototype)}}else{try{throw Error()}catch(e){r=e}(n=e())&&typeof n.catch==`function`&&n.catch(function(){})}}catch(e){if(e&&r&&typeof e.stack==`string`)return[e.stack,r.stack]}return[null,null]}};r.DetermineComponentFrameRoot.displayName=`DetermineComponentFrameRoot`;var i=Object.getOwnPropertyDescriptor(r.DetermineComponentFrameRoot,`name`);i&&i.configurable&&Object.defineProperty(r.DetermineComponentFrameRoot,"name",{value:`DetermineComponentFrameRoot`});var a=r.DetermineComponentFrameRoot(),o=a[0],s=a[1];if(o&&s){var c=o.split(`
`),l=s.split(`
`);for(i=r=0;r<c.length&&!c[r].includes(`DetermineComponentFrameRoot`);)r++;for(;i<l.length&&!l[i].includes(`DetermineComponentFrameRoot`);)i++;if(r===c.length||i===l.length)for(r=c.length-1,i=l.length-1;1<=r&&0<=i&&c[r]!==l[i];)i--;for(;1<=r&&0<=i;r--,i--)if(c[r]!==l[i]){if(r!==1||i!==1)do if(r--,i--,0>i||c[r]!==l[i]){var u=`
`+c[r].replace(` at new `,` at `);return e.displayName&&u.includes(`<anonymous>`)&&(u=u.replace(`<anonymous>`,e.displayName)),u}while(1<=r&&0<=i);break}}}finally{_e=!1,Error.prepareStackTrace=n}return(n=e?e.displayName||e.name:``)?ge(n):``}function ye(e,t){switch(e.tag){case 26:case 27:case 5:return ge(e.type);case 16:return ge(`Lazy`);case 13:return e.child!==t&&t!==null?ge(`Suspense Fallback`):ge(`Suspense`);case 19:return ge(`SuspenseList`);case 0:case 15:return ve(e.type,!1);case 11:return ve(e.type.render,!1);case 1:return ve(e.type,!0);case 31:return ge(`Activity`);default:return``}}function be(e){try{var t=``,n=null;do t+=ye(e,n),n=e,e=e.return;while(e);return t}catch(e){return`
Error generating stack: `+e.message+`
`+e.stack}}var xe=Object.prototype.hasOwnProperty,Se=t.unstable_scheduleCallback,Ce=t.unstable_cancelCallback,we=t.unstable_shouldYield,Te=t.unstable_requestPaint,Ee=t.unstable_now,De=t.unstable_getCurrentPriorityLevel,Oe=t.unstable_ImmediatePriority,R=t.unstable_UserBlockingPriority,ke=t.unstable_NormalPriority,Ae=t.unstable_LowPriority,je=t.unstable_IdlePriority,Me=t.log,Ne=t.unstable_setDisableYieldValue,Pe=null,Fe=null;function Ie(e){if(typeof Me==`function`&&Ne(e),Fe&&typeof Fe.setStrictMode==`function`)try{Fe.setStrictMode(Pe,e)}catch{}}var Le=Math.clz32?Math.clz32:Be,Re=Math.log,ze=Math.LN2;function Be(e){return e>>>=0,e===0?32:31-(Re(e)/ze|0)|0}var Ve=256,He=262144,Ue=4194304;function We(e){var t=e&42;if(t!==0)return t;switch(e&-e){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:return 64;case 128:return 128;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:return e&261888;case 262144:case 524288:case 1048576:case 2097152:return e&3932160;case 4194304:case 8388608:case 16777216:case 33554432:return e&62914560;case 67108864:return 67108864;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 0;default:return e}}function Ge(e,t,n){var r=e.pendingLanes;if(r===0)return 0;var i=0,a=e.suspendedLanes,o=e.pingedLanes;e=e.warmLanes;var s=r&134217727;return s===0?(s=r&~a,s===0?o===0?n||(n=r&~e,n!==0&&(i=We(n))):i=We(o):i=We(s)):(r=s&~a,r===0?(o&=s,o===0?n||(n=s&~e,n!==0&&(i=We(n))):i=We(o)):i=We(r)),i===0?0:t!==0&&t!==i&&(t&a)===0&&(a=i&-i,n=t&-t,a>=n||a===32&&n&4194048)?t:i}function Ke(e,t){return(e.pendingLanes&~(e.suspendedLanes&~e.pingedLanes)&t)===0}function qe(e,t){switch(e){case 1:case 2:case 4:case 8:case 64:return t+250;case 16:case 32:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return t+5e3;case 4194304:case 8388608:case 16777216:case 33554432:return-1;case 67108864:case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function Je(){var e=Ue;return Ue<<=1,!(Ue&62914560)&&(Ue=4194304),e}function Ye(e){for(var t=[],n=0;31>n;n++)t.push(e);return t}function Xe(e,t){e.pendingLanes|=t,t!==268435456&&(e.suspendedLanes=0,e.pingedLanes=0,e.warmLanes=0)}function Ze(e,t,n,r,i,a){var o=e.pendingLanes;e.pendingLanes=n,e.suspendedLanes=0,e.pingedLanes=0,e.warmLanes=0,e.expiredLanes&=n,e.entangledLanes&=n,e.errorRecoveryDisabledLanes&=n,e.shellSuspendCounter=0;var s=e.entanglements,c=e.expirationTimes,l=e.hiddenUpdates;for(n=o&~n;0<n;){var u=31-Le(n),d=1<<u;s[u]=0,c[u]=-1;var f=l[u];if(f!==null)for(l[u]=null,u=0;u<f.length;u++){var p=f[u];p!==null&&(p.lane&=-536870913)}n&=~d}r!==0&&Qe(e,r,0),a!==0&&i===0&&e.tag!==0&&(e.suspendedLanes|=a&~(o&~t))}function Qe(e,t,n){e.pendingLanes|=t,e.suspendedLanes&=~t;var r=31-Le(t);e.entangledLanes|=t,e.entanglements[r]=e.entanglements[r]|1073741824|n&261930}function $e(e,t){var n=e.entangledLanes|=t;for(e=e.entanglements;n;){var r=31-Le(n),i=1<<r;i&t|e[r]&t&&(e[r]|=t),n&=~i}}function et(e,t){var n=t&-t;return n=n&42?1:tt(n),(n&(e.suspendedLanes|t))===0?n:0}function tt(e){switch(e){case 2:e=1;break;case 8:e=4;break;case 32:e=16;break;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:e=128;break;case 268435456:e=134217728;break;default:e=0}return e}function nt(e){return e&=-e,2<e?8<e?e&134217727?32:268435456:8:2}function rt(){var e=I.p;return e===0?(e=window.event,e===void 0?32:gp(e.type)):e}function z(e,t){var n=I.p;try{return I.p=e,t()}finally{I.p=n}}var it=Math.random().toString(36).slice(2),at=`__reactFiber$`+it,ot=`__reactProps$`+it,st=`__reactContainer$`+it,ct=`__reactEvents$`+it,lt=`__reactListeners$`+it,ut=`__reactHandles$`+it,dt=`__reactResources$`+it,ft=`__reactMarker$`+it;function pt(e){delete e[at],delete e[ot],delete e[ct],delete e[lt],delete e[ut]}function mt(e){var t=e[at];if(t)return t;for(var n=e.parentNode;n;){if(t=n[st]||n[at]){if(n=t.alternate,t.child!==null||n!==null&&n.child!==null)for(e=mf(e);e!==null;){if(n=e[at])return n;e=mf(e)}return t}e=n,n=e.parentNode}return null}function ht(e){if(e=e[at]||e[st]){var t=e.tag;if(t===5||t===6||t===13||t===31||t===26||t===27||t===3)return e}return null}function gt(e){var t=e.tag;if(t===5||t===26||t===27||t===6)return e.stateNode;throw Error(i(33))}function _t(e){var t=e[dt];return t||=e[dt]={hoistableStyles:new Map,hoistableScripts:new Map},t}function vt(e){e[ft]=!0}var yt=new Set,bt={};function xt(e,t){St(e,t),St(e+`Capture`,t)}function St(e,t){for(bt[e]=t,e=0;e<t.length;e++)yt.add(t[e])}var Ct=RegExp(`^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$`),wt={},Tt={};function Et(e){return xe.call(Tt,e)?!0:xe.call(wt,e)?!1:Ct.test(e)?Tt[e]=!0:(wt[e]=!0,!1)}function Dt(e,t,n){if(Et(t)){if(n===null)e.removeAttribute(t);else{switch(typeof n){case`undefined`:case`function`:case`symbol`:e.removeAttribute(t);return;case`boolean`:var r=t.toLowerCase().slice(0,5);if(r!==`data-`&&r!==`aria-`){e.removeAttribute(t);return}}e.setAttribute(t,``+n)}}}function B(e,t,n){if(n===null)e.removeAttribute(t);else{switch(typeof n){case`undefined`:case`function`:case`symbol`:case`boolean`:e.removeAttribute(t);return}e.setAttribute(t,``+n)}}function Ot(e,t,n,r){if(r===null)e.removeAttribute(n);else{switch(typeof r){case`undefined`:case`function`:case`symbol`:case`boolean`:e.removeAttribute(n);return}e.setAttributeNS(t,n,``+r)}}function kt(e){switch(typeof e){case`bigint`:case`boolean`:case`number`:case`string`:case`undefined`:return e;case`object`:return e;default:return``}}function At(e){var t=e.type;return(e=e.nodeName)&&e.toLowerCase()===`input`&&(t===`checkbox`||t===`radio`)}function jt(e,t,n){var r=Object.getOwnPropertyDescriptor(e.constructor.prototype,t);if(!e.hasOwnProperty(t)&&r!==void 0&&typeof r.get==`function`&&typeof r.set==`function`){var i=r.get,a=r.set;return Object.defineProperty(e,t,{configurable:!0,get:function(){return i.call(this)},set:function(e){n=``+e,a.call(this,e)}}),Object.defineProperty(e,t,{enumerable:r.enumerable}),{getValue:function(){return n},setValue:function(e){n=``+e},stopTracking:function(){e._valueTracker=null,delete e[t]}}}}function Mt(e){if(!e._valueTracker){var t=At(e)?`checked`:`value`;e._valueTracker=jt(e,t,``+e[t])}}function Nt(e){if(!e)return!1;var t=e._valueTracker;if(!t)return!0;var n=t.getValue(),r=``;return e&&(r=At(e)?e.checked?`true`:`false`:e.value),e=r,e!==n&&(t.setValue(e),!0)}function Pt(e){if(e||=typeof document<`u`?document:void 0,e===void 0)return null;try{return e.activeElement||e.body}catch{return e.body}}var Ft=/[\n"\\]/g;function It(e){return e.replace(Ft,function(e){return`\\`+e.charCodeAt(0).toString(16)+` `})}function Lt(e,t,n,r,i,a,o,s){e.name=``,o!=null&&typeof o!=`function`&&typeof o!=`symbol`&&typeof o!=`boolean`?e.type=o:e.removeAttribute(`type`),t==null?o!==`submit`&&o!==`reset`||e.removeAttribute(`value`):o===`number`?(t===0&&e.value===``||e.value!=t)&&(e.value=``+kt(t)):e.value!==``+kt(t)&&(e.value=``+kt(t)),t==null?n==null?r!=null&&e.removeAttribute(`value`):zt(e,o,kt(n)):zt(e,o,kt(t)),i==null&&a!=null&&(e.defaultChecked=!!a),i!=null&&(e.checked=i&&typeof i!=`function`&&typeof i!=`symbol`),s!=null&&typeof s!=`function`&&typeof s!=`symbol`&&typeof s!=`boolean`?e.name=``+kt(s):e.removeAttribute(`name`)}function Rt(e,t,n,r,i,a,o,s){if(a!=null&&typeof a!=`function`&&typeof a!=`symbol`&&typeof a!=`boolean`&&(e.type=a),t!=null||n!=null){if(!(a!==`submit`&&a!==`reset`||t!=null)){Mt(e);return}n=n==null?``:``+kt(n),t=t==null?n:``+kt(t),s||t===e.value||(e.value=t),e.defaultValue=t}r??=i,r=typeof r!=`function`&&typeof r!=`symbol`&&!!r,e.checked=s?e.checked:!!r,e.defaultChecked=!!r,o!=null&&typeof o!=`function`&&typeof o!=`symbol`&&typeof o!=`boolean`&&(e.name=o),Mt(e)}function zt(e,t,n){t===`number`&&Pt(e.ownerDocument)===e||e.defaultValue===``+n||(e.defaultValue=``+n)}function Bt(e,t,n,r){if(e=e.options,t){t={};for(var i=0;i<n.length;i++)t[`$`+n[i]]=!0;for(n=0;n<e.length;n++)i=t.hasOwnProperty(`$`+e[n].value),e[n].selected!==i&&(e[n].selected=i),i&&r&&(e[n].defaultSelected=!0)}else{for(n=``+kt(n),t=null,i=0;i<e.length;i++){if(e[i].value===n){e[i].selected=!0,r&&(e[i].defaultSelected=!0);return}t!==null||e[i].disabled||(t=e[i])}t!==null&&(t.selected=!0)}}function Vt(e,t,n){if(t!=null&&(t=``+kt(t),t!==e.value&&(e.value=t),n==null)){e.defaultValue!==t&&(e.defaultValue=t);return}e.defaultValue=n==null?``:``+kt(n)}function Ht(e,t,n,r){if(t==null){if(r!=null){if(n!=null)throw Error(i(92));if(P(r)){if(1<r.length)throw Error(i(93));r=r[0]}n=r}n??=``,t=n}n=kt(t),e.defaultValue=n,r=e.textContent,r===n&&r!==``&&r!==null&&(e.value=r),Mt(e)}function Ut(e,t){if(t){var n=e.firstChild;if(n&&n===e.lastChild&&n.nodeType===3){n.nodeValue=t;return}}e.textContent=t}var Wt=new Set(`animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp`.split(` `));function Gt(e,t,n){var r=t.indexOf(`--`)===0;n==null||typeof n==`boolean`||n===``?r?e.setProperty(t,``):t===`float`?e.cssFloat=``:e[t]=``:r?e.setProperty(t,n):typeof n!=`number`||n===0||Wt.has(t)?t===`float`?e.cssFloat=n:e[t]=(``+n).trim():e[t]=n+`px`}function Kt(e,t,n){if(t!=null&&typeof t!=`object`)throw Error(i(62));if(e=e.style,n!=null){for(var r in n)!n.hasOwnProperty(r)||t!=null&&t.hasOwnProperty(r)||(r.indexOf(`--`)===0?e.setProperty(r,``):r===`float`?e.cssFloat=``:e[r]=``);for(var a in t)r=t[a],t.hasOwnProperty(a)&&n[a]!==r&&Gt(e,a,r)}else for(var o in t)t.hasOwnProperty(o)&&Gt(e,o,t[o])}function qt(e){if(e.indexOf(`-`)===-1)return!1;switch(e){case`annotation-xml`:case`color-profile`:case`font-face`:case`font-face-src`:case`font-face-uri`:case`font-face-format`:case`font-face-name`:case`missing-glyph`:return!1;default:return!0}}var Jt=new Map([[`acceptCharset`,`accept-charset`],[`htmlFor`,`for`],[`httpEquiv`,`http-equiv`],[`crossOrigin`,`crossorigin`],[`accentHeight`,`accent-height`],[`alignmentBaseline`,`alignment-baseline`],[`arabicForm`,`arabic-form`],[`baselineShift`,`baseline-shift`],[`capHeight`,`cap-height`],[`clipPath`,`clip-path`],[`clipRule`,`clip-rule`],[`colorInterpolation`,`color-interpolation`],[`colorInterpolationFilters`,`color-interpolation-filters`],[`colorProfile`,`color-profile`],[`colorRendering`,`color-rendering`],[`dominantBaseline`,`dominant-baseline`],[`enableBackground`,`enable-background`],[`fillOpacity`,`fill-opacity`],[`fillRule`,`fill-rule`],[`floodColor`,`flood-color`],[`floodOpacity`,`flood-opacity`],[`fontFamily`,`font-family`],[`fontSize`,`font-size`],[`fontSizeAdjust`,`font-size-adjust`],[`fontStretch`,`font-stretch`],[`fontStyle`,`font-style`],[`fontVariant`,`font-variant`],[`fontWeight`,`font-weight`],[`glyphName`,`glyph-name`],[`glyphOrientationHorizontal`,`glyph-orientation-horizontal`],[`glyphOrientationVertical`,`glyph-orientation-vertical`],[`horizAdvX`,`horiz-adv-x`],[`horizOriginX`,`horiz-origin-x`],[`imageRendering`,`image-rendering`],[`letterSpacing`,`letter-spacing`],[`lightingColor`,`lighting-color`],[`markerEnd`,`marker-end`],[`markerMid`,`marker-mid`],[`markerStart`,`marker-start`],[`overlinePosition`,`overline-position`],[`overlineThickness`,`overline-thickness`],[`paintOrder`,`paint-order`],[`panose-1`,`panose-1`],[`pointerEvents`,`pointer-events`],[`renderingIntent`,`rendering-intent`],[`shapeRendering`,`shape-rendering`],[`stopColor`,`stop-color`],[`stopOpacity`,`stop-opacity`],[`strikethroughPosition`,`strikethrough-position`],[`strikethroughThickness`,`strikethrough-thickness`],[`strokeDasharray`,`stroke-dasharray`],[`strokeDashoffset`,`stroke-dashoffset`],[`strokeLinecap`,`stroke-linecap`],[`strokeLinejoin`,`stroke-linejoin`],[`strokeMiterlimit`,`stroke-miterlimit`],[`strokeOpacity`,`stroke-opacity`],[`strokeWidth`,`stroke-width`],[`textAnchor`,`text-anchor`],[`textDecoration`,`text-decoration`],[`textRendering`,`text-rendering`],[`transformOrigin`,`transform-origin`],[`underlinePosition`,`underline-position`],[`underlineThickness`,`underline-thickness`],[`unicodeBidi`,`unicode-bidi`],[`unicodeRange`,`unicode-range`],[`unitsPerEm`,`units-per-em`],[`vAlphabetic`,`v-alphabetic`],[`vHanging`,`v-hanging`],[`vIdeographic`,`v-ideographic`],[`vMathematical`,`v-mathematical`],[`vectorEffect`,`vector-effect`],[`vertAdvY`,`vert-adv-y`],[`vertOriginX`,`vert-origin-x`],[`vertOriginY`,`vert-origin-y`],[`wordSpacing`,`word-spacing`],[`writingMode`,`writing-mode`],[`xmlnsXlink`,`xmlns:xlink`],[`xHeight`,`x-height`]]),Yt=/^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i;function Xt(e){return Yt.test(``+e)?`javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')`:e}function Zt(){}var Qt=null;function $t(e){return e=e.target||e.srcElement||window,e.correspondingUseElement&&(e=e.correspondingUseElement),e.nodeType===3?e.parentNode:e}var en=null,tn=null;function nn(e){var t=ht(e);if(t&&(e=t.stateNode)){var n=e[ot]||null;a:switch(e=t.stateNode,t.type){case`input`:if(Lt(e,n.value,n.defaultValue,n.defaultValue,n.checked,n.defaultChecked,n.type,n.name),t=n.name,n.type===`radio`&&t!=null){for(n=e;n.parentNode;)n=n.parentNode;for(n=n.querySelectorAll(`input[name="`+It(``+t)+`"][type="radio"]`),t=0;t<n.length;t++){var r=n[t];if(r!==e&&r.form===e.form){var a=r[ot]||null;if(!a)throw Error(i(90));Lt(r,a.value,a.defaultValue,a.defaultValue,a.checked,a.defaultChecked,a.type,a.name)}}for(t=0;t<n.length;t++)r=n[t],r.form===e.form&&Nt(r)}break a;case`textarea`:Vt(e,n.value,n.defaultValue);break a;case`select`:t=n.value,t!=null&&Bt(e,!!n.multiple,t,!1)}}}var rn=!1;function an(e,t,n){if(rn)return e(t,n);rn=!0;try{return e(t)}finally{if(rn=!1,(en!==null||tn!==null)&&(Su(),en&&(t=en,e=tn,tn=en=null,nn(t),e)))for(t=0;t<e.length;t++)nn(e[t])}}function on(e,t){var n=e.stateNode;if(n===null)return null;var r=n[ot]||null;if(r===null)return null;n=r[t];a:switch(t){case`onClick`:case`onClickCapture`:case`onDoubleClick`:case`onDoubleClickCapture`:case`onMouseDown`:case`onMouseDownCapture`:case`onMouseMove`:case`onMouseMoveCapture`:case`onMouseUp`:case`onMouseUpCapture`:case`onMouseEnter`:(r=!r.disabled)||(e=e.type,r=e!==`button`&&e!==`input`&&e!==`select`&&e!==`textarea`),e=!r;break a;default:e=!1}if(e)return null;if(n&&typeof n!=`function`)throw Error(i(231,t,typeof n));return n}var sn=!(typeof window>`u`||window.document===void 0||window.document.createElement===void 0),cn=!1;if(sn)try{var ln={};Object.defineProperty(ln,"passive",{get:function(){cn=!0}}),window.addEventListener(`test`,ln,ln),window.removeEventListener(`test`,ln,ln)}catch{cn=!1}var un=null,dn=null,fn=null;function pn(){if(fn)return fn;var e,t=dn,n=t.length,r,i=`value`in un?un.value:un.textContent,a=i.length;for(e=0;e<n&&t[e]===i[e];e++);var o=n-e;for(r=1;r<=o&&t[n-r]===i[a-r];r++);return fn=i.slice(e,1<r?1-r:void 0)}function mn(e){var t=e.keyCode;return`charCode`in e?(e=e.charCode,e===0&&t===13&&(e=13)):e=t,e===10&&(e=13),32<=e||e===13?e:0}function hn(){return!0}function gn(){return!1}function _n(e){function t(t,n,r,i,a){for(var o in this._reactName=t,this._targetInst=r,this.type=n,this.nativeEvent=i,this.target=a,this.currentTarget=null,e)e.hasOwnProperty(o)&&(t=e[o],this[o]=t?t(i):i[o]);return this.isDefaultPrevented=(i.defaultPrevented==null?!1===i.returnValue:i.defaultPrevented)?hn:gn,this.isPropagationStopped=gn,this}return h(t.prototype,{preventDefault:function(){this.defaultPrevented=!0;var e=this.nativeEvent;e&&(e.preventDefault?e.preventDefault():typeof e.returnValue!=`unknown`&&(e.returnValue=!1),this.isDefaultPrevented=hn)},stopPropagation:function(){var e=this.nativeEvent;e&&(e.stopPropagation?e.stopPropagation():typeof e.cancelBubble!=`unknown`&&(e.cancelBubble=!0),this.isPropagationStopped=hn)},persist:function(){},isPersistent:hn}),t}var vn={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(e){return e.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},yn=_n(vn),bn=h({},vn,{view:0,detail:0}),xn=_n(bn),Sn,Cn,wn,Tn=h({},bn,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:In,button:0,buttons:0,relatedTarget:function(e){return e.relatedTarget===void 0?e.fromElement===e.srcElement?e.toElement:e.fromElement:e.relatedTarget},movementX:function(e){return`movementX`in e?e.movementX:(e!==wn&&(wn&&e.type===`mousemove`?(Sn=e.screenX-wn.screenX,Cn=e.screenY-wn.screenY):Cn=Sn=0,wn=e),Sn)},movementY:function(e){return`movementY`in e?e.movementY:Cn}}),En=_n(Tn),Dn=_n(h({},Tn,{dataTransfer:0})),On=_n(h({},bn,{relatedTarget:0})),kn=_n(h({},vn,{animationName:0,elapsedTime:0,pseudoElement:0})),An=_n(h({},vn,{clipboardData:function(e){return`clipboardData`in e?e.clipboardData:window.clipboardData}})),jn=_n(h({},vn,{data:0})),Mn={Esc:`Escape`,Spacebar:` `,Left:`ArrowLeft`,Up:`ArrowUp`,Right:`ArrowRight`,Down:`ArrowDown`,Del:`Delete`,Win:`OS`,Menu:`ContextMenu`,Apps:`ContextMenu`,Scroll:`ScrollLock`,MozPrintableKey:`Unidentified`},Nn={8:`Backspace`,9:`Tab`,12:`Clear`,13:`Enter`,16:`Shift`,17:`Control`,18:`Alt`,19:`Pause`,20:`CapsLock`,27:`Escape`,32:` `,33:`PageUp`,34:`PageDown`,35:`End`,36:`Home`,37:`ArrowLeft`,38:`ArrowUp`,39:`ArrowRight`,40:`ArrowDown`,45:`Insert`,46:`Delete`,112:`F1`,113:`F2`,114:`F3`,115:`F4`,116:`F5`,117:`F6`,118:`F7`,119:`F8`,120:`F9`,121:`F10`,122:`F11`,123:`F12`,144:`NumLock`,145:`ScrollLock`,224:`Meta`},Pn={Alt:`altKey`,Control:`ctrlKey`,Meta:`metaKey`,Shift:`shiftKey`};function Fn(e){var t=this.nativeEvent;return t.getModifierState?t.getModifierState(e):(e=Pn[e])?!!t[e]:!1}function In(){return Fn}var Ln=_n(h({},bn,{key:function(e){if(e.key){var t=Mn[e.key]||e.key;if(t!==`Unidentified`)return t}return e.type===`keypress`?(e=mn(e),e===13?`Enter`:String.fromCharCode(e)):e.type===`keydown`||e.type===`keyup`?Nn[e.keyCode]||`Unidentified`:``},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:In,charCode:function(e){return e.type===`keypress`?mn(e):0},keyCode:function(e){return e.type===`keydown`||e.type===`keyup`?e.keyCode:0},which:function(e){return e.type===`keypress`?mn(e):e.type===`keydown`||e.type===`keyup`?e.keyCode:0}})),Rn=_n(h({},Tn,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0})),zn=_n(h({},bn,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:In})),Bn=_n(h({},vn,{propertyName:0,elapsedTime:0,pseudoElement:0})),Vn=_n(h({},Tn,{deltaX:function(e){return`deltaX`in e?e.deltaX:`wheelDeltaX`in e?-e.wheelDeltaX:0},deltaY:function(e){return`deltaY`in e?e.deltaY:`wheelDeltaY`in e?-e.wheelDeltaY:`wheelDelta`in e?-e.wheelDelta:0},deltaZ:0,deltaMode:0})),Hn=_n(h({},vn,{newState:0,oldState:0})),Un=[9,13,27,32],Wn=sn&&`CompositionEvent`in window,Gn=null;sn&&`documentMode`in document&&(Gn=document.documentMode);var Kn=sn&&`TextEvent`in window&&!Gn,qn=sn&&(!Wn||Gn&&8<Gn&&11>=Gn),Jn=` `,Yn=!1;function Xn(e,t){switch(e){case`keyup`:return Un.indexOf(t.keyCode)!==-1;case`keydown`:return t.keyCode!==229;case`keypress`:case`mousedown`:case`focusout`:return!0;default:return!1}}function Zn(e){return e=e.detail,typeof e==`object`&&`data`in e?e.data:null}var Qn=!1;function $n(e,t){switch(e){case`compositionend`:return Zn(t);case`keypress`:return t.which===32?(Yn=!0,Jn):null;case`textInput`:return e=t.data,e===Jn&&Yn?null:e;default:return null}}function er(e,t){if(Qn)return e===`compositionend`||!Wn&&Xn(e,t)?(e=pn(),fn=dn=un=null,Qn=!1,e):null;switch(e){case`paste`:return null;case`keypress`:if(!(t.ctrlKey||t.altKey||t.metaKey)||t.ctrlKey&&t.altKey){if(t.char&&1<t.char.length)return t.char;if(t.which)return String.fromCharCode(t.which)}return null;case`compositionend`:return qn&&t.locale!==`ko`?null:t.data;default:return null}}var tr={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function nr(e){var t=e&&e.nodeName&&e.nodeName.toLowerCase();return t===`input`?!!tr[e.type]:t===`textarea`}function rr(e,t,n,r){en?tn?tn.push(r):tn=[r]:en=r,t=Od(t,`onChange`),0<t.length&&(n=new yn(`onChange`,`change`,null,n,r),e.push({event:n,listeners:t}))}var ir=null,ar=null;function or(e){xd(e,0)}function sr(e){if(Nt(gt(e)))return e}function cr(e,t){if(e===`change`)return t}var lr=!1;if(sn){var ur;if(sn){var dr=`oninput`in document;if(!dr){var fr=document.createElement(`div`);fr.setAttribute(`oninput`,`return;`),dr=typeof fr.oninput==`function`}ur=dr}else ur=!1;lr=ur&&(!document.documentMode||9<document.documentMode)}function pr(){ir&&(ir.detachEvent(`onpropertychange`,mr),ar=ir=null)}function mr(e){if(e.propertyName===`value`&&sr(ar)){var t=[];rr(t,ar,e,$t(e)),an(or,t)}}function hr(e,t,n){e===`focusin`?(pr(),ir=t,ar=n,ir.attachEvent(`onpropertychange`,mr)):e===`focusout`&&pr()}function gr(e){if(e===`selectionchange`||e===`keyup`||e===`keydown`)return sr(ar)}function _r(e,t){if(e===`click`)return sr(t)}function vr(e,t){if(e===`input`||e===`change`)return sr(t)}function yr(e,t){return e===t&&(e!==0||1/e==1/t)||e!==e&&t!==t}var br=typeof Object.is==`function`?Object.is:yr;function xr(e,t){if(br(e,t))return!0;if(typeof e!=`object`||!e||typeof t!=`object`||!t)return!1;var n=Object.keys(e),r=Object.keys(t);if(n.length!==r.length)return!1;for(r=0;r<n.length;r++){var i=n[r];if(!xe.call(t,i)||!br(e[i],t[i]))return!1}return!0}function Sr(e){for(;e&&e.firstChild;)e=e.firstChild;return e}function Cr(e,t){var n=Sr(e);e=0;for(var r;n;){if(n.nodeType===3){if(r=e+n.textContent.length,e<=t&&r>=t)return{node:n,offset:t-e};e=r}a:{for(;n;){if(n.nextSibling){n=n.nextSibling;break a}n=n.parentNode}n=void 0}n=Sr(n)}}function wr(e,t){return e&&t?e===t?!0:e&&e.nodeType===3?!1:t&&t.nodeType===3?wr(e,t.parentNode):`contains`in e?e.contains(t):e.compareDocumentPosition?!!(e.compareDocumentPosition(t)&16):!1:!1}function Tr(e){e=e!=null&&e.ownerDocument!=null&&e.ownerDocument.defaultView!=null?e.ownerDocument.defaultView:window;for(var t=Pt(e.document);t instanceof e.HTMLIFrameElement;){try{var n=typeof t.contentWindow.location.href==`string`}catch{n=!1}if(n)e=t.contentWindow;else break;t=Pt(e.document)}return t}function Er(e){var t=e&&e.nodeName&&e.nodeName.toLowerCase();return t&&(t===`input`&&(e.type===`text`||e.type===`search`||e.type===`tel`||e.type===`url`||e.type===`password`)||t===`textarea`||e.contentEditable===`true`)}var Dr=sn&&`documentMode`in document&&11>=document.documentMode,Or=null,kr=null,Ar=null,jr=!1;function Mr(e,t,n){var r=n.window===n?n.document:n.nodeType===9?n:n.ownerDocument;jr||Or==null||Or!==Pt(r)||(r=Or,`selectionStart`in r&&Er(r)?r={start:r.selectionStart,end:r.selectionEnd}:(r=(r.ownerDocument&&r.ownerDocument.defaultView||window).getSelection(),r={anchorNode:r.anchorNode,anchorOffset:r.anchorOffset,focusNode:r.focusNode,focusOffset:r.focusOffset}),Ar&&xr(Ar,r)||(Ar=r,r=Od(kr,`onSelect`),0<r.length&&(t=new yn(`onSelect`,`select`,null,t,n),e.push({event:t,listeners:r}),t.target=Or)))}function Nr(e,t){var n={};return n[e.toLowerCase()]=t.toLowerCase(),n[`Webkit`+e]=`webkit`+t,n[`Moz`+e]=`moz`+t,n}var Pr={animationend:Nr(`Animation`,`AnimationEnd`),animationiteration:Nr(`Animation`,`AnimationIteration`),animationstart:Nr(`Animation`,`AnimationStart`),transitionrun:Nr(`Transition`,`TransitionRun`),transitionstart:Nr(`Transition`,`TransitionStart`),transitioncancel:Nr(`Transition`,`TransitionCancel`),transitionend:Nr(`Transition`,`TransitionEnd`)},Fr={},Ir={};sn&&(Ir=document.createElement(`div`).style,`AnimationEvent`in window||(delete Pr.animationend.animation,delete Pr.animationiteration.animation,delete Pr.animationstart.animation),`TransitionEvent`in window||delete Pr.transitionend.transition);function Lr(e){if(Fr[e])return Fr[e];if(!Pr[e])return e;var t=Pr[e],n;for(n in t)if(t.hasOwnProperty(n)&&n in Ir)return Fr[e]=t[n];return e}var Rr=Lr(`animationend`),zr=Lr(`animationiteration`),Br=Lr(`animationstart`),Vr=Lr(`transitionrun`),Hr=Lr(`transitionstart`),Ur=Lr(`transitioncancel`),Wr=Lr(`transitionend`),Gr=new Map,Kr=`abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel`.split(` `);Kr.push(`scrollEnd`);function qr(e,t){Gr.set(e,t),xt(t,[e])}var Jr=typeof reportError==`function`?reportError:function(e){if(typeof window==`object`&&typeof window.ErrorEvent==`function`){var t=new window.ErrorEvent(`error`,{bubbles:!0,cancelable:!0,message:typeof e==`object`&&e&&typeof e.message==`string`?String(e.message):String(e),error:e});if(!window.dispatchEvent(t))return}else if(typeof process==`object`&&typeof process.emit==`function`){process.emit(`uncaughtException`,e);return}console.error(e)},Yr=[],Xr=0,Zr=0;function Qr(){for(var e=Xr,t=Zr=Xr=0;t<e;){var n=Yr[t];Yr[t++]=null;var r=Yr[t];Yr[t++]=null;var i=Yr[t];Yr[t++]=null;var a=Yr[t];if(Yr[t++]=null,r!==null&&i!==null){var o=r.pending;o===null?i.next=i:(i.next=o.next,o.next=i),r.pending=i}a!==0&&ni(n,i,a)}}function $r(e,t,n,r){Yr[Xr++]=e,Yr[Xr++]=t,Yr[Xr++]=n,Yr[Xr++]=r,Zr|=r,e.lanes|=r,e=e.alternate,e!==null&&(e.lanes|=r)}function ei(e,t,n,r){return $r(e,t,n,r),ri(e)}function ti(e,t){return $r(e,null,null,t),ri(e)}function ni(e,t,n){e.lanes|=n;var r=e.alternate;r!==null&&(r.lanes|=n);for(var i=!1,a=e.return;a!==null;)a.childLanes|=n,r=a.alternate,r!==null&&(r.childLanes|=n),a.tag===22&&(e=a.stateNode,e===null||e._visibility&1||(i=!0)),e=a,a=a.return;return e.tag===3?(a=e.stateNode,i&&t!==null&&(i=31-Le(n),e=a.hiddenUpdates,r=e[i],r===null?e[i]=[t]:r.push(t),t.lane=n|536870912),a):null}function ri(e){if(50<pu)throw pu=0,mu=null,Error(i(185));for(var t=e.return;t!==null;)e=t,t=e.return;return e.tag===3?e.stateNode:null}var ii={};function ai(e,t,n,r){this.tag=e,this.key=n,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.refCleanup=this.ref=null,this.pendingProps=t,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=r,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function oi(e,t,n,r){return new ai(e,t,n,r)}function si(e){return e=e.prototype,!(!e||!e.isReactComponent)}function ci(e,t){var n=e.alternate;return n===null?(n=oi(e.tag,t,e.key,e.mode),n.elementType=e.elementType,n.type=e.type,n.stateNode=e.stateNode,n.alternate=e,e.alternate=n):(n.pendingProps=t,n.type=e.type,n.flags=0,n.subtreeFlags=0,n.deletions=null),n.flags=e.flags&65011712,n.childLanes=e.childLanes,n.lanes=e.lanes,n.child=e.child,n.memoizedProps=e.memoizedProps,n.memoizedState=e.memoizedState,n.updateQueue=e.updateQueue,t=e.dependencies,n.dependencies=t===null?null:{lanes:t.lanes,firstContext:t.firstContext},n.sibling=e.sibling,n.index=e.index,n.ref=e.ref,n.refCleanup=e.refCleanup,n}function li(e,t){e.flags&=65011714;var n=e.alternate;return n===null?(e.childLanes=0,e.lanes=t,e.child=null,e.subtreeFlags=0,e.memoizedProps=null,e.memoizedState=null,e.updateQueue=null,e.dependencies=null,e.stateNode=null):(e.childLanes=n.childLanes,e.lanes=n.lanes,e.child=n.child,e.subtreeFlags=0,e.deletions=null,e.memoizedProps=n.memoizedProps,e.memoizedState=n.memoizedState,e.updateQueue=n.updateQueue,e.type=n.type,t=n.dependencies,e.dependencies=t===null?null:{lanes:t.lanes,firstContext:t.firstContext}),e}function ui(e,t,n,r,a,o){var s=0;if(r=e,typeof e==`function`)si(e)&&(s=1);else if(typeof e==`string`)s=Gf(e,n,oe.current)?26:e===`html`||e===`head`||e===`body`?27:5;else a:switch(e){case k:return e=oi(31,n,t,a),e.elementType=k,e.lanes=o,e;case y:return di(n.children,a,o,t);case b:s=8,a|=24;break;case x:return e=oi(12,n,t,a|2),e.elementType=x,e.lanes=o,e;case T:return e=oi(13,n,t,a),e.elementType=T,e.lanes=o,e;case E:return e=oi(19,n,t,a),e.elementType=E,e.lanes=o,e;default:if(typeof e==`object`&&e)switch(e.$$typeof){case C:s=10;break a;case S:s=9;break a;case w:s=11;break a;case D:s=14;break a;case O:s=16,r=null;break a}s=29,n=Error(i(130,e===null?`null`:typeof e,``)),r=null}return t=oi(s,n,t,a),t.elementType=e,t.type=r,t.lanes=o,t}function di(e,t,n,r){return e=oi(7,e,r,t),e.lanes=n,e}function fi(e,t,n){return e=oi(6,e,null,t),e.lanes=n,e}function pi(e){var t=oi(18,null,null,0);return t.stateNode=e,t}function mi(e,t,n){return t=oi(4,e.children===null?[]:e.children,e.key,t),t.lanes=n,t.stateNode={containerInfo:e.containerInfo,pendingChildren:null,implementation:e.implementation},t}var hi=new WeakMap;function gi(e,t){if(typeof e==`object`&&e){var n=hi.get(e);return n===void 0?(t={value:e,source:t,stack:be(t)},hi.set(e,t),t):n}return{value:e,source:t,stack:be(t)}}var _i=[],vi=0,yi=null,bi=0,xi=[],Si=0,Ci=null,wi=1,Ti=``;function Ei(e,t){_i[vi++]=bi,_i[vi++]=yi,yi=e,bi=t}function Di(e,t,n){xi[Si++]=wi,xi[Si++]=Ti,xi[Si++]=Ci,Ci=e;var r=wi;e=Ti;var i=32-Le(r)-1;r&=~(1<<i),n+=1;var a=32-Le(t)+i;if(30<a){var o=i-i%5;a=(r&(1<<o)-1).toString(32),r>>=o,i-=o,wi=1<<32-Le(t)+i|n<<i|r,Ti=a+e}else wi=1<<a|n<<i|r,Ti=e}function Oi(e){e.return!==null&&(Ei(e,1),Di(e,1,0))}function ki(e){for(;e===yi;)yi=_i[--vi],_i[vi]=null,bi=_i[--vi],_i[vi]=null;for(;e===Ci;)Ci=xi[--Si],xi[Si]=null,Ti=xi[--Si],xi[Si]=null,wi=xi[--Si],xi[Si]=null}function Ai(e,t){xi[Si++]=wi,xi[Si++]=Ti,xi[Si++]=Ci,wi=t.id,Ti=t.overflow,Ci=e}var ji=null,Mi=null,V=!1,Ni=null,Pi=!1,Fi=Error(i(519));function Ii(e){throw Hi(gi(Error(i(418,1<arguments.length&&arguments[1]!==void 0&&arguments[1]?`text`:`HTML`,``)),e)),Fi}function Li(e){var t=e.stateNode,n=e.type,r=e.memoizedProps;switch(t[at]=e,t[ot]=r,n){case`dialog`:X(`cancel`,t),X(`close`,t);break;case`iframe`:case`object`:case`embed`:X(`load`,t);break;case`video`:case`audio`:for(n=0;n<yd.length;n++)X(yd[n],t);break;case`source`:X(`error`,t);break;case`img`:case`image`:case`link`:X(`error`,t),X(`load`,t);break;case`details`:X(`toggle`,t);break;case`input`:X(`invalid`,t),Rt(t,r.value,r.defaultValue,r.checked,r.defaultChecked,r.type,r.name,!0);break;case`select`:X(`invalid`,t);break;case`textarea`:X(`invalid`,t),Ht(t,r.value,r.defaultValue,r.children)}n=r.children,typeof n!=`string`&&typeof n!=`number`&&typeof n!=`bigint`||t.textContent===``+n||!0===r.suppressHydrationWarning||Pd(t.textContent,n)?(r.popover!=null&&(X(`beforetoggle`,t),X(`toggle`,t)),r.onScroll!=null&&X(`scroll`,t),r.onScrollEnd!=null&&X(`scrollend`,t),r.onClick!=null&&(t.onclick=Zt),t=!0):t=!1,t||Ii(e,!0)}function Ri(e){for(ji=e.return;ji;)switch(ji.tag){case 5:case 31:case 13:Pi=!1;return;case 27:case 3:Pi=!0;return;default:ji=ji.return}}function zi(e){if(e!==ji)return!1;if(!V)return Ri(e),V=!0,!1;var t=e.tag,n;if((n=t!==3&&t!==27)&&((n=t===5)&&(n=e.type,n=n===`form`||n===`button`||Kd(e.type,e.memoizedProps)),n=!n),n&&Mi&&Ii(e),Ri(e),t===13){if(e=e.memoizedState,e=e===null?null:e.dehydrated,!e)throw Error(i(317));Mi=pf(e)}else if(t===31){if(e=e.memoizedState,e=e===null?null:e.dehydrated,!e)throw Error(i(317));Mi=pf(e)}else t===27?(t=Mi,ef(e.type)?(e=ff,ff=null,Mi=e):Mi=t):Mi=ji?df(e.stateNode.nextSibling):null;return!0}function Bi(){Mi=ji=null,V=!1}function Vi(){var e=Ni;return e!==null&&($l===null?$l=e:$l.push.apply($l,e),Ni=null),e}function Hi(e){Ni===null?Ni=[e]:Ni.push(e)}var Ui=ie(null),Wi=null,Gi=null;function Ki(e,t,n){L(Ui,t._currentValue),t._currentValue=n}function qi(e){e._currentValue=Ui.current,ae(Ui)}function Ji(e,t,n){for(;e!==null;){var r=e.alternate;if((e.childLanes&t)===t?r!==null&&(r.childLanes&t)!==t&&(r.childLanes|=t):(e.childLanes|=t,r!==null&&(r.childLanes|=t)),e===n)break;e=e.return}}function Yi(e,t,n,r){var a=e.child;for(a!==null&&(a.return=e);a!==null;){var o=a.dependencies;if(o!==null){var s=a.child;o=o.firstContext;a:for(;o!==null;){var c=o;o=a;for(var l=0;l<t.length;l++)if(c.context===t[l]){o.lanes|=n,c=o.alternate,c!==null&&(c.lanes|=n),Ji(o.return,n,e),r||(s=null);break a}o=c.next}}else if(a.tag===18){if(s=a.return,s===null)throw Error(i(341));s.lanes|=n,o=s.alternate,o!==null&&(o.lanes|=n),Ji(s,n,e),s=null}else s=a.child;if(s!==null)s.return=a;else for(s=a;s!==null;){if(s===e){s=null;break}if(a=s.sibling,a!==null){a.return=s.return,s=a;break}s=s.return}a=s}}function Xi(e,t,n,r){e=null;for(var a=t,o=!1;a!==null;){if(!o){if(a.flags&524288)o=!0;else if(a.flags&262144)break}if(a.tag===10){var s=a.alternate;if(s===null)throw Error(i(387));if(s=s.memoizedProps,s!==null){var c=a.type;br(a.pendingProps.value,s.value)||(e===null?e=[c]:e.push(c))}}else if(a===le.current){if(s=a.alternate,s===null)throw Error(i(387));s.memoizedState.memoizedState!==a.memoizedState.memoizedState&&(e===null?e=[ep]:e.push(ep))}a=a.return}e!==null&&Yi(t,e,n,r),t.flags|=262144}function Zi(e){for(e=e.firstContext;e!==null;){if(!br(e.context._currentValue,e.memoizedValue))return!0;e=e.next}return!1}function Qi(e){Wi=e,Gi=null,e=e.dependencies,e!==null&&(e.firstContext=null)}function $i(e){return ta(Wi,e)}function ea(e,t){return Wi===null&&Qi(e),ta(e,t)}function ta(e,t){var n=t._currentValue;if(t={context:t,memoizedValue:n,next:null},Gi===null){if(e===null)throw Error(i(308));Gi=t,e.dependencies={lanes:0,firstContext:t},e.flags|=524288}else Gi=Gi.next=t;return n}var na=typeof AbortController<`u`?AbortController:function(){var e=[],t=this.signal={aborted:!1,addEventListener:function(t,n){e.push(n)}};this.abort=function(){t.aborted=!0,e.forEach(function(e){return e()})}},ra=t.unstable_scheduleCallback,ia=t.unstable_NormalPriority,aa={$$typeof:C,Consumer:null,Provider:null,_currentValue:null,_currentValue2:null,_threadCount:0};function oa(){return{controller:new na,data:new Map,refCount:0}}function sa(e){e.refCount--,e.refCount===0&&ra(ia,function(){e.controller.abort()})}var ca=null,la=0,ua=0,da=null;function fa(e,t){if(ca===null){var n=ca=[];la=0,ua=pd(),da={status:`pending`,value:void 0,then:function(e){n.push(e)}}}return la++,t.then(pa,pa),t}function pa(){if(--la===0&&ca!==null){da!==null&&(da.status=`fulfilled`);var e=ca;ca=null,ua=0,da=null;for(var t=0;t<e.length;t++)(0,e[t])()}}function ma(e,t){var n=[],r={status:`pending`,value:null,reason:null,then:function(e){n.push(e)}};return e.then(function(){r.status=`fulfilled`,r.value=t;for(var e=0;e<n.length;e++)(0,n[e])(t)},function(e){for(r.status=`rejected`,r.reason=e,e=0;e<n.length;e++)(0,n[e])(void 0)}),r}var ha=F.S;F.S=function(e,t){nu=Ee(),typeof t==`object`&&t&&typeof t.then==`function`&&fa(e,t),ha!==null&&ha(e,t)};var ga=ie(null);function _a(){var e=ga.current;return e===null?K.pooledCache:e}function va(e,t){t===null?L(ga,ga.current):L(ga,t.pool)}function ya(){var e=_a();return e===null?null:{parent:aa._currentValue,pool:e}}var ba=Error(i(460)),xa=Error(i(474)),Sa=Error(i(542)),Ca={then:function(){}};function wa(e){return e=e.status,e===`fulfilled`||e===`rejected`}function Ta(e,t,n){switch(n=e[n],n===void 0?e.push(t):n!==t&&(t.then(Zt,Zt),t=n),t.status){case`fulfilled`:return t.value;case`rejected`:throw e=t.reason,ka(e),e;default:if(typeof t.status==`string`)t.then(Zt,Zt);else{if(e=K,e!==null&&100<e.shellSuspendCounter)throw Error(i(482));e=t,e.status=`pending`,e.then(function(e){if(t.status===`pending`){var n=t;n.status=`fulfilled`,n.value=e}},function(e){if(t.status===`pending`){var n=t;n.status=`rejected`,n.reason=e}})}switch(t.status){case`fulfilled`:return t.value;case`rejected`:throw e=t.reason,ka(e),e}throw Da=t,ba}}function Ea(e){try{var t=e._init;return t(e._payload)}catch(e){throw typeof e==`object`&&e&&typeof e.then==`function`?(Da=e,ba):e}}var Da=null;function Oa(){if(Da===null)throw Error(i(459));var e=Da;return Da=null,e}function ka(e){if(e===ba||e===Sa)throw Error(i(483))}var Aa=null,ja=0;function Ma(e){var t=ja;return ja+=1,Aa===null&&(Aa=[]),Ta(Aa,e,t)}function Na(e,t){t=t.props.ref,e.ref=t===void 0?null:t}function Pa(e,t){throw t.$$typeof===g?Error(i(525)):(e=Object.prototype.toString.call(t),Error(i(31,e===`[object Object]`?`object with keys {`+Object.keys(t).join(`, `)+`}`:e)))}function Fa(e){function t(t,n){if(e){var r=t.deletions;r===null?(t.deletions=[n],t.flags|=16):r.push(n)}}function n(n,r){if(!e)return null;for(;r!==null;)t(n,r),r=r.sibling;return null}function r(e){for(var t=new Map;e!==null;)e.key===null?t.set(e.index,e):t.set(e.key,e),e=e.sibling;return t}function a(e,t){return e=ci(e,t),e.index=0,e.sibling=null,e}function o(t,n,r){return t.index=r,e?(r=t.alternate,r===null?(t.flags|=67108866,n):(r=r.index,r<n?(t.flags|=67108866,n):r)):(t.flags|=1048576,n)}function s(t){return e&&t.alternate===null&&(t.flags|=67108866),t}function c(e,t,n,r){return t===null||t.tag!==6?(t=fi(n,e.mode,r),t.return=e,t):(t=a(t,n),t.return=e,t)}function l(e,t,n,r){var i=n.type;return i===y?d(e,t,n.props.children,r,n.key):t!==null&&(t.elementType===i||typeof i==`object`&&i&&i.$$typeof===O&&Ea(i)===t.type)?(t=a(t,n.props),Na(t,n),t.return=e,t):(t=ui(n.type,n.key,n.props,null,e.mode,r),Na(t,n),t.return=e,t)}function u(e,t,n,r){return t===null||t.tag!==4||t.stateNode.containerInfo!==n.containerInfo||t.stateNode.implementation!==n.implementation?(t=mi(n,e.mode,r),t.return=e,t):(t=a(t,n.children||[]),t.return=e,t)}function d(e,t,n,r,i){return t===null||t.tag!==7?(t=di(n,e.mode,r,i),t.return=e,t):(t=a(t,n),t.return=e,t)}function f(e,t,n){if(typeof t==`string`&&t!==``||typeof t==`number`||typeof t==`bigint`)return t=fi(``+t,e.mode,n),t.return=e,t;if(typeof t==`object`&&t){switch(t.$$typeof){case _:return n=ui(t.type,t.key,t.props,null,e.mode,n),Na(n,t),n.return=e,n;case v:return t=mi(t,e.mode,n),t.return=e,t;case O:return t=Ea(t),f(e,t,n)}if(P(t)||M(t))return t=di(t,e.mode,n,null),t.return=e,t;if(typeof t.then==`function`)return f(e,Ma(t),n);if(t.$$typeof===C)return f(e,ea(e,t),n);Pa(e,t)}return null}function p(e,t,n,r){var i=t===null?null:t.key;if(typeof n==`string`&&n!==``||typeof n==`number`||typeof n==`bigint`)return i===null?c(e,t,``+n,r):null;if(typeof n==`object`&&n){switch(n.$$typeof){case _:return n.key===i?l(e,t,n,r):null;case v:return n.key===i?u(e,t,n,r):null;case O:return n=Ea(n),p(e,t,n,r)}if(P(n)||M(n))return i===null?d(e,t,n,r,null):null;if(typeof n.then==`function`)return p(e,t,Ma(n),r);if(n.$$typeof===C)return p(e,t,ea(e,n),r);Pa(e,n)}return null}function m(e,t,n,r,i){if(typeof r==`string`&&r!==``||typeof r==`number`||typeof r==`bigint`)return e=e.get(n)||null,c(t,e,``+r,i);if(typeof r==`object`&&r){switch(r.$$typeof){case _:return e=e.get(r.key===null?n:r.key)||null,l(t,e,r,i);case v:return e=e.get(r.key===null?n:r.key)||null,u(t,e,r,i);case O:return r=Ea(r),m(e,t,n,r,i)}if(P(r)||M(r))return e=e.get(n)||null,d(t,e,r,i,null);if(typeof r.then==`function`)return m(e,t,n,Ma(r),i);if(r.$$typeof===C)return m(e,t,n,ea(t,r),i);Pa(t,r)}return null}function h(i,a,s,c){for(var l=null,u=null,d=a,h=a=0,g=null;d!==null&&h<s.length;h++){d.index>h?(g=d,d=null):g=d.sibling;var _=p(i,d,s[h],c);if(_===null){d===null&&(d=g);break}e&&d&&_.alternate===null&&t(i,d),a=o(_,a,h),u===null?l=_:u.sibling=_,u=_,d=g}if(h===s.length)return n(i,d),V&&Ei(i,h),l;if(d===null){for(;h<s.length;h++)d=f(i,s[h],c),d!==null&&(a=o(d,a,h),u===null?l=d:u.sibling=d,u=d);return V&&Ei(i,h),l}for(d=r(d);h<s.length;h++)g=m(d,i,h,s[h],c),g!==null&&(e&&g.alternate!==null&&d.delete(g.key===null?h:g.key),a=o(g,a,h),u===null?l=g:u.sibling=g,u=g);return e&&d.forEach(function(e){return t(i,e)}),V&&Ei(i,h),l}function g(a,s,c,l){if(c==null)throw Error(i(151));for(var u=null,d=null,h=s,g=s=0,_=null,v=c.next();h!==null&&!v.done;g++,v=c.next()){h.index>g?(_=h,h=null):_=h.sibling;var y=p(a,h,v.value,l);if(y===null){h===null&&(h=_);break}e&&h&&y.alternate===null&&t(a,h),s=o(y,s,g),d===null?u=y:d.sibling=y,d=y,h=_}if(v.done)return n(a,h),V&&Ei(a,g),u;if(h===null){for(;!v.done;g++,v=c.next())v=f(a,v.value,l),v!==null&&(s=o(v,s,g),d===null?u=v:d.sibling=v,d=v);return V&&Ei(a,g),u}for(h=r(h);!v.done;g++,v=c.next())v=m(h,a,g,v.value,l),v!==null&&(e&&v.alternate!==null&&h.delete(v.key===null?g:v.key),s=o(v,s,g),d===null?u=v:d.sibling=v,d=v);return e&&h.forEach(function(e){return t(a,e)}),V&&Ei(a,g),u}function b(e,r,o,c){if(typeof o==`object`&&o&&o.type===y&&o.key===null&&(o=o.props.children),typeof o==`object`&&o){switch(o.$$typeof){case _:a:{for(var l=o.key;r!==null;){if(r.key===l){if(l=o.type,l===y){if(r.tag===7){n(e,r.sibling),c=a(r,o.props.children),c.return=e,e=c;break a}}else if(r.elementType===l||typeof l==`object`&&l&&l.$$typeof===O&&Ea(l)===r.type){n(e,r.sibling),c=a(r,o.props),Na(c,o),c.return=e,e=c;break a}n(e,r);break}t(e,r),r=r.sibling}o.type===y?(c=di(o.props.children,e.mode,c,o.key),c.return=e,e=c):(c=ui(o.type,o.key,o.props,null,e.mode,c),Na(c,o),c.return=e,e=c)}return s(e);case v:a:{for(l=o.key;r!==null;){if(r.key===l){if(r.tag===4&&r.stateNode.containerInfo===o.containerInfo&&r.stateNode.implementation===o.implementation){n(e,r.sibling),c=a(r,o.children||[]),c.return=e,e=c;break a}n(e,r);break}t(e,r),r=r.sibling}c=mi(o,e.mode,c),c.return=e,e=c}return s(e);case O:return o=Ea(o),b(e,r,o,c)}if(P(o))return h(e,r,o,c);if(M(o)){if(l=M(o),typeof l!=`function`)throw Error(i(150));return o=l.call(o),g(e,r,o,c)}if(typeof o.then==`function`)return b(e,r,Ma(o),c);if(o.$$typeof===C)return b(e,r,ea(e,o),c);Pa(e,o)}return typeof o==`string`&&o!==``||typeof o==`number`||typeof o==`bigint`?(o=``+o,r!==null&&r.tag===6?(n(e,r.sibling),c=a(r,o),c.return=e,e=c):(n(e,r),c=fi(o,e.mode,c),c.return=e,e=c),s(e)):n(e,r)}return function(e,t,n,r){try{ja=0;var i=b(e,t,n,r);return Aa=null,i}catch(t){if(t===ba||t===Sa)throw t;var a=oi(29,t,null,e.mode);return a.lanes=r,a.return=e,a}}}var Ia=Fa(!0),La=Fa(!1),Ra=!1;function za(e){e.updateQueue={baseState:e.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,lanes:0,hiddenCallbacks:null},callbacks:null}}function Ba(e,t){e=e.updateQueue,t.updateQueue===e&&(t.updateQueue={baseState:e.baseState,firstBaseUpdate:e.firstBaseUpdate,lastBaseUpdate:e.lastBaseUpdate,shared:e.shared,callbacks:null})}function Va(e){return{lane:e,tag:0,payload:null,callback:null,next:null}}function Ha(e,t,n){var r=e.updateQueue;if(r===null)return null;if(r=r.shared,G&2){var i=r.pending;return i===null?t.next=t:(t.next=i.next,i.next=t),r.pending=t,t=ri(e),ni(e,null,n),t}return $r(e,r,t,n),ri(e)}function Ua(e,t,n){if(t=t.updateQueue,t!==null&&(t=t.shared,n&4194048)){var r=t.lanes;r&=e.pendingLanes,n|=r,t.lanes=n,$e(e,n)}}function Wa(e,t){var n=e.updateQueue,r=e.alternate;if(r!==null&&(r=r.updateQueue,n===r)){var i=null,a=null;if(n=n.firstBaseUpdate,n!==null){do{var o={lane:n.lane,tag:n.tag,payload:n.payload,callback:null,next:null};a===null?i=a=o:a=a.next=o,n=n.next}while(n!==null);a===null?i=a=t:a=a.next=t}else i=a=t;n={baseState:r.baseState,firstBaseUpdate:i,lastBaseUpdate:a,shared:r.shared,callbacks:r.callbacks},e.updateQueue=n;return}e=n.lastBaseUpdate,e===null?n.firstBaseUpdate=t:e.next=t,n.lastBaseUpdate=t}var Ga=!1;function Ka(){if(Ga){var e=da;if(e!==null)throw e}}function qa(e,t,n,r){Ga=!1;var i=e.updateQueue;Ra=!1;var a=i.firstBaseUpdate,o=i.lastBaseUpdate,s=i.shared.pending;if(s!==null){i.shared.pending=null;var c=s,l=c.next;c.next=null,o===null?a=l:o.next=l,o=c;var u=e.alternate;u!==null&&(u=u.updateQueue,s=u.lastBaseUpdate,s!==o&&(s===null?u.firstBaseUpdate=l:s.next=l,u.lastBaseUpdate=c))}if(a!==null){var d=i.baseState;o=0,u=l=c=null,s=a;do{var f=s.lane&-536870913,p=f!==s.lane;if(p?(J&f)===f:(r&f)===f){f!==0&&f===ua&&(Ga=!0),u!==null&&(u=u.next={lane:0,tag:s.tag,payload:s.payload,callback:null,next:null});a:{var m=e,g=s;f=t;var _=n;switch(g.tag){case 1:if(m=g.payload,typeof m==`function`){d=m.call(_,d,f);break a}d=m;break a;case 3:m.flags=m.flags&-65537|128;case 0:if(m=g.payload,f=typeof m==`function`?m.call(_,d,f):m,f==null)break a;d=h({},d,f);break a;case 2:Ra=!0}}f=s.callback,f!==null&&(e.flags|=64,p&&(e.flags|=8192),p=i.callbacks,p===null?i.callbacks=[f]:p.push(f))}else p={lane:f,tag:s.tag,payload:s.payload,callback:s.callback,next:null},u===null?(l=u=p,c=d):u=u.next=p,o|=f;if(s=s.next,s===null){if(s=i.shared.pending,s===null)break;p=s,s=p.next,p.next=null,i.lastBaseUpdate=p,i.shared.pending=null}}while(1);u===null&&(c=d),i.baseState=c,i.firstBaseUpdate=l,i.lastBaseUpdate=u,a===null&&(i.shared.lanes=0),ql|=o,e.lanes=o,e.memoizedState=d}}function Ja(e,t){if(typeof e!=`function`)throw Error(i(191,e));e.call(t)}function Ya(e,t){var n=e.callbacks;if(n!==null)for(e.callbacks=null,e=0;e<n.length;e++)Ja(n[e],t)}var Xa=ie(null),Za=ie(0);function Qa(e,t){e=Gl,L(Za,e),L(Xa,t),Gl=e|t.baseLanes}function $a(){L(Za,Gl),L(Xa,Xa.current)}function eo(){Gl=Za.current,ae(Xa),ae(Za)}var to=ie(null),no=null;function ro(e){var t=e.alternate;L(co,co.current&1),L(to,e),no===null&&(t===null||Xa.current!==null||t.memoizedState!==null)&&(no=e)}function io(e){L(co,co.current),L(to,e),no===null&&(no=e)}function ao(e){e.tag===22?(L(co,co.current),L(to,e),no===null&&(no=e)):oo(e)}function oo(){L(co,co.current),L(to,to.current)}function so(e){ae(to),no===e&&(no=null),ae(co)}var co=ie(0);function lo(e){for(var t=e;t!==null;){if(t.tag===13){var n=t.memoizedState;if(n!==null&&(n=n.dehydrated,n===null||cf(n)||lf(n)))return t}else if(t.tag===19&&(t.memoizedProps.revealOrder===`forwards`||t.memoizedProps.revealOrder===`backwards`||t.memoizedProps.revealOrder===`unstable_legacy-backwards`||t.memoizedProps.revealOrder===`together`)){if(t.flags&128)return t}else if(t.child!==null){t.child.return=t,t=t.child;continue}if(t===e)break;for(;t.sibling===null;){if(t.return===null||t.return===e)return null;t=t.return}t.sibling.return=t.return,t=t.sibling}return null}var uo=0,H=null,fo=null,U=null,po=!1,mo=!1,ho=!1,go=0,_o=0,vo=null,yo=0;function bo(){throw Error(i(321))}function xo(e,t){if(t===null)return!1;for(var n=0;n<t.length&&n<e.length;n++)if(!br(e[n],t[n]))return!1;return!0}function So(e,t,n,r,i,a){return uo=a,H=t,t.memoizedState=null,t.updateQueue=null,t.lanes=0,F.H=e===null||e.memoizedState===null?zs:Bs,ho=!1,a=n(r,i),ho=!1,mo&&(a=wo(t,n,r,i)),Co(e),a}function Co(e){F.H=Rs;var t=fo!==null&&fo.next!==null;if(uo=0,U=fo=H=null,po=!1,_o=0,vo=null,t)throw Error(i(300));e===null||rc||(e=e.dependencies,e!==null&&Zi(e)&&(rc=!0))}function wo(e,t,n,r){H=e;var a=0;do{if(mo&&(vo=null),_o=0,mo=!1,25<=a)throw Error(i(301));if(a+=1,U=fo=null,e.updateQueue!=null){var o=e.updateQueue;o.lastEffect=null,o.events=null,o.stores=null,o.memoCache!=null&&(o.memoCache.index=0)}F.H=Vs,o=t(n,r)}while(mo);return o}function To(){var e=F.H,t=e.useState()[0];return t=typeof t.then==`function`?Mo(t):t,e=e.useState()[0],(fo===null?null:fo.memoizedState)!==e&&(H.flags|=1024),t}function Eo(){var e=go!==0;return go=0,e}function Do(e,t,n){t.updateQueue=e.updateQueue,t.flags&=-2053,e.lanes&=~n}function Oo(e){if(po){for(e=e.memoizedState;e!==null;){var t=e.queue;t!==null&&(t.pending=null),e=e.next}po=!1}uo=0,U=fo=H=null,mo=!1,_o=go=0,vo=null}function ko(){var e={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return U===null?H.memoizedState=U=e:U=U.next=e,U}function Ao(){if(fo===null){var e=H.alternate;e=e===null?null:e.memoizedState}else e=fo.next;var t=U===null?H.memoizedState:U.next;if(t!==null)U=t,fo=e;else{if(e===null)throw H.alternate===null?Error(i(467)):Error(i(310));fo=e,e={memoizedState:fo.memoizedState,baseState:fo.baseState,baseQueue:fo.baseQueue,queue:fo.queue,next:null},U===null?H.memoizedState=U=e:U=U.next=e}return U}function jo(){return{lastEffect:null,events:null,stores:null,memoCache:null}}function Mo(e){var t=_o;return _o+=1,vo===null&&(vo=[]),e=Ta(vo,e,t),t=H,(U===null?t.memoizedState:U.next)===null&&(t=t.alternate,F.H=t===null||t.memoizedState===null?zs:Bs),e}function No(e){if(typeof e==`object`&&e){if(typeof e.then==`function`)return Mo(e);if(e.$$typeof===C)return $i(e)}throw Error(i(438,String(e)))}function Po(e){var t=null,n=H.updateQueue;if(n!==null&&(t=n.memoCache),t==null){var r=H.alternate;r!==null&&(r=r.updateQueue,r!==null&&(r=r.memoCache,r!=null&&(t={data:r.data.map(function(e){return e.slice()}),index:0})))}if(t??={data:[],index:0},n===null&&(n=jo(),H.updateQueue=n),n.memoCache=t,n=t.data[t.index],n===void 0)for(n=t.data[t.index]=Array(e),r=0;r<e;r++)n[r]=A;return t.index++,n}function Fo(e,t){return typeof t==`function`?t(e):t}function Io(e){return Lo(Ao(),fo,e)}function Lo(e,t,n){var r=e.queue;if(r===null)throw Error(i(311));r.lastRenderedReducer=n;var a=e.baseQueue,o=r.pending;if(o!==null){if(a!==null){var s=a.next;a.next=o.next,o.next=s}t.baseQueue=a=o,r.pending=null}if(o=e.baseState,a===null)e.memoizedState=o;else{t=a.next;var c=s=null,l=null,u=t,d=!1;do{var f=u.lane&-536870913;if(f===u.lane?(uo&f)===f:(J&f)===f){var p=u.revertLane;if(p===0)l!==null&&(l=l.next={lane:0,revertLane:0,gesture:null,action:u.action,hasEagerState:u.hasEagerState,eagerState:u.eagerState,next:null}),f===ua&&(d=!0);else if((uo&p)===p){u=u.next,p===ua&&(d=!0);continue}else f={lane:0,revertLane:u.revertLane,gesture:null,action:u.action,hasEagerState:u.hasEagerState,eagerState:u.eagerState,next:null},l===null?(c=l=f,s=o):l=l.next=f,H.lanes|=p,ql|=p;f=u.action,ho&&n(o,f),o=u.hasEagerState?u.eagerState:n(o,f)}else p={lane:f,revertLane:u.revertLane,gesture:u.gesture,action:u.action,hasEagerState:u.hasEagerState,eagerState:u.eagerState,next:null},l===null?(c=l=p,s=o):l=l.next=p,H.lanes|=f,ql|=f;u=u.next}while(u!==null&&u!==t);if(l===null?s=o:l.next=c,!br(o,e.memoizedState)&&(rc=!0,d&&(n=da,n!==null)))throw n;e.memoizedState=o,e.baseState=s,e.baseQueue=l,r.lastRenderedState=o}return a===null&&(r.lanes=0),[e.memoizedState,r.dispatch]}function Ro(e){var t=Ao(),n=t.queue;if(n===null)throw Error(i(311));n.lastRenderedReducer=e;var r=n.dispatch,a=n.pending,o=t.memoizedState;if(a!==null){n.pending=null;var s=a=a.next;do o=e(o,s.action),s=s.next;while(s!==a);br(o,t.memoizedState)||(rc=!0),t.memoizedState=o,t.baseQueue===null&&(t.baseState=o),n.lastRenderedState=o}return[o,r]}function zo(e,t,n){var r=H,a=Ao(),o=V;if(o){if(n===void 0)throw Error(i(407));n=n()}else n=t();var s=!br((fo||a).memoizedState,n);if(s&&(a.memoizedState=n,rc=!0),a=a.queue,us(Ho.bind(null,r,a,e),[e]),a.getSnapshot!==t||s||U!==null&&U.memoizedState.tag&1){if(r.flags|=2048,as(9,{destroy:void 0},Vo.bind(null,r,a,n,t),null),K===null)throw Error(i(349));o||uo&127||Bo(r,t,n)}return n}function Bo(e,t,n){e.flags|=16384,e={getSnapshot:t,value:n},t=H.updateQueue,t===null?(t=jo(),H.updateQueue=t,t.stores=[e]):(n=t.stores,n===null?t.stores=[e]:n.push(e))}function Vo(e,t,n,r){t.value=n,t.getSnapshot=r,Uo(t)&&Wo(e)}function Ho(e,t,n){return n(function(){Uo(t)&&Wo(e)})}function Uo(e){var t=e.getSnapshot;e=e.value;try{var n=t();return!br(e,n)}catch{return!0}}function Wo(e){var t=ti(e,2);t!==null&&_u(t,e,2)}function Go(e){var t=ko();if(typeof e==`function`){var n=e;if(e=n(),ho){Ie(!0);try{n()}finally{Ie(!1)}}}return t.memoizedState=t.baseState=e,t.queue={pending:null,lanes:0,dispatch:null,lastRenderedReducer:Fo,lastRenderedState:e},t}function Ko(e,t,n,r){return e.baseState=n,Lo(e,fo,typeof r==`function`?r:Fo)}function qo(e,t,n,r,a){if(Fs(e))throw Error(i(485));if(e=t.action,e!==null){var o={payload:a,action:e,next:null,isTransition:!0,status:`pending`,value:null,reason:null,listeners:[],then:function(e){o.listeners.push(e)}};F.T===null?o.isTransition=!1:n(!0),r(o),n=t.pending,n===null?(o.next=t.pending=o,Jo(t,o)):(o.next=n.next,t.pending=n.next=o)}}function Jo(e,t){var n=t.action,r=t.payload,i=e.state;if(t.isTransition){var a=F.T,o={};F.T=o;try{var s=n(i,r),c=F.S;c!==null&&c(o,s),Yo(e,t,s)}catch(n){Zo(e,t,n)}finally{a!==null&&o.types!==null&&(a.types=o.types),F.T=a}}else try{a=n(i,r),Yo(e,t,a)}catch(n){Zo(e,t,n)}}function Yo(e,t,n){typeof n==`object`&&n&&typeof n.then==`function`?n.then(function(n){Xo(e,t,n)},function(n){return Zo(e,t,n)}):Xo(e,t,n)}function Xo(e,t,n){t.status=`fulfilled`,t.value=n,Qo(t),e.state=n,t=e.pending,t!==null&&(n=t.next,n===t?e.pending=null:(n=n.next,t.next=n,Jo(e,n)))}function Zo(e,t,n){var r=e.pending;if(e.pending=null,r!==null){r=r.next;do t.status=`rejected`,t.reason=n,Qo(t),t=t.next;while(t!==r)}e.action=null}function Qo(e){e=e.listeners;for(var t=0;t<e.length;t++)(0,e[t])()}function $o(e,t){return t}function es(e,t){if(V){var n=K.formState;if(n!==null){a:{var r=H;if(V){if(Mi){b:{for(var i=Mi,a=Pi;i.nodeType!==8;){if(!a){i=null;break b}if(i=df(i.nextSibling),i===null){i=null;break b}}a=i.data,i=a===`F!`||a===`F`?i:null}if(i){Mi=df(i.nextSibling),r=i.data===`F!`;break a}}Ii(r)}r=!1}r&&(t=n[0])}}return n=ko(),n.memoizedState=n.baseState=t,r={pending:null,lanes:0,dispatch:null,lastRenderedReducer:$o,lastRenderedState:t},n.queue=r,n=Ms.bind(null,H,r),r.dispatch=n,r=Go(!1),a=Ps.bind(null,H,!1,r.queue),r=ko(),i={state:t,dispatch:null,action:e,pending:null},r.queue=i,n=qo.bind(null,H,i,a,n),i.dispatch=n,r.memoizedState=e,[t,n,!1]}function ts(e){return ns(Ao(),fo,e)}function ns(e,t,n){if(t=Lo(e,t,$o)[0],e=Io(Fo)[0],typeof t==`object`&&t&&typeof t.then==`function`)try{var r=Mo(t)}catch(e){throw e===ba?Sa:e}else r=t;t=Ao();var i=t.queue,a=i.dispatch;return n!==t.memoizedState&&(H.flags|=2048,as(9,{destroy:void 0},rs.bind(null,i,n),null)),[r,a,e]}function rs(e,t){e.action=t}function is(e){var t=Ao(),n=fo;if(n!==null)return ns(t,n,e);Ao(),t=t.memoizedState,n=Ao();var r=n.queue.dispatch;return n.memoizedState=e,[t,r,!1]}function as(e,t,n,r){return e={tag:e,create:n,deps:r,inst:t,next:null},t=H.updateQueue,t===null&&(t=jo(),H.updateQueue=t),n=t.lastEffect,n===null?t.lastEffect=e.next=e:(r=n.next,n.next=e,e.next=r,t.lastEffect=e),e}function os(){return Ao().memoizedState}function ss(e,t,n,r){var i=ko();H.flags|=e,i.memoizedState=as(1|t,{destroy:void 0},n,r===void 0?null:r)}function cs(e,t,n,r){var i=Ao();r=r===void 0?null:r;var a=i.memoizedState.inst;fo!==null&&r!==null&&xo(r,fo.memoizedState.deps)?i.memoizedState=as(t,a,n,r):(H.flags|=e,i.memoizedState=as(1|t,a,n,r))}function ls(e,t){ss(8390656,8,e,t)}function us(e,t){cs(2048,8,e,t)}function ds(e){H.flags|=4;var t=H.updateQueue;if(t===null)t=jo(),H.updateQueue=t,t.events=[e];else{var n=t.events;n===null?t.events=[e]:n.push(e)}}function fs(e){var t=Ao().memoizedState;return ds({ref:t,nextImpl:e}),function(){if(G&2)throw Error(i(440));return t.impl.apply(void 0,arguments)}}function ps(e,t){return cs(4,2,e,t)}function ms(e,t){return cs(4,4,e,t)}function hs(e,t){if(typeof t==`function`){e=e();var n=t(e);return function(){typeof n==`function`?n():t(null)}}if(t!=null)return e=e(),t.current=e,function(){t.current=null}}function gs(e,t,n){n=n==null?null:n.concat([e]),cs(4,4,hs.bind(null,t,e),n)}function _s(){}function vs(e,t){var n=Ao();t=t===void 0?null:t;var r=n.memoizedState;return t!==null&&xo(t,r[1])?r[0]:(n.memoizedState=[e,t],e)}function ys(e,t){var n=Ao();t=t===void 0?null:t;var r=n.memoizedState;if(t!==null&&xo(t,r[1]))return r[0];if(r=e(),ho){Ie(!0);try{e()}finally{Ie(!1)}}return n.memoizedState=[r,t],r}function bs(e,t,n){return n===void 0||uo&1073741824&&!(J&261930)?e.memoizedState=t:(e.memoizedState=n,e=gu(),H.lanes|=e,ql|=e,n)}function xs(e,t,n,r){return br(n,t)?n:Xa.current===null?!(uo&42)||uo&1073741824&&!(J&261930)?(rc=!0,e.memoizedState=n):(e=gu(),H.lanes|=e,ql|=e,t):(e=bs(e,n,r),br(e,t)||(rc=!0),e)}function Ss(e,t,n,r,i){var a=I.p;I.p=a!==0&&8>a?a:8;var o=F.T,s={};F.T=s,Ps(e,!1,t,n);try{var c=i(),l=F.S;l!==null&&l(s,c),typeof c==`object`&&c&&typeof c.then==`function`?Ns(e,t,ma(c,r),hu(e)):Ns(e,t,r,hu(e))}catch(n){Ns(e,t,{then:function(){},status:`rejected`,reason:n},hu())}finally{I.p=a,o!==null&&s.types!==null&&(o.types=s.types),F.T=o}}function Cs(){}function ws(e,t,n,r){if(e.tag!==5)throw Error(i(476));var a=Ts(e).queue;Ss(e,a,t,te,n===null?Cs:function(){return Es(e),n(r)})}function Ts(e){var t=e.memoizedState;if(t!==null)return t;t={memoizedState:te,baseState:te,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:Fo,lastRenderedState:te},next:null};var n={};return t.next={memoizedState:n,baseState:n,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:Fo,lastRenderedState:n},next:null},e.memoizedState=t,e=e.alternate,e!==null&&(e.memoizedState=t),t}function Es(e){var t=Ts(e);t.next===null&&(t=e.alternate.memoizedState),Ns(e,t.next.queue,{},hu())}function Ds(){return $i(ep)}function Os(){return Ao().memoizedState}function ks(){return Ao().memoizedState}function As(e){for(var t=e.return;t!==null;){switch(t.tag){case 24:case 3:var n=hu();e=Va(n);var r=Ha(t,e,n);r!==null&&(_u(r,t,n),Ua(r,t,n)),t={cache:oa()},e.payload=t;return}t=t.return}}function js(e,t,n){var r=hu();n={lane:r,revertLane:0,gesture:null,action:n,hasEagerState:!1,eagerState:null,next:null},Fs(e)?Is(t,n):(n=ei(e,t,n,r),n!==null&&(_u(n,e,r),Ls(n,t,r)))}function Ms(e,t,n){Ns(e,t,n,hu())}function Ns(e,t,n,r){var i={lane:r,revertLane:0,gesture:null,action:n,hasEagerState:!1,eagerState:null,next:null};if(Fs(e))Is(t,i);else{var a=e.alternate;if(e.lanes===0&&(a===null||a.lanes===0)&&(a=t.lastRenderedReducer,a!==null))try{var o=t.lastRenderedState,s=a(o,n);if(i.hasEagerState=!0,i.eagerState=s,br(s,o))return $r(e,t,i,0),K===null&&Qr(),!1}catch{}if(n=ei(e,t,i,r),n!==null)return _u(n,e,r),Ls(n,t,r),!0}return!1}function Ps(e,t,n,r){if(r={lane:2,revertLane:pd(),gesture:null,action:r,hasEagerState:!1,eagerState:null,next:null},Fs(e)){if(t)throw Error(i(479))}else t=ei(e,n,r,2),t!==null&&_u(t,e,2)}function Fs(e){var t=e.alternate;return e===H||t!==null&&t===H}function Is(e,t){mo=po=!0;var n=e.pending;n===null?t.next=t:(t.next=n.next,n.next=t),e.pending=t}function Ls(e,t,n){if(n&4194048){var r=t.lanes;r&=e.pendingLanes,n|=r,t.lanes=n,$e(e,n)}}var Rs={readContext:$i,use:No,useCallback:bo,useContext:bo,useEffect:bo,useImperativeHandle:bo,useLayoutEffect:bo,useInsertionEffect:bo,useMemo:bo,useReducer:bo,useRef:bo,useState:bo,useDebugValue:bo,useDeferredValue:bo,useTransition:bo,useSyncExternalStore:bo,useId:bo,useHostTransitionStatus:bo,useFormState:bo,useActionState:bo,useOptimistic:bo,useMemoCache:bo,useCacheRefresh:bo};Rs.useEffectEvent=bo;var zs={readContext:$i,use:No,useCallback:function(e,t){return ko().memoizedState=[e,t===void 0?null:t],e},useContext:$i,useEffect:ls,useImperativeHandle:function(e,t,n){n=n==null?null:n.concat([e]),ss(4194308,4,hs.bind(null,t,e),n)},useLayoutEffect:function(e,t){return ss(4194308,4,e,t)},useInsertionEffect:function(e,t){ss(4,2,e,t)},useMemo:function(e,t){var n=ko();t=t===void 0?null:t;var r=e();if(ho){Ie(!0);try{e()}finally{Ie(!1)}}return n.memoizedState=[r,t],r},useReducer:function(e,t,n){var r=ko();if(n!==void 0){var i=n(t);if(ho){Ie(!0);try{n(t)}finally{Ie(!1)}}}else i=t;return r.memoizedState=r.baseState=i,e={pending:null,lanes:0,dispatch:null,lastRenderedReducer:e,lastRenderedState:i},r.queue=e,e=e.dispatch=js.bind(null,H,e),[r.memoizedState,e]},useRef:function(e){var t=ko();return e={current:e},t.memoizedState=e},useState:function(e){e=Go(e);var t=e.queue,n=Ms.bind(null,H,t);return t.dispatch=n,[e.memoizedState,n]},useDebugValue:_s,useDeferredValue:function(e,t){return bs(ko(),e,t)},useTransition:function(){var e=Go(!1);return e=Ss.bind(null,H,e.queue,!0,!1),ko().memoizedState=e,[!1,e]},useSyncExternalStore:function(e,t,n){var r=H,a=ko();if(V){if(n===void 0)throw Error(i(407));n=n()}else{if(n=t(),K===null)throw Error(i(349));J&127||Bo(r,t,n)}a.memoizedState=n;var o={value:n,getSnapshot:t};return a.queue=o,ls(Ho.bind(null,r,o,e),[e]),r.flags|=2048,as(9,{destroy:void 0},Vo.bind(null,r,o,n,t),null),n},useId:function(){var e=ko(),t=K.identifierPrefix;if(V){var n=Ti,r=wi;n=(r&~(1<<32-Le(r)-1)).toString(32)+n,t=`_`+t+`R_`+n,n=go++,0<n&&(t+=`H`+n.toString(32)),t+=`_`}else n=yo++,t=`_`+t+`r_`+n.toString(32)+`_`;return e.memoizedState=t},useHostTransitionStatus:Ds,useFormState:es,useActionState:es,useOptimistic:function(e){var t=ko();t.memoizedState=t.baseState=e;var n={pending:null,lanes:0,dispatch:null,lastRenderedReducer:null,lastRenderedState:null};return t.queue=n,t=Ps.bind(null,H,!0,n),n.dispatch=t,[e,t]},useMemoCache:Po,useCacheRefresh:function(){return ko().memoizedState=As.bind(null,H)},useEffectEvent:function(e){var t=ko(),n={impl:e};return t.memoizedState=n,function(){if(G&2)throw Error(i(440));return n.impl.apply(void 0,arguments)}}},Bs={readContext:$i,use:No,useCallback:vs,useContext:$i,useEffect:us,useImperativeHandle:gs,useInsertionEffect:ps,useLayoutEffect:ms,useMemo:ys,useReducer:Io,useRef:os,useState:function(){return Io(Fo)},useDebugValue:_s,useDeferredValue:function(e,t){return xs(Ao(),fo.memoizedState,e,t)},useTransition:function(){var e=Io(Fo)[0],t=Ao().memoizedState;return[typeof e==`boolean`?e:Mo(e),t]},useSyncExternalStore:zo,useId:Os,useHostTransitionStatus:Ds,useFormState:ts,useActionState:ts,useOptimistic:function(e,t){return Ko(Ao(),fo,e,t)},useMemoCache:Po,useCacheRefresh:ks};Bs.useEffectEvent=fs;var Vs={readContext:$i,use:No,useCallback:vs,useContext:$i,useEffect:us,useImperativeHandle:gs,useInsertionEffect:ps,useLayoutEffect:ms,useMemo:ys,useReducer:Ro,useRef:os,useState:function(){return Ro(Fo)},useDebugValue:_s,useDeferredValue:function(e,t){var n=Ao();return fo===null?bs(n,e,t):xs(n,fo.memoizedState,e,t)},useTransition:function(){var e=Ro(Fo)[0],t=Ao().memoizedState;return[typeof e==`boolean`?e:Mo(e),t]},useSyncExternalStore:zo,useId:Os,useHostTransitionStatus:Ds,useFormState:is,useActionState:is,useOptimistic:function(e,t){var n=Ao();return fo===null?(n.baseState=e,[e,n.queue.dispatch]):Ko(n,fo,e,t)},useMemoCache:Po,useCacheRefresh:ks};Vs.useEffectEvent=fs;function Hs(e,t,n,r){t=e.memoizedState,n=n(r,t),n=n==null?t:h({},t,n),e.memoizedState=n,e.lanes===0&&(e.updateQueue.baseState=n)}var Us={enqueueSetState:function(e,t,n){e=e._reactInternals;var r=hu(),i=Va(r);i.payload=t,n!=null&&(i.callback=n),t=Ha(e,i,r),t!==null&&(_u(t,e,r),Ua(t,e,r))},enqueueReplaceState:function(e,t,n){e=e._reactInternals;var r=hu(),i=Va(r);i.tag=1,i.payload=t,n!=null&&(i.callback=n),t=Ha(e,i,r),t!==null&&(_u(t,e,r),Ua(t,e,r))},enqueueForceUpdate:function(e,t){e=e._reactInternals;var n=hu(),r=Va(n);r.tag=2,t!=null&&(r.callback=t),t=Ha(e,r,n),t!==null&&(_u(t,e,n),Ua(t,e,n))}};function Ws(e,t,n,r,i,a,o){return e=e.stateNode,typeof e.shouldComponentUpdate==`function`?e.shouldComponentUpdate(r,a,o):t.prototype&&t.prototype.isPureReactComponent?!xr(n,r)||!xr(i,a):!0}function Gs(e,t,n,r){e=t.state,typeof t.componentWillReceiveProps==`function`&&t.componentWillReceiveProps(n,r),typeof t.UNSAFE_componentWillReceiveProps==`function`&&t.UNSAFE_componentWillReceiveProps(n,r),t.state!==e&&Us.enqueueReplaceState(t,t.state,null)}function Ks(e,t){var n=t;if(`ref`in t)for(var r in n={},t)r!==`ref`&&(n[r]=t[r]);if(e=e.defaultProps)for(var i in n===t&&(n=h({},n)),e)n[i]===void 0&&(n[i]=e[i]);return n}function qs(e){Jr(e)}function Js(e){console.error(e)}function Ys(e){Jr(e)}function Xs(e,t){try{var n=e.onUncaughtError;n(t.value,{componentStack:t.stack})}catch(e){setTimeout(function(){throw e})}}function Zs(e,t,n){try{var r=e.onCaughtError;r(n.value,{componentStack:n.stack,errorBoundary:t.tag===1?t.stateNode:null})}catch(e){setTimeout(function(){throw e})}}function Qs(e,t,n){return n=Va(n),n.tag=3,n.payload={element:null},n.callback=function(){Xs(e,t)},n}function $s(e){return e=Va(e),e.tag=3,e}function ec(e,t,n,r){var i=n.type.getDerivedStateFromError;if(typeof i==`function`){var a=r.value;e.payload=function(){return i(a)},e.callback=function(){Zs(t,n,r)}}var o=n.stateNode;o!==null&&typeof o.componentDidCatch==`function`&&(e.callback=function(){Zs(t,n,r),typeof i!=`function`&&(au===null?au=new Set([this]):au.add(this));var e=r.stack;this.componentDidCatch(r.value,{componentStack:e===null?``:e})})}function tc(e,t,n,r,a){if(n.flags|=32768,typeof r==`object`&&r&&typeof r.then==`function`){if(t=n.alternate,t!==null&&Xi(t,n,a,!0),n=to.current,n!==null){switch(n.tag){case 31:case 13:return no===null?ku():n.alternate===null&&Kl===0&&(Kl=3),n.flags&=-257,n.flags|=65536,n.lanes=a,r===Ca?n.flags|=16384:(t=n.updateQueue,t===null?n.updateQueue=new Set([r]):t.add(r),qu(e,r,a)),!1;case 22:return n.flags|=65536,r===Ca?n.flags|=16384:(t=n.updateQueue,t===null?(t={transitions:null,markerInstances:null,retryQueue:new Set([r])},n.updateQueue=t):(n=t.retryQueue,n===null?t.retryQueue=new Set([r]):n.add(r)),qu(e,r,a)),!1}throw Error(i(435,n.tag))}return qu(e,r,a),ku(),!1}if(V)return t=to.current,t===null?(r!==Fi&&(t=Error(i(423),{cause:r}),Hi(gi(t,n))),e=e.current.alternate,e.flags|=65536,a&=-a,e.lanes|=a,r=gi(r,n),a=Qs(e.stateNode,r,a),Wa(e,a),Kl!==4&&(Kl=2)):(!(t.flags&65536)&&(t.flags|=256),t.flags|=65536,t.lanes=a,r!==Fi&&(e=Error(i(422),{cause:r}),Hi(gi(e,n)))),!1;var o=Error(i(520),{cause:r});if(o=gi(o,n),Ql===null?Ql=[o]:Ql.push(o),Kl!==4&&(Kl=2),t===null)return!0;r=gi(r,n),n=t;do{switch(n.tag){case 3:return n.flags|=65536,e=a&-a,n.lanes|=e,e=Qs(n.stateNode,r,e),Wa(n,e),!1;case 1:if(t=n.type,o=n.stateNode,!(n.flags&128)&&(typeof t.getDerivedStateFromError==`function`||o!==null&&typeof o.componentDidCatch==`function`&&(au===null||!au.has(o))))return n.flags|=65536,a&=-a,n.lanes|=a,a=$s(a),ec(a,e,n,r),Wa(n,a),!1}n=n.return}while(n!==null);return!1}var nc=Error(i(461)),rc=!1;function ic(e,t,n,r){t.child=e===null?La(t,null,n,r):Ia(t,e.child,n,r)}function ac(e,t,n,r,i){n=n.render;var a=t.ref;if(`ref`in r){var o={};for(var s in r)s!==`ref`&&(o[s]=r[s])}else o=r;return Qi(t),r=So(e,t,n,o,a,i),s=Eo(),e!==null&&!rc?(Do(e,t,i),kc(e,t,i)):(V&&s&&Oi(t),t.flags|=1,ic(e,t,r,i),t.child)}function oc(e,t,n,r,i){if(e===null){var a=n.type;return typeof a==`function`&&!si(a)&&a.defaultProps===void 0&&n.compare===null?(t.tag=15,t.type=a,sc(e,t,a,r,i)):(e=ui(n.type,null,r,t,t.mode,i),e.ref=t.ref,e.return=t,t.child=e)}if(a=e.child,!Ac(e,i)){var o=a.memoizedProps;if(n=n.compare,n=n===null?xr:n,n(o,r)&&e.ref===t.ref)return kc(e,t,i)}return t.flags|=1,e=ci(a,r),e.ref=t.ref,e.return=t,t.child=e}function sc(e,t,n,r,i){if(e!==null){var a=e.memoizedProps;if(xr(a,r)&&e.ref===t.ref){if(rc=!1,t.pendingProps=r=a,Ac(e,i))e.flags&131072&&(rc=!0);else return t.lanes=e.lanes,kc(e,t,i)}}return hc(e,t,n,r,i)}function cc(e,t,n,r){var i=r.children,a=e===null?null:e.memoizedState;if(e===null&&t.stateNode===null&&(t.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),r.mode===`hidden`){if(t.flags&128){if(a=a===null?n:a.baseLanes|n,e!==null){for(r=t.child=e.child,i=0;r!==null;)i=i|r.lanes|r.childLanes,r=r.sibling;r=i&~a}else r=0,t.child=null;return uc(e,t,a,n,r)}if(n&536870912)t.memoizedState={baseLanes:0,cachePool:null},e!==null&&va(t,a===null?null:a.cachePool),a===null?$a():Qa(t,a),ao(t);else return r=t.lanes=536870912,uc(e,t,a===null?n:a.baseLanes|n,n,r)}else a===null?(e!==null&&va(t,null),$a(),oo(t)):(va(t,a.cachePool),Qa(t,a),oo(t),t.memoizedState=null);return ic(e,t,i,n),t.child}function lc(e,t){return e!==null&&e.tag===22||t.stateNode!==null||(t.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),t.sibling}function uc(e,t,n,r,i){var a=_a();return a=a===null?null:{parent:aa._currentValue,pool:a},t.memoizedState={baseLanes:n,cachePool:a},e!==null&&va(t,null),$a(),ao(t),e!==null&&Xi(e,t,r,!0),t.childLanes=i,null}function dc(e,t){return t=wc({mode:t.mode,children:t.children},e.mode),t.ref=e.ref,e.child=t,t.return=e,t}function fc(e,t,n){return Ia(t,e.child,null,n),e=dc(t,t.pendingProps),e.flags|=2,so(t),t.memoizedState=null,e}function pc(e,t,n){var r=t.pendingProps,a=!!(t.flags&128);if(t.flags&=-129,e===null){if(V){if(r.mode===`hidden`)return e=dc(t,r),t.lanes=536870912,lc(null,e);if(io(t),(e=Mi)?(e=sf(e,Pi),e=e!==null&&e.data===`&`?e:null,e!==null&&(t.memoizedState={dehydrated:e,treeContext:Ci===null?null:{id:wi,overflow:Ti},retryLane:536870912,hydrationErrors:null},n=pi(e),n.return=t,t.child=n,ji=t,Mi=null)):e=null,e===null)throw Ii(t);return t.lanes=536870912,null}return dc(t,r)}var o=e.memoizedState;if(o!==null){var s=o.dehydrated;if(io(t),a){if(t.flags&256)t.flags&=-257,t=fc(e,t,n);else if(t.memoizedState!==null)t.child=e.child,t.flags|=128,t=null;else throw Error(i(558))}else if(rc||Xi(e,t,n,!1),a=(n&e.childLanes)!==0,rc||a){if(r=K,r!==null&&(s=et(r,n),s!==0&&s!==o.retryLane))throw o.retryLane=s,ti(e,s),_u(r,e,s),nc;ku(),t=fc(e,t,n)}else e=o.treeContext,Mi=df(s.nextSibling),ji=t,V=!0,Ni=null,Pi=!1,e!==null&&Ai(t,e),t=dc(t,r),t.flags|=4096;return t}return e=ci(e.child,{mode:r.mode,children:r.children}),e.ref=t.ref,t.child=e,e.return=t,e}function mc(e,t){var n=t.ref;if(n===null)e!==null&&e.ref!==null&&(t.flags|=4194816);else{if(typeof n!=`function`&&typeof n!=`object`)throw Error(i(284));(e===null||e.ref!==n)&&(t.flags|=4194816)}}function hc(e,t,n,r,i){return Qi(t),n=So(e,t,n,r,void 0,i),r=Eo(),e!==null&&!rc?(Do(e,t,i),kc(e,t,i)):(V&&r&&Oi(t),t.flags|=1,ic(e,t,n,i),t.child)}function gc(e,t,n,r,i,a){return Qi(t),t.updateQueue=null,n=wo(t,r,n,i),Co(e),r=Eo(),e!==null&&!rc?(Do(e,t,a),kc(e,t,a)):(V&&r&&Oi(t),t.flags|=1,ic(e,t,n,a),t.child)}function _c(e,t,n,r,i){if(Qi(t),t.stateNode===null){var a=ii,o=n.contextType;typeof o==`object`&&o&&(a=$i(o)),a=new n(r,a),t.memoizedState=a.state!==null&&a.state!==void 0?a.state:null,a.updater=Us,t.stateNode=a,a._reactInternals=t,a=t.stateNode,a.props=r,a.state=t.memoizedState,a.refs={},za(t),o=n.contextType,a.context=typeof o==`object`&&o?$i(o):ii,a.state=t.memoizedState,o=n.getDerivedStateFromProps,typeof o==`function`&&(Hs(t,n,o,r),a.state=t.memoizedState),typeof n.getDerivedStateFromProps==`function`||typeof a.getSnapshotBeforeUpdate==`function`||typeof a.UNSAFE_componentWillMount!=`function`&&typeof a.componentWillMount!=`function`||(o=a.state,typeof a.componentWillMount==`function`&&a.componentWillMount(),typeof a.UNSAFE_componentWillMount==`function`&&a.UNSAFE_componentWillMount(),o!==a.state&&Us.enqueueReplaceState(a,a.state,null),qa(t,r,a,i),Ka(),a.state=t.memoizedState),typeof a.componentDidMount==`function`&&(t.flags|=4194308),r=!0}else if(e===null){a=t.stateNode;var s=t.memoizedProps,c=Ks(n,s);a.props=c;var l=a.context,u=n.contextType;o=ii,typeof u==`object`&&u&&(o=$i(u));var d=n.getDerivedStateFromProps;u=typeof d==`function`||typeof a.getSnapshotBeforeUpdate==`function`,s=t.pendingProps!==s,u||typeof a.UNSAFE_componentWillReceiveProps!=`function`&&typeof a.componentWillReceiveProps!=`function`||(s||l!==o)&&Gs(t,a,r,o),Ra=!1;var f=t.memoizedState;a.state=f,qa(t,r,a,i),Ka(),l=t.memoizedState,s||f!==l||Ra?(typeof d==`function`&&(Hs(t,n,d,r),l=t.memoizedState),(c=Ra||Ws(t,n,c,r,f,l,o))?(u||typeof a.UNSAFE_componentWillMount!=`function`&&typeof a.componentWillMount!=`function`||(typeof a.componentWillMount==`function`&&a.componentWillMount(),typeof a.UNSAFE_componentWillMount==`function`&&a.UNSAFE_componentWillMount()),typeof a.componentDidMount==`function`&&(t.flags|=4194308)):(typeof a.componentDidMount==`function`&&(t.flags|=4194308),t.memoizedProps=r,t.memoizedState=l),a.props=r,a.state=l,a.context=o,r=c):(typeof a.componentDidMount==`function`&&(t.flags|=4194308),r=!1)}else{a=t.stateNode,Ba(e,t),o=t.memoizedProps,u=Ks(n,o),a.props=u,d=t.pendingProps,f=a.context,l=n.contextType,c=ii,typeof l==`object`&&l&&(c=$i(l)),s=n.getDerivedStateFromProps,(l=typeof s==`function`||typeof a.getSnapshotBeforeUpdate==`function`)||typeof a.UNSAFE_componentWillReceiveProps!=`function`&&typeof a.componentWillReceiveProps!=`function`||(o!==d||f!==c)&&Gs(t,a,r,c),Ra=!1,f=t.memoizedState,a.state=f,qa(t,r,a,i),Ka();var p=t.memoizedState;o!==d||f!==p||Ra||e!==null&&e.dependencies!==null&&Zi(e.dependencies)?(typeof s==`function`&&(Hs(t,n,s,r),p=t.memoizedState),(u=Ra||Ws(t,n,u,r,f,p,c)||e!==null&&e.dependencies!==null&&Zi(e.dependencies))?(l||typeof a.UNSAFE_componentWillUpdate!=`function`&&typeof a.componentWillUpdate!=`function`||(typeof a.componentWillUpdate==`function`&&a.componentWillUpdate(r,p,c),typeof a.UNSAFE_componentWillUpdate==`function`&&a.UNSAFE_componentWillUpdate(r,p,c)),typeof a.componentDidUpdate==`function`&&(t.flags|=4),typeof a.getSnapshotBeforeUpdate==`function`&&(t.flags|=1024)):(typeof a.componentDidUpdate!=`function`||o===e.memoizedProps&&f===e.memoizedState||(t.flags|=4),typeof a.getSnapshotBeforeUpdate!=`function`||o===e.memoizedProps&&f===e.memoizedState||(t.flags|=1024),t.memoizedProps=r,t.memoizedState=p),a.props=r,a.state=p,a.context=c,r=u):(typeof a.componentDidUpdate!=`function`||o===e.memoizedProps&&f===e.memoizedState||(t.flags|=4),typeof a.getSnapshotBeforeUpdate!=`function`||o===e.memoizedProps&&f===e.memoizedState||(t.flags|=1024),r=!1)}return a=r,mc(e,t),r=!!(t.flags&128),a||r?(a=t.stateNode,n=r&&typeof n.getDerivedStateFromError!=`function`?null:a.render(),t.flags|=1,e!==null&&r?(t.child=Ia(t,e.child,null,i),t.child=Ia(t,null,n,i)):ic(e,t,n,i),t.memoizedState=a.state,e=t.child):e=kc(e,t,i),e}function vc(e,t,n,r){return Bi(),t.flags|=256,ic(e,t,n,r),t.child}var yc={dehydrated:null,treeContext:null,retryLane:0,hydrationErrors:null};function bc(e){return{baseLanes:e,cachePool:ya()}}function xc(e,t,n){return e=e===null?0:e.childLanes&~n,t&&(e|=Xl),e}function Sc(e,t,n){var r=t.pendingProps,a=!1,o=!!(t.flags&128),s;if((s=o)||(s=e!==null&&e.memoizedState===null?!1:!!(co.current&2)),s&&(a=!0,t.flags&=-129),s=!!(t.flags&32),t.flags&=-33,e===null){if(V){if(a?ro(t):oo(t),(e=Mi)?(e=sf(e,Pi),e=e!==null&&e.data!==`&`?e:null,e!==null&&(t.memoizedState={dehydrated:e,treeContext:Ci===null?null:{id:wi,overflow:Ti},retryLane:536870912,hydrationErrors:null},n=pi(e),n.return=t,t.child=n,ji=t,Mi=null)):e=null,e===null)throw Ii(t);return lf(e)?t.lanes=32:t.lanes=536870912,null}var c=r.children;return r=r.fallback,a?(oo(t),a=t.mode,c=wc({mode:`hidden`,children:c},a),r=di(r,a,n,null),c.return=t,r.return=t,c.sibling=r,t.child=c,r=t.child,r.memoizedState=bc(n),r.childLanes=xc(e,s,n),t.memoizedState=yc,lc(null,r)):(ro(t),Cc(t,c))}var l=e.memoizedState;if(l!==null&&(c=l.dehydrated,c!==null)){if(o)t.flags&256?(ro(t),t.flags&=-257,t=Tc(e,t,n)):t.memoizedState===null?(oo(t),c=r.fallback,a=t.mode,r=wc({mode:`visible`,children:r.children},a),c=di(c,a,n,null),c.flags|=2,r.return=t,c.return=t,r.sibling=c,t.child=r,Ia(t,e.child,null,n),r=t.child,r.memoizedState=bc(n),r.childLanes=xc(e,s,n),t.memoizedState=yc,t=lc(null,r)):(oo(t),t.child=e.child,t.flags|=128,t=null);else if(ro(t),lf(c)){if(s=c.nextSibling&&c.nextSibling.dataset,s)var u=s.dgst;s=u,r=Error(i(419)),r.stack=``,r.digest=s,Hi({value:r,source:null,stack:null}),t=Tc(e,t,n)}else if(rc||Xi(e,t,n,!1),s=(n&e.childLanes)!==0,rc||s){if(s=K,s!==null&&(r=et(s,n),r!==0&&r!==l.retryLane))throw l.retryLane=r,ti(e,r),_u(s,e,r),nc;cf(c)||ku(),t=Tc(e,t,n)}else cf(c)?(t.flags|=192,t.child=e.child,t=null):(e=l.treeContext,Mi=df(c.nextSibling),ji=t,V=!0,Ni=null,Pi=!1,e!==null&&Ai(t,e),t=Cc(t,r.children),t.flags|=4096);return t}return a?(oo(t),c=r.fallback,a=t.mode,l=e.child,u=l.sibling,r=ci(l,{mode:`hidden`,children:r.children}),r.subtreeFlags=l.subtreeFlags&65011712,u===null?(c=di(c,a,n,null),c.flags|=2):c=ci(u,c),c.return=t,r.return=t,r.sibling=c,t.child=r,lc(null,r),r=t.child,c=e.child.memoizedState,c===null?c=bc(n):(a=c.cachePool,a===null?a=ya():(l=aa._currentValue,a=a.parent===l?a:{parent:l,pool:l}),c={baseLanes:c.baseLanes|n,cachePool:a}),r.memoizedState=c,r.childLanes=xc(e,s,n),t.memoizedState=yc,lc(e.child,r)):(ro(t),n=e.child,e=n.sibling,n=ci(n,{mode:`visible`,children:r.children}),n.return=t,n.sibling=null,e!==null&&(s=t.deletions,s===null?(t.deletions=[e],t.flags|=16):s.push(e)),t.child=n,t.memoizedState=null,n)}function Cc(e,t){return t=wc({mode:`visible`,children:t},e.mode),t.return=e,e.child=t}function wc(e,t){return e=oi(22,e,null,t),e.lanes=0,e}function Tc(e,t,n){return Ia(t,e.child,null,n),e=Cc(t,t.pendingProps.children),e.flags|=2,t.memoizedState=null,e}function Ec(e,t,n){e.lanes|=t;var r=e.alternate;r!==null&&(r.lanes|=t),Ji(e.return,t,n)}function Dc(e,t,n,r,i,a){var o=e.memoizedState;o===null?e.memoizedState={isBackwards:t,rendering:null,renderingStartTime:0,last:r,tail:n,tailMode:i,treeForkCount:a}:(o.isBackwards=t,o.rendering=null,o.renderingStartTime=0,o.last=r,o.tail=n,o.tailMode=i,o.treeForkCount=a)}function Oc(e,t,n){var r=t.pendingProps,i=r.revealOrder,a=r.tail;r=r.children;var o=co.current,s=!!(o&2);if(s?(o=o&1|2,t.flags|=128):o&=1,L(co,o),ic(e,t,r,n),r=V?bi:0,!s&&e!==null&&e.flags&128)a:for(e=t.child;e!==null;){if(e.tag===13)e.memoizedState!==null&&Ec(e,n,t);else if(e.tag===19)Ec(e,n,t);else if(e.child!==null){e.child.return=e,e=e.child;continue}if(e===t)break a;for(;e.sibling===null;){if(e.return===null||e.return===t)break a;e=e.return}e.sibling.return=e.return,e=e.sibling}switch(i){case`forwards`:for(n=t.child,i=null;n!==null;)e=n.alternate,e!==null&&lo(e)===null&&(i=n),n=n.sibling;n=i,n===null?(i=t.child,t.child=null):(i=n.sibling,n.sibling=null),Dc(t,!1,i,n,a,r);break;case`backwards`:case`unstable_legacy-backwards`:for(n=null,i=t.child,t.child=null;i!==null;){if(e=i.alternate,e!==null&&lo(e)===null){t.child=i;break}e=i.sibling,i.sibling=n,n=i,i=e}Dc(t,!0,n,null,a,r);break;case`together`:Dc(t,!1,null,null,void 0,r);break;default:t.memoizedState=null}return t.child}function kc(e,t,n){if(e!==null&&(t.dependencies=e.dependencies),ql|=t.lanes,(n&t.childLanes)===0){if(e!==null){if(Xi(e,t,n,!1),(n&t.childLanes)===0)return null}else return null}if(e!==null&&t.child!==e.child)throw Error(i(153));if(t.child!==null){for(e=t.child,n=ci(e,e.pendingProps),t.child=n,n.return=t;e.sibling!==null;)e=e.sibling,n=n.sibling=ci(e,e.pendingProps),n.return=t;n.sibling=null}return t.child}function Ac(e,t){return(e.lanes&t)!==0||(e=e.dependencies,!!(e!==null&&Zi(e)))}function jc(e,t,n){switch(t.tag){case 3:ue(t,t.stateNode.containerInfo),Ki(t,aa,e.memoizedState.cache),Bi();break;case 27:case 5:fe(t);break;case 4:ue(t,t.stateNode.containerInfo);break;case 10:Ki(t,t.type,t.memoizedProps.value);break;case 31:if(t.memoizedState!==null)return t.flags|=128,io(t),null;break;case 13:var r=t.memoizedState;if(r!==null)return r.dehydrated===null?(n&t.child.childLanes)===0?(ro(t),e=kc(e,t,n),e===null?null:e.sibling):Sc(e,t,n):(ro(t),t.flags|=128,null);ro(t);break;case 19:var i=!!(e.flags&128);if(r=(n&t.childLanes)!==0,r||=(Xi(e,t,n,!1),(n&t.childLanes)!==0),i){if(r)return Oc(e,t,n);t.flags|=128}if(i=t.memoizedState,i!==null&&(i.rendering=null,i.tail=null,i.lastEffect=null),L(co,co.current),r)break;return null;case 22:return t.lanes=0,cc(e,t,n,t.pendingProps);case 24:Ki(t,aa,e.memoizedState.cache)}return kc(e,t,n)}function W(e,t,n){if(e!==null){if(e.memoizedProps!==t.pendingProps)rc=!0;else{if(!Ac(e,n)&&!(t.flags&128))return rc=!1,jc(e,t,n);rc=!!(e.flags&131072)}}else rc=!1,V&&t.flags&1048576&&Di(t,bi,t.index);switch(t.lanes=0,t.tag){case 16:a:{var r=t.pendingProps;if(e=Ea(t.elementType),t.type=e,typeof e==`function`)si(e)?(r=Ks(e,r),t.tag=1,t=_c(null,t,e,r,n)):(t.tag=0,t=hc(null,t,e,r,n));else{if(e!=null){var a=e.$$typeof;if(a===w){t.tag=11,t=ac(null,t,e,r,n);break a}if(a===D){t.tag=14,t=oc(null,t,e,r,n);break a}}throw t=ee(e)||e,Error(i(306,t,``))}}return t;case 0:return hc(e,t,t.type,t.pendingProps,n);case 1:return r=t.type,a=Ks(r,t.pendingProps),_c(e,t,r,a,n);case 3:a:{if(ue(t,t.stateNode.containerInfo),e===null)throw Error(i(387));r=t.pendingProps;var o=t.memoizedState;a=o.element,Ba(e,t),qa(t,r,null,n);var s=t.memoizedState;if(r=s.cache,Ki(t,aa,r),r!==o.cache&&Yi(t,[aa],n,!0),Ka(),r=s.element,o.isDehydrated){if(o={element:r,isDehydrated:!1,cache:s.cache},t.updateQueue.baseState=o,t.memoizedState=o,t.flags&256){t=vc(e,t,r,n);break a}if(r!==a){a=gi(Error(i(424)),t),Hi(a),t=vc(e,t,r,n);break a}switch(e=t.stateNode.containerInfo,e.nodeType){case 9:e=e.body;break;default:e=e.nodeName===`HTML`?e.ownerDocument.body:e}for(Mi=df(e.firstChild),ji=t,V=!0,Ni=null,Pi=!0,n=La(t,null,r,n),t.child=n;n;)n.flags=n.flags&-3|4096,n=n.sibling}else{if(Bi(),r===a){t=kc(e,t,n);break a}ic(e,t,r,n)}t=t.child}return t;case 26:return mc(e,t),e===null?(n=jf(t.type,null,t.pendingProps,null))?t.memoizedState=n:V||(n=t.type,e=t.pendingProps,r=Ud(ce.current).createElement(n),r[at]=t,r[ot]=e,Ld(r,n,e),vt(r),t.stateNode=r):t.memoizedState=jf(t.type,e.memoizedProps,t.pendingProps,e.memoizedState),null;case 27:return fe(t),e===null&&V&&(r=t.stateNode=hf(t.type,t.pendingProps,ce.current),ji=t,Pi=!0,a=Mi,ef(t.type)?(ff=a,Mi=df(r.firstChild)):Mi=a),ic(e,t,t.pendingProps.children,n),mc(e,t),e===null&&(t.flags|=4194304),t.child;case 5:return e===null&&V&&((a=r=Mi)&&(r=af(r,t.type,t.pendingProps,Pi),r===null?a=!1:(t.stateNode=r,ji=t,Mi=df(r.firstChild),Pi=!1,a=!0)),a||Ii(t)),fe(t),a=t.type,o=t.pendingProps,s=e===null?null:e.memoizedProps,r=o.children,Kd(a,o)?r=null:s!==null&&Kd(a,s)&&(t.flags|=32),t.memoizedState!==null&&(a=So(e,t,To,null,null,n),ep._currentValue=a),mc(e,t),ic(e,t,r,n),t.child;case 6:return e===null&&V&&((e=n=Mi)&&(n=of(n,t.pendingProps,Pi),n===null?e=!1:(t.stateNode=n,ji=t,Mi=null,e=!0)),e||Ii(t)),null;case 13:return Sc(e,t,n);case 4:return ue(t,t.stateNode.containerInfo),r=t.pendingProps,e===null?t.child=Ia(t,null,r,n):ic(e,t,r,n),t.child;case 11:return ac(e,t,t.type,t.pendingProps,n);case 7:return ic(e,t,t.pendingProps,n),t.child;case 8:return ic(e,t,t.pendingProps.children,n),t.child;case 12:return ic(e,t,t.pendingProps.children,n),t.child;case 10:return r=t.pendingProps,Ki(t,t.type,r.value),ic(e,t,r.children,n),t.child;case 9:return a=t.type._context,r=t.pendingProps.children,Qi(t),a=$i(a),r=r(a),t.flags|=1,ic(e,t,r,n),t.child;case 14:return oc(e,t,t.type,t.pendingProps,n);case 15:return sc(e,t,t.type,t.pendingProps,n);case 19:return Oc(e,t,n);case 31:return pc(e,t,n);case 22:return cc(e,t,n,t.pendingProps);case 24:return Qi(t),r=$i(aa),e===null?(a=_a(),a===null&&(a=K,o=oa(),a.pooledCache=o,o.refCount++,o!==null&&(a.pooledCacheLanes|=n),a=o),t.memoizedState={parent:r,cache:a},za(t),Ki(t,aa,a)):((e.lanes&n)!==0&&(Ba(e,t),qa(t,null,null,n),Ka()),a=e.memoizedState,o=t.memoizedState,a.parent===r?(r=o.cache,Ki(t,aa,r),r!==a.cache&&Yi(t,[aa],n,!0)):(a={parent:r,cache:r},t.memoizedState=a,t.lanes===0&&(t.memoizedState=t.updateQueue.baseState=a),Ki(t,aa,r))),ic(e,t,t.pendingProps.children,n),t.child;case 29:throw t.pendingProps}throw Error(i(156,t.tag))}function Mc(e){e.flags|=4}function Nc(e,t,n,r,i){if((t=!!(e.mode&32))&&(t=!1),t){if(e.flags|=16777216,(i&335544128)===i){if(e.stateNode.complete)e.flags|=8192;else if(Eu())e.flags|=8192;else throw Da=Ca,xa}}else e.flags&=-16777217}function Pc(e,t){if(t.type!==`stylesheet`||t.state.loading&4)e.flags&=-16777217;else if(e.flags|=16777216,!Kf(t)){if(Eu())e.flags|=8192;else throw Da=Ca,xa}}function Fc(e,t){t!==null&&(e.flags|=4),e.flags&16384&&(t=e.tag===22?536870912:Je(),e.lanes|=t,Zl|=t)}function Ic(e,t){if(!V)switch(e.tailMode){case`hidden`:t=e.tail;for(var n=null;t!==null;)t.alternate!==null&&(n=t),t=t.sibling;n===null?e.tail=null:n.sibling=null;break;case`collapsed`:n=e.tail;for(var r=null;n!==null;)n.alternate!==null&&(r=n),n=n.sibling;r===null?t||e.tail===null?e.tail=null:e.tail.sibling=null:r.sibling=null}}function Lc(e){var t=e.alternate!==null&&e.alternate.child===e.child,n=0,r=0;if(t)for(var i=e.child;i!==null;)n|=i.lanes|i.childLanes,r|=i.subtreeFlags&65011712,r|=i.flags&65011712,i.return=e,i=i.sibling;else for(i=e.child;i!==null;)n|=i.lanes|i.childLanes,r|=i.subtreeFlags,r|=i.flags,i.return=e,i=i.sibling;return e.subtreeFlags|=r,e.childLanes=n,t}function Rc(e,t,n){var r=t.pendingProps;switch(ki(t),t.tag){case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return Lc(t),null;case 1:return Lc(t),null;case 3:return n=t.stateNode,r=null,e!==null&&(r=e.memoizedState.cache),t.memoizedState.cache!==r&&(t.flags|=2048),qi(aa),de(),n.pendingContext&&(n.context=n.pendingContext,n.pendingContext=null),(e===null||e.child===null)&&(zi(t)?Mc(t):e===null||e.memoizedState.isDehydrated&&!(t.flags&256)||(t.flags|=1024,Vi())),Lc(t),null;case 26:var a=t.type,o=t.memoizedState;return e===null?(Mc(t),o===null?(Lc(t),Nc(t,a,null,r,n)):(Lc(t),Pc(t,o))):o?o===e.memoizedState?(Lc(t),t.flags&=-16777217):(Mc(t),Lc(t),Pc(t,o)):(e=e.memoizedProps,e!==r&&Mc(t),Lc(t),Nc(t,a,e,r,n)),null;case 27:if(pe(t),n=ce.current,a=t.type,e!==null&&t.stateNode!=null)e.memoizedProps!==r&&Mc(t);else{if(!r){if(t.stateNode===null)throw Error(i(166));return Lc(t),null}e=oe.current,zi(t)?Li(t,e):(e=hf(a,r,n),t.stateNode=e,Mc(t))}return Lc(t),null;case 5:if(pe(t),a=t.type,e!==null&&t.stateNode!=null)e.memoizedProps!==r&&Mc(t);else{if(!r){if(t.stateNode===null)throw Error(i(166));return Lc(t),null}if(o=oe.current,zi(t))Li(t,o);else{var s=Ud(ce.current);switch(o){case 1:o=s.createElementNS(`http://www.w3.org/2000/svg`,a);break;case 2:o=s.createElementNS(`http://www.w3.org/1998/Math/MathML`,a);break;default:switch(a){case`svg`:o=s.createElementNS(`http://www.w3.org/2000/svg`,a);break;case`math`:o=s.createElementNS(`http://www.w3.org/1998/Math/MathML`,a);break;case`script`:o=s.createElement(`div`),o.innerHTML=`<script><\/script>`,o=o.removeChild(o.firstChild);break;case`select`:o=typeof r.is==`string`?s.createElement(`select`,{is:r.is}):s.createElement(`select`),r.multiple?o.multiple=!0:r.size&&(o.size=r.size);break;default:o=typeof r.is==`string`?s.createElement(a,{is:r.is}):s.createElement(a)}}o[at]=t,o[ot]=r;a:for(s=t.child;s!==null;){if(s.tag===5||s.tag===6)o.appendChild(s.stateNode);else if(s.tag!==4&&s.tag!==27&&s.child!==null){s.child.return=s,s=s.child;continue}if(s===t)break a;for(;s.sibling===null;){if(s.return===null||s.return===t)break a;s=s.return}s.sibling.return=s.return,s=s.sibling}t.stateNode=o;a:switch(Ld(o,a,r),a){case`button`:case`input`:case`select`:case`textarea`:r=!!r.autoFocus;break a;case`img`:r=!0;break a;default:r=!1}r&&Mc(t)}}return Lc(t),Nc(t,t.type,e===null?null:e.memoizedProps,t.pendingProps,n),null;case 6:if(e&&t.stateNode!=null)e.memoizedProps!==r&&Mc(t);else{if(typeof r!=`string`&&t.stateNode===null)throw Error(i(166));if(e=ce.current,zi(t)){if(e=t.stateNode,n=t.memoizedProps,r=null,a=ji,a!==null)switch(a.tag){case 27:case 5:r=a.memoizedProps}e[at]=t,e=!!(e.nodeValue===n||r!==null&&!0===r.suppressHydrationWarning||Pd(e.nodeValue,n)),e||Ii(t,!0)}else e=Ud(e).createTextNode(r),e[at]=t,t.stateNode=e}return Lc(t),null;case 31:if(n=t.memoizedState,e===null||e.memoizedState!==null){if(r=zi(t),n!==null){if(e===null){if(!r)throw Error(i(318));if(e=t.memoizedState,e=e===null?null:e.dehydrated,!e)throw Error(i(557));e[at]=t}else Bi(),!(t.flags&128)&&(t.memoizedState=null),t.flags|=4;Lc(t),e=!1}else n=Vi(),e!==null&&e.memoizedState!==null&&(e.memoizedState.hydrationErrors=n),e=!0;if(!e)return t.flags&256?(so(t),t):(so(t),null);if(t.flags&128)throw Error(i(558))}return Lc(t),null;case 13:if(r=t.memoizedState,e===null||e.memoizedState!==null&&e.memoizedState.dehydrated!==null){if(a=zi(t),r!==null&&r.dehydrated!==null){if(e===null){if(!a)throw Error(i(318));if(a=t.memoizedState,a=a===null?null:a.dehydrated,!a)throw Error(i(317));a[at]=t}else Bi(),!(t.flags&128)&&(t.memoizedState=null),t.flags|=4;Lc(t),a=!1}else a=Vi(),e!==null&&e.memoizedState!==null&&(e.memoizedState.hydrationErrors=a),a=!0;if(!a)return t.flags&256?(so(t),t):(so(t),null)}return so(t),t.flags&128?(t.lanes=n,t):(n=r!==null,e=e!==null&&e.memoizedState!==null,n&&(r=t.child,a=null,r.alternate!==null&&r.alternate.memoizedState!==null&&r.alternate.memoizedState.cachePool!==null&&(a=r.alternate.memoizedState.cachePool.pool),o=null,r.memoizedState!==null&&r.memoizedState.cachePool!==null&&(o=r.memoizedState.cachePool.pool),o!==a&&(r.flags|=2048)),n!==e&&n&&(t.child.flags|=8192),Fc(t,t.updateQueue),Lc(t),null);case 4:return de(),e===null&&wd(t.stateNode.containerInfo),Lc(t),null;case 10:return qi(t.type),Lc(t),null;case 19:if(ae(co),r=t.memoizedState,r===null)return Lc(t),null;if(a=!!(t.flags&128),o=r.rendering,o===null){if(a)Ic(r,!1);else{if(Kl!==0||e!==null&&e.flags&128)for(e=t.child;e!==null;){if(o=lo(e),o!==null){for(t.flags|=128,Ic(r,!1),e=o.updateQueue,t.updateQueue=e,Fc(t,e),t.subtreeFlags=0,e=n,n=t.child;n!==null;)li(n,e),n=n.sibling;return L(co,co.current&1|2),V&&Ei(t,r.treeForkCount),t.child}e=e.sibling}r.tail!==null&&Ee()>ru&&(t.flags|=128,a=!0,Ic(r,!1),t.lanes=4194304)}}else{if(!a){if(e=lo(o),e!==null){if(t.flags|=128,a=!0,e=e.updateQueue,t.updateQueue=e,Fc(t,e),Ic(r,!0),r.tail===null&&r.tailMode===`hidden`&&!o.alternate&&!V)return Lc(t),null}else 2*Ee()-r.renderingStartTime>ru&&n!==536870912&&(t.flags|=128,a=!0,Ic(r,!1),t.lanes=4194304)}r.isBackwards?(o.sibling=t.child,t.child=o):(e=r.last,e===null?t.child=o:e.sibling=o,r.last=o)}return r.tail===null?(Lc(t),null):(e=r.tail,r.rendering=e,r.tail=e.sibling,r.renderingStartTime=Ee(),e.sibling=null,n=co.current,L(co,a?n&1|2:n&1),V&&Ei(t,r.treeForkCount),e);case 22:case 23:return so(t),eo(),r=t.memoizedState!==null,e===null?r&&(t.flags|=8192):e.memoizedState!==null!==r&&(t.flags|=8192),r?n&536870912&&!(t.flags&128)&&(Lc(t),t.subtreeFlags&6&&(t.flags|=8192)):Lc(t),n=t.updateQueue,n!==null&&Fc(t,n.retryQueue),n=null,e!==null&&e.memoizedState!==null&&e.memoizedState.cachePool!==null&&(n=e.memoizedState.cachePool.pool),r=null,t.memoizedState!==null&&t.memoizedState.cachePool!==null&&(r=t.memoizedState.cachePool.pool),r!==n&&(t.flags|=2048),e!==null&&ae(ga),null;case 24:return n=null,e!==null&&(n=e.memoizedState.cache),t.memoizedState.cache!==n&&(t.flags|=2048),qi(aa),Lc(t),null;case 25:return null;case 30:return null}throw Error(i(156,t.tag))}function zc(e,t){switch(ki(t),t.tag){case 1:return e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 3:return qi(aa),de(),e=t.flags,e&65536&&!(e&128)?(t.flags=e&-65537|128,t):null;case 26:case 27:case 5:return pe(t),null;case 31:if(t.memoizedState!==null){if(so(t),t.alternate===null)throw Error(i(340));Bi()}return e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 13:if(so(t),e=t.memoizedState,e!==null&&e.dehydrated!==null){if(t.alternate===null)throw Error(i(340));Bi()}return e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 19:return ae(co),null;case 4:return de(),null;case 10:return qi(t.type),null;case 22:case 23:return so(t),eo(),e!==null&&ae(ga),e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 24:return qi(aa),null;case 25:return null;default:return null}}function Bc(e,t){switch(ki(t),t.tag){case 3:qi(aa),de();break;case 26:case 27:case 5:pe(t);break;case 4:de();break;case 31:t.memoizedState!==null&&so(t);break;case 13:so(t);break;case 19:ae(co);break;case 10:qi(t.type);break;case 22:case 23:so(t),eo(),e!==null&&ae(ga);break;case 24:qi(aa)}}function Vc(e,t){try{var n=t.updateQueue,r=n===null?null:n.lastEffect;if(r!==null){var i=r.next;n=i;do{if((n.tag&e)===e){r=void 0;var a=n.create,o=n.inst;r=a(),o.destroy=r}n=n.next}while(n!==i)}}catch(e){Y(t,t.return,e)}}function Hc(e,t,n){try{var r=t.updateQueue,i=r===null?null:r.lastEffect;if(i!==null){var a=i.next;r=a;do{if((r.tag&e)===e){var o=r.inst,s=o.destroy;if(s!==void 0){o.destroy=void 0,i=t;var c=n,l=s;try{l()}catch(e){Y(i,c,e)}}}r=r.next}while(r!==a)}}catch(e){Y(t,t.return,e)}}function Uc(e){var t=e.updateQueue;if(t!==null){var n=e.stateNode;try{Ya(t,n)}catch(t){Y(e,e.return,t)}}}function Wc(e,t,n){n.props=Ks(e.type,e.memoizedProps),n.state=e.memoizedState;try{n.componentWillUnmount()}catch(n){Y(e,t,n)}}function Gc(e,t){try{var n=e.ref;if(n!==null){switch(e.tag){case 26:case 27:case 5:var r=e.stateNode;break;case 30:r=e.stateNode;break;default:r=e.stateNode}typeof n==`function`?e.refCleanup=n(r):n.current=r}}catch(n){Y(e,t,n)}}function Kc(e,t){var n=e.ref,r=e.refCleanup;if(n!==null){if(typeof r==`function`)try{r()}catch(n){Y(e,t,n)}finally{e.refCleanup=null,e=e.alternate,e!=null&&(e.refCleanup=null)}else if(typeof n==`function`)try{n(null)}catch(n){Y(e,t,n)}else n.current=null}}function qc(e){var t=e.type,n=e.memoizedProps,r=e.stateNode;try{a:switch(t){case`button`:case`input`:case`select`:case`textarea`:n.autoFocus&&r.focus();break a;case`img`:n.src?r.src=n.src:n.srcSet&&(r.srcset=n.srcSet)}}catch(t){Y(e,e.return,t)}}function Jc(e,t,n){try{var r=e.stateNode;Rd(r,e.type,n,t),r[ot]=t}catch(t){Y(e,e.return,t)}}function Yc(e){return e.tag===5||e.tag===3||e.tag===26||e.tag===27&&ef(e.type)||e.tag===4}function Xc(e){a:for(;;){for(;e.sibling===null;){if(e.return===null||Yc(e.return))return null;e=e.return}for(e.sibling.return=e.return,e=e.sibling;e.tag!==5&&e.tag!==6&&e.tag!==18;){if(e.tag===27&&ef(e.type)||e.flags&2||e.child===null||e.tag===4)continue a;e.child.return=e,e=e.child}if(!(e.flags&2))return e.stateNode}}function Zc(e,t,n){var r=e.tag;if(r===5||r===6)e=e.stateNode,t?(n.nodeType===9?n.body:n.nodeName===`HTML`?n.ownerDocument.body:n).insertBefore(e,t):(t=n.nodeType===9?n.body:n.nodeName===`HTML`?n.ownerDocument.body:n,t.appendChild(e),n=n._reactRootContainer,n!=null||t.onclick!==null||(t.onclick=Zt));else if(r!==4&&(r===27&&ef(e.type)&&(n=e.stateNode,t=null),e=e.child,e!==null))for(Zc(e,t,n),e=e.sibling;e!==null;)Zc(e,t,n),e=e.sibling}function Qc(e,t,n){var r=e.tag;if(r===5||r===6)e=e.stateNode,t?n.insertBefore(e,t):n.appendChild(e);else if(r!==4&&(r===27&&ef(e.type)&&(n=e.stateNode),e=e.child,e!==null))for(Qc(e,t,n),e=e.sibling;e!==null;)Qc(e,t,n),e=e.sibling}function $c(e){var t=e.stateNode,n=e.memoizedProps;try{for(var r=e.type,i=t.attributes;i.length;)t.removeAttributeNode(i[0]);Ld(t,r,n),t[at]=e,t[ot]=n}catch(t){Y(e,e.return,t)}}var el=!1,tl=!1,nl=!1,rl=typeof WeakSet==`function`?WeakSet:Set,il=null;function al(e,t){if(e=e.containerInfo,Vd=lp,e=Tr(e),Er(e)){if(`selectionStart`in e)var n={start:e.selectionStart,end:e.selectionEnd};else a:{n=(n=e.ownerDocument)&&n.defaultView||window;var r=n.getSelection&&n.getSelection();if(r&&r.rangeCount!==0){n=r.anchorNode;var a=r.anchorOffset,o=r.focusNode;r=r.focusOffset;try{n.nodeType,o.nodeType}catch{n=null;break a}var s=0,c=-1,l=-1,u=0,d=0,f=e,p=null;b:for(;;){for(var m;f!==n||a!==0&&f.nodeType!==3||(c=s+a),f!==o||r!==0&&f.nodeType!==3||(l=s+r),f.nodeType===3&&(s+=f.nodeValue.length),(m=f.firstChild)!==null;)p=f,f=m;for(;;){if(f===e)break b;if(p===n&&++u===a&&(c=s),p===o&&++d===r&&(l=s),(m=f.nextSibling)!==null)break;f=p,p=f.parentNode}f=m}n=c===-1||l===-1?null:{start:c,end:l}}else n=null}n||={start:0,end:0}}else n=null;for(Hd={focusedElem:e,selectionRange:n},lp=!1,il=t;il!==null;)if(t=il,e=t.child,t.subtreeFlags&1028&&e!==null)e.return=t,il=e;else for(;il!==null;){switch(t=il,o=t.alternate,e=t.flags,t.tag){case 0:if(e&4&&(e=t.updateQueue,e=e===null?null:e.events,e!==null))for(n=0;n<e.length;n++)a=e[n],a.ref.impl=a.nextImpl;break;case 11:case 15:break;case 1:if(e&1024&&o!==null){e=void 0,n=t,a=o.memoizedProps,o=o.memoizedState,r=n.stateNode;try{var h=Ks(n.type,a);e=r.getSnapshotBeforeUpdate(h,o),r.__reactInternalSnapshotBeforeUpdate=e}catch(e){Y(n,n.return,e)}}break;case 3:if(e&1024){if(e=t.stateNode.containerInfo,n=e.nodeType,n===9)rf(e);else if(n===1)switch(e.nodeName){case`HEAD`:case`HTML`:case`BODY`:rf(e);break;default:e.textContent=``}}break;case 5:case 26:case 27:case 6:case 4:case 17:break;default:if(e&1024)throw Error(i(163))}if(e=t.sibling,e!==null){e.return=t.return,il=e;break}il=t.return}}function ol(e,t,n){var r=n.flags;switch(n.tag){case 0:case 11:case 15:xl(e,n),r&4&&Vc(5,n);break;case 1:if(xl(e,n),r&4){if(e=n.stateNode,t===null)try{e.componentDidMount()}catch(e){Y(n,n.return,e)}else{var i=Ks(n.type,t.memoizedProps);t=t.memoizedState;try{e.componentDidUpdate(i,t,e.__reactInternalSnapshotBeforeUpdate)}catch(e){Y(n,n.return,e)}}}r&64&&Uc(n),r&512&&Gc(n,n.return);break;case 3:if(xl(e,n),r&64&&(e=n.updateQueue,e!==null)){if(t=null,n.child!==null)switch(n.child.tag){case 27:case 5:t=n.child.stateNode;break;case 1:t=n.child.stateNode}try{Ya(e,t)}catch(e){Y(n,n.return,e)}}break;case 27:t===null&&r&4&&$c(n);case 26:case 5:xl(e,n),t===null&&r&4&&qc(n),r&512&&Gc(n,n.return);break;case 12:xl(e,n);break;case 31:xl(e,n),r&4&&fl(e,n);break;case 13:xl(e,n),r&4&&pl(e,n),r&64&&(e=n.memoizedState,e!==null&&(e=e.dehydrated,e!==null&&(n=Xu.bind(null,n),uf(e,n))));break;case 22:if(r=n.memoizedState!==null||el,!r){t=t!==null&&t.memoizedState!==null||tl,i=el;var a=tl;el=r,(tl=t)&&!a?Cl(e,n,!!(n.subtreeFlags&8772)):xl(e,n),el=i,tl=a}break;case 30:break;default:xl(e,n)}}function sl(e){var t=e.alternate;t!==null&&(e.alternate=null,sl(t)),e.child=null,e.deletions=null,e.sibling=null,e.tag===5&&(t=e.stateNode,t!==null&&pt(t)),e.stateNode=null,e.return=null,e.dependencies=null,e.memoizedProps=null,e.memoizedState=null,e.pendingProps=null,e.stateNode=null,e.updateQueue=null}var cl=null,ll=!1;function ul(e,t,n){for(n=n.child;n!==null;)dl(e,t,n),n=n.sibling}function dl(e,t,n){if(Fe&&typeof Fe.onCommitFiberUnmount==`function`)try{Fe.onCommitFiberUnmount(Pe,n)}catch{}switch(n.tag){case 26:tl||Kc(n,t),ul(e,t,n),n.memoizedState?n.memoizedState.count--:n.stateNode&&(n=n.stateNode,n.parentNode.removeChild(n));break;case 27:tl||Kc(n,t);var r=cl,i=ll;ef(n.type)&&(cl=n.stateNode,ll=!1),ul(e,t,n),gf(n.stateNode),cl=r,ll=i;break;case 5:tl||Kc(n,t);case 6:if(r=cl,i=ll,cl=null,ul(e,t,n),cl=r,ll=i,cl!==null){if(ll)try{(cl.nodeType===9?cl.body:cl.nodeName===`HTML`?cl.ownerDocument.body:cl).removeChild(n.stateNode)}catch(e){Y(n,t,e)}else try{cl.removeChild(n.stateNode)}catch(e){Y(n,t,e)}}break;case 18:cl!==null&&(ll?(e=cl,tf(e.nodeType===9?e.body:e.nodeName===`HTML`?e.ownerDocument.body:e,n.stateNode),Fp(e)):tf(cl,n.stateNode));break;case 4:r=cl,i=ll,cl=n.stateNode.containerInfo,ll=!0,ul(e,t,n),cl=r,ll=i;break;case 0:case 11:case 14:case 15:Hc(2,n,t),tl||Hc(4,n,t),ul(e,t,n);break;case 1:tl||(Kc(n,t),r=n.stateNode,typeof r.componentWillUnmount==`function`&&Wc(n,t,r)),ul(e,t,n);break;case 21:ul(e,t,n);break;case 22:tl=(r=tl)||n.memoizedState!==null,ul(e,t,n),tl=r;break;default:ul(e,t,n)}}function fl(e,t){if(t.memoizedState===null&&(e=t.alternate,e!==null&&(e=e.memoizedState,e!==null))){e=e.dehydrated;try{Fp(e)}catch(e){Y(t,t.return,e)}}}function pl(e,t){if(t.memoizedState===null&&(e=t.alternate,e!==null&&(e=e.memoizedState,e!==null&&(e=e.dehydrated,e!==null))))try{Fp(e)}catch(e){Y(t,t.return,e)}}function ml(e){switch(e.tag){case 31:case 13:case 19:var t=e.stateNode;return t===null&&(t=e.stateNode=new rl),t;case 22:return e=e.stateNode,t=e._retryCache,t===null&&(t=e._retryCache=new rl),t;default:throw Error(i(435,e.tag))}}function hl(e,t){var n=ml(e);t.forEach(function(t){if(!n.has(t)){n.add(t);var r=Zu.bind(null,e,t);t.then(r,r)}})}function gl(e,t){var n=t.deletions;if(n!==null)for(var r=0;r<n.length;r++){var a=n[r],o=e,s=t,c=s;a:for(;c!==null;){switch(c.tag){case 27:if(ef(c.type)){cl=c.stateNode,ll=!1;break a}break;case 5:cl=c.stateNode,ll=!1;break a;case 3:case 4:cl=c.stateNode.containerInfo,ll=!0;break a}c=c.return}if(cl===null)throw Error(i(160));dl(o,s,a),cl=null,ll=!1,o=a.alternate,o!==null&&(o.return=null),a.return=null}if(t.subtreeFlags&13886)for(t=t.child;t!==null;)vl(t,e),t=t.sibling}var _l=null;function vl(e,t){var n=e.alternate,r=e.flags;switch(e.tag){case 0:case 11:case 14:case 15:gl(t,e),yl(e),r&4&&(Hc(3,e,e.return),Vc(3,e),Hc(5,e,e.return));break;case 1:gl(t,e),yl(e),r&512&&(tl||n===null||Kc(n,n.return)),r&64&&el&&(e=e.updateQueue,e!==null&&(r=e.callbacks,r!==null&&(n=e.shared.hiddenCallbacks,e.shared.hiddenCallbacks=n===null?r:n.concat(r))));break;case 26:var a=_l;if(gl(t,e),yl(e),r&512&&(tl||n===null||Kc(n,n.return)),r&4){var o=n===null?null:n.memoizedState;if(r=e.memoizedState,n===null){if(r===null){if(e.stateNode===null){a:{r=e.type,n=e.memoizedProps,a=a.ownerDocument||a;b:switch(r){case`title`:o=a.getElementsByTagName(`title`)[0],(!o||o[ft]||o[at]||o.namespaceURI===`http://www.w3.org/2000/svg`||o.hasAttribute(`itemprop`))&&(o=a.createElement(r),a.head.insertBefore(o,a.querySelector(`head > title`))),Ld(o,r,n),o[at]=e,vt(o),r=o;break a;case`link`:var s=Uf(`link`,`href`,a).get(r+(n.href||``));if(s){for(var c=0;c<s.length;c++)if(o=s[c],o.getAttribute(`href`)===(n.href==null||n.href===``?null:n.href)&&o.getAttribute(`rel`)===(n.rel==null?null:n.rel)&&o.getAttribute(`title`)===(n.title==null?null:n.title)&&o.getAttribute(`crossorigin`)===(n.crossOrigin==null?null:n.crossOrigin)){s.splice(c,1);break b}}o=a.createElement(r),Ld(o,r,n),a.head.appendChild(o);break;case`meta`:if(s=Uf(`meta`,`content`,a).get(r+(n.content||``))){for(c=0;c<s.length;c++)if(o=s[c],o.getAttribute(`content`)===(n.content==null?null:``+n.content)&&o.getAttribute(`name`)===(n.name==null?null:n.name)&&o.getAttribute(`property`)===(n.property==null?null:n.property)&&o.getAttribute(`http-equiv`)===(n.httpEquiv==null?null:n.httpEquiv)&&o.getAttribute(`charset`)===(n.charSet==null?null:n.charSet)){s.splice(c,1);break b}}o=a.createElement(r),Ld(o,r,n),a.head.appendChild(o);break;default:throw Error(i(468,r))}o[at]=e,vt(o),r=o}e.stateNode=r}else Wf(a,e.type,e.stateNode)}else e.stateNode=Rf(a,r,e.memoizedProps)}else o===r?r===null&&e.stateNode!==null&&Jc(e,e.memoizedProps,n.memoizedProps):(o===null?n.stateNode!==null&&(n=n.stateNode,n.parentNode.removeChild(n)):o.count--,r===null?Wf(a,e.type,e.stateNode):Rf(a,r,e.memoizedProps))}break;case 27:gl(t,e),yl(e),r&512&&(tl||n===null||Kc(n,n.return)),n!==null&&r&4&&Jc(e,e.memoizedProps,n.memoizedProps);break;case 5:if(gl(t,e),yl(e),r&512&&(tl||n===null||Kc(n,n.return)),e.flags&32){a=e.stateNode;try{Ut(a,``)}catch(t){Y(e,e.return,t)}}r&4&&e.stateNode!=null&&(a=e.memoizedProps,Jc(e,a,n===null?a:n.memoizedProps)),r&1024&&(nl=!0);break;case 6:if(gl(t,e),yl(e),r&4){if(e.stateNode===null)throw Error(i(162));r=e.memoizedProps,n=e.stateNode;try{n.nodeValue=r}catch(t){Y(e,e.return,t)}}break;case 3:if(Hf=null,a=_l,_l=vf(t.containerInfo),gl(t,e),_l=a,yl(e),r&4&&n!==null&&n.memoizedState.isDehydrated)try{Fp(t.containerInfo)}catch(t){Y(e,e.return,t)}nl&&(nl=!1,bl(e));break;case 4:r=_l,_l=vf(e.stateNode.containerInfo),gl(t,e),yl(e),_l=r;break;case 12:gl(t,e),yl(e);break;case 31:gl(t,e),yl(e),r&4&&(r=e.updateQueue,r!==null&&(e.updateQueue=null,hl(e,r)));break;case 13:gl(t,e),yl(e),e.child.flags&8192&&e.memoizedState!==null!=(n!==null&&n.memoizedState!==null)&&(tu=Ee()),r&4&&(r=e.updateQueue,r!==null&&(e.updateQueue=null,hl(e,r)));break;case 22:a=e.memoizedState!==null;var l=n!==null&&n.memoizedState!==null,u=el,d=tl;if(el=u||a,tl=d||l,gl(t,e),tl=d,el=u,yl(e),r&8192)a:for(t=e.stateNode,t._visibility=a?t._visibility&-2:t._visibility|1,a&&(n===null||l||el||tl||Sl(e)),n=null,t=e;;){if(t.tag===5||t.tag===26){if(n===null){l=n=t;try{if(o=l.stateNode,a)s=o.style,typeof s.setProperty==`function`?s.setProperty(`display`,`none`,`important`):s.display=`none`;else{c=l.stateNode;var f=l.memoizedProps.style,p=f!=null&&f.hasOwnProperty(`display`)?f.display:null;c.style.display=p==null||typeof p==`boolean`?``:(``+p).trim()}}catch(e){Y(l,l.return,e)}}}else if(t.tag===6){if(n===null){l=t;try{l.stateNode.nodeValue=a?``:l.memoizedProps}catch(e){Y(l,l.return,e)}}}else if(t.tag===18){if(n===null){l=t;try{var m=l.stateNode;a?nf(m,!0):nf(l.stateNode,!1)}catch(e){Y(l,l.return,e)}}}else if((t.tag!==22&&t.tag!==23||t.memoizedState===null||t===e)&&t.child!==null){t.child.return=t,t=t.child;continue}if(t===e)break a;for(;t.sibling===null;){if(t.return===null||t.return===e)break a;n===t&&(n=null),t=t.return}n===t&&(n=null),t.sibling.return=t.return,t=t.sibling}r&4&&(r=e.updateQueue,r!==null&&(n=r.retryQueue,n!==null&&(r.retryQueue=null,hl(e,n))));break;case 19:gl(t,e),yl(e),r&4&&(r=e.updateQueue,r!==null&&(e.updateQueue=null,hl(e,r)));break;case 30:break;case 21:break;default:gl(t,e),yl(e)}}function yl(e){var t=e.flags;if(t&2){try{for(var n,r=e.return;r!==null;){if(Yc(r)){n=r;break}r=r.return}if(n==null)throw Error(i(160));switch(n.tag){case 27:var a=n.stateNode;Qc(e,Xc(e),a);break;case 5:var o=n.stateNode;n.flags&32&&(Ut(o,``),n.flags&=-33),Qc(e,Xc(e),o);break;case 3:case 4:var s=n.stateNode.containerInfo;Zc(e,Xc(e),s);break;default:throw Error(i(161))}}catch(t){Y(e,e.return,t)}e.flags&=-3}t&4096&&(e.flags&=-4097)}function bl(e){if(e.subtreeFlags&1024)for(e=e.child;e!==null;){var t=e;bl(t),t.tag===5&&t.flags&1024&&t.stateNode.reset(),e=e.sibling}}function xl(e,t){if(t.subtreeFlags&8772)for(t=t.child;t!==null;)ol(e,t.alternate,t),t=t.sibling}function Sl(e){for(e=e.child;e!==null;){var t=e;switch(t.tag){case 0:case 11:case 14:case 15:Hc(4,t,t.return),Sl(t);break;case 1:Kc(t,t.return);var n=t.stateNode;typeof n.componentWillUnmount==`function`&&Wc(t,t.return,n),Sl(t);break;case 27:gf(t.stateNode);case 26:case 5:Kc(t,t.return),Sl(t);break;case 22:t.memoizedState===null&&Sl(t);break;case 30:Sl(t);break;default:Sl(t)}e=e.sibling}}function Cl(e,t,n){for(n&&=!!(t.subtreeFlags&8772),t=t.child;t!==null;){var r=t.alternate,i=e,a=t,o=a.flags;switch(a.tag){case 0:case 11:case 15:Cl(i,a,n),Vc(4,a);break;case 1:if(Cl(i,a,n),r=a,i=r.stateNode,typeof i.componentDidMount==`function`)try{i.componentDidMount()}catch(e){Y(r,r.return,e)}if(r=a,i=r.updateQueue,i!==null){var s=r.stateNode;try{var c=i.shared.hiddenCallbacks;if(c!==null)for(i.shared.hiddenCallbacks=null,i=0;i<c.length;i++)Ja(c[i],s)}catch(e){Y(r,r.return,e)}}n&&o&64&&Uc(a),Gc(a,a.return);break;case 27:$c(a);case 26:case 5:Cl(i,a,n),n&&r===null&&o&4&&qc(a),Gc(a,a.return);break;case 12:Cl(i,a,n);break;case 31:Cl(i,a,n),n&&o&4&&fl(i,a);break;case 13:Cl(i,a,n),n&&o&4&&pl(i,a);break;case 22:a.memoizedState===null&&Cl(i,a,n),Gc(a,a.return);break;case 30:break;default:Cl(i,a,n)}t=t.sibling}}function wl(e,t){var n=null;e!==null&&e.memoizedState!==null&&e.memoizedState.cachePool!==null&&(n=e.memoizedState.cachePool.pool),e=null,t.memoizedState!==null&&t.memoizedState.cachePool!==null&&(e=t.memoizedState.cachePool.pool),e!==n&&(e!=null&&e.refCount++,n!=null&&sa(n))}function Tl(e,t){e=null,t.alternate!==null&&(e=t.alternate.memoizedState.cache),t=t.memoizedState.cache,t!==e&&(t.refCount++,e!=null&&sa(e))}function El(e,t,n,r){if(t.subtreeFlags&10256)for(t=t.child;t!==null;)Dl(e,t,n,r),t=t.sibling}function Dl(e,t,n,r){var i=t.flags;switch(t.tag){case 0:case 11:case 15:El(e,t,n,r),i&2048&&Vc(9,t);break;case 1:El(e,t,n,r);break;case 3:El(e,t,n,r),i&2048&&(e=null,t.alternate!==null&&(e=t.alternate.memoizedState.cache),t=t.memoizedState.cache,t!==e&&(t.refCount++,e!=null&&sa(e)));break;case 12:if(i&2048){El(e,t,n,r),e=t.stateNode;try{var a=t.memoizedProps,o=a.id,s=a.onPostCommit;typeof s==`function`&&s(o,t.alternate===null?`mount`:`update`,e.passiveEffectDuration,-0)}catch(e){Y(t,t.return,e)}}else El(e,t,n,r);break;case 31:El(e,t,n,r);break;case 13:El(e,t,n,r);break;case 23:break;case 22:a=t.stateNode,o=t.alternate,t.memoizedState===null?a._visibility&2?El(e,t,n,r):(a._visibility|=2,Ol(e,t,n,r,!!(t.subtreeFlags&10256)||!1)):a._visibility&2?El(e,t,n,r):kl(e,t),i&2048&&wl(o,t);break;case 24:El(e,t,n,r),i&2048&&Tl(t.alternate,t);break;default:El(e,t,n,r)}}function Ol(e,t,n,r,i){for(i&&=!!(t.subtreeFlags&10256)||!1,t=t.child;t!==null;){var a=e,o=t,s=n,c=r,l=o.flags;switch(o.tag){case 0:case 11:case 15:Ol(a,o,s,c,i),Vc(8,o);break;case 23:break;case 22:var u=o.stateNode;o.memoizedState===null?(u._visibility|=2,Ol(a,o,s,c,i)):u._visibility&2?Ol(a,o,s,c,i):kl(a,o),i&&l&2048&&wl(o.alternate,o);break;case 24:Ol(a,o,s,c,i),i&&l&2048&&Tl(o.alternate,o);break;default:Ol(a,o,s,c,i)}t=t.sibling}}function kl(e,t){if(t.subtreeFlags&10256)for(t=t.child;t!==null;){var n=e,r=t,i=r.flags;switch(r.tag){case 22:kl(n,r),i&2048&&wl(r.alternate,r);break;case 24:kl(n,r),i&2048&&Tl(r.alternate,r);break;default:kl(n,r)}t=t.sibling}}var Al=8192;function jl(e,t,n){if(e.subtreeFlags&Al)for(e=e.child;e!==null;)Ml(e,t,n),e=e.sibling}function Ml(e,t,n){switch(e.tag){case 26:jl(e,t,n),e.flags&Al&&e.memoizedState!==null&&qf(n,_l,e.memoizedState,e.memoizedProps);break;case 5:jl(e,t,n);break;case 3:case 4:var r=_l;_l=vf(e.stateNode.containerInfo),jl(e,t,n),_l=r;break;case 22:e.memoizedState===null&&(r=e.alternate,r!==null&&r.memoizedState!==null?(r=Al,Al=16777216,jl(e,t,n),Al=r):jl(e,t,n));break;default:jl(e,t,n)}}function Nl(e){var t=e.alternate;if(t!==null&&(e=t.child,e!==null)){t.child=null;do t=e.sibling,e.sibling=null,e=t;while(e!==null)}}function Pl(e){var t=e.deletions;if(e.flags&16){if(t!==null)for(var n=0;n<t.length;n++){var r=t[n];il=r,Ll(r,e)}Nl(e)}if(e.subtreeFlags&10256)for(e=e.child;e!==null;)Fl(e),e=e.sibling}function Fl(e){switch(e.tag){case 0:case 11:case 15:Pl(e),e.flags&2048&&Hc(9,e,e.return);break;case 3:Pl(e);break;case 12:Pl(e);break;case 22:var t=e.stateNode;e.memoizedState!==null&&t._visibility&2&&(e.return===null||e.return.tag!==13)?(t._visibility&=-3,Il(e)):Pl(e);break;default:Pl(e)}}function Il(e){var t=e.deletions;if(e.flags&16){if(t!==null)for(var n=0;n<t.length;n++){var r=t[n];il=r,Ll(r,e)}Nl(e)}for(e=e.child;e!==null;){switch(t=e,t.tag){case 0:case 11:case 15:Hc(8,t,t.return),Il(t);break;case 22:n=t.stateNode,n._visibility&2&&(n._visibility&=-3,Il(t));break;default:Il(t)}e=e.sibling}}function Ll(e,t){for(;il!==null;){var n=il;switch(n.tag){case 0:case 11:case 15:Hc(8,n,t);break;case 23:case 22:if(n.memoizedState!==null&&n.memoizedState.cachePool!==null){var r=n.memoizedState.cachePool.pool;r!=null&&r.refCount++}break;case 24:sa(n.memoizedState.cache)}if(r=n.child,r!==null)r.return=n,il=r;else a:for(n=e;il!==null;){r=il;var i=r.sibling,a=r.return;if(sl(r),r===n){il=null;break a}if(i!==null){i.return=a,il=i;break a}il=a}}}var Rl={getCacheForType:function(e){var t=$i(aa),n=t.data.get(e);return n===void 0&&(n=e(),t.data.set(e,n)),n},cacheSignal:function(){return $i(aa).controller.signal}},zl=typeof WeakMap==`function`?WeakMap:Map,G=0,K=null,q=null,J=0,Bl=0,Vl=null,Hl=!1,Ul=!1,Wl=!1,Gl=0,Kl=0,ql=0,Jl=0,Yl=0,Xl=0,Zl=0,Ql=null,$l=null,eu=!1,tu=0,nu=0,ru=1/0,iu=null,au=null,ou=0,su=null,cu=null,lu=0,uu=0,du=null,fu=null,pu=0,mu=null;function hu(){return G&2&&J!==0?J&-J:F.T===null?rt():pd()}function gu(){if(Xl===0){if(!(J&536870912)||V){var e=He;He<<=1,!(He&3932160)&&(He=262144),Xl=e}else Xl=536870912}return e=to.current,e!==null&&(e.flags|=32),Xl}function _u(e,t,n){(e===K&&(Bl===2||Bl===9)||e.cancelPendingCommit!==null)&&(wu(e,0),xu(e,J,Xl,!1)),Xe(e,n),(!(G&2)||e!==K)&&(e===K&&(!(G&2)&&(Jl|=n),Kl===4&&xu(e,J,Xl,!1)),ad(e))}function vu(e,t,n){if(G&6)throw Error(i(327));var r=!n&&!(t&127)&&(t&e.expiredLanes)===0||Ke(e,t),a=r?Mu(e,t):Au(e,t,!0),o=r;do{if(a===0){Ul&&!r&&xu(e,t,0,!1);break}if(n=e.current.alternate,o&&!bu(n)){a=Au(e,t,!1),o=!1;continue}if(a===2){if(o=t,e.errorRecoveryDisabledLanes&o)var s=0;else s=e.pendingLanes&-536870913,s=s===0?s&536870912?536870912:0:s;if(s!==0){t=s;a:{var c=e;a=Ql;var l=c.current.memoizedState.isDehydrated;if(l&&(wu(c,s).flags|=256),s=Au(c,s,!1),s!==2){if(Wl&&!l){c.errorRecoveryDisabledLanes|=o,Jl|=o,a=4;break a}o=$l,$l=a,o!==null&&($l===null?$l=o:$l.push.apply($l,o))}a=s}if(o=!1,a!==2)continue}}if(a===1){wu(e,0),xu(e,t,0,!0);break}a:{switch(r=e,o=a,o){case 0:case 1:throw Error(i(345));case 4:if((t&4194048)!==t)break;case 6:xu(r,t,Xl,!Hl);break a;case 2:$l=null;break;case 3:case 5:break;default:throw Error(i(329))}if((t&62914560)===t&&(a=tu+300-Ee(),10<a)){if(xu(r,t,Xl,!Hl),Ge(r,0,!0)!==0)break a;lu=t,r.timeoutHandle=Yd(yu.bind(null,r,n,$l,iu,eu,t,Xl,Jl,Zl,Hl,o,`Throttled`,-0,0),a);break a}yu(r,n,$l,iu,eu,t,Xl,Jl,Zl,Hl,o,null,-0,0)}break}while(1);ad(e)}function yu(e,t,n,r,i,a,o,s,c,l,u,d,f,p){if(e.timeoutHandle=-1,d=t.subtreeFlags,d&8192||(d&16785408)==16785408){d={stylesheets:null,count:0,imgCount:0,imgBytes:0,suspenseyImages:[],waitingForImages:!0,waitingForViewTransition:!1,unsuspend:Zt},Ml(t,a,d);var m=(a&62914560)===a?tu-Ee():(a&4194048)===a?nu-Ee():0;if(m=Yf(d,m),m!==null){lu=a,e.cancelPendingCommit=m(zu.bind(null,e,t,a,n,r,i,o,s,c,u,d,null,f,p)),xu(e,a,o,!l);return}}zu(e,t,a,n,r,i,o,s,c)}function bu(e){for(var t=e;;){var n=t.tag;if((n===0||n===11||n===15)&&t.flags&16384&&(n=t.updateQueue,n!==null&&(n=n.stores,n!==null)))for(var r=0;r<n.length;r++){var i=n[r],a=i.getSnapshot;i=i.value;try{if(!br(a(),i))return!1}catch{return!1}}if(n=t.child,t.subtreeFlags&16384&&n!==null)n.return=t,t=n;else{if(t===e)break;for(;t.sibling===null;){if(t.return===null||t.return===e)return!0;t=t.return}t.sibling.return=t.return,t=t.sibling}}return!0}function xu(e,t,n,r){t&=~Yl,t&=~Jl,e.suspendedLanes|=t,e.pingedLanes&=~t,r&&(e.warmLanes|=t),r=e.expirationTimes;for(var i=t;0<i;){var a=31-Le(i),o=1<<a;r[a]=-1,i&=~o}n!==0&&Qe(e,n,t)}function Su(){return G&6?!0:(od(0,!1),!1)}function Cu(){if(q!==null){if(Bl===0)var e=q.return;else e=q,Gi=Wi=null,Oo(e),Aa=null,ja=0,e=q;for(;e!==null;)Bc(e.alternate,e),e=e.return;q=null}}function wu(e,t){var n=e.timeoutHandle;n!==-1&&(e.timeoutHandle=-1,Xd(n)),n=e.cancelPendingCommit,n!==null&&(e.cancelPendingCommit=null,n()),lu=0,Cu(),K=e,q=n=ci(e.current,null),J=t,Bl=0,Vl=null,Hl=!1,Ul=Ke(e,t),Wl=!1,Zl=Xl=Yl=Jl=ql=Kl=0,$l=Ql=null,eu=!1,t&8&&(t|=t&32);var r=e.entangledLanes;if(r!==0)for(e=e.entanglements,r&=t;0<r;){var i=31-Le(r),a=1<<i;t|=e[i],r&=~a}return Gl=t,Qr(),n}function Tu(e,t){H=null,F.H=Rs,t===ba||t===Sa?(t=Oa(),Bl=3):t===xa?(t=Oa(),Bl=4):Bl=t===nc?8:typeof t==`object`&&t&&typeof t.then==`function`?6:1,Vl=t,q===null&&(Kl=1,Xs(e,gi(t,e.current)))}function Eu(){var e=to.current;return e===null?!0:(J&4194048)===J?no===null:(J&62914560)===J||J&536870912?e===no:!1}function Du(){var e=F.H;return F.H=Rs,e===null?Rs:e}function Ou(){var e=F.A;return F.A=Rl,e}function ku(){Kl=4,Hl||(J&4194048)!==J&&to.current!==null||(Ul=!0),!(ql&134217727)&&!(Jl&134217727)||K===null||xu(K,J,Xl,!1)}function Au(e,t,n){var r=G;G|=2;var i=Du(),a=Ou();(K!==e||J!==t)&&(iu=null,wu(e,t)),t=!1;var o=Kl;a:do try{if(Bl!==0&&q!==null){var s=q,c=Vl;switch(Bl){case 8:Cu(),o=6;break a;case 3:case 2:case 9:case 6:to.current===null&&(t=!0);var l=Bl;if(Bl=0,Vl=null,Iu(e,s,c,l),n&&Ul){o=0;break a}break;default:l=Bl,Bl=0,Vl=null,Iu(e,s,c,l)}}ju(),o=Kl;break}catch(t){Tu(e,t)}while(1);return t&&e.shellSuspendCounter++,Gi=Wi=null,G=r,F.H=i,F.A=a,q===null&&(K=null,J=0,Qr()),o}function ju(){for(;q!==null;)Pu(q)}function Mu(e,t){var n=G;G|=2;var r=Du(),a=Ou();K!==e||J!==t?(iu=null,ru=Ee()+500,wu(e,t)):Ul=Ke(e,t);a:do try{if(Bl!==0&&q!==null){t=q;var o=Vl;b:switch(Bl){case 1:Bl=0,Vl=null,Iu(e,t,o,1);break;case 2:case 9:if(wa(o)){Bl=0,Vl=null,Fu(t);break}t=function(){Bl!==2&&Bl!==9||K!==e||(Bl=7),ad(e)},o.then(t,t);break a;case 3:Bl=7;break a;case 4:Bl=5;break a;case 7:wa(o)?(Bl=0,Vl=null,Fu(t)):(Bl=0,Vl=null,Iu(e,t,o,7));break;case 5:var s=null;switch(q.tag){case 26:s=q.memoizedState;case 5:case 27:var c=q;if(s?Kf(s):c.stateNode.complete){Bl=0,Vl=null;var l=c.sibling;if(l!==null)q=l;else{var u=c.return;u===null?q=null:(q=u,Lu(u))}break b}}Bl=0,Vl=null,Iu(e,t,o,5);break;case 6:Bl=0,Vl=null,Iu(e,t,o,6);break;case 8:Cu(),Kl=6;break a;default:throw Error(i(462))}}Nu();break}catch(t){Tu(e,t)}while(1);return Gi=Wi=null,F.H=r,F.A=a,G=n,q===null?(K=null,J=0,Qr(),Kl):0}function Nu(){for(;q!==null&&!we();)Pu(q)}function Pu(e){var t=W(e.alternate,e,Gl);e.memoizedProps=e.pendingProps,t===null?Lu(e):q=t}function Fu(e){var t=e,n=t.alternate;switch(t.tag){case 15:case 0:t=gc(n,t,t.pendingProps,t.type,void 0,J);break;case 11:t=gc(n,t,t.pendingProps,t.type.render,t.ref,J);break;case 5:Oo(t);default:Bc(n,t),t=q=li(t,Gl),t=W(n,t,Gl)}e.memoizedProps=e.pendingProps,t===null?Lu(e):q=t}function Iu(e,t,n,r){Gi=Wi=null,Oo(t),Aa=null,ja=0;var i=t.return;try{if(tc(e,i,t,n,J)){Kl=1,Xs(e,gi(n,e.current)),q=null;return}}catch(t){if(i!==null)throw q=i,t;Kl=1,Xs(e,gi(n,e.current)),q=null;return}t.flags&32768?(V||r===1?e=!0:Ul||J&536870912?e=!1:(Hl=e=!0,(r===2||r===9||r===3||r===6)&&(r=to.current,r!==null&&r.tag===13&&(r.flags|=16384))),Ru(t,e)):Lu(t)}function Lu(e){var t=e;do{if(t.flags&32768){Ru(t,Hl);return}e=t.return;var n=Rc(t.alternate,t,Gl);if(n!==null){q=n;return}if(t=t.sibling,t!==null){q=t;return}q=t=e}while(t!==null);Kl===0&&(Kl=5)}function Ru(e,t){do{var n=zc(e.alternate,e);if(n!==null){n.flags&=32767,q=n;return}if(n=e.return,n!==null&&(n.flags|=32768,n.subtreeFlags=0,n.deletions=null),!t&&(e=e.sibling,e!==null)){q=e;return}q=e=n}while(e!==null);Kl=6,q=null}function zu(e,t,n,r,a,o,s,c,l){e.cancelPendingCommit=null;do Wu();while(ou!==0);if(G&6)throw Error(i(327));if(t!==null){if(t===e.current)throw Error(i(177));if(o=t.lanes|t.childLanes,o|=Zr,Ze(e,n,o,s,c,l),e===K&&(q=K=null,J=0),cu=t,su=e,lu=n,uu=o,du=a,fu=r,t.subtreeFlags&10256||t.flags&10256?(e.callbackNode=null,e.callbackPriority=0,Qu(ke,function(){return Gu(),null})):(e.callbackNode=null,e.callbackPriority=0),r=!!(t.flags&13878),t.subtreeFlags&13878||r){r=F.T,F.T=null,a=I.p,I.p=2,s=G,G|=4;try{al(e,t,n)}finally{G=s,I.p=a,F.T=r}}ou=1,Bu(),Vu(),Hu()}}function Bu(){if(ou===1){ou=0;var e=su,t=cu,n=!!(t.flags&13878);if(t.subtreeFlags&13878||n){n=F.T,F.T=null;var r=I.p;I.p=2;var i=G;G|=4;try{vl(t,e);var a=Hd,o=Tr(e.containerInfo),s=a.focusedElem,c=a.selectionRange;if(o!==s&&s&&s.ownerDocument&&wr(s.ownerDocument.documentElement,s)){if(c!==null&&Er(s)){var l=c.start,u=c.end;if(u===void 0&&(u=l),`selectionStart`in s)s.selectionStart=l,s.selectionEnd=Math.min(u,s.value.length);else{var d=s.ownerDocument||document,f=d&&d.defaultView||window;if(f.getSelection){var p=f.getSelection(),m=s.textContent.length,h=Math.min(c.start,m),g=c.end===void 0?h:Math.min(c.end,m);!p.extend&&h>g&&(o=g,g=h,h=o);var _=Cr(s,h),v=Cr(s,g);if(_&&v&&(p.rangeCount!==1||p.anchorNode!==_.node||p.anchorOffset!==_.offset||p.focusNode!==v.node||p.focusOffset!==v.offset)){var y=d.createRange();y.setStart(_.node,_.offset),p.removeAllRanges(),h>g?(p.addRange(y),p.extend(v.node,v.offset)):(y.setEnd(v.node,v.offset),p.addRange(y))}}}}for(d=[],p=s;p=p.parentNode;)p.nodeType===1&&d.push({element:p,left:p.scrollLeft,top:p.scrollTop});for(typeof s.focus==`function`&&s.focus(),s=0;s<d.length;s++){var b=d[s];b.element.scrollLeft=b.left,b.element.scrollTop=b.top}}lp=!!Vd,Hd=Vd=null}finally{G=i,I.p=r,F.T=n}}e.current=t,ou=2}}function Vu(){if(ou===2){ou=0;var e=su,t=cu,n=!!(t.flags&8772);if(t.subtreeFlags&8772||n){n=F.T,F.T=null;var r=I.p;I.p=2;var i=G;G|=4;try{ol(e,t.alternate,t)}finally{G=i,I.p=r,F.T=n}}ou=3}}function Hu(){if(ou===4||ou===3){ou=0,Te();var e=su,t=cu,n=lu,r=fu;t.subtreeFlags&10256||t.flags&10256?ou=5:(ou=0,cu=su=null,Uu(e,e.pendingLanes));var i=e.pendingLanes;if(i===0&&(au=null),nt(n),t=t.stateNode,Fe&&typeof Fe.onCommitFiberRoot==`function`)try{Fe.onCommitFiberRoot(Pe,t,void 0,(t.current.flags&128)==128)}catch{}if(r!==null){t=F.T,i=I.p,I.p=2,F.T=null;try{for(var a=e.onRecoverableError,o=0;o<r.length;o++){var s=r[o];a(s.value,{componentStack:s.stack})}}finally{F.T=t,I.p=i}}lu&3&&Wu(),ad(e),i=e.pendingLanes,n&261930&&i&42?e===mu?pu++:(pu=0,mu=e):pu=0,od(0,!1)}}function Uu(e,t){(e.pooledCacheLanes&=t)===0&&(t=e.pooledCache,t!=null&&(e.pooledCache=null,sa(t)))}function Wu(){return Bu(),Vu(),Hu(),Gu()}function Gu(){if(ou!==5)return!1;var e=su,t=uu;uu=0;var n=nt(lu),r=F.T,a=I.p;try{I.p=32>n?32:n,F.T=null,n=du,du=null;var o=su,s=lu;if(ou=0,cu=su=null,lu=0,G&6)throw Error(i(331));var c=G;if(G|=4,Fl(o.current),Dl(o,o.current,s,n),G=c,od(0,!1),Fe&&typeof Fe.onPostCommitFiberRoot==`function`)try{Fe.onPostCommitFiberRoot(Pe,o)}catch{}return!0}finally{I.p=a,F.T=r,Uu(e,t)}}function Ku(e,t,n){t=gi(n,t),t=Qs(e.stateNode,t,2),e=Ha(e,t,2),e!==null&&(Xe(e,2),ad(e))}function Y(e,t,n){if(e.tag===3)Ku(e,e,n);else for(;t!==null;){if(t.tag===3){Ku(t,e,n);break}if(t.tag===1){var r=t.stateNode;if(typeof t.type.getDerivedStateFromError==`function`||typeof r.componentDidCatch==`function`&&(au===null||!au.has(r))){e=gi(n,e),n=$s(2),r=Ha(t,n,2),r!==null&&(ec(n,r,t,e),Xe(r,2),ad(r));break}}t=t.return}}function qu(e,t,n){var r=e.pingCache;if(r===null){r=e.pingCache=new zl;var i=new Set;r.set(t,i)}else i=r.get(t),i===void 0&&(i=new Set,r.set(t,i));i.has(n)||(Wl=!0,i.add(n),e=Ju.bind(null,e,t,n),t.then(e,e))}function Ju(e,t,n){var r=e.pingCache;r!==null&&r.delete(t),e.pingedLanes|=e.suspendedLanes&n,e.warmLanes&=~n,K===e&&(J&n)===n&&(Kl===4||Kl===3&&(J&62914560)===J&&300>Ee()-tu?!(G&2)&&wu(e,0):Yl|=n,Zl===J&&(Zl=0)),ad(e)}function Yu(e,t){t===0&&(t=Je()),e=ti(e,t),e!==null&&(Xe(e,t),ad(e))}function Xu(e){var t=e.memoizedState,n=0;t!==null&&(n=t.retryLane),Yu(e,n)}function Zu(e,t){var n=0;switch(e.tag){case 31:case 13:var r=e.stateNode,a=e.memoizedState;a!==null&&(n=a.retryLane);break;case 19:r=e.stateNode;break;case 22:r=e.stateNode._retryCache;break;default:throw Error(i(314))}r!==null&&r.delete(t),Yu(e,n)}function Qu(e,t){return Se(e,t)}var $u=null,ed=null,td=!1,nd=!1,rd=!1,id=0;function ad(e){e!==ed&&e.next===null&&(ed===null?$u=ed=e:ed=ed.next=e),nd=!0,td||(td=!0,fd())}function od(e,t){if(!rd&&nd){rd=!0;do for(var n=!1,r=$u;r!==null;){if(!t){if(e!==0){var i=r.pendingLanes;if(i===0)var a=0;else{var o=r.suspendedLanes,s=r.pingedLanes;a=(1<<31-Le(42|e)+1)-1,a&=i&~(o&~s),a=a&201326741?a&201326741|1:a?a|2:0}a!==0&&(n=!0,dd(r,a))}else a=J,a=Ge(r,r===K?a:0,r.cancelPendingCommit!==null||r.timeoutHandle!==-1),!(a&3)||Ke(r,a)||(n=!0,dd(r,a))}r=r.next}while(n);rd=!1}}function sd(){cd()}function cd(){nd=td=!1;var e=0;id!==0&&Jd()&&(e=id);for(var t=Ee(),n=null,r=$u;r!==null;){var i=r.next,a=ld(r,t);a===0?(r.next=null,n===null?$u=i:n.next=i,i===null&&(ed=n)):(n=r,(e!==0||a&3)&&(nd=!0)),r=i}ou!==0&&ou!==5||od(e,!1),id!==0&&(id=0)}function ld(e,t){for(var n=e.suspendedLanes,r=e.pingedLanes,i=e.expirationTimes,a=e.pendingLanes&-62914561;0<a;){var o=31-Le(a),s=1<<o,c=i[o];c===-1?((s&n)===0||(s&r)!==0)&&(i[o]=qe(s,t)):c<=t&&(e.expiredLanes|=s),a&=~s}if(t=K,n=J,n=Ge(e,e===t?n:0,e.cancelPendingCommit!==null||e.timeoutHandle!==-1),r=e.callbackNode,n===0||e===t&&(Bl===2||Bl===9)||e.cancelPendingCommit!==null)return r!==null&&r!==null&&Ce(r),e.callbackNode=null,e.callbackPriority=0;if(!(n&3)||Ke(e,n)){if(t=n&-n,t===e.callbackPriority)return t;switch(r!==null&&Ce(r),nt(n)){case 2:case 8:n=R;break;case 32:n=ke;break;case 268435456:n=je;break;default:n=ke}return r=ud.bind(null,e),n=Se(n,r),e.callbackPriority=t,e.callbackNode=n,t}return r!==null&&r!==null&&Ce(r),e.callbackPriority=2,e.callbackNode=null,2}function ud(e,t){if(ou!==0&&ou!==5)return e.callbackNode=null,e.callbackPriority=0,null;var n=e.callbackNode;if(Wu()&&e.callbackNode!==n)return null;var r=J;return r=Ge(e,e===K?r:0,e.cancelPendingCommit!==null||e.timeoutHandle!==-1),r===0?null:(vu(e,r,t),ld(e,Ee()),e.callbackNode!=null&&e.callbackNode===n?ud.bind(null,e):null)}function dd(e,t){if(Wu())return null;vu(e,t,!0)}function fd(){Qd(function(){G&6?Se(Oe,sd):cd()})}function pd(){if(id===0){var e=ua;e===0&&(e=Ve,Ve<<=1,!(Ve&261888)&&(Ve=256)),id=e}return id}function md(e){return e==null||typeof e==`symbol`||typeof e==`boolean`?null:typeof e==`function`?e:Xt(``+e)}function hd(e,t){var n=t.ownerDocument.createElement(`input`);return n.name=t.name,n.value=t.value,e.id&&n.setAttribute(`form`,e.id),t.parentNode.insertBefore(n,t),e=new FormData(e),n.parentNode.removeChild(n),e}function gd(e,t,n,r,i){if(t===`submit`&&n&&n.stateNode===i){var a=md((i[ot]||null).action),o=r.submitter;o&&(t=(t=o[ot]||null)?md(t.formAction):o.getAttribute(`formAction`),t!==null&&(a=t,o=null));var s=new yn(`action`,`action`,null,r,i);e.push({event:s,listeners:[{instance:null,listener:function(){if(r.defaultPrevented){if(id!==0){var e=o?hd(i,o):new FormData(i);ws(n,{pending:!0,data:e,method:i.method,action:a},null,e)}}else typeof a==`function`&&(s.preventDefault(),e=o?hd(i,o):new FormData(i),ws(n,{pending:!0,data:e,method:i.method,action:a},a,e))},currentTarget:i}]})}}for(var _d=0;_d<Kr.length;_d++){var vd=Kr[_d];qr(vd.toLowerCase(),`on`+(vd[0].toUpperCase()+vd.slice(1)))}qr(Rr,`onAnimationEnd`),qr(zr,`onAnimationIteration`),qr(Br,`onAnimationStart`),qr(`dblclick`,`onDoubleClick`),qr(`focusin`,`onFocus`),qr(`focusout`,`onBlur`),qr(Vr,`onTransitionRun`),qr(Hr,`onTransitionStart`),qr(Ur,`onTransitionCancel`),qr(Wr,`onTransitionEnd`),St(`onMouseEnter`,[`mouseout`,`mouseover`]),St(`onMouseLeave`,[`mouseout`,`mouseover`]),St(`onPointerEnter`,[`pointerout`,`pointerover`]),St(`onPointerLeave`,[`pointerout`,`pointerover`]),xt(`onChange`,`change click focusin focusout input keydown keyup selectionchange`.split(` `)),xt(`onSelect`,`focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange`.split(` `)),xt(`onBeforeInput`,[`compositionend`,`keypress`,`textInput`,`paste`]),xt(`onCompositionEnd`,`compositionend focusout keydown keypress keyup mousedown`.split(` `)),xt(`onCompositionStart`,`compositionstart focusout keydown keypress keyup mousedown`.split(` `)),xt(`onCompositionUpdate`,`compositionupdate focusout keydown keypress keyup mousedown`.split(` `));var yd=`abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting`.split(` `),bd=new Set(`beforetoggle cancel close invalid load scroll scrollend toggle`.split(` `).concat(yd));function xd(e,t){t=!!(t&4);for(var n=0;n<e.length;n++){var r=e[n],i=r.event;r=r.listeners;a:{var a=void 0;if(t)for(var o=r.length-1;0<=o;o--){var s=r[o],c=s.instance,l=s.currentTarget;if(s=s.listener,c!==a&&i.isPropagationStopped())break a;a=s,i.currentTarget=l;try{a(i)}catch(e){Jr(e)}i.currentTarget=null,a=c}else for(o=0;o<r.length;o++){if(s=r[o],c=s.instance,l=s.currentTarget,s=s.listener,c!==a&&i.isPropagationStopped())break a;a=s,i.currentTarget=l;try{a(i)}catch(e){Jr(e)}i.currentTarget=null,a=c}}}}function X(e,t){var n=t[ct];n===void 0&&(n=t[ct]=new Set);var r=e+`__bubble`;n.has(r)||(Td(t,e,2,!1),n.add(r))}function Sd(e,t,n){var r=0;t&&(r|=4),Td(n,e,r,t)}var Cd=`_reactListening`+Math.random().toString(36).slice(2);function wd(e){if(!e[Cd]){e[Cd]=!0,yt.forEach(function(t){t!==`selectionchange`&&(bd.has(t)||Sd(t,!1,e),Sd(t,!0,e))});var t=e.nodeType===9?e:e.ownerDocument;t===null||t[Cd]||(t[Cd]=!0,Sd(`selectionchange`,!1,t))}}function Td(e,t,n,r){switch(gp(t)){case 2:var i=up;break;case 8:i=dp;break;default:i=fp}n=i.bind(null,t,n,e),i=void 0,!cn||t!==`touchstart`&&t!==`touchmove`&&t!==`wheel`||(i=!0),r?i===void 0?e.addEventListener(t,n,!0):e.addEventListener(t,n,{capture:!0,passive:i}):i===void 0?e.addEventListener(t,n,!1):e.addEventListener(t,n,{passive:i})}function Ed(e,t,n,r,i){var a=r;if(!(t&1)&&!(t&2)&&r!==null)a:for(;;){if(r===null)return;var s=r.tag;if(s===3||s===4){var c=r.stateNode.containerInfo;if(c===i)break;if(s===4)for(s=r.return;s!==null;){var l=s.tag;if((l===3||l===4)&&s.stateNode.containerInfo===i)return;s=s.return}for(;c!==null;){if(s=mt(c),s===null)return;if(l=s.tag,l===5||l===6||l===26||l===27){r=a=s;continue a}c=c.parentNode}}r=r.return}an(function(){var r=a,i=$t(n),s=[];a:{var c=Gr.get(e);if(c!==void 0){var l=yn,u=e;switch(e){case`keypress`:if(mn(n)===0)break a;case`keydown`:case`keyup`:l=Ln;break;case`focusin`:u=`focus`,l=On;break;case`focusout`:u=`blur`,l=On;break;case`beforeblur`:case`afterblur`:l=On;break;case`click`:if(n.button===2)break a;case`auxclick`:case`dblclick`:case`mousedown`:case`mousemove`:case`mouseup`:case`mouseout`:case`mouseover`:case`contextmenu`:l=En;break;case`drag`:case`dragend`:case`dragenter`:case`dragexit`:case`dragleave`:case`dragover`:case`dragstart`:case`drop`:l=Dn;break;case`touchcancel`:case`touchend`:case`touchmove`:case`touchstart`:l=zn;break;case Rr:case zr:case Br:l=kn;break;case Wr:l=Bn;break;case`scroll`:case`scrollend`:l=xn;break;case`wheel`:l=Vn;break;case`copy`:case`cut`:case`paste`:l=An;break;case`gotpointercapture`:case`lostpointercapture`:case`pointercancel`:case`pointerdown`:case`pointermove`:case`pointerout`:case`pointerover`:case`pointerup`:l=Rn;break;case`toggle`:case`beforetoggle`:l=Hn}var d=!!(t&4),f=!d&&(e===`scroll`||e===`scrollend`),p=d?c===null?null:c+`Capture`:c;d=[];for(var m=r,h;m!==null;){var g=m;if(h=g.stateNode,g=g.tag,g!==5&&g!==26&&g!==27||h===null||p===null||(g=on(m,p),g!=null&&d.push(Dd(m,g,h))),f)break;m=m.return}0<d.length&&(c=new l(c,u,null,n,i),s.push({event:c,listeners:d}))}}if(!(t&7)){a:{if(c=e===`mouseover`||e===`pointerover`,l=e===`mouseout`||e===`pointerout`,c&&n!==Qt&&(u=n.relatedTarget||n.fromElement)&&(mt(u)||u[st]))break a;if((l||c)&&(c=i.window===i?i:(c=i.ownerDocument)?c.defaultView||c.parentWindow:window,l?(u=n.relatedTarget||n.toElement,l=r,u=u?mt(u):null,u!==null&&(f=o(u),d=u.tag,u!==f||d!==5&&d!==27&&d!==6)&&(u=null)):(l=null,u=r),l!==u)){if(d=En,g=`onMouseLeave`,p=`onMouseEnter`,m=`mouse`,(e===`pointerout`||e===`pointerover`)&&(d=Rn,g=`onPointerLeave`,p=`onPointerEnter`,m=`pointer`),f=l==null?c:gt(l),h=u==null?c:gt(u),c=new d(g,m+`leave`,l,n,i),c.target=f,c.relatedTarget=h,g=null,mt(i)===r&&(d=new d(p,m+`enter`,u,n,i),d.target=h,d.relatedTarget=f,g=d),f=g,l&&u)b:{for(d=kd,p=l,m=u,h=0,g=p;g;g=d(g))h++;g=0;for(var _=m;_;_=d(_))g++;for(;0<h-g;)p=d(p),h--;for(;0<g-h;)m=d(m),g--;for(;h--;){if(p===m||m!==null&&p===m.alternate){d=p;break b}p=d(p),m=d(m)}d=null}else d=null;l!==null&&Ad(s,c,l,d,!1),u!==null&&f!==null&&Ad(s,f,u,d,!0)}}a:{if(c=r?gt(r):window,l=c.nodeName&&c.nodeName.toLowerCase(),l===`select`||l===`input`&&c.type===`file`)var v=cr;else if(nr(c)){if(lr)v=vr;else{v=gr;var y=hr}}else l=c.nodeName,!l||l.toLowerCase()!==`input`||c.type!==`checkbox`&&c.type!==`radio`?r&&qt(r.elementType)&&(v=cr):v=_r;if(v&&=v(e,r)){rr(s,v,n,i);break a}y&&y(e,c,r),e===`focusout`&&r&&c.type===`number`&&r.memoizedProps.value!=null&&zt(c,`number`,c.value)}switch(y=r?gt(r):window,e){case`focusin`:(nr(y)||y.contentEditable===`true`)&&(Or=y,kr=r,Ar=null);break;case`focusout`:Ar=kr=Or=null;break;case`mousedown`:jr=!0;break;case`contextmenu`:case`mouseup`:case`dragend`:jr=!1,Mr(s,n,i);break;case`selectionchange`:if(Dr)break;case`keydown`:case`keyup`:Mr(s,n,i)}var b;if(Wn)b:{switch(e){case`compositionstart`:var x=`onCompositionStart`;break b;case`compositionend`:x=`onCompositionEnd`;break b;case`compositionupdate`:x=`onCompositionUpdate`;break b}x=void 0}else Qn?Xn(e,n)&&(x=`onCompositionEnd`):e===`keydown`&&n.keyCode===229&&(x=`onCompositionStart`);x&&(qn&&n.locale!==`ko`&&(Qn||x!==`onCompositionStart`?x===`onCompositionEnd`&&Qn&&(b=pn()):(un=i,dn=`value`in un?un.value:un.textContent,Qn=!0)),y=Od(r,x),0<y.length&&(x=new jn(x,e,null,n,i),s.push({event:x,listeners:y}),b?x.data=b:(b=Zn(n),b!==null&&(x.data=b)))),(b=Kn?$n(e,n):er(e,n))&&(x=Od(r,`onBeforeInput`),0<x.length&&(y=new jn(`onBeforeInput`,`beforeinput`,null,n,i),s.push({event:y,listeners:x}),y.data=b)),gd(s,e,r,n,i)}xd(s,t)})}function Dd(e,t,n){return{instance:e,listener:t,currentTarget:n}}function Od(e,t){for(var n=t+`Capture`,r=[];e!==null;){var i=e,a=i.stateNode;if(i=i.tag,i!==5&&i!==26&&i!==27||a===null||(i=on(e,n),i!=null&&r.unshift(Dd(e,i,a)),i=on(e,t),i!=null&&r.push(Dd(e,i,a))),e.tag===3)return r;e=e.return}return[]}function kd(e){if(e===null)return null;do e=e.return;while(e&&e.tag!==5&&e.tag!==27);return e||null}function Ad(e,t,n,r,i){for(var a=t._reactName,o=[];n!==null&&n!==r;){var s=n,c=s.alternate,l=s.stateNode;if(s=s.tag,c!==null&&c===r)break;s!==5&&s!==26&&s!==27||l===null||(c=l,i?(l=on(n,a),l!=null&&o.unshift(Dd(n,l,c))):i||(l=on(n,a),l!=null&&o.push(Dd(n,l,c)))),n=n.return}o.length!==0&&e.push({event:t,listeners:o})}var jd=/\r\n?/g,Md=/\u0000|\uFFFD/g;function Nd(e){return(typeof e==`string`?e:``+e).replace(jd,`
`).replace(Md,``)}function Pd(e,t){return t=Nd(t),Nd(e)===t}function Fd(e,t,n,r,a,o){switch(n){case`children`:typeof r==`string`?t===`body`||t===`textarea`&&r===``||Ut(e,r):(typeof r==`number`||typeof r==`bigint`)&&t!==`body`&&Ut(e,``+r);break;case`className`:B(e,`class`,r);break;case`tabIndex`:B(e,`tabindex`,r);break;case`dir`:case`role`:case`viewBox`:case`width`:case`height`:B(e,n,r);break;case`style`:Kt(e,r,o);break;case`data`:if(t!==`object`){B(e,`data`,r);break}case`src`:case`href`:if(r===``&&(t!==`a`||n!==`href`)){e.removeAttribute(n);break}if(r==null||typeof r==`function`||typeof r==`symbol`||typeof r==`boolean`){e.removeAttribute(n);break}r=Xt(``+r),e.setAttribute(n,r);break;case`action`:case`formAction`:if(typeof r==`function`){e.setAttribute(n,`javascript:throw new Error('A React form was unexpectedly submitted. If you called form.submit() manually, consider using form.requestSubmit() instead. If you\\'re trying to use event.stopPropagation() in a submit event handler, consider also calling event.preventDefault().')`);break}if(typeof o==`function`&&(n===`formAction`?(t!==`input`&&Fd(e,t,`name`,a.name,a,null),Fd(e,t,`formEncType`,a.formEncType,a,null),Fd(e,t,`formMethod`,a.formMethod,a,null),Fd(e,t,`formTarget`,a.formTarget,a,null)):(Fd(e,t,`encType`,a.encType,a,null),Fd(e,t,`method`,a.method,a,null),Fd(e,t,`target`,a.target,a,null))),r==null||typeof r==`symbol`||typeof r==`boolean`){e.removeAttribute(n);break}r=Xt(``+r),e.setAttribute(n,r);break;case`onClick`:r!=null&&(e.onclick=Zt);break;case`onScroll`:r!=null&&X(`scroll`,e);break;case`onScrollEnd`:r!=null&&X(`scrollend`,e);break;case`dangerouslySetInnerHTML`:if(r!=null){if(typeof r!=`object`||!(`__html`in r))throw Error(i(61));if(n=r.__html,n!=null){if(a.children!=null)throw Error(i(60));e.innerHTML=n}}break;case`multiple`:e.multiple=r&&typeof r!=`function`&&typeof r!=`symbol`;break;case`muted`:e.muted=r&&typeof r!=`function`&&typeof r!=`symbol`;break;case`suppressContentEditableWarning`:case`suppressHydrationWarning`:case`defaultValue`:case`defaultChecked`:case`innerHTML`:case`ref`:break;case`autoFocus`:break;case`xlinkHref`:if(r==null||typeof r==`function`||typeof r==`boolean`||typeof r==`symbol`){e.removeAttribute(`xlink:href`);break}n=Xt(``+r),e.setAttributeNS(`http://www.w3.org/1999/xlink`,`xlink:href`,n);break;case`contentEditable`:case`spellCheck`:case`draggable`:case`value`:case`autoReverse`:case`externalResourcesRequired`:case`focusable`:case`preserveAlpha`:r!=null&&typeof r!=`function`&&typeof r!=`symbol`?e.setAttribute(n,``+r):e.removeAttribute(n);break;case`inert`:case`allowFullScreen`:case`async`:case`autoPlay`:case`controls`:case`default`:case`defer`:case`disabled`:case`disablePictureInPicture`:case`disableRemotePlayback`:case`formNoValidate`:case`hidden`:case`loop`:case`noModule`:case`noValidate`:case`open`:case`playsInline`:case`readOnly`:case`required`:case`reversed`:case`scoped`:case`seamless`:case`itemScope`:r&&typeof r!=`function`&&typeof r!=`symbol`?e.setAttribute(n,``):e.removeAttribute(n);break;case`capture`:case`download`:!0===r?e.setAttribute(n,``):!1!==r&&r!=null&&typeof r!=`function`&&typeof r!=`symbol`?e.setAttribute(n,r):e.removeAttribute(n);break;case`cols`:case`rows`:case`size`:case`span`:r!=null&&typeof r!=`function`&&typeof r!=`symbol`&&!isNaN(r)&&1<=r?e.setAttribute(n,r):e.removeAttribute(n);break;case`rowSpan`:case`start`:r==null||typeof r==`function`||typeof r==`symbol`||isNaN(r)?e.removeAttribute(n):e.setAttribute(n,r);break;case`popover`:X(`beforetoggle`,e),X(`toggle`,e),Dt(e,`popover`,r);break;case`xlinkActuate`:Ot(e,`http://www.w3.org/1999/xlink`,`xlink:actuate`,r);break;case`xlinkArcrole`:Ot(e,`http://www.w3.org/1999/xlink`,`xlink:arcrole`,r);break;case`xlinkRole`:Ot(e,`http://www.w3.org/1999/xlink`,`xlink:role`,r);break;case`xlinkShow`:Ot(e,`http://www.w3.org/1999/xlink`,`xlink:show`,r);break;case`xlinkTitle`:Ot(e,`http://www.w3.org/1999/xlink`,`xlink:title`,r);break;case`xlinkType`:Ot(e,`http://www.w3.org/1999/xlink`,`xlink:type`,r);break;case`xmlBase`:Ot(e,`http://www.w3.org/XML/1998/namespace`,`xml:base`,r);break;case`xmlLang`:Ot(e,`http://www.w3.org/XML/1998/namespace`,`xml:lang`,r);break;case`xmlSpace`:Ot(e,`http://www.w3.org/XML/1998/namespace`,`xml:space`,r);break;case`is`:Dt(e,`is`,r);break;case`innerText`:case`textContent`:break;default:(!(2<n.length)||n[0]!==`o`&&n[0]!==`O`||n[1]!==`n`&&n[1]!==`N`)&&(n=Jt.get(n)||n,Dt(e,n,r))}}function Id(e,t,n,r,a,o){switch(n){case`style`:Kt(e,r,o);break;case`dangerouslySetInnerHTML`:if(r!=null){if(typeof r!=`object`||!(`__html`in r))throw Error(i(61));if(n=r.__html,n!=null){if(a.children!=null)throw Error(i(60));e.innerHTML=n}}break;case`children`:typeof r==`string`?Ut(e,r):(typeof r==`number`||typeof r==`bigint`)&&Ut(e,``+r);break;case`onScroll`:r!=null&&X(`scroll`,e);break;case`onScrollEnd`:r!=null&&X(`scrollend`,e);break;case`onClick`:r!=null&&(e.onclick=Zt);break;case`suppressContentEditableWarning`:case`suppressHydrationWarning`:case`innerHTML`:case`ref`:break;case`innerText`:case`textContent`:break;default:if(!bt.hasOwnProperty(n))a:{if(n[0]===`o`&&n[1]===`n`&&(a=n.endsWith(`Capture`),t=n.slice(2,a?n.length-7:void 0),o=e[ot]||null,o=o==null?null:o[n],typeof o==`function`&&e.removeEventListener(t,o,a),typeof r==`function`)){typeof o!=`function`&&o!==null&&(n in e?e[n]=null:e.hasAttribute(n)&&e.removeAttribute(n)),e.addEventListener(t,r,a);break a}n in e?e[n]=r:!0===r?e.setAttribute(n,``):Dt(e,n,r)}}}function Ld(e,t,n){switch(t){case`div`:case`span`:case`svg`:case`path`:case`a`:case`g`:case`p`:case`li`:break;case`img`:X(`error`,e),X(`load`,e);var r=!1,a=!1,o;for(o in n)if(n.hasOwnProperty(o)){var s=n[o];if(s!=null)switch(o){case`src`:r=!0;break;case`srcSet`:a=!0;break;case`children`:case`dangerouslySetInnerHTML`:throw Error(i(137,t));default:Fd(e,t,o,s,n,null)}}a&&Fd(e,t,`srcSet`,n.srcSet,n,null),r&&Fd(e,t,`src`,n.src,n,null);return;case`input`:X(`invalid`,e);var c=o=s=a=null,l=null,u=null;for(r in n)if(n.hasOwnProperty(r)){var d=n[r];if(d!=null)switch(r){case`name`:a=d;break;case`type`:s=d;break;case`checked`:l=d;break;case`defaultChecked`:u=d;break;case`value`:o=d;break;case`defaultValue`:c=d;break;case`children`:case`dangerouslySetInnerHTML`:if(d!=null)throw Error(i(137,t));break;default:Fd(e,t,r,d,n,null)}}Rt(e,o,c,l,u,s,a,!1);return;case`select`:for(a in X(`invalid`,e),r=s=o=null,n)if(n.hasOwnProperty(a)&&(c=n[a],c!=null))switch(a){case`value`:o=c;break;case`defaultValue`:s=c;break;case`multiple`:r=c;default:Fd(e,t,a,c,n,null)}t=o,n=s,e.multiple=!!r,t==null?n!=null&&Bt(e,!!r,n,!0):Bt(e,!!r,t,!1);return;case`textarea`:for(s in X(`invalid`,e),o=a=r=null,n)if(n.hasOwnProperty(s)&&(c=n[s],c!=null))switch(s){case`value`:r=c;break;case`defaultValue`:a=c;break;case`children`:o=c;break;case`dangerouslySetInnerHTML`:if(c!=null)throw Error(i(91));break;default:Fd(e,t,s,c,n,null)}Ht(e,r,a,o);return;case`option`:for(l in n)if(n.hasOwnProperty(l)&&(r=n[l],r!=null))switch(l){case`selected`:e.selected=r&&typeof r!=`function`&&typeof r!=`symbol`;break;default:Fd(e,t,l,r,n,null)}return;case`dialog`:X(`beforetoggle`,e),X(`toggle`,e),X(`cancel`,e),X(`close`,e);break;case`iframe`:case`object`:X(`load`,e);break;case`video`:case`audio`:for(r=0;r<yd.length;r++)X(yd[r],e);break;case`image`:X(`error`,e),X(`load`,e);break;case`details`:X(`toggle`,e);break;case`embed`:case`source`:case`link`:X(`error`,e),X(`load`,e);case`area`:case`base`:case`br`:case`col`:case`hr`:case`keygen`:case`meta`:case`param`:case`track`:case`wbr`:case`menuitem`:for(u in n)if(n.hasOwnProperty(u)&&(r=n[u],r!=null))switch(u){case`children`:case`dangerouslySetInnerHTML`:throw Error(i(137,t));default:Fd(e,t,u,r,n,null)}return;default:if(qt(t)){for(d in n)n.hasOwnProperty(d)&&(r=n[d],r!==void 0&&Id(e,t,d,r,n,void 0));return}}for(c in n)n.hasOwnProperty(c)&&(r=n[c],r!=null&&Fd(e,t,c,r,n,null))}function Rd(e,t,n,r){switch(t){case`div`:case`span`:case`svg`:case`path`:case`a`:case`g`:case`p`:case`li`:break;case`input`:var a=null,o=null,s=null,c=null,l=null,u=null,d=null;for(m in n){var f=n[m];if(n.hasOwnProperty(m)&&f!=null)switch(m){case`checked`:break;case`value`:break;case`defaultValue`:l=f;default:r.hasOwnProperty(m)||Fd(e,t,m,null,r,f)}}for(var p in r){var m=r[p];if(f=n[p],r.hasOwnProperty(p)&&(m!=null||f!=null))switch(p){case`type`:o=m;break;case`name`:a=m;break;case`checked`:u=m;break;case`defaultChecked`:d=m;break;case`value`:s=m;break;case`defaultValue`:c=m;break;case`children`:case`dangerouslySetInnerHTML`:if(m!=null)throw Error(i(137,t));break;default:m!==f&&Fd(e,t,p,m,r,f)}}Lt(e,s,c,l,u,d,o,a);return;case`select`:for(o in m=s=c=p=null,n)if(l=n[o],n.hasOwnProperty(o)&&l!=null)switch(o){case`value`:break;case`multiple`:m=l;default:r.hasOwnProperty(o)||Fd(e,t,o,null,r,l)}for(a in r)if(o=r[a],l=n[a],r.hasOwnProperty(a)&&(o!=null||l!=null))switch(a){case`value`:p=o;break;case`defaultValue`:c=o;break;case`multiple`:s=o;default:o!==l&&Fd(e,t,a,o,r,l)}t=c,n=s,r=m,p==null?!!r!=!!n&&(t==null?Bt(e,!!n,n?[]:``,!1):Bt(e,!!n,t,!0)):Bt(e,!!n,p,!1);return;case`textarea`:for(c in m=p=null,n)if(a=n[c],n.hasOwnProperty(c)&&a!=null&&!r.hasOwnProperty(c))switch(c){case`value`:break;case`children`:break;default:Fd(e,t,c,null,r,a)}for(s in r)if(a=r[s],o=n[s],r.hasOwnProperty(s)&&(a!=null||o!=null))switch(s){case`value`:p=a;break;case`defaultValue`:m=a;break;case`children`:break;case`dangerouslySetInnerHTML`:if(a!=null)throw Error(i(91));break;default:a!==o&&Fd(e,t,s,a,r,o)}Vt(e,p,m);return;case`option`:for(var h in n)if(p=n[h],n.hasOwnProperty(h)&&p!=null&&!r.hasOwnProperty(h))switch(h){case`selected`:e.selected=!1;break;default:Fd(e,t,h,null,r,p)}for(l in r)if(p=r[l],m=n[l],r.hasOwnProperty(l)&&p!==m&&(p!=null||m!=null))switch(l){case`selected`:e.selected=p&&typeof p!=`function`&&typeof p!=`symbol`;break;default:Fd(e,t,l,p,r,m)}return;case`img`:case`link`:case`area`:case`base`:case`br`:case`col`:case`embed`:case`hr`:case`keygen`:case`meta`:case`param`:case`source`:case`track`:case`wbr`:case`menuitem`:for(var g in n)p=n[g],n.hasOwnProperty(g)&&p!=null&&!r.hasOwnProperty(g)&&Fd(e,t,g,null,r,p);for(u in r)if(p=r[u],m=n[u],r.hasOwnProperty(u)&&p!==m&&(p!=null||m!=null))switch(u){case`children`:case`dangerouslySetInnerHTML`:if(p!=null)throw Error(i(137,t));break;default:Fd(e,t,u,p,r,m)}return;default:if(qt(t)){for(var _ in n)p=n[_],n.hasOwnProperty(_)&&p!==void 0&&!r.hasOwnProperty(_)&&Id(e,t,_,void 0,r,p);for(d in r)p=r[d],m=n[d],!r.hasOwnProperty(d)||p===m||p===void 0&&m===void 0||Id(e,t,d,p,r,m);return}}for(var v in n)p=n[v],n.hasOwnProperty(v)&&p!=null&&!r.hasOwnProperty(v)&&Fd(e,t,v,null,r,p);for(f in r)p=r[f],m=n[f],!r.hasOwnProperty(f)||p===m||p==null&&m==null||Fd(e,t,f,p,r,m)}function zd(e){switch(e){case`css`:case`script`:case`font`:case`img`:case`image`:case`input`:case`link`:return!0;default:return!1}}function Bd(){if(typeof performance.getEntriesByType==`function`){for(var e=0,t=0,n=performance.getEntriesByType(`resource`),r=0;r<n.length;r++){var i=n[r],a=i.transferSize,o=i.initiatorType,s=i.duration;if(a&&s&&zd(o)){for(o=0,s=i.responseEnd,r+=1;r<n.length;r++){var c=n[r],l=c.startTime;if(l>s)break;var u=c.transferSize,d=c.initiatorType;u&&zd(d)&&(c=c.responseEnd,o+=u*(c<s?1:(s-l)/(c-l)))}if(--r,t+=8*(a+o)/(i.duration/1e3),e++,10<e)break}}if(0<e)return t/e/1e6}return navigator.connection&&(e=navigator.connection.downlink,typeof e==`number`)?e:5}var Vd=null,Hd=null;function Ud(e){return e.nodeType===9?e:e.ownerDocument}function Wd(e){switch(e){case`http://www.w3.org/2000/svg`:return 1;case`http://www.w3.org/1998/Math/MathML`:return 2;default:return 0}}function Gd(e,t){if(e===0)switch(t){case`svg`:return 1;case`math`:return 2;default:return 0}return e===1&&t===`foreignObject`?0:e}function Kd(e,t){return e===`textarea`||e===`noscript`||typeof t.children==`string`||typeof t.children==`number`||typeof t.children==`bigint`||typeof t.dangerouslySetInnerHTML==`object`&&t.dangerouslySetInnerHTML!==null&&t.dangerouslySetInnerHTML.__html!=null}var qd=null;function Jd(){var e=window.event;return e&&e.type===`popstate`?e!==qd&&(qd=e,!0):(qd=null,!1)}var Yd=typeof setTimeout==`function`?setTimeout:void 0,Xd=typeof clearTimeout==`function`?clearTimeout:void 0,Zd=typeof Promise==`function`?Promise:void 0,Qd=typeof queueMicrotask==`function`?queueMicrotask:Zd===void 0?Yd:function(e){return Zd.resolve(null).then(e).catch($d)};function $d(e){setTimeout(function(){throw e})}function ef(e){return e===`head`}function tf(e,t){var n=t,r=0;do{var i=n.nextSibling;if(e.removeChild(n),i&&i.nodeType===8){if(n=i.data,n===`/$`||n===`/&`){if(r===0){e.removeChild(i),Fp(t);return}r--}else if(n===`$`||n===`$?`||n===`$~`||n===`$!`||n===`&`)r++;else if(n===`html`)gf(e.ownerDocument.documentElement);else if(n===`head`){n=e.ownerDocument.head,gf(n);for(var a=n.firstChild;a;){var o=a.nextSibling,s=a.nodeName;a[ft]||s===`SCRIPT`||s===`STYLE`||s===`LINK`&&a.rel.toLowerCase()===`stylesheet`||n.removeChild(a),a=o}}else n===`body`&&gf(e.ownerDocument.body)}n=i}while(n);Fp(t)}function nf(e,t){var n=e;e=0;do{var r=n.nextSibling;if(n.nodeType===1?t?(n._stashedDisplay=n.style.display,n.style.display=`none`):(n.style.display=n._stashedDisplay||``,n.getAttribute(`style`)===``&&n.removeAttribute(`style`)):n.nodeType===3&&(t?(n._stashedText=n.nodeValue,n.nodeValue=``):n.nodeValue=n._stashedText||``),r&&r.nodeType===8){if(n=r.data,n===`/$`){if(e===0)break;e--}else n!==`$`&&n!==`$?`&&n!==`$~`&&n!==`$!`||e++}n=r}while(n)}function rf(e){var t=e.firstChild;for(t&&t.nodeType===10&&(t=t.nextSibling);t;){var n=t;switch(t=t.nextSibling,n.nodeName){case`HTML`:case`HEAD`:case`BODY`:rf(n),pt(n);continue;case`SCRIPT`:case`STYLE`:continue;case`LINK`:if(n.rel.toLowerCase()===`stylesheet`)continue}e.removeChild(n)}}function af(e,t,n,r){for(;e.nodeType===1;){var i=n;if(e.nodeName.toLowerCase()!==t.toLowerCase()){if(!r&&(e.nodeName!==`INPUT`||e.type!==`hidden`))break}else if(!r){if(t===`input`&&e.type===`hidden`){var a=i.name==null?null:``+i.name;if(i.type===`hidden`&&e.getAttribute(`name`)===a)return e}else return e}else if(!e[ft])switch(t){case`meta`:if(!e.hasAttribute(`itemprop`))break;return e;case`link`:if(a=e.getAttribute(`rel`),a===`stylesheet`&&e.hasAttribute(`data-precedence`)||a!==i.rel||e.getAttribute(`href`)!==(i.href==null||i.href===``?null:i.href)||e.getAttribute(`crossorigin`)!==(i.crossOrigin==null?null:i.crossOrigin)||e.getAttribute(`title`)!==(i.title==null?null:i.title))break;return e;case`style`:if(e.hasAttribute(`data-precedence`))break;return e;case`script`:if(a=e.getAttribute(`src`),(a!==(i.src==null?null:i.src)||e.getAttribute(`type`)!==(i.type==null?null:i.type)||e.getAttribute(`crossorigin`)!==(i.crossOrigin==null?null:i.crossOrigin))&&a&&e.hasAttribute(`async`)&&!e.hasAttribute(`itemprop`))break;return e;default:return e}if(e=df(e.nextSibling),e===null)break}return null}function of(e,t,n){if(t===``)return null;for(;e.nodeType!==3;)if((e.nodeType!==1||e.nodeName!==`INPUT`||e.type!==`hidden`)&&!n||(e=df(e.nextSibling),e===null))return null;return e}function sf(e,t){for(;e.nodeType!==8;)if((e.nodeType!==1||e.nodeName!==`INPUT`||e.type!==`hidden`)&&!t||(e=df(e.nextSibling),e===null))return null;return e}function cf(e){return e.data===`$?`||e.data===`$~`}function lf(e){return e.data===`$!`||e.data===`$?`&&e.ownerDocument.readyState!==`loading`}function uf(e,t){var n=e.ownerDocument;if(e.data===`$~`)e._reactRetry=t;else if(e.data!==`$?`||n.readyState!==`loading`)t();else{var r=function(){t(),n.removeEventListener(`DOMContentLoaded`,r)};n.addEventListener(`DOMContentLoaded`,r),e._reactRetry=r}}function df(e){for(;e!=null;e=e.nextSibling){var t=e.nodeType;if(t===1||t===3)break;if(t===8){if(t=e.data,t===`$`||t===`$!`||t===`$?`||t===`$~`||t===`&`||t===`F!`||t===`F`)break;if(t===`/$`||t===`/&`)return null}}return e}var ff=null;function pf(e){e=e.nextSibling;for(var t=0;e;){if(e.nodeType===8){var n=e.data;if(n===`/$`||n===`/&`){if(t===0)return df(e.nextSibling);t--}else n!==`$`&&n!==`$!`&&n!==`$?`&&n!==`$~`&&n!==`&`||t++}e=e.nextSibling}return null}function mf(e){e=e.previousSibling;for(var t=0;e;){if(e.nodeType===8){var n=e.data;if(n===`$`||n===`$!`||n===`$?`||n===`$~`||n===`&`){if(t===0)return e;t--}else n!==`/$`&&n!==`/&`||t++}e=e.previousSibling}return null}function hf(e,t,n){switch(t=Ud(n),e){case`html`:if(e=t.documentElement,!e)throw Error(i(452));return e;case`head`:if(e=t.head,!e)throw Error(i(453));return e;case`body`:if(e=t.body,!e)throw Error(i(454));return e;default:throw Error(i(451))}}function gf(e){for(var t=e.attributes;t.length;)e.removeAttributeNode(t[0]);pt(e)}var Z=new Map,_f=new Set;function vf(e){return typeof e.getRootNode==`function`?e.getRootNode():e.nodeType===9?e:e.ownerDocument}var yf=I.d;I.d={f:bf,r:xf,D:wf,C:Tf,L:Ef,m:Df,X:kf,S:Of,M:Af};function bf(){var e=yf.f(),t=Su();return e||t}function xf(e){var t=ht(e);t!==null&&t.tag===5&&t.type===`form`?Es(t):yf.r(e)}var Sf=typeof document>`u`?null:document;function Cf(e,t,n){var r=Sf;if(r&&typeof t==`string`&&t){var i=It(t);i=`link[rel="`+e+`"][href="`+i+`"]`,typeof n==`string`&&(i+=`[crossorigin="`+n+`"]`),_f.has(i)||(_f.add(i),e={rel:e,crossOrigin:n,href:t},r.querySelector(i)===null&&(t=r.createElement(`link`),Ld(t,`link`,e),vt(t),r.head.appendChild(t)))}}function wf(e){yf.D(e),Cf(`dns-prefetch`,e,null)}function Tf(e,t){yf.C(e,t),Cf(`preconnect`,e,t)}function Ef(e,t,n){yf.L(e,t,n);var r=Sf;if(r&&e&&t){var i=`link[rel="preload"][as="`+It(t)+`"]`;t===`image`&&n&&n.imageSrcSet?(i+=`[imagesrcset="`+It(n.imageSrcSet)+`"]`,typeof n.imageSizes==`string`&&(i+=`[imagesizes="`+It(n.imageSizes)+`"]`)):i+=`[href="`+It(e)+`"]`;var a=i;switch(t){case`style`:a=Mf(e);break;case`script`:a=If(e)}Z.has(a)||(e=h({rel:`preload`,href:t===`image`&&n&&n.imageSrcSet?void 0:e,as:t},n),Z.set(a,e),r.querySelector(i)!==null||t===`style`&&r.querySelector(Nf(a))||t===`script`&&r.querySelector(Lf(a))||(t=r.createElement(`link`),Ld(t,`link`,e),vt(t),r.head.appendChild(t)))}}function Df(e,t){yf.m(e,t);var n=Sf;if(n&&e){var r=t&&typeof t.as==`string`?t.as:`script`,i=`link[rel="modulepreload"][as="`+It(r)+`"][href="`+It(e)+`"]`,a=i;switch(r){case`audioworklet`:case`paintworklet`:case`serviceworker`:case`sharedworker`:case`worker`:case`script`:a=If(e)}if(!Z.has(a)&&(e=h({rel:`modulepreload`,href:e},t),Z.set(a,e),n.querySelector(i)===null)){switch(r){case`audioworklet`:case`paintworklet`:case`serviceworker`:case`sharedworker`:case`worker`:case`script`:if(n.querySelector(Lf(a)))return}r=n.createElement(`link`),Ld(r,`link`,e),vt(r),n.head.appendChild(r)}}}function Of(e,t,n){yf.S(e,t,n);var r=Sf;if(r&&e){var i=_t(r).hoistableStyles,a=Mf(e);t||=`default`;var o=i.get(a);if(!o){var s={loading:0,preload:null};if(o=r.querySelector(Nf(a)))s.loading=5;else{e=h({rel:`stylesheet`,href:e,"data-precedence":t},n),(n=Z.get(a))&&Bf(e,n);var c=o=r.createElement(`link`);vt(c),Ld(c,`link`,e),c._p=new Promise(function(e,t){c.onload=e,c.onerror=t}),c.addEventListener(`load`,function(){s.loading|=1}),c.addEventListener(`error`,function(){s.loading|=2}),s.loading|=4,zf(o,t,r)}o={type:`stylesheet`,instance:o,count:1,state:s},i.set(a,o)}}}function kf(e,t){yf.X(e,t);var n=Sf;if(n&&e){var r=_t(n).hoistableScripts,i=If(e),a=r.get(i);a||(a=n.querySelector(Lf(i)),a||(e=h({src:e,async:!0},t),(t=Z.get(i))&&Vf(e,t),a=n.createElement(`script`),vt(a),Ld(a,`link`,e),n.head.appendChild(a)),a={type:`script`,instance:a,count:1,state:null},r.set(i,a))}}function Af(e,t){yf.M(e,t);var n=Sf;if(n&&e){var r=_t(n).hoistableScripts,i=If(e),a=r.get(i);a||(a=n.querySelector(Lf(i)),a||(e=h({src:e,async:!0,type:`module`},t),(t=Z.get(i))&&Vf(e,t),a=n.createElement(`script`),vt(a),Ld(a,`link`,e),n.head.appendChild(a)),a={type:`script`,instance:a,count:1,state:null},r.set(i,a))}}function jf(e,t,n,r){var a=(a=ce.current)?vf(a):null;if(!a)throw Error(i(446));switch(e){case`meta`:case`title`:return null;case`style`:return typeof n.precedence==`string`&&typeof n.href==`string`?(t=Mf(n.href),n=_t(a).hoistableStyles,r=n.get(t),r||(r={type:`style`,instance:null,count:0,state:null},n.set(t,r)),r):{type:`void`,instance:null,count:0,state:null};case`link`:if(n.rel===`stylesheet`&&typeof n.href==`string`&&typeof n.precedence==`string`){e=Mf(n.href);var o=_t(a).hoistableStyles,s=o.get(e);if(s||(a=a.ownerDocument||a,s={type:`stylesheet`,instance:null,count:0,state:{loading:0,preload:null}},o.set(e,s),(o=a.querySelector(Nf(e)))&&!o._p&&(s.instance=o,s.state.loading=5),Z.has(e)||(n={rel:`preload`,as:`style`,href:n.href,crossOrigin:n.crossOrigin,integrity:n.integrity,media:n.media,hrefLang:n.hrefLang,referrerPolicy:n.referrerPolicy},Z.set(e,n),o||Ff(a,e,n,s.state))),t&&r===null)throw Error(i(528,``));return s}if(t&&r!==null)throw Error(i(529,``));return null;case`script`:return t=n.async,n=n.src,typeof n==`string`&&t&&typeof t!=`function`&&typeof t!=`symbol`?(t=If(n),n=_t(a).hoistableScripts,r=n.get(t),r||(r={type:`script`,instance:null,count:0,state:null},n.set(t,r)),r):{type:`void`,instance:null,count:0,state:null};default:throw Error(i(444,e))}}function Mf(e){return`href="`+It(e)+`"`}function Nf(e){return`link[rel="stylesheet"][`+e+`]`}function Pf(e){return h({},e,{"data-precedence":e.precedence,precedence:null})}function Ff(e,t,n,r){e.querySelector(`link[rel="preload"][as="style"][`+t+`]`)?r.loading=1:(t=e.createElement(`link`),r.preload=t,t.addEventListener(`load`,function(){return r.loading|=1}),t.addEventListener(`error`,function(){return r.loading|=2}),Ld(t,`link`,n),vt(t),e.head.appendChild(t))}function If(e){return`[src="`+It(e)+`"]`}function Lf(e){return`script[async]`+e}function Rf(e,t,n){if(t.count++,t.instance===null)switch(t.type){case`style`:var r=e.querySelector(`style[data-href~="`+It(n.href)+`"]`);if(r)return t.instance=r,vt(r),r;var a=h({},n,{"data-href":n.href,"data-precedence":n.precedence,href:null,precedence:null});return r=(e.ownerDocument||e).createElement(`style`),vt(r),Ld(r,`style`,a),zf(r,n.precedence,e),t.instance=r;case`stylesheet`:a=Mf(n.href);var o=e.querySelector(Nf(a));if(o)return t.state.loading|=4,t.instance=o,vt(o),o;r=Pf(n),(a=Z.get(a))&&Bf(r,a),o=(e.ownerDocument||e).createElement(`link`),vt(o);var s=o;return s._p=new Promise(function(e,t){s.onload=e,s.onerror=t}),Ld(o,`link`,r),t.state.loading|=4,zf(o,n.precedence,e),t.instance=o;case`script`:return o=If(n.src),(a=e.querySelector(Lf(o)))?(t.instance=a,vt(a),a):(r=n,(a=Z.get(o))&&(r=h({},n),Vf(r,a)),e=e.ownerDocument||e,a=e.createElement(`script`),vt(a),Ld(a,`link`,r),e.head.appendChild(a),t.instance=a);case`void`:return null;default:throw Error(i(443,t.type))}else t.type===`stylesheet`&&!(t.state.loading&4)&&(r=t.instance,t.state.loading|=4,zf(r,n.precedence,e));return t.instance}function zf(e,t,n){for(var r=n.querySelectorAll(`link[rel="stylesheet"][data-precedence],style[data-precedence]`),i=r.length?r[r.length-1]:null,a=i,o=0;o<r.length;o++){var s=r[o];if(s.dataset.precedence===t)a=s;else if(a!==i)break}a?a.parentNode.insertBefore(e,a.nextSibling):(t=n.nodeType===9?n.head:n,t.insertBefore(e,t.firstChild))}function Bf(e,t){e.crossOrigin??=t.crossOrigin,e.referrerPolicy??=t.referrerPolicy,e.title??=t.title}function Vf(e,t){e.crossOrigin??=t.crossOrigin,e.referrerPolicy??=t.referrerPolicy,e.integrity??=t.integrity}var Hf=null;function Uf(e,t,n){if(Hf===null){var r=new Map,i=Hf=new Map;i.set(n,r)}else i=Hf,r=i.get(n),r||(r=new Map,i.set(n,r));if(r.has(e))return r;for(r.set(e,null),n=n.getElementsByTagName(e),i=0;i<n.length;i++){var a=n[i];if(!(a[ft]||a[at]||e===`link`&&a.getAttribute(`rel`)===`stylesheet`)&&a.namespaceURI!==`http://www.w3.org/2000/svg`){var o=a.getAttribute(t)||``;o=e+o;var s=r.get(o);s?s.push(a):r.set(o,[a])}}return r}function Wf(e,t,n){e=e.ownerDocument||e,e.head.insertBefore(n,t===`title`?e.querySelector(`head > title`):null)}function Gf(e,t,n){if(n===1||t.itemProp!=null)return!1;switch(e){case`meta`:case`title`:return!0;case`style`:if(typeof t.precedence!=`string`||typeof t.href!=`string`||t.href===``)break;return!0;case`link`:if(typeof t.rel!=`string`||typeof t.href!=`string`||t.href===``||t.onLoad||t.onError)break;switch(t.rel){case`stylesheet`:return e=t.disabled,typeof t.precedence==`string`&&e==null;default:return!0}case`script`:if(t.async&&typeof t.async!=`function`&&typeof t.async!=`symbol`&&!t.onLoad&&!t.onError&&t.src&&typeof t.src==`string`)return!0}return!1}function Kf(e){return!(e.type===`stylesheet`&&!(e.state.loading&3))}function qf(e,t,n,r){if(n.type===`stylesheet`&&(typeof r.media!=`string`||!1!==matchMedia(r.media).matches)&&!(n.state.loading&4)){if(n.instance===null){var i=Mf(r.href),a=t.querySelector(Nf(i));if(a){t=a._p,typeof t==`object`&&t&&typeof t.then==`function`&&(e.count++,e=Xf.bind(e),t.then(e,e)),n.state.loading|=4,n.instance=a,vt(a);return}a=t.ownerDocument||t,r=Pf(r),(i=Z.get(i))&&Bf(r,i),a=a.createElement(`link`),vt(a);var o=a;o._p=new Promise(function(e,t){o.onload=e,o.onerror=t}),Ld(a,`link`,r),n.instance=a}e.stylesheets===null&&(e.stylesheets=new Map),e.stylesheets.set(n,t),(t=n.state.preload)&&!(n.state.loading&3)&&(e.count++,n=Xf.bind(e),t.addEventListener(`load`,n),t.addEventListener(`error`,n))}}var Jf=0;function Yf(e,t){return e.stylesheets&&e.count===0&&Qf(e,e.stylesheets),0<e.count||0<e.imgCount?function(n){var r=setTimeout(function(){if(e.stylesheets&&Qf(e,e.stylesheets),e.unsuspend){var t=e.unsuspend;e.unsuspend=null,t()}},6e4+t);0<e.imgBytes&&Jf===0&&(Jf=62500*Bd());var i=setTimeout(function(){if(e.waitingForImages=!1,e.count===0&&(e.stylesheets&&Qf(e,e.stylesheets),e.unsuspend)){var t=e.unsuspend;e.unsuspend=null,t()}},(e.imgBytes>Jf?50:800)+t);return e.unsuspend=n,function(){e.unsuspend=null,clearTimeout(r),clearTimeout(i)}}:null}function Xf(){if(this.count--,this.count===0&&(this.imgCount===0||!this.waitingForImages)){if(this.stylesheets)Qf(this,this.stylesheets);else if(this.unsuspend){var e=this.unsuspend;this.unsuspend=null,e()}}}var Zf=null;function Qf(e,t){e.stylesheets=null,e.unsuspend!==null&&(e.count++,Zf=new Map,t.forEach($f,e),Zf=null,Xf.call(e))}function $f(e,t){if(!(t.state.loading&4)){var n=Zf.get(e);if(n)var r=n.get(null);else{n=new Map,Zf.set(e,n);for(var i=e.querySelectorAll(`link[data-precedence],style[data-precedence]`),a=0;a<i.length;a++){var o=i[a];(o.nodeName===`LINK`||o.getAttribute(`media`)!==`not all`)&&(n.set(o.dataset.precedence,o),r=o)}r&&n.set(null,r)}i=t.instance,o=i.getAttribute(`data-precedence`),a=n.get(o)||r,a===r&&n.set(null,i),n.set(o,i),this.count++,r=Xf.bind(this),i.addEventListener(`load`,r),i.addEventListener(`error`,r),a?a.parentNode.insertBefore(i,a.nextSibling):(e=e.nodeType===9?e.head:e,e.insertBefore(i,e.firstChild)),t.state.loading|=4}}var ep={$$typeof:C,Provider:null,Consumer:null,_currentValue:te,_currentValue2:te,_threadCount:0};function tp(e,t,n,r,i,a,o,s,c){this.tag=1,this.containerInfo=e,this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.next=this.pendingContext=this.context=this.cancelPendingCommit=null,this.callbackPriority=0,this.expirationTimes=Ye(-1),this.entangledLanes=this.shellSuspendCounter=this.errorRecoveryDisabledLanes=this.expiredLanes=this.warmLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=Ye(0),this.hiddenUpdates=Ye(null),this.identifierPrefix=r,this.onUncaughtError=i,this.onCaughtError=a,this.onRecoverableError=o,this.pooledCache=null,this.pooledCacheLanes=0,this.formState=c,this.incompleteTransitions=new Map}function np(e,t,n,r,i,a,o,s,c,l,u,d){return e=new tp(e,t,n,o,c,l,u,d,s),t=1,!0===a&&(t|=24),a=oi(3,null,null,t),e.current=a,a.stateNode=e,t=oa(),t.refCount++,e.pooledCache=t,t.refCount++,a.memoizedState={element:r,isDehydrated:n,cache:t},za(a),e}function rp(e){return e?(e=ii,e):ii}function ip(e,t,n,r,i,a){i=rp(i),r.context===null?r.context=i:r.pendingContext=i,r=Va(t),r.payload={element:n},a=a===void 0?null:a,a!==null&&(r.callback=a),n=Ha(e,r,t),n!==null&&(_u(n,e,t),Ua(n,e,t))}function ap(e,t){if(e=e.memoizedState,e!==null&&e.dehydrated!==null){var n=e.retryLane;e.retryLane=n!==0&&n<t?n:t}}function op(e,t){ap(e,t),(e=e.alternate)&&ap(e,t)}function sp(e){if(e.tag===13||e.tag===31){var t=ti(e,67108864);t!==null&&_u(t,e,67108864),op(e,67108864)}}function cp(e){if(e.tag===13||e.tag===31){var t=hu();t=tt(t);var n=ti(e,t);n!==null&&_u(n,e,t),op(e,t)}}var lp=!0;function up(e,t,n,r){var i=F.T;F.T=null;var a=I.p;try{I.p=2,fp(e,t,n,r)}finally{I.p=a,F.T=i}}function dp(e,t,n,r){var i=F.T;F.T=null;var a=I.p;try{I.p=8,fp(e,t,n,r)}finally{I.p=a,F.T=i}}function fp(e,t,n,r){if(lp){var i=pp(r);if(i===null)Ed(e,t,r,mp,n),Tp(e,r);else if(Dp(i,e,t,n,r))r.stopPropagation();else if(Tp(e,r),t&4&&-1<wp.indexOf(e)){for(;i!==null;){var a=ht(i);if(a!==null)switch(a.tag){case 3:if(a=a.stateNode,a.current.memoizedState.isDehydrated){var o=We(a.pendingLanes);if(o!==0){var s=a;for(s.pendingLanes|=2,s.entangledLanes|=2;o;){var c=1<<31-Le(o);s.entanglements[1]|=c,o&=~c}ad(a),!(G&6)&&(ru=Ee()+500,od(0,!1))}}break;case 31:case 13:s=ti(a,2),s!==null&&_u(s,a,2),Su(),op(a,2)}if(a=pp(r),a===null&&Ed(e,t,r,mp,n),a===i)break;i=a}i!==null&&r.stopPropagation()}else Ed(e,t,r,null,n)}}function pp(e){return e=$t(e),hp(e)}var mp=null;function hp(e){if(mp=null,e=mt(e),e!==null){var t=o(e);if(t===null)e=null;else{var n=t.tag;if(n===13){if(e=s(t),e!==null)return e;e=null}else if(n===31){if(e=c(t),e!==null)return e;e=null}else if(n===3){if(t.stateNode.current.memoizedState.isDehydrated)return t.tag===3?t.stateNode.containerInfo:null;e=null}else t!==e&&(e=null)}}return mp=e,null}function gp(e){switch(e){case`beforetoggle`:case`cancel`:case`click`:case`close`:case`contextmenu`:case`copy`:case`cut`:case`auxclick`:case`dblclick`:case`dragend`:case`dragstart`:case`drop`:case`focusin`:case`focusout`:case`input`:case`invalid`:case`keydown`:case`keypress`:case`keyup`:case`mousedown`:case`mouseup`:case`paste`:case`pause`:case`play`:case`pointercancel`:case`pointerdown`:case`pointerup`:case`ratechange`:case`reset`:case`resize`:case`seeked`:case`submit`:case`toggle`:case`touchcancel`:case`touchend`:case`touchstart`:case`volumechange`:case`change`:case`selectionchange`:case`textInput`:case`compositionstart`:case`compositionend`:case`compositionupdate`:case`beforeblur`:case`afterblur`:case`beforeinput`:case`blur`:case`fullscreenchange`:case`focus`:case`hashchange`:case`popstate`:case`select`:case`selectstart`:return 2;case`drag`:case`dragenter`:case`dragexit`:case`dragleave`:case`dragover`:case`mousemove`:case`mouseout`:case`mouseover`:case`pointermove`:case`pointerout`:case`pointerover`:case`scroll`:case`touchmove`:case`wheel`:case`mouseenter`:case`mouseleave`:case`pointerenter`:case`pointerleave`:return 8;case`message`:switch(De()){case Oe:return 2;case R:return 8;case ke:case Ae:return 32;case je:return 268435456;default:return 32}default:return 32}}var _p=!1,vp=null,yp=null,bp=null,xp=new Map,Sp=new Map,Cp=[],wp=`mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset`.split(` `);function Tp(e,t){switch(e){case`focusin`:case`focusout`:vp=null;break;case`dragenter`:case`dragleave`:yp=null;break;case`mouseover`:case`mouseout`:bp=null;break;case`pointerover`:case`pointerout`:xp.delete(t.pointerId);break;case`gotpointercapture`:case`lostpointercapture`:Sp.delete(t.pointerId)}}function Ep(e,t,n,r,i,a){return e===null||e.nativeEvent!==a?(e={blockedOn:t,domEventName:n,eventSystemFlags:r,nativeEvent:a,targetContainers:[i]},t!==null&&(t=ht(t),t!==null&&sp(t)),e):(e.eventSystemFlags|=r,t=e.targetContainers,i!==null&&t.indexOf(i)===-1&&t.push(i),e)}function Dp(e,t,n,r,i){switch(t){case`focusin`:return vp=Ep(vp,e,t,n,r,i),!0;case`dragenter`:return yp=Ep(yp,e,t,n,r,i),!0;case`mouseover`:return bp=Ep(bp,e,t,n,r,i),!0;case`pointerover`:var a=i.pointerId;return xp.set(a,Ep(xp.get(a)||null,e,t,n,r,i)),!0;case`gotpointercapture`:return a=i.pointerId,Sp.set(a,Ep(Sp.get(a)||null,e,t,n,r,i)),!0}return!1}function Op(e){var t=mt(e.target);if(t!==null){var n=o(t);if(n!==null){if(t=n.tag,t===13){if(t=s(n),t!==null){e.blockedOn=t,z(e.priority,function(){cp(n)});return}}else if(t===31){if(t=c(n),t!==null){e.blockedOn=t,z(e.priority,function(){cp(n)});return}}else if(t===3&&n.stateNode.current.memoizedState.isDehydrated){e.blockedOn=n.tag===3?n.stateNode.containerInfo:null;return}}}e.blockedOn=null}function kp(e){if(e.blockedOn!==null)return!1;for(var t=e.targetContainers;0<t.length;){var n=pp(e.nativeEvent);if(n===null){n=e.nativeEvent;var r=new n.constructor(n.type,n);Qt=r,n.target.dispatchEvent(r),Qt=null}else return t=ht(n),t!==null&&sp(t),e.blockedOn=n,!1;t.shift()}return!0}function Ap(e,t,n){kp(e)&&n.delete(t)}function jp(){_p=!1,vp!==null&&kp(vp)&&(vp=null),yp!==null&&kp(yp)&&(yp=null),bp!==null&&kp(bp)&&(bp=null),xp.forEach(Ap),Sp.forEach(Ap)}function Mp(e,n){e.blockedOn===n&&(e.blockedOn=null,_p||(_p=!0,t.unstable_scheduleCallback(t.unstable_NormalPriority,jp)))}var Np=null;function Pp(e){Np!==e&&(Np=e,t.unstable_scheduleCallback(t.unstable_NormalPriority,function(){Np===e&&(Np=null);for(var t=0;t<e.length;t+=3){var n=e[t],r=e[t+1],i=e[t+2];if(typeof r!=`function`){if(hp(r||n)===null)continue;break}var a=ht(n);a!==null&&(e.splice(t,3),t-=3,ws(a,{pending:!0,data:i,method:n.method,action:r},r,i))}}))}function Fp(e){function t(t){return Mp(t,e)}vp!==null&&Mp(vp,e),yp!==null&&Mp(yp,e),bp!==null&&Mp(bp,e),xp.forEach(t),Sp.forEach(t);for(var n=0;n<Cp.length;n++){var r=Cp[n];r.blockedOn===e&&(r.blockedOn=null)}for(;0<Cp.length&&(n=Cp[0],n.blockedOn===null);)Op(n),n.blockedOn===null&&Cp.shift();if(n=(e.ownerDocument||e).$$reactFormReplay,n!=null)for(r=0;r<n.length;r+=3){var i=n[r],a=n[r+1],o=i[ot]||null;if(typeof a==`function`)o||Pp(n);else if(o){var s=null;if(a&&a.hasAttribute(`formAction`)){if(i=a,o=a[ot]||null)s=o.formAction;else if(hp(i)!==null)continue}else s=o.action;typeof s==`function`?n[r+1]=s:(n.splice(r,3),r-=3),Pp(n)}}}function Ip(){function e(e){e.canIntercept&&e.info===`react-transition`&&e.intercept({handler:function(){return new Promise(function(e){return i=e})},focusReset:`manual`,scroll:`manual`})}function t(){i!==null&&(i(),i=null),r||setTimeout(n,20)}function n(){if(!r&&!navigation.transition){var e=navigation.currentEntry;e&&e.url!=null&&navigation.navigate(e.url,{state:e.getState(),info:`react-transition`,history:`replace`})}}if(typeof navigation==`object`){var r=!1,i=null;return navigation.addEventListener(`navigate`,e),navigation.addEventListener(`navigatesuccess`,t),navigation.addEventListener(`navigateerror`,t),setTimeout(n,100),function(){r=!0,navigation.removeEventListener(`navigate`,e),navigation.removeEventListener(`navigatesuccess`,t),navigation.removeEventListener(`navigateerror`,t),i!==null&&(i(),i=null)}}}function Lp(e){this._internalRoot=e}Rp.prototype.render=Lp.prototype.render=function(e){var t=this._internalRoot;if(t===null)throw Error(i(409));var n=t.current;ip(n,hu(),e,t,null,null)},Rp.prototype.unmount=Lp.prototype.unmount=function(){var e=this._internalRoot;if(e!==null){this._internalRoot=null;var t=e.containerInfo;ip(e.current,2,null,e,null,null),Su(),t[st]=null}};function Rp(e){this._internalRoot=e}Rp.prototype.unstable_scheduleHydration=function(e){if(e){var t=rt();e={blockedOn:null,target:e,priority:t};for(var n=0;n<Cp.length&&t!==0&&t<Cp[n].priority;n++);Cp.splice(n,0,e),n===0&&Op(e)}};var zp=n.version;if(zp!==`19.2.8`)throw Error(i(527,zp,`19.2.8`));I.findDOMNode=function(e){var t=e._reactInternals;if(t===void 0)throw typeof e.render==`function`?Error(i(188)):(e=Object.keys(e).join(`,`),Error(i(268,e)));return e=d(t),e=e===null?null:p(e),e=e===null?null:e.stateNode,e};var Bp={bundleType:0,version:`19.2.8`,rendererPackageName:`react-dom`,currentDispatcherRef:F,reconcilerVersion:`19.2.8`};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<`u`){var Vp=__REACT_DEVTOOLS_GLOBAL_HOOK__;if(!Vp.isDisabled&&Vp.supportsFiber)try{Pe=Vp.inject(Bp),Fe=Vp}catch{}}e.createRoot=function(e,t){if(!a(e))throw Error(i(299));var n=!1,r=``,o=qs,s=Js,c=Ys;return t!=null&&(!0===t.unstable_strictMode&&(n=!0),t.identifierPrefix!==void 0&&(r=t.identifierPrefix),t.onUncaughtError!==void 0&&(o=t.onUncaughtError),t.onCaughtError!==void 0&&(s=t.onCaughtError),t.onRecoverableError!==void 0&&(c=t.onRecoverableError)),t=np(e,1,!1,null,null,n,r,null,o,s,c,Ip),e[st]=t.current,wd(e),new Lp(t)}})),g=o(((e,t)=>{function n(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>`u`||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!=`function`))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(n)}catch(e){console.error(e)}}n(),t.exports=h()})),_=o((e=>{var t=Symbol.for(`react.transitional.element`),n=Symbol.for(`react.fragment`);function r(e,n,r){var i=null;if(r!==void 0&&(i=``+r),n.key!==void 0&&(i=``+n.key),`key`in n)for(var a in r={},n)a!==`key`&&(r[a]=n[a]);else r=n;return n=r.ref,{$$typeof:t,type:e,key:i,ref:n===void 0?null:n,props:r}}e.Fragment=n,e.jsx=r,e.jsxs=r})),v=o(((e,t)=>{t.exports=_()})),y=c(u(),1),b=(0,y.createContext)({});function x(e){let t=(0,y.useRef)(null);return t.current===null&&(t.current=e()),t.current}var S=typeof window<`u`?y.useLayoutEffect:y.useEffect,C=(0,y.createContext)(null);function w(e,t){e.indexOf(t)===-1&&e.push(t)}function T(e,t){let n=e.indexOf(t);n>-1&&e.splice(n,1)}var E=(e,t,n)=>n>t?t:n<e?e:n,D={},O=e=>/^-?(?:\d+(?:\.\d+)?|\.\d+)$/u.test(e),k=e=>typeof e==`object`&&!!e,A=e=>/^0[^.\s]+$/u.test(e);function j(e){let t;return()=>(t===void 0&&(t=e()),t)}var M=e=>e,N=(...e)=>e.reduce((e,t)=>n=>t(e(n))),ee=(e,t,n)=>{let r=t-e;return r?(n-e)/r:1},P=class{constructor(){this.subscriptions=[]}add(e){return w(this.subscriptions,e),()=>T(this.subscriptions,e)}notify(e,t,n){let r=this.subscriptions.length;if(r){if(r===1)this.subscriptions[0](e,t,n);else for(let i=0;i<r;i++){let r=this.subscriptions[i];r&&r(e,t,n)}}}getSize(){return this.subscriptions.length}clear(){this.subscriptions.length=0}},F=e=>e*1e3,I=e=>e/1e3,te=(e,t)=>t?1e3/t*e:0,ne=(e,t,n)=>{let r=t-e;return((n-e)%r+r)%r+e},re=(e,t,n)=>(((1-3*n+3*t)*e+(3*n-6*t))*e+3*t)*e,ie=1e-7,ae=12;function L(e,t,n,r,i){let a,o,s=0;do o=t+(n-t)/2,a=re(o,r,i)-e,a>0?n=o:t=o;while(Math.abs(a)>ie&&++s<ae);return o}function oe(e,t,n,r){if(e===t&&n===r)return M;let i=t=>L(t,0,1,e,n);return e=>e===0||e===1?e:re(i(e),t,r)}var se=e=>t=>t<=.5?e(2*t)/2:(2-e(2*(1-t)))/2,ce=e=>t=>1-e(1-t),le=oe(.33,1.53,.69,.99),ue=ce(le),de=se(ue),fe=e=>e>=1?1:(e*=2)<1?.5*ue(e):.5*(2-2**(-10*(e-1))),pe=e=>1-Math.sin(Math.acos(e)),me=ce(pe),he=se(pe),ge=oe(.42,0,1,1),_e=oe(0,0,.58,1),ve=oe(.42,0,.58,1),ye=e=>Array.isArray(e)&&typeof e[0]!=`number`;function be(e,t){return ye(e)?e[ne(0,e.length,t)]:e}var xe=e=>Array.isArray(e)&&typeof e[0]==`number`,Se={linear:M,easeIn:ge,easeInOut:ve,easeOut:_e,circIn:pe,circInOut:he,circOut:me,backIn:ue,backInOut:de,backOut:le,anticipate:fe},Ce=e=>typeof e==`string`,we=e=>{if(xe(e)){e.length;let[t,n,r,i]=e;return oe(t,n,r,i)}return Ce(e)?(Se[e],`${e}`,Se[e]):e},Te=[`setup`,`read`,`resolveKeyframes`,`preUpdate`,`update`,`preRender`,`render`,`postRender`];function Ee(e){let t=new Set,n=new Set,r=!1,i=!1,a=new WeakSet,o={delta:0,timestamp:0,isProcessing:!1};function s(t){a.has(t)&&(c.schedule(t),e()),t(o)}let c={schedule:(e,i=!1,o=!1)=>{let s=o&&r?t:n;return i&&a.add(e),s.add(e),e},cancel:e=>{n.delete(e),a.delete(e)},process:e=>{if(o=e,r){i=!0;return}r=!0;let a=t;t=n,n=a,t.forEach(s),t.clear(),r=!1,i&&(i=!1,c.process(e))}};return c}var De=40;function Oe(e,t){let n=!1,r=!0,i={delta:0,timestamp:0,isProcessing:!1},a=()=>n=!0,o=Te.reduce((e,t)=>(e[t]=Ee(a),e),{}),{setup:s,read:c,resolveKeyframes:l,preUpdate:u,update:d,preRender:f,render:p,postRender:m}=o,h=()=>{let a=D.useManualTiming,o=a?i.timestamp:performance.now();n=!1,a||(i.delta=r?1e3/60:Math.max(Math.min(o-i.timestamp,De),1)),i.timestamp=o,i.isProcessing=!0,s.process(i),c.process(i),l.process(i),u.process(i),d.process(i),f.process(i),p.process(i),m.process(i),i.isProcessing=!1,n&&t&&(r=!1,e(h))},g=()=>{n=!0,r=!0,i.isProcessing||e(h)};return{schedule:Te.reduce((e,t)=>{let r=o[t];return e[t]=(e,t=!1,i=!1)=>(n||g(),r.schedule(e,t,i)),e},{}),cancel:e=>{for(let t=0;t<Te.length;t++)o[Te[t]].cancel(e)},state:i,steps:o}}var{schedule:R,cancel:ke,state:Ae,steps:je}=Oe(typeof requestAnimationFrame<`u`?requestAnimationFrame:M,!0),Me;function Ne(){Me=void 0}var Pe={now:()=>(Me===void 0&&Pe.set(Ae.isProcessing||D.useManualTiming?Ae.timestamp:performance.now()),Me),set:e=>{Me=e,queueMicrotask(Ne)}},Fe=e=>t=>typeof t==`string`&&t.startsWith(e),Ie=Fe(`--`),Le=Fe(`var(--`),Re=e=>Le(e)?ze.test(e.split(`/*`)[0].trim()):!1,ze=/var\(--(?:[\w-]+\s*|[\w-]+\s*,(?:\s*[^)(\s]|\s*\((?:[^)(]|\([^)(]*\))*\))+\s*)\)$/iu;function Be(e){return typeof e==`string`&&e.split(`/*`)[0].includes(`var(--`)}var Ve={test:e=>typeof e==`number`,parse:parseFloat,transform:e=>e},He={...Ve,transform:e=>E(0,1,e)},Ue={...Ve,default:1},We=e=>Math.round(e*1e5)/1e5,Ge=/-?(?:\d+(?:\.\d+)?|\.\d+)/gu;function Ke(e){return e==null}var qe=/^(?:#[\da-f]{3,8}|(?:rgb|hsl)a?\((?:-?[\d.]+%?[,\s]+){2}-?[\d.]+%?\s*(?:[,/]\s*)?(?:\b\d+(?:\.\d+)?|\.\d+)?%?\))$/iu,Je=(e,t)=>n=>!!(typeof n==`string`&&qe.test(n)&&n.startsWith(e)||t&&!Ke(n)&&Object.prototype.hasOwnProperty.call(n,t)),Ye=(e,t,n)=>r=>{if(typeof r!=`string`)return r;let[i,a,o,s]=r.match(Ge);return{[e]:parseFloat(i),[t]:parseFloat(a),[n]:parseFloat(o),alpha:s===void 0?1:parseFloat(s)}},Xe=e=>E(0,255,e),Ze={...Ve,transform:e=>Math.round(Xe(e))},Qe={test:Je(`rgb`,`red`),parse:Ye(`red`,`green`,`blue`),transform:({red:e,green:t,blue:n,alpha:r=1})=>`rgba(`+Ze.transform(e)+`, `+Ze.transform(t)+`, `+Ze.transform(n)+`, `+We(He.transform(r))+`)`};function $e(e){let t=``,n=``,r=``,i=``;return e.length>5?(t=e.substring(1,3),n=e.substring(3,5),r=e.substring(5,7),i=e.substring(7,9)):(t=e.substring(1,2),n=e.substring(2,3),r=e.substring(3,4),i=e.substring(4,5),t+=t,n+=n,r+=r,i+=i),{red:parseInt(t,16),green:parseInt(n,16),blue:parseInt(r,16),alpha:i?parseInt(i,16)/255:1}}var et={test:Je(`#`),parse:$e,transform:Qe.transform},tt=e=>({test:t=>typeof t==`string`&&t.endsWith(e)&&t.split(` `).length===1,parse:parseFloat,transform:t=>`${t}${e}`}),nt=tt(`deg`),rt=tt(`%`),z=tt(`px`),it=tt(`vh`),at=tt(`vw`),ot={...rt,parse:e=>rt.parse(e)/100,transform:e=>rt.transform(e*100)},st={test:Je(`hsl`,`hue`),parse:Ye(`hue`,`saturation`,`lightness`),transform:({hue:e,saturation:t,lightness:n,alpha:r=1})=>`hsla(`+Math.round(e)+`, `+rt.transform(We(t))+`, `+rt.transform(We(n))+`, `+We(He.transform(r))+`)`},ct={test:e=>Qe.test(e)||et.test(e)||st.test(e),parse:e=>Qe.test(e)?Qe.parse(e):st.test(e)?st.parse(e):et.parse(e),transform:e=>typeof e==`string`?e:e.hasOwnProperty(`red`)?Qe.transform(e):st.transform(e),getAnimatableNone:e=>{let t=ct.parse(e);return t.alpha=0,ct.transform(t)}},lt=/(?:#[\da-f]{3,8}|(?:rgb|hsl)a?\((?:-?[\d.]+%?[,\s]+){2}-?[\d.]+%?\s*(?:[,/]\s*)?(?:\b\d+(?:\.\d+)?|\.\d+)?%?\))/giu;function ut(e){return isNaN(e)&&typeof e==`string`&&(e.match(Ge)?.length||0)+(e.match(lt)?.length||0)>0}var dt=`number`,ft=`color`,pt=`var`,mt=`var(`,ht="${}",gt=/var\s*\(\s*--(?:[\w-]+\s*|[\w-]+\s*,(?:\s*[^)(\s]|\s*\((?:[^)(]|\([^)(]*\))*\))+\s*)\)|#[\da-f]{3,8}|(?:rgb|hsl)a?\((?:-?[\d.]+%?[,\s]+){2}-?[\d.]+%?\s*(?:[,/]\s*)?(?:\b\d+(?:\.\d+)?|\.\d+)?%?\)|-?(?:\d+(?:\.\d+)?|\.\d+)/giu;function _t(e){let t=e.toString(),n=[],r={color:[],number:[],var:[]},i=[],a=0;return{values:n,split:t.replace(gt,e=>(ct.test(e)?(r.color.push(a),i.push(ft),n.push(ct.parse(e))):e.startsWith(mt)?(r.var.push(a),i.push(pt),n.push(e)):(r.number.push(a),i.push(dt),n.push(parseFloat(e))),++a,ht)).split(ht),indexes:r,types:i}}function vt(e){return _t(e).values}function yt({split:e,types:t}){let n=e.length;return r=>{let i=``;for(let a=0;a<n;a++)if(i+=e[a],r[a]!==void 0){let e=t[a];i+=e===dt?We(r[a]):e===ft?ct.transform(r[a]):r[a]}return i}}function bt(e){return yt(_t(e))}var xt=e=>typeof e==`number`?0:ct.test(e)?ct.getAnimatableNone(e):e,St=(e,t)=>typeof e==`number`?t?.trim().endsWith(`/`)?e:0:xt(e);function Ct(e){let t=_t(e);return yt(t)(t.values.map((e,n)=>St(e,t.split[n])))}var wt={test:ut,parse:vt,createTransformer:bt,getAnimatableNone:Ct};function Tt(e,t,n){return n<0&&(n+=1),n>1&&--n,n<1/6?e+(t-e)*6*n:n<1/2?t:n<2/3?e+(t-e)*(2/3-n)*6:e}function Et({hue:e,saturation:t,lightness:n,alpha:r}){e/=360,t/=100,n/=100;let i=0,a=0,o=0;if(!t)i=a=o=n;else{let r=n<.5?n*(1+t):n+t-n*t,s=2*n-r;i=Tt(s,r,e+1/3),a=Tt(s,r,e),o=Tt(s,r,e-1/3)}return{red:Math.round(i*255),green:Math.round(a*255),blue:Math.round(o*255),alpha:r}}function Dt(e,t){return n=>n>0?t:e}var B=(e,t,n)=>e+(t-e)*n,Ot=(e,t,n)=>{let r=e*e,i=n*(t*t-r)+r;return i<0?0:Math.sqrt(i)},kt=[et,Qe,st],At=e=>kt.find(t=>t.test(e));function jt(e){let t=At(e);if(`${e}`,!t)return!1;let n=t.parse(e);return t===st&&(n=Et(n)),n}var Mt=(e,t)=>{let n=jt(e),r=jt(t);if(!n||!r)return Dt(e,t);let i={...n};return e=>(i.red=Ot(n.red,r.red,e),i.green=Ot(n.green,r.green,e),i.blue=Ot(n.blue,r.blue,e),i.alpha=B(n.alpha,r.alpha,e),Qe.transform(i))},Nt=new Set([`none`,`hidden`]);function Pt(e,t){return Nt.has(e)?n=>n<=0?e:t:n=>n>=1?t:e}function Ft(e,t){return n=>B(e,t,n)}function It(e){return typeof e==`number`?Ft:typeof e==`string`?Re(e)?Dt:ct.test(e)?Mt:Bt:Array.isArray(e)?Lt:typeof e==`object`?ct.test(e)?Mt:Rt:Dt}function Lt(e,t){let n=[...e],r=n.length,i=e.map((e,n)=>It(e)(e,t[n]));return e=>{for(let t=0;t<r;t++)n[t]=i[t](e);return n}}function Rt(e,t){let n={...e,...t},r={};for(let i in n)e[i]!==void 0&&t[i]!==void 0&&(r[i]=It(e[i])(e[i],t[i]));return e=>{for(let t in r)n[t]=r[t](e);return n}}function zt(e,t){let n=[],r={color:0,var:0,number:0};for(let i=0;i<t.values.length;i++){let a=t.types[i],o=e.indexes[a][r[a]],s=e.values[o]??0;n[i]=s,r[a]++}return n}var Bt=(e,t)=>{let n=wt.createTransformer(t),r=_t(e),i=_t(t);return r.indexes.var.length===i.indexes.var.length&&r.indexes.color.length===i.indexes.color.length&&r.indexes.number.length>=i.indexes.number.length?Nt.has(e)&&!i.values.length||Nt.has(t)&&!r.values.length?Pt(e,t):N(Lt(zt(r,i),i.values),n):(`${e}${t}`,Dt(e,t))};function Vt(e,t,n){return typeof e==`number`&&typeof t==`number`&&typeof n==`number`?B(e,t,n):It(e)(e,t)}var Ht=e=>{let t=({timestamp:t})=>e(t);return{start:(e=!0)=>R.update(t,e),stop:()=>ke(t),now:()=>Ae.isProcessing?Ae.timestamp:Pe.now()}},Ut=(e,t,n=10)=>{let r=``,i=Math.max(Math.round(t/n),2);for(let t=0;t<i;t++)r+=Math.round(e(t/(i-1))*1e4)/1e4+`, `;return`linear(${r.substring(0,r.length-2)})`},Wt=2e4;function Gt(e,t=50,n=Wt,r){let i=0,a=e.next(i);for(r?.push(a.value);!a.done&&i<n;)i+=t,a=e.next(i),r?.push(a.value);return i>=n?1/0:i}function Kt(e,t=100,n){let r=n({...e,keyframes:[0,t]}),i=Math.min(Gt(r),Wt);return{type:`keyframes`,ease:e=>r.next(i*e).value/t,duration:I(i)}}var qt={stiffness:100,damping:10,mass:1,velocity:0,duration:800,bounce:.3,visualDuration:.3,restSpeed:{granular:.01,default:2},restDelta:{granular:.005,default:.5},minDuration:.01,maxDuration:10,minDamping:.05,maxDamping:1};function Jt(e,t){return e*Math.sqrt(1-t*t)}var Yt=12;function Xt(e,t,n){let r=n;for(let n=1;n<Yt;n++)r-=e(r)/t(r);return r}var Zt=.001;function Qt({duration:e=qt.duration,bounce:t=qt.bounce,velocity:n=qt.velocity,mass:r=qt.mass}){let i,a;qt.maxDuration;let o=1-t;o=E(qt.minDamping,qt.maxDamping,o),e=E(qt.minDuration,qt.maxDuration,I(e)),o<1?(i=t=>{let r=t*o,i=r*e,a=r-n,s=Jt(t,o),c=Math.exp(-i);return Zt-a/s*c},a=t=>{let r=t*o*e,a=r*n+n,s=o*o*t*t*e,c=Math.exp(-r),l=Jt(t*t,o);return(-i(t)+Zt>0?-1:1)*((a-s)*c)/l}):(i=t=>-.001+Math.exp(-t*e)*((t-n)*e+1),a=t=>Math.exp(-t*e)*((n-t)*(e*e)));let s=5/e,c=Xt(i,a,s);if(e=F(e),isNaN(c))return{stiffness:qt.stiffness,damping:qt.damping,duration:e};{let t=c*c*r;return{stiffness:t,damping:o*2*Math.sqrt(r*t),duration:e}}}var $t=[`duration`,`bounce`],en=[`stiffness`,`damping`,`mass`];function tn(e,t){return t.some(t=>e[t]!==void 0)}function nn(e){let t={velocity:qt.velocity,stiffness:qt.stiffness,damping:qt.damping,mass:qt.mass,isResolvedFromDuration:!1,...e};if(!tn(e,en)&&tn(e,$t)){if(t.velocity=0,e.visualDuration){let n=e.visualDuration,r=2*Math.PI/(n*1.2),i=r*r,a=2*E(.05,1,1-(e.bounce||0))*Math.sqrt(i);t={...t,mass:qt.mass,stiffness:i,damping:a}}else{let n=Qt({...e,velocity:0});t={...t,...n,mass:qt.mass},t.isResolvedFromDuration=!0}}return t}function rn(e=qt.visualDuration,t=qt.bounce){let n=typeof e==`object`?e:{visualDuration:e,keyframes:[0,1],bounce:t},{restSpeed:r,restDelta:i}=n,a=n.keyframes[0],o=n.keyframes[n.keyframes.length-1],s={done:!1,value:a},{stiffness:c,damping:l,mass:u,duration:d,velocity:f,isResolvedFromDuration:p}=nn({...n,velocity:-I(n.velocity||0)}),m=f||0,h=l/(2*Math.sqrt(c*u)),g=o-a,_=I(Math.sqrt(c/u)),v=h*_,y=Math.abs(g)<5;r||=y?qt.restSpeed.granular:qt.restSpeed.default,i||=y?qt.restDelta.granular:qt.restDelta.default;let b,x;if(h<1){let e=Jt(_,h),t=(m+v*g)/e,n=v*t+g*e,r=v*g-t*e,i=-1,a=0,s=0,c=c=>{if(c!==i){i=c;let l=Math.exp(-v*c),u=Math.sin(e*c),d=Math.cos(e*c);a=o-l*(t*u+g*d),s=l*(n*u+r*d)}};b=e=>(c(e),a),x=e=>(c(e),s)}else if(h===1){b=e=>o-Math.exp(-_*e)*(g+(m+_*g)*e);let e=m+_*g;x=t=>Math.exp(-_*t)*(_*e*t-m)}else{let e=_*Math.sqrt(h*h-1);b=t=>{let n=Math.exp(-v*t),r=Math.min(e*t,300);return o-n*((m+v*g)*Math.sinh(r)+e*g*Math.cosh(r))/e};let t=(m+v*g)/e,n=v*t-g*e,r=v*g-t*e;x=t=>{let i=Math.exp(-v*t),a=Math.min(e*t,300);return i*(n*Math.sinh(a)+r*Math.cosh(a))}}let S={calculatedDuration:p&&d||null,velocity:e=>F(x(e)),next:e=>{let t=b(e);if(p)s.done=e>=d;else{let n=F(x(e));s.done=Math.abs(n)<=r&&Math.abs(o-t)<=i}return s.value=s.done?o:t,s},toString:()=>{let e=Math.min(Gt(S),Wt),t=Ut(t=>S.next(e*t).value,e,30);return e+`ms `+t},toTransition:()=>{}};return S}rn.applyToOptions=e=>{let t=Kt(e,100,rn);return e.ease=t.ease,e.duration=F(t.duration),e.type=`keyframes`,e};function an({keyframes:e,velocity:t=0,power:n=.8,timeConstant:r=325,bounceDamping:i=10,bounceStiffness:a=500,modifyTarget:o,min:s,max:c,restDelta:l=.5,restSpeed:u}){let d=e[0],f={done:!1,value:d},p=e=>e<s||e>c,m=e=>s===void 0?c:c===void 0||Math.abs(s-e)<Math.abs(c-e)?s:c,h=n*t,g=d+h,_=o===void 0?g:o(g);_!==g&&(h=_-d);let v=e=>-h*Math.exp(-e/r),y=e=>{let t=v(e);f.done=Math.abs(t)<=l,f.value=f.done?_:_+t},b,x,S=e=>{p(f.value)&&(b=e,x=rn({keyframes:[f.value,m(f.value)],velocity:-v(e)/r*1e3,damping:i,stiffness:a,restDelta:l,restSpeed:u}))};return S(0),{calculatedDuration:null,next:e=>{let t=!1;return!x&&b===void 0&&(t=!0,y(e),S(e)),b!==void 0&&e>=b?x.next(e-b):(!t&&y(e),f)}}}function on(e,t,n){let r=[],i=n||D.mix||Vt,a=e.length-1;for(let n=0;n<a;n++){let a=i(e[n],e[n+1]);t&&(a=N(Array.isArray(t)?t[n]||M:t,a)),r.push(a)}return r}function sn(e,t,{clamp:n=!0,ease:r,mixer:i}={}){let a=e.length;if(t.length,a===1)return()=>t[0];if(a===2&&t[0]===t[1])return()=>t[1];let o=e[0]===e[1];e[0]>e[a-1]&&(e=[...e].reverse(),t=[...t].reverse());let s=on(t,r,i),c=s.length,l=n=>{if(o&&n<e[0])return t[0];let r=0;if(c>1)for(;r<e.length-2&&!(n<e[r+1]);r++);let i=ee(e[r],e[r+1],n);return s[r](i)};return n?t=>l(E(e[0],e[a-1],t)):l}function cn(e,t){let n=e[e.length-1];for(let r=1;r<=t;r++){let i=ee(0,t,r);e.push(B(n,1,i))}}function ln(e){let t=[0];return cn(t,e.length-1),t}function un(e,t){return e.map(e=>e*t)}function dn(e,t){return e.map(()=>t||ve).splice(0,e.length-1)}function fn({duration:e=300,keyframes:t,times:n,ease:r=`easeInOut`}){let i=ye(r)?r.map(we):we(r),a={done:!1,value:t[0]},o=sn(un(n&&n.length===t.length?n:ln(t),e),t,{ease:Array.isArray(i)?i:dn(t,i)});return{calculatedDuration:e,next:t=>(a.value=o(t),a.done=t>=e,a)}}var pn=5;function mn(e,t,n){let r=Math.max(t-pn,0);return te(n-e(r),t-r)}var hn=e=>e!==null;function gn(e,{repeat:t,repeatType:n=`loop`},r,i=1){let a=e.filter(hn),o=i<0||t&&n!==`loop`&&t%2==1?0:a.length-1;return!o||r===void 0?a[o]:r}var _n={decay:an,inertia:an,tween:fn,keyframes:fn,spring:rn};function vn(e){typeof e.type==`string`&&(e.type=_n[e.type])}var yn=class{constructor(){this.updateFinished()}get finished(){return this._finished}updateFinished(){this._finished=new Promise(e=>{this.resolve=e})}notifyFinished(){this.resolve()}then(e,t){return this.finished.then(e,t)}},bn=e=>e/100,xn=class extends yn{constructor(e){super(),this.state=`idle`,this.startTime=null,this.isStopped=!1,this.currentTime=0,this.holdTime=null,this.playbackSpeed=1,this.delayState={done:!1,value:void 0},this.stop=()=>{let{motionValue:e}=this.options;e&&e.updatedAt!==Pe.now()&&this.tick(Pe.now()),this.isStopped=!0,this.state!==`idle`&&(this.teardown(),this.options.onStop?.())},this.options=e,this.initAnimation(),this.play(),e.autoplay===!1&&this.pause()}initAnimation(){let{options:e}=this;vn(e);let{type:t=fn,repeat:n=0,repeatDelay:r=0,repeatType:i,velocity:a=0}=e,{keyframes:o}=e,s=t||fn;s!==fn&&typeof o[0]!=`number`&&(this.mixKeyframes=N(bn,Vt(o[0],o[1])),o=[0,100]);let c=s({...e,keyframes:o});i===`mirror`&&(this.mirroredGenerator=s({...e,keyframes:[...o].reverse(),velocity:-a})),c.calculatedDuration===null&&(c.calculatedDuration=Gt(c));let{calculatedDuration:l}=c;this.calculatedDuration=l,this.resolvedDuration=l+r,this.totalDuration=this.resolvedDuration*(n+1)-r,this.generator=c}updateTime(e){let t=Math.round(e-this.startTime)*this.playbackSpeed;this.currentTime=this.holdTime===null?t:this.holdTime}tick(e,t=!1){let{generator:n,totalDuration:r,mixKeyframes:i,mirroredGenerator:a,resolvedDuration:o,calculatedDuration:s}=this;if(this.startTime===null)return n.next(0);let{delay:c=0,keyframes:l,repeat:u,repeatType:d,repeatDelay:f,type:p,onUpdate:m,finalKeyframe:h}=this.options;this.speed>0?this.startTime=Math.min(this.startTime,e):this.speed<0&&(this.startTime=Math.min(e-r/this.speed,this.startTime)),t?this.currentTime=e:this.updateTime(e);let g=this.currentTime-c*(this.playbackSpeed>=0?1:-1),_=this.playbackSpeed>=0?g<0:g>r;this.currentTime=Math.max(g,0),this.state===`finished`&&this.holdTime===null&&(this.currentTime=r);let v=this.currentTime,y=n;if(u){let e=Math.min(this.currentTime,r)/o,t=Math.floor(e),n=e%1;!n&&e>=1&&(n=1),n===1&&t--,t=Math.min(t,u+1),t%2&&(d===`reverse`?(n=1-n,f&&(n-=f/o)):d===`mirror`&&(y=a)),v=E(0,1,n)*o}let b;_?(this.delayState.value=l[0],b=this.delayState):b=y.next(v),i&&!_&&(b.value=i(b.value));let{done:x}=b;!_&&s!==null&&(x=this.playbackSpeed>=0?this.currentTime>=r:this.currentTime<=0);let S=this.holdTime===null&&(this.state===`finished`||this.state===`running`&&x);return S&&p!==an&&(b.value=gn(l,this.options,h,this.speed)),m&&m(b.value),S&&this.finish(),b}then(e,t){return this.finished.then(e,t)}get duration(){return I(this.calculatedDuration)}get iterationDuration(){let{delay:e=0}=this.options||{};return this.duration+I(e)}get time(){return I(this.currentTime)}set time(e){e=F(e),this.currentTime=e,this.startTime===null||this.holdTime!==null||this.playbackSpeed===0?this.holdTime=e:this.driver&&(this.startTime=this.driver.now()-e/this.playbackSpeed),this.driver?this.driver.start(!1):(this.startTime=0,this.state=`paused`,this.holdTime=e,this.tick(e))}getGeneratorVelocity(){let e=this.currentTime;if(e<=0)return this.options.velocity||0;if(this.generator.velocity)return this.generator.velocity(e);let t=this.generator.next(e).value;return mn(e=>this.generator.next(e).value,e,t)}get speed(){return this.playbackSpeed}set speed(e){let t=this.playbackSpeed!==e;t&&this.driver&&this.updateTime(Pe.now()),this.playbackSpeed=e,t&&this.driver&&(this.time=I(this.currentTime))}play(){if(this.isStopped)return;let{driver:e=Ht,startTime:t}=this.options;this.driver||=e(e=>this.tick(e)),this.options.onPlay?.();let n=this.driver.now();this.state===`finished`?(this.updateFinished(),this.startTime=n):this.holdTime===null?this.startTime||=t??n:this.startTime=n-this.holdTime,this.state===`finished`&&this.speed<0&&(this.startTime+=this.calculatedDuration),this.holdTime=null,this.state=`running`,this.driver.start()}pause(){this.state=`paused`,this.updateTime(Pe.now()),this.holdTime=this.currentTime}complete(){this.state!==`running`&&this.play(),this.state=`finished`,this.holdTime=null}finish(){this.notifyFinished(),this.teardown(),this.state=`finished`,this.options.onComplete?.()}cancel(){this.holdTime=null,this.startTime=0,this.tick(0),this.teardown(),this.options.onCancel?.()}teardown(){this.state=`idle`,this.stopDriver(),this.startTime=this.holdTime=null}stopDriver(){this.driver&&=(this.driver.stop(),void 0)}sample(e){return this.startTime=0,this.tick(e,!0)}attachTimeline(e){return this.options.allowFlatten&&(this.options.type=`keyframes`,this.options.ease=`linear`,this.initAnimation()),this.driver?.stop(),e.observe(this)}};function Sn(e){for(let t=1;t<e.length;t++)e[t]??(e[t]=e[t-1])}var Cn=e=>e*180/Math.PI,wn=e=>En(Cn(Math.atan2(e[1],e[0]))),Tn={x:4,y:5,translateX:4,translateY:5,scaleX:0,scaleY:3,scale:e=>(Math.abs(e[0])+Math.abs(e[3]))/2,rotate:wn,rotateZ:wn,skewX:e=>Cn(Math.atan(e[1])),skewY:e=>Cn(Math.atan(e[2])),skew:e=>(Math.abs(e[1])+Math.abs(e[2]))/2},En=e=>(e%=360,e<0&&(e+=360),e),Dn=wn,On=e=>Math.sqrt(e[0]*e[0]+e[1]*e[1]),kn=e=>Math.sqrt(e[4]*e[4]+e[5]*e[5]),An={x:12,y:13,z:14,translateX:12,translateY:13,translateZ:14,scaleX:On,scaleY:kn,scale:e=>(On(e)+kn(e))/2,rotateX:e=>En(Cn(Math.atan2(e[6],e[5]))),rotateY:e=>En(Cn(Math.atan2(-e[2],e[0]))),rotateZ:Dn,rotate:Dn,skewX:e=>Cn(Math.atan(e[4])),skewY:e=>Cn(Math.atan(e[1])),skew:e=>(Math.abs(e[1])+Math.abs(e[4]))/2};function jn(e){return+!!e.includes(`scale`)}function Mn(e,t){if(!e||e===`none`)return jn(t);let n=e.match(/^matrix3d\(([-\d.e\s,]+)\)$/u),r,i;if(n)r=An,i=n;else{let t=e.match(/^matrix\(([-\d.e\s,]+)\)$/u);r=Tn,i=t}if(!i)return jn(t);let a=r[t],o=i[1].split(`,`).map(Pn);return typeof a==`function`?a(o):o[a]}var Nn=(e,t)=>{let{transform:n=`none`}=getComputedStyle(e);return Mn(n,t)};function Pn(e){return parseFloat(e.trim())}var Fn=[`transformPerspective`,`x`,`y`,`z`,`translateX`,`translateY`,`translateZ`,`scale`,`scaleX`,`scaleY`,`rotate`,`rotateX`,`rotateY`,`rotateZ`,`skew`,`skewX`,`skewY`],In=new Set([...Fn,`pathRotation`]),Ln=e=>e===Ve||e===z,Rn=new Set([`x`,`y`,`z`]),zn=Fn.filter(e=>!Rn.has(e));function Bn(e){let t=[];return zn.forEach(n=>{let r=e.getValue(n);r!==void 0&&(t.push([n,r.get()]),r.set(+!!n.startsWith(`scale`)))}),t}var Vn={width:({x:e},{paddingLeft:t=`0`,paddingRight:n=`0`,boxSizing:r})=>{let i=e.max-e.min;return r===`border-box`?i:i-parseFloat(t)-parseFloat(n)},height:({y:e},{paddingTop:t=`0`,paddingBottom:n=`0`,boxSizing:r})=>{let i=e.max-e.min;return r===`border-box`?i:i-parseFloat(t)-parseFloat(n)},top:(e,{top:t})=>parseFloat(t),left:(e,{left:t})=>parseFloat(t),bottom:({y:e},{top:t})=>parseFloat(t)+(e.max-e.min),right:({x:e},{left:t})=>parseFloat(t)+(e.max-e.min),x:(e,{transform:t})=>Mn(t,`x`),y:(e,{transform:t})=>Mn(t,`y`)};Vn.translateX=Vn.x,Vn.translateY=Vn.y;var Hn=new Set,Un=!1,Wn=!1,Gn=!1;function Kn(){if(Wn){let e=Array.from(Hn).filter(e=>e.needsMeasurement),t=new Set(e.map(e=>e.element)),n=new Map;t.forEach(e=>{let t=Bn(e);t.length&&(n.set(e,t),e.render())}),e.forEach(e=>e.measureInitialState()),t.forEach(e=>{e.render();let t=n.get(e);t&&t.forEach(([t,n])=>{e.getValue(t)?.set(n)})}),e.forEach(e=>e.measureEndState()),e.forEach(e=>{e.suspendedScrollY!==void 0&&window.scrollTo(0,e.suspendedScrollY)})}Wn=!1,Un=!1,Hn.forEach(e=>e.complete(Gn)),Hn.clear()}function qn(){Hn.forEach(e=>{e.readKeyframes(),e.needsMeasurement&&(Wn=!0)})}function Jn(){Gn=!0,qn(),Kn(),Gn=!1}var Yn=class{constructor(e,t,n,r,i,a=!1){this.state=`pending`,this.isAsync=!1,this.needsMeasurement=!1,this.unresolvedKeyframes=[...e],this.onComplete=t,this.name=n,this.motionValue=r,this.element=i,this.isAsync=a}scheduleResolve(){this.state=`scheduled`,this.isAsync?(Hn.add(this),Un||(Un=!0,R.read(qn),R.resolveKeyframes(Kn))):(this.readKeyframes(),this.complete())}readKeyframes(){let{unresolvedKeyframes:e,name:t,element:n,motionValue:r}=this;if(e[0]===null){let i=r?.get(),a=e[e.length-1];if(i!==void 0)e[0]=i;else if(n&&t){let r=n.readValue(t,a);r!=null&&(e[0]=r)}e[0]===void 0&&(e[0]=a),r&&i===void 0&&r.set(e[0])}Sn(e)}setFinalKeyframe(){}measureInitialState(){}renderEndStyles(){}measureEndState(){}complete(e=!1){this.state=`complete`,this.onComplete(this.unresolvedKeyframes,this.finalKeyframe,e),Hn.delete(this)}cancel(){this.state===`scheduled`&&(Hn.delete(this),this.state=`pending`)}resume(){this.state===`pending`&&this.scheduleResolve()}},Xn=e=>e.startsWith(`--`);function Zn(e,t,n){Xn(t)?e.style.setProperty(t,n):e.style[t]=n}var Qn={};function $n(e,t){let n=j(e);return()=>Qn[t]??n()}var er=$n(()=>window.ScrollTimeline!==void 0,`scrollTimeline`),tr=$n(()=>{try{document.createElement(`div`).animate({opacity:0},{easing:`linear(0, 1)`})}catch{return!1}return!0},`linearEasing`),nr=([e,t,n,r])=>`cubic-bezier(${e}, ${t}, ${n}, ${r})`,rr={linear:`linear`,ease:`ease`,easeIn:`ease-in`,easeOut:`ease-out`,easeInOut:`ease-in-out`,circIn:nr([0,.65,.55,1]),circOut:nr([.55,0,1,.45]),backIn:nr([.31,.01,.66,-.59]),backOut:nr([.33,1.53,.69,.99])};function ir(e,t){if(e)return typeof e==`function`?tr()?Ut(e,t):`ease-out`:xe(e)?nr(e):Array.isArray(e)?e.map(e=>ir(e,t)||rr.easeOut):rr[e]}function ar(e,t,n,{delay:r=0,duration:i=300,repeat:a=0,repeatType:o=`loop`,ease:s=`easeOut`,times:c}={},l=void 0){let u={[t]:n};c&&(u.offset=c);let d=ir(s,i);Array.isArray(d)&&(u.easing=d);let f={delay:r,duration:i,easing:Array.isArray(d)?`linear`:d,fill:`both`,iterations:a+1,direction:o===`reverse`?`alternate`:`normal`};return l&&(f.pseudoElement=l),e.animate(u,f)}function or(e){return typeof e==`function`&&`applyToOptions`in e}function sr({type:e,...t}){return or(e)&&tr()?e.applyToOptions(t):(t.duration??=300,t.ease??=`easeOut`,t)}var cr=class extends yn{constructor(e){if(super(),this.finishedTime=null,this.isStopped=!1,this.manualStartTime=null,!e)return;let{element:t,name:n,keyframes:r,pseudoElement:i,allowFlatten:a=!1,finalKeyframe:o,onComplete:s}=e;this.isPseudoElement=!!i,this.allowFlatten=a,this.options=e,e.type;let c=sr(e);this.animation=ar(t,n,r,c,i),c.autoplay===!1&&this.animation.pause(),this.animation.onfinish=()=>{if(this.finishedTime=this.time,!i){let e=gn(r,this.options,o,this.speed);this.updateMotionValue&&this.updateMotionValue(e),Zn(t,n,e),this.animation.cancel()}s?.(),this.notifyFinished()}}play(){this.isStopped||(this.manualStartTime=null,this.animation.play(),this.state===`finished`&&this.updateFinished())}pause(){this.animation.pause()}complete(){this.animation.finish?.()}cancel(){try{this.animation.cancel()}catch{}}stop(){if(this.isStopped)return;this.isStopped=!0;let{state:e}=this;e!==`idle`&&e!==`finished`&&(this.updateMotionValue?this.updateMotionValue():this.commitStyles(),this.isPseudoElement||this.cancel())}commitStyles(){let e=this.options?.element;!this.isPseudoElement&&e?.isConnected&&this.animation.commitStyles?.()}get duration(){let e=this.animation.effect?.getComputedTiming?.().duration||0;return I(Number(e))}get iterationDuration(){let{delay:e=0}=this.options||{};return this.duration+I(e)}get time(){return I(Number(this.animation.currentTime)||0)}set time(e){let t=this.finishedTime!==null;this.manualStartTime=null,this.finishedTime=null,this.animation.currentTime=F(e),t&&this.animation.pause()}get speed(){return this.animation.playbackRate}set speed(e){e<0&&(this.finishedTime=null),this.animation.playbackRate=e}get state(){return this.finishedTime===null?this.animation.playState:`finished`}get startTime(){return this.manualStartTime??Number(this.animation.startTime)}set startTime(e){this.manualStartTime=this.animation.startTime=e}attachTimeline({timeline:e,rangeStart:t,rangeEnd:n,observe:r}){return this.allowFlatten&&this.animation.effect?.updateTiming({easing:`linear`}),this.animation.onfinish=null,e&&er()?(this.animation.timeline=e,t&&(this.animation.rangeStart=t),n&&(this.animation.rangeEnd=n),M):r(this)}},lr={anticipate:fe,backInOut:de,circInOut:he};function ur(e){return e in lr}function dr(e){typeof e.ease==`string`&&ur(e.ease)&&(e.ease=lr[e.ease])}var fr=10,pr=class extends cr{constructor(e){dr(e),vn(e),super(e),e.startTime!==void 0&&e.autoplay!==!1&&(this.startTime=e.startTime),this.options=e}updateMotionValue(e){let{motionValue:t,onUpdate:n,onComplete:r,element:i,...a}=this.options;if(!t)return;if(e!==void 0){t.set(e);return}let o=new xn({...a,autoplay:!1}),s=Math.max(fr,Pe.now()-this.startTime),c=E(0,fr,s-fr),l=o.sample(s).value,{name:u}=this.options;i&&u&&Zn(i,u,l),t.setWithVelocity(o.sample(Math.max(0,s-c)).value,l,c),o.stop()}},mr=(e,t)=>t!==`zIndex`&&!!(typeof e==`number`||Array.isArray(e)||typeof e==`string`&&(wt.test(e)||e===`0`)&&!e.startsWith(`url(`));function hr(e){let t=e[0];if(e.length===1)return!0;for(let n=0;n<e.length;n++)if(e[n]!==t)return!0}function gr(e,t,n,r){let i=e[0];if(i===null)return!1;if(t===`display`||t===`visibility`)return!0;let a=e[e.length-1],o=mr(i,t),s=mr(a,t);return`${t}${i}${a}${o?a:i}`,!o||!s?!1:hr(e)||(n===`spring`||or(n))&&r}function _r(e){e.duration=0,e.type=`keyframes`}var vr=new Set([`opacity`,`clipPath`,`filter`,`transform`,`backgroundColor`]),yr=/^(?:oklch|oklab|lab|lch|color|color-mix|light-dark)\(/;function br(e){for(let t=0;t<e.length;t++)if(typeof e[t]==`string`&&yr.test(e[t]))return!0;return!1}var xr=new Set([`color`,`backgroundColor`,`outlineColor`,`fill`,`stroke`,`borderColor`,`borderTopColor`,`borderRightColor`,`borderBottomColor`,`borderLeftColor`]),Sr=j(()=>Object.hasOwnProperty.call(Element.prototype,`animate`));function Cr(e){let{motionValue:t,name:n,repeatDelay:r,repeatType:i,damping:a,type:o,keyframes:s}=e,c=t?.owner?.current;if(!(c instanceof HTMLElement)&&!(c instanceof SVGElement))return!1;let{onUpdate:l,transformTemplate:u}=t.owner.getProps();return Sr()&&n&&(vr.has(n)||xr.has(n)&&br(s))&&(n!==`transform`||!u)&&!l&&!r&&i!==`mirror`&&a!==0&&o!==`inertia`}var wr=40,Tr=class extends yn{constructor({autoplay:e=!0,delay:t=0,type:n=`keyframes`,repeat:r=0,repeatDelay:i=0,repeatType:a=`loop`,keyframes:o,name:s,motionValue:c,element:l,...u}){super(),this.stop=()=>{this._animation&&(this._animation.stop(),this.stopTimeline?.()),this.keyframeResolver?.cancel()},this.createdAt=Pe.now();let d={autoplay:e,delay:t,type:n,repeat:r,repeatDelay:i,repeatType:a,name:s,motionValue:c,element:l,...u},f=l?.KeyframeResolver||Yn;this.keyframeResolver=new f(o,(e,t,n)=>this.onKeyframesResolved(e,t,d,!n),s,c,l),this.keyframeResolver?.scheduleResolve()}onKeyframesResolved(e,t,n,r){this.keyframeResolver=void 0;let{name:i,type:a,velocity:o,delay:s,isHandoff:c,onUpdate:l}=n;this.resolvedAt=Pe.now();let u=!0;gr(e,i,a,o)||(u=!1,(D.instantAnimations||!s)&&l?.(gn(e,n,t)),e[0]=e[e.length-1],_r(n),n.repeat=0);let d={startTime:r?this.resolvedAt&&this.resolvedAt-this.createdAt>wr?this.resolvedAt:this.createdAt:void 0,finalKeyframe:t,...n,keyframes:e},f=u&&!c&&Cr(d),p=d.motionValue?.owner?.current,m;if(f)try{m=new pr({...d,element:p})}catch{m=new xn(d)}else m=new xn(d);m.finished.then(()=>{this.notifyFinished()}).catch(M),this.pendingTimeline&&=(this.stopTimeline=m.attachTimeline(this.pendingTimeline),void 0),this._animation=m}get finished(){return this._animation?this.animation.finished:this._finished}then(e,t){return this.finished.finally(e).then(()=>{})}get animation(){return this._animation||(this.keyframeResolver?.resume(),Jn()),this._animation}get duration(){return this.animation.duration}get iterationDuration(){return this.animation.iterationDuration}get time(){return this.animation.time}set time(e){this.animation.time=e}get speed(){return this.animation.speed}get state(){return this.animation.state}set speed(e){this.animation.speed=e}get startTime(){return this.animation.startTime}attachTimeline(e){return this._animation?this.stopTimeline=this.animation.attachTimeline(e):this.pendingTimeline=e,()=>this.stop()}play(){this.animation.play()}pause(){this.animation.pause()}complete(){this.animation.complete()}cancel(){this._animation&&this.animation.cancel(),this.keyframeResolver?.cancel()}},Er=class{constructor(e){this.stop=()=>this.runAll(`stop`),this.animations=e.filter(Boolean)}get finished(){return Promise.all(this.animations.map(e=>e.finished))}getAll(e){return this.animations[0][e]}setAll(e,t){for(let n=0;n<this.animations.length;n++)this.animations[n][e]=t}attachTimeline(e){let t=this.animations.map(t=>t.attachTimeline(e));return()=>{t.forEach((e,t)=>{e&&e(),this.animations[t].stop()})}}get time(){return this.getAll(`time`)}set time(e){this.setAll(`time`,e)}get speed(){return this.getAll(`speed`)}set speed(e){this.setAll(`speed`,e)}get state(){return this.getAll(`state`)}get startTime(){return this.getAll(`startTime`)}get duration(){return Dr(this.animations,`duration`)}get iterationDuration(){return Dr(this.animations,`iterationDuration`)}runAll(e){this.animations.forEach(t=>t[e]())}play(){this.runAll(`play`)}pause(){this.runAll(`pause`)}cancel(){this.runAll(`cancel`)}complete(){this.runAll(`complete`)}};function Dr(e,t){let n=0;for(let r=0;r<e.length;r++){let i=e[r][t];i!==null&&i>n&&(n=i)}return n}var Or=class extends Er{then(e,t){return this.finished.finally(e).then(()=>{})}};function kr(e,t,n,r=0,i=1){let a=Array.from(e).sort((e,t)=>e.sortNodePosition(t)).indexOf(t),o=e.size,s=(o-1)*r;return typeof n==`function`?n(a,o):i===1?a*r:s-a*r}var Ar=30,jr=e=>!isNaN(parseFloat(e)),Mr={current:void 0},Nr=class{constructor(e,t={}){this.canTrackVelocity=null,this.events={},this.updateAndNotify=e=>{let t=Pe.now();if(this.updatedAt!==t&&this.setPrevFrameValue(),this.prev=this.current,this.setCurrent(e),this.current!==this.prev&&(this.events.change?.notify(this.current),this.dependents))for(let e of this.dependents)e.dirty()},this.hasAnimated=!1,this.setCurrent(e),this.owner=t.owner}setCurrent(e){this.current=e,this.updatedAt=Pe.now(),this.canTrackVelocity===null&&e!==void 0&&(this.canTrackVelocity=jr(this.current))}setPrevFrameValue(e=this.current){this.prevFrameValue=e,this.prevUpdatedAt=this.updatedAt}onChange(e){return this.on(`change`,e)}on(e,t){this.events[e]||(this.events[e]=new P);let n=this.events[e].add(t);return e===`change`?()=>{n(),R.read(()=>{this.events.change.getSize()||this.stop()})}:n}clearListeners(){for(let e in this.events)this.events[e].clear()}attach(e,t){this.passiveEffect=e,this.stopPassiveEffect=t}set(e){this.passiveEffect?this.passiveEffect(e,this.updateAndNotify):this.updateAndNotify(e)}setWithVelocity(e,t,n){this.set(t),this.prev=void 0,this.prevFrameValue=e,this.prevUpdatedAt=this.updatedAt-n}jump(e,t=!0){this.updateAndNotify(e),this.prev=e,this.prevUpdatedAt=this.prevFrameValue=void 0,t&&this.stop(),this.stopPassiveEffect&&this.stopPassiveEffect()}dirty(){this.events.change?.notify(this.current)}addDependent(e){this.dependents||=new Set,this.dependents.add(e)}removeDependent(e){this.dependents&&this.dependents.delete(e)}get(){return Mr.current&&Mr.current.push(this),this.current}getPrevious(){return this.prev}getVelocity(){let e=Pe.now();if(!this.canTrackVelocity||this.prevFrameValue===void 0||e-this.updatedAt>Ar)return 0;let t=Math.min(this.updatedAt-this.prevUpdatedAt,Ar);return te(parseFloat(this.current)-parseFloat(this.prevFrameValue),t)}start(e){return this.stop(),new Promise(t=>{this.hasAnimated=!0,this.animation=e(t),this.events.animationStart&&this.events.animationStart.notify()}).then(()=>{this.events.animationComplete&&this.events.animationComplete.notify(),this.clearAnimation()})}stop(){this.animation&&(this.animation.stop(),this.events.animationCancel&&this.events.animationCancel.notify()),this.clearAnimation()}isAnimating(){return!!this.animation}clearAnimation(){delete this.animation}destroy(){this.dependents?.clear(),this.events.destroy?.notify(),this.clearListeners(),this.stop(),this.stopPassiveEffect&&this.stopPassiveEffect()}};function Pr(e,t){return new Nr(e,t)}function Fr(e,t){if(e?.inherit&&t){let{inherit:n,...r}=e;return{...t,...r}}return e}function Ir(e,t){let n=e?.[t]??e?.default??e;return n===e?n:Fr(n,e)}var Lr={type:`spring`,stiffness:500,damping:25,restSpeed:10},Rr=e=>({type:`spring`,stiffness:550,damping:e===0?2*Math.sqrt(550):30,restSpeed:10}),zr={type:`keyframes`,duration:.8},Br={type:`keyframes`,ease:[.25,.1,.35,1],duration:.3},Vr=(e,{keyframes:t})=>t.length>2?zr:In.has(e)?e.startsWith(`scale`)?Rr(t[1]):Lr:Br,Hr=new Set([`when`,`delay`,`delayChildren`,`staggerChildren`,`staggerDirection`,`repeat`,`repeatType`,`repeatDelay`,`from`,`elapsed`]);function Ur(e){for(let t in e)if(!Hr.has(t))return!0;return!1}var Wr=(e,t,n,r={},i,a)=>o=>{let s=Ir(r,e)||{},c=s.delay||r.delay||0,{elapsed:l=0}=r;l-=F(c);let u={keyframes:Array.isArray(n)?n:[null,n],ease:`easeOut`,velocity:t.getVelocity(),...s,delay:-l,onUpdate:e=>{t.set(e),s.onUpdate&&s.onUpdate(e)},onComplete:()=>{o(),s.onComplete&&s.onComplete()},name:e,motionValue:t,element:a?void 0:i};Ur(s)||Object.assign(u,Vr(e,u)),u.duration&&=F(u.duration),u.repeatDelay&&=F(u.repeatDelay),u.from!==void 0&&(u.keyframes[0]=u.from);let d=!1;if((u.type===!1||u.duration===0&&!u.repeatDelay)&&(_r(u),u.delay===0&&(d=!0)),(D.instantAnimations||D.skipAnimations||i?.shouldSkipAnimations||s.skipAnimations)&&(d=!0,_r(u),u.delay=0),u.allowFlatten=!s.type&&!s.ease,d&&!a&&t.get()!==void 0){let e=gn(u.keyframes,s);if(e!==void 0){R.update(()=>{u.onUpdate(e),u.onComplete()});return}}return s.isSync?new xn(u):new Tr(u)},Gr=/^var\(--(?:([\w-]+)|([\w-]+), ?([a-zA-Z\d ()%#.,-]+))\)/u;function Kr(e){let t=Gr.exec(e);if(!t)return[,];let[,n,r,i]=t;return[`--${n??r}`,i]}function qr(e,t,n=1){`${e}`;let[r,i]=Kr(e);if(!r)return;let a=window.getComputedStyle(t).getPropertyValue(r);if(a){let e=a.trim();return O(e)?parseFloat(e):e}return Re(i)?qr(i,t,n+1):i}function Jr(e){let t=[{},{}];return e?.values.forEach((e,n)=>{t[0][n]=e.get(),t[1][n]=e.getVelocity()}),t}function Yr(e,t,n,r){if(typeof t==`function`){let[i,a]=Jr(r);t=t(n===void 0?e.custom:n,i,a)}if(typeof t==`string`&&(t=e.variants&&e.variants[t]),typeof t==`function`){let[i,a]=Jr(r);t=t(n===void 0?e.custom:n,i,a)}return t}function Xr(e,t,n){let r=e.getProps();return Yr(r,t,n===void 0?r.custom:n,e)}var Zr=new Set([`width`,`height`,`top`,`left`,`right`,`bottom`,...Fn]),Qr=e=>Array.isArray(e);function $r(e,t,n){e.hasValue(t)?e.getValue(t).set(n):e.addValue(t,Pr(n))}function ei(e){return Qr(e)?e[e.length-1]||0:e}function ti(e,t){let{transitionEnd:n={},transition:r={},...i}=Xr(e,t)||{};i={...i,...n};for(let t in i)$r(e,t,ei(i[t]))}var ni=e=>!!(e&&e.getVelocity);function ri(e){return!!(ni(e)&&e.add)}function ii(e,t){let n=e.getValue(`willChange`);if(ri(n))return n.add(t);if(!n&&D.WillChange){let n=new D.WillChange(`auto`);e.addValue(`willChange`,n),n.add(t)}}function ai(e){return e.replace(/([A-Z])/g,e=>`-${e.toLowerCase()}`)}var oi=`data-`+ai(`framerAppearId`);function si(e){return e.props[oi]}var ci=typeof window<`u`;function li({protectedKeys:e,needsAnimating:t},n){let r=e.hasOwnProperty(n)&&t[n]!==!0;return t[n]=!1,r}function ui(e,t,{delay:n=0,transitionOverride:r,type:i}={}){let{transition:a,transitionEnd:o,...s}=t,c=e.getDefaultTransition();a=a?Fr(a,c):c;let l=a?.reduceMotion,u=a?.skipAnimations;r&&(a=r);let d=[],f=i&&e.animationState&&e.animationState.getState()[i],p=a?.path;p&&p.animateVisualElement(e,s,a,n,d);for(let t in s){let r=e.getValue(t,e.latestValues[t]??null),i=s[t];if(i===void 0||f&&li(f,t))continue;let o={delay:n,...Ir(a||{},t)};u&&(o.skipAnimations=!0);let c=r.get();if(c!==void 0&&!r.isAnimating()&&!Array.isArray(i)&&i===c&&!o.velocity){R.update(()=>r.set(i));continue}let p=!1;if(ci&&window.MotionHandoffAnimation){let n=si(e);if(n){let e=window.MotionHandoffAnimation(n,t,R);e!==null&&(o.startTime=e,p=!0)}}ii(e,t);let m=l??e.shouldReduceMotion;r.start(Wr(t,r,i,m&&Zr.has(t)?{type:!1}:o,e,p));let h=r.animation;h&&d.push(h)}if(o){let t=()=>R.update(()=>{o&&ti(e,o)});d.length?Promise.all(d).then(t):t()}return d}function di(e,t,n={}){let r=Xr(e,t,n.type===`exit`?e.presenceContext?.custom:void 0),{transition:i=e.getDefaultTransition()||{}}=r||{};n.transitionOverride&&(i=n.transitionOverride);let a=r?()=>Promise.all(ui(e,r,n)):()=>Promise.resolve(),o=e.variantChildren&&e.variantChildren.size?(r=0)=>{let{delayChildren:a=0,staggerChildren:o,staggerDirection:s}=i;return fi(e,t,r,a,o,s,n)}:()=>Promise.resolve(),{when:s}=i;if(s){let[e,t]=s===`beforeChildren`?[a,o]:[o,a];return e().then(()=>t())}return Promise.all([a(),o(n.delay)])}function fi(e,t,n=0,r=0,i=0,a=1,o){let s=[];for(let c of e.variantChildren)c.notify(`AnimationStart`,t),s.push(di(c,t,{...o,delay:n+(typeof r==`function`?0:r)+kr(e.variantChildren,c,r,i,a)}).then(()=>c.notify(`AnimationComplete`,t)));return Promise.all(s)}function pi(e,t,n={}){e.notify(`AnimationStart`,t);let r;if(Array.isArray(t)){let i=t.map(t=>di(e,t,n));r=Promise.all(i)}else if(typeof t==`string`)r=di(e,t,n);else{let i=typeof t==`function`?Xr(e,t,n.custom):t;r=Promise.all(ui(e,i,n))}return r.then(()=>{e.notify(`AnimationComplete`,t)})}var mi={test:e=>e===`auto`,parse:e=>e},hi=e=>t=>t.test(e),gi=[Ve,z,rt,nt,at,it,mi],_i=e=>gi.find(hi(e));function vi(e){return typeof e==`number`?e===0:e===null||e===`none`||e===`0`||A(e)}var yi=new Set([`brightness`,`contrast`,`saturate`,`opacity`]);function bi(e){let[t,n]=e.slice(0,-1).split(`(`);if(t===`drop-shadow`)return e;let[r]=n.match(Ge)||[];if(!r)return e;let i=n.replace(r,``),a=+!!yi.has(t);return r!==n&&(a*=100),t+`(`+a+i+`)`}var xi=/\b([a-z-]*)\(.*?\)/gu,Si={...wt,getAnimatableNone:e=>{let t=e.match(xi);return t?t.map(bi).join(` `):e}},Ci={...wt,getAnimatableNone:e=>{let t=wt.parse(e);return wt.createTransformer(e)(t.map(e=>typeof e==`number`?0:typeof e==`object`?{...e,alpha:1}:e))}},wi={...Ve,transform:Math.round},Ti={borderWidth:z,borderTopWidth:z,borderRightWidth:z,borderBottomWidth:z,borderLeftWidth:z,borderRadius:z,borderTopLeftRadius:z,borderTopRightRadius:z,borderBottomRightRadius:z,borderBottomLeftRadius:z,width:z,maxWidth:z,height:z,maxHeight:z,top:z,right:z,bottom:z,left:z,inset:z,insetBlock:z,insetBlockStart:z,insetBlockEnd:z,insetInline:z,insetInlineStart:z,insetInlineEnd:z,padding:z,paddingTop:z,paddingRight:z,paddingBottom:z,paddingLeft:z,paddingBlock:z,paddingBlockStart:z,paddingBlockEnd:z,paddingInline:z,paddingInlineStart:z,paddingInlineEnd:z,margin:z,marginTop:z,marginRight:z,marginBottom:z,marginLeft:z,marginBlock:z,marginBlockStart:z,marginBlockEnd:z,marginInline:z,marginInlineStart:z,marginInlineEnd:z,fontSize:z,backgroundPositionX:z,backgroundPositionY:z,rotate:nt,pathRotation:nt,rotateX:nt,rotateY:nt,rotateZ:nt,scale:Ue,scaleX:Ue,scaleY:Ue,scaleZ:Ue,skew:nt,skewX:nt,skewY:nt,distance:z,translateX:z,translateY:z,translateZ:z,x:z,y:z,z,perspective:z,transformPerspective:z,opacity:He,originX:ot,originY:ot,originZ:z,zIndex:wi,fillOpacity:He,strokeOpacity:He,numOctaves:wi},Ei={...Ti,color:ct,backgroundColor:ct,outlineColor:ct,fill:ct,stroke:ct,borderColor:ct,borderTopColor:ct,borderRightColor:ct,borderBottomColor:ct,borderLeftColor:ct,filter:Si,WebkitFilter:Si,mask:Ci,WebkitMask:Ci},Di=e=>Ei[e],Oi=new Set([Si,Ci]);function ki(e,t){let n=Di(e);return Oi.has(n)||(n=wt),n.getAnimatableNone?n.getAnimatableNone(t):void 0}var Ai=new Set([`auto`,`none`,`0`]);function ji(e,t,n){let r=0,i;for(;r<e.length&&!i;){let t=e[r];typeof t==`string`&&!Ai.has(t)&&_t(t).values.length&&(i=e[r]),r++}if(i&&n)for(let r of t)e[r]=ki(n,i)}var Mi=class extends Yn{constructor(e,t,n,r,i){super(e,t,n,r,i,!0)}readKeyframes(){let{unresolvedKeyframes:e,element:t,name:n}=this;if(!t||!t.current)return;super.readKeyframes();for(let n=0;n<e.length;n++){let r=e[n];if(typeof r==`string`&&(r=r.trim(),Re(r))){let i=qr(r,t.current);i!==void 0&&(e[n]=i),n===e.length-1&&(this.finalKeyframe=r)}}if(this.resolveNoneKeyframes(),!Zr.has(n)||e.length!==2)return;let[r,i]=e,a=_i(r),o=_i(i);if(Be(r)!==Be(i)&&Vn[n]){this.needsMeasurement=!0;return}if(a!==o){if(Ln(a)&&Ln(o))for(let t=0;t<e.length;t++){let n=e[t];typeof n==`string`&&(e[t]=parseFloat(n))}else Vn[n]&&(this.needsMeasurement=!0)}}resolveNoneKeyframes(){let{unresolvedKeyframes:e,name:t}=this,n=[];for(let t=0;t<e.length;t++)(e[t]===null||vi(e[t]))&&n.push(t);n.length&&ji(e,n,t)}measureInitialState(){let{element:e,unresolvedKeyframes:t,name:n}=this;if(!e||!e.current)return;n===`height`&&(this.suspendedScrollY=window.pageYOffset),this.measuredOrigin=Vn[n](e.measureViewportBox(),window.getComputedStyle(e.current)),t[0]=this.measuredOrigin;let r=t[t.length-1];r!==void 0&&e.getValue(n,r).jump(r,!1)}measureEndState(){let{element:e,name:t,unresolvedKeyframes:n}=this;if(!e||!e.current)return;let r=e.getValue(t);r&&r.jump(this.measuredOrigin,!1);let i=n.length-1,a=n[i];n[i]=Vn[t](e.measureViewportBox(),window.getComputedStyle(e.current)),a!==null&&this.finalKeyframe===void 0&&(this.finalKeyframe=a),this.removedTransforms?.length&&this.removedTransforms.forEach(([t,n])=>{e.getValue(t).set(n)}),this.resolveNoneKeyframes()}},V=[`borderTopLeftRadius`,`borderTopRightRadius`,`borderBottomRightRadius`,`borderBottomLeftRadius`],Ni=[];function Pi(e){typeof e.test==`function`&&e.read,Fi(e),Ni.unshift(e)}function Fi(e){T(Ni,e)}function Ii(e){return Ni.find(t=>t.test(e))}function Li(e,t,n,r={}){let i=[];for(let a in n){let o=n[a],s=e.get(t,a);if(!s){let n=e.read(t,a,o)??Ri(o);`${a}`,s=Pr(n),e(t,{[a]:s})}s.start(Wr(a,s,o,Ir(r,a))),s.animation&&i.push(s.animation)}return i}function Ri(e){let t=Array.isArray(e)?e[0]:void 0;return t===null?void 0:t}function zi(e,t,n){if(e==null)return[];if(e instanceof EventTarget)return[e];if(typeof e==`string`){let r=document;t&&(r=t.current);let i=n?.[e]??r.querySelectorAll(e);return i?Array.from(i):[]}return Array.from(e).filter(e=>e!=null)}var Bi=(e,t)=>t&&typeof e==`number`?t.transform(e):e;function Vi(e){return k(e)&&`offsetHeight`in e&&!(`ownerSVGElement`in e)}var{schedule:Hi,cancel:Ui}=Oe(queueMicrotask,!1),Wi={x:!1,y:!1};function Gi(){return Wi.x||Wi.y}function Ki(e){return e===`x`||e===`y`?Wi[e]?null:(Wi[e]=!0,()=>{Wi[e]=!1}):Wi.x||Wi.y?null:(Wi.x=Wi.y=!0,()=>{Wi.x=Wi.y=!1})}function qi(e,t){let n=zi(e),r=new AbortController;return[n,{passive:!0,...t,signal:r.signal},()=>r.abort()]}function Ji(e){return!(e.pointerType===`touch`||Gi())}function Yi(e,t,n={}){let[r,i,a]=qi(e,n);return r.forEach(e=>{let n=!1,r=!1,a,o=()=>{e.removeEventListener(`pointerleave`,u)},s=e=>{a&&=(a(e),void 0),o()},c=e=>{n=!1,window.removeEventListener(`pointerup`,c),window.removeEventListener(`pointercancel`,c),r&&(r=!1,s(e))},l=()=>{n=!0,window.addEventListener(`pointerup`,c,i),window.addEventListener(`pointercancel`,c,i)},u=e=>{if(e.pointerType!==`touch`){if(n){r=!0;return}s(e)}};e.addEventListener(`pointerenter`,n=>{if(!Ji(n))return;r=!1;let o=t(e,n);typeof o==`function`&&(a=o,e.addEventListener(`pointerleave`,u,i))},i),e.addEventListener(`pointerdown`,l,i)}),a}var Xi=(e,t)=>t?e===t||Xi(e,t.parentElement):!1,Zi=e=>e.pointerType===`mouse`?typeof e.button!=`number`||e.button<=0:e.isPrimary!==!1,Qi=new Set([`BUTTON`,`INPUT`,`SELECT`,`TEXTAREA`,`A`]);function $i(e){return Qi.has(e.tagName)||e.isContentEditable===!0}var ea=new Set([`INPUT`,`SELECT`,`TEXTAREA`]);function ta(e){return ea.has(e.tagName)||e.isContentEditable===!0}var na=new WeakSet;function ra(e){return t=>{t.key===`Enter`&&e(t)}}function ia(e,t){e.dispatchEvent(new PointerEvent(`pointer`+t,{isPrimary:!0,bubbles:!0}))}var aa=(e,t)=>{let n=e.currentTarget;if(!n)return;let r=ra(()=>{if(na.has(n))return;ia(n,`down`);let e=ra(()=>{ia(n,`up`)});n.addEventListener(`keyup`,e,t),n.addEventListener(`blur`,()=>ia(n,`cancel`),t)});n.addEventListener(`keydown`,r,t),n.addEventListener(`blur`,()=>n.removeEventListener(`keydown`,r),t)};function oa(e){return Zi(e)&&!Gi()}var sa=new WeakSet;function ca(e,t,n={}){let[r,i,a]=qi(e,n),o=e=>{let r=e.currentTarget;if(!oa(e)||sa.has(e))return;na.add(r),n.stopPropagation&&sa.add(e);let a=t(r,e),o={...i,capture:!0},s=(e,t)=>{window.removeEventListener(`pointerup`,c,o),window.removeEventListener(`pointercancel`,l,o),na.has(r)&&na.delete(r),oa(e)&&typeof a==`function`&&a(e,{success:t})},c=e=>{s(e,r===window||r===document||n.useGlobalTarget||Xi(r,e.target))},l=e=>{s(e,!1)};window.addEventListener(`pointerup`,c,o),window.addEventListener(`pointercancel`,l,o)};return r.forEach(e=>{(n.useGlobalTarget?window:e).addEventListener(`pointerdown`,o,i),Vi(e)&&(e.addEventListener(`focus`,e=>aa(e,i)),!$i(e)&&!e.hasAttribute(`tabindex`)&&(e.tabIndex=0))}),a}function la(e){return k(e)&&`ownerSVGElement`in e}var ua=new WeakMap,da,fa=(e,t,n)=>(r,i)=>i&&i[0]?i[0][e+`Size`]:la(r)&&`getBBox`in r?r.getBBox()[t]:r[n],pa=fa(`inline`,`width`,`offsetWidth`),ma=fa(`block`,`height`,`offsetHeight`);function ha({target:e,borderBoxSize:t}){ua.get(e)?.forEach(n=>{n(e,{get width(){return pa(e,t)},get height(){return ma(e,t)}})})}function ga(e){e.forEach(ha)}function _a(){typeof ResizeObserver>`u`||(da=new ResizeObserver(ga))}function va(e,t){da||_a();let n=zi(e);return n.forEach(e=>{let n=ua.get(e);n||(n=new Set,ua.set(e,n)),n.add(t),da?.observe(e)}),()=>{n.forEach(e=>{let n=ua.get(e);n?.delete(t),n?.size||da?.unobserve(e)})}}var ya=new Set,ba;function xa(){ba=()=>{let e={get width(){return window.innerWidth},get height(){return window.innerHeight}};ya.forEach(t=>t(e))},window.addEventListener(`resize`,ba)}function Sa(e){return ya.add(e),ba||xa(),()=>{ya.delete(e),!ya.size&&typeof ba==`function`&&(window.removeEventListener(`resize`,ba),ba=void 0)}}function Ca(e,t){return typeof e==`function`?Sa(e):va(e,t)}var wa={value:null,addProjectionMetrics:null};function Ta(e){return la(e)&&e.tagName===`svg`}function Ea(...e){let t=!Array.isArray(e[0]),n=t?0:-1,r=e[0+n],i=e[1+n],a=e[2+n],o=e[3+n],s=sn(i,a,o);return t?s(r):s}var Da=[...gi,ct,wt],Oa=e=>Da.find(hi(e)),ka=()=>({translate:0,scale:1,origin:0,originPoint:0}),Aa=()=>({x:ka(),y:ka()}),ja=()=>({min:0,max:0}),Ma=()=>({x:ja(),y:ja()}),Na=new WeakMap;function Pa(e){return typeof e==`object`&&!!e&&typeof e.start==`function`}function Fa(e){return typeof e==`string`||Array.isArray(e)}var Ia=[`animate`,`whileInView`,`whileFocus`,`whileHover`,`whileTap`,`whileDrag`,`exit`],La=[`initial`,...Ia];function Ra(e){return Pa(e.animate)||La.some(t=>Fa(e[t]))}function za(e){return!!(Ra(e)||e.variants)}function Ba(e,t,n){for(let r in t){let i=t[r],a=n[r];if(ni(i))e.addValue(r,i);else if(ni(a))e.addValue(r,Pr(i,{owner:e}));else if(a!==i){if(e.hasValue(r)){let t=e.getValue(r);t.liveStyle===!0?t.jump(i):t.hasAnimated||t.set(i)}else{let t=e.getStaticValue(r);e.addValue(r,Pr(t===void 0?i:t,{owner:e}))}}}for(let r in n)t[r]===void 0&&e.removeValue(r);return t}var Va={current:null},Ha={current:!1},Ua=typeof window<`u`;function Wa(){if(Ha.current=!0,Ua){if(window.matchMedia){let e=window.matchMedia(`(prefers-reduced-motion)`),t=()=>Va.current=e.matches;e.addEventListener(`change`,t),t()}else Va.current=!1}}var Ga=[`AnimationStart`,`AnimationComplete`,`Update`,`BeforeLayoutMeasure`,`LayoutMeasure`,`LayoutAnimationStart`,`LayoutAnimationComplete`],Ka={};function qa(e){Ka=e}function Ja(){return Ka}var Ya=class{scrapeMotionValuesFromProps(e,t,n){return{}}constructor({parent:e,props:t,presenceContext:n,reducedMotionConfig:r,skipAnimations:i,blockInitialAnimation:a,visualState:o},s={}){this.current=null,this.children=new Set,this.isVariantNode=!1,this.isControllingVariants=!1,this.shouldReduceMotion=null,this.shouldSkipAnimations=!1,this.values=new Map,this.KeyframeResolver=Yn,this.features={},this.valueSubscriptions=new Map,this.prevMotionValues={},this.hasBeenMounted=!1,this.events={},this.propEventSubscriptions={},this.notifyUpdate=()=>this.notify(`Update`,this.latestValues),this.render=()=>{this.current&&(this.triggerBuild(),this.renderInstance(this.current,this.renderState,this.props.style,this.projection))},this.renderScheduledAt=0,this.scheduleRender=()=>{let e=Pe.now();this.renderScheduledAt<e&&(this.renderScheduledAt=e,R.render(this.render,!1,!0))};let{latestValues:c,renderState:l}=o;this.latestValues=c,this.baseTarget={...c},this.initialValues=t.initial?{...c}:{},this.renderState=l,this.parent=e,this.props=t,this.presenceContext=n,this.depth=e?e.depth+1:0,this.reducedMotionConfig=r,this.skipAnimationsConfig=i,this.options=s,this.blockInitialAnimation=!!a,this.isControllingVariants=Ra(t),this.isVariantNode=za(t),this.isVariantNode&&(this.variantChildren=new Set),this.manuallyAnimateOnMount=!!(e&&e.current);let{willChange:u,...d}=this.scrapeMotionValuesFromProps(t,{},this);for(let e in d){let t=d[e];c[e]!==void 0&&ni(t)&&t.set(c[e])}}mount(e){if(this.hasBeenMounted)for(let e in this.initialValues)this.values.get(e)?.jump(this.initialValues[e]),this.latestValues[e]=this.initialValues[e];this.current=e,Na.set(e,this),this.projection&&!this.projection.instance&&this.projection.mount(e),this.parent&&this.isVariantNode&&!this.isControllingVariants&&(this.removeFromVariantTree=this.parent.addVariantChild(this)),this.values.forEach((e,t)=>this.bindToMotionValue(t,e)),this.reducedMotionConfig===`never`?this.shouldReduceMotion=!1:this.reducedMotionConfig===`always`?this.shouldReduceMotion=!0:(Ha.current||Wa(),this.shouldReduceMotion=Va.current),this.shouldSkipAnimations=this.skipAnimationsConfig??!1,this.parent?.addChild(this),this.update(this.props,this.presenceContext),this.hasBeenMounted=!0}unmount(){this.projection&&this.projection.unmount(),ke(this.notifyUpdate),ke(this.render),this.valueSubscriptions.forEach(e=>e()),this.valueSubscriptions.clear(),this.removeFromVariantTree&&this.removeFromVariantTree(),this.parent?.removeChild(this);for(let e in this.events)this.events[e].clear();for(let e in this.features){let t=this.features[e];t&&(t.unmount(),t.isMounted=!1)}this.current=null}addChild(e){this.children.add(e),this.enteringChildren??=new Set,this.enteringChildren.add(e)}removeChild(e){this.children.delete(e),this.enteringChildren&&this.enteringChildren.delete(e)}bindToMotionValue(e,t){if(this.valueSubscriptions.has(e)&&this.valueSubscriptions.get(e)(),t.accelerate&&vr.has(e)&&this.current instanceof HTMLElement){let{factory:n,keyframes:r,times:i,ease:a,duration:o}=t.accelerate,s=new cr({element:this.current,name:e,keyframes:r,times:i,ease:a,duration:F(o)}),c=n(s);this.valueSubscriptions.set(e,()=>{c(),s.cancel()});return}let n=In.has(e);n&&this.onBindTransform&&this.onBindTransform();let r=t.on(`change`,t=>{this.latestValues[e]=t,this.props.onUpdate&&R.preRender(this.notifyUpdate),n&&this.projection&&(this.projection.isTransformDirty=!0),this.scheduleRender()}),i;typeof window<`u`&&window.MotionCheckAppearSync&&(i=window.MotionCheckAppearSync(this,e,t)),this.valueSubscriptions.set(e,()=>{r(),i&&i()})}sortNodePosition(e){return!this.current||!this.sortInstanceNodePosition||this.type!==e.type?0:this.sortInstanceNodePosition(this.current,e.current)}updateFeatures(){let e=`animation`;for(e in Ka){let t=Ka[e];if(!t)continue;let{isEnabled:n,Feature:r}=t;if(!this.features[e]&&r&&n(this.props)&&(this.features[e]=new r(this)),this.features[e]){let t=this.features[e];t.isMounted?t.update():(t.mount(),t.isMounted=!0)}}}triggerBuild(){this.build(this.renderState,this.latestValues,this.props)}measureViewportBox(){return this.current?this.measureInstanceViewportBox(this.current,this.props):Ma()}getStaticValue(e){return this.latestValues[e]}setStaticValue(e,t){this.latestValues[e]=t}update(e,t){(e.transformTemplate||this.props.transformTemplate)&&this.scheduleRender(),this.prevProps=this.props,this.props=e,this.prevPresenceContext=this.presenceContext,this.presenceContext=t;for(let t=0;t<Ga.length;t++){let n=Ga[t];this.propEventSubscriptions[n]&&(this.propEventSubscriptions[n](),delete this.propEventSubscriptions[n]);let r=e[`on`+n];r&&(this.propEventSubscriptions[n]=this.on(n,r))}this.prevMotionValues=Ba(this,this.scrapeMotionValuesFromProps(e,this.prevProps||{},this),this.prevMotionValues),this.handleChildMotionValue&&this.handleChildMotionValue()}getProps(){return this.props}getVariant(e){return this.props.variants?this.props.variants[e]:void 0}getDefaultTransition(){return this.props.transition}getTransformPagePoint(){return this.props.transformPagePoint}getClosestVariantNode(){return this.isVariantNode?this:this.parent?this.parent.getClosestVariantNode():void 0}addVariantChild(e){let t=this.getClosestVariantNode();if(t)return t.variantChildren&&t.variantChildren.add(e),()=>t.variantChildren.delete(e)}addValue(e,t){let n=this.values.get(e);t!==n&&(n&&this.removeValue(e),this.bindToMotionValue(e,t),this.values.set(e,t),this.latestValues[e]=t.get())}removeValue(e){this.values.delete(e);let t=this.valueSubscriptions.get(e);t&&(t(),this.valueSubscriptions.delete(e)),delete this.latestValues[e],this.removeValueFromRenderState(e,this.renderState)}hasValue(e){return this.values.has(e)}getValue(e,t){if(this.props.values&&this.props.values[e])return this.props.values[e];let n=this.values.get(e);return n===void 0&&t!==void 0&&(n=Pr(t===null?void 0:t,{owner:this}),this.addValue(e,n)),n}readValue(e,t){let n=this.latestValues[e]!==void 0||!this.current?this.latestValues[e]:this.getBaseTargetFromProps(this.props,e)??this.readValueFromInstance(this.current,e,this.options);return n!=null&&(typeof n==`string`&&(O(n)||A(n))?n=parseFloat(n):!Oa(n)&&wt.test(t)&&(n=ki(e,t)),this.setBaseTarget(e,ni(n)?n.get():n)),ni(n)?n.get():n}setBaseTarget(e,t){this.baseTarget[e]=t}getBaseTarget(e){let{initial:t}=this.props,n;if(typeof t==`string`||typeof t==`object`){let r=Yr(this.props,t,this.presenceContext?.custom);r&&(n=r[e])}if(t&&n!==void 0)return n;let r=this.getBaseTargetFromProps(this.props,e);return r!==void 0&&!ni(r)?r:this.initialValues[e]!==void 0&&n===void 0?void 0:this.baseTarget[e]}on(e,t){return this.events[e]||(this.events[e]=new P),this.events[e].add(t)}notify(e,...t){this.events[e]&&this.events[e].notify(...t)}scheduleRenderMicrotask(){Hi.render(this.render)}},Xa=class extends Ya{constructor(){super(...arguments),this.KeyframeResolver=Mi}sortInstanceNodePosition(e,t){return e.compareDocumentPosition(t)&2?1:-1}getBaseTargetFromProps(e,t){let n=e.style;return n?n[t]:void 0}removeValueFromRenderState(e,{vars:t,style:n}){delete t[e],delete n[e]}handleChildMotionValue(){this.childSubscription&&(this.childSubscription(),delete this.childSubscription);let{children:e}=this.props;ni(e)&&(this.childSubscription=e.on(`change`,e=>{this.current&&(this.current.textContent=`${e}`)}))}},Za=class{constructor(e){this.isMounted=!1,this.node=e}update(){}};function Qa({top:e,left:t,right:n,bottom:r}){return{x:{min:t,max:n},y:{min:e,max:r}}}function $a({x:e,y:t}){return{top:t.min,right:e.max,bottom:t.max,left:e.min}}function eo(e,t){if(!t)return e;let n=t({x:e.left,y:e.top}),r=t({x:e.right,y:e.bottom});return{top:n.y,left:n.x,bottom:r.y,right:r.x}}function to(e){return e===void 0||e===1}function no({scale:e,scaleX:t,scaleY:n}){return!to(e)||!to(t)||!to(n)}function ro(e){return no(e)||io(e)||e.z||e.rotate||e.rotateX||e.rotateY||e.skewX||e.skewY}function io(e){return ao(e.x)||ao(e.y)}function ao(e){return e&&e!==`0%`}function oo(e,t,n){return n+t*(e-n)}function so(e,t,n,r,i){return i!==void 0&&(e=oo(e,i,r)),oo(e,n,r)+t}function co(e,t=0,n=1,r,i){e.min=so(e.min,t,n,r,i),e.max=so(e.max,t,n,r,i)}function lo(e,{x:t,y:n}){co(e.x,t.translate,t.scale,t.originPoint),co(e.y,n.translate,n.scale,n.originPoint)}var uo=.999999999999,H=1.0000000000001;function fo(e,t,n,r=!1){let i=n.length;if(!i)return;t.x=t.y=1;let a,o;for(let s=0;s<i;s++){a=n[s],o=a.projectionDelta;let{visualElement:i}=a.options;i&&i.props.style&&i.props.style.display===`contents`||(r&&a.options.layoutScroll&&a.scroll&&a!==a.root&&(U(e.x,-a.scroll.offset.x),U(e.y,-a.scroll.offset.y)),o&&(t.x*=o.x.scale,t.y*=o.y.scale,lo(e,o)),r&&ro(a.latestValues)&&ho(e,a.latestValues,a.layout?.layoutBox))}t.x<H&&t.x>uo&&(t.x=1),t.y<H&&t.y>uo&&(t.y=1)}function U(e,t){e.min+=t,e.max+=t}function po(e,t,n,r,i=.5){co(e,t,n,B(e.min,e.max,i),r)}function mo(e,t){return typeof e==`string`?parseFloat(e)/100*(t.max-t.min):e}function ho(e,t,n){let r=n??e;po(e.x,mo(t.x,r.x),t.scaleX,t.scale,t.originX),po(e.y,mo(t.y,r.y),t.scaleY,t.scale,t.originY)}function go(e,t){return Qa(eo(e.getBoundingClientRect(),t))}function _o(e,t,n){let r=go(e,n),{scroll:i}=t;return i&&(U(r.x,i.offset.x),U(r.y,i.offset.y)),r}var vo={x:`translateX`,y:`translateY`,z:`translateZ`,transformPerspective:`perspective`},yo=Fn.length;function bo(e,t,n){let r=``,i=!0;for(let a=0;a<yo;a++){let o=Fn[a],s=e[o];if(s===void 0)continue;let c=!0;if(typeof s==`number`)c=s===+!!o.startsWith(`scale`);else{let e=parseFloat(s);c=o.startsWith(`scale`)?e===1:e===0}if(!c||n){let e=Bi(s,Ti[o]);if(!c){i=!1;let t=vo[o]||o;r+=`${t}(${e}) `}n&&(t[o]=e)}}let a=e.pathRotation;return a&&(i=!1,r+=`rotate(${Bi(a,Ti.pathRotation)}) `),r=r.trim(),n?r=n(t,i?``:r):i&&(r=`none`),r}function xo(e,t,n){let{style:r,vars:i,transformOrigin:a}=e,o=!1,s=!1;for(let e in t){let n=t[e];if(In.has(e)){o=!0;continue}if(Ie(e)){i[e]=n;continue}{let t=Bi(n,Ti[e]);e.startsWith(`origin`)?(s=!0,a[e]=t):r[e]=t}}if(t.transform||(o||n?r.transform=bo(t,e.transform,n):r.transform&&=`none`),s){let{originX:e=`50%`,originY:t=`50%`,originZ:n=0}=a;r.transformOrigin=`${e} ${t} ${n}`}}function So(e,{style:t,vars:n},r,i){let a=e.style,o;for(o in t)a[o]=t[o];for(o in i?.applyProjectionStyles(a,r),n)a.setProperty(o,n[o])}function Co(e,t){return t.max===t.min?0:e/(t.max-t.min)*100}var wo={correct:(e,t)=>{if(!t.target)return e;if(typeof e==`string`){if(z.test(e))e=parseFloat(e);else return e}return`${Co(e,t.target.x)}% ${Co(e,t.target.y)}%`}},To={correct:(e,{treeScale:t,projectionDelta:n})=>{let r=e,i=wt.parse(e);if(i.length>5)return r;let a=wt.createTransformer(e),o=typeof i[0]==`number`?0:1,s=n.x.scale*t.x,c=n.y.scale*t.y;i[0+o]/=s,i[1+o]/=c;let l=B(s,c,.5);return typeof i[2+o]==`number`&&(i[2+o]/=l),typeof i[3+o]==`number`&&(i[3+o]/=l),a(i)}},Eo={borderRadius:{...wo,applyTo:[...V]},borderTopLeftRadius:wo,borderTopRightRadius:wo,borderBottomLeftRadius:wo,borderBottomRightRadius:wo,boxShadow:To};function Do(e,{layout:t,layoutId:n}){return In.has(e)||e.startsWith(`origin`)||(t||n!==void 0)&&(!!Eo[e]||e===`opacity`)}function Oo(e,t,n){let r=e.style,i=t?.style,a={};if(!r)return a;for(let t in r)(ni(r[t])||i&&ni(i[t])||Do(t,e)||n?.getValue(t)?.liveStyle!==void 0)&&(a[t]=r[t]);return a}function ko(e){return window.getComputedStyle(e)}var Ao=class extends Xa{constructor(){super(...arguments),this.type=`html`,this.renderInstance=So}mount(e){e.style,super.mount(e)}readValueFromInstance(e,t){if(In.has(t))return this.projection?.isProjecting?jn(t):Nn(e,t);{let n=ko(e),r=(Ie(t)?n.getPropertyValue(t):n[t])||0;return typeof r==`string`?r.trim():r}}measureInstanceViewportBox(e,{transformPagePoint:t}){return go(e,t)}build(e,t,n){xo(e,t,n.transformTemplate)}scrapeMotionValuesFromProps(e,t,n){return Oo(e,t,n)}};function jo(e,t){return e in t}var Mo=class extends Ya{constructor(){super(...arguments),this.type=`object`}readValueFromInstance(e,t){if(jo(t,e)){let n=e[t];if(typeof n==`string`||typeof n==`number`)return n}}getBaseTargetFromProps(){}removeValueFromRenderState(e,t){delete t.output[e]}measureInstanceViewportBox(){return Ma()}build(e,t){Object.assign(e.output,t)}renderInstance(e,{output:t}){Object.assign(e,t)}sortInstanceNodePosition(){return 0}},No={offset:`stroke-dashoffset`,array:`stroke-dasharray`},Po={offset:`strokeDashoffset`,array:`strokeDasharray`};function Fo(e,t,n=1,r=0,i=!0){e.pathLength=1;let a=i?No:Po;e[a.offset]=`${-r}`,e[a.array]=`${t} ${n}`}var Io=[`transform`,`opacity`,`offsetDistance`,`offsetPath`,`offsetRotate`,`offsetAnchor`];function Lo(e,{attrX:t,attrY:n,attrScale:r,pathLength:i,pathSpacing:a=1,pathOffset:o=0,...s},c,l,u){if(xo(e,s,l),c){e.style.viewBox&&(e.attrs.viewBox=e.style.viewBox);return}e.attrs=e.style,e.style={};let{attrs:d,style:f}=e;for(let e of Io)d[e]!==void 0&&(f[e]=d[e],delete d[e]);(f.transform||d.transformOrigin)&&(f.transformOrigin=d.transformOrigin??`50% 50%`,delete d.transformOrigin),f.transform&&(f.transformBox=u?.transformBox??`fill-box`,delete d.transformBox),t!==void 0&&(d.x=t),n!==void 0&&(d.y=n),r!==void 0&&(d.scale=r),i!==void 0&&Fo(d,i,a,o,!1)}var Ro=new Set([`baseFrequency`,`diffuseConstant`,`kernelMatrix`,`kernelUnitLength`,`keySplines`,`keyTimes`,`limitingConeAngle`,`markerHeight`,`markerWidth`,`numOctaves`,`targetX`,`targetY`,`surfaceScale`,`specularConstant`,`specularExponent`,`stdDeviation`,`tableValues`,`viewBox`,`gradientTransform`,`pathLength`,`startOffset`,`textLength`,`lengthAdjust`]),zo=e=>typeof e==`string`&&e.toLowerCase()===`svg`;function Bo(e,t,n,r){So(e,t,void 0,r);for(let n in t.attrs)e.setAttribute(Ro.has(n)?n:ai(n),t.attrs[n])}function Vo(e,t,n){let r=Oo(e,t,n);for(let n in e)if(ni(e[n])||ni(t[n])){let t=Fn.indexOf(n)===-1?n:`attr`+n.charAt(0).toUpperCase()+n.substring(1);r[t]=e[n]}return r}var Ho=class extends Xa{constructor(){super(...arguments),this.type=`svg`,this.isSVGTag=!1,this.measureInstanceViewportBox=Ma}getBaseTargetFromProps(e,t){return e[t]}readValueFromInstance(e,t){if(In.has(t)){let e=Di(t);return e&&e.default||0}if(Io.includes(t)){let n=getComputedStyle(e)[t];if(typeof n==`string`&&n)return n.trim()}return t=Ro.has(t)?t:ai(t),e.getAttribute(t)}scrapeMotionValuesFromProps(e,t,n){return Vo(e,t,n)}build(e,t,n){Lo(e,t,this.isSVGTag,n.transformTemplate,n.style)}renderInstance(e,t,n,r){Bo(e,t,n,r)}mount(e){this.isSVGTag=zo(e.tagName),super.mount(e)}},Uo=La.length;function Wo(e){if(!e)return;if(!e.isControllingVariants){let t=e.parent&&Wo(e.parent)||{};return e.props.initial!==void 0&&(t.initial=e.props.initial),t}let t={};for(let n=0;n<Uo;n++){let r=La[n],i=e.props[r];(Fa(i)||i===!1)&&(t[r]=i)}return t}function Go(e,t){if(!Array.isArray(t))return!1;let n=t.length;if(n!==e.length)return!1;for(let r=0;r<n;r++)if(t[r]!==e[r])return!1;return!0}var Ko=[...Ia].reverse(),qo=Ia.length;function Jo(e){return t=>Promise.all(t.map(({animation:t,options:n})=>pi(e,t,n)))}function Yo(e){let t=Jo(e),n=Qo(),r=!0,i=!1,a=t=>(n,r)=>{let i=Xr(e,r,t===`exit`?e.presenceContext?.custom:void 0);if(i){let{transition:e,transitionEnd:t,...r}=i;n={...n,...r,...t}}return n};function o(n){t=n(e)}function s(o){let{props:s}=e,c=Wo(e.parent)||{},l=[],u=new Set,d={},f=1/0;for(let t=0;t<qo;t++){let p=Ko[t],m=n[p],h=s[p]===void 0?c[p]:s[p],g=Fa(h),_=p===o?m.isActive:null;_===!1&&(f=t);let v=h===c[p]&&h!==s[p]&&g;if(v&&(r||i)&&e.manuallyAnimateOnMount&&(v=!1),m.protectedKeys={...d},!m.isActive&&_===null||!h&&!m.prevProp||Pa(h)||typeof h==`boolean`)continue;if(p===`exit`&&m.isActive&&_!==!0){m.prevResolvedValues&&(d={...d,...m.prevResolvedValues});continue}let y=Xo(m.prevProp,h),b=y||p===o&&m.isActive&&!v&&g||t>f&&g,x=!1,S=Array.isArray(h)?h:[h],C=S.reduce(a(p),{});_===!1&&(C={});let{prevResolvedValues:w={}}=m,T={...w,...C},E=t=>{b=!0,u.has(t)&&(x=!0,u.delete(t)),m.needsAnimating[t]=!0;let n=e.getValue(t);n&&(n.liveStyle=!1)};for(let e in T){let t=C[e],n=w[e];if(d.hasOwnProperty(e))continue;let r=!1;r=Qr(t)&&Qr(n)?!Go(t,n)||y:t!==n,r?t==null?u.add(e):E(e):t!==void 0&&u.has(e)?E(e):m.protectedKeys[e]=!0}m.prevProp=h,m.prevResolvedValues=C,m.isActive&&(d={...d,...C}),(r||i)&&e.blockInitialAnimation&&(b=!1);let D=v&&y;b&&(!D||x)&&l.push(...S.map(t=>{let n={type:p};if(typeof t==`string`&&(r||i)&&!D&&e.manuallyAnimateOnMount&&e.parent){let{parent:r}=e,i=Xr(r,t);if(r.enteringChildren&&i){let{delayChildren:t}=i.transition||{};n.delay=kr(r.enteringChildren,e,t)}}return{animation:t,options:n}}))}if(u.size){let t={};if(typeof s.initial!=`boolean`){let n=Xr(e,Array.isArray(s.initial)?s.initial[0]:s.initial);n&&n.transition&&(t.transition=n.transition)}u.forEach(n=>{let r=e.getBaseTarget(n),i=e.getValue(n);i&&(i.liveStyle=!0),t[n]=r??null}),l.push({animation:t})}let p=!!l.length;return r&&(s.initial===!1||s.initial===s.animate)&&!e.manuallyAnimateOnMount&&(p=!1),r=!1,i=!1,p?t(l):Promise.resolve()}function c(t,r){if(n[t].isActive===r)return Promise.resolve();e.variantChildren?.forEach(e=>e.animationState?.setActive(t,r)),n[t].isActive=r;let i=s(t);for(let e in n)n[e].protectedKeys={};return i}return{animateChanges:s,setActive:c,setAnimateFunction:o,getState:()=>n,reset:()=>{n=Qo(),i=!0}}}function Xo(e,t){return typeof t==`string`?t!==e:Array.isArray(t)?!Go(t,e):!1}function Zo(e=!1){return{isActive:e,protectedKeys:{},needsAnimating:{},prevResolvedValues:{}}}function Qo(){return{animate:Zo(!0),whileInView:Zo(),whileHover:Zo(),whileTap:Zo(),whileDrag:Zo(),whileFocus:Zo(),exit:Zo()}}function $o(e,t){e.min=t.min,e.max=t.max}function es(e,t){$o(e.x,t.x),$o(e.y,t.y)}function ts(e,t){e.translate=t.translate,e.scale=t.scale,e.originPoint=t.originPoint,e.origin=t.origin}var ns=.9999,rs=1.0001,is=-.01,as=.01;function os(e){return e.max-e.min}function ss(e,t,n){return Math.abs(e-t)<=n}function cs(e,t,n,r=.5){e.origin=r,e.originPoint=B(t.min,t.max,e.origin),e.scale=os(n)/os(t),e.translate=B(n.min,n.max,e.origin)-e.originPoint,(e.scale>=ns&&e.scale<=rs||isNaN(e.scale))&&(e.scale=1),(e.translate>=is&&e.translate<=as||isNaN(e.translate))&&(e.translate=0)}function ls(e,t,n,r){cs(e.x,t.x,n.x,r?r.originX:void 0),cs(e.y,t.y,n.y,r?r.originY:void 0)}function us(e,t,n,r=0){e.min=(r?B(n.min,n.max,r):n.min)+t.min,e.max=e.min+os(t)}function ds(e,t,n,r){us(e.x,t.x,n.x,r?.x),us(e.y,t.y,n.y,r?.y)}function fs(e,t,n,r=0){let i=r?B(n.min,n.max,r):n.min;e.min=t.min-i,e.max=e.min+os(t)}function ps(e,t,n,r){fs(e.x,t.x,n.x,r?.x),fs(e.y,t.y,n.y,r?.y)}function ms(e,t,n,r,i){return e-=t,e=oo(e,1/n,r),i!==void 0&&(e=oo(e,1/i,r)),e}function hs(e,t=0,n=1,r=.5,i,a=e,o=e){if(rt.test(t)&&(t=parseFloat(t),t=B(o.min,o.max,t/100)-o.min),typeof t!=`number`)return;let s=B(a.min,a.max,r);e===a&&(s-=t),e.min=ms(e.min,t,n,s,i),e.max=ms(e.max,t,n,s,i)}function gs(e,t,[n,r,i],a,o){hs(e,t[n],t[r],t[i],t.scale,a,o)}var _s=[`x`,`scaleX`,`originX`],vs=[`y`,`scaleY`,`originY`];function ys(e,t,n,r){gs(e.x,t,_s,n?n.x:void 0,r?r.x:void 0),gs(e.y,t,vs,n?n.y:void 0,r?r.y:void 0)}function bs(e){return e.translate===0&&e.scale===1}function xs(e){return bs(e.x)&&bs(e.y)}function Ss(e,t){return e.min===t.min&&e.max===t.max}function Cs(e,t){return Ss(e.x,t.x)&&Ss(e.y,t.y)}function ws(e,t){return Math.round(e.min)===Math.round(t.min)&&Math.round(e.max)===Math.round(t.max)}function Ts(e,t){return ws(e.x,t.x)&&ws(e.y,t.y)}function Es(e){return os(e.x)/os(e.y)}function Ds(e,t){return e.translate===t.translate&&e.scale===t.scale&&e.originPoint===t.originPoint}function Os(e){return[e(`x`),e(`y`)]}function ks(e,t,n){let r=``,i=e.x.translate/t.x,a=e.y.translate/t.y,o=n?.z||0;if((i||a||o)&&(r=`translate3d(${i}px, ${a}px, ${o}px) `),(t.x!==1||t.y!==1)&&(r+=`scale(${1/t.x}, ${1/t.y}) `),n){let{transformPerspective:e,rotate:t,pathRotation:i,rotateX:a,rotateY:o,skewX:s,skewY:c}=n;e&&(r=`perspective(${e}px) ${r}`),t&&(r+=`rotate(${t}deg) `),i&&(r+=`rotate(${i}deg) `),a&&(r+=`rotateX(${a}deg) `),o&&(r+=`rotateY(${o}deg) `),s&&(r+=`skewX(${s}deg) `),c&&(r+=`skewY(${c}deg) `)}let s=e.x.scale*t.x,c=e.y.scale*t.y;return(s!==1||c!==1)&&(r+=`scale(${s}, ${c})`),r||`none`}var As=V.length,js=e=>typeof e==`string`?parseFloat(e):e,Ms=e=>typeof e==`number`||z.test(e);function Ns(e,t,n,r,i,a){i?(e.opacity=B(0,n.opacity??1,Fs(r)),e.opacityExit=B(t.opacity??1,0,Is(r))):a&&(e.opacity=B(t.opacity??1,n.opacity??1,r));for(let i=0;i<As;i++){let a=V[i],o=Ps(t,a),s=Ps(n,a);(o!==void 0||s!==void 0)&&(o||=0,s||=0,o===0||s===0||Ms(o)===Ms(s)?(e[a]=Math.max(B(js(o),js(s),r),0),(rt.test(s)||rt.test(o))&&(e[a]+=`%`)):e[a]=s)}(t.rotate||n.rotate)&&(e.rotate=B(t.rotate||0,n.rotate||0,r))}function Ps(e,t){return e[t]===void 0?e.borderRadius:e[t]}var Fs=Ls(0,.5,me),Is=Ls(.5,.95,M);function Ls(e,t,n){return r=>r<e?0:r>t?1:n(ee(e,t,r))}function Rs(e,t,n){let r=ni(e)?e:Pr(e);return r.start(Wr(``,r,t,n)),r.animation}function zs(e,t,n,r={passive:!0}){return e.addEventListener(t,n,r),()=>e.removeEventListener(t,n,r)}var Bs=(e,t)=>e.depth-t.depth,Vs=class{constructor(){this.children=[],this.isDirty=!1}add(e){w(this.children,e),this.isDirty=!0}remove(e){T(this.children,e),this.isDirty=!0}forEach(e){this.isDirty&&this.children.sort(Bs),this.isDirty=!1,this.children.forEach(e)}};function Hs(e,t){let n=Pe.now(),r=({timestamp:i})=>{let a=i-n;a>=t&&(ke(r),e(a-t))};return R.setup(r,!0),()=>ke(r)}function Us(e){return ni(e)?e.get():e}var Ws=class{constructor(){this.members=[]}add(e){w(this.members,e);for(let t=this.members.length-1;t>=0;t--){let n=this.members[t];if(n===e||n===this.lead||n===this.prevLead)continue;let r=n.instance;(!r||r.isConnected===!1)&&!n.snapshot&&(T(this.members,n),n.unmount())}e.scheduleRender()}remove(e){if(T(this.members,e),e===this.prevLead&&(this.prevLead=void 0),e===this.lead){let e=this.members[this.members.length-1];e&&this.promote(e)}}relegate(e){for(let t=this.members.indexOf(e)-1;t>=0;t--){let e=this.members[t];if(e.isPresent!==!1&&e.instance?.isConnected!==!1)return this.promote(e),!0}return!1}promote(e,t){let n=this.lead;if(e!==n&&(this.prevLead=n,this.lead=e,e.show(),n)){n.updateSnapshot(),e.scheduleRender();let{layoutDependency:r}=n.options,{layoutDependency:i}=e.options;(r===void 0||r!==i)&&(e.resumeFrom=n,t&&(n.preserveOpacity=!0),n.snapshot&&(e.snapshot=n.snapshot,e.snapshot.latestValues=n.animationValues||n.latestValues),e.root?.isUpdating&&(e.isLayoutDirty=!0)),e.options.crossfade===!1&&n.hide()}}exitAnimationComplete(){this.members.forEach(e=>{e.options.onExitComplete?.(),e.resumingFrom?.options.onExitComplete?.()})}scheduleRender(){this.members.forEach(e=>e.instance&&e.scheduleRender(!1))}removeLeadSnapshot(){this.lead?.snapshot&&(this.lead.snapshot=void 0)}},Gs={hasAnimatedSinceResize:!0,hasEverUpdated:!1},Ks={nodes:0,calculatedTargetDeltas:0,calculatedProjections:0},qs=[``,`X`,`Y`,`Z`],Js=1e3,Ys=0;function Xs(e,t,n,r){let{latestValues:i}=t;i[e]&&(n[e]=i[e],t.setStaticValue(e,0),r&&(r[e]=0))}function Zs(e){if(e.hasCheckedOptimisedAppear=!0,e.root===e)return;let{visualElement:t}=e.options;if(!t)return;let n=si(t);if(window.MotionHasOptimisedAnimation(n,`transform`)){let{layout:t,layoutId:r}=e.options;window.MotionCancelOptimisedAnimation(n,`transform`,R,!(t||r))}let{parent:r}=e;r&&!r.hasCheckedOptimisedAppear&&Zs(r)}function Qs({attachResizeListener:e,defaultParent:t,measureScroll:n,checkIsScrollRoot:r,resetTransform:i}){return class{constructor(e={},n=t?.()){this.id=Ys++,this.animationId=0,this.animationCommitId=0,this.children=new Set,this.options={},this.isTreeAnimating=!1,this.isAnimationBlocked=!1,this.isLayoutDirty=!1,this.isProjectionDirty=!1,this.isSharedProjectionDirty=!1,this.isTransformDirty=!1,this.updateManuallyBlocked=!1,this.updateBlockedByResize=!1,this.isUpdating=!1,this.isSVG=!1,this.needsReset=!1,this.shouldResetTransform=!1,this.hasCheckedOptimisedAppear=!1,this.treeScale={x:1,y:1},this.eventHandlers=new Map,this.hasTreeAnimated=!1,this.layoutVersion=0,this.updateScheduled=!1,this.scheduleUpdate=()=>this.update(),this.projectionUpdateScheduled=!1,this.checkUpdateFailed=()=>{this.isUpdating&&(this.isUpdating=!1,this.clearAllSnapshots())},this.updateProjection=()=>{this.projectionUpdateScheduled=!1,wa.value&&(Ks.nodes=Ks.calculatedTargetDeltas=Ks.calculatedProjections=0),this.nodes.forEach(tc),this.nodes.forEach(uc),this.nodes.forEach(dc),this.nodes.forEach(nc),wa.addProjectionMetrics&&wa.addProjectionMetrics(Ks)},this.resolvedRelativeTargetAt=0,this.linkedParentVersion=0,this.hasProjected=!1,this.isVisible=!0,this.animationProgress=0,this.sharedNodes=new Map,this.latestValues=e,this.root=n?n.root||n:this,this.path=n?[...n.path,n]:[],this.parent=n,this.depth=n?n.depth+1:0;for(let e=0;e<this.path.length;e++)this.path[e].shouldResetTransform=!0;this.root===this&&(this.nodes=new Vs)}addEventListener(e,t){return this.eventHandlers.has(e)||this.eventHandlers.set(e,new P),this.eventHandlers.get(e).add(t)}notifyListeners(e,...t){let n=this.eventHandlers.get(e);n&&n.notify(...t)}hasListeners(e){return this.eventHandlers.has(e)}mount(t){if(this.instance)return;this.isSVG=la(t)&&!Ta(t),this.instance=t;let{layoutId:n,layout:r,visualElement:i}=this.options;if(i&&!i.current&&i.mount(t),this.root.nodes.add(this),this.parent&&this.parent.children.add(this),this.root.hasTreeAnimated&&(r||n)&&(this.isLayoutDirty=!0),e){let n,r=0,i=()=>this.root.updateBlockedByResize=!1;R.read(()=>{r=window.innerWidth}),e(t,()=>{let e=window.innerWidth;e!==r&&(r=e,this.root.updateBlockedByResize=!0,n&&n(),n=Hs(i,250),Gs.hasAnimatedSinceResize&&(Gs.hasAnimatedSinceResize=!1,this.nodes.forEach(lc)))})}n&&this.root.registerSharedNode(n,this),this.options.animate!==!1&&i&&(n||r)&&this.addEventListener(`didUpdate`,({delta:e,hasLayoutChanged:t,hasRelativeLayoutChanged:n,layout:r})=>{if(this.isTreeAnimationBlocked()){this.target=void 0,this.relativeTarget=void 0;return}let a=this.options.transition||i.getDefaultTransition()||vc,{onLayoutAnimationStart:o,onLayoutAnimationComplete:s}=i.getProps(),c=!this.targetLayout||!Ts(this.targetLayout,r),l=!t&&n;if(this.options.layoutRoot||this.resumeFrom||l||t&&(c||!this.currentAnimation)){this.resumeFrom&&(this.resumingFrom=this.resumeFrom,this.resumingFrom.resumingFrom=void 0);let t={...Ir(a,`layout`),onPlay:o,onComplete:s};(i.shouldReduceMotion||this.options.layoutRoot)&&(t.delay=0,t.type=!1),this.startAnimation(t),this.setAnimationOrigin(e,l,t.path)}else t||lc(this),this.isLead()&&this.options.onExitComplete&&this.options.onExitComplete();this.targetLayout=r})}unmount(){this.options.layoutId&&this.willUpdate(),this.root.nodes.remove(this);let e=this.getStack();e&&e.remove(this),this.parent&&this.parent.children.delete(this),this.instance=void 0,this.eventHandlers.clear(),ke(this.updateProjection)}blockUpdate(){this.updateManuallyBlocked=!0}unblockUpdate(){this.updateManuallyBlocked=!1}isUpdateBlocked(){return this.updateManuallyBlocked||this.updateBlockedByResize}isTreeAnimationBlocked(){return this.isAnimationBlocked||this.parent&&this.parent.isTreeAnimationBlocked()||!1}startUpdate(){this.isUpdateBlocked()||(this.isUpdating=!0,this.nodes&&this.nodes.forEach(fc),this.animationId++)}getTransformTemplate(){let{visualElement:e}=this.options;return e&&e.getProps().transformTemplate}willUpdate(e=!0){if(this.root.hasTreeAnimated=!0,this.root.isUpdateBlocked()){this.options.onExitComplete&&this.options.onExitComplete();return}if(window.MotionCancelOptimisedAnimation&&!this.hasCheckedOptimisedAppear&&Zs(this),!this.root.isUpdating&&this.root.startUpdate(),this.isLayoutDirty)return;this.isLayoutDirty=!0;for(let e=0;e<this.path.length;e++){let t=this.path[e];t.shouldResetTransform=!0,(typeof t.latestValues.x==`string`||typeof t.latestValues.y==`string`)&&(t.isLayoutDirty=!0),t.updateScroll(`snapshot`),t.options.layoutRoot&&t.willUpdate(!1)}let{layoutId:t,layout:n}=this.options;if(t===void 0&&!n)return;let r=this.getTransformTemplate();this.prevTransformTemplateValue=r?r(this.latestValues,``):void 0,this.updateSnapshot(),e&&this.notifyListeners(`willUpdate`)}update(){if(this.updateScheduled=!1,this.isUpdateBlocked()){let e=this.updateBlockedByResize;this.unblockUpdate(),this.updateBlockedByResize=!1,this.clearAllSnapshots(),e&&this.nodes.forEach(ac),this.nodes.forEach(ic);return}if(this.animationId<=this.animationCommitId){this.nodes.forEach(oc);return}this.animationCommitId=this.animationId,this.isUpdating?(this.isUpdating=!1,this.nodes.forEach(sc),this.nodes.forEach(cc),this.nodes.forEach($s),this.nodes.forEach(ec)):this.nodes.forEach(oc),this.clearAllSnapshots();let e=Pe.now();Ae.delta=E(0,1e3/60,e-Ae.timestamp),Ae.timestamp=e,Ae.isProcessing=!0,je.update.process(Ae),je.preRender.process(Ae),je.render.process(Ae),Ae.isProcessing=!1}didUpdate(){this.updateScheduled||(this.updateScheduled=!0,Hi.read(this.scheduleUpdate))}clearAllSnapshots(){this.nodes.forEach(rc),this.sharedNodes.forEach(pc)}scheduleUpdateProjection(){this.projectionUpdateScheduled||(this.projectionUpdateScheduled=!0,R.preRender(this.updateProjection,!1,!0))}scheduleCheckAfterUnmount(){R.postRender(()=>{this.isLayoutDirty?this.root.didUpdate():this.root.checkUpdateFailed()})}updateSnapshot(){!this.snapshot&&this.instance&&(this.snapshot=this.measure(),this.snapshot&&!os(this.snapshot.measuredBox.x)&&!os(this.snapshot.measuredBox.y)&&(this.snapshot=void 0))}updateLayout(){if(!this.instance||(this.updateScroll(),!(this.options.alwaysMeasureLayout&&this.isLead())&&!this.isLayoutDirty))return;if(this.resumeFrom&&!this.resumeFrom.instance)for(let e=0;e<this.path.length;e++)this.path[e].updateScroll();let e=this.layout;this.layout=this.measure(!1),this.layoutVersion++,this.layoutCorrected||=Ma(),this.isLayoutDirty=!1,this.projectionDelta=void 0,this.notifyListeners(`measure`,this.layout.layoutBox);let{visualElement:t}=this.options;t&&t.notify(`LayoutMeasure`,this.layout.layoutBox,e?e.layoutBox:void 0)}updateScroll(e=`measure`){let t=!!(this.options.layoutScroll&&this.instance);if(this.scroll&&this.scroll.animationId===this.root.animationId&&this.scroll.phase===e&&(t=!1),t&&this.instance){let t=r(this.instance);this.scroll={animationId:this.root.animationId,phase:e,isRoot:t,offset:n(this.instance),wasRoot:this.scroll?this.scroll.isRoot:t}}}resetTransform(){if(!i)return;let e=this.isLayoutDirty||this.shouldResetTransform||this.options.alwaysMeasureLayout,t=this.projectionDelta&&!xs(this.projectionDelta),n=this.getTransformTemplate(),r=n?n(this.latestValues,``):void 0,a=r!==this.prevTransformTemplateValue;e&&this.instance&&(t||ro(this.latestValues)||a)&&(i(this.instance,r),this.shouldResetTransform=!1,this.scheduleRender())}measure(e=!0){let t=this.measurePageBox(),n=this.removeElementScroll(t);return e&&(n=this.removeTransform(n)),Sc(n),{animationId:this.root.animationId,measuredBox:t,layoutBox:n,latestValues:{},source:this.id}}measurePageBox(){let{visualElement:e}=this.options;if(!e)return Ma();let t=e.measureViewportBox();if(!(this.scroll?.wasRoot||this.path.some(wc))){let{scroll:e}=this.root;e&&(U(t.x,e.offset.x),U(t.y,e.offset.y))}return t}removeElementScroll(e){let t=Ma();if(es(t,e),this.scroll?.wasRoot)return t;for(let n=0;n<this.path.length;n++){let r=this.path[n],{scroll:i,options:a}=r;r!==this.root&&i&&a.layoutScroll&&(i.wasRoot&&es(t,e),U(t.x,i.offset.x),U(t.y,i.offset.y))}return t}applyTransform(e,t=!1,n){let r=n||Ma();es(r,e);for(let e=0;e<this.path.length;e++){let n=this.path[e];!t&&n.options.layoutScroll&&n.scroll&&n!==n.root&&(U(r.x,-n.scroll.offset.x),U(r.y,-n.scroll.offset.y)),ro(n.latestValues)&&ho(r,n.latestValues,n.layout?.layoutBox)}return ro(this.latestValues)&&ho(r,this.latestValues,this.layout?.layoutBox),r}removeTransform(e){let t=Ma();es(t,e);for(let e=0;e<this.path.length;e++){let n=this.path[e];if(!ro(n.latestValues))continue;let r;n.instance&&(no(n.latestValues)&&n.updateSnapshot(),r=Ma(),es(r,n.measurePageBox())),ys(t,n.latestValues,n.snapshot?.layoutBox,r)}return ro(this.latestValues)&&ys(t,this.latestValues),t}setTargetDelta(e){this.targetDelta=e,this.root.scheduleUpdateProjection(),this.isProjectionDirty=!0}setOptions(e){this.options={...this.options,...e,crossfade:e.crossfade===void 0||e.crossfade}}clearMeasurements(){this.scroll=void 0,this.layout=void 0,this.snapshot=void 0,this.prevTransformTemplateValue=void 0,this.targetDelta=void 0,this.target=void 0,this.isLayoutDirty=!1}forceRelativeParentToResolveTarget(){this.relativeParent&&this.relativeParent.resolvedRelativeTargetAt!==Ae.timestamp&&this.relativeParent.resolveTargetDelta(!0)}resolveTargetDelta(e=!1){let t=this.getLead();this.isProjectionDirty||=t.isProjectionDirty,this.isTransformDirty||=t.isTransformDirty,this.isSharedProjectionDirty||=t.isSharedProjectionDirty;let n=!!this.resumingFrom||this!==t;if(!(e||n&&this.isSharedProjectionDirty||this.isProjectionDirty||this.parent?.isProjectionDirty||this.attemptToResolveRelativeTarget||this.root.updateBlockedByResize))return;let{layout:r,layoutId:i}=this.options;if(!this.layout||!(r||i))return;this.resolvedRelativeTargetAt=Ae.timestamp;let a=this.getClosestProjectingParent();a&&this.linkedParentVersion!==a.layoutVersion&&!a.options.layoutRoot&&this.removeRelativeTarget(),!this.targetDelta&&!this.relativeTarget&&(this.options.layoutAnchor!==!1&&a&&a.layout?this.createRelativeTarget(a,this.layout.layoutBox,a.layout.layoutBox):this.removeRelativeTarget()),(this.relativeTarget||this.targetDelta)&&(this.target||(this.target=Ma(),this.targetWithTransforms=Ma()),this.relativeTarget&&this.relativeTargetOrigin&&this.relativeParent&&this.relativeParent.target?(this.forceRelativeParentToResolveTarget(),ds(this.target,this.relativeTarget,this.relativeParent.target,this.options.layoutAnchor||void 0)):this.targetDelta?(this.resumingFrom?this.applyTransform(this.layout.layoutBox,!1,this.target):es(this.target,this.layout.layoutBox),lo(this.target,this.targetDelta)):es(this.target,this.layout.layoutBox),this.attemptToResolveRelativeTarget&&(this.attemptToResolveRelativeTarget=!1,this.options.layoutAnchor!==!1&&a&&!!a.resumingFrom==!!this.resumingFrom&&!a.options.layoutScroll&&a.target&&this.animationProgress!==1?this.createRelativeTarget(a,this.target,a.target):this.relativeParent=this.relativeTarget=void 0),wa.value&&Ks.calculatedTargetDeltas++)}getClosestProjectingParent(){if(!(!this.parent||no(this.parent.latestValues)||io(this.parent.latestValues)))return this.parent.isProjecting()?this.parent:this.parent.getClosestProjectingParent()}isProjecting(){return!!((this.relativeTarget||this.targetDelta||this.options.layoutRoot)&&this.layout)}createRelativeTarget(e,t,n){this.relativeParent=e,this.linkedParentVersion=e.layoutVersion,this.forceRelativeParentToResolveTarget(),this.relativeTarget=Ma(),this.relativeTargetOrigin=Ma(),ps(this.relativeTargetOrigin,t,n,this.options.layoutAnchor||void 0),es(this.relativeTarget,this.relativeTargetOrigin)}removeRelativeTarget(){this.relativeParent=this.relativeTarget=void 0}calcProjection(){let e=this.getLead(),t=!!this.resumingFrom||this!==e,n=!0;if((this.isProjectionDirty||this.parent?.isProjectionDirty)&&(n=!1),t&&(this.isSharedProjectionDirty||this.isTransformDirty)&&(n=!1),this.resolvedRelativeTargetAt===Ae.timestamp&&(n=!1),n)return;let{layout:r,layoutId:i}=this.options;if(this.isTreeAnimating=!!(this.parent&&this.parent.isTreeAnimating||this.currentAnimation||this.pendingAnimation),this.isTreeAnimating||(this.targetDelta=this.relativeTarget=void 0),!this.layout||!(r||i))return;es(this.layoutCorrected,this.layout.layoutBox);let a=this.treeScale.x,o=this.treeScale.y;fo(this.layoutCorrected,this.treeScale,this.path,t),e.layout&&!e.target&&(this.treeScale.x!==1||this.treeScale.y!==1)&&(e.target=e.layout.layoutBox,e.targetWithTransforms=Ma());let{target:s}=e;if(!s){this.prevProjectionDelta&&(this.createProjectionDeltas(),this.scheduleRender());return}!this.projectionDelta||!this.prevProjectionDelta?this.createProjectionDeltas():(ts(this.prevProjectionDelta.x,this.projectionDelta.x),ts(this.prevProjectionDelta.y,this.projectionDelta.y)),ls(this.projectionDelta,this.layoutCorrected,s,this.latestValues),(this.treeScale.x!==a||this.treeScale.y!==o||!Ds(this.projectionDelta.x,this.prevProjectionDelta.x)||!Ds(this.projectionDelta.y,this.prevProjectionDelta.y))&&(this.hasProjected=!0,this.scheduleRender(),this.notifyListeners(`projectionUpdate`,s)),wa.value&&Ks.calculatedProjections++}hide(){this.isVisible=!1}show(){this.isVisible=!0}scheduleRender(e=!0){if(this.options.visualElement?.scheduleRender(),e){let e=this.getStack();e&&e.scheduleRender()}this.resumingFrom&&!this.resumingFrom.instance&&(this.resumingFrom=void 0)}createProjectionDeltas(){this.prevProjectionDelta=Aa(),this.projectionDelta=Aa(),this.projectionDeltaWithTransform=Aa()}setAnimationOrigin(e,t=!1,n){let r=this.snapshot,i=r?r.latestValues:{},a={...this.latestValues},o=Aa();(!this.relativeParent||!this.relativeParent.options.layoutRoot)&&(this.relativeTarget=this.relativeTargetOrigin=void 0),this.attemptToResolveRelativeTarget=!t;let s=Ma(),c=(r?r.source:void 0)!==(this.layout?this.layout.source:void 0),l=this.getStack(),u=!l||l.members.length<=1,d=!(!c||u||this.options.crossfade!==!0||this.path.some(_c));this.animationProgress=0;let f,p=n?.interpolateProjection(e);this.mixTargetDelta=t=>{let n=t/1e3,r=p?.(n);r?(o.x.translate=r.x,o.x.scale=B(e.x.scale,1,n),o.x.origin=e.x.origin,o.x.originPoint=e.x.originPoint,o.y.translate=r.y,o.y.scale=B(e.y.scale,1,n),o.y.origin=e.y.origin,o.y.originPoint=e.y.originPoint):(mc(o.x,e.x,n),mc(o.y,e.y,n)),this.setTargetDelta(o),this.relativeTarget&&this.relativeTargetOrigin&&this.layout&&this.relativeParent&&this.relativeParent.layout&&(ps(s,this.layout.layoutBox,this.relativeParent.layout.layoutBox,this.options.layoutAnchor||void 0),gc(this.relativeTarget,this.relativeTargetOrigin,s,n),f&&Cs(this.relativeTarget,f)&&(this.isProjectionDirty=!1),f||=Ma(),es(f,this.relativeTarget)),c&&(this.animationValues=a,Ns(a,i,this.latestValues,n,d,u)),r&&r.rotate!==void 0&&(this.animationValues||=a,this.animationValues.pathRotation=r.rotate),this.root.scheduleUpdateProjection(),this.scheduleRender(),this.animationProgress=n},this.mixTargetDelta(this.options.layoutRoot?1e3:0)}startAnimation(e){this.notifyListeners(`animationStart`),this.currentAnimation?.stop(),this.resumingFrom?.currentAnimation?.stop(),this.pendingAnimation&&=(ke(this.pendingAnimation),void 0),this.pendingAnimation=R.update(()=>{Gs.hasAnimatedSinceResize=!0,this.motionValue||=Pr(0),this.motionValue.jump(0,!1),this.currentAnimation=Rs(this.motionValue,[0,1e3],{...e,velocity:0,isSync:!0,onUpdate:t=>{this.mixTargetDelta(t),e.onUpdate&&e.onUpdate(t)},onComplete:()=>{e.onComplete&&e.onComplete(),this.completeAnimation()}}),this.resumingFrom&&(this.resumingFrom.currentAnimation=this.currentAnimation),this.pendingAnimation=void 0})}completeAnimation(){this.resumingFrom&&(this.resumingFrom.currentAnimation=void 0,this.resumingFrom.preserveOpacity=void 0);let e=this.getStack();e&&e.exitAnimationComplete(),this.resumingFrom=this.currentAnimation=this.animationValues=void 0,this.notifyListeners(`animationComplete`)}finishAnimation(){this.currentAnimation&&(this.mixTargetDelta&&this.mixTargetDelta(Js),this.currentAnimation.stop()),this.completeAnimation()}applyTransformsToTarget(){let e=this.getLead(),{targetWithTransforms:t,target:n,layout:r,latestValues:i}=e;if(t&&n&&r){if(this!==e&&this.layout&&r&&Cc(this.options.animationType,this.layout.layoutBox,r.layoutBox)){n=this.target||Ma();let t=os(this.layout.layoutBox.x);n.x.min=e.target.x.min,n.x.max=n.x.min+t;let r=os(this.layout.layoutBox.y);n.y.min=e.target.y.min,n.y.max=n.y.min+r}es(t,n),ho(t,i),ls(this.projectionDeltaWithTransform,this.layoutCorrected,t,i)}}registerSharedNode(e,t){this.sharedNodes.has(e)||this.sharedNodes.set(e,new Ws),this.sharedNodes.get(e).add(t);let n=t.options.initialPromotionConfig;t.promote({transition:n?n.transition:void 0,preserveFollowOpacity:n&&n.shouldPreserveFollowOpacity?n.shouldPreserveFollowOpacity(t):void 0})}isLead(){let e=this.getStack();return!e||e.lead===this}getLead(){let{layoutId:e}=this.options;return e&&this.getStack()?.lead||this}getPrevLead(){let{layoutId:e}=this.options;return e?this.getStack()?.prevLead:void 0}getStack(){let{layoutId:e}=this.options;if(e)return this.root.sharedNodes.get(e)}promote({needsReset:e,transition:t,preserveFollowOpacity:n}={}){let r=this.getStack();r&&r.promote(this,n),e&&(this.projectionDelta=void 0,this.needsReset=!0),t&&this.setOptions({transition:t})}relegate(){let e=this.getStack();return e?e.relegate(this):!1}resetSkewAndRotation(){let{visualElement:e}=this.options;if(!e)return;let t=!1,{latestValues:n}=e;if((n.z||n.rotate||n.rotateX||n.rotateY||n.rotateZ||n.skewX||n.skewY)&&(t=!0),!t)return;let r={};n.z&&Xs(`z`,e,r,this.animationValues);for(let t=0;t<qs.length;t++)Xs(`rotate${qs[t]}`,e,r,this.animationValues),Xs(`skew${qs[t]}`,e,r,this.animationValues);e.render();for(let t in r)e.setStaticValue(t,r[t]),this.animationValues&&(this.animationValues[t]=r[t]);e.scheduleRender()}applyProjectionStyles(e,t){if(!this.instance||this.isSVG)return;if(!this.isVisible){e.visibility=`hidden`;return}let n=this.getTransformTemplate();if(this.needsReset){this.needsReset=!1,e.visibility=``,e.opacity=``,e.pointerEvents=Us(t?.pointerEvents)||``,e.transform=n?n(this.latestValues,``):`none`;return}let r=this.getLead();if(!this.projectionDelta||!this.layout||!r.target){this.options.layoutId&&(e.opacity=this.latestValues.opacity===void 0?1:this.latestValues.opacity,e.pointerEvents=Us(t?.pointerEvents)||``),this.hasProjected&&!ro(this.latestValues)&&(e.transform=n?n({},``):`none`,this.hasProjected=!1);return}e.visibility=``;let i=r.animationValues||r.latestValues;this.applyTransformsToTarget();let a=ks(this.projectionDeltaWithTransform,this.treeScale,i);n&&(a=n(i,a)),e.transform=a;let{x:o,y:s}=this.projectionDelta;e.transformOrigin=`${o.origin*100}% ${s.origin*100}% 0`,e.opacity=r.animationValues?r===this?i.opacity??this.latestValues.opacity??1:this.preserveOpacity?this.latestValues.opacity:i.opacityExit:r===this?i.opacity===void 0?``:i.opacity:i.opacityExit===void 0?0:i.opacityExit;for(let t in Eo){if(i[t]===void 0)continue;let{correct:n,applyTo:o,isCSSVariable:s}=Eo[t],c=a===`none`?i[t]:n(i[t],r);if(o){let t=o.length;for(let n=0;n<t;n++)e[o[n]]=c}else s?this.options.visualElement.renderState.vars[t]=c:e[t]=c}this.options.layoutId&&(e.pointerEvents=r===this?Us(t?.pointerEvents)||``:`none`)}clearSnapshot(){this.resumeFrom=this.snapshot=void 0}resetTree(){this.root.nodes.forEach(e=>e.currentAnimation?.stop()),this.root.nodes.forEach(ic),this.root.sharedNodes.clear()}}}function $s(e){e.updateLayout()}function ec(e){let t=e.resumeFrom?.snapshot||e.snapshot;if(e.isLead()&&e.layout&&t&&e.hasListeners(`didUpdate`)){let{layoutBox:n,measuredBox:r}=e.layout,{animationType:i}=e.options,a=t.source!==e.layout.source;if(i===`size`)Os(e=>{let r=a?t.measuredBox[e]:t.layoutBox[e],i=os(r);r.min=n[e].min,r.max=r.min+i});else if(i===`x`||i===`y`){let e=i===`x`?`y`:`x`;$o(a?t.measuredBox[e]:t.layoutBox[e],n[e])}else Cc(i,t.layoutBox,n)&&Os(r=>{let i=a?t.measuredBox[r]:t.layoutBox[r],o=os(n[r]);i.max=i.min+o,e.relativeTarget&&!e.currentAnimation&&(e.isProjectionDirty=!0,e.relativeTarget[r].max=e.relativeTarget[r].min+o)});let o=Aa();ls(o,n,t.layoutBox);let s=Aa();a?ls(s,e.applyTransform(r,!0),t.measuredBox):ls(s,n,t.layoutBox);let c=!xs(o),l=!1;if(!e.resumeFrom){let r=e.getClosestProjectingParent();if(r&&!r.resumeFrom){let{snapshot:i,layout:a}=r;if(i&&a){let o=e.options.layoutAnchor||void 0,s=Ma();ps(s,t.layoutBox,i.layoutBox,o);let c=Ma();ps(c,n,a.layoutBox,o),Ts(s,c)||(l=!0),r.options.layoutRoot&&(e.relativeTarget=c,e.relativeTargetOrigin=s,e.relativeParent=r)}}}e.notifyListeners(`didUpdate`,{layout:n,snapshot:t,delta:s,layoutDelta:o,hasLayoutChanged:c,hasRelativeLayoutChanged:l})}else if(e.isLead()){let{onExitComplete:t}=e.options;t&&t()}e.options.transition=void 0}function tc(e){wa.value&&Ks.nodes++,e.parent&&(e.isProjecting()||(e.isProjectionDirty=e.parent.isProjectionDirty),e.isSharedProjectionDirty||=!!(e.isProjectionDirty||e.parent.isProjectionDirty||e.parent.isSharedProjectionDirty),e.isTransformDirty||=e.parent.isTransformDirty)}function nc(e){e.isProjectionDirty=e.isSharedProjectionDirty=e.isTransformDirty=!1}function rc(e){e.clearSnapshot()}function ic(e){e.clearMeasurements()}function ac(e){e.isLayoutDirty=!0,e.updateLayout()}function oc(e){e.isLayoutDirty=!1}function sc(e){e.isAnimationBlocked&&e.layout&&!e.isLayoutDirty&&(e.snapshot=e.layout,e.isLayoutDirty=!0)}function cc(e){let{visualElement:t}=e.options;t&&t.getProps().onBeforeLayoutMeasure&&t.notify(`BeforeLayoutMeasure`),e.resetTransform()}function lc(e){e.finishAnimation(),e.targetDelta=e.relativeTarget=e.target=void 0,e.isProjectionDirty=!0}function uc(e){e.resolveTargetDelta()}function dc(e){e.calcProjection()}function fc(e){e.resetSkewAndRotation()}function pc(e){e.removeLeadSnapshot()}function mc(e,t,n){e.translate=B(t.translate,0,n),e.scale=B(t.scale,1,n),e.origin=t.origin,e.originPoint=t.originPoint}function hc(e,t,n,r){e.min=B(t.min,n.min,r),e.max=B(t.max,n.max,r)}function gc(e,t,n,r){hc(e.x,t.x,n.x,r),hc(e.y,t.y,n.y,r)}function _c(e){return e.animationValues&&e.animationValues.opacityExit!==void 0}var vc={duration:.45,ease:[.4,0,.1,1]},yc=e=>typeof navigator<`u`&&navigator.userAgent&&navigator.userAgent.toLowerCase().includes(e),bc=yc(`applewebkit/`)&&!yc(`chrome/`)?Math.round:M;function xc(e){e.min=bc(e.min),e.max=bc(e.max)}function Sc(e){xc(e.x),xc(e.y)}function Cc(e,t,n){return e===`position`||e===`preserve-aspect`&&!ss(Es(t),Es(n),.2)}function wc(e){return e!==e.root&&e.scroll?.wasRoot}var Tc=Qs({attachResizeListener:(e,t)=>zs(e,`resize`,t),measureScroll:()=>({x:document.documentElement.scrollLeft||document.body?.scrollLeft||0,y:document.documentElement.scrollTop||document.body?.scrollTop||0}),checkIsScrollRoot:()=>!0}),Ec={current:void 0},Dc=Qs({measureScroll:e=>({x:e.scrollLeft,y:e.scrollTop}),defaultParent:()=>{if(!Ec.current){let e=new Tc({});e.mount(window),e.setOptions({layoutScroll:!0}),Ec.current=e}return Ec.current},resetTransform:(e,t)=>{e.style.transform=t===void 0?`none`:t},checkIsScrollRoot:e=>window.getComputedStyle(e).position===`fixed`}),Oc=(0,y.createContext)({transformPagePoint:e=>e,isStatic:!1,reducedMotion:`never`});function kc(e,t){if(typeof e==`function`)return e(t);e!=null&&(e.current=t)}function Ac(...e){return t=>{let n=!1,r=e.map(e=>{let r=kc(e,t);return!n&&typeof r==`function`&&(n=!0),r});if(n)return()=>{for(let t=0;t<r.length;t++){let n=r[t];typeof n==`function`?n():kc(e[t],null)}}}}function jc(...e){return y.useCallback(Ac(...e),e)}var W=v(),Mc=class extends y.Component{getSnapshotBeforeUpdate(e){let t=this.props.childRef.current;if(Vi(t)&&e.isPresent&&!this.props.isPresent&&this.props.pop!==!1){let e=t.offsetParent,n=Vi(e)&&e.offsetWidth||0,r=Vi(e)&&e.offsetHeight||0,i=getComputedStyle(t),a=this.props.sizeRef.current;a.height=parseFloat(i.height),a.width=parseFloat(i.width),a.top=t.offsetTop,a.left=t.offsetLeft,a.right=n-a.width-a.left,a.bottom=r-a.height-a.top,a.direction=i.direction}return null}componentDidUpdate(){}render(){return this.props.children}};function Nc({children:e,isPresent:t,anchorX:n,anchorY:r,root:i,pop:a}){let o=(0,y.useId)(),s=(0,y.useRef)(null),c=(0,y.useRef)({width:0,height:0,top:0,left:0,right:0,bottom:0,direction:`ltr`}),{nonce:l}=(0,y.useContext)(Oc),u=jc(s,a===!1?void 0:e.props?.ref??e?.ref);return(0,y.useInsertionEffect)(()=>{let{width:e,height:u,top:d,left:f,right:p,bottom:m,direction:h}=c.current;if(t||a===!1||!s.current||!e||!u)return;let g=h===`rtl`,_=n===`left`?g?`right: ${p}`:`left: ${f}`:g?`left: ${f}`:`right: ${p}`,v=r===`bottom`?`bottom: ${m}`:`top: ${d}`;s.current.dataset.motionPopId=o;let y=document.createElement(`style`);l&&(y.nonce=l);let b=i??document.head;return b.appendChild(y),y.sheet&&y.sheet.insertRule(`
          [data-motion-pop-id="${o}"] {
            position: absolute !important;
            width: ${e}px !important;
            height: ${u}px !important;
            ${_}px !important;
            ${v}px !important;
          }
        `),()=>{s.current?.removeAttribute(`data-motion-pop-id`),b.contains(y)&&b.removeChild(y)}},[t]),(0,W.jsx)(Mc,{isPresent:t,childRef:s,sizeRef:c,pop:a,children:a===!1?e:y.cloneElement(e,{ref:u})})}var Pc=({children:e,initial:t,isPresent:n,onExitComplete:r,custom:i,presenceAffectsLayout:a,mode:o,anchorX:s,anchorY:c,root:l})=>{let u=x(Fc),d=(0,y.useId)(),f=(0,y.useRef)(n),p=(0,y.useRef)(r);S(()=>{f.current=n,p.current=r});let m=!0,h=(0,y.useMemo)(()=>(m=!1,{id:d,initial:t,isPresent:n,custom:i,onExitComplete:e=>{u.set(e,!0);for(let e of u.values())if(!e)return;r&&r()},register:e=>(u.set(e,!1),()=>{u.delete(e),!f.current&&!u.size&&p.current?.()})}),[n,u,r]);return a&&m&&(h={...h}),(0,y.useMemo)(()=>{u.forEach((e,t)=>u.set(t,!1))},[n]),y.useEffect(()=>{!n&&!u.size&&r&&r()},[n]),e=(0,W.jsx)(Nc,{pop:o===`popLayout`,isPresent:n,anchorX:s,anchorY:c,root:l,children:e}),(0,W.jsx)(C.Provider,{value:h,children:e})};function Fc(){return new Map}function Ic(e=!0){let t=(0,y.useContext)(C);if(t===null)return[!0,null];let{isPresent:n,onExitComplete:r,register:i}=t,a=(0,y.useId)();(0,y.useEffect)(()=>{if(e)return i(a)},[e]);let o=(0,y.useCallback)(()=>e&&r&&r(a),[a,r,e]);return!n&&r?[!1,o]:[!0]}var Lc=e=>e.key||``;function Rc(e){let t=[];return y.Children.forEach(e,e=>{(0,y.isValidElement)(e)&&t.push(e)}),t}var zc=({children:e,custom:t,initial:n=!0,onExitComplete:r,presenceAffectsLayout:i=!0,mode:a=`sync`,propagate:o=!1,anchorX:s=`left`,anchorY:c=`top`,root:l})=>{let[u,d]=Ic(o),f=(0,y.useMemo)(()=>Rc(e),[e]),p=o&&!u?[]:f.map(Lc),m=(0,y.useRef)(!0),h=(0,y.useRef)(f),g=x(()=>new Map),_=(0,y.useRef)(new Set),[v,C]=(0,y.useState)(f),[w,T]=(0,y.useState)(f);S(()=>{o&&!u&&!w.length&&d?.()},[u,o,w.length,d]),S(()=>{m.current=!1,h.current=f;for(let e=0;e<w.length;e++){let t=Lc(w[e]);p.includes(t)?(g.delete(t),_.current.delete(t)):g.get(t)!==!0&&g.set(t,!1)}},[w,p.length,p.join(`-`)]);let E=[];if(f!==v){let e=[...f],t=0;for(let n of w){let r=p.indexOf(Lc(n));r===-1?(e.splice(t++,0,n),E.push(n)):t=r+E.length+1}return a===`wait`&&E.length&&(e=E),T(Rc(e)),C(f),null}let{forceRender:D}=(0,y.useContext)(b);return(0,W.jsx)(W.Fragment,{children:w.map(e=>{let v=Lc(e),y=o&&!u?!1:f===w||p.includes(v);return(0,W.jsx)(Pc,{isPresent:y,initial:!m.current||n?void 0:!1,custom:t,presenceAffectsLayout:i,mode:a,root:l,onExitComplete:y?void 0:()=>{if(_.current.has(v))return;if(g.has(v))_.current.add(v),g.set(v,!0);else return;let e=!0;g.forEach(t=>{t||(e=!1)}),e&&(D?.(),T(h.current),o&&d?.(),r&&r())},anchorX:s,anchorY:c,children:e},v)})})},Bc=(0,y.createContext)({strict:!1}),Vc={animation:[`animate`,`variants`,`whileHover`,`whileTap`,`exit`,`whileInView`,`whileFocus`,`whileDrag`],exit:[`exit`],drag:[`drag`,`dragControls`],focus:[`whileFocus`],hover:[`whileHover`,`onHoverStart`,`onHoverEnd`],tap:[`whileTap`,`onTap`,`onTapStart`,`onTapCancel`],pan:[`onPan`,`onPanStart`,`onPanSessionStart`,`onPanEnd`],inView:[`whileInView`,`onViewportEnter`,`onViewportLeave`],layout:[`layout`,`layoutId`]},Hc=!1;function Uc(){if(Hc)return;let e={};for(let t in Vc)e[t]={isEnabled:e=>Vc[t].some(t=>!!e[t])};qa(e),Hc=!0}function Wc(){return Uc(),Ja()}function Gc(e){let t=Wc();for(let n in e)t[n]={...t[n],...e[n]};qa(t)}var Kc=(0,y.createContext)({});function qc(e,t){if(Ra(e)){let{initial:t,animate:n}=e;return{initial:t===!1||Fa(t)?t:void 0,animate:Fa(n)?n:void 0}}return e.inherit===!1?{}:t}function Jc(e){let{initial:t,animate:n}=qc(e,(0,y.useContext)(Kc));return(0,y.useMemo)(()=>({initial:t,animate:n}),[Yc(t),Yc(n)])}function Yc(e){return Array.isArray(e)?e.join(` `):e}var Xc=()=>({style:{},transform:{},transformOrigin:{},vars:{}});function Zc(e,t,n){for(let r in t)!ni(t[r])&&!Do(r,n)&&(e[r]=t[r])}function Qc({transformTemplate:e},t){return(0,y.useMemo)(()=>{let n=Xc();return xo(n,t,e),Object.assign({},n.vars,n.style)},[t])}function $c(e,t){let n=e.style||{},r={};return Zc(r,n,e),Object.assign(r,Qc(e,t)),r}function el(e,t){let n={},r=$c(e,t);return e.drag&&e.dragListener!==!1&&(n.draggable=!1,r.userSelect=r.WebkitUserSelect=r.WebkitTouchCallout=`none`,r.touchAction=e.drag===!0?`none`:`pan-${e.drag===`x`?`y`:`x`}`),e.tabIndex===void 0&&(e.onTap||e.onTapStart||e.whileTap)&&(n.tabIndex=0),n.style=r,n}var tl=()=>({...Xc(),attrs:{}});function nl(e,t,n,r){let i=(0,y.useMemo)(()=>{let n=tl();return Lo(n,t,zo(r),e.transformTemplate,e.style),{...n.attrs,style:{...n.style}}},[t]);if(e.style){let t={};Zc(t,e.style,e),i.style={...t,...i.style}}return i}var rl=new Set(`animate.exit.variants.initial.style.values.variants.transition.transformTemplate.custom.inherit.onBeforeLayoutMeasure.onAnimationStart.onAnimationComplete.onUpdate.onDragStart.onDrag.onDragEnd.onMeasureDragConstraints.onDirectionLock.onDragTransitionEnd._dragX._dragY.onHoverStart.onHoverEnd.onViewportEnter.onViewportLeave.globalTapTarget.propagate.ignoreStrict.viewport`.split(`.`));function il(e){return e.startsWith(`while`)||e.startsWith(`drag`)&&e!==`draggable`||e.startsWith(`layout`)||e.startsWith(`onTap`)||e.startsWith(`onPan`)||e.startsWith(`onLayout`)||rl.has(e)}function al(e,t){return e.startsWith(`on`)?!il(e):t?.(e)??!il(e)}function ol(e,t,n,r){let i={};for(let a in e)(a!==`values`||typeof e.values!=`object`)&&(ni(e[a])||(al(a,r)||n===!0&&il(a)||!t&&!il(a)||e.draggable&&a.startsWith(`onDrag`))&&(i[a]=e[a]));return i}var sl=[`animate`,`circle`,`defs`,`desc`,`ellipse`,`g`,`image`,`line`,`filter`,`marker`,`mask`,`metadata`,`path`,`pattern`,`polygon`,`polyline`,`rect`,`stop`,`switch`,`symbol`,`svg`,`text`,`tspan`,`use`,`view`];function cl(e){return typeof e!=`string`||e.includes(`-`)?!1:!!(sl.indexOf(e)>-1||/[A-Z]/u.test(e))}function ll(e,t,n,{latestValues:r},i,a=!1,o,s){let c=(o??cl(e)?nl:el)(t,r,i,e),l=ol(t,typeof e==`string`,a,s),u=e===y.Fragment?{}:{...l,...c,ref:n},{children:d}=t,f=(0,y.useMemo)(()=>ni(d)?d.get():d,[d]);return(0,y.createElement)(e,{...u,children:f})}function ul({scrapeMotionValuesFromProps:e,createRenderState:t},n,r,i){return{latestValues:dl(n,r,i,e),renderState:t()}}function dl(e,t,n,r){let i={},a=r(e,{});for(let e in a)i[e]=Us(a[e]);let{initial:o,animate:s}=e,c=Ra(e),l=za(e);t&&l&&!c&&e.inherit!==!1&&(o===void 0&&(o=t.initial),s===void 0&&(s=t.animate));let u=n?n.initial===!1:!1;u||=o===!1;let d=u?s:o;if(d&&typeof d!=`boolean`&&!Pa(d)){let t=Array.isArray(d)?d:[d];for(let n=0;n<t.length;n++){let r=Yr(e,t[n]);if(r){let{transitionEnd:e,transition:t,...n}=r;for(let e in n){let t=n[e];if(Array.isArray(t)){let e=u?t.length-1:0;t=t[e]}t!==null&&(i[e]=t)}for(let t in e)i[t]=e[t]}}}return i}var fl=e=>(t,n)=>{let r=(0,y.useContext)(Kc),i=(0,y.useContext)(C),a=()=>ul(e,t,r,i);return n?a():x(a)},pl=fl({scrapeMotionValuesFromProps:Oo,createRenderState:Xc}),ml=fl({scrapeMotionValuesFromProps:Vo,createRenderState:tl}),hl=Symbol.for(`motionComponentSymbol`);function gl(e,t,n){let r=(0,y.useRef)(n);(0,y.useInsertionEffect)(()=>{r.current=n});let i=(0,y.useRef)(null);return(0,y.useCallback)(n=>{n&&e.onMount?.(n),t&&(n?t.mount(n):t.unmount());let a=r.current;if(typeof a==`function`){if(n){let e=a(n);typeof e==`function`&&(i.current=e)}else i.current?(i.current(),i.current=null):a(n)}else a&&(a.current=n)},[t])}var _l=(0,y.createContext)({});function vl(e){return e&&typeof e==`object`&&Object.prototype.hasOwnProperty.call(e,`current`)}function yl(e,t,n,r,i,a){let{visualElement:o}=(0,y.useContext)(Kc),s=(0,y.useContext)(Bc),c=(0,y.useContext)(C),l=(0,y.useContext)(Oc),u=l.reducedMotion,d=l.skipAnimations,f=(0,y.useRef)(null),p=(0,y.useRef)(!1);r||=s.renderer,!f.current&&r&&(f.current=r(e,{visualState:t,parent:o,props:n,presenceContext:c,blockInitialAnimation:c?c.initial===!1:!1,reducedMotionConfig:u,skipAnimations:d,isSVG:a}),p.current&&f.current&&(f.current.manuallyAnimateOnMount=!0));let m=f.current,h=(0,y.useContext)(_l);m&&!m.projection&&i&&(m.type===`html`||m.type===`svg`)&&bl(f.current,n,i,h);let g=(0,y.useRef)(!1);(0,y.useInsertionEffect)(()=>{m&&g.current&&m.update(n,c)});let _=n[oi],v=(0,y.useRef)(!!_&&typeof window<`u`&&!window.MotionHandoffIsComplete?.(_)&&window.MotionHasOptimisedAnimation?.(_));return S(()=>{p.current=!0,m&&(g.current=!0,window.MotionIsMounted=!0,m.updateFeatures(),m.scheduleRenderMicrotask(),v.current&&m.animationState&&m.animationState.animateChanges())}),(0,y.useEffect)(()=>{m&&(!v.current&&m.animationState&&m.animationState.animateChanges(),v.current&&=(queueMicrotask(()=>{window.MotionHandoffMarkAsComplete?.(_)}),!1),m.enteringChildren=void 0)}),m}function bl(e,t,n,r){let{layoutId:i,layout:a,drag:o,dragConstraints:s,layoutScroll:c,layoutRoot:l,layoutAnchor:u,layoutCrossfade:d}=t;e.projection=new n(e.latestValues,t[`data-framer-portal-id`]?void 0:xl(e.parent)),e.projection.setOptions({layoutId:i,layout:a,alwaysMeasureLayout:!!o||s&&vl(s),visualElement:e,animationType:typeof a==`string`?a:`both`,initialPromotionConfig:r,crossfade:d,layoutScroll:c,layoutRoot:l,layoutAnchor:u})}function xl(e){if(e)return e.options.allowProjection===!1?xl(e.parent):e.projection}function Sl(e,{forwardMotionProps:t=!1,type:n}={},r,i){r&&Gc(r);let a=n?n===`svg`:cl(e),o=a?ml:pl;function s(n,s){let c,l={...(0,y.useContext)(Oc),...n,layoutId:Cl(n)},{isStatic:u,isValidProp:d}=l,f=Jc(n),p=o(n,u);if(!u&&typeof window<`u`){wl(l,r);let t=Tl(l);c=t.MeasureLayout,f.visualElement=yl(e,p,l,i,t.ProjectionNode,a)}return(0,W.jsxs)(Kc.Provider,{value:f,children:[c&&f.visualElement?(0,W.jsx)(c,{visualElement:f.visualElement,...l}):null,ll(e,n,gl(p,f.visualElement,s),p,u,t,a,d)]})}s.displayName=`motion.${typeof e==`string`?e:`create(${e.displayName??e.name??``})`}`;let c=(0,y.forwardRef)(s);return c[hl]=e,c}function Cl({layoutId:e}){let t=(0,y.useContext)(b).id;return t&&e!==void 0?t+`-`+e:e}function wl(e,t){(0,y.useContext)(Bc).strict}function Tl(e){let{drag:t,layout:n}=Wc();if(!t&&!n)return{};let r={...t,...n};return{MeasureLayout:t?.isEnabled(e)||n?.isEnabled(e)?r.MeasureLayout:void 0,ProjectionNode:r.ProjectionNode}}function El(e,t){if(typeof Proxy>`u`)return Sl;let n=new Map,r=(n,r)=>Sl(n,r,e,t);return new Proxy((e,t)=>r(e,t),{get:(i,a)=>a===`create`?r:(n.has(a)||n.set(a,Sl(a,void 0,e,t)),n.get(a))})}var Dl=(e,t)=>t.isSVG??cl(e)?new Ho(t):new Ao(t,{allowProjection:e!==y.Fragment}),Ol=class extends Za{constructor(e){super(e),e.animationState||=Yo(e)}updateAnimationControlsSubscription(){let{animate:e}=this.node.getProps();Pa(e)&&(this.unmountControls=e.subscribe(this.node))}mount(){this.updateAnimationControlsSubscription()}update(){let{animate:e}=this.node.getProps(),{animate:t}=this.node.prevProps||{};e!==t&&this.updateAnimationControlsSubscription()}unmount(){this.node.animationState.reset(),this.unmountControls?.()}},kl=0,Al={animation:{Feature:Ol},exit:{Feature:class extends Za{constructor(){super(...arguments),this.id=kl++,this.isExitComplete=!1}update(){if(!this.node.presenceContext)return;let{isPresent:e,onExitComplete:t}=this.node.presenceContext,{isPresent:n}=this.node.prevPresenceContext||{};if(!this.node.animationState||e===n)return;if(e&&n===!1){if(this.isExitComplete){let{initial:e,custom:t}=this.node.getProps();if(typeof e==`string`||typeof e==`object`&&e&&!Array.isArray(e)){let n=Xr(this.node,e,t);if(n){let{transition:e,transitionEnd:t,...r}=n;for(let e in r)this.node.getValue(e)?.jump(r[e])}}this.node.animationState.reset(),this.node.animationState.animateChanges()}else this.node.animationState.setActive(`exit`,!1);this.isExitComplete=!1;return}let r=this.node.animationState.setActive(`exit`,!e);t&&!e&&r.then(()=>{this.isExitComplete=!0,t(this.id)})}mount(){let{register:e,onExitComplete:t}=this.node.presenceContext||{};t&&t(this.id),e&&(this.unmount=e(this.id))}unmount(){}}}};function jl(e){return{point:{x:e.pageX,y:e.pageY}}}var Ml=e=>t=>Zi(t)&&e(t,jl(t));function Nl(e,t,n,r){return zs(e,t,Ml(n),r)}var Pl=({current:e})=>e?e.ownerDocument.defaultView:null,Fl=(e,t)=>Math.abs(e-t);function Il(e,t){let n=Fl(e.x,t.x),r=Fl(e.y,t.y);return Math.sqrt(n**2+r**2)}var Ll=new Set([`auto`,`scroll`]),Rl=class{constructor(e,t,{transformPagePoint:n,contextWindow:r=window,dragSnapToOrigin:i=!1,distanceThreshold:a=3,element:o}={}){if(this.startEvent=null,this.lastMoveEvent=null,this.lastMoveEventInfo=null,this.lastRawMoveEventInfo=null,this.handlers={},this.contextWindow=window,this.scrollPositions=new Map,this.removeScrollListeners=null,this.onElementScroll=e=>{this.handleScroll(e.target)},this.onWindowScroll=()=>{this.handleScroll(window)},this.updatePoint=()=>{if(!(this.lastMoveEvent&&this.lastMoveEventInfo))return;this.lastRawMoveEventInfo&&(this.lastMoveEventInfo=zl(this.lastRawMoveEventInfo,this.transformPagePoint));let e=K(this.lastMoveEventInfo,this.history),t=this.startEvent!==null,n=Il(e.offset,{x:0,y:0})>=this.distanceThreshold;if(!t&&!n)return;let{point:r}=e,{timestamp:i}=Ae;this.history.push({...r,timestamp:i});let{onStart:a,onMove:o}=this.handlers;t||(a&&a(this.lastMoveEvent,e),this.startEvent=this.lastMoveEvent),o&&o(this.lastMoveEvent,e)},this.handlePointerMove=(e,t)=>{this.lastMoveEvent=e,this.lastRawMoveEventInfo=t,this.lastMoveEventInfo=zl(t,this.transformPagePoint),R.update(this.updatePoint,!0)},this.handlePointerUp=(e,t)=>{this.end();let{onEnd:n,onSessionEnd:r,resumeAnimation:i}=this.handlers;if((this.dragSnapToOrigin||!this.startEvent)&&i&&i(),!(this.lastMoveEvent&&this.lastMoveEventInfo))return;let a=K(e.type===`pointercancel`?this.lastMoveEventInfo:zl(t,this.transformPagePoint),this.history);this.startEvent&&n&&n(e,a),r&&r(e,a)},!Zi(e))return;this.dragSnapToOrigin=i,this.handlers=t,this.transformPagePoint=n,this.distanceThreshold=a,this.contextWindow=r||window;let s=zl(jl(e),this.transformPagePoint),{point:c}=s,{timestamp:l}=Ae;this.history=[{...c,timestamp:l}];let{onSessionStart:u}=t;u&&u(e,K(s,this.history));let d={passive:!0,capture:!0};this.removeListeners=N(Nl(this.contextWindow,`pointermove`,this.handlePointerMove,d),Nl(this.contextWindow,`pointerup`,this.handlePointerUp,d),Nl(this.contextWindow,`pointercancel`,this.handlePointerUp,d)),o&&this.startScrollTracking(o)}startScrollTracking(e){let t=e.parentElement;for(;t;){let e=getComputedStyle(t);(Ll.has(e.overflowX)||Ll.has(e.overflowY))&&this.scrollPositions.set(t,{x:t.scrollLeft,y:t.scrollTop}),t=t.parentElement}this.scrollPositions.set(window,{x:window.scrollX,y:window.scrollY}),window.addEventListener(`scroll`,this.onElementScroll,{capture:!0}),window.addEventListener(`scroll`,this.onWindowScroll),this.removeScrollListeners=()=>{window.removeEventListener(`scroll`,this.onElementScroll,{capture:!0}),window.removeEventListener(`scroll`,this.onWindowScroll)}}handleScroll(e){let t=this.scrollPositions.get(e);if(!t)return;let n=e===window,r=n?{x:window.scrollX,y:window.scrollY}:{x:e.scrollLeft,y:e.scrollTop},i={x:r.x-t.x,y:r.y-t.y};(i.x!==0||i.y!==0)&&(n?this.lastMoveEventInfo&&(this.lastMoveEventInfo.point.x+=i.x,this.lastMoveEventInfo.point.y+=i.y):this.history.length>0&&(this.history[0].x-=i.x,this.history[0].y-=i.y),this.scrollPositions.set(e,r),R.update(this.updatePoint,!0))}updateHandlers(e){this.handlers=e}end(){this.removeListeners&&this.removeListeners(),this.removeScrollListeners&&this.removeScrollListeners(),this.scrollPositions.clear(),ke(this.updatePoint)}};function zl(e,t){return t?{point:t(e.point)}:e}function G(e,t){return{x:e.x-t.x,y:e.y-t.y}}function K({point:e},t){return{point:e,delta:G(e,J(t)),offset:G(e,q(t)),velocity:Bl(t,.1)}}function q(e){return e[0]}function J(e){return e[e.length-1]}function Bl(e,t){if(e.length<2)return{x:0,y:0};let n=e.length-1,r=null,i=J(e);for(;n>=0&&(r=e[n],!(i.timestamp-r.timestamp>F(t)));)n--;if(!r)return{x:0,y:0};r===e[0]&&e.length>2&&i.timestamp-r.timestamp>F(t)*2&&(r=e[1]);let a=I(i.timestamp-r.timestamp);if(a===0)return{x:0,y:0};let o={x:(i.x-r.x)/a,y:(i.y-r.y)/a};return o.x===1/0&&(o.x=0),o.y===1/0&&(o.y=0),o}function Vl(e,{min:t,max:n},r){return t!==void 0&&e<t?e=r?B(t,e,r.min):Math.max(e,t):n!==void 0&&e>n&&(e=r?B(n,e,r.max):Math.min(e,n)),e}function Hl(e,t,n){return{min:t===void 0?void 0:e.min+t,max:n===void 0?void 0:e.max+n-(e.max-e.min)}}function Ul(e,{top:t,left:n,bottom:r,right:i}){return{x:Hl(e.x,n,i),y:Hl(e.y,t,r)}}function Wl(e,t){let n=t.min-e.min,r=t.max-e.max;return t.max-t.min<e.max-e.min&&([n,r]=[r,n]),{min:n,max:r}}function Gl(e,t){return{x:Wl(e.x,t.x),y:Wl(e.y,t.y)}}function Kl(e,t){let n=.5,r=os(e),i=os(t);return i>r?n=ee(t.min,t.max-r,e.min):r>i&&(n=ee(e.min,e.max-i,t.min)),E(0,1,n)}function ql(e,t){let n={};return t.min!==void 0&&(n.min=t.min-e.min),t.max!==void 0&&(n.max=t.max-e.min),n}var Jl=.35;function Yl(e=Jl){return e===!1?e=0:e===!0&&(e=Jl),{x:Xl(e,`left`,`right`),y:Xl(e,`top`,`bottom`)}}function Xl(e,t,n){return{min:Zl(e,t),max:Zl(e,n)}}function Zl(e,t){return typeof e==`number`?e:e[t]||0}var Ql=new WeakMap,$l=class{constructor(e){this.openDragLock=null,this.isDragging=!1,this.currentDirection=null,this.originPoint={x:0,y:0},this.constraints=!1,this.hasMutatedConstraints=!1,this.elastic=Ma(),this.latestPointerEvent=null,this.latestPanInfo=null,this.visualElement=e}start(e,{snapToCursor:t=!1,distanceThreshold:n}={}){let{presenceContext:r}=this.visualElement;if(r&&r.isPresent===!1)return;let i=e=>{t&&this.snapToCursor(jl(e).point),this.stopAnimation()},a=(e,t)=>{let{drag:n,dragPropagation:r,onDragStart:i}=this.getProps();if(n&&!r&&(this.openDragLock&&this.openDragLock(),this.openDragLock=Ki(n),!this.openDragLock))return;this.latestPointerEvent=e,this.latestPanInfo=t,this.isDragging=!0,this.currentDirection=null,this.resolveConstraints(),this.visualElement.projection&&(this.visualElement.projection.isAnimationBlocked=!0,this.visualElement.projection.target=void 0),Os(e=>{let t=this.getAxisMotionValue(e).get()||0;if(rt.test(t)){let{projection:n}=this.visualElement;if(n&&n.layout){let r=n.layout.layoutBox[e];r&&(t=os(r)*(parseFloat(t)/100))}}this.originPoint[e]=t}),i&&R.update(()=>i(e,t),!1,!0),ii(this.visualElement,`transform`);let{animationState:a}=this.visualElement;a&&a.setActive(`whileDrag`,!0)},o=(e,t)=>{this.latestPointerEvent=e,this.latestPanInfo=t;let{dragPropagation:n,dragDirectionLock:r,onDirectionLock:i,onDrag:a}=this.getProps();if(!n&&!this.openDragLock)return;let{offset:o}=t;if(r&&this.currentDirection===null){this.currentDirection=ru(o),this.currentDirection!==null&&i&&i(this.currentDirection);return}this.updateAxis(`x`,t.point,o),this.updateAxis(`y`,t.point,o),this.visualElement.render(),a&&R.update(()=>a(e,t),!1,!0)},s=(e,t)=>{this.latestPointerEvent=e,this.latestPanInfo=t,this.stop(e,t),this.latestPointerEvent=null,this.latestPanInfo=null},c=()=>{let{dragSnapToOrigin:e}=this.getProps();(e||this.constraints)&&this.startAnimation({x:0,y:0})},{dragSnapToOrigin:l}=this.getProps();this.panSession=new Rl(e,{onSessionStart:i,onStart:a,onMove:o,onSessionEnd:s,resumeAnimation:c},{transformPagePoint:this.visualElement.getTransformPagePoint(),dragSnapToOrigin:l,distanceThreshold:n,contextWindow:Pl(this.visualElement),element:this.visualElement.current})}stop(e,t){let n=e||this.latestPointerEvent,r=t||this.latestPanInfo,i=this.isDragging;if(this.cancel(),!i||!r||!n)return;let{velocity:a}=r;this.startAnimation(a);let{onDragEnd:o}=this.getProps();o&&R.postRender(()=>o(n,r))}cancel(){this.isDragging=!1;let{projection:e,animationState:t}=this.visualElement;e&&(e.isAnimationBlocked=!1),this.endPanSession();let{dragPropagation:n}=this.getProps();!n&&this.openDragLock&&(this.openDragLock(),this.openDragLock=null),t&&t.setActive(`whileDrag`,!1)}endPanSession(){this.panSession&&this.panSession.end(),this.panSession=void 0}updateAxis(e,t,n){let{drag:r}=this.getProps();if(!n||!nu(e,r,this.currentDirection))return;let i=this.getAxisMotionValue(e),a=this.originPoint[e]+n[e];this.constraints&&this.constraints[e]&&(a=Vl(a,this.constraints[e],this.elastic[e])),i.set(a)}resolveConstraints(){let{dragConstraints:e,dragElastic:t}=this.getProps(),n=this.visualElement.projection&&!this.visualElement.projection.layout?this.visualElement.projection.measure(!1):this.visualElement.projection?.layout,r=this.constraints;e&&vl(e)?this.constraints||=this.resolveRefConstraints():this.constraints=e&&n?Ul(n.layoutBox,e):!1,this.elastic=Yl(t),r!==this.constraints&&!vl(e)&&n&&this.constraints&&!this.hasMutatedConstraints&&Os(e=>{this.constraints!==!1&&this.getAxisMotionValue(e)&&(this.constraints[e]=ql(n.layoutBox[e],this.constraints[e]))})}resolveRefConstraints(){let{dragConstraints:e,onMeasureDragConstraints:t}=this.getProps();if(!e||!vl(e))return!1;let n=e.current,{projection:r}=this.visualElement;if(!r||!r.layout)return!1;r.root&&(r.root.scroll=void 0,r.root.updateScroll());let i=_o(n,r.root,this.visualElement.getTransformPagePoint()),a=Gl(r.layout.layoutBox,i);if(t){let e=t($a(a));this.hasMutatedConstraints=!!e,e&&(a=Qa(e))}return a}startAnimation(e){let{drag:t,dragMomentum:n,dragElastic:r,dragTransition:i,dragSnapToOrigin:a,onDragTransitionEnd:o}=this.getProps(),s=this.constraints||{},c=Os(o=>{if(!nu(o,t,this.currentDirection))return;let c=s&&s[o]||{};(a===!0||a===o)&&(c={min:0,max:0});let l=r?200:1e6,u=r?40:1e7,d={type:`inertia`,velocity:n?e[o]:0,bounceStiffness:l,bounceDamping:u,timeConstant:750,restDelta:1,restSpeed:10,...i,...c};return this.startAxisValueAnimation(o,d)});return Promise.all(c).then(o)}startAxisValueAnimation(e,t){let n=this.getAxisMotionValue(e);return ii(this.visualElement,e),n.start(Wr(e,n,0,t,this.visualElement,!1))}stopAnimation(){Os(e=>this.getAxisMotionValue(e).stop())}getAxisMotionValue(e){let t=`_drag${e.toUpperCase()}`;return this.visualElement.getProps()[t]||this.visualElement.getValue(e,this.visualElement.latestValues[e]??0)}snapToCursor(e){Os(t=>{let{drag:n}=this.getProps();if(!nu(t,n,this.currentDirection))return;let{projection:r}=this.visualElement,i=this.getAxisMotionValue(t);if(r&&r.layout){let{min:n,max:a}=r.layout.layoutBox[t],o=i.get()||0;i.set(e[t]-B(n,a,.5)+o)}})}scalePositionWithinConstraints(){if(!this.visualElement.current)return;let{drag:e,dragConstraints:t}=this.getProps(),{projection:n}=this.visualElement;if(!vl(t)||!n||!this.constraints)return;this.stopAnimation();let r={x:0,y:0};Os(e=>{let t=this.getAxisMotionValue(e);if(t&&this.constraints!==!1){let n=t.get();r[e]=Kl({min:n,max:n},this.constraints[e])}});let{transformTemplate:i}=this.visualElement.getProps();this.visualElement.current.style.transform=i?i({},``):`none`,n.root&&n.root.updateScroll(),n.updateLayout(),this.constraints=!1,this.resolveConstraints(),Os(t=>{if(!nu(t,e,null))return;let n=this.getAxisMotionValue(t),{min:i,max:a}=this.constraints[t];n.set(B(i,a,r[t]))}),this.visualElement.render()}addListeners(){if(!this.visualElement.current)return;Ql.set(this.visualElement,this);let e=this.visualElement.current,t=Nl(e,`pointerdown`,t=>{let{drag:n,dragListener:r=!0}=this.getProps(),i=t.target,a=i!==e&&ta(i);n&&r&&!a&&this.start(t)}),n,r=()=>{let{dragConstraints:t}=this.getProps();vl(t)&&t.current&&(this.constraints=this.resolveRefConstraints(),n||=tu(e,t.current,()=>this.scalePositionWithinConstraints()))},{projection:i}=this.visualElement,a=i.addEventListener(`measure`,r);i&&!i.layout&&(i.root&&i.root.updateScroll(),i.updateLayout()),R.read(r);let o=zs(window,`resize`,()=>this.scalePositionWithinConstraints()),s=i.addEventListener(`didUpdate`,(({delta:e,hasLayoutChanged:t})=>{this.isDragging&&t&&(Os(t=>{let n=this.getAxisMotionValue(t);n&&(this.originPoint[t]+=e[t].translate,n.set(n.get()+e[t].translate))}),this.visualElement.render())}));return()=>{o(),t(),a(),s&&s(),n&&n()}}getProps(){let e=this.visualElement.getProps(),{drag:t=!1,dragDirectionLock:n=!1,dragPropagation:r=!1,dragConstraints:i=!1,dragElastic:a=Jl,dragMomentum:o=!0}=e;return{...e,drag:t,dragDirectionLock:n,dragPropagation:r,dragConstraints:i,dragElastic:a,dragMomentum:o}}};function eu(e){let t=!0;return()=>{if(t){t=!1;return}e()}}function tu(e,t,n){let r=Ca(e,eu(n)),i=Ca(t,eu(n));return()=>{r(),i()}}function nu(e,t,n){return(t===!0||t===e)&&(n===null||n===e)}function ru(e,t=10){let n=null;return Math.abs(e.y)>t?n=`y`:Math.abs(e.x)>t&&(n=`x`),n}var iu=class extends Za{constructor(e){super(e),this.removeGroupControls=M,this.removeListeners=M,this.controls=new $l(e)}mount(){let{dragControls:e}=this.node.getProps();e&&(this.removeGroupControls=e.subscribe(this.controls)),this.removeListeners=this.controls.addListeners()||M}update(){let{dragControls:e}=this.node.getProps(),{dragControls:t}=this.node.prevProps||{};e!==t&&(this.removeGroupControls(),e&&(this.removeGroupControls=e.subscribe(this.controls)))}unmount(){this.removeGroupControls(),this.removeListeners(),this.controls.isDragging||this.controls.endPanSession()}},au=e=>(t,n)=>{e&&R.update(()=>e(t,n),!1,!0)},ou=class extends Za{constructor(){super(...arguments),this.removePointerDownListener=M}onPointerDown(e){this.session=new Rl(e,this.createPanHandlers(),{transformPagePoint:this.node.getTransformPagePoint(),contextWindow:Pl(this.node)})}createPanHandlers(){let{onPanSessionStart:e,onPanStart:t,onPan:n,onPanEnd:r}=this.node.getProps();return{onSessionStart:au(e),onStart:au(t),onMove:au(n),onEnd:(e,t)=>{delete this.session,r&&R.postRender(()=>r(e,t))}}}mount(){this.removePointerDownListener=Nl(this.node.current,`pointerdown`,e=>this.onPointerDown(e))}update(){this.session&&this.session.updateHandlers(this.createPanHandlers())}unmount(){this.removePointerDownListener(),this.session&&this.session.end()}},su=!1,cu=class extends y.Component{componentDidMount(){let{visualElement:e,layoutGroup:t,switchLayoutGroup:n,layoutId:r}=this.props,{projection:i}=e;i&&(t.group&&t.group.add(i),n&&n.register&&r&&n.register(i),su&&i.root.didUpdate(),i.addEventListener(`animationComplete`,()=>{this.safeToRemove()}),i.setOptions({...i.options,layoutDependency:this.props.layoutDependency,onExitComplete:()=>this.safeToRemove()})),Gs.hasEverUpdated=!0}getSnapshotBeforeUpdate(e){let{layoutDependency:t,visualElement:n,drag:r,isPresent:i}=this.props,{projection:a}=n;return a?(a.isPresent=i,e.layoutDependency!==t&&a.setOptions({...a.options,layoutDependency:t}),su=!0,r||e.layoutDependency!==t||t===void 0||e.isPresent!==i?a.willUpdate():this.safeToRemove(),e.isPresent!==i&&(i?a.promote():a.relegate()||R.postRender(()=>{let e=a.getStack();(!e||!e.members.length)&&this.safeToRemove()})),null):null}componentDidUpdate(){let{visualElement:e,layoutAnchor:t}=this.props,{projection:n}=e;n&&(n.options.layoutAnchor=t,n.root.didUpdate(),Hi.postRender(()=>{!n.currentAnimation&&n.isLead()&&this.safeToRemove()}))}componentWillUnmount(){let{visualElement:e,layoutGroup:t,switchLayoutGroup:n}=this.props,{projection:r}=e;su=!0,r&&(r.scheduleCheckAfterUnmount(),t&&t.group&&t.group.remove(r),n&&n.deregister&&n.deregister(r))}safeToRemove(){let{safeToRemove:e}=this.props;e&&e()}render(){return null}};function lu(e){let[t,n]=Ic(),r=(0,y.useContext)(b);return(0,W.jsx)(cu,{...e,layoutGroup:r,switchLayoutGroup:(0,y.useContext)(_l),isPresent:t,safeToRemove:n})}var uu={pan:{Feature:ou},drag:{Feature:iu,ProjectionNode:Dc,MeasureLayout:lu}};function du(e,t,n){let{props:r}=e;e.animationState&&r.whileHover&&e.animationState.setActive(`whileHover`,n===`Start`);let i=r[`onHover`+n];i&&R.postRender(()=>i(t,jl(t)))}var fu=class extends Za{mount(){let{current:e}=this.node;e&&(this.unmount=Yi(e,(e,t)=>(du(this.node,t,`Start`),e=>du(this.node,e,`End`))))}unmount(){}},pu=class extends Za{constructor(){super(...arguments),this.isActive=!1}onFocus(){let e=!1;try{e=this.node.current.matches(`:focus-visible`)}catch{e=!0}e&&this.node.animationState&&(this.node.animationState.setActive(`whileFocus`,!0),this.isActive=!0)}onBlur(){this.isActive&&this.node.animationState&&(this.node.animationState.setActive(`whileFocus`,!1),this.isActive=!1)}mount(){this.unmount=N(zs(this.node.current,`focus`,()=>this.onFocus()),zs(this.node.current,`blur`,()=>this.onBlur()))}unmount(){}};function mu(e,t,n){let{props:r}=e;if(e.current instanceof HTMLButtonElement&&e.current.disabled)return;e.animationState&&r.whileTap&&e.animationState.setActive(`whileTap`,n===`Start`);let i=r[`onTap`+(n===`End`?``:n)];i&&R.postRender(()=>i(t,jl(t)))}var hu=class extends Za{mount(){let{current:e}=this.node;if(!e)return;let{globalTapTarget:t,propagate:n}=this.node.props;this.unmount=ca(e,(e,t)=>(mu(this.node,t,`Start`),(e,{success:t})=>mu(this.node,e,t?`End`:`Cancel`)),{useGlobalTarget:t,stopPropagation:n?.tap===!1})}unmount(){}},gu=new WeakMap,_u=new WeakMap,vu=e=>{let t=gu.get(e.target);t&&t(e)},yu=e=>{e.forEach(vu)};function bu({root:e,...t}){let n=e||document;_u.has(n)||_u.set(n,{});let r=_u.get(n),i=JSON.stringify(t);return r[i]||(r[i]=new IntersectionObserver(yu,{root:e,...t})),r[i]}function xu(e,t,n){let r=bu(t);return gu.set(e,n),r.observe(e),()=>{gu.delete(e),r.unobserve(e)}}var Su={some:0,all:1},Cu=class extends Za{constructor(){super(...arguments),this.hasEnteredView=!1,this.isInView=!1}startObserver(){this.stopObserver?.();let{viewport:e={}}=this.node.getProps(),{root:t,margin:n,amount:r=`some`,once:i}=e,a={root:t?t.current:void 0,rootMargin:n,threshold:typeof r==`number`?r:Su[r]},o=e=>{let{isIntersecting:t}=e;if(this.isInView===t||(this.isInView=t,i&&!t&&this.hasEnteredView))return;t&&(this.hasEnteredView=!0),this.node.animationState&&this.node.animationState.setActive(`whileInView`,t);let{onViewportEnter:n,onViewportLeave:r}=this.node.getProps(),a=t?n:r;a&&a(e)};this.stopObserver=xu(this.node.current,a,o)}mount(){this.startObserver()}update(){if(typeof IntersectionObserver>`u`)return;let{props:e,prevProps:t}=this.node;[`amount`,`margin`,`root`].some(wu(e,t))&&this.startObserver()}unmount(){this.stopObserver?.(),this.hasEnteredView=!1,this.isInView=!1}};function wu({viewport:e={}},{viewport:t={}}={}){return n=>e[n]!==t[n]}var Tu={inView:{Feature:Cu},tap:{Feature:hu},focus:{Feature:pu},hover:{Feature:fu}},Eu={layout:{ProjectionNode:Dc,MeasureLayout:lu}},Du=El({...Al,...Tu,...uu,...Eu},Dl);function Ou(e,t,n){(0,y.useInsertionEffect)(()=>e.on(t,n),[e,t,n])}function ku(e){let t=x(()=>Pr(e)),{isStatic:n}=(0,y.useContext)(Oc);if(n){let[,n]=(0,y.useState)(e);(0,y.useEffect)(()=>t.on(`change`,n),[])}return t}function Au(e,t){let n=ku(t()),r=()=>n.set(t());return r(),S(()=>{let t=()=>R.preRender(r,!1,!0),n=e.map(e=>e.on(`change`,t));return()=>{n.forEach(e=>e()),ke(r)}}),n}function ju(e){Mr.current=[],e();let t=Au(Mr.current,e);return Mr.current=void 0,t}function Mu(e,t,n,r){if(typeof e==`function`)return ju(e);if(n!==void 0&&!Array.isArray(n)&&typeof t!=`function`)return Pu(e,t,n,r);let i=typeof t==`function`?t:Ea(t,n,r),a=Array.isArray(e)?Nu(e,i):Nu([e],([e])=>i(e)),o=Array.isArray(e)?void 0:e.accelerate;return o&&!o.isTransformed&&typeof t!=`function`&&Array.isArray(n)&&r?.clamp!==!1&&(a.accelerate={...o,times:t,keyframes:n,isTransformed:!0,...r?.ease?{ease:r.ease}:{}}),a}function Nu(e,t){let n=x(()=>[]);return Au(e,()=>{n.length=0;let r=e.length;for(let t=0;t<r;t++)n[t]=e[t].get();return t(n)})}function Pu(e,t,n,r){let i=x(()=>Object.keys(n)),a=x(()=>({}));for(let o of i)a[o]=Mu(e,t,n[o],r);return a}function Fu(){!Ha.current&&Wa();let[e]=(0,y.useState)(Va.current);return e}function Iu(e){return typeof e==`object`&&!Array.isArray(e)}function Lu(e,t,n,r){return e==null?[]:typeof e==`string`&&Iu(t)?zi(e,n,r):e instanceof NodeList?Array.from(e):Array.isArray(e)?e.filter(e=>e!=null):[e]}function Ru(e,t,n){return e*(t+1)+n*t}function zu(e,t,n,r){return typeof t==`number`?t:t.startsWith(`-`)||t.startsWith(`+`)?Math.max(0,e+parseFloat(t)):t===`<`?n:t.startsWith(`<`)?Math.max(0,n+parseFloat(t.slice(1))):r.get(t)??e}function Bu(e,t,n){for(let r=0;r<e.length;r++){let i=e[r];i.at>t&&i.at<n&&(T(e,i),r--)}}function Vu(e,t,n,r,i,a){Bu(e,i,a);for(let o=0;o<t.length;o++)e.push({value:t[o],at:B(i,a,r[o]),easing:be(n,o)})}function Hu(e,t,n=0){let r=t+1+t*n;for(let t=0;t<e.length;t++)e[t]=e[t]/r}function Uu(e,t){return e.at===t.at?e.value===null?1:t.value===null?-1:0:e.at-t.at}var Wu=`easeInOut`,Gu=20;function Ku(e,{defaultTransition:t={},...n}={},r,i){let a=t.duration||.3,o=new Map,s=new Map,c={},l=new Map,u=0,d=0,f=0;for(let n=0;n<e.length;n++){let o=e[n];if(typeof o==`string`){l.set(o,d);continue}if(!Array.isArray(o)){l.set(o.name,zu(d,o.at,u,l));continue}let[p,m,h={}]=o;h.at!==void 0&&(d=zu(d,h.at,u,l));let g=0,_=(e,n,r,o=0,s=0)=>{let c=Ju(e),{delay:l=0,times:u=ln(c),type:p=t.type||`keyframes`,repeat:m,repeatType:h,repeatDelay:_=0,...v}=n,{ease:y=t.ease||`easeOut`,duration:b}=n,x=typeof l==`function`?l(o,s):l,S=c.length,C=or(p)?p:i?.[p||`keyframes`];if(S<=2&&C){let e=100;if(S===2&&Zu(c)){let t=c[1]-c[0];e=Math.abs(t)}let n={...t,...v};b!==void 0&&(n.duration=F(b));let r=Kt(n,e,C);y=r.ease,b=r.duration}b??=a;let w=d+x;u.length===1&&u[0]===0&&(u[1]=1);let T=u.length-c.length;if(T>0&&cn(u,T),c.length===1&&c.unshift(null),m&&`${m}${Gu}`,m&&m<Gu){let e=b>0?_/b:0;b=Ru(b,m,_);let t=[...c],n=[...u];y=Array.isArray(y)?[...y]:[y];let r=[...y],i=h===`reverse`||h===`mirror`,a=t,o=r;i&&(a=[...t].reverse(),h===`reverse`&&(o=[...r].reverse().map(e=>typeof e==`function`?ce(e):e)));for(let s=0;s<m;s++){let l=i&&s%2==0,d=l?a:t,f=l?o:r,p=(s+1)*(1+e);e>0&&(c.push(c[c.length-1]),u.push(p),y.push(`linear`)),c.push(...d);for(let e=0;e<d.length;e++)u.push(n[e]+p),y.push(e===0?`linear`:be(f,e-1))}Hu(u,m,e)}let E=w+b;Vu(r,c,y,u,w,E),g=Math.max(x+b,g),f=Math.max(E,f)};if(ni(p)){let e=Y(p,s);_(m,h,qu(`default`,e))}else{let e=Lu(p,m,r,c),t=e.length;for(let n=0;n<t;n++){m=m,h=h;let r=e[n],i=Y(r,s);for(let e in m)_(m[e],Yu(h,e),qu(e,i),n,t)}}u=d,d+=g}return s.forEach((e,r)=>{for(let i in e){let a=e[i];a.sort(Uu);let s=[],c=[],l=[];for(let e=0;e<a.length;e++){let{at:t,value:n,easing:r}=a[e];s.push(n),c.push(ee(0,f,t)),l.push(r||`easeOut`)}c[0]!==0&&(c.unshift(0),s.unshift(s[0]),l.unshift(Wu)),c[c.length-1]!==1&&(c.push(1),s.push(null)),o.has(r)||o.set(r,{keyframes:{},transition:{}});let u=o.get(r);u.keyframes[i]=s;let{type:d,...p}=t;u.transition[i]={...p,duration:f,ease:l,times:c,...n}}}),o}function Y(e,t){return!t.has(e)&&t.set(e,{}),t.get(e)}function qu(e,t){return t[e]||(t[e]=[]),t[e]}function Ju(e){return Array.isArray(e)?e:[e]}function Yu(e,t){return e&&e[t]?{...e,...e[t]}:{...e}}var Xu=e=>typeof e==`number`,Zu=e=>e.every(Xu);function Qu(e){let t={presenceContext:null,props:{},visualState:{renderState:{transform:{},transformOrigin:{},style:{},vars:{},attrs:{}},latestValues:{}}},n=la(e)&&!Ta(e)?new Ho(t):new Ao(t);n.mount(e),Na.set(e,n)}function $u(e){let t=new Mo({presenceContext:null,props:{},visualState:{renderState:{output:{}},latestValues:{}}});t.mount(e),Na.set(e,t)}function ed(e,t){return ni(e)||typeof e==`number`||typeof e==`string`&&!Iu(t)}function td(e,t,n,r){let i=[];if(ed(e,t))i.push(Rs(e,Iu(t)&&t.default||t,n&&(n.default||n)));else{if(e==null)return i;let a=Lu(e,t,r),o=a.length;for(let e=0;e<o;e++){let r=a[e],s={...n};`delay`in s&&typeof s.delay==`function`&&(s.delay=s.delay(e,o));let c=r instanceof Element,l=c?void 0:Ii(r);if(l){i.push(...Li(l,r,t,s));continue}let u=c?Qu:$u;Na.has(r)||u(r);let d=Na.get(r);i.push(...ui(d,{...t,transition:s},{}))}}return i}function nd(e,t,n){let r=[];return Ku(e.map(e=>{if(Array.isArray(e)&&typeof e[0]==`function`){let t=e[0],n=Pr(0);return n.on(`change`,t),e.length===1?[n,[0,1]]:e.length===2?[n,[0,1],e[1]]:[n,e[1],e[2]]}return e}),t,n,{spring:rn}).forEach(({keyframes:e,transition:t},n)=>{r.push(...td(n,e,t))}),r}function rd(e){return Array.isArray(e)&&e.some(Array.isArray)}function id(e={}){let{scope:t,reduceMotion:n,skipAnimations:r}=e;function i(e,i,a){let o=[],s,c={};if(n!==void 0&&(c.reduceMotion=n),r!==void 0&&(c.skipAnimations=r),rd(e)){let{onComplete:n,...r}=i||{};typeof n==`function`&&(s=n),o=nd(e,{...c,...r},t)}else{let{onComplete:n,...r}=a||{};typeof n==`function`&&(s=n),o=td(e,i,{...c,...r},t)}let l=new Or(o);return s&&l.finished.then(s),t&&(t.animations.push(l),l.finished.then(()=>{T(t.animations,l)})),l}return i}var ad=Object.assign(id(),{addEffect:Pi,removeEffect:Fi}),od=g(),sd=Du;function cd(e){if(e===void 0)throw ReferenceError(`this hasn't been initialised - super() hasn't been called`);return e}function ld(e,t){e.prototype=Object.create(t.prototype),e.prototype.constructor=e,e.__proto__=t}var ud={autoSleep:120,force3D:`auto`,nullTargetWarn:1,units:{lineHeight:``}},dd={duration:.5,overwrite:!1,delay:0},fd,pd,md,hd=1e8,gd=1/hd,_d=Math.PI*2,vd=_d/4,yd=0,bd=Math.sqrt,xd=Math.cos,X=Math.sin,Sd=function(e){return typeof e==`string`},Cd=function(e){return typeof e==`function`},wd=function(e){return typeof e==`number`},Td=function(e){return e===void 0},Ed=function(e){return typeof e==`object`},Dd=function(e){return e!==!1},Od=function(){return typeof window<`u`},kd=function(e){return Cd(e)||Sd(e)},Ad=typeof ArrayBuffer==`function`&&ArrayBuffer.isView||function(){},jd=Array.isArray,Md=/random\([^)]+\)/g,Nd=/,\s*/g,Pd=/(?:-?\.?\d|\.)+/gi,Fd=/[-+=.]*\d+[.e\-+]*\d*[e\-+]*\d*/g,Id=/[-+=.]*\d+[.e-]*\d*[a-z%]*/g,Ld=/[-+=.]*\d+\.?\d*(?:e-|e\+)?\d*/gi,Rd=/[+-]=-?[.\d]+/,zd=/[^,'"\[\]\s]+/gi,Bd=/^[+\-=e\s\d]*\d+[.\d]*([a-z]*|%)\s*$/i,Vd,Hd,Ud,Wd,Gd={},Kd={},qd,Jd=function(e){return(Kd=Ef(e,Gd))&&Wm},Yd=function(e,t){return console.warn(`Invalid property`,e,`set to`,t,`Missing plugin? gsap.registerPlugin()`)},Xd=function(e,t){return!t&&console.warn(e)},Zd=function(e,t){return e&&(Gd[e]=t)&&Kd&&(Kd[e]=t)||Gd},Qd=function(){return 0},$d={suppressEvents:!0,isStart:!0,kill:!1},ef={suppressEvents:!0,kill:!1},tf={suppressEvents:!0},nf={},rf=[],af={},of,sf={},cf={},lf=30,uf=[],df=``,ff=function(e){var t=e[0],n,r;if(Ed(t)||Cd(t)||(e=[e]),!(n=(t._gsap||{}).harness)){for(r=uf.length;r--&&!uf[r].targetTest(t););n=uf[r]}for(r=e.length;r--;)e[r]&&(e[r]._gsap||(e[r]._gsap=new em(e[r],n)))||e.splice(r,1);return e},pf=function(e){return e._gsap||ff(lp(e))[0]._gsap},mf=function(e,t,n){return(n=e[t])&&Cd(n)?e[t]():Td(n)&&e.getAttribute&&e.getAttribute(t)||n},hf=function(e,t){return(e=e.split(`,`)).forEach(t)||e},gf=function(e){return Math.round(e*1e5)/1e5||0},Z=function(e){return Math.round(e*1e7)/1e7||0},_f=function(e,t){var n=t.charAt(0),r=parseFloat(t.substr(2));return e=parseFloat(e),n===`+`?e+r:n===`-`?e-r:n===`*`?e*r:e/r},vf=function(e,t){for(var n=t.length,r=0;e.indexOf(t[r])<0&&++r<n;);return r<n},yf=function(){var e=rf.length,t=rf.slice(0),n,r;for(af={},rf.length=0,n=0;n<e;n++)r=t[n],r&&r._lazy&&(r.render(r._lazy[0],r._lazy[1],!0)._lazy=0)},bf=function(e){return!!(e._initted||e._startAt||e.add)},xf=function(e,t,n,r){rf.length&&!pd&&yf(),e.render(t,n,r||!!(pd&&t<0&&bf(e))),rf.length&&!pd&&yf()},Sf=function(e){var t=parseFloat(e);return(t||t===0)&&(e+``).match(zd).length<2?t:Sd(e)?e.trim():e},Cf=function(e){return e},wf=function(e,t){for(var n in t)n in e||(e[n]=t[n]);return e},Tf=function(e){return function(t,n){for(var r in n)r in t||r===`duration`&&e||r===`ease`||(t[r]=n[r])}},Ef=function(e,t){for(var n in t)e[n]=t[n];return e},Df=function e(t,n){for(var r in n)r!==`__proto__`&&r!==`constructor`&&r!==`prototype`&&(t[r]=Ed(n[r])?e(t[r]||(t[r]={}),n[r]):n[r]);return t},Of=function(e,t){var n={},r;for(r in e)r in t||(n[r]=e[r]);return n},kf=function(e){var t=e.parent||Vd,n=e.keyframes?Tf(jd(e.keyframes)):wf;if(Dd(e.inherit))for(;t;)n(e,t.vars.defaults),t=t.parent||t._dp;return e},Af=function(e,t){for(var n=e.length,r=n===t.length;r&&n--&&e[n]===t[n];);return n<0},jf=function(e,t,n,r,i){n===void 0&&(n=`_first`),r===void 0&&(r=`_last`);var a=e[r],o;if(i)for(o=t[i];a&&a[i]>o;)a=a._prev;return a?(t._next=a._next,a._next=t):(t._next=e[n],e[n]=t),t._next?t._next._prev=t:e[r]=t,t._prev=a,t.parent=t._dp=e,t},Mf=function(e,t,n,r){n===void 0&&(n=`_first`),r===void 0&&(r=`_last`);var i=t._prev,a=t._next;i?i._next=a:e[n]===t&&(e[n]=a),a?a._prev=i:e[r]===t&&(e[r]=i),t._next=t._prev=t.parent=null},Nf=function(e,t){e.parent&&(!t||e.parent.autoRemoveChildren)&&e.parent.remove&&e.parent.remove(e),e._act=0},Pf=function(e,t){if(e&&(!t||t._end>e._dur||t._start<0))for(var n=e;n;)n._dirty=1,n=n.parent;return e},Ff=function(e){for(var t=e.parent;t&&t.parent;)t._dirty=1,t.totalDuration(),t=t.parent;return e},If=function(e,t,n,r){return e._startAt&&(pd?e._startAt.revert(ef):e.vars.immediateRender&&!e.vars.autoRevert||e._startAt.render(t,!0,r))},Lf=function e(t){return!t||t._ts&&e(t.parent)},Rf=function(e){return e._repeat?zf(e._tTime,e=e.duration()+e._rDelay)*e:0},zf=function(e,t){var n=Math.floor(e=Z(e/t));return e&&n===e?n-1:n},Bf=function(e,t){return(e-t._start)*t._ts+(t._ts>=0?0:t._dirty?t.totalDuration():t._tDur)},Vf=function(e){return e._end=Z(e._start+(e._tDur/Math.abs(e._ts||e._rts||gd)||0))},Hf=function(e,t){var n=e._dp;return n&&n.smoothChildTiming&&e._ts&&(e._start=Z(n._time-(e._ts>0?t/e._ts:((e._dirty?e.totalDuration():e._tDur)-t)/-e._ts)),Vf(e),n._dirty||Pf(n,e)),e},Uf=function(e,t){var n;if((t._time||!t._dur&&t._initted||t._start<e._time&&(t._dur||!t.add))&&(n=Bf(e.rawTime(),t),(!t._dur||rp(0,t.totalDuration(),n)-t._tTime>gd)&&t.render(n,!0)),Pf(e,t)._dp&&e._initted&&e._time>=e._dur&&e._ts){if(e._dur<e.duration())for(n=e;n._dp;)n.rawTime()>=0&&n.totalTime(n._tTime),n=n._dp;e._zTime=-gd}},Wf=function(e,t,n,r){return t.parent&&Nf(t),t._start=Z((wd(n)?n:!n&&Jf(t)&&(!e._last||e._last._start>=e._time)?e._last?e._last._start:e._time:n||e!==Vd?ep(e,n,t):e._time)+t._delay),t._end=Z(t._start+(t.totalDuration()/Math.abs(t.timeScale())||0)),jf(e,t,`_first`,`_last`,e._sort?`_start`:0),Jf(t)||(e._recent=t),r||Uf(e,t),e._ts<0&&Hf(e,e._tTime),e},Gf=function(e,t){return(Gd.ScrollTrigger||Yd(`scrollTrigger`,t))&&Gd.ScrollTrigger.create(t,e)},Kf=function(e,t,n,r,i){if(lm(e,t,i),!e._initted)return 1;if(!n&&e._pt&&!pd&&(e._dur&&e.vars.lazy!==!1||!e._dur&&e.vars.lazy)&&of!==Vp.frame)return rf.push(e),e._lazy=[i,r],1},qf=function e(t){var n=t.parent;return n&&n._ts&&n._initted&&!n._lock&&(n.rawTime()<0||e(n))},Jf=function(e){var t=e.data;return t===`isFromStart`||t===`isStart`},Yf=function(e,t,n,r){var i=e.ratio,a=t<0||!t&&(!e._start&&qf(e)&&(e._initted||!Jf(e))||(e._ts<0||e._dp._ts<0)&&!Jf(e))?0:1,o=e._rDelay,s=0,c,l,u;if(o&&e._repeat&&(s=rp(0,e._tDur,t),l=zf(s,o),e._yoyo&&l&1&&(a=1-a),l!==zf(e._tTime,o)&&(i=1-a,e.vars.repeatRefresh&&e._initted&&e.invalidate())),a!==i||pd||r||e._zTime===gd||!t&&e._zTime){if(!e._initted&&Kf(e,t,r,n,s))return;for(u=e._zTime,e._zTime=t||(n?gd:0),n||=t&&!u,e.ratio=a,e._from&&(a=1-a),e._time=0,e._tTime=s,c=e._pt;c;)c.r(a,c.d),c=c._next;t<0&&If(e,t,n,!0),e._onUpdate&&!n&&Ep(e,`onUpdate`),s&&e._repeat&&!n&&e.parent&&Ep(e,`onRepeat`),(t>=e._tDur||t<0)&&e.ratio===a&&(a&&Nf(e,1),!n&&!pd&&(Ep(e,a?`onComplete`:`onReverseComplete`,!0),e._prom&&e._prom()))}else e._zTime||=t},Xf=function(e,t,n){var r;if(n>t)for(r=e._first;r&&r._start<=n;){if(r.data===`isPause`&&r._start>t)return r;r=r._next}else for(r=e._last;r&&r._start>=n;){if(r.data===`isPause`&&r._start<t)return r;r=r._prev}},Zf=function(e,t,n,r){var i=e._repeat,a=Z(t)||0,o=e._tTime/e._tDur;return o&&!r&&(e._time*=a/e._dur),e._dur=a,e._tDur=i?i<0?1e10:Z(a*(i+1)+e._rDelay*i):a,o>0&&!r&&Hf(e,e._tTime=e._tDur*o),e.parent&&Vf(e),n||Pf(e.parent,e),e},Qf=function(e){return e instanceof nm?Pf(e):Zf(e,e._dur)},$f={_start:0,endTime:Qd,totalDuration:Qd},ep=function e(t,n,r){var i=t.labels,a=t._recent||$f,o=t.duration()>=hd?a.endTime(!1):t._dur,s,c,l;return Sd(n)&&(isNaN(n)||n in i)?(c=n.charAt(0),l=n.substr(-1)===`%`,s=n.indexOf(`=`),c===`<`||c===`>`?(s>=0&&(n=n.replace(/=/,``)),(c===`<`?a._start:a.endTime(a._repeat>=0))+(parseFloat(n.substr(1))||0)*(l?(s<0?a:r).totalDuration()/100:1)):s<0?(n in i||(i[n]=o),i[n]):(c=parseFloat(n.charAt(s-1)+n.substr(s+1)),l&&r&&(c=c/100*(jd(r)?r[0]:r).totalDuration()),s>1?e(t,n.substr(0,s-1),r)+c:o+c)):n==null?o:+n},tp=function(e,t,n){var r=wd(t[1]),i=(r?2:1)+(e<2?0:1),a=t[i],o,s;if(r&&(a.duration=t[1]),a.parent=n,e){for(o=a,s=n;s&&!(`immediateRender`in o);)o=s.vars.defaults||{},s=Dd(s.vars.inherit)&&s.parent;a.immediateRender=Dd(o.immediateRender),e<2?a.runBackwards=1:a.startAt=t[i-1]}return new gm(t[0],a,t[i+1])},np=function(e,t){return e||e===0?t(e):t},rp=function(e,t,n){return n<e?e:n>t?t:n},ip=function(e,t){return!Sd(e)||!(t=Bd.exec(e))?``:t[1]},ap=function(e,t,n){return np(n,function(n){return rp(e,t,n)})},op=[].slice,sp=function(e,t){return e&&Ed(e)&&`length`in e&&(!t&&!e.length||e.length-1 in e&&Ed(e[0]))&&!e.nodeType&&e!==Hd},cp=function(e,t,n){return n===void 0&&(n=[]),e.forEach(function(e){var r;return Sd(e)&&!t||sp(e,1)?(r=n).push.apply(r,lp(e)):n.push(e)})||n},lp=function(e,t,n){return md&&!t&&md.selector?md.selector(e):Sd(e)&&!n&&(Ud||!Hp())?op.call((t||Wd).querySelectorAll(e),0):jd(e)?cp(e,n):sp(e)?op.call(e,0):e?[e]:[]},up=function(e){return e=lp(e)[0]||Xd(`Invalid scope`)||{},function(t){var n=e.current||e.nativeElement||e;return lp(t,n.querySelectorAll?n:n===e?Xd(`Invalid scope`)||Wd.createElement(`div`):e)}},dp=function(e){return e.sort(function(){return .5-Math.random()})},fp=function(e){if(Cd(e))return e;var t=Ed(e)?e:{each:e},n=Yp(t.ease),r=t.from||0,i=parseFloat(t.base)||0,a={},o=r>0&&r<1,s=isNaN(r)||o,c=t.axis,l=r,u=r;return Sd(r)?l=u={center:.5,edges:.5,end:1}[r]||0:!o&&s&&(l=r[0],u=r[1]),function(e,o,d){var f=(d||t).length,p=a[f],m,h,g,_,v,y,b,x,S;if(!p){if(S=t.grid===`auto`?0:(t.grid||[1,hd])[1],!S){for(b=-hd;b<(b=d[S++].getBoundingClientRect().left)&&S<f;);S<f&&S--}for(p=a[f]=[],m=s?Math.min(S,f)*l-.5:r%S,h=S===hd?0:s?f*u/S-.5:r/S|0,b=0,x=hd,y=0;y<f;y++)g=y%S-m,_=h-(y/S|0),p[y]=v=c?Math.abs(c===`y`?_:g):bd(g*g+_*_),v>b&&(b=v),v<x&&(x=v);r===`random`&&dp(p),p.max=b-x,p.min=x,p.v=f=(parseFloat(t.amount)||parseFloat(t.each)*(S>f?f-1:c?c===`y`?f/S:S:Math.max(S,f/S))||0)*(r===`edges`?-1:1),p.b=f<0?i-f:i,p.u=ip(t.amount||t.each)||0,n=n&&f<0?Jp(n):n}return f=(p[e]-p.min)/p.max||0,Z(p.b+(n?n(f):f)*p.v)+p.u}},pp=function(e){var t=10**((e+``).split(`.`)[1]||``).length;return function(n){var r=Z(Math.round(parseFloat(n)/e)*e*t);return(r-r%1)/t+(wd(n)?0:ip(n))}},mp=function(e,t){var n=jd(e),r,i;return!n&&Ed(e)&&(r=n=e.radius||hd,e.values?(e=lp(e.values),(i=!wd(e[0]))&&(r*=r)):e=pp(e.increment)),np(t,n?Cd(e)?function(t){return i=e(t),Math.abs(i-t)<=r?i:t}:function(t){for(var n=parseFloat(i?t.x:t),a=parseFloat(i?t.y:0),o=hd,s=0,c=e.length,l,u;c--;)i?(l=e[c].x-n,u=e[c].y-a,l=l*l+u*u):l=Math.abs(e[c]-n),l<o&&(o=l,s=c);return s=!r||o<=r?e[s]:t,i||s===t||wd(t)?s:s+ip(t)}:pp(e))},hp=function(e,t,n,r){return np(jd(e)?!t:n===!0?!!(n=0):!r,function(){return jd(e)?e[~~(Math.random()*e.length)]:(n||=1e-5)&&(r=n<1?10**((n+``).length-2):1)&&Math.floor(Math.round((e-n/2+Math.random()*(t-e+n*.99))/n)*n*r)/r})},gp=function(){var e=[...arguments];return function(t){return e.reduce(function(e,t){return t(e)},t)}},_p=function(e,t){return function(n){return e(parseFloat(n))+(t||ip(n))}},vp=function(e,t,n){return Cp(e,t,0,1,n)},yp=function(e,t,n){return np(n,function(n){return e[~~t(n)]})},bp=function e(t,n,r){var i=n-t;return jd(t)?yp(t,e(0,t.length),n):np(r,function(e){return(i+(e-t)%i)%i+t})},xp=function e(t,n,r){var i=n-t,a=i*2;return jd(t)?yp(t,e(0,t.length-1),n):np(r,function(e){return e=(a+(e-t)%a)%a||0,t+(e>i?a-e:e)})},Sp=function(e){return e.replace(Md,function(e){var t=e.indexOf(`[`)+1,n=e.substring(t||7,t?e.indexOf(`]`):e.length-1).split(Nd);return hp(t?n:+n[0],t?0:+n[1],+n[2]||1e-5)})},Cp=function(e,t,n,r,i){var a=t-e,o=r-n;return np(i,function(t){return n+((t-e)/a*o||0)})},wp=function e(t,n,r,i){var a=isNaN(t+n)?0:function(e){return(1-e)*t+e*n};if(!a){var o=Sd(t),s={},c,l,u,d,f;if(r===!0&&(i=1)&&(r=null),o)t={p:t},n={p:n};else if(jd(t)&&!jd(n)){for(u=[],d=t.length,f=d-2,l=1;l<d;l++)u.push(e(t[l-1],t[l]));d--,a=function(e){e*=d;var t=Math.min(f,~~e);return u[t](e-t)},r=n}else i||(t=Ef(jd(t)?[]:{},t));if(!u){for(c in n)im.call(s,t,c,`get`,n[c]);a=function(e){return Tm(e,s)||(o?t.p:t)}}}return np(r,a)},Tp=function(e,t,n){var r=e.labels,i=hd,a,o,s;for(a in r)o=r[a]-t,o<0==!!n&&o&&i>(o=Math.abs(o))&&(s=a,i=o);return s},Ep=function(e,t,n){var r=e.vars,i=r[t],a=md,o=e._ctx,s,c,l;if(i)return s=r[t+`Params`],c=r.callbackScope||e,n&&rf.length&&yf(),o&&(md=o),l=s?i.apply(c,s):i.call(c),md=a,l},Dp=function(e){return Nf(e),e.scrollTrigger&&e.scrollTrigger.kill(!!pd),e.progress()<1&&Ep(e,`onInterrupt`),e},Op,kp=[],Ap=function(e){if(e){if(e=!e.name&&e.default||e,Od()||e.headless){var t=e.name,n=Cd(e),r=t&&!n&&e.init?function(){this._props=[]}:e,i={init:Qd,render:Tm,add:im,kill:Dm,modifier:Em,rawVars:0},a={targetTest:0,get:0,getSetter:xm,aliases:{},register:0};if(Hp(),e!==r){if(sf[t])return;wf(r,wf(Of(e,i),a)),Ef(r.prototype,Ef(i,Of(e,a))),sf[r.prop=t]=r,e.targetTest&&(uf.push(r),nf[t]=1),t=(t===`css`?`CSS`:t.charAt(0).toUpperCase()+t.substr(1))+`Plugin`}Zd(t,r),e.register&&e.register(Wm,r,Am)}else kp.push(e)}},jp=255,Mp={aqua:[0,jp,jp],lime:[0,jp,0],silver:[192,192,192],black:[0,0,0],maroon:[128,0,0],teal:[0,128,128],blue:[0,0,jp],navy:[0,0,128],white:[jp,jp,jp],olive:[128,128,0],yellow:[jp,jp,0],orange:[jp,165,0],gray:[128,128,128],purple:[128,0,128],green:[0,128,0],red:[jp,0,0],pink:[jp,192,203],cyan:[0,jp,jp],transparent:[jp,jp,jp,0]},Np=function(e,t,n){return e+=e<0?1:e>1?-1:0,(e*6<1?t+(n-t)*e*6:e<.5?n:e*3<2?t+(n-t)*(2/3-e)*6:t)*jp+.5|0},Pp=function(e,t,n){var r=e?wd(e)?[e>>16,e>>8&jp,e&jp]:0:Mp.black,i,a,o,s,c,l,u,d,f,p;if(!r){if(e.substr(-1)===`,`&&(e=e.substr(0,e.length-1)),Mp[e])r=Mp[e];else if(e.charAt(0)===`#`){if(e.length<6&&(i=e.charAt(1),a=e.charAt(2),o=e.charAt(3),e=`#`+i+i+a+a+o+o+(e.length===5?e.charAt(4)+e.charAt(4):``)),e.length===9)return r=parseInt(e.substr(1,6),16),[r>>16,r>>8&jp,r&jp,parseInt(e.substr(7),16)/255];e=parseInt(e.substr(1),16),r=[e>>16,e>>8&jp,e&jp]}else if(e.substr(0,3)===`hsl`){if(r=p=e.match(Pd),!t)s=r[0]%360/360,c=r[1]/100,l=r[2]/100,a=l<=.5?l*(c+1):l+c-l*c,i=l*2-a,r.length>3&&(r[3]*=1),r[0]=Np(s+1/3,i,a),r[1]=Np(s,i,a),r[2]=Np(s-1/3,i,a);else if(~e.indexOf(`=`))return r=e.match(Fd),n&&r.length<4&&(r[3]=1),r}else r=e.match(Pd)||Mp.transparent;r=r.map(Number)}return t&&!p&&(i=r[0]/jp,a=r[1]/jp,o=r[2]/jp,u=Math.max(i,a,o),d=Math.min(i,a,o),l=(u+d)/2,u===d?s=c=0:(f=u-d,c=l>.5?f/(2-u-d):f/(u+d),s=u===i?(a-o)/f+(a<o?6:0):u===a?(o-i)/f+2:(i-a)/f+4,s*=60),r[0]=~~(s+.5),r[1]=~~(c*100+.5),r[2]=~~(l*100+.5)),n&&r.length<4&&(r[3]=1),r},Fp=function(e){var t=[],n=[],r=-1;return e.split(Lp).forEach(function(e){var i=e.match(Id)||[];t.push.apply(t,i),n.push(r+=i.length+1)}),t.c=n,t},Ip=function(e,t,n){var r=``,i=(e+r).match(Lp),a=t?`hsla(`:`rgba(`,o=0,s,c,l,u;if(!i)return e;if(i=i.map(function(e){return(e=Pp(e,t,1))&&a+(t?e[0]+`,`+e[1]+`%,`+e[2]+`%,`+e[3]:e.join(`,`))+`)`}),n&&(l=Fp(e),s=n.c,s.join(r)!==l.c.join(r)))for(c=e.replace(Lp,`1`).split(Id),u=c.length-1;o<u;o++)r+=c[o]+(~s.indexOf(o)?i.shift()||a+`0,0,0,0)`:(l.length?l:i.length?i:n).shift());if(!c)for(c=e.split(Lp),u=c.length-1;o<u;o++)r+=c[o]+i[o];return r+c[u]},Lp=function(){var e=`(?:\\b(?:(?:rgb|rgba|hsl|hsla)\\(.+?\\))|\\B#(?:[0-9a-f]{3,4}){1,2}\\b`,t;for(t in Mp)e+=`|`+t+`\\b`;return RegExp(e+`)`,`gi`)}(),Rp=/hsl[a]?\(/,zp=function(e){var t=e.join(` `),n;if(Lp.lastIndex=0,Lp.test(t))return n=Rp.test(t),e[1]=Ip(e[1],n),e[0]=Ip(e[0],n,Fp(e[1])),!0},Bp,Vp=function(){var e=Date.now,t=500,n=33,r=e(),i=r,a=1e3/240,o=a,s=[],c,l,u,d,f,p,m=function u(m){var h=e()-i,g=m===!0,_,v,y,b;if((h>t||h<0)&&(r+=h-n),i+=h,y=i-r,_=y-o,(_>0||g)&&(b=++d.frame,f=y-d.time*1e3,d.time=y/=1e3,o+=_+(_>=a?0:a-_),v=1),g||(c=l(u)),v)for(p=0;p<s.length;p++)s[p](y,f,b,m)};return d={time:0,frame:0,tick:function(){m(!0)},deltaRatio:function(e){return f/(1e3/(e||60))},wake:function(){qd&&(!Ud&&Od()&&(Hd=Ud=window,Wd=Hd.document||{},Gd.gsap=Wm,(Hd.gsapVersions||(Hd.gsapVersions=[])).push(Wm.version),Jd(Kd||Hd.GreenSockGlobals||!Hd.gsap&&Hd||{}),kp.forEach(Ap)),u=typeof requestAnimationFrame<`u`&&requestAnimationFrame,c&&d.sleep(),l=u||function(e){return setTimeout(e,o-d.time*1e3+1|0)},Bp=1,m(2))},sleep:function(){(u?cancelAnimationFrame:clearTimeout)(c),Bp=0,l=Qd},lagSmoothing:function(e,r){t=e||1/0,n=Math.min(r||33,t)},fps:function(e){a=1e3/(e||240),o=d.time*1e3+a},add:function(e,t,n){var r=t?function(t,n,i,a){e(t,n,i,a),d.remove(r)}:e;return d.remove(e),s[n?`unshift`:`push`](r),Hp(),r},remove:function(e,t){~(t=s.indexOf(e))&&s.splice(t,1)&&p>=t&&p--},_listeners:s},d}(),Hp=function(){return!Bp&&Vp.wake()},Q={},Up=/^[\d.\-M][\d.\-,\s]/,Wp=/["']/g,Gp=function(e){for(var t={},n=e.substr(1,e.length-3).split(`:`),r=n[0],i=1,a=n.length,o,s,c;i<a;i++)s=n[i],o=i===a-1?s.length:s.lastIndexOf(`,`),c=s.substr(0,o),t[r]=isNaN(c)?c.replace(Wp,``).trim():+c,r=s.substr(o+1).trim();return t},Kp=function(e){var t=e.indexOf(`(`)+1,n=e.indexOf(`)`),r=e.indexOf(`(`,t);return e.substring(t,~r&&r<n?e.indexOf(`)`,n+1):n)},qp=function(e){var t=(e+``).split(`(`),n=Q[t[0]];return n&&t.length>1&&n.config?n.config.apply(null,~e.indexOf(`{`)?[Gp(t[1])]:Kp(e).split(`,`).map(Sf)):Q._CE&&Up.test(e)?Q._CE(``,e):n},Jp=function(e){return function(t){return 1-e(1-t)}},Yp=function(e,t){return e&&(Cd(e)?e:Q[e]||qp(e))||t},Xp=function(e,t,n,r){n===void 0&&(n=function(e){return 1-t(1-e)}),r===void 0&&(r=function(e){return e<.5?t(e*2)/2:1-t((1-e)*2)/2});var i={easeIn:t,easeOut:n,easeInOut:r},a;return hf(e,function(e){for(var t in Q[e]=Gd[e]=i,Q[a=e.toLowerCase()]=n,i)Q[a+(t===`easeIn`?`.in`:t===`easeOut`?`.out`:`.inOut`)]=Q[e+`.`+t]=i[t]}),i},Zp=function(e){return function(t){return t<.5?(1-e(1-t*2))/2:.5+e((t-.5)*2)/2}},Qp=function e(t,n,r){var i=n>=1?n:1,a=(r||(t?.3:.45))/(n<1?n:1),o=a/_d*(Math.asin(1/i)||0),s=function(e){return e===1?1:i*2**(-10*e)*X((e-o)*a)+1},c=t===`out`?s:t===`in`?function(e){return 1-s(1-e)}:Zp(s);return a=_d/a,c.config=function(n,r){return e(t,n,r)},c},$p=function e(t,n){n===void 0&&(n=1.70158);var r=function(e){return e?--e*e*((n+1)*e+n)+1:0},i=t===`out`?r:t===`in`?function(e){return 1-r(1-e)}:Zp(r);return i.config=function(n){return e(t,n)},i};hf(`Linear,Quad,Cubic,Quart,Quint,Strong`,function(e,t){var n=t<5?t+1:t;Xp(e+`,Power`+(n-1),t?function(e){return e**+n}:function(e){return e},function(e){return 1-(1-e)**n},function(e){return e<.5?(e*2)**n/2:1-((1-e)*2)**n/2})}),Q.Linear.easeNone=Q.none=Q.Linear.easeIn,Xp(`Elastic`,Qp(`in`),Qp(`out`),Qp()),(function(e,t){var n=1/t,r=2*n,i=2.5*n,a=function(a){return a<n?e*a*a:a<r?e*(a-1.5/t)**2+.75:a<i?e*(a-=2.25/t)*a+.9375:e*(a-2.625/t)**2+.984375};Xp(`Bounce`,function(e){return 1-a(1-e)},a)})(7.5625,2.75),Xp(`Expo`,function(e){return 2**(10*(e-1))*e+e*e*e*e*e*e*(1-e)}),Xp(`Circ`,function(e){return-(bd(1-e*e)-1)}),Xp(`Sine`,function(e){return e===1?1:-xd(e*vd)+1}),Xp(`Back`,$p(`in`),$p(`out`),$p()),Q.SteppedEase=Q.steps=Gd.SteppedEase={config:function(e,t){e===void 0&&(e=1);var n=1/e,r=e+ +!t,i=+!!t,a=1-gd;return function(e){return((r*rp(0,a,e)|0)+i)*n}}},dd.ease=Q[`quad.out`],hf(`onComplete,onUpdate,onStart,onRepeat,onReverseComplete,onInterrupt`,function(e){return df+=e+`,`+e+`Params,`});var em=function(e,t){this.id=yd++,e._gsap=this,this.target=e,this.harness=t,this.get=t?t.get:mf,this.set=t?t.getSetter:xm},tm=function(){function e(e){this.vars=e,this._delay=+e.delay||0,(this._repeat=e.repeat===1/0?-2:e.repeat||0)&&(this._rDelay=e.repeatDelay||0,this._yoyo=!!e.yoyo||!!e.yoyoEase),this._ts=1,Zf(this,+e.duration,1,1),this.data=e.data,md&&(this._ctx=md,md.data.push(this)),Bp||Vp.wake()}var t=e.prototype;return t.delay=function(e){return e||e===0?(this.parent&&this.parent.smoothChildTiming&&this.startTime(this._start+e-this._delay),this._delay=e,this):this._delay},t.duration=function(e){return arguments.length?this.totalDuration(this._repeat>0?e+(e+this._rDelay)*this._repeat:e):this.totalDuration()&&this._dur},t.totalDuration=function(e){return arguments.length?(this._dirty=0,Zf(this,this._repeat<0?e:(e-this._repeat*this._rDelay)/(this._repeat+1))):this._tDur},t.totalTime=function(e,t){if(Hp(),!arguments.length)return this._tTime;var n=this._dp;if(n&&n.smoothChildTiming&&this._ts){for(Hf(this,e),!n._dp||n.parent||Uf(n,this);n&&n.parent;)n.parent._time!==n._start+(n._ts>=0?n._tTime/n._ts:(n.totalDuration()-n._tTime)/-n._ts)&&n.totalTime(n._tTime,!0),n=n.parent;!this.parent&&this._dp.autoRemoveChildren&&(this._ts>0&&e<this._tDur||this._ts<0&&e>0||!this._tDur&&!e)&&Wf(this._dp,this,this._start-this._delay)}return(this._tTime!==e||!this._dur&&!t||this._initted&&Math.abs(this._zTime)===gd||!this._initted&&this._dur&&e||!e&&!this._initted&&(this.add||this._ptLookup))&&(this._ts||(this._pTime=e),xf(this,e,t)),this},t.time=function(e,t){return arguments.length?this.totalTime(Math.min(this.totalDuration(),e+Rf(this))%(this._dur+this._rDelay)||(e?this._dur:0),t):this._time},t.totalProgress=function(e,t){return arguments.length?this.totalTime(this.totalDuration()*e,t):this.totalDuration()?Math.min(1,this._tTime/this._tDur):this.rawTime()>=0&&this._initted?1:0},t.progress=function(e,t){return arguments.length?this.totalTime(this.duration()*(this._yoyo&&!(this.iteration()&1)?1-e:e)+Rf(this),t):this.duration()?Math.min(1,this._time/this._dur):+(this.rawTime()>0)},t.iteration=function(e,t){var n=this.duration()+this._rDelay;return arguments.length?this.totalTime(this._time+(e-1)*n,t):this._repeat?zf(this._tTime,n)+1:1},t.timeScale=function(e,t){if(!arguments.length)return this._rts===-gd?0:this._rts;if(this._rts===e)return this;var n=this.parent&&this._ts?Bf(this.parent._time,this):this._tTime,r=this._rts<0;this._rts=+e||0,this._ts=this._ps||e===-gd?0:this._rts;var i=this.totalDuration();return(r!==this._rts<0||n>0&&n<i)&&this.totalTime(rp(-Math.abs(this._delay),i,n),t!==!1),Vf(this),Ff(this)},t.paused=function(e){if(!arguments.length)return this._ps;if(this._ps!==e){if(this._ps=e,e)this._pTime=this._tTime||Math.max(-this._delay,this.rawTime()),this._ts=this._act=0;else{Hp(),this._ts=this._rts;var t=this.parent&&!this.parent.smoothChildTiming?this.rawTime():this._tTime||this._pTime,n=this.progress()===1&&Math.abs(this._zTime)!==gd,r;if(n)for(this._tTime-=gd,r=this._first;r;){if(!r._dur&&r._zTime<0&&r._ts&&r._start<=t+gd){n=!1;break}r=r._next}this.totalTime(t,n)}}return this},t.startTime=function(e){if(arguments.length){this._start=Z(e);var t=this.parent||this._dp;return t&&(t._sort||!this.parent)&&Wf(t,this,this._start-this._delay),this}return this._start},t.endTime=function(e){return this._start+(Dd(e)?this.totalDuration():this.duration())/Math.abs(this._ts||1)},t.rawTime=function(e){var t=this.parent||this._dp;return t?e&&(!this._ts||this._repeat&&this._time&&this.totalProgress()<1)?this._tTime%(this._dur+this._rDelay):this._ts?Bf(t.rawTime(e),this):this._tTime:this._tTime},t.revert=function(e){e===void 0&&(e=tf);var t=pd;return pd=e,bf(this)&&(this.timeline&&this.timeline.revert(e),this.totalTime(-.01,e.suppressEvents)),this.data!==`nested`&&e.kill!==!1&&this.kill(),pd=t,this},t.globalTime=function(e){for(var t=this,n=arguments.length?e:t.rawTime();t;)n=t._start+n/(Math.abs(t._ts)||1),t=t._dp;return!this.parent&&this._sat?this._sat.globalTime(e):n},t.repeat=function(e){return arguments.length?(this._repeat=e===1/0?-2:e,Qf(this)):this._repeat===-2?1/0:this._repeat},t.repeatDelay=function(e){if(arguments.length){var t=this._time;return this._rDelay=e,Qf(this),t?this.time(t):this}return this._rDelay},t.yoyo=function(e){return arguments.length?(this._yoyo=e,this):this._yoyo},t.seek=function(e,t){return this.totalTime(ep(this,e),Dd(t))},t.restart=function(e,t){return this.play().totalTime(e?-this._delay:0,Dd(t)),this._dur||(this._zTime=-gd),this},t.play=function(e,t){return e!=null&&this.seek(e,t),this.reversed(!1).paused(!1)},t.reverse=function(e,t){return e!=null&&this.seek(e||this.totalDuration(),t),this.reversed(!0).paused(!1)},t.pause=function(e,t){return e!=null&&this.seek(e,t),this.paused(!0)},t.resume=function(){return this.paused(!1)},t.reversed=function(e){return arguments.length?(!!e!==this.reversed()&&this.timeScale(-this._rts||(e?-gd:0)),this):this._rts<0},t.invalidate=function(){return this._initted=this._act=0,this._zTime=-gd,this},t.isActive=function(){var e=this.parent||this._dp,t=this._start,n;return!!(!e||this._ts&&this._initted&&e.isActive()&&(n=e.rawTime(!0))>=t&&n<this.endTime(!0)-gd)},t.eventCallback=function(e,t,n){var r=this.vars;return arguments.length>1?(t?(r[e]=t,n&&(r[e+`Params`]=n),e===`onUpdate`&&(this._onUpdate=t)):delete r[e],this):r[e]},t.then=function(e){var t=this,n=t._prom;return new Promise(function(r){var i=Cd(e)?e:Cf,a=function(){var e=t.then;t.then=null,n&&n(),Cd(i)&&(i=i(t))&&(i.then||i===t)&&(t.then=e),r(i),t.then=e};t._initted&&t.totalProgress()===1&&t._ts>=0||!t._tTime&&t._ts<0?a():t._prom=a})},t.kill=function(){Dp(this)},e}();wf(tm.prototype,{_time:0,_start:0,_end:0,_tTime:0,_tDur:0,_dirty:0,_repeat:0,_yoyo:!1,parent:null,_initted:!1,_rDelay:0,_ts:1,_dp:0,ratio:0,_zTime:-gd,_prom:0,_ps:!1,_rts:1});var nm=function(e){ld(t,e);function t(t,n){var r;return t===void 0&&(t={}),r=e.call(this,t)||this,r.labels={},r.smoothChildTiming=!!t.smoothChildTiming,r.autoRemoveChildren=!!t.autoRemoveChildren,r._sort=Dd(t.sortChildren),Vd&&Wf(t.parent||Vd,cd(r),n),t.reversed&&r.reverse(),t.paused&&r.paused(!0),t.scrollTrigger&&Gf(cd(r),t.scrollTrigger),r}var n=t.prototype;return n.to=function(e,t,n){return tp(0,arguments,this),this},n.from=function(e,t,n){return tp(1,arguments,this),this},n.fromTo=function(e,t,n,r){return tp(2,arguments,this),this},n.set=function(e,t,n){return t.duration=0,t.parent=this,kf(t).repeatDelay||(t.repeat=0),t.immediateRender=!!t.immediateRender,new gm(e,t,ep(this,n),1),this},n.call=function(e,t,n){return Wf(this,gm.delayedCall(0,e,t),n)},n.staggerTo=function(e,t,n,r,i,a,o){return n.duration=t,n.stagger=n.stagger||r,n.onComplete=a,n.onCompleteParams=o,n.parent=this,new gm(e,n,ep(this,i)),this},n.staggerFrom=function(e,t,n,r,i,a,o){return n.runBackwards=1,kf(n).immediateRender=Dd(n.immediateRender),this.staggerTo(e,t,n,r,i,a,o)},n.staggerFromTo=function(e,t,n,r,i,a,o,s){return r.startAt=n,kf(r).immediateRender=Dd(r.immediateRender),this.staggerTo(e,t,r,i,a,o,s)},n.render=function(e,t,n){var r=this._time,i=this._dirty?this.totalDuration():this._tDur,a=this._dur,o=e<=0?0:Z(e),s=this._zTime<0!=e<0&&(this._initted||!a),c,l,u,d,f,p,m,h,g,_,v,y;if(this!==Vd&&o>i&&e>=0&&(o=i),o!==this._tTime||n||s){if(r!==this._time&&a&&(o+=this._time-r,e+=this._time-r),c=o,g=this._start,h=this._ts,p=!h,s&&(a||(r=this._zTime),(e||!t)&&(this._zTime=e)),this._repeat){if(v=this._yoyo,f=a+this._rDelay,this._repeat<-1&&e<0)return this.totalTime(f*100+e,t,n);if(c=Z(o%f),o===i?(d=this._repeat,c=a):(_=Z(o/f),d=~~_,d&&d===_&&(c=a,d--),c>a&&(c=a)),_=zf(this._tTime,f),!r&&this._tTime&&_!==d&&this._tTime-_*f-this._dur<=0&&(_=d),v&&d&1&&(c=a-c,y=1),d!==_&&!this._lock){var b=v&&_&1,x=b===(v&&d&1);if(d<_&&(b=!b),r=b?0:o%a?a:o,this._lock=1,this.render(r||(y?0:Z(d*f)),t,!a)._lock=0,this._tTime=o,!t&&this.parent&&Ep(this,`onRepeat`),this.vars.repeatRefresh&&!y&&(this.invalidate()._lock=1,_=d),r&&r!==this._time||p!==!this._ts||this.vars.onRepeat&&!this.parent&&!this._act||(a=this._dur,i=this._tDur,x&&(this._lock=2,r=b?a:-1e-4,this.render(r,!0),this.vars.repeatRefresh&&!y&&this.invalidate()),this._lock=0,!this._ts&&!p))return this}}if(this._hasPause&&!this._forcing&&this._lock<2&&(m=Xf(this,Z(r),Z(c)),m&&(o-=c-(c=m._start))),this._tTime=o,this._time=c,this._act=!!h,this._initted||(this._onUpdate=this.vars.onUpdate,this._initted=1,this._zTime=e,r=0),!r&&o&&a&&!t&&!_&&(Ep(this,`onStart`),this._tTime!==o))return this;if(c>=r&&e>=0)for(l=this._first;l;){if(u=l._next,(l._act||c>=l._start)&&l._ts&&m!==l){if(l.parent!==this)return this.render(e,t,n);if(l.render(l._ts>0?(c-l._start)*l._ts:(l._dirty?l.totalDuration():l._tDur)+(c-l._start)*l._ts,t,n),c!==this._time||!this._ts&&!p){m=0,u&&(o+=this._zTime=-gd);break}}l=u}else{l=this._last;for(var S=e<0?e:c;l;){if(u=l._prev,(l._act||S<=l._end)&&l._ts&&m!==l){if(l.parent!==this)return this.render(e,t,n);if(l.render(l._ts>0?(S-l._start)*l._ts:(l._dirty?l.totalDuration():l._tDur)+(S-l._start)*l._ts,t,n||pd&&bf(l)),c!==this._time||!this._ts&&!p){m=0,u&&(o+=this._zTime=S?-gd:gd);break}}l=u}}if(m&&!t&&(this.pause(),m.render(c>=r?0:-gd)._zTime=c>=r?1:-1,this._ts))return this._start=g,Vf(this),this.render(e,t,n);this._onUpdate&&!t&&Ep(this,`onUpdate`,!0),(o===i&&this._tTime>=this.totalDuration()||!o&&r)&&(g===this._start||Math.abs(h)!==Math.abs(this._ts))&&(this._lock||((e||!a)&&(o===i&&this._ts>0||!o&&this._ts<0)&&Nf(this,1),!t&&!(e<0&&!r)&&(o||r||!i)&&(Ep(this,o===i&&e>=0?`onComplete`:`onReverseComplete`,!0),this._prom&&!(o<i&&this.timeScale()>0)&&this._prom())))}return this},n.add=function(e,t){var n=this;if(wd(t)||(t=ep(this,t,e)),!(e instanceof tm)){if(jd(e))return e.forEach(function(e){return n.add(e,t)}),this;if(Sd(e))return this.addLabel(e,t);if(Cd(e))e=gm.delayedCall(0,e);else return this}return this===e?this:Wf(this,e,t)},n.getChildren=function(e,t,n,r){e===void 0&&(e=!0),t===void 0&&(t=!0),n===void 0&&(n=!0),r===void 0&&(r=-hd);for(var i=[],a=this._first;a;)a._start>=r&&(a instanceof gm?t&&i.push(a):(n&&i.push(a),e&&i.push.apply(i,a.getChildren(!0,t,n)))),a=a._next;return i},n.getById=function(e){for(var t=this.getChildren(1,1,1),n=t.length;n--;)if(t[n].vars.id===e)return t[n]},n.remove=function(e){return Sd(e)?this.removeLabel(e):Cd(e)?this.killTweensOf(e):(e.parent===this&&Mf(this,e),e===this._recent&&(this._recent=this._last),Pf(this))},n.totalTime=function(t,n){return arguments.length?(this._forcing=1,!this._dp&&this._ts&&(this._start=Z(Vp.time-(this._ts>0?t/this._ts:(this.totalDuration()-t)/-this._ts))),e.prototype.totalTime.call(this,t,n),this._forcing=0,this):this._tTime},n.addLabel=function(e,t){return this.labels[e]=ep(this,t),this},n.removeLabel=function(e){return delete this.labels[e],this},n.addPause=function(e,t,n){var r=gm.delayedCall(0,t||Qd,n);return r.data=`isPause`,this._hasPause=1,Wf(this,r,ep(this,e))},n.removePause=function(e){var t=this._first;for(e=ep(this,e);t;)t._start===e&&t.data===`isPause`&&Nf(t),t=t._next},n.killTweensOf=function(e,t,n){for(var r=this.getTweensOf(e,n),i=r.length;i--;)sm!==r[i]&&r[i].kill(e,t);return this},n.getTweensOf=function(e,t){for(var n=[],r=lp(e),i=this._first,a=wd(t),o;i;)i instanceof gm?vf(i._targets,r)&&(a?(!sm||i._initted&&i._ts)&&i.globalTime(0)<=t&&i.globalTime(i.totalDuration())>t:!t||i.isActive())&&n.push(i):(o=i.getTweensOf(r,t)).length&&n.push.apply(n,o),i=i._next;return n},n.tweenTo=function(e,t){t||={};var n=this,r=ep(n,e),i=t,a=i.startAt,o=i.onStart,s=i.onStartParams,c=i.immediateRender,l,u=gm.to(n,wf({ease:t.ease||`none`,lazy:!1,immediateRender:!1,time:r,overwrite:`auto`,duration:t.duration||Math.abs((r-(a&&`time`in a?a.time:n._time))/n.timeScale())||gd,onStart:function(){if(n.pause(),!l){var e=t.duration||Math.abs((r-(a&&`time`in a?a.time:n._time))/n.timeScale());u._dur!==e&&Zf(u,e,0,1).render(u._time,!0,!0),l=1}o&&o.apply(u,s||[])}},t));return c?u.render(0):u},n.tweenFromTo=function(e,t,n){return this.tweenTo(t,wf({startAt:{time:ep(this,e)}},n))},n.recent=function(){return this._recent},n.nextLabel=function(e){return e===void 0&&(e=this._time),Tp(this,ep(this,e))},n.previousLabel=function(e){return e===void 0&&(e=this._time),Tp(this,ep(this,e),1)},n.currentLabel=function(e){return arguments.length?this.seek(e,!0):this.previousLabel(this._time+gd)},n.shiftChildren=function(e,t,n){n===void 0&&(n=0);var r=this._first,i=this.labels,a;for(e=Z(e);r;)r._start>=n&&(r._start+=e,r._end+=e),r=r._next;if(t)for(a in i)i[a]>=n&&(i[a]+=e);return Pf(this)},n.invalidate=function(t){var n=this._first;for(this._lock=0;n;)n.invalidate(t),n=n._next;return e.prototype.invalidate.call(this,t)},n.clear=function(e){e===void 0&&(e=!0);for(var t=this._first,n;t;)n=t._next,this.remove(t),t=n;return this._dp&&(this._time=this._tTime=this._pTime=0),e&&(this.labels={}),Pf(this)},n.totalDuration=function(e){var t=0,n=this,r=n._last,i=hd,a,o,s;if(arguments.length)return n.timeScale((n._repeat<0?n.duration():n.totalDuration())/(n.reversed()?-e:e));if(n._dirty){for(s=n.parent;r;)a=r._prev,r._dirty&&r.totalDuration(),o=r._start,o>i&&n._sort&&r._ts&&!n._lock?(n._lock=1,Wf(n,r,o-r._delay,1)._lock=0):i=o,o<0&&r._ts&&(t-=o,(!s&&!n._dp||s&&s.smoothChildTiming)&&(n._start+=Z(o/n._ts),n._time-=o,n._tTime-=o),n.shiftChildren(-o,!1,-1/0),i=0),r._end>t&&r._ts&&(t=r._end),r=a;Zf(n,n===Vd&&n._time>t?n._time:t,1,1),n._dirty=0}return n._tDur},t.updateRoot=function(e){if(Vd._ts&&(xf(Vd,Bf(e,Vd)),of=Vp.frame),Vp.frame>=lf){lf+=ud.autoSleep||120;var t=Vd._first;if((!t||!t._ts)&&ud.autoSleep&&Vp._listeners.length<2){for(;t&&!t._ts;)t=t._next;t||Vp.sleep()}}},t}(tm);wf(nm.prototype,{_lock:0,_hasPause:0,_forcing:0});var rm=function(e,t,n,r,i,a,o){var s=new Am(this._pt,e,t,0,1,wm,null,i),c=0,l=0,u,d,f,p,m,h,g,_;for(s.b=n,s.e=r,n+=``,r+=``,(g=~r.indexOf(`random(`))&&(r=Sp(r)),a&&(_=[n,r],a(_,e,t),n=_[0],r=_[1]),d=n.match(Ld)||[];u=Ld.exec(r);)p=u[0],m=r.substring(c,u.index),f?f=(f+1)%5:m.substr(-5)===`rgba(`&&(f=1),p!==d[l++]&&(h=parseFloat(d[l-1])||0,s._pt={_next:s._pt,p:m||l===1?m:`,`,s:h,c:p.charAt(1)===`=`?_f(h,p)-h:parseFloat(p)-h,m:f&&f<4?Math.round:0},c=Ld.lastIndex);return s.c=c<r.length?r.substring(c,r.length):``,s.fp=o,(Rd.test(r)||g)&&(s.e=0),this._pt=s,s},im=function(e,t,n,r,i,a,o,s,c,l){Cd(r)&&(r=r(i||0,e,a));var u=e[t],d=n===`get`?Cd(u)?c?e[t.indexOf(`set`)||!Cd(e[`get`+t.substr(3)])?t:`get`+t.substr(3)](c):e[t]():u:n,f=Cd(u)?c?ym:vm:_m,p;if(Sd(r)&&(~r.indexOf(`random(`)&&(r=Sp(r)),r.charAt(1)===`=`&&(p=_f(d,r)+(ip(d)||0),(p||p===0)&&(r=p))),!l||d!==r||cm)return!isNaN(d*r)&&r!==``?(p=new Am(this._pt,e,t,+d||0,r-(d||0),typeof u==`boolean`?Cm:Sm,0,f),c&&(p.fp=c),o&&p.modifier(o,this,e),this._pt=p):(!u&&!(t in e)&&Yd(t,r),rm.call(this,e,t,d,r,f,s||ud.stringFilter,c))},am=function(e,t,n,r,i){if(Cd(e)&&(e=pm(e,i,t,n,r)),!Ed(e)||e.style&&e.nodeType||jd(e)||Ad(e))return Sd(e)?pm(e,i,t,n,r):e;var a={},o;for(o in e)a[o]=pm(e[o],i,t,n,r);return a},om=function(e,t,n,r,i,a){var o,s,c,l;if(sf[e]&&(o=new sf[e]).init(i,o.rawVars?t[e]:am(t[e],r,i,a,n),n,r,a)!==!1&&(n._pt=s=new Am(n._pt,i,e,0,1,o.render,o,0,o.priority),n!==Op))for(c=n._ptLookup[n._targets.indexOf(i)],l=o._props.length;l--;)c[o._props[l]]=s;return o},sm,cm,lm=function e(t,n,r){var i=t.vars,a=i.ease,o=i.startAt,s=i.immediateRender,c=i.lazy,l=i.onUpdate,u=i.runBackwards,d=i.yoyoEase,f=i.keyframes,p=i.autoRevert,m=t._dur,h=t._startAt,g=t._targets,_=t.parent,v=_&&_.data===`nested`?_.vars.targets:g,y=t._overwrite===`auto`&&!fd,b=t.timeline,x=i.easeReverse||d,S,C,w,T,E,D,O,k,A,j,M,N,ee;if(b&&(!f||!a)&&(a=`none`),t._ease=Yp(a,dd.ease),t._rEase=x&&(Yp(x)||t._ease),t._from=!b&&!!i.runBackwards,t._from&&(t.ratio=1),!b||f&&!i.stagger){if(k=g[0]?pf(g[0]).harness:0,N=k&&i[k.prop],S=Of(i,nf),h&&(h._zTime<0&&h.progress(1),n<0&&u&&s&&!p?h.render(-1,!0):h.revert(u&&m?ef:$d),h._lazy=0),o){if(Nf(t._startAt=gm.set(g,wf({data:`isStart`,overwrite:!1,parent:_,immediateRender:!0,lazy:!h&&Dd(c),startAt:null,delay:0,onUpdate:l&&function(){return Ep(t,`onUpdate`)},stagger:0},o))),t._startAt._dp=0,t._startAt._sat=t,n<0&&(pd||!s&&!p)&&t._startAt.revert(ef),s&&m&&n<=0&&r<=0){n&&(t._zTime=n);return}}else if(u&&m&&!h){if(n&&(s=!1),w=wf({overwrite:!1,data:`isFromStart`,lazy:s&&!h&&Dd(c),immediateRender:s,stagger:0,parent:_},S),N&&(w[k.prop]=N),Nf(t._startAt=gm.set(g,w)),t._startAt._dp=0,t._startAt._sat=t,n<0&&(pd?t._startAt.revert(ef):t._startAt.render(-1,!0)),t._zTime=n,!s)e(t._startAt,gd,gd);else if(!n)return}for(t._pt=t._ptCache=0,c=m&&Dd(c)||c&&!m,C=0;C<g.length;C++){if(E=g[C],O=E._gsap||ff(g)[C]._gsap,t._ptLookup[C]=j={},af[O.id]&&rf.length&&yf(),M=v===g?C:v.indexOf(E),k&&(A=new k).init(E,N||S,t,M,v)!==!1&&(t._pt=T=new Am(t._pt,E,A.name,0,1,A.render,A,0,A.priority),A._props.forEach(function(e){j[e]=T}),A.priority&&(D=1)),!k||N)for(w in S)sf[w]&&(A=om(w,S,t,M,E,v))?A.priority&&(D=1):j[w]=T=im.call(t,E,w,`get`,S[w],M,v,0,i.stringFilter);t._op&&t._op[C]&&t.kill(E,t._op[C]),y&&t._pt&&(sm=t,Vd.killTweensOf(E,j,t.globalTime(n)),ee=!t.parent,sm=0),t._pt&&c&&(af[O.id]=1)}D&&km(t),t._onInit&&t._onInit(t)}t._onUpdate=l,t._initted=(!t._op||t._pt)&&!ee,f&&n<=0&&b.render(hd,!0,!0)},um=function(e,t,n,r,i,a,o,s){var c=(e._pt&&e._ptCache||(e._ptCache={}))[t],l,u,d,f;if(!c)for(c=e._ptCache[t]=[],d=e._ptLookup,f=e._targets.length;f--;){if(l=d[f][t],l&&l.d&&l.d._pt)for(l=l.d._pt;l&&l.p!==t&&l.fp!==t;)l=l._next;if(!l)return cm=1,e.vars[t]=`+=0`,lm(e,o),cm=0,s?Xd(t+` not eligible for reset. Try splitting into individual properties`):1;c.push(l)}for(f=c.length;f--;)u=c[f],l=u._pt||u,l.s=(r||r===0)&&!i?r:l.s+(r||0)+a*l.c,l.c=n-l.s,u.e&&(u.e=gf(n)+ip(u.e)),u.b&&(u.b=l.s+ip(u.b))},dm=function(e,t){var n=e[0]?pf(e[0]).harness:0,r=n&&n.aliases,i,a,o,s;if(!r)return t;for(a in i=Ef({},t),r)if(a in i)for(s=r[a].split(`,`),o=s.length;o--;)i[s[o]]=i[a];return i},fm=function(e,t,n,r){var i=t.ease||r||`power1.inOut`,a,o;if(jd(t))o=n[e]||(n[e]=[]),t.forEach(function(e,n){return o.push({t:n/(t.length-1)*100,v:e,e:i})});else for(a in t)o=n[a]||(n[a]=[]),a===`ease`||o.push({t:parseFloat(e),v:t[a],e:i})},pm=function(e,t,n,r,i){return Cd(e)?e.call(t,n,r,i):Sd(e)&&~e.indexOf(`random(`)?Sp(e):e},mm=df+`repeat,repeatDelay,yoyo,repeatRefresh,yoyoEase,easeReverse,autoRevert`,hm={};hf(mm+`,id,stagger,delay,duration,paused,scrollTrigger`,function(e){return hm[e]=1}),mm=mm.split(`,`);var gm=function(e){ld(t,e);function t(t,n,r,i){var a;typeof n==`number`&&(r.duration=n,n=r,r=null),a=e.call(this,i?n:kf(n))||this;var o=a.vars,s=o.duration,c=o.delay,l=o.immediateRender,u=o.stagger,d=o.overwrite,f=o.keyframes,p=o.defaults,m=o.scrollTrigger,h=n.parent||Vd,g=(jd(t)||Ad(t)?wd(t[0]):`length`in n)?[t]:lp(t),_,v,y,b,x,S,C,w;if(a._targets=g.length?ff(g):Xd(`GSAP target `+t+` not found. https://gsap.com`,!ud.nullTargetWarn)||[],a._ptLookup=[],a._overwrite=d,f||u||kd(s)||kd(c)){n=a.vars;var T=n.easeReverse||n.yoyoEase;if(_=a.timeline=new nm({data:`nested`,defaults:p||{},targets:h&&h.data===`nested`?h.vars.targets:g}),_.kill(),_.parent=_._dp=cd(a),_._start=0,u||kd(s)||kd(c)){if(b=g.length,C=u&&fp(u),Ed(u))for(x in u)~mm.indexOf(x)&&(w||={},w[x]=u[x]);for(v=0;v<b;v++)y=Of(n,hm),y.stagger=0,T&&(y.easeReverse=T),w&&Ef(y,w),S=g[v],y.duration=+pm(s,cd(a),v,S,g),y.delay=(+pm(c,cd(a),v,S,g)||0)-a._delay,!u&&b===1&&y.delay&&(a._delay=c=y.delay,a._start+=c,y.delay=0),_.to(S,y,C?C(v,S,g):0),_._ease=Q.none;_.duration()?s=c=0:a.timeline=0}else if(f){kf(wf(_.vars.defaults,{ease:`none`})),_._ease=Yp(f.ease||n.ease||`none`);var E=0,D,O,k;if(jd(f))f.forEach(function(e){return _.to(g,e,`>`)}),_.duration();else{for(x in y={},f)x===`ease`||x===`easeEach`||fm(x,f[x],y,f.easeEach);for(x in y)for(D=y[x].sort(function(e,t){return e.t-t.t}),E=0,v=0;v<D.length;v++)O=D[v],k={ease:O.e,duration:(O.t-(v?D[v-1].t:0))/100*s},k[x]=O.v,_.to(g,k,E),E+=k.duration;_.duration()<s&&_.to({},{duration:s-_.duration()})}}s||a.duration(s=_.duration())}else a.timeline=0;return d===!0&&!fd&&(sm=cd(a),Vd.killTweensOf(g),sm=0),Wf(h,cd(a),r),n.reversed&&a.reverse(),n.paused&&a.paused(!0),(l||!s&&!f&&a._start===Z(h._time)&&Dd(l)&&Lf(cd(a))&&h.data!==`nested`)&&(a._tTime=-gd,a.render(Math.max(0,-c)||0)),m&&Gf(cd(a),m),a}var n=t.prototype;return n.render=function(e,t,n){var r=this._time,i=this._tDur,a=this._dur,o=e<0,s=e>i-gd&&!o?i:e<gd?0:e,c,l,u,d,f,p,m,h;if(!a)Yf(this,e,t,n);else if(s!==this._tTime||!e||n||!this._initted&&this._tTime||this._startAt&&this._zTime<0!==o||this._lazy){if(c=s,h=this.timeline,this._repeat){if(d=a+this._rDelay,this._repeat<-1&&o)return this.totalTime(d*100+e,t,n);if(c=Z(s%d),s===i?(u=this._repeat,c=a):(f=Z(s/d),u=~~f,u&&u===f?(c=a,u--):c>a&&(c=a)),p=this._yoyo&&u&1,p&&(c=a-c),f=zf(this._tTime,d),c===r&&!n&&this._initted&&u===f)return this._tTime=s,this;u!==f&&this.vars.repeatRefresh&&!p&&!this._lock&&c!==d&&this._initted&&(this._lock=n=1,this.render(Z(d*u),!0).invalidate()._lock=0)}if(!this._initted){if(Kf(this,o?e:c,n,t,s))return this._tTime=0,this;if(r!==this._time&&!(n&&this.vars.repeatRefresh&&u!==f))return this;if(a!==this._dur)return this.render(e,t,n)}if(this._rEase){var g=c<r;if(g!==this._inv){var _=g?r:a-r;this._inv=g,this._from&&(this.ratio=1-this.ratio),this._invRatio=this.ratio,this._invTime=r,this._invRecip=_?(g?-1:1)/_:0,this._invScale=g?-this.ratio:1-this.ratio,this._invEase=g?this._rEase:this._ease}this.ratio=m=this._invRatio+this._invScale*this._invEase((c-this._invTime)*this._invRecip)}else this.ratio=m=this._ease(c/a);if(this._from&&(this.ratio=m=1-m),this._tTime=s,this._time=c,!this._act&&this._ts&&(this._act=1,this._lazy=0),!r&&s&&!t&&!f&&(Ep(this,`onStart`),this._tTime!==s))return this;for(l=this._pt;l;)l.r(m,l.d),l=l._next;h&&h.render(e<0?e:h._dur*h._ease(c/this._dur),t,n)||this._startAt&&(this._zTime=e),this._onUpdate&&!t&&(o&&If(this,e,t,n),Ep(this,`onUpdate`)),this._repeat&&u!==f&&this.vars.onRepeat&&!t&&this.parent&&Ep(this,`onRepeat`),(s===this._tDur||!s)&&this._tTime===s&&(o&&!this._onUpdate&&If(this,e,!0,!0),(e||!a)&&(s===this._tDur&&this._ts>0||!s&&this._ts<0)&&Nf(this,1),!t&&(!o||r)&&(s||r||p)&&(Ep(this,s===i?`onComplete`:`onReverseComplete`,!0),this._prom&&!(s<i&&this.timeScale()>0)&&this._prom()))}return this},n.targets=function(){return this._targets},n.invalidate=function(t){return(!t||!this.vars.runBackwards)&&(this._startAt=0),this._pt=this._op=this._onUpdate=this._lazy=this.ratio=0,this._ptLookup=[],this.timeline&&this.timeline.invalidate(t),e.prototype.invalidate.call(this,t)},n.resetTo=function(e,t,n,r,i){Bp||Vp.wake(),this._ts||this.play();var a=Math.min(this._dur,(this._dp._time-this._start)*this._ts),o;return this._initted||lm(this,a),o=this._ease(a/this._dur),um(this,e,t,n,r,o,a,i)?this.resetTo(e,t,n,r,1):(Hf(this,0),this.parent||jf(this._dp,this,`_first`,`_last`,this._dp._sort?`_start`:0),this.render(0))},n.kill=function(e,t){if(t===void 0&&(t=`all`),!e&&(!t||t===`all`))return this._lazy=this._pt=0,this.parent?Dp(this):this.scrollTrigger&&this.scrollTrigger.kill(!!pd),this;if(this.timeline){var n=this.timeline.totalDuration();return this.timeline.killTweensOf(e,t,sm&&sm.vars.overwrite!==!0)._first||Dp(this),this.parent&&n!==this.timeline.totalDuration()&&Zf(this,this._dur*this.timeline._tDur/n,0,1),this}var r=this._targets,i=e?lp(e):r,a=this._ptLookup,o=this._pt,s,c,l,u,d,f,p;if((!t||t===`all`)&&Af(r,i))return t===`all`&&(this._pt=0),Dp(this);for(s=this._op=this._op||[],t!==`all`&&(Sd(t)&&(d={},hf(t,function(e){return d[e]=1}),t=d),t=dm(r,t)),p=r.length;p--;)if(~i.indexOf(r[p]))for(d in c=a[p],t===`all`?(s[p]=t,u=c,l={}):(l=s[p]=s[p]||{},u=t),u)f=c&&c[d],f&&((!(`kill`in f.d)||f.d.kill(d)===!0)&&Mf(this,f,`_pt`),delete c[d]),l!==`all`&&(l[d]=1);return this._initted&&!this._pt&&o&&Dp(this),this},t.to=function(e,n){return new t(e,n,arguments[2])},t.from=function(e,t){return tp(1,arguments)},t.delayedCall=function(e,n,r,i){return new t(n,0,{immediateRender:!1,lazy:!1,overwrite:!1,delay:e,onComplete:n,onReverseComplete:n,onCompleteParams:r,onReverseCompleteParams:r,callbackScope:i})},t.fromTo=function(e,t,n){return tp(2,arguments)},t.set=function(e,n){return n.duration=0,n.repeatDelay||(n.repeat=0),new t(e,n)},t.killTweensOf=function(e,t,n){return Vd.killTweensOf(e,t,n)},t}(tm);wf(gm.prototype,{_targets:[],_lazy:0,_startAt:0,_op:0,_onInit:0}),hf(`staggerTo,staggerFrom,staggerFromTo`,function(e){gm[e]=function(){var t=new nm,n=op.call(arguments,0);return n.splice(e===`staggerFromTo`?5:4,0,0),t[e].apply(t,n)}});var _m=function(e,t,n){return e[t]=n},vm=function(e,t,n){return e[t](n)},ym=function(e,t,n,r){return e[t](r.fp,n)},bm=function(e,t,n){return e.setAttribute(t,n)},xm=function(e,t){return Cd(e[t])?vm:Td(e[t])&&e.setAttribute?bm:_m},Sm=function(e,t){return t.set(t.t,t.p,Math.round((t.s+t.c*e)*1e6)/1e6,t)},Cm=function(e,t){return t.set(t.t,t.p,!!(t.s+t.c*e),t)},wm=function(e,t){var n=t._pt,r=``;if(!e&&t.b)r=t.b;else if(e===1&&t.e)r=t.e;else{for(;n;)r=n.p+(n.m?n.m(n.s+n.c*e):Math.round((n.s+n.c*e)*1e4)/1e4)+r,n=n._next;r+=t.c}t.set(t.t,t.p,r,t)},Tm=function(e,t){for(var n=t._pt;n;)n.r(e,n.d),n=n._next},Em=function(e,t,n,r){for(var i=this._pt,a;i;)a=i._next,i.p===r&&i.modifier(e,t,n),i=a},Dm=function(e){for(var t=this._pt,n,r;t;)r=t._next,t.p===e&&!t.op||t.op===e?Mf(this,t,`_pt`):t.dep||(n=1),t=r;return!n},Om=function(e,t,n,r){r.mSet(e,t,r.m.call(r.tween,n,r.mt),r)},km=function(e){for(var t=e._pt,n,r,i,a;t;){for(n=t._next,r=i;r&&r.pr>t.pr;)r=r._next;(t._prev=r?r._prev:a)?t._prev._next=t:i=t,(t._next=r)?r._prev=t:a=t,t=n}e._pt=i},Am=function(){function e(e,t,n,r,i,a,o,s,c){this.t=t,this.s=r,this.c=i,this.p=n,this.r=a||Sm,this.d=o||this,this.set=s||_m,this.pr=c||0,this._next=e,e&&(e._prev=this)}var t=e.prototype;return t.modifier=function(e,t,n){this.mSet=this.mSet||this.set,this.set=Om,this.m=e,this.mt=n,this.tween=t},e}();hf(df+`parent,duration,ease,delay,overwrite,runBackwards,startAt,yoyo,immediateRender,repeat,repeatDelay,data,paused,reversed,lazy,callbackScope,stringFilter,id,yoyoEase,stagger,inherit,repeatRefresh,keyframes,autoRevert,scrollTrigger,easeReverse`,function(e){return nf[e]=1}),Gd.TweenMax=Gd.TweenLite=gm,Gd.TimelineLite=Gd.TimelineMax=nm,Vd=new nm({sortChildren:!1,defaults:dd,autoRemoveChildren:!0,id:`root`,smoothChildTiming:!0}),ud.stringFilter=zp;var jm=[],Mm={},Nm=[],Pm=0,Fm=0,Im=function(e){return(Mm[e]||Nm).map(function(e){return e()})},Lm=function(){var e=Date.now(),t=[];e-Pm>2&&(Im(`matchMediaInit`),jm.forEach(function(e){var n=e.queries,r=e.conditions,i,a,o,s;for(a in n)i=Hd.matchMedia(n[a]).matches,i&&(o=1),i!==r[a]&&(r[a]=i,s=1);s&&(e.revert(),o&&t.push(e))}),Im(`matchMediaRevert`),t.forEach(function(e){return e.onMatch(e,function(t){return e.add(null,t)})}),Pm=e,Im(`matchMedia`))},Rm=function(){function e(e,t){this.selector=t&&up(t),this.data=[],this._r=[],this.isReverted=!1,this.id=Fm++,e&&this.add(e)}var t=e.prototype;return t.add=function(e,t,n){Cd(e)&&(n=t,t=e,e=Cd);var r=this,i=function(){var e=md,i=r.selector,a;return e&&e!==r&&e.data.push(r),n&&(r.selector=up(n)),md=r,a=t.apply(r,arguments),Cd(a)&&r._r.push(a),md=e,r.selector=i,r.isReverted=!1,a};return r.last=i,e===Cd?i(r,function(e){return r.add(null,e)}):e?r[e]=i:i},t.ignore=function(e){var t=md;md=null,e(this),md=t},t.getTweens=function(){var t=[];return this.data.forEach(function(n){return n instanceof e?t.push.apply(t,n.getTweens()):n instanceof gm&&!(n.parent&&n.parent.data===`nested`)&&t.push(n)}),t},t.clear=function(){this._r.length=this.data.length=0},t.kill=function(e,t){var n=this;if(e?(function(){for(var t=n.getTweens(),r=n.data.length,i;r--;)i=n.data[r],i.data===`isFlip`&&(i.revert(),i.getChildren(!0,!0,!1).forEach(function(e){return t.splice(t.indexOf(e),1)}));for(t.map(function(e){return{g:e._dur||e._delay||e._sat&&!e._sat.vars.immediateRender?e.globalTime(0):-1/0,t:e}}).sort(function(e,t){return t.g-e.g||-1/0}).forEach(function(t){return t.t.revert(e)}),r=n.data.length;r--;)i=n.data[r],i instanceof nm?i.data!==`nested`&&(i.scrollTrigger&&i.scrollTrigger.revert(),i.kill()):!(i instanceof gm)&&i.revert&&i.revert(e);n._r.forEach(function(t){return t(e,n)}),n.isReverted=!0})():this.data.forEach(function(e){return e.kill&&e.kill()}),this.clear(),t){for(var r=jm.length;r--;)jm[r].id===this.id&&jm.splice(r,1);this._mqs&&this._mqs.forEach(function(e){return e.removeListener?e.removeListener(Lm):e.removeEventListener(`change`,Lm)}),this._mqs=null}},t.revert=function(e){this.kill(e||{})},e}(),zm=function(){function e(e){this.contexts=[],this.scope=e,md&&md.data.push(this)}var t=e.prototype;return t.add=function(e,t,n){Ed(e)||(e={matches:e});var r=new Rm(0,n||this.scope),i=r.conditions={},a,o,s;for(o in md&&!r.selector&&(r.selector=md.selector),this.contexts.push(r),t=r.add(`onMatch`,t),r.queries=e,e)o===`all`?s=1:(a=Hd.matchMedia(e[o]),a&&(jm.indexOf(r)<0&&jm.push(r),(i[o]=a.matches)&&(s=1),a.addListener?a.addListener(Lm):a.addEventListener(`change`,Lm),(r._mqs||=[]).push(a)));return s&&t(r,function(e){return r.add(null,e)}),this},t.revert=function(e){this.kill(e||{})},t.kill=function(e){this.contexts.forEach(function(t){return t.kill(e,!0)})},e}(),Bm={registerPlugin:function(){[...arguments].forEach(function(e){return Ap(e)})},timeline:function(e){return new nm(e)},getTweensOf:function(e,t){return Vd.getTweensOf(e,t)},getProperty:function(e,t,n,r){Sd(e)&&(e=lp(e)[0]);var i=pf(e||{}).get,a=n?Cf:Sf;return n===`native`&&(n=``),e&&(t?a((sf[t]&&sf[t].get||i)(e,t,n,r)):function(t,n,r){return a((sf[t]&&sf[t].get||i)(e,t,n,r))})},quickSetter:function(e,t,n){if(e=lp(e),e.length>1){var r=e.map(function(e){return Wm.quickSetter(e,t,n)}),i=r.length;return function(e){for(var t=i;t--;)r[t](e)}}e=e[0]||{};var a=sf[t],o=pf(e),s=o.harness&&(o.harness.aliases||{})[t]||t,c=a?function(t){var r=new a;Op._pt=0,r.init(e,n?t+n:t,Op,0,[e]),r.render(1,r),Op._pt&&Tm(1,Op)}:o.set(e,s);return a?c:function(t){return c(e,s,n?t+n:t,o,1)}},quickTo:function(e,t,n){var r,i=Wm.to(e,wf((r={},r[t]=`+=0.1`,r.paused=!0,r.stagger=0,r),n||{})),a=function(e,n,r){return i.resetTo(t,e,n,r)};return a.tween=i,a},isTweening:function(e){return Vd.getTweensOf(e,!0).length>0},defaults:function(e){return e&&e.ease&&(e.ease=Yp(e.ease,dd.ease)),Df(dd,e||{})},config:function(e){return Df(ud,e||{})},registerEffect:function(e){var t=e.name,n=e.effect,r=e.plugins,i=e.defaults,a=e.extendTimeline;(r||``).split(`,`).forEach(function(e){return e&&!sf[e]&&!Gd[e]&&Xd(t+` effect requires `+e+` plugin.`)}),cf[t]=function(e,t,r){return n(lp(e),wf(t||{},i),r)},a&&(nm.prototype[t]=function(e,n,r){return this.add(cf[t](e,Ed(n)?n:(r=n)&&{},this),r)})},registerEase:function(e,t){Q[e]=Yp(t)},parseEase:function(e,t){return arguments.length?Yp(e,t):Q},getById:function(e){return Vd.getById(e)},exportRoot:function(e,t){e===void 0&&(e={});var n=new nm(e),r,i;for(n.smoothChildTiming=Dd(e.smoothChildTiming),Vd.remove(n),n._dp=0,n._time=n._tTime=Vd._time,r=Vd._first;r;)i=r._next,(t||!(!r._dur&&r instanceof gm&&r.vars.onComplete===r._targets[0]))&&Wf(n,r,r._start-r._delay),r=i;return Wf(Vd,n,0),n},context:function(e,t){return e?new Rm(e,t):md},matchMedia:function(e){return new zm(e)},matchMediaRefresh:function(){return jm.forEach(function(e){var t=e.conditions,n,r;for(r in t)t[r]&&(t[r]=!1,n=1);n&&e.revert()})||Lm()},addEventListener:function(e,t){var n=Mm[e]||(Mm[e]=[]);~n.indexOf(t)||n.push(t)},removeEventListener:function(e,t){var n=Mm[e],r=n&&n.indexOf(t);r>=0&&n.splice(r,1)},utils:{wrap:bp,wrapYoyo:xp,distribute:fp,random:hp,snap:mp,normalize:vp,getUnit:ip,clamp:ap,splitColor:Pp,toArray:lp,selector:up,mapRange:Cp,pipe:gp,unitize:_p,interpolate:wp,shuffle:dp},install:Jd,effects:cf,ticker:Vp,updateRoot:nm.updateRoot,plugins:sf,globalTimeline:Vd,core:{PropTween:Am,globals:Zd,Tween:gm,Timeline:nm,Animation:tm,getCache:pf,_removeLinkedListItem:Mf,reverting:function(){return pd},context:function(e){return e&&md&&(md.data.push(e),e._ctx=md),md},suppressOverwrites:function(e){return fd=e}}};hf(`to,from,fromTo,delayedCall,set,killTweensOf`,function(e){return Bm[e]=gm[e]}),Vp.add(nm.updateRoot),Op=Bm.to({},{duration:0});var Vm=function(e,t){for(var n=e._pt;n&&n.p!==t&&n.op!==t&&n.fp!==t;)n=n._next;return n},Hm=function(e,t){var n=e._targets,r,i,a;for(r in t)for(i=n.length;i--;)a=e._ptLookup[i][r],(a&&=a.d)&&(a._pt&&(a=Vm(a,r)),a&&a.modifier&&a.modifier(t[r],e,n[i],r))},Um=function(e,t){return{name:e,headless:1,rawVars:1,init:function(e,n,r){r._onInit=function(e){var r,i;if(Sd(n)&&(r={},hf(n,function(e){return r[e]=1}),n=r),t){for(i in r={},n)r[i]=t(n[i]);n=r}Hm(e,n)}}}},Wm=Bm.registerPlugin({name:`attr`,init:function(e,t,n,r,i){var a,o,s;for(a in this.tween=n,t)s=e.getAttribute(a)||``,o=this.add(e,`setAttribute`,(s||0)+``,t[a],r,i,0,0,a),o.op=a,o.b=s,this._props.push(a)},render:function(e,t){for(var n=t._pt;n;)pd?n.set(n.t,n.p,n.b,n):n.r(e,n.d),n=n._next}},{name:`endArray`,headless:1,init:function(e,t){for(var n=t.length;n--;)this.add(e,n,e[n]||0,t[n],0,0,0,0,0,1)}},Um(`roundProps`,pp),Um(`modifiers`),Um(`snap`,mp))||Bm;gm.version=nm.version=Wm.version=`3.15.1`,qd=1,Od()&&Hp(),Q.Power0,Q.Power1,Q.Power2,Q.Power3,Q.Power4,Q.Linear,Q.Quad,Q.Cubic,Q.Quart,Q.Quint,Q.Strong,Q.Elastic,Q.Back,Q.SteppedEase,Q.Bounce,Q.Sine,Q.Expo,Q.Circ;var Gm,Km,qm,Jm,Ym,Xm,Zm,Qm=function(){return typeof window<`u`},$m={},eh=180/Math.PI,th=Math.PI/180,nh=Math.atan2,rh=1e8,ih=/([A-Z])/g,ah=/(left|right|width|margin|padding|x)/i,oh=/[\s,\(]\S/,sh={autoAlpha:`opacity,visibility`,scale:`scaleX,scaleY`,alpha:`opacity`},ch=function(e,t){return t.set(t.t,t.p,Math.round((t.s+t.c*e)*1e4)/1e4+t.u,t)},lh=function(e,t){return t.set(t.t,t.p,e===1?t.e:Math.round((t.s+t.c*e)*1e4)/1e4+t.u,t)},uh=function(e,t){return t.set(t.t,t.p,e?Math.round((t.s+t.c*e)*1e4)/1e4+t.u:t.b,t)},dh=function(e,t){return t.set(t.t,t.p,e===1?t.e:e?Math.round((t.s+t.c*e)*1e4)/1e4+t.u:t.b,t)},fh=function(e,t){var n=t.s+t.c*e;t.set(t.t,t.p,~~(n+(n<0?-.5:.5))+t.u,t)},ph=function(e,t){return t.set(t.t,t.p,e?t.e:t.b,t)},mh=function(e,t){return t.set(t.t,t.p,e===1?t.e:t.b,t)},hh=function(e,t,n){return e.style[t]=n},gh=function(e,t,n){return e.style.setProperty(t,n)},_h=function(e,t,n){return e._gsap[t]=n},vh=function(e,t,n){return e._gsap.scaleX=e._gsap.scaleY=n},yh=function(e,t,n,r,i){var a=e._gsap;a.scaleX=a.scaleY=n,a.renderTransform(i,a)},bh=function(e,t,n,r,i){var a=e._gsap;a[t]=n,a.renderTransform(i,a)},xh=`transform`,Sh=xh+`Origin`,Ch=function e(t,n){var r=this,i=this.target,a=i.style,o=i._gsap;if(t in $m&&a){if(this.tfm=this.tfm||{},t!==`transform`)t=sh[t]||t,~t.indexOf(`,`)?t.split(`,`).forEach(function(e){return r.tfm[e]=Hh(i,e)}):this.tfm[t]=o.x?o[t]:Hh(i,t),t===Sh&&(this.tfm.zOrigin=o.zOrigin);else return sh.transform.split(`,`).forEach(function(t){return e.call(r,t,n)});if(this.props.indexOf(xh)>=0)return;o.svg&&(this.svgo=i.getAttribute(`data-svg-origin`),this.props.push(Sh,n,``)),t=xh}(a||n)&&this.props.push(t,n,a[t])},wh=function(e){e.translate&&(e.removeProperty(`translate`),e.removeProperty(`scale`),e.removeProperty(`rotate`))},Th=function(){for(var e=this.props,t=this.target,n=t.style,r=t._gsap,i=0,a;i<e.length;i+=3)e[i+1]?e[i+1]===2?t[e[i]](e[i+2]):t[e[i]]=e[i+2]:e[i+2]?n[e[i]]=e[i+2]:n.removeProperty(e[i].substr(0,2)===`--`?e[i]:e[i].replace(ih,`-$1`).toLowerCase());if(this.tfm){for(a in this.tfm)r[a]=this.tfm[a];r.svg&&(r.renderTransform(),t.setAttribute(`data-svg-origin`,this.svgo||``)),i=Zm(),(!i||!i.isStart)&&!n[xh]&&(wh(n),r.zOrigin&&n[Sh]&&(n[Sh]+=` `+r.zOrigin+`px`,r.zOrigin=0,r.renderTransform()),r.uncache=1)}},Eh=function(e,t){var n={target:e,props:[],revert:Th,save:Ch};return e._gsap||Wm.core.getCache(e),t&&e.style&&e.nodeType&&t.split(`,`).forEach(function(e){return n.save(e)}),n},Dh,Oh=function(e,t){var n=Km.createElementNS?Km.createElementNS((t||`http://www.w3.org/1999/xhtml`).replace(/^https/,`http`),e):Km.createElement(e);return n&&n.style?n:Km.createElement(e)},kh=function e(t,n,r){var i=getComputedStyle(t);return i[n]||i.getPropertyValue(n.replace(ih,`-$1`).toLowerCase())||i.getPropertyValue(n)||!r&&e(t,jh(n)||n,1)||``},Ah=`O,Moz,ms,Ms,Webkit`.split(`,`),jh=function(e,t,n){var r=(t||Ym).style,i=5;if(e in r&&!n)return e;for(e=e.charAt(0).toUpperCase()+e.substr(1);i--&&!(Ah[i]+e in r););return i<0?null:(i===3?`ms`:i>=0?Ah[i]:``)+e},Mh=function(){Qm()&&window.document&&(Gm=window,Km=Gm.document,qm=Km.documentElement,Ym=Oh(`div`)||{style:{}},Oh(`div`),xh=jh(xh),Sh=xh+`Origin`,Ym.style.cssText=`border-width:0;line-height:0;position:absolute;padding:0`,Dh=!!jh(`perspective`),Zm=Wm.core.reverting,Jm=1)},Nh=function(e){var t=e.ownerSVGElement,n=Oh(`svg`,t&&t.getAttribute(`xmlns`)||`http://www.w3.org/2000/svg`),r=e.cloneNode(!0),i;r.style.display=`block`,n.appendChild(r),qm.appendChild(n);try{i=r.getBBox()}catch{}return n.removeChild(r),qm.removeChild(n),i},Ph=function(e,t){for(var n=t.length;n--;)if(e.hasAttribute(t[n]))return e.getAttribute(t[n])},Fh=function(e){var t,n;try{t=e.getBBox()}catch{t=Nh(e),n=1}return t&&(t.width||t.height)||n||(t=Nh(e)),t&&!t.width&&!t.x&&!t.y?{x:+Ph(e,[`x`,`cx`,`x1`])||0,y:+Ph(e,[`y`,`cy`,`y1`])||0,width:0,height:0}:t},Ih=function(e){return!(!e.getCTM||e.parentNode&&!e.ownerSVGElement||!Fh(e))},Lh=function(e,t){if(t){var n=e.style,r;t in $m&&t!==Sh&&(t=xh),n.removeProperty?(r=t.substr(0,2),(r===`ms`||t.substr(0,6)===`webkit`)&&(t=`-`+t),n.removeProperty(r===`--`?t:t.replace(ih,`-$1`).toLowerCase())):n.removeAttribute(t)}},Rh=function(e,t,n,r,i,a){var o=new Am(e._pt,t,n,0,1,a?mh:ph);return e._pt=o,o.b=r,o.e=i,e._props.push(n),o},zh={deg:1,rad:1,turn:1},Bh={grid:1,flex:1},Vh=function e(t,n,r,i){var a=parseFloat(r)||0,o=(r+``).trim().substr((a+``).length)||`px`,s=Ym.style,c=ah.test(n),l=t.tagName.toLowerCase()===`svg`,u=(l?`client`:`offset`)+(c?`Width`:`Height`),d=100,f=i===`px`,p=i===`%`,m,h,g,_;if(i===o||!a||zh[i]||zh[o])return a;if(o!==`px`&&!f&&(a=e(t,n,r,`px`)),_=t.getCTM&&Ih(t),(p||o===`%`)&&($m[n]||~n.indexOf(`adius`)))return m=_?t.getBBox()[c?`width`:`height`]:t[u],gf(p?a/m*d:a/100*m);if(s[c?`width`:`height`]=d+(f?o:i),h=i!==`rem`&&~n.indexOf(`adius`)||i===`em`&&t.appendChild&&!l?t:t.parentNode,_&&(h=(t.ownerSVGElement||{}).parentNode),(!h||h===Km||!h.appendChild)&&(h=Km.body),g=h._gsap,g&&p&&g.width&&c&&g.time===Vp.time&&!g.uncache)return gf(a/g.width*d);if(p&&(n===`height`||n===`width`)){var v=t.style[n];t.style[n]=d+i,m=t[u],v?t.style[n]=v:Lh(t,n)}else(p||o===`%`)&&!Bh[kh(h,`display`)]&&(s.position=kh(t,`position`)),h===t&&(s.position=`static`),h.appendChild(Ym),m=Ym[u],h.removeChild(Ym),s.position=`absolute`;return c&&p&&(g=pf(h),g.time=Vp.time,g.width=h[u]),gf(f?m*a/d:m&&a?d/m*a:0)},Hh=function(e,t,n,r){var i;return Jm||Mh(),t in sh&&t!==`transform`&&(t=sh[t],~t.indexOf(`,`)&&(t=t.split(`,`)[0])),$m[t]&&t!==`transform`?(i=eg(e,r),i=t===`transformOrigin`?i.svg?i.origin:tg(kh(e,Sh))+` `+i.zOrigin+`px`:i[t]):(i=e.style[t],(!i||i===`auto`||r||~(i+``).indexOf(`calc(`))&&(i=qh[t]&&qh[t](e,t,n)||kh(e,t)||mf(e,t)||+(t===`opacity`))),n&&!~(i+``).trim().indexOf(` `)?Vh(e,t,i,n)+n:i},Uh=function(e,t,n,r){if(!n||n===`none`){var i=jh(t,e,1),a=i&&kh(e,i,1);a&&a!==n?(t=i,n=a):t===`borderColor`&&(n=kh(e,`borderTopColor`))}var o=new Am(this._pt,e.style,t,0,1,wm),s=0,c=0,l,u,d,f,p,m,h,g,_,v,y,b;if(o.b=n,o.e=r,n+=``,r+=``,r.substring(0,6)===`var(--`&&(r=kh(e,r.substring(4,r.indexOf(`)`)))),r===`auto`&&(m=e.style[t],e.style[t]=r,r=kh(e,t)||r,m?e.style[t]=m:Lh(e,t)),l=[n,r],zp(l),n=l[0],r=l[1],d=n.match(Id)||[],b=r.match(Id)||[],b.length){for(;u=Id.exec(r);)h=u[0],_=r.substring(s,u.index),p?p=(p+1)%5:(_.substr(-5)===`rgba(`||_.substr(-5)===`hsla(`)&&(p=1),h!==(m=d[c++]||``)&&(f=parseFloat(m)||0,y=m.substr((f+``).length),h.charAt(1)===`=`&&(h=_f(f,h)+y),g=parseFloat(h),v=h.substr((g+``).length),s=Id.lastIndex-v.length,v||(v=v||ud.units[t]||y,s===r.length&&(r+=v,o.e+=v)),y!==v&&(f=Vh(e,t,m,v)||0),o._pt={_next:o._pt,p:_||c===1?_:`,`,s:f,c:g-f,m:p&&p<4||t===`zIndex`?Math.round:0});o.c=s<r.length?r.substring(s,r.length):``}else o.r=t===`display`&&r===`none`?mh:ph;return Rd.test(r)&&(o.e=0),this._pt=o,o},Wh={top:`0%`,bottom:`100%`,left:`0%`,right:`100%`,center:`50%`},Gh=function(e){var t=e.split(` `),n=t[0],r=t[1]||`50%`;return(n===`top`||n===`bottom`||r===`left`||r===`right`)&&(e=n,n=r,r=e),t[0]=Wh[n]||n,t[1]=Wh[r]||r,t.join(` `)},Kh=function(e,t){if(t.tween&&t.tween._time===t.tween._dur){var n=t.t,r=n.style,i=t.u,a=n._gsap,o,s,c;if(i===`all`||i===!0)r.cssText=``,s=1;else for(i=i.split(`,`),c=i.length;--c>-1;)o=i[c],$m[o]&&(s=1,o=o===`transformOrigin`?Sh:xh),Lh(n,o);s&&(Lh(n,xh),a&&(a.svg&&n.removeAttribute(`transform`),r.scale=r.rotate=r.translate=`none`,eg(n,1),a.uncache=1,wh(r)))}},qh={clearProps:function(e,t,n,r,i){if(i.data!==`isFromStart`){var a=e._pt=new Am(e._pt,t,n,0,0,Kh);return a.u=r,a.pr=-10,a.tween=i,e._props.push(n),1}}},Jh=[1,0,0,1,0,0],Yh={},Xh=function(e){return e===`matrix(1, 0, 0, 1, 0, 0)`||e===`none`||!e},Zh=function(e){var t=kh(e,xh);return Xh(t)?Jh:t.substr(7).match(Fd).map(gf)},Qh=function(e,t){var n=e._gsap||pf(e),r=e.style,i=Zh(e),a,o,s,c;return n.svg&&e.getAttribute(`transform`)?(s=e.transform.baseVal.consolidate().matrix,i=[s.a,s.b,s.c,s.d,s.e,s.f],i.join(`,`)===`1,0,0,1,0,0`?Jh:i):(i===Jh&&!e.offsetParent&&e!==qm&&!n.svg&&(s=r.display,r.display=`block`,a=e.parentNode,(!a||!e.offsetParent&&!e.getBoundingClientRect().width)&&(c=1,o=e.nextElementSibling,qm.appendChild(e)),i=Zh(e),s?r.display=s:Lh(e,`display`),c&&(o?a.insertBefore(e,o):a?a.appendChild(e):qm.removeChild(e))),t&&i.length>6?[i[0],i[1],i[4],i[5],i[12],i[13]]:i)},$h=function(e,t,n,r,i,a){var o=e._gsap,s=i||Qh(e,!0),c=o.xOrigin||0,l=o.yOrigin||0,u=o.xOffset||0,d=o.yOffset||0,f=s[0],p=s[1],m=s[2],h=s[3],g=s[4],_=s[5],v=t.split(` `),y=parseFloat(v[0])||0,b=parseFloat(v[1])||0,x,S,C,w;n?s!==Jh&&(S=f*h-p*m)&&(C=h/S*y+b*(-m/S)+(m*_-h*g)/S,w=y*(-p/S)+f/S*b-(f*_-p*g)/S,y=C,b=w):(x=Fh(e),y=x.x+(~v[0].indexOf(`%`)?y/100*x.width:y),b=x.y+(~(v[1]||v[0]).indexOf(`%`)?b/100*x.height:b)),r||r!==!1&&o.smooth?(g=y-c,_=b-l,o.xOffset=u+(g*f+_*m)-g,o.yOffset=d+(g*p+_*h)-_):o.xOffset=o.yOffset=0,o.xOrigin=y,o.yOrigin=b,o.smooth=!!r,o.origin=t,o.originIsAbsolute=!!n,e.style[Sh]=`0px 0px`,a&&(Rh(a,o,`xOrigin`,c,y),Rh(a,o,`yOrigin`,l,b),Rh(a,o,`xOffset`,u,o.xOffset),Rh(a,o,`yOffset`,d,o.yOffset)),e.setAttribute(`data-svg-origin`,y+` `+b)},eg=function(e,t){var n=e._gsap||new em(e);if(`x`in n&&!t&&!n.uncache)return n;var r=e.style,i=n.scaleX<0,a=`px`,o=`deg`,s=getComputedStyle(e),c=kh(e,Sh)||`0`,l=u=d=m=h=g=_=v=y=0,u,d,f=p=1,p,m,h,g,_,v,y,b,x,S,C,w,T,E,D,O,k,A,j,M,N,ee,P,F,I,te,ne,re;return n.svg=!!(e.getCTM&&Ih(e)),s.translate&&((s.translate!==`none`||s.scale!==`none`||s.rotate!==`none`)&&(r[xh]=(s.translate===`none`?``:`translate3d(`+(s.translate+` 0 0`).split(` `).slice(0,3).join(`, `)+`) `)+(s.rotate===`none`?``:`rotate(`+s.rotate+`) `)+(s.scale===`none`?``:`scale(`+s.scale.split(` `).join(`,`)+`) `)+(s[xh]===`none`?``:s[xh])),r.scale=r.rotate=r.translate=`none`),S=Qh(e,n.svg),n.svg&&(n.uncache?(N=e.getBBox(),c=n.xOrigin-N.x+`px `+(n.yOrigin-N.y)+`px`,M=``):M=!t&&e.getAttribute(`data-svg-origin`),$h(e,M||c,!!M||n.originIsAbsolute,n.smooth!==!1,S)),b=n.xOrigin||0,x=n.yOrigin||0,S!==Jh&&(E=S[0],D=S[1],O=S[2],k=S[3],l=A=S[4],u=j=S[5],S.length===6?(f=Math.sqrt(E*E+D*D),p=Math.sqrt(k*k+O*O),m=E||D?nh(D,E)*eh:0,_=O||k?nh(O,k)*eh+m:0,_&&(p*=Math.abs(Math.cos(_*th))),n.svg&&(l-=b-(b*E+x*O),u-=x-(b*D+x*k))):(re=S[6],te=S[7],P=S[8],F=S[9],I=S[10],ne=S[11],l=S[12],u=S[13],d=S[14],C=nh(re,I),h=C*eh,C&&(w=Math.cos(-C),T=Math.sin(-C),M=A*w+P*T,N=j*w+F*T,ee=re*w+I*T,P=A*-T+P*w,F=j*-T+F*w,I=re*-T+I*w,ne=te*-T+ne*w,A=M,j=N,re=ee),C=nh(-O,I),g=C*eh,C&&(w=Math.cos(-C),T=Math.sin(-C),M=E*w-P*T,N=D*w-F*T,ee=O*w-I*T,ne=k*T+ne*w,E=M,D=N,O=ee),C=nh(D,E),m=C*eh,C&&(w=Math.cos(C),T=Math.sin(C),M=E*w+D*T,N=A*w+j*T,D=D*w-E*T,j=j*w-A*T,E=M,A=N),h&&Math.abs(h)+Math.abs(m)>359.9&&(h=m=0,g=180-g),f=gf(Math.sqrt(E*E+D*D+O*O)),p=gf(Math.sqrt(j*j+re*re)),C=nh(A,j),_=Math.abs(C)>2e-4?C*eh:0,y=ne?1/(ne<0?-ne:ne):0),n.svg&&(M=e.getAttribute(`transform`),n.forceCSS=e.setAttribute(`transform`,``)||!Xh(kh(e,xh)),M&&e.setAttribute(`transform`,M))),Math.abs(_)>90&&Math.abs(_)<270&&(i?(f*=-1,_+=m<=0?180:-180,m+=m<=0?180:-180):(p*=-1,_+=_<=0?180:-180)),t||=n.uncache,n.x=l-((n.xPercent=l&&(!t&&n.xPercent||(Math.round(e.offsetWidth/2)===Math.round(-l)?-50:0)))?e.offsetWidth*n.xPercent/100:0)+a,n.y=u-((n.yPercent=u&&(!t&&n.yPercent||(Math.round(e.offsetHeight/2)===Math.round(-u)?-50:0)))?e.offsetHeight*n.yPercent/100:0)+a,n.z=d+a,n.scaleX=gf(f),n.scaleY=gf(p),n.rotation=gf(m)+o,n.rotationX=gf(h)+o,n.rotationY=gf(g)+o,n.skewX=_+o,n.skewY=v+o,n.transformPerspective=y+a,(n.zOrigin=parseFloat(c.split(` `)[2])||!t&&n.zOrigin||0)&&(r[Sh]=tg(c)),n.xOffset=n.yOffset=0,n.force3D=ud.force3D,n.renderTransform=n.svg?cg:Dh?sg:rg,n.uncache=0,n},tg=function(e){return(e=e.split(` `))[0]+` `+e[1]},ng=function(e,t,n){var r=ip(t);return gf(parseFloat(t)+parseFloat(Vh(e,`x`,n+`px`,r)))+r},rg=function(e,t){t.z=`0px`,t.rotationY=t.rotationX=`0deg`,t.force3D=0,sg(e,t)},ig=`0deg`,ag=`0px`,og=`) `,sg=function(e,t){var n=t||this,r=n.xPercent,i=n.yPercent,a=n.x,o=n.y,s=n.z,c=n.rotation,l=n.rotationY,u=n.rotationX,d=n.skewX,f=n.skewY,p=n.scaleX,m=n.scaleY,h=n.transformPerspective,g=n.force3D,_=n.target,v=n.zOrigin,y=``,b=g===`auto`&&e&&e!==1||g===!0;if(v&&(u!==ig||l!==ig)){var x=parseFloat(l)*th,S=Math.sin(x),C=Math.cos(x),w;x=parseFloat(u)*th,w=Math.cos(x),a=ng(_,a,S*w*-v),o=ng(_,o,-Math.sin(x)*-v),s=ng(_,s,C*w*-v+v)}h!==ag&&(y+=`perspective(`+h+og),(r||i)&&(y+=`translate(`+r+`%, `+i+`%) `),(b||a!==ag||o!==ag||s!==ag)&&(y+=s!==ag||b?`translate3d(`+a+`, `+o+`, `+s+`) `:`translate(`+a+`, `+o+og),c!==ig&&(y+=`rotate(`+c+og),l!==ig&&(y+=`rotateY(`+l+og),u!==ig&&(y+=`rotateX(`+u+og),(d!==ig||f!==ig)&&(y+=`skew(`+d+`, `+f+og),(p!==1||m!==1)&&(y+=`scale(`+p+`, `+m+og),_.style[xh]=y||`translate(0, 0)`},cg=function(e,t){var n=t||this,r=n.xPercent,i=n.yPercent,a=n.x,o=n.y,s=n.rotation,c=n.skewX,l=n.skewY,u=n.scaleX,d=n.scaleY,f=n.target,p=n.xOrigin,m=n.yOrigin,h=n.xOffset,g=n.yOffset,_=n.forceCSS,v=parseFloat(a),y=parseFloat(o),b,x,S,C,w;s=parseFloat(s),c=parseFloat(c),l=parseFloat(l),l&&(l=parseFloat(l),c+=l,s+=l),s||c?(s*=th,c*=th,b=Math.cos(s)*u,x=Math.sin(s)*u,S=Math.sin(s-c)*-d,C=Math.cos(s-c)*d,c&&(l*=th,w=Math.tan(c-l),w=Math.sqrt(1+w*w),S*=w,C*=w,l&&(w=Math.tan(l),w=Math.sqrt(1+w*w),b*=w,x*=w)),b=gf(b),x=gf(x),S=gf(S),C=gf(C)):(b=u,C=d,x=S=0),(v&&!~(a+``).indexOf(`px`)||y&&!~(o+``).indexOf(`px`))&&(v=Vh(f,`x`,a,`px`),y=Vh(f,`y`,o,`px`)),(p||m||h||g)&&(v=gf(v+p-(p*b+m*S)+h),y=gf(y+m-(p*x+m*C)+g)),(r||i)&&(w=f.getBBox(),v=gf(v+r/100*w.width),y=gf(y+i/100*w.height)),w=`matrix(`+b+`,`+x+`,`+S+`,`+C+`,`+v+`,`+y+`)`,f.setAttribute(`transform`,w),_&&(f.style[xh]=w)},lg=function(e,t,n,r,i){var a=360,o=Sd(i),s=parseFloat(i)*(o&&~i.indexOf(`rad`)?eh:1)-r,c=r+s+`deg`,l,u;return o&&(l=i.split(`_`)[1],l===`short`&&(s%=a,s!==s%(a/2)&&(s+=s<0?a:-a)),l===`cw`&&s<0?s=(s+a*rh)%a-~~(s/a)*a:l===`ccw`&&s>0&&(s=(s-a*rh)%a-~~(s/a)*a)),e._pt=u=new Am(e._pt,t,n,r,s,lh),u.e=c,u.u=`deg`,e._props.push(n),u},ug=function(e,t){for(var n in t)e[n]=t[n];return e},dg=function(e,t,n){var r=ug({},n._gsap),i=`perspective,force3D,transformOrigin,svgOrigin`,a=n.style,o,s,c,l,u,d,f,p;for(s in r.svg?(c=n.getAttribute(`transform`),n.setAttribute(`transform`,``),a[xh]=t,o=eg(n,1),Lh(n,xh),n.setAttribute(`transform`,c)):(c=getComputedStyle(n)[xh],a[xh]=t,o=eg(n,1),a[xh]=c),$m)c=r[s],l=o[s],c!==l&&i.indexOf(s)<0&&(f=ip(c),p=ip(l),u=f===p?parseFloat(c):Vh(n,s,c,p),d=parseFloat(l),e._pt=new Am(e._pt,o,s,u,d-u,ch),e._pt.u=p||0,e._props.push(s));ug(o,r)};hf(`padding,margin,Width,Radius`,function(e,t){var n=`Top`,r=`Right`,i=`Bottom`,a=`Left`,o=(t<3?[n,r,i,a]:[n+a,n+r,i+r,i+a]).map(function(n){return t<2?e+n:`border`+n+e});qh[t>1?`border`+e:e]=function(e,t,n,r,i){var a,s;if(arguments.length<4)return a=o.map(function(t){return Hh(e,t,n)}),s=a.join(` `),s.split(a[0]).length===5?a[0]:s;a=(r+``).split(` `),s={},o.forEach(function(e,t){return s[e]=a[t]=a[t]||a[(t-1)/2|0]}),e.init(t,s,i)}});var fg={name:`css`,register:Mh,targetTest:function(e){return e.style&&e.nodeType},init:function(e,t,n,r,i){var a=this._props,o=e.style,s=n.vars.startAt,c,l,u,d,f,p,m,h,g,_,v,y,b,x,S,C,w;for(m in Jm||Mh(),this.styles=this.styles||Eh(e),C=this.styles.props,this.tween=n,t)if(m!==`autoRound`&&(l=t[m],!(sf[m]&&om(m,t,n,r,e,i)))){if(f=typeof l,p=qh[m],f===`function`&&(l=l.call(n,r,e,i),f=typeof l),f===`string`&&~l.indexOf(`random(`)&&(l=Sp(l)),p)p(this,e,m,l,n)&&(S=1);else if(m.substr(0,2)===`--`)c=(getComputedStyle(e).getPropertyValue(m)+``).trim(),l+=``,Lp.lastIndex=0,Lp.test(c)||(h=ip(c),g=ip(l),g?h!==g&&(c=Vh(e,m,c,g)+g):h&&(l+=h)),this.add(o,`setProperty`,c,l,r,i,0,0,m),a.push(m),C.push(m,0,o[m]);else if(f!==`undefined`){if(s&&m in s?(c=typeof s[m]==`function`?s[m].call(n,r,e,i):s[m],Sd(c)&&~c.indexOf(`random(`)&&(c=Sp(c)),ip(c+``)||c===`auto`||(c+=ud.units[m]||ip(Hh(e,m))||``),(c+``).charAt(1)===`=`&&(c=Hh(e,m))):c=Hh(e,m),d=parseFloat(c),_=f===`string`&&l.charAt(1)===`=`&&l.substr(0,2),_&&(l=l.substr(2)),u=parseFloat(l),m in sh&&(m===`autoAlpha`&&(d===1&&Hh(e,`visibility`)===`hidden`&&u&&(d=0),C.push(`visibility`,0,o.visibility),Rh(this,o,`visibility`,d?`inherit`:`hidden`,u?`inherit`:`hidden`,!u)),m!==`scale`&&m!==`transform`&&(m=sh[m],~m.indexOf(`,`)&&(m=m.split(`,`)[0]))),v=m in $m,v){if(this.styles.save(m),w=l,f===`string`&&l.substring(0,6)===`var(--`){if(l=kh(e,l.substring(4,l.indexOf(`)`))),l.substring(0,5)===`calc(`){var T=e.style.perspective;e.style.perspective=l,l=kh(e,`perspective`),T?e.style.perspective=T:Lh(e,`perspective`)}u=parseFloat(l)}if(y||(b=e._gsap,b.renderTransform&&!t.parseTransform||eg(e,t.parseTransform),x=t.smoothOrigin!==!1&&b.smooth,y=this._pt=new Am(this._pt,o,xh,0,1,b.renderTransform,b,0,-1),y.dep=1),m===`scale`)this._pt=new Am(this._pt,b,`scaleY`,b.scaleY,(_?_f(b.scaleY,_+u):u)-b.scaleY||0,ch),this._pt.u=0,a.push(`scaleY`,m),m+=`X`;else if(m===`transformOrigin`){C.push(Sh,0,o[Sh]),l=Gh(l),b.svg?$h(e,l,0,x,0,this):(g=parseFloat(l.split(` `)[2])||0,g!==b.zOrigin&&Rh(this,b,`zOrigin`,b.zOrigin,g),Rh(this,o,m,tg(c),tg(l)));continue}else if(m===`svgOrigin`){$h(e,l,1,x,0,this);continue}else if(m in Yh){lg(this,b,m,d,_?_f(d,_+l):l);continue}else if(m===`smoothOrigin`){Rh(this,b,`smooth`,b.smooth,l);continue}else if(m===`force3D`){b[m]=l;continue}else if(m===`transform`){dg(this,l,e);continue}}else m in o||(m=jh(m)||m);if(v||(u||u===0)&&(d||d===0)&&!oh.test(l)&&m in o)h=(c+``).substr((d+``).length),u||=0,g=ip(l)||(m in ud.units?ud.units[m]:h),h!==g&&(d=Vh(e,m,c,g)),this._pt=new Am(this._pt,v?b:o,m,d,(_?_f(d,_+u):u)-d,!v&&(g===`px`||m===`zIndex`)&&t.autoRound!==!1?fh:ch),this._pt.u=g||0,v&&w!==l?(this._pt.b=c,this._pt.e=w,this._pt.r=dh):h!==g&&g!==`%`&&(this._pt.b=c,this._pt.r=uh);else if(m in o)Uh.call(this,e,m,c,_?_+l:l);else if(m in e)this.add(e,m,c||e[m],_?_+l:l,r,i);else if(m!==`parseTransform`){Yd(m,l);continue}v||(m in o?C.push(m,0,o[m]):typeof e[m]==`function`?C.push(m,2,e[m]()):C.push(m,1,c||e[m])),a.push(m)}}S&&km(this)},render:function(e,t){if(t.tween._time||!Zm())for(var n=t._pt;n;)n.r(e,n.d),n=n._next;else t.styles.revert()},get:Hh,aliases:sh,getSetter:function(e,t,n){var r=sh[t];return r&&r.indexOf(`,`)<0&&(t=r),t in $m&&t!==Sh&&(e._gsap.x||Hh(e,`x`))?n&&Xm===n?t===`scale`?vh:_h:(Xm=n||{})&&(t===`scale`?yh:bh):e.style&&!Td(e.style[t])?hh:~t.indexOf(`-`)?gh:xm(e,t)},core:{_removeProperty:Lh,_getMatrix:Qh}};Wm.utils.checkPrefix=jh,Wm.core.getStyleSaver=Eh,(function(e,t,n,r){var i=hf(e+`,`+t+`,`+n,function(e){$m[e]=1});hf(t,function(e){ud.units[e]=`deg`,Yh[e]=1}),sh[i[13]]=e+`,`+t,hf(r,function(e){var t=e.split(`:`);sh[t[1]]=i[t[0]]})})(`x,y,z,scale,scaleX,scaleY,xPercent,yPercent`,`rotation,rotationX,rotationY,skewX,skewY`,`transform,transformOrigin,svgOrigin,force3D,smoothOrigin,transformPerspective`,`0:translateX,1:translateY,2:translateZ,8:rotate,8:rotationZ,8:rotateZ,9:rotateX,10:rotateY`),hf(`x,y,z,top,right,bottom,left,width,height,fontSize,padding,margin,perspective`,function(e){ud.units[e]=`px`}),Wm.registerPlugin(fg);var pg=Wm.registerPlugin(fg)||Wm;pg.core.Tween;var mg=Array.from(`    <svg width="100%" id="hello-text" xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" viewBox="0 0 300 99.16">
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
`.matchAll(/<ellipse[^>]*>/g),e=>{let t=e[0],n=e=>t.match(RegExp(`${e}="([^"]+)"`))?.[1]??`0`;return{cx:n(`cx`),cy:n(`cy`),rx:n(`rx`),ry:n(`ry`)}}),hg=8,gg=1/30,_g=(0,y.memo)(function({leaving:e,onCycle:t}){let n=(0,y.useRef)(null),r=(0,y.useRef)(t);return r.current=t,(0,y.useEffect)(()=>{let e=n.current?.querySelector(`#hello-text`),t=n.current?.querySelectorAll(`#hello-text ellipse`);if(!e||!t?.length)return;let i=!1,a=0,o=0,s=()=>{i||(i=!0,window.clearTimeout(o),r.current())},c=pg.context(()=>{if(window.matchMedia(`(prefers-reduced-motion: reduce)`).matches){pg.set(t,{autoAlpha:1}),pg.set(e,{scale:1,transformOrigin:`50% 50%`}),s();return}pg.set(t,{autoAlpha:0}),pg.set(e,{scale:.5,transformOrigin:`50% 50%`});let n=pg.timeline({paused:!0}).to(t,{autoAlpha:1,duration:1,stagger:.05,ease:`power4.out`}).to(e,{scale:1,duration:50},`<`),r=n.totalDuration(),i=performance.now(),c=null,l=0;o=window.setTimeout(s,Math.ceil(r/hg*1e3)+50);let u=e=>{if(c===null)c=e;else{let t=(e-i)/1e3*hg,a=Math.min(gg,Math.max(0,(e-c)/1e3));c=e,l=Math.min(r,Math.max(l+a*hg,t)),n.totalTime(l,!0)}if(l>=r){s();return}a=window.requestAnimationFrame(u)};a=window.requestAnimationFrame(u)},n);return()=>{window.cancelAnimationFrame(a),window.clearTimeout(o),c.revert()}},[]),(0,W.jsx)(`div`,{className:`hello-loader${e?` is-leaving`:``}`,"aria-label":`Loading iDavid portfolio`,children:(0,W.jsx)(`div`,{ref:n,className:`hello-loader-mark`,"aria-hidden":`true`,children:(0,W.jsxs)(`svg`,{width:`100%`,id:`hello-text`,xmlns:`http://www.w3.org/2000/svg`,viewBox:`0 0 300 99.16`,children:[(0,W.jsx)(`title`,{children:`hello`}),mg.map((e,t)=>(0,W.jsx)(`ellipse`,{cx:e.cx,cy:e.cy,rx:e.rx,ry:e.ry},t))]})})})}),vg=[.795,.654,.479,.47,.473,.447,.459,.427,.655,1,.465,.486,.51,.41,.51,.388,.483,.439,.445,.46,.434,.457,.446,.448,.46,.496,.523,.442,.48,.463,.43,.42,.427,.443,.478,.439,.498,.458,.443,.509,.416,.539,.452,.481,.502,.496,.419,.496,.444,.458,.449,.47,.502,.494,.448,.478,.455,.433,.443,.577,.437,.51,.405,.481,.433,.492,.437,.43,.409,.486,.453,.446,.472,.471,.528,.399,.546,.621,.593,.558,.581,.648,.632,.58,.559,.569,.63,.63],yg=[{start:4.5,end:25.1,paragraphs:[`Good day, and thanks for tuning in.`,`I'm David.`,`In today's episode, I'll be sharing a little about myself, my journey into software engineering, the experiences that have shaped how I build, and why I've developed such a strong appreciation for the details.`,`We'll explore a little bit of technology, product thinking, creativity and the occasional obsession with getting things just right.`,`This should take about four minutes, so get comfortable.`,`Let's get into it.`]},{start:31.4,end:239.2,paragraphs:[`I’m a software engineer with over a decade of experience turning ideas into working software. Somewhere along that journey, I developed a habit of questioning almost everything, especially the little details that determine whether a product feels thoughtfully made or simply put together.`,`My journey started with HTML and website templates. At university, I spent time creating blogs and experimenting with websites. What caught my attention wasn't how quickly I could put a page together, but the decisions behind its appearance and behaviour. I wanted to understand what made certain designs appealing, why some layouts felt natural and why others didn't.`,`I was developing an appreciation for the craft long before I knew what to call it.`,`During my first year at university, I met someone building a mobile application. Watching him work opened up a world I hadn't properly considered. I was curious about how an idea could become something people could hold, interact with and depend on. I asked him to teach me, and that eventually became my introduction to programming.`,`That experience changed the direction of my curiosity.`,`I started paying attention to the relationship between what engineers create and how people respond to it. A seemingly minor design decision could completely change how someone understood an application. It made me realise that the success of an interface isn't determined by the code alone. There's an entire human experience behind every interaction.`,`Learning alongside my friend also brought out my competitive side. I wanted to improve, understand more and build things I could genuinely be proud of. That mindset eventually became part of how I approach every project: I'm rarely satisfied simply because something works.`,`Over the years, I've built and contributed to products across different teams, businesses and industries. From web and mobile applications to backend infrastructure and integrations, I've had the opportunity to work through different stages of bringing software to life. Some of my work remains private under professional confidentiality agreements, but the experiences have all contributed to my growth.`,`I enjoy moving between understanding a problem, shaping a solution and engineering the details that make it possible. To me, product thinking, design and engineering belong in the same conversation.`,`I'm particularly interested in building software that combines thoughtful experiences with strong technical foundations. Performance, accessibility, maintainability, visual consistency and the smallest interaction details all matter to me.`,`My curiosity has also taken me into artificial intelligence, particularly intelligent agents and the new possibilities they introduce to software. I enjoy exploring emerging technologies, not just for the excitement of something new, but for the problems they might help us solve differently.`,`I still find the process of creating something from an idea incredibly rewarding. There's always another approach to explore, another detail to improve and another opportunity to make something better.`,`Ultimately, I want the things I build to be useful, dependable and enjoyable to experience. I want people to recognise the thought behind them, even when they never see the work that went into making them.`,`That's the kind of work I want my name associated with.`]},{start:240,end:274,paragraphs:[`And that's a little about me.`,`If you've made it this far, perhaps there's a reason our paths crossed.`,`I'm always interested in meeting people with ambitious ideas, challenging problems and a genuine appreciation for building great products.`,`Whether you're starting something new, rethinking an existing product or looking for someone who can bring a technical vision to life, I'd love to be part of that journey.`,`If you think we could build something meaningful together, I'd be glad to hear from you.`,`You can explore some of my work around here, find me on LinkedIn, or simply reach out.`,`Until then, keep building interesting things.`,`I'm David. It's been a pleasure having you here.`]}];function bg(e){let t=Math.max(2,e.replace(/[^\w]/g,``).length);return/[.!?]$/.test(e)?t+=6:/[,;:—]$/.test(e)&&(t+=3.2),t}function xg(){let e=[],t=0;for(let n of yg){let r=n.paragraphs.map(e=>e.split(/\s+/).filter(Boolean)),i=r.map(e=>e.reduce((e,t)=>e+bg(t),0)+5),a=i.reduce((e,t)=>e+t,0),o=n.end-n.start,s=n.start;r.forEach((n,r)=>{let c=i[r]/a*o,l=s,u=l+c,d=n.reduce((e,t)=>e+bg(t),0),f=l,p=c*.94,m=n.map(e=>{let t=bg(e)/d*p,n=f;return f+=t,{text:e,start:n,end:f}});e.push({id:t++,start:l,end:u,words:m}),s=u})}return e}xg();var Sg=`-apple-system, BlinkMacSystemFont, "SF Pro Display", "Inter", "Helvetica Neue", Arial, sans-serif`;function Cg(e){return new Promise(t=>{let n=new Image;n.crossOrigin=`anonymous`,n.onload=()=>t(n),n.onerror=()=>t(null),n.src=e})}var wg=null;function Tg(){return wg||=Promise.all([Cg(`/illustrations/david-desk.png`),Cg(`/illustrations/david-lounge.png`)]),wg}var Eg=new WeakMap;function Dg(e){let t=Eg.get(e);if(t)return t;let n=document.createElement(`canvas`);n.width=e.width,n.height=e.height;let r=n.getContext(`2d`);if(!r)return n;r.drawImage(e,0,0);let i=n.width,a=n.height,o=r.getImageData(0,0,i,a),s=o.data,c=new Float32Array(i*a);for(let e=0;e<i*a;e++){let t=e*4,n=.299*s[t]+.587*s[t+1]+.114*s[t+2];c[e]=Math.max(0,Math.min(1,(245-n)/225))*(s[t+3]/255)}let l=i+1,u=new Float32Array(l*(a+1));for(let e=0;e<a;e++){let t=0,n=(e+1)*l,r=e*l,a=e*i;for(let e=0;e<i;e++)t+=c[a+e],u[n+e+1]=u[r+e+1]+t}for(let e=0;e<a;e++){let t=Math.max(0,e-5),n=Math.min(a,e+5+1);for(let r=0;r<i;r++){let a=Math.max(0,r-5),o=Math.min(i,r+5+1),d=(o-a)*(n-t),f=(u[n*l+o]-u[t*l+o]-u[n*l+a]+u[t*l+a])/d,p=1-Math.max(0,Math.min(1,(f-.62)/.25)),m=c[e*i+r]*(.14+.86*p),h=(e*i+r)*4;s[h]=242,s[h+1]=242,s[h+2]=238,s[h+3]=Math.round(m*255)}}return r.putImageData(o,0,0),Eg.set(e,n),n}function Og(e,t,n,r,i){t.forEach((t,a)=>e.fillText(t,n,r+a*i))}function kg(e,t,n,r=!1){let i=2048,a=1440,o=document.createElement(`canvas`);o.width=i,o.height=a;let s=o.getContext(`2d`);if(!s)return``;let c=r?`#141413`:`#ffffff`,l=r?`#f5f5f7`:`#1d1d1f`,u=r?`#a1a1a6`:`#8e8e93`,d=r?`rgba(245,245,247,0.20)`:`rgba(29,29,31,0.18)`,f=r?`rgba(255,255,255,0.10)`:`rgba(0,0,0,0.08)`,p=r?`#232325`:`#f5f5f7`,m=r?`rgba(255,255,255,0.12)`:`rgba(0,0,0,0.08)`;s.fillStyle=c,s.fillRect(0,0,i,a);let h=s.createLinearGradient(i/2-2,0,1026,0);h.addColorStop(0,`rgba(0,0,0,0)`),h.addColorStop(.5,f),h.addColorStop(1,`rgba(0,0,0,0)`),s.fillStyle=h,s.fillRect(i/2-2,160,4,1120),s.fillStyle=l,s.beginPath(),s.roundRect(128,424,34,34,8),s.fill(),s.fillStyle=c,s.font=`700 16px ${Sg}`,s.textAlign=`center`,s.fillText(`iD`,145,447),s.textAlign=`left`,s.fillStyle=u,s.font=`450 25px ${Sg}`,s.fillText(`About ↗  ·  22 Dec 2026  ·  4 min listen`,176,450),s.fillStyle=l,s.font=`660 88px ${Sg}`,Og(s,[`A little more`,`about me`],128,558,94),s.strokeStyle=u,s.lineWidth=2.8,s.lineCap=`round`,s.lineJoin=`round`,s.beginPath(),s.moveTo(182,718),s.quadraticCurveTo(146,716,138,754),s.moveTo(138,754),s.lineTo(132,738),s.moveTo(138,754),s.lineTo(152,746),s.stroke(),s.fillStyle=u,s.font=`italic 400 26px Georgia, serif`,s.fillText(`you’re now listening to `,196,734);let g=s.measureText(`you’re now listening to `).width;s.fillStyle=l,s.font=`700 26px Georgia, serif`,s.fillText(`A Little About Me`,196+g,734),s.fillStyle=u,s.font=`italic 400 25px Georgia, serif`;let _=`let me know what you think`;s.fillText(_,196,770);let v=s.measureText(_).width;s.strokeStyle=u,s.lineWidth=1.6,s.beginPath(),s.moveTo(196,776),s.lineTo(196+v,776),s.stroke(),s.fillStyle=l,s.beginPath(),s.arc(176,860,46,0,Math.PI*2),s.fill(),s.fillStyle=c,s.beginPath(),s.moveTo(166,844),s.lineTo(194,860),s.lineTo(166,876),s.closePath(),s.fill();let y=vg.length,b=648/y;s.fillStyle=d;for(let e=0;e<y;e++){let t=Math.max(12,Math.min(82,vg[e]*82)),n=252+e*b;s.beginPath(),s.roundRect(n,860-t/2,Math.max(3,b*.52),t,3),s.fill()}s.fillStyle=l,s.font=`600 25px ${Sg}`,s.fillText(`0:00`,252,962),s.fillStyle=u,s.font=`450 25px ${Sg}`,s.fillText(` / 4:36`,310,962),s.fillStyle=p,s.strokeStyle=m,s.lineWidth=2,s.beginPath(),s.roundRect(790,924,110,56,28),s.fill(),s.stroke(),s.save(),s.beginPath(),s.arc(818,952,22,0,Math.PI*2),s.clip(),s.fillStyle=r?`#3a3a3c`:`#e5e5ea`,s.fillRect(796,930,44,44),n&&(r?s.drawImage(Dg(n),796,930,44,44):s.drawImage(n,796,930,44,44)),s.restore(),s.fillStyle=l,s.font=`560 25px ${Sg}`,s.fillText(`1×`,852,961);let x=1134;return s.textAlign=`left`,s.fillStyle=l,s.font=`560 44px ${Sg}`,s.fillText(`Good day, and thanks for tuning in.`,x,466),s.fillStyle=r?`rgba(245,245,247,0.34)`:`rgba(29,29,31,0.34)`,s.font=`520 42px ${Sg}`,s.fillText(`I'm David.`,x,578),s.fillStyle=r?`rgba(245,245,247,0.18)`:`rgba(29,29,31,0.18)`,Og(s,[`In today's episode, I'll be sharing a little`,`about myself, my journey into software`,`engineering, the experiences that have`,`shaped how I build, and why I have`,`developed such a strong appreciation`,`for the details.`],x,690,58),o.toDataURL(`image/png`)}function Ag(e,t){let n=new Intl.DateTimeFormat(`en-US`,{...t?{timeZone:t}:{},hour:`numeric`,minute:`2-digit`,hour12:!0}).formatToParts(e),r=n.find(e=>e.type===`hour`)?.value??`12`,i=n.find(e=>e.type===`minute`)?.value??`00`;return{hour:r,minute:i,period:(n.find(e=>e.type===`dayPeriod`)?.value??``).toUpperCase(),dateLabel:new Intl.DateTimeFormat(`en-US`,{...t?{timeZone:t}:{},weekday:`short`,month:`short`,day:`numeric`}).format(e),tzName:new Intl.DateTimeFormat(`en-US`,{...t?{timeZone:t}:{},timeZoneName:`short`}).formatToParts(e).find(e=>e.type===`timeZoneName`)?.value??``,hour24:Number(new Intl.DateTimeFormat(`en-GB`,{...t?{timeZone:t}:{},hour:`2-digit`,hour12:!1}).format(e))%24,minuteNum:Number(i),second:Number(n.find(e=>e.type===`second`)?.value??`0`)}}function jg(e,t){let n=t?new Date(new Date(e).toLocaleString(`en-US`,{timeZone:t})):new Date(e),r=new Date(new Date(e).toLocaleString(`en-US`,{timeZone:`UTC`}));return Math.round((n.getTime()-r.getTime())/6e4)}function Mg(e){let t=jg(e,`Africa/Lagos`)-jg(e);if(t===0)return`Same time`;let n=Math.abs(t)/60,r=Number.isInteger(n)?`${n}h`:`${n.toFixed(1)}h`;return t>0?`+${r} ahead`:`−${r} behind`}function Ng(e,t,n,r){let i=e.createLinearGradient(0,0,0,n);r?(i.addColorStop(0,`#0f1c2e`),i.addColorStop(.28,`#192a40`),i.addColorStop(.5,`#2a3746`),i.addColorStop(.72,`#242322`),i.addColorStop(1,`#121110`)):(i.addColorStop(0,`#729bc4`),i.addColorStop(.26,`#9cb9d6`),i.addColorStop(.46,`#c7d3db`),i.addColorStop(.62,`#d9cfc0`),i.addColorStop(1,`#9b8368`)),e.fillStyle=i,e.fillRect(0,0,t,n);let a=e.createRadialGradient(t*.36,n*.56,30,t*.36,n*.56,t*.92);r?(a.addColorStop(0,`rgba(130, 165, 210, 0.16)`),a.addColorStop(1,`rgba(130, 165, 210, 0)`)):(a.addColorStop(0,`rgba(255, 246, 228, 0.52)`),a.addColorStop(1,`rgba(255, 246, 228, 0)`)),e.fillStyle=a,e.fillRect(0,0,t,n);let o=e.createLinearGradient(0,n*.56,t,n*.88);r?(o.addColorStop(0,`#2f2d2c`),o.addColorStop(.55,`#252220`),o.addColorStop(1,`#1a1816`)):(o.addColorStop(0,`#cbb79c`),o.addColorStop(.5,`#b69e80`),o.addColorStop(1,`#947c60`)),e.fillStyle=o,e.beginPath(),e.moveTo(0,n*.67),e.bezierCurveTo(t*.24,n*.59,t*.48,n*.62,t*.72,n*.69),e.bezierCurveTo(t*.84,n*.72,t*.93,n*.7,t,n*.67),e.lineTo(t,n),e.lineTo(0,n),e.closePath(),e.fill();let s=e.createLinearGradient(t*.12,n*.62,t*.88,n);r?(s.addColorStop(0,`#3a342e`),s.addColorStop(.42,`#28231e`),s.addColorStop(1,`#161412`)):(s.addColorStop(0,`#d8c2a5`),s.addColorStop(.44,`#bc9f7e`),s.addColorStop(1,`#8c7152`)),e.fillStyle=s,e.beginPath(),e.moveTo(0,n*.74),e.bezierCurveTo(t*.22,n*.68,t*.46,n*.79,t*.76,n*.73),e.bezierCurveTo(t*.88,n*.71,t*.95,n*.74,t,n*.76),e.lineTo(t,n),e.lineTo(0,n),e.closePath(),e.fill(),e.strokeStyle=r?`rgba(180, 196, 220, 0.14)`:`rgba(255, 248, 232, 0.42)`,e.lineWidth=3,e.beginPath(),e.moveTo(0,n*.74),e.bezierCurveTo(t*.22,n*.68,t*.46,n*.79,t*.76,n*.73),e.bezierCurveTo(t*.88,n*.71,t*.95,n*.74,t,n*.76),e.stroke();let c=e.createLinearGradient(0,n*.8,0,n);r?(c.addColorStop(0,`#1e1b19`),c.addColorStop(1,`#0d0c0b`)):(c.addColorStop(0,`#9d8263`),c.addColorStop(1,`#6f5941`)),e.fillStyle=c,e.beginPath(),e.moveTo(0,n*.86),e.bezierCurveTo(t*.28,n*.8,t*.56,n*.91,t,n*.84),e.lineTo(t,n),e.lineTo(0,n),e.closePath(),e.fill();let l=e.createLinearGradient(0,0,0,n);l.addColorStop(0,r?`rgba(0,0,0,0.28)`:`rgba(30,52,78,0.12)`),l.addColorStop(.5,`rgba(0,0,0,0)`),l.addColorStop(1,r?`rgba(0,0,0,0.34)`:`rgba(42,30,18,0.18)`),e.fillStyle=l,e.fillRect(0,0,t,n)}function Pg(e,t,n,r,i,a){e.beginPath(),e.roundRect(t,n,r,i,a)}function Fg(e,t,n,r,i,a){let o=r*.165,s=Ag(i),c=s.hour24<6||s.hour24>=18;e.save(),e.shadowColor=`rgba(0, 0, 0, 0.24)`,e.shadowBlur=28,e.shadowOffsetY=12,Pg(e,t,n,r,r,o);let l=e.createLinearGradient(t,n,t+r*.25,n+r);a?(l.addColorStop(0,`#1f3b68`),l.addColorStop(.55,`#132544`),l.addColorStop(1,`#0b1528`)):(l.addColorStop(0,`#2d7cd1`),l.addColorStop(.58,`#1e5ba6`),l.addColorStop(1,`#143f7a`)),e.fillStyle=l,e.fill(),e.restore(),e.save(),Pg(e,t,n,r,r,o),e.clip();let u=e.createRadialGradient(t+r*.82,n+r*.14,6,t+r*.82,n+r*.14,r*.72);u.addColorStop(0,`rgba(180, 222, 255, 0.26)`),u.addColorStop(1,`rgba(180, 222, 255, 0)`),e.fillStyle=u,e.fillRect(t,n,r,r),e.restore(),Pg(e,t+.75,n+.75,r-1.5,r-1.5,o),e.strokeStyle=`rgba(255, 255, 255, 0.20)`,e.lineWidth=1.5,e.stroke(),e.fillStyle=`rgba(255, 255, 255, 0.82)`,e.font=`600 18px ${Sg}`,e.fillText(`YOURS`,t+28,n+28+18);let d=t+r-28-20,f=n+28+18;if(e.save(),c)e.fillStyle=`#fde68a`,e.beginPath(),e.arc(d,f,15,0,Math.PI*2),e.fill(),e.fillStyle=a?`#1b355e`:`#2972c4`,e.beginPath(),e.arc(d+7,f-5,13,0,Math.PI*2),e.fill();else{e.fillStyle=`#ffd54a`,e.beginPath(),e.arc(d,f,11,0,Math.PI*2),e.fill(),e.strokeStyle=`#ffd54a`,e.lineWidth=2.6,e.lineCap=`round`;for(let t=0;t<8;t++){let n=t*Math.PI/4;e.beginPath(),e.moveTo(d+Math.cos(n)*15,f+Math.sin(n)*15),e.lineTo(d+Math.cos(n)*19.5,f+Math.sin(n)*19.5),e.stroke()}}e.restore(),e.fillStyle=`#ffffff`,e.font=`300 78px ${Sg}`;let p=`${s.hour}:${s.minute}`;e.fillText(p,t+28-3,n+28+114);let m=e.measureText(p).width;e.fillStyle=`rgba(255, 255, 255, 0.78)`,e.font=`600 22px ${Sg}`,e.fillText(s.period,t+28+m+6,n+28+112),e.fillStyle=`rgba(255, 255, 255, 0.94)`,e.font=`600 22px ${Sg}`,e.fillText(`Local Time`,t+28,n+r-28-32),e.fillStyle=`rgba(255, 255, 255, 0.74)`,e.font=`500 18px ${Sg}`;let h=s.tzName?`${s.dateLabel} · ${s.tzName}`:s.dateLabel;e.fillText(h,t+28,n+r-28-4)}function Ig(e,t,n,r,i,a){let o=r*.165,s=Ag(i,`Africa/Lagos`),c=Mg(i);e.save(),e.shadowColor=`rgba(0, 0, 0, 0.22)`,e.shadowBlur=28,e.shadowOffsetY=12,Pg(e,t,n,r,r,o);let l=e.createLinearGradient(t,n,t+r,n+r);a?(l.addColorStop(0,`#26282e`),l.addColorStop(1,`#15161a`)):(l.addColorStop(0,`#fafbfd`),l.addColorStop(1,`#e8ecf1`)),e.fillStyle=l,e.fill(),e.restore(),e.save(),Pg(e,t,n,r,r,o),e.clip(),e.strokeStyle=a?`rgba(255,255,255,0.05)`:`rgba(17,24,39,0.045)`,e.lineWidth=2,e.beginPath(),e.arc(t+r*.88,n+r*.18,r*.56,0,Math.PI*2),e.stroke(),e.beginPath(),e.arc(t+r*.88,n+r*.18,r*.84,0,Math.PI*2),e.stroke(),e.restore(),Pg(e,t+.75,n+.75,r-1.5,r-1.5,o),e.strokeStyle=a?`rgba(255, 255, 255, 0.14)`:`rgba(255, 255, 255, 0.85)`,e.lineWidth=1.5,e.stroke();let u=a?`#f5f5f7`:`#1d1d1f`,d=a?`#9a9aa2`:`#6e6e73`;e.fillStyle=d,e.font=`600 18px ${Sg}`,e.fillText(`MINE · WAT`,t+28,n+28+18);let f=t+r-28-24,p=n+28+24;e.save(),e.fillStyle=a?`#111216`:`#ffffff`,e.beginPath(),e.arc(f,p,24,0,Math.PI*2),e.fill(),e.strokeStyle=a?`rgba(255,255,255,0.22)`:`rgba(29,29,31,0.14)`,e.lineWidth=1.6,e.stroke(),e.strokeStyle=a?`#f5f5f7`:`#171719`,e.lineWidth=1.8,e.lineCap=`butt`;for(let t=0;t<12;t++){let n=t*Math.PI/6-Math.PI/2;e.beginPath(),e.moveTo(f+Math.cos(n)*19.68,p+Math.sin(n)*19.68),e.lineTo(f+Math.cos(n)*22.32,p+Math.sin(n)*22.32),e.stroke()}e.strokeStyle=a?`rgba(245,245,247,0.62)`:`rgba(23,23,25,0.62)`,e.lineWidth=.8;for(let t=0;t<60;t++){if(t%5==0)continue;let n=t*Math.PI/30-Math.PI/2;e.beginPath(),e.moveTo(f+Math.cos(n)*20.88,p+Math.sin(n)*20.88),e.lineTo(f+Math.cos(n)*22.32,p+Math.sin(n)*22.32),e.stroke()}let m=(s.hour24%12+s.minuteNum/60)*Math.PI/6-Math.PI/2;e.strokeStyle=u,e.lineWidth=2.7,e.lineCap=`round`,e.beginPath(),e.moveTo(f,p),e.lineTo(f+Math.cos(m)*11.52,p+Math.sin(m)*11.52),e.stroke();let h=(s.minuteNum+s.second/60)*Math.PI/30-Math.PI/2;e.lineWidth=1.9,e.beginPath(),e.moveTo(f,p),e.lineTo(f+24*.65*Math.cos(h),p+24*.65*Math.sin(h)),e.stroke();let g=s.second*Math.PI/30-Math.PI/2;e.strokeStyle=`#f97316`,e.lineWidth=1.1,e.beginPath(),e.moveTo(f-Math.cos(g)*4.32,p-Math.sin(g)*4.32),e.lineTo(f+24*.74*Math.cos(g),p+24*.74*Math.sin(g)),e.stroke(),e.fillStyle=`#ff9f0a`,e.beginPath(),e.arc(f,p,2.2,0,Math.PI*2),e.fill(),e.restore(),e.fillStyle=u,e.font=`300 78px ${Sg}`;let _=`${s.hour}:${s.minute}`;e.fillText(_,t+28-3,n+28+114);let v=e.measureText(_).width;e.fillStyle=d,e.font=`600 22px ${Sg}`,e.fillText(s.period,t+28+v+6,n+28+112),e.fillStyle=u,e.font=`600 22px ${Sg}`,e.fillText(`David · UTC+1`,t+28,n+r-28-32),e.fillStyle=d,e.font=`500 18px ${Sg}`,e.fillText(`${s.dateLabel} · ${c}`,t+28,n+r-28-4)}function Lg(e,t){if(e>=60&&e<=408&&t>=126&&t<=474)return`visitor-time`;if(e>=436&&e<=784&&t>=126&&t<=474)return`david-time`;if(Math.hypot(e-897,t-224)<=42)return`status-time`;if(Math.hypot(e-897,t-286)<=40)return`wifi`;if(Math.hypot(e-897,t-1316)<=48)return`search`;if(Math.hypot(e-408,t-1316)<=18)return`pages-home`;if(Math.hypot(e-436,t-1316)<=18)return`pages-work`;let n=[`whatsapp`,`linkedin`,`github`,`x`,`notes`,`mail`],r=[606,906];for(let i=0;i<n.length;i++){let a=60+i%3*273,o=r[Math.floor(i/3)];if(e>=a-16&&e<=a+178+16&&t>=o-12&&t<=o+178+52)return n[i]}let i=[`sydhustle`,`homerun`,`spotify`];for(let n=0;n<i.length;n++){let r=628+n*162;if(e>=824&&e<=970&&t>=r-12&&t<=r+122+40)return i[n]}return null}function Rg(e,t,n,r,i,a){let o=i*.23,s=n+i/2,c=r+i/2;switch(e.save(),e.shadowColor=`rgba(0, 0, 0, 0.24)`,e.shadowBlur=i*.14,e.shadowOffsetY=i*.05,Pg(e,n,r,i,i,o),e.fillStyle=`#000`,e.fill(),e.restore(),e.save(),Pg(e,n,r,i,i,o),e.clip(),t){case`mail`:{let t=e.createLinearGradient(n,r,n+i*.2,r+i);t.addColorStop(0,`#2678f4`),t.addColorStop(.52,`#168ff4`),t.addColorStop(1,`#12c3ef`),e.fillStyle=t,e.fillRect(n,r,i,i);let a=i*.7,o=i*.45,c=n+i*.15,l=r+i*.28;e.fillStyle=`#ffffff`,e.beginPath(),e.roundRect(c,l,a,o,i*.065),e.fill(),e.strokeStyle=`#1689f5`,e.lineWidth=Math.max(2.5,i*.022),e.lineJoin=`round`,e.beginPath(),e.moveTo(c+a*.035,l+o*.055),e.lineTo(s,l+o*.62),e.lineTo(c+a*.965,l+o*.055),e.stroke(),e.strokeStyle=`#1689f5`,e.lineWidth=Math.max(2,i*.019),e.beginPath(),e.moveTo(c+a*.035,l+o*.93),e.lineTo(c+a*.32,l+o*.52),e.moveTo(c+a*.965,l+o*.93),e.lineTo(c+a*.68,l+o*.52),e.stroke();break}case`notes`:{e.fillStyle=`#fbfbfc`,e.fillRect(n,r,i,i);let t=i*.28,a=e.createLinearGradient(n,r,n,r+t);a.addColorStop(0,`#ffd84d`),a.addColorStop(1,`#f4b908`),e.fillStyle=a,e.fillRect(n,r,i,t),e.strokeStyle=`#d1d5db`,e.lineWidth=Math.max(2,i*.016),e.setLineDash([i*.045,i*.032]),e.beginPath(),e.moveTo(n+i*.08,r+t+i*.06),e.lineTo(n+i*.92,r+t+i*.06),e.stroke(),e.setLineDash([]),e.strokeStyle=`#e2e5ea`,e.lineWidth=Math.max(2,i*.014);for(let a=1;a<=3;a++){let o=r+t+i*(.08+a*.165);e.beginPath(),e.moveTo(n+i*.08,o),e.lineTo(n+i*.92,o),e.stroke()}break}case`photos`:{e.fillStyle=`#ffffff`,e.fillRect(n,r,i,i);let t=[`#ff9f0a`,`#ffd60a`,`#8cd138`,`#30c47a`,`#32ade6`,`#5856d6`,`#af52de`,`#ff375f`];e.save(),e.translate(s,c),e.globalCompositeOperation=`multiply`;for(let n=0;n<8;n++){e.save(),e.rotate(n*Math.PI/4),e.fillStyle=t[n],e.globalAlpha=.86;let r=i*.21,a=i*.34;e.beginPath(),e.roundRect(-r/2,-i*.39,r,a,r/2),e.fill(),e.restore()}e.restore();break}case`linkedin`:{e.fillStyle=`#117bb8`,e.fillRect(n,r,i,i),e.fillStyle=`#fff`,e.fillRect(n+110.63/404.81*i,r+157.29/404.81*i,41.89/404.81*i,135.33/404.81*i);let t=new Path2D(`M131.37,139.57c13.68,0,24.77-11.19,24.77-24.98s-11.09-24.97-24.77-24.97-24.77,11.18-24.77,24.97,11.09,24.98,24.77,24.98Z M219.48,221.58c0-19.02,8.76-30.36,25.52-30.36,15.4,0,22.81,10.88,22.81,30.36v71.04h41.69v-85.69c0-36.25-20.55-53.78-49.24-53.78s-40.78,22.36-40.78,22.36v-18.23h-40.18v135.33h40.18v-71.04Z`);e.save(),e.translate(n,r),e.scale(i/404.81,i/404.81),e.fill(t),e.restore();break}case`spotify`:{e.fillStyle=`#1ed760`,e.fillRect(n,r,i,i);let t=new Path2D(`M175.75,73c-56.75,0-102.75,46-102.75,102.75s46.01,102.75,102.75,102.75,102.75-46,102.75-102.75-46-102.75-102.75-102.75ZM223.02,221.47c-2.06,3.08-5.65,4.11-8.74,2.05-24.15-14.9-54.46-17.98-90.42-9.76-3.6,1.03-6.68-1.54-7.71-4.62-1.03-3.6,1.54-6.68,4.62-7.71,39.05-8.73,72.95-5.14,99.67,11.3,3.6,1.54,4.11,5.65,2.57,8.73ZM235.35,193.22c-2.57,3.6-7.19,5.14-10.79,2.57-27.74-16.96-69.87-22.09-102.24-11.82-4.11,1.03-8.73-1.03-9.76-5.14-1.03-4.11,1.03-8.73,5.14-9.76,37.5-11.3,83.74-5.65,115.6,13.87,3.08,1.54,4.62,6.68,2.05,10.27ZM236.37,164.45c-32.88-19.52-87.85-21.58-119.19-11.82-5.14,1.54-10.28-1.54-11.82-6.16-1.54-5.14,1.54-10.28,6.17-11.82,36.48-10.79,96.59-8.73,134.61,13.87,4.62,2.57,6.16,8.73,3.6,13.36-2.57,3.6-8.73,5.14-13.36,2.57Z`);e.save(),e.translate(n,r),e.scale(i/351.5,i/351.5),e.fillStyle=`#fff`,e.fill(t),e.restore();break}case`x`:{e.fillStyle=`#121214`,e.fillRect(n,r,i,i);let t=new Path2D(`M1105.09,832.46l466.98-499.47h-177.34l-366.53,392.05-280.68-392.05h-485.02l491,685.85-491,525.17h177.34l390.57-417.76,299.07,417.76h485.02l-509.41-711.55ZM512.41,461.43h169.1l683.08,954.14h-169.1L512.41,461.43Z`);e.save(),e.translate(n,r),e.scale(i/1877,i/1877),e.fillStyle=`#fff`,e.fill(t),e.restore();break}case`github`:{let t=e.createLinearGradient(n,r,n,r+i);t.addColorStop(0,`#2d333b`),t.addColorStop(1,`#101419`),e.fillStyle=t,e.fillRect(n,r,i,i);let a=i*.62/24;e.save(),e.translate(s-12*a,c-12*a),e.scale(a,a),e.fillStyle=`#ffffff`;let o=new Path2D(`M12 1.5C6.2 1.5 1.5 6.2 1.5 12c0 4.64 3.01 8.58 7.18 9.97.52.1.72-.23.72-.5v-1.76c-2.92.63-3.54-1.41-3.54-1.41-.48-1.22-1.17-1.54-1.17-1.54-.95-.65.07-.64.07-.64 1.05.07 1.61 1.08 1.61 1.08.94 1.6 2.46 1.14 3.06.87.1-.68.37-1.14.67-1.4-2.33-.26-4.78-1.16-4.78-5.18 0-1.14.41-2.08 1.08-2.81-.11-.27-.47-1.33.1-2.77 0 0 .88-.28 2.89 1.07a10.04 10.04 0 0 1 5.26 0c2-1.35 2.88-1.07 2.88-1.07.57 1.44.21 2.5.1 2.77.67.73 1.08 1.67 1.08 2.81 0 4.03-2.46 4.91-4.8 5.17.38.33.71.97.71 1.95v2.89c0 .28.19.61.73.5A10.5 10.5 0 0 0 22.5 12C22.5 6.2 17.8 1.5 12 1.5Z`);e.fill(o),e.restore();break}case`whatsapp`:{let t=new Path2D(`M356.46,427H70.54c-38.8,0-70.54-31.74-70.54-70.54V70.54C0,31.74,31.74,0,70.54,0h285.91c38.8,0,70.54,31.74,70.54,70.54v285.91c0,38.8-31.74,70.54-70.54,70.54Z`),a=new Path2D(`M359.08,209.76c0,78.32-63.99,141.82-142.92,141.82-25.07,0-48.62-6.4-69.09-17.65l-79.14,25.15,25.8-76.09c-13.02-21.38-20.5-46.44-20.5-73.23,0-78.33,63.99-141.83,142.93-141.83,78.93,0,142.92,63.5,142.92,141.83h0ZM216.15,90.51c-66.28,0-120.17,53.48-120.17,119.24,0,26.08,8.5,50.25,22.89,69.91l-15.01,44.28,46.17-14.67c18.97,12.45,41.7,19.71,66.12,19.71,66.25,0,120.16-53.49,120.16-119.23,0-65.76-53.91-119.24-120.16-119.24h0ZM288.33,242.42c-.89-1.45-3.22-2.32-6.71-4.06-3.51-1.73-20.74-10.15-23.95-11.31-3.21-1.16-5.56-1.74-7.88,1.73-2.34,3.48-9.05,11.31-11.1,13.63-2.04,2.32-4.08,2.61-7.58.87-3.51-1.73-14.8-5.42-28.18-17.25-10.41-9.23-17.44-20.6-19.49-24.08-2.03-3.47-.2-5.35,1.53-7.09,1.58-1.56,3.51-4.06,5.26-6.08,1.76-2.04,2.34-3.49,3.51-5.81,1.17-2.32.59-4.34-.3-6.08-.87-1.73-7.88-18.84-10.8-25.81-2.9-6.95-5.83-6.69-7.88-6.69s-5.82.61-5.82.61c0,0-7.02.87-10.23,4.35-3.21,3.47-12.26,11.89-12.26,28.98s12.54,33.64,14.29,35.95c1.76,2.32,24.23,38.57,59.85,52.49,35.62,13.91,35.62,9.27,42.05,8.69,6.41-.57,20.72-8.4,23.65-16.52,2.92-8.12,2.92-15.09,2.05-16.53h0Z`);e.save(),e.translate(n,r),e.scale(i/427,i/427),e.fillStyle=e.createLinearGradient(0,0,0,427);let o=e.fillStyle;o.addColorStop(0,`#06853a`),o.addColorStop(1,`#4ac14b`),e.fill(t),e.fillStyle=`#ffffff`,e.fill(a),e.restore();break}case`sydhustle`:{let t=e.createLinearGradient(n,r,n+i,r+i);t.addColorStop(0,`#f0824f`),t.addColorStop(.55,`#c9522e`),t.addColorStop(1,`#7c2b18`),e.fillStyle=t,e.fillRect(n,r,i,i);let a=e.createRadialGradient(s,r+i*.22,4,s,r+i*.22,i*.68);a.addColorStop(0,`rgba(255, 224, 180, 0.35)`),a.addColorStop(1,`rgba(255, 224, 180, 0)`),e.fillStyle=a,e.fillRect(n,r,i,i),e.fillStyle=`rgba(255, 255, 255, 0.92)`,e.beginPath();let o=n+i*.74,l=r+i*.27,u=i*.085;e.moveTo(o,l-u),e.quadraticCurveTo(o,l,o+u,l),e.quadraticCurveTo(o,l,o,l+u),e.quadraticCurveTo(o,l,o-u,l),e.quadraticCurveTo(o,l,o,l-u),e.fill(),e.fillStyle=`#ffffff`,e.font=`700 ${Math.round(i*.42)}px ${Sg}`,e.textAlign=`center`,e.textBaseline=`middle`,e.fillText(`sH`,s-i*.03,c+i*.07),e.textAlign=`left`,e.textBaseline=`alphabetic`;break}case`growli`:{let t=e.createLinearGradient(n,r,n+i*.5,r+i);t.addColorStop(0,`#62cf72`),t.addColorStop(.55,`#2b7c4a`),t.addColorStop(1,`#123d24`),e.fillStyle=t,e.fillRect(n,r,i,i),e.save(),e.strokeStyle=`#ffffff`,e.lineWidth=Math.max(4,i*.055),e.lineCap=`round`,e.beginPath(),e.moveTo(s,c+i*.28),e.lineTo(s,c-i*.02),e.stroke(),e.fillStyle=`#e7ffea`,e.beginPath(),e.moveTo(s,c+i*.02),e.bezierCurveTo(s+i*.05,c-i*.22,s+i*.28,c-i*.26,s+i*.28,c-i*.1),e.bezierCurveTo(s+i*.28,c+i*.06,s+i*.12,c+i*.08,s,c+i*.02),e.fill(),e.beginPath(),e.moveTo(s,c+i*.1),e.bezierCurveTo(s-i*.04,c-i*.12,s-i*.24,c-i*.14,s-i*.24,c-i*.01),e.bezierCurveTo(s-i*.24,c+i*.12,s-i*.1,c+i*.14,s,c+i*.1),e.fill(),e.restore();break}case`homerun`:{let t=e.createLinearGradient(n,r,n+i,r+i);t.addColorStop(0,`#ff805d`),t.addColorStop(1,`#c8323e`),e.fillStyle=t,e.fillRect(n,r,i,i),e.save(),e.translate(s,c+i*.02),e.fillStyle=`#fff`,e.beginPath(),e.moveTo(-i*.34,-i*.04),e.lineTo(0,-i*.34),e.lineTo(i*.34,-i*.04),e.lineTo(i*.26,i*.04),e.lineTo(i*.26,i*.28),e.lineTo(-i*.26,i*.28),e.lineTo(-i*.26,i*.04),e.closePath(),e.fill(),e.fillStyle=`#d9494a`,e.beginPath(),e.arc(0,i*.08,i*.055,0,Math.PI*2),e.fill(),e.restore();break}}e.restore(),Pg(e,n+.75,r+.75,i-1.5,i-1.5,o),e.strokeStyle=`rgba(255, 255, 255, 0.22)`,e.lineWidth=1.5,e.stroke(),a&&(e.save(),e.font=`500 22px ${Sg}`,e.textAlign=`center`,e.shadowColor=`rgba(0, 0, 0, 0.45)`,e.shadowBlur=10,e.shadowOffsetY=2,e.fillStyle=`#ffffff`,e.fillText(a,s,r+i+32),e.restore())}function zg(e,t=!1){let n=1024,r=1488,i=document.createElement(`canvas`);i.width=n,i.height=r;let a=i.getContext(`2d`);if(!a)return``;Ng(a,n,r,t);let o=Ag(e,`Africa/Lagos`);a.save(),a.fillStyle=`#ffffff`,a.font=`600 22px ${Sg}`,a.textAlign=`center`,a.shadowColor=`rgba(0,0,0,0.32)`,a.shadowBlur=8,a.fillText(`${o.hour}:${o.minute}`,897,224),a.restore(),a.save(),a.strokeStyle=`rgba(255, 255, 255, 0.34)`,a.lineWidth=4,a.beginPath(),a.arc(897,286,28,0,Math.PI*2),a.stroke(),a.strokeStyle=`rgba(255, 255, 255, 0.95)`,a.lineWidth=4,a.lineCap=`round`,a.setLineDash([7,7]),a.beginPath(),a.arc(897,286,28,-Math.PI*.72,Math.PI*.65),a.stroke(),a.setLineDash([]),a.strokeStyle=`#ffffff`,a.lineWidth=2.6;for(let e of[14,9])a.beginPath(),a.arc(897,293,e,Math.PI*1.24,Math.PI*1.76),a.stroke();a.fillStyle=`#ffffff`,a.beginPath(),a.arc(897,295,2.5,0,Math.PI*2),a.fill(),a.restore(),Fg(a,60,126,348,e,t),Ig(a,436,126,348,e,t),a.save(),a.font=`500 21px ${Sg}`,a.textAlign=`center`,a.fillStyle=`#ffffff`,a.shadowColor=`rgba(0, 0, 0, 0.4)`,a.shadowBlur=10,a.fillText(`Yours`,234,506),a.fillText(`Mine`,610,506),a.restore();let s=[{id:`whatsapp`,label:`WhatsApp`},{id:`linkedin`,label:`LinkedIn`},{id:`github`,label:`GitHub`},{id:`x`,label:`X`},{id:`notes`,label:`Notes`},{id:`mail`,label:`Mail`}],c=[606,906];s.forEach((e,t)=>{let n=t%3,r=Math.floor(t/3),i=60+n*273,o=c[r];Rg(a,e.id,i,o,178,e.label)});let l=[`sydhustle`,`homerun`,`spotify`],u=52+122*l.length+40*(l.length-1);a.save(),a.shadowColor=`rgba(0, 0, 0, 0.22)`,a.shadowBlur=24,a.shadowOffsetY=8,Pg(a,818,602,158,u,52),a.fillStyle=t?`rgba(28, 30, 36, 0.56)`:`rgba(255, 255, 255, 0.30)`,a.fill(),a.restore(),Pg(a,818.75,602.75,156.5,u-1.5,52),a.strokeStyle=t?`rgba(255, 255, 255, 0.16)`:`rgba(255, 255, 255, 0.42)`,a.lineWidth=1.5,a.stroke(),l.forEach((e,t)=>{let n=628+t*162;Rg(a,e,836,n,122)});let d=1316;return a.save(),a.fillStyle=`#ffffff`,a.beginPath(),a.arc(408,d,7,0,Math.PI*2),a.fill(),a.fillStyle=`rgba(255, 255, 255, 0.45)`,a.beginPath(),a.arc(436,d,7,0,Math.PI*2),a.fill(),a.restore(),a.save(),a.fillStyle=t?`rgba(30, 32, 38, 0.62)`:`rgba(255, 255, 255, 0.30)`,a.beginPath(),a.arc(897,d,42,0,Math.PI*2),a.fill(),a.strokeStyle=t?`rgba(255, 255, 255, 0.18)`:`rgba(255, 255, 255, 0.44)`,a.lineWidth=1.6,a.stroke(),a.strokeStyle=`#ffffff`,a.lineWidth=4,a.lineCap=`round`,a.beginPath(),a.arc(894,1313,13,0,Math.PI*2),a.stroke(),a.beginPath(),a.moveTo(904,1323),a.lineTo(913,1332),a.stroke(),a.restore(),i.toDataURL(`image/png`)}function Bg(e){let t=Math.max(0,Math.min(1,e));return{angle:(1-Math.min(1,t/.96))*Math.PI,coverFocusEdge:1.25-Math.min(1,t/.45)*1.1,innerDefocus:(1-t)**.65}}var Vg=(0,y.createContext)(void 0);function Hg(){let e=(0,y.useContext)(Vg);if(!e)throw Error(`Foldable phone parts must be inside FoldablePhone.`);return e}function Ug({value:e,defaultValue:t=0,onValueChange:n,duration:r=2,children:i,className:a=``,...o}){let s=ku(e??t),c=ku(0),l=Fu(),u=(0,y.useRef)(e??t),d=(0,y.useRef)(0),f=(0,y.useRef)(e??t),p=(0,y.useRef)(void 0),m=(0,y.useRef)(void 0);(0,y.useEffect)(()=>{e===void 0||Math.abs(e-f.current)<1e-6||(p.current?.stop(),u.current=Math.max(0,Math.min(1,e)),s.set(u.current))},[e,s]),(0,y.useEffect)(()=>{l&&(p.current?.stop(),m.current?.stop(),s.set(u.current),c.set(d.current))},[l,s,c]),(0,y.useEffect)(()=>()=>{p.current?.stop(),m.current?.stop()},[]),Ou(s,`change`,e=>{f.current=e,n?.(e)});function h(e){p.current?.stop(),u.current=Math.max(0,Math.min(1,e)),s.set(u.current)}function g(e,t=!1){let n=Math.max(0,Math.min(1,e));if(p.current?.stop(),u.current=n,t||l){s.set(n);return}let i=Math.abs(n-s.get());if(i<.001){s.set(n);return}p.current=ad(s,n,{duration:r*Math.max(.25,i),ease:`linear`})}function _(e=!1){g((p.current?.state===`running`?u.current:s.get())>=.5?0:1,e)}function v(e){m.current?.stop(),d.current=Math.max(0,Math.min(1,e)),c.set(d.current)}function b(e,t=!1){let n=Math.max(0,Math.min(1,e));if(m.current?.stop(),d.current=n,t||l){c.set(n);return}let r=Math.abs(n-c.get());if(r<.001){c.set(n);return}m.current=ad(c,n,{duration:.72*Math.max(.35,r),ease:[.22,1,.36,1]})}function x(e=!1){b((m.current?.state===`running`?d.current:c.get())>=.5?0:1,e)}return(0,W.jsx)(Vg.Provider,{value:{progress:s,orientation:c,setValue:h,toggle:_,goTo:g,setOrientation:v,goOrientation:b,toggleOrientation:x},children:(0,W.jsx)(`div`,{...o,className:`duo-root ${a}`,children:i})})}function Wg({children:e,className:t=``,...n}){return(0,W.jsx)(`div`,{...n,className:`duo-background ${t}`,"aria-hidden":`true`,children:e})}function Gg({className:e=``,...t}){return(0,W.jsx)(`a`,{...t,className:`duo-credit ${e}`,href:`https://www.apple.com/iphone-duo/`,target:`_blank`,rel:`noopener noreferrer`,children:`Model by Apple ↗`})}function Kg({sectionId:e,targetId:t,label:n,tone:r=`auto`,hideWhenVisible:i}){let[a,o]=(0,y.useState)(e===`top`),[s,c]=(0,y.useState)(!1);(0,y.useEffect)(()=>{let t=document.getElementById(e);if(!t||typeof IntersectionObserver>`u`){o(!0);return}let n=new IntersectionObserver(e=>{o(e[0]?.isIntersecting??!1)},{threshold:.35});return n.observe(t),()=>n.disconnect()},[e]),(0,y.useEffect)(()=>{if(!i||typeof IntersectionObserver>`u`){c(!1);return}let e=document.querySelector(i);if(!e)return;let t=new IntersectionObserver(e=>{c(e[0]?.isIntersecting??!1)},{threshold:.15});return t.observe(e),()=>t.disconnect()},[i]);let l=a&&!s;return(0,W.jsx)(`div`,{className:`scroll-cue-wrap${l?` is-visible`:``}${r===`light`?` is-light`:``}`,children:(0,W.jsx)(`a`,{className:`hero-scroll-cue`,href:`#${t}`,"aria-label":n,tabIndex:l?0:-1,onClick:e=>{e.preventDefault(),document.getElementById(t)?.scrollIntoView({behavior:`smooth`,block:`start`})},children:(0,W.jsx)(`svg`,{viewBox:`0 0 24 24`,"aria-hidden":`true`,children:(0,W.jsx)(`path`,{d:`M6.5 9.5 12 15l5.5-5.5`})})})})}var qg={zapiack:{artwork:`/work/zapiack.jpg`,gradient:`radial-gradient(circle at 30% 25%, #3d6bff 0%, #1c2463 48%, #0e102b 100%)`,scrim:`rgba(14, 18, 52, 0.72)`,badge:`Backend`,accent:`#6fa0ff`,icon:`signal`},growli:{artwork:`/work/growli.jpg`,gradient:`radial-gradient(circle at 65% 22%, #68b86b 0%, #1e4d32 50%, #0e2418 100%)`,scrim:`rgba(12, 34, 21, 0.72)`,badge:`Mobile`,accent:`#7cd986`,icon:`leaf`},mamba:{artwork:`/work/mamba.jpg`,gradient:`radial-gradient(circle at 35% 20%, #f05a8e 0%, #4e1c5c 52%, #190b24 100%)`,scrim:`rgba(32, 12, 46, 0.74)`,badge:`Full-Stack`,accent:`#ff85b1`,icon:`chart`},enlyte:{artwork:`/work/enlyte.jpg`,gradient:`radial-gradient(circle at 70% 25%, #d69362 0%, #344c6b 52%, #121c29 100%)`,scrim:`rgba(16, 26, 39, 0.72)`,badge:`Contract`,accent:`#f0b684`,icon:`layers`},sydhustle:{artwork:`/work/sydhustle.jpg`,gradient:`radial-gradient(circle at 50% 22%, #cf6544 0%, #4f462d 52%, #1f1b13 100%)`,scrim:`rgba(36, 29, 20, 0.74)`,badge:`Live App`,accent:`#f2a17b`,icon:`spark`},homerun:{artwork:`/work/homerun.jpg`,gradient:`radial-gradient(circle at 45% 20%, #3ba3cc 0%, #244f69 48%, #10212b 100%)`,scrim:`rgba(14, 30, 40, 0.72)`,badge:`Mobile UI`,accent:`#7ed5f5`,icon:`compass`},"idavid-portfolio":{artwork:`/work/idavid-portfolio.jpg`,gradient:`radial-gradient(circle at 50% 24%, #8a867f 0%, #2f2e2b 52%, #121211 100%)`,scrim:`rgba(18, 18, 17, 0.74)`,badge:`3D Web`,accent:`#e2dfd8`,icon:`cube`},kolomoni:{artwork:`/work/kolomoni.jpg`,gradient:`radial-gradient(circle at 42% 24%, #d99b2e 0%, #5c3a18 52%, #1f130a 100%)`,scrim:`rgba(33, 21, 10, 0.74)`,badge:`POS · QA`,accent:`#f7c566`,icon:`shield`},eposnow:{artwork:`/work/eposnow.jpg`,gradient:`radial-gradient(circle at 55% 22%, #3fb5a8 0%, #174d61 52%, #0b202b 100%)`,scrim:`rgba(10, 31, 41, 0.72)`,badge:`Remote QA`,accent:`#7be3d7`,icon:`check`},soundwave:{artwork:`/work/soundwave.jpg`,gradient:`radial-gradient(circle at 40% 22%, #ff5a79 0%, #591c4b 52%, #190a1f 100%)`,scrim:`rgba(28, 11, 34, 0.74)`,badge:`Streaming UI`,accent:`#ff8da3`,icon:`spark`},"events-guide":{artwork:`/work/events-guide.jpg`,gradient:`radial-gradient(circle at 60% 22%, #f59e0b 0%, #6b3410 52%, #1f1108 100%)`,scrim:`rgba(34, 18, 8, 0.74)`,badge:`Discovery`,accent:`#fbbf24`,icon:`compass`},"gooey-text":{artwork:`/work/gooey-text.jpg`,gradient:`radial-gradient(circle at 50% 24%, #8b5cf6 0%, #2e1d5c 52%, #110b24 100%)`,scrim:`rgba(18, 12, 38, 0.74)`,badge:`Creative Web`,accent:`#c4b5fd`,icon:`cube`},campingplan:{artwork:`/work/campingplan.jpg`,gradient:`radial-gradient(circle at 45% 20%, #34d399 0%, #14533c 52%, #092118 100%)`,scrim:`rgba(10, 34, 24, 0.74)`,badge:`Trip Planner`,accent:`#6ee7b7`,icon:`leaf`},stakewell:{artwork:`/work/stakewell.jpg`,gradient:`radial-gradient(circle at 38% 22%, #38bdf8 0%, #1d3a6b 52%, #0c172b 100%)`,scrim:`rgba(12, 23, 44, 0.74)`,badge:`Web3 · DeFi`,accent:`#7dd3fc`,icon:`chart`},"mobile-dashboard":{artwork:`/work/mobile-dashboard.jpg`,gradient:`radial-gradient(circle at 55% 22%, #2dd4bf 0%, #134e4a 52%, #07201e 100%)`,scrim:`rgba(8, 34, 32, 0.74)`,badge:`Mobile UI`,accent:`#5eead4`,icon:`layers`},"web-dashboard":{artwork:`/work/web-dashboard.jpg`,gradient:`radial-gradient(circle at 42% 24%, #60a5fa 0%, #1e3a8a 52%, #0b1636 100%)`,scrim:`rgba(12, 24, 56, 0.74)`,badge:`Admin UI`,accent:`#93c5fd`,icon:`chart`},pulsequeue:{artwork:`/work/pulsequeue.jpg`,gradient:`radial-gradient(circle at 50% 22%, #a78bfa 0%, #3b1f6e 52%, #140b29 100%)`,scrim:`rgba(22, 12, 44, 0.74)`,badge:`AI · Webhooks`,accent:`#c4b5fd`,icon:`signal`}},Jg={artwork:``,gradient:`radial-gradient(circle at 50% 25%, #5b5d66 0%, #26272c 55%, #121316 100%)`,scrim:`rgba(18, 19, 22, 0.74)`,badge:`Project`,accent:`#d9dce6`,icon:`spark`};function Yg(e){let t=e.toLowerCase();return t.includes(`javascript`)?{label:`JS`,bg:`#f5dc52`,color:`#1a1600`}:t.includes(`typescript`)?{label:`TS`,bg:`#3178c6`,color:`#fff`}:t.includes(`react native`)?{label:`RN`,bg:`#1c2a3a`,color:`#61dafb`}:t.includes(`flutter`)?{label:`Fl`,bg:`#0c2c4a`,color:`#47c5fb`}:t.includes(`react`)?{label:`Re`,bg:`#1d323e`,color:`#61dafb`}:t.includes(`next`)?{label:`Nx`,bg:`#111`,color:`#fff`}:t.includes(`node`)?{label:`Nd`,bg:`#2f6d37`,color:`#dff5e1`}:t.includes(`express`)?{label:`Ex`,bg:`#2b2b2b`,color:`#fff`}:t.includes(`python`)?{label:`Py`,bg:`#326692`,color:`#ffdf6b`}:t.includes(`expo`)?{label:`Xp`,bg:`#1c1d24`,color:`#fff`}:t.includes(`three`)?{label:`3D`,bg:`#1b1b1d`,color:`#f3f3f3`}:t.includes(`webgl`)?{label:`GL`,bg:`#6a1b2a`,color:`#ffd9e0`}:t.includes(`motion`)?{label:`Mo`,bg:`#ffe34a`,color:`#1b1700`}:t.includes(`vite`)?{label:`Vt`,bg:`#5a3ec8`,color:`#ffe57f`}:t.includes(`html`)?{label:`H5`,bg:`#e34f26`,color:`#fff`}:t.includes(`css`)?{label:`C3`,bg:`#264de4`,color:`#fff`}:t.includes(`openai`)?{label:`AI`,bg:`#1b1e23`,color:`#9ef0d0`}:t.includes(`webhook`)?{label:`WH`,bg:`#3f2e6b`,color:`#e2d4ff`}:t.includes(`api`)?{label:`API`,bg:`#203b54`,color:`#b5dcff`}:t.includes(`github`)?{label:`GH`,bg:`#161b22`,color:`#f0f6fc`}:t.includes(`git`)?{label:`Gt`,bg:`#c94a30`,color:`#fff`}:t.includes(`pos`)?{label:`POS`,bg:`#4a3216`,color:`#ffd68c`}:t.includes(`regression`)?{label:`RG`,bg:`#1d444d`,color:`#aef0ff`}:t.includes(`bug`)?{label:`QA`,bg:`#4a2030`,color:`#ffc2d6`}:t.includes(`functional`)?{label:`FT`,bg:`#1b4738`,color:`#b8f5dc`}:{label:e.slice(0,2).toUpperCase(),bg:`rgba(255,255,255,0.22)`,color:`#fff`}}function Xg({kind:e}){switch(e){case`signal`:return(0,W.jsxs)(`svg`,{viewBox:`0 0 16 16`,"aria-hidden":`true`,children:[(0,W.jsx)(`path`,{d:`M2.5 11.5c1.8-2.8 4-4.2 5.5-4.2s3.7 1.4 5.5 4.2M5 12.8c.9-1.4 1.9-2.1 3-2.1s2.1.7 3 2.1`}),(0,W.jsx)(`circle`,{cx:`8`,cy:`4.4`,r:`1.6`,fill:`currentColor`,stroke:`none`})]});case`leaf`:return(0,W.jsx)(`svg`,{viewBox:`0 0 16 16`,"aria-hidden":`true`,children:(0,W.jsx)(`path`,{d:`M13 3C7.2 3 3 6.2 3 12c5.8 0 10-3.2 10-9ZM3.2 12.5 8.8 7`})});case`chart`:return(0,W.jsx)(`svg`,{viewBox:`0 0 16 16`,"aria-hidden":`true`,children:(0,W.jsx)(`path`,{d:`M2.5 12.5h11M4.5 10V7.5M8 10V4.5M11.5 10V6`})});case`layers`:return(0,W.jsx)(`svg`,{viewBox:`0 0 16 16`,"aria-hidden":`true`,children:(0,W.jsx)(`path`,{d:`m8 2.5 5.5 3L8 8.5l-5.5-3 5.5-3ZM2.5 8.5 8 11.5l5.5-3M2.5 11.2 8 14.2l5.5-3`})});case`compass`:return(0,W.jsxs)(`svg`,{viewBox:`0 0 16 16`,"aria-hidden":`true`,children:[(0,W.jsx)(`circle`,{cx:`8`,cy:`8`,r:`5.5`}),(0,W.jsx)(`path`,{d:`m10.5 5.5-1.6 3.4-3.4 1.6 1.6-3.4 3.4-1.6Z`})]});case`cube`:return(0,W.jsx)(`svg`,{viewBox:`0 0 16 16`,"aria-hidden":`true`,children:(0,W.jsx)(`path`,{d:`m8 2 5 2.9v6.2L8 14l-5-2.9V4.9L8 2Zm0 6L3 5m5 3 5-3M8 8v6`})});case`shield`:return(0,W.jsxs)(`svg`,{viewBox:`0 0 16 16`,"aria-hidden":`true`,children:[(0,W.jsx)(`path`,{d:`M8 2 13 4v4c0 3.2-2.2 5.2-5 6-2.8-.8-5-2.8-5-6V4l5-2Z`}),(0,W.jsx)(`path`,{d:`m6 8 1.4 1.4L10.3 6.5`})]});case`check`:return(0,W.jsxs)(`svg`,{viewBox:`0 0 16 16`,"aria-hidden":`true`,children:[(0,W.jsx)(`circle`,{cx:`8`,cy:`8`,r:`5.5`}),(0,W.jsx)(`path`,{d:`m5.7 8.1 1.6 1.6 3.2-3.3`})]});default:return(0,W.jsx)(`svg`,{viewBox:`0 0 16 16`,"aria-hidden":`true`,children:(0,W.jsx)(`path`,{d:`M8 2.2 9.4 6.6 13.8 8 9.4 9.4 8 13.8 6.6 9.4 2.2 8l4.4-1.4L8 2.2Z`,fill:`currentColor`,stroke:`none`})})}}function Zg(e){return qg[e.id]??Jg}function Qg(e,t,n){let r=n/2;return((e-t+r)%n+n)%n-r}function $g(e){return 1-(1-e)**5}function e_({projects:e,selectedSkill:t,onClearFilter:n}){let r=e.length,i=r>=3,a=(0,y.useMemo)(()=>{let t=[];if(!i)return t;let n=Math.max(1,Math.ceil(7/r));for(let r=0;r<n;r++)e.forEach((e,n)=>{t.push({project:e,slotKey:`${e.id}-${r}`,baseIndex:n})});return t},[i,r,e]),o=(0,y.useMemo)(()=>{if(!i)return Math.max(0,(r-1)/2);let t=e.findIndex(e=>e.id===`sydhustle`);return t>=0?t:0},[i,r,e]),[s,c]=(0,y.useState)(()=>r?o%r:0),[l,u]=(0,y.useState)(!1),[d,f]=(0,y.useState)(null),[p,m]=(0,y.useState)({}),h=(0,y.useRef)(null),g=(0,y.useRef)([]),_=(0,y.useRef)(360),v=(0,y.useRef)(o),b=(0,y.useRef)(r?o%r:0),x=(0,y.useRef)(i?a.length:r),S=(0,y.useRef)(!0),C=(0,y.useRef)(!1),w=(0,y.useRef)(null),T=(0,y.useRef)(!1);T.current=d!==null;let E=(0,y.useRef)(!1),D=(0,y.useRef)(0),O=(0,y.useRef)(null),k=(0,y.useRef)(0),A=(0,y.useRef)(null),j=(0,y.useRef)(null),M=(0,y.useCallback)(()=>{let e=g.current,t=_.current,n=v.current,o=i?a.length:r;if(!o)return;for(let r=0;r<o;r++){let a=e[r];if(!a)continue;let s=i?Qg(r,n,o):r-n,c=Math.abs(s);if(i&&c>3.6){a.style.opacity=`0`,a.style.pointerEvents=`none`,a.style.visibility=`hidden`;continue}let l=s*t,u=c**1.35*20,d=Math.max(.84,1-Math.min(c,2.5)*.045),f=Math.max(-14,Math.min(14,s*5.2)),p=c<=1.35?1:Math.max(.16,1-(c-1.35)*.34);a.style.visibility=`visible`,a.style.pointerEvents=c<2.6?`auto`:`none`,a.style.opacity=p.toFixed(3),a.style.zIndex=String(Math.round(100-c*10)),a.style.transform=`translate3d(${l.toFixed(1)}px, ${u.toFixed(1)}px, 0) rotate(${f.toFixed(2)}deg) scale(${d.toFixed(4)})`}let s=Math.round(n),l=i?(s%r+r)%r:Math.max(0,Math.min(r-1,s));l!==b.current&&(b.current=l,c(l))},[i,r,a.length]),N=(0,y.useCallback)((e,t=900)=>{let n=i?e:Math.max(0,Math.min(r-1,e));if(E.current||t<=0){A.current=null,v.current=n,M();return}A.current={from:v.current,to:n,start:performance.now(),duration:t}},[i,r,M]),ee=(0,y.useCallback)(e=>{if(r<=1)return;let t=A.current?A.current.to:Math.round(v.current);D.current=0,N(t+e,850),k.current=performance.now()+1400},[N,r]),P=(0,y.useCallback)(e=>{if(r<=1)return;if(D.current=0,!i){N(e,750),k.current=performance.now()+1400;return}let t=v.current,n=e-(t%r+r)%r;n>r/2&&(n-=r),n<-r/2&&(n+=r),N(Math.round(t+n),850),k.current=performance.now()+1400},[N,i,r]);(0,y.useLayoutEffect)(()=>{let e=i?a.length:r;x.current=e,g.current.length=e,A.current=null,j.current=null,D.current=0,v.current=o;let t=r?Math.round(o)%r:0;b.current=t,c(t),k.current=performance.now()+450,M();let n=window.requestAnimationFrame(M);return()=>window.cancelAnimationFrame(n)},[i,r,o,e,a.length,M]),(0,y.useLayoutEffect)(()=>{let e=h.current;if(!e)return;let t=()=>{let e=g.current.find(Boolean)?.offsetWidth||Math.min(330,Math.max(238,window.innerHeight*.54*.61)),t=window.innerWidth<640?22:34;_.current=e+t,M()};t();let n=new ResizeObserver(t);return n.observe(e),()=>n.disconnect()},[r,M]),(0,y.useEffect)(()=>{let e=w.current;if(window.matchMedia(`(prefers-reduced-motion: reduce)`).matches&&u(!0),!e||typeof IntersectionObserver>`u`){u(!0);return}let t=new IntersectionObserver(e=>{let t=e[0]?.isIntersecting??!1;S.current=t,t&&(u(!0),k.current=Math.min(k.current,performance.now()+300))},{threshold:.16});return t.observe(e),()=>t.disconnect()},[]),(0,y.useEffect)(()=>{E.current=window.matchMedia(`(prefers-reduced-motion: reduce)`).matches;let e=0,t=n=>{let r=O.current===null?0:Math.min(.05,Math.max(0,(n-O.current)/1e3));O.current=n;let a=A.current;if(a){let e=Math.min(1,(n-a.start)/a.duration),t=$g(e);if(v.current=a.from+(a.to-a.from)*t,e>=1){let e=x.current;i&&e>0?v.current=(a.to%e+e)%e:v.current=a.to,A.current=null}M()}else if(i&&!j.current&&!E.current){let e=S.current&&!T.current&&n>=k.current,t=e?.145:0,i=e?2.4:4.2;if(D.current+=(t-D.current)*Math.min(1,r*i),Math.abs(D.current)>4e-4){let e=x.current,t=v.current+D.current*r;e>0&&(t=(t%e+e)%e),v.current=t,M()}else e||(D.current=0)}e=window.requestAnimationFrame(t)};return e=window.requestAnimationFrame(t),()=>{window.cancelAnimationFrame(e),O.current=null}},[i,M]),(0,y.useEffect)(()=>{if(!d)return;let t=t=>{if(t.key===`Escape`&&f(null),t.key===`ArrowRight`&&r>1){let t=(e.findIndex(e=>e.id===d.id)+1)%r;f(e[t]),P(t)}if(t.key===`ArrowLeft`&&r>1){let t=(e.findIndex(e=>e.id===d.id)-1+r)%r;f(e[t]),P(t)}};return window.addEventListener(`keydown`,t),()=>window.removeEventListener(`keydown`,t)},[r,P,d,e]);let F=e[s]??e[0],I=F?Zg(F):Jg,te=(0,y.useMemo)(()=>i?a:e.map((e,t)=>({project:e,slotKey:e.id,baseIndex:t})),[i,e,a]),ne=(0,y.useCallback)(e=>{m(t=>t[e]?t:{...t,[e]:!0})},[]);return(0,W.jsxs)(`section`,{ref:w,className:`invites-section`,id:`work`,"aria-label":`Selected work`,onKeyDown:e=>{d||(e.key===`ArrowRight`&&(e.preventDefault(),ee(1)),e.key===`ArrowLeft`&&(e.preventDefault(),ee(-1)))},children:[(0,W.jsxs)(`div`,{className:`invites-backdrop`,"aria-hidden":`true`,children:[(0,W.jsx)(zc,{mode:`wait`,children:F&&(0,W.jsx)(sd.div,{className:`invites-backdrop-layer`,initial:{opacity:.45},animate:{opacity:1},exit:{opacity:.45},transition:{duration:.35,ease:[.22,1,.36,1]},style:{background:I.gradient},children:I.artwork&&p[F.id]&&(0,W.jsx)(`img`,{src:I.artwork,alt:``,className:`invites-backdrop-img`})},F.id)}),(0,W.jsx)(`div`,{className:`invites-backdrop-vignette`})]}),(0,W.jsxs)(sd.div,{className:`invites-topbar`,initial:{opacity:0,y:-22},animate:l?{opacity:1,y:0}:{opacity:0,y:-22},transition:{duration:.65,ease:[.22,1,.36,1]},children:[(0,W.jsx)(`h2`,{className:`invites-eyebrow`,children:t?`${t} work`:`Selected work`}),(0,W.jsx)(`span`,{className:`invites-counter`,children:r?`${String(s+1).padStart(2,`0`)} / ${String(r).padStart(2,`0`)}`:`00`}),t&&(0,W.jsxs)(`button`,{className:`invites-filter-pill`,type:`button`,onClick:n,children:[`Show all projects `,(0,W.jsx)(`span`,{children:`×`})]})]}),r===0?(0,W.jsxs)(`div`,{className:`invites-empty`,children:[(0,W.jsx)(`h2`,{children:`No matching projects yet`}),(0,W.jsx)(`p`,{children:`This skill is in David’s toolkit, though no named CV project is tagged with it yet.`}),(0,W.jsx)(`button`,{className:`invites-cta`,type:`button`,onClick:n,children:`Show all projects`})]}):(0,W.jsxs)(W.Fragment,{children:[(0,W.jsx)(`div`,{ref:h,className:`invites-stage`,role:`region`,"aria-roledescription":`carousel`,"aria-label":`Project showcase carousel`,onPointerDown:e=>{e.button!==0||r<=1||(A.current=null,j.current={pointerId:e.pointerId,startX:e.clientX,startOffset:v.current,lastX:e.clientX,lastTime:performance.now(),velocity:0,moved:!1})},onPointerMove:e=>{let t=j.current;if(!t||t.pointerId!==e.pointerId)return;let n=e.clientX-t.startX;if(!t.moved&&Math.abs(n)<6)return;if(!t.moved){t.moved=!0;try{e.currentTarget.setPointerCapture(e.pointerId)}catch{}}let a=Math.max(180,_.current),o=performance.now(),s=Math.max(8,o-t.lastTime),c=-(e.clientX-t.lastX)/a/(s/1e3);t.velocity=t.velocity*.6+c*.4,t.lastX=e.clientX,t.lastTime=o;let l=t.startOffset-n/a;v.current=i?l:Math.max(-.35,Math.min(r-.65,l)),M()},onPointerUp:e=>{let t=j.current;if(t&&t.pointerId===e.pointerId){C.current=t.moved,j.current=null;try{e.currentTarget.hasPointerCapture(e.pointerId)&&e.currentTarget.releasePointerCapture(e.pointerId)}catch{}if(t.moved){let e=Math.max(-1.4,Math.min(1.4,t.velocity*.22));D.current=0,N(Math.round(v.current+e),720),k.current=performance.now()+1600}}},onPointerCancel:()=>{j.current&&(C.current=j.current.moved,j.current=null,D.current=0,N(Math.round(v.current),620),k.current=performance.now()+1200)},onWheel:e=>{r<=1||Math.abs(e.deltaX)<=Math.abs(e.deltaY)||Math.abs(e.deltaX)<16||(e.preventDefault(),!A.current&&ee(e.deltaX>0?1:-1))},children:te.map(({project:e,slotKey:t,baseIndex:n},r)=>{let c=Zg(e),u=e.stack.slice(0,6),d=n===s,m=Math.abs(i?Qg(r,o,a.length):r-o),h=Math.min(.26,m*.075);return(0,W.jsx)(`button`,{ref:e=>{g.current[r]=e},type:`button`,id:r===n?e.id:void 0,className:`invites-card${d?` is-active`:``}`,"aria-label":`${e.title}: ${e.subtitle}`,"aria-current":d?`true`:void 0,onClick:t=>{if(C.current){C.current=!1;return}let n=i?Qg(r,v.current,a.length):r-v.current;Math.abs(n)<.35&&t.detail!==0||t.detail===0&&d?f(e):(D.current=0,N(i?Math.round(v.current+n):r,820),k.current=performance.now()+1600)},children:(0,W.jsxs)(sd.div,{className:`invites-card-inner`,initial:{y:-96,opacity:0},animate:l?{y:0,opacity:1}:{y:-96,opacity:0},transition:{duration:.9,delay:l?h:0,ease:[.22,1,.36,1]},children:[(0,W.jsx)(`div`,{className:`invites-card-media`,style:{background:c.gradient},children:c.artwork&&(0,W.jsx)(`img`,{src:c.artwork,alt:``,loading:`eager`,decoding:`async`,onLoad:()=>ne(e.id),className:p[e.id]?`is-loaded`:``})}),(0,W.jsxs)(`span`,{className:`invites-card-pill`,children:[(0,W.jsx)(`span`,{className:`invites-card-pill-icon`,style:{color:c.accent},children:(0,W.jsx)(Xg,{kind:c.icon})}),c.badge]}),(0,W.jsx)(`div`,{className:`invites-card-blur`,"aria-hidden":`true`}),(0,W.jsx)(`div`,{className:`invites-card-scrim`,style:{background:`linear-gradient(to top, ${c.scrim} 0%, ${c.scrim.replace(/[\d.]+\)$/,`0.35)`)} 48%, transparent 100%)`},"aria-hidden":`true`}),(0,W.jsxs)(`div`,{className:`invites-card-content`,children:[(0,W.jsx)(`div`,{className:`invites-avatar-cluster`,"aria-hidden":`true`,children:u.map((e,t)=>{let n=Yg(e);return(0,W.jsx)(`span`,{className:`invites-avatar invites-avatar-${t}`,style:{background:n.bg,color:n.color},title:e,children:n.label},e)})}),(0,W.jsx)(`h3`,{className:`invites-card-title`,children:e.title}),(0,W.jsx)(`p`,{className:`invites-card-meta`,children:e.type}),(0,W.jsx)(`p`,{className:`invites-card-sub`,children:e.subtitle.split(`·`)[0].trim()})]})]})},t)})}),(0,W.jsxs)(`div`,{className:`invites-footer`,children:[(0,W.jsx)(zc,{mode:`wait`,children:(0,W.jsxs)(sd.div,{className:`invites-copy`,initial:{opacity:0,y:12,filter:`blur(6px)`},animate:{opacity:1,y:0,filter:`blur(0px)`},exit:{opacity:0,y:-10,filter:`blur(6px)`},transition:{duration:.62,ease:[.22,1,.36,1]},children:[(0,W.jsx)(`h2`,{className:`invites-headline`,children:F?.title}),(0,W.jsx)(`p`,{className:`invites-description`,children:F?.description})]},F?.id)}),(0,W.jsx)(`div`,{className:`invites-actions`,children:(0,W.jsx)(`button`,{className:`invites-cta`,type:`button`,onClick:()=>F&&f(F),children:`View Project`})}),r>1&&(0,W.jsxs)(`div`,{className:`invites-nav`,"aria-label":`Carousel pagination`,children:[(0,W.jsx)(`button`,{type:`button`,className:`invites-arrow`,"aria-label":`Previous project`,onClick:()=>ee(-1),children:(0,W.jsx)(`svg`,{viewBox:`0 0 16 16`,"aria-hidden":`true`,children:(0,W.jsx)(`path`,{d:`M10 3.5 5.5 8 10 12.5`})})}),(0,W.jsx)(`div`,{className:`invites-dots`,role:`tablist`,"aria-label":`Choose a project`,children:e.map((e,t)=>(0,W.jsx)(`button`,{type:`button`,role:`tab`,"aria-selected":t===s,"aria-label":`Show ${e.title}`,className:`invites-dot${t===s?` is-active`:``}`,onClick:()=>P(t)},e.id))}),(0,W.jsx)(`button`,{type:`button`,className:`invites-arrow`,"aria-label":`Next project`,onClick:()=>ee(1),children:(0,W.jsx)(`svg`,{viewBox:`0 0 16 16`,"aria-hidden":`true`,children:(0,W.jsx)(`path`,{d:`M6 3.5 10.5 8 6 12.5`})})})]})]})]}),(0,W.jsx)(`div`,{className:`invites-scroll-cue`,children:(0,W.jsx)(Kg,{sectionId:`work`,targetId:`contact`,label:`Scroll down to contact`,tone:`light`,hideWhenVisible:`#contact`})}),(0,W.jsx)(zc,{children:d&&(()=>{let t=Zg(d),n=e.findIndex(e=>e.id===d.id);return(0,W.jsx)(sd.div,{className:`invites-modal-backdrop`,initial:{opacity:0},animate:{opacity:1},exit:{opacity:0},transition:{duration:.28},onClick:()=>f(null),children:(0,W.jsxs)(sd.article,{className:`invites-modal`,role:`dialog`,"aria-modal":`true`,"aria-labelledby":`invites-modal-title`,initial:{opacity:0,y:28,scale:.94},animate:{opacity:1,y:0,scale:1},exit:{opacity:0,y:18,scale:.96},transition:{duration:.62,ease:[.22,1,.36,1]},onClick:e=>e.stopPropagation(),children:[(0,W.jsxs)(`div`,{className:`invites-modal-hero`,style:{background:t.gradient},children:[t.artwork&&p[d.id]&&(0,W.jsx)(`img`,{src:t.artwork,alt:``}),(0,W.jsx)(`div`,{className:`invites-modal-hero-scrim`}),(0,W.jsx)(`button`,{type:`button`,className:`invites-modal-close`,"aria-label":`Close project details`,onClick:()=>f(null),children:`×`}),(0,W.jsxs)(`span`,{className:`invites-card-pill`,children:[(0,W.jsx)(`span`,{className:`invites-card-pill-icon`,style:{color:t.accent},children:(0,W.jsx)(Xg,{kind:t.icon})}),t.badge]}),(0,W.jsxs)(`div`,{className:`invites-modal-hero-copy`,children:[(0,W.jsx)(`p`,{children:d.subtitle}),(0,W.jsx)(`h3`,{id:`invites-modal-title`,children:d.title})]})]}),(0,W.jsxs)(`div`,{className:`invites-modal-body`,children:[(0,W.jsx)(`p`,{className:`invites-modal-description`,children:d.description}),(0,W.jsx)(`ul`,{className:`invites-modal-tags`,"aria-label":`Technologies used`,children:d.stack.map(e=>(0,W.jsx)(`li`,{children:e},e))}),d.url&&(0,W.jsxs)(`a`,{className:`invites-modal-link`,href:d.url,target:`_blank`,rel:`noreferrer`,children:[d.url.replace(/^https?:\/\//,``),` ↗`]}),d.id===`idavid-portfolio`&&(0,W.jsx)(`p`,{className:`invites-modal-credit`,children:(0,W.jsx)(Gg,{})}),r>1&&(0,W.jsxs)(`div`,{className:`invites-modal-footer`,children:[(0,W.jsx)(`button`,{type:`button`,onClick:()=>{let t=e[(n-1+r)%r];f(t),P((n-1+r)%r)},children:`← Previous`}),(0,W.jsxs)(`span`,{children:[String(n+1).padStart(2,`0`),` / `,String(r).padStart(2,`0`)]}),(0,W.jsx)(`button`,{type:`button`,onClick:()=>{let t=e[(n+1)%r];f(t),P((n+1)%r)},children:`Next →`})]})]})]})})})()})]})}var t_=[[5.7,7.98,[[`Hello,`,5.7,6.3],[`and`,6.3,6.6],[`thanks`,6.6,6.84],[`for`,6.84,7],[`tuning`,7,7.44],[`in.`,7.44,7.98]]],[7.98,9.06,[[`I'm`,7.98,8.18],[`David.`,8.18,9.06]]],[9.06,22.38,[[`In`,9.06,9.12],[`the`,9.12,9.3],[`next`,9.3,9.58],[`two`,9.58,9.82],[`minutes,`,9.82,10.38],[`I'll`,10.38,10.6],[`take`,10.6,10.76],[`you`,10.76,10.94],[`through`,10.94,11.18],[`a`,11.18,11.38],[`little`,11.38,11.64],[`of`,11.64,11.84],[`who`,11.84,11.98],[`I`,11.98,12.24],[`am,`,12.24,12.78],[`how`,12.84,13.26],[`curiosity`,13.26,13.82],[`led`,13.82,14.04],[`me`,14.04,14.22],[`into`,14.22,14.48],[`software`,14.48,14.94],[`engineering,`,14.94,15.7],[`what`,15.7,16],[`inspires`,16,16.56],[`the`,16.56,16.74],[`way`,16.74,16.86],[`I`,16.86,17.12],[`build`,17.12,17.48],[`digital`,17.48,17.92],[`products,`,17.92,18.58],[`and`,18.58,18.7],[`the`,18.7,19],[`things`,19,19.18],[`that`,19.18,19.38],[`keep`,19.38,19.58],[`me`,19.58,20.02],[`exploring`,20.02,20.58],[`beyond`,20.58,20.98],[`just`,20.98,21.28],[`writing`,21.28,21.7],[`code.`,21.7,22.38]]],[22.48,25.16,[[`So,`,22.48,23],[`get`,23,23.28],[`comfortable.`,23.28,24.16],[`Let's`,24.16,24.36],[`get`,24.36,24.62],[`into`,24.62,24.8],[`it.`,24.8,25.16]]],[30.92,40.78,[[`I’m`,30.92,31.06],[`a`,31.06,31.24],[`software`,31.24,31.76],[`engineer`,31.76,32.24],[`with`,32.24,32.52],[`close`,32.52,32.74],[`to`,32.74,32.8],[`a`,32.8,33.22],[`decade`,33.22,33.44],[`of`,33.44,33.96],[`experience`,33.96,34.42],[`building`,34.42,34.86],[`digital`,34.86,35.28],[`products,`,35.28,36.02],[`from`,36.04,36.34],[`web`,36.34,36.6],[`and`,36.6,36.82],[`mobile`,36.82,37.42],[`applications`,37.42,37.98],[`to`,37.98,38.22],[`backend`,38.22,38.82],[`systems`,38.82,39.16],[`and`,39.16,39.38],[`integrations.`,39.38,40.78]]],[40.78,51.74,[[`I've`,40.78,41.18],[`always`,41.18,41.42],[`been`,41.42,42.08],[`fascinated`,42.08,42.44],[`by`,42.44,42.66],[`how`,42.66,42.8],[`an`,42.8,43.1],[`idea`,43.1,43.38],[`can`,43.38,43.6],[`go`,43.6,43.8],[`from`,43.8,44.02],[`being`,44.02,44.42],[`just`,44.42,44.56],[`a`,44.56,44.9],[`thought`,44.9,45.54],[`to`,45.54,45.74],[`something`,45.74,46.2],[`people`,46.2,46.36],[`can`,46.36,46.88],[`actually`,46.88,47.3],[`interact`,47.3,47.72],[`with.`,47.72,48.58],[`I`,48.58,48.7],[`guess`,48.7,49.02],[`that's`,49.02,49.3],[`where`,49.3,49.46],[`my`,49.46,49.78],[`story`,49.78,50.04],[`with`,50.04,50.34],[`technology`,50.34,50.9],[`began.`,50.9,51.74]]],[51.74,65.86,[[`But`,51.74,51.88],[`for`,51.88,52.08],[`me,`,52.08,52.64],[`it's`,52.64,52.9],[`never`,52.9,53.16],[`been`,53.16,53.5],[`just`,53.5,53.76],[`about`,53.76,54.24],[`writing`,54.24,54.56],[`code.`,54.56,55.38],[`I'm`,55.38,55.72],[`equally`,55.72,56.14],[`interested`,56.14,56.54],[`in`,56.54,56.68],[`the`,56.68,57.04],[`thinking`,57.04,57.5],[`behind`,57.5,57.66],[`a`,57.66,57.88],[`product,`,57.88,58.66],[`how`,58.66,58.78],[`it`,58.78,59.08],[`looks,`,59.08,59.68],[`how`,59.68,59.8],[`it`,59.8,60.16],[`feels,`,60.16,60.9],[`how`,60.9,61.1],[`people`,61.1,61.46],[`interact`,61.46,61.88],[`with`,61.88,62.02],[`it,`,62.02,62.58],[`and`,62.58,62.68],[`those`,62.68,62.9],[`little`,62.9,63.48],[`details`,63.48,63.8],[`that`,63.8,63.96],[`make`,63.96,64.34],[`all`,64.34,64.52],[`the`,64.52,64.82],[`difference.`,64.82,65.86]]],[65.86,76.22,[[`I'm`,65.86,66.32],[`constantly`,66.32,66.98],[`exploring`,66.98,67.24],[`new`,67.24,67.7],[`technologies,`,67.7,68.42],[`especially`,68.72,69.12],[`artificial`,69.12,69.96],[`intelligence`,69.96,70.28],[`and`,70.28,70.66],[`intelligent`,70.66,71.38],[`agents,`,71.38,71.98],[`discovering`,72.08,72.54],[`new`,72.54,72.9],[`ways`,72.9,73.1],[`to`,73.1,73.3],[`turn`,73.3,73.68],[`ideas`,73.68,74.2],[`into`,74.2,74.62],[`useful`,74.62,75.36],[`experiences.`,75.36,76.22]]],[76.22,84.66,[[`And`,76.22,76.28],[`when`,76.28,76.36],[`I'm`,76.36,76.58],[`not`,76.58,76.9],[`coding,`,76.9,77.46],[`you'll`,77.46,77.78],[`probably`,77.78,78.16],[`find`,78.16,78.36],[`me`,78.36,78.54],[`having`,78.54,78.72],[`a`,78.72,78.94],[`good`,78.94,79.2],[`time`,79.2,79.36],[`with`,79.36,79.68],[`friends`,79.68,80.34],[`or`,80.34,80.46],[`enjoying`,80.46,80.84],[`some`,80.84,81.16],[`quiet`,81.16,81.6],[`time`,81.6,81.82],[`with`,81.82,81.84],[`a`,81.84,82.12],[`soulful`,82.12,82.6],[`tune`,82.6,83.04],[`playing`,83.04,83.26],[`in`,83.26,83.34],[`the`,83.34,83.58],[`background.`,83.58,84.66]]],[84.66,91.3,[[`I'm`,84.66,84.94],[`curious`,84.94,85.36],[`by`,85.36,85.7],[`nature,`,85.7,86.58],[`passionate`,86.58,87.02],[`about`,87.02,87.36],[`creating,`,87.36,88.18],[`and`,88.18,88.58],[`always`,88.58,88.98],[`excited`,88.98,89.42],[`about`,89.42,89.58],[`the`,89.58,89.82],[`next`,89.82,90.1],[`thing`,90.1,90.24],[`I`,90.24,90.4],[`get`,90.4,90.56],[`to`,90.56,90.8],[`build.`,90.8,91.3]]],[93.16,95.06,[[`And`,93.16,93.32],[`that's`,93.32,93.5],[`a`,93.5,93.62],[`little`,93.62,93.94],[`about`,93.94,94.16],[`me.`,94.16,95.06]]],[95.06,99.26,[[`If`,95.06,95.12],[`you've`,95.12,95.3],[`made`,95.3,95.46],[`it`,95.46,95.66],[`this`,95.66,95.98],[`far,`,95.98,96.62],[`perhaps`,96.68,97.06],[`there's`,97.06,97.22],[`a`,97.22,97.54],[`reason`,97.54,97.72],[`our`,97.72,97.94],[`paths`,97.94,98.32],[`crossed.`,98.32,99.26]]],[99.26,107.78,[[`I'm`,99.26,99.66],[`always`,99.66,100.02],[`interested`,100.02,100.34],[`in`,100.34,100.52],[`meeting`,100.52,101],[`people`,101,101.22],[`with`,101.22,101.4],[`ambitious`,101.4,102.3],[`ideas,`,102.3,102.92],[`challenging`,102.92,103.4],[`problems,`,103.4,104.1],[`and`,104.1,104.14],[`a`,104.14,104.58],[`genuine`,104.58,105.2],[`appreciation`,105.2,105.68],[`for`,105.68,105.98],[`building`,105.98,106.38],[`great`,106.38,106.84],[`products.`,106.84,107.78]]],[107.78,112.18,[[`If`,107.78,107.86],[`you`,107.86,108.06],[`think`,108.06,108.2],[`we`,108.2,108.34],[`could`,108.34,108.58],[`build`,108.58,108.82],[`something`,108.82,109.2],[`meaningful`,109.2,109.8],[`together,`,109.8,110.42],[`I'd`,110.42,110.48],[`be`,110.48,110.72],[`glad`,110.72,110.94],[`to`,110.94,111.1],[`hear`,111.1,111.32],[`from`,111.32,111.52],[`you.`,111.52,112.18]]],[112.18,117.3,[[`You`,112.18,112.24],[`can`,112.24,112.52],[`explore`,112.52,112.8],[`some`,112.8,112.9],[`of`,112.9,113.06],[`my`,113.06,113.32],[`work`,113.32,113.58],[`around`,113.58,113.9],[`here,`,113.9,114.46],[`find`,114.52,114.7],[`me`,114.7,114.78],[`on`,114.78,115],[`LinkedIn,`,115,115.66],[`or`,115.66,116],[`simply`,116,116.36],[`reach`,116.36,116.56],[`out.`,116.56,117.3]]],[117.4,123.5,[[`Until`,117.4,117.7],[`then,`,117.7,118.32],[`keep`,118.32,118.76],[`building`,118.76,119.22],[`interesting`,119.22,119.94],[`things.`,119.94,120.66],[`I'm`,120.66,120.86],[`David.`,120.86,121.7],[`It's`,121.7,121.84],[`been`,121.84,121.94],[`a`,121.94,122.34],[`pleasure`,122.34,122.64],[`having`,122.64,122.88],[`you`,122.88,123.06],[`here.`,123.06,123.5]]]].map(([e,t,n],r)=>({id:r,start:e,end:t,words:n.map(([e,t,n])=>({text:e,start:t,end:n}))})),n_=2048,r_=1440,i_=`/audio/a-little-about-me.mp3`,a_=124.9,o_=[1,1.25,1.5,2],s_=`-apple-system, BlinkMacSystemFont, "SF Pro Display", "Inter", "Helvetica Neue", Arial, sans-serif`,c_=[.651,.658,.628,.491,.685,.461,.52,.511,.499,.556,.449,.586,.507,.49,.502,.496,.497,.436,.532,.602,1,.518,.536,.513,.46,.571,.568,.452,.475,.546,.526,.441,.474,.425,.544,.485,.519,.502,.381,.56,.447,.485,.529,.461,.514,.456,.504,.479,.49,.468,.481,.526,.459,.5,.501,.505,.459,.495,.442,.498,.485,.453,.524,.396,.558,.601,.495,.532,.536,.478,.617,.563,.59,.585,.509,.475,.679,.498,.573,.618,.586,.533,.611,.48,.47,.543,.524,.459];function l_(e){let t=Math.max(0,Math.floor(e)),n=Math.floor(t/60),r=t%60;return`${n}:${String(r).padStart(2,`0`)}`}var $={playCx:176,playCy:768,playR:54,waveX0:244,waveX1:908,waveY0:702,waveY1:834,speedX0:804,speedX1:908,speedY0:822,speedY1:896,noteLinkX0:190,noteLinkX1:520,noteLinkY0:654,noteLinkY1:698,dockY0:1160,dockY1:1330,nowX0:1456,nowX1:1624,nowY0:1280,nowY1:1364,playPillX0:1402,playPillX1:1570,floatFsIdleCx:1628,floatFsRightCx:1880,floatFsCy:1322,floatFsR:42,rightX0:1030,rightX1:2048},u_=[{id:`cv`,label:`My Resume`,cx:214},{id:`whatsapp`,label:`WhatsApp`,cx:414},{id:`mail`,label:`Mail`,cx:614},{id:`work`,label:`My Works`,cx:814}],d_=1130,f_=790,p_=`520 42px ${s_}`,m_=58,h_=62,g_=540;function __(e,t){let n=document.createElement(`canvas`);n.width=n_,n.height=r_;let r=n.getContext(`2d`);r.font=p_;let i=r.measureText(` `).width,a=[],o=0;for(let e of t_){let t=[],n=0,s=o;for(let a of e.words){let e=r.measureText(a.text).width;n>0&&n+e>f_&&(n=0,s+=m_),t.push({...a,x:d_+n,y:s}),n+=e+i}let c=o-40,l=s+18;a.push({id:e.id,start:e.start,end:e.end,top:c,bottom:l,centerY:(c+l)/2,words:t}),o=s+m_+h_}let s=-500,c=Math.max(0,(a[a.length-1]?.bottom??0)-240),l=new Audio(i_);l.preload=`auto`,l.muted=!1,l.volume=1;let u=!1,d=!1,f=!1,p=!1,m=0,h=0,g=0,_=a_,v=null,y=Math.max(s,Math.min(c,(a[4]?.top??0)-210)),b=y,x=!1,S=1,C=0,w=0,T=-1/0,E=!0,D=0,O=-1,k=performance.now(),A=-1/0,j=4;l.addEventListener(`loadedmetadata`,()=>{Number.isFinite(l.duration)&&l.duration>0&&(_=l.duration,E=!0)}),l.addEventListener(`play`,()=>{f=!0,l.readyState<3&&(p=!0),x=!1,E=!0}),l.addEventListener(`playing`,()=>{f=!0,p=!1,E=!0}),l.addEventListener(`waiting`,()=>{l.paused||(p=!0,E=!0)}),l.addEventListener(`stalled`,()=>{l.paused||(p=!0,E=!0)}),l.addEventListener(`canplay`,()=>{p&&(p=!1,E=!0)}),l.addEventListener(`pause`,()=>{f=!1,p=!1,E=!0}),l.addEventListener(`error`,()=>{f=!1,p=!1,E=!0}),l.addEventListener(`seeked`,()=>{g=l.currentTime,j=M(g),x||P(g),E=!0}),l.addEventListener(`ended`,()=>{f=!1,x=!1,E=!0});function M(e){for(let t=0;t<a.length;t++)if(e<a[t].end)return t;return a.length-1}function N(){return!f&&g===0?4:M(g)}function ee(e){let t=M(e),n=a[t];if(!n||!n.words.length)return null;for(let t=0;t<n.words.length;t++){let r=n.words[t];if(e<=r.end)return r.y}return n.words[n.words.length-1].y}function P(e){if(!f&&e===0){F(4);return}let t=ee(e);t===null?F(M(e)):b=Math.max(s,Math.min(c,t-g_))}function F(e){let t=a[e];if(t){if(!f&&g===0&&e===4){b=Math.max(s,Math.min(c,t.top-210));return}b=Math.max(s,Math.min(c,(t.words[0]?.y??t.centerY)-g_))}}function I(){let e=n_,t=r_,n=u?`#141413`:`#ffffff`,i=u?`rgba(20,20,19,0)`:`rgba(255,255,255,0)`,o=u?`#f5f5f7`:`#1d1d1f`,l=u?`#a1a1a6`:`#8e8e93`,v=u?`rgba(245,245,247,0.20)`:`rgba(29,29,31,0.18)`,b=u?`rgba(255,255,255,0.10)`:`rgba(0,0,0,0.08)`,w=u?`#232325`:`#f5f5f7`,T=u?`rgba(255,255,255,0.12)`:`rgba(0,0,0,0.08)`;r.fillStyle=n,r.fillRect(0,0,e,t);let E=r.createLinearGradient(e/2-2,0,1026,0);E.addColorStop(0,`rgba(0,0,0,0)`),E.addColorStop(.5,b),E.addColorStop(1,`rgba(0,0,0,0)`),r.fillStyle=E,r.fillRect(e/2-2,140,4,1160);let D=!f&&g===0,O=D?4:M(g);r.save(),r.beginPath(),r.rect(1026,0,e/2-2,t),r.clip(),r.font=p_,r.textAlign=`left`,r.textBaseline=`alphabetic`;for(let e=0;e<a.length;e++){let t=a[e],n=t.top-y;if(t.bottom-y<-60||n>1500)continue;let i=Math.abs(e-O),s=e===O,c=f?e<=O?1:i===1?.34:.18:1;for(let e of t.words){let t=e.y-y;if(!(t<-60||t>1500)){if(s&&f){if(g>=e.start&&g<e.end){r.font=`620 42px ${s_}`;let t=Math.max(12,r.measureText(e.text).width),n=Math.max(0,Math.min(1,(g-e.start)/Math.max(.06,e.end-e.start))),i=u?`rgba(245,245,247,0.34)`:`rgba(29,29,31,0.34)`,a=Math.max(0,Math.min(1,n-.16)),s=Math.max(a+.001,Math.min(1,n+.16)),c=r.createLinearGradient(e.x,0,e.x+t,0);c.addColorStop(0,o),c.addColorStop(a,o),c.addColorStop(s,i),c.addColorStop(1,i),r.fillStyle=c,r.globalAlpha=1}else g>=e.end?(r.fillStyle=o,r.globalAlpha=1,r.font=p_):(r.fillStyle=o,r.globalAlpha=.34,r.font=p_)}else r.fillStyle=o,r.globalAlpha=c,r.font=p_;r.fillText(e.text,e.x,t)}}}r.globalAlpha=1;let k=r.createLinearGradient(0,0,0,245);k.addColorStop(0,n),k.addColorStop(.58,n),k.addColorStop(1,i),r.fillStyle=k,r.fillRect(1026,0,e/2-2,245);let A=r.createLinearGradient(0,1080,0,t);if(A.addColorStop(0,i),A.addColorStop(.65,n),A.addColorStop(1,n),r.fillStyle=A,r.fillRect(1026,1080,e/2-2,360),D&&S>.03){let e=$.playPillX1-$.playPillX0,t=$.nowY1-$.nowY0,i=$.playPillX0+e/2,a=$.nowY0+t/2;r.save(),r.globalAlpha=S,r.translate(i,a),r.scale(S,S),r.translate(-i,-a),r.shadowColor=u?`rgba(0,0,0,0.45)`:`rgba(0,0,0,0.22)`,r.shadowBlur=24,r.shadowOffsetY=8,r.fillStyle=o,r.beginPath(),r.roundRect($.playPillX0,$.nowY0,e,t,t/2),r.fill(),r.restore(),r.save(),r.globalAlpha=S,r.translate(i,a),r.scale(S,S),r.translate(-i,-a),r.fillStyle=n,r.beginPath(),r.moveTo($.playPillX0+38,a-11),r.lineTo($.playPillX0+55,a),r.lineTo($.playPillX0+38,a+11),r.closePath(),r.fill(),r.font=`600 28px ${s_}`,r.fillText(`Play`,$.playPillX0+72,$.nowY0+52),r.restore()}else if(!D&&x){let e=$.nowX1-$.nowX0,t=$.nowY1-$.nowY0;r.save(),r.shadowColor=u?`rgba(0,0,0,0.45)`:`rgba(0,0,0,0.22)`,r.shadowBlur=24,r.shadowOffsetY=8,r.fillStyle=o,r.beginPath(),r.roundRect($.nowX0,$.nowY0,e,t,t/2),r.fill(),r.restore();let i=ee(g),l=i===null?Math.max(s,Math.min(c,(a[O]?.centerY??0)-g_)):Math.max(s,Math.min(c,i-g_)),d=y>l;r.strokeStyle=n,r.lineWidth=3.6,r.lineCap=`round`,r.lineJoin=`round`;let f=$.nowX0+46,p=$.nowY0+t/2;r.beginPath(),r.moveTo(f,p-10),r.lineTo(f,p+10),d?(r.moveTo(f-8,p-2),r.lineTo(f,p-10),r.lineTo(f+8,p-2)):(r.moveTo(f-8,p+2),r.lineTo(f,p+10),r.lineTo(f+8,p+2)),r.stroke(),r.fillStyle=n,r.font=`600 28px ${s_}`,r.fillText(`Now`,$.nowX0+74,$.nowY0+52)}let j=f?1:D?S:1;if(j>.03){let e=$.floatFsIdleCx+($.floatFsRightCx-$.floatFsIdleCx)*C,t=$.floatFsCy;r.save(),r.globalAlpha=j,r.translate(e,t),r.scale(j,j),r.translate(-e,-t),r.shadowColor=u?`rgba(0,0,0,0.45)`:`rgba(0,0,0,0.18)`,r.shadowBlur=22,r.shadowOffsetY=8,r.fillStyle=w,r.strokeStyle=T,r.lineWidth=2.5,r.beginPath(),r.arc(e,t,$.floatFsR,0,Math.PI*2),r.fill(),r.stroke(),r.restore(),r.save(),r.globalAlpha=j,r.translate(e,t),r.scale(j,j),r.translate(-e,-t),r.strokeStyle=o,r.lineWidth=3.6,r.lineCap=`round`,r.lineJoin=`round`,r.beginPath(),d?(r.moveTo(e-14,t-5),r.lineTo(e-5,t-5),r.lineTo(e-5,t-14),r.moveTo(e+14,t-5),r.lineTo(e+5,t-5),r.lineTo(e+5,t-14),r.moveTo(e-14,t+5),r.lineTo(e-5,t+5),r.lineTo(e-5,t+14),r.moveTo(e+14,t+5),r.lineTo(e+5,t+5),r.lineTo(e+5,t+14)):(r.moveTo(e-14,t-5),r.lineTo(e-14,t-14),r.lineTo(e-5,t-14),r.moveTo(e+5,t-14),r.lineTo(e+14,t-14),r.lineTo(e+14,t-5),r.moveTo(e-14,t+5),r.lineTo(e-14,t+14),r.lineTo(e-5,t+14),r.moveTo(e+5,t+14),r.lineTo(e+14,t+14),r.lineTo(e+14,t+5)),r.stroke(),r.restore()}r.restore(),r.fillStyle=o,r.font=`680 82px ${s_}`,r.fillText(`A little About Me`,128,546),r.strokeStyle=l,r.lineWidth=2.8,r.lineCap=`round`,r.lineJoin=`round`,r.beginPath(),r.moveTo(182,626),r.quadraticCurveTo(146,624,138,662),r.moveTo(138,662),r.lineTo(132,646),r.moveTo(138,662),r.lineTo(152,654),r.stroke(),r.fillStyle=l,r.font=`italic 400 26px Georgia, serif`,r.fillText(`you’re now listening to `,196,642);let N=r.measureText(`you’re now listening to `).width;r.fillStyle=o,r.font=`700 26px Georgia, serif`,r.fillText(`A Little About Me`,196+N,642),r.fillStyle=l,r.font=`italic 400 25px Georgia, serif`;let P=`let me know what you think`;r.fillText(P,196,678);let F=r.measureText(P).width;r.strokeStyle=l,r.lineWidth=1.6,r.beginPath(),r.moveTo(196,684),r.lineTo(196+F,684),r.stroke(),r.save(),r.shadowColor=u?`rgba(0,0,0,0.45)`:`rgba(0,0,0,0.16)`,r.shadowBlur=22,r.shadowOffsetY=8,r.fillStyle=o,r.beginPath(),r.arc($.playCx,$.playCy,46,0,Math.PI*2),r.fill(),r.restore(),r.fillStyle=n,p?(r.save(),r.lineWidth=5,r.lineCap=`round`,r.strokeStyle=u?`rgba(20,20,19,0.22)`:`rgba(255,255,255,0.24)`,r.beginPath(),r.arc($.playCx,$.playCy,18,0,Math.PI*2),r.stroke(),r.strokeStyle=n,r.beginPath(),r.arc($.playCx,$.playCy,18,m,m+Math.PI*1.35),r.stroke(),r.restore()):f?(r.beginPath(),r.roundRect($.playCx-14,$.playCy-17,10,34,3),r.roundRect($.playCx+4,$.playCy-17,10,34,3),r.fill()):(r.beginPath(),r.moveTo($.playCx-10,$.playCy-16),r.lineTo($.playCx+18,$.playCy),r.lineTo($.playCx-10,$.playCy+16),r.closePath(),r.fill());let I=$.waveX0+4,te=($.waveX1-4-I)/c_.length,ne=Math.max(0,Math.min(1,g/(_||a_)));for(let e=0;e<c_.length;e++){let t=e/(c_.length-1);r.fillStyle=t<=ne?o:v;let n=Math.max(12,Math.min(82,c_[e]*82));r.beginPath(),r.roundRect(I+e*te,$.playCy-n/2,Math.max(3,te*.54),n,3),r.fill()}r.fillStyle=o,r.font=`600 25px ${s_}`;let re=l_(g);r.fillText(re,I,870);let ie=r.measureText(re).width;r.fillStyle=l,r.font=`450 25px ${s_}`,r.fillText(` / ${l_(_)}`,I+ie,870),r.fillStyle=w,r.strokeStyle=T,r.lineWidth=2,r.beginPath(),r.roundRect(812,834,88,52,26),r.fill(),r.stroke(),r.fillStyle=o,r.font=`600 25px ${s_}`,r.textAlign=`center`,r.fillText(`${o_[h]}×`,856,868),r.textAlign=`left`;for(let e of u_){let t=e.cx-52,n=1170;if(e.id===`cv`){r.save(),r.shadowColor=`rgba(43, 148, 224, 0.24)`,r.shadowBlur=18,r.shadowOffsetY=6;let e=r.createLinearGradient(t,1176,t,1274);e.addColorStop(0,`#44b1f2`),e.addColorStop(1,`#268cd6`),r.fillStyle=e,r.beginPath(),r.moveTo(t+12,1178),r.lineTo(t+34,1178),r.quadraticCurveTo(t+42,1178,t+48,1185),r.quadraticCurveTo(t+52,1190,t+60,1190),r.lineTo(t+104-12,1190),r.quadraticCurveTo(t+104,1190,t+104,1202),r.lineTo(t+104,1260),r.quadraticCurveTo(t+104,1274,t+104-14,1274),r.lineTo(t+14,1274),r.quadraticCurveTo(t,1274,t,1260),r.lineTo(t,1190),r.quadraticCurveTo(t,1178,t+12,1178),r.closePath(),r.fill(),r.restore(),r.fillStyle=`#ffffff`,r.beginPath(),r.roundRect(t+5,1195,94,26,6),r.fill();let n=r.createLinearGradient(t,1203,t,1274);n.addColorStop(0,`#72c9f9`),n.addColorStop(.55,`#49b4f3`),n.addColorStop(1,`#319be5`),r.fillStyle=n,r.beginPath(),r.roundRect(t,1203,104,71,14),r.fill(),r.strokeStyle=`rgba(255, 255, 255, 0.42)`,r.lineWidth=1.6,r.beginPath(),r.moveTo(t+12,1204),r.lineTo(t+104-12,1204),r.stroke()}else if(e.id===`whatsapp`){let e=new Path2D(`M356.46,427H70.54c-38.8,0-70.54-31.74-70.54-70.54V70.54C0,31.74,31.74,0,70.54,0h285.91c38.8,0,70.54,31.74,70.54,70.54v285.91c0,38.8-31.74,70.54-70.54,70.54Z`),i=new Path2D(`M359.08,209.76c0,78.32-63.99,141.82-142.92,141.82-25.07,0-48.62-6.4-69.09-17.65l-79.14,25.15,25.8-76.09c-13.02-21.38-20.5-46.44-20.5-73.23,0-78.33,63.99-141.83,142.93-141.83,78.93,0,142.92,63.5,142.92,141.83h0ZM216.15,90.51c-66.28,0-120.17,53.48-120.17,119.24,0,26.08,8.5,50.25,22.89,69.91l-15.01,44.28,46.17-14.67c18.97,12.45,41.7,19.71,66.12,19.71,66.25,0,120.16-53.49,120.16-119.23,0-65.76-53.91-119.24-120.16-119.24h0ZM288.33,242.42c-.89-1.45-3.22-2.32-6.71-4.06-3.51-1.73-20.74-10.15-23.95-11.31-3.21-1.16-5.56-1.74-7.88,1.73-2.34,3.48-9.05,11.31-11.1,13.63-2.04,2.32-4.08,2.61-7.58.87-3.51-1.73-14.8-5.42-28.18-17.25-10.41-9.23-17.44-20.6-19.49-24.08-2.03-3.47-.2-5.35,1.53-7.09,1.58-1.56,3.51-4.06,5.26-6.08,1.76-2.04,2.34-3.49,3.51-5.81,1.17-2.32.59-4.34-.3-6.08-.87-1.73-7.88-18.84-10.8-25.81-2.9-6.95-5.83-6.69-7.88-6.69s-5.82.61-5.82.61c0,0-7.02.87-10.23,4.35-3.21,3.47-12.26,11.89-12.26,28.98s12.54,33.64,14.29,35.95c1.76,2.32,24.23,38.57,59.85,52.49,35.62,13.91,35.62,9.27,42.05,8.69,6.41-.57,20.72-8.4,23.65-16.52,2.92-8.12,2.92-15.09,2.05-16.53h0Z`);r.save(),r.shadowColor=`rgba(6, 133, 58, 0.24)`,r.shadowBlur=18,r.shadowOffsetY=6,r.translate(t,n),r.scale(104/427,104/427);let a=r.createLinearGradient(0,0,0,427);a.addColorStop(0,`#06853a`),a.addColorStop(1,`#4ac14b`),r.fillStyle=a,r.fill(e),r.restore(),r.save(),r.translate(t,n),r.scale(104/427,104/427),r.fillStyle=`#ffffff`,r.fill(i),r.restore()}else if(e.id===`mail`){let i=r.createLinearGradient(t,n,t,1274);i.addColorStop(0,`#5ac8fa`),i.addColorStop(1,`#0a84ff`),r.save(),r.shadowColor=`rgba(10,132,255,0.22)`,r.shadowBlur=18,r.shadowOffsetY=6,r.fillStyle=i,r.beginPath(),r.roundRect(t,n,104,104,24),r.fill(),r.restore(),r.fillStyle=`#ffffff`,r.beginPath(),r.roundRect(e.cx-28,1202,56,40,8),r.fill(),r.strokeStyle=`#0a84ff`,r.lineWidth=3.6,r.lineCap=`round`,r.lineJoin=`round`,r.beginPath(),r.moveTo(e.cx-25,1206),r.lineTo(e.cx,1225),r.lineTo(e.cx+25,1206),r.stroke()}else e.id===`work`&&(r.save(),r.shadowColor=u?`rgba(0,0,0,0.45)`:`rgba(0,0,0,0.18)`,r.shadowBlur=18,r.shadowOffsetY=6,r.fillStyle=u?`#2c2c2e`:`#1d1d1f`,r.beginPath(),r.roundRect(t,n,104,104,24),r.fill(),r.restore(),r.strokeStyle=`#ffffff`,r.lineWidth=4,r.lineCap=`round`,r.lineJoin=`round`,r.beginPath(),r.roundRect(e.cx-22,1197,44,30,7),r.moveTo(e.cx,1235),r.lineTo(e.cx,1251),r.moveTo(e.cx-8,1243),r.lineTo(e.cx,1251),r.lineTo(e.cx+8,1243),r.stroke());r.fillStyle=l,r.font=`500 22px ${s_}`,r.textAlign=`center`,r.fillText(e.label,e.cx,1308),r.textAlign=`left`}}I(),D++;function te(e){let t=Math.max(0,Math.min(1,(e-$.waveX0)/($.waveX1-$.waveX0)))*(_||a_);l.currentTime=t,g=t,x=!1,j=M(t),P(t),E=!0}let ne=!1;return{canvas:n,getVersion(){return D},tick(){let e=performance.now();if(e-A<6)return!1;A=e;let t=Math.min(.05,Math.max(.001,(e-k)/1e3));k=e;let n=!l.paused&&!l.ended;if(n!==f&&(f=n,E=!0),p&&(m=(m+t*Math.PI*2.4)%(Math.PI*2),E=!0),f){g=l.currentTime,Math.abs(g-O)>.015&&(E=!0);let e=M(g);e!==j&&(j=e,E=!0),x||P(g)}let r=b-y;Math.abs(r)>.3?(y+=r*Math.min(1,t*8.5),E=!0):r!==0&&(y=b,E=!0);let i=!f&&g===0,a=e-T>=2e3&&Math.abs(b-y)<=1;a&&(w=0);let o=i?a?1:Math.max(0,Math.min(1,1-w/180)):0,s=o-S;Math.abs(s)>.004?(S+=s*Math.min(1,t*12),E=!0):S!==o&&(S=o,E=!0);let c=f||!i&&x?1:0,u=c-C;return Math.abs(u)>.003?(C+=u*Math.min(1,t*9),E=!0):C!==c&&(C=c,E=!0),E?(E=!1,O=g,I(),D++,!0):!1},isInteractiveAt(e,t){if(Math.hypot(e-$.playCx,t-$.playCy)<=$.playR||e>=$.waveX0&&e<=$.waveX1&&t>=$.waveY0&&t<=$.waveY1||e>=$.speedX0&&e<=$.speedX1&&t>=$.speedY0&&t<=$.speedY1||e>=$.noteLinkX0&&e<=$.noteLinkX1&&t>=$.noteLinkY0&&t<=$.noteLinkY1||t>=$.dockY0&&t<=$.dockY1&&u_.some(t=>Math.abs(e-t.cx)<=64))return!0;let n=!f&&g===0,r=n&&S>.25,i=f?1:n?S:1,o=$.floatFsIdleCx+($.floatFsRightCx-$.floatFsIdleCx)*C;if(i>.25&&Math.hypot(e-o,t-$.floatFsCy)<=$.floatFsR+8||r&&e>=$.playPillX0&&e<=$.playPillX1&&t>=$.nowY0&&t<=$.nowY1||!n&&x&&e>=$.nowX0&&e<=$.nowX1&&t>=$.nowY0&&t<=$.nowY1)return!0;if(e>=$.rightX0&&e<=$.rightX1){let e=t+y;return a.some(t=>e>=t.top&&e<=t.bottom)}return!1},startScrub(e,t){return e>=$.waveX0&&e<=$.waveX1&&t>=$.waveY0&&t<=$.waveY1&&(ne=!0,te(e),!0)},moveScrub(e){ne&&te(e)},endScrub(){ne=!1},handleTap(n,r){if(Math.hypot(n-$.playCx,r-$.playCy)<=$.playR){if(l.paused){(l.ended||l.currentTime>=(l.duration||a_)-.2)&&(l.currentTime=0,g=0),x=!1;let e=M(l.currentTime);j=e,b=Math.max(s,Math.min(c,(a[e]?.centerY??0)-g_)),l.readyState<3&&(p=!0),l.play().then(()=>{f=!0,l.readyState>=3&&(p=!1),E=!0}).catch(()=>{f=!1,p=!1,E=!0})}else l.pause(),f=!1,p=!1;return E=!0,!0}if(n>=$.waveX0&&n<=$.waveX1&&r>=$.waveY0&&r<=$.waveY1){let e=Math.max(0,Math.min(1,(n-$.waveX0)/($.waveX1-$.waveX0)))*(_||a_);l.currentTime=e,g=e,x=!1;let t=M(e);return j=t,F(t),E=!0,!0}if(n>=$.speedX0&&n<=$.speedX1&&r>=$.speedY0&&r<=$.speedY1)return h=(h+1)%o_.length,l.playbackRate=o_[h],E=!0,!0;if(n>=$.noteLinkX0&&n<=$.noteLinkX1&&r>=$.noteLinkY0&&r<=$.noteLinkY1)return e?e():document.getElementById(`contact`)?.scrollIntoView({behavior:`smooth`}),!0;if(r>=$.dockY0&&r<=$.dockY1){let e=u_.find(e=>Math.abs(n-e.cx)<=64);if(e)return e.id===`cv`?window.open(`/cv/Alatise_David_Professional_CV.pdf`,`_blank`,`noopener,noreferrer`):e.id===`whatsapp`?window.open(`https://wa.me/2349162825597`,`_blank`,`noopener,noreferrer`):e.id===`mail`?window.location.href=`mailto:hello@idavid.dev`:e.id===`work`&&(d&&t?.(),document.getElementById(`skills`)?.scrollIntoView({behavior:`smooth`})),!0}let i=!f&&g===0,o=f?1:i?S:1,u=$.floatFsIdleCx+($.floatFsRightCx-$.floatFsIdleCx)*C;if(o>.25&&Math.hypot(n-u,r-$.floatFsCy)<=$.floatFsR+8)return t?.(),E=!0,!0;if(i&&S>.25&&n>=$.playPillX0&&n<=$.playPillX1&&r>=$.nowY0&&r<=$.nowY1)return l.currentTime=0,g=0,x=!1,j=0,b=Math.max(s,Math.min(c,(a[0]?.centerY??0)-g_)),l.readyState<3&&(p=!0),l.play().then(()=>{f=!0,l.readyState>=3&&(p=!1),E=!0}).catch(()=>{f=!1,p=!1,E=!0}),E=!0,!0;if(!i&&x&&n>=$.nowX0&&n<=$.nowX1&&r>=$.nowY0&&r<=$.nowY1)return x=!1,F(N()),E=!0,!0;if(n>=$.rightX0&&n<=$.rightX1){let e=r+y,t=a.find(t=>e>=t.top&&e<=t.bottom);if(t)return l.currentTime=t.start,g=t.start,j=t.id,x=!1,F(t.id),l.paused&&(l.readyState<3&&(p=!0),l.play().then(()=>{f=!0,l.readyState>=3&&(p=!1),E=!0}).catch(()=>{p=!1,E=!0})),E=!0,!0}return!1},handleWheel(e,t,n){if(e<$.rightX0||e>$.rightX1)return!1;if(T=performance.now(),w=Math.min(220,w+Math.abs(n)*1.45),b=Math.max(s,Math.min(c,b+n*1.45)),!f&&g===0)x=!1;else{let e=N(),t=a[e];if(t){let e=Math.max(s,Math.min(c,t.centerY-g_));x=Math.abs(b-e)>150}}return E=!0,!0},setDark(e){u!==e&&(u=e,E=!0)},setOpen(e){!e&&!l.paused&&(l.pause(),f=!1,E=!0)},setFullscreen(e){d!==e&&(d=e,E=!0)},setAvatar(e){v!==e&&(v=e,E=!0)},dispose(){l.pause()}}}function v_({tool:e}){let t=e.toLowerCase();return t===`javascript`?(0,W.jsxs)(`svg`,{viewBox:`0 0 24 24`,"aria-hidden":`true`,children:[(0,W.jsx)(`rect`,{width:`24`,height:`24`,fill:`#F7DF1E`}),(0,W.jsx)(`path`,{d:`M10.4 16.9c0 1.45-.85 2.15-2.1 2.15-.95 0-1.58-.48-1.92-1.15l1.36-.82c.2.35.42.62.82.62.42 0 .68-.18.68-.86V11.6h1.16v5.3Zm2.2-.02c.35.62.9 1.04 1.85 1.04.76 0 1.24-.38 1.24-.9 0-.62-.5-.84-1.34-1.2l-.46-.2c-1.32-.56-2.2-1.26-2.2-2.74 0-1.36 1.04-2.4 2.66-2.4 1.15 0 1.98.4 2.58 1.44l-1.4.9c-.3-.55-.64-.77-1.18-.77-.54 0-.88.34-.88.77 0 .54.34.76 1.14 1.1l.46.2c1.56.66 2.44 1.34 2.44 2.86 0 1.64-1.28 2.54-3 2.54-1.68 0-2.76-.8-3.28-1.84l1.42-.8Z`,fill:`#1A1600`})]}):t===`typescript`?(0,W.jsxs)(`svg`,{viewBox:`0 0 24 24`,"aria-hidden":`true`,children:[(0,W.jsx)(`rect`,{width:`24`,height:`24`,fill:`#3178C6`}),(0,W.jsx)(`path`,{d:`M10.9 12.6H8.6v6.2H6.9v-6.2H4.6v-1.4h6.3v1.4Zm1.5 4.45c.46.32 1.14.62 1.92.62.82 0 1.28-.32 1.28-.8 0-.46-.34-.72-1.32-1.08-1.32-.48-2.06-1.14-2.06-2.3 0-1.32 1.08-2.28 2.82-2.28.88 0 1.54.2 2.02.46l-.48 1.38c-.36-.2-.9-.4-1.56-.4-.76 0-1.16.34-1.16.72 0 .48.4.7 1.42 1.08 1.36.5 1.96 1.18 1.96 2.34 0 1.32-.98 2.36-3.02 2.36-.96 0-1.86-.26-2.34-.56l.52-1.54Z`,fill:`#fff`})]}):t===`react`||t===`react native`?(0,W.jsxs)(`svg`,{viewBox:`0 0 24 24`,"aria-hidden":`true`,children:[(0,W.jsx)(`rect`,{width:`24`,height:`24`,fill:`#182026`}),(0,W.jsx)(`circle`,{cx:`12`,cy:`12`,r:`1.7`,fill:`#61DAFB`}),(0,W.jsxs)(`g`,{fill:`none`,stroke:`#61DAFB`,strokeWidth:`1.2`,children:[(0,W.jsx)(`ellipse`,{cx:`12`,cy:`12`,rx:`7.6`,ry:`3`}),(0,W.jsx)(`ellipse`,{cx:`12`,cy:`12`,rx:`7.6`,ry:`3`,transform:`rotate(60 12 12)`}),(0,W.jsx)(`ellipse`,{cx:`12`,cy:`12`,rx:`7.6`,ry:`3`,transform:`rotate(120 12 12)`})]})]}):t===`next.js`?(0,W.jsxs)(`svg`,{viewBox:`0 0 24 24`,"aria-hidden":`true`,children:[(0,W.jsx)(`rect`,{width:`24`,height:`24`,fill:`#111113`}),(0,W.jsx)(`circle`,{cx:`12`,cy:`12`,r:`8.5`,fill:`none`,stroke:`rgba(255,255,255,0.2)`,strokeWidth:`1`}),(0,W.jsx)(`path`,{d:`M8.8 16.2V7.8l7.8 9.8`,stroke:`#fff`,strokeWidth:`1.7`,strokeLinecap:`round`,strokeLinejoin:`round`,fill:`none`}),(0,W.jsx)(`path`,{d:`M15.2 7.8v5.2`,stroke:`#fff`,strokeWidth:`1.7`,strokeLinecap:`round`})]}):t===`vite`?(0,W.jsxs)(`svg`,{viewBox:`0 0 24 24`,"aria-hidden":`true`,children:[(0,W.jsx)(`rect`,{width:`24`,height:`24`,fill:`#231D3A`}),(0,W.jsx)(`path`,{d:`M18.6 6.2 12.3 18.4c-.16.3-.58.3-.74 0L5.4 6.2c-.2-.36.12-.78.52-.7l6.08 1.24 6.08-1.24c.4-.08.72.34.52.7Z`,fill:`#646CFF`}),(0,W.jsx)(`path`,{d:`M14.7 5.2 10.4 6.1l-.5 5.4 2.1-.5-.6 3.5 3.6-5.2-2.1.4 1.8-4.5Z`,fill:`#FFCE2D`})]}):t===`html`?(0,W.jsxs)(`svg`,{viewBox:`0 0 24 24`,"aria-hidden":`true`,children:[(0,W.jsx)(`rect`,{width:`24`,height:`24`,fill:`#FFF4F0`}),(0,W.jsx)(`path`,{d:`M5 3.6h14l-1.3 14.5L12 20l-5.7-1.9L5 3.6Z`,fill:`#E34F26`}),(0,W.jsx)(`path`,{d:`M12 4.9v13.8l4.6-1.5 1.1-12.3H12Z`,fill:`#EF652A`}),(0,W.jsx)(`path`,{d:`M8 7.5h8l-.2 1.9H10l.2 1.8h5.4l-.5 4.6-3.1.9-3.1-.9-.2-2.2h1.8l.1.9 1.4.4 1.4-.4.2-1.7H8.4L8 7.5Z`,fill:`#fff`})]}):t===`css`?(0,W.jsxs)(`svg`,{viewBox:`0 0 24 24`,"aria-hidden":`true`,children:[(0,W.jsx)(`rect`,{width:`24`,height:`24`,fill:`#EFF7FF`}),(0,W.jsx)(`path`,{d:`M5 3.6h14l-1.3 14.5L12 20l-5.7-1.9L5 3.6Z`,fill:`#1572B6`}),(0,W.jsx)(`path`,{d:`M12 4.9v13.8l4.6-1.5 1.1-12.3H12Z`,fill:`#33A9DC`}),(0,W.jsx)(`path`,{d:`M8.1 7.5h7.8l-.2 1.9h-5.5l.2 1.7h5.1l-.4 4.6-3.1.9-3.1-.9-.2-2h1.8l.1.8 1.4.4 1.4-.4.2-1.7H8.6l-.5-5.3Z`,fill:`#fff`})]}):t===`node.js`?(0,W.jsxs)(`svg`,{viewBox:`0 0 24 24`,"aria-hidden":`true`,children:[(0,W.jsx)(`rect`,{width:`24`,height:`24`,fill:`#1A2E1C`}),(0,W.jsx)(`path`,{d:`M12 4.2 18.6 8v8L12 19.8 5.4 16V8L12 4.2Z`,fill:`#3C873A`}),(0,W.jsx)(`path`,{d:`M9.6 15V9l4.8 6V9`,fill:`none`,stroke:`#fff`,strokeWidth:`1.6`,strokeLinecap:`round`,strokeLinejoin:`round`})]}):t===`express`?(0,W.jsxs)(`svg`,{viewBox:`0 0 24 24`,"aria-hidden":`true`,children:[(0,W.jsx)(`rect`,{width:`24`,height:`24`,fill:`#232325`}),(0,W.jsx)(`text`,{x:`12`,y:`15.2`,textAnchor:`middle`,fill:`#fff`,fontSize:`10`,fontWeight:`600`,fontFamily:`-apple-system, sans-serif`,children:`ex`})]}):t===`python`?(0,W.jsxs)(`svg`,{viewBox:`0 0 24 24`,"aria-hidden":`true`,children:[(0,W.jsx)(`rect`,{width:`24`,height:`24`,fill:`#F4F7FB`}),(0,W.jsx)(`path`,{d:`M11.9 4.2c-2.8 0-2.6 1.2-2.6 1.2v1.3h2.7v.4H8.2S6.2 6.85 6.2 9.7c0 2.85 1.8 2.75 1.8 2.75h1.1v-1.32s-.05-1.8 1.78-1.8h3.06s1.72.03 1.72-1.66V5.78s.26-1.58-3.76-1.58Zm-1.58.9a.56.56 0 1 1 0 1.12.56.56 0 0 1 0-1.12Z`,fill:`#3776AB`}),(0,W.jsx)(`path`,{d:`M12.1 19.8c2.8 0 2.6-1.2 2.6-1.2v-1.3h-2.7v-.4h3.8s2 .22 2-2.63c0-2.85-1.8-2.75-1.8-2.75h-1.1v1.32s.05 1.8-1.78 1.8h-3.06s-1.72-.03-1.72 1.66v1.89s-.26 1.61 3.76 1.61Zm1.58-.9a.56.56 0 1 1 0-1.12.56.56 0 0 1 0 1.12Z`,fill:`#FFD43B`})]}):t===`rest apis`?(0,W.jsxs)(`svg`,{viewBox:`0 0 24 24`,"aria-hidden":`true`,children:[(0,W.jsx)(`rect`,{width:`24`,height:`24`,fill:`#1D4ED8`}),(0,W.jsx)(`path`,{d:`M8.5 7.5c-1.1 0-1.5.7-1.5 1.7v1.4c0 .7-.4 1.2-1 1.4.6.2 1 .7 1 1.4v1.4c0 1 .4 1.7 1.5 1.7M15.5 7.5c1.1 0 1.5.7 1.5 1.7v1.4c0 .7.4 1.2 1 1.4-.6.2-1 .7-1 1.4v1.4c0 1-.4 1.7-1.5 1.7`,fill:`none`,stroke:`#fff`,strokeWidth:`1.6`,strokeLinecap:`round`})]}):t===`api integration`?(0,W.jsxs)(`svg`,{viewBox:`0 0 24 24`,"aria-hidden":`true`,children:[(0,W.jsx)(`rect`,{width:`24`,height:`24`,fill:`#0F766E`}),(0,W.jsx)(`path`,{d:`M9.5 14.5 14.5 9.5M8.2 11.2 6.8 12.6a2.6 2.6 0 0 0 3.7 3.7l1.4-1.4M15.8 12.8l1.4-1.4a2.6 2.6 0 0 0-3.7-3.7l-1.4 1.4`,fill:`none`,stroke:`#fff`,strokeWidth:`1.7`,strokeLinecap:`round`})]}):t===`webhooks`?(0,W.jsxs)(`svg`,{viewBox:`0 0 24 24`,"aria-hidden":`true`,children:[(0,W.jsx)(`rect`,{width:`24`,height:`24`,fill:`#6D28D9`}),(0,W.jsx)(`circle`,{cx:`12`,cy:`7.5`,r:`2.1`,fill:`#fff`}),(0,W.jsx)(`circle`,{cx:`7.6`,cy:`15.4`,r:`2.1`,fill:`#fff`}),(0,W.jsx)(`circle`,{cx:`16.4`,cy:`15.4`,r:`2.1`,fill:`#fff`}),(0,W.jsx)(`path`,{d:`M12 7.5 7.6 15.4h8.8L12 7.5Z`,fill:`none`,stroke:`#fff`,strokeWidth:`1.4`,strokeLinejoin:`round`})]}):t===`expo`?(0,W.jsxs)(`svg`,{viewBox:`0 0 24 24`,"aria-hidden":`true`,children:[(0,W.jsx)(`rect`,{width:`24`,height:`24`,fill:`#111116`}),(0,W.jsx)(`path`,{d:`M6.8 16.5 11.2 8c.36-.68 1.24-.68 1.6 0l4.4 8.5`,fill:`none`,stroke:`#fff`,strokeWidth:`2.1`,strokeLinecap:`round`,strokeLinejoin:`round`})]}):t===`flutter`?(0,W.jsxs)(`svg`,{viewBox:`0 0 24 24`,"aria-hidden":`true`,children:[(0,W.jsx)(`rect`,{width:`24`,height:`24`,fill:`#ffffff`}),(0,W.jsx)(`path`,{d:`M13.6 3.5 5.2 11.9l2.6 2.6L18.8 3.5h-5.2Z`,fill:`#47C5FB`}),(0,W.jsx)(`path`,{d:`m13.6 11.4-4.5 4.5 2.6 2.6 2-2 5.1-5.1h-5.2Z`,fill:`#47C5FB`}),(0,W.jsx)(`path`,{d:`m11.7 18.5 1.9 1.9h5.2l-4.5-4.5-2.6 2.6Z`,fill:`#00569E`}),(0,W.jsx)(`path`,{d:`m9.1 15.9 2.6-2.6 2.6 2.6-2.6 2.6-2.6-2.6Z`,fill:`#00B5F8`})]}):t===`three.js`?(0,W.jsxs)(`svg`,{viewBox:`0 0 24 24`,"aria-hidden":`true`,children:[(0,W.jsx)(`rect`,{width:`24`,height:`24`,fill:`#ffffff`}),(0,W.jsxs)(`g`,{fill:`none`,stroke:`#111113`,strokeWidth:`1.15`,strokeLinejoin:`round`,strokeLinecap:`round`,children:[(0,W.jsx)(`path`,{d:`M4.6 4.8 19.6 8.8 8.6 19.8Z`}),(0,W.jsx)(`path`,{d:`M8.35 5.8 11.35 17.05M12.1 6.8 14.1 14.3M15.85 7.8 16.85 11.55`}),(0,W.jsx)(`path`,{d:`M5.6 8.55 16.85 11.55M6.6 12.3 14.1 14.3M7.6 16.05 11.35 17.05`}),(0,W.jsx)(`path`,{d:`M5.6 8.55 8.35 5.8M6.6 12.3 12.1 6.8M7.6 16.05 15.85 7.8`})]})]}):t===`motion`?(0,W.jsxs)(`svg`,{viewBox:`0 0 24 24`,"aria-hidden":`true`,children:[(0,W.jsx)(`rect`,{width:`24`,height:`24`,fill:`#FFF312`}),(0,W.jsx)(`path`,{d:`M5.5 16.5 9.2 7.5l2.8 5.2 2.8-5.2 3.7 9`,fill:`none`,stroke:`#111`,strokeWidth:`2`,strokeLinecap:`round`,strokeLinejoin:`round`})]}):t===`webgl`?(0,W.jsxs)(`svg`,{viewBox:`0 0 24 24`,"aria-hidden":`true`,children:[(0,W.jsx)(`rect`,{width:`24`,height:`24`,fill:`#ffffff`}),(0,W.jsx)(`path`,{d:`M15.6 7.4C13.6 5.9 10.6 5.7 8 6.8 4.4 8.3 2.7 11.7 4 14.6c1.2 2.7 4.7 3.8 8.3 2.7 1.3-.4 2.4-1 3.3-1.8-1.1.6-2.4.9-3.7.8-2.9-.2-5.1-2.1-5-4.4.1-2.2 2.4-4 5.3-4.1 1.2 0 2.4.2 3.4.6Z`,fill:`#990000`}),(0,W.jsx)(`text`,{x:`14.2`,y:`13.8`,textAnchor:`middle`,fill:`#990000`,fontSize:`5.4`,fontWeight:`750`,letterSpacing:`-0.03em`,fontFamily:`-apple-system, sans-serif`,children:`WebGL`})]}):t===`git`?(0,W.jsxs)(`svg`,{viewBox:`0 0 24 24`,"aria-hidden":`true`,children:[(0,W.jsx)(`rect`,{width:`24`,height:`24`,fill:`#FFF4F1`}),(0,W.jsx)(`rect`,{x:`5`,y:`5`,width:`14`,height:`14`,rx:`2.8`,transform:`rotate(45 12 12)`,fill:`#F05032`}),(0,W.jsx)(`circle`,{cx:`10.4`,cy:`9.6`,r:`1.25`,fill:`#fff`}),(0,W.jsx)(`circle`,{cx:`10.4`,cy:`14.4`,r:`1.25`,fill:`#fff`}),(0,W.jsx)(`circle`,{cx:`14.4`,cy:`12`,r:`1.25`,fill:`#fff`}),(0,W.jsx)(`path`,{d:`M10.4 9.6v4.8M10.4 9.6l4 2.4`,stroke:`#fff`,strokeWidth:`1.3`})]}):t===`github`?(0,W.jsxs)(`svg`,{viewBox:`0 0 24 24`,"aria-hidden":`true`,children:[(0,W.jsx)(`rect`,{width:`24`,height:`24`,fill:`#161B22`}),(0,W.jsx)(`path`,{d:`M12 5.4a6.6 6.6 0 0 0-2.1 12.86c.33.06.45-.14.45-.32v-1.15c-1.83.4-2.22-.88-2.22-.88-.3-.76-.73-.96-.73-.96-.6-.41.05-.4.05-.4.66.05 1.01.68 1.01.68.59 1 1.54.72 1.92.55.06-.43.23-.72.42-.88-1.46-.17-3-.73-3-3.25 0-.72.26-1.3.68-1.76-.07-.17-.3-.84.06-1.75 0 0 .56-.18 1.82.68a6.3 6.3 0 0 1 3.3 0c1.26-.86 1.82-.68 1.82-.68.36.91.13 1.58.06 1.75.42.46.68 1.04.68 1.76 0 2.53-1.54 3.08-3.01 3.24.24.2.45.6.45 1.22v1.8c0 .18.12.39.46.32A6.6 6.6 0 0 0 12 5.4Z`,fill:`#fff`})]}):t===`claude code`?(0,W.jsxs)(`svg`,{viewBox:`0 0 24 24`,"aria-hidden":`true`,children:[(0,W.jsx)(`rect`,{width:`24`,height:`24`,fill:`#D97757`}),(0,W.jsx)(`path`,{d:`M12 5.5v13M5.5 12h13M7.4 7.4l9.2 9.2M16.6 7.4l-9.2 9.2`,stroke:`#fff`,strokeWidth:`1.9`,strokeLinecap:`round`})]}):t===`openai moderation api`?(0,W.jsxs)(`svg`,{viewBox:`0 0 24 24`,"aria-hidden":`true`,children:[(0,W.jsx)(`rect`,{width:`24`,height:`24`,fill:`#ffffff`}),(0,W.jsx)(`path`,{d:`M22.282 9.821a5.985 5.985 0 0 0-.516-4.91 6.046 6.046 0 0 0-6.51-2.9A6.065 6.065 0 0 0 4.981 4.18a5.985 5.985 0 0 0-3.998 2.9 6.046 6.046 0 0 0 .743 7.097 5.98 5.98 0 0 0 .51 4.911 6.051 6.051 0 0 0 6.515 2.9A5.985 5.985 0 0 0 13.26 24a6.056 6.056 0 0 0 5.772-4.206 5.99 5.99 0 0 0 3.997-2.9 6.056 6.056 0 0 0-.747-7.073zM13.26 22.43a4.476 4.476 0 0 1-2.876-1.04l.141-.081 4.779-2.758a.795.795 0 0 0 .392-.681v-6.737l2.02 1.168a.071.071 0 0 1 .038.052v5.583a4.504 4.504 0 0 1-4.494 4.494zM3.6 18.304a4.47 4.47 0 0 1-.535-3.014l.142.085 4.783 2.759a.771.771 0 0 0 .78 0l5.843-3.369v2.332a.08.08 0 0 1-.033.062L9.74 19.95a4.5 4.5 0 0 1-6.14-1.646zM2.34 7.896a4.485 4.485 0 0 1 2.366-1.973V11.6a.766.766 0 0 0 .388.676l5.815 3.355-2.02 1.168a.076.076 0 0 1-.071 0l-4.83-2.786A4.504 4.504 0 0 1 2.34 7.872zm16.597 3.855l-5.833-3.387L15.119 7.2a.076.076 0 0 1 .071 0l4.83 2.791a4.494 4.494 0 0 1-.676 8.105v-5.678a.79.79 0 0 0-.407-.667zm2.01-3.023l-.141-.085-4.774-2.782a.776.776 0 0 0-.785 0L9.409 9.23V6.897a.066.066 0 0 1 .028-.061l4.83-2.787a4.5 4.5 0 0 1 6.68 4.66zm-12.64 4.135l-2.02-1.164a.08.08 0 0 1-.038-.057V6.075a4.5 4.5 0 0 1 7.375-3.453l-.142.08L8.704 5.46a.795.795 0 0 0-.393.681zm1.097-2.365l2.602-1.5 2.607 1.5v2.999l-2.597 1.5-2.607-1.5Z`,fill:`#111113`,transform:`translate(2.4 2.4) scale(0.8)`})]}):t===`ai agent workflows`?(0,W.jsxs)(`svg`,{viewBox:`0 0 24 24`,"aria-hidden":`true`,children:[(0,W.jsx)(`rect`,{width:`24`,height:`24`,fill:`#4338CA`}),(0,W.jsx)(`circle`,{cx:`7.5`,cy:`8.5`,r:`2`,fill:`#fff`}),(0,W.jsx)(`circle`,{cx:`16.5`,cy:`8.5`,r:`2`,fill:`#fff`}),(0,W.jsx)(`circle`,{cx:`12`,cy:`16`,r:`2.2`,fill:`#A5B4FC`}),(0,W.jsx)(`path`,{d:`M9.4 9.6 12 14l2.6-4.4M9.5 8.5h5`,stroke:`#fff`,strokeWidth:`1.4`,strokeLinecap:`round`})]}):t===`functional testing`?(0,W.jsxs)(`svg`,{viewBox:`0 0 24 24`,"aria-hidden":`true`,children:[(0,W.jsx)(`rect`,{width:`24`,height:`24`,fill:`#16A34A`}),(0,W.jsx)(`path`,{d:`m7.2 12.2 3.1 3.1 6.5-6.6`,fill:`none`,stroke:`#fff`,strokeWidth:`2.1`,strokeLinecap:`round`,strokeLinejoin:`round`})]}):t===`regression testing`?(0,W.jsxs)(`svg`,{viewBox:`0 0 24 24`,"aria-hidden":`true`,children:[(0,W.jsx)(`rect`,{width:`24`,height:`24`,fill:`#0891B2`}),(0,W.jsx)(`path`,{d:`M16.5 9.5A5.2 5.2 0 0 0 7.4 9M7.5 14.5a5.2 5.2 0 0 0 9.1.5`,fill:`none`,stroke:`#fff`,strokeWidth:`1.8`,strokeLinecap:`round`}),(0,W.jsx)(`path`,{d:`M16.8 6.8v2.9h-2.9M7.2 17.2v-2.9h2.9`,fill:`none`,stroke:`#fff`,strokeWidth:`1.8`,strokeLinecap:`round`,strokeLinejoin:`round`})]}):t===`pos testing`?(0,W.jsxs)(`svg`,{viewBox:`0 0 24 24`,"aria-hidden":`true`,children:[(0,W.jsx)(`rect`,{width:`24`,height:`24`,fill:`#D97706`}),(0,W.jsx)(`rect`,{x:`6.5`,y:`7.5`,width:`11`,height:`9`,rx:`2`,fill:`none`,stroke:`#fff`,strokeWidth:`1.7`}),(0,W.jsx)(`path`,{d:`M6.8 11h10.4`,stroke:`#fff`,strokeWidth:`1.7`})]}):(0,W.jsxs)(`svg`,{viewBox:`0 0 24 24`,"aria-hidden":`true`,children:[(0,W.jsx)(`rect`,{width:`24`,height:`24`,fill:`#E11D48`}),(0,W.jsx)(`rect`,{x:`8.5`,y:`8`,width:`7`,height:`9`,rx:`3.5`,fill:`#fff`}),(0,W.jsx)(`path`,{d:`M6.5 10.5h2M15.5 10.5h2M6.5 14.5h2M15.5 14.5h2M9.5 6.5l1.2 1.5M14.5 6.5l-1.2 1.5`,stroke:`#fff`,strokeWidth:`1.4`,strokeLinecap:`round`})]})}function y_({liveScreen:e,visible:t,fullscreen:n=!1}){let r=(0,y.useRef)(null),i=(0,y.useRef)(!1);(0,y.useEffect)(()=>{if(!t)return;let n=r.current;if(!n)return;let i=n.getContext(`2d`);if(!i)return;let a=-1,o=()=>{i.drawImage(e.canvas,0,0,n.width,n.height),a=e.getVersion()};o();let s=0,c=()=>{e.tick(),e.getVersion()!==a&&o(),s=window.requestAnimationFrame(c)};return s=window.requestAnimationFrame(c),()=>window.cancelAnimationFrame(s)},[e,t]),(0,y.useEffect)(()=>{let n=r.current;if(!n||!t)return;let i=t=>{let r=n.getBoundingClientRect();if(r.width<=0||r.height<=0)return;let i=(t.clientX-r.left)/r.width*e.canvas.width,a=(t.clientY-r.top)/r.height*e.canvas.height;e.handleWheel(i,a,t.deltaY)&&t.preventDefault()};return n.addEventListener(`wheel`,i,{passive:!1}),()=>n.removeEventListener(`wheel`,i)},[e,t]);let a=(t,n)=>{let i=r.current;if(!i)return null;let a=i.getBoundingClientRect();return a.width<=0||a.height<=0?null:{x:(t-a.left)/a.width*e.canvas.width,y:(n-a.top)/a.height*e.canvas.height}};return(0,W.jsx)(`div`,{className:`duo-fallback-shell${t?` is-visible`:``}${n?` is-fullscreen`:``}`,"aria-hidden":!t,children:(0,W.jsxs)(`div`,{className:`duo-fallback-frame`,children:[(0,W.jsx)(`span`,{className:`duo-fallback-hinge is-top`,"aria-hidden":`true`}),(0,W.jsx)(`span`,{className:`duo-fallback-hinge is-bottom`,"aria-hidden":`true`}),(0,W.jsx)(`canvas`,{ref:r,width:e.canvas.width,height:e.canvas.height,className:`duo-fallback-canvas`,onPointerDown:t=>{if(t.button!==0)return;let n=a(t.clientX,t.clientY);n&&e.startScrub(n.x,n.y)&&(i.current=!0,t.currentTarget.setPointerCapture(t.pointerId))},onPointerMove:t=>{let n=a(t.clientX,t.clientY);if(n){if(i.current){e.moveScrub(n.x);return}t.currentTarget.style.cursor=e.isInteractiveAt(n.x,n.y)?`pointer`:`default`}},onPointerUp:t=>{if(i.current){i.current=!1,e.endScrub(),t.currentTarget.hasPointerCapture(t.pointerId)&&t.currentTarget.releasePointerCapture(t.pointerId);return}let n=a(t.clientX,t.clientY);n&&e.handleTap(n.x,n.y)},onPointerCancel:()=>{i.current&&(i.current=!1,e.endScrub())}})]})})}var b_=`/audio/a-little-about-me.mp3`,x_=124.9,S_=[1,1.25,1.5,2],C_=[.789,.672,.705,.604,.621,.618,.582,.582,.541,.675,1,.616,.611,.605,.6,.566,.518,.604,.597,.567,.539,.58,.565,.572,.555,.589,.557,.587,.553,.545,.542,.542,.69,.601,.594,.704,.699,.573,.717,.711,.663,.653,.594,.574];function w_({dark:e}){let t=(0,y.useRef)(null),n=(0,y.useRef)(null),r=(0,y.useRef)([]),i=(0,y.useRef)(!1),a=(0,y.useRef)(!1),o=(0,y.useRef)(!1),s=(0,y.useRef)(null),c=(0,y.useRef)(null),[l,u]=(0,y.useState)(!1),[d,f]=(0,y.useState)(!1),[p,m]=(0,y.useState)(0),[h,g]=(0,y.useState)(x_),[_,v]=(0,y.useState)(0),[b,x]=(0,y.useState)(!1),[S,C]=(0,y.useState)(!0),[w,T]=(0,y.useState)(1),[E,D]=(0,y.useState)(!1);(0,y.useEffect)(()=>{if(!E)return;let e=document.body.style.overflow;document.body.style.overflow=`hidden`;let t=e=>{e.key===`Escape`&&D(!1)};return window.addEventListener(`keydown`,t),()=>{document.body.style.overflow=e,window.removeEventListener(`keydown`,t)}},[E]);let O=S_[_],k=!l&&p===0,A=(0,y.useMemo)(()=>{if(k)return 4;for(let e=0;e<t_.length;e++)if(p<t_[e].end)return e;return t_.length-1},[p,k]);(0,y.useEffect)(()=>{let e=n.current,t=r.current[4];if(!e||!t)return;a.current=!0,e.scrollTop=Math.max(0,t.offsetTop-10);let i=window.setTimeout(()=>{a.current=!1},100);return()=>window.clearTimeout(i)},[]),(0,y.useEffect)(()=>{t.current&&(t.current.playbackRate=O)},[O]),(0,y.useEffect)(()=>{if(!l)return;let e=0,n=()=>{t.current&&m(t.current.currentTime),e=window.requestAnimationFrame(n)};return e=window.requestAnimationFrame(n),()=>window.cancelAnimationFrame(e)},[l]);let j=(0,y.useCallback)((e,t=!0)=>{let i=n.current,o=r.current[e];if(!i||!o)return;let s=Math.max(0,o.offsetTop-i.clientHeight*.28);a.current=!0,i.scrollTo({top:s,behavior:t?`smooth`:`auto`}),window.setTimeout(()=>{a.current=!1},500)},[]);(0,y.useEffect)(()=>{l&&!o.current&&j(A,!0)},[A,l,j]);let M=(0,y.useCallback)(()=>{let e=t.current;e&&(e.currentTime=0,m(0),o.current=!1,x(!1),j(0,!0),e.readyState<3&&f(!0),e.play().then(()=>{u(!0),e.readyState>=3&&f(!1)}).catch(()=>{u(!1),f(!1)}))},[j]),N=(0,y.useCallback)(()=>{let e=t.current;if(e){if(e.paused){if(e.ended||e.currentTime>=(e.duration||x_)-.2||e.currentTime===0){M();return}o.current=!1,x(!1),e.readyState<3&&f(!0),e.play().then(()=>{u(!0),e.readyState>=3&&f(!1)}).catch(()=>{u(!1),f(!1)})}else e.pause(),u(!1),f(!1)}},[M]),ee=(0,y.useCallback)((e,n)=>{let r=n.getBoundingClientRect();if(r.width<=0)return;let i=Math.max(0,Math.min(1,(e-r.left)/r.width))*(h||x_);t.current&&(t.current.currentTime=i),m(i),o.current=!1,x(!1)},[h]),P=Math.max(0,Math.min(1,p/(h||x_)));return(0,W.jsxs)(`div`,{className:`mobile-story${e?` is-dark`:``}`,children:[(0,W.jsx)(`audio`,{ref:t,src:b_,preload:`metadata`,onLoadedMetadata:e=>{Number.isFinite(e.currentTarget.duration)&&e.currentTarget.duration>0&&g(e.currentTarget.duration)},onPlay:()=>{u(!0),(t.current?.readyState??0)<3&&f(!0)},onPlaying:()=>{u(!0),f(!1)},onWaiting:()=>{t.current?.paused||f(!0)},onStalled:()=>{t.current?.paused||f(!0)},onCanPlay:()=>f(!1),onPause:()=>{u(!1),f(!1)},onEnded:()=>{u(!1),f(!1),x(!1)},onError:()=>{u(!1),f(!1)}}),(0,W.jsx)(`div`,{className:`mobile-story-ring${E?` is-fullscreen`:``}`,children:(0,W.jsxs)(`div`,{className:`mobile-story-card`,children:[(0,W.jsxs)(`div`,{className:`mobile-story-head`,children:[(0,W.jsxs)(`div`,{className:`mobile-story-toprow`,children:[(0,W.jsx)(`h2`,{className:`mobile-story-title`,children:`A little About Me`}),(0,W.jsx)(`div`,{className:`mobile-story-topmeta`,children:(0,W.jsx)(`button`,{type:`button`,className:`mobile-story-speed`,onClick:()=>v(e=>(e+1)%S_.length),"aria-label":`Playback speed ${O}x`,children:(0,W.jsxs)(`span`,{children:[O,`×`]})})})]}),(0,W.jsxs)(`div`,{className:`mobile-story-player`,children:[(0,W.jsx)(`button`,{type:`button`,className:`mobile-story-play`,onClick:N,"aria-busy":d,"aria-label":d?`Loading audio`:l?`Pause A Little About Me`:`Play A Little About Me`,children:d?(0,W.jsx)(`span`,{className:`mobile-story-spinner`,"aria-hidden":`true`}):l?(0,W.jsxs)(`svg`,{viewBox:`0 0 20 20`,"aria-hidden":`true`,children:[(0,W.jsx)(`rect`,{x:`5`,y:`4`,width:`3.6`,height:`12`,rx:`1`}),(0,W.jsx)(`rect`,{x:`11.4`,y:`4`,width:`3.6`,height:`12`,rx:`1`})]}):(0,W.jsx)(`svg`,{viewBox:`0 0 20 20`,"aria-hidden":`true`,children:(0,W.jsx)(`path`,{d:`M6.2 4.2 15.6 10l-9.4 5.8V4.2Z`})})}),(0,W.jsx)(`div`,{className:`mobile-story-wave`,role:`slider`,tabIndex:0,"aria-label":`Audio playback position`,"aria-valuemin":0,"aria-valuemax":Math.round(h),"aria-valuenow":Math.round(p),onPointerDown:e=>{i.current=!0;try{e.currentTarget.setPointerCapture(e.pointerId)}catch{}ee(e.clientX,e.currentTarget)},onPointerMove:e=>{i.current&&ee(e.clientX,e.currentTarget)},onPointerUp:e=>{i.current=!1;try{e.currentTarget.hasPointerCapture(e.pointerId)&&e.currentTarget.releasePointerCapture(e.pointerId)}catch{}},onPointerCancel:()=>{i.current=!1},children:C_.map((e,t)=>(0,W.jsx)(`span`,{className:`mobile-story-bar${t/(C_.length-1)<=P?` is-played`:``}`,style:{height:`${Math.round(e*100)}%`}},t))})]})]}),(0,W.jsxs)(`div`,{className:`mobile-story-lyrics-wrap`,children:[(0,W.jsx)(`div`,{ref:n,className:`mobile-story-lyrics`,onScroll:()=>{if(a.current)return;let e=n.current;if(!e)return;if(k){c.current===null&&(c.current=e.scrollTop);let t=Math.abs(e.scrollTop-c.current);T(Math.max(0,Math.min(1,1-t/110))),s.current!==null&&window.clearTimeout(s.current),s.current=window.setTimeout(()=>{c.current=e.scrollTop,T(1)},2e3);return}let t=r.current[A];if(!t)return;let i=Math.max(0,t.offsetTop-e.clientHeight*.28),l=e.scrollTop-i,u=Math.abs(l)>e.clientHeight*.24;o.current=u,x(u),C(l>0)},children:t_.map((e,n)=>{let i=n===A,a=l?n<=A?`is-solid`:n===A+1?`is-near`:`is-far`:`is-solid`;return(0,W.jsx)(`p`,{ref:e=>{r.current[n]=e},className:`mobile-story-para ${a}`,children:e.words.map((e,n)=>{let r=i&&l&&p>=e.start&&p<e.end,a=r?Math.round(Math.max(0,Math.min(1,(p-e.start)/Math.max(.06,e.end-e.start)))*100):0,s=l?i?r?`mobile-word is-current`:p>=e.end?`mobile-word is-solid`:`mobile-word is-dim`:`mobile-word`:`mobile-word is-solid`;return(0,W.jsxs)(`span`,{className:s,style:r?{"--word-fill":`${a}%`}:void 0,onClick:()=>{t.current&&(t.current.currentTime=e.start),m(e.start),o.current=!1,x(!1),!l&&t.current&&(t.current.readyState<3&&f(!0),t.current.play().then(()=>{u(!0),(t.current?.readyState??0)>=3&&f(!1)}).catch(()=>f(!1)))},children:[e.text,` `]},n)})},e.id)})}),k&&w>.04&&(0,W.jsxs)(`button`,{type:`button`,className:`mobile-story-pill`,style:{opacity:w,transform:`translateX(-50%) scale(${w})`},onClick:M,children:[(0,W.jsx)(`svg`,{viewBox:`0 0 16 16`,"aria-hidden":`true`,children:(0,W.jsx)(`path`,{d:`M5 3.5 12.5 8 5 12.5V3.5Z`,fill:`currentColor`,stroke:`none`})}),`Play`]}),!k&&b&&(0,W.jsxs)(`button`,{type:`button`,className:`mobile-story-pill`,onClick:()=>{o.current=!1,x(!1),j(A,!0)},children:[(0,W.jsx)(`svg`,{viewBox:`0 0 16 16`,"aria-hidden":`true`,children:S?(0,W.jsx)(`path`,{d:`M8 12.5V3.5M4.5 7 8 3.5 11.5 7`}):(0,W.jsx)(`path`,{d:`M8 3.5v9M4.5 9 8 12.5 11.5 9`})}),`Now`]}),(0,W.jsx)(`button`,{type:`button`,className:`mobile-story-fs-btn`,onClick:()=>D(e=>!e),"aria-pressed":E,"aria-label":E?`Exit fullscreen`:`Open fullscreen`,title:E?`Exit fullscreen`:`Fullscreen`,children:E?(0,W.jsx)(`svg`,{viewBox:`0 0 16 16`,"aria-hidden":`true`,children:(0,W.jsx)(`path`,{d:`M6 2.5V6H2.5M10 2.5V6h3.5M6 13.5V10H2.5M10 13.5V10h3.5`})}):(0,W.jsx)(`svg`,{viewBox:`0 0 16 16`,"aria-hidden":`true`,children:(0,W.jsx)(`path`,{d:`M2.5 6V2.5H6M13.5 6V2.5H10M2.5 10v3.5H6M13.5 10v3.5H10`})})})]})]})}),(0,W.jsxs)(`div`,{className:`mobile-story-dock`,"aria-label":`Quick actions`,children:[(0,W.jsxs)(`a`,{href:`/cv/Alatise_David_Professional_CV.pdf`,target:`_blank`,rel:`noreferrer`,className:`mobile-dock-item`,children:[(0,W.jsx)(`span`,{className:`mobile-dock-icon is-cv`,"aria-hidden":`true`,children:(0,W.jsxs)(`svg`,{viewBox:`0 0 40 40`,children:[(0,W.jsx)(`path`,{d:`M5 9.5A3.5 3.5 0 0 1 8.5 6h6.4c1.5 0 2.6.6 3.5 1.8.8 1 1.7 1.4 3 1.4h10.1A3.5 3.5 0 0 1 35 12.7v18.8A3.5 3.5 0 0 1 31.5 35h-23A3.5 3.5 0 0 1 5 31.5V9.5Z`,fill:`#3da5ec`}),(0,W.jsx)(`rect`,{x:`7`,y:`11.5`,width:`26`,height:`8`,rx:`2`,fill:`#fff`}),(0,W.jsx)(`rect`,{x:`5`,y:`14.5`,width:`30`,height:`20.5`,rx:`4.5`,fill:`url(#cvFolderGrad)`}),(0,W.jsx)(`defs`,{children:(0,W.jsxs)(`linearGradient`,{id:`cvFolderGrad`,x1:`0`,y1:`14`,x2:`0`,y2:`35`,gradientUnits:`userSpaceOnUse`,children:[(0,W.jsx)(`stop`,{offset:`0`,stopColor:`#72c9f9`}),(0,W.jsx)(`stop`,{offset:`1`,stopColor:`#319be5`})]})})]})}),(0,W.jsx)(`span`,{children:`My Resume`})]}),(0,W.jsxs)(`a`,{href:`https://wa.me/2349162825597`,target:`_blank`,rel:`noreferrer`,className:`mobile-dock-item`,children:[(0,W.jsx)(`span`,{className:`mobile-dock-icon is-wa`,"aria-hidden":`true`,children:(0,W.jsxs)(`svg`,{viewBox:`0 0 427 427`,children:[(0,W.jsx)(`defs`,{children:(0,W.jsxs)(`linearGradient`,{id:`waGrad`,x1:`0`,y1:`0`,x2:`0`,y2:`427`,gradientUnits:`userSpaceOnUse`,children:[(0,W.jsx)(`stop`,{offset:`0`,stopColor:`#06853a`}),(0,W.jsx)(`stop`,{offset:`1`,stopColor:`#4ac14b`})]})}),(0,W.jsx)(`path`,{d:`M356.46,427H70.54c-38.8,0-70.54-31.74-70.54-70.54V70.54C0,31.74,31.74,0,70.54,0h285.91c38.8,0,70.54,31.74,70.54,70.54v285.91c0,38.8-31.74,70.54-70.54,70.54Z`,fill:`url(#waGrad)`}),(0,W.jsx)(`path`,{d:`M359.08,209.76c0,78.32-63.99,141.82-142.92,141.82-25.07,0-48.62-6.4-69.09-17.65l-79.14,25.15,25.8-76.09c-13.02-21.38-20.5-46.44-20.5-73.23,0-78.33,63.99-141.83,142.93-141.83,78.93,0,142.92,63.5,142.92,141.83h0ZM216.15,90.51c-66.28,0-120.17,53.48-120.17,119.24,0,26.08,8.5,50.25,22.89,69.91l-15.01,44.28,46.17-14.67c18.97,12.45,41.7,19.71,66.12,19.71,66.25,0,120.16-53.49,120.16-119.23,0-65.76-53.91-119.24-120.16-119.24h0ZM288.33,242.42c-.89-1.45-3.22-2.32-6.71-4.06-3.51-1.73-20.74-10.15-23.95-11.31-3.21-1.16-5.56-1.74-7.88,1.73-2.34,3.48-9.05,11.31-11.1,13.63-2.04,2.32-4.08,2.61-7.58.87-3.51-1.73-14.8-5.42-28.18-17.25-10.41-9.23-17.44-20.6-19.49-24.08-2.03-3.47-.2-5.35,1.53-7.09,1.58-1.56,3.51-4.06,5.26-6.08,1.76-2.04,2.34-3.49,3.51-5.81,1.17-2.32.59-4.34-.3-6.08-.87-1.73-7.88-18.84-10.8-25.81-2.9-6.95-5.83-6.69-7.88-6.69s-5.82.61-5.82.61c0,0-7.02.87-10.23,4.35-3.21,3.47-12.26,11.89-12.26,28.98s12.54,33.64,14.29,35.95c1.76,2.32,24.23,38.57,59.85,52.49,35.62,13.91,35.62,9.27,42.05,8.69,6.41-.57,20.72-8.4,23.65-16.52,2.92-8.12,2.92-15.09,2.05-16.53h0Z`,fill:`#fff`})]})}),(0,W.jsx)(`span`,{children:`WhatsApp`})]}),(0,W.jsxs)(`a`,{href:`mailto:hello@idavid.dev`,className:`mobile-dock-item`,children:[(0,W.jsx)(`span`,{className:`mobile-dock-icon is-mail`,"aria-hidden":`true`,children:(0,W.jsxs)(`svg`,{viewBox:`0 0 40 40`,children:[(0,W.jsx)(`defs`,{children:(0,W.jsxs)(`linearGradient`,{id:`mailGrad`,x1:`0`,y1:`0`,x2:`0`,y2:`40`,gradientUnits:`userSpaceOnUse`,children:[(0,W.jsx)(`stop`,{offset:`0`,stopColor:`#5ac8fa`}),(0,W.jsx)(`stop`,{offset:`1`,stopColor:`#0a84ff`})]})}),(0,W.jsx)(`rect`,{width:`40`,height:`40`,rx:`10`,fill:`url(#mailGrad)`}),(0,W.jsx)(`rect`,{x:`8.5`,y:`12`,width:`23`,height:`16`,rx:`3`,fill:`#fff`}),(0,W.jsx)(`path`,{d:`M10 13.8 20 21.2l10-7.4`,fill:`none`,stroke:`#0a84ff`,strokeWidth:`1.9`,strokeLinecap:`round`,strokeLinejoin:`round`})]})}),(0,W.jsx)(`span`,{children:`Mail`})]}),(0,W.jsxs)(`button`,{type:`button`,className:`mobile-dock-item`,onClick:()=>document.getElementById(`skills`)?.scrollIntoView({behavior:`smooth`}),children:[(0,W.jsx)(`span`,{className:`mobile-dock-icon is-work`,"aria-hidden":`true`,children:(0,W.jsxs)(`svg`,{viewBox:`0 0 40 40`,children:[(0,W.jsx)(`rect`,{width:`40`,height:`40`,rx:`10`,fill:e?`#2c2c2e`:`#1d1d1f`}),(0,W.jsx)(`rect`,{x:`11`,y:`10`,width:`18`,height:`12`,rx:`3`,fill:`none`,stroke:`#fff`,strokeWidth:`1.8`}),(0,W.jsx)(`path`,{d:`M20 25v6M16.5 28 20 31.5 23.5 28`,fill:`none`,stroke:`#fff`,strokeWidth:`1.8`,strokeLinecap:`round`,strokeLinejoin:`round`})]})}),(0,W.jsx)(`span`,{children:`My Works`})]})]}),(0,W.jsx)(Kg,{sectionId:`top`,targetId:`skills`,label:`Scroll down to expertise`})]})}var T_=`modulepreload`,E_=function(e){return`/`+e},D_={},O_=function(e,t,n){let r=Promise.resolve();if(t&&t.length>0){let e=document.getElementsByTagName(`link`),i=document.querySelector(`meta[property=csp-nonce]`),a=i?.nonce||i?.getAttribute(`nonce`);function o(e){return Promise.all(e.map(e=>Promise.resolve(e).then(e=>({status:`fulfilled`,value:e}),e=>({status:`rejected`,reason:e}))))}function s(e){return import.meta.resolve?import.meta.resolve(e):new URL(e,import.meta.url).href}r=o(t.map(t=>{if(t=E_(t,n),t=s(t),t in D_)return;D_[t]=!0;let r=t.endsWith(`.css`);for(let n=e.length-1;n>=0;n--){let i=e[n];if(i.href===t&&(!r||i.rel===`stylesheet`))return}let i=document.createElement(`link`);if(i.rel=r?`stylesheet`:T_,r||(i.as=`script`),i.crossOrigin=``,i.href=t,a&&i.setAttribute(`nonce`,a),document.head.appendChild(i),r)return new Promise((e,n)=>{i.addEventListener(`load`,e),i.addEventListener(`error`,()=>n(Error(`Unable to preload CSS for ${t}`)))})}))}function i(e){let t=new Event(`vite:preloadError`,{cancelable:!0});if(t.payload=e,window.dispatchEvent(t),!t.defaultPrevented)throw e}return r.then(t=>{for(let e of t||[])e.status===`rejected`&&i(e.reason);return e().catch(i)})},k_=(0,y.lazy)(()=>O_(()=>import(`./PhoneDevice-h-GMeLG4.js`).then(e=>({default:e.PhoneDevice})),[])),A_=[{id:`sydhustle`,title:`sydHustle`,subtitle:`Service marketplace · iOS, Android & Backend`,description:`A two-sided mobile marketplace for getting tasks done and finding paid work—post requests, discover skilled providers nearby, chat in-app, moderate content, and settle payments through an integrated wallet.`,stack:[`React Native`,`Expo`,`Node.js`,`Express`,`REST APIs`,`Webhooks`,`OpenAI Moderation API`],type:`Live marketplace`,url:`https://idavid.dev/sydhustle`},{id:`soundwave`,title:`Soundwave`,subtitle:`Music streaming UI · 700+ responsive pages`,description:`A complete music streaming web experience spanning playlists, charts, artist profiles, and an embedded audio player—engineered with consistent design systems and fast client-side navigation.`,stack:[`TypeScript`,`React`,`Next.js`,`HTML`,`CSS`],type:`Web application`,url:`https://idavid.dev/soundwave`},{id:`growli`,title:`Growli`,subtitle:`iOS plant care companion · AI diagnosis`,description:`An intelligent plant care mobile experience featuring AI-powered diagnosis, species identification, daily care routines, and a light meter built for practical, ongoing plant maintenance.`,stack:[`React Native`,`Expo`,`OpenAI Moderation API`,`AI agent workflows`],type:`Mobile application`,url:`https://idavid.dev/growli`},{id:`stakewell`,title:`Stakewell`,subtitle:`DeFi staking dashboard · Portfolio clarity`,description:`A DeFi staking platform focused on clarity at scale—streamlined wallet connections, live yield analytics, and structured portfolio views that make complex financial data approachable.`,stack:[`TypeScript`,`React`,`Next.js`,`API integration`],type:`Web3 platform`,url:`https://idavid.dev/stakewell`},{id:`campingplan`,title:`CampingPlan`,subtitle:`Outdoor trip planner · Maps & live weather`,description:`A trip-planning product for outdoor enthusiasts with interactive park maps, live weather integration, and smart packing lists designed to simplify preparation from research to departure.`,stack:[`TypeScript`,`React`,`Next.js`,`API integration`],type:`Product engineering`,url:`https://idavid.dev/campingplan`},{id:`events-guide`,title:`Events Guide`,subtitle:`Community discovery · Event browsing flows`,description:`A community events platform helping people discover local happenings through fast filtering, rich event detail pages, and a responsive layout built for everyday mobile and desktop browsing.`,stack:[`TypeScript`,`React`,`Next.js`,`HTML`,`CSS`],type:`Discovery platform`,url:`https://idavid.dev/events-guide`},{id:`homerun`,title:`Homerun`,subtitle:`Cross-platform mobile app · Product engineering`,description:`End-to-end mobile product experience with intuitive user flows, deliberate visual hierarchy, and clean API integrations tailored to how real users complete core daily tasks.`,stack:[`Flutter`,`REST APIs`,`API integration`],type:`Mobile application`,url:`https://idavid.dev/homerun`},{id:`mobile-dashboard`,title:`Mobile Dashboard`,subtitle:`Mobile analytics · Data-first interface`,description:`A cross-platform mobile analytics dashboard prioritizing legibility on small screens—crisp KPI cards, streamlined navigation, and real-time data views that keep key metrics accessible.`,stack:[`Flutter`,`React Native`,`API integration`],type:`Mobile analytics`,url:`https://idavid.dev/mobile-dashboard`},{id:`web-dashboard`,title:`Web Dashboard`,subtitle:`Admin & analytics workspace · Scalable UI`,description:`A web-based operations and admin dashboard featuring live analytics views, structured data tables, and modular layouts built for teams reviewing and acting on product metrics daily.`,stack:[`TypeScript`,`React`,`Next.js`,`REST APIs`],type:`Admin platform`,url:`https://idavid.dev/web-dashboard`},{id:`gooey-text`,title:`Gooey Text`,subtitle:`Interactive typography · Fluid WebGL motion`,description:`An interactive typography experiment exploring fluid, morphing letterforms—combining creative shader motion with smooth 60fps front-end engineering.`,stack:[`HTML`,`CSS`,`Three.js`,`Motion`,`WebGL`],type:`Creative engineering`,url:`https://idavid.dev/gooey-text`},{id:`idavid-portfolio`,title:`iDavid Portfolio`,subtitle:`Personal portfolio · Interactive 3D iPhone Duo`,description:`An editorial portfolio featuring a live WebGL folding iPhone Duo with synced audio storytelling, an Apple Invites work showcase, and tool folders connecting craft to shipped work.`,stack:[`TypeScript`,`React`,`Three.js`,`Motion`,`WebGL`],type:`3D Web experience`,url:`https://idavid.dev/idavid-portfolio`},{id:`zapiack`,title:`Zapiack`,subtitle:`Communications platform · Backend services`,description:`API-driven communication workflows unifying email, SMS, and real-time webhook automation into a reliable, scalable messaging platform.`,stack:[`Node.js`,`Express`,`Python`,`REST APIs`,`Webhooks`],type:`Backend engineering`,url:`https://idavid.dev/zapiack`},{id:`pulsequeue`,title:`PulseQueue`,subtitle:`Webhook & AI workflow engine · Planned build`,description:`A resilient webhook ingestion and AI agent triage service built with Python—verifying signatures, retrying dead-letter events, and routing payloads through automated agent workflows.`,stack:[`Python`,`REST APIs`,`Webhooks`,`AI agent workflows`],type:`Backend · AI`,url:`https://idavid.dev/pulsequeue`},{id:`enlyte`,title:`Enlyte`,subtitle:`Full-stack product · Contract engineering`,description:`Built end-to-end frontend and backend features connecting user-facing workflows with resilient Node.js, Express, and Python API integrations.`,stack:[`React`,`Node.js`,`Express`,`Python`,`API integration`],type:`Full-stack engineering`,url:`https://idavid.dev/enlyte`},{id:`kolomoni`,title:`Kolomoni`,subtitle:`POS systems · Quality engineering`,description:`Tested POS transaction workflows, documented reproducible issues, and executed functional and regression checks to strengthen operational reliability.`,stack:[`Functional testing`,`Regression testing`,`POS testing`,`Bug reporting`],type:`Quality engineering`,url:`https://idavid.dev/kolomoni`},{id:`eposnow`,title:`Eposnow`,subtitle:`Remote software testing · QA contribution`,description:`Verified software features and end-to-end user workflows, logged clear defect reports, and partnered with engineering teams to support release quality.`,stack:[`Functional testing`,`Bug reporting`],type:`Quality engineering`,url:`https://idavid.dev/eposnow`}],j_=`JavaScript,React,Next.js,HTML,CSS,TypeScript,React Native,Expo,Flutter,Node.js,Express,Python,REST APIs,API integration,Webhooks,Three.js,Motion,WebGL,Vite,Git,GitHub,Claude Code,OpenAI Moderation API,AI agent workflows,Functional testing,Regression testing,POS testing,Bug reporting`.split(`,`),M_=[{name:`TypeScript · React · Next.js`,tools:[`TypeScript`,`React`,`Next.js`]},{name:`HTML · CSS`,tools:[`HTML`,`CSS`]},{name:`Python · REST APIs · Webhooks`,tools:[`Python`,`REST APIs`,`Webhooks`]},{name:`React Native · Expo · Flutter`,tools:[`React Native`,`Expo`,`Flutter`]},{name:`Three.js · Motion · WebGL`,tools:[`Three.js`,`Motion`,`WebGL`]},{name:`Functional · Regression · POS Testing · Bug Reporting`,tools:[`Functional testing`,`Regression testing`,`POS testing`,`Bug reporting`]},{name:`Node.js · Express · API Integration`,tools:[`Node.js`,`Express`,`API integration`]},{name:`OpenAI Moderation API · AI Agent Workflows`,tools:[`OpenAI Moderation API`,`AI agent workflows`]}];function N_(){let{progress:e,setValue:t,goTo:n}=Hg(),[r,i]=(0,y.useState)(e.get()>=.5),[a,o]=(0,y.useState)(()=>Math.round(e.get()*180)),s=(0,y.useRef)(null),c=(0,y.useRef)({active:!1}),l=Mu(e,[0,1],[`0%`,`100%`]),u=Mu(e,[0,1],[0,1]);Ou(e,`change`,e=>{i(e>=.5),o(Math.round(Math.max(0,Math.min(1,e))*180))});let d=e=>{let t=s.current?.getBoundingClientRect();return!t||t.width<=0?0:Math.max(0,Math.min(1,(e-t.left)/t.width))};return(0,W.jsxs)(`div`,{className:`duo-hinge-dock`,role:`group`,"aria-label":`iPhone Duo fold control`,children:[(0,W.jsxs)(`div`,{className:`duo-hinge-bar`,children:[(0,W.jsxs)(`button`,{type:`button`,className:`duo-hinge-btn${r?``:` is-active`}`,"aria-pressed":!r,onClick:e=>n(0,e.detail===0),children:[(0,W.jsx)(`span`,{className:`duo-mode-icon duo-mode-icon-closed`,"aria-hidden":`true`}),(0,W.jsx)(`span`,{children:`Closed`})]}),(0,W.jsxs)(`div`,{ref:s,className:`duo-hinge-track`,role:`slider`,tabIndex:0,"aria-label":`Fold angle`,"aria-valuemin":0,"aria-valuemax":180,"aria-valuenow":a,"aria-valuetext":`${a} degrees open`,onPointerDown:e=>{e.button===0&&(c.current.active=!0,e.currentTarget.setPointerCapture(e.pointerId),t(d(e.clientX)))},onPointerMove:e=>{c.current.active&&t(d(e.clientX))},onPointerUp:e=>{c.current.active&&(c.current.active=!1,e.currentTarget.hasPointerCapture(e.pointerId)&&e.currentTarget.releasePointerCapture(e.pointerId))},onPointerCancel:()=>{c.current.active=!1},onKeyDown:r=>{r.key===`ArrowRight`||r.key===`ArrowUp`?(r.preventDefault(),t(e.get()+.08)):r.key===`ArrowLeft`||r.key===`ArrowDown`?(r.preventDefault(),t(e.get()-.08)):r.key===`Home`?(r.preventDefault(),n(0,!0)):r.key===`End`&&(r.preventDefault(),n(1,!0))},children:[(0,W.jsx)(`span`,{className:`duo-hinge-rail`,"aria-hidden":`true`,children:(0,W.jsx)(sd.span,{className:`duo-hinge-fill`,style:{scaleX:u}})}),(0,W.jsxs)(`span`,{className:`duo-hinge-ticks`,"aria-hidden":`true`,children:[(0,W.jsx)(`i`,{}),(0,W.jsx)(`i`,{}),(0,W.jsx)(`i`,{}),(0,W.jsx)(`i`,{}),(0,W.jsx)(`i`,{})]}),(0,W.jsx)(sd.span,{className:`duo-hinge-knob`,"aria-hidden":`true`,style:{left:l}})]}),(0,W.jsxs)(`button`,{type:`button`,className:`duo-hinge-btn${r?` is-active`:``}`,"aria-pressed":r,onClick:e=>n(1,e.detail===0),children:[(0,W.jsx)(`span`,{className:`duo-mode-icon duo-mode-icon-open`,"aria-hidden":`true`}),(0,W.jsx)(`span`,{children:`Open`})]})]}),(0,W.jsxs)(`p`,{className:`duo-hinge-readout`,"aria-hidden":`true`,children:[(0,W.jsxs)(`span`,{children:[a,`°`]}),` · `,a===0?`Folded`:a===180?`Fully open`:`Unfolding`,` · Drag phone or slide`]}),(0,W.jsx)(Kg,{sectionId:`top`,targetId:`skills`,label:`Scroll down to expertise`})]})}function P_({active:e}){let{toggle:t}=Hg(),n=(0,y.useRef)(!1),r=(0,y.useRef)(t);return r.current=t,(0,y.useEffect)(()=>{if(!e||n.current)return;n.current=!0;let t=window.setTimeout(()=>r.current(),120);return()=>window.clearTimeout(t)},[e]),null}var F_={open:`/sounds/UIAlert.mp3`,closed:`/sounds/UIClick.mp3`};function I_(){if(!(typeof window>`u`))return window.AudioContext??window.webkitAudioContext}function L_({onSelect:e}){return(0,W.jsxs)(`div`,{className:`nav-dropdown-menu`,role:`menu`,"aria-label":`Contact options`,children:[(0,W.jsxs)(`a`,{role:`menuitem`,href:`mailto:hello@idavid.dev`,onClick:e,children:[(0,W.jsx)(`span`,{children:`Mail`}),(0,W.jsx)(`small`,{children:`hello@idavid.dev`})]}),(0,W.jsxs)(`a`,{role:`menuitem`,href:`https://wa.me/2349162825597`,target:`_blank`,rel:`noreferrer`,onClick:e,children:[(0,W.jsx)(`span`,{children:`WhatsApp`}),(0,W.jsx)(`small`,{children:`↗`})]}),(0,W.jsxs)(`a`,{role:`menuitem`,href:`https://www.linkedin.com/in/idevdavid`,target:`_blank`,rel:`noreferrer`,onClick:e,children:[(0,W.jsx)(`span`,{children:`LinkedIn`}),(0,W.jsx)(`small`,{children:`↗`})]})]})}function R_(){let[e,t]=(0,y.useState)(!1),[n,r]=(0,y.useState)(()=>typeof window<`u`&&window.matchMedia(`(max-width: 800px)`).matches),[i,a]=(0,y.useState)(!1),o=(0,y.useRef)(null),[s,c]=(0,y.useState)(null),l=(0,y.useRef)(null),u=(0,y.useRef)(null),d=(0,y.useRef)(null),f=(0,y.useCallback)(e=>{d.current!==null&&(window.clearTimeout(d.current),d.current=null),c(e)},[]),p=(0,y.useCallback)(()=>{d.current!==null&&window.clearTimeout(d.current),d.current=window.setTimeout(()=>{d.current=null,c(null)},120)},[]),[m,h]=(0,y.useState)(null),[g,_]=(0,y.useState)(null),[v,b]=(0,y.useState)(null),[x,S]=(0,y.useState)(null),[C,w]=(0,y.useState)(()=>new Date),[T,E]=(0,y.useState)(``),D=(0,y.useRef)(null),[O,k]=(0,y.useState)(!1),[A,j]=(0,y.useState)(!1),M=typeof document<`u`&&!!document.wasDiscarded,[N,ee]=(0,y.useState)(M),P=(0,y.useRef)(null);!P.current&&typeof document<`u`&&(P.current=__(()=>{j(!1),document.getElementById(`contact`)?.scrollIntoView({behavior:`smooth`})},()=>j(e=>!e)));let[F,I]=(0,y.useState)(M),[te,ne]=(0,y.useState)(!M),[re,ie]=(0,y.useState)(!0),[ae,L]=(0,y.useState)(!1),oe=(0,y.useRef)(!0);oe.current=re;let se=(0,y.useRef)(!1);se.current=ae;let[ce,le]=(0,y.useState)(()=>Math.floor(Date.now()/6e4)),[ue,de]=(0,y.useState)(null),[fe,pe]=(0,y.useState)(``),[me,he]=(0,y.useState)(``),ge=(0,y.useRef)(null),_e=(0,y.useRef)({}),ve=(0,y.useRef)({}),ye=(0,y.useRef)({}),be=(0,y.useRef)(null),xe=(0,y.useRef)(`closed`),Se=(0,y.useCallback)(()=>{let e=be.current;if(e){be.current=null;try{e.stop()}catch{}e.disconnect()}},[]),Ce=(0,y.useCallback)(()=>{if(ge.current&&ge.current.state!==`closed`)return ge.current;let e=I_();if(!e)return null;let t=new e;return ge.current=t,t},[]),we=(0,y.useCallback)(e=>{let t=ve.current[e];if(t)return Promise.resolve(t);let n=ye.current[e];if(n)return n;let r=(async()=>{let t=Ce();if(!t)return null;let n=_e.current[e];if(!n){let t=await fetch(F_[e]);if(!t.ok)return null;n=await t.arrayBuffer(),_e.current[e]=n}let r=await t.decodeAudioData(n.slice(0));return t.state===`closed`||ge.current!==t?null:(ve.current[e]=r,r)})().catch(()=>null).finally(()=>{delete ye.current[e]});return ye.current[e]=r,r},[Ce]),Te=(0,y.useCallback)((e,t)=>{Se();let n=e.createBufferSource();n.buffer=t,n.connect(e.destination),be.current=n,n.onended=()=>{be.current===n&&(be.current=null),n.disconnect()},n.start(0,0,Math.min(2,t.duration))},[Se]),Ee=(0,y.useCallback)((e,t=!1)=>{if(!oe.current&&!t)return;let n=Ce();if(!n)return;let r=ve.current[e];if(n.state===`running`&&r){L(!1),Te(n,r);return}if(n.state!==`running`){n.resume().then(()=>{n.state===`running`?(L(!1),t&&we(e).then(e=>{e&&n.state===`running`&&Te(n,e)})):L(!0)}).catch(()=>L(!0));return}we(e).then(e=>{(oe.current||t)&&e&&n.state===`running`&&(L(!1),Te(n,e))})},[we,Ce,Te]),De=(0,y.useCallback)(e=>{if(P.current?.setOpen(e>=.5),e>.001&&e<.999){xe.current=null;return}let t=e>=.999?`open`:`closed`;xe.current!==t&&(xe.current=t,Ee(t))},[Ee]),Oe=(0,y.useCallback)(()=>{if(oe.current&&!se.current){ie(!1),L(!1),Se();return}ie(!0);let e=Ce();e&&e.state===`suspended`?e.resume().then(()=>{e.state===`running`&&L(!1)}).catch(()=>void 0):e&&e.state===`running`&&L(!1),we(`open`),we(`closed`)},[we,Ce,Se]);(0,y.useEffect)(()=>{for(let e of[`open`,`closed`])we(e)},[we]),(0,y.useEffect)(()=>{let e=e=>{if(!oe.current)return;let t=e.target;if(t instanceof Element&&t.closest(`[data-sound-toggle]`))return;let n=Ce();n&&n.state!==`running`&&n.resume().then(()=>{n.state===`running`&&L(!1)}).catch(()=>void 0)},t={capture:!0,passive:!0};return window.addEventListener(`pointerdown`,e,t),window.addEventListener(`touchstart`,e,t),window.addEventListener(`keydown`,e,t),()=>{window.removeEventListener(`pointerdown`,e,t),window.removeEventListener(`touchstart`,e,t),window.removeEventListener(`keydown`,e,t)}},[Ce,Ee]),(0,y.useEffect)(()=>()=>{Se(),ye.current={},ve.current={};let e=ge.current;ge.current=null,e&&e.state!==`closed`&&e.close().catch(()=>void 0)},[Se]),(0,y.useEffect)(()=>{let e=!0;return Tg().then(t=>{e&&de(t)}),()=>{e=!1}},[]),(0,y.useEffect)(()=>{if(te)return;le(Math.floor(Date.now()/6e4));let e=window.setInterval(()=>le(Math.floor(Date.now()/6e4)),15e3);return()=>window.clearInterval(e)},[te]),(0,y.useEffect)(()=>{let t=ce*6e4,[n,r]=ue??[null,null];P.current?.setDark(e),P.current?.setAvatar(r),pe(kg(t,n,r,e)),he(zg(t,e))},[ce,ue,e]),(0,y.useEffect)(()=>{if(P.current?.setFullscreen(A),!A)return;let e=document.body.style.overflow;document.body.style.overflow=`hidden`;let t=e=>{e.key===`Escape`&&j(!1)};return window.addEventListener(`keydown`,t),()=>{document.body.style.overflow=e,window.removeEventListener(`keydown`,t)}},[A]),(0,y.useEffect)(()=>()=>{P.current?.dispose(),P.current=null},[]),(0,y.useEffect)(()=>{n||(O_(()=>import(`./PhoneDevice-h-GMeLG4.js`),[]),fetch(`/models/iphone-duo.glb`).catch(()=>void 0))},[n]),(0,y.useEffect)(()=>{if(!N)return;I(!0);let e=window.setTimeout(()=>ne(!1),220);return()=>window.clearTimeout(e)},[N]),(0,y.useEffect)(()=>{let e=window.matchMedia(`(max-width: 800px)`),t=()=>{r(e.matches),e.matches||a(!1)};return t(),e.addEventListener(`change`,t),()=>e.removeEventListener(`change`,t)},[]),(0,y.useEffect)(()=>{if(!i)return;let e=e=>{o.current&&!o.current.contains(e.target)&&a(!1)},t=e=>{e.key===`Escape`&&a(!1)};return window.addEventListener(`pointerdown`,e),window.addEventListener(`keydown`,t),()=>{window.removeEventListener(`pointerdown`,e),window.removeEventListener(`keydown`,t)}},[i]),(0,y.useEffect)(()=>{if(!s)return;let e=e=>{let t=e.target,n=l.current?.contains(t),r=u.current?.contains(t);!n&&!r&&c(null)},t=e=>{e.key===`Escape`&&c(null)};return window.addEventListener(`pointerdown`,e),window.addEventListener(`keydown`,t),()=>{window.removeEventListener(`pointerdown`,e),window.removeEventListener(`keydown`,t)}},[s]),(0,y.useEffect)(()=>{if(!g&&!v)return;let e=e=>{if(e.key===`Escape`)_(null),b(null);else if(v&&(e.key===`ArrowLeft`||e.key===`ArrowRight`)){let t=M_.find(e=>e.name===v),n=t?A_.filter(e=>t.tools.some(t=>e.stack.includes(t))):[];if(n.length>1){e.preventDefault();let t=(Math.max(0,n.findIndex(e=>e.id===x))+(e.key===`ArrowRight`?1:-1)+n.length)%n.length;S(n[t].id)}}};return window.addEventListener(`keydown`,e),()=>window.removeEventListener(`keydown`,e)},[g,v,x]),(0,y.useEffect)(()=>{if(g!==`time`)return;let e=()=>w(new Date);e();let t=window.setInterval(e,1e3);return()=>window.clearInterval(t)},[g]),(0,y.useEffect)(()=>{if(g!==`search`)return;let e=window.setTimeout(()=>D.current?.focus(),40);return()=>window.clearTimeout(e)},[g]);let R=(0,y.useCallback)(()=>ee(!0),[]),ke=M_.find(e=>e.name===m),Ae=ke?A_.filter(e=>ke.tools.some(t=>e.stack.includes(t))):A_,je=M_.find(e=>e.name===v),Me=je?A_.filter(e=>je.tools.some(t=>e.stack.includes(t))):[],Ne=Math.max(0,Me.findIndex(e=>e.id===x)),Pe=e=>{if(!Me.length)return;let t=(Ne+e+Me.length)%Me.length;S(Me[t].id)},Fe=T.trim().toLocaleLowerCase(),Ie=Fe?[...A_.filter(e=>`${e.title} ${e.subtitle} ${e.description} ${e.type} ${e.stack.join(` `)}`.toLocaleLowerCase().includes(Fe)).map(e=>({title:e.title,detail:`${e.type} · ${e.stack.slice(0,3).join(`, `)}`,target:e.id,kind:`Project`})),...j_.filter(e=>e.toLocaleLowerCase().includes(Fe)).map(e=>({title:e,detail:`${A_.filter(t=>t.stack.includes(e)).length} associated projects`,target:`skills`,kind:`Skill`})),...[{title:`Work`,detail:`Selected projects and experience`,target:`work`,kind:`Section`},{title:`Expertise`,detail:`Languages and technologies`,target:`skills`,kind:`Section`},{title:`Contact`,detail:`Start a conversation`,target:`contact`,kind:`Section`},{title:`David - Software Engineer`,detail:`Independent software engineer`,target:`contact`,kind:`Profile`},{title:`Email`,detail:`hello@idavid.dev`,target:`mailto:hello@idavid.dev`,kind:`Link`},{title:`LinkedIn`,detail:`Professional profile`,target:`https://www.linkedin.com/in/idevdavid`,kind:`Link`},{title:`GitHub`,detail:`Code and repositories`,target:`https://github.com/ozoneeT`,kind:`Link`},{title:`WhatsApp`,detail:`Message David`,target:`https://wa.me/2349162825597`,kind:`Link`},{title:`Spotify`,detail:`Spotify profile`,target:`https://open.spotify.com/`,kind:`Link`},{title:`X`,detail:`Social profile`,target:`https://x.com/`,kind:`Link`}].filter(e=>`${e.title} ${e.detail}`.toLocaleLowerCase().includes(Fe))].slice(0,12):[],Le=(e,t,n)=>{if(_(null),t===`Link`){e.startsWith(`mailto:`)?window.location.href=e:window.open(e,`_blank`,`noopener,noreferrer`);return}t===`Skill`?h(n):e===`work`&&h(null),window.setTimeout(()=>document.getElementById(e)?.scrollIntoView({behavior:`smooth`,block:e===`skills`?`start`:`center`}),80)},Re=e=>{let t=(t={})=>new Intl.DateTimeFormat(void 0,{...e?{timeZone:e}:{},...t});return{date:t({weekday:`long`,year:`numeric`,month:`long`,day:`numeric`}).format(C),time:t({hour:`numeric`,minute:`2-digit`,second:`2-digit`,hour12:!0}).format(C),zone:t({timeZoneName:`long`}).formatToParts(C).find(e=>e.type===`timeZoneName`)?.value??`Local time zone`,offset:t({timeZoneName:`longOffset`}).formatToParts(C).find(e=>e.type===`timeZoneName`)?.value??``,id:e??Intl.DateTimeFormat().resolvedOptions().timeZone}},ze=Re(),Be=Re(`Africa/Lagos`);return(0,W.jsxs)(`main`,{className:`portfolio ${e?`portfolio-dark`:``}`,children:[N&&(0,W.jsxs)(W.Fragment,{children:[(0,W.jsxs)(`header`,{className:`site-header`,children:[(0,W.jsxs)(`a`,{className:`wordmark`,href:`#top`,"aria-label":`iDavid home`,children:[(0,W.jsx)(`img`,{src:`/id-logo.svg`,alt:``}),(0,W.jsx)(`span`,{children:`iDavid`})]}),(0,W.jsxs)(`nav`,{className:`desktop-nav`,"aria-label":`Main navigation`,children:[(0,W.jsx)(`a`,{href:`#work`,children:`My Works`}),(0,W.jsx)(`a`,{href:`#skills`,children:`My Expertise`}),(0,W.jsx)(`a`,{href:`/cv/Alatise_David_Professional_CV.pdf`,target:`_blank`,rel:`noreferrer`,children:`My Resume`}),(0,W.jsxs)(`div`,{className:`nav-dropdown`,ref:l,onPointerEnter:e=>{e.pointerType===`mouse`&&f(`contact`)},onPointerLeave:e=>{e.pointerType===`mouse`&&p()},children:[(0,W.jsxs)(`button`,{type:`button`,className:`nav-dropdown-trigger nav-contact-cta${s===`contact`?` is-open`:``}`,"aria-expanded":s===`contact`,"aria-haspopup":`menu`,onClick:()=>s===`contact`?c(null):f(`contact`),children:[(0,W.jsx)(`span`,{children:`Contact Me`}),(0,W.jsx)(`svg`,{viewBox:`0 0 12 12`,"aria-hidden":`true`,children:(0,W.jsx)(`path`,{d:`M2.5 4.5 6 8l3.5-3.5`})})]}),s===`contact`&&(0,W.jsx)(L_,{onSelect:()=>c(null)})]})]}),(0,W.jsxs)(`div`,{className:`site-header-actions`,children:[(0,W.jsxs)(`div`,{className:`nav-dropdown`,ref:u,onPointerEnter:e=>{e.pointerType===`mouse`&&f(`available`)},onPointerLeave:e=>{e.pointerType===`mouse`&&p()},children:[(0,W.jsxs)(`button`,{type:`button`,className:`availability${s===`available`?` is-open`:``}`,"aria-expanded":s===`available`,"aria-haspopup":`menu`,onClick:()=>s===`available`?c(null):f(`available`),children:[(0,W.jsx)(`span`,{}),` Available`]}),s===`available`&&(0,W.jsx)(L_,{onSelect:()=>c(null)})]}),(0,W.jsx)(`button`,{className:`header-icon-btn header-sound-btn`,type:`button`,"data-sound-toggle":!0,onClick:Oe,"aria-pressed":re&&!ae,"aria-label":re?ae?`Tap to enable phone sounds`:`Turn phone sounds off`:`Turn phone sounds on`,title:re?ae?`Enable sound`:`Sound on`:`Sound off`,children:(0,W.jsxs)(`svg`,{viewBox:`0 0 20 20`,"aria-hidden":`true`,children:[(0,W.jsx)(`path`,{d:`M3 8h3l4-3v10l-4-3H3z`}),re?(0,W.jsx)(`path`,{className:ae?`sound-wave`:`sound-wave is-on`,d:`M13 7a4 4 0 0 1 0 6m2-8a7 7 0 0 1 0 10`}):(0,W.jsx)(`path`,{d:`M13 8l4 4m0-4l-4 4`})]})}),(0,W.jsx)(`button`,{className:`header-icon-btn`,type:`button`,onClick:()=>t(!e),"aria-label":e?`Switch to light theme`:`Switch to dark theme`,title:e?`Light mode`:`Dark mode`,children:e?(0,W.jsxs)(`svg`,{viewBox:`0 0 20 20`,"aria-hidden":`true`,children:[(0,W.jsx)(`circle`,{cx:`10`,cy:`10`,r:`3.6`}),(0,W.jsx)(`path`,{d:`M10 2.5v1.8M10 15.7v1.8M2.5 10h1.8M15.7 10h1.8M4.7 4.7l1.3 1.3M14 14l1.3 1.3M15.3 4.7 14 6M6 14l-1.3 1.3`})]}):(0,W.jsx)(`svg`,{viewBox:`0 0 20 20`,"aria-hidden":`true`,children:(0,W.jsx)(`path`,{d:`M15.8 11.8A6.2 6.2 0 0 1 8.2 4.2a6.4 6.4 0 1 0 7.6 7.6Z`})})}),(0,W.jsxs)(`div`,{className:`mobile-menu-wrap`,ref:o,children:[(0,W.jsx)(`button`,{className:`header-icon-btn mobile-menu-btn${i?` is-open`:``}`,type:`button`,"aria-expanded":i,"aria-label":i?`Close navigation menu`:`Open navigation menu`,onClick:()=>a(e=>!e),children:i?(0,W.jsx)(`svg`,{viewBox:`0 0 20 20`,"aria-hidden":`true`,children:(0,W.jsx)(`path`,{d:`M5 5l10 10M15 5L5 15`})}):(0,W.jsx)(`svg`,{viewBox:`0 0 20 20`,"aria-hidden":`true`,children:(0,W.jsx)(`path`,{d:`M3.5 6.5h13M3.5 10h13M3.5 13.5h13`})})}),i&&(0,W.jsxs)(`div`,{className:`mobile-nav-drawer`,role:`menu`,"aria-label":`Mobile navigation`,children:[(0,W.jsxs)(`a`,{role:`menuitem`,href:`#work`,onClick:()=>a(!1),children:[`My Works `,(0,W.jsx)(`span`,{children:`↓`})]}),(0,W.jsxs)(`a`,{role:`menuitem`,href:`#skills`,onClick:()=>a(!1),children:[`My Expertise `,(0,W.jsx)(`span`,{children:`↓`})]}),(0,W.jsxs)(`a`,{role:`menuitem`,href:`/cv/Alatise_David_Professional_CV.pdf`,target:`_blank`,rel:`noreferrer`,onClick:()=>a(!1),children:[`My Resume `,(0,W.jsx)(`span`,{children:`↗`})]}),(0,W.jsx)(`div`,{className:`mobile-nav-divider`}),(0,W.jsxs)(`a`,{role:`menuitem`,href:`mailto:hello@idavid.dev`,onClick:()=>a(!1),children:[`Mail `,(0,W.jsx)(`span`,{children:`hello@idavid.dev`})]}),(0,W.jsxs)(`a`,{role:`menuitem`,href:`https://wa.me/2349162825597`,target:`_blank`,rel:`noreferrer`,onClick:()=>a(!1),children:[`WhatsApp `,(0,W.jsx)(`span`,{children:`↗`})]}),(0,W.jsxs)(`a`,{role:`menuitem`,href:`https://www.linkedin.com/in/idevdavid`,target:`_blank`,rel:`noreferrer`,onClick:()=>a(!1),children:[`LinkedIn `,(0,W.jsx)(`span`,{children:`↗`})]})]})]})]})]}),(0,W.jsx)(`section`,{className:`hero`,id:`top`,"aria-label":`Interactive iPhone Duo`,children:n?(0,W.jsx)(w_,{dark:e}):(0,W.jsx)(`div`,{className:`device-stage`,"aria-label":`Interactive iPhone Duo project preview`,children:(0,W.jsxs)(Ug,{defaultValue:0,duration:3.1,className:`portfolio-phone`,onValueChange:De,children:[(0,W.jsx)(P_,{active:O&&!te}),(0,W.jsx)(Wg,{"data-background":`Studio`}),(0,W.jsxs)(`div`,{className:`duo-stage-frame`,children:[P.current&&(0,W.jsx)(y_,{liveScreen:P.current,visible:!O}),(0,W.jsx)(y.Suspense,{fallback:(0,W.jsx)(`div`,{className:`duo-device`,"aria-hidden":`true`}),children:me&&(0,W.jsx)(k_,{modelSrc:`/models/iphone-duo.glb`,screenSrc:fe||me,coverSrc:me,liveScreen:P.current??void 0,className:O?``:`is-preloading`,rotation:0,exposure:1.12,blur:44,parallax:1,onReady:()=>k(!0),isScreenIconAt:(e,t,n)=>n?Lg(e*1024,t*1488)!==null:P.current?.isInteractiveAt(e*2048,t*1440)??!1,onScreenIconTap:(e,t,n)=>{if(!n)return P.current?.handleTap(e*2048,t*1440)??!1;let r=Lg(e*1024,t*1488);if(!r)return!1;if(r===`visitor-time`||r===`david-time`||r===`status-time`)return w(new Date),_(`time`),!0;if(r===`search`)return E(``),_(`search`),!0;if(r===`wifi`)return _(`wifi`),!0;if(r===`pages-home`||r===`pages-work`){let e=r===`pages-home`?`top`:`work`;return document.getElementById(e)?.scrollIntoView({behavior:`smooth`,block:`start`}),!0}let i=r===`sydhustle`?`sydhustle`:r===`homerun`?`homerun`:null;if(i)return document.getElementById(i)?.scrollIntoView({behavior:`smooth`,block:`center`}),!0;if(r===`notes`)return document.getElementById(`work`)?.scrollIntoView({behavior:`smooth`,block:`start`}),!0;let a={whatsapp:`https://wa.me/2349162825597`,linkedin:`https://www.linkedin.com/in/idevdavid`,github:`https://github.com/ozoneeT`,x:`https://x.com/`,mail:`mailto:hello@idavid.dev`,spotify:`https://open.spotify.com/`}[r];return a?(a.startsWith(`mailto:`)?window.location.href=a:window.open(a,`_blank`,`noopener,noreferrer`),!0):!1}})})]}),O?(0,W.jsx)(N_,{}):(0,W.jsxs)(`div`,{className:`duo-hinge-dock`,children:[(0,W.jsx)(`p`,{className:`duo-hinge-readout`,children:`Lightweight device mounted · Slow connection detected, 3D device loading in background…`}),(0,W.jsx)(Kg,{sectionId:`top`,targetId:`skills`,label:`Scroll down to expertise`})]})]})})}),(0,W.jsxs)(`section`,{className:`skills-section section-shell`,id:`skills`,children:[(0,W.jsxs)(`div`,{className:`section-heading`,children:[(0,W.jsxs)(`div`,{children:[(0,W.jsx)(`p`,{className:`eyebrow`,children:`The tools behind the work`}),(0,W.jsxs)(`h2`,{children:[`Built with intention`,(0,W.jsx)(`span`,{children:`.`})]})]}),(0,W.jsx)(`p`,{className:`section-aside`,children:`Open a folder to explore projects built with those tools.`})]}),(0,W.jsx)(`div`,{className:`skill-folder-grid`,"aria-label":`Languages and technologies`,children:M_.map(e=>{let t=A_.filter(t=>e.tools.some(e=>t.stack.includes(e))),n=t.slice(0,3);return(0,W.jsxs)(`button`,{className:`skill-folder${m===e.name?` active`:``}`,type:`button`,"aria-label":`Open ${e.name} folder, ${t.length} associated projects`,"aria-haspopup":`dialog`,onClick:()=>{S(t[0]?.id??null),b(e.name)},children:[(0,W.jsx)(`span`,{className:`skill-folder-art`,"aria-hidden":`true`,children:(0,W.jsxs)(`span`,{className:`skill-folder-body`,children:[(0,W.jsx)(`svg`,{className:`skill-folder-back`,viewBox:`0 0 456 386`,"aria-hidden":`true`,children:(0,W.jsx)(`path`,{d:`M0 34C0 15.222 15.222 0 34 0h112c20 0 28 6 35 16s15 16 34 16h209c17.673 0 32 14.327 32 32v290c0 17.673-14.327 32-32 32H32c-17.673 0-32-14.327-32-32Z`})}),(0,W.jsx)(`span`,{className:`skill-folder-tab-logos count-${e.tools.length}`,"aria-hidden":`true`,children:e.tools.map(e=>(0,W.jsx)(`span`,{className:`skill-folder-tab-logo`,title:e,children:(0,W.jsx)(v_,{tool:e})},e))}),(0,W.jsx)(`span`,{className:`skill-folder-preview count-${n.length}`,children:n.map((e,t)=>(0,W.jsx)(`span`,{className:`skill-folder-thumb thumb-${t+1}`,children:(0,W.jsx)(`img`,{src:`/work/${e.id}.jpg`,alt:``})},e.id))}),(0,W.jsx)(`span`,{className:`skill-folder-front`,children:(0,W.jsxs)(`svg`,{className:`skill-folder-glyph`,viewBox:`0 0 48 40`,"aria-hidden":`true`,children:[(0,W.jsx)(`rect`,{className:`glyph-back`,x:`5`,y:`7`,width:`23`,height:`18`,rx:`5`,transform:`rotate(-9 16.5 16)`}),(0,W.jsx)(`rect`,{className:`glyph-front`,x:`19`,y:`13`,width:`23`,height:`18`,rx:`5`})]})})]})}),(0,W.jsx)(`span`,{className:`skill-folder-label`,children:e.name}),(0,W.jsxs)(`span`,{className:`skill-folder-count`,children:[t.length,` `,t.length===1?`project`:`projects`]})]},e.name)})}),(0,W.jsxs)(`p`,{className:`skill-hint`,children:[`Each folder groups related tools `,(0,W.jsx)(`span`,{children:`·`}),` Open one to explore the work`]}),(0,W.jsx)(`div`,{className:`section-scroll-cue`,children:(0,W.jsx)(Kg,{sectionId:`skills`,targetId:`work`,label:`Scroll down to selected work`})})]}),(0,W.jsx)(e_,{projects:Ae,selectedSkill:m,onClearFilter:()=>h(null)}),(0,W.jsxs)(`section`,{className:`contact-section`,id:`contact`,children:[(0,W.jsxs)(`div`,{className:`contact-inner`,children:[(0,W.jsx)(`p`,{className:`eyebrow`,children:`Have something in mind?`}),(0,W.jsxs)(`h2`,{children:[`Let’s make it`,(0,W.jsx)(`br`,{}),(0,W.jsx)(`span`,{children:`mean something.`})]}),(0,W.jsxs)(`a`,{className:`contact-link`,href:`mailto:hello@idavid.dev`,children:[`Start a conversation `,(0,W.jsx)(`span`,{children:`↗`})]})]}),(0,W.jsxs)(`div`,{className:`contact-bottom`,children:[(0,W.jsx)(`span`,{children:`David - software engineer`}),(0,W.jsxs)(`div`,{className:`footer-links`,children:[(0,W.jsx)(`a`,{href:`mailto:hello@idavid.dev`,children:`Email`}),(0,W.jsx)(`a`,{href:`https://www.linkedin.com/in/idevdavid`,target:`_blank`,rel:`noreferrer`,children:`LinkedIn`}),(0,W.jsx)(`a`,{href:`https://github.com/ozoneeT`,target:`_blank`,rel:`noreferrer`,children:`GitHub`}),(0,W.jsx)(`a`,{href:`#top`,children:`Back to top ↑`})]})]})]}),(0,W.jsxs)(`footer`,{className:`site-footer`,children:[(0,W.jsxs)(`span`,{children:[`© `,new Date().getFullYear(),` iDavid`]}),(0,W.jsx)(`span`,{children:`Made with curiosity and care.`}),(0,W.jsx)(`span`,{children:`Designed for people, not just pixels.`})]}),A&&P.current&&(0,W.jsx)(`div`,{className:`duo-fullscreen-backdrop`,role:`dialog`,"aria-modal":`true`,"aria-label":`A little About Me fullscreen`,onClick:()=>j(!1),children:(0,W.jsx)(`div`,{className:`duo-fullscreen-modal`,onClick:e=>e.stopPropagation(),children:(0,W.jsx)(y_,{liveScreen:P.current,visible:!0,fullscreen:!0})})}),v&&(()=>{let e=Math.max(0,Me.findIndex(e=>e.id===x)),t=Me[e]??Me[0];return(0,W.jsx)(`div`,{className:`skill-folder-backdrop`,onClick:()=>b(null),children:(0,W.jsxs)(`section`,{className:`skill-folder-modal`,role:`dialog`,"aria-modal":`true`,"aria-labelledby":`skill-folder-title`,onClick:e=>e.stopPropagation(),children:[t&&(0,W.jsx)(`div`,{className:`skill-folder-gallery-ambient`,"aria-hidden":`true`,children:(0,W.jsx)(`img`,{src:`/work/${t.id}.jpg`,alt:``})}),(0,W.jsxs)(`header`,{className:`skill-folder-gallery-header`,children:[(0,W.jsxs)(`div`,{className:`skill-folder-gallery-heading`,children:[(0,W.jsx)(`h2`,{id:`skill-folder-title`,children:v}),(0,W.jsxs)(`p`,{children:[Me.length,` `,Me.length===1?`project`:`projects`,Me.length>1&&t&&(0,W.jsxs)(`span`,{children:[` · `,String(e+1).padStart(2,`0`),` / `,String(Me.length).padStart(2,`0`)]})]})]}),(0,W.jsx)(`button`,{className:`skill-folder-close`,type:`button`,onClick:()=>b(null),"aria-label":`Close folder preview`,children:(0,W.jsx)(`svg`,{viewBox:`0 0 20 20`,"aria-hidden":`true`,children:(0,W.jsx)(`path`,{d:`M5 5l10 10M15 5L5 15`})})})]}),t?(0,W.jsxs)(W.Fragment,{children:[(0,W.jsx)(`div`,{className:`skill-folder-gallery-stage`,children:(0,W.jsxs)(`div`,{className:`skill-folder-gallery-frame`,children:[Me.length>1&&(0,W.jsx)(`button`,{className:`skill-folder-gallery-arrow is-left`,type:`button`,onClick:()=>Pe(-1),"aria-label":`Previous project`,children:(0,W.jsx)(`svg`,{viewBox:`0 0 20 20`,"aria-hidden":`true`,children:(0,W.jsx)(`path`,{d:`M12.5 4.5 7 10l5.5 5.5`})})}),(0,W.jsxs)(`div`,{className:`skill-folder-gallery-split`,children:[(0,W.jsx)(`div`,{className:`skill-folder-gallery-media`,children:(0,W.jsx)(`img`,{className:`skill-folder-gallery-image`,src:`/work/${t.id}.jpg`,alt:`${t.title} project preview`})}),(0,W.jsxs)(`div`,{className:`skill-folder-gallery-details`,children:[(0,W.jsx)(`p`,{className:`skill-folder-gallery-kicker`,children:t.type}),(0,W.jsx)(`h3`,{className:`skill-folder-gallery-title`,children:t.title}),(0,W.jsx)(`p`,{className:`skill-folder-gallery-subtitle`,children:t.subtitle}),(0,W.jsx)(`p`,{className:`skill-folder-gallery-description`,children:t.description}),t.url&&(0,W.jsxs)(`a`,{className:`skill-folder-gallery-link`,href:t.url,target:`_blank`,rel:`noreferrer`,children:[t.url.replace(/^https?:\/\//,``),` `,(0,W.jsx)(`span`,{children:`↗`})]}),(0,W.jsxs)(`div`,{className:`skill-folder-gallery-meta`,children:[(0,W.jsx)(`span`,{className:`skill-folder-gallery-meta-label`,children:`Built with`}),(0,W.jsx)(`ul`,{className:`skill-folder-gallery-tags`,"aria-label":`Technologies used`,children:t.stack.map(e=>(0,W.jsx)(`li`,{children:e},e))})]})]})]},t.id),Me.length>1&&(0,W.jsx)(`button`,{className:`skill-folder-gallery-arrow is-right`,type:`button`,onClick:()=>Pe(1),"aria-label":`Next project`,children:(0,W.jsx)(`svg`,{viewBox:`0 0 20 20`,"aria-hidden":`true`,children:(0,W.jsx)(`path`,{d:`M7.5 4.5 13 10l-5.5 5.5`})})})]})}),(0,W.jsx)(`div`,{className:`skill-folder-gallery-thumbnails`,"aria-label":`Projects in this folder`,children:Me.map(e=>(0,W.jsx)(`button`,{type:`button`,className:`skill-folder-gallery-thumb${t.id===e.id?` active`:``}`,onClick:()=>S(e.id),"aria-label":`Preview ${e.title}`,"aria-pressed":t.id===e.id,children:(0,W.jsx)(`img`,{src:`/work/${e.id}.jpg`,alt:``,loading:`lazy`})},e.id))})]}):(0,W.jsx)(`div`,{className:`skill-folder-gallery-empty`,children:`No projects in this folder yet.`}),(0,W.jsxs)(`button`,{className:`skill-folder-gallery-action`,type:`button`,onClick:()=>{h(Me.length?v:null),b(null),document.getElementById(`work`)?.scrollIntoView({behavior:`smooth`,block:`start`})},children:[Me.length?`View ${v} projects`:`Browse all projects`,` `,(0,W.jsx)(`span`,{"aria-hidden":`true`,children:`↗`})]})]})})})(),g&&(0,W.jsx)(`div`,{className:`phone-overlay-backdrop`,onClick:()=>_(null),children:(0,W.jsxs)(`section`,{className:`phone-overlay`,role:`dialog`,"aria-modal":`true`,"aria-labelledby":`phone-overlay-title`,onClick:e=>e.stopPropagation(),children:[(0,W.jsx)(`button`,{className:`phone-overlay-close`,type:`button`,onClick:()=>_(null),"aria-label":`Close`,children:`×`}),g===`time`&&(0,W.jsxs)(W.Fragment,{children:[(0,W.jsx)(`p`,{className:`phone-overlay-kicker`,children:`World clock · Live details`}),(0,W.jsx)(`h2`,{id:`phone-overlay-title`,children:`Time, fully explained.`}),(0,W.jsx)(`p`,{className:`phone-overlay-intro`,children:`Both clocks update live. Yours follows this browser’s time zone; Mine stays on David’s West Africa Time.`}),(0,W.jsx)(`div`,{className:`time-detail-grid`,children:[{label:`Yours · visitor local time`,data:ze},{label:`Mine · David’s time`,data:Be}].map(({label:e,data:t})=>(0,W.jsxs)(`article`,{className:`time-detail-card`,children:[(0,W.jsx)(`span`,{children:e}),(0,W.jsx)(`strong`,{children:t.time}),(0,W.jsx)(`b`,{children:t.date}),(0,W.jsxs)(`dl`,{children:[(0,W.jsxs)(`div`,{children:[(0,W.jsx)(`dt`,{children:`Time zone`}),(0,W.jsx)(`dd`,{children:t.zone})]}),(0,W.jsxs)(`div`,{children:[(0,W.jsx)(`dt`,{children:`Zone ID`}),(0,W.jsx)(`dd`,{children:t.id})]}),(0,W.jsxs)(`div`,{children:[(0,W.jsx)(`dt`,{children:`UTC offset`}),(0,W.jsx)(`dd`,{children:t.offset||`UTC offset unavailable`})]})]})]},e))}),(0,W.jsx)(`p`,{className:`phone-overlay-footnote`,children:`Current date and time are read from your device clock. Daylight saving time is applied automatically where relevant.`})]}),g===`search`&&(0,W.jsxs)(W.Fragment,{children:[(0,W.jsx)(`p`,{className:`phone-overlay-kicker`,children:`iDavid · Portfolio search`}),(0,W.jsx)(`h2`,{id:`phone-overlay-title`,children:`Find something.`}),(0,W.jsxs)(`label`,{className:`portfolio-search-box`,children:[(0,W.jsx)(`span`,{"aria-hidden":`true`,children:`⌕`}),(0,W.jsx)(`input`,{ref:D,value:T,onChange:e=>E(e.target.value),placeholder:`Search projects, skills, and sections`,"aria-label":`Search the portfolio`}),(0,W.jsx)(`kbd`,{children:`ESC`})]}),(0,W.jsxs)(`div`,{className:`portfolio-search-results`,"aria-live":`polite`,children:[!Fe&&(0,W.jsx)(`p`,{className:`search-empty`,children:`Search across projects, tools, experience, and portfolio sections.`}),Fe&&Ie.length===0&&(0,W.jsxs)(`p`,{className:`search-empty`,children:[`No matches for “`,T.trim(),`”. Try a project, skill, or section name.`]}),Ie.map((e,t)=>(0,W.jsxs)(`button`,{type:`button`,className:`portfolio-search-result`,onClick:()=>Le(e.target,e.kind,e.title),children:[(0,W.jsx)(`span`,{className:`search-result-kind`,children:e.kind}),(0,W.jsxs)(`span`,{className:`search-result-copy`,children:[(0,W.jsx)(`strong`,{children:e.title}),(0,W.jsx)(`small`,{children:e.detail})]}),(0,W.jsx)(`span`,{"aria-hidden":`true`,children:`↗`})]},`${e.kind}-${e.title}-${t}`))]})]}),g===`wifi`&&(0,W.jsxs)(W.Fragment,{children:[(0,W.jsx)(`p`,{className:`phone-overlay-kicker`,children:`Device status`}),(0,W.jsx)(`h2`,{id:`phone-overlay-title`,children:`You’re connected.`}),(0,W.jsx)(`p`,{className:`phone-overlay-intro`,children:`The Wi-Fi and page indicators are part of the iPhone Duo preview. The portfolio itself is ready to explore.`}),(0,W.jsxs)(`div`,{className:`status-detail`,children:[(0,W.jsx)(`span`,{className:`status-detail-dot`}),`Portfolio preview online`,(0,W.jsx)(`span`,{children:`Interactive device · 2 screens`})]})]})]})})]}),te&&(0,W.jsx)(_g,{leaving:F,onCycle:R})]})}var z_=document.getElementById(`root`);if(!z_)throw Error(`Missing application root`);(0,od.createRoot)(z_).render((0,W.jsx)(y.StrictMode,{children:(0,W.jsx)(R_,{})}));export{v as a,Ou as i,Bg as n,u as o,Fu as r,c as s,Hg as t};